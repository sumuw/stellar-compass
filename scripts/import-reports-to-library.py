#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""批量把日报 md 导入资料库（github / film-radar 两个文件夹）。

用法：
  python3 scripts/import-reports-to-library.py --dry-run      # 只产出计划，不写远端
  python3 scripts/import-reports-to-library.py                # 正式导入
  python3 scripts/import-reports-to-library.py --only 2026-11-02
  python3 scripts/import-reports-to-library.py --list-existing # 只读核对已导入/待导入
  python3 scripts/import-reports-to-library.py --dry-run --print-content --only 2026-12-13

设计要点（与站点榜单页优化保持同一思路）：
- 不改任何历史文件：只读 index.md 与 ranking.json，能反推的统计就地生成。
- 资料库文档 = 从现有 JSON 反推的「本期数据」+ 增强「榜单明细」+ 原文全文。
- 新 bundle 带 summary 时额外输出「跨期变化」（环比 / 留存 / 新进 / 回归 /
  出榜 / 换血率）与 NEW / ↑↓ 状态列；历史没有这些字段时整块留空不显示。
- 历史保持不变：目标文件夹中同名节点一律跳过，不自动更新已导入文档；
  只有之后新生成的报告才会按最新优化生成增强内容。
- 口径约定：站点上 film-radar 页的统计层留空（无数值字段），资料库文档则按
  影视字段输出「本期数据」（收录作品 / 平台数 / 平均评分）。两者面向不同渠道，
  以资料库增强文档为该渠道的准据，不做互相回填。
- 剥离 YAML front matter，标题取自 front matter 的 title，原文保留。
- 单条失败不中断整批，最后打印汇总。
"""
import argparse
import json
import os
import re
import subprocess
import sys
from pathlib import Path

WORKSPACE = Path(__file__).resolve().parents[1]
SPACE_ID = "K9aXE6Sr18sM6OcoOqtmFW"
# 这两份此前已按文件名单独上传，跳过以免重复；事后统一改名
SKIP_SLUGS = {"github-daily-2026-11-03", "film-radar-daily-2026-11-03"}
FOLDERS = {
    "github": ("gOtvgM5JWHN4WdS3dR3Wuk", "content/rankings/github/daily", "github-daily-"),
    "film": ("z7G3nA9uTjvyfi13Yrw7K8", "content/rankings/film-radar/daily", "film-radar-daily-"),
}
FM_RE = re.compile(r"\A---\r?\n(.*?)\r?\n---\r?\n?", re.S)
NUMBER_RE = re.compile(r"[\d,]+")


class SkillDirError(RuntimeError):
    """资料库技能目录不可用。"""


class TitleLookupError(RuntimeError):
    """已导入节点查询失败；绝不能静默当成空集合，否则会重复导入。"""


def candidate_skill_dirs():
    """按优先级列出可能存放 library 技能包的目录。"""
    out = []
    env = os.environ.get("WORKBUDDY_LIBRARY_SKILL_DIR")
    if env:
        out.append(Path(env))
    home = Path.home()
    out.append(home / ".workbuddy/plugins/marketplaces/workbuddy-builtin/skills/library")
    for base in (Path(r"D:\Program Files\WorkBuddy"), Path(r"C:\Program Files\WorkBuddy")):
        versions = base / "versions"
        if versions.is_dir():
            for version in sorted((p for p in versions.iterdir() if p.is_dir()), key=lambda p: p.name, reverse=True):
                out.append(version / "resources/app.asar.unpacked/resources/plugins/workbuddy-builtin/skills/library")
        out.append(base / "resources/app.asar.unpacked/resources/plugins/workbuddy-builtin/skills/library")
    cache = home / ".workbuddy/plugins/cache/workbuddy-builtin"
    if cache.is_dir():
        cached = (p for p in cache.iterdir() if p.is_dir() and p.name.startswith("skill-library-"))
        out.extend(sorted(cached, key=lambda p: p.name, reverse=True))
    return out


def resolve_skill_dir(explicit=None):
    """返回含 space_api.py 与 doc/create_doc.py 的技能目录；显式路径无效时直接报错。"""
    if explicit:
        path = Path(explicit)
        if not _is_skill_dir(path):
            raise SkillDirError(f"--skill-dir 不是有效的资料库技能目录：{path}")
        return path
    for path in candidate_skill_dirs():
        if _is_skill_dir(path):
            return path
    return None


def _is_skill_dir(path):
    try:
        return (path / "space_api.py").is_file() and (path / "doc" / "create_doc.py").is_file()
    except OSError:
        return False


def split_front_matter(text):
    m = FM_RE.match(text)
    if not m:
        return {}, text
    meta = {}
    for line in m.group(1).splitlines():
        if ":" not in line or line.startswith((" ", "\t", "-")):
            continue
        k, v = line.split(":", 1)
        meta[k.strip()] = v.strip().strip('"').strip("'")
    return meta, text[m.end():]


def title_of(md_path):
    meta, _ = split_front_matter(md_path.read_text(encoding="utf-8"))
    return meta.get("title") or md_path.parent.name


def delta_value(item):
    m = NUMBER_RE.search(item.get("delta") or "")
    return int(m.group(0).replace(",", "")) if m else 0


def fmt(value):
    return f"{value:,}"


def cell(value):
    """Markdown 表格单元格：竖线转义、换行压平。"""
    return str(value if value is not None else "").replace("|", "\\|").replace("\r", " ").replace("\n", " ")


def bar(value, maximum, width=20):
    if maximum <= 0:
        return ""
    return "█" * max(1, round(value / maximum * width))


def stats_section(ranking):
    """只从当期 ranking.json 反推，历史没有任何额外字段也能生成。"""
    items = ranking.get("items") or []
    if not items:
        return ""
    if ranking.get("category") == "github":
        deltas = [(i, delta_value(i)) for i in items]
        total = sum(n for _, n in deltas)
        languages = {}
        for i in items:
            lang = i.get("language") or "未标注"
            languages[lang] = languages.get(lang, 0) + 1
        lines = ["## 本期数据", "", "| 指标 | 数值 |", "|------|------|",
                 f"| 上榜项目 | {len(items)} |"]
        if total > 0:
            lines.append(f"| 日增合计 | {fmt(total)} |")
        lines.append(f"| 语言种类 | {len(languages)} |")
        top = max(deltas, key=lambda pair: pair[1])
        if top[1] > 0:
            lines.append(f"| 增量榜首 | {cell(top[0].get('name'))}（+{fmt(top[1])}） |")
        lines.append("")
        if languages:
            ordered = sorted(languages.items(), key=lambda pair: (-pair[1], pair[0]))
            maximum = ordered[0][1]
            lines += ["### 语言分布", "", "| 语言 | 项目数 | 分布 |", "|------|--------|------|"]
            for lang, count in ordered:
                lines.append(f"| {cell(lang)} | {count} | {bar(count, maximum)} |")
            lines.append("")
        movers = [pair for pair in deltas if pair[1] > 0]
        movers.sort(key=lambda pair: -pair[1])
        if movers:
            lines += ["### 日增 Top 5", "", "| 项目 | 今日新增 | 对比 |", "|------|----------|------|"]
            for i, n in movers[:5]:
                lines.append(f"| {cell(i.get('name'))} | {fmt(n)} | {bar(n, movers[0][1])} |")
            lines.append("")
        return "\n".join(lines)

    return film_stats_section(ranking)


def film_score_value(item):
    """优先用新 bundle 的数值字段；历史字符串 score 用正则反推，绝不编造。"""
    value = item.get("scoreValue")
    if isinstance(value, (int, float)) and not isinstance(value, bool):
        return float(value)
    match = re.search(r"(\d{1,3})\s*/\s*100", str(item.get("score") or ""))
    return float(match.group(1)) if match else None


def film_stats_section(ranking):
    """影视渠道本期数据。站点统计层留空，资料库按影视字段输出（口径见文件头）。"""
    items = ranking.get("items") or []
    if not items:
        return ""
    real = [i for i in items if not i.get("briefing") and i.get("name") != "本期无新增正式推荐"]
    if not real:
        return ""
    platforms, scores, tiers = {}, [], {}
    for item in real:
        platform = item.get("platform") or "未标注"
        platforms[platform] = platforms.get(platform, 0) + 1
        value = film_score_value(item)
        if value is not None:
            scores.append(value)
        tier = item.get("scoreTier")
        if tier:
            tiers[tier] = tiers.get(tier, 0) + 1
    lines = ["## 本期数据", "", "| 指标 | 数值 |", "|------|------|",
             f"| 收录作品 | {len(real)} |", f"| 平台数 | {len(platforms)} |"]
    if scores:
        lines.append(f"| 平均评分 | {round(sum(scores) / len(scores), 1)} |")
    lines.append("")
    if tiers:
        ordered = sorted(tiers.items(), key=lambda pair: (-pair[1], pair[0]))
        maximum = ordered[0][1]
        lines += ["### 推荐等级分布", "", "| 等级 | 作品数 | 分布 |", "|------|--------|------|"]
        for tier, count in ordered:
            lines.append(f"| {tier} | {count} | {bar(count, maximum)} |")
        lines.append("")
    return "\n".join(lines)


def trend_section(summary):
    """仅当期 ranking.json 带 summary 时输出；历史整块留空。"""
    if not summary or not summary.get("prevDate"):
        return ""
    change = summary.get("deltaChangePct")
    change_text = "上期无日增数据，环比不适用" if change is None else f"{change:+d}%"
    names = lambda values: "、".join(values) if values else "无"
    gap = summary.get("prevGapDays")
    prev_label = cell(summary['prevDate'])
    if isinstance(gap, int) and gap > 1:
        prev_label += f"（间隔 {gap} 天，最近一期有数据的榜单）"
    lines = ["## 跨期变化", "", "| 指标 | 数值 |", "|------|------|",
             f"| 上期 | {prev_label}（{summary.get('prevItemCount', 0)} 席） |",
             f"| 环比 | 日增 {fmt(summary.get('deltaTotal', 0))}，较上期 {fmt(summary.get('prevDeltaTotal', 0))} {change_text} |",
             f"| 留存 | {summary.get('retained', 0)} 席 |",
             f"| 新上榜 | {summary.get('newCount', 0)} 个 |",
             f"| 回归 | {summary.get('returning', 0)} 个 |",
             f"| 出榜 | {summary.get('dropped', 0)} 席 |",
             f"| 换血率 | {summary.get('churnRate', 0)}%（新进含回归占本期） |", "",
             f"- 留存：{names(summary.get('retainedNames'))}",
             f"- 新上榜：{names(summary.get('newNames'))}"]
    if summary.get("returning"):
        lines.append(f"- 回归：{names(summary.get('returningNames'))}")
    lines += [f"- 出榜：{names(summary.get('droppedNames'))}", ""]
    return "\n".join(lines)


def status_text(item):
    status = item.get("status")
    if status == "new":
        return "NEW"
    if status == "return":
        return "回归"
    if status == "stay":
        change = item.get("rankChange")
        if change is None:
            return "持平"
        if change > 0:
            return f"↑{change}"
        if change < 0:
            return f"↓{abs(change)}"
        return "持平"
    return ""


def detail_section(ranking):
    items = ranking.get("items") or []
    if not items:
        return ""
    has_status = any(i.get("status") for i in items)
    if ranking.get("category") == "github":
        header = ["排名", "项目", "语言", "星标", "今日新增"]
        if has_status:
            header.append("状态")
        header += ["标签", "简评"]
        lines = ["## 榜单明细", "", "| " + " | ".join(header) + " |",
                 "|" + "|".join(["------"] * len(header)) + "|"]
        for i in items:
            row = [f"#{i.get('rank', '')}", cell(i.get("name")),
                   cell(i.get("language") or ""),
                   fmt(i["stars"]) if isinstance(i.get("stars"), (int, float)) else "",
                   f"+{fmt(delta_value(i))}" if delta_value(i) > 0 else cell(i.get("delta") or "")]
            if has_status:
                row.append(status_text(i))
            row += [cell("、".join(i.get("tags") or [])), cell(i.get("comment") or "")]
            lines.append("| " + " | ".join(row) + " |")
        return "\n".join(lines) + "\n"

    header = ["排名", "作品", "类型", "平台", "评分", "标签", "简评"]
    lines = ["## 榜单明细", "", "| " + " | ".join(header) + " |",
             "|" + "|".join(["------"] * len(header)) + "|"]
    for i in items:
        lines.append("| " + " | ".join([
            f"#{i.get('rank', '')}", cell(i.get("name")), cell(i.get("type") or ""),
            cell(i.get("platform") or ""), cell(i.get("score") if i.get("score") is not None else ""),
            cell("、".join(i.get("tags") or [])), cell(i.get("comment") or ""),
        ]) + " |")
    return "\n".join(lines) + "\n"


def render_enhanced(body, ranking):
    """从现有 index.md 正文与 ranking.json 生成资料库文档，不改历史文件。"""
    parts = [stats_section(ranking), trend_section(ranking.get("summary")), detail_section(ranking)]
    enhanced = "\n".join(p for p in parts if p).strip()
    if not enhanced:
        return body
    return f"{enhanced}\n\n---\n\n{body.strip()}\n"


def existing_titles(folder_id, skill_dir):
    """查询目标文件夹已有节点标题；查询失败必须显式报错，避免重复导入。

    注意：space_api.py 只接受 api-manifest.json 声明的参数，既没有 --limit，
    也没有复数形式的 space.workspace.list-nodes。旧调用两者都写错，异常被
    except 吞成空集合，去重实际完全失效。
    """
    cmd = [sys.executable, str(skill_dir / "space_api.py"), "space.workspace.list-node",
           "--space-id", SPACE_ID, "--parent-node-id", folder_id]
    out = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8")
    if out.returncode != 0:
        raise TitleLookupError(f"查询已导入节点失败：{(out.stderr or out.stdout).strip()[:200]}")
    try:
        data = json.loads(out.stdout.strip().splitlines()[-1])
    except (ValueError, IndexError) as exc:
        raise TitleLookupError(f"解析已导入节点失败：{exc}") from exc
    if not isinstance(data, dict) or data.get("error"):
        raise TitleLookupError(f"查询已导入节点返回错误：{str(data.get('error') if isinstance(data, dict) else data)[:200]}")
    nodes = (data.get("data") or {}).get("nodes") or []
    if not isinstance(nodes, list):
        raise TitleLookupError("已导入节点返回结构异常：nodes 不是数组")
    return {n["title"] for n in nodes if isinstance(n, dict) and n.get("title")}


def local_bundles(folder):
    if not folder.is_dir():
        return []
    return sorted(p for p in folder.iterdir() if p.is_dir() and (p / "index.md").exists())


def list_existing(root, skill_dir):
    """只读核对：打印已导入 / 本地 / 待导入，不写远端、不改历史。"""
    for cat, (folder_id, relative, _prefix) in FOLDERS.items():
        bundles = local_bundles(root / relative)
        if not bundles:
            continue
        try:
            titles = existing_titles(folder_id, skill_dir) if skill_dir else set()
        except TitleLookupError as exc:
            print(f"[warn] {cat}：{exc}")
            titles = set()
        pending = [p for p in bundles
                   if p.name not in SKIP_SLUGS and title_of(p / "index.md") not in titles]
        print(f"[{cat}] 已导入 {len(titles)} / 本地 {len(bundles)} / 待导入 {len(pending)}")
        for p in pending[:10]:
            print(f"  - {p.name}")
        if len(pending) > 10:
            print(f"  ... 另有 {len(pending) - 10} 份")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--only", help="只处理日期包含该子串的条目，如 2026-10")
    ap.add_argument("--root", default=str(WORKSPACE), help="content 所在根目录，默认项目根")
    ap.add_argument("--skill-dir", help="显式指定资料库技能目录（默认自动探测）")
    ap.add_argument("--list-existing", action="store_true",
                    help="只读核对已导入与待导入清单，不写远端")
    ap.add_argument("--print-content", action="store_true",
                    help="dry-run 时把生成的增强正文打到 stdout，便于校验")
    args = ap.parse_args()
    root = Path(args.root)

    try:
        skill_dir = resolve_skill_dir(args.skill_dir)
    except SkillDirError as exc:
        sys.exit(f"错误：{exc}")
    needs_skill_dir = not args.dry_run or args.list_existing
    if needs_skill_dir and skill_dir is None:
        sys.exit("错误：未找到资料库技能目录（需含 space_api.py 与 doc/create_doc.py），"
                 "请用 --skill-dir 指定或设置 WORKBUDDY_LIBRARY_SKILL_DIR")

    if args.list_existing:
        list_existing(root, skill_dir)
        return

    total = ok = skip = fail = 0
    failures = []
    for cat, (folder_id, relative, prefix) in FOLDERS.items():
        folder = root / relative
        if not folder.is_dir():
            continue
        try:
            titles = existing_titles(folder_id, skill_dir) if not args.dry_run else set()
        except TitleLookupError as exc:
            sys.exit(f"错误：{exc}（已导入节点查询失败时拒绝导入，避免重复）")
        for bundle in local_bundles(folder):
            slug = bundle.name
            if slug in SKIP_SLUGS:
                skip += 1
                continue
            if args.only and args.only not in slug:
                continue
            meta, body = split_front_matter((bundle / "index.md").read_text(encoding="utf-8"))
            title = meta.get("title") or slug
            if title in titles:
                skip += 1
                continue
            try:
                ranking = json.loads((bundle / "ranking.json").read_text(encoding="utf-8"))
            except (OSError, ValueError):
                ranking = {}
            content = render_enhanced(body, ranking)
            total += 1
            if args.dry_run:
                print(f"[plan] {cat}\t{title}\t{len(content)}B (原文 {len(body)}B)")
                if args.print_content:
                    print(content)
                continue
            tmp = root / ".tmp" / f"{slug}.md"
            tmp.parent.mkdir(exist_ok=True)
            tmp.write_text(content, encoding="utf-8")
            cmd = [sys.executable, str(skill_dir / "doc/create_doc.py"),
                   "--title", title, "--space-id", SPACE_ID, "--parent-id", folder_id,
                   "--content-file", str(tmp)]
            r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8")
            line = (r.stdout or "").strip().splitlines()
            head = line[0] if line else ""
            if head.startswith("KS_DOC_CREATE"):
                ok += 1
                print(f"[ok] {cat}\t{title}")
            else:
                fail += 1
                failures.append((title, head[:200] or (r.stderr or "")[:200]))
                print(f"[fail] {cat}\t{title}\t{head[:120]}")
    print(f"\n汇总：新增 {ok} / 跳过已存在 {skip} / 失败 {fail}（计划 {total}）")
    for t, msg in failures:
        print(f"  - {t}: {msg}")


if __name__ == "__main__":
    main()
