import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MONO} from '../theme';
import {progress, easeOutCubic, easeOutBack, enter, beat} from '../anim';
import {Footnote, Kicker, Panel} from '../components';

const STAGES = [
  {name: '重子', note: '第 17 阶 · 有限本体', color: C.teal},
  {name: '元素', note: '第 19 阶 · 构造', color: C.orange},
  {name: '分子', note: '后续 · 位置登记', color: C.gold},
  {name: '凝聚态', note: '后续 · 位置登记', color: C.blue},
  {name: '超导', note: '下一章展开', color: C.violet},
];
const X0 = 175;
const X1 = 1745;
const STEP = (X1 - X0) / (STAGES.length - 1);
const CY = 500;

// 11 · 之后③：从重子到超导（540–564 s，24 s）
export const MatterLaterScene = ({frame}) => {
  const f = frame;
  const phaseA = beat(f, 0, 790, 18, 22);
  const phaseB = beat(f, 780, 1450, 22, 1);
  const lineP = easeOutCubic(progress(f, 20, 500));

  return (
    <AbsoluteFill style={{fontFamily: FONT_ZH, color: C.ink}}>
      {/* A：演化链—只画到能被交代的位置 */}
      <div style={{opacity: phaseA}}>
        <div style={{position: 'absolute', left: 104, top: 138, width: 1712}}>
          <Kicker color={C.violet} style={{marginBottom: 12}}>之后 03 · 从重子到超导</Kicker>
          <div style={{fontSize: 64, fontWeight: 700, lineHeight: 1.1, ...enter(f, 6, 24, 24)}}>
            先登记位置，再把超导讲完。
          </div>
          <div style={{fontSize: 31, color: C.ink2, marginTop: 14, ...enter(f, 24, 24, 16)}}>
            第 19 阶：重子—元素—分子—凝聚态—超导；只有“重子→元素”一环为构造。
          </div>
        </div>

        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
          <line x1={X0} y1={CY} x2={X0 + (X1 - X0) * lineP} y2={CY} stroke={C.ink} strokeWidth={3} opacity={0.25} strokeLinecap="round" />
          <line x1={X0} y1={CY} x2={X0 + (X1 - X0) * lineP} y2={CY} stroke={C.orange} strokeWidth={5} opacity={0.74} strokeLinecap="round" />
          {(() => {
            const t = ((f - 360) / 440) % 1;
            if (f < 360 || t < 0) return null;
            const x = X0 + (X1 - X0) * t;
            return (
              <g>
                <circle cx={x} cy={CY} r={27} fill={C.violet} opacity={0.14} />
                <circle cx={x} cy={CY} r={10} fill={C.violet} opacity={0.92} />
              </g>
            );
          })()}
        </svg>

        {STAGES.map((s, i) => {
          const x = X0 + i * STEP;
          const revealAt = 50 + i * 96;
          const p = easeOutBack(progress(f, revealAt, revealAt + 64));
          const labelIn = enter(f, revealAt + 22, 20, 16);
          return (
            <React.Fragment key={s.name}>
              <div
                style={{
                  position: 'absolute',
                  left: x - 35,
                  top: CY - 35,
                  width: 70,
                  height: 70,
                  borderRadius: 99,
                  background: C.paperHi,
                  border: `5px solid ${s.color}`,
                  boxSizing: 'border-box',
                  transform: `scale(${Math.max(0.001, p)})`,
                  opacity: Math.min(1, p * 1.4),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 4,
                }}
              >
                <div style={{width: 38, height: 38, borderRadius: 99, background: s.color}} />
              </div>
              <div style={{position: 'absolute', left: x - 150, top: 365, width: 300, textAlign: 'center', ...labelIn}}>
                <div style={{fontSize: 38, fontWeight: 700}}>{s.name}</div>
              </div>
              <div style={{position: 'absolute', left: x - 150, top: 570, width: 300, textAlign: 'center', ...labelIn}}>
                <div style={{fontSize: 24, color: i <= 1 ? C.ink2 : C.mute, lineHeight: 1.4}}>{s.note}</div>
              </div>
            </React.Fragment>
          );
        })}

        <div style={{position: 'absolute', left: 104, top: 748, width: 1712, ...enter(f, 560, 24, 20)}}>
          <div style={{background: C.violetSoft, border: `2px solid ${C.violet}`, borderRadius: 18, padding: '20px 32px', fontSize: 30, lineHeight: 1.5}}>
            <strong>边界：</strong>元素之后的中介未给；分子、凝聚态、超导只作位置登记。下一章把超导的机制、锚与边界完整展开。
          </div>
        </div>
        <Footnote>
          第 19 阶位置登记 · 重子→元素为构造 · 元素之后中介未给 · 超导进入下一章：差异—记忆核
        </Footnote>
      </div>

      {/* B：能带走的结论 */}
      <div style={{opacity: phaseB}}>
        <div style={{position: 'absolute', left: 104, top: 138, width: 1712}}>
          <Kicker color={C.teal} style={{marginBottom: 12}}>之后的部分，先守住边界</Kicker>
          <div style={{fontSize: 64, fontWeight: 700, lineHeight: 1.1}}>后面是问题，不是现成结论。</div>
        </div>
        {[
          {t: '元素', s: '构造', b: '重子到元素的一环有构造入口；更重的核与电子结构不能跳过中介。', c: C.orange},
          {t: '分子 · 凝聚态', s: '位置登记', b: '分子轨道、凝聚态层级的同步算符与有效理论尚未接入这条链。', c: C.blue},
          {t: '超导', s: '下一章展开', b: '不是从 A₄ 自动推出的结论；它是差异动力学的实例，也是研究约束。', c: C.violet},
        ].map((x, i) => (
          <Panel key={x.t} style={{left: 104 + i * 578, top: 310, width: 546, height: 390, padding: '30px 34px', borderTop: `9px solid ${x.c}`, ...enter(f, 840 + i * 70, 24, 22)}}>
            <div style={{fontFamily: FONT_MONO, fontSize: 24, color: x.c, fontWeight: 700}}>{String(i + 1).padStart(2, '0')} · {x.s}</div>
            <div style={{fontSize: 48, fontWeight: 700, marginTop: 14}}>{x.t}</div>
            <div style={{fontSize: 27, color: C.ink2, lineHeight: 1.55, marginTop: 24}}>{x.b}</div>
          </Panel>
        ))}
        <div style={{position: 'absolute', left: 104, top: 790, width: 1712, textAlign: 'center', fontSize: 40, fontWeight: 700, color: C.ink2, ...enter(f, 1080, 26, 20)}}>
          让每一环站在它真实的状态上：<span style={{color: C.orange}}>构造</span>、<span style={{color: C.blue}}>待推</span>、<span style={{color: C.violet}}>缺口</span>。
        </div>
        <div style={{position: 'absolute', left: 104, top: 892, width: 1712, textAlign: 'center', fontSize: 29, color: C.violet, opacity: easeOutCubic(progress(f, 1190, 1260))}}>
          接下来 66 秒：把超导讲完 — 先配对，再同步；相变有锚，记忆有谱。
        </div>
        <Footnote>
          缺口状态以权威文本为准 · 动画不新增数值或结论 · 后续环节的中介未给，不作大统一已完成的宣传
        </Footnote>
      </div>
    </AbsoluteFill>
  );
};