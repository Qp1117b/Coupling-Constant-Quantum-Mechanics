import React from 'react';
import {C, F, T, SAFE, EASE, STATUS} from '../theme';
import {prog, rise, pop, wipe, rnd} from '../lib/anim';
import {Tex} from '../lib/tex';
import {Chip, Sym} from './blocks';

const Box = ({children, style}) => (
  <div
    style={{
      position: 'absolute',
      left: SAFE.x,
      top: 150,
      bottom: 140,
      width: SAFE.w,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      ...style,
    }}
  >
    {children}
  </div>
);

const Frame = ({b, f, d, accent, children, height = 560}) => {
  const out = 1 - prog(f, d - 12, 12, EASE.soft);
  const p = prog(f, 8, 24);
  const p2 = prog(f, 28, 24);
  return (
    <Box style={{opacity: out}}>
      {b.title ? (
        <div style={{fontFamily: F.serif, fontSize: T.h2, color: C.ink, ...rise(prog(f, 4, 20), 18)}}>
          {<Sym s={b.title} />}
        </div>
      ) : null}
      <div style={{marginTop: b.title ? 20 : 0, height, opacity: p}}>{children}</div>
      {b.note ? (
        <div
          style={{
            fontFamily: F.sans,
            fontSize: T.small,
            color: C.dim,
            marginTop: 16,
            lineHeight: 1.6,
            maxWidth: 1520,
            ...rise(p2, 14),
          }}
        >
          {<Sym s={b.note} />}
        </div>
      ) : null}
      <div style={{display: 'flex', gap: 12, marginTop: 16, alignItems: 'center', ...rise(p2, 10)}}>
        {(b.tags || []).map((t, i) => (
          <Chip key={i} k={t} size={20} />
        ))}
        {b.src ? <span style={{fontFamily: F.sans, fontSize: T.tiny, color: C.faint}}>{<Sym s={b.src} />}</span> : null}
      </div>
    </Box>
  );
};

const Side = ({items, x = 1010, y = 30, f = 0, w = 620}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w}}>
    {items.map((it, i) => (
      <div key={i} style={{marginBottom: 24, ...rise(prog(f, 24 + i * 10, 22), 16)}}>
        <div style={{fontFamily: F.label, fontSize: T.tiny, color: it.color || C.gold, letterSpacing: 3}}>
          {<Sym s={it.k} />}
        </div>
        <div style={{fontFamily: F.serif, fontSize: T.body, color: C.ink, marginTop: 6, lineHeight: 1.45}}>
          {<Sym s={it.v} />}
        </div>
        {it.p ? (
          <div style={{fontFamily: F.sans, fontSize: 21, color: C.dim, marginTop: 6, lineHeight: 1.5}}>
            {<Sym s={it.p} />}
          </div>
        ) : null}
      </div>
    ))}
  </div>
);

// —— 十八阶阶梯 ——
export const LadderBeat = ({b, f, d, accent}) => {
  const items = b.items;
  const cols = b.cols || 6;
  const cw = (SAFE.w - (cols - 1) * 18) / cols;
  const ch = b.cellH || 176;
  return (
    <Frame b={b} f={f} d={d} accent={accent} height={Math.ceil(items.length / cols) * (ch + 18)}>
      <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, ${cw}px)`, gap: 18}}>
        {items.map((it, i) => {
          const on = i === b.at;
          const p = prog(f, 8 + i * 4, 20);
          const col = on ? accent : it.color || C.faint;
          return (
            <div
              key={i}
              style={{
                height: ch,
                border: `1px solid ${on ? accent : C.line}`,
                background: on ? `${accent}1c` : C.panel,
                borderRadius: 8,
                padding: '16px 18px',
                boxShadow: on ? `0 0 28px ${accent}44` : 'none',
                ...pop(p, 0.94),
              }}
            >
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <span style={{fontFamily: F.label, fontSize: 26, color: col, letterSpacing: 1}}>{<Sym s={it.n} />}</span>
                {it.tag ? (
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 2,
                      background: (STATUS[it.tag] || {c: C.faint}).c,
                    }}
                  />
                ) : null}
              </div>
              <div
                style={{
                  fontFamily: F.serif,
                  fontSize: 30,
                  color: on ? C.ink : C.dim,
                  marginTop: 12,
                  lineHeight: 1.3,
                }}
              >
                {<Sym s={it.h} />}
              </div>
              {it.s ? (
                <div style={{fontFamily: F.sans, fontSize: 19, color: C.faint, marginTop: 8, lineHeight: 1.35}}>
                  {<Sym s={it.s} />}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </Frame>
  );
};

// —— A4 正四单纯形：4 维旋转 → 3 维 → 透视 ——
const V4 = [
  [0.8, -0.2, -0.2, -0.2],
  [-0.2, 0.8, -0.2, -0.2],
  [-0.2, -0.2, 0.8, -0.2],
  [-0.2, -0.2, -0.2, 0.8],
  [-0.2, -0.2, -0.2, -0.2],
];
const rot4 = (v, a, c) => {
  const [x, y, z, w] = v;
  const ca = Math.cos(a);
  const sa = Math.sin(a);
  const cc = Math.cos(c);
  const sc = Math.sin(c);
  return [x * ca - y * sa, x * sa + y * ca, z * cc - w * sc, z * sc + w * cc];
};
const rot3 = ([x, y, z], th, ph) => {
  const ct = Math.cos(th);
  const st = Math.sin(th);
  const x1 = x * ct + z * st;
  const z1 = -x * st + z * ct;
  const cp = Math.cos(ph);
  const sp = Math.sin(ph);
  return [x1, y * cp - z1 * sp, y * sp + z1 * cp];
};
export const SimplexBeat = ({b, f, d, accent}) => {
  const a = f * 0.008 + 0.5;
  const c = f * 0.005 + 0.3;
  const th = f * 0.011 + 0.4;
  const ph = 0.42;
  const cx = 540;
  const cy = 300;
  const R = 560;
  const pts = V4.map((v) => {
    const [x, y, z] = rot4(v, a, c);
    const [X, Y, Z] = rot3([x, y, z], th, ph);
    const k = 1 / (2.1 - Z * 0.6);
    return {X: cx + X * k * R, Y: cy - Y * k * R, k, Z};
  });
  const edges = [];
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) edges.push([i, j]);
  const tris = [];
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) for (let k = j + 1; k < 5; k++) tris.push([i, j, k]);
  const reveal = prog(f, 8, 34);
  return (
    <Frame b={b} f={f} d={d} accent={accent} height={570}>
      <svg width={SAFE.w} height={570}>
        <defs>
          <radialGradient id="sg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={accent} stopOpacity={0.18} />
            <stop offset="100%" stopColor={accent} stopOpacity={0} />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r={330} fill="url(#sg)" />
        {tris.map(([i, j, k], n) => (
          <polygon
            key={`t${n}`}
            points={`${pts[i].X},${pts[i].Y} ${pts[j].X},${pts[j].Y} ${pts[k].X},${pts[k].Y}`}
            fill={accent}
            opacity={0.035 * reveal}
          />
        ))}
        {edges.map(([i, j], n) => {
          const A = pts[i];
          const B = pts[j];
          const depth = (A.k + B.k) / 2;
          return (
            <line
              key={n}
              x1={A.X}
              y1={A.Y}
              x2={B.X}
              y2={B.Y}
              stroke={C.cyan}
              strokeWidth={1.4 + depth * 1.6}
              opacity={reveal * (0.22 + depth * 0.55)}
            />
          );
        })}
        {pts.map((p, i) => (
          <g key={i} opacity={prog(f, 6 + i * 5, 18)}>
            <circle cx={p.X} cy={p.Y} r={6 + p.k * 7} fill={accent} />
            <circle cx={p.X} cy={p.Y} r={15 + p.k * 10} fill="none" stroke={accent} strokeOpacity={0.32} />
            <text x={p.X + 24} y={p.Y - 20} fill={C.ink} fontFamily={F.label} fontSize={24} opacity={0.9}>
              {b.labels ? b.labels[i] : `v${i + 1}`}
            </text>
          </g>
        ))}
      </svg>
      {b.side ? <Side items={b.side} f={f} x={1030} y={40} /> : null}
    </Frame>
  );
};

// —— 节点弦 ——
export const NodeStringBeat = ({b, f, d, accent}) => {
  const t = f / 60;
  const mode = b.mode || 1;
  const freq = b.freq || 0.55;
  const x0 = 170;
  const x1 = 900;
  const y0 = 285;
  const amp = b.amp || 80;
  const N = 160;
  const pts = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const x = x0 + (x1 - x0) * u;
    const env = Math.sin(Math.PI * mode * u);
    const y = y0 + amp * env * Math.cos(2 * Math.PI * freq * t);
    pts.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  const src = prog(f, 8, 22);
  const edges = b.edges || [];
  return (
    <Frame b={b} f={f} d={d} accent={accent} height={570}>
      <svg width={SAFE.w} height={570}>
        <polyline points={pts.join(' ')} fill="none" stroke={accent} strokeWidth={10} opacity={0.1} />
        <polyline points={pts.join(' ')} fill="none" stroke={accent} strokeWidth={3.2} opacity={prog(f, 12, 22)} />
        <g opacity={src}>
          <circle cx={x0} cy={y0} r={38} fill={C.bg0} stroke={accent} strokeWidth={3} />
          <circle cx={x0} cy={y0} r={24} fill={accent} opacity={0.2} />
          <circle cx={x0} cy={y0} r={10} fill={accent} />
          <text x={x0 - 60} y={y0 + 84} fill={C.ink} fontFamily={F.serif} fontSize={28}>
            振动源（端点）
          </text>
        </g>
        <g opacity={prog(f, 18, 22)}>
          <circle cx={x1} cy={y0} r={26} fill={C.bg0} stroke={C.dim} strokeWidth={2} strokeDasharray="5 5" />
          <text x={x1 - 30} y={y0 + 84} fill={C.dim} fontFamily={F.serif} fontSize={28}>
            远端
          </text>
        </g>
        {edges.map((e, i) => {
          const p = prog(f, 32 + i * 10, 22);
          const ex = x0 + e.dx;
          const ey = y0 + e.dy;
          const len = Math.hypot(e.dx, e.dy);
          const ux = e.dx / len;
          const uy = e.dy / len;
          const sx = x0 + ux * 42;
          const sy = y0 + uy * 42;
          const tx = ex - ux * 22;
          const ty = ey - uy * 22;
          return (
            <g key={i} opacity={p}>
              <line
                x1={sx}
                y1={sy}
                x2={sx + (tx - sx) * p}
                y2={sy + (ty - sy) * p}
                stroke={C.cyan}
                strokeWidth={2.6}
              />
              <polygon
                points={`${tx},${ty} ${tx - ux * 18 - uy * 8},${ty - uy * 18 + ux * 8} ${tx - ux * 18 + uy * 8},${ty - uy * 18 - ux * 8}`}
                fill={C.cyan}
              />
              <circle cx={ex} cy={ey} r={14} fill={C.bg0} stroke={C.cyan} strokeWidth={2} />
              <text x={ex + 22} y={ey + 8} fill={C.dim} fontFamily={F.sans} fontSize={23}>
                {e.label}
              </text>
            </g>
          );
        })}
      </svg>
      {b.side ? <Side items={b.side} f={f} x={1040} y={40} /> : null}
    </Frame>
  );
};

// —— 谱：本征值重数 / 临界线零点 ——
export const SpectrumBeat = ({b, f, d, accent}) => {
  const W2 = SAFE.w;
  const H2 = 560;
  if (b.kind === 'zeros') {
    const zs = b.zeros || [];
    const maxG = zs[zs.length - 1] || 1;
    const x0 = 140;
    const x1 = 1010;
    const y = 300;
    const reveal = prog(f, 12, 56);
    const nShow = Math.max(1, Math.round(reveal * zs.length));
    return (
      <Frame b={b} f={f} d={d} accent={accent} height={H2}>
        <svg width={W2} height={H2}>
          <rect x={x0} y={y - 70} width={x1 - x0} height={140} fill={accent} opacity={0.05} />
          <line x1={x0} y1={y} x2={x1} y2={y} stroke={C.faint} strokeWidth={2} strokeDasharray="6 6" />
          <text x={x0} y={y - 90} fill={C.dim} fontFamily={F.label} fontSize={24}>
            Re s = 1/2
          </text>
          {zs.slice(0, nShow).map((g, i) => {
            const x = x0 + (g / maxG) * (x1 - x0);
            const p = prog(f, 12 + i * 3, 16);
            return (
              <g key={i} opacity={p}>
                <line x1={x} y1={y - 26} x2={x} y2={y + 26} stroke={accent} strokeWidth={2} opacity={0.5} />
                <circle cx={x} cy={y} r={8} fill={accent} />
                <circle cx={x} cy={y} r={17} fill="none" stroke={accent} strokeOpacity={0.3} />
                {i < 2 ? (
                  <text
                    x={x - 20}
                    y={i === 0 ? y + 82 : y - 40}
                    fill={C.ink}
                    fontFamily={F.label}
                    fontSize={23}
                  >
                    γ{i + 1}={g.toFixed(4)}
                  </text>
                ) : null}
              </g>
            );
          })}
          <line x1={x0} y1={y + 120} x2={x1} y2={y + 120} stroke={C.line} strokeWidth={1} />
          <text x={x1 - 70} y={y + 156} fill={C.faint} fontFamily={F.label} fontSize={22}>
            Im s
          </text>
        </svg>
        {b.side ? <Side items={b.side} f={f} x={1080} y={40} /> : null}
      </Frame>
    );
  }
  const items = b.items || [];
  const maxV = Math.max(...items.map((i) => i.v));
  const maxM = Math.max(...items.map((i) => i.m));
  const groupW = 330;
  const gap = 90;
  const total = items.length * groupW + (items.length - 1) * gap;
  const startX = 110;
  const baseY = H2 - 90;
  const scaleV = 330 / maxV;
  const unit = Math.min(56, 330 / maxM);
  return (
    <Frame b={b} f={f} d={d} accent={accent} height={H2}>
      <svg width={W2} height={H2}>
        <line x1={60} y1={baseY} x2={startX + total + 40} y2={baseY} stroke={C.line} strokeWidth={1} />
        {items.map((it, i) => {
          const x = startX + i * (groupW + gap);
          const p = prog(f, 12 + i * 14, 24);
          const h = it.v * scaleV * p;
          const col = it.color || accent;
          return (
            <g key={i}>
              <rect x={x} y={baseY - h} width={150} height={h} fill={col} opacity={0.2} rx={5} />
              <rect x={x} y={baseY - h} width={150} height={4} fill={col} rx={2} />
              {Array.from({length: it.m}).map((_, j) => (
                <rect
                  key={j}
                  x={x + 190}
                  y={baseY - (j + 1) * unit * p}
                  width={64}
                  height={unit * 0.7}
                  fill={col}
                  rx={4}
                  opacity={0.9}
                />
              ))}
              <text x={x + 40} y={baseY + 46} fill={C.ink} fontFamily={F.label} fontSize={34}>
                {it.v}
              </text>
              <text x={x + 190} y={baseY + 46} fill={C.dim} fontFamily={F.label} fontSize={26}>
                ×{it.m}
              </text>
            </g>
          );
        })}
      </svg>
      {b.side ? <Side items={b.side} f={f} x={1120} y={40} w={520} /> : null}
    </Frame>
  );
};

// —— 五步链相变曲线 ——
export const PhaseBeat = ({b, f, d, accent}) => {
  const W2 = SAFE.w;
  const H2 = 560;
  const ctrl = [
    {x: 0.07, y: 0.78, h: '差异化', n: '①', up: true},
    {x: 0.29, y: 0.50, h: '扩大化', n: '②', up: true},
    {x: 0.50, y: 0.40, h: '平均化', n: '③', up: true},
    {x: 0.72, y: 0.60, h: '危机化', n: '④', up: false},
    {x: 0.93, y: 0.16, h: '相变', n: '⑤', up: true},
  ];
  const px = (u) => 90 + u * (W2 - 180);
  const py = (v) => 70 + v * (H2 - 190);
  const sm = (t) => t * t * (3 - 2 * t);
  const pts = [];
  const N = 260;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    let k = 0;
    while (k < ctrl.length - 2 && u > ctrl[k + 1].x) k++;
    const A = ctrl[k];
    const B = ctrl[k + 1];
    const t = sm(Math.max(0, Math.min(1, (u - A.x) / (B.x - A.x))));
    pts.push([px(u), py(A.y + (B.y - A.y) * t)]);
  }
  const reveal = prog(f, 12, 64);
  const cut = Math.round(reveal * N);
  const shown = pts.slice(0, Math.max(2, cut));
  const dot = shown[shown.length - 1];
  return (
    <Frame b={b} f={f} d={d} accent={accent} height={H2}>
      <svg width={W2} height={H2}>
        <polyline
          points={shown.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}
          fill="none"
          stroke={accent}
          strokeWidth={13}
          opacity={0.12}
        />
        <polyline
          points={shown.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}
          fill="none"
          stroke={accent}
          strokeWidth={3.5}
        />
        {ctrl.map((c, i) => {
          const on = reveal >= c.x - 0.02;
          const ty = c.up ? py(c.y) - 40 : py(c.y) + 62;
          return (
            <g key={i} opacity={on ? 1 : 0.16}>
              <circle cx={px(c.x)} cy={py(c.y)} r={9} fill={i === 3 ? C.verm : accent} />
              <text x={px(c.x) - 46} y={ty} fill={C.ink} fontFamily={F.serif} fontSize={32}>
                {c.n} {c.h}
              </text>
            </g>
          );
        })}
        <circle cx={dot[0]} cy={dot[1]} r={12} fill={C.ink} />
        <circle cx={dot[0]} cy={dot[1]} r={24} fill="none" stroke={C.ink} strokeOpacity={0.35} />
        {b.judge ? (
          <text
            x={px(0.30)}
            y={py(0.90)}
            fill={C.verm}
            fontFamily={F.sans}
            fontSize={26}
            opacity={prog(f, 56, 24)}
          >
            {b.judge}
          </text>
        ) : null}
      </svg>
    </Frame>
  );
};

// —— 记忆核 K(t) ——
const ZEROS = [
  14.134725, 21.022040, 25.010858, 30.424876, 32.935062, 37.586178, 40.918719, 43.327073,
  48.005151, 49.773832, 52.970321, 56.446248, 59.347044, 60.831779, 65.112544, 67.079811,
  69.546402, 72.067158, 75.704691, 77.144840,
];
export const KernelBeat = ({b, f, d, accent}) => {
  const W2 = SAFE.w;
  const H2 = 560;
  const x0 = 120;
  const x1 = W2 - 120;
  const y0 = H2 / 2 + 10;
  const tMax = b.tMax || 5;
  const N = 360;
  const raw = [];
  const ou = [];
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * tMax;
    let s = 0;
    for (const g of ZEROS) s += (Math.exp(-t / 2) * Math.cos(g * t)) / Math.sqrt(0.25 + g * g);
    raw.push(s);
    ou.push(Math.exp(-t / (b.tau || 1.1)));
  }
  const maxS = Math.max(...raw.map(Math.abs));
  const pr = raw.map((s) => y0 - (s / maxS) * 150);
  const ouY = ou.map((v) => y0 - v * 190);
  const xs = Array.from({length: N + 1}, (_, i) => x0 + (x1 - x0) * (i / N));
  const reveal = prog(f, 12, 76);
  const cut = Math.max(2, Math.round(reveal * N));
  return (
    <Frame b={b} f={f} d={d} accent={accent} height={H2}>
      <svg width={W2} height={H2}>
        <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={C.line} strokeWidth={1} />
        <polyline
          points={xs
            .slice(0, cut)
            .map((x, i) => `${x.toFixed(1)},${ouY[i].toFixed(1)}`)
            .join(' ')}
          fill="none"
          stroke={C.cyan}
          strokeWidth={3}
        />
        <polyline
          points={xs
            .slice(0, cut)
            .map((x, i) => `${x.toFixed(1)},${pr[i].toFixed(1)}`)
            .join(' ')}
          fill="none"
          stroke={accent}
          strokeWidth={2.6}
        />
        <text x={x0} y={y0 - 210} fill={C.cyan} fontFamily={F.sans} fontSize={26}>
          {b.labelA || '正常态：阻尼型'}
        </text>
        <text x={x0 + 320} y={y0 + 210} fill={accent} fontFamily={F.sans} fontSize={26}>
          {b.labelB || '超导态：质数形式（零点谱叠加示意）'}
        </text>
        <text x={x1 - 40} y={y0 + 44} fill={C.faint} fontFamily={F.label} fontSize={24}>
          t
        </text>
      </svg>
    </Frame>
  );
};

// —— 规范群分支 ——
export const GaugeBeat = ({b, f, d, accent}) => {
  const boxes = b.items || [];
  const top = b.top || {h: 'SU(5)', p: ''};
  const w = 360;
  const gap = 70;
  const total = boxes.length * w + (boxes.length - 1) * gap;
  const x0 = (SAFE.w - total) / 2;
  return (
    <Frame b={b} f={f} d={d} accent={accent} height={570}>
      <svg width={SAFE.w} height={570}>
        <g opacity={prog(f, 8, 22)}>
          <rect
            x={SAFE.w / 2 - 250}
            y={10}
            width={500}
            height={120}
            rx={8}
            fill={C.panel}
            stroke={accent}
            strokeWidth={2}
          />
          <text x={SAFE.w / 2} y={66} textAnchor="middle" fill={C.ink} fontFamily={F.serif} fontSize={48}>
            {top.h}
          </text>
          <text x={SAFE.w / 2} y={108} textAnchor="middle" fill={C.dim} fontFamily={F.sans} fontSize={23}>
            {top.p}
          </text>
        </g>
        {boxes.map((it, i) => {
          const p = prog(f, 28 + i * 16, 24);
          const x = x0 + i * (w + gap);
          const col = it.color || accent;
          return (
            <g key={i} opacity={p}>
              <path
                d={`M ${SAFE.w / 2} 130 C ${SAFE.w / 2} 220, ${x + w / 2} 200, ${x + w / 2} 270`}
                fill="none"
                stroke={col}
                strokeWidth={2}
                opacity={0.7}
              />
              <rect x={x} y={270} width={w} height={160} rx={8} fill={C.panel} stroke={col} strokeWidth={2} />
              <text x={x + w / 2} y={336} textAnchor="middle" fill={C.ink} fontFamily={F.serif} fontSize={44}>
                {it.h}
              </text>
              <text x={x + w / 2} y={382} textAnchor="middle" fill={C.dim} fontFamily={F.sans} fontSize={23}>
                {<Sym s={it.p} />}
              </text>
              <text x={x + w / 2} y={478} textAnchor="middle" fill={col} fontFamily={F.label} fontSize={26}>
                {it.n}
              </text>
              {it.tag ? (
                <text x={x + w / 2} y={520} textAnchor="middle" fill={C.faint} fontFamily={F.sans} fontSize={21}>
                  {it.tag}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
    </Frame>
  );
};

// —— 账本：特征常数链 ——
export const LedgerBeat = ({b, f, d, accent}) => {
  const items = b.items || [];
  const n = items.length;
  return (
    <Frame b={b} f={f} d={d} accent={accent} height={420}>
      <div style={{display: 'flex', alignItems: 'stretch', gap: 0, height: '100%'}}>
        {items.map((it, i) => {
          const p = prog(f, 14 + i * 12, 26);
          const col = it.color || accent;
          return (
            <React.Fragment key={i}>
              <div
                style={{
                  flex: 1,
                  background: C.panel,
                  border: `1px solid ${col}55`,
                  borderTop: `3px solid ${col}`,
                  borderRadius: 8,
                  padding: '30px 30px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  ...rise(p, 26),
                }}
              >
                <div style={{fontFamily: F.label, fontSize: 58, color: col, letterSpacing: 2}}>
                  <Sym s={it.k} />
                </div>
                <div style={{fontFamily: F.serif, fontSize: T.h3, color: C.ink, marginTop: 18}}>
                  <Sym s={it.h} />
                </div>
                <div
                  style={{
                    fontFamily: F.sans,
                    fontSize: T.small,
                    color: C.dim,
                    marginTop: 18,
                    lineHeight: 1.5,
                  }}
                >
                  <Sym s={it.v} />
                </div>
              </div>
              {i < n - 1 ? (
                <div
                  style={{
                    width: 120,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: prog(f, 20 + i * 12, 20),
                  }}
                >
                  <svg width={96} height={16}>
                    <line x1={0} y1={8} x2={72} y2={8} stroke={accent} strokeWidth={2} />
                    <polygon points="72,3 88,8 72,13" fill={accent} />
                  </svg>
                </div>
              ) : null}
            </React.Fragment>
          );
        })}
      </div>
    </Frame>
  );
};

// —— 因果集：Alexandroff 区间 ——
export const CausalSetBeat = ({b, f, d, accent}) => {
  const W2 = SAFE.w;
  const H2 = 560;
  const pts = Array.from({length: 54}, (_, i) => ({
    x: 110 + rnd(`cx${i}`) * 780,
    y: 40 + rnd(`cy${i}`) * 460,
    r: 4 + rnd(`cr${i}`) * 4,
  }));
  const apex = {x: 500, y: 250};
  const reveal = prog(f, 10, 56);
  return (
    <Frame b={b} f={f} d={d} accent={accent} height={H2}>
      <svg width={W2} height={H2}>
        <line
          x1={apex.x}
          y1={apex.y}
          x2={apex.x - 380}
          y2={apex.y + 300}
          stroke={C.faint}
          strokeWidth={1.6}
          strokeDasharray="6 6"
        />
        <line
          x1={apex.x}
          y1={apex.y}
          x2={apex.x + 380}
          y2={apex.y + 300}
          stroke={C.faint}
          strokeWidth={1.6}
          strokeDasharray="6 6"
        />
        {pts.map((p, i) => {
          const inside = p.y > apex.y && Math.abs(p.x - apex.x) <= (p.y - apex.y) * 1.27;
          const o = prog(f, 10 + i * 1.1, 16) * (inside ? 1 : 0.32);
          return (
            <g key={i} opacity={o}>
              {inside ? (
                <line x1={apex.x} y1={apex.y} x2={p.x} y2={p.y} stroke={accent} strokeWidth={1} opacity={0.32} />
              ) : null}
              <circle cx={p.x} cy={p.y} r={p.r} fill={inside ? accent : C.dim} />
            </g>
          );
        })}
        <circle cx={apex.x} cy={apex.y} r={10 * reveal + 5} fill={C.ink} />
        <text x={apex.x + 24} y={apex.y - 18} fill={C.ink} fontFamily={F.serif} fontSize={30}>
          {b.apex || '事件 p'}
        </text>
      </svg>
      {b.side ? <Side items={b.side} f={f} x={1040} y={40} /> : null}
    </Frame>
  );
};
