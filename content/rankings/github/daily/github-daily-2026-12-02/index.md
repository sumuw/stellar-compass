---
title: GitHub 每日趋势榜 2026-12-02
description: 2026-12-02 GitHub Trending 榜首为 elementalsouls/Claude-BugHunter，当日共收录 16 个项目。
date: '2026-12-02'
rankingKey: '2026-12-02'
slug: github-daily-2026-12-02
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

本期共 16 个项目（已回查 GitHub Trending 页面 Box-row 计数同为 16，无多余抓取）。语言分布为 Python 7、TypeScript 4、Shell 2、C 1、C++ 1、HTML 1，与上一期完全一致。

最显著的信号是**榜单连续第三期完全冻结**：16 个项目不仅全部留存，连名次顺序都与 11-30、12-01 两期逐位相同，本期没有任何新面孔。日增合计约 9,689 星，较上一期的 10,389 星回落约 700，绝大多数项目增量小幅下滑，滑动 24 小时窗口内的关注度分布进一步趋稳。

主题仍是**智能体技能包占主线**：Claude-BugHunter、superpowers、diagram-design、last30days-skill、stitch-skills、app-store-compliance 六席直接以 Agent Skills 形态出现，加上 CLI-Anything、opensre 的「智能体改造工具链」与 autoclip 的 MCP 服务，接近半数与「把能力封装给智能体调用」相关。安全审计（+1,593）连续三日增量居首，firecrawl（+842）、diagram-design（+807）、autoclip（+793）、Ghost-Downloader-3（+771）构成第二梯队。大厂官方仍占三席：Cursor 插件规范、Google Labs 的 Stitch 技能库、Intel 的 OpenVINO。

---

## 重点项目

### 1. elementalsouls/Claude-BugHunter

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/elementalsouls/Claude-BugHunter |
| 简介 | A Claude Code skill bundle for bug hunting and external red-team work - 85 skills, 16 slash commands, 681 disclosed-report patterns curated across 24 core vulnerability classes, plus enterprise identity + infrastructure attack matrices. |
| 语言 | Python |
| 总 Star | 33,010 |
| 今日新增 | 1,593 stars today |
| 标签 | Claude Code、Agent Skills、漏洞挖掘、红队、安全审计 |

把 85 项技能、16 条斜杠命令与 681 份公开漏洞报告模式打包成 Claude Code 技能集，覆盖 24 类核心漏洞及企业身份与基础设施攻击矩阵。日增 1,593 星连续三日居全榜第一，AI 辅助安全审计需求延续。

### 2. obra/superpowers

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/obra/superpowers |
| 简介 | An agentic skills framework & software development methodology that works. |
| 语言 | Shell |
| 总 Star | 331,343 |
| 今日新增 | 975 stars today |
| 标签 | Agent Skills、开发方法论、Shell、工程纪律、开源框架 |

把头脑风暴、写计划、TDD、验证与代码审查固化为可复用的智能体开发流程。总星已达 33 万仍日增 975，增量来自持续传播而非当天发版。

### 3. HKUDS/CLI-Anything

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/HKUDS/CLI-Anything |
| 简介 | "CLI-Anything: Making ALL Software Agent-Native" -- CLI-Hub: https://clianything.cc/ |
| 语言 | Python |
| 总 Star | 69,900 |
| 今日新增 | 578 stars today |
| 标签 | Agent Native、CLI、自动化、Python、工具链 |

主张把任意软件改造成智能体原生 CLI，并由 CLI-Hub 集中分发。日增 578 仍居第三，属持续发酵型项目而非当天事件驱动。

### 4. jingyaogong/minimind

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/jingyaogong/minimind |
| 简介 | 🧠 两小时从 0 训出你的 64M 大模型。Train your own 64M LLM from scratch in 2 hours. |
| 语言 | Python |
| 总 Star | 74,761 |
| 今日新增 | 557 stars today |
| 标签 | 大模型训练、LLM、教育、Python、开源实现 |

以两小时从零训练 64M 模型为卖点，中文社区教学属性强。日增 557，较昨日 696 明显回落，但仍稳定留在前四。

### 5. cursor/plugins

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/cursor/plugins |
| 简介 | Cursor plugin specification and official plugins |
| 语言 | TypeScript |
| 总 Star | 21,046 |
| 今日新增 | 232 stars today |
| 标签 | Cursor、插件规范、TypeScript、开发工具、官方仓库 |

Cursor 官方维护的插件规范与插件集合，是编辑器生态标准化的基础设施。日增 232 与昨日基本持平，为全榜最低之一。

### 6. firecrawl/firecrawl

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/firecrawl/firecrawl |
| 简介 | Firecrawl is the knowledge infrastructure to make your agents smarter. It connects your agents to the web, and to Alexandria, our library of everything else. |
| 语言 | TypeScript |
| 总 Star | 215,284 |
| 今日新增 | 842 stars today |
| 标签 | 网页抓取、AI Agent、RAG、知识基础设施、TypeScript |

把网页转成可供智能体使用的结构化数据，并提出 Alexandria 资料库概念。日增 842 为全榜第二却只排第六，排序与增量继续脱钩。

### 7. nginx/nginx

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/nginx/nginx |
| 简介 | The official NGINX Open Source repository. |
| 语言 | C |
| 总 Star | 34,250 |
| 今日新增 | 130 stars today |
| 标签 | NGINX、反向代理、基础设施、C、Web 服务器 |

NGINX 官方开源仓库，日增 130 为全榜最低，是少数进入日榜的老牌基础设施项目。

### 8. openvinotoolkit/openvino

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/openvinotoolkit/openvino |
| 简介 | OpenVINO™ is an open source toolkit for optimizing and deploying AI inference |
| 语言 | C++ |
| 总 Star | 13,592 |
| 今日新增 | 157 stars today |
| 标签 | 推理优化、边缘计算、计算机视觉、C++、Intel |

Intel 的开源推理优化与部署工具链，覆盖计算机视觉与生成式模型。日增 157 排第八，属大厂官方稳定在位。

### 9. cathrynlavery/diagram-design

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/cathrynlavery/diagram-design |
| 简介 | Editorial diagram design for Claude Code, Codex, GitHub Copilot, Cursor, Factory Droid, Qoder, and Pi. 54 diagram types. Self-contained HTML + SVG. No shadows. No Mermaid slop. |
| 语言 | HTML |
| 总 Star | 77,812 |
| 今日新增 | 807 stars today |
| 标签 | 图表设计、Agent Skills、SVG、HTML、可视化 |

为多种编码智能体提供 54 类编辑式图表规范，强调自包含 HTML+SVG 与反 Mermaid 风格。日增 807 为全榜第三，较昨日 893 略有回落但仍在高位。

### 10. mvanhorn/last30days-skill

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/mvanhorn/last30days-skill |
| 简介 | AI agent skill that researches any topic across Reddit, X, YouTube, HN, Polymarket, and the web - then synthesizes a grounded summary |
| 语言 | Python |
| 总 Star | 79,499 |
| 今日新增 | 691 stars today |
| 标签 | 信息研究、Agent Skills、自动化、Python、数据聚合 |

跨 Reddit、X、YouTube、HN、Polymarket 与全网检索并汇总近 30 天信息。日增 691 排第十，与 diagram-design 同属「研究 / 表达」类技能包。

### 11. google-labs-code/stitch-skills

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/google-labs-code/stitch-skills |
| 简介 | A library of Agent Skills designed to work with the Stitch MCP server. Each skill follows the Agent Skills open standard, for compatibility with coding agents such as Antigravity, Gemini CLI, Claude Code, Cursor. |
| 语言 | TypeScript |
| 总 Star | 15,655 |
| 今日新增 | 399 stars today |
| 标签 | Google Labs、Agent Skills、MCP、设计工具、TypeScript |

Google Labs 为 Stitch MCP 服务提供的技能库，遵循开放标准兼容多种编码智能体，是大厂把设计能力接入智能体的样板。

### 12. mjmirza/app-store-compliance

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/mjmirza/app-store-compliance |
| 简介 | Avoid common App Store and Google Play rejections. Open playbook and pre-submission guard with 128 documented rejection patterns and fixes, privacy manifest and Data safety checks, 117 tracked deadlines (EU AI Act, DSA, COPPA, age laws), and a skill for AI coding agents. |
| 语言 | Shell |
| 总 Star | 10,549 |
| 今日新增 | 395 stars today |
| 标签 | 应用审核、合规、Agent Skills、Shell、隐私清单 |

把 128 类审核拒绝模式、隐私清单与 117 项法规时限整理成发布前检查表。日增 395 较昨日 569 回落明显，与榜首 Claude-BugHunter 构成开发与发布两端的门禁自动化。

### 13. Tracer-Cloud/opensre

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/Tracer-Cloud/opensre |
| 简介 | The open-source agent for CI/CD reliability. |
| 语言 | Python |
| 总 Star | 17,563 |
| 今日新增 | 303 stars today |
| 标签 | SRE、CI/CD、智能体、自动化、Python |

面向 CI/CD 可靠性的开源智能体，覆盖告警、GitLab CI 等运维场景，是榜单中少数直接处理工作流可靠性的 AI 项目。

### 14. toeverything/AFFiNE

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/toeverything/AFFiNE |
| 简介 | There can be more than Notion and Miro. AFFiNE(pronounced [ə‘fain]) is a next-gen knowledge base that brings planning, sorting and creating all together. Privacy first, open-source, customizable and ready to use. |
| 语言 | TypeScript |
| 总 Star | 81,694 |
| 今日新增 | 466 stars today |
| 标签 | 知识库、协作、本地优先、TypeScript、CRDT |

融合知识库、规划与创作的老牌开源项目，主打隐私优先与可定制。日增 466，与 NGINX 同为榜单里的成熟产品留存。

### 15. XiaoYouChR/Ghost-Downloader-3

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/XiaoYouChR/Ghost-Downloader-3 |
| 简介 | The only downloader you need. 下载器的集大成者。 |
| 语言 | Python |
| 总 Star | 23,450 |
| 今日新增 | 771 stars today |
| 标签 | 下载器、异步、跨平台、Python、BT |

聚合多种协议与站点的中文下载工具，日增 771 为全榜第五，证明非 AI 实用工具依旧有强需求。

### 16. zhouxiaoka/autoclip

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/zhouxiaoka/autoclip |
| 简介 | AutoClip｜The open-source OpusClip alternative — local-first AI clipping & MCP server, zero subscriptions. 一个链接，一键出片。开源 AI 视频剪辑桌面工具，将播客、访谈、课程等长视频自动剪成短视频，生成字幕、封面和发布文案，适配抖音、小红书、TikTok、Reels 与 YouTube Shorts。 |
| 语言 | Python |
| 总 Star | 20,919 |
| 今日新增 | 793 stars today |
| 标签 | AI视频剪辑、短视频、MCP、Python、本地优先 |

本地优先的开源 OpusClip 替代品，一键把长视频切片并生成字幕、封面与发布文案。日增 793 却排末位，是本期排序与星增背离最明显的项目。

## 观察

1. **16/16 留存且名次逐位不变，已连续三期。** 同一组项目、同一顺序从 11-30 延续到 12-02，在本榜单过往运行中罕见；日增整体回落约 700 星，但仍未大到足以改变排序。
2. **排序与日增继续脱钩。** 增量前三为 Claude-BugHunter（+1,593）、firecrawl（+842）、diagram-design（+807），分别排 1、6、9；autoclip（+793）与 Ghost-Downloader-3（+771）排 15、16，而 cursor/plugins（+232）与 NGINX（+130）排 5、7。
3. **技能包覆盖开发全生命周期。** 从写代码（superpowers）、查漏洞（Claude-BugHunter）、过审核（app-store-compliance）到做图表与查资料（diagram-design、last30days-skill），AI 能力封装正从编码环节向周边工作扩散。
4. **非 AI 工具仍有位置。** Ghost-Downloader-3（+771）、AFFiNE（+466）、NGINX（+130）说明下载、知识库与基础设施类项目依然能进入日榜。
5. **增量普跌，仅三项微升。** 与 12-01 相比，app-store-compliance（-174）、minimind（-139）、diagram-design（-86）回落最明显；仅 Claude-BugHunter（+3）、firecrawl（+28）、cursor/plugins（+1）小幅上升。原始抓取数据未包含最近推送时间字段，本期不对推送时间作推测。
