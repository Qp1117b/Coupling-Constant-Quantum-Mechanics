import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, CH_COLORS, CH_SOFT, FONT_ZH, FONT_MATH, FONT_MONO} from '../theme';
import {progress, easeOutCubic, enter, beat, beatStyle, lerp} from '../anim';
import {Footnote, Panel, Kicker, M} from '../components';
import {KineticText, Tag} from '../vibe';

const CHANNELS = [
  {name: '产', symbol: 'P', desc: '自身产出', sign: '+', color: C.orange, soft: C.orangeSoft},
  {name: '持', symbol: '−m', desc: '维持代价 m（≡E）', sign: '−', color: C.gold, soft: C.goldSoft},
  {name: '收', symbol: 'I', desc: '外部流入', sign: '+', color: C.blue, soft: C.blueSoft},
  {name: '支', symbol: '−O', desc: '对外支付', sign: '−', color: C.teal, soft: C.tealSoft},
  {name: '余', symbol: '−R', desc: '留存余量', sign: '−', color: C.violet, soft: C.violetSoft},
];

const DIAG = [
  {t: 'P', color: C.orange, soft: C.orangeSoft},
  {t: '−m', color: C.gold, soft: C.goldSoft},
  {t: 'I', color: C.blue, soft: C.blueSoft},
  {t: '−O', color: C.teal, soft: C.tealSoft},
  {t: '−R', color: C.violet, soft: C.violetSoft},
];

// 04 · 五通道账（162–222 s）：前 33 s 保留旧节奏；后 27 s 推进到 N 阶五维与 4+1 分解
const LedgerSceneOld = ({frame, duration}) => {
  const f = frame;
  const matrixIn = easeOutCubic(progress(f, 900, 960));
  const splitIn = 1 - easeOutCubic(progress(f, 900, 955));

  const tracePulse = 0.5 + 0.5 * Math.sin(f / 26);

  return (
    <AbsoluteFill style={{fontFamily: FONT_ZH, color: C.ink}}>
      {/* 顶部标题 */}
      <div style={{position: 'absolute', left: 104, top: 148, width: 1700}}>
        <Kicker color={C.teal} style={{marginBottom: 14}}>五通道账 · 4+1 分解</Kicker>
        <div style={{fontSize: 72, fontWeight: 700, lineHeight: 1.1, letterSpacing: '0.01em', ...enter(f, -8, 26, 26)}}>
          每个节点，都是一本五通道的账。
        </div>
      </div>

      {/* 左侧：五列账目 */}
      <svg width={1010} height={430} viewBox="0 0 1010 430" style={{position: 'absolute', left: 86, top: 318, overflow: 'visible'}}>
        {CHANNELS.map((ch, i) => {
          const x = 34 + i * 180;
          const st = enter(f, 12 + i * 12, 26, 38);
          const y = 0;
          const colWave = 0.5 + 0.5 * Math.sin(f / 23 - i * 0.9);
          return (
            <g key={ch.name} style={{opacity: st.opacity, transform: `translateY(${38 * (1 - easeOutCubic(progress(f, 12 + i * 12, 38 + i * 12)))}px)`}}>
              <rect x={x} y={y} width={152} height={356} rx={22} fill={ch.soft} stroke={ch.color} strokeWidth={2.6} />
              {/* 逐列呼吸的浅色波：只改背景明度，不遮字 */}
              <rect x={x + 3} y={y + 3} width={146} height={350} rx={19} fill={C.paperHi} opacity={0.32 * colWave} />
              <rect x={x + 26} y={y + 18} width={100} height={7} rx={3.5} fill={ch.color} />
              <text x={x + 76} y={y + 104} textAnchor="middle" fontFamily={FONT_ZH} fontSize={54} fontWeight={700} fill={C.ink}>
                {ch.name}
              </text>
              <text x={x + 76} y={y + 206} textAnchor="middle" fontFamily={FONT_MATH} fontSize={56} fill={ch.color}>
                {ch.symbol}
              </text>
              <line x1={x + 30} y1={y + 246} x2={x + 122} y2={y + 246} stroke={ch.color} strokeWidth={2} opacity={0.5} />
              <text x={x + 76} y={y + 300} textAnchor="middle" fontFamily={FONT_ZH} fontSize={28} fill={C.ink2}>
                {ch.desc}
              </text>
            </g>
          );
        })}
      </svg>

      {/* 余额恒等式：略收字号、增加行间呼吸，避免大公式压住下方小字 */}
      <div style={{position: 'absolute', left: 108, top: 708, width: 925, textAlign: 'center'}}>
        <div style={{fontSize: 26, color: C.mute, letterSpacing: '0.16em', ...enter(f, 100, 24, 16)}}>余额恒等式 · 五通道零和</div>
        <div style={{fontFamily: FONT_MATH, fontSize: 66, marginTop: 10, lineHeight: 1.22, ...enter(f, 116, 26, 24)}}>
          P + I = O + E + R
        </div>
        <div style={{fontFamily: FONT_MATH, fontSize: 35, marginTop: 26, color: C.ink2, ...enter(f, 150, 24, 18)}}>
          x = (P, −m, I, −O, −R)<sup style={{fontSize: '0.6em'}}>T</sup> ∈ H，
          Σx = 0
        </div>
      </div>

      {/* 右侧面板：4+1 → 5×5 对角矩阵 */}
      <Panel style={{left: 1090, top: 280, width: 710, height: 652, overflow: 'hidden', transform: `translateY(${(Math.sin(f / 62) * 5).toFixed(2)}px)`}}>
        {/* 4+1 分解 */}
        <div style={{position: 'absolute', inset: 0, padding: '24px 38px', opacity: splitIn}}>
          <div style={{fontSize: 41, fontWeight: 700, lineHeight: 1.15}}>4 + 1 分解</div>
          <div style={{fontSize: 26, color: C.ink2, marginTop: 6, letterSpacing: '0.02em'}}>四个活性通道 + 一个历史 / 记忆核扇区</div>

          <div style={{display: 'flex', gap: 10, marginTop: 18}}>
            {CHANNELS.slice(0, 4).map((ch, i) => {
              const st = enter(f, 70 + i * 14, 22, 18);
              return (
                <div
                  key={ch.name}
                  style={{
                    width: 135,
                    height: 88,
                    borderRadius: 15,
                    background: ch.soft,
                    border: `2px solid ${ch.color}`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    ...st,
                  }}
                >
                  <div style={{fontSize: 35, fontWeight: 700, lineHeight: 1.05}}>{ch.name}</div>
                  <div style={{fontFamily: FONT_MATH, fontSize: 29, color: ch.color, marginTop: 1}}>{ch.symbol}</div>
                </div>
              );
            })}
          </div>

          <div style={{fontFamily: FONT_MATH, fontSize: 36, marginTop: 16, lineHeight: 1.25, ...enter(f, 170, 24, 16)}}>
            u = (P, −m, I, −O)<sup style={{fontSize: '0.58em'}}>T</sup> ∈ ℝ⁴
          </div>
          <div style={{fontFamily: FONT_MATH, fontSize: 34, marginTop: 8, color: C.ink2, lineHeight: 1.3, ...enter(f, 210, 24, 16)}}>
            R<sup style={{fontSize: '0.56em'}}>(n)</sup> = P − E + I − O
            <span style={{fontFamily: FONT_ZH, fontSize: 25, color: C.mute, marginLeft: 14}}>单层余量</span>
          </div>

          <div style={{marginTop: 16, padding: '12px 18px', borderRadius: 16, border: `2px dashed ${C.violet}`, background: 'rgba(124,77,224,0.055)', ...enter(f, 290, 24, 18)}}>
            <div style={{fontFamily: FONT_MATH, fontSize: 32, lineHeight: 1.3}}>
              R<sub style={{fontSize: '0.56em'}}>i</sub> = Σ<sub style={{fontSize: '0.56em'}}>n</sub> R<sub style={{fontSize: '0.56em'}}>i</sub><sup style={{fontSize: '0.56em'}}>(n)</sup>
              <span style={{fontFamily: FONT_ZH, fontSize: 25, color: C.ink2, marginLeft: 14}}>历史总余量</span>
            </div>
            <div style={{fontSize: 25, color: C.ink2, marginTop: 6, lineHeight: 1.45}}>
              当前层的四维向量读不出完整历史与路径；
              <br />
              它们保存在历史场 / 记忆核扇区。
            </div>
          </div>

          <div style={{fontSize: 25, color: C.mute, marginTop: 12}}>
            4+1 约化与张量—能动张量焊接未闭合（构造）。
          </div>
        </div>

        {/* 5×5 对角矩阵 */}
        <div style={{position: 'absolute', inset: 0, padding: '24px 38px', opacity: matrixIn}}>
          <div style={{fontSize: 41, fontWeight: 700, lineHeight: 1.15}}>写成矩阵</div>
          <div style={{fontSize: 26, color: C.ink2, marginTop: 6}}>五通道零和空间 ≅ sl₅ 的对角 Cartan 子代数</div>

          <div style={{position: 'relative', width: 344, height: 326, margin: '8px auto 0'}}>
            {/* 沿矩阵边框流动的虚线框 */}
            <svg width={344} height={326} viewBox="0 0 344 326" style={{position: 'absolute', left: 0, top: 0}}>
              <rect
                x={13}
                y={10}
                width={318}
                height={304}
                rx={24}
                fill="none"
                stroke={C.violet}
                strokeWidth={2.6}
                strokeDasharray="10 12"
                strokeDashoffset={(-f * 1.1).toFixed(1)}
                opacity={0.42}
              />
            </svg>
            {/* 方括号 */}
            <div style={{position: 'absolute', left: 10, top: 18, bottom: 18, width: 4, background: C.ink}} />
            <div style={{position: 'absolute', left: 10, top: 18, width: 24, height: 4, background: C.ink}} />
            <div style={{position: 'absolute', left: 10, bottom: 18, width: 24, height: 4, background: C.ink}} />
            <div style={{position: 'absolute', right: 10, top: 18, bottom: 18, width: 4, background: C.ink}} />
            <div style={{position: 'absolute', right: 10, top: 18, width: 24, height: 4, background: C.ink}} />
            <div style={{position: 'absolute', right: 10, bottom: 18, width: 24, height: 4, background: C.ink}} />

            <div style={{position: 'absolute', left: 36, top: 20, display: 'grid', gridTemplateColumns: 'repeat(5, 54px)', gridAutoRows: '54px', gap: 4}}>
              {Array.from({length: 25}).map((_, idx) => {
                const r = Math.floor(idx / 5);
                const c = idx % 5;
                const isD = r === c;
                const cellIn = isD ? easeOutCubic(progress(f, 930 + r * 34, 975 + r * 34)) : easeOutCubic(progress(f, 954, 1000));
                if (isD) {
                  const d = DIAG[r];
                  return (
                    <div
                      key={idx}
                      style={{
                        width: 54,
                        height: 54,
                        borderRadius: 11,
                        background: d.soft,
                        border: `2px solid ${d.color}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: FONT_MATH,
                        fontSize: r === 0 || r === 2 ? 28 : 25,
                        color: C.ink,
                        opacity: cellIn,
                        transform: `scale(${(lerp(0.8, 1, cellIn) * (1 + 0.035 * Math.sin(f / 18 - r * 0.9))).toFixed(4)})`,
                        boxShadow: `0 0 ${(10 + 7 * Math.sin(f / 18 - r * 0.9)).toFixed(1)}px ${d.color}55`,
                      }}
                    >
                      {d.t}
                    </div>
                  );
                }
                return (
                  <div
                    key={idx}
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 11,
                      border: '1px solid rgba(19,22,28,0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: FONT_MATH,
                      fontSize: 22,
                      color: 'rgba(19,22,28,0.28)',
                      opacity: cellIn,
                    }}
                  >
                    0
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{marginTop: 2, textAlign: 'center', fontFamily: FONT_MATH, fontSize: 34, lineHeight: 1.3}}>
            tr H = P − E + I − O − R = 0
          </div>
          <div style={{textAlign: 'center', fontSize: 28, fontWeight: 700, marginTop: 6, color: C.ink2}}>
            无迹对角矩阵 ↔ Cartan(sl₅)
          </div>
          <div style={{textAlign: 'center', fontSize: 30, fontWeight: 700, marginTop: 12, color: C.violet, opacity: easeOutCubic(progress(f, 1520, 1570))}}>
            五个通道，也因此成了五个顶点。
          </div>
        </div>
      </Panel>

      <Footnote>余额恒等式是记账约束 · 4+1 约化与张量—能动张量焊接未闭合 · 历史总量不能由当前层单独读出</Footnote>
    </AbsoluteFill>
  );
};

const CH5 = [
  {k: '产', c: C.orange},
  {k: '持', c: C.gold},
  {k: '收', c: C.blue},
  {k: '支', c: C.teal},
  {k: '余', c: C.violet},
];

const LedgerExtA = ({h}) => {
  const cx = 150;
  const cy = 282;
  const neighbors = [
    {x: 870, y: 130, i: 1},
    {x: 870, y: 235, i: 2},
    {x: 870, y: 340, i: 3},
    {x: 870, y: 445, i: 4},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 104, top: 128}}>
        <Kicker color={C.teal}>五通道账 · N 阶五维张量</Kicker>
      </div>
      <div style={{position: 'absolute', left: 104, top: 180, fontFamily: FONT_ZH, fontSize: 72, fontWeight: 800, color: C.ink}}>
        一个节点，连向多个节点。
      </div>
      <Panel style={{left: 104, top: 292, width: 1000, height: 592, overflow: 'hidden'}}>
        <svg width={1000} height={592} viewBox="0 0 1000 592">
          {CH5.map((c, i) => (
            <g key={c.k} opacity={easeOutCubic(progress(h, i * 12, 40 + i * 12))}>
              <rect x={44 + i * 104} y={26} width={88} height={44} rx={12} fill={c.c} opacity={0.16} stroke={c.c} strokeWidth={2.5} />
              <text x={88 + i * 104} y={57} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fontWeight={700} fill={c.c}>{c.k}</text>
            </g>
          ))}
          <text x={956} y={57} textAnchor="end" fontFamily={FONT_MATH} fontSize={29} fill={C.ink2}>5 维：产 · 持 · 收 · 支 · 余</text>
          {neighbors.map((nd, i) => {
            const on = easeOutCubic(progress(h, 40 + i * 60, 170 + i * 60));
            const xEnd = lerp(455, nd.x, on);
            const vx = 545;
            const vy = nd.y;
            return (
              <g key={nd.i}>
                <path d={`M ${cx} ${cy} C ${cx + 210} ${cy}, 300 ${vy}, 455 ${vy} L ${xEnd} ${vy}`} fill="none" stroke={C.ink} strokeWidth={4.5} opacity={0.45} strokeDasharray={nd.i > 2 ? '7 8' : 'none'} />
                {/* 每条边带一组 5 维通道 */}
                <g opacity={easeOutCubic(progress(h, 150 + i * 70, 220 + i * 70))}>
                  {CH5.map((c, k) => (
                    <rect key={c.k} x={vx - 82 + k * 34} y={vy - 44} width={26} height={50} rx={7} fill={c.c} opacity={0.86} />
                  ))}
                  <text x={vx} y={vy + 38} textAnchor="middle" fontFamily={FONT_ZH} fontSize={20} fill={C.ink2}>第 {nd.i} 条边 · 五维向量</text>
                </g>
                <circle cx={nd.x} cy={nd.y} r={30} fill={C.teal} opacity={0.15} />
                <circle cx={nd.x} cy={nd.y} r={22} fill={C.teal} />
                <text x={nd.x} y={nd.y + 48} textAnchor="middle" fontFamily={FONT_MATH} fontStyle="italic" fontSize={25} fill={C.ink2}>
                  j<tspan baselineShift="sub" fontSize={15}>{nd.i}</tspan>
                </text>
              </g>
            );
          })}
          <circle cx={cx} cy={cy} r={60 + 5 * Math.sin(h / 18)} fill={C.orange} opacity={0.14} />
          <circle cx={cx} cy={cy} r={42} fill={C.orange} stroke={C.ink} strokeWidth={4} />
          <text x={cx} y={cy + 11} textAnchor="middle" fontFamily={FONT_MATH} fontStyle="italic" fontSize={36} fill={C.white}>i</text>
          <text x={cx} y={cy + 78} textAnchor="middle" fontFamily={FONT_ZH} fontSize={23} fill={C.ink2}>一个节点 · 多个邻居</text>
          <rect x={270} y={514} width={640} height={54} rx={16} fill={C.white} stroke={C.orange} strokeWidth={2.5} />
          <text x={590} y={549} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fill={C.ink}>N 阶：连接多个节点 × 5 维：五个通道</text>
        </svg>
      </Panel>
      <div style={{position: 'absolute', left: 1160, top: 236, width: 656}}>
        <Kicker color={C.teal}>完整多体供需</Kicker>
        <div style={{marginTop: 18, fontFamily: FONT_ZH, fontWeight: 800, fontSize: 66, lineHeight: 1.22, color: C.ink}}>
          一个节点，<br />五个通道，<br />连向多个节点。
        </div>
        <div style={{width: 76, height: 7, background: C.teal, marginTop: 22, marginBottom: 20, borderRadius: 4}} />
        <div style={{fontFamily: FONT_ZH, fontSize: 28, lineHeight: 1.62, color: C.ink2}}>
          二阶矩阵只能写两两关系；一个节点同时面对多体供需，必须用 N 阶张量：每条边都携带五维向量。
        </div>
        <div style={{marginTop: 20, padding: '14px 18px', borderRadius: 16, border: '2px solid rgba(19,22,28,0.16)', background: 'rgba(255,253,248,0.75)', fontFamily: FONT_ZH, fontSize: 22, lineHeight: 1.55, color: C.mute}}>
          顺序：产 → 持 → 收 → 支 → 余（先收后支）。余 = 历史—积累—剩余，不只是一步余额。
        </div>
      </div>
      <Footnote>构造 · N 阶五维张量描述多体因果供需 · 具体指标结构与相变/对称性约化待形式化</Footnote>
    </AbsoluteFill>
  );
};

const LedgerExtB = ({h}) => {
  const p1 = easeOutCubic(progress(h, 30, 340));
  const p2 = easeOutCubic(progress(h, 200, 470));
  const gridSize = 4;
  const cell = 58;
  const gap = 8;
  const gx = 424;
  const gy = 164;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 104, top: 128}}>
        <Kicker color={C.violet}>4 + 1 分解 · 相变与对称性</Kicker>
      </div>
      <div style={{position: 'absolute', left: 104, top: 180, fontFamily: FONT_ZH, fontSize: 72, fontWeight: 800, color: C.ink}}>
        完整五维，折成 4 + 1。
      </div>
      <Panel style={{left: 104, top: 292, width: 1000, height: 592, overflow: 'hidden'}}>
        <svg width={1000} height={592} viewBox="0 0 1000 592">
          {/* 五层通道 */}
          {CH5.map((c, i) => {
            const isRem = i === 4;
            const op = isRem ? 1 - 0.55 * p2 : 1 - 0.35 * p1;
            const x = isRem ? lerp(54, 720, p2) : 54;
            return (
              <g key={c.k} opacity={op}>
                <rect x={x} y={82 + i * 88} width={276} height={66} rx={16} fill={c.c} opacity={0.15} stroke={c.c} strokeWidth={3} />
                <text x={x + 26} y={82 + i * 88 + 44} fontFamily={FONT_ZH} fontSize={30} fontWeight={700} fill={c.c}>{c.k}</text>
                <text x={x + 246} y={82 + i * 88 + 43} textAnchor="end" fontFamily={FONT_MATH} fontSize={27} fill={C.ink2}>
                  {i === 0 ? 'P' : i === 1 ? '−m' : i === 2 ? 'I' : i === 3 ? '−O' : '−R'}
                </text>
              </g>
            );
          })}
          {/* 折叠箭头 */}
          <g opacity={easeOutCubic(progress(h, 120, 220))}>
            <path d="M 344 316 C 376 316, 386 300, 412 296" fill="none" stroke={C.ink2} strokeWidth={4} strokeLinecap="round" />
            <path d="M 400 282 L 416 296 L 398 308" fill="none" stroke={C.ink2} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
            <text x={352} y={258} fontFamily={FONT_ZH} fontSize={21} fill={C.ink2}>相变 / 对称性</text>
          </g>
          {/* 4×4 二阶块 */}
          <g opacity={easeOutCubic(progress(h, 130, 240))}>
            {Array.from({length: gridSize}).map((_, r) =>
              Array.from({length: gridSize}).map((__, c) => {
                const appear = easeOutCubic(progress(h, 170 + (r + c) * 22, 230 + (r + c) * 22));
                const col = CH5[r]?.c || C.ink;
                return (
                  <g key={`${r}-${c}`} opacity={appear}>
                    <rect x={gx + c * (cell + gap)} y={gy + r * (cell + gap)} width={cell} height={cell} rx={10} fill={col} opacity={0.22 + 0.1 * ((r + c) % 2)} stroke={col} strokeWidth={2.5} />
                    <text x={gx + c * (cell + gap) + cell / 2} y={gy + r * (cell + gap) + cell / 2 + 8} textAnchor="middle" fontFamily={FONT_MATH} fontSize={20} fill={C.ink2}>
                      {r === c ? '·' : '0'}
                    </text>
                  </g>
                );
              })
            )}
            <text x={gx + 128} y={gy - 24} textAnchor="middle" fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.ink}>二阶 4 维（4×4）</text>
            <text x={gx + 128} y={gy + 4 * (cell + gap) + 34} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fill={C.violet}>能动张量原型？（焊接未闭合）</text>
          </g>
          {/* 余维 → 记忆核 */}
          <g opacity={easeOutCubic(progress(h, 300, 420))}>
            <rect x={716} y={300} width={258} height={216} rx={22} fill={C.violet} opacity={0.1} stroke={C.violet} strokeWidth={3} />
            <text x={736} y={338} fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.violet}>余维 → 历史记忆</text>
            <polyline
              points={Array.from({length: 50}).map((_, i) => {
                const x = 736 + i * 4.3;
                const y = 418 - 42 * Math.exp(-i * 0.055) * Math.sin(i * 0.62 - h / 20);
                return `${x.toFixed(1)},${y.toFixed(1)}`;
              }).join(' ')}
              fill="none"
              stroke={C.violet}
              strokeWidth={4}
              strokeLinecap="round"
            />
            <text x={736} y={480} fontFamily={FONT_MATH} fontSize={29} fill={C.ink}>K(t) · H(t)</text>
            <text x={848} y={478} fontFamily={FONT_ZH} fontSize={20} fill={C.mute}>非马尔可夫</text>
          </g>
          <text x={500} y={556} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fill={C.ink2}>四个活性通道进入标准张量；余维不丢，由记忆核承担</text>
        </svg>
      </Panel>
      <div style={{position: 'absolute', left: 1160, top: 236, width: 656}}>
        <Kicker color={C.violet}>4 活性 + 1 历史</Kicker>
        <div style={{marginTop: 18, fontFamily: FONT_ZH, fontWeight: 800, fontSize: 64, lineHeight: 1.24, color: C.ink}}>
          四维给能动张量，<br />余维交给记忆核。
        </div>
        <div style={{width: 76, height: 7, background: C.violet, marginTop: 22, marginBottom: 20, borderRadius: 4}} />
        <div style={{fontFamily: FONT_ZH, fontSize: 28, lineHeight: 1.62, color: C.ink2}}>
          相变与对称性，让完整结构在可观测层折叠成二阶四维张量——能动张量原型；余维不丢，它转由非马尔可夫记忆核承担。
        </div>
        <div style={{marginTop: 20, padding: '14px 18px', borderRadius: 16, border: '2px solid rgba(19,22,28,0.16)', background: 'rgba(255,253,248,0.75)', fontFamily: FONT_ZH, fontSize: 22, lineHeight: 1.55, color: C.mute}}>
          边界：4+1 约化与张量—能动张量焊接未闭合；这是构造方向，不是已证定理。
        </div>
      </div>
      <Footnote>构造方向 · 4+1 约化与张量—能动张量焊接未闭合 · 余维由 K(t) / H(t) 承担仍待形式化</Footnote>
    </AbsoluteFill>
  );
};

const LedgerExtC = ({h}) => {
  const chans = [
    {k: '产 P', c: C.orange},
    {k: '持 −m', c: C.gold},
    {k: '收 I', c: C.blue},
    {k: '支 −O', c: C.teal},
    {k: '余 −R', c: C.violet},
  ];
  const t = h / 60;
  const lit = Math.floor(h / 42) % 5;
  const ix = 330;
  const iy = 500;
  const jx = 1010;
  const jy = 500;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 104, top: 128}}>
        <Kicker color={C.orange}>五通道账 · 连接两个节点</Kicker>
      </div>
      <div style={{position: 'absolute', left: 104, top: 178, width: 1712}}>
        <KineticText text="每一笔账，都连着**两个节点**。" f={h} start={6} size={64} weight={800} accent={C.orange} accentBg={C.orangeSoft} stagger={2} />
      </div>
      <div style={{position: 'absolute', left: 104, top: 292, width: 1712, height: 640}}>
        <svg width={1712} height={640} viewBox="0 0 1712 640">
          {chans.map((ch, i) => {
            const dy = -50 + i * 25;
            const dx = Math.sqrt(60 * 60 - dy * dy);
            const sx = ix + dx;
            const sy = iy + dy;
            const ex = jx - dx;
            const ey = jy + dy;
            const on = i === lit;
            const pin = easeOutCubic(progress(h, 20 + i * 18, 50 + i * 18));
            const mid = 500 + (i - 2) * 36;
            const apex = mid + 0.25 * (sy - mid);
            return (
              <g key={ch.k} opacity={pin}>
                <path d={`M ${sx} ${sy} C ${ix + 210} ${mid}, ${jx - 210} ${mid}, ${ex} ${ey}`} fill="none" stroke={ch.c} strokeWidth={on ? 7 : 4} opacity={on ? 0.95 : 0.5} strokeDasharray="12 10" strokeDashoffset={(-h * (1.6 + i * 0.2)) % 88} />
                <text x={670} y={apex - 24} textAnchor="middle" fontFamily={FONT_ZH} fontSize={20} fontWeight={700} fill={ch.c} stroke="rgba(255,252,244,0.94)" strokeWidth={5} style={{paintOrder: 'stroke'}} opacity={on ? 1 : 0.78}>{ch.k}</text>
                {[0, 1].map(k => {
                  const q = (((h / 54 + k * 0.5 + i * 0.13) % 1) + 1) % 1;
                  const u = 1 - q;
                  const x = u * u * u * sx + 3 * u * u * q * (ix + 210) + 3 * u * q * q * (jx - 210) + q * q * q * ex;
                  const y = u * u * u * sy + 3 * u * u * q * mid + 3 * u * q * q * mid + q * q * q * ey;
                  return <circle key={k} cx={x} cy={y} r={8} fill={C.white} stroke={ch.c} strokeWidth={3.5} opacity={on ? 1 : 0.6} />;
                })}
              </g>
            );
          })}
          <circle cx={ix} cy={iy} r={60 + 4 * Math.sin(t * 3)} fill={C.paperHi} stroke={C.ink} strokeWidth={5} />
          <text x={ix} y={iy - 4} textAnchor="middle" fontFamily={FONT_ZH} fontSize={32} fontWeight={800} fill={C.ink}>节点 i</text>
          <text x={ix} y={iy + 28} textAnchor="middle" fontFamily={FONT_MATH} fontSize={24} fill={C.ink2}>源</text>
          <circle cx={jx} cy={jy} r={60 + 4 * Math.sin(t * 3 + 1)} fill={C.paperHi} stroke={C.ink} strokeWidth={5} />
          <text x={jx} y={jy - 4} textAnchor="middle" fontFamily={FONT_ZH} fontSize={32} fontWeight={800} fill={C.ink}>节点 j</text>
          <text x={jx} y={jy + 28} textAnchor="middle" fontFamily={FONT_MATH} fontSize={24} fill={C.ink2}>汇</text>
          {/* 右侧：矩阵格 */}
          <g opacity={easeOutCubic(progress(h, 120, 180))}>
            <rect x={1200} y={150} width={420} height={420} rx={26} fill="rgba(255,252,244,0.78)" stroke="rgba(19,22,28,0.5)" strokeWidth={2.5} />
            <text x={1410} y={198} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fontWeight={700} fill={C.ink}>通道 × 节点对 → 账本矩阵</text>
            {Array.from({length: 5}).map((_, r) =>
              Array.from({length: 5}).map((__, c) => {
                const on = r === lit && c === 3;
                return (
                  <g key={`${r}-${c}`}>
                    <rect x={1240 + c * 66} y={232 + r * 54} width={56} height={44} rx={9} fill={chans[r].c} opacity={on ? 0.95 : 0.16} stroke={chans[r].c} strokeWidth={on ? 3 : 1.4} />
                    <text x={1268 + c * 66} y={260 + r * 54} textAnchor="middle" fontFamily={FONT_MATH} fontSize={18} fill={on ? C.white : C.ink2}>{on ? 'K_ij' : '·'}</text>
                  </g>
                );
              })
            )}
            <text x={1410} y={548} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.mute}>每个通道都有 i→j 的一格</text>
          </g>
        </svg>
      </div>
      <div style={{position: 'absolute', left: 104, top: 900, width: 1712, display: 'flex', gap: 18, alignItems: 'center'}}>
        <Tag f={h} start={190} color={C.orange} rotate={-1.5} size={26}>账本 = 节点之间的五通道流</Tag>
        <span style={{fontFamily: FONT_ZH, fontSize: 28, color: C.ink2, opacity: easeOutCubic(progress(h, 230, 280))}}>下一章：把它拆成十个配对</span>
      </div>
      <Footnote>五通道账本结构示意 · 4+1 约化与焊接未闭合 · 数值与判据仍待推</Footnote>
    </AbsoluteFill>
  );
};

export const LedgerScene = ({frame}) => {
  const f = frame;
  const oldOp = 1 - easeOutCubic(progress(f, 1968, 1994));
  const extA = beat(f, 1970, 2790, 22, 18);
  const extB = beat(f, 2780, 3596, 22, 14);
  const extC = easeOutCubic(progress(f, 3588, 3618));
  return (
    <AbsoluteFill>
      {oldOp > 0 ? (
        <AbsoluteFill style={{opacity: oldOp}}>
          <LedgerSceneOld frame={f} duration={1980} />
        </AbsoluteFill>
      ) : null}
      {extA > 0 ? (
        <AbsoluteFill style={{opacity: extA}}>
          <LedgerExtA h={f - 1980} />
        </AbsoluteFill>
      ) : null}
      {extB > 0 ? (
        <AbsoluteFill style={{opacity: extB}}>
          <LedgerExtB h={f - 2780} />
        </AbsoluteFill>
      ) : null}
      {f >= 3588 ? (
        <AbsoluteFill style={{opacity: extC}}>
          <LedgerExtC h={f - 3610} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
