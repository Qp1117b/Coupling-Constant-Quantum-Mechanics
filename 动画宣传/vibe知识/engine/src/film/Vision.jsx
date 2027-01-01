// 《图景》成片：全幅动画 + 常驻图景角标；文字只有短标题、一行短句与状态角标。
import React, {useMemo} from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {PART} from '../theme';
import {Stage} from '../kit/Stage';
import {VISION_MAP, VisionChrome} from '../kit/cine';
import {MAP_A} from '../kit/cine2a';
import {MAP_B} from '../kit/cine2b';
import {Assets} from '../lib/tex';
import {buildScenes} from './timeline';

const SCENE_MAP = {...VISION_MAP, ...MAP_A, ...MAP_B};

const CineBeat = ({b, d, accent}) => {
  const f = useCurrentFrame();
  const Cmp = SCENE_MAP[b.t] || SCENE_MAP.close;
  return <Cmp b={b} f={f} d={d} accent={accent} />;
};

export const Vision = ({chapters, only}) => {
  const frame = useCurrentFrame();
  const {scenes} = useMemo(() => buildScenes(chapters), [chapters]);
  const sel = useMemo(
    () => (only ? scenes.filter((s) => s.chapter.id === only) : scenes),
    [scenes, only]
  );
  if (!sel.length) return <AbsoluteFill style={{background: '#060912'}} />;
  const base = sel[0].from;
  const localTotal = sel.reduce((a, s) => a + s.dur, 0);
  const local = frame + base;
  const cur = scenes.find((s) => local >= s.from && local < s.from + s.dur) || sel[sel.length - 1];
  const accent = PART[cur.chapter.part] || PART.发生学;
  const meta = {part: cur.chapter.part, partLabel: cur.chapter.partLabel || cur.chapter.part};
  return (
    <AbsoluteFill style={{background: '#060912'}}>
      <Assets />
      <Stage accent={accent} frame={frame}>
        {sel.map((s) => (
          <Sequence key={s.key} from={s.from - base} durationInFrames={s.dur} name={s.key}>
            <CineBeat b={s.b} d={s.dur} accent={PART[s.chapter.part] || PART.发生学} />
          </Sequence>
        ))}
      </Stage>
      <VisionChrome meta={meta} progress={(local - base) / localTotal} frame={frame} />
    </AbsoluteFill>
  );
};

export const visionTotal = (chapters) => buildScenes(chapters).total;
