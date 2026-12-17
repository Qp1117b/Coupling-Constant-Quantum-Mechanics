import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_MONO} from '../theme';
import {progress, easeOutCubic, easeOutQuint, easeInOutCubic, lerp, enter, beatStyle, beat} from '../anim';
import {Footnote, Kicker, M, Panel} from '../components';

const ROWS = [1, 2, 3, 4, 5, 6];

// 03 · 读出层（114–162 s）：读数之后，账目开始
const ReadoutSceneOld = ({frame, duration}) => {
  const f = frame;
  const xStart = 322;
  const maxW = 610;
  const rowY = n => 306 + (n - 1) * 76;
  const len = n => maxW / n;
  const endX = n => xStart + len(n);

  const highlight2 = beat(f, 500, 980, 24, 22);
  const highlight5 = beat(f, 950, 1490, 24, 22);
  const gapOp = beat(f, 1080, 1490, 30, 22);

  // 右侧节拍
  const b1 = beatStyle(f, -12, 515, 14, 12, 26);
  const b2 = beatStyle(f, 515, 975, 18, 12, 26);
  const b3 = beatStyle(f, 975, 1485, 18, 12, 26);
  const b4 = beatStyle(f, 1485, 1810, 18, 0, 26);

  const barsIn = n => easeOutQuint(progress(f, 10 + (n - 1) * 14, 70 + (n - 1) * 14));

  // 高亮描边出现程度
  const outline2 = Math.max(highlight2, highlight5 * 0.0);
  const outline5 = highlight5;

  return (
    <AbsoluteFill style={{fontFamily: FONT_ZH, color: C.ink}}>
      {/* 左侧：整数标签与模波长条形 */}
      <div style={{position: 'absolute', left: 104, top: 150, width: 940}}>
        <Kicker color={C.blue} style={{marginBottom: 16}}>读出层 · 整数模标签</Kicker>
        <div style={{fontSize: 44, fontWeight: 700, letterSpacing: '0.02em', ...enter(f, -6, 22, 22)}}>
          频率标签 <span style={{fontFamily: FONT_MATH, fontStyle: 'italic', color: C.orange}}>n</span>，读出为模波长
        </div>
      </div>

      <svg width={1040} height={700} viewBox="0 0 1040 700" style={{position: 'absolute', left: 80, top: 248}}>
        {/* 基线 */}
        <line x1={244} y1={500} x2={986} y2={500} stroke={C.ink} strokeWidth={2.5} opacity={0.5} />

        {/* 缓慢横向扫过的柔光带（两道，方向相反；绘于条形之下，不压读数） */}
        <rect
          x={xStart - 60 + ((f / 190) % 1) * (maxW + 120)}
          y={250}
          width={124}
          height={318}
          rx={62}
          fill={C.blueSoft}
          opacity={0.62 * barsIn(1)}
        />
        <rect
          x={xStart + maxW + 40 - ((f / 260) % 1) * (maxW + 80)}
          y={250}
          width={56}
          height={318}
          rx={28}
          fill={C.orangeSoft}
          opacity={0.52 * barsIn(1)}
        />

        {ROWS.map(n => {
          const y = rowY(n) - 248 + 0; // relative to svg top (248)
          const w = len(n) * barsIn(n);
          const is2 = n === 2;
          const is5 = n === 5;
          const activeHighlight = Math.max(highlight2, highlight5);
          // 被点名的 n=2（第 2 拍）与 n=5（第 3 拍）保持高亮；第 3 拍同时保留 n=2 作为 C_i 参照
          const keepLit = (is2 && activeHighlight > 0.05) || (is5 && highlight5 > 0.05);
          const otherDim = keepLit ? 1 : 1 - 0.82 * activeHighlight;
          const fill = is2 && highlight2 > 0.05 ? C.gold : C.blue;
          const op = keepLit ? 0.94 : 0.86 * otherDim;
          const outline = is2 ? outline2 : is5 ? outline5 : 0;
          // 逐行亮度波：六条模波长条保持缓慢流动，但不改变读数长度
          const wave = 0.5 + 0.5 * Math.sin(f / 26 - n * 0.85);
          const liveOp = keepLit ? op : op * (0.76 + 0.24 * wave);
          return (
            <g key={n}>
              {/* 行标签 */}
              <text x={214} y={y + 12} textAnchor="end" fontFamily={FONT_MONO} fontSize={36} fill={C.ink} opacity={Math.max(0.25, otherDim)}>
                n = {n}
              </text>
              {/* 条 */}
              <rect x={xStart} y={y - 28} width={Math.max(0, w)} height={46} rx={10} fill={fill} opacity={liveOp} />
              {outline > 0.01 ? (
                <rect
                  x={xStart - 5}
                  y={y - 33}
                  width={len(n) + 10}
                  height={56}
                  rx={14}
                  fill="none"
                  stroke={C.orange}
                  strokeWidth={4}
                  opacity={outline}
                />
              ) : null}
              {/* 值标签 */}
              <text x={endX(n) + 18} y={y + 7} fontFamily={FONT_MATH} fontSize={32} fill={C.ink2} opacity={Math.max(0.3, otherDim)}>
                {n === 1 ? 'c' : `c/${n}`}
              </text>
            </g>
          );
        })}

        {/* F_i 标记（n=2） */}
        <g opacity={Math.max(highlight2 * 0.0, 0)} />
        <g opacity={Math.max(highlight2, highlight5)}>
          <line x1={endX(2)} y1={rowY(2) - 248 + 22} x2={endX(2)} y2={512} stroke={C.orange} strokeWidth={2.8} strokeDasharray="8 8" strokeDashoffset={(-f * 0.7).toFixed(1)} />
          <text x={endX(2)} y={548} textAnchor="middle" fontFamily={FONT_ZH} fontSize={30} fontWeight={700} fill={C.orange}>
            Cᵢ = c/2
          </text>
        </g>
        <g opacity={highlight5}>
          <line x1={endX(5)} y1={rowY(5) - 248 + 22} x2={endX(5)} y2={512} stroke={C.blue} strokeWidth={2.8} strokeDasharray="8 8" strokeDashoffset={(-f * 0.7).toFixed(1)} />
          <text x={endX(5)} y={548} textAnchor="middle" fontFamily={FONT_ZH} fontSize={30} fontWeight={700} fill={C.blue}>
            Lᵢ = c/5
          </text>
        </g>

        {/* 缺口色带 */}
        <g opacity={gapOp}>
          <rect
            x={endX(5)}
            y={rowY(2) - 248 - 42}
            width={endX(2) - endX(5)}
            height={rowY(5) - rowY(2) + 112}
            fill={C.orangeSoft}
            stroke={C.orange}
            strokeWidth={2.6}
            strokeDasharray="9 8"
            strokeDashoffset={(-f * 0.6).toFixed(1)}
            rx={12}
          />
          <line
            x1={endX(2) + 8}
            y1={rowY(2) - 248 + 66}
            x2={endX(2) + 82}
            y2={rowY(2) - 248 + 66}
            stroke={C.orange}
            strokeWidth={2.4}
            opacity={0.65}
          />
          <text x={endX(2) + 96} y={rowY(2) - 248 + 78} textAnchor="start" fontFamily={FONT_MATH} fontSize={34} fill={C.orange} fontWeight={700}>
            Cᵢ − Lᵢ &gt; 0
          </text>
          <text x={endX(2) + 96} y={rowY(2) - 248 + 122} textAnchor="start" fontFamily={FONT_ZH} fontSize={26} fill={C.ink2}>
            差额由收入补足
          </text>
        </g>
      </svg>

      <div style={{position: 'absolute', left: 322, top: 842, width: 760, fontSize: 28, color: C.mute, letterSpacing: '0.03em', lineHeight: 1.5, ...enter(f, 60, 24, 14)}}>
        <div>条形长度＝读出层模波长 <M size={30}>λ(n) = c/n</M></div>
        <div><M size={28}>c</M> 为读出层归一化常数。</div>
      </div>

      {/* 右侧：四段推演文案 */}
      <div style={{position: 'absolute', left: 1088, top: 164, width: 728, transform: `translateY(${(Math.sin(f / 78) * 4).toFixed(2)}px)`}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 728, ...b1}}>
          <div style={{fontFamily: FONT_MATH, fontSize: 112, lineHeight: 1.1, whiteSpace: 'nowrap'}}>
            <span style={{fontStyle: 'italic'}}>λ</span>(<span style={{fontStyle: 'italic'}}>n</span>) = <span style={{fontStyle: 'italic'}}>c</span> / <span style={{fontStyle: 'italic'}}>n</span>
          </div>
          <div style={{fontSize: 42, fontWeight: 700, marginTop: 16, color: C.ink2}}>读出层的模波长读数</div>
          <div style={{fontSize: 35, color: C.ink2, lineHeight: 1.7, marginTop: 44}}>
            固定频率标签 <M size={38}>n</M>，
            <br />
            读出层给出模波长 <M size={36}>λ(n)</M>；
            <br />
            它是 <M size={38}>c</M>-数，不是算符的精确本征值。
          </div>
          <div style={{marginTop: 36, paddingLeft: 22, borderLeft: `5px solid ${C.blue}`}}>
            <div style={{fontSize: 35, fontWeight: 700, lineHeight: 1.55}}>
              整数是读出层的模标签；
              <br />
              读出值不是连续谱算符的精确本征值。
            </div>
          </div>
        </div>

        <div style={{position: 'absolute', left: 0, top: 6, width: 728, ...b2}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12}}>
            <span style={{fontSize: 36, color: C.mute, letterSpacing: '0.04em'}}>取一个固有频率标签</span>
            <span style={{fontSize: 24, color: C.orange, border: `2px solid ${C.orange}`, borderRadius: 6, padding: '2px 10px', fontWeight: 700}}>读数示例</span>
          </div>
          <div style={{fontSize: 86, fontWeight: 700, lineHeight: 1.1, color: C.orange}}>
            F<sub style={{fontSize: '0.5em', verticalAlign: '-0.28em'}}>i</sub> = 2
          </div>
          <div style={{marginTop: 30, fontFamily: FONT_MATH, fontSize: 64, lineHeight: 1.35}}>
            τ<sub style={{fontFamily: FONT_ZH, fontSize: 26, color: C.mute, verticalAlign: '-0.2em'}}>i</sub> = 1 / F<sub style={{fontFamily: FONT_ZH, fontSize: 26, color: C.mute, verticalAlign: '-0.2em'}}>i</sub> = 1/2
          </div>
          <div style={{fontSize: 29, color: C.mute, marginTop: 2, marginBottom: 26}}>固有时读数 τᵢ</div>
          <div style={{fontFamily: FONT_MATH, fontSize: 64, lineHeight: 1.35, color: C.ink}}>
            C<sub style={{fontFamily: FONT_ZH, fontSize: 26, color: C.mute, verticalAlign: '-0.2em'}}>i</sub> = c / F<sub style={{fontFamily: FONT_ZH, fontSize: 26, color: C.mute, verticalAlign: '-0.2em'}}>i</sub> = c/2
          </div>
          <div style={{fontSize: 29, color: C.mute, marginTop: 2}}>自持／连接代价读数 Cᵢ</div>
          <div style={{fontSize: 34, color: C.ink2, marginTop: 34, lineHeight: 1.5}}>
            Fᵢ 出生后固定：它给节点的身份与节律。
          </div>
        </div>

        <div style={{position: 'absolute', left: 0, top: 2, width: 728, ...b3}}>
          <div style={{fontSize: 26, color: C.mute, letterSpacing: '0.08em', marginBottom: 12}}>读数示例 · 涨落频率标签超过固有频率标签</div>
          <div style={{fontSize: 60, fontWeight: 700, lineHeight: 1.2, color: C.orange}}>
            F<sub style={{fontSize: '0.52em', verticalAlign: '-0.26em'}}>fl</sub> = 5 &gt; F<sub style={{fontSize: '0.52em', verticalAlign: '-0.26em'}}>i</sub> = 2
          </div>
          <div style={{fontFamily: FONT_MATH, fontSize: 66, marginTop: 22, lineHeight: 1.25, color: C.blue}}>
            L<sub style={{fontFamily: FONT_ZH, fontSize: 25, verticalAlign: '-0.22em'}}>i</sub> = c / F<sub style={{fontSize: '0.55em', verticalAlign: '-0.23em'}}>fl</sub> = c/5
          </div>
          <div style={{fontSize: 33, color: C.ink2, marginTop: 14}}>涨落频率超过固有频率，节点把握不住这次涨落。</div>
          <div style={{marginTop: 30, fontSize: 49, fontWeight: 700, lineHeight: 1.45}}>
            自己的产出，
            <br />
            覆盖不了自维持代价。
          </div>
          <div style={{marginTop: 22, fontSize: 35, color: C.ink2, lineHeight: 1.5}}>
            Cᵢ − Lᵢ &gt; 0：差额必须由<strong style={{color: C.ink}}>收入</strong>补足。
          </div>
        </div>

        <div style={{position: 'absolute', left: 0, top: 4, width: 728, ...b4}}>
          <div style={{fontSize: 78, fontWeight: 700, lineHeight: 1.15}}>不是算符等式。</div>
          <div style={{marginTop: 28, fontFamily: FONT_MATH, fontSize: 66, color: C.ink2, lineHeight: 1.3}}>
            L = c / F <span style={{fontSize: 34, fontFamily: FONT_ZH, marginLeft: 14}}>只是读数</span>
          </div>
          <div style={{marginTop: 22, fontFamily: FONT_MATH, fontSize: 92, color: C.ink, lineHeight: 1.25}}>
            L̂ ≠ c / F̂
          </div>
          <div style={{fontSize: 34, color: C.ink2, marginTop: 24, lineHeight: 1.58}}>
            读出层：<M size={35}>CᵢFᵢ = c</M>，<M size={35}>L<sub style={{fontSize: '0.6em'}}>fl</sub>F<sub style={{fontSize: '0.6em'}}>fl</sub> = c</M>；
            <br />
            没有 <M size={35}>LᵢFᵢ = c</M>，更没有 <M size={35}>L̂ = c/F̂</M>。
          </div>
          <div style={{fontSize: 30, color: C.mute, marginTop: 22}}>
            宽度关系与 2π 约定仍待推。
          </div>
        </div>
      </div>

      <Footnote>整数频率标签＝读出层模标签 · 读出值是 c-数，不是算符本征值 · 数值为读数示例 · 算符实现与系数待推（构造）</Footnote>
    </AbsoluteFill>
  );
};

const ReadoutExt = ({h}) => {
  const barP = easeOutCubic(progress(h, 20, 230));
  const costLen = 620 * barP;
  const outLen = 248 * barP;
  const deficit = Math.max(0, costLen - outLen);
  const showB = beat(h, 540, 1120, 24, 18);
  const showA = mathVis(h, 0, 560);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 104, top: 128}}>
        <Kicker color={C.teal}>读出层 · 账目从这里开始</Kicker>
      </div>
      <div style={{position: 'absolute', left: 104, top: 180, fontFamily: FONT_ZH, fontSize: 70, fontWeight: 800, color: C.ink}}>
        一个节点，也要收支相抵。
      </div>
      <Panel style={{left: 104, top: 292, width: 1000, height: 588, overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, opacity: showA}}>
          <svg width={1000} height={588} viewBox="0 0 1000 588">
            <text x={48} y={52} fontFamily={FONT_ZH} fontSize={25} fill={C.ink2}>节点 i 的当期账</text>
            <text x={48} y={164} fontFamily={FONT_ZH} fontSize={25} fill={C.ink2}>自维持代价 C<tspan baselineShift="sub" fontSize={17}>i</tspan> = c/2</text>
            <rect x={48} y={186} width={costLen} height={58} rx={14} fill={C.blue} opacity={0.86} />
            <text x={48 + costLen + 16} y={224} fontFamily={FONT_MATH} fontSize={30} fill={C.blue}>c/2</text>
            <text x={48} y={306} fontFamily={FONT_ZH} fontSize={25} fill={C.ink2}>自产 L<tspan baselineShift="sub" fontSize={17}>i</tspan> = c/5</text>
            <rect x={48} y={328} width={outLen} height={58} rx={14} fill={C.teal} opacity={0.86} />
            <text x={48 + outLen + 16} y={366} fontFamily={FONT_MATH} fontSize={30} fill={C.teal}>c/5</text>
            {/* 缺口 */}
            {deficit > 4 ? (
              <g opacity={easeOutCubic(progress(h, 150, 250))}>
                <rect x={48 + outLen} y={328} width={deficit} height={58} rx={14} fill="#C0392B" opacity={0.13} />
                <rect x={48 + outLen} y={328} width={deficit} height={58} rx={14} fill="none" stroke="#C0392B" strokeWidth={3} strokeDasharray="8 7" />
                <text x={48 + outLen + deficit / 2} y={366} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fill="#C0392B">缺口：Cᵢ − Lᵢ &gt; 0</text>
              </g>
            ) : null}
            {/* 收入流 */}
            <g opacity={easeOutCubic(progress(h, 260, 350))}>
              <path d={`M 948 357 C 860 440, 760 440, ${48 + costLen - 40} 357`} fill="none" stroke={C.blue} strokeWidth={5} strokeDasharray="10 9" />
              <text x={800} y={462} textAnchor="middle" fontFamily={FONT_ZH} fontSize={26} fill={C.blue}>来自其他节点的收入 I → 补足差额</text>
              {[0, 1, 2, 3].map(k => {
                const tt = ((h + k * 24) % 96) / 96;
                const x = lerp(930, 48 + costLen - 20, tt);
                const y = 357 + Math.sin(Math.PI * tt) * 76;
                return <circle key={k} cx={x} cy={y} r={10} fill={C.blue} opacity={0.9} />;
              })}
            </g>
            <text x={500} y={536} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fill={C.ink2}>C_i F_i = c 只是读数；差额要靠供需关系补上</text>
          </svg>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: showB}}>
          <svg width={1000} height={588} viewBox="0 0 1000 588">
            <text x={48} y={52} fontFamily={FONT_ZH} fontSize={25} fill={C.ink2}>三个节点：缺口与余出在网内流动</text>
            {(() => {
              const nodes = [
                {x: 250, y: 380, label: 'n=2', cost: 0.82, out: 0.34, col: C.orange},
                {x: 510, y: 218, label: 'n=3', cost: 0.48, out: 0.82, col: C.blue},
                {x: 760, y: 410, label: 'n=5', cost: 0.76, out: 0.32, col: C.violet},
              ];
              const arcs = [
                {a: 1, b: 0, col: C.blue},
                {a: 1, b: 2, col: C.blue},
              ];
              return (
                <g>
                  {arcs.map((arc, ai) => {
                    const A = nodes[arc.a];
                    const B = nodes[arc.b];
                    const mx = (A.x + B.x) / 2 + (ai === 0 ? -40 : 40);
                    const my = (A.y + B.y) / 2 - 70;
                    const path = `M ${A.x} ${A.y} Q ${mx} ${my} ${B.x} ${B.y}`;
                    return (
                      <g key={ai}>
                        <path d={path} fill="none" stroke={arc.col} strokeWidth={5} opacity={0.7} />
                        {[0, 1, 2].map(k => {
                          const tt = ((h - 560 + k * 30 + ai * 16) % 90 + 90) % 90 / 90;
                          const x = (1 - tt) * (1 - tt) * A.x + 2 * (1 - tt) * tt * mx + tt * tt * B.x;
                          const y = (1 - tt) * (1 - tt) * A.y + 2 * (1 - tt) * tt * my + tt * tt * B.y;
                          return <circle key={k} cx={x} cy={y} r={9} fill={C.white} stroke={arc.col} strokeWidth={4} opacity={0.95} />;
                        })}
                      </g>
                    );
                  })}
                  {nodes.map((nd, i) => {
                    const r = 58 + 4 * Math.sin(h / 24 + i);
                    return (
                      <g key={i}>
                        <circle cx={nd.x} cy={nd.y} r={r * 1.5} fill={nd.col} opacity={0.1} />
                        <circle cx={nd.x} cy={nd.y} r={r} fill={C.white} stroke={nd.col} strokeWidth={6} />
                        <text x={nd.x} y={nd.y - 4} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fontWeight={700} fill={C.ink}>{nd.label}</text>
                        <text x={nd.x} y={nd.y + 28} textAnchor="middle" fontFamily={FONT_ZH} fontSize={21} fill={nd.col}>{nd.out >= nd.cost ? '余出' : '缺口'}</text>
                        <text x={nd.x} y={nd.y - r - 18} textAnchor="middle" fontFamily={FONT_ZH} fontSize={22} fill={C.ink2}>
                          {nd.out >= nd.cost ? '收入 > 支出' : '产出 < 自持'}
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            })()}
            <text x={500} y={540} textAnchor="middle" fontFamily={FONT_ZH} fontSize={25} fill={C.ink2}>节点不是自给自足：供需关系出现，账本需要五个通道</text>
          </svg>
        </div>
      </Panel>
      <div style={{position: 'absolute', left: 1160, top: 236, width: 656}}>
        <Kicker color={C.teal}>从读数到供需</Kicker>
        <div style={{marginTop: 18, fontFamily: FONT_ZH, fontWeight: 800, fontSize: 72, lineHeight: 1.22, color: C.ink}}>
          读数只是门票，<br />账本才是入口。
        </div>
        <div style={{width: 76, height: 7, background: C.teal, marginTop: 26, marginBottom: 24, borderRadius: 4}} />
        <div style={{fontFamily: FONT_ZH, fontSize: 30, lineHeight: 1.62, color: C.ink2}}>
          自产覆盖不了自持，差额必须靠其他节点的收入补足；供需关系由此出现。
        </div>
        <div style={{marginTop: 24, padding: '16px 20px', borderRadius: 18, border: '2px solid rgba(19,22,28,0.16)', background: 'rgba(255,253,248,0.75)', fontFamily: FONT_ZH, fontSize: 23, lineHeight: 1.55, color: C.mute}}>
          下一章：把产、持、收、支、余五个通道记成一笔完整的账——并看它怎样长成张量矩阵。
        </div>
      </div>
      <Footnote>读数示例（构造）· C_i = c/F_i、L_fl = c/F_fl 只在读出层 · 差额由外部收入补足 · 五通道账本见 04 章</Footnote>
    </AbsoluteFill>
  );
};

function mathVis(f, a, b) {
  const pin = easeOutCubic(progress(f, a, a + 20));
  const pout = 1 - easeInOutCubic(progress(f, b - 20, b));
  return Math.min(pin, pout);
}

export const ReadoutScene = ({frame}) => {
  const f = frame;
  const oldOp = 1 - easeOutCubic(progress(f, 1788, 1814));
  const extOp = easeOutCubic(progress(f, 1800, 1830));
  return (
    <AbsoluteFill>
      {oldOp > 0 ? (
        <AbsoluteFill style={{opacity: oldOp}}>
          <ReadoutSceneOld frame={f} duration={1800} />
        </AbsoluteFill>
      ) : null}
      {f >= 1792 ? (
        <AbsoluteFill style={{opacity: extOp}}>
          <ReadoutExt h={f - 1810} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
