import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { resolveDailyDate } from './lib/daily-date.mjs';

const reports = new Map([
  ['ai-tech-daily', ['AI技术晨报', ['今日重大动态', '模型', 'AI开发技术', 'AI开发工具', 'GitHub', '今日值得收藏', '今日技术趋势总结']]],
  ['global-event-radar', ['全球重大事件雷达', ['今日核心摘要', '全球宏观', '事件索引', '今日及未来', '今日重点研判', '事实核验', '长期知识库']]],
]);

export function importReport(root, key, day, dryRun = false) {
  if (!reports.has(key)) throw new Error('未知日报栏目');
  const [name, chapters] = reports.get(key);
  const date = resolveDailyDate(day);
  if (new Date(date).toISOString().slice(0, 10) !== date) throw new Error('日期无效');
  const input = path.join(root, 'outputs/chatgpt-sync');
  const read = file => JSON.parse(readFileSync(path.join(input, file), 'utf8'));
  const id = read('pages.json')[key];
  const { page_id, blocks } = read(`${key}-${date}.json`);
  if (!id || page_id !== id) throw new Error('Page ID 与本机绑定不符');
  if (!Array.isArray(blocks) || !blocks.every(b => typeof b === 'string')) throw new Error('快照格式错误');
  const lines = blocks.join('\n\n').replace(/\r\n/g, '\n').trim().split('\n');
  const start = lines.shift();
  const end = lines.pop();
  const report = lines.join('\n').trim();
  if (start !== `REPORT_START ${key} ${date}` || end !== `REPORT_END ${key} ${date}`
      || /REPORT_(START|END)/.test(report) || report.split('\n')[0] !== `# ${name}｜${date}`
      || report.match(/^# /gm)?.length !== 1) throw new Error('日期、栏目或完整性标记错误');
  const body = report.slice(report.indexOf('\n') + 1).trim();
  // Page 来自外部，拒绝 Hugo 短代码、私有文件引用与嵌入组件。
  if (/\{\{[<%]|<\/?[a-z!]|!\[|sandbox:|library-file:|chatgpt\.com\/space||\]\((?!https:\/\/)|^\s*\[[^\]]+\]:|\uFFFD/im.test(body)) {
    throw new Error('包含不支持的标记、链接或编码');
  }
  const headings = [...body.matchAll(/^## (.+)$/gm)];
  const numbered = headings.filter(h => h[1] !== '今日核心结论');
  if (numbered.length !== 7 || numbered.some((h, i) => {
    const next = headings[headings.indexOf(h) + 1];
    return !h[1].startsWith('一二三四五六七'[i] + '、' + chapters[i])
      || !body.slice(h.index + h[0].length, next?.index).trim();
  })) throw new Error('七章缺失、顺序不符或正文为空');
  const sources = [...new Set([...body.matchAll(/\]\((https:\/\/[^\s)]+)\)/g)].map(m => m[1]))];
  if (!sources.length) throw new Error('缺少可核对的 HTTPS 来源');
  for (const source of sources) {
    const url = new URL(source);
    if (url.username || url.password) throw new Error('链接含凭据');
  }
  const slug = `${key}-${date}`;
  const dir = path.join(root, 'content/briefings', slug);
  if (/\b(?:page_|libfile_)[a-z0-9-]{12,}|\b[a-z]:[\\/]|(?:api[_-]?key|access_token|password|signature)=|chatgpt\.com\/c\//i.test(body)) {
    throw new Error('正文包含私人地址或疑似密钥');
  }
  const meta = { title: `${name}｜${date}`, date, draft: false, category: key };
  const files = {
    'index.md': `${JSON.stringify(meta, null, 2)}\n\n${body}\n`,
    'report.json': JSON.stringify({ ...meta, chapters: numbered.map(h => h[1]), sources }, null, 2) + '\n',
  };
  const result = { slug, sources: sources.length, dir };
  if (existsSync(dir)) {
    for (const [file, data] of Object.entries(files)) {
      if (readFileSync(path.join(dir, file), 'utf8').replace(/\r\n/g, '\n') !== data) {
        throw new Error('同日内容冲突，已保留原稿');
      }
    }
    return { ...result, status: 'unchanged' };
  }
  if (dryRun) return { ...result, status: 'validated' };
  // 两个文件都写完才将整个目录移入 Hugo，避免半份日报进入构建。
  const temp = mkdtempSync(path.join(input, slug + '-'));
  for (const [file, data] of Object.entries(files)) writeFileSync(path.join(temp, file), data);
  mkdirSync(path.dirname(dir), { recursive: true });
  renameSync(temp, dir);
  return { ...result, status: 'imported' };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const args = process.argv.slice(2);
    const dry = args.includes('--dry-run');
    const [key, flag, date, extra] = args.filter(a => a !== '--dry-run');
    if (!key || extra || (flag !== undefined && (flag !== '--date' || !date))) {
      throw new Error('用法：node scripts/import-chatgpt-report.mjs <ai-tech-daily|global-event-radar> [--date YYYY-MM-DD] [--dry-run]');
    }
    console.log(importReport(process.cwd(), key, date, dry));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
