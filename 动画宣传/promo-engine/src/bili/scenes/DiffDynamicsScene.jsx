import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_MONO} from '../theme';
import {Footnote, Kicker, Panel, MARGIN_X} from '../components';
import {clamp01, easeOutCubic, easeInOutCubic, lerp, progress, beat, drift, easeOutBack} from '../anim';
import {KineticText, Tag, SchematicBadge, Punchline, FlowPath, Traveller, PulseDot} from '../vibe';

// 06 · 差异动力学：五步链（108 s / 6480 帧）
// 结构：开场 480f（8 s）+ 五步 × 1080f（各 18 s）+ 收束 600f（10 s）
const STEPS = [
  {
    id: 'diff',
    no: '01',
    name: '差异化',
    sym: 'X',
    color: C.orange,
    big: '先有**差异**，才有方向。',
    body: '节点节律不同，固有时与频率不同；差异不是噪声，而是扩大化的起点。',
    note: '构造：差异是动力学起点，不是外加扰动；不对易关系给出涨落来源。',
    deepTitle: '差异从哪来？',
    deepLine: '两个节点，两种节律 → 一个非零的读数差。',
    formula: 'X_ij = (F_i − F_j)²',
    formulaSub: 'F_i = 1/τ_i · 节点内禀频率的读数',
    points: ['节点不必相同：τ_i ≠ τ_j 是常态', '差异 X_ij > 0 是关系的起点', '不是先有结构再找差异'],
    tag: '构造 · 非外加噪声',
    gap: '待推：谱统计不能由 C₄ 单独得到',
  },
  {
    id: 'expand',
    no: '02',
    name: '扩大化',
    sym: 'N',
    color: C.blue,
    big: '差异推动节点**向外增殖**。',
    body: '谁先积累剩余，谁先支付新节点；节点数扩大，关系网变密。',
    note: '构造：增殖受支付门槛 E_j ≤ R_i^H 约束；无全局容量预设。',
    deepTitle: '谁在为新节点买单？',
    deepLine: '剩余 → 支付 → 新节点 → 新关系。',
    formula: 'N_ij ∝ 事件密度 × 因果边权',
    formulaSub: '支付门槛：E_j ≤ R_i^H · 剩余驱动增殖',
    points: ['节点数 N ↑，关系网变密', '增殖可正可负，但不会凭空归零', '除非差异本身消失'],
    tag: '构造 · 支付门槛',
    gap: '待推：增殖率、ν 的闭合',
  },
  {
    id: 'average',
    no: '03',
    name: '平均化',
    sym: 'X',
    color: C.teal,
    big: '扩大之后，差异被**拉平**。',
    body: '连接越密，平均化越快；利润率分布收窄，节点行为趋同。',
    note: '平均化对象是节点利润率，不是频率；P(n=1) 上升即消亡概率变大。',
    deepTitle: '平均，不等于清零。',
    deepLine: '分布收窄，个体差异被搬进均值里。',
    formula: '连接密度 ↑  ⇒  平均化越快',
    formulaSub: '收窄的是利润率分布，不是频率',
    points: ['利润率分布收窄 → 行为趋同', 'P(n=1) 上升 → 消亡概率变大', '差异没有消失，只是换了位置'],
    tag: '待推 · 平均化核',
    gap: '待推：平均化核的具体形式',
  },
  {
    id: 'crisis',
    no: '04',
    name: '危机化',
    sym: 'S',
    color: '#C0392B',
    big: '差异增长，追不上**平均化**。',
    body: '节点再增殖也填不满平均化的速度；系统走向饱和，旧形式开始失效。',
    note: '危机不是终点：旧结构锁定，才逼出下一阶相变。',
    deepTitle: '两条曲线，一个交点。',
    deepLine: '增长赢一阵子，平均化追上来。',
    formula: 'dX/dt = 增殖 − 平均',
    formulaSub: '看斜率，不看单点 · 交点即危机',
    points: ['饱和 → 旧形式开始失效', '危机不是终点，是相变的前夜', '被逼到边界，才会换形式'],
    tag: '示意 · 非线性竞争',
    gap: '待推：危机判据与阈值',
  },
  {
    id: 'transition',
    no: '05',
    name: '相变',
    sym: 'F',
    color: C.violet,
    big: '被逼到边界，**新形式**出现。',
    body: '临界处，新的关系与几何生成；相变之后，历史写进记忆核 K(t)，沉淀为 H(t)。',
    note: '构造：超导与时空等是五步链的实例；具体判据、阈值与数值仍待推。',
    deepTitle: '历史被折叠进结构。',
    deepLine: '相变不抹掉过去，它把过去写进新结构。',
    formula: '相变锚 → K(t) → H(t)',
    formulaSub: '27 环从再生产走到锁定，是这条链的实例',
    points: ['临界处生成新的关系与几何', '历史 → 记忆核 → 沉淀结构', '超导 / 时空都是实例，不是证明'],
    tag: '构造 · 实例而非已证',
    gap: '未闭合：具体判据、阈值与数值',
  },
];

const INTRO = 480;
const STEP = 1080;
const STEPS_START = INTRO;
const CLOSING_START = INTRO + STEP * 5; // 5880
const TOTAL = 6480;
const TRACK_X = [178, 566, 960, 1354, 1742];

// ---------------------------------------------------------------------------
// 开场：五步链渐次点亮
// ---------------------------------------------------------------------------
const Intro = ({f}) => {
  const out = 1 - easeOutCubic(progress(f, 430, 478));
  return (
    <AbsoluteFill style={{opacity: out}}>
      <div style={{position: 'absolute', left: MARGIN_X, top: 132}}>
        <Kicker color={C.teal}>统一差异动力学 · 五步链</Kicker>
      </div>
      <div style={{position: 'absolute', left: MARGIN_X, top: 188, width: 1712}}>
        <KineticText text="差异，是**发动机**。" f={f} start={12} size={112} weight={800} accent={C.orange} accentBg={C.orangeSoft} stagger={3} underline />
      </div>
      <div style={{position: 'absolute', left: MARGIN_X, top: 344, width: 1500}}>
        <KineticText text="不是五个并列变量，是一条从差异走到结构的发生链。" f={f} start={52} size={38} weight={600} color={C.ink2} stagger={1.6} rise={14} />
      </div>
      {/* 五步链条：五个小场景依次点亮并保持呼吸 */}
      <div style={{position: 'absolute', left: MARGIN_X, top: 470, width: 1712, height: 380}}>
        <svg width={1712} height={380} viewBox="0 0 1712 380">
          <line x1={60} y1={190} x2={1652} y2={190} stroke="rgba(19,22,28,0.14)" strokeWidth={5} strokeDasharray="6 14" />
          {(() => {
            const lit = easeOutCubic(progress(f, 80, 330));
            return <line x1={60} y1={190} x2={60 + 1592 * lit} y2={190} stroke={C.orange} strokeWidth={6} strokeLinecap="round" opacity={0.8} />;
          })()}
          {STEPS.map((s, i) => {
            const x = 60 + (1592 / 4) * i;
            const p = easeOutBack(progress(f, 82 + i * 46, 106 + i * 46));
            const pin = easeOutCubic(progress(f, 82 + i * 46, 102 + i * 46));
            const t = (f - i * 20) / 60;
            return (
              <g key={s.id} opacity={pin}>
                <circle cx={x} cy={190} r={54 * p} fill={C.paperHi} stroke={s.color} strokeWidth={5} />
                <circle cx={x} cy={190} r={38 * p} fill={s.color} opacity={0.14 + 0.08 * Math.sin(t * 3 + i)} />
                <text x={x} y={202} textAnchor="middle" fontFamily={FONT_MATH} fontStyle="italic" fontSize={42} fontWeight={700} fill={s.color} opacity={pin}>{s.sym}</text>
                <text x={x} y={84} textAnchor="middle" fontFamily={FONT_MONO} fontSize={23} fill={s.color} letterSpacing="0.08em">{s.no}</text>
                <text x={x} y={300} textAnchor="middle" fontFamily={FONT_ZH} fontSize={30} fontWeight={800} fill={C.ink}>{s.name}</text>
                {/* 每步下方的小运动示意 */}
                <MiniStepIcon idx={i} x={x} y={350} f={f - 60 - i * 40} color={s.color} />
              </g>
            );
          })}
        </svg>
      </div>
      <div style={{position: 'absolute', left: MARGIN_X, top: 876, width: 1712}}>
        <KineticText text="下面，五步一步一步拆开。" f={f} start={320} size={46} weight={800} color={C.ink} accent={C.blue} stagger={1.8} />
      </div>
      <Footnote>构造读法 · 五步链：差异化 → 扩大化 → 平均化 → 危机化 → 相变 · 每一步的判据与数值仍待推与检验</Footnote>
    </AbsoluteFill>
  );
};

const MiniStepIcon = ({idx, x, y, f, color}) => {
  const t = f / 60;
  if (idx === 0) {
    return (
      <g>
        <circle cx={x - 34 - 6 * Math.sin(t * 2)} cy={y} r={7} fill={C.orange} />
        <circle cx={x + 34 + 6 * Math.sin(t * 2 + 1)} cy={y} r={7} fill={C.blue} />
        <line x1={x - 24} y1={y} x2={x + 24} y2={y} stroke={color} strokeWidth={3} strokeDasharray="4 5" />
      </g>
    );
  }
  if (idx === 1) {
    return (
      <g>
        <circle cx={x} cy={y} r={7} fill={color} />
        {[-38, 38].map((dx, k) => (
          <line key={k} x1={x} y1={y} x2={x + dx} y2={y + (k ? 10 : -10)} stroke={color} strokeWidth={3} strokeDasharray="4 5" strokeDashoffset={(-f * 1.4) % 18} />
        ))}
        <circle cx={x - 38} cy={y - 10} r={5} fill={C.blue} opacity={clamp01(t * 0.8)} />
        <circle cx={x + 38} cy={y + 10} r={5} fill={C.blue} opacity={clamp01(t * 0.8 - 0.3)} />
      </g>
    );
  }
  if (idx === 2) {
    return (
      <g>
        {[0, 1, 2, 3, 4].map(k => (
          <rect key={k} x={x - 44 + k * 18} y={y - 8 - (1 - clamp01(t * 0.8)) * (k % 2 ? 14 : -4)} width={10} height={22} rx={4} fill={color} opacity={0.8} />
        ))}
        <line x1={x - 50} y1={y + 8} x2={x + 50} y2={y + 8} stroke={C.ink} strokeWidth={2.4} />
      </g>
    );
  }
  if (idx === 3) {
    return (
      <g>
        <path d={`M ${x - 48} ${y + 14} Q ${x - 8} ${y - 24} ${x + 48} ${y + 16}`} fill="none" stroke={C.blue} strokeWidth={3.4} />
        <path d={`M ${x - 48} ${y + 16} Q ${x} ${y - 4} ${x + 48} ${y - 20}`} fill="none" stroke={C.orange} strokeWidth={3.4} />
        <circle cx={x + 6} cy={y + 2} r={5} fill={color} />
      </g>
    );
  }
  return (
    <g>
      {[0, 1, 2, 3, 4].map(k => {
        const a = -Math.PI / 2 + (k / 5) * Math.PI * 2 + t * 0.5;
        const px = x + 26 * Math.cos(a);
        const py = y + 18 * Math.sin(a);
        return (
          <g key={k}>
            {k < 4 ? <line x1={px} y1={py} x2={x + 26 * Math.cos(a + Math.PI * 0.4)} y2={y + 18 * Math.sin(a + Math.PI * 0.4)} stroke={color} strokeWidth={2.4} opacity={0.5} /> : null}
            <circle cx={px} cy={py} r={5} fill={color} />
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------------------
// 顶部步骤轨道
// ---------------------------------------------------------------------------
const StepTrack = ({f}) => {
  const cur = Math.min(4, Math.max(0, Math.floor((f - STEPS_START) / STEP)));
  const local = f - STEPS_START - cur * STEP;
  const seg = easeInOutCubic(progress(local, 40, 980));
  const x0 = TRACK_X[Math.max(0, cur - 1)];
  const x1 = TRACK_X[cur];
  const lineTo = cur === 0 ? TRACK_X[0] : lerp(x0, x1, seg);
  return (
    <svg width={1920} height={190} viewBox="0 0 1920 190" style={{position: 'absolute', left: 0, bottom: 72, zIndex: 5}}>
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
          <g key={s.id} opacity={op * clamp01(progress(f, STEPS_START - 20, STEPS_START + 20))}>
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

// ---------------------------------------------------------------------------
// 原有五套主动画（保留并延续）
// ---------------------------------------------------------------------------
const DiffVisual = ({lf, color}) => {
  const p = easeOutCubic(progress(lf, 30, 560));
  const t = lf / 60;
  const cx = 500;
  const cy = 280;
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
        {/* 钟表指针：两种不同的 τ */}
        <line x1={a.x} y1={a.y} x2={a.x + 22 * Math.cos(-Math.PI / 2 + t * 2.2)} y2={a.y + 22 * Math.sin(-Math.PI / 2 + t * 2.2)} stroke={C.white} strokeWidth={4} strokeLinecap="round" />
        <line x1={b.x} y1={b.y} x2={b.x + 22 * Math.cos(-Math.PI / 2 + t * 4.1)} y2={b.y + 22 * Math.sin(-Math.PI / 2 + t * 4.1)} stroke={C.white} strokeWidth={4} strokeLinecap="round" />
        <text x={a.x} y={a.y + 78} textAnchor="middle" fontFamily={FONT_MATH} fontStyle="italic" fontSize={30} fill={C.ink}>
          F<tspan baselineShift="sub" fontSize={18}>i</tspan>
        </text>
        <text x={b.x} y={b.y + 78} textAnchor="middle" fontFamily={FONT_MATH} fontStyle="italic" fontSize={30} fill={C.ink}>
          F<tspan baselineShift="sub" fontSize={18}>j</tspan>
        </text>
        <rect x={a.x + 30} y={cy - 10} width={gap} height={20} fill={color} opacity={0.22} rx={10} />
        <line x1={a.x + 30} y1={cy} x2={a.x + 30 + gap} y2={cy} stroke={color} strokeWidth={4} strokeDasharray="6 7" />
        <text x={cx} y={cy - 34} textAnchor="middle" fontFamily={FONT_MATH} fontSize={28} fill={color}>
          X_ij = {Math.round(gap * gap / 100)}
        </text>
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
  const p = easeOutCubic(progress(lf, 20, 560));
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
  const nShow = Math.max(1, Math.min(nodes.length, 1 + Math.floor(easeOutCubic(progress(lf, 50, 620)) * (nodes.length - 1) + 0.001)));
  const shown = nodes.slice(0, nShow);
  return (
    <svg width={1000} height={590} viewBox="0 0 1000 590">
      <defs>
        <radialGradient id="expGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={C.blue} stopOpacity="0.14" />
          <stop offset="100%" stopColor={C.blue} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={330 * easeOutCubic(progress(lf, 0, 640))} fill="url(#expGlow)" />
      {[110, 200, 290].map((r, i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={C.blue} strokeWidth={2} strokeDasharray={`3 12`} strokeDashoffset={(-lf * (0.6 + i * 0.25)) % 60} opacity={0.16 + 0.06 * i} />
      ))}
      {shown.map((nd, i) => {
        if (nd.parent < 0 || nd.parent >= shown.length) return null;
        const pa = shown[nd.parent];
        const on = clamp01((lf - (50 + i * 11)) / 30);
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
      {/* 沿多条边流动的支付脉冲 */}
      {shown.length > 4 ? [0, 1, 2].map(k => {
        const idx = 3 + ((Math.floor(lf / 30) + k * 5) % Math.min(18, shown.length - 3));
        const nd = nodes[Math.min(nodes.length - 1, idx)];
        const pa = nodes[Math.max(0, nd.parent)];
        const tt = ((lf / 30 + k * 0.33) % 1);
        return <g key={k}><circle cx={lerp(pa.x, nd.x, tt)} cy={lerp(pa.y, nd.y, tt)} r={7} fill={C.white} stroke={color} strokeWidth={4} /><circle cx={lerp(pa.x, nd.x, tt)} cy={lerp(pa.y, nd.y, tt)} r={14} fill={color} opacity={0.18} /></g>;
      }) : null}
      <rect x={710} y={40} width={250} height={96} rx={18} fill={C.white} stroke="rgba(19,22,28,0.18)" strokeWidth={2} />
      <text x={734} y={78} fontFamily={FONT_ZH} fontSize={22} fill={C.mute}>节点数 N</text>
      <text x={734} y={118} fontFamily={FONT_MONO} fontSize={40} fill={color}>{String(nShow).padStart(2, '0')} ↑</text>
      <rect x={64} y={480} width={360} height={58} rx={16} fill={C.orangeSoft} stroke={C.orange} strokeWidth={2} opacity={0.95} />
      <text x={88} y={517} fontFamily={FONT_ZH} fontSize={24} fill={C.ink}>每个新节点：E<tspan baselineShift="sub" fontSize={17}>j</tspan> ≤ R<tspan baselineShift="sub" fontSize={17}>i</tspan></text>
      <text x={500} y={570} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fill={C.ink2}>剩余驱动增殖 · 节点数扩大 · 关系网变密</text>
    </svg>
  );
};

const AverageVisual = ({lf, color}) => {
  const p = easeOutCubic(progress(lf, 20, 600));
  const offs = [-0.34, 0.26, -0.18, 0.38, -0.08, 0.14, -0.28, 0.06, 0.32, -0.22, 0.18];
  const n = offs.length;
  const xs = offs.map((_, i) => 78 + (i * (844 / (n - 1))));
  const baseY = 486;
  return (
    <svg width={1000} height={590} viewBox="0 0 1000 590">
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
            <circle cx={x} cy={126} r={18 + 2 * Math.sin(lf / 18 + i)} fill={col} opacity={1 - 0.86 * p} />
            <circle cx={x} cy={126} r={18 + 2 * Math.sin(lf / 18 + i)} fill={color} opacity={0.86 * p} />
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
      <text x={676} y={228} fontFamily={FONT_ZH} fontSize={23} fill={C.ink2}>谱集中 · 方差 ↓</text>
      <text x={676} y={264} fontFamily={FONT_ZH} fontSize={23} fill={C.ink2}>P(n=1) ↑ 消亡概率 ↑</text>
      <text x={500} y={554} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fill={C.ink2}>连接越密，平均化越快：差异被拉平</text>
    </svg>
  );
};

const CrisisVisual = ({lf, color}) => {
  const p = easeOutCubic(progress(lf, 10, 600));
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
  let cross = 0.9;
  for (let i = 50; i <= 100; i++) {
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
      <text x={128} y={150} fontFamily={FONT_ZH} fontSize={24} fill={color} opacity={inCrisis ? 1 : 0.45}>交点：追不上平均化</text>
      <g opacity={0.55}>
        {Array.from({length: 4}).map((_, r) =>
          Array.from({length: 5}).map((__, c) => (
            <circle key={`${r}-${c}`} cx={745 + c * 28} cy={156 + r * 28} r={7} fill={inCrisis ? color : C.mute} opacity={inCrisis ? 0.7 : 0.22} />
          ))
        )}
        <rect x={724} y={134} width={148} height={128} rx={16} fill="none" stroke={inCrisis ? color : 'rgba(19,22,28,0.2)'} strokeWidth={2.5} strokeDasharray="6 7" />
      </g>
      <text x={500} y={554} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fill={inCrisis ? color : C.ink2}>
        {inCrisis ? '增长率跌破平均化率 → 饱和、停滞、危机' : '差异增长率仍在平均化率之上'}
      </text>
    </svg>
  );
};

const TransitionVisual = ({lf, color}) => {
  const p = easeInOutCubic(progress(lf, 20, 520));
  const t = lf / 60;
  const cx = 500;
  const cy = 285;
  const oldOp = 1 - easeOutCubic(progress(lf, 170, 420));
  const newP = easeOutCubic(progress(lf, 200, 560));
  const verts = Array.from({length: 5}).map((_, i) => {
    const ang = -Math.PI / 2 + (i / 5) * Math.PI * 2 + 0.18;
    return {x: cx + 165 * Math.cos(ang), y: cy + 160 * Math.sin(ang), ang};
  });
  const pulse = 0.5 + 0.5 * Math.sin(t * 3.2);
  return (
    <svg width={1000} height={590} viewBox="0 0 1000 590">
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
      <circle cx={cx} cy={cy} r={30 + 260 * easeOutCubic(progress(lf, 180, 620))} fill="none" stroke={color} strokeWidth={3} opacity={0.36 * (1 - progress(lf, 380, 700))} />
      <circle cx={cx} cy={cy} r={30 + 180 * easeOutCubic(progress(lf, 220, 660))} fill="none" stroke={color} strokeWidth={2} opacity={0.26 * (1 - progress(lf, 420, 720))} />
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

// ---------------------------------------------------------------------------
// 每步第二阶段：机制放大示意（第二层动画）
// ---------------------------------------------------------------------------
const DeepVisual = ({idx, lf, color}) => {
  const t = lf / 60;
  const p = easeOutCubic(progress(lf, 0, 60));
  const W = 1000;
  const H = 590;
  const common = {width: W, height: H, viewBox: `0 0 ${W} ${H}`};
  if (idx === 0) {
    // 两个频率合成拍频：差频 = X
    const pts = [];
    for (let i = 0; i <= 120; i++) {
      const x = 80 + i * 7;
      const y = 310 + 58 * Math.sin(i * 0.11 + t * 2.4) + 30 * Math.sin(i * 0.19 - t * 3.8);
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    const ptsA = [];
    const ptsB = [];
    for (let i = 0; i <= 120; i++) {
      const x = 80 + i * 7;
      ptsA.push(`${x.toFixed(1)},${(470 + 26 * Math.sin(i * 0.11 + t * 2.4)).toFixed(1)}`);
      ptsB.push(`${x.toFixed(1)},${(520 + 26 * Math.sin(i * 0.19 - t * 3.8)).toFixed(1)}`);
    }
    return (
      <svg {...common}>
        <text x={80} y={132} fontFamily={FONT_MATH} fontSize={27} fill={color}>F_i = 1/τ_i ， F_j = 1/τ_j</text>
        <line x1={80} y1={310} x2={920} y2={310} stroke="rgba(19,22,28,0.18)" strokeWidth={2} strokeDasharray="4 10" />
        <polyline points={pts.join(' ')} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" />
        <polyline points={ptsA.join(' ')} fill="none" stroke={C.orange} strokeWidth={4} opacity={0.8} />
        <polyline points={ptsB.join(' ')} fill="none" stroke={C.blue} strokeWidth={4} opacity={0.8} />
        <text x={900} y={474} textAnchor="end" fontFamily={FONT_ZH} fontSize={20} fill={C.orange}>节点 i</text>
        <text x={900} y={528} textAnchor="end" fontFamily={FONT_ZH} fontSize={20} fill={C.blue}>节点 j</text>
        <rect x={620} y={112} width={290} height={88} rx={18} fill={C.orangeSoft} stroke={C.orange} strokeWidth={2.5} />
        <text x={644} y={148} fontFamily={FONT_ZH} fontSize={21} fill={C.ink2}>读数差（示意）</text>
        <text x={644} y={184} fontFamily={FONT_MONO} fontSize={34} fill={C.orange}>X_ij = {Math.round(120 + 60 * (0.5 + 0.5 * Math.sin(t * 2)))}</text>
        <text x={80} y={568} fontFamily={FONT_ZH} fontSize={22} fill={C.mute}>示意：不同节律叠加出拍频 · 非按比例</text>
      </svg>
    );
  }
  if (idx === 1) {
    // 剩余池 → 支付 → 新节点链式反应
    const chain = [0, 1, 2, 3, 4, 5, 6];
    const grow = (lf / 60) * 0.75;
    return (
      <svg {...common}>
        <rect x={80} y={150} width={330} height={44} rx={22} fill="rgba(19,22,28,0.10)" />
        <rect x={80} y={150} width={330 * (0.35 + 0.3 * Math.abs(Math.sin(t * 1.6)))} height={44} rx={22} fill={C.orange} opacity={0.85} />
        <text x={96} y={130} fontFamily={FONT_ZH} fontSize={22} fill={C.ink2}>节点 i 的剩余 R_i^H</text>
        <rect x={560} y={150} width={260} height={44} rx={22} fill="rgba(19,22,28,0.10)" />
        <rect x={560} y={150} width={260 * clamp01(0.4 + 0.4 * Math.sin(t * 1.6 + 1))} height={44} rx={22} fill={C.blue} opacity={0.85} />
        <text x={576} y={130} fontFamily={FONT_ZH} fontSize={22} fill={C.ink2}>新节点代价 E_j</text>
        <text x={480} y={140} textAnchor="middle" fontFamily={FONT_MATH} fontSize={26} fill={C.ink2}>E_j ≤ R_i^H ?</text>
        {chain.slice(1).map((k, i) => {
          const on = clamp01(grow * 3 - i * 0.34);
          const x = 90 + i * 108;
          const y = 360 + 30 * Math.sin(i * 1.1);
          const px = 90 + (i - 1) * 108;
          const py = 360 + 30 * Math.sin((i - 1) * 1.1);
          return (
            <g key={k} opacity={on}>
              <line x1={px} y1={py} x2={lerp(px, x, on)} y2={lerp(py, y, on)} stroke={C.blue} strokeWidth={4} opacity={0.55} />
              <circle cx={x} cy={y} r={16} fill={C.blue} />
              <circle cx={lerp(px, x, (t * 0.7 + i * 0.2) % 1)} cy={lerp(py, y, (t * 0.7 + i * 0.2) % 1)} r={5} fill={C.white} opacity={0.9} />
            </g>
          );
        })}
        <circle cx={90} cy={360} r={20} fill={C.orange} />
        <text x={90} y={420} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.ink2}>i</text>
        <text x={900} y={340} textAnchor="end" fontFamily={FONT_MATH} fontSize={30} fill={C.blue}>N ↑</text>
        <text x={80} y={568} fontFamily={FONT_ZH} fontSize={22} fill={C.mute}>示意：局部支付门槛驱动的链式增殖 · 参数待推</text>
      </svg>
    );
  }
  if (idx === 2) {
    // 直方图收窄 + 均值线
    const bars = [0.25, 0.7, 0.5, 0.9, 0.4, 0.62, 0.32, 0.78, 0.55, 0.45, 0.68, 0.38];
    const narrow = 0.18 + 0.82 * (1 - easeOutCubic(progress(lf, 20, 220)));
    return (
      <svg {...common}>
        <line x1={80} y1={430} x2={920} y2={430} stroke="rgba(19,22,28,0.3)" strokeWidth={2.5} />
        {bars.map((b, i) => {
          const h = 40 + (270 * (0.5 + (b - 0.5) * narrow));
          return <rect key={i} x={92 + i * 68} y={430 - h} width={46} height={h} rx={10} fill={i % 2 ? C.teal : C.blue} opacity={0.72} />;
        })}
        <line x1={80} y1={220} x2={920} y2={220} stroke={C.orange} strokeWidth={4} strokeDasharray="12 8" />
        <text x={900} y={204} textAnchor="end" fontFamily={FONT_ZH} fontSize={24} fill={C.orange}>均值</text>
        <rect x={596} y={458} width={324} height={86} rx={18} fill={C.tealSoft} stroke={C.teal} strokeWidth={2.5} />
        <text x={620} y={492} fontFamily={FONT_ZH} fontSize={22} fill={C.ink2}>方差 ↓ · P(n=1) ↑</text>
        <text x={620} y={526} fontFamily={FONT_ZH} fontSize={22} fill={C.teal}>收窄的是利润率分布</text>
        <text x={80} y={568} fontFamily={FONT_ZH} fontSize={22} fill={C.mute}>示意：连接越密，平均化越快 · 不是频率被平均</text>
      </svg>
    );
  }
  if (idx === 3) {
    // 两条曲线赛跑：增长率先高后落，平均率持续追上，交点是危险信号
    const x0 = 100;
    const x1 = 900;
    const y0 = 470;
    const y1 = 180;
    const growth = tt => 0.86 * (1 - Math.exp(-3.4 * Math.min(tt, 0.9))) * (1 - 0.42 * tt);
    const average = tt => 0.14 + 0.58 * tt;
    let cross = 0.9;
    for (let i = 50; i <= 100; i++) {
      const tt = i / 100;
      if (growth(tt) < average(tt)) { cross = tt; break; }
    }
    const prog = easeOutCubic(progress(lf, 10, 300));
    const upto = Math.min(1, prog * 1.02);
    const toXY = (tt, v) => [x0 + (x1 - x0) * tt, y0 - (y0 - y1) * v];
    const makeCurve = (fn, u) => {
      const pts = [];
      for (let i = 0; i <= 70; i++) {
        const tt = (i / 70) * u;
        const [x, y] = toXY(tt, fn(tt));
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
      return pts.join(' ');
    };
    const [gx, gy] = toXY(upto, growth(upto));
    const [ax, ay] = toXY(upto, average(upto));
    const [ix, iy] = toXY(cross, average(cross));
    const inCrisis = upto > cross;
    return (
      <svg {...common}>
        <text x={80} y={144} fontFamily={FONT_MATH} fontSize={26} fill={color}>dX/dt = 增殖 − 平均（示意）</text>
        <line x1={x0} y1={y0} x2={x1} y2={y0} stroke="rgba(19,22,28,0.3)" strokeWidth={2.5} />
        <line x1={x0} y1={y0} x2={x0} y2={y1} stroke="rgba(19,22,28,0.3)" strokeWidth={2.5} />
        {inCrisis ? <rect x={ix} y={y1} width={x1 - ix} height={y0 - y1} fill={color} opacity={0.08} /> : null}
        <line x1={ix} y1={y1} x2={ix} y2={y0} stroke={color} strokeWidth={3} strokeDasharray="6 8" />
        <polyline points={makeCurve(growth, upto)} fill="none" stroke={C.blue} strokeWidth={6} strokeLinecap="round" />
        <polyline points={makeCurve(average, upto)} fill="none" stroke={C.orange} strokeWidth={6} strokeLinecap="round" />
        <circle cx={gx} cy={gy} r={10} fill={C.blue} />
        <circle cx={ax} cy={ay} r={10} fill={C.orange} />
        <circle cx={ix} cy={iy} r={13 + 4 * Math.sin(lf / 12)} fill="none" stroke={color} strokeWidth={3} opacity={inCrisis ? 1 : 0.35} />
        <text x={x1} y={y1 - 10} textAnchor="end" fontFamily={FONT_ZH} fontSize={21} fill={C.blue}>差异增长</text>
        <text x={x1} y={y1 + 18} textAnchor="end" fontFamily={FONT_ZH} fontSize={21} fill={C.orange}>平均化</text>
        <text x={Math.min(ix + 16, 760)} y={y0 - 24} fontFamily={FONT_ZH} fontSize={22} fill={color} opacity={inCrisis ? 1 : 0.4}>交点：斜率反转</text>
        <text x={80} y={574} fontFamily={FONT_ZH} fontSize={20} fill={C.mute}>示意：交点之后进入饱和区 · 判据与阈值待推</text>
      </svg>
    );
  }
  // idx 4: 相变锚 + K(t) 曲线 + 历史折叠
  const pts = [];
  for (let i = 0; i <= 100; i++) {
    const x = 420 + i * 4.6;
    const y = 300 - 60 * Math.exp(-i * 0.03) * Math.cos(i * 0.22 - t * 2);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return (
    <svg {...common}>
      {[0, 1, 2].map(k => (
        <g key={k}>
          <rect x={80 + k * 120} y={180} width={92} height={92} rx={20} fill={k === 2 ? C.violetSoft : C.paperHi} stroke={k === 2 ? C.violet : 'rgba(19,22,28,0.25)'} strokeWidth={2.5} />
          <text x={126 + k * 120} y={222} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fontWeight={700} fill={C.ink}>{['旧格点', '锚出现', 'K(t)'][k]}</text>
          <text x={126 + k * 120} y={250} textAnchor="middle" fontFamily={FONT_MONO} fontSize={16} fill={C.mute}>{['lock', 'anchor', 'memory'][k]}</text>
          {k < 2 ? <path d={`M ${180 + k * 120} 226 L ${192 + k * 120} 226`} stroke={C.ink2} strokeWidth={4} strokeLinecap="round" /> : null}
        </g>
      ))}
      <polyline points={pts.join(' ')} fill="none" stroke={C.violet} strokeWidth={5} strokeLinecap="round" />
      <line x1={420} y1={300} x2={900} y2={300} stroke="rgba(19,22,28,0.2)" strokeWidth={2} strokeDasharray="4 9" />
      <text x={660} y={372} textAnchor="middle" fontFamily={FONT_ZH} fontSize={23} fill={C.ink2}>记忆核 K(t)：历史不是被抹掉，是被折叠</text>
      <text x={80} y={568} fontFamily={FONT_ZH} fontSize={22} fill={C.mute}>示意：具体判据与阈值未推，图示只表达“历史写进结构”</text>
    </svg>
  );
};

// ---------------------------------------------------------------------------
// 收束
// ---------------------------------------------------------------------------
const Closing = ({f}) => {
  const lf = f - CLOSING_START;
  const pin = easeOutCubic(progress(lf, 0, 30));
  return (
    <AbsoluteFill style={{opacity: pin}}>
      <div style={{position: 'absolute', left: MARGIN_X, top: 120, width: 1712}}>
        <Kicker color={C.teal}>五步链 · 不是一条循环论证</Kicker>
      </div>
      <div style={{position: 'absolute', left: MARGIN_X, top: 172, width: 1712}}>
        <KineticText text="是一条路，**不是一套已完成的答案**。" f={lf} start={10} size={80} weight={800} accent={C.orange} accentBg={C.orangeSoft} stagger={2.4} />
      </div>
      <div style={{position: 'absolute', left: MARGIN_X, top: 310, width: 1712, display: 'flex', gap: 24}}>
        {STEPS.map((s, i) => {
          const a = easeOutBack(progress(lf, 50 + i * 26, 76 + i * 26));
          const pin2 = easeOutCubic(progress(lf, 50 + i * 26, 72 + i * 26));
          return (
            <div key={s.id} style={{flex: 1, background: 'rgba(255,252,244,0.78)', border: `2.5px solid ${s.color}`, borderRadius: 24, padding: '22px 22px 20px', opacity: pin2, transform: `translateY(${((1 - pin2) * 30).toFixed(1)}px) scale(${(0.92 + 0.08 * a).toFixed(3)})`, boxShadow: '6px 6px 0 rgba(19,22,28,0.06)'}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <span style={{fontFamily: FONT_MONO, fontSize: 24, color: s.color, fontWeight: 700}}>{s.no}</span>
                <span style={{fontFamily: FONT_MATH, fontStyle: 'italic', fontSize: 38, color: s.color, fontWeight: 700}}>{s.sym}</span>
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 36, fontWeight: 800, marginTop: 8}}>{s.name}</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 22, color: C.ink2, lineHeight: 1.45, marginTop: 8}}>{s.deepLine}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: MARGIN_X, top: 690, width: 1712}}>
        <div style={{fontFamily: FONT_ZH, fontSize: 40, fontWeight: 800, color: C.ink, ...enterUp(lf, 190, 24)}}>
          接下来：看看这条链，怎样遇到 <span style={{color: C.blue}}>算术张量几何</span>。
        </div>
        <div style={{marginTop: 20, display: 'flex', gap: 18, ...enterUp(lf, 226, 24)}}>
          <Tag f={lf} start={230} color={C.teal}>每一步都留缺口</Tag>
          <Tag f={lf} start={246} color={C.orange} rotate={2}>每一步都可检验</Tag>
          <Tag f={lf} start={262} color={C.violet} rotate={-2}>构造 ≠ 已证</Tag>
        </div>
      </div>
      <Footnote>构造读法 · 五步链：差异化 → 扩大化 → 平均化 → 危机化 → 相变 · 每一步的判据与数值仍待推与检验</Footnote>
    </AbsoluteFill>
  );
};

function enterUp(f, start, dur = 20) {
  const p = easeOutCubic(progress(f, start, start + dur));
  return {opacity: p, transform: `translateY(${((1 - p) * 22).toFixed(1)}px)`};
}

// ---------------------------------------------------------------------------
// 主场景
// ---------------------------------------------------------------------------
export const DiffDynamicsScene = ({frame}) => {
  const f = frame;
  if (f < INTRO) return <Intro f={f} />;
  if (f >= CLOSING_START) return <Closing f={f} />;
  const cur = Math.min(4, Math.floor((f - STEPS_START) / STEP));
  const lf = f - STEPS_START - cur * STEP;
  const s = STEPS[cur];
  const panelOp = 0.35 + 0.65 * easeOutCubic(progress(lf, 0, 18));
  const inA = 1 - easeOutCubic(progress(lf, 550, 600));
  const inB = easeOutCubic(progress(lf, 580, 630));
  const outAll = 1 - easeOutCubic(progress(lf, 1040, 1080));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', right: MARGIN_X, top: 128, ...enterUp(f, STEPS_START, 26)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <SchematicBadge f={lf} start={20} text="示意 · 构造读法" color={s.color} />
        </div>
      </div>
      {/* 左侧动画面板 */}
      <Panel style={{left: MARGIN_X, top: 230, width: 1000, height: 590, overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, opacity: panelOp * outAll}}>
          <div style={{position: 'absolute', inset: 0, opacity: inA}}>
            {cur === 0 ? <DiffVisual lf={lf} color={s.color} /> : null}
            {cur === 1 ? <ExpandVisual lf={lf} color={s.color} /> : null}
            {cur === 2 ? <AverageVisual lf={lf} color={s.color} /> : null}
            {cur === 3 ? <CrisisVisual lf={lf} color={s.color} /> : null}
            {cur === 4 ? <TransitionVisual lf={lf} color={s.color} /> : null}
          </div>
          <div style={{position: 'absolute', inset: 0, opacity: inB}}>
            <DeepVisual idx={cur} lf={lf - 600} color={s.color} />
          </div>
        </div>
        {/* 左上角步骤序号 */}
        <div style={{position: 'absolute', left: 30, top: 24, display: 'flex', alignItems: 'baseline', gap: 14, zIndex: 3, background: 'rgba(255,252,244,0.86)', padding: '4px 14px 4px 10px', borderRadius: 12}}>
          <span style={{fontFamily: FONT_MONO, fontSize: 36, color: s.color, letterSpacing: '0.06em'}}>{s.no}</span>
          <span style={{fontFamily: FONT_ZH, fontSize: 26, fontWeight: 700, color: C.ink, letterSpacing: '0.1em'}}>{s.name}</span>
        </div>
        {/* 第二阶段标题条 */}
        <div style={{position: 'absolute', left: 30, top: 78, zIndex: 3, opacity: inB, transform: `translateX(${((1 - inB) * -18).toFixed(1)}px)`}}>
          <span style={{fontFamily: FONT_ZH, fontSize: 21, fontWeight: 700, color: C.mute, letterSpacing: '0.08em'}}>放大看 · {s.deepTitle}</span>
        </div>
      </Panel>

      {/* 右侧文案：A 大字宣言 → B 公式/判据/缺口 */}
      <div style={{position: 'absolute', left: 1160, top: 222, width: 656, height: 620}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: '100%', opacity: inA * panelOp, transform: `translateY(${((1 - easeOutCubic(progress(lf, 0, 26))) * 26).toFixed(1)}px)`}}>
          <div style={{fontFamily: FONT_ZH, fontSize: 28, color: s.color, fontWeight: 700, letterSpacing: '0.12em', marginBottom: 14}}>
            STEP {s.no} / 05
          </div>
          <KineticText text={s.big} f={lf} start={24} size={54} weight={800} accent={s.color} accentBg={`${s.color}22`} stagger={2.2} lineHeight={1.18} />
          <div style={{width: 78, height: 7, background: s.color, marginTop: 24, marginBottom: 20, borderRadius: 4, transformOrigin: 'left center', transform: `scaleX(${easeOutCubic(progress(lf, 70, 120)).toFixed(3)})`}} />
          <div style={{fontFamily: FONT_ZH, fontSize: 29, lineHeight: 1.62, color: C.ink2, opacity: easeOutCubic(progress(lf, 110, 160))}}>{s.body}</div>
          <div style={{marginTop: 22, opacity: easeOutCubic(progress(lf, 190, 240))}}>
            <Tag f={lf} start={195} color={s.color} rotate={-1.5} size={22}>{s.tag}</Tag>
          </div>
        </div>

        <div style={{position: 'absolute', left: 0, top: 0, width: '100%', opacity: inB * outAll}}>
          <div style={{fontFamily: FONT_ZH, fontSize: 28, color: s.color, fontWeight: 700, letterSpacing: '0.12em', marginBottom: 12}}>
            机制放大镜 · STEP {s.no}
          </div>
          <KineticText text={s.deepTitle} f={lf} start={600} size={58} weight={800} accent={s.color} accentBg={`${s.color}22`} stagger={2.4} />
          <div style={{fontFamily: FONT_ZH, fontSize: 26, color: C.ink2, marginTop: 12, lineHeight: 1.5, ...enterUp(lf, 650, 22)}}>{s.deepLine}</div>
          <div style={{marginTop: 18, background: 'rgba(255,253,248,0.86)', border: `2.5px solid ${s.color}`, borderRadius: 18, padding: '14px 18px', ...enterUp(lf, 675, 22)}}>
            <div style={{fontFamily: FONT_MATH, fontSize: 30, color: C.ink, fontWeight: 600}}>{s.formula}</div>
            <div style={{fontFamily: FONT_ZH, fontSize: 20, color: C.mute, marginTop: 6}}>{s.formulaSub}</div>
          </div>
          <div style={{marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8}}>
            {s.points.map((pt, i) => (
              <div key={i} style={{display: 'flex', alignItems: 'flex-start', gap: 10, ...enterUp(lf, 700 + i * 30, 20)}}>
                <span style={{width: 10, height: 10, borderRadius: 99, background: s.color, marginTop: 11, flexShrink: 0}} />
                <span style={{fontFamily: FONT_ZH, fontSize: 25, color: C.ink, lineHeight: 1.45}}>{pt}</span>
              </div>
            ))}
          </div>
          <div style={{marginTop: 14, padding: '10px 14px', borderRadius: 14, background: C.orangeSoft, border: `2px dashed ${C.orange}`, fontFamily: FONT_ZH, fontSize: 21, color: C.ink2, ...enterUp(lf, 810, 20)}}>
            {s.gap}
          </div>
        </div>
      </div>

      <StepTrack f={f} />
      <Footnote>构造读法 · 五步链：差异化 → 扩大化 → 平均化 → 危机化 → 相变 · 每一步的判据与数值仍待推与检验</Footnote>
    </AbsoluteFill>
  );
};