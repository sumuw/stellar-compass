---
title: GitHub 每日趋势榜 2026-12-03
description: 2026-12-03 GitHub Trending 榜首为 elementalsouls/Claude-BugHunter，当日共收录 16 个项目。
date: '2026-12-03'
rankingKey: '2026-12-03'
slug: github-daily-2026-12-03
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

榜单连续第四期**完全冻结**：16 个项目全部留存，名次顺序也与 11-30、12-01、12-02 三期逐位相同，本期没有新面孔也没有掉榜者。日增合计约 9,603 星，较上一期的 9,689 星微降 86，整体关注度分布进入平台期。

主题仍是**智能体技能包占主线**：Claude-BugHunter、superpowers、diagram-design、last30days-skill、stitch-skills、app-store-compliance 六席直接以 Agent Skills 形态出现，加上 CLI-Anything、opensre 的「智能体改造工具链」与 autoclip 的 MCP 服务，接近半数与「把能力封装给智能体调用」相关。增量排序与榜单名次继续脱钩：firecrawl（+966）名次第六却居增量第二，Ghost-Downloader-3（+833）与 diagram-design（+759）也高于多个上游席位。大厂官方仍占三席：Cursor 插件规范、Google Labs 的 Stitch 技能库、Intel 的 OpenVINO。

---

## 重点项目

### 1. elementalsouls/Claude-BugHunter

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/elementalsouls/Claude-BugHunter |
| 简介 | A Claude Code skill bundle for bug hunting and external red-team work - 85 skills, 16 slash commands, 681 disclosed-report patterns curated across 24 core vulnerability classes, plus enterprise identity + infrastructure attack matrices. |
| 语言 | Python |
| 总 Star | 34,473 |
| 今日新增 | 1,422 stars today |
| 标签 | Claude Code、Agent Skills、漏洞挖掘、红队、安全审计 |

把 85 项技能、16 条斜杠命令与 681 份公开漏洞报告模式打包成 Claude Code 技能集，覆盖 24 类核心漏洞及企业身份与基础设施攻击矩阵。日增 1,422 星连续四期居全榜第一，但较昨日 1,593 有所回落。

### 2. obra/superpowers

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/obra/superpowers |
| 简介 | An agentic skills framework & software development methodology that works. |
| 语言 | Shell |
| 总 Star | 332,266 |
| 今日新增 | 904 stars today |
| 标签 | Agent Skills、开发方法论、Shell、工程纪律、开源框架 |

把头脑风暴、写计划、TDD 实现、验证与代码审查固化为可复用的智能体开发流程。总星已达 33.2 万仍日增 904，较昨日 975 略降，增量来自持续传播而非当天发版。

### 3. HKUDS/CLI-Anything

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/HKUDS/CLI-Anything |
| 简介 | "CLI-Anything: Making ALL Software Agent-Native" -- CLI-Hub: https://clianything.cc/ |
| 语言 | Python |
| 总 Star | 70,558 |
| 今日新增 | 585 stars today |
| 标签 | Agent Native、CLI、自动化、Python、工具链 |

主张把任意软件改造成智能体原生 CLI，并由 CLI-Hub 集中分发。日增 585 星连续四期守住第三，属持续发酵型项目而非当天事件驱动。

### 4. jingyaogong/minimind

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/jingyaogong/minimind |
| 简介 | 🧠 两小时从 0 训出你的 64M 大模型。Train your own 64M LLM from scratch in 2 hours. |
| 语言 | Python |
| 总 Star | 75,289 |
| 今日新增 | 513 stars today |
| 标签 | 大模型训练、LLM、教育、Python、开源实现 |

以两小时从零训练 64M 模型为卖点，中文社区教学属性强。日增 513 星，较昨日 557 继续小幅回落，但仍稳定留在前四。

### 5. cursor/plugins

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/cursor/plugins |
| 简介 | Cursor plugin specification and official plugins |
| 语言 | TypeScript |
| 总 Star | 21,377 |
| 今日新增 | 290 stars today |
| 标签 | Cursor、插件规范、TypeScript、开发工具、官方仓库 |

Cursor 官方维护的插件规范与插件集合，是编辑器生态标准化的基础设施。日增 290 星较昨日 232 回升，但仍是全榜增量低位。

### 6. firecrawl/firecrawl

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/firecrawl/firecrawl |
| 简介 | Firecrawl is the knowledge infrastructure to make your agents smarter. It connects your agents to the web, and to Alexandria, our library of everything else. |
| 语言 | TypeScript |
| 总 Star | 216,267 |
| 今日新增 | 966 stars today |
| 标签 | 网页抓取、RAG、Agent、TypeScript、知识基础设施 |

把网页抓取与 Alexandria 知识库整合成智能体可用的知识基础设施。日增 966 星超过 superpowers 升至增量第二（昨日 842），但榜单名次仍为第六。

### 7. nginx/nginx

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/nginx/nginx |
| 简介 | The official NGINX Open Source repository. |
| 语言 | C |
| 总 Star | 34,358 |
| 今日新增 | 119 stars today |
| 标签 | 基础设施、Web 服务器、C、开源、反向代理 |

NGINX 开源项目的官方源码仓库，本期日增 119 星为全榜最低。老牌基础设施项目仍稳定在榜，说明榜单波动主要来自 AI 与智能体项目。

### 8. openvinotoolkit/openvino

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/openvinotoolkit/openvino |
| 简介 | OpenVINO™ is an open source toolkit for optimizing and deploying AI inference |
| 语言 | C++ |
| 总 Star | 13,744 |
| 今日新增 | 126 stars today |
| 标签 | 推理优化、AI 部署、C++、Intel、开源工具包 |

Intel 主导的开源 AI 推理优化与部署工具包。日增 126 星与昨日 157 接近，连续四期留在第八，属低波动的常驻席位。

### 9. cathrynlavery/diagram-design

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/cathrynlavery/diagram-design |
| 简介 | Editorial diagram design for Claude Code, Codex, GitHub Copilot, Cursor, Factory Droid, Qoder, and Pi. 54 diagram types. Self-contained HTML + SVG. No shadows. No Mermaid slop. |
| 语言 | HTML |
| 总 Star | 78,588 |
| 今日新增 | 759 stars today |
| 标签 | 可视化、图表设计、Agent Skills、HTML、SVG |

为 Claude Code、Codex、Cursor 等多种编码智能体提供 54 种编辑式图表模板，输出自包含 HTML + SVG，明确拒绝 Mermaid 风格。日增 759 星，较昨日 807 略降。

### 10. mvanhorn/last30days-skill

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/mvanhorn/last30days-skill |
| 简介 | The #1 agentic social search engine. AI agent skill that researches any topic across Reddit, X, YouTube, TikTok, HN, Polymarket & 15+ sources. |
| 语言 | Python |
| 总 Star | 80,233 |
| 今日新增 | 689 stars today |
| 标签 | Agent Skills、社交搜索、信息检索、Python、自动化 |

把 Reddit、X、YouTube、TikTok、HN、Polymarket 等 15+ 来源的近 30 天检索封装成智能体技能。日增 689 星，与昨日 691 基本持平。

### 11. google-labs-code/stitch-skills

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/google-labs-code/stitch-skills |
| 简介 | A library of Agent Skills designed to work with the Stitch MCP server. Each skill follows the Agent Skills open standard, for compatibility with coding agents such as Antigravity, Gemini CLI, Claude Code, Cursor. |
| 语言 | TypeScript |
| 总 Star | 16,136 |
| 今日新增 | 490 stars today |
| 标签 | Agent Skills、MCP、Google Labs、TypeScript、前端设计 |

Google Labs 为 Stitch MCP 服务提供的技能库，遵循 Agent Skills 开放标准以兼容 Gemini CLI、Claude Code、Cursor 等编码智能体。日增 490 星，较昨日 399 上升。

### 12. mjmirza/app-store-compliance

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/mjmirza/app-store-compliance |
| 简介 | Avoid common App Store and Google Play rejections. Open playbook and pre-submission guard with 128 documented rejection patterns and fixes, privacy manifest and Data safety checks, 117 tracked deadlines (EU AI Act, DSA, COPPA, age laws), and a skill for AI coding agents. |
| 语言 | Shell |
| 总 Star | 10,965 |
| 今日新增 | 402 stars today |
| 标签 | 应用审核、合规、Agent Skills、Shell、移动开发 |

汇总 128 种 App Store / Google Play 审核拒绝模式与 117 项合规截止日期，并附带隐私清单与数据安全检查。日增 402 星，发行合规类技能持续获得关注。

### 13. Tracer-Cloud/opensre

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/Tracer-Cloud/opensre |
| 简介 | The open-source agent for CI/CD reliability. |
| 语言 | Python |
| 总 Star | 18,032 |
| 今日新增 | 365 stars today |
| 标签 | SRE、CI/CD、Agent、自动化、Python |

面向 CI/CD 可靠性的开源智能体，聚焦持续交付链路的稳定性。日增 365 星，较昨日 303 继续增长。

### 14. toeverything/AFFiNE

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/toeverything/AFFiNE |
| 简介 | There can be more than Notion and Miro. AFFiNE(pronounced [ə‘fain]) is a next-gen knowledge base that brings planning, sorting and creating all together. Privacy first, open-source, customizable and ready to use. |
| 语言 | TypeScript |
| 总 Star | 82,155 |
| 今日新增 | 446 stars today |
| 标签 | 知识库、开源、协作工具、TypeScript、隐私优先 |

定位为 Notion 与 Miro 之外的开源知识库，把计划、整理与创作合在一起，强调隐私优先与可定制。日增 446 星，较昨日 466 微降。

### 15. XiaoYouChR/Ghost-Downloader-3

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/XiaoYouChR/Ghost-Downloader-3 |
| 简介 | The only downloader you need. 下载器的集大成者。 |
| 语言 | Python |
| 总 Star | 24,277 |
| 今日新增 | 833 stars today |
| 标签 | 下载器、桌面工具、Python、开源、实用工具 |

中文开发者维护的下载器集大成项目，功能聚合是主要卖点。日增 833 星，较昨日 771 继续上升，升至全榜增量第四。

### 16. zhouxiaoka/autoclip

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/zhouxiaoka/autoclip |
| 简介 | AutoClip｜The open-source OpusClip alternative — local-first AI clipping & MCP server, zero subscriptions. 一个链接，一键出片。开源 AI 视频剪辑桌面工具，将播客、访谈、课程等长视频自动剪成短视频，生成字幕、封面和发布文案，适配抖音、小红书、TikTok、Reels 与 YouTube Shorts。 |
| 语言 | Python |
| 总 Star | 21,582 |
| 今日新增 | 694 stars today |
| 标签 | AI 视频剪辑、本地优先、MCP、Python、短视频 |

本地优先的开源长视频切片工具，自动生成字幕、封面和发布文案，并暴露 MCP 服务。日增 694 星，较昨日 793 回落。

## 观察

- **连续第四期零换血**：11-30 起 16 席全部留存、名次逐位不变。本期日增合计约 9,603 星（昨日 9,689），仅微降 86，说明滑动 24 小时窗口内的关注度已高度稳定，榜单短期缺乏新进入者。
- **增量排序与名次继续脱钩**：firecrawl 以 +966 居增量第二却只排第六；Ghost-Downloader-3（+833，第 15）、diagram-design（+759，第 9）、autoclip（+694，第 16）均高于多个上游席位。榜首 Claude-BugHunter（+1,422）是唯一「增量第一 + 名次第一」的项目。
- **安全审计高位回落**：Claude-BugHunter 从 1,593 降至 1,422，仍领先第二名 456 星；firecrawl 则从 842 反弹至 966，是本期唯一显著加速的上榜项目。
- **主线没有变化**：直接以 Agent Skills 形态出现的有六席（Claude-BugHunter、superpowers、diagram-design、last30days-skill、stitch-skills、app-store-compliance），加上 CLI-Anything、opensre 的「智能体改造工具链」与 autoclip 的 MCP 服务，接近半数与「把能力封装给智能体调用」相关。大厂官方三席为 Cursor、Google Labs、Intel。
- **时效说明**：GitHub Trending daily 为滑动 24 小时窗口，本期于北京时间 12-04 上午抓取，按数据归属日标注为 2026-12-03；各项目「今日新增」为抓取时页面的当日增量，不等于自然日精确计数。
