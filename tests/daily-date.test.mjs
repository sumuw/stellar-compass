import assert from 'node:assert/strict';
import test from 'node:test';

import {
  DEFAULT_DATE_SHIFT,
  resolveDailyDate,
  shanghaiDate,
} from '../scripts/lib/daily-date.mjs';

// 固定时刻：2026-12-18 15:00 UTC = 2026-12-18 23:00 Asia/Shanghai
const NOW = new Date('2026-12-18T15:00:00.000Z');

test('23:00 口径：默认数据归属日是 Asia/Shanghai 当天', () => {
  assert.equal(DEFAULT_DATE_SHIFT, 0);
  assert.equal(shanghaiDate(0, NOW), '2026-12-18');
  assert.equal(resolveDailyDate(undefined, NOW), '2026-12-18');
  assert.equal(resolveDailyDate(null, NOW), '2026-12-18');
  assert.equal(resolveDailyDate(true, NOW), '2026-12-18');
});

test('today / yesterday / 显式日期 / 非法值', () => {
  assert.equal(resolveDailyDate('today', NOW), '2026-12-18');
  assert.equal(resolveDailyDate('yesterday', NOW), '2026-12-17');
  assert.equal(resolveDailyDate('2026-10-08', NOW), '2026-10-08');
  assert.throws(() => resolveDailyDate('18/12/2026', NOW), /YYYY-MM-DD/);
});

test('北京时间日界与 UTC 日界不同，且跨月跨年正确', () => {
  // 16:00 UTC 已是北京时间次日 00:00
  assert.equal(shanghaiDate(0, new Date('2026-12-17T16:00:00.000Z')), '2026-12-18');
  assert.equal(shanghaiDate(-1, new Date('2026-12-17T16:00:00.000Z')), '2026-12-17');
  assert.equal(shanghaiDate(-1, new Date('2026-01-01T00:00:00.000Z')), '2025-12-31');
  assert.equal(shanghaiDate(1, new Date('2026-01-31T04:00:00.000Z')), '2026-02-01');
});
