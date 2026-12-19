# vibe 知识长片工程

CQM「vibe 知识」长片：按发生学 → 差异动力学 → 细节层 → 超导 的总流程，把理论文档讲成一支 1920×1080、60 fps 的长片。

## 目录

| 路径 | 内容 |
|:--|:--|
| `engine/` | Remotion 工程（React 18 + katex） |
| `engine/src/content/` | 分部脚本数据 `p0.js`–`p5.js` 与章节表 `script.js` |
| `engine/src/film/`、`engine/src/kit/`、`engine/src/lib/` | 时间轴、版式组件、图件、公式渲染 |
| `engine/src/Root.jsx` | 合成 `Vibe`（整片）与 `Ch-<章节id>`（单章） |
| `engine/tools/` | 排版探针 `probe.mjs`、联系表 `sheet.py`、静帧 `stills.mjs`、配乐 `audio.py` |
| `内容/理论骨架/` | 脚本所依据的理论文档快照 |
| `输出/` | 成片与配乐（不入库） |

## 常用命令（在 `engine/` 下）

```bash
# 整片渲染（临时目录须放 D 盘）
npx remotion render src/index.js Vibe "..\输出\vibe-video.mp4" --codec=h264 --concurrency=12

# 单章渲染
npx remotion render src/index.js Ch-x11 "..\输出\ch-x11.mp4" --codec=h264

# 排版探针（检查溢出与截断）
node tools/probe.mjs <frames.json> .tmp/probe "<章节id,逗号分隔>"

# 配乐合成（读时间轴 JSON，写 WAV）
python tools/audio.py <timeline.json> "..\输出\vibe-audio.wav"

# 合成成片（ffmpeg 取自 node_modules/@remotion/compositor-win32-x64-msvc/）
ffmpeg -i "..\输出\vibe-video.mp4" -i "..\输出\vibe-audio.wav" -c:v copy -c:a aac -b:a 192k "..\输出\vibe-knowledge-1080p60.mp4"
```

## 约定

- 临时目录一律放 D 盘（`$env:TMPDIR` 指向 `动画宣传\vibe知识\.tmp\render-temp`），不得落回 C 盘。
- `输出/`、`.tmp/`、`node_modules/` 不入库。
- 内容口径与理论纪律以仓库根 `AGENTS.md` 为准：动画不得把构造、待推或外部假设写成已证结论。
