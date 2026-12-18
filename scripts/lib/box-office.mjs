/**
 * 院线票房 Top15 的纯计算层：解析、归一化、综合排序与契约校验。
 *
 * 单独成库的原因：fetch-box-office.mjs 需要联网，而 CI 的单测与 validate-content
 * 必须离线可复现。所有可验证的规则都放在这里，抓取脚本只负责取数与落盘。
 *
 * 口径（与 skills/film-radar/fields.json 的 boxOffice 段共享）：
 *   · 票房＝当日实时综合票房（万元），来源中国电影票房（zgdypw.cn）SSR 内嵌状态；
 *   · 评分＝豆瓣电影 10 分制评分，缺失时保留 null，绝不臆造；
 *   · 票房分用 log10(1+x) 压缩数量级后按当期最大值归一到 0–100；
 *   · 综合分 = 票房权重 × 票房分 + 评分权重 × (评分 × 10)；
 *   · 无评分时只按票房权重折算（等价于评分项缺席而非填 0），并标记 ratingMissing，
 *     既不臆造评分，也不会让「数据不全」的影片反而排在口碑片前面。
 */

import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const CONTRACT_PATH = path.join(projectRoot, 'skills', 'film-radar', 'fields.json');

export const BOX_OFFICE_SOURCE = '中国电影票房（zgdypw.cn）';
export const BOX_OFFICE_SOURCE_URL = 'https://zgdypf.zgdypw.cn/';
export const RATING_SOURCE = '豆瓣电影';
export const RATING_SOURCE_URL = 'https://movie.douban.com/';
export const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export function loadBoxOfficeContract(contractPath = CONTRACT_PATH) {
  const contract = JSON.parse(readFileSync(contractPath, 'utf8')).boxOffice;
  if (!contract) throw new Error('fields.json 缺少 boxOffice 字段契约');
  return contract;
}

/** 把「3.09亿」「5453.65万」「4748.36」统一成万元数值。 */
export function parseAmountWan(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value !== 'string') return null;
  const match = /^\s*([0-9]+(?:\.[0-9]+)?)\s*(亿|万)?\s*$/.exec(value);
  if (!match) return null;
  const number = Number.parseFloat(match[1]);
  if (!Number.isFinite(number)) return null;
  const factor = match[2] === '亿' ? 10_000 : 1;
  return number * factor;
}

/** 百分比字符串转数值；「<.%」这类残缺值返回 null。 */
export function parsePercent(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value !== 'string') return null;
  const match = /^\s*<?\s*([0-9]+(?:\.[0-9]+)?)\s*%\s*$/.exec(value);
  return match ? Number.parseFloat(match[1]) : null;
}

/**
 * 从 zgdypf.zgdypw.cn 的 SSR HTML 中抽出 window.__INITIAL_STATE__。
 * 页面会在脚本里内嵌完整 boxData.list，比 dashboard-ajax 稳定且无需签名。
 */
export function parseInitialState(html) {
  if (typeof html !== 'string' || html.length === 0) {
    throw new Error('票房源返回空内容');
  }
  const match = /window\.__INITIAL_STATE__\s*=\s*(\{.*?\});?\s*<\/script>/s.exec(html);
  if (!match) throw new Error('票房源未找到 window.__INITIAL_STATE__');
  let state;
  try {
    state = JSON.parse(match[1]);
  } catch (error) {
    throw new Error(`票房源内嵌状态解析失败: ${error.message}`);
  }
  const boxData = state?.boxData;
  const date = state?.dateRange?.endDate;
  if (!DATE_PATTERN.test(date ?? '')) throw new Error('票房源缺少合法的 endDate');
  if (!Array.isArray(boxData?.list) || boxData.list.length === 0) {
    throw new Error('票房源缺少影片明细');
  }
  const dailyTotalWan = parseAmountWan(
    boxData.nationalSales?.salesDesc
      ? `${boxData.nationalSales.salesDesc.value}${boxData.nationalSales.salesDesc.unit ?? ''}`
      : null,
  );
  const timestamp = boxData.updateTimestamp ?? boxData.nationalSales?.updateTimestamp;
  return {
    date,
    updatedAt: Number.isFinite(timestamp) ? new Date(timestamp).toISOString() : null,
    dailyTotalWan,
    trackedCount: boxData.list.length,
    list: boxData.list,
  };
}

/** 把原始 list 裁成票房前 N，保留原始数值与展示字符串，不做任何推算。 */
export function selectTopByBoxOffice(list, topN, ratings = {}) {
  const normalized = list
    .map((entry) => {
      const dailyBoxOfficeWan = parseAmountWan(entry.salesInWanDesc);
      if (dailyBoxOfficeWan === null) return null;
      return {
        name: String(entry.name ?? '').trim(),
        dailyBoxOffice: String(entry.salesInWanDesc ?? ''),
        dailyBoxOfficeWan,
        totalBoxOffice: String(entry.sumSalesDesc ?? ''),
        totalBoxOfficeWan: parseAmountWan(entry.sumSalesDesc),
        boxOfficeShare: String(entry.salesRateDesc ?? ''),
        boxOfficeShareValue: parsePercent(entry.salesRateDesc),
        showRate: String(entry.sessionRateDesc ?? ''),
        seatRate: String(entry.seatRateDesc ?? ''),
        releaseDays: Number.isFinite(entry.releaseDays) ? entry.releaseDays : null,
        code: String(entry.code ?? ''),
      };
    })
    .filter((entry) => entry && entry.name);

  normalized.sort(
    (a, b) => b.dailyBoxOfficeWan - a.dailyBoxOfficeWan || a.name.localeCompare(b.name, 'zh-CN'),
  );

  return normalized.slice(0, topN).map((entry, index) => {
    const rating = ratings[entry.name];
    return {
      ...entry,
      boxOfficeRank: index + 1,
      rating: typeof rating?.rating === 'number' ? rating.rating : null,
      ratingUrl: typeof rating?.ratingUrl === 'string' ? rating.ratingUrl : '',
      ratingSource: typeof rating?.rating === 'number' ? RATING_SOURCE : '',
    };
  });
}

/** 综合排序：返回带 score / rank / rankChange 的 items，以及大盘统计。 */
export function scoreAndRank(rawItems, contract, market = {}) {
  const weights = contract.weights ?? { boxOffice: 0.6, rating: 0.4 };
  const weightSum = weights.boxOffice + weights.rating;
  if (weightSum <= 0) throw new Error('综合分权重必须为正');

  const logs = rawItems.map((item) => Math.log10(1 + Math.max(0, item.dailyBoxOfficeWan)));
  const maxLog = Math.max(...logs, 1);

  const scored = rawItems.map((item, index) => {
    const boxOfficeScore = round1((100 * logs[index]) / maxLog);
    const ratingScore = item.rating === null ? null : round1(item.rating * 10);
    // 无评分时不臆造中性分：评分项整体缺席，只按票房权重折算，
    // 并把缺失标记带到页面；否则缺数据的影片会靠「少一项拖累」反超口碑片。
    const score = ratingScore === null
      ? round1((weights.boxOffice * boxOfficeScore) / weightSum)
      : round1(
          (weights.boxOffice * boxOfficeScore + weights.rating * ratingScore) / weightSum,
        );
    return {
      ...item,
      ratingMissing: item.rating === null,
      boxOfficeScore,
      ratingScore,
      score,
    };
  });

  scored.sort(
    (a, b) => b.score - a.score
      || b.dailyBoxOfficeWan - a.dailyBoxOfficeWan
      || a.name.localeCompare(b.name, 'zh-CN'),
  );
  scored.forEach((item, index) => {
    item.rank = index + 1;
    // 正数＝综合榜名次高于纯票房榜名次（口碑把片子推上来了）
    item.rankChange = item.boxOfficeRank - item.rank;
  });

  const ratedCount = scored.filter((item) => !item.ratingMissing).length;
  return {
    items: scored,
    market: {
      dailyTotalWan: market.dailyTotalWan ?? null,
      trackedCount: market.trackedCount ?? scored.length,
      topCount: scored.length,
      ratedCount,
      ratingMissingCount: scored.length - ratedCount,
    },
  };
}

/**
 * 组装 Hugo data 文件。rankingDate 是模块挂载的影视榜单日期；23:00 口径下
 * 与票房归属日同为 <date>，页面据此只在当天的影视榜单页显示，
 * 历史 bundle 完全不受影响、不需要回写。
 */
export function buildBoxOfficeData({ state, ratings, rankingDate, contract }) {
  const top = selectTopByBoxOffice(state.list, contract.topN, ratings);
  if (top.length === 0) throw new Error('票房前 N 为空');
  const { items, market } = scoreAndRank(top, contract, state);
  return {
    version: contract.version ?? 1,
    category: 'film-radar',
    date: state.date,
    rankingDate,
    updatedAt: state.updatedAt,
    updatedAtLabel: formatShanghaiTime(state.updatedAt),
    source: BOX_OFFICE_SOURCE,
    sourceUrl: BOX_OFFICE_SOURCE_URL,
    ratingSource: RATING_SOURCE,
    ratingSourceUrl: RATING_SOURCE_URL,
    method: {
      weights: contract.weights,
      topN: contract.topN,
      boxOffice: 'log10(1 + 当日票房万元) / log10(1 + 当期最大值) × 100',
      rating: '豆瓣评分 ÷ 10 × 100；无评分时不补默认值，评分项缺席只按票房权重折算',
      score: '票房分与评分分按权重加权，保留 1 位小数',
    },
    market,
    items,
  };
}

/** 契约校验：被 validate-content.mjs 与单测共用，失败信息带字段路径。 */
export function validateBoxOfficeData(data, contract, errors = []) {
  const prefix = 'data/box_office.json';
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    errors.push(`${prefix}: 必须是对象`);
    return errors;
  }
  if (!DATE_PATTERN.test(data.date ?? '')) errors.push(`${prefix}.date: 需要 YYYY-MM-DD`);
  if (!DATE_PATTERN.test(data.rankingDate ?? '')) {
    errors.push(`${prefix}.rankingDate: 需要 YYYY-MM-DD`);
  } else if (data.date && data.rankingDate > data.date) {
    errors.push(`${prefix}.rankingDate: 不能晚于票房归属日 ${data.date}`);
  }
  if (!isNonEmptyString(data.source) || !isNonEmptyString(data.sourceUrl)) {
    errors.push(`${prefix}: 缺少数据来源`);
  }
  if (!data.method || typeof data.method !== 'object') errors.push(`${prefix}.method: 缺少算法说明`);
  if (!Array.isArray(data.items) || data.items.length === 0) {
    errors.push(`${prefix}.items: 不能为空`);
    return errors;
  }
  if (data.items.length > contract.topN) {
    errors.push(`${prefix}.items: 超过契约 topN=${contract.topN}`);
  }
  const required = contract.item?.required ?? [];
  const numberFields = contract.item?.numberFields ?? [];
  const seen = new Set();
  data.items.forEach((item, index) => {
    const at = `${prefix}.items[${index}]`;
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      errors.push(`${at}: 必须是对象`);
      return;
    }
    for (const field of required) {
      if (item[field] === undefined || item[field] === null || item[field] === '') {
        errors.push(`${at}.${field}: 必填`);
      }
    }
    for (const field of numberFields) {
      if (typeof item[field] !== 'number' || !Number.isFinite(item[field])) {
        errors.push(`${at}.${field}: 必须是有限数值`);
      }
    }
    if (item.rank !== index + 1) errors.push(`${at}.rank: 必须按综合分顺序连续编号`);
    if (seen.has(item.name)) errors.push(`${at}.name: 影片重复 ${item.name}`);
    seen.add(item.name);
    if (item.score < 0 || item.score > 100) errors.push(`${at}.score: 超出 0–100`);
    if (item.rating !== null && (item.rating < 0 || item.rating > 10)) {
      errors.push(`${at}.rating: 超出 0–10`);
    }
    if (item.rating === null && item.ratingMissing !== true) {
      errors.push(`${at}.ratingMissing: 无评分时必须标记`);
    }
    if (item.ratingMissing === true && item.rating !== null) {
      errors.push(`${at}.ratingMissing: 与 rating 冲突`);
    }
  });
  if (data.market?.ratedCount !== data.items.filter((item) => item.rating !== null).length) {
    errors.push(`${prefix}.market.ratedCount: 与实际评分数不一致`);
  }
  for (let i = 1; i < data.items.length; i += 1) {
    if (data.items[i - 1].score < data.items[i].score) {
      errors.push(`${prefix}.items[${i}]: 综合分未按降序排列`);
    }
  }
  return errors;
}

/** 手工单独运行时的兜底：找 <= 票房归属日的最新一期影视 bundle 日期；无 bundle 时返回 null。
 *  自动化链路不用它——挂载日由 --ranking-date 显式绑定当日榜单，抓取时尚未生成 bundle。 */
export function resolveRankingDate(dailyRoot, date) {
  if (!existsSync(dailyRoot)) return null;
  let latest = null;
  for (const slug of readdirSync(dailyRoot).sort()) {
    const match = /film-radar-daily-(\d{4}-\d{2}-\d{2})$/.exec(slug);
    if (match && match[1] <= date && (!latest || match[1] > latest)) latest = match[1];
  }
  return latest;
}

/** 给页面一个无需时区换算的北京时间标签（UTC ISO 留给机器读）。 */
function formatShanghaiTime(iso) {
  if (!iso) return '';
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).format(new Date(iso));
}

function round1(value) {
  return Math.round(value * 10) / 10;
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}
