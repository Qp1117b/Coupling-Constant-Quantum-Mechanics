import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_DISPLAY} from '../theme';
import {progress, easeOutCubic, easeInOutCubic, lerp, enter, beatStyle, drift} from '../anim';
import {Footnote, Kicker, M, V} from '../components';

// 02 · 不对易（66–114 s）：先量 L 还是先量 F —— 测量次序的动画
const NonCommuteSceneOld = ({frame, duration}) => {
  const f = frame;

  // 0–6 s：先量 L（ΔL 窄，ΔF 宽）
  // 6–12 s：先量 F（ΔF 窄，ΔL 宽）
  // 12 s 以后：权衡态，缓慢呼吸
  const toF = easeInOutCubic(progress(f, 330, 410));
  const toBalance = easeInOutCubic(progress(f, 660, 740));
  const breathe = 0.5 + 0.5 * Math.sin(f / 36);
  const dL = lerp(lerp(150, 500, toF), 340, toBalance) + (toBalance > 0 ? breathe * 96 : 0);
  const dF = lerp(lerp(340, 92, toF), 212, toBalance) + (toBalance > 0 ? breathe * 58 : 0);

  const cx = 552;
  const cy = 520;
  const rx = dL / 2;
  const ry = dF / 2;
  // 沿分辨边界环绕的三颗光点：让相平面保持呼吸感
  const orbA = f / 68;
  const orbs = [0, 1, 2].map(k => {
    const a = orbA + (k * Math.PI * 2) / 3;
    return {
      x: rx * 0.86 * Math.cos(a),
      y: ry * 0.82 * Math.sin(a),
      c: [C.orange, C.blue, C.teal][k],
    };
  });

  // 坐标轴
  const x0 = 152;
  const y0 = 760;
  const x1 = 1010;
  const y1 = 252;

  // 右侧文案节拍
  const b1 = beatStyle(f, -10, 350, 14, 12, 24);
  const b2 = beatStyle(f, 350, 680, 16, 12, 24);
  const b3Opacity = easeOutCubic(progress(f, 680, 730));
  const formulaOut = easeOutCubic(progress(f, 1540, 1600));

  return (
    <AbsoluteFill style={{fontFamily: FONT_ZH, color: C.ink}}>
      {/* 左侧：L–F 相平面 */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1080, opacity: 1 - 0.25 * formulaOut}}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080" style={{position: 'absolute', left: 0, top: 0}}>
          {/* 网格 */}
          <g opacity={0.42}>
            {Array.from({length: 8}).map((_, i) => {
              const x = 152 + i * 120;
              return <line key={'v' + i} x1={x} y1={270} x2={x} y2={760} stroke={C.ink} strokeWidth={1} opacity={0.12} />;
            })}
            {Array.from({length: 5}).map((_, i) => {
              const y = 270 + i * 122;
              return <line key={'h' + i} x1={152} y1={y} x2={1000} y2={y} stroke={C.ink} strokeWidth={1} opacity={0.12} />;
            })}
          </g>

          {/* 坐标轴 */}
          <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={C.ink} strokeWidth={3.5} />
          <path d="M 994 746 L 1014 760 L 994 774" fill="none" stroke={C.ink} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
          <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={C.ink} strokeWidth={3.5} />
          <path d="M 138 268 L 152 248 L 166 268" fill="none" stroke={C.ink} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
          <text x={1030} y={778} fontFamily={FONT_MATH} fontStyle="italic" fontSize={52} fill={C.ink}>L</text>
          <text x={112} y={240} fontFamily={FONT_MATH} fontStyle="italic" fontSize={52} fill={C.ink}>F</text>
          <text x={136} y={806} fontFamily={FONT_ZH} fontSize={27} fill={C.mute}>边长度</text>
          <text x={50} y={322} fontFamily={FONT_ZH} fontSize={27} fill={C.mute}>再生产频率</text>

          {/* 分辨区域：矩形 + 椭圆叠层 */}
          <g transform={`translate(${cx},${cy})`}>
            <rect
              x={-rx}
              y={-ry}
              width={rx * 2}
              height={ry * 2}
              rx={20}
              fill={C.blueSoft}
              stroke={C.blue}
              strokeWidth={3}
              opacity={0.95}
            />
            <ellipse
              cx={0}
              cy={0}
              rx={rx * 0.78}
              ry={ry * 0.78}
              fill="none"
              stroke={C.blue}
              strokeWidth={2.4}
              strokeDasharray="10 10"
              strokeDashoffset={(-f * 0.9).toFixed(1)}
              opacity={0.55}
            />
            {orbs.map((o, k) => (
              <g key={k}>
                <circle cx={o.x} cy={o.y} r={17} fill={o.c} opacity={0.18} />
                <circle cx={o.x} cy={o.y} r={7.5} fill={o.c} opacity={0.9} />
              </g>
            ))}
            <circle cx={0} cy={0} r={9} fill={C.orange} stroke={C.ink} strokeWidth={3} />
            {/* ΔL 标注 */}
            <line x1={-rx} y1={ry + 26} x2={rx} y2={ry + 26} stroke={C.ink} strokeWidth={2} opacity={0.65} />
            <line x1={-rx} y1={ry + 16} x2={-rx} y2={ry + 36} stroke={C.ink} strokeWidth={2} opacity={0.65} />
            <line x1={rx} y1={ry + 16} x2={rx} y2={ry + 36} stroke={C.ink} strokeWidth={2} opacity={0.65} />
            <text x={0} y={ry + 64} textAnchor="middle" fontFamily={FONT_MATH} fontSize={34} fill={C.ink}>
              ΔL
            </text>
            {/* ΔF 标注 */}
            <line x1={-rx - 26} y1={-ry} x2={-rx - 26} y2={ry} stroke={C.ink} strokeWidth={2} opacity={0.65} />
            <line x1={-rx - 36} y1={-ry} x2={-rx - 16} y2={-ry} stroke={C.ink} strokeWidth={2} opacity={0.65} />
            <line x1={-rx - 36} y1={ry} x2={-rx - 16} y2={ry} stroke={C.ink} strokeWidth={2} opacity={0.65} />
            <text x={-rx - 66} y={10} textAnchor="middle" fontFamily={FONT_MATH} fontSize={34} fill={C.ink} transform={`rotate(-90 ${-rx - 66} 10)`}>
              ΔF
            </text>
          </g>

          {/* 平面内角落提示：逐段完全淡出，避免叠字 */}
          <g opacity={easeOutCubic(progress(f, 40, 100)) * (1 - easeOutCubic(progress(f, 300, 352)))}>
            <text x={206} y={318} fontFamily={FONT_ZH} fontSize={30} fontWeight={700} fill={C.ink}>先量 L：ΔL 收窄</text>
            <text x={206} y={360} fontFamily={FONT_ZH} fontSize={28} fill={C.ink2}>频率的分辨范围随之张开</text>
          </g>
          <g opacity={easeOutCubic(progress(f, 385, 440)) * (1 - easeOutCubic(progress(f, 640, 702)))}>
            <text x={206} y={318} fontFamily={FONT_ZH} fontSize={30} fontWeight={700} fill={C.ink}>先量 F：ΔF 收窄</text>
            <text x={206} y={360} fontFamily={FONT_ZH} fontSize={28} fill={C.ink2}>长度的分辨范围随之张开</text>
          </g>
          <g opacity={easeOutCubic(progress(f, 740, 800))}>
            <text x={206} y={318} fontFamily={FONT_ZH} fontSize={30} fontWeight={700} fill={C.ink}>两者不能同时收窄</text>
            <text x={206} y={360} fontFamily={FONT_ZH} fontSize={28} fill={C.ink2}>ΔL · ΔF 有下界：标度由 c 承担</text>
          </g>
        </svg>
      </div>

      {/* 右侧：文案与公式 */}
      <div style={{position: 'absolute', left: 1100, top: 168, width: 720, transform: `translateY(${(Math.sin(f / 72) * 4.5).toFixed(2)}px)`}}>
        <Kicker style={{marginBottom: 26}} color={C.blue}>原初不对易</Kicker>

        <div style={{position: 'absolute', left: 0, top: 68, width: 720, ...b1}}>
          <div style={{fontSize: 76, fontWeight: 700, lineHeight: 1.2}}>边有多长？</div>
          <div style={{fontSize: 40, color: C.ink2, marginTop: 26, lineHeight: 1.5}}>
            压窄 <M size={42} color={C.blue}>ΔL</M>，
            <br />
            <M size={42} color={C.orange}>ΔF</M> 就张开。
          </div>
          <div style={{fontSize: 30, color: C.mute, marginTop: 44, lineHeight: 1.6}}>
            长度是边的几何量；
            <br />
            频率是节点的节律量。
          </div>
        </div>

        <div style={{position: 'absolute', left: 0, top: 68, width: 720, ...b2}}>
          <div style={{fontSize: 76, fontWeight: 700, lineHeight: 1.2}}>节律有多快？</div>
          <div style={{fontSize: 40, color: C.ink2, marginTop: 26, lineHeight: 1.5}}>
            压窄 <M size={42} color={C.orange}>ΔF</M>，
            <br />
            <M size={42} color={C.blue}>ΔL</M> 就张开。
          </div>
          <div style={{fontSize: 30, color: C.mute, marginTop: 44, lineHeight: 1.6}}>
            L 与 F 不是同一个对象；
            <br />
            它们不能同时被读出。
          </div>
        </div>

        <div style={{position: 'absolute', left: 0, top: 54, width: 720, opacity: b3Opacity}}>
          <div style={{fontFamily: FONT_MATH, fontSize: 112, lineHeight: 1.15, color: C.ink, whiteSpace: 'nowrap'}}>
            [<span style={{fontStyle: 'italic'}}>L̂</span>, <span style={{fontStyle: 'italic'}}>F̂</span>] ≠ 0
          </div>
          <div style={{marginTop: 12, height: 2, width: 360, background: C.ink, opacity: 0.25}} />
          <div style={{marginTop: 26, display: 'flex', alignItems: 'baseline', gap: 18, flexWrap: 'nowrap'}}>
            <span style={{fontFamily: FONT_MATH, fontSize: 68}}>
              Δ<span style={{fontStyle: 'italic'}}>L</span> · Δ<span style={{fontStyle: 'italic'}}>F</span>
            </span>
            <span style={{fontFamily: FONT_ZH, fontSize: 38, color: C.mute}}>量级</span>
            <span style={{fontFamily: FONT_MATH, fontSize: 78, color: C.orange}}>∼ c</span>
          </div>
          <div style={{fontSize: 36, color: C.ink2, lineHeight: 1.55, marginTop: 22}}>
            边的长度 × 节点的频率
            <br />
            量纲是速度；标度由 c 承担。
          </div>
          <div style={{marginTop: 34, paddingLeft: 22, borderLeft: `5px solid ${C.blue}`}}>
            <div style={{fontSize: 40, fontWeight: 700, lineHeight: 1.45}}>
              不能同时读出
              <br />
              长度与节律。
            </div>
          </div>
        </div>
      </div>

      <Footnote size={22}>
        构造读法 · 算符实现、系数与 2π 约定待推 · 外部对照：Heisenberg 1927, DOI:10.1007/BF01397280；Robertson 1929, DOI:10.1103/PhysRev.34.163
      </Footnote>
    </AbsoluteFill>
  );
};

const OrderPanel = ({h, order, color, title}) => {
  const cyc = ((h % 700) + 700) % 700;
  const p1 = easeInOutCubic(progress(cyc, 40, 210));
  const p2 = easeInOutCubic(progress(cyc, 270, 440));
  const rel = easeInOutCubic(progress(cyc, 590, 700));
  const firstL = order === 'LF';
  // 初始圆 → 第一步压缩一个轴 → 第二步压缩另一轴并展宽前一轴
  let rx = 128;
  let ry = 128;
  if (firstL) {
    rx = lerp(128, 34, p1);
    ry = lerp(128, 204, p1);
    rx = lerp(rx, 204, p2);
    ry = lerp(ry, 34, p2);
  } else {
    ry = lerp(128, 34, p1);
    rx = lerp(128, 204, p1);
    ry = lerp(ry, 204, p2);
    rx = lerp(rx, 34, p2);
  }
  rx = lerp(rx, 128, rel);
  ry = lerp(ry, 128, rel);
  const phase = cyc < 240 ? p1 : p2;
  const cx = 404;
  const cy = 206;
  const dots = Array.from({length: 44}).map((_, i) => {
    const a = i * 2.399963;
    const r = Math.sqrt((i + 0.5) / 44);
    return {x: cx + Math.cos(a) * r * rx, y: cy + Math.sin(a) * r * ry, i};
  });
  const yL = cx - 34;
  const xF = cy - 34;
  const showBadge = cyc > 440 && cyc < 585;
  const outX = firstL ? -58 : 56;
  const outY = firstL ? 22 : -20;
  return (
    <div style={{position: 'relative', width: 808, height: 560}}>
      <div style={{position: 'absolute', left: 28, top: 19, fontFamily: FONT_ZH, fontSize: 27, fontWeight: 700, color: C.ink}}>
        <span style={{color, marginRight: 10}}>{order === 'LF' ? '①' : '②'}</span>
        {title}
      </div>
      <svg width={808} height={440} viewBox="0 0 808 440" style={{position: 'absolute', left: 0, top: 58}}>
        <line x1={70} y1={cy} x2={740} y2={cy} stroke="rgba(19,22,28,0.28)" strokeWidth={2.5} />
        <line x1={cx} y1={26} x2={cx} y2={392} stroke="rgba(19,22,28,0.28)" strokeWidth={2.5} />
        <text x={742} y={cy - 12} fontFamily={FONT_MATH} fontStyle="italic" fontSize={28} fill={C.ink2}>L</text>
        <text x={cx + 12} y={38} fontFamily={FONT_MATH} fontStyle="italic" fontSize={28} fill={C.ink2}>F</text>
        {/* 未测量前云团 */}
        <circle cx={cx} cy={cy} r={128} fill="none" stroke="rgba(19,22,28,0.16)" strokeWidth={2} strokeDasharray="5 9" opacity={1 - 0.65 * Math.max(p1, p2)} />
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={color} opacity={0.1} />
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={color} strokeWidth={4} />
        {dots.map(d => (
          <circle key={d.i} cx={d.x} cy={d.y} r={4.2} fill={color} opacity={0.55} />
        ))}
        {/* 第一步测量狭缝 */}
        {firstL ? (
          <g opacity={beatOpacity(cyc, 20, 250)}>
            <line x1={yL} y1={20} x2={yL} y2={392} stroke={C.ink} strokeWidth={2} strokeDasharray="4 8" opacity={0.4} />
            <line x1={yL + 68} y1={20} x2={yL + 68} y2={392} stroke={C.ink} strokeWidth={2} strokeDasharray="4 8" opacity={0.4} />
            <text x={yL - 4} y={414} fontFamily={FONT_ZH} fontSize={21} fill={C.ink2}>先量 L：压窄 ΔL</text>
          </g>
        ) : (
          <g opacity={beatOpacity(cyc, 20, 250)}>
            <line x1={60} y1={xF} x2={750} y2={xF} stroke={C.ink} strokeWidth={2} strokeDasharray="4 8" opacity={0.4} />
            <line x1={60} y1={xF + 68} x2={750} y2={xF + 68} stroke={C.ink} strokeWidth={2} strokeDasharray="4 8" opacity={0.4} />
            <text x={64} y={42} fontFamily={FONT_ZH} fontSize={21} fill={C.ink2}>先量 F：压窄 ΔF</text>
          </g>
        )}
        {/* 第二步测量 */}
        <g opacity={beatOpacity(cyc, 250, 470)}>
          <text x={64} y={42} fontFamily={FONT_ZH} fontSize={21} fill={C.ink2}>{firstL ? '再量 F → 反作用展宽 ΔL' : '再量 L → 反作用展宽 ΔF'}</text>
        </g>
        <g opacity={showBadge ? 1 : 0}>
          <circle cx={cx + outX} cy={cy + outY} r={16} fill={C.orange} stroke={C.white} strokeWidth={4} />
          <circle cx={cx - outX} cy={cy - outY} r={16} fill={C.blue} stroke={C.white} strokeWidth={4} opacity={0.9} />
          <text x={cx + (firstL ? -74 : 36)} y={cy + (firstL ? 62 : -42)} fontFamily={FONT_ZH} fontSize={21} fill={C.ink2}>读出落点不同</text>
        </g>
      </svg>
      <div style={{position: 'absolute', left: 28, bottom: 18, fontFamily: FONT_ZH, fontSize: 24, color: C.ink2}}>
        {order === 'LF' ? '末态：ΔL 宽 · ΔF 窄' : '末态：ΔL 窄 · ΔF 宽'}
      </div>
    </div>
  );
};

function beatOpacity(f, a, b) {
  const pin = easeOutCubic(progress(f, a, a + 18));
  const pout = 1 - easeOutCubic(progress(f, b - 18, b));
  return Math.min(pin, pout);
}

const NonCommuteExt = ({h}) => (
  <AbsoluteFill>
    <div style={{position: 'absolute', left: 104, top: 128}}>
      <Kicker color={C.blue}>Δ 不对易 · 测量次序</Kicker>
    </div>
    <div style={{position: 'absolute', left: 104, top: 178, fontFamily: FONT_ZH, fontWeight: 800, fontSize: 78, color: C.ink, letterSpacing: '-0.01em'}}>
      先读 L，还是先读 F？
    </div>
    <div style={{position: 'absolute', right: 104, top: 196, padding: '12px 22px', borderRadius: 16, border: '2px solid rgba(19,22,28,0.22)', background: 'rgba(255,253,248,0.75)', fontFamily: FONT_MATH, fontSize: 34, color: C.ink}}>
      [ L̂ , F̂ ] ≠ 0
    </div>
    <div style={{position: 'absolute', left: 104, top: 304, width: 808, height: 560, border: '2px solid rgba(19,22,28,0.82)', borderRadius: 28, background: 'rgba(255,252,244,0.72)', boxShadow: '10px 10px 0 rgba(19,22,28,0.07)', overflow: 'hidden'}}>
      <OrderPanel h={h} order="LF" color={C.orange} title="先量 L → 再量 F" />
    </div>
    <div style={{position: 'absolute', left: 1008, top: 304, width: 808, height: 560, border: '2px solid rgba(19,22,28,0.82)', borderRadius: 28, background: 'rgba(255,252,244,0.72)', boxShadow: '10px 10px 0 rgba(19,22,28,0.07)', overflow: 'hidden'}}>
      <OrderPanel h={h} order="FL" color={C.blue} title="先量 F → 再量 L" />
    </div>
    <div style={{position: 'absolute', left: 104, right: 104, top: 890, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
      <div style={{fontFamily: FONT_ZH, fontSize: 31, color: C.ink2, lineHeight: 1.45}}>
        次序不同，末态不同：不对易不是一句口号，它改变了可读出的状态。
      </div>
      <div style={{fontFamily: FONT_ZH, fontSize: 23, color: C.mute}}>算符实现、系数与 2π 约定待推</div>
    </div>
    <Footnote size={21}>
      外部对照：Heisenberg 1927, DOI:10.1007/BF01397280；Robertson 1929, DOI:10.1103/PhysRev.34.163 · 动画只示意次序效应，不作算符推导
    </Footnote>
  </AbsoluteFill>
);

export const NonCommuteScene = ({frame}) => {
  const f = frame;
  const oldOp = 1 - easeOutCubic(progress(f, 1608, 1634));
  const extOp = easeOutCubic(progress(f, 1620, 1650));
  return (
    <AbsoluteFill>
      {oldOp > 0 ? (
        <AbsoluteFill style={{opacity: oldOp}}>
          <NonCommuteSceneOld frame={f} duration={1620} />
        </AbsoluteFill>
      ) : null}
      {f >= 1612 ? (
        <AbsoluteFill style={{opacity: extOp}}>
          <NonCommuteExt h={f - 1640} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
