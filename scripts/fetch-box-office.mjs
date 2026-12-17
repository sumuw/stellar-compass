#!/usr/bin/env node

/**
 * 抓取「当天院线电影 Top15」并按票房 × 评分做综合排序。
 *
 * 用法：
 *   node scripts/fetch-box-office.mjs                       # 抓当天实时数据并落盘
 *   node scripts/fetch-box-office.mjs --date 2026-12-17     # 断言票房归属日
 *   node scripts/fetch-box-office.mjs --offline <file>      # 用本地 HTML/raw json 离线重算
 *   node scripts/fetch-box-office.mjs --no-ratings          # 跳过豆瓣评分抓取
 *   node scripts/fetch-box-office.mjs --dry-run             # 只打印，不写任何文件
 *
 * 产出：
 *   raw/box-office/box-office-<date>.json  原始票房 + 评分快照（审计用）
 *   data/box_office.json                   Hugo 可直接消费的综合榜（含综合分与排序）
 *   data/box_office_ratings.json           豆瓣评分缓存（含 null 结果的 TTL）
 *
 * 与既有榜单的关系：票房归属日是「运行当天」的实时数据，而每日影视雷达报告
 * 归属日是「昨天」。因此 data 里额外带 rankingDate —— 模块只挂在 <= 票房日的
 * 最新一期影视榜单页，历史 bundle 一行都不改，对应页面整块留空。
 *
 * 抓取失败一律报错退出，不写空文件、不沿用上一次的数据冒充当天榜单。
 */

import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

import {
  BOX_OFFICE_SOURCE_URL,
  buildBoxOfficeData,
  loadBoxOfficeContract,
  parseInitialState,
  resolveRankingDate,
  selectTopByBoxOffice,
  validateBoxOfficeData,
} from './lib/box-office.mjs';
import { enrichRatings, loadRatingCache, refreshTagPool, saveRatingCache } from './lib/douban-ratings.mjs';

const exec = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(__dirname, '..');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const CONTRACT = loadBoxOfficeContract();
const RATING_CACHE_PATH = path.join(projectRoot, 'data', 'box_office_ratings.json');
const DATA_PATH = path.join(projectRoot, 'data', 'box_office.json');
const DAILY_ROOT = path.join(projectRoot, 'content', 'rankings', 'film-radar', 'daily');

async function httpGet(url) {
  try {
    const { stdout } = await exec('curl', ['-s', '-m', '30', '-A', UA, url], {
      maxBuffer: 8 * 1024 * 1024,
    });
    if (stdout && stdout.length > 0) return stdout;
  } catch { /* 退回 node fetch */ }
  const response = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!response.ok) throw new Error(`票房源返回 HTTP ${response.status}`);
  return response.text();
}

function parseArguments(argv) {
  const args = {
    date: null, offline: null, noRatings: false, dryRun: false,
    refreshRatings: false, targetRoot: projectRoot,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--date') args.date = argv[++i];
    else if (arg === '--offline') args.offline = argv[++i];
    else if (arg === '--target') args.targetRoot = path.resolve(argv[++i]);
    else if (arg === '--no-ratings') args.noRatings = true;
    else if (arg === '--refresh-ratings') args.refreshRatings = true;
    else if (arg === '--dry-run') args.dryRun = true;
    else {
      console.error(`未知参数: ${arg}`);
      process.exit(1);
    }
  }
  return args;
}

async function readState(args) {
  if (args.offline) {
    const file = path.resolve(args.offline);
    const content = readFileSync(file, 'utf8');
    if (file.endsWith('.json')) {
      const snapshot = JSON.parse(content);
      if (!Array.isArray(snapshot.list)) throw new Error('--offline 的 JSON 缺少 list');
      return {
        ...snapshot,
        trackedCount: snapshot.market?.trackedCount ?? snapshot.list.length,
        dailyTotalWan: snapshot.market?.dailyTotalWan ?? null,
      };
    }
    return parseInitialState(content);
  }
  return parseInitialState(await httpGet(BOX_OFFICE_SOURCE_URL));
}

async function main() {
  const args = parseArguments(process.argv.slice(2));
  const state = await readState(args);
  if (args.date && args.date !== state.date) {
    throw new Error(`票房归属日不匹配：要求 ${args.date}，数据源为 ${state.date}`);
  }
  console.log(`fetch-box-office: ${state.date} 当日实时票房，共 ${state.trackedCount} 部在映`);

  const top = selectTopByBoxOffice(state.list, CONTRACT.topN);
  const names = top.map((item) => item.name);
  let ratings = {};
  if (args.noRatings) {
    console.log('  （按 --no-ratings 跳过豆瓣评分抓取）');
  } else if (args.offline && state.ratings && !args.refreshRatings) {
    // 离线重算时复用快照里的评分，避免为了算综合分又去打豆瓣接口。
    ratings = state.ratings;
    console.log('  （离线模式复用快照评分）');
  } else {
    const cache = loadRatingCache(RATING_CACHE_PATH);
    await refreshTagPool(cache, { log: (line) => console.log(line) });
    ratings = await enrichRatings(names, cache, {
      log: (line) => console.log(line),
      retryMissing: args.refreshRatings,
    });
    if (!args.dryRun) saveRatingCache(RATING_CACHE_PATH, cache);
  }

  const rankingDate = resolveRankingDate(DAILY_ROOT, state.date);
  if (!rankingDate) throw new Error('未找到可用的 film-radar 日榜 bundle，无法确定 rankingDate');

  const data = buildBoxOfficeData({
    state: { ...state, list: state.list },
    ratings,
    rankingDate,
    contract: CONTRACT,
  });
  const errors = validateBoxOfficeData(data, CONTRACT);
  if (errors.length > 0) {
    throw new Error(`综合榜数据校验失败：\n- ${errors.join('\n- ')}`);
  }

  const snapshot = {
    version: 1,
    date: state.date,
    updatedAt: state.updatedAt,
    source: data.source,
    sourceUrl: data.sourceUrl,
    ratingSource: data.ratingSource,
    market: { dailyTotalWan: state.dailyTotalWan, trackedCount: state.trackedCount },
    list: state.list,
    ratings,
  };

  console.log(`  综合榜 Top${data.items.length}：${data.items.slice(0, 3)
    .map((item) => `${item.rank}. ${item.name} ${item.score}`)
    .join(' / ')}`);
  console.log(`  有评分 ${data.market.ratedCount} 部，暂无评分 ${data.market.ratingMissingCount} 部，挂载榜单 ${rankingDate}`);

  if (args.dryRun) {
    console.log('  （dry-run，未写文件）');
    return;
  }

  const rawDir = path.join(args.targetRoot, 'raw', 'box-office');
  const dataDir = path.join(args.targetRoot, 'data');
  mkdirSync(rawDir, { recursive: true });
  mkdirSync(dataDir, { recursive: true });
  writeFileSync(
    path.join(rawDir, `box-office-${state.date}.json`),
    JSON.stringify(snapshot, null, 2) + '\n',
    'utf8',
  );
  writeFileSync(
    path.join(dataDir, 'box_office.json'),
    JSON.stringify(data, null, 2) + '\n',
    'utf8',
  );
  // 评分缓存按 targetRoot 落盘，保持 --target 场景自洽。
  const cachePath = path.join(dataDir, 'box_office_ratings.json');
  if (!args.noRatings && existsSync(RATING_CACHE_PATH) && path.resolve(cachePath) !== path.resolve(RATING_CACHE_PATH)) {
    writeFileSync(cachePath, readFileSync(RATING_CACHE_PATH), 'utf8');
  }
  console.log(`  ✓ 已写出 raw/box-office/box-office-${state.date}.json 与 data/box_office.json`);
}

main().catch((error) => {
  console.error(`fetch-box-office failed: ${error.message}`);
  process.exitCode = 1;
});
