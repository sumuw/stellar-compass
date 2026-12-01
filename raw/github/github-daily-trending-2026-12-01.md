# GitHub daily趋势榜 2026-12-01

## 今日概览

本期共 16 个项目（已回查 GitHub Trending 页面 Box-row 计数同为 16，无多余抓取）。语言分布为 Python 7、TypeScript 4、Shell 2、C 1、C++ 1、HTML 1，与上一期完全一致。

最显著的信号是**榜单完全冻结**：16 个项目不仅全部留存，连名次顺序都与 11-30 期逐位相同，本期没有任何新面孔。日增合计约 10,389 星，绝大多数项目增量仅小幅波动，说明滑动 24 小时窗口内的关注度分布趋于稳定。

主题仍是**智能体技能包占半壁江山**：Claude-BugHunter、superpowers、diagram-design、last30days-skill、stitch-skills、app-store-compliance 六席直接以 Agent Skills 形态出现，加上 CLI-Anything、opensre 的「智能体改造工具链」，接近半数与「把能力封装给智能体调用」相关。安全审计（+1,590）与图表设计（+893，较昨日 +685 明显加速）是增量最猛的两个方向。大厂官方仍占三席：Cursor 插件规范、Google Labs 的 Stitch 技能库、Intel 的 OpenVINO。

---

## 重点项目

### 1. elementalsouls/Claude-BugHunter

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/elementalsouls/Claude-BugHunter |
| 简介 | 面向漏洞挖掘与外部红队工作的 Claude Code 技能包：85 项技能、16 条斜杠命令、跨 24 类核心漏洞整理的 681 份公开报告模式，外加企业身份与基础设施攻击矩阵。 |
| 语言 | Python |
| 总 Star | 31,538 |
| 今日新增 | 1,590 stars today |
| 标签 | Claude Code、Agent Skills、漏洞挖掘、红队、安全审计 |

把 85 项技能、16 条斜杠命令与 681 份公开漏洞报告模式打包成 Claude Code 技能集，覆盖 24 类核心漏洞及企业身份与基础设施攻击矩阵。12-01 仍在推送，日增 1,590 星连续两日居全榜第一，AI 辅助安全审计需求延续。

### 2. obra/superpowers

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/obra/superpowers |
| 简介 | 一套真正可用的智能体技能框架与软件开发方法论。 |
| 语言 | Shell |
| 总 Star | 330,481 |
| 今日新增 | 1,020 stars today |
| 标签 | Agent Skills、开发方法论、Shell、工程纪律、开源框架 |

把头脑风暴、写计划、TDD、验证与代码审查固化为可复用的智能体开发流程。总星已达 33 万仍日增 1,020，最近推送 11-28，增量来自持续传播而非当天发版。

### 3. HKUDS/CLI-Anything

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/HKUDS/CLI-Anything |
| 简介 | CLI-Anything：让所有软件变成 Agent-Native；配套 CLI-Hub：https://clianything.cc/ |
| 语言 | Python |
| 总 Star | 69,359 |
| 今日新增 | 617 stars today |
| 标签 | Agent Native、CLI、自动化、Python、工具链 |

主张把任意软件改造成智能体原生 CLI，并由 CLI-Hub 集中分发。最近推送停在 11-20，日增 617 仍排第三，属持续发酵型项目而非当天事件驱动。

### 4. jingyaogong/minimind

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/jingyaogong/minimind |
| 简介 | 🧠 两小时从 0 训出你的 64M 大模型。 |
| 语言 | Python |
| 总 Star | 74,237 |
| 今日新增 | 696 stars today |
| 标签 | 大模型训练、LLM、教育、Python、开源实现 |

以两小时从零训练 64M 模型为卖点，中文社区教学属性强。日增 696 与昨日 683 基本持平，最近推送 11-26，属稳定留存型。

### 5. cursor/plugins

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/cursor/plugins |
| 简介 | Cursor 官方插件规范与官方插件集合。 |
| 语言 | TypeScript |
| 总 Star | 20,822 |
| 今日新增 | 231 stars today |
| 标签 | Cursor、插件规范、TypeScript、开发工具、官方仓库 |

Cursor 官方维护的插件规范与插件集合，12-01 仍有推送。日增 231 排第五，总量仅约 2 万星，是编辑器生态标准化的基础设施。

### 6. firecrawl/firecrawl

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/firecrawl/firecrawl |
| 简介 | Firecrawl 是让智能体更聪明的知识基础设施：把智能体连接到网页，以及名为 Alexandria 的通用资料库。 |
| 语言 | TypeScript |
| 总 Star | 214,410 |
| 今日新增 | 814 stars today |
| 标签 | 网页抓取、AI Agent、RAG、知识基础设施、TypeScript |

把网页转成可供智能体使用的结构化数据，并提出 Alexandria 资料库概念。日增 814 为全榜第二却只排第六，排序与增量继续脱钩。

### 7. nginx/nginx

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/nginx/nginx |
| 简介 | NGINX 官方开源仓库。 |
| 语言 | C |
| 总 Star | 34,131 |
| 今日新增 | 145 stars today |
| 标签 | NGINX、反向代理、基础设施、C、Web 服务器 |

NGINX 官方开源仓库，日增 145 为全榜最低之一，是少数进入日榜的老牌基础设施项目；最近推送 11-27。

### 8. openvinotoolkit/openvino

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/openvinotoolkit/openvino |
| 简介 | OpenVINO™ 是用于优化与部署 AI 推理的开源工具包。 |
| 语言 | C++ |
| 总 Star | 13,451 |
| 今日新增 | 165 stars today |
| 标签 | 推理优化、边缘计算、计算机视觉、C++、Intel |

Intel 的开源推理优化与部署工具链，覆盖计算机视觉与生成式模型。12-01 有推送，日增 165 排第八，属大厂官方稳定在位。

### 9. cathrynlavery/diagram-design

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/cathrynlavery/diagram-design |
| 简介 | 面向 Claude Code、Codex、GitHub Copilot、Cursor、Factory Droid、Qoder 与 Pi 的编辑式图表设计：52 种图表类型，自包含 HTML + SVG，不用阴影、不用 Mermaid。 |
| 语言 | HTML |
| 总 Star | 77,092 |
| 今日新增 | 893 stars today |
| 标签 | 图表设计、Agent Skills、SVG、HTML、可视化 |

为多种编码智能体提供 52 类编辑式图表规范，强调自包含 HTML+SVG 与反 Mermaid 风格。日增 893 为全榜第三，较昨日 +685 明显加速，设计类技能包热度上升。

### 10. mvanhorn/last30days-skill

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/mvanhorn/last30days-skill |
| 简介 | AI 智能体技能：跨平台检索 Reddit、X、YouTube、HN、Polymarket 与全网信息，再合成有依据的摘要。 |
| 语言 | Python |
| 总 Star | 78,862 |
| 今日新增 | 754 stars today |
| 标签 | 信息研究、Agent Skills、自动化、Python、数据聚合 |

跨 Reddit、X、YouTube、HN、Polymarket 与全网检索并汇总近 30 天信息。日增 754 排第十，与 diagram-design 同属「研究 / 表达」类技能包。

### 11. google-labs-code/stitch-skills

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/google-labs-code/stitch-skills |
| 简介 | 为 Stitch MCP 服务设计的 Agent Skills 库，遵循 Agent Skills 开放标准，兼容 Antigravity、Gemini CLI、Claude Code、Cursor 等编码智能体。 |
| 语言 | TypeScript |
| 总 Star | 15,233 |
| 今日新增 | 468 stars today |
| 标签 | Google Labs、Agent Skills、MCP、设计工具、TypeScript |

Google Labs 为 Stitch MCP 服务提供的技能库，遵循开放标准兼容多种编码智能体。日增 468，是大厂把设计能力接入智能体的样板。

### 12. mjmirza/app-store-compliance

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/mjmirza/app-store-compliance |
| 简介 | 避开常见的 App Store 与 Google Play 审核拒绝：128 种拒绝模式与修复方案、隐私清单与数据安全检查、117 项法规时限（EU AI Act、DSA、COPPA、年龄法），并附 AI 编码智能体技能。 |
| 语言 | Shell |
| 总 Star | 10,150 |
| 今日新增 | 569 stars today |
| 标签 | 应用审核、合规、Agent Skills、Shell、隐私清单 |

把 128 类审核拒绝模式、隐私清单与 117 项法规时限整理成发布前检查表。日增 569，与榜首 Claude-BugHunter 构成开发与发布两端的门禁自动化。

### 13. Tracer-Cloud/opensre

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/Tracer-Cloud/opensre |
| 简介 | 面向 CI/CD 可靠性的开源智能体。 |
| 语言 | Python |
| 总 Star | 17,282 |
| 今日新增 | 316 stars today |
| 标签 | SRE、CI/CD、智能体、自动化、Python |

面向 CI/CD 可靠性的开源智能体，覆盖告警、GitLab CI 等运维场景。日增 316，是榜单中少数直接处理工作流可靠性的 AI 项目。

### 14. toeverything/AFFiNE

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/toeverything/AFFiNE |
| 简介 | 不止于 Notion 与 Miro：AFFiNE 是融合规划、整理与创作的下一代知识库，隐私优先、开源、可定制、开箱即用。 |
| 语言 | TypeScript |
| 总 Star | 81,236 |
| 今日新增 | 489 stars today |
| 标签 | 知识库、协作、本地优先、TypeScript、CRDT |

融合知识库、规划与创作的老牌开源项目，主打隐私优先与可定制。日增 489，与 NGINX 同为榜单里的成熟产品留存。

### 15. XiaoYouChR/Ghost-Downloader-3

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/XiaoYouChR/Ghost-Downloader-3 |
| 简介 | 你需要的下载器集大成者。 |
| 语言 | Python |
| 总 Star | 22,643 |
| 今日新增 | 826 stars today |
| 标签 | 下载器、异步、跨平台、Python、BT |

聚合多种协议与站点的中文下载工具，12-01 仍在推送。日增 826 为全榜第四，证明非 AI 实用工具依旧有强需求。

### 16. zhouxiaoka/autoclip

| 字段 | 内容 |
|------|------|
| 地址 | https://github.com/zhouxiaoka/autoclip |
| 简介 | AutoClip：开源版 OpusClip，本地优先 AI 剪辑与 MCP 服务，零订阅；一键把播客、访谈、课程等长视频剪成短视频，生成字幕、封面与发布文案，适配抖音、小红书、TikTok、Reels 与 YouTube Shorts。 |
| 语言 | Python |
| 总 Star | 20,127 |
| 今日新增 | 796 stars today |
| 标签 | AI视频剪辑、短视频、MCP、Python、本地优先 |

本地优先的开源 OpusClip 替代品，一键把长视频切片并生成字幕、封面与发布文案。日增 796 却排末位，是本期排序与星增背离最明显的项目。

---

## 观察

1. **16/16 留存且名次逐位不变。** 连续两期同一组项目、同一顺序，在本榜单过往运行中罕见；增量变化（如 diagram-design +208、CLI-Anything -107、stitch-skills -103）尚未大到足以改变排序。
2. **排序与日增继续脱钩。** 增量前三为 Claude-BugHunter（+1,590）、diagram-design（+893）、Ghost-Downloader-3（+826），分别排 1、9、15；firecrawl（+814）排 6，autoclip（+796）排末位。
3. **技能包覆盖开发全生命周期。** 从写代码（superpowers）、查漏洞（Claude-BugHunter）、过审核（app-store-compliance）到做图表与查资料（diagram-design、last30days-skill），AI 能力封装正从编码环节向周边工作扩散。
4. **非 AI 工具仍有位置。** Ghost-Downloader-3（+826）、AFFiNE（+489）、NGINX（+145）说明下载、知识库与基础设施类项目依然能进入日榜。
5. **时效提示。** 本期无停更多月项目；相对较久的是 CLI-Anything（最近推送 11-20）、minimind（11-26）、NGINX（11-27）、superpowers（11-28），其增量应理解为持续传播而非当天发版。
