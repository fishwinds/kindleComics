import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { timingSafeEqual } from "node:crypto";
import { readFileSync } from "node:fs";
import worker from "./index.js";
import { shanghaiDay } from "./stats.js";

const origin = "https://kindlecomics.cc";
const token = crypto.randomUUID();
const event = (changes = {}) => ({
  platform: "windows", source: "cnb", version: "0.2.0", id: crypto.randomUUID(), ...changes,
});
const zero = { windows: 0, macos: 0, docker: 0 };

function setup(t) {
  const db = new DatabaseSync(":memory:");
  db.exec(readFileSync(new URL("../migrations/0001_downloads.sql", import.meta.url), "utf8"));
  t.after(() => db.close());
  const env = {
    DOWNLOAD_STATS_TOKEN: token,
    STATS_LIMITER: { limit: () => ({ success: true }) },
    DOWNLOAD_STATS: {
      prepare(sql) {
        const statement = db.prepare(sql);
        return {
          bind(...args) { this.args = args; return this; },
          all() { return { results: statement.all(...this.args || []) }; },
        };
      },
      batch: items => items.map(item => item.all()),
    },
  };
  function send(path, method = "GET", body, headers = {}) {
    const data = body && JSON.stringify(body);
    return worker.fetch(new Request("https://worker.test/stats/" + path, {
      method, body: data, headers: {
        Origin: origin, ...data && { "Content-Length": String(data.length) }, ...headers,
      },
    }), env);
  }
  const post = data => send("event", "POST", data);
  if (!crypto.subtle.timingSafeEqual) crypto.subtle.timingSafeEqual = timingSafeEqual;
  return { db, env, send, post };
}

test("counts by platform across versions, date and source, once per action", async t => {
  const { send, post, db } = setup(t);
  assert.deepEqual(await (await send("totals")).json(), zero);
  const first = event();
  await Promise.all([post(first), post(first), post({ ...first, source: "relay" })]);
  await post(event({ version: "0.2.1", source: "cloudflare" }));
  await post(event({ platform: "macos", source: "github" }));
  const result = await post(event({ platform: "docker", source: "raw" }));
  const totals = { windows: 2, macos: 1, docker: 1 };
  assert.deepEqual(await result.json(), totals);
  assert.deepEqual(await (await send("totals")).json(), totals);
  const response = await send("report", "GET", null, { Authorization: "Bearer " + token });
  assert.match(response.headers.get("Cache-Control"), /no-store/);
  const { rows, today } = await response.json();
  assert.equal(rows.length, 4);
  assert.deepEqual(rows.find(r => r.source === "cnb"), { day: today, platform: "windows", version: "0.2.0", source: "cnb", downloads: 1 });
  db.exec("UPDATE download_receipts SET expires=0");
  await post(event());
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM download_receipts").get().n, 1);
  assert.equal(db.prepare("SELECT downloads FROM download_daily WHERE source='cnb'").get().downloads, 2);
  assert.equal(shanghaiDay(Date.parse("2026-12-31T16:00:00Z")), "2027-01-01");
});

test("private report fails closed, allows only authorized readers and trusted preflights", async t => {
  const { env, send } = setup(t);
  const preflight = await send("report", "OPTIONS");
  assert.equal(preflight.headers.get("Access-Control-Allow-Origin"), origin);
  assert.equal(preflight.headers.get("Access-Control-Allow-Headers"), "Authorization");
  assert.equal((await send("report")).status, 401);
  assert.equal((await send("report?token=" + token)).status, 401);
  assert.equal((await send("report", "GET", null, { Authorization: "Bearer " + crypto.randomUUID() })).status, 401);
  assert.equal((await send("report", "GET", null, { Origin: "https://other.example", Authorization: "Bearer " + token })).status, 403);
  delete env.DOWNLOAD_STATS_TOKEN;
  assert.equal((await send("report", "GET", null, { Authorization: "Bearer " + token })).status, 401);
});

test("probes, foreign origins, malformed events and throttled requests cannot increment totals", async t => {
  const { env, send, post } = setup(t);
  for (const method of ["HEAD", "GET"]) assert.equal((await send("event", method)).status, 405);
  assert.equal((await send("event", "POST", event(), { Origin: origin + ".example" })).status, 403);
  assert.equal((await send("event", "POST", event(), { "Content-Length": "999" })).status, 413);
  for (const bad of [{ platform: "nas" }, { source: "local" }, { version: "=1" }, { id: "no" }, { ip: "extra" }]) {
    assert.equal((await post(event(bad))).status, 400);
  }
  env.STATS_LIMITER.limit = () => ({ success: false });
  assert.equal((await post(event())).status, 429);
  assert.deepEqual(await (await send("totals")).json(), zero);
  delete env.DOWNLOAD_STATS;
  assert.equal((await send("totals")).status, 503);
  assert.equal((await worker.fetch(new Request("https://worker.test/health"), env)).status, 200);
});
