---
title: GitHub 每日趋势榜 2026-12-28
description: 2026-12-28 GitHub Trending 榜首为 0x0funky/agent-sprite-forge，当日共收录 10 个项目。
date: '2026-12-28'
rankingKey: '2026-12-28'
slug: github-daily-2026-12-28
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

今日共 10 个项目上榜，较 12-27 的 12 席缩量 2 席，为近期低位；日增 star 合计 **+12,492**，较 12-27 的 +9,228 放量约 35.4%，扭转此前连续两日缩量，呈现「席位收缩、增量向头部集中」。语言分布：Python 7 席（占 70%）、Rust 1 席、TypeScript 1 席、C++ 1 席，较 12-27 的 Python 7 / TS 2 / JS 2 / C++ 1 进一步向 Python 集中，JavaScript 本日无席位。与 12-27 相比留存 8 席（agent-sprite-forge、Horizon、NVIDIA/warp、lusor-ai/lusor、google/or-tools、Agent-Reach、MinerU、linkedin-skills），新进/回归 2 席（thisnick/agent-wechat 新进、BitterSecurity/Decepticon 回归），出榜 4 席（google-gemini/demolab、openai/whisper、HeyPuter/everything、agegr/pi-web），换血率 20%，较 12-27 的 50% 显著趋稳。

主题从「Agent 信息入口 + 经典基建回潮」转向「Agent 执行面扩张 + 安全回归」：榜首 0x0funky/agent-sprite-forge +1,490 把 Agent 技能包推向可试玩的生成式游戏；thisnick/agent-wechat +1,183 以 Rust 开源微信客户端打通桌面/CLI/API/Agent 入口；lusor-ai/lusor +922 从 12-27 的 +46 暴涨约 19 倍，把真实 iOS/Android 云设备作为移动端 Agent 执行环境；BitterSecurity/Decepticon +1,547 回归即列增量第三，安全 Agent 重新升温。信息入口侧仍强：Agent-Reach +2,228 蝉联增量王、Horizon +1,851、MinerU +1,076。大厂席位 2 席（NVIDIA/warp、google/or-tools），均为经典基建且今日同步放量。

榜首与增量王脱钩进一步加剧：增量王 Agent-Reach +2,228 排第 8，与榜首落差 7 位（12-27 为 6 位）；榜首 agent-sprite-forge +1,490 仅为增量第四，Horizon +1,851 居增量第二却排第 2，MinerU +1,076 排第 9、linkedin-skills +911 排第 10，榜单排序明显偏向当日增速而非绝对新增星数。

## 跨期变化

上期（2026-12-27）12 席，本期 10 席。

- 环比：日增合计 12,492 星，较上期 9,228 星 +35%。
- 留存 8 席：0x0funky/agent-sprite-forge、Thysrael/Horizon、NVIDIA/warp、lusor-ai/lusor、google/or-tools、Panniantong/Agent-Reach、opendatalab/MinerU、sergebulaev/linkedin-skills。
- 新上榜 1 个：thisnick/agent-wechat。
- 回归 1 个：BitterSecurity/Decepticon。
- 出榜 4 席：google-gemini/demolab、openai/whisper、HeyPuter/everything、agegr/pi-web。
- 换血率 20%（新进含回归占本期比例，上期 12 席出榜 4 席）。

## 重点项目

### 1. 0x0funky/agent-sprite-forge

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/0x0funky/agent-sprite-forge |
| 简介 | Agent skills that turn a request into 2D game art: characters, moves, maps, and now whole games you can play in the browser. |
| 语言 | Python |
| 总 Star | 10,207 |
| 今日新增 | 1,490 stars today |
| 标签 | Agent Skills、游戏美术、2D 素材、程序生成、Python |

将自然语言需求转成角色、动作、地图等 2D 游戏素材，并进一步生成可在浏览器直接试玩的小游戏。今日 +1,490 较 12-27 的 +770 放量约 93% 并登顶榜首，是创意生产类 Agent 技能包的一次显著跃升。

### 2. Thysrael/Horizon

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/Thysrael/Horizon |
| 简介 | 📡 Your personal AI news radar. Less noise, more signal. \| 用 AI 构建你专属的新闻雷达 |
| 语言 | Python |
| 总 Star | 22,271 |
| 今日新增 | 1,851 stars today |
| 标签 | AI、新闻雷达、每日简报、中英双语、Python |

用 AI 聚合个性化信息源并生成中英双语每日简报，把情报自动化做成可自部署的个人新闻雷达。今日 +1,851 较 12-27 的 +1,578 再增约 17%，退居第 2 但仍是增量第二，连续多日维持高强度增长。

### 3. thisnick/agent-wechat

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/thisnick/agent-wechat |
| 简介 | Open source WeChat client alternative for desktop, CLI, API & AI agents (OpenClaw) · 开源微信客户端 |
| 语言 | Rust |
| 总 Star | 3,084 |
| 今日新增 | 1,183 stars today |
| 标签 | 开源客户端、即时通讯、CLI/API、AI Agent、Rust |

以 Rust 实现开源微信客户端替代，面向桌面、CLI、API 与 AI Agent（OpenClaw）提供接入能力。今日空降第 3 且 +1,183，是新面孔中增量最高的一席，反映「IM 入口开放给 Agent」的强需求。

### 4. BitterSecurity/Decepticon

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/BitterSecurity/Decepticon |
| 简介 | Autonomous Hacking Agent for Red Team |
| 语言 | Python |
| 总 Star | 27,143 |
| 今日新增 | 1,547 stars today |
| 标签 | 安全、红队、自主 Agent、渗透测试、Python |

面向红队场景的自主渗透攻击 Agent，将安全测试流程自动化。今日回归榜单即列第 4、+1,547 为增量第三，安全 Agent 赛道在短暂退潮后再度走强。

### 5. NVIDIA/warp

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/NVIDIA/warp |
| 简介 | A Python framework for GPU-accelerated simulation, robotics, and machine learning. |
| 语言 | Python |
| 总 Star | 8,498 |
| 今日新增 | 680 stars today |
| 标签 | GPU 加速、物理仿真、机器人、机器学习、Python |

NVIDIA 推出的 GPU 加速仿真、机器人与机器学习 Python 框架。今日 +680 较 12-27 的 +208 放量逾 3 倍并升至第 5，与 google/or-tools 共同构成大厂基础设施工艺盘。

### 6. lusor-ai/lusor

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/lusor-ai/lusor |
| 简介 | Bring agents to mobile. Deploy real iPhones and Android devices in the cloud at scale. |
| 语言 | TypeScript |
| 总 Star | 2,319 |
| 今日新增 | 922 stars today |
| 标签 | Mobile Agent、云设备、Android/iOS、执行环境、TypeScript |

面向移动端 Agent，支持在云端规模化部署真实 iPhone 与 Android 设备。今日从 12-27 的 +46 暴涨至 +922、名次由第 11 跃至第 6，是本期增速最剧烈的一席，云手机作为 Agent 执行环境受到集中关注。

### 7. google/or-tools

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/google/or-tools |
| 简介 | Google's Operations Research tools: |
| 语言 | C++ |
| 总 Star | 16,335 |
| 今日新增 | 604 stars today |
| 标签 | 运筹优化、约束求解、C++、线性规划 |

Google 开源的运筹学工具套件，提供约束规划、线性/整数规划等求解能力。今日 +604 与 12-27 的 +645 基本持平，名次由第 5 微降至第 7，老牌基建维持稳定热度。

### 8. Panniantong/Agent-Reach

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/Panniantong/Agent-Reach |
| 简介 | Give your AI agent eyes to see the entire internet. Read & search Twitter, Reddit, YouTube, GitHub, Bilibili, XiaoHongShu — one CLI, zero API fees. |
| 语言 | Python |
| 总 Star | 128,115 |
| 今日新增 | 2,228 stars today |
| 标签 | Agent、社媒检索、CLI、零 API 费用、Python |

以单一 CLI 让 Agent 免 API 费用读取与检索 Twitter、Reddit、YouTube、GitHub、B站、小红书等平台内容。今日 +2,228 较 12-27 的 +1,925 再增约 16% 蝉联增量王，却仍仅排第 8，与榜首落差 7 位为全榜最极端。

### 9. opendatalab/MinerU

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/opendatalab/MinerU |
| 简介 | Transforms complex documents like PDFs and Office docs into LLM-ready markdown/JSON for your Agentic workflows. |
| 语言 | Python |
| 总 Star | 87,942 |
| 今日新增 | 1,076 stars today |
| 标签 | 文档解析、LLM 数据准备、Agent 工作流、Python |

把 PDF、Office 等复杂文档转成适配 LLM 的 Markdown/JSON，为 Agentic 工作流提供高质量输入。今日 +1,076 较 12-27 的 +962 继续上行，但名次反从第 6 降至第 9，与名次脱钩明显。

### 10. sergebulaev/linkedin-skills

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/sergebulaev/linkedin-skills |
| 简介 | Claude skills for LinkedIn. 12 Claude Code and Codex skills that write human-sounding LinkedIn posts, craft comments that get noticed, analyze your feed, and build a publishing cadence, all from your terminal. Content engineering by Creative Content Crafts. MIT. |
| 语言 | Python |
| 总 Star | 8,603 |
| 今日新增 | 911 stars today |
| 标签 | Agent Skills、内容运营、LinkedIn、Claude Code、Python |

提供 12 个面向 LinkedIn 的 Claude Code / Codex 技能，覆盖撰帖、评论、信息流分析与发布节奏管理。今日 +911 较 12-27 的 +679 再增约 34%，连续两日放量，垂类内容技能包热度延续。

## 观察

1. **席位缩而增量放，头部集中度抬升**：上榜数由 12 席降至 10 席，但日增合计从 +9,228 升至 +12,492（+35.4%）。增量前四名 Agent-Reach（+2,228）、Horizon（+1,851）、Decepticon（+1,547）、agent-sprite-forge（+1,490）合计 +7,116，占全榜 57%，显著高于 12-27 的前四占比（约 55%，12 席口径），榜单由 breadth 转向 depth。
2. **Agent 执行面成为新叙事**：从信息获取（Agent-Reach、Horizon、MinerU）延伸到真实执行入口——agent-wechat 打通 IM 客户端/API，lusor 提供云端真机 iOS/Android 集群，agent-sprite-forge 直接产出可玩浏览器游戏，Decepticon 落到红队自动化。与 12-27 的「信息入口 + 基建回潮」相比，本期更强调 Agent 对外部环境与终端的动手能力。
3. **榜首与增量王脱钩创近期新高**：增量王 Agent-Reach 排第 8（落差 7 位，12-27 为 6 位），榜首 agent-sprite-forge 仅为增量第四；MinerU 增量第五却排第 9，linkedin-skills 增量第八排第 10。GitHub 排名对增速与讨论热度的权重明显高于绝对日增星数，单纯按增量排序会错判榜单结构。
4. **换血率骤降、老项目普遍放量**：留存 8 / 新进回归 2 / 出榜 4，换血率 20%（12-27 为 50%）。留存项目中 lusor（+46→+922）、warp（+208→+680）、linkedin-skills（+679→+911）、agent-sprite-forge（+770→+1,490）均显著加速，仅 google/or-tools 微降（+645→+604），显示本日放量主要来自存量项目而非新面孔涌入；唯一例外是安全 Agent Decepticon 回归即入增量前三。
