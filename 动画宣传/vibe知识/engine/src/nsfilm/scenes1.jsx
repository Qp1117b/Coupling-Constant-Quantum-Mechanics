// 《节点弦》宣传片 · 场景（一）：序 + 本体
// 口径来源：CQM_探索_节点弦_数学完整构造.md §2、§3
// 版面纪律：Card 内只放行内 HTML；Svg 与 Fx 一律放在场景层（帧坐标），渲染在卡片之上。
import React from 'react';
import {C, F} from '../theme';
import {Tex} from '../lib/tex';
import {Sc, Svg, Str, strY, Nd, Ar, Fx, FxIn, Card, Note, Label, hl, seg, segE, seq, lerp, CX} from './kit';

const R = String.raw;
const M = ({s, size = 26, color}) => <Tex size={size} color={color} display={false}>{s}</Tex>;
const chipStyle = (color) => ({
  fontFamily: F.sans,
  fontSize: 21,
  color,
  border: `1px solid ${color}66`,
  borderRadius: 4,
  padding: '2px 11px',
  background: `${color}22`,
  whiteSpace: 'nowrap',
});

// ───────── 序 1：一根弦 ─────────
export const Hook = ({b, f, d, accent}) => {
  const t = f / 60;
  const g = segE(f, d, 0.02, 0.3);
  const amp = 0.3 + 0.7 * segE(f, d, 0.18, 0.5);
  const lab = segE(f, d, 0.3, 0.52);
  const ring = seg(f, d, 0.24, 0.98);
  const X1 = 430;
  const X2 = 1490;
  const Y = 400;
  const A = 62 * amp;
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Svg>
        {[0, 1, 2].map((i) => {
          const u = (ring + i * 0.33) % 1;
          return (
            <circle key={i} cx={X1} cy={Y} r={14 + 330 * u} fill="none" stroke={accent} strokeOpacity={0.2 * (1 - u) * g} strokeWidth={2} />
          );
        })}
        {[2, 1].map((i) => (
          <Str key={i} x1={X1} x2={X2} y={Y} t={t - 0.06 * i} F={1.6} A={A - i * 6} color={accent} p={g} o={0.18} w={1.8} src={false} free={false} />
        ))}
        <Str x1={X1} x2={X2} y={Y} t={t} F={1.6} A={A} color={accent} p={g} />
        {[0, 1, 2].map((i) => {
          const u = (t * 0.33 + i / 3) % 1;
          if (u > g) return null;
          return (
            <circle key={`d${i}`} cx={lerp(X1, X2, u)} cy={Y + strY(u, t, 1.6, A)} r={4.5} fill={C.ink} opacity={0.8 * Math.sin(Math.PI * u)} />
          );
        })}
        <Label x={X1} y={Y + 78} s="振动源 · 端点" color={C.dim} size={24} anchor="middle" o={lab} />
        <Label x={X2} y={Y + 78} s="自由端" color={C.dim} size={24} anchor="middle" o={lab} />
      </Svg>
      <Fx s={hl(lab, R`\mathfrak{s}_v`, accent, lab)} x={X1 - 20} y={196} size={64} anchor="l" w={400} p={lab} />
    </Sc>
  );
};

// ───────── 序 2：弦长即固有代价 ─────────
export const Hook2 = ({b, f, d, accent}) => {
  const t = f / 60;
  const dimP = segE(f, d, 0.06, 0.3);
  const f1 = segE(f, d, 0.2, 0.45);
  const f2 = segE(f, d, 0.36, 0.6);
  const f3 = segE(f, d, 0.52, 0.76);
  const nt = segE(f, d, 0.66, 0.9);
  const X1 = 430;
  const X2 = 1490;
  const Y = 300;
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Svg>
        <Str x1={X1} x2={X2} y={Y} t={t} F={1.6} A={50} color={accent} />
        <g opacity={dimP}>
          <line x1={X1} y1={Y + 104} x2={X2} y2={Y + 104} stroke={C.ink} strokeOpacity={0.45} strokeWidth={1.6} />
          <line x1={X1} y1={Y + 90} x2={X1} y2={Y + 118} stroke={C.ink} strokeOpacity={0.45} strokeWidth={1.6} />
          <line x1={X2} y1={Y + 90} x2={X2} y2={Y + 118} stroke={C.ink} strokeOpacity={0.45} strokeWidth={1.6} />
        </g>
      </Svg>
      <Note x={CX} y={Y + 124} w={1656} anchor="c" p={dimP} s="弦长 = 固有代价" size={27} color={C.ink} />
      <Fx s={hl(f1, R`E_v^{\rm 固有}=hF_v`, C.gold, f1)} x={620} y={462} size={46} p={f1} />
      <Fx s={hl(f2, R`L_v^{\rm 固有}=\frac{c}{F_v}`, C.cyan, f2)} x={1300} y={462} size={46} p={f2} />
      <Fx s={hl(f3, R`L_v=\frac{hc}{P_v}`, C.violet, f3)} x={CX} y={584} size={42} p={f3} />
      <Note x={CX} y={750} w={1656} anchor="c" p={nt} s="弦长参数与两类长度像的定量对应未给定" chip="缺口" size={24} />
    </Sc>
  );
};

// ───────── 本体 1：定义 1 节点弦 ─────────
export const Def = ({b, f, d, accent}) => {
  const t = f / 60;
  const p0 = segE(f, d, 0.04, 0.16);
  const p1 = segE(f, d, 0.16, 0.3);
  const p2 = segE(f, d, 0.3, 0.44);
  const p3 = segE(f, d, 0.44, 0.58);
  const c1 = segE(f, d, 0.2, 0.36);
  const c2 = segE(f, d, 0.34, 0.5);
  const c3 = segE(f, d, 0.48, 0.64);
  const bx = segE(f, d, 0.6, 0.8);
  const s = `${hl(p0, R`\mathfrak{s}_v`, C.ink, p0)}=(\\ ${hl(p1, 'v', C.gold, p1)}\\ ;\\ ${hl(p2, R`\hat E_v`, C.cyan, p2)}\\ ,\\ ${hl(p3, R`\hat F_v`, C.violet, p3)}\\ )`;
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Fx s={s} x={CX} y={176} size={64} p={p0} />
      <Card x={132} y={340} w={480} h={150} p={c1} stroke={C.gold} fill="rgba(232,184,109,0.06)" title={<M s="v" size={30} color={C.gold} />}>
        <div style={{fontFamily: F.sans, fontSize: 27, color: C.ink, lineHeight: 1.5}}>因果节点 —— 存在单位</div>
      </Card>
      <Card x={660} y={340} w={480} h={150} p={c2} stroke={C.cyan} fill="rgba(95,208,224,0.06)" title={<M s={R`\hat E_v`} size={30} color={C.cyan} />}>
        <div style={{fontFamily: F.sans, fontSize: 27, color: C.ink, lineHeight: 1.5}}>节点代价能量算符 · 存在论代价</div>
      </Card>
      <Card x={1188} y={340} w={480} h={150} p={c3} stroke={C.violet} fill="rgba(156,140,240,0.06)" title={<M s={R`\hat F_v`} size={30} color={C.violet} />}>
        <div style={{fontFamily: F.sans, fontSize: 27, color: C.ink, lineHeight: 1.5}}>节点再生产频率算符</div>
      </Card>
      <Svg o={bx}>
        <rect x={330} y={540} width={1260} height={220} rx={14} fill="rgba(255,255,255,0.02)" stroke={C.ink} strokeOpacity={0.28} strokeWidth={1.4} strokeDasharray="8 8" />
        <Nd x={520} y={660} r={30} color={C.cyan} label="i" />
        <Nd x={900} y={660} r={30} color={C.cyan} label="j" />
        <Ar x1={556} y1={660} x2={864} y2={660} color={C.gold} p={segE(f, d, 0.66, 0.86)} flow={1} t={t} label="因果边 e" labelDy={-18} />
        <Nd x={1300} y={660} r={30} color={C.violet} label="t" />
        <Ar x1={936} y1={660} x2={1264} y2={660} color={C.gold} p={segE(f, d, 0.72, 0.92)} flow={1} t={t} label="因果边 e′" labelDy={-18} />
      </Svg>
      <Note x={CX} y={556} w={1260} anchor="c" p={bx} s="因果边：节点间的有向边表关系，外置于节点弦定义" size={25} color={C.dim} />
    </Sc>
  );
};

// ───────── 本体 2：定义 2 边角色 ─────────
export const Edges = ({b, f, d, accent}) => {
  const t = f / 60;
  const n = seq(f, d, 4, 0.05, 0.4);
  const e1 = segE(f, d, 0.16, 0.36);
  const e2 = segE(f, d, 0.24, 0.44);
  const e3 = segE(f, d, 0.32, 0.52);
  const eb = segE(f, d, 0.44, 0.66);
  const c1 = segE(f, d, 0.3, 0.5);
  const c2 = segE(f, d, 0.46, 0.66);
  const c3 = segE(f, d, 0.62, 0.82);
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Card x={1040} y={170} w={748} h={170} p={c1} title="生成树前提">
        <FxIn s={hl(c1, R`N_{\rm fwd}=V-1`, C.gold, c1)} size={38} p={c1} />
        <div style={{fontFamily: F.sans, fontSize: 24, color: C.dim, lineHeight: 1.45}}>每个非根节点恰有一条入向前向边；该前提的必然性列缺口</div>
      </Card>
      <Card x={1040} y={360} w={748} h={170} p={c2} title="有向多重图">
        <div style={{fontFamily: F.sans, fontSize: 25, color: C.ink, lineHeight: 1.5}}>回边可形成有向环；边只带有向性、正负角色、支付代价与重数</div>
        <div style={{fontFamily: F.sans, fontSize: 24, color: C.dim, marginTop: 8, lineHeight: 1.45}}>前向边给出树形偏序；含环完整图不得直接当作偏序集</div>
      </Card>
      <Card x={1040} y={550} w={748} h={140} p={c3} title="自环骨架">
        <div style={{fontFamily: F.sans, fontSize: 25, color: C.ink, lineHeight: 1.5}}>单节点加自环的拓扑形态；自环不计入连接所建回边</div>
      </Card>
      <Svg>
        <Ar x1={325} y1={395} x2={595} y2={250} color={C.cyan} p={e1} flow={1} t={t} label="前向边" labelDy={-16} />
        <Ar x1={325} y1={445} x2={595} y2={590} color={C.cyan} p={e2} flow={1} t={t} label="前向边" labelDy={26} />
        <Ar x1={650} y1={250} x2={910} y2={395} color={C.cyan} p={e3} flow={1} t={t} label="前向边" labelDy={-16} />
        <Ar x1={905} y1={425} x2={335} y2={425} color={C.violet} p={eb} flow={1} t={t} curve={-36} label="回边" labelDy={-14} />
        <Nd x={300} y={420} r={30} color={C.gold} label="root" labelSize={20} o={n[0]} />
        <Nd x={620} y={230} r={30} color={C.cyan} label="j₁" o={n[1]} />
        <Nd x={620} y={610} r={30} color={C.cyan} label="j₂" o={n[2]} />
        <Nd x={940} y={420} r={30} color={C.cyan} label="j₃" o={n[3]} />
        <Label x={200} y={700} s="主动边：发出、记负　　被动边：接收、记正" color={C.ink} size={25} o={segE(f, d, 0.4, 0.6)} />
        <Label x={200} y={742} s="不预设内积、夹角或所在空间" color={C.dim} size={24} o={segE(f, d, 0.5, 0.7)} />
      </Svg>
    </Sc>
  );
};

// ───────── 本体 3：定义 3 两对共轭 ─────────
export const Conj = ({b, f, d, accent}) => {
  const t = f / 60;
  const c1 = segE(f, d, 0.05, 0.2);
  const c2 = segE(f, d, 0.3, 0.45);
  const f11 = segE(f, d, 0.14, 0.3);
  const f12 = segE(f, d, 0.24, 0.4);
  const f21 = segE(f, d, 0.38, 0.54);
  const f22 = segE(f, d, 0.48, 0.64);
  const f23 = segE(f, d, 0.58, 0.74);
  const nb = segE(f, d, 0.7, 0.88);
  const wE = 150 + 80 * Math.sin(t * 1.1);
  const wT = 26000 / wE;
  const wL = 150 + 80 * Math.sin(t * 1.1 + 1.3);
  const wF = 26000 / wL;
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Card x={132} y={160} w={800} h={430} p={c1} title="E–T 共轭" titleColor={C.gold} />
      <Card x={988} y={160} w={800} h={430} p={c2} title="L–F 共轭" titleColor={C.cyan} />
      <Card x={132} y={616} w={1656} h={170} p={nb}>
        <div style={{fontFamily: F.sans, fontSize: 26, color: C.ink, lineHeight: 1.5}}>
          两对共轭关系不得同时取定；独立成谱的只有频率谱 <M s={R`\operatorname{Spec}(F)`} color={C.cyan} /> 与能量谱 <M s={R`\operatorname{Spec}(E)`} color={C.gold} />
        </div>
        <div style={{fontFamily: F.sans, fontSize: 25, color: C.dim, marginTop: 10, lineHeight: 1.5, display: 'flex', alignItems: 'center', gap: 12}}>
          <span>
            <M s={R`\tau_i=1/F_i`} /> 与 <M s={R`L_i=hc/P_i`} /> 是固定系数倒数像，不是独立谱；不能写成 <M s={R`\hat T=1/\hat F`} />
          </span>
          <span style={chipStyle(C.violet)}>待严谨 · 缺口 1</span>
        </div>
      </Card>
      <Fx s={hl(f11, R`[\hat E_v,\hat T_v]=i\hbar`, C.gold, f11)} x={532} y={226} size={46} p={f11} />
      <Fx s={hl(f12, R`\Delta E\,\Delta T\ge \frac{\hbar}{2}`, C.ink, f12)} x={532} y={322} size={38} p={f12} />
      <Fx s={hl(f21, R`[\hat L_e,\hat F_v]=ic`, C.cyan, f21)} x={1388} y={226} size={46} p={f21} />
      <Fx s={hl(f22, R`\Delta L\,\Delta F\ge \frac{c}{2}`, C.ink, f22)} x={1388} y={322} size={38} p={f22} />
      <Fx s={hl(f23, R`e^{i\theta\hat F}\hat L e^{-i\theta\hat F}=\hat L+\theta c`, C.dim, f23)} x={1388} y={424} size={30} p={f23} />
      <Svg o={f12}>
        <rect x={210} y={452} width={wE} height={16} rx={8} fill={C.gold} opacity={0.85} />
        <rect x={210} y={492} width={wT} height={16} rx={8} fill={C.cyan} opacity={0.85} />
        <Label x={210} y={442} s="ΔE" color={C.gold} size={22} family={F.label} />
        <Label x={210} y={536} s="ΔT" color={C.cyan} size={22} family={F.label} />
      </Svg>
      <Svg o={f22}>
        <rect x={1066} y={522} width={wL} height={14} rx={7} fill={C.cyan} opacity={0.85} />
        <rect x={1066} y={552} width={wF} height={14} rx={7} fill={C.violet} opacity={0.85} />
      </Svg>
    </Sc>
  );
};

// ───────── 本体 4：两套独立的谱 ─────────
export const Spectra = ({b, f, d, accent}) => {
  const c1 = segE(f, d, 0.05, 0.22);
  const c2 = segE(f, d, 0.28, 0.45);
  const g1 = segE(f, d, 0.12, 0.5);
  const g2 = segE(f, d, 0.35, 0.72);
  const f1 = segE(f, d, 0.3, 0.52);
  const f2 = segE(f, d, 0.52, 0.74);
  const nb = segE(f, d, 0.7, 0.9);
  const bars = (n, p, sig) =>
    Array.from({length: n}, (_, i) => {
      const k = i + 1;
      return {k, hgt: Math.min(190, 190 * Math.pow(k, -sig) * 1.6) * p};
    });
  const L = bars(12, g1, 1.6);
  const E = bars(12, g2, 1.4);
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Card x={132} y={160} w={800} h={450} p={c1} title="频率谱 ρ_i(f)" titleColor={C.cyan} />
      <Card x={988} y={160} w={800} h={450} p={c2} title="能量谱 σ_E(n)" titleColor={C.gold} />
      <Card x={132} y={632} w={1656} h={160} p={nb}>
        <div style={{fontFamily: F.sans, fontSize: 26, color: C.ink, lineHeight: 1.5}}>
          两套独立自由度：<M s={R`P_i`} color={C.gold} /> 不由 <M s={R`hF_i`} color={C.cyan} /> 算出，<M s={R`F_i`} color={C.cyan} /> 也不由 <M s={R`P_i/h`} color={C.gold} /> 反算
        </div>
        <div style={{fontFamily: F.sans, fontSize: 25, color: C.dim, marginTop: 10, lineHeight: 1.5, display: 'flex', alignItems: 'center', gap: 12}}>
          <span>谱分布族是模型假设；取无参数固定分布时 <M s={R`\sigma,s_E`} /> 退出参数表，只余 <M s={R`\varepsilon,\lambda`} /></span>
          <span style={chipStyle(C.violet)}>模型假设</span>
        </div>
      </Card>
      <Svg>
        <line x1={200} y1={430} x2={860} y2={430} stroke={C.ink} strokeOpacity={0.3} strokeWidth={1.4} />
        {L.map((it, i) => (
          <rect key={i} x={218 + i * 53} y={430 - it.hgt} width={30} height={Math.max(0, it.hgt)} rx={3} fill={C.cyan} opacity={0.85} />
        ))}
        <Label x={233} y={462} s="F_i+1" color={C.dim} size={20} anchor="middle" family={F.label} />
        <Label x={274} y={462} s="F_i+2" color={C.dim} size={20} family={F.label} />
        <Label x={848} y={462} s="⋯" color={C.dim} size={22} anchor="middle" />
        <line x1={1056} y1={430} x2={1716} y2={430} stroke={C.ink} strokeOpacity={0.3} strokeWidth={1.4} />
        {E.map((it, i) => (
          <rect key={i} x={1074 + i * 53} y={430 - it.hgt} width={30} height={Math.max(0, it.hgt)} rx={3} fill={C.gold} opacity={0.85} />
        ))}
        <Label x={1089} y={462} s="1" color={C.dim} size={20} anchor="middle" family={F.label} />
        <Label x={1142} y={462} s="2" color={C.dim} size={20} anchor="middle" family={F.label} />
        <Label x={1704} y={462} s="⋯" color={C.dim} size={22} anchor="middle" />
      </Svg>
      <Fx s={hl(f1, R`\rho_i(f)=\frac{f^{-\sigma}}{\zeta(\sigma,F_i+1)}`, C.cyan, f1)} x={532} y={476} size={34} p={f1} />
      <Fx s={hl(f2, R`\sigma_E(n)=\frac{n^{-s_E}}{\zeta(s_E)}`, C.gold, f2)} x={1388} y={476} size={34} p={f2} />
    </Sc>
  );
};

// ───────── 本体 5：固有层 ─────────
export const Proper = ({b, f, d, accent}) => {
  const t = f / 60;
  const s1 = segE(f, d, 0.05, 0.25);
  const lad = seq(f, d, 5, 0.18, 0.58);
  const f1 = segE(f, d, 0.3, 0.5);
  const f2 = segE(f, d, 0.45, 0.65);
  const f3 = segE(f, d, 0.6, 0.8);
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Svg>
        <Str x1={220} x2={820} y={280} t={t} F={1.2} A={40} color={accent} p={s1} />
        <Label x={520} y={372} s="原初节点：F_root = 1" color={C.ink} size={26} anchor="middle" o={s1} />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} opacity={lad[i]}>
            <rect x={1080} y={196 + i * 54} width={120 + i * 110} height={26} rx={5} fill={i === 0 ? C.gold : C.cyan} opacity={0.82} />
            <Label x={1060} y={216 + i * 54} s={`F=${i + 1}`} color={C.dim} size={23} anchor="end" family={F.label} />
            <Label x={1080 + 120 + i * 110 + 16} y={216 + i * 54} s={`E = ${i + 1}h`} color={C.dim} size={23} family={F.label} />
          </g>
        ))}
      </Svg>
      <Fx s={`${hl(f1, R`F_i\in\mathbb Z_{>0}`, C.cyan, f1)}\\qquad ${hl(f1, R`\tau_i=\frac{1}{F_i}`, C.ink, f1)}\\qquad ${hl(f1, R`E_i=hF_i`, C.gold, f1)}`} x={CX} y={440} size={40} p={f1} />
      <Fx s={`${hl(f2, R`E_i^{\rm 固有}\tau_i=h`, C.ink, f2)}\\qquad ${hl(f2, R`L_i^{\rm 固有}=\frac{c}{F_i}`, C.cyan, f2)}`} x={CX} y={556} size={38} p={f2} />
      <Fx s={`${hl(f3, R`F_{\rm root}=1`, C.gold, f3)}\\qquad ${hl(f3, R`\tau_{\rm root}=1`, C.ink, f3)}\\qquad ${hl(f3, R`E_{\rm root}=h`, C.gold, f3)}`} x={CX} y={690} size={38} p={f3} />
    </Sc>
  );
};

// ───────── 本体 6：存活判据与零利润点 ─────────
export const Survive = ({b, f, d, accent}) => {
  const c1 = segE(f, d, 0.05, 0.22);
  const grow = segE(f, d, 0.2, 0.7);
  const f1 = segE(f, d, 0.3, 0.5);
  const f2 = segE(f, d, 0.45, 0.65);
  const f3 = segE(f, d, 0.58, 0.78);
  const nt = segE(f, d, 0.7, 0.9);
  const base = 620;
  const hE = 200;
  const hP = 120 + 150 * grow;
  const ok = hP >= hE;
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Card x={132} y={170} w={700} h={560} p={c1} title="产出与代价" />
      <Svg o={c1}>
        <line x1={220} y1={base} x2={760} y2={base} stroke={C.ink} strokeOpacity={0.35} strokeWidth={1.6} />
        <line x1={220} y1={base - hE} x2={760} y2={base - hE} stroke={C.gold} strokeOpacity={0.7} strokeWidth={1.6} strokeDasharray="10 8" />
        <rect x={300} y={base - hP} width={120} height={hP} rx={6} fill={C.cyan} opacity={0.85} />
        <rect x={520} y={base - hE} width={120} height={hE} rx={6} fill={C.gold} opacity={0.85} />
        <Label x={360} y={base + 38} s="产出 P_i" color={C.cyan} size={26} anchor="middle" />
        <Label x={580} y={base + 38} s="代价 E_i" color={C.gold} size={26} anchor="middle" />
        <Label x={770} y={base - hE + 8} s="零利润线" color={C.gold} size={22} anchor="end" />
        <Label x={360} y={base - hP - 16} s={ok ? '存活' : '亏损层'} color={ok ? C.green : C.verm} size={26} anchor="middle" />
      </Svg>
      <Fx s={hl(f1, R`P_i-E_i\ge 0`, C.green, f1)} x={1330} y={176} size={54} p={f1} />
      <Fx s={hl(f2, R`P_i=E_i=hF_i`, C.gold, f2)} x={1330} y={296} size={44} p={f2} />
      <Fx s={hl(f3, R`L_i=\frac{hc}{P_i}\le \frac{c}{F_i}`, C.cyan, f3)} x={1330} y={404} size={42} p={f3} />
      <Note x={1330} y={596} w={900} anchor="c" p={nt} s="零利润点是 P_i = E_i 的边界；长度刻度只作换算，不进账目" size={25} color={C.dim} />
      <Note x={1330} y={650} w={900} anchor="c" p={nt} s="n_i < F_i 时处于亏损层；可动用余额为负时按 R1 删点" size={24} color={C.dim} />
    </Sc>
  );
};

// ───────── 本体 7：节点状态 ─────────
export const State = ({b, f, d, accent}) => {
  const p = seq(f, d, 8, 0.06, 0.5);
  const items = [
    ['F_i', '固有频率', C.cyan],
    ['E_i=hF_i', '能量刻度代价', C.gold],
    ['P_i', '产出谱值', C.gold],
    ['R_i^H', '历史剩余', C.cyan],
    ['D_i', '历史总付出', C.cyan],
    ['q_i', '操作倾向', C.violet],
    [R`\vec e_i`, '因果边表', C.violet],
    [R`\mathcal H_i`, '逐层历史场', C.dim],
  ];
  const s = `${hl(p[0], 'F_i', C.cyan, p[0])},\\ ${hl(p[1], 'E_i', C.gold, p[1])},\\ ${hl(p[2], 'P_i', C.gold, p[2])},\\ ${hl(p[3], 'R_i^H', C.cyan, p[3])},\\ ${hl(p[4], 'D_i', C.cyan, p[4])},\\ ${hl(p[5], 'q_i', C.violet, p[5])},\\ ${hl(p[6], R`\vec e_i`, C.violet, p[6])},\\ ${hl(p[7], R`\dots`, C.dim, 0)}`;
  const cardP = seq(f, d, 8, 0.16, 0.7);
  return (
    <Sc b={b} f={f} d={d} accent={accent}>
      <Fx s={`\\xi_i=(\\ ${s}\\ )`} x={CX} y={186} size={58} p={p[0]} />
      {items.map((it, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        return (
          <Card key={i} x={132 + col * 422} y={350 + row * 160} w={390} h={120} p={cardP[i]} stroke={it[2]}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <M s={it[0]} size={30} color={it[2]} />
              <div style={{fontFamily: F.sans, fontSize: 23, color: C.ink, lineHeight: 1.4}}>{it[1]}</div>
            </div>
          </Card>
        );
      })}
      <Note x={CX} y={694} w={1656} anchor="c" p={segE(f, d, 0.7, 0.9)} s="未列出的内部记忆与图指针按需要记入历史场；边表是按边索引的形式向量" size={25} color={C.dim} />
    </Sc>
  );
};
