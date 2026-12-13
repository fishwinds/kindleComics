import assert from 'node:assert/strict';
import { test } from 'node:test';
import { installerPlans } from './desktop-downloads.js';

const blob = 'https://sample-store.public.blob.vercel-storage.com';
const release = (...names) => ({
  tag_name: 'v1.2.3',
  assets: names.map(name => ({ name, state: 'uploaded' })),
});

test('the standalone Windows and Mac installers use the exact version on all three sources', () => {
  const windows = 'KindleComics-1.2.3-Windows-x64-Setup.exe';
  const mac = 'KindleComics-1.2.3-macOS-arm64.zip';
  const plans = installerPlans(release(windows, mac), blob);
  assert.deepEqual(plans.map(plan => plan.platform), ['windows', 'macos']);
  for (const [index, name] of [windows, mac].entries()) {
    const { urls } = plans[index];
    assert.equal(urls.github, `https://github.com/fishwinds/kindleComics/releases/download/v1.2.3/${name}`);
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
