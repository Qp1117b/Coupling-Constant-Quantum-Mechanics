// 排版探针：node tools/probe.mjs <frames.json> <输出目录>
import path from 'path';
import fs from 'fs';
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';

const listFile = process.argv[2];
const outDir = process.argv[3] || '.tmp/probe';
// 可选第 4 参：只检查这些拍（逗号分隔的 id[bi] 或 id）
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
const rows = onlySet
  ? allRows.filter((r) => onlySet.has(`${r.id}[${r.bi}]`) || onlySet.has(r.id))
  : allRows;
fs.mkdirSync(outDir, {recursive: true});

const serveUrl = await bundle({
  entryPoint: path.resolve('src/probe.jsx'),
  outDir: path.resolve('.tmp/bundle-probe'),
});
const composition = await selectComposition({serveUrl, id: 'VibeProbe'});
const browser = await openBrowser('chrome');
const bad = [];
for (const row of rows) {
  const logs = [];
  const out = path.join(outDir, `f${String(row.settle).padStart(6, '0')}.jpg`);
  await renderStill({
    composition,
    serveUrl,
    frame: Math.min(row.settle, composition.durationInFrames - 1),
    output: out,
    imageFormat: 'jpeg',
    jpegQuality: 70,
    puppeteerInstance: browser,
    onBrowserLog: (l) => logs.push(l),
  });
  const line = logs.map((l) => l.text).find((t) => t && t.startsWith('PROBE:'));
  const fits = logs.map((l) => l.text).filter((t) => t && t.startsWith('FIT:'));
  if (fits.length) console.log('  ' + fits.join(' | '));
  let issues = [];
  if (line) {
    try {
      issues = JSON.parse(line.slice(6));
    } catch (e) {
      issues = [{k: 'parse-error', txt: line.slice(0, 120)}];
    }
  } else {
    issues = [{k: 'no-probe-log', txt: ''}];
  }
  if (issues.length) {
    bad.push({id: row.id, bi: row.bi, t: row.t, frame: row.settle, title: row.title, issues});
    console.log(`✗ ${row.id}[${row.bi}] ${row.t} @${row.settle} ${row.title || ''}`);
    issues.slice(0, 6).forEach((i) =>
      console.log(`    ${i.k}: "${i.txt}" rect=${JSON.stringify(i.r)}${i.box ? ' box=' + JSON.stringify(i.box) : ''}`)
    );
  }
}
await browser.close({silent: true});
fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(bad, null, 1));
console.log(`\n检查 ${rows.length} 拍，问题 ${bad.length} 拍`);
