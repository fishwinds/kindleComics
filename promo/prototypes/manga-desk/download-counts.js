const number = new Intl.NumberFormat('zh-CN');
const deduplicateMs = 15_000;

export function countLabel(value) {
  if (!Number.isSafeInteger(value) || value < 0) return '累计下载 —';
  return '累计下载 ' + number.format(value) + ' 次';
}

export function bindDownloadCounts(board, worker, current) {
  // Local previews use the local Worker only. Never send test clicks to production.
  const base = ['localhost', '127.0.0.1'].includes(location.hostname) ? '' : worker;
  const endpoint = base + '/stats/';
  const badges = new Map();
  const received = new Map();
  const recent = new Map();

  function render(values) {
    for (const [platform, badge] of badges) {
      const value = values?.[platform];
      if (!Number.isSafeInteger(value) || value < (received.get(platform) ?? 0)) continue;
      received.set(platform, value);
      badge.textContent = countLabel(value);
      badge.title = '官网累计发起下载次数，含历史版本';
      badge.classList.toggle('long-total', value >= 100000);
    }
  }

  async function request(route, options) {
    try {
      const response = await fetch(endpoint + route, {
        credentials: 'omit', signal: AbortSignal.timeout(8000), ...options,
      });
      if (response.ok) render(await response.json());
    } catch {
      // A blocked counter must not affect the browser's native download.
    }
  }

  function count(platform, event) {
    if (!event.isTrusted || event.defaultPrevented || (event.type === 'auxclick' && event.button !== 1)) return;
    const { version, source } = current(platform);
    const key = platform + '/' + version;
    const now = Date.now();
    const storageKey = 'kc-download/' + key;
    let previous = recent.get(key);
    try { previous ??= Number(sessionStorage.getItem(storageKey)); } catch { /* Private browsing. */ }
    if (previous && now >= previous && now - previous < deduplicateMs) return;
    if (!globalThis.crypto?.randomUUID) return;
    const data = { platform, version, source, id: crypto.randomUUID() };
    recent.set(key, now);
    try { sessionStorage.setItem(storageKey, String(now)); } catch { /* In-memory deduplication still works. */ }
    void request('event', { method: 'POST', body: JSON.stringify(data), keepalive: true });
  }

  for (const row of board.querySelectorAll('[data-download-platform]')) {
    const platform = row.dataset.downloadPlatform;
    const badge = document.createElement('small');
    badge.className = 'download-count';
    badge.textContent = countLabel();
    badge.title = '暂未取得累计下载量';
    row.querySelector('.package-info').after(badge);
    badges.set(platform, badge);
    const link = row.querySelector('.package-link');
    for (const type of ['click', 'auxclick']) link.addEventListener(type, event => count(platform, event));
  }
  return () => request('totals');
}
