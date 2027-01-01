// 《节点弦》宣传片 · 合成与镜头调度
import React, {useMemo} from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {C} from '../theme';
import {Assets} from '../lib/tex';
import {buildScenes} from '../film/timeline';
import {NsStage, NsChrome, Sweep, ACC, mix} from './stage';
import {SCENES} from './scenes';
import {clamp, sm} from './kit';

const NsBeat = ({b, d, accent}) => {
  const f = useCurrentFrame();
  const Cmp = SCENES[b.t];
  if (!Cmp) return null;
  return <Cmp b={b} f={f} d={d} accent={accent} />;
};

export const NsFilm = ({chapters, only}) => {
  const frame = useCurrentFrame();
  const {scenes, total} = useMemo(() => buildScenes(chapters), [chapters]);
  const sel = useMemo(() => (only ? scenes.filter((s) => s.chapter.id === only) : scenes), [scenes, only]);
  if (!sel.length) return <AbsoluteFill style={{background: '#05070F'}} />;
  const base = sel[0].from;
  const localTotal = sel.reduce((a, s) => a + s.dur, 0);
  const local = frame + base;
  const cur = scenes.find((s) => local >= s.from && local < s.from + s.dur) || sel[sel.length - 1];
  const ci = cur.ci;
  const accNow = ACC[cur.chapter.part] || C.gold;
  const prevScene = scenes.filter((s) => s.ci === ci - 1).pop();
  const accPrev = prevScene ? ACC[prevScene.chapter.part] || C.gold : accNow;
  const chStart = scenes.find((s) => s.ci === ci).from;
  const accent = mix(accPrev, accNow, sm(clamp((local - chStart) / 48)));
  const meta = {
    part: cur.chapter.part,
    chapter: cur.chapter.label || cur.chapter.title,
    idx: scenes.indexOf(cur),
    total: scenes.length,
    accent,
  };
  const boundaries = useMemo(() => scenes.slice(1).map((s) => s.from - base), [scenes, base]);
  return (
    <AbsoluteFill style={{background: '#05070F'}}>
      <Assets />
      <NsStage accent={accent} frame={frame} />
      {sel.map((s) => (
        <Sequence key={s.key} from={s.from - base} durationInFrames={s.dur} name={s.key}>
          <NsBeat b={s.b} d={s.dur} accent={ACC[s.chapter.part] || C.gold} />
        </Sequence>
      ))}
      <Sweep frame={frame} boundaries={boundaries} accent={accent} />
      <NsChrome meta={meta} progress={(local - base) / localTotal} frame={frame} />
    </AbsoluteFill>
  );
};

export const nsTotal = (chapters) => buildScenes(chapters).total;
