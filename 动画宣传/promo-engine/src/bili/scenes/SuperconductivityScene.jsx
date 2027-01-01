import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_MONO, FONT_DISPLAY} from '../theme';
import {progress, easeOutCubic, easeOutBack, easeInOutCubic, lerp, smooth} from '../anim';
import {Footnote} from '../components';
import {KineticText, Tag} from '../vibe';
import {SCHead, Stage, SoftCard} from './scCommon';

const TOTAL = 4320;

// ===========================================================================
// 1/3 · 27 环一路走到锁定 (20s = 1200f)
// ===========================================================================
const STAGE_COLORS = [C.teal, C.blue, C.gold, C.orange, C.violet, C.teal, C.blue, C.orange, C.violet];

const S1 = ({f}) => {
  const h = f;
  const N = 27;
  const cx = 435;
  const cy = 286;
  const R = 194;
  const lit = Math.min(N, Math.floor(progress(h, 50, 840) * N) + 1);
  const stage = Math.min(9, Math.ceil(lit / 3));
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="11 · 超导 · 27 环与两阶段" title="27 环一路走到**锁定**。" color={C.teal} badge="完整链 · 待推" />
      <div style={{position: 'absolute', inset: 0}}>
<SoftCard style={{left: 104, top: 296, width: 870, height: 570}}>
          <svg width={870} height={570} viewBox="0 0 870 570">
            <text x={34} y={44} fontFamily={FONT_ZH} fontSize={22} fontWeight={700} fill={C.ink2}>27 环 = 9 阶段 × 3 环</text>
            <circle cx={cx} cy={cy} r={R + 24} fill="none" stroke="rgba(19,22,28,0.14)" strokeWidth={3} strokeDasharray="5 12" transform={`rotate(${(h * 0.22).toFixed(1)} ${cx} ${cy})`} />
            {/* 阶段弧段 */}
            {Array.from({length: 9}, (_, s) => {
              const a0 = -Math.PI / 2 + (s * 3 * Math.PI * 2) / N - 0.07;
              const a1 = -Math.PI / 2 + ((s + 1) * 3 * Math.PI * 2) / N - 0.13;
              const x0 = cx + (R - 30) * Math.cos(a0);
              const y0 = cy + (R - 30) * Math.sin(a0);
              const x1 = cx + (R - 30) * Math.cos(a1);
              const y1 = cy + (R - 30) * Math.sin(a1);
              const active = s < stage;
              return (
                <path key={s} d={`M ${x0} ${y0} A ${R - 30} ${R - 30} 0 0 1 ${x1} ${y1}`} fill="none" stroke={STAGE_COLORS[s]} strokeWidth={active ? 15 : 8} opacity={active ? 0.34 : 0.1} strokeLinecap="round" />
              );
            })}
            {Array.from({length: N}, (_, i) => {
              const a = -Math.PI / 2 + (i * Math.PI * 2) / N;
              const x = cx + R * Math.cos(a);
              const y = cy + R * Math.sin(a);
              const on = i < lit;
              const col = STAGE_COLORS[Math.floor(i / 3)];
              const pulse = 0.5 + 0.5 * Math.sin(h / 12 + i * 0.7);
              return (
                <g key={i}>
                  <line x1={cx + (R - 34) * Math.cos(a)} y1={cy + (R - 34) * Math.sin(a)} x2={x} y2={y} stroke={col} strokeWidth={3} opacity={on ? 0.55 : 0.16} />
                  {on ? <circle cx={x} cy={y} r={20 + 4 * pulse} fill={col} opacity={0.14} /> : null}
                  <circle cx={x} cy={y} r={on ? 12 : 8} fill={on ? col : C.paperHi} stroke={col} strokeWidth={on ? 2 : 3} opacity={on ? 0.96 : 0.42} />
                </g>
              );
            })}
            <circle cx={cx} cy={cy} r={118} fill={C.paperHi} stroke={C.teal} strokeWidth={4.5} />
            <circle cx={cx} cy={cy} r={108} fill={C.tealSoft} />
            {[0, 1, 2].map(k => {
              const t = ((h / 64 + k * 0.33) % 1 + 1) % 1;
              return <circle key={k} cx={cx} cy={cy} r={98 + t * 16} fill="none" stroke={C.teal} strokeWidth={2.5} opacity={(1 - t) * 0.34} />;
            })}
            <text x={cx} y={cy - 4} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize={78} fontWeight={800} fill={C.ink}>27</text>
            <text x={cx} y={cy + 34} textAnchor="middle" fontFamily={FONT_ZH} fontSize={20} fontWeight={700} fill={C.teal}>环 → 9 阶段 → 1 锁定</text>
            <text x={cx} y={cy + 68} textAnchor="middle" fontFamily={FONT_ZH} fontSize={20} fill={C.mute}>第 {stage} / 9 阶段</text>
            <text x={34} y={536} fontFamily={FONT_ZH} fontSize={20} fill={C.mute}>环 ⊂ 层 ⊂ 阶段：27 环为完整链，八环节只是骨架投影。</text>
          </svg>
        </SoftCard>
<SoftCard style={{left: 1004, top: 296, width: 808, height: 570, padding: '34px 40px'}}>
          <div style={{fontFamily: FONT_DISPLAY, fontSize: 92, fontWeight: 800, lineHeight: 1.1, color: C.ink}}>27 → 9 → 1</div>
          <div style={{width: 96, height: 8, background: C.teal, borderRadius: 4, marginTop: 14, marginBottom: 22}} />
          <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
            {[
              {t: '配对', d: '局域配对先发生（T*）', c: C.orange, at: 150},
              {t: '相位', d: '全局相位再锁定（T_BKT / Tθ）', c: C.blue, at: 270},
              {t: '相变锚', d: '几何核 · 占据集 · 刚度', c: C.violet, at: 390},
              {t: '记忆核', d: '零点写成衰减波 K(t)', c: C.teal, at: 510},
            ].map((x, i) => {
              const e = easeOutCubic(progress(h, -24 + i * 62, 46 + i * 62));
              return (
                <div key={x.t} style={{display: 'flex', alignItems: 'center', gap: 16, opacity: e, transform: `translateX(${(1 - e) * 24}px)`}}>
                  <span style={{width: 16, height: 16, borderRadius: 99, background: x.c, flexShrink: 0}} />
                  <span style={{fontFamily: FONT_ZH, fontSize: 30, fontWeight: 800, color: x.c, width: 108}}>{x.t}</span>
                  <span style={{fontFamily: FONT_ZH, fontSize: 24, color: C.ink2}}>{x.d}</span>
                </div>
              );
            })}
          </div>
          <div style={{marginTop: 26, padding: '14px 18px', borderRadius: 14, background: C.orangeSoft, fontFamily: FONT_ZH, fontSize: 22, lineHeight: 1.55, color: C.ink2}}>
            L1–L3 是同一批必要条件；相变条件与 T<sub>c</sub> 尚未推导、暂时未定。
          </div>
          <div style={{position: 'absolute', left: 40, right: 40, bottom: 28, paddingTop: 13, borderTop: '2px solid rgba(19,22,28,0.10)', display: 'flex', alignItems: 'center', gap: 12, fontFamily: FONT_ZH, fontSize: 20, color: C.mute}}>
            <span style={{width: 8, height: 8, borderRadius: 99, background: C.teal, flexShrink: 0}} />
            <span>这四行是同一套条件的分解，不是先后发生的时序。</span>
          </div>
        </SoftCard>
<div style={{position: 'absolute', left: 104, top: 886, width: 1712, display: 'flex', justifyContent: 'center', gap: 18}}>
          <Tag f={h} start={420} color={C.teal} size={22} rotate={-1.2}>27 环：完整链</Tag>
          <Tag f={h} start={490} color={C.orange} size={22} rotate={1}>构造 · 待推</Tag>
        </div>
      </div>
      <Footnote size={22}>27 环（阶段 1–9，每阶段 3 环）为完整链，八环节是骨架投影 · L1–L3 是同一批必要条件 · 相变条件与 T_c 未推、暂时未定（超导核心理论 §1、§8）</Footnote>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 2/3 · 先配对，再锁相位 (26s = 1560f)
// ===========================================================================
const S2 = ({f}) => {
  const h = f - 1200;
  const align = smooth(h, 240, 1120);
  const rows = 7;
  const cols = 7;
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="11 · 超导 · 配对与相位" title="先**配对**，再锁**相位**。" color={C.teal} badge="两阶段 · 候选形式" />
      <div style={{position: 'absolute', inset: 0}}>
<SoftCard style={{left: 104, top: 296, width: 830, height: 570}}>
          <svg width={830} height={570} viewBox="0 0 830 570">
            <text x={34} y={46} fontFamily={FONT_ZH} fontSize={25} fontWeight={800} fill={C.ink2}>配对支 · T*</text>
            <g transform="translate(238, 300)">
              {[0, 1, 2].map(k => {
                const t = ((h + k * 36) % 120) / 120;
                return <circle key={k} cx={0} cy={0} r={62 + t * 112} fill="none" stroke={C.orange} strokeWidth={3} opacity={(1 - t) * 0.36} />;
              })}
              <ellipse cx={0} cy={0} rx={126} ry={66} fill="none" stroke={C.gold} strokeWidth={3.2} strokeDasharray="9 9" strokeDashoffset={(-h * 1.2) % 54} />
              {[0, 1].map(k => {
                const a = h / 36 + k * Math.PI;
                const x = Math.cos(a) * 82;
                const y = Math.sin(a) * 43;
                const col = k === 0 ? C.orange : C.blue;
                return (
                  <g key={k}>
                    <circle cx={x} cy={y} r={30} fill={C.paperHi} stroke={col} strokeWidth={5} />
                    <circle cx={x} cy={y} r={17} fill={col} />
                    <text x={x} y={y + 6} textAnchor="middle" fontFamily={FONT_MATH} fontSize={21} fontWeight={700} fill={C.white}>{k === 0 ? '+' : '−'}</text>
                  </g>
                );
              })}
              <path d="M -58 0 q 14 -22 29 0 t 29 0 t 29 0 t 29 0" fill="none" stroke={C.gold} strokeWidth={5.5} strokeLinecap="round" opacity={0.78} transform={`translate(0 ${62 + 4 * Math.sin(h / 14)})`} />
            </g>
            <g transform="translate(492, 148)">
              <circle cx={24} cy={24} r={20} fill={C.orange} />
              <text x={24} y={32} textAnchor="middle" fontFamily={FONT_MATH} fontSize={23} fontWeight={700} fill={C.white}>1</text>
              <text x={60} y={32} fontFamily={FONT_ZH} fontSize={30} fontWeight={800} fill={C.orange}>局域配对</text>
              <text x={0} y={86} fontFamily={FONT_ZH} fontSize={24} fill={C.ink2}>先绑成复合体（两电子）</text>
              <text x={0} y={130} fontFamily={FONT_ZH} fontSize={24} fill={C.ink2}>配对温度 T* 属构造</text>
            </g>
            <rect x={482} y={340} width={310} height={86} rx={18} fill={C.orangeSoft} />
            <text x={637} y={374} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fontWeight={700} fill={C.orange}>配对 ≠ 零电阻</text>
            <text x={637} y={406} textAnchor="middle" fontFamily={FONT_ZH} fontSize={20} fill={C.ink2}>还要看全局相位</text>
            <text x={415} y={536} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fill={C.mute}>声子媒介 → 局域配对倾向 → 配对温度 T*（构造）</text>
          </svg>
        </SoftCard>
<SoftCard style={{left: 978, top: 296, width: 838, height: 570}}>
          <svg width={838} height={570} viewBox="0 0 838 570">
            <text x={34} y={46} fontFamily={FONT_ZH} fontSize={25} fontWeight={800} fill={C.ink2}>相位支 · T_BKT / Tθ</text>
            {Array.from({length: rows}, (_, r) =>
              Array.from({length: cols}, (__, c) => {
                const x = 114 + c * 96;
                const y = 138 + r * 50;
                const noise = Math.sin(r * 2.3 + c * 1.7) * 1.12 + Math.sin(h / 22 + r * 0.8 + c * 0.6) * 0.32;
                const a = noise * (1 - align);
                const len = 25;
                const col = align > 0.55 ? C.teal : C.ink2;
                return (
                  <g key={`${r}-${c}`}>
                    <line x1={x - Math.cos(a) * len} y1={y - Math.sin(a) * len} x2={x + Math.cos(a) * len} y2={y + Math.sin(a) * len} stroke={col} strokeWidth={5} strokeLinecap="round" opacity={0.44 + 0.46 * align} />
                    <circle cx={x + Math.cos(a) * len} cy={y + Math.sin(a) * len} r={5.5} fill={col} opacity={0.5 + 0.42 * align} />
                  </g>
                );
              })
            )}
            {/* 对齐指示 */}
            <rect x={440} y={92} width={358} height={40} rx={20} fill={align > 0.55 ? C.tealSoft : 'rgba(19,22,28,0.06)'} stroke={align > 0.55 ? C.teal : 'rgba(19,22,28,0.18)'} strokeWidth={2} />
            <text x={619} y={119} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fontWeight={700} fill={align > 0.55 ? C.teal : C.mute}>{align > 0.55 ? '相位对齐 → 全局刚度稳住' : '相位错乱 · 各自为政'}</text>
            <text x={419} y={518} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fill={C.mute}>相位从错乱到对齐：全局相位刚度 → 可能锁定</text>
          </svg>
        </SoftCard>
<div style={{position: 'absolute', left: 104, top: 886, width: 1712, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22}}>
          <div style={{fontFamily: FONT_MATH, fontSize: 42, fontWeight: 700, color: C.ink}}>T<sub style={{fontSize: '0.6em'}}>c</sub> = min {'{'}T*, T<sub style={{fontSize: '0.6em'}}>BKT</sub>, Tθ{'}'}</div>
          <Tag f={h} start={900} color={C.teal} size={23} rotate={-1.2}>候选形式 · 未推</Tag>
          <span style={{fontFamily: FONT_ZH, fontSize: 25, fontWeight: 700, color: C.ink2}}>配对与相位是两条腿，缺一不可。</span>
        </div>
      </div>
      <Footnote size={22}>相变条件与 T_c 未推、暂时未定 · BCS 型与相位限制型是两种极限 · 实验赝能隙与 T* 的对应属构造（G21）· T_c=min&#123;T*,T_BKT,Tθ&#125; 仅为候选形式</Footnote>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 3/3 · 三层锚一起动，才谈得上相变 (26s = 1560f)
// ===========================================================================
const S3 = ({f}) => {
  const h = f - 2760;
  const ramp = smooth(h, 120, 900);
  const layers = [
    {t: '几何核 Aτ', d: '配对几何先立住', c: C.orange},
    {t: '占据集 A(T)', d: '占据随温度重排', c: C.blue},
    {t: '刚度读数 Υ_A(T)', d: '全局相位刚度', c: C.teal},
  ];
  const drawP = easeOutCubic(progress(h, 160, 900));
  const curveP = easeOutCubic(progress(h, 120, 900));
  const dN = (() => {
    let d = '';
    for (let i = 0; i <= 120; i++) {
      const u = i / 120;
      const x = 70 + u * 752 * curveP;
      const y = 350 - 175 * Math.exp(-5.2 * u) * (0.85 + 0.15 * Math.sin(u * 8));
      d += `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)} `;
    }
    return d;
  })();
  const dS = (() => {
    let d = '';
    for (let i = 0; i <= 120; i++) {
      const u = i / 120;
      const x = 70 + u * 752 * curveP;
      const y = 350 - 168 * Math.exp(-0.62 * u) * (0.56 + 0.44 * Math.cos(u * 28)) - 10;
      d += `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)} `;
    }
    return d;
  })();
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="11 · 超导 · 相变锚" title="三层锚一起动，才谈得上**相变**。" color={C.violet} badge="相变锚 · 读出" />
      <div style={{position: 'absolute', inset: 0}}>
<SoftCard style={{left: 104, top: 296, width: 790, height: 570}}>
          <svg width={790} height={570} viewBox="0 0 790 570">
            <text x={34} y={46} fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.ink2}>温度滑杆：从无序滑向有序</text>
            <line x1={100} y1={110} x2={100} y2={490} stroke={C.ink} strokeWidth={3} opacity={0.4} />
            <line x1={82} y1={110} x2={118} y2={110} stroke={C.ink} strokeWidth={3} opacity={0.5} />
            <line x1={82} y1={490} x2={118} y2={490} stroke={C.ink} strokeWidth={3} opacity={0.5} />
            <circle cx={100} cy={lerp(132, 468, ramp)} r={15} fill={C.violet} />
            <text x={76} y={118} textAnchor="end" fontFamily={FONT_ZH} fontSize={19} fill={C.mute}>高 T</text>
            <text x={76} y={488} textAnchor="end" fontFamily={FONT_ZH} fontSize={19} fill={C.mute}>低 T</text>
            {layers.map((L, i) => {
              const y = 118 + i * 124;
              const on = ramp > 0.25 + i * 0.2;
              return (
                <g key={L.t}>
                  <rect x={150} y={y} width={606} height={96} rx={18} fill={on ? L.c + '18' : 'rgba(19,22,28,0.04)'} stroke={L.c} strokeWidth={2.8} strokeDasharray={on ? 'none' : '8 8'} />
                  <circle cx={196} cy={y + 48} r={23} fill={on ? L.c : C.paperHi} stroke={L.c} strokeWidth={4} />
                  <text x={196} y={y + 57} textAnchor="middle" fontFamily={FONT_MATH} fontSize={25} fontWeight={700} fill={on ? C.white : L.c}>{i + 1}</text>
                  <text x={240} y={y + 40} fontFamily={FONT_ZH} fontSize={28} fontWeight={800} fill={C.ink}>{L.t}</text>
                  <text x={240} y={y + 76} fontFamily={FONT_ZH} fontSize={23} fill={C.ink2}>{L.d}</text>
                  <path d={`M ${624} ${y + 48} q 16 -24 32 0 t 32 0 t 32 0`} fill="none" stroke={L.c} strokeWidth={4} opacity={on ? 0.9 : 0.25} />
                </g>
              );
            })}
            <text x={395} y={536} textAnchor="middle" fontFamily={FONT_ZH} fontSize={20} fill={C.mute}>锚是体现／读出，不是相变的前提或判据。</text>
          </svg>
        </SoftCard>
<SoftCard style={{left: 938, top: 296, width: 878, height: 570}}>
          <svg width={878} height={570} viewBox="0 0 878 570">
            <text x={34} y={46} fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.ink2}>同一 K 的两态：正常态 vs 超导态</text>
            {/* 图例上移，绘图区下移，二者不再互相遮压 */}
            <g opacity={curveP > 0.55 ? 1 : 0}>
              <rect x={508} y={88} width={300} height={44} rx={12} fill={C.paperHi} stroke={C.orange} strokeWidth={2.5} />
              <text x={658} y={118} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fontWeight={800} fill={C.orange}>超导态：记忆留长尾</text>
              <rect x={96} y={88} width={274} height={44} rx={12} fill={C.paperHi} stroke={C.ink2} strokeWidth={2.5} />
              <text x={233} y={118} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fontWeight={800} fill={C.ink2}>正常态：记忆快退</text>
            </g>
            <line x1={70} y1={350} x2={838} y2={350} stroke={C.ink} strokeWidth={2.5} opacity={0.42} />
            <line x1={70} y1={350} x2={70} y2={166} stroke={C.ink} strokeWidth={2.5} opacity={0.42} />
            <text x={70} y={162} fontFamily={FONT_ZH} fontSize={18} fill={C.mute}>记忆强度 K(t)</text>
            <text x={830} y={382} textAnchor="end" fontFamily={FONT_ZH} fontSize={20} fill={C.mute}>时间 t →</text>
            <path d={dN} fill="none" stroke={C.ink2} strokeWidth={5.5} strokeLinecap="round" opacity={0.75} />
            <path d={dS} fill="none" stroke={C.orange} strokeWidth={6.5} strokeLinecap="round" />
            <text x={439} y={430} textAnchor="middle" fontFamily={FONT_ZH} fontSize={27} fontWeight={800} fill={C.ink}>相变锚同时体现两层序：配对 + 相位</text>
            <text x={439} y={476} textAnchor="middle" fontFamily={FONT_ZH} fontSize={23} fill={C.ink2}>K_SC 与旧序参量映射属 M9 未证</text>
            <text x={439} y={520} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.mute}>实际相变可出现多个瞬时局域锚；理论研究取单锚</text>
          </svg>
        </SoftCard>
<div style={{position: 'absolute', left: 104, top: 886, width: 1712, display: 'flex', justifyContent: 'center', gap: 18}}>
          <Tag f={h} start={400} color={C.violet} size={22} rotate={-1.2}>三层锚：体现／读出</Tag>
          <Tag f={h} start={470} color={C.orange} size={22} rotate={1}>非判据 · 非前提</Tag>
        </div>
      </div>
      <Footnote size={22}>相变锚是体现／读出，不是前提、不是判据 · 实际相变中可先后出现多个瞬时局域锚，理论研究取单锚 · K_SC 与旧序参量映射属 M9 未证</Footnote>
    </AbsoluteFill>
  );
};

export const SuperconductivityOverviewScene = ({frame}) => {
  const f = Math.max(0, Math.min(TOTAL - 1, frame));
  return (
    <AbsoluteFill>
      <Stage f={f} a={0} b={1200}><S1 f={f} /></Stage>
      <Stage f={f} a={1200} b={2760}><S2 f={f} /></Stage>
      <Stage f={f} a={2760} b={4320}><S3 f={f} /></Stage>
    </AbsoluteFill>
  );
};

export const SuperconductivityScene = SuperconductivityOverviewScene;