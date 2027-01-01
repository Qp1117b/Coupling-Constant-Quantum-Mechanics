// 《节点弦》宣传片 · 部件库（设计系统唯一入口）
// 纪律：色、字、缓动只从 theme 取；不使用 Math.random；所有动效由帧号确定性驱动。
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, F, T, W, H, EASE, STATUS} from '../theme';
import {prog, rise, rnd} from '../lib/anim';
import {Tex} from '../lib/tex';
import {Label} from '../kit/cine2base';

export const TAU = Math.PI * 2;
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const sm = (t) => {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
};
// 归一化时间窗：f 落在 [d*a, d*b] 内从 0 线性走到 1
export const seg = (f, d, a, b) => clamp((f - d * a) / Math.max(1, d * (b - a)));
export const segE = (f, d, a, b) => sm(seg(f, d, a, b));
// 依次触发：n 个条目各占一个窗口
export const seq = (f, d, n, a = 0.06, b = 0.9) =>
  Array.from({length: n}, (_, i) => segE(f, d, a + ((b - a) * i) / n, a + ((b - a) * (i + 1)) / n));

// —— 版面：主体区与字幕区互斥 ——
export const STAGE = {x0: 132, x1: 1788, y0: 128, y1: 800};
export const CX = 960;

// —— 状态标注（全片唯一口径） ——
export const NS_STATUS = {
  ...STATUS,
  定义: {c: C.gold, bg: 'rgba(232,184,109,0.14)'},
  规则: {c: C.blue, bg: 'rgba(111,182,255,0.13)'},
  机制已给定: {c: C.cyan, bg: 'rgba(95,208,224,0.13)'},
  恒等: {c: C.green, bg: 'rgba(123,216,143,0.13)'},
  已证: {c: C.green, bg: 'rgba(123,216,143,0.13)'},
  规律: {c: C.cyan, bg: 'rgba(95,208,224,0.13)'},
  模型假设: {c: C.violet, bg: 'rgba(156,140,240,0.14)'},
  待推: {c: C.orange, bg: 'rgba(240,164,92,0.14)'},
  待证: {c: C.verm, bg: 'rgba(224,86,63,0.14)'},
  未闭合: {c: C.verm, bg: 'rgba(224,86,63,0.14)'},
  缺口: {c: C.verm, bg: 'rgba(224,86,63,0.14)'},
  待严谨: {c: C.violet, bg: 'rgba(156,140,240,0.14)'},
  外部假设: {c: C.gray, bg: 'rgba(140,152,173,0.14)'},
  构造: {c: C.cyan, bg: 'rgba(95,208,224,0.13)'},
  框架: {c: '#C9B8A0', bg: 'rgba(201,184,160,0.14)'},
};

export const Chip = ({k, size = 21, o = 1}) => {
  const s = NS_STATUS[k] || {c: C.dim, bg: 'rgba(163,175,196,0.12)'};
  return (
    <span
      style={{
        fontFamily: F.sans,
        fontSize: size,
        color: s.c,
        background: s.bg,
        border: `1px solid ${s.c}55`,
        borderRadius: 4,
        padding: '2px 11px',
        letterSpacing: 1,
        whiteSpace: 'nowrap',
        opacity: o,
      }}
    >
      {k}
    </span>
  );
};

// —— 公式逐项着色：返回 TeX 片段（用 rgb() 写法避免 TeX 宏字符） ——
const hexToRgb = (hex) => {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
// 颜色透明度：同时接受 #RRGGBB 与 rgb(r,g,b)
export const rgba = (color, a) => {
  if (typeof color !== 'string') return color;
  if (color.startsWith('#')) {
    const [r, g, b] = hexToRgb(color);
    return `rgba(${r},${g},${b},${a})`;
  }
  const m = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (m) return `rgba(${m[1]},${m[2]},${m[3]},${a})`;
  return color;
};
export const hl = (p, body, color = C.ink, glow = 0) => {
  const op = clamp(p);
  if (op <= 0.002) return `\\htmlStyle{opacity:0}{${body}}`;
  const [r, g, b] = hexToRgb(color);
  const st = [`opacity:${op.toFixed(3)}`, `color:rgb(${r},${g},${b})`];
  if (glow > 0.01) st.push(`text-shadow:0 0 ${(16 * glow).toFixed(1)}px rgba(${r},${g},${b},${(0.75 * clamp(glow)).toFixed(2)})`);
  return `\\htmlStyle{${st.join(';')}}{${body}}`;
};
// 灰显（未激活项）
export const dim = (p, body, color = C.faint) => hl(p, body, color, 0);

// —— 公式：绝对定位 HTML 层，anchor: l / c / r ——
export const Fx = ({s, x, y, size = 40, color = C.ink, p = 1, anchor = 'c', w = 1656, display = true, o = 1}) => {
  if (p <= 0.002 || o <= 0.002) return null;
  const left = anchor === 'c' ? x - w / 2 : anchor === 'r' ? x - w : x;
  return (
    <div
      style={{
        position: 'absolute',
        left,
        top: y,
        width: w,
        opacity: Math.min(1, p * 1.15) * o,
        transform: `translateY(${(1 - p) * 14}px)`,
        textAlign: anchor === 'c' ? 'center' : anchor === 'r' ? 'right' : 'left',
      }}
    >
      <Tex size={size} color={color} display={display}>
        {s}
      </Tex>
    </div>
  );
};

// —— 卡片内公式（非绝对定位） ——
export const FxIn = ({s, size = 34, color = C.ink, p = 1, align = 'left'}) => {
  if (p <= 0.002) return null;
  return (
    <div style={{opacity: Math.min(1, p * 1.15), transform: `translateY(${(1 - p) * 10}px)`, textAlign: align}}>
      <Tex size={size} color={color} display={true}>
        {s}
      </Tex>
    </div>
  );
};

// —— 卡片 ——
export const Card = ({x, y, w, h, p = 1, o = 1, stroke = C.line, fill = C.panel, rx = 12, title, titleColor = C.dim, children, sw = 1.4, pad = '16px 22px'}) => {
  if (p <= 0.002 || o <= 0.002) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        minHeight: h,
        opacity: Math.min(1, p * 1.2) * o,
        transform: `translateY(${(1 - p) * 18}px)`,
        border: `${sw}px solid ${stroke}`,
        background: fill,
        borderRadius: rx,
        padding: pad,
        boxSizing: 'border-box',
      }}
    >
      {title ? (
        <div style={{fontFamily: F.label, fontSize: 22, letterSpacing: 4, color: titleColor, marginBottom: 10}}>
          {typeof title === 'string' ? <Rich s={title} /> : title}
        </div>
      ) : null}
      {children}
    </div>
  );
};

// —— 行内富文本：把 _x / _{...} 渲染为下标（用于注记与字幕行） ——
const SUB_RE = /(_(?:\{[^}]+\}|[A-Za-z0-9\u0370-\u03FF]+))/g;
export const Rich = ({s}) => {
  const parts = String(s).split(SUB_RE).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('_') ? (
          <sub key={i} style={{fontSize: '0.72em', verticalAlign: '-0.2em', lineHeight: 0}}>
            {p.startsWith('_{') ? p.slice(2, -1) : p.slice(1)}
          </sub>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </>
  );
};

// —— 小字注记 ——
export const Note = ({x, y, s, p = 1, color = C.dim, size = 24, anchor = 'l', chip, w}) => {
  if (p <= 0.002) return null;
  const left = anchor === 'c' ? x - (w || 1656) / 2 : anchor === 'r' ? x - (w || 1656) : x;
  return (
    <div
      style={{
        position: 'absolute',
        left,
        top: y,
        width: w,
        display: 'flex',
        alignItems: 'center',
        justifyContent: anchor === 'c' ? 'center' : anchor === 'r' ? 'flex-end' : 'flex-start',
        gap: 12,
        opacity: Math.min(1, p * 1.2),
        transform: `translateY(${(1 - p) * 10}px)`,
        fontFamily: F.sans,
        fontSize: size,
        color,
        letterSpacing: 0.5,
        lineHeight: 1.4,
      }}
    >
      <span>
        <Rich s={s} />
      </span>
      {chip ? <Chip k={chip} size={Math.max(18, size - 4)} /> : null}
    </div>
  );
};

// —— SVG 画布 ——
export const Svg = ({children, o = 1}) => (
  <svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity: o}}>
    {children}
  </svg>
);

// —— 弦：单频振动、单端振源（源端位移为零，自由端振幅最大）；端点为圆 ——
export const strY = (u, t, freq = 2, A = 34, phase = 0) =>
  A * Math.sin((Math.PI / 2) * u) * Math.cos(TAU * (freq * t * 0.5) - u * 3.0 + phase);

export const Str = ({x1, x2, y, t = 0, F: freq = 2, A = 34, color = C.cyan, p = 1, o = 1, w = 3, src = true, free = true, srcR = 13, freeR = 8, phase = 0}) => {
  if (p <= 0.002 || o <= 0.002) return null;
  const N = 96;
  const L = x2 - x1;
  const upto = Math.max(2, Math.round(N * clamp(p)));
  const pts = [];
  let yEnd = y;
  for (let i = 0; i <= upto; i++) {
    const u = i / N;
    const x = x1 + L * u;
    yEnd = y + strY(u, t, freq, A, phase);
    pts.push(`${x.toFixed(1)},${yEnd.toFixed(1)}`);
  }
  const d = 'M' + pts.join(' L');
  const xEnd = x1 + L * (upto / N);
  return (
    <g opacity={o}>
      <path d={d} fill="none" stroke={color} strokeWidth={w * 7} strokeOpacity={0.05} strokeLinecap="round" />
      <path d={d} fill="none" stroke={color} strokeWidth={w * 3.2} strokeOpacity={0.13} strokeLinecap="round" />
      <path d={d} fill="none" stroke={color} strokeWidth={w} strokeOpacity={0.95} strokeLinecap="round" />
      {src ? <circle cx={x1} cy={y} r={srcR} fill={C.bg0} stroke={color} strokeWidth={2.6} /> : null}
      {free ? <circle cx={xEnd} cy={yEnd} r={freeR} fill={color} fillOpacity={0.92} /> : null}
    </g>
  );
};

// —— 节点 ——
export const Nd = ({x, y, r = 26, color = C.cyan, label, sub, o = 1, pulse = 0, fill = C.bg0, sw = 2.6, subColor = C.dim, labelSize, subSize = 24, halo = true}) => {
  if (o <= 0.002) return null;
  return (
    <g opacity={o}>
      {halo ? <circle cx={x} cy={y} r={r * 2.0} fill={color} opacity={0.06} /> : null}
      {halo ? <circle cx={x} cy={y} r={r * 1.4} fill={color} opacity={0.1} /> : null}
      {pulse > 0 ? (
        <circle cx={x} cy={y} r={r + 10 + 18 * pulse} fill="none" stroke={color} strokeOpacity={0.45 * (1 - pulse)} strokeWidth={2} />
      ) : null}
      <circle cx={x} cy={y} r={r} fill={fill} stroke={color} strokeWidth={sw} />
      {label ? (
        <text x={x} y={y + r * 0.36} textAnchor="middle" fill={color} fontFamily={F.label} fontSize={labelSize || Math.max(18, r * 0.9)}>
          {label}
        </text>
      ) : null}
      {sub ? (
        <text x={x} y={y + r + 32} textAnchor="middle" fill={subColor} fontFamily={F.sans} fontSize={subSize}>
          {sub}
        </text>
      ) : null}
    </g>
  );
};

// —— 有向边：p 生长进度；flow>0 时有沿方向流动的脉冲；curve 为弯曲量（像素） ——
export const Ar = ({x1, y1, x2, y2, color = C.cyan, p = 1, o = 1, w = 2.6, flow = 0, t = 0, label, labelDy = -14, dash, head = 16, curve = 0, labelSize = 24}) => {
  if (p <= 0.002 || o <= 0.002) return null;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const nx = -(y2 - y1) / len;
  const ny = (x2 - x1) / len;
  const cx = mx + nx * curve;
  const cy = my + ny * curve;
  const pt = (u) => {
    const m = 1 - u;
    return [m * m * x1 + 2 * m * u * cx + u * u * x2, m * m * y1 + 2 * m * u * cy + u * u * y2];
  };
  const [ex, ey] = pt(clamp(p));
  const [px, py] = pt(Math.max(0, clamp(p) - 0.04));
  const ux = ex - px;
  const uy = ey - py;
  const ul = Math.hypot(ux, uy) || 1;
  const dx = ux / ul;
  const dy = uy / ul;
  const d = `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`;
  const u = (t * 0.6) % 1;
  const [fx, fy] = pt(u * clamp(p));
  const [lx, ly] = pt(0.5);
  return (
    <g opacity={o}>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={w * 4.5}
        strokeOpacity={0.07}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={`${clamp(p)} 1`}
      />
      {dash ? (
        <path d={d} fill="none" stroke={color} strokeWidth={w} strokeOpacity={0.75} strokeDasharray={dash} opacity={clamp(p)} />
      ) : (
        <path
          d={d}
          fill="none"
          stroke={color}
          strokeWidth={w}
          strokeOpacity={0.9}
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={`${clamp(p)} 1`}
        />
      )}
      <polygon
        points={`${ex},${ey} ${ex - dx * head - dy * head * 0.48},${ey - dy * head + dx * head * 0.48} ${ex - dx * head + dy * head * 0.48},${ey - dy * head - dx * head * 0.48}`}
        fill={color}
      />
      {flow > 0 ? <circle cx={fx} cy={fy} r={5} fill={C.ink} opacity={Math.sin(Math.PI * u) * flow} /> : null}
      {label ? (
        <text x={lx + nx * 6} y={ly + ny * 6 + labelDy} textAnchor="middle" fill={color} fontFamily={F.sans} fontSize={labelSize}>
          {label}
        </text>
      ) : null}
    </g>
  );
};

// —— 字幕区 ——
export const Scrim = () => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      height: 460,
      background: 'linear-gradient(to top, rgba(5,7,15,0.96) 0%, rgba(5,7,15,0.72) 46%, rgba(5,7,15,0) 100%)',
    }}
  />
);

export const Cap = ({b, f, d, accent}) => {
  const out = 1 - prog(f, d - 14, 14, EASE.soft);
  const p1 = prog(f, 6, 22);
  const p2 = prog(f, 20, 22);
  return (
    <div style={{position: 'absolute', left: 132, bottom: 92, maxWidth: 1600, opacity: out}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
        <div style={{fontFamily: F.label, fontSize: 23, letterSpacing: 6, color: accent, ...rise(p1, 10)}}>{b.kicker}</div>
        {b.tag ? (
          <div style={{opacity: p1}}>
            <Chip k={b.tag} />
          </div>
        ) : null}
      </div>
      <div style={{fontFamily: F.serif, fontSize: 60, color: C.ink, marginTop: 8, lineHeight: 1.16, ...rise(p1, 22)}}>{b.title}</div>
      {b.line ? (
        <div style={{fontFamily: F.sans, fontSize: 28, color: C.dim, marginTop: 10, lineHeight: 1.45, ...rise(p2, 14)}}>
          <Rich s={b.line} />
        </div>
      ) : null}
    </div>
  );
};

// —— 场景容器：入场淡入、缓慢推进、出场淡出 ——
export const Sc = ({b, f, d, accent, children, push = 0.03}) => {
  const out = 1 - prog(f, d - 14, 14, EASE.soft);
  const inn = prog(f, 0, 12, EASE.soft);
  const z = 1 + push * (f / Math.max(1, d));
  return (
    <AbsoluteFill style={{opacity: out * inn}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: '50% 40%'}}>{children}</div>
      <Scrim />
      <Cap b={b} f={f} d={d} accent={accent} />
    </AbsoluteFill>
  );
};

export {Label, rnd, prog, rise, T};
