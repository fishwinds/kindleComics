import assert from 'node:assert/strict';
import { test } from 'node:test';
import { onRequest } from './functions/api/updates/[asset].js';
import vercel from './api/updates/[asset].js';
import { updateFeed } from './update-feed.js';

const path = '/api/updates/';
const site = 'https://kindlecomics.cc';
const github = 'https://github.com/fishwinds/kindleComics/releases';

test('the domestic signed index can be fetched independently of GitHub', async t => {
  t.mock.method(globalThis, 'fetch', async url => {
    assert.equal(url, 'https://cnb.cool/fishwinds1/kindleComics/-/releases/download/updates-stable/desktop.json');
    return new Response('signed');
  });
  const result = await updateFeed(new URL(site + path + 'desktop.json'), 'GET');
  assert.equal(await result.text(), 'signed');
});

test('Pages and Vercel serve the upstream feed bytes without redirects', async t => {
  const payload = Buffer.from('<?xml version="1.0"?><rss>更新</rss>\r\n');
  const fetch = t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(url, github + '/latest/download/appcast-macos.xml');
    assert.equal(options.redirect, 'follow');
    return new Response(payload);
  });
  const request = new Request(site + path + 'appcast-macos.xml');
  const pages = await onRequest({ request });
  assert.equal(pages.status, 200);
  assert.equal(pages.headers.get('content-type'), 'application/xml');
  assert.equal(pages.headers.get('location'), null);
  assert.deepEqual(Buffer.from(await pages.arrayBuffer()), payload);

  const vercelResult = await vercel.fetch(request);
  assert.equal(vercelResult.status, 200);
  assert.equal(vercelResult.headers.get('content-type'), 'application/xml');
  assert.deepEqual(Buffer.from(await vercelResult.arrayBuffer()), payload);
  assert.equal(fetch.mock.callCount(), 2);
});

test('Windows metadata looks up the latest release and fetches assets from its exact tag', async t => {
  const fetch = t.mock.method(globalThis, 'fetch', async () => new Response('signed payload'));
  for (const asset of ['windows.json', 'manifest.json?tag=v1.2.3', 'manifest.sig?tag=v1.2.3']) {
    const result = await updateFeed(new URL(site + path + asset), 'GET');
    assert.equal(await result.text(), 'signed payload');
    assert.match(result.headers.get('cache-control'), /s-maxage=60/);
  }
  assert.deepEqual(fetch.mock.calls.map(call => call.arguments[0]), [
    'https://api.github.com/repos/fishwinds/kindleComics/releases/latest',
    github + '/download/v1.2.3/manifest.json',
    github + '/download/v1.2.3/manifest.sig',
  ]);
});

test('bad paths and upstream failures return an error and no update data', async t => {
  const fetch = t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 404 }));
  for (const asset of ['unknown', 'manifest.json', 'manifest.sig?tag=latest']) {
    assert.equal((await updateFeed(new URL(site + path + asset), 'GET')).status, 404);
  }
  assert.equal(fetch.mock.callCount(), 0);
  const url = new URL(site + path + 'windows.json');
  const missing = await updateFeed(url, 'GET');
  assert.equal(missing.status, 404);
  assert.equal(missing.headers.get('cache-control'), 'no-store');
  fetch.mock.mockImplementation(async () => { throw new TypeError('network unavailable'); });
  assert.equal((await updateFeed(url, 'GET')).status, 502);
});
