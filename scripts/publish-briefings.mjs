import { execFileSync } from 'node:child_process';
import { importReport } from './import-chatgpt-report.mjs';
import { shanghaiDate } from './lib/daily-date.mjs';

// 只接受本轮刚从 Page 核实的栏目，不自动扫描或发布遗留快照。
const keys = [...new Set(process.argv.slice(2))];
const date = shanghaiDate();
const root = process.cwd();
const git = (...args) => execFileSync('git', args, {
  encoding: 'utf8', timeout: 90000, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
}).trim();

function checkBranch() {
  if (git('branch', '--show-current') !== 'main' || git('diff', '--cached', '--name-only')) {
    throw new Error('须在 main 分支且暂存区为空，未改动已有暂存');
  }
  const remote = git('ls-remote', '--exit-code', 'origin', 'refs/heads/main').split(/\s/)[0];
  if (remote !== git('rev-parse', 'HEAD')) throw new Error('本地与远端 main 不一致，请先检查待推送或远端提交');
  return remote;
}

function publish() {
  if (!keys.length || !process.env.npm_execpath) throw new Error('用法：npm run publish:briefings -- <栏目名> ...');
  const head = checkBranch();
  const valid = [];
  for (const key of keys) {
    try {
      const report = importReport(root, key, date);
      console.log(report);
      valid.push({ key, slug: report.slug });
    } catch (error) {
      console.error(key, error.message);
      process.exitCode = 1;
    }
  }
  if (!valid.length) return;
  const files = valid.flatMap(({ slug }) => ['index.md', 'report.json'].map(name => `content/briefings/${slug}/${name}`));
  // 既有日报不自动改写。即使本地文件被手工替换，也不得提交其变化。
  if (git('diff', '--name-only', 'HEAD', '--', ...files)) throw new Error('已有日报存在未提交修改');
  if (!git('ls-files', '--others', '--exclude-standard', '--', ...files)) {
    console.log('本期已发布，无新增提交');
    return;
  }
  execFileSync(process.execPath, [process.env.npm_execpath, 'run', 'check'], { stdio: 'inherit' });
  if (checkBranch() !== head) throw new Error('构建期间分支发生变化，停止发布');
  for (const { key } of valid) importReport(root, key, date, true);
  git('add', '--', ...files);
  console.log(git('commit', '--only', '-m', 'content: publish briefings ' + date, '--', ...files));
  const commit = git('rev-parse', 'HEAD');
  console.log('本地提交', commit);
  git('push', 'origin', commit + ':refs/heads/main');
  console.log('已推送', commit);
}

try {
  publish();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
