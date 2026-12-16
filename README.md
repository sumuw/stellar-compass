# Stellar Compass

Stellar Compass 是一个由 Hugo 生成的中文静态排行榜博客，用于整理 GitHub、AI 与数字文化趋势。站点提供分类导航、按日期倒序的榜单归档、日榜/周榜/月榜周期页、Markdown 解读、结构化榜单明细、RSS 和 GitHub Pages 自动部署。

线上地址：<https://sumuw.github.io/stellar-compass/>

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

统一入口 `scripts/run-daily.mjs` 把「原始报告 → leaf bundle → 质量门禁 → Git 提交」串成一条命令：

```powershell
node scripts/run-daily.mjs                    # 处理今天（Asia/Shanghai）
node scripts/run-daily.mjs --date 2026-10-08   # 处理指定日期
node scripts/run-daily.mjs --only github       # 只跑 GitHub 榜
node scripts/run-daily.mjs --dry-run           # 只跑门禁，不提交不推送
```

它按顺序做四件事：

1. `scripts/import-github-trending.mjs` 解析 `raw/github/github-daily-trending-<date>.md`
2. `scripts/import-film-radar.mjs` 解析 `raw/film-radar/daily-film-radar-<date>.md`
3. 两个榜单各自跑 `scripts/publish-daily.mjs`（内容校验 → 单元测试 → Hugo 构建 → 站点测试）
4. 按榜单分别提交，`--add-path` 限定提交范围，不会卷入工作区里无关的改动

两个榜单互不影响：单个失败不会中断另一个；某榜当日没有产出（例如影视雷达零新增，导入脚本会跳过生成 bundle）时跳过发布，不算失败。

定时任务只需产出两份原始报告到 `raw/` 下，再执行上面的命令即可；新 bundle 的跨期指标、跨期正文章节与 NEW/↑↓ 徽标数据由导入脚本自动计算，影视新 bundle 的数值评分、结构化字段、影视累计层与档案数据同样由脚本派生，不需要额外产出，也不需要回填历史 JSON。

## GitHub Pages

首次部署前，在 GitHub 仓库进入 **Settings > Pages**，将 **Build and deployment** 的 **Source** 设为 **GitHub Actions**。之后推送到 `main` 会运行 `.github/workflows/hugo.yml`，也可在 **Actions > Deploy Hugo site to Pages** 手动触发。

workflow 固定使用 Hugo 0.165.0，并依次安装依赖、校验内容、运行测试、使用 Pages 提供的 base URL 构建站点、检查 `public/`，最后部署到 `github-pages` environment。
