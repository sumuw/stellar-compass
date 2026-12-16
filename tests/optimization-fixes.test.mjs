import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

/**
 * 锁住本轮修复的行为边界：历史保持不变、新报告按最新优化展示。
 * - 资料库技能目录可探测/可覆盖、去重不再因未知参数静默失效；
 * - 带 summary 的新 bundle 通过内容校验且带 prevGapDays；
 * - 历史无 summary 时一切跨期能力留空。
 */
const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const libraryScript = path.join(projectRoot, 'scripts', 'import-reports-to-library.py');
const importerPath = path.join(projectRoot, 'scripts', 'import-github-trending.mjs');
const validateScript = path.join(projectRoot, 'scripts', 'validate-content.mjs');

function pythonCommand() {
  for (const cmd of ['python3', 'python']) {
    const r = spawnSync(cmd, ['--version'], { encoding: 'utf8' });
    if (r.status === 0) return cmd;
  }
  return null;
}

function runPython(code, args = []) {
  return spawnSync(pythonCommand(), ['-c', code, ...args], {
    cwd: projectRoot,
    encoding: 'utf8',
    env: { ...process.env, PYTHONIOENCODING: 'utf-8' },
  });
}

function loadLibraryModule() {
  return `
import importlib.util, json, sys
spec = importlib.util.spec_from_file_location('lib_import', r'${libraryScript.replace(/\\/g, '/')}')
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)
`;
}

/**
 * CI（ubuntu runner）上没有本机 WorkBuddy 技能包，测试不能依赖宿主安装。
 * 自建一份最小技能目录并用 WORKBUDDY_LIBRARY_SKILL_DIR 注入，
 * 这样自动探测、显式覆盖、去重失败等断言在 Windows 与 Linux 上等价。
 */
async function fakeSkillDir() {
  const dir = await mkdtemp(path.join(tmpdir(), 'library-skill-'));
  await mkdir(path.join(dir, 'doc'), { recursive: true });
  await writeFile(path.join(dir, 'space_api.py'),
    'import sys\nprint("no token", file=sys.stderr)\nsys.exit(1)\n', 'utf8');
  await writeFile(path.join(dir, 'api-manifest.json'), '{"apis": []}\n', 'utf8');
  await writeFile(path.join(dir, 'doc', 'create_doc.py'), '# stub\n', 'utf8');
  return dir;
}

function runPythonWithSkillDir(code, skillDir, args = []) {
  return spawnSync(pythonCommand(), ['-c', code, ...args], {
    cwd: projectRoot,
    encoding: 'utf8',
    env: { ...process.env, PYTHONIOENCODING: 'utf-8', WORKBUDDY_LIBRARY_SKILL_DIR: skillDir },
  });
}

test('资料库技能目录可自动探测（含无宿主技能包的 CI），也可用 --skill-dir 覆盖', async (t) => {
  const python = pythonCommand();
  if (!python) return t.skip('python 不可用');
  const skillDir = await fakeSkillDir();
  t.after(() => rm(skillDir, { recursive: true, force: true }));

  const probe = runPythonWithSkillDir(loadLibraryModule() + `
from pathlib import Path
d = m.resolve_skill_dir()
print(json.dumps({'found': d is not None,
                  'matches': str(d) == str(Path(r'${skillDir.replace(/\\/g, '/')}')),
                  'has_api': bool(d and (d / 'space_api.py').is_file()),
                  'has_manifest': bool(d and (d / 'api-manifest.json').is_file()),
                  'has_create': bool(d and (d / 'doc' / 'create_doc.py').is_file())}, ensure_ascii=False))
`, skillDir);
  assert.equal(probe.status, 0, probe.stderr);
  const result = JSON.parse(probe.stdout.trim().split('\n').pop());
  assert.equal(result.found, true, '应自动探测到资料库技能目录');
  assert.equal(result.matches, true, '应优先采用 WORKBUDDY_LIBRARY_SKILL_DIR 注入的目录');
  assert.equal(result.has_api, true);
  assert.equal(result.has_manifest, true);
  assert.equal(result.has_create, true);

  const explicit = runPythonWithSkillDir(loadLibraryModule() + `
from pathlib import Path
d = m.resolve_skill_dir()
assert m.resolve_skill_dir(d) == d
try:
    m.resolve_skill_dir(Path(r'${projectRoot.replace(/\\/g, '/')}'))
except m.SkillDirError:
    print('EXPLICIT_OK')
`, skillDir);
  assert.equal(explicit.status, 0, explicit.stderr);
  assert.match(explicit.stdout, /EXPLICIT_OK/, '显式 --skill-dir 优先且无效时报错');
});

test('资料库脚本提供 --skill-dir / --list-existing，且不再传 --limit', async (t) => {
  const python = pythonCommand();
  if (!python) return t.skip('python 不可用');

  const help = spawnSync(python, [libraryScript, '--help'], { encoding: 'utf8' });
  assert.equal(help.status, 0, help.stderr);
  assert.match(help.stdout, /--skill-dir/);
  assert.match(help.stdout, /--list-existing/);

  const source = await readFile(libraryScript, 'utf8');
  assert.doesNotMatch(source, /"--limit"/, 'list-node 不认识 --limit，会导致去重静默失效');
  assert.match(source, /def resolve_skill_dir/);
});

test('existing_titles 失败时明确报错，不再静默返回空集合', async (t) => {
  const python = pythonCommand();
  if (!python) return t.skip('python 不可用');
  const skillDir = await fakeSkillDir();
  t.after(() => rm(skillDir, { recursive: true, force: true }));

  const bad = runPythonWithSkillDir(loadLibraryModule() + `
import subprocess, sys
m.subprocess.run = lambda *a, **k: subprocess.CompletedProcess(a[0], 1, '', 'boom')
try:
    m.existing_titles('folder', m.resolve_skill_dir())
except m.TitleLookupError as e:
    print('RAISED:', str(e)[:40])
else:
    print('SILENT')
`, skillDir);
  assert.equal(bad.status, 0, bad.stderr);
  assert.match(bad.stdout, /RAISED:/, '去重查询失败必须显式失败，避免重复导入');
  assert.doesNotMatch(bad.stdout, /SILENT/);
});

test('--list-existing 只读核对，不写远端、不改历史', async (t) => {
  const python = pythonCommand();
  if (!python) return t.skip('python 不可用');
  const skillDir = await fakeSkillDir();
  t.after(() => rm(skillDir, { recursive: true, force: true }));

  const root = await mkdtemp(path.join(tmpdir(), 'library-existing-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const bundle = path.join(root, 'content', 'rankings', 'github', 'daily', 'github-daily-2026-12-13');
  await mkdir(bundle, { recursive: true });
  await writeFile(path.join(bundle, 'index.md'), "---\ntitle: 测试榜单\n---\n\n原文。\n", 'utf8');
  await writeFile(path.join(bundle, 'ranking.json'), JSON.stringify({
    category: 'github', period: 'daily', date: '2026-12-13', items: [],
  }), 'utf8');

  const run = spawnSync(python, [libraryScript, '--list-existing', '--root', root], {
    cwd: projectRoot, encoding: 'utf8',
    env: { ...process.env, PYTHONIOENCODING: 'utf-8', WORKBUDDY_LIBRARY_SKILL_DIR: skillDir },
  });
  assert.equal(run.status, 0, run.stderr);
  assert.match(run.stdout, /待导入/);
  assert.doesNotMatch(run.stdout, /\[ok\]|\[fail\]/);
});

test('新 bundle 的 summary 带 prevGapDays（缺期时标注间隔）', async (t) => {
  const root = await mkdtemp(path.join(tmpdir(), 'gap-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const sourceRoot = path.join(root, 'raw');
  const targetRoot = path.join(root, 'target');
  const daily = path.join(targetRoot, 'content', 'rankings', 'github', 'daily');
  await mkdir(sourceRoot, { recursive: true });
  await mkdir(path.join(daily, 'github-daily-2026-12-10'), { recursive: true });

  const item = (rank, name, stars, delta) => ({
    rank, name, url: `https://github.com/${name}`,
    description: `${name} 的项目简介，足够长以通过内容质量门禁。`,
    language: 'Python', stars, delta: `${delta} stars today`,
    tags: ['Agent'], comment: `${name} 的简评，足够长以通过内容质量门禁的字数下限要求。`,
  });
  const items = [item(1, 'a/one', 1000, 100), item(2, 'b/two', 900, 90)];
  await writeFile(path.join(daily, 'github-daily-2026-12-10', 'ranking.json'),
    JSON.stringify({ category: 'github', period: 'daily', date: '2026-12-10', items }), 'utf8');
  const date = '2026-12-13';
  await writeFile(path.join(sourceRoot, `github-daily-trending-${date}.json`),
    JSON.stringify({ date, since: 'daily', sourceUrl: 'https://github.com/trending?since=daily', items }), 'utf8');
  await writeFile(path.join(sourceRoot, `github-daily-trending-${date}.md`),
    `# GitHub daily 趋势榜 ${date}\n\n## 今日概览\n\n本期共 2 个项目。\n\n## 观察\n\n主题稳定。\n`, 'utf8');

  const run = spawnSync(process.execPath, [importerPath, sourceRoot, targetRoot], {
    cwd: projectRoot, encoding: 'utf8',
  });
  assert.equal(run.status, 0, run.stderr + run.stdout);
  const ranking = JSON.parse(await readFile(path.join(daily, `github-daily-${date}`, 'ranking.json'), 'utf8'));
  assert.equal(ranking.summary.prevGapDays, 3, '12-10 → 12-13 应标注间隔 3 天');
});

test('validate-content 校验带 summary 的新 bundle 字段完整性', async (t) => {
  const root = await mkdtemp(path.join(tmpdir(), 'validate-summary-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const bundle = path.join(root, 'content', 'rankings', 'github', 'daily', 'github-daily-2026-12-14');
  await mkdir(bundle, { recursive: true });
  const base = {
    category: 'github', period: 'daily', date: '2026-12-14',
    items: [{ rank: 1, name: 'a/one', description: '简介', url: 'https://github.com/a/one' }],
  };
  const fm = "---\ntitle: T\ndescription: 测试用描述\ndate: '2026-12-14'\nrankingKey: '2026-12-14'\ncategories:\n  - github\nperiods:\n  - daily\ntags:\n  - GitHub\ndraft: false\n---\n\n正文。\n";
  await writeFile(path.join(bundle, 'index.md'), fm, 'utf8');
  await writeFile(path.join(bundle, 'ranking.json'), JSON.stringify({ ...base, summary: { prevDate: '2026-12-13' } }), 'utf8');

  const run = (cwd) => spawnSync(process.execPath, [validateScript], { cwd, encoding: 'utf8' });
  const broken = run(root);
  assert.notEqual(broken.status, 0, 'summary 缺字段应被拒绝');
  assert.match(broken.stdout + broken.stderr, /summary/);

  await writeFile(path.join(bundle, 'ranking.json'), JSON.stringify(base), 'utf8');
  const historical = run(root);
  assert.equal(historical.status, 0, historical.stdout + historical.stderr, '历史无 summary 应照常通过');
});
