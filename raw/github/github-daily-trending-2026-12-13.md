# GitHub daily 趋势榜 2026-12-13

## 今日概览

本期共 **12 个项目**，语言分布为 Python 4、JavaScript 3、TypeScript 3、Rust 1、Go 1。上期（12-11）15 席留存 5 席（context-mode、ponytail、security-audit-skill、worldmonitor、PraisonAI），新面孔 7 个：Hentai-Park、shannon、llmfit、hermes-agent（回归）、Kronos、blackbird、libredesk；出榜 10 席包括 LangBot、khazix-skills、hindsight、sf-skills、minimax-code、weave-os/router、PathOfBuilding-PoE2、ai-money-maker-handbook、gpui、xtool，榜单换血率较高。

主题从上一期的"技能包 + 模型路由"进一步向"Agent 工程方法论 + 安全三席"演化：ponytail（少写代码的 Agent 观）、context-mode（上下文管理）、hermes-agent（个性化 Agent）、PraisonAI（私有离线 Agent）构成 Agent 主线；安全方向本期一次出现三席——cloudflare/security-audit-skill（安全审计技能包）、KeygraphHQ/shannon（AI 渗透测试）、antoniaci/blackbird（OSINT 账号检索）。非 AI 主线为全球情报看板 worldmonitor、金融基础模型 Kronos、本地推理选型工具 llmfit、开源客服台 libredesk，以及以增量登顶的内容聚合客户端 Hentai-Park。

日增合计 **6,605 星**，较上期 8,883 回落约 26%。增量前三 Hentai-Park +1,646、ponytail +1,316、context-mode +1,059 合计 4,021 星，约占全榜 61%；榜首 context-mode 日增排第 3，榜单排序与星增量继续脱钩。7 个新面孔中有 4 个日增不足 100（shannon +83、Kronos +67、blackbird +67、PraisonAI +31），属低基数上榜。

## 重点项目

### 1. mksglu/context-mode

| 字段 | 内容 |
|------|------|
| 项目名称 | mksglu/context-mode |
| 地址 | https://github.com/mksglu/context-mode |
| 简介 | Free, local plugin that keeps tool output out of your coding agent's context window. Sandbox and SQLite FTS5 search, 99% fewer bytes in context. Works with Claude Code, Codex, Pi, OMP, OpenCode, Gemini CLI, Copilot CLI and 4 more agents. Zero telemetry. |
| 主要语言 | JavaScript |
| 总 Star | 39,400 |
| 每日新增 star | 1,059 stars today |
| 标签 | JavaScript / Agent / 上下文管理 / 开发工具 / SQLite |

本地插件把工具输出隔离到沙箱之外，用 SQLite FTS5 全文检索替代直接灌入上下文，宣称减少 99% 字节占用，兼容 Claude Code、Codex、Gemini CLI 等十余种编码 Agent 且零遥测。本期蝉联榜首、日增 +1,059 较上期 468 翻逾一倍，长期留存能力突出。

### 2. DietrichGebert/ponytail

| 字段 | 内容 |
|------|------|
| 项目名称 | DietrichGebert/ponytail |
| 地址 | https://github.com/DietrichGebert/ponytail |
| 简介 | Makes your AI agent think like the laziest senior dev in the room. The best code is the code you never wrote. |
| 主要语言 | JavaScript |
| 总 Star | 212,334 |
| 每日新增 star | 1,316 stars today |
| 标签 | JavaScript / Agent / 开发方法论 / 开发工具 |

以"最好的代码是从未写过的代码"为理念，主张让 AI Agent 像最懒的高级工程师那样少写代码、优先复用。本期从上期第 10 跃升至第 2，日增 +1,316 较上期 643 翻倍，观点型 Agent 工程工具热度快速上升。

### 3. cloudflare/security-audit-skill

| 字段 | 内容 |
|------|------|
| 项目名称 | cloudflare/security-audit-skill |
| 地址 | https://github.com/cloudflare/security-audit-skill |
| 简介 | A coding-agent skill for multi-phase security audits with independently verified, machine-readable findings |
| 主要语言 | JavaScript |
| 总 Star | 87,208 |
| 每日新增 star | 820 stars today |
| 标签 | JavaScript / 安全审计 / Agent / 技能包 / Cloudflare |

Cloudflare 官方维护的编码 Agent 技能，主打多阶段安全审计，产出可独立验证、机器可读的审计结论。本期日增 +820 较上期 462 放量约 78%，稳居前三，厂商把安全能力封装为 Agent 技能包的趋势延续。

### 4. twobirdsfly/Hentai-Park

| 字段 | 内容 |
|------|------|
| 项目名称 | twobirdsfly/Hentai-Park |
| 地址 | https://github.com/twobirdsfly/Hentai-Park |
| 简介 | 跨平台成人内容聚合客户端：图集、视频、音声、小说与游戏资源，支持聚合搜索、排行榜、阅读播放、订阅追更、离线下载与隐私保护 \| Cross-platform adult content client for images, videos, asmr, novels and game resources; unified search, rankings, reading, playback, subscriptions, offline downloads and privacy controls |
| 主要语言 | TypeScript |
| 总 Star | 12,520 |
| 每日新增 star | 1,646 stars today |
| 标签 | TypeScript / 内容聚合 / 客户端 / 跨平台 / 隐私保护 |

跨平台成人内容聚合客户端，覆盖图集、视频、音声、小说与游戏资源，提供聚合搜索、排行榜、订阅追更、离线下载与隐私保护。本期新上榜即以 +1,646 成为全榜增量王，属工具类高热度新面孔，此处仅客观记录其榜单表现。

### 5. koala73/worldmonitor

| 字段 | 内容 |
|------|------|
| 项目名称 | koala73/worldmonitor |
| 地址 | https://github.com/koala73/worldmonitor |
| 简介 | Open-source real-time global intelligence dashboard, REST API, and MCP server — live geopolitics, conflicts, shipping chokepoints, markets, and country risk. |
| 主要语言 | TypeScript |
| 总 Star | 94,363 |
| 每日新增 star | 604 stars today |
| 标签 | TypeScript / 情报分析 / 数据可视化 / MCP / 实时看板 |

开源的实时全球情报仪表盘，同时提供 REST API 与 MCP server，覆盖地缘政治、冲突、航运咽喉、市场与国家风险。本期日增 +604 较上期 675 小幅回落、名次由第 4 微降至第 5，热度保持稳定。

### 6. KeygraphHQ/shannon

| 字段 | 内容 |
|------|------|
| 项目名称 | KeygraphHQ/shannon |
| 地址 | https://github.com/KeygraphHQ/shannon |
| 简介 | Shannon is an AI pentester for web applications and APIs. It analyzes your source code, identifies attack vectors, and executes real exploits to prove vulnerabilities before they reach production. |
| 主要语言 | TypeScript |
| 总 Star | 53,570 |
| 每日新增 star | 83 stars today |
| 标签 | TypeScript / 安全 / AI / 渗透测试 / 自动化 |

面向 Web 应用与 API 的 AI 渗透测试工具，能分析源码、识别攻击向量并执行真实漏洞利用，在生产前证明风险。本期新上榜但仅 +83 星，属低增量上榜，与安全审计技能、OSINT 工具共同构成本期安全三席。

### 7. AlexsJones/llmfit

| 字段 | 内容 |
|------|------|
| 项目名称 | AlexsJones/llmfit |
| 地址 | https://github.com/AlexsJones/llmfit |
| 简介 | Hundreds of models & providers. One command to find what runs on your hardware. |
| 主要语言 | Rust |
| 总 Star | 40,338 |
| 每日新增 star | 202 stars today |
| 标签 | Rust / LLM / 本地推理 / 硬件适配 / 命令行工具 |

收录数百个模型与提供商，用一条命令即可找出能在你本机硬件上运行的模型。本期新面孔，日增 +202，切中本地推理选型与硬件适配的实用痛点。

### 8. NousResearch/hermes-agent

| 字段 | 内容 |
|------|------|
| 项目名称 | NousResearch/hermes-agent |
| 地址 | https://github.com/NousResearch/hermes-agent |
| 简介 | The agent that grows with you |
| 主要语言 | Python |
| 总 Star | 271,788 |
| 每日新增 star | 576 stars today |
| 标签 | Python / Agent / 个性化 / NousResearch |

NousResearch 出品、主打"与你一起成长"的个性化 Agent。本期回归榜单（此前于 12-10 出榜），日增 +576 排第 8，重新进入趋势视野。

### 9. shiyu-coder/Kronos

| 字段 | 内容 |
|------|------|
| 项目名称 | shiyu-coder/Kronos |
| 地址 | https://github.com/shiyu-coder/Kronos |
| 简介 | Kronos: A Foundation Model for the Language of Financial Markets |
| 主要语言 | Python |
| 总 Star | 49,149 |
| 每日新增 star | 67 stars today |
| 标签 | Python / 金融 / 基础模型 / 时序预测 / LLM |

面向金融市场语言的基础模型，尝试用大模型刻画金融时序与行情语言。本期新面孔，日增仅 +67，属低基数上榜，金融垂直基础模型方向值得留意。

### 10. MervinPraison/PraisonAI

| 字段 | 内容 |
|------|------|
| 项目名称 | MervinPraison/PraisonAI |
| 地址 | https://github.com/MervinPraison/PraisonAI |
| 简介 | Private AI agents for highly regulated teams, and for anyone who wants AI on their own computer. Open-source Python agent framework that runs fully offline. |
| 主要语言 | Python |
| 总 Star | 10,376 |
| 每日新增 star | 31 stars today |
| 标签 | Python / Agent / 隐私保护 / 本地部署 / 框架 |

面向受监管团队的私有 AI Agent 框架，可完全离线运行，把数据留在自有机器上。本期日增 +31 较上期 24 基本持平，连续两期低增量留存，属小而稳的隐私向框架。

### 11. antoniaci/blackbird

| 字段 | 内容 |
|------|------|
| 项目名称 | antoniaci/blackbird |
| 地址 | https://github.com/antoniaci/blackbird |
| 简介 | An OSINT tool to search for accounts by username and email in social networks. |
| 主要语言 | Python |
| 总 Star | 11,005 |
| 每日新增 star | 67 stars today |
| 标签 | Python / OSINT / 安全 / 信息收集 / 命令行工具 |

OSINT 工具，通过用户名与邮箱在社交网络中检索关联账号。本期新面孔，日增 +67，与 cloudflare 安全审计技能、shannon 渗透测试共同构成本期安全/信息收集三席。

### 12. abhinavxd/libredesk

| 字段 | 内容 |
|------|------|
| 项目名称 | abhinavxd/libredesk |
| 地址 | https://github.com/abhinavxd/libredesk |
| 简介 | Open-source, self-hosted customer support desk in a single binary. A lightweight alternative to Intercom, Zendesk, Chatwoot. |
| 主要语言 | Go |
| 总 Star | 4,360 |
| 每日新增 star | 134 stars today |
| 标签 | Go / 客服系统 / 自托管 / 开源替代 / 单二进制 |

单二进制交付的开源自托管客服台，定位为 Intercom、Zendesk、Chatwoot 的轻量替代。本期新面孔，日增 +134，是自托管 SaaS 替代类工具中少见的上榜项目。

## 观察

- **换血率抬升**：15→12 席，留存仅 5 席，出榜 10 席中含多期常客 LangBot、hindsight、sf-skills、gpui、xtool，榜单从上期的技能包扎堆明显转向 Agent 方法论与安全工具。
- **安全三席同榜**：cloudflare/security-audit-skill（审计技能包）、shannon（AI 渗透测试）、blackbird（OSINT），覆盖"审计—攻击验证—信息收集"链条，是本期最清晰的主题信号。
- **增量与排序脱钩**：榜首 context-mode 日增仅排第 3；增量王 Hentai-Park（+1,646）排第 4；shannon、Kronos、blackbird、PraisonAI 四个低增量（<100）项目仍进入前 11，GitHub 排序权重不等于当日星增量。
- **头部存量分化**：ponytail（21.2 万星）、hermes-agent（27.2 万星）体量遥遥领先却属方法论/个性化叙事，libredesk（4,360 星）为全榜最小体量，低基数项目仍可凭当日增量闯入榜单。
- **中文项目**：本期上榜项目简介含中文的有 Hentai-Park（twobirdsfly），延续中文工具/客户端在趋势榜的稳定存在感。
