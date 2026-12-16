#!/usr/bin/env node

/**
 * 将「每日全球高分影视雷达」的原始报告（raw/film-radar/daily-film-radar-<date>.md）
 * 解析为 Stellar Compass 的 Hugo leaf bundle（index.md + ranking.json）。
 *
 * 用法：
 *   node scripts/import-film-radar.mjs [sourceDir] [targetRoot] [--overwrite] [--dry-run]
 *
 * - sourceDir：包含 daily-film-radar-YYYY-MM-DD.md 的目录，默认 <项目根>/raw/film-radar
 * - targetRoot：项目根目录，默认当前脚本所在项目
 * - 已存在的 bundle 会被跳过（除非 --overwrite）
 * - --dry-run 只打印解析结果，不写任何文件
 *
 * 报告中的「🏆 今日新推荐」章节是唯一的新增数据源；观察池、历史作品动态、
 * 影院观察等章节不计入 items。某天若零新增，则不生成 bundle（内容校验要求
 * items 非空），脚本会明确提示跳过。
 */

import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { loadSections, normalizeHeading } from './lib/report-sections.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(__dirname, '..');

const CATEGORY = 'film-radar';
const PERIOD = 'daily';
const SOURCE = 'automation-film-radar';
const SOURCE_URL = 'https://www.workbuddy.cn';
const FILE_PATTERN = /^daily-film-radar-(\d{4}-\d{2}-\d{2})\.md$/;
const FULLWIDTH_SPACE = '\u3000';

// 字段契约由 importer、validate-content、validate-item-quality 三处共享。
// 历史 bundle 没有 enhanced 字段与 summary，页面据此留空，不回写历史。
const FIELD_CONTRACT = JSON.parse(
  readFileSync(path.join(projectRoot, 'skills', 'film-radar', 'fields.json'), 'utf8'),
);
const SOURCES = FIELD_CONTRACT.sources;
const TRACKER_PATH = path.join(projectRoot, 'skills', 'film-radar', 'status-tracker.json');

// 报告只给出平台名，不给出深链，因此映射到平台主页；不臆造具体播放页地址。
const PLATFORM_URLS = [
  [/netflix/i, 'https://www.netflix.com'],
  [/hbo\s*max|\bmax\b|hulu/i, 'https://www.hbomax.com'],
  [/prime\s*video|mgm\+/i, 'https://www.primevideo.com'],
  [/apple\s*tv\+?/i, 'https://tv.apple.com'],
  [/disney\+/i, 'https://www.disneyplus.com'],
  [/crunchyroll/i, 'https://www.crunchyroll.com'],
  [/peacock/i, 'https://www.peacocktv.com'],
  [/paramount\+/i, 'https://www.paramountplus.com'],
  [/mubi/i, 'https://mubi.com'],
  [/哔哩哔哩|b站|bilibili/i, 'https://www.bilibili.com'],
  [/爱奇艺|iqiyi/i, 'https://www.iqiyi.com'],
  [/腾讯视频|极光tv/i, 'https://v.qq.com'],
  [/优酷|youku/i, 'https://www.youku.com'],
  [/芒果tv/i, 'https://www.mgtv.com'],
];

async function main() {
  const { sourceDir, targetRoot, overwrite, dryRun } = parseArguments();
  const roles = await loadSections(CATEGORY);
  const entries = await readdir(sourceDir, { withFileTypes: true });
  const files = entries
    .filter((entry) => entry.isFile() && FILE_PATTERN.test(entry.name))
    .map((entry) => entry.name)
    .sort();

  if (files.length === 0) {
    console.log(`import-film-radar: ${sourceDir} 下没有找到 daily-film-radar-*.md`);
    return;
  }

  let written = 0;
  let skipped = 0;
  let briefings = 0;
  let failed = 0;

  for (const file of files) {
    const date = FILE_PATTERN.exec(file)[1];
    const slug = `film-radar-daily-${date}`;
    const bundlePath = path.join(targetRoot, 'content', 'rankings', CATEGORY, PERIOD, slug);

    if (!overwrite && existsSync(bundlePath)) {
      console.log(`skip (exists): ${slug}`);
      skipped += 1;
      continue;
    }

    try {
      const markdown = await readFile(path.join(sourceDir, file), 'utf8');
      const items = parseRecommendations(markdown, roles.newRecommendations);
      const isBriefing = items.length === 0;
      const finalItems = isBriefing ? [buildBriefingItem(markdown, date)] : items;

      const ranking = {
        category: CATEGORY,
        period: PERIOD,
        date,
        source: SOURCE,
        sourceUrl: SOURCE_URL,
        sources: SOURCES,
        items: finalItems,
      };
      // 只对新生成的 bundle 计算影视版跨期数据；历史 ranking.json 一律只读。
      const summary = buildFilmSummary(targetRoot, date, finalItems);
      if (summary) ranking.summary = summary;
      const frontMatter = {
        title: `今日全球高分影视雷达 ${date}`,
        description: buildDescription(finalItems, date, isBriefing),
        // 纯日历日期 = 榜单归属日，不是发布时间（同 import-github-trending）。
        date,
        rankingKey: date,
        slug,
        categories: [CATEGORY],
        periods: [PERIOD],
        tags: ['影视', '推荐', '评分'],
        draft: false,
      };

      if (dryRun) {
        const label = isBriefing ? 'briefing' : `${finalItems.length} items`;
        console.log(`dry-run: ${slug}（${label}）`);
        for (const item of finalItems) {
          console.log(`  ${item.rank}. [${item.id ?? '—'}] ${item.name} — ${item.score ?? '—'}`);
          console.log(`     type=${item.type ?? '—'} platform=${item.platform ?? '—'} url=${item.url}`);
          console.log(`     desc=${item.description}`);
          console.log(`     tags=${(item.tags ?? []).join('、') || '—'}`);
          console.log(`     comment=${(item.comment ?? '').slice(0, 60)}…`);
        }
        if (isBriefing) briefings += 1;
        else written += 1;
        continue;
      }

      const indexContent = matterStringify(
        renderBody(markdown, isBriefing, roles),
        frontMatter,
      );

      await mkdir(bundlePath, { recursive: true });
      await writeFile(path.join(bundlePath, 'index.md'), indexContent, 'utf8');
      await writeFile(
        path.join(bundlePath, 'ranking.json'),
        JSON.stringify(ranking, null, 2) + '\n',
        'utf8',
      );
      console.log(`imported: ${slug} (${isBriefing ? 'briefing' : finalItems.length + ' items'})`);
      if (isBriefing) briefings += 1;
      else written += 1;
    } catch (error) {
      console.error(`failed: ${slug} — ${error.message}`);
      failed += 1;
    }
  }

  console.log(
    `\nimport-film-radar: ${written} written, ${briefings} briefings, ${skipped} skipped, ${failed} failed`,
  );
  if (failed > 0) process.exitCode = 1;
}

// ---- 报告解析 ----

function parseRecommendations(markdown, headings) {
  const lines = markdown.split(/\r?\n/);
  const pattern =
    (headings ?? []).length > 0
      ? (normalized) => headings.includes(normalized)
      : (normalized) => /今日新推荐/.test(normalized);
  const start = lines.findIndex(
    (line) => /^##\s+/.test(line.trim()) && pattern(normalizeHeading(line)),
  );
  if (start === -1) return [];

  const body = [];
  for (let i = start + 1; i < lines.length; i += 1) {
    if (/^##\s+/.test(lines[i])) break;
    body.push(lines[i]);
  }
  return splitEntries(body);
}

/**
 * 当日无正式推荐时，用报告的「一句话总结」生成一条简报占位，
 * 保证历史日期仍有榜单页面，而不是直接缺失。
 */
function buildBriefingItem(markdown, date) {
  const summary =
    extractOneLiner(markdown) || `2026-${date.slice(5, 7)}-${date.slice(8)} 无新增正式推荐。`;
  return {
    rank: 1,
    briefing: true,
    name: '本期无新增正式推荐',
    url: SOURCE_URL,
    description: summary,
    type: '简报',
    platform: '—',
    score: '—',
    tags: [],
    comment: '',
  };
}

function extractOneLiner(markdown) {
  const match = /一句话总结[：:]\s*(.+?)(?=\n\n|\n## |$)/s.exec(markdown);
  if (!match) return null;
  return cleanValue(match[1]).replace(/\n/g, ' ');
}

function splitEntries(sectionLines) {
  // 先按 h3 切块
  const blocks = [];
  let current = null;

  for (const line of sectionLines) {
    if (/^###\s+/.test(line)) {
      if (current) blocks.push(current);
      current = { lines: [], heading: line.trim().replace(/^###\s+/, '') };
      continue;
    }
    if (current) current.lines.push(line);
  }
  if (current) blocks.push(current);

  // 只有「标题带 F0XX 编号」或「正文带 - **作品编号**」的块才是作品。
  // 其余块（📊 真实口碑 / 📈 口碑判断 / 为什么值得看 / 适合谁 / 零新增说明）
  // 是上一个作品的细分段落，并入其中——否则会被误当成独立作品。
  const entries = [];
  for (const block of blocks) {
    if (isWorkBlock(block)) {
      entries.push({ heading: block.heading, lines: block.lines.slice(), isWork: true });
      continue;
    }
    const previous = entries[entries.length - 1];
    if (previous) previous.lines.push(`### ${block.heading}`, ...block.lines);
  }

  return entries
    .filter((entry) => entry.isWork)
    .map((entry, index) => buildItem(entry, index + 1))
    .filter((item) => item !== null)
    .map((item, index) => ({ ...item, rank: index + 1 }));
}

// 注意：报告里的冒号可能是半角 : 或全角 U+FF1A，这里显式写出码点避免字符歧义。
// 作品编号可能写成列表项、顶格纯文本或表格首列，三种都要认。
const ID_FIELD_PATTERN = /^(?:[-*]\s+|\|\s*)?(?:\*\*)?\s*作品编号\s*(?:\*\*)?\s*(?::|\uFF1A)/;

// 顶格纯文本字段（`作品编号：**F073**`）用白名单识别，避免把正文句子里的冒号当字段。
// 同一份白名单也用于正文排版：把连续字段行转成两列表格，避免 Goldmark 把它们合成一整段。
const FIELD_LABELS = [
  '作品编号',
  '综合推荐指数',
  '推荐等级',
  '类型',
  '国家/地区',
  '年份',
  '当前状态',
  '首播/上线日期',
  '首播日期',
  '当前播出进度',
  '可观看平台',
  '流媒体地区限制',
];
const PLAIN_FIELD_PATTERN = new RegExp(
  `^(?:\\*\\*)?(${FIELD_LABELS.join('|')})(?:\\*\\*)?\\s*(?::|\\uFF1A)\\s*(.+)$`,
);
const WORK_FIELD_LINE = new RegExp(
  `^(?:[-*]\\s+|\\|\\s*)?(?:\\*\\*)?(${FIELD_LABELS.join('|')})(?:\\*\\*)?\\s*(?::|\\uFF1A)\\s*(.+)$`,
);

function isWorkBlock(block) {
  if (/^(F\d{2,4})\b/.test(block.heading)) return true;
  return block.lines.some((line) => ID_FIELD_PATTERN.test(line.trim()));
}

function buildItem(entry, fallbackRank) {
  const { name, id: headingId } = parseHeading(entry.heading);
  if (!name) return null;

  const fields = collectFields(entry.lines);
  const id = headingId ?? normalizeId(fields.get('作品编号'));
  const ratings = parseRatings(entry.lines);
  const why = parseProse(entry.lines, /为什么值得看/);
  const audience = parseProse(entry.lines, /适合谁/);
  const type = cleanValue(fields.get('类型'));
  const region = cleanValue(fields.get('国家/地区'));
  const platform = cleanValue(fields.get('可观看平台'));
  const parsedScore = parseScore(fields);

  const item = {
    rank: fallbackRank,
    ...(id ? { id } : {}),
    name,
    url: resolveUrl(platform),
    description: buildItemDescription(ratings, fields),
    type: type || '未标注',
    platform: platform || '暂无可靠数据',
    score: parsedScore.score || '暂无可靠数据',
    tags: buildTags(type, region),
    comment: [why, audience ? `适合谁：${audience}` : ''].filter(Boolean).join(' '),
  };

  // enhanced 字段：只在新生成的 bundle 上写入，供统计层/图表/档案/排序使用。
  // 历史 bundle 没有这些字段，模板据此留空，不做回填。
  if (parsedScore.scoreValue !== null) item.scoreValue = parsedScore.scoreValue;
  if (parsedScore.scoreTier) item.scoreTier = parsedScore.scoreTier;
  const year = Number.parseInt(cleanValue(fields.get('年份')), 10);
  if (Number.isFinite(year)) item.year = year;
  for (const [key, value] of Object.entries({
    country: region,
    currentStatus: cleanValue(fields.get('当前状态')),
    releaseDate: cleanValue(fields.get('首播/上线日期') || fields.get('首播日期')),
    regionLimit: cleanValue(fields.get('流媒体地区限制')),
  })) {
    if (value) item[key] = value;
  }
  return item;
}

function parseHeading(heading) {
  // 支持两种写法：
  //   F059 · 瑞克和莫蒂 第九季 / Rick and Morty Season 9
  //   1. 中文名 / Original Title
  let text = heading.replace(/^\d+[.、]\s*/, '');
  let id = null;

  const idMatch = /^(F\d{2,4})\s*[·•\-–—]?\s*/.exec(text);
  if (idMatch) {
    id = idMatch[1];
    text = text.slice(idMatch[0].length);
  }

  // 只在标题被书名号整体包裹时才剥离，避免把「《绅士们》第二季」截成「绅士们》第二季」
  const wrapped = /^[《【](.+?)[》】]\s*$/.exec(text);
  const name = (wrapped ? wrapped[1] : text).trim();
  return { name, id };
}

/**
 * 报告里出现过四种字段写法，都要支持：
 *   - **作品编号：F059**（列表项）
 *   **作品编号**：F078           （顶格加粗）
 *   作品编号：**F073**           （顶格纯文本）
 *   | **作品编号** | **F076** |  （两列表格）
 */
function collectFields(lines) {
  const fields = new Map();
  const setField = (key, value) => {
    const cleanKey = key.replace(/\*\*/g, '').trim();
    const cleanValue = value.replace(/\*\*/g, '').trim();
    if (cleanKey && cleanValue && !fields.has(cleanKey)) fields.set(cleanKey, cleanValue);
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    // 表格行
    const table = /^\|(.+)\|$/.exec(trimmed);
    if (table) {
      const cells = table[1].split('|');
      if (cells.length >= 2) {
        const key = cells[0].trim();
        const value = cells[1].trim();
        const isDivider = /^[-:\s]+$/.test(value);
        if (key && value && !isDivider && key !== '项目') setField(key, value);
      }
      continue;
    }

    const stripped = trimmed.replace(/^[-*]\s+/, '');

    // 纯文本 / 加粗的「字段：值」，按全角空格拆分（报告常把多字段串在一行）
    for (const segment of stripped.split(FULLWIDTH_SPACE)) {
      const match = PLAIN_FIELD_PATTERN.exec(segment.trim()) ?? /^(.+?)\s*(?::|\uFF1A)\s*(.+)$/.exec(segment.trim());
      if (!match) continue;
      setField(match[1], match[2]);
    }
  }

  return fields;
}

function parseRatings(lines) {
  const rows = [];
  let inTable = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (/真实口碑|口碑数据/.test(trimmed)) {
      inTable = true;
      continue;
    }
    if (!inTable) continue;
    if (!trimmed.startsWith('|')) {
      if (rows.length > 0 && /^(#{3,4}\s|\*\*📈|\*\*为什么|\*\*适合)/.test(trimmed)) break;
      continue;
    }

    const cells = trimmed
      .replace(/^\|/, '')
      .replace(/\|$/, '')
      .split('|')
      .map((cell) => cell.replace(/\*\*/g, '').trim());

    if (cells.length < 2) continue;
    if (/^平台$/.test(cells[0]) || cells.every((cell) => /^[-:\s]*$/.test(cell))) continue;

    rows.push({
      platform: cleanLabel(cells[0]),
      score: cells[1],
      sample: cells[2] ?? '',
    });
    if (rows.length >= 4) break;
  }

  return rows;
}

function parseProse(lines, labelPattern) {
  for (let i = 0; i < lines.length; i += 1) {
    if (!labelPattern.test(lines[i])) continue;

    const inline = /[：:]\s*(.+)$/.exec(lines[i].replace(/\*\*/g, ''));
    if (inline) return inline[1].trim();

    // 标题行写法（`### 为什么值得看`）：取其后第一个正文段落
    for (let j = i + 1; j < lines.length; j += 1) {
      const text = lines[j].trim();
      if (!text) continue;
      if (/^(#{1,6}\s|[-*]\s|\|)/.test(text)) break;
      return text;
    }
  }
  return '';
}

function normalizeId(value) {
  const match = /(F\d{2,4})/.exec(cleanValue(value));
  return match ? match[1] : null;
}

/**
 * 推荐指数同时产出展示字符串与可计算字段。
 * 历史上 score 有 8 种写法（92/100 🔥、92 / 100 🔥、87/100 ⭐ 推荐…），
 * 全部字符串导致排序、图表、平均评分都做不了。
 */
function parseScore(fields) {
  const index = cleanValue(fields.get('综合推荐指数'));
  const level = cleanValue(fields.get('推荐等级'));
  if (!index) return { score: '', scoreValue: null, scoreTier: null };
  // 等级图标跨多个 Unicode 区间：🏆🔥🧪 在 1F3xx/1F9xx，⭐ 在 2B50。
  const emoji = level
    ? (level.match(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]/gu) ?? [])[0]
    : null;
  const tier = emoji && FIELD_CONTRACT.score.tiers.includes(emoji) ? emoji : null;
  const match = /(\d{1,3})/.exec(index);
  let scoreValue = match ? Number.parseInt(match[1], 10) : null;
  if (scoreValue !== null &&
      (scoreValue < FIELD_CONTRACT.score.min || scoreValue > FIELD_CONTRACT.score.max)) {
    scoreValue = null;
  }
  return {
    score: emoji ? `${index} ${emoji}` : index,
    scoreValue,
    scoreTier: tier,
  };
}

/**
 * 影视版跨期数据：只读同分类已落地的历史 ranking.json 与脚本派生的状态库，
 * 不写任何历史文件。没有上期可对比时整体缺席，页面对应模块留空。
 */
function buildFilmSummary(targetRoot, date, items) {
  const dailyRoot = path.join(targetRoot, 'content', 'rankings', CATEGORY, PERIOD);
  let previous = null;
  try {
    for (const slug of readdirSync(dailyRoot).sort()) {
      const jsonPath = path.join(dailyRoot, slug, 'ranking.json');
      if (!existsSync(jsonPath)) continue;
      const candidate = JSON.parse(readFileSync(jsonPath, 'utf8'));
      if (candidate.date && candidate.date < date && (!previous || candidate.date > previous.date)) {
        previous = candidate;
      }
    }
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  if (!previous) return null;

  const tracker = JSON.parse(readFileSync(TRACKER_PATH, 'utf8'));
  const stats = tracker.stats ?? {};
  const maxId = (tracker.works ?? []).reduce((max, work) => {
    const num = /^F(\d{2,4})$/.exec(work.id ?? '')?.[1];
    return num ? Math.max(max, Number.parseInt(num, 10)) : max;
  }, 0);
  const realItems = items.filter((item) => !item.briefing);
  const prevItems = (previous.items ?? []).filter((item) => item.name !== '本期无新增正式推荐');
  const dayMs = 24 * 60 * 60 * 1000;
  const gap = Math.round((Date.parse(`${date}T00:00:00Z`) - Date.parse(`${previous.date}T00:00:00Z`)) / dayMs);

  return {
    prevDate: previous.date,
    prevGapDays: gap,
    itemCount: realItems.length,
    prevItemCount: prevItems.length,
    newCount: realItems.length,
    newNames: realItems.map((item) => item.name),
    cumulativeRecommended: stats.totalRecommended ?? (tracker.works ?? []).length,
    observationPool: stats.observationPool ?? 0,
    nextId: `F${String(maxId + 1).padStart(3, '0')}`,
  };
}

function buildItemDescription(ratings, fields) {
  if (ratings.length > 0) {
    return ratings
      .map((row) => {
        const sample = row.sample && !/^[-—]*$/.test(row.sample) ? `(${row.sample})` : '';
        return `${row.platform}${row.score}${sample}`;
      })
      .join(' · ');
  }

  // 没有口碑表格时退回状态/进度等可靠字段，绝不编造评分
  const fallback = ['当前状态', '首播/上线日期', '上映日期']
    .map((key) => fields.get(key))
    .filter(Boolean)
    .join(' · ');
  return fallback || '暂无可靠数据';
}

function buildTags(type, region) {
  const tags = [];
  const push = (value) => {
    const cleaned = (value ?? '').trim();
    if (cleaned && !tags.includes(cleaned)) tags.push(cleaned);
  };

  for (const part of (type ?? '').split(/[/／·、,，]/)) push(cleanLabel(part));
  if (region) push(cleanLabel(region));
  return tags.slice(0, 5);
}

function resolveUrl(platform) {
  const text = platform ?? '';
  let best = null;
  for (const [pattern, url] of PLATFORM_URLS) {
    const match = pattern.exec(text);
    if (!match) continue;
    // 报告里先提到的平台才是主平台，按出现位置选，而不是按映射表顺序
    if (!best || match.index < best.index) best = { index: match.index, url };
  }
  return best ? best.url : SOURCE_URL;
}

function cleanValue(value) {
  if (!value) return '';
  return value.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
}

/** 去掉括注，避免「传记（全 4 集）」这类尾巴进标签和摘要 */
function cleanLabel(value) {
  return (value ?? '')
    .replace(/[（(][^）)]*[）)]/g, '')
    .replace(/\*\*/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// ---- 渲染 ----

/**
 * description 会进入 HTML meta 与列表页，必须与实际内容一致。
 *
 * 零新增日历史上会把 briefing 的占位条目「本期无新增正式推荐」当成一部正式推荐计数，
 * 页面上写成了「共 1 部正式推荐，榜首《本期无新增正式推荐》（—）」——10-26 的错误文案
 * 已经进过线上页面的 meta/SEO。因此零新增日直接走固定文案，不经过条目计数。
 */
function buildDescription(items, date, isBriefing) {
  if (isBriefing) {
    return `${date} 影视雷达：今日无新增正式推荐，含观察池进展与风险提示。`;
  }
  const top = items[0];
  const score = top.score && top.score !== '暂无可靠数据' ? `（${top.score}）` : '';
  return `${date} 影视雷达共 ${items.length} 部正式推荐，榜首《${top.name}》${score}。`;
}

// 零新增日的正文重排顺序：先说明本期确实无新增，然后是风险（负向反转/造假跟踪）、
// 当日重点判断、观察池变动，最后是候选拦截明细。按 raw 的原始叙事顺序排版时，
// 读者要翻两三屏才能看到当天真正有价值的信息。
const BRIEFING_SECTION_ORDER = [
  'newRecommendations',
  'risk',
  'spotlight',
  'watchPool',
  'interception',
];

function renderBody(markdown, isBriefing, roles) {
  const body = stripLeadingHeading(markdown);
  return isBriefing ? reorderBriefingSections(body, roles) : normalizeWorkFieldTables(body);
}

/**
 * 报告里的作品字段是多行「字段：值」，Goldmark 会把它们渲染成一整段连续文字，
 * 长页面上很难扫读。这里转成两列 Markdown 表格（unsafe=false，不塞 HTML），
 * 只影响新生成的 bundle 正文，历史 index.md 保持原样。
 */
function normalizeWorkFieldTables(body) {
  const lines = body.split(/\r?\n/);
  const output = [];
  let pending = [];
  const flush = () => {
    if (pending.length === 0) return;
    output.push('| 字段 | 值 |', '|------|----|');
    for (const [key, value] of pending) output.push(`| ${key} | ${value.replace(/\|/g, '\\|')} |`);
    output.push('');
    pending = [];
  };

  for (const line of lines) {
    const match = WORK_FIELD_LINE.exec(line.trim());
    if (match) {
      pending.push([match[1], match[2].replace(/\*\*/g, '').trim()]);
      continue;
    }
    flush();
    output.push(line);
  }
  flush();
  return output.join('\n');
}

function reorderBriefingSections(body, roles) {
  const lines = body.split(/\r?\n/);
  const preamble = [];
  let i = 0;
  while (i < lines.length && !/^##\s+/.test(lines[i])) {
    preamble.push(lines[i]);
    i += 1;
  }

  const sections = [];
  while (i < lines.length) {
    const heading = lines[i];
    i += 1;
    const sectionBody = [];
    while (i < lines.length && !/^##\s+/.test(lines[i])) {
      sectionBody.push(lines[i]);
      i += 1;
    }
    sections.push({
      heading,
      body: sectionBody,
      order: sectionPriority(heading, roles),
      index: sections.length,
    });
  }

  // 稳定排序：同优先级内保持 raw 的原始先后顺序
  const ordered = [...sections].sort((a, b) => a.order - b.order || a.index - b.index);
  const output = [...preamble];
  for (const section of ordered) output.push(section.heading, ...section.body);
  return output.join('\n').trim();
}

function sectionPriority(headingLine, roles) {
  const heading = normalizeHeading(headingLine);
  for (let priority = 0; priority < BRIEFING_SECTION_ORDER.length; priority += 1) {
    if ((roles[BRIEFING_SECTION_ORDER[priority]] ?? []).includes(heading)) return priority;
  }
  return BRIEFING_SECTION_ORDER.length; // 未命中的章节原样保留，排在最后
}

function stripLeadingHeading(markdown) {
  const lines = markdown.split(/\r?\n/);
  const headingIndex = lines.findIndex((line) => /^#\s+/.test(line));
  if (headingIndex === -1) return markdown.trim();

  let start = headingIndex + 1;
  while (start < lines.length && lines[start].trim() === '') start += 1;
  return lines.slice(start).join('\n').trim();
}

function matterStringify(content, data) {
  const ordered = [
    'title',
    'description',
    'date',
    'rankingKey',
    'slug',
    'categories',
    'periods',
    'tags',
    'draft',
  ];
  const yaml = ['---'];
  for (const key of ordered) {
    const value = data[key];
    if (Array.isArray(value)) {
      yaml.push(`${key}:`);
      for (const entry of value) yaml.push(`  - ${JSON.stringify(entry)}`);
    } else if (typeof value === 'boolean') {
      yaml.push(`${key}: ${value}`);
    } else {
      yaml.push(`${key}: ${JSON.stringify(value)}`);
    }
  }
  yaml.push('---');
  return `${yaml.join('\n')}\n\n${content}\n`;
}

function parseArguments() {
  const positional = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));
  const flags = process.argv.slice(2).filter((arg) => arg.startsWith('--'));

  return {
    sourceDir: path.resolve(positional[0] ?? path.join(projectRoot, 'raw', 'film-radar')),
    targetRoot: path.resolve(positional[1] ?? projectRoot),
    overwrite: flags.includes('--overwrite'),
    dryRun: flags.includes('--dry-run'),
  };
}

main().catch((error) => {
  console.error(`import-film-radar failed: ${error.message}`);
  process.exitCode = 1;
});
