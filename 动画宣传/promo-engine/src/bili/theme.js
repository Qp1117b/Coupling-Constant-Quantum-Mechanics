export const FPS = 60;
export const W = 1920;
export const H = 1080;
export const TOTAL_SECONDS = 1380;
export const TOTAL_FRAMES = TOTAL_SECONDS * FPS;

export const C = {
  paper: '#F4EFE3',
  paperHi: '#FBF8F0',
  paperLo: '#E9E1D0',
  ink: '#13161C',
  ink2: '#444D59',
  mute: '#757C86',
  rule: 'rgba(19,22,28,0.16)',
  ruleStrong: 'rgba(19,22,28,0.34)',
  white: '#FFFDF8',
  orange: '#F0532B',
  orangeSoft: 'rgba(240,83,43,0.13)',
  blue: '#2450F0',
  blueSoft: 'rgba(36,80,240,0.11)',
  teal: '#0B8C7D',
  tealSoft: 'rgba(11,140,125,0.12)',
  gold: '#E3A21A',
  goldSoft: 'rgba(227,162,26,0.16)',
  violet: '#7C4DE0',
  violetSoft: 'rgba(124,77,224,0.12)',
  pink: '#E86A92',
};

export const FONT_ZH = '"Microsoft YaHei", "DengXian", "PingFang SC", "Noto Sans SC", sans-serif';
export const FONT_DISPLAY = '"DengXian", "Microsoft YaHei", "PingFang SC", sans-serif';
export const FONT_MATH = '"Cambria Math", "Cambria", Georgia, "Times New Roman", serif';
export const FONT_SERIF = 'Georgia, "Times New Roman", "Cambria", serif';
export const FONT_MONO = '"Consolas", "Cascadia Mono", "Courier New", monospace';

// 五通道配色在全片保持一致
export const CH_COLORS = {
  产: C.orange,
  持: C.gold,
  收: C.blue,
  支: C.teal,
  余: C.violet,
};

export const CH_SOFT = {
  产: C.orangeSoft,
  持: C.goldSoft,
  收: C.blueSoft,
  支: C.tealSoft,
  余: C.violetSoft,
};

// 每章一个主强调色，页眉、进度条与章节装饰共用
export const CHAPTER_ACCENTS = {
  hook: C.orange, node: C.orange, noncommute: C.orange, readout: C.blue,
  ledger: C.gold, simplex: C.violet, genesis: C.orange, atg: C.teal,
  causal: C.blue, matter: C.blue, after3: C.violet,
  sc_overview: C.teal, sc_proper: C.teal, sc_coupling: C.blue,
  sc_prime: C.violet, sc_zeta: C.blue, sc_kernel: C.teal,
  formal: C.teal, ending: C.orange,
};

export const ACCENT_SOFT = {
  [C.orange]: C.orangeSoft,
  [C.blue]: C.blueSoft,
  [C.teal]: C.tealSoft,
  [C.gold]: C.goldSoft,
  [C.violet]: C.violetSoft,
};

// 时间轴按小节对齐：80 BPM / 每小节 3 s / 全片 460 小节 = 1380 s（23:00）
// diffStep：该章在“差异动力学五步链”里逐步引入到第几步（-1 不显示；4 表示五步全部亮相）
export const DIFF_STEPS_ORDER = ['X 差异化', 'N 扩大化', '平均化', '危机化', '相变'];

export const CHAPTERS = [
  {id: 'hook', start: 0, end: 36, no: '', label: '', diffStep: -1},
  {id: 'node', start: 36, end: 90, no: '01', label: '节点弦', diffStep: 0},
  {id: 'noncommute', start: 90, end: 186, no: '02', label: '不对易与谱', diffStep: 0},
  {id: 'readout', start: 186, end: 240, no: '03', label: '读出层', diffStep: 0},
  {id: 'ledger', start: 240, end: 306, no: '04', label: '五通道账', diffStep: 1},
  {id: 'simplex', start: 306, end: 372, no: '05', label: '从账本到几何', diffStep: 2},
  {id: 'genesis', start: 372, end: 540, no: '06', label: '发生学 · 从原初子到时空', diffStep: 4},
  {id: 'atg', start: 540, end: 612, no: '07', label: '算术张量几何', diffStep: 4},
  {id: 'causal', start: 612, end: 666, no: '08', label: '类因果集路径', diffStep: 4},
  {id: 'matter', start: 666, end: 720, no: '09', label: '质量 · 规范群 · 重子', diffStep: 4},
  {id: 'after3', start: 720, end: 750, no: '10', label: '从重子到超导', diffStep: 4},
  {id: 'sc_overview', start: 750, end: 822, no: '11', label: '超导 · 27 环与两阶段', diffStep: 4},
  {id: 'sc_proper', start: 822, end: 930, no: '12', label: '超导 · 固有时流速', diffStep: 4},
  {id: 'sc_coupling', start: 930, end: 990, no: '13', label: '超导 · 耦合常数涨落', diffStep: 4},
  {id: 'sc_prime', start: 990, end: 1110, no: '14', label: '超导 · 配对与质数化', diffStep: 4},
  {id: 'sc_zeta', start: 1110, end: 1230, no: '15', label: '超导 · Zeta 提升与黎曼', diffStep: 4},
  {id: 'sc_kernel', start: 1230, end: 1326, no: '16', label: '超导 · 记忆核与 BCS', diffStep: 4},
  {id: 'formal', start: 1326, end: 1350, no: '17', label: '形式化与缺口', diffStep: 4},
  {id: 'ending', start: 1350, end: 1380, no: '', label: '', diffStep: 4},
].map(s => ({...s, startFrame: Math.round(s.start * FPS), endFrame: Math.round(s.end * FPS)}));

export const chapterAtFrame = frame => {
  for (const ch of CHAPTERS) {
    if (frame >= ch.startFrame && frame < ch.endFrame) return ch;
  }
  return CHAPTERS[CHAPTERS.length - 1];
};
