// 《节点弦》排版探针：node tools/nsprobe.mjs <frames.json> <输出目录> [only]
import path from 'path';
import fs from 'fs';
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';

const listFile = process.argv[2];
const outDir = process.argv[3] || '.tmp/ns-probe';
const onlyArg = process.argv[4] || '';
const onlySet = onlyArg
  ? new Set(
      onlyArg
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    )
  : null;
const allRows = JSON.parse(fs.readFileSync(listFile, 'utf8'));
const rows = onlySet ? allRows.filter((r) => onlySet.has(r.t)) : allRows;
fs.mkdirSync(outDir, {recursive: true});

const serveUrl = await bundle({
  entryPoint: path.resolve('src/nsprobe.jsx'),
  outDir: path.resolve('.tmp/bundle-nsprobe'),
});
const composition = await selectComposition({serveUrl, id: 'NsProbe'});
const browser = await openBrowser('chrome');
const bad = [];
for (const row of rows) {
  const logs = [];
  // 取镜头末段（全部元素已展开、尚未开始淡出）作为核验帧
  const frame = Math.min(row.from + row.dur - 30, composition.durationInFrames - 1);
  const out = path.join(outDir, `f${String(frame).padStart(6, '0')}.jpg`);
  await renderStill({
    composition,
    serveUrl,
    frame,
    output: out,
    imageFormat: 'jpeg',
    jpegQuality: 70,
    puppeteerInstance: browser,
    onBrowserLog: (l) => logs.push(l),
  });
  const line = logs.map((l) => l.text).find((t) => t && t.startsWith('PROBE:'));
  let issues = [];
  if (line) {
    try {
      issues = JSON.parse(line.slice(6));
    } catch (e) {
      issues = [{k: 'parse-error', txt: line.slice(0, 160)}];
    }
  } else {
    issues = [{k: 'no-probe-log', txt: ''}];
  }
  if (issues.length) {
    bad.push({t: row.t, frame, title: row.title, issues});
    console.log(`✗ ${row.t} @${frame} ${row.title || ''}（${issues.length}）`);
    issues.slice(0, 10).forEach((i) => console.log(`    ${i.k}: "${i.txt}" rect=${JSON.stringify(i.r)}`));
  } else {
    console.log(`✓ ${row.t} @${frame} ${row.title || ''}`);
  }
}
await browser.close({silent: true});
fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(bad, null, 1));
console.log(`\n检查 ${rows.length} 镜，问题 ${bad.length} 镜`);
