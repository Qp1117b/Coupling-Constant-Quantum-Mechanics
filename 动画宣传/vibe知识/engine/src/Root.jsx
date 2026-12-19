import React from 'react';
import {Composition} from 'remotion';
import {W, H, FPS} from './theme';
import {Film, filmTotal} from './film/Film';
import {chapters} from './content/script';

export const Root = () => {
  const total = filmTotal(chapters);
  return (
    <>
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
