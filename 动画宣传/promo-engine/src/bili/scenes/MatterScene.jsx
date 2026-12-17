import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_MONO} from '../theme';
import {progress, easeOutCubic, easeOutBack, enter, beat} from '../anim';
import {Footnote, Kicker, Panel} from '../components';

// 10 · 之后②：前重子与重子（492–540 s）：前 39 s 保留旧节奏；后 9 s 收束质量、引力与 G
const MatterSceneOld = ({frame}) => {
  const f = frame;

  const phaseA = beat(f, 0, 690, 18, 24);
  const phaseB = beat(f, 680, 1220, 24, 24);
  const phaseC = beat(f, 1210, 1910, 24, 24);
  const phaseD = beat(f, 1900, 2340, 24, 18);

  const pairs = [
    {x: 330, y: 520, name: '前质子', sign: '+', col: C.orange},
    {x: 960, y: 400, name: '前中子', sign: '0', col: C.blue},
    {x: 1580, y: 610, name: '反前重子', sign: '−', col: C.violet},
  ];

  return (
    <AbsoluteFill style={{fontFamily: FONT_ZH, color: C.ink}}>
      {/* A：真空涨落 → 前重子 */}
      <div style={{opacity: phaseA}}>
        <div style={{position: 'absolute', left: 104, top: 138, width: 1712}}>
          <Kicker color={C.blue} style={{marginBottom: 12}}>之后 02 · 前重子与重子</Kicker>
          <div style={{fontSize: 64, fontWeight: 700, lineHeight: 1.1, ...enter(f, 6, 24, 24)}}>
            真空结构先激发，规范群再完成。
          </div>
          <div style={{fontSize: 31, color: C.ink2, marginTop: 14, ...enter(f, 24, 24, 16)}}>
            第 ⑪ 阶：原初子真空结构激发出的反物质＋物质；前质子、前中子、反前重子仍不是质子／中子。
          </div>
        </div>

        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
          {/* 真空网格 */}
          {Array.from({length: 11}).map((_, i) =>
            Array.from({length: 5}).map((__, j) => {
              const x = 180 + i * 154;
              const y = 390 + j * 135 + (i % 2) * 42;
              const pulse = 0.2 + 0.28 * (0.5 + 0.5 * Math.sin(f / 28 + i * 0.6 + j));
              return <circle key={`${i}-${j}`} cx={x} cy={y} r={4.5} fill={C.blue} opacity={pulse * 0.5} />;
            })
          )}
          {/* 涨落波纹 */}
          {[0, 1, 2].map(k => {
            const cyc = (((f + k * 85) % 255) + 255) % 255;
            return (
              <ellipse
                key={k}
                cx={960}
                cy={610}
                rx={120 + cyc * 4.6}
                ry={70 + cyc * 2.3}
                fill="none"
                stroke={C.blue}
                strokeWidth={3}
                opacity={Math.max(0, 1 - cyc / 255) * 0.26}
              />
            );
          })}
          {/* 三个前重子 */}
          {pairs.map((p, i) => {
            const q = easeOutBack(progress(f, 190 + i * 95, 300 + i * 95));
            const bob = Math.sin(f / 34 + i * 1.2) * 8;
            return (
              <g key={p.name} transform={`translate(${p.x} ${p.y + bob}) scale(${Math.max(0.001, q)})`}>
                <circle r={86} fill={C.paperHi} stroke={p.col} strokeWidth={6} />
                <circle r={86} fill="none" stroke={p.col} strokeWidth={2} strokeDasharray="4 12" opacity={0.38} transform={`rotate(${f * 0.25 + i * 30})`} />
                <text x={0} y={18} textAnchor="middle" fontFamily={FONT_MATH} fontSize={58} fontWeight={700} fill={p.col}>
                  {p.sign}
                </text>
                <text x={0} y={142} textAnchor="middle" fontFamily={FONT_ZH} fontSize={35} fontWeight={700} fill={C.ink}>
                  {p.name}
                </text>
              </g>
            );
          })}
          <text x={960} y={925} textAnchor="middle" fontFamily={FONT_ZH} fontSize={30} fill={C.ink2}>
            第 ⑪ 阶 · 原初子真空结构的激发 · 继承 A₄ 内部组织
          </text>
        </svg>

        <Panel style={{left: 104, top: 300, width: 340, height: 150, padding: '18px 24px', borderTop: `7px solid ${C.violet}`}}>
          <div style={{fontSize: 26, fontWeight: 700}}>反物质 ＋ 物质</div>
          <div style={{fontSize: 22, color: C.ink2, marginTop: 6}}>成对激发，不等于已观测粒子</div>
        </Panel>
        <Footnote>
          第 ⑪ 阶前重子 · 真空结构未定义／激发谱与物种分配未闭合 · 禁止把前重子直接叫作质子／中子
        </Footnote>
      </div>

      {/* B：质量与引力的位置 */}
      <div style={{opacity: phaseB}}>
        <div style={{position: 'absolute', left: 104, top: 138, width: 1712}}>
          <Kicker color={C.gold} style={{marginBottom: 12}}>⑫ 惯性质量 · ⑬ 引力质量</Kicker>
          <div style={{fontSize: 64, fontWeight: 700, lineHeight: 1.1}}>质量不是“另一个公设”，是频率与响应的两读。</div>
          <div style={{fontSize: 31, color: C.ink2, marginTop: 14}}>
            第 ⑫ 阶把再生产频率读成惯性质量；第 ⑬ 阶给静态亏角连续平均与 G 的涨落锁定。
          </div>
        </div>
        <Panel style={{left: 104, top: 350, width: 840, height: 430, padding: '32px 38px', borderTop: `9px solid ${C.orange}`}}>
          <div style={{fontFamily: FONT_ZH, fontSize: 24, color: C.orange, fontWeight: 700}}>12 · 惯性质量</div>
          <div style={{fontFamily: FONT_MATH, fontSize: 51, marginTop: 26, color: C.ink}}>
            E = hF
          </div>
          <div style={{fontSize: 28, color: C.ink2, lineHeight: 1.6, marginTop: 24}}>
            再生产频率定在化后读成惯性质量；频率是身份与节律，不是外加的质量标签。
          </div>
        </Panel>
        <Panel style={{left: 976, top: 350, width: 840, height: 430, padding: '32px 38px', borderTop: `9px solid ${C.blue}`}}>
          <div style={{fontFamily: FONT_ZH, fontSize: 24, color: C.blue, fontWeight: 700}}>13 · 响应引力质量</div>
          <div style={{fontFamily: FONT_MATH, fontSize: 45, marginTop: 26, color: C.ink}}>
            G：原初耦合涨落锁定
          </div>
          <div style={{fontSize: 28, color: C.ink2, lineHeight: 1.6, marginTop: 24}}>
            静态亏角连续平均给出 Regge 曲率与 GR 候选；响应质量与惯性质量等效，但 G 的第一性来源仍待推。
          </div>
        </Panel>
        <Footnote>
          质量本质是惯性 · G_N 与 κ 的第一性来源未给 · 构造后验数字校验，待独立复现（凡出现 G_N 数值必须带限定语）
        </Footnote>
      </div>

      {/* C：U(1) × SU(2) × SU(3) 完成重子 */}
      <div style={{opacity: phaseC}}>
        <div style={{position: 'absolute', left: 104, top: 138, width: 1712}}>
          <Kicker color={C.teal} style={{marginBottom: 12}}>14–17 · 规范群完成</Kicker>
          <div style={{fontSize: 64, fontWeight: 700, lineHeight: 1.1}}>三次暴涨，三次群论重组。</div>
          <div style={{fontSize: 31, color: C.ink2, marginTop: 14}}>
            前重子继续差异化：U(1) → SU(2) → SU(3) 在重子层完成；质子与中子在这里成为有限本体。
          </div>
        </div>
        <div style={{position: 'absolute', left: 104, top: 340, width: 1712, display: 'flex', gap: 22}}>
          {[
            {g: 'U(1)', sub: '电磁 · 电荷', body: '关系性自组织、电荷与耦合涨落的第一次重组', col: C.orange, start: 1300},
            {g: 'SU(2)', sub: '弱 · 层级', body: '耦合常数—固有时流速不对易继续分化', col: C.blue, start: 1420},
            {g: 'SU(3)', sub: '强 · 禁闭', body: '规范结构在重子层完成，边界稳定下来', col: C.teal, start: 1540},
          ].map((x, i) => {
            const p = easeOutBack(progress(f, x.start, x.start + 110));
            return (
              <Panel
                key={x.g}
                style={{
                  position: 'relative',
                  width: 546,
                  height: 390,
                  padding: '30px 34px',
                  borderTop: `9px solid ${x.col}`,
                  transform: `scale(${Math.max(0.001, p)})`,
                  opacity: Math.min(1, p * 1.4),
                }}
              >
                <div style={{fontFamily: FONT_MATH, fontSize: 66, fontWeight: 700, color: x.col, lineHeight: 1.05}}>{x.g}</div>
                <div style={{fontSize: 30, fontWeight: 700, marginTop: 12}}>{x.sub}</div>
                <div style={{fontSize: 26, color: C.ink2, lineHeight: 1.55, marginTop: 18}}>{x.body}</div>
              </Panel>
            );
          })}
        </div>
        <div style={{position: 'absolute', left: 104, top: 775, width: 1712, ...enter(f, 1690, 26, 20)}}>
          <Panel style={{position: 'relative', width: 1712, padding: '24px 34px', borderColor: C.teal}}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <div style={{fontSize: 36, fontWeight: 700}}>质子 p · 中子 n <span style={{fontSize: 26, color: C.mute, fontWeight: 400}}>（第 17 阶 · 有限本体）</span></div>
              <div style={{fontFamily: FONT_MATH, fontSize: 38, color: C.teal}}>U(1) × SU(2) × SU(3)</div>
            </div>
          </Panel>
        </div>
        <Footnote>
          规范群重组为构造／待推 · SU(5) 读法与质数化未闭合 · 不宣称已经推出质子质量半径
        </Footnote>
      </div>

      {/* D：缺口与限定 */}
      <div style={{opacity: phaseD}}>
        <div style={{position: 'absolute', left: 104, top: 138, width: 1712}}>
          <Kicker color={C.orange} style={{marginBottom: 12}}>这一段的边界</Kicker>
          <div style={{fontSize: 62, fontWeight: 700, lineHeight: 1.1}}>规范群完成，不等于所有数都算完。</div>
        </div>
        {[
          {t: '前重子激发谱未给', b: '真空结构未定义；物种分配与正反不对称仍待推。', c: C.blue},
          {t: 'SU(5) 读法待闭合', b: '前质子／前中子与 SU(5) 的对应是构造假设；质数化未闭合。', c: C.orange},
          {t: '质子质量半径未推出', b: '质量半径是检验目标，不是已经得到的数值预言；不宣称已推出 A₄ 相变。', c: C.violet},
        ].map((x, i) => (
          <Panel key={x.t} style={{left: 104 + i * 578, top: 300, width: 546, height: 320, padding: '28px 32px', borderTop: `9px solid ${x.c}`, ...enter(f, 1950 + i * 70, 24, 22)}}>
            <div style={{fontSize: 35, fontWeight: 700, lineHeight: 1.25}}>{x.t}</div>
            <div style={{fontSize: 27, color: C.ink2, lineHeight: 1.55, marginTop: 22}}>{x.b}</div>
          </Panel>
        ))}
        <div style={{position: 'absolute', left: 104, top: 700, width: 1712, textAlign: 'center', fontSize: 40, fontWeight: 700, color: C.ink2, ...enter(f, 2170, 26, 20)}}>
          下一步：把涨落谱、阈值与核数值化，再让路线接受计算检验。
        </div>
        <Footnote>
          缺口与状态全部保留：构造／待推／构造后验数字校验，待独立复现 · 不把“动画里出现”当作“理论已证”
        </Footnote>
      </div>
    </AbsoluteFill>
  );
};

const MatterExt = ({h}) => {
  const p = easeOutCubic(progress(h, 20, 380));
  const t = h / 60;
  const grid = [];
  for (let r = 0; r < 7; r++) {
    const pts = [];
    for (let i = 0; i <= 20; i++) {
      const x = 592 + i * 17.5;
      const dx = (x - 770) / 110;
      const dip = 46 * p * Math.exp(-dx * dx) * Math.cos(r * 0.55 - 0.4);
      pts.push(`${x.toFixed(1)},${(152 + r * 44 + dip).toFixed(1)}`);
    }
    grid.push(pts.join(' '));
  }
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 104, top: 128}}>
        <Kicker color={C.teal}>质量 · 引力 · G</Kicker>
      </div>
      <div style={{position: 'absolute', left: 104, top: 180, fontFamily: FONT_ZH, fontSize: 70, fontWeight: 800, color: C.ink}}>
        同一枚节律，写进质量与引力。
      </div>
      <Panel style={{left: 104, top: 292, width: 1000, height: 592, overflow: 'hidden'}}>
        <svg width={1000} height={592} viewBox="0 0 1000 592">
          {/* 节点与节律 */}
          {[0, 1, 2].map(k => {
            const q = ((h + k * 36) % 108) / 108;
            return <circle key={k} cx={220} cy={286} r={36 + q * 110} fill="none" stroke={C.orange} strokeWidth={2.4} opacity={(1 - q) * 0.45} />;
          })}
          <circle cx={220} cy={286} r={36 + 4 * Math.sin(t * 3)} fill={C.orange} stroke={C.ink} strokeWidth={4} />
          <circle cx={220} cy={286} r={10} fill={C.paperHi} />
          <text x={220} y={200} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fontWeight={700} fill={C.ink}>再生产节律</text>
          <text x={220} y={376} textAnchor="middle" fontFamily={FONT_MATH} fontSize={38} fill={C.orange}>E = h F</text>
          <text x={220} y={420} textAnchor="middle" fontFamily={FONT_ZH} fontSize={23} fill={C.ink2}>惯性质量</text>
          <polyline
            points={Array.from({length: 64}).map((_, i) => `${(54 + i * 5.2).toFixed(1)},${490 - 26 * Math.sin(i * 0.44 - t * 6)}`).join(' ')}
            fill="none"
            stroke={C.orange}
            strokeWidth={3.5}
            opacity={0.7}
          />
          <text x={220} y={552} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.mute}>频率代表身份与惯性</text>
          {/* 中间箭头 */}
          <g opacity={easeOutCubic(progress(h, 130, 230))}>
            <path d="M 416 286 L 502 286" stroke={C.ink2} strokeWidth={4} />
            <path d="M 488 272 L 504 286 L 488 300" fill="none" stroke={C.ink2} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
            <text x={460} y={262} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={C.ink2}>等效？</text>
          </g>
          {/* 弯曲时空网格 */}
          <g opacity={0.38 + 0.62 * p}>
            {grid.map((pts, i) => (
              <polyline key={`g${i}`} points={pts} fill="none" stroke={C.blue} strokeWidth={2.4} opacity={0.55} />
            ))}
            {Array.from({length: 11}).map((_, c) => {
              const x = 592 + c * 35;
              const dx = (x - 770) / 110;
              const dip = 40 * p * Math.exp(-dx * dx);
              return <line key={`v${c}`} x1={x} y1={152} x2={x} y2={416 + dip} stroke={C.blue} strokeWidth={2} opacity={0.36} />;
            })}
          </g>
          <circle cx={770} cy={310 + 34 * p} r={24 + 2 * Math.sin(t * 3)} fill={C.teal} opacity={0.24} />
          <circle cx={770} cy={310 + 34 * p} r={16} fill={C.teal} />
          <text x={770} y={104} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fontWeight={700} fill={C.blue}>引力：静态亏角的平均响应</text>
          <text x={770} y={498} textAnchor="middle" fontFamily={FONT_MATH} fontSize={30} fill={C.ink}>T<tspan baselineShift="sub" fontSize={18}>μν</tspan> ↔ G<tspan baselineShift="sub" fontSize={18}>μν</tspan></text>
          <g opacity={easeOutCubic(progress(h, 250, 360))}>
            <rect x={376} y={452} width={214} height={74} rx={16} fill={C.white} stroke={C.teal} strokeWidth={2.5} />
            <text x={398} y={484} fontFamily={FONT_ZH} fontSize={21} fill={C.ink2}>原初耦合涨落锁定</text>
            <text x={398} y={514} fontFamily={FONT_MATH} fontSize={27} fill={C.teal}>G<tspan baselineShift="sub" fontSize={16}>N</tspan>：构造后验</text>
          </g>
        </svg>
      </Panel>
      <div style={{position: 'absolute', left: 1160, top: 236, width: 656}}>
        <Kicker color={C.teal}>惯性质量与引力质量</Kicker>
        <div style={{marginTop: 18, fontFamily: FONT_ZH, fontWeight: 800, fontSize: 62, lineHeight: 1.26, color: C.ink}}>
          质量与引力，<br />是同一颗节律的两面。
        </div>
        <div style={{width: 76, height: 7, background: C.teal, marginTop: 20, marginBottom: 18, borderRadius: 4}} />
        <div style={{fontFamily: FONT_ZH, fontSize: 27, lineHeight: 1.62, color: C.ink2}}>
          惯性质量读作再生产频率 E=hF；引力读作静态亏角的平均响应；两者在 G 处被锁定。
        </div>
        <div style={{marginTop: 18, padding: '14px 18px', borderRadius: 16, border: '2px solid rgba(19,22,28,0.16)', background: 'rgba(255,253,248,0.75)', fontFamily: FONT_ZH, fontSize: 21, lineHeight: 1.55, color: C.mute}}>
          G_N 数值与来源：构造后验数字校验，待独立复现；不把此图当推导闭合。
        </div>
      </div>
      <Footnote>构造 · 质量—频率、亏角—GR 的贯通仍待推 · G_N 数值带构造后验数字校验，待独立复现</Footnote>
    </AbsoluteFill>
  );
};

export const MatterScene = ({frame}) => {
  const f = frame;
  const oldOp = 1 - easeOutCubic(progress(f, 2328, 2354));
  const extOp = easeOutCubic(progress(f, 2340, 2370));
  return (
    <AbsoluteFill>
      {oldOp > 0 ? (
        <AbsoluteFill style={{opacity: oldOp}}>
          <MatterSceneOld frame={f} />
        </AbsoluteFill>
      ) : null}
      {f >= 2332 ? (
        <AbsoluteFill style={{opacity: extOp}}>
          <MatterExt h={f - 2350} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};