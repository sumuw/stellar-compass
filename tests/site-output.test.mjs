import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { access, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = join(projectRoot, 'public');

function publicPath(...segments) {
  return join(publicDir, ...segments);
}

function classTokenIndex(html, className) {
  // Matches class attribute in both quoted ("...") and unquoted (minified) HTML.
  const match = new RegExp(
    `class=(?:"[^"]*\\b${className}\\b[^"]*"|'[^']*\\b${className}\\b[^']*'|[^"'>\\s]*\\b${className}\\b[^"'>\\s]*)`,
    'i',
  ).exec(html);

  return match?.index ?? -1;
}

function collectDates(html) {
  // Ranking keys rendered as either YYYY-MM-DD (daily) or YYYY-Www (weekly).
  const matches = html.matchAll(/\b\d{4}-(?:W\d{2}|\d{2}-\d{2})\b/g);

  return [...new Set([...matches].map(([value]) => value))];
}

function assertTextOrder(html, values) {
  let previousIndex = -1;

  for (const value of values) {
    const index = html.indexOf(value, previousIndex + 1);
    assert.notEqual(index, -1, `expected to find ${value}`);
    assert.ok(index > previousIndex, `expected ${value} to appear in order`);
    previousIndex = index;
  }
}

function attribute(tag, name) {
  // Extracts attribute value from both quoted and unquoted (minified) HTML tags.
  const match = new RegExp(
    `\\b${name}=(?:"([^"]*)"|'([^']*)'|([^"'>\\s]+))`,
    'i',
  ).exec(tag);

  return match?.[1] ?? match?.[2] ?? match?.[3];
}

test('每日情报首页、分栏归档和七章正文均已构建', async () => {
  const home = await readFile(publicPath('index.html'), 'utf8');
  const archive = await readFile(publicPath('briefings', 'index.html'), 'utf8');
  const dir = join(projectRoot, 'content', 'briefings');
  const files = await readdir(dir);
  for (const key of ['ai-tech-daily', 'global-event-radar']) {
    const issues = files.filter(f => f.startsWith(key + '-')).sort().reverse();
    assert.ok(issues.length, key);
    assert.ok(home.includes('/briefings/' + issues[0] + '/'));
    let previous = -1;
    for (const slug of issues) {
      const pos = archive.indexOf('/briefings/' + slug + '/');
      assert.ok(pos > previous, slug + ' 缺失或排序错误');
      previous = pos;
      const report = JSON.parse(await readFile(join(dir, slug, 'report.json'), 'utf8'));
      assert.equal(report.category, key);
      assert.equal(report.draft, false);
      assert.equal(slug, key + '-' + report.date);
      const html = await readFile(publicPath('briefings', slug, 'index.html'), 'utf8');
      assert.equal(html.match(/<h2[^>]*>[一二三四五六七]、/g)?.length, 7);
      assert.ok(html.includes('/briefings/#' + key));
      assert.doesNotMatch(html, /REPORT_(START|END)|agent_instructions|sandbox:|libfile_/);
    }
  }
});

test('homepage renders the category strip before the ranking list', async () => {
  const home = await readFile(publicPath('index.html'), 'utf8');
  const categoryStripIndex = classTokenIndex(home, 'category-strip');
  const rankingListIndex = classTokenIndex(home, 'ranking-list');

  assert.notEqual(categoryStripIndex, -1, 'expected homepage category-strip');
  assert.notEqual(rankingListIndex, -1, 'expected homepage ranking-list');
  assert.ok(
    categoryStripIndex < rankingListIndex,
    'expected category-strip before ranking-list',
  );
});

test('homepage rankings are ordered and link to the full archive', async () => {
  const home = await readFile(publicPath('index.html'), 'utf8');
  const rankingListIndex = classTokenIndex(home, 'ranking-list');

  assert.notEqual(rankingListIndex, -1, 'expected homepage ranking-list');

  // The homepage shows only the newest rankings, so the expected order is
  // derived from the archive instead of hard-coded dates.
  const archive = await readFile(publicPath('rankings', 'index.html'), 'utf8');
  const homeDates = collectDates(home.slice(rankingListIndex));
  const expectedDates = collectDates(archive).filter((date) =>
    homeDates.includes(date),
  );

  assert.ok(expectedDates.length > 0, 'expected ranking dates on homepage');
  assertTextOrder(home.slice(rankingListIndex), expectedDates);

  const moreLink = [...home.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/gi)].find(
    ([link]) => link.includes('更多'),
  )?.[0];

  assert.ok(moreLink, 'expected a 更多 link');
  assert.match(
    attribute(moreLink, 'href') ?? '',
    /\/stellar-compass\/rankings\//,
  );
});

test('build creates ranking archive, category, and detail pages', async () => {
  await Promise.all([
    access(publicPath('rankings', 'index.html')),
    access(publicPath('categories', 'github', 'index.html')),
    access(
      publicPath(
        'rankings',
        'github-daily-2026-08-20',
        'index.html',
      ),
    ),
  ]);
});

test('ranking detail includes the table heading and first project', async () => {
  const detail = await readFile(
    publicPath('rankings', 'github-daily-2026-08-20', 'index.html'),
    'utf8',
  );

  assert.match(detail, /榜单明细/);
  assert.match(detail, /#1/);
  assert.match(detail, /https:\/\/github\.com\/harry0703\/MoneyPrinterTurbo/);
});

test('homepage stylesheet and image URLs preserve the project base path', async () => {
  const home = await readFile(publicPath('index.html'), 'utf8');
  const stylesheetUrls = [...home.matchAll(/<link\b[^>]*>/gi)]
    .map(([tag]) => ({ href: attribute(tag, 'href'), rel: attribute(tag, 'rel') }))
    .filter(({ rel }) => rel?.split(/\s+/).includes('stylesheet'))
    .map(({ href }) => href);
  const imageUrls = [...home.matchAll(/<img\b[^>]*>/gi)].map(([tag]) =>
    attribute(tag, 'src'),
  );

  assert.ok(stylesheetUrls.length > 0, 'expected at least one stylesheet URL');
  assert.ok(imageUrls.length > 0, 'expected at least one image URL');

  for (const url of [...stylesheetUrls, ...imageUrls]) {
    assert.ok(url, 'expected asset URL');
    assert.ok(
      url.includes('/stellar-compass/'),
      `expected ${url} to include /stellar-compass/`,
    );
  }
});

test('历史 github 详情页保留统计层与机器可读层，跨期模块留空', async () => {
  const detail = await readFile(
    publicPath('rankings', 'github-daily-2026-12-13', 'index.html'),
    'utf8',
  );

  for (const token of [
    'class=ranking-stats', 'class=stat-card', 'class=bar-row',
    'application/ld+json', 'class=section-toc', 'class=ranking-neighbors',
    'og:title', 'og:description', 'aria-hidden=true',
  ]) {
    assert.ok(detail.includes(token), `expected ${token} on historical github page`);
  }

  // 历史没有 summary，所有跨期能力必须整块留空
  for (const token of ['class=ranking-trend', 'class=rank-badge', '跨期变化']) {
    assert.ok(!detail.includes(token), `historical page must not contain ${token}`);
  }
});

test('film-radar 详情页统计层留空，表格保持原结构', async () => {
  const detail = await readFile(
    publicPath('rankings', 'film-radar-daily-2026-12-13', 'index.html'),
    'utf8',
  );

  for (const token of [
    'class=ranking-stats', 'class=stat-card', 'class=bar-row',
    'class=delta-cell', 'class=lang-dot', 'class=ranking-trend',
  ]) {
    assert.ok(!detail.includes(token), `film-radar page must not contain ${token}`);
  }
  assert.match(detail, /榜单明细/);
});

test('院线票房综合榜只挂载在 rankingDate 指定的影视榜单页，历史页留空', async () => {
  const box = JSON.parse(await readFile(join(projectRoot, 'data', 'box_office.json'), 'utf8'));
  const mountPath = publicPath('rankings', `film-radar-daily-${box.rankingDate}`, 'index.html');

  // 零新增日可能不生成当天 bundle：此时模块应整块留空，不能挂到上一期页面上。
  // 有页面时才做正向断言；无页面时由下面的历史页断言兜住「不得泄漏」。
  if (existsSync(mountPath)) {
    const latest = await readFile(mountPath, 'utf8');
    for (const token of [
      'class=box-office', 'id=box-office-top15', '今日院线票房', 'bo-table',
      'bo-score-bar', '排序口径', '院线票房 Top15',
    ]) {
      assert.ok(latest.includes(token), `expected ${token} on ${box.rankingDate} film page`);
    }
    assert.ok(latest.includes(box.items[0].name), 'expected 综合榜榜首');
    assert.ok(latest.includes(box.date), 'expected 票房归属日');
  }

  const historical = await readFile(
    publicPath('rankings', 'film-radar-daily-2026-12-13', 'index.html'),
    'utf8',
  );
  const github = await readFile(
    publicPath('rankings', 'github-daily-2026-12-13', 'index.html'),
    'utf8',
  );
  for (const html of [historical, github]) {
    assert.ok(!html.includes('class=box-office'), 'historical/other pages must leave the module empty');
    assert.ok(!html.includes('box-office-top15'));
  }
});

test('带 summary 的新 bundle 按最新优化渲染（隔离构建）', async (t) => {
  // CI 的 ubuntu runner 没有 .tools（被 gitignore），但 workflow 已把 hugo 装进 PATH。
  const localHugo = join(projectRoot, '.tools', 'hugo', 'hugo.exe');
  const hugo = existsSync(localHugo) ? localHugo : 'hugo';

  const root = await mkdtemp(join(tmpdir(), 'site-new-bundle-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const bundle = join(root, 'content', 'rankings', 'github', 'daily', 'github-daily-2026-12-14');
  const out = join(root, 'public');
  await mkdir(bundle, { recursive: true });

  const mkItem = (rank, name, stars, delta, extra = {}) => ({
    rank, name, url: `https://github.com/${name}`, description: `${name} 的简介`,
    language: 'Python', stars, delta: `${delta} stars today`,
    tags: ['Agent'], comment: `${name} 的简评`, ...extra,
  });
  const ranking = {
    category: 'github', period: 'daily', date: '2026-12-14',
    source: 'github-trending', sourceUrl: 'https://github.com/trending?since=daily',
    items: [
      mkItem(1, 'a/one', 1600, 600, { status: 'stay', prevRank: 3, rankChange: 2, deltaStars: 600 }),
      mkItem(2, 'h/eight', 1400, 400, { status: 'new', deltaStars: 400 }),
      mkItem(3, 'c/three', 1200, 300, { status: 'stay', prevRank: 2, rankChange: -1, deltaStars: 300 }),
      mkItem(4, 'b/two', 1000, 200, { status: 'return', deltaStars: 200 }),
    ],
    summary: {
      prevDate: '2026-12-11', prevGapDays: 3, itemCount: 4, prevItemCount: 4,
      deltaTotal: 1500, prevDeltaTotal: 1500, deltaChangePct: 0,
      retained: 2, retainedNames: ['a/one', 'c/three'],
      newCount: 1, newNames: ['h/eight'],
      returning: 1, returningNames: ['b/two'],
      dropped: 2, droppedNames: ['e/five', 'f/six'], churnRate: 50,
    },
  };
  await writeFile(join(bundle, 'ranking.json'), JSON.stringify(ranking), 'utf8');
  await writeFile(join(bundle, 'index.md'), `---
title: GitHub 每日趋势榜 2026-12-14
description: 新 bundle 渲染验证
date: '2026-12-14'
rankingKey: '2026-12-14'
slug: github-daily-2026-12-14
categories:
  - github
periods:
  - daily
tags:
  - GitHub
---

## 今日概览

本期共 4 个项目。

## 观察

主题稳定。
`, 'utf8');

  const built = spawnSync(hugo, [
    '--contentDir', join(root, 'content'), '--destination', out, '--gc', '--minify',
  ], { cwd: projectRoot, encoding: 'utf8' });
  assert.equal(built.status, 0, built.stderr + built.stdout);

  const html = await readFile(join(out, 'rankings', 'github-daily-2026-12-14', 'index.html'), 'utf8');
  assert.match(html, /\+0%/, '环比恰好持平不应显示成 —');
  assert.match(html, /间隔 3 天/, '缺期时上期文案应标注间隔');
  assert.match(html, /class=ranking-trend/);
  assert.match(html, /badge-new/);
  assert.match(html, /badge-return/);
  assert.match(html, /↑2/);
  assert.match(html, /↓1/);
  assert.match(html, /aria-label=/, '名次徽标需带可访问标签');
  assert.match(html, /stat-value stat-value-sm" title=/, '增量榜首需带完整名称提示');
  assert.match(html, /og:title/);
});
