import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

/**
 * 锁住「定时任务 23:00 执行 / 数据归属日 = 当天」这条口径的边界：
 * - 票房挂载日由 run-daily 显式绑定 <date>，不再扫描当时尚未生成的 bundle 目录；
 * - run-daily 的票房日不再独立取运行时钟（避免 23:00 启动、跨午夜后漂移）；
 * - 抓取脚本的默认日期口径与 run-daily 一致，都是当天。
 */
const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFileSync(path.join(projectRoot, rel), 'utf8');
const snapshot = path.join(projectRoot, 'raw', 'box-office', 'box-office-2026-12-17.json');

function fetchBoxOffice(args) {
  return spawnSync(process.execPath, [
    path.join(projectRoot, 'scripts', 'fetch-box-office.mjs'), ...args,
  ], { cwd: projectRoot, encoding: 'utf8' });
}

test('fetch-box-office 支持 --ranking-date 显式绑定挂载榜单日', () => {
  const result = fetchBoxOffice([
    '--offline', snapshot, '--date', '2026-12-17',
    '--ranking-date', '2026-12-17', '--dry-run',
  ]);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /挂载榜单 2026-12-17/);
});

test('--ranking-date 不能晚于票房归属日，也不能挂到别的日期', () => {
  const bad = fetchBoxOffice([
    '--offline', snapshot, '--date', '2026-12-17',
    '--ranking-date', '2026-12-18', '--dry-run',
  ]);
  assert.notEqual(bad.status, 0);
  assert.match(bad.stderr, /晚于票房归属日/);
});

test('run-daily 把票房日与挂载日都绑定 <date>，不独立取运行时钟', () => {
  const source = read('scripts/run-daily.mjs');
  assert.match(source, /const boxDate = args\.date/, '票房日必须绑定 --date，不能用 shanghaiDate(0)');
  assert.doesNotMatch(source, /shanghaiDate\(0\)/);
  assert.match(source, /--ranking-date/);
  assert.match(source, /resolveDailyDate/);
});

test('抓取脚本默认口径改为当天，且不残留 05:05/昨天 的运行时假设', () => {
  const fetcher = read('skills/github-trending-reporter/fetch-trending.mjs');
  assert.match(fetcher, /resolveDailyDate/);
  assert.doesNotMatch(fetcher, /since === 'daily' \? -1 : 0/);
  assert.doesNotMatch(fetcher, /05:05/);

  const box = read('scripts/fetch-box-office.mjs');
  assert.match(box, /--ranking-date/);
  assert.doesNotMatch(box, /05:05/);
});

test('文档与模板注释同步为当天口径', () => {
  for (const rel of [
    'README.md', 'hugo.toml', 'scripts/run-daily.mjs',
    'scripts/fetch-box-office.mjs', 'scripts/lib/box-office.mjs',
  ]) {
    assert.doesNotMatch(read(rel), /05:05/, `${rel} 仍残留旧执行时点`);
  }
  assert.doesNotMatch(read('README.md'), /处理昨天（Asia\/Shanghai）/);
  assert.doesNotMatch(read('README.md'), /票房口径与日报的「昨天」不同/);
});
