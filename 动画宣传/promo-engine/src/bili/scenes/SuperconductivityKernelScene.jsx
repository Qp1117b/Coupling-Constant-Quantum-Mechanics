import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_MONO} from '../theme';
import {progress, easeOutCubic, easeOutBack, easeInOutCubic, smooth, lerp} from '../anim';
import {Footnote, Panel, StatusBadge} from '../components';
import {KineticText, Tag} from '../vibe';
import {SCHead, Stage, Formula, SoftCard} from './scCommon';

const TOTAL = 6120;
const GAM = [14.1347, 21.022, 25.011, 30.425, 32.935, 37.586, 40.918, 43.327];

// ===========================================================================
// 1/3 · 把零点写成衰减波
// ===========================================================================
const K1 = ({f}) => {
  const h = f;
  const plot = {x0: 112, x1: 840, y0: 286, y1: 438};
  const px = t => lerp(plot.x0, plot.x1, t / 10);
  const kVal = t => {
    let v = 0;
    GAM.forEach((g, i) => {
      v += (1 / (i + 1.05)) * Math.cos(g * t * 0.17 + i * 0.85) * Math.exp(-t * 0.14);
    });
    return v * 0.52;
  };
  const kPath = (() => {
    const pts = [];
    for (let k = 0; k <= 140; k++) {
      const t = (k / 140) * 10;
      pts.push(`${k === 0 ? 'M' : 'L'} ${px(t).toFixed(1)} ${(plot.y0 + 74 - 112 * kVal(t)).toFixed(1)}`);
    }
    return pts.join(' ');
  })();
  const normPath = (() => {
    const pts = [];
    for (let k = 0; k <= 80; k++) {
      const t = (k / 80) * 10;
      const v = Math.exp(-t * 0.62) * (1 + 0.18 * Math.sin(t * 7.5 + h / 28));
      pts.push(`${k === 0 ? 'M' : 'L'} ${px(t).toFixed(1)} ${(plot.y0 + 74 - 112 * v).toFixed(1)}`);
    }
    return pts.join(' ');
  })();
  const cursorT = 2.2 + 2.2 * Math.sin(h / 95);
  const cursorY = plot.y0 + 74 - 112 * kVal(cursorT);
  const zeroY = [104, 148, 192, 236, 280, 324, 368, 412];
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="16 · 记忆核与 BCS · 01 / 03" title="把零点写成**衰减波**。" color={C.teal} badge="构造 · 待证" />
      <div style={{position: 'absolute', inset: 0}}>
<SoftCard style={{left: 104, top: 296, width: 720, height: 570}}>
          <svg width={720} height={570} viewBox="0 0 720 570">
            <text x={34} y={46} fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.ink2}>零点谱 ρ = 1/2 + iγ</text>
            <rect x={196} y={74} width={328} height={410} rx={20} fill={C.blueSoft} />
            <rect x={316} y={74} width={88} height={410} fill={C.orangeSoft} />
            <line x1={360} y1={74} x2={360} y2={484} stroke={C.orange} strokeWidth={3} strokeDasharray="8 8" />
            <text x={360} y={64} textAnchor="middle" fontFamily={FONT_MATH} fontSize={22} fill={C.orange}>Re = 1/2</text>
            {zeroY.map((y, i) => {
              const pulse = 0.5 + 0.5 * Math.sin(h / 14 + i * 1.3);
              return (
                <g key={i}>
                  <circle cx={360} cy={y} r={12 + 5 * pulse} fill={C.orange} opacity={0.16} />
                  <circle cx={360} cy={y} r={6.5} fill={C.orange} />
                  <text x={384} y={y + 7} fontFamily={FONT_MATH} fontSize={20} fill={C.ink2}>γ{String(i + 1).split('').map((d, k) => (k === 0 ? <tspan key={k} baselineShift="sub" fontSize="14">{d}</tspan> : d))}</text>
                </g>
              );
            })}
            <text x={34} y={524} fontFamily={FONT_ZH} fontSize={20} fill={C.mute}>共同实部 1/2 → 所有模等速率衰减</text>
            <text x={34} y={552} fontFamily={FONT_ZH} fontSize={20} fill={C.mute}>不同虚部 γ → 不同振荡频率</text>
          </svg>
        </SoftCard>
<SoftCard style={{left: 860, top: 296, width: 952, height: 570}}>
          <svg width={952} height={570} viewBox="0 0 952 570">
            <text x={40} y={44} fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.ink2}>时域 · 记忆核 K(t) 的衰减振荡</text>
            <line x1={plot.x0} y1={plot.y0 + 74} x2={plot.x1 + 10} y2={plot.y0 + 74} stroke="rgba(19,22,28,0.24)" strokeWidth={2} strokeDasharray="5 9" />
            <line x1={plot.x0} y1={plot.y1 + 22} x2={plot.x1 + 10} y2={plot.y1 + 22} stroke="rgba(19,22,28,0.3)" strokeWidth={2} />
            {/* 正常态对比 */}
            <path d={normPath} fill="none" stroke={C.blue} strokeWidth={3.2} strokeDasharray="8 8" opacity={0.55} />
            {/* 超导记忆核 */}
            <path d={kPath} fill="none" stroke={C.violet} strokeWidth={5} strokeLinecap="round" />
            <circle cx={px(cursorT)} cy={cursorY} r={9 + 3 * Math.sin(h / 10)} fill={C.violet} stroke={C.paperHi} strokeWidth={3} />
            <line x1={px(cursorT)} y1={plot.y0 - 10} x2={px(cursorT)} y2={plot.y1 + 22} stroke={C.violet} strokeWidth={2} strokeDasharray="4 8" opacity={0.4} />
            <text x={plot.x0 + 8} y={plot.y0 - 22} fontFamily={FONT_ZH} fontSize={21} fontWeight={700} fill={C.violet}>超导态 · 质数振荡</text>
            <text x={plot.x1} y={plot.y1 + 50} textAnchor="end" fontFamily={FONT_ZH} fontSize={21} fill={C.blue}>虚线：正常态 OU 阻尼（快得多）</text>
            <text x={plot.x0} y={plot.y1 + 86} fontFamily={FONT_MATH} fontSize={31} fill={C.ink}>K(t) = e<tspan baselineShift="super" fontSize="20">−t/2</tspan>(ψ(e<tspan baselineShift="super" fontSize="17">t</tspan>) − e<tspan baselineShift="super" fontSize="17">t</tspan>) = −Σ<tspan baselineShift="sub" fontSize="18">ρ</tspan> e<tspan baselineShift="super" fontSize="17">(ρ−1/2)t</tspan>/ρ</text>
          </svg>
        </SoftCard>
<div style={{position: 'absolute', left: 104, top: 896, width: 1712, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18}}>
          <Tag f={h} start={260} color={C.violet} size={22} rotate={-1.2}>共享 K：谱阶梯与斜率来自超导侧</Tag>
          <Tag f={h} start={330} color={C.teal} size={22} rotate={1}>零点共线 ↔ 等速率衰减 ↔ 稳定</Tag>
        </div>
      </div>
      <Footnote>零点形式核为构造读法：K(t)=e^&#123;−t/2&#125;(ψ(e^t)−e^t)=−Σ_ρ e^&#123;(ρ−1/2)t&#125;/ρ · 零点共线 ⇔ 各模等速率衰减，是稳定性判据、非推导 · 形式核接近超导指数需共享 K（§0.6）· 缺口仍开</Footnote>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 2/3 · 五把锁同时打开，才退回 BCS
// ===========================================================================
const LOCKS = [
  {t: '均匀平均亏角 ε', s: '空间均匀极限', c: C.teal},
  {t: '差异方差均匀正定', s: '近邻关联不吞掉方差', c: C.blue},
  {t: '局域模 = Debye 模', s: '晶格声子接管', c: C.gold},
  {t: '强相位刚度', s: '相位整体锁定', c: C.violet},
  {t: '常数态密度 · 弱耦合', s: 'BCS 窗口', c: C.orange},
];

const K2 = ({f}) => {
  const h = f - 2400;
  const opens = LOCKS.map((_, i) => smooth(h, 220 + i * 230, 330 + i * 230));
  const openCount = opens.reduce((a, b) => a + b, 0);
  const frac = openCount / 5;
  const kPath = (() => {
    const pts = [];
    for (let k = 0; k <= 80; k++) {
      const t = k / 80;
      const x = 122 + t * 262;
      let y = 0;
      for (let i = 0; i < 4; i++) y += (1 - frac) * Math.sin((5 + i * 3.1) * t * Math.PI * 2 + i * 0.9 + h / 26) / (i + 1.5);
      y += frac * Math.sin(2.2 * t * Math.PI * 2 + h / 20);
      pts.push(`${k === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${(308 + 58 * y).toFixed(1)}`);
    }
    return pts.join(' ');
  })();
  const pairPhase = h / 34;
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="16 · 记忆核与 BCS · 02 / 03" title="五把锁同时打开，才退回 **BCS**。" color={C.teal} badge="条件退化" />
      <div style={{position: 'absolute', inset: 0}}>
<SoftCard style={{left: 104, top: 296, width: 1020, height: 570}}>
          <svg width={1020} height={570} viewBox="0 0 1020 570">
            <text x={38} y={44} fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.ink2}>一般记忆核 K · 五条件逐把打开</text>
            <circle cx={252} cy={300} r={116} fill={C.paperHi} stroke={C.teal} strokeWidth={4.5} />
            <circle cx={252} cy={300} r={102} fill={C.tealSoft} />
            <path d={kPath} fill="none" stroke={C.teal} strokeWidth={5} strokeLinecap="round" />
            <text x={252} y={446} textAnchor="middle" fontFamily={FONT_ZH} fontSize={23} fontWeight={800} fill={C.teal}>一般核 K</text>
            <text x={252} y={480} textAnchor="middle" fontFamily={FONT_ZH} fontSize={20} fill={C.mute}>已开 {Math.round(openCount)} / 5</text>
            {/* 5 把锁 */}
            {LOCKS.map((lk, i) => {
              const y = 112 + i * 84;
              const op = opens[i];
              const pop = easeOutCubic(progress(h, 130 + i * 120, 190 + i * 120));
              const slotX = 452;
              return (
                <g key={lk.t} opacity={Math.min(1, pop * 1.4)}>
                  <rect x={slotX} y={y - 32} width={498} height={64} rx={18} fill={op > 0.5 ? C.tealSoft : 'rgba(255,252,244,0.68)'} stroke={op > 0.5 ? C.teal : 'rgba(19,22,28,0.18)'} strokeWidth={2} />
                  {/* 锁图标 */}
                  <g transform={`translate(${slotX + 42} ${y})`}>
                    <rect x={-17} y={-6} width={34} height={27} rx={7} fill={op > 0.5 ? C.teal : lk.c} opacity={0.9} />
                    <path
                      d={op > 0.5 ? `M -11 -6 L -11 -18 A 11 11 0 0 1 11 -18 L 11 -12` : `M -11 -6 L -11 -18 A 11 11 0 0 1 11 -18 L 11 -6`}
                      fill="none"
                      stroke={op > 0.5 ? C.teal : lk.c}
                      strokeWidth={4}
                      strokeLinecap="round"
                    />
                    <circle cx={0} cy={7} r={4} fill={C.white} />
                  </g>
                  <text x={slotX + 82} y={y - 2} fontFamily={FONT_ZH} fontSize={24} fontWeight={800} fill={C.ink}>{lk.t}</text>
                  <text x={slotX + 82} y={y + 23} fontFamily={FONT_ZH} fontSize={19} fill={C.mute}>{lk.s}</text>
                  <text x={slotX + 474} y={y + 7} textAnchor="end" fontFamily={FONT_ZH} fontSize={21} fontWeight={700} fill={op > 0.5 ? C.teal : C.mute}>{op > 0.5 ? '已打开' : '条件'}</text>
                </g>
              );
            })}
          </svg>
        </SoftCard>
<SoftCard style={{left: 1160, top: 296, width: 652, height: 570}}>
          <svg width={652} height={570} viewBox="0 0 652 570">
            <text x={36} y={44} fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.ink2}>退化极限 → BCS 输出</text>
            {/* 库珀对轨道 */}
            <g transform="translate(190, 196)">
              <ellipse cx={0} cy={0} rx={112} ry={54} fill="none" stroke={C.violet} strokeWidth={3} strokeDasharray="7 8" opacity={0.55} />
              {[0, 1].map(k => {
                const a = pairPhase + k * Math.PI;
                return (
                  <g key={k}>
                    <circle cx={Math.cos(a) * 112} cy={Math.sin(a) * 54} r={24} fill={C.paperHi} stroke={C.violet} strokeWidth={4.5} />
                    <line x1={Math.cos(a) * 112 - 8} y1={Math.sin(a) * 54} x2={Math.cos(a) * 112 + 8} y2={Math.sin(a) * 54} stroke={C.violet} strokeWidth={4} strokeLinecap="round" />
                  </g>
                );
              })}
              <circle cx={0} cy={0} r={14 + 3 * Math.sin(h / 18)} fill={C.gold} opacity={0.18} />
              <circle cx={0} cy={0} r={7} fill={C.gold} />
            </g>
            {/* 声子弹簧 */}
            <path
              d={Array.from({length: 26}, (_, i) => `${i === 0 ? 'M' : 'L'} ${342 + i * 9} ${196 + 12 * Math.sin(i * 1.8 + h / 12)}`).join(' ')}
              fill="none"
              stroke={C.gold}
              strokeWidth={3.5}
              strokeLinecap="round"
              opacity={0.8}
            />
            <text x={470} y={250} textAnchor="middle" fontFamily={FONT_ZH} fontSize={19} fill={C.mute}>声子 · 局域模</text>
            {/* 输出公式 */}
            <g opacity={easeOutCubic(progress(h, 1050, 1150))}>
              <rect x={36} y={298} width={580} height={84} rx={18} fill={C.violetSoft} stroke={`${C.violet}44`} strokeWidth={2} />
              <text x={326} y={332} textAnchor="middle" fontFamily={FONT_MATH} fontSize={27} fill={C.ink}>k<tspan baselineShift="sub" fontSize="18">B</tspan>T<tspan baselineShift="sub" fontSize="18">c</tspan> = 1.13 ħω<tspan baselineShift="sub" fontSize="18">D</tspan> e<tspan baselineShift="super" fontSize="18">−1/λ</tspan></text>
              <text x={326} y={366} textAnchor="middle" fontFamily={FONT_MATH} fontSize={25} fill={C.ink2}>2Δ<tspan baselineShift="sub" fontSize="17">0</tspan> / (k<tspan baselineShift="sub" fontSize="17">B</tspan>T<tspan baselineShift="sub" fontSize="17">c</tspan>) = 3.53</text>
            </g>
            <text x={326} y={430} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fontWeight={700} fill={C.ink2}>五条件全开 → 才退回 BCS 极限</text>
            <text x={326} y={470} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.violet}>提升 = 构造</text>
            <text x={326} y={502} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.orange}>退化 = 条件命题</text>
            <text x={326} y={544} textAnchor="middle" fontFamily={FONT_ZH} fontSize={19} fill={C.mute}>不是从一般核已证推出 BCS</text>
          </svg>
        </SoftCard>
      </div>
      <Footnote>五条件退化（旧框架 BCS 极限，14.A/14.B）：均匀平均亏角、均匀正定差异方差、局域模=Debye 模、强相位刚度、常数态密度／弱耦合 · 条件退化是条件命题，不是已证推导；提升为构造</Footnote>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 3/3 · 从一条节点弦，到超导锁定
// ===========================================================================
const MILESTONES = [
  {t: '节点弦', s: 'F 频率谱与涨落谱', c: C.orange, icon: 'node'},
  {t: '谱与不对易', s: 'θ 非平凡', c: C.orange, icon: 'bars'},
  {t: '差异五步', s: 'X→N→平均→危机→相变', c: C.gold, icon: 'chain'},
  {t: '发生学', s: '原初子→时空→前重子', c: C.blue, icon: 'origin'},
  {t: '固有时流速', s: '涨落→平均化', c: C.teal, icon: 'clock'},
  {t: '超导锁定', s: '配对→质数化→Zeta', c: C.violet, icon: 'pair'},
];

const MsIcon = ({type, f, col}) => {
  const t = f / 60;
  if (type === 'node') {
    return (
      <g>
        <circle cx={-24} cy={8} r={10} fill={col} />
        <circle cx={24} cy={-8} r={10} fill={col} />
        <line x1={-14} y1={4} x2={14} y2={-4} stroke={col} strokeWidth={4} strokeLinecap="round" />
      </g>
    );
  }
  if (type === 'bars') {
    return (
      <g>
        {[0, 1, 2, 3].map(i => <rect key={i} x={-30 + i * 16} y={-30 + i * 9 + 8 * Math.sin(t * 2 + i)} width={10} height={44 - i * 8} rx={4} fill={col} opacity={0.85} />)}
      </g>
    );
  }
  if (type === 'chain') {
    return (
      <g>
        {[0, 1, 2, 3, 4].map(i => <circle key={i} cx={-28 + i * 14} cy={Math.sin(i * 1.2 + t * 2) * 8} r={5} fill={col} />)}
      </g>
    );
  }
  if (type === 'origin') {
    return (
      <g>
        {[0, 1, 2].map(k => {
          const rr = ((t * 22 + k * 14) % 42);
          return <circle key={k} cx={0} cy={0} r={6 + rr} fill="none" stroke={col} strokeWidth={2.5} opacity={0.7 - rr / 70} />;
        })}
        <circle cx={0} cy={0} r={8} fill={col} />
      </g>
    );
  }
  if (type === 'clock') {
    return (
      <g>
        <circle r={24} fill="none" stroke={col} strokeWidth={4} />
        <line x1={0} y1={0} x2={Math.cos(t * 2.2) * 15} y2={Math.sin(t * 2.2) * 15} stroke={col} strokeWidth={4} strokeLinecap="round" />
      </g>
    );
  }
  return (
    <g>
      <circle cx={-17} cy={0} r={13} fill="none" stroke={col} strokeWidth={4} />
      <circle cx={17} cy={0} r={13} fill="none" stroke={col} strokeWidth={4} />
      <circle cx={-17} cy={0} r={5} fill={col} />
      <circle cx={17} cy={0} r={5} fill={col} />
    </g>
  );
};

const K3 = ({f}) => {
  const h = f - 4560;
  const xs = [166, 484, 802, 1120, 1438, 1756];
  const y = 418;
  const pulseT = ((h / 170) % 1 + 1) % 1;
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="16 · 记忆核与 BCS · 03 / 03" title="从一条节点弦，到**超导锁定**。" color={C.teal} />
      <div style={{position: 'absolute', inset: 0}}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
  <line x1={120} y1={y} x2={1800} y2={y} stroke="rgba(19,22,28,0.16)" strokeWidth={5} strokeDasharray="9 14" strokeDashoffset={(-h * 0.5) % 23} />
  <line x1={120} y1={y} x2={120 + 1680 * easeOutCubic(progress(h, 20, 700))} y2={y} stroke={C.teal} strokeWidth={4} opacity={0.55} />
  {MILESTONES.map((m, i) => {
            const pop = easeOutBack(progress(h, 30 + i * 105, 70 + i * 105));
            const active = h > 30 + i * 105;
            const pulse = 0.5 + 0.5 * Math.sin(h / 15 + i);
            return (
              <g key={m.t}>
                <g transform={`translate(${xs[i]} ${y}) scale(${(0.68 + 0.32 * pop).toFixed(3)})`} opacity={Math.min(1, pop * 1.5)}>
                  <circle r={64 + (active ? 4 * pulse : 0)} fill={C.paperHi} stroke={m.c} strokeWidth={5} />
                  <circle r={52} fill={m.c} opacity={0.09 + 0.05 * pulse} />
                  <MsIcon type={m.icon} f={h} col={m.c} />
                </g>
                <text x={xs[i]} y={y + 112} textAnchor="middle" fontFamily={FONT_ZH} fontSize={29} fontWeight={800} fill={m.c} opacity={Math.min(1, pop * 1.5)}>{m.t}</text>
                <text x={xs[i]} y={y + 148} textAnchor="middle" fontFamily={FONT_ZH} fontSize={19} fill={C.ink2} opacity={Math.min(1, pop * 1.5)}>{m.s}</text>
              </g>
            );
          })}
  <g>
            <circle cx={120 + 1680 * pulseT} cy={y} r={17} fill={C.teal} opacity={0.15} />
            <circle cx={120 + 1680 * pulseT} cy={y} r={7} fill={C.teal} opacity={0.85} />
          </g>
        </svg>
      </div>
      <div style={{position: 'absolute', left: 104, top: 678, width: 1712, textAlign: 'center'}}>
        <KineticText text="超导不是一个孤立的结论。" f={h} start={430} size={46} weight={800} color={C.ink} align="center" stagger={1.8} style={{justifyContent: 'center'}} />
        <div style={{height: 16}} />
        <KineticText text="它是**差异、谱与算术**在同一个锁定点相遇。" f={h} start={520} size={50} weight={800} color={C.ink} accent={C.violet} accentBg={C.violetSoft} align="center" stagger={1.8} style={{justifyContent: 'center'}} />
      </div>
      <div style={{position: 'absolute', left: 104, top: 890, width: 1712, display: 'flex', justifyContent: 'center', gap: 18}}>
        <Tag f={h} start={760} color={C.orange} size={22} rotate={-1.2}>构造</Tag>
        <Tag f={h} start={810} color={C.violet} size={22} rotate={1}>条件命题</Tag>
        <Tag f={h} start={860} color={C.blue} size={22} rotate={-0.6}>缺口留在明处</Tag>
      </div>
      <Footnote>超导章收束：27 环 → 两阶段 → 三层锚 → 涨落与平均化 → 耦合与质数化 → Zeta 与零点 → 记忆核／BCS 极限 · 提升属构造、退化属条件命题，全部缺口编号与状态不关闭</Footnote>
    </AbsoluteFill>
  );
};

export const SuperconductivityKernelScene = ({frame}) => {
  const f = Math.max(0, Math.min(TOTAL - 1, frame));
  return (
    <AbsoluteFill>
      <Stage f={f} a={0} b={2400}><K1 f={f} /></Stage>
      <Stage f={f} a={2400} b={4560}><K2 f={f} /></Stage>
      <Stage f={f} a={4560} b={6120}><K3 f={f} /></Stage>
    </AbsoluteFill>
  );
};