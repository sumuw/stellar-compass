import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

import { validateBundle } from '../scripts/lib/ranking-content.mjs';

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const importer = join(projectRoot, 'scripts', 'import-film-radar.mjs');
const libraryScript = join(projectRoot, 'scripts', 'import-reports-to-library.py');
const hugo = existsSync(join(projectRoot, '.tools', 'hugo', 'hugo.exe'))
  ? join(projectRoot, '.tools', 'hugo', 'hugo.exe')
  : 'hugo';

const REPORT = `# 每日全球高分影视雷达 2026-12-16

> **一句话总结**：今日 1 部正式推荐。

## 🏆 今日新推荐

### 1. 深海回声 / Deep Echo

- **作品编号：** F100
- **综合推荐指数：** 92/100
- **推荐等级：** 🔥 强烈推荐
- **类型：** 纪录片 / 自然
- **国家/地区：** 英国
- **年份：** 2026
- **当前状态：** 全球流媒体已上线
- **首播/上线日期：** 2026-12-01
- **可观看平台：** Netflix
- **流媒体地区限制：** 全球

#### 📊 真实口碑

| 平台 | 评分 | 评价人数 |
|------|------|----------|
| 豆瓣 | 8.9 | 12,345 |
| Rotten Tomatoes | 95%（影评）/ 92%（观众） | — |

#### 为什么值得看

镜头语言克制，把深海生态的脆弱与壮阔同时拍了出来，专业端与中文端口碑同向。

#### 适合谁

喜欢自然纪录片与慢节奏影像的观众。

## 👀 高分观察池

### 1. 某观察作品 / Watch This

维持观察，等待国际端出分。
`;

const BRIEFING_REPORT = `# 每日全球高分影视雷达 2026-12-16

> **一句话总结**：今日 **0 部**正式推荐，候选全部拦截。

## 🏆 今日新推荐

**今天没有发现达到正式推荐标准的新作品。**

## 📈 历史作品动态

### F079《流人 第六季》/ Slow Horses S6 —— 追踪

## 👀 高分观察池

### 1. 《可能的爱》/ 가능한 사랑 —— 维持池

## 今日检索通道与结果

### 本期拦截明细（38 部候选，全部拦截）
`;

async function makeFixture(t, { report = REPORT, prev = null } = {}) {
  const root = await mkdtemp(join(tmpdir(), 'film-radar-opt-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const source = join(root, 'raw');
  const target = join(root, 'target');
  await mkdir(source, { recursive: true });
  await mkdir(target, { recursive: true });
  await writeFile(join(source, 'daily-film-radar-2026-12-16.md'), report, 'utf8');

  if (prev) {
    const prevBundle = join(target, 'content', 'rankings', 'film-radar', 'daily', `film-radar-daily-${prev}`);
    await mkdir(prevBundle, { recursive: true });
    await writeFile(join(prevBundle, 'ranking.json'), JSON.stringify({
      category: 'film-radar', period: 'daily', date: prev,
      source: 'automation-film-radar', sourceUrl: 'https://www.workbuddy.cn',
      items: [{ rank: 1, name: '上期作品', url: 'https://www.netflix.com', description: '旧数据结构', type: '剧情', platform: 'Netflix', score: '88/100 ⭐', tags: ['剧情'], comment: '旧简评' }],
    }), 'utf8');
  }

  const run = spawnSync(process.execPath, [importer, source, target], {
    cwd: projectRoot, encoding: 'utf8',
  });
  assert.equal(run.status, 0, run.stderr + run.stdout);

  const bundle = join(target, 'content', 'rankings', 'film-radar', 'daily', 'film-radar-daily-2026-12-16');
  const ranking = JSON.parse(await readFile(join(bundle, 'ranking.json'), 'utf8'));
  const markdown = await readFile(join(bundle, 'index.md'), 'utf8');
  return { root, source, target, bundle, ranking, markdown };
}

function pythonCommand() {
  for (const cmd of ['python3', 'python']) {
    const probe = spawnSync(cmd, ['--version'], { encoding: 'utf8' });
    if (probe.status === 0) return cmd;
  }
  return null;
}

function loadLibraryModule() {
  return `
import importlib.util, json, sys
spec = importlib.util.spec_from_file_location('lib_import', r'${libraryScript.replace(/\\/g, '/')}')
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)
`;
}

function validFrontMatter() {
  return {
    title: '今日全球高分影视雷达 2026-12-16',
    description: '测试用描述',
    date: '2026-12-16',
    rankingKey: '2026-12-16',
    categories: ['film-radar'],
    periods: ['daily'],
    tags: ['影视'],
    draft: false,
  };
}

function validFilmRanking(extra = {}) {
  return {
    category: 'film-radar', period: 'daily', date: '2026-12-16',
    source: 'automation-film-radar', sourceUrl: 'https://www.workbuddy.cn',
    items: [{
      rank: 1, id: 'F100', name: '深海回声 / Deep Echo', url: 'https://www.netflix.com',
      description: '豆瓣8.9(12,345)', type: '纪录片 / 自然', platform: 'Netflix',
      score: '92/100 🔥', scoreValue: 92, scoreTier: '🔥', tags: ['纪录片'],
      comment: '一段足够长的简评，用于验证内容质量校验。',
    }],
    ...extra,
  };
}

// ---------------------------------------------------------------------------
// P0 数据层
// ---------------------------------------------------------------------------

test('新 bundle 写入数值评分、等级与结构化字段，原 score 字符串保留', async (t) => {
  const { ranking } = await makeFixture(t);
  const item = ranking.items[0];
  assert.equal(item.id, 'F100');
  assert.equal(item.score, '92/100 🔥');
  assert.equal(item.scoreValue, 92, '推荐指数应为数值，供排序/图表/平均评分使用');
  assert.equal(item.scoreTier, '🔥');
  assert.equal(item.country, '英国');
  assert.equal(item.year, 2026);
  assert.match(item.currentStatus, /流媒体/);
  assert.match(item.releaseDate, /2026-12-01/);
  assert.equal(item.regionLimit, '全球');
});

test('新 bundle 带真实来源列表，不再只有 workbuddy.cn 占位', async (t) => {
  const { ranking } = await makeFixture(t);
  assert.ok(Array.isArray(ranking.sources) && ranking.sources.length >= 2, 'sources 应为多来源数组');
  for (const url of ranking.sources) {
    assert.match(url, /^https:\/\//);
    assert.doesNotMatch(url, /workbuddy\.cn/);
  }
});

test('有上期时产出影视版 summary，且不带 GitHub 专用字段', async (t) => {
  const { ranking } = await makeFixture(t, { prev: '2026-12-15' });
  const s = ranking.summary;
  assert.ok(s, '有上期时应产出 film 版 summary');
  assert.equal(s.prevDate, '2026-12-15');
  assert.equal(s.prevGapDays, 1);
  assert.equal(s.itemCount, 1);
  assert.equal(s.newCount, 1);
  assert.deepEqual(s.newNames, ['深海回声 / Deep Echo']);
  assert.equal(typeof s.cumulativeRecommended, 'number');
  assert.equal(typeof s.observationPool, 'number');
  assert.match(s.nextId, /^F\d{2,4}$/);
  for (const githubOnly of ['deltaTotal', 'churnRate', 'retainedNames']) {
    assert.ok(!(githubOnly in s), `film summary 不应带 ${githubOnly}`);
  }
});

test('无上期可对比时不写 summary，其余新字段照常产出', async (t) => {
  const { ranking } = await makeFixture(t);
  assert.equal(ranking.summary, undefined);
  assert.equal(ranking.items[0].scoreValue, 92);
});

test('零新增日的 briefing 占位项带显式标记', async (t) => {
  const { ranking, markdown } = await makeFixture(t, { report: BRIEFING_REPORT });
  assert.equal(ranking.items[0].briefing, true);
  assert.match(markdown, /今日无新增正式推荐/);
});

test('正文作品字段结构化为表格，原文分析段落不被破坏', async (t) => {
  const { markdown } = await makeFixture(t);
  assert.match(markdown, /\| 字段 \| 值 \|/, '字段区应转成 Markdown 表格，而不是连续段落');
  assert.match(markdown, /作品编号/);
  assert.match(markdown, /为什么值得看/);
  assert.match(markdown, /真实口碑/);
});

// ---------------------------------------------------------------------------
// P2 校验契约
// ---------------------------------------------------------------------------

test('validateBundle 按影视契约校验 summary，且不影响 GitHub 契约', () => {
  const filmSummary = {
    prevDate: '2026-12-15', prevGapDays: 1, itemCount: 1, prevItemCount: 1,
    newCount: 1, newNames: ['深海回声 / Deep Echo'],
    cumulativeRecommended: 96, observationPool: 63, nextId: 'F100',
  };
  assert.deepEqual(validateBundle({ frontMatter: validFrontMatter(), ranking: validFilmRanking({ summary: filmSummary }) }), []);

  const broken = validateBundle({
    frontMatter: validFrontMatter(),
    ranking: validFilmRanking({ summary: { ...filmSummary, cumulativeRecommended: undefined } }),
  });
  assert.ok(broken.some((e) => /cumulativeRecommended/.test(e)), '缺失影视 summary 字段应报错');

  const githubRanking = {
    category: 'github', period: 'daily', date: '2026-12-16',
    items: [{ rank: 1, name: 'a/one', url: 'https://github.com/a/one', description: '简介' }],
    summary: {
      prevDate: '2026-12-15', itemCount: 1, prevItemCount: 1, deltaTotal: 100,
      prevDeltaTotal: 100, retained: 1, retainedNames: ['a/one'], newCount: 0,
      newNames: [], returning: 0, returningNames: [], dropped: 0, droppedNames: [], churnRate: 0,
    },
  };
  assert.deepEqual(validateBundle({ frontMatter: { ...validFrontMatter(), categories: ['github'] }, ranking: githubRanking }), []);
  delete githubRanking.summary.deltaTotal;
  assert.ok(validateBundle({ frontMatter: { ...validFrontMatter(), categories: ['github'] }, ranking: githubRanking })
    .some((e) => /deltaTotal/.test(e)), 'GitHub summary 仍按原契约校验');
});

test('validateBundle 校验影视 scoreValue 范围与 id 格式', () => {
  const outOfRange = validFilmRanking();
  outOfRange.items[0].scoreValue = 150;
  assert.ok(validateBundle({ frontMatter: validFrontMatter(), ranking: outOfRange })
    .some((e) => /scoreValue/.test(e)));

  const badId = validFilmRanking();
  badId.items[0].id = 'X99';
  assert.ok(validateBundle({ frontMatter: validFrontMatter(), ranking: badId })
    .some((e) => /\.id/.test(e)));

  assert.deepEqual(validateBundle({ frontMatter: validFrontMatter(), ranking: validFilmRanking() }), [],
    '历史 bundle 没有新字段时照常通过');
});

test('F 编号跨 bundle 唯一性由内容校验拦截', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'film-id-check-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const base = join(root, 'content', 'rankings', 'film-radar', 'daily');
  const fm = (date) => `---\ntitle: 影视雷达 ${date}\ndescription: 测试\ndate: '${date}'\nrankingKey: '${date}'\ncategories:\n  - film-radar\nperiods:\n  - daily\ntags:\n  - 影视\ndraft: false\n---\n\n正文。\n`;
  for (const date of ['2026-12-15', '2026-12-16']) {
    const dir = join(base, `film-radar-daily-${date}`);
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, 'index.md'), fm(date), 'utf8');
    await writeFile(join(dir, 'ranking.json'), JSON.stringify({
      category: 'film-radar', period: 'daily', date,
      items: [{ rank: 1, id: 'F099', name: '同一部作品', url: 'https://www.netflix.com', description: '简介' }],
    }), 'utf8');
  }
  const run = spawnSync(process.execPath, [join(projectRoot, 'scripts', 'validate-content.mjs')], {
    cwd: root, encoding: 'utf8',
  });
  assert.notEqual(run.status, 0, '重复编号应导致内容校验失败');
  assert.match(run.stderr, /F099|F 编号|重复/);
});

test('资料库影视本期数据能算出平均评分', async (t) => {
  const python = pythonCommand();
  if (!python) return t.skip('python 不可用');
  const probe = spawnSync(python, ['-c', loadLibraryModule() + `
ranking = {"category": "film-radar", "items": [
  {"name": "A", "platform": "Netflix", "score": "92/100 🔥", "scoreValue": 92},
  {"name": "B", "platform": "Netflix", "score": "88 / 100 ⭐", "scoreValue": 88}
]}
out = m.film_stats_section(ranking)
print(out)
`], { cwd: projectRoot, encoding: 'utf8', env: { ...process.env, PYTHONIOENCODING: 'utf-8' } });
  assert.equal(probe.status, 0, probe.stderr);
  assert.match(probe.stdout, /平均评分/);
  assert.match(probe.stdout, /90\.0/);
});

// ---------------------------------------------------------------------------
// P1 模板层（隔离构建，不碰真实 public/）
// ---------------------------------------------------------------------------

test('新影视页渲染统计层与影视跨期层，历史页留空', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'film-tpl-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const content = join(root, 'content');
  const out = join(root, 'public');
  const fm = (date) => `---\ntitle: 今日全球高分影视雷达 ${date}\ndescription: 测试\ndate: '${date}'\nrankingKey: '${date}'\nslug: film-radar-daily-${date}\ncategories:\n  - film-radar\nperiods:\n  - daily\ntags:\n  - 影视\ndraft: false\n---\n\n## 🏆 今日新推荐\n\n内容。\n`;

  const legacy = join(content, 'rankings', 'film-radar', 'daily', 'film-radar-daily-2026-12-15');
  const fresh = join(content, 'rankings', 'film-radar', 'daily', 'film-radar-daily-2026-12-16');
  await mkdir(legacy, { recursive: true });
  await mkdir(fresh, { recursive: true });
  const filmsSection = join(content, 'films');
  await mkdir(filmsSection, { recursive: true });
  await writeFile(join(filmsSection, '_index.md'),
    '---\ntitle: 影视库档案\ndescription: 测试\nslug: films\ndraft: false\n---\n', 'utf8');
  await writeFile(join(legacy, 'index.md'), fm('2026-12-15'), 'utf8');
  await writeFile(join(legacy, 'ranking.json'), JSON.stringify({
    category: 'film-radar', period: 'daily', date: '2026-12-15',
    sourceUrl: 'https://www.workbuddy.cn',
    items: [{ rank: 1, name: '旧作品', url: 'https://www.netflix.com', description: '简介', type: '剧情', platform: 'Netflix', score: '88/100 ⭐', tags: ['剧情'], comment: '简评' }],
  }), 'utf8');
  await writeFile(join(fresh, 'index.md'), fm('2026-12-16'), 'utf8');
  await writeFile(join(fresh, 'ranking.json'), JSON.stringify({
    category: 'film-radar', period: 'daily', date: '2026-12-16',
    sourceUrl: 'https://www.workbuddy.cn',
    sources: ['https://movie.douban.com/', 'https://www.rottentomatoes.com/'],
    items: [{
      rank: 1, id: 'F100', name: '深海回声 / Deep Echo', url: 'https://www.netflix.com',
      description: '豆瓣8.9(12,345)', type: '纪录片 / 自然', platform: 'Netflix',
      score: '92/100 🔥', scoreValue: 92, scoreTier: '🔥', country: '英国', year: 2026,
      tags: ['纪录片'], comment: '简评',
    }],
    summary: {
      prevDate: '2026-12-15', prevGapDays: 1, itemCount: 1, prevItemCount: 1,
      newCount: 1, newNames: ['深海回声 / Deep Echo'],
      cumulativeRecommended: 96, observationPool: 63, nextId: 'F101',
    },
  }), 'utf8');

  const built = spawnSync(hugo, ['--contentDir', content, '--destination', out, '--gc', '--minify'], {
    cwd: projectRoot, encoding: 'utf8',
  });
  assert.equal(built.status, 0, built.stderr + built.stdout);

  const freshHtml = await readFile(join(out, 'rankings', 'film-radar-daily-2026-12-16', 'index.html'), 'utf8');
  const legacyHtml = await readFile(join(out, 'rankings', 'film-radar-daily-2026-12-15', 'index.html'), 'utf8');
  for (const token of ['class=ranking-film-stats', 'class=ranking-film-summary', 'class=score-bar', 'class=film-badge', '累计正式推荐', '下一可用编号']) {
    assert.match(freshHtml, new RegExp(token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), `新页应含 ${token}`);
  }
  for (const token of ['ranking-film-stats', 'ranking-film-summary', 'score-bar', 'film-badge', 'ranking-trend']) {
    assert.ok(!legacyHtml.includes(token), `历史页不应出现 ${token}`);
  }
  assert.match(freshHtml, /https:\/\/movie\.douban\.com/, '新页应渲染真实来源链接');

  const archiveHtml = await readFile(join(out, 'films', 'index.html'), 'utf8');
  assert.match(archiveHtml, /F099|作品档案|影视库/, '影视库档案页应生成并含作品编号');
});
