import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_MONO} from '../theme';
import {progress, easeOutCubic, easeOutBack, easeInOutCubic, smooth, lerp, beat} from '../anim';
import {Footnote, Panel, StatusBadge} from '../components';
import {KineticText, Tag} from '../vibe';
import {SCHead, Stage, Formula, SoftCard, MiniChain, LegendRow} from './scCommon';

const TOTAL = 6480;

const hexToRgb = h => {
  const s = h.replace('#', '');
  return [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16)];
};
const mix = (a, b, t) => {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  const x = Math.max(0, Math.min(1, t));
  return `rgb(${Math.round(lerp(A[0], B[0], x))},${Math.round(lerp(A[1], B[1], x))},${Math.round(lerp(A[2], B[2], x))})`;
};
const speedColor = t => (t < 0.45 ? mix(C.violet, C.blue, t / 0.45) : mix(C.blue, C.teal, (t - 0.45) / 0.55));

// 固有时场：5×5 节点的亏角与钟速
const FIELD = (() => {
  const arr = [];
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      const fx = c / 4;
      const fy = r / 4;
      const eps = 0.55 + 2.25 * Math.exp(-(Math.pow(fx - 0.3, 2) / 0.075 + Math.pow(fy - 0.42, 2) / 0.11)) + 0.5 * (0.5 + 0.5 * Math.sin(fx * 5.4 + fy * 2.7 + 0.6));
      const v = Math.sqrt(1 - eps / (2 * Math.PI));
      arr.push({r, c, fx, fy, eps, v});
    }
  }
  const vs = arr.map(o => o.v);
  const mn = Math.min(...vs);
  const mx = Math.max(...vs);
  arr.forEach(o => {
    o.t = (o.v - mn) / (mx - mn + 1e-9);
  });
  return arr;
})();
const SLOW_IDX = FIELD.reduce((a, o, i) => (o.v < FIELD[a].v ? i : a), 0);
const FAST_IDX = FIELD.reduce((a, o, i) => (o.v > FIELD[a].v ? i : a), 0);

// 固定样本：让涨落/平均的示意图每帧都稳定可复现
const ZS = Array.from({length: 28}, (_, i) => {
  const a = Math.sin((i + 1) * 12.9898) * 43758.5453;
  return (a - Math.floor(a)) * 2 - 1;
});

// ===========================================================================
// 1/6 · 每个节点，都有自己的钟速
// ===========================================================================
const P1 = ({f}) => {
  const h = f;
  const bgIn = easeOutCubic(progress(f, -22, 24));
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="12 · 固有时流速 · 01 / 06" title="每个节点，都有自己的**钟速**。" color={C.teal} badge="物理对象" />
      <div style={{position: 'absolute', inset: 0}}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
  {/* 左：钟速场 */}
  <g opacity={bgIn}>
            {[0, 1, 2, 3, 4].map(r =>
              [0, 1, 2, 3, 4].map(c => {
                const a = FIELD[r * 5 + c];
                const b = FIELD[r * 5 + Math.min(4, c + 1)];
                const d = FIELD[Math.min(24, (r + 1) * 5 + c)];
                const x = 160 + c * 205;
                const y = 342 + r * 112;
                return (
                  <g key={`l${r}${c}`} opacity={0.24}>
                    {c < 4 ? <line x1={x} y1={y} x2={x + 205} y2={y} stroke="rgba(19,22,28,0.24)" strokeWidth={2} strokeDasharray="4 10" strokeDashoffset={(-f * 0.4) % 14} /> : null}
                    {r < 4 ? <line x1={x} y1={y} x2={x} y2={y + 112} stroke="rgba(19,22,28,0.22)" strokeWidth={2} strokeDasharray="4 10" strokeDashoffset={(f * 0.35) % 14} /> : null}
                  </g>
                );
              })
            )}
            {FIELD.map((o, i) => {
              const x = 160 + o.c * 205;
              const y = 342 + o.r * 112;
              const pop = easeOutBack(progress(f, -16 + i * 4, 16 + i * 4));
              const col = speedColor(o.t);
              const r = 34;
              const ang = (h / 60) * (1.2 + o.v * 3.4) + i * 0.7;
              const hx = x + Math.cos(ang) * 25;
              const hy = y + Math.sin(ang) * 25;
              const hot = i === SLOW_IDX || i === FAST_IDX;
              return (
                <g key={i} transform={`translate(${x} ${y}) scale(${(0.72 + 0.28 * pop).toFixed(3)})`} opacity={Math.min(1, pop * 1.5)}>
                  {hot ? <circle r={56 + 6 * Math.sin(h / 14 + i)} fill={col} opacity={0.10} /> : null}
                  <circle r={r} fill={C.paperHi} stroke={col} strokeWidth={hot ? 6 : 4} />
                  <circle r={r - 7} fill="none" stroke={col} strokeWidth={1.5} opacity={0.25} strokeDasharray="2 7" />
                  {[0, 1, 2, 3].map(k => {
                    const a = (k * Math.PI) / 2;
                    return <line key={k} x1={Math.cos(a) * (r - 10)} y1={Math.sin(a) * (r - 10)} x2={Math.cos(a) * (r - 4)} y2={Math.sin(a) * (r - 4)} stroke={col} strokeWidth={2} opacity={0.45} />;
                  })}
                  <line x1={0} y1={0} x2={hx - x} y2={hy - y} stroke={col} strokeWidth={5} strokeLinecap="round" />
                  <circle r={5} fill={col} />
                  {hot ? (
                    <g>
                      <text x={0} y={-r - 18} textAnchor="middle" fontFamily={FONT_ZH} fontSize={20} fontWeight={800} fill={col}>
                        {i === SLOW_IDX ? '慢钟 · ε 高' : '快钟 · ε 低'}
                      </text>
                    </g>
                  ) : null}
                </g>
              );
            })}
            {/* 底部速度色标 */}
            <g transform="translate(160, 916)">
              <text x={0} y={-12} fontFamily={FONT_ZH} fontSize={21} fill={C.ink2}>亏角越大 → 钟越慢</text>
              <defs>
                <linearGradient id="pt-speed" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor={C.teal} />
                  <stop offset="55%" stopColor={C.blue} />
                  <stop offset="100%" stopColor={C.violet} />
                </linearGradient>
              </defs>
              <rect x={0} y={0} width={400} height={12} rx={6} fill="url(#pt-speed)" opacity={0.85} />
              <text x={-12} y={13} textAnchor="end" fontFamily={FONT_ZH} fontSize={20} fill={C.teal}>快</text>
              <text x={412} y={13} fontFamily={FONT_ZH} fontSize={20} fill={C.violet}>慢</text>
            </g>
          </g>
  {/* 右：公式卡片 */}
  <g opacity={easeOutCubic(progress(f, -8, 36))}>
            <rect x={1150} y={296} width={662} height={568} rx={28} fill="rgba(255,252,244,0.78)" stroke="rgba(19,22,28,0.16)" strokeWidth={2} />
            <text x={1196} y={352} fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.teal} letterSpacing="2">环 5 · 固有时流速场</text>
            <text x={1196} y={436} fontFamily={FONT_MATH} fontSize={50} fill={C.ink}>v<tspan baselineShift="sub" fontSize="30">τ</tspan> = √( 1 − ε / 2π )</text>
            <text x={1196} y={516} fontFamily={FONT_MATH} fontSize={43} fill={C.ink}>τ<tspan baselineShift="sub" fontSize="27">i</tspan> = ∫ v<tspan baselineShift="sub" fontSize="27">τ,i</tspan> dt</text>
            <line x1={1196} y1={552} x2={1764} y2={552} stroke="rgba(19,22,28,0.16)" strokeWidth={2} />
            <text x={1196} y={606} fontFamily={FONT_ZH} fontSize={27} fill={C.ink2}>固有时不是一只全局钟：</text>
            <text x={1196} y={650} fontFamily={FONT_ZH} fontSize={27} fill={C.ink2}>它是每个节点沿自己世界线的积分。</text>
            <text x={1196} y={722} fontFamily={FONT_ZH} fontSize={25} fill={C.mute}>亏角 ε 给出局部钟速；</text>
            <text x={1196} y={762} fontFamily={FONT_ZH} fontSize={25} fill={C.mute}>不同节点，走不同的固有时。</text>
            <g transform="translate(1196, 792)">
              <rect x={0} y={0} width={214} height={44} rx={12} fill={C.tealSoft} />
              <text x={107} y={30} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fontWeight={700} fill={C.teal}>逐点定义 · 非全局时间</text>
            </g>
          </g>
        </svg>
      </div>
      <Footnote>固有时流速场 v_τ 逐点定义（FG 接口属假设 E4，零点未钉）· 节点固有时 τ_i 是 v_&#123;τ,i&#125; 沿世界线的积分 · 物理对象 · 环 5</Footnote>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 2/6 · 亏角一抖，钟速就分叉
// ===========================================================================
const P2 = ({f}) => {
  const h = f - 1080;
  const jitter = Math.sin(h / 34);
  const plot = {x0: 130, x1: 600, y0: 94, y1: 498};
  const epsMax = 2.25;
  const ex = e => lerp(plot.x0, plot.x1, e / epsMax);
  const vy = v => lerp(plot.y1, plot.y0, (v - 0.78) / 0.22);
  const curve = Array.from({length: 80}, (_, i) => {
    const e = (i / 79) * epsMax;
    const v = Math.sqrt(Math.max(0.05, 1 - e / (2 * Math.PI)));
    return `${i === 0 ? 'M' : 'L'} ${ex(e).toFixed(1)} ${vy(v).toFixed(1)}`;
  }).join(' ');
  const eps0 = 0.9;
  const sigma = 0.3;
  const v0 = Math.sqrt(1 - eps0 / (2 * Math.PI));
  const spread = 0.085; // 示意放大
  const dots = ZS.map((z, i) => {
    const e = Math.max(0.04, Math.min(2.18, eps0 + sigma * z + 0.035 * Math.sin(h / 26 + i * 1.7)));
    const v = Math.sqrt(1 - e / (2 * Math.PI));
    return {e, v, z, i, x: ex(e), y: vy(v)};
  });
  const varPulse = 0.5 + 0.5 * Math.sin(h / 22);
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="12 · 固有时流速 · 02 / 06" title="亏角一抖，钟速就**分叉**。" color={C.teal} badge="矩传递" />
      <div style={{position: 'absolute', inset: 0}}>
<SoftCard style={{left: 104, top: 296, width: 780, height: 570}}>
          <svg width={780} height={570} viewBox="0 0 780 570">
            <text x={44} y={48} fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.ink2}>亏角 ε → 钟速 v_τ 的非线性映射</text>
            {/* axes */}
            <line x1={plot.x0} y1={plot.y1} x2={plot.x1 + 14} y2={plot.y1} stroke="rgba(19,22,28,0.5)" strokeWidth={2.5} />
            <line x1={plot.x0} y1={plot.y1 + 8} x2={plot.x0} y2={plot.y0 - 18} stroke="rgba(19,22,28,0.5)" strokeWidth={2.5} />
            <text x={plot.x1 + 24} y={plot.y1 + 8} fontFamily={FONT_MATH} fontSize={27} fill={C.ink2}>ε</text>
            <text x={plot.x0 - 12} y={plot.y0 - 24} fontFamily={FONT_MATH} fontSize={27} fill={C.ink2}>v_τ</text>
            <path d={curve} fill="none" stroke={C.teal} strokeWidth={6} strokeLinecap="round" opacity={0.9} />
            {/* 采样区间：ε0 ± σ */}
            <rect x={ex(eps0 - sigma)} y={plot.y0 - 34} width={ex(eps0 + sigma) - ex(eps0 - sigma)} height={plot.y1 - plot.y0 + 38} fill={C.teal} opacity={0.055} />
            <line x1={ex(eps0)} y1={plot.y0 - 40} x2={ex(eps0)} y2={plot.y1} stroke={C.ink} strokeWidth={2} strokeDasharray="5 9" opacity={0.45} />
            <text x={ex(eps0)} y={plot.y0 - 50} textAnchor="middle" fontFamily={FONT_MATH} fontSize={26} fill={C.ink2}>ε₀</text>
            <line x1={plot.x0} y1={vy(v0)} x2={plot.x1} y2={vy(v0)} stroke={C.orange} strokeWidth={2.5} strokeDasharray="6 10" opacity={0.65} />
            <text x={plot.x0 - 12} y={vy(v0) + 8} textAnchor="end" fontFamily={FONT_MATH} fontSize={25} fill={C.orange}>v₀</text>
            {/* 涨落样本点 */}
            {dots.map(d => {
              const op = 0.45 + 0.45 * (0.5 + 0.5 * Math.sin(h / 36 + d.i));
              return (
                <g key={d.i}>
                  <circle cx={d.x} cy={plot.y1} r={5} fill={C.teal} opacity={op * 0.8} />
                  <circle cx={d.x} cy={d.y} r={7.5} fill={C.teal} opacity={0.28 + 0.55 * op} />
                  <circle cx={d.x} cy={d.y} r={3.5} fill={C.paperHi} stroke={C.teal} strokeWidth={2} opacity={0.85} />
                </g>
              );
            })}
            {/* 右侧：v 轴上的涨落带 */}
            <g transform="translate(648, 0)">
              <line x1={0} y1={vy(v0 - spread)} x2={0} y2={vy(v0 + spread)} stroke={C.orange} strokeWidth={4} />
              <line x1={-13} y1={vy(v0 + spread)} x2={13} y2={vy(v0 + spread)} stroke={C.orange} strokeWidth={4} />
              <line x1={-13} y1={vy(v0 - spread)} x2={13} y2={vy(v0 - spread)} stroke={C.orange} strokeWidth={4} />
              <rect x={-7} y={vy(v0 + spread)} width={14} height={vy(v0 - spread) - vy(v0 + spread)} fill={C.orange} opacity={0.15 + 0.20 * varPulse} />
              <text x={20} y={(vy(v0 + spread) + vy(v0 - spread)) / 2 - 2} fontFamily={FONT_ZH} fontSize={20} fontWeight={700} fill={C.orange}>κ_f v₀ σ</text>
              <text x={20} y={(vy(v0 + spread) + vy(v0 - spread)) / 2 + 24} fontFamily={FONT_ZH} fontSize={17} fill={C.mute}>（涨落带宽）</text>
            </g>
            <text x={44} y={538} fontFamily={FONT_ZH} fontSize={21} fill={C.mute}>点越往右下，钟越慢；同一 ε 带宽被 κ_f 映射成 v 的带宽。</text>
          </svg>
        </SoftCard>
<div style={{position: 'absolute', inset: 0}}>
          <SoftCard style={{left: 940, top: 296, width: 872, height: 570, padding: '34px 42px'}}>
            <div style={{fontFamily: FONT_MATH, fontSize: 46, color: C.ink, lineHeight: 1.35}}>
              Var(v<sub style={{fontSize: '0.6em'}}>τ</sub>) = κ<sub style={{fontSize: '0.6em'}}>f</sub><sup style={{fontSize: '0.6em'}}>2</sup> v<sub style={{fontSize: '0.6em'}}>0</sub><sup style={{fontSize: '0.6em'}}>2</sup> σ<sup style={{fontSize: '0.6em'}}>2</sup> + O(σ<sup style={{fontSize: '0.6em'}}>4</sup>)
            </div>
            <div style={{marginTop: 22, display: 'inline-flex', alignItems: 'center', gap: 16, padding: '14px 22px', background: C.tealSoft, borderRadius: 16, border: `2px solid ${C.teal}55`}}>
              <span style={{fontFamily: FONT_MATH, fontSize: 42, color: C.ink}}>κ<sub style={{fontSize: '0.6em'}}>f</sub> = 1 / (4π v<sub style={{fontSize: '0.6em'}}>0</sub><sup style={{fontSize: '0.6em'}}>2</sup>)</span>
              <span style={{fontFamily: FONT_ZH, fontSize: 22, color: C.teal, fontWeight: 700}}>两条路线一致</span>
            </div>
            <div style={{marginTop: 34, height: 2, background: 'rgba(19,22,28,0.14)'}} />
            <div style={{marginTop: 24, fontFamily: FONT_MATH, fontSize: 36, color: C.ink2}}>
              Var(λ<sub style={{fontSize: '0.6em'}}>ij</sub>) = 2 κ<sub style={{fontSize: '0.6em'}}>f</sub><sup style={{fontSize: '0.6em'}}>2</sup> σ<sup style={{fontSize: '0.6em'}}>2</sup> (1 − ρ)
            </div>
            <div style={{marginTop: 10, fontFamily: FONT_ZH, fontSize: 22, color: C.mute}}>λ_ij：相邻读数差；ρ：近邻关联</div>
            <div style={{marginTop: 30}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 14}}>
                <span style={{width: 180, fontFamily: FONT_ZH, fontSize: 23, color: C.ink2}}>ε 的带宽</span>
                <span style={{height: 18, width: 330, borderRadius: 9, background: C.teal, opacity: 0.78}} />
                <span style={{fontFamily: FONT_MATH, fontSize: 24, color: C.ink2}}>σ</span>
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                <span style={{width: 180, fontFamily: FONT_ZH, fontSize: 23, color: C.ink2}}>v_τ 的带宽</span>
                <span style={{height: 18, width: 46 + 26 * (0.5 + 0.5 * Math.sin(h / 30)), borderRadius: 9, background: C.orange, opacity: 0.86}} />
                <span style={{fontFamily: FONT_MATH, fontSize: 24, color: C.orange}}>κ_f v₀ σ</span>
              </div>
            </div>
            <div style={{position: 'absolute', right: 34, bottom: 26}}>
              <Tag f={h} start={220} color={C.teal} size={22} rotate={-1.5}>环 5 · 矩传递</Tag>
            </div>
          </SoftCard>
</div>
      </div>
      <Footnote>矩传递给定比值读数：Var(v_τ)=κ_f² v₀² σ²+O(σ⁴)，κ_f=1/(4π v₀²)；Var(λ_ij)=2κ_f²σ²(1−ρ) · 绝对归一仍属构造（环 5／环 9）</Footnote>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 3/6 · 平均钟速，不会跑得更快
// ===========================================================================
const P3 = ({f}) => {
  const h = f - 2160;
  const clocks = Array.from({length: 12}, (_, i) => {
    const z = ZS[i];
    return {i, dv: 0.012 * z + 0.0018 * Math.sin(h / 24 + i * 1.9)};
  });
  const axisX = v => lerp(150, 720, (v - 0.97) / 0.04);
  const v0 = 1.0;
  const mean = 0.9946;
  const meanJit = mean + 0.00025 * Math.sin(h / 32);
  const lensPulse = 0.5 + 0.5 * Math.sin(h / 26);
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="12 · 固有时流速 · 03 / 06" title="平均钟速，**不会跑得更快**。" color={C.teal} badge="Jensen" />
      <div style={{position: 'absolute', inset: 0}}>
<SoftCard style={{left: 104, top: 296, width: 1030, height: 570}}>
          <svg width={1030} height={570} viewBox="0 0 1030 570">
            <text x={44} y={46} fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.ink2}>同一段时间里，12 只钟的固有时流速略有差异</text>
            {clocks.map((o, i) => {
              const col = i % 6;
              const row = Math.floor(i / 6);
              const x = 74 + col * 96;
              const y = 108 + row * 94;
              const speed = 0.86 + o.dv * 9;
              const ang = h / 60 * speed * 2.2 + i * 0.8;
              const c = o.dv > 0.004 ? C.orange : o.dv < -0.004 ? C.blue : C.teal;
              return (
                <g key={i} transform={`translate(${x} ${y})`}>
                  <circle r={27} fill={C.paperHi} stroke={c} strokeWidth={3.5} />
                  <line x1={0} y1={0} x2={Math.cos(ang) * 19} y2={Math.sin(ang) * 19} stroke={c} strokeWidth={4} strokeLinecap="round" />
                  <circle r={4} fill={c} />
                </g>
              );
            })}
            {/* 放大镜：v0 与 <v> 的微小差 */}
            <g>
              <circle cx={812} cy={166} r={138} fill={C.paperHi} stroke={C.ink} strokeWidth={5} />
              <circle cx={812} cy={166} r={128} fill="rgba(36,80,240,0.03)" />
              <line x1={934} y1={270} x2={988} y2={330} stroke={C.ink} strokeWidth={11} strokeLinecap="round" />
              <line x1={700} y1={142} x2={924} y2={142} stroke={C.orange} strokeWidth={4} strokeDasharray="8 8" />
              <line x1={700} y1={194} x2={924} y2={194} stroke={C.blue} strokeWidth={6} />
              <path d="M 756 148 L 756 188" stroke={C.ink2} strokeWidth={2.2} />
              <path d="M 748 152 L 756 146 L 764 152 M 748 184 L 756 190 L 764 184" fill="none" stroke={C.ink2} strokeWidth={2.2} strokeLinecap="round" />
              <text x={700} y={126} fontFamily={FONT_MATH} fontSize={23} fill={C.orange}>v₀</text>
              <text x={700} y={224} fontFamily={FONT_MATH} fontSize={23} fill={C.blue}>⟨v_τ⟩</text>
              <text x={812} y={76} textAnchor="middle" fontFamily={FONT_ZH} fontSize={20} fontWeight={700} fill={C.ink2}>放大示意</text>
              <text x={812} y={328} textAnchor="middle" fontFamily={FONT_ZH} fontSize={19} fill={C.mute}>真实差极小：σ ≤ 0.05 时约 0.01%</text>
            </g>
            {/* 速度轴 */}
            <line x1={124} y1={388} x2={744} y2={388} stroke="rgba(19,22,28,0.42)" strokeWidth={2.5} />
            {[0.98, 1.0].map((t, k) => (
              <g key={k}>
                <line x1={axisX(t)} y1={378} x2={axisX(t)} y2={398} stroke="rgba(19,22,28,0.45)" strokeWidth={2} />
                <text x={axisX(t)} y={426} textAnchor="middle" fontFamily={FONT_MATH} fontSize={22} fill={C.mute}>{t.toFixed(2)}</text>
              </g>
            ))}
            <line x1={axisX(v0)} y1={334} x2={axisX(v0)} y2={440} stroke={C.orange} strokeWidth={3} strokeDasharray="6 8" />
            {clocks.map((o, i) => {
              const v = 0.996 + o.dv;
              return <circle key={i} cx={Math.max(140, Math.min(738, axisX(v)))} cy={388 + (i % 3 - 1) * 11} r={7} fill={o.dv > 0.004 ? C.orange : o.dv < -0.004 ? C.blue : C.teal} opacity={0.75} />;
            })}
            <circle cx={axisX(meanJit)} cy={388} r={13} fill={C.blue} stroke={C.paperHi} strokeWidth={3} />
            <text x={axisX(meanJit)} y={470} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fontWeight={800} fill={C.blue}>平均 ⟨v_τ⟩</text>
            <text x={515} y={528} fontFamily={FONT_ZH} fontSize={21} fill={C.mute}>少数快钟抬不了平均值：Jensen 说平均只会更低。</text>
          </svg>
        </SoftCard>
<div style={{position: 'absolute', inset: 0, opacity: easeOutCubic(progress(h, -30, 20))}}>
          <SoftCard style={{left: 1170, top: 296, width: 642, height: 570, padding: '38px 40px'}}>
            <div style={{fontFamily: FONT_MATH, fontSize: 54, color: C.teal}}>⟨v<sub style={{fontSize: '0.55em'}}>τ</sub>⟩ ≤ v<sub style={{fontSize: '0.55em'}}>0</sub></div>
            <div style={{marginTop: 28, fontFamily: FONT_MATH, fontSize: 34, color: C.ink, lineHeight: 1.5}}>
              v<sub style={{fontSize: '0.6em'}}>0</sub> − ⟨v<sub style={{fontSize: '0.6em'}}>τ</sub>⟩ =
              <span style={{display: 'inline-block', verticalAlign: 'middle', textAlign: 'center', margin: '0 8px'}}>
                <span style={{display: 'block', borderBottom: '2px solid currentColor', padding: '0 6px'}}>σ²</span>
                <span style={{display: 'block', padding: '0 6px'}}>32π² v₀³</span>
              </span>
              + O(μ₃)
            </div>
            <div style={{marginTop: 30, padding: '18px 20px', borderRadius: 16, background: C.blueSoft, fontFamily: FONT_ZH, fontSize: 24, lineHeight: 1.55, color: C.ink2}}>
              二阶项恒为 <strong style={{color: C.blue}}>负</strong>：涨落越宽，平均钟速被拉得越低。
              <br />三阶项依赖分布偏度，仍属构造。
            </div>
            <div style={{marginTop: 26, fontFamily: FONT_ZH, fontSize: 23, color: C.mute, lineHeight: 1.6}}>
              σ ≤ 0.05 时，二阶偏差约 0.01%——<br />图中把差距放大了约两千倍。
            </div>
            <div style={{position: 'absolute', right: 34, top: 34}}>
              <Tag f={h} start={240} color={C.teal} size={22} rotate={1.2}>Jensen · 平均不增</Tag>
            </div>
          </SoftCard>
</div>
      </div>
      <Footnote>Jensen 不等式：⟨v_τ⟩≤v₀；二阶偏差 σ²/(32π²v₀³)+O(μ₃) · σ≤0.05 时约 0.01%（图中放大示意）· 三阶项依赖分布偏度，属构造（环 5／环 9）</Footnote>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 4/6 · 先收窄，再压低平均线
// ===========================================================================
const P4 = ({f}) => {
  const h = f - 3240;
  const plot = {x0: 140, x1: 960, y0: 150, y1: 480};
  const px = t => lerp(plot.x0, plot.x1, t);
  const avgP = smooth(h, 80, 460);
  const crisisP = smooth(h, 480, 1000);
  const spread = 112 * (1 - 0.86 * avgP);
  const mean0 = 270;
  const drop = 90;
  const trajectories = Array.from({length: 18}, (_, j) => {
    const phase = (j * 2.399) % (Math.PI * 2);
    const amp = 0.5 + 0.5 * Math.sin(j * 1.7 + 0.8);
    const pts = [];
    for (let k = 0; k <= 60; k++) {
      const t = k / 60;
      const x = px(t);
      const sp = 112 * (1 - 0.86 * smooth(h, 80 + t * 80, 460 + t * 80));
      const my = mean0 + drop * smooth(h, 460 + t * 140, 1000);
      const y = my + (j === 0 ? 0 : sp * amp * Math.sin(phase + t * (5 + (j % 4)) * Math.PI) * (0.85 + 0.15 * Math.sin(h / 38 + j)));
      pts.push(`${k === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return {j, d: pts.join(' '), col: j % 3 === 0 ? C.teal : j % 3 === 1 ? C.blue : C.orange, amp};
  });
  const meanPath = (() => {
    const pts = [];
    for (let k = 0; k <= 60; k++) {
      const t = k / 60;
      const my = mean0 + drop * smooth(h, 460 + t * 140, 1000);
      pts.push(`${k === 0 ? 'M' : 'L'} ${px(t).toFixed(1)} ${my.toFixed(1)}`);
    }
    return pts.join(' ');
  })();
  const arrowIn = 1 - smooth(h, 400, 520);
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="12 · 固有时流速 · 04 / 06" title="先收窄，再**压低平均线**。" color={C.teal} badge="五步链 · ③④" />
      <div style={{position: 'absolute', inset: 0}}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
  {/* 右侧两张说明卡 */}
        </svg>
<SoftCard style={{left: 104, top: 292, width: 1024, height: 566}}>
          <svg width={1024} height={566} viewBox="0 0 1024 566">
            <rect x={plot.x0} y={plot.y0 - 56} width={plot.x1 - plot.x0} height={plot.y1 - plot.y0 + 78} fill="rgba(19,22,28,0.018)" rx={14} />
            {/* 相位分隔 */}
            <line x1={px(0.48)} y1={plot.y0 - 50} x2={px(0.48)} y2={plot.y1 + 12} stroke="rgba(19,22,28,0.22)" strokeWidth={2.5} strokeDasharray="7 10" />
            <text x={px(0.24)} y={plot.y0 - 26} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fontWeight={800} fill={C.teal} opacity={easeOutCubic(progress(h, 30, 80))}>③ 平均化 · 差异收窄</text>
            <text x={px(0.76)} y={plot.y0 - 26} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fontWeight={800} fill={C.gold} opacity={easeOutCubic(progress(h, 460, 520))}>④ 危机化 · 平均线下降</text>
            {/* 轨迹 */}
            {trajectories.map(t => (
              <path key={t.j} d={t.d} fill="none" stroke={t.col} strokeWidth={t.j === 0 ? 0 : 2.3} opacity={t.j === 0 ? 0 : 0.30} />
            ))}
            {/* 方差带（半透明） */}
            <rect x={plot.x0} y={mean0 - spread} width={px(0.48) - plot.x0} height={spread * 2} fill={C.teal} opacity={0.06} />
            {/* 平均线 */}
            <path d={meanPath} fill="none" stroke={C.ink} strokeWidth={7} strokeLinecap="round" />
            <circle cx={px(0.48)} cy={mean0} r={11} fill={C.ink} stroke={C.paperHi} strokeWidth={3} />
            <circle cx={px(0.99)} cy={mean0 + drop * crisisP} r={12 + 3 * Math.sin(h / 12)} fill={C.gold} stroke={C.paperHi} strokeWidth={3} opacity={crisisP} />
            {/* 收窄箭头 */}
            <g opacity={arrowIn * easeOutCubic(progress(h, 20, 50))}>
              <path d={`M ${px(0.1)} ${mean0 - 104} L ${px(0.1)} ${mean0 - 22} M ${px(0.1) - 12} ${mean0 - 38} L ${px(0.1)} ${mean0 - 20} L ${px(0.1) + 12} ${mean0 - 38}`} stroke={C.teal} strokeWidth={5} strokeLinecap="round" fill="none" />
              <path d={`M ${px(0.1)} ${mean0 + 104} L ${px(0.1)} ${mean0 + 22} M ${px(0.1) - 12} ${mean0 + 38} L ${px(0.1)} ${mean0 + 20} L ${px(0.1) + 12} ${mean0 + 38}`} stroke={C.teal} strokeWidth={5} strokeLinecap="round" fill="none" />
            </g>
            {/* 危机下降箭头 */}
            {crisisP > 0.05 ? (
              <g opacity={crisisP}>
                <path d={`M ${px(0.88)} ${mean0 - 28} L ${px(0.88)} ${mean0 + 74}`} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
                <path d={`M ${px(0.88) - 15} ${mean0 + 54} L ${px(0.88)} ${mean0 + 80} L ${px(0.88) + 15} ${mean0 + 54}`} fill="none" stroke={C.gold} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
                <text x={px(0.88) - 22} y={mean0 + 24} textAnchor="end" fontFamily={FONT_MATH} fontSize={25} fill={C.gold}>v̄_τ ↓</text>
              </g>
            ) : null}
            {/* 坐标轴 */}
            <line x1={plot.x0} y1={plot.y1 + 22} x2={plot.x1 + 18} y2={plot.y1 + 22} stroke="rgba(19,22,28,0.45)" strokeWidth={2.5} />
            <path d={`M ${plot.x1 + 18} ${plot.y1 + 22} l -12 -6 l 0 12 z`} fill="rgba(19,22,28,0.45)" />
            <text x={plot.x1 + 12} y={plot.y1 + 54} textAnchor="end" fontFamily={FONT_ZH} fontSize={22} fill={C.mute}>时间 / 演化 →</text>
            <text x={plot.x0 - 14} y={plot.y0 - 16} textAnchor="end" fontFamily={FONT_MATH} fontSize={22} fill={C.mute}>v_τ</text>
            <text x={plot.x0} y={plot.y0 - 72} fontFamily={FONT_ZH} fontSize={20} fill={C.mute}>每条细线 = 一个节点 / 一个读数；粗线 = 平均线</text>
          </svg>
        </SoftCard>
<SoftCard style={{left: 1160, top: 292, width: 652, height: 266, padding: '26px 32px', borderTop: `8px solid ${C.teal}`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <span style={{fontFamily: FONT_ZH, fontSize: 29, fontWeight: 800, color: C.teal}}>③ 平均化</span>
            <span style={{fontFamily: FONT_MONO, fontSize: 20, color: C.mute}}>B⁻ 压过 B⁺</span>
          </div>
          <div style={{fontFamily: FONT_ZH, fontSize: 25, color: C.ink2, marginTop: 10, lineHeight: 1.45}}>差异收窄、平均固有时流速侧下降；平均的是<strong style={{color: C.teal}}>流速场</strong>，不是节点标签。</div>
          <div style={{marginTop: 16, height: 14, borderRadius: 7, background: 'rgba(11,140,125,0.16)', overflow: 'hidden'}}>
            <div style={{height: '100%', width: `${Math.round(100 - 80 * avgP)}%`, background: C.teal, borderRadius: 7}} />
          </div>
          <div style={{fontFamily: FONT_ZH, fontSize: 19, color: C.mute, marginTop: 7}}>差异带宽收窄示意</div>
        </SoftCard>
<SoftCard style={{left: 1160, top: 578, width: 652, height: 280, padding: '26px 32px', borderTop: `8px solid ${C.gold}`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <span style={{fontFamily: FONT_ZH, fontSize: 29, fontWeight: 800, color: C.gold}}>④ 危机化</span>
            <span style={{fontFamily: FONT_MONO, fontSize: 20, color: C.mute}}>平均线持续下降</span>
          </div>
          <div style={{fontFamily: FONT_ZH, fontSize: 25, color: C.ink2, marginTop: 10, lineHeight: 1.45}}>平均量 / 平均线下降成为主导；④ 只是 ⑤ 的 L1 前件，不等于相变本身。</div>
          <div style={{marginTop: 14, position: 'relative', height: 42}}>
            <svg width={580} height={42} viewBox="0 0 580 42">
              <line x1={0} y1={12} x2={560} y2={12} stroke="rgba(19,22,28,0.14)" strokeWidth={3} strokeDasharray="5 8" />
              <line x1={0} y1={24} x2={520} y2={24} stroke={C.gold} strokeWidth={5} strokeLinecap="round" opacity={0.55 + 0.35 * crisisP} />
              <path d="M 512 12 L 540 36 M 540 12 L 512 36" stroke={C.gold} strokeWidth={5} strokeLinecap="round" opacity={0.85} />
            </svg>
          </div>
        </SoftCard>
      </div>
      <MiniChain f={h} start={40} active={3} focus={h < 520 ? [2] : [3]} hints={false} top={878} width={1120} left={400} size={22} />
      <Footnote>五步链口径（推导链 §19.2）：B⁻ 压过 B⁺ → ③ 差异收窄、平均固有时流速侧下降 → ④ 平均量／平均线持续下降（危机化）· ④ 是 ⑤ 的 L1 前件，不是相变本身</Footnote>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 5/6 · 均值压到底，K 换一种振荡
// ===========================================================================
const P5 = ({f}) => {
  const h = f - 4320;
  const cross = easeInOutCubic(progress(h, 300, 640));
  const plot = {x0: 150, x1: 760, y0: 122, y1: 430};
  const px = t => lerp(plot.x0, plot.x1, t);
  const py = v => lerp(plot.y1, plot.y0, (v + 1.15) / 2.3);
  const normalPts = [];
  for (let k = 0; k <= 80; k++) {
    const t = k / 80;
    const v = Math.exp(-t * 5.2) * (1 + 0.16 * Math.sin(t * 80 + h / 30));
    normalPts.push(`${k === 0 ? 'M' : 'L'} ${px(t).toFixed(1)} ${py(v).toFixed(1)}`);
  }
  const gamma = [14.13, 21.02, 25.0, 30.42, 32.93];
  const scPts = [];
  for (let k = 0; k <= 110; k++) {
    const t = k / 110;
    let v = 0;
    gamma.forEach((g, i) => {
      v += (0.72 / (i + 1.2)) * Math.cos(g * (t * 0.44) + h / 28 + i * 1.3) * Math.exp(-t * 0.75);
    });
    v *= 1 + 0.10 * Math.sin(h / 24);
    scPts.push(`${k === 0 ? 'M' : 'L'} ${px(t).toFixed(1)} ${py(v).toFixed(1)}`);
  }
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="12 · 固有时流速 · 05 / 06" title="均值压到底，K 换一种**振荡**。" color={C.teal} badge="条件命题" />
      <div style={{position: 'absolute', inset: 0}}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
  <g opacity={easeOutCubic(progress(h, 240, 310))}>
            <text x={960} y={888} textAnchor="middle" fontFamily={FONT_ZH} fontSize={31} fontWeight={800} fill={C.ink}>
              OU 阻尼型 <tspan fill={C.violet}>→</tspan> 质数振荡型：共享 K 成立（等高不等位）
            </text>
            <text x={960} y={930} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fill={C.mute}>相变条件与 Tc 未推、暂时未定 · 相变以新形式重建差异源</text>
          </g>
        </svg>
<div style={{position: 'absolute', inset: 0, opacity: 1 - 0.58 * cross}}>
          <SoftCard style={{left: 104, top: 296, width: 820, height: 540, borderTop: `8px solid ${C.blue}`}}>
            <svg width={820} height={540} viewBox="0 0 820 540">
              <text x={40} y={46} fontFamily={FONT_ZH} fontSize={24} fontWeight={800} fill={C.blue}>正常态 · OU 阻尼型</text>
              <line x1={plot.x0} y1={plot.y1 + 22} x2={plot.x1} y2={plot.y1 + 22} stroke="rgba(19,22,28,0.35)" strokeWidth={2} />
              <line x1={plot.x0 - 16} y1={plot.y1 + 22} x2={plot.x0 - 16} y2={plot.y0 - 28} stroke="rgba(19,22,28,0.35)" strokeWidth={2} />
              <line x1={plot.x0} y1={py(0)} x2={plot.x1} y2={py(0)} stroke="rgba(19,22,28,0.18)" strokeWidth={2} strokeDasharray="5 9" />
              <path d={normalPts.join(' ')} fill="none" stroke={C.blue} strokeWidth={6} strokeLinecap="round" />
              <text x={plot.x0} y={plot.y0 - 34} fontFamily={FONT_MATH} fontSize={31} fill={C.blue}>K(t) ~ e^(−Γt)</text>
              <text x={plot.x1} y={plot.y1 + 58} textAnchor="end" fontFamily={FONT_ZH} fontSize={21} fill={C.mute}>差异很快被耗散</text>
            </svg>
          </SoftCard>
</div>
<div style={{position: 'absolute', inset: 0, opacity: 0.42 + 0.58 * cross}}>
          <SoftCard style={{left: 996, top: 296, width: 820, height: 540, borderTop: `8px solid ${C.violet}`}}>
            <svg width={820} height={540} viewBox="0 0 820 540">
              <text x={40} y={46} fontFamily={FONT_ZH} fontSize={24} fontWeight={800} fill={C.violet}>超导态 · 质数振荡型</text>
              <line x1={plot.x0} y1={plot.y1 + 22} x2={plot.x1} y2={plot.y1 + 22} stroke="rgba(19,22,28,0.35)" strokeWidth={2} />
              <line x1={plot.x0 - 16} y1={plot.y1 + 22} x2={plot.x0 - 16} y2={plot.y0 - 28} stroke="rgba(19,22,28,0.35)" strokeWidth={2} />
              <line x1={plot.x0} y1={py(0)} x2={plot.x1} y2={py(0)} stroke="rgba(19,22,28,0.18)" strokeWidth={2} strokeDasharray="5 9" />
              <path d={scPts.join(' ')} fill="none" stroke={C.violet} strokeWidth={6} strokeLinecap="round" />
              <circle cx={px(0.98)} cy={py(0)} r={7} fill={C.violet} opacity={0.65} />
              <text x={plot.x0} y={plot.y0 - 34} fontFamily={FONT_MATH} fontSize={29} fill={C.violet}>K(t) ~ e^(−t/2)(ψ(e^t)−e^t)</text>
              <text x={plot.x1} y={plot.y1 + 58} textAnchor="end" fontFamily={FONT_ZH} fontSize={21} fill={C.mute}>差异以振荡形式被重建</text>
            </svg>
          </SoftCard>
</div>
        <div style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
            <g transform={`translate(960 ${566 + 4 * Math.sin(h / 20)})`}>
              <circle r={78} fill={C.paperHi} stroke={C.violet} strokeWidth={5} opacity={0.98} />
              <circle r={62 + 6 * cross} fill={C.violet} opacity={0.12 + 0.14 * cross} />
              <text x={0} y={-10} textAnchor="middle" fontFamily={FONT_ZH} fontSize={26} fontWeight={800} fill={C.violet}>⑤ 相变</text>
              <text x={0} y={22} textAnchor="middle" fontFamily={FONT_MATH} fontSize={20} fill={C.ink2}>K ↦ 质数振荡</text>
            </g>
          </svg>
        </div>
      </div>
      <Footnote>⑤ 相变：以新形式重建差异源，K 由 OU 阻尼型转为质数振荡型，共享 K 成立 · 相变条件与 Tc 未推、暂时未定 · ⑤ 与 ④ 前后相继但不同一</Footnote>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 6/6 · 不是噪声，是差异动力学的节拍
// ===========================================================================
const STATIONS = [
  {k: '①', col: C.orange, name: '差异化 X', phrase: '节点与边出生', icon: 'split'},
  {k: '②', col: C.blue, name: '扩大化 N', phrase: '规模与通道张开', icon: 'grow'},
  {k: '③', col: C.teal, name: '平均化', phrase: '差异收窄', icon: 'funnel'},
  {k: '④', col: C.gold, name: '危机化', phrase: '平均线持续下降', icon: 'down'},
  {k: '⑤', col: C.violet, name: '相变', phrase: '新形式重建差异源', icon: 'wave'},
];
const StationIcon = ({type, f, col}) => {
  const t = f / 60;
  if (type === 'split') {
    return (
      <g>
        <circle cx={-22 - 4 * Math.sin(t * 2)} cy={0} r={10} fill={col} />
        <circle cx={22 + 4 * Math.sin(t * 2)} cy={0} r={10} fill={col} />
        <line x1={-8} y1={0} x2={8} y2={0} stroke={col} strokeWidth={4} strokeLinecap="round" strokeDasharray="3 5" />
      </g>
    );
  }
  if (type === 'grow') {
    return (
      <g>
        {[-1, 0, 1].map((k, i) => {
          const a = t * 1.5 + i * 2.1;
          return <circle key={i} cx={Math.cos(a) * (18 + 4 * Math.sin(t + i))} cy={Math.sin(a) * 18} r={7} fill={col} opacity={0.85} />;
        })}
        <circle cx={0} cy={0} r={8} fill={C.paperHi} stroke={col} strokeWidth={4} />
      </g>
    );
  }
  if (type === 'funnel') {
    return (
      <g>
        <path d="M -30 -12 L -18 -12 L -8 0 L -18 12 L -30 12" fill="none" stroke={col} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 30 12 L 18 12 L 8 0 L 18 -12 L 30 -12" fill="none" stroke={col} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={0} cy={0} r={5 + 1.5 * Math.sin(t * 3)} fill={col} />
      </g>
    );
  }
  if (type === 'down') {
    return (
      <g>
        <line x1={-26} y1={-18} x2={26} y2={-18} stroke={col} strokeWidth={3.5} strokeDasharray="5 6" opacity={0.5} />
        <line x1={-22} y1={-4} x2={22} y2={16} stroke={col} strokeWidth={4} strokeLinecap="round" />
        <path d="M 10 20 L 24 19 L 18 6" fill="none" stroke={col} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    );
  }
  const pts = Array.from({length: 44}, (_, i) => {
    const x = -30 + (i / 43) * 60;
    const y = Math.sin(i * 0.45 + t * 3.2) * 13 * Math.exp(-Math.abs(x) / 90);
    return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');
  return <path d={pts} fill="none" stroke={col} strokeWidth={4.5} strokeLinecap="round" />;
};

const P6 = ({f}) => {
  const h = f - 5400;
  const xs = [190, 575, 960, 1345, 1730];
  const y = 404;
  const pathD = 'M 110 404 C 330 334, 450 474, 670 404 S 920 334, 1140 404 S 1390 474, 1600 404 S 1800 354, 1840 404';
  const pulseT = ((h / 210) % 1 + 1) % 1;
  // 沿路径的近似点：用分段折线近似曲线位置
  const pulseX = 110 + 1730 * pulseT;
  const pulseY = 404 + 20 * Math.sin(pulseT * Math.PI * 5);
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="12 · 固有时流速 · 06 / 06" title="不是噪声，是**差异动力学的节拍**。" color={C.teal} />
      <div style={{position: 'absolute', inset: 0}}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
  <path d={pathD} fill="none" stroke="rgba(19,22,28,0.16)" strokeWidth={5} strokeDasharray="8 14" strokeDashoffset={(-h * 0.45) % 22} />
  <path d={pathD} fill="none" stroke={C.teal} strokeWidth={3} opacity={0.25 + 0.2 * Math.sin(h / 20)} strokeDasharray="120 1600" strokeDashoffset={-h * 2.4} />
  {STATIONS.map((s, i) => {
            const pop = easeOutBack(progress(h, 24 + i * 58, 56 + i * 58));
            const lit = h > 40 + i * 58;
            const x = xs[i];
            const pulse = 0.5 + 0.5 * Math.sin(h / 16 + i);
            return (
              <g key={s.k} opacity={Math.min(1, pop * 1.4)} transform={`translate(${x} ${y}) scale(${(0.72 + 0.28 * pop).toFixed(3)})`}>
                <circle r={80 + (lit ? 4 * pulse : 0)} fill={C.paperHi} stroke={s.col} strokeWidth={5} />
                <circle r={65} fill={s.col} opacity={0.10 + 0.06 * pulse} />
                <StationIcon type={s.icon} f={h} col={s.col} />
              </g>
            );
          })}
  {STATIONS.map((s, i) => {
            const op = easeOutCubic(progress(h, 38 + i * 58, 72 + i * 58));
            return (
              <g key={`t${s.k}`} opacity={op}>
                <text x={xs[i]} y={528} textAnchor="middle" fontFamily={FONT_ZH} fontSize={30} fontWeight={800} fill={s.col}>{s.k} {s.name}</text>
                <text x={xs[i]} y={566} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fill={C.ink2}>{s.phrase}</text>
              </g>
            );
          })}
  {pulseT > 0 ? (
            <g>
              <circle cx={pulseX} cy={pulseY} r={18} fill={C.teal} opacity={0.18} />
              <circle cx={pulseX} cy={pulseY} r={7} fill={C.teal} opacity={0.85} />
            </g>
          ) : null}
  <g opacity={easeOutCubic(progress(h, 320, 390))}>
            <rect x={300} y={652} width={1320} height={132} rx={26} fill="rgba(255,252,244,0.78)" stroke="rgba(19,22,28,0.16)" strokeWidth={2} />
            <text x={960} y={704} textAnchor="middle" fontFamily={FONT_ZH} fontSize={34} fontWeight={800} fill={C.ink}>
              涨落给差异 · 平均化收窄差异
            </text>
            <text x={960} y={750} textAnchor="middle" fontFamily={FONT_ZH} fontSize={34} fontWeight={800} fill={C.ink}>
              危机压低均值 · 相变重建差异源
            </text>
          </g>
  <text x={960} y={838} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fill={C.mute} opacity={easeOutCubic(progress(h, 420, 490))}>
            从钟速的涨落出发，同一条五步链，一路接到超导的相位与记忆核。
          </text>
        </svg>
      </div>
      <div style={{position: 'absolute', left: 104, top: 900, width: 1712, display: 'flex', justifyContent: 'center', gap: 20}}>
        <Tag f={h} start={360} color={C.teal} size={22} rotate={-1.4}>物理对象 · 固有时流速场</Tag>
        <Tag f={h} start={420} color={C.orange} size={22} rotate={1.2}>构造 · 矩传递与平均化</Tag>
        <Tag f={h} start={480} color={C.violet} size={22} rotate={-0.8}>待推 · Tc 与零点</Tag>
      </div>
      <Footnote>五步链贯穿全片 · 本幕把固有时流速的涨落与平均化接回同一动力学 · 所有核与数值仍属构造／待推，缺口不关闭</Footnote>
    </AbsoluteFill>
  );
};

export const ProperTimeScene = ({frame}) => {
  const f = Math.max(0, Math.min(TOTAL - 1, frame));
  return (
    <AbsoluteFill>
      <Stage f={f} a={0} b={1080}><P1 f={f} /></Stage>
      <Stage f={f} a={1080} b={2160}><P2 f={f} /></Stage>
      <Stage f={f} a={2160} b={3240}><P3 f={f} /></Stage>
      <Stage f={f} a={3240} b={4320}><P4 f={f} /></Stage>
      <Stage f={f} a={4320} b={5400}><P5 f={f} /></Stage>
      <Stage f={f} a={5400} b={6480}><P6 f={f} /></Stage>
    </AbsoluteFill>
  );
};