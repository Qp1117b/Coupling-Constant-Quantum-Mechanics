# 动画项目渲染约定

1. **渲染单位固定为 1 分钟（60 秒）。** 主片 `BiliPromo` 按每 60 秒一段切分、缓存、增量渲染；每段帧数 = `FPS × 60`（当前 60 fps → 3600 帧）。
2. **以后新增内容也按 1 分钟为单位。** 新增章节、延长时长或新做动画时，总时长 `TOTAL_SECONDS` 保持为 60 的整数倍；不足 1 分钟的新增内容并入所在分钟段，不新开不足 60 秒的渲染段。分段数一律由 `Math.ceil(TOTAL_SECONDS / 60)` 推导，不在脚本里写死。
3. **默认只走增量渲染。** 使用 `npm run bili:render`（即 `node tools/bili_segments.mjs`）或 `node tools/bili_segments.mjs --only <分钟>`，禁止把整片直渲 `bili:render:full` 当默认流程；直渲仅作回退。修改后运行 `npm run bili:segments:list` 核对缓存状态，拼接用 `npm run bili:assemble`，验收用 `npm run bili:verify`。
4. **配乐与时间轴同步。** 改动 `theme.js` 的 `TOTAL_SECONDS` / `CHAPTERS` 时，同步 `public/bili-music.wav` 总时长；分段脚本从 `theme.js` 自动读取 `FPS`、`W`、`H`、`TOTAL_SECONDS`。
5. **分段缓存位置**：`out/segments/seg-XX.mp4` 与 `out/segments/manifest.json`；临时目录 `out/.render-tmp`，不得改回 C 盘临时目录。不要手工删除 manifest 中仍有效的分段；确需全量重建时用 `node tools/bili_segments.mjs --force`。
6. 内容口径与理论纪律仍以项目根 `AGENTS.md` 为准；动画不得把构造、待推或外部假设写成已证结论。