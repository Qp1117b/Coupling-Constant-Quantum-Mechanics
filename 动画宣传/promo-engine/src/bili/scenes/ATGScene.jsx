import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_MONO} from '../theme';
import {progress, easeOutCubic, easeOutBack, easeInOutCubic, enter, beat, lerp, drift} from '../anim';
import {Footnote, Kicker, Panel} from '../components';
import {KineticText, Tag} from '../vibe';

const SITES = [
  {x: 310, y: 660, label: 's₁'},
  {x: 620, y: 560, label: 's₂'},
  {x: 710, y: 760, label: 's₃'},
  {x: 430, y: 860, label: 's₄'},
  {x: 180, y: 790, label: 's₅'},
];
const CX = 430;
const CY = 710;

// 07 · 算术张量几何（330–396 s）：前 42 s 保留旧节奏；后 24 s 推进到全局代价与五步链边界
const ATGSceneOld = ({frame}) => {
  const f = frame;
  const hullPts = SITES.map(s => `${s.x},${s.y}`).join(' ');
  const hullPulse = 1 + 0.015 * Math.sin(f / 38);
  const centerPulse = 1 + 0.05 * Math.sin(f / 29);

  const phase1 = f < 560
    ? 1 - easeOutCubic(progress(f, 536, 560))
    : 0;
  const phase2 = beat(f, 550, 1100, 26, 24);
  const phase3 = beat(f, 1090, 1620, 26, 24);
  const phase4 = beat(f, 1610, 2120, 26, 24);
  const phase5 = beat(f, 2110, 2520, 26, 18);

  const bar12 = easeOutCubic(progress(f, 760, 1020));
  const barShared = easeOutCubic(progress(f, 850, 1080));

  return (
    <AbsoluteFill style={{fontFamily: FONT_ZH, color: C.ink}}>
      {/* 阶段 1：站点、共享指标、价格公式 */}
      <div style={{opacity: phase1}}>
        <div style={{position: 'absolute', left: 104, top: 138, width: 1712}}>
          <Kicker color={C.blue} style={{marginBottom: 12}}>算术张量几何 · 外部数学参照</Kicker>
          <div style={{fontSize: 66, fontWeight: 700, lineHeight: 1.1, ...enter(f, -24, 24, 24)}}>
            共享一次，才有全局价格。
          </div>
          <div style={{fontSize: 32, color: C.ink2, marginTop: 14, ...enter(f, -2, 24, 16)}}>
            同一指标被多个站点共享时，价格不按导线逐根相加，而由站点凸包的均宽决定。
          </div>
        </div>

        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
          <polygon
            points={hullPts}
            fill={C.blueSoft}
            stroke={C.blue}
            strokeWidth={4}
            strokeDasharray="12 10"
            strokeDashoffset={(-f * 0.45).toFixed(2)}
            opacity={0.72 * easeOutCubic(progress(f, 20, 190))}
            transform={`translate(${CX} ${CY}) scale(${hullPulse}) translate(${-CX} ${-CY})`}
          />
          {SITES.map((s, i) => {
            const inP = easeOutBack(progress(f, 36 + i * 18, 88 + i * 18));
            const rayP = easeOutCubic(progress(f, 100 + i * 16, 210 + i * 16));
            const pulse = 1 + 0.13 * Math.sin(f / 22 + i * 1.1);
            return (
              <g key={s.label}>
                <line
                  x1={CX}
                  y1={CY}
                  x2={lerp(CX, s.x, rayP)}
                  y2={lerp(CY, s.y, rayP)}
                  stroke={i % 2 === 0 ? C.orange : C.blue}
                  strokeWidth={3.5}
                  opacity={0.58}
                />
                <circle cx={s.x} cy={s.y} r={34 * inP} fill={C.paperHi} stroke={C.blue} strokeWidth={5} />
                <circle cx={s.x} cy={s.y} r={19 * inP} fill={i === 0 ? C.orange : C.blue} opacity={0.9} />
                <text x={s.x + 42} y={s.y + 10} fontFamily={FONT_MATH} fontSize={33} fill={C.ink2}>
                  {s.label}
                </text>
                <circle cx={s.x} cy={s.y} r={46 * rayP * pulse} fill="none" stroke={C.blue} strokeWidth={2} opacity={0.22 * rayP} />
              </g>
            );
          })}
          <g transform={`translate(${CX} ${CY}) scale(${centerPulse}) translate(${-CX} ${-CY})`}>
            <circle cx={CX} cy={CY} r={62} fill={C.paperHi} stroke={C.orange} strokeWidth={6} />
            <text x={CX} y={CY + 12} textAnchor="middle" fontFamily={FONT_MATH} fontStyle="italic" fontSize={46} fill={C.orange}>
              j
            </text>
          </g>
          <text x={CX} y={930} textAnchor="middle" fontFamily={FONT_MATH} fontSize={32} fill={C.ink2}>
            S = {'{'}站点 1 … 站点 k{'}'} · Δ(S) = 凸包均宽
          </text>
        </svg>

        <Panel style={{left: 1040, top: 352, width: 776, height: 260, padding: '28px 34px'}}>
          <div style={{fontFamily: FONT_MONO, fontSize: 22, color: C.mute, letterSpacing: '0.08em', marginBottom: 12}}>
            SHARED-INDEX TENSOR
          </div>
          <div style={{fontFamily: FONT_MATH, fontSize: 39, lineHeight: 1.45}}>
            D<sub>S</sub>(d) = Σ<sub>j=1</sub><sup>d</sup> ⊗<sub>s∈S</sub> e<sub>j</sub>
          </div>
          <div style={{height: 2, background: C.rule, margin: '16px 0 14px'}} />
          <div style={{fontFamily: FONT_MATH, fontSize: 47, color: C.blue, fontWeight: 600}}>
            H(D<sub>S</sub>(d)) = Δ(S) · log<sub>2</sub> d
          </div>
        </Panel>

        <Panel style={{left: 1040, top: 642, width: 776, height: 236, padding: '25px 34px', borderColor: C.blue}}>
          <div style={{fontSize: 31, fontWeight: 700, marginBottom: 10}}>共享同一标签：只按一个凸包计一次</div>
          <div style={{fontSize: 26, color: C.ink2, lineHeight: 1.5}}>
            局部线性映射下价格不增；分支上界由 log-sum-exp 控制；数域不同位之间出现算术转移障碍。
          </div>
        </Panel>
        <Footnote>
          OpenAI, Arithmetic tensor geometry (2026-12-09) · Euclid (2026-11-24) · 外部数学参照，非 CQM 物理作用量
        </Footnote>
      </div>

      {/* 阶段 2：逐边相加 vs 共享一次 */}
      <div style={{opacity: phase2}}>
        <div style={{position: 'absolute', left: 104, top: 140, width: 1712}}>
          <Kicker color={C.orange} style={{marginBottom: 12}}>两种“信息共享代价”的天差地别</Kicker>
          <div style={{fontSize: 64, fontWeight: 700, lineHeight: 1.1}}>不是把导线一根根加起来。</div>
        </div>
        <Panel style={{left: 104, top: 300, width: 800, height: 480, padding: '32px 38px'}}>
          <div style={{fontSize: 32, fontWeight: 700, marginBottom: 20}}>逐边独立导线</div>
          <div style={{fontSize: 27, color: C.ink2, lineHeight: 1.5, marginBottom: 28}}>
            每个站点、每个指标都单独占价格；站点越多，价格线性叠加。
          </div>
          {[0, 1, 2, 3, 4].map(i => (
            <div key={i} style={{display: 'flex', alignItems: 'center', marginBottom: 12}}>
              <span style={{width: 128, fontFamily: FONT_MONO, fontSize: 21, color: C.mute}}>wire {i + 1}</span>
              <div style={{width: 520, height: 26, background: 'rgba(19,22,28,0.08)', borderRadius: 4, overflow: 'hidden'}}>
                <div style={{width: `${bar12 * 82}%`, height: '100%', background: C.orange, opacity: 0.78}} />
              </div>
            </div>
          ))}
          <div style={{fontFamily: FONT_MATH, fontSize: 30, color: C.orange, marginTop: 12}}>∝ Σ wire</div>
        </Panel>
        <Panel style={{left: 1016, top: 300, width: 800, height: 480, padding: '32px 38px', borderColor: C.blue}}>
          <div style={{fontSize: 32, fontWeight: 700, marginBottom: 20, color: C.blue}}>共享同一标签</div>
          <div style={{fontSize: 27, color: C.ink2, lineHeight: 1.5, marginBottom: 28}}>
            同一标签 j 只计一次；几何由所有站点的凸包均宽 Δ(S) 给出。
          </div>
          {[0, 1, 2, 3, 4].map(i => (
            <div key={i} style={{display: 'flex', alignItems: 'center', marginBottom: 12}}>
              <span style={{width: 128, fontFamily: FONT_MONO, fontSize: 21, color: C.mute}}>shared</span>
              <div style={{width: 520, height: 26, background: 'rgba(36,80,240,0.08)', borderRadius: 4, overflow: 'hidden'}}>
                <div style={{width: `${barShared * (18 + i * 3)}%`, height: '100%', background: C.blue, opacity: 0.82}} />
              </div>
            </div>
          ))}
          <div style={{fontFamily: FONT_MATH, fontSize: 30, color: C.blue, marginTop: 12}}>∝ Δ(S) · log₂ d</div>
        </Panel>
        <div style={{position: 'absolute', left: 104, top: 850, width: 1712, fontSize: 30, color: C.ink2}}>
          <span style={{fontWeight: 700, color: C.ink}}>价格对站点集合取凸包：</span>
          共享约束比逐边独立更“便宜”，这正是它能作为全局约束语言的入口。
        </div>
        <Footnote>
          推广形式：H(D_S(d)) = Δ(S) log₂ d；线段的 Δ 为长度，三角形为半周长 · 外部数学结果
        </Footnote>
      </div>

      {/* 阶段 3：三个可能的接口 */}
      <div style={{opacity: phase3}}>
        <div style={{position: 'absolute', left: 104, top: 140, width: 1712}}>
          <Kicker color={C.teal} style={{marginBottom: 12}}>它能接到 CQM 的哪里</Kicker>
          <div style={{fontSize: 64, fontWeight: 700, lineHeight: 1.1}}>先当作外部尺子，不是引擎。</div>
        </div>
        {[
          {
            no: '01',
            title: '共享约束',
            body: '价格不是逐边相加，而是按站点凸包整体计价；与全局记忆核 K(t) 的“共享—再调用”结构同向。',
            color: C.teal,
            start: 1130,
          },
          {
            no: '02',
            title: '全局下界',
            body: '对局部线性映射不增，可作为 CQM 全局代价最小化层的外部下界候选；但必须先给显式编码 φ。',
            color: C.blue,
            start: 1215,
          },
          {
            no: '03',
            title: '分支上界',
            body: '分支和满足 log-sum-exp 控制；它限制局部分解，不生成节点再生产、回边反馈或相变。',
            color: C.orange,
            start: 1300,
          },
        ].map((c, i) => (
          <Panel
            key={c.no}
            style={{
              left: 104 + i * 578,
              top: 310,
              width: 546,
              height: 380,
              padding: '28px 32px',
              borderTop: `9px solid ${c.color}`,
              ...enter(f, c.start, 26, 28),
            }}
          >
            <div style={{fontFamily: FONT_MONO, fontSize: 30, color: c.color, fontWeight: 700, marginBottom: 12}}>{c.no}</div>
            <div style={{fontSize: 37, fontWeight: 700, marginBottom: 18}}>{c.title}</div>
            <div style={{fontSize: 27, color: C.ink2, lineHeight: 1.55}}>{c.body}</div>
          </Panel>
        ))}
        <div style={{position: 'absolute', left: 104, top: 770, width: 1712, ...enter(f, 1390, 26, 24)}}>
          <div style={{background: C.tealSoft, border: `2px solid ${C.teal}`, borderRadius: 18, padding: '24px 32px', fontSize: 30, lineHeight: 1.5}}>
            <strong>能做：</strong>给“信息共享为什么便宜、全局约束为什么更强”提供外部数学语言；
            <strong>不能做：</strong>替代五步链，自动生成因果序、A₄ 或时空。
          </div>
        </div>
        <Footnote>
          共享约束 ↔ K(t) 只是结构同向 · 价格下界需显式编码 φ · 未给桥之前不把 price 写成 CQM 物理代价
        </Footnote>
      </div>

      {/* 阶段 4：不能直接等同的三条 */}
      <div style={{opacity: phase4}}>
        <div style={{position: 'absolute', left: 104, top: 140, width: 1712}}>
          <Kicker color={C.orange} style={{marginBottom: 12}}>边界提示 · 三条不能跳过的桥</Kicker>
          <div style={{fontSize: 64, fontWeight: 700, lineHeight: 1.1}}>它没有自动给出边界与根系。</div>
        </div>
        {[
          {
            tag: 'Z3 / Z16',
            title: 'price ≠ Eᵢ = hFᵢ',
            body: '价格是张量复杂度下界（长度 × bit）；Eᵢ = hFᵢ 是维持代价能量，产出 P 取能量本征值、长度像 L = hc/P；两者量纲、角色不同，增殖还改变站点集。',
            color: C.orange,
          },
          {
            tag: 'Z17',
            title: '零点 ≠ 边界 ≠ A₄ 根系',
            body: '没有定理说价格泛函的零点集或极小集给出 A₄ 根超平面；C₄ 是五通道简单根的 Gram 矩阵，不是价格零点。',
            color: C.blue,
          },
          {
            tag: 'Z18 / Z20',
            title: '外部数学 ≠ 物理动力学',
            body: 'Langlands、Dirichlet L 函数零点、ADE 分类都不含“零点＝空间边界”；ATG 也没有 X→N→S→F 五步链。',
            color: C.violet,
          },
        ].map((c, i) => (
          <Panel
            key={c.title}
            style={{
              left: 104 + i * 578,
              top: 310,
              width: 546,
              height: 450,
              padding: '28px 32px',
              borderTop: `9px solid ${c.color}`,
              ...enter(f, 1660 + i * 60, 26, 26),
            }}
          >
            <div style={{fontFamily: FONT_MONO, fontSize: 23, color: c.color, fontWeight: 700, marginBottom: 16}}>{c.tag}</div>
            <div style={{fontSize: 33, fontWeight: 700, lineHeight: 1.25, marginBottom: 18}}>{c.title}</div>
            <div style={{fontSize: 26, color: C.ink2, lineHeight: 1.55}}>{c.body}</div>
            {/* 底部对照片：把“不等于”画出来，填满卡片下半部 */}
            <div style={{position: 'absolute', left: 32, right: 32, bottom: 26, opacity: easeOutCubic(progress(f, 1810 + i * 60, 1880 + i * 60))}}>
              <div style={{height: 2, background: `${c.color}33`, marginBottom: 16}} />
              {i === 0 ? (
                <>
                  <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                    <span style={{fontFamily: FONT_ZH, fontSize: 21, fontWeight: 700, color: C.orange, background: C.orangeSoft, borderRadius: 12, padding: '8px 13px'}}>price · 长度 × bit</span>
                    <span style={{fontFamily: FONT_MATH, fontSize: 30, color: C.ink2}}>≠</span>
                    <span style={{fontFamily: FONT_ZH, fontSize: 21, fontWeight: 700, color: C.blue, background: C.blueSoft, borderRadius: 12, padding: '8px 13px'}}>Eᵢ · 代价能量</span>
                  </div>
                  <div style={{fontFamily: FONT_ZH, fontSize: 20, color: C.mute, marginTop: 12}}>量纲 / 角色 / 站点集都不同</div>
                </>
              ) : i === 1 ? (
                <>
                  <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                    <span style={{fontFamily: FONT_ZH, fontSize: 22, fontWeight: 700, color: C.orange, border: `2px solid ${C.orange}77`, borderRadius: 12, padding: '7px 11px'}}>零点集</span>
                    <span style={{fontFamily: FONT_MATH, fontSize: 26, color: C.ink2}}>≠</span>
                    <span style={{fontFamily: FONT_ZH, fontSize: 22, fontWeight: 700, color: C.blue, border: `2px solid ${C.blue}77`, borderRadius: 12, padding: '7px 11px'}}>边界</span>
                    <span style={{fontFamily: FONT_MATH, fontSize: 26, color: C.ink2}}>≠</span>
                    <span style={{fontFamily: FONT_ZH, fontSize: 22, fontWeight: 700, color: C.violet, border: `2px solid ${C.violet}77`, borderRadius: 12, padding: '7px 11px'}}>A₄ 根系</span>
                  </div>
                  <div style={{fontFamily: FONT_ZH, fontSize: 20, color: C.mute, marginTop: 12}}>没有定理把三者连起来</div>
                </>
              ) : (
                <>
                  <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                    <span style={{fontFamily: FONT_ZH, fontSize: 21, fontWeight: 700, color: C.violet, background: 'rgba(124,77,224,0.10)', borderRadius: 12, padding: '8px 13px'}}>Langlands · L 函数 · ADE</span>
                    <span style={{fontFamily: FONT_MATH, fontSize: 30, color: C.ink2}}>≠</span>
                    <span style={{fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: C.teal, background: C.tealSoft, borderRadius: 12, padding: '8px 13px'}}>X→N→S→F</span>
                  </div>
                  <div style={{fontFamily: FONT_ZH, fontSize: 20, color: C.mute, marginTop: 12}}>外部数学不含五步链</div>
                </>
              )}
            </div>
          </Panel>
        ))}
        <div style={{position: 'absolute', left: 104, top: 810, width: 1712, ...enter(f, 1940, 26, 22)}}>
          <div style={{fontSize: 33, fontWeight: 700, textAlign: 'center', color: C.ink2}}>
            所以：<span style={{color: C.orange}}>同向</span> 不等于 <span style={{color: C.blue}}>同路</span>；接口要一条条证明。
          </div>
        </div>
        <Footnote>
          Z3/Z16/Z17/Z18/Z20 保留 · 先给显式编码与代价桥，再谈“零点—边界—根系” · 外部结果不作 CQM 已证
        </Footnote>
      </div>

      {/* 阶段 5：在路线上的位置 */}
      <div style={{opacity: phase5}}>
        <div style={{position: 'absolute', left: 104, top: 140, width: 1712}}>
          <Kicker color={C.blue} style={{marginBottom: 12}}>放在整条路线里</Kicker>
          <div style={{fontSize: 64, fontWeight: 700, lineHeight: 1.1}}>一把外部尺子，不是现成的时空。</div>
        </div>
        <div style={{position: 'absolute', left: 104, top: 340, width: 1712}}>
          {[
            ['节点弦', '构造读法', C.orange],
            ['五通道张量', '静态载体', C.gold],
            ['ATG 共享价格', '外部参照', C.blue],
            ['全局最小化', 'CQM 变分', C.teal],
            ['边界零点 → 根系', '待推 Z17', C.violet],
            ['单形 → LQG/GR', '待推 Z19', C.ink2],
          ].map((x, i) => (
            <div
              key={x[0]}
              style={{
                position: 'absolute',
                left: (i % 3) * 570,
                top: Math.floor(i / 3) * 190,
                width: 520,
                height: 140,
                boxSizing: 'border-box',
                background: 'rgba(255,253,248,0.78)',
                border: `2px solid ${x[2]}`,
                borderRadius: 18,
                padding: '22px 28px',
                ...enter(f, 2150 + i * 22, 24, 20),
              }}
            >
              <div style={{fontSize: 34, fontWeight: 700}}>{x[0]}</div>
              <div style={{fontSize: 24, color: C.mute, marginTop: 8, letterSpacing: '0.04em'}}>{x[1]}</div>
            </div>
          ))}
        </div>
        <Footnote>
          路线位置示意 · ATG = 外部数学参照，不替代 CQM 因果、收支与相变机制 · 五条桥 B1–B5 见主文档 §6
        </Footnote>
      </div>
    </AbsoluteFill>
  );
};

const ATGExtA = ({h}) => {
  const cx = 500;
  const cy = 310;
  const p = easeOutCubic(progress(h, 30, 560));
  // 二次贝塞尔：从左上坡面滚入谷底
  const P0 = {x: 110, y: 96};
  const P1 = {x: 310, y: 450};
  const P2 = {x: 500, y: 310};
  const bx = (1 - p) * (1 - p) * P0.x + 2 * (1 - p) * p * P1.x + p * p * P2.x;
  const by = (1 - p) * (1 - p) * P0.y + 2 * (1 - p) * p * P1.y + p * p * P2.y;
  const ringPath = (R, k) => {
    const pts = [];
    for (let i = 0; i <= 80; i++) {
      const a = (i / 80) * Math.PI * 2;
      const rr = R * (1 + 0.1 * Math.sin(3 * a + k) + 0.05 * Math.cos(5 * a + k * 0.7));
      pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * 0.72 * Math.sin(a)).toFixed(1)}`);
    }
    return `${pts.join(' ')}`;
  };
  const sites = [
    {x: 250, y: 208, label: 's₁'},
    {x: 760, y: 186, label: 's₂'},
    {x: 862, y: 420, label: 's₃'},
    {x: 592, y: 512, label: 's₄'},
    {x: 146, y: 452, label: 's₅'},
  ];
  const ballPulse = 1 + 0.12 * Math.sin(h / 12);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 104, top: 128}}>
        <Kicker color={C.violet}>算术张量几何 · 全局代价</Kicker>
      </div>
      <div style={{position: 'absolute', left: 104, top: 180, fontFamily: FONT_ZH, fontSize: 66, fontWeight: 800, color: C.ink}}>
        所有站点，谁的总代价最小？
      </div>
      <Panel style={{left: 104, top: 292, width: 1000, height: 592, overflow: 'hidden'}}>
        <svg width={1000} height={592} viewBox="0 0 1000 592">
          {/* 代价等高线 */}
          {[78, 148, 222, 300, 376].map((R, i) => (
            <polyline key={i} points={ringPath(R, i * 0.6)} fill="none" stroke={i < 2 ? C.violet : 'rgba(19,22,28,0.22)'} strokeWidth={i < 2 ? 3 : 2} opacity={i < 2 ? 0.5 : 0.55} />
          ))}
          <text x={cx} y={cy + 74} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fontWeight={700} fill={C.violet}>全局最小代价</text>
          <path d="M 110 96 Q 310 450 500 310" fill="none" stroke={C.orange} strokeWidth={4} strokeDasharray="8 8" opacity={0.6} />
          {/* 站点与共享约束 */}
          <polygon points={sites.map(s => `${s.x},${s.y}`).join(' ')} fill={C.violet} opacity={0.06} stroke={C.violet} strokeWidth={2.5} strokeDasharray="7 7" />
          {sites.map((s, i) => (
            <g key={i}>
              <circle cx={s.x} cy={s.y} r={14} fill={C.violet} opacity={0.2} />
              <circle cx={s.x} cy={s.y} r={8} fill={C.violet} />
              <text x={s.x + 14} y={s.y - 12} fontFamily={FONT_MATH} fontStyle="italic" fontSize={24} fill={C.ink2}>{s.label}</text>
            </g>
          ))}
          <text x={790} y={96} textAnchor="end" fontFamily={FONT_ZH} fontSize={22} fill={C.mute}>站点凸包：共享数据的约束</text>
          {/* 滚动的试探点 */}
          <circle cx={bx} cy={by} r={20 * ballPulse} fill={C.orange} opacity={0.22} />
          <circle cx={bx} cy={by} r={11} fill={C.orange} stroke={C.white} strokeWidth={3} />
          <text x={bx + 20} y={by - 18} fontFamily={FONT_MATH} fontSize={25} fill={C.orange}>φ ↓</text>
          <rect x={66} y={512} width={392} height={56} rx={15} fill={C.white} stroke={C.violet} strokeWidth={2.5} />
          <text x={88} y={548} fontFamily={FONT_ZH} fontSize={23} fill={C.ink}>全局代价最小化：外部数学的“下界尺”</text>
          <text x={956} y={556} textAnchor="end" fontFamily={FONT_ZH} fontSize={21} fill={C.mute}>边界在哪？仍待桥接</text>
        </svg>
      </Panel>
      <div style={{position: 'absolute', left: 1160, top: 236, width: 656}}>
        <Kicker color={C.violet}>全局代价最小化</Kicker>
        <div style={{marginTop: 18, fontFamily: FONT_ZH, fontWeight: 800, fontSize: 64, lineHeight: 1.24, color: C.ink}}>
          把每个站点<br />放进同一把尺子。
        </div>
        <div style={{width: 76, height: 7, background: C.violet, marginTop: 22, marginBottom: 20, borderRadius: 4}} />
        <div style={{fontFamily: FONT_ZH, fontSize: 28, lineHeight: 1.62, color: C.ink2}}>
          共享数据给出全局价码，节点在约束内选择可行点；全局最小化挑出总代价最小的结构。
        </div>
        <div style={{marginTop: 20, padding: '14px 18px', borderRadius: 16, border: '2px solid rgba(19,22,28,0.16)', background: 'rgba(255,253,248,0.75)', fontFamily: FONT_ZH, fontSize: 22, lineHeight: 1.55, color: C.mute}}>
          price ≠ E_i = hF_i；全局代价是外部数学下界，不是 CQM 物理作用量。
        </div>
      </div>
      <Footnote>外部数学参照 · 全局代价最小化不是 CQM 作用量 · price ≠ E_i = hF_i · 桥 B1–B5 未闭合</Footnote>
    </AbsoluteFill>
  );
};

const ATGExtB = ({h}) => {
  const p = easeOutCubic(progress(h, 20, 460));
  const steps = [
    {sym: 'X', name: '差异化', color: C.orange},
    {sym: 'N', name: '扩大化', color: C.blue},
    {sym: 'X', name: '平均化', color: C.teal},
    {sym: 'S', name: '危机化', color: '#C0392B'},
    {sym: 'F', name: '相变', color: C.violet},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 104, top: 128}}>
        <Kicker color={C.orange}>路线判断</Kicker>
      </div>
      <div style={{position: 'absolute', left: 104, top: 180, fontFamily: FONT_ZH, fontSize: 72, fontWeight: 800, color: C.ink}}>
        同向，不等于同路。
      </div>
      <Panel style={{left: 104, top: 292, width: 1000, height: 592, overflow: 'hidden'}}>
        <svg width={1000} height={592} viewBox="0 0 1000 592">
          <text x={54} y={56} fontFamily={FONT_ZH} fontSize={25} fontWeight={700} fill={C.ink}>统一差异动力学</text>
          {steps.map((s, i) => {
            const y = 100 + i * 82;
            const ap = easeOutCubic(progress(h, 10 + i * 28, 60 + i * 28));
            const cyc = 68 + i * 82;
            return (
              <g key={i} opacity={ap}>
                <circle cx={96} cy={y + 26} r={26 + 3 * Math.sin(h / 18 + i)} fill={s.color} opacity={0.16} />
                <circle cx={96} cy={y + 26} r={19} fill={s.color} />
                <text x={136} y={y + 36} fontFamily={FONT_ZH} fontSize={27} fontWeight={700} fill={C.ink}>{s.name}</text>
                <text x={282} y={y + 36} fontFamily={FONT_MATH} fontStyle="italic" fontSize={30} fill={s.color}>{s.sym}</text>
                {i < steps.length - 1 ? <line x1={96} y1={y + 48} x2={96} y2={y + 80} stroke="rgba(19,22,28,0.3)" strokeWidth={3} /> : null}
              </g>
            );
          })}
          {/* ATG 侧 */}
          <line x1={500} y1={42} x2={500} y2={548} stroke="rgba(19,22,28,0.18)" strokeWidth={2.5} strokeDasharray="8 10" />
          <text x={566} y={56} fontFamily={FONT_ZH} fontSize={25} fontWeight={700} fill={C.violet}>算术张量几何（外部数学）</text>
          {[
            {t: '共享价格 / 共享数据', y: 112, c: C.violet},
            {t: '全局下界与分支上界', y: 226, c: C.blue},
            {t: '信息几何化与边界候选', y: 340, c: C.teal},
          ].map((b, i) => (
            <g key={i} opacity={easeOutCubic(progress(h, 140 + i * 70, 200 + i * 70))}>
              <rect x={546} y={b.y} width={402} height={72} rx={18} fill={b.c} opacity={0.1} stroke={b.c} strokeWidth={2.5} />
              <text x={570} y={b.y + 45} fontFamily={FONT_ZH} fontSize={25} fill={C.ink}>{b.t}</text>
            </g>
          ))}
          {/* 只有一条可能的桥接，其余画虚线问号 */}
          <g opacity={easeOutCubic(progress(h, 320, 420))}>
            <path d="M 330 248 C 400 248, 460 310, 546 356" fill="none" stroke={C.orange} strokeWidth={4} strokeDasharray="9 8" />
            <text x={430} y={286} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fill={C.orange}>桥未闭合？</text>
            <text x={544} y={482} fontFamily={FONT_ZH} fontSize={23} fill="#C0392B">ATG 不含：因果、收支、相变阈值</text>
            <text x={54} y={556} fontFamily={FONT_ZH} fontSize={22} fill={C.mute}>能借用的工具，不等于已经完成的物理推导</text>
          </g>
        </svg>
      </Panel>
      <div style={{position: 'absolute', left: 1160, top: 236, width: 656}}>
        <Kicker color={C.orange}>路线判据</Kicker>
        <div style={{marginTop: 18, fontFamily: FONT_ZH, fontWeight: 800, fontSize: 62, lineHeight: 1.26, color: C.ink}}>
          ATG 给全局尺子，<br />五步链回答为什么动。
        </div>
        <div style={{width: 76, height: 7, background: C.orange, marginTop: 22, marginBottom: 20, borderRadius: 4}} />
        <div style={{fontFamily: FONT_ZH, fontSize: 28, lineHeight: 1.62, color: C.ink2}}>
          算术张量几何能告诉我们信息怎样几何化、边界在哪里；它不包含 X→N→X→S→F 的发生机制。
        </div>
        <div style={{marginTop: 20, padding: '14px 18px', borderRadius: 16, border: '2px solid rgba(19,22,28,0.16)', background: 'rgba(255,253,248,0.75)', fontFamily: FONT_ZH, fontSize: 22, lineHeight: 1.55, color: C.mute}}>
          可借用：共享代价、全局下界、分支上界。不可省：因果、收支、相变与检验。桥没架好之前，不把外部数学当物理。
        </div>
      </div>
      <Footnote>路线判断 · 同向 ≠ 同路 · ATG 是外部数学参照 · 五步链与 ATG 的桥 B1–B5 未闭合（主文档 §6）</Footnote>
    </AbsoluteFill>
  );
};

const ATGExtC = ({h}) => {
  const t = h / 60;
  const d = easeInOutCubic(progress(h, 24, 150));
  const road = (off, col, label, sub, y0 = 420) => {
    const pts = [];
    for (let i = 0; i <= 60; i++) {
      const x = 120 + i * 24;
      const y = y0 + off * easeInOutCubic(progress(i, 14, 44)) + 18 * Math.sin(i * 0.22 + t * 2);
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return {pts: pts.join(' '), col, label, sub};
  };
  const a = road(-90, C.teal, '五步链', '发生机制：X → N → 平均 → 危机 → 相变');
  const b = road(90, C.orange, '算术张量几何', '共享代价 · 全局下界 · 分支上界');
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 104, top: 128}}>
        <Kicker color={C.orange}>路线判据 · 同向 ≠ 同路</Kicker>
      </div>
      <div style={{position: 'absolute', left: 104, top: 178, width: 1712}}>
        <KineticText text="同向，不等于**同路**。" f={h} start={6} size={68} weight={800} accent={C.orange} accentBg={C.orangeSoft} stagger={2} />
      </div>
      <div style={{position: 'absolute', left: 104, top: 292, width: 1712, height: 620}}>
        <svg width={1712} height={620} viewBox="0 0 1712 620">
          {[a, b].map((rd, i) => (
            <g key={i}>
              <polyline points={rd.pts} fill="none" stroke={rd.col} strokeWidth={16} opacity={0.14} strokeLinecap="round" />
              <polyline points={rd.pts} fill="none" stroke={rd.col} strokeWidth={5} strokeDasharray="14 12" strokeDashoffset={(-h * (1.6 + i * 0.4)) % 104} />
              {[0, 1, 2].map(k => {
                const q = (((h / 90 + k / 3 + i * 0.15) % 1) + 1) % 1;
                const x = 140 + q * 1440;
                const y = (i === 0 ? 420 : 420) + (i === 0 ? -90 : 90) * easeInOutCubic(progress(x, 456, 1176)) + 20;
                return <circle key={k} cx={x} cy={y} r={9} fill={rd.col} opacity={0.85} />;
              })}
            </g>
          ))}
          {/* 中间桥：虚线问号 */}
          <g opacity={easeOutCubic(progress(h, 120, 190))}>
            <text x={120} y={58} fontFamily={FONT_ZH} fontSize={31} fontWeight={800} fill={C.teal}>五步链 · 回答“为什么动”</text>
            <text x={1592} y={58} textAnchor="end" fontFamily={FONT_ZH} fontSize={31} fontWeight={800} fill={C.orange}>算术张量几何 · 给几何与下界</text>
            <line x1={1046} y1={416} x2={1046} y2={456} stroke={C.violet} strokeWidth={4} strokeDasharray="7 7" />
            {[0, 1, 2, 3, 4].map(k => (
              <text key={k} x={900 + k * 74} y={448 - (k % 2) * 16} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fill={C.violet} opacity={0.55 + 0.4 * Math.sin(t * 2 + k)}>?</text>
            ))}
          </g>
          <text x={1592} y={112} textAnchor="end" fontFamily={FONT_ZH} fontSize={24} fill={C.violet}>桥 B1–B5：未闭合</text>
        </svg>
      </div>
      <div style={{position: 'absolute', left: 104, top: 900, width: 1712, display: 'flex', gap: 18, alignItems: 'center'}}>
        <Tag f={h} start={190} color={C.teal} rotate={-1.2} size={25}>五步链回答“为什么动”</Tag>
        <Tag f={h} start={212} color={C.orange} rotate={1.4} size={25}>ATG 给出几何与下界</Tag>
        <span style={{fontFamily: FONT_ZH, fontSize: 26, color: C.ink2, opacity: easeOutCubic(progress(h, 245, 290))}}>工具可借用，不等于物理已完成</span>
      </div>
      <Footnote>路线判断 · 同向 ≠ 同路 · ATG 是外部数学参照 · 五步链与 ATG 的桥 B1–B5 未闭合（主文档 §6）</Footnote>
    </AbsoluteFill>
  );
};

export const ATGScene = ({frame}) => {
  const f = frame;
  const oldOp = 1 - easeOutCubic(progress(f, 2508, 2534));
  const extA = beat(f, 2510, 3250, 22, 18);
  const extB = beat(f, 3240, 3956, 22, 14);
  const extC = easeOutCubic(progress(f, 3948, 3978));
  return (
    <AbsoluteFill>
      {oldOp > 0 ? (
        <AbsoluteFill style={{opacity: oldOp}}>
          <ATGSceneOld frame={f} duration={2520} />
        </AbsoluteFill>
      ) : null}
      {extA > 0 ? (
        <AbsoluteFill style={{opacity: extA}}>
          <ATGExtA h={f - 2520} />
        </AbsoluteFill>
      ) : null}
      {extB > 0 ? (
        <AbsoluteFill style={{opacity: extB}}>
          <ATGExtB h={f - 3240} />
        </AbsoluteFill>
      ) : null}
      {f >= 3948 ? (
        <AbsoluteFill style={{opacity: extC}}>
          <ATGExtC h={f - 3970} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};