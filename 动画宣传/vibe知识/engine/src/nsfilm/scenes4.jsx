// 《节点弦》宣传片 · 场景（四）：差异动力学 + 收束
// 口径来源：CQM_探索_节点弦_数学完整构造.md §7、§8、附录 A.2
// 版面纪律：Card 内只放行内 HTML；Svg 与 Fx 一律放在场景层（帧坐标），渲染在卡片之上。
import React from 'react';
import {C, F} from '../theme';
import {Tex} from '../lib/tex';
import {Sc, Svg, Str, Nd, Ar, Fx, Card, Note, Label, Chip, hl, seg, segE, seq, lerp, CX} from './kit';

const R = String.raw;
const M = ({s, size = 26, color}) => <Tex size={size} color={color} display={false}>{s}</Tex>;

// ───────── 动力学 1：定义 29 利润率与差异度 ─────────
export const Profit = ({b, f, d, accent}) => {
  const c1 = segE(f, d, 0.04, 0.2);
  const bars = seq(f, d, 7, 0.12, 0.5);
  const mean = segE(f, d, 0.4, 0.62);
  const f1 = segE(f, d, 0.22, 0.38);
  const f2 = segE(f, d, 0.36, 0.52);
  const f3 = segE(f, d, 0.5, 0.66);
  const f4 = segE(f, d, 0.64, 0.8);
  const nt = segE(f, d, 0.74, 0.92);
  const vals = [0.42, 0.18, 0.55, 0.3, 0.12, 0.48, 0.24];
  const meanV = vals.reduce((a, x) => a + x, 0) / vals.length;
  const base = 600;
  const Hd = 340;
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Svg o={c1}>
        <line x1={200} y1={base} x2={900} y2={base} stroke={C.ink} strokeOpacity={0.4} strokeWidth={1.6} />
        {vals.map((v, i) => (
          <rect key={i} x={220 + i * 80} y={base - Hd * v * bars[i]} width={54} height={Hd * v * bars[i]} rx={5} fill={v >= meanV ? C.cyan : C.violet} opacity={0.85} />
        ))}
        <line x1={200} y1={base - Hd * meanV} x2={900} y2={base - Hd * meanV} stroke={C.gold} strokeOpacity={0.85 * mean} strokeWidth={2} strokeDasharray="10 8" />
        <Label x={900} y={base - Hd * meanV - 12} s="平均利润率 π̄" color={C.gold} size={24} anchor="end" o={mean} />
        <Label x={200} y={base + 40} s="节点利润率 π_i = R_i^H / D_i" color={C.dim} size={24} />
      </Svg>
      <Fx s={hl(f1, R`\pi_i=\frac{R_i^{H}}{D_i},\qquad D_i=\sum_{\tau\in A_i}\bigl(E_i+O_i^{(\tau)}\bigr)`, C.ink, f1)} x={1330} y={160} size={32} p={f1} />
      <Fx s={hl(f2, R`\bar\pi=\frac{\sum_{i\in V^\circ}R_i^{H}}{\sum_{i\in V^\circ}D_i}`, C.gold, f2)} x={1330} y={282} size={34} p={f2} />
      <Fx s={hl(f3, R`\operatorname{Var}_V(\pi)=\frac{1}{|V^\circ|}\sum_{i\in V^\circ}(\pi_i-\bar\pi)^2`, C.cyan, f3)} x={1330} y={412} size={32} p={f3} />
      <Fx s={hl(f4, R`g_X^{(n)}=\operatorname{Var}_{V_n}(\pi^{(n)})-\operatorname{Var}_{V_{n-1}}(\pi^{(n-1)})`, C.violet, f4)} x={1330} y={530} size={28} p={f4} />
      <Note x={CX} y={690} w={1656} anchor="c" p={nt} s="D_i = 0 的节点不参与差异度计算；初态不计算差异度" size={24} color={C.dim} chip="定义" />
    </Sc>
  );
};

// ───────── 动力学 2：五步差异动力学链 ─────────
export const Chain = ({b, f, d, accent}) => {
  const t = f / 60;
  const boxes = seq(f, d, 5, 0.06, 0.5);
  const step = Math.min(4, Math.floor(seg(f, d, 0.45, 0.95) * 5));
  const nt = segE(f, d, 0.7, 0.92);
  const items = [
    {t: '差异化', c: C.cyan, f: R`X=\pi_i=R_i^H/D_i`, s: '元对象已指定'},
    {t: '扩大化与乘积传递', c: C.gold, f: R`Y_j=Y_i\,r_{ij}`, s: '机制已给定'},
    {t: '平均化', c: C.green, f: R`\mathcal K(t),\ \bar\pi`, s: '规律已定 · 核待推'},
    {t: '危机化', c: C.verm, f: R`q_{i,\text{增}}\theta_i\to0`, s: '判据候选 · 可达性未证'},
    {t: '相变', c: C.violet, f: R`\text{质数节点量子-声子化}`, s: '主候选 · 条件性未闭合'},
  ];
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      {items.map((it, i) => (
        <Card key={i} x={132 + i * 336} y={210} w={300} h={250} p={boxes[i]} stroke={i === step ? it.c : C.line} fill={i === step ? `${it.c}18` : C.panel} sw={i === step ? 2.4 : 1.4}>
          <div style={{fontFamily: F.serif, fontSize: 30, color: it.c, lineHeight: 1.3, minHeight: 78}}>{it.t}</div>
          <div style={{marginTop: 6}}>
            <M s={it.f} size={26} color={C.ink} />
          </div>
          <div style={{marginTop: 14, fontFamily: F.sans, fontSize: 21, color: C.dim, lineHeight: 1.4}}>{it.s}</div>
        </Card>
      ))}
      <Svg>
        {items.slice(0, 4).map((_, i) => (
          <Ar key={i} x1={132 + i * 336 + 304} y1={335} x2={132 + (i + 1) * 336 - 4} y2={335} color={C.ink} p={boxes[i + 1]} w={2.2} head={12} />
        ))}
      </Svg>
      <Note x={CX} y={500} w={1656} anchor="c" p={nt} s="五步链是一般动力学规律；指定的元对象是差异化对象、扩大化对象、系统与形式" size={25} color={C.ink} />
      <Note x={CX} y={556} w={1656} anchor="c" p={nt} s="系统状态、具体形式实现、数值参数与初态均不属于差异动力学" size={24} color={C.dim} />
      <Note x={CX} y={690} w={1656} anchor="c" p={nt} s="乘积传递与闭环和乐已给定；配对—提升—零点对应未给定；质数节点量子-声子化为主候选（临-26）" size={24} color={C.dim} chip="规律" />
    </Sc>
  );
};

// ───────── 动力学 3：命题 9 扩大化与环秩 ─────────
export const Expand = ({b, f, d, accent}) => {
  const t = f / 60;
  const c1 = segE(f, d, 0.04, 0.2);
  const c2 = segE(f, d, 0.3, 0.46);
  const g1 = segE(f, d, 0.2, 0.5);
  const g2 = segE(f, d, 0.46, 0.76);
  const f1 = segE(f, d, 0.3, 0.48);
  const f2 = segE(f, d, 0.5, 0.68);
  const nt = segE(f, d, 0.7, 0.9);
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Card x={132} y={170} w={800} h={420} p={c1} title="增殖成功：节点与前向边" />
      <Card x={988} y={170} w={800} h={420} p={c2} title="连接成功：回边与环秩" />
      <Svg>
        <Nd x={330} y={380} r={32} color={C.cyan} label="i" o={c1} />
        <Nd x={620} y={380} r={30} color={C.green} label="j" o={g1} pulse={g1 > 0 && g1 < 1 ? g1 : 0} />
        <Ar x1={366} y1={380} x2={584} y2={380} color={C.green} p={g1} flow={1} t={t} label="前向边" labelDy={-18} />
        <Label x={475} y={470} s="ΔV = 1，ΔN_back = 0，Δβ₁ = 0" color={C.ink} size={26} anchor="middle" o={g1} />
        <Nd x={1190} y={380} r={32} color={C.cyan} label="i" o={c2} />
        <Nd x={1560} y={380} r={32} color={C.violet} label="t" o={c2} />
        <Ar x1={1226} y1={380} x2={1524} y2={380} color={C.violet} p={g2} flow={1} t={t} curve={70} label="回边" labelDy={-30} />
        <Label x={1375} y={470} s="ΔN_back = 1，Δβ₁ = 1" color={C.ink} size={26} anchor="middle" o={g2} />
      </Svg>
      <Fx s={hl(f1, R`\mathbb E[\Delta V\mid i]=q_{i,\text{增}}\theta_i`, C.green, f1)} x={532} y={600} size={34} p={f1} />
      <Fx s={hl(f2, R`\mathbb E[\Delta\beta_1\mid i]=\mathbb E[\Delta N_{\rm back}\mid i]=q_{i,\text{连}}\chi_i`, C.violet, f2)} x={1388} y={600} size={34} p={f2} />
      <Note x={CX} y={700} w={1656} anchor="c" p={nt} s="增殖失败按层记维持代价，使余额与增殖上界下降，形成扩大失效的负反馈路径" size={24} color={C.dim} chip="已证" />
    </Sc>
  );
};

// ───────── 动力学 4：定理 3 平均化与共享核 ─────────
export const Average = ({b, f, d, accent}) => {
  const c1 = segE(f, d, 0.04, 0.2);
  const conv = segE(f, d, 0.15, 0.9);
  const kern = segE(f, d, 0.3, 0.6);
  const f1 = segE(f, d, 0.22, 0.38);
  const f2 = segE(f, d, 0.38, 0.54);
  const f3 = segE(f, d, 0.54, 0.7);
  const f4 = segE(f, d, 0.68, 0.84);
  const nt = segE(f, d, 0.76, 0.94);
  const X0 = 220;
  const Y0 = 470;
  const Wd = 620;
  const Hd = 260;
  const mid = 0.5;
  const starts = [0.85, 0.72, 0.3, 0.18, 0.62];
  const curves = starts.map((s0, ci) => {
    const pts = [];
    for (let i = 0; i <= 60; i++) {
      const u = i / 60;
      const v = mid + (s0 - mid) * Math.exp(-3.2 * u * conv);
      pts.push(`${(X0 + Wd * u).toFixed(1)},${(Y0 - Hd * v).toFixed(1)}`);
    }
    return pts;
  });
  const kpts = [];
  for (let i = 0; i <= 60; i++) {
    const u = i / 60;
    const v = Math.exp(-4.5 * u) * (0.6 + 0.4 * Math.exp(-2 * u));
    kpts.push(`${(X0 + 260 * u).toFixed(1)},${(610 - 84 * v * kern).toFixed(1)}`);
  }
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Svg o={c1}>
        <line x1={X0} y1={Y0} x2={X0 + Wd + 20} y2={Y0} stroke={C.ink} strokeOpacity={0.4} strokeWidth={1.6} />
        <line x1={X0} y1={Y0 - Hd * mid} x2={X0 + Wd + 20} y2={Y0 - Hd * mid} stroke={C.gold} strokeOpacity={0.8} strokeWidth={1.8} strokeDasharray="10 8" />
        <Label x={X0 + Wd + 20} y={Y0 - Hd * mid - 12} s="平均利润率 π̄" color={C.gold} size={24} anchor="end" />
        {curves.map((pts, i) => (
          <path key={i} d={`M${pts.join(' L')}`} fill="none" stroke={[C.cyan, C.violet, C.green, C.blue, C.orange][i]} strokeWidth={2.8} strokeOpacity={0.85} strokeLinecap="round" />
        ))}
        <Label x={X0} y={Y0 + 36} s="节点利润率 π_i(t)" color={C.dim} size={24} />
        <line x1={X0} y1={610} x2={X0 + 280} y2={610} stroke={C.ink} strokeOpacity={0.3} strokeWidth={1.4} />
        {kpts.length > 1 ? <path d={`M${kpts.join(' L')}`} fill="none" stroke={C.ink} strokeWidth={2.4} strokeOpacity={0.85 * kern} /> : null}
        <Label x={X0 + 300} y={596} s="共享核 𝒦(t)" color={C.ink} size={23} o={kern} />
      </Svg>
      <Fx s={hl(f1, R`\int_0^\infty\mathcal K(t)\,dt=1`, C.ink, f1)} x={1330} y={150} size={34} p={f1} />
      <Fx s={hl(f2, R`\dot\pi_i(t)=-\lambda_{\rm avg}\int_0^t\mathcal K(t-t')\bigl(\pi_i(t')-\bar\pi(t')\bigr)\,dt'`, C.cyan, f2)} x={1310} y={262} size={26} p={f2} />
      <Fx s={hl(f3, R`\sum_i D_i\dot\pi_i(t)=0`, C.green, f3)} x={1330} y={372} size={38} p={f3} />
      <Fx s={hl(f4, R`\mathcal K(t)=\sum_{a=1}^{M}\frac{w_a}{\tau_a}e^{-t/\tau_a}`, C.violet, f4)} x={1330} y={470} size={30} p={f4} />
      <Note x={1330} y={626} w={820} anchor="c" p={nt} s="守恒关系对任意满足归一化的核成立" size={24} color={C.ink} />
      <Note x={CX} y={690} w={1656} anchor="c" p={nt} s="核的具体谱测度与参数待推（缺口 14、31）；纯不衰减振荡项不满足归一化" size={24} color={C.dim} chip="已证" />
    </Sc>
  );
};

// ───────── 动力学 5：待证命题 C1 危机化 ─────────
export const Crisis = ({b, f, d, accent}) => {
  const c1 = segE(f, d, 0.04, 0.2);
  const draw = segE(f, d, 0.15, 0.75);
  const f1 = segE(f, d, 0.26, 0.44);
  const f2 = segE(f, d, 0.46, 0.64);
  const stamp = segE(f, d, 0.6, 0.8);
  const nt = segE(f, d, 0.72, 0.92);
  const X0 = 220;
  const Y0 = 430;
  const Wd = 620;
  const a = [];
  const g = [];
  for (let i = 0; i <= 60; i++) {
    const u = i / 60;
    const va = Math.exp(-3.4 * u) * 0.9 + 0.04;
    const vg = 0.5 - 0.75 * u + 0.06 * Math.sin(u * 14);
    a.push(`${(X0 + Wd * u).toFixed(1)},${(Y0 - 260 * va).toFixed(1)}`);
    g.push(`${(X0 + Wd * u).toFixed(1)},${(Y0 + 150 - 300 * vg).toFixed(1)}`);
  }
  const n = Math.round(60 * draw);
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Svg o={c1}>
        <line x1={X0} y1={Y0} x2={X0 + Wd + 20} y2={Y0} stroke={C.ink} strokeOpacity={0.3} strokeWidth={1.4} />
        <line x1={X0} y1={Y0 + 150} x2={X0 + Wd + 20} y2={Y0 + 150} stroke={C.ink} strokeOpacity={0.3} strokeWidth={1.4} strokeDasharray="8 8" />
        {n > 1 ? <path d={`M${a.slice(0, n + 1).join(' L')}`} fill="none" stroke={C.gold} strokeWidth={3} strokeLinecap="round" /> : null}
        {n > 1 ? <path d={`M${g.slice(0, n + 1).join(' L')}`} fill="none" stroke={C.verm} strokeWidth={3} strokeLinecap="round" /> : null}
        <Label x={X0 + 10} y={Y0 - 250} s="扩大速率 q_增 θ_i → 0" color={C.gold} size={24} />
        <Label x={X0 + 10} y={Y0 + 190} s="差异增长率 g_X < 0" color={C.verm} size={24} />
      </Svg>
      <Fx s={hl(f1, R`q_{i,\text{增}}\theta_i\to 0`, C.gold, f1)} x={1330} y={180} size={40} p={f1} />
      <Fx s={hl(f2, R`g_X^{(n)}<0`, C.verm, f2)} x={1330} y={300} size={40} p={f2} />
      <Card x={1090} y={420} w={480} h={150} p={stamp} stroke={C.verm} fill="rgba(224,86,63,0.08)">
        <div style={{fontFamily: F.serif, fontSize: 34, color: C.verm}}>待证命题 C1</div>
        <div style={{fontFamily: F.sans, fontSize: 23, color: C.dim, marginTop: 8, lineHeight: 1.4}}>参数域存在性与可达性未证</div>
      </Card>
      <Note x={CX} y={690} w={1656} anchor="c" p={nt} s="危机化不是已证结论；分工退化（C2）在变成功率下的收敛性同样未证" size={24} color={C.dim} chip="未闭合" />
    </Sc>
  );
};

// ───────── 动力学 6：相变 ─────────
export const Phase = ({b, f, d, accent}) => {
  const t = f / 60;
  const c1 = segE(f, d, 0.04, 0.2);
  const st = seq(f, d, 3, 0.16, 0.6);
  const pent = segE(f, d, 0.4, 0.7);
  const f1 = segE(f, d, 0.3, 0.5);
  const nt = segE(f, d, 0.7, 0.92);
  const stages = [
    {x: 300, lab: '配对', c: C.cyan},
    {x: 620, lab: '提升', c: C.gold},
    {x: 940, lab: '零点对应', c: C.violet},
  ];
  const cx = 1480;
  const cy = 400;
  const Rr = 170;
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Svg o={c1}>
        {stages.map((s, i) => (
          <g key={i} opacity={st[i]}>
            <circle cx={s.x} cy={330} r={78} fill={`${s.c}14`} stroke={s.c} strokeWidth={2} />
            <Label x={s.x} y={342} s={s.lab} color={s.c} size={30} anchor="middle" />
            {i < 2 ? <Ar x1={s.x + 84} y1={330} x2={stages[i + 1].x - 84} y2={330} color={C.ink} p={st[i + 1]} w={2.2} /> : null}
          </g>
        ))}
        <Label x={620} y={196} s="机制已给定" color={C.green} size={24} anchor="middle" o={st[2]} />
        <g opacity={pent}>
          <polygon
            points={Array.from({length: 5}, (_, i) => {
              const a = (i / 5) * Math.PI * 2 - Math.PI / 2 + t * 0.05;
              return `${cx + Math.cos(a) * Rr},${cy + Math.sin(a) * Rr}`;
            }).join(' ')}
            fill="rgba(156,140,240,0.05)"
            stroke={C.violet}
            strokeOpacity={0.7}
            strokeWidth={1.8}
            strokeDasharray="9 7"
          />
          {Array.from({length: 5}, (_, i) => {
            const a = (i / 5) * Math.PI * 2 - Math.PI / 2 + t * 0.05;
            return <circle key={i} cx={cx + Math.cos(a) * Rr} cy={cy + Math.sin(a) * Rr} r={12} fill={C.bg0} stroke={C.violet} strokeWidth={2} />;
          })}
          <Label x={cx} y={cy + 12} s="A4 骨架？" color={C.violet} size={28} anchor="middle" />
          <Label x={cx} y={cy + 52} s="待推" color={C.orange} size={24} anchor="middle" />
        </g>
      </Svg>
      <Fx s={hl(f1, R`Z_F(s)=c\sum_{n\in\operatorname{Spec}_F(V)}\mathbf 1_{\{m_n\ge1\}}\,n^{-s}`, C.gold, f1)} x={620} y={470} size={32} p={f1} />
      <Note x={620} y={590} w={900} anchor="c" p={nt} s="相变 I 的质数扇区按不同频率值计有效谱权" size={24} color={C.dim} />
      <Note x={CX} y={680} w={1656} anchor="c" p={nt} s="配对—提升—零点对应未给定；质数节点量子-声子化为主候选，归一化与闭环相位条件未证（临-26）" size={24} color={C.dim} />
      <Note x={CX} y={726} w={1656} anchor="c" p={nt} s="A4 骨架、正四单纯形度量与相变形式待推；A4 五顶点不能充当质量本体" size={24} color={C.dim} chip="待推" />
    </Sc>
  );
};

// ───────── 收束 1：缺口与不能推出项 ─────────
export const Gaps = ({b, f, d, accent}) => {
  const cards = seq(f, d, 5, 0.06, 0.6);
  const nt = segE(f, d, 0.7, 0.92);
  const items = [
    {t: '算符与谱实现', n: '缺口 1–4、24、30', c: C.violet, d: '两对共轭的严格实现、谱测度与量纲锚定；整数涨落频率的来源与分布'},
    {t: '动力学概率与核', n: '缺口 5–12、14、22、31、32', c: C.orange, d: '目标选择核与调度核的具体形式、共享平均化核、路径测度与边界行为'},
    {t: '图、和乐与张量', n: '缺口 13、15、17–21、25–27', c: C.gold, d: '一般图的和乐与非平衡推广、正四单纯形度量、张量到能动张量的焊接'},
    {t: '算术链与相变待推', n: '缺口 16、23、24、28、29', c: C.cyan, d: '质数节点量子-声子化的条件性校准、相变形式与 A4 骨架'},
    {t: '外部严格化与已证前提', n: '缺口 28、29', c: C.gray, d: 'Euler 乘积与显式公式零点项的外部严格对应；RH / GRH 已证明并直接作为解析前提或稳定性判据'},
  ];
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      {items.map((it, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        return (
          <Card key={i} x={132 + col * 560} y={180 + row * 240} w={536} h={210} p={cards[i]} stroke={it.c} title={it.t} titleColor={it.c}>
            <div style={{fontFamily: F.label, fontSize: 22, color: C.dim, letterSpacing: 1}}>{it.n}</div>
            <div style={{fontFamily: F.sans, fontSize: 24, color: C.ink, marginTop: 10, lineHeight: 1.5}}>{it.d}</div>
          </Card>
        );
      })}
      <Card x={1252} y={420} w={536} h={210} p={cards[4]} stroke={C.verm} fill="rgba(224,86,63,0.06)">
        <div style={{fontFamily: F.serif, fontSize: 30, color: C.verm, lineHeight: 1.4}}>不提升为已证</div>
        <div style={{fontFamily: F.sans, fontSize: 24, color: C.ink, marginTop: 12, lineHeight: 1.5}}>缺口、待推与外部假设与定义、恒等式一并保留；不以公理声明或占位定义替代</div>
      </Card>
      <Note x={CX} y={690} w={1656} anchor="c" p={nt} s="只凭现有规则不能给出数值质量谱、质子半径或任何新的物理常数" size={24} color={C.dim} chip="缺口" />
    </Sc>
  );
};

// ───────── 收束 2：收束 ─────────
export const Close = ({b, f, d, accent}) => {
  const t = f / 60;
  const g = segE(f, d, 0.03, 0.3);
  const cols = seq(f, d, 3, 0.2, 0.6);
  const fx = segE(f, d, 0.5, 0.75);
  const end = segE(f, d, 0.72, 0.95);
  const items = [
    {t: '已证', c: C.green, d: '命题 1–11：增殖成功概率、正整数成节、连接成功率分解、倾向定态、单步期望增量、张量分解、扩大与环秩归属、有限步路径唯一性'},
    {t: '机制已给定', c: C.cyan, d: 'R2 分配—乘积传递（传递因子、留存份额、路径乘积与闭路和乐）；质数节点量子-声子化为条件性主候选，归临-26'},
    {t: '待推', c: C.orange, d: '调度核与目标选择核的具体形式、R2 的解析形式与逐边校准、共享核谱测度、全图危机化、A4 骨架与质子尺度'},
  ];
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Svg>
        {[2, 1].map((i) => (
          <Str key={i} x1={430} x2={1490} y={210} t={t - 0.06 * i} F={1.6} A={46 - i * 5} color={accent} p={g} o={0.18} w={1.8} src={false} free={false} />
        ))}
        <Str x1={430} x2={1490} y={210} t={t} F={1.6} A={46} color={accent} p={g} />
      </Svg>
      <Fx s={hl(fx, R`\mathfrak{s}_v=(v;\hat E_v,\hat F_v)`, C.ink, fx)} x={CX} y={300} size={52} p={fx} />
      {items.map((it, i) => (
        <Card key={i} x={132 + i * 560} y={440} w={536} h={250} p={cols[i]} stroke={it.c} title={it.t} titleColor={it.c}>
          <div style={{fontFamily: F.sans, fontSize: 24, color: C.ink, lineHeight: 1.55}}>{it.d}</div>
        </Card>
      ))}
      <Note x={CX} y={720} w={1656} anchor="c" p={end} s="CQM · 节点弦 —— 一根弦，一套可检验的规则" size={28} color={accent} />
    </Sc>
  );
};
