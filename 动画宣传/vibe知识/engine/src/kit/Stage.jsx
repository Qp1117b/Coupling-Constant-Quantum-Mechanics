import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {C, F, T, W, H, PART, STATUS} from '../theme';
import {rnd} from '../lib/anim';

// —— 背景：墨夜底 + 矿物色辉光 + 星尘 + 细网格 + 暗角 ——
export const Stage = ({accent = C.gold, frame = 0, children, calm = false}) => {
  const t = frame / 60;
  const stars = useMemo(
    () =>
      Array.from({length: 110}, (_, i) => ({
        x: rnd(`sx${i}`) * W,
        y: rnd(`sy${i}`) * H,
        r: 0.6 + rnd(`sr${i}`) * 1.5,
        o: 0.12 + rnd(`so${i}`) * 0.4,
        ph: rnd(`sp${i}`) * Math.PI * 2,
        sp: 0.2 + rnd(`ss${i}`) * 0.5,
      })),
    []
  );
  const g1x = 26 + 6 * Math.sin(t * 0.11);
  const g1y = 20 + 5 * Math.cos(t * 0.09);
  const g2x = 76 + 5 * Math.cos(t * 0.08);
  const g2y = 74 + 6 * Math.sin(t * 0.1);
  const gridO = calm ? 0.035 : 0.055;
  return (
    <AbsoluteFill style={{background: C.bg0, overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          background: `linear-gradient(155deg, ${C.bg0} 0%, ${C.bg1} 52%, ${C.bg2} 100%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(900px 700px at ${g1x}% ${g1y}%, ${accent}2e 0%, transparent 68%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(1000px 760px at ${g2x}% ${g2y}%, ${C.violet}22 0%, transparent 70%)`,
        }}
      />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {stars.map((s, i) => (
          <circle
            key={i}
            cx={s.x + Math.sin(t * s.sp + s.ph) * 6}
            cy={s.y + Math.cos(t * s.sp * 0.8 + s.ph) * 4}
            r={s.r}
            fill={C.ink}
            opacity={s.o * (0.65 + 0.35 * Math.sin(t * 1.3 + s.ph))}
          />
        ))}
      </svg>
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${C.ink} 1px, transparent 1px), linear-gradient(90deg, ${C.ink} 1px, transparent 1px)`,
          backgroundSize: '96px 96px',
          opacity: gridO,
          WebkitMaskImage:
            'radial-gradient(1100px 760px at 50% 46%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.25) 70%, transparent 100%)',
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(1500px 900px at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)',
        }}
      />
      {/* 分部纹章：缓慢旋转的几何母题 */}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <g transform={`translate(${W - 250} ${H - 190}) rotate(${(t * 3.2) % 360})`}>
          <circle r={330} fill="none" stroke={accent} strokeOpacity={0.07} strokeWidth={1.5} />
          <circle
            r={250}
            fill="none"
            stroke={accent}
            strokeOpacity={0.05}
            strokeWidth={1}
            strokeDasharray="3 12"
          />
          <polygon
            points={Array.from({length: 5}, (_, i) => {
              const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
              return `${Math.cos(a) * 330},${Math.sin(a) * 330}`;
            }).join(' ')}
            fill="none"
            stroke={accent}
            strokeOpacity={0.055}
            strokeWidth={1.2}
          />
          <polygon
            points={Array.from({length: 5}, (_, i) => {
              const a = ((i + 0.5) / 5) * Math.PI * 2 - Math.PI / 2;
              return `${Math.cos(a) * 250},${Math.sin(a) * 250}`;
            }).join(' ')}
            fill="none"
            stroke={C.cyan}
            strokeOpacity={0.045}
            strokeWidth={1}
          />
        </g>
      </svg>
      {children}
    </AbsoluteFill>
  );
};

// —— 常驻框架：分部 / 章节 / 阶序 / 进度 / 状态图例 ——
export const Chrome = ({meta, progress, frame}) => {
  const accent = PART[meta?.part] || C.gold;
  const ladder = meta?.ladder || null; // {kind:'stage'|'chain'|'ring', items:[], at:index}
  const p = Math.max(0, Math.min(1, progress || 0));
  const pulse = 0.5 + 0.5 * Math.sin(frame / 18);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {/* 顶栏 */}
      <div
        style={{
          position: 'absolute',
          left: 132,
          top: 62,
          display: 'flex',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <div
          style={{
            fontFamily: F.label,
            fontSize: T.label,
            letterSpacing: 4,
            color: accent,
            padding: '5px 14px',
            border: `1px solid ${accent}66`,
            borderRadius: 4,
            background: `${accent}14`,
          }}
        >
          {meta?.partLabel || meta?.part || ''}
        </div>
        <div style={{fontFamily: F.sans, fontSize: T.small, color: C.dim, letterSpacing: 1}}>
          {meta?.chapterTitle || ''}
        </div>
      </div>

      {/* 阶序标尺 */}
      {ladder ? (
        <div
          style={{
            position: 'absolute',
            right: 132,
            top: 66,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          {Array.from({length: ladder.n}).map((_, i) => {
            const on = i === ladder.at;
            const past = i < ladder.at;
            return (
              <div key={i} style={{display: 'flex', alignItems: 'center', gap: 8}}>
                <div
                  style={{
                    width: on ? 30 : 12,
                    height: 6,
                    borderRadius: 3,
                    background: on ? accent : past ? `${accent}88` : 'rgba(238,242,249,0.16)',
                    boxShadow: on ? `0 0 ${10 + 8 * pulse}px ${accent}88` : 'none',
                  }}
                />
              </div>
            );
          })}
          <div
            style={{
              fontFamily: F.label,
              fontSize: T.tiny,
              color: on2(ladder, accent) ? accent : C.faint,
              marginLeft: 10,
              letterSpacing: 2,
            }}
          >
            {ladder.label}
          </div>
        </div>
      ) : null}

      {/* 底栏：进度 */}
      <div
        style={{
          position: 'absolute',
          left: 132,
          right: 132,
          bottom: 62,
          height: 2,
          background: 'rgba(238,242,249,0.10)',
        }}
      >
        <div
          style={{
            width: `${p * 100}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${accent}55, ${accent})`,
            boxShadow: `0 0 12px ${accent}66`,
          }}
        />
      </div>

      {/* 状态图例：全片唯一口径 */}
      <div
        style={{
          position: 'absolute',
          left: 132,
          bottom: 30,
          display: 'flex',
          gap: 14,
          alignItems: 'center',
        }}
      >
        {Object.keys(STATUS).map((k) => (
          <div
            key={k}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontFamily: F.sans,
              fontSize: 17,
              color: STATUS[k].c,
              opacity: 0.78,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: 2,
                background: STATUS[k].c,
                display: 'inline-block',
              }}
            />
            {k}
          </div>
        ))}
      </div>

      <div
        style={{
          position: 'absolute',
          right: 132,
          bottom: 28,
          fontFamily: F.label,
          fontSize: 18,
          letterSpacing: 3,
          color: C.faint,
        }}
      >
        CQM · VIBE KNOWLEDGE
      </div>
    </AbsoluteFill>
  );
};

const on2 = (ladder, accent) => ladder && ladder.at >= 0;
