import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_MONO} from '../theme';
import {progress, easeOutCubic, easeInCubic, easeOutBack, easeInOutCubic, smooth, lerp} from '../anim';
import {Footnote, Panel} from '../components';
import {KineticText, Tag} from '../vibe';
import {SCHead, Stage, Formula, SoftCard, LegendRow} from './scCommon';

const TOTAL = 3600;

// 相变量子符号在 Cambria Math 下字形异常，单独指定符号字体
const TaiChi = () => (
  <span style={{fontFamily: '"Segoe UI Symbol", "Microsoft YaHei", sans-serif', fontStyle: 'normal', fontWeight: 400, padding: '0 2px'}}>☯</span>
);

// ===========================================================================
// 1/5 · 耦合常数，也在呼吸
// ===========================================================================
const C1 = ({f}) => {
  const h = f;
  const ang = -Math.PI * 0.78 + 0.30 * Math.sin(h / 27) + 0.10 * Math.sin(h / 11 + 1.2);
  const R = 170;
  const cx = 380;
  const cy = 252;
  const ticks = Array.from({length: 21}, (_, i) => -Math.PI * 1.25 + (i / 20) * Math.PI * 1.5);
  const uW = 146 + 34 * Math.sin(h / 18);
  const pW = 146 - 34 * Math.sin(h / 18);
  const wavePath = (centerX, width, phase) => {
    const pts = [];
    for (let k = 0; k <= 50; k++) {
      const t = k / 50;
      const x = centerX - 130 + t * 260;
      const env = Math.exp(-Math.pow((t - 0.5) / 0.19, 2));
      const y = 478 - env * Math.cos((t - 0.5) * width * 0.10 + phase) * 36;
      pts.push(`${k === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="13 · 耦合常数 · 01 / 05" title="耦合常数，也在**呼吸**。" color={C.blue} badge="构造假设" />
      <div style={{position: 'absolute', inset: 0}}>
<SoftCard style={{left: 104, top: 296, width: 760, height: 570}}>
          <svg width={760} height={570} viewBox="0 0 760 570">
            <text x={40} y={48} fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.ink2}>U(1) 扇区 · 耦合强度表盘</text>
            {[0, 1, 2].map(k => {
              const t = ((h / 110 + k / 3) % 1 + 1) % 1;
              return <circle key={k} cx={cx} cy={cy} r={R + 12 + t * 68} fill="none" stroke={C.blue} strokeWidth={2.5} opacity={(1 - t) * 0.32} />;
            })}
            <circle cx={cx} cy={cy} r={R + 12} fill={C.paperHi} stroke={C.ink} strokeWidth={4} opacity={0.92} />
            <path d={`M ${cx + Math.cos(-Math.PI * 1.25) * (R + 24)} ${cy + Math.sin(-Math.PI * 1.25) * (R + 24)} A ${R + 24} ${R + 24} 0 1 1 ${cx + Math.cos(Math.PI * 0.25) * (R + 24)} ${cy + Math.sin(Math.PI * 0.25) * (R + 24)}`} fill="none" stroke="rgba(36,80,240,0.22)" strokeWidth={12} strokeLinecap="round" />
            {ticks.map((a, i) => {
              const r1 = R + 4;
              const r2 = R + (i % 5 === 0 ? 26 : 16);
              return <line key={i} x1={cx + Math.cos(a) * r1} y1={cy + Math.sin(a) * r1} x2={cx + Math.cos(a) * r2} y2={cy + Math.sin(a) * r2} stroke={C.ink2} strokeWidth={i % 5 === 0 ? 4 : 2} opacity={0.6} />;
            })}
            <line x1={cx} y1={cy} x2={cx + Math.cos(ang) * (R - 18)} y2={cy + Math.sin(ang) * (R - 18)} stroke={C.blue} strokeWidth={8} strokeLinecap="round" />
            <circle cx={cx} cy={cy} r={14} fill={C.blue} />
            <text x={cx} y={cy + 86} textAnchor="middle" fontFamily={FONT_MATH} fontSize={36} fontWeight={700} fill={C.ink}>ln g<tspan baselineShift="sub" fontSize="22">G</tspan></text>
            <text x={cx} y={cy + 122} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.mute}>耦合坐标 u</text>
            {/* 共轭波包 */}
            <g>
              <text x={194} y={408} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.blue}>u 的波包</text>
              <text x={566} y={408} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.orange}>p_u 的波包</text>
              <path d={wavePath(194, uW, 0)} fill="none" stroke={C.blue} strokeWidth={4.5} strokeLinecap="round" />
              <path d={wavePath(566, pW, Math.PI)} fill="none" stroke={C.orange} strokeWidth={4.5} strokeLinecap="round" />
              <path d="M 300 478 L 340 478 M 330 466 L 342 478 L 330 490 M 460 478 L 420 478 M 430 466 L 418 478 L 430 490" stroke={C.ink2} strokeWidth={3.5} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.6} />
            </g>
          </svg>
        </SoftCard>
<SoftCard style={{left: 900, top: 296, width: 912, height: 570, padding: '36px 44px'}}>
          <div style={{fontFamily: FONT_MATH, fontSize: 50, color: C.ink, lineHeight: 1.45}}>
            u<sub style={{fontSize: '0.58em'}}>G</sub> = ln g<sub style={{fontSize: '0.58em'}}>G</sub>
          </div>
          <div style={{marginTop: 20, display: 'inline-flex', alignItems: 'center', gap: 24, padding: '16px 26px', borderRadius: 18, background: C.blueSoft, border: `2px solid ${C.blue}44`}}>
            <span style={{fontFamily: FONT_MATH, fontSize: 50, color: C.blue}}>[ û , p̂<sub style={{fontSize: '0.55em'}}>u</sub> ] = i</span>
            <span style={{fontFamily: FONT_ZH, fontSize: 23, fontWeight: 700, color: C.blue}}>海森堡代数 · 构造</span>
          </div>
          <div style={{marginTop: 28, fontFamily: FONT_MATH, fontSize: 38, color: C.ink}}>u = ln α<sup style={{fontSize: '0.55em'}}>−1</sup></div>
          <div style={{marginTop: 8, fontFamily: FONT_ZH, fontSize: 23, color: C.mute}}>U(1)<sub>em</sub> 扇区，g ≡ α⁻¹</div>
          <div style={{marginTop: 24, height: 2, background: 'rgba(19,22,28,0.12)'}} />
          <div style={{marginTop: 20, fontFamily: FONT_ZH, fontSize: 25, lineHeight: 1.6, color: C.ink2}}>
            u 与 p_u 是一对共轭量：<br />
            一边钉得越细，另一边张得越宽。
          </div>
          <div style={{marginTop: 10, fontFamily: FONT_ZH, fontSize: 21, lineHeight: 1.55, color: C.mute}}>
            全局单坐标只在 U(1) 扇区良定义；非阿贝尔群的对数是局部多值的。
          </div>
          <div style={{position: 'absolute', right: 36, top: 30}}>
            <Tag f={h} start={240} color={C.blue} size={22} rotate={1.2}>DM.29 · 构造假设</Tag>
          </div>
        </SoftCard>
      </div>
      <Footnote>耦合坐标 u=ln α⁻¹（U(1) 扇区；g≡α⁻¹）· [û,p̂_u]=i 为构造假设（DM.29）· 全局单坐标只在 U(1) 扇区合法，非阿贝尔群对数是局部多值的</Footnote>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 2/5 · 曲率与耦合，不能同时钉死
// ===========================================================================
const C2 = ({f}) => {
  const h = f - 720;
  const cyc = 0.5 + 0.5 * Math.sin(h / 62);
  const duW = 130 + 190 * cyc;
  const deW = 320 - 190 * cyc;
  const grid = [];
  for (let r = 0; r <= 4; r++) {
    const row = [];
    for (let c = 0; c <= 8; c++) {
      const x = 90 + c * 94;
      const y = 104 + r * 46 + 13 * Math.sin(c * 0.9 + h / 26) * Math.sin(r * 1.2 - h / 34) + (r === 2 ? 9 * Math.sin(c * 0.7 + h / 22) : 0);
      row.push([x, y]);
    }
    grid.push(row);
  }
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="13 · 耦合常数 · 02 / 05" title="曲率与耦合，**不能同时钉死**。" color={C.blue} badge="DM.30" />
      <div style={{position: 'absolute', inset: 0}}>
<SoftCard style={{left: 104, top: 296, width: 960, height: 570}}>
          <svg width={960} height={570} viewBox="0 0 960 570">
            <text x={40} y={44} fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.ink2}>底空间 Regge 曲率在抖 · 主丛耦合随即响应</text>
            {grid.map((row, r) => (
              <path key={`row${r}`} d={row.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')} fill="none" stroke="rgba(11,140,125,0.48)" strokeWidth={2.6} />
            ))}
            {Array.from({length: 9}, (_, c) => (
              <path key={`col${c}`} d={grid.map((row, r) => `${r === 0 ? 'M' : 'L'} ${row[c][0].toFixed(1)} ${row[c][1].toFixed(1)}`).join(' ')} fill="none" stroke="rgba(11,140,125,0.40)" strokeWidth={2.4} />
            ))}
            {/* 一个被高亮的曲率单元 */}
            {(() => {
              const a = grid[1][3];
              const b = grid[2][3];
              const c = grid[2][4];
              const d = grid[1][4];
              const wig = 4 * Math.sin(h / 14);
              return (
                <g>
                  <path d={`M ${a[0]} ${a[1]} L ${b[0] + wig} ${b[1]} L ${c[0]} ${c[1] + wig} L ${d[0]} ${d[1]} Z`} fill={C.orange} opacity={0.16 + 0.08 * cyc} stroke={C.orange} strokeWidth={4} />
                  <circle cx={b[0]} cy={b[1]} r={7 + 2 * Math.sin(h / 9)} fill={C.orange} />
                  <text x={b[0] + 16} y={b[1] + 38} fontFamily={FONT_MATH} fontSize={27} fill={C.orange}>ε</text>
                </g>
              );
            })()}
            {/* 不确定带 */}
            <g transform="translate(0, 30)">
              <text x={90} y={356} fontFamily={FONT_ZH} fontSize={22} fontWeight={700} fill={C.blue}>Δu · 耦合涨落</text>
              <rect x={90} y={372} width={360} height={26} rx={13} fill="rgba(36,80,240,0.12)" />
              <rect x={90 + 180 - duW / 2} y={372} width={duW} height={26} rx={13} fill={C.blue} opacity={0.82} />
              <line x1={270} y1={362} x2={270} y2={408} stroke={C.ink2} strokeWidth={2} strokeDasharray="4 6" />
              <text x={90} y={448} fontFamily={FONT_ZH} fontSize={22} fontWeight={700} fill={C.orange}>Δε · 曲率涨落</text>
              <rect x={510} y={372} width={360} height={26} rx={13} fill="rgba(240,83,43,0.12)" />
              <rect x={690 - deW / 2} y={372} width={deW} height={26} rx={13} fill={C.orange} opacity={0.82} />
              <line x1={690 - deW / 2 - 8} y1={360} x2={690 - deW / 2 - 8} y2={410} stroke={C.orange} strokeWidth={3} />
              <line x1={690 + deW / 2 + 8} y1={360} x2={690 + deW / 2 + 8} y2={410} stroke={C.orange} strokeWidth={3} />
              <text x={690} y={448} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.mute}>此消彼长：不能同时压窄</text>
            </g>
          </svg>
        </SoftCard>
<SoftCard style={{left: 1104, top: 296, width: 708, height: 570, padding: '36px 40px'}}>
          <div style={{fontFamily: FONT_MATH, fontSize: 42, color: C.ink}}>Δu · Δp<sub style={{fontSize: '0.58em'}}>u</sub> ≥ 1/2</div>
          <div style={{marginTop: 24, fontFamily: FONT_MATH, fontSize: 36, color: C.blue, lineHeight: 1.5}}>
            Δu · Δε ≥ 2π <TaiChi /> √(1 − ε/2π)
          </div>
          <div style={{marginTop: 20, fontFamily: FONT_ZH, fontSize: 25, lineHeight: 1.55, color: C.ink2}}>
            曲率涨落经联络诱导钟速涨落，
            <br />强制耦合常数产生量子涨落。
          </div>
          <div style={{marginTop: 20, padding: '16px 18px', borderRadius: 14, background: C.orangeSoft, border: `1.5px solid ${C.orange}55`, fontFamily: FONT_ZH, fontSize: 22, lineHeight: 1.55, color: C.ink2}}>
            这是<strong style={{color: C.orange}}>资格条件</strong>：只决定哪些跃迁进入候选集，
            <br />不决定配对强度（强度归 ⟨(δC<sub>ij</sub>)²⟩）。
          </div>
          <div style={{marginTop: 18, fontFamily: FONT_ZH, fontSize: 21, color: C.mute}}>阈值由相变量子 <TaiChi /> 与背景亏角 ε 决定。</div>
          <div style={{position: 'absolute', left: 40, bottom: 26}}>
            <Tag f={h} start={180} color={C.blue} size={21} rotate={-1.2}>DM.30 · 无 β 关系</Tag>
          </div>
        </SoftCard>
      </div>
      <Footnote>由 [û,p̂_u]=i 与 p_u=√(1−ε/2π)/<TaiChi /> 得无 β 曲率-耦合常数不确定关系（DM.30）· 它只是两阶段读法的资格条件，不给出配对强度；配对强度归节点间差异方差 ⟨(δC_ij)²⟩</Footnote>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 3/5 · 配对不是造电子，是耦合跃阶
// ===========================================================================
const C3 = ({f}) => {
  const h = f - 1440;
  const levels = [
    {lab: 'α', du: '—', n: 0},
    {lab: '4α', du: '2 ln 2', n: 2},
    {lab: '16α', du: '2 ln 4', n: 4},
    {lab: '36α', du: '2 ln 6', n: 6},
  ];
  const step1 = h < 200 ? 0 : h < 400 ? 1 : h < 590 ? 2 : 3;
  const moveT = (a, b) => smooth(h, a, b);
  const pos = step1 === 0 ? 0 : step1 === 1 ? 1 : step1 === 2 ? 1 + moveT(390, 520) : 2 + moveT(580, 690);
  const yBase = 492;
  const gap = 88;
  const ty = yBase - pos * gap;
  const tx = 330 + 28 * Math.sin(h / 30);
  const nNow = step1 === 0 ? 0 : step1 === 1 ? 2 : step1 === 2 ? 4 : 6;
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="13 · 耦合常数 · 03 / 05" title="配对不是造电子，是耦合**跃阶**。" color={C.blue} badge="构造" />
      <div style={{position: 'absolute', inset: 0}}>
<SoftCard style={{left: 104, top: 296, width: 840, height: 570}}>
          <svg width={840} height={570} viewBox="0 0 840 570">
            <text x={40} y={44} fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.ink2}>耦合阶梯 · 每跃一阶，u 改写 Δuₙ = 2 ln n</text>
            <line x1={120} y1={yBase + 30} x2={120} y2={yBase - 3 * gap - 32} stroke="rgba(19,22,28,0.35)" strokeWidth={2.5} />
            <path d={`M 120 ${yBase - 3 * gap - 32} l -7 14 l 14 0 z`} fill="rgba(19,22,28,0.35)" />
            <text x={72} y={yBase - 3 * gap - 10} textAnchor="middle" fontFamily={FONT_MATH} fontSize={25} fill={C.ink2}>u</text>
            {levels.map((lv, j) => {
              const y = yBase - j * gap;
              const active = j <= step1;
              return (
                <g key={j}>
                  <line x1={120} y1={y} x2={570} y2={y} stroke={active ? C.blue : 'rgba(19,22,28,0.16)'} strokeWidth={active ? 4 : 2.5} strokeDasharray={j === 0 ? 'none' : '8 10'} />
                  <text x={160} y={y - 16} fontFamily={FONT_MATH} fontSize={30} fontWeight={700} fill={active ? C.ink : C.mute}>{lv.lab}</text>
                  <text x={586} y={y + 8} fontFamily={FONT_MATH} fontSize={23} fill={active ? C.blue : C.mute}>{lv.n ? `n=${lv.n} · Δu=${lv.du}` : '基态 · 未配对'}</text>
                </g>
              );
            })}
            {/* 跃迁光晕 */}
            <ellipse cx={tx} cy={ty} rx={62} ry={30} fill={C.blue} opacity={0.10 + 0.05 * Math.sin(h / 10)} />
            {/* 电子（带负号的小球） */}
            <circle cx={tx} cy={ty} r={27} fill={C.paperHi} stroke={C.blue} strokeWidth={5} />
            <line x1={tx - 10} y1={ty} x2={tx + 10} y2={ty} stroke={C.blue} strokeWidth={4} strokeLinecap="round" />
            <text x={tx} y={ty - 38} textAnchor="middle" fontFamily={FONT_ZH} fontSize={20} fontWeight={700} fill={C.blue}>电子已在场</text>
            {/* 复合体卫星 */}
            {nNow > 0 ? (
              <g>
                {Array.from({length: nNow}).map((_, k) => {
                  const a = (k * Math.PI * 2) / nNow + h / 70;
                  const rr = 62;
                  return (
                    <g key={k}>
                      <line x1={tx} y1={ty} x2={tx + Math.cos(a) * rr} y2={ty + Math.sin(a) * rr} stroke={C.blue} strokeWidth={2} opacity={0.25} />
                      <circle cx={tx + Math.cos(a) * rr} cy={ty + Math.sin(a) * rr} r={9} fill={C.blue} opacity={0.85} />
                    </g>
                  );
                })}
                <text x={tx + 96} y={ty + 72} fontFamily={FONT_ZH} fontSize={21} fontWeight={700} fill={C.blue}>{nNow} 电子复合体</text>
              </g>
            ) : null}
          </svg>
        </SoftCard>
<SoftCard style={{left: 980, top: 296, width: 832, height: 570, padding: '38px 44px'}}>
          <div style={{fontFamily: FONT_MATH, fontSize: 58, color: C.blue, lineHeight: 1.3}}>α → n²α</div>
          <div style={{marginTop: 10, fontFamily: FONT_MATH, fontSize: 40, color: C.ink}}>⇔ Δu<sub style={{fontSize: '0.58em'}}>n</sub> = 2 ln n</div>
          <div style={{marginTop: 8, fontFamily: FONT_MATH, fontSize: 34, color: C.ink2}}>n = 2, 4, 6, …</div>
          <div style={{marginTop: 26, display: 'flex', gap: 14, flexWrap: 'wrap'}}>
            {[
              {t: 'n=2 库珀对', c: true},
              {t: 'n=4 四电子凝聚', c: false},
              {t: 'n=6 六电子凝聚', c: false},
            ].map(x => (
              <span key={x.t} style={{padding: '8px 16px', borderRadius: 12, border: `2px ${x.c ? 'solid' : 'dashed'} ${x.c ? C.blue : C.mute}`, background: x.c ? C.blueSoft : 'transparent', fontFamily: FONT_ZH, fontSize: 23, fontWeight: 700, color: x.c ? C.blue : C.ink2}}>{x.t}</span>
            ))}
          </div>
          <div style={{marginTop: 26, fontFamily: FONT_ZH, fontSize: 25, lineHeight: 1.6, color: C.ink2}}>
            配对不是“无中生有地产生电子”，
            <br />是已有电子在亏角涨落满足<b style={{color: C.blue}}>资格条件</b>后，耦合常数跃到 n²α。
          </div>
          <div style={{marginTop: 18, padding: '14px 18px', borderRadius: 14, background: C.orangeSoft, fontFamily: FONT_ZH, fontSize: 22, color: C.ink2, lineHeight: 1.55}}>
            <strong style={{color: C.orange}}>为何 n 必须为偶数？</strong> n 偶 → 复合体为玻色子，可凝聚；n 奇 → 费米子，不可凝聚。泡利统计的选择定则。
          </div>
          <div style={{position: 'absolute', right: 34, bottom: 24}}>
            <Tag f={h} start={260} color={C.blue} size={21} rotate={1.2}>DM.31 · 配对本质</Tag>
          </div>
        </SoftCard>
      </div>
      <Footnote>配对本质即耦合常数 α→n²α 跃迁（构造，旧框架承接）· Δuₙ=2ln n，n=2,4,6,… · n 为偶数由玻色/费米统计给出；n=2 的 A₄ 来源为 4⊗4=10_s⊕6_a（表示论推论）</Footnote>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 4/5 · 不是换群，是在 U(1) 上叠标签
// ===========================================================================
const C4 = ({f}) => {
  const h = f - 2160;
  const cx = 500;
  const cy = 560;
  const R = 178;
  const n = h < 220 ? 2 : h < 450 ? 4 : 6;
  const nChange = n === 2 ? 0 : n === 4 ? 220 : 450;
  const pop = easeOutBack(progress(h, nChange, nChange + 60));
  // 连续相位波
  const waveDots = Array.from({length: 64}, (_, i) => {
    const th = (i / 64) * Math.PI * 2;
    const rr = R + 10 + 7 * Math.sin(th * 3 - h / 18);
    return {x: cx + Math.cos(th) * rr, y: cy + Math.sin(th) * rr, th};
  });
  const verts = Array.from({length: n}, (_, k) => {
    const th = -Math.PI / 2 + (k / n) * Math.PI * 2 + h / 160;
    return {x: cx + Math.cos(th) * R, y: cy + Math.sin(th) * R, th};
  });
  const poly = verts.map(v => `${v.x.toFixed(1)},${v.y.toFixed(1)}`).join(' ');
  const phaseArrow = (h / 80) % (Math.PI * 2);
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="13 · 耦合常数 · 04 / 05" title="不是换群，是在 U(1) 上**叠标签**。" color={C.blue} badge="构造 · G22" />
      <div style={{position: 'absolute', inset: 0}}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
  <g opacity={easeOutCubic(progress(h, -30, 12))}>
            <circle cx={cx} cy={cy} r={R + 60} fill="rgba(36,80,240,0.04)" />
            <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.blue} strokeWidth={5} opacity={0.85} />
            {waveDots.map((d, i) => (
              <circle key={i} cx={d.x} cy={d.y} r={2.6 + 1.6 * (0.5 + 0.5 * Math.sin(d.th * 3 - h / 18))} fill={C.blue} opacity={0.42 + 0.35 * (0.5 + 0.5 * Math.sin(d.th * 3 - h / 18))} />
            ))}
            {/* 连续相位箭头 */}
            <g transform={`rotate(${(phaseArrow * 180) / Math.PI} ${cx} ${cy})`}>
              <path d={`M ${cx + R - 1} ${cy - 18} L ${cx + R - 1} ${cy + 18} M ${cx + R - 15} ${cy + 6} L ${cx + R - 1} ${cy + 20} L ${cx + R + 13} ${cy + 6}`} fill="none" stroke={C.blue} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
            </g>
            {/* 离散 Z_n 标签 */}
            <g transform={`translate(${cx} ${cy}) scale(${(0.7 + 0.3 * pop).toFixed(3)}) translate(${-cx} ${-cy})`} opacity={Math.min(1, pop * 1.5)}>
              <polygon points={poly} fill="rgba(227,162,26,0.10)" stroke={C.gold} strokeWidth={4.5} strokeDasharray="10 8" />
              {verts.map((v, k) => (
                <g key={k}>
                  <circle cx={v.x} cy={v.y} r={14} fill={C.paperHi} stroke={C.gold} strokeWidth={4.5} />
                  <circle cx={v.x} cy={v.y} r={5} fill={C.gold} />
                  {n <= 4 ? <text x={cx + Math.cos(v.th) * (R + 34)} y={cy + Math.sin(v.th) * (R + 34) + 7} textAnchor="middle" fontFamily={FONT_MONO} fontSize={21} fontWeight={700} fill={C.gold}>{k}</text> : null}
                </g>
              ))}
            </g>
            <text x={cx} y={cy - 12} textAnchor="middle" fontFamily={FONT_MATH} fontSize={44} fontWeight={700} fill={C.blue}>U(1)</text>
            <text x={cx} y={cy + 24} textAnchor="middle" fontFamily={FONT_MATH} fontSize={25} fill={C.mute}>连续相位仍在</text>
            <text x={cx} y={cy + 62} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fontWeight={800} fill={C.gold}>＋ Z<tspan baselineShift="sub" fontSize="16">{n}</tspan> 离散标签</text>
            <text x={cx} y={cy + R + 98} textAnchor="middle" fontFamily={FONT_ZH} fontSize={23} fill={C.ink2}>n 在 2 → 4 → 6 间切换：标签加细，连续圆不消失</text>
          </g>
        </svg>
<SoftCard style={{left: 1040, top: 296, width: 772, height: 570, padding: '36px 40px'}}>
          <div style={{fontFamily: FONT_MATH, fontSize: 46, color: C.ink}}>U(1) // Z<sub style={{fontSize: '0.58em'}}>n</sub> ≅ S¹</div>
          <div style={{marginTop: 22, fontFamily: FONT_ZH, fontSize: 27, lineHeight: 1.65, color: C.ink2}}>
            耦合常数涨落的重组，对应
            <br /><strong style={{color: C.blue}}>在 U(1) 上叠一层离散相位标签</strong>，
            <br />而不是把 U(1) 替换掉。
          </div>
          <div style={{marginTop: 22, display: 'flex', gap: 12, flexWrap: 'wrap'}}>
            {[2, 4, 6, 8].map(k => (
              <span key={k} style={{padding: '10px 18px', borderRadius: 12, border: `2px ${k <= 2 ? 'solid' : 'dashed'} ${k <= 2 ? C.blue : C.mute}`, background: k <= 2 ? C.blueSoft : 'transparent', color: k <= 2 ? C.blue : C.ink2, fontFamily: FONT_MATH, fontSize: 27, fontWeight: 700}}>n={k}{k > 2 ? ' · 待填' : ''}</span>
            ))}
          </div>
          <div style={{marginTop: 24, fontFamily: FONT_ZH, fontSize: 24, lineHeight: 1.6, color: C.ink2}}>
            n=4,6,… 不是“不存在”，而是
            <br /><strong style={{color: C.orange}}>载体与权重尚未写出</strong>（临-5）；高模式待填。
          </div>
          <div style={{marginTop: 16, fontFamily: FONT_ZH, fontSize: 21, lineHeight: 1.55, color: C.mute}}>
            自守侧需 n 重中心扩张（G22）；{'{2}'} 只是第一档。
          </div>
          <div style={{position: 'absolute', right: 34, bottom: 26}}>
            <Tag f={h} start={220} color={C.blue} size={21} rotate={-1.2}>U(1) 保留 · 叠 Z_n 标签</Tag>
          </div>
        </SoftCard>
      </div>
      <Footnote>耦合常数涨落的重组对应 U(1)→Z_n：在 U(1) 上叠离散相位标签，不是把 U(1) 替换 · 自守侧需 n 重中心扩张（G22）；n=4,6,… 的载体与权重未写出（临-5），高模式待填</Footnote>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 5/5 · 高通道不是没有，是权重被压
// ===========================================================================
const C5 = ({f}) => {
  const h = f - 2880;
  const ns = [2, 4, 6, 8, 10];
  const baseY = 396;
  const unit = 264;
  const barW = 104;
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="13 · 耦合常数 · 05 / 05" title="高通道不是没有，是**权重被压**。" color={C.blue} badge="12.A2 / 12.A3" />
      <div style={{position: 'absolute', inset: 0}}>
<SoftCard style={{left: 104, top: 296, width: 1020, height: 570}}>
          <svg width={1020} height={570} viewBox="0 0 1020 570">
            <text x={40} y={44} fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.ink2}>配对权重 ρ_pair⁽ⁿ⁾ ∝ 2/n · 第一档最亮，高通道被压</text>
            <line x1={70} y1={baseY} x2={960} y2={baseY} stroke="rgba(19,22,28,0.4)" strokeWidth={2.5} />
            {ns.map((n, i) => {
              const w = 2 / n;
              const x = 128 + i * 166;
              const hFull = unit * w;
              const fillP = i === 0 ? 1 : smooth(h, 180 + i * 42, 470 + i * 42);
              const y = baseY - hFull * (0.42 + 0.58 * fillP);
              const hh = hFull * (0.42 + 0.58 * fillP);
              const col = i === 0 ? C.orange : i === 1 ? C.blue : C.violet;
              const pulse = 0.5 + 0.5 * Math.sin(h / 15 + i);
              return (
                <g key={n}>
                  {/* 满权重虚线轮廓 */}
                  <rect x={x} y={baseY - hFull} width={barW} height={hFull + 1} fill="none" stroke={col} strokeWidth={2.5} strokeDasharray="6 8" opacity={0.42} />
                  <rect x={x} y={y} width={barW} height={hh} rx={8} fill={col} opacity={0.78 + 0.12 * pulse} />
                  <text x={x + barW / 2} y={y - 14} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fontWeight={800} fill={col}>{i === 0 ? '第一档' : `n=${n}`}</text>
                  <text x={x + barW / 2} y={baseY + 32} textAnchor="middle" fontFamily={FONT_MATH} fontSize={27} fill={C.ink2}>n={n}</text>
                  <text x={x + barW / 2} y={baseY + 64} textAnchor="middle" fontFamily={FONT_MATH} fontSize={22} fill={C.mute}>2/n = {(2 / n).toFixed(2)}</text>
                </g>
              );
            })}
            {/* 强度滑杆 */}
            <g transform="translate(128, 490)">
              <text x={0} y={0} fontFamily={FONT_ZH} fontSize={21} fill={C.ink2}>局域配对 / 耦合涨落强度 J_ij</text>
              <line x1={0} y1={24} x2={620} y2={24} stroke="rgba(19,22,28,0.22)" strokeWidth={6} strokeLinecap="round" />
              <line x1={0} y1={24} x2={620 * smooth(h, 120, 700)} y2={24} stroke={C.blue} strokeWidth={6} strokeLinecap="round" />
              <circle cx={620 * smooth(h, 120, 700)} cy={24} r={12} fill={C.blue} stroke={C.paperHi} strokeWidth={3} />
              <text x={620} y={0} textAnchor="end" fontFamily={FONT_ZH} fontSize={19} fill={C.mute}>J_ij 够强 → 高通道逐个点亮</text>
            </g>
          </svg>
        </SoftCard>
<SoftCard style={{left: 1160, top: 296, width: 652, height: 570, padding: '36px 38px'}}>
          <div style={{fontFamily: FONT_MATH, fontSize: 34, color: C.blue, lineHeight: 1.45}}>
            ρ<sub style={{fontSize: '0.55em'}}>pair</sub><sup style={{fontSize: '0.55em'}}>(n)</sup> = (2 / n) ρ<sub style={{fontSize: '0.55em'}}>pair</sub><sup style={{fontSize: '0.55em'}}>(2)</sup>
          </div>
          <div style={{marginTop: 22, fontFamily: FONT_MATH, fontSize: 33, color: C.ink}}>{'{ζ(−n)=0}'} = {'{2,4,6,…}'}</div>
          <div style={{marginTop: 14, fontFamily: FONT_ZH, fontSize: 25, color: C.ink2, lineHeight: 1.55}}>
            {'{2}'} 只是第一档。
          </div>
          <div style={{marginTop: 20, padding: '16px 18px', borderRadius: 14, background: C.violetSoft, fontFamily: FONT_ZH, fontSize: 23, color: C.ink2, lineHeight: 1.6}}>
            高通道 n≥4：由<strong style={{color: C.violet}}>局域配对涨落 / 耦合常数涨落</strong>在 J_ij 够强时填档。
          </div>
          <div style={{marginTop: 20, fontFamily: FONT_ZH, fontSize: 22, color: C.ink2, lineHeight: 1.55}}>
            物理同一未证：载体与归一仍未闭合。
          </div>
          <div style={{marginTop: 18, display: 'flex', gap: 10, flexWrap: 'wrap'}}>
            {['临-5', '临-6', 'G22'].map(x => <span key={x} style={{padding: '6px 12px', borderRadius: 9, border: `1.5px dashed ${C.mute}`, fontFamily: FONT_MONO, fontSize: 20, color: C.ink2}}>{x}</span>)}
          </div>
          <div style={{position: 'absolute', left: 38, bottom: 26}}>
            <Tag f={h} start={260} color={C.violet} size={21} rotate={1.4}>模式阶梯 · 形式核</Tag>
          </div>
        </SoftCard>
      </div>
      <Footnote>模式集 {'{ζ(−n)=0}'} = {'{2,4,6,…}'} = 2Z≥1；{'{2}'} 只是第一档 · 权重 ρ_pair⁽ⁿ⁾ = (2/n) ρ_pair⁽²⁾（12.A2/A3）· 物理同一未证（临-5、临-6、G22），高通道载体与归一未闭合</Footnote>
    </AbsoluteFill>
  );
};

export const CouplingConstantScene = ({frame}) => {
  const f = Math.max(0, Math.min(TOTAL - 1, frame));
  return (
    <AbsoluteFill>
      <Stage f={f} a={0} b={720}><C1 f={f} /></Stage>
      <Stage f={f} a={720} b={1440}><C2 f={f} /></Stage>
      <Stage f={f} a={1440} b={2160}><C3 f={f} /></Stage>
      <Stage f={f} a={2160} b={2880}><C4 f={f} /></Stage>
      <Stage f={f} a={2880} b={3600}><C5 f={f} /></Stage>
    </AbsoluteFill>
  );
};