export const platforms = { windows: 'Windows', macos: 'macOS', docker: 'Docker NAS' };
export const names = {
  cnb: '腾讯 CNB', cloudflare: 'Cloudflare R2', github: 'GitHub', relay: 'GitHub 中转',
  vercel: 'Vercel', local: '本站部署包', raw: 'GitHub 部署包',
};

function shift(day, delta) {
  return new Date(Date.parse(day) + delta * 86400000).toISOString().slice(0, 10);
}

function period(day, unit) {
  if (unit === 'month') return day.slice(0, 7);
  if (unit === 'week') return shift(day, -((new Date(day).getUTCDay() + 6) % 7));
  return day;
}

export function summarize({ today, rows }, days, platform, unit) {
  const start = days ? shift(today, 1 - days) : rows.reduce((d, r) => r.day < d ? r.day : d, today);
  const filtered = [];
  const cards = {};
  const trend = new Map();
  const versions = new Map();
  const sources = new Map();
  for (const key of ['all', ...Object.keys(platforms)]) cards[key] = { total: 0, today: 0, range: 0 };
  for (let day = start; day <= today; day = shift(day, 1)) {
    const key = period(day, unit);
    if (!trend.has(key)) trend.set(key, { from: day, windows: 0, macos: 0, docker: 0, total: 0 });
    trend.get(key).to = day;
  }
  for (const row of rows) {
    const { day, platform: key, downloads: n } = row;
    for (const card of [cards.all, cards[key]]) {
      card.total += n;
      if (day === today) card.today += n;
      if (day >= start && day <= today) card.range += n;
    }
    if (day < start || day > today || (platform !== 'all' && platform !== key)) continue;
    filtered.push(row);
    const bucket = trend.get(period(day, unit));
    bucket[key] += n;
    bucket.total += n;
    versions.set(row.version, (versions.get(row.version) || 0) + n);
    sources.set(row.source, (sources.get(row.source) || 0) + n);
  }
  return { start, cards, filtered, versions, sources, trend: [...trend.values()] };
}

export function csv(rows) {
  const rowsText = rows.map(r => [r.day, platforms[r.platform], 'v' + r.version, names[r.source], r.downloads].join(','));
  return '\uFEFF日期（北京时间）,平台,版本,下载源,发起次数\r\n' + rowsText.join('\r\n') + '\r\n';
}
