import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_MONO} from '../theme';
import {progress, easeOutCubic, easeOutBack, easeInOutCubic, smooth, lerp} from '../anim';
import {Footnote, Panel} from '../components';
import {KineticText, Tag} from '../vibe';
import {SCHead, Stage, Formula, SoftCard, LegendRow} from './scCommon';

const TOTAL = 7200;

// 稳定伪随机
const rnd = i => {
  const a = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return a - Math.floor(a);
};

// ===========================================================================
// 1/6 · 次序不能倒：先配对，再质数化
// ===========================================================================
const R1 = ({f}) => {
  const h = f;
  const pairT = (h / 60) % (Math.PI * 2);
  const labelsP = smooth(h, 280, 480);
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="14 · 配对与质数化 · 01 / 06" title="次序不能倒：先**配对**，再质数化。" color={C.violet} badge="环 12 → 13.A" />
      <div style={{position: 'absolute', inset: 0}}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
  {/* 中间箭头 */}
  <g opacity={easeOutCubic(progress(h, 130, 200))}>
            <path d="M 914 560 C 946 560, 966 560, 1004 560" fill="none" stroke={C.violet} strokeWidth={7} strokeLinecap="round" />
            <path d="M 986 540 L 1008 560 L 986 580" fill="none" stroke={C.violet} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
            <text x={960} y={530} textAnchor="middle" fontFamily={FONT_ZH} fontSize={20} fontWeight={700} fill={C.violet}>后一步</text>
          </g>
  <g opacity={easeOutCubic(progress(h, 500, 570))}>
            <rect x={104} y={888} width={1712} height={84} rx={22} fill="rgba(124,77,224,0.09)" stroke={`${C.violet}55`} strokeWidth={2} />
            <text x={960} y={942} textAnchor="middle" fontFamily={FONT_ZH} fontSize={35} fontWeight={800} fill={C.ink}>
              质数化是配对算符在节点侧的<tspan fill={C.violet}>实现</tspan>，不是前提。
            </text>
          </g>
        </svg>
<SoftCard style={{left: 104, top: 296, width: 790, height: 570}}>
          <svg width={790} height={570} viewBox="0 0 790 570">
            <text x={40} y={46} fontFamily={FONT_ZH} fontSize={24} fontWeight={800} fill={C.violet}>① 配对算符化 / 概率化</text>
            <text x={40} y={80} fontFamily={FONT_ZH} fontSize={21} fill={C.mute}>先在关系层长出成对结构与概率</text>
            {[0, 1, 2, 3].map(k => {
              const a = -Math.PI / 2 + (k / 4) * Math.PI * 2 + 0.4;
              const bx = 395 + Math.cos(a) * 178;
              const by = 318 + Math.sin(a) * 150;
              const off = 0.52;
              const p1 = {x: bx + Math.cos(a - Math.PI / 2 + off) * 44, y: by + Math.sin(a - Math.PI / 2 + off) * 38};
              const p2 = {x: bx + Math.cos(a + Math.PI / 2 - off) * 44, y: by + Math.sin(a + Math.PI / 2 - off) * 38};
              const pulse = 0.5 + 0.5 * Math.sin(pairT * 2 + k * 1.5);
              return (
                <g key={k}>
                  <ellipse cx={bx} cy={by} rx={68} ry={44} fill={C.violet} opacity={0.08 + 0.08 * pulse} transform={`rotate(${(a * 180) / Math.PI + 90} ${bx} ${by})`} />
                  <path d={`M ${p1.x} ${p1.y} Q ${bx} ${by - 34} ${p2.x} ${p2.y}`} fill="none" stroke={C.violet} strokeWidth={5} strokeLinecap="round" opacity={0.55 + 0.3 * pulse} />
                  <circle cx={p1.x} cy={p1.y} r={20} fill={C.paperHi} stroke={C.violet} strokeWidth={4} />
                  <circle cx={p2.x} cy={p2.y} r={20} fill={C.paperHi} stroke={C.violet} strokeWidth={4} />
                  <circle cx={p1.x} cy={p1.y} r={8} fill={C.violet} />
                  <circle cx={p2.x} cy={p2.y} r={8} fill={C.violet} />
                </g>
              );
            })}
            <circle cx={395} cy={318} r={58 + 6 * Math.sin(h / 22)} fill={C.paperHi} stroke={C.violet} strokeWidth={4} />
            <text x={395} y={312} textAnchor="middle" fontFamily={FONT_MATH} fontSize={34} fontWeight={700} fill={C.violet}>P̂</text>
            <text x={395} y={340} textAnchor="middle" fontFamily={FONT_ZH} fontSize={20} fill={C.violet}>配对算符</text>
            <text x={395} y={520} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fill={C.ink2}>关系先成对：此时还没有“质数节点”</text>
          </svg>
        </SoftCard>
<div style={{position: 'absolute', inset: 0, opacity: easeOutCubic(progress(h, 40, 110))}}>
          <SoftCard style={{left: 1030, top: 296, width: 786, height: 570}}>
            <svg width={786} height={570} viewBox="0 0 786 570">
              <text x={40} y={46} fontFamily={FONT_ZH} fontSize={24} fontWeight={800} fill={C.violet}>② 节点质数化</text>
              <text x={40} y={80} fontFamily={FONT_ZH} fontSize={21} fill={C.mute}>把配对算符实现到节点侧的频率阶梯上</text>
              {[2, 3, 5, 7, 11, 13].map((p, i) => {
                const x = 100 + i * 116;
                const y = 330 + 46 * Math.sin(i * 1.8 + 0.4);
                const pop = easeOutBack(progress(h, 160 + i * 45, 210 + i * 45));
                return (
                  <g key={p}>
                    <line x1={x} y1={y} x2={x} y2={y - 48} stroke={C.violet} strokeWidth={3} strokeDasharray="4 6" opacity={0.4} />
                    <circle cx={x} cy={y} r={30} fill={C.paperHi} stroke={C.violet} strokeWidth={4.5} />
                    <circle cx={x} cy={y} r={9} fill={C.violet} />
                    <g opacity={Math.min(1, pop * 1.6)} transform={`translate(${x} ${y - 78}) scale(${(0.65 + 0.35 * pop).toFixed(3)})`}>
                      <rect x={-32} y={-25} width={64} height={48} rx={14} fill={C.violet} />
                      <text x={0} y={10} textAnchor="middle" fontFamily={FONT_MATH} fontSize={30} fontWeight={700} fill={C.white}>{p}</text>
                    </g>
                  </g>
                );
              })}
              <text x={393} y={474} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fill={C.ink2} opacity={labelsP}>节点标签像“读数”一样出现，</text>
              <text x={393} y={508} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fill={C.ink2} opacity={labelsP}>不是本体断言。</text>
            </svg>
          </SoftCard>
</div>
      </div>
      <Footnote>次序：先配对算符化／概率化，后节点质数化（环 12 → 环 13.A）· 平凡零点形式核为构造读法，物理同一未证（临-5、临-6、G22）· “节点=质数”不是本体断言</Footnote>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 2/6 · 平凡零点，排出一列偶数阶梯
// ===========================================================================
const R2 = ({f}) => {
  const h = f - 1200;
  const drive = smooth(h, 480, 1020);
  const zeros = [2, 4, 6, 8, 10];
  const barX = i => 540 + i * 92;
  const barBase = 420;
  const barH = n => 220 * (2 / n);
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="14 · 配对与质数化 · 02 / 06" title="平凡零点，排出一列**偶数阶梯**。" color={C.violet} badge="构造读法" />
      <div style={{position: 'absolute', inset: 0}}>
<SoftCard style={{left: 104, top: 296, width: 1030, height: 570}}>
          <svg width={1030} height={570} viewBox="0 0 1030 570">
            <text x={38} y={44} fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.ink2}>ζ(s) 的平凡零点 → 偶数通道 → 配对权重</text>
            {/* 左：平凡零点 */}
            <line x1={70} y1={480} x2={300} y2={480} stroke="rgba(19,22,28,0.35)" strokeWidth={2} />
            <line x1={180} y1={480} x2={180} y2={84} stroke="rgba(19,22,28,0.35)" strokeWidth={2} />
            <text x={304} y={478} fontFamily={FONT_MATH} fontSize={23} fill={C.mute}>Re s</text>
            <text x={156} y={98} textAnchor="end" fontFamily={FONT_MATH} fontSize={23} fill={C.mute}>Im s</text>
            <text x={70} y={122} fontFamily={FONT_ZH} fontSize={21} fontWeight={700} fill={C.orange}>平凡零点 s=−n</text>
            {zeros.map((n, i) => {
              const y = 146 + i * 64;
              const pop = easeOutBack(progress(h, 30 + i * 62, 62 + i * 62));
              const pulse = 0.5 + 0.5 * Math.sin(h / 14 + i);
              return (
                <g key={n} opacity={Math.min(1, pop * 1.5)}>
                  <circle cx={180} cy={y} r={12 + 4 * pulse} fill={C.orange} opacity={0.16} />
                  <circle cx={180} cy={y} r={8} fill={C.orange} />
                  <text x={158} y={y + 7} textAnchor="end" fontFamily={FONT_MATH} fontSize={25} fill={C.orange}>−{n}</text>
                  <path d={`M 200 ${y} C 330 ${y}, 370 ${barBase - barH(n) * 0.7}, ${barX(i) + 36} ${barBase - barH(n) * 0.72}`} fill="none" stroke={C.orange} strokeWidth={2.2} strokeDasharray="5 9" opacity={0.26 + 0.32 * pop} strokeDashoffset={(-h * 0.6) % 28} />
                </g>
              );
            })}
            {/* 右：偶数阶梯柱 */}
            <line x1={500} y1={barBase} x2={974} y2={barBase} stroke="rgba(19,22,28,0.4)" strokeWidth={2.5} />
            <text x={512} y={116} fontFamily={FONT_ZH} fontSize={21} fontWeight={700} fill={C.ink2}>偶数通道 · 权重 ∝ 2/n</text>
            {zeros.map((n, i) => {
              const x = barX(i);
              const full = barH(n);
              const fill = i === 0 ? 1 : 0.28 + 0.72 * drive;
              const hh = full * fill;
              const y = barBase - hh;
              const col = i === 0 ? C.orange : i === 1 ? C.violet : C.blue;
              const pulse = 0.5 + 0.5 * Math.sin(h / 16 + i);
              return (
                <g key={n}>
                  <rect x={x} y={barBase - full} width={68} height={full + 1} fill="none" stroke={col} strokeWidth={2} strokeDasharray="5 8" opacity={0.35} />
                  <rect x={x} y={y} width={68} height={hh} rx={10} fill={col} opacity={i === 0 ? 0.86 + 0.1 * pulse : 0.55 + 0.32 * fill} />
                  <text x={x + 34} y={barBase + 34} textAnchor="middle" fontFamily={FONT_MATH} fontSize={26} fontWeight={700} fill={C.ink}>n={n}</text>
                  {i === 0 ? <text x={x + 34} y={y - 16} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fontWeight={800} fill={C.orange}>第一档</text> : null}
                </g>
              );
            })}
            {/* 强度提示 */}
            <g opacity={easeOutCubic(progress(h, 440, 520))}>
              <text x={512} y={496} fontFamily={FONT_ZH} fontSize={21} fill={C.mute}>J_ij 增强 → 高通道由“虚线轮廓”被填实</text>
              <line x1={512} y1={532} x2={974} y2={532} stroke="rgba(19,22,28,0.18)" strokeWidth={6} strokeLinecap="round" />
              <line x1={512} y1={532} x2={512 + 462 * drive} y2={532} stroke={C.violet} strokeWidth={6} strokeLinecap="round" />
            </g>
          </svg>
        </SoftCard>
<SoftCard style={{left: 1160, top: 296, width: 652, height: 570, padding: '36px 38px'}}>
          <div style={{fontFamily: FONT_MATH, fontSize: 37, color: C.orange, lineHeight: 1.4}}>{'{ζ(−n)=0}'} = {'{2,4,6,…}'}</div>
          <div style={{marginTop: 8, fontFamily: FONT_ZH, fontSize: 22, color: C.mute}}>= 2Z≥1：一列偶数阶梯，第一档是 2</div>
          <div style={{marginTop: 30, height: 2, background: 'rgba(19,22,28,0.12)'}} />
          <div style={{marginTop: 24, fontFamily: FONT_MATH, fontSize: 35, color: C.violet, lineHeight: 1.45}}>
            ρ<sub style={{fontSize: '0.55em'}}>pair</sub><sup style={{fontSize: '0.55em'}}>(n)</sup> = (2/n) ρ<sub style={{fontSize: '0.55em'}}>pair</sub><sup style={{fontSize: '0.55em'}}>(2)</sup>
          </div>
          <div style={{marginTop: 22, fontFamily: FONT_ZH, fontSize: 24, lineHeight: 1.6, color: C.ink2}}>
            n=2 只是第一档；n≥4 由<strong style={{color: C.violet}}>局域配对涨落 / 耦合常数涨落</strong>在 J_ij 够强时填档。
          </div>
          <div style={{marginTop: 20, padding: '14px 18px', borderRadius: 14, background: C.orangeSoft, fontFamily: FONT_ZH, fontSize: 22, color: C.ink2, lineHeight: 1.55}}>
            这是形式核的构造读法，不是把零点当成粒子。
          </div>
          <div style={{position: 'absolute', right: 32, bottom: 24}}>
            <Tag f={h} start={260} color={C.violet} size={21} rotate={-1.3}>12.A2 / 12.A3</Tag>
          </div>
        </SoftCard>
      </div>
      <Footnote>{'{ζ(−n)=0}'} = 2Z≥1 是标准数学；作为关系性电子读法的形式核属构造 · {2} 只是第一档 · 权重 ρ_pair⁽ⁿ⁾=(2/n)ρ_pair⁽²⁾（12.A2/A3）· 载体与归一未闭合（临-5、临-6、G22）</Footnote>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 3/6 · 节点的流速涨落，落在对数阶梯上
// ===========================================================================
const R3 = ({f}) => {
  const h = f - 2400;
  const plot = {x0: 150, x1: 1590, y0: 406, y1: 118};
  const rMin = -0.35;
  const rMax = 4.0;
  const rx = r => lerp(plot.x0, plot.x1, (r - rMin) / (rMax - rMin));
  const ladders = [
    {n: 2, val: 2 * Math.log(2)},
    {n: 4, val: 2 * Math.log(4)},
    {n: 6, val: 2 * Math.log(6)},
  ];
  const eta = 0.115;
  const pull = smooth(h, 260, 600);
  const dots = [];
  for (let i = 0; i < 28; i++) {
    const r = -0.26 + rnd(i + 10) * 1.35 + 0.025 * Math.sin(h / 30 + i);
    dots.push({r, kind: 'noise', i});
  }
  let idx = 0;
  ladders.forEach(l => {
    for (let k = 0; k < 6; k++) {
      const off = (rnd(k + idx * 13 + 4) * 2 - 1) * 0.24;
      const captured = Math.abs(off) <= eta;
      const baseR = l.val + off;
      const rr = lerp(baseR, l.val, captured ? pull : 0) + 0.012 * Math.sin(h / 24 + idx);
      dots.push({r: rr, kind: captured ? 'cap' : 'near', i: idx, n: l.n, off});
      idx += 1;
    }
  });
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="14 · 配对与质数化 · 03 / 06" title="节点的流速涨落，落在**对数阶梯**上。" color={C.violet} badge="构造 · η 未定" />
      <div style={{position: 'absolute', inset: 0}}>
<SoftCard style={{left: 104, top: 290, width: 1712, height: 520}}>
          <svg width={1712} height={520} viewBox="0 0 1712 520">
            <text x={38} y={44} fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.ink2}>平均固有时流速 v̄_τ 附近的节点涨落 → 按 u_n = u₁ + 2 ln n 分档（n 为偶数通道序号）</text>
            {/* 零线 */}
            <rect x={rx(-0.06)} y={plot.y1} width={rx(0.06) - rx(-0.06)} height={plot.y0 - plot.y1} fill="rgba(11,140,125,0.07)" />
            <line x1={plot.x0} y1={plot.y0} x2={plot.x1} y2={plot.y0} stroke="rgba(19,22,28,0.45)" strokeWidth={2.5} />
            <path d={`M ${plot.x1} ${plot.y0} l -13 -6 l 0 12 z`} fill="rgba(19,22,28,0.45)" />
            <text x={plot.x0} y={plot.y0 + 78} textAnchor="start" fontFamily={FONT_ZH} fontSize={21} fill={C.mute}>比值涨落 δv_τ,i / v̄_τ →</text>
            {ladders.map((l, i) => {
              const x = rx(l.val);
              const col = i === 0 ? C.orange : i === 1 ? C.violet : C.blue;
              const pulse = 0.5 + 0.5 * Math.sin(h / 15 + i);
              return (
                <g key={l.n}>
                  {/* 邻域带 ±η */}
                  <rect x={rx(l.val - eta)} y={plot.y1 + 28} width={rx(l.val + eta) - rx(l.val - eta)} height={plot.y0 - plot.y1 - 28} fill={col} opacity={0.08 + 0.04 * pulse} />
                  <line x1={rx(l.val - eta)} y1={plot.y1 + 28} x2={rx(l.val - eta)} y2={plot.y0} stroke={col} strokeWidth={2} strokeDasharray="4 8" opacity={0.55} />
                  <line x1={rx(l.val + eta)} y1={plot.y1 + 28} x2={rx(l.val + eta)} y2={plot.y0} stroke={col} strokeWidth={2} strokeDasharray="4 8" opacity={0.55} />
                  <line x1={x} y1={plot.y1 + 12} x2={x} y2={plot.y0} stroke={col} strokeWidth={4} strokeDasharray="10 8" strokeDashoffset={(-h * 0.45) % 18} />
                  <rect x={x - 64} y={plot.y1 - 34} width={128} height={42} rx={12} fill={col} opacity={0.16 + 0.08 * pulse} />
                  <text x={x} y={plot.y1 - 4} textAnchor="middle" fontFamily={FONT_MATH} fontSize={25} fontWeight={700} fill={col}>2 ln {l.n}</text>
                  <text x={x} y={plot.y0 + 36} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fontWeight={700} fill={col}>n={l.n}</text>
                </g>
              );
            })}
            {/* 散点 */}
            {dots.map((d, k) => {
              const x = rx(d.r);
              const y = 178 + rnd(k + 30) * 190 + 8 * Math.sin(h / 24 + k * 1.7);
              const isCap = d.kind === 'cap';
              const col = isCap ? (d.n === 2 ? C.orange : d.n === 4 ? C.violet : C.blue) : d.kind === 'near' ? C.mute : C.teal;
              const op = isCap ? 0.95 : d.kind === 'near' ? 0.34 : 0.42 + 0.18 * Math.sin(h / 30 + k);
              return (
                <g key={k} opacity={op}>
                  <circle cx={x} cy={y} r={isCap ? 10 : 8} fill={col} />
                  {isCap ? <circle cx={x} cy={y} r={17 + 3 * Math.sin(h / 12 + k)} fill="none" stroke={col} strokeWidth={2} opacity={0.5} /> : null}
                </g>
              );
            })}
            {/* η 标尺 */}
            <g transform="translate(1210, 488)">
              <line x1={0} y1={0} x2={rx(eta) - rx(0)} y2={0} stroke={C.ink2} strokeWidth={2.4} />
              <line x1={0} y1={-8} x2={0} y2={8} stroke={C.ink2} strokeWidth={2.4} />
              <line x1={rx(eta) - rx(0)} y1={-8} x2={rx(eta) - rx(0)} y2={8} stroke={C.ink2} strokeWidth={2.4} />
              <text x={rx(eta) - rx(0) + 12} y={7} fontFamily={FONT_ZH} fontSize={20} fill={C.ink2}>半宽 η 未定（图中放大示意）</text>
            </g>
          </svg>
        </SoftCard>
      </div>
      <div style={{position: 'absolute', left: 104, top: 830, width: 1090, opacity: easeOutCubic(progress(h, 120, 190))}}>
        <div style={{fontFamily: FONT_MATH, fontSize: 35, color: C.ink, lineHeight: 1.55}}>
          | δv<sub style={{fontSize: '0.6em'}}>τ,i</sub> / v̄<sub style={{fontSize: '0.6em'}}>τ</sub> − 2 ln n | ≤ η，&nbsp;&nbsp;n ∈ 2Z<sub style={{fontSize: '0.6em'}}>≥1</sub>
        </div>
        <div style={{fontFamily: FONT_ZH, fontSize: 23, color: C.mute, marginTop: 8}}>δv_τ,i = v_τ,i − v̄_τ；落在邻域内才记作该档，比值判据不是谱定理。</div>
      </div>
      <div style={{position: 'absolute', left: 1250, top: 832, width: 566, opacity: easeOutCubic(progress(h, 300, 370))}}>
        <div style={{fontFamily: FONT_ZH, fontSize: 24, fontWeight: 800, color: C.violet, lineHeight: 1.5}}>
          不把“节点=质数”当本体断言。
        </div>
        <div style={{fontFamily: FONT_ZH, fontSize: 21, color: C.mute, marginTop: 8, lineHeight: 1.5}}>
          平均化的是固有时流速场，不是节点标签；η 未定（临-26）。
        </div>
      </div>
      <Footnote>节点质数化（13.A1–A2）：平均固有时流速 v̄_τ 附近的涨落按 uₙ=u₁+2ln n 分档 · 比值判据落在阶梯邻域，半宽 η 未定（临-26）· 非本体断言，跨域和乐平庸时同一阶梯才可读（G19）</Footnote>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 4/6 · 绕一圈，读数对不上才有的和乐
// ===========================================================================
const R4 = ({f}) => {
  const h = f - 3600;
  const cx = 352;
  const cy = 304;
  const R = 164;
  const N = 7;
  const rs = [1.12, 0.94, 1.05, 0.88, 1.1, 0.97, 1.02];
  const prod = rs.reduce((a, b) => a * b, 1);
  const t = ((h / 120) % 1 + 1) % 1;
  const activeEdge = Math.floor(t * N) % N;
  const verts = Array.from({length: N}, (_, k) => {
    const a = -Math.PI / 2 + (k * Math.PI * 2) / N;
    return {x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * R, a};
  });
  const phase = 0.72 * smooth(h, 80, 900) + 0.03 * Math.sin(h / 18);
  const dialX = 760;
  const dialY = 270;
  const dialR = 104;
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="14 · 配对与质数化 · 04 / 06" title="绕一圈，读数**对不上**才有的和乐。" color={C.violet} badge="几何严格＋构造" />
      <div style={{position: 'absolute', inset: 0}}>
<SoftCard style={{left: 104, top: 296, width: 960, height: 570}}>
          <svg width={960} height={570} viewBox="0 0 960 570">
            <text x={38} y={46} fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.ink2}>流速侧绕环读数 · 边乘子 r_e</text>
            <circle cx={cx} cy={cy} r={R - 40} fill="none" stroke="rgba(19,22,28,0.14)" strokeWidth={2} strokeDasharray="4 9" />
            {verts.map((v, k) => {
              const nxt = verts[(k + 1) % N];
              const on = k === activeEdge;
              const mx = (v.x + nxt.x) / 2;
              const my = (v.y + nxt.y) / 2;
              const dir = 1 / Math.hypot(mx - cx, my - cy);
              return (
                <g key={`e${k}`}>
                  <line x1={v.x} y1={v.y} x2={nxt.x} y2={nxt.y} stroke={on ? C.violet : 'rgba(124,77,224,0.5)'} strokeWidth={on ? 7 : 4} strokeLinecap="round" />
                  <rect x={mx + (mx - cx) * dir * 36 - 27} y={my + (my - cy) * dir * 36 - 16} width={54} height={30} rx={9} fill={C.paperHi} stroke={C.violet} strokeWidth={2} opacity={0.92} />
                  <text x={mx + (mx - cx) * dir * 36} y={my + (my - cy) * dir * 36 + 7} textAnchor="middle" fontFamily={FONT_MONO} fontSize={18} fontWeight={700} fill={C.violet}>{rs[k].toFixed(2)}</text>
                </g>
              );
            })}
            {verts.map((v, k) => {
              const pulse = 0.5 + 0.5 * Math.sin(h / 18 + k);
              return (
                <g key={`v${k}`}>
                  <circle cx={v.x} cy={v.y} r={23} fill={C.paperHi} stroke={C.ink} strokeWidth={4} />
                  <circle cx={v.x} cy={v.y} r={8 + 2 * pulse} fill={C.violet} />
                </g>
              );
            })}
            {/* 中心乘积 */}
            <circle cx={cx} cy={cy} r={76} fill={C.paperHi} stroke="rgba(19,22,28,0.16)" strokeWidth={2} />
            <text x={cx} y={cy - 12} textAnchor="middle" fontFamily={FONT_MATH} fontSize={27} fill={C.ink2}>∏ r_e</text>
            <text x={cx} y={cy + 28} textAnchor="middle" fontFamily={FONT_MATH} fontSize={37} fontWeight={700} fill={prod > 1.02 ? C.orange : C.violet}>{prod.toFixed(2)}</text>
            <text x={cx} y={cy + 56} textAnchor="middle" fontFamily={FONT_ZH} fontSize={19} fill={C.mute}>≠ 1</text>

            {/* 和乐相位表盘 */}
            <g opacity={easeOutCubic(progress(h, 200, 280))}>
              <rect x={586} y={78} width={336} height={322} rx={24} fill={C.violetSoft} stroke={`${C.violet}44`} strokeWidth={2} />
              <text x={754} y={114} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fontWeight={700} fill={C.violet}>和乐相位 ∮_C ω</text>
              <circle cx={dialX} cy={dialY + 34} r={dialR} fill={C.paperHi} stroke={C.violet} strokeWidth={5} />
              {[0, 1, 2, 3].map(k => {
                const a = (k * Math.PI) / 2;
                return <line key={k} x1={dialX + Math.cos(a) * (dialR - 12)} y1={dialY + 34 + Math.sin(a) * (dialR - 12)} x2={dialX + Math.cos(a) * (dialR - 2)} y2={dialY + 34 + Math.sin(a) * (dialR - 2)} stroke={C.violet} strokeWidth={2} opacity={0.5} />;
              })}
              <line x1={dialX} y1={dialY + 34} x2={dialX + Math.cos(-Math.PI / 2 + phase) * (dialR - 20)} y2={dialY + 34 + Math.sin(-Math.PI / 2 + phase) * (dialR - 20)} stroke={C.orange} strokeWidth={6} strokeLinecap="round" />
              <circle cx={dialX} cy={dialY + 34} r={10} fill={C.violet} />
              <text x={dialX} y={dialY + 34 + dialR + 40} textAnchor="middle" fontFamily={FONT_MATH} fontSize={28} fill={C.orange}>H_C = exp(i∮_C ω)</text>
            </g>
            <text x={38} y={530} fontFamily={FONT_ZH} fontSize={21} fill={C.mute}>光点沿环走过：每过一条边，读数乘上 r_e；闭环后与 1 的偏差留下相位。</text>
          </svg>
        </SoftCard>
<SoftCard style={{left: 1104, top: 296, width: 708, height: 570, padding: '36px 40px'}}>
          <div style={{fontFamily: FONT_MATH, fontSize: 40, color: C.violet, lineHeight: 1.45}}>
            H<sub style={{fontSize: '0.55em'}}>C</sub> = exp(i ∮<sub style={{fontSize: '0.55em'}}>C</sub> ω)
          </div>
          <div style={{marginTop: 16, fontFamily: FONT_MATH, fontSize: 36, color: C.ink}}>
            ∏<sub style={{fontSize: '0.55em'}}>e∈C</sub> r<sub style={{fontSize: '0.55em'}}>e</sub>：流速侧绕环读数
          </div>
          <div style={{marginTop: 26, fontFamily: FONT_ZH, fontSize: 26, lineHeight: 1.62, color: C.ink2}}>
            和乐是几何侧的闭环相位；<br />乘积是节点侧的流速读数。<br />
            <strong style={{color: C.violet}}>两侧对不上，才有非平庸和乐。</strong>
          </div>
          <div style={{marginTop: 22, padding: '14px 18px', borderRadius: 14, background: C.orangeSoft, border: `1.5px solid ${C.orange}44`, fontFamily: FONT_ZH, fontSize: 22, lineHeight: 1.55, color: C.ink2}}>
            比值传递与和乐的定量关系未定（G19、审-13）；跨域和乐平庸时，同一阶梯才可读。
          </div>
          <div style={{position: 'absolute', left: 40, bottom: 26}}>
            <Tag f={h} start={220} color={C.violet} size={21} rotate={-1.3}>13.A3 · 几何严格 ＋ 构造</Tag>
          </div>
        </SoftCard>
      </div>
      <Footnote>和乐 H_C=exp(i∮_C ω) 与流速侧绕环读数 ∏_&#123;e∈C&#125; r_e（13.A3）· 比值传递与和乐的定量关系未定（G19、审-13）· 跨域和乐平庸时同一阶梯才可读</Footnote>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 5/6 · Goldbach 配对：偶数名额 = 两质数之和
// ===========================================================================
const GOLDBACH = [
  [4, 2, 2],
  [6, 3, 3],
  [8, 3, 5],
  [10, 5, 5],
  [12, 5, 7],
  [14, 7, 7],
  [16, 3, 13],
  [18, 5, 13],
];

const R5 = ({f}) => {
  const h = f - 4800;
  const stamp = easeOutBack(progress(h, 600, 680));
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="14 · 配对与质数化 · 05 / 06" title="每个偶数名额，交给**一对质数节点**。" color={C.violet} badge="外部假设" />
      {GOLDBACH.map(([even, p, q], i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const x = 104 + col * 432;
        const y = 296 + row * 252;
        const pop = easeOutBack(progress(h, 20 + i * 52, 58 + i * 52));
        const close = smooth(h, 60 + i * 52, 200 + i * 52);
        const dim = 1 - 0.18 * stamp;
        return (
          <div key={even} style={{position: 'absolute', left: x, top: y, width: 404, height: 224, borderRadius: 24, background: 'rgba(255,252,244,0.78)', border: '2px solid rgba(19,22,28,0.15)', boxShadow: '0 12px 28px rgba(19,22,28,0.05)', opacity: Math.min(1, pop * 1.4) * dim, transform: `scale(${(0.86 + 0.14 * pop).toFixed(3)})`}}>
            <div style={{position: 'absolute', left: 26, top: 24, fontFamily: FONT_ZH, fontSize: 21, color: C.mute}}>偶数名额</div>
            <div style={{position: 'absolute', left: 26, top: 54, fontFamily: FONT_MATH, fontSize: 62, fontWeight: 700, color: C.ink, lineHeight: 1}}>{even}</div>
            <div style={{position: 'absolute', right: 26, top: 52, width: 230, height: 112}}>
              <div style={{position: 'absolute', left: 92, top: 22, fontFamily: FONT_MATH, fontSize: 30, color: C.mute}}>+</div>
              {[{v: p, k: 0}, {v: q, k: 1}].map(o => {
                const tx = lerp(o.k === 0 ? -18 : 40, o.k === 0 ? 8 : 166, close);
                const pulse = 0.5 + 0.5 * Math.sin(h / 16 + i + o.k * 2);
                return (
                  <div key={o.k} style={{position: 'absolute', left: tx, top: 2, width: 66, height: 66, borderRadius: 99, background: C.violet, color: C.white, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_MATH, fontSize: 32, fontWeight: 700, boxShadow: `0 0 0 ${3 + 2 * pulse}px ${C.violet}22`}}>{o.v}</div>
                );
              })}
              <div style={{position: 'absolute', left: 8, top: 82, width: 190, height: 24, borderLeft: `2.5px solid ${C.violet}`, borderRight: `2.5px solid ${C.violet}`, borderBottom: `2.5px solid ${C.violet}`, borderRadius: 4, opacity: 0.4}} />
            </div>
            <div style={{position: 'absolute', left: 26, bottom: 22, fontFamily: FONT_ZH, fontSize: 22, color: C.ink2}}>
              <span style={{color: C.violet, fontWeight: 700}}>{p}</span> + <span style={{color: C.violet, fontWeight: 700}}>{q}</span> = <strong>{even}</strong>
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 104, top: 822, width: 1090, opacity: easeOutCubic(progress(h, 420, 490))}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, fontFamily: FONT_ZH, fontSize: 23, color: C.ink2}}>
          <span style={{display: 'inline-flex', alignItems: 'center', gap: 8}}><span style={{width: 16, height: 16, borderRadius: 99, background: C.violet}} />质数化节点</span>
          <span style={{display: 'inline-flex', alignItems: 'center', gap: 8}}><span style={{width: 16, height: 16, borderRadius: 99, background: 'rgba(227,162,26,0.22)', border: `2.5px solid ${C.gold}`}} />孤狼节点（可替代承担名额）</span>
        </div>
        <div style={{fontFamily: FONT_ZH, fontSize: 22, color: C.mute, marginTop: 12, lineHeight: 1.5}}>
          加性配对 p+q 与乘性 Euler 因子分开：Goldbach 不提供质数无穷或密度。
        </div>
      </div>
      <div style={{position: 'absolute', right: 104, top: 812, width: 520, height: 112, borderRadius: 20, border: `4px dashed ${C.gold}`, background: 'rgba(227,162,26,0.10)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `rotate(-2deg) scale(${(0.72 + 0.28 * stamp).toFixed(3)})`, opacity: Math.min(1, stamp * 1.6)}}>
        <div style={{fontFamily: FONT_ZH, fontSize: 31, fontWeight: 800, color: C.gold}}>若强 Goldbach 猜想成立</div>
        <div style={{fontFamily: FONT_ZH, fontSize: 22, fontWeight: 700, color: C.ink2, marginTop: 6}}>外部假设 · 本链不证明它</div>
      </div>
      <Footnote>Goldbach 条件下（13.A5）：若强 Goldbach 猜想成立（任一大于 2 的偶数是两素数之和），任一偶数配对名额可由一对质数化节点或一对孤狼节点承担 · Goldbach 是外部假设</Footnote>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 6/6 · 能对上形式，不等于证明猜想
// ===========================================================================
const R6 = ({f}) => {
  const h = f - 6000;
  const blocks = [
    {k: '01', t: '平凡零点', b: 'ζ(−n)=0 → n=2,4,6,…', mode: '构造读法', c: C.orange},
    {k: '02', t: '偶数模式', b: '权重 ρ_pair⁽ⁿ⁾ ∝ 2/n', mode: '构造读法', c: C.orange},
    {k: '03', t: '节点质数化', b: 'v̄_τ 邻域按 2ln n 分档', mode: '构造', c: C.violet},
    {k: '04', t: 'Goldbach 配对', b: 'p+q 承担偶数名额', mode: '外部假设', c: C.gold},
  ];
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="14 · 配对与质数化 · 06 / 06" title="能对上形式，**不等于证明猜想**。" color={C.violet} badge="结构分解 · 非已证等式" />
      <div style={{position: 'absolute', inset: 0}}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
  {blocks.map((b, i) => {
            const x = 104 + i * 432;
            const y = 302;
            const pop = easeOutBack(progress(h, 20 + i * 120, 60 + i * 120));
            const dim = i === 3 ? 1 : 1;
            return (
              <g key={b.k} opacity={Math.min(1, pop * 1.5)} transform={`translate(${x + 196} ${y + 112}) scale(${(0.86 + 0.14 * pop).toFixed(3)}) translate(${-(x + 196)} ${-(y + 112)})`}>
                <rect x={x} y={y} width={392} height={224} rx={24} fill="rgba(255,252,244,0.82)" stroke={i === 3 ? C.gold : 'rgba(19,22,28,0.17)'} strokeWidth={i === 3 ? 3.5 : 2} strokeDasharray={i === 3 ? '12 8' : 'none'} />
                <text x={x + 28} y={y + 46} fontFamily={FONT_MONO} fontSize={22} fontWeight={700} fill={b.c}>{b.k}</text>
                <text x={x + 28} y={y + 98} fontFamily={FONT_ZH} fontSize={37} fontWeight={800} fill={C.ink}>{b.t}</text>
                <text x={x + 28} y={y + 144} fontFamily={FONT_MATH} fontSize={26} fill={C.ink2}>{b.b}</text>
                <rect x={x + 28} y={y + 166} width={i === 3 ? 148 : 132} height={36} rx={18} fill="none" stroke={b.c} strokeWidth={2} strokeDasharray={i === 3 ? '6 5' : 'none'} />
                <text x={x + 28 + (i === 3 ? 74 : 66)} y={y + 192} textAnchor="middle" fontFamily={FONT_ZH} fontSize={20} fontWeight={700} fill={b.c}>{b.mode}</text>
                {i === 3 ? <text x={x + 364} y={y + 42} textAnchor="end" fontFamily={FONT_ZH} fontSize={18} fill={C.gold}>IF</text> : null}
                {i < 3 ? (
                  <g opacity={easeOutCubic(progress(h, 70 + i * 120, 110 + i * 120))}>
                    <path d={`M ${x + 400} ${y + 112} L ${x + 426} ${y + 112}`} stroke={C.ink2} strokeWidth={4} strokeLinecap="round" />
                    <path d={`M ${x + 418} ${y + 102} L ${x + 430} ${y + 112} L ${x + 418} ${y + 122}`} fill="none" stroke={C.ink2} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                ) : null}
              </g>
            );
          })}
  {/* 下方左：DFT 四项分解 */}
  <g opacity={easeOutCubic(progress(h, 520, 600))} transform="translate(104 604)">
            <rect x={0} y={0} width={800} height={286} rx={26} fill="rgba(255,252,244,0.78)" stroke="rgba(19,22,28,0.16)" strokeWidth={2} />
            <text x={30} y={46} fontFamily={FONT_ZH} fontSize={25} fontWeight={800} fill={C.ink}>DFT 四项分解 <tspan fontFamily={FONT_MONO} fontSize={20} fill={C.mute}>13.A6</tspan></text>
            {['平凡零点形式配对', '危机算符', '2 配对基准密度', '参考节点扩大化 / 距离关联'].map((t, i) => {
              const pop = easeOutBack(progress(h, 560 + i * 45, 590 + i * 45));
              const col = [C.orange, C.gold, C.violet, C.blue][i];
              return (
                <g key={t} opacity={Math.min(1, pop * 1.5)}>
                  <rect x={30} y={78 + i * 46} width={740} height={36} rx={11} fill={col} opacity={0.10} />
                  <circle cx={48} cy={96 + i * 46} r={6} fill={col} />
                  <text x={66} y={103 + i * 46} fontFamily={FONT_ZH} fontSize={22} fill={C.ink2}>{t}</text>
                </g>
              );
            })}
            <text x={770} y={266} textAnchor="end" fontFamily={FONT_ZH} fontSize={20} fontWeight={700} fill={C.orange}>结构分解，不是已证等式</text>
          </g>
  {/* 下方右：不等于 */}
  <g opacity={easeOutCubic(progress(h, 820, 900))} transform="translate(950 604)">
            <rect x={0} y={0} width={866} height={286} rx={26} fill="rgba(255,252,244,0.78)" stroke="rgba(19,22,28,0.16)" strokeWidth={2} />
            <circle cx={112} cy={114} r={62} fill={C.violetSoft} stroke={C.violet} strokeWidth={4} />
            <text x={112} y={102} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fontWeight={800} fill={C.violet}>对上形式</text>
            <text x={112} y={134} textAnchor="middle" fontFamily={FONT_ZH} fontSize={20} fill={C.ink2}>条件链自洽</text>
            <text x={258} y={142} textAnchor="middle" fontFamily={FONT_MATH} fontSize={84} fontWeight={700} fill={C.orange}>≠</text>
            <circle cx={426} cy={114} r={62} fill={C.orangeSoft} stroke={C.orange} strokeWidth={4} strokeDasharray="10 7" />
            <text x={426} y={102} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fontWeight={800} fill={C.orange}>证明猜想</text>
            <text x={426} y={134} textAnchor="middle" fontFamily={FONT_ZH} fontSize={20} fill={C.ink2}>无条件结论</text>
            <text x={530} y={92} fontFamily={FONT_ZH} fontSize={27} fontWeight={800} fill={C.ink}>本链不证明 Goldbach，</text>
            <text x={530} y={132} fontFamily={FONT_ZH} fontSize={27} fontWeight={800} fill={C.ink}>也不把节点等同于质数本体。</text>
            <text x={530} y={178} fontFamily={FONT_ZH} fontSize={21} fill={C.mute}>Goldbach 只作外部假设；缺口照常保留。</text>
            <text x={530} y={236} fontFamily={FONT_MONO} fontSize={20} fill={C.mute}>临-26 · 临-5 · 链外-D · G22</text>
          </g>
        </svg>
      </div>
      <Footnote>DFT 四项分解（13.A6）是结构分解、不是已证等式：平凡零点形式配对 + 危机算符 + 2 配对基准密度 + 参考节点扩大化／距离关联 · Goldbach 只作外部假设，本链不证明它 · 缺口状态不变</Footnote>
    </AbsoluteFill>
  );
};

export const PrimeScene = ({frame}) => {
  const f = Math.max(0, Math.min(TOTAL - 1, frame));
  return (
    <AbsoluteFill>
      <Stage f={f} a={0} b={1200}><R1 f={f} /></Stage>
      <Stage f={f} a={1200} b={2400}><R2 f={f} /></Stage>
      <Stage f={f} a={2400} b={3600}><R3 f={f} /></Stage>
      <Stage f={f} a={3600} b={4800}><R4 f={f} /></Stage>
      <Stage f={f} a={4800} b={6000}><R5 f={f} /></Stage>
      <Stage f={f} a={6000} b={7200}><R6 f={f} /></Stage>
    </AbsoluteFill>
  );
};