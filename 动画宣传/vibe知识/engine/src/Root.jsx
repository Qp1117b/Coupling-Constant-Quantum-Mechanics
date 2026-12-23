import React from 'react';
import {Composition} from 'remotion';
import {W, H, FPS} from './theme';
import {Film, filmTotal} from './film/Film';
import {Vision, visionTotal} from './film/Vision';
import {chapters} from './content/script';
import {vision} from './content/vision';

export const Root = () => {
  const total = filmTotal(chapters);
  const vtotal = visionTotal(vision);
  return (
    <>
      <Composition
        id="Vision"
        component={Vision}
        durationInFrames={vtotal}
        fps={FPS}
        width={W}
        height={H}
        defaultProps={{chapters: vision, only: null}}
      />
      {vision.map((ch) => (
        <Composition
          key={`v-${ch.id}`}
          id={`Vis-${ch.id}`}
          component={Vision}
          durationInFrames={visionTotal([ch])}
          fps={FPS}
          width={W}
          height={H}
          defaultProps={{chapters: vision, only: ch.id}}
        />
      ))}
      <Composition
        id="Vibe"
        component={Film}
        durationInFrames={total}
        fps={FPS}
        width={W}
        height={H}
        defaultProps={{chapters, only: null}}
      />
      {chapters.map((ch) => (
        <Composition
          key={ch.id}
          id={`Ch-${ch.id}`}
          component={Film}
          durationInFrames={filmTotal([ch])}
          fps={FPS}
          width={W}
          height={H}
          defaultProps={{chapters, only: ch.id}}
        />
      ))}
    </>
  );
};
