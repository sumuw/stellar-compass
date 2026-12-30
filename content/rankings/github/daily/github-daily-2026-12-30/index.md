---
title: GitHub 每日趋势榜 2026-12-30
description: 2026-12-30 GitHub Trending 榜首为 cursor/plugins，当日共收录 16 个项目。
date: '2026-12-30'
rankingKey: '2026-12-30'
slug: github-daily-2026-12-30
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

今日共 16 个项目上榜，较 12-29 的 11 席放量 5 席；日增 star 合计 **+17,486**，较 12-29 的 +14,163 再增约 23.5%，连续三日上行并创近期新高。语言分布：Python 6 席（37.5%）、TypeScript / Shell / Rust 各 2 席，Go / HTML / JavaScript 各 1 席，另有 1 席未标注语言；较 12-29 的 Python 5 / Rust 2 / TS·Go·Shell·JS 各 1 更趋均衡，TypeScript 与 Shell 双双增至 2 席。与 12-29 相比留存 7 席（agent-sprite-forge、mattpocock/skills、impeccable、Decepticon、ragflow、agent-wechat、hermes-agent），新进 2 席（nv-uefi-unlocker、Moltskin-Browser）、回归 7 席（cursor/plugins、VoxCPM、marketingskills、MinerU、firecrawl、superpowers、jailbreaks），出榜 4 席（Horizon、raea、Agent-Reach、HeyPuter/everything），换血率 56.3%（9/16），与 12-29 的 55% 基本持平；官方/大厂背景 1 席（Cursor 官方插件库）。

主题从「红队安全登顶 + 创作/渲染与质量治理下沉」转向「编辑器插件生态登顶 + 技能包全面垂类化」：cursor/plugins 以官方插件规范空降榜首并夺下增量王（+2,631），把 Agent 扩展面从技能文件推向编辑器原生插件接口；mattpocock/skills（+1,703）、impeccable（+1,077）、marketingskills（+375）、superpowers（+584）四席技能/方法论项目同榜，覆盖工程实践、设计审查、营销增长与开发流程；Decepticon +2,028 仍为增量第二但名次滑至第 6，红队安全热度自高位回落。新进两席指向底层与执行面：nv-uefi-unlocker 以 Rust 解锁 NVIDIA GPU 固件限制，Moltskin-Browser 以修补版 Chromium 为 AI Agent 提供隔离运行环境。

榜单排序与绝对增量继续脱钩，但头部集中度显著回落：前四名增量合计 +7,073，仅占全榜 40.4%（12-29 为 62.1%）；增量第三的 nv-uefi-unlocker（+1,217）排第 13，落差 10 位为本期最极端；同增 +487 的 VoxCPM 与 MinerU 分列第 4 与第 10，ragflow +626 排第 7 高于 +779 的 hermes-agent（第 15）。尾部并不薄弱，末位 jailbreaks +1,158 反超第 5 名之前的多个项目。

## 跨期变化

上期（2026-12-29）11 席，本期 16 席。

- 环比：日增合计 17,486 星，较上期 14,163 星 +23%。
- 留存 7 席：0x0funky/agent-sprite-forge、mattpocock/skills、pbakaus/impeccable、BitterSecurity/Decepticon、infiniflow/ragflow、thisnick/agent-wechat、NousResearch/hermes-agent。
- 新上榜 2 个：physicsdolphin/nv-uefi-unlocker、yushui2022/Moltskin-Browser。
- 回归 7 个：cursor/plugins、OpenBMB/VoxCPM、coreyhaines31/marketingskills、opendatalab/MinerU、firecrawl/firecrawl、obra/superpowers、togg53192-cmd/jailbreaks。
- 出榜 4 席：Thysrael/Horizon、shinyobjectz/raea、Panniantong/Agent-Reach、HeyPuter/everything。
- 换血率 56%（新进含回归占本期比例，上期 11 席出榜 4 席）。

## 重点项目

### 1. cursor/plugins

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/cursor/plugins |
| 简介 | Cursor plugin specification and official plugins |
| 语言 | TypeScript |
| 总 Star | 31,939 |
| 今日新增 | 2,631 stars today |
| 标签 | Cursor、插件规范、Agent 生态、开发工具、TypeScript |

Cursor 官方插件规范与官方插件集合，把编辑器能力扩展成可复用的插件接口。今日 +2,631 空降榜首并夺下增量王，为编辑器侧 Agent 生态集中放量的信号。

### 2. 0x0funky/agent-sprite-forge

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/0x0funky/agent-sprite-forge |
| 简介 | Agent skills that turn a request into 2D game art: characters, moves, maps, and now whole games you can play in the browser. |
| 语言 | Python |
| 总 Star | 14,446 |
| 今日新增 | 2,252 stars today |
| 标签 | Agent Skills、游戏美术、2D 素材、程序生成、Python |

将自然语言需求转成角色、动作、地图等 2D 游戏素材，并进一步生成可在浏览器直接试玩的小游戏。今日 +2,252 较 12-29 的 +2,028 继续放量约 11%，名次退居第 2 但增量仍居前列。

### 3. mattpocock/skills

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/mattpocock/skills |
| 简介 | Skills for Real Engineers. Straight from my .agents directory. |
| 语言 | Shell |
| 总 Star | 361,917 |
| 今日新增 | 1,703 stars today |
| 标签 | Agent Skills、工程方法论、Shell、开发工作流、开源技能包 |

作者直接公开自己 .agents 目录中的工程技能集，强调面向真实工程实践。今日 +1,703 较 12-29 的 +1,073 放量约 59%，升至第 3，头部技能包延续高增量。

### 4. OpenBMB/VoxCPM

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/OpenBMB/VoxCPM |
| 简介 | VoxCPM2: Tokenizer-Free TTS for Multilingual Speech Generation, Creative Voice Design, and True-to-Life Cloning |
| 语言 | Python |
| 总 Star | 46,438 |
| 今日新增 | 487 stars today |
| 标签 | TTS、语音合成、多语言、声音克隆、Python |

面向多语言语音生成、创意音色设计与高保真声音克隆的无 tokenizer TTS 模型。以 +487 回归第 4，名次高于多个更高增量项目，榜单排序与实际增量再度脱钩。

### 5. pbakaus/impeccable

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/pbakaus/impeccable |
| 简介 | The design vocabulary for your coding agent. Steer with polish and bolder, review with critique and audit, catch AI slop before it ships. |
| 语言 | Rust |
| 总 Star | 133,645 |
| 今日新增 | 1,077 stars today |
| 标签 | Agent Skills、设计审查、代码质量、Rust、AI 产出治理 |

为编码 Agent 提供设计词汇与审查/审计流程，用于在交付前识别粗制滥造的 AI 产出。今日 +1,077 较 12-29 的 +528 翻倍，升至第 5，产出质量治理需求持续升温。

### 6. BitterSecurity/Decepticon

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/BitterSecurity/Decepticon |
| 简介 | Autonomous Hacking Agent for Red Team |
| 语言 | Python |
| 总 Star | 31,492 |
| 今日新增 | 2,028 stars today |
| 标签 | 安全、红队、自主 Agent、渗透测试、Python |

面向红队场景的自主渗透攻击 Agent，将安全测试流程自动化。今日 +2,028 较 12-29 的 +2,514 回落约 19%，为全榜增量第二，但名次由第 2 降至第 6。

### 7. infiniflow/ragflow

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/infiniflow/ragflow |
| 简介 | RAGFlow is an agent-native database: a Retrieval-Augmented Generation (RAG) engine that grew into context infrastructure. |
| 语言 | Go |
| 总 Star | 97,054 |
| 今日新增 | 626 stars today |
| 标签 | RAG、Agent 原生数据库、上下文基础设施、Go、检索增强 |

由检索增强生成引擎演进为面向 Agent 的上下文基础设施与原生数据库。今日 +626 较 12-29 的 +273 放量约 129%，名次由第 6 微降至第 7。

### 8. thisnick/agent-wechat

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/thisnick/agent-wechat |
| 简介 | Paused. Updates: thisnick.me/updates |
| 语言 | HTML |
| 总 Star | 5,730 |
| 今日新增 | 978 stars today |
| 标签 | 微信客户端、Agent 接入、HTML、开源替代、暂停维护 |

开源微信客户端替代项目的仓库，当前简介已明确标注暂停并指向站外更新页。今日仍录得 +978，较 12-29 的 +1,875 回落，名次由第 4 降至第 8。

### 9. coreyhaines31/marketingskills

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/coreyhaines31/marketingskills |
| 简介 | Marketing skills for Claude Code and AI agents. CRO, copywriting, SEO, analytics, and growth engineering. |
| 语言 | JavaScript |
| 总 Star | 69,688 |
| 今日新增 | 375 stars today |
| 标签 | Agent Skills、营销自动化、SEO、增长工程、JavaScript |

面向 Claude Code 与 AI Agent 的营销技能包，覆盖转化率优化、文案、SEO、分析与增长工程。今日 +375 回归榜单，技能包垂类进一步扩展到增长与营销职能。

### 10. opendatalab/MinerU

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/opendatalab/MinerU |
| 简介 | Transforms complex documents like PDFs and Office docs into LLM-ready markdown/JSON for your Agentic workflows. |
| 语言 | Python |
| 总 Star | 89,403 |
| 今日新增 | 487 stars today |
| 标签 | 文档解析、PDF、Agent 数据预处理、Python、LLM 就绪 |

把 PDF、Office 等复杂文档转换成可直接喂给 LLM 的 Markdown/JSON，服务 Agent 工作流的数据入口。今日 +487 回归第 10，与 VoxCPM 增量相同但名次相差 6 位。

### 11. firecrawl/firecrawl

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/firecrawl/firecrawl |
| 简介 | Firecrawl is the knowledge infrastructure to make your agents smarter. It connects your agents to the web, and to Alexandria, our library of everything else. |
| 语言 | TypeScript |
| 总 Star | 225,960 |
| 今日新增 | 504 stars today |
| 标签 | 网页抓取、Agent 知识基础设施、TypeScript、检索、数据接入 |

为 Agent 提供网页抓取与知识库接入的基础设施，把开放网络内容转成可用的上下文。今日 +504 回归第 11，属于经典 Agent 数据入口的回潮。

### 12. obra/superpowers

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/obra/superpowers |
| 简介 | An agentic skills framework & software development methodology that works. |
| 语言 | Shell |
| 总 Star | 345,905 |
| 今日新增 | 584 stars today |
| 标签 | Agent Skills、开发方法论、框架、Shell、软件工程 |

把软件开发方法论封装为可执行的 Agent 技能框架，是技能包头部项目之一。今日 +584 回归第 12，与 mattpocock/skills 同属 34 万总 Star 级别的巨型技能库。

### 13. physicsdolphin/nv-uefi-unlocker

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/physicsdolphin/nv-uefi-unlocker |
| 简介 | UEFI pre-driver NVIDIA GPU unlocker ( SS+rebar+TPC etc.) for Windows Linux Hackintosh and all EFI-bootable system (Rust): SEC2 scrubber -> FWSEC/WPR2 -> signed Booter -> general-purpose arbitrary-PLM-attack falcgen-payload. Verified on most RTX 20 30 40 & GTX 16 Series. |
| 语言 | Rust |
| 总 Star | 5,303 |
| 今日新增 | 1,217 stars today |
| 标签 | UEFI、NVIDIA GPU、底层固件、Rust、硬件解锁 |

通过 UEFI 预驱动解锁 NVIDIA GPU 的显存条数与 Resizable BAR 等限制，覆盖多数 RTX 20/30/40 与 GTX 16 系列。今日 +1,217 首次上榜即排在增量第三，名次与增量脱钩显著。

### 14. yushui2022/Moltskin-Browser

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/yushui2022/Moltskin-Browser |
| 简介 | Open-source anti-detect fingerprint browser built on patched Chromium — isolated profiles, proxies & local runtime for AI agents (Claude, GPT/Codex, Antigravity & MCP). |
| 语言 | Python |
| 总 Star | 2,610 |
| 今日新增 | 600 stars today |
| 标签 | 反检测浏览器、Chromium、Agent 运行环境、MCP、Python |

基于修改版 Chromium 的开源反检测指纹浏览器，提供隔离配置、代理与面向 Claude/Codex/MCP 的本地运行环境。今日 +600 首次上榜，反映 Agent 浏览器执行与身份隔离需求上升。

### 15. NousResearch/hermes-agent

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/NousResearch/hermes-agent |
| 简介 | The agent that grows with you |
| 语言 | Python |
| 总 Star | 277,960 |
| 今日新增 | 779 stars today |
| 标签 | Agent、自主智能体、Python、长期记忆、开源框架 |

主打随使用持续成长的自适应 Agent 框架，总 Star 已接近 28 万。今日 +779 较 12-29 的 +365 翻倍，名次却由第 11 降至第 15。

### 16. togg53192-cmd/jailbreaks

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/togg53192-cmd/jailbreaks |
| 简介 | LIST OF ALL MY JAILBREAKS |
| 语言 | Unknown |
| 总 Star | 32,490 |
| 今日新增 | 1,158 stars today |
| 标签 | 安全研究、越狱记录、提示攻防、未标注语言、回归项目 |

作者汇总的越狱条目清单，仓库未标注主要语言，内容以清单形式维护。今日 +1,158 回归榜单且排在全榜末尾，与第 13 名 +1,217 接近，尾部增量并不薄弱。

## 观察

1. **编辑器原生插件成为新的 Agent 扩展入口**：cursor/plugins 空降即夺增量王，与以 Markdown/Shell 技能文件为主的技能包形成并行路线；今日榜单同时出现 4 席技能/方法论仓库，说明「技能包」与「插件规范」两条分发路径正在同步扩张。
2. **技能包垂类继续下沉**：继设计规范、合规审查之后，本期新增营销与增长工程（marketingskills），并与设计审查（impeccable）、工程实践（mattpocock/skills）、开发方法论（superpowers）形成职能全覆盖，头部仓库总 Star 已达 34–36 万量级。
3. **安全与底层硬件同时抬头、但红队热度自峰值回落**：Decepticon +2,028 仍居增量第二，较 12-29 的 +2,514 缩量；新进的 nv-uefi-unlocker（+1,217）与 Moltskin-Browser（+600）分别指向固件层解锁与 Agent 浏览器隔离运行环境，安全/攻防相关席位由纯红队 Agent 向更宽的底层与执行面扩散。
4. **排序与增量脱钩加剧、头部集中度回落**：前四名占比由 62.1% 降至 40.4%，增量第三的 nv-uefi-unlocker 排第 13（落差 10 位），末位 jailbreaks +1,158 反超多个中上游项目，说明 GitHub Trending 名次并非单纯由当日 star 增量决定，需结合增量与名次两列解读。
5. **数据口径提示**：thisnick/agent-wechat 简介已标注 Paused、togg53192-cmd/jailbreaks 语言为 Unknown，均按抓取原文如实保留，未做推测性补全。
