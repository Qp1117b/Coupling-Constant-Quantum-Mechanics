// 《图景》v3 共享部件：公式（KaTeX）、节点/边、字幕与场景容器。
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, F, T, W, H, STATUS, EASE} from '../theme';
import {prog, rise} from '../lib/anim';
import {Tex} from '../lib/tex';

export const TAU = Math.PI * 2;
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const sm = (t) => {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
};
export const seg = (f, d, a, b) => clamp((f - d * a) / Math.max(1, d * (b - a)));
export const segE = (f, d, a, b) => sm(seg(f, d, a, b));

export const VSTATUS = {
  ...STATUS,
  图景: {c: C.gold, bg: 'rgba(232,184,109,0.14)'},
  目标: {c: C.cyan, bg: 'rgba(95,208,224,0.14)'},
  '公设 + 构造': {c: C.gold, bg: 'rgba(232,184,109,0.14)'},
  '框架 + 构造': {c: C.gold, bg: 'rgba(232,184,109,0.14)'},
  '构造／待推': {c: C.violet, bg: 'rgba(156,140,240,0.14)'},
  '构造／外部假设': {c: C.gray, bg: 'rgba(140,152,173,0.14)'},
  恒等: {c: C.green, bg: 'rgba(123,216,143,0.13)'},
};

export const VChip = ({k, size = 22}) => {
  const s = VSTATUS[k] || {c: C.dim, bg: 'rgba(163,175,196,0.12)'};
  return (
    <span
      style={{
        fontFamily: F.sans,
        fontSize: size,
        color: s.c,
        background: s.bg,
        border: `1px solid ${s.c}55`,
        borderRadius: 4,
        padding: '3px 12px',
        letterSpacing: 1,
        whiteSpace: 'nowrap',
      }}
    >
      {k}
    </span>
  );
};

export const Svg = ({children}) => (
  <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
    {children}
  </svg>
);

export const Caption = ({b, f, d, accent}) => {
  const out = 1 - prog(f, d - 16, 16, EASE.soft);
  const p1 = prog(f, 8, 24);
  const p2 = prog(f, 22, 24);
  return (
    <div style={{position: 'absolute', left: 132, bottom: 96, maxWidth: 1380, opacity: out}}>
      {b.kicker ? (
        <div style={{fontFamily: F.label, fontSize: 24, letterSpacing: 7, color: accent, ...rise(p1, 10)}}>
          {b.kicker}
        </div>
      ) : null}
      <div style={{fontFamily: F.serif, fontSize: 74, color: C.ink, marginTop: 10, lineHeight: 1.14, ...rise(p1, 24)}}>
        {b.title}
      </div>
      {b.line ? (
        <div style={{fontFamily: F.sans, fontSize: 30, color: C.dim, marginTop: 14, lineHeight: 1.5, ...rise(p2, 16)}}>
          {b.line}
        </div>
      ) : null}
      {b.tag ? (
        <div style={{marginTop: 14, ...rise(p2, 10)}}>
          <VChip k={b.tag} />
        </div>
      ) : null}
    </div>
  );
};

export const Scrim = () => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      height: 520,
      background: 'linear-gradient(to top, rgba(6,9,18,0.94) 0%, rgba(6,9,18,0.62) 46%, rgba(6,9,18,0) 100%)',
    }}
  />
);

export const Scene = ({b, f, d, accent, children}) => {
  const out = 1 - prog(f, d - 18, 18, EASE.soft);
  const inn = prog(f, 0, 18, EASE.soft);
  const push = 1 + 0.03 * (f / Math.max(1, d));
  return (
    <AbsoluteFill style={{opacity: out * inn}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${push})`, transformOrigin: '50% 45%'}}>
        {children}
      </div>
      <Scrim />
      <Caption b={b} f={f} d={d} accent={accent} />
    </AbsoluteFill>
  );
};

// —— 公式（KaTeX）：绝对定位 HTML 层，p 为揭示进度 ——
export const Formula = ({s, x, y, size = 34, color = C.ink, p = 1, align = 'left', w, display = true}) => {
  if (p <= 0) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        opacity: Math.min(1, p * 1.2),
        transform: `translateY(${(1 - p) * 12}px)`,
        textAlign: align,
      }}
    >
      <Tex size={size} color={color} display={display}>
        {s}
      </Tex>
    </div>
  );
};

// —— 分步揭示：给一组条目分配相位窗口 ——
export const steps = (f, d, n, a = 0.05, b = 0.9) =>
  Array.from({length: n}, (_, i) => segE(f, d, a + ((b - a) * i) / n, a + ((b - a) * (i + 1)) / n));

// —— 节点：圆 + 标签 ——
export const Node = ({x, y, r = 22, color = C.ink, fill = C.bg0, label, sub, pulse = 0, o = 1, sw = 2.4}) => (
  <g opacity={o}>
    {pulse > 0 ? <circle cx={x} cy={y} r={r + 8 + 10 * pulse} fill="none" stroke={color} strokeOpacity={0.35 * pulse} strokeWidth={2} /> : null}
    <circle cx={x} cy={y} r={r} fill={fill} stroke={color} strokeWidth={sw} />
    {label ? (
      <text x={x} y={y + r * 0.36} textAnchor="middle" fill={color} fontFamily={F.label} fontSize={Math.max(18, r * 0.95)}>
        {label}
      </text>
    ) : null}
    {sub ? (
      <text x={x} y={y + r + 30} textAnchor="middle" fill={C.dim} fontFamily={F.sans} fontSize={24}>
        {sub}
      </text>
    ) : null}
  </g>
);

// —— 带箭头的边：p 生长进度；flow>0 时有沿方向流动的脉冲 ——
export const Edge = ({x1, y1, x2, y2, color = C.cyan, p = 1, flow = 0, t = 0, width = 2.6, label, labelDy = -14, dash}) => {
  if (p <= 0) return null;
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const ex = lerp(x1, x2, p);
  const ey = lerp(y1, y2, p);
  const ax = ex - ux * 16;
  const ay = ey - uy * 16;
  const u = (t * 0.55) % 1;
  return (
    <g>
      <line x1={x1} y1={y1} x2={ax} y2={ay} stroke={color} strokeWidth={width} strokeDasharray={dash} />
      <polygon
        points={`${ex},${ey} ${ex - ux * 18 - uy * 8},${ey - uy * 18 + ux * 8} ${ex - ux * 18 + uy * 8},${ey - uy * 18 - ux * 8}`}
        fill={color}
      />
      {flow > 0 ? (
        <circle cx={lerp(x1, ex, u)} cy={lerp(y1, ey, u)} r={5} fill={C.ink} opacity={Math.sin(Math.PI * u) * flow} />
      ) : null}
      {label ? (
        <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 + labelDy} textAnchor="middle" fill={color} fontFamily={F.sans} fontSize={24}>
          {label}
        </text>
      ) : null}
    </g>
  );
};

export const Panel = ({x, y, w, h, stroke = C.line, fill = C.panel, o = 1, rx = 10, sw = 1.4}) => (
  <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={stroke} strokeWidth={sw} opacity={o} />
);

// 文本标签：支持 "F_i"、"E_{i→j}" 式的下标（_x 或 _{...}），其余按原样输出
export const Label = ({x, y, s, color = C.dim, size = 26, o = 1, anchor = 'start', family = F.sans}) => {
  const parts = String(s)
    .split(/(_\{[^}]+\}|_[A-Za-z0-9]+)/g)
    .filter(Boolean)
    .map((p) => (p.startsWith('_') ? {sub: p.startsWith('_{') ? p.slice(2, -1) : p.slice(1)} : {t: p}));
  return (
    <text x={x} y={y} textAnchor={anchor} fill={color} fontFamily={family} fontSize={size} opacity={o}>
      {parts.map((p, i) =>
        p.sub !== undefined ? (
          <tspan key={i} baselineShift="sub" fontSize={Math.round(size * 0.68)}>
            {p.sub}
          </tspan>
        ) : (
          <tspan key={i}>{p.t}</tspan>
        )
      )}
    </text>
  );
};
