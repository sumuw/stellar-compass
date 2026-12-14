---
title: GitHub 每日趋势榜 2026-12-14
description: 2026-12-14 GitHub Trending 榜首为 heygen-com/hyperframes，当日共收录 13 个项目。
date: '2026-12-14'
rankingKey: '2026-12-14'
slug: github-daily-2026-12-14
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

本期共 **13 条**（较 12-13 的 12 席微增 1 席）。全天新增 star 合计约 **+10,815**，较上期 +6,605 放量约 **64%**，结束近期缩量趋势。语言分布：TypeScript 3、Python 3、Rust 2、JavaScript / Go / C++ / C / Jupyter Notebook 各 1。

主题从「安全技能包横向下沉」转向「**Agent 工程链 + 老牌基建回归**」：本期新面孔 7 席中，hyperframes（代码驱动 AI 视频编辑）、openai/skills（Codex 技能目录）、free-claude-code、hermes-agent 构成 Agent 工具链，qBittorrent / scrcpy / openai-cookbook 三席则是与 AI 主线无关的经典基建回归。上期撑场的安全三席（security-audit-skill / shannon / blackbird）本期只剩 shannon 孤军，Kronos / ponytail / worldmonitor / PraisonAI 集体出榜。增量王 Hentai-Park **+3,388** 位列第 7（上期 +1,646 近乎翻倍），榜首 hyperframes +1,923 仅排第二增量，脱钩再现。

## 跨期变化

上期（2026-12-13）12 席，本期 13 席。

- 环比：日增合计 10,815 星，较上期 6,605 星 +64%。
- 留存 6 席：mksglu/context-mode、abhinavxd/libredesk、twobirdsfly/Hentai-Park、AlexsJones/llmfit、KeygraphHQ/shannon、NousResearch/hermes-agent。
- 新上榜 4 个：horizon-rust/horizon、qbittorrent/qBittorrent、openai/openai-cookbook、Genymobile/scrcpy。
- 回归 3 个：heygen-com/hyperframes、openai/skills、Alishahryar1/free-claude-code。
- 出榜 6 席：DietrichGebert/ponytail、cloudflare/security-audit-skill、koala73/worldmonitor、shiyu-coder/Kronos、MervinPraison/PraisonAI、antoniaci/blackbird。
- 换血率 54%（新进含回归占本期比例，上期 12 席出榜 6 席）。

## 重点项目

### 1. heygen-com/hyperframes

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/heygen-com/hyperframes |
| 简介 | Open-source AI video editor: edit your own footage, or create and remake any video with Claude Code, Codex or the free Studio app. Write HTML, render MP4. By HeyGen. |
| 语言 | TypeScript |
| 总 Star | 103,872 |
| 今日新增 | 1,923 stars today |
| 标签 | AI、视频编辑、TypeScript、开发工具、开源 |

HeyGen 开源的代码驱动 AI 视频编辑器：写 HTML 即可渲染 MP4，既支持剪辑自有素材，也能通过 Claude Code / Codex 或免费 Studio 应用创作与二创视频。今日以 +1,923 空降榜首，是「编程式剪辑 + AIGC 视频」融合的强信号。

### 2. mksglu/context-mode

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/mksglu/context-mode |
| 简介 | Free, local plugin that keeps tool output out of your coding agent's context window. Sandbox and SQLite FTS5 search, 99% fewer bytes in context. Works with Claude Code, Codex, Pi, OMP, OpenCode, Gemini CLI, Copilot CLI and 4 more agents. Zero telemetry. |
| 语言 | JavaScript |
| 总 Star | 40,215 |
| 今日新增 | 1,524 stars today |
| 标签 | Agent、上下文管理、JavaScript、开发工具、本地优先 |

把工具输出隔离在编码 Agent 上下文窗口之外的本地插件，靠沙箱 + SQLite FTS5 检索实现「上下文体积减少 99%」，兼容十余种主流 CLI Agent 且零遥测。今日 +1,524 蝉联榜单前列，反映上下文成本控制已成 Agent 工程核心痛点。

### 3. abhinavxd/libredesk

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/abhinavxd/libredesk |
| 简介 | Open-source, self-hosted customer support desk in a single binary. A lightweight alternative to Intercom, Zendesk, Chatwoot. |
| 语言 | Go |
| 总 Star | 4,875 |
| 今日新增 | 773 stars today |
| 标签 | 自托管、客服系统、Go、开源、SaaS替代 |

单文件二进制即可自托管的开源客服台，主打轻量与 Intercom / Zendesk / Chatwoot 替代。今日 +773 冲到第三，是「自托管 + 去 SaaS 化」工具持续升温的体现。

### 4. horizon-rust/horizon

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/horizon-rust/horizon |
| 简介 | Minecraft 26.3 rewritten in Rust. |
| 语言 | Rust |
| 总 Star | 12,762 |
| 今日新增 | 131 stars today |
| 标签 | Rust、游戏、Minecraft、重写、开源 |

用 Rust 重写的 Minecraft 26.3，属社区对经典游戏的高性能实现尝试。今日 +131 位列第四，排名靠前但增量偏低，热度更多来自话题性而非持续放量。

### 5. openai/skills

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/openai/skills |
| 简介 | Skills Catalog for Codex |
| 语言 | Python |
| 总 Star | 29,803 |
| 今日新增 | 185 stars today |
| 标签 | AI、Agent、技能包、Python、OpenAI |

OpenAI 官方为 Codex 维护的 Skills 目录，是 Agent「技能包」生态的官方标准化仓库。今日 +185 进入前五，官方下场制定技能规范，值得持续关注。

### 6. Alishahryar1/free-claude-code

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/Alishahryar1/free-claude-code |
| 简介 | Use Claude Code, Codex, Antigravity, VSCode, Pi, and OpenCode (and 6 other harnesses) for free (1.3B+ free tokens) from your terminal, app, IDE, or phone, and now from the browser with native browser sessions (multi-harness + multi-model) like OpenClaw (voice supported + ToS friendly) |
| 语言 | Python |
| 总 Star | 79,931 |
| 今日新增 | 500 stars today |
| 标签 | AI、Agent、免费额度、Python、多模型 |

聚合 Claude Code、Codex、OpenCode 等十余种 harness 的免费 token 入口（宣称 13 亿+ 免费 token），新增原生浏览器会话与语音支持。回归榜单、今日 +500 近 8 万星，免费多模型路由仍是高关注赛道。

### 7. twobirdsfly/Hentai-Park

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/twobirdsfly/Hentai-Park |
| 简介 | 跨平台成人内容聚合客户端：图集、视频、音声、小说与游戏资源，支持聚合搜索、排行榜、阅读播放、订阅追更、离线下载与隐私保护 \| Cross-platform adult content client for images, videos, asmr, novels and game resources; unified search, rankings, reading, playback, subscriptions, offline downloads and privacy controls |
| 语言 | TypeScript |
| 总 Star | 14,827 |
| 今日新增 | 3,388 stars today |
| 标签 | 内容聚合、TypeScript、跨平台、客户端、开源 |

跨平台成人内容聚合客户端，覆盖图集、视频、音声、小说与游戏资源，提供统一搜索、排行榜、离线下载和隐私保护。今日 +3,388 蝉联增量王（上期 +1,646 近乎翻倍放量），但上榜的是内容聚合类应用而非开发工具，属榜单异类信号。

### 8. AlexsJones/llmfit

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/AlexsJones/llmfit |
| 简介 | Hundreds of models & providers. One command to find what runs on your hardware. |
| 语言 | Rust |
| 总 Star | 40,697 |
| 今日新增 | 553 stars today |
| 标签 | LLM、Rust、本地推理、硬件选型、开发工具 |

一条命令即可从数百个模型与供应商中筛出当前硬件跑得动的那一个，做本地推理的「选型器」。今日 +553，与端侧 / 本地模型部署热潮同步。

### 9. KeygraphHQ/shannon

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/KeygraphHQ/shannon |
| 简介 | Shannon is an AI pentester for web applications and APIs. It analyzes your source code, identifies attack vectors, and executes real exploits to prove vulnerabilities before they reach production. |
| 语言 | TypeScript |
| 总 Star | 53,993 |
| 今日新增 | 672 stars today |
| 标签 | 安全、AI、渗透测试、TypeScript、Agent |

面向 Web 应用与 API 的 AI 渗透测试 Agent，能读源码、识别攻击面并执行真实漏洞利用以在上线前验证风险。今日 +672 连续在榜，安全垂类 Agent 热度延续。

### 10. NousResearch/hermes-agent

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/NousResearch/hermes-agent |
| 简介 | The agent that grows with you |
| 语言 | Python |
| 总 Star | 272,230 |
| 今日新增 | 676 stars today |
| 标签 | Agent、Python、开源、LLM、个性化 |

NousResearch 主打「随使用成长」的开源 Agent，27 万星是本榜体量最大的项目之一。今日 +676 回归榜单，头部 Agent 项目依靠生态惯性稳定吸星。

### 11. qbittorrent/qBittorrent

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/qbittorrent/qBittorrent |
| 简介 | qBittorrent BitTorrent client |
| 语言 | C++ |
| 总 Star | 42,567 |
| 今日新增 | 110 stars today |
| 标签 | 下载工具、C++、P2P、开源、桌面应用 |

经典开源 BitTorrent 客户端，长期稳定的老牌基建项目。今日 +110 再度上榜，属低增量常青树回归，与 AI 主线无关。

### 12. openai/openai-cookbook

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/openai/openai-cookbook |
| 简介 | Examples and guides for using the OpenAI API |
| 语言 | Jupyter Notebook |
| 总 Star | 78,072 |
| 今日新增 | 70 stars today |
| 标签 | AI、OpenAI、Jupyter Notebook、开发文档、示例 |

OpenAI 官方 API 示例与指南合集，是开发者接入 OpenAI 生态的入门必读。今日 +70 垫底区间，与 openai/skills 同日上榜，OpenAI 官方内容双席同现。

### 13. Genymobile/scrcpy

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/Genymobile/scrcpy |
| 简介 | Display and control your Android device |
| 语言 | C |
| 总 Star | 157,714 |
| 今日新增 | 310 stars today |
| 标签 | Android、C、设备控制、开源、桌面工具 |

通过 USB / WiFi 显示并控制安卓设备的经典开源工具，免 root、低延迟。今日 +310 上榜，属与 AI 无关的老牌实用基建回归。

## 观察

- **换血率回升**：13 席中留存 6 席（context-mode、libredesk、Hentai-Park、llmfit、shannon、hermes-agent），新面孔 7 席（hyperframes、horizon、openai/skills、free-claude-code、qBittorrent、openai-cookbook、scrcpy），出榜 6 席（ponytail、security-audit-skill、worldmonitor、PraisonAI、Kronos、blackbird）。相较 11-20~11-29 长期「零换血零换位」，近期榜单波动明显加剧。
- **增量王与榜首脱钩**：Hentai-Park +3,388 位列第 7 却贡献全天约 31% 增量；榜首 hyperframes +1,923 仅排第二；openai-cookbook +70、qBittorrent +110 垫底。榜单排序权重与单日 star 增量持续不完全同步。
- **老牌基建集体回归**：qBittorrent / scrcpy / openai-cookbook 三席与 AI 主线无关，靠稳定惯性上榜，是本期与「纯 Agent 工具链」并行的一条暗线。
- **安全赛道退潮**：上期安全三席（security-audit-skill / shannon / blackbird）本期仅 shannon 留存，AI 渗透测试方向热度从横向下沉收敛到单点。
