import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_DISPLAY, FONT_MATH, FONT_MONO} from '../theme';
import {progress, easeOutCubic, easeOutBack, smooth, lerp, drift} from '../anim';
import {Footnote, Kicker, M} from '../components';
import {KineticText, Tag} from '../vibe';

const STEPS = [
  {k: 'X', name: '差异化', color: C.orange, desc: '频率不同，读数不同'},
  {k: 'N', name: '扩大化', color: C.blue, desc: '剩余积累，节点增殖'},
  {k: 'A', name: '平均化', color: C.teal, desc: '差异进入平均与配对'},
  {k: 'S', name: '危机化', color: C.gold, desc: '增长撞上全局下界'},
  {k: 'F', name: '相变', color: C.violet, desc: '锁定新序参量'},
];

const StepIcon = ({i, h, color}) => {
  // 每个五步节点里的小动画，全部由 h 驱动
  if (i === 0) {
    return (
      <g>
        {[0, 1, 2].map(k => {
          const ph = h / 16 + k * 2.1;
          const y = 0 + Math.sin(ph) * 17;
          return <circle key={k} cx={-30 + k * 30} cy={y} r={9 + k * 1.4} fill={color} opacity={0.9 - k * 0.15} />;
        })}
        <line x1={-48} y1={34} x2={48} y2={34} stroke={color} strokeWidth={4} strokeLinecap="round" opacity={0.45} />
      </g>
    );
  }
  if (i === 1) {
    const p = 0.5 + 0.5 * Math.sin(h / 18);
    return (
      <g>
        <circle cx={-26} cy={0} r={15} fill="none" stroke={color} strokeWidth={5} />
        {[0, 1, 2].map(k => {
          const a = -0.7 + k * 0.7;
          return (
            <g key={k}>
              <line x1={-8} y1={0} x2={-8 + 48 * Math.cos(a)} y2={48 * Math.sin(a)} stroke={color} strokeWidth={4} opacity={0.8} />
              <circle cx={-8 + 48 * Math.cos(a)} cy={48 * Math.sin(a)} r={9 + p * 2} fill={color} />
            </g>
          );
        })}
      </g>
    );
  }
  if (i === 2) {
    const p = smooth(h, 0, 36) * 0.6 + 0.2;
    return (
      <g>
        {[-42, -14, 14, 42].map((x, k) => {
          const hh = 26 + [16, 4, 22, -8][k] * (1 - p * 0.5);
          return <rect key={k} x={x - 8} y={26 - hh} width={16} height={hh} rx={5} fill={color} opacity={0.66 + k * 0.08} />;
        })}
        <line x1={-52} y1={6} x2={52} y2={6} stroke={C.ink} strokeWidth={4} strokeDasharray="8 7" opacity={0.7} />
      </g>
    );
  }
  if (i === 3) {
    const p = progress(h % 150, 0, 110);
    return (
      <g>
        <path d="M -50 34 C -16 34, -4 2, 12 -12 S 42 -48, 52 -48" fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" />
        <circle cx={lerp(12, 52, p)} cy={lerp(-12, -48, p)} r={8} fill={C.ink} />
        <line x1={-52} y1={-34} x2={52} y2={-34} stroke={C.ink} strokeWidth={4} strokeDasharray="5 8" opacity={0.6} />
        <path d="M 38 -34 l 12 0 l 0 -12" fill="none" stroke={C.ink} strokeWidth={3} opacity={0.5} />
      </g>
    );
  }
  const t = (h % 150) / 150;
  return (
    <g>
      {Array.from({length: 9}).map((_, k) => {
        const a = (k / 9) * Math.PI * 2 + t * 0.3;
        const x = Math.cos(a) * 38;
        const y = Math.sin(a) * 38;
        const on = k % 2 === 0;
        return <circle key={k} cx={x} cy={y} r={9} fill={on ? color : C.paperHi} stroke={color} strokeWidth={4} />;
      })}
      <circle cx={0} cy={0} r={10 + 4 * Math.sin(h / 10)} fill={color} opacity={0.8} />
    </g>
  );
};

const Intro = ({f}) => {
  const edgeP = easeOutCubic(progress(f, 50, 260));
  const sx = 40;
  const stringLen = 700;
  const xEnd = sx + stringLen * edgeP;
  const waveAmp = 52;
  const waveY = u => waveAmp * Math.cos((Math.PI * u) / 2) * Math.sin(f / 8.6 - Math.PI * u * 1.8) * edgeP;
  const sourceY = waveY(0);
  const wavePath = Array.from({length: 73}, (_, i) => {
    const u = i / 72;
    return `${i === 0 ? 'M' : 'L'} ${(sx + (xEnd - sx) * u).toFixed(1)} ${waveY(u).toFixed(1)}`;
  }).join(' ');
  const edgeMid = sx + (xEnd - sx) / 2;
  const pulses = [0, 1, 2].map(k => (((f / 88 + k / 3) % 1) + 1) % 1);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 104, top: 124}}>
        <Kicker color={C.orange}>节点弦 · 一件东西的三种读法</Kicker>
      </div>

      <svg width={980} height={820} viewBox="0 0 980 820" style={{position: 'absolute', left: 20, top: 178}}>
        <defs>
          <linearGradient id="hookString" gradientUnits="userSpaceOnUse" x1={sx} x2={sx + stringLen} y1={0} y2={0}>
            <stop offset="0%" stopColor={C.orange} />
            <stop offset="45%" stopColor={C.teal} />
            <stop offset="100%" stopColor={C.blue} />
          </linearGradient>
        </defs>
        <g transform="translate(150,388)">
          <text x={10} y={-116} textAnchor="middle" fontFamily={FONT_ZH} fontSize={36} fontWeight={800} fill={C.ink}>振动源端点</text>
          <rect x={-32} y={112} width={144} height={50} rx={25} fill={C.paperHi} opacity={0.86} />
          <text x={40} y={147} textAnchor="middle" fontFamily={FONT_MATH} fontSize={31} fill={C.orange} fontStyle="italic">F = 1/τ</text>

          {/* 平衡位置 */}
          <line x1={sx} y1={0} x2={sx + stringLen} y2={0} stroke={C.ink} strokeWidth={3} strokeDasharray="7 11" opacity={0.24} />

          {/* 振动弦：振源在左端点，弦长可理解为固有代价 */}
          <path d={wavePath} fill="none" stroke="url(#hookString)" strokeWidth={21} strokeLinecap="round" opacity={0.14} />
          <path d={wavePath} fill="none" stroke="url(#hookString)" strokeWidth={7.5} strokeLinecap="round" />

          {/* 沿弦传播的亮点 */}
          {edgeP > 0.45
            ? pulses.map((u, i) => (
                <circle
                  key={i}
                  cx={sx + (xEnd - sx) * u}
                  cy={waveY(u)}
                  r={7}
                  fill={C.white}
                  stroke={C.blue}
                  strokeWidth={3.4}
                  opacity={Math.sin(Math.PI * u) * edgeP}
                />
              ))
            : null}

          {/* 右端固定端 */}
          {edgeP > 0.25 ? (
            <g opacity={edgeP}>
              <line x1={xEnd} y1={-34} x2={xEnd} y2={34} stroke={C.ink} strokeWidth={4.5} strokeLinecap="round" />
              {[0, 1, 2].map(i => (
                <line key={i} x1={xEnd + 4} y1={-28 + i * 20} x2={xEnd + 16} y2={-36 + i * 20} stroke={C.ink} strokeWidth={2.4} opacity={0.48} />
              ))}
            </g>
          ) : null}

          {/* 左端振动源 */}
          <g transform={`translate(0, ${sourceY.toFixed(2)})`} opacity={Math.min(1, 0.3 + 0.7 * edgeP)}>
            <rect x={-38} y={-42} width={32} height={84} rx={12} fill={C.orangeSoft} stroke={C.orange} strokeWidth={4} />
            <line x1={-22} y1={-21} x2={-22} y2={21} stroke={C.orange} strokeWidth={4} strokeLinecap="round" />
            <path d="M -30 -12 L -22 -23 L -14 -12 M -30 12 L -22 23 L -14 12" fill="none" stroke={C.orange} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
            <line x1={-6} y1={0} x2={40} y2={0} stroke={C.orange} strokeWidth={6} strokeLinecap="round" />
            <rect x={27} y={-18} width={20} height={36} rx={8} fill={C.orange} stroke={C.ink} strokeWidth={3.4} />
          </g>

          <text x={edgeMid} y={-148} textAnchor="middle" fontFamily={FONT_ZH} fontSize={36} fontWeight={800} fill={C.ink} opacity={edgeP}>因果边</text>
          <text x={edgeMid} y={-106} textAnchor="middle" fontFamily={FONT_ZH} fontSize={29} fontWeight={700} fill={C.blue} opacity={edgeP}>弦长 ↔ 固有代价</text>
        </g>
      </svg>

      <div style={{position: 'absolute', left: 1000, top: 214, width: 800}}>
        <KineticText text="一根弦。**一个频率**。一个振源。" f={f} start={30} size={54} weight={800} accent={C.orange} stagger={2} style={{marginBottom: 26}} />
        <div style={{opacity: easeOutCubic(progress(f, 280, 340)), transform: `translateY(${(1 - easeOutCubic(progress(f, 280, 340))) * 26}px)`}}>
          <div style={{fontFamily: FONT_DISPLAY, fontSize: 156, fontWeight: 800, letterSpacing: '0.03em', lineHeight: 1.05, color: C.ink, textShadow: `7px 7px 0 ${C.orange}2e`}}>节点弦</div>
          <div style={{width: 120, height: 9, background: C.orange, borderRadius: 5, marginTop: 18, marginBottom: 26}} />
          <div style={{fontFamily: FONT_ZH, fontSize: 38, fontWeight: 700, color: C.ink2, lineHeight: 1.55}}>
            从一条因果的弦，<br />推一整套发生学。
          </div>
        </div>
        <div style={{marginTop: 34, display: 'flex', gap: 14, alignItems: 'center', opacity: easeOutCubic(progress(f, 500, 560))}}>
          <Tag f={f} start={510} color={C.teal} size={24} rotate={-1.5}>构造 → 推演 → 缺口</Tag>
          <span style={{fontFamily: FONT_ZH, fontSize: 27, color: C.mute}}>不是讲课，是路线可视化</span>
        </div>
      </div>

      {/* 底部概念带：填满下三分之一，同时把“三种读法”具体化 */}
      <div style={{position: 'absolute', left: 104, top: 826, width: 1712, display: 'flex', gap: 24}}>
        {[
          {k: '节点', t: '一个内禀频率 F', s: '节律 → 固有时 τ = 1/F', c: C.orange},
          {k: '因果边', t: '一条邻接 · 弦长', s: '弦长可理解为固有代价', c: C.blue},
          {k: '发生学', t: '从差异到时空', s: '构造读法 · 缺口留在明处', c: C.teal},
        ].map((x, i) => {
          const p = easeOutCubic(progress(f, 300 + i * 35, 380 + i * 35));
          return (
            <div key={x.k} style={{width: 554, height: 122, boxSizing: 'border-box', borderRadius: 22, background: 'rgba(255,252,244,0.78)', border: `2px solid ${x.c}55`, boxShadow: '0 10px 24px rgba(19,22,28,0.05)', display: 'flex', alignItems: 'center', gap: 18, padding: '0 26px', opacity: p, transform: `translateY(${(1 - p) * 22}px)`}}>
              <span style={{width: 84, height: 52, borderRadius: 16, background: `${x.c}1c`, border: `2px solid ${x.c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_ZH, fontSize: 20, fontWeight: 800, color: x.c, flexShrink: 0, whiteSpace: 'nowrap'}}>{x.k}</span>
              <div>
                <div style={{fontFamily: FONT_ZH, fontSize: 29, fontWeight: 800, color: C.ink}}>{x.t}</div>
                <div style={{fontFamily: FONT_ZH, fontSize: 22, color: C.ink2, marginTop: 6}}>{x.s}</div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const ChainPreview = ({h}) => {
  const lineP = easeOutCubic(progress(h, 80, 760));
  const y = 248;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 104, top: 122, width: 1712}}>
        <Kicker color={C.orange}>差异动力学 · 不单独成章</Kicker>
        <div style={{marginTop: 10}}>
          <KineticText text="它是一条链，**贯穿全片**。" f={h} start={10} size={70} weight={800} accent={C.orange} accentBg={C.orangeSoft} stagger={2.2} />
        </div>
      </div>

      <svg width={1712} height={520} viewBox="0 0 1712 520" style={{position: 'absolute', left: 104, top: 268}}>
        <line x1={110} y1={y} x2={1602} y2={y} stroke="rgba(19,22,28,0.16)" strokeWidth={4} strokeLinecap="round" />
        <line x1={110} y1={y} x2={110 + 1492 * lineP} y2={y} stroke={C.orange} strokeWidth={6} strokeLinecap="round" />
        {STEPS.map((s, i) => {
          const x = 180 + i * 340;
          const pin = easeOutBack(progress(h, 60 + i * 115, 86 + i * 115));
          const live = smooth(h, 80 + i * 115, 150 + i * 115);
          return (
            <g key={s.k} opacity={pin} transform={`translate(${x}, ${y}) scale(${(0.8 + 0.2 * pin).toFixed(3)})`}>
              <circle cx={0} cy={0} r={80} fill={C.paperHi} opacity={0.78} />
              <circle cx={0} cy={0} r={64 + 3 * Math.sin(h / 14 + i)} fill={C.paperHi} stroke={s.color} strokeWidth={5} />
              <g transform="translate(0,-2) scale(0.92)">
                <StepIcon i={i} h={h} color={s.color} />
              </g>
              <text x={0} y={116} textAnchor="middle" fontFamily={FONT_MATH} fontSize={30} fontWeight={700} fill={s.color}>{s.k}</text>
              <text x={0} y={160} textAnchor="middle" fontFamily={FONT_ZH} fontSize={35} fontWeight={800} fill={C.ink}>{s.name}</text>
              <text x={0} y={200} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fill={C.mute} opacity={live}>{s.desc}</text>
            </g>
          );
        })}
      </svg>

      <div style={{position: 'absolute', left: 104, top: 806, width: 1712}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: easeOutCubic(progress(h, 640, 700))}}>
          <span style={{fontFamily: FONT_ZH, fontSize: 30, fontWeight: 800, color: C.ink2, letterSpacing: '0.06em'}}>读到哪，亮到哪：</span>
          {['节点弦', '频率谱 / 涨落谱', '五通道账', 'A₄ 几何', '原初子到时空', '前重子', '质量', '超导'].map((t, i) => (
            <span
              key={t}
              style={{
                fontFamily: FONT_ZH,
                fontSize: 23,
                fontWeight: 700,
                whiteSpace: 'nowrap',
                padding: '9px 14px',
                borderRadius: 10,
                border: `2px solid ${[C.orange, C.blue, C.teal, C.violet, C.gold, C.orange, C.blue, C.teal][i]}`,
                color: [C.orange, C.blue, C.teal, C.violet, C.gold, C.orange, C.blue, C.teal][i],
                background: C.paperHi,
                opacity: easeOutCubic(progress(h, 650 + i * 22, 700 + i * 22)),
                transform: `translateY(${(1 - easeOutCubic(progress(h, 650 + i * 22, 700 + i * 22))) * 14}px)`,
              }}
            >
              {t}
            </span>
          ))}
        </div>
        <div style={{marginTop: 22, fontFamily: FONT_ZH, fontSize: 31, color: C.ink2, opacity: easeOutCubic(progress(h, 900, 970))}}>
          不单开一章介绍：每一步都在后面的内容里再次出现，顶部五步链全程常驻。
        </div>
      </div>

      <Footnote>本片为路线可视化，不是讲课 · 理论不清处以示意 + 文字标注 · 构造 / 待推 / 缺口状态不改</Footnote>
    </AbsoluteFill>
  );
};

export const HookScene = ({frame}) => {
  const f = frame;
  const introOp = 1 - easeOutCubic(progress(f, 700, 750));
  const chainOp = easeOutCubic(progress(f, 710, 770));
  return (
    <AbsoluteFill>
      {introOp > 0 ? <AbsoluteFill style={{opacity: introOp}}><Intro f={f} /></AbsoluteFill> : null}
      {f > 690 ? <AbsoluteFill style={{opacity: chainOp}}><ChainPreview h={f - 710} /></AbsoluteFill> : null}
    </AbsoluteFill>
  );
};