// 《图景》全幅动画场景 v2：动画为主、文字极简；每镜内部分相位（分步揭示），画面持续运动。
// 结构：钩子（弦）→ 节点弦机制 → 从弦回溯发生学 → 目标。字幕固定左下，图景角标由 VisionChrome 常驻。
import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {C, F, T, W, H, PART, STATUS, EASE} from '../theme';
import {prog, rise, rnd} from '../lib/anim';
import {Sym} from './blocks';

const TAU = Math.PI * 2;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = (t) => {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
};
// 相位进度：镜头时长的 a..b 区间（比例），返回 0..1
const seg = (f, d, a, b) => clamp((f - d * a) / Math.max(1, d * (b - a)));
const segE = (f, d, a, b) => sm(seg(f, d, a, b));

const VSTATUS = {
  ...STATUS,
  图景: {c: C.gold, bg: 'rgba(232,184,109,0.14)'},
  目标: {c: C.cyan, bg: 'rgba(95,208,224,0.14)'},
  '公设 + 构造': {c: C.gold, bg: 'rgba(232,184,109,0.14)'},
  '框架 + 构造': {c: C.gold, bg: 'rgba(232,184,109,0.14)'},
  '构造／待推': {c: C.violet, bg: 'rgba(156,140,240,0.14)'},
};

const VChip = ({k, size = 22}) => {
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

const Caption = ({b, f, d, accent}) => {
  const out = 1 - prog(f, d - 16, 16, EASE.soft);
  const p1 = prog(f, 8, 24);
  const p2 = prog(f, 22, 24);
  return (
    <div style={{position: 'absolute', left: 132, bottom: 96, maxWidth: 1320, opacity: out}}>
      {b.kicker ? (
        <div style={{fontFamily: F.label, fontSize: 24, letterSpacing: 7, color: accent, ...rise(p1, 10)}}>
          {b.kicker}
        </div>
      ) : null}
      <div
        style={{
          fontFamily: F.serif,
          fontSize: 80,
          color: C.ink,
          marginTop: 12,
          lineHeight: 1.14,
          ...rise(p1, 24),
        }}
      >
        <Sym s={b.title} />
      </div>
      {b.line ? (
        <div
          style={{fontFamily: F.sans, fontSize: 31, color: C.dim, marginTop: 16, lineHeight: 1.5, ...rise(p2, 16)}}
        >
          <Sym s={b.line} />
        </div>
      ) : null}
      {b.tag ? (
        <div style={{marginTop: 16, ...rise(p2, 10)}}>
          <VChip k={b.tag} />
        </div>
      ) : null}
    </div>
  );
};

const Scrim = () => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      height: 560,
      background: 'linear-gradient(to top, rgba(6,9,18,0.92) 0%, rgba(6,9,18,0.62) 46%, rgba(6,9,18,0) 100%)',
    }}
  />
);

const Scene = ({b, f, d, accent, children}) => {
  const out = 1 - prog(f, d - 18, 18, EASE.soft);
  const inn = prog(f, 0, 18, EASE.soft);
  const push = 1 + 0.04 * (f / Math.max(1, d));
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

const Svg = ({children}) => (
  <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
    {children}
  </svg>
);

// —— 幕间卡 ——
const ActScene = ({b, f, d, accent}) => {
  const p = prog(f, 2, 20);
  const p2 = prog(f, 10, 20);
  const out = 1 - prog(f, d - 10, 10, EASE.soft);
  return (
    <AbsoluteFill style={{opacity: out, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{textAlign: 'center'}}>
        <div style={{fontFamily: F.serif, fontSize: 168, color: C.ink, letterSpacing: 12, ...rise(p, 30)}}>
          {b.big}
        </div>
        <div
          style={{
            width: 620 * p2,
            height: 2,
            margin: '26px auto 0',
            background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
          }}
        />
        <div style={{fontFamily: F.sans, fontSize: 34, color: C.dim, marginTop: 24, letterSpacing: 4, ...rise(p2, 14)}}>
          {b.sub}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// —— 弦（公共部件）——
const StringLine = ({x0, x1, y0, amp, freq, t, mode = 1, color, width = 3.4, opacity = 1, glow = true}) => {
  const pts = [];
  for (let i = 0; i <= 180; i++) {
    const u = i / 180;
    pts.push([x0 + (x1 - x0) * u, y0 + amp * Math.sin(Math.PI * mode * u) * Math.cos(TAU * freq * t)]);
  }
  const s = pts.map((p) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`).join(' ');
  return (
    <g opacity={opacity}>
      {glow ? <polyline points={s} fill="none" stroke={color} strokeWidth={width * 3.6} opacity={0.1} /> : null}
      <polyline points={s} fill="none" stroke={color} strokeWidth={width} />
    </g>
  );
};

const SourceEnd = ({x, y, accent, r = 46, pulse = 0}) => (
  <g>
    <circle cx={x} cy={y} r={r + 26 + 8 * pulse} fill="none" stroke={accent} strokeOpacity={0.22} strokeWidth={2} />
    <circle cx={x} cy={y} r={r} fill={C.bg0} stroke={accent} strokeWidth={3.2} />
    <circle cx={x} cy={y} r={r * 0.62} fill={accent} opacity={0.2} />
    <circle cx={x} cy={y} r={r * 0.26} fill={accent} />
  </g>
);

// —— 钩子 1：一根弦 ——
const HookStringScene = ({b, f, d, accent}) => {
  const t = f / 60;
  const draw = segE(f, d, 0.02, 0.16);
  const u = seg(f, d, 0.16, 0.36);
  const amp = 124 * (1 - Math.exp(-4.2 * u) * Math.cos(9 * u)) * (u > 0 ? 1 : 0);
  const x0 = 430;
  const x1 = 1480;
  const y0 = 460;
  const freq = 0.85;
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        {[0, 1, 2].map((k) => {
          const ph = (t * 0.5 + k * 0.33) % 1;
          return (
            <circle
              key={k}
              cx={x0}
              cy={y0}
              r={50 + ph * 320}
              fill="none"
              stroke={accent}
              strokeWidth={1.6}
              opacity={(1 - ph) * 0.3 * draw}
            />
          );
        })}
        <line
          x1={x0}
          y1={y0}
          x2={lerp(x0, x1, draw)}
          y2={y0}
          stroke={accent}
          strokeWidth={2}
          opacity={draw < 1 ? 0.9 : 0}
        />
        {draw >= 1 ? (
          <>
            <StringLine x0={x0} x1={x1} y0={y0} amp={amp} freq={freq} t={t} color={accent} />
            <StringLine
              x0={x0}
              x1={x1}
              y0={y0}
              amp={amp * 0.4}
              freq={freq * 1.5}
              t={t}
              mode={2}
              color={C.cyan}
              width={2}
              opacity={0.4}
              glow={false}
            />
          </>
        ) : null}
        <g opacity={draw}>
          <SourceEnd x={x0} y={y0} accent={accent} pulse={Math.sin(t * 4)} />
          <circle cx={x1} cy={y0} r={24} fill={C.bg0} stroke={C.dim} strokeWidth={2} strokeDasharray="5 5" />
        </g>
      </Svg>
    </Scene>
  );
};

// —— 钩子 2：固有代价 E = hF ——
const HookFreqScene = ({b, f, d, accent}) => {
  const t = f / 60;
  const x0 = 430;
  const x1 = 1480;
  const y0 = 430;
  const k = segE(f, d, 0.1, 0.85);
  const freq = lerp(0.6, 1.5, k);
  const amp = 118;
  const p1 = segE(f, d, 0.05, 0.25);
  const p2 = segE(f, d, 0.3, 0.5);
  const p3 = segE(f, d, 0.5, 0.75);
  const barW = 120 + 520 * k;
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <StringLine x0={x0} x1={x1} y0={y0} amp={amp} freq={freq} t={t} color={accent} />
        <StringLine
          x0={x0}
          x1={x1}
          y0={y0}
          amp={amp * 0.4}
          freq={freq * 1.5}
          t={t}
          mode={2}
          color={C.cyan}
          width={2}
          opacity={0.4}
          glow={false}
        />
        <SourceEnd x={x0} y={y0} accent={accent} pulse={Math.sin(t * 4)} />
        <circle cx={x1} cy={y0} r={24} fill={C.bg0} stroke={C.dim} strokeWidth={2} strokeDasharray="5 5" />
        <g opacity={p1}>
          <line x1={x0} y1={y0 + 60} x2={x0} y2={y0 + 150} stroke={accent} strokeWidth={2} />
          <text x={x0 - 60} y={y0 + 196} fill={C.ink} fontFamily={F.serif} fontSize={34}>
            振动源
          </text>
        </g>
        <g opacity={p2}>
          <text x={x1 - 40} y={y0 - 150} fill={C.cyan} fontFamily={F.label} fontSize={44}>
            F
          </text>
          <text x={x1 + 10} y={y0 - 150} fill={C.dim} fontFamily={F.sans} fontSize={28}>
            固有频率
          </text>
        </g>
        <g opacity={p3}>
          <rect x={x0 + 40} y={y0 + 220} width={barW} height={26} rx={4} fill={C.gold} opacity={0.85} />
          <text x={x0 + 40} y={y0 + 296} fill={C.gold} fontFamily={F.label} fontSize={44}>
            E = hF
          </text>
          <text x={x0 + 240} y={y0 + 296} fill={C.dim} fontFamily={F.sans} fontSize={28}>
            固有代价
          </text>
        </g>
      </Svg>
    </Scene>
  );
};

// —— 节点弦：因果边（向量、多条）——
const NodeStringScene = ({b, f, d, accent}) => {
  const t = f / 60;
  const x0 = 470;
  const x1 = 1430;
  const y0 = 430;
  const edges = [
    {dx: -240, dy: -190, label: '主动边'},
    {dx: 160, dy: -250, label: '主动边'},
    {dx: -270, dy: 170, label: '被动边'},
    {dx: 220, dy: 230, label: '被动边'},
  ];
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        {edges.map((e, i) => {
          const a = 0.18 + i * 0.09;
          const p = segE(f, d, a, a + 0.14);
          const len = Math.hypot(e.dx, e.dy);
          const ux = e.dx / len;
          const uy = e.dy / len;
          const sx = x0 + ux * 54;
          const sy = y0 + uy * 54;
          const ex = x0 + e.dx;
          const ey = y0 + e.dy;
          const tx = ex - ux * 24;
          const ty = ey - uy * 24;
          const pulse = (t * 0.55 + i * 0.25) % 1;
          return (
            <g key={i} opacity={p}>
              <line x1={sx} y1={sy} x2={lerp(sx, tx, p)} y2={lerp(sy, ty, p)} stroke={C.cyan} strokeWidth={2.6} />
              <polygon
                points={`${tx},${ty} ${tx - ux * 20 - uy * 9},${ty - uy * 20 + ux * 9} ${tx - ux * 20 + uy * 9},${ty - uy * 20 - ux * 9}`}
                fill={C.cyan}
              />
              <circle
                cx={lerp(sx, tx, pulse)}
                cy={lerp(sy, ty, pulse)}
                r={5}
                fill={C.ink}
                opacity={Math.sin(Math.PI * pulse) * seg(f, d, 0.55, 0.65)}
              />
              <circle cx={ex} cy={ey} r={18 + 4 * Math.sin(t * 3 + i)} fill={C.bg0} stroke={C.cyan} strokeWidth={2.2} />
              <text x={ex + 28} y={ey + 9} fill={C.dim} fontFamily={F.sans} fontSize={24}>
                {e.label}
              </text>
            </g>
          );
        })}
        <StringLine x0={x0} x1={x1} y0={y0} amp={112} freq={0.7} t={t} color={accent} />
        <StringLine
          x0={x0}
          x1={x1}
          y0={y0}
          amp={46}
          freq={1.05}
          t={t}
          mode={2}
          color={C.cyan}
          width={2}
          opacity={0.4}
          glow={false}
        />
        <SourceEnd x={x0} y={y0} accent={accent} pulse={Math.sin(t * 4)} />
        <circle cx={x1} cy={y0} r={26} fill={C.bg0} stroke={C.dim} strokeWidth={2} strokeDasharray="5 5" />
        <text x={x0 - 78} y={y0 + 104} fill={C.ink} fontFamily={F.serif} fontSize={30}>
          振动源
        </text>
      </Svg>
    </Scene>
  );
};

// —— 原子事件：产出 / 增殖 / 连接 ——
const EventsScene = ({b, f, d, accent}) => {
  const t = f / 60;
  const cx = 600;
  const cy = 430;
  const R = 230;
  const sweep = seg(f, d, 0.12, 0.85);
  const idx = Math.min(2, Math.floor(sweep * 3));
  const lu = sweep * 3 - idx;
  const move = sm(clamp((lu - 0.72) / 0.28));
  const ang = (idx + move) * 120;
  const active = move > 0.5 ? Math.min(2, idx + 1) : idx;
  const names = ['产出', '增殖', '连接'];
  const cols = [C.gold, C.cyan, C.violet];
  const arc = (i) => {
    const a0 = ((i * 120 - 90 + 4) * Math.PI) / 180;
    const a1 = ((i * 120 + 90 - 4) * Math.PI) / 180;
    return `M ${cx + Math.cos(a0) * R} ${cy + Math.sin(a0) * R} A ${R} ${R} 0 0 1 ${cx + Math.cos(a1) * R} ${cy + Math.sin(a1) * R}`;
  };
  const pa = ((ang - 90) * Math.PI) / 180;
  const ringP = segE(f, d, 0.0, 0.12);
  const sumP = segE(f, d, 0.82, 0.95);
  const rows = [
    {y: 240, name: '产出', c: C.gold},
    {y: 430, name: '增殖', c: C.cyan},
    {y: 620, name: '连接', c: C.violet},
  ];
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        {[0, 1, 2].map((i) => (
          <g key={i} opacity={ringP}>
            <path
              d={arc(i)}
              fill="none"
              stroke={cols[i]}
              strokeWidth={i === active ? 26 : 14}
              opacity={i === active ? 0.95 : 0.34}
            />
            <text
              x={cx + Math.cos(((i * 120 - 30) * Math.PI) / 180) * (R + 70)}
              y={cy + Math.sin(((i * 120 - 30) * Math.PI) / 180) * (R + 70) + 10}
              textAnchor="middle"
              fill={i === active ? C.ink : C.dim}
              fontFamily={F.serif}
              fontSize={36}
            >
              {names[i]}
            </text>
          </g>
        ))}
        <circle cx={cx + Math.cos(pa) * R} cy={cy + Math.sin(pa) * R} r={13} fill={C.ink} opacity={ringP} />
        <circle cx={cx} cy={cy} r={26} fill={C.bg0} stroke={accent} strokeWidth={2.4} opacity={ringP} />
        <text x={cx} y={cy + 108} textAnchor="middle" fill={C.dim} fontFamily={F.label} fontSize={30} opacity={sumP}>
          p<tspan fontSize={20} dy={8}>产</tspan>
          <tspan dy={-8}> + p</tspan>
          <tspan fontSize={20} dy={8}>增</tspan>
          <tspan dy={-8}> + p</tspan>
          <tspan fontSize={20} dy={8}>连</tspan>
          <tspan dy={-8}> = 1</tspan>
        </text>
        {rows.map((r, i) => {
          const on = i === active;
          const x = 1180;
          return (
            <g key={i} opacity={on ? 1 : 0.32}>
              <text x={x} y={r.y + 12} fill={r.c} fontFamily={F.serif} fontSize={40}>
                {r.name}
              </text>
              {i === 0 ? (
                <g>
                  <circle cx={x + 300} cy={r.y} r={20} fill={r.c} />
                  {[0, 1].map((k) => {
                    const ph = (t * 0.7 + k * 0.5) % 1;
                    return (
                      <circle
                        key={k}
                        cx={x + 300}
                        cy={r.y}
                        r={24 + ph * 90}
                        fill="none"
                        stroke={r.c}
                        strokeWidth={2}
                        opacity={(1 - ph) * 0.8}
                      />
                    );
                  })}
                </g>
              ) : null}
              {i === 1 ? (
                <g>
                  <circle cx={x + 260} cy={r.y} r={20} fill={r.c} />
                  <line x1={x + 282} y1={r.y} x2={x + 370} y2={r.y} stroke={r.c} strokeWidth={2.4} />
                  <circle cx={x + 392} cy={r.y} r={10 + 10 * ((t * 0.5) % 1)} fill={r.c} opacity={0.9} />
                </g>
              ) : null}
              {i === 2 ? (
                <g>
                  <circle cx={x + 250} cy={r.y} r={18} fill={r.c} />
                  <circle cx={x + 420} cy={r.y} r={18} fill={C.bg0} stroke={r.c} strokeWidth={2.4} />
                  <line x1={x + 270} y1={r.y} x2={x + 400} y2={r.y} stroke={r.c} strokeWidth={2.4} />
                  <circle cx={lerp(x + 270, x + 400, (t * 0.6) % 1)} cy={r.y} r={5} fill={C.ink} />
                </g>
              ) : null}
            </g>
          );
        })}
      </Svg>
    </Scene>
  );
};

// —— 五通道账目 ——
const LedgerScene = ({b, f, d, accent}) => {
  const t = f / 60;
  const lanes = [
    {x: 520, name: '产 P', c: C.gold, dir: -1},
    {x: 760, name: '持 m', c: C.goldSoft, dir: 1},
    {x: 1000, name: '收 I', c: C.blue, dir: -1},
    {x: 1240, name: '支 O', c: C.cyan, dir: 1},
    {x: 1480, name: '余 R', c: C.violet, dir: 0},
  ];
  const top = 200;
  const bot = 670;
  const grow = seg(f, d, 0.4, 0.95);
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        {lanes.map((l, i) => {
          const p = segE(f, d, 0.02 + i * 0.07, 0.14 + i * 0.07);
          const flow = seg(f, d, 0.3, 0.4);
          const parts = Array.from({length: 28}, (_, n) => {
            if (l.dir === 0) {
              const cnt = Math.round(grow * 40);
              if (n >= cnt) return null;
              return {x: l.x + ((n % 2) - 0.5) * 34, y: bot - 16 - Math.floor(n / 2) * 22, o: 0.85};
            }
            const u = (t * 0.34 + n / 28 + i * 0.13) % 1;
            return {
              x: l.x + ((n % 3) - 1) * 18,
              y: l.dir < 0 ? lerp(bot, top, u) : lerp(top, bot, u),
              o: Math.sin(Math.PI * u) * flow,
            };
          });
          return (
            <g key={i} opacity={p}>
              <rect
                x={l.x - 78}
                y={top - 20}
                width={156}
                height={bot - top + 40}
                rx={10}
                fill={C.panel}
                stroke={`${l.c}44`}
                strokeWidth={1.4}
              />
              <text x={l.x} y={top - 40} textAnchor="middle" fill={l.c} fontFamily={F.serif} fontSize={40}>
                {l.name}
              </text>
              {parts.map((q, n) =>
                q ? <circle key={n} cx={q.x} cy={q.y} r={8} fill={l.c} opacity={q.o} /> : null
              )}
            </g>
          );
        })}
      </Svg>
    </Scene>
  );
};

// —— 谱：频率与固有时涨落；长度与时间取倒数 ——
const SpectrumScene = ({b, f, d, accent}) => {
  const t = f / 60;
  const n = 26;
  const bars = Array.from({length: n}, (_, i) => {
    const v = Math.round(6 + 5 * Math.sin(i * 0.7 + t * 0.9) + 3 * Math.sin(i * 1.9 - t * 1.3));
    return Math.max(1, v);
  });
  const maxV = 14;
  const x0 = 250;
  const w = 1240;
  const bw = w / n;
  const pF = segE(f, d, 0.0, 0.22);
  const pT = segE(f, d, 0.25, 0.45);
  const pN = segE(f, d, 0.5, 0.75);
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <text x={150} y={300} fill={C.gold} fontFamily={F.label} fontSize={44} opacity={pF}>
          F
        </text>
        <text x={150} y={640} fill={C.cyan} fontFamily={F.label} fontSize={44} opacity={pT}>
          τ
        </text>
        {bars.map((v, i) => {
          const h = (v / maxV) * 210;
          const h2 = (1 / v) * 210;
          return (
            <g key={i}>
              <rect
                x={x0 + i * bw}
                y={340 - h}
                width={bw * 0.62}
                height={h}
                fill={C.gold}
                opacity={0.85 * pF}
                rx={3}
              />
              <rect
                x={x0 + i * bw}
                y={680 - h2}
                width={bw * 0.62}
                height={h2}
                fill={C.cyan}
                opacity={0.8 * pT}
                rx={3}
              />
            </g>
          );
        })}
        <line x1={x0} y1={340} x2={x0 + w} y2={340} stroke={C.line} strokeWidth={1.5} opacity={pF} />
        <line x1={x0} y1={680} x2={x0 + w} y2={680} stroke={C.line} strokeWidth={1.5} opacity={pT} />
        <g opacity={pN}>
          <text x={1560} y={250} fill={C.ink} fontFamily={F.label} fontSize={34}>
            E ⇄ T
          </text>
          <text x={1560} y={310} fill={C.ink} fontFamily={F.label} fontSize={34}>
            L ⇄ F
          </text>
          <text x={1560} y={370} fill={C.dim} fontFamily={F.sans} fontSize={24}>
            两组不对易
          </text>
        </g>
      </Svg>
    </Scene>
  );
};

// —— 相变弧线 ——
const ArcScene = ({b, f, d, accent}) => {
  const ctrl = [
    {x: 0.07, y: 0.78, h: '差异化', n: '①', up: true},
    {x: 0.29, y: 0.5, h: '扩大化', n: '②', up: true},
    {x: 0.5, y: 0.4, h: '平均化', n: '③', up: true},
    {x: 0.72, y: 0.6, h: '危机化', n: '④', up: false},
    {x: 0.93, y: 0.16, h: '相变', n: '⑤', up: true},
  ];
  const px = (u) => 200 + u * 1520;
  const py = (v) => 170 + v * 500;
  const pts = [];
  const N = 280;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    let k = 0;
    while (k < ctrl.length - 2 && u > ctrl[k + 1].x) k++;
    const A = ctrl[k];
    const B = ctrl[k + 1];
    const tt = sm((u - A.x) / (B.x - A.x));
    pts.push([px(u), py(A.y + (B.y - A.y) * tt)]);
  }
  const reveal = seg(f, d, 0.05, 0.7);
  const cut = Math.max(2, Math.round(reveal * N));
  const shown = pts.slice(0, cut);
  const dot = shown[shown.length - 1];
  const flash = seg(f, d, 0.7, 0.85);
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <polyline
          points={shown.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}
          fill="none"
          stroke={accent}
          strokeWidth={14}
          opacity={0.12}
        />
        <polyline
          points={shown.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}
          fill="none"
          stroke={accent}
          strokeWidth={3.6}
        />
        {ctrl.map((c, i) => {
          const on = reveal >= c.x - 0.02;
          const ty = c.up ? py(c.y) - 44 : py(c.y) + 68;
          return (
            <g key={i} opacity={on ? 1 : 0.16}>
              <circle cx={px(c.x)} cy={py(c.y)} r={9} fill={i === 3 ? C.verm : accent} />
              <text x={px(c.x) - 50} y={ty} fill={C.ink} fontFamily={F.serif} fontSize={34}>
                {c.n} {c.h}
              </text>
            </g>
          );
        })}
        <circle cx={dot[0]} cy={dot[1]} r={13} fill={C.ink} />
        <circle cx={dot[0]} cy={dot[1]} r={27 + 40 * flash} fill="none" stroke={C.ink} strokeOpacity={0.35 * (1 - flash)} />
      </Svg>
    </Scene>
  );
};

// —— 无限本体：无界、无刻度、无数学对象 ——
const fieldLines = (t, k0, k1, alpha) => {
  const out = [];
  for (let k = k0; k < k1; k++) {
    const pts = [];
    for (let i = 0; i <= 90; i++) {
      const x = (i / 90) * W;
      const y =
        540 +
        (k - (k0 + k1) / 2) * 26 +
        60 * Math.sin(x * 0.0032 * (1 + k * 0.11) + t * (0.5 + k * 0.09) + k * 1.7) +
        26 * Math.sin(x * 0.0085 - t * 0.9 + k * 0.6);
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    out.push(
      <polyline
        key={k}
        points={pts.join(' ')}
        fill="none"
        stroke={k % 3 === 0 ? C.gold : C.cyan}
        strokeWidth={1.4}
        opacity={alpha * (0.22 + 0.2 * Math.sin(t * 0.6 + k))}
      />
    );
  }
  return out;
};

const InfiniteScene = ({b, f, d, accent}) => {
  const t = f / 60;
  const emerge = segE(f, d, 0.0, 0.3);
  const pull = segE(f, d, 0.25, 0.95);
  const scale = lerp(1.5, 1.0, pull);
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <defs>
          <radialGradient id="ig" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor={accent} stopOpacity={0.22} />
            <stop offset="100%" stopColor={accent} stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect x={0} y={0} width={W} height={H} fill="url(#ig)" />
        <g transform={`translate(960 480) scale(${scale}) translate(-960 -480)`} opacity={emerge}>
          {fieldLines(t, -14, 14, 1)}
        </g>
      </Svg>
    </Scene>
  );
};

// —— 自我限定：无限 → 有限，抛出剩余 ——
const SelfLimitScene = ({b, f, d, accent}) => {
  const t = f / 60;
  const cx = 960;
  const cy = 430;
  const R = 230;
  const bound = segE(f, d, 0.08, 0.45);
  const calm = segE(f, d, 0.4, 0.7);
  const eject = seg(f, d, 0.55, 1.0);
  const pts = useMemo(
    () =>
      Array.from({length: 72}, (_, i) => ({
        a: rnd(`ea${i}`) * TAU,
        sp: 0.5 + rnd(`es${i}`) * 0.8,
        r0: R + 10 + rnd(`er${i}`) * 40,
        s: 3.4 + rnd(`ez${i}`) * 4.2,
      })),
    []
  );
  const circ = 2 * Math.PI * R;
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <g opacity={0.55}>{fieldLines(t, -12, 12, 1 - 0.45 * calm)}</g>
        <circle
          cx={cx}
          cy={cy}
          r={R}
          fill={C.bg0}
          fillOpacity={0.55 * calm}
          stroke={accent}
          strokeWidth={3}
          strokeDasharray={`${circ * bound} ${circ}`}
          transform={`rotate(-90 ${cx} ${cy})`}
        />
        <circle cx={cx} cy={cy} r={R * 0.5} fill="none" stroke={C.cyan} strokeWidth={1.6} opacity={0.5 * calm} />
        <circle cx={cx} cy={cy} r={10 + 4 * Math.sin(t * 3)} fill={C.ink} opacity={calm} />
        <text x={cx - 46} y={cy + 96} fill={C.ink} fontFamily={F.serif} fontSize={40} opacity={calm}>
          A = A
        </text>
        {pts.map((p, i) => {
          const u = clamp(eject * 1.4 - (i % 8) * 0.05);
          if (u <= 0) return null;
          const r = p.r0 + u * 620 * p.sp;
          return (
            <circle
              key={i}
              cx={cx + Math.cos(p.a) * r}
              cy={cy + Math.sin(p.a) * r}
              r={p.s}
              fill={C.verm}
              opacity={0.95 * (1 - u * 0.55)}
            />
          );
        })}
      </Svg>
    </Scene>
  );
};

// —— 因果序：节点是频率源 ——
const CausalScene = ({b, f, d, accent}) => {
  const t = f / 60;
  const pts = useMemo(() => {
    const arr = Array.from({length: 96}, (_, i) => ({
      x: 220 + rnd(`cx${i}`) * 1480,
      y: 150 + rnd(`cy${i}`) * 640,
      r: 4 + rnd(`cr${i}`) * 4,
      fr: 0.6 + rnd(`cf${i}`) * 1.8,
      ph: rnd(`cp${i}`) * TAU,
    }));
    arr.sort((a, b2) => a.y - b2.y);
    return arr;
  }, []);
  const edges = useMemo(() => {
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const A = pts[i];
        const B = pts[j];
        const dy = B.y - A.y;
        const dx = Math.abs(B.x - A.x);
        if (dy > 24 && dy < 300 && dx < dy * 0.8 && Math.hypot(dx, dy) < 330) out.push([i, j]);
      }
    }
    return out.slice(0, 360);
  }, [pts]);
  const at = (i) => 0.02 + (i / pts.length) * 0.34;
  const apex = pts[0];
  const edgeP = seg(f, d, 0.34, 0.75);
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <line
          x1={apex.x}
          y1={apex.y}
          x2={apex.x - 520}
          y2={apex.y + 780}
          stroke={C.faint}
          strokeWidth={1.5}
          strokeDasharray="7 9"
          opacity={edgeP}
        />
        <line
          x1={apex.x}
          y1={apex.y}
          x2={apex.x + 520}
          y2={apex.y + 780}
          stroke={C.faint}
          strokeWidth={1.5}
          strokeDasharray="7 9"
          opacity={edgeP}
        />
        {edges.map(([i, j], n) => {
          const p = clamp(edgeP * 1.6 - (n / edges.length) * 0.6);
          if (p <= 0) return null;
          return (
            <line
              key={n}
              x1={pts[i].x}
              y1={pts[i].y}
              x2={lerp(pts[i].x, pts[j].x, p)}
              y2={lerp(pts[i].y, pts[j].y, p)}
              stroke={accent}
              strokeWidth={1.1}
              opacity={0.28}
            />
          );
        })}
        {pts.map((p, i) => {
          const a = seg(f, d, at(i), at(i) + 0.06);
          const pulse = 0.5 + 0.5 * Math.sin(t * p.fr * TAU + p.ph);
          return (
            <g key={i} opacity={a}>
              <circle cx={p.x} cy={p.y} r={p.r + 6 + 10 * pulse} fill="none" stroke={accent} strokeOpacity={0.4 * pulse} />
              <circle cx={p.x} cy={p.y} r={p.r} fill={i % 6 === 0 ? C.cyan : C.ink} />
            </g>
          );
        })}
      </Svg>
    </Scene>
  );
};

// —— 原初不对易：L–F、E–T，标度是光速上限 ——
const NonCommuteScene = ({b, f, d, accent}) => {
  const t = f / 60;
  const panel = (ox, oy, la, lb, col, phase, p) => {
    const u = 0.5 + 0.5 * Math.sin(t * 0.8 + phase);
    const x = lerp(0.35, 1.0, u);
    const y = 1 / x;
    const hyp = [];
    for (let i = 0; i <= 80; i++) {
      const xx = 0.35 + (i / 80) * 0.65;
      hyp.push([ox + xx * 380, oy + 300 - (1 / xx - 1) * 210]);
    }
    const px = ox + x * 380;
    const py = oy + 300 - (y - 1) * 210;
    return (
      <g opacity={p}>
        <line x1={ox} y1={oy + 300} x2={ox + 420} y2={oy + 300} stroke={C.line} strokeWidth={1.5} />
        <line x1={ox} y1={oy + 300} x2={ox} y2={oy - 120} stroke={C.line} strokeWidth={1.5} />
        <polyline
          points={hyp.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')}
          fill="none"
          stroke={col}
          strokeWidth={2.4}
          opacity={0.8}
        />
        <line x1={ox} y1={oy + 300} x2={px} y2={oy + 300} stroke={col} strokeWidth={7} opacity={0.85} />
        <line x1={ox} y1={oy + 300} x2={ox} y2={py} stroke={C.cyan} strokeWidth={7} opacity={0.85} />
        <circle cx={px} cy={py} r={11} fill={C.ink} />
        <circle cx={px} cy={py} r={24} fill="none" stroke={col} strokeOpacity={0.35} />
        <text x={ox + 300} y={oy + 344} fill={col} fontFamily={F.label} fontSize={38}>
          {la}
        </text>
        <text x={ox - 56} y={oy + 120} fill={C.cyan} fontFamily={F.label} fontSize={38}>
          {lb}
        </text>
      </g>
    );
  };
  const p1 = segE(f, d, 0.0, 0.22);
  const p2 = segE(f, d, 0.22, 0.45);
  const p3 = segE(f, d, 0.5, 0.75);
  const p4 = segE(f, d, 0.78, 0.95);
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        {panel(300, 250, 'L', 'F', C.gold, 0, p1)}
        {panel(1140, 250, 'E', 'T', C.violet, 1.6, p2)}
        <line x1={960} y1={190} x2={960} y2={620} stroke={C.line} strokeWidth={1} />
        <g opacity={p3}>
          <line x1={200} y1={640} x2={1720} y2={640} stroke={C.cyan} strokeWidth={2} strokeDasharray="10 12" />
          <text x={200} y={626} fill={C.cyan} fontFamily={F.label} fontSize={34}>
            c
          </text>
          <text x={250} y={626} fill={C.dim} fontFamily={F.sans} fontSize={26}>
            上限
          </text>
        </g>
        <text x={1560} y={690} fill={C.faint} fontFamily={F.sans} fontSize={26} opacity={p4}>
          上限，不是等式
        </text>
      </Svg>
    </Scene>
  );
};

// —— 相变 I：平均化下生成 A4 ——
const Phase1Scene = ({b, f, d, accent}) => {
  const t = f / 60;
  const data = useMemo(() => {
    const centers = [
      [0.8, -0.2, -0.2, -0.2],
      [-0.2, 0.8, -0.2, -0.2],
      [-0.2, -0.2, 0.8, -0.2],
      [-0.2, -0.2, -0.2, 0.8],
      [-0.2, -0.2, -0.2, -0.2],
    ];
    const dots = Array.from({length: 200}, (_, i) => ({
      x: 120 + rnd(`qx${i}`) * 1680,
      y: 120 + rnd(`qy${i}`) * 700,
      a: rnd(`qa${i}`) * TAU,
      r: 20 + rnd(`qr${i}`) * 300,
      sp: 0.4 + rnd(`qs${i}`) * 0.9,
    }));
    return {centers, dots};
  }, []);
  const cx = 960;
  const cy = 420;
  const R = 300;
  const contract = segE(f, d, 0.22, 0.6);
  const collapse = segE(f, d, 0.58, 0.74);
  const after = seg(f, d, 0.74, 1.0);
  const verts = data.centers.map((v) => {
    const [x, y, z, w] = rot4(v, t * 0.5, t * 0.31);
    const [X, Y, Z] = rot3([x, y, z], t * 0.4 + 0.4, 0.42);
    const k = 1 / (2.1 - Z * 0.6);
    return [cx + X * k * 700, cy - Y * k * 700];
  });
  const edges = [];
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) edges.push([i, j]);
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        {data.dots.map((q, i) => {
          const ring = q.r * (1 - 0.72 * contract);
          const ang = q.a + t * q.sp * (1 - contract * 0.6);
          const x = lerp(q.x, cx + Math.cos(ang) * ring, contract);
          const y = lerp(q.y, cy + Math.sin(ang) * ring * 0.8, contract);
          const toV = verts[i % 5];
          const fx = lerp(x, toV[0], collapse);
          const fy = lerp(y, toV[1], collapse);
          return (
            <circle
              key={i}
              cx={fx}
              cy={fy}
              r={lerp(3, 1.6, collapse)}
              fill={i % 4 === 0 ? C.cyan : C.ink}
              opacity={lerp(0.7, 0.25, collapse)}
            />
          );
        })}
        <g opacity={collapse}>
          {edges.map(([i, j], n) => (
            <line
              key={n}
              x1={verts[i][0]}
              y1={verts[i][1]}
              x2={verts[j][0]}
              y2={verts[j][1]}
              stroke={C.gold}
              strokeWidth={2.2}
              opacity={0.8}
            />
          ))}
          {verts.map((v, i) => (
            <g key={i}>
              <circle cx={v[0]} cy={v[1]} r={11 + 5 * after * Math.sin(t * 4 + i)} fill={C.gold} />
              <circle cx={v[0]} cy={v[1]} r={26 + 20 * after} fill="none" stroke={C.gold} strokeOpacity={0.35} />
            </g>
          ))}
        </g>
        <circle
          cx={cx}
          cy={cy}
          r={R * 1.15 + 200 * after}
          fill="none"
          stroke={C.gold}
          strokeWidth={2}
          opacity={0.5 * (1 - after)}
        />
        <text x={1290} y={210} fill={C.dim} fontFamily={F.label} fontSize={30} opacity={collapse}>
          A4 · 5 顶点 · 10 边
        </text>
      </Svg>
    </Scene>
  );
};

// —— 闭环层：F 由开链转闭环，本征谱离散 ——
const LoopScene = ({b, f, d, accent}) => {
  const t = f / 60;
  const cx = 620;
  const cy = 420;
  const R = 220;
  const close = segE(f, d, 0.28, 0.55);
  const disc = segE(f, d, 0.55, 0.9);
  const nodes = Array.from({length: 11}, (_, i) => {
    const a = -Math.PI / 2 + (i / 10) * TAU * 0.92;
    return [cx + Math.cos(a) * R, cy + Math.sin(a) * R];
  });
  const bars = Array.from({length: 18}, (_, i) => {
    const cont = 6 + 5 * Math.sin(i * 0.7 + t * 0.8) + 2.5 * Math.sin(i * 1.9 - t);
    const disc2 = Math.round(cont);
    return lerp(cont, disc2, disc);
  });
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <polyline
          points={nodes.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}
          fill="none"
          stroke={accent}
          strokeWidth={3}
        />
        <line
          x1={nodes[10][0]}
          y1={nodes[10][1]}
          x2={lerp(nodes[10][0], nodes[0][0], close)}
          y2={lerp(nodes[10][1], nodes[0][1], close)}
          stroke={C.cyan}
          strokeWidth={3}
        />
        {nodes.map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r={8 + 3 * Math.sin(t * 3 + i)} fill={i === 0 || i === 10 ? C.cyan : accent} />
        ))}
        <text x={cx - 150} y={cy + R + 80} fill={C.dim} fontFamily={F.label} fontSize={32} opacity={close}>
          N_cyc = 10
        </text>
        <g opacity={seg(f, d, 0.4, 0.55)}>
          <line x1={1080} y1={600} x2={1720} y2={600} stroke={C.line} strokeWidth={1.5} />
          {bars.map((v, i) => {
            const h = v * 22;
            return (
              <rect
                key={i}
                x={1080 + i * 36}
                y={600 - h}
                width={24}
                height={h}
                fill={C.gold}
                opacity={0.85}
                rx={2}
              />
            );
          })}
          <text x={1080} y={250} fill={C.ink} fontFamily={F.label} fontSize={34} opacity={disc}>
            F⁽⁶⁾ = F⁽⁴⁾ / 10
          </text>
          <text x={1080} y={300} fill={C.dim} fontFamily={F.sans} fontSize={26} opacity={disc}>
            本征谱离散
          </text>
        </g>
      </Svg>
    </Scene>
  );
};

// —— 耦合涨落：和乐—谱对偶 ——
const CouplingScene = ({b, f, d, accent}) => {
  const t = f / 60;
  const cx = 560;
  const cy = 420;
  const R = 200;
  const p1 = segE(f, d, 0.0, 0.3);
  const p2 = segE(f, d, 0.3, 0.6);
  const p3 = segE(f, d, 0.6, 0.9);
  const bars = Array.from({length: 16}, (_, i) => 5 + 4 * Math.sin(i * 0.8 + t * 0.9) + 2 * Math.sin(i * 2.1 - t * 1.2));
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <g opacity={p1}>
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={accent} strokeWidth={3} />
          <circle cx={cx + Math.cos(t * 0.8) * R} cy={cy + Math.sin(t * 0.8) * R} r={11} fill={C.ink} />
          <text x={cx - 90} y={cy + R + 70} fill={C.dim} fontFamily={F.sans} fontSize={28}>
            平坦和乐 U = 1
          </text>
        </g>
        <g opacity={p2}>
          <circle
            cx={cx}
            cy={cy}
            r={R + 60 + 12 * Math.sin(t * 2.4)}
            fill="none"
            stroke={C.violet}
            strokeWidth={2.4}
            strokeDasharray="9 10"
          />
          <text x={cx - 120} y={cy - R - 60} fill={C.violet} fontFamily={F.sans} fontSize={28}>
            耦合常数涨落
          </text>
        </g>
        <g opacity={p3}>
          <line x1={cx + R + 90} y1={cy} x2={1090} y2={cy} stroke={C.cyan} strokeWidth={2.4} />
          <polygon points="1090,cy 1074,cy-9 1074,cy+9" fill={C.cyan} />
          <line x1={1130} y1={600} x2={1720} y2={600} stroke={C.line} strokeWidth={1.5} />
          {bars.map((v, i) => (
            <rect key={i} x={1130 + i * 36} y={600 - v * 22} width={24} height={v * 22} fill={C.cyan} opacity={0.85} rx={2} />
          ))}
          <text x={1130} y={250} fill={C.ink} fontFamily={F.serif} fontSize={36}>
            和乐 — 谱对偶
          </text>
        </g>
      </Svg>
    </Scene>
  );
};

// —— 量子引力 → 时空 ——
const QGScene = ({b, f, d, accent}) => {
  const t = f / 60;
  const p = segE(f, d, 0.35, 0.85);
  const amp = lerp(0, 34, p);
  const cols = 10;
  const rows = 4;
  const size = 125;
  const x0 = 320;
  const y0 = 190;
  const P = (i, j) => {
    const x = x0 + i * size;
    const y = y0 + j * size;
    const w = amp * Math.sin(x * 0.006 + t * 0.8) * Math.cos(y * 0.006 - t * 0.6);
    return [x + w * 0.6, y + w];
  };
  const tris = [];
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const a = P(i, j);
      const b2 = P(i + 1, j);
      const c = P(i, j + 1);
      const d2 = P(i + 1, j + 1);
      if ((i + j) % 2 === 0) {
        tris.push([a, b2, c]);
        tris.push([b2, d2, c]);
      } else {
        tris.push([a, b2, d2]);
        tris.push([a, d2, c]);
      }
    }
  }
  const deficit = segE(f, d, 0.05, 0.4);
  const dv = P(4, 2);
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        {tris.map((tri, n) => (
          <polygon
            key={n}
            points={tri.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')}
            fill={C.panel}
            stroke={C.cyan}
            strokeWidth={1.3}
            opacity={lerp(0.9, 0.5, p)}
          />
        ))}
        {Array.from({length: cols + 1}, (_, i) =>
          Array.from({length: rows + 1}, (_, j) => {
            const q = P(i, j);
            return <circle key={`${i}-${j}`} cx={q[0]} cy={q[1]} r={3.2} fill={C.ink} opacity={0.7} />;
          })
        )}
        <g opacity={deficit * (1 - 0.55 * p)}>
          <circle cx={dv[0]} cy={dv[1]} r={16} fill={C.verm} />
          <circle
            cx={dv[0]}
            cy={dv[1]}
            r={44}
            fill="none"
            stroke={C.verm}
            strokeWidth={2}
            strokeDasharray="6 8"
          />
          <text x={dv[0] + 56} y={dv[1] + 10} fill={C.verm} fontFamily={F.sans} fontSize={28}>
            亏角
          </text>
        </g>
      </Svg>
    </Scene>
  );
};

// —— 质量：E = hF，再生产的重量 ——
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
const MassScene = ({b, f, d, accent}) => {
  const t = f / 60;
  const cx = 720;
  const cy = 420;
  const R = 760;
  const pts = V4.map((v) => {
    const [x, y, z] = rot4(v, t * 0.42 + 0.5, t * 0.27 + 0.3);
    const [X, Y, Z] = rot3([x, y, z], t * 0.55 + 0.4, 0.42);
    const k = 1 / (2.1 - Z * 0.6);
    return {X: cx + X * k * R, Y: cy - Y * k * R, k};
  });
  const edges = [];
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) edges.push([i, j]);
  const inner = useMemo(
    () =>
      Array.from({length: 220}, (_, i) => ({
        a: rnd(`ma${i}`) * TAU,
        r: 40 + rnd(`mr${i}`) * 340,
        sp: (rnd(`ms${i}`) - 0.5) * 1.5,
        s: 1.4 + rnd(`mz${i}`) * 2.6,
        ph: rnd(`mp${i}`) * TAU,
      })),
    []
  );
  const bar = segE(f, d, 0.25, 0.85);
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <defs>
          <radialGradient id="massg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={accent} stopOpacity={0.22} />
            <stop offset="100%" stopColor={accent} stopOpacity={0} />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r={420} fill="url(#massg)" />
        {inner.map((q, i) => {
          const a = q.a + t * q.sp;
          const rr = q.r * (0.85 + 0.15 * Math.sin(t * 0.7 + q.ph));
          return (
            <circle
              key={i}
              cx={cx + Math.cos(a) * rr}
              cy={cy + Math.sin(a) * rr * 0.72}
              r={q.s}
              fill={i % 4 === 0 ? C.cyan : C.ink}
              opacity={0.55}
            />
          );
        })}
        {edges.map(([i, j], n) => (
          <line
            key={n}
            x1={pts[i].X}
            y1={pts[i].Y}
            x2={pts[j].X}
            y2={pts[j].Y}
            stroke={C.gold}
            strokeWidth={1.6 + ((pts[i].k + pts[j].k) / 2) * 2.4}
            opacity={0.8}
          />
        ))}
        {pts.map((p, i) => (
          <g key={i}>
            <circle cx={p.X} cy={p.Y} r={9 + p.k * 9} fill={C.gold} />
            <circle cx={p.X} cy={p.Y} r={22 + p.k * 14} fill="none" stroke={C.gold} strokeOpacity={0.34} />
          </g>
        ))}
        <g opacity={bar}>
          <rect x={1300} y={380} width={60 + 340 * bar} height={30} rx={4} fill={C.gold} opacity={0.85} />
          <text x={1300} y={340} fill={C.gold} fontFamily={F.label} fontSize={44}>
            E = hF
          </text>
          <text x={1300} y={470} fill={C.dim} fontFamily={F.sans} fontSize={28}>
            再生产的重量
          </text>
        </g>
      </Svg>
    </Scene>
  );
};

// —— 规范重组：S5 ⊃ S3×S2 ——
const GaugeScene = ({b, f, d, accent}) => {
  const t = f / 60;
  const p1 = segE(f, d, 0.0, 0.25);
  const p2 = segE(f, d, 0.25, 0.55);
  const p3 = segE(f, d, 0.55, 0.9);
  const top = Array.from({length: 5}, (_, i) => {
    const a = -Math.PI / 2 + (i / 5) * TAU + t * 0.25;
    return [960 + Math.cos(a) * 150, 250 + Math.sin(a) * 150];
  });
  const kids = [
    {x: 480, y: 640, h: 'U(1)', p: '电荷', c: C.cyan, n: 3},
    {x: 960, y: 680, h: 'SU(2)', p: '弱荷', c: C.gold, n: 2},
    {x: 1440, y: 640, h: 'SU(3)', p: '色荷', c: C.violet, n: 3},
  ];
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <g opacity={p1}>
          {top.map((p, i) => (
            <circle key={i} cx={p[0]} cy={p[1]} r={13} fill={accent} />
          ))}
          <text x={960} y={110} textAnchor="middle" fill={C.ink} fontFamily={F.serif} fontSize={40}>
            S5 · 5 = 3 + 2
          </text>
        </g>
        <g opacity={p2}>
          {top.map((p, i) => {
            const k = kids[i < 2 ? 0 : i < 4 ? 1 : 2];
            return (
              <line
                key={i}
                x1={p[0]}
                y1={p[1]}
                x2={lerp(p[0], k.x, p2)}
                y2={lerp(p[1], k.y - 88, p2)}
                stroke={k.c}
                strokeWidth={2}
                opacity={0.6}
              />
            );
          })}
        </g>
        {kids.map((k, i) => (
          <g key={i} opacity={p3}>
            <circle cx={k.x} cy={k.y} r={88} fill={C.panel} stroke={k.c} strokeWidth={2.4} />
            <text x={k.x} y={k.y + 6} textAnchor="middle" fill={C.ink} fontFamily={F.serif} fontSize={46}>
              {k.h}
            </text>
            <text x={k.x} y={k.y + 48} textAnchor="middle" fill={C.dim} fontFamily={F.sans} fontSize={24}>
              {k.p}
            </text>
          </g>
        ))}
      </Svg>
    </Scene>
  );
};

// —— 质子与中子 ——
const ProtonScene = ({b, f, d, accent}) => {
  const t = f / 60;
  const cx = 960;
  const cy = 420;
  const p1 = segE(f, d, 0.0, 0.16);
  const p2 = segE(f, d, 0.3, 0.62);
  const p3 = segE(f, d, 0.62, 0.95);
  const verts = Array.from({length: 5}, (_, i) => {
    const a = -Math.PI / 2 + (i / 5) * TAU + t * 0.2;
    return [cx + Math.cos(a) * 230, cy + Math.sin(a) * 230];
  });
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <g opacity={p1 * (1 - 0.75 * p2)}>
          {verts.map((p, i) => (
            <g key={i}>
              <circle cx={p[0]} cy={p[1]} r={9} fill={C.gold} />
              <circle cx={p[0]} cy={p[1]} r={22} fill="none" stroke={C.gold} strokeOpacity={0.3} />
            </g>
          ))}
          {verts.map((p, i) => {
            const q = verts[(i + 1) % 5];
            return <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={C.gold} strokeWidth={1.8} opacity={0.6} />;
          })}
        </g>
        <g opacity={p2}>
          <circle cx={cx - 110} cy={cy} r={70 + 5 * Math.sin(t * 2)} fill={C.cyan} opacity={0.9} />
          <text x={cx - 132} y={cy + 14} fill={C.bg0} fontFamily={F.label} fontSize={44}>
            p
          </text>
          <circle cx={cx + 110} cy={cy} r={70 + 5 * Math.sin(t * 2 + 1)} fill={C.violet} opacity={0.85} />
          <text x={cx + 88} y={cy + 14} fill={C.bg0} fontFamily={F.label} fontSize={44}>
            n
          </text>
        </g>
        <g opacity={p3}>
          {[170, 240, 310].map((rr, i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={rr}
              fill="none"
              stroke={accent}
              strokeWidth={1.4}
              strokeDasharray={i === 1 ? '4 10' : '10 14'}
              opacity={0.5}
              transform={`rotate(${(t * (i % 2 === 0 ? 10 : -7)) % 360} ${cx} ${cy})`}
            />
          ))}
        </g>
      </Svg>
    </Scene>
  );
};

// —— 目标一：质子质量与半径 ——
const GoalProtonScene = ({b, f, d, accent}) => {
  const p = segE(f, d, 0.05, 0.45);
  const close = segE(f, d, 0.45, 0.85);
  const cx = 1380;
  const cy = 420;
  const rr = 150;
  const gap = lerp(230, 150, close);
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <line x1={260} y1={420} x2={260 + 640 * p} y2={420} stroke={C.ink} strokeWidth={2.4} />
        {Array.from({length: 17}, (_, i) => {
          const x = 260 + i * 40;
          if (x > 260 + 640 * p) return null;
          return (
            <line
              key={i}
              x1={x}
              y1={420 - (i % 4 === 0 ? 34 : 18)}
              x2={x}
              y2={420 + (i % 4 === 0 ? 34 : 18)}
              stroke={C.ink}
              strokeWidth={2}
              opacity={0.8}
            />
          );
        })}
        <line x1={560} y1={320} x2={560} y2={520} stroke={C.gold} strokeWidth={3} opacity={p} />
        <text x={560} y={300} textAnchor="middle" fill={C.gold} fontFamily={F.label} fontSize={40} opacity={p}>
          m<tspan fontSize={26} dy={10}>p</tspan>
        </text>
        <g opacity={seg(f, d, 0.35, 0.5)}>
          <line x1={940} y1={420} x2={1040} y2={420} stroke={C.cyan} strokeWidth={2.6} />
          <polygon points="1040,420 1024,412 1024,428" fill={C.cyan} />
        </g>
        <circle cx={cx} cy={cy} r={rr} fill="none" stroke={C.cyan} strokeWidth={2} strokeDasharray="6 10" opacity={0.6} />
        <circle cx={cx} cy={cy} r={56} fill={C.cyan} opacity={0.85} />
        <line x1={cx - gap} y1={cy - 190} x2={cx - gap} y2={cy + 190} stroke={C.gold} strokeWidth={2.6} />
        <line x1={cx + gap} y1={cy - 190} x2={cx + gap} y2={cy + 190} stroke={C.gold} strokeWidth={2.6} />
        <text x={cx} y={cy - 210} textAnchor="middle" fill={C.gold} fontFamily={F.label} fontSize={40}>
          r<tspan fontSize={26} dy={10}>p</tspan>
        </text>
      </Svg>
    </Scene>
  );
};

// —— 目标二：引力常数仍未走通 ——
const GoalGScene = ({b, f, d, accent}) => {
  const t = f / 60;
  const cx = 960;
  const cy = 420;
  const R = 250;
  const rot = (t * 16) % 360;
  const gap = 46;
  const draw = segE(f, d, 0.0, 0.4);
  const a0 = ((rot + gap / 2) * Math.PI) / 180;
  const a1 = ((rot + 360 - gap / 2) * Math.PI) / 180;
  const p0 = [cx + Math.cos(a0) * R, cy + Math.sin(a0) * R];
  const p1 = [cx + Math.cos(a1) * R, cy + Math.sin(a1) * R];
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <path
          d={`M ${p0[0]} ${p0[1]} A ${R} ${R} 0 1 1 ${p1[0]} ${p1[1]}`}
          fill="none"
          stroke={accent}
          strokeWidth={4}
          opacity={draw}
        />
        <path
          d={`M ${p1[0]} ${p1[1]} A ${R} ${R} 0 0 1 ${p0[0]} ${p0[1]}`}
          fill="none"
          stroke={C.verm}
          strokeWidth={3}
          strokeDasharray="8 12"
          opacity={0.85 * draw}
        />
        <circle cx={cx} cy={cy} r={R + 60} fill="none" stroke={C.faint} strokeWidth={1.2} opacity={0.4} />
        <text x={cx} y={cy + 46} textAnchor="middle" fill={C.ink} fontFamily={F.serif} fontSize={120} opacity={0.9}>
          G
        </text>
        <text x={cx} y={cy + 110} textAnchor="middle" fill={C.dim} fontFamily={F.sans} fontSize={28}>
          待推
        </text>
      </Svg>
    </Scene>
  );
};

// —— 目标三：超导 ——
const ZEROS = [
  14.134725, 21.02204, 25.010858, 30.424876, 32.935062, 37.586178, 40.918719, 43.327073, 48.005151,
  49.773832, 52.970321, 56.446248, 59.347044, 60.831779, 65.112544, 67.079811, 69.546402, 72.067158,
  75.704691, 77.14484,
];
const SuperScene = ({b, f, d, accent}) => {
  const t = f / 60;
  const x0 = 220;
  const x1 = 1700;
  const y0 = 400;
  const tMax = 5;
  const N = 360;
  const raw = [];
  const ou = [];
  for (let i = 0; i <= N; i++) {
    const tt = (i / N) * tMax;
    let s = 0;
    for (const g of ZEROS) s += (Math.exp(-tt / 2) * Math.cos(g * tt)) / Math.sqrt(0.25 + g * g);
    raw.push(s);
    ou.push(Math.exp(-tt / 1.1));
  }
  const maxS = Math.max(...raw.map(Math.abs));
  const pr = raw.map((s) => y0 - (s / maxS) * 170);
  const ouY = ou.map((v) => y0 - v * 200);
  const xs = Array.from({length: N + 1}, (_, i) => x0 + (x1 - x0) * (i / N));
  const cut = Math.max(2, Math.round(seg(f, d, 0.05, 0.65) * N));
  const lattice = Array.from({length: 12}, (_, i) => Array.from({length: 4}, (_, j) => ({x: 1080 + i * 52, y: 520 + j * 46})));
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={C.line} strokeWidth={1.2} />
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
          stroke={C.gold}
          strokeWidth={2.6}
        />
        <text x={x0} y={y0 - 220} fill={C.cyan} fontFamily={F.sans} fontSize={28}>
          正常态
        </text>
        <text x={x0 + 240} y={y0 + 210} fill={C.gold} fontFamily={F.sans} fontSize={28}>
          超导态
        </text>
        {lattice.map((col, i) =>
          col.map((q, j) => (
            <circle
              key={`${i}-${j}`}
              cx={q.x}
              cy={q.y}
              r={6 + 3 * Math.sin(t * 2 + i * 0.5 + j)}
              fill={i % 2 === 0 ? C.green : C.gold}
              opacity={0.75 * seg(f, d, 0.3, 0.6)}
            />
          ))
        )}
      </Svg>
    </Scene>
  );
};

// —— 收束：图景未闭合 ——
const CloseScene = ({b, f, d, accent}) => {
  const t = f / 60;
  const zoom = 1.08 - 0.08 * (f / d);
  const nodes = useMemo(
    () =>
      Array.from({length: 64}, (_, i) => ({
        x: 180 + rnd(`qx${i}`) * 1560,
        y: 130 + rnd(`qy${i}`) * 660,
        r: 3 + rnd(`qr${i}`) * 5,
        ph: rnd(`qp${i}`) * TAU,
      })),
    []
  );
  const edges = useMemo(() => {
    const out = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dd = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
        if (dd < 260) out.push([i, j, i % 5 === 0]);
      }
    }
    return out.slice(0, 220);
  }, [nodes]);
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <g transform={`translate(960 420) scale(${zoom}) translate(-960 -420)`}>
          {edges.map(([i, j, open], n) => (
            <line
              key={n}
              x1={nodes[i].x}
              y1={nodes[i].y}
              x2={nodes[j].x}
              y2={nodes[j].y}
              stroke={open ? C.verm : accent}
              strokeWidth={open ? 1.6 : 1.1}
              strokeDasharray={open ? '7 9' : undefined}
              opacity={open ? 0.75 : 0.28}
            />
          ))}
          {nodes.map((q, i) => (
            <circle
              key={i}
              cx={q.x}
              cy={q.y}
              r={q.r * (0.85 + 0.25 * Math.sin(t * 1.2 + q.ph))}
              fill={i % 5 === 0 ? C.verm : C.ink}
              opacity={0.9}
            />
          ))}
        </g>
      </Svg>
    </Scene>
  );
};

export const VISION_MAP = {
  act: ActScene,
  hookstring: HookStringScene,
  hookfreq: HookFreqScene,
  nodestring: NodeStringScene,
  events: EventsScene,
  ledger: LedgerScene,
  spectrum: SpectrumScene,
  arc: ArcScene,
  infinite: InfiniteScene,
  selflimit: SelfLimitScene,
  causal: CausalScene,
  noncommute: NonCommuteScene,
  phase1: Phase1Scene,
  loop: LoopScene,
  coupling: CouplingScene,
  qg: QGScene,
  mass: MassScene,
  gauge: GaugeScene,
  proton: ProtonScene,
  goalproton: GoalProtonScene,
  goalg: GoalGScene,
  super: SuperScene,
  close: CloseScene,
};

// —— 常驻框架：分部 / 图景角标 / 进度 ——
export const VisionChrome = ({meta, progress, frame}) => {
  const accent = PART[meta?.part] || C.gold;
  const p = clamp(progress || 0);
  const pulse = 0.5 + 0.5 * Math.sin(frame / 20);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: 132, top: 62, display: 'flex', alignItems: 'center', gap: 18}}>
        <div
          style={{
            fontFamily: F.label,
            fontSize: T.label,
            letterSpacing: 4,
            color: accent,
            padding: '5px 14px',
            border: `1px solid ${accent}66`,
            borderRadius: 4,
            background: `${accent}14`,
          }}
        >
          {meta?.partLabel || ''}
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          right: 132,
          top: 60,
          fontFamily: F.sans,
          fontSize: 24,
          letterSpacing: 3,
          color: C.gold,
          padding: '6px 18px',
          border: `1px solid ${C.gold}${pulse > 0.5 ? '99' : '55'}`,
          borderRadius: 4,
          background: 'rgba(232,184,109,0.12)',
        }}
      >
        图景 · 非已确认结论
      </div>
      <div style={{position: 'absolute', left: 132, right: 132, bottom: 52, height: 2, background: 'rgba(238,242,249,0.10)'}}>
        <div
          style={{
            width: `${p * 100}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${accent}55, ${accent})`,
            boxShadow: `0 0 12px ${accent}66`,
          }}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          right: 132,
          bottom: 22,
          fontFamily: F.label,
          fontSize: 18,
          letterSpacing: 3,
          color: C.faint,
        }}
      >
        CQM · VIBE VISION
      </div>
    </AbsoluteFill>
  );
};
