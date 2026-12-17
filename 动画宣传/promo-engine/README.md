# CQM 宣传动画 · Remotion 引擎工程

> **现行主片（2026-12）**：Composition `BiliPromo` —— B 站版《从节点弦开始》（660 s / 11 分钟 / 1920×1080 / 60 fps / 无旁白 / 15 章 220 小节）。片源在 `src/bili/`，成片 `out/bili-promo-1080p60.mp4` 并交付到 `../输出/`；视觉改为米白纸面＋墨色＋五通道强调色，主线按节点弦重排，不沿用 v3 深色舞台与状态徽章。详见 §八。
> **保留旧片**：Composition `CQMPromo`（v3 发生学深色版）与 `CQMSpike` 均保留、可重渲，不被新片覆盖；本文 §一–§七为 v3 工程记录。
> **唯一工程入口**：本目录；v1／v2 手写 SVG 管线不再保留，**不提供兼容层**。v3 是 2026-11-14 的**根本重构**：换掉工具类别，不是给旧片源打补丁。

## 一、为什么必须换引擎

上一轮对 v1 成片做 1 fps 帧差实测：均值 0.39/255、86% 相邻秒帧几乎完全静止。诊断出的根因不在动画本身，而在自制管线：

| 根因（v1／v2 手写管线） | v3 的做法 |
|:---|:---|
| 无时间轴／关键帧／缓动／层级，96 粒子与 6 波纹全是手写 `t` 解析函数 | `src/engine/tracks.js`：**声明式 Track 表** ＋ 唯一求值器 `evaluate(t)`；改动画只改表 |
| 无 WYSIWYG，遮挡／运动量靠成片后抽帧目视，反馈环 18–37 分钟 | **Remotion Studio 实时预览** ＋ `tools/probe.mjs` 一次打包多帧定格 |
| 串行截图：PNG 400 ms/帧 → MJPEG 91 ms/帧，10,800 帧需 18 分钟 | 引擎原生 `--concurrency=8` 并发分片渲染 |
| 音画两条独立管线，`SCORE`／`CAPS`／`OPS` 手工对齐 | `<Audio src={staticFile('master.wav')}>` 与 `useCurrentFrame()` **同一条时间轴** |
| 验收靠人记：公式、限定语、帧差、遮挡逐项抽帧检查 | `tools/gate.mjs` 出片前七道硬门禁 ＋ `tools/verify.py` 成片级自动验收，不过即 `exit 1` |
| 确定性靠自律：禁随机、禁累积状态，逐条人工核对 | `renderAt`/`evaluate` 均为 `t` 的纯函数；`probe.mjs DET=1` 跳帧逐像素复核 |

内容红线密度（46 条字幕、24 格演算刻度、13 条推导链、限定语同屏、状态双编码）工具帮不上——这部分**一个字不动**，由门禁逐字校验。

## 二、五层架构

```
promo-engine/
├── src/
│   ├── data.js              数据层：C/字体/RAIL/OPS/SEGS/B/CAPS/SCORE —— 全工程唯一数据源
│   ├── legacy/kernel.js     内容内核：S1..S6 场景几何 + 演算逐步呈现（逐字迁移，无运动层）
│   ├── engine/tracks.js     引擎层：TRACKS / EVENTS / evaluate() / applyToKernel()
│   ├── engine/layers.jsx    引擎层：FlowField / Overlay，只消费 evaluate(t) 输出
│   ├── CQMPromo.jsx         组装层：内核 + 引擎 + <Audio>，useCurrentFrame() 驱动
│   ├── Root.jsx / index.js  Composition 注册（CQMPromo / CQMSpike）
│   └── Spike.jsx            最小烟测 Composition
├── public/master.wav        已验收的 180 s 母带（48 kHz / 16-bit / 立体声）
├── reference/               v2 口径基线快照，供 G1/G2 逐字比对
├── tools/
│   ├── extract_kernel.py    一次性迁移：v2 → data.js + kernel.js（断言式，行号漂移即中止）
│   ├── gate.mjs             出片前静态门禁（G1–G7）
│   ├── probe.mjs            一次打包多帧定格 + 跳帧确定性复核
│   ├── verify.py            成片级验收（解码/帧数/帧差/静帧/黑帧/分段死角/接触表）
│   └── ...                  见 package.json scripts
└── out/                     中间产物（打包、抽帧、短片），不入库
```

**职责边界**：`kernel.render(t)` 只负责「画什么、公式何时逐步出现」；`evaluate(t)` 只负责「镜头怎么推、粒子怎么流、字幕怎么入场」；两者在同一帧由 `CQMPromo.jsx` 顺序调用。运动层不再散落在内容代码里。

## 三、口径零改动如何保证

- `tools/extract_kernel.py` 从 `reference/` 基线**逐字**抽出四表与 S1–S6 场景几何；刻意不迁移 v2 的 158–327 行运动引擎、`OfflineAudioContext` 与播放控制。
- **G1**：12 个常量（含 CAPS／SEGS／OPS／SCORE／C）在基线 ↔ `data.js` 之间逐字一致。
- **G2**：场景几何与 SVG 工具集作为连续子串存在于 `kernel.js`。
- **G3**：`motionAt/cameraAt/fieldAt/typeAt/OfflineAudioContext` 等旧运动与双管线符号全部消失。
- **G4**：46 条字幕，禁用词（证明／已证／确定／彻底解决／零参数／室温超导／已闭合／已统一／已验证）命中 0；构造后验类数字字幕限定语齐备。
- **G5**：`构造后验数字校验，待独立复现`、`FG 的因果假设`、`框架设定 · 无推导`、`启发式近似，非从谱导出`、`示意值，不是理论预言` 全部在表。
- **G6**：180 s / 60 fps / 10,800 帧 / 母带 180.000 s @ 48 kHz。
- **G7**：24 格演算刻度与 77 个声场事件同源，对齐 **24/24**。

一处呈现层修正（不动文案与几何）：`☯` 常驻标记原被放在 `#camera` 组内，镜头放大时会推到画面外；抽取脚本把它移到镜头组之外，与字幕、段标、刻度尺同属 UI 层。

## 四、改动画只需改表

`src/engine/tracks.js` 里没有 `if(t > 12.5) ...` 这类散落判断。所有时间行为是数据：

- `TRACKS.cameraZoom / driftX / driftY / rotation`：由 `SEGS` 生成的段内三拍关键帧；
- `TRACKS.breath / flowEnergy / scan`：确定性振荡参数；
- `EVENTS.wipes / pulses / captions / score`：全部从 `SEGS / OPS / CAPS / SCORE` 派生；
- `LOCAL_MOTION`：局部形变只写「哪一段、哪个节点、振幅、频率」；
- `sampleKeys()` / `osc()` / `activeEvents()` / `evaluate()`：通用求值，无业务逻辑；
- `applyToKernel()`：唯一的 DOM 输出端。

`evaluate(t)` 是纯函数，`probe.mjs` 的 `DET=1` 会渲 `86s → 10s → 86s` 并比对首尾两帧哈希。

## 五、门禁与重渲

```bash
cd 动画宣传/promo-engine
npm install                 # 首次；--cache 建议指向 D 盘
npm run gate                # 出片前 G1–G7，不过即拒绝渲染
npm run studio              # Remotion Studio：实时预览 + 时间轴拖拽
npm run probe               # 8 帧定格；TIMES="86,118" 可指定，DET=1 加跳帧确定性
npm run release             # gate → 并发渲染 → 成片级 verify，一条命令闭环
npm run verify              # 单独复验成片（可传 mp4 路径参数）
```

渲染参数：复用本机 Edge 作为浏览器（`--browser-executable`），`--concurrency=8`，H.264 + AAC，输出 `out/promo-v3.mp4`；交付副本放 `../输出/`。打包临时目录显式指向 D 盘（`out/.bundle`、`out/.tmp`），避免会话备份把中间产物搬到 C 盘。

**成片级门禁**（`verify.py`）：全片解码退出码、10,800 帧、180 s、1920×1080、音轨存在；1 fps 帧差均值 ≥ 2.0、静止帧 < 15%、黑帧 0、六段各 ≥ 1.5 无运动死角；并自动抽 9 帧生成接触表供最后一次目视。

## 六、实测

（渲染完成后补入：成片体积／码率、全片帧差与静止帧、渲染耗时、抽帧目视结论、跳帧确定性。）

## 七、边界与未办

- **Remotion 许可**：本工程用于个人／非商业研究发布；若后续用于公司场景需按 Remotion 官方许可条款取得商业授权。
- **内容内核是复用层**：S1–S6 场景几何与演算逐步呈现逐字来自 v2，属于「内容素材」而非新引擎；镜头／流场／转场／字幕入场／音画／渲染／验收全部是新的。若日后要重写场景几何，应同步更新 `reference/` 基线并重跑 G1/G2。
- **已登记不改**：t≈118 s 求根框内有一行谱轴骨架灰字与框线叠印，属 v2 内容层既有排版；因本次以「内容层逐字一致」为硬约束，未在本工程内改动，留待后续内容层修订。
- **色彩元数据偏差**：本次交付成片由未带 `--color-space` 的命令渲染，Remotion 默认写 `yuvj420p(pc, bt470bg)`；v2 规格为 BT.709。工程 `npm run render`／`npm run release` 已固定 `--color-space=bt709`（实测输出 `yuv420p(tv, bt709)`），下次重渲即合规。两者画面像素一致，深色矢量画面抽帧目视无色偏；此处如实登记，不隐性回退规格。
- **未做**：盲听验收、onset 互相关逐帧核验、4K／9:16 竖屏切片、v5 的 8:00 正片（S1–S3 未合片）。
- **转场口径**：光帘横扫与视觉圣经「转场只用交叉淡出与形态变化」有差异；宣传片内已登记，正片规格需单独裁定。

## 八、B 站版主片《从节点弦开始》（BiliPromo，2026-12）

### 8.1 定位与时间轴

- **规格**：660 s（11 分钟）/ 1920×1080 / 16:9 / 60 fps / 无旁白；配乐 80 BPM、220 小节，每小节 3 s，章节边界 `0 / 24 / 66 / 114 / 162 / 222 / 282 / 330 / 396 / 444 / 492 / 540 / 564 / 630 / 645 / 660 s` 与画面、配乐同一条时间轴。
- **视觉**：米白纸面（`#F4EFE3`）＋墨色字＋橙／蓝／青／金／紫五通道强调色；大标题、图形、公式与动态排版驱动；限定语用底部脚注，不沿用 v3 的深色舞台与状态徽章体系。
- **主线（15 章节）**：Hook（0–24）→ 节点弦（24–66）→ 原初不对易（66–114）→ 读出层（114–162）→ 五通道账（162–222）→ 从账本到几何／C₄（222–282）→ **统一差异动力学五步链（282–330，48 s）** → **算术张量几何（330–396，66 s）** → **节点弦类因果集路径（396–444）** → **之后 · 原初子与时空（444–492）** → **之后 · 前重子与重子（492–540）** → **之后 · 从重子到超导（540–564）** → **超导 · 差异与记忆核（564–630，66 s 专章）** → **形式化与缺口（630–645，15 s）** → 结尾（645–660，15 s）。
- **片源入口**：`src/bili/BiliPromo.jsx`；`src/Root.jsx` 同时注册 `CQMSpike`、`CQMPromo`（旧深色版，保留不动）与 `BiliPromo`。

### 8.2 口径与限定

- 不新增、不改写理论主张、数值与缺口状态；`10 探索/CQM第一性/节点弦/` 的探索文档只作构造读法、研究路线与经验约束来源，不把探索内容写成定论；全程不触碰 `08 理论组织和形式化框架/`。
- 节点弦：`s=(v,e;\hat L_e,\hat F_v)`，`F=1/\tau`；对易关系只上屏 `[\hat L,\hat F]\ne0` 与 `\Delta L\cdot\Delta F\sim c`，脚注标注「算符实现、系数与 2π 约定待推」。
- 读出层：`\lambda(n)=c/n`、`C_i=c/F_i`、`L_i=c/F_{\rm fl}`；`F_{\rm fl}>F_i` 时 `L_i<C_i`，差额由收入补足；`L=c/F` 只是读数，不是算符等式；只有 `C_iF_i=c` 与 `L_{\rm fl}F_{\rm fl}=c` 两个读出层 c-数关系，没有 `L_iF_i=c` 或 `\hat L=c/\hat F`。
- 五通道账：`x=(L,-m,I,-O,-R)^T`、`\Sigma x=0`，余额恒等式 `L+I=O+m+R`；`u=(L,-m,I,-O)` 为四活性通道，`R^{(n)}=L-m+I-O` 为单层余量，`R_i=\sum_n R_i^{(n)}` 为历史总余量，当前层的四维向量读不出完整历史与路径；零和空间 ≅ `sl_5` 对角 Cartan。4+1 约化与张量—能动张量焊接未闭合。
- 配对几何：五通道等权正交内积＋两两配对（全十对）给出 `C_4=2I-A_{A4}`、`\det=5`、`\operatorname{rank}=4`、谱 `4\sin^2(k\pi/10)`；等权内积与全十对配对为假设，`C_4` 物理读法未闭合，通道 `A_4` 与物理节点 `A_4` 同名不同载体。
- **算术张量几何（外部数学参照）**：`D_S(d)=\sum_{j=1}^d\bigotimes_{s\in S}e_j`、`H(D_S(d))=\Delta(S)\log_2 d`；强调共享一次才有全局价格。边界必须保留：price ≠ Cᵢ = c/Fᵢ；零点 ≠ 边界 ≠ A₄ 根系；外部数学 ≠ 物理动力学；ATG 不是 CQM 物理作用量，接口候选（共享约束、全局下界、分支上界）须先给显式编码 φ 与代价桥。
- **节点弦类因果集路径**：前向生产边按层取传递闭包 → 逐层严格先行，`C_j\le R_i^{(-)}`；回边是反馈／剩余回流，允许有向环；五通道账 → 零和流 ≅ ℝ⁴ → 简单根与 `C_4` → 十类配对张量 `\Theta`。八步链路「因果供需 → 因果序 → 几何化／收支 → 代价／张量 → 全局最小代价 → 边界零点? → 根系／Cartan? → 单形 → LQG/GR?」逐格标注，后四格标待推；结论为「方向同源，机制尚未同路」，同路判据 B1–B5；不把 `A_4` 五个顶点当因果集，传统因果集仅作外部对照（Surya, arXiv:1103.6272）。
- **之后 · 原初子与时空**：第 ⑤ 阶＝相变 I（生成 `A_4` 与正四单纯形，5 顶点 / 10 条边 / `S_5`，内部组织 `10=1\oplus4\oplus5`）；第 ⑨ 阶＝相变 II（原初子集体相变、序参量 `Var(v_\tau)`、外部时空）；LQG—自旋泡沫读法仅作构造，第 ⑧ 阶 Regge 曲率、第 ⑬ 阶连续平均与自旋泡沫—Regge 对应待严谨。
- **之后 · 前重子与重子**：第 ⑪ 阶前重子＝原初子真空结构激发（反物质＋物质；前质子、前中子、反前重子）；第 ⑫ 阶惯性质量 `E=hF`；第 ⑬ 阶响应引力质量与 G 涨落锁定（任何 `G_N` 数值带「构造后验数字校验，待独立复现」）；第 ⑭–⑰ 阶 `U(1)\times SU(2)\times SU(3)` 完成，质子与中子为第 ⑰ 阶有限本体；不宣称已推出质子质量半径或 `A_4` 相变。
- **之后 · 从重子到超导**：第 ⑲ 阶「重子—元素—分子—凝聚态—超导」，仅「重子→元素」一环为构造；分子／凝聚态只作位置登记，超导进入下一章专章展开，不写成从 A₄ 自动推出的结论。
- **统一差异动力学五步链（282–330，48 s）**：逐段引入 X 差异化（节点节律不同出现 δ 差异带）→ N 扩大化（环节点树在支付门槛下长出多代节点）→ X 平均化（节点颜色与利润率分布收拢、P(n=1)↑）→ S 危机化（差异增长率跌破平均化率，饱和、停滞、危机）→ F 相变（旧格子淡出、五顶点十条配对的新结构出现），收束为「是一条路，不是一套已完成的答案」；五步判据、阈值与数值均标注构造待推。
- **超导 · 差异与记忆核（564–630，66 s）**：依据 `06 超导/CQM_超导核心理论.md` §0 与 `10 探索/超导相关/CQM_探索_推导链.md` 口径，六段展开：① 27 环（阶段 1–9）与八环节骨架投影、必要条件 L1–L3（同一批量、不排箭头）→ 相变 → 相变锚（空间侧体现）→ 共享 K → RH；② 两阶段：配对支 T*（差异方差、平凡零点）与相位支 T_BKT/Tθ（和乐阻挫、非平凡零点），`T_c=min{T*,T_BKT,Tθ}` 为候选目标形式、未推暂时未定，渗流不作独立 Tc；③ 相变锚三层（几何核 Aτ、占据集 A(T)、刚度读数 Υ_A(T)）与 K 的两态（正常态 OU 阻尼、无零点谱；超导态等高不等位，单一平台另需 c_ij=0），配记忆核四阶段；④ 记忆核谱侧：`K(t)=e^{-t/2}(ψ(e^t)-e^t) = -Σ_ρ e^{(ρ-1/2)t}/ρ + O(e^{-t/2})`，平凡零点管配对、非平凡零点管相变，RH 读作各模式等速率衰减、记忆不散（稳定性判据，不是 Tc 判据）；结构桥梁 DM.25 已建立，定量映射属 M10，物理同一依赖 M1（未证）；⑤ 与 BCS：延迟配对提升为 K 的总效应（构造），五条件极限退回 BCS（代数严格、物理实现属构造），M2–M4 未证，不写“已推出 BCS”；⑥ 三句话收束并列出已写／未闭（M1–M10、G21、G22）。脚注保留“相变锚是体现／读出，不是前提、不是判据”“Tc 未推、暂时未定”等限定。
- **形式化与缺口（630–645，15 s）**：静态骨架进 Lean（`CQMFormal / CausalString.lean`：4+1 张量账目、通道零和空间与 N 阶—2 阶对应；无 sorry、无 axiom、无 native_decide、无 unsafe）；明确「形式化通过 ≠ 理论封口」，Lean 只验静态代数恒等式，不验相变机制、物理焊接或数值预言；四处缺口与 Z15–Z20 列出。结尾（645–660，15 s）收束为「从一条节点弦，走到时空、物质与超导——也走到还没闭合的地方」。
- 外部文献仅作对照，不引入为 CQM 自身推导结论：
  - Bombelli, Lee, Meyer, Sorkin 1987, *Space-time as a causal set*, Phys. Rev. Lett. 59, 521–524, DOI:10.1103/PhysRevLett.59.521（因果集，结束页脚注）
  - Heisenberg 1927, Z. Phys. 43, 172–198, DOI:10.1007/BF01397280（不对易页脚注）
  - Robertson 1929, *The Uncertainty Principle*, Phys. Rev. 34, 163–164, DOI:10.1103/PhysRev.34.163（不对易页脚注）
  - Surya, *The causal set approach to quantum gravity*, arXiv:1103.6272（类因果集页脚注，外部对照）
  - OpenAI, *Arithmetic tensor geometry*（2026-12-09）与 *Euclid*（2026-11-24）（ATG 页脚注，外部数学参照）

### 8.3 新片文件与脚本

```
src/bili/
├── theme.js          色板 / 字体 / FPS=60 / TOTAL_FRAMES=39600 / 15 章节 CHAPTERS / chapterAtFrame
├── anim.js           进度、缓动、节拍窗口、漂移等纯函数
├── components.jsx    PaperBackdrop / Header / Footnote / Kicker / Panel / SceneFade 等
├── BiliPromo.jsx     组装层：章节调度 + <Audio src={staticFile('bili-music.wav')}>
└── scenes/           Hook / NodeString / NonCommute / Readout / Ledger / Simplex /
                      DiffDynamicsScene / ATGScene / CausalRouteScene / PrimitiveScene / MatterScene /
                      MatterLaterScene / SuperconductivityScene / FormalScene / Ending
                      （Chain.jsx 保留但不再调度）
tools/
├── make_bili_music.py  原创程序配乐：80 BPM / 220 小节 / 660.000 s；--normalize 经本机 ffmpeg loudnorm 出母带
├── bili_probe.mjs      一次打包多帧定格 + DET=1 跳帧可复现性复核
├── bili_verify.py      成片级自动验收（本机 ffmpeg；解码/39600 帧/660 s/规格/运动量/响度/16 帧接触表）
└── bili_trailer.py     按 80 BPM 拍点从主片剪约 56 s 预告切片（九段 + 0.30 s 交叉淡化）
public/bili-music.wav   归一配乐（根 .gitignore 忽略 *.wav；用 bili:music 可逐样本再生）
```

> 本机工具链：`bili:music` / `bili:verify` / `bili:trailer` 使用 `C:/Users/13649/miniconda3/python.exe`（含 numpy / scipy / Pillow / imageio-ffmpeg），ffmpeg 按 `BILI_FFMPEG` → `imageio-ffmpeg` 完整版 → Remotion 自带精简版的顺序解析（验收需要完整版），全部为原生 Windows 调用，不依赖 WSL。

```bash
# 1) 配乐（raw + 本机 ffmpeg 两遍 loudnorm → public/bili-music.wav，I=-14 LUFS / TP=-1.5 目标）
npm run bili:music
# 2) 定格探针（可加 TIMES="1,6,168"、DET=1）
npm run bili:probe
# 3) 渲染主片（Edge / concurrency=8 / H.264 CRF 16 + AAC 320k / bt709 / JPEG q95）
npm run bili:render
# 4) 成片级验收（本机 ffmpeg）
npm run bili:verify
# 5) 预告切片（约 56 s）
npm run bili:trailer
# 一条命令：渲染 + 验收
npm run bili:release
```

交付物在 `../输出/`：`bili-promo-1080p60.mp4`（成片副本）、`bili-promo-trailer.mp4`（预告切片）、`bili_cover.html` 与 `bili_cover-1920x1080.png`（封面）、`B站投稿文案_节点弦.md`（标题／简介／标签／置顶评论）。

### 8.4 实测（2026-12-17 渲染回填）

- **成片**：`out/bili-promo-1080p60.mp4` 与 `../输出/bili-promo-1080p60.mp4`，**322.39 MB**，**24,840 帧 / 414.02 s**（名义 414.00 s / 6 分 54 秒），1920×1080 @ 60 fps，H.264 High `yuv420p(tv, bt709)` ~6,202 kb/s，AAC-LC 48 kHz 立体声 ~317 kb/s。
- **渲染耗时**：约 **50 分钟**（18:53–19:43，Edge / `--concurrency=8` / CRF 16 / JPEG q95）。
- **成片级验收**：`npm run bili:verify` → `BILI_VERIFY_PASS 0 failures`。1 fps 帧差均值 **4.57** / 中位 3.64 / 最大 20.64；静止帧 **0.0%**；黑帧 **0**；14 个 30 s 分段运动量 `4.57 / 4.93 / 5.27 / 3.89 / 4.05 / 4.61 / 4.35 / 4.51 / 4.98 / 4.18 / 4.79 / 3.94 / 4.26 / 5.89`。
- **音轨**：414.02 s，峰值 0.841，RMS −15.8 dBFS，静音比例 0.0%；EBU R128 **−14.0 LUFS / 真峰值 −1.5 dBTP**；14 章节 RMS `-16.0 / -15.8 / -15.3 / -16.9 / -16.2 / -15.8 / -15.9 / -16.3 / -17.0 / -14.7 / -16.1 / -15.0 / -17.0 / -15.9` dBFS（最大落差 2.3 dB）。
- **配乐**：`npm run bili:music` 生成 414.000 s / 138 小节 / 48 kHz 16-bit 立体声（原始 75.81 MB），经本机两遍 loudnorm 写入 `public/bili-music.wav`。
- **预告**：`npm run bili:trailer` 输出 `out/bili-promo-trailer.mp4` 与 `../输出/bili-promo-trailer.mp4`，**56.10 s / 3,366 帧 / 40.66 MB**，`TRAILER_PASS`。
- **抽帧目视**：16 帧接触表 `out/bili-verify/_contact.png`（4 列 × 4 行，覆盖 Hook 到结尾并含超导三段）；超导专章六段均经 `bili:probe` 抽帧目视修正：阶段间 14 帧交叉淡化无空白帧；P4 平凡／非平凡零点卡已加高消除文字溢出；P5 五条件改为单列并修正底栏换行；P6 三卡文案已缩短，消除孤行。
- **封面**：`../输出/bili_cover.html` 已改为「节点弦 · 6 分 54 秒」「6 分 54 秒 · 1080p60」，`bili_cover-1920x1080.png` 重新截图为 1920×1080（288,236 字节）。
- **工具链说明**：Remotion 自带 `ffmpeg.exe` 为精简构建，不支持 `-f null` / `rawvideo` / `ebur128`；验收与母带统一改用 `imageio-ffmpeg` 附带的完整 ffmpeg（当前为 `ffmpeg-win-x86_64-v9.0.2.exe`），脚本按 `BILI_FFMPEG` → `imageio_ffmpeg` → Remotion 顺序解析，全流程原生 Windows、无 WSL。

### 8.5 与旧片的关系

- `CQMPromo`／`CQMSpike` 的片源、`data.js`、`reference/`、门禁与旧验收脚本全部原样保留；`npm run render`／`release`／`verify` 仍对应旧片，不改不删。
- 旧 v3 深色片与 224 s《发生学·十四阶》不再作为新主片；新主片的限定语、公式口径与脚注独立维护，不引用旧片门禁的深色状态徽章体系。
- 新片未新增 `gate.mjs` 静态门禁；出片前以 `bili_probe.mjs` 抽帧目视＋禁用词扫描，出片后以 `bili_verify.py` 自动验收。
