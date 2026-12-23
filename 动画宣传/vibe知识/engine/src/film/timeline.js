import {BEAT_FRAMES} from '../theme';

// 把章节脚本展开成帧级场景表（全片唯一时间轴权威）
export const buildScenes = (chapters) => {
  const scenes = [];
  const chapterInfo = [];
  let f = 0;
  chapters.forEach((ch, ci) => {
    const start = f;
    ch.beats.forEach((b, bi) => {
      const dur = Math.round((b.d ?? 8) * BEAT_FRAMES);
      scenes.push({b, chapter: ch, ci, bi, from: f, dur, key: `${ch.id}-${bi}`});
      f += dur;
    });
    chapterInfo.push({id: ch.id, ci, from: start, frames: f - start, title: ch.title, part: ch.part});
  });
  return {scenes, total: f, chapterInfo};
};

export const chapterRange = (chapters, id) => {
  const {chapterInfo, total} = buildScenes(chapters);
  const c = chapterInfo.find((x) => x.id === id);
  return c ? {from: c.from, frames: c.frames, total} : {from: 0, frames: 0, total};
};
