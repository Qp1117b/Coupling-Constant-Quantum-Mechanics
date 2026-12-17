import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_MONO} from '../theme';
import {progress, easeOutCubic, easeOutBack, easeInOutCubic, lerp, enter, beat, drift} from '../anim';
import {Footnote, Kicker, Panel} from '../components';

const LAYERS = [
  [{id: 'a0', x: 210, y: 470}, {id: 'a1', x: 210, y: 640}, {id: 'a2', x: 210, y: 810}],
  [{id: 'b0', x: 410, y: 400}, {id: 'b1', x: 410, y: 570}, {id: 'b2', x: 410, y: 740}, {id: 'b3', x: 410, y: 890}],
  [{id: 'c0', x: 610, y: 450}, {id: 'c1', x: 610, y: 620}, {id: 'c2', x: 610, y: 790}],
  [{id: 'd0', x: 810, y: 410}, {id: 'd1', x: 810, y: 580}, {id: 'd2', x: 810, y: 750}],
];
const NODES = Object.fromEntries(LAYERS.flat().map(n => [n.id, n]));
const FWD = [
  ['a0', 'b0'], ['a0', 'b1'], ['a1', 'b1'], ['a1', 'b2'], ['a2', 'b2'], ['a2', 'b3'],
  ['b0', 'c0'], ['b1', 'c0'], ['b1', 'c1'], ['b2', 'c1'], ['b2', 'c2'], ['b3', 'c2'],
  ['c0', 'd0'], ['c0', 'd1'], ['c1', 'd1'], ['c1', 'd2'], ['c2', 'd2'],
];
const BACK = [['d0', 'b1'], ['c1', 'a1'], ['d2', 'c0']];

const ROUTE = [
  ['因果供需', '构造', C.orange],
  ['因果序', '分层先行', C.orange],
  ['几何化 / 收支', '五通道', C.gold],
  ['代价 / 张量', 'X, T, Θ', C.teal],
  ['全局最小代价', '变分', C.blue],
  ['边界零点', '? 待推', C.violet],
  ['根系 / Cartan', '? 待推', C.violet],
  ['单形 → LQG/GR', '? 待推', C.ink2],
];

// 08 · 节点弦类因果集路径（396–444 s）：前 36 s 保留旧节奏；后 12 s 明确与因果集的边界
const CausalRouteSceneOld = ({frame}) => {
  const f = frame;
  const layerP = i => easeOutCubic(progress(f, 60 + i * 55, 130 + i * 55));
  const fwdP = i => easeOutCubic(progress(f, 170 + i * 10, 270 + i * 10));
  const backP = i => easeOutCubic(progress(f, 430 + i * 32, 540 + i * 32));
  const phaseA = beat(f, 0, 760, 16, 22);
  const phaseB = beat(f, 760, 1260, 24, 22);
  const phaseC = beat(f, 1250, 1800, 24, 22);
  const phaseD = beat(f, 1790, 2160, 24, 18);

  return (
    <AbsoluteFill style={{fontFamily: FONT_ZH, color: C.ink}}>
      {/* 阶段 A：多层节点—前向边—回边 */}
      <div style={{opacity: phaseA}}>
        <div style={{position: 'absolute', left: 104, top: 138, width: 1712}}>
          <Kicker color={C.orange} style={{marginBottom: 12}}>节点弦类因果集路径 · 构造读法</Kicker>
          <div style={{fontSize: 66, fontWeight: 700, lineHeight: 1.1, ...enter(f, 6, 24, 24)}}>
            先有生产先行，才有因果序。
          </div>
          <div style={{fontSize: 31, color: C.ink2, marginTop: 14, ...enter(f, 24, 24, 16)}}>
            不是传统因果集的全局局部有限偏序：前向生产边按层给出严格先行，回边是反馈／剩余回流。
          </div>
        </div>

        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
          {/* 层轴 */}
          <line x1={104} y1={940} x2={950} y2={940} stroke={C.ink} strokeWidth={2.5} opacity={0.32} />
          {['τ = 0', 'τ = 1', 'τ = 2', 'τ = 3'].map((lab, i) => (
            <text key={lab} x={187 + i * 200} y={988} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fill={C.mute}>
              {lab}
            </text>
          ))}
          {/* 前向生产边 */}
          {FWD.map(([a, b], i) => {
            const A = NODES[a];
            const B = NODES[b];
            const p = fwdP(i);
            return (
              <line
                key={`${a}-${b}`}
                x1={A.x}
                y1={A.y}
                x2={A.x + (B.x - A.x) * p}
                y2={A.y + (B.y - A.y) * p}
                stroke={C.orange}
                strokeWidth={2.8}
                opacity={0.45}
              />
            );
          })}
          {/* 回边反馈 */}
          {BACK.map(([a, b], i) => {
            const A = NODES[a];
            const B = NODES[b];
            const p = backP(i);
            const mx = (A.x + B.x) / 2;
            const my = Math.min(A.y, B.y) - 78 - i * 14;
            const len = 520;
            return (
              <path
                key={`back-${a}-${b}`}
                d={`M ${A.x} ${A.y} Q ${mx} ${my} ${B.x} ${B.y}`}
                fill="none"
                stroke={C.violet}
                strokeWidth={4}
                strokeDasharray="10 9"
                strokeDashoffset={-((1 - p) * len + f * 0.7)}
                opacity={p * 0.82}
              />
            );
          })}
          {/* 节点 */}
          {LAYERS.flat().map((n, i) => {
            const layer = LAYERS.findIndex(L => L.some(x => x.id === n.id));
            const p = easeOutBack(progress(f, 40 + layer * 55 + (i % 3) * 8, 105 + layer * 55 + (i % 3) * 8));
            const pulse = 1 + 0.08 * Math.sin(f / 28 + i * 0.8);
            const backTarget = BACK.some(([, b]) => b === n.id);
            return (
              <g key={n.id} transform={`translate(${n.x} ${n.y}) scale(${Math.max(0.001, p)})`}>
                <circle r={32 * pulse} fill={C.paperHi} stroke={backTarget ? C.violet : C.orange} strokeWidth={5} />
                <circle r={12} fill={backTarget ? C.violet : C.orange} />
              </g>
            );
          })}
          {/* 图例 */}
          <g transform="translate(118 1020)">
            <line x1={0} y1={0} x2={54} y2={0} stroke={C.orange} strokeWidth={3.5} />
            <text x={68} y={8} fontFamily={FONT_ZH} fontSize={24} fill={C.ink2}>前向生产边</text>
            <line x1={260} y1={0} x2={314} y2={0} stroke={C.violet} strokeWidth={3.5} strokeDasharray="8 7" />
            <text x={328} y={8} fontFamily={FONT_ZH} fontSize={24} fill={C.ink2}>回边反馈 / 剩余回流</text>
          </g>
        </svg>

        <Panel style={{left: 1050, top: 320, width: 766, height: 255, padding: '28px 34px', borderTop: `8px solid ${C.orange}`}}>
          <div style={{fontSize: 33, fontWeight: 700, marginBottom: 16}}>前向边：先支付，再生产</div>
          <div style={{fontFamily: FONT_MATH, fontSize: 41, color: C.orange, marginBottom: 14}}>
            C<sub>j</sub> ≤ R<sub>i</sub><sup>(−)</sup>
          </div>
          <div style={{fontSize: 26, color: C.ink2, lineHeight: 1.5}}>
            节点先完成自身再生产，再向新节点支付；按层取传递闭包，得到逐层无环的严格先行关系。
          </div>
        </Panel>
        <Panel style={{left: 1050, top: 610, width: 766, height: 250, padding: '28px 34px', borderTop: `8px solid ${C.violet}`}}>
          <div style={{fontSize: 33, fontWeight: 700, marginBottom: 16}}>回边：反馈，不进入先行序</div>
          <div style={{fontSize: 27, color: C.ink2, lineHeight: 1.55}}>
            回边属于交易、反馈与剩余回流，允许有向环。传统因果集的局部有限性只在我们调用外部标准结果时，作为粗粒化极限的附加条件。
          </div>
        </Panel>
        <Footnote>
          节点弦类因果集路径 · 元素＝节点／再生产事件与因果边 · 不把 A₄ 五个顶点当因果集 · 外部标准因果集仅作对照（Surya, arXiv:1103.6272）
        </Footnote>
      </div>

      {/* 阶段 B：因果序 → 几何化 → 代价 */}
      <div style={{opacity: phaseB}}>
        <div style={{position: 'absolute', left: 104, top: 138, width: 1712}}>
          <Kicker color={C.teal} style={{marginBottom: 12}}>收支几何化 · 账目就是张量</Kicker>
          <div style={{fontSize: 64, fontWeight: 700, lineHeight: 1.1}}>五通道账，把关系变成四维空间。</div>
          <div style={{fontSize: 31, color: C.ink2, marginTop: 14}}>
            产 · 持 · 收 · 支 · 余 → 零和流 x ∈ H ≅ ℝ⁴ → 简单根与 C₄ → 十类配对张量 Θ
          </div>
        </div>
        <div style={{position: 'absolute', left: 104, top: 345, width: 1712, display: 'flex', gap: 22}}>
          {['产', '持', '收', '支', '余'].map((ch, i) => {
            const col = [C.orange, C.gold, C.blue, C.teal, C.violet][i];
            const p = easeOutBack(progress(f, 820 + i * 30, 880 + i * 30));
            return (
              <Panel
                key={ch}
                style={{
                  position: 'relative',
                  width: 310,
                  height: 230,
                  padding: '26px 22px',
                  borderTop: `9px solid ${col}`,
                  transform: `scale(${Math.max(0.001, p)})`,
                  opacity: Math.min(1, p * 1.4),
                }}
              >
                <div style={{fontSize: 70, fontWeight: 700, color: col, textAlign: 'center', lineHeight: 1}}>{ch}</div>
                <div style={{fontSize: 25, color: C.ink2, textAlign: 'center', marginTop: 24}}>
                  {['自身产出 L', '自我维持 m', '外部流入 I', '对外支付 O', '留存 R'][i]}
                </div>
              </Panel>
            );
          })}
        </div>
        <div style={{position: 'absolute', left: 104, top: 640, width: 1712, ...enter(f, 1020, 26, 22)}}>
          <Panel style={{position: 'relative', width: 1712, padding: '26px 34px', borderColor: C.teal}}>
            <div style={{fontFamily: FONT_MATH, fontSize: 39, lineHeight: 1.55, textAlign: 'center'}}>
              x = (L, −m, I, −O, −R) ∈ H = {'{'}Σx = 0{'}'} ≅ ℝ⁴ &nbsp;&nbsp;|&nbsp;&nbsp; C₄ = 2I − A<sub>A₄</sub>，det C₄ = 5
            </div>
            <div style={{fontSize: 26, color: C.ink2, textAlign: 'center', marginTop: 12}}>
              十对通道 ＝ A₄ 十个正根；十维配对空间 ≅ Sym²H（4×4 对称张量）
            </div>
          </Panel>
        </div>
        <div style={{position: 'absolute', left: 104, top: 840, width: 1712, fontSize: 30, color: C.ink2, textAlign: 'center', ...enter(f, 1100, 24, 16)}}>
          这一步是 <strong>静态代数内核</strong>；它不等于“任意因果序自动生成空间”，也不等于 ATG 的价格零点。
        </div>
        <Footnote>
          五通道按 产／持／收／支／余 排列 · C₄ 为简单根迹内积 Gram 矩阵 · 4+1 约化与张量—能动张量焊接未闭合
        </Footnote>
      </div>

      {/* 阶段 C：整条链路的走向 */}
      <div style={{opacity: phaseC}}>
        <div style={{position: 'absolute', left: 104, top: 138, width: 1712}}>
          <Kicker color={C.blue} style={{marginBottom: 12}}>把整条链路放在一屏</Kicker>
          <div style={{fontSize: 62, fontWeight: 700, lineHeight: 1.1}}>从因果供需，一路问到 LQG 与 GR。</div>
        </div>
        <div style={{position: 'absolute', left: 104, top: 300, width: 1712}}>
          {ROUTE.map((r, i) => {
            const row = Math.floor(i / 4);
            const col = i % 4;
            const p = easeOutCubic(progress(f, 1280 + i * 24, 1350 + i * 24));
            return (
              <div
                key={r[0]}
                style={{
                  position: 'absolute',
                  left: col * 422,
                  top: row * 230,
                  width: 390,
                  height: 170,
                  boxSizing: 'border-box',
                  background: 'rgba(255,253,248,0.84)',
                  border: `2.5px solid ${r[2]}`,
                  borderRadius: 18,
                  padding: '22px 26px',
                  opacity: p,
                  transform: `translateY(${(1 - p) * 22}px)`,
                }}
              >
                <div style={{fontFamily: FONT_MONO, fontSize: 22, color: r[2], fontWeight: 700}}>{String(i + 1).padStart(2, '0')}</div>
                <div style={{fontSize: 32, fontWeight: 700, marginTop: 8}}>{r[0]}</div>
                <div style={{fontSize: 23, color: C.mute, marginTop: 6}}>{r[1]}</div>
              </div>
            );
          })}
          <div style={{position: 'absolute', left: 0, top: 560, width: 1712, textAlign: 'center', fontSize: 29, color: C.mute, ...enter(f, 1540, 26, 18)}}>
            前四格：已有静态／构造基础；后四格：ATG、零点、根系、单形—LQG—GR 均需桥接证明
          </div>
        </div>
        <Footnote>
          链路为研究纲领示意 · 不是每条箭头都已证明 · 不存在“把需求写成张量就自动得到大统一”的捷径
        </Footnote>
      </div>

      {/* 阶段 D：同路判定 */}
      <div style={{opacity: phaseD}}>
        <div style={{position: 'absolute', left: 104, top: 138, width: 1712}}>
          <Kicker color={C.violet} style={{marginBottom: 12}}>与差异动力学：同向，还是同路？</Kicker>
          <div style={{fontSize: 66, fontWeight: 700, lineHeight: 1.1}}>方向同源，机制尚未同路。</div>
        </div>
        <Panel style={{left: 104, top: 320, width: 820, height: 500, padding: '32px 38px', borderTop: `9px solid ${C.blue}`}}>
          <div style={{fontSize: 36, fontWeight: 700, color: C.blue, marginBottom: 18}}>同向之处</div>
          <div style={{fontSize: 28, color: C.ink2, lineHeight: 1.65}}>
            都不从光滑时空出发；都从关系、差异与全局约束生成几何骨架；
            ATG 的共享价格与 log-sum-exp 下界，可作为 CQM 全局最小化层的外部证书候选。
          </div>
        </Panel>
        <Panel style={{left: 996, top: 320, width: 820, height: 500, padding: '32px 38px', borderTop: `9px solid ${C.orange}`}}>
          <div style={{fontSize: 36, fontWeight: 700, color: C.orange, marginBottom: 18}}>尚未同路</div>
          <div style={{fontSize: 28, color: C.ink2, lineHeight: 1.65}}>
            ATG 没有 X→N→S→F 五步链，没有节点再生产、支付门槛、回边反馈与历史记忆核；
            A₄ 来自五通道与相变 I，不是价格极小点；零点—根系尚无定理。
          </div>
        </Panel>
        <div style={{position: 'absolute', left: 104, top: 858, width: 1712, textAlign: 'center', fontFamily: FONT_MATH, fontSize: 36, ...enter(f, 1930, 28, 20)}}>
          同路判据 B1–B5：偏序 · 编码 · 代价桥 · 零点→A₄ · 单形→GR
        </div>
        <Footnote>
          差异动力学五步链：X 差异化 → N 扩大化 → X 平均化 → S 危机化 → F 相变 · 详见主文档 §6
        </Footnote>
      </div>
    </AbsoluteFill>
  );
};

const CausalExt = ({h}) => {
  const p = easeOutCubic(progress(h, 30, 560));
  const leftNodes = [
    {x: 110, y: 170}, {x: 240, y: 240}, {x: 130, y: 350}, {x: 330, y: 130},
    {x: 390, y: 330}, {x: 250, y: 470}, {x: 110, y: 520},
  ];
  const leftEdges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 6], [4, 5], [5, 4], [3, 4]];
  const lattice = [];
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c <= r; c++) {
      lattice.push({x: 620 + (c - r / 2) * 86, y: 112 + r * 92});
    }
  }
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 104, top: 128}}>
        <Kicker color={C.teal}>不是传统因果集</Kicker>
      </div>
      <div style={{position: 'absolute', left: 104, top: 180, fontFamily: FONT_ZH, fontSize: 70, fontWeight: 800, color: C.ink}}>
        从节点弦，到类因果集。
      </div>
      <Panel style={{left: 104, top: 292, width: 1000, height: 592, overflow: 'hidden'}}>
        <svg width={1000} height={592} viewBox="0 0 1000 592">
          <text x={230} y={66} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fontWeight={700} fill={C.teal}>节点弦类因果集（本理论）</text>
          {leftEdges.map(([a, b], i) => {
            const A = leftNodes[a];
            const B = leftNodes[b];
            const back = i === 7;
            return (
              <line key={i} x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={back ? C.orange : 'rgba(11,140,125,0.55)'} strokeWidth={back ? 3.5 : 2.5} strokeDasharray={back ? '7 6' : 'none'} />
            );
          })}
          {leftNodes.map((nd, i) => {
            const pulse = 1 + 0.055 * Math.sin(h / 18 + i * 1.2);
            return (
              <g key={i}>
                <circle cx={nd.x} cy={nd.y} r={24 * pulse} fill={C.teal} opacity={0.14} />
                <circle cx={nd.x} cy={nd.y} r={13} fill={C.teal} />
              </g>
            );
          })}
          <text x={230} y={566} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fill={C.mute}>前向边 · 回边 · 多条供需边</text>
          {/* 粗粒化箭头 */}
          <g opacity={easeOutCubic(progress(h, 160, 300))}>
            <line x1={428} y1={300} x2={510} y2={300} stroke={C.ink2} strokeWidth={4} />
            <path d="M 496 286 L 512 300 L 496 314" fill="none" stroke={C.ink2} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
            <text x={470} y={270} textAnchor="middle" fontFamily={FONT_ZH} fontSize={20} fill={C.ink2}>粗粒化极限</text>
          </g>
          {/* 传统因果集菱形 */}
          <g opacity={0.25 + 0.75 * easeOutCubic(progress(h, 260, 540))}>
            <text x={742} y={66} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fontWeight={700} fill={C.ink2}>传统因果集（外部对照）</text>
            {lattice.map((nd, i) => {
              if (i === 0) return null;
              const row = Math.round((nd.y - 112) / 92);
              const parentRow = row - 1;
              // 连到上一行的两个邻居（按最近距离）
              const prev = lattice.filter(v => Math.round((v.y - 112) / 92) === parentRow);
              return prev.map((pv, j) => {
                const d = Math.abs(pv.x - nd.x);
                if (d > 100) return null;
                return <line key={`${i}-${j}`} x1={pv.x} y1={pv.y} x2={nd.x} y2={nd.y} stroke="rgba(68,77,89,0.42)" strokeWidth={2.2} />;
              });
            })}
            {lattice.map((nd, i) => (
              <circle key={i} cx={nd.x} cy={nd.y} r={9} fill={C.ink2} opacity={0.65} />
            ))}
          </g>
          <text x={742} y={566} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fill={C.mute}>光锥格点：只作极限对照</text>
          <rect x={300} y={512} width={400} height={48} rx={13} fill={C.white} stroke={C.teal} strokeWidth={2.5} opacity={easeOutCubic(progress(h, 380, 470))} />
          <text x={500} y={544} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fill={C.ink} opacity={easeOutCubic(progress(h, 380, 470))}>不把 A₄ 五顶点直接当作因果集</text>
        </svg>
      </Panel>
      <div style={{position: 'absolute', left: 1160, top: 236, width: 656}}>
        <Kicker color={C.teal}>粒子路径 vs 连续时空</Kicker>
        <div style={{marginTop: 18, fontFamily: FONT_ZH, fontWeight: 800, fontSize: 64, lineHeight: 1.24, color: C.ink}}>
          先有节点弦，<br />才有粗粒化极限。
        </div>
        <div style={{width: 76, height: 7, background: C.teal, marginTop: 22, marginBottom: 20, borderRadius: 4}} />
        <div style={{fontFamily: FONT_ZH, fontSize: 28, lineHeight: 1.62, color: C.ink2}}>
          节点弦类因果集从多边供需与支付门槛出发；传统因果集只作粗粒化极限的外部对照，不取它的本体论。
        </div>
        <div style={{marginTop: 20, padding: '14px 18px', borderRadius: 16, border: '2px solid rgba(19,22,28,0.16)', background: 'rgba(255,253,248,0.75)', fontFamily: FONT_ZH, fontSize: 22, lineHeight: 1.55, color: C.mute}}>
          外部对照：Surya, arXiv:1103.6272 · 不把 A₄ 五顶点当因果集 · 连续时空从相变与平均化中涌现（待推）
        </div>
      </div>
      <Footnote>节点弦类因果集 ≠ 传统因果集 · 传统因果集只作粗粒化极限对照 · 外部文献只作参照，不引入其本体论</Footnote>
    </AbsoluteFill>
  );
};

export const CausalRouteScene = ({frame}) => {
  const f = frame;
  const oldOp = 1 - easeOutCubic(progress(f, 2148, 2174));
  const extOp = easeOutCubic(progress(f, 2160, 2190));
  return (
    <AbsoluteFill>
      {oldOp > 0 ? (
        <AbsoluteFill style={{opacity: oldOp}}>
          <CausalRouteSceneOld frame={f} />
        </AbsoluteFill>
      ) : null}
      {f >= 2152 ? (
        <AbsoluteFill style={{opacity: extOp}}>
          <CausalExt h={f - 2170} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};