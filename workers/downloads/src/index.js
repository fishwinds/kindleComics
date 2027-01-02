import { handleStats } from "./stats.js";

const RELEASE_RE = /^(?:v|plugins-)\d+\.\d+\.\d+$/;
const isPointer = (tag, filename) => tag === "updates-stable" && /^(desktop|plugins)\.json$/.test(filename);
const GITHUB_ASSET_PATTERNS = [
  /^KindleComics-\d+\.\d+\.\d+-Windows-x64-Setup\.(exe|SHA256\.json)$/,
  /^KindleComics-\d+\.\d+\.\d+-macOS-arm64\.zip(?:\.sha256)?$/,
  /^appcast-macos(?:-cnb|-r2|-relay)?\.xml$/,
  /^[A-Za-z0-9][A-Za-z0-9._-]+\.delta$/,
  /^(?:core|ai|translation)-\d+\.\d+\.\d+\.part\d{3}$/,
  /^patch-core-\d+\.\d+\.\d+-to-\d+\.\d+\.\d+\.part\d{3}$/,
  /^component-[a-z0-9-]+-\d+\.\d+\.\d+\.part\d{3}$/,
  /^component-catalog(?:-macos)?\.(?:json|sig)$/,
  /^KindleComics-AI-\d+\.\d+\.\d+-\d{2}-of-\d{2}\.zip$/,
  /^KindleComics-AI-\d+\.\d+\.\d+-SHA256\.json$/,
  /^KindleComics-Translation-\d+\.\d+\.\d+-\d{2}-of-\d{2}\.zip$/,
  /^KindleComics-Translation-\d+\.\d+\.\d+-SHA256\.json$/,
  /^manifest\.json$/,
  /^manifest\.sig$/,
];

function responseHeaders(extra = {}) {
  return new Headers({
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
    "Access-Control-Allow-Headers": "Range, If-Range",
    "X-Content-Type-Options": "nosniff",
    ...extra,
  });
}

function parseRange(value, size) {
  if (!value) return null;
  const match = /^bytes=(\d*)-(\d*)$/.exec(value);
  if (!match || (!match[1] && !match[2])) return { invalid: true };

  if (!match[1]) {
    const suffix = Number(match[2]);
    if (!Number.isSafeInteger(suffix) || suffix < 1) return { invalid: true };
    const length = Math.min(size, suffix);
    return { offset: size - length, length };
  }

  const offset = Number(match[1]);
  const end = match[2] ? Number(match[2]) : size - 1;
  if (!Number.isSafeInteger(offset) || !Number.isSafeInteger(end) || offset >= size || end < offset) {
    return { invalid: true };
  }
  return { offset, length: Math.min(end, size - 1) - offset + 1 };
}

function permittedGithubAsset(filename) {
  return GITHUB_ASSET_PATTERNS.some((pattern) => pattern.test(filename));
}

async function proxyGithub(request, tag, filename) {
  if (!isPointer(tag, filename) && (!RELEASE_RE.test(tag) || (!permittedGithubAsset(filename) && filename !== "SHA256SUMS.json"))) {
    return new Response("Not found", { status: 404, headers: responseHeaders() });
  }

  const headers = new Headers({ "User-Agent": "KindleComics-Download-Proxy/1" });
  for (const name of ["Range", "If-Range"]) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  const upstream = await fetch(
    `https://github.com/fishwinds/kindleComics/releases/download/${tag}/${filename}`,
    { method: request.method, headers, redirect: "follow" },
  );
  const outputHeaders = responseHeaders();
  for (const name of [
    "Accept-Ranges", "Cache-Control", "Content-Disposition", "Content-Length",
    "Content-Range", "Content-Type", "ETag", "Last-Modified",
  ]) {
    const value = upstream.headers.get(name);
    if (value) outputHeaders.set(name, value);
  }
  return new Response(request.method === "HEAD" ? null : upstream.body, {
    status: upstream.status,
    headers: outputHeaders,
  });
}

async function downloadFromR2(request, env, tag, filename) {
  // Keep the four legacy installer URLs usable after retiring their R2 copies.
  if (tag === "v0.1.7" &&
      /^KindleComics-0\.1\.7-(?:Windows-x64-Setup\.(?:exe|SHA256\.json)|macOS-arm64\.zip(?:\.sha256)?)$/.test(filename)) {
    const response = await proxyGithub(request, tag, filename);
    response.headers.set("X-KindleComics-Origin", "github");
    return response;
  }
  if (isPointer(tag, filename)) {
    const object = await env.RELEASES.get(`kindlecomics/channels/${tag}/${filename}`);
    if (!object) return new Response(null, { status: 404, headers: responseHeaders() });
    return new Response(request.method === "HEAD" ? null : object.body, {
      headers: responseHeaders({ "Content-Type": "application/json", "Cache-Control": "no-cache" }),
    });
  }
  if (!RELEASE_RE.test(tag) || !/^[A-Za-z0-9._-]+$/.test(filename)) {
    return new Response("Not found", { status: 404, headers: responseHeaders() });
  }

  const channel = await env.RELEASES.get(`kindlecomics/channels/tags/${tag}.json`);
  const indexObject = channel || await env.RELEASES.get("kindlecomics/windows/active.json");
  if (!indexObject) {
    return new Response("No mirrored release is active", { status: 503, headers: responseHeaders() });
  }
  let index;
  try {
    index = await indexObject.json();
  } catch {
    return new Response("Mirror index is invalid", { status: 502, headers: responseHeaders() });
  }
  const asset = index.tag === tag ? index.assets?.[filename] : null;
  const macArchive = `KindleComics-${tag.slice(1)}-macOS-arm64.zip`;
  const platform = filename === macArchive || filename === macArchive + ".sha256" ? "macos" : "windows";
  const validKey = channel
    ? /^kindlecomics\/channels\/sha256\/[a-f0-9]{64}$/.test(asset?.key)
    : asset?.key === `kindlecomics/${platform}/${tag}/${filename}`;
  if (!asset || !validKey
      || !Number.isSafeInteger(asset.size) || asset.size < 1) {
    return new Response("Not found", { status: 404, headers: responseHeaders() });
  }

  const range = parseRange(request.headers.get("Range"), asset.size);
  if (range?.invalid) {
    return new Response(null, {
      status: 416,
      headers: responseHeaders({ "Content-Range": `bytes */${asset.size}` }),
    });
  }
  const object = request.method === "HEAD"
    ? await env.RELEASES.head(asset.key)
    : await env.RELEASES.get(asset.key, range ? { range } : undefined);
  if (!object) {
    return new Response("Mirrored file is missing", { status: 502, headers: responseHeaders() });
  }

  const outputHeaders = responseHeaders();
  if (object.httpEtag) outputHeaders.set("ETag", object.httpEtag);
  object.writeHttpMetadata(outputHeaders);
  outputHeaders.set("Content-Type", "application/octet-stream");
  outputHeaders.set("Content-Disposition", `attachment; filename="${filename}"`);
  outputHeaders.set("Accept-Ranges", "bytes");
  outputHeaders.set("Content-Length", String(range ? range.length : asset.size));
  if (range) {
    outputHeaders.set("Content-Range", `bytes ${range.offset}-${range.offset + range.length - 1}/${asset.size}`);
  }
  outputHeaders.set("Cache-Control", "public, max-age=31536000, immutable");
  return new Response(request.method === "HEAD" ? null : object.body, {
    status: range ? 206 : 200,
    headers: outputHeaders,
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/stats/")) return handleStats(request, env, url);
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: responseHeaders() });
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method not allowed", {
        status: 405,
        headers: responseHeaders({ Allow: "GET, HEAD, OPTIONS" }),
      });
    }
    if (url.pathname === "/health") {
      return Response.json({ ok: true, service: "kindlecomics-downloads" }, { headers: responseHeaders() });
    }
    if (url.pathname === "/latest-release") {
      const upstream = await fetch("https://api.github.com/repos/fishwinds/kindleComics/releases/latest", {
        headers: { "User-Agent": "KindleComics-Download-Proxy/1", Accept: "application/vnd.github+json" },
        cf: { cacheEverything: true, cacheTtl: 60 },
      });
      return new Response(request.method === "HEAD" ? null : upstream.body, {
        status: upstream.status, headers: responseHeaders({ "Content-Type": "application/json" }),
      });
    }

    const [, source, tag, filename, ...extra] = url.pathname.split("/");
    if (!tag || !filename || extra.length) {
      return new Response("Not found", { status: 404, headers: responseHeaders() });
    }
    if (source === "github") return proxyGithub(request, tag, filename);
    if (source === "r2") return downloadFromR2(request, env, tag, filename);
    return new Response("Not found", { status: 404, headers: responseHeaders() });
  },
};
