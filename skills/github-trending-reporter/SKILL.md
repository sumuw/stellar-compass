---
name: github-trending-reporter
description: 抓取 GitHub Trending 页面并整理为结构化 Markdown 报告，含项目标签和简评
version: 1.0.0
read_when:
  - 需要抓取 GitHub 每日/每周/每月趋势榜
  - 需要生成 GitHub Trending 结构化报告
  - 需要为 GitHub 热门项目生成标签和评论
---

# GitHub Trending Reporter

## 概述

抓取 GitHub Trending 页面，解析热门仓库数据，生成含项目标签（≤5 个）和简评的结构化 Markdown 报告。

本技能分两阶段执行：
1. **脚本阶段**（`fetch-trending.mjs`）：机械抓取 + HTML 解析，输出原始 JSON
2. **Agent 阶段**：基于原始 JSON 生成标签、简评和最终 Markdown 报告

## 参数

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `since` | string | `daily` | 时间范围：`daily` / `weekly` / `monthly` |
| `language` | string | 空（全部） | 编程语言过滤，如 `python`、`typescript` |
| `limit` | integer | `25` | 抓取项目数量上限 |
| `output` | string | `./trending-output` | 输出文件路径前缀（生成 `.json` 和 `.md`） |
| `date` | string | 当天（Asia/Shanghai） | 数据归属日，建议显式传 `--date <date>`；口径由 `scripts/lib/daily-date.mjs` 单点定义 |
| `retries` | integer | `3` | 抓取失败重试次数 |

## 执行流程

### 第一步：抓取原始数据

```bash
node <skill_dir>/fetch-trending.mjs --since daily --date <date> --limit 25 --output raw/github/github-daily-trending-<date>
```

`<date>` 必须显式传入数据归属日（**当天，Asia/Shanghai**）。口径由 `scripts/lib/daily-date.mjs` 单点定义，
`fetch-trending.mjs` 与 `run-daily.mjs` 共用 `resolveDailyDate`；不要用脚本缺省值，也不要自己另算一套日期。

脚本输出 `github-daily-trending-<date>.json`，结构如下：

```json
{
  "date": "2026-08-20",
  "since": "daily",
  "language": "all",
  "sourceUrl": "https://github.com/trending?since=daily",
  "items": [
    {
      "rank": 1,
      "name": "owner/repo",
      "url": "https://github.com/owner/repo",
      "description": "项目简介原文",
      "language": "Python",
      "stars": 110504,
      "delta": "2,221 stars today",
      "tags": [],
      "comment": ""
    }
  ]
}
```

此时 `tags` 和 `comment` 为空，需要 Agent 填充。

### 第二步：Agent 生成标签和简评

读取 JSON 后，为每个项目生成：

**标签规则（≤5 个）：**
- 从项目名称、简介、语言推断技术栈和应用领域
- 常用标签参考：AI、LLM、Agent、RAG、自动化、开发工具、基础设施、前端、后端、数据库、安全、数据分析、开源、生产力、框架、库
- 语言名本身可作为标签（如 Python、TypeScript、Rust）
- 标签应精准，避免泛化（不要用"项目"、"工具"这类无意义标签）

**简评规则：**
- 1-2 句话，中文撰写
- 说明项目核心功能、亮点或值得关注的理由
- 客观简洁，不夸大
- 若简介为空（`Unknown`），基于仓库名和语言做合理推测，并注明"简介来自推测"
- 关注趋势信号：为什么这个项目今天会上榜

### 第三步：生成 Markdown 报告

参考 `template-report.md` 模板，组装最终报告。

报告结构：
1. **今日概览**：总结当日榜单趋势（语言分布、主题集中度、值得注意的信号）
2. **重点项目**：每个项目以二级标题呈现，含信息表格 + 标签 + 简评
3. **观察**：跨项目趋势总结

### 第四步：发布到 Stellar Compass（脚本派生，勿手工创建 bundle）

在 Stellar Compass 项目（含 `content/rankings/`）里，**Agent 只需产出原始报告**
（`raw/github/github-daily-trending-<date>.md` 与同名 `.json`），
其余全部由脚本完成，**不要手工创建 leaf bundle、不要手写 front matter 或 ranking.json**：

```bash
node scripts/run-daily.mjs --date <date>
```

`scripts/import-github-trending.mjs` 会解析原始报告并派生
`content/rankings/github/daily/github-daily-<date>/`（`index.md` + `ranking.json`）：
front matter 的 `date` 是**纯日历日期**（榜单归属日，不带时间分量），
`summary` 与 item 级 `deltaStars` / `prevRank` / `status` / `rankChange` 由脚本从同分类
已落地的历史 `ranking.json` 反推，不需要 Agent 计算或回填。
报告章节名以 `skills/github-trending-reporter/sections.json` 为准（一处定义，模板渲染 /
import 解析 / 质量门禁三处消费）。

`run-daily.mjs` 是**唯一发布入口**，它按榜单分别调用 `scripts/publish-daily.mjs`，
自动串起 内容验证 → 单元测试 → Hugo 构建 → 站点测试 → git 提交 → `git push origin main`，
并用 `--add-path` 精确限定提交范围。push 因无凭据失败时会输出手动推送命令。
定时任务（北京时间 23:00）执行的正是这条链路，Agent 不要绕过它直调下游脚本。

## 每日情报同步（双榜定时任务唯一编排入口）

> 本章节是 Stellar Compass 每日双榜 23:00 定时任务的**唯一编排入口**。定时任务 prompt 只有一句话指向这里，因此执行前必须**完整读取本章节**，日期口径、A/B/C/D 步骤、门禁说明与全部约束以本章节为准，不要凭记忆或历史执行日志另起一套。

### 0. 日期口径与职责边界

**日期**：以 Asia/Shanghai **当天**的日期为准，格式 `YYYY-MM-DD`，下文记为 `<date>`。两个榜单与院线票房综合榜使用同一个日期，票房归属日、影视榜单日与 `<date>` **三者一致**，不再有「相差一天」的例外。举例：10-16 运行时 `<date>` = 2026-10-16。

**为什么标"当天"**：定时任务在北京时间 23:00 运行，此时当天已过 23 小时。GitHub Trending 的 daily 是滑动 24 小时窗口，抓取到的 star 增量几乎全部落在当天；影视雷达在这个时点能检索到的欧美内容也已覆盖当天（北京 23:00 = 美西当天 07:00）。若标注"昨天"反而会把当天数据错位一期。因此榜单统一标注数据归属日"当天"。日期口径由 `scripts/lib/daily-date.mjs` 单点定义，`scripts/run-daily.mjs` 与 `skills/github-trending-reporter/fetch-trending.mjs` 共用。

⚠️ **历史沿用坑**：旧口径下执行记忆里出现过「裸 `date -d yesterday` 取 `<date>`」，现已废弃。不要自己另算一套日期，也不要用裸 `date -d yesterday`；需要确认日期时用 `--date <date>` 显式传入，或按 `scripts/lib/daily-date.mjs` 的规则取 Asia/Shanghai 当天。

**职责边界：prompt / skills / 脚本** —— 三者是单一事实源上的分工，不要重复维护或互相覆盖：

- 定时任务 prompt 只负责一句话指引（指向本章节），不复制规则。
- `skills/*/SKILL.md` 只提供**报告生成规范**：检索范围、标签/简评规则、`template-report.md` 模板结构、评分系统、去重流程。当 A/B 步骤说「按某 SKILL.md 执行」时，**只采用其报告生成规范部分**；SKILL.md 里关于 Stellar Compass 集成/发布的章节仅是现状说明，**不要照它手工创建 leaf bundle**、手写 front matter 或 ranking.json，也**不要绕过入口直调** `scripts/publish-daily.mjs`。
- 章节名契约在 `skills/*/sections.json`，影视字段契约在 `skills/film-radar/fields.json`，一处定义三处消费（模板渲染 / import 解析 / 质量门禁）。
- 发布唯一入口是 `node scripts/run-daily.mjs --date <date>`；front matter 的 date 是**纯日历日期**（归属日，不带时间分量），bundle 与结构化字段一律由 `import-*.mjs` 按契约派生。门禁/字段/票房的具体判定以脚本与契约为准。
- 定时任务按项目内 skills/ 路径调用；`~/.workbuddy/skills/github-trending-reporter/` 是早期用户级同名副本（含旧版 `fetch-trending.mjs`），不要用它。

### A. GitHub 每日趋势榜

1. 在项目根目录抓取原始数据（必须显式带 `--date`，不要用脚本缺省值）：

   ```bash
   node skills/github-trending-reporter/fetch-trending.mjs --since daily --date <date> --limit 25 --output raw/github/github-daily-trending-<date>
   ```

   脚本会生成 .json 和 .md，其中 tags 和 comment 为空。核对 JSON 的 date 字段是否为 `<date>`。
2. 按 `skills/github-trending-reporter/SKILL.md` 的**标签**与**简评**规则，为每个项目补齐不超过 5 个标签和 1-2 句中文简评，并按 `skills/github-trending-reporter/template-report.md` 的结构重写 Markdown。每个项目必须包含：项目名称、项目地址、简介、主要语言、每日新增 star 数、标签、简评；章节名以 `skills/github-trending-reporter/sections.json` 为准。
3. 最终报告写入 `raw/github/github-daily-trending-<date>.md`，覆盖脚本生成的初版。

### B. 每日全球高分影视雷达

1. 严格按 `skills/film-radar/SKILL.md` 的**报告生成规范**执行（检索范围/评分系统/去重流程/输出格式），必须实时检索各平台真实数据，不凭模型记忆推荐，不搬运现成榜单。本技能只被编排引用，不单独触发。
2. 报告写入 `raw/film-radar/daily-film-radar-<date>.md`，格式遵循 `skills/film-radar/template-report.md`，章节名以 `skills/film-radar/sections.json` 为准。「🏆 今日新推荐」章节每部作品要包含：作品编号 FXXX、综合推荐指数、推荐等级、类型、国家/地区、年份、当前状态、首播/上线日期、可观看平台、真实口碑、口碑判断、为什么值得看、适合谁。
3. 若当日没有达到正式推荐标准的新作品，就在「🏆 今日新推荐」章节明确写"今天没有发现达到正式推荐标准的新作品"，不要为凑数量放宽标准，也不要从观察池抽取作品冒充正式推荐。这种情况下导入脚本会跳过当天 bundle，属正常结果，不算失败。
4. **编号与状态库**：执行前读取 `skills/film-radar/status-tracker.json` 做去重与编号确认，并在报告里如实标注「已用编号」「下一可用编号」。该文件由 `scripts/sync-film-tracker.mjs` 在发布时自动同步，**不要手工编辑**或还原这个 JSON（手工维护曾于 2026-10-12 起中断 16 天，故改为脚本派生）。若发现文件严重滞后或与报告明显矛盾，不要自行重写，继续执行并在报告末尾注明异常。字段契约见 `skills/film-radar/fields.json`。

### C. 解析与发布（唯一入口）

两份报告都落盘后，在项目根目录执行：

```bash
node scripts/run-daily.mjs --date <date>
```

该脚本会依次：抓取当天院线票房 Top15 → 解析两份原始报告 → 生成 Hugo leaf bundle →（影视雷达额外同步 status-tracker.json）→ 内容校验 + 内容质量校验 + 单元测试 + Hugo 构建 + 站点测试 → 按榜单分别 git 提交并尝试推送。任一环节失败就报告失败原因，不要伪造数据绕过门禁。票房抓取失败只会**告警、不阻断**双榜发布，需在总结里注明。注意流水线可能**跨午夜**：票房日与挂载日都已绑定 `--date <date>`（含 `--ranking-date`），不要在脚本里另取运行时钟，也不要因为跨午夜就自行改动日期。

门禁的具体内容已全部接入脚本，不需要手工执行或逐项核对：`validate-content` 包含新 bundle 的 summary 完整性、影视 scoreValue 范围、F 编号跨 bundle 唯一性，以及 data/box_office.json 的院线票房综合榜契约（名次连续、片名唯一、评分 0–10、综合分降序、日期不倒挂）；单元测试包含跨期、优化回归、影视优化、票房综合排序、23:00 日期口径与 skill/脚本兼容契约用例；Hugo 构建会渲染统计卡片、语言与日增条形图、跨期模块、影视统计层、影视库档案页与院线票房模块；站点测试会断言历史页跨期模块留空、影视雷达页统计层留空、票房模块只挂在 rankingDate 指定的影视榜单页（当天零新增未生成 bundle 时整块留空也属正常）。

新 bundle 的跨期数据由 `scripts/import-github-trending.mjs` 只读同分类已落地的历史 ranking.json 反推，自动写入 ranking.json 的 summary 与 item 级 deltaStars/prevRank/status/rankChange，并在 index.md 生成「跨期变化」章节；页面上的环比、留存、新进/回归/出榜、换血率以及 NEW/回归/↑↓ 徽标都由模板据此渲染。这些是预期产物，不需要补写、核对或回填历史 JSON。历史 bundle 不带 summary，对应模块在页面上留空，属正常状态。缺期时 summary 会带 prevGapDays，文案标注「最近一期（间隔 N 天）」，也属正常。

影视雷达的新 bundle 由 `scripts/import-film-radar.mjs` 按 `skills/film-radar/fields.json` 字段契约产出：数值评分 scoreValue/scoreTier、country/year/currentStatus/releaseDate/regionLimit 等结构化字段、真实 sources 列表，以及影视版 summary（累计正式推荐 / 观察池 / 下一可用编号 / 今日新增），index.md 的作品字段区会渲染成两列表格。站点据此渲染影视统计层、影视累计层与评分条；历史影视页没有这些字段时整块留空，属正常状态。`scripts/sync-film-tracker.mjs` 还会派生 data/film_library.json 供 /films/ 影视库档案页使用，该路径已列入发布提交范围。以上全部是脚本预期产物，不要手工编辑或还原。

**院线票房 Top15** 由 `scripts/fetch-box-office.mjs` 在 run-daily 开头自动执行：抓中国电影票房当日实时数据取票房前 15（23:00 抓取接近全天收盘），从豆瓣电影补全评分，按票房分（log10 压缩后归一）与评分分加权得综合排序，产出 raw/box-office/box-office-<date>.json 快照、data/box_office.json 与 data/box_office_ratings.json 评分缓存，三处均已列入发布提交路径。票房归属日、影视榜单日与 `<date>` 三者一致；run-daily 通过 `--date` / `--ranking-date` 把票房日与 rankingDate 都显式绑定 `<date>`，不扫描当时尚未生成的 bundle 目录。页面据此只在 `<date>` 那期影视榜单页显示「今日院线票房 Top15 · 票房 × 评分综合榜」模块，历史 bundle 一行都不改、历史页整块留空。豆瓣查不到评分的影片标注「暂无评分」、评分项不参与加权，属正常状态，不要补分、不要手工编辑这些 JSON。

### D. 收尾

输出简短中文总结：两个榜单各自的条目数、院线票房 Top15 的抓取结果（在映数、已匹配评分数、综合榜榜首，失败则注明）、提交结果（commit hash）、是否有榜单被跳过及原因。若 git push 因无凭据失败，给出**手动推送**命令。

### 约束

- **不要修改 content/** 下已有的历史 bundle，不要提交与当日榜单无关的文件。
- 不要对 content/ 或 skills/ 下的未提交改动执行 `git checkout` / `git restore` / `git reset` 等还原操作；发现异常改动时先报告，由人判断。
- 新 bundle 中由脚本生成的 summary、跨期章节、状态字段、影视数值评分与字段契约同样**不要手工编辑**或还原；档案数据、票房综合榜与评分缓存由脚本派生，不要手写。若发现跨期模块缺失或数值异常，先报告，不要改数据**绕过校验**。

## 注意事项

- GitHub Trending 页面可能因地区或时间不同而内容不同
- 脚本使用正则解析 HTML，GitHub 页面结构变更可能导致解析失败
- 抓取频率建议不超过每日一次，避免被限流
- 如脚本返回 0 个项目，检查网络连接和 GitHub 页面结构是否变更
- **Windows 注意**：Git Bash 下 `~` 不会被 Node.js 正确展开，项目内调用用项目相对路径 `skills/github-trending-reporter/fetch-trending.mjs`
- 脚本无外部依赖，仅需 Node.js 18+（内置 `fetch`）
