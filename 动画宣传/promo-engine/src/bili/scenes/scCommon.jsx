import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_MONO, ACCENT_SOFT} from '../theme';
import {progress, easeOutCubic, easeInCubic, easeOutBack, easeInOutCubic, smooth, lerp, beat} from '../anim';
import {Kicker, Panel, StatusBadge} from '../components';
import {KineticText, Tag} from '../vibe';

// 新章节共用的版式：标题区 / 分段切换 / 公式块 / 五步链
export const SCHead = ({f, kicker, title, color = C.teal, start = -16, badge = null, badgeStart = 40}) => (
  <>
    <div style={{position: 'absolute', left: 104, top: 124}}>
      <Kicker color={color}>{kicker}</Kicker>
    </div>
    <div style={{position: 'absolute', left: 104, top: 170, width: 1712}}>
      <KineticText text={title} f={f} start={start} size={62} weight={800} accent={color} accentBg={ACCENT_SOFT[color] || C.tealSoft} stagger={1.8} />
    </div>
    {badge ? (
      <div style={{position: 'absolute', right: 104, top: 126}}>
        <StatusBadge mode={badge} f={f} start={badgeStart} size={22} />
      </div>
    ) : null}
  </>
);

export const Stage = ({f, a, b, children}) => {
  // 子场景切换不再出现“空纸面帧”：新场景在边界前 4 帧即淡入；首幕直接满可见
  if (f < a - 4 || f >= b) return null;
  const pin =
    a === 0
      ? 1
      : f < a
        ? 0.5 * easeOutCubic(progress(f, a - 4, a))
        : 0.5 + 0.5 * easeOutCubic(progress(f, a, a + 12));
  const pout = 1 - easeInCubic(progress(f, b - 10, b));
  const op = Math.min(pin, pout);
  return <AbsoluteFill style={{opacity: op}}>{children}</AbsoluteFill>;
};

export const Formula = ({children, size = 42, color = C.ink, weight = 500, style}) => (
  <div style={{fontFamily: FONT_MATH, fontSize: size, color, fontWeight: weight, lineHeight: 1.42, letterSpacing: '0.01em', ...style}}>{children}</div>
);

export const SoftCard = ({children, style}) => (
  <div
    style={{
      position: 'absolute',
      background: 'rgba(255,252,244,0.76)',
      border: '2px solid rgba(19,22,28,0.16)',
      borderRadius: 22,
      boxShadow: '0 14px 34px rgba(19,22,28,0.06)',
      ...style,
    }}
  >
    {children}
  </div>
);

// 画面内的五步链：让差异动力学贯穿每个新章节
const CHAIN_STEPS = [
  {k: '①', name: '差异化 X', col: C.orange, hint: '节点与边先出现'},
  {k: '②', name: '扩大化 N', col: C.blue, hint: '规模与通道张开'},
  {k: '③', name: '平均化', col: C.teal, hint: '差异收窄，均值下压'},
  {k: '④', name: '危机化', col: C.gold, hint: '平均线持续下降'},
  {k: '⑤', name: '相变', col: C.violet, hint: '新形式重建差异源'},
];

export const MiniChain = ({f, start = 0, active = 4, focus = [], top = 892, width = 1240, left = (1920 - 1240) / 2, size = 24, hints = true}) => {
  const gap = width / 5;
  const lineP = easeOutCubic(progress(f, start, start + 34));
  return (
    <div style={{position: 'absolute', left, top, width, height: 72, zIndex: 8}}>
      <div style={{position: 'absolute', left: 22, right: 22, top: 22, height: 3, background: 'rgba(19,22,28,0.12)', borderRadius: 2}} />
      <div style={{position: 'absolute', left: 22, top: 22, height: 3, width: Math.max(0, (width - 44) * Math.min(1, (active + 0.5) / 4.6)) * lineP, background: C.ink, opacity: 0.32, borderRadius: 2}} />
      {CHAIN_STEPS.map((s, i) => {
        const on = i <= active;
        const pop = easeOutBack(progress(f, start + i * 6 + 8, start + i * 6 + 26));
        const hot = focus.includes(i);
        const pulse = hot ? 0.5 + 0.5 * Math.sin((f - start) / 9 + i) : 0;
        return (
          <div key={s.k} style={{position: 'absolute', left: i * gap, top: 0, width: gap, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 99,
                background: on ? s.col : C.paperLo,
                border: `4px solid ${hot ? s.col : C.paperHi}`,
                boxShadow: hot ? `0 0 0 ${5 + 5 * pulse}px ${s.col}33, 0 0 26px ${s.col}55` : `0 4px 12px rgba(19,22,28,0.10)`,
                color: on ? C.white : C.mute,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONT_ZH,
                fontSize: 24,
                fontWeight: 800,
                transform: `scale(${(0.72 + 0.28 * pop) * (hot ? 1 + 0.06 * pulse : 1)})`,
                opacity: on ? 1 : 0.55,
                transition: 'none',
              }}
            >
              {s.k}
            </div>
            <div style={{marginTop: 9, fontFamily: FONT_ZH, fontSize: size, fontWeight: on ? 800 : 500, color: on ? s.col : C.mute, opacity: on ? 1 : 0.5, whiteSpace: 'nowrap'}}>{s.name}</div>
            {hot && hints ? (
              <div style={{marginTop: 3, fontFamily: FONT_ZH, fontSize: 18, color: C.ink2, whiteSpace: 'nowrap', opacity: 0.9}}>{s.hint}</div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};

// 小图例：实心/空心、颜色含义
export const LegendRow = ({items, f = 9999, start = 0, top = 0, left = 0, width, size = 20}) => (
  <div style={{position: 'absolute', left, top, width, display: 'flex', justifyContent: 'center', gap: 26, opacity: easeOutCubic(progress(f, start, start + 25))}}>
    {items.map(it => (
      <div key={it.label} style={{display: 'flex', alignItems: 'center', gap: 9, fontFamily: FONT_ZH, fontSize: size, color: C.ink2}}>
        <span style={{width: 13, height: 13, borderRadius: 99, background: it.color, opacity: it.faint ? 0.35 : 1, border: it.dashed ? `2px dashed ${it.color}` : 'none', boxSizing: 'border-box'}} />
        {it.label}
      </div>
    ))}
  </div>
);

// 常用数学小标签
export const MathTag = ({children, color = C.ink2, size = 25, style}) => (
  <span style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '6px 14px', borderRadius: 10, background: 'rgba(255,252,244,0.8)', border: `1.5px solid ${color}55`, fontFamily: FONT_MATH, fontSize: size, color, ...style}}>{children}</span>
);