import {interpolate, spring, Easing, random} from 'remotion';
import {EASE, SPRING} from '../theme';

export const CL = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};

// 线性进度 → 缓动进度
export const prog = (frame, start, dur, curve = EASE.out) =>
  interpolate(frame, [start, start + Math.max(1, dur)], [0, 1], {
    ...CL,
    easing: Easing.bezier(...curve),
  });

// 弹簧进度（用于有重量感的元素）
export const spr = (frame, fps, delay = 0, cfg = SPRING.smooth) =>
  spring({frame: frame - delay, fps, config: cfg, durationInFrames: undefined});

export const rise = (p, d = 26) => ({opacity: p, transform: `translateY(${(1 - p) * d}px)`});
export const fade = (p) => ({opacity: p});
export const pop = (p, from = 0.92) => ({
  opacity: Math.min(1, p * 1.4),
  transform: `scale(${from + (1 - from) * p})`,
});
export const wipe = (p) => ({clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`});
export const wipeY = (p) => ({clipPath: `inset(0 0 ${(1 - p) * 100}% 0)`});

// 确定性伪随机（同一 seed 全片一致）
export const rnd = (seed) => random(seed);

// 拍点：把帧号吸附到最近的拍
export const beatOf = (frame, beatFrames) => Math.floor(frame / beatFrames);
