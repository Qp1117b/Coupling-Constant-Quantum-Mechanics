import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_DISPLAY} from '../theme';
import {progress, easeOutCubic, enter, beatStyle, drift, lerp} from '../anim';
import {Footnote, Panel, Kicker, M, V} from '../components';

const Row = ({y, f, start, color, icon, title, sub, formula}) => {
  const st = enter(f, start, 22, 30);
  return (
    <div style={{position: 'absolute', left: 0, top: y, width: 710, display: 'flex', alignItems: 'center', ...st}}>
      <div style={{width: 74, height: 74, display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 20}}>{icon}</div>
      <div style={{flex: 1}}>
        <div style={{fontSize: 45, fontWeight: 700, lineHeight: 1.1}}>{title}</div>
        <div style={{fontSize: 29, color: C.ink2, marginTop: 8, letterSpacing: '0.03em'}}>{sub}</div>
      </div>
      <div style={{fontFamily: FONT_MATH, fontSize: 46, color, minWidth: 152, textAlign: 'right'}}>{formula}</div>
    </div>
  );
};

// 01 · 节点弦（24–66 s）：前 21 s 保持原节奏；后 21 s 推进到多边供需与增殖
const NodeStringSceneOld = ({frame, duration}) => {
  const f = frame;

  // 面板内 SVG 动画
  const rings = [];
  for (let k = 0; k < 3; k++) {
    const age = f - k * 50;
    if (age > 0) rings.push({cyc: age % 150, k});
  }
  const edgeP = easeOutCubic(progress(f, 20, 80));
  const handAngle = (f / 50) * 360;
  const panelFloat = drift(f, 4.5, 220, 1.1);

  // 沿边脉冲：4 个等距
  const pulses = Array.from({length: 4}).map((_, k) => {
    const t = (((f / 58 + k / 4) % 1) + 1) % 1;
    return {t, x: lerp(266, 820, t)};
  });

  return (
    <AbsoluteFill style={{fontFamily: FONT_ZH, color: C.ink}}>
      {/* 左：定义与两句话 */}
      <div style={{position: 'absolute', left: 104, top: 150, width: 710}}>
        <Kicker style={{marginBottom: 14}}>节点弦 · 三元结构</Kicker>
        <div style={{fontSize: 86, fontWeight: 700, lineHeight: 1.08, letterSpacing: '0.02em', ...enter(f, -8, 26, 28)}}>
          什么是节点弦？
        </div>

        <div style={{marginTop: 30, fontSize: 39, fontWeight: 700, lineHeight: 1.4, ...enter(f, 18, 24, 24)}}>
          节点弦 <span style={{color: C.mute, fontWeight: 400}}>=</span>{' '}
          <span style={{color: C.orange}}>节点</span> <span style={{color: C.mute, fontWeight: 400}}>+</span>{' '}
          <span style={{color: C.blue}}>内禀频率</span> <span style={{color: C.mute, fontWeight: 400}}>+</span>{' '}
          <span style={{color: C.teal}}>因果边</span>
        </div>
        <div style={{marginTop: 10, fontSize: 28, color: C.mute, letterSpacing: '0.03em', ...enter(f, 34, 22, 18)}}>
          单节点 + 单边：开弦型形态；不是弦论的弦。
        </div>

        <div style={{position: 'absolute', left: 0, top: 272, width: 710, height: 330}}>
          <Row
            y={0}
            f={f}
            start={40}
            color={C.orange}
            icon={
              <svg width={58} height={58} viewBox="0 0 58 58">
                <circle cx={29} cy={29} r={17} fill={C.orange} stroke={C.ink} strokeWidth={3} />
                <circle cx={29} cy={29} r={5} fill={C.paperHi} />
              </svg>
            }
            title="节点"
            sub="给节律 · 物质运动的原初形态"
            formula="F = 1/τ"
          />
          <Row
            y={104}
            f={f}
            start={72}
            color={C.blue}
            icon={
              <svg width={62} height={58} viewBox="0 0 62 58">
                <path d="M2 29 C 10 8, 18 8, 26 29 S 42 50, 50 29 S 57 18, 61 25" fill="none" stroke={C.blue} strokeWidth={5} strokeLinecap="round" />
              </svg>
            }
            title="内禀频率"
            sub="定固有时 · 出生后固定"
            formula="τ = 1/F"
          />
          <Row
            y={208}
            f={f}
            start={104}
            color={C.teal}
            icon={
              <svg width={62} height={58} viewBox="0 0 62 58">
                <line x1={3} y1={29} x2={55} y2={29} stroke={C.teal} strokeWidth={5} strokeLinecap="round" />
                <circle cx={3} cy={29} r={6} fill={C.orange} stroke={C.ink} strokeWidth={2.5} />
                <path d="M46 19 L58 29 L46 39" fill="none" stroke={C.teal} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
            title="因果边"
            sub="给邻接 · 边携带长度 L"
            formula="L"
          />
        </div>

        {/* 底部两句：先给读法，再划清与弦论的边界 */}
        <div style={{position: 'absolute', left: 0, top: 592, width: 710}}>
          <div style={{position: 'absolute', left: 0, top: 0, ...beatStyle(f, 430, 790, 20, 16, 26)}}>
            <div style={{fontSize: 56, fontWeight: 700, lineHeight: 1.22}}>节点给节律，</div>
            <div style={{fontSize: 56, fontWeight: 700, lineHeight: 1.22, marginBottom: 14}}>边给邻接。</div>
            <div style={{fontSize: 32, color: C.ink2, lineHeight: 1.5}}>单端开弦，是它的形态（构造读法）。</div>
          </div>
          <div style={{position: 'absolute', left: 0, top: 0, ...beatStyle(f, 790, 1240, 22, 18, 26)}}>
            <div style={{fontSize: 76, fontWeight: 700, lineHeight: 1.15, letterSpacing: '0.01em'}}>
              不是<span style={{color: C.orange}}>弦论</span>的弦。
            </div>
            <div style={{fontSize: 31, color: C.ink2, lineHeight: 1.6, marginTop: 18}}>
              弦论把弦当本体、把端点当规范荷载体；
              <br />
              这里，节点是物质运动的原初形态。
            </div>
          </div>
        </div>
      </div>

      {/* 右：节点弦动态图 */}
      <Panel style={{left: 858, top: 166, width: 960, height: 766}}>
        <div style={{position: 'absolute', inset: 0, transform: `translateY(${panelFloat}px)`}}>
          <svg width={956} height={762} viewBox="0 0 956 762" style={{position: 'absolute', left: 0, top: 0}}>
            <defs>
              <linearGradient id="nsEdge" gradientUnits="userSpaceOnUse" x1={226} x2={832} y1={366} y2={366}>
                <stop offset="0%" stopColor={C.teal} />
                <stop offset="100%" stopColor={C.blue} />
              </linearGradient>
            </defs>

            {/* 节点脉冲环 */}
            {rings.map(({cyc, k}) => {
              const r = 44 + cyc * 0.95;
              const op = Math.max(0, 1 - cyc / 150) * 0.5;
              return <circle key={k} cx={226} cy={366} r={r} fill="none" stroke={C.orange} strokeWidth={4} opacity={op} />;
            })}
            {/* 缓慢旋转的虚线刻度环 */}
            <circle
              cx={226}
              cy={366}
              r={124}
              fill="none"
              stroke={C.ink}
              strokeWidth={2.2}
              strokeDasharray="3 16"
              opacity={0.28}
              transform={`rotate(${(f * 0.35).toFixed(2)} 226 366)`}
            />

            {/* 刻度与节律指针 */}
            <g transform="translate(226,366)">
              {Array.from({length: 12}).map((_, i) => {
                const a = (i / 12) * Math.PI * 2;
                const r1 = 78;
                const r2 = i % 3 === 0 ? 96 : 88;
                return (
                  <line
                    key={i}
                    x1={Math.cos(a) * r1}
                    y1={Math.sin(a) * r1}
                    x2={Math.cos(a) * r2}
                    y2={Math.sin(a) * r2}
                    stroke={C.ink}
                    strokeWidth={i % 3 === 0 ? 3 : 2}
                    strokeLinecap="round"
                    opacity={0.45}
                  />
                );
              })}
              <line x1={0} y1={0} x2={0} y2={-64} stroke={C.ink} strokeWidth={4} strokeLinecap="round" transform={`rotate(${handAngle})`} opacity={0.8} />
            </g>

            {/* 因果边 */}
            <line x1={226} y1={366} x2={lerp(226, 832, edgeP)} y2={366} stroke="url(#nsEdge)" strokeWidth={7} strokeLinecap="round" />
            <path d="M 814 352 L 834 366 L 814 380" fill="none" stroke={C.blue} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={edgeP} />

            {/* 传播脉冲 */}
            {edgeP > 0.95
              ? pulses.map(({t, x}, i) => (
                  <g key={i}>
                    <circle cx={x} cy={366} r={20} fill={C.blue} opacity={Math.sin(Math.PI * t) * 0.16} />
                    <circle cx={x} cy={366} r={11} fill={C.blue} opacity={Math.sin(Math.PI * t) * 0.3} />
                    <circle cx={x} cy={366} r={6.5} fill={C.blue} opacity={Math.sin(Math.PI * t) * 0.95} />
                  </g>
                ))
              : null}

            {/* L 括号 */}
            <g opacity={edgeP}>
              <line x1={262} y1={456} x2={832} y2={456} stroke={C.ink} strokeWidth={2.4} opacity={0.55} />
              <line x1={262} y1={444} x2={262} y2={468} stroke={C.ink} strokeWidth={2.4} opacity={0.55} />
              <line x1={832} y1={444} x2={832} y2={468} stroke={C.ink} strokeWidth={2.4} opacity={0.55} />
              <text x={547} y={522} textAnchor="middle" fontFamily={FONT_MATH} fontStyle="italic" fontSize={50} fill={C.ink}>
                L
              </text>
            </g>

            {/* 标注 */}
            <text x={226} y={128} textAnchor="middle" fontFamily={FONT_ZH} fontSize={37} fontWeight={700} fill={C.ink}>
              节点
            </text>
            <text x={226} y={184} textAnchor="middle" fontFamily={FONT_MATH} fontSize={45} fill={C.orange}>
              F = 1/τ
            </text>
            <text x={574} y={296} textAnchor="middle" fontFamily={FONT_ZH} fontSize={37} fontWeight={700} fill={C.ink}>
              因果边
            </text>
            <text x={574} y={342} textAnchor="middle" fontFamily={FONT_ZH} fontSize={27} fill={C.ink2}>
              给邻接 · 边携带长度 L
            </text>

            {/* 节点 */}
            <g transform={`translate(226,366) scale(${(0.94 + 0.05 * Math.sin(f / 21)).toFixed(4)})`}>
              <circle cx={0} cy={0} r={36} fill={C.orange} stroke={C.ink} strokeWidth={5} />
              <circle cx={0} cy={0} r={10} fill={C.paperHi} />
            </g>
          </svg>

          <div style={{position: 'absolute', left: 0, right: 0, top: 642, textAlign: 'center', fontFamily: FONT_ZH, fontSize: 31, color: C.ink2, letterSpacing: '0.06em'}}>
            单端开弦形态 <span style={{color: C.mute}}>（构造读法）</span>
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center', fontFamily: FONT_ZH, fontSize: 27, color: C.mute, letterSpacing: '0.08em'}}>
            节点给节律 · 边给邻接
          </div>
        </div>
      </Panel>

      <Footnote>构造读法 · 不是弦论的弦 · 外部弦论只作形态对照，不取本体论</Footnote>
    </AbsoluteFill>
  );
};

const NodeExtA = ({h}) => {
  const cx = 330;
  const cy = 330;
  const angles = [-68, -34, 0, 34, 68].map(d => (d * Math.PI) / 180);
  const neighbors = angles.map((a, i) => ({x: cx + 270 * Math.cos(a), y: cy + 270 * Math.sin(a), i}));
  const gauge = 0.18 + 0.66 * easeOutCubic(progress(h, 20, 400));
  const threshold = 0.44;
  const thresholds = [0.3, 0.44, 0.58];
  const activeEdges = thresholds.map(th => gauge >= th);
  return (
    <AbsoluteFill>
      <Panel style={{left: 104, top: 220, width: 1000, height: 664, overflow: 'hidden'}}>
      <svg width={1000} height={660} viewBox="0 0 1000 660">
        <text x={64} y={52} fontFamily={FONT_ZH} fontSize={24} fill={C.mute}>节点 i 的剩余池与多条前向边</text>
        {/* 剩余 gauge */}
        <rect x={64} y={150} width={46} height={350} rx={16} fill="rgba(19,22,28,0.07)" stroke="rgba(19,22,28,0.28)" strokeWidth={2} />
        <rect x={68} y={150 + 350 * (1 - gauge)} width={38} height={350 * gauge} rx={13} fill={C.orange} opacity={0.88} />
        <line x1={54} y1={150 + 350 * (1 - threshold)} x2={148} y2={150 + 350 * (1 - threshold)} stroke={C.ink} strokeWidth={2.5} strokeDasharray="6 7" />
        <text x={128} y={150 + 350 * (1 - threshold) - 10} fontFamily={FONT_ZH} fontSize={22} fill={C.ink}>支付门槛</text>
        <text x={60} y={534} fontFamily={FONT_MATH} fontStyle="italic" fontSize={32} fill={C.ink}>R<tspan baselineShift="sub" fontSize={19}>i</tspan></text>
        <text x={60} y={574} fontFamily={FONT_ZH} fontSize={22} fill={C.mute}>剩余池</text>
        {/* 边 */}
        {neighbors.map((nd, i) => {
          const on = i < 3 ? easeOutCubic(progress(h, 120 + i * 110, 210 + i * 110)) : 0;
          const showGhost = i >= 3;
          const ex = lerp(cx, nd.x, on);
          const ey = lerp(cy, nd.y, on);
          return (
            <g key={`e${i}`}>
              {showGhost ? (
                <line x1={cx} y1={cy} x2={nd.x} y2={nd.y} stroke="rgba(19,22,28,0.2)" strokeWidth={3} strokeDasharray="6 10" />
              ) : (
                <line x1={cx} y1={cy} x2={ex} y2={ey} stroke={activeEdges[i] ? C.teal : C.blue} strokeWidth={5} opacity={on} />
              )}
              {i < 3 && on > 0.9 ? (
                <circle cx={lerp(cx, nd.x, ((h + i * 24) % 72) / 72)} cy={lerp(cy, nd.y, ((h + i * 24) % 72) / 72)} r={8} fill={C.white} stroke={C.teal} strokeWidth={3} />
              ) : null}
            </g>
          );
        })}
        {/* 中心节点 */}
        <circle cx={cx} cy={cy} r={58 + 6 * Math.sin(h / 18)} fill={C.orange} opacity={0.14} />
        <circle cx={cx} cy={cy} r={44} fill={C.orange} stroke={C.ink} strokeWidth={4} />
        <text x={cx} y={cy + 11} textAnchor="middle" fontFamily={FONT_MATH} fontStyle="italic" fontSize={38} fill={C.white}>i</text>
        {/* 邻居 */}
        {neighbors.map((nd, i) => {
          const op = easeOutCubic(progress(h, i * 22, 40 + i * 22));
          const col = i < 3 ? (activeEdges[i] ? C.teal : C.blue) : C.mute;
          return (
            <g key={`n${i}`} opacity={op}>
              <circle cx={nd.x} cy={nd.y} r={30} fill={col} opacity={0.16} />
              <circle cx={nd.x} cy={nd.y} r={24} fill={col} opacity={i < 3 ? 1 : 0.4} />
              <text x={nd.x + 36} y={nd.y + 8} fontFamily={FONT_MATH} fontStyle="italic" fontSize={26} fill={C.ink2}>
                j<tspan baselineShift="sub" fontSize={16}>{i + 1}</tspan>
              </text>
            </g>
          );
        })}
        <g opacity={easeOutCubic(progress(h, 140, 200))}>
          <rect x={620} y={438} width={310} height={88} rx={18} fill={C.white} stroke={C.orange} strokeWidth={2.5} />
          <text x={646} y={478} fontFamily={FONT_ZH} fontSize={25} fill={C.ink}>边可多条 · 先画支付门槛</text>
          <text x={646} y={512} fontFamily={FONT_MATH} fontSize={28} fill={C.orange}>C<tspan baselineShift="sub" fontSize={17}>j</tspan> ≤ R<tspan baselineShift="sub" fontSize={17}>i</tspan></text>
        </g>
        <text x={500} y={634} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fill={C.ink2}>一个节点同时承受多条供需边：不能用两两矩阵压扁</text>
      </svg>
      </Panel>
      <div style={{position: 'absolute', left: 1160, top: 220, width: 656}}>
        <Kicker color={C.orange}>节点弦 · 供需结构</Kicker>
        <div style={{marginTop: 18, fontFamily: FONT_ZH, fontWeight: 800, fontSize: 74, lineHeight: 1.2, color: C.ink}}>
          一个节点，<br />不止一条边。
        </div>
        <div style={{width: 76, height: 7, background: C.orange, marginTop: 26, marginBottom: 24, borderRadius: 4}} />
        <div style={{fontFamily: FONT_ZH, fontSize: 30, lineHeight: 1.62, color: C.ink2}}>
          节点先把自己生产出来，留下剩余；剩余够支付，才点亮下一条因果边。
        </div>
        <div style={{marginTop: 24, padding: '16px 20px', borderRadius: 18, border: '2px solid rgba(19,22,28,0.16)', background: 'rgba(255,253,248,0.75)', fontFamily: FONT_ZH, fontSize: 23, lineHeight: 1.55, color: C.mute}}>
          完整多体供需由 N 阶五维张量承载；04 章展开。支付门槛 C_j ≤ R_i；无全局容量预设。
        </div>
      </div>
      <Footnote>构造 · 主动边可多条 · 支付门槛 C_j ≤ R_i · 完整五维张量与 4+1 约化仍待形式化</Footnote>
    </AbsoluteFill>
  );
};

const NodeExtB = ({h}) => {
  const base = [
    {x: 210, y: 190, c: C.orange, period: 30},
    {x: 390, y: 130, c: C.blue, period: 44},
    {x: 560, y: 200, c: C.teal, period: 36},
    {x: 300, y: 410, c: C.violet, period: 52},
    {x: 520, y: 440, c: C.gold, period: 40},
  ];
  const edges = [[0, 1], [1, 2], [0, 3], [1, 3], [2, 4], [3, 4], [0, 4]];
  const bud = easeOutCubic(progress(h, 250, 430));
  const waveP = progress(h, 40, 420);
  const hub = base[2];
  return (
    <AbsoluteFill>
      <Panel style={{left: 104, top: 220, width: 1000, height: 664, overflow: 'hidden'}}>
      <svg width={1000} height={660} viewBox="0 0 1000 660">
        {edges.map(([a, b], i) => (
          <line key={i} x1={base[a].x} y1={base[a].y} x2={base[b].x} y2={base[b].y} stroke="rgba(19,22,28,0.34)" strokeWidth={4} opacity={easeOutCubic(progress(h, i * 16, 80 + i * 16))} />
        ))}
        {[...Array(3)].map((_, k) => {
          const q = ((h + k * 34) % 120) / 120;
          return <circle key={k} cx={hub.x} cy={hub.y} r={20 + q * 250} fill="none" stroke={C.blue} strokeWidth={2.5} opacity={(1 - q) * 0.5} />;
        })}
        {base.map((nd, i) => {
          const r = 27 + 7 * Math.sin((h / nd.period) * Math.PI * 2 + i);
          return (
            <g key={i}>
              <circle cx={nd.x} cy={nd.y} r={r * 1.9} fill={nd.c} opacity={0.12} />
              <circle cx={nd.x} cy={nd.y} r={r} fill={nd.c} stroke={C.ink} strokeWidth={2.5} />
              <text x={nd.x} y={nd.y + 50} textAnchor="middle" fontFamily={FONT_MATH} fontStyle="italic" fontSize={22} fill={C.mute}>
                F<tspan baselineShift="sub" fontSize={14}>{i + 1}</tspan>
              </text>
            </g>
          );
        })}
        {/* 增殖出的新节点 */}
        {bud > 0.01 ? (
          <g opacity={bud}>
            <line x1={hub.x} y1={hub.y} x2={lerp(hub.x, 760, bud)} y2={lerp(hub.y, 360, bud)} stroke={C.orange} strokeWidth={5} strokeDasharray="9 6" />
            <circle cx={lerp(hub.x, 760, bud)} cy={lerp(hub.y, 360, bud)} r={26 + 4 * Math.sin(h / 12)} fill={C.orange} stroke={C.ink} strokeWidth={3} />
            <text x={792} y={368} fontFamily={FONT_ZH} fontSize={24} fill={C.orange}>新节点</text>
            <text x={628} y={318} fontFamily={FONT_ZH} fontSize={22} fill={C.ink2}>剩余边 →</text>
          </g>
        ) : null}
        <g opacity={easeOutCubic(progress(h, 120, 190))}>
          <rect x={70} y={512} width={322} height={92} rx={18} fill={C.white} stroke={C.blue} strokeWidth={2.5} />
          <text x={94} y={550} fontFamily={FONT_ZH} fontSize={23} fill={C.ink}>涨落超过固有频率</text>
          <text x={94} y={586} fontFamily={FONT_MATH} fontSize={29} fill={C.blue}>F<tspan baselineShift="sub" fontSize={17}>fl</tspan> &gt; F<tspan baselineShift="sub" fontSize={17}>i</tspan> → 增殖</text>
        </g>
        <text x={500} y={638} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fill={C.ink2}>节点各有节律 · 新节点来自剩余 · 关系网开始有历史</text>
      </svg>
      </Panel>
      <div style={{position: 'absolute', left: 1160, top: 220, width: 656}}>
        <Kicker color={C.blue}>增殖 · 剩余与波动</Kicker>
        <div style={{marginTop: 18, fontFamily: FONT_ZH, fontWeight: 800, fontSize: 70, lineHeight: 1.24, color: C.ink}}>
          涨落超过固有频率，<br />剩余去生新节点。
        </div>
        <div style={{width: 76, height: 7, background: C.blue, marginTop: 26, marginBottom: 24, borderRadius: 4}} />
        <div style={{fontFamily: FONT_ZH, fontSize: 30, lineHeight: 1.62, color: C.ink2}}>
          新节点带来新的供需关系；网络开始有差异，也开始有历史。
        </div>
        <div style={{marginTop: 24, padding: '16px 20px', borderRadius: 18, border: '2px solid rgba(19,22,28,0.16)', background: 'rgba(255,253,248,0.75)', fontFamily: FONT_ZH, fontSize: 23, lineHeight: 1.55, color: C.mute}}>
          涨落分支：F_fl &gt; F_i 增殖，F_fl ≤ F_i 进入产出支；剩余须容纳已有节点身份（待形式化）。
        </div>
      </div>
      <Footnote>构造 · 增殖需先支付、剩余须能容纳已有节点身份 · 下一章：为什么测量的先后会改变读出？</Footnote>
    </AbsoluteFill>
  );
};

export const NodeStringScene = ({frame}) => {
  const f = frame;
  const oldOp = 1 - easeOutCubic(progress(f, 1248, 1274));
  const extA = beatStyle(f, 1250, 1910, 20, 16, 22);
  const extB = beatStyle(f, 1900, 2530, 20, 16, 22);
  return (
    <AbsoluteFill>
      {oldOp > 0 ? (
        <AbsoluteFill style={{opacity: oldOp}}>
          <NodeStringSceneOld frame={f} duration={1260} />
        </AbsoluteFill>
      ) : null}
      {extA.opacity > 0 ? (
        <AbsoluteFill style={extA}>
          <NodeExtA h={f - 1250} />
        </AbsoluteFill>
      ) : null}
      {extB.opacity > 0 ? (
        <AbsoluteFill style={extB}>
          <NodeExtB h={f - 1900} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
