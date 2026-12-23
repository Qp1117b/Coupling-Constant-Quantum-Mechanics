import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_DISPLAY, FONT_MONO} from '../theme';
import {progress, easeOutCubic, easeInOutCubic, easeOutBack, lerp, smooth, drift} from '../anim';
import {Footnote, Kicker, Panel} from '../components';
import {KineticText, Tag} from '../vibe';

const TOTAL = 10080;

const Head = ({kicker, title, color = C.orange, f, start = -16}) => (
  <>
    <div style={{position: 'absolute', left: 104, top: 122}}>
      <Kicker color={color}>{kicker}</Kicker>
    </div>
    <div style={{position: 'absolute', left: 104, top: 166, width: 1712}}>
      <KineticText text={title} f={f} start={start} size={62} weight={800} accent={color} accentBg={color === C.orange ? C.orangeSoft : color === C.blue ? C.blueSoft : color === C.teal ? C.tealSoft : C.violetSoft} stagger={2.1} />
    </div>
  </>
);

// ---------------- A. 原初子 → 时空 ----------------
const ACT_A = 0;
const ACT_B = 1800;
const ACT_C = 3720;
const ACT_D = 5400;
const ACT_E = 7440;

const ActOrigin = ({f}) => {
  const lx = 356;
  const ly = 320;
  const R = 158;
  const verts = Array.from({length: 5}).map((_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
    return {x: lx + R * Math.cos(a), y: ly + R * Math.sin(a)};
  });
  const pairs = [];
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) pairs.push([i, j]);
  const grid = [];
  for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) grid.push({r, c});
  const gridP = easeOutCubic(progress(f, 1000, 1500));
  const wave = 0.5 + 0.5 * Math.sin(f / 20);
  return (
    <AbsoluteFill>
      <Head f={f} kicker="06 · 发生学 ⑤ → ⑨ · 原初子到时空" title="原初子先成胞腔，时空随后涌现。" color={C.orange} />
      <svg width={1712} height={600} viewBox="0 0 1712 600" style={{position: 'absolute', left: 104, top: 270}}>
        {/* left: A4 simplex K5 */}
        <g>
          <circle cx={lx} cy={ly} r={196} fill="rgba(240,83,43,0.05)" />
          {pairs.map(([i, j], k) => {
            const p = easeOutCubic(progress(f, -30 + k * 16, 60 + k * 16));
            const A = verts[i];
            const B = verts[j];
            return (
              <line key={k} x1={A.x} y1={A.y} x2={lerp(A.x, B.x, p)} y2={lerp(A.y, B.y, p)} stroke={C.orange} strokeWidth={k < 5 ? 5 : 3} opacity={0.72} strokeLinecap="round" />
            );
          })}
          {verts.map((v, i) => {
            const p = easeOutBack(progress(f, -24 + i * 26, 8 + i * 26));
            return (
              <g key={i} opacity={p}>
                <circle cx={v.x} cy={v.y} r={18 + 3 * Math.sin(f / 12 + i)} fill={C.paperHi} stroke={C.orange} strokeWidth={5} />
                <circle cx={v.x} cy={v.y} r={7} fill={C.orange} />
              </g>
            );
          })}
          <text x={lx} y={528} textAnchor="middle" fontFamily={FONT_ZH} fontSize={30} fontWeight={800} fill={C.ink}>A₄ 原初子</text>
          <text x={lx} y={566} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fill={C.mute}>5 顶点 · 10 边 · 相变 I（构造）</text>
        </g>

        {/* arrow to middle */}
        <path d={`M 594 ${ly} C 650 ${ly - 60}, 686 ${ly - 60}, 740 ${ly}`} fill="none" stroke={C.ink2} strokeWidth={4} strokeDasharray="9 9" strokeDashoffset={(-f * 1.2).toFixed(1)} opacity={0.6} />
        <path d={`M 730 ${ly - 16} L 750 ${ly} L 730 ${ly + 16}`} fill="none" stroke={C.ink2} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={0.6} />

        {/* middle: copies into coarse cell */}
        <g>
          {Array.from({length: 9}).map((_, i) => {
            const r = Math.floor(i / 3);
            const c = i % 3;
            const pin = easeOutBack(progress(f, 420 + i * 36, 470 + i * 36));
            const cx = 848 + c * 74;
            const cy = 252 + r * 74 + Math.sin(f / 24 + i) * 5;
            const s = 0.52 + 0.2 * Math.sin(f / 22 + i * 0.7);
            return (
              <g key={i} transform={`translate(${cx},${cy}) scale(${s.toFixed(3)})`} opacity={pin}>
                <polygon points="0,-48 46,-16 28,40 -28,40 -46,-16" fill="rgba(240,83,43,0.12)" stroke={C.orange} strokeWidth={5} />
                <line x1={-38} y1={10} x2={38} y2={-10} stroke={C.orange} strokeWidth={3} opacity={0.65} />
                <line x1={0} y1={-40} x2={0} y2={32} stroke={C.orange} strokeWidth={3} opacity={0.65} />
              </g>
            );
          })}
          <text x={922} y={528} textAnchor="middle" fontFamily={FONT_ZH} fontSize={30} fontWeight={800} fill={C.ink}>增殖 · 扩大</text>
          <text x={922} y={566} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fill={C.mute}>胞腔铺开，差异外化为几何</text>
        </g>

        {/* arrow to right */}
        <path d={`M 1090 ${ly} C 1138 ${ly - 50}, 1168 ${ly - 50}, 1212 ${ly}`} fill="none" stroke={C.ink2} strokeWidth={4} strokeDasharray="9 9" strokeDashoffset={(-f * 1.2).toFixed(1)} opacity={0.6} />
        <path d={`M 1202 ${ly - 16} L 1222 ${ly} L 1202 ${ly + 16}`} fill="none" stroke={C.ink2} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={0.6} />
        <g opacity={easeOutCubic(progress(f, 800, 900))}>
          <rect x={1000} y={154} width={226} height={48} rx={12} fill={C.paperHi} stroke={C.blue} strokeWidth={2.5} />
          <text x={1113} y={186} textAnchor="middle" fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.blue}>相变 II · 时空涌现</text>
        </g>

        {/* right: spacetime lattice + light cone */}
        <g opacity={gridP} transform={`translate(${1380}, ${ly})`}>
          <polygon points="0,-220 232,170 -232,170" fill="rgba(36,80,240,0.07)" stroke={C.blue} strokeWidth={3.5} opacity={0.75} />
          <line x1={0} y1={-220} x2={0} y2={170} stroke={C.blue} strokeWidth={3} strokeDasharray="7 8" opacity={0.75} />
          {grid.map((g, i) => {
            const x = -210 + g.c * 70 + (g.r - 3) * 10;
            const y = -168 + g.r * 50 + 10 * Math.sin(f / 26 + i * 0.2);
            const rad = 5 + 2.5 * wave;
            return <circle key={i} cx={x} cy={y} r={rad} fill={i % 6 === 0 ? C.blue : C.ink2} opacity={0.38 + 0.32 * Math.sin(f / 18 + i)} />;
          })}
          <circle cx={0} cy={-10} r={15 + 4 * Math.sin(f / 10)} fill={C.blue} opacity={0.9} />
          <text x={0} y={204} textAnchor="middle" fontFamily={FONT_ZH} fontSize={30} fontWeight={800} fill={C.ink}>外部时空</text>
          <text x={0} y={238} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fill={C.mute}>第⑨阶 · 待严谨</text>
        </g>
      </svg>

      <div style={{position: 'absolute', left: 104, top: 878, width: 1712, display: 'flex', alignItems: 'center', gap: 14}}>
        {[
          {t: '⑤ 原初子 A₄', c: C.orange, at: 40},
          {t: '相变 I', c: C.gold, at: 300},
          {t: '增殖 · 扩大', c: C.orange, at: 540},
          {t: '相变 II', c: C.blue, at: 900},
          {t: '⑨ 外部时空', c: C.blue, at: 1160},
        ].map((x, i) => {
          const p = easeOutCubic(progress(f, x.at, x.at + 80));
          return (
            <React.Fragment key={x.t}>
              <span style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 800, color: x.c, opacity: p, transform: `translateY(${(1 - p) * 12}px)`, padding: '8px 18px', borderRadius: 13, border: `2px solid ${x.c}`, background: C.paperHi}}>{x.t}</span>
              {i < 4 ? <span style={{fontFamily: FONT_MATH, fontSize: 30, color: C.mute, opacity: p}}>→</span> : null}
            </React.Fragment>
          );
        })}
        <span style={{marginLeft: 'auto', fontFamily: FONT_ZH, fontSize: 25, color: C.mute, opacity: easeOutCubic(progress(f, 1300, 1400))}}>时空不是背景，是原初子扩大化的相变产物</span>
      </div>
      <Footnote>第⑤阶相变 I 生成 A₄ 原初子（构造；缺口 C 未闭合） · 第⑨阶相变 II 外部时空（待严谨） · 原初子不是前重子，也不是质子／中子</Footnote>
    </AbsoluteFill>
  );
};

// ---------------- B. 时空涨落 → 前重子 ----------------
const ActPrebaryon = ({f}) => {
  const h = f - ACT_B;
  const centers = [
    {x: 470, y: 400, name: '前质子', sym: '+', col: C.orange},
    {x: 856, y: 270, name: '前中子', sym: '0', col: C.blue},
    {x: 1242, y: 400, name: '反前重子', sym: '−', col: C.violet},
  ];
  const rippleP = smooth(h, 120, 760);
  const spawnP = progress(h, 520, 1120);
  return (
    <AbsoluteFill>
      <Head f={h} kicker="06 · 发生学 ⑪ · 前重子" title="时空的真空不是空无：涨落激出**前重子**。" color={C.blue} />
      <svg width={1712} height={610} viewBox="0 0 1712 610" style={{position: 'absolute', left: 104, top: 276}}>
        {/* vacuum lattice */}
        {Array.from({length: 15}).map((_, c) =>
          Array.from({length: 7}).map((__, r) => {
            const x = 60 + c * 112 + (r - 3) * 12;
            const y = 170 + r * 56 + Math.sin(h / 22 + c * 0.5 + r * 0.8) * (4 + 6 * rippleP * Math.exp(-((c - 7) ** 2) / 16));
            const near = Math.exp(-((c - 7) ** 2) / 18) * Math.exp(-((r - 3) ** 2) / 6);
            return <circle key={`${c}-${r}`} cx={x} cy={y} r={4 + 3 * near * rippleP} fill={near > 0.35 ? C.blue : C.ink2} opacity={0.16 + 0.35 * near * rippleP} />;
          })
        )}
        {/* membrane wave */}
        <path d={`M 60 466 C 320 ${466 - 34 * rippleP}, 560 ${466 + 26 * rippleP}, 856 466 S 1390 ${466 - 24 * rippleP}, 1652 466`} fill="none" stroke={C.blue} strokeWidth={3.5} opacity={0.45} />
        {[0, 1, 2].map(k => {
          const x = centers[k].x;
          const t = ((h + k * 36) % 120) / 120;
          return (
            <g key={k} opacity={rippleP * 0.55}>
              <ellipse cx={x} cy={490} rx={30 + t * 110} ry={(30 + t * 110) * 0.32} fill="none" stroke={C.blue} strokeWidth={3} opacity={1 - t} />
            </g>
          );
        })}
        {/* pair creation flashes */}
        {[0, 1, 2, 3, 4].map(k => {
          const x = 240 + k * 310;
          const ph = (h / 90 + k * 0.37) % 1;
          const amp = Math.sin(Math.PI * ph);
          return (
            <g key={k} opacity={0.22 * amp * spawnP}>
              <circle cx={x} cy={510} r={14 + 26 * amp} fill={C.orange} />
              <circle cx={x + 70} cy={510} r={14 + 26 * (1 - ph)} fill={C.violet} />
            </g>
          );
        })}
        {/* prebaryons */}
        {centers.map((p, k) => {
          const local = (spawnP - k * 0.16) / 0.72;
          const pin = easeOutBack(Math.max(0, Math.min(1, local)));
          const bob = Math.sin(h / 18 + k * 1.7) * 9;
          const r = 56 + 4 * Math.sin(h / 12 + k);
          return (
            <g key={k} opacity={Math.max(0, Math.min(1, pin))} transform={`translate(${p.x}, ${p.y + bob}) scale(${0.55 + 0.45 * Math.max(0, Math.min(1, pin))})`}>
              {[0, 1, 2].map(q => {
                const t = ((h + q * 30 + k * 20) % 110) / 110;
                return <circle key={q} cx={0} cy={0} r={r + t * 72} fill="none" stroke={p.col} strokeWidth={3.5} opacity={(1 - t) * 0.45} />;
              })}
              <circle cx={0} cy={0} r={r} fill={C.paperHi} stroke={p.col} strokeWidth={6} />
              <circle cx={0} cy={0} r={r - 16} fill={p.col} opacity={0.92} />
              <text x={0} y={14} textAnchor="middle" fontFamily={FONT_MATH} fontSize={52} fontWeight={700} fill={C.white}>{p.sym}</text>
              <text x={0} y={r + 44} textAnchor="middle" fontFamily={FONT_ZH} fontSize={30} fontWeight={800} fill={C.ink}>{p.name}</text>
            </g>
          );
        })}
        {/* connection bracket */}
        <g opacity={easeOutCubic(progress(h, 1100, 1280))}>
          <path d="M 470 514 C 600 588, 1112 588, 1242 514" fill="none" stroke={C.ink2} strokeWidth={3} strokeDasharray="8 8" opacity={0.65} />
          <text x={856} y={584} textAnchor="middle" fontFamily={FONT_ZH} fontSize={27} fontWeight={700} fill={C.ink2}>前重子：原初子真空的激发态（示意）</text>
        </g>
        <text x={1496} y={214} textAnchor="middle" fontFamily={FONT_ZH} fontSize={23} fill={C.mute} opacity={easeOutCubic(progress(h, 1260, 1380))}>成对激发 · 反物质伙伴</text>
      </svg>

      <div style={{position: 'absolute', left: 104, top: 870, width: 1712, display: 'flex', alignItems: 'center', gap: 18}}>
        <Tag f={h} start={720} color={C.blue} size={24} rotate={-1.2}>第⑪阶 · 前重子相变</Tag>
        <span style={{fontFamily: FONT_ZH, fontSize: 29, color: C.ink2, opacity: easeOutCubic(progress(h, 800, 900))}}>
          前重子经中介进入重子，质量与引力在同一锁定点兑现 —— 机制与激发谱仍是<span style={{fontWeight: 800, color: C.orange}}>构造／待推</span>
        </span>
      </div>
      <Footnote>第⑪阶：前重子是原初子真空结构的激发（构造／待推）· 真空结构、激发谱与物种分配未闭合 · 前重子不是质子／中子</Footnote>
    </AbsoluteFill>
  );
};

// ---------------- C. 前重子标度分层 ----------------
const ActScale = ({f}) => {
  const h = f - ACT_C;
  const curveP = easeOutCubic(progress(h, 50, 700));
  const stairs = [0, 1, 2, 3, 4];
  const ladderIn = easeOutCubic(progress(h, 620, 1150));
  return (
    <AbsoluteFill>
      <Head f={h} kicker="06 · 发生学 ⑪ → ⑭ · 标度分层" title="差异的源头，从数量搬上**标度阶梯**。" color={C.teal} />
      <div style={{position: 'absolute', left: 104, top: 292, width: 690, height: 570}}>
        <Panel style={{left: 0, top: 0, width: 690, height: 570}}>
          <svg width={690} height={570} viewBox="0 0 690 570">
            <text x={34} y={46} fontFamily={FONT_ZH} fontSize={27} fontWeight={800} fill={C.ink}>单靠数量：增长会饱和</text>
            <line x1={78} y1={480} x2={626} y2={480} stroke={C.ink} strokeWidth={2.5} opacity={0.5} />
            <line x1={78} y1={480} x2={78} y2={92} stroke={C.ink} strokeWidth={2.5} opacity={0.5} />
            <line x1={78} y1={210} x2={626} y2={210} stroke={C.orange} strokeWidth={2.5} strokeDasharray="8 8" opacity={0.6} />
            <text x={626} y={196} textAnchor="end" fontFamily={FONT_ZH} fontSize={22} fill={C.orange}>扩大化的上界</text>
            <path
              d={(() => {
                let d = '';
                for (let i = 0; i <= 80; i++) {
                  const x = 78 + (548 * i) / 80;
                  const t = i / 80;
                  const y = 480 - 300 * (1 / (1 + Math.exp(-7 * (t * curveP - 0.5)))) * curveP;
                  d += `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)} `;
                }
                return d;
              })()}
              fill="none"
              stroke={C.orange}
              strokeWidth={7}
              strokeLinecap="round"
            />
            {Array.from({length: 12}).map((_, i) => {
              const t = i / 11;
              const y = 472 - 18 * t;
              const x = 110 + t * 500 + (i % 3) * 12;
              const p = easeOutCubic(progress(h, 80 + i * 42, 150 + i * 42));
              return <circle key={i} cx={x} cy={y} r={11} fill={C.orange} opacity={0.28 + 0.55 * p} />;
            })}
            <text x={352} y={534} textAnchor="middle" fontFamily={FONT_ZH} fontSize={23} fill={C.ink2}>原初子数量扩大 → 环秩与模式有限 → 危机化</text>
          </svg>
        </Panel>
      </div>

      <div style={{position: 'absolute', left: 816, top: 476, width: 180, height: 120}}>
        <svg width={180} height={120} viewBox="0 0 180 120">
          <path d="M 8 60 L 140 60" stroke={C.ink2} strokeWidth={5} strokeLinecap="round" strokeDasharray="12 10" strokeDashoffset={(-h * 2) % 44} />
          <path d="M 130 42 L 154 60 L 130 78" fill="none" stroke={C.ink2} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div style={{position: 'absolute', left: 0, top: -38, width: 180, textAlign: 'center', fontFamily: FONT_ZH, fontSize: 24, fontWeight: 800, color: C.teal}}>前重子中介</div>
      </div>

      <div style={{position: 'absolute', left: 1006, top: 292, width: 810, height: 570}}>
        <Panel style={{left: 0, top: 0, width: 810, height: 570}}>
          <svg width={810} height={570} viewBox="0 0 810 570">
            <text x={34} y={46} fontFamily={FONT_ZH} fontSize={27} fontWeight={800} fill={C.ink}>标度分层：把差异重新拉开</text>
            <line x1={78} y1={488} x2={742} y2={488} stroke={C.ink} strokeWidth={2.5} opacity={0.5} />
            <line x1={78} y1={488} x2={78} y2={100} stroke={C.ink} strokeWidth={2.5} opacity={0.5} />
            <text x={62} y={112} textAnchor="end" fontFamily={FONT_ZH} fontSize={22} fill={C.teal}>高</text>
            <text x={62} y={482} textAnchor="end" fontFamily={FONT_ZH} fontSize={22} fill={C.teal}>低</text>
            {stairs.map(i => {
              const pin = easeOutCubic(progress(h, 620 + i * 110, 700 + i * 110));
              const x = 118 + i * 122;
              const baseY = 488;
              const topY = 452 - i * 70;
              const hgt = (baseY - topY) * pin;
              return (
                <g key={i} opacity={0.35 + 0.65 * pin}>
                  <rect x={x} y={baseY - hgt} width={96} height={hgt} rx={12} fill={i % 2 ? C.teal : C.blue} opacity={0.78} />
                  <rect x={x - 4} y={baseY - hgt - 10} width={104} height={14} rx={7} fill={C.teal} />
                  <text x={x + 48} y={baseY + 34} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fill={C.ink2}>标度 {i + 1}</text>
                  {/* rising wave mark */}
                  <path d={`M ${x + 12} ${baseY - hgt - 22} q 18 -26 36 0 t 36 0`} fill="none" stroke={C.teal} strokeWidth={3} opacity={0.55 * ladderIn} />
                </g>
              );
            })}
            <path d="M 170 400 C 320 330, 520 220, 690 146" fill="none" stroke={C.teal} strokeWidth={5} strokeLinecap="round" strokeDasharray="12 12" strokeDashoffset={(-h * 1.5) % 48} opacity={0.65 * ladderIn} />
            <text x={410} y={542} textAnchor="middle" fontFamily={FONT_ZH} fontSize={23} fill={C.ink2}>数量空间撞顶以后，差异迁到更高的标度层</text>
          </svg>
        </Panel>
      </div>

      <div style={{position: 'absolute', left: 104, top: 888, width: 1712, display: 'flex', alignItems: 'center', gap: 18}}>
        <Tag f={h} start={940} color={C.teal} size={24} rotate={-1.2}>差异源转换：数量 → 标度</Tag>
        <span style={{fontFamily: FONT_ZH, fontSize: 30, fontWeight: 700, color: C.ink2, opacity: easeOutCubic(progress(h, 1000, 1080))}}>
          以维持差异增长率为正 —— 第 ⑪–⑭ 阶的构造读法
        </span>
      </div>
      <Footnote>第⑪–⑭阶构造读法：前重子中介把差异源从原初子数量转到标度分层，以维持差异增长率为正 · 标度分层的定量与机制未闭合</Footnote>
    </AbsoluteFill>
  );
};

// ---------------- D. 时空暴涨 ----------------
const ActInflation = ({f}) => {
  const h = f - ACT_D;
  const pulse = (a, b) => smooth(h, a, b);
  const p1 = pulse(360, 620);
  const p2 = pulse(1040, 1320);
  const p3 = pulse(1700, 2000);
  const grow = 1 + 0.17 * easeOutBack(p1) + 0.20 * easeOutBack(p2) + 0.24 * easeOutBack(p3);
  const grid = [];
  for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) grid.push({r, c});
  const pulseMeta = [
    {at: 360, label: '① U(1)', col: C.orange},
    {at: 1040, label: '② SU(2)', col: C.blue},
    {at: 1700, label: '③ SU(3)', col: C.teal},
  ];
  return (
    <AbsoluteFill>
      <Head f={h} kicker="06 · 发生学 ⑭ → ⑯ · 三次暴涨" title="标度一动，时空接连**暴涨**。" color={C.violet} />
      <div style={{position: 'absolute', left: 104, top: 292, width: 924, height: 560}}>
        <Panel style={{left: 0, top: 0, width: 924, height: 560, overflow: 'hidden'}}>
          <svg width={924} height={560} viewBox="0 0 924 560">
            <g transform={`translate(462, 280) scale(${grow.toFixed(4)})`}>
              {Array.from({length: 7}).map((_, i) => (
                <line key={`v${i}`} x1={-180 + i * 60} y1={-150} x2={-180 + i * 60} y2={150} stroke="rgba(36,80,240,0.28)" strokeWidth={2.5} />
              ))}
              {Array.from({length: 6}).map((_, i) => (
                <line key={`h${i}`} x1={-180} y1={-150 + i * 60} x2={180} y2={-150 + i * 60} stroke="rgba(36,80,240,0.28)" strokeWidth={2.5} />
              ))}
              {grid.map((g, i) => {
                const x = -180 + g.c * 60;
                const y = -150 + g.r * 60;
                const near = Math.abs(x) < 130 && Math.abs(y) < 130;
                return <circle key={i} cx={x} cy={y} r={near ? 6.5 : 4.5} fill={i % 7 === 0 ? C.violet : C.blue} opacity={0.5 + 0.4 * Math.sin(h / 16 + i * 0.3)} />;
              })}
              <circle cx={0} cy={0} r={18 + 4 * Math.sin(h / 10)} fill={C.violet} opacity={0.85} />
            </g>
            {pulseMeta.map((p, i) => {
              const q = easeOutCubic(progress(h, p.at, p.at + 80));
              return (
                <g key={i} opacity={q * (1 - easeOutCubic(progress(h, p.at + 340, p.at + 420)) * 0.65)}>
                  {[0, 1, 2].map(k => {
                    const t = ((h - p.at + k * 24) % 96) / 96;
                    return <circle key={k} cx={462} cy={280} r={120 + t * 300} fill="none" stroke={p.col} strokeWidth={5} opacity={(1 - t) * 0.55} />;
                  })}
                </g>
              );
            })}
            <text x={44} y={526} fontFamily={FONT_ZH} fontSize={23} fill={C.mute}>时空格点只作示意 · 非按比例</text>
          </svg>
        </Panel>
      </div>

      <div style={{position: 'absolute', left: 1074, top: 300, width: 742}}>
        <svg width={742} height={290} viewBox="0 0 742 290">
          <line x1={46} y1={246} x2={708} y2={246} stroke={C.ink} strokeWidth={2.5} opacity={0.5} />
          <line x1={46} y1={246} x2={46} y2={32} stroke={C.ink} strokeWidth={2.5} opacity={0.5} />
          <path d="M 56 232 C 220 224, 360 190, 492 120 S 640 56, 694 44" fill="none" stroke={C.violet} strokeWidth={7} strokeLinecap="round" />
          {[0, 1, 2].map(i => {
            const x = [250, 438, 604][i];
            const y = [212, 150, 76][i];
            const q = easeOutBack(progress(h, [360, 1040, 1700][i], [430, 1110, 1770][i]));
            return (
              <g key={i} opacity={q}>
                <circle cx={x} cy={y} r={12} fill={C.violet} />
                <line x1={x} y1={y - 12} x2={x} y2={y - 72} stroke={C.violet} strokeWidth={3} strokeDasharray="6 6" />
                <text x={x} y={y - 82} textAnchor="middle" fontFamily={FONT_ZH} fontSize={23} fontWeight={800} fill={C.violet}>{['暴涨①', '暴涨②', '暴涨③'][i]}</text>
              </g>
            );
          })}
          <text x={60} y={30} fontFamily={FONT_ZH} fontSize={23} fill={C.ink2}>标度因子 a(t) 示意</text>
          <text x={694} y={278} textAnchor="end" fontFamily={FONT_ZH} fontSize={22} fill={C.mute}>时间 →</text>
        </svg>
        <div style={{marginTop: 14, fontFamily: FONT_ZH, fontSize: 32, fontWeight: 800, color: C.ink, lineHeight: 1.5}}>
          三次脉冲，三次把标度重新拉开。
        </div>
        <div style={{marginTop: 14, fontFamily: FONT_ZH, fontSize: 27, color: C.ink2, lineHeight: 1.6}}>
          前重子自组织 → 重组实现 → 时空进入平凡极限；<br />
          规范扇区在三次暴涨中依次重组。
        </div>
      </div>

      <div style={{position: 'absolute', left: 1074, top: 798, width: 742, display: 'flex', gap: 14, alignItems: 'center'}}>
        {[
          {t: '① U(1)', c: C.orange, at: 420},
          {t: '② SU(2)', c: C.blue, at: 1100},
          {t: '③ SU(3)', c: C.teal, at: 1760},
        ].map(x => (
          <Tag key={x.t} f={h} start={x.at} color={x.c} size={25} rotate={-1.2}>{x.t}</Tag>
        ))}
        <Tag f={h} start={2050} color={C.gold} size={23} rotate={1}>发生学位置登记 · 未闭合</Tag>
      </div>
      <Footnote>三次暴涨是发生学位置登记（§14–§16），定量机制与实现未闭合 · 图中格点、曲线只作示意，非按比例 · 标度层级数值未给</Footnote>
    </AbsoluteFill>
  );
};

// ---------------- E. 正反不对称 ← 时空相变不对称 ----------------
const ActAsymmetry = ({f}) => {
  const h = f - ACT_E;
  const pairs = [0, 1, 2, 3, 4, 5];
  const spawn = i => smooth(h, 120 + i * 110, 420 + i * 110);
  const sweep = easeInOutCubic(progress(h, 860, 1720));
  const sweepX = 130 + sweep * 800;
  const after = smooth(h, 1620, 2020);
  const capOut = 1 - easeOutCubic(progress(h, 1680, 1760));
  const resIn = easeOutCubic(progress(h, 1760, 1860));
  const survivors = [0, 1, 2, 3, 4]; // 示意：多数物质留下
  const tilt = lerp(0, 9, after);
  const matterCount = 6;
  return (
    <AbsoluteFill>
      <Head f={h} kicker="06 · 发生学 · 正反不对称" title="正反不对称，来自时空相变的**不对称**。" color={C.violet} />
      <svg width={1712} height={610} viewBox="0 0 1712 610" style={{position: 'absolute', left: 104, top: 286}}>
        {/* vacuum membrane */}
        <path d="M 40 380 C 360 352, 680 404, 1010 374 S 1540 338, 1680 376" fill="none" stroke={C.ink2} strokeWidth={3.5} opacity={0.28} />
        {Array.from({length: 14}).map((_, i) => (
          <circle key={i} cx={70 + i * 122} cy={394 + 10 * Math.sin(h / 20 + i)} r={4} fill={C.ink2} opacity={0.24} />
        ))}
        {/* phase boundary */}
        <g opacity={sweep > 0 && sweep < 1 ? 1 : after > 0 ? 0.22 : 0}>
          <rect x={sweepX - 18} y={64} width={36} height={330} fill="url(#wallGrad)" rx={12} opacity={0.8} />
          <line x1={sweepX} y1={54} x2={sweepX} y2={390} stroke={C.violet} strokeWidth={4} strokeDasharray="12 10" strokeDashoffset={-h * 2} />
          <path d={`M ${sweepX + 32} 236 l 44 -22 l 0 44 z`} fill={C.violet} opacity={0.7} />
          <text x={sweepX} y={440} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fontWeight={800} fill={C.violet}>时空相变边界 →</text>
          <defs>
            <linearGradient id="wallGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={C.violet} stopOpacity="0.06" />
              <stop offset="100%" stopColor={C.violet} stopOpacity="0.36" />
            </linearGradient>
          </defs>
        </g>

        {/* pairs */}
        {pairs.map(i => {
          const x = 150 + i * 198;
          const p = spawn(i);
          const y = 232 + 14 * Math.sin(h / 18 + i * 1.2);
          const passed = x < sweepX - 30;
          const antiAlive = !passed || i >= 4; // 边界扫过后只剩少数反粒子（示意）
          const matterAlive = true;
          const antiColor = C.violet;
          const mat = survivors.includes(i) ? 1 : 0;
          return (
            <g key={i} opacity={p}>
              {/* pair flash */}
              <circle cx={x} cy={y} r={34 + 14 * Math.sin(h / 12 + i)} fill={C.goldSoft} opacity={0.3 + 0.25 * Math.sin(h / 14 + i)} />
              {/* matter particle */}
              <g transform={`translate(${x - 44}, ${y + 4 * after})`} opacity={matterAlive ? 1 : 0}>
                <circle cx={0} cy={0} r={35} fill={C.paperHi} stroke={C.orange} strokeWidth={5} />
                <circle cx={0} cy={0} r={25} fill={C.orange} />
                <text x={0} y={11} textAnchor="middle" fontFamily={FONT_MATH} fontSize={34} fontWeight={700} fill={C.white}>+</text>
              </g>
              {/* antimatter particle */}
              <g transform={`translate(${x + 46}, ${y - 4 * after + (1 - antiAlive) * 12})`} opacity={antiAlive ? (passed ? 1 - after : 1) : 0}>
                <circle cx={0} cy={0} r={35} fill={C.paperHi} stroke={antiColor} strokeWidth={5} />
                <circle cx={0} cy={0} r={25} fill={antiColor} />
                <text x={0} y={6} textAnchor="middle" fontFamily={FONT_MATH} fontSize={36} fontWeight={700} fill={C.white}>−</text>
              </g>
              {passed && antiAlive && after > 0.2 ? (
                <g opacity={after * 0.9}>
                  <path d={`M ${x + 10} ${y - 48} l 26 0 m -13 -13 l 0 26`} stroke={C.gold} strokeWidth={5} strokeLinecap="round" />
                  <circle cx={x + 46} cy={y} r={44} fill="none" stroke={C.gold} strokeWidth={3} opacity={0.5} />
                </g>
              ) : null}
            </g>
          );
        })}

        {/* balance scale */}
        <g transform="translate(1500, 106)" opacity={spawn(0)}>
          <line x1={0} y1={0} x2={0} y2={106} stroke={C.ink} strokeWidth={4} />
          <g transform={`rotate(${-tilt})`}>
            <line x1={-144} y1={0} x2={144} y2={0} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
            <line x1={-144} y1={0} x2={-144} y2={44} stroke={C.ink2} strokeWidth={2.5} />
            <line x1={144} y1={0} x2={144} y2={44} stroke={C.ink2} strokeWidth={2.5} />
            <path d="M -186 44 L -102 44 L -118 78 L -170 78 Z" fill={C.orange} opacity={0.85} />
            <path d="M 102 44 L 186 44 L 170 78 L 118 78 Z" fill={C.violet} opacity={0.82} />
          </g>
          <circle cx={0} cy={0} r={12} fill={C.ink} />
          <text x={-144} y={128} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fontWeight={800} fill={C.orange}>物质</text>
          <text x={144} y={128} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fontWeight={800} fill={C.violet}>反物质</text>
          <text x={0} y={178} textAnchor="middle" fontFamily={FONT_ZH} fontSize={26} fontWeight={800} fill={C.ink} opacity={1 - after * 0.3}>
            {after < 0.25 ? 'N物质 = N反物质' : 'N物质 > N反物质'}
          </text>
        </g>

        {/* sweep phase captions */}
        <g opacity={capOut}>
          <text x={856} y={36} textAnchor="middle" fontFamily={FONT_ZH} fontSize={30} fontWeight={800} fill={C.ink2}>
            {h < 860 ? '① 真空涨落成对激发：正反一样多' : '② 时空相变扫过：反物质被偏置湮灭，物质留下'}
          </text>
        </g>
        <g opacity={resIn}>
          <rect x={390} y={10} width={934} height={76} rx={22} fill={C.paperHi} stroke={C.violet} strokeWidth={3} />
          <text x={856} y={60} textAnchor="middle" fontFamily={FONT_ZH} fontSize={35} fontWeight={800} fill={C.violet}>残留差：N物质 − N反物质 &gt; 0</text>
        </g>
      </svg>

      <div style={{position: 'absolute', left: 104, top: 848, width: 1712, display: 'flex', alignItems: 'center', gap: 20}}>
        <Tag f={h} start={600} color={C.violet} size={25} rotate={-1.2}>构造示意 · 待推</Tag>
        <span style={{fontFamily: FONT_ZH, fontSize: 30, fontWeight: 800, color: C.ink2, opacity: easeOutCubic(progress(h, 650, 730))}}>
          相变本身不对称 → 正反前重子留下差额（读法示意）
        </span>
      </div>
      <Footnote>正反前重子不对称在 CQM 中未闭合 · 本幕只示意“时空相变不对称 → 正反不对称”的构造读法，不是已证机制 · 不给出数值</Footnote>
    </AbsoluteFill>
  );
};

const Sub = ({f, a, b, children}) => (
  <AbsoluteFill
    style={{
      opacity: a === 0
        ? 1 - easeOutCubic(progress(f, b - 16, b))
        : Math.min(
            0.5 + 0.5 * easeOutCubic(progress(f, a, a + 16)),
            1 - easeOutCubic(progress(f, b - 16, b)),
          ),
    }}
  >
    {children}
  </AbsoluteFill>
);

export const GenesisScene = ({frame}) => {
  const f = frame;
  return (
    <AbsoluteFill>
      {f < ACT_B ? <Sub f={f} a={0} b={ACT_B}><ActOrigin f={f} /></Sub> : null}
      {f >= ACT_B && f < ACT_C ? <Sub f={f} a={ACT_B} b={ACT_C}><ActPrebaryon f={f} /></Sub> : null}
      {f >= ACT_C && f < ACT_D ? <Sub f={f} a={ACT_C} b={ACT_D}><ActScale f={f} /></Sub> : null}
      {f >= ACT_D && f < ACT_E ? <Sub f={f} a={ACT_D} b={ACT_E}><ActInflation f={f} /></Sub> : null}
      {f >= ACT_E ? <Sub f={f} a={ACT_E} b={TOTAL + 40}><ActAsymmetry f={f} /></Sub> : null}
    </AbsoluteFill>
  );
};