/**
 * 豆瓣评分补全层：给院线票房 Top15 补 10 分制评分。
 *
 * 设计约束：
 *   · 票房与评分是两套独立数据源，评分缺失必须保留 null，不填中位数、不猜分；
 *   · 结果缓存在 data/box_office_ratings.json，命中缓存不再发请求，
 *     避免每天重复打豆瓣接口被限流；null 也进缓存，带 TTL 后才重试；
 *   · 抓取失败只降级为「暂无评分」，绝不阻断票房榜生成与发布。
 */

import { execFile } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { promisify } from 'node:util';

import { RATING_SOURCE_URL } from './box-office.mjs';

const exec = promisify(execFile);
const UA_DESKTOP = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const UA_MOBILE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
const NULL_TTL_DAYS = 7;
const TAG_TTL_DAYS = 7;
const TAGS = ['热门', '最新', '院线', '华语', '欧美', '豆瓣高分'];

export function loadRatingCache(cachePath) {
  if (!existsSync(cachePath)) {
    return { version: 1, updatedAt: null, tagPoolAt: null, tagPool: {}, entries: {} };
  }
  try {
    const cache = JSON.parse(readFileSync(cachePath, 'utf8'));
    return {
      version: 1,
      updatedAt: cache.updatedAt ?? null,
      tagPoolAt: cache.tagPoolAt ?? null,
      tagPool: cache.tagPool ?? {},
      entries: cache.entries ?? {},
    };
  } catch {
    return { version: 1, updatedAt: null, tagPoolAt: null, tagPool: {}, entries: {} };
  }
}

export function saveRatingCache(cachePath, cache) {
  cache.updatedAt = new Date().toISOString();
  writeFileSync(cachePath, JSON.stringify(cache, null, 2) + '\n', 'utf8');
}

function normalizeTitle(value) {
  return String(value ?? '')
    .replace(/[：:·・「」『』\s]/g, '')
    .replace(/[“”"']/g, '')
    .toLowerCase();
}

/**
 * curl 优先（对豆瓣的 TLS 指纹更友好），不可用时退回 node fetch。
 * 必须显式检查 HTTP 状态：豆瓣限流时常返回非 2xx 或空体，若当成「查无此片」
 * 就会把一次临时失败写进缓存锁 7 天，当天榜单白丢一半评分。
 */
async function httpGet(url, userAgent) {
  try {
    const { stdout } = await exec('curl', [
      '-s', '-f', '-m', '20', '-A', userAgent, '-w', '\n%{http_code}', url,
    ], { maxBuffer: 4 * 1024 * 1024 });
    const split = stdout.lastIndexOf('\n');
    const body = stdout.slice(0, split);
    const status = Number.parseInt(stdout.slice(split + 1).trim(), 10);
    if (status >= 200 && status < 300 && body.length > 0) return body;
    throw new Error(`HTTP ${status || 'empty'}`);
  } catch {
    const response = await fetch(url, { headers: { 'User-Agent': userAgent } });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.text();
  }
}

/**
 * 豆瓣标签池一次能返回大量带 rate 的影片，先把它们灌进缓存，
 * 这样后续只有真正冷门的片名才需要逐条 suggest + 条目页请求。
 */
export async function refreshTagPool(cache, { log = () => {}, delayMs = 250 } = {}) {
  if (cache.tagPoolAt && daysSince(cache.tagPoolAt) < TAG_TTL_DAYS) return 0;
  let added = 0;
  for (const tag of TAGS) {
    for (let start = 0; start < 300; start += 100) {
      try {
        const url = `https://movie.douban.com/j/search_subjects?type=movie&tag=${encodeURIComponent(tag)}&sort=recommend&page_limit=100&page_start=${start}`;
        const subjects = JSON.parse(await httpGet(url, UA_DESKTOP)).subjects ?? [];
        for (const subject of subjects) {
          const key = String(subject.title ?? '').trim();
          if (!key) continue;
          const rating = Number.parseFloat(subject.rate);
          if (!Number.isFinite(rating)) continue;
          cache.tagPool[key] = {
            rating,
            ratingUrl: `https://movie.douban.com/subject/${subject.id}/`,
          };
          added += 1;
        }
        if (subjects.length < 100) break;
      } catch { /* 单个标签失败不影响整体 */ }
      await sleep(delayMs);
    }
  }
  cache.tagPoolAt = new Date().toISOString();
  log(`  豆瓣标签池刷新：${Object.keys(cache.tagPool).length} 部（新增/更新 ${added}）`);
  return added;
}

/** 单个片名：先命中标签池，再 subject_suggest，最后移动端条目页取 ratingValue。 */
export async function lookupRating(name, cache, { delayMs = 350 } = {}) {
  const pooled = Object.entries(cache.tagPool).find(
    ([title]) => normalizeTitle(title) === normalizeTitle(name),
  )?.[1];
  if (pooled) return pooled;

  try {
    const url = `https://movie.douban.com/j/subject_suggest?q=${encodeURIComponent(name)}`;
    const suggestions = JSON.parse(await httpGet(url, UA_DESKTOP));
    const hit = (suggestions ?? []).find(
      (entry) => entry.type === 'movie' && normalizeTitle(entry.title) === normalizeTitle(name),
    ) ?? (suggestions ?? []).find((entry) => entry.type === 'movie');
    if (!hit) return { rating: null, ratingUrl: '' };
    await sleep(delayMs);
    const page = await httpGet(`https://m.douban.com/movie/subject/${hit.id}/`, UA_MOBILE);
    const value = /ratingValue"\s+content="([0-9.]+)"/.exec(page)?.[1];
    const rating = value ? Number.parseFloat(value) : null;
    return {
      rating: Number.isFinite(rating) ? rating : null,
      ratingUrl: `https://movie.douban.com/subject/${hit.id}/`,
    };
  } catch {
    // 临时失败不写缓存，下次运行立刻重试，而不是被 TTL 锁住。
    return { rating: null, ratingUrl: '', transient: true };
  }
}

/** 批量补全，返回 {片名: {rating, ratingUrl}}；失败项写 null 并带 TTL。 */
export async function enrichRatings(names, cache, options = {}) {
  const { log = () => {}, delayMs = 500, retryMissing = false } = options;
  const result = {};
  for (const name of names) {
    const cached = cache.entries[name];
    if (!retryMissing && cached
        && (cached.rating !== null || daysSince(cached.fetchedAt) < NULL_TTL_DAYS)) {
      result[name] = cached;
      continue;
    }
    const found = await lookupRating(name, cache, { delayMs });
    if (found.transient) {
      // 保留旧的已确认结果（若有），否则本次按「暂无评分」展示但绝不落缓存。
      result[name] = cached ?? { rating: null, ratingUrl: '' };
      log(`    ${name}: 抓取失败，下次自动重试`);
      await sleep(delayMs * 2);
      continue;
    }
    cache.entries[name] = { rating: found.rating, ratingUrl: found.ratingUrl, fetchedAt: new Date().toISOString() };
    result[name] = cache.entries[name];
    log(`    ${name}: ${found.rating ?? '暂无评分'}`);
    await sleep(delayMs);
  }
  return result;
}

function daysSince(iso) {
  if (!iso) return Infinity;
  const time = Date.parse(iso);
  return Number.isFinite(time) ? (Date.now() - time) / 86_400_000 : Infinity;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export { RATING_SOURCE_URL };
