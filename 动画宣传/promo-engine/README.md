# BiliPromo ·《从节点弦开始》工程说明

Remotion 工程，仅包含一个 Composition：`BiliPromo`。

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
| 02 noncommute | 90–186 | 不对易与谱：测量次序、F 原谱与涨落谱、L 模波长原谱、ΔL·ΔF ≳ c |
| 03 readout | 186–240 | 读出层：波长、频道与模波长 |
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
npm run bili:render   # 渲染主片到 out/bili-promo-1080p60.mp4
npm run bili:verify   # 成片级自动验收（默认读 out/bili-promo-1080p60.mp4）
npm run bili:trailer  # 从主片重剪预告到 out/bili-promo-trailer.mp4
npm run bili:music    # 生成 public/bili-music.wav（约 10 分钟）
npm run bili:probe    # 用 TIMES 环境变量指定秒数批量抽帧到 out/bili-probe/
```

渲染参数：Edge 浏览器、`--concurrency=2`、H.264 CRF 16、JPEG q95、`--color-space=bt709`、`--muted` 分段渲染后拼接混流；临时目录 `TEMP/TMP` 建议指向空间充足的盘符。全片约需 80–90 分钟；也可用 `--frames` 拆成 10 段并行渲染后 `ffmpeg concat` 再混入 `public/bili-music.wav`。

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