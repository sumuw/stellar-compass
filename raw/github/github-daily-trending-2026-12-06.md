# GitHub daily 趋势榜 2026-12-06

## 今日概览

本期共 **12 个项目**（与 GitHub Trending 页面 Box-row 回查数一致，并非解析遗漏），语言分布为 Python 5、TypeScript 4、C++ 3；四席为新面孔（andrewyng/openworker、jesdga95/basalt、RinDig/icm-architect、BitterSecurity/Decepticon），其余 8 席来自 12-05 榜单。

主题高度集中在两条线：一是**本地推理**（Strata、omlx、basalt、unsloth 四席），二是 **Agent 工具与标准**（icm-architect、chrome-devtools-mcp、openui、Decepticon 四席）。安全/凭据管理有 Infisical 一席，另有 bitcoin 作为唯一的老牌基础设施项目。

日增合计 **8,275 星**，较 12-05 的 6,931 增长约 19%；但排序与日增继续脱钩：增量第一的 icm-architect（+2,723）只排第 8，第二的 openui（+1,056）排第 10，榜首 Strata 为 +1,170。

## 重点项目

### 1. Niko1221/Strata

| 字段 | 内容 |
|------|------|
| 项目名称 | Niko1221/Strata |
| 地址 | https://github.com/Niko1221/Strata |
| 简介 | Big AI models on any consumer hardware: one-click install for Windows / Linux / Mac. Strata inference engine supports all Intel, AMD, Nvidia and Apple hardware. |
| 主要语言 | C++ |
| 总 Star | 53,925 |
| 每日新增 star | +1,170 |
| 标签 | C++ / LLM推理 / 本地部署 / 跨平台 / 推理引擎 |

主打“一键在消费级硬件跑大模型”，一套引擎覆盖 Intel、AMD、NVIDIA 与 Apple 四大硬件阵营。本期 +1,170 星登顶，仓库 12-05 仍有推送，本地推理赛道热度延续。

### 2. bitcoin/bitcoin

| 字段 | 内容 |
|------|------|
| 项目名称 | bitcoin/bitcoin |
| 地址 | https://github.com/bitcoin/bitcoin |
| 简介 | Bitcoin Core integration/staging tree |
| 主要语言 | C++ |
| 总 Star | 91,702 |
| 每日新增 star | +276 |
| 标签 | C++ / 区块链 / 比特币 / 基础设施 / 金融 |

Bitcoin Core 的开发与集成主树，属于长期在榜的基础设施级项目。本期 +276 星，与当日 AI 主导的榜单主题无关，更像事件驱动的关注回流。

### 3. andrewyng/openworker

| 字段 | 内容 |
|------|------|
| 项目名称 | andrewyng/openworker |
| 地址 | https://github.com/andrewyng/openworker |
| 简介 | 桌面端 AI 工作助手（OpenWorker Desktop App）与 Harness SDK：可调用云端或本地模型、按权限批准 Agent 操作；Trending 页面未提供简介，此条简介来自仓库 README。 |
| 主要语言 | Python |
| 总 Star | 21,381 |
| 每日新增 star | +427 |
| 标签 | Python / Agent / 桌面应用 / SDK / 本地模型 |

Andrew Ng 团队的桌面版“AI 同事”，兼具开箱即用的桌面应用与可自建 Agent 应用的 Harness SDK。+427 星首次进入本榜，是本期四个新面孔中星数最高的一个。

### 4. jundot/omlx

| 字段 | 内容 |
|------|------|
| 项目名称 | jundot/omlx |
| 地址 | https://github.com/jundot/omlx |
| 简介 | LLM inference server with continuous batching & SSD caching for Apple Silicon — managed from the macOS menu bar |
| 主要语言 | Python |
| 总 Star | 24,763 |
| 每日新增 star | +306 |
| 标签 | Python / LLM推理 / Apple Silicon / SSD缓存 / 本地部署 |

面向 Apple Silicon 的 LLM 推理服务器，用连续批处理与 SSD 缓存缓解显存压力，并从 macOS 菜单栏直接管理。+306 星，与 Strata 一起构成本期“把大模型塞进个人电脑”的双主线。

### 5. jesdga95/basalt

| 字段 | 内容 |
|------|------|
| 项目名称 | jesdga95/basalt |
| 地址 | https://github.com/jesdga95/basalt |
| 简介 | Local inference engine optimized for NVIDIA Blackwell |
| 主要语言 | C++ |
| 总 Star | 3,425 |
| 每日新增 star | +304 |
| 标签 | C++ / 本地推理 / NVIDIA Blackwell / 硬件加速 / 推理引擎 |

专为 NVIDIA Blackwell 架构优化的本地推理引擎，总星数仅 3,425 却拿到 +304，属于新硬件红利带来的早期关注。仓库 12-07 仍有推送，迭代活跃。

### 6. Infisical/infisical

| 字段 | 内容 |
|------|------|
| 项目名称 | Infisical/infisical |
| 地址 | https://github.com/Infisical/infisical |
| 简介 | Infisical is the open-source platform for securing secrets, certificates, access, and AI Agents. |
| 主要语言 | TypeScript |
| 总 Star | 32,600 |
| 每日新增 star | +702 |
| 标签 | TypeScript / 密钥管理 / 安全 / 证书 / Agent |

开源的密钥、证书与访问管理平台，近期把 AI Agent 凭据也纳入统一管控。+702 星为全榜第三，且从上期留存，说明不是单日脉冲。

### 7. ChromeDevTools/chrome-devtools-mcp

| 字段 | 内容 |
|------|------|
| 项目名称 | ChromeDevTools/chrome-devtools-mcp |
| 地址 | https://github.com/ChromeDevTools/chrome-devtools-mcp |
| 简介 | Chrome DevTools for coding agents |
| 主要语言 | TypeScript |
| 总 Star | 61,354 |
| 每日新增 star | +405 |
| 标签 | TypeScript / MCP / 开发工具 / 浏览器调试 / Agent |

Chrome DevTools 官方 MCP 服务，把浏览器调试能力直接暴露给编码 Agent。+405 星连续在榜，Agent 工具链仍是稳定增量来源。

### 8. RinDig/icm-architect

| 字段 | 内容 |
|------|------|
| 项目名称 | RinDig/icm-architect |
| 地址 | https://github.com/RinDig/icm-architect |
| 简介 | Agent skill: design any process, idea, or problem into an ICM workspace (folder structure as agent architecture), or restructure an existing folder into one |
| 主要语言 | Python |
| 总 Star | 7,334 |
| 每日新增 star | +2,723 |
| 标签 | Python / Agent / Skill / 工作流 / 目录结构 |

把“文件夹结构即 Agent 架构”的 ICM 工作区做成可复用 skill，可设计或重构流程、想法与问题。本期 +2,723 星为全榜增量第一，但仓库最后推送停在 10-24，热度与代码更新明显脱钩，需留意。

### 9. unslothai/unsloth

| 字段 | 内容 |
|------|------|
| 项目名称 | unslothai/unsloth |
| 地址 | https://github.com/unslothai/unsloth |
| 简介 | Local UI to run and train LLMs and diffusion models. Supports GGUF, MLX, Qwen4, DeepSeek-V4.1, MiniMax-H3, Gemma 4, FLUX and more. |
| 主要语言 | Python |
| 总 Star | 81,678 |
| 每日新增 star | +476 |
| 标签 | Python / 微调训练 / LLM / 扩散模型 / 本地UI |

本地运行与微调 LLM、扩散模型的统一界面，支持 GGUF、MLX 及 Qwen4、DeepSeek-V4.1、Gemma 4、FLUX 等新模型。+476 星，是本期留存的老牌训练工具。

### 10. thesysdev/openui

| 字段 | 内容 |
|------|------|
| 项目名称 | thesysdev/openui |
| 地址 | https://github.com/thesysdev/openui |
| 简介 | The Open Standard for Generative UI |
| 主要语言 | TypeScript |
| 总 Star | 19,331 |
| 每日新增 star | +1,056 |
| 标签 | TypeScript / 生成式UI / 前端 / 开放标准 / Agent |

提出生成式 UI 的开放标准，让模型输出的界面组件可跨框架复用。+1,056 星排全榜第二，与 Agent 需要结构化界面的需求形成共振。

### 11. ArnasDon/wacrm

| 字段 | 内容 |
|------|------|
| 项目名称 | ArnasDon/wacrm |
| 地址 | https://github.com/ArnasDon/wacrm |
| 简介 | Self-hostable CRM template for WhatsApp — shared inbox, contacts, sales pipelines, broadcasts, and no-code automations. Fork it, brand it, host it. |
| 主要语言 | TypeScript |
| 总 Star | 3,589 |
| 每日新增 star | +357 |
| 标签 | TypeScript / CRM / WhatsApp / 自托管 / 无代码自动化 |

可自托管的 WhatsApp CRM 模板，共享收件箱、联系人、销售管道、群发与无代码自动化一次给全。+357 星，小基数持续增长，适合看重数据自主的小团队。

### 12. BitterSecurity/Decepticon

| 字段 | 内容 |
|------|------|
| 项目名称 | BitterSecurity/Decepticon |
| 地址 | https://github.com/BitterSecurity/Decepticon |
| 简介 | Autonomous Hacking Agent for Red Team |
| 主要语言 | Python |
| 总 Star | 7,844 |
| 每日新增 star | +73 |
| 标签 | Python / 安全 / 红队 / Agent / 自动化渗透 |

面向红队的自动化攻击 Agent，本期仅 +73 星却仍在榜，说明安全自动化方向有稳定需求。仓库 12-07 有推送，是当日少数当日更新的项目之一。

## 观察

- **本地推理继续挤占榜单**：Strata、omlx、basalt、unsloth 四席合计 +2,256 星，覆盖消费级硬件、Apple Silicon 与 Blackwell 三种不同路径，“按硬件细分做推理引擎”正在取代通用方案的叙事。
- **增量与名次背离扩大**：icm-architect 单日 +2,723 星却排第 8，且其最后推送停在 10-24（约 44 天），提示 Trending 排名受短期传播驱动，不能等同于代码活跃度；反观榜首 Strata 与第 5 名 basalt 均在前一日后有推送。
- **Agent 从“能聊”走向“能操作”**：openworker 提供可批准的桌面 Agent 权限模型、chrome-devtools-mcp 把调试器接入 Agent、openui 试图标准化 Agent 生成的界面，三条不同层次同时上榜。
- **时效提示**：除 icm-architect 外，chrome-devtools-mcp 最后推送为 12-03、openworker 为 12-04、wacrm 为 12-04，其余项目在 12-05 至 12-07 间均有更新。

