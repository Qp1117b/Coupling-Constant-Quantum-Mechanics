import React, {useMemo} from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {PART} from '../theme';
import {Stage, Chrome} from '../kit/Stage';
import {Assets} from '../lib/tex';
import {Beat} from './Beat';
import {buildScenes} from './timeline';

export const Film = ({chapters, only}) => {
  const frame = useCurrentFrame();
  const {scenes, total} = useMemo(() => buildScenes(chapters), [chapters]);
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
  const meta = {
    part: cur.chapter.part,
    partLabel: cur.chapter.partLabel || cur.chapter.part,
    chapterTitle: cur.chapter.label || cur.chapter.title,
    ladder: cur.chapter.ladder || null,
  };
  return (
    <AbsoluteFill style={{background: '#060912'}}>
      <Assets />
      <Stage accent={accent} frame={frame}>
        {sel.map((s) => (
          <Sequence key={s.key} from={s.from - base} durationInFrames={s.dur} name={s.key}>
            <Beat b={s.b} d={s.dur} accent={PART[s.chapter.part] || PART.发生学} />
          </Sequence>
        ))}
      </Stage>
      <Chrome meta={meta} progress={(local - base) / localTotal} frame={frame} />
    </AbsoluteFill>
  );
};

export const filmTotal = (chapters) => buildScenes(chapters).total;
