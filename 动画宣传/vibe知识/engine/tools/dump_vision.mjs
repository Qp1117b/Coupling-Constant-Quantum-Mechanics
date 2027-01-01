// 《图景》时间轴导出：node tools/dump_vision.mjs
// 产出 .tmp/vision-timeline.json（供 audio.py）与 .tmp/vision-frames.json（供 stills/probe）
import fs from 'fs';
import path from 'path';

const src = fs.readFileSync(path.resolve('src/content/vision.js'), 'utf8');
fs.mkdirSync(path.resolve('.tmp'), {recursive: true});
const tmp = path.resolve('.tmp/vision-data.mjs');
fs.writeFileSync(tmp, src);
const {vision} = await import('file://' + tmp.replace(/\\/g, '/'));

const BEAT = 36;
const rows = [];
let f = 0;
for (const ch of vision) {
  ch.beats.forEach((b, i) => {
    const dur = Math.round((b.d ?? 8) * BEAT);
    rows.push({
      id: ch.id,
      part: ch.part,
      bi: i,
      t: b.t,
      sfx: b.sfx || b.t,
      from: f,
      dur,
      settle: f + Math.round(dur * 0.8),
      n: 3,
      title: (b.title || b.big || '').slice(0, 30),
    });
    f += dur;
  });
}
fs.writeFileSync('.tmp/vision-timeline.json', JSON.stringify({fps: 60, beatFrames: BEAT, total: f, beats: rows}));
fs.writeFileSync('.tmp/vision-frames.json', JSON.stringify(rows));
console.log('镜头数', rows.length, '总帧', f, '时长(s)', (f / 60).toFixed(1), '时长(min)', (f / 3600).toFixed(2));
rows.forEach((r) => console.log(`${String(r.from).padStart(6)} ${r.id.padEnd(14)} ${r.t.padEnd(12)} ${(r.dur / 60).toFixed(1).padStart(5)}s  ${r.title}`));
