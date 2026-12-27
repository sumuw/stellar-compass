---
title: GitHub 每日趋势榜 2026-12-27
description: 2026-12-27 GitHub Trending 榜首为 Thysrael/Horizon，当日共收录 12 个项目。
date: '2026-12-27'
rankingKey: '2026-12-27'
slug: github-daily-2026-12-27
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

今日共 12 个项目上榜，较 12-26 的 14 席缩量 2 席，日增 star 合计 **+9,228**，较 12-26 的 +9,993 缩量约 7.7%，连续两日小幅回落。语言分布：Python 7 席（占 58%）、TypeScript 2 席、JavaScript 2 席、C++ 1 席；较 12-26 的 Python 7 / TS 3 / JS 2 / C++ 1 更向 Python 集中。与 12-26 相比留存 6 席（Thysrael/Horizon、agent-sprite-forge、linkedin-skills、google/or-tools、MinerU、demolab），新进/回归 6 席（Panniantong/Agent-Reach、openai/whisper、HeyPuter/everything、agegr/pi-web、lusor-ai/lusor、NVIDIA/warp），出榜 8 席，换血率 50%。

主题从「Agent 技能包横向铺开」转向「Agent 数据入口 + 经典基建回潮」：Agent-Reach（零 API 费社媒检索 CLI）以 +1,925 成为增量王，MinerU（文档转 LLM 就绪格式）+962、Horizon（中英双语新闻雷达）+1,578 共同指向 Agent 的信息获取与预处理层；技能包仍有 agent-sprite-forge、linkedin-skills、demolab 三席，但 ui-ux-pro-max-skill、reverse-api-engineer、claude-code-action 等昨日头部集体出榜。另一端 google/or-tools（+645）、openai/whisper（+249）、NVIDIA/warp（+208）等老牌基础设施回流，大厂席位为 4 席（Google 两席、OpenAI、NVIDIA）。

榜首与增量王脱钩仍在：增量王 Agent-Reach +1,925 排第 3，榜首 Thysrael/Horizon +1,578 居增量第二，HeyPuter/everything +1,465 为增量第三却排第 9，MinerU +962（增量第四）排第 6；尾部 lusor-ai/lusor +46、agegr/pi-web +196 增量极薄。

## 跨期变化

上期（2026-12-26）14 席，本期 12 席。

- 环比：日增合计 9,228 星，较上期 9,993 星 -8%。
- 留存 6 席：Thysrael/Horizon、0x0funky/agent-sprite-forge、sergebulaev/linkedin-skills、google/or-tools、opendatalab/MinerU、google-gemini/demolab。
- 新上榜 5 个：openai/whisper、HeyPuter/everything、agegr/pi-web、lusor-ai/lusor、NVIDIA/warp。
- 回归 1 个：Panniantong/Agent-Reach。
- 出榜 8 席：nextlevelbuilder/ui-ux-pro-max-skill、kalil0321/reverse-api-engineer、anthropics/claude-code-action、thesysdev/openui、alibaba/open-code-review、future-agi/future-agi、meta/astryx、RxinnotRstar/Rxinns-video-museum。
- 换血率 50%（新进含回归占本期比例，上期 14 席出榜 8 席）。

## 重点项目

### 1. Thysrael/Horizon

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/Thysrael/Horizon |
| 简介 | 📡 Your own AI-powered news radar. Generates daily briefings in English & Chinese. \| 用 AI 构建你专属的新闻雷达 |
| 语言 | Python |
| 总 Star | 20,538 |
| 今日新增 | 1,578 stars today |
| 标签 | AI、新闻雷达、每日简报、中英双语、Python |

用 AI 聚合个性化信息源并生成中英双语每日简报，把「情报自动化」做成可自部署的个人新闻雷达。今日 +1,578 较 12-26 的 +1,295 放量约 22% 并蝉联榜首，但增量仍次于 Agent-Reach，榜首与增量王脱钩延续。

### 2. 0x0funky/agent-sprite-forge

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/0x0funky/agent-sprite-forge |
| 简介 | Agent skills that turn a request into 2D game art: characters, moves, maps, and now whole games you can play in the browser. |
| 语言 | Python |
| 总 Star | 8,655 |
| 今日新增 | 770 stars today |
| 标签 | Agent Skills、游戏美术、2D 素材、程序生成、Python |

将自然语言需求转成角色、动作、地图等 2D 游戏素材，并进一步生成可在浏览器直接试玩的小游戏。今日 +770 较 12-26 的 +519 再增约 48%，连续两日居前二，显示 Agent 技能包在创意生产垂类持续放量。

### 3. Panniantong/Agent-Reach

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/Panniantong/Agent-Reach |
| 简介 | Give your AI agent eyes to see the entire internet. Read & search Twitter, Reddit, YouTube, GitHub, Bilibili, XiaoHongShu — one CLI, zero API fees. |
| 语言 | Python |
| 总 Star | 126,070 |
| 今日新增 | 1,925 stars today |
| 标签 | Agent、社媒检索、CLI、零 API 费用、Python |

以单一 CLI 让 Agent 免 API 费用读取与检索 Twitter、Reddit、YouTube、GitHub、B站、小红书等平台内容。总 Star 已达 12.6 万，今日 +1,925 为全榜增量王却仅排第 3，是本期「榜首与增量脱钩」最典型的一席。

### 4. sergebulaev/linkedin-skills

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/sergebulaev/linkedin-skills |
| 简介 | Claude skills for LinkedIn. 12 Claude Code and Codex skills that write human-sounding LinkedIn posts, craft comments that get noticed, analyze your feed, and build a publishing cadence, all from your terminal. Content engineering by Creative Content Crafts. MIT. |
| 语言 | Python |
| 总 Star | 7,702 |
| 今日新增 | 679 stars today |
| 标签 | Agent Skills、内容运营、LinkedIn、Claude Code、Python |

提供 12 个面向 LinkedIn 的 Claude Code / Codex 技能，覆盖撰帖、评论、信息流分析与发布节奏管理。今日 +679 较 12-26 的 +33 暴涨约 20 倍并跃升至第 4，是垂类内容技能包的一次显著爆发。

### 5. google/or-tools

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/google/or-tools |
| 简介 | Google's Operations Research tools: |
| 语言 | C++ |
| 总 Star | 15,759 |
| 今日新增 | 645 stars today |
| 标签 | 运筹优化、约束求解、C++、线性规划 |

Google 开源的运筹学工具套件，提供约束规划、线性/整数规划等求解能力。今日 +645 较 12-26 的 +127 放量约 4 倍并升至第 5，经典基础设施在周末出现明显回流。

### 6. opendatalab/MinerU

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/opendatalab/MinerU |
| 简介 | Transforms complex documents like PDFs and Office docs into LLM-ready markdown/JSON for your Agentic workflows. |
| 语言 | Python |
| 总 Star | 86,860 |
| 今日新增 | 962 stars today |
| 标签 | 文档解析、LLM 数据准备、Agent 工作流、Python |

把 PDF、Office 等复杂文档转成适配 LLM 的 Markdown/JSON，为 Agentic 工作流提供高质量输入。今日 +962 较 12-26 的 +51 大幅放量，升至第 6 并成为增量第三，文档解析基建热度回升。

### 7. google-gemini/demolab

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/google-gemini/demolab |
| 简介 | Skills, prompts, and scripts used to build and reproduce Gemini model demos |
| 语言 | JavaScript |
| 总 Star | 11,101 |
| 今日新增 | 505 stars today |
| 标签 | Gemini、Agent Skills、Demo 复现、Prompt、JavaScript |

汇集构建与复现 Gemini 模型演示所用的技能、提示词和脚本，是官方能力展示的可复用素材库。今日 +505 位列第 7，Google 官方技能/示例生态继续保持稳定曝光。

### 8. openai/whisper

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/openai/whisper |
| 简介 | Robust Speech Recognition via Large-Scale Weak Supervision |
| 语言 | Python |
| 总 Star | 116,012 |
| 今日新增 | 249 stars today |
| 标签 | 语音识别、ASR、弱监督、Python |

OpenAI 基于大规模弱监督训练的鲁棒语音识别模型，总 Star 已超 11.6 万。今日 +249 重返 Trending 第 8，属老牌语音基建的周期性回流，非新发布驱动。

### 9. HeyPuter/everything

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/HeyPuter/everything |
| 简介 | We're rebuilding and open-sourcing the world’s software from scratch. |
| 语言 | JavaScript |
| 总 Star | 13,469 |
| 今日新增 | 1,465 stars today |
| 标签 | 开源重建、操作系统、软件生态、JavaScript |

以从零重写并开源现有软件为目标的宏大工程，围绕 Puter 生态展开。今日 +1,465 为全榜增量第二却排第 9，名次与增量脱钩幅度仅次于 Agent-Reach。

### 10. agegr/pi-web

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/agegr/pi-web |
| 简介 | Web UI for the pi coding agent |
| 语言 | TypeScript |
| 总 Star | 9,461 |
| 今日新增 | 196 stars today |
| 标签 | Coding Agent、Web UI、TypeScript、开发者工具 |

为 pi 编程 Agent 提供浏览器端交互界面，把命令行智能体接入可视化工作流。今日 +196 位列第 10，体现 Agent 前端控制面这一细分方向仍在扩散。

### 11. lusor-ai/lusor

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/lusor-ai/lusor |
| 简介 | Bring agents to mobile. Deploy real iPhones and Android devices in the cloud at scale. |
| 语言 | TypeScript |
| 总 Star | 1,413 |
| 今日新增 | 46 stars today |
| 标签 | Mobile Agent、云设备、Android/iOS、TypeScript |

面向移动端 Agent，支持在云端规模化部署真实 iPhone 与 Android 设备。总 Star 仅 1,413、今日 +46 垫底，属于「云手机 + Agent 执行环境」的早期探索项目。

### 12. NVIDIA/warp

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/NVIDIA/warp |
| 简介 | A Python framework for GPU-accelerated simulation, robotics, and machine learning. |
| 语言 | Python |
| 总 Star | 7,853 |
| 今日新增 | 208 stars today |
| 标签 | GPU 加速、物理仿真、机器人、机器学习、Python |

NVIDIA 推出的 GPU 加速仿真、机器人与机器学习 Python 框架。今日 +208 排第 12，与同榜大厂项目一起构成「大厂基建 + 官方技能」的稳定底盘。

## 观察

1. **增量与名次继续脱钩**：增量前四名分别排在第 3、1、9、6 位，榜首 Horizon +1,578 低于增量王 Agent-Reach +1,925；HeyPuter/everything 增量第三却仅列第 9，落差 6 位最极端。相较 12-26（增量王排第 13、榜首仅增量第三）脱钩强度略有缓和，但排名算法对「当日增速/讨论热度」与「绝对新增 Star」的 weighting 差异依然明显。
2. **主线从「技能包数量」收敛到「Agent 信息入口」**：Agent-Reach（全网社媒检索）、MinerU（复杂文档结构化）、Horizon（新闻雷达）三席合计 +4,465，占全榜增量约 48%，指向 Agent 的上游数据与情报供给层；纯垂类技能包从昨日 5 席缩至 3 席，且头部 ui-ux-pro-max-skill（-1,963→出榜）明显退潮。
3. **老牌基建与开源宏项目回潮**：google/or-tools +645（上期 +127）、openai/whisper +249、NVIDIA/warp +208、HeyPuter/everything +1,465 共同抬升非技能类席位占比，周末榜单更偏「经典工具 + 宏大开源叙事」，而非新发布驱动。
4. **尾部增量偏薄与换血加剧**：lusor-ai/lusor 仅 +46、agegr/pi-web +196；留存 6 / 新进 6 / 出榜 8，换血率 50%，与 12-26 的留存 6 / 新进 8 接近，榜单仍处于高频轮动状态。
