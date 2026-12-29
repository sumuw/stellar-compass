# Stellar Compass

Stellar Compass 是一个由 Hugo 生成的中文静态排行榜博客，用于整理 GitHub、AI 与数字文化趋势。站点提供分类导航、按日期倒序的榜单归档、日榜/周榜/月榜周期页、Markdown 解读、结构化榜单明细、RSS 和 GitHub Pages 自动部署。

线上地址：<https://sumuw.github.io/stellar-compass/>

日报维护请看 [Skills、定时任务和漏发排查](skills/README.md)。

## 项目目录

```text
content/rankings/    排行榜 leaf bundle 内容
raw/                 每日榜单的原始报告归档（纳入 Git）
layouts/             Hugo 页面模板和公共 partial
assets/css/          由 Hugo Pipes 处理的样式
static/              图片、robots.txt 等静态文件
scripts/             Hugo 包装器、内容校验和导入脚本
tests/               内容、导入器和构建产物测试
.github/workflows/   GitHub Pages 构建与部署
```

## 安装与开发

需要 Node.js 22 或更高版本，以及 Hugo 0.165.0。Windows 环境可通过项目脚本下载并校验固定版本：

```powershell
npm ci
npm run setup:hugo
npm run dev
```

开发服务器默认地址为 <http://127.0.0.1:1313/>。`setup:hugo` 将 Hugo 安装到被 Git 忽略的 `.tools/hugo/`；如果 PATH 中已有 Hugo，项目包装器会优先使用它。

## 校验与构建

```powershell
npm run validate:content
npm test
npm run build
npm run test:site
```

`test:site` 读取 `public/`，因此必须在生产构建后运行。也可以一次执行完整检查：

```powershell
npm run check
```

## Leaf bundle 内容契约

每篇榜单是一个 leaf bundle，目录中必须同时存在 `index.md` 和 `ranking.json`：

```text
content/rankings/<category>/<period>/<slug>/
├─ index.md
└─ ranking.json
```

`index.md` 的 front matter 必须包含 `title`、`description`、`date`、`rankingKey`、`categories`、`periods`、`tags` 和 `draft`。周榜用可排序的真实日期填写 `date`，用 `YYYY-Www` 格式填写展示键 `rankingKey`。

```yaml
---
title: "GitHub 每日趋势榜 2026-08-20"
description: "AI 编程与开发者工具是今日榜单的主要看点。"
date: 2026-08-20T08:00:00+08:00
rankingKey: "2026-08-20"
categories: ["github"]
periods: ["daily"]
tags: ["GitHub", "开源", "AI"]
draft: false
---
```

`ranking.json` 必须包含 `category`、`period`、`date`、`source`、`sourceUrl` 和 `items`。每个榜单项必须提供连续的 `rank`，以及非空的 `name`、HTTPS `url` 和 `description`；可选字段包括 `language`、`stars`、`delta`、`tags`、`comment`，以及由导入脚本为**新生成 bundle** 计算的 `deltaStars`、`prevRank`、`status` 和 `rankChange`。分类只允许 `github`、`film-radar`、`movie`、`tv`、`ai`、`other`，周期只允许 `daily`、`weekly`、`monthly`。Markdown 与 JSON 中的分类、周期和日期键必须一致。

新生成的 GitHub 日榜 bundle 还带顶层 `summary` 对象：`prevDate`、`prevGapDays`、`itemCount`、`prevItemCount`、`deltaTotal`、`prevDeltaTotal`、`deltaChangePct`、`retained`、`newCount`、`returning`、`dropped`、`churnRate`，以及 `retainedNames`、`newNames`、`returningNames`、`droppedNames` 四组名单。它由 `scripts/import-github-trending.mjs` 只读同分类已落地的历史 bundle 反推，用于页面的跨期变化模块；`summary` 存在时 `validate:content` 会校验数值字段与名单长度一致性。历史 bundle 不带 `summary` 属合法状态，对应模块在页面上留空，无需回填历史 JSON。

影视雷达的字段契约集中在 `skills/film-radar/fields.json`，由导入脚本、结构校验与内容质量校验三处共享。新生成的影视 bundle 额外带 `sources`（真实数据来源列表）、item 级 `id`、`scoreValue`（0–100 数值）、`scoreTier`（🏆/🔥/⭐/🧪）、`country`、`year`、`currentStatus`、`releaseDate`、`regionLimit`，以及顶层影视版 `summary`（`prevDate`、`prevGapDays`、`itemCount`、`prevItemCount`、`newCount`、`newNames`、`cumulativeRecommended`、`observationPool`、`nextId`）。历史 bundle 不带这些字段属合法状态：统计层、影视累计层与评分条留空，不回填历史 JSON。零新增日的占位条目带 `briefing` 标记，明细表按空状态展示。

`/films/` 是影视库档案页，数据由 `scripts/sync-film-tracker.mjs` 从 `skills/film-radar/status-tracker.json` 派生到 `data/film_library.json`，提供按片名、类型、等级、年份筛选的 96 部作品档案，与日报的「当天视角」互补。该数据文件随每日发布一并提交。

### 院线票房综合榜

`scripts/fetch-box-office.mjs` 抓取 **当天（23:00 时点，接近全天收盘）** 的中国电影票房实时数据（`https://zgdypf.zgdypw.cn/` 的 SSR 内嵌状态），取当日票房前 15，再从豆瓣电影补全评分，按「票房 × 评分」加权得到综合排序。它产出三份文件：

- `raw/box-office/box-office-<date>.json`：原始票房与评分快照，供审计和离线重算
- `data/box_office.json`：Hugo 直接消费的综合榜，含 `items`（综合分、票房分、评分分、票房榜名次、名次位移）与 `market`、`method`
- `data/box_office_ratings.json`：豆瓣评分缓存，含标签池与 null 结果的 TTL，避免每天重复打接口

口径写在 `skills/film-radar/fields.json` 的 `boxOffice` 段：票房分 = `log10(1 + 当日票房万元) / log10(1 + 当期最大值) × 100`（压缩数量级），评分分 = 豆瓣评分 × 10，按票房 60% / 评分 40% 加权；**无评分时评分项缺席、只按票房权重折算并标记 `ratingMissing`，绝不臆造评分**。定时任务 23:00 运行，票房归属日与日报数据归属日同为 `<date>`；`data/box_office.json` 里的 `rankingDate` 由 `run-daily.mjs` 通过 `--ranking-date` 显式绑定该日期（抓取发生在 bundle 生成之前，不能靠扫描目录推断），页面据此只在当天的影视榜单页渲染模块，历史 bundle 完全不改动、对应页面整块留空。

```powershell
node scripts/fetch-box-office.mjs                                  # 抓当天实时数据
node scripts/fetch-box-office.mjs --offline raw/box-office/box-office-2026-12-17.json  # 离线重算
node scripts/fetch-box-office.mjs --refresh-ratings               # 重试未匹配到评分的影片
node scripts/fetch-box-office.mjs --dry-run                       # 只打印不落盘
```

`validate:content` 会按契约校验该数据文件（名次连续、片名唯一、评分 0–10、综合分降序、日期不倒挂），`tests/box-office.test.mjs` 覆盖解析、对数归一、综合排序、无评分降级与可复现性；站点测试断言模块只出现在 `rankingDate` 指定的当天影视榜单页，零新增日未生成 bundle 时整块留空。

新增或修改 bundle 后运行：

```powershell
npm run validate:content
```

## 从参考项目导入

导入器接受参考项目目录和当前 Hugo 项目目录。它会转换 Markdown front matter，并把每篇榜单写成独立 leaf bundle：

```powershell
node scripts/import-reference-rankings.mjs "D:\work\workspace\codex\my" "."
npm run validate:content
```

导入器不会静默覆盖内容不一致的现有文件；确认需要覆盖时显式追加 `--overwrite`。导入逻辑的独立测试可用 `npm run test:import` 执行。

## 每日自动化（GitHub 热榜 + 影视雷达）

统一入口 `scripts/run-daily.mjs` 把「原始报告 → leaf bundle → 质量门禁 → Git 提交」串成一条命令。定时任务在北京时间 **23:00** 运行，数据归属日 = **当天（Asia/Shanghai）**：此时 GitHub Trending 的 daily 滑动窗口增量与影视雷达可检索到的欧美内容都已覆盖当天，标注当天才是正确归属。口径由 `scripts/lib/daily-date.mjs` 单点定义，`run-daily.mjs` 与 `fetch-trending.mjs` 共用；票房日与模块挂载日同样绑定该日期，不再存在「相差一天」的例外。

```powershell
node scripts/run-daily.mjs                    # 处理当天（Asia/Shanghai）
node scripts/run-daily.mjs --date 2026-10-08   # 处理指定日期
node scripts/run-daily.mjs --only github       # 只跑 GitHub 榜
node scripts/run-daily.mjs --dry-run           # 只跑门禁，不提交不推送
```

它按顺序做四件事：

1. `scripts/fetch-box-office.mjs` 抓取当天院线票房 Top15，票房日与挂载日都绑定 `<date>`（失败只告警，不阻断双榜）
2. `scripts/import-github-trending.mjs` 解析 `raw/github/github-daily-trending-<date>.md`
3. `scripts/import-film-radar.mjs` 解析 `raw/film-radar/daily-film-radar-<date>.md`
4. 两个榜单各自跑 `scripts/publish-daily.mjs`（内容校验 → 单元测试 → Hugo 构建 → 站点测试），按榜单分别提交，`--add-path` 限定提交范围，不会卷入工作区里无关的改动

票房快照、`data/box_office.json` 与评分缓存都列入影视雷达的提交路径。

两个榜单互不影响：单个失败不会中断另一个；某榜当日没有产出（例如影视雷达零新增，导入脚本会跳过生成 bundle）时跳过发布，不算失败。

定时任务只需产出两份原始报告到 `raw/` 下，再执行上面的命令即可；新 bundle 的跨期指标、跨期正文章节与 NEW/↑↓ 徽标数据由导入脚本自动计算，影视新 bundle 的数值评分、结构化字段、影视累计层与档案数据同样由脚本派生，不需要额外产出，也不需要回填历史 JSON。

### 职责边界：定时任务 prompt / skills / 脚本

各层是**单一事实源**上的分工，避免重复维护导致漂移。定时任务 prompt 已精简成**一句话指引**，完整编排事实源落在 skills 内：

| 层 | 职责 | 事实源 |
|----|------|--------|
| 定时任务 prompt | **一句话**：「按照 `skills/github-trending-reporter/SKILL.md` 的「每日情报同步」章节执行」，不复制任何规则 | WorkBuddy 自动化配置（23:00） |
| `skills/github-trending-reporter/SKILL.md` 的「每日情报同步（双榜定时任务唯一编排入口）」章节 | **双榜唯一编排入口**：日期口径、A/B/C/D 步骤、门禁说明、约束、收尾，引用两个 skill 的报告生成规范 | 项目内 `SKILL.md` |
| `skills/*/SKILL.md` | **报告生成规范**：检索范围、标签/简评规则、模板、评分系统、去重流程 | 各 skill 的 `SKILL.md` + `template-report.md` |
| `skills/*/sections.json`、`skills/film-radar/fields.json` | 章节名 / 字段契约，一处定义三处消费（模板渲染、import 解析、质量门禁） | 契约 JSON |
| `scripts/lib/daily-date.mjs`、`scripts/run-daily.mjs` 及 `scripts/lib/*` | 日期口径单点、发布唯一入口、解析/派生/门禁/构建/提交 | 脚本 |

要点：
- `SKILL.md` 只管「怎么生成报告」，**不要**在里面手工创建 leaf bundle、手写 front matter 或 `ranking.json`，也不要绕过入口直调 `publish-daily.mjs`；bundle 与结构化字段一律由 `import-*.mjs` 按契约派生。
- front matter 的 `date` 是纯日历日期（归属日），不带时间分量；日期口径以 `scripts/lib/daily-date.mjs` 为准。
- 发布唯一入口是 `scripts/run-daily.mjs --date <date>`；定时任务 prompt 里关于门禁/字段/票房的说明只是「不需要手工干预」的约束提示，具体判定以脚本与契约为准。
- `tests/skill-pipeline-contract.test.mjs` 锁住上述兼容性：SKILL.md 不得回退到手工建 bundle / 直调下游脚本，prompt/skill 引用的路径不得断链；`tests/daily-intel-entry.test.mjs` 锁住编排入口章节必须完整承载日期口径、A/B/C/D、门禁说明、职责边界与全部约束，且引用路径不断链。
- automation prompt 由 WorkBuddy 托管、不在 git 内，门禁校验的是项目内那一半；改动编排流程时**先改 SKILL.md 章节再跑门禁**，prompt 保持一句话不变。

> 注意：`~/.workbuddy/skills/github-trending-reporter/` 是早期安装的用户级同名副本（含旧版 `fetch-trending.mjs`），与项目内 `skills/` 不同步。定时任务按项目内路径调用，以项目内这份为准。

## GitHub Pages

首次部署前，在 GitHub 仓库进入 **Settings > Pages**，将 **Build and deployment** 的 **Source** 设为 **GitHub Actions**。之后推送到 `main` 会运行 `.github/workflows/hugo.yml`，也可在 **Actions > Deploy Hugo site to Pages** 手动触发。

workflow 固定使用 Hugo 0.165.0，并依次安装依赖、校验内容、运行测试、使用 Pages 提供的 base URL 构建站点、检查 `public/`，最后部署到 `github-pages` environment。
