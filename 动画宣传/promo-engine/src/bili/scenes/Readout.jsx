import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_MONO} from '../theme';
import {progress, easeOutCubic, easeOutQuint, easeInOutCubic, lerp, beat, smooth} from '../anim';
import {Footnote, Kicker, M, Panel} from '../components';
import {KineticText, Tag} from '../vibe';

const TOTAL = 3240;

const Head = ({kicker, title, color = C.teal, f, start = -16}) => (
  <>
    <div style={{position: 'absolute', left: 104, top: 124}}>
      <Kicker color={color}>{kicker}</Kicker>
    </div>
    <div style={{position: 'absolute', left: 104, top: 170, width: 1712}}>
      <KineticText text={title} f={f} start={start} size={66} weight={800} accent={color} accentBg={color === C.teal ? C.tealSoft : C.blueSoft} stagger={2.2} />
    </div>
  </>
);

// 1. 整数 → 能量谱 → 长度像
const ActOne = ({f}) => {
  const xStart = 340;
  const maxW = 540;
  const rowY = n => 306 + (n - 1) * 74;
  const len = n => maxW / n;
  const endX = n => xStart + len(n);
  const focus = smooth(f, 380, 520);
  const formulaIn = easeOutCubic(progress(f, -20, 70));
  return (
    <AbsoluteFill>
      <Head f={f} kicker="03 · 读出层 · 能量谱与长度像" title="产出读能量谱，**长度是它的倒数像**。" color={C.teal} />
      <svg width={1000} height={610} viewBox="0 0 1000 610" style={{position: 'absolute', left: 104, top: 300}}>
        <line x1={xStart} y1={238} x2={xStart + maxW + 40} y2={238} stroke={C.ink} strokeWidth={2.5} opacity={0.45} />
        {[1, 2, 3, 4, 5, 6].map(n => {
          const y = rowY(n) - 300 + 0; // svg local
          const w = len(n) * easeOutQuint(progress(f, -60 + n * 22, 10 + n * 22));
          const isI = n === 2;
          const col = isI ? C.orange : C.blue;
          return (
            <g key={n}>
              <text x={xStart - 26} y={y + 10} textAnchor="end" fontFamily={FONT_MONO} fontSize={32} fill={C.ink} opacity={isI ? 1 : 0.72}>P = {n}</text>
              <rect x={xStart} y={y - 22} width={Math.max(0, w)} height={42} rx={10} fill={col} opacity={isI ? 0.94 : 0.76 - 0.3 * focus * (isI ? 0 : 1)} />
              {isI ? <rect x={xStart - 5} y={y - 28} width={len(n) + 10} height={54} rx={14} fill="none" stroke={C.orange} strokeWidth={3.5} opacity={focus} /> : null}
              <text x={endX(n) + 16} y={y + 6} fontFamily={FONT_MATH} fontSize={n === 1 ? 34 : 29} fill={isI ? C.orange : C.ink2} opacity={isI ? 1 : 0.78}>{n === 1 ? 'hc' : `hc/${n}`}</text>
            </g>
          );
        })}
        <g opacity={focus}>
          <line x1={endX(2)} y1={rowY(2) - 300 + 24} x2={endX(2)} y2={rowY(2) - 300 + 128} stroke={C.orange} strokeWidth={2.6} strokeDasharray="7 7" strokeDashoffset={-f * 0.6} />
          <rect x={endX(2) + 24} y={rowY(2) - 300 + 64} width={252} height={64} rx={15} fill={C.paperHi} stroke={C.orange} strokeWidth={3} />
          <text x={endX(2) + 150} y={rowY(2) - 300 + 107} textAnchor="middle" fontFamily={FONT_MATH} fontSize={32} fill={C.orange}>Lᵢ = hc / Pᵢ</text>
        </g>
        <text x={500} y={576} textAnchor="middle" fontFamily={FONT_ZH} fontSize={26} fill={C.ink2}>条形长度＝长度像 L=hc/P；P 取能量本征值（示意）</text>
      </svg>

      <div style={{position: 'absolute', left: 1140, top: 310, width: 676, opacity: formulaIn, transform: `translateY(${(1 - formulaIn) * 24}px)`}}>
        <div style={{fontFamily: FONT_MATH, fontSize: 102, lineHeight: 1.1}}>L = h c / P</div>
        <div style={{fontFamily: FONT_ZH, fontSize: 34, fontWeight: 700, color: C.ink2, marginTop: 10}}>能量谱值 P 的固定系数倒数像</div>
        <div style={{marginTop: 32, padding: '20px 24px', borderRadius: 18, background: C.paperHi, border: '2px solid rgba(19,22,28,0.22)', opacity: focus}}>
          <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 800, color: C.orange}}>节点 i 的固有频率 Fᵢ = 2</div>
          <div style={{fontFamily: FONT_MATH, fontSize: 52, marginTop: 8}}>τᵢ = 1 / Fᵢ = 1/2</div>
          <div style={{fontFamily: FONT_MATH, fontSize: 50, marginTop: 4, color: C.gold}}>Eᵢ = h Fᵢ = 2h</div>
          <div style={{fontFamily: FONT_MATH, fontSize: 50, marginTop: 4, color: C.blue}}>Lᵢ = hc / Pᵢ</div>
        </div>
        <div style={{fontFamily: FONT_ZH, fontSize: 28, color: C.ink2, marginTop: 24, lineHeight: 1.55}}>
          L 只是固定系数倒数像，<span style={{color: C.orange, fontWeight: 800}}>不独立成谱</span>；P 取能量本征值，T = 1/F 取倒数成谱。
        </div>
      </div>

      <div style={{position: 'absolute', left: 1140, top: 864, display: 'flex', alignItems: 'center', gap: 16, opacity: easeOutCubic(progress(f, 620, 700))}}>
        <Tag f={f} start={630} color={C.blue} size={24} rotate={-1.2}>独立谱：Spec(F)、Spec(E)</Tag>
        <span style={{fontFamily: FONT_ZH, fontSize: 27, color: C.mute}}>T = 1/F、L = hc/P 取倒数成谱</span>
      </div>
      <Footnote>读出层示意（构造）· 独立成谱的是 Spec(F) 与 Spec(E) · P 取能量本征值；L=hc/P 与 T=1/F 是固定系数倒数像 · 完整谱结构见缺口 30</Footnote>
    </AbsoluteFill>
  );
};

// 2. 涨落来了：读 k，不改 L_i
const ActTwo = ({f}) => {
  const h = f - 1180;
  const kFocus = smooth(h, 440, 560);
  const mList = [1, 2, 3, 4, 5, 6];
  const barBase = 470;
  const heights = [58, 96, 150, 210, 285, 205];
  const x0 = 168;
  const bw = 62;
  const gap = 28;
  return (
    <AbsoluteFill>
      <Head f={h} kicker="03 · 读出层 · 一步一个读数" title="一步只取一个谱读数：**产出、增殖或连接**。" color={C.blue} />
      <div style={{position: 'absolute', left: 104, top: 294, width: 900, height: 600}}>
        <Panel style={{left: 0, top: 0, width: 900, height: 600}}>
          <svg width={900} height={600} viewBox="0 0 900 600">
            <text x={36} y={46} fontFamily={FONT_ZH} fontSize={25} fill={C.ink2}>节点 i：Fᵢ = 2；本次涨落标签 m 越过 Fᵢ</text>
            <line x1={56} y1={barBase} x2={854} y2={barBase} stroke={C.ink} strokeWidth={2.5} opacity={0.45} />
            {mList.map((m, i) => {
              const x = x0 + i * (bw + gap);
              const hp = easeOutCubic(progress(h, -10 + i * 32, 60 + i * 32));
              const hgt = heights[i] * hp;
              const prod = m <= 2;
              const lit = m === 5 ? kFocus : 0;
              return (
                <g key={m}>
                  <rect x={x} y={barBase - hgt} width={bw} height={hgt} rx={9} fill={prod ? C.orange : lit > 0.4 ? C.blue : C.teal} opacity={prod ? 0.85 : 0.55 + 0.4 * lit} />
                  <text x={x + bw / 2} y={barBase + 30} textAnchor="middle" fontFamily={FONT_MATH} fontSize={25} fontWeight={m === 2 || m === 5 ? 700 : 400} fill={C.ink}>{m}</text>
                  <text x={x + bw / 2} y={barBase + 58} textAnchor="middle" fontFamily={FONT_ZH} fontSize={19} fill={prod ? C.orange : C.blue}>{prod ? '生产支' : `k=${m - 2}`}</text>
                </g>
              );
            })}
            <line x1={x0 + 1 * (bw + gap) + bw / 2} y1={barBase - 96} x2={x0 + 1 * (bw + gap) + bw / 2} y2={barBase - 260} stroke={C.orange} strokeWidth={2.5} strokeDasharray="6 6" />
            <text x={x0 + 1 * (bw + gap) + bw / 2} y={barBase - 278} textAnchor="middle" fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.orange}>固有 Fᵢ = 2</text>
            <g opacity={kFocus}>
              <path d={`M ${x0 + 4 * (bw + gap) + bw / 2} ${barBase - 285 - 18} Q ${x0 + 4 * (bw + gap) + bw / 2} ${barBase - 285 - 60} ${x0 + 5 * (bw + gap) + bw / 2} ${barBase - 285 - 28}`} fill="none" stroke={C.blue} strokeWidth={3.5} strokeDasharray="7 6" />
              <rect x={x0 + 4 * (bw + gap) + bw / 2 - 14} y={barBase - 285 - 126} width={300} height={60} rx={14} fill={C.paperHi} stroke={C.blue} strokeWidth={3} />
              <text x={x0 + 4 * (bw + gap) + bw / 2 + 136} y={barBase - 285 - 86} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fontWeight={800} fill={C.blue}>新节点 Fⱼ = k = 3？</text>
            </g>
            <text x={450} y={568} textAnchor="middle" fontFamily={FONT_ZH} fontSize={23} fill={C.ink2}>是否过阈值才决定成败；不过阈值则不改图（阈值未闭合）</text>
          </svg>
        </Panel>
      </div>

      <div style={{position: 'absolute', left: 1050, top: 306, width: 766}}>
        <div style={{padding: '22px 26px', borderRadius: 20, background: C.orangeSoft, border: `2px solid ${C.orange}`, marginBottom: 20}}>
          <div style={{fontFamily: FONT_ZH, fontSize: 30, fontWeight: 800, color: C.orange}}>生产支 · m ≤ Fᵢ</div>
          <div style={{fontFamily: FONT_ZH, fontSize: 27, color: C.ink2, marginTop: 8, lineHeight: 1.55}}>
            只读能量谱：Pᵢ ∈ Spec(E)。<br />长度像 Lᵢ = hc/Pᵢ 由固定系数给出，不由 Fᵢ 计算。
          </div>
        </div>
        <div style={{padding: '22px 26px', borderRadius: 20, background: C.blueSoft, border: `2px solid ${C.blue}`, marginBottom: 22}}>
          <div style={{fontFamily: FONT_ZH, fontSize: 30, fontWeight: 800, color: C.blue}}>增殖支 · m &gt; Fᵢ</div>
          <div style={{fontFamily: FONT_ZH, fontSize: 27, color: C.ink2, marginTop: 8, lineHeight: 1.6}}>
            只取涨落谱值 m，换算 k = m − Fᵢ。<br />
            不写 Pᵢ、不改已有频率；<br />
            过阈值 → 新节点 Fⱼ = k；未过 → 不改图。
          </div>
        </div>
        <div style={{fontFamily: FONT_ZH, fontSize: 33, fontWeight: 800, color: C.ink, lineHeight: 1.5, opacity: easeOutCubic(progress(h, 560, 650))}}>
          三事件互斥：<span style={{color: C.blue}}>产出 + 增殖 + 连接 = 1</span>。
        </div>
      </div>
      <Footnote>读出层示意（构造）· 生产支读能量谱值 Pᵢ∈Spec(E)，长度像 Lᵢ=hc/Pᵢ；增殖支取 k=m−Fᵢ，不写 Pᵢ · 三原子事件互斥且概率和为 1 · 分布与阈值未闭合</Footnote>
    </AbsoluteFill>
  );
};

// 3. 五通道环
const ActThree = ({f}) => {
  const h = f - 2240;
  const chans = [
    {t: '产', sym: 'P', c: C.orange, a: -90},
    {t: '持', sym: '−m', c: C.gold, a: -18},
    {t: '收', sym: 'I', c: C.blue, a: 54},
    {t: '支', sym: '−O', c: C.teal, a: 126},
    {t: '余', sym: '−R', c: C.violet, a: 198},
  ];
  const cx = 500;
  const cy = 520;
  const R = 250;
  const lit = Math.floor(Math.max(0, h) / 34) % 5;
  const titleIn = easeOutCubic(progress(h, -28, 32));
  return (
    <AbsoluteFill>
      <Head f={h} kicker="03 · 读出层 · 从读数到账本" title="一个节点撑不住，**网络**才成立。" color={C.teal} />
      <svg width={1000} height={640} viewBox="0 0 1000 640" style={{position: 'absolute', left: 74, top: 280}}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(19,22,28,0.14)" strokeWidth={3} strokeDasharray="5 12" transform={`rotate(${(h * 0.25).toFixed(1)} ${cx} ${cy})`} />
        <circle cx={cx} cy={cy} r={88 + 5 * Math.sin(h / 12)} fill={C.tealSoft} stroke={C.teal} strokeWidth={4} />
        <text x={cx} y={cy - 8} textAnchor="middle" fontFamily={FONT_ZH} fontSize={34} fontWeight={800} fill={C.ink}>节点 i</text>
        <text x={cx} y={cy + 30} textAnchor="middle" fontFamily={FONT_MATH} fontSize={28} fill={C.teal}>Fᵢ = 1/τᵢ</text>
        {chans.map((ch, i) => {
          const a = (ch.a * Math.PI) / 180;
          const x = cx + R * Math.cos(a);
          const y = cy + R * Math.sin(a);
          const on = i === lit;
          const pin = easeOutCubic(progress(h, 16 + i * 20, 56 + i * 20));
          const x1 = cx + 88 * Math.cos(a);
          const y1 = cy + 88 * Math.sin(a);
          const x2 = x - 50 * Math.cos(a);
          const y2 = y - 50 * Math.sin(a);
          return (
            <g key={ch.t} opacity={pin}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={ch.c} strokeWidth={on ? 8 : 4.5} opacity={on ? 0.95 : 0.5} strokeDasharray="10 8" strokeDashoffset={(-h * 1.8) % 72} />
              {[0, 1].map(k => {
                const q = (((h / 46 + k * 0.5 + i * 0.17) % 1) + 1) % 1;
                return <circle key={k} cx={lerp(x1, x2, q)} cy={lerp(y1, y2, q)} r={9} fill={C.paperHi} stroke={ch.c} strokeWidth={4} />;
              })}
              <circle cx={x} cy={y} r={(on ? 58 : 50) + 3 * Math.sin(h / 9 + i)} fill={on ? ch.c : C.paperHi} stroke={ch.c} strokeWidth={5} />
              <text x={x} y={y - 8} textAnchor="middle" fontFamily={FONT_ZH} fontSize={34} fontWeight={800} fill={on ? C.white : ch.c}>{ch.t}</text>
              <text x={x} y={y + 24} textAnchor="middle" fontFamily={FONT_MATH} fontSize={24} fill={on ? C.white : ch.c}>{ch.sym}</text>
            </g>
          );
        })}
        <text x={cx} y={58} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fill={C.mute}>五个通道围绕同一个节点循环</text>
      </svg>

      <div style={{position: 'absolute', left: 1110, top: 312, width: 706}}>
        <div style={{opacity: titleIn, transform: `translateY(${(1 - titleIn) * 26}px)`}}>
          <div style={{fontFamily: FONT_ZH, fontSize: 72, fontWeight: 800, lineHeight: 1.25, color: C.ink}}>读数只是门票，<br />账本才是入口。</div>
          <div style={{width: 84, height: 8, background: C.teal, borderRadius: 4, marginTop: 26, marginBottom: 24}} />
          <div style={{fontFamily: FONT_ZH, fontSize: 31, lineHeight: 1.62, color: C.ink2}}>
            自产覆盖不了自持，差额必须靠其他节点的收入补足；供需关系由此出现。
          </div>
        </div>
        <div style={{marginTop: 30, opacity: easeOutCubic(progress(h, 260, 340))}}>
          <Tag f={h} start={270} color={C.teal} size={26} rotate={-1.3}>读数 → 供需 → 五通道账</Tag>
          <div style={{fontFamily: FONT_ZH, fontSize: 27, color: C.mute, marginTop: 16}}>下一章：把产、持、收、支、余记成一笔完整的账。</div>
        </div>
      </div>
      <Footnote>读数示例（构造）· 五通道：产 P / 持 −m / 收 I / 支 −O / 余 −R · 每步必付维持代价 m（≡E） · 供需与五通道账见 04 章</Footnote>
    </AbsoluteFill>
  );
};

export const ReadoutScene = ({frame}) => {
  const f = frame;
  const vis = (a, b) => {
    if (f < a || f >= b) return 0;
    const pin = a === 0 ? 1 : 0.5 + 0.5 * easeOutCubic(progress(f, a, a + 14));
    const pout = 1 - easeOutCubic(progress(f, b - 14, b));
    return Math.min(pin, pout);
  };
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: vis(0, 1180)}}><ActOne f={f} /></AbsoluteFill>
      {f >= 1180 && f < 2240 ? <AbsoluteFill style={{opacity: vis(1180, 2240)}}><ActTwo f={f} /></AbsoluteFill> : null}
      {f >= 2240 ? <AbsoluteFill style={{opacity: vis(2240, TOTAL + 30)}}><ActThree f={f} /></AbsoluteFill> : null}
    </AbsoluteFill>
  );
};