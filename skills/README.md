# Stellar Compass 的 Skills 与定时任务

Skill 是一份可以重复使用的操作说明。仓库保存规则，ChatGPT 云端任务保存完整提示词，Codex 在本机读取同步规则。**修改本地文件不会自动更新云端任务或 Page。**

## 每天谁负责什么

| 北京时间 | 执行方 | 规则和产物 |
| --- | --- | --- |
| 08:00 | ChatGPT | [AI 技术晨报](ai-tech-daily/SKILL.md)筛选开发者动态，生成七章正文 |
| 08:00 附近 | ChatGPT | [全球重大事件雷达](global-event-radar/SKILL.md)跟进事件、市场和日程，生成七章正文 |
| 09:00 | 本机 Codex | [日报同步](chatgpt-report-sync/SKILL.md)读取两个固定 Page，校验当日稿，通过后构建、提交并推送 |
| 23:00 | WorkBuddy | [双榜编排入口](github-trending-reporter/SKILL.md)中的“每日情报同步”负责 GitHub 榜、[影视雷达](film-radar/SKILL.md)和票房，沿用独立流程 |

每份早报有三个去向。对话版供当天阅读，资料库中的 Markdown 文件按日期长期保存，固定 Page 只放最新一期。**09:00 发布读取固定 Page**，不会从聊天摘要、下载链接或历史 Markdown 自动补齐。看到聊天里有新闻，仍要核对 Page 是否更新。

## 如何维护或迁移两条云端任务

1. 在对应生成 Skill 中找到正文起点。晨报从 `每天生成一份「AI技术晨报」` 开始，雷达从 `生成一份“全球重大事件雷达”日报` 开始。跳过文件最上方的 Skill 元数据、标题和迁移提示。
2. 以 `【同步最新一期到当前私人 Page】` 为分界。前半段是原始完整提示词，含采集、分级、七章、分卷与归档。后半段从分界标题开始，规定 Page 正文格式及更新方式。
3. 私人 Page 的 Agent Instructions 保存前半段和后半段。更新指令时保留现有日报正文。固定 Page 的首尾标记必须成对，仅替换其间的当期内容及标记。新建 Page 时先准备一份已核实的完整日报，不能拿空模板当成已发布内容。
4. 编辑原有 ChatGPT 任务，依次拼接前半段、下方共用规则、后半段，段间空一行。将占位符换成该栏目私人 Page 的完整地址。保留原任务的时间、时区、对话和 Page 绑定。不要只写“请读取本地 SKILL.md”。
5. 保存后重新打开任务，核对全文、目标地址、启用状态和下次运行时间。每次变更后检查首期真实产物。若迁移设备，确认本机 Codex 可读取两个 Page，并按同步 Skill 重建 `outputs/chatgpt-sync/pages.json`。不要把私人 ID、令牌或快照放进 Git。

### 两条任务共用的提示词

```text
【执行顺序与异常处理】
按以上完整规则直接检索并准备七章，无需先读取 Page 或其他 Skill。输出对话版前实际执行两项写入，互不阻断。
1. 逐卷生成 Markdown，上传原目录并回读。Page 不可读也要完成这一步。
2. 使用 [@Pages](plugin://pages@openai-curated-remote) 和 $pages:maintain-space 更新 {{PAGE_URL}} 。写前读取该页和 Agent Instructions，失败重试一次，仍不可读仅跳过 Page 写入。下文“缺卷”指正文内容缺失。正文完整但文件生成或上传失败时，仍须用同一份完整正文调用 Page 编辑并回读。
分别报告文件生成、归档、Page 写入及回读结果。区分未调用、工具不可用、调用失败、核验成功和内容相同跳过。失败注明具体步骤、可见报错与重试结果，原因未知就写未知。写入结果不确定先回读，禁止用对话正文代替写入。
```

例如，正文七章齐全，但第 2 卷上传失败，仍可用完整正文同步 Page，归档则标记失败。如果只有第 1 卷正文，第 2 卷内容本身缺失，保留旧 Page，不能把残稿当成完整日报。

## 每天如何验收

- **归档**　检查原目录下的真实文件。单卷为 `栏目名-YYYY-MM-DD.md`，多卷依次为 `栏目名-YYYY-MM-DD-part01.md`、`-part02.md` 等。每卷含文件头不超过 8,000 个 Unicode 字符，卷号连续、总卷数一致。上传回执和回读结果分开记录。
- **Page**　核对开头 `REPORT_START ai-tech-daily YYYY-MM-DD` 和末尾 `REPORT_END ai-tech-daily YYYY-MM-DD`。雷达把栏目名换成 `global-event-radar`。主标题、日期、七章顺序和公开 HTTPS 来源必须与当期相符。同步只取 markdown 块，排除指令块。
- **本地**　确认设备在线、Codex 可运行、Node 22 和 Hugo 可用。快照保存在 `outputs/chatgpt-sync/`。在仓库根目录用下面的命令检查已有快照，不会联网取稿、创建日报或推送。

```powershell
node scripts/import-chatgpt-report.mjs ai-tech-daily --dry-run
node scripts/import-chatgpt-report.mjs global-event-radar --dry-run
```

检查历史快照时追加 `--date YYYY-MM-DD`，换成原始日期。正常发布由 [发布脚本](../scripts/publish-briefings.mjs) 执行，只接受上海当天的栏目。仅在获准发布并确认正文适合公开后运行以下命令。只有一个栏目通过时只传该栏目。

```powershell
npm run publish:briefings -- ai-tech-daily global-event-radar
```

脚本要求当前分支为 main、暂存区为空且本地与远端一致。它将 [导入结果](../scripts/import-chatgpt-report.mjs) 放到 `content/briefings/栏目名-日期/`，通过 `npm run check` 后只提交当期的 `index.md` 和 `report.json`，使用本地 Git 凭据推送。部署还要检查 GitHub Actions。不要把发布命令当作预检。

## 漏发时按这个顺序排查

| 观察到的情况 | 下一步 |
| --- | --- |
| 任务显示 completed，Page 仍是旧日期 | 查当日对话的执行回执，逐项核对读指令、生成文件、上传、编辑 Page 和回读。completed 只表示这轮任务已结束。 |
| 读取成功，写入未执行 | 先确认正文是否完整，再看是否实际调用文件和 Page 工具。没有调用详情时记录未知，不推断为权限问题。 |
| 上传返回成功，目录暂时查不到 | 按文件名和日期复查，确认是否已存在再决定是否补传，避免重复归档。 |
| Page 已更新，本机跳过 | 核对本机绑定、北京时间日期、首尾标记、七章及来源，运行上述预检。不要改日期绕过校验。 |
| 一份已发布，另一份失败 | 分别核对两栏。当天补齐后只重跑缺失栏目。旧日期需按原日期单独补录，不能用当天发布命令冒充补发。 |
| 推送失败 | 用 `git status -sb` 和 `git ls-remote origin refs/heads/main` 核对分支与提交，检查本地凭据。保留本地提交，禁止强推或重置。 |
