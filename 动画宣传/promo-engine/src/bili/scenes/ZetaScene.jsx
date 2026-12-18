import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_MONO} from '../theme';
import {progress, easeOutCubic, easeOutBack, easeInOutCubic, smooth, lerp} from '../anim';
import {Footnote, Panel} from '../components';
import {KineticText, Tag} from '../vibe';
import {SCHead, Stage, Formula, SoftCard, LegendRow} from './scCommon';

const TOTAL = 7200;

const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
const GAMMAS = [14.1347, 21.022, 25.011, 30.425, 32.935, 37.586];

const PRIME_POWERS = (() => {
  const arr = [];
  PRIMES.forEach(p => {
    let v = p;
    while (v <= 100) {
      arr.push({x: v, w: Math.log(p)});
      v *= p;
    }
  });
  arr.sort((a, b) => a.x - b.x);
  let s = 0;
  return arr.map(o => {
    s += o.w;
    return {...o, psi: s};
  });
})();

// ===========================================================================
// 1/6 · 同一套整数，换一个复参数看
// ===========================================================================
const Z1 = ({f}) => {
  const h = f;
  const omega = 2.35 + 0.32 * Math.sin(h / 90);
  const cX = 532;
  const cY = 306;
  const pts = Array.from({length: 12}, (_, i) => {
    const n = i + 1;
    const rad = 152 * Math.pow(n, -0.33);
    const ang = -omega * Math.log(n) - h / 170;
    return {n, x: cX + Math.cos(ang) * rad, y: cY + Math.sin(ang) * rad, prime: n > 1 && PRIMES.includes(n)};
  });
  const spiralD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="15 · Zeta 提升与黎曼 · 01 / 06" title="同一套整数，换一个**复参数**看。" color={C.blue} badge="§7.4" />
      <div style={{position: 'absolute', inset: 0}}>
<SoftCard style={{left: 104, top: 296, width: 790, height: 570}}>
          <svg width={790} height={570} viewBox="0 0 790 570">
            {/* 左：s=1 实切片 */}
            <text x={42} y={46} fontFamily={FONT_ZH} fontSize={22} fontWeight={700} fill={C.ink2}>s = 1 · 实读数 c/n</text>
            {Array.from({length: 8}, (_, i) => {
              const n = i + 1;
              const bh = 250 / n;
              const x = 50 + i * 27;
              return <rect key={n} x={x} y={438 - bh} width={17} height={bh} rx={5} fill={C.teal} opacity={0.55 + 0.35 / n} />;
            })}
            <line x1={40} y1={438} x2={268} y2={438} stroke="rgba(19,22,28,0.4)" strokeWidth={2} />
            <text x={40} y={474} fontFamily={FONT_ZH} fontSize={20} fill={C.mute}>n = 1…8</text>
            <text x={154} y={512} textAnchor="middle" fontFamily={FONT_ZH} fontSize={20} fill={C.teal}>s=1 回到实读数</text>
            {/* 分隔 */}
            <line x1={300} y1={68} x2={300} y2={470} stroke="rgba(19,22,28,0.14)" strokeWidth={2} strokeDasharray="5 8" />
            {/* 右：复平面螺旋 */}
            <text x={336} y={46} fontFamily={FONT_ZH} fontSize={22} fontWeight={700} fill={C.ink2}>s = σ + iω · 复谱权旋转</text>
            {[50, 100, 150].map(r => <circle key={r} cx={cX} cy={cY} r={r} fill="none" stroke="rgba(19,22,28,0.10)" strokeWidth={1.8} />)}
            <line x1={cX - 174} y1={cY} x2={cX + 174} y2={cY} stroke="rgba(19,22,28,0.26)" strokeWidth={2} />
            <line x1={cX} y1={cY - 174} x2={cX} y2={cY + 174} stroke="rgba(19,22,28,0.26)" strokeWidth={2} />
            <text x={cX + 180} y={cY + 7} fontFamily={FONT_MATH} fontSize={21} fill={C.mute}>Re</text>
            <text x={cX + 8} y={cY - 158} fontFamily={FONT_MATH} fontSize={21} fill={C.mute}>Im</text>
            <path d={spiralD} fill="none" stroke={C.blue} strokeWidth={2.4} opacity={0.35} />
            {pts.map(p => (
              <g key={p.n}>
                <circle cx={p.x} cy={p.y} r={p.prime ? 8 : 6} fill={p.prime ? C.orange : C.blue} opacity={0.9} />
                {p.n <= 6 || p.prime ? <text x={p.x + 9} y={p.y - 7} fontFamily={FONT_MONO} fontSize={15} fill={p.prime ? C.orange : C.ink2}>{p.n}</text> : null}
              </g>
            ))}
            <circle cx={pts[0].x} cy={pts[0].y} r={12 + 4 * Math.sin(h / 16)} fill="none" stroke={C.teal} strokeWidth={2.5} opacity={0.7} />
            <text x={336} y={512} fontFamily={FONT_ZH} fontSize={20} fill={C.mute}>n 越大越向中心收缩；相位按 −ω ln n 旋转</text>
          </svg>
        </SoftCard>
<SoftCard style={{left: 940, top: 296, width: 872, height: 570, padding: '38px 42px'}}>
          <div style={{fontFamily: FONT_MATH, fontSize: 44, color: C.ink, lineHeight: 1.5}}>
            W<sub style={{fontSize: '0.55em'}}>n</sub>(s) = c · n<sup style={{fontSize: '0.55em'}}>−s</sup>
          </div>
          <div style={{fontFamily: FONT_MATH, fontSize: 37, color: C.blue, lineHeight: 1.5, marginTop: 4}}>
            = c · n<sup style={{fontSize: '0.55em'}}>−σ</sup> e<sup style={{fontSize: '0.55em'}}>−iω ln n</sup>
          </div>
          <div style={{marginTop: 20, display: 'inline-flex', gap: 16, alignItems: 'center', padding: '12px 20px', borderRadius: 14, background: C.blueSoft}}>
            <span style={{fontFamily: FONT_MATH, fontSize: 30, color: C.blue}}>s = 1</span>
            <span style={{fontFamily: FONT_MATH, fontSize: 30, color: C.ink2}}>⟹ W<sub style={{fontSize: '0.6em'}}>n</sub> = c / n</span>
          </div>
          <div style={{marginTop: 24, fontFamily: FONT_ZH, fontSize: 25, lineHeight: 1.65, color: C.ink2}}>
            模长 n<sup>−σ</sup> 管收缩，相位 −ω ln n 管旋转。<br />
            每个整数标签本来就带一份复谱权——
            <br /><strong style={{color: C.blue}}>不是质数化才引入的附加结构。</strong>
          </div>
          <div style={{marginTop: 18, padding: '14px 18px', borderRadius: 14, background: C.orangeSoft, fontFamily: FONT_ZH, fontSize: 22, lineHeight: 1.55, color: C.ink2}}>
            复参数让“同一套整数频率”呈现为收缩的螺旋；s=1 只是其中的实切片。
          </div>
          <div style={{position: 'absolute', right: 34, bottom: 26}}>
            <Tag f={h} start={220} color={C.blue} size={21} rotate={-1.2}>§7.4 · 整数谱的复权</Tag>
          </div>
        </SoftCard>
      </div>
      <Footnote>复谱权 W_n(s)=c n^&#123;−s&#125;=c n^&#123;−σ&#125;e^&#123;−iω ln n&#125; 对每个整数标签本来就有；s=1 回到实读数 c/n · 复数是整数频率标签的谱描述，不是质数化才引入的附加结构（§7.4）</Footnote>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 2/6 · 质数节点铺满，乘积才连得起来
// ===========================================================================
const Z2 = ({f}) => {
  const h = f - 1200;
  const showPrimes = PRIMES.slice(0, 6);
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="15 · Zeta 提升与黎曼 · 02 / 06" title="质数节点铺满，乘积才**连得起来**。" color={C.blue} badge="构造 · 待推" />
      <div style={{position: 'absolute', inset: 0}}>
<SoftCard style={{left: 104, top: 296, width: 1020, height: 570}}>
          <svg width={1020} height={570} viewBox="0 0 1020 570">
            <text x={34} y={44} fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.ink2}>素数节点 p · 每个正整数按素因子分解写成自由乘法幺半群</text>
            {showPrimes.map((p, i) => {
              const x = 112 + i * 122;
              const nodeIn = easeOutBack(progress(h, 30 + i * 55, 66 + i * 55));
              const stackIn = smooth(h, 140 + i * 58, 420 + i * 58);
              return (
                <g key={p}>
                  <g opacity={Math.min(1, nodeIn * 1.5)}>
                    <circle cx={x} cy={148} r={27} fill={C.paperHi} stroke={C.orange} strokeWidth={4.5} />
                    <text x={x} y={157} textAnchor="middle" fontFamily={FONT_MATH} fontSize={27} fontWeight={700} fill={C.orange}>{p}</text>
                  </g>
                  <line x1={x} y1={178} x2={x} y2={214} stroke={C.orange} strokeWidth={2} opacity={0.35} />
                  {[0, 1, 2, 3].map(k => {
                    const onP = easeOutBack(progress(h, 150 + i * 55 + k * 28, 178 + i * 55 + k * 28));
                    const fill = k === 0 ? 1 : 0.24 + 0.76 * stackIn;
                    return (
                      <g key={k} opacity={Math.min(1, onP * 1.5)}>
                        <rect x={x - 25} y={218 + k * 27} width={50} height={22} rx={7} fill={C.orange} opacity={fill * (0.78 - k * 0.11)} />
                        <text x={x} y={235 + k * 27} textAnchor="middle" fontFamily={FONT_MONO} fontSize={15} fontWeight={700} fill={k === 0 ? C.white : C.ink}>{p}<tspan baselineShift="super" fontSize="11">{k}</tspan></text>
                      </g>
                    );
                  })}
                  <path d={`M ${x - 24} 332 L ${x - 24} 342 L ${x + 24} 342 L ${x + 24} 332`} fill="none" stroke={C.ink2} strokeWidth={2} opacity={0.45} />
                  <text x={x} y={370} textAnchor="middle" fontFamily={FONT_MATH} fontSize={16} fill={C.ink2}>1/(1−{p}<tspan baselineShift="super" fontSize="11">−s</tspan>)</text>
                  <line x1={x + 34} y1={148} x2={806} y2={246} stroke={C.orange} strokeWidth={2} strokeDasharray="4 9" opacity={0.22 + 0.2 * stackIn} />
                </g>
              );
            })}
            {/* 下一个素数空位 */}
            <g opacity={0.75}>
              <circle cx={890} cy={148} r={27} fill="none" stroke={C.mute} strokeWidth={3} strokeDasharray="6 6" />
              <text x={890} y={156} textAnchor="middle" fontFamily={FONT_MATH} fontSize={23} fill={C.mute}>17?</text>
              <text x={890} y={194} textAnchor="middle" fontFamily={FONT_ZH} fontSize={17} fill={C.mute}>下一空位</text>
            </g>
            {/* 乘积区域 */}
            <g opacity={easeOutCubic(progress(h, 460, 540))}>
              <text x={838} y={322} textAnchor="middle" fontFamily={FONT_MATH} fontSize={104} fontWeight={700} fill={C.violet}>∏</text>
              <rect x={782} y={354} width={162} height={78} rx={18} fill={C.violetSoft} stroke={`${C.violet}55`} strokeWidth={2} />
              <text x={863} y={390} textAnchor="middle" fontFamily={FONT_MATH} fontSize={27} fontWeight={700} fill={C.violet}>ζ<tspan baselineShift="sub" fontSize="18">P<tspan baselineShift="sub" fontSize="13">t</tspan></tspan>(s)</text>
              <text x={863} y={418} textAnchor="middle" fontFamily={FONT_ZH} fontSize={18} fill={C.ink2}>有限质数乘积</text>
            </g>
            <text x={34} y={492} fontFamily={FONT_ZH} fontSize={22} fill={C.ink2}>局域因子要的是同一素数的 k≥0 次重复求和，</text>
            <text x={34} y={526} fontFamily={FONT_ZH} fontSize={22} fill={C.ink2}>不只是单条边上的一个 p<tspan baselineShift="super" fontSize="15">−s</tspan>。</text>
          </svg>
        </SoftCard>
<SoftCard style={{left: 1160, top: 296, width: 652, height: 570, padding: '34px 36px'}}>
          <div style={{fontFamily: FONT_MATH, fontSize: 31, color: C.violet, lineHeight: 1.45}}>
            ζ<sub style={{fontSize: '0.55em'}}>P<sub style={{fontSize: '0.7em'}}>t</sub></sub>(s) = ∏<sub style={{fontSize: '0.55em'}}>p∈P<sub style={{fontSize: '0.7em'}}>t</sub></sub> (1 − p<sup style={{fontSize: '0.55em'}}>−s</sup>)<sup style={{fontSize: '0.55em'}}>−1</sup>
          </div>
          <div style={{marginTop: 22, fontFamily: FONT_ZH, fontSize: 23, fontWeight: 700, color: C.ink2}}>Euler 乘积要凑齐四件事</div>
          {[
            {t: '同素数 k≥0 次重复求和', ok: true},
            {t: '自由乘法幺半群与计数函数', ok: false},
            {t: '覆盖全部素数（无空位）', ok: false},
            {t: '权重纯 p^{−s}，复合频率有承载', ok: false},
          ].map((x, i) => {
            const pop = easeOutCubic(progress(h, -30 + i * 34, 24 + i * 34));
            return (
              <div key={x.t} style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 12, opacity: pop}}>
                <span style={{width: 28, height: 28, borderRadius: 99, border: `2px ${x.ok ? 'solid' : 'dashed'} ${x.ok ? C.teal : C.mute}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: x.ok ? C.teal : C.mute, fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700}}>{x.ok ? '✓' : '?'}</span>
                <span style={{fontFamily: FONT_ZH, fontSize: 22, color: x.ok ? C.ink : C.ink2}}>{x.t}</span>
              </div>
            );
          })}
          <div style={{marginTop: 20, padding: '12px 16px', borderRadius: 12, background: C.orangeSoft, fontFamily: FONT_ZH, fontSize: 21, lineHeight: 1.55, color: C.ink2}}>
            后三条覆盖条件<strong style={{color: C.orange}}>尚未证明</strong>：有限质数乘积还不能自动等同于 ζ(s)。
          </div>
          <div style={{position: 'absolute', right: 30, bottom: 24}}>
            <Tag f={h} start={240} color={C.blue} size={21} rotate={1.3}>逐案试验 §8.2 · 待推</Tag>
          </div>
        </SoftCard>
      </div>
      <Footnote>有限质数乘积 ζ_&#123;P_t&#125;(s)=∏_&#123;p∈P_t&#125;(1−p^&#123;−s&#125;)^&#123;−1&#125; · Euler 局域因子需同一素数 k≥0 次重复求和（自由乘法幺半群与计数函数）· 覆盖全部素数、复合频率承载与权重纯粹性未证（§8 第 16、28 条）</Footnote>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 3/6 · 模式数过阈，有限乘积跃升为 ζ(s)
// ===========================================================================
const Z3 = ({f}) => {
  const h = f - 2400;
  const lit = Math.min(1, Math.max(0, (h - 60) / 560));
  const Npi = Math.min(12, 3 + Math.floor(9 * lit + 1e-6));
  const Nc = 9;
  const boost = smooth(h, 420, 650);
  const burst = h > 435 ? Math.min(1, (h - 435) / 70) : 0;
  const nodesPos = Array.from({length: 12}, (_, i) => {
    const a = (i / 12) * Math.PI * 2 + 0.3;
    const r = 92 + (i % 3) * 36;
    return {x: 265 + Math.cos(a) * r, y: 348 + Math.sin(a) * r};
  });
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="15 · Zeta 提升与黎曼 · 03 / 06" title="模式数过阈，有限乘积**跃升**为 ζ(s)。" color={C.blue} badge="构造 · N_c 未定" />
      <div style={{position: 'absolute', inset: 0}}>
<SoftCard style={{left: 104, top: 296, width: 1030, height: 570}}>
          <svg width={1030} height={570} viewBox="0 0 1030 570">
            {/* 左：模式计数 + 质数节点 */}
            <text x={34} y={44} fontFamily={FONT_ZH} fontSize={22} fontWeight={700} fill={C.ink2}>质数化模式数 N_π(t)</text>
            <text x={286} y={70} textAnchor="end" fontFamily={FONT_MATH} fontSize={54} fontWeight={700} fill={Npi >= Nc ? C.violet : C.blue}>{Npi}</text>
            <text x={296} y={66} fontFamily={FONT_MATH} fontSize={24} fill={C.mute}>/ N_c = {Nc}</text>
            {Array.from({length: 12}, (_, i) => (
              <rect key={i} x={34 + i * 25} y={84} width={17} height={13} rx={4} fill={i < Npi ? (i < Nc ? C.blue : C.violet) : 'rgba(19,22,28,0.12)'} />
            ))}
            <line x1={34 + Nc * 25 - 5} y1={76} x2={34 + Nc * 25 - 5} y2={106} stroke={C.orange} strokeWidth={3} strokeDasharray="4 4" />
            <text x={34 + Nc * 25 - 5} y={122} textAnchor="middle" fontFamily={FONT_ZH} fontSize={18} fontWeight={700} fill={C.orange}>阈值 N_c</text>
            <circle cx={265} cy={348} r={170} fill="rgba(36,80,240,0.035)" />
            {nodesPos.map((p, i) => {
              const on = i < Npi;
              const pulse = 0.5 + 0.5 * Math.sin(h / 14 + i);
              return (
                <g key={i} opacity={on ? 1 : 0.26}>
                  {on && i >= Nc ? <circle cx={p.x} cy={p.y} r={26 + 6 * pulse} fill={C.violet} opacity={0.12} /> : null}
                  <circle cx={p.x} cy={p.y} r={21} fill={on ? (i >= Nc ? C.violet : C.blue) : C.paperHi} stroke={on ? C.paperHi : 'rgba(19,22,28,0.28)'} strokeWidth={3} />
                  {on ? <text x={p.x} y={p.y + 6} textAnchor="middle" fontFamily={FONT_MATH} fontSize={17} fontWeight={700} fill={C.white}>{PRIMES[i]}</text> : null}
                </g>
              );
            })}
            {burst > 0 && burst < 1 ? (
              <g>
                <circle cx={265} cy={348} r={170 + burst * 120} fill="none" stroke={C.violet} strokeWidth={5} opacity={1 - burst} />
                <circle cx={265} cy={348} r={170 + burst * 70} fill="none" stroke={C.blue} strokeWidth={3} opacity={(1 - burst) * 0.7} />
              </g>
            ) : null}
            <text x={34} y={540} fontFamily={FONT_ZH} fontSize={20} fill={C.mute}>每个新出现的质数化模式，计数加一；越过阈值触发提升。</text>

            {/* 右：有限乘积 → ζ(s) → ξ(s) */}
            <rect x={548} y={86} width={446} height={376} rx={26} fill={boost > 0.5 ? C.violetSoft : 'rgba(255,252,244,0.7)'} stroke={boost > 0.5 ? C.violet : C.blue} strokeWidth={boost > 0.5 ? 4 : 3} strokeDasharray={boost > 0.5 ? 'none' : '10 8'} />
            <g opacity={1 - boost}>
              <text x={771} y={142} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fontWeight={800} fill={C.blue}>有限质数乘积</text>
              <text x={771} y={226} textAnchor="middle" fontFamily={FONT_MATH} fontSize={44} fontWeight={700} fill={C.ink}>ζ<tspan baselineShift="sub" fontSize="26">P<tspan baselineShift="sub" fontSize="18">t</tspan></tspan>(s)</text>
              <text x={771} y={300} textAnchor="middle" fontFamily={FONT_MATH} fontSize={34} fill={C.ink2}>∏<tspan baselineShift="sub" fontSize="21">p∈P_t</tspan> (1−p<tspan baselineShift="super" fontSize="20">−s</tspan>)<tspan baselineShift="super" fontSize="20">−1</tspan></text>
              <text x={771} y={382} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.mute}>还在有限阶梯上</text>
            </g>
            <g opacity={boost}>
              <text x={771} y={142} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fontWeight={800} fill={C.violet}>解析延拓 · 完成化</text>
              <text x={771} y={242} textAnchor="middle" fontFamily={FONT_MATH} fontSize={86} fontWeight={700} fill={C.violet}>ζ(s)</text>
              <text x={771} y={322} textAnchor="middle" fontFamily={FONT_MATH} fontSize={50} fill={C.ink2}>→ ξ(s)</text>
              <text x={771} y={404} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.violet}>全平面对象 · 提升完成</text>
            </g>
            <text x={771} y={520} textAnchor="middle" fontFamily={FONT_MATH} fontSize={31} fontWeight={600} fill={C.ink}>T_ζ = inf {'{'} t : N_π(t) ≥ N_c {'}'}</text>
          </svg>
        </SoftCard>
<SoftCard style={{left: 1160, top: 296, width: 652, height: 570, padding: '30px 34px'}}>
          <svg width={584} height={330} viewBox="0 0 584 330">
            {/* s 平面小图 */}
            <rect x={150} y={34} width={220} height={246} fill="rgba(36,80,240,0.055)" />
            <line x1={40} y1={222} x2={540} y2={222} stroke="rgba(19,22,28,0.35)" strokeWidth={2} />
            <line x1={150} y1={274} x2={150} y2={26} stroke="rgba(19,22,28,0.35)" strokeWidth={2} />
            <line x1={370} y1={274} x2={370} y2={26} stroke="rgba(19,22,28,0.35)" strokeWidth={2} />
            <line x1={260} y1={278} x2={260} y2={22} stroke={C.orange} strokeWidth={3} strokeDasharray="7 7" />
            <circle cx={370} cy={138} r={9} fill={C.orange} />
            <text x={384} y={132} fontFamily={FONT_MATH} fontSize={24} fill={C.orange}>s = 1 极点</text>
            <text x={252} y={308} textAnchor="middle" fontFamily={FONT_MATH} fontSize={21} fill={C.orange}>Re = 1/2</text>
            <text x={40} y={30} fontFamily={FONT_ZH} fontSize={20} fill={C.mute}>s 平面</text>
            <path d="M 194 250 C 120 230, 100 90, 200 70 C 260 58, 330 76, 392 96" fill="none" stroke={C.violet} strokeWidth={5} strokeDasharray="10 8" strokeDashoffset={(-h * 0.7) % 36} />
            <path d="M 392 96 l -18 -10 m 18 10 l -2 -20" stroke={C.violet} strokeWidth={5} fill="none" strokeLinecap="round" />
            <text x={118} y={112} fontFamily={FONT_ZH} fontSize={21} fontWeight={700} fill={C.violet}>解析延拓</text>
            <text x={418} y={70} fontFamily={FONT_ZH} fontSize={20} fill={C.violet}>绕开极点</text>
          </svg>
          <div style={{marginTop: 8, fontFamily: FONT_ZH, fontSize: 24, lineHeight: 1.6, color: C.ink2}}>
            有限乘积抵达阈值后，经<strong style={{color: C.violet}}>解析延拓</strong>提升为标准 ζ(s) 与完成化 ξ(s)。
          </div>
          <div style={{marginTop: 16, padding: '12px 16px', borderRadius: 12, background: C.orangeSoft, fontFamily: FONT_ZH, fontSize: 21, lineHeight: 1.55, color: C.ink2}}>
            N_c 与提升机制未闭合，这是条件性构造；解析延拓与完成化是独立步骤。
          </div>
          <div style={{position: 'absolute', right: 26, top: 22}}>
            <Tag f={h} start={300} color={C.violet} size={20} rotate={-1.3}>逐案试验 §8.2 · 条件</Tag>
          </div>
        </SoftCard>
      </div>
      <Footnote>质数化模式数 N_π(t)≥N_c 触发 Zeta 提升；首达时间 T_ζ=inf&#123;t:N_π(t)≥N_c&#125;（逐案试验 §8.2）· 解析延拓至标准 ζ(s) 与完成化 ξ(s) 是后续独立步骤 · N_c 与提升机制未闭合</Footnote>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 4/6 · 质数计数里，藏着零点振荡
// ===========================================================================
const Z4 = ({f}) => {
  const h = f - 3600;
  const reveal = easeOutCubic(progress(h, 60, 860));
  const pxv = x => lerp(82, 950, (x - 1) / 99);
  const pyv = v => lerp(470, 266, v / 108);
  const stairD = (() => {
    let d = `M ${pxv(1)} ${pyv(0)}`;
    let prevX = 1;
    let prevPsi = 0;
    PRIME_POWERS.forEach(o => {
      d += ` L ${pxv(o.x)} ${pyv(prevPsi)} L ${pxv(o.x)} ${pyv(o.psi)}`;
      prevX = o.x;
      prevPsi = o.psi;
    });
    d += ` L ${pxv(100)} ${pyv(prevPsi)}`;
    return d;
  })();
  const residualD = (() => {
    const pts = [];
    for (let k = 0; k <= 80; k++) {
      const x = 1.2 + (k / 80) * 98.8;
      let r = 0;
      GAMMAS.slice(0, 5).forEach((g, i) => {
        r += Math.sin(g * Math.log(x) * 0.36 + i * 0.9) / (i + 1.2);
      });
      r *= 9 * Math.exp(-x / 170);
      pts.push(`${k === 0 ? 'M' : 'L'} ${pxv(x).toFixed(1)} ${(518 + r).toFixed(1)}`);
    }
    return pts.join(' ');
  })();
  const zeroY = [94, 116, 136, 154, 170, 184];
  const idY = i => 82 + i * 19;
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="15 · Zeta 提升与黎曼 · 04 / 06" title="质数计数里，藏着**零点振荡**。" color={C.blue} badge="经典结果 + 构造对照" />
      <div style={{position: 'absolute', inset: 0}}>
<SoftCard style={{left: 104, top: 296, width: 1010, height: 570}}>
          <svg width={1010} height={570} viewBox="0 0 1010 570">
            {/* 上：临界带零点 */}
            <text x={34} y={40} fontFamily={FONT_ZH} fontSize={21} fontWeight={700} fill={C.ink2}>临界带里的非平凡零点 ρ = β + iγ</text>
            <rect x={110} y={64} width={820} height={146} rx={16} fill={C.blueSoft} />
            <rect x={475} y={64} width={90} height={146} fill={C.orangeSoft} />
            <line x1={520} y1={64} x2={520} y2={210} stroke={C.orange} strokeWidth={2.5} strokeDasharray="6 6" />
            <text x={520} y={56} textAnchor="middle" fontFamily={FONT_MATH} fontSize={20} fill={C.orange}>Re = 1/2</text>
            {GAMMAS.map((g, i) => {
              const y = zeroY[i];
              const pulse = 0.5 + 0.5 * Math.sin(h / 14 + i * 1.4);
              return (
                <g key={g}>
                  <circle cx={520} cy={y} r={7 + 3 * pulse} fill={C.orange} opacity={0.2} />
                  <circle cx={520} cy={y} r={5} fill={C.orange} />
                  <path d={`M ${530} ${y} C 610 ${y}, 720 ${y + 18 * Math.sin(i + h / 26)}, 890 ${idY(i)}`} fill="none" stroke={C.blue} strokeWidth={1.8} opacity={0.18 + 0.2 * reveal} strokeDasharray="4 10" strokeDashoffset={(-h * 0.5) % 28} />
                </g>
              );
            })}
            <text x={870} y={86} textAnchor="end" fontFamily={FONT_ZH} fontSize={18} fill={C.mute}>γ₁…γ₆ 示意 · 非按比例</text>
            {/* 下：ψ(x) 与 x */}
            <defs>
              <clipPath id="z4-reveal">
                <rect x={70} y={246} width={920 * reveal} height={310} />
              </clipPath>
            </defs>
            <line x1={82} y1={470} x2={956} y2={470} stroke="rgba(19,22,28,0.35)" strokeWidth={2} />
            <line x1={82} y1={470} x2={82} y2={258} stroke="rgba(19,22,28,0.35)" strokeWidth={2} />
            <text x={956} y={498} textAnchor="end" fontFamily={FONT_MATH} fontSize={21} fill={C.mute}>x</text>
            <text x={82} y={254} textAnchor="middle" fontFamily={FONT_MATH} fontSize={21} fill={C.mute}>ψ(x)</text>
            <g clipPath="url(#z4-reveal)">
              <line x1={pxv(1)} y1={pyv(1)} x2={pxv(100)} y2={pyv(100)} stroke={C.teal} strokeWidth={4} strokeDasharray="9 8" opacity={0.75} />
              <path d={stairD} fill="none" stroke={C.ink} strokeWidth={4.5} strokeLinejoin="round" />
              <path d={residualD} fill="none" stroke={C.orange} strokeWidth={3} opacity={0.85} />
            </g>
            <line x1={82} y1={518} x2={950} y2={518} stroke="rgba(19,22,28,0.10)" strokeWidth={1.5} />
            <text x={82} y={550} fontFamily={FONT_ZH} fontSize={19} fill={C.mute}>实线 ψ(x)=Σ_{'{n≤x}'} Λ(n) · 虚线 x · 底部橙线：零点振荡残差（示意）</text>
            <text x={pxv(20)} y={494} textAnchor="middle" fontFamily={FONT_MATH} fontSize={19} fill={C.mute}>20</text>
            <text x={pxv(50)} y={494} textAnchor="middle" fontFamily={FONT_MATH} fontSize={19} fill={C.mute}>50</text>
            <text x={pxv(100)} y={494} textAnchor="middle" fontFamily={FONT_MATH} fontSize={19} fill={C.mute}>100</text>
          </svg>
        </SoftCard>
<SoftCard style={{left: 1140, top: 296, width: 672, height: 570, padding: '34px 36px'}}>
          <div style={{fontFamily: FONT_MATH, fontSize: 30, color: C.ink, lineHeight: 1.55}}>
            ψ(x) = x − Σ<sub style={{fontSize: '0.55em'}}>ρ</sub> x<sup style={{fontSize: '0.55em'}}>ρ</sup>/ρ<br />
            &nbsp;&nbsp;&nbsp;− ln 2π − ½ ln(1 − x<sup style={{fontSize: '0.55em'}}>−2</sup>)
          </div>
          <div style={{marginTop: 14, padding: '10px 16px', borderRadius: 12, background: C.blueSoft, display: 'inline-block', fontFamily: FONT_MATH, fontSize: 27, color: C.blue}}>
            ψ(x) = Σ<sub style={{fontSize: '0.55em'}}>n≤x</sub> Λ(n)
          </div>
          <div style={{marginTop: 26, display: 'flex', flexDirection: 'column', gap: 12}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <span style={{width: 110, padding: '6px 0', textAlign: 'center', borderRadius: 10, background: C.orangeSoft, fontFamily: FONT_MATH, fontSize: 24, color: C.orange}}>Im ρ = γ</span>
              <span style={{fontFamily: FONT_ZH, fontSize: 24, color: C.ink2}}>零点虚部 → 振荡<strong>频率</strong></span>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <span style={{width: 110, padding: '6px 0', textAlign: 'center', borderRadius: 10, background: C.blueSoft, fontFamily: FONT_MATH, fontSize: 24, color: C.blue}}>Re ρ = β</span>
              <span style={{fontFamily: FONT_ZH, fontSize: 24, color: C.ink2}}>零点实部 → 包络<strong>衰减率</strong></span>
            </div>
          </div>
          <div style={{marginTop: 24, fontFamily: FONT_ZH, fontSize: 22, lineHeight: 1.6, color: C.ink2}}>
            显式公式是标准数学；把零点项读成<strong style={{color: C.violet}}>全局同步振荡</strong>，是构造对照。
          </div>
          <div style={{marginTop: 10, fontFamily: FONT_ZH, fontSize: 21, color: C.mute, lineHeight: 1.55}}>
            节点弦尚未从记账推出零点集（§7.4、§8 第 29 条）。
          </div>
          <div style={{position: 'absolute', right: 30, bottom: 24}}>
            <Tag f={h} start={280} color={C.blue} size={20} rotate={-1.2}>经典结果 + 构造对照</Tag>
          </div>
        </SoftCard>
      </div>
      <Footnote>ψ(x)=Σ_&#123;n≤x&#125; Λ(n)；显式公式 ψ(x)=x−Σ_ρ x^ρ/ρ−ln2π−½ln(1−x^&#123;−2&#125;) 为标准数学（经典结果）· 将零点项读成全局同步振荡是构造对照；节点弦尚未从记账推出零点集（§7.4、§8 第 29 条）</Footnote>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 5/6 · 零点全部共线，振荡等速不散
// ===========================================================================
const Z5 = ({f}) => {
  const h = f - 4800;
  const stripX0 = 240;
  const stripX1 = 620;
  const lineX = 430;
  const zerosY = [130, 192, 254, 316, 378, 440];
  const ghost = 0.64 + 0.24 * Math.sin(h / 34);
  const wavePts = (baseY, amp, envFn, phase, freq) => {
    const pts = [];
    for (let k = 0; k <= 100; k++) {
      const t = k / 100;
      const x = 70 + t * 660;
      const y = baseY + amp * envFn(t) * Math.sin(freq * t + phase);
      pts.push(`${k === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="15 · Zeta 提升与黎曼 · 05 / 06" title="零点全部共线，振荡**等速不散**。" color={C.blue} badge="RH 外部假设" />
      <div style={{position: 'absolute', inset: 0}}>
<SoftCard style={{left: 104, top: 296, width: 860, height: 570}}>
          <svg width={860} height={570} viewBox="0 0 860 570">
            <text x={36} y={42} fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.ink2}>临界带 0 &lt; Re s &lt; 1 · 非平凡零点</text>
            {/* 临界带下移，Re s = 1/2 标注独享一行，不再和标题打架 */}
            <text x={lineX} y={86} textAnchor="middle" fontFamily={FONT_MATH} fontSize={23} fill={C.orange}>Re s = 1/2</text>
            <rect x={stripX0} y={100} width={stripX1 - stripX0} height={400} rx={18} fill={C.blueSoft} />
            <rect x={stripX0} y={100} width={(stripX1 - stripX0) / 2} height={400} fill="rgba(36,80,240,0.055)" />
            <rect x={lineX - 44} y={100} width={88} height={400} fill={C.orangeSoft} />
            <line x1={lineX} y1={100} x2={lineX} y2={500} stroke={C.orange} strokeWidth={3} strokeDasharray="8 8" />
            <text x={stripX0} y={528} fontFamily={FONT_MATH} fontSize={23} fill={C.mute}>0</text>
            <text x={stripX1} y={528} textAnchor="end" fontFamily={FONT_MATH} fontSize={23} fill={C.mute}>1</text>
            <text x={lineX} y={528} textAnchor="middle" fontFamily={FONT_MATH} fontSize={23} fill={C.mute}>1/2</text>
            {zerosY.map((y, i) => {
              const pulse = 0.5 + 0.5 * Math.sin(h / 14 + i * 1.2);
              return (
                <g key={y}>
                  <circle cx={lineX} cy={y} r={17 + 4 * pulse} fill={C.orange} opacity={0.14} />
                  <circle cx={lineX} cy={y} r={9} fill={C.orange} stroke={C.paperHi} strokeWidth={2.5} />
                  <text x={lineX + 28} y={y + 7} fontFamily={FONT_MATH} fontSize={21} fill={C.ink2}>γ{String(i + 1).split('').map((d, k) => (k === 0 ? <tspan key={k} baselineShift="sub" fontSize="15">{d}</tspan> : d))}</text>
                </g>
              );
            })}
            {/* 离线幽灵零点：标签移到临界带两侧留白，避免压住 γ 标签与中心线 */}
            <g opacity={ghost}>
              <circle cx={296} cy={190} r={8} fill="none" stroke={C.orange} strokeWidth={3} strokeDasharray="4 3" />
              <path d={`M 296 168 l 0 -18 m -7 9 l 7 -11 l 7 11`} stroke={C.orange} strokeWidth={2.5} fill="none" strokeLinecap="round" />
              <text x={276} y={195} textAnchor="end" fontFamily={FONT_ZH} fontSize={18} fontWeight={700} fill={C.orange}>β&gt;1/2：发散</text>
              <circle cx={566} cy={330} r={8} fill="none" stroke={C.blue} strokeWidth={3} strokeDasharray="4 3" />
              <path d={`M 566 352 l 0 18 m -7 -9 l 7 11 l 7 -11`} stroke={C.blue} strokeWidth={2.5} fill="none" strokeLinecap="round" />
              <text x={586} y={336} textAnchor="start" fontFamily={FONT_ZH} fontSize={18} fontWeight={700} fill={C.blue}>β&lt;1/2：塌缩</text>
            </g>
                      </svg>
        </SoftCard>
<SoftCard style={{left: 1004, top: 296, width: 808, height: 570}}>
          <svg width={808} height={570} viewBox="0 0 808 570">
            <text x={40} y={42} fontFamily={FONT_ZH} fontSize={22} fontWeight={700} fill={C.teal}>共线：β = 1/2 · 包络稳定不散</text>
            <line x1={56} y1={134} x2={752} y2={134} stroke="rgba(19,22,28,0.12)" strokeWidth={2} />
            {[0, 1, 2, 3].map(k => (
              <path key={k} d={wavePts(134, 38, t => Math.exp(-t * 0.25), k * 1.3 + h / 32, 15 + k * 5.3)} fill="none" stroke={[C.teal, C.blue, C.violet, C.orange][k]} strokeWidth={2.2} opacity={0.55} />
            ))}
            <path d={wavePts(134, 27, t => Math.exp(-t * 0.25), h / 26, 11)} fill="none" stroke={C.ink} strokeWidth={4} opacity={0.82} />
            <text x={40} y={226} fontFamily={FONT_ZH} fontSize={20} fill={C.mute}>所有模共享同一衰减率：同步振荡稳稳保住。</text>

            <text x={40} y={282} fontFamily={FONT_ZH} fontSize={22} fontWeight={700} fill={C.orange}>β 不等：有的发散，有的塌缩</text>
            <line x1={56} y1={368} x2={752} y2={368} stroke="rgba(19,22,28,0.12)" strokeWidth={2} />
            <path d={wavePts(368, 28, t => Math.exp(t * 0.85), h / 30, 14)} fill="none" stroke={C.orange} strokeWidth={3} opacity={0.8} />
            <path d={wavePts(368, 28, t => Math.exp(-t * 1.6), h / 30 + 1, 17)} fill="none" stroke={C.blue} strokeWidth={3} opacity={0.8} />
            <path d={wavePts(368, 22, t => Math.exp(-t * 0.3), h / 30 + 2, 10)} fill="none" stroke={C.violet} strokeWidth={2.5} opacity={0.65} />
            <text x={40} y={464} fontFamily={FONT_ZH} fontSize={20} fill={C.mute}>不同步：包络一散，记忆就留不住。</text>
            <text x={40} y={514} fontFamily={FONT_MATH} fontSize={27} fill={C.ink}>ρ = 1/2 + iγ&nbsp;&nbsp;⇔&nbsp;&nbsp;ψ(x)−x = O(x<tspan baselineShift="super" fontSize="17">1/2</tspan> log<tspan baselineShift="super" fontSize="16">2</tspan>x)</text>
          </svg>
        </SoftCard>
      </div>
      <div style={{position: 'absolute', left: 104, top: 892, width: 1712, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20}}>
        <Tag f={h} start={260} color={C.blue} size={22} rotate={-1.2}>RH · 外部假设</Tag>
        <Tag f={h} start={320} color={C.teal} size={22} rotate={1}>稳定性读法</Tag>
        <span style={{fontFamily: FONT_ZH, fontSize: 24, color: C.ink2, opacity: easeOutCubic(progress(h, 360, 430))}}>不证明 RH／GRH · 不是 Tc 判据</span>
      </div>
      <Footnote>RH 断言所有非平凡零点 β=1/2，等价于 von Koch 界 ψ(x)−x=O(x^&#123;1/2&#125; log²x) · 节点弦把它读作稳定性判据：零点共线 ↔ 全局同步振荡不散；不证明 RH／GRH，不作 Tc 判据</Footnote>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 6/6 · 阶梯钉得住，阻尼率钉不住
// ===========================================================================
const Z6 = ({f}) => {
  const h = f - 6000;
  const stamp = easeOutBack(progress(h, 300, 400));
  const g2 = [0.22, 0.46, 0.66, 0.86, 0.98];
  const baseY = 372;
  const physH = i => 28 + 170 * g2[i];
  const zetaH = 118;
  return (
    <AbsoluteFill>
      <SCHead f={f} kicker="15 · Zeta 提升与黎曼 · 06 / 06" title="阶梯钉得住，**阻尼率**钉不住。" color={C.blue} badge="临-8 强 no-go" />
      <div style={{position: 'absolute', inset: 0}}>
<SoftCard style={{left: 104, top: 296, width: 760, height: 570}}>
          <svg width={760} height={570} viewBox="0 0 760 570">
            <text x={36} y={44} fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.ink2}>横向 · 频率阶梯被钉牢</text>
            {[0, 1, 2, 3, 4].map(i => {
              const y = 140 + i * 64;
              const col = [C.orange, C.violet, C.blue, C.teal, C.ink2][i];
              return (
                <g key={i}>
                  <line x1={130} y1={y} x2={620} y2={y} stroke={col} strokeWidth={4.5} opacity={0.7} />
                  <circle cx={130} cy={y} r={9} fill={C.paperHi} stroke={col} strokeWidth={4} />
                  <circle cx={620} cy={y} r={9} fill={C.paperHi} stroke={col} strokeWidth={4} />
                  <text x={56} y={y + 8} fontFamily={FONT_MATH} fontSize={25} fill={col}>n={i + 1}</text>
                  <text x={680} y={y + 8} fontFamily={FONT_MATH} fontSize={25} fill={col}>2 ln {i + 1}</text>
                </g>
              );
            })}
            <rect x={80} y={466} width={600} height={66} rx={18} fill={C.tealSoft} stroke={`${C.teal}66`} strokeWidth={2} />
            <text x={380} y={492} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fontWeight={800} fill={C.teal}>✓ 全对冻结 ⇒ 横向阶梯 2 ln n 钉得住</text>
            <text x={380} y={520} textAnchor="middle" fontFamily={FONT_ZH} fontSize={20} fill={C.ink2}>但 β_n 是 ζ 的性质，不是模型参数</text>
          </svg>
        </SoftCard>
<SoftCard style={{left: 884, top: 296, width: 928, height: 570}}>
          <svg width={928} height={570} viewBox="0 0 928 570">
            <text x={34} y={42} fontFamily={FONT_ZH} fontSize={23} fontWeight={700} fill={C.ink2}>纵向 · 逐模阻尼率对不上</text>
            {/* 柱状对比 */}
            <line x1={50} y1={baseY} x2={516} y2={baseY} stroke="rgba(19,22,28,0.35)" strokeWidth={2} />
            {g2.map((_, i) => {
              const gx = 66 + i * 88;
              const bh = physH(i);
              const pulse = 0.5 + 0.5 * Math.sin(h / 16 + i);
              return (
                <g key={i}>
                  <rect x={gx} y={baseY - bh} width={32} height={bh} rx={7} fill={C.blue} opacity={0.78 + 0.1 * pulse} />
                  <rect x={gx + 36} y={baseY - zetaH} width={22} height={zetaH} rx={6} fill={C.orange} opacity={0.82} />
                  <text x={gx + 29} y={baseY + 28} textAnchor="middle" fontFamily={FONT_MATH} fontSize={21} fill={C.ink2}>n={i + 1}</text>
                </g>
              );
            })}
            <rect x={54} y={baseY + 46} width={20} height={16} rx={4} fill={C.blue} />
            <text x={82} y={baseY + 60} fontFamily={FONT_MATH} fontSize={19} fill={C.ink2}>物理率 α + γ_n² σ_v² τ_g（依 n 变）</text>
            <rect x={54} y={baseY + 74} width={20} height={16} rx={4} fill={C.orange} />
            <text x={82} y={baseY + 88} fontFamily={FONT_MATH} fontSize={19} fill={C.ink2}>ζ 侧率 1/2（模无关）</text>

            {/* 右侧 no-go */}
            <g transform="translate(574, 96)">
              <rect x={0} y={0} width={324} height={276} rx={22} fill={C.orangeSoft} stroke={C.orange} strokeWidth={2.5} strokeDasharray="8 7" />
              <text x={162} y={40} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fontWeight={800} fill={C.orange}>两模对齐要求</text>
              <text x={162} y={86} textAnchor="middle" fontFamily={FONT_MATH} fontSize={25} fill={C.ink}>(γ_n² − γ_m²) σ_v² τ_g = 0</text>
              <text x={162} y={124} textAnchor="middle" fontFamily={FONT_MATH} fontSize={23} fill={C.ink2}>但 σ_v² τ_g &gt; 0</text>
              <g transform={`translate(162 190) scale(${(0.7 + 0.3 * stamp).toFixed(3)})`} opacity={Math.min(1, stamp * 1.6)}>
                <circle r={48} fill="none" stroke={C.orange} strokeWidth={5} />
                <line x1={-34} y1={-34} x2={34} y2={34} stroke={C.orange} strokeWidth={5} strokeLinecap="round" />
                <text x={0} y={9} textAnchor="middle" fontFamily={FONT_MONO} fontSize={25} fontWeight={700} fill={C.orange}>no-go</text>
              </g>
              <text x={162} y={262} textAnchor="middle" fontFamily={FONT_ZH} fontSize={19} fontWeight={700} fill={C.orange}>临-8 强 no-go</text>
            </g>
          </svg>
        </SoftCard>
<div style={{position: 'absolute', left: 104, top: 892, width: 1712, background: 'rgba(255,252,244,0.78)', border: '2px solid rgba(19,22,28,0.14)', borderRadius: 18, padding: '16px 26px', boxSizing: 'border-box'}}>
          <div style={{fontFamily: FONT_ZH, fontSize: 22, color: C.ink2, lineHeight: 1.55}}>
            <strong style={{color: C.blue}}>正结果：</strong>低阶截断读出 K_phys = −Σ<sub>n≤N*</sub> e<sup>iγ_n t</sup>/ρ_n W_n + R<sub>N*</sub>，误差有界；ζ 形式只是规范截面读出（W_n≡1），不是物理矩阵元。
          </div>
        </div>
      </div>
      <Footnote>全对冻结钉横向阶梯 2ln n，但 β_n 是 ζ 的性质、不是模型参数 ⇒ 缺阻尼率统一（临-22）· 物理 K 与 ζ 显式公式当前链内不可焊接（临-8 强 no-go）：逐模率依 n 变 vs ζ 侧率 1/2 模无关 · 低阶截断读出有界，ζ 形式只是规范截面读出</Footnote>
    </AbsoluteFill>
  );
};

export const ZetaScene = ({frame}) => {
  const f = Math.max(0, Math.min(TOTAL - 1, frame));
  return (
    <AbsoluteFill>
      <Stage f={f} a={0} b={1200}><Z1 f={f} /></Stage>
      <Stage f={f} a={1200} b={2400}><Z2 f={f} /></Stage>
      <Stage f={f} a={2400} b={3600}><Z3 f={f} /></Stage>
      <Stage f={f} a={3600} b={4800}><Z4 f={f} /></Stage>
      <Stage f={f} a={4800} b={6000}><Z5 f={f} /></Stage>
      <Stage f={f} a={6000} b={7200}><Z6 f={f} /></Stage>
    </AbsoluteFill>
  );
};