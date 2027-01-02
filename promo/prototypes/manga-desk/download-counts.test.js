import test from 'node:test';
import assert from 'node:assert/strict';
import { countLabel } from './download-counts.js';
import { csv, summarize } from './public/download-admin/report.js';

const data = {
  today: '2027-01-04',
  rows: [
    { day: '2027-01-04', platform: 'windows', source: 'github', version: '0.2.1', downloads: 10 },
    { day: '2027-01-03', platform: 'docker', source: 'raw', version: '0.2.0', downloads: 7 },
    { day: '2026-12-31', platform: 'macos', source: 'cnb', version: '0.2.0', downloads: 5 },
    { day: '2026-12-28', platform: 'windows', source: 'cnb', version: '0.2.0', downloads: 9 },
  ],
};

test('missing totals never appear as zero', () => {
  for (const invalid of [undefined, null, -1, NaN, '3']) assert.equal(countLabel(invalid), '累计下载 —');
  assert.equal(countLabel(0), '累计下载 0 次');
  assert.equal(countLabel(1234567), '累计下载 1,234,567 次');
});

test('inclusive dates, empty days, Monday weeks and calendar months across years', () => {
  const daily = summarize(data, 7, 'all', 'day');
  assert.equal(daily.start, '2026-12-29');
  assert.deepEqual(daily.cards.all, { total: 31, today: 10, range: 22 });
  assert.deepEqual(daily.cards.windows, { total: 19, today: 10, range: 10 });
  assert.equal(daily.versions.get('0.2.0'), 12);
  assert.equal(daily.sources.get('cnb'), 5);
  assert.deepEqual(daily.trend.map(b => b.total), [0, 0, 5, 0, 0, 7, 10]);
  const weeks = summarize(data, 7, 'all', 'week').trend;
  assert.deepEqual(weeks.map(b => [b.from, b.to, b.total]),
    [['2026-12-29', '2027-01-03', 12], ['2027-01-04', '2027-01-04', 10]]);
  assert.deepEqual(summarize(data, 0, 'all', 'month').trend.map(b => b.total), [14, 17]);
  const empty = summarize({ ...data, rows: [] }, 0, 'docker', 'week');
  assert.equal(empty.trend[0].total, 0);
  assert.equal(empty.cards.all.total, 0);
});

test('platform filters apply to both breakdowns, chart and UTF-8 CSV', () => {
  const result = summarize(data, 7, 'windows', 'month');
  assert.equal(result.versions.size, 1);
  assert.equal(result.sources.get('github'), 10);
  assert.deepEqual(result.trend.map(b => b.total), [0, 10]);
  assert.equal(csv(result.filtered), '\uFEFF日期（北京时间）,平台,版本,下载源,发起次数\r\n2027-01-04,Windows,v0.2.1,GitHub,10\r\n');
});
