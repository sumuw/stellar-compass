import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

/**
 * 锁住「定时任务 prompt ↔ 项目内 skills ↔ 发布脚本」三者的兼容契约。
 *
 * 背景：skills/ 下两份 SKILL.md 是给执行 Agent 看的报告生成规范，automation prompt
 * 显式引用它们（「按 skills/xxx/SKILL.md 执行」）。若 SKILL.md 里的发布流程与实际
 * 管道漂移，Agent 严格照做就会手工建 bundle、写带时间分量的 date、直调
 * publish-daily.mjs，直接撞上 date-semantics / run-daily 单一入口的门禁。
 *
 * automation prompt 本身由 WorkBuddy 自动化系统托管、不在 git 仓库内，因此这里锁的是
 * 项目内可被门禁校验的那一半：SKILL.md 文档、契约文件、脚本入口与 README 边界说明。
 */
const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFileSync(path.join(projectRoot, rel), 'utf8');

const SKILLS = {
  github: 'skills/github-trending-reporter/SKILL.md',
  film: 'skills/film-radar/SKILL.md',
};

test('SKILL.md 不再指导 Agent 手工创建 leaf bundle 或直调 publish-daily.mjs', () => {
  for (const [key, rel] of Object.entries(SKILLS)) {
    const source = read(rel);
    assert.doesNotMatch(source, /publish-daily\.mjs\s+--category/,
      `${rel} 不得再让 Agent 直接调 publish-daily.mjs（发布统一走 run-daily.mjs）`);
    assert.doesNotMatch(source, /额外生成 Hugo leaf bundle|在项目根目录下创建[：:]/,
      `${rel} 不得再让 Agent 手工创建 bundle（bundle 由 import 脚本派生）`);
    assert.match(source, /run-daily\.mjs/,
      `${rel} 必须指向 run-daily.mjs 统一入口（${key}）`);
  }
});

test('SKILL.md 的 front matter 示例为纯日历日期，不带时间分量', () => {
  for (const rel of Object.values(SKILLS)) {
    const source = read(rel);
    assert.doesNotMatch(source, /T08:00:00\+08:00|T05:05:00\+08:00/,
      `${rel} 的 date 示例含时间分量，与 date-semantics 门禁（纯归属日）冲突`);
  }
});

test('github SKILL.md 抓取命令显式带 --date，与 prompt A1 一致', () => {
  const source = read(SKILLS.github);
  assert.match(source, /fetch-trending\.mjs[^\n]*--date/,
    '抓取示例必须带 --date <date>，与 automation prompt「必须显式带 --date」一致');
  assert.match(source, /resolveDailyDate|daily-date\.mjs|当天（Asia\/Shanghai）/,
    '口径说明必须指向当天口径 / 单点日期模块');
});

test('SKILL.md 不再写死老 ranking.json 结构，改为指向各自的契约文件', () => {
  // 章节名契约两榜共用 sections.json；字段契约只有 film-radar 有 fields.json。
  for (const [key, rel] of Object.entries(SKILLS)) {
    const source = read(rel);
    assert.match(source, /sections\.json/,
      `${rel} 必须指向 sections.json 章节名契约（${key}）`);
  }
  const film = read(SKILLS.film);
  assert.match(film, /fields\.json/, 'film SKILL.md 必须指向 fields.json 字段契约');
  assert.match(film, /scoreValue|由脚本派生|脚本自动派生/,
    'film SKILL.md 需说明结构化字段由脚本派生，不能用旧 ranking.json 手填');
});

test('prompt 引用的 skills 契约文件与脚本入口都真实存在（防断链）', () => {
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
    assert.ok(existsSync(path.join(projectRoot, rel)), `prompt/skill 引用了不存在的路径：${rel}`);
  }
});

test('README 说明 skills / 定时任务 prompt / 脚本的职责边界', () => {
  const readme = read('README.md');
  assert.match(readme, /职责边界|单一事实源|报告生成规范/,
    'README 需明确 skill 只管报告生成规范、发布与门禁由脚本负责');
  assert.match(readme, /run-daily\.mjs/);
});
