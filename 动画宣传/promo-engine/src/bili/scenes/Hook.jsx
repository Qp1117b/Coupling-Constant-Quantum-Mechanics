import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_DISPLAY} from '../theme';
import {progress, easeOutCubic, easeOutBack, lerp, beat, beatStyle, enter, drift} from '../anim';
import {Footnote, M} from '../components';

// 00 · 钩子（0–24 s）：旧 12 s 保持原节奏；后 12 s 把镜头交给“差异”
const HookSceneOld = ({frame, duration}) => {
  const f = frame;
  const nodeIn = easeOutBack(progress(f, -18, 34));
  const edgeP = easeOutCubic(progress(f, 282, 336));
  const freqIn = easeOutCubic(progress(f, 140, 178));

  // 节点脉冲环：f≥110 起每 42 帧发出一个
  const rings = [];
  for (let k = 0; k < 3; k++) {
    const age = f - 110 - k * 42;
    if (age > 0) {
      const cyc = age % 126;
      rings.push({cyc, k});
    }
  }
  const ringVis = progress(f, 100, 130);
  const handAngle = (f / 84) * 360;

  // 大标题三连拍
  const beat1 = beatStyle(f, -14, 150, 10, 10, 24);
  const beat2 = beatStyle(f, 150, 285, 14, 10, 24);
  const beat3 = beatStyle(f, 285, 426, 14, 12, 24);

  const finale = easeOutCubic(progress(f, 426, 466));
  const titleDrift = drift(f, 5, 240, 0.4);

  return (
    <AbsoluteFill style={{fontFamily: FONT_ZH, color: C.ink}}>
      {/* 左：从零开始的节点弦图形 */}
      <svg width={820} height={620} viewBox="0 0 820 620" style={{position: 'absolute', left: 62, top: 232, overflow: 'visible'}}>
        <defs>
          <linearGradient id="hookEdge" gradientUnits="userSpaceOnUse" x1={234} x2={762} y1={306} y2={306}>
            <stop offset="0%" stopColor={C.ink} />
            <stop offset="100%" stopColor={C.blue} />
          </linearGradient>
        </defs>
        {/* 脉冲环 */}
        {rings.map(({cyc, k}) => {
          const r = 32 + cyc * 0.95;
          const op = Math.max(0, 1 - cyc / 126) * 0.42 * ringVis;
          return (
            <circle
              key={k}
              cx={206}
              cy={306}
              r={r}
              fill="none"
              stroke={C.orange}
              strokeWidth={2.4}
              opacity={op}
            />
          );
        })}
        {/* 节律刻度 */}
        <g opacity={freqIn * 0.55} transform={`translate(206,306)`}>
          {Array.from({length: 12}).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            const r1 = 64;
            const r2 = i % 3 === 0 ? 80 : 74;
            return (
              <line
                key={i}
                x1={Math.cos(a) * r1}
                y1={Math.sin(a) * r1}
                x2={Math.cos(a) * r2}
                y2={Math.sin(a) * r2}
                stroke={C.ink}
                strokeWidth={i % 3 === 0 ? 3 : 2}
                strokeLinecap="round"
              />
            );
          })}
          <line
            x1={0}
            y1={0}
            x2={0}
            y2={-52}
            stroke={C.ink}
            strokeWidth={4}
            strokeLinecap="round"
            transform={`rotate(${handAngle})`}
          />
        </g>
        {/* 因果边 */}
        <line
          x1={206 + 28 * nodeIn}
          y1={306}
          x2={lerp(206 + 28 * nodeIn, 760, edgeP)}
          y2={306}
          stroke="url(#hookEdge)"
          strokeWidth={7}
          strokeLinecap="round"
          opacity={edgeP > 0.001 ? 1 : 0}
        />
        {/* 沿边传播的脉冲 */}
        {edgeP > 0.92
          ? Array.from({length: 3}).map((_, k) => {
              const t = (((f + k * 21) % 63) / 63 + 1) % 1;
              const x = lerp(246, 748, t);
              return (
                <circle
                  key={k}
                  cx={x}
                  cy={306}
                  r={8}
                  fill={C.blue}
                  opacity={Math.sin(Math.PI * t) * 0.82}
                />
              );
            })
          : null}
        {/* 箭头 */}
        <path
          d="M 742 292 L 762 306 L 742 320"
          fill="none"
          stroke={C.blue}
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={edgeP}
        />
        {/* L 的括号 */}
        <g opacity={edgeP}>
          <line x1={245} y1={386} x2={760} y2={386} stroke={C.ink} strokeWidth={2.4} opacity={0.65} />
          <line x1={245} y1={374} x2={245} y2={398} stroke={C.ink} strokeWidth={2.4} opacity={0.65} />
          <line x1={760} y1={374} x2={760} y2={398} stroke={C.ink} strokeWidth={2.4} opacity={0.65} />
          <text x={502} y={444} textAnchor="middle" fontFamily={FONT_MATH} fontStyle="italic" fontSize={48} fill={C.ink}>
            L
          </text>
        </g>
        {/* 频率标注 */}
        <g opacity={freqIn}>
          <text x={206} y={468} textAnchor="middle" fontFamily={FONT_ZH} fontSize={34} fontWeight={700} fill={C.ink}>
            节点
          </text>
          <text x={206} y={526} textAnchor="middle" fontFamily={FONT_MATH} fontSize={46} fill={C.orange}>
            F = 1/τ
          </text>
        </g>
        {/* 节点本体 */}
        <g transform={`translate(206,306) scale(${Math.max(0, nodeIn)})`}>
          <circle cx={0} cy={0} r={34} fill={C.orange} stroke={C.ink} strokeWidth={5} />
          <circle cx={0} cy={0} r={10} fill={C.paperHi} />
        </g>
        {/* 边的中文标注 */}
        <g opacity={edgeP}>
          <text x={520} y={252} textAnchor="middle" fontFamily={FONT_ZH} fontSize={34} fontWeight={700} fill={C.ink}>
            因果边
          </text>
        </g>
      </svg>

      {/* 右：三连拍 → 片名落定 */}
      <div style={{position: 'absolute', left: 880, top: 266, width: 940}}>
        <div style={{position: 'absolute', left: 0, top: 0, ...beat1}}>
          <div style={{fontSize: 132, fontWeight: 700, lineHeight: 1.08, letterSpacing: '0.01em'}}>一个节点。</div>
          <div style={{marginTop: 34, fontSize: 42, color: C.ink2, letterSpacing: '0.04em'}}>物质运动的原初形态</div>
        </div>
        <div style={{position: 'absolute', left: 0, top: 0, ...beat2}}>
          <div style={{fontSize: 132, fontWeight: 700, lineHeight: 1.08, letterSpacing: '0.01em'}}>一个频率。</div>
          <div style={{marginTop: 34, fontSize: 42, color: C.ink2, letterSpacing: '0.04em'}}>
            内禀节律 <M size={44} color={C.orange} style={{marginLeft: 10}}>F = 1/τ</M>
          </div>
        </div>
        <div style={{position: 'absolute', left: 0, top: 0, ...beat3}}>
          <div style={{fontSize: 132, fontWeight: 700, lineHeight: 1.08, letterSpacing: '0.01em'}}>一条边。</div>
          <div style={{marginTop: 34, fontSize: 42, color: C.ink2, letterSpacing: '0.04em'}}>
            因果邻接 <M size={46} color={C.teal} style={{fontStyle: 'italic', marginLeft: 12}}>L</M>
          </div>
        </div>

        {/* 片名落定 */}
        <div style={{position: 'absolute', left: 0, top: -24, opacity: finale, transform: `translateY(${(1 - finale) * 40 + titleDrift}px)`}}>
          <div style={{fontSize: 30, letterSpacing: '0.24em', color: C.mute, fontWeight: 700, marginBottom: 12}}>CQM · 第一性推演</div>
          <div style={{position: 'relative', display: 'inline-block'}}>
            <span style={{fontSize: 204, fontWeight: 700, lineHeight: 1.02, letterSpacing: '0.05em'}}>节点弦</span>
            <span
              style={{
                position: 'absolute',
                left: 8,
                bottom: 14,
                height: 16,
                width: (530 * easeOutCubic(progress(f, 470, 540))).toFixed(1),
                background: C.orange,
                opacity: 0.86,
              }}
            />
          </div>
          <div style={{marginTop: 28, fontSize: 56, fontWeight: 700, letterSpacing: '0.04em'}}>
            <span style={{color: C.orange}}>节点</span> + <span style={{color: C.blue}}>内禀频率</span> + <span style={{color: C.teal}}>因果边</span>
          </div>
          <div style={{marginTop: 32, fontSize: 44, color: C.ink2, letterSpacing: '0.03em'}}>
            CQM 的第一性推演，从这里开始。
          </div>
          <div style={{marginTop: 22, fontSize: 30, color: C.mute, letterSpacing: '0.04em'}}>
            构造读法 · 不是弦论的弦
          </div>
        </div>
      </div>

      <Footnote style={{opacity: easeOutCubic(progress(f, 40, 100))}}>
        节点弦＝一个节点＋一条内禀频率 <M size={26}>F = 1/τ</M>＋一条因果边 <M size={26}>L</M> · 构造读法
      </Footnote>
    </AbsoluteFill>
  );
};

const HOOK_CHAIN = [
  {label: '差异化', color: C.orange},
  {label: '扩大化', color: C.blue},
  {label: '平均化', color: C.teal},
  {label: '危机化', color: '#C0392B'},
  {label: '相变', color: C.violet},
];

const HookPart2 = ({h}) => {
  const cx = 470;
  const cy = 520;
  const baseAng = -Math.PI / 2 + 0.2;
  const nodes = Array.from({length: 5}).map((_, i) => {
    const a = baseAng + (i / 5) * Math.PI * 2 + 0.05 * Math.sin(h / 90 + i);
    return {
      x: cx + 215 * Math.cos(a),
      y: cy + 180 * Math.sin(a),
      r: 30 + 9 * Math.sin(h / (18 + i * 5) + i * 1.3),
      color: HOOK_CHAIN[i].color,
      i,
    };
  });
  const edgeIn = i => easeOutCubic(progress(h, 30 + i * 26, 90 + i * 26));
  const titleIn = easeOutCubic(progress(h, 10, 70));
  return (
    <AbsoluteFill>
      <svg width={880} height={720} viewBox="0 0 880 720" style={{position: 'absolute', left: 54, top: 200}}>
        <circle cx={cx} cy={cy} r={268} fill="none" stroke="rgba(19,22,28,0.14)" strokeWidth={2.5} strokeDasharray="4 14" transform={`rotate(${(h * 0.12).toFixed(1)} ${cx} ${cy})`} />
        {nodes.map((nd, i) => {
          const nx = nodes[(i + 1) % 5];
          const on = edgeIn(i);
          const flowT = ((h + i * 20) % 80) / 80;
          return (
            <g key={`e${i}`}>
              <line x1={nd.x} y1={nd.y} x2={lerp(nd.x, nx.x, on)} y2={lerp(nd.y, nx.y, on)} stroke="rgba(19,22,28,0.42)" strokeWidth={4} opacity={0.75} />
              {on > 0.95 ? (
                <circle cx={lerp(nd.x, nx.x, flowT)} cy={lerp(nd.y, nx.y, flowT)} r={7} fill={nd.color} opacity={Math.sin(Math.PI * flowT)} />
              ) : null}
            </g>
          );
        })}
        {nodes.map((nd, i) => {
          const op = easeOutCubic(progress(h, i * 14, 40 + i * 14));
          return (
            <g key={`n${i}`} opacity={op}>
              <circle cx={nd.x} cy={nd.y} r={nd.r * 2.1} fill={nd.color} opacity={0.12} />
              <circle cx={nd.x} cy={nd.y} r={nd.r} fill={nd.color} stroke={C.ink} strokeWidth={3} />
              <circle cx={nd.x} cy={nd.y} r={9} fill={C.paperHi} />
              <text x={nd.x} y={nd.y + 62} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fill={C.ink2}>{HOOK_CHAIN[i].label}</text>
            </g>
          );
        })}
        <text x={cx} y={cy - 2} textAnchor="middle" fontFamily={FONT_ZH} fontSize={30} fontWeight={700} fill={C.ink} opacity={titleIn * 0.8}>差异</text>
        <text x={cx} y={cy + 38} textAnchor="middle" fontFamily={FONT_ZH} fontSize={24} fill={C.mute} opacity={titleIn * 0.8}>让关系流动</text>
      </svg>
      <div style={{position: 'absolute', left: 1000, top: 228, width: 820}}>
        <div style={{opacity: titleIn, transform: `translateY(${((1 - titleIn) * 24).toFixed(1)}px)`}}>
          <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 700, letterSpacing: '0.14em', color: C.teal, marginBottom: 20}}>从一条弦，到一条链</div>
          <div style={{fontFamily: FONT_ZH, fontSize: 86, fontWeight: 800, lineHeight: 1.18, color: C.ink, letterSpacing: '-0.01em'}}>
            节点不是孤岛。<br />差异才是发动机。
          </div>
          <div style={{marginTop: 26, fontFamily: FONT_ZH, fontSize: 34, lineHeight: 1.55, color: C.ink2}}>
            统一差异动力学，用一条五步链把节点、时空与物质串起来。
          </div>
        </div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 30}}>
          {HOOK_CHAIN.map((s, i) => {
            const op = easeOutCubic(progress(h, 110 + i * 26, 142 + i * 26));
            return (
              <div key={s.label} style={{opacity: op, transform: `translateY(${((1 - op) * 14).toFixed(1)}px)`, padding: '10px 18px', borderRadius: 14, border: `2px solid ${s.color}`, background: 'rgba(255,253,248,0.7)', fontFamily: FONT_ZH, fontSize: 25, fontWeight: 700, color: C.ink}}>
                <span style={{color: s.color, marginRight: 8}}>{i + 1}</span>{s.label}
              </div>
            );
          })}
        </div>
        <div style={{marginTop: 26, opacity: easeOutCubic(progress(h, 280, 340)), fontFamily: FONT_ZH, fontSize: 28, color: C.mute, letterSpacing: '0.03em'}}>
          接下来：节点弦 → 时空 → 物质 → 超导
        </div>
      </div>
      <Footnote style={{opacity: easeOutCubic(progress(h, 20, 80))}}>
        本片是路线可视化，不是讲课 · 五步链在 06 章正式展开 · 所有判据与数值均保留“构造 / 待推 / 待检验”定位
      </Footnote>
    </AbsoluteFill>
  );
};

export const HookScene = ({frame}) => {
  const f = frame;
  const oldOp = 1 - easeOutCubic(progress(f, 704, 730));
  const newOp = easeOutCubic(progress(f, 704, 734));
  return (
    <AbsoluteFill>
      {oldOp > 0 ? (
        <AbsoluteFill style={{opacity: oldOp}}>
          <HookSceneOld frame={f} duration={720} />
        </AbsoluteFill>
      ) : null}
      {f >= 700 ? (
        <AbsoluteFill style={{opacity: newOp}}>
          <HookPart2 h={f - 720} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
