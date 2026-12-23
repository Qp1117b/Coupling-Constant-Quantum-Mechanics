import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_MONO} from '../theme';
import {progress, easeOutCubic, easeOutBack, smooth, lerp} from '../anim';
import {Footnote} from '../components';
import {Tag} from '../vibe';
import {SCHead, SoftCard} from './scCommon';

const TOTAL = 1800;

const STATIONS = [
  {t: '重子', s: '第 17 阶 · 有限本体', tag: '已写', c: C.teal},
  {t: '元素', s: '第 19 阶 · 构造', tag: '构造', c: C.orange},
  {t: '分子 · 凝聚态', s: '后续 · 位置登记', tag: '位置登记', c: C.blue},
  {t: '超导', s: '下一站 · 完整展开', tag: '下一站', c: C.violet},
];

const SC_CHAPTERS = [
  {no: '11', t: '27 环与两阶段', s: '72 s', c: C.teal},
  {no: '12', t: '固有时流速', s: '108 s', c: C.teal},
  {no: '13', t: '耦合常数涨落', s: '60 s', c: C.blue},
  {no: '14', t: '配对与质数化', s: '120 s', c: C.violet},
  {no: '15', t: 'Zeta 与黎曼', s: '120 s', c: C.blue},
  {no: '16', t: '记忆核与 BCS', s: '96 s', c: C.teal},
];

const StationIcon = ({type, c, f}) => {
  const t = f / 60;
  if (type === 0) {
    return (
      <g>
        {[0, 1, 2].map(k => {
          const a = (k / 3) * Math.PI * 2 + t * 0.4;
          return <circle key={k} cx={Math.cos(a) * 20} cy={Math.sin(a) * 20} r={12} fill={c} opacity={0.9} />;
        })}
        <circle cx={0} cy={0} r={7} fill={C.gold} />
      </g>
    );
  }
  if (type === 1) {
    return (
      <g>
        <ellipse cx={0} cy={0} rx={40} ry={17} fill="none" stroke={c} strokeWidth={3.5} />
        <ellipse cx={0} cy={0} rx={40} ry={17} fill="none" stroke={c} strokeWidth={3.5} transform="rotate(60)" />
        <circle cx={0} cy={0} r={14} fill={c} />
        <circle cx={Math.cos(t * 2) * 40} cy={Math.sin(t * 2) * 17} r={7} fill={C.gold} />
      </g>
    );
  }
  if (type === 2) {
    return (
      <g>
        {Array.from({length: 3}, (_, r) =>
          Array.from({length: 3}, (__, q) => {
            const x = (q - 1) * 26;
            const y = (r - 1) * 24;
            const d = Math.hypot(x, y);
            const wob = 4 * Math.sin(t * 2 + r + q);
            return (
              <g key={`${r}-${q}`}>
                {q < 2 ? <line x1={x} y1={y} x2={x + 26} y2={y} stroke={c} strokeWidth={2.5} opacity={0.45} /> : null}
                {r < 2 ? <line x1={x} y1={y} x2={x} y2={y + 24} stroke={c} strokeWidth={2.5} opacity={0.45} /> : null}
                <circle cx={x + wob * 0.3} cy={y} r={9 - d * 0.08} fill={c} opacity={0.78} />
              </g>
            );
          })
        )}
      </g>
    );
  }
  return (
    <g>
      <circle cx={-20} cy={0} r={17} fill="none" stroke={c} strokeWidth={4.5} />
      <circle cx={20} cy={0} r={17} fill="none" stroke={c} strokeWidth={4.5} />
      <circle cx={-20} cy={0} r={8} fill={c} />
      <circle cx={20} cy={0} r={8} fill={c} />
      <path d={`M -20 -24 q 20 -12 40 0`} fill="none" stroke={C.gold} strokeWidth={3.5} strokeDasharray="4 5" strokeDashoffset={(-f * 0.6) % 18} />
    </g>
  );
};

export const MatterLaterScene = ({frame}) => {
  const f = Math.max(0, Math.min(TOTAL - 1, frame));
  const h = f;
  const y = 408;
  const xs = [238, 690, 1142, 1594];
  const active = Math.min(3, Math.floor(h / 190));
  const lineP = easeOutCubic(progress(h, 20, 520));
  const pulseT = ((h / 150) % 1 + 1) % 1;
  return (
    <AbsoluteFill>
      <SCHead f={h} kicker="10 · 之后 · 从重子到超导" title="不是跳级，是**一站一站**接上。" color={C.violet} badge="位置登记" />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        {/* 轨道 */}
        <line x1={140} y1={y} x2={1780} y2={y} stroke="rgba(19,22,28,0.15)" strokeWidth={6} strokeDasharray="7 14" />
        <line x1={140} y1={y} x2={140 + 1640 * lineP} y2={y} stroke={C.violet} strokeWidth={6} strokeLinecap="round" opacity={0.62} />
        {/* 行进光点 */}
        <circle cx={140 + 1640 * pulseT} cy={y} r={16} fill={C.violet} opacity={0.14} />
        <circle cx={140 + 1640 * pulseT} cy={y} r={7} fill={C.violet} opacity={0.85} />
        {STATIONS.map((st, i) => {
          const pop = easeOutBack(progress(h, -12 + i * 85, 38 + i * 85));
          const on = active === i;
          const pulse = 0.5 + 0.5 * Math.sin(h / 13 + i);
          return (
            <g key={st.t} opacity={Math.min(1, pop * 1.5)}>
              <g transform={`translate(${xs[i]} ${y}) scale(${(0.7 + 0.3 * pop).toFixed(3)})`}>
                {on ? <circle r={74 + 6 * pulse} fill={st.c} opacity={0.11} /> : null}
                <circle r={54} fill={C.paperHi} stroke={st.c} strokeWidth={5} />
                <circle r={44} fill={st.c} opacity={0.08} />
                <StationIcon type={i} c={st.c} f={h} />
              </g>
              <text x={xs[i]} y={y + 100} textAnchor="middle" fontFamily={FONT_ZH} fontSize={34} fontWeight={800} fill={C.ink}>{st.t}</text>
              <text x={xs[i]} y={y + 138} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.ink2}>{st.s}</text>
              <rect x={xs[i] - 58} y={y + 160} width={116} height={38} rx={12} fill={st.c} opacity={on ? 0.16 : 0.07} stroke={st.c} strokeWidth={2} />
              <text x={xs[i]} y={y + 186} textAnchor="middle" fontFamily={FONT_ZH} fontSize={20} fontWeight={700} fill={st.c}>{st.tag}</text>
            </g>
          );
        })}
      </svg>

      {/* 下一站预告 */}
      <div style={{position: 'absolute', left: 104, top: 634, width: 1712, height: 252}}>
        <SoftCard style={{left: 0, top: 0, width: 1712, height: 252, padding: '20px 24px', boxSizing: 'border-box'}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 12}}>
            <span style={{fontFamily: FONT_ZH, fontSize: 25, fontWeight: 800, color: C.violet}}>接下来 9 分 42 秒</span>
            <span style={{fontFamily: FONT_ZH, fontSize: 21, color: C.ink2}}>超导专章 · 6 章 · 从差异、谱与算术一路走到记忆核</span>
          </div>
          <div style={{display: 'flex', gap: 14}}>
            {SC_CHAPTERS.map((ch, i) => {
              const e = easeOutCubic(progress(h, -30 + i * 25, 40 + i * 25));
              return (
                <div key={ch.no} style={{width: 267, height: 150, borderRadius: 16, background: C.paperHi, border: `2px solid ${ch.c}55`, borderTop: `6px solid ${ch.c}`, padding: '12px 16px', boxSizing: 'border-box', opacity: e, transform: `translateY(${(1 - e) * 18}px)`}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                    <span style={{fontFamily: FONT_MONO, fontSize: 21, fontWeight: 700, color: ch.c}}>SC {ch.no}</span>
                    <span style={{fontFamily: FONT_ZH, fontSize: 18, color: C.mute}}>{ch.s}</span>
                  </div>
                  <div style={{marginTop: 10, fontFamily: FONT_ZH, fontSize: 26, fontWeight: 800, color: C.ink}}>{ch.t}</div>
                </div>
              );
            })}
          </div>
        </SoftCard>
      </div>

      <div style={{position: 'absolute', left: 104, top: 898, width: 1712, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18}}>
        <Tag f={h} start={760} color={C.orange} size={21} rotate={-1.2}>元素之后：中介未给</Tag>
        <Tag f={h} start={830} color={C.violet} size={21} rotate={1}>下一站：超导</Tag>
        <span style={{fontFamily: FONT_ZH, fontSize: 24, color: C.ink2, opacity: easeOutCubic(progress(h, 900, 970))}}>先配对，再同步；相变有锚，记忆有谱。</span>
      </div>
      <Footnote size={22}>第 19 阶：重子→元素为构造，元素之后中介未给 · 分子/凝聚态只作登记 · 超导章：27 环 → 两阶段 → 三层锚 → 涨落平均化 → 耦合与质数化 → Zeta 与记忆核</Footnote>
    </AbsoluteFill>
  );
};