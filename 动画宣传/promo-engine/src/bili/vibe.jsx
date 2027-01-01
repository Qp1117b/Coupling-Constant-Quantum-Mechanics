import React from 'react';
import {C, FONT_ZH, FONT_MATH, FONT_MONO, FONT_DISPLAY, CHAPTER_ACCENTS} from './theme';
import {progress, easeOutCubic, easeInOutCubic, easeOutBack, clamp01, lerp, drift} from './anim';

// ---------------------------------------------------------------------------
// Vibe 动效文字：**强调** 标记 → 逐字弹出 + 轻微旋转 + 持续呼吸；强调词带荧光划重点
// ---------------------------------------------------------------------------
const TOKEN_RE = /(\*\*|[\u4e00-\u9fff]|[A-Za-z0-9₀-₉⁰-⁹]+|[^\s])/g;

export const KineticText = ({
  text,
  f,
  start = 0,
  size = 56,
  weight = 800,
  color = C.ink,
  accent = C.orange,
  accentBg = null,
  stagger = 2.4,
  dur = 16,
  align = 'left',
  lineHeight = 1.16,
  style,
  underline = false,
  driftAmp = 1.6,
  rise = 26,
}) => {
  // 解析 **强调** 标记
  const parts = [];
  let hot = false;
  String(text).split('**').forEach(seg => {
    if (seg) parts.push({text: seg, hot});
    hot = !hot;
  });
  let idx = 0;
  const tokens = [];
  parts.forEach(p => {
    const m = String(p.text).match(TOKEN_RE) || [];
    m.forEach(t => {
      tokens.push({t, hot: p.hot, i: idx++});
    });
  });
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'baseline',
        justifyContent: align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start',
        fontFamily: FONT_ZH,
        fontSize: size,
        fontWeight: weight,
        color,
        lineHeight,
        letterSpacing: '0.01em',
        ...style,
      }}
    >
      {tokens.map(tok => {
        if (tok.t === ' ') return <span key={tok.i} style={{display: 'inline-block', width: size * 0.28}} />;
        const s = start + tok.i * stagger;
        const p = easeOutBack(progress(f, s, s + dur));
        const pin = easeOutCubic(progress(f, s, s + dur));
        const hotColor = tok.hot ? accent : color;
        const wob = Math.sin((f + tok.i * 17) / 34) * driftAmp * pin;
        const rot = tok.hot ? (1 - pin) * -4 : (1 - pin) * 2;
        return (
          <span
            key={tok.i}
            style={{
              display: 'inline-block',
              position: 'relative',
              opacity: pin,
              transform: `translateY(${((1 - pin) * rise + wob).toFixed(2)}px) scale(${(0.86 + 0.14 * p).toFixed(3)}) rotate(${rot.toFixed(2)}deg)`,
              color: hotColor,
              whiteSpace: 'pre',
            }}
          >
            {tok.hot && accentBg ? (
              <span
                style={{
                  position: 'absolute',
                  left: '-0.06em',
                  right: '-0.06em',
                  bottom: '0.04em',
                  height: '0.42em',
                  background: accentBg,
                  borderRadius: 6,
                  transformOrigin: 'left center',
                  transform: `scaleX(${easeOutCubic(progress(f, s + 6, s + 22)).toFixed(3)})`,
                  zIndex: -1,
                }}
              />
            ) : null}
            {tok.t}
            {tok.hot && underline ? (
              <span
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: '-0.08em',
                  height: Math.max(4, size * 0.075),
                  borderRadius: 99,
                  background: accent,
                  transformOrigin: 'left center',
                  transform: `scaleX(${easeOutCubic(progress(f, s + 8, s + 26)).toFixed(3)})`,
                  opacity: 0.85,
                }}
              />
            ) : null}
          </span>
        );
      })}
    </div>
  );
};

// 逐词而非逐字（适合拉丁/公式长串，节奏更整）
export const KineticWords = ({text, f, start = 0, size = 48, weight = 800, color = C.ink, accent = C.orange, stagger = 5, dur = 18, align = 'left', style}) => {
  const parts = [];
  let hot = false;
  String(text).split('**').forEach(seg => {
    if (seg) parts.push({text: seg, hot});
    hot = !hot;
  });
  let idx = 0;
  const words = [];
  parts.forEach(p => {
    p.text.trim().split(/\s+/).forEach(w => {
      if (w) words.push({w, hot: p.hot, i: idx++});
    });
  });
  return (
    <div style={{display: 'flex', flexWrap: 'wrap', gap: `${size * 0.2}px ${size * 0.26}px`, alignItems: 'baseline', justifyContent: align === 'center' ? 'center' : 'flex-start', fontFamily: FONT_ZH, fontSize: size, fontWeight: weight, color, lineHeight: 1.16, ...style}}>
      {words.map(o => {
        const s = start + o.i * stagger;
        const p = easeOutBack(progress(f, s, s + dur));
        const pin = easeOutCubic(progress(f, s, s + dur));
        return (
          <span key={o.i} style={{display: 'inline-block', opacity: pin, color: o.hot ? accent : color, transform: `translateY(${((1 - pin) * 30 + drift(f + o.i * 14, 1.4, 60)).toFixed(2)}px) scale(${(0.9 + 0.1 * p).toFixed(3)})`}}>
            {o.w}
          </span>
        );
      })}
    </div>
  );
};

// 贴纸标签：可旋转、带弹出
export const Tag = ({children, f, start = 0, color = C.orange, bg = '#FFF7EE', size = 24, rotate = -3, style, solid = false}) => {
  const p = easeOutBack(progress(f, start, start + 16));
  const pin = easeOutCubic(progress(f, start, start + 12));
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: `${Math.round(size * 0.3)}px ${Math.round(size * 0.62)}px`,
        borderRadius: 10,
        border: `2.5px solid ${color}`,
        background: solid ? color : bg,
        color: solid ? C.white : color,
        fontFamily: FONT_ZH,
        fontSize: size,
        fontWeight: 800,
        letterSpacing: '0.06em',
        whiteSpace: 'nowrap',
        opacity: pin,
        transform: `rotate(${rotate}deg) translateY(${((1 - pin) * 14).toFixed(2)}px) scale(${(0.72 + 0.28 * p).toFixed(3)})`,
        boxShadow: `3px 3px 0 ${color}33`,
        ...style,
      }}
    >
      {children}
    </span>
  );
};

// 小圆点 / 脉冲
export const PulseDot = ({x, y, r = 10, color = C.orange, f, speed = 1, style}) => {
  const t = ((f * speed) % 80) / 80;
  return (
    <g style={style}>
      <circle cx={x} cy={y} r={r + t * r * 3.2} fill="none" stroke={color} strokeWidth={2.4} opacity={(1 - t) * 0.55} />
      <circle cx={x} cy={y} r={r} fill={color} />
    </g>
  );
};

// 流动虚线（沿路径流动的光点 / 虚线）
export const FlowPath = ({d, color = C.blue, width = 4, f, speed = 2.2, dash = '10 12', opacity = 1, style}) => (
  <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={dash} strokeDashoffset={(-(f * speed) % 66).toFixed(2)} opacity={opacity} style={style} />
);

// 沿折线/曲线移动的光点（t∈0..1）
export const Traveller = ({x, y, r = 7, color = C.orange, opacity = 1}) => (
  <g opacity={opacity}>
    <circle cx={x} cy={y} r={r * 2.6} fill={color} opacity={0.18} />
    <circle cx={x} cy={y} r={r} fill={color} />
  </g>
);

// 底部“要点”短句：vibe 知识视频式大字字幕条，可切换多句
export const Punchline = ({items, f, start = 0, top = 912, accent = C.orange, width = 1712, left = 104, size = 42}) => {
  // items: [{at, text, color?}]
  let cur = null;
  let prev = null;
  let curStart = 0;
  for (let i = 0; i < items.length; i++) {
    if (f >= start + items[i].at) {
      prev = cur;
      cur = items[i];
      curStart = start + items[i].at;
    }
  }
  if (!cur) return null;
  const p = easeOutCubic(progress(f, curStart, curStart + 14));
  const pout = prev ? 1 - easeOutCubic(progress(f, curStart, curStart + 8)) : 1;
  const col = cur.color || accent;
  return (
    <div style={{position: 'absolute', left, top, width, zIndex: 12}}>
      {prev ? (
        <div style={{position: 'absolute', left: 0, top: 0, width, fontFamily: FONT_ZH, fontSize: size, fontWeight: 800, color: prev.color || accent, opacity: pout * 0.9, transform: `translateY(${(-18 * (1 - pout)).toFixed(1)}px)`}}>
          {prev.text}
        </div>
      ) : null}
      <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: p, transform: `translateY(${((1 - p) * 16).toFixed(1)}px)`}}>
        <span style={{width: 8, height: size * 1.05, background: col, borderRadius: 4, flexShrink: 0}} />
        <span style={{fontFamily: FONT_ZH, fontSize: size, fontWeight: 800, color: C.ink, letterSpacing: '0.02em'}}>{cur.text}</span>
      </div>
    </div>
  );
};

// 通用“示意”角标：理论未完全明确的地方明确标注示意
export const SchematicBadge = ({f, start = 0, text = '示意 · 非按比例', color = C.mute, style}) => {
  const p = easeOutCubic(progress(f, start, start + 14));
  return (
    <div style={{display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 12px', borderRadius: 8, border: `1.5px dashed ${color}`, color, fontFamily: FONT_ZH, fontSize: 19, fontWeight: 600, letterSpacing: '0.06em', opacity: p * 0.9, transform: `translateY(${(1 - p) * 8}px)`, ...style}}>
      <span style={{width: 7, height: 7, borderRadius: 99, background: color, display: 'inline-block'}} />
      {text}
    </div>
  );
};

// 章节内的“差异动力学五步链”迷你轨道
export const DiffChainMini = ({f, start = 0, active = 4, width = 900, size = 21, style}) => {
  const steps = ['差异化 X', '扩大化 N', '平均化', '危机化', '相变'];
  const cols = [C.orange, C.blue, C.teal, C.gold, C.violet];
  const gap = width / 5;
  return (
    <div style={{position: 'relative', width, height: 46, ...style}}>
      <div style={{position: 'absolute', left: 14, right: 14, top: 16, height: 3, background: 'rgba(19,22,28,0.14)', borderRadius: 2}} />
      <div style={{position: 'absolute', left: 14, top: 16, height: 3, width: Math.max(0, ((gap * active + gap * 0.5 - 14) * easeOutCubic(progress(f, start, start + 26)))), background: `linear-gradient(90deg, ${C.orange}, ${cols[Math.min(4, active)]})`, borderRadius: 2}} />
      {steps.map((s, i) => {
        const on = i <= active;
        const p = easeOutBack(progress(f, start + i * 5, start + 14 + i * 5));
        return (
          <div key={s} style={{position: 'absolute', left: i * gap, top: 0, width: gap, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5}}>
            <span style={{width: 15, height: 15, borderRadius: 99, background: on ? cols[i] : 'rgba(19,22,28,0.18)', border: on ? `3px solid ${C.paperHi}` : '2px solid rgba(19,22,28,0.2)', boxShadow: on ? `0 0 0 ${2 + 2 * Math.sin(f / 16 + i)}px ${cols[i]}33` : 'none', transform: `scale(${(0.7 + 0.3 * p).toFixed(2)})`, opacity: i <= active ? 1 : 0.4}} />
            <span style={{fontFamily: FONT_ZH, fontSize: size, fontWeight: on ? 700 : 500, color: on ? cols[i] : C.mute, whiteSpace: 'nowrap', opacity: on ? p : 0.35}}>{s}</span>
          </div>
        );
      })}
    </div>
  );
};

// 章节进度条（Header 下方 2px 细线）
export const GlobalProgress = ({frame, totalFrames, chapters, chapter}) => {
  const n = chapters.length;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 5, display: 'flex', gap: 0, zIndex: 30}}>
      {chapters.map((ch, i) => {
        const w = ((ch.end - ch.start) / (totalFrames / 60)) * 100;
        const p = clamp01((frame - ch.startFrame) / Math.max(1, ch.endFrame - ch.startFrame));
        const active = ch.id === chapter.id;
        const accent = CHAPTER_ACCENTS[ch.id] || C.orange;
        return (
          <div key={ch.id} style={{width: `${w}%`, height: 5, background: 'rgba(19,22,28,0.10)', position: 'relative', borderRight: i < n - 1 ? '2px solid #F4EFE3' : 'none'}}>
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(p * 100).toFixed(2)}%`, background: active ? accent : 'rgba(19,22,28,0.40)'}} />
            {active && p > 0.002 && p < 0.998 ? (
              <span style={{position: 'absolute', top: -2, left: `calc(${(p * 100).toFixed(2)}% - 4px)`, width: 9, height: 9, borderRadius: 99, background: accent, boxShadow: `0 0 0 3px ${accent}33`}} />
            ) : null}
          </div>
        );
      })}
    </div>
  );
};

// 幽灵大号章节数字（背景装饰）
export const GhostNo = ({text, f, color = C.ink, style}) => (
  <div style={{position: 'absolute', fontFamily: FONT_DISPLAY, fontSize: 300, fontWeight: 800, lineHeight: 1, color, opacity: 0.035, letterSpacing: '-0.04em', transform: `translateY(${drift(f, 8, 220).toFixed(2)}px)`, pointerEvents: 'none', userSelect: 'none', ...style}}>
    {text}
  </div>
);

// 带描边动画的圆形/方形小示意图标（用于章节落点）
export const RingGlyph = ({cx, cy, r, color = C.orange, f, phase = 0, n = 3}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const t = (((f + phase * 40 + i * 45) % 135) + 135) % 135 / 135;
      return <circle key={i} cx={cx} cy={cy} r={r + t * r * 1.6} fill="none" stroke={color} strokeWidth={3} opacity={(1 - t) * 0.5} />;
    })}
    <circle cx={cx} cy={cy} r={r} fill={color} />
  </g>
);

// 箭头（手绘感，带出现动画）
export const Arrow = ({f, start = 0, x1, y1, x2, y2, color = C.ink2, width = 5, curve = 0, style}) => {
  const p = easeOutCubic(progress(f, start, start + 20));
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + curve;
  const len = Math.hypot(x2 - x1, y2 - y1) * 1.15;
  const ang = Math.atan2(y2 - my, x2 - mx);
  const head = 15;
  return (
    <g opacity={Math.min(1, p * 2)} style={style}>
      <path d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
      <path d={`M ${x2 - head * Math.cos(ang - 0.5)} ${y2 - head * Math.sin(ang - 0.5)} L ${x2} ${y2} L ${x2 - head * Math.cos(ang + 0.5)} ${y2 - head * Math.sin(ang + 0.5)}`} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" opacity={progress(f, start + 14, start + 22)} />
    </g>
  );
};

export {easeInOutCubic, easeOutCubic, easeOutBack, clamp01, lerp};