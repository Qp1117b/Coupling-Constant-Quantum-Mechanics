import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_DISPLAY} from '../theme';
import {progress, easeOutCubic, easeOutBack, easeInOutCubic, lerp, beat, smooth} from '../anim';
import {Footnote, Kicker, M, Panel} from '../components';
import {KineticText, Tag} from '../vibe';

const TOTAL = 3240;

const Act = ({f, a, b, children}) => {
  if (f < a || f >= b) return <AbsoluteFill style={{opacity: 0}}>{children}</AbsoluteFill>;
  const pin = a === 0 ? 1 : 0.5 + 0.5 * easeOutCubic(progress(f, a, a + 14));
  const pout = 1 - easeOutCubic(progress(f, b - 14, b));
  return <AbsoluteFill style={{opacity: Math.min(pin, pout)}}>{children}</AbsoluteFill>;
};

const Head = ({kicker, title, color = C.blue, f, start = -16}) => (
  <>
    <div style={{position: 'absolute', left: 104, top: 124}}>
      <Kicker color={color}>{kicker}</Kicker>
    </div>
    <div style={{position: 'absolute', left: 104, top: 170, width: 1712}}>
      <KineticText text={title} f={f} start={start} size={64} weight={800} accent={color} accentBg={color === C.blue ? C.blueSoft : C.orangeSoft} stagger={2.1} />
    </div>
  </>
);

// 1. 质量与引力同源
const PartMass = ({f}) => {
  const lock = smooth(f, 420, 620);
  return (
    <AbsoluteFill>
      <Head f={f} kicker="09 · 物质与质量 · 质量从哪里来" title="质量与引力，是同一节律的**两面**。" color={C.blue} />
      <div style={{position: 'absolute', left: 104, top: 300, width: 760, height: 570}}>
        <Panel style={{left: 0, top: 0, width: 760, height: 570}}>
          <svg width={760} height={570} viewBox="0 0 760 570">
            <text x={34} y={46} fontFamily={FONT_ZH} fontSize={26} fill={C.ink2}>左面 · 惯性：再生产的节律</text>
            {[0, 1, 2, 3].map(i => {
              const t = ((f + i * 24) % 96) / 96;
              return <circle key={i} cx={232} cy={286} r={58 + t * 128} fill="none" stroke={C.blue} strokeWidth={3} opacity={(1 - t) * 0.45} />;
            })}
            <circle cx={232} cy={286} r={54 + 4 * Math.sin(f / 10)} fill={C.blue} />
            <circle cx={232} cy={286} r={20} fill={C.paperHi} />
            <text x={232} y={386} textAnchor="middle" fontFamily={FONT_MATH} fontSize={32} fill={C.blue}>频率 F</text>
            <text x={470} y={224} fontFamily={FONT_MATH} fontSize={50} fill={C.ink}>E = h F</text>
            <text x={470} y={288} fontFamily={FONT_MATH} fontSize={36} fill={C.ink2}>m ∝ F₀</text>
            <text x={470} y={352} fontFamily={FONT_MATH} fontSize={32} fill={C.ink2}>m_p c² = η ħ γ₁ F₀</text>
            <text x={470} y={398} fontFamily={FONT_ZH} fontSize={22} fill={C.mute}>同源锁定 · 构造</text>
            <path d={`M 620 260 C 650 260, ${650 + 40 * lock}, 286, 700 300`} fill="none" stroke={C.orange} strokeWidth={4} opacity={lock} strokeDasharray="8 8" />
            <text x={644} y={246} fontFamily={FONT_ZH} fontSize={22} fill={C.orange} opacity={lock}>同一 F₀</text>
          </svg>
        </Panel>
      </div>

      <div style={{position: 'absolute', left: 900, top: 300, width: 916, height: 570}}>
        <Panel style={{left: 0, top: 0, width: 916, height: 570, overflow: 'hidden'}}>
          <svg width={916} height={570} viewBox="0 0 916 570">
            <text x={34} y={46} fontFamily={FONT_ZH} fontSize={26} fill={C.ink2}>右面 · 引力：时空的弯曲响应</text>
            {/* curved grid */}
            <g transform="translate(460, 308)">
              {Array.from({length: 9}).map((_, i) => {
                const x = -360 + i * 90;
                const dip = 86 * Math.exp(-((x * x) / (2 * 150 * 150)));
                return <path key={`v${i}`} d={`M ${x} -180 C ${x} -80, ${x} ${-40 + dip}, ${x} ${150 + dip}`} fill="none" stroke="rgba(36,80,240,0.28)" strokeWidth={2.5} />;
              })}
              {Array.from({length: 6}).map((_, i) => {
                const y = -180 + i * 66;
                return <path key={`h${i}`} d={`M -360 ${y + 30} Q 0 ${y + 86}, 360 ${y + 30}`} fill="none" stroke="rgba(36,80,240,0.22)" strokeWidth={2.5} />;
              })}
              {[0, 1, 2].map(k => {
                const t = ((f / 96 + k * 0.33) % 1 + 1) % 1;
                return <circle key={k} cx={lerp(-260, 260, t)} cy={44 + 78 * Math.exp(-(Math.pow(lerp(-260, 260, t), 2) / (2 * 150 * 150)))} r={11} fill={C.orange} opacity={0.85} />;
              })}
              <circle cx={0} cy={38 + 86 + 6 * Math.sin(f / 14)} r={26} fill={C.orange} stroke={C.paperHi} strokeWidth={5} />
              <text x={0} y={188} textAnchor="middle" fontFamily={FONT_ZH} fontSize={23} fontWeight={800} fill={C.orange}>质量 = 弯曲源</text>
            </g>
            <text x={884} y={514} textAnchor="end" fontFamily={FONT_ZH} fontSize={22} fill={C.mute}>G 锁定 = 耦合涨落平均 · 构造</text>
          </svg>
        </Panel>
      </div>

      <div style={{position: 'absolute', left: 104, top: 892, width: 1712, display: 'flex', alignItems: 'center', gap: 20}}>
        <Tag f={f} start={560} color={C.blue} size={25} rotate={-1.2}>惯性质量 ← F₀ 的节律</Tag>
        <Tag f={f} start={640} color={C.orange} size={25} rotate={1}>引力耦合 ← 同一 F₀ 的锁定</Tag>
        <span style={{fontFamily: FONT_ZH, fontSize: 28, color: C.mute, opacity: easeOutCubic(progress(f, 700, 780))}}>同一组锁定点 · 两个读面</span>
      </div>
      <Footnote>惯性与引力同源于前重子相变的同一锁定点（构造，未闭合）· 公式与 η 未定 · 质量与 G 的同源条件待证</Footnote>
    </AbsoluteFill>
  );
};

// 2. 三次重组：规范群
const PartGauge = ({f}) => {
  const h = f - 900;
  const rings = [
    {name: 'U(1)', col: C.orange, at: 100, r: 150},
    {name: 'SU(2)', col: C.blue, at: 280, r: 204},
    {name: 'SU(3)', col: C.teal, at: 460, r: 258},
  ];
  const core = smooth(h, 60, 300);
  return (
    <AbsoluteFill>
      <Head f={h} kicker="09 · 物质与质量 · 三次重组" title="三次重组，把规范群交给**重子**。" color={C.teal} />
      <svg width={1712} height={640} viewBox="0 0 1712 640" style={{position: 'absolute', left: 104, top: 300}}>
        {/* central baryon triple */}
        <g transform="translate(500, 330)">
          {[0, 1, 2].map(i => {
            const a = -Math.PI / 2 + i * (Math.PI * 2) / 3 + h / 320;
            const x = Math.cos(a) * 74;
            const y = Math.sin(a) * 74;
            const col = [C.orange, C.blue, C.teal][i];
            return (
              <g key={i} opacity={core}>
                <line x1={0} y1={0} x2={x} y2={y} stroke={C.ink2} strokeWidth={5} opacity={0.5} />
                <circle cx={x} cy={y} r={30 + 3 * Math.sin(h / 10 + i)} fill={C.paperHi} stroke={col} strokeWidth={5} />
                <circle cx={x} cy={y} r={14} fill={col} />
              </g>
            );
          })}
          <circle cx={0} cy={0} r={18 + 3 * Math.sin(h / 8)} fill={C.ink} opacity={0.8} />
          <text x={-368} y={-8} textAnchor="middle" fontFamily={FONT_ZH} fontSize={26} fontWeight={800} fill={C.ink} opacity={core}>前重子 → 重子</text>
          <text x={-368} y={28} textAnchor="middle" fontFamily={FONT_ZH} fontSize={19} fill={C.mute} opacity={core}>质子 / 中子三重态</text>
        </g>

        {/* three gauge rings */}
        {rings.map((r, i) => {
          const pin = easeOutBack(progress(h, r.at, r.at + 120));
          const on = h > r.at;
          return (
            <g key={r.name} opacity={pin} transform={`translate(500, 330)`}>
              <circle cx={0} cy={0} r={r.r} fill="none" stroke={r.col} strokeWidth={on ? 7 : 4} opacity={0.72} strokeDasharray={i === 0 ? 'none' : '14 10'} strokeDashoffset={(-h * (1.3 + i * 0.4)) % 48} />
              {[0, 1, 2].map(k => {
                const a = h / (40 + i * 12) + (k * Math.PI * 2) / 3 + i * 0.7;
                const x = r.r * Math.cos(a);
                const y = r.r * Math.sin(a);
                return <circle key={k} cx={x} cy={y} r={12} fill={r.col} opacity={0.92} />;
              })}
              <g transform={`translate(${[-116, 26, 168][i]}, ${-(r.r + 28)})`}>
                <rect x={-56} y={-24} width={112} height={48} rx={13} fill={C.paperHi} stroke={r.col} strokeWidth={3} />
                <text x={0} y={8} textAnchor="middle" fontFamily={FONT_MATH} fontSize={28} fontWeight={700} fill={r.col}>{r.name}</text>
              </g>
            </g>
          );
        })}

        {/* right explanation visual: three lock gates */}
        <g transform="translate(1030, 30)">
          {rings.map((r, i) => {
            const pin = easeOutCubic(progress(h, 150 + i * 150, 250 + i * 150));
            const y = 90 + i * 168;
            return (
              <g key={r.name} opacity={pin}>
                <rect x={0} y={y - 53} width={600} height={126} rx={22} fill={C.paperHi} stroke={r.col} strokeWidth={3} />
                <circle cx={62} cy={y + 6} r={28} fill={r.col} opacity={0.92} />
                <text x={62} y={y + 16} textAnchor="middle" fontFamily={FONT_MATH} fontSize={27} fontWeight={700} fill={C.white}>{i + 1}</text>
                <text x={112} y={y - 2} fontFamily={FONT_ZH} fontSize={31} fontWeight={800} fill={C.ink}>第 {i + 1} 次重组 · {r.name}</text>
                <text x={112} y={y + 38} fontFamily={FONT_ZH} fontSize={24} fill={C.ink2}>
                  {i === 0 ? '先锁超荷扇区' : i === 1 ? '再锁弱同位旋扇区' : '最后锁强色扇区'}
                </text>
                <path d={`M ${600 - 100} ${y + 12} l 34 0 m -12 -12 l 12 12 l -12 12`} fill="none" stroke={r.col} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={0.75} />
              </g>
            );
          })}
        </g>
      </svg>

      <div style={{position: 'absolute', left: 104, top: 896, width: 1712, display: 'flex', alignItems: 'center', gap: 18}}>
        <Tag f={h} start={480} color={C.teal} size={25} rotate={-1.2}>规范扇区 = 重组实现的输出</Tag>
        <span style={{fontFamily: FONT_ZH, fontSize: 29, color: C.ink2, opacity: easeOutCubic(progress(h, 520, 590))}}>第三次重组把规范群交到重子手里 —— 全部是发生学框架内的构造读法</span>
      </div>
      <Footnote>前重子 → 重子的三重态、U(1)→SU(2)→SU(3) 的三次重组为构造/框架示意 · 群实现与规范动力学未闭合 · 不是“已推导出标准模型”</Footnote>
    </AbsoluteFill>
  );
};

// 3. 三条边界
const PartBounds = ({f}) => {
  const h = f - 1900;
  const cards = [
    {t: '前重子激发谱', d: '真空结构 · 物种分配', c: C.orange, at: 40},
    {t: '暴涨定量', d: '三次暴涨的机制与数值', c: C.violet, at: 180},
    {t: 'G_N 构造后验', d: '待独立复现', c: C.blue, at: 320},
  ];
  return (
    <AbsoluteFill>
      <Head f={h} kicker="09 · 物质与质量 · 边界" title="把缺口留在**明处**。" color={C.orange} />
      <div style={{position: 'absolute', left: 104, top: 320, width: 1712, display: 'flex', gap: 32}}>
        {cards.map((c, i) => {
          const pin = easeOutBack(progress(h, c.at, c.at + 110));
          const wob = 1 + 0.05 * Math.sin(h / 24 + i);
          return (
            <div key={c.t} style={{width: 549, height: 440, borderRadius: 28, background: 'rgba(255,252,244,0.82)', border: `3px dashed ${c.c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, opacity: pin, transform: `translateY(${(1 - pin) * 30}px)`}}>
              <svg width={170} height={170} viewBox="0 0 170 170">
                <circle cx={85} cy={85} r={60 + 4 * Math.sin(h / 14 + i)} fill={c.c + '14'} stroke={c.c} strokeWidth={6} strokeDasharray="14 11" strokeDashoffset={(-h * 0.9) % 50} />
                <rect x={65} y={86} width={40} height={36} rx={8} fill="none" stroke={c.c} strokeWidth={6} />
                <path d={`M 73 86 v -16 a 12 12 0 0 1 24 0 v 12`} fill="none" stroke={c.c} strokeWidth={6} strokeLinecap="round" />
                <circle cx={85} cy={104} r={5} fill={c.c} />
              </svg>
              <div style={{fontFamily: FONT_ZH, fontSize: 37, fontWeight: 800, color: C.ink, textAlign: 'center'}}>{c.t}</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 26, color: C.ink2, textAlign: 'center'}}>{c.d}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 104, top: 834, width: 1712, textAlign: 'center', fontFamily: FONT_ZH, fontSize: 32, fontWeight: 800, color: C.ink2, opacity: easeOutCubic(progress(h, 430, 520))}}>
        开放不是瑕疵，是路线图上的路标。
      </div>
      <Footnote>缺口状态不变 · G_N 只作构造后验数字校验，待独立复现 · 前重子激发谱与暴涨机制未闭合</Footnote>
    </AbsoluteFill>
  );
};

// 4. 收束
const PartEnd = ({f}) => {
  const h = f - 2520;
  const pin = easeOutCubic(progress(h, 20, 120));
  return (
    <AbsoluteFill>
      <Head f={h} kicker="09 · 物质与质量 · 收束" title="质量是惯性，引力是时空的**弯曲回应**。" color={C.blue} />
      <div style={{position: 'absolute', left: 104, top: 360, width: 1712, display: 'flex', justifyContent: 'center', gap: 36, alignItems: 'center', opacity: pin}}>
        {[
          {t: '质量 · 惯性', s: 'F₀ 的再生产节律', c: C.blue},
          {t: '引力 · 曲率', s: '同一 F₀ 的时空响应', c: C.orange},
          {t: '同源 · 锁定', s: '同一相变锁定点', c: C.teal},
        ].map((x, i) => (
          <React.Fragment key={x.t}>
            <div style={{width: 450, height: 250, borderRadius: 28, background: C.paperHi, border: `3px solid ${x.c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, transform: `translateY(${Math.sin(h / 20 + i) * 6}px)`}}>
              <div style={{fontFamily: FONT_ZH, fontSize: 44, fontWeight: 800, color: x.c}}>{x.t}</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 28, color: C.ink2}}>{x.s}</div>
            </div>
            {i < 2 ? <div style={{fontFamily: FONT_MATH, fontSize: 56, color: C.mute}}>↔</div> : null}
          </React.Fragment>
        ))}
      </div>
      <div style={{position: 'absolute', left: 104, top: 700, width: 1712, textAlign: 'center', fontFamily: FONT_ZH, fontSize: 36, fontWeight: 700, color: C.ink2, opacity: easeOutCubic(progress(h, 180, 280))}}>
        同一节律的两次读法，而不是两套互不相干的物理。
      </div>
      <Footnote>同源锁定为构造读法（未闭合）· 惯性质量、G 与三次暴涨的定量关系仍待推</Footnote>
    </AbsoluteFill>
  );
};

export const MatterScene = ({frame}) => {
  const f = frame;
  return (
    <AbsoluteFill>
      <Act f={f} a={0} b={900}><PartMass f={f} /></Act>
      {f >= 900 && f < 1900 ? <Act f={f} a={900} b={1900}><PartGauge f={f} /></Act> : null}
      {f >= 1900 && f < 2520 ? <Act f={f} a={1900} b={2520}><PartBounds f={f} /></Act> : null}
      {f >= 2520 ? <Act f={f} a={2520} b={TOTAL + 30}><PartEnd f={f} /></Act> : null}
    </AbsoluteFill>
  );
};