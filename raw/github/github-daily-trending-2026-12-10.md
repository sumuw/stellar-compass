# GitHub daily 趋势榜 2026-12-10

## 今日概览

本期共 **12 个项目**，与 GitHub Trending 页面 Box-row 回查数（12）一致，并非解析遗漏。语言分布为 Python 4、TypeScript 3、Rust 2、JavaScript 1、CSS 1、Java 1。上期 12 席留存 7 席（LangBot、magnitude、context-mode、hindsight、ai-money-maker-handbook、elasticsearch、locally-uncensored），新面孔 5 个：Salesforce 官方 sf-skills、NousResearch 的 hermes-agent、Zed 团队的 gpui、worldmonitor、MiniMax 的 minimax-code。

榜单仍高度集中在 AI 工程链：Agent 记忆（hindsight）、编码 Agent 上下文管理（context-mode）、多平台聊天机器人（LangBot）、本地推理与本地多模态工作室（magnitude、locally-uncensored）、厂商技能包与编码模型（sf-skills、minimax-code）；非 AI 的三席是 GPU UI 框架 gpui、实时情报看板 worldmonitor 与老牌搜索引擎 elasticsearch。

日增合计 **9,548 星**，较 12-09 的 6,331 上升约 51%，结束此前连续两期回落。增量前二 hindsight +2,235、magnitude +1,741 合计 3,976 星，约占全榜 42%；榜首 LangBot 仅 +832，排在第 6，GitHub 排序与星增量依旧不等价。sf-skills 仅 +6 星，属官方新仓库的低基数上榜。

## 重点项目

### 1. langbot-app/LangBot

| 字段 | 内容 |
|------|------|
| 项目名称 | langbot-app/LangBot |
| 地址 | https://github.com/langbot-app/LangBot |
| 简介 | AI agents that work in your chats - 让 AI 在对话里干活 / Workflow、Agent、知识库编排、插件系统 / Bots for Discord / Slack / LINE / Telegram / WeChat(企业微信, 企微智能机器人, 公众号) / 飞书 / 钉钉 / QQ / Matrix e.g. Integrated with ChatGPT(GPT), DeepSeek, Dify, n8n, Langflow, Coze, Claude, Gemini, GLM, Ollama, SiliconFlow, Kimi, openclaw / hermes agent, Multica |
| 主要语言 | Python |
| 总 Star | 21,778 |
| 每日新增 star | 832 stars today |
| 标签 | Python / 聊天机器人 / Agent / 知识库 / 插件系统 |

面向 Discord、Telegram、企业微信、飞书、钉钉、QQ 等平台的生产级智能机器人框架，支持工作流与知识库编排、插件系统及多家模型接入。本期登顶但日增 +832 只排第 6，说明榜单排序与星增量并不等价；接/openclaw、hermes agent 等生态的集成是其持续吸星的背景。

### 2. magnitudedev/magnitude

| 字段 | 内容 |
|------|------|
| 项目名称 | magnitudedev/magnitude |
| 地址 | https://github.com/magnitudedev/magnitude |
| 简介 | Open source inference engine that spreads models across your GPU, RAM, and SSD so they run on everyday Macs and PCs. Works on Apple Silicon, NVIDIA, AMD, Intel, or just a CPU. |
| 主要语言 | Rust |
| 总 Star | 16,501 |
| 每日新增 star | 1,741 stars today |
| 标签 | Rust / LLM推理 / 本地部署 / 异构计算 / 开源 |

开源推理引擎把模型跨 GPU、内存与 SSD 分层调度，让普通 Mac/PC 在 Apple Silicon、NVIDIA、AMD、Intel 甚至纯 CPU 上也能运行。总星从上期 14,841 升至 16,501，今日 +1,741 为全榜第二，消费级硬件本地推理的热度仍在放大。

### 3. mksglu/context-mode

| 字段 | 内容 |
|------|------|
| 项目名称 | mksglu/context-mode |
| 地址 | https://github.com/mksglu/context-mode |
| 简介 | Free, local plugin that keeps tool output out of your coding agent's context window. Sandbox and SQLite FTS5 search, 99% fewer bytes in context. Works with Claude Code, Codex, Pi, OMP, OpenCode, Gemini CLI, Copilot CLI and 4 more agents. Zero telemetry. |
| 主要语言 | JavaScript |
| 总 Star | 35,859 |
| 每日新增 star | 438 stars today |
| 标签 | JavaScript / Agent / 上下文管理 / 开发工具 / SQLite |

本地插件把工具输出隔离在沙箱之外，用 SQLite FTS5 全文检索替代直接灌入上下文，宣称可减少 99% 的字节占用，兼容 Claude Code、Codex、Gemini CLI 等十余种编码 Agent 且零遥测。从上期 +114 跃升到 +438，上下文成本这一编码 Agent 共性痛点正在获得更多关注。

### 4. forcedotcom/sf-skills

| 字段 | 内容 |
|------|------|
| 项目名称 | forcedotcom/sf-skills |
| 地址 | https://github.com/forcedotcom/sf-skills |
| 简介 | Salesforce's curated collection of agent skills for building applications. Optimized for Agentforce Vibes, compatible with all AI tools. |
| 主要语言 | Python |
| 总 Star | 1,345 |
| 每日新增 star | 6 stars today |
| 标签 | Python / Salesforce / Agent / 技能包 / 开发工具 |

Salesforce 官方维护的 Agent Skills 合集，针对 Agentforce Vibes 优化并兼容各类 AI 编码工具。今日仅 +6 星、总星 1,345，属大厂新开仓库的低基数上榜，反映"技能包"正成为厂商争夺 Agent 生态入口的常见形态。

### 5. NousResearch/hermes-agent

| 字段 | 内容 |
|------|------|
| 项目名称 | NousResearch/hermes-agent |
| 地址 | https://github.com/NousResearch/hermes-agent |
| 简介 | The agent that grows with you |
| 主要语言 | Python |
| 总 Star | 270,239 |
| 每日新增 star | 384 stars today |
| 标签 | Python / Agent / LLM / 开源 / NousResearch |

NousResearch 的"与你共同成长"型 Agent 项目，27 万星的存量体量在开源 Agent 中极为罕见。今日 +384 星重新进入趋势榜，说明这类长期记忆/自适应 Agent 的基本盘流量仍在，但增量已不属于第一梯队。

### 6. hindsightai/hindsight

| 字段 | 内容 |
|------|------|
| 项目名称 | hindsightai/hindsight |
| 地址 | https://github.com/hindsightai/hindsight |
| 简介 | Hindsight: Agent Memory That Learns |
| 主要语言 | Python |
| 总 Star | 69,678 |
| 每日新增 star | 2,235 stars today |
| 标签 | Python / Agent / 记忆 / 自学习 / 基础设施 |

主打"会学习的 Agent 记忆"层，为智能体提供可积累的长期记忆与自我改进能力。今日 +2,235 星蝉联增量王（上期 +1,573 为第二），在总榜第 6 的位置反超所有高排名项目，是本期最明确的强势信号。

### 7. XiaomingX/ai-money-maker-handbook

| 字段 | 内容 |
|------|------|
| 项目名称 | XiaomingX/ai-money-maker-handbook |
| 地址 | https://github.com/XiaomingX/ai-money-maker-handbook |
| 简介 | ai副业赚钱大集合，教你如何利用ai做一些副业项目，赚取更多额外收益。The Ultimate Guide to Making Money with AI Side Hustles: Learn how to leverage AI for some cool side gigs and rake in some extra cash. Check out the English version for more insights. |
| 主要语言 | CSS |
| 总 Star | 10,997 |
| 每日新增 star | 1,184 stars today |
| 标签 | CSS / AI副业 / 中文 / 教程 / 资源合集 |

中英双语的 AI 副业项目合集，整理各类借助 AI 变现的 side gig 路径。仓库以 CSS 为主、主体是静态文档站，今日 +1,184 星较上期 +232 放量约 4 倍，热度来自主题传播而非代码工程本身。

### 8. zed-industries/gpui

| 字段 | 内容 |
|------|------|
| 项目名称 | zed-industries/gpui |
| 地址 | https://github.com/zed-industries/gpui |
| 简介 | A GPU-accelerated, open-source UI framework for Rust that combines immediate and retained modes. 🚀 |
| 主要语言 | Rust |
| 总 Star | 4,548 |
| 每日新增 star | 948 stars today |
| 标签 | Rust / UI框架 / GPU渲染 / 前端 / 开源 |

Zed 编辑器团队开源的 GPU 加速 Rust UI 框架，同时融合立即模式与保留模式两种范式。4,548 星的低体量项目今日 +948 星冲进前八，是本榜少见的非 AI 类高增量信号，Rust 桌面 UI 基建关注度明显上升。

### 9. koala73/worldmonitor

| 字段 | 内容 |
|------|------|
| 项目名称 | koala73/worldmonitor |
| 地址 | https://github.com/koala73/worldmonitor |
| 简介 | Open-source real-time global intelligence dashboard, REST API, and MCP server — live geopolitics, conflicts, shipping chokepoints, markets, and country risk. |
| 主要语言 | TypeScript |
| 总 Star | 92,287 |
| 每日新增 star | 239 stars today |
| 标签 | TypeScript / 实时情报 / 数据可视化 / MCP / 地缘政治 |

开源全球实时情报仪表盘，同时提供 REST API 与 MCP server，覆盖地缘政治、冲突、航运咽喉、市场与国家风险。九万星存量的数据看板项目今日 +239 星，"实时数据 + MCP 接入"的组合正在成为新的工具形态。

### 10. MiniMax-AI/minimax-code

| 字段 | 内容 |
|------|------|
| 项目名称 | MiniMax-AI/minimax-code |
| 地址 | https://github.com/MiniMax-AI/minimax-code |
| 简介 | MiniMax Code: Delivering Intelligence Under Cost and Attention Constraints |
| 主要语言 | TypeScript |
| 总 Star | 2,995 |
| 每日新增 star | 201 stars today |
| 标签 | TypeScript / AI编程 / 编程助手 / LLM / MiniMax |

MiniMax 面向编码场景的项目，强调在成本与注意力预算约束下交付智能。今日 +201 星首次上榜，国产模型厂商继续加码 coding 赛道，但相对其他 AI 项目仍处早期体量。

### 11. elastic/elasticsearch

| 字段 | 内容 |
|------|------|
| 项目名称 | elastic/elasticsearch |
| 地址 | https://github.com/elastic/elasticsearch |
| 简介 | Free and Open Source, Distributed, RESTful Search Engine |
| 主要语言 | Java |
| 总 Star | 79,430 |
| 每日新增 star | 238 stars today |
| 标签 | Java / 搜索引擎 / 分布式 / 数据库 / 基础设施 |

Elastic 的分布式 RESTful 搜索引擎，长期是日志检索与可观测性的底座。上期第 12 本期第 11，+238 星与昨日基本持平，属存量项目的稳定流量；在 RAG 热潮下检索基础设施保持了持续存在感。

### 12. PurpleDoubleD/locally-uncensored

| 字段 | 内容 |
|------|------|
| 项目名称 | PurpleDoubleD/locally-uncensored |
| 地址 | https://github.com/PurpleDoubleD/locally-uncensored |
| 简介 | The all-in-one local AI studio for your desktop: chat, image and video generation and a coding agent in one free, open source app. Windows and Linux. No Docker, no terminal, no cloud required. |
| 主要语言 | TypeScript |
| 总 Star | 7,404 |
| 每日新增 star | 1,102 stars today |
| 标签 | TypeScript / 本地AI / 图像生成 / 视频生成 / 桌面应用 |

桌面端一体化本地 AI 工作室，把聊天、图像/视频生成与编码 Agent 收进一个开源应用，免 Docker、免命令行、不依赖云。今日 +1,102 星较上期 +504 翻倍以上，隐私与离线优先的本地多模态套件拉新能力不减。

## 观察

- **换血率 42%**：上期 12 席留下 7 席，新进 5 席；出榜的是 Decepticon、unsloth、ruflo、sellbird、rancher，其中安全与多智能体编排两类信号暂时退出。
- **AI 占 9/12 席**：从 Agent 记忆、上下文管理、聊天机器人到厂商技能包与编码模型，主题继续集中在"让 Agent 真正可用"的工程环节；gpui、worldmonitor、elasticsearch 是仅有的三条非 AI 主线。
- **增量回升但集中**：合计 +9,548 星，较上期 +6,331 上升约 51%；hindsight 与 magnitude 合计贡献约 42%，长尾仍弱——第 6 名之后的项目日增均不超过 438 星。
- **持续观察**：hindsight 连续两期高增量，需确认是持续需求还是一次性传播；sf-skills 仅 +6 星，能否留存下期存疑；context-mode 与 locally-uncensored 均较上期明显放量，本地化、隐私向工具链是当前最稳定的一批留存席位。
