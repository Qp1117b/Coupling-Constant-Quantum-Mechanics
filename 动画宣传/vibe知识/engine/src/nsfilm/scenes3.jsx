// 《节点弦》宣传片 · 场景（三）：账目、张量与乘积传递
// 口径来源：CQM_探索_节点弦_数学完整构造.md §1.2（R2）、§6、§7.3
// 版面纪律：Card 内只放行内 HTML；Svg 与 Fx 一律放在场景层（帧坐标），渲染在卡片之上。
import React from 'react';
import {C, F} from '../theme';
import {Tex} from '../lib/tex';
import {Sc, Svg, Nd, Ar, Fx, Card, Note, Label, hl, seg, segE, seq, lerp, clamp, CX} from './kit';

const R = String.raw;
const M = ({s, size = 26, color}) => <Tex size={size} color={color} display={false}>{s}</Tex>;

// ───────── 账目 1：定义 22 五通道零和 ─────────
export const Ledger = ({b, f, d, accent}) => {
  const t = f / 60;
  const c1 = segE(f, d, 0.04, 0.2);
  const bars = seq(f, d, 5, 0.12, 0.5);
  const f1 = segE(f, d, 0.3, 0.5);
  const f2 = segE(f, d, 0.48, 0.66);
  const f3 = segE(f, d, 0.62, 0.8);
  const nt = segE(f, d, 0.72, 0.92);
  const ch = [
    {lab: '产', v: 190, c: C.cyan},
    {lab: '持', v: -130, c: C.gold},
    {lab: '收', v: 100, c: C.green},
    {lab: '支', v: -110, c: C.violet},
    {lab: '余', v: -50, c: C.dim},
  ];
  const base = 400;
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Svg o={c1}>
        <line x1={190} y1={base} x2={900} y2={base} stroke={C.ink} strokeOpacity={0.4} strokeWidth={1.6} />
        {ch.map((it, i) => {
          const h = it.v * bars[i];
          return (
            <g key={i}>
              <rect x={230 + i * 135} y={h >= 0 ? base - h : base} width={84} height={Math.abs(h)} rx={5} fill={it.c} opacity={0.85} />
              <Label x={272 + i * 135} y={base + 44} s={it.lab} color={it.c} size={28} anchor="middle" />
            </g>
          );
        })}
        <Label x={190} y={base - 210} s="+ 收入侧" color={C.dim} size={23} />
        <Label x={190} y={base + 90} s="− 支出侧" color={C.dim} size={23} />
        <Label x={545} y={640} s="五个通道的流量和为零" color={C.ink} size={25} anchor="middle" />
      </Svg>
      <Fx s={hl(f1, R`x_i^{(\tau)}=P_i^{(\tau)}e_{\text{产}}-m_i^{(\tau)}e_{\text{持}}+I_i^{(\tau)}e_{\text{收}}-O_i^{(\tau)}e_{\text{支}}-R_i^{(\tau)}e_{\text{余}}`, C.ink, f1)} x={1370} y={176} size={28} p={f1} />
      <Fx s={hl(f2, R`\mathbf 1_5^\top x_i^{(\tau)}=0`, C.green, f2)} x={1370} y={282} size={44} p={f2} />
      <Fx s={hl(f3, R`P_i^{(\tau)}+I_i^{(\tau)}=O_i^{(\tau)}+m_i^{(\tau)}+R_i^{(\tau)}`, C.gold, f3)} x={1370} y={400} size={32} p={f3} />
      <Note x={1370} y={520} w={820} anchor="c" p={nt} s="即余额恒等式：产出加收入等于支出、维持与余量之和" size={24} color={C.dim} />
      <Note x={CX} y={690} w={1656} anchor="c" p={nt} s="未执行事件、也不是成功连接目标或新生节点的节点，各通道流量为零" size={24} color={C.dim} chip="恒等" />
    </Sc>
  );
};

// ───────── 账目 2：定义 23 4+1 分解与历史场 ─────────
export const Decomp = ({b, f, d, accent}) => {
  const c1 = segE(f, d, 0.04, 0.2);
  const bars = seq(f, d, 4, 0.14, 0.46);
  const layers = seq(f, d, 5, 0.3, 0.7);
  const f1 = segE(f, d, 0.22, 0.4);
  const f2 = segE(f, d, 0.38, 0.56);
  const f3 = segE(f, d, 0.54, 0.72);
  const nt = segE(f, d, 0.7, 0.9);
  const u = [
    {lab: 'P', v: 180, c: C.cyan},
    {lab: '−m', v: -120, c: C.gold},
    {lab: 'I', v: 90, c: C.green},
    {lab: '−O', v: -100, c: C.violet},
  ];
  const base = 380;
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Svg o={c1}>
        <line x1={180} y1={base} x2={780} y2={base} stroke={C.ink} strokeOpacity={0.4} strokeWidth={1.6} />
        {u.map((it, i) => {
          const h = it.v * bars[i];
          return (
            <g key={i}>
              <rect x={220 + i * 140} y={h >= 0 ? base - h : base} width={88} height={Math.abs(h)} rx={5} fill={it.c} opacity={0.85} />
              <Label x={264 + i * 140} y={base + 44} s={it.lab} color={it.c} size={26} anchor="middle" family={F.label} />
            </g>
          );
        })}
        <Label x={480} y={610} s="活性四维坐标 u_i ∈ R⁴" color={C.ink} size={25} anchor="middle" />
        {layers.map((p, i) => (
          <g key={i} opacity={p}>
            <rect x={1040 + i * 24} y={470 + i * 34} width={400} height={30} rx={7} fill={C.bg1} stroke={i === 0 ? C.faint : C.cyan} strokeOpacity={0.7} strokeWidth={1.5} />
            <Label x={1062 + i * 24} y={492 + i * 34} s={`u_i^(${i})`} color={i === 0 ? C.faint : C.cyan} size={21} family={F.label} />
          </g>
        ))}
        <Label x={1040} y={672} s="逐层历史场 H_i^(n)" color={C.ink} size={24} />
      </Svg>
      <Fx s={hl(f1, R`u_i^{(\tau)}=\bigl(P_i^{(\tau)},-m_i^{(\tau)},I_i^{(\tau)},-O_i^{(\tau)}\bigr)^\top`, C.ink, f1)} x={1330} y={166} size={30} p={f1} />
      <Fx s={hl(f2, R`R_i^{(\tau)}=\mathbf 1_4^\top u_i^{(\tau)}`, C.gold, f2)} x={1330} y={258} size={40} p={f2} />
      <Fx s={hl(f3, R`\mathcal H_i^{(n)}=(u_i^{(0)},u_i^{(1)},\dots,u_i^{(n)}),\qquad u_i^{(0)}=0`, C.cyan, f3)} x={1330} y={372} size={28} p={f3} />
      <Note x={CX} y={706} w={1656} anchor="c" p={nt} s="历史余量不能由当前层单独重构，必须保留逐层历史场" size={25} color={C.dim} chip="定义" />
    </Sc>
  );
};

// ───────── 账目 3：定义 24 · 25 收支张量与平衡张量 ─────────
export const Tensor = ({b, f, d, accent}) => {
  const c1 = segE(f, d, 0.04, 0.2);
  const cells = seq(f, d, 36, 0.1, 0.6);
  const f1 = segE(f, d, 0.22, 0.4);
  const f2 = segE(f, d, 0.38, 0.54);
  const f3 = segE(f, d, 0.52, 0.68);
  const f4 = segE(f, d, 0.66, 0.82);
  const nt = segE(f, d, 0.74, 0.92);
  const N = 5;
  const S = 62;
  const X0 = 270;
  const Y0 = 230;
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Svg o={c1}>
        {Array.from({length: N + 1}, (_, r) =>
          Array.from({length: N + 1}, (_, c) => {
            const idx = r * (N + 1) + c;
            const isStar = r === N || c === N;
            const isDiag = r === c && !isStar;
            const off = r !== c && !isStar;
            const val = isStar ? 0.5 : isDiag ? 0.85 : ((r * 7 + c * 13) % 5) / 5 * 0.7 + 0.15;
            const fill = isStar ? C.dim : isDiag ? C.gold : C.cyan;
            return (
              <rect
                key={idx}
                x={X0 + c * S}
                y={Y0 + r * S}
                width={S - 6}
                height={S - 6}
                rx={5}
                fill={fill}
                opacity={val * cells[Math.min(idx, cells.length - 1)]}
              />
            );
          })
        )}
        <Label x={X0 - 16} y={Y0 + 150} s="付出方 i" color={C.dim} size={24} anchor="end" />
        <Label x={X0 + 170} y={Y0 - 18} s="获得方 j" color={C.dim} size={24} anchor="middle" />
        <Label x={X0 + (N + 1) * S + 18} y={Y0 + (N + 1) * S + 44} s="储层顶点 ⋆" color={C.dim} size={22} anchor="end" />
        <Label x={X0} y={Y0 + (N + 1) * S + 44} s="对角元为维持代价 m_i" color={C.gold} size={24} />
      </Svg>
      <Fx s={hl(f1, R`T^{(\tau)}_{ij}=\sum_{e:i\to j,\ \tau(e)=\tau}E_e`, C.ink, f1)} x={1330} y={170} size={32} p={f1} />
      <Fx s={hl(f2, R`O^{(\tau)}=T^{(\tau)}\mathbf 1-\operatorname{diag}T^{(\tau)}`, C.violet, f2)} x={1330} y={264} size={32} p={f2} />
      <Fx s={hl(f3, R`I^{(\tau)}=\mathbf 1^\top T^{(\tau)}-\operatorname{diag}T^{(\tau)}`, C.green, f3)} x={1330} y={356} size={32} p={f3} />
      <Fx s={hl(f4, R`R^{(\tau)}=P^{(\tau)}+\mathbf 1^\top T^{(\tau)}-T^{(\tau)}\mathbf 1-\operatorname{diag}T^{(\tau)}`, C.gold, f4)} x={1330} y={448} size={28} p={f4} />
      <Note x={1330} y={560} w={820} anchor="c" p={nt} s="加入储层顶点后，每个顶点行和等于列和" size={24} color={C.dim} />
      <Note x={CX} y={700} w={1656} anchor="c" p={nt} s="删点层不定义平衡张量，总账修正只由注销项 W_τ 给出" size={24} color={C.dim} chip="恒等" />
    </Sc>
  );
};

// ───────── 账目 4：规则 R2 分配—乘积传递 ─────────
export const R2 = ({b, f, d, accent}) => {
  const t = f / 60;
  const c1 = segE(f, d, 0.04, 0.2);
  const bar = segE(f, d, 0.15, 0.4);
  const split = segE(f, d, 0.4, 0.65);
  const chain = seq(f, d, 3, 0.55, 0.85);
  const f1 = segE(f, d, 0.2, 0.36);
  const f2 = segE(f, d, 0.34, 0.5);
  const f3 = segE(f, d, 0.48, 0.64);
  const f4 = segE(f, d, 0.62, 0.78);
  const nt = segE(f, d, 0.74, 0.92);
  const X0 = 200;
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Svg o={c1}>
        <Nd x={240} y={250} r={34} color={C.cyan} label="i" />
        <rect x={X0} y={380} width={520 * bar} height={30} rx={6} fill={C.cyan} opacity={0.8} />
        <Label x={X0} y={366} s="事件前可动用余额 R̃_i" color={C.ink} size={24} />
        <rect x={X0} y={470} width={180 * split} height={30} rx={6} fill={C.gold} opacity={0.9} />
        <rect x={X0 + 190} y={470} width={330 * split} height={30} rx={6} fill={C.cyan} opacity={0.7} />
        <Label x={X0} y={456} s="传递 E_e" color={C.gold} size={24} o={split} />
        <Label x={X0 + 190} y={456} s="留存 R̃_i − E_e" color={C.cyan} size={24} o={split} />
        <Ar x1={276} y1={250} x2={584} y2={250} color={C.gold} p={split} flow={1} t={t} label="成功主动边 e" labelDy={-18} />
        <Nd x={620} y={250} r={30} color={C.gold} label="j" o={split} />
        <Ar x1={654} y1={250} x2={924} y2={250} color={C.gold} p={chain[1]} flow={1} t={t} label="r_ij" labelDy={-18} />
        <Nd x={960} y={250} r={30} color={C.gold} label="k" o={chain[1]} />
        <Label x={600} y={330} s="路径取乘积" color={C.dim} size={24} anchor="middle" o={chain[2]} />
      </Svg>
      <Fx s={hl(f1, R`\widetilde R_i^{(\tau,-)}=R_i^{H,(\tau,-)}-E_i>0`, C.ink, f1)} x={1330} y={160} size={30} p={f1} />
      <Fx s={hl(f2, R`r_e:=\frac{E_e}{\widetilde R_i^{(\tau,-)}}\in(0,1]`, C.gold, f2)} x={1330} y={252} size={38} p={f2} />
      <Fx s={hl(f3, R`r_{i,\text{留}}:=1-r_e`, C.cyan, f3)} x={1330} y={380} size={38} p={f3} />
      <Fx s={hl(f4, R`r_{i,\text{留}}\widetilde R_i^{(\tau,-)}=\widetilde R_i^{(\tau,-)}-E_e`, C.ink, f4)} x={1330} y={470} size={30} p={f4} />
      <Note x={1330} y={580} w={820} anchor="c" p={nt} s="正利润率势按 Y_j = Y_i r_ij 作乘性对齐" size={24} color={C.dim} />
      <Note x={CX} y={680} w={1656} anchor="c" p={nt} s="每个事件层至多一条主动边；失败事件或无主动边时 R2 不适用" size={24} color={C.dim} />
      <Note x={CX} y={726} w={1656} anchor="c" p={nt} s="具体解析形式、逐边校准、逆边因子与一般图推广待推（缺口 13、25、28）" size={24} color={C.dim} chip="待推" />
    </Sc>
  );
};

// ───────── 账目 5：有向闭路和乐 ─────────
export const Holonomy = ({b, f, d, accent}) => {
  const t = f / 60;
  const c1 = segE(f, d, 0.04, 0.2);
  const edges = seq(f, d, 4, 0.16, 0.6);
  const f1 = segE(f, d, 0.3, 0.5);
  const f2 = segE(f, d, 0.5, 0.7);
  const nt = segE(f, d, 0.7, 0.9);
  const P = [
    [380, 250],
    [800, 250],
    [800, 560],
    [380, 560],
  ];
  const labs = ['r₁', 'r₂', 'r₃', 'r₄'];
  const pulse = (t * 0.4) % 1;
  const seg4 = Math.min(3, Math.floor(pulse * 4));
  const u = pulse * 4 - seg4;
  const a = P[seg4];
  const c = P[(seg4 + 1) % 4];
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Svg o={c1}>
        {P.map((p, i) => {
          const q = P[(i + 1) % 4];
          return (
            <Ar
              key={i}
              x1={p[0] + (q[0] - p[0]) * 0.08}
              y1={p[1] + (q[1] - p[1]) * 0.08}
              x2={p[0] + (q[0] - p[0]) * 0.92}
              y2={p[1] + (q[1] - p[1]) * 0.92}
              color={C.gold}
              p={edges[i]}
              label={labs[i]}
              labelDy={i === 0 ? -18 : i === 2 ? 30 : 0}
            />
          );
        })}
        {P.map((p, i) => (
          <Nd key={i} x={p[0]} y={p[1]} r={30} color={C.cyan} label={['i', 'j', 'k', 'l'][i]} o={segE(f, d, 0.08 + i * 0.05, 0.24 + i * 0.05)} />
        ))}
        <circle cx={lerp(a[0], c[0], u)} cy={lerp(a[1], c[1], u)} r={9} fill={C.ink} opacity={0.9 * edges[3]} />
        <Label x={590} y={416} s="Ω_C" color={C.ink} size={44} anchor="middle" family={F.label} o={f1} />
      </Svg>
      <Fx s={hl(f1, R`\Omega_C:=\prod_{e\in C}r_e`, C.gold, f1)} x={1330} y={190} size={46} p={f1} />
      <Fx s={hl(f2, R`Y_j=Y_i\,r_{ij}`, C.ink, f2)} x={1330} y={320} size={42} p={f2} />
      <Note x={1330} y={450} w={820} anchor="c" p={nt} s="只对由主动边构成的有向闭路定义" size={24} color={C.dim} />
      <Note x={1330} y={500} w={820} anchor="c" p={nt} s="若允许逆边，须另定逆边因子 r_{e⁻¹}（缺口 13）" size={24} color={C.dim} />
      <Note x={CX} y={680} w={1656} anchor="c" p={nt} s="R2 在 Zeta 侧只承担有限图回路 zeta 与相变前非平凡环和乐反馈的乘积根据" size={24} color={C.dim} />
      <Note x={CX} y={726} w={1656} anchor="c" p={nt} s="具体解析形式、逐边校准与复化校准仍属待推" size={24} color={C.dim} chip="待推" />
    </Sc>
  );
};

// ───────── 账目 6：定理 1 · 2 回边代价单调性 ─────────
export const Monotone = ({b, f, d, accent}) => {
  const c1 = segE(f, d, 0.04, 0.2);
  const draw = segE(f, d, 0.15, 0.6);
  const f1 = segE(f, d, 0.26, 0.42);
  const f2 = segE(f, d, 0.42, 0.58);
  const f3 = segE(f, d, 0.56, 0.72);
  const nt = segE(f, d, 0.72, 0.92);
  const X0 = 230;
  const Y0 = 600;
  const Wd = 560;
  const Hd = 340;
  const pts = [];
  const N = 60;
  for (let i = 0; i <= Math.round(N * draw); i++) {
    const u = i / N;
    const x = X0 + Wd * u;
    const y = Y0 - Hd * (0.92 / (1 + 2.6 * u));
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Svg o={c1}>
        <line x1={X0} y1={Y0} x2={X0 + Wd + 30} y2={Y0} stroke={C.ink} strokeOpacity={0.4} strokeWidth={1.6} />
        <line x1={X0} y1={Y0} x2={X0} y2={Y0 - Hd - 30} stroke={C.ink} strokeOpacity={0.4} strokeWidth={1.6} />
        <Label x={X0 + Wd + 30} y={Y0 + 34} s="被回节点固有代价 E_t" color={C.dim} size={23} anchor="end" />
        <Label x={X0 + 14} y={Y0 - Hd - 14} s="源节点利润率 π_i^new" color={C.dim} size={23} />
        {pts.length > 1 ? <path d={`M${pts.join(' L')}`} fill="none" stroke={C.gold} strokeWidth={3.4} strokeLinecap="round" /> : null}
        {pts.length > 1 ? <path d={`M${pts.join(' L')}`} fill="none" stroke={C.gold} strokeWidth={10} strokeOpacity={0.12} strokeLinecap="round" /> : null}
      </Svg>
      <Fx s={hl(f1, R`\pi_i^{\rm new}(t)=\frac{R_i^{H,(-)}-E_i-E_t}{D_i^{(-)}+E_i+E_t}`, C.ink, f1)} x={1330} y={160} size={32} p={f1} />
      <Fx s={hl(f2, R`\frac{\partial\pi_i^{\rm new}}{\partial E_t}=-\frac{D_i^{(-)}+R_i^{H,(-)}}{\bigl(D_i^{(-)}+E_i+E_t\bigr)^2}<0`, C.gold, f2)} x={1330} y={290} size={34} p={f2} />
      <Fx s={hl(f3, R`\pi_t^{\rm new}=\pi_t+\frac{E_t}{D_t},\qquad \frac{\partial\pi_j}{\partial E_t}<0`, C.cyan, f3)} x={1330} y={462} size={32} p={f3} />
      <Note x={1330} y={586} w={820} anchor="c" p={nt} s="在余额可行目标集内，E_t 最小与自身利润率最大等价" size={24} color={C.ink} />
      <Note x={CX} y={680} w={1656} anchor="c" p={nt} s="该序与历史 R_i^{H,(−)}、D_i^(−) 的取值无关；被回节点利润率随 E_t 上升" size={24} color={C.dim} />
      <Note x={CX} y={726} w={1656} anchor="c" p={nt} s="限于单回边、单次连接与最简两步路径；多回边与历史推广列入缺口" size={24} color={C.dim} chip="已证" />
    </Sc>
  );
};
