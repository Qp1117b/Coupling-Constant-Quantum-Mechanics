// 《节点弦》宣传片 · 场景（二）：三原子操作
// 口径来源：CQM_探索_节点弦_数学完整构造.md §4
// 版面纪律：Card 内只放行内 HTML；Svg 与 Fx 一律放在场景层（帧坐标），渲染在卡片之上。
import React from 'react';
import {C, F} from '../theme';
import {Tex} from '../lib/tex';
import {Sc, Svg, Str, Nd, Ar, Fx, FxIn, Card, Note, Label, hl, seg, segE, seq, lerp, CX} from './kit';

const R = String.raw;
const M = ({s, size = 26, color}) => <Tex size={size} color={color} display={false}>{s}</Tex>;
const rowStyle = {display: 'flex', alignItems: 'center', gap: 18, marginTop: 10};

// ───────── 操作 1：定义 12 一步一事件 ─────────
export const Event = ({b, f, d, accent}) => {
  const p0 = segE(f, d, 0.05, 0.2);
  const p1 = segE(f, d, 0.18, 0.34);
  const p2 = segE(f, d, 0.32, 0.48);
  const c1 = segE(f, d, 0.3, 0.5);
  const c2 = segE(f, d, 0.4, 0.6);
  const b1 = segE(f, d, 0.4, 0.6);
  const b2 = segE(f, d, 0.55, 0.75);
  const b3 = segE(f, d, 0.68, 0.88);
  const nt = segE(f, d, 0.72, 0.92);
  const s = `${hl(p0, R`R_i^{H\prime}`, C.cyan, p0)}=${hl(p0, R`R_i^{H,(-)}`, C.ink, p0)}${hl(p1, R`-E_i`, C.gold, p1)}+${hl(p2, R`\Delta_i^{\rm op}`, C.violet, p2)}`;
  const rows = [
    ['P_i', '产出', C.cyan],
    ['-E_j', '增殖成功', C.green],
    ['0', '增殖失败或连接失败', C.dim],
    [R`-E_{i\to t}`, '连接成功', C.violet],
  ];
  const X0 = 1090;
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Fx s={s} x={CX} y={150} size={48} p={p0} />
      <Card x={132} y={290} w={820} h={330} p={c1} title={<span>单步余量增量 <M s={R`\Delta_i^{\rm op}`} size={24} color={C.violet} /></span>}>
        {rows.map((r, i) => (
          <div key={i} style={{...rowStyle, opacity: segE(f, d, 0.34 + i * 0.06, 0.5 + i * 0.06)}}>
            <div style={{width: 190}}>
              <M s={r[0]} size={32} color={r[2]} />
            </div>
            <div style={{fontFamily: F.sans, fontSize: 26, color: C.ink}}>{r[1]}</div>
          </div>
        ))}
      </Card>
      <Card x={1000} y={290} w={788} h={330} p={c2} title="事件前后余额" />
      <Svg o={c2}>
        <rect x={X0} y={372} width={480} height={26} rx={6} fill={C.cyan} opacity={0.8 * b1} />
        <Label x={X0} y={360} s="事件前历史剩余 R_i^H" color={C.ink} size={23} o={b1} />
        <rect x={X0} y={452} width={360} height={26} rx={6} fill={C.cyan} opacity={0.8 * b2} />
        <rect x={X0 + 366} y={452} width={114} height={26} rx={6} fill={C.gold} opacity={0.85 * b2} />
        <Label x={X0} y={440} s="可动用余额 R_i^H − E_i" color={C.ink} size={23} o={b2} />
        <rect x={X0} y={532} width={360} height={26} rx={6} fill={C.cyan} opacity={0.8 * b3} />
        <rect x={X0 + 366} y={532} width={114 * b3} height={26} rx={6} fill={C.violet} opacity={0.85} />
        <Label x={X0} y={520} s="事件后余额 R_i^H′" color={C.ink} size={23} o={b3} />
      </Svg>
      <Note x={CX} y={650} w={1656} anchor="c" p={nt} s="被调度即付维持代价 E_i；未被调度的节点不扣维持代价；删点步不记维持支付" size={25} color={C.dim} />
      <Note x={CX} y={700} w={1656} anchor="c" p={nt} s="一次事件中源节点的操作判定至多取一个谱值" size={25} color={C.dim} chip="定义" />
    </Sc>
  );
};

// ───────── 操作 2：定义 13 倾向与五类结果 ─────────
export const Tendency = ({b, f, d, accent}) => {
  const t = f / 60;
  const c1 = segE(f, d, 0.05, 0.22);
  const c2 = segE(f, d, 0.26, 0.44);
  const l1 = segE(f, d, 0.34, 0.5);
  const l2 = segE(f, d, 0.44, 0.6);
  const l3 = segE(f, d, 0.54, 0.7);
  const l4 = segE(f, d, 0.64, 0.8);
  const nt = segE(f, d, 0.74, 0.92);
  const V = [
    [430, 230],
    [210, 600],
    [650, 600],
  ];
  const q = [1 / 3 + 0.12 * Math.sin(t * 0.8), 1 / 3 + 0.1 * Math.sin(t * 0.6 + 1.2), 1 / 3 + 0.1 * Math.sin(t * 0.7 + 2.4)];
  const sum = q[0] + q[1] + q[2];
  const px = (V[0][0] * q[0] + V[1][0] * q[1] + V[2][0] * q[2]) / sum;
  const py = (V[0][1] * q[0] + V[1][1] * q[1] + V[2][1] * q[2]) / sum;
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Card x={760} y={160} w={1028} h={500} p={c2} title="五类结果概率" />
      <Svg o={c1}>
        <polygon points={V.map((v) => v.join(',')).join(' ')} fill="rgba(95,208,224,0.05)" stroke={C.ink} strokeOpacity={0.4} strokeWidth={1.6} />
        <Nd x={V[0][0]} y={V[0][1]} r={26} color={C.cyan} label="产" labelSize={22} />
        <Nd x={V[1][0]} y={V[1][1]} r={26} color={C.gold} label="增" labelSize={22} />
        <Nd x={V[2][0]} y={V[2][1]} r={26} color={C.violet} label="连" labelSize={22} />
        <circle cx={px} cy={py} r={16} fill={C.ink} opacity={0.9} />
        <circle cx={px} cy={py} r={30} fill="none" stroke={C.ink} strokeOpacity={0.4} strokeWidth={1.6} />
        <Label x={px + 26} y={py - 18} s="q_i" color={C.ink} size={26} family={F.label} />
        <Label x={430} y={660} s="三个原子操作互斥，倾向在概率单纯形内" color={C.dim} size={24} anchor="middle" />
      </Svg>
      <Fx s={hl(l1, R`p_{\text{产}}=q_{i,\text{产}}`, C.cyan, l1)} x={1274} y={196} size={30} p={l1} />
      <Fx s={hl(l2, R`p_{\text{增}}^{\text{成}}=q_{i,\text{增}}\theta_i,\qquad p_{\text{增}}^{\text{败}}=q_{i,\text{增}}(1-\theta_i)`, C.gold, l2)} x={1274} y={268} size={30} p={l2} />
      <Fx s={hl(l3, R`p_{\text{连}}^{\text{成}}=q_{i,\text{连}}\chi_i,\qquad p_{\text{连}}^{\text{败}}=q_{i,\text{连}}(1-\chi_i)`, C.violet, l3)} x={1274} y={340} size={30} p={l3} />
      <Fx s={hl(l4, R`p_{\text{产}}+p_{\text{增}}^{\text{成}}+p_{\text{增}}^{\text{败}}+p_{\text{连}}^{\text{成}}+p_{\text{连}}^{\text{败}}=1`, C.ink, l4)} x={1274} y={412} size={30} p={l4} />
      <Fx s={hl(nt, R`q_i^{(0)}=\left(\frac13,\frac13,\frac13\right)`, C.ink, nt)} x={1274} y={500} size={32} p={nt} />
      <Note x={CX} y={706} w={1656} anchor="c" p={nt} s="K_i = 0 时 θ_i = 0；候选集或可行集为空时 χ_i = 0" size={24} color={C.dim} />
    </Sc>
  );
};

// ───────── 操作 3：定义 14 产出 ─────────
export const Produce = ({b, f, d, accent}) => {
  const t = f / 60;
  const c1 = segE(f, d, 0.05, 0.25);
  const f1 = segE(f, d, 0.25, 0.45);
  const f2 = segE(f, d, 0.45, 0.65);
  const nt = segE(f, d, 0.6, 0.85);
  const grow = segE(f, d, 0.3, 0.8);
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Svg o={c1}>
        <Str x1={200} x2={760} y={280} t={t} F={1.4} A={34} color={accent} />
        <Nd x={480} y={450} r={34} color={C.cyan} label="i" />
        <rect x={300} y={580} width={360} height={26} rx={6} fill={C.cyan} opacity={0.8} />
        <rect x={300 + 366} y={580} width={150 * grow} height={26} rx={6} fill={C.green} opacity={0.85} />
        <Label x={300} y={566} s="余额 R_i^H" color={C.dim} size={23} />
        <Label x={300} y={644} s="单步余量增量 ΔR_i = P_i − E_i" color={C.ink} size={24} />
      </Svg>
      <Fx s={`${hl(f1, R`\Delta R_i`, C.green, f1)}=${hl(f1, R`P_i`, C.gold, f1)}-${hl(f1, R`E_i`, C.cyan, f1)}`} x={1330} y={186} size={56} p={f1} />
      <Fx s={hl(f2, R`P_i\in\operatorname{Spec}(E),\qquad L_i=\frac{hc}{P_i}`, C.dim, f2)} x={1330} y={320} size={36} p={f2} />
      <Note x={1330} y={500} w={900} anchor="c" p={nt} s="使用出生时固定的产出谱值 P_i，不再重新抽取" size={25} color={C.ink} />
      <Note x={1330} y={556} w={900} anchor="c" p={nt} s="不改图结构、不产生新节点、不改变固有频率、不取频率谱值" size={24} color={C.dim} />
      <Note x={1330} y={612} w={900} anchor="c" p={nt} s="产出不自动产生节点间利润率差异" size={24} color={C.dim} chip="定义" />
    </Sc>
  );
};

// ───────── 操作 4：定义 15 · 16 · 命题 1 增殖 ─────────
export const Prolif = ({b, f, d, accent}) => {
  const t = f / 60;
  const c1 = segE(f, d, 0.04, 0.2);
  const spec = segE(f, d, 0.1, 0.45);
  const pick = seg(f, d, 0.35, 0.62);
  const succ = segE(f, d, 0.6, 0.78);
  const f1 = segE(f, d, 0.2, 0.36);
  const f2 = segE(f, d, 0.36, 0.52);
  const f3 = segE(f, d, 0.5, 0.66);
  const f4 = segE(f, d, 0.64, 0.8);
  const nt = segE(f, d, 0.7, 0.9);
  const K = 4;
  const bars = Array.from({length: 12}, (_, i) => {
    const k = i + 1;
    return {k, h: Math.min(170, 170 * Math.pow(k, -1.5) * 1.5) * spec};
  });
  const sel = pick <= 0 ? 0 : pick >= 1 ? 2 : Math.floor(pick * 12);
  const X0 = 220;
  const Y0 = 600;
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Card x={1000} y={160} w={788} h={470} p={c1} title="增殖判据与成功率" />
      <Svg o={c1}>
        <Str x1={210} x2={520} y={186} t={t} F={1.3} A={20} color={C.cyan} />
        <Nd x={280} y={270} r={34} color={C.cyan} label="i" />
        <line x1={X0} y1={Y0} x2={920} y2={Y0} stroke={C.ink} strokeOpacity={0.3} strokeWidth={1.4} />
        {bars.map((it, i) => {
          const inWin = it.k <= K;
          const isSel = i === sel && pick > 0;
          return (
            <rect
              key={i}
              x={X0 + 14 + i * 57}
              y={Y0 - it.h}
              width={34}
              height={Math.max(0, it.h)}
              rx={3}
              fill={isSel ? C.ink : inWin ? C.green : C.faint}
              opacity={isSel ? 1 : inWin ? 0.9 : 0.5}
            />
          );
        })}
        <rect x={X0 + 8} y={Y0 - 178} width={K * 57} height={178} fill="none" stroke={C.green} strokeOpacity={0.5} strokeWidth={1.6} strokeDasharray="8 6" />
        <Label x={X0 + 8} y={Y0 - 190} s="1 ≤ k ≤ K_i" color={C.green} size={24} family={F.label} />
        <Label x={X0 + 14 + K * 57 + 24} y={Y0 - 150} s="k > K_i：失败" color={C.verm} size={24} />
        <Label x={X0 + 14} y={Y0 + 34} s="偏离量 k = 1, 2, 3, …" color={C.dim} size={22} />
        <Nd x={860} y={270} r={30} color={C.green} label="j" o={succ} pulse={succ > 0 && succ < 1 ? succ : 0} />
        <Ar x1={320} y1={270} x2={824} y2={270} color={C.green} p={succ} label="前向边 i→j" labelDy={-18} />
        <Label x={280} y={342} s="F_i" color={C.dim} size={24} anchor="middle" family={F.label} />
        <Label x={860} y={338} s="F_j = k" color={C.green} size={24} anchor="middle" family={F.label} o={succ} />
      </Svg>
      <Fx s={hl(f1, R`K_i=\left\lfloor\frac{(\widetilde R_i)_+}{h}\right\rfloor`, C.gold, f1)} x={1394} y={176} size={36} p={f1} />
      <Fx s={`${hl(f2, R`1\le k\le K_i`, C.green, f2)}\\quad\\text{成功}\\qquad ${hl(f2, R`k>K_i`, C.verm, f2)}\\quad\\text{失败}`} x={1394} y={300} size={32} p={f2} />
      <Fx s={hl(f3, R`F_j=k,\qquad E_j=hk,\qquad P_j=hn_j`, C.ink, f3)} x={1394} y={392} size={32} p={f3} />
      <Fx s={hl(f4, R`\theta_i=\sum_{f=F_i+1}^{F_i+K_i}\rho_i(f)`, C.cyan, f4)} x={1394} y={474} size={32} p={f4} />
      <Note x={CX} y={672} w={1656} anchor="c" p={nt} s="成功：新节点 j 出生，源节点支付前向边代价 E_j；新节点倾向从 (1/3,1/3,1/3) 起步" size={24} color={C.ink} />
      <Note x={CX} y={720} w={1656} anchor="c" p={nt} s="失败：不产生新节点、不支付、不建边，只记维持代价 E_i，且占去一次事件机会" size={24} color={C.dim} />
    </Sc>
  );
};

// ───────── 操作 5：定义 17 – 19 连接 ─────────
export const Connect = ({b, f, d, accent}) => {
  const t = f / 60;
  const c1 = segE(f, d, 0.04, 0.2);
  const ring = segE(f, d, 0.15, 0.4);
  const feas = segE(f, d, 0.35, 0.55);
  const arrow = segE(f, d, 0.5, 0.72);
  const pay = seg(f, d, 0.62, 0.95);
  const f1 = segE(f, d, 0.2, 0.36);
  const f2 = segE(f, d, 0.36, 0.52);
  const f3 = segE(f, d, 0.52, 0.68);
  const f4 = segE(f, d, 0.66, 0.82);
  const nt = segE(f, d, 0.72, 0.92);
  const cands = [
    {x: 760, y: 260, lab: 't₁', feas: true},
    {x: 830, y: 400, lab: 't₂', feas: true},
    {x: 760, y: 540, lab: 't₃', feas: false},
  ];
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Card x={1000} y={160} w={788} h={470} p={c1} title="候选集、可行集与成功率" />
      <Svg o={c1}>
        <Str x1={200} x2={360} y={330} t={t} F={1.3} A={18} color={C.cyan} />
        <Nd x={280} y={400} r={34} color={C.cyan} label="i" />
        <ellipse cx={790} cy={400} rx={150} ry={190} fill="none" stroke={C.ink} strokeOpacity={0.28 * ring} strokeWidth={1.6} strokeDasharray="8 8" />
        <Label x={790} y={196} s="候选集：E_t ≤ P_i" color={C.dim} size={23} anchor="middle" o={ring} />
        {cands.map((cd, i) => (
          <g key={i}>
            <Nd x={cd.x} y={cd.y} r={30} color={cd.feas ? C.green : C.faint} label={cd.lab} o={ring} />
            <circle cx={cd.x} cy={cd.y} r={44} fill="none" stroke={C.green} strokeOpacity={cd.feas ? 0.6 * feas : 0} strokeWidth={2} />
          </g>
        ))}
        <Label x={790} y={626} s="可行集：E_t ≤ 可动用余额" color={C.green} size={23} anchor="middle" o={feas} />
        <Ar x1={320} y1={400} x2={794} y2={400} color={C.green} p={arrow} flow={1} t={t} label="主动回边 i→t" labelDy={-18} />
        {[0, 1, 2].map((i) => {
          const u = (pay + i * 0.33) % 1;
          if (arrow < 1) return null;
          return <circle key={i} cx={lerp(320, 794, u)} cy={400} r={6} fill={C.gold} opacity={0.85 * Math.sin(Math.PI * u)} />;
        })}
      </Svg>
      <Fx s={hl(f1, R`\mathcal E_i^{\rm c}=\{t\in V,\ t\ne i:\ E_t\le P_i\}`, C.ink, f1)} x={1394} y={196} size={30} p={f1} />
      <Fx s={hl(f2, R`\mathcal E_i^{\circ}=\{t\in\mathcal E_i^{\rm c}:\ E_t\le\widetilde R_i\}`, C.green, f2)} x={1394} y={288} size={30} p={f2} />
      <Fx s={hl(f3, R`\chi_i=\sum_{t\in\mathcal E_i^{\circ}}\mu_{i\to t}`, C.cyan, f3)} x={1394} y={388} size={38} p={f3} />
      <Fx s={hl(f4, R`E_{i\to t}=\min(E_t,P_i)=E_t`, C.gold, f4)} x={1394} y={520} size={36} p={f4} />
      <Note x={CX} y={680} w={1656} anchor="c" p={nt} s="成功：建一条主动回边并支付被回节点固有代价 E_t，目标节点收到收入" size={24} color={C.ink} />
      <Note x={CX} y={726} w={1656} anchor="c" p={nt} s="失败：不建边、不支付、不增收入，只记维持代价 E_i；连接不产生新节点，不改变固有频率集合" size={24} color={C.dim} />
    </Sc>
  );
};

// ───────── 操作 6：定义 20 · 21 · 命题 4 倾向更新 ─────────
export const Update = ({b, f, d, accent}) => {
  const c1 = segE(f, d, 0.04, 0.2);
  const c2 = segE(f, d, 0.22, 0.4);
  const f1 = segE(f, d, 0.2, 0.36);
  const f2 = segE(f, d, 0.34, 0.5);
  const f3 = segE(f, d, 0.48, 0.64);
  const f4 = segE(f, d, 0.62, 0.8);
  const nt = segE(f, d, 0.72, 0.92);
  const V = [
    [430, 230],
    [210, 600],
    [650, 600],
  ];
  const k = segE(f, d, 0.3, 0.85);
  const q = [lerp(1 / 3, 0.22, k), lerp(1 / 3, 0.48, k), lerp(1 / 3, 0.3, k)];
  const px = V[0][0] * q[0] + V[1][0] * q[1] + V[2][0] * q[2];
  const py = V[0][1] * q[0] + V[1][1] * q[1] + V[2][1] * q[2];
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Card x={760} y={160} w={1028} h={480} p={c2} title="更新律、遗忘项与定态" />
      <Svg o={c1}>
        <polygon points={V.map((v) => v.join(',')).join(' ')} fill="rgba(156,140,240,0.05)" stroke={C.ink} strokeOpacity={0.4} strokeWidth={1.6} />
        <Nd x={V[0][0]} y={V[0][1]} r={26} color={C.cyan} label="产" labelSize={22} />
        <Nd x={V[1][0]} y={V[1][1]} r={26} color={C.gold} label="增" labelSize={22} />
        <Nd x={V[2][0]} y={V[2][1]} r={26} color={C.violet} label="连" labelSize={22} />
        <circle cx={430} cy={443} r={8} fill={C.ink} opacity={0.45} />
        <Label x={430} y={476} s="初值 (1/3,1/3,1/3)" color={C.dim} size={21} anchor="middle" />
        <circle cx={px} cy={py} r={16} fill={C.ink} opacity={0.92} />
        <circle cx={px} cy={py} r={30} fill="none" stroke={C.ink} strokeOpacity={0.4} strokeWidth={1.6} />
        <Label x={px + 28} y={py - 20} s="q_i" color={C.ink} size={26} family={F.label} />
        <Label x={430} y={660} s="成功：该操作权重升；失败：权重降、产出升" color={C.dim} size={24} anchor="middle" />
      </Svg>
      <Fx s={hl(f1, R`q'_{i,\text{增}}=q_{i,\text{增}}+\varepsilon(1-q_{i,\text{增}})`, C.green, f1)} x={1274} y={196} size={32} p={f1} />
      <Fx s={hl(f2, R`q'_{i,\text{增}}=(1-\varepsilon)q_{i,\text{增}},\quad q'_{i,\text{产}}=q_{i,\text{产}}+\varepsilon q_{i,\text{增}}`, C.gold, f2)} x={1274} y={282} size={32} p={f2} />
      <Fx s={hl(f3, R`q_i\leftarrow q_i+\lambda\left(\frac13\mathbf 1-q_i\right)`, C.violet, f3)} x={1274} y={376} size={32} p={f3} />
      <Fx s={hl(f4, R`q^*_{i,\text{增}}=\frac{\theta_i-\chi_i^2}{1-\theta_i\chi_i},\qquad q^*_{i,\text{连}}=\frac{\chi_i-\theta_i^2}{1-\theta_i\chi_i}`, C.cyan, f4)} x={1274} y={470} size={32} p={f4} />
      <Note x={CX} y={690} w={1656} anchor="c" p={nt} s="分工只在个体生涯内通过自身状态与图位置形成；子节点不从父代继承倾向" size={24} color={C.dim} />
    </Sc>
  );
};

// ───────── 操作 7：规则 1 局部转移核 ─────────
export const Kernel = ({b, f, d, accent}) => {
  const root = segE(f, d, 0.04, 0.2);
  const br = seq(f, d, 4, 0.18, 0.55);
  const sub = seq(f, d, 4, 0.45, 0.8);
  const fx = segE(f, d, 0.6, 0.82);
  const nt = segE(f, d, 0.72, 0.92);
  const top = [
    {x: 380, lab: '删点', c: C.verm},
    {x: 800, lab: '产出', c: C.cyan},
    {x: 1220, lab: '增殖', c: C.gold},
    {x: 1600, lab: '连接', c: C.violet},
  ];
  const subs = [
    {x: 1080, lab: '成功', c: C.green, from: 1220},
    {x: 1300, lab: '失败', c: C.verm, from: 1220},
    {x: 1490, lab: '成功', c: C.green, from: 1600},
    {x: 1710, lab: '失败', c: C.verm, from: 1600},
  ];
  const sA = `${hl(fx, R`K_i(\xi,\cdot)=\mathbf 1_{\{\widetilde R_i<0\}}\delta_{\mathcal D_i\xi}+q_{i,\text{产}}\delta_{\Pi_i^{\text{产}}\xi}`, C.ink, fx)}`;
  const sB = `${hl(fx, R`+\ q_{i,\text{增}}\sum_{k\ge1}\rho_i(F_i+k)K_i^{\text{增},k}(\xi,\cdot)+q_{i,\text{连}}\sum_{t\in\mathcal E_i^{\rm c}}\mu_{i\to t}\delta_{\Pi_i^{\text{连},t}\xi}`, C.ink, fx)}`;
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Svg>
        <Nd x={960} y={180} r={32} color={C.ink} label="ξ" labelSize={26} o={root} />
        {top.map((it, i) => (
          <g key={i} opacity={br[i]}>
            <Ar x1={960} y1={216} x2={it.x} y2={334} color={it.c} p={br[i]} />
            <rect x={it.x - 86} y={340} width={172} height={60} rx={10} fill={C.bg1} stroke={it.c} strokeWidth={1.8} />
            <Label x={it.x} y={378} s={it.lab} color={it.c} size={26} anchor="middle" />
          </g>
        ))}
        {subs.map((it, i) => (
          <g key={i} opacity={sub[i]}>
            <Ar x1={it.from} y1={406} x2={it.x} y2={464} color={it.c} p={sub[i]} />
            <rect x={it.x - 70} y={470} width={140} height={54} rx={10} fill={C.bg1} stroke={it.c} strokeWidth={1.6} />
            <Label x={it.x} y={504} s={it.lab} color={it.c} size={24} anchor="middle" />
          </g>
        ))}
      </Svg>
      <Fx s={sA} x={CX} y={540} size={28} p={fx} />
      <Fx s={sB} x={CX} y={600} size={28} p={fx} />
      <Note x={CX} y={740} w={1656} anchor="c" p={nt} s="成功或失败由抽到的 k 或 t 与阈值确定性判定，不另抽独立伯努利变量" size={24} color={C.dim} chip="规则" />
    </Sc>
  );
};
