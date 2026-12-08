# GitHub daily 趋势榜 2026-12-07

## 今日概览

本期共 **16 个项目**，与 GitHub Trending 页面 Box-row 回查数一致，并非解析遗漏。语言分布为 Python 4、C++ 3、TypeScript 3、Rust 2、JavaScript 2、Go 1、Unknown 1（纯链接清单）。上期 12 席留存 10 席，新面孔 6 个：magnitudedev/magnitude、lukasz-madon/awesome-remote-job、flectar/mail、jackwener/OpenCLI、avelino/awesome-go、tt-a1i/archify。

主题仍集中在两条主线：**本地推理**（Strata、basalt、magnitude、unsloth、omlx 五席）与 **Agent 工具链**（icm-architect、openui、chrome-devtools-mcp、OpenCLI、archify、Decepticon 六席）。其余为凭据安全（Infisical）、两份精选清单和比特币基础设施。

日增合计 **13,164 星**，较 12-06 的 8,275 增长约 59%；增量头名 Strata +2,852 同时排第 2，但第 10 名的 awesome-remote-job 单日 +1,780，排序与日增继续脱钩。

## 重点项目

### 1. RinDig/icm-architect

| 字段 | 内容 |
|------|------|
| 项目名称 | RinDig/icm-architect |
| 地址 | https://github.com/RinDig/icm-architect |
| 简介 | Agent skill: design any process, idea, or problem into an ICM workspace (folder structure as agent architecture), or restructure an existing folder into one |
| 主要语言 | Python |
| 总 Star | 8,845 |
| 每日新增 star | +1,293 |
| 标签 | Python / Agent / Skill / 架构设计 / 目录结构 |

把流程、想法或问题组织成 ICM 工作区的 Agent Skill，也能反向重构已有目录。本期 +1,293 星登顶，但仓库最后推送仍停在 10-24（约 44 天），热度主要来自传播而非近期代码更新。

### 2. Niko1221/Strata

| 字段 | 内容 |
|------|------|
| 项目名称 | Niko1221/Strata |
| 地址 | https://github.com/Niko1221/Strata |
| 简介 | Big AI models on any consumer hardware: one-click install for Windows / Linux / Mac. Strata inference engine supports all Intel, AMD, Nvidia and Apple hardware. |
| 主要语言 | C++ |
| 总 Star | 56,245 |
| 每日新增 star | +2,852 |
| 标签 | C++ / LLM推理 / 本地部署 / 跨平台 / 推理引擎 |

主打在消费级硬件上一键运行大模型的推理引擎，覆盖 Intel、AMD、NVIDIA 与 Apple 四类硬件。本期 +2,852 星为全榜增量第一，较上期 +1,170 翻倍，是“本地推理”主线的最强信号。

### 3. bitcoin/bitcoin

| 字段 | 内容 |
|------|------|
| 项目名称 | bitcoin/bitcoin |
| 地址 | https://github.com/bitcoin/bitcoin |
| 简介 | Bitcoin Core integration/staging tree |
| 主要语言 | C++ |
| 总 Star | 92,070 |
| 每日新增 star | +573 |
| 标签 | C++ / 区块链 / 比特币 / 基础设施 / 金融 |

Bitcoin Core 的集成与暂存主树，长期在榜的基础设施级项目。本期 +573 星，较上期 +276 翻倍，是当日少数与 AI 主线无关的老牌项目。

### 4. thesysdev/openui

| 字段 | 内容 |
|------|------|
| 项目名称 | thesysdev/openui |
| 地址 | https://github.com/thesysdev/openui |
| 简介 | The Open Standard for Generative UI |
| 主要语言 | TypeScript |
| 总 Star | 20,613 |
| 每日新增 star | +1,306 |
| 标签 | TypeScript / 生成式UI / 开放标准 / 前端 / Agent |

试图为生成式 UI 建立开放标准，让 Agent 输出的界面有统一协议。本期 +1,306 星（上期 +1,056），连续两期保持千星级增量，是 Agent 工具链里最受关注的标准层项目。

### 5. Infisical/infisical

| 字段 | 内容 |
|------|------|
| 项目名称 | Infisical/infisical |
| 地址 | https://github.com/Infisical/infisical |
| 简介 | Infisical is the open-source platform for securing secrets, certificates, access, and AI Agents. |
| 主要语言 | TypeScript |
| 总 Star | 33,086 |
| 每日新增 star | +582 |
| 标签 | TypeScript / 密钥管理 / 安全 / 证书 / Agent |

开源平台，统一管理密钥、证书与访问权限，并把 AI Agent 纳入凭据治理范围。本期 +582 星（上期约 +500 量级），在 Agent 爆发期承接“Agent 也需要凭证”的安全需求。

### 6. jesdga95/basalt

| 字段 | 内容 |
|------|------|
| 项目名称 | jesdga95/basalt |
| 地址 | https://github.com/jesdga95/basalt |
| 简介 | Local inference engine optimized for NVIDIA Blackwell |
| 主要语言 | C++ |
| 总 Star | 4,038 |
| 每日新增 star | +523 |
| 标签 | C++ / LLM推理 / NVIDIA / Blackwell / 本地部署 |

针对 NVIDIA Blackwell 架构优化的本地推理引擎，走的是“按具体硬件代际做深”的路线。本期 +523 星，与 Strata 的通用跨硬件方案形成互补。

### 7. magnitudedev/magnitude

| 字段 | 内容 |
|------|------|
| 项目名称 | magnitudedev/magnitude |
| 地址 | https://github.com/magnitudedev/magnitude |
| 简介 | Open source inference engine that spreads models across your GPU, RAM, and SSD so they run on everyday Macs and PCs. Works on Apple Silicon, NVIDIA, AMD, Intel, or just a CPU. |
| 主要语言 | Rust |
| 总 Star | 11,801 |
| 每日新增 star | +1,026 |
| 标签 | Rust / LLM推理 / 异构计算 / SSD缓存 / 本地部署 |

把模型权重分摊到 GPU、内存与 SSD 的开源推理引擎，目标是在普通 Mac/PC 上跑大模型，且纯 CPU 也能工作。本期新进榜即 +1,026 星，是本地推理赛道的新增量来源。

### 8. unslothai/unsloth

| 字段 | 内容 |
|------|------|
| 项目名称 | unslothai/unsloth |
| 地址 | https://github.com/unslothai/unsloth |
| 简介 | Local UI to run and train LLMs and diffusion models. Supports GGUF, MLX, Qwen4, DeepSeek-V4.1, MiniMax-H3, Gemma 4, FLUX and more. |
| 主要语言 | Python |
| 总 Star | 82,125 |
| 每日新增 star | +483 |
| 标签 | Python / LLM训练 / 本地UI / GGUF / 扩散模型 |

本地运行与训练大模型及扩散模型的统一 UI，覆盖 GGUF、MLX 与多款新模型格式。本期 +483 星，作为该赛道的老牌项目，仍稳定留在榜上。

### 9. jundot/omlx

| 字段 | 内容 |
|------|------|
| 项目名称 | jundot/omlx |
| 地址 | https://github.com/jundot/omlx |
| 简介 | LLM inference server with continuous batching & SSD caching for Apple Silicon — managed from the macOS menu bar |
| 主要语言 | Python |
| 总 Star | 25,019 |
| 每日新增 star | +305 |
| 标签 | Python / LLM推理 / Apple Silicon / SSD缓存 / 本地部署 |

面向 Apple Silicon 的推理服务器，用连续批处理与 SSD 缓存缓解显存压力，并从 macOS 菜单栏管理。本期 +305 星，较上期基本持平，热度稳定但未放大。

### 10. lukasz-madon/awesome-remote-job

| 字段 | 内容 |
|------|------|
| 项目名称 | lukasz-madon/awesome-remote-job |
| 地址 | https://github.com/lukasz-madon/awesome-remote-job |
| 简介 | A curated list of awesome remote jobs and resources. Inspired by https://github.com/vinta/awesome-python |
| 主要语言 | Unknown |
| 总 Star | 54,292 |
| 每日新增 star | +1,780 |
| 标签 | 资源清单 / 远程工作 / 求职 / 社区维护 / 开源 |

老牌远程工作与资源精选清单，本身不依赖代码更新。本期 +1,780 星位列增量第二却只排第 10，仓库最后推送停在 9-21（约 77 天），属于典型的外部事件驱动型回流。

### 11. flectar/mail

| 字段 | 内容 |
|------|------|
| 项目名称 | flectar/mail |
| 地址 | https://github.com/flectar/mail |
| 简介 | Built from the ground up for speed. Flectar Mail delivers native performance, instant startup, and about 20 MB of private memory at idle. |
| 主要语言 | Rust |
| 总 Star | 3,020 |
| 每日新增 star | +270 |
| 标签 | Rust / 邮件客户端 / 桌面应用 / 性能 / 低内存 |

以性能为卖点的原生邮件客户端，宣称瞬时启动、空闲私有内存约 20 MB。本期新进榜 +270 星，是榜单里少见的非 AI 桌面应用。

### 12. jackwener/OpenCLI

| 字段 | 内容 |
|------|------|
| 项目名称 | jackwener/OpenCLI |
| 地址 | https://github.com/jackwener/OpenCLI |
| 简介 | Make Any Website into CLI & Use your logged-in browser by AI agent. |
| 主要语言 | JavaScript |
| 总 Star | 32,204 |
| 每日新增 star | +124 |
| 标签 | JavaScript / CLI / Agent / 浏览器自动化 / 开发工具 |

把任意网站转成命令行工具，并让 Agent 复用用户已登录的浏览器会话。本期新进榜但仅 +124 星，是当日增量最低的项目之一。

### 13. ChromeDevTools/chrome-devtools-mcp

| 字段 | 内容 |
|------|------|
| 项目名称 | ChromeDevTools/chrome-devtools-mcp |
| 地址 | https://github.com/ChromeDevTools/chrome-devtools-mcp |
| 简介 | Chrome DevTools for coding agents |
| 主要语言 | TypeScript |
| 总 Star | 61,775 |
| 每日新增 star | +432 |
| 标签 | TypeScript / MCP / 开发者工具 / Chrome / Agent |

Chrome DevTools 官方的 MCP 服务，把浏览器调试能力交给编码 Agent 调用。本期 +432 星，仓库 12-07 仍有推送，是 Agent 工具链中少数由官方团队维护的项目。

### 14. avelino/awesome-go

| 字段 | 内容 |
|------|------|
| 项目名称 | avelino/awesome-go |
| 地址 | https://github.com/avelino/awesome-go |
| 简介 | A curated list of awesome Go frameworks, libraries and software |
| 主要语言 | Go |
| 总 Star | 198,208 |
| 每日新增 star | +219 |
| 标签 | 资源清单 / Go / 框架 / 库 / 社区维护 |

Go 生态最知名的精选清单，总星数接近 20 万。本期新进榜 +219 星，与 awesome-remote-job 一起构成当日两份清单类项目。

### 15. tt-a1i/archify

| 字段 | 内容 |
|------|------|
| 项目名称 | tt-a1i/archify |
| 地址 | https://github.com/tt-a1i/archify |
| 简介 | Turn any idea, plan, or codebase into an interactive diagram or one-page answer: 10 diagram types, Architecture Diagnosis, Story video and PR walkthroughs. An Agent Skill for Claude Code, Codex, Cursor and more. |
| 主要语言 | JavaScript |
| 总 Star | 105,471 |
| 每日新增 star | +712 |
| 标签 | JavaScript / Agent / Skill / 可视化 / 架构诊断 |

把想法、计划或代码库转成交互式图表与一页式回答的 Agent Skill，支持 10 种图型、架构诊断与 PR 讲解。本期新进榜即 +712 星，总星数已超 10 万，是 Agent Skill 类项目里体量最大的一个。

### 16. BitterSecurity/Decepticon

| 字段 | 内容 |
|------|------|
| 项目名称 | BitterSecurity/Decepticon |
| 地址 | https://github.com/BitterSecurity/Decepticon |
| 简介 | Autonomous Hacking Agent for Red Team |
| 主要语言 | Python |
| 总 Star | 8,543 |
| 每日新增 star | +684 |
| 标签 | Python / 安全 / 红队 / Agent / 自动化渗透 |

面向红队的自动化渗透攻击 Agent。本期 +684 星（上期仅 +73），增量放大近十倍，是安全自动化方向当日最明显的异动。

## 观察

- **本地推理扩到五席**：Strata（+2,852）、magnitude（+1,026）、basalt（+523）、unsloth（+483）、omlx（+305）合计 +5,189 星，占全榜日增约 39%。新进榜的 magnitude 把模型分摊到 GPU/内存/SSD，与 Strata 的跨硬件一键安装、basalt 的 Blackwell 专项优化构成三条不同路径。
- **Agent Skill 成为独立品类**：icm-architect（目录结构）、archify（架构图与 PR 讲解）都是把工作方法封装成 Skill，配合 openui 的生成式 UI 标准、chrome-devtools-mcp 的调试器接入、OpenCLI 的浏览器复用，Agent 工具链从“调用模型”继续向“封装工作流”延伸。
- **高增量与低活跃度并存**：第 10 名 awesome-remote-job +1,780 星但最后推送停在 9-21，榜首 icm-architect +1,293 星且最后推送停在 10-24，说明 Trending 排名由短期传播驱动，不能等同于代码活跃度。
- **时效提示**：awesome-remote-job 停更约 77 天、icm-architect 约 44 天、awesome-go 停更于 12-06；其余 13 个项目在 12-07 至 12-08 间均有推送。
