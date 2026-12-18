/**
 * 每日双榜统一日期口径（Asia/Shanghai）。
 *
 * 定时任务在北京时间 23:00 运行，此时「当天」已过 23 小时：GitHub Trending
 * 的 daily 是滑动 24 小时窗口，抓取到的 star 增量几乎全部属于当天；影视雷达
 * 能检索到的欧美内容也已覆盖当天。因此数据归属日 = 运行当天，不再标注昨天。
 *
 * 单点事实源：run-daily.mjs 与 fetch-trending.mjs 共用本模块，避免两处默认
 * 口径各自漂移（历史上曾因「一个按 UTC 一个按 Asia/Shanghai」错位一期）。
 */

/** 默认数据归属日相对运行日的偏移；23:00 口径下为「当天」。 */
export const DEFAULT_DATE_SHIFT = 0;

/** Asia/Shanghai 的 YYYY-MM-DD；shiftDays 支持取昨天/明天。 */
export function shanghaiDate(shiftDays = DEFAULT_DATE_SHIFT, now = new Date()) {
  const shifted = new Date(now.getTime() + shiftDays * 86_400_000);
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(shifted);
}

/**
 * 解析 --date：显式日期优先，today/yesterday 便于手工重跑，缺省取当天。
 * `true` 表示命令行只写了 --date 没跟值，按缺省处理。
 */
export function resolveDailyDate(value, now = new Date()) {
  if (value === undefined || value === null || value === '' || value === true) {
    return shanghaiDate(DEFAULT_DATE_SHIFT, now);
  }
  const text = String(value).toLowerCase();
  if (text === 'today') return shanghaiDate(0, now);
  if (text === 'yesterday') return shanghaiDate(-1, now);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) {
    throw new Error(`--date 需要形如 YYYY-MM-DD（或 today/yesterday），收到：${value}`);
  }
  return text;
}
