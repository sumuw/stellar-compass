---
title: GitHub 每日趋势榜 2026-12-29
description: 2026-12-29 GitHub Trending 榜首为 0x0funky/agent-sprite-forge，当日共收录 11 个项目。
date: '2026-12-29'
rankingKey: '2026-12-29'
slug: github-daily-2026-12-29
categories:
  - github
periods:
  - daily
tags:
  - GitHub
  - 开源
  - 趋势
draft: false
---

## 今日概览

今日共 11 个项目上榜，较 12-28 的 10 席微增 1 席；日增 star 合计 **+14,163**，较 12-28 的 +12,492 放量约 13.4%，增量连续两日上行并创近期新高。语言分布：Python 5 席（45%）、Rust 2 席，TypeScript / Go / Shell / JavaScript 各 1 席；较 12-28 的 Python 7 / Rust 1 / TS 1 / C++ 1 更趋多元，Shell 与 Go 重回榜单，C++ 退出。与 12-28 相比留存 5 席（agent-sprite-forge、Decepticon、Horizon、agent-wechat、Agent-Reach），新进/回归 6 席（新进 raea、ragflow、impeccable；回归 mattpocock/skills、HeyPuter/everything、hermes-agent），出榜 5 席（NVIDIA/warp、lusor-ai/lusor、google/or-tools、MinerU、linkedin-skills），换血率约 54.5%（6/11），较 12-28 的 20% 显著回升；大厂席位由 2 席降至 0 席。

主题从「Agent 执行面扩张 + 安全回归」转向「红队安全登顶 + 创作/渲染与质量治理下沉」：BitterSecurity/Decepticon +2,514 夺下增量王并升至第 2，连续两日放量；HeyPuter/everything 以「从零开源重造软件」回归即 +2,380；agent-sprite-forge +2,028 蝉联榜首，把 Agent 技能包推进到可试玩浏览器游戏；新进的 raea（自然语言驱动 GPU 渲染视频/3D/游戏）与 impeccable（编码 Agent 的设计审查与反 AI slop 规范）分别指向生成式创作引擎与产出质量治理；ragflow 以「Agent 原生上下文数据库」定位回归，mattpocock/skills 以 36 万总 Star 回归，技能包头部巨型化延续。

榜单排序与绝对增量再度明显脱钩：增量王 Decepticon 排第 2（落差 1 位），但增量第二 HeyPuter/everything +2,380 仅排第 10（落差 8 位，为近期最极端）；ragflow +273 排第 6 却高于 +1,682 的 Agent-Reach（第 7）与 +1,073 的 mattpocock/skills（第 8）。前四名增量合计 +8,797，占全榜 62.1%（12-28 为约 57%），头部集中度继续抬升。

## 跨期变化

上期（2026-12-28）10 席，本期 11 席。

- 环比：日增合计 14,163 星，较上期 12,492 星 +13%。
- 留存 5 席：0x0funky/agent-sprite-forge、BitterSecurity/Decepticon、Thysrael/Horizon、thisnick/agent-wechat、Panniantong/Agent-Reach。
- 新上榜 1 个：shinyobjectz/raea。
- 回归 5 个：infiniflow/ragflow、mattpocock/skills、pbakaus/impeccable、HeyPuter/everything、NousResearch/hermes-agent。
- 出榜 5 席：NVIDIA/warp、lusor-ai/lusor、google/or-tools、opendatalab/MinerU、sergebulaev/linkedin-skills。
- 换血率 55%（新进含回归占本期比例，上期 10 席出榜 5 席）。

## 重点项目

### 1. 0x0funky/agent-sprite-forge

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/0x0funky/agent-sprite-forge |
| 简介 | Agent skills that turn a request into 2D game art: characters, moves, maps, and now whole games you can play in the browser. |
| 语言 | Python |
| 总 Star | 12,375 |
| 今日新增 | 2,028 stars today |
| 标签 | Agent Skills、游戏美术、2D 素材、程序生成、Python |

将自然语言需求转成角色、动作、地图等 2D 游戏素材，并进一步生成可在浏览器直接试玩的小游戏。今日 +2,028 较 12-28 的 +1,490 再增约 36%，蝉联榜首且总 Star 增至 1.2 万，创意生产类 Agent 技能包持续放量。

### 2. BitterSecurity/Decepticon

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/BitterSecurity/Decepticon |
| 简介 | Autonomous Hacking Agent for Red Team |
| 语言 | Python |
| 总 Star | 29,590 |
| 今日新增 | 2,514 stars today |
| 标签 | 安全、红队、自主 Agent、渗透测试、Python |

面向红队场景的自主渗透攻击 Agent，将安全测试流程自动化。今日 +2,514 较 12-28 的 +1,547 放量约 63% 并夺下增量王，名次升至第 2，安全 Agent 连续两日走强。

### 3. Thysrael/Horizon

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/Thysrael/Horizon |
| 简介 | 📡 Your personal AI news radar. Less noise, more signal. \| 用 AI 构建你专属的新闻雷达 |
| 语言 | Python |
| 总 Star | 23,396 |
| 今日新增 | 1,223 stars today |
| 标签 | AI、新闻雷达、每日简报、中英双语、Python |

用 AI 聚合个性化信息源并生成每日简报，把情报自动化做成可自部署的个人新闻雷达。今日 +1,223 较 12-28 的 +1,851 回落约 34%，名次由第 2 降至第 3，但仍处高位。

### 4. thisnick/agent-wechat

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/thisnick/agent-wechat |
| 简介 | Open source WeChat client alternative for desktop, CLI, API & AI agents (OpenClaw) · 开源微信客户端 |
| 语言 | Rust |
| 总 Star | 4,915 |
| 今日新增 | 1,875 stars today |
| 标签 | 开源客户端、即时通讯、CLI/API、AI Agent、Rust |

以 Rust 实现开源微信客户端替代，面向桌面、CLI、API 与 AI Agent（OpenClaw）提供接入能力。今日 +1,875 较 12-28 的 +1,183 放量约 59% 却微降至第 4，IM 入口向 Agent 开放的需求仍在升温。

### 5. shinyobjectz/raea

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/shinyobjectz/raea |
| 简介 | Render Anything Engine: tell your AI what to make. Videos, motion graphics, 3D and games as React and TypeScript, rendered on your own GPU. Rust + Bevy, macOS, Linux and Windows. |
| 语言 | TypeScript |
| 总 Star | 7,251 |
| 今日新增 | 222 stars today |
| 标签 | 渲染引擎、生成式媒体、Rust/Bevy、TypeScript、本地 GPU |

基于 Rust + Bevy 的「渲染一切」引擎，用自然语言驱动 AI 生成视频、动态图形、3D 与游戏，并输出 React/TypeScript 代码在本机 GPU 渲染。今日新进第 5 但 +222 属尾部增量，是本轮生成式创作工具的早期信号。

### 6. infiniflow/ragflow

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/infiniflow/ragflow |
| 简介 | RAGFlow is an agent-native database: a Retrieval-Augmented Generation (RAG) engine that grew into context infrastructure. |
| 语言 | Go |
| 总 Star | 96,469 |
| 今日新增 | 273 stars today |
| 标签 | RAG、上下文基础设施、Agent 数据库、检索增强、Go |

从检索增强生成引擎演进为面向 Agent 的上下文数据库与基础设施，提供文档检索与知识支撑。今日回归榜单列第 6，但 +273 增量偏低，排名与绝对新增明显脱钩。

### 7. Panniantong/Agent-Reach

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/Panniantong/Agent-Reach |
| 简介 | Give your AI agent eyes to see the entire internet. Read & search Twitter, Reddit, YouTube, GitHub, Bilibili, XiaoHongShu — one CLI, zero API fees. |
| 语言 | Python |
| 总 Star | 129,775 |
| 今日新增 | 1,682 stars today |
| 标签 | Agent、社媒检索、CLI、零 API 费用、Python |

以单一 CLI 让 Agent 免 API 费用读取与检索 Twitter、Reddit、YouTube、GitHub、B站、小红书等平台内容。今日 +1,682 较 12-28 的 +2,228 回落约 25%，失去增量王但仍列第 7，长期居增量前列。

### 8. mattpocock/skills

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/mattpocock/skills |
| 简介 | Skills for Real Engineers. Straight from my .agents directory. |
| 语言 | Shell |
| 总 Star | 360,308 |
| 今日新增 | 1,073 stars today |
| 标签 | Agent Skills、工程实践、Claude Code、Shell |

作者直接从个人 .agents 目录整理出的工程向 Agent 技能集合，强调真实开发流程可用性。今日回归榜单即获 +1,073，总 Star 达 36 万，技能包巨型化趋势延续。

### 9. pbakaus/impeccable

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/pbakaus/impeccable |
| 简介 | The design vocabulary for your coding agent. Steer with polish and bolder, review with critique and audit, catch AI slop before it ships. |
| 语言 | Rust |
| 总 Star | 132,631 |
| 今日新增 | 528 stars today |
| 标签 | Agent Skills、设计审查、代码质量、Rust |

为编码 Agent 提供设计词汇与评审审计规范，引导生成更精致的界面并拦截 AI 粗制滥造产物。今日新进第 9、+528，反映 Agent 产出质量治理正在成为独立赛道。

### 10. HeyPuter/everything

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/HeyPuter/everything |
| 简介 | We're rebuilding and open-sourcing the world’s software from scratch. |
| 语言 | JavaScript |
| 总 Star | 16,702 |
| 今日新增 | 2,380 stars today |
| 标签 | 开源重写、软件生态、JavaScript、社区协作 |

以「从零重建并开源全世界软件」为目标的宏大开源协作计划。今日回归即录得 +2,380 位列增量第二，却仅排第 10，与榜首落差 9 位为全榜最极端脱钩。

### 11. NousResearch/hermes-agent

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/NousResearch/hermes-agent |
| 简介 | The agent that grows with you |
| 语言 | Python |
| 总 Star | 277,235 |
| 今日新增 | 365 stars today |
| 标签 | AI Agent、自进化、开源框架、Python |

NousResearch 推出的可随使用持续成长的自进化 Agent 框架。今日回归榜单垫底第 11、+365，总 Star 已达 27.7 万，属存量头部项目的低位回流。

## 观察

1. **席位微增、增量连涨，头部集中度续升**：上榜数 10→11 席，日增合计 +12,492→+14,163（+13.4%）。增量前四名 Decepticon（+2,514）、HeyPuter/everything（+2,380）、agent-sprite-forge（+2,028）、agent-wechat（+1,875）合计 +8,797，占全榜 62.1%，高于 12-28 的约 57%，增长继续向少数高热项目集中。
2. **安全 Agent 接棒增量王，创作与质量治理成新边际**：Decepticon 从 +1,547 放量至 +2,514 并夺下增量王，安全赛道连续两日升温；与此同时新进的 raea 将生成式媒体推向本地 GPU 渲染引擎，impeccable 专注编码 Agent 的设计审查与反 AI slop，agent-sprite-forge 把技能包做到可玩浏览器游戏——Agent 的落点从「读信息」「调外部入口」进一步扩展到「产出可交付作品与质量把关」。
3. **排名与绝对增量脱钩再创极端**：增量第二 HeyPuter/everything +2,380 仅排第 10（落差 8 位），ragflow +273 排第 6 却高于 +1,682 的 Agent-Reach 与 +1,073 的 mattpocock/skills；榜首 agent-sprite-forge 仅为增量第三。榜单排序明显更看重当日增速与讨论热度，不宜按日增星数直接重排。
4. **换血率回升、大厂退场**：留存 5 / 新进回归 6 / 出榜 5，换血率约 54.5%（12-28 为 20%）；上期两席大厂基建 NVIDIA/warp 与 google/or-tools 同步出榜，本期大厂席位归零，sec 与社区开源项目主导榜单。回归项目多为存量巨型仓库（mattpocock/skills 36 万、hermes-agent 27.7 万、impeccable 13.3 万、Agent-Reach 13 万、ragflow 9.6 万），头部虹吸效应显著。
