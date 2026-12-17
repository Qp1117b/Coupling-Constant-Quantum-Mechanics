import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_DISPLAY, FONT_MONO, FONT_MATH} from '../theme';
import {progress, easeOutCubic, easeInOutCubic, enter, drift, lerp} from '../anim';
import {Footnote, Kicker} from '../components';

// 结尾（645–660 s，15 s）
export const EndingScene = ({frame}) => {
  const f = frame;

  const quoteIn = easeOutCubic(progress(f, 0, 28));
  const quoteOut = 1 - easeOutCubic(progress(f, 340, 404));
  const quoteVis = Math.min(quoteIn, quoteOut);
  const quoteShift = (1 - quoteIn) * 34 - (1 - quoteOut) * 26;

  const endIn = easeOutCubic(progress(f, 388, 452));
  const endDrift = drift(f, 4, 260, 0.8);
  const titleUnderline = easeOutCubic(progress(f, 472, 552));
  const line2In = enter(f, 456, 26, 20);
  const line3In = enter(f, 520, 26, 18);
  const line4In = enter(f, 580, 24, 16);
  const line5In = enter(f, 650, 26, 16);

  return (
    <AbsoluteFill style={{fontFamily: FONT_ZH, color: C.ink}}>
      {/* 第一拍：大字判断 */}
      <div
        style={{
          position: 'absolute',
          left: 104,
          top: 236,
          width: 1712,
          opacity: quoteVis,
          transform: `translateY(${(quoteShift + Math.sin(f / 76) * 4).toFixed(2)}px)`,
        }}
      >
        <Kicker color={C.orange} style={{marginBottom: 34}}>写在这条路线的开头</Kicker>
        <div style={{fontSize: 116, fontWeight: 700, lineHeight: 1.18, letterSpacing: '0.01em'}}>
          能写下方程，
        </div>
        <div style={{fontSize: 116, fontWeight: 700, lineHeight: 1.18, letterSpacing: '0.01em', marginTop: 6}}>
          不等于<span style={{color: C.orange}}>走到终点</span>。
        </div>
        <div
          style={{
            width: (760 * easeOutCubic(progress(f, 52, 150))).toFixed(1),
            height: 10,
            background: C.blue,
            marginTop: 44,
            marginBottom: 34,
          }}
        />
        <div style={{fontSize: 40, color: C.ink2, letterSpacing: '0.03em', lineHeight: 1.5}}>
          从节点弦开始，把每一个缺口留在明处。
        </div>
      </div>

      {/* 第二拍：片尾落款 */}
      <div
        style={{
          position: 'absolute',
          left: 104,
          top: 196,
          width: 1320,
          opacity: endIn,
          transform: `translateY(${((1 - endIn) * 36 + endDrift).toFixed(2)}px)`,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 8}}>
          <span style={{width: 14, height: 14, borderRadius: 99, background: C.orange, display: 'inline-block'}} />
          <span style={{fontFamily: FONT_DISPLAY, fontSize: 38, fontWeight: 700, letterSpacing: '0.12em'}}>CQM</span>
          <span style={{fontSize: 29, color: C.mute, letterSpacing: '0.12em'}}>构造读法 · 研究记录</span>
        </div>
        <div style={{fontSize: 148, fontWeight: 700, lineHeight: 1.08, letterSpacing: '0.02em'}}>
          从<span style={{color: C.orange}}>节点弦</span>开始
        </div>
        <div style={{position: 'relative', height: 12, marginTop: 22, width: 740}}>
          <div style={{position: 'absolute', left: 0, top: 0, height: 12, width: 300 * titleUnderline, background: C.orange}} />
          <div style={{position: 'absolute', left: 300, top: 0, height: 12, width: 250 * easeOutCubic(progress(f, 510, 590)), background: C.blue}} />
          <div style={{position: 'absolute', left: 550, top: 0, height: 12, width: 190 * easeOutCubic(progress(f, 560, 640)), background: C.teal}} />
        </div>
        <div style={{...line2In, marginTop: 34, fontSize: 45, fontWeight: 700, lineHeight: 1.4, letterSpacing: '0.02em'}}>
          节点 <span style={{color: C.mute, fontWeight: 400}}>+</span>{' '}
          <span style={{color: C.blue}}>内禀频率</span> <span style={{color: C.mute, fontWeight: 400}}>+</span>{' '}
          <span style={{color: C.teal}}>因果边</span>
        </div>
        <div style={{...line3In, marginTop: 18, fontSize: 35, color: C.ink2, lineHeight: 1.5, letterSpacing: '0.02em'}}>
          构造 · 待推 · 缺口未闭合——都不藏在画面外。
        </div>
        <div style={{...line4In, marginTop: 22, fontSize: 30, color: C.mute, letterSpacing: '0.03em'}}>
          下一步：把涨落谱、阈值与核数值化，让路线接受检验。
        </div>
        <div style={{...line5In, marginTop: 20, fontSize: 30, color: C.violet, letterSpacing: '0.03em'}}>
          从一条节点弦，走到时空、物质与超导——也走到还没闭合的地方。
        </div>
      </div>

      {/* 右侧：轻轻呼吸的节点脉冲，收束全片 */}
      <svg
        width={420}
        height={420}
        viewBox="0 0 420 420"
        style={{position: 'absolute', right: 112, top: 342, opacity: 0.9 * endIn}}
      >
        <circle
          cx={210}
          cy={210}
          r={130}
          fill="none"
          stroke={C.ink}
          strokeWidth={2.2}
          strokeDasharray="3 16"
          opacity={0.26}
          transform={`rotate(${(f * 0.32).toFixed(2)} 210 210)`}
        />
        {[0, 1, 2].map(k => {
          const cyc = (((f - k * 42) % 126) + 126) % 126;
          return (
            <circle
              key={k}
              cx={210}
              cy={210}
              r={44 + cyc * 1.15}
              fill="none"
              stroke={C.orange}
              strokeWidth={3.6}
              opacity={Math.max(0, 1 - cyc / 126) * 0.48}
            />
          );
        })}
        <circle cx={210} cy={210} r={44} fill={C.paperHi} stroke={C.orange} strokeWidth={7} />
        <circle cx={210} cy={210} r={16} fill={C.orange} />
        <line x1={254} y1={210} x2={392} y2={210} stroke={C.blue} strokeWidth={5} strokeLinecap="round" />
        <circle cx={392} cy={210} r={9} fill={C.blue} />
        {(() => {
          const t = (f / 64) % 1;
          return <circle cx={258 + t * 130} cy={210} r={6.5} fill={C.blue} opacity={Math.sin(Math.PI * t) * 0.85} />;
        })()}
        <text x={210} y={316} textAnchor="middle" fontFamily={FONT_ZH} fontSize={27} fill={C.ink2} letterSpacing="0.12em">
          节点给节律 · 边给邻接
        </text>
        <text x={210} y={366} textAnchor="middle" fontFamily={FONT_MATH} fontStyle="italic" fontSize={35} fill={C.mute}>
          F = 1/τ
        </text>
      </svg>

      <Footnote>
        外部对照：Bombelli–Lee–Meyer–Sorkin 1987, DOI:10.1103/PhysRevLett.59.521 · Heisenberg 1927 · Robertson 1929
      </Footnote>
    </AbsoluteFill>
  );
};
