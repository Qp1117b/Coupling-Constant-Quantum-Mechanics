// 《图景》v3 · 第一幕（节点弦本体）与第二幕（节点弦的差异动力学全流程）。
// 每镜内部分相位；公式用 KaTeX；图形用 SVG。
import React, {useMemo} from 'react';
import {C, F, W, H} from '../theme';
import {rnd} from '../lib/anim';
import {Scene, Svg, Formula, Node, Edge, Panel, Label, seg, segE, steps, lerp, clamp, sm, TAU} from './cine2base';

// —— 弦 ——
const StringLine = ({x0, x1, y0, amp, freq, t, mode = 1, color, width = 3.2, opacity = 1, glow = true}) => {
  const pts = [];
  for (let i = 0; i <= 160; i++) {
    const u = i / 160;
    pts.push(`${(x0 + (x1 - x0) * u).toFixed(1)},${(y0 + amp * Math.sin(Math.PI * mode * u) * Math.cos(TAU * freq * t)).toFixed(1)}`);
  }
  const s = pts.join(' ');
  return (
    <g opacity={opacity}>
      {glow ? <polyline points={s} fill="none" stroke={color} strokeWidth={width * 3.6} opacity={0.1} /> : null}
      <polyline points={s} fill="none" stroke={color} strokeWidth={width} />
    </g>
  );
};

const SourceEnd = ({x, y, accent, r = 42, pulse = 0}) => (
  <g>
    <circle cx={x} cy={y} r={r + 24 + 8 * pulse} fill="none" stroke={accent} strokeOpacity={0.22} strokeWidth={2} />
    <circle cx={x} cy={y} r={r} fill={C.bg0} stroke={accent} strokeWidth={3} />
    <circle cx={x} cy={y} r={r * 0.6} fill={accent} opacity={0.2} />
    <circle cx={x} cy={y} r={r * 0.26} fill={accent} />
  </g>
);

// ============ 幕一 · 节点弦本体 ============

// 1. 定义：𝔰 = (v; Ê, F̂)；单端振源；弦长 ↔ 固有代价
export const NsDef = ({b, f, d, accent}) => {
  const t = f / 60;
  const x0 = 360;
  const x1 = 1120;
  const y0 = 340;
  const [p1, p2, p3, p4] = steps(f, d, 4, 0.08, 0.85);
  const draw = segE(f, d, 0.0, 0.14);
  const brace = segE(f, d, 0.62, 0.85);
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <line x1={x0} y1={y0} x2={lerp(x0, x1, draw)} y2={y0} stroke={accent} strokeWidth={2} opacity={draw < 1 ? 0.9 : 0} />
        {draw >= 1 ? (
          <>
            <StringLine x0={x0} x1={x1} y0={y0} amp={100} freq={0.8} t={t} color={accent} />
            <StringLine x0={x0} x1={x1} y0={y0} amp={40} freq={1.2} t={t} mode={2} color={C.cyan} width={2} opacity={0.4} glow={false} />
          </>
        ) : null}
        <g opacity={draw}>
          <SourceEnd x={x0} y={y0} accent={accent} pulse={Math.sin(t * 4)} />
          <circle cx={x1} cy={y0} r={22} fill={C.bg0} stroke={C.dim} strokeWidth={2} strokeDasharray="5 5" />
          <Label x={x0 - 70} y={y0 + 96} s="振动源（节点端）" color={C.ink} size={28} />
          <Label x={x1 - 90} y={y0 + 96} s="另一端不另设振源" color={C.dim} size={24} />
        </g>
        <g opacity={brace}>
          <path d={`M ${x0} ${y0 + 150} L ${x0} ${y0 + 170} L ${x1} ${y0 + 170} L ${x1} ${y0 + 150}`} fill="none" stroke={C.gold} strokeWidth={2} />
          <Label x={(x0 + x1) / 2 - 130} y={y0 + 210} s="弦长 ↔ 固有代价（模型参数）" color={C.gold} size={26} />
        </g>
      </Svg>
      <Formula s="\mathfrak{s}=(v;\ \hat E_v,\ \hat F_v)" x={1200} y={190} size={44} color={C.ink} p={p1} />
      <Formula s="E_i=hF_i" x={1200} y={300} size={42} color={C.gold} p={p2} />
      <Formula s="\tau_i=\frac{1}{F_i}" x={1200} y={400} size={40} color={C.cyan} p={p3} />
      <Formula s="L_i^{\text{固有}}=\frac{c}{F_i}\ \ (\text{已确定数据})" x={1200} y={500} size={32} color={C.dim} p={p4} />
    </Scene>
  );
};

// 2. 因果边：主动边（发出，付出记负）／被动边（接收，获得记正）
export const NsEdges = ({b, f, d, accent}) => {
  const t = f / 60;
  const cx = 760;
  const cy = 400;
  const pA = segE(f, d, 0.1, 0.35);
  const pB = segE(f, d, 0.35, 0.6);
  const pF = segE(f, d, 0.5, 0.9);
  const flowOn = seg(f, d, 0.6, 0.7);
  const outs = [
    {x: 1180, y: 210, label: '前向边 i→j', sub: '支付 E_j'},
    {x: 1220, y: 590, label: '回边 i→t', sub: '支付 E_t'},
  ];
  const ins = [
    {x: 360, y: 220, label: '前向获得', sub: ''},
    {x: 340, y: 580, label: '回边获得', sub: ''},
  ];
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        {outs.map((o, i) => (
          <g key={`o${i}`}>
            <Edge x1={cx + 30} y1={cy - 20 + i * 40} x2={o.x - 26} y2={o.y} color={C.gold} p={pA} flow={flowOn} t={t + i * 0.4} label={o.label} labelDy={-16} />
            <Node x={o.x} y={o.y} r={24} color={C.gold} pulse={0.5 + 0.5 * Math.sin(t * 2 + i)} o={pA} />
            <Label x={o.x - 60} y={o.y + 62} s={o.sub} color={C.dim} size={24} o={pA} />
          </g>
        ))}
        {ins.map((o, i) => (
          <g key={`i${i}`}>
            <Edge x1={o.x + 26} y1={o.y} x2={cx - 30} y2={cy - 20 + i * 40} color={C.cyan} p={pB} flow={flowOn} t={t + i * 0.3} label={o.label} labelDy={-16} />
            <Node x={o.x} y={o.y} r={24} color={C.cyan} pulse={0.5 + 0.5 * Math.sin(t * 2 + i + 1)} o={pB} />
          </g>
        ))}
        <Node x={cx} y={cy} r={44} color={accent} label="i" pulse={0.5 + 0.5 * Math.sin(t * 3)} />
        <Label x={cx - 40} y={cy + 100} s="节点弦" color={C.ink} size={28} />
        <g opacity={pF}>
          <Panel x={1320} y={180} width={460} height={230} stroke={`${C.gold}55`} />
          <Label x={1350} y={230} s="主动边：发出，付出（记负）" color={C.gold} size={28} />
          <Label x={1350} y={290} s="被动边：接收，获得（记正）" color={C.cyan} size={28} />
          <Label x={1350} y={350} s="向量，可多条；不属节点弦定义" color={C.dim} size={24} />
        </g>
      </Svg>
      <Formula s="E_{i\to j}=E_j,\qquad E_{i\to t}=\min(E_t,\ P_i)" x={1300} y={450} size={30} color={C.ink} p={pF} />
    </Scene>
  );
};

// 3. 两套本征谱：频率谱（正整数）与能量谱；长度、固有时取倒数像
export const NsSpectra = ({b, f, d, accent}) => {
  const t = f / 60;
  const n = 14;
  const [p1, p2, p3, p4] = steps(f, d, 4, 0.04, 0.8);
  const x0 = 280;
  const bw = 74;
  const rho = (i) => 0.25 + 0.75 * Math.exp(-Math.pow((i - 5) / 3.2, 2));
  const E = (i) => 0.35 + 0.55 * Math.abs(Math.sin(i * 0.9 + 0.4));
  const flick = 0.6 + 0.4 * Math.sin(t * 6);
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <Label x={150} y={250} s="F" color={C.gold} size={40} family={F.label} o={p1} />
        <Label x={150} y={450} s="E" color={C.cyan} size={40} family={F.label} o={p2} />
        <Label x={150} y={650} s="1/E" color={C.dim} size={30} family={F.label} o={p3} />
        {Array.from({length: n}, (_, i) => {
          const x = x0 + i * bw;
          const hF = rho(i) * 100 * p1;
          const hE = E(i) * 100 * p2;
          const hL = Math.min(75, (1 / (0.4 + E(i))) * 50) * p3;
          const fl = i === 5 ? flick : 1;
          return (
            <g key={i}>
              <rect x={x} y={280 - hF} width={bw * 0.62} height={hF} fill={i === 0 ? C.verm : C.gold} opacity={0.85 * fl} rx={3} />
              <text x={x + bw * 0.31} y={302} textAnchor="middle" fill={C.faint} fontFamily={F.label} fontSize={20} opacity={p1}>
                {i + 1}
              </text>
              <rect x={x} y={480 - hE} width={bw * 0.62} height={hE} fill={C.cyan} opacity={0.8 * p2} rx={3} />
              <rect x={x} y={680 - hL} width={bw * 0.62} height={hL} fill={C.dim} opacity={0.55 * p3} rx={3} />
            </g>
          );
        })}
        <line x1={x0 - 10} y1={280} x2={x0 + n * bw} y2={280} stroke={C.line} strokeWidth={1.4} opacity={p1} />
        <line x1={x0 - 10} y1={480} x2={x0 + n * bw} y2={480} stroke={C.line} strokeWidth={1.4} opacity={p2} />
        <line x1={x0 - 10} y1={680} x2={x0 + n * bw} y2={680} stroke={C.line} strokeWidth={1.4} opacity={p3} />
        <Label x={x0} y={165} s="频率本征谱：正整数（根 F=1）" color={C.gold} size={26} o={p1} />
        <Label x={x0} y={365} s="能量本征谱：产出读 P" color={C.cyan} size={26} o={p2} />
        <Label x={x0} y={585} s="长度像 L=hc/P（倒数像，不独立成谱）" color={C.dim} size={24} o={p3} />
        <Label x={x0 + 5 * bw + 40} y={120} s="涨落谱 ρ(m) 只在频率与固有时" color={C.ink} size={24} o={p4} />
      </Svg>
      <Formula s="F_{\rm root}=1,\qquad F_j\in\mathbb{Z}_{>0}" x={1340} y={200} size={30} color={C.gold} p={p1} />
      <Formula s="P_i\in\operatorname{Spec}(E)" x={1340} y={400} size={30} color={C.cyan} p={p2} />
      <Formula s="L_i=\frac{hc}{P_i},\qquad \tau_i=\frac{1}{F_i}" x={1340} y={560} size={30} color={C.dim} p={p3} />
    </Scene>
  );
};

// 4. 两对共轭
export const NsConj = ({b, f, d, accent}) => {
  const t = f / 60;
  const [p1, p2, p3] = steps(f, d, 3, 0.05, 0.8);
  const panel = (ox, la, lb, col, ph, p) => {
    const u = 0.5 + 0.5 * Math.sin(t * 0.8 + ph);
    const x = lerp(0.35, 1.0, u);
    const y = 1 / x;
    const hyp = [];
    for (let i = 0; i <= 80; i++) {
      const xx = 0.35 + (i / 80) * 0.65;
      hyp.push([ox + xx * 360, 330 - (1 / xx - 1) * 200]);
    }
    const px = ox + x * 360;
    const py = 330 - (y - 1) * 200;
    return (
      <g opacity={p}>
        <line x1={ox} y1={330} x2={ox + 400} y2={330} stroke={C.line} strokeWidth={1.4} />
        <line x1={ox} y1={330} x2={ox} y2={110} stroke={C.line} strokeWidth={1.4} />
        <polyline points={hyp.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')} fill="none" stroke={col} strokeWidth={2.4} opacity={0.8} />
        <line x1={ox} y1={330} x2={px} y2={330} stroke={col} strokeWidth={7} opacity={0.85} />
        <line x1={ox} y1={330} x2={ox} y2={py} stroke={C.cyan} strokeWidth={7} opacity={0.85} />
        <circle cx={px} cy={py} r={11} fill={C.ink} />
        <circle cx={px} cy={py} r={24} fill="none" stroke={col} strokeOpacity={0.35} />
        <Label x={ox + 300} y={372} s={la} color={col} size={34} family={F.label} />
        <Label x={ox - 50} y={160} s={lb} color={C.cyan} size={34} family={F.label} />
      </g>
    );
  };
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        {panel(300, 'L', 'F', C.gold, 0, p1)}
        {panel(1120, 'E', 'T', C.violet, 1.6, p2)}
        <line x1={960} y1={150} x2={960} y2={620} stroke={C.line} strokeWidth={1} />
      </Svg>
      <Formula s="[\hat L,\hat F]=ic\ \Rightarrow\ \Delta L\,\Delta F\ge \frac{c}{2}" x={250} y={420} size={30} color={C.gold} p={p1} />
      <Formula s="[\hat E,\hat T]=i\hbar\ \Rightarrow\ \Delta E\,\Delta T\ge \frac{\hbar}{2}" x={1070} y={420} size={30} color={C.violet} p={p2} />
      <Formula
        s="\text{固有层取等：}E=hF,\ \tau=1/F\qquad \text{谱层只作倒数像，不写 }\hat L=c/\hat F"
        x={250}
        y={560}
        size={28}
        color={C.dim}
        p={p3}
      />
    </Scene>
  );
};

// ============ 幕二 · 节点弦的差异动力学 ============

// 5. 一步一事件：五类结果概率
export const DdStep = ({b, f, d, accent}) => {
  const t = f / 60;
  const probs = [
    {k: '产出', v: 0.34, c: C.gold},
    {k: '增殖成功', v: 0.12, c: C.cyan},
    {k: '增殖失败', v: 0.14, c: C.verm},
    {k: '连接成功', v: 0.22, c: C.violet},
    {k: '连接失败', v: 0.18, c: C.gray},
  ];
  const barX = 200;
  const barW = 1520;
  const grow = segE(f, d, 0.0, 0.22);
  const sweep = seg(f, d, 0.25, 0.9);
  const idx = Math.min(4, Math.floor(sweep * 5));
  const lu = sweep * 5 - idx;
  const move = sm(clamp((lu - 0.7) / 0.3));
  let acc = 0;
  const segs = probs.map((p) => {
    const x = barX + acc * barW;
    acc += p.v;
    return {...p, x, w: p.v * barW};
  });
  const mk = segs[idx].x + segs[idx].w * (lu < 0.7 ? lu / 0.7 : 1);
  const active = move > 0.5 && idx < 4 ? idx + 1 : idx;
  const [f1, f2, f3, f4] = steps(f, d, 4, 0.12, 0.85);
  const names = ['产出', '增殖成功', '增殖失败', '连接成功', '连接失败'];
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        {segs.map((s, i) => (
          <g key={i}>
            <rect x={s.x} y={200} width={s.w * grow} height={56} fill={s.c} opacity={i === active ? 0.95 : 0.45} rx={4} />
            <Label x={s.x + 6} y={188} s={s.k} color={i === active ? C.ink : C.dim} size={24} o={grow} />
          </g>
        ))}
        <circle cx={mk} cy={228} r={9} fill={C.ink} opacity={seg(f, d, 0.22, 0.3)} />
        <g opacity={seg(f, d, 0.2, 0.3)}>
          <Panel x={200} y={320} width={620} height={330} stroke={`${C.line}`} />
          <Label x={230} y={372} s={`本步结果：${names[active]}`} color={C.ink} size={34} family={F.serif} />
          {active === 0 ? (
            <g>
              <rect x={260} y={520} width={40} height={90} fill={C.gold} opacity={0.8} />
              <rect x={340} y={520} width={40} height={40 + 60 * lu} fill={C.gold} opacity={0.5} />
              <Label x={420} y={560} s="读能量谱值 P_i 入账" color={C.dim} size={26} />
              <Label x={420} y={600} s="仍付维持代价 m_i" color={C.dim} size={26} />
            </g>
          ) : null}
          {active === 1 ? (
            <g>
              <circle cx={320} cy={560} r={26} fill={C.bg0} stroke={C.cyan} strokeWidth={2.6} />
              <line x1={346} y1={560} x2={430} y2={560} stroke={C.cyan} strokeWidth={2.6} />
              <circle cx={458} cy={560} r={12 + 16 * lu} fill={C.cyan} />
              <Label x={500} y={556} s="新节点 j：F_j=k" color={C.dim} size={26} />
              <Label x={500} y={596} s="支付 E_j=hk" color={C.dim} size={26} />
            </g>
          ) : null}
          {active === 2 ? (
            <g>
              <circle cx={330} cy={560} r={26} fill={C.bg0} stroke={C.verm} strokeWidth={2.6} />
              <line x1={300} y1={530} x2={360} y2={590} stroke={C.verm} strokeWidth={3} />
              <line x1={360} y1={530} x2={300} y2={590} stroke={C.verm} strokeWidth={3} />
              <Label x={420} y={556} s="不成节或付不起" color={C.dim} size={26} />
              <Label x={420} y={596} s="只记维持代价" color={C.dim} size={26} />
            </g>
          ) : null}
          {active === 3 ? (
            <g>
              <circle cx={300} cy={560} r={24} fill={C.bg0} stroke={C.violet} strokeWidth={2.6} />
              <circle cx={470} cy={560} r={24} fill={C.bg0} stroke={C.violet} strokeWidth={2.6} />
              <line x1={324} y1={560} x2={324 + 122 * lu} y2={560} stroke={C.violet} strokeWidth={2.6} />
              <Label x={520} y={556} s="建回边，支付 E_t" color={C.dim} size={26} />
            </g>
          ) : null}
          {active === 4 ? (
            <g>
              <circle cx={300} cy={560} r={24} fill={C.bg0} stroke={C.gray} strokeWidth={2.6} />
              <circle cx={470} cy={560} r={24} fill={C.bg0} stroke={C.gray} strokeWidth={2.6} strokeDasharray="5 6" />
              <Label x={520} y={556} s="目标不可支付或无候选" color={C.dim} size={26} />
              <Label x={520} y={596} s="不建边，只记维持代价" color={C.dim} size={26} />
            </g>
          ) : null}
        </g>
      </Svg>
      <Formula s="p_{\text{产}}=(1-p_{\text{连}})\,a_i" x={880} y={330} size={34} color={C.gold} p={f1} />
      <Formula s="p_{\text{增}}^{\text{成}}=(1-p_{\text{连}})b_i,\quad p_{\text{增}}^{\text{败}}=(1-p_{\text{连}})\varphi_i" x={880} y={410} size={32} color={C.cyan} p={f2} />
      <Formula s="p_{\text{连}}^{\text{成}}=p_{\text{连}}\chi_i,\quad p_{\text{连}}^{\text{败}}=p_{\text{连}}(1-\chi_i)" x={880} y={490} size={32} color={C.violet} p={f3} />
      <Formula s="p_{\text{产}}+p_{\text{增}}+p_{\text{连}}=1" x={880} y={570} size={36} color={C.ink} p={f4} />
    </Scene>
  );
};

// 6. 涨落谱三段划分
export const DdSpectraSeg = ({b, f, d, accent}) => {
  const t = f / 60;
  const Fi = 6;
  const f0 = 2;
  const Ki = 4;
  const n = 14;
  const x0 = 240;
  const bw = 72;
  const base = 500;
  const rho = (m) => 0.22 + 0.78 * Math.exp(-Math.pow((m - 7.5) / 3.4, 2));
  const grow = segE(f, d, 0.0, 0.25);
  const mark = segE(f, d, 0.25, 0.4);
  const brk = segE(f, d, 0.4, 0.55);
  const col = segE(f, d, 0.55, 0.75);
  const [fa, fb, fc] = steps(f, d, 3, 0.3, 0.9);
  const kOf = (m) => m - Fi;
  const colorOf = (m) => {
    if (m <= Fi) return C.gold;
    const k = kOf(m);
    return k >= f0 && k <= Ki ? C.cyan : C.verm;
  };
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        {Array.from({length: n}, (_, i) => {
          const m = i + 1;
          const h = rho(m) * 230 * grow;
          const cc = colorOf(m);
          return (
            <g key={m}>
              <rect x={x0 + i * bw} y={base - h} width={bw * 0.62} height={h} fill={m <= Fi ? C.gold : C.ink} opacity={lerp(0.75, 0.85, col)} rx={3} />
              <rect x={x0 + i * bw} y={base - h} width={bw * 0.62} height={h} fill={cc} opacity={col * 0.9} rx={3} />
              <text x={x0 + i * bw + bw * 0.31} y={base + 30} textAnchor="middle" fill={C.faint} fontFamily={F.label} fontSize={22}>
                {m}
              </text>
            </g>
          );
        })}
        <line x1={x0 - 10} y1={base} x2={x0 + n * bw} y2={base} stroke={C.line} strokeWidth={1.4} />
        <g opacity={mark}>
          <line x1={x0 + Fi * bw - 8} y1={base - 260} x2={x0 + Fi * bw - 8} y2={base + 46} stroke={C.gold} strokeWidth={2.4} strokeDasharray="8 8" />
          <Label x={x0 + Fi * bw - 80} y={base - 270} s="F_i" color={C.gold} size={32} family={F.label} />
        </g>
        <g opacity={brk}>
          <path
            d={`M ${x0 + (Fi + f0 - 1) * bw} ${base - 250} L ${x0 + (Fi + f0 - 1) * bw} ${base - 268} L ${x0 + (Fi + Ki) * bw} ${base - 268} L ${x0 + (Fi + Ki) * bw} ${base - 250}`}
            fill="none"
            stroke={C.cyan}
            strokeWidth={2.4}
          />
          <Label x={x0 + (Fi + f0) * bw} y={base - 282} s="增殖成功段 f₀≤k≤K_i" color={C.cyan} size={26} />
        </g>
        <Label x={x0} y={base - 250} s="产出段 1≤m≤F_i" color={C.gold} size={26} o={col} />
        <Label x={x0 + (Fi + Ki + 1) * bw} y={base - 250} s="增殖失败段" color={C.verm} size={26} o={col} />
      </Svg>
      <Formula s="a_i=\sum_{m=1}^{F_i}\rho_i(m)" x={1310} y={170} size={28} color={C.gold} p={fa} />
      <Formula s="b_i=\sum_{k=f_0}^{K_i}\rho_i(F_i+k)" x={1310} y={290} size={28} color={C.cyan} p={fb} />
      <Formula s="\varphi_i=1-a_i-b_i" x={1310} y={410} size={28} color={C.verm} p={fc} />
      <Formula s="K_i=\left\lfloor\frac{(\widetilde R_i)_+}{h}\right\rfloor" x={1310} y={480} size={26} color={C.dim} p={fc} />
      <Formula s="\widetilde R_i=R_i^{(-)}-E_i" x={1310} y={570} size={26} color={C.dim} p={fc} />
    </Scene>
  );
};

// 7. 五通道账目（逐层）
export const DdLedger = ({b, f, d, accent}) => {
  const rows = [
    {tau: 1, P: 3, m: 1, I: 0, O: 0, R: 2, note: '产出'},
    {tau: 2, P: 0, m: 1, I: 0, O: 2, R: -3, note: '增殖成功'},
    {tau: 3, P: 3, m: 1, I: 1, O: 0, R: 3, note: '产出'},
    {tau: 4, P: 0, m: 1, I: 0, O: 1, R: -2, note: '连接成功'},
    {tau: 5, P: 3, m: 1, I: 2, O: 0, R: 4, note: '产出'},
  ];
  const cols = ['层 τ', '产 P', '持 m', '收 I', '支 O', '余 R', '事件'];
  const xs = [200, 340, 480, 620, 760, 900, 1060];
  const y0 = 200;
  const rh = 72;
  const head = segE(f, d, 0.0, 0.1);
  const rowP = (i) => segE(f, d, 0.1 + i * 0.13, 0.22 + i * 0.13);
  const [f1, f2] = steps(f, d, 2, 0.35, 0.9);
  let cum = 0;
  const cums = rows.map((r) => {
    cum += r.R;
    return cum;
  });
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <g opacity={head}>
          {cols.map((c, i) => (
            <Label key={i} x={xs[i]} y={y0} s={c} color={i === 5 ? C.violet : C.dim} size={28} />
          ))}
          <line x1={180} y1={y0 + 18} x2={1200} y2={y0 + 18} stroke={C.line} strokeWidth={1.4} />
        </g>
        {rows.map((r, i) => {
          const p = rowP(i);
          const vals = [r.tau, r.P, r.m, r.I, r.O, r.R];
          return (
            <g key={i} opacity={p}>
              {vals.map((v, j) => (
                <text key={j} x={xs[j]} y={y0 + 78 + i * rh} fill={j === 5 ? (v >= 0 ? C.violet : C.verm) : C.ink} fontFamily={F.label} fontSize={34}>
                  {v > 0 || j === 0 ? v : v === 0 ? '·' : v}
                </text>
              ))}
              <Label x={xs[6]} y={y0 + 76 + i * rh} s={r.note} color={C.dim} size={24} />
            </g>
          );
        })}
        <g opacity={seg(f, d, 0.78, 0.92)}>
          <line x1={180} y1={y0 + 78 + 5 * rh - 34} x2={1200} y2={y0 + 78 + 5 * rh - 34} stroke={C.line} strokeWidth={1.4} />
          <Label x={200} y={y0 + 78 + 5 * rh + 6} s="历史总和 R_i" color={C.violet} size={28} />
          <text x={900} y={y0 + 78 + 5 * rh + 10} fill={C.violet} fontFamily={F.label} fontSize={40}>
            {cums[4]}
          </text>
        </g>
      </Svg>
      <Formula s="R_i^{(\tau)}=P_i^{(\tau)}+I_i^{(\tau)}-O_i^{(\tau)}-m_i" x={1250} y={210} size={26} color={C.ink} p={f1} />
      <Formula s="R_i=\sum_{\tau\ge0}R_i^{(\tau)}" x={1250} y={300} size={30} color={C.violet} p={f2} />
      <Formula s="R'=R-E_i+\Delta_i^{\rm op}" x={1250} y={400} size={30} color={C.gold} p={f2} />
    </Scene>
  );
};

// 8. 原初节点：先产出积累，才能增殖
export const DdRoot = ({b, f, d, accent}) => {
  const t = f / 60;
  const acc = seg(f, d, 0.3, 0.85);
  const n = Math.floor(acc * 9);
  const bal = 1 + n * 0.6;
  const need = 3;
  const unlocked = bal >= need;
  const p1 = segE(f, d, 0.05, 0.25);
  const p2 = segE(f, d, 0.25, 0.45);
  const p3 = segE(f, d, 0.8, 0.95);
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <Node x={330} y={400} r={54} color={accent} label="root" pulse={0.5 + 0.5 * Math.sin(t * 3)} />
        <Label x={250} y={500} s="F_root = 1" color={C.gold} size={28} o={p1} />
        <Label x={250} y={540} s="E_root = h" color={C.gold} size={28} o={p1} />
        <Panel x={520} y={300} width={900} height={70} />
        <rect x={520} y={300} width={Math.min(900, bal * 150)} height={70} fill={unlocked ? C.green : C.gold} opacity={0.8} rx={6} />
        <line x1={520 + need * 150} y1={280} x2={520 + need * 150} y2={390} stroke={C.cyan} strokeWidth={2.4} strokeDasharray="8 8" />
        <Label x={520 + need * 150 - 90} y={266} s="E_j + E_i" color={C.cyan} size={26} o={p2} />
        <Label x={520} y={430} s={`事件层 n = ${n}`} color={C.dim} size={26} o={p2} />
        <Label x={520} y={470} s="每层净额 P_root − h" color={C.dim} size={26} o={p2} />
        <g opacity={p3}>
          <circle cx={1560} cy={330} r={30} fill={C.bg0} stroke={C.green} strokeWidth={2.6} />
          <line x1={1420} y1={335} x2={1528} y2={330} stroke={C.green} strokeWidth={2.6} />
          <Label x={1480} y={400} s="增殖解锁" color={C.green} size={28} />
        </g>
      </Svg>
      <Formula s="\widetilde R_{\rm root}=R^{(-)}-E=0,\qquad K_{\rm root}=0" x={520} y={540} size={30} color={C.ink} p={p1} />
      <Formula s="R^{(\le n)}=h+n\,(P_{\rm root}-h)" x={520} y={620} size={30} color={C.gold} p={p2} />
      <Formula s="\text{必要条件：}P_{\rm root}>hF_{\rm root}=h" x={1180} y={540} size={30} color={C.cyan} p={p3} />
    </Scene>
  );
};

// 9. 增殖：成功与失败，负反馈
export const DdProlif = ({b, f, d, accent}) => {
  const t = f / 60;
  const [p1, p2, p3, p4] = steps(f, d, 4, 0.08, 0.9);
  const cards = [
    {x: 240, h: 'k < f₀', t1: '不成节', t2: '增殖失败', c: C.verm},
    {x: 700, h: 'f₀ ≤ k ≤ K_i', t1: '成功：新节点 j', t2: 'F_j = k，支付 E_j = hk', c: C.cyan},
    {x: 1160, h: 'k > K_i', t1: '付不起', t2: '增殖失败', c: C.verm},
  ];
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <Node x={300} y={260} r={44} color={accent} label="i" pulse={0.5 + 0.5 * Math.sin(t * 3)} />
        <Label x={250} y={340} s="F_i" color={C.gold} size={28} family={F.label} />
        {cards.map((c, i) => {
          const p = [p1, p2, p3][i];
          return (
            <g key={i} opacity={p}>
              <Panel x={c.x} y={400} width={400} height={200} stroke={`${c.c}66`} />
              <Label x={c.x + 26} y={450} s={c.h} color={c.c} size={30} family={F.label} />
              <Label x={c.x + 26} y={510} s={c.t1} color={C.ink} size={28} />
              <Label x={c.x + 26} y={560} s={c.t2} color={C.dim} size={24} />
            </g>
          );
        })}
        <g opacity={p2}>
          <circle cx={1010} cy={260} r={30} fill={C.bg0} stroke={C.cyan} strokeWidth={2.6} />
          <line x1={344} y1={260} x2={978} y2={260} stroke={C.cyan} strokeWidth={2.6} />
          <circle cx={lerp(344, 978, (t * 0.5) % 1)} cy={260} r={5} fill={C.ink} />
          <Label x={960} y={330} s="j" color={C.cyan} size={28} family={F.label} />
        </g>
        <g opacity={p4}>
          <Label x={240} y={655} s="失败 → 余额 ↓ → K_i ↓ → b_i ↓ → 更多失败" color={C.verm} size={28} />
        </g>
      </Svg>
      <Formula s="k=m-F_i" x={460} y={180} size={36} color={C.gold} p={p1} />
      <Formula s="E_j=hF_j=hk\le \widetilde R_i" x={700} y={150} size={30} color={C.cyan} p={p2} />
      <Formula s="\Delta V=1,\quad \Delta\beta_1=0" x={1160} y={180} size={30} color={C.dim} p={p3} />
    </Scene>
  );
};

// 10. 连接：候选集、可行集、χ_i，定理 A
export const DdConnect = ({b, f, d, accent}) => {
  const t = f / 60;
  const targets = [
    {x: 900, E: 1},
    {x: 1040, E: 2},
    {x: 1180, E: 3},
    {x: 1320, E: 4},
    {x: 1460, E: 5},
  ];
  const Pi = 4;
  const Rt = 2.5;
  const base = 560;
  const [p1, p2, p3, p4, p5] = steps(f, d, 5, 0.05, 0.95);
  const sel = seg(f, d, 0.5, 0.66);
  const selIdx = 1;
  const built = segE(f, d, 0.66, 0.8);
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <Node x={360} y={base - 120} r={46} color={accent} label="i" pulse={0.5 + 0.5 * Math.sin(t * 3)} />
        {targets.map((tg, i) => {
          const h = tg.E * 62;
          const cand = tg.E <= Pi;
          const feas = tg.E <= Rt;
          const isSel = i === selIdx;
          return (
            <g key={i} opacity={p1}>
              <rect
                x={tg.x - 34}
                y={base - h}
                width={68}
                height={h}
                fill={feas ? C.cyan : cand ? C.gold : C.faint}
                opacity={lerp(0.35, 0.9, i === 0 ? p2 : p3) * (isSel ? 1 : 0.75)}
                rx={4}
              />
              <text x={tg.x} y={base + 34} textAnchor="middle" fill={C.dim} fontFamily={F.label} fontSize={26}>
                E={tg.E}
              </text>
            </g>
          );
        })}
        <line x1={820} y1={base} x2={1560} y2={base} stroke={C.line} strokeWidth={1.4} o={p1} />
        <g opacity={p2}>
          <line x1={820} y1={base - Pi * 62} x2={1560} y2={base - Pi * 62} stroke={C.gold} strokeWidth={2} strokeDasharray="9 9" />
          <Label x={1570} y={base - Pi * 62 + 8} s="P_i" color={C.gold} size={28} family={F.label} />
        </g>
        <g opacity={p3}>
          <line x1={820} y1={base - Rt * 62} x2={1560} y2={base - Rt * 62} stroke={C.cyan} strokeWidth={2} strokeDasharray="9 9" />
          <Label x={1570} y={base - Rt * 62 + 8} s="R̃_i" color={C.cyan} size={28} family={F.label} />
        </g>
        <g opacity={sel > 0 ? 1 : 0}>
          <line
            x1={406}
            y1={base - 120}
            x2={lerp(406, targets[selIdx].x, sel)}
            y2={lerp(base - 120, base - targets[selIdx].E * 62 - 10, sel)}
            stroke={C.violet}
            strokeWidth={2.6}
            strokeDasharray={built >= 1 ? undefined : '7 8'}
          />
        </g>
        {built > 0 ? (
          <circle
            cx={lerp(406, targets[selIdx].x, (t * 0.6) % 1)}
            cy={lerp(base - 120, base - targets[selIdx].E * 62 - 10, (t * 0.6) % 1)}
            r={5}
            fill={C.ink}
            opacity={built}
          />
        ) : null}
      </Svg>
      <Formula s="\mathcal E_i^{\rm c}=\{t\ne i:\ E_t\le P_i\}" x={200} y={170} size={30} color={C.gold} p={p2} />
      <Formula s="\mathcal E_i^{\circ}=\{t\in\mathcal E_i^{\rm c}:\ E_t\le\widetilde R_i\}" x={200} y={240} size={30} color={C.cyan} p={p3} />
      <Formula s="\chi_i=\sum_{t\in\mathcal E_i^{\circ}}\mu_{i\to t}" x={700} y={170} size={32} color={C.violet} p={p4} />
      <Formula
        s="\frac{\partial\pi_i^{\rm new}}{\partial E_t}=-\frac{D_i^{(-)}+R_i^{(-)}}{\big(D_i^{(-)}+E_i+E_t\big)^2}<0"
        x={1160}
        y={160}
        size={26}
        color={C.ink}
        p={p5}
      />
      <Formula s="\text{代价最小}\iff\text{自身利润率最大}" x={1160} y={250} size={28} color={C.gold} p={p5} />
    </Scene>
  );
};

// 11. 利润率与平均化
export const DdProfit = ({b, f, d, accent}) => {
  const t = f / 60;
  const pis = [0.9, 0.5, 0.2, -0.1, -0.4, 0.65];
  const pbar = 0.42;
  const base = 560;
  const xs = [300, 520, 740, 960, 1180, 1400];
  const [p1, p2, p3, p4] = steps(f, d, 4, 0.05, 0.95);
  const die = seg(f, d, 0.7, 0.9);
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <line x1={220} y1={base} x2={1560} y2={base} stroke={C.line} strokeWidth={1.4} />
        <line x1={220} y1={base - pbar * 240} x2={1560} y2={base - pbar * 240} stroke={C.gold} strokeWidth={2} strokeDasharray="10 10" opacity={p2} />
        <Label x={1570} y={base - pbar * 240 + 8} s="π̄" color={C.gold} size={32} family={F.label} o={p2} />
        {pis.map((v, i) => {
          const h = v * 240 * p1;
          const low = v < pbar;
          const o = low ? 1 - 0.85 * die : 1;
          return (
            <g key={i} opacity={o}>
              <rect x={xs[i] - 40} y={h >= 0 ? base - h : base} width={80} height={Math.abs(h)} fill={low ? C.verm : C.cyan} opacity={0.85} rx={4} />
              <circle cx={xs[i]} cy={base - h - 30} r={16} fill={C.bg0} stroke={low ? C.verm : C.cyan} strokeWidth={2.4} />
            </g>
          );
        })}
        <g opacity={p3}>
          {[0, 1, 5].map((i, n) => (
            <line key={n} x1={xs[i]} y1={base - pis[i] * 240 - 30} x2={xs[n === 0 ? 2 : n === 1 ? 3 : 4]} y2={base - pis[n === 0 ? 2 : n === 1 ? 3 : 4] * 240 - 30} stroke={C.violet} strokeWidth={1.8} strokeDasharray="6 8" />
          ))}
        </g>
        <Label x={300} y={base + 60} s="π_i > π̄：吸引连接" color={C.cyan} size={26} o={p3} />
        <Label x={960} y={base + 60} s="π_i < π̄：失去连接并消亡" color={C.verm} size={26} o={p4} />
      </Svg>
      <Formula s="\pi_i=\frac{R_i}{D_i}" x={220} y={150} size={36} color={C.ink} p={p1} />
      <Formula s="\bar\pi=\frac{\sum_iR_i}{\sum_iD_i}" x={520} y={150} size={36} color={C.gold} p={p2} />
      <Formula s="\pi_i\to\bar\pi:\ \text{不动点 }\pi^*=\bar\pi" x={860} y={150} size={30} color={C.cyan} p={p4} />
    </Scene>
  );
};

// 12. 乘积传递与环和乐
export const DdTransfer = ({b, f, d, accent}) => {
  const t = f / 60;
  const cx = 620;
  const cy = 400;
  const R = 210;
  const nodes = [0, 1, 2, 3].map((i) => {
    const a = -Math.PI / 2 + (i / 4) * TAU + t * 0.12;
    return [cx + Math.cos(a) * R, cy + Math.sin(a) * R];
  });
  const rs = ['r₁₂', 'r₂₃', 'r₃₄', 'r₄₁'];
  const [p1, p2, p3, p4] = steps(f, d, 4, 0.05, 0.95);
  const prod = seg(f, d, 0.5, 0.72);
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        {nodes.map((p, i) => {
          const q = nodes[(i + 1) % 4];
          const pr = segE(f, d, 0.05 + i * 0.07, 0.2 + i * 0.07);
          return (
            <g key={i}>
              <Edge x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} color={C.gold} p={pr} flow={seg(f, d, 0.3, 0.4)} t={t + i * 0.25} label={rs[i]} labelDy={-18} />
              <Node x={p[0]} y={p[1]} r={26} color={accent} pulse={0.5 + 0.5 * Math.sin(t * 2 + i)} o={pr} />
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r={60 + 30 * prod} fill="none" stroke={C.violet} strokeWidth={2} opacity={0.6 * p2} />
        <Label x={cx - 80} y={cy + 10} s="Ω_C" color={C.violet} size={34} family={F.label} o={p2} />
      </Svg>
      <Formula s="r_{ij}=\frac{E_{i\to j}}{B_i},\qquad B_i=P_i+I_i" x={1020} y={170} size={30} color={C.gold} p={p2} />
      <Formula s="\Omega_C=\prod_{e\in C}r_e=e^{\Lambda_C}" x={1020} y={270} size={32} color={C.violet} p={p3} />
      <Formula s="B_i=\frac{\sum_{k\in C}\Gamma_{k\to i}P_k}{1-\Omega_C}" x={1020} y={380} size={32} color={C.ink} p={p4} />
      <Formula s="\Omega_C=1\ \text{单值传递};\ \Omega_C\ne1\ \text{反馈源}" x={1020} y={500} size={26} color={C.dim} p={p4} />
    </Scene>
  );
};

// 13. 全局共享核与守恒
export const DdKernel = ({b, f, d, accent}) => {
  const t = f / 60;
  const [p1, p2, p3] = steps(f, d, 3, 0.05, 0.9);
  const N = 200;
  const x0 = 240;
  const x1 = 1500;
  const y0 = 390;
  const reveal = seg(f, d, 0.05, 0.5);
  const curves = [0.9, 0.55, 0.15, -0.2, -0.5];
  const bar = 0.2;
  const kern = [];
  for (let i = 0; i <= 120; i++) {
    const u = i / 120;
    kern.push([x0 + u * (x1 - x0), 640 - 110 * Math.exp(-u * 4) * (0.6 + 0.4 * Math.cos(u * 20))]);
  }
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={C.line} strokeWidth={1.2} />
        {curves.map((c, k) => {
          const pts = [];
          const cut = Math.max(2, Math.round(reveal * N));
          for (let i = 0; i <= cut; i++) {
            const u = i / N;
            const v = bar + (c - bar) * Math.exp(-u * 4.2);
            pts.push(`${(x0 + u * (x1 - x0)).toFixed(1)},${(y0 - v * 160).toFixed(1)}`);
          }
          return <polyline key={k} points={pts.join(' ')} fill="none" stroke={c > bar ? C.cyan : C.verm} strokeWidth={2.4} opacity={0.85} />;
        })}
        <line x1={x0} y1={y0 - bar * 160} x2={x1} y2={y0 - bar * 160} stroke={C.gold} strokeWidth={2} strokeDasharray="10 10" opacity={p1} />
        <polyline points={kern.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')} fill="none" stroke={C.violet} strokeWidth={2.6} opacity={p2} />
        <Label x={x0} y={600} s="共享核 K(t)" color={C.violet} size={26} o={p2} />
      </Svg>
      <Formula s="\dot\pi_i(t)=-\lambda\int_0^t\mathcal K(t-t')\big(\pi_i(t')-\bar\pi(t')\big)\,dt'" x={200} y={140} size={28} color={C.ink} p={p1} />
      <Formula s="\sum_iD_i\dot\pi_i=0\qquad(\text{平均利润率守恒})" x={980} y={140} size={28} color={C.gold} p={p3} />
    </Scene>
  );
};

// 14. 危机化：扩大失效读作 β̇₁ → 0
export const DdCrisis = ({b, f, d, accent}) => {
  const t = f / 60;
  const tree = [
    {x: 320, y: 420, p: null},
    {x: 520, y: 300, p: 0},
    {x: 520, y: 540, p: 0},
    {x: 720, y: 240, p: 1},
    {x: 720, y: 380, p: 1},
    {x: 720, y: 600, p: 2},
  ];
  const back = [
    [3, 4],
    [5, 2],
  ];
  const grow = seg(f, d, 0.05, 0.35);
  const backP = seg(f, d, 0.35, 0.55);
  const shrink = seg(f, d, 0.55, 0.85);
  const crit = segE(f, d, 0.85, 0.97);
  const V = 1 + Math.min(5, Math.floor(grow * 5.99));
  const Nb = Math.min(2, Math.floor(backP * 2.99));
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        {tree.map((nd, i) => {
          const on = i < V;
          const pr = nd.p === null ? 1 : segE(f, d, 0.05 + (i - 1) * 0.06, 0.12 + (i - 1) * 0.06);
          const par = nd.p === null ? null : tree[nd.p];
          return (
            <g key={i} opacity={on ? 1 : 0}>
              {par ? <Edge x1={par.x} y1={par.y} x2={nd.x} y2={nd.y} color={C.gold} p={pr} flow={shrink > 0.5 ? 0 : 1} t={t + i * 0.2} /> : null}
              <Node x={nd.x} y={nd.y} r={22} color={accent} pulse={0.5 + 0.5 * Math.sin(t * 2 + i)} o={pr} />
            </g>
          );
        })}
        {back.map(([a, b2], i) => {
          const pr = segE(f, d, 0.35 + i * 0.09, 0.45 + i * 0.09);
          return <Edge key={i} x1={tree[a].x} y1={tree[a].y} x2={tree[b2].x} y2={tree[b2].y} color={C.violet} p={pr} flow={shrink > 0.5 ? 0 : 1} t={t + i * 0.3} dash={shrink > 0.5 ? '6 8' : undefined} />;
        })}
        <g opacity={shrink}>
          <rect x={900} y={250} width={520} height={60} fill={C.panel} stroke={C.line} strokeWidth={1.4} rx={6} />
          <rect x={900} y={250} width={520 * (1 - 0.85 * shrink)} height={60} fill={C.verm} opacity={0.75} rx={6} />
          <Label x={900} y={230} s="可动用余额 R̃_i" color={C.verm} size={26} />
          <Label x={900} y={360} s="K_i ↓ → b_i ↓ → 增殖失败" color={C.verm} size={26} />
          <Label x={900} y={400} s="χ_i ↓ → 连接失败" color={C.verm} size={26} />
        </g>
        <Label x={900} y={480} s={`V = ${V}    N_fwd = ${Math.max(0, V - 1)}    N_back = ${Nb}    β₁ = ${Nb}`} color={C.ink} size={30} family={F.label} />
      </Svg>
      <Formula s="\text{增殖成功：}\Delta V=1,\ \Delta\beta_1=0" x={900} y={540} size={28} color={C.gold} p={seg(f, d, 0.2, 0.35)} />
      <Formula s="\text{连接成功：}\Delta N_{\rm back}=\Delta\beta_1=1" x={900} y={600} size={28} color={C.violet} p={seg(f, d, 0.4, 0.55)} />
      <Formula s="\text{扩大失效}\iff\dot\beta_1\to 0" x={900} y={660} size={32} color={C.verm} p={crit} />
    </Scene>
  );
};

// 15. 相变内部序列：原子化 → 配对 → 分档质数化 → Zeta 提升 → 显式公式 → 零点谱稳定
export const DdPhase = ({b, f, d, accent}) => {
  const t = f / 60;
  // 每个环节一个窗口：先淡入、再淡出，环节之间留空，避免叠字
  const span = (i, j = i, a = 0.015, b = 0.045) =>
    segE(f, d, i / 6 + a, i / 6 + b) * (1 - segE(f, d, (j + 1) / 6 - b, (j + 1) / 6 - a));
  const s1 = span(0);
  const s2 = span(1);
  const s3 = span(2);
  const s4 = span(3);
  const s5 = span(4);
  const s6 = span(5);
  const tp = (i) => span(i);
  const uni = seg(f, d, 0.05, 0.12);
  const pts = useMemo(
    () =>
      Array.from({length: 12}, (_, i) => ({
        x: 240 + (i % 6) * 150 + rnd(`px${i}`) * 40,
        y: 300 + Math.floor(i / 6) * 130 + rnd(`py${i}`) * 40,
        c: [C.gold, C.cyan, C.violet, C.green][i % 4],
        v: rnd(`pv${i}`),
      })),
    []
  );
  const ZEROS = [14.13, 21.02, 25.01, 30.42, 32.94, 37.59, 40.92, 43.33];
  const N = 220;
  const x0 = 240;
  const x1 = 1560;
  const y0 = 400;
  const psi = [];
  const smooth = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const x = 2 + u * 26;
    let sgm = 0;
    for (const g of ZEROS) sgm += (Math.sqrt(x) * Math.cos(g * Math.log(x))) / Math.sqrt(0.25 + g * g);
    psi.push([x0 + u * (x1 - x0), y0 - sgm * 160]);
    smooth.push([x0 + u * (x1 - x0), y0 - (x / 28) * 180]);
  }
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        {/* ① 原子化：全同可置换 */}
        <g opacity={span(0, 1)}>
          {pts.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={18} fill={uni > 0.5 ? C.ink : p.c} opacity={0.85} />
          ))}
        </g>
        {/* ② 配对 */}
        <g opacity={s2}>
          {pts.map((p, i) => {
            if (i % 2) return null;
            const q = pts[i + 1];
            return <line key={i} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={C.violet} strokeWidth={2.2} strokeDasharray="7 7" />;
          })}
        </g>
        {/* ③ 分档质数化：占据数 */}
        <g opacity={s3}>
          {Array.from({length: 8}, (_, i) => {
            const h = (0.3 + 0.7 * Math.abs(Math.sin(i * 1.3 + t))) * 150 * s3;
            return (
              <g key={i}>
                <rect x={300 + i * 130} y={480 - h} width={70} height={h} fill={C.gold} opacity={0.8} rx={4} />
                <text x={335 + i * 130} y={520} textAnchor="middle" fill={C.faint} fontFamily={F.label} fontSize={22}>
                  {`2ln${i + 2}`}
                </text>
              </g>
            );
          })}
        </g>
        {/* ④ Zeta 提升：Euler 乘积 */}
        <g opacity={s4}>
          {[2, 3, 5, 7, 11].map((p, i) => {
            const r = 70 + 26 * Math.sin(t * 1.4 + i);
            return (
              <g key={p}>
                <circle cx={420 + i * 260} cy={380} r={r} fill="none" stroke={C.cyan} strokeWidth={2.6} opacity={0.85} />
                <text x={420 + i * 260} y={392} textAnchor="middle" fill={C.ink} fontFamily={F.label} fontSize={34}>
                  {p}
                </text>
              </g>
            );
          })}
        </g>
        {/* ⑤ 显式公式：ψ(x) 阶梯与零点振荡 */}
        <g opacity={s5}>
          <polyline points={psi.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')} fill="none" stroke={C.gold} strokeWidth={2.6} />
          <polyline points={smooth.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')} fill="none" stroke={C.cyan} strokeWidth={2} opacity={0.7} />
        </g>
        {/* ⑥ 零点谱稳定 */}
        <g opacity={s6}>
          {ZEROS.map((g, i) => (
            <rect key={i} x={300 + i * 150} y={470 - (g / 45) * 220} width={60} height={(g / 45) * 220} fill={C.violet} opacity={0.85} rx={4} />
          ))}
        </g>
      </Svg>
      <Formula s="\text{① 原子化：}S_n\ \text{全同可置换，节点无标签}" x={200} y={150} size={28} color={C.ink} p={tp(0)} />
      <Formula s="\text{② 配对：至少发生一次实在配对}" x={200} y={150} size={28} color={C.violet} p={tp(1)} />
      <Formula s="\text{③ 分档质数化：}\delta v_{\tau,i}\ \text{按}\ \{2\ln n\}\ \text{分档，占据数}\ \{a_n\}" x={200} y={150} size={28} color={C.gold} p={tp(2)} />
      <Formula s="\text{④ Zeta 提升：}\zeta(s)=\prod_p\big(1-p^{-s}\big)^{-1}" x={200} y={150} size={30} color={C.cyan} p={tp(3)} />
      <Formula s="\text{⑤ 显式公式：}\psi(x)=x-\sum_\rho\frac{x^\rho}{\rho}-\ln2\pi-\tfrac12\ln(1-x^{-2})" x={200} y={150} size={26} color={C.gold} p={tp(4)} />
      <Formula s="\text{⑥ 零点谱稳定：}N(T)=\frac{T}{2\pi}\ln\frac{T}{2\pi e}+O(\ln T)" x={200} y={150} size={28} color={C.violet} p={tp(5)} />
    </Scene>
  );
};

// 16. 收支张量与五通道配对几何
export const DdTensor = ({b, f, d, accent}) => {
  const t = f / 60;
  const n = 5;
  const cell = 78;
  const ox = 260;
  const oy = 200;
  const mat = useMemo(() => {
    const m = Array.from({length: n}, () => Array.from({length: n}, () => 0));
    m[0][1] = 2;
    m[1][2] = 1;
    m[2][0] = 1;
    m[3][4] = 2;
    m[4][1] = 1;
    for (let i = 0; i < n; i++) m[i][i] = 1;
    return m;
  }, []);
  const [p1, p2, p3, p4] = steps(f, d, 4, 0.05, 0.95);
  const k5 = Array.from({length: 5}, (_, i) => {
    const a = -Math.PI / 2 + (i / 5) * TAU + t * 0.2;
    return [1500 + Math.cos(a) * 130, 470 + Math.sin(a) * 130];
  });
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <g opacity={p1}>
          {mat.map((row, i) =>
            row.map((v, j) => (
              <g key={`${i}-${j}`}>
                <rect x={ox + j * cell} y={oy + i * cell} width={cell - 6} height={cell - 6} fill={i === j ? C.violet : v > 0 ? C.gold : C.panel} opacity={v > 0 ? 0.75 : 0.5} rx={4} />
                {v > 0 ? (
                  <text x={ox + j * cell + cell / 2 - 3} y={oy + i * cell + cell / 2 + 8} textAnchor="middle" fill={C.bg0} fontFamily={F.label} fontSize={26}>
                    {v}
                  </text>
                ) : null}
              </g>
            ))
          )}
        </g>
        <g opacity={p2}>
          <Label x={ox} y={oy + n * cell + 30} s="行和 → 支 O    列和 → 收 I    对角 → 持 m" color={C.dim} size={26} />
        </g>
        <g opacity={p3}>
          <Label x={ox + 520} y={oy + 240} s="S = T + Tᵀ（对称，毛往来）" color={C.cyan} size={26} />
          <Label x={ox + 520} y={oy + 290} s="J = Tᵀ − T（反对称，净流）" color={C.verm} size={26} />
        </g>
        <g opacity={p4}>
          {k5.map((p, i) =>
            k5.map((q, j) => (i < j ? <line key={`${i}-${j}`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={C.gold} strokeWidth={1.6} opacity={0.7} /> : null))
          )}
          {k5.map((p, i) => (
            <circle key={i} cx={p[0]} cy={p[1]} r={12} fill={C.cyan} />
          ))}
          <Label x={1370} y={650} s="十类配对 = 十条边" color={C.dim} size={24} />
        </g>
      </Svg>
      <Formula s="R^{(\tau)}=P^{(\tau)}+\mathbf 1^\top T^{(\tau)}-T^{(\tau)}\mathbf 1-\mathrm{diag}\,T^{(\tau)}" x={230} y={640} size={26} color={C.ink} p={p2} />
      <Formula s="x_i=(P_i,\,-m_i,\,I_i,\,-O_i,\,-R_i)\in H\cong\mathbb R^4" x={900} y={180} size={26} color={C.cyan} p={p4} />
      <Formula s="C_4=2I-A_{A_4},\qquad \det C_4=5" x={900} y={250} size={28} color={C.gold} p={p4} />
    </Scene>
  );
};

// 17. 五步链对位
export const DdSummary = ({b, f, d, accent}) => {
  const rows = [
    ['① 差异化', '节点各取能量谱值 P_i，利润率 π_i=R_i/D_i 拉开'],
    ['② 扩大化', '增殖新增节点与前向边；连接成功建回边'],
    ['③ 平均化', 'π→π̄，全局共享核 K(t)，Σ D_i π̇_i = 0'],
    ['④ 危机化', '余额收缩使 K_i、χ_i 下降；扩大失效 dβ₁/dt → 0'],
    ['⑤ 相变', '原子化 → 配对 → 分档质数化 → Zeta 提升 → 零点谱稳定'],
  ];
  const [p1, p2] = steps(f, d, 2, 0.05, 0.9);
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        {rows.map((r, i) => {
          const p = segE(f, d, 0.08 + i * 0.16, 0.2 + i * 0.16);
          return (
            <g key={i} opacity={p}>
              <Panel x={200} y={180 + i * 92} width={1500} height={76} stroke={`${i === 4 ? C.gold : C.line}`} />
              <Label x={232} y={228 + i * 92} s={r[0]} color={i === 4 ? C.gold : C.ink} size={30} family={F.serif} />
              <Label x={470} y={226 + i * 92} s={r[1]} color={C.dim} size={26} />
            </g>
          );
        })}
      </Svg>
      <Formula s="X=\pi_i,\quad N=V,\quad S=\text{图},\quad F_{\rm sys}\ \text{未给}" x={230} y={660} size={30} color={C.cyan} p={p2} />
    </Scene>
  );
};

export const MAP_A = {
  'ns-def': NsDef,
  'ns-edges': NsEdges,
  'ns-spectra': NsSpectra,
  'ns-conj': NsConj,
  'dd-step': DdStep,
  'dd-spectraseg': DdSpectraSeg,
  'dd-ledger': DdLedger,
  'dd-root': DdRoot,
  'dd-prolif': DdProlif,
  'dd-connect': DdConnect,
  'dd-profit': DdProfit,
  'dd-transfer': DdTransfer,
  'dd-kernel': DdKernel,
  'dd-crisis': DdCrisis,
  'dd-phase': DdPhase,
  'dd-tensor': DdTensor,
  'dd-summary': DdSummary,
};
