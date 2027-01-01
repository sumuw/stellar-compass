---
title: GitHub 每日趋势榜 2027-01-01
description: 2027-01-01 GitHub Trending 榜首为 physicsdolphin/nv-uefi-unlocker，当日共收录 15 个项目。
date: '2027-01-01'
rankingKey: '2027-01-01'
slug: github-daily-2027-01-01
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

元旦当天榜单席位回升、增量继续收缩：共 15 个项目（12-31 为 11 个），日增合计 **+6,864**（12-31 为 +7,974，缩量 13.9%）。语言分布为 Python 5、Rust 3、Go 3、TypeScript 2，Shell 与 JavaScript 各 1。头部集中但仍温和：前三合计 3,532 星、占全榜 **51.5%**；榜首 physicsdolphin/nv-uefi-unlocker +1,568 **同时是增量王**，结束近期多日「榜首与增量脱钩」，第二、三名 mattpocock/skills +1,052 与 firecrawl/firecrawl +912 亦与名次一致。相对 12-31 留存 7 席、新进 5 席（motty、osv-scanner、ladybird、speech-to-speech、react-bits）、回归 3 席（llmfit、unsloth、SkillEvaluator）、出榜 4 席，换血率 53.3%。主题为「硬件/安全工具冲高 + Agent 技能与本地模型回补」：安全、情报与固件相关 5 席（nv-uefi-unlocker、shannon、maigret、osv-scanner、SkillEvaluator）合计 +3,017 占 43.9%；大厂/机构背景 3 席（google/osv-scanner、huggingface/speech-to-speech、NVIDIA/SkillEvaluator）。

## 跨期变化

上期（2026-12-31）11 席，本期 15 席。

- 环比：日增合计 6,864 星，较上期 7,974 星 -14%。
- 留存 7 席：physicsdolphin/nv-uefi-unlocker、mattpocock/skills、firecrawl/firecrawl、OpenBMB/MiniCPM-o、KeygraphHQ/shannon、soxoj/maigret、hatchet-dev/hatchet。
- 新上榜 4 个：t8y2/motty、google/osv-scanner、huggingface/speech-to-speech、DavidHDev/react-bits。
- 回归 4 个：AlexsJones/llmfit、LadybirdBrowser/ladybird、unslothai/unsloth、NVIDIA/SkillEvaluator。
- 出榜 4 席：0x0funky/agent-sprite-forge、opendatalab/MinerU、shinyobjectz/raea、bytedance/deer-flow。
- 换血率 53%（新进含回归占本期比例，上期 11 席出榜 4 席）。

## 重点项目

### 1. physicsdolphin/nv-uefi-unlocker

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/physicsdolphin/nv-uefi-unlocker |
| 简介 | UEFI pre-driver NVIDIA GPU unlocker ( SS+rebar+GPC/TPC etc.) for Windows Linux Hackintosh and all EFI-bootable system (Rust): SEC2 scrubber -> FWSEC/WPR2 -> signed Booter -> general-purpose arbitrary-PLM-attack falcgen-payload. Verified on most RTX 20 30 40 & GTX 16 Series. |
| 语言 | Rust |
| 总 Star | 8,784 |
| 今日新增 | 1,568 stars today |
| 标签 | Rust、UEFI、NVIDIA GPU、固件安全、硬件解锁 |

通过 UEFI 预驱动解锁 NVIDIA GPU 的 SS/ReBAR/GPC/TPC 等限制，覆盖 Windows、Linux 与 Hackintosh；今日 +1,568 登顶并同时成为增量王，结束近期「榜首与增量脱钩」。

### 2. mattpocock/skills

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/mattpocock/skills |
| 简介 | Skills for Real Engineers. Straight from my .agents directory. |
| 语言 | Shell |
| 总 Star | 364,265 |
| 今日新增 | 1,052 stars today |
| 标签 | Agent Skills、Shell、工程实践、开发工具、开源合集 |

作者公开 .agents 目录中的实战技能集，今日 +1,052 稳居第 2 且为增量第二；36 万总星显示工程技能包仍是高频收藏对象。

### 3. firecrawl/firecrawl

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/firecrawl/firecrawl |
| 简介 | Firecrawl is the knowledge infrastructure to make your agents smarter. It connects your agents to the web, and to Alexandria, our library of everything else. |
| 语言 | TypeScript |
| 总 Star | 227,919 |
| 今日新增 | 912 stars today |
| 标签 | Web 抓取、Agent 基础设施、TypeScript、知识库、LLM 数据 |

为 Agent 提供网页抓取与知识基础设施，并接入自有资料库 Alexandria；今日 +912 排第 3，较 12-31 的 +1,192 略回落但仍处头部。

### 4. t8y2/motty

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/t8y2/motty |
| 简介 | SSH, SFTP, port forwarding, VNC/RDP, AI assistant and MCP in one native window — Go desktop app on Viva, no webview. Also runs in a browser via Docker. |
| 语言 | Go |
| 总 Star | 6,665 |
| 今日新增 | 160 stars today |
| 标签 | 远程连接、Go、SSH、MCP、桌面应用 |

将 SSH、SFTP、端口转发、VNC/RDP 与 AI 助手/MCP 集成到单一原生 Go 窗口（无 webview），今日新进第 4；远程连接与 Agent 入口合流是新看点。

### 5. AlexsJones/llmfit

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/AlexsJones/llmfit |
| 简介 | Hundreds of models & providers. One command to find what runs on your hardware. |
| 语言 | Rust |
| 总 Star | 42,314 |
| 今日新增 | 37 stars today |
| 标签 | Rust、本地大模型、硬件适配、模型选型、命令行工具 |

一条命令在数百个模型与供应商中筛选适配本机硬件可运行的方案，本期回归第 5 但日增仅 37 星，属长尾曝光席位。

### 6. OpenBMB/MiniCPM-o

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/OpenBMB/MiniCPM-o |
| 简介 | See, listen, and speak while thinking and acting. |
| 语言 | Python |
| 总 Star | 28,242 |
| 今日新增 | 365 stars today |
| 标签 | 多模态大模型、Python、语音交互、端侧模型、开源模型 |

强调「边看、边听、边说，边思考与行动」的 omni 多模态模型，今日 +365 升至第 6，较 12-31 的 +208 明显放量。

### 7. KeygraphHQ/shannon

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/KeygraphHQ/shannon |
| 简介 | Shannon is an AI pentester for web applications and APIs. It analyzes your source code, identifies attack vectors, and executes real exploits to prove vulnerabilities before they reach production. |
| 语言 | TypeScript |
| 总 Star | 56,251 |
| 今日新增 | 450 stars today |
| 标签 | AI 安全、渗透测试、TypeScript、漏洞验证、Agent |

面向 Web 应用与 API 的 AI 渗透测试 Agent，能读源码、定位攻击面并执行真实利用；今日 +450 排第 7，较 12-31 的 +178 明显回升。

### 8. soxoj/maigret

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/soxoj/maigret |
| 简介 | 🕵️‍♂️ Collect a dossier on a person by username from 30K websites |
| 语言 | Python |
| 总 Star | 43,416 |
| 今日新增 | 683 stars today |
| 标签 | OSINT、Python、身份关联、安全研究、开源情报 |

按用户名跨约 3 万个站点聚合公开档案的开源情报工具，今日 +683 升至第 8 并列全榜增量第四，安全/情报线持续走强。

### 9. google/osv-scanner

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/google/osv-scanner |
| 简介 | Vulnerability scanner written in Go which uses the data provided by https://osv.dev |
| 语言 | Go |
| 总 Star | 12,440 |
| 今日新增 | 160 stars today |
| 标签 | 漏洞扫描、Go、供应链安全、OSV、安全工具 |

Google 开源的 Go 漏洞扫描器，基于 osv.dev 数据检查依赖风险；今日新进第 9，大厂安全基建重新进入榜单。

### 10. LadybirdBrowser/ladybird

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/LadybirdBrowser/ladybird |
| 简介 | Truly independent web browser |
| 语言 | Rust |
| 总 Star | 73,453 |
| 今日新增 | 168 stars today |
| 标签 | 浏览器、Rust、独立实现、Web 引擎、基础设施 |

完全独立实现的 Web 浏览器，今日新进第 10、日增 168 星；浏览器底层基建在年初持续获得关注。

### 11. unslothai/unsloth

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/unslothai/unsloth |
| 简介 | Run and train LLMs and diffusion models locally. Supports GGUF, MLX, Qwen4, DeepSeek-V4.1, Gemma 4, FLUX and more. |
| 语言 | Python |
| 总 Star | 86,412 |
| 今日新增 | 244 stars today |
| 标签 | 本地训练、Python、LLM 微调、扩散模型、GGUF |

支持本地运行与训练 LLM 及扩散模型，覆盖 GGUF/MLX/Qwen4/DeepSeek-V4.1/Gemma 4/FLUX；本期回归第 11，日增 244 星。

### 12. huggingface/speech-to-speech

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/huggingface/speech-to-speech |
| 简介 | Build voice agents with open-source models |
| 语言 | Python |
| 总 Star | 14,516 |
| 今日新增 | 225 stars today |
| 标签 | 语音 Agent、Python、开源模型、语音交互、Hugging Face |

Hugging Face 提供的开源语音 Agent 构建框架，今日新进第 12、日增 225 星，语音交互链路与 omni 模型热度呼应。

### 13. hatchet-dev/hatchet

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/hatchet-dev/hatchet |
| 简介 | 🪓 An orchestration engine for background tasks, AI agents, and durable workflows |
| 语言 | Go |
| 总 Star | 8,965 |
| 今日新增 | 313 stars today |
| 标签 | 工作流编排、Go、后台任务、Agent 基础设施、持久化执行 |

面向后台任务、AI Agent 与持久化工作流的编排引擎，留存第 13，日增从 12-31 的 22 星回升至 313 星。

### 14. NVIDIA/SkillEvaluator

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/NVIDIA/SkillEvaluator |
| 简介 | Multi-tier framework for evaluating AI agent skills and plugins with quality gates, security scanning, harness compatibility checks, semantic overlap detection, synthetic evaluation dataset generation, and live agent evaluation that measures how skills affect agent behavior. Ships reusable CI templates that bring every check to any repository. |
| 语言 | Python |
| 总 Star | 5,517 |
| 今日新增 | 153 stars today |
| 标签 | Agent 技能评估、Python、质量门禁、安全扫描、CI 模板 |

NVIDIA 开源的多层 Agent 技能与插件评测框架，覆盖质量门禁、安全扫描、语义重叠检测与真实 Agent 行为评估；本期回归第 14。

### 15. DavidHDev/react-bits

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/DavidHDev/react-bits |
| 简介 | The largest open-source library of animated, interactive, and customizable React & Next.js components for building standout web products and experiences. Built for humans and AI agents. |
| 语言 | JavaScript |
| 总 Star | 56,273 |
| 今日新增 | 374 stars today |
| 标签 | React、Next.js、组件库、前端、动效 |

面向 React/Next.js 的大型动效与交互组件库，明确「为人类和 AI Agent 构建」，今日新进第 15，日增 374 星为尾部最高。

## 观察

1. **双端合一、头部与增量同步**：nv-uefi-unlocker（+1,568）、mattpocock/skills（+1,052）、firecrawl（+912）包揽前三席位与前三增量，结束 12-30/12-31 连续出现的「增量王名次大幅落后榜首」现象；但榜首较 12-31 的 +1,777 回落 11.8%，全榜增量也再降 13.9%，属席位扩充下的总量降温。
2. **安全/固件/情报线成为最强主线**：nv-uefi-unlocker、shannon（+450）、maigret（+683）、google/osv-scanner（+160）、NVIDIA/SkillEvaluator（+153）五席合计 +3,017，占全榜 43.9%；其中从底层 GPU 固件解锁到 AI 渗透、OSINT、依赖漏洞扫描与安全门禁，覆盖完整攻防链条，相关补丁与工具使用需注意固件风险及合法性边界。
3. **Agent 技能与本地模型回补**：mattpocock/skills 留存高位，NVIDIA/SkillEvaluator 带回技能评测与 CI 门禁；本地/端侧一侧 unsloth、llmfit 回归，MiniCPM-o 与 huggingface/speech-to-speech 同榜，形成「技能规范 → 评测 → 本地推理/语音交互」的回补，但 llmfit +37、SkillEvaluator +153 显示热度仍集中在头部而非全面扩散。
4. **换血率过半、基础设施老将回归**：新进 5、回归 3、出榜 4（agent-sprite-forge、MinerU、raea、deer-flow），换血率 53.3%；Ladybird 浏览器、t8y2/motty 原生远程桌面与 react-bits 前端组件库同日上榜，年末的「垂类技能包单一主线」正向底层基建与桌面入口分散。
