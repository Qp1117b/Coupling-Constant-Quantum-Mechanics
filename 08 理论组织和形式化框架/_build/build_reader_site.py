# -*- coding: utf-8 -*-
"""
维度7（核心） · 展示可视化 · staging 环节（为 VitePress 研究站供料，v1.9.20）

  MkDocs 阅读站已废弃（v1.9.20 起唯一站点为 VitePress 研究站）。
  本脚本仅保留 staging 功能：把理论文档复制到 _build/mkdocs_src/docs/，
  生成悬浮卡/检索/术语/讲稿数据，供 build_vitepress_site.py 使用。

  · 搜索 = lunr.js + 官方 `zh` 支持 + **jieba 中文分词**（构建期）
    —— 另生成 **CQM 用户词典**（概念名/同义词/符号名/缺口编号）实现术语级检索
  · 数学 = pymdownx.arithmatex + `tex-svg.js`（复用 VitePress 研究站 MathJax bundle）

语料口径与 `build_reader.py` 完全一致（根 README + 01–07 + 一体化研究/附录，全部**只读**）：
  · staging 复制到 `_build/mkdocs_src/docs/`（在 _build 内 → 不计产品文件、不进 md 扫描）
  · 跨文档 .md 链接改写为 staged 文件名；被引用的图片/附件复制到 `docs/_src/`
  · 01–07 理论文本永不修改

产出：
  _build/mkdocs.yml、_build/mkdocs_src/…（中间物，供 build_vitepress_site.py 使用）
运行：python build_reader_site.py
"""
import glob
import html
import io
import json
import os
import re
import shutil
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT08 = os.path.dirname(HERE)
ROOT = os.path.dirname(ROOT08)
SITE = os.path.join(ROOT08, "10_展示可视化", "阅读站")
STAGE = os.path.join(HERE, "mkdocs_src")
DOCS = os.path.join(STAGE, "docs")
CONF = os.path.join(HERE, "mkdocs.yml")
REF_YAML = os.path.join(ROOT08, "00_外部引用", "引用清单.yaml")
TEX_SVG = os.path.join(ROOT08, "10_展示可视化", "阅读站VitePress", ".vitepress", "dist", "tex-svg.js")

INCLUDE_DIRS = [
    "00 第一性研究", "01 核心理论", "02 量子引力", "03 引力与退相干", "04 前沿研究",
    "05 方法论与批判", "06 超导", "07 精细引力（FG）",
                 "08 理论组织和形式化框架/附录",
]
DOC_RE = re.compile(
    r"-\s*\{id:\s*(D\d+),\s*path:\s*([^,]+),\s*title:\s*([^,]+),\s*layer:\s*(\d+),\s*type:\s*([^}]+)\}")
LAYER_NAME = {0: "权威基准", 1: "理论主干", 2: "专题深化", 3: "涌现与应用", 4: "形式化与方案"}
LINK_RE = re.compile(r"(!?)\[([^\]]*)\]\(([^)]+)\)")
MATH_PIPE_RE = re.compile(
    r'(?<!\\)\$\$[\s\S]+?(?<!\\)\$\$'
    r'|(?<!\\)\$(?!\$)(?:[^$\n]|\\\$)+?(?<!\\)\$(?!\$)'
)


def escape_pipe_in_math(text):
    """把 $...$ / $$...$$ 公式中未转义的 | 替换为 \\vert，避免 Markdown 表格列分隔符冲突。"""
    def repl(m):
        return re.sub(r'(?<!\\)\|', r'\\vert', m.group(0))
    return MATH_PIPE_RE.sub(repl, text)


def read(p):
    with io.open(p, encoding="utf-8") as f:
        return f.read()


def registry():
    reg = {}
    for m in DOC_RE.finditer(read(REF_YAML)):
        reg[m.group(2).strip().replace("\\", "/")] = {
            "id": m.group(1), "title": m.group(3).strip(),
            "layer": int(m.group(4)), "type": m.group(5).strip()}
    return reg


def collect():
    paths = []
    rp = os.path.join(ROOT, "README.md")
    if os.path.isfile(rp):
        paths.append("README.md")
    for d in INCLUDE_DIRS:
        for p in sorted(glob.glob(os.path.join(ROOT, d, "**", "*.md"), recursive=True)):
            rel = os.path.relpath(p, ROOT).replace("\\", "/")
            if "/godot_project/" in rel:
                continue  # Godot 工程文档（AI 代理规则/插件说明），非理论文本
            if os.path.basename(rel) == "AGENTS.md":
                continue  # 目录级规范（协作规则），非理论语料（与 08／10 探索层 AGENTS.md 同处理）
            paths.append(rel)
    return paths


def safe_name(staged):
    base = os.path.basename(staged)
    if base.endswith(".md"):
        base = base[:-3]
    return re.sub(r"[^\w\-]+", "_", base).strip("_") + ".md"


def build_user_dict():
    """jieba 用户词典：概念名/同义词/符号名与符号/缺口编号（术语级检索）。"""
    import csv as _csv
    terms = {}
    def add(t, w=100, pos="nz"):
        t = (t or "").strip()
        if len(t) >= 2:
            terms.setdefault(t, (w, pos))
    cpath = os.path.join(ROOT08, "01_结构化数据", "概念表.csv")
    with io.open(cpath, encoding="utf-8-sig", newline="") as f:
        for r in _csv.DictReader(f):
            add(r["name"], 200)
            for s in (r.get("synonyms") or "").split(","):
                add(s, 150)
    spath = os.path.join(ROOT08, "09_桥接与翻译", "符号对照表.csv")
    if os.path.isfile(spath):
        with io.open(spath, encoding="utf-8-sig", newline="") as f:
            for r in _csv.DictReader(f):
                add(r.get("name"), 150)
                add(r.get("symbol"), 80)
    for n in list(range(1, 23)):
        add(f"G{n}", 60); add(f"N{n}", 60)
    add("缺口"); add("相变量子"); add("量纲发生学"); add("同步算符")
    out = os.path.join(HERE, "cqm_user_dict.txt")
    with io.open(out, "w", encoding="utf-8", newline="\n") as f:
        for t, (w, pos) in sorted(terms.items()):
            f.write(f"{t} {w} {pos}\n")
    return out, len(terms)


def stage_docs(reg):
    if os.path.exists(STAGE):
        shutil.rmtree(STAGE)
    os.makedirs(os.path.join(DOCS, "_src"), exist_ok=True)
    corpus = collect()
    staged_map, unreg = {}, 0
    plan = []
    for rel in corpus:
        src = os.path.join(ROOT, rel)
        meta = reg.get(rel)
        if meta:
            sid, title, layer = meta["id"], meta["title"], meta["layer"]
        else:
            unreg += 1
            sid, title, layer = f"F{unreg:02d}", os.path.basename(rel)[:-3], 9
        name = safe_name(f"{sid}_{title}")
        plan.append((rel, src, sid, name, title, layer))
        staged_map[rel] = (sid, name, title, layer)
    # index.md ← 根 README（站首页）
    root_src = os.path.join(ROOT, "README.md")
    index_content = read(root_src) if os.path.isfile(root_src) else "# CQM 理论\n"
    # 链接改写（先全量映射表，再逐篇改写）
    def resolve(target, src_dir):
        t = target.split("#", 1)[0].split("?", 1)[0]
        if not t or t.startswith(("http://", "https://", "mailto:", "tel:")):
            return None, target
        p = os.path.normpath(os.path.join(src_dir, t.replace("/", os.sep)))
        if os.path.isfile(p):
            return os.path.relpath(p, ROOT).replace("\\", "/"), target
        return None, target

    def rewrite(text, src_path, cur_out):
        """改写链接；href 相对**当前文件的输出位置**计算（支持 docs 根与 docs/_src 深层）。"""
        src_dir = os.path.dirname(src_path)
        cur_dir = os.path.dirname(cur_out) or "."
        def href_for(out_path):
            return os.path.relpath(out_path, cur_dir).replace("\\", "/").replace(" ", "%20")
        def repl(m):
            bang, label, target = m.group(1), m.group(2), m.group(3).strip()
            # 剥离可选的 "标题" 尾注（允许目标含空格，如 "01 核心理论/xxx.md"）
            tm = re.search(r'\s+"[^"]*"$', target)
            if tm:
                target = target[:tm.start()]
            anchor = ""
            if "#" in target:
                target, anc = target.split("#", 1)
                anchor = "#" + anc
            target = target.replace("%20", " ").strip()
            if target.startswith(("http://", "https://", "mailto:", "tel:")):
                return m.group(0)
            # 目录链接（如 "08 理论组织和形式化框架/04_Lean对接/Lean源码/"）站内无对应页 → 降级为纯文本
            if target.rstrip().endswith(("/", "\\")):
                return label
            rel, _ = resolve(target, src_dir)
            if rel is None:
                return m.group(0)
            if os.path.isdir(os.path.join(ROOT, rel)):
                return label
            if rel in staged_map:
                return f"{bang}[{label}]({href_for(staged_map[rel][1])}{anchor})"
            # 非语料文件：复制进 docs/_src（md 内容按其输出位置同步改写）并改写引用
            src_abs = os.path.join(ROOT, rel)
            dst_rel = "_src/" + rel.replace("\\", "/")
            dst_abs = os.path.join(DOCS, dst_rel.replace("/", os.sep))
            os.makedirs(os.path.dirname(dst_abs), exist_ok=True)
            if not os.path.exists(dst_abs):
                if src_abs.lower().endswith(".md"):
                    with io.open(dst_abs, "w", encoding="utf-8", newline="\n") as f:
                        f.write(rewrite(read(src_abs), src_abs, dst_rel))
                else:
                    shutil.copyfile(src_abs, dst_abs)
            return f"{bang}[{label}]({href_for(dst_rel)}{anchor})"
        return LINK_RE.sub(repl, text)

    for rel, src, sid, name, title, layer in plan:
        text = rewrite(read(src), src, name)
        with io.open(os.path.join(DOCS, name), "w", encoding="utf-8", newline="\n") as f:
            f.write(text)
    index_content = rewrite(index_content, root_src, "index.md")
    with io.open(os.path.join(DOCS, "index.md"), "w", encoding="utf-8", newline="\n") as f:
        f.write(index_content)
    # assets：MathJax 本地化
    adir = os.path.join(DOCS, "assets")
    os.makedirs(adir, exist_ok=True)
    os.makedirs(os.path.join(adir, "stylesheets"), exist_ok=True)
    if os.path.isfile(TEX_SVG):
        shutil.copyfile(TEX_SVG, os.path.join(adir, "tex-svg.js"))
    else:
        print(f"[WARN] tex-svg.js 源缺失：{TEX_SVG}")
    with io.open(os.path.join(adir, "math-config.js"), "w", encoding="utf-8", newline="\n") as f:
        f.write(
            "window.MathJax = {\n"
            "  tex: {\n"
            "    inlineMath: [['$','$'],['\\\\(','\\\\)']],\n"
            "    displayMath: [['$$','$$'],['\\\\[','\\\\]']],\n"
            "    processEscapes: true,\n"
            "    macros: { xRightarrow: ['\\\\overset{#1}{\\\\Longrightarrow}', 1] }\n"
            "  },\n"
            "  svg: { fontCache: 'global' },\n"
            "  options: { skipHtmlTags: ['script','noscript','style','textarea','pre','code'] }\n"
            "};\n")
    return staged_map, unreg


def write_support_assets(staged_map):
    """生成反链数据/注入脚本/品牌样式（阅读站"好用/好看"三件套）。"""
    # ---- 反链：扫描 staged 文档中的站内链接，倒排 ----
    name2info = {name: (sid, title) for rel, (sid, name, title, layer) in staged_map.items()}
    back = {}
    link_re = re.compile(r"\]\((?:\./)?(D\d+_[^)]+?\.md|F\d+_[^)]+?\.md)\)")
    for fn in os.listdir(DOCS):
        if not fn.endswith(".md"):
            continue
        txt = io.open(os.path.join(DOCS, fn), encoding="utf-8").read()
        src = name2info.get(fn, ("", fn[:-3]))
        for m in link_re.finditer(txt):
            tgt = m.group(1)
            if tgt == fn:
                continue
            lst = back.setdefault(tgt[:-3] + ".html", [])
            if (src[1], src[0]) not in [(x["title"], x["sid"]) for x in lst]:
                lst.append({"title": src[1], "sid": src[0], "file": fn[:-3] + ".html"})
    adir = os.path.join(DOCS, "assets")
    os.makedirs(adir, exist_ok=True)
    with io.open(os.path.join(adir, "backlinks.js"), "w", encoding="utf-8", newline="\n") as f:
        f.write("window.__CQM_BACKLINKS=" + json.dumps(back, ensure_ascii=False) + ";\n")
    # ---- 注入脚本：页尾「被引用」区块 ----
    with io.open(os.path.join(adir, "backlink-inject.js"), "w", encoding="utf-8", newline="\n") as f:
        f.write(r"""(function () {
  function curFile() {
    try { return decodeURIComponent(location.pathname.split("/").pop()); }
    catch (e) { return location.pathname.split("/").pop(); }
  }
  function go() {
    var data = window.__CQM_BACKLINKS, file = curFile();
    if (!data || !data[file]) return;
    var art = document.querySelector("article");
    if (!art) { setTimeout(go, 200); return; }
    if (art.querySelector(".cqm-backlinks")) return;
    var box = document.createElement("section");
    box.className = "cqm-backlinks md-typeset";
    var h = document.createElement("h2");
    h.textContent = "被引用（" + data[file].length + "）";
    box.appendChild(h);
    var ul = document.createElement("ul");
    data[file].forEach(function (it) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "./" + it.file;
      a.textContent = it.title + (it.sid ? " [" + it.sid + "]" : "");
      li.appendChild(a);
      ul.appendChild(li);
    });
    box.appendChild(ul);
    art.appendChild(box);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go);
  else go();
})();
""")
    # ---- 品牌样式：项目深蓝渐变 + CJK 排版 + 反链卡片 ----
    with io.open(os.path.join(adir, "stylesheets", "extra.css"), "w", encoding="utf-8", newline="\n") as f:
        f.write("""/* CQM 阅读站定制（构建期生成）：品牌色 + CJK 排版 + 反链卡片 */
:root {
  --cqm-blue: #2f6fb5;
  --cqm-deep: #22456b;
  --cqm-cyan: #38bdf8;
  --cqm-violet: #a78bfa;
}
/* 头部品牌渐变（覆盖 primary 纯色） */
.md-header {
  background: linear-gradient(120deg, var(--cqm-deep), var(--cqm-blue) 70%, #3578c4);
  box-shadow: 0 2px 14px rgba(34, 69, 107, .35);
}
.md-header__button.md-logo { opacity: .95; }
.md-typeset h1 { letter-spacing: .01em; }
.md-typeset h2 { border-bottom: 1px solid rgba(47, 111, 181, .18); padding-bottom: .2em; }
.md-typeset h2::before,
.md-typeset h3::before {
  content: ""; display: inline-block; width: 3px; height: .95em;
  margin-right: .5em; vertical-align: -.12em; border-radius: 2px;
  background: linear-gradient(180deg, var(--cqm-blue), var(--cqm-violet));
}
/* CJK 排版：行宽/行高/段距 */
.md-typeset { font-size: 15.5px; line-height: 1.95; letter-spacing: .01em; }
.md-typeset p { margin: .85em 0; text-align: justify; }
.md-typeset table { font-size: .82em; }
.md-typeset table th { background: rgba(47, 111, 181, .08); }
.md-typeset table tr:hover td { background: rgba(47, 111, 181, .05); }
.md-typeset code {
  font-family: Consolas, "Cascadia Mono", "Microsoft YaHei", monospace;
  font-size: .86em; background: rgba(47, 111, 181, .08); color: #1c3d5e;
  border-radius: 4px; padding: .1em .35em;
}
[data-md-color-scheme="slate"] .md-typeset code { color: #bcd6f0; background: rgba(120, 170, 230, .13); }
.md-typeset pre { border-radius: 10px; }
.md-typeset blockquote {
  border-left: 3px solid var(--cqm-cyan);
  background: rgba(56, 197, 248, .06); border-radius: 0 8px 8px 0; padding: .5em .9em;
}
.md-typeset blockquote p { text-align: left; }  /* 含行内公式时 justify 会拉开字距 */
.md-typeset .admonition, .md-typeset details { border-radius: 10px; }
/* 目录栏强调 */
.md-nav__title { font-weight: 600; }
.md-sidebar--primary .md-nav__item--active > .md-nav__link { font-weight: 600; }
/* 反链卡片 */
.cqm-backlinks {
  margin-top: 2.2em; padding: 1em 1.3em; border-radius: 12px;
  border: 1px solid rgba(47, 111, 181, .25);
  background: linear-gradient(135deg, rgba(47, 111, 181, .07), rgba(167, 139, 250, .06));
}
.cqm-backlinks h2 { font-size: 1.05em; margin: 0 0 .5em; border: 0 !important; }
.cqm-backlinks h2::before { display: none; }
.cqm-backlinks ul { margin: 0; padding-left: 1.2em; }
.cqm-backlinks li { margin: .25em 0; }
/* 公式容器不被裁切 */
mjx-container { overflow-x: auto; overflow-y: hidden; max-width: 100%; }
mjx-container[display="true"] { margin: .9em 0; }
/* 滚动条（WebKit/Blink） */
::-webkit-scrollbar { width: 10px; height: 10px; }
::-webkit-scrollbar-thumb { background: rgba(47, 111, 181, .45); border-radius: 6px; }
::-webkit-scrollbar-track { background: transparent; }
""")


# ==================== 阅读站增强：术语悬浮 · 缺口徽章 · 高级搜索 · 展开链 ====================
# 数据全部来自既有产物（概念表 / 概念别名表 / 缺口编号对照 / 命题表 / 符号对照表 / 证据映射），
# 卡片里的定义与引文一律**逐字**取自这些表，不在本脚本里改写任何表述。

D00 = os.path.join(ROOT08, "00_外部引用")
D01 = os.path.join(ROOT08, "01_结构化数据")
D09 = os.path.join(ROOT08, "09_桥接与翻译")
CHAIN_PAGE = "L000_展开链.md"
LECT_DIR = os.path.join(ROOT08, "10_展示可视化", "讲稿")
# 可视化整合：把原本分散的四个自包含 HTML 收进阅读站（assets/viz/ 下，iframe 内嵌）。
# 每项 = (源相对 10_展示可视化 的路径, 落地文件名, 需一并复制的伴随文件, 栏目标题, 一句话说明)
VIZ_SOURCES = [
    ("源_可视化/超图交互.html", "viz_超图交互.html", ("cytoscape.min.js", "cytoscape.min.js"),
     "可推演超图", "Cytoscape.js 多层超图：6 种布局、邻域聚焦、有向路径、派生级联回放、命题/缺口层开关"),
    ("源_可视化/研究驾驶舱/index.html", "viz_研究驾驶舱.html", ("data.json", "驾驶舱数据.json"),
     "研究驾驶舱", "9 面板 + 内联 SVG 图表 + 全局检索 + 证据面板（215 条断言）+ 质量看板"),
    ("源_可视化/检索台/index.html", "viz_检索台.html", None,
     "检索台", "图谱检索（分面/别名/证据/上下游）+ 全文 BM25 + 证据复核 + 质量看板 + SPARQL 能力问答"),
    ("../04_Lean对接/蓝图/index.html", "viz_蓝图.html", None,
     "形式化蓝图", "Lean ↔ 概念 ↔ 缺口交互蓝图（映射覆盖环、声明构成、axiom 待证清单）"),
]
VIZ_LINK_FIX = [
    ('href="../交互式可视化/超图交互.html"', 'href="V001_可推演超图.html"'),
    ('href="../检索台/index.html"', 'href="V003_检索台.html"'),
    ('href="../蓝图/index.html"', 'href="V004_形式化蓝图.html"'),
    ('href="../阅读站/index.html"', 'href="index.html"'),
]
# 讲稿的深度分层（构建期配置，运行期由 cqm-enhance.js 按二级标题打标）：
# 1 导读 / 2 概念 / 3 链条 / 4 技术；键为二级标题前缀，未命中的章节取默认 3。
LECT_DEPTH_DEFAULT = 3
LECT_DEPTH_MAP = {
    "卷首": 1,
    "第一章": 1,
    "第二章": 2,
    "第三章": 3,
    "第四章": 3,
    "第五章": 3,
    "第六章": 3,
    "第七章": 3,
    "附录 A": 4,
    "附录 B": 4,
    "附录 C": 2,
}
LECT_DEPTH_LEVELS = {"1": "导读", "2": "概念", "3": "链条", "4": "技术"}
# 命中这些词的块**不随深度隐藏**（断点与限定语必须在任何深度可见）。
# 只认「缺口状态」与「限定语」两类，不用泛词（"缺口""不得"满篇都是，会把滑杆废掉）。
LECT_DEPTH_FORCE = ["未闭合", "待证明", "axiom", "构造后验", "待独立复现", "有待确定"]
LECT_DEPTH_FORCE_RE = r"缺口\s*[CGN]|[CG]\d{1,2}\b|N[1-4]\b|H3\.\d"
ARROW_RE = re.compile(r"[→⇒]")
CHAIN_MIN_ARROWS, CHAIN_MAX_SPAN = 3, 240
# 行内公式区间（$$…$$ / $…$，不跨行）。片段切分时必须避开这些区间——
# 否则回扫到的分隔符若落在公式里（例如 $m_e \propto |x|_5$ 中的那个 |，
# 被当成表格竖线），切出来的片段就会以公式中段开头，$ 配不成对，
# 于是后半段 $ 与下一段 $ 错配，导致 \mathbb{Q}_2 之类原样裸露、中文被当公式排。
MATH_SPAN_RE = re.compile(r"\$\$[^$\n]+\$\$|\$[^$\n]+?\$")
CHAIN_SOURCES = ["README.md", "01 核心理论", "02 量子引力", "03 引力与退相干",
                 "04 前沿研究", "05 方法论与批判", "06 超导", "07 精细引力（FG）"]
STATE_WORDS = ["已证", "未闭合", "待证明", "假设", "构造", "axiom", "猜想", "占位", "闭合"]
GAP_RE = re.compile(r"\bG(\d{1,2})\b|缺口\s*([CN])\b|\bC\d{3}\b|\bN[1-4]\b")


def _csv(path):
    import csv as _c
    if not os.path.isfile(path):
        return []
    with io.open(path, encoding="utf-8-sig", newline="") as f:
        return list(_c.DictReader(f))


def _esc(s):
    return (str(s or "").replace("&", "&amp;").replace("<", "&lt;")
            .replace(">", "&gt;").replace('"', "&quot;"))


def _mathify(s):
    """卡片里的 $...$ / $$...$$ 转成 MathJax 认识的分界符（页面正文由 arithmatex 处理，
    但卡片是运行期动态插入的，MathJax 不再扫描，故在构建期转换）。

    另修一类**丢了定界符的公式片段**：证据引文由字符区间从 `$$…$$` 多行块里截出单行，
    `$` 留在别的行（实测 `证据映射.csv` 7 条：如 `\\text{GL(5) 潜能先在}`）。这类文本
    既无 `$` 可转，就直接裸露。判据保守——**无 `$`、无 `\\(`、花括号配平、且含确定属于
    公式的宏**（\\text{}、\\xrightarrow、\\boxed 等）时，整段按行内公式排。定界符缺失+
    截断的（花括号不配平）不动，交人工判定。若字符串已含 `\\(...\\)` 定界符（来自步骤 2
    的 `$...$` 转换）或 `\\[...\\]` 定界符（来自步骤 1 的 `$$...$$` 转换），不再整体包裹，
    避免嵌套定界符导致 MathJax 解析错乱。
    """
    s = str(s or "")
    s = re.sub(r"\$\$(.+?)\$\$", r"\\[\1\\]", s, flags=re.S)
    s = re.sub(r"\$(.+?)\$", r"\\(\1\\)", s)
    if ("$" not in s and "\\(" not in s and "\\)" not in s
            and "\\[" not in s and "\\]" not in s
            and s.count("{") == s.count("}")
            and _BARE_FORMULA_RE.search(s)):
        s = "\\(" + s.strip() + "\\)"
    return s


# 「确定属于公式」的宏白名单：只认整段确为公式片段的情形，避免把散文误当公式。
_BARE_FORMULA_RE = re.compile(
    r"\\text\{|\\xrightarrow|\\xRightarrow|\\boxed|\\frac|\\underbrace|"
    r"\\mathrm\{|\\mathbb\{|\\Longrightarrow|\\longrightarrow|"
    r"\\mathfrak|\\hat\b|\\partial|\\det\b|\\epsilon|\\gamma|\\delta|"
    r"\\beta|\\rho|\\mu\b|\\xi|\\ln\b|\\nabla|\\alpha|\\bar\b|\\sqrt")


def collect_chain_steps(layer_of):
    """只读扫描 01–07 + README 的箭头链条句（逐字），按 文档层级 + 行号 排序。"""
    out = []
    for rel_top in CHAIN_SOURCES:
        p = os.path.join(ROOT, rel_top)
        files = [p] if os.path.isfile(p) else [
            os.path.join(dp, fn) for dp, _, fns in os.walk(p) for fn in fns if fn.endswith(".md")]
        for fp in files:
            rel = os.path.relpath(fp, ROOT).replace("\\", "/")
            text = io.open(fp, encoding="utf-8", errors="replace").read()
            base = 0
            for ln, line in enumerate(text.splitlines(), 1):
                pos = [m.start() for m in ARROW_RE.finditer(line)]
                if len(pos) >= CHAIN_MIN_ARROWS:
                    lo, hi = pos[0], pos[-1]
                    spans = [(m.start(), m.end()) for m in MATH_SPAN_RE.finditer(line)]

                    def _outside(i):
                        return not any(a <= i < b for a, b in spans)

                    st = 0
                    # 回扫最近的分隔符，但**跳过公式区间内**的命中（见 MATH_SPAN_RE 注释）。
                    lim = max(lo - 20, 0)
                    for ch in ("，", "。", "|", "：", "；"):
                        k = lim
                        while k > 0:
                            j = line.rfind(ch, 0, k)
                            if j < 0:
                                break
                            if _outside(j):
                                st = max(st, j + 1)
                                break
                            k = j
                    en = len(line)
                    for ch in ("。", "；", "|"):
                        k = hi + 1
                        while k < len(line):
                            j = line.find(ch, k)
                            if j < 0:
                                break
                            if _outside(j):
                                en = min(en, j + 1)
                                break
                            k = j + 1
                    raw = line[st:en]
                    lead = len(raw) - len(raw.lstrip())
                    span = raw.strip()
                    if len(span) > CHAIN_MAX_SPAN:
                        cut = CHAIN_MAX_SPAN
                        for a, b in spans:          # 切点若落在公式内 → 退到该公式之前
                            if a - (st + lead) <= cut < b - (st + lead):
                                cut = max(0, a - (st + lead))
                                break
                        span = span[:cut].rstrip() + "…"
                    out.append({
                        "doc": rel, "line": ln, "start": base + st, "end": base + st + len(span),
                        "text": span, "layer": layer_of.get(rel, 9),
                        "states": [w for w in STATE_WORDS if w in span],
                        "gaps": list(dict.fromkeys(m.group(0).strip() for m in GAP_RE.finditer(line))),
                    })
                base += len(line) + 1
    seen, uniq = set(), []
    for h in out:
        key = re.sub(r"[^0-9A-Za-z\u4e00-\u9fff]+", "", h["text"])
        if len(key) < 12 or key in seen:
            continue
        seen.add(key)
        uniq.append(h)
    uniq.sort(key=lambda h: (h["layer"], h["doc"], h["line"]))
    return uniq


def build_glossary(staged_map, steps):
    """把既有表拼成前端数据：术语卡 / 缺口卡 / 检索索引。"""
    sid2file = {sid: name[:-3] + ".html" for (sid, name, _t, _l) in staged_map.values()}
    ev = {}
    for r in _csv(os.path.join(D00, "证据映射.csv")):
        sid = (r.get("struct_id") or "").strip()
        if sid and sid not in ev and (r.get("quote_clean") or r.get("quote")):
            ev[sid] = r
    alias = {}
    for r in _csv(os.path.join(D01, "概念别名表.csv")):
        alias.setdefault((r.get("concept_id") or "").strip(), []).append((r.get("alias") or "").strip())
    near = {}
    for r in _csv(os.path.join(ROOT08, "05_机器学习数据准备", "嵌入就绪", "语义近邻.csv")):
        near[(r.get("concept_id") or "").strip()] = (r.get("neighbors") or "").strip()
    concepts = _csv(os.path.join(D01, "概念表.csv"))
    gaps = _csv(os.path.join(D01, "缺口编号对照.csv"))
    props = _csv(os.path.join(D01, "命题表.csv"))
    syms = _csv(os.path.join(D09, "符号对照表.csv"))

    terms, index, term_keys, id2name = {}, [], [], {}
    for r in concepts:
        id2name[(r.get("concept_id") or "").strip()] = (r.get("name") or "").strip()
    for r in concepts:
        cid = (r.get("concept_id") or "").strip()
        name = (r.get("name") or "").strip()
        if not name:
            continue
        f = sid2file.get((r.get("source_doc") or "").strip(), "")
        url = "./" + f if f else ""
        al = [a for a in alias.get(cid, []) if a and a != name]
        h = ['<div class="cqm-pop__head"><span class="cqm-pop__name">%s</span>' % _esc(name)]
        if r.get("type"):
            h.append('<span class="cqm-pop__tag">%s</span>' % _esc(r["type"]))
        h.append('<span class="cqm-pop__id">%s</span></div>' % _esc(cid))
        if r.get("definition"):
            h.append('<div class="cqm-pop__def">%s</div>' % _esc(_mathify(_sb_unicode_to_latex(r["definition"]))))
        e = ev.get(cid)
        if e:
            h.append('<blockquote class="cqm-pop__quote">%s</blockquote>'
                     % _esc(_mathify(_sb_unicode_to_latex(e.get("quote_clean") or e.get("quote")))))
            h.append('<div class="cqm-pop__src">原文引文 · %s %s · 字符 %s–%s · 置信 %s</div>' % (
                _esc(e.get("evidence_doc")), _esc(e.get("loc_raw")),
                _esc(e.get("char_start")), _esc(e.get("char_end")), _esc(e.get("confidence"))))
        if al:
            h.append('<div class="cqm-pop__alias">别名：%s</div>' % _esc("、".join(_mathify(_sb_unicode_to_latex(a)) for a in al)))
        nb = []
        for tok in near.get(cid, "").split(";"):
            if ":" not in tok:
                continue
            nid, sc = tok.split(":", 1)
            nb.append("%s（%s）" % (id2name.get(nid.strip(), nid.strip()), sc.strip()))
            if len(nb) >= 5:
                break
        if nb:
            h.append('<div class="cqm-pop__alias">语义近邻（TF-IDF 相似度，'
                     '非理论关系，仅作定位线索）：%s</div>' % _esc("、".join(nb)))
        if url:
            h.append('<div class="cqm-pop__act"><a href="%s">在权威文档中打开</a>'
                     '<span class="cqm-pop__hint">权威源仍是原文与 README，此处只作索引</span></div>' % url)
        terms[name] = "".join(h)
        for a in al:
            if len(a) >= 2:
                terms.setdefault(a, "".join(h))
        term_keys.append(name)
        index.append({"ty": "概念", "tt": name, "sb": (r.get("definition") or ""),
                      "u": url, "dc": (r.get("source_doc") or ""),
                      "hs": " ".join([name, cid, r.get("definition") or "", r.get("type") or "", " ".join(al)]).lower()})

    for r in gaps:
        code = (r.get("gap_code") or "").strip()
        pid = (r.get("prop_id") or "").strip()
        if not code:
            continue
        st = (r.get("status_closure") or r.get("status_prop") or "").strip()
        h = ['<div class="cqm-pop__head"><span class="cqm-pop__name">缺口 %s</span>' % _esc(code)]
        if st:
            h.append('<span class="cqm-pop__tag cqm-pop__tag--%s">%s</span>'
                     % ("open" if st in ("未闭合", "占位") else "wip", _esc(st)))
        h.append('<span class="cqm-pop__id">%s</span></div>' % _esc(pid))
        if r.get("desc_closure"):
            h.append('<div class="cqm-pop__def">%s</div>' % _esc(_mathify(r["desc_closure"])))
        if r.get("lean"):
            h.append('<div class="cqm-pop__rows">Lean：%s</div>' % _esc(_mathify(r["lean"])))
        if r.get("section"):
            h.append('<div class="cqm-pop__src">%s</div>' % _esc(r["section"]))
        h.append('<div class="cqm-pop__act"><a href="./D004_缺口台账.html">在缺口台账中打开</a>'
                 '<span class="cqm-pop__hint">缺口状态原样呈现，不因呈现而升格</span></div>')
        terms[code] = "".join(h)
        if code not in term_keys:
            term_keys.append(code)
        index.append({"ty": "缺口", "tt": "缺口 %s" % code, "sb": (r.get("desc_closure") or ""),
                      "u": "", "dc": pid, "hs": " ".join([code, pid, r.get("desc_closure") or "", st]).lower()})

    for r in props:
        pid = (r.get("prop_id") or "").strip()
        if not pid or (r.get("type") or "").strip() == "缺口":
            continue
        index.append({"ty": "命题", "tt": "%s %s" % (pid, (r.get("type") or "").strip()),
                      "sb": (r.get("statement") or ""), "u": "",
                      "dc": (r.get("source_doc") or ""),
                      "hs": " ".join([pid, r.get("statement") or "", r.get("status") or ""]).lower()})

    for r in syms:
        s = (r.get("symbol") or "").strip()
        if not s:
            continue
        # 符号卡：21 个符号此前只进检索索引，现在补成悬浮卡（含 LaTeX 与出处链接）
        src_raw = (r.get("source") or "").strip()
        h = ['<div class="cqm-pop__head"><span class="cqm-pop__name">%s</span>' % _esc(s),
             '<span class="cqm-pop__tag">符号</span>',
             '<span class="cqm-pop__id">%s</span></div>' % _esc(r.get("name") or "")]
        if r.get("latex"):
            _lx = r["latex"]
            if "$" not in _lx and "\\(" not in _lx:
                _lx = "$" + _lx + "$"
            h.append('<div class="cqm-pop__def">%s</div>' % _esc(_mathify(_lx)))
        if r.get("kind"):
            h.append('<div class="cqm-pop__rows">类别：%s</div>' % _esc(r["kind"]))
        if r.get("value_or_note"):
            h.append('<div class="cqm-pop__rows">%s</div>' % _esc(_mathify(r["value_or_note"])))
        if src_raw:
            h.append('<div class="cqm-pop__src">出处：%s</div>' % _esc(src_raw))
            first_doc = src_raw.split("§")[0].split("；")[0].strip()
            f = sid2file.get(first_doc, "")
            if f:
                h.append('<div class="cqm-pop__act"><a href="./%s">在权威文档中打开</a></div>' % f)
        if s in terms:
            # 同键已有卡（如 G_N 既是概念「牛顿引力常数」又是符号）：把符号的
            # LaTeX/取值并入既有卡，不覆盖——否则概念 definition 的原文形态丢失
            extra = ""
            if r.get("latex"):
                _lx = r["latex"]
                if "$" not in _lx and "\\(" not in _lx:
                    _lx = "$" + _lx + "$"
                extra += '<div class="cqm-pop__rows">LaTeX：%s</div>' % _esc(_mathify(_lx))
            if r.get("value_or_note"):
                extra += '<div class="cqm-pop__rows">%s</div>' % _esc(_mathify(r["value_or_note"]))
            if extra:
                anchor = '<div class="cqm-pop__act">'
                if anchor in terms[s]:
                    terms[s] = terms[s].replace(anchor, extra + anchor, 1)
                else:
                    terms[s] += extra
            if len(s) >= 2 and s not in term_keys:
                term_keys.append(s)
        else:
            terms[s] = "".join(h)
            # 双字符以上的符号才做正文标注（c/α 这类单字符会满页命中）
            if len(s) >= 2:
                term_keys.append(s)
        _display_tt = s + "　" + (r.get("name") or "")
        if r.get("latex"):
            _lx = r["latex"]
            if "$" not in _lx and "\\(" not in _lx:
                _lx = "$" + _lx + "$"
            _display_tt = _lx + "　" + (r.get("name") or "")
        index.append({"ty": "符号", "tt": _display_tt,
                      "sk": s,
                      "sb": "；".join(x for x in [r.get("value_or_note"), r.get("kind")] if x),
                      "u": "", "dc": src_raw,
                      "hs": " ".join([s, r.get("name") or "", r.get("latex") or "",
                                      r.get("value_or_note") or ""]).lower()})

    # 论证卡：69 条重组实现/推导论证，含前件⇒后件与依据文档链接
    args = _csv(os.path.join(D01, "论证表.csv"))
    for r in args:
        aid = (r.get("arg_id") or "").strip()
        if not aid:
            continue
        docs = [x.strip() for x in (r.get("source_doc") or "").split(";") if x.strip()]
        h = ['<div class="cqm-pop__head"><span class="cqm-pop__name">论证 %s</span>' % _esc(aid),
             '<span class="cqm-pop__tag">论证</span>',
             '<span class="cqm-pop__id">%s</span></div>' % _esc(r.get("type") or "")]
        prem = (r.get("premises") or "").strip()
        conc = (r.get("conclusion") or "").strip()
        h.append('<div class="cqm-pop__def">%s $\\Rightarrow$ %s</div>'
                 % (_esc(_mathify(prem)), _esc(_mathify(conc))))
        links = []
        for d in docs:
            f = sid2file.get(d, "")
            links.append('<a href="./%s">%s</a>' % (f, _esc(d)) if f else _esc(d))
        if links:
            h.append('<div class="cqm-pop__src">依据文档：%s</div>' % "、".join(links))
        if r.get("source_concept"):
            h.append('<div class="cqm-pop__rows">概念链：%s</div>' % _esc(_mathify(_sb_unicode_to_latex(r["source_concept"]))))
        terms[aid] = "".join(h)
        term_keys.append(aid)
        index.append({"ty": "论证", "tt": "论证 %s" % aid,
                      "sb": "%s $\\Rightarrow$ %s" % (prem, conc), "u": "",
                      "dc": ";".join(docs),
                      "hs": " ".join([aid, prem, conc, r.get("type") or ""]).lower()})

    for i, h in enumerate(steps, 1):
        index.append({"ty": "链条步", "tt": "S%03d" % i, "sb": h["text"], "u": "./" + CHAIN_PAGE[:-3] + ".html",
                      "dc": "%s:%d" % (h["doc"].split("/")[-1], h["line"]),
                      "hs": (h["text"] + " " + " ".join(h["states"])).lower()})

    for sid, name, title, _l in staged_map.values():
        index.append({"ty": "文档", "tt": "%s %s" % (sid, title), "sb": "", "u": "./" + name[:-3] + ".html",
                      "dc": sid, "hs": (sid + " " + title).lower()})

    # 索引副标题（sb）的呈现层规整统一在写 cqm-glossary.js 前做一次（见
    # write_enhance_assets），此处不再处理；搜索命中仍用未清洗的 hs（逐字原文）。
    return {
        "terms": terms,
        "termKeys": sorted(set(term_keys)),
        "index": index,
        "chain": [{"n": i, "doc": h["doc"], "line": h["line"], "cs": h["start"], "ce": h["end"],
                   "text": h["text"], "states": h["states"], "gaps": h["gaps"]}
                  for i, h in enumerate(steps, 1)],
    }


_SB_LINK_RE = re.compile(r"\[([^\]]*)\]\([^)]*\)")
_SB_BULLET_RE = re.compile(r"^(?:[-+*]|\d+[.)])\s+")
_SB_HEADER_RE = re.compile(r"^#{1,6}\s+")
_SB_UNICODE_MATH = [
    # 箭头
    ("\u2192", r"$\to$"),               # →
    ("\u21D2", r"$\Rightarrow$"),       # ⇒
    ("\u2194", r"$\leftrightarrow$"),   # ↔
    ("\u2190", r"$\leftarrow$"),        # ←
    ("\u21D0", r"$\Leftarrow$"),        # ⇐
    ("\u21D4", r"$\Leftrightarrow$"),   # ⇔
    ("\u2193", r"$\downarrow$"),        # ↓
    ("\u2191", r"$\uparrow$"),          # ↑
    # 希腊字母（小写）
    ("\u03B1", r"$\alpha$"), ("\u03B2", r"$\beta$"), ("\u03B3", r"$\gamma$"),
    ("\u03B4", r"$\delta$"), ("\u03B5", r"$\epsilon$"), ("\u03B6", r"$\zeta$"),
    ("\u03B7", r"$\eta$"), ("\u03B8", r"$\theta$"), ("\u03B9", r"$\iota$"),
    ("\u03BA", r"$\kappa$"), ("\u03BB", r"$\lambda$"), ("\u03BC", r"$\mu$"),
    ("\u03BD", r"$\nu$"), ("\u03BE", r"$\xi$"), ("\u03C0", r"$\pi$"),
    ("\u03C1", r"$\rho$"), ("\u03C3", r"$\sigma$"), ("\u03C4", r"$\tau$"),
    ("\u03C5", r"$\upsilon$"), ("\u03C6", r"$\phi$"), ("\u03C7", r"$\chi$"),
    ("\u03C8", r"$\psi$"), ("\u03C9", r"$\omega$"),
    # 希腊字母（大写）
    ("\u0393", r"$\Gamma$"), ("\u0394", r"$\Delta$"), ("\u0398", r"$\Theta$"),
    ("\u039B", r"$\Lambda$"), ("\u039E", r"$\Xi$"), ("\u03A0", r"$\Pi$"),
    ("\u03A3", r"$\Sigma$"), ("\u03A6", r"$\Phi$"), ("\u03A8", r"$\Psi$"),
    ("\u03A9", r"$\Omega$"),
    # 关系 / 集合 / 运算
    ("\u2286", r"$\subseteq$"), ("\u2282", r"$\subset$"), ("\u2287", r"$\supseteq$"),
    ("\u2208", r"$\in$"), ("\u2209", r"$\notin$"), ("\u2260", r"$\neq$"),
    ("\u2264", r"$\leq$"), ("\u2265", r"$\geq$"), ("\u2248", r"$\approx$"),
    ("\u223C", r"$\sim$"), ("\u2261", r"$\equiv$"), ("\u00D7", r"$\times$"),
    ("\u2297", r"$\otimes$"), ("\u2295", r"$\oplus$"), ("\u221E", r"$\infty$"),
    ("\u2202", r"$\partial$"), ("\u2207", r"$\nabla$"), ("\u2205", r"$\emptyset$"),
    ("\u2200", r"$\forall$"), ("\u2203", r"$\exists$"),
    ("\u2227", r"$\wedge$"), ("\u2228", r"$\vee$"),
]

# 数学区间内的 Unicode → LaTeX 命令（不带 $...$，因已在公式内）
_SB_UNICODE_INMATH = {
}


_SUB_DIGIT = {"\u2080": "0", "\u2081": "1", "\u2082": "2", "\u2083": "3", "\u2084": "4",
              "\u2085": "5", "\u2086": "6", "\u2087": "7", "\u2088": "8", "\u2089": "9"}
_SUB_RE = re.compile(r"([A-Za-z])([\u2080-\u2089]+)")


def _sb_unicode_to_latex(text):
    """把数学区间之外的裸 Unicode 箭头/希腊字母/关系符/下标替换为 $…$ LaTeX，区间内不碰。"""
    segs = _frag_segments(text)
    out = []
    for seg, is_math in segs:
        if is_math:
            for u, latex in _SB_UNICODE_INMATH.items():
                seg = seg.replace(u, latex)
            out.append(seg)
        else:
            for u, latex in _SB_UNICODE_MATH:
                seg = seg.replace(u, latex)
            # 字母 + Unicode 下标（A₄/K₀/H₁₀）合并为 $X_{n}$
            seg = _SUB_RE.sub(
                lambda m: "$%s_{%s}$" % (m.group(1), "".join(_SUB_DIGIT[c] for c in m.group(2))), seg)
            out.append(seg)
    return "".join(out)


def _index_sb(text):
    """索引副标题的呈现层规整：把逐字片段变成**一行纯文本摘要**。

    · 表格行（数学区间之外有竖线）→ 还原为「列 ｜ 列」；
    · 行内链接 → 取文字；去强调符 **、反引号；去列表序号；去 markdown 标题标记 ## ；
    · 数学区间之外的裸 Unicode 箭头（→ ⇒ ↔）→ $…$ LaTeX，交 MathJax 排版；
    · 去片段被字符窗口切断后残留的首尾竖线（表格行断头的痕迹）；
    · **不做 HTML 转义**：消费方（术语总览卡、高级检索）各自 esc 后再交 MathJax，
      故 $…$ 公式原样保留、可排版；长度由前端按可见字符在 $…$ 之外截断。
    """
    t = str(text or "")
    cells = _frag_cells(t)
    t = " ｜ ".join(cells) if cells else t
    t = _SB_LINK_RE.sub(r"\1", t)
    t = re.sub(r"\*\*|`", "", t)
    t = _SB_BULLET_RE.sub("", t)
    t = _SB_HEADER_RE.sub("", t)
    t = _sb_unicode_to_latex(t)
    # 首尾竖线：只剩「空格 + 竖线」这种断头残留；行的首格是 |Ψ⟩ 这类 ket 时不误伤
    t = re.sub(r"\s+\|+\s*$", "", t)
    t = re.sub(r"^\s*\|+\s+(?=\S)", "", t)
    return re.sub(r"\s+", " ", t).strip()


# ---------------------------------------------------------------- 逐字片段呈现
# 展开链页把源文档的**逐字片段**直接呈现。片段里可能带源文档自带的 markdown
# 语法：表格行（| a | b |）、行内链接（[x](y)）、以及 $…$ 公式。若原样落进
# markdown，链接会被当成站内相对路径解析、表格行只剩裸露的竖线（读者看到像是
# 「表格断行」）。故在**呈现层**做两件事，原文一字不动：
#   · 表格行（数学区间之外有 ≥2 条竖线）→ 还原成一行原表，与源文档里该行的
#     渲染形态一致（竖线本就是分列符，不是正文）；
#   · 其余片段 → 逐个转义 markdown 元字符，但**只在数学区间之外**动：数学区间内
#     的 |\psi\rangle、归一化竖线等一律不碰（旧实现全局把 | 换成 \|，把
#     $|U(1)//\mathbb{Z}_2\rangle$ 改成了范数 $\|U(1)//…$，属渲染层引入的语意污染）。
_FRAG_MATH_RE = re.compile(r'\$\$[\s\S]*?\$\$|\$[^$\n]+?\$')


def _frag_segments(text):
    """把片段切成 (子串, 是否数学区间) 序列，保持原序。"""
    segs, last = [], 0
    for m in _FRAG_MATH_RE.finditer(text):
        if m.start() > last:
            segs.append((text[last:m.start()], False))
        segs.append((m.group(0), True))
        last = m.end()
    if last < len(text):
        segs.append((text[last:], False))
    if not segs:
        segs.append((text, False))
    return segs


def _frag_plain(text):
    """逐字片段 → 普通段落（HTML 实体转义，数学区间原样保留）。

    旧实现用反斜杠转义 \\> \\| \\[ \\]；VitePress markdown-it 在引用块内
    对反斜杠转义的处理不稳定，实测页面上露出字面反斜杠。
    改用 HTML 实体（&#91; &#93; &#95; &#35; &gt;）彻底规避。
    | 不转义：引用块内不解析表格。<> 不转义：保留 HTML 标签。"""
    out = []
    for seg, is_math in _frag_segments(text):
        if is_math:
            out.append(seg)
        else:
            s = seg
            # 还原源文档自带的反斜杠转义（\_ → _）
            s = s.replace("\\_", "_")
            # 未闭合的 ** 加粗标记：奇数个 ** 会导致字面露出，去掉全部 **
            if s.count("**") % 2 != 0:
                s = s.replace("**", "")
            # 行首 > 转义（防嵌套引用块；行中 > 保留，HTML 标签不受影响）
            s = re.sub(r'^>', '&gt;', s)
            # [ ] 转义为 HTML 实体（防链接解析）
            s = s.replace("[", "&#91;").replace("]", "&#93;")

            # 行首 # 转义（防引用块内标题解析）
            s = re.sub(r'^(#{1,6})\s', lambda m: "&#35;" * len(m.group(1)) + " ", s)
            out.append(s)
    return "".join(out)


def _frag_cells(text):
    """若片段是源文档的表格行则返回单元格列表，否则 None。

    仅以「数学区间之外」的竖线分列；区间内竖线是 LaTeX 记号，不参与切分。
    """
    segs = _frag_segments(text)
    store = []

    def flat(seg, is_math):
        if is_math:
            store.append(seg)
            return "\x00M%d\x00" % (len(store) - 1)
        return seg

    joined = "".join(flat(s, m) for s, m in segs)
    # 阈值取 1：首尾单元格被字符窗口截掉的表格行只剩 1 条竖线；纯行尾/行首的
    # 单条竖线会在下面「去空单元格」后被削成 1 格而归入普通片段。
    if joined.count("|") < 1:
        return None
    cells = joined.split("|")
    if cells and cells[0].strip() == "":
        cells = cells[1:]
    if cells and cells[-1].strip() == "":
        cells = cells[:-1]
    if len(cells) < 2:
        return None

    def back(c):
        return re.sub(r"\x00M(\d+)\x00", lambda m: store[int(m.group(1))], c).strip()

    return [back(c) for c in cells]


def _frag_cell_html(cell):
    """单元格 → 安全行内 HTML（数学区间交后续 protect_math → MathJax）。

    只在数学区间之外做 HTML 转义、行内代码落 <code>。
    下划线不转义：HTML 块内 _ 不会被 markdown 解析为斜体，
    且 BARE_SUB_RE 要求 _ 前后均为 [A-Za-z0-9({]，表格中 _ 后面通常是中文不匹配。
    """
    out = []
    for seg, is_math in _frag_segments(cell):
        if is_math:
            out.append(seg)
            continue
        s = html.escape(seg, quote=False)                    # & < >
        s = re.sub(r"`([^`]+)`", lambda m: "<code>%s</code>" % m.group(1), s)
        out.append(s)
    return "".join(out)


def write_chain_page(steps, staged_map, gap_rows):
    f = os.path.join(DOCS, CHAIN_PAGE)
    sid2file = {sid: name[:-3] + ".md" for (sid, name, _t, _l) in staged_map.values()}
    title_of = {sid: t for (sid, _n, t, _l) in staged_map.values()}
    with io.open(f, "w", encoding="utf-8", newline="\n") as fh:
        w = fh.write
        w("# 展开链（拉通阅读）\n\n")
        w("> 本页由 `_build/build_reader_site.py` 从原文**只读**生成：每一条都是原文**逐字片段**，\n")
        w("> 顺序按「文档层级 → 文档 → 行号」机械排列，**不推断因果、不改写、不补边**。\n")
        w("> 本页是**呈现层索引**，不是权威源；权威源仍是各文档原文与 `README.md`。\n\n")
        w("## 一步一读（%d 条）\n\n" % len(steps))
        for i, h in enumerate(steps, 1):
            gn = "、".join(h["gaps"]) or "—"
            stt = "、".join(h["states"]) or "—"
            w("### S%03d · %s 第 %d 行\n\n" % (i, h["doc"], h["line"]))
            # 片段若源自表格行 → 还原成一行原表；否则按普通引用段呈现。
            # （详见 _frag_* 帮助函数的说明：只做呈现层转义，原文不改。）
            cells = _frag_cells(h["text"])
            if cells:
                w('<table class="cqm-fragtbl"><tbody><tr>%s</tr></tbody></table>\n\n'
                  % "".join("<td>%s</td>" % _frag_cell_html(c) for c in cells))
            else:
                w("> %s\n\n" % _frag_plain(h["text"]))
            w("- 出处：`%s` 字符 %d–%d ｜ 涉及缺口：%s ｜ 状态词：%s\n\n" % (
                h["doc"], h["cs"], h["ce"], gn, stt))
        w("## 断点清单（缺口，逐字取自 `缺口编号对照.csv`）\n\n")
        w("| 编号 | 闭合状态 | 描述 | Lean | 所属分组 |\n|:--|:--|:--|:--|:--|\n")
        for r in gap_rows:
            if not (r.get("gap_code") or "").strip():
                continue
            w("| %s | %s | %s | %s | %s |\n" % (
                r.get("gap_code", ""), r.get("status_closure") or r.get("status_prop", ""),
                (r.get("desc_closure") or "").replace("|", "\\|"), r.get("lean", ""),
                r.get("section", "")))
        w("\n## 口径说明\n\n")
        w("- 箭头（`→` / `⇒`）是**原文写法**，其含义（推导／分化／对应）由各文档自行界定，本页不统一。\n")
        w("- 判据只认箭头：用文字推进的叙述会漏，并列对比可能被收入。\n")
        w("- 「涉及缺口」由同句匹配得到，只提示该句谈到某缺口，**不代表逻辑位置**。\n")
        w("- 跨缺口的阅读必须以缺口自身状态为前提，缺口状态见上表，未闭合项不得读作已成立。\n")
    return f


# 讲稿分册排序键：单一事实源在 lecture_order.py（与审计工具共用，防码点序错位）
from lecture_order import lecture_sort_key  # noqa: E402


def stage_lectures():
    """把 一体化研究/展开链讲稿/ 的撰述稿 staged 进站（L001 起编号，L000 留给展开链页）。

    讲稿是**撰述**（作者叙述），不属于理论语料，故不进引用清单、不计入语料统计；
    仅作为阅读站的呈现页出现，正文逐字原样复制、不做改写。
    """
    out = []
    if not os.path.isdir(LECT_DIR):
        return out
    for i, src in enumerate(sorted(glob.glob(os.path.join(LECT_DIR, "*.md")),
                                   key=lecture_sort_key), 1):
        stem = safe_name(os.path.basename(src)[:-3])   # safe_name 已带回 .md 后缀
        name = f"L{i:03d}_{stem}"
        with io.open(os.path.join(DOCS, name), "w", encoding="utf-8", newline="\n") as f:
            f.write(read(src))
        out.append({"file": name, "title": os.path.basename(src)[:-3], "id": f"L{i:03d}"})
    return out


def stage_viz():
    """把四个分散的自包含可视化收进阅读站：HTML 落 assets/viz/，各自生成一个 iframe 包装页。"""
    vdir = os.path.join(DOCS, "assets", "viz")
    os.makedirs(vdir, exist_ok=True)
    out = []
    for rel, name, extra, title, desc in VIZ_SOURCES:
        src = os.path.join(ROOT08, "10_展示可视化", rel)
        if not os.path.isfile(src):
            continue
        txt = read(src)
        for a, b in VIZ_LINK_FIX:
            txt = txt.replace(a, b)
        if extra:
            txt = txt.replace(extra[0], extra[1])
            esrc = os.path.join(os.path.dirname(src), extra[0])
            if os.path.isfile(esrc):
                shutil.copyfile(esrc, os.path.join(vdir, extra[1]))
        with io.open(os.path.join(vdir, name), "w", encoding="utf-8", newline="\n") as f:
            f.write(txt)
        out.append({"src": name, "title": title, "desc": desc})
    return out


def write_viz_pages(viz):
    """可视化栏目：总览页 + 每个可视化一个 iframe 包装页。"""
    if not viz:
        return []
    pages = []
    overview = os.path.join(DOCS, "V000_可视化总览.md")
    with io.open(overview, "w", encoding="utf-8", newline="\n") as f:
        f.write("# 可视化总览\n\n")
        f.write("> 本栏目把原先分散在各目录的自包含可视化收进同一站点，入口唯一：\n")
        f.write("> 左侧「可视化」→ 本页 → 四个子页。原文件仍留在 `10_展示可视化/` 各目录（作为源），\n")
        f.write("> 本页由 `_build/build_reader_site.py` 构建期复制与包装，**不改动源文件**。\n\n")
        f.write("| 页 | 看什么 | 数据来源 | 形态 |\n|:--|:--|:--|:--|\n")
        for i, v in enumerate(viz, 1):
            f.write("| [%s](V%03d_%s.md) | %s | 见子页内标注 | 自包含 HTML，iframe 内嵌 |\n"
                    % (v["title"], i, v["title"], v["desc"]))
        f.write("\n**共用的口径**：所有可视化只呈现既有产物（源 CSV、`超图数据.json`、`知识图谱.json`、"
                "`证据映射.json`、`declarations.json` 等），不新增理论内容、不改数值、不改缺口状态。\n\n")
        f.write("**另外两处**：`03_超图与理论图/超图可视化.html` 与「可推演超图」是同一构件的同步副本"
                "（03 维度内另存一份，便于就近引用）；阅读站自身的「展开链」与「讲稿」页不属于本栏目，"
                "它们是文本层而非图谱层。\n")
    pages.append({"file": "V000_可视化总览.md", "title": "可视化总览"})
    for i, v in enumerate(viz, 1):
        p = "V%03d_%s.md" % (i, v["title"])
        with io.open(os.path.join(DOCS, p), "w", encoding="utf-8", newline="\n") as f:
            f.write("# %s\n\n" % v["title"])
            f.write("%s\n\n" % v["desc"])
            f.write('<iframe class="cqm-frame" src="assets/viz/%s" title="%s"></iframe>\n\n'
                    % (v["src"], v["title"]))
            f.write('<p class="cqm-frame__fb">若内嵌框未显示（个别浏览器对本地文件的内嵌有限制），'
                    '<a href="assets/viz/%s" target="_blank" rel="noopener">点此在新标签页直接打开</a>。</p>\n'
                    % v["src"])
        pages.append({"file": p, "title": v["title"]})
    return pages


def write_enhance_assets(staged_map, lectures=(), viz=()):
    gg = build_glossary(staged_map, collect_chain_steps({rel: v[3] for rel, v in staged_map.items()}))
    for lec in lectures:
        body = read(os.path.join(DOCS, lec["file"])) if os.path.isfile(os.path.join(DOCS, lec["file"])) else ""
        head, quote = "", ""
        for ln in body.splitlines():
            if not head and ln.startswith("# "):
                head = ln[2:].strip()
            if not quote and ln.startswith("> ") and len(ln) > 40 and "稿子性质" not in ln:
                quote = ln[2:].strip()
            if head and quote:
                break
        gg["index"].append({"ty": "讲稿", "tt": head or lec["title"], "sb": quote,
                            "u": "./" + lec["file"][:-3] + ".html", "dc": lec["id"],
                            "hs": (head + " " + quote + " " + lec["title"] + " 展开链 讲稿 撰述").lower()})
    # 索引副标题（sb）是给列表/术语总览卡/高级检索显示的一行摘要，逐字取自既有表、
    # 展开链片段与讲稿导语，会带上源文档的 markdown 记号（表格行竖线、行内链接、
    # 强调符 **、反引号、列表序号）。两个消费方都把它当**纯文本**插进 DOM，这些记号
    # 会字面露出，故在写出前统一规整（见 _index_sb）；搜索命中仍用未清洗的 hs。
    for it in gg["index"]:
        it["sb"] = _index_sb(it.get("sb"))
        # 讲稿标题的裸数学符号（如 α）同样规整为 $…$，供检索结果渲染
        if it.get("ty") == "讲稿":
            it["tt"] = _sb_unicode_to_latex(it.get("tt") or "")
    adir = os.path.join(DOCS, "assets")
    os.makedirs(os.path.join(adir, "stylesheets"), exist_ok=True)
    with io.open(os.path.join(adir, "cqm-glossary.js"), "w", encoding="utf-8", newline="\n") as f:
        f.write("window.CQM_GLOSSARY=" + json.dumps(gg, ensure_ascii=False) + ";\n")
    depth_cfg = {"map": LECT_DEPTH_MAP, "levels": LECT_DEPTH_LEVELS, "default": LECT_DEPTH_DEFAULT,
                 "force": LECT_DEPTH_FORCE, "forceRe": LECT_DEPTH_FORCE_RE}
    with io.open(os.path.join(adir, "cqm-depth.js"), "w", encoding="utf-8", newline="\n") as f:
        f.write("window.CQM_DEPTH=" + json.dumps(depth_cfg, ensure_ascii=False) + ";\n")
    with io.open(os.path.join(adir, "cqm-enhance.js"), "w", encoding="utf-8", newline="\n") as f:
        f.write(ENHANCE_JS)
    with io.open(os.path.join(adir, "stylesheets", "cqm-enhance.css"), "w", encoding="utf-8", newline="\n") as f:
        f.write(ENHANCE_CSS)
    return gg


ENHANCE_CSS = """/* CQM 阅读站增强（构建期生成）：术语悬浮卡 · 缺口徽章 · 高级搜索 */
.cqm-term {
  border-bottom: 1px dotted var(--cqm-blue, #2f6fb5);
  color: inherit; cursor: help; background: transparent;
  border-radius: 0; padding: 0; text-decoration: none;
}
.cqm-term:hover, .cqm-term:focus { background: rgba(47, 111, 181, .10); outline: none; }
.cqm-term--gap { border-bottom-color: #b4732f; }
.cqm-term--gap:hover, .cqm-term--gap:focus { background: rgba(180, 115, 47, .12); }
.dark .cqm-term:hover,
.dark .cqm-term:focus { background: rgba(120, 170, 230, .18); }
.cqm-pop {
  position: absolute; z-index: 60; width: min(460px, 92vw);
  background: var(--vp-c-bg, #fff);
  border: 1px solid rgba(47, 111, 181, .35); border-radius: 10px;
  box-shadow: 0 10px 30px rgba(20, 40, 70, .18);
  padding: .8em .95em; font-size: .82rem; line-height: 1.8; text-align: left;
}
.cqm-pop__head { display: flex; align-items: baseline; gap: .4em; flex-wrap: wrap; margin-bottom: .35em; }
.cqm-pop__name { font-weight: 600; font-size: .95rem; }
.cqm-pop__tag {
  font-size: .68rem; padding: .05em .45em; border-radius: 999px;
  background: rgba(47, 111, 181, .12); color: var(--cqm-blue, #2f6fb5);
}
.cqm-pop__tag--open { background: rgba(200, 60, 60, .14); color: #b03434; }
.cqm-pop__tag--wip { background: rgba(180, 115, 47, .16); color: #9a641f; }
.cqm-pop__id { margin-left: auto; font-size: .68rem; opacity: .55; font-family: Consolas, monospace; }
.cqm-pop__def { margin: .2em 0 .45em; }
.cqm-pop__quote {
  margin: .3em 0; padding: .35em .6em; border-left: 3px solid var(--cqm-cyan, #38bdf8);
  background: rgba(56, 197, 248, .07); border-radius: 0 6px 6px 0;
  max-height: 9.5em; overflow: auto;
}
.cqm-pop__src, .cqm-pop__alias, .cqm-pop__rows { font-size: .7rem; opacity: .72; margin-top: .25em; }
.cqm-pop__act { margin-top: .5em; display: flex; align-items: center; gap: .6em; flex-wrap: wrap; }
.cqm-pop__act a { font-size: .74rem; }
.cqm-pop__hint { font-size: .66rem; opacity: .6; }
/* 头部按钮 */
.cqm-sbtn {
  border: 0; background: transparent; color: inherit; cursor: pointer;
  font-size: .72rem; padding: .25em .5em; border-radius: 6px;
  display: inline-flex; align-items: center; gap: .3em;
}
.cqm-sbtn:hover { background: rgba(255, 255, 255, .16); }
.cqm-kbd {
  font-family: Consolas, monospace; font-size: .64rem; padding: 0 .3em;
  border: 1px solid currentColor; border-radius: 4px; opacity: .7;
}
/* 搜索覆盖层 */
.cqm-mask { position: fixed; inset: 0; background: rgba(14, 24, 38, .45); z-index: 80; }
.cqm-search {
  position: fixed; z-index: 81; left: 50%; top: 8vh; transform: translateX(-50%);
  width: min(760px, 94vw); max-height: 80vh; display: flex; flex-direction: column;
  background: var(--vp-c-bg, #fff); border-radius: 12px;
  border: 1px solid rgba(47, 111, 181, .3); box-shadow: 0 18px 50px rgba(10, 25, 45, .35);
  overflow: hidden; text-align: left;
}
.cqm-search__top { display: flex; gap: .5em; align-items: center; padding: .7em .9em; border-bottom: 1px solid rgba(47, 111, 181, .18); }
.cqm-search__top input { flex: 1; border: 0; outline: 0; font-size: .95rem; background: transparent; color: inherit; }
.cqm-facets { display: flex; flex-wrap: wrap; gap: .35em; padding: .5em .9em; border-bottom: 1px solid rgba(47, 111, 181, .12); }
.cqm-facet {
  font-size: .7rem; padding: .12em .55em; border-radius: 999px; cursor: pointer;
  border: 1px solid rgba(47, 111, 181, .3); background: transparent; color: inherit;
}
.cqm-facet[data-on="1"] { background: var(--cqm-blue, #2f6fb5); border-color: var(--cqm-blue, #2f6fb5); color: #fff; }
.cqm-res { overflow: auto; padding: .3em 0 .5em; }
.cqm-res__it { padding: .45em .9em; cursor: pointer; border-left: 3px solid transparent; }
.cqm-res__it[data-sel="1"] { background: rgba(47, 111, 181, .1); border-left-color: var(--cqm-blue, #2f6fb5); }
.cqm-res__tt { font-size: .82rem; font-weight: 500; }
.cqm-res__ty { font-size: .66rem; padding: .05em .4em; border-radius: 999px; background: rgba(47, 111, 181, .12); color: var(--cqm-blue, #2f6fb5); margin-right: .4em; }
.cqm-res__sb { font-size: .74rem; opacity: .78; margin-top: .12em; }
.cqm-res mark { background: rgba(255, 214, 102, .55); color: inherit; padding: 0 .05em; border-radius: 2px; }
.cqm-search__foot { display: flex; justify-content: space-between; align-items: center; padding: .45em .9em; font-size: .68rem; opacity: .75; border-top: 1px solid rgba(47, 111, 181, .12); }
/* 深度滑杆（讲稿页） */
.cqm-depthbar {
  position: sticky; top: 2.4rem; z-index: 5; display: flex; flex-wrap: wrap;
  align-items: center; gap: .4em; margin: .2em 0 1em; padding: .5em .7em;
  background: var(--vp-c-bg, #fff); border: 1px solid rgba(47, 111, 181, .25);
  border-radius: 10px; font-size: .72rem;
}
.cqm-depthbar__lab { opacity: .7; }
.cqm-dl {
  border: 1px solid rgba(47, 111, 181, .35); background: transparent; color: inherit;
  border-radius: 999px; padding: .1em .6em; font-size: .72rem; cursor: pointer;
}
.cqm-dl[data-on="1"] { background: var(--cqm-blue, #2f6fb5); border-color: var(--cqm-blue, #2f6fb5); color: #fff; }
.cqm-depthbar__stat { margin-left: auto; opacity: .72; }
.cqm-dep-hidden { display: none !important; }
.cqm-dep-force { border-left: 3px solid rgba(200, 90, 60, .55); padding-left: .6em; }
/* 可视化内嵌框 */
.cqm-frame { width: 100%; height: calc(100vh - 230px); border: 0; border-radius: 10px; background: transparent; }
.cqm-frame__fb { font-size: .74rem; opacity: .7; }
.dark .cqm-pop,
.dark .cqm-search,
.dark .cqm-depthbar { background: var(--vp-c-bg, #1d2430); }
"""

ENHANCE_JS = r"""(function () {
  var G = window.CQM_GLOSSARY; if (!G) return;
  var POP, cur = null, pinned = false;

  function ensurePop() {
    if (POP) return POP;
    POP = document.createElement("div");
    POP.className = "cqm-pop"; POP.style.display = "none";
    document.body.appendChild(POP);
    POP.addEventListener("mouseenter", function () { pinned = true; });
    POP.addEventListener("mouseleave", function () { pinned = false; hidePop(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") hidePop(); });
    window.addEventListener("scroll", function () { if (!pinned) hidePop(); }, true);
    return POP;
  }
  function hidePop() { if (POP) { POP.style.display = "none"; cur = null; } }
  function place(p, el) {
    var r = el.getBoundingClientRect(), sx = window.pageXOffset, sy = window.pageYOffset;
    var w = p.offsetWidth, h = p.offsetHeight;
    var vw = document.documentElement.clientWidth, vh = window.innerHeight;
    var left = Math.max(sx + 8, Math.min(r.left + sx, sx + vw - w - 8));
    var top = r.bottom + sy + 6;
    if (r.bottom + h + 18 > vh) top = Math.max(sy + 8, r.top + sy - h - 6);
    p.style.left = left + "px"; p.style.top = top + "px";
  }
  /* MathJax 只在页面加载时扫描一次；动态插入的卡片必须重新排版，否则 $...$ 原样显示 */
  function typeset(el, cb) {
    try {
      if (window.MathJax && window.MathJax.typesetPromise) { window.MathJax.typesetPromise([el]).then(cb, cb); return; }
      if (window.MathJax && window.MathJax.startup) { window.MathJax.startup.promise.then(function () { window.MathJax.typesetPromise([el]).then(cb, cb); }); return; }
    } catch (e) {}
    cb();
  }
  function showPop(el) {
    var html = G.terms[el.getAttribute("data-cqm")];
    if (!html) return;
    var p = ensurePop();
    p.innerHTML = html; p.style.display = "block"; p.style.left = "-9999px"; p.style.top = "0";
    cur = el;
    typeset(p, function () { place(p, el); });
  }
  document.addEventListener("mouseover", function (e) {
    var el = e.target.closest && e.target.closest("[data-cqm]");
    if (el && el !== cur) showPop(el);
  });
  document.addEventListener("mouseout", function (e) {
    var el = e.target.closest && e.target.closest("[data-cqm]");
    if (el && !pinned) setTimeout(function () { if (!pinned) hidePop(); }, 180);
  });
  document.addEventListener("focusin", function (e) {
    var el = e.target.closest && e.target.closest("[data-cqm]"); if (el) showPop(el);
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest(".cqm-pop a");
    if (a) return;
    var el = e.target.closest && e.target.closest("[data-cqm]");
    if (el) { e.preventDefault(); if (cur === el) hidePop(); else showPop(el); }
  });

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var keys = (G.termKeys || []).slice().sort(function (a, b) { return b.length - a.length; });
  function runTerms() {
    if (!keys.length) return;
    var re = new RegExp(keys.map(function (k) { return k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("|"), "g");
    var used = {}, total = 0, MAX = 240, PER = 2;
    function inSkip(n) {
      var p = n.parentNode; if (!p || !p.nodeName) return true;
      var tag = p.nodeName.toLowerCase();
      // 标题、导航、按钮、表格头、代码、链接内不标注（标题里画满蓝线会让页面花掉）
      if (/^(a|code|pre|script|style|textarea|button|summary|th|caption|dt|h1|h2|h3|h4|h5|h6)$/.test(tag)) return true;
      if (p.closest && p.closest(".cqm-pop,.cqm-search,.md-nav,.md-header,.md-search,.md-sidebar,.md-footer,.md-tabs,.md-typeset h1,.md-typeset h2,.md-typeset h3,.md-typeset h4")) return true;
      return false;
    }
    function wrap(node) {
      if (inSkip(node) || !node.nodeValue || node.nodeValue.trim().length < 2) return;
      var txt = node.nodeValue, frag = null, last = 0, m; re.lastIndex = 0;
      while ((m = re.exec(txt))) {
        var k = m[0]; if (!G.terms[k]) continue;
        if ((used[k] || 0) >= PER || total >= MAX) continue;
        used[k] = (used[k] || 0) + 1; total++;
        if (!frag) frag = document.createDocumentFragment();
        if (m.index > last) frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
        var sp = document.createElement("span");
        sp.className = "cqm-term" + (/^(缺口\s*)?(C|G\d+|N[1-4])$/.test(k) ? " cqm-term--gap" : "");
        sp.setAttribute("data-cqm", k); sp.setAttribute("tabindex", "0");
        sp.textContent = k;
        frag.appendChild(sp); last = m.index + k.length;
      }
      if (frag) { if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last))); node.parentNode.replaceChild(frag, node); }
    }
    var art = document.querySelector("article.md-content__inner") || document.querySelector("article");
    if (art) {
      var w = document.createTreeWalker(art, NodeFilter.SHOW_TEXT, null);
      var nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
      nodes.forEach(wrap);
    }
  }

  var IDX = G.index || [], F = { ty: "", q: "" }, SEL = 0, MASK, BOX, INP, RES;
  function tokens(q) {
    var out = [], s = q.toLowerCase().replace(/\s+/g, ""), m;
    var re = /[a-z0-9_.\-]+|[\u4e00-\u9fff]+/gi;
    while ((m = re.exec(s))) {
      var t = m[0];
      if (/^[\u4e00-\u9fff]+$/.test(t)) { out.push(t); for (var i = 0; i < t.length - 1; i++) out.push(t.slice(i, i + 2)); }
      else out.push(t);
    }
    return out;
  }
  function score(it, toks) {
    if (!toks.length) return 1;
    var hs = it.hs, hit = 0, s = 0;
    for (var i = 0; i < toks.length; i++) {
      var t = toks[i];
      if (hs.indexOf(t) >= 0) { hit++; s += 1 + t.length * 0.6; }
      else if (t.length > 2 && hs.indexOf(t.slice(0, 2)) >= 0) s += 0.25;
    }
    if (!hit) return 0;
    if (hs.indexOf(toks[0]) === 0) s += 2;
    if (it.ty === "概念") s += 1.2;
    if (it.ty === "缺口") s += 0.8;
    return s * (1 + hit / toks.length);
  }
  function hl(text, toks) {
    var t = esc(text || "");
    for (var i = 0; i < toks.length; i++) {
      var k = toks[i]; if (k.length < 2) continue;
      var safe = k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      t = t.replace(new RegExp(safe, "gi"), function (x) { return "<mark>" + x + "</mark>"; });
    }
    return t;
  }
  function run() {
    var q = INP.value, toks = tokens(q), hits = [];
    for (var i = 0; i < IDX.length; i++) {
      if (F.ty && IDX[i].ty !== F.ty) continue;
      var s = score(IDX[i], toks); if (s > 0) hits.push({ it: IDX[i], s: s });
    }
    hits.sort(function (a, b) { return b.s - a.s; });
    var top = hits.slice(0, 60);
    SEL = 0;
    RES.innerHTML = "";
    if (!top.length) {
      RES.innerHTML = '<div class="cqm-res__it"><div class="cqm-res__tt">无匹配</div>' +
        '<div class="cqm-res__sb">可放宽分类，或用页面右上角的全文检索（lunr + jieba 分词）继续。</div></div>';
      return;
    }
    top.forEach(function (h, i) {
      var d = document.createElement("div");
      d.className = "cqm-res__it"; d.setAttribute("data-i", i);
      d.innerHTML = '<div class="cqm-res__tt"><span class="cqm-res__ty">' + h.it.ty + "</span>" +
        hl(h.it.tt, toks) + '</div><div class="cqm-res__sb">' + hl(h.it.sb, toks).slice(0, 300) + "</div>";
      d.addEventListener("click", function () { open(i); });
      RES.appendChild(d);
    });
    RES.__data = top;
    sel(0);
    typeset(RES, function () {});
  }
  function sel(i) {
    var items = RES.querySelectorAll(".cqm-res__it[data-i]");
    if (!items.length) return;
    SEL = (i + items.length) % items.length;
    items.forEach(function (e, j) { e.setAttribute("data-sel", j === SEL ? "1" : "0"); });
    items[SEL].scrollIntoView({ block: "nearest" });
  }
  function open(i) {
    var top = RES.__data; if (!top || !top[i]) return;
    var u = top[i].it.u; if (u) location.href = u;
  }
  function facets() {
    var types = {}, t;
    for (var i = 0; i < IDX.length; i++) { t = IDX[i].ty; types[t] = (types[t] || 0) + 1; }
    var box = document.createElement("div"); box.className = "cqm-facets";
    var all = document.createElement("button");
    all.className = "cqm-facet"; all.textContent = "全部 " + IDX.length;
    all.setAttribute("data-on", "1"); all.addEventListener("click", function () { F.ty = ""; paint(box); run(); });
    box.appendChild(all);
    Object.keys(types).forEach(function (k) {
      var b = document.createElement("button");
      b.className = "cqm-facet"; b.setAttribute("data-ty", k); b.textContent = k + " " + types[k];
      b.addEventListener("click", function () { F.ty = (F.ty === k ? "" : k); paint(box); run(); });
      box.appendChild(b);
    });
    box.__paint = function () {
      box.querySelectorAll(".cqm-facet").forEach(function (b) {
        var k = b.getAttribute("data-ty");
        b.setAttribute("data-on", (k === null ? F.ty === "" : F.ty === k) ? "1" : "0");
      });
    };
    return box;
  }
  function paint(box) { box.__paint(); }
  function build() {
    if (BOX) return BOX;
    MASK = document.createElement("div"); MASK.className = "cqm-mask";
    MASK.addEventListener("click", close);
    BOX = document.createElement("div"); BOX.className = "cqm-search";
    var top = document.createElement("div"); top.className = "cqm-search__top";
    INP = document.createElement("input");
    INP.placeholder = "检索概念 / 缺口 / 命题 / 符号 / 链条步 / 文档（结构化实体检索）";
    INP.addEventListener("input", run);
    top.appendChild(INP);
    var fb = document.createElement("button");
    fb.className = "cqm-facet"; fb.textContent = "转到全文检索 →";
    fb.addEventListener("click", function () {
      var mi = document.querySelector(".md-search__input");
      close();
      if (mi) { mi.focus(); mi.value = INP.value; mi.dispatchEvent(new Event("input", { bubbles: true })); }
    });
    top.appendChild(fb);
    BOX.appendChild(top);
    var f = facets(); BOX.appendChild(f);
    RES = document.createElement("div"); RES.className = "cqm-res"; BOX.appendChild(RES);
    var foot = document.createElement("div"); foot.className = "cqm-search__foot";
    foot.innerHTML = "<span>↑↓ 选择 · Enter 打开 · Esc 关闭</span><span>数据来自 01_结构化数据 / 09_桥接与翻译（逐字）</span>";
    BOX.appendChild(foot);
    addEventListener("resize", function () { if (BOX && BOX.style.display !== "none") run(); });
    return BOX;
  }
  function openBox() {
    build(); MASK.style.display = "block"; BOX.style.display = "flex";
    INP.value = ""; F.ty = ""; paint(BOX.querySelector(".cqm-facets")); run(); INP.focus();
  }
  function close() { if (BOX) { BOX.style.display = "none"; MASK.style.display = "none"; } }
  function bind() {
    document.addEventListener("keydown", function (e) {
      var typing = /^(input|textarea)$/i.test((e.target.tagName || ""));
      if ((e.key === "k" || e.key === "K") && (e.ctrlKey || e.metaKey)) { e.preventDefault(); openBox(); return; }
      if (e.key === "/" && !typing) { e.preventDefault(); openBox(); return; }
      if (!BOX || BOX.style.display === "none") return;
      if (e.key === "Escape") { close(); }
      else if (e.key === "ArrowDown") { e.preventDefault(); sel(SEL + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); sel(SEL - 1); }
      else if (e.key === "Enter") { e.preventDefault(); open(SEL); }
    });
    var hdr = document.querySelector(".md-header__inner") || document.querySelector(".md-header");
    if (hdr) {
      var b = document.createElement("button");
      b.className = "cqm-sbtn"; b.type = "button";
      b.innerHTML = '高级检索 <span class="cqm-kbd">Ctrl</span><span class="cqm-kbd">K</span>';
      b.addEventListener("click", openBox);
      hdr.appendChild(b);
    }
  }
  /* ---- 深度滑杆：同一批论断的四种高度（仅讲稿页 L001 起） ---- */
  function initDepth() {
    var D = window.CQM_DEPTH; if (!D) return;
    var m = /(^|\/)(L\d{3})_/.exec(location.pathname); if (!m || m[2] === "L000") return;
    var art = document.querySelector("article.md-content__inner") || document.querySelector("article");
    if (!art) return;
    var map = D.map || {}, levels = D.levels || {}, force = D.force || [], def = D.default || 3;
    var fre = D.forceRe ? new RegExp(D.forceRe) : null;
    var heads = [], blocks = [], cur = def, i;
    for (i = 0; i < art.children.length; i++) {
      var el = art.children[i], tag = (el.tagName || "").toLowerCase();
      if (tag === "h2") {
        var t = (el.textContent || "").replace(/\s+/g, " ").trim();
        cur = def;
        for (var k in map) { if (t.indexOf(k) === 0) { cur = map[k]; break; } }
      } else if (tag !== "h3") {
        if (!/^(p|ul|ol|table|blockquote|pre|div|details|section)$/.test(tag)) continue;
      }
      var txt = el.textContent || "", isForce = false;
      for (var j = 0; j < force.length; j++) { if (txt.indexOf(force[j]) >= 0) { isForce = true; break; } }
      if (!isForce && fre && fre.test(txt)) isForce = true;
      el.__cqmDepth = cur; el.__cqmForce = isForce;
      blocks.push(el);
      if (tag === "h2" || tag === "h3") heads.push(el);
    }
    var bar = document.createElement("div");
    bar.className = "cqm-depthbar";
    bar.innerHTML = '<span class="cqm-depthbar__lab">阅读深度</span>';
    var btns = {};
    [1, 2, 3, 4].forEach(function (lv) {
      var b = document.createElement("button");
      b.className = "cqm-dl"; b.type = "button";
      b.textContent = (levels[String(lv)] || ("第" + lv + "层"));
      b.addEventListener("click", function () { setDepth(lv); });
      btns[lv] = b; bar.appendChild(b);
    });
    var stat = document.createElement("span");
    stat.className = "cqm-depthbar__stat";
    bar.appendChild(stat);
    var first = art.querySelector("h2");
    if (first && first.parentNode === art) art.insertBefore(bar, first); else art.appendChild(bar);
    function setDepth(lv) {
      localStorage.setItem("cqm-lect-depth", String(lv));
      var isHead = function (el) { return /^h[1-6]$/.test((el.tagName || "").toLowerCase()); };
      blocks.forEach(function (el) {
        if (isHead(el)) return;
        var hide = (el.__cqmDepth > lv) && !el.__cqmForce;
        el.classList.toggle("cqm-dep-hidden", hide);
        el.classList.toggle("cqm-dep-force", !!el.__cqmForce && el.__cqmDepth > lv);
      });
      heads.forEach(function (h) { h.classList.toggle("cqm-dep-hidden", h.__cqmDepth > lv); });
      heads.forEach(function (h, idx) {
        if (!h.classList.contains("cqm-dep-hidden")) return;
        var next = heads[idx + 1] || null, seen = false, start = blocks.indexOf(h) + 1;
        for (var s = start; s < blocks.length; s++) {
          if (next && blocks[s] === next) break;
          if (!blocks[s].classList.contains("cqm-dep-hidden")) { seen = true; break; }
        }
        if (seen) { h.classList.remove("cqm-dep-hidden"); h.classList.add("cqm-dep-force"); }
      });
      var shown = 0, kept = 0;
      blocks.forEach(function (el) {
        if (!el.classList.contains("cqm-dep-hidden")) shown++;
        if (el.__cqmForce && el.__cqmDepth > lv) kept++;
      });
      for (var lv2 = 1; lv2 <= 4; lv2++) if (btns[lv2]) btns[lv2].setAttribute("data-on", lv2 === lv ? "1" : "0");
      stat.textContent = "本页 " + blocks.length + " 块 · 显示 " + shown + " 块 · 隐藏 "
        + (blocks.length - shown) + " 块更深内容 · 其中断点/限定语块 " + kept + " 个不随深度隐藏";
    }
    var saved = parseInt(localStorage.getItem("cqm-lect-depth") || "", 10);
    setDepth(saved >= 1 && saved <= 4 ? saved : def);
  }

  function init() {
    document.body.appendChild(build());
    document.body.appendChild(MASK);
    BOX.style.display = "none"; MASK.style.display = "none";
    bind();
    runTerms();
    initDepth();
    probeService();
  }
  /* 本地服务探测：服务在场才亮徽标（静态/离线时 fetch 失败即静默降级） */
  function probeService() {
    try {
      fetch("api/status", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (s) {
        var hdr = document.querySelector(".md-header__inner") || document.querySelector(".md-header");
        if (!hdr || !s || !s.counts) return;
        var b = document.createElement("a");
        b.className = "cqm-sbtn"; b.href = "api"; b.title = "本地研究站服务已连接：实时 SPARQL / 结构化检索 / 证据复核写回";
        b.innerHTML = "服务已连接 · 概念 " + s.counts.concepts + " · 缺口 " + s.counts.gaps
          + " · 待复核 " + (s.review ? s.review.pending : "-");
        hdr.appendChild(b);
      })["catch"](function () {});
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
"""


def write_config(nav, site_dir):
    yml = f"""site_name: CQM 理论阅读站
site_description: CQM 自然语言理论文本的离线阅读层（Material for MkDocs）
docs_dir: mkdocs_src/docs
site_dir: {site_dir.replace(os.sep, '/')}
use_directory_urls: false          # file:// 直开必需（平铺 .html）
theme:
  name: material
  language: zh
  font: false                      # 不引 Google Fonts（离线）
  features:
    - navigation.top
    - navigation.sections
    - navigation.footer             # 上一页/下一页（文档连读）
    - toc.follow
    - search.highlight
    - search.suggest
    - content.code.copy
    - content.tabs.link
    - content.tooltips
  palette:
    - media: "(prefers-color-scheme: light)"
      scheme: default
      primary: indigo
      toggle: {{ icon: material/brightness-7, name: 切换到深色模式 }}
    - media: "(prefers-color-scheme: dark)"
      scheme: slate
      primary: indigo
      toggle: {{ icon: material/brightness-4, name: 切换到浅色模式 }}
plugins:
  - search:
      lang: zh
      jieba_dict_user: cqm_user_dict.txt
  - offline
  - privacy
markdown_extensions:
  - admonition
  - attr_list
  - tables
  - toc: {{ permalink: true, toc_depth: 3 }}
  - pymdownx.arithmatex:
      generic: True                 # 关键：输出 \\(..\\) 给 MathJax v3；默认的 script[type=math/tex] 是 v2 格式，v3 不识别
  - pymdownx.highlight
  - pymdownx.superfences
  - pymdownx.details
extra_css:
  - assets/stylesheets/extra.css    # 项目品牌色 + CJK 排版定制 + 反链样式
  - assets/stylesheets/cqm-enhance.css  # 术语悬浮卡 / 缺口徽章 / 高级检索（构建期生成）
extra_javascript:
  - assets/backlinks.js             # 构建期生成：被引用数据
  - assets/backlink-inject.js       # 页尾注入「被引用」区块
  - assets/cqm-glossary.js          # 术语卡 / 缺口卡 / 检索索引（构建期生成，逐字取自既有表）
  - assets/cqm-depth.js             # 讲稿深度分层配置（1 导读 / 2 概念 / 3 链条 / 4 技术）
  - assets/cqm-enhance.js           # 术语标注 + 悬浮卡 + Ctrl/⌘+K 高级检索 + 深度滑杆
  - assets/math-config.js
  - assets/tex-svg.js
nav:
{nav}
"""
    with io.open(CONF, "w", encoding="utf-8", newline="\n") as f:
        f.write(yml)


def build_nav(staged_map, lectures=(), viz_pages=()):
    lines = ["  - 首页: index.md",
             f"  - 展开链（拉通阅读）: {CHAIN_PAGE}"]
    for lec in lectures:
        lines.append(f"  - {lec['title'].replace('_', '：')}（四层深度）: {lec['file']}")
    if viz_pages:
        lines.append("  - 可视化:")
        for p in viz_pages:
            lines.append(f"      - {p['title']}: {p['file']}")
    groups = {}
    for rel, (sid, name, title, layer) in staged_map.items():
        if rel == "README.md":
            continue
        groups.setdefault(layer, []).append((sid, name, title))
    for layer in sorted(groups):
        lines.append(f"  - {LAYER_NAME.get(layer, '其他')}:")
        for sid, name, title in sorted(groups[layer]):
            lines.append(f"      - {title} [{sid}]: {name}")
    return "\n".join(lines)


def main():
    reg = registry()
    user_dict, n_terms = build_user_dict()
    staged_map, unreg = stage_docs(reg)
    write_support_assets(staged_map)
    lectures = stage_lectures()
    viz = stage_viz()
    viz_pages = write_viz_pages(viz)
    gg = write_enhance_assets(staged_map, lectures, viz_pages)
    write_chain_page(gg["chain"], staged_map, _csv(os.path.join(D01, "缺口编号对照.csv")))
    n_docs = len(staged_map)
    # tex-svg.js 源自 VitePress 研究站 dist（避免自引用旧站目录被 rmtree 删除）
    site_dir = SITE.replace(os.sep, "/")
    write_config(build_nav(staged_map, lectures, viz_pages), site_dir)
    print(f"[staging] 文档 {n_docs} 篇（未登记 {unreg}）→ {DOCS}")
    print(f"[user_dict] 词条 {n_terms} → {user_dict}")
    print(f"[OK] staging 完成（供 build_vitepress_site.py 使用）；MkDocs 阅读站已废弃，唯一站点为 VitePress 研究站")



if __name__ == "__main__":
    main()
