# GitHub daily 趋势榜 2026-12-08

## 今日概览

本期共 **21 个项目**，与 GitHub Trending 页面 Box-row 回查数（21）一致，并非解析遗漏。语言分布为 Go 6、Python 5、TypeScript 3、JavaScript 3、C++ 2、Java 1、Rust 1。上期 16 席留存 8 席，新面孔 13 个：chrome-devtools-mcp、helm、ruflo、prettier、fluxcd、elasticsearch、node、magnitude、basalt、harbor、prometheus、loki、openworker。

主题明显向两条线集中：**Agent 工具链**（chrome-devtools-mcp、icm-architect、ruflo、openui、Decepticon、OpenCLI、openworker）与 **本地推理**（magnitude、basalt、unsloth，加上教程类的 ai-engineering-from-scratch）。另一条稳定基本盘是 Go 云原生与可观测性：helm、fluxcd、rancher、harbor、prometheus、loki 六席。

日增合计 **7,925 星**，较 12-07 的 13,164 下降约 40%。增量头名 icm-architect +1,709 星只排第 3，magnitude +1,409 星排第 11，openui +1,187 星排第 8，排名与日增继续脱钩；榜首 chrome-devtools-mcp 仅 +398 星。

## 重点项目

### 1. ChromeDevTools/chrome-devtools-mcp

| 字段 | 内容 |
|------|------|
| 项目名称 | ChromeDevTools/chrome-devtools-mcp |
| 地址 | https://github.com/ChromeDevTools/chrome-devtools-mcp |
| 简介 | Chrome DevTools for coding agents |
| 主要语言 | TypeScript |
| 总 Star | 62,286 |
| 每日新增 star | 398 stars today |
| 标签 | TypeScript / MCP / 开发者工具 / 浏览器自动化 / Agent |

把 Chrome DevTools 的调试能力封装成 MCP 服务，供编码 Agent 直接读取页面、网络与运行时状态。本期 +398 星留在榜首，反映“让 Agent 看见浏览器内部”的工具链需求仍在持续。

### 2. helm/helm

| 字段 | 内容 |
|------|------|
| 项目名称 | helm/helm |
| 地址 | https://github.com/helm/helm |
| 简介 | The Kubernetes Package Manager |
| 主要语言 | Go |
| 总 Star | 30,743 |
| 每日新增 star | 23 stars today |
| 标签 | Go / Kubernetes / 包管理 / 基础设施 / DevOps |

Kubernetes 的事实标准包管理器，用 Chart 统一应用的打包、版本与发布。日增仅 +23 星，属于长期存量项目的基础流量，本期靠榜单整体换血后留下的稳定席位。

### 3. RinDig/icm-architect

| 字段 | 内容 |
|------|------|
| 项目名称 | RinDig/icm-architect |
| 地址 | https://github.com/RinDig/icm-architect |
| 简介 | Agent skill: design any process, idea, or problem into an ICM workspace (folder structure as agent architecture), or restructure an existing folder into one |
| 主要语言 | Python |
| 总 Star | 10,084 |
| 每日新增 star | 1,709 stars today |
| 标签 | Python / Agent / Skill / 架构设计 / 工作流 |

把任意流程或想法转换为 ICM 工作区目录结构的 Agent Skill，也可反向重构已有目录。单日 +1,709 星为全榜增量第一，但仓库最后推送停在 10-24，热度主要来自传播而非近期代码活跃。

### 4. ruvnet/ruflo

| 字段 | 内容 |
|------|------|
| 项目名称 | ruvnet/ruflo |
| 地址 | https://github.com/ruvnet/ruflo |
| 简介 | 🌊 The original agent harness. Deploy intelligent multi-player swarms, coordinate autonomous workflows, and build conversational AI systems. Features adaptive memory, self-learning intelligence, federation, vector RAG integration, and native Claude Code / Codex / Hermes and many more Integrated |
| 主要语言 | TypeScript |
| 总 Star | 83,435 |
| 每日新增 star | 129 stars today |
| 标签 | TypeScript / Agent / 多智能体 / RAG / 工作流 |

多智能体编排框架，支持 swarm 协作、自适应记忆、向量 RAG 集成及 Claude Code / Codex 等原生接入。83k 星体量下仍有 +129 星，说明多 Agent 编排仍是持续关注方向。

### 5. prettier/prettier

| 字段 | 内容 |
|------|------|
| 项目名称 | prettier/prettier |
| 地址 | https://github.com/prettier/prettier |
| 简介 | Prettier is an opinionated code formatter. |
| 主要语言 | JavaScript |
| 总 Star | 52,699 |
| 每日新增 star | 19 stars today |
| 标签 | JavaScript / 代码格式化 / 前端 / 开发工具 / 开源 |

有明确风格主张的代码格式化工具，覆盖 JavaScript、TypeScript、CSS 等主流前端语言。本期 +19 星，属于长期榜单常客的低波动席位。

### 6. fluxcd/flux2

| 字段 | 内容 |
|------|------|
| 项目名称 | fluxcd/flux2 |
| 地址 | https://github.com/fluxcd/flux2 |
| 简介 | Open and extensible continuous delivery solution for Kubernetes. Powered by GitOps Toolkit. |
| 主要语言 | Go |
| 总 Star | 8,715 |
| 每日新增 star | 13 stars today |
| 标签 | Go / GitOps / 持续交付 / Kubernetes / 基础设施 |

基于 GitOps Toolkit 的 Kubernetes 持续交付系统，以 Git 仓库作为部署状态的唯一事实源。日增 +13 星，与 Helm 一同代表本期榜单中的传统云原生基本盘。

### 7. rohitg00/ai-engineering-from-scratch

| 字段 | 内容 |
|------|------|
| 项目名称 | rohitg00/ai-engineering-from-scratch |
| 地址 | https://github.com/rohitg00/ai-engineering-from-scratch |
| 简介 | Learn AI Engineering! Learn it. Build it. Ship it for others. |
| 主要语言 | Python |
| 总 Star | 82,439 |
| 每日新增 star | 219 stars today |
| 标签 | Python / AI工程 / 教程 / LLM / 开源课程 |

从零学习 AI 工程的实践型教程仓库，强调动手构建并交付可用系统。82k 星的项目本期再获 +219 星，显示入门到落地的学习材料仍有稳定需求。

### 8. thesysdev/openui

| 字段 | 内容 |
|------|------|
| 项目名称 | thesysdev/openui |
| 地址 | https://github.com/thesysdev/openui |
| 简介 | The Open Standard for Generative UI |
| 主要语言 | TypeScript |
| 总 Star | 21,589 |
| 每日新增 star | 1,187 stars today |
| 标签 | TypeScript / 生成式UI / 开放标准 / 前端 / LLM |

面向生成式 UI 的开放标准，试图统一模型输出与界面组件之间的协议。本期 +1,187 星位列增量第三，是“模型生成界面”方向最明显的集中关注。

### 9. elastic/elasticsearch

| 字段 | 内容 |
|------|------|
| 项目名称 | elastic/elasticsearch |
| 地址 | https://github.com/elastic/elasticsearch |
| 简介 | Free and Open Source, Distributed, RESTful Search Engine |
| 主要语言 | Java |
| 总 Star | 79,111 |
| 每日新增 star | 18 stars today |
| 标签 | Java / 搜索引擎 / 数据库 / 分布式 / 可观测性 |

分布式 RESTful 搜索与分析引擎，长期承担日志检索与向量检索底座。本期 +18 星，属于基础设施类的稳态流量。

### 10. nodejs/node

| 字段 | 内容 |
|------|------|
| 项目名称 | nodejs/node |
| 地址 | https://github.com/nodejs/node |
| 简介 | Node.js JavaScript runtime ✨🐢🚀✨ |
| 主要语言 | JavaScript |
| 总 Star | 123,754 |
| 每日新增 star | 45 stars today |
| 标签 | JavaScript / 运行时 / 后端 / 基础设施 / 开源 |

Node.js 官方运行时仓库，是 JavaScript 服务端生态的核心。本期 +45 星，榜单中出现说明当日趋势榜并非只由 AI 项目占据。

### 11. magnitudedev/magnitude

| 字段 | 内容 |
|------|------|
| 项目名称 | magnitudedev/magnitude |
| 地址 | https://github.com/magnitudedev/magnitude |
| 简介 | Open source inference engine that spreads models across your GPU, RAM, and SSD so they run on everyday Macs and PCs. Works on Apple Silicon, NVIDIA, AMD, Intel, or just a CPU. |
| 主要语言 | Rust |
| 总 Star | 13,193 |
| 每日新增 star | 1,409 stars today |
| 标签 | Rust / 本地推理 / GPU / LLM / 跨平台 |

把模型权重分摊到 GPU、内存和 SSD 的开源推理引擎，目标是让普通 Mac 与 PC 也能运行大模型。本期 +1,409 星排增量第二，且仓库当日仍在推送，属于热度与活跃度同步的项目。

### 12. BitterSecurity/Decepticon

| 字段 | 内容 |
|------|------|
| 项目名称 | BitterSecurity/Decepticon |
| 地址 | https://github.com/BitterSecurity/Decepticon |
| 简介 | Autonomous Hacking Agent for Red Team |
| 主要语言 | Python |
| 总 Star | 9,244 |
| 每日新增 star | 714 stars today |
| 标签 | Python / 安全 / 红队 / Agent / 自动化 |

面向红队的自动化渗透攻击 Agent，把攻击链环节编排成可执行流程。本期 +714 星，较上期 +684 星继续小幅走高，安全自动化是当日少数连续升温的方向。

### 13. unslothai/unsloth

| 字段 | 内容 |
|------|------|
| 项目名称 | unslothai/unsloth |
| 地址 | https://github.com/unslothai/unsloth |
| 简介 | Local UI to run and train LLMs and diffusion models. Supports GGUF, MLX, Qwen4, DeepSeek-V4.1, MiniMax-H3, Gemma 4, FLUX and more. |
| 主要语言 | Python |
| 总 Star | 82,566 |
| 每日新增 star | 465 stars today |
| 标签 | Python / LLM / 模型训练 / 本地推理 / GGUF |

本地运行与训练大模型、扩散模型的 UI，覆盖 GGUF、MLX 以及 Qwen、DeepSeek、Gemma、FLUX 等模型族。+465 星延续了本地推理方向的稳定关注。

### 14. rancher/rancher

| 字段 | 内容 |
|------|------|
| 项目名称 | rancher/rancher |
| 地址 | https://github.com/rancher/rancher |
| 简介 | Complete container management platform |
| 主要语言 | Go |
| 总 Star | 26,228 |
| 每日新增 star | 14 stars today |
| 标签 | Go / Kubernetes / 容器管理 / 基础设施 / 平台工程 |

完整的容器管理平台，提供多集群 Kubernetes 的统一纳管入口。日增 +14 星，与 Helm、Flux、Harbor 一同构成本期六席 Go 云原生项目。

### 15. goharbor/harbor

| 字段 | 内容 |
|------|------|
| 项目名称 | goharbor/harbor |
| 地址 | https://github.com/goharbor/harbor |
| 简介 | Harbor is a CNCF graduated open-source container registry to manage container images and other OCI artifacts securely with policies, role-based access control, vulnerability scans and signing. |
| 主要语言 | Go |
| 总 Star | 30,051 |
| 每日新增 star | 24 stars today |
| 标签 | Go / 容器镜像 / 制品仓库 / CNCF / 安全 |

CNCF 毕业项目，提供带策略、权限、漏洞扫描与签名的 OCI 制品仓库。本期 +24 星，属于容器供应链安全方向的基础席位。

### 16. zeux/meshoptimizer

| 字段 | 内容 |
|------|------|
| 项目名称 | zeux/meshoptimizer |
| 地址 | https://github.com/zeux/meshoptimizer |
| 简介 | Mesh optimization library that makes meshes smaller and faster to render |
| 主要语言 | C++ |
| 总 Star | 9,325 |
| 每日新增 star | 27 stars today |
| 标签 | C++ / 图形 / 性能优化 / 网格压缩 / 库 |

用于压缩网格数据并加快渲染速度的图形优化库，常见于 WebGL 与实时 3D 场景。本期 +27 星，是榜单中少见的纯图形底层项目。

### 17. jesdga95/basalt

| 字段 | 内容 |
|------|------|
| 项目名称 | jesdga95/basalt |
| 地址 | https://github.com/jesdga95/basalt |
| 简介 | Local inference engine optimized for NVIDIA Blackwell |
| 主要语言 | C++ |
| 总 Star | 4,625 |
| 每日新增 star | 618 stars today |
| 标签 | C++ / 本地推理 / NVIDIA / 性能优化 / LLM |

针对 NVIDIA Blackwell 架构做专门优化的本地推理引擎。本期 +618 星且仓库在 12-08 仍有推送，与 magnitude 一起把“本地推理”推成当日第二大主题。

### 18. prometheus/prometheus

| 字段 | 内容 |
|------|------|
| 项目名称 | prometheus/prometheus |
| 地址 | https://github.com/prometheus/prometheus |
| 简介 | The Prometheus monitoring system and time series database. |
| 主要语言 | Go |
| 总 Star | 68,416 |
| 每日新增 star | 43 stars today |
| 标签 | Go / 监控 / 时序数据库 / 可观测性 / 基础设施 |

监控系统与时序数据库的事实标准，以拉取式指标采集和 PromQL 查询著称。本期 +43 星，是可观测性阵营的稳态席位。

### 19. grafana/loki

| 字段 | 内容 |
|------|------|
| 项目名称 | grafana/loki |
| 地址 | https://github.com/grafana/loki |
| 简介 | Like Prometheus, but for logs. |
| 主要语言 | Go |
| 总 Star | 29,537 |
| 每日新增 star | 29 stars today |
| 标签 | Go / 日志系统 / 可观测性 / 时序 / 基础设施 |

类似 Prometheus 思路的日志聚合系统，主打按标签索引与低成本存储。日增 +29 星，与 Prometheus 同日上榜，反映可观测性栈仍是基础流量来源。

### 20. jackwener/OpenCLI

| 字段 | 内容 |
|------|------|
| 项目名称 | jackwener/OpenCLI |
| 地址 | https://github.com/jackwener/OpenCLI |
| 简介 | Make Any Website your CLI & automate your logged-in Chrome for AI agents (Claude Code, Cursor, MCP). 170+ built-in site adapters + general browser primitives. |
| 主要语言 | JavaScript |
| 总 Star | 32,801 |
| 每日新增 star | 575 stars today |
| 标签 | JavaScript / 浏览器自动化 / CLI / Agent / MCP |

把任意网站变成 CLI，并复用已登录的 Chrome 供 Claude Code、Cursor 等 Agent 调用，内置 170 多个站点适配器。本期 +575 星，说明“复用真人登录态”的浏览器自动化方案正在获得关注。

### 21. andrewyng/openworker

| 字段 | 内容 |
|------|------|
| 项目名称 | andrewyng/openworker |
| 地址 | https://github.com/andrewyng/openworker |
| 简介 | Unknown |
| 主要语言 | Python |
| 总 Star | 22,212 |
| 每日新增 star | 247 stars today |
| 标签 | Python / Agent / 自动化 / 生产力 / 开源 |

仓库简介及 GitHub API 描述均为空，从名称与所属组织推测是与开放工作助手/Agent 相关的实验项目，简介来自推测。本期 +247 星且 12-07 有推送，说明信息不完整也未妨碍短期传播。

## 观察

- **本地推理三席合流**：magnitude（+1,409）、basalt（+618）、unsloth（+465）合计 +2,492 星，占全榜日增约 31%。三者路径不同：跨 GPU/内存/SSD 分摊、Blackwell 专项优化、本地训练与推理 UI，但都指向“把模型放到自己的机器上”。
- **Agent 从调用模型转向封装工作流**：icm-architect 把工作方法固化为目录结构，openui 试图定义生成式 UI 标准，OpenCLI 复用已登录浏览器，chrome-devtools-mcp 把调试器暴露给 Agent。工具类项目的竞争点正在从模型能力转向可复用的上下文与操作面。
- **高增量与低活跃度并存**：增量第一的 icm-architect 最后推送停在 10-24（约 45 天），本期新进榜；相比之下 magnitude 与 basalt 在 12-08 仍有推送。Trending 的短期排名不能等同于代码活跃度。
- **传统基础设施仍占三成**：六席 Go 项目（helm、fluxcd、rancher、harbor、prometheus、loki）日增合计仅 142 星，但席位稳定，说明榜单同时保留了工程基本盘与当日热点两类信号。
- **数据完整性**：andrewyng/openworker 的 GitHub 简介与页面描述均为空，已在简评中明确标注“简介来自推测”；其余 20 项简介均直接取自抓取页面。
