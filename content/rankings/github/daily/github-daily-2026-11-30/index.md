---
title: GitHub 每日趋势榜 2026-11-30
description: 2026-11-30 GitHub Trending 榜首为 elementalsouls/Claude-BugHunter，当日共收录 16 个项目。
date: '2026-11-30'
rankingKey: '2026-11-30'
slug: github-daily-2026-11-30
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

本期共 16 个项目（已回查 GitHub Trending 页面 `Box-row` 计数同为 16，无多余抓取）。语言分布为 Python 7、TypeScript 4、Shell 2、C 1、C++ 1、HTML 1，Python 仍占主导但 TypeScript 在插件与设计工具类目集中出现。

最明显的主题是**智能体技能包继续占领榜单**：Claude-BugHunter、superpowers、diagram-design、last30days-skill、stitch-skills、app-store-compliance 六席直接以 Agent Skills 形态出现，加上 CLI-Anything 的「让所有软件 Agent-Native」与 opensre 的 CI/CD 智能体，接近半数与「把能力封装给智能体调用」相关。其中安全审计（1,514 星日增、榜首）与限时信息研究（768 星日增）是增量最猛的两个细分方向。

大厂官方同时占位三家：Cursor 插件规范、Google Labs 的 Stitch 技能库、Intel 的 OpenVINO；另有 AFFiNE、NGINX 两个老牌项目回流。**排序与日增继续脱钩**：增量前三分别为 Claude-BugHunter（+1,514）、superpowers（+910）、firecrawl（+796），但 firecrawl 只排第 6；last30days-skill（+768）排第 10，autoclip（+737）排末位第 16。

---

## 重点项目

### 1. elementalsouls/Claude-BugHunter

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/elementalsouls/Claude-BugHunter |
| 简介 | A Claude Code skill bundle for bug hunting and external red-team work - 85 skills, 16 slash commands, 681 disclosed-report patterns curated across 24 core vulnerability classes, plus enterprise identity + infrastructure attack matrices. |
| 语言 | Python |
| 总 Star | 30,007 |
| 今日新增 | 1,514 stars today |
| 标签 | Claude Code、Agent Skills、漏洞挖掘、红队、安全审计 |

把 85 项技能、16 条斜杠命令与 681 份公开漏洞报告模式打包成 Claude Code 技能集，覆盖 24 类核心漏洞及企业身份与基础设施攻击矩阵。11-30 当天仍在推送，日增 1,514 星居全榜第一，反映 AI 辅助安全审计的强需求。

### 2. obra/superpowers

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/obra/superpowers |
| 简介 | An agentic skills framework & software development methodology that works. |
| 语言 | Shell |
| 总 Star | 330,684 |
| 今日新增 | 910 stars today |
| 标签 | Agent Skills、开发方法论、Shell、工程纪律、开源框架 |

把头脑风暴、写计划、TDD、验证与代码审查固化为可复用的智能体开发流程，总星已达 33 万仍日增 910。方法论类技能包持续吸粉，最近推送在 11-28，增量并非由当天发版驱动。

### 3. HKUDS/CLI-Anything

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/HKUDS/CLI-Anything |
| 简介 | "CLI-Anything: Making ALL Software Agent-Native" -- CLI-Hub: https://clianything.cc/ |
| 语言 | Python |
| 总 Star | 68,747 |
| 今日新增 | 724 stars today |
| 标签 | Agent Native、CLI、自动化、Python、工具链 |

主张把任意软件改造成智能体原生 CLI，并通过 CLI-Hub 集中分发。最近推送停在 11-20，但日增 724 仍排第三，属持续发酵型项目而非当天事件驱动。

### 4. jingyaogong/minimind

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/jingyaogong/minimind |
| 简介 | 🧠 两小时从 0 训出你的 64M 大模型。Train your own 64M LLM from scratch in 2 hours. |
| 语言 | Python |
| 总 Star | 73,627 |
| 今日新增 | 683 stars today |
| 标签 | LLM、大模型训练、教学、Python、开源模型 |

主打两小时从零训练 64M 参数模型，是中文社区门槛最低的 LLM 实操教程之一。日增 683，说明可亲手跑通的小模型训练路径仍有稳定吸引力。

### 5. cursor/plugins

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/cursor/plugins |
| 简介 | Cursor plugin specification and official plugins |
| 语言 | TypeScript |
| 总 Star | 20,599 |
| 今日新增 | 249 stars today |
| 标签 | Cursor、插件生态、TypeScript、IDE、开发工具 |

Cursor 官方插件规范与官方插件集合，11-30 当天仍有提交。日增 249 排名靠后，但作为编辑器生态标准化的基础仓库，关注增长偏稳态。

### 6. firecrawl/firecrawl

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/firecrawl/firecrawl |
| 简介 | Knowledge infrastructure to make your agents smarter. Search, scrape and access 550+ data providers through one API. |
| 语言 | TypeScript |
| 总 Star | 213,677 |
| 今日新增 | 796 stars today |
| 标签 | 数据采集、Agent、API、TypeScript、RAG |

通过单一 API 提供搜索、抓取与 550 多家数据源接入，定位为智能体的知识基础设施。日增 796 为全榜增量第三，只排第 6，排序与增量明显脱钩。

### 7. nginx/nginx

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/nginx/nginx |
| 简介 | The official NGINX Open Source repository. |
| 语言 | C |
| 总 Star | 34,000 |
| 今日新增 | 145 stars today |
| 标签 | Web服务器、反向代理、C、基础设施、开源 |

NGINX 开源主仓库，日增 145、总星 3.4 万，属长期稳定关注度。本期无新事件，上榜更多是基础软件的长尾回流。

### 8. openvinotoolkit/openvino

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/openvinotoolkit/openvino |
| 简介 | OpenVINO™ is an open source toolkit for optimizing and deploying AI inference |
| 语言 | C++ |
| 总 Star | 13,286 |
| 今日新增 | 144 stars today |
| 标签 | 推理优化、边缘计算、C++、AI基础设施、Intel |

Intel 主导的开源推理优化与部署工具链，11-30 仍有提交。日增 144，是端侧与跨硬件推理持续受到关注的信号。

### 9. cathrynlavery/diagram-design

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/cathrynlavery/diagram-design |
| 简介 | Editorial diagram design for Claude Code, Codex, GitHub Copilot, Cursor, Factory Droid, Qoder, and Pi. 52 diagram types. Self-contained HTML + SVG. No shadows. No Mermaid slop. |
| 语言 | HTML |
| 总 Star | 76,133 |
| 今日新增 | 685 stars today |
| 标签 | 图表设计、Claude Code、SVG、HTML、文档可视化 |

面向多家编码智能体提供 52 种编辑级图表模板，输出自包含 HTML + SVG，明确排斥 Mermaid 风格。日增 685，显示给 AI 生成的文档配图正成为新热点。

### 10. mvanhorn/last30days-skill

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/mvanhorn/last30days-skill |
| 简介 | AI agent skill that researches any topic across Reddit, X, YouTube, HN, Polymarket, and the web - then synthesizes a grounded summary |
| 语言 | Python |
| 总 Star | 78,136 |
| 今日新增 | 768 stars today |
| 标签 | Agent Skills、信息聚合、研究自动化、Python、社交数据 |

跨 Reddit、X、YouTube、HN、Polymarket 与网页检索任意主题并合成有依据的摘要。日增 768 为全榜第四，只排第 10，限时信息雷达类技能正在快速扩散。

### 11. google-labs-code/stitch-skills

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/google-labs-code/stitch-skills |
| 简介 | A library of Agent Skills designed to work with the Stitch MCP server. Each skill follows the Agent Skills open standard, for compatibility with coding agents such as Antigravity, Gemini CLI, Claude Code, Cursor. |
| 语言 | TypeScript |
| 总 Star | 14,815 |
| 今日新增 | 571 stars today |
| 标签 | Agent Skills、Google Labs、MCP、TypeScript、UI设计 |

配合 Stitch MCP 服务的官方技能库，遵循 Agent Skills 开放标准并兼容多家编码智能体。日增 571，大厂开始以技能包形式分发设计能力。

### 12. mjmirza/app-store-compliance

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/mjmirza/app-store-compliance |
| 简介 | Avoid common App Store and Google Play rejections. Open playbook and pre-submission guard with 128 documented rejection patterns and fixes, privacy manifest and Data safety checks, 117 tracked deadlines (EU AI Act, DSA, COPPA, age laws), and a skill for AI coding agents. |
| 语言 | Shell |
| 总 Star | 9,707 |
| 今日新增 | 539 stars today |
| 标签 | 应用商店合规、发布门禁、隐私合规、Shell、清单 |

汇总 128 种审核拒绝模式、117 项法规截止时间与隐私清单检查，并附供 AI 编码助手使用的技能。日增 539，反映上架合规正在被清单化与自动化。

### 13. Tracer-Cloud/opensre

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/Tracer-Cloud/opensre |
| 简介 | The open-source agent for CI/CD reliability. |
| 语言 | Python |
| 总 Star | 16,986 |
| 今日新增 | 319 stars today |
| 标签 | SRE、CI/CD、可观测性、Python、可靠性 |

以开源智能体处理 CI/CD 可靠性问题，定位是运维闭环中的自动诊断与修复。日增 319，属中等热度信号。

### 14. toeverything/AFFiNE

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/toeverything/AFFiNE |
| 简介 | There can be more than Notion and Miro. AFFiNE(pronounced [ə‘fain]) is a next-gen knowledge base that brings planning, sorting and creating all together. Privacy first, open-source, customizable and ready to use. |
| 语言 | TypeScript |
| 总 Star | 80,797 |
| 今日新增 | 535 stars today |
| 标签 | 知识库、协作工具、TypeScript、开源、隐私优先 |

定位 Notion 与 Miro 的开源替代，把规划、整理和创作合一的下一代知识库。日增 535，老牌项目在技能包扎堆的榜单里重回趋势位。

### 15. XiaoYouChR/Ghost-Downloader-3

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/XiaoYouChR/Ghost-Downloader-3 |
| 简介 | The only downloader you need. 下载器的集大成者。 |
| 语言 | Python |
| 总 Star | 21,901 |
| 今日新增 | 815 stars today |
| 标签 | 下载器、Python、开源工具、多平台、生产力 |

中文社区的集大成式下载工具，11-30 当天仍有推送。日增 815 为全榜第五，说明实用型桌面工具的热度并未被 AI 项目完全挤占。

### 16. zhouxiaoka/autoclip

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/zhouxiaoka/autoclip |
| 简介 | AutoClip｜The open-source OpusClip alternative — local-first AI clipping & MCP server, zero subscriptions. 一个链接，一键出片。开源 AI 视频剪辑桌面工具，将播客、访谈、课程等长视频自动剪成短视频，生成字幕、封面和发布文案，适配抖音、小红书、TikTok、Reels 与 YouTube Shorts。 |
| 语言 | Python |
| 总 Star | 19,367 |
| 今日新增 | 737 stars today |
| 标签 | AI视频剪辑、短视频、MCP、Python、本地优先 |

开源版 OpusClip，本地优先把长视频自动切片并生成字幕、封面与发布文案，适配多家短视频平台。日增 737 为全榜第五，却排末位，排序与增量背离明显。

## 观察

1. **技能包成为榜单默认形态。** 16 席中有 6 席明写 Agent Skills，另有 CLI-Anything、opensre 两个「智能体改造工具链」项目。相比单纯模型或框架，可即插即用的能力包更容易在单日获得数百星。
2. **安全与合规第一次同时上榜。** 榜首 Claude-BugHunter 把漏洞报告模式结构化，app-store-compliance 把审核拒绝与法规时限结构化，二者分别对应「开发时」与「发布时」的门禁自动化。
3. **大厂官方占位三家。** Cursor（插件规范）、Google Labs（Stitch MCP 技能库）、Intel（OpenVINO）均有官方仓库上榜，但增量梯队分散在 249–571 之间，未形成碾压。
4. **排序与增量持续脱钩。** 增量前五中只有榜首与第 2 名排在前面，firecrawl（+796）、last30days-skill（+768）、autoclip（+737）分别排 6、10、16，说明 GitHub 榜单排序并非按当日星增排列。
5. **时效提示。** 本期无停更多月项目；相对较久的是 HKUDS/CLI-Anything（最近推送 11-20）、superpowers（11-28）、nginx（11-27）、minimind（11-26），其增量应理解为持续传播而非当天发版。
6. **非 AI 实用工具仍有位置。** Ghost-Downloader-3（+815）、AFFiNE（+535）、NGINX（+145）证明工具型与基础设施项目依旧能进入日榜。
