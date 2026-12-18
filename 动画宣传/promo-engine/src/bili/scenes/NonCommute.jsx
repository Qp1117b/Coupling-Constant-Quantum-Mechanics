import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_MONO, FONT_DISPLAY} from '../theme';
import {progress, easeOutCubic, easeInCubic, easeOutBack, easeInOutCubic, lerp, beat, smooth} from '../anim';
import {Footnote, Kicker, M, Panel} from '../components';
import {KineticText, Tag} from '../vibe';

const W = 1920;
const TOTAL = 5760;

const Beat = ({f, a, b, children}) => {
  if (f < a || f >= b) return null;
  const pin = a === 0 ? 1 : 0.5 + 0.5 * easeOutCubic(progress(f, a, a + 14));
  const pout = 1 - easeInCubic(progress(f, b - 12, b));
  return <AbsoluteFill style={{opacity: Math.min(pin, pout)}}>{children}</AbsoluteFill>;
};

const Head = ({kicker, title, color = C.orange, f, start = -16}) => (
  <>
    <div style={{position: 'absolute', left: 104, top: 124}}>
      <Kicker color={color}>{kicker}</Kicker>
    </div>
    <div style={{position: 'absolute', left: 104, top: 170, width: 1712}}>
      <KineticText text={title} f={f} start={start} size={66} weight={800} accent={color} accentBg={color === C.orange ? C.orangeSoft : color === C.blue ? C.blueSoft : C.violetSoft} stagger={2.2} />
    </div>
  </>
);

const gaussianPath = (cx, base, amp, sigma, x0, x1, n = 90) => {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const x = lerp(x0, x1, i / n);
    const y = base - amp * Math.exp(-((x - cx) * (x - cx)) / (2 * sigma * sigma));
    d += `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return d;
};

// ---------------- 1. 先量 L，还是先量 F ----------------
const BeatOrder = ({f}) => {
  const p1 = easeOutCubic(progress(f, 170, 520));
  const p2 = easeOutCubic(progress(f, 560, 880));
  const formIn = easeOutCubic(progress(f, 80, 180));
  return (
    <AbsoluteFill>
      <Head f={f} kicker="02 · 不对易" title="两对共轭，先读哪一个？" color={C.orange} />
      <div style={{position: 'absolute', left: 104, top: 286, width: 936, height: 620}}>
        <Panel style={{left: 0, top: 0, width: 936, height: 620}}>
          <svg width={936} height={620} viewBox="0 0 936 620">
            <text x={44} y={54} fontFamily={FONT_ZH} fontSize={26} fill={C.ink2}>同一对量，换一个测量次序</text>
            {/* 两车道 */}
            {[
              {y: 168, a: '① 先读 L：边伸到 5', b: '② 再量 F：节律 = 2', res: 'L·F ≈ 10', col: C.blue, p: p1},
              {y: 394, a: '① 先量 F：节律 = 2', b: '② 再读 L：边落到 3', res: 'L·F ≈ 6', col: C.violet, p: p2},
            ].map((lane, li) => {
              const edgeLen = 210 + 70 * lane.p;
              const phase = li === 0 ? 2 : 2;
              return (
                <g key={li} opacity={0.45 + 0.55 * lane.p}>
                  <rect x={34} y={lane.y - 66} width={868} height={148} rx={20} fill={li === 0 ? 'rgba(36,80,240,0.055)' : 'rgba(124,77,224,0.055)'} stroke={lane.col} strokeWidth={2.5} />
                  {/* node */}
                  <circle cx={104} cy={lane.y + 6} r={29} fill={C.paperHi} stroke={C.orange} strokeWidth={5} />
                  <circle cx={104} cy={lane.y + 6} r={11 + 2 * Math.sin(f / 9 + li)} fill={C.orange} />
                  <line x1={134} y1={lane.y + 6} x2={134 + edgeLen} y2={lane.y + 6} stroke={lane.col} strokeWidth={6} strokeLinecap="round" />
                  <line x1={134 + edgeLen} y1={lane.y - 14} x2={134 + edgeLen} y2={lane.y + 26} stroke={C.ink} strokeWidth={3} />
                  <text x={170} y={lane.y - 22} fontFamily={FONT_ZH} fontSize={27} fontWeight={700} fill={C.ink}>{lane.a}</text>
                  <text x={170} y={lane.y + 54} fontFamily={FONT_ZH} fontSize={27} fontWeight={700} fill={C.ink}>{lane.b}</text>
                  <rect x={642} y={lane.y - 30} width={234} height={72} rx={16} fill={C.paperHi} stroke={lane.col} strokeWidth={3} />
                  <text x={759} y={lane.y + 16} textAnchor="middle" fontFamily={FONT_MATH} fontSize={35} fontWeight={700} fill={lane.col}>{lane.res}</text>
                </g>
              );
            })}
            <text x={468} y={592} textAnchor="middle" fontFamily={FONT_ZH} fontSize={26} fill={C.mute}>读出次序改变，结果不是同一个数</text>
          </svg>
        </Panel>
      </div>

      <div style={{position: 'absolute', left: 1090, top: 318, width: 726, opacity: formIn, transform: `translateY(${(1 - formIn) * 26}px)`}}>
        <div style={{fontFamily: FONT_MATH, fontSize: 76, lineHeight: 1.25, color: C.ink, letterSpacing: '0.01em'}}>
          [ Ê , T̂ ] = i ħ<br />[ L̂ , F̂ ] = i c
        </div>
        <div style={{fontFamily: FONT_ZH, fontSize: 28, marginTop: 10, color: C.ink2}}>
          两对共轭 · 同进同出<span style={{color: C.mute, marginLeft: 8}}>（构造）</span>
        </div>
        <div style={{width: 92, height: 7, background: C.orange, borderRadius: 4, marginTop: 32, marginBottom: 26}} />
        <div style={{fontFamily: FONT_ZH, fontSize: 40, fontWeight: 800, lineHeight: 1.5}}>
          量的是代价与节律，还是长度与频率？<br />两对共轭，都不能交换着读。
        </div>
        <div style={{fontFamily: FONT_ZH, fontSize: 30, color: C.ink2, marginTop: 26, lineHeight: 1.6}}>
          量纲：<M size={34}>[L̂, F̂] ~ c</M>，<M size={34}>[Ê, T̂] ~ ħ</M><br />
          T = 1/F，L = hc/P；算符实现、次序与无量纲宽度系数未给。
        </div>
      </div>

      <Footnote>两对共轭的不对易按 c、ħ 定标是构造：仅量纲论证 · 算符实现、算符次序与无量纲宽度系数未给 · 不能同时取定共轭双方</Footnote>
    </AbsoluteFill>
  );
};

// ---------------- 2. 独立谱：F 频率谱正本征值，E 能量谱与长度像 ----------------
const BeatPrimordial = ({f}) => {
  const h = f - 1040;
  const nList = [1, 2, 3, 4, 5, 6, 7];
  const barsX = 998;
  const barBase = 438;
  const maxH = 226;
  const mapP = easeOutCubic(progress(h, 430, 900));
  return (
    <AbsoluteFill>
      <Head f={h} kicker="02 · 谱 · 独立谱与倒数像" title="独立成谱的，只有 F 与 E。" color={C.blue} />
      <svg width={1712} height={540} viewBox="0 0 1712 540" style={{position: 'absolute', left: 104, top: 292}}>
        <text x={0} y={30} fontFamily={FONT_ZH} fontSize={34} fontWeight={800} fill={C.orange}>F 的频率谱 Spec(F)</text>
        <text x={0} y={64} fontFamily={FONT_ZH} fontSize={25} fill={C.ink2}>节点固有频率本征值：正整数</text>
        <text x={980} y={30} fontFamily={FONT_ZH} fontSize={34} fontWeight={800} fill={C.blue}>长度像 L = hc / P</text>
        <text x={980} y={64} fontFamily={FONT_ZH} fontSize={25} fill={C.ink2}>产出 P 取能量谱值，长度取其倒数像</text>

        {/* F ladder */}
        <line x1={40} y1={228} x2={660} y2={228} stroke={C.ink} strokeWidth={3} opacity={0.55} />
        {nList.map((n, i) => {
          const x = 86 + i * 88;
          const pin = easeOutBack(progress(h, 30 + i * 42, 60 + i * 42));
          return (
            <g key={n} opacity={pin}>
              <line x1={x} y1={228} x2={x} y2={196} stroke={C.orange} strokeWidth={4} />
              <circle cx={x} cy={228} r={22} fill={C.paperHi} stroke={C.orange} strokeWidth={4} />
              <text x={x} y={236} textAnchor="middle" fontFamily={FONT_MATH} fontSize={24} fontWeight={700} fill={C.ink}>{n}</text>
              <text x={x} y={274} textAnchor="middle" fontFamily={FONT_MATH} fontSize={24} fill={C.orange}>{n === 1 ? 'F=1' : `${n}`}</text>
            </g>
          );
        })}
        <text x={350} y={328} textAnchor="middle" fontFamily={FONT_ZH} fontSize={27} fill={C.ink2}>1，2，3，… 逐个节点固有</text>

        {/* λ mapping arrow */}
        <path d={`M 668 228 C 770 120, 880 120, 980 248`} fill="none" stroke={C.ink2} strokeWidth={3.5} strokeDasharray="10 9" opacity={0.45 + 0.5 * mapP} />
        <g opacity={mapP}>
          <text x={824} y={150} textAnchor="middle" fontFamily={FONT_MATH} fontSize={38} fontWeight={700} fill={C.ink}>L = h c / P</text>
          <text x={824} y={186} textAnchor="middle" fontFamily={FONT_ZH} fontSize={23} fill={C.mute}>能量谱值 P 的固定系数倒数像</text>
        </g>

        {/* L reciprocal bars */}
        <line x1={980} y1={barBase} x2={1608} y2={barBase} stroke={C.ink} strokeWidth={3} opacity={0.45} />
        {nList.map((n, i) => {
          const w = 62;
          const x = barsX + i * 82;
          const hgt = (maxH * (1 / n)) * easeOutCubic(progress(h, 430 + i * 34, 500 + i * 34));
          return (
            <g key={n}>
              <rect x={x} y={barBase - hgt} width={w} height={hgt} rx={10} fill={i === 0 ? C.blue : i % 2 ? C.blue : C.teal} opacity={0.86} />
              <text x={x + w / 2} y={barBase + 32} textAnchor="middle" fontFamily={FONT_MATH} fontSize={22} fill={C.ink2}>{n === 1 ? 'hc' : `hc/${n}`}</text>
            </g>
          );
        })}
        <text x={1290} y={barBase + 76} textAnchor="middle" fontFamily={FONT_ZH} fontSize={26} fill={C.ink2}>以 P 为谱值：能量越大，长度像越小</text>
      </svg>

      <div style={{position: 'absolute', left: 104, top: 858, width: 1712, display: 'flex', alignItems: 'center', gap: 22, opacity: easeOutCubic(progress(h, 720, 800))}}>
        <Tag f={h} start={730} color={C.orange} size={25} rotate={-1.5}>不是独立谱</Tag>
        <span style={{fontFamily: FONT_ZH, fontSize: 32, fontWeight: 700, color: C.ink2}}>
          频率谱 Spec(F) 与代价能量谱 Spec(E) 是两套独立谱；产出 P ∈ Spec(E)，固有时 T = 1/F 与长度像 L = hc/P 只取倒数构成，不独立成谱。
        </span>
      </div>
      <Footnote>独立成谱的是频率谱 Spec(F) 与能量谱 Spec(E) · T = 1/F、L = hc/P 为固定系数倒数像，不独立成谱 · 完整谱结构见缺口 30</Footnote>
    </AbsoluteFill>
  );
};

// ---------------- 3. F 的涨落谱 ----------------
const BeatFluct = ({f}) => {
  const h = f - 2320;
  const mList = [1, 2, 3, 4, 5, 6, 7, 8];
  const heights = [64, 92, 300, 170, 138, 106, 84, 66];
  const base = 500;
  const barW = 68;
  const gap = 24;
  const x0 = 120;
  const focusM = 5;
  const focus = smooth(h, 560, 650);
  const kIn = easeOutCubic(progress(h, 700, 800));
  return (
    <AbsoluteFill>
      <Head f={h} kicker="02 · 谱 · 涨落" title="F 还有第二层：**涨落谱**。" color={C.blue} />
      <div style={{position: 'absolute', left: 104, top: 290, width: 960, height: 590}}>
        <Panel style={{left: 0, top: 0, width: 960, height: 590}}>
          <svg width={960} height={590} viewBox="0 0 960 590">
            <text x={40} y={48} fontFamily={FONT_ZH} fontSize={25} fill={C.ink2}>节点 i：固有频率 Fᵢ = 3；本次涨落标签 m</text>
            <line x1={64} y1={base - 20} x2={892} y2={base - 20} stroke={C.ink} strokeWidth={2.5} opacity={0.45} />
            {mList.map((m, i) => {
              const x = x0 + 110 + i * (barW + gap);
              const hp = easeOutCubic(progress(h, 50 + i * 30, 120 + i * 30));
              const hgt = heights[i] * hp;
              const isIntrinsic = m === 3;
              const isFluc = m > 3;
              const lit = m === focusM ? focus : 0;
              const fill = isIntrinsic ? C.orange : isFluc ? (lit > 0.3 ? C.blue : C.teal) : C.ink2;
              return (
                <g key={m}>
                  <rect x={x} y={base - 20 - hgt} width={barW} height={hgt} rx={9} fill={fill} opacity={isIntrinsic ? 0.95 : isFluc ? 0.3 + 0.62 * Math.max(0.5, lit) : 0.24} />
                  {isIntrinsic ? <rect x={x - 5} y={base - 20 - hgt - 5} width={barW + 10} height={hgt + 8} rx={12} fill="none" stroke={C.orange} strokeWidth={3.5} /> : null}
                  <text x={x + barW / 2} y={base + 12} textAnchor="middle" fontFamily={FONT_MATH} fontSize={26} fontWeight={isIntrinsic || m === focusM ? 700 : 400} fill={C.ink}>{m}</text>
                </g>
              );
            })}
            <line x1={x0 + 110 + 2 * (barW + gap) + barW / 2} y1={base - 20} x2={x0 + 110 + 2 * (barW + gap) + barW / 2} y2={base - 300} stroke={C.orange} strokeWidth={2.5} strokeDasharray="6 6" />
            <text x={x0 + 110 + 2 * (barW + gap) + barW / 2} y={base - 340} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fontWeight={700} fill={C.orange}>固有 Fᵢ</text>
            <text x={x0 + 110 + 5.5 * (barW + gap)} y={base - 210} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fill={C.blue} opacity={focus}>涨落标签 m</text>

            <g opacity={kIn}>
              <path d={`M ${x0 + 110 + 4.5 * (barW + gap)} ${base - 20 - 138 - 18} L ${x0 + 110 + 6.5 * (barW + gap)} ${base - 20 - 138 - 18}`} stroke={C.blue} strokeWidth={3} strokeDasharray="6 6" />
              <text x={x0 + 110 + 5.5 * (barW + gap)} y={base - 20 - 138 - 36} textAnchor="middle" fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.blue}>k = m − Fᵢ</text>
            </g>
            <text x={480} y={558} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fill={C.ink2}>分布 ρᵢ(m) 尚未给出（缺口）；柱高只作示意</text>
          </svg>
        </Panel>
      </div>

      <div style={{position: 'absolute', left: 1110, top: 300, width: 706}}>
        <div style={{padding: '22px 26px', borderRadius: 20, background: C.orangeSoft, border: `2px solid ${C.orange}`, marginBottom: 20}}>
          <div style={{fontFamily: FONT_ZH, fontSize: 30, fontWeight: 800, color: C.orange}}>频率谱 · 定身份</div>
          <div style={{fontFamily: FONT_ZH, fontSize: 27, color: C.ink2, marginTop: 8, lineHeight: 1.5}}>Fᵢ ∈ ℤ₊ 出生后固定；τᵢ = 1/Fᵢ；Eᵢ = hFᵢ；生产支读能量谱值 Pᵢ ∈ Spec(E)，长度像 Lᵢ = hc/Pᵢ。</div>
        </div>
        <div style={{padding: '22px 26px', borderRadius: 20, background: C.blueSoft, border: `2px solid ${C.blue}`, marginBottom: 20}}>
          <div style={{fontFamily: FONT_ZH, fontSize: 30, fontWeight: 800, color: C.blue}}>涨落谱 · 给新节点</div>
          <div style={{fontFamily: FONT_ZH, fontSize: 27, color: C.ink2, marginTop: 8, lineHeight: 1.6}}>
            m 是一次涨落标签；<br />
            k = m − Fᵢ &gt; 0 进入增殖支：<br />
            成功 → 新节点 Fⱼ = k；失败 → 不改图。
          </div>
        </div>
        <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 700, color: C.ink, lineHeight: 1.55, opacity: easeOutCubic(progress(h, 760, 850))}}>
          频率谱定身份，<span style={{color: C.blue}}>涨落谱</span>决定涨落值，三原子事件才决定这一步走哪一支。
        </div>
      </div>
      <Footnote>读出层示意（构造）· Fᵢ 固定；涨落谱只定义在频率与固有时上，ρᵢ(m) 是分布 · 分布、阈值与分支概率未闭合</Footnote>
    </AbsoluteFill>
  );
};

// ---------------- 4. 谱 × 不对易 ----------------
const BeatUncertain = ({f}) => {
  const h = f - 3480;
  const cyc = 0.5 + 0.5 * Math.sin(h / 105);
  const sigF = 38 + 58 * cyc;
  const sigL = 190 - 118 * cyc;
  const pathF = gaussianPath(450, 440, 210, sigF, 80, 820, 110);
  const pathL = gaussianPath(1370, 440, 180, sigL, 1020, 1740, 110);
  const in2 = easeOutCubic(progress(h, 60, 160));
  const in3 = easeOutCubic(progress(h, 280, 400));
  return (
    <AbsoluteFill>
      <Head f={h} kicker="02 · 谱 × 不对易" title="两把尺，不能同时读准。" color={C.violet} />
      <svg width={1712} height={600} viewBox="0 0 1712 600" style={{position: 'absolute', left: 104, top: 286}}>
        <line x1={70} y1={440} x2={820} y2={440} stroke={C.ink} strokeWidth={2.5} opacity={0.4} />
        <line x1={1010} y1={440} x2={1740} y2={440} stroke={C.ink} strokeWidth={2.5} opacity={0.4} />
        <path d={pathF} fill="none" stroke={C.orange} strokeWidth={7} strokeLinecap="round" />
        <path d={pathL} fill="none" stroke={C.blue} strokeWidth={7} strokeLinecap="round" />
        <line x1={860} y1={200} x2={860} y2={494} stroke="rgba(19,22,28,0.2)" strokeWidth={2.5} strokeDasharray="8 10" />
        <text x={450} y={126} textAnchor="middle" fontFamily={FONT_ZH} fontSize={33} fontWeight={800} fill={C.orange} opacity={in2}>F 谱峰：钉得越窄</text>
        <text x={1370} y={126} textAnchor="middle" fontFamily={FONT_ZH} fontSize={33} fontWeight={800} fill={C.blue} opacity={in2}>L 像包：摊得越开</text>
        <text x={450} y={506} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fill={C.ink2} opacity={in2}>F 谱峰越确定</text>
        <text x={1370} y={506} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fill={C.ink2} opacity={in2}>L 越没有确定值</text>
      </svg>

      <div style={{position: 'absolute', left: 104, top: 806, width: 1712, opacity: in3, transform: `translateY(${(1 - in3) * 20}px)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 34}}>
          <div style={{fontFamily: FONT_MATH, fontSize: 62, lineHeight: 1.2, color: C.ink, whiteSpace: 'nowrap'}}>
            ΔL · ΔF ≳ c<br />ΔE · ΔT ≳ ħ
          </div>
          <div style={{width: 3, height: 92, background: 'rgba(19,22,28,0.25)'}} />
          <div style={{fontFamily: FONT_ZH, fontSize: 31, fontWeight: 700, color: C.ink2, lineHeight: 1.55}}>
            L 取 hc/P、T 取 1/F 的倒数像；<br />
            <span style={{color: C.violet}}>不对易 ⇒ 没有同时本征态。</span>
          </div>
        </div>
        <div style={{marginTop: 14, display: 'flex', alignItems: 'center', gap: 16}}>
          <Tag f={h} start={520} color={C.orange} size={24} rotate={-1}>F 有独立频率谱</Tag>
          <Tag f={h} start={560} color={C.blue} size={24} rotate={1.2}>E 有独立能量谱</Tag>
          <span style={{fontFamily: FONT_ZH, fontSize: 27, color: C.mute}}>T = 1/F、L = hc/P 取倒数成谱</span>
        </div>
      </div>
      <Footnote>宽度系数与 2π 约定仍待推 · 这里只表达量级关系 · 独立谱为 Spec(F) 与 Spec(E)；T 与 L 取倒数构成</Footnote>
    </AbsoluteFill>
  );
};

// ---------------- 5. 三句话收束 ----------------
const BeatSummary = ({f}) => {
  const h = f - 4680;
  const rows = [
    {c: C.orange, n: 'F', t: '频率谱 Spec(F)：固有频率 Fᵢ 取正整数；涨落谱只定义在频率与固有时上。'},
    {c: C.blue, n: 'E', t: '能量谱 Spec(E)：代价 Eᵢ = hFᵢ；产出 P 取能量本征值，长度像 L = hc/P。'},
    {c: C.violet, n: '≠', t: '两组不对易：[Ê,T̂]=iħ、[L̂,F̂]=ic；T = 1/F，L = hc/P 取倒数成谱。'},
  ];
  return (
    <AbsoluteFill>
      <Head f={h} kicker="02 · 三句话带走" title="两套独立谱，两对共轭，一步只取一个读数。" color={C.orange} />
      <div style={{position: 'absolute', left: 104, top: 318, width: 1712}}>
        {rows.map((r, i) => {
          const pin = easeOutCubic(progress(h, -20 + i * 110, 50 + i * 110));
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 30, marginBottom: 28, padding: '22px 30px', borderRadius: 22, background: 'rgba(255,252,244,0.78)', border: `2px solid ${r.c}55`, opacity: pin, transform: `translateX(${(1 - pin) * 40}px)`}}>
              <div style={{width: 92, height: 92, borderRadius: 24, background: r.c, color: C.white, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_MATH, fontSize: 50, fontWeight: 700, flexShrink: 0}}>{r.n}</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 39, fontWeight: 800, color: C.ink, lineHeight: 1.4}}>{r.t}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 104, top: 796, width: 1712, display: 'flex', alignItems: 'center', gap: 26, opacity: easeOutCubic(progress(h, 520, 600))}}>
        <div style={{fontFamily: FONT_MATH, fontSize: 52, color: C.ink, whiteSpace: 'nowrap'}}>[ Ê , T̂ ] = i ħ<br />[ L̂ , F̂ ] = i c</div>
        <div style={{width: 3, height: 68, background: 'rgba(19,22,28,0.25)'}} />
        <div style={{fontFamily: FONT_ZH, fontSize: 29, fontWeight: 700, color: C.ink2}}>
          E 是代价能量，F 是固有频率<br />T = 1/F、L = hc/P 只取倒数成谱
        </div>
        <Tag f={h} start={600} color={C.gold} size={23} rotate={-1.2} style={{marginLeft: 'auto'}}>构造 · 待推</Tag>
      </div>
      <Footnote>算符实现、算符次序、系数与 2π 约定未定 · 涨落分布 ρᵢ(m) 未给 · 三原子事件概率只给出互斥归一（构造）· 状态不变</Footnote>
    </AbsoluteFill>
  );
};

export const NonCommuteScene = ({frame}) => {
  const f = frame;
  return (
    <AbsoluteFill>
      <Beat f={f} a={0} b={1040}><BeatOrder f={f} /></Beat>
      {f >= 1040 && f < 2320 ? <Beat f={f} a={1040} b={2320}><BeatPrimordial f={f} /></Beat> : null}
      {f >= 2320 && f < 3480 ? <Beat f={f} a={2320} b={3480}><BeatFluct f={f} /></Beat> : null}
      {f >= 3480 && f < 4680 ? <Beat f={f} a={3480} b={4680}><BeatUncertain f={f} /></Beat> : null}
      {f >= 4680 ? <Beat f={f} a={4680} b={TOTAL + 40}><BeatSummary f={f} /></Beat> : null}
    </AbsoluteFill>
  );
};