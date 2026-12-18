import React from 'react';
import {Composition} from 'remotion';
import {BiliPromo, BILI_META} from './bili/BiliPromo';

export const RemotionRoot = () => (
  <Composition
    id={BILI_META.id}
    component={BILI_META.component}
    durationInFrames={BILI_META.durationInFrames}
    fps={BILI_META.fps}
    width={BILI_META.width}
    height={BILI_META.height}
  />
);