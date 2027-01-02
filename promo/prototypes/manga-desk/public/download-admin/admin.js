import { platforms, names, summarize, csv } from './report.js';

const $ = id => document.getElementById(id);
const root = document.documentElement;
const format = new Intl.NumberFormat('zh-CN').format;
const api = ['localhost', '127.0.0.1'].includes(location.hostname)
  ? '' : 'https://kindlecomics-downloads.fish1989612.workers.dev';
const keys = Object.keys(platforms);
let secret = '';
let report;
let visible;
let idle;
let pending;

function setTheme(mode) {
  root.dataset.light = mode;
  $('theme').textContent = mode === 'night' ? '日间模式' : '夜间模式';
  $('home').href = '/?light=' + mode + '#download';
}
const mode = new URL(location).searchParams.get('light');
const hour = new Date().getHours();
setTheme(['day', 'night'].includes(mode) ? mode : hour >= 19 || hour < 6 ? 'night' : 'day');
$('theme').onclick = () => setTheme(root.dataset.light === 'day' ? 'night' : 'day');

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function drawCards(cards) {
  $('cards').replaceChildren();
  for (const key of ['all', ...keys]) {
    const item = element('section', undefined, 'card ' + key);
    const value = cards[key];
    const title = element('h2', platforms[key] || '三端合计');
    if (key !== 'all' && cards.all.range) {
      title.append(element('small', (100 * value.range / cards.all.range).toFixed(1) + '%'));
    }
    item.append(title, element('strong', format(value.range)),
      element('span', '今日 ' + format(value.today) + ' · 累计 ' + format(value.total)));
    $('cards').append(item);
  }
}

function drawTrend(buckets, selected) {
  const series = selected === 'all' ? keys : [selected];
  const chart = $('chart');
  $('legend').replaceChildren(...series.map(k => element('span', platforms[k], k)));
  chart.replaceChildren();
  const peak = Math.max(1, ...buckets.map(b => b.total));
  const step = Math.max(1, Math.ceil(buckets.length / (chart.clientWidth < 560 ? 4 : 9)));
  const longest = buckets.reduce((best, b) => b.total >= best.total ? b : best);
  const detail = b => (b.from === b.to ? b.from : b.from + ' 至 ' + b.to) +
    '  ·  共 ' + format(b.total) + ' 次　' + series.map(k => platforms[k] + ' ' + format(b[k])).join('　');
  for (const [i, b] of buckets.entries()) {
    const col = element('button', undefined, 'bar');
    col.type = 'button';
    col.setAttribute('aria-label', detail(b));
    const stack = element('span', undefined, 'stack');
    for (const k of series) {
      const segment = element('i', undefined, k);
      segment.style.height = (100 * b[k] / peak) + '%';
      stack.append(segment);
    }
    const label = b.from.slice(5).replace('-', '/');
    col.append(stack, element('small', (buckets.length - i - 1) % step === 0 ? label : ''));
    const show = () => { $('point').textContent = detail(b); };
    col.onclick = col.onfocus = col.onpointerenter = show;
    chart.append(col);
  }
  chart.parentElement.scrollLeft = chart.scrollWidth;
  $('point').textContent = !longest.total ? '所选范围暂无下载记录' : '峰值  ·  ' + detail(longest);
}

function breakdown(id, groups, total, label) {
  const list = $(id);
  list.replaceChildren();
  if (!groups.size) list.append(element('li', '暂无记录'));
  for (const [value, n] of [...groups].sort((a, b) => b[1] - a[1])) {
    const row = element('li');
    const ratio = (n * 100 / total).toFixed(1) + '%';
    const bar = element('div');
    bar.style.width = ratio;
    row.append(element('span', label(value)), element('b', format(n) + ' · ' + ratio), bar);
    list.append(row);
  }
}

function render() {
  const platform = $('platform').value;
  const data = summarize(report, Number($('range').value), platform, $('unit').value);
  $('dates').textContent = data.start + ' 至 ' + report.today + ' · 北京时间 · 官网发起次数';
  drawCards(data.cards);
  drawTrend(data.trend, platform);
  const total = data.cards[platform].range;
  breakdown('versions', data.versions, total, v => 'v' + v);
  breakdown('sources', data.sources, total, s => names[s]);
  visible = data.filtered;
  $('export').disabled = !visible.length;
}

function logout(message = '') {
  clearTimeout(idle);
  pending?.abort();
  pending = report = visible = null;
  secret = '';
  $('key').value = '';
  for (const id of ['cards', 'chart', 'dates', 'point', 'sources', 'versions']) $(id).replaceChildren();
  $('report').hidden = $('logout').hidden = true;
  $('login').hidden = false;
  $('login').querySelector('button').disabled = $('refresh').disabled = false;
  $('status').textContent = message;
}

function touch() {
  if (!secret) return;
  clearTimeout(idle);
  idle = setTimeout(() => logout('登录已过期，请重新输入密钥。'), 15 * 60_000);
}

async function load(key) {
  if (pending || !key || self !== top) return;
  const active = pending = new AbortController();
  const timer = setTimeout(() => active.abort(), 12000);
  $('login').querySelector('button').disabled = $('refresh').disabled = true;
  $('status').textContent = '正在读取统计…';
  try {
    const response = await fetch(api + '/stats/report', {
      headers: { Authorization: 'Bearer ' + key }, credentials: 'omit', cache: 'no-store',
      signal: active.signal, redirect: 'error',
    });
    if (pending !== active) return;
    if (response.status === 401) return logout('管理员密钥无效或尚未配置。');
    if (response.status === 429) return logout('请求过于频繁，请稍后再试。');
    if (!response.ok) throw new Error();
    const data = await response.json();
    if (pending !== active) return;
    if (!Array.isArray(data.rows) || !/^\d{4}-\d{2}-\d{2}$/.test(data.today)) throw new Error();
    secret = key;
    report = data;
    $('login').hidden = true;
    $('report').hidden = $('logout').hidden = false;
    render();
    $('status').textContent = '';
    touch();
  } catch {
    if (pending === active) logout('未能读取统计，请检查服务后重试。');
  } finally {
    clearTimeout(timer);
    if (pending === active) pending = null;
    if (!pending) $('login').querySelector('button').disabled = $('refresh').disabled = false;
  }
}

$('login').onsubmit = event => {
  event.preventDefault();
  const key = $('key').value.trim();
  $('key').value = '';
  void load(key);
};
$('logout').onclick = () => logout();
$('refresh').onclick = () => load(secret);
for (const id of ['range', 'platform', 'unit']) $(id).onchange = render;
$('export').onclick = () => {
  if (!visible?.length) return;
  const a = element('a');
  a.download = 'KindleComics-' + $('platform').value + '-' + report.today + '.csv';
  a.href = URL.createObjectURL(new Blob([csv(visible)], { type: 'text/csv;charset=utf-8' }));
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
for (const event of ['keydown', 'pointerdown', 'scroll']) window.addEventListener(event, touch, { passive: true });
window.addEventListener('pagehide', () => logout());
