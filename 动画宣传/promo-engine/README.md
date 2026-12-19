# BiliPromo ·《从节点弦开始》工程说明

Remotion 工程，仅包含一个 Composition：`BiliPromo`。

> **项目渲染约定：固定 1 分钟（60 秒）为渲染单位。** 以后新增章节、延长总时长或新做动画，一律按 60 秒分段纳入 `tools/bili_segments.mjs`；`TOTAL_SECONDS` 保持 60 的整数倍，新增内容并入所在分钟段。详见 `../AGENTS.md`。

- 时长：1380 s（23 分 00 秒）/ 82,800 帧 / 60 fps
- 画面：1920×1080，亮色纸面 + 墨色 + 五通道强调色
- 音频：`public/bili-music.wav`（80 BPM / 460 小节 / 1380.000 s）
- 交付：生成物复制到 `../输出/`

## 目录

```
promo-engine/
├── src/
│   ├── index.js              # registerRoot
│   ├── Root.jsx              # 注册 BiliPromo
│   └── bili/
│       ├── BiliPromo.jsx     # 章节调度 + 背景 + 页眉 + 进度 + 配乐
│       ├── theme.js          # 颜色、时间轴、章节区间
│       ├── components.jsx    # PaperBackdrop / Header / SceneFade / Footnote 等
│       ├── vibe.jsx          # 动效文字、卡片、进度等视觉组件
│       └── scenes/           # 19 章场景（Hook … Ending）
├── tools/
│   ├── make_bili_music.py    # 程序配乐与 loudnorm 母带
│   ├── bili_probe.mjs        # 指定时间点抽帧
│   ├── bili_segments.mjs     # 60 秒分段增量渲染与拼接（默认 bili:render）
│   ├── bili_verify.py        # 成片级硬门禁验收
│   └── bili_trailer.py       # 11 段预告重剪
├── public/bili-music.wav     # 配乐母带
└── out/                      # 渲染/抽帧/验收临时产物（可重建）
```

## 时间轴（19 章）

| 章 | 区间（s） | 内容 |
|:---|:---|:---|
| hook | 0–36 | 节点—频率—因果边 + 差异动力学五步预告 |
| 01 node | 36–90 | 节点弦：三个变量与多边供需 |
| 02 noncommute | 90–186 | 不对易与谱：两对共轭、独立谱 Spec(F) 与 Spec(E)、涨落谱、长度像 L=hc/P、ΔL·ΔF ≥ c/2 与 ΔE·ΔT ≥ ħ/2 |
| 03 readout | 186–240 | 读出层：产出读能量谱、长度像 L=hc/P、频道与三原子操作及子概率 |
| 04 ledger | 240–306 | 五通道账：产/持/收/支/余 |
| 05 simplex | 306–372 | 从账本到几何、C₄ |
| 06 genesis | 372–540 | 发生学五幕：原初子→时空→前重子→标度分层→暴涨→正反不对称 |
| 07 atg | 540–612 | 算术张量几何：27 环与锁定 |
| 08 causal | 612–666 | 节点弦类因果集路径 |
| 09 matter | 666–720 | 质量、规范群与重子 |
| 10 after3 | 720–750 | 从重子到超导中继 |
| 11 sc_overview | 750–822 | 超导：27 环与两阶段总览 |
| 12 sc_proper | 822–930 | 固有时流速、平均化与相位跃迁 |
| 13 sc_coupling | 930–990 | 耦合常数涨落：U(1)→Z_n |
| 14 sc_prime | 990–1110 | 配对与质数化：戈德巴赫配对、BKS |
| 15 sc_zeta | 1110–1230 | Zeta 提升、黎曼零点与振荡模 |
| 16 sc_kernel | 1230–1326 | 记忆核、BCS 回归与稳定性判据 |
| 17 formal | 1326–1350 | 形式化与缺口：四处缺口 + Z15–Z20 新桥 |
| ending | 1350–1380 | 结尾：从一条节点弦开始 |

## 命令

```powershell
cd D:\WorkSpace\物理\CQMFormal\动画宣传\promo-engine

npm run studio        # 实时预览
npm run bili:render   # 增量渲染过期分钟分段并拼接成片到 out/bili-promo-1080p60.mp4
npm run bili:segments # 只渲染过期分段（不拼接）
npm run bili:segments:list  # 查看 23 个 60 秒分段的缓存状态
npm run bili:assemble # 只把现有 23 段拼接并封装配乐
npm run bili:verify   # 成片级自动验收（默认读 out/bili-promo-1080p60.mp4）
npm run bili:trailer  # 从主片重剪预告到 out/bili-promo-trailer.mp4
npm run bili:music    # 生成 public/bili-music.wav（约 10 分钟）
npm run bili:probe    # 用 TIMES 环境变量指定秒数批量抽帧到 out/bili-probe/
```

## 分钟分段增量渲染

主片 23:00 按 60 秒一段切成 23 段（帧区间各 3600 帧，末段 79200–82799），缓存在 `out/segments/seg-01.mp4` … `seg-23.mp4`，清单为 `out/segments/manifest.json`。每段按“共享层 + 当前分钟命中的章节场景及其 import 闭包”计算内容哈希：只改某个场景时，只有包含该章节的分钟会重渲；改 `theme.js`、`components.jsx`、`vibe.jsx`、`anim.js` 等共享文件才会重渲全部。

```powershell
# 只重渲第 5 分钟和第 8–10 分钟，然后自动拼接
node tools/bili_segments.mjs --only 5,8-10

# 全部重渲（并行 4 段、每段 Remotion 并发 4；20 线程机器可用）
node tools/bili_segments.mjs --force --jobs 4 --concurrency 4

# 只渲染过期分段，不拼接
node tools/bili_segments.mjs --no-assemble

# 只拼接现有分段（缺失或过期会拒绝；确认可用 --allow-stale 强行拼接）
node tools/bili_segments.mjs --assemble-only

# 拼接后自动跑成片验收 / 验收后复制到 ../输出/
node tools/bili_segments.mjs --verify
node tools/bili_segments.mjs --publish
```

分段渲染使用 Remotion `--frames=起始-结束 --muted`，保持全局绝对帧号（`useCurrentFrame()` 仍是全片帧号），因此每段画面与整片渲染一致；视频段不带音轨，拼接时由 WSL 的 `ffmpeg` 以 `-c:v copy` 拼接并无损封装 `public/bili-music.wav`（AAC 320k / 48 kHz / 立体声 / `+faststart`）。`bili:render:full` 保留原来的整片直渲命令作为回退。

渲染参数：Edge 浏览器、`--concurrency=2`、H.264 CRF 16、JPEG q95、`--color-space=bt709`；临时目录由脚本指向 `out/.render-tmp`，不占用 C 盘。全片直渲约需 80–90 分钟；分段后首次建议并行渲染建立缓存，之后每次调整只需重渲命中的分钟分段，再拼接封装。

## 验收与最新实测

`tools/bili_verify.py` 的硬门禁：全片解码、82,800 帧 / 1380.00 s、1920×1080@60、H.264 `yuv420p(tv, bt709)`、AAC 48 kHz 立体声、响度与真峰值、1 fps 帧差 / 静帧 / 黑帧 / 分段运动量，并输出 28 帧接触表。

最新成片（2026-12-18 二轮视觉修复重渲）：

- 主片：`bili-promo-1080p60.mp4`，986,710,895 字节（941.00 MB），82,800 帧 / 1380.00 s，视频 ~5,399 kb/s，音频 ~307 kb/s。
- 验收：`BILI_VERIFY_PASS 0 failures`；帧差均值 3.82 / 中位 3.13 / 最大 54.01；静止帧 0.0%；黑帧 0；46 个分段运动量全部 ≥ 2.14；EBU R128 −14.0 LUFS / −1.5 dBTP。
- 预告：55.30 s / 3,318 帧 / 41,789,896 字节（39.85 MB），`TRAILER_PASS`。
- 配乐：`public/bili-music.wav`，1380.000 s / 48 kHz 16-bit 立体声。

## 注意

- 内容口径以项目根 `AGENTS.md` 及理论原文为准；不得把构造、待推或外部假设写成已证，缺口编号与限定语保留。
- 不修改 `08 理论组织和形式化框架/`。
- `out/` 为临时产物目录，交付以 `../输出/` 为准。