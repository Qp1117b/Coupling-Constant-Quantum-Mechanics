export const FPS = 60;
export const W = 1920;
export const H = 1080;
export const TOTAL_SECONDS = 660;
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

// 时间轴按小节对齐：80 BPM / 每小节 3 s / 全片 220 小节 = 660 s（11 分钟）
export const CHAPTERS = [
  {id: 'hook', start: 0, end: 24, no: '', label: ''},
  {id: 'node', start: 24, end: 66, no: '01', label: '节点弦'},
  {id: 'noncommute', start: 66, end: 114, no: '02', label: '不对易'},
  {id: 'readout', start: 114, end: 162, no: '03', label: '读出层'},
  {id: 'ledger', start: 162, end: 222, no: '04', label: '五通道账'},
  {id: 'simplex', start: 222, end: 282, no: '05', label: '从账本到几何'},
  {id: 'diff', start: 282, end: 330, no: '06', label: '差异动力学'},
  {id: 'atg', start: 330, end: 396, no: '07', label: '算术张量几何'},
  {id: 'causal', start: 396, end: 444, no: '08', label: '类因果集路径'},
  {id: 'after1', start: 444, end: 492, no: '09', label: '之后 · 原初子与时空'},
  {id: 'after2', start: 492, end: 540, no: '10', label: '之后 · 前重子与重子'},
  {id: 'after3', start: 540, end: 564, no: '11', label: '之后 · 从重子到超导'},
  {id: 'sc', start: 564, end: 630, no: '12', label: '超导 · 差异与记忆核'},
  {id: 'formal', start: 630, end: 645, no: '13', label: '形式化与缺口'},
  {id: 'ending', start: 645, end: 660, no: '', label: ''},
].map(s => ({...s, startFrame: Math.round(s.start * FPS), endFrame: Math.round(s.end * FPS)}));

export const chapterAtFrame = frame => {
  for (const ch of CHAPTERS) {
    if (frame >= ch.startFrame && frame < ch.endFrame) return ch;
  }
  return CHAPTERS[CHAPTERS.length - 1];
};
