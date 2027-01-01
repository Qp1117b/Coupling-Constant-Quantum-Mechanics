import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_DISPLAY} from '../theme';
import {progress, easeOutCubic, enter, beatStyle, drift, lerp} from '../anim';
import {Footnote, Panel, Kicker, M, V} from '../components';
import {KineticText, Tag, PulseDot} from '../vibe';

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

// 01 · 节点弦（36–90 s）：数学理想模型为一根单端振源的振动弦
const NodeStringSceneOld = ({frame, duration}) => {
  const f = frame;

  const edgeP = easeOutCubic(progress(f, 20, 80));
  const panelFloat = drift(f, 4.5, 220, 1.1);

  // 振动弦：左端为振动源（节点端），右端固定；振幅自振源向固定端衰减
  const x0 = 226;
  const x1 = 832;
  const yc = 388;
  const waveAmp = 40;
  const xEnd = lerp(x0, x1, edgeP);
  const sourceY = yc + waveAmp * Math.sin(f / 8.2) * edgeP;
  const waveY = u => yc + waveAmp * Math.cos((Math.PI * u) / 2) * Math.sin(f / 8.2 - Math.PI * u * 1.8) * edgeP;
  const wavePath = Array.from({length: 73}, (_, i) => {
    const u = i / 72;
    const x = x0 + (xEnd - x0) * u;
    return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${waveY(u).toFixed(1)}`;
  }).join(' ');
  const wavePulses = [0, 1, 2, 3].map(k => (((f / 96 + k / 4) % 1) + 1) % 1);

  return (
    <AbsoluteFill style={{fontFamily: FONT_ZH, color: C.ink}}>
      {/* 左：定义与两句话 */}
      <div style={{position: 'absolute', left: 104, top: 150, width: 710}}>
        <Kicker style={{marginBottom: 14}}>节点弦 · 连接形态</Kicker>
        <div style={{fontSize: 86, fontWeight: 700, lineHeight: 1.08, letterSpacing: '0.02em', ...enter(f, -8, 26, 28)}}>
          什么是节点弦？
        </div>

        <div style={{marginTop: 30, fontSize: 39, fontWeight: 700, lineHeight: 1.4, ...enter(f, 18, 24, 24)}}>
          节点弦 <span style={{color: C.mute, fontWeight: 400}}>=</span>{' '}
          <span style={{color: C.orange}}>因果节点</span> <span style={{color: C.mute, fontWeight: 400}}>+</span>{' '}
          <span style={{color: C.teal}}>因果边</span>
        </div>
        <div style={{marginTop: 10, fontSize: 28, color: C.mute, letterSpacing: '0.03em', ...enter(f, 34, 22, 18)}}>
          数学理想模型：一根弦，振动源在端点。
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
            title="因果节点"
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
                <path d="M12 29 C 18 11, 25 11, 31 29 S 45 47, 55 29" fill="none" stroke={C.teal} strokeWidth={5} strokeLinecap="round" />
                <line x1={4} y1={17} x2={4} y2={41} stroke={C.orange} strokeWidth={5} strokeLinecap="round" />
                <path d="M -2 23 L 4 15 L 10 23 M -2 35 L 4 43 L 10 35" fill="none" stroke={C.orange} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
            title="因果边"
            sub="给邻接 · 长度像 L = hc/P"
            formula={
              <>
                <span>L</span>
                <span style={{fontSize: 24, fontFamily: FONT_ZH, color: C.mute, marginLeft: 10, fontStyle: 'normal', fontWeight: 400}}>长度像</span>
              </>
            }
          />
        </div>

        {/* 底部两句：先给读法，再划清与弦论的边界 */}
        <div style={{position: 'absolute', left: 0, top: 592, width: 710}}>
          <div style={{position: 'absolute', left: 0, top: 0, ...beatStyle(f, 430, 790, 20, 16, 26)}}>
            <div style={{fontSize: 56, fontWeight: 700, lineHeight: 1.22}}>节点给节律，</div>
            <div style={{fontSize: 56, fontWeight: 700, lineHeight: 1.22, marginBottom: 14}}>边给邻接。</div>
            <div style={{fontSize: 32, color: C.ink2, lineHeight: 1.5}}>因果节点的连接形态（构造读法）。</div>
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
              <linearGradient id="nsEdge" gradientUnits="userSpaceOnUse" x1={x0} x2={x1} y1={yc} y2={yc}>
                <stop offset="0%" stopColor={C.orange} />
                <stop offset="45%" stopColor={C.teal} />
                <stop offset="100%" stopColor={C.blue} />
              </linearGradient>
            </defs>

            {/* 平衡位置虚线：弦本身按固有频率来回振动 */}
            <line x1={x0} y1={yc} x2={x1} y2={yc} stroke={C.ink} strokeWidth={2.2} strokeDasharray="5 11" opacity={0.24} />

            {/* 振动弦：单端振源，长度像对应弦长 */}
            <path d={wavePath} fill="none" stroke="url(#nsEdge)" strokeWidth={19} strokeLinecap="round" opacity={0.12} />
            <path d={wavePath} fill="none" stroke="url(#nsEdge)" strokeWidth={7.5} strokeLinecap="round" />

            {/* 沿弦传播的亮点 */}
            {edgeP > 0.9
              ? wavePulses.map((u, i) => {
                  const px = x0 + (x1 - x0) * u;
                  const py = waveY(u);
                  return (
                    <g key={i} opacity={Math.sin(Math.PI * u) * 0.9}>
                      <circle cx={px} cy={py} r={14} fill={C.blue} opacity={0.14} />
                      <circle cx={px} cy={py} r={5.5} fill={C.white} stroke={C.blue} strokeWidth={3} />
                    </g>
                  );
                })
              : null}

            {/* 右端固定端：弦在端点被约束 */}
            <g opacity={edgeP}>
              <line x1={x1} y1={yc - 40} x2={x1} y2={yc + 40} stroke={C.ink} strokeWidth={4.5} strokeLinecap="round" />
              {[0, 1, 2, 3].map(i => (
                <line
                  key={i}
                  x1={x1 + 4}
                  y1={yc - 34 + i * 19}
                  x2={x1 + 17}
                  y2={yc - 43 + i * 19}
                  stroke={C.ink}
                  strokeWidth={2.4}
                  opacity={0.5}
                />
              ))}
              <text x={x1 + 34} y={yc + 8} fontFamily={FONT_ZH} fontSize={22} fill={C.mute}>固定端</text>
            </g>

            {/* 左端振动源：端点由振源驱动，不是静止圆点 */}
            <g transform={`translate(${144}, ${sourceY.toFixed(2)})`} opacity={Math.min(1, 0.25 + 0.75 * edgeP)}>
              <rect x={0} y={-44} width={34} height={88} rx={12} fill={C.orangeSoft} stroke={C.orange} strokeWidth={4} />
              <line x1={17} y1={-22} x2={17} y2={22} stroke={C.orange} strokeWidth={4} strokeLinecap="round" />
              <path d="M 9 -13 L 17 -24 L 25 -13 M 9 13 L 17 24 L 25 13" fill="none" stroke={C.orange} strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round" />
              <line x1={34} y1={0} x2={82} y2={0} stroke={C.orange} strokeWidth={6} strokeLinecap="round" />
              <rect x={68} y={-18} width={20} height={36} rx={8} fill={C.orange} stroke={C.ink} strokeWidth={3.4} />
            </g>

            {/* L 括号：把 L 嵌在尺寸线上，避免孤立成“漂着的字母” */}
            <g opacity={edgeP}>
              <line x1={262} y1={482} x2={832} y2={482} stroke={C.ink} strokeWidth={2.4} opacity={0.55} />
              <line x1={262} y1={470} x2={262} y2={494} stroke={C.ink} strokeWidth={2.4} opacity={0.55} />
              <line x1={832} y1={470} x2={832} y2={494} stroke={C.ink} strokeWidth={2.4} opacity={0.55} />
              <rect x={518} y={456} width={58} height={52} rx={12} fill={C.paperHi} />
              <text x={547} y={498} textAnchor="middle" fontFamily={FONT_MATH} fontStyle="italic" fontSize={50} fill={C.ink}>
                L
              </text>
              <text x={547} y={542} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.mute}>长度像</text>
            </g>

            {/* 标注 */}
            <text x={226} y={112} textAnchor="middle" fontFamily={FONT_ZH} fontSize={37} fontWeight={700} fill={C.ink}>
              因果节点
            </text>
            <text x={226} y={166} textAnchor="middle" fontFamily={FONT_MATH} fontSize={45} fill={C.orange}>
              F = 1/τ
            </text>
            <text x={168} y={268} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fontWeight={700} fill={C.orange}>
              振动源
            </text>
            <text x={574} y={276} textAnchor="middle" fontFamily={FONT_ZH} fontSize={37} fontWeight={700} fill={C.ink}>
              因果边
            </text>
            <text x={574} y={322} textAnchor="middle" fontFamily={FONT_ZH} fontSize={27} fill={C.ink2}>
              给邻接 · 长度像 L = hc/P
            </text>
          </svg>

          <div style={{position: 'absolute', left: 0, right: 0, top: 642, textAlign: 'center', fontFamily: FONT_ZH, fontSize: 31, color: C.ink2, letterSpacing: '0.06em'}}>
            因果节点的连接形态 <span style={{color: C.mute}}>（构造读法）</span>
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center', fontFamily: FONT_ZH, fontSize: 26, color: C.mute, letterSpacing: '0.05em'}}>
            按固有频率 F 振动 · 振源在端点 · 弦长可理解为固有代价
          </div>
        </div>
      </Panel>

      <Footnote>构造读法 · 数学理想模型：单端振源、按 F 振动的弦 · 弦长可理解为固有代价 · 不是弦论的弦</Footnote>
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
          <text x={646} y={512} fontFamily={FONT_MATH} fontSize={28} fill={C.orange}>E<tspan baselineShift="sub" fontSize={17}>j</tspan> ≤ R<tspan baselineShift="sub" fontSize={17}>i</tspan></text>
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
          完整多体供需由 N 阶五维张量承载；04 章展开。支付门槛 E_j ≤ R_i^H；无全局容量预设。
        </div>
      </div>
      <Footnote>构造 · 主动边可多条 · 支付门槛 E_j ≤ R_i^H · 完整五维张量与 4+1 约化仍待形式化</Footnote>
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
          分支：1 ≤ m ≤ F_i 走产出支（读能量谱 Pᵢ），m &gt; F_i 走增殖支（k = m − F_i）；另有连接事件。三事件互斥，概率和为 1。
        </div>
      </div>
      <Footnote>构造 · 增殖需先支付、剩余须能容纳已有节点身份 · 下一章：为什么测量的先后会改变读出？</Footnote>
    </AbsoluteFill>
  );
};

const NodeExtC = ({h}) => {
  const cards = [
    {t: '节点 · 给节律', c: C.orange, sub: 'τ_i → F_i = 1/τ_i', idx: 0},
    {t: '边 · 给邻接', c: C.teal, sub: '因果先后 → H_ij', idx: 1},
    {t: '差异 · 给方向', c: C.blue, sub: 'X_ij = (F_i − F_j)²', idx: 2},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 104, top: 128}}>
        <Kicker color={C.blue}>节点弦 · 最小原料</Kicker>
      </div>
      <div style={{position: 'absolute', left: 104, top: 178, width: 1712}}>
        <KineticText text="节点弦，先写下**三个变量**。" f={h} start={8} size={72} weight={800} accent={C.blue} accentBg={C.blueSoft} stagger={2} />
      </div>
      <div style={{position: 'absolute', left: 104, top: 300, width: 1712, height: 560}}>
        <svg width={1712} height={560} viewBox="0 0 1712 560">
          {cards.map((c, i) => {
            const x = 96 + i * 568;
            const pin = easeOutCubic(progress(h, 20 + i * 26, 50 + i * 26));
            const p = easeOutCubic(progress(h, 30 + i * 26, 150 + i * 26));
            const t = (h - i * 30) / 60;
            const col = c.c;
            return (
              <g key={c.t} opacity={pin} transform={`translate(${((1 - pin) * 30).toFixed(1)}, 0)`}>
                <rect x={x} y={120} width={456} height={330} rx={28} fill="rgba(255,252,244,0.78)" stroke="rgba(19,22,28,0.5)" strokeWidth={2.5} />
                <rect x={x + 34} y={160} width={110} height={16} rx={8} fill={col} opacity={0.85} />
                <text x={x + 34} y={222} fontFamily={FONT_ZH} fontSize={34} fontWeight={800} fill={C.ink}>{c.t}</text>
                {/* 每张卡内的持续动画 */}
                {c.idx === 0 ? (
                  <g>
                    {[0, 1, 2].map(k => {
                      const q = (((h + k * 24) % 72) / 72);
                      return <circle key={k} cx={x + 235} cy={310} r={36 + q * 70} fill="none" stroke={col} strokeWidth={3.5} opacity={(1 - q) * 0.55} />;
                    })}
                    <circle cx={x + 235} cy={310} r={38} fill={col} />
                    <circle cx={x + 235} cy={310} r={15} fill={C.paperHi} />
                    <line x1={x + 235} y1={310} x2={x + 235 + 30 * Math.cos(-Math.PI / 2 + t * 3)} y2={310 + 30 * Math.sin(-Math.PI / 2 + t * 3)} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
                    <text x={x + 235} y={430} textAnchor="middle" fontFamily={FONT_MATH} fontSize={28} fill={C.ink2}>{c.sub}</text>
                  </g>
                ) : null}
                {c.idx === 1 ? (
                  <g>
                    <line x1={x + 118} y1={318} x2={x + 262} y2={282} stroke={col} strokeWidth={8} strokeLinecap="round" />
                    <line x1={x + 262} y1={282} x2={x + 368} y2={318} stroke={col} strokeWidth={5} strokeLinecap="round" opacity={0.65} />
                    <circle cx={x + 118} cy={318} r={26} fill={C.orange} />
                    <circle cx={x + 262} cy={282} r={26} fill={col} />
                    <circle cx={x + 368} cy={318} r={22} fill={C.violet} />
                    {[0, 1].map(k => {
                      const q = ((h / 40 + k * 0.5) % 1);
                      const px = k === 0 ? lerp(x + 118, x + 262, q) : lerp(x + 262, x + 368, q);
                      const py = k === 0 ? lerp(318, 282, q) : lerp(282, 318, q);
                      return <circle key={k} cx={px} cy={py} r={8} fill={C.white} stroke={col} strokeWidth={3} />;
                    })}
                    <text x={x + 235} y={430} textAnchor="middle" fontFamily={FONT_MATH} fontSize={28} fill={C.ink2}>{c.sub}</text>
                  </g>
                ) : null}
                {c.idx === 2 ? (
                  <g>
                    <circle cx={x + 140} cy={310 + 10 * Math.sin(t * 2)} r={24} fill={C.orange} />
                    <circle cx={x + 330} cy={310 + 10 * Math.sin(t * 4 + 1)} r={24} fill={C.blue} />
                    <line x1={x + 170} y1={310} x2={x + 170 + 130 * p} y2={310} stroke={col} strokeWidth={5} strokeDasharray="7 7" />
                    <rect x={x + 170} y={296} width={130 * p} height={24} rx={12} fill={col} opacity={0.2} />
                    <text x={x + 235} y={268} textAnchor="middle" fontFamily={FONT_MATH} fontSize={28} fill={col}>X_ij {p > 0.6 ? '> 0' : ''}</text>
                    <text x={x + 235} y={430} textAnchor="middle" fontFamily={FONT_MATH} fontSize={28} fill={C.ink2}>{c.sub}</text>
                  </g>
                ) : null}
              </g>
            );
          })}
        </svg>
      </div>
      <div style={{position: 'absolute', left: 104, top: 860, width: 1712, display: 'flex', gap: 20}}>
        <Tag f={h} start={230} color={C.orange} rotate={-1.5} size={27}>节点给节律</Tag>
        <Tag f={h} start={252} color={C.teal} rotate={1} size={27}>边给邻接</Tag>
        <Tag f={h} start={274} color={C.blue} rotate={-1} size={27}>差异给方向</Tag>
        <div style={{flex: 1}} />
        <div style={{opacity: easeOutCubic(progress(h, 300, 350)), display: 'flex', alignItems: 'center', fontFamily: FONT_ZH, fontSize: 30, fontWeight: 700, color: C.ink2}}>
          其余结构，都是它们长出来的
        </div>
      </div>
      <Footnote>节点弦是因果节点的连接形态 · 三个变量只是最小原料，不预设全局结构 · 下一步：测量为什么不对易</Footnote>
    </AbsoluteFill>
  );
};

const FlowLine = ({d, f, color}) => (
  <path d={d} fill="none" stroke={color} strokeWidth={3} strokeDasharray="5 11" strokeDashoffset={(-f * 1.8) % 48} opacity={0.5} />
);

export const NodeStringScene = ({frame}) => {
  const f = frame;
  const oldOp = 1 - easeOutCubic(progress(f, 1248, 1274));
  const extA = beatStyle(f, 1250, 1910, 20, 16, 22);
  const extB = beatStyle(f, 1900, 2516, 20, 14, 22);
  const extC = beatStyle(f, 2506, 3240, 20, 16, 22);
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
      {extC.opacity > 0 ? (
        <AbsoluteFill style={extC}>
          <NodeExtC h={f - 2506} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
