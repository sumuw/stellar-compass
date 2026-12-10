# GitHub daily 趋势榜 2026-12-09

## 今日概览

本期共 **12 个项目**，与 GitHub Trending 页面 Box-row 回查数（12）一致，并非解析遗漏。语言分布为 Python 5、TypeScript 2、Rust 1、JavaScript 1、Go 1、Java 1、CSS 1。上期 21 席仅留存 6 席（magnitude、Decepticon、unsloth、ruflo、elasticsearch、rancher），新面孔 6 个：hindsight、context-mode、locally-uncensored、LangBot、sellbird、ai-money-maker-handbook。

榜单几乎被 AI 主题占满：本地推理与训练（magnitude、unsloth、locally-uncensored）、Agent 工具链与记忆（hindsight、ruflo、context-mode、LangBot、Decepticon），以及面向销售的应用型 Agent（sellbird）；非 AI 的两席是长期基本盘 rancher 与 elasticsearch。

日增合计 **6,331 星**，较 12-08 的 7,925 下降约 20%。增量前二 magnitude +1,598、hindsight +1,573 合计贡献约 50%，榜首与增量第一重合，但第 6 名 context-mode 仅 +114 星，长尾仍明显依赖榜单换血。

## 重点项目

### 1. magnitudedev/magnitude

| 字段 | 内容 |
|------|------|
| 项目名称 | magnitudedev/magnitude |
| 地址 | https://github.com/magnitudedev/magnitude |
| 简介 | Open source inference engine that spreads models across your GPU, RAM, and SSD so they run on everyday Macs and PCs. Works on Apple Silicon, NVIDIA, AMD, Intel, or just a CPU. |
| 主要语言 | Rust |
| 总 Star | 14,841 |
| 每日新增 star | 1,598 stars today |
| 标签 | Rust / LLM推理 / 本地部署 / 异构计算 / 开源 |

开源推理引擎把模型跨 GPU、内存与 SSD 分层调度，让普通 Mac 和 PC 也能运行大模型。本期 +1,598 星重回榜首，消费级硬件跑推理的关注度仍在升温。

### 2. BitterSecurity/Decepticon

| 字段 | 内容 |
|------|------|
| 项目名称 | BitterSecurity/Decepticon |
| 地址 | https://github.com/BitterSecurity/Decepticon |
| 简介 | Autonomous Hacking Agent for Red Team |
| 主要语言 | Python |
| 总 Star | 9,968 |
| 每日新增 star | 601 stars today |
| 标签 | Python / 安全 / 红队 / Agent / 自动化 |

面向红队的自主攻击 Agent，把渗透测试中的发现与验证环节自动化。+601 星排第二，是本期榜单中最明确的安全方向信号。

### 3. unslothai/unsloth

| 字段 | 内容 |
|------|------|
| 项目名称 | unslothai/unsloth |
| 地址 | https://github.com/unslothai/unsloth |
| 简介 | Local UI to run and train LLMs and diffusion models. Supports GGUF, MLX, Qwen4, DeepSeek-V4.1, MiniMax-H3, Gemma 4, FLUX and more. |
| 主要语言 | Python |
| 总 Star | 82,879 |
| 每日新增 star | 344 stars today |
| 标签 | Python / LLM训练 / 微调 / GGUF / 本地UI |

提供本地界面运行与训练 LLM 和扩散模型，覆盖 GGUF、MLX、Qwen4、DeepSeek-V4.1 等格式。8 万星存量项目仍保持日均数百星，是本地训练工具的稳定基本盘。

### 4. hindsightai/hindsight

| 字段 | 内容 |
|------|------|
| 项目名称 | hindsightai/hindsight |
| 地址 | https://github.com/hindsightai/hindsight |
| 简介 | Hindsight: Agent Memory That Learns |
| 主要语言 | Python |
| 总 Star | 68,367 |
| 每日新增 star | 1,573 stars today |
| 标签 | Python / Agent / 记忆 / 自学习 / 基础设施 |

主打"会学习的 Agent 记忆"层，为智能体提供可积累的长期记忆能力。单日 +1,573 星紧追榜首，且上期未入榜，是本期最强的新上榜增量信号。

### 5. ruvnet/ruflo

| 字段 | 内容 |
|------|------|
| 项目名称 | ruvnet/ruflo |
| 地址 | https://github.com/ruvnet/ruflo |
| 简介 | 🌊 The original agent harness. Deploy intelligent multi-player swarms, coordinate autonomous workflows, and build conversational AI systems. Features adaptive memory, self-learning intelligence, federation, vector RAG integration, and native Claude Code / Codex / Hermes and many more Integrated |
| 主要语言 | TypeScript |
| 总 Star | 83,814 |
| 每日新增 star | 465 stars today |
| 标签 | TypeScript / Agent / 多智能体 / RAG / 工作流 |

多智能体编排框架，支持 swarm 协作、自适应记忆、向量 RAG 以及 Claude Code / Codex 等原生接入。从上期第 4 滑到第 5 但仍是留存席，83k 星体量下 +465 星说明多 Agent 编排热度未退。

### 6. mksglu/context-mode

| 字段 | 内容 |
|------|------|
| 项目名称 | mksglu/context-mode |
| 地址 | https://github.com/mksglu/context-mode |
| 简介 | Free, local plugin that keeps tool output out of your coding agent's context window. Sandbox and SQLite FTS5 search, 99% fewer bytes in context. Works with Claude Code, Codex, Pi, OMP, OpenCode, Gemini CLI, Copilot CLI and 4 more agents. Zero telemetry. |
| 主要语言 | JavaScript |
| 总 Star | 35,402 |
| 每日新增 star | 114 stars today |
| 标签 | JavaScript / 开发工具 / Agent / 上下文管理 / SQLite |

本地插件把工具输出隔离到沙箱并用 SQLite FTS5 检索，宣称可让上下文占用减少 99%，兼容 Claude Code、Codex、Gemini CLI 等多个编码 Agent。上下文成本是编码 Agent 的共性痛点，本期首次上榜但日增只有 +114 星。

### 7. PurpleDoubleD/locally-uncensored

| 字段 | 内容 |
|------|------|
| 项目名称 | PurpleDoubleD/locally-uncensored |
| 地址 | https://github.com/PurpleDoubleD/locally-uncensored |
| 简介 | The all-in-one local AI studio for your desktop: chat, image and video generation and a coding agent in one free, open source app. Windows and Linux. No Docker, no terminal, no cloud required. |
| 主要语言 | TypeScript |
| 总 Star | 6,347 |
| 每日新增 star | 504 stars today |
| 标签 | TypeScript / 本地AI / 图像生成 / 视频生成 / 桌面应用 |

桌面端一体化本地 AI 工作室，把聊天、图像/视频生成与编码 Agent 收进一个应用，免 Docker、免命令行、不依赖云。+504 星说明零配置的本地多模态方案仍有拉新能力。

### 8. langbot-app/LangBot

| 字段 | 内容 |
|------|------|
| 项目名称 | langbot-app/LangBot |
| 地址 | https://github.com/langbot-app/LangBot |
| 简介 | Production-grade platform for building agentic IM bots - 生产级多平台智能机器人开发平台/ Agent、知识库编排、插件系统 / Bots for Discord / Slack / LINE / Telegram / WeChat(企业微信, 企微智能机器人, 公众号) / 飞书 / 钉钉 / QQ / Matrix e.g. Integrated with ChatGPT(GPT), DeepSeek, Dify, n8n, Langflow, Coze, Claude, Gemini, GLM, Ollama, SiliconFlow, Kimi, openclaw / hermes agent, deerflow |
| 主要语言 | Python |
| 总 Star | 20,631 |
| 每日新增 star | 265 stars today |
| 标签 | Python / 聊天机器人 / 多平台 / 知识库 / 插件系统 |

面向生产环境的多平台 Agent 机器人框架，覆盖 Discord、Telegram、企业微信、飞书、钉钉与 QQ，并支持知识库编排和多家模型接入。中文 IM 生态的机器人方案本期上榜，日增 +265 星。

### 9. ethanplusai/sellbird

| 字段 | 内容 |
|------|------|
| 项目名称 | ethanplusai/sellbird |
| 地址 | https://github.com/ethanplusai/sellbird |
| 简介 | Sellbird (formerly Harvey): the open-source outreach platform that runs on your Claude or ChatGPT plan. Finds companies and decision makers, verifies emails, writes personal cold email, sends it and handles the replies. |
| 主要语言 | Python |
| 总 Star | 9,816 |
| 每日新增 star | 264 stars today |
| 标签 | Python / 销售自动化 / Agent / 邮件 / 开源 |

开源外联平台复用用户已有的 Claude 或 ChatGPT 订阅，完成企业线索发现、邮箱验证、个性化开发信撰写与回复处理。把 Agent 落到销售闭环是本期最具体的应用向样本。

### 10. rancher/rancher

| 字段 | 内容 |
|------|------|
| 项目名称 | rancher/rancher |
| 地址 | https://github.com/rancher/rancher |
| 简介 | Complete container management platform |
| 主要语言 | Go |
| 总 Star | 26,374 |
| 每日新增 star | 169 stars today |
| 标签 | Go / Kubernetes / 容器 / 集群管理 / 基础设施 |

完整的容器管理平台，覆盖多集群部署与运维。从上期第 14 升到第 10，+169 星属于云原生存量项目的稳定流量，而非突发话题。

### 11. XiaomingX/ai-money-maker-handbook

| 字段 | 内容 |
|------|------|
| 项目名称 | XiaomingX/ai-money-maker-handbook |
| 地址 | https://github.com/XiaomingX/ai-money-maker-handbook |
| 简介 | ai副业赚钱大集合，教你如何利用ai做一些副业项目，赚取更多额外收益。The Ultimate Guide to Making Money with AI Side Hustles: Learn how to leverage AI for some cool side gigs and rake in some extra cash. Check out the English version for more insights. |
| 主要语言 | CSS |
| 总 Star | 9,712 |
| 每日新增 star | 232 stars today |
| 标签 | CSS / AI副业 / 教程 / 中文 / 指南 |

中英双语的 AI 副业项目合集，整理如何借助 AI 做副业变现。仓库以 CSS 为主，说明主体是静态文档站，热度来自主题传播而非代码工程本身。

### 12. elastic/elasticsearch

| 字段 | 内容 |
|------|------|
| 项目名称 | elastic/elasticsearch |
| 地址 | https://github.com/elastic/elasticsearch |
| 简介 | Free and Open Source, Distributed, RESTful Search Engine |
| 主要语言 | Java |
| 总 Star | 79,228 |
| 每日新增 star | 202 stars today |
| 标签 | Java / 搜索引擎 / 分布式 / 数据库 / 可观测性 |

分布式 RESTful 搜索引擎，长期是日志检索与可观测性的底座。上期第 9 本期第 12，+202 星为稳定的基础流量。

## 观察

- **换血率 50%**：上期 21 席只留下 6 席，榜单规模同时从 21 缩到 12；留下的 6 席中只有 rancher 名次上升，其余多为小幅波动。
- **AI 占据 10/12 席**：从底层推理、训练与记忆，到编码 Agent 的上下文管理，再到销售外联自动化，主题高度集中在"让 Agent 真正可用"的工程环节；非 AI 的两席 rancher 与 elasticsearch 都是老牌基础设施。
- **增量高度集中**：magnitude +1,598 与 hindsight +1,573 合计 3,171 星，占全榜日增的约 50%；第 6 名之后的项目日增均在 265 星以下，长尾热度偏弱。
- **持续观察**：hindsight 作为新上榜项目直接冲到增量第二，需确认是否为一次性传播峰值；context-mode 与 locally-uncensored 同样首次入榜但体量与增量差异明显。
