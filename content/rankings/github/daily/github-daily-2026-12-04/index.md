---
title: GitHub 每日趋势榜 2026-12-04
description: 2026-12-04 GitHub Trending 榜首为 mattpocock/skills，当日共收录 10 个项目。
date: '2026-12-04'
rankingKey: '2026-12-04'
slug: github-daily-2026-12-04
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

本期共 **10 个项目**（已回查 GitHub Trending 页面 `Box-row` 计数同为 10，与脚本抓取数一致，无解析遗漏）。语言分布为 TypeScript 5、Shell 1、C++ 1、Python 1、Kotlin 1、未标注 1，TypeScript 首次占据半壁江山。

榜单在连续四期冻结后出现**大幅换血**：上期 16 席仅 `cursor/plugins` 留存（第 5 → 第 8），其余 15 席全部掉榜；页面条目总数也从 16 收缩到 10。日增合计约 **2,244 星**，较上期 9,603 星骤降约 77%，主要因为上期榜单由多个持续高增量项目构成，而本期多为低增量的新进项目。

主题重心从「智能体技能包」扩散到**基础设施与专业领域**：榜首 mattpocock/skills 仍属 Agent Skills，但比特币核心、计算机教育仓库、Android 容器运行时、密钥管理与金融多智能体同时入榜，类型明显更杂。大厂/官方团队占三席（Cursor、Chrome DevTools、Infisical），AI 相关的官方工具适配（MCP、生成式 UI 标准、Agent 凭据）是隐含主线。

---

## 重点项目

### 1. mattpocock/skills

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/mattpocock/skills |
| 简介 | Skills for Real Engineers. Straight from my .agents directory. |
| 语言 | Shell |
| 总 Star | 339,419 |
| 今日新增 | 743 stars today |
| 标签 | Agent Skills、工程实践、Shell、开发者工具、开源 |

把作者日常 .agents 目录里的工程技能直接开源，主打「给真正工程师用的技能包」。日增 743 星居全榜第一，且总星已达 33.9 万，是本期唯一「增量第一 + 名次第一」的项目。

### 2. bitcoin/bitcoin

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/bitcoin/bitcoin |
| 简介 | Bitcoin Core integration/staging tree |
| 语言 | C++ |
| 总 Star | 90,988 |
| 今日新增 | 47 stars today |
| 标签 | 比特币、区块链、C++、基础设施、开源 |

Bitcoin Core 的集成分支仓库，是比特币网络最核心的参考实现。在一份以 AI 智能体为主线的榜单里排到第二，属于罕见的老牌基础设施项目回归；日增 47 星偏温和，排名更多由总热度而非当日增量驱动。

### 3. thesysdev/openui

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/thesysdev/openui |
| 简介 | The Open Standard for Generative UI |
| 语言 | TypeScript |
| 总 Star | 17,079 |
| 今日新增 | 222 stars today |
| 标签 | Generative UI、前端、TypeScript、开放标准、AI |

主张为生成式界面建立开放标准，让模型输出的 UI 组件在不同应用间可复用。日增 222 星，是本期「AI + 前端」方向最靠前的席位，反映生成式 UI 正在从各家私有方案走向标准化尝试。

### 4. andrewyng/openworker

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/andrewyng/openworker |
| 简介 | 简介来自推测：面向日常工作的 AI 桌面 coworker，同时提供用于构建智能体应用的 Harness SDK（GitHub 页面简介为空，依据仓库 README 补全）。 |
| 语言 | Python |
| 总 Star | 20,352 |
| 今日新增 | 291 stars today |
| 标签 | AI Agent、桌面应用、Harness SDK、Python、本地模型 |

GitHub 页面简介为空，README 显示其定位是「日常工作的 AI 同事」桌面应用，配套 Harness SDK 可自建智能体应用，支持自带模型密钥或本地 Ollama。日增 291 星位列增量第三，Andreessen/Andrew Ng 的署名效应与「本地优先 + 权限审批」设计是主要关注度来源。

### 5. Universidade-Livre/ciencia-da-computacao

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/Universidade-Livre/ciencia-da-computacao |
| 简介 | 🎓 Um caminho para a educação autodidata em Ciência da Computação! |
| 语言 | Unknown |
| 总 Star | 21,283 |
| 今日新增 | 58 stars today |
| 标签 | 计算机教育、自学资源、葡萄牙语、开源课程 |

葡萄牙语编写的计算机科学自学路线仓库，面向自学开发者提供系统化学习路径。日增 58 星但总星 2.1 万，靠长期积累的口碑留在榜单，是本期唯一的纯教育资源席位。

### 6. ravindu644/Droidspaces-OSS

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/ravindu644/Droidspaces-OSS |
| 简介 | A lightweight, LXC-like container runtime for Android and Linux. Run full Linux distributions natively with zero performance penalty |
| 语言 | Kotlin |
| 总 Star | 3,032 |
| 今日新增 | 134 stars today |
| 标签 | 容器运行时、Android、Linux、Kotlin、虚拟化 |

面向 Android 与 Linux 的轻量级 LXC 式容器运行时，主打原生运行完整 Linux 发行版且无性能损耗。总星仅 3,032 却日增 134，是本期增长弹性最大的新面孔，属于移动端系统底层的 niche 项目突然破圈。

### 7. Infisical/infisical

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/Infisical/infisical |
| 简介 | Infisical is the open-source platform for securing secrets, certificates, access, and AI Agents. |
| 语言 | TypeScript |
| 总 Star | 31,273 |
| 今日新增 | 102 stars today |
| 标签 | 密钥管理、安全、证书、AI Agent、TypeScript |

开源密钥与证书管理平台，近期把能力扩展到访问控制和 AI 智能体凭证。日增 102 星，把传统 DevOps 密钥管理与「Agent 凭据安全」结合是其本期上榜的主要新增叙事。

### 8. cursor/plugins

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/cursor/plugins |
| 简介 | Cursor plugin specification and official plugins |
| 语言 | TypeScript |
| 总 Star | 21,629 |
| 今日新增 | 279 stars today |
| 标签 | Cursor、插件规范、开发工具、TypeScript、IDE |

Cursor 编辑器的插件规范与官方插件仓库。是本期唯一从上期（第 5 名）留存的项目，名次后退三位、日增 279 星，仍是大厂官方生态席位里最有持续性的一个。

### 9. ChromeDevTools/chrome-devtools-mcp

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/ChromeDevTools/chrome-devtools-mcp |
| 简介 | Chrome DevTools for coding agents |
| 语言 | TypeScript |
| 总 Star | 60,565 |
| 今日新增 | 156 stars today |
| 标签 | MCP、Chrome DevTools、AI Agent、调试工具、TypeScript |

由 Chrome DevTools 官方团队维护的 MCP 服务，把浏览器调试能力暴露给编码智能体。总星 6 万、日增 156，代表「官方工具链主动适配 Agent」这条线正在成为稳定上榜人群。

### 10. TauricResearch/TradingAgents

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/TauricResearch/TradingAgents |
| 简介 | TradingAgents: Towards Agentic Finance Research |
| 语言 | TypeScript |
| 总 Star | 125,024 |
| 今日新增 | 212 stars today |
| 标签 | 金融、多智能体、LLM、量化研究、TypeScript |

用多智能体协作做金融研究与交易决策的开源框架，总星已达 12.5 万。日增 212 星，是本期唯一垂直金融方向的席位，「Agent + 专业领域」的落地叙事仍是榜单常青主题。

## 观察

- **四期冻结被打破，规模腰斩**：上期 16 席只留 `cursor/plugins` 一席，15 席掉榜；页面 `Box-row` 从 16 收缩到 10。这类整体换血在近期榜单里罕见，说明 daily 滑动 24 小时窗口内的增量分布发生了结构性变化，而非个别项目波动。
- **日增总量骤降约 77%**：2,244 星 vs 上期 9,603 星。上期前十多数为 500–1,400 星量级的成熟技能包项目，本期最高仅 743 星，且第 2 名 bitcoin 只有 47 星——总量下滑主要由榜单更替造成，而非单一项目退潮。
- **名次与增量再度脱钩**：`bitcoin/bitcoin` 以 47 星排第 2，`ciencia-da-computacao` 以 58 星排第 5；反向看，`openworker`（291）与 `cursor/plugins`（279）日增接近却分列 4、8 名。榜单排序并非单纯按当日增量。
- **TypeScript 占据半数**：10 席中 5 席为 TypeScript（openui、infisical、cursor/plugins、chrome-devtools-mcp、TradingAgents），且多为官方团队或标准化项目，与上期以 Python / Shell 技能包为主的构成形成鲜明对照。
- **官方生态入场明显**：Cursor、Chrome DevTools 官方团队、Infisical 三家均为组织仓库；生成式 UI 标准、MCP 调试、Agent 凭据三条线共同指向「把能力以标准接口提供给智能体」。
- **时效说明**：GitHub Trending daily 为滑动 24 小时窗口，本期于北京时间 12-05 凌晨抓取，按数据归属日标注为 2026-12-04；各项目「今日新增」为抓取时页面的当日增量，不等于自然日精确计数。`andrewyng/openworker` 页面简介为空，已依据 README 补全并明确标注推测来源。
