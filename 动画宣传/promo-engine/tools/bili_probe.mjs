// BiliPromo 关键帧定格探测：一次打包、多帧输出 PNG。
// 用法： TIMES="1,6,15,28,42,57,74,88,102,116,132,150,163,170,175,180,190,196,204,210,216,225,234,240,250,260,268,276,285,295,305,315,322,330,336,342,348,357,364,372,380,385,392,398,405,409,412" node tools/bili_probe.mjs
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {bundle} from '@remotion/bundler';
import {getCompositions, renderStill} from '@remotion/renderer';

const ROOT = path.resolve(import.meta.dirname, '..');
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const OUT = path.join(ROOT, 'out', 'bili-probe');
const TIMES = (process.env.TIMES || '2,10,28,40,52,62,72,90,104,118,134,150,168,186,204,216,232,248,266,278,292,302,318,332,346,360,376,388,402,414,426,438,452,468,486,500,520,538,552,560,570,582,594,606,618,628,642,652,658')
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
