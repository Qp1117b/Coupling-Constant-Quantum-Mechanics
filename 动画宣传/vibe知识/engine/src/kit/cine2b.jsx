// 《图景》v3 · 第三幕新增（发生学辩证三环节、朗兰兹/A4、时空）与第四幕（超导八环节）。
import React, {useMemo} from 'react';
import {C, F, W, H} from '../theme';
import {rnd} from '../lib/anim';
import {Scene, Svg, Formula, Node, Edge, Panel, Label, seg, segE, steps, lerp, clamp, sm, TAU} from './cine2base';

// 1. 辩证法三环节：自我限定 / 自我追逐 / 自我超越
export const PhDialectic = ({b, f, d, accent}) => {
  const t = f / 60;
  const [p1, p2, p3] = steps(f, d, 3, 0.04, 0.85);
  const field = useMemo(
    () =>
      Array.from({length: 90}, (_, i) => ({
        a: rnd(`da${i}`) * TAU,
        r: 30 + rnd(`dr${i}`) * 190,
        s: 0.4 + rnd(`ds${i}`) * 0.8,
      })),
    []
  );
  const bx = 410;
  const by = 400;
  const tail = [];
  for (let i = 0; i <= 80; i++) {
    const u = i / 80;
    const a = -Math.PI / 2 + u * TAU * 0.92;
    tail.push([960 + Math.cos(a) * 130, by + Math.sin(a) * 130]);
  }
  const perm = [0, 1, 2, 3, 4].map((i) => {
    const grp = i < 3 ? 0 : 1;
    const a = -Math.PI / 2 + (i / 5) * TAU + t * 0.25;
    return {x: 1500 + Math.cos(a) * 120, y: by + Math.sin(a) * 120, grp};
  });
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <g opacity={p1}>
          {field.map((q, i) => {
            const inside = q.r < 150 * p1;
            return <circle key={i} cx={bx + Math.cos(q.a + t * 0.1 * q.s) * q.r} cy={by + Math.sin(q.a + t * 0.1 * q.s) * q.r} r={inside ? 3.4 : 2} fill={inside ? C.gold : C.faint} opacity={inside ? 0.9 : 0.5} />;
          })}
          <circle cx={bx} cy={by} r={150} fill="none" stroke={C.gold} strokeWidth={2.6} strokeDasharray={`${TAU * 150 * p1} 2000`} transform={`rotate(-90 ${bx} ${by})`} />
          <Label x={bx - 60} y={by + 190} s="禁闭边界" color={C.gold} size={26} />
          <Label x={bx - 100} y={by + 10} s="A = A" color={C.ink} size={30} family={F.label} />
        </g>
        <g opacity={p2}>
          <polyline points={tail.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')} fill="none" stroke={C.cyan} strokeWidth={2.6} />
          <circle cx={960 + Math.cos(-Math.PI / 2 + ((t * 0.5) % 1) * TAU * 0.92) * 130} cy={by + Math.sin(-Math.PI / 2 + ((t * 0.5) % 1) * TAU * 0.92) * 130} r={9} fill={C.ink} />
          <Label x={910} y={by + 190} s="追逐剩余" color={C.cyan} size={26} />
        </g>
        <g opacity={p3}>
          {perm.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={16} fill={p.grp ? C.violet : C.green} />
          ))}
          <circle cx={1500} cy={by} r={150} fill="none" stroke={C.line} strokeWidth={1.4} />
          <Label x={1400} y={by + 190} s="3 + 2" color={C.green} size={30} family={F.label} />
        </g>
        <line x1={690} y1={220} x2={690} y2={620} stroke={C.line} strokeWidth={1} />
        <line x1={1240} y1={220} x2={1240} y2={620} stroke={C.line} strokeWidth={1} />
      </Svg>
      <Formula s="\text{自我限定：}\text{无限}\to\text{有限}" x={250} y={150} size={28} color={C.gold} p={p1} />
      <Formula s="\mu^2=\mu\ \text{（幂等）}" x={820} y={150} size={28} color={C.cyan} p={p2} />
      <Formula s="\text{自我超越：}S_5\supset S_3\times S_2" x={1320} y={150} size={28} color={C.green} p={p3} />
      <Formula s="\text{相变是重组实现，不是破缺}" x={1320} y={620} size={24} color={C.dim} p={p3} />
    </Scene>
  );
};

// 2. 朗兰兹对应 / A4 骨架
export const GsLanglands = ({b, f, d, accent}) => {
  const t = f / 60;
  const [p1, p2, p3] = steps(f, d, 3, 0.05, 0.85);
  const V = Array.from({length: 5}, (_, i) => {
    const a = -Math.PI / 2 + (i / 5) * TAU + t * 0.15;
    return [560 + Math.cos(a) * 210, 420 + Math.sin(a) * 210];
  });
  const edges = [];
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) edges.push([i, j]);
  const cls = (i, j) => {
    const d2 = Math.min(Math.abs(i - j), 5 - Math.abs(i - j));
    return d2 === 1 ? C.cyan : d2 === 2 ? C.violet : C.gold;
  };
  const mult = [
    {v: 9, m: 1, c: C.gold},
    {v: 4, m: 4, c: C.cyan},
    {v: 1, m: 5, c: C.violet},
  ];
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <g opacity={p1}>
          {edges.map(([i, j], k) => (
            <line key={k} x1={V[i][0]} y1={V[i][1]} x2={V[j][0]} y2={V[j][1]} stroke={cls(i, j)} strokeWidth={2.2} opacity={lerp(0.35, 0.95, p2)} />
          ))}
          {V.map((p, i) => (
            <Node key={i} x={p[0]} y={p[1]} r={20} color={accent} pulse={0.5 + 0.5 * Math.sin(t * 2 + i)} />
          ))}
        </g>
        <g opacity={p2}>
          <Label x={980} y={200} s="10 = 1 ⊕ 4 ⊕ 5" color={C.ink} size={34} family={F.label} />
          <Label x={980} y={245} s="五条边一组、三条环边、一条对边" color={C.dim} size={24} />
          {mult.map((m, i) => (
            <g key={i}>
              {Array.from({length: m.m}, (_, k) => (
                <rect key={k} x={1000 + k * 46} y={600 - (m.v / 9) * 170} width={36} height={(m.v / 9) * 170} fill={m.c} opacity={0.8} rx={4} transform={`translate(${i * 260} 0)`} />
              ))}
              <Label x={1000 + i * 260} y={635} s={`本征值 ${m.v}（重数 ${m.m}）`} color={m.c} size={24} />
            </g>
          ))}
        </g>
      </Svg>
      <Formula s="M=E^{\mathsf T}E:\ \operatorname{Spec}=\{9,4,1\},\ \text{重数}\{1,4,5\}" x={980} y={290} size={26} color={C.gold} p={p2} />
      <Formula s="\text{五顶点 = 完整骨架；质量对骨架内全体内容}" x={980} y={350} size={26} color={C.ink} p={p3} />
    </Scene>
  );
};

// 3. 时空 = 相变 II
export const GsSpacetime = ({b, f, d, accent}) => {
  const t = f / 60;
  const [p1, p2, p3] = steps(f, d, 3, 0.05, 0.9);
  const grid = useMemo(() => {
    const out = [];
    for (let i = 0; i < 9; i++)
      for (let j = 0; j < 5; j++)
        out.push({x: 300 + i * 150, y: 280 + j * 70, v: 0.3 + rnd(`gv${i}-${j}`) * 0.7, ph: rnd(`gp${i}-${j}`) * TAU});
    return out;
  }, []);
  const collapse = segE(f, d, 0.35, 0.7);
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        {grid.map((g, k) => {
          const v = lerp(g.v * (0.6 + 0.4 * Math.sin(t * 2 + g.ph)), 0.75, collapse);
          return (
            <g key={k} opacity={p1}>
              <circle cx={g.x} cy={g.y} r={8} fill={C.ink} opacity={0.8} />
              <line x1={g.x} y1={g.y} x2={g.x + Math.cos(g.ph) * 60 * v} y2={g.y + Math.sin(g.ph) * 60 * v} stroke={C.cyan} strokeWidth={2.4} opacity={0.8} />
            </g>
          );
        })}
        <g opacity={p2}>
          {Array.from({length: 8}, (_, i) => (
            <line key={i} x1={300} y1={280 + i * 40} x2={1500} y2={280 + i * 40} stroke={C.gold} strokeWidth={1.2} opacity={0.35} />
          ))}
          <polyline points={Array.from({length: 40}, (_, i) => `${300 + i * 30},${(620 + 18 * Math.sin(i * 0.5 + t)).toFixed(1)}`).join(' ')} fill="none" stroke={C.gold} strokeWidth={2.4} opacity={0.8} />
        </g>
      </Svg>
      <Formula s="\text{序参量}\ \mathrm{Var}_N(v_\tau)\ \text{坍缩}" x={300} y={140} size={30} color={C.gold} p={p1} />
      <Formula s="v_\tau=\sqrt{1-\frac{\varepsilon}{2\pi}}" x={900} y={140} size={30} color={C.cyan} p={p2} />
      <Formula s="c=\sqrt{\rho_s/\chi}\quad(\text{构造，未证等价})" x={1250} y={650} size={26} color={C.dim} p={p3} />
    </Scene>
  );
};

// 4. 超导八环节
export const ScChain = ({b, f, d, accent}) => {
  const t = f / 60;
  const links = [
    {k: '对易', s: '[\hat X,\hat P]=i\hbar'},
    {k: '① 声子', s: ''},
    {k: '② 亏角', s: ''},
    {k: '③ 亏角涨落', s: ''},
    {k: '④ 固有时流速', s: 'v_\tau=\sqrt{1-\varepsilon/2\pi}'},
    {k: '⑤ 全局耦合', s: '[\hat u_G,\hat v_\tau^{(j)}]=i\,☯/N'},
    {k: '⑥ 方差', s: '\sigma_v^2,\ \Gamma_n'},
    {k: '⑦ 记忆核', s: 'K(t)'},
    {k: '⑧ 记忆核积分', s: '\mathcal I_K=\int K'},
  ];
  const per = 0.1;
  const at = seg(f, d, 0.05, 0.9);
  const idx = Math.min(links.length - 1, Math.floor(at * links.length));
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        {links.map((l, i) => {
          const x = 180 + i * 190;
          const on = i <= idx;
          const pulse = i === idx ? 0.5 + 0.5 * Math.sin(t * 5) : 0;
          return (
            <g key={i}>
              {i > 0 ? <line x1={x - 60} y1={330} x2={x - 24} y2={330} stroke={on ? C.gold : C.line} strokeWidth={2.4} /> : null}
              <circle cx={x} cy={330} r={26 + 8 * pulse} fill={on ? C.bg0 : C.bg0} stroke={on ? C.gold : C.line} strokeWidth={on ? 3 : 1.6} />
              <text x={x} y={338} textAnchor="middle" fill={on ? C.ink : C.faint} fontFamily={F.label} fontSize={24}>
                {i === 0 ? '' : i}
              </text>
              <text x={x} y={410} textAnchor="middle" fill={on ? C.ink : C.faint} fontFamily={F.sans} fontSize={22}>
                {l.k.replace(/^[①-⑧]\s*/, '')}
              </text>
            </g>
          );
        })}
        <g opacity={seg(f, d, 0.05, 0.12)}>
          <Label x={200} y={200} s="八环节骨架：止于⑧，相变条件与 T_c 未推" color={C.dim} size={26} />
        </g>
      </Svg>
      <Formula s={links[idx].s || 'K(t)\ \text{与}\ \mathcal I_K\ \text{为终点}'} x={200} y={480} size={34} color={C.gold} p={1} />
      <Formula s="v_\tau=\sqrt{1-\varepsilon/2\pi},\qquad \mathcal H_{ij}(t)=\int_0^t\big(v_{\tau,i}-v_{\tau,j}\big)\,dt'" x={200} y={580} size={26} color={C.cyan} p={seg(f, d, 0.4, 0.6)} />
    </Scene>
  );
};

// 5. 两族零点分工
export const ScPairing = ({b, f, d, accent}) => {
  const t = f / 60;
  const [p1, p2, p3] = steps(f, d, 3, 0.05, 0.9);
  const trivial = [-2, -4, -6, -8, -10];
  const nontriv = [14.13, 21.02, 25.01, 30.42, 32.94];
  const wave = Array.from({length: 120}, (_, i) => {
    const u = i / 119;
    return `${(220 + u * 1400).toFixed(1)},${(640 + 50 * Math.exp(-u * 1.4) * Math.cos(u * 30 + t * 2)).toFixed(1)}`;
  }).join(' ');
  const decay = Array.from({length: 120}, (_, i) => {
    const u = i / 119;
    return `${(220 + u * 1400).toFixed(1)},${(330 - 90 * Math.exp(-u * 5)).toFixed(1)}`;
  }).join(' ');
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <g opacity={p1}>
          <line x1={220} y1={210} x2={1640} y2={210} stroke={C.line} strokeWidth={1.4} />
          {trivial.map((v, i) => (
            <g key={i}>
              <circle cx={330 + i * 260} cy={210} r={12} fill={C.gold} />
              <text x={330 + i * 260} y={180} textAnchor="middle" fill={C.dim} fontFamily={F.label} fontSize={24}>
                {`ζ(${v})`}
              </text>
            </g>
          ))}
        </g>
        <g opacity={p2}>
          <line x1={220} y1={470} x2={1640} y2={470} stroke={C.line} strokeWidth={1.4} />
          {nontriv.map((g, i) => (
            <g key={i}>
              <circle cx={330 + i * 260} cy={410} r={12} fill={C.violet} />
              <line x1={330 + i * 260} y1={470} x2={330 + i * 260} y2={410} stroke={C.violet} strokeWidth={2} />
              <text x={330 + i * 260} y={510} textAnchor="middle" fill={C.dim} fontFamily={F.label} fontSize={22}>
                {`γ=${g}`}
              </text>
            </g>
          ))}
        </g>
        <polyline points={decay} fill="none" stroke={C.gold} strokeWidth={2.4} opacity={p1} />
        <polyline points={wave} fill="none" stroke={C.violet} strokeWidth={2.4} opacity={p2} />
        <Label x={220} y={372} s="平凡零点：配对模式与电荷密度结构" color={C.gold} size={26} o={p1} />
        <Label x={220} y={560} s="非平凡零点：相变节奏与记忆不散" color={C.violet} size={26} o={p2} />
      </Svg>
      <Formula s="\zeta(-n)=0\ (n=2,4,6,\dots)" x={200} y={120} size={28} color={C.gold} p={p1} />
      <Formula s="\rho=\tfrac12+i\gamma" x={1240} y={120} size={28} color={C.violet} p={p2} />
      <Formula s="\text{平凡零点作配对算符形式核属构造，物理同一未证}" x={900} y={700} size={22} color={C.dim} p={p3} />
    </Scene>
  );
};

// 6. 正常态 OU 阻尼型核 vs 超导态质数振荡型核
export const ScKernel = ({b, f, d, accent}) => {
  const t = f / 60;
  const [p1, p2, p3] = steps(f, d, 3, 0.05, 0.9);
  const Z = [14.13, 21.02, 25.01, 30.42, 32.94, 37.59, 40.92, 43.33];
  const x0 = 260;
  const x1 = 1600;
  const ou = [];
  const pr = [];
  for (let i = 0; i <= 240; i++) {
    const u = i / 240;
    const tt = u * 3;
    ou.push(`${(x0 + u * (x1 - x0)).toFixed(1)},${(300 + 150 * Math.exp(-tt * 2.6)).toFixed(1)}`);
    let s = 0;
    for (const g of Z) s += Math.cos(g * tt) / Math.sqrt(0.25 + g * g);
    pr.push(`${(x0 + u * (x1 - x0)).toFixed(1)},${(600 - 300 * Math.exp(-tt * 0.3) * s).toFixed(1)}`);
  }
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <line x1={x0} y1={300} x2={x1} y2={300} stroke={C.line} strokeWidth={1.2} />
        <polyline points={ou.join(' ')} fill="none" stroke={C.gray} strokeWidth={2.6} opacity={p1} />
        <line x1={x0} y1={600} x2={x1} y2={600} stroke={C.line} strokeWidth={1.2} />
        <polyline points={pr.join(' ')} fill="none" stroke={C.gold} strokeWidth={2.6} opacity={p2} />
        <Label x={x0} y={270} s="正常态：OU 阻尼型，无零点谱" color={C.gray} size={26} o={p1} />
        <Label x={x0} y={470} s="超导态：质数振荡型，零点共线" color={C.gold} size={26} o={p2} />
      </Svg>
      <Formula s="C(t)\propto e^{-\Gamma t}" x={1400} y={330} size={28} color={C.gray} p={p1} />
      <Formula s="K(t)=e^{-t/2}\big(\psi(e^t)-e^t\big)" x={1150} y={470} size={28} color={C.gold} p={p2} />
      <Formula s="\text{零点共线}\iff\text{记忆不散：稳定性判据，不是 }T_c\text{ 判据}" x={240} y={690} size={24} color={C.dim} p={p3} />
    </Scene>
  );
};

// 7. 相变锚与等高不等位
export const ScAnchor = ({b, f, d, accent}) => {
  const t = f / 60;
  const [p1, p2, p3] = steps(f, d, 3, 0.05, 0.9);
  const lat = useMemo(
    () =>
      Array.from({length: 30}, (_, i) => ({
        x: 260 + (i % 6) * 150,
        y: 240 + Math.floor(i / 6) * 82,
        on: rnd(`an${i}`) > 0.45,
      })),
    []
  );
  const curve = (dy, ph, col) => {
    const pts = [];
    for (let i = 0; i <= 120; i++) {
      const u = i / 120;
      pts.push(`${(1080 + u * 680).toFixed(1)},${(500 + dy - 120 * Math.exp(-u * 2.4) * Math.cos(u * 16 + ph + t)).toFixed(1)}`);
    }
    return <polyline points={pts.join(' ')} fill="none" stroke={col} strokeWidth={2.6} />;
  };
  return (
    <Scene b={b} f={f} d={d} accent={accent}>
      <Svg>
        <g opacity={p1}>
          {lat.map((g, i) =>
            g.on ? (
              <g key={i}>
                {i % 6 !== 5 && lat[i + 1].on ? <line x1={g.x} y1={g.y} x2={g.x + 150} y2={g.y} stroke={C.gold} strokeWidth={2} /> : null}
                {i < 24 && lat[i + 6].on ? <line x1={g.x} y1={g.y} x2={g.x} y2={g.y + 82} stroke={C.gold} strokeWidth={2} /> : null}
                <circle cx={g.x} cy={g.y} r={8} fill={C.gold} />
              </g>
            ) : (
              <circle key={i} cx={g.x} cy={g.y} r={5} fill={C.faint} opacity={0.6} />
            )
          )}
          <Label x={260} y={200} s="锚核 A_τ：零亏角边极大连通子复形" color={C.gold} size={26} />
        </g>
        <g opacity={p2}>
          {curve(-30, 0, C.cyan)}
          {curve(50, 1.2, C.violet)}
          <Label x={1080} y={330} s="等高不等位：同一 K，固定相差" color={C.ink} size={26} />
        </g>
      </Svg>
      <Formula s="\mathcal H_{ij}=c_{ij}\ \ (\text{全对冻结})" x={1080} y={190} size={30} color={C.cyan} p={p2} />
      <Formula s="K(\tau_i)=K(\tau_j+c_{ij})" x={1080} y={250} size={32} color={C.violet} p={p3} />
      <Formula s="T_c=\min\{T^*,T_{\rm BKT},T_\theta\}\ \text{仅为候选形式}" x={1080} y={600} size={24} color={C.dim} p={p3} />
    </Scene>
  );
};

export const MAP_B = {
  'ph-dialectic': PhDialectic,
  'gs-langlands': GsLanglands,
  'gs-spacetime': GsSpacetime,
  'sc-chain': ScChain,
  'sc-pairing': ScPairing,
  'sc-kernel': ScKernel,
  'sc-anchor': ScAnchor,
};
