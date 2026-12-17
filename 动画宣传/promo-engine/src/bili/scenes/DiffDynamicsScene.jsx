import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_MONO} from '../theme';
import {Footnote, Kicker, Panel, MARGIN_X} from '../components';
import {clamp01, easeOutCubic, easeInOutCubic, lerp, progress, smooth, beat, drift} from '../anim';

// 06 · 差异动力学：五步链（48 s / 2880 帧），每步 9 s
const STEPS = [
  {
    id: 'diff',
    no: '01',
    name: '差异化',
    sym: 'X',
    color: C.orange,
    big: ['先有差异，', '才有方向。'],
    body: '节点节律不同，固有时与频率不同；差异不是噪声，而是扩大化的起点。',
    note: '构造：差异是动力学起点，不是外加扰动；不对易关系给出涨落来源。',
  },
  {
    id: 'expand',
    no: '02',
    name: '扩大化',
    sym: 'N',
    color: C.blue,
    big: ['差异推动节点', '向外增殖。'],
    body: '谁先积累剩余，谁先支付新节点；节点数扩大，关系网变密。',
    note: '构造：增殖受支付门槛 C_j ≤ R_i 约束；无全局容量预设。',
  },
  {
    id: 'average',
    no: '03',
    name: '平均化',
    sym: 'X',
    color: C.teal,
    big: ['扩大之后，', '差异被拉平。'],
    body: '连接越密，平均化越快；利润率分布收窄，节点行为趋同。',
    note: '平均化对象是节点利润率，不是频率；P(n=1) 上升即消亡概率变大。',
  },
  {
    id: 'crisis',
    no: '04',
    name: '危机化',
    sym: 'S',
    color: '#C0392B',
    big: ['差异增长，', '追不上平均化。'],
    body: '节点再增殖也填不满平均化的速度；系统走向饱和，旧形式开始失效。',
    note: '危机不是终点：旧结构锁定，才逼出下一阶相变。',
  },
  {
    id: 'transition',
    no: '05',
    name: '相变',
    sym: 'F',
    color: C.violet,
    big: ['被逼到边界，', '新形式出现。'],
    body: '临界处，新的关系与几何生成；相变之后，历史写进记忆核 K(t)，沉淀为 H(t)。',
    note: '构造：超导与时空等是五步链的实例；具体判据、阈值与数值仍待推。',
  },
];

const STEP = 540;
const TRACK_X = [178, 566, 960, 1354, 1742];

const StepTrack = ({f}) => {
  const cur = Math.min(4, Math.floor(f / STEP));
  const local = f - cur * STEP;
  const seg = easeInOutCubic(progress(local, 40, 460));
  const x0 = TRACK_X[Math.max(0, cur - 1)];
  const x1 = TRACK_X[cur];
  const lineTo = cur === 0 ? lerp(TRACK_X[0], TRACK_X[0], 0) : lerp(x0, x1, seg);
  return (
    <svg width={1920} height={190} viewBox="0 0 1920 190" style={{position: 'absolute', left: 0, bottom: 86, zIndex: 5}}>
      <line x1={TRACK_X[0]} y1={92} x2={TRACK_X[4]} y2={92} stroke="rgba(19,22,28,0.18)" strokeWidth={3} strokeDasharray="4 12" />
      {cur > 0 ? <line x1={TRACK_X[0]} y1={92} x2={x0} y2={92} stroke="rgba(19,22,28,0.55)" strokeWidth={4} /> : null}
      {cur > 0 ? <line x1={x0} y1={92} x2={lineTo} y2={92} stroke={STEPS[cur].color} strokeWidth={5} strokeLinecap="round" /> : null}
      {STEPS.map((s, i) => {
        const active = i === cur;
        const done = i < cur;
        const pop = active ? 1 + 0.16 * Math.sin(local / 22) : 1;
        const r = active ? 19 * pop : done ? 12 : 9;
        const op = active ? 1 : done ? 0.72 : 0.32;
        return (
          <g key={s.id} opacity={op}>
            {active ? (
              <>
                <circle cx={TRACK_X[i]} cy={92} r={40 + 9 * Math.sin(local / 18)} fill={s.color} opacity={0.12} />
                <circle cx={TRACK_X[i]} cy={92} r={25} fill="none" stroke={s.color} strokeWidth={2} opacity={0.35} />
              </>
            ) : null}
            <circle cx={TRACK_X[i]} cy={92} r={r} fill={active || done ? s.color : C.paper} stroke={s.color} strokeWidth={3} />
            <text x={TRACK_X[i]} y={42} textAnchor="middle" fontFamily={FONT_MONO} fontSize={22} fill={active ? s.color : C.mute} letterSpacing="0.08em">
              {s.no} · {s.name}
            </text>
            <text x={TRACK_X[i]} y={152} textAnchor="middle" fontFamily={FONT_MATH} fontStyle="italic" fontSize={30} fill={active ? s.color : C.mute}>
              {s.sym}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

const DiffVisual = ({lf, color}) => {
  const p = easeOutCubic(progress(lf, 30, 470));
  const t = lf / 60;
  const cx = 500;
  const cy = 300;
  const a = {x: 320, y: cy};
  const b = {x: 680, y: cy};
  const gap = 20 + 92 * p;
  const wave = (phase, freq, amp = 38) => {
    const pts = [];
    for (let i = 0; i <= 80; i++) {
      const x = 120 + i * 9.5;
      const y = 480 + amp * Math.sin(x * 0.045 * freq + phase);
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };
  const phiA = t * 2.2;
  const phiB = t * 4.1 + 0.6 + p * 2.4;
  return (
    <svg width={1000} height={590} viewBox="0 0 1000 590">
      <g opacity={0.9}>
        <circle cx={a.x} cy={a.y} r={44 + 7 * Math.sin(t * 2.2)} fill={C.orange} opacity={0.14} />
        <circle cx={a.x} cy={a.y} r={30} fill={C.orange} />
        <circle cx={b.x} cy={b.y} r={44 + 9 * Math.sin(t * 4.1)} fill={C.blue} opacity={0.14} />
        <circle cx={b.x} cy={b.y} r={30} fill={C.blue} />
        <text x={a.x} y={a.y + 78} textAnchor="middle" fontFamily={FONT_MATH} fontStyle="italic" fontSize={30} fill={C.ink}>
          F<tspan baselineShift="sub" fontSize={18}>i</tspan>
        </text>
        <text x={b.x} y={b.y + 78} textAnchor="middle" fontFamily={FONT_MATH} fontStyle="italic" fontSize={30} fill={C.ink}>
          F<tspan baselineShift="sub" fontSize={18}>j</tspan>
        </text>
        {/* 差异带 */}
        <rect x={a.x + 30} y={cy - 10} width={gap} height={20} fill={color} opacity={0.22} rx={10} />
        <line x1={a.x + 30} y1={cy} x2={a.x + 30 + gap} y2={cy} stroke={color} strokeWidth={4} strokeDasharray="6 7" />
        <text x={cx} y={cy - 34} textAnchor="middle" fontFamily={FONT_MATH} fontSize={28} fill={color}>
          δ{p > 0.5 ? 'F' : ''} = {Math.round(gap)}
        </text>
        {/* 两个不同节律的波 */}
        <polyline points={wave(phiA, 0.72)} fill="none" stroke={C.orange} strokeWidth={7} strokeLinecap="round" opacity={0.92} />
        <polyline points={wave(phiB, 1.18)} fill="none" stroke={C.blue} strokeWidth={7} strokeLinecap="round" opacity={0.92} />
        <line x1={120} y1={425} x2={880} y2={425} stroke="rgba(19,22,28,0.18)" strokeWidth={2} strokeDasharray="4 10" />
        <circle cx={a.x} cy={480} r={9} fill={C.orange} />
        <circle cx={b.x} cy={480} r={9} fill={C.blue} />
        <text x={500} y={548} textAnchor="middle" fontFamily={FONT_ZH} fontSize={26} fill={C.ink2}>
          两种节律：固有时流速不同 → 差异出现
        </text>
      </g>
    </svg>
  );
};

const ExpandVisual = ({lf, color}) => {
  const cx = 500;
  const cy = 318;
  const p = easeOutCubic(progress(lf, 20, 470));
  const nodes = [];
  const rings = [
    {r: 88, n: 5, off: -Math.PI / 2, size: 10},
    {r: 172, n: 10, off: -Math.PI / 2 + 0.18, size: 8},
    {r: 252, n: 15, off: -Math.PI / 2 + 0.08, size: 6.5},
  ];
  nodes.push({x: cx, y: cy, parent: -1, ring: 0, size: 14});
  rings.forEach((ring, ri) => {
    for (let k = 0; k < ring.n; k++) {
      const ang = ring.off + (k / ring.n) * Math.PI * 2;
      let parent = 0;
      if (ri > 0) {
        const prevCount = rings[ri - 1].n;
        const prevAng = rings[ri - 1].off + (Math.round((k / ring.n) * prevCount) % prevCount / prevCount) * Math.PI * 2;
        // 找最近角度的上一层节点
        let best = 0;
        let bestD = 999;
        for (let j = 0; j < prevCount; j++) {
          const a2 = rings[ri - 1].off + (j / prevCount) * Math.PI * 2;
          const d = Math.abs(Math.atan2(Math.sin(ang - a2), Math.cos(ang - a2)));
          if (d < bestD) {
            bestD = d;
            best = j;
          }
        }
        parent = 1 + (ri === 1 ? 0 : rings[ri - 2].n) + best;
      }
      nodes.push({x: cx + ring.r * Math.cos(ang), y: cy + ring.r * Math.sin(ang), parent, ring: ri + 1, size: ring.size});
    }
  });
  const nShow = Math.max(1, Math.min(nodes.length, 1 + Math.floor(easeOutCubic(progress(lf, 50, 450)) * (nodes.length - 1) + 0.001)));
  const shown = nodes.slice(0, nShow);
  const pulse = (lf % 48) / 48;
  return (
    <svg width={1000} height={590} viewBox="0 0 1000 590">
      <defs>
        <radialGradient id="expGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={C.blue} stopOpacity="0.14" />
          <stop offset="100%" stopColor={C.blue} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={330 * easeOutCubic(progress(lf, 0, 520))} fill="url(#expGlow)" />
      {[110, 200, 290].map((r, i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={C.blue} strokeWidth={2} strokeDasharray="3 12" opacity={0.16 + 0.06 * i} />
      ))}
      {shown.map((nd, i) => {
        if (nd.parent < 0 || nd.parent >= shown.length) return null;
        const pa = shown[nd.parent];
        const on = clamp01((lf - (50 + i * 11)) / 26);
        const x2 = lerp(pa.x, nd.x, on);
        const y2 = lerp(pa.y, nd.y, on);
        return <line key={`e${i}`} x1={pa.x} y1={pa.y} x2={x2} y2={y2} stroke={color} strokeWidth={nd.ring === 1 ? 4 : 2.6} opacity={0.28 + 0.12 * nd.ring} />;
      })}
      {shown.map((nd, i) => {
        const col = nd.ring === 0 ? C.orange : nd.ring === 1 ? color : C.violet;
        const op = clamp01((lf - (46 + i * 11)) / 20);
        const glow = i > 0 && Math.abs(((lf - (46 + i * 11)) % 60) / 60 - 0.5) < 0.12;
        return (
          <g key={`n${i}`} opacity={op}>
            {glow ? <circle cx={nd.x} cy={nd.y} r={nd.size * 2.6} fill={col} opacity={0.2} /> : null}
            <circle cx={nd.x} cy={nd.y} r={nd.size} fill={col} />
          </g>
        );
      })}
      {/* 沿最近一条边移动的支付脉冲 */}
      {shown.length > 4 ? (() => {
        const idx = 3 + Math.floor(((lf / 46) % 1) * 12);
        const nd = nodes[Math.min(nodes.length - 1, idx)];
        const pa = nodes[Math.max(0, nd.parent)];
        const tt = (lf / 46) % 1;
        return <circle cx={lerp(pa.x, nd.x, tt)} cy={lerp(pa.y, nd.y, tt)} r={8} fill={C.white} stroke={color} strokeWidth={4} />;
      })() : null}
      <rect x={710} y={40} width={250} height={92} rx={18} fill={C.white} stroke="rgba(19,22,28,0.18)" strokeWidth={2} />
      <text x={734} y={78} fontFamily={FONT_ZH} fontSize={22} fill={C.mute}>节点数</text>
      <text x={734} y={116} fontFamily={FONT_MONO} fontSize={38} fill={color}>{String(nShow).padStart(2, '0')}</text>
      <text x={860} y={114} fontFamily={FONT_MATH} fontSize={30} fill={C.ink}>N ↑</text>
      <rect x={64} y={480} width={330} height={58} rx={16} fill={C.orangeSoft} stroke={C.orange} strokeWidth={2} opacity={0.95} />
      <text x={88} y={517} fontFamily={FONT_ZH} fontSize={24} fill={C.ink}>每个新节点：C<tspan baselineShift="sub" fontSize={17}>j</tspan> ≤ R<tspan baselineShift="sub" fontSize={17}>i</tspan></text>
      <text x={500} y={570} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fill={C.ink2}>剩余驱动增殖 · 节点数扩大 · 关系网变密</text>
    </svg>
  );
};

const AverageVisual = ({lf, color}) => {
  const p = easeOutCubic(progress(lf, 20, 470));
  const offs = [-0.34, 0.26, -0.18, 0.38, -0.08, 0.14, -0.28, 0.06, 0.32, -0.22, 0.18];
  const n = offs.length;
  const xs = offs.map((_, i) => 78 + (i * (844 / (n - 1))));
  const baseY = 486;
  return (
    <svg width={1000} height={590} viewBox="0 0 1000 590">
      {/* 连通的节点：颜色逐步收敛 */}
      {offs.map((o, i) => {
        const x = xs[i];
        if (i === 0) return null;
        return <line key={`l${i}`} x1={xs[i - 1]} y1={126} x2={x} y2={126} stroke="rgba(19,22,28,0.28)" strokeWidth={2.5} />;
      })}
      {offs.map((o, i) => {
        const x = xs[i];
        const col = o > 0 ? C.orange : C.blue;
        return (
          <g key={`nd${i}`}>
            <circle cx={x} cy={126} r={18} fill={col} opacity={1 - 0.86 * p} />
            <circle cx={x} cy={126} r={18} fill={color} opacity={0.86 * p} />
            <circle cx={x} cy={126} r={5} fill={C.white} opacity={0.9} />
          </g>
        );
      })}
      <text x={500} y={68} textAnchor="middle" fontFamily={FONT_ZH} fontSize={26} fill={C.ink2}>利润率分布：从分散到收窄</text>
      <line x1={50} y1={baseY} x2={926} y2={baseY} stroke="rgba(19,22,28,0.35)" strokeWidth={2.5} />
      <line x1={50} y1={180} x2={50} y2={baseY} stroke="rgba(19,22,28,0.22)" strokeWidth={2} strokeDasharray="4 9" />
      <line x1={50} y1={baseY - 150} x2={926} y2={baseY - 150} stroke={color} strokeWidth={3} strokeDasharray="10 9" opacity={0.75} />
      <text x={926} y={baseY - 166} textAnchor="end" fontFamily={FONT_ZH} fontSize={24} fill={color}>平均利润率</text>
      {offs.map((o, i) => {
        const x = xs[i];
        const spread = 1 - 0.82 * p;
        const h = 150 * (0.5 + o * spread) * 0.94 + 4;
        const col = o > 0 ? C.orange : C.blue;
        return (
          <g key={`b${i}`}>
            <rect x={x - 21} y={baseY - h} width={42} height={h} rx={9} fill={col} opacity={1 - 0.85 * p} />
            <rect x={x - 21} y={baseY - h} width={42} height={h} rx={9} fill={color} opacity={0.85 * p} />
          </g>
        );
      })}
      <rect x={650} y={190} width={264} height={90} rx={18} fill={C.white} stroke={C.teal} strokeWidth={2.5} />
      <text x={676} y={228} fontFamily={FONT_ZH} fontSize={23} fill={C.ink2}>谱集中</text>
      <text x={676} y={264} fontFamily={FONT_ZH} fontSize={23} fill={C.ink2}>P(n=1) ↑ 消亡概率 ↑</text>
      <text x={500} y={554} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fill={C.ink2}>连接越密，平均化越快：差异被拉平</text>
    </svg>
  );
};

const CrisisVisual = ({lf, color}) => {
  const p = easeOutCubic(progress(lf, 10, 480));
  const x0 = 100;
  const x1 = 900;
  const y0 = 470;
  const y1 = 110;
  const toXY = (tt, v) => [x0 + (x1 - x0) * tt, y0 - (y0 - y1) * v];
  const growth = tt => 0.86 * (1 - Math.exp(-3.4 * Math.min(tt, 0.9))) * (1 - 0.42 * tt);
  const average = tt => 0.14 + 0.58 * tt;
  const makeCurve = (fn, upto) => {
    const pts = [];
    const N = 60;
    for (let i = 0; i <= N; i++) {
      const tt = (i / N) * upto;
      const [x, y] = toXY(tt, fn(tt));
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };
  // 求交点
  let cross = 0.9;
  for (let i = 1; i <= 100; i++) {
    const tt = i / 100;
    if (growth(tt) < average(tt)) {
      cross = tt;
      break;
    }
  }
  const showUp = Math.min(1, p * 1.25);
  const [ix, iy] = toXY(cross, average(cross));
  const inCrisis = p > cross;
  const tNow = Math.min(1, p * 1.02);
  const [gx, gy] = toXY(tNow, growth(tNow));
  const [ax, ay] = toXY(tNow, average(tNow));
  return (
    <svg width={1000} height={590} viewBox="0 0 1000 590">
      <rect x={64} y={72} width={872} height={432} rx={22} fill="rgba(255,253,248,0.6)" stroke="rgba(19,22,28,0.16)" strokeWidth={2} />
      {[0.25, 0.5, 0.75, 1].map(v => {
        const [, y] = toXY(0, v);
        return <line key={v} x1={x0} y1={y} x2={x1} y2={y} stroke="rgba(19,22,28,0.1)" strokeWidth={1.5} strokeDasharray="3 10" />;
      })}
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke="rgba(19,22,28,0.4)" strokeWidth={2.5} />
      <line x1={x0} y1={y0} x2={x0} y2={y1} stroke="rgba(19,22,28,0.4)" strokeWidth={2.5} />
      {/* 危机区 */}
      {inCrisis ? (
        <rect x={lerp(x0, x1, cross)} y={y1} width={(x1 - x0) * (Math.min(1, tNow) - cross)} height={y0 - y1} fill="#C0392B" opacity={0.09} />
      ) : null}
      <polyline points={makeCurve(growth, showUp)} fill="none" stroke={C.blue} strokeWidth={7} strokeLinecap="round" />
      <polyline points={makeCurve(average, showUp)} fill="none" stroke={C.orange} strokeWidth={7} strokeLinecap="round" />
      <circle cx={gx} cy={gy} r={12} fill={C.blue} />
      <circle cx={ax} cy={ay} r={12} fill={C.orange} />
      <line x1={ix} y1={y1} x2={ix} y2={y0} stroke={color} strokeWidth={2.5} strokeDasharray="5 8" opacity={inCrisis ? 0.9 : 0.35} />
      <circle cx={ix} cy={iy} r={14 + 4 * Math.sin(lf / 12)} fill="none" stroke={color} strokeWidth={3} opacity={inCrisis ? 1 : 0.4} />
      <text x={x1} y={y1 - 16} textAnchor="end" fontFamily={FONT_ZH} fontSize={25} fill={C.blue}>差异增长率 dX/dt</text>
      <text x={x1} y={y1 + 12} textAnchor="end" fontFamily={FONT_ZH} fontSize={25} fill={C.orange}>平均化率</text>
      <text x={ix + 18} y={y0 - 24} fontFamily={FONT_ZH} fontSize={24} fill={color} opacity={inCrisis ? 1 : 0.45}>交点：追不上平均化</text>
      {/* 右下角饱和格点 */}
      <g opacity={0.55}>
        {Array.from({length: 4}).map((_, r) =>
          Array.from({length: 5}).map((__, c) => (
            <circle key={`${r}-${c}`} cx={745 + c * 28} cy={150 + r * 28} r={7} fill={inCrisis ? color : C.mute} opacity={inCrisis ? 0.7 : 0.22} />
          ))
        )}
        <rect x={724} y={128} width={148} height={128} rx={16} fill="none" stroke={inCrisis ? color : 'rgba(19,22,28,0.2)'} strokeWidth={2.5} strokeDasharray="6 7" />
      </g>
      <text x={500} y={554} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fill={inCrisis ? color : C.ink2}>
        {inCrisis ? '增长率跌破平均化率 → 饱和、停滞、危机' : '差异增长率仍在平均化率之上'}
      </text>
    </svg>
  );
};

const TransitionVisual = ({lf, color}) => {
  const p = easeInOutCubic(progress(lf, 20, 420));
  const t = lf / 60;
  const cx = 500;
  const cy = 285;
  const oldOp = 1 - easeOutCubic(progress(lf, 130, 330));
  const newP = easeOutCubic(progress(lf, 160, 420));
  const verts = Array.from({length: 5}).map((_, i) => {
    const ang = -Math.PI / 2 + (i / 5) * Math.PI * 2 + 0.18;
    return {x: cx + 165 * Math.cos(ang), y: cy + 160 * Math.sin(ang), ang};
  });
  const pulse = 0.5 + 0.5 * Math.sin(t * 3.2);
  return (
    <svg width={1000} height={590} viewBox="0 0 1000 590">
      {/* 旧格点 */}
      <g opacity={oldOp}>
        {Array.from({length: 5}).map((_, r) =>
          Array.from({length: 5}).map((__, c) => (
            <g key={`${r}-${c}`}>
              {c < 4 ? <line x1={290 + c * 105} y1={150 + r * 70} x2={290 + (c + 1) * 105} y2={150 + r * 70} stroke="rgba(19,22,28,0.24)" strokeWidth={2} /> : null}
              {r < 4 ? <line x1={290 + c * 105} y1={150 + r * 70} x2={290 + c * 105} y2={150 + (r + 1) * 70} stroke="rgba(19,22,28,0.24)" strokeWidth={2} /> : null}
              <circle cx={290 + c * 105} cy={150 + r * 70} r={9} fill={C.mute} />
            </g>
          ))
        )}
        <text x={cx} y={505} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fill={C.mute}>旧形式：均匀格子趋于锁定</text>
      </g>
      {/* 相变波前 */}
      <circle cx={cx} cy={cy} r={30 + 260 * easeOutCubic(progress(lf, 140, 460))} fill="none" stroke={color} strokeWidth={3} opacity={0.36 * (1 - progress(lf, 300, 520))} />
      <circle cx={cx} cy={cy} r={30 + 180 * easeOutCubic(progress(lf, 180, 500))} fill="none" stroke={color} strokeWidth={2} opacity={0.26 * (1 - progress(lf, 340, 540))} />
      {/* 新结构：五顶点完全图（10 条边） */}
      <g opacity={newP}>
        {verts.map((v, i) => {
          if (i === 0) return null;
          const u = verts[i - 1];
          return <line key={`o${i}`} x1={u.x} y1={u.y} x2={v.x} y2={v.y} stroke={color} strokeWidth={4} opacity={0.55} />;
        })}
        {verts.map((v, i) =>
          verts.slice(i + 1).map((w, j) => (
            <line key={`c${i}-${j}`} x1={v.x} y1={v.y} x2={w.x} y2={w.y} stroke={color} strokeWidth={2.4} opacity={0.34} />
          ))
        )}
        {verts.map((v, i) => (
          <g key={`v${i}`}>
            <circle cx={v.x} cy={v.y} r={27 + 5 * pulse} fill={color} opacity={0.16} />
            <circle cx={v.x} cy={v.y} r={16} fill={color} />
            <text x={v.x + 3} y={v.y - 28} textAnchor="middle" fontFamily={FONT_MATH} fontStyle="italic" fontSize={22} fill={C.ink2}>
              {['i', 'j', 'k', 'l', 'm'][i]}
            </text>
          </g>
        ))}
        <text x={cx} y={cy + 12} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fill={C.ink2}>10 条配对 → 新几何</text>
      </g>
      <text x={500} y={558} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fill={color} opacity={newP}>
        相变不抹掉历史：它把历史折叠进新的结构
      </text>
    </svg>
  );
};

const VisualByStep = ({cur, lf}) => {
  if (cur === 0) return <DiffVisual lf={lf} color={STEPS[0].color} />;
  if (cur === 1) return <ExpandVisual lf={lf} color={STEPS[1].color} />;
  if (cur === 2) return <AverageVisual lf={lf} color={STEPS[2].color} />;
  if (cur === 3) return <CrisisVisual lf={lf} color={STEPS[3].color} />;
  return <TransitionVisual lf={lf} color={STEPS[4].color} />;
};

export const DiffDynamicsScene = ({frame}) => {
  const f = frame;
  const cur = Math.min(4, Math.floor(f / STEP));
  const lf = f - cur * STEP;
  const closing = beat(f, 2688, 2880, 16, 1);
  const s = STEPS[cur];
  return (
    <AbsoluteFill>
      {/* 顶部标题 */}
      <div style={{position: 'absolute', left: MARGIN_X, top: 128, ...beatStyleWrap(f, 0, 2880, 20, 1)}}>
        <Kicker color={C.teal}>统一差异动力学 · 五步链</Kicker>
      </div>
      {/* 左侧动画面板 */}
      <Panel style={{left: MARGIN_X, top: 230, width: 1000, height: 590, overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0}}>
          {(() => {
            const stepCur = Math.min(4, Math.floor(f / STEP));
            const local = f - stepCur * STEP;
            const op = 0.35 + 0.65 * easeOutCubic(progress(local, 0, 14));
            return (
              <div style={{position: 'absolute', inset: 0, opacity: op}}>
                <VisualByStep cur={stepCur} lf={local} />
              </div>
            );
          })()}
        </div>
        {/* 左上角步骤序号 */}
        <div style={{position: 'absolute', left: 30, top: 24, display: 'flex', alignItems: 'baseline', gap: 14}}>
          <span style={{fontFamily: FONT_MONO, fontSize: 36, color: s.color, letterSpacing: '0.06em'}}>{s.no}</span>
          <span style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 700, color: C.ink, letterSpacing: '0.1em'}}>{s.name}</span>
          <span style={{fontFamily: FONT_MATH, fontStyle: 'italic', fontSize: 32, color: s.color, marginLeft: 4}}>{s.sym}</span>
        </div>
      </Panel>
      {/* 右侧文案 */}
      <div style={{position: 'absolute', left: 1160, top: 228, width: 656, height: 600}}>
        <div style={{position: 'relative', width: '100%', height: '100%'}}>
          {(() => {
            const op = 0.35 + 0.65 * easeOutCubic(progress(lf, 0, 14));
            const dy = (1 - easeOutCubic(progress(lf, 0, 26))) * 28;
            return (
              <div style={{position: 'absolute', left: 0, top: 0, width: '100%', opacity: op, transform: `translateY(${dy.toFixed(1)}px)`}}>
                <div style={{fontFamily: FONT_ZH, fontSize: 30, color: s.color, fontWeight: 700, letterSpacing: '0.12em', marginBottom: 16}}>
                  STEP {s.no} / 05
                </div>
                <div style={{fontFamily: FONT_ZH, fontWeight: 800, fontSize: 76, lineHeight: 1.18, color: C.ink, letterSpacing: '-0.01em'}}>
                  {s.big[0]}
                  <br />
                  {s.big[1]}
                </div>
                <div style={{width: 78, height: 7, background: s.color, marginTop: 28, marginBottom: 24, borderRadius: 4}} />
                <div style={{fontFamily: FONT_ZH, fontSize: 30, lineHeight: 1.62, color: C.ink2, letterSpacing: '0.01em'}}>{s.body}</div>
                <div style={{marginTop: 26, padding: '16px 20px', background: 'rgba(255,253,248,0.72)', border: '2px solid rgba(19,22,28,0.16)', borderRadius: 18, fontFamily: FONT_ZH, fontSize: 22, lineHeight: 1.55, color: C.mute}}>
                  {s.note}
                </div>
              </div>
            );
          })()}
        </div>
      </div>
      {/* 底部步骤轨道 */}
      <StepTrack f={f} />
      <Footnote>构造读法 · 五步链：差异化 → 扩大化 → 平均化 → 危机化 → 相变 · 每一步的判据与数值仍待推与检验</Footnote>
      {/* 收束卡 */}
      {closing > 0 ? (
        <AbsoluteFill style={{background: `rgba(244,239,227,${(0.96 * closing).toFixed(3)})`, zIndex: 30, alignItems: 'center', justifyContent: 'center'}}>
          <div style={{opacity: closing, textAlign: 'center', transform: `translateY(${((1 - closing) * 20).toFixed(1)}px)`}}>
            <div style={{fontFamily: FONT_ZH, fontSize: 30, color: C.teal, fontWeight: 700, letterSpacing: '0.16em', marginBottom: 24}}>五步链 · 不是一条循环论证</div>
            <div style={{fontFamily: FONT_ZH, fontSize: 78, fontWeight: 800, color: C.ink, lineHeight: 1.25}}>是一条路，<br />不是一套已完成的答案。</div>
            <div style={{marginTop: 30, fontFamily: FONT_ZH, fontSize: 32, color: C.ink2}}>
              接下来：看看这条链，怎样遇到算术张量几何。
            </div>
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// 供顶部 Kicker 使用的最小入场包装（避免额外依赖）
function beatStyleWrap(f, start, end, inDur, outDur) {
  const pin = easeOutCubic(progress(f, start, start + inDur));
  const pout = progress(f, end - outDur, end);
  return {opacity: clamp01(pin - pout), transform: `translateY(${((1 - pin) * 16).toFixed(1)}px)`};
}