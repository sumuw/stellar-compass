import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

/**
 * 锁住「跨期数据只给新 bundle」这条边界：
 * - 生成新 bundle 时，基于同 category 的历史 ranking.json 反推上期对比；
 * - 没有历史可对比时一个跨期字段都不写（历史页保持空白）；
 * - 资料库导入脚本从现有 JSON 反推增强内容，无 summary 时不输出跨期区块。
 */

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const importerPath = path.join(projectRoot, 'scripts', 'import-github-trending.mjs');
const libraryScript = path.join(projectRoot, 'scripts', 'import-reports-to-library.py');

const DAILY = path.join('content', 'rankings', 'github', 'daily');

function item(rank, name, stars, delta, language = 'Python') {
  return {
    rank,
    name,
    url: `https://github.com/${name}`,
    description: `${name} 的项目简介，足够长以通过内容质量门禁。`,
    language,
    stars,
    delta: `${delta} stars today`,
    tags: ['Agent'],
    comment: `${name} 的简评，足够长以通过内容质量门禁的字数下限要求。`,
  };
}

async function writePrevBundle(targetRoot, date, items) {
  const dir = path.join(targetRoot, DAILY, `github-daily-${date}`);
  await mkdir(dir, { recursive: true });
  await writeFile(
    path.join(dir, 'ranking.json'),
    JSON.stringify({ category: 'github', period: 'daily', date, items }, null, 2),
    'utf8',
  );
}

function rawReport(date, items) {
  return `# GitHub daily 趋势榜 ${date}

## 今日概览

本期共 ${items.length} 个项目，榜首 ${items[0].name}。

## 重点项目

### 1. ${items[0].name}

| 字段 | 内容 |
|------|------|
| 地址 | ${items[0].url} |
| 简介 | ${items[0].description} |
| 语言 | ${items[0].language} |
| 总 Star | ${items[0].stars} |
| 今日新增 | ${items[0].delta} |
| 标签 | Agent |

${items[0].comment}

## 观察

榜单主题保持稳定。
`;
}

async function createFixture(t, { withHistory = true } = {}) {
  const root = await mkdtemp(path.join(tmpdir(), 'cross-period-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const sourceRoot = path.join(root, 'raw');
  const targetRoot = path.join(root, 'target');
  await mkdir(sourceRoot, { recursive: true });
  await mkdir(targetRoot, { recursive: true });

  if (withHistory) {
    await writePrevBundle(targetRoot, '2026-12-10', [
      item(1, 'a/one', 900, 90),
      item(2, 'b/two', 800, 80),
      item(3, 'c/three', 700, 70),
      item(4, 'd/four', 600, 60),
    ]);
    await writePrevBundle(targetRoot, '2026-12-11', [
      item(1, 'a/one', 1000, 100),
      item(2, 'c/three', 900, 200),
      item(3, 'e/five', 800, 300),
      item(4, 'f/six', 700, 400),
      item(5, 'g/seven', 600, 500),
    ]);
  }

  const items = [
    item(1, 'a/one', 1600, 600),
    item(2, 'h/eight', 1400, 400),
    item(3, 'c/three', 1200, 300),
    item(4, 'b/two', 1000, 200),
    item(5, 'i/nine', 800, 100),
  ];
  const date = '2026-12-12';
  await writeFile(
    path.join(sourceRoot, `github-daily-trending-${date}.json`),
    JSON.stringify({ date, since: 'daily', sourceUrl: 'https://github.com/trending?since=daily', items }, null, 2),
    'utf8',
  );
  await writeFile(
    path.join(sourceRoot, `github-daily-trending-${date}.md`),
    rawReport(date, items),
    'utf8',
  );
  return { sourceRoot, targetRoot, date };
}

function runImporter(sourceRoot, targetRoot) {
  return spawnSync(process.execPath, [importerPath, sourceRoot, targetRoot], {
    cwd: projectRoot,
    encoding: 'utf8',
  });
}

async function readBundle(targetRoot, date) {
  const dir = path.join(targetRoot, DAILY, `github-daily-${date}`);
  return {
    markdown: await readFile(path.join(dir, 'index.md'), 'utf8'),
    ranking: JSON.parse(await readFile(path.join(dir, 'ranking.json'), 'utf8')),
  };
}

test('新 bundle 写入完整的跨期 summary', async (t) => {
  const { sourceRoot, targetRoot, date } = await createFixture(t);
  const result = runImporter(sourceRoot, targetRoot);
  assert.equal(result.status, 0, result.stderr);

  const { ranking } = await readBundle(targetRoot, date);
  const s = ranking.summary;
  assert.ok(s, '存在上期时应写入 summary');
  assert.equal(s.prevDate, '2026-12-11');
  assert.equal(s.itemCount, 5);
  assert.equal(s.prevItemCount, 5);
  assert.equal(s.deltaTotal, 1600);
  assert.equal(s.prevDeltaTotal, 1500);
  assert.equal(s.deltaChangePct, 7);
  assert.equal(s.retained, 2);
  assert.deepEqual(s.retainedNames, ['a/one', 'c/three']);
  assert.equal(s.newCount, 2);
  assert.deepEqual(s.newNames, ['h/eight', 'i/nine']);
  assert.equal(s.returning, 1);
  assert.deepEqual(s.returningNames, ['b/two']);
  assert.equal(s.dropped, 3);
  assert.deepEqual(s.droppedNames, ['e/five', 'f/six', 'g/seven']);
  assert.equal(s.churnRate, 60);
});

test('新 bundle 的 items 带 deltaStars / prevRank / status / rankChange', async (t) => {
  const { sourceRoot, targetRoot, date } = await createFixture(t);
  const result = runImporter(sourceRoot, targetRoot);
  assert.equal(result.status, 0, result.stderr);

  const { ranking, markdown } = await readBundle(targetRoot, date);
  const byName = Object.fromEntries(ranking.items.map((i) => [i.name, i]));
  assert.equal(byName['a/one'].deltaStars, 600);
  assert.equal(byName['a/one'].status, 'stay');
  assert.equal(byName['a/one'].prevRank, 1);
  assert.equal(byName['a/one'].rankChange, 0);
  assert.equal(byName['c/three'].status, 'stay');
  assert.equal(byName['c/three'].prevRank, 2);
  assert.equal(byName['c/three'].rankChange, -1);
  assert.equal(byName['b/two'].status, 'return');
  assert.equal(byName['h/eight'].status, 'new');
  assert.equal(byName['i/nine'].status, 'new');
  assert.ok(!('prevRank' in byName['h/eight']), '新上榜不应有 prevRank');
  assert.match(markdown, /## 跨期变化/);
  assert.match(markdown, /环比/);
  assert.match(markdown, /换血率/);
});

test('没有上期可对比时不写任何跨期字段（历史保持空白）', async (t) => {
  const { sourceRoot, targetRoot, date } = await createFixture(t, { withHistory: false });
  const result = runImporter(sourceRoot, targetRoot);
  assert.equal(result.status, 0, result.stderr);

  const { ranking, markdown } = await readBundle(targetRoot, date);
  assert.equal('summary' in ranking, false);
  assert.doesNotMatch(markdown, /## 跨期变化/);
  for (const it of ranking.items) {
    assert.ok(!('status' in it) && !('prevRank' in it) && !('rankChange' in it));
  }
});

function pythonCommand() {
  for (const cmd of ['python3', 'python']) {
    const r = spawnSync(cmd, ['--version'], { encoding: 'utf8' });
    if (r.status === 0) return cmd;
  }
  return null;
}

test('资料库导入：从现有 JSON 反推增强内容，无 summary 时跨期区块留空', async (t) => {
  const python = pythonCommand();
  if (!python) return t.skip('python 不可用');

  const root = await mkdtemp(path.join(tmpdir(), 'library-root-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const bundle = path.join(root, 'content', 'rankings', 'github', 'daily', 'github-daily-2026-12-13');
  await mkdir(bundle, { recursive: true });
  await writeFile(path.join(bundle, 'index.md'), '---\ntitle: 测试榜单\ndate: \'2026-12-13\'\n---\n\n## 今日概览\n\n原文保留。\n', 'utf8');
  await writeFile(
    path.join(bundle, 'ranking.json'),
    JSON.stringify({
      category: 'github', period: 'daily', date: '2026-12-13',
      items: [item(1, 'a/one', 39400, 1059), item(2, 'b/two', 12000, 316)],
    }),
    'utf8',
  );

  const run = (extra) => spawnSync(python, [libraryScript, '--dry-run', '--print-content', '--root', root, ...extra], {
    cwd: projectRoot, encoding: 'utf8', env: { ...process.env, PYTHONIOENCODING: 'utf-8' },
  });

  const historical = run(['--only', 'github-daily-2026-12-13']);
  assert.equal(historical.status, 0, historical.stderr);
  assert.match(historical.stdout, /## 本期数据/);
  assert.match(historical.stdout, /1,375/);
  assert.match(historical.stdout, /原文保留/);
  assert.doesNotMatch(historical.stdout, /## 跨期变化/);
  assert.doesNotMatch(historical.stdout, /NEW/);

  await writeFile(
    path.join(bundle, 'ranking.json'),
    JSON.stringify({
      category: 'github', period: 'daily', date: '2026-12-13',
      summary: {
        prevDate: '2026-12-11', itemCount: 2, prevItemCount: 3,
        deltaTotal: 1375, prevDeltaTotal: 1000, deltaChangePct: 38,
        retained: 1, retainedNames: ['a/one'], newCount: 1, newNames: ['b/two'],
        returning: 0, returningNames: [], dropped: 2, droppedNames: ['c/three', 'd/four'],
        churnRate: 50,
      },
      items: [
        { ...item(1, 'a/one', 39400, 1059), status: 'stay', prevRank: 2, rankChange: 1, deltaStars: 1059 },
        { ...item(2, 'b/two', 12000, 316), status: 'new', deltaStars: 316 },
      ],
    }),
    'utf8',
  );
  const enhanced = run(['--only', 'github-daily-2026-12-13']);
  assert.equal(enhanced.status, 0, enhanced.stderr);
  assert.match(enhanced.stdout, /## 跨期变化/);
  assert.match(enhanced.stdout, /环比/);
  assert.match(enhanced.stdout, /换血率/);
  assert.match(enhanced.stdout, /NEW/);
  assert.match(enhanced.stdout, /↑1/);
});
