# CQM 理论动画（动画宣传）

现行唯一主片：**B 站宣传动画《从节点弦开始》**（Remotion Composition `BiliPromo`）。

- 规格：1380 s（23 分 00 秒）/ 1920×1080 / 60 fps / 无旁白 / 19 章 / 原创程序配乐
- 片源：`promo-engine/src/bili/`
- 工程说明：`promo-engine/README.md`
- 交付物：`输出/`
  - `bili-promo-1080p60.mp4`（主片）
  - `bili-promo-trailer.mp4`（约 55 s 预告）
  - `bili_cover-1920x1080.png` / `bili_cover.html`（封面）
  - `B站投稿文案_节点弦.md`（标题、简介、标签、置顶评论）

## 工程与工具

- `promo-engine/`：Remotion 工程，仅注册 `BiliPromo` 一个 Composition。
- `promo-engine/src/bili/`：19 章场景、公共组件、主题色与时间轴。
- `promo-engine/tools/`：配乐生成、抽帧探针、分钟分段增量渲染、成片验收、预告剪辑。
- `promo-engine/public/bili-music.wav`：1380.000 s 配乐母带。
- `promo-engine/out/`：渲染与验收临时目录（不入库，可随时重建）；`out/segments/` 为 60 秒分段缓存。

## 渲染单位（项目约定）

**固定 1 分钟（60 秒）作为渲染单位。** 主片按 60 秒切成 23 段，改动后只重渲命中的分钟分段，再拼接封装。以后新增章节、延长时长或新做动画都按同一单位执行：总时长保持 60 秒的整数倍，新增内容并入所在分钟段，不新开不足 60 秒的渲染段。详见 `AGENTS.md`。

## 常用命令

```powershell
cd D:\WorkSpace\物理\CQMFormal\动画宣传\promo-engine
npm run studio            # Remotion Studio 预览
npm run bili:render       # 只重渲过期分钟分段并拼接成片到 out/bili-promo-1080p60.mp4
npm run bili:segments     # 只渲染过期分段，不拼接
npm run bili:segments:list # 查看 23 个 60 秒分段缓存状态
npm run bili:assemble     # 只拼接现有分段
npm run bili:verify       # 成片级自动验收
npm run bili:trailer      # 用成片重剪预告
npm run bili:music        # 重新生成配乐母带
```

## 内容纪律

- 口径、缺口编号与状态以项目根 `AGENTS.md` 及理论原文为准；动画不得把构造、待推或外部假设写成已证结论。
- 缺口清单、限定语与「构造后验数字校验，待独立复现」等标注在片中保留。
- 不修改 `08 理论组织和形式化框架/`。