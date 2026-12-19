// 批量静帧：node tools/stills.mjs <帧号,帧号,...> <输出目录> [compositionId]
import path from 'path';
import fs from 'fs';
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';

const frames = (process.argv[2] || '0').split(',').map((s) => parseInt(s, 10));
const outDir = process.argv[3] || '.tmp/stills';
const compId = process.argv[4] || 'Vibe';

fs.mkdirSync(outDir, {recursive: true});

const serveUrl = await bundle({
  entryPoint: path.resolve('src/index.js'),
  outDir: path.resolve('.tmp/bundle'),
});
const composition = await selectComposition({serveUrl, id: compId});
const browser = await openBrowser('chrome');
for (const fr of frames) {
  const out = path.join(outDir, `f${String(fr).padStart(6, '0')}.jpg`);
  await renderStill({
    composition,
    serveUrl,
    frame: Math.min(fr, composition.durationInFrames - 1),
    output: out,
    imageFormat: 'jpeg',
    jpegQuality: 90,
    puppeteerInstance: browser,
  });
  console.log(out);
}
await browser.close({silent: true});
