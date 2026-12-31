import assert from 'node:assert/strict';
import { test } from 'node:test';
import { baselineSources, desktopSources, installerPlans, measureSource, shouldRefreshSources } from './desktop-downloads.js';

const blob = 'https://sample-store.public.blob.vercel-storage.com';
const release = (...names) => ({
  tag_name: 'v1.2.3',
  assets: names.map(name => ({ name, state: 'uploaded' })),
});

test('the initial choices are the verified 0.2.0 pairs, even when stable feeds are offline', () => {
  const sources = baselineSources();
  assert.deepEqual(sources.map(s => s.id), ['cnb', 'cloudflare', 'github', 'relay']);
  const roots = ['https://cnb.cool/fishwinds1/kindleComics/-/releases/download',
    'https://kindlecomics-downloads.fish1989612.workers.dev/r2',
    'https://github.com/fishwinds/kindleComics/releases/download',
    'https://kindlecomics-downloads.fish1989612.workers.dev/github'];
  for (const [i, source] of sources.entries()) {
    assert.match(source.helpUrl, /v0\.2\.0#macos-首次打开$/);
    assert.equal(source.tag, 'v0.2.0');
    const base = roots[i] + '/v0.2.0/KindleComics-0.2.0-';
    assert.equal(source.windows, base + 'Windows-x64-Setup.exe');
    assert.equal(source.macos, base + 'macOS-arm64.zip');
  }
});

test('older releases cannot replace verified sources and new mirrors can gain GitHub links', () => {
  const [current] = baselineSources();
  const stable = { tag_name: current.tag };
  for (const item of [undefined, { tag_name: 'v0.1.9' }, { ...stable, draft: true }, { ...stable, prerelease: true }]) {
    assert.equal(shouldRefreshSources(current, item), false);
  }
  assert.equal(shouldRefreshSources(current, stable), false);
  assert.equal(shouldRefreshSources({ tag: current.tag, mirrorsOnly: true }, { ...stable, signed: true }), false);
  assert.equal(shouldRefreshSources({ tag: current.tag, mirrorsOnly: true }, stable), true);
  assert.equal(shouldRefreshSources({ tag: current.tag }, { tag_name: 'v0.10.0' }), true);
});

test('the standalone Windows and Mac installers use the exact version on all four sources', () => {
  const windows = 'KindleComics-1.2.3-Windows-x64-Setup.exe';
  const mac = 'KindleComics-1.2.3-macOS-arm64.zip';
  const plans = installerPlans(release(windows, mac), blob);
  assert.deepEqual(plans.map(plan => plan.platform), ['windows', 'macos']);
  for (const [index, name] of [windows, mac].entries()) {
    const { urls } = plans[index];
    assert.equal(urls.github, `https://github.com/fishwinds/kindleComics/releases/download/v1.2.3/${name}`);
    assert.equal(urls.cnb, `https://cnb.cool/fishwinds1/kindleComics/-/releases/download/v1.2.3/${name}`);
    assert.match(urls.cloudflare, /\.workers\.dev\/r2\/v1\.2\.3\//);
    assert.equal(urls.vercel, `${blob}/kindlecomics/v1.2.3/${name}?download=1`);
  }
});

test('a split Windows installer links to the complete list of files on GitHub', () => {
  const lite = 'KindleComics-1.2.3-Windows-x64-Lite-Offline-Setup';
  const [plan] = installerPlans(release(lite + '.exe', lite + '-1.bin'), 'https://example.com');
  assert.match(plan.urls.github, /\/releases\/tag\/v1\.2\.3#assets$/);
  assert.match(plan.urls.cloudflare, /Lite-Offline-Media\.zip$/);
  assert.equal(plan.urls.vercel, undefined);
  assert.deepEqual(installerPlans(release(lite + '.exe')), []);
  assert.deepEqual(installerPlans({ ...release(lite + '.exe', lite + '-1.bin'), prerelease: true }), []);
});

test('a release with manual macOS approval links to its first-launch instructions', () => {
  const mac = 'KindleComics-1.2.3-macOS-arm64.zip';
  const [plan] = installerPlans({ ...release(mac), body: '## macOS 首次打开\n\nSee the instructions.' });
  assert.equal(plan.label, '下载 Mac 测试版');
  assert.match(plan.helpUrl, /#macos-首次打开$/);
});

test('desktop source choices require both installers and exclude draft releases', () => {
  const windows = 'KindleComics-1.2.3-Windows-x64-Setup.exe';
  const mac = 'KindleComics-1.2.3-macOS-arm64.zip';
  const keys = ['cnb', 'cloudflare', 'github', 'relay', 'vercel'];
  assert.deepEqual(desktopSources(release(windows), keys), []);
  assert.deepEqual(desktopSources({ ...release(windows, mac), draft: true }, keys), []);
  const choices = desktopSources(release(windows, mac), keys);
  assert.deepEqual(choices.map(item => item.id), keys.slice(0, -1));
  assert.equal(choices.at(-1).macos, 'https://kindlecomics-downloads.fish1989612.workers.dev/github/v1.2.3/' + mac);
});

test('a speed estimate uses a bounded sample and never reads an ignored Range response', async t => {
  const source = { id: 'cloudflare', windows: 'https://example.com/setup.exe' };
  let cancelled = false;
  const mock = t.mock.method(globalThis, 'fetch', async (_, options) => {
    assert.equal(options.headers.Range, 'bytes=0-262143');
    assert.equal(options.cache, 'no-store');
    return new Response(new Uint8Array(262144), { status: 206 });
  });
  const result = await measureSource(source);
  assert.ok(result.ms > 0 && result.mbps > 0);
  mock.mock.mockImplementation(async () => new Response(new ReadableStream({
    cancel() { cancelled = true; },
  }), { status: 200 }));
  assert.equal((await measureSource(source)).mbps, undefined);
  assert.ok(cancelled);
  mock.mock.mockImplementation(async () => new Response(new Uint8Array(128), { status: 206 }));
  await assert.rejects(measureSource(source), /样本不完整/);
  mock.mock.mockImplementation(async () => new Response(null, { status: 404 }));
  await assert.rejects(measureSource(source), /不可用/);
});

test('opaque redirects and tiny Docker files never produce a throughput estimate', async t => {
  t.mock.method(globalThis, 'fetch', async (_, options) => {
    assert.equal(options.method, 'HEAD');
    assert.equal(options.referrerPolicy, 'no-referrer');
    return new Response(null, { headers: { 'Content-Length': '4772' } });
  });
  for (const id of ['cnb', 'github']) {
    const result = await measureSource({ id, windows: 'https://example.com/setup.exe' });
    assert.ok(result.opaque && result.ms > 0);
    assert.equal(result.mbps, undefined);
  }
  assert.equal((await measureSource({ url: './downloads/docker.zip' })).mbps, undefined);
});

test('a Pages ZIP without HEAD length supports latency checks and rejects HTML or an incorrect length', async t => {
  const kit = { url: './downloads/docker.zip' };
  const headers = { 'Content-Type': 'application/zip' };
  t.mock.method(globalThis, 'fetch', async (_, options) => {
    assert.equal(options.method, 'HEAD');
    return new Response(null, { headers });
  });
  assert.ok((await measureSource(kit)).ms > 0);
  headers['Content-Length'] = '200';
  await assert.rejects(measureSource(kit), /部署包不可用/);
  delete headers['Content-Length'];
  headers['Content-Type'] = 'text/html; charset=UTF-8';
  await assert.rejects(measureSource(kit), /部署包不可用/);
});
