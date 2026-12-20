---
title: GitHub 每日趋势榜 2026-12-20
description: 2026-12-20 GitHub Trending 榜首为 google/GNM，当日共收录 14 个项目。
date: '2026-12-20'
rankingKey: '2026-12-20'
slug: github-daily-2026-12-20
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

今日 14 席，较昨日 13 席微增 1 席，但迎来近期最剧烈的一次换血：仅 cinetic 与 anarlog 两席留存，ag-ui、Claude-Red、VoiceStudio 三席回归，其余 9 席均为新面孔。日增合计 **+6,998**，较昨日 +7,003 基本持平。语言分布 Python 5、TypeScript 4、Rust 2，JavaScript/C/Assembly 各 1。主题集中在三条线：**Agent 自改进与技能化**（harness2、jcode、knolo-core、agentic-awesome-skills、Claude-Red、ag-ui、cinetic 合计 7 席）、**安全与底层研究**（Claude-Red、OpenHack、PS5 内核 R/W）、**本地自托管与隐私工具**（anarlog、immich、VoiceStudio、ds4）。Google 一日投放 GNM（参数化人体模型）与 harness2（递归 Agent 优化）两席，前者空降榜首 +1,241，后者 +357；cinetic 从上期第 2 降到第 3，但日增从 +768 放大到 +1,368，成为增量王，也是唯一「榜首与增量王分离但都在前三」的组合。

## 跨期变化

上期（2026-12-19）13 席，本期 14 席。

- 环比：日增合计 6,998 星，较上期 7,003 星 +0%。
- 留存 2 席：Leonxlnx/cinetic、fastrepl/anarlog。
- 新上榜 7 个：google/GNM、HiveForensics-AI/knolo-core、1jehuang/jcode、sickn33/agentic-awesome-skills、google-research/harness2、openhackai/OpenHack、ZigZagBoi1/V14.00-v14.23-Research。
- 回归 5 个：ag-ui-protocol/ag-ui、antirez/ds4、SnailSploit/Claude-Red、immich-app/immich、debpalash/VoiceStudio。
- 出榜 11 席：mattpocock/skills、openai/plugins、php/php-src、google-gemini/gemini-skills、commaai/openpilot、shanraisshan/claude-code-best-practice、obra/superpowers、unitycatalog/unitycatalog、aquasecurity/trivy、vllm-project/vllm-ascend、NVIDIA/physicsnemo。
- 换血率 86%（新进含回归占本期比例，上期 13 席出榜 11 席）。

## 重点项目

### 1. google/GNM

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/google/GNM |
| 简介 | An open ecosystem of parametric human models and perception stacks, starting with GNM Head. |
| 语言 | Python |
| 总 Star | 3,698 |
| 今日新增 | 1,241 stars today |
| 标签 | Google、Python、参数化人体模型、感知栈、开源生态 |

Google 开源的参数化人体模型与感知栈生态，从 GNM Head 起步，为数字人与视觉感知提供可组合的基础层。本期空降榜首且日增 +1,241，是大厂研究项目罕见的一日爆发。

### 2. HiveForensics-AI/knolo-core

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/HiveForensics-AI/knolo-core |
| 简介 | The open framework AI agents use to share knowledge with one another. Pack knowledge into a portable, verifiable Knowledge Image, pin it by digest, mount it locally over MCP, and prove what was used. Local-first, deterministic, no vector DB required. |
| 语言 | JavaScript |
| 总 Star | 641 |
| 今日新增 | 326 stars today |
| 标签 | Agent、知识共享、MCP、本地优先、JavaScript |

让多个 AI Agent 通过可移植、可按摘要校验的 Knowledge Image 共享知识，并用 MCP 本地挂载、无需向量数据库。日增 +326，反映 Agent 之间的知识交换与可审计性正成为独立赛道。

### 3. Leonxlnx/cinetic

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/Leonxlnx/cinetic |
| 简介 | Cinematic launch films and motion design from code, directed by your coding agent. |
| 语言 | TypeScript |
| 总 Star | 6,242 |
| 今日新增 | 1,368 stars today |
| 标签 | TypeScript、AI 视频、动效设计、创意工具、Agent |

用代码生成电影感发布短片与动态设计，由编码 Agent 担任「导演」。从上期第 2 升至第 3，日增从 +768 放大到 +1,368，成为全榜增量王，创意生成方向持续升温。

### 4. ag-ui-protocol/ag-ui

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/ag-ui-protocol/ag-ui |
| 简介 | AG-UI: the Agent-User Interaction Protocol. Bring Agents into Frontend Applications. |
| 语言 | TypeScript |
| 总 Star | 23,187 |
| 今日新增 | 94 stars today |
| 标签 | Agent、前端协议、TypeScript、交互协议、开源 |

Agent-User Interaction Protocol，把 Agent 接入前端应用的标准交互协议。时隔一个月回归榜单，+94 增量稀薄，属协议层存量项目的周期回流。

### 5. 1jehuang/jcode

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/1jehuang/jcode |
| 简介 | High performance coding agent harness written in Rust, built for heavy multi-agent dev workflows |
| 语言 | Rust |
| 总 Star | 22,901 |
| 今日新增 | 180 stars today |
| 标签 | Rust、编码 Agent、多 Agent、高性能、开发工具 |

Rust 编写的高性能编码 Agent 运行框架，面向重度多 Agent 开发工作流。新面孔即进前五，+180 显示 Agent harness 层仍是关注焦点。

### 6. antirez/ds4

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/antirez/ds4 |
| 简介 | DeepSeek 4 Flash and PRO local inference engine for Metal, CUDA and ROCm |
| 语言 | C |
| 总 Star | 24,972 |
| 今日新增 | 202 stars today |
| 标签 | C、DeepSeek、本地推理、Metal/CUDA/ROCm、推理引擎 |

Redis 作者 antirez 的 DeepSeek 4 Flash/PRO 本地推理引擎，覆盖 Metal、CUDA 与 ROCm。新上榜 +202，个人开发者切入本地推理赛道仍具号召力。

### 7. sickn33/agentic-awesome-skills

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/sickn33/agentic-awesome-skills |
| 简介 | 3,823+ reusable AI agent skills for Claude Code, Codex, Cursor and Gemini CLI. AAS Core adds local catalog discovery, agent-owned selection and plan preview. CLI, MCP and plugins. |
| 语言 | Python |
| 总 Star | 52,522 |
| 今日新增 | 613 stars today |
| 标签 | Agent Skills、Python、技能库、Claude Code、MCP |

收录 3,823+ 可复用 Agent 技能的目录，覆盖 Claude Code、Codex、Cursor 与 Gemini CLI，并提供本地发现、Agent 自选与计划预览。日增 +613 居增量第三，技能包生态继续横向铺开。

### 8. google-research/harness2

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/google-research/harness2 |
| 简介 | Unknown |
| 语言 | Python |
| 总 Star | 30,636 |
| 今日新增 | 357 stars today |
| 标签 | Google Research、Agent、递归优化、Python、研究框架 |

Google Research 的「递归 Agent harnessing」框架，通过 Propose–Probe–Compose 在模型权重不变的前提下优化提示、工具、记忆与技能等八个组件，并在 JobBench、LAB、WorkBuddy-Bench 上验证（仓库简介为空，依据其 README）。+357 上榜，Agent 自改进成为新热点。

### 9. SnailSploit/Claude-Red

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/SnailSploit/Claude-Red |
| 简介 | claude-red is a curated library of offensive security skills designed for the Claude skills system. Each skill is a structured SKILL.md file that primes Claude with expert-level methodology for a specific attack surface — from SQLi to shellcode, EDR evasion to exploit development. |
| 语言 | Python |
| 总 Star | 12,779 |
| 今日新增 | 191 stars today |
| 标签 | 安全、Agent Skills、渗透测试、Python、攻击面 |

面向 Claude 技能系统的进攻性安全技能库，把 SQLi、shellcode、EDR 绕过与漏洞利用等方法论写成结构化 SKILL.md。回归榜单 +191，安全能力技能化的路线延续。

### 10. fastrepl/anarlog

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/fastrepl/anarlog |
| 简介 | Open-source, local-first AI notepad for private meetings. Bot-free, local SQLite, BYOK & native Rust/GPUI alternative to Granola. |
| 语言 | Rust |
| 总 Star | 11,421 |
| 今日新增 | 532 stars today |
| 标签 | Rust、本地优先、AI 笔记、隐私、GPUI |

开源、本地优先的 AI 会议笔记，无机器人、本地 SQLite、自带密钥，是 Granola 的 Rust/GPUI 替代。上期 +16 垫底，本期放量至 +532 并守在第 10，隐私型笔记工具热度回升。

### 11. immich-app/immich

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/immich-app/immich |
| 简介 | High performance self-hosted photo and video management solution. |
| 语言 | TypeScript |
| 总 Star | 122,690 |
| 今日新增 | 684 stars today |
| 标签 | TypeScript、自托管、照片管理、视频管理、开源 |

高性能自托管照片与视频管理方案，长期是自托管阵营的旗舰项目。新面孔上榜 +684，为全榜增量第二，老牌基建回流明显。

### 12. openhackai/OpenHack

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/openhackai/OpenHack |
| 简介 | The #1 Open Source Pentest Harness |
| 语言 | TypeScript |
| 总 Star | 2,497 |
| 今日新增 | 512 stars today |
| 标签 | 安全、渗透测试、TypeScript、开源框架、红队 |

自称「第一开源渗透测试 harness」的框架，本期 +512 新上榜。与 Claude-Red、PS5 内核研究同榜，安全议题在 Agent 化之外也保持高位。

### 13. ZigZagBoi1/V14.00-v14.23-Research

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/ZigZagBoi1/V14.00-v14.23-Research |
| 简介 | Open-source PS5 14.00 Kernal R/W V14.00-14.23 jailbreak research. Kernel R/W Is Complete. Clone it and build your own. |
| 语言 | Assembly |
| 总 Star | 863 |
| 今日新增 | 42 stars today |
| 标签 | 安全、PS5、内核漏洞、Assembly、研究 |

针对 PS5 14.00–14.23 的内核读写与越狱研究仓库，作者称内核 R/W 已完成。+42 增量极薄却排第 13，名次与增量脱钩，属话题驱动型上榜。

### 14. debpalash/VoiceStudio

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/debpalash/VoiceStudio |
| 简介 | VoiceStudio is the open-source, fully-local ElevenLabs alternative — voice cloning, voice design, video dubbing, dictation, transcription & audiobook creation in 646 languages. |
| 语言 | Python |
| 总 Star | 130,912 |
| 今日新增 | 656 stars today |
| 标签 | Python、语音克隆、本地优先、视频配音、开源 |

自称完全本地的 ElevenLabs 替代，覆盖语音克隆、声音设计、视频配音、听写、转写与 646 种语言的有声书创作。时隔约两个月回归，+656 为全榜第三增量，本地语音生成需求旺盛。

## 观察

- **换血率创近期高位**：14 席中 9 席新面孔、3 席回归，仅 cinetic、anarlog 连续两日在榜；昨日榜单的 mattpocock/skills、openai/plugins、php-src、gemini-skills、openpilot、claude-code-best-practice、superpowers、unitycatalog、trivy、vllm-ascend、physicsnemo 全部退榜，技能包头部一日集体退潮。
- **Agent 自改进成为新叙事**：harness2 把「优化 Agent 外围系统」做成可递归的框架，knolo-core 解决 Agent 间知识交换与可验证性，jcode/ag-ui 分别从运行层与交互层切入——赛道从「技能数量」转向「harness 工程化」。
- **安全三形态同榜**：Claude-Red（技能化攻击方法论）、OpenHack（渗透测试 harness）、PS5 内核 R/W（主机底层研究），与昨日 trivy 独苗形成对照，议题热度从防守扫描转向进攻与研究。
- **本地化工具回潮**：immich（+684）、VoiceStudio（+656）、anarlog（+532）三席合计 +1,872，占全天增量约 27%，自托管、隐私、本地推理（ds4）构成稳定需求侧。
- **名次与增量仍局部脱钩**：ag-ui 仅 +94 排第 4、PS5 研究 +42 排第 13；反向看 cinetic +1,368 只排第 3，immich +684 排第 11，Trending 排名并非按日增排序。
