# GitHub daily 趋势榜 2026-12-11

## 今日概览

本期共 **15 个项目**，与 GitHub Trending 页面 Box-row 回查数（15）一致，并非解析遗漏。语言分布为 Python 5、JavaScript 3、TypeScript 2、Go 1、Lua 1、CSS 1、Rust 1、Swift 1。上期 12 席留存 8 席（context-mode、LangBot、worldmonitor、hindsight、sf-skills、minimax-code、ai-money-maker-handbook、gpui），新面孔 7 个：Cloudflare 官方 security-audit-skill、卡兹克中文技能包 khazix-skills、隐私 Agent 框架 PraisonAI、观点型项目 ponytail、模型路由器 router、游戏工具 PoE2、跨平台 Xcode 替代品 xtool；出榜 4 席为 magnitude、hermes-agent、elasticsearch、locally-uncensored。

榜单继续高度集中在 AI 工程链，但结构从"记忆/推理/本地化"向"技能包 + 模型路由 + Agent 工程方法论"扩散：技能包独占三席（security-audit-skill、sf-skills、khazix-skills），hindsight 主打会学习的 Agent 记忆，router 做模型路由，ponytail 提出"少写代码"的 Agent 工程观。非 AI 主线为 GPU UI 框架 gpui、实时情报看板 worldmonitor、游戏工具 PoE2 与跨平台 iOS 构建工具 xtool。

日增合计 **8,883 星**，较 12-10 的 9,548 回落约 7%。增量前三 LangBot +1,556、ai-money-maker-handbook +1,312、hindsight +1,279 合计 4,147 星，约占全榜 47%；榜首 context-mode 仅 +468 排第 8，GitHub 排序与星增量依旧不等价。新面孔中 xtool +530、security-audit-skill +462 起步即进入增量前列，而 PoE2 +17、PraisonAI +24 属低基数上榜。

## 重点项目

### 1. mksglu/context-mode

| 字段 | 内容 |
|------|------|
| 项目名称 | mksglu/context-mode |
| 地址 | https://github.com/mksglu/context-mode |
| 简介 | Free, local plugin that keeps tool output out of your coding agent's context window. Sandbox and SQLite FTS5 search, 99% fewer bytes in context. Works with Claude Code, Codex, Pi, OMP, OpenCode, Gemini CLI, Copilot CLI and 4 more agents. Zero telemetry. |
| 主要语言 | JavaScript |
| 总 Star | 36,839 |
| 每日新增 star | 468 stars today |
| 标签 | JavaScript / Agent / 上下文管理 / 开发工具 / SQLite |

本地插件把工具输出隔离在沙箱之外，用 SQLite FTS5 全文检索替代直接灌入上下文，宣称可减少 99% 字节占用，兼容 Claude Code、Codex、Gemini CLI 等十余种编码 Agent 且零遥测。本期蝉联榜首但日增 +468 只排第 8，榜单排序与星增量继续脱钩。

### 2. cloudflare/security-audit-skill

| 字段 | 内容 |
|------|------|
| 项目名称 | cloudflare/security-audit-skill |
| 地址 | https://github.com/cloudflare/security-audit-skill |
| 简介 | A coding-agent skill for multi-phase security audits with independently verified, machine-readable findings |
| 主要语言 | JavaScript |
| 总 Star | 85,251 |
| 每日新增 star | 462 stars today |
| 标签 | JavaScript / 安全审计 / Agent / 技能包 / Cloudflare |

Cloudflare 官方维护的编码 Agent 技能，主打多阶段安全审计，产出可独立验证、机器可读的审计结论。8.5 万星的存量体量本期 +462 重新上榜，厂商把安全能力封装成 Agent 技能包的趋势延续。

### 3. langbot-app/LangBot

| 字段 | 内容 |
|------|------|
| 项目名称 | langbot-app/LangBot |
| 地址 | https://github.com/langbot-app/LangBot |
| 简介 | AI agents that work in your chats - 让 AI 在对话里干活 / Workflow、Agent、知识库编排、插件系统 / Bots for Discord / Slack / LINE / Telegram / WeChat(企业微信, 企微智能机器人, 公众号) / 飞书 / 钉钉 / QQ / Matrix e.g. Integrated with ChatGPT(GPT), DeepSeek, Dify, n8n, Langflow, Coze, Claude, Gemini, GLM, Ollama, SiliconFlow, Kimi, openclaw / hermes agent, Multica |
| 主要语言 | Python |
| 总 Star | 23,064 |
| 每日新增 star | 1,556 stars today |
| 标签 | Python / 聊天机器人 / Agent / 知识库 / 插件系统 |

面向 Discord、Telegram、企业微信、飞书、钉钉、QQ 等平台的生产级智能机器人框架，支持工作流与知识库编排、插件系统及多家模型接入。本期日增 +1,556 为全榜增量王，从上期第 1 退居第 3 但吸星势头明显放量。

### 4. koala73/worldmonitor

| 字段 | 内容 |
|------|------|
| 项目名称 | koala73/worldmonitor |
| 地址 | https://github.com/koala73/worldmonitor |
| 简介 | Open-source real-time global intelligence dashboard, REST API, and MCP server — live geopolitics, conflicts, shipping chokepoints, markets, and country risk. |
| 主要语言 | TypeScript |
| 总 Star | 92,943 |
| 每日新增 star | 675 stars today |
| 标签 | TypeScript / 实时情报 / 数据可视化 / MCP / 地缘政治 |

开源全球实时情报仪表盘，同时提供 REST API 与 MCP server，覆盖地缘政治、冲突、航运咽喉、市场与国家风险。九万星存量的数据看板项目本期 +675，"实时数据 + MCP 接入"的组合持续吸星。

### 5. KKKKhazix/khazix-skills

| 字段 | 内容 |
|------|------|
| 项目名称 | KKKKhazix/khazix-skills |
| 地址 | https://github.com/KKKKhazix/khazix-skills |
| 简介 | 数字生命卡兹克开源的 AI Skills 合集 \| agent-cast（多模型协作）、leader、storage-analyzer、aihot、neat-freak、hv-analysis、khazix-writer — Claude Code, Codex & 40+ agents |
| 主要语言 | Python |
| 总 Star | 23,463 |
| 每日新增 star | 178 stars today |
| 标签 | Python / AI技能 / Agent / 中文 / 多模型协作 |

数字生命卡兹克开源的 AI Skills 合集，含 agent-cast 多模型协作、leader、storage-analyzer 等技能，兼容 Claude Code、Codex 及 40+ Agent。中文技能包赛道代表，本期 +178 星属低基数的稳定上榜。

### 6. hindsightai/hindsight

| 字段 | 内容 |
|------|------|
| 项目名称 | hindsightai/hindsight |
| 地址 | https://github.com/hindsightai/hindsight |
| 简介 | Hindsight: Agent Memory That Learns |
| 主要语言 | Python |
| 总 Star | 70,825 |
| 每日新增 star | 1,279 stars today |
| 标签 | Python / Agent / 记忆 / 自学习 / 基础设施 |

主打"会学习的 Agent 记忆"层，为智能体提供可积累的长期记忆与自我改进能力。本期 +1,279 星退居增量第三（上期 +2,235 为增量王），仍处第一梯队但增量回落，需确认是持续需求还是一次性传播。

### 7. forcedotcom/sf-skills

| 字段 | 内容 |
|------|------|
| 项目名称 | forcedotcom/sf-skills |
| 地址 | https://github.com/forcedotcom/sf-skills |
| 简介 | Salesforce's curated collection of agent skills for building applications. Optimized for Agentforce Vibes, compatible with all AI tools. |
| 主要语言 | Python |
| 总 Star | 1,515 |
| 每日新增 star | 213 stars today |
| 标签 | Python / Salesforce / Agent / 技能包 / 开发工具 |

Salesforce 官方维护的 Agent Skills 合集，针对 Agentforce Vibes 优化并兼容各类 AI 编码工具。上期仅 +6 星、本期放量到 +213，厂商技能包在低基数和关注回流中继续留存。

### 8. MiniMax-AI/minimax-code

| 字段 | 内容 |
|------|------|
| 项目名称 | MiniMax-AI/minimax-code |
| 地址 | https://github.com/MiniMax-AI/minimax-code |
| 简介 | MiniMax Code: Delivering Intelligence Under Cost and Attention Constraints |
| 主要语言 | TypeScript |
| 总 Star | 3,338 |
| 每日新增 star | 413 stars today |
| 标签 | TypeScript / AI编程 / 编程助手 / LLM / MiniMax |

MiniMax 面向编码场景的项目，强调在成本与注意力预算约束下交付智能。本期 +413 星较上期 +201 翻倍，国产模型厂商继续加码 coding 赛道，但相对其他 AI 项目仍处早期体量。

### 9. MervinPraison/PraisonAI

| 字段 | 内容 |
|------|------|
| 项目名称 | MervinPraison/PraisonAI |
| 地址 | https://github.com/MervinPraison/PraisonAI |
| 简介 | Private AI agents for highly regulated teams, and for anyone who wants AI on their own computer. Open-source Python agent framework that runs fully offline. |
| 主要语言 | Python |
| 总 Star | 10,047 |
| 每日新增 star | 24 stars today |
| 标签 | Python / Agent / 框架 / 隐私 / 本地部署 |

面向高监管团队与"想在自己电脑上跑 AI"用户的开源 Python Agent 框架，可完全离线运行。本期 +24 星以极低增量上榜，属于存量项目的低活跃信号，关注度与上榜位次不匹配。

### 10. DietrichGebert/ponytail

| 字段 | 内容 |
|------|------|
| 项目名称 | DietrichGebert/ponytail |
| 地址 | https://github.com/DietrichGebert/ponytail |
| 简介 | Makes your AI agent think like the laziest senior dev in the room. The best code is the code you never wrote. |
| 主要语言 | JavaScript |
| 总 Star | 209,423 |
| 每日新增 star | 643 stars today |
| 标签 | JavaScript / Agent / 编程助手 / 代码质量 / 开发工具 |

主张"让 AI Agent 像屋里最懒的资深工程师一样思考——最好的代码是没写的代码"。20 万星存量的观点型项目本期 +643，呼应了 AI 生成代码膨胀背景下的克制式工程反思。

### 11. weave-os/router

| 字段 | 内容 |
|------|------|
| 项目名称 | weave-os/router |
| 地址 | https://github.com/weave-os/router |
| 简介 | Model router for agentic systems. Routes every prompt to the right model in <50ms. Cut costs 40-70% with just an endpoint change. |
| 主要语言 | Go |
| 总 Star | 6,032 |
| 每日新增 star | 33 stars today |
| 标签 | Go / Agent / 模型路由 / 基础设施 / 成本优化 |

面向 Agent 系统的模型路由器，宣称在 50 毫秒内把每个 prompt 路由到合适模型、只改一个 endpoint 即可节省 40–70% 成本。本期 +33 星低增量上榜，模型路由正在成为 Agent 基建的新兴细分。

### 12. PathOfBuildingCommunity/PathOfBuilding-PoE2

| 字段 | 内容 |
|------|------|
| 项目名称 | PathOfBuildingCommunity/PathOfBuilding-PoE2 |
| 地址 | https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2 |
| 简介 | 简介来自推测：GitHub Trending 页面未提供项目描述。 |
| 主要语言 | Lua |
| 总 Star | 2,099 |
| 每日新增 star | 17 stars today |
| 标签 | Lua / 游戏工具 / 流放之路 / 桌面应用 / 开源 |

简介来自推测：从仓库名与 Lua 语言判断，这是《流放之路 2》社区常用的离线角色/天赋规划工具 PathOfBuilding 的 PoE2 分支。本期 +17 星以极小体量上榜，是本期唯一非 AI 类游戏工具。

### 13. XiaomingX/ai-money-maker-handbook

| 字段 | 内容 |
|------|------|
| 项目名称 | XiaomingX/ai-money-maker-handbook |
| 地址 | https://github.com/XiaomingX/ai-money-maker-handbook |
| 简介 | ai副业赚钱大集合，教你如何利用ai做一些副业项目，赚取更多额外收益。The Ultimate Guide to Making Money with AI Side Hustles: Learn how to leverage AI for some cool side gigs and rake in some extra cash. Check out the English version for more insights. |
| 主要语言 | CSS |
| 总 Star | 12,135 |
| 每日新增 star | 1,312 stars today |
| 标签 | CSS / AI副业 / 中文 / 教程 / 资源合集 |

中英双语的 AI 副业项目合集，整理各类借助 AI 变现的 side gig 路径。本期 +1,312 星较上期 +1,184 继续放量，为全榜增量第二，热度来自主题传播而非代码工程本身。

### 14. zed-industries/gpui

| 字段 | 内容 |
|------|------|
| 项目名称 | zed-industries/gpui |
| 地址 | https://github.com/zed-industries/gpui |
| 简介 | A GPU-accelerated, open-source UI framework for Rust that combines immediate and retained modes. 🚀 |
| 主要语言 | Rust |
| 总 Star | 5,413 |
| 每日新增 star | 1,080 stars today |
| 标签 | Rust / UI框架 / GPU渲染 / 前端 / 开源 |

Zed 编辑器团队开源的 GPU 加速 Rust UI 框架，同时融合立即模式与保留模式两种范式。本期 +1,080 星较上期 +948 继续攀升，是本期非 AI 类里增量最高的信号，Rust 桌面 UI 基建关注度明显上升。

### 15. xtool-org/xtool

| 字段 | 内容 |
|------|------|
| 项目名称 | xtool-org/xtool |
| 地址 | https://github.com/xtool-org/xtool |
| 简介 | Cross-platform Xcode replacement. Build and deploy iOS apps with SwiftPM on Linux, Windows, macOS. |
| 主要语言 | Swift |
| 总 Star | 17,491 |
| 每日新增 star | 530 stars today |
| 标签 | Swift / 跨平台 / iOS开发 / 开发工具 / Xcode |

跨平台的 Xcode 替代品，可在 Linux、Windows、macOS 上用 SwiftPM 构建与部署 iOS 应用。新面孔且本期 +530 星，是本期又一条非 AI 类开发工具信号。

## 观察

- **换血率回升**：15 席中上期留存 8 席、新面孔 7 席，新进比例约 47%，高于上期的 5/12；出榜的 magnitude、hermes-agent、elasticsearch、locally-uncensored 多为本地推理与经典基建，本期关注点明显转向技能包与 Agent 工程方法论。
- **技能包三席同榜**：Cloudflare 官方 security-audit-skill、Salesforce 官方 sf-skills 与中文个人项目 khazix-skills 同日上榜，加上上下文管理 context-mode 与模型路由 router，"让 Agent 可用"的工程链从执行层向审计、技能分发与调度层延伸。
- **增量与排名持续脱钩**：日增合计 8,883 星（较上期回落 7%），榜首 context-mode 仅 +468 排第 8，增量王 LangBot（第 3）+1,556；低排名项目 gpui（第 14）+1,080、ai-money-maker-handbook（第 13）+1,312 均进增量前四。
- **持续观察**：hindsight 连续两期居增量前三但本期回落 43%，需确认记忆层需求是否持续；sf-skills 从 +6 跳到 +213 能否留存下期存疑；context-mode 与 worldmonitor 增量稳定，是本批留存席位里最可靠的两席。
