import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_MONO} from '../theme';
import {progress, easeOutCubic, easeInOutCubic, easeOutBack, lerp, enter, beat} from '../anim';
import {Footnote, Kicker, Panel} from '../components';
import {KineticText, Tag} from '../vibe';

const CX = 400;
const CY = 620;
const R = 170;
const V5 = [0, 1, 2, 3, 4].map(i => {
  const a = (-90 + i * 72) * (Math.PI / 180);
  return {x: CX + R * Math.cos(a), y: CY + R * Math.sin(a)};
});
const EDGES = [];
for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) EDGES.push([i, j]);

// 09 · 之后①：原初子与时空（444–492 s）：前 36 s 保留旧节奏；后 12 s 用动画串起单形→曲率
const PrimitiveSceneOld = ({frame}) => {
  const f = frame;
  const vertexP = i => easeOutBack(progress(f, 60 + i * 18, 120 + i * 18));
  const edgeP = i => easeOutCubic(progress(f, 160 + i * 18, 260 + i * 18));

  const phaseA = beat(f, 0, 720, 18, 24);
  const phaseB = beat(f, 720, 1230, 24, 24);
  const phaseC = beat(f, 1220, 1770, 24, 24);
  const phaseD = beat(f, 1760, 2160, 24, 18);

  return (
    <AbsoluteFill style={{fontFamily: FONT_ZH, color: C.ink}}>
      {/* A：原初子 = 相变 I 的正四单纯形 */}
      <div style={{opacity: phaseA}}>
        <div style={{position: 'absolute', left: 104, top: 138, width: 1712}}>
          <Kicker color={C.orange} style={{marginBottom: 12}}>之后 01 · 原初子与时空</Kicker>
          <div style={{fontSize: 64, fontWeight: 700, lineHeight: 1.1, ...enter(f, 6, 24, 24)}}>
            相变 I 给出原初子，相变 II 才给出时空。
          </div>
          <div style={{fontSize: 31, color: C.ink2, marginTop: 14, ...enter(f, 24, 24, 16)}}>
            第 ⑤ 阶：因果序增殖系统在平均化下生成 A₄；原初子在十条边／十个自旋边上组织自身。
          </div>
        </div>

        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
          <ellipse cx={CX} cy={CY} rx={285} ry={235} fill="none" stroke={C.orange} strokeWidth={2} strokeDasharray="3 15" opacity={0.32} transform={`rotate(${(f * 0.15).toFixed(2)} ${CX} ${CY})`} />
          {EDGES.map(([i, j], k) => {
            const p = edgeP(k);
            return (
              <line
                key={k}
                x1={V5[i].x}
                y1={V5[i].y}
                x2={V5[i].x + (V5[j].x - V5[i].x) * p}
                y2={V5[i].y + (V5[j].y - V5[i].y) * p}
                stroke={k % 4 === 0 ? C.orange : C.ink}
                strokeWidth={k % 4 === 0 ? 4.5 : 2.6}
                opacity={k % 4 === 0 ? 0.8 : 0.38}
              />
            );
          })}
          {V5.map((v, i) => {
            const p = vertexP(i);
            const pulse = 1 + 0.07 * Math.sin(f / 24 + i);
            return (
              <g key={i} transform={`translate(${v.x} ${v.y}) scale(${Math.max(0.001, p * pulse)})`}>
                <circle r={27} fill={C.paperHi} stroke={C.orange} strokeWidth={5} />
                <text x={0} y={11} textAnchor="middle" fontFamily={FONT_MONO} fontSize={31} fontWeight={700} fill={C.orange}>
                  {i + 1}
                </text>
              </g>
            );
          })}
          <text x={CX} y={910} textAnchor="middle" fontFamily={FONT_MATH} fontSize={31} fill={C.ink2}>
            正四单纯形 A₄ · 5 顶点 · 10 条边 · S₅ 对称
          </text>
        </svg>

        <Panel style={{left: 820, top: 320, width: 996, height: 250, padding: '28px 36px', borderTop: `8px solid ${C.orange}`}}>
          <div style={{fontSize: 35, fontWeight: 700, marginBottom: 14}}>原初子 · 第 ⑤ 阶</div>
          <div style={{fontSize: 28, color: C.ink2, lineHeight: 1.6}}>
            相变 I 的产物，不是公设。内部组织按 <span style={{fontFamily: FONT_MATH}}>10 = 1 ⊕ 4 ⊕ 5</span> 张成十维内部空间；
            这里的“四维”是内部组织维数记账，不是外部时空已涌现。
          </div>
        </Panel>
        <Panel style={{left: 820, top: 606, width: 996, height: 250, padding: '28px 36px', borderTop: `8px solid ${C.blue}`}}>
          <div style={{fontSize: 35, fontWeight: 700, marginBottom: 14}}>时空 · 第 ⑨ 阶（相变 II）</div>
          <div style={{fontSize: 28, color: C.ink2, lineHeight: 1.6}}>
            原初子增殖扩大化的平凡相变；序参量是固有时流速方差 <span style={{fontFamily: FONT_MATH}}>Var(v<sub>τ</sub>)</span>。
            庞加莱群与单形洛伦兹协变仍待严谨。
          </div>
        </Panel>
        <Footnote>
          第 ⑤ 阶＝相变 I（生成 A₄） · 第 ⑨ 阶＝相变 II（外部时空） · 原初子 ≠ 前重子 ≠ 质子／中子
        </Footnote>
      </div>

      {/* B：原初子 ≠ 前重子 ≠ 重子 */}
      <div style={{opacity: phaseB}}>
        <div style={{position: 'absolute', left: 104, top: 138, width: 1712}}>
          <Kicker color={C.gold} style={{marginBottom: 12}}>层级不能跳读</Kicker>
          <div style={{fontSize: 64, fontWeight: 700, lineHeight: 1.1}}>原初子、前重子、重子，是三件事。</div>
        </div>
        {[
          {no: '第 5 阶', title: '原初子', sub: '相变 I 的产物', body: '正四单纯形与 SU(5) 内部组织；有限本体先与自身同一。', color: C.orange},
          {no: '第 11 阶', title: '前重子', sub: '真空结构的激发', body: '原初子真空结构激发出的前质子、前中子与反前重子；反物质＋物质。', color: C.blue},
          {no: '第 14–17 阶', title: '重子', sub: '规范群完成', body: 'U(1) × SU(2) × SU(3) 在此完成；质子与中子属于这一层。', color: C.teal},
        ].map((c, i) => (
          <React.Fragment key={c.title}>
            <Panel
              style={{
                left: 104 + i * 578,
                top: 320,
                width: 546,
                height: 410,
                padding: '30px 34px',
                borderTop: `9px solid ${c.color}`,
                ...enter(f, 790 + i * 95, 26, 28),
              }}
            >
              <div style={{fontFamily: FONT_ZH, fontSize: 27, color: c.color, fontWeight: 700}}>{c.no}</div>
              <div style={{fontSize: 47, fontWeight: 700, marginTop: 10}}>{c.title}</div>
              <div style={{fontSize: 29, color: c.color, marginTop: 8, fontWeight: 700}}>{c.sub}</div>
              <div style={{fontSize: 26, color: C.ink2, lineHeight: 1.55, marginTop: 22}}>{c.body}</div>
            </Panel>
            {i < 2 ? (
              <div style={{position: 'absolute', left: 628 + i * 578, top: 486, width: 72, textAlign: 'center', fontSize: 44, color: C.mute, zIndex: 6, ...enter(f, 900 + i * 90, 20, 0)}}>→</div>
            ) : null}
          </React.Fragment>
        ))}
        <div style={{position: 'absolute', left: 104, top: 810, width: 1712, ...enter(f, 1100, 26, 20)}}>
          <div style={{background: C.orangeSoft, border: `2px solid ${C.orange}`, borderRadius: 18, padding: '22px 32px', fontSize: 29, lineHeight: 1.5}}>
            不能把“原初子”当作外部基本粒子，也不能把第 ⑤ 阶的内部组织维数当外部时空。
          </div>
        </div>
        <Footnote>
          原初子为 CQM 口径术语，不等同 preon／prebaryon · 前重子激发谱、正反不对称与真空结构未闭合
        </Footnote>
      </div>

      {/* C：从内部组织到外部时空 */}
      <div style={{opacity: phaseC}}>
        <div style={{position: 'absolute', left: 104, top: 138, width: 1712}}>
          <Kicker color={C.blue} style={{marginBottom: 12}}>相变 II · 外部时空</Kicker>
          <div style={{fontSize: 64, fontWeight: 700, lineHeight: 1.1}}>时空不是 A₄ 内部空间的别名。</div>
          <div style={{fontSize: 31, color: C.ink2, marginTop: 14}}>
            第 ⑨ 阶的原初子集体相变与第 ⑤ 阶 A₄ 胞腔生成，是两次不同相变。
          </div>
        </div>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
          {Array.from({length: 5}).map((_, row) =>
            Array.from({length: 7}).map((__, col) => {
              const x = 160 + col * 235 + (row % 2) * 116;
              const y = 360 + row * 145;
              const p = easeOutCubic(progress(f, 1290 + (row + col) * 22, 1370 + (row + col) * 22));
              const pulse = 1 + 0.05 * Math.sin(f / 26 + row + col * 0.7);
              return (
                <g key={`${row}-${col}`} opacity={p} transform={`translate(${x} ${y}) scale(${pulse})`}>
                  <path d="M 0 -42 L 74 38 L -74 38 Z" fill="rgba(36,80,240,0.06)" stroke={C.blue} strokeWidth={2.5} />
                  <circle cx={0} cy={-42} r={6} fill={C.blue} />
                  <circle cx={74} cy={38} r={6} fill={C.blue} />
                  <circle cx={-74} cy={38} r={6} fill={C.blue} />
                </g>
              );
            })
          )}
          {/* 一个角亏楔形被放大 */}
          <g opacity={easeOutCubic(progress(f, 1540, 1680))} transform="translate(1470 760)">
            <path d="M 0 0 L 92 -68 L 150 42 Z" fill="rgba(240,83,43,0.10)" stroke={C.orange} strokeWidth={4} />
            <path d="M 92 -68 A 116 116 0 0 1 150 42" fill="none" stroke={C.orange} strokeWidth={8} strokeDasharray="8 7" />
            <text x={112} y={-92} fontFamily={FONT_ZH} fontSize={25} fill={C.orange}>角亏 δ</text>
          </g>
        </svg>
        <Panel style={{left: 104, top: 300, width: 530, height: 300, padding: '28px 32px', borderTop: `8px solid ${C.blue}`}}>
          <div style={{fontSize: 33, fontWeight: 700, marginBottom: 12}}>相变 II 的序参量</div>
          <div style={{fontFamily: FONT_MATH, fontSize: 37, color: C.blue}}>Var(v<sub>τ</sub>)</div>
          <div style={{fontSize: 25, color: C.ink2, lineHeight: 1.55, marginTop: 14}}>
            原初子集体平均化饱和后进入外部时空；单形洛伦兹协变、ρs 与 χ 的闭合仍待严谨。
          </div>
        </Panel>
        <Footnote>
          第 ⑤ 阶内部组织 ≠ 第 ⑨ 阶外部时空 · 时空相变是相变 II · 不作“A₄ 一出现就有四维时空”的断言
        </Footnote>
      </div>

      {/* D：LQG—Regge 读法 */}
      <div style={{opacity: phaseD}}>
        <div style={{position: 'absolute', left: 104, top: 138, width: 1712}}>
          <Kicker color={C.teal} style={{marginBottom: 12}}>LQG—自旋泡沫 · Regge 读法</Kicker>
          <div style={{fontSize: 62, fontWeight: 700, lineHeight: 1.1}}>从十条边，到面积、长度与角亏。</div>
        </div>
        <div style={{position: 'absolute', left: 104, top: 330, width: 1712, display: 'flex', gap: 20}}>
          {[
            ['自旋边', 'A₄ 十条边 → 10 个自旋边', C.orange],
            ['面积量子', '边携带面积而非纯边长', C.gold],
            ['Regge 角亏', '顶点—边长—角亏—曲率', C.blue],
            ['连续极限', '集体平均 → GR 候选', C.teal],
          ].map((x, i) => (
            <Panel key={x[0]} style={{position: 'relative', width: 406, height: 300, padding: '26px 28px', borderTop: `9px solid ${x[2]}`, ...enter(f, 1830 + i * 55, 24, 22)}}>
              <div style={{fontFamily: FONT_MONO, fontSize: 24, color: x[2], fontWeight: 700}}>0{i + 1}</div>
              <div style={{fontSize: 37, fontWeight: 700, marginTop: 12}}>{x[0]}</div>
              <div style={{fontSize: 26, color: C.ink2, lineHeight: 1.5, marginTop: 18}}>{x[1]}</div>
            </Panel>
          ))}
        </div>
        <Panel style={{left: 104, top: 690, width: 1712, padding: '24px 32px', borderColor: C.teal, ...enter(f, 2030, 24, 18)}}>
          <div style={{fontSize: 29, lineHeight: 1.55}}>
            <strong>读法：</strong>把第 ③ 阶边—面数据升为自旋边，只改“边携带什么”。<strong style={{color: C.orange}}> 缺口：</strong>
            第 ⑧ 阶离散 Regge 曲率、第 ⑬ 阶连续平均与 G 锁定仍待推；自旋泡沫—Regge 对应亦待严谨。
          </div>
        </Panel>
        <Footnote>
          第 ⑤ 阶 LQG—自旋泡沫读法为构造 · 第 ⑧ 阶 Regge 曲率与第 ⑬ 阶 GR 连续平均待推 · N1–N4 保留
        </Footnote>
      </div>
    </AbsoluteFill>
  );
};

const PrimitiveExt = ({h}) => {
  const p = easeOutCubic(progress(h, 20, 620));
  const cx = 196;
  const cy = 300;
  const r = 122;
  const vtx = [0, 1, 2, 3, 4].map(i => {
    const a = (-90 + i * 72) * (Math.PI / 180);
    return {x: cx + r * Math.cos(a), y: cy + r * Math.sin(a)};
  });
  const pairs = [];
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) pairs.push([i, j]);
  // 三角网格（4 个小三角形）
  const tri = [
    {x: 500, y: 200}, {x: 620, y: 300}, {x: 500, y: 400}, {x: 380, y: 300}, {x: 500, y: 500},
  ];
  const tris = [[0, 1, 2], [1, 4, 2], [4, 3, 2], [3, 0, 2]];
  const wedgeA = progress(h, 240, 520) * 60;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 104, top: 128}}>
        <Kicker color={C.teal}>从单形到曲率</Kicker>
      </div>
      <div style={{position: 'absolute', left: 104, top: 180, fontFamily: FONT_ZH, fontSize: 72, fontWeight: 800, color: C.ink}}>
        十条边，走到角亏与曲率。
      </div>
      <Panel style={{left: 104, top: 292, width: 1000, height: 592, overflow: 'hidden'}}>
        <svg width={1000} height={592} viewBox="0 0 1000 592">
          <text x={196} y={70} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fontWeight={700} fill={C.ink}>A₄：10 条边 → 10 个自旋边</text>
          {pairs.map(([i, j], idx) => {
            const lit = progress(h, 20 + idx * 18, 70 + idx * 18);
            return (
              <g key={idx}>
                <line x1={vtx[i].x} y1={vtx[i].y} x2={vtx[j].x} y2={vtx[j].y} stroke={lit > 0.2 ? C.orange : 'rgba(19,22,28,0.2)'} strokeWidth={lit > 0.2 ? 4 : 2.2} opacity={0.4 + 0.55 * lit} />
                {lit > 0.6 ? (
                  <text x={(vtx[i].x + vtx[j].x) / 2} y={(vtx[i].y + vtx[j].y) / 2 - 8} textAnchor="middle" fontFamily={FONT_MATH} fontStyle="italic" fontSize={18} fill={C.orange}>j</text>
                ) : null}
              </g>
            );
          })}
          {vtx.map((v, i) => (
            <circle key={i} cx={v.x} cy={v.y} r={14} fill={C.orange} stroke={C.ink} strokeWidth={2} />
          ))}
          {/* 箭头 */}
          <g opacity={easeOutCubic(progress(h, 150, 240))}>
            <path d="M 336 300 L 368 300" stroke={C.ink2} strokeWidth={4} />
            <path d="M 356 288 L 370 300 L 356 312" fill="none" stroke={C.ink2} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* 三角面片与角亏 */}
          <g opacity={easeOutCubic(progress(h, 170, 280))}>
            {tris.map((t, i) => {
              const ap = easeOutCubic(progress(h, 190 + i * 38, 250 + i * 38));
              const pts = t.map(k => `${tri[k].x},${tri[k].y}`).join(' ');
              return <polygon key={i} points={pts} fill={i === 3 ? C.blue : C.teal} fillOpacity={0.12 * ap} stroke={i === 3 ? C.blue : C.teal} strokeWidth={3} strokeLinejoin="round" opacity={ap} />;
            })}
            {/* 角亏楔形 */}
            <g transform={`rotate(${(-90 - wedgeA * 0.3).toFixed(1)} 500 300)`}>
              <path d="M 500 300 L 500 222 A 78 78 0 0 1 553 246 Z" fill={C.orange} opacity={0.28} stroke={C.orange} strokeWidth={2.5} />
            </g>
            <circle cx={500} cy={300} r={8} fill={C.ink} />
            <text x={500} y={540} textAnchor="middle" fontFamily={FONT_MATH} fontSize={27} fill={C.ink}>δ<tspan baselineShift="sub" fontSize={17}>v</tspan> = 2π − Σ θ</text>
            <text x={500} y={574} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.mute}>顶点角亏：离散曲率候选</text>
          </g>
          {/* 箭头 */}
          <g opacity={easeOutCubic(progress(h, 320, 410))}>
            <path d="M 662 300 L 700 300" stroke={C.ink2} strokeWidth={4} />
            <path d="M 688 288 L 702 300 L 688 312" fill="none" stroke={C.ink2} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* 连续弯曲网格 */}
          <g opacity={easeOutCubic(progress(h, 350, 470))}>
            {Array.from({length: 6}).map((_, r) => {
              const pts = [];
              for (let i = 0; i <= 16; i++) {
                const x = 726 + i * 15;
                const y = 206 + r * 34 + 26 * Math.sin((i / 16) * Math.PI) * (0.4 + 0.6 * p) * Math.sin(r * 0.7 + 1);
                pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
              }
              return <polyline key={r} points={pts.join(' ')} fill="none" stroke={C.blue} strokeWidth={2.4} opacity={0.55} />;
            })}
            {Array.from({length: 9}).map((_, c) => (
              <line key={c} x1={726 + c * 30} y1={206 - 8 * Math.sin((c / 8) * Math.PI) * p} x2={726 + c * 30} y2={376 + 8 * Math.sin((c / 8) * Math.PI) * p} stroke={C.blue} strokeWidth={1.8} opacity={0.35} />
            ))}
            <text x={850} y={430} textAnchor="middle" fontFamily={FONT_ZH} fontSize={23} fill={C.blue}>连续平均 → GR 候选？</text>
            <text x={850} y={468} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.mute}>集体平均仍待推</text>
          </g>
          <rect x={122} y={500} width={148} height={44} rx={12} fill={C.teal} opacity={0.1} stroke={C.teal} strokeWidth={2} />
          <text x={196} y={529} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.teal}>自旋边 j_e</text>
          <text x={500} y={564} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.mute}>单形 → 自旋网络 → 角亏</text>
        </svg>
      </Panel>
      <div style={{position: 'absolute', left: 1160, top: 236, width: 656}}>
        <Kicker color={C.teal}>LQG — Regge 读法</Kicker>
        <div style={{marginTop: 18, fontFamily: FONT_ZH, fontWeight: 800, fontSize: 64, lineHeight: 1.24, color: C.ink}}>
          十条边，<br />走到角亏与曲率。
        </div>
        <div style={{width: 76, height: 7, background: C.teal, marginTop: 22, marginBottom: 20, borderRadius: 4}} />
        <div style={{fontFamily: FONT_ZH, fontSize: 28, lineHeight: 1.62, color: C.ink2}}>
          A₄ 的十条边升为自旋边，面积量子化；顶点角亏给出离散曲率，连续平均才可能走向 GR——每一段桥都还待推。
        </div>
        <div style={{marginTop: 20, padding: '14px 18px', borderRadius: 16, border: '2px solid rgba(19,22,28,0.16)', background: 'rgba(255,253,248,0.75)', fontFamily: FONT_ZH, fontSize: 22, lineHeight: 1.55, color: C.mute}}>
          缺口 N1–N4：Regge 曲率、连续平均、G 锁定未闭合；自旋泡沫—Regge 对应待严谨。读法只改“边携带什么”。
        </div>
      </div>
      <Footnote>第 ⑤ 阶 LQG—自旋泡沫读法为构造 · 第 ⑧ 阶 Regge 曲率与第 ⑬ 阶 GR 连续平均待推 · N1–N4 保留</Footnote>
    </AbsoluteFill>
  );
};

const PrimitiveExt2 = ({h}) => {
  const t = h / 60;
  const cx = 420;
  const cy = 560;
  const R = 220;
  const p = easeInOutCubic(progress(h, 60, 260));
  // 5 个顶点在 3D 上的投影，随时间缓慢旋转
  const verts = Array.from({length: 5}).map((_, i) => {
    const a = -Math.PI / 2 + (i / 5) * Math.PI * 2 + t * 0.28;
    const rr = i === 0 ? R * 0.62 : R;
    return {x: cx + rr * Math.cos(a), y: cy + rr * Math.sin(a) * 0.82 + (i === 0 ? -70 : 0)};
  });
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 104, top: 128}}>
        <Kicker color={C.teal}>之后 · 原初子与时空</Kicker>
      </div>
      <div style={{position: 'absolute', left: 104, top: 178, width: 1712}}>
        <KineticText text="十边成面，离散曲率走向**连续时空**。" f={h} start={6} size={60} weight={800} accent={C.teal} accentBg={C.tealSoft} stagger={2} />
      </div>
      <div style={{position: 'absolute', left: 104, top: 300, width: 1712, height: 600}}>
        <svg width={1712} height={600} viewBox="0 0 1712 600">
          {verts.map((v, i) =>
            verts.slice(i + 1).map((w, j) => (
              <line key={`${i}-${j}`} x1={lerp(v.x, 720, p * 0.35)} y1={lerp(v.y, 300, p * 0.35)} x2={lerp(w.x, 720, p * 0.35)} y2={lerp(w.y, 300, p * 0.35)} stroke={C.teal} strokeWidth={3.5} opacity={0.5 + 0.2 * Math.sin(t * 3 + i + j)} />
            ))
          )}
          {verts.map((v, i) => {
            const x = lerp(v.x, 720, p * 0.35);
            const y = lerp(v.y, 300, p * 0.35);
            return (
              <g key={i}>
                <circle cx={x} cy={y} r={26 + 4 * Math.sin(t * 4 + i)} fill={C.teal} opacity={0.14} />
                <circle cx={x} cy={y} r={15} fill={C.teal} stroke={C.ink} strokeWidth={2.5} />
              </g>
            );
          })}
          <text x={cx} y={80} textAnchor="middle" fontFamily={FONT_ZH} fontSize={26} fontWeight={700} fill={C.ink}>A₄ 单形：5 顶点 · 10 条边</text>
          {/* 右：粗粒化 → 连续时空网格与光锥 */}
          <g opacity={easeOutCubic(progress(h, 140, 240))}>
            <rect x={980} y={60} width={680} height={470} rx={28} fill="rgba(255,252,244,0.72)" stroke="rgba(19,22,28,0.45)" strokeWidth={2.5} />
            {Array.from({length: 7}).map((_, r) =>
              Array.from({length: 9}).map((__, c) => (
                <circle key={`${r}-${c}`} cx={1030 + c * 70} cy={130 + r * 52} r={5.5} fill={C.ink2} opacity={0.18 + 0.12 * Math.sin(t * 2 + r + c)} />
              ))
            )}
            <path d="M 1320 300 L 1580 160 M 1320 300 L 1580 440" stroke={C.teal} strokeWidth={4} strokeDasharray="9 8" strokeDashoffset={(-h * 2) % 68} fill="none" />
            <ellipse cx={1320} cy={300} rx={78 + 5 * Math.sin(t * 2)} ry={34} fill={C.teal} opacity={0.14} stroke={C.teal} strokeWidth={3} />
            <circle cx={1320} cy={300} r={12} fill={C.teal} />
            <text x={1320} y={508} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fill={C.ink2}>粗粒化极限：局部光锥（示意）</text>
          </g>
          <g opacity={easeOutCubic(progress(h, 30, 110))}>
            <path d="M 700 300 C 830 300, 880 300, 960 300" fill="none" stroke={C.ink2} strokeWidth={5} strokeLinecap="round" />
            <path d="M 944 286 L 962 300 L 944 314" fill="none" stroke={C.ink2} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
            <text x={830} y={272} textAnchor="middle" fontFamily={FONT_ZH} fontSize={23} fill={C.ink2}>粗粒化</text>
          </g>
        </svg>
      </div>
      <div style={{position: 'absolute', left: 104, top: 900, width: 1712, display: 'flex', gap: 18, alignItems: 'center'}}>
        <Tag f={h} start={190} color={C.teal} rotate={-1.5} size={26}>边长 → 面积量子</Tag>
        <Tag f={h} start={212} color={C.violet} rotate={1.3} size={26}>角亏 → 离散曲率</Tag>
        <span style={{fontFamily: FONT_ZH, fontSize: 27, color: C.ink2, opacity: easeOutCubic(progress(h, 240, 290))}}>N1–N4 未闭合：不是已经推出 GR</span>
      </div>
      <Footnote>第 ⑤ 阶 LQG—自旋泡沫读法为构造 · 第 ④ 阶 Regge 曲率与第 ⑥ 阶 GR 连续平均待推 · N1–N4 保留</Footnote>
    </AbsoluteFill>
  );
};

export const PrimitiveScene = ({frame}) => {
  const f = frame;
  const oldOp = 1 - easeOutCubic(progress(f, 2148, 2174));
  const extOp = easeOutCubic(progress(f, 2160, 2190)) * (1 - easeOutCubic(progress(f, 2850, 2878)));
  const ext2Op = easeOutCubic(progress(f, 2852, 2882));
  return (
    <AbsoluteFill>
      {oldOp > 0 ? (
        <AbsoluteFill style={{opacity: oldOp}}>
          <PrimitiveSceneOld frame={f} />
        </AbsoluteFill>
      ) : null}
      {f >= 2152 ? (
        <AbsoluteFill style={{opacity: extOp}}>
          <PrimitiveExt h={f - 2170} />
        </AbsoluteFill>
      ) : null}
      {f >= 2850 ? (
        <AbsoluteFill style={{opacity: ext2Op}}>
          <PrimitiveExt2 h={f - 2880} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};