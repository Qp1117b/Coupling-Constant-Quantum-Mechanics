# vibe 知识长片工程

本目录有两支片子：

- **《图景》**（主片，宣传向）：动画为主、宏大叙事为主，文字只有短标题 + 一行短句 + 状态角标；
  全片常驻角标「图景 · 非已确认结论」，以目标为主线收束。合成 id `Vision`。
  结构：钩子（一根弦）→ 节点弦本体 → 一个节点弦的完整差异动力学 → 发生学 → 超导 → 目标；
  43 镜、884 拍、530.4 s。
  每镜内部分 3–6 个相位分步揭示，公式用 KaTeX 渲染；节点弦最详细，差异动力学完整，
  时空与超导各有专章；无限本体不画成可数对象。
  新场景在 `kit/cine2a.jsx`（节点弦本体 + 差异动力学）与 `kit/cine2b.jsx`（发生学新增 + 超导），
  共享部件在 `kit/cine2base.jsx`；发生学与目标的既有场景仍在 `kit/cine.jsx`。
- **「vibe 知识」长片**（详版存档）：按发生学 → 差异动力学 → 细节层 → 超导 逐节讲透，文字量大。合成 id `Vibe`。

两支片子共用同一套引擎、主题与配乐工具。

## 目录

| 路径 | 内容 |
|:--|:--|
| `engine/` | Remotion 工程（React 18 + katex） |
| `engine/src/content/` | 详版脚本 `p0.js`–`p5.js` + `script.js`；图景片脚本 `vision.js` |
| `engine/src/film/`、`engine/src/kit/`、`engine/src/lib/` | 时间轴、版式组件、图件、公式渲染；图景片场景在 `kit/cine.jsx`，成片在 `film/Vision.jsx` |
| `engine/src/Root.jsx` | 合成 `Vision`（图景片）、`Vibe`（详版）与各自的单章合成 |
| `engine/tools/` | 排版探针 `probe.mjs`、联系表 `sheet.py`、静帧 `stills.mjs`、配乐 `audio.py`、图景时间轴导出 `dump_vision.mjs` |
| `内容/理论骨架/` | 脚本所依据的理论文档快照 |
| `输出/` | 成片与配乐（不入库） |

## 常用命令（在 `engine/` 下）

```bash
# 图景片：导出时间轴 → 配乐 → 分段渲染（1 分钟一段）→ 拼接合成
node tools/dump_vision.mjs
python tools/audio.py .tmp/vision-timeline.json "..\输出\vibe-vision-audio.wav"
npx remotion render src/index.js Vision "..\输出\vision-segs\seg-00.mp4" --codec=h264 --concurrency=16 --gl=angle --frames=0-3599

# 详版整片渲染（临时目录须放 D 盘）
npx remotion render src/index.js Vibe "..\输出\vibe-video.mp4" --codec=h264 --concurrency=12

# 单章渲染
npx remotion render src/index.js Ch-x11 "..\输出\ch-x11.mp4" --codec=h264

# 排版探针（检查溢出与截断）
node tools/probe.mjs <frames.json> .tmp/probe "<章节id,逗号分隔>"

# 静帧核验（可指定合成 id）
node tools/stills.mjs "<帧号,帧号>" .tmp/stills Vision

# 合成成片（ffmpeg 取自 node_modules/@remotion/compositor-win32-x64-msvc/）
ffmpeg -i "..\输出\vibe-video.mp4" -i "..\输出\vibe-audio.wav" -c:v copy -c:a aac -b:a 192k "..\输出\vibe-knowledge-1080p60.mp4"
```

## 约定

- 临时目录一律放 D 盘（`$env:TMPDIR` 指向 `动画宣传\vibe知识\.tmp\render-temp`），不得落回 C 盘。
- `输出/`、`.tmp/`、`node_modules/` 不入库。
- 内容口径与理论纪律以仓库根 `AGENTS.md` 为准：动画不得把构造、待推或外部假设写成已证结论。
