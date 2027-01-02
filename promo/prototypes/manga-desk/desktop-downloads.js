import { bindDownloadCounts } from './download-counts.js';

const releases = 'https://github.com/fishwinds/kindleComics/releases';
const worker = 'https://kindlecomics-downloads.fish1989612.workers.dev';
const r2 = worker + '/r2';
const cnb = 'https://cnb.cool/fishwinds1/kindleComics/-/releases/download';
const sourceNames = { cnb: '腾讯 CNB', cloudflare: 'Cloudflare R2', vercel: 'Vercel', github: 'GitHub', relay: 'GitHub 中转' };
const sites = [
  { host: 'kindlecomics.cc' },
  { host: 'kindlecomics.pages.dev' },
  { host: 'kindlecomics.vercel.app', opaque: true },
];
const dockerVersion = '0.2.0';
const dockerZip = 'KindleComics-Docker-' + dockerVersion + '.zip';
const dockerSources = [
  { id: 'local', name: '本站', url: './downloads/' + dockerZip },
  { id: 'raw', name: 'GitHub', url: 'https://raw.githubusercontent.com/fishwinds/kindleComics/main/docker/' + dockerVersion + '/' + dockerZip },
];

export function installerPlans(release, blobBase) {
  const tag = release?.tag_name;
  if (typeof tag !== 'string' || !/^v\d+\.\d+\.\d+$/.test(tag) || release.draft || release.prerelease) return [];
  const version = tag.slice(1);
  const assets = new Set((release.assets || []).filter(asset => asset.state === 'uploaded').map(asset => asset.name));
  const fromGitHub = name => `${releases}/download/${tag}/${name}`;
  const blob = /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\/?$/i.test(blobBase)
    ? blobBase.replace(/\/$/, '') : null;
  const plans = [];

  function add(platform, label, github, mirrorName, helpUrl) {
    const urls = { github };
    if (mirrorName && assets.has(mirrorName)) urls.cnb = `${cnb}/${tag}/${mirrorName}`;
    if (mirrorName) {
      urls.cloudflare = `${r2}/${tag}/${mirrorName}`;
      if (blob) urls.vercel = `${blob}/kindlecomics/${tag}/${mirrorName}?download=1`;
    }
    plans.push({ platform, label, urls, helpUrl });
  }

  const setup = `KindleComics-${version}-Windows-x64-Setup.exe`;
  if (assets.has(setup)) add('windows', '下载安装包', fromGitHub(setup), setup);
  for (const [variant, label] of [['Lite', '轻量版'], ['Full', '完整版']]) {
    const media = `KindleComics-${tag}-Windows-x64-${variant}-Offline-Media.zip`;
    const installer = `KindleComics-${version}-Windows-x64-${variant}-Offline-Setup`;
    if (assets.has(media)) {
      add('windows', label, fromGitHub(media), media);
    } else if (assets.has(installer + '.exe') && assets.has(installer + '-1.bin')) {
      add('windows', label, `${releases}/tag/${tag}#assets`, media);
    }
  }
  const mac = `KindleComics-${version}-macOS-arm64.zip`;
  if (assets.has(mac)) {
    const manualApproval = /^## macOS 首次打开\s*$/m.test(release.body || '');
    const helpUrl = manualApproval ? `${releases}/tag/${tag}#macos-首次打开` : undefined;
    add('macos', manualApproval ? '下载 Mac 测试版' : '下载 Apple 芯片版', fromGitHub(mac), mac, helpUrl);
  }
  return plans;
}

async function availableMirror(url) {
  try {
    const response = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(3500) });
    return response.ok && Number(response.headers.get('Content-Length')) > 0;
  } catch {
    return false;
  }
}

async function releaseInfo() {
  async function get(url) {
    const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error('Unavailable');
    return response.json();
  }
  async function signed(url) {
    const envelope = await get(url);
    const bytes = value => Uint8Array.from(atob(value), c => c.charCodeAt(0));
    const key = await crypto.subtle.importKey('spki', bytes('MCowBQYDK2VwAyEAxC3z8Blzj+Mfm/Z8VfhpKKGDJLn4b5IOGZsC/vBOY68='),
      'Ed25519', false, ['verify']);
    const payload = bytes(envelope.payload);
    if (!await crypto.subtle.verify('Ed25519', key, bytes(envelope.signature), payload)) throw new Error('Invalid signature');
    const index = JSON.parse(new TextDecoder().decode(payload));
    if (index.channel !== 'desktop' || index.tag !== 'v' + index.version || !/^v\d+\.\d+\.\d+$/.test(index.tag)) throw new Error('Invalid tag');
    return { tag_name: index.tag, signed: true, body: index.notes, assets: Object.keys(index.assets).map(name => ({ name, state: 'uploaded' })) };
  }
  const results = await Promise.allSettled([signed('/api/updates/desktop.json'),
    ...(!import.meta.env.DEV ? [signed(r2 + '/updates-stable/desktop.json')] : []), get('/api/updates/windows.json')]);
  const releases = results.filter(item => item.status === 'fulfilled' && /^v\d+\.\d+\.\d+$/.test(item.value?.tag_name))
    .map(item => item.value).filter(item => !item.draft && !item.prerelease);
  const latest = releases.sort((a, b) => b.tag_name.localeCompare(a.tag_name, 'en', { numeric: true }))[0];
  if (!latest?.signed) return latest;
  // A signed mirror index alone does not prove that the GitHub draft is public.
  const github = releases.find(item => !item.signed && item.tag_name === latest.tag_name);
  return { ...latest, githubReady: desktopSources(github, ['github']).length > 0 };
}

// A source is offered only when both buttons work for the same release.
export function desktopSources(release, keys, blobBase) {
  const plans = installerPlans(release, blobBase);
  const windows = plans.find(plan => plan.platform === 'windows' && plan.urls.github.endsWith('-Windows-x64-Setup.exe'));
  const macos = plans.find(plan => plan.platform === 'macos');
  if (!windows || !macos) return [];
  const tag = release.tag_name;
  const url = (plan, key) => key === 'relay'
    ? plan.urls.github.replace(releases + '/download', worker + '/github') : plan.urls[key];
  return keys.map(id => ({
    id, name: sourceNames[id], tag, windows: url(windows, id), macos: url(macos, id),
    helpUrl: macos.helpUrl || releases + '/tag/' + tag,
  })).filter(source => source.windows && source.macos);
}

// Keep the verified release available while the metadata requests are pending
// and when a cached feed still describes an older version.
export function baselineSources() {
  const version = '0.2.0';
  const release = {
    tag_name: 'v' + version,
    body: '## macOS 首次打开',
    assets: ['Windows-x64-Setup.exe', 'macOS-arm64.zip'].map(suffix => ({
      name: 'KindleComics-' + version + '-' + suffix, state: 'uploaded',
    })),
  };
  return desktopSources(release, ['cnb', 'cloudflare', 'github', 'relay']);
}

export function shouldRefreshSources(current, release) {
  if (!release || release.draft || release.prerelease) return false;
  const order = release.tag_name.localeCompare(current.tag, 'en', { numeric: true });
  if (order !== 0) return order > 0;
  return !!current.mirrorsOnly && (!release.signed || !!release.githubReady);
}

async function publicSources(release) {
  const mirrorsOnly = release.signed && !release.githubReady;
  const keys = ['cnb', 'cloudflare', 'vercel'];
  if (!mirrorsOnly) keys.push('github', 'relay');
  const sources = desktopSources(release, keys, import.meta.env.VITE_DOWNLOAD_BLOB_BASE);
  const available = await Promise.all(sources.map(async source => {
    if (source.id === 'github') return true;
    // CNB's storage redirects do not permit cross-origin browser HEAD checks.
    if (source.id === 'cnb') return release.signed || release.tag_name === 'v0.2.0';
    const checks = await Promise.all([source.windows, source.macos].map(availableMirror));
    return checks.every(Boolean);
  }));
  return sources.filter((_, index) => available[index]).map(source => ({ ...source, mirrorsOnly }));
}

const sampleBytes = 256 * 1024;

export async function measureSource(source, signal) {
  const start = performance.now();
  const elapsed = () => Math.max(1, Math.round(performance.now() - start));
  const options = { signal, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' };
  if (source.host) {
    const response = await fetch('https://' + source.host + '/', {
      ...options, method: 'HEAD', mode: source.opaque ? 'no-cors' : 'cors',
    });
    if (response.type === 'opaque') return { ms: elapsed(), opaque: true };
    if (!response.ok) throw new Error('站点不可用');
    return { ms: elapsed(), redirected: response.redirected && new URL(response.url).host };
  }
  // These two hosts block CORS. An opaque HEAD response is only a latency sample.
  if (source.id === 'github' || source.id === 'cnb') {
    await fetch(source.windows, { ...options, mode: 'no-cors', method: 'HEAD' });
    return { ms: elapsed(), opaque: true };
  }
  if (source.url) {
    const response = await fetch(source.url, { ...options, method: 'HEAD' });
    // Cloudflare Pages can omit Content-Length on HEAD. Reject an HTML fallback
    // even if the server returned 200 for the missing ZIP.
    const length = response.headers.get('content-length');
    const type = response.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
    const matches = length === null ? type === 'application/zip' : Number(length) === 4772;
    if (!response.ok || !matches || type === 'text/html') throw new Error('部署包不可用');
    return { ms: elapsed() };
  }
  const response = await fetch(source.windows, { ...options, headers: { Range: 'bytes=0-' + (sampleBytes - 1) } });
  const ms = elapsed();
  if (response.status !== 206 || Number(response.headers.get('content-length')) > sampleBytes) {
    await response.body?.cancel();
    if (response.ok) return { ms };
    throw new Error('下载源不可用');
  }
  const reader = response.body.getReader();
  let size = 0;
  try {
    while (size < sampleBytes) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
    }
  } finally {
    await reader.cancel();
  }
  if (size !== sampleBytes) throw new Error('样本不完整');
  return { ms, mbps: size / 1000 / elapsed() };
}

export function bindDesktopDownloads(board) {
  const desktop = board.querySelector('#desktop-source');
  const docker = board.querySelector('#docker-source');
  const dialog = document.querySelector('#download-dialog');
  const retest = dialog.querySelector('.retest');
  const selected = () => desktop.value === 'auto' ? sources[0] : sources.find(s => s.id === desktop.value);
  let testingSites = false;
  let probes;
  let checkedAt = 0;
  let pending = false;

  let sources = baselineSources();
  const refreshCounts = bindDownloadCounts(board, worker, platform => platform === 'docker'
    ? { version: dockerVersion, source: docker.value }
    : { version: selected().tag.slice(1), source: selected().id });

  function drawLinks() {
    const source = selected();
    const version = source.tag;
    for (const platform of ['windows', 'macos']) {
      const row = board.querySelector('[data-download-platform="' + platform + '"]');
      const link = row.querySelector('.package-link');
      row.querySelector('.version').textContent = version;
      link.href = source[platform];
      link.title = [row.querySelector('strong').textContent, version, source.name].join(' · ');
      link.setAttribute('aria-label', '下载 ' + link.title);
    }
    const kit = dockerSources.find(item => item.id === docker.value);
    const zip = board.querySelector('[data-download-platform="docker"] .package-link');
    zip.href = kit.url;
    zip.title = 'Docker v' + dockerVersion + ' · ' + kit.name;
    zip.closest('li').querySelector('.version').textContent = 'v' + dockerVersion;
    zip.setAttribute('aria-label', '下载部署包 ' + zip.title);
    dialog.querySelector('.mac-verification').hidden = source.tag !== 'v0.2.0';
    const notes = dialog.querySelector('.mac-notes');
    notes.hidden = !!source.mirrorsOnly;
    if (notes.hidden) notes.removeAttribute('href');
    else notes.href = source.helpUrl;
  }

  function drawSources() {
    const previous = desktop.value;
    desktop.replaceChildren(new Option('自动 · ' + sources[0].name, 'auto'),
      ...sources.map(source => new Option(source.name + ' · ' + source.tag, source.id)));
    if (sources.some(source => source.id === previous)) desktop.value = previous;
    drawLinks();
  }

  docker.replaceChildren(...dockerSources.map(source => new Option(source.name, source.id)));
  drawSources();
  desktop.addEventListener('change', drawLinks);
  docker.addEventListener('change', drawLinks);

  function runTests(sitesOnly) {
    testingSites = sitesOnly;
    probes?.abort();
    probes = new AbortController();
    const batch = probes;
    const list = dialog.querySelector('.probe-results');
    list.replaceChildren();
    for (const button of dialog.querySelectorAll('.probe-switch button')) {
      button.setAttribute('aria-pressed', String((button.value === 'sites') === sitesOnly));
    }
    dialog.querySelector('.probe-hint').textContent = sitesOnly
      ? '检测这台设备访问官网首页的响应时间，包含重定向。'
      : '以 Windows 安装包的前 256 KiB 估算下载速度，含连接和等待时间。';
    dialog.querySelector('.probe-note').textContent = sitesOnly
      ? 'Vercel 入口可能跳转到主站。受跨域限制时只能计时，无法确认页面状态。'
      : '部署包较小，只测响应。受跨域限制的源无法确认文件状态或下载速度。';
    for (const item of sitesOnly ? sites : [...sources, ...dockerSources]) {
      const picker = item.url ? docker : desktop;
      const row = document.createElement('li');
      const info = document.createElement('div');
      const title = document.createElement('b');
      title.textContent = item.host || item.name + ' · ' + (item.url ? 'Docker v' + dockerVersion : item.tag);
      const result = document.createElement('span');
      result.textContent = '测速中…';
      info.append(title, result);
      const use = document.createElement('button');
      use.type = 'button';
      const active = (item.url ? docker.value : selected().id) === item.id;
      use.setAttribute('aria-pressed', String(active));
      use.textContent = active ? '当前' : '选用';
      use.setAttribute('aria-label', use.textContent + ' ' + title.textContent);
      use.onclick = () => {
        picker.value = item.id;
        drawLinks();
        dialog.close();
      };
      row.append(info);
      if (!sitesOnly) row.append(use);
      list.append(row);
      const controller = new AbortController();
      batch.signal.addEventListener('abort', () => controller.abort(), { once: true });
      const timer = setTimeout(() => controller.abort(), 8000);
      measureSource(item, controller.signal).then(({ ms, mbps, opaque, redirected }) => {
        if (sitesOnly) {
          result.textContent = ms + ' ms' + (redirected ? ' · 跳转至 ' + redirected : opaque ? ' · 仅响应' : '');
          return;
        }
        const detail = mbps ? mbps.toFixed(2) + ' MB/s' : opaque ? '仅响应 · 跨域限制' : '仅响应';
        result.textContent = ms + ' ms  ·  ' + detail;
      }).catch(() => {
        result.textContent = controller.signal.aborted ? '连接超时' : '无法测速';
      }).finally(() => clearTimeout(timer));
    }
  }

  const titles = { speed: '站点测速', mac: 'macOS 首次打开', docker: 'Docker 部署 · v' + dockerVersion };
  for (const button of board.querySelectorAll('[data-panel]')) {
    button.onclick = () => {
      const name = button.dataset.panel;
      dialog.querySelector('h2').textContent = titles[name] + (name === 'mac' ? ' · ' + selected().tag : '');
      for (const panel of dialog.querySelectorAll('[data-content]')) panel.hidden = panel.dataset.content !== name;
      dialog.showModal();
      if (name === 'speed') runTests(false);
    };
  }
  for (const button of dialog.querySelectorAll('.probe-switch button')) {
    button.onclick = () => runTests(button.value === 'sites');
  }
  retest.onclick = () => runTests(testingSites);
  dialog.onclose = () => probes?.abort();
  window.addEventListener('hashchange', () => dialog.close());

  return async function refresh() {
    if (pending || Date.now() - checkedAt < 60_000) return;
    pending = true;
    try {
      // Start network timeouts after the initial 3D scene has been drawn.
      await new Promise(requestAnimationFrame);
      void refreshCounts();
      const release = await releaseInfo();
      if (!shouldRefreshSources(sources[0], release)) return;
      const ready = await publicSources(release);
      if (!ready.length) return;
      // Avoid invalidating source buttons while the user is comparing results.
      if (dialog.open) await new Promise(resolve => dialog.addEventListener('close', resolve, { once: true }));
      sources = ready;
      drawSources();
    } finally {
      checkedAt = Date.now();
      pending = false;
    }
  };
}
