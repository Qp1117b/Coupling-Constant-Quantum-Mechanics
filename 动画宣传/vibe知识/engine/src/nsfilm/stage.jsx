// 《节点弦》宣传片 · 舞台（背景）、常驻框架与镜头转场
import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {C, F, W, H} from '../theme';
import {clamp, sm, lerp, rnd, TAU, rgba} from './kit';

// 分部主色：序 / 本体 / 操作 / 账目 / 动力学 / 收束
export const ACC = {
  序: C.gold,
  节点弦: C.cyan,
  操作: C.violet,
  账目: C.gold,
  动力学: C.blue,
  收束: C.gold,
};

const hexToRgb = (hex) => {
  const h = hex.replace('#', '');
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
export const mix = (a, b, t) => {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  const k = clamp(t);
  const c = A.map((v, i) => Math.round(lerp(v, B[i], k)));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
};

export const NsStage = ({accent = C.gold, frame = 0}) => {
  const t = frame / 60;
  const stars = useMemo(
    () =>
      Array.from({length: 150}, (_, i) => ({
        x: rnd(`nsx${i}`) * W,
        y: rnd(`nsy${i}`) * H,
        r: 0.5 + rnd(`nsr${i}`) * 1.7,
        o: 0.1 + rnd(`nso${i}`) * 0.45,
        ph: rnd(`nsp${i}`) * TAU,
        sp: 0.15 + rnd(`nss${i}`) * 0.5,
        dp: 0.3 + rnd(`nsd${i}`) * 0.7,
      })),
    []
  );
  const dust = useMemo(
    () =>
      Array.from({length: 9}, (_, i) => ({
        x: rnd(`ndx${i}`) * W,
        y: rnd(`ndy${i}`) * H,
        r: 90 + rnd(`ndr${i}`) * 170,
        sp: 3 + rnd(`nds${i}`) * 9,
        ph: rnd(`ndp${i}`) * TAU,
        o: 0.03 + rnd(`ndo${i}`) * 0.04,
      })),
    []
  );
  const g1x = 24 + 7 * Math.sin(t * 0.11);
  const g1y = 22 + 6 * Math.cos(t * 0.09);
  const g2x = 78 + 6 * Math.cos(t * 0.08);
  const g2y = 72 + 7 * Math.sin(t * 0.1);
  return (
    <AbsoluteFill style={{background: '#05070F', overflow: 'hidden'}}>
      <AbsoluteFill
        style={{background: 'linear-gradient(155deg, #05070F 0%, #0A0F1F 52%, #10172E 100%)'}}
      />
      <AbsoluteFill
        style={{background: `radial-gradient(950px 720px at ${g1x}% ${g1y}%, ${rgba(accent, 0.19)} 0%, transparent 68%)`}}
      />
      <AbsoluteFill
        style={{background: `radial-gradient(1050px 780px at ${g2x}% ${g2y}%, ${rgba(C.violet, 0.13)} 0%, transparent 70%)`}}
      />
      {/* 景深尘埃 */}
      {dust.map((p, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: p.x + Math.sin(t * 0.12 + p.ph) * 40 - p.r,
            top: p.y + Math.cos(t * 0.1 + p.ph) * 30 - p.r,
            width: p.r * 2,
            height: p.r * 2,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${accent} 0%, transparent 70%)`,
            opacity: p.o * (0.7 + 0.3 * Math.sin(t * 0.4 + p.ph)),
          }}
        />
      ))}
      {/* 星尘：两层视差 */}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {stars.map((s, i) => (
          <circle
            key={i}
            cx={s.x + Math.sin(t * s.sp + s.ph) * 9 * s.dp - t * 2.4 * s.dp}
            cy={s.y + Math.cos(t * s.sp * 0.8 + s.ph) * 5 * s.dp}
            r={s.r * (0.6 + 0.4 * s.dp)}
            fill={C.ink}
            opacity={s.o * (0.6 + 0.4 * Math.sin(t * 1.2 + s.ph))}
          />
        ))}
      </svg>
      {/* 细网格 */}
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${C.ink} 1px, transparent 1px), linear-gradient(90deg, ${C.ink} 1px, transparent 1px)`,
          backgroundSize: '96px 96px',
          opacity: 0.05,
          WebkitMaskImage:
            'radial-gradient(1150px 780px at 50% 44%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.25) 70%, transparent 100%)',
        }}
      />
      {/* 暗角 */}
      <AbsoluteFill
        style={{
          background: 'radial-gradient(1550px 930px at 50% 50%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.6) 100%)',
        }}
      />
      {/* 缓慢旋转的几何母题 */}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <g transform={`translate(${W - 230} ${H - 200}) rotate(${(t * 2.6) % 360})`}>
          <circle r={360} fill="none" stroke={accent} strokeOpacity={0.06} strokeWidth={1.5} />
          <circle r={270} fill="none" stroke={accent} strokeOpacity={0.045} strokeWidth={1} strokeDasharray="3 13" />
          <polygon
            points={Array.from({length: 5}, (_, i) => {
              const a = (i / 5) * TAU - Math.PI / 2;
              return `${Math.cos(a) * 360},${Math.sin(a) * 360}`;
            }).join(' ')}
            fill="none"
            stroke={accent}
            strokeOpacity={0.05}
            strokeWidth={1.2}
          />
          <polygon
            points={Array.from({length: 5}, (_, i) => {
              const a = ((i + 0.5) / 5) * TAU - Math.PI / 2;
              return `${Math.cos(a) * 270},${Math.sin(a) * 270}`;
            }).join(' ')}
            fill="none"
            stroke={C.cyan}
            strokeOpacity={0.04}
            strokeWidth={1}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// —— 常驻框架：分部 / 章节 / 镜头刻度 / 进度 ——
export const NsChrome = ({meta, progress, frame}) => {
  const accent = meta.accent || C.gold;
  const p = clamp(progress);
  const pulse = 0.5 + 0.5 * Math.sin(frame / 18);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: 132, top: 56, display: 'flex', alignItems: 'center', gap: 18}}>
        <div
          style={{
            fontFamily: F.label,
            fontSize: 21,
            letterSpacing: 4,
            color: accent,
            padding: '4px 13px',
            border: `1px solid ${rgba(accent, 0.4)}`,
            borderRadius: 4,
            background: rgba(accent, 0.08),
          }}
        >
          {meta.part}
        </div>
        <div style={{fontFamily: F.sans, fontSize: 25, color: C.dim, letterSpacing: 1}}>{meta.chapter}</div>
      </div>

      <div style={{position: 'absolute', right: 132, top: 62, display: 'flex', alignItems: 'center', gap: 9}}>
        {Array.from({length: meta.total}, (_, i) => (
          <div
            key={i}
            style={{
              width: i === meta.idx ? 26 : 8,
              height: 6,
              borderRadius: 3,
              background: i === meta.idx ? accent : i < meta.idx ? rgba(accent, 0.47) : 'rgba(238,242,249,0.16)',
              boxShadow: i === meta.idx ? `0 0 ${8 + 8 * pulse}px ${rgba(accent, 0.53)}` : 'none',
            }}
          />
        ))}
        <div style={{fontFamily: F.label, fontSize: 19, color: C.faint, marginLeft: 8, letterSpacing: 2}}>
          {String(meta.idx + 1).padStart(2, '0')} / {meta.total}
        </div>
      </div>

      <div style={{position: 'absolute', left: 132, right: 132, bottom: 52, height: 2, background: 'rgba(238,242,249,0.10)'}}>
        <div
          style={{
            width: `${p * 100}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${rgba(accent, 0.27)}, ${accent})`,
            boxShadow: `0 0 12px ${rgba(accent, 0.4)}`,
          }}
        />
      </div>
      <div style={{position: 'absolute', right: 132, bottom: 20, fontFamily: F.label, fontSize: 17, letterSpacing: 3, color: C.faint}}>
        CQM · NODE STRING
      </div>
    </AbsoluteFill>
  );
};

// —— 镜头转场：一条自左向右扫过的光带 ——
export const Sweep = ({frame, boundaries, accent}) => {
  const bw = boundaries.find((x) => frame >= x - 12 && frame <= x + 12);
  if (bw === undefined) return null;
  const u = sm((frame - (bw - 12)) / 24);
  const x = lerp(-320, W + 60, u);
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: x,
        width: 320,
        background: `linear-gradient(90deg, transparent 0%, ${rgba(accent, 0.15)} 45%, ${rgba(accent, 0.27)} 50%, ${rgba(accent, 0.15)} 55%, transparent 100%)`,
        pointerEvents: 'none',
      }}
    />
  );
};
