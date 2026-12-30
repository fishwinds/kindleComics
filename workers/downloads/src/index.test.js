import test from "node:test";
import assert from "node:assert/strict";
import worker from "./index.js";

test("retired 0.1.7 installer URLs keep working without R2 objects", async (t) => {
  const prefix = "https://example.test/r2/v0.1.7/";
  const fetch = t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(options.headers.get("Range"), "bytes=1-3");
    return new Response(options.method === "HEAD" ? null : "abc", {
      status: 206, headers: { "Content-Range": "bytes 1-3/5" },
    });
  });
  for (const suffix of ["Windows-x64-Setup.exe", "Windows-x64-Setup.SHA256.json",
    "macOS-arm64.zip", "macOS-arm64.zip.sha256"]) {
    const filename = "KindleComics-0.1.7-" + suffix;
    for (const method of ["GET", "HEAD"]) {
      const response = await worker.fetch(new Request(prefix + filename, {
        method, headers: { Range: "bytes=1-3" },
      }), {});
      assert.equal(fetch.mock.calls.at(-1).arguments[0],
        "https://github.com/fishwinds/kindleComics/releases/download/v0.1.7/" + filename);
      assert.equal(response.headers.get("X-KindleComics-Origin"), "github");
      assert.equal(response.headers.get("Content-Range"), "bytes 1-3/5");
      assert.equal(await response.text(), method === "GET" ? "abc" : "");
    }
  }
  const env = { RELEASES: { get: async () => null } };
  for (const other of ["core-0.1.7.part000", "KindleComics-0.2.0-Windows-x64-Setup.exe"]) {
    assert.notEqual((await worker.fetch(new Request(prefix + other), env)).status, 206);
  }
  assert.equal(fetch.mock.callCount(), 8);
});

test("both release channels serve independent R2 metadata and content-addressed bytes", async () => {
  const hashKey = "kindlecomics/channels/sha256/" + "a".repeat(64);
  const tag = "plugins-1.3.0";
  const name = "component-extra-1.3.0.part000";
  const base = "https://example.test/r2/";
  const env = { RELEASES: { async get(key, options) {
    if (key === "kindlecomics/channels/updates-stable/plugins.json") return { body: "signed" };
    if (key === "kindlecomics/channels/tags/" + tag + ".json") return {
      json: async () => ({ tag, assets: { [name]: { key: hashKey, size: 4 }, bad: { key: "outside", size: 3 } } }),
    };
    assert.equal(key, hashKey);
    assert.deepEqual(options.range, { offset: 1, length: 3 });
    return { body: "123", writeHttpMetadata() {} };
  } } };
  const pointer = await worker.fetch(new Request(base + "updates-stable/plugins.json"), env);
  assert.equal(await pointer.text(), "signed");
  assert.equal(pointer.headers.get("Cache-Control"), "no-cache");
  const part = await worker.fetch(new Request(base + tag + "/" + name, { headers: { Range: "bytes=1-" } }), env);
  assert.equal(part.status, 206);
  assert.equal(await part.text(), "123");
  assert.equal((await worker.fetch(new Request(base + tag + "/bad"), env)).status, 404);
  assert.equal((await worker.fetch(new Request(base + "updates-stable/evil"), env)).status, 404);
});

test("health endpoint reports the download service", async () => {
  const response = await worker.fetch(new Request("https://example.test/health"), {});

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, service: "kindlecomics-downloads" });
});

test("GitHub proxy only forwards approved release assets and preserves ranges", async () => {
  const originalFetch = globalThis.fetch;
  let forwardedRange = null;
  globalThis.fetch = async (_url, options) => {
    forwardedRange = options.headers.get("Range");
    return new Response("chunk", {
      status: 206,
      headers: { "Content-Range": "bytes 2-6/10", "Content-Length": "5" },
    });
  };

  try {
    const response = await worker.fetch(new Request(
      "https://example.test/github/v0.1.4/core-0.1.4.part000",
      { headers: { Range: "bytes=2-6" } },
    ), {});
    assert.equal(response.status, 206);
    assert.equal(forwardedRange, "bytes=2-6");
    assert.equal(response.headers.get("Content-Range"), "bytes 2-6/10");
    assert.equal(await response.text(), "chunk");

    for (const asset of ["updates-stable/desktop.json", "plugins-1.0.0/component-catalog.json",
      "v1.0.0/appcast-macos-relay.xml", "v1.0.0/KindleComics-1.0.0-macOS-arm64.zip",
      "v1.0.0/KindleComics1.0.0-0.9.0.delta"]) {
      assert.equal((await worker.fetch(new Request("https://example.test/github/" + asset), {})).status, 206);
    }
    const rejected = await worker.fetch(new Request(
      "https://example.test/github/v0.1.4/other-user/private.zip",
    ), {});
    assert.equal(rejected.status, 404);

    const translation = await worker.fetch(new Request(
      "https://example.test/github/v0.1.4/KindleComics-Translation-0.16.16-01-of-06.zip",
    ), {});
    assert.equal(translation.status, 206);
    for (const name of ["component-catalog.json", "component-catalog.sig",
      "component-catalog-macos.json", "component-catalog-macos.sig", "component-macos-mihon-0.1.6.part000",
      "component-mangajanai-1200-0.1.6.part000", "patch-core-0.1.5-to-0.1.6.part000"]) {
      const asset = await worker.fetch(new Request(`https://example.test/github/v0.1.6/${name}`), {});
      assert.equal(asset.status, 206);
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("latest release lookup uses the fixed public repository", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    assert.equal(url, "https://api.github.com/repos/fishwinds/kindleComics/releases/latest");
    return Response.json({ tag_name: "v0.1.6" });
  };
  try {
    const response = await worker.fetch(new Request("https://example.test/latest-release"), {});
    assert.deepEqual(await response.json(), { tag_name: "v0.1.6" });
  } finally {
    globalThis.fetch = originalFetch;
  }
});
test("R2 route serves the active version and returns byte ranges", async () => {
  const calls = [];
  const env = {
    RELEASES: {
      async get(key, options) {
        if (key.startsWith("kindlecomics/channels/")) return null;
        calls.push({ key, options });
        if (key === "kindlecomics/windows/active.json") {
          return { json: async () => ({
            tag: "v0.1.4",
            assets: {
              "KindleComics-0.1.4-setup.bin": {
                key: "kindlecomics/windows/v0.1.4/KindleComics-0.1.4-setup.bin",
                size: 10,
              },
            },
          }) };
        }
        return {
          body: new Response("23456").body,
          httpEtag: '"test-etag"',
          writeHttpMetadata(headers) {
            headers.set("Content-Type", "application/octet-stream");
          },
        };
      },
      async head(key) {
        calls.push({ key, options: "head" });
        return {
          httpEtag: '"test-etag"',
          writeHttpMetadata(headers) {
            headers.set("Content-Type", "application/octet-stream");
          },
        };
      },
    },
  };
  const response = await worker.fetch(new Request(
    "https://example.test/r2/v0.1.4/KindleComics-0.1.4-setup.bin",
    { headers: { Range: "bytes=2-6" } },
  ), env);

  assert.equal(response.status, 206);
  assert.equal(response.headers.get("Content-Range"), "bytes 2-6/10");
  assert.equal(response.headers.get("Content-Length"), "5");
  assert.equal(calls[1].key, "kindlecomics/windows/v0.1.4/KindleComics-0.1.4-setup.bin");
  assert.deepEqual(calls[1].options, { range: { offset: 2, length: 5 } });
});

test("R2 route rejects stale versions and invalid ranges", async () => {
  const env = {
    RELEASES: {
      async get(key) {
        if (key === "kindlecomics/windows/active.json") {
          return { json: async () => ({ tag: "v0.1.4", assets: {} }) };
        }
        if (key.startsWith("kindlecomics/channels/")) return null;
        throw new Error("file should not be requested");
      },
    },
  };

  const stale = await worker.fetch(new Request(
    "https://example.test/r2/v0.1.3/KindleComics-0.1.4-setup.bin",
  ), env);
  assert.equal(stale.status, 404);

  const invalidRangeEnv = {
    RELEASES: {
      async get(key) {
        if (key === "kindlecomics/windows/active.json") {
          return { json: async () => ({
            tag: "v0.1.4",
            assets: {
              "KindleComics-0.1.4-setup.bin": {
                key: "kindlecomics/windows/v0.1.4/KindleComics-0.1.4-setup.bin",
                size: 10,
              },
            },
          }) };
        }
        if (key.startsWith("kindlecomics/channels/")) return null;
        throw new Error("invalid range should not request the object");
      },
    },
  };
  const invalidRange = await worker.fetch(new Request(
    "https://example.test/r2/v0.1.4/KindleComics-0.1.4-setup.bin",
    { headers: { Range: "bytes=20-30" } },
  ), invalidRangeEnv);
  assert.equal(invalidRange.status, 416);
});

test("R2 serves macOS assets from the indexed platform path", async () => {
  const name = "KindleComics-0.1.6-macOS-arm64.zip";
  const key = `kindlecomics/macos/v0.1.6/${name}`;
  const env = { RELEASES: {
    async get(indexKey) {
      if (indexKey.startsWith("kindlecomics/channels/")) return null;
      assert.equal(indexKey, "kindlecomics/windows/active.json");
      return { json: async () => ({ tag: "v0.1.6", assets: { [name]: { key, size: 50 } } }) };
    },
    async head(objectKey) {
      assert.equal(objectKey, key);
      return { writeHttpMetadata() {} };
    },
  } };
  const response = await worker.fetch(new Request(`https://example.test/r2/v0.1.6/${name}`, { method: "HEAD" }), env);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("Content-Length"), "50");
  assert.equal(response.headers.get("Content-Disposition"), `attachment; filename="${name}"`);
});
