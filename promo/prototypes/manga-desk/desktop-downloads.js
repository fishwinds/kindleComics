const releases = 'https://github.com/fishwinds/kindleComics/releases';
const r2 = 'https://kindlecomics-downloads.fish1989612.workers.dev/r2';
const sourceNames = { auto: '自动', cloudflare: 'Cloudflare 镜像', vercel: 'Vercel 镜像', github: 'GitHub 直连' };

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
  const dmg = `KindleComics-${version}-macOS-arm64.dmg`;
  const zip = `KindleComics-${version}-macOS-arm64.zip`;
  const mac = assets.has(dmg) ? dmg : zip;
  if (assets.has(mac)) {
    const manualApproval = /^## macOS 首次打开\s*$/m.test(release.body || '');
    const helpUrl = manualApproval ? `${releases}/tag/${tag}#macos-首次打开` : undefined;
    add('macos', manualApproval ? '下载 Mac 测试版' : '下载 Apple 芯片版', fromGitHub(mac), mac === zip ? zip : null, helpUrl);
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

export function bindDesktopDownloads(board) {
  const controls = board.querySelector('.download-sources');
  const version = controls.querySelector('.download-version');
  const buttons = controls.querySelector('.download-source-options');
  let selection = 'auto';
  let plans = [];
  let pending = false;
  let checkedAt = 0;

  function drawLinks() {
    for (const row of board.querySelectorAll('[data-download-platform]')) {
      const links = plans.filter(plan => plan.platform === row.dataset.downloadPlatform);
      const slot = row.querySelector('.download-links');
      row.classList.toggle('is-available', links.length > 0);
      slot.replaceChildren(...links.flatMap(({ label, urls, helpUrl }) => {
        const source = (selection === 'auto' ? ['cloudflare', 'vercel', 'github'] : [selection, 'github'])
          .find(key => urls[key]);
        const anchor = document.createElement('a');
        anchor.href = urls[source];
        anchor.textContent = urls[source].endsWith('#assets') ? `${label}安装分卷` : label;
        anchor.title = sourceNames[source];
        anchor.target = '_blank';
        anchor.rel = 'noopener';
        if (!helpUrl) return [anchor];
        const help = document.createElement('a');
        help.href = helpUrl;
        help.textContent = '首次打开说明';
        help.target = '_blank';
        help.rel = 'noopener';
        return [anchor, help];
      }));
    }
    for (const button of buttons.querySelectorAll('button')) {
      const active = button.value === selection || buttons.childElementCount === 1;
      button.setAttribute('aria-pressed', String(active));
    }
  }

  buttons.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    selection = button.value;
    drawLinks();
  });

  return async function refresh() {
    if (pending || Date.now() - checkedAt < 60_000) return;
    pending = true;
    try {
      const response = await fetch('/api/updates/windows.json', { signal: AbortSignal.timeout(5000) });
      if (!response.ok) return;
      const release = await response.json();
      const installers = installerPlans(release, import.meta.env.VITE_DOWNLOAD_BLOB_BASE);
      if (!installers.length) return;
      const mirrors = ['cloudflare', 'vercel'];

      // Show GitHub links as soon as the release arrives. Confirm each mirror
      // against the same tag before offering it as a source.
      const checked = installers.map(({ urls, ...plan }) => ({ ...plan, urls: { github: urls.github } }));
      plans = checked;
      checkedAt = Date.now();
      version.textContent = release.tag_name;
      controls.hidden = false;
      buttons.replaceChildren();
      drawLinks();

      await Promise.all(installers.map(async ({ urls }, index) => {
        await Promise.all(mirrors.map(async source => {
          if (urls[source] && await availableMirror(urls[source])) checked[index].urls[source] = urls[source];
        }));
      }));
      const ready = mirrors.filter(source => plans.some(({ urls }) => urls[source]));
      const choices = ready.length ? ['auto', ...ready, 'github'] : ['github'];
      if (selection !== 'auto' && !choices.includes(selection)) selection = 'auto';
      buttons.replaceChildren(...choices.map(source => {
        const button = document.createElement('button');
        button.type = 'button';
        button.value = source;
        button.textContent = sourceNames[source];
        return button;
      }));
      drawLinks();
    } catch {
      // Keep the installation status when the release endpoint is unavailable.
    } finally {
      pending = false;
    }
  };
}
