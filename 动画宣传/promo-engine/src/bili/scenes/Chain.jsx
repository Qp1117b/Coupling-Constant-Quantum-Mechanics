import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MONO} from '../theme';
import {progress, easeOutCubic, easeOutBack, easeOutQuint, enter, lerp} from '../anim';
import {Footnote, Kicker} from '../components';

const STAGES = [
  {name: '节点弦', note: '④ · 构造读法', color: C.orange},
  {name: '原初子', note: '⑤ · 正四单纯形', color: C.orange},
  {name: '时空', note: '⑨ · 时空与相对论', color: C.blue},
  {name: '前重子', note: '⑪ · 真空涨落', color: C.blue},
  {name: '重子', note: '⑭–⑰ · 规范群完成', color: C.teal},
  {name: '元素', note: '⑲ · 位置登记', color: C.teal},
  {name: '分子', note: '后续环节', color: C.gold},
  {name: '凝聚态', note: '后续环节', color: C.gold},
  {name: '超导', note: '后续环节', color: C.violet},
];

const GAPS = [
  {
    title: '涨落谱未给定',
    body: 'ρᵢ(m) 尚未给出；谱统计不能由 C₄ 单独得到。',
    color: C.orange,
    start: 400,
  },
  {
    title: '阈值与核未数值化',
    body: '阈值 f₀、增殖率、平均化核与相变核仍待给。',
    color: C.blue,
    start: 425,
  },
  {
    title: '4+1 约化未闭合',
    body: '4+1 约化与张量—能动张量焊接未闭合。',
    color: C.teal,
    start: 450,
  },
  {
    title: '还不能宣布推出',
    body: '尚不能宣布推出 A₄ 相变\n或质子质量半径；SU(5) 读法\n与质数化未闭合。',
    color: C.violet,
    start: 475,
  },
];

const X0 = 176;
const X1 = 1744;
const STEP = (X1 - X0) / (STAGES.length - 1);
const CY = 478;

// 06 · 路线与缺口（156–171 s）
export const ChainScene = ({frame}) => {
  const f = frame;

  const lineP = easeOutCubic(progress(f, 16, 360));
  const lineX2 = lerp(X0, X1, lineP);
  const travelT = (((f - 360) / 520) % 1 + 1) % 1;
  const travelX = f >= 360 ? lerp(X0, X1, travelT) : 0;

  const gapsLabel = enter(f, 368, 26, 20);
  const cardWidth = 410;

  return (
    <AbsoluteFill style={{fontFamily: FONT_ZH, color: C.ink}}>
      {/* 标题区 */}
      <div style={{position: 'absolute', left: 104, top: 136, width: 1712}}>
        <Kicker color={C.teal} style={{marginBottom: 12}}>演化链 · 研究路线</Kicker>
        <div style={{fontSize: 62, fontWeight: 700, lineHeight: 1.1, letterSpacing: '0.01em', ...enter(f, -8, 26, 24)}}>
          从节点弦，一路问到超导。
        </div>
        <div style={{fontSize: 31, color: C.ink2, marginTop: 14, letterSpacing: '0.02em', ...enter(f, 18, 24, 16)}}>
          一条从节点弦出发的研究路线：每一环，都得先交代中介。
        </div>
      </div>

      {/* 九环演化链 */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}}>
        {/* 连接线 */}
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={X0} y1={CY} x2={lineX2} y2={CY} stroke={C.ink} strokeWidth={3} opacity={0.28} strokeLinecap="round" />
          <line
            x1={X0}
            y1={CY}
            x2={Math.min(lineX2, X0 + Math.max(0, Math.min(f - 60, 400) * 4.4))}
            y2={CY}
            stroke={C.ink}
            strokeWidth={4}
            opacity={0.62}
            strokeLinecap="round"
          />
          {/* 沿线移动的脉冲光点 + 拖尾光带 */}
          {f >= 360 ? (
            <g>
              <line
                x1={Math.max(X0, travelX - 210)}
                y1={CY}
                x2={travelX}
                y2={CY}
                stroke={C.orange}
                strokeWidth={16}
                strokeLinecap="round"
                opacity={0.2}
              />
              <circle cx={travelX} cy={CY} r={30} fill={C.orange} opacity={0.18} />
              <circle cx={travelX} cy={CY} r={12} fill={C.orange} opacity={0.95} />
            </g>
          ) : null}
        </svg>

        {STAGES.map((s, i) => {
          const x = X0 + i * STEP;
          const revealAt = 56 + i * 34;
          const st = easeOutBack(progress(f, revealAt, revealAt + 32));
          const lit = easeOutCubic(progress(f, revealAt + 10, revealAt + 46));
          const labelIn = enter(f, revealAt + 16, 22, 16);
          const above = i % 2 === 0;
          const pulseAge = f - revealAt - 18;
          const showPulse = pulseAge > 0 && pulseAge < 54;
          const pulseR = 28 + pulseAge * 1.15;
          const pulseOp = showPulse ? (1 - pulseAge / 54) * 0.5 : 0;
          const labelY = above ? 362 : 574;
          const noteY = above ? 410 : 668;

          return (
            <React.Fragment key={s.name}>
              {/* 节点激活脉冲环 */}
              {showPulse ? (
                <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
                  <circle cx={x} cy={CY} r={pulseR} fill="none" stroke={s.color} strokeWidth={3} opacity={pulseOp} />
                </svg>
              ) : null}

              {/* 节点本体 */}
              <div
                style={{
                  position: 'absolute',
                  left: x - 31,
                  top: CY - 31,
                  width: 62,
                  height: 62,
                  borderRadius: 99,
                  background: C.paperHi,
                  border: `5px solid ${s.color}`,
                  boxSizing: 'border-box',
                  transform: `scale(${Math.max(0.001, st).toFixed(4)})`,
                  opacity: Math.min(1, st * 1.4),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 4,
                }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 99,
                    background: s.color,
                    transform: `scale(${lit.toFixed(4)})`,
                  }}
                />
                <span
                  style={{
                    position: 'absolute',
                    fontFamily: FONT_MONO,
                    fontSize: 21,
                    fontWeight: 700,
                    color: C.paperHi,
                    opacity: lit,
                  }}
                >
                  {i + 1}
                </span>
              </div>

              {/* 名称与注脚 */}
              <div
                style={{
                  position: 'absolute',
                  left: x - 115,
                  top: labelY,
                  width: 230,
                  textAlign: 'center',
                  ...labelIn,
                }}
              >
                <div style={{fontSize: 37, fontWeight: 700, lineHeight: 1.15, letterSpacing: '0.02em'}}>{s.name}</div>
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: x - 125,
                  top: noteY,
                  width: 250,
                  textAlign: 'center',
                  fontFamily: FONT_ZH,
                  fontSize: 23,
                  color: i < 5 ? C.ink2 : C.mute,
                  opacity: easeOutCubic(progress(f, revealAt + 28, revealAt + 58)),
                  letterSpacing: '0.01em',
                }}
              >
                {s.note}
              </div>
            </React.Fragment>
          );
        })}
      </div>

      {/* 缺口区 */}
      <div style={{position: 'absolute', left: 104, top: 716, width: 1712, ...gapsLabel}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14}}>
          <span style={{width: 40, height: 3, background: C.orange}} />
          <span style={{fontSize: 30, fontWeight: 700, letterSpacing: '0.05em'}}>这条路线还没走完：四处必须留在明处的缺口</span>
        </div>
      </div>

      {GAPS.map((g, i) => {
        const st = enter(f, g.start, 26, 30);
        const bob = Math.sin((f + i * 37) / 58) * 4.5 * easeOutCubic(progress(f, g.start + 26, g.start + 60));
        return (
          <div
            key={g.title}
            style={{
              position: 'absolute',
              left: 104 + i * (cardWidth + 24),
              top: 772,
              width: cardWidth,
              height: 186,
              boxSizing: 'border-box',
              background: 'rgba(255,253,248,0.78)',
              border: `2px solid rgba(19,22,28,0.78)`,
              borderTop: `7px solid ${g.color}`,
              borderRadius: 18,
              padding: '15px 22px 12px',
              boxShadow: '6px 6px 0 rgba(19,22,28,0.06)',
              ...st,
              transform: `${st.transform} translateY(${bob.toFixed(2)}px)`,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6}}>
              <span style={{fontFamily: FONT_MONO, fontSize: 23, color: g.color, fontWeight: 700}}>0{i + 1}</span>
              <span style={{fontSize: 30, fontWeight: 700, lineHeight: 1.15}}>{g.title}</span>
            </div>
            <div style={{fontSize: 24, lineHeight: 1.45, color: C.ink2, letterSpacing: '0.01em', whiteSpace: 'pre-line'}}>{g.body}</div>
          </div>
        );
      })}

      <Footnote>
        演化链为研究路线示意 · 前五环对应十九阶，元素之后中介未给 · 节点弦为构造读法 · 缺口逐项保留
      </Footnote>
    </AbsoluteFill>
  );
};
