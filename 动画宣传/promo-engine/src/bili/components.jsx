import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_MONO, FONT_DISPLAY} from './theme';

// 全局留白：1920×1080 下左右 104px，顶部 44px，底部脚注 1000px 附近
export const MARGIN_X = 104;

export const PaperBackdrop = ({frame}) => {
  // 纸面上的环境运动：大尺度柔光色场环绕 + 双光带往返 + 点阵漂移 + 细虚线环与沿线光点。
  // 全部为 frame 的纯函数；不承载内容，不干扰正文阅读。
  const t = frame / 60;
  const x1 = 20 + 16 * Math.sin(t * 0.46 + 0.4);
  const y1 = 18 + 12 * Math.cos(t * 0.39 + 0.1);
  const x2 = 80 + 14 * Math.sin(t * 0.43 + 1.7);
  const y2 = 82 + 10 * Math.cos(t * 0.41 + 0.9);
  const x3 = 64 + 20 * Math.cos(t * 0.37 + 0.5);
  const y3 = 30 + 18 * Math.sin(t * 0.45 + 2.1);
  const x4 = 16 + 12 * Math.cos(t * 0.40 + 2.2);
  const y4 = 84 + 8 * Math.sin(t * 0.38 + 0.4);
  const x5 = 88 + 10 * Math.sin(t * 0.48 + 0.8);
  const y5 = 46 + 14 * Math.cos(t * 0.42 + 1.3);
  const sweepWarmX = 46 + 38 * Math.sin(t * 0.48 + 0.6);
  const sweepCoolX = 46 - 34 * Math.sin(t * 0.40 + 1.9);
  const orbit = (cx, cy, r, phase, rate) => ({
    x: cx + r * Math.cos(t * rate + phase),
    y: cy + r * Math.sin(t * rate + phase),
  });
  const orbitDots = [
    {...orbit(1670, 180, 270, 0.3, 0.9), r: 10, c: C.blue, o: 0.42},
    {...orbit(1670, 180, 270, 0.3 + Math.PI, 0.9), r: 10, c: C.orange, o: 0.42},
    {...orbit(150, 930, 330, 1.2, -0.7), r: 11, c: C.teal, o: 0.40},
    {...orbit(1560, 930, 170, 2.0, 1.4), r: 9, c: C.violet, o: 0.42},
    {...orbit(960, 300, 520, 0.7, 0.32), r: 9, c: C.gold, o: 0.32},
  ];
  // 边缘漂浮的小几何标记（低对比，不压正文）
  const marks = [
    {x: 44 + 12 * Math.sin(t * 0.5 + 0.2), y: 430 + 30 * Math.cos(t * 0.42 + 0.3), s: 18, c: C.orange, o: 0.38, r: 45},
    {x: 1874 + 8 * Math.cos(t * 0.45 + 1.1), y: 286 + 28 * Math.sin(t * 0.38 + 0.7), s: 15, c: C.blue, o: 0.34, r: 12},
    {x: 1866 + 10 * Math.sin(t * 0.4 + 2.3), y: 782 + 26 * Math.cos(t * 0.47 + 1.9), s: 20, c: C.teal, o: 0.32, r: 45},
    {x: 132 + 14 * Math.sin(t * 0.44 + 2.9), y: 560 + 22 * Math.cos(t * 0.39 + 0.6), s: 11, c: C.gold, o: 0.36, r: 12},
    {x: 520 + 40 * Math.sin(t * 0.35 + 1.0), y: 1018 + 6 * Math.cos(t * 0.5), s: 11, c: C.gold, o: 0.36, r: 12},
    {x: 1440 + 46 * Math.cos(t * 0.33 + 0.4), y: 40 + 9 * Math.sin(t * 0.51), s: 11, c: C.violet, o: 0.34, r: 45},
    {x: 1782 + 12 * Math.cos(t * 0.41 + 0.8), y: 556 + 24 * Math.sin(t * 0.46 + 1.2), s: 13, c: C.orange, o: 0.30, r: 12},
  ];
  return (
    <AbsoluteFill style={{backgroundColor: C.paper, overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(1200px 880px at ${x1.toFixed(2)}% ${y1.toFixed(2)}%, rgba(255,253,248,0.94) 0%, rgba(255,253,248,0) 64%),
            radial-gradient(1080px 860px at ${x2.toFixed(2)}% ${y2.toFixed(2)}%, rgba(36,80,240,0.145) 0%, rgba(36,80,240,0) 66%),
            radial-gradient(960px 760px at ${x3.toFixed(2)}% ${y3.toFixed(2)}%, rgba(240,83,43,0.125) 0%, rgba(240,83,43,0) 68%),
            radial-gradient(840px 680px at ${x4.toFixed(2)}% ${y4.toFixed(2)}%, rgba(11,140,125,0.105) 0%, rgba(11,140,125,0) 68%),
            radial-gradient(760px 660px at ${x5.toFixed(2)}% ${y5.toFixed(2)}%, rgba(124,77,224,0.105) 0%, rgba(124,77,224,0) 66%)`,
        }}
      />
      {/* 斜向暖白光带往返扫过纸面 */}
      <div
        style={{
          position: 'absolute',
          left: `${sweepWarmX.toFixed(2)}%`,
          top: '-25%',
          width: '28%',
          height: '150%',
          transform: 'rotate(14deg)',
          background: 'linear-gradient(90deg, rgba(255,253,248,0) 0%, rgba(255,253,248,0.62) 50%, rgba(255,253,248,0) 100%)',
          opacity: 0.6,
          pointerEvents: 'none',
        }}
      />
      {/* 反向冷色光带 */}
      <div
        style={{
          position: 'absolute',
          left: `${sweepCoolX.toFixed(2)}%`,
          top: '-25%',
          width: '24%',
          height: '150%',
          transform: 'rotate(11deg)',
          background: 'linear-gradient(90deg, rgba(36,80,240,0) 0%, rgba(36,80,240,0.085) 50%, rgba(36,80,240,0) 100%)',
          opacity: 0.8,
          pointerEvents: 'none',
        }}
      />
      {/* 细虚线环 + 沿环运行的光点，给纸面一点结构感 */}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        <g opacity={0.62}>
          <circle
            cx={1670}
            cy={180}
            r={270}
            fill="none"
            stroke="rgba(19,22,28,0.16)"
            strokeWidth={2}
            strokeDasharray="3 17"
            transform={`rotate(${(frame * 0.26).toFixed(2)} 1670 180)`}
          />
          <circle
            cx={150}
            cy={930}
            r={330}
            fill="none"
            stroke="rgba(19,22,28,0.13)"
            strokeWidth={2}
            strokeDasharray="2 20"
            transform={`rotate(${(-frame * 0.2).toFixed(2)} 150 930)`}
          />
          <circle
            cx={1560}
            cy={930}
            r={170}
            fill="none"
            stroke="rgba(36,80,240,0.16)"
            strokeWidth={2.5}
            strokeDasharray="2 16"
            transform={`rotate(${(frame * 0.34).toFixed(2)} 1560 930)`}
          />
        </g>
        {orbitDots.map((d, i) => (
          <g key={`o${i}`}>
            <circle cx={d.x.toFixed(2)} cy={d.y.toFixed(2)} r={d.r * 2.3} fill={d.c} opacity={d.o * 0.22} />
            <circle cx={d.x.toFixed(2)} cy={d.y.toFixed(2)} r={d.r} fill={d.c} opacity={d.o} />
          </g>
        ))}
        {marks.map((m, i) => (
          <rect
            key={i}
            x={m.x.toFixed(2)}
            y={m.y.toFixed(2)}
            width={m.s}
            height={m.s}
            rx={m.r}
            fill={m.c}
            opacity={m.o}
            transform={`rotate(${(frame * 0.24 + i * 30).toFixed(1)} ${m.x.toFixed(2)} ${m.y.toFixed(2)})`}
          />
        ))}
      </svg>
      {/* 细点阵缓慢漂移，提供纸面质感但不抢内容 */}
      <AbsoluteFill
        style={{
          backgroundImage: 'radial-gradient(rgba(19,22,28,0.085) 1.1px, transparent 1.2px)',
          backgroundSize: '46px 46px',
          backgroundPosition: `${((frame * 0.42) % 46).toFixed(2)}px ${((frame * 0.26) % 46).toFixed(2)}px`,
          opacity: 0.55,
        }}
      />
    </AbsoluteFill>
  );
};

export const Header = ({chapter}) => {
  const showLabel = chapter && chapter.no;
  return (
    <div style={{position: 'absolute', left: MARGIN_X, right: MARGIN_X, top: 42, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 20}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
        <span style={{width: 13, height: 13, borderRadius: 99, background: C.orange, display: 'inline-block'}} />
        <span style={{fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 33, letterSpacing: '0.07em', color: C.ink}}>CQM</span>
        <span style={{fontFamily: FONT_ZH, fontSize: 25, color: C.mute, letterSpacing: '0.08em'}}>从节点弦开始</span>
      </div>
      {showLabel ? (
        <div style={{display: 'flex', alignItems: 'baseline', gap: 14, color: C.ink2, fontFamily: FONT_ZH}}>
          <span style={{fontFamily: FONT_MONO, fontSize: 26, letterSpacing: '0.08em'}}>{chapter.no}</span>
          <span style={{width: 28, height: 2, background: C.ink, opacity: 0.55, display: 'inline-block', verticalAlign: 'middle'}} />
          <span style={{fontSize: 27, letterSpacing: '0.1em'}}>{chapter.label}</span>
        </div>
      ) : null}
    </div>
  );
};

export const Footnote = ({children, style, size = 25}) => (
  <div
    style={{
      position: 'absolute',
      left: MARGIN_X,
      right: MARGIN_X,
      bottom: 38,
      display: 'flex',
      alignItems: 'center',
      gap: 18,
      zIndex: 15,
      ...style,
    }}
  >
    <span style={{width: 34, height: 2, background: C.ink, opacity: 0.42, flexShrink: 0}} />
    <span style={{fontFamily: FONT_ZH, fontSize: size, lineHeight: 1.35, color: C.mute, letterSpacing: '0.02em'}}>{children}</span>
  </div>
);

export const Kicker = ({children, color = C.orange, style}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 12, ...style}}>
    <span style={{width: 12, height: 12, background: color, display: 'inline-block'}} />
    <span style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 700, letterSpacing: '0.14em', color: C.ink2}}>{children}</span>
  </div>
);

// 数学变量：斜体主体 + 下标
export const V = ({b, sub, sup, style}) => (
  <span style={{fontFamily: FONT_MATH, fontStyle: 'italic', ...style}}>
    {b}
    {sub ? <sub style={{fontStyle: 'normal', fontSize: '0.58em', verticalAlign: '-0.22em', marginLeft: '0.03em'}}>{sub}</sub> : null}
    {sup ? <sup style={{fontStyle: 'normal', fontSize: '0.58em', verticalAlign: '0.45em', marginLeft: '0.02em'}}>{sup}</sup> : null}
  </span>
);

export const M = ({children, size = 48, color = C.ink, weight = 400, style}) => (
  <span style={{fontFamily: FONT_MATH, fontSize: size, color, fontWeight: weight, letterSpacing: '0.005em', ...style}}>{children}</span>
);

export const Panel = ({children, style}) => (
  <div
    style={{
      position: 'absolute',
      background: 'rgba(255,252,244,0.72)',
      border: `2px solid rgba(19,22,28,0.82)`,
      borderRadius: 30,
      boxShadow: '10px 10px 0 rgba(19,22,28,0.07)',
      ...style,
    }}
  >
    {children}
  </div>
);

// 五通道色标（与账本/单纯形沿用）
export const channelColor = name => {
  const map = {产: C.orange, 持: C.gold, 收: C.blue, 支: C.teal, 余: C.violet};
  return map[name] || C.ink;
};

export const SceneFade = ({frame, duration, children}) => {
  // 场景首尾短淡入淡出：避免硬切，同时保持纸面留白
  const fin = Math.min(1, frame / 10);
  const fout = Math.min(1, (duration - frame) / 8);
  const op = Math.min(fin, fout);
  return <AbsoluteFill style={{opacity: op}}>{children}</AbsoluteFill>;
};
