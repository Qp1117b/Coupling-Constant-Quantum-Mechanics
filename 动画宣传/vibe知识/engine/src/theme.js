// vibe 知识工程 · 设计系统（单一权威源）
// 全部场景只允许从这里取色、取字、取动效曲线，保证全片一致性。

export const W = 1920;
export const H = 1080;
export const FPS = 60;

// —— 颜色：墨夜底 + 宣纸字 + 矿物色强调 ——
export const C = {
  bg0: '#060912',
  bg1: '#0B1020',
  bg2: '#111831',
  ink: '#EEF2F9',
  dim: '#A3AFC4',
  faint: '#5F6E88',
  line: 'rgba(238,242,249,0.12)',
  lineStrong: 'rgba(238,242,249,0.28)',
  panel: 'rgba(255,255,255,0.035)',
  panelStrong: 'rgba(255,255,255,0.06)',
  gold: '#E8B86D',
  goldSoft: '#F3D9A8',
  cyan: '#5FD0E0',
  violet: '#9C8CF0',
  green: '#7BD88F',
  blue: '#6FB6FF',
  orange: '#F0A45C',
  verm: '#E0563F',
  gray: '#8C98AD',
};

// 状态标注色：全片唯一口径，出现在任何断言旁
export const STATUS = {
  公设: { c: C.gold, bg: 'rgba(232,184,109,0.14)' },
  推出: { c: C.green, bg: 'rgba(123,216,143,0.13)' },
  构造: { c: C.cyan, bg: 'rgba(95,208,224,0.13)' },
  强论证: { c: C.blue, bg: 'rgba(111,182,255,0.13)' },
  待严谨: { c: C.violet, bg: 'rgba(156,140,240,0.14)' },
  待推: { c: C.orange, bg: 'rgba(240,164,92,0.14)' },
  未闭合: { c: C.verm, bg: 'rgba(224,86,63,0.14)' },
  缺口: { c: C.verm, bg: 'rgba(224,86,63,0.14)' },
  外部对照: { c: C.gray, bg: 'rgba(140,152,173,0.14)' },
  框架: { c: '#C9B8A0', bg: 'rgba(201,184,160,0.14)' },
  位置登记: { c: '#8E9AA8', bg: 'rgba(142,154,168,0.14)' },
};

// 分部主色（章节级强调，全片共六部）
export const PART = {
  序: C.gold,
  节点弦: C.cyan,
  读法: C.gold,
  发生学: C.gold,
  动力学: C.cyan,
  细节: C.violet,
  超导: C.green,
  目标: C.green,
  收束: C.gold,
};

// —— 字体：宋体立论、黑体叙述、DIN 式标注、KaTeX 数学 ——
export const F = {
  serif: '"STSONG","SimSun","Songti SC","Noto Serif CJK SC",serif',
  sans: '"Microsoft YaHei UI","Microsoft YaHei","DengXian",sans-serif',
  label: '"Bahnschrift","DIN Alternate","Segoe UI",sans-serif',
  mono: '"Cascadia Mono","Consolas",monospace',
  math: '"KaTeX_Main","Cambria Math",serif',
};

// —— 字号（1080p 基准）——
export const T = {
  hero: 96,
  h1: 68,
  h2: 52,
  h3: 42,
  body: 34,
  small: 27,
  tiny: 22,
  label: 22,
};

// —— 版面安全区 ——
export const SAFE = { x: 132, y: 108, w: W - 264, h: H - 216 };

// —— 动效曲线：全片只用这三条 ——
export const EASE = {
  out: [0.16, 1, 0.3, 1],
  inOut: [0.65, 0, 0.35, 1],
  soft: [0.33, 1, 0.68, 1],
};

export const SPRING = {
  snappy: { damping: 18, mass: 0.6, stiffness: 190 },
  smooth: { damping: 26, mass: 0.9, stiffness: 120 },
  gentle: { damping: 30, mass: 1.2, stiffness: 90 },
};

// 节奏单位：全片按拍推进（60fps 下 1 拍 = 36 帧，100 BPM）
export const BEAT_FRAMES = 36;
export const sec = (s) => Math.round(s * FPS);
