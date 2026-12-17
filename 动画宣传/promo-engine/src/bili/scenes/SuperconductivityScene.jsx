import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_MONO} from '../theme';
import {progress, easeOutCubic, easeInOutCubic, easeOutBack, enter, beat, lerp, drift} from '../anim';
import {Footnote, Kicker, Panel} from '../components';

const STAGES = ['再生产', '几何成型', '差异生成', '差异编码', '配对发生', '连通与扩大', '危机', '锁定', '锁定后读出'];

const Mem = ({children, size = 30, color = C.ink, style}) => (
  <span style={{fontFamily: FONT_MATH, fontSize: size, color, lineHeight: 1.35, ...style}}>{children}</span>
);

// 12 · 超导：差异—记忆核（564–630 s，66 s）——动画优先，文字只保留必要限定
export const SuperconductivityScene = ({frame}) => {
  const f = frame;
  const T = 660;
  const p1 = beat(f, 0, 670, 22, 20);
  const p2 = beat(f, 650, 1340, 22, 20);
  const p3 = beat(f, 1320, 2010, 22, 20);
  const p4 = beat(f, 1990, 2680, 22, 20);
  const p5 = beat(f, 2660, 3350, 22, 20);
  const p6 = beat(f, 3330, 3970, 22, 18);

  return (
    <AbsoluteFill style={{fontFamily: FONT_ZH, color: C.ink}}>
      {/* 1 · 27 环与 L1–L3 */}
      <div style={{opacity: p1}}>
        <Header
          kicker="超导 · 27 环发生学"
          color={C.violet}
          title="超导不是第五个圆点，是 27 环走到了锁定。"
          sub={`27 环（阶段 1–9）是完整链；八环节只是骨架投影`}
          f={f}
          start={0}
        />
        <Panel style={{left: 104, top: 318, width: 960, height: 560, overflow: 'hidden'}}>
          <svg width={960} height={560} viewBox="0 0 960 560">
            {(() => {
              const cx = 480;
              const cy = 292;
              const total = 27;
              const ringR = 214;
              const travel = easeInOutCubic(progress(f, 40, 420));
              const doneStage = Math.floor(travel * 8.2);
              return (
                <g>
                  {Array.from({length: total}).map((_, i) => {
                    const a = -Math.PI / 2 + (i / total) * Math.PI * 2;
                    const x = cx + ringR * Math.cos(a);
                    const y = cy + ringR * Math.sin(a);
                    const lit = i / total <= 0.85 * travel;
                    const stage = Math.floor((i / total) * 9);
                    const col = STAGES[stage] === '锁定' ? C.violet : lit ? C.blue : 'rgba(19,22,28,0.25)';
                    const pulse = lit && Math.abs(i - (Math.floor(travel * 22) % 27)) < 1 ? 1.9 : 1;
                    return (
                      <g key={i}>
                        {pulse > 1 ? <circle cx={x} cy={y} r={17} fill={C.orange} opacity={0.22} /> : null}
                        <circle cx={x} cy={y} r={(i % 3 === 0 ? 9 : 6.5) * pulse} fill={col} />
                      </g>
                    );
                  })}
                  {/* 9 个阶段标签：沿圆内侧放 9 个 */}
                  {STAGES.map((s, i) => {
                    const a = -Math.PI / 2 + ((i + 0.5) / 9) * Math.PI * 2;
                    const x = cx + (ringR - 56) * Math.cos(a);
                    const y = cy + (ringR - 56) * Math.sin(a);
                    const active = i === 7;
                    const shown = easeOutCubic(progress(f, 50 + i * 34, 100 + i * 34));
                    return (
                      <g key={s} opacity={shown}>
                        <circle cx={x} cy={y} r={active ? 37 : 28} fill={active ? C.violetSoft : C.paperHi} stroke={active ? C.violet : 'rgba(19,22,28,0.24)'} strokeWidth={active ? 3 : 1.8} />
                        <text x={x} y={y + 7} textAnchor="middle" fontFamily={FONT_ZH} fontSize={15} fontWeight={700} fill={active ? C.violet : C.ink2}>{s}</text>
                      </g>
                    );
                  })}
                  {/* 行进弧 */}
                  <circle cx={cx} cy={cy} r={ringR} fill="none" stroke={C.orange} strokeWidth={4} strokeDasharray={`${(Math.PI * 2 * ringR * 0.85 * travel).toFixed(1)} ${(Math.PI * 2 * ringR).toFixed(1)}`} transform={`rotate(-90 ${cx} ${cy})`} opacity={0.55} />
                  <circle cx={cx} cy={cy} r={92} fill={C.violetSoft} stroke={C.violet} strokeWidth={2.5} />
                  <text x={cx} y={cy - 8} textAnchor="middle" fontFamily={FONT_MONO} fontSize={28} fontWeight={700} fill={C.violet}>27 → 9</text>
                  <text x={cx} y={cy + 26} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fill={C.ink2}>环 → 阶段</text>
                  <text x={cx} y={cy + 54} textAnchor="middle" fontFamily={FONT_ZH} fontSize={19} fill={C.mute}>八环节 = 骨架投影</text>
                  <text x={cx} y={548} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fill={C.ink2}>当前到达：{doneStage >= 8 ? '锁定后读出' : STAGES[Math.min(7, doneStage)]}</text>
                </g>
              );
            })()}
          </svg>
        </Panel>
        <div style={{position: 'absolute', left: 1104, top: 318, width: 712}}>
          {[
            {k: 'L1', t: '动力学 · 危机', b: '固有时流速趋同，差异—扩大—平均走到危机；K 的坐标运动到边界。', c: C.orange},
            {k: 'L2', t: '连通 · 渗流', b: '配对岛连通成无限簇 p_sync = p_c，给定义域与刚度乘子。', c: C.blue},
            {k: 'L3', t: '外参 · 约束拐点', b: 'T、P、B、E 改写可行域；输出是约束泛函 Γ 的拐点。', c: C.teal},
          ].map((x, i) => {
            const a = easeOutCubic(progress(f, 100 + i * 56, 160 + i * 56));
            return (
              <div key={x.k} style={{position: 'relative', height: 148, marginBottom: 14, borderRadius: 22, border: `2px solid rgba(19,22,28,0.22)`, borderLeft: `9px solid ${x.c}`, background: 'rgba(255,252,244,0.74)', padding: '20px 24px', boxSizing: 'border-box', opacity: a, transform: `translateX(${(1 - a) * 34}px)`}}>
                <div style={{display: 'flex', alignItems: 'baseline', gap: 12}}>
                  <span style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 700, color: x.c}}>{x.k}</span>
                  <span style={{fontSize: 30, fontWeight: 700}}>{x.t}</span>
                </div>
                <div style={{fontSize: 24, color: C.ink2, lineHeight: 1.5, marginTop: 8}}>{x.b}</div>
              </div>
            );
          })}
          <div style={{marginTop: 6, background: C.violetSoft, border: `2px solid ${C.violet}`, borderRadius: 18, padding: '14px 20px', opacity: easeOutCubic(progress(f, 280, 350))}}>
            <div style={{fontSize: 21, color: C.violet, fontWeight: 700, letterSpacing: '0.06em', marginBottom: 4}}>层级次序 · 不是五步流水线</div>
            <div style={{fontSize: 24, fontWeight: 600, lineHeight: 1.5}}>
              必要条件 L1–L3（同一批量·不排箭头） → 相变 → 相变锚 → 共享 K → RH
            </div>
          </div>
        </div>
        <Footnote>27 环（阶段 1–9）为完整链，八环节是骨架投影 · L1–L3 是同一批必要条件 · 相变条件与 Tc 未推、暂时未定</Footnote>
      </div>

      {/* 2 · 两阶段 */}
      <div style={{opacity: p2}}>
        <Header
          kicker="两阶段 · 配对与相位的分工"
          color={C.orange}
          title="先局域配对，再建立全局相位刚度。"
          sub="T* 管局域配对；T_BKT / Tθ 管相位刚度；两者不是同一个温度"
          f={f}
          start={650}
        />
        <Panel style={{left: 104, top: 292, width: 832, height: 430, padding: '24px 30px', borderTop: `9px solid ${C.orange}`, overflow: 'hidden'}}>
          <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between'}}>
            <div style={{fontSize: 36, fontWeight: 700}}>配对支 · T*</div>
            <div style={{fontFamily: FONT_MONO, fontSize: 21, color: C.orange, fontWeight: 700}}>PAIRING</div>
          </div>
          <svg width={770} height={216} viewBox="0 0 770 216" style={{marginTop: 8}}>
            {(() => {
              const lf = f - 700;
              const close = easeOutCubic(progress(lf, 40, 240));
              const gap = lerp(160, 56, close);
              const cx = 385;
              const cy = 96;
              return (
                <g>
                  <circle cx={cx - gap} cy={cy} r={34} fill={C.orange} opacity={0.15} />
                  <circle cx={cx - gap} cy={cy} r={22} fill={C.orange} />
                  <circle cx={cx + gap} cy={cy} r={34} fill={C.blue} opacity={0.15} />
                  <circle cx={cx + gap} cy={cy} r={22} fill={C.blue} />
                  {/* 配对波包 */}
                  <polyline
                    points={Array.from({length: 46}).map((_, i) => `${cx - gap + 24 + i * ((2 * gap - 48) / 45)},${cy - 44 * Math.sin(i * 0.7 - lf / 12) * close}`).join(' ')}
                    fill="none"
                    stroke={C.orange}
                    strokeWidth={3}
                    opacity={0.75}
                  />
                  <text x={cx} y={cy + 78} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.ink2}>节点间差异方差 → 配对强度 λ_i</text>
                  <text x={cx} y={cy + 112} textAnchor="middle" fontFamily={FONT_MATH} fontSize={24} fill={C.ink}>⟨(δC_ij)²⟩ = κ_f² ⟨(Δε_i − Δε_j)²⟩</text>
                  <text x={60} y={36} fontFamily={FONT_ZH} fontSize={21} fill={C.mute}>局域配对尺度</text>
                </g>
              );
            })()}
          </svg>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: C.orangeSoft, borderRadius: 14, padding: '12px 18px', marginTop: 4}}>
            <Mem size={28} color={C.orange}>k_B T* = 1.13 ħω e^(−1/λ)</Mem>
            <span style={{fontSize: 21, color: C.ink2}}>平凡零点 · 配对模式</span>
          </div>
        </Panel>

        <Panel style={{left: 984, top: 292, width: 832, height: 430, padding: '24px 30px', borderTop: `9px solid ${C.blue}`, borderColor: C.blue, overflow: 'hidden'}}>
          <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between'}}>
            <div style={{fontSize: 36, fontWeight: 700}}>相位支 · T_BKT / Tθ</div>
            <div style={{fontFamily: FONT_MONO, fontSize: 21, color: C.blue, fontWeight: 700}}>PHASE</div>
          </div>
          <svg width={770} height={216} viewBox="0 0 770 216" style={{marginTop: 8}}>
            {(() => {
              const lf = f - 700;
              const align = easeOutCubic(progress(lf, 80, 360));
              const cx = 385;
              const cy = 92;
              const n = 8;
              return (
                <g>
                  {Array.from({length: n}).map((_, i) => {
                    const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
                    const x = cx + 108 * Math.cos(a);
                    const y = cy + 58 * Math.sin(a);
                    const arrowA = a + 2.4 * (1 - align) * Math.sin(i * 1.7 + lf / 30);
                    return (
                      <g key={i}>
                        <line x1={cx + 108 * Math.cos(a)} y1={cy + 58 * Math.sin(a)} x2={x + 22 * Math.cos(arrowA)} y2={y + 22 * Math.sin(arrowA)} stroke={C.blue} strokeWidth={4} strokeLinecap="round" />
                        <circle cx={x} cy={y} r={15} fill={C.white} stroke={C.blue} strokeWidth={3.5} />
                        <circle cx={x + 22 * Math.cos(arrowA)} cy={y + 22 * Math.sin(arrowA)} r={5} fill={C.blue} />
                      </g>
                    );
                  })}
                  <circle cx={cx} cy={cy} r={44} fill={C.blueSoft} stroke={C.blue} strokeWidth={2} opacity={0.9} />
                  <text x={cx} y={cy - 2} textAnchor="middle" fontFamily={FONT_MATH} fontSize={26} fill={C.blue}>Υ(T)</text>
                  <text x={cx} y={cy + 22} textAnchor="middle" fontFamily={FONT_ZH} fontSize={18} fill={C.ink2}>相位刚度</text>
                  <text x={cx} y={202} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.ink2}>绕环和乐 H_ij 给阻挫；键刚度聚合成 Υ(T)</text>
                </g>
              );
            })()}
          </svg>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: C.blueSoft, borderRadius: 14, padding: '12px 18px', marginTop: 4}}>
            <Mem size={28} color={C.blue}>Υ(T_BKT) = 2k_B T_BKT / π</Mem>
            <span style={{fontSize: 21, color: C.ink2}}>非平凡零点 · 相变节奏</span>
          </div>
        </Panel>

        <div style={{position: 'absolute', left: 104, top: 742, width: 1712}}>
          <Panel style={{position: 'relative', width: 1712, height: 148, padding: '18px 32px', borderColor: C.ink}}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <Mem size={50} color={C.ink}>T_c = min {'{'} T*, T_BKT, Tθ {'}'}</Mem>
              <div style={{background: C.violetSoft, border: `2px solid ${C.violet}`, borderRadius: 14, padding: '10px 18px', fontSize: 25, fontWeight: 700, color: C.violet}}>
                候选目标形式 · 未推、暂时未定
              </div>
            </div>
            <div style={{fontSize: 25, color: C.ink2, marginTop: 8}}>
              赝能隙温差 ΔT_pg = T* − Tc 只记两阶段温差；渗流给连通域与刚度乘子，不作独立 Tc。
            </div>
          </Panel>
        </div>
        <Footnote>相变条件与 Tc 未推、暂时未定 · BCS 型与相位限制型是两种极限 · 实验赝能隙与 T* 的对应属构造（G21）</Footnote>
      </div>

      {/* 3 · 相变、锚与 K 两态 */}
      <div style={{opacity: p3}}>
        <Header
          kicker="相变 · 从自由涨落到锁定"
          color={C.violet}
          title="相变之后：锚是体现，K 才锁定为共享谱阶梯。"
          sub="相变锚是空间侧的读出，不是相变的前提，也不是判据"
          f={f}
          start={1320}
        />
        <Panel style={{left: 104, top: 292, width: 840, height: 590, padding: '22px 28px', borderTop: `9px solid ${C.blue}`, overflow: 'hidden'}}>
          <svg width={780} height={350} viewBox="0 0 780 350">
            {(() => {
              const lf = f - 1340;
              const cool = easeInOutCubic(progress(lf, 80, 440));
              const cols = 7;
              const rows = 5;
              const pts = [];
              for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                  pts.push({x: 60 + c * 106 + (r % 2) * 38, y: 56 + r * 62, r, c});
                }
              }
              const anchorSet = new Set(['1-1', '1-2', '2-1', '2-2', '2-3', '3-1', '3-2']);
              return (
                <g>
                  {pts.map((pt, i) => {
                    if (pt.c === 0) return null;
                    const prevIdx = i - 1;
                    const pv = pts[prevIdx];
                    const isAnchor = anchorSet.has(`${pt.r}-${pt.c}`) && anchorSet.has(`${pv.r}-${pv.c}`);
                    const on = isAnchor && cool > 0.36;
                    return <line key={`h${i}`} x1={pv.x} y1={pv.y} x2={pt.x} y2={pt.y} stroke={on ? C.teal : 'rgba(19,22,28,0.16)'} strokeWidth={on ? 5 : 2} />;
                  })}
                  {pts.map((pt, i) => {
                    const show = cool > 0.34 && anchorSet.has(`${pt.r}-${pt.c}`);
                    return (
                      <g key={`v${i}`}>
                        <circle cx={pt.x} cy={pt.y} r={show ? 12 : 8} fill={show ? C.orange : 'rgba(19,22,28,0.34)'} />
                        {show ? <circle cx={pt.x} cy={pt.y} r={21} fill={C.orange} opacity={0.16} /> : null}
                      </g>
                    );
                  })}
                  <text x={390} y={34} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fontWeight={700} fill={C.ink}>空间格点：零亏角边 → 占据集 A(T)</text>
                  <text x={390} y={338} textAnchor="middle" fontFamily={FONT_MATH} fontSize={25} fill={C.ink}>A(T) ⊆ Aτ · 锚非空 ⇔ 相变已在空间侧成立</text>
                  {/* 温度滑杆 */}
                  <rect x={660} y={120} width={12} height={180} rx={6} fill="rgba(19,22,28,0.12)" />
                  <rect x={660} y={120 + 180 * cool} width={12} height={180 * (1 - cool)} rx={6} fill={C.violet} />
                  <circle cx={666} cy={120 + 180 * cool} r={13} fill={C.violet} stroke={C.white} strokeWidth={3} />
                  <text x={728} y={124} textAnchor="middle" fontFamily={FONT_ZH} fontSize={19} fill={C.mute}>降温 T ↓</text>
                </g>
              );
            })()}
          </svg>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginTop: 2}}>
            {[
              {n: '01', t: '几何核 Aτ', b: '与 T 无关', c: C.teal},
              {n: '02', t: '占据集 A(T)', b: '相变前为空', c: C.orange},
              {n: '03', t: '刚度读数 Υ_A(T)', b: '相变后可见', c: C.blue},
            ].map(x => (
              <div key={x.n} style={{background: C.paperHi, border: `2px solid ${x.c}`, borderRadius: 14, padding: '10px 14px'}}>
                <div style={{display: 'flex', alignItems: 'baseline', gap: 8}}>
                  <span style={{fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: x.c}}>{x.n}</span>
                  <span style={{fontSize: 23, fontWeight: 700}}>{x.t}</span>
                </div>
                <div style={{fontSize: 20, color: C.ink2, marginTop: 2}}>{x.b}</div>
              </div>
            ))}
          </div>
          <div style={{marginTop: 10, fontSize: 21, color: C.mute, lineHeight: 1.45}}>
            锚是体现／读出，不是相变的前提或判据；实际相变中可先后出现多个瞬时局域锚，理论研究取单锚。
          </div>
        </Panel>

        <Panel style={{left: 984, top: 292, width: 832, height: 590, padding: '22px 28px', borderTop: `9px solid ${C.orange}`, overflow: 'hidden'}}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <div style={{fontSize: 30, fontWeight: 700}}>K 贯穿两态 · 形式不同</div>
            <div style={{fontFamily: FONT_MONO, fontSize: 20, color: C.mute}}>MEMORY KERNEL</div>
          </div>
          <svg width={774} height={190} viewBox="0 0 774 190" style={{marginTop: 6}}>
            {(() => {
              const lf = f - 1360;
              const t = lf / 60;
              const ptsNorm = [];
              const ptsSC = [];
              const N = 110;
              const baseY = 122;
              for (let i = 0; i < N; i++) {
                const x = 50 + (i / (N - 1)) * 310;
                const yN = baseY - 30 * Math.exp(-i * 0.042) * Math.sin(i * 0.2 + t * 2);
                const yS = baseY - 22 * Math.exp(-i * 0.005) * Math.cos(i * 0.075 + t * 1.4) - 8 * (i % 8 === 0 ? 1 : 0);
                ptsNorm.push(`${x.toFixed(1)},${yN.toFixed(1)}`);
                ptsSC.push(`${(x + 364).toFixed(1)},${yS.toFixed(1)}`);
              }
              return (
                <g>
                  <rect x={28} y={16} width={346} height={158} rx={16} fill={C.paperHi} stroke="rgba(19,22,28,0.14)" strokeWidth={2} />
                  <rect x={392} y={16} width={350} height={158} rx={16} fill={C.violetSoft} stroke={C.violet} strokeWidth={2} />
                  <text x={48} y={42} fontFamily={FONT_ZH} fontSize={22} fontWeight={700} fill={C.ink}>正常态 T &gt; Tc</text>
                  <text x={48} y={66} fontFamily={FONT_MATH} fontSize={21} fill={C.ink2}>K(t) ~ e^(−Γt)</text>
                  <text x={48} y={160} fontFamily={FONT_ZH} fontSize={19} fill={C.mute}>OU 阻尼 · 无零点谱</text>
                  <polyline points={ptsNorm.join(' ')} fill="none" stroke={C.blue} strokeWidth={3} />
                  <text x={414} y={42} fontFamily={FONT_ZH} fontSize={22} fontWeight={700} fill={C.violet}>超导态 T &lt; Tc</text>
                  <text x={414} y={66} fontFamily={FONT_MATH} fontSize={19} fill={C.ink2}>K(τ_i)=K(τ_j+c_ij)</text>
                  <text x={414} y={160} fontFamily={FONT_ZH} fontSize={19} fill={C.violet}>等高不等位 · 谱阶梯</text>
                  <polyline points={ptsSC.join(' ')} fill="none" stroke={C.violet} strokeWidth={3} />
                </g>
              );
            })()}
          </svg>
          <div style={{marginTop: 8, background: C.paperHi, border: `2px solid rgba(19,22,28,0.16)`, borderRadius: 14, padding: '12px 16px', fontSize: 22, lineHeight: 1.45}}>
            <strong>K 的角色：</strong>OU 阻尼型 → 质数振荡型；单一平台另需全对 c_ij = 0（不能由锚核推出）。
          </div>
          <div style={{display: 'flex', gap: 8, marginTop: 14}}>
            {[
              {t: '自由变化', s: 'T ≫ T*', b: '无全局趋势', c: C.mute},
              {t: '赝能隙', s: 'T* > T > Tc', b: '锚点预形成', c: C.gold},
              {t: '相变', s: 'T = Tc', b: '锚点出现', c: C.violet},
              {t: '偏离', s: 'T < Tc', b: '锚点锁定', c: C.blue},
            ].map((x, i) => (
              <div key={x.t} style={{flex: 1, background: C.paperHi, border: `2px solid ${x.c}`, borderRadius: 12, padding: '9px 10px', borderTopWidth: 6}}>
                <div style={{fontSize: 23, fontWeight: 700}}>{x.t}</div>
                <div style={{fontFamily: FONT_MATH, fontSize: 19, color: x.c}}>{x.s}</div>
                <div style={{fontSize: 19, color: C.ink2, marginTop: 2}}>{x.b}</div>
              </div>
            ))}
          </div>
          <div style={{marginTop: 10, fontSize: 20, color: C.mute}}>
            赝能隙与锚点预形成对应属构造（G21）；K_SC 与旧序参量映射属 M9 未证。
          </div>
        </Panel>
        <Footnote>相变锚是体现／读出，不是前提、不是判据 · 实际相变中可先后出现多个瞬时局域锚，理论研究取单锚 · K_SC 与旧序参量映射属 M9 未证</Footnote>
      </div>

      {/* 4 · 谱侧与零点 */}
      <div style={{opacity: p4}}>
        <Header
          kicker="记忆核 · 谱侧与零点"
          color={C.blue}
          title="K(t) 的谱：零点就是记忆的节奏。"
          sub="平凡零点管配对，非平凡零点管相变节奏"
          f={f}
          start={1990}
        />
        <Panel style={{left: 104, top: 292, width: 1040, height: 590, padding: '22px 28px', borderTop: `9px solid ${C.blue}`, overflow: 'hidden'}}>
          <div style={{background: C.paperHi, borderRadius: 14, padding: '10px 16px', border: '2px solid rgba(19,22,28,0.12)'}}>
            <Mem size={26} color={C.ink}>K(t) = e^(−t/2) ( ψ(e^t) − e^t )</Mem>
            <span style={{margin: '0 12px', color: C.mute}}>=</span>
            <Mem size={25} color={C.ink2}>− Σ_ρ e^((ρ−1/2)t) / ρ + O(e^(−t/2))</Mem>
          </div>
          <svg width={984} height={318} viewBox="0 0 984 318" style={{marginTop: 8}}>
            {(() => {
              const lf = f - 2010;
              const axisY = 170;
              const sigmaX = s => 300 + s * 380; // σ ∈ [0,1] 映射到 x 300..680
              return (
                <g>
                  {/* 实轴与虚轴 */}
                  <line x1={50} y1={axisY} x2={706} y2={axisY} stroke="rgba(19,22,28,0.36)" strokeWidth={2.5} />
                  <line x1={sigmaX(0.5)} y1={28} x2={sigmaX(0.5)} y2={300} stroke={C.blue} strokeWidth={3} strokeDasharray="10 9" opacity={0.75} />
                  <text x={sigmaX(0.5)} y={24} textAnchor="middle" fontFamily={FONT_MATH} fontSize={25} fill={C.blue}>σ = 1/2（临界线）</text>
                  <text x={696} y={axisY - 12} textAnchor="end" fontFamily={FONT_MATH} fontStyle="italic" fontSize={26} fill={C.ink2}>Re ρ</text>
                  <text x={sigmaX(0.5) + 14} y={48} fontFamily={FONT_MATH} fontStyle="italic" fontSize={24} fill={C.ink2}>Im ρ</text>
                  {/* 平凡零点：负实轴 */}
                  {[-2, -4, -6].map((n, i) => {
                    const x = 150 - i * 46;
                    const ap = easeOutCubic(progress(lf, 120 + i * 50, 170 + i * 50));
                    return (
                      <g key={n} opacity={ap}>
                        <circle cx={x} cy={axisY} r={13} fill={C.orange} />
                        <text x={x} y={axisY + 36} textAnchor="middle" fontFamily={FONT_MATH} fontSize={20} fill={C.orange}>{n}</text>
                      </g>
                    );
                  })}
                  <text x={50} y={axisY - 22} fontFamily={FONT_ZH} fontSize={19} fill={C.orange}>平凡零点 ζ(−n)=0</text>
                  {/* 非平凡零点：临界线 */}
                  {[38, 64, 86, 104].map((gamma, i) => {
                    const y = axisY - gamma * 1.25;
                    const ap = easeOutCubic(progress(lf, 180 + i * 60, 230 + i * 60));
                    return (
                      <g key={i} opacity={ap}>
                        <circle cx={sigmaX(0.5)} cy={y} r={12} fill={C.blue} />
                        <circle cx={sigmaX(0.5)} cy={y} r={22} fill="none" stroke={C.blue} strokeWidth={2} opacity={0.3 + 0.25 * Math.sin(lf / 22 + i)} />
                      </g>
                    );
                  })}
                  <text x={sigmaX(0.5) + 22} y={axisY - 100} fontFamily={FONT_ZH} fontSize={19} fill={C.blue}>ρ = 1/2 + iγ_n</text>
                  {/* 右：K(t) 曲线（独立插图，避开 ρ 平面标注） */}
                  <g>
                    <rect x={722} y={108} width={232} height={124} rx={14} fill={C.white} opacity={0.55} stroke="rgba(19,22,28,0.16)" strokeWidth={2} />
                    <line x1={740} y1={axisY} x2={948} y2={axisY} stroke="rgba(19,22,28,0.25)" strokeWidth={2} />
                    <polyline
                      points={Array.from({length: 70}).map((_, i) => {
                        const x = 740 + i * 3.0;
                        const y = axisY - 42 * Math.exp(-i * 0.018) * Math.cos(i * 0.24 - lf / 18);
                        return `${x.toFixed(1)},${y.toFixed(1)}`;
                      }).join(' ')}
                      fill="none"
                      stroke={C.violet}
                      strokeWidth={3.5}
                    />
                    <text x={838} y={136} textAnchor="middle" fontFamily={FONT_MATH} fontSize={22} fill={C.violet}>K(t)</text>
                  </g>
                </g>
              );
            })()}
          </svg>
          <div style={{display: 'flex', gap: 14, marginTop: 2}}>
            <div style={{flex: 1, background: C.orangeSoft, borderRadius: 14, padding: '12px 16px'}}>
              <div style={{fontSize: 24, fontWeight: 700, color: C.orange}}>平凡零点 · 配对模式</div>
              <div style={{fontSize: 21, color: C.ink2, marginTop: 4}}>纯衰减；给荷量子 Φ_n = h/(ne) 与配对支 T*</div>
            </div>
            <div style={{flex: 1, background: C.blueSoft, borderRadius: 14, padding: '12px 16px'}}>
              <div style={{fontSize: 24, fontWeight: 700, color: C.blue}}>非平凡零点 · 相变节奏</div>
              <div style={{fontSize: 21, color: C.ink2, marginTop: 4}}>π/γ_n 的相位节奏与相位支 Tθ</div>
            </div>
          </div>
          <div style={{fontSize: 21, color: C.ink2, marginTop: 10, lineHeight: 1.45}}>
            两族零点不交汇：Tc = min 是取小，不是同一；正常态 K 不是质数计数形式。
          </div>
        </Panel>

        <Panel style={{left: 1160, top: 292, width: 656, height: 590, padding: '22px 26px', borderTop: `9px solid ${C.teal}`, overflow: 'hidden'}}>
          <div style={{fontFamily: FONT_MONO, fontSize: 21, color: C.teal, letterSpacing: '0.06em', marginBottom: 8}}>RH · 记忆侧的稳定性读法</div>
          <div style={{fontSize: 30, fontWeight: 700, lineHeight: 1.35}}>每个零点给一个模式，衰减率就是 σ − 1/2。</div>
          <svg width={604} height={252} viewBox="0 0 604 252" style={{marginTop: 10}}>
            {(() => {
              const lf = f - 2030;
              const rows = [
                {label: 'σ = 1/2', desc: '纯振荡 · 不衰减', col: C.teal, fn: (i, ph) => Math.sin(i * 0.34 - ph)},
                {label: 'σ > 1/2', desc: '模式抬起 · 记忆发散', col: '#C0392B', fn: (i, ph) => Math.exp(i * 0.01) * Math.sin(i * 0.34 - ph) * 0.62},
                {label: 'σ < 1/2', desc: '模式衰减 · 记忆散去', col: C.blue, fn: (i, ph) => Math.exp(-i * 0.016) * Math.sin(i * 0.34 - ph)},
              ];
              return rows.map((row, r) => (
                <g key={r} transform={`translate(0, ${r * 82})`}>
                  <rect x={14} y={8} width={196} height={60} rx={12} fill={C.paperHi} stroke={row.col} strokeWidth={2} />
                  <text x={30} y={34} fontFamily={FONT_MATH} fontSize={22} fill={row.col}>{row.label}</text>
                  <text x={30} y={56} fontFamily={FONT_ZH} fontSize={17} fill={C.ink2}>{row.desc}</text>
                  <polyline
                    points={Array.from({length: 60}).map((_, i) => `${226 + i * 6},${38 - 26 * row.fn(i, lf / 18)}`).join(' ')}
                    fill="none"
                    stroke={row.col}
                    strokeWidth={3}
                  />
                  <line x1={226} y1={38} x2={592} y2={38} stroke="rgba(19,22,28,0.12)" strokeWidth={1.5} />
                </g>
              ));
            })()}
          </svg>
          <div style={{marginTop: 4, background: C.tealSoft, border: `2px solid ${C.teal}`, borderRadius: 14, padding: '12px 16px'}}>
            <div style={{fontSize: 23, fontWeight: 700, color: C.teal}}>零点全共线（σ ≡ 1/2）</div>
            <div style={{fontSize: 21, color: C.ink2, marginTop: 4, lineHeight: 1.45}}>⇔ 各模式等速率衰减，记忆不散（RH 的稳定性读法）。</div>
          </div>
          <div style={{marginTop: 12, fontSize: 21, color: C.ink2, lineHeight: 1.5}}>
            这是稳定性判据，不是 Tc 判据；结构桥 DM.25 已建立，K 与全对历史的定量映射属 M10，谱位置物理同一依赖 M1。
          </div>
          <div style={{marginTop: 8, fontSize: 20, color: C.mute}}>
            不宣称 M1 已证；零点全共线不等于已经算出 Tc。
          </div>
        </Panel>
        <Footnote>平凡零点管配对 · 非平凡零点管相变 · 零点全共线（RH）读作各模式等速率衰减、记忆不散 · 不宣称 M1 已证</Footnote>
      </div>

      {/* 5 · 与 BCS 的关系 */}
      <div style={{opacity: p5}}>
        <Header
          kicker="与 BCS 的关系 · 提升与条件退化"
          color={C.teal}
          title="不是另起一套，也不是“已经推出 BCS”。"
          sub="提升是构造；退化是条件命题；两层不可互推"
          f={f}
          start={2660}
        />
        <Panel style={{left: 104, top: 292, width: 832, height: 590, padding: '22px 28px', borderTop: `9px solid ${C.orange}`, overflow: 'hidden'}}>
          <div style={{fontFamily: FONT_MONO, fontSize: 21, color: C.orange, letterSpacing: '0.06em'}}>LIFTING · 延迟配对 → 差异—记忆核</div>
          <div style={{fontSize: 31, fontWeight: 700, marginTop: 8}}>把声子交换提升为总效应</div>
          <svg width={776} height={280} viewBox="0 0 776 280" style={{marginTop: 8}}>
            {(() => {
              const lf = f - 2700;
              const flow = (lf % 120) / 120;
              const cloud = progress(lf, 40, 300);
              return (
                <g>
                  {/* 左：电子对 + 极化云 */}
                  <circle cx={96} cy={138} r={72} fill={C.orange} opacity={0.08 + 0.05 * Math.sin(lf / 20)} />
                  <circle cx={74} cy={138} r={18} fill={C.orange} />
                  <circle cx={122} cy={138} r={18} fill={C.blue} />
                  {Array.from({length: 5}).map((_, i) => {
                    const r = 30 + i * 14 + 14 * cloud * Math.sin(lf / 22 + i);
                    return <circle key={i} cx={96} cy={138} r={r} fill="none" stroke={C.mute} strokeWidth={2} opacity={0.32} />;
                  })}
                  <text x={96} y={232} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.ink2}>电子对 + 极化云</text>
                  {/* 中：K(t) 记忆核 */}
                  <path d="M 186 138 L 292 138" stroke={C.ink2} strokeWidth={3.5} strokeDasharray="7 7" />
                  <circle cx={240 + flow * 50} cy={138} r={7} fill={C.orange} opacity={0.85} />
                  <rect x={300} y={78} width={214} height={120} rx={20} fill={C.violetSoft} stroke={C.violet} strokeWidth={3} />
                  <text x={407} y={118} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fontWeight={700} fill={C.violet}>K(t) 总效应</text>
                  <polyline
                    points={Array.from({length: 34}).map((_, i) => `${326 + i * 4.8},${162 - 18 * Math.exp(-i * 0.05) * Math.sin(i * 0.55 - lf / 16)}`).join(' ')}
                    fill="none"
                    stroke={C.violet}
                    strokeWidth={3}
                  />
                  <path d="M 524 138 L 596 138" stroke={C.ink2} strokeWidth={3.5} />
                  <path d="M 584 126 L 598 138 L 584 150" fill="none" stroke={C.ink2} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
                  {/* 右：弱耦合极限 */}
                  <rect x={606} y={96} width={142} height={86} rx={16} fill={C.paperHi} stroke={C.teal} strokeWidth={2.5} />
                  <text x={677} y={128} textAnchor="middle" fontFamily={FONT_ZH} fontSize={17} fontWeight={700} fill={C.teal}>弱耦合极限</text>
                  <text x={677} y={156} textAnchor="middle" fontFamily={FONT_ZH} fontSize={16} fill={C.ink2}>声子传播子</text>
                  <text x={388} y={270} textAnchor="middle" fontFamily={FONT_ZH} fontSize={20} fill={C.ink2}>声子传播子 = K 在弱耦合、单带、声子介导极限下的一种核</text>
                </g>
              );
            })()}
          </svg>
          <div style={{background: C.paperHi, borderRadius: 14, padding: '14px 18px', fontSize: 23, lineHeight: 1.5}}>
            <div>BCS 的“电子—声子推迟吸引、极化云记忆”只作延迟配对图像；CQM 把它提升为记忆核 K(t) 的总效应。</div>
            <div style={{marginTop: 6, color: C.orange, fontWeight: 700}}>提升是构造，不是已证等同；K 不是单次声子交换的传播子。</div>
          </div>
          <div style={{marginTop: 12, fontSize: 21, color: C.mute}}>
            未证三步（M2–M4）：配对模式识别 · 态密度识别 · 频率识别。
          </div>
        </Panel>

        <Panel style={{left: 984, top: 292, width: 832, height: 590, padding: '22px 28px', borderTop: `9px solid ${C.blue}`, borderColor: C.blue, overflow: 'hidden'}}>
          <div style={{fontFamily: FONT_MONO, fontSize: 21, color: C.blue, letterSpacing: '0.06em'}}>DEGENERATION · 五个条件才回到 BCS</div>
          <div style={{fontSize: 29, fontWeight: 700, marginTop: 6}}>五道条件同时打开，才退化为弱耦合 BCS</div>
          {(() => {
            const lf = f - 2720;
            const conds = [
              ['均匀平均亏角', '⟨C_ij⟩ = 0，H_ij = 0'],
              ['差异方差均匀正定', '方差结构不破缺'],
              ['局域模 = Debye 模', 'ω_i = ω_D'],
              ['强相位刚度', 'J_0 ≫ k_B T*'],
              ['常数态密度 · 弱耦合', '单带 s 波（λ ≪ 1）'],
            ];
            const open = progress(lf, 60, 520);
            return (
              <div style={{marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8}}>
                {conds.map(([t, sub], i) => {
                  const on = clamp01(open * 5.5 - i);
                  const col = on > 0.5 ? C.blue : 'rgba(19,22,28,0.22)';
                  return (
                    <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, padding: '7px 14px', borderRadius: 12, background: on > 0.5 ? C.blueSoft : 'rgba(255,253,248,0.5)', border: `2px solid ${col}`}}>
                      <div style={{width: 40, height: 24, borderRadius: 99, background: on > 0.5 ? C.blue : 'rgba(19,22,28,0.16)', position: 'relative', flexShrink: 0}}>
                        <div style={{position: 'absolute', top: 3, left: on > 0.5 ? 19 : 3, width: 18, height: 18, borderRadius: 99, background: C.white}} />
                      </div>
                      <div style={{width: 32, fontFamily: FONT_MONO, fontSize: 22, fontWeight: 700, color: on > 0.5 ? C.blue : C.mute}}>0{i + 1}</div>
                      <div style={{flex: 1}}>
                        <div style={{fontSize: 23, fontWeight: 700}}>{t}</div>
                        <div style={{fontSize: 19, color: C.ink2}}>{sub}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })()}
          <div style={{marginTop: 14, background: C.blueSoft, borderRadius: 14, padding: '12px 16px', opacity: easeOutCubic(progress(f - 2720, 420, 540))}}>
            <Mem size={26} color={C.blue}>k_B Tc = 1.13 ħω_D e^(−1/λ)，&nbsp; 2Δ_0 / k_B Tc = 3.53</Mem>
            <div style={{fontSize: 20, color: C.ink2, marginTop: 4}}>能隙方程同时退化为 BCS 弱耦合形式（DM.23–DM.24）。</div>
          </div>
          <div style={{marginTop: 10, fontSize: 21, color: C.ink2, lineHeight: 1.45}}>
            代数部分严格条件于 ①–⑤；条件 1–5 的物理实现属构造。退化是条件命题，不写成“CQM 已推出 BCS”。
          </div>
        </Panel>
        <Footnote>均匀、强相位刚度、弱耦合、单带 s 波极限退回 BCS · 条件退化代数严格，物理实现属构造 · 缺口状态不升级</Footnote>
      </div>

      {/* 6 · 收束 */}
      <div style={{opacity: p6}}>
        <Header
          kicker="这一章 · 带走三句话"
          color={C.violet}
          title="超导讲完了：结构在，判据与数值还在路上。"
          sub="它是差异动力学的实例，也是研究约束"
          f={f}
          start={3330}
        />
        {[
          {
            n: '01',
            t: '不是贴上去的第五个点',
            b: '27 环从再生产走到锁定：配对、渗流、危机、相变锚、记忆核各有位置。它是差异动力学的实例，也是研究约束。',
            c: C.violet,
          },
          {
            n: '02',
            t: '两阶段没有被偷换',
            b: 'T* 管局域配对，T_BKT / Tθ 管相位刚度；Tc = min{T*, T_BKT, Tθ} 是候选目标形式，尚未推导、暂未定值。',
            c: C.orange,
          },
          {
            n: '03',
            t: '与 BCS 是提升 + 条件退化',
            b: '延迟配对提升为 K(t) 的总效应；五条件极限退回 BCS。提升与退化不可互推，缺口 M1–M10、G21、G22 保留。',
            c: C.teal,
          },
        ].map((x, i) => {
          const a = easeOutCubic(progress(f, 3370 + i * 70, 3430 + i * 70));
          return (
            <Panel key={x.n} style={{left: 104 + i * 582, top: 280, width: 548, height: 360, padding: '26px 30px', borderTop: `9px solid ${x.c}`, opacity: a, transform: `translateY(${(1 - a) * 30}px)`}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <span style={{fontFamily: FONT_MONO, fontSize: 26, color: x.c, fontWeight: 700}}>{x.n}</span>
                <StageIcon idx={i} lf={f} color={x.c} />
              </div>
              <div style={{fontSize: 37, fontWeight: 700, marginTop: 8, lineHeight: 1.22}}>{x.t}</div>
              <div style={{fontSize: 25, color: C.ink2, lineHeight: 1.56, marginTop: 14}}>{x.b}</div>
            </Panel>
          );
        })}
        <div style={{position: 'absolute', left: 104, top: 680, width: 1712, textAlign: 'center', opacity: easeOutCubic(progress(f, 3600, 3680))}}>
          <div style={{fontSize: 48, fontWeight: 700}}>超导是差异动力学的实例，也是它的研究约束。</div>
          <div style={{fontSize: 28, color: C.ink2, marginTop: 10}}>不是从 A₄ 自动推出的结论，不是大统一已完成的宣传。</div>
        </div>
        <div style={{position: 'absolute', left: 104, top: 800, width: 1712, display: 'flex', gap: 24, opacity: easeOutCubic(progress(f, 3720, 3800))}}>
          <div style={{flex: 1, background: C.violetSoft, border: `2px solid ${C.violet}`, borderRadius: 14, padding: '13px 22px', fontSize: 24, lineHeight: 1.4}}>
            <strong style={{color: C.violet}}>已写：</strong>差异代数 · 记忆核结构 · 锚的占据—读出 · BCS 退化条件
          </div>
          <div style={{flex: 1, background: C.orangeSoft, border: `2px solid ${C.orange}`, borderRadius: 14, padding: '13px 22px', fontSize: 24, lineHeight: 1.4}}>
            <strong style={{color: C.orange}}>未闭：</strong>Tc 判据 · 数值复现 · 物理同一（M1–M10、G21、G22）
          </div>
        </div>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
          <circle cx={1776} cy={190} r={42} fill="none" stroke={C.violet} strokeWidth={5} strokeDasharray="10 12" opacity={0.5} transform={`rotate(${f * 0.3} 1776 190)`} />
          <circle cx={1776 + drift(f, 7, 210)} cy={190} r={9} fill={C.violet} opacity={0.78} />
        </svg>
        <Footnote>缺口状态以 06 超导核心理论 / 推导链为准 · 动画只作传播，不升级任何结论 · Tc 未推、暂时未定</Footnote>
      </div>
    </AbsoluteFill>
  );
};

const Header = ({kicker, color, title, sub, f, start}) => (
  <div>
    <div style={{position: 'absolute', left: 104, top: 128}}>
      <Kicker color={color}>{kicker}</Kicker>
    </div>
    <div style={{position: 'absolute', left: 104, top: 178, fontFamily: FONT_ZH, fontSize: 62, fontWeight: 800, color: C.ink, lineHeight: 1.12, ...enter(f, start + 8, 24, 22)}}>
      {title}
    </div>
    <div style={{position: 'absolute', left: 104, top: 250, fontFamily: FONT_ZH, fontSize: 26, color: C.ink2, letterSpacing: '0.02em', ...enter(f, start + 26, 24, 14)}}>
      {sub}
    </div>
  </div>
);

const clamp01 = x => (x < 0 ? 0 : x > 1 ? 1 : x);

const StageIcon = ({idx, lf, color}) => {
  if (idx === 0) {
    return (
      <svg width={132} height={46} viewBox="0 0 132 46">
        {Array.from({length: 9}).map((_, i) => (
          <circle key={i} cx={8 + i * 14} cy={23} r={5 + 1.6 * Math.sin(lf / 20 + i)} fill={i === 7 ? color : 'rgba(19,22,28,0.25)'} />
        ))}
      </svg>
    );
  }
  if (idx === 1) {
    return (
      <svg width={132} height={46} viewBox="0 0 132 46">
        <rect x={4} y={8} width={44} height={30} rx={8} fill={C.orange} opacity={0.75 + 0.15 * Math.sin(lf / 18)} />
        <rect x={76} y={8} width={44} height={30} rx={8} fill={C.blue} opacity={0.75 + 0.15 * Math.sin(lf / 18 + 1.4)} />
        <text x={63} y={30} textAnchor="middle" fontFamily={FONT_ZH} fontSize={18} fill={C.mute}>+</text>
      </svg>
    );
  }
  return (
    <svg width={132} height={46} viewBox="0 0 132 46">
      <path d="M 10 32 C 40 8, 92 8, 122 32" fill="none" stroke={color} strokeWidth={3.5} strokeDasharray="7 6" />
      <path d="M 122 32 C 92 8, 40 8, 10 32" fill="none" stroke={C.orange} strokeWidth={3.5} opacity={0.6} />
      <circle cx={66} cy={18} r={6} fill={color} />
    </svg>
  );
};