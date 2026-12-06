---
title: GitHub 每日趋势榜 2026-12-05
description: 2026-12-05 GitHub Trending 榜首为 Infisical/infisical，当日共收录 14 个项目。
date: '2026-12-05'
rankingKey: '2026-12-05'
slug: github-daily-2026-12-05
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

本期共 **14 个项目**（已回查 GitHub Trending 页面 `Box-row` 计数同为 14，与脚本抓取数一致，无解析遗漏）。语言分布为 TypeScript 5、Python 4、C++ 3、Shell 1、未标注 1。日增合计约 **6,931 星**，较上期 2,244 星回升约 209%，但仍低于 12-03 及之前的 9,000+ 量级。

榜单从上期的 10 席扩张到 14 席，上期 10 席中留存 6 席（`Infisical/infisical` 第 7 → 第 1、`mattpocock/skills` 第 1 → 第 4、`bitcoin/bitcoin` 第 2 → 第 5、`cursor/plugins` 第 8 持平、`thesysdev/openui` 第 3 → 第 9、`ChromeDevTools/chrome-devtools-mcp` 第 9 → 第 12），另新增 8 个面孔。整体叙事明显向**本地大模型推理**集中：omlx、unsloth、Strata、llama.cpp 四席覆盖了 Apple Silicon、一键安装、训练 UI 与底层推理引擎；另一条线是「智能体能力标准化」，包括 Agent Skills、Cursor 插件规范、Figma MCP 指南、Chrome DevTools MCP 与生成式 UI 标准。

---

## 重点项目

### 1. Infisical/infisical

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/Infisical/infisical |
| 简介 | Infisical is the open-source platform for securing secrets, certificates, access, and AI Agents. |
| 语言 | TypeScript |
| 总 Star | 32,026 |
| 今日新增 | 499 stars today |
| 标签 | 密钥管理、安全、证书、AI Agent、TypeScript |

开源密钥与证书管理平台，近期把权限与 AI Agent 凭据也纳入统一纳管。日增 499 星，从上期第 7 名跃居榜首，「Agent 凭据安全」是主要新增叙事。

### 2. jundot/omlx

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/jundot/omlx |
| 简介 | LLM inference server with continuous batching & SSD caching for Apple Silicon — managed from the macOS menu bar |
| 语言 | Python |
| 总 Star | 24,514 |
| 今日新增 | 81 stars today |
| 标签 | LLM 推理、Apple Silicon、连续批处理、Python、本地部署 |

面向 Apple Silicon 的本地 LLM 推理服务，支持连续批处理与 SSD 缓存，并从 macOS 菜单栏管理。日增仅 81 星却排第 2，属本地推理细分方向的高位留存。

### 3. unslothai/unsloth

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/unslothai/unsloth |
| 简介 | Local UI to run and train LLMs and diffusion models. Supports GGUF, MLX, Qwen4, DeepSeek-V4.1, MiniMax-H3, Gemma 4, FLUX and more. |
| 语言 | Python |
| 总 Star | 81,263 |
| 今日新增 | 181 stars today |
| 标签 | LLM 训练、本地推理、GGUF、Python、扩散模型 |

用本地 UI 运行与训练大模型及扩散模型，支持 GGUF、MLX 与 Qwen4、DeepSeek-V4.1 等新模型。日增 181 星，紧跟新模型适配是其主要关注点。

### 4. mattpocock/skills

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/mattpocock/skills |
| 简介 | Skills for Real Engineers. Straight from my .agents directory. |
| 语言 | Shell |
| 总 Star | 340,580 |
| 今日新增 | 1,125 stars today |
| 标签 | Agent Skills、工程实践、Shell、开发者工具、开源 |

把作者 .agents 目录里的工程技能直接开源，主打「给真正工程师用的技能包」。日增 1,125 星为全榜第一，较上期 743 星继续加速，总星已达 34 万。

### 5. bitcoin/bitcoin

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/bitcoin/bitcoin |
| 简介 | Bitcoin Core integration/staging tree |
| 语言 | C++ |
| 总 Star | 91,332 |
| 今日新增 | 307 stars today |
| 标签 | 比特币、区块链、C++、基础设施、开源 |

Bitcoin Core 官方集成与暂存分支树，比特币网络最核心的参考实现。日增 307 星，较上期仅 47 星明显回升，名次稳定在第 5。

### 6. Niko1221/Strata

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/Niko1221/Strata |
| 简介 | Big AI models on any consumer hardware: one-click install for Windows / Linux / Mac. Strata inference engine supports all Intel, AMD, Nvidia and Apple hardware. |
| 语言 | C++ |
| 总 Star | 52,102 |
| 今日新增 | 804 stars today |
| 标签 | LLM 推理、消费级硬件、本地部署、C++、一键安装 |

主打在任意消费级硬件上一键运行大模型的推理引擎，覆盖 Intel、AMD、Nvidia 与 Apple 平台。日增 804 星为全榜第二，是本期「大模型搬进个人电脑」主线的代表席位。

### 7. ggml-org/llama.cpp

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/ggml-org/llama.cpp |
| 简介 | LLM inference in C/C++ |
| 语言 | C++ |
| 总 Star | 137,674 |
| 今日新增 | 173 stars today |
| 标签 | LLM 推理、C/C++、本地部署、基础设施、开源 |

用 C/C++ 实现的 LLM 推理引擎，是本地推理生态的长期基础设施。日增 173 星稳定在榜，与 omlx、Strata、unsloth 同属本期本地推理阵营。

### 8. cursor/plugins

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/cursor/plugins |
| 简介 | Cursor plugin specification and official plugins |
| 语言 | TypeScript |
| 总 Star | 21,930 |
| 今日新增 | 274 stars today |
| 标签 | Cursor、插件规范、开发工具、TypeScript、IDE |

Cursor 编辑器的插件规范与官方插件仓库。日增 274 星、名次与上期持平（第 8），是连续两期留存的官方生态席位。

### 9. thesysdev/openui

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/thesysdev/openui |
| 简介 | The Open Standard for Generative UI |
| 语言 | TypeScript |
| 总 Star | 18,327 |
| 今日新增 | 964 stars today |
| 标签 | Generative UI、前端、TypeScript、开放标准、AI |

主张为生成式界面建立开放标准，让模型输出的 UI 组件跨应用复用。日增 964 星为全榜第三，较上期 222 星显著放大，标准化关注度在上升。

### 10. Alishahryar1/free-claude-code

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/Alishahryar1/free-claude-code |
| 简介 | Use Claude Code, Codex, Antigravity, VSCode, Pi, and OpenCode (and 6 other harnesses) for free (1.3B+ free tokens) from your terminal, app, IDE, or phone, and now from the browser with native browser sessions (multi-harness + multi-model) like OpenClaw (voice supported + ToS friendly) |
| 语言 | Python |
| 总 Star | 77,367 |
| 今日新增 | 397 stars today |
| 标签 | 编码智能体、多模型、免费额度、Python、开发者工具 |

聚合 Claude Code、Codex 等十余套编码智能体入口的免费调用方案，宣称提供 13 亿以上免费 token，并新增浏览器会话支持。日增 397 星，多 harness 与多模型切换是其主要卖点。

### 11. figma/mcp-server-guide

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/figma/mcp-server-guide |
| 简介 | A guide on how to use the Figma MCP server |
| 语言 | Python |
| 总 Star | 2,417 |
| 今日新增 | 14 stars today |
| 标签 | Figma、MCP、设计工具、Python、官方指南 |

Figma 官方的 MCP Server 使用指南。日增仅 14 星为全榜最低，靠「设计工具接入智能体」这一主题与官方身份留在榜上。

### 12. ChromeDevTools/chrome-devtools-mcp

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/ChromeDevTools/chrome-devtools-mcp |
| 简介 | Chrome DevTools for coding agents |
| 语言 | TypeScript |
| 总 Star | 61,031 |
| 今日新增 | 345 stars today |
| 标签 | MCP、Chrome DevTools、AI Agent、调试工具、TypeScript |

Chrome DevTools 官方团队维护的 MCP 服务，把浏览器调试能力暴露给编码智能体。日增 345 星较上期 156 星翻倍，名次则从第 9 退至第 12。

### 13. VoltAgent/awesome-design-md

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/VoltAgent/awesome-design-md |
| 简介 | A collection of DESIGN.md files analysis by popular brand design systems. Drop one into your project and let coding agents generate a matching UI. |
| 语言 | Unknown |
| 总 Star | 134,928 |
| 今日新增 | 1,600 stars today |
| 标签 | DESIGN.md、设计系统、编码智能体、UI 生成、开源清单 |

汇总流行品牌设计系统的 DESIGN.md 分析，放进项目即可让编码智能体生成风格一致的 UI。日增 1,600 星为全榜第一却只排第 13，是本期最显著的「增量与名次脱钩」。

### 14. ArnasDon/wacrm

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/ArnasDon/wacrm |
| 简介 | Self-hostable CRM template for WhatsApp — shared inbox, contacts, sales pipelines, broadcasts, and no-code automations. Fork it, brand it, host it. |
| 语言 | TypeScript |
| 总 Star | 3,293 |
| 今日新增 | 167 stars today |
| 标签 | CRM、WhatsApp、自托管、TypeScript、无代码自动化 |

可自托管的 WhatsApp CRM 模板，含共享收件箱、联系人、销售管道、群发与无代码自动化。日增 167 星，是本期唯一的垂直业务应用席位。

## 观察

- **本地推理四席成最大主题**：omlx（Apple Silicon + SSD 缓存）、Strata（消费级硬件一键安装）、unsloth（训练/推理 UI）、llama.cpp（C/C++ 底层引擎）同榜，覆盖从底层到桌面的完整链条；上期这一主题几乎缺席。
- **日增回升但结构分散**：合计 6,931 星（上期 2,244，+209%），增量头名是第 13 名的 `awesome-design-md`（+1,600），第二是第 4 名的 `mattpocock/skills`（+1,125）；名次与增量明显脱钩，`omlx` 以 81 星排第 2、`figma/mcp-server-guide` 以 14 星排第 11。
- **留存 6/10，稳定性回升**：上期 10 席留下 6 席，其中 `Infisical/infisical` 从第 7 冲到第 1、`mattpocock/skills` 从第 1 退到第 4；掉榜的 4 席为 openworker、ciencia-da-computacao、Droidspaces-OSS、TradingAgents。
- **官方生态仍占四席**：Cursor、Chrome DevTools、Figma、Infisical 都是组织仓库，「把能力以标准接口交给智能体」这条线从 MCP、插件规范延伸到设计系统与凭据管理。
- **时效说明**：GitHub Trending daily 为滑动 24 小时窗口，本期于北京时间 12-06 抓取，按数据归属日标注为 2026-12-05；各项目「今日新增」为抓取时页面的当日增量，不等于自然日精确计数。
