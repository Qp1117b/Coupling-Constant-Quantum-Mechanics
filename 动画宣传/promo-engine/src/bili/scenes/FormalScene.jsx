import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_ZH, FONT_MATH, FONT_MONO} from '../theme';
import {progress, easeOutCubic, easeOutBack, enter, beat} from '../anim';
import {Footnote, Kicker, Panel} from '../components';

const GAPS = [
  {no: '01', title: '涨落谱未给定', body: 'ρᵢ(m) 尚未给出；谱统计不能由 C₄ 单独得到。', color: C.orange},
  {no: '02', title: '阈值与核未数值化', body: '阈值 f₀、增殖率、平均化核与相变核仍待给。', color: C.blue},
  {no: '03', title: '4+1 与能动张量未闭合', body: '4+1 约化与张量—能动张量焊接未闭合；Z15–Z20 另列新桥。', color: C.teal},
  {no: '04', title: '还不能宣布推出', body: '尚不能宣布推出 A₄ 相变或质子质量半径；SU(5) 读法与质数化未闭合。', color: C.violet},
];

// 13 · 形式化与缺口（630–645 s，15 s）
export const FormalScene = ({frame}) => {
  const f = frame;
  const phaseA = beat(f, 0, 400, 14, 18);
  const phaseB = beat(f, 388, 780, 18, 16);
  const phaseC = beat(f, 768, 910, 16, 1);
  const checkP = i => easeOutCubic(progress(f, 70 + i * 32, 120 + i * 32));

  return (
    <AbsoluteFill style={{fontFamily: FONT_ZH, color: C.ink}}>
      {/* A：Lean 静态骨架 */}
      <div style={{opacity: phaseA}}>
        <div style={{position: 'absolute', left: 104, top: 138, width: 1712}}>
          <Kicker color={C.teal} style={{marginBottom: 12}}>形式化 · 把话说到能检查</Kicker>
          <div style={{fontSize: 64, fontWeight: 700, lineHeight: 1.1, ...enter(f, 6, 24, 24)}}>
            静态骨架进 Lean，动态机制仍留在缺口。
          </div>
        </div>
        <Panel style={{left: 104, top: 320, width: 850, height: 500, padding: '32px 38px', borderTop: `9px solid ${C.teal}`}}>
          <div style={{fontFamily: FONT_MONO, fontSize: 27, color: C.teal, fontWeight: 700}}>CQMFormal / CausalString.lean</div>
          <div style={{fontSize: 29, color: C.ink2, marginTop: 12, marginBottom: 26}}>
            4+1 张量账目、通道零和空间与 N 阶—2 阶对应
          </div>
          {['无 sorry', '无 axiom（不作定义式证明）', '无 native_decide', '无 unsafe', '静态骨架与文档对账'].map((t, i) => {
            const p = checkP(i);
            return (
              <div key={t} style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 18, opacity: p, transform: `translateX(${(1 - p) * 20}px)`}}>
                <span style={{width: 36, height: 36, borderRadius: 99, background: C.teal, color: C.white, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 24}}>✓</span>
                <span style={{fontSize: 30}}>{t}</span>
              </div>
            );
          })}
        </Panel>
        <Panel style={{left: 986, top: 320, width: 830, height: 500, padding: '32px 38px', borderTop: `9px solid ${C.blue}`}}>
          <div style={{fontSize: 37, fontWeight: 700, marginBottom: 20}}>形式化通过 ≠ 理论封口</div>
          <div style={{fontSize: 28, color: C.ink2, lineHeight: 1.65}}>
            Lean 验的是静态代数恒等式与张量结构，不验相变机制、物理焊接或数值预言。
            因果偏序、代价桥、零点—根系、单形—LQG—GR 仍未被形式化证明。
          </div>
          <div style={{marginTop: 28, background: C.blueSoft, borderRadius: 16, padding: '20px 24px', fontFamily: FONT_MATH, fontSize: 33, color: C.blue}}>
            静态恒等 ✓ &nbsp;&nbsp;|&nbsp;&nbsp; 物理闭合 ✗
          </div>
        </Panel>
        <Footnote>
          CausalString 模块 · 覆盖边界见主文档 §7.1 · Lean 只保证已写下的静态命题，不把缺口变成已证
        </Footnote>
      </div>

      {/* B：四处缺口 + Z15–Z20 */}
      <div style={{opacity: phaseB}}>
        <div style={{position: 'absolute', left: 104, top: 138, width: 1712}}>
          <Kicker color={C.orange} style={{marginBottom: 12}}>缺口清单 · 留在明处</Kicker>
          <div style={{fontSize: 62, fontWeight: 700, lineHeight: 1.1}}>四处必须留下的缺口，外加六条新桥。</div>
        </div>
        {GAPS.map((g, i) => (
          <Panel
            key={g.no}
            style={{
              left: 104 + (i % 2) * 874,
              top: 300 + Math.floor(i / 2) * 250,
              width: 838,
              height: 220,
              padding: '22px 30px',
              borderTop: `8px solid ${g.color}`,
              ...enter(f, 396 + i * 26, 20, 22),
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8}}>
              <span style={{fontFamily: FONT_MONO, fontSize: 24, color: g.color, fontWeight: 700}}>{g.no}</span>
              <span style={{fontSize: 32, fontWeight: 700}}>{g.title}</span>
            </div>
            <div style={{fontSize: 25, color: C.ink2, lineHeight: 1.5}}>{g.body}</div>
          </Panel>
        ))}
        <div style={{position: 'absolute', left: 104, top: 820, width: 1712, ...enter(f, 560, 20, 18)}}>
          <div style={{background: C.orangeSoft, border: `2px solid ${C.orange}`, borderRadius: 16, padding: '18px 26px', fontSize: 27}}>
            <strong>新增：</strong>Z15 类因果集结构 · Z16 张量编码与动态站点 · Z17 零点—边界—根系 · Z18 L 函数零点读法 · Z19 单形—LQG—GR · Z20 同路判据
          </div>
        </div>
        <Footnote>
          四处旧缺口与 Z15–Z20 均在主文档保留 · 缺口不随动画制作而消失 · 不把构造当已证
        </Footnote>
      </div>

      {/* C：收束 */}
      <div style={{opacity: phaseC}}>
        <div style={{position: 'absolute', left: 104, top: 250, width: 1712, textAlign: 'center'}}>
          <Kicker color={C.teal} style={{justifyContent: 'center', marginBottom: 26}}>下一步</Kicker>
          <div style={{fontSize: 78, fontWeight: 700, lineHeight: 1.2}}>
            把缺口留在明处，<br />
            下一步才可计算。
          </div>
          <div style={{fontFamily: FONT_MATH, fontSize: 40, color: C.mute, marginTop: 38}}>
            构造 · 待推 · 缺口 · 外部对照
          </div>
        </div>
        <Footnote>
          形式化静态骨架已检查 · 动态机制、数值与物理预言仍待推 · 动画仅作传播，不替代理论文本
        </Footnote>
      </div>
    </AbsoluteFill>
  );
};