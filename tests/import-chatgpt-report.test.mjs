import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { importReport } from '../scripts/import-chatgpt-report.mjs';

const date = '2026-12-26';
const key = 'ai-tech-daily';
const root = mkdtempSync(path.join(tmpdir(), 'stellar-briefings-'));
const input = path.join(root, 'outputs/chatgpt-sync');
mkdirSync(input, { recursive: true });
writeFileSync(path.join(input, 'pages.json'), JSON.stringify({ [key]: 'sample' }));
const blocks = [
  'REPORT_START ai-tech-daily 2026-12-26',
  '# AI技术晨报｜2026-12-26',
  '## 一、今日重大动态', '[原文](https://example.org/news)',
  '## 二、模型 / Agent / AI平台动态', '无更新',
  '## 三、AI开发技术更新', '无更新',
  '## 四、AI开发工具与效率工具', '无更新',
  '## 五、GitHub / Hacker News / 社区热点', '无更新',
  '## 六、今日值得收藏', '无更新',
  '## 七、今日技术趋势总结', '长文'.repeat(6500) + '末尾核验',
  'REPORT_END ai-tech-daily 2026-12-26',
];

function save(content, id = 'sample') {
  writeFileSync(path.join(input, key + '-' + date + '.json'), JSON.stringify({ page_id: id, blocks: content }));
}

test('长文完整导入为正式日报，预检不写入，重试不覆盖', () => {
  save(blocks);
  const dry = importReport(root, key, date, true);
  assert.equal(existsSync(dry.dir), false);
  const result = importReport(root, key, date);
  assert.equal(result.status, 'imported');
  assert.equal(importReport(root, key, date).status, 'unchanged');
  const meta = JSON.parse(readFileSync(path.join(result.dir, 'report.json'), 'utf8'));
  assert.equal(meta.draft, false);
  assert.deepEqual(meta.sources, ['https://example.org/news']);
  save(blocks.map(b => b.replace('末尾核验', '修改')));
  assert.throws(() => importReport(root, key, date), /冲突/);
  assert.match(readFileSync(path.join(result.dir, 'index.md'), 'utf8'), /末尾核验\n$/);
});

for (const [label, data, reason] of [
  ['截断', blocks.slice(0, -1), /标记/],
  ['日期错位', blocks.map(b => b.replace(date, '2026-12-25')), /日期/],
  ['空章', blocks.filter((_, i) => i !== 5), /七章/],
  ['缺章', blocks.filter((_, i) => i !== 10), /七章/],
  ['Hugo 短代码', blocks.with(5, '{{< example >}}'), /标记/],
  ['私有链接', blocks.with(5, '[文件](sandbox:/file.md)'), /链接/],
  ['私人标识', blocks.with(5, 'page_abcdefghijklmnop'), /私人/],
  ['无来源', blocks.with(3, '无更新'), /来源/],
]) {
  test('拒绝' + label, () => {
    save(data);
    assert.throws(() => importReport(root, key, date, true), reason);
  });
}

test('拒绝其他页面或非法栏目', () => {
  save(blocks, 'other');
  assert.throws(() => importReport(root, key, date), /Page ID/);
  assert.throws(() => importReport(root, '../other', date), /栏目/);
});
