// BiliPromo 关键帧定格探测：一次打包、多帧输出 PNG。
// 用法： TIMES="2,20,32,50,75,100,115,140,165,185,205,230,260,285,330,355,400,430,465,500,525,575,600,640,690,715,740,765,805,835,855,880,892" node tools/bili_probe.mjs
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {bundle} from '@remotion/bundler';
import {getCompositions, renderStill} from '@remotion/renderer';

const ROOT = path.resolve(import.meta.dirname, '..');
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const OUT = path.join(ROOT, 'out', 'bili-probe');
const TIMES = (process.env.TIMES || '2,20,32,50,75,100,115,140,165,185,205,230,260,285,330,355,400,430,465,500,525,575,600,640,690,715,740,765,805,835,855,880,892')
  .split(',')
  .map(s => Number(s.trim()))
  .filter(n => !Number.isNaN(n));

fs.mkdirSync(OUT, {recursive: true});

const serveUrl = await bundle({
  entryPoint: path.join(ROOT, 'src', 'index.js'),
  outDir: path.join(ROOT, 'out', '.bundle-bili'),
  publicDir: path.join(ROOT, 'public'),
  onProgress: p => {
    if (p === 100) console.log('bundle 100%');
  },
});
console.log('bundled at', serveUrl);

const comps = await getCompositions(serveUrl, {browserExecutable: EDGE});
const comp = comps.find(c => c.id === 'BiliPromo');
if (!comp) throw new Error('BiliPromo composition not found');
console.log('composition', comp.id, comp.durationInFrames, 'frames', comp.width + 'x' + comp.height, comp.fps + 'fps');

for (const t of TIMES) {
  const file = path.join(OUT, 't' + String(t).padStart(5, '0') + '.png');
  await renderStill({
    composition: comp,
    serveUrl,
    output: file,
    frame: Math.round(t * comp.fps),
    imageFormat: 'png',
    browserExecutable: EDGE,
    overwrite: true,
    logLevel: 'error',
  });
  console.log('t=' + t, fs.statSync(file).size, 'bytes');
}

if (process.env.DET) {
  const hashes = [];
  for (const [i, sec] of [102, 15, 102].entries()) {
    const file = path.join(OUT, 'det_' + i + '.png');
    await renderStill({
      composition: comp,
      serveUrl,
      output: file,
      frame: sec * 60,
      imageFormat: 'png',
      browserExecutable: EDGE,
      overwrite: true,
      logLevel: 'error',
    });
    hashes.push(crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'));
  }
  const same = hashes[0] === hashes[2];
  console.log('DETERMINISM 102->15->102:', same ? 'IDENTICAL' : 'DIFFERENT');
  if (!same) process.exitCode = 1;
}
console.log('BILI_PROBE_OK');
