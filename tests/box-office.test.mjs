import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

import {
  buildBoxOfficeData,
  loadBoxOfficeContract,
  parseAmountWan,
  parseInitialState,
  parsePercent,
  resolveRankingDate,
  scoreAndRank,
  selectTopByBoxOffice,
  validateBoxOfficeData,
} from '../scripts/lib/box-office.mjs';

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const contract = loadBoxOfficeContract();

const list = [
  { code: 'A', name: '大片', salesInWanDesc: '10000', sumSalesDesc: '3.00亿', salesRateDesc: '90.00%', sessionRateDesc: '80.00%', seatRateDesc: '5.00%', releaseDays: 2 },
  { code: 'B', name: '口碑片', salesInWanDesc: '500', sumSalesDesc: '5000.00万', salesRateDesc: '1.00%', sessionRateDesc: '2.00%', seatRateDesc: '4.00%', releaseDays: 14 },
  { code: 'C', name: '中庸片', salesInWanDesc: '1000', sumSalesDesc: '1.00亿', salesRateDesc: '9.00%', sessionRateDesc: '10.00%', seatRateDesc: '3.00%', releaseDays: 21 },
  { code: 'D', name: '无评分片', salesInWanDesc: '100', sumSalesDesc: '200.00万', salesRateDesc: '1.00%', sessionRateDesc: '2.00%', seatRateDesc: '2.00%', releaseDays: 6 },
];

const ratings = {
  大片: { rating: 6.0, ratingUrl: 'https://movie.douban.com/subject/1/' },
  口碑片: { rating: 9.0, ratingUrl: 'https://movie.douban.com/subject/2/' },
  中庸片: { rating: 7.0, ratingUrl: 'https://movie.douban.com/subject/3/' },
};

test('金额与百分比解析兼容亿/万/残缺值', () => {
  assert.equal(parseAmountWan('3.09亿'), 30900);
  assert.equal(parseAmountWan('5453.65万'), 5453.65);
  assert.equal(parseAmountWan('4748.36'), 4748.36);
  assert.equal(parseAmountWan('<.%'), null);
  assert.equal(parsePercent('96.63%'), 96.63);
  assert.equal(parsePercent('<.%'), null);
});

test('parseInitialState 从 SSR 内嵌状态读日期、大盘与明细', () => {
  const state = {
    dateRange: { endDate: '2026-12-17', startDate: '2017-01-01' },
    boxData: {
      nationalSales: { salesDesc: { unit: '万', value: '4954.32' } },
      updateTimestamp: 1797473387506,
      list,
    },
  };
  const html = `<html><script>window.__INITIAL_STATE__= ${JSON.stringify(state)};</script></html>`;
  const parsed = parseInitialState(html);
  assert.equal(parsed.date, '2026-12-17');
  assert.equal(parsed.dailyTotalWan, 4954.32);
  assert.equal(parsed.trackedCount, 4);
  assert.equal(parsed.list.length, 4);
  assert.match(parsed.updatedAt, /^2026-12-17T/);
  assert.throws(() => parseInitialState('<html></html>'), /__INITIAL_STATE__/);
});

test('票房前 N 按当日票房降序，保留原始展示字符串', () => {
  const top = selectTopByBoxOffice(list, 3, ratings);
  assert.deepEqual(top.map((i) => i.name), ['大片', '中庸片', '口碑片']);
  assert.equal(top[0].dailyBoxOffice, '10000');
  assert.equal(top[0].totalBoxOffice, '3.00亿');
  assert.equal(top[0].rating, 6.0);
  assert.equal(top[0].boxOfficeRank, 1);
});

test('票房分用对数压缩，避免头部票房线性碾压', () => {
  const top = selectTopByBoxOffice(list, 4, ratings);
  const { items } = scoreAndRank(top, contract);
  const byName = Object.fromEntries(items.map((i) => [i.name, i]));
  assert.equal(byName['大片'].boxOfficeScore, 100);
  assert.ok(byName['口碑片'].boxOfficeScore > 50, '500 万相对 1 亿不应被压到接近 0');
  assert.ok(byName['口碑片'].boxOfficeScore < 80);
});

test('综合排序：口碑片能靠评分反超票房更高的中庸片', () => {
  const top = selectTopByBoxOffice(list, 4, ratings);
  const { items } = scoreAndRank(top, contract);
  const byName = Object.fromEntries(items.map((i) => [i.name, i]));
  assert.ok(byName['口碑片'].score > byName['中庸片'].score);
  assert.equal(byName['口碑片'].rankChange, 1, '综合名次高于纯票房名次');
  assert.equal(byName['中庸片'].rankChange, -1);
  assert.equal(items[0].name, '大片');
});

test('无评分不臆造，且不会靠「少一项拖累」反超有评分影片', () => {
  const top = selectTopByBoxOffice(list, 4, ratings);
  const { items, market } = scoreAndRank(top, contract);
  const byName = Object.fromEntries(items.map((i) => [i.name, i]));
  assert.equal(byName['无评分片'].rating, null);
  assert.equal(byName['无评分片'].ratingMissing, true);
  assert.equal(byName['无评分片'].ratingScore, null);
  // 与「口碑片」票房相同：有 9 分的应明显高于无评分项（0.6 折算）
  assert.ok(byName['口碑片'].score > byName['无评分片'].score);
  assert.equal(market.ratedCount, 3);
  assert.equal(market.ratingMissingCount, 1);
});

test('buildBoxOfficeData 产出的结构通过契约校验', () => {
  const data = buildBoxOfficeData({
    state: {
      date: '2026-12-17', updatedAt: '2026-12-17T02:25:11.282Z',
      dailyTotalWan: 4954.32, trackedCount: 4, list,
    },
    ratings,
    rankingDate: '2026-12-16',
    contract,
  });
  assert.deepEqual(validateBoxOfficeData(data, contract), []);
  assert.equal(data.rankingDate, '2026-12-16');
  assert.equal(data.updatedAtLabel, '2026-12-17 10:25');
  assert.equal(data.items.length, 4);
  assert.equal(data.method.weights.rating, 0.4);
});

test('契约校验能抓出重复名、名次断层、评分越界与日期倒挂', () => {
  const data = buildBoxOfficeData({
    state: { date: '2026-12-17', updatedAt: null, dailyTotalWan: 1, trackedCount: 4, list },
    ratings,
    rankingDate: '2026-12-16',
    contract,
  });
  data.items[1].name = data.items[0].name;
  data.items[2].rank = 99;
  data.items[3].rating = 12;
  data.rankingDate = '2026-12-18';
  const errors = validateBoxOfficeData(data, contract);
  assert.ok(errors.some((e) => /影片重复/.test(e)));
  assert.ok(errors.some((e) => /连续编号/.test(e)));
  assert.ok(errors.some((e) => /超出 0–10/.test(e)));
  assert.ok(errors.some((e) => /不能晚于票房归属日/.test(e)));
});

test('线上 data/box_office.json 与离线快照可复算且自洽', () => {
  const data = JSON.parse(readFileSync(join(projectRoot, 'data', 'box_office.json'), 'utf8'));
  const snapshot = JSON.parse(readFileSync(
    join(projectRoot, 'raw', 'box-office', `box-office-${data.date}.json`), 'utf8',
  ));
  assert.deepEqual(validateBoxOfficeData(data, contract), []);
  assert.equal(data.date, snapshot.date);
  assert.equal(data.items.length, contract.topN);
  assert.equal(data.market.trackedCount, snapshot.list.length);
  assert.equal(data.market.ratedCount, data.items.filter((i) => i.rating !== null).length);
  assert.equal(data.items[0].rank, 1);
  assert.ok(data.updatedAtLabel.startsWith(data.date));
  // 用同一份离线快照重算，综合分必须完全一致（可复现性）
  const rebuilt = buildBoxOfficeData({
    state: {
      date: snapshot.date, updatedAt: snapshot.updatedAt,
      dailyTotalWan: snapshot.market.dailyTotalWan,
      trackedCount: snapshot.list.length, list: snapshot.list,
    },
    ratings: snapshot.ratings,
    rankingDate: data.rankingDate,
    contract,
  });
  assert.deepEqual(rebuilt.items.map((i) => [i.name, i.score]), data.items.map((i) => [i.name, i.score]));
});

test('resolveRankingDate 只取不晚于票房日的最新一期影视 bundle', (t) => {
  // 自建目录，不依赖仓库里每天增长的 bundle，避免自动化产出后断言漂移。
  const root = mkdtempSync(join(tmpdir(), 'box-mount-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const date of ['2026-12-13', '2026-12-14', '2026-12-16']) {
    mkdirSync(join(root, `film-radar-daily-${date}`), { recursive: true });
  }
  assert.equal(resolveRankingDate(root, '2026-12-17'), '2026-12-16');
  assert.equal(resolveRankingDate(root, '2026-12-14'), '2026-12-14');
  assert.equal(resolveRankingDate(join(root, 'does-not-exist'), '2026-12-17'), null);
});
