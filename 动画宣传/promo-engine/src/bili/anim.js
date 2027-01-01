// 纯函数动画工具：所有画面均为 frame 的固定函数，可逐帧复现。
export const clamp01 = x => (x < 0 ? 0 : x > 1 ? 1 : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const progress = (f, a, b) => clamp01((f - a) / Math.max(1, b - a));

export const easeOutCubic = t => 1 - Math.pow(1 - clamp01(t), 3);
export const easeInCubic = t => {
  const x = clamp01(t);
  return x * x * x;
};
export const easeInOutCubic = t => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
export const easeOutQuint = t => 1 - Math.pow(1 - clamp01(t), 5);
export const easeOutBack = t => {
  const x = clamp01(t);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
export const smooth = (f, a, b) => {
  const x = progress(f, a, b);
  return x * x * (3 - 2 * x);
};

// 入场位移 + 透明度（easeOut）
export const enter = (f, start, dur = 18, dy = 34, dx = 0) => {
  const p = easeOutCubic(progress(f, start, start + dur));
  return {
    opacity: p,
    transform: `translate(${((1 - p) * dx).toFixed(2)}px, ${((1 - p) * dy).toFixed(2)}px)`,
  };
};

export const enterScale = (f, start, dur = 18, from = 0.94) => {
  const p = easeOutCubic(progress(f, start, start + dur));
  return {
    opacity: p,
    transform: `scale(${lerp(from, 1, p).toFixed(4)})`,
  };
};

// 指定时段内的可见度（带入场、出场）
export const beat = (f, start, end, inDur = 14, outDur = 12) => {
  if (f < start || f > end) return 0;
  const pin = easeOutCubic(progress(f, start, start + inDur));
  const pout = 1 - easeInCubic(progress(f, end - outDur, end));
  return Math.min(pin, pout);
};

export const beatStyle = (f, start, end, inDur = 14, outDur = 12, dy = 26) => {
  const pin = easeOutCubic(progress(f, start, start + inDur));
  const pout = easeInCubic(progress(f, end - outDur, end));
  const vis = Math.min(pin, 1 - pout);
  return {
    opacity: vis,
    transform: `translateY(${((1 - pin) * dy).toFixed(2)}px)`,
  };
};

// 常驻缓慢浮动，避免完全静止的“幻灯片”
export const drift = (f, amp = 6, period = 180, phase = 0) => Math.sin((f / period) * Math.PI * 2 + phase) * amp;

// 用于 SVG 描边出现：dashoffset 需要知道 path 长度
export const draw = (f, start, dur) => easeOutCubic(progress(f, start, start + dur));

export const deg = r => (r * 180) / Math.PI;
