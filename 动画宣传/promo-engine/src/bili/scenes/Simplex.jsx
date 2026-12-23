import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_MONO} from '../theme';
import {clamp01, progress, easeOutCubic, easeOutQuint, easeInOutCubic, enter, beat, beatStyle, lerp} from '../anim';
import {Footnote, Panel, Kicker, M} from '../components';
import {KineticText, Tag} from '../vibe';

const CX = 470;
const CY = 330;
const R = 190;

const NAMES = ['产', '持', '收', '支', '余'];
const COLORS = [C.orange, C.gold, C.blue, C.teal, C.violet];
const HARD = [C.orange, C.gold, C.blue, C.teal, C.violet];

const VERT = NAMES.map((_, i) => {
  const a = (-90 + i * 72) * (Math.PI / 180);
  return {x: CX + R * Math.cos(a), y: CY + R * Math.sin(a), a};
});

const SIMPLE = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
];
const COMPOSITE = [
  [0, 2],
  [0, 3],
  [0, 4],
  [1, 3],
  [1, 4],
  [2, 4],
];

const edgeLen = (i, j) => {
  const a = VERT[i];
  const b = VERT[j];
  return Math.hypot(a.x - b.x, a.y - b.y);
};

const MAT = [
  [2, -1, 0, 0],
  [-1, 2, -1, 0],
  [0, -1, 2, -1],
  [0, 0, -1, 2],
];

// 05 · 从账本到几何（222–282 s）：前 33 s 保留旧节奏；后 27 s 深化为谱与载体
const SimplexSceneOld = ({frame, duration}) => {
  const f = frame;
  const breathe = 1 + 0.024 * Math.sin(f / 34);
  const vertexIn = i => easeOutQuint(progress(f, -28 + i * 11, 18 + i * 11));

  // 每个简单根边与复合根边的绘制进度
  const simpleP = i => easeOutCubic(progress(f, 70 + i * 26, 150 + i * 26));
  const compP = i => easeOutCubic(progress(f, 190 + i * 16, 260 + i * 16));

  // 简单根 α 标签位置：边的中点向外推
  const simpleLabelPos = i => {
    const [a, b] = SIMPLE[i];
    const mid = {x: (VERT[a].x + VERT[b].x) / 2, y: (VERT[a].y + VERT[b].y) / 2};
    const nx = mid.x - CX;
    const ny = mid.y - CY;
    const mag = Math.hypot(nx, ny) || 1;
    return {x: mid.x + (nx / mag) * 34, y: mid.y + (ny / mag) * 34};
  };

  // 矩阵逐格出现
  const cellIn = idx => {
    const r = Math.floor(idx / 4);
    const c = idx % 4;
    return easeOutCubic(progress(f, 240 + (r + c) * 10, 288 + (r + c) * 10));
  };

  const notesIn = enter(f, 520, 28, 22);
  const statsIn = enter(f, 430, 24, 16);

  return (
    <AbsoluteFill style={{fontFamily: FONT_ZH, color: C.ink}}>
      {/* 左侧标题 */}
      <div style={{position: 'absolute', left: 104, top: 148, width: 850}}>
        <Kicker color={C.violet} style={{marginBottom: 12}}>配对几何 · 正四单纯形</Kicker>
        <div style={{fontSize: 68, fontWeight: 700, lineHeight: 1.12, letterSpacing: '0.01em', ...enter(f, -20, 24, 24)}}>
          五个通道，十个配对。
        </div>
        <div style={{fontSize: 34, color: C.ink2, marginTop: 16, letterSpacing: '0.02em', ...enter(f, -8, 24, 18)}}>
          十对通道 ＝ 十条边 ＝ <span style={{fontFamily: FONT_MATH, fontSize: 37, color: C.violet}}>A₄</span> 的十个正根
        </div>
      </div>

      {/* 左侧：五顶点完全图（正四单纯形的二维投影示意） */}
      <svg width={980} height={700} viewBox="0 0 980 700" style={{position: 'absolute', left: 64, top: 330, overflow: 'visible'}}>
        {/* 外围椭圆虚线轨道与沿轨道运行的光点（避开顶点文字与下方图例） */}
        <g opacity={easeOutCubic(progress(f, 20, 90))}>
          <ellipse
            cx={CX}
            cy={CY}
            rx={350}
            ry={212}
            fill="none"
            stroke={C.violet}
            strokeWidth={2.4}
            strokeDasharray="3 14"
            strokeDashoffset={(-f * 0.55).toFixed(2)}
            opacity={0.34}
          />
          <ellipse
            cx={CX}
            cy={CY}
            rx={384}
            ry={226}
            fill="none"
            stroke={C.ink}
            strokeWidth={1.6}
            strokeDasharray="2 22"
            strokeDashoffset={(f * 0.4).toFixed(2)}
            opacity={0.18}
          />
          {[0, 1].map(k => {
            const a = (f / 96) % (Math.PI * 2) + k * Math.PI;
            const ox = CX + 350 * Math.cos(a);
            const oy = CY + 212 * Math.sin(a);
            const col = k === 0 ? C.violet : C.teal;
            return (
              <g key={k}>
                <circle cx={ox} cy={oy} r={19} fill={col} opacity={0.2} />
                <circle cx={ox} cy={oy} r={9} fill={col} opacity={0.9} />
              </g>
            );
          })}
        </g>
        <g transform={`translate(${CX},${CY}) scale(${breathe.toFixed(4)}) translate(${-CX},${-CY})`}>
          {/* 复合根：六条对角线（细线） */}
          {COMPOSITE.map(([a, b], i) => {
            const p = compP(i);
            const len = edgeLen(a, b);
            return (
              <line
                key={`c${i}`}
                x1={VERT[a].x}
                y1={VERT[a].y}
                x2={VERT[b].x}
                y2={VERT[b].y}
                stroke={C.ink}
                strokeWidth={2.4}
                opacity={0.44 * p}
                strokeDasharray={p < 1 ? `${len} ${len}` : undefined}
                strokeDashoffset={p < 1 ? len * (1 - p) : 0}
                strokeLinecap="round"
              />
            );
          })}

          {/* 简单根：四条相邻通道的边（粗线） */}
          {SIMPLE.map(([a, b], i) => {
            const p = simpleP(i);
            const len = edgeLen(a, b);
            return (
              <line
                key={`s${i}`}
                x1={VERT[a].x}
                y1={VERT[a].y}
                x2={VERT[b].x}
                y2={VERT[b].y}
                stroke={C.ink}
                strokeWidth={5.5}
                opacity={0.9}
                strokeDasharray={p < 1 ? `${len} ${len}` : undefined}
                strokeDashoffset={p < 1 ? len * (1 - p) : 0}
                strokeLinecap="round"
              />
            );
          })}

          {/* 脉冲光点沿十条边循环流动（光晕 + 核心） */}
          {[...SIMPLE, ...COMPOSITE].map(([a, b], i) => {
            const t = (((f / 100 + i * 0.137) % 1) + 1) % 1;
            const x = lerp(VERT[a].x, VERT[b].x, t);
            const y = lerp(VERT[a].y, VERT[b].y, t);
            const op = Math.sin(Math.PI * t) * 0.82;
            return (
              <g key={`p${i}`}>
                <circle cx={x} cy={y} r={15} fill={COLORS[a]} opacity={op * 0.26} />
                <circle cx={x} cy={y} r={6.5} fill={COLORS[a]} opacity={op} />
              </g>
            );
          })}

          {/* 顶点与通道标签 */}
          {VERT.map((v, i) => {
            const st = vertexIn(i);
            const lx = CX + (R + 60) * Math.cos(v.a);
            const ly = CY + (R + 60) * Math.sin(v.a);
            return (
              <g key={i} opacity={st}>
                <circle cx={v.x} cy={v.y} r={40 + 9 * Math.sin(f / 24 + i * 1.1)} fill="none" stroke={COLORS[i]} strokeWidth={4} opacity={0.32} />
                <circle cx={v.x} cy={v.y} r={lerp(16, 27, st)} fill={COLORS[i]} stroke={C.ink} strokeWidth={4} />
                <circle cx={v.x} cy={v.y} r={7} fill={C.paperHi} opacity={0.85} />
                <text
                  x={lx}
                  y={ly + 13}
                  textAnchor="middle"
                  fontFamily={FONT_ZH}
                  fontSize={40}
                  fontWeight={700}
                  fill={C.ink}
                >
                  {NAMES[i]}
                </text>
              </g>
            );
          })}

          {/* 简单根 α₁–α₄ 标签 */}
          {SIMPLE.map((_, i) => {
            const {x, y} = simpleLabelPos(i);
            const op = easeOutCubic(progress(f, 420 + i * 18, 470 + i * 18));
            return (
              <text
                key={`a${i}`}
                x={x}
                y={y + 9}
                textAnchor="middle"
                fontFamily={FONT_MATH}
                fontStyle="italic"
                fontSize={31}
                fill={C.ink2}
                opacity={op}
              >
                α{sub(i + 1)}
              </text>
            );
          })}
        </g>
      </svg>

      <div style={{position: 'absolute', left: 104, top: 932, width: 860, display: 'flex', gap: 18, alignItems: 'center', fontSize: 25, color: C.mute, opacity: easeOutCubic(progress(f, 420, 480))}}>
        <span>二维投影示意</span>
        <span style={{width: 26, height: 2, background: C.ink, opacity: 0.35}} />
        <span>粗边：4 个单根　·　细边：6 个复合根</span>
      </div>

      {/* 右侧：嘉当矩阵与限定 */}
      <Panel style={{left: 992, top: 156, width: 818, height: 786, transform: `translateY(${(Math.sin(f / 68) * 4).toFixed(2)}px)`}}>
        <div style={{position: 'absolute', inset: 0, padding: '24px 36px'}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 16}}>
            <span style={{fontSize: 38, fontWeight: 700, letterSpacing: '0.02em'}}>嘉当矩阵</span>
            <span style={{fontFamily: FONT_MATH, fontSize: 52, fontStyle: 'italic'}}>C₄</span>
          </div>
          <div style={{fontSize: 26, color: C.mute, marginTop: 4}}>按通道次序 产 → 持 → 收 → 支 → 余 取四条简单根</div>

          <div style={{position: 'relative', width: 660, height: 336, margin: '8px auto 0'}}>
            <span style={{position: 'absolute', left: 84, top: 152, fontFamily: FONT_MATH, fontSize: 52, fontStyle: 'italic'}}>C₄</span>
            <span style={{position: 'absolute', left: 180, top: 156, fontFamily: FONT_MATH, fontSize: 44}}>=</span>
            {/* 左括号 */}
            <div style={{position: 'absolute', left: 250, top: 28, bottom: 28, width: 4, background: C.ink}} />
            <div style={{position: 'absolute', left: 250, top: 28, width: 26, height: 4, background: C.ink}} />
            <div style={{position: 'absolute', left: 250, bottom: 28, width: 26, height: 4, background: C.ink}} />
            {/* 右括号 */}
            <div style={{position: 'absolute', right: 40, top: 28, bottom: 28, width: 4, background: C.ink}} />
            <div style={{position: 'absolute', right: 40, top: 28, width: 26, height: 4, background: C.ink}} />
            <div style={{position: 'absolute', right: 40, bottom: 28, width: 26, height: 4, background: C.ink}} />

            <div style={{position: 'absolute', left: 278, top: 46, display: 'grid', gridTemplateColumns: 'repeat(4, 68px)', gridAutoRows: '68px', gap: 7}}>
              {MAT.flatMap((row, r) =>
                row.map((val, c) => {
                  const idx = r * 4 + c;
                  const p = cellIn(idx);
                  const diag = r === c;
                  const neg = !diag && val === -1;
                  return (
                    <div
                      key={idx}
                      style={{
                        width: 68,
                        height: 68,
                        borderRadius: 12,
                        background: diag ? C.blueSoft : neg ? C.orangeSoft : 'transparent',
                        border: diag ? `2px solid ${C.blue}` : neg ? `2px solid ${C.orange}` : '1px solid rgba(19,22,28,0.14)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: FONT_MATH,
                        fontSize: 43,
                        color: diag ? C.ink : neg ? C.ink : 'rgba(19,22,28,0.3)',
                        opacity: p,
                        transform: `scale(${lerp(0.82, 1, p).toFixed(3)})`,
                      }}
                    >
                      {val}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28, fontSize: 34, marginTop: 2, ...statsIn}}>
            <span style={{fontFamily: FONT_MATH}}>rank = 4</span>
            <span style={{width: 2, height: 28, background: C.rule}} />
            <span style={{fontFamily: FONT_MATH, color: C.orange, fontWeight: 700}}>det C₄ = 5</span>
            <span style={{width: 2, height: 28, background: C.rule}} />
            <span>Weyl 群 <span style={{fontFamily: FONT_MATH, fontSize: 36}}>S₅</span></span>
          </div>
          <div style={{textAlign: 'center', fontFamily: FONT_MATH, fontSize: 31, color: C.ink2, marginTop: 12, ...enter(f, 470, 22, 12)}}>
            spec(C₄) = {'{'} 4 sin²(kπ/10) : k = 1, 2, 3, 4 {'}'}
          </div>

          <div style={{height: 2, background: C.rule, margin: '18px 0 14px'}} />

          <div style={{fontSize: 27, lineHeight: 1.55, color: C.ink2, ...notesIn}}>
            <div>· 「正」来自五通道<span style={{color: C.ink, fontWeight: 700}}>等权正交内积</span>；</div>
            <div style={{paddingLeft: 22}}>余额恒等式只给仿射 4-单纯形。</div>
            <div>· 配对势取全十对、<span style={{fontFamily: FONT_MATH}}>C₄</span> 的物理读法：<span style={{color: C.orange, fontWeight: 700}}>未闭合</span>。</div>
            <div>· 通道 <span style={{fontFamily: FONT_MATH}}>A₄</span> 与物理节点的 <span style={{fontFamily: FONT_MATH}}>A₄</span> 骨架：同名，不同载体。</div>
          </div>
        </div>
      </Panel>

      <Footnote>五通道等权正交内积 + 两两配对下的几何恒等关系 · 等权与全配对为假设 · 与物理节点 A₄ 同名不同载体</Footnote>
    </AbsoluteFill>
  );
};

const C4 = [
  [2, -1, 0, 0],
  [-1, 2, -1, 0],
  [0, -1, 2, -1],
  [0, 0, -1, 2],
];
const SPEC = [1, 2, 3, 4].map(k => 4 * Math.pow(Math.sin((k * Math.PI) / 10), 2));

const SimplexExtA = ({h}) => {
  const pcx = 226;
  const pcy = 300;
  const pr = 126;
  const vtx = NAMES.map((_, i) => {
    const a = (-90 + i * 72) * (Math.PI / 180);
    return {x: pcx + pr * Math.cos(a), y: pcy + pr * Math.sin(a)};
  });
  const pairs = [];
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) pairs.push([i, j]);
  const pairP = progress(h, 20, 310);
  const matP = progress(h, 140, 380);
  const specP = progress(h, 320, 560);
  const scanX = 520 + 430 * ((h % 220) / 220);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 104, top: 128}}>
        <Kicker color={C.blue}>配对 → 内积 → 嘉当矩阵</Kicker>
      </div>
      <div style={{position: 'absolute', left: 104, top: 180, fontFamily: FONT_ZH, fontSize: 72, fontWeight: 800, color: C.ink}}>
        十个配对，长成 C₄。
      </div>
      <Panel style={{left: 104, top: 292, width: 1000, height: 592, overflow: 'hidden'}}>
        <svg width={1000} height={592} viewBox="0 0 1000 592">
          {pairs.map(([i, j], idx) => {
            const on = easeOutCubic(clamp01(pairP * 1.8 - idx * 0.08));
            const lit = pairP > idx / 10;
            return (
              <line key={`${i}-${j}`} x1={vtx[i].x} y1={vtx[i].y} x2={vtx[j].x} y2={vtx[j].y} stroke={lit ? COLORS[i] : 'rgba(19,22,28,0.22)'} strokeWidth={lit ? 4.5 : 2.5} opacity={0.35 + 0.55 * on} />
            );
          })}
          {vtx.map((v, i) => (
            <g key={i}>
              <circle cx={v.x} cy={v.y} r={27} fill={COLORS[i]} opacity={0.18} />
              <circle cx={v.x} cy={v.y} r={20} fill={COLORS[i]} stroke={C.ink} strokeWidth={2.5} />
              <text x={v.x} y={v.y + 56} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fontWeight={700} fill={C.ink}>{NAMES[i]}</text>
            </g>
          ))}
          <text x={pcx} y={562} textAnchor="middle" fontFamily={FONT_ZH} fontSize={23} fill={C.ink2}>五通道 · 十对配对</text>
          {/* 箭头 */}
          <g opacity={easeOutCubic(progress(h, 190, 280))}>
            <path d="M 378 300 L 452 300" stroke={C.ink2} strokeWidth={4} strokeLinecap="round" />
            <path d="M 438 286 L 454 300 L 438 314" fill="none" stroke={C.ink2} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
            <text x={416} y={276} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.ink2}>等权正交</text>
          </g>
          {/* 4×4 嘉当矩阵 */}
          <g opacity={easeOutCubic(progress(h, 170, 250))}>
            <text x={618} y={106} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fontWeight={700} fill={C.ink}>嘉当矩阵 C₄</text>
            {C4.map((row, r) =>
              row.map((val, c) => {
                const ap = easeOutCubic(clamp01(matP * 1.5 - (r + c) * 0.06));
                const cell = 58;
                const gx = 508 + c * (cell + 7);
                const gy = 132 + r * (cell + 7);
                const col = r === c ? C.blue : val === -1 ? C.orange : null;
                return (
                  <g key={`${r}-${c}`} opacity={ap}>
                    <rect x={gx} y={gy} width={cell} height={cell} rx={11} fill={col ? col : 'none'} opacity={col ? 0.14 : 0} stroke={col || 'rgba(19,22,28,0.16)'} strokeWidth={col ? 2.5 : 1.5} />
                    <text x={gx + cell / 2} y={gy + 40} textAnchor="middle" fontFamily={FONT_MATH} fontSize={37} fill={val === 0 ? 'rgba(19,22,28,0.28)' : C.ink}>
                      {val}
                    </text>
                  </g>
                );
              })
            )}
          </g>
          {/* 谱轴 */}
          <g opacity={easeOutCubic(progress(h, 300, 380))}>
            <line x1={520} y1={448} x2={950} y2={448} stroke="rgba(19,22,28,0.32)" strokeWidth={2.5} />
            {SPEC.map((val, i) => {
              const x = 520 + 430 * (val / 4);
              const ap = easeOutCubic(progress(h, 330 + i * 46, 390 + i * 46));
              return (
                <g key={i} opacity={ap}>
                  <circle cx={x} cy={448} r={13} fill={C.blue} />
                  <text x={x} y={414} textAnchor="middle" fontFamily={FONT_MONO} fontSize={21} fill={C.ink2}>{val.toFixed(2)}</text>
                  <text x={x} y={486} textAnchor="middle" fontFamily={FONT_ZH} fontSize={20} fill={C.mute}>k={i + 1}</text>
                </g>
              );
            })}
            <line x1={scanX} y1={430} x2={scanX} y2={466} stroke={C.orange} strokeWidth={3} opacity={0.6} />
          </g>
          <text x={500} y={548} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fill={C.ink2}>等权正交 + 全十对配对 → 谱落在 4 sin²(kπ/10)</text>
        </svg>
      </Panel>
      <div style={{position: 'absolute', left: 1160, top: 236, width: 656}}>
        <Kicker color={C.blue}>不是硬凑矩阵</Kicker>
        <div style={{marginTop: 18, fontFamily: FONT_ZH, fontWeight: 800, fontSize: 66, lineHeight: 1.22, color: C.ink}}>
          十个配对，<br />长成 C₄。
        </div>
        <div style={{width: 76, height: 7, background: C.blue, marginTop: 24, marginBottom: 22, borderRadius: 4}} />
        <div style={{fontFamily: FONT_ZH, fontSize: 29, lineHeight: 1.62, color: C.ink2}}>
          五通道等权正交内积，加上全部十对配对，才得到 C₄ 与它的谱；不是先写矩阵再补故事。
        </div>
        <div style={{marginTop: 22, padding: '14px 18px', borderRadius: 16, border: '2px solid rgba(19,22,28,0.16)', background: 'rgba(255,253,248,0.75)', fontFamily: FONT_ZH, fontSize: 22, lineHeight: 1.55, color: C.mute}}>
          等权与全配对为假设；C₄ 的物理读法：未闭合。
        </div>
      </div>
      <Footnote>几何恒等关系 · 等权正交内积与全配对为假设 · C₄ 的物理读法未闭合</Footnote>
    </AbsoluteFill>
  );
};

const SimplexExtB = ({h}) => {
  const t = h / 60;
  const left = NAMES.map((_, i) => {
    const a = (-90 + i * 72) * (Math.PI / 180) + 0.04 * Math.sin(t * 0.8);
    return {x: 250 + 130 * Math.cos(a), y: 300 + 130 * Math.sin(a)};
  });
  const right = Array.from({length: 5}).map((_, i) => {
    const a = (-90 + i * 72) * (Math.PI / 180) - 0.04 * Math.sin(t * 0.8);
    return {x: 748 + 130 * Math.cos(a), y: 300 + 130 * Math.sin(a)};
  });
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 104, top: 128}}>
        <Kicker color={C.violet}>同名，不同载体</Kicker>
      </div>
      <div style={{position: 'absolute', left: 104, top: 180, fontFamily: FONT_ZH, fontSize: 72, fontWeight: 800, color: C.ink}}>
        两个 A₄，不能混为一个。
      </div>
      <Panel style={{left: 104, top: 292, width: 1000, height: 592, overflow: 'hidden'}}>
        <svg width={1000} height={592} viewBox="0 0 1000 592">
          <line x1={500} y1={56} x2={500} y2={536} stroke="rgba(19,22,28,0.22)" strokeWidth={2.5} strokeDasharray="8 10" />
          <text x={250} y={62} textAnchor="middle" fontFamily={FONT_ZH} fontSize={27} fontWeight={700} fill={C.ink}>通道 A₄：配对几何</text>
          <text x={750} y={62} textAnchor="middle" fontFamily={FONT_ZH} fontSize={27} fontWeight={700} fill={C.ink}>物理节点 A₄：相变产物</text>
          {left.map((v, i) =>
            left.slice(i + 1).map((w, j) => (
              <line key={`l${i}-${j}`} x1={v.x} y1={v.y} x2={w.x} y2={w.y} stroke={COLORS[i]} strokeWidth={2.6} opacity={0.4} />
            ))
          )}
          {left.map((v, i) => (
            <g key={`lv${i}`}>
              <circle cx={v.x} cy={v.y} r={25} fill={COLORS[i]} opacity={0.16} />
              <circle cx={v.x} cy={v.y} r={18} fill={COLORS[i]} />
              <text x={v.x} y={v.y + 52} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fill={C.ink2}>{NAMES[i]}</text>
            </g>
          ))}
          <text x={250} y={512} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fill={C.mute}>五通道 · 五色 · 十对配对</text>
          {right.map((v, i) =>
            right.slice(i + 1).map((w, j) => (
              <line key={`r${i}-${j}`} x1={v.x} y1={v.y} x2={w.x} y2={w.y} stroke={C.orange} strokeWidth={2.6} opacity={0.55} />
            ))
          )}
          {right.map((v, i) => {
            const pulse = 1 + 0.06 * Math.sin(t * 2 + i);
            return (
              <g key={`rv${i}`}>
                <circle cx={v.x} cy={v.y} r={29 * pulse} fill={C.orange} opacity={0.14} />
                <circle cx={v.x} cy={v.y} r={18} fill={C.orange} stroke={C.ink} strokeWidth={2.5} />
              </g>
            );
          })}
          <text x={750} y={512} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fill={C.mute}>五顶点 · 同色 · 正四单纯形</text>
          <text x={500} y={300} textAnchor="middle" fontFamily={FONT_ZH} fontSize={50} fontWeight={800} fill={C.violet}>≠</text>
          <text x={500} y={346} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.violet}>同名</text>
          <rect x={308} y={538} width={384} height={42} rx={12} fill={C.violet} opacity={0.1} stroke={C.violet} strokeWidth={2} />
          <text x={500} y={567} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fill={C.violet}>共享组合结构，不等于同一物理对象</text>
        </svg>
      </Panel>
      <div style={{position: 'absolute', left: 1160, top: 236, width: 656}}>
        <Kicker color={C.violet}>语义边界</Kicker>
        <div style={{marginTop: 18, fontFamily: FONT_ZH, fontWeight: 800, fontSize: 62, lineHeight: 1.26, color: C.ink}}>
          通道 A₄ 是配对几何，<br />物理 A₄ 是相变产物。
        </div>
        <div style={{width: 76, height: 7, background: C.violet, marginTop: 22, marginBottom: 20, borderRadius: 4}} />
        <div style={{fontFamily: FONT_ZH, fontSize: 28, lineHeight: 1.62, color: C.ink2}}>
          五通道账本给出 A₄ 根系；原初子层的 A₄ 是正四单纯形网络。二者共享组合结构，不代表同一个物理载体。
        </div>
        <div style={{marginTop: 20, padding: '14px 18px', borderRadius: 16, border: '2px solid rgba(19,22,28,0.16)', background: 'rgba(255,253,248,0.75)', fontFamily: FONT_ZH, fontSize: 22, lineHeight: 1.55, color: C.mute}}>
          不得把通道单纯形直接当作时空单形；C₄ 的物理读法未闭合。
        </div>
      </div>
      <Footnote>同名不同载体 · 通道 A₄（配对几何）≠ 物理节点 A₄（正四单纯形）· 两者共享组合结构，不共享已证物理身份</Footnote>
    </AbsoluteFill>
  );
};

const SimplexExtC = ({h}) => {
  const t = h / 60;
  const p = easeInOutCubic(progress(h, 30, 190));
  const cx = 480;
  const cy = 290;
  const R = 185;
  const pts = Array.from({length: 5}).map((_, i) => {
    const a = -Math.PI / 2 + (i / 5) * Math.PI * 2 + t * 0.18;
    return {x: cx + R * Math.cos(a), y: cy + R * Math.sin(a)};
  });
  const chainX = i => 200 + i * 160;
  const chainY = 500;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 104, top: 128}}>
        <Kicker color={C.violet}>从账本到几何 · A₄ 根系</Kicker>
      </div>
      <div style={{position: 'absolute', left: 104, top: 178, width: 1712}}>
        <KineticText text="十个配对，收成**四个单根**。" f={h} start={6} size={64} weight={800} accent={C.violet} accentBg={C.violetSoft} stagger={2} />
      </div>
      <div style={{position: 'absolute', left: 104, top: 292, width: 1712, height: 640}}>
        <svg width={1712} height={640} viewBox="0 0 1712 640">
          {/* 左：完全图 K5（十条边） */}
          <g opacity={1 - 0.72 * p}>
            {pts.map((v, i) =>
              pts.slice(i + 1).map((w, j) => (
                <line key={`${i}-${j}`} x1={lerp(v.x, cx, p * 0.4)} y1={lerp(v.y, cy, p * 0.4)} x2={lerp(w.x, cx, p * 0.4)} y2={lerp(w.y, cy, p * 0.4)} stroke={[C.orange, C.gold, C.blue, C.teal, C.violet][i]} strokeWidth={3.2} opacity={0.5} />
              ))
            )}
            {pts.map((v, i) => (
              <g key={i}>
                <circle cx={lerp(v.x, cx, p * 0.4)} cy={lerp(v.y, cy, p * 0.4)} r={22 + 3 * Math.sin(t * 3 + i)} fill={[C.orange, C.gold, C.blue, C.teal, C.violet][i]} />
                <text x={lerp(v.x, cx, p * 0.4)} y={lerp(v.y, cy, p * 0.4) - 34} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fill={C.ink2}>{NAMES[i]}</text>
              </g>
            ))}
            <text x={cx} y={548} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fill={C.ink2}>五通道 · 十对配对（K₅ 完全图）</text>
          </g>
          {/* 右：折叠成 A4 Dynkin 链 */}
          <g opacity={p}>
            <rect x={1180} y={130} width={480} height={350} rx={26} fill="rgba(255,252,244,0.78)" stroke="rgba(19,22,28,0.5)" strokeWidth={2.5} />
            <text x={1420} y={184} textAnchor="middle" fontFamily={FONT_ZH} fontSize={26} fontWeight={700} fill={C.ink}>A₄ 根系 · 单根链</text>
            {[0, 1, 2, 3, 4].map((_, i) => {
              const x = 1260 + i * 80;
              return (
                <g key={i}>
                  {i < 4 ? <line x1={x + 20} y1={310} x2={x + 60} y2={310} stroke={C.violet} strokeWidth={6} strokeLinecap="round" /> : null}
                  <circle cx={x} cy={310} r={22 + 3 * Math.sin(t * 3 + i)} fill={i === 0 || i === 4 ? C.paperHi : C.violet} stroke={C.violet} strokeWidth={5} />
                  <text x={x} y={370} textAnchor="middle" fontFamily={FONT_MATH} fontSize={24} fill={C.violet}>α{i + 1}</text>
                </g>
              );
            })}
            <text x={1420} y={440} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fill={C.mute}>4 个单根 → A₄ 根系 · 配对几何</text>
          </g>
        </svg>
      </div>
      <div style={{position: 'absolute', left: 104, top: 900, width: 1712, display: 'flex', gap: 18, alignItems: 'center'}}>
        <Tag f={h} start={170} color={C.violet} rotate={-1.5} size={26}>10 对配对 → 4 个单根</Tag>
        <span style={{fontFamily: FONT_ZH, fontSize: 27, color: C.ink2, opacity: easeOutCubic(progress(h, 205, 255))}}>通道 A₄ 是配对几何，不是物理 A₄</span>
      </div>
      <Footnote>同名不同载体 · 通道 A₄（配对几何）≠ 物理节点 A₄（正四单纯形）· C₄ 的物理读法未闭合</Footnote>
    </AbsoluteFill>
  );
};

export const SimplexScene = ({frame}) => {
  const f = frame;
  const oldOp = 1 - easeOutCubic(progress(f, 1968, 1994));
  const extA = beat(f, 1970, 2790, 22, 18);
  const extB = beat(f, 2780, 3596, 22, 14);
  const extC = easeOutCubic(progress(f, 3588, 3618));
  return (
    <AbsoluteFill>
      {oldOp > 0 ? (
        <AbsoluteFill style={{opacity: oldOp}}>
          <SimplexSceneOld frame={f} duration={1980} />
        </AbsoluteFill>
      ) : null}
      {extA > 0 ? (
        <AbsoluteFill style={{opacity: extA}}>
          <SimplexExtA h={f - 1980} />
        </AbsoluteFill>
      ) : null}
      {extB > 0 ? (
        <AbsoluteFill style={{opacity: extB}}>
          <SimplexExtB h={f - 2780} />
        </AbsoluteFill>
      ) : null}
      {f >= 3588 ? (
        <AbsoluteFill style={{opacity: extC}}>
          <SimplexExtC h={f - 3610} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

function clamp01(x) {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}

function sub(n) {
  const map = {1: '₁', 2: '₂', 3: '₃', 4: '₄'};
  return map[n] || String(n);
}
