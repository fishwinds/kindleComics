const sites = new Set([
  "https://kindlecomics.cc", "https://www.kindlecomics.cc",
  "https://kindlecomics.pages.dev", "https://kindlecomics.vercel.app",
]);
const desktop = ["cnb", "cloudflare", "github", "relay", "vercel"];
const sources = new Map([["windows", desktop], ["macos", desktop], ["docker", ["local", "raw"]]]);
const totalsQuery = "SELECT platform, SUM(downloads) AS count FROM download_daily GROUP BY platform";
const encoder = new TextEncoder();

export function shanghaiDay(now) {
  return new Date(now + 8 * 3600_000).toISOString().slice(0, 10);
}

function totals(rows) {
  const counts = { windows: 0, macos: 0, docker: 0 };
  for (const row of rows) counts[row.platform] = row.count;
  return counts;
}

function validEvent(data) {
  return data && Object.keys(data).length === 4
    && sources.get(data.platform)?.includes(data.source)
    && typeof data.version === "string" && /^\d{1,4}\.\d{1,4}\.\d{1,4}$/.test(data.version)
    && typeof data.id === "string" && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(data.id);
}

async function record(db, data, now) {
  const { id, platform, version, source } = data;
  const results = await db.batch([
    db.prepare("DELETE FROM download_receipts WHERE expires <= ?").bind(now),
    db.prepare(`INSERT OR IGNORE INTO download_receipts(id, expires, day, platform, version, source)
      VALUES (?, ?, ?, ?, ?, ?)`).bind(id, now + 120_000, shanghaiDay(now), platform, version, source),
    db.prepare(totalsQuery),
  ]);
  return totals(results[2].results);
}

function authorized(request, secret) {
  if (!secret || secret.length < 32) return false;
  const actual = encoder.encode(request.headers.get("Authorization") || "");
  const expected = encoder.encode("Bearer " + secret);
  return actual.length === expected.length && crypto.subtle.timingSafeEqual(actual, expected);
}

async function withinLimit(request, limiter, action) {
  // No address, user agent, cookie or browser ID is written to D1.
  const address = request.headers.get("CF-Connecting-IP") || "local";
  const hash = await crypto.subtle.digest("SHA-256", encoder.encode(shanghaiDay(Date.now()) + "/" + address));
  const key = action + "/" + new Uint8Array(hash).slice(0, 16).join(".");
  return (await limiter.limit({ key })).success;
}

export async function handleStats(request, env, url) {
  const action = url.pathname.slice("/stats/".length);
  const origin = request.headers.get("Origin");
  const local = ["127.0.0.1", "localhost"].includes(url.hostname) && origin === url.origin;
  const trusted = sites.has(origin) || local;
  const headers = new Headers({
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
    "Vary": "Origin",
  });
  const empty = status => new Response(null, { status, headers });
  const json = data => Response.json(data, { headers });
  if (!["totals", "event", "report"].includes(action)) return empty(404);
  if (action === "totals") headers.set("Access-Control-Allow-Origin", "*");
  else if (trusted) headers.set("Access-Control-Allow-Origin", origin);
  else if (origin || action === "event") return empty(403);
  const method = action === "event" ? "POST" : "GET";
  if (request.method === "OPTIONS") {
    headers.set("Access-Control-Allow-Methods", method);
    headers.set("Access-Control-Allow-Headers", action === "report" ? "Authorization" : "Content-Type");
    return empty(204);
  }
  if (request.method !== method) return empty(405);
  if (!env.DOWNLOAD_STATS) return empty(503);

  try {
    if (action === "totals") {
      const { results } = await env.DOWNLOAD_STATS.prepare(totalsQuery).all();
      headers.set("Cache-Control", "public, max-age=30");
      return json(totals(results));
    }
    if (!await withinLimit(request, env.STATS_LIMITER, action)) return empty(429);
    if (action === "report") {
      if (!authorized(request, env.DOWNLOAD_STATS_TOKEN)) return empty(401);
      const { results } = await env.DOWNLOAD_STATS.prepare(
        "SELECT day, platform, version, source, downloads FROM download_daily ORDER BY day DESC"
      ).all();
      return json({ today: shanghaiDay(Date.now()), rows: results });
    }
    if (!/^text\/plain(?:;|$)/i.test(request.headers.get("Content-Type") || "")) return empty(415);
    const length = Number(request.headers.get("Content-Length"));
    if (!length || length > 512) return empty(413);
    const data = await request.json().catch(() => null);
    if (!validEvent(data)) return empty(400);
    return json(await record(env.DOWNLOAD_STATS, data, Date.now()));
  } catch {
    // Keep database errors and private fields out of public responses.
    return empty(503);
  }
}
