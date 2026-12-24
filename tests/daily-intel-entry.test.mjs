import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

/**
 * 锁住「定时任务 prompt → skills 内编排入口」的引用式契约。
 *
 * 背景：23:00 双榜 automation 的 prompt 精简成一句话，只指向
 * skills/github-trending-reporter/SKILL.md 的「每日情报同步」章节；原 prompt 里的
 * 日期口径、A/B/C/D 步骤、门禁说明、约束与收尾全部迁入该章节。
 *
 * automation prompt 由 WorkBuddy 托管、不在 git 里，门禁无法直接校验它，因此这里锁住
 * 项目内可被校验的那一半：编排章节必须完整承载原 prompt 的关键信息、引用路径不得断链、
 * 且不得回退到已废弃的旧口径/旧发布方式。
 */
const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFileSync(path.join(projectRoot, rel), 'utf8');

const ENTRY = 'skills/github-trending-reporter/SKILL.md';
const FILM = 'skills/film-radar/SKILL.md';
const HEADING = '## 每日情报同步（双榜定时任务唯一编排入口）';

/** 截取编排入口章节（到下一个二级标题为止）。 */
function entrySection() {
  const source = read(ENTRY);
  const start = source.indexOf(HEADING);
  assert.ok(start >= 0, `${ENTRY} 缺少「每日情报同步」编排入口章节`);
  const next = source.indexOf('\n## ', start + HEADING.length);
  return next === -1 ? source.slice(start) : source.slice(start, next);
}

test('存在唯一的每日情报同步编排入口，film skill 只作为被引用方', () => {
  const source = read(ENTRY);
  assert.ok(source.includes(HEADING), `${ENTRY} 必须有编排入口章节`);
  assert.equal(source.split(HEADING).length - 1, 1, '编排入口章节只能有一处');
  assert.match(entrySection(), /唯一编排入口|唯一入口|以本章节为准/,
    '章节需声明自己是定时任务的唯一编排入口');
  const film = read(FILM);
  assert.match(film, /每日情报同步|被.*编排.*引用|定时任务/,
    `${FILM} 需说明自身在定时任务中的被引用角色`);
});

test('编排章节承载日期口径：Asia/Shanghai 当天、单点模块、防昨日沿用坑', () => {
  const section = entrySection();
  for (const token of ['<date>', 'Asia/Shanghai', '当天', 'scripts/lib/daily-date.mjs']) {
    assert.ok(section.includes(token), `日期口径缺少 ${token}`);
  }
  assert.match(section, /date -d yesterday|裸 `date|不要.*另算|不要自己另算/,
    '需明确警示历史「裸 date -d yesterday」沿用坑 / 不得另算日期');
  assert.match(section, /23:00/, '需写明定时任务 23:00 的时点理由');
  assert.match(section, /票房.*<date>|三者一致|不再有.*相差一天/,
    '票房归属日与 <date> 一致，无相差一天例外');
});

test('编排章节承载 A：GitHub 抓取与报告生成规范', () => {
  const section = entrySection();
  for (const token of [
    'fetch-trending.mjs', '--since daily', '--date <date>', '--limit 25',
    'raw/github/github-daily-trending-<date>', 'template-report.md', '标签', '简评',
  ]) {
    assert.ok(section.includes(token), `A 步骤缺少 ${token}`);
  }
});

test('编排章节承载 B：影视雷达规范、状态库与零新增分支', () => {
  const section = entrySection();
  for (const token of [
    'skills/film-radar/SKILL.md', 'template-report.md', 'status-tracker.json',
    'sync-film-tracker.mjs', '今天没有发现达到正式推荐标准的新作品',
    'raw/film-radar/daily-film-radar-<date>.md', 'FXXX',
  ]) {
    assert.ok(section.includes(token), `B 步骤缺少 ${token}`);
  }
});

test('编排章节承载 C：run-daily 唯一入口、票房绑定与门禁说明', () => {
  const section = entrySection();
  for (const token of [
    'scripts/run-daily.mjs --date <date>', '--ranking-date', 'fetch-box-office.mjs',
    '跨午夜', 'validate-content', '单元测试', 'Hugo', '站点测试',
    'import-github-trending.mjs', 'import-film-radar.mjs',
  ]) {
    assert.ok(section.includes(token), `C 步骤缺少 ${token}`);
  }
  assert.match(section, /告警|不阻断/, '票房抓取失败只告警、不阻断双榜发布');
});

test('编排章节承载 D 收尾与全部约束', () => {
  const section = entrySection();
  for (const token of [
    'commit hash', '手动推送', '不要修改 content/', 'git checkout',
    'git restore', 'git reset', '不要手工编辑', '绕过校验',
  ]) {
    assert.ok(section.includes(token), `收尾/约束缺少 ${token}`);
  }
});

test('编排章节声明职责边界：只采用报告生成规范，不手工建 bundle、不直调下游', () => {
  const section = entrySection();
  for (const token of [
    '职责边界', '报告生成规范', 'sections.json', 'fields.json',
    'import-*.mjs', '纯日历日期', '~/.workbuddy/skills/github-trending-reporter',
  ]) {
    assert.ok(section.includes(token), `职责边界缺少 ${token}`);
  }
  assert.match(section, /不要.*手工.*bundle|勿手工创建 bundle|不要照它手工创建/,
    '需明确禁止手工创建 leaf bundle');
  assert.match(section, /不要绕过入口|不要.*直调/, '需明确禁止绕过入口直调 publish-daily.mjs');
});

test('编排章节引用的路径都真实存在（防断链）', () => {
  const section = entrySection();
  const referenced = [
    'skills/github-trending-reporter/SKILL.md',
    'skills/github-trending-reporter/template-report.md',
    'skills/github-trending-reporter/sections.json',
    'skills/github-trending-reporter/fetch-trending.mjs',
    'skills/film-radar/SKILL.md',
    'skills/film-radar/template-report.md',
    'skills/film-radar/sections.json',
    'skills/film-radar/fields.json',
    'skills/film-radar/status-tracker.json',
    'scripts/run-daily.mjs',
    'scripts/publish-daily.mjs',
    'scripts/import-github-trending.mjs',
    'scripts/import-film-radar.mjs',
    'scripts/sync-film-tracker.mjs',
    'scripts/fetch-box-office.mjs',
    'scripts/lib/daily-date.mjs',
  ];
  for (const rel of referenced) {
    assert.ok(section.includes(rel), `编排章节应引用 ${rel}`);
    assert.ok(existsSync(path.join(projectRoot, rel)), `引用了不存在的路径：${rel}`);
  }
});

test('编排章节不回退到旧口径与旧发布方式', () => {
  const section = entrySection();
  for (const pattern of [
    /T08:00:00\+08:00/, /T05:05:00\+08:00/,
    /publish-daily\.mjs\s+--category/, /05:05/,
    /票房归属日晚于/, /相差一天.*属正常口径/,
  ]) {
    assert.doesNotMatch(section, pattern, `编排章节出现已废弃口径：${pattern}`);
  }
});

test('README 说明 prompt 只是一句话指引、编排事实源在 skills 内', () => {
  const readme = read('README.md');
  assert.match(readme, /每日情报同步|一句话|编排入口/,
    'README 需说明定时任务 prompt 已精简、编排入口在 skills 内');
  assert.match(readme, /skills\/github-trending-reporter\/SKILL\.md/,
    'README 需指向编排入口 SKILL.md');
});
