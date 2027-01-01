// 《节点弦》宣传片 · 分段渲染（固定 1 分钟一段，增量）
// 用法：
//   node tools/ns_segments.mjs            # 增量渲染缺失或过期的分段
//   node tools/ns_segments.mjs --only 1   # 只渲染第 1 段（0 起）
//   node tools/ns_segments.mjs --force    # 全量重建
//   node tools/ns_segments.mjs --list     # 只列出分段与缓存状态
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';

const ROOT = path.resolve('.');
const OUT_DIR = path.resolve('../输出/ns-segs');
const MANIFEST = path.join(OUT_DIR, 'manifest.json');
const TMP_DIR = path.resolve('../.tmp/render-temp');
const SEG_FRAMES = 3600; // 60 s × 60 fps
const COMP_ID = 'NodeString';

// 临时目录一律落 D 盘
fs.mkdirSync(TMP_DIR, {recursive: true});
process.env.TMPDIR = TMP_DIR;
process.env.TMP = TMP_DIR;
process.env.TEMP = TMP_DIR;

const args = process.argv.slice(2);
const hasFlag = (f) => args.includes(f);
const onlyArg = args.indexOf('--only') >= 0 ? parseInt(args[args.indexOf('--only') + 1], 10) : null;
const force = hasFlag('--force');
const listOnly = hasFlag('--list');

// 镜头 id → 场景源文件
const SCENE_FILE = {
  hook: 'scenes1.jsx', hook2: 'scenes1.jsx', def: 'scenes1.jsx', edges: 'scenes1.jsx', conj: 'scenes1.jsx',
  spectra: 'scenes1.jsx', proper: 'scenes1.jsx', survive: 'scenes1.jsx', state: 'scenes1.jsx',
  event: 'scenes2.jsx', tendency: 'scenes2.jsx', produce: 'scenes2.jsx', prolif: 'scenes2.jsx',
  connect: 'scenes2.jsx', update: 'scenes2.jsx', kernel: 'scenes2.jsx',
  ledger: 'scenes3.jsx', decomp: 'scenes3.jsx', tensor: 'scenes3.jsx', r2: 'scenes3.jsx',
  holonomy: 'scenes3.jsx', monotone: 'scenes3.jsx',
  profit: 'scenes4.jsx', chain: 'scenes4.jsx', expand: 'scenes4.jsx', average: 'scenes4.jsx',
  crisis: 'scenes4.jsx', phase: 'scenes4.jsx', gaps: 'scenes4.jsx', close: 'scenes4.jsx',
};
const CORE_FILES = [
  'src/nsfilm/kit.jsx',
  'src/nsfilm/stage.jsx',
  'src/nsfilm/NsFilm.jsx',
  'src/nsfilm/scenes/index.js',
  'src/content/ns.js',
  'src/theme.js',
  'src/lib/tex.jsx',
  'src/lib/anim.js',
  'src/kit/cine2base.jsx',
  'src/Root.jsx',
  'src/index.js',
];

const sha = (files) => {
  const h = crypto.createHash('sha1');
  files
    .map((f) => path.resolve(ROOT, f))
    .filter((p) => fs.existsSync(p))
    .sort()
    .forEach((p) => {
      h.update(p);
      h.update(fs.readFileSync(p));
    });
  return h.digest('hex').slice(0, 16);
};

const timeline = JSON.parse(fs.readFileSync(path.resolve('.tmp/ns-timeline.json'), 'utf8'));
const total = timeline.total;
const nSeg = Math.ceil(total / SEG_FRAMES);
const beats = timeline.beats;

const segs = [];
for (let i = 0; i < nSeg; i++) {
  const from = i * SEG_FRAMES;
  const to = Math.min((i + 1) * SEG_FRAMES, total) - 1;
  const hit = beats.filter((b) => b.from <= to && b.from + b.dur - 1 >= from);
  const files = new Set(CORE_FILES);
  hit.forEach((b) => {
    const f = SCENE_FILE[b.t];
    if (f) files.add(`src/nsfilm/${f}`);
  });
  segs.push({i, from, to, frames: to - from + 1, hash: sha([...files]), scenes: hit.map((b) => b.t)});
}

fs.mkdirSync(OUT_DIR, {recursive: true});
let manifest = {comp: COMP_ID, total, segFrames: SEG_FRAMES, segments: []};
if (fs.existsSync(MANIFEST)) {
  try {
    manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
  } catch (e) {
    manifest = {comp: COMP_ID, total, segFrames: SEG_FRAMES, segments: []};
  }
}
const old = new Map((manifest.segments || []).map((s) => [s.i, s]));

const status = segs.map((s) => {
  const file = path.join(OUT_DIR, `seg-${String(s.i).padStart(2, '0')}.mp4`);
  const o = old.get(s.i);
  const fresh = !force && o && o.hash === s.hash && fs.existsSync(file);
  return {...s, file, fresh};
});

console.log(`总帧 ${total}（${(total / 60).toFixed(1)} s），分段 ${nSeg} 段，每段 ${SEG_FRAMES} 帧`);
status.forEach((s) => {
  console.log(
    `  seg-${String(s.i).padStart(2, '0')}  帧 ${s.from}-${s.to}（${s.frames}）  ${s.fresh ? '缓存有效' : '需渲染'}  hash=${s.hash}  镜头=${s.scenes.join(',')}`
  );
});

if (listOnly) process.exit(0);

const todo = status.filter((s) => !s.fresh && (onlyArg === null || s.i === onlyArg));
if (!todo.length) {
  console.log('无分段需要渲染。');
} else {
  const {bundle} = await import('@remotion/bundler');
  const {renderMedia, selectComposition} = await import('@remotion/renderer');
  const serveUrl = await bundle({
    entryPoint: path.resolve('src/index.js'),
    outDir: path.resolve('.tmp/bundle'),
  });
  const composition = await selectComposition({serveUrl, id: COMP_ID});
  for (const s of todo) {
    const t0 = Date.now();
    console.log(`渲染 seg-${String(s.i).padStart(2, '0')} …`);
    await renderMedia({
      composition,
      serveUrl,
      codec: 'h264',
      outputLocation: s.file,
      frameRange: [s.from, s.to],
      concurrency: 16,
      crf: 17,
      pixelFormat: 'yuv420p',
      muted: true,
      chromiumOptions: {gl: 'angle'},
      onProgress: ({renderedFrames, encodedFrames}) => {
        if (renderedFrames % 600 === 0) console.log(`   已渲染 ${renderedFrames} 帧 / 已编码 ${encodedFrames}`);
      },
    });
    const sec = ((Date.now() - t0) / 1000).toFixed(1);
    console.log(`完成 seg-${String(s.i).padStart(2, '0')}，用时 ${sec}s → ${s.file}`);
    manifest.segments = status.map((x) => ({
      i: x.i,
      from: x.from,
      to: x.to,
      frames: x.frames,
      hash: x.hash,
      file: path.basename(x.file),
      renderedAt: x.i === s.i ? new Date().toISOString() : (old.get(x.i) || {}).renderedAt || null,
    }));
    manifest.comp = COMP_ID;
    manifest.total = total;
    manifest.segFrames = SEG_FRAMES;
    fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1));
  }
}
console.log('分段渲染结束。');
