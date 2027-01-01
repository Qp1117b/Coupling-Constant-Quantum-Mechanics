// BiliPromo 分钟分段增量渲染 / 拼接流水线。
//
// 项目渲染单位固定为 1 分钟（60 秒）：主片按顺序切成 ceil(TOTAL_SECONDS / 60) 段，
// 每段缓存后只重渲受改动影响的分段，其余分段直接复用，最后用 ffmpeg concat 拼接并无损封装配乐。
// 以后新增章节、延长总时长或新做动画，都按同一 1 分钟单位纳入分段渲染（见 动画宣传/AGENTS.md）。
//
// 用法：
//   node tools/bili_segments.mjs                    # 渲染过期分段 + 拼接成片
//   node tools/bili_segments.mjs --only 5,8-10     # 只重渲指定分钟（1 起）并拼接
//   node tools/bili_segments.mjs --force            # 全部重渲
//   node tools/bili_segments.mjs --list             # 只看各分钟缓存状态
//   node tools/bili_segments.mjs --no-assemble      # 只渲染，不拼接
//   node tools/bili_segments.mjs --assemble-only    # 只拼接现有分段
//
// 可选参数：--jobs N（并行分段数，默认 2）、--concurrency N（单分段 Remotion 并发，默认 2）、
//           --allow-stale（允许拼接过期分段）、--verify（拼接后跑 bili_verify.py）、
//           --publish（验收/拼接后复制到 ../输出/）。
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {spawn, spawnSync} from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC = path.join(ROOT, 'src');
const OUT = path.join(ROOT, 'out');
const SEG_DIR = path.join(OUT, 'segments');
const LOG_DIR = path.join(SEG_DIR, 'logs');
const TMP_DIR = path.join(OUT, '.render-tmp');
const MANIFEST_FILE = path.join(SEG_DIR, 'manifest.json');
const CONCAT_FILE = path.join(SEG_DIR, 'concat.txt');
const FINAL_FILE = path.join(OUT, 'bili-promo-1080p60.mp4');
const AUDIO_FILE = path.join(ROOT, 'public', 'bili-music.wav');
const REMOTION_CLI = path.join(ROOT, 'node_modules', '@remotion', 'cli', 'remotion-cli.js');
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const FFPROBE = path.join(ROOT, 'node_modules', '@remotion', 'compositor-win32-x64-msvc', 'ffprobe.exe');

const THEME_FILE = path.join(SRC, 'bili', 'theme.js');
const themeText = fs.readFileSync(THEME_FILE, 'utf8');
const themeNumber = name => {
  const m = themeText.match(new RegExp(`export\\s+const\\s+${name}\\s*=\\s*([\\d.]+)`));
  if (!m) throw new Error(`theme.js 缺少 ${name}`);
  return Number(m[1]);
};

// 渲染单位：固定 1 分钟（60 秒）——项目约定，不得改小或绕过（见 动画宣传/AGENTS.md）
const SEGMENT_SECONDS = 60;
const FPS = themeNumber('FPS');
const WIDTH = themeNumber('W');
const HEIGHT = themeNumber('H');
const TOTAL_SECONDS = themeNumber('TOTAL_SECONDS');
const TOTAL_FRAMES = TOTAL_SECONDS * FPS;
const SEGMENT_FRAMES = SEGMENT_SECONDS * FPS;
const SEGMENT_COUNT = Math.ceil(TOTAL_FRAMES / SEGMENT_FRAMES);
const RENDER_VERSION = 1;
const DEFAULT_JOBS = 2;
const DEFAULT_CONCURRENCY = 2;
const RENDER_OPTS = {
  codec: 'h264',
  crf: 16,
  colorSpace: 'bt709',
  imageFormat: 'jpeg',
  jpegQuality: 95,
};

// ---------- 参数解析 ----------
const argv = process.argv.slice(2);
const opts = {
  only: null,
  force: false,
  jobs: DEFAULT_JOBS,
  concurrency: DEFAULT_CONCURRENCY,
  noAssemble: false,
  assembleOnly: false,
  list: false,
  allowStale: false,
  verify: false,
  publish: false,
};
const parseMinutes = spec => {
  const set = new Set();
  for (const part of spec.split(',').map(s => s.trim()).filter(Boolean)) {
    const m = part.match(/^(\d+)(?:-(\d+))?$/);
    if (!m) throw new Error(`分钟范围写法不对：${part}`);
    const a = Number(m[1]);
    const b = m[2] ? Number(m[2]) : a;
    if (a < 1 || b > SEGMENT_COUNT || a > b) throw new Error(`分钟范围越界：${part}（应为 1-${SEGMENT_COUNT}）`);
    for (let i = a; i <= b; i++) set.add(i);
  }
  return set;
};
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  const need = () => {
    if (i + 1 >= argv.length) throw new Error(`${a} 缺参数`);
    return argv[++i];
  };
  if (a === '--only') opts.only = parseMinutes(need());
  else if (a === '--force') opts.force = true;
  else if (a === '--jobs') opts.jobs = Math.max(1, Number(need()) || 1);
  else if (a === '--concurrency') opts.concurrency = Math.max(1, Number(need()) || 1);
  else if (a === '--no-assemble') opts.noAssemble = true;
  else if (a === '--assemble-only') opts.assembleOnly = true;
  else if (a === '--list') opts.list = true;
  else if (a === '--allow-stale') opts.allowStale = true;
  else if (a === '--verify') opts.verify = true;
  else if (a === '--publish') opts.publish = true;
  else if (a === '--help' || a === '-h') {
    console.log(fs.readFileSync(import.meta.filename, 'utf8').split('\n').slice(0, 18).join('\n'));
    process.exit(0);
  } else throw new Error(`未知参数：${a}`);
}
if (opts.noAssemble && opts.assembleOnly) throw new Error('--no-assemble 与 --assemble-only 不能同时使用');

fs.mkdirSync(SEG_DIR, {recursive: true});
fs.mkdirSync(LOG_DIR, {recursive: true});
fs.mkdirSync(TMP_DIR, {recursive: true});

// ---------- 源文件依赖图 ----------
const listSrcFiles = dir =>
  fs.readdirSync(dir, {withFileTypes: true}).flatMap(d => {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) return listSrcFiles(p);
    return /\.(js|jsx)$/.test(d.name) ? [p] : [];
  });

const allSrcFiles = listSrcFiles(SRC);
const rel = p => path.relative(ROOT, p).replaceAll('\\', '/');

const parseImports = file => {
  const text = fs.readFileSync(file, 'utf8');
  const specs = [];
  const re = /(?:from\s*|import\s*\(\s*|import\s+)['"]([^'"]+)['"]/g;
  let m;
  while ((m = re.exec(text))) if (m[1].startsWith('.')) specs.push(m[1]);
  return specs;
};

const resolveImport = (fromFile, spec) => {
  const base = path.resolve(path.dirname(fromFile), spec);
  const cands = [base, `${base}.js`, `${base}.jsx`, path.join(base, 'index.js'), path.join(base, 'index.jsx')];
  for (const c of cands) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return null;
};

const fileClosure = roots => {
  const seen = new Set();
  const stack = [...roots];
  while (stack.length) {
    const f = stack.pop();
    if (!f || seen.has(f)) continue;
    seen.add(f);
    for (const spec of parseImports(f)) {
      const r = resolveImport(f, spec);
      if (r && !seen.has(r)) stack.push(r);
    }
  }
  return [...seen];
};

// 从 theme.js 读章节区间
const chapters = [...themeText.matchAll(/\{id:\s*'([^']+)',\s*start:\s*([\d.]+),\s*end:\s*([\d.]+)/g)].map(m => ({
  id: m[1],
  start: Number(m[2]),
  end: Number(m[3]),
}));
if (!chapters.length) throw new Error('未能从 theme.js 解析 CHAPTERS');

// 从 BiliPromo.jsx 读 章节 id -> 场景模块
const biliFile = path.join(SRC, 'bili', 'BiliPromo.jsx');
const biliText = fs.readFileSync(biliFile, 'utf8');
const importedScenes = {};
for (const m of biliText.matchAll(/import\s*\{([^}]+)\}\s*from\s*['"](\.\/scenes\/[^'"]+)['"]/g)) {
  const spec = m[2];
  for (const name of m[1].split(',').map(s => s.trim()).filter(Boolean)) importedScenes[name] = resolveImport(biliFile, spec);
}
const sceneBlock = biliText.match(/const SCENES\s*=\s*\{([\s\S]*?)\};/);
if (!sceneBlock) throw new Error('未能从 BiliPromo.jsx 解析 SCENES');
const sceneFileByChapter = {};
for (const m of sceneBlock[1].matchAll(/(\w+)\s*:\s*(\w+)/g)) {
  if (importedScenes[m[2]]) sceneFileByChapter[m[1]] = importedScenes[m[2]];
}
const chapterClosure = {};
for (const ch of chapters) {
  const f = sceneFileByChapter[ch.id];
  if (!f) throw new Error(`章节 ${ch.id} 没找到场景文件`);
  chapterClosure[ch.id] = fileClosure([f]);
}

// 共享层：改这些文件会让所有分段重渲
const sharedFiles = [
  path.join(SRC, 'index.js'),
  path.join(SRC, 'Root.jsx'),
  path.join(SRC, 'bili', 'BiliPromo.jsx'),
  path.join(SRC, 'bili', 'theme.js'),
  path.join(SRC, 'bili', 'components.jsx'),
  path.join(SRC, 'bili', 'vibe.jsx'),
  path.join(SRC, 'bili', 'anim.js'),
].filter(p => fs.existsSync(p));

// ---------- 分段描述 ----------
const segments = [];
for (let i = 0; i < SEGMENT_COUNT; i++) {
  const startFrame = i * SEGMENT_FRAMES;
  const endFrame = Math.min(startFrame + SEGMENT_FRAMES - 1, TOTAL_FRAMES - 1);
  const frames = endFrame - startFrame + 1;
  const startSec = startFrame / FPS;
  const endSec = (endFrame + 1) / FPS;
  const segChapters = chapters.filter(ch => ch.end > startSec && ch.start < endSec);
  const relevant = new Set(sharedFiles);
  for (const ch of segChapters) for (const f of chapterClosure[ch.id]) relevant.add(f);
  const h = crypto.createHash('sha256');
  h.update(`v${RENDER_VERSION}|${startFrame}|${endFrame}|${frames}|${FPS}|${WIDTH}|${HEIGHT}|${JSON.stringify(RENDER_OPTS)}`);
  for (const f of [...relevant].sort((a, b) => rel(a).localeCompare(rel(b)))) {
    h.update(`\0${rel(f)}\0`);
    h.update(fs.readFileSync(f));
  }
  const num = String(i + 1).padStart(2, '0');
  segments.push({
    index: i + 1,
    num,
    startFrame,
    endFrame,
    frames,
    startSec,
    endSec,
    chapters: segChapters.map(c => c.id),
    hash: h.digest('hex'),
    file: `seg-${num}.mp4`,
    path: path.join(SEG_DIR, `seg-${num}.mp4`),
  });
}

// ---------- manifest ----------
const loadManifest = () => {
  if (!fs.existsSync(MANIFEST_FILE)) return {version: RENDER_VERSION, segments: {}};
  try {
    const m = JSON.parse(fs.readFileSync(MANIFEST_FILE, 'utf8'));
    if (m.version !== RENDER_VERSION) return {version: RENDER_VERSION, segments: {}};
    return m;
  } catch {
    return {version: RENDER_VERSION, segments: {}};
  }
};
const manifest = loadManifest();
const writeManifest = () => {
  const tmp = `${MANIFEST_FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(manifest, null, 2), 'utf8');
  fs.renameSync(tmp, MANIFEST_FILE);
};
const isCached = seg => {
  const e = manifest.segments[seg.num];
  if (!e || e.hash !== seg.hash || e.frames !== seg.frames) return false;
  if (!fs.existsSync(seg.path)) return false;
  if (typeof e.size === 'number' && fs.statSync(seg.path).size !== e.size) return false;
  return true;
};

const formatDuration = ms => {
  const s = Math.round(ms / 1000);
  const m = Math.floor(s / 60);
  return m ? `${m}m${String(s % 60).padStart(2, '0')}s` : `${s}s`;
};
const chapterLabel = seg => seg.chapters.join('/');

// ---------- --list ----------
if (opts.list) {
  console.log('分钟  帧区间          章节                         状态      大小       渲染时间');
  let cached = 0;
  for (const seg of segments) {
    const ok = isCached(seg);
    if (ok) cached++;
    const e = manifest.segments[seg.num];
    const size = ok ? `${(fs.statSync(seg.path).size / 1048576).toFixed(1)} MB` : '-';
    const at = ok && e.renderedAt ? new Date(e.renderedAt).toLocaleString('zh-CN', {hour12: false}).replaceAll('/', '-') : '-';
    console.log(
      `${String(seg.index).padStart(2, '0')}    ${String(seg.startFrame).padStart(5, '0')}-${String(seg.endFrame).padStart(5, '0')}   ${chapterLabel(seg).padEnd(28)} ${(ok ? '已缓存' : '需重渲').padEnd(8)} ${size.padStart(9)}  ${at}`,
    );
  }
  console.log(`\n共 ${segments.length} 段：已缓存 ${cached}，需重渲 ${segments.length - cached}`);
  process.exit(0);
}

// ---------- 渲染工具 ----------
const probeVideo = file => {
  if (!fs.existsSync(FFPROBE)) return null;
  const r = spawnSync(FFPROBE, ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=nb_frames,duration', '-of', 'default=nw=1', file], {encoding: 'utf8'});
  if (r.status !== 0) return null;
  const frames = Number((r.stdout.match(/nb_frames=(\d+)/) || [])[1] || NaN);
  return {frames};
};

const renderSegment = async seg => {
  const t0 = Date.now();
  const tmpOut = path.join(SEG_DIR, `seg-${seg.num}.rendering.mp4`);
  const logFile = path.join(LOG_DIR, `seg-${seg.num}.log`);
  const args = [
    REMOTION_CLI,
    'render',
    'src/index.js',
    'BiliPromo',
    tmpOut,
    `--frames=${seg.startFrame}-${seg.endFrame}`,
    '--muted',
    `--browser-executable=${EDGE}`,
    `--concurrency=${opts.concurrency}`,
    `--codec=${RENDER_OPTS.codec}`,
    `--crf=${RENDER_OPTS.crf}`,
    `--color-space=${RENDER_OPTS.colorSpace}`,
    `--image-format=${RENDER_OPTS.imageFormat}`,
    `--jpeg-quality=${RENDER_OPTS.jpegQuality}`,
    '--overwrite',
    '--log=error',
  ];
  const logFd = fs.openSync(logFile, 'w');
  try {
    const code = await new Promise((resolve, reject) => {
      const child = spawn(process.execPath, args, {
        cwd: ROOT,
        env: {...process.env, TEMP: TMP_DIR, TMP: TMP_DIR},
        stdio: ['ignore', logFd, logFd],
      });
      child.on('error', reject);
      child.on('close', resolve);
    });
    if (code !== 0) {
      const tail = fs.readFileSync(logFile, 'utf8').split('\n').slice(-12).join('\n').trim();
      throw new Error(`remotion 退出码 ${code}${tail ? `\n${tail}` : ''}`);
    }
    const probe = probeVideo(tmpOut);
    if (probe && Number.isFinite(probe.frames) && probe.frames !== seg.frames) {
      throw new Error(`帧数不符：实得 ${probe.frames}，应为 ${seg.frames}`);
    }
    fs.renameSync(tmpOut, seg.path);
    const stat = fs.statSync(seg.path);
    manifest.version = RENDER_VERSION;
    manifest.segments[seg.num] = {
      startFrame: seg.startFrame,
      endFrame: seg.endFrame,
      frames: seg.frames,
      file: seg.file,
      hash: seg.hash,
      size: stat.size,
      renderedAt: new Date().toISOString(),
      chapters: seg.chapters,
    };
    writeManifest();
    console.log(`[${seg.num}/${SEGMENT_COUNT}] 完成 ${formatDuration(Date.now() - t0)}  ${(stat.size / 1048576).toFixed(1)} MB  ${chapterLabel(seg)}`);
  } catch (err) {
    try {
      if (fs.existsSync(tmpOut)) fs.unlinkSync(tmpOut);
    } catch {}
    console.error(`[${seg.num}/${SEGMENT_COUNT}] 失败：${err.message}`);
    throw err;
  } finally {
    fs.closeSync(logFd);
  }
};

const runPool = async (items, limit, worker) => {
  const queue = [...items];
  const runners = Array.from({length: Math.min(limit, queue.length)}, async () => {
    while (queue.length) {
      const item = queue.shift();
      await worker(item);
    }
  });
  await Promise.all(runners);
};

// ---------- 选择要渲染的分段 ----------
if (!opts.assembleOnly) {
  let targets;
  if (opts.only) targets = segments.filter(s => opts.only.has(s.index));
  else targets = segments.filter(s => opts.force || !isCached(s));

  if (!targets.length) {
    console.log('所有分段都是最新的，无需渲染。');
  } else {
    console.log(`待渲染 ${targets.length} 段：${targets.map(s => s.num).join(' ')}（并行 ${opts.jobs}，单段并发 ${opts.concurrency}）`);
    const t0 = Date.now();
    let failed = null;
    try {
      await runPool(targets, opts.jobs, async seg => {
        console.log(`[${seg.num}/${SEGMENT_COUNT}] 开始 ${String(seg.startFrame)}-${String(seg.endFrame)}（${seg.startSec}s–${seg.endSec}s）`);
        await renderSegment(seg);
      });
    } catch (err) {
      failed = err;
    }
    if (failed) {
      console.error(`\n分段渲染中断：${failed.message}`);
      process.exit(1);
    }
    console.log(`渲染完成：${targets.length} 段，用时 ${formatDuration(Date.now() - t0)}`);
  }
}

// ---------- 拼接 + 混流 ----------
if (opts.noAssemble) process.exit(0);

const stale = segments.filter(s => !isCached(s));
if (stale.length) {
  const names = stale.map(s => s.num).join(' ');
  if (!opts.allowStale) {
    console.error(`以下分段缺失或已过期，先渲染再拼接：${names}`);
    process.exit(1);
  }
  console.warn(`警告：允许拼接过期分段：${names}`);
}
if (!fs.existsSync(AUDIO_FILE)) {
  console.error(`找不到配乐：${AUDIO_FILE}`);
  process.exit(1);
}

fs.writeFileSync(CONCAT_FILE, segments.map(s => `file '${s.file}'`).join('\n') + '\n', 'utf8');

const toWslPath = winPath => {
  const abs = path.resolve(winPath);
  const m = abs.match(/^([A-Za-z]):[\\/](.*)$/);
  if (!m) return abs.replaceAll('\\', '/');
  return `/mnt/${m[1].toLowerCase()}/${m[2].replaceAll('\\', '/')}`;
};
const shq = s => `'${s.replaceAll("'", "'\\''")}'`;
const wslCwd = toWslPath(ROOT);
const tmpFinalName = 'bili-promo-1080p60.tmp.mp4';
const bashCmd =
  `cd ${shq(wslCwd)} && ffmpeg -y -hide_banner -loglevel error ` +
  `-f concat -safe 0 -i out/segments/concat.txt -i public/bili-music.wav ` +
  `-map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 320k -ar 48000 -ac 2 ` +
  `-t ${TOTAL_SECONDS} -movflags +faststart out/${tmpFinalName} && ` +
  `mv -f out/${tmpFinalName} out/bili-promo-1080p60.mp4`;

const tAssemble = Date.now();
console.log(`拼接 ${SEGMENT_COUNT} 段（每段 ${SEGMENT_SECONDS}s）并封装配乐（WSL ffmpeg）……`);
const ff = spawnSync('wsl', ['-e', 'bash', '-lc', bashCmd], {encoding: 'utf8'});
if (ff.status !== 0) {
  const msg = `${ff.stderr || ''}${ff.stdout || ''}`.trim();
  console.error(`拼接失败（退出码 ${ff.status}）：${msg.slice(-800)}`);
  process.exit(1);
}
if (!fs.existsSync(FINAL_FILE)) {
  console.error('拼接命令结束但成片不存在');
  process.exit(1);
}
const finalStat = fs.statSync(FINAL_FILE);
console.log(`成片已生成：${FINAL_FILE}  ${(finalStat.size / 1048576).toFixed(1)} MB  用时 ${formatDuration(Date.now() - tAssemble)}`);

if (opts.verify) {
  const py = 'C:/Users/13649/miniconda3/python.exe';
  const r = spawnSync(py, [path.join(ROOT, 'tools', 'bili_verify.py'), FINAL_FILE], {cwd: ROOT, stdio: 'inherit', env: process.env});
  if (r.status !== 0) {
    console.error('验收未通过，未发布。');
    process.exit(1);
  }
}

if (opts.publish) {
  const dest = path.resolve(ROOT, '..', '输出', 'bili-promo-1080p60.mp4');
  fs.copyFileSync(FINAL_FILE, dest);
  console.log(`已复制到交付目录：${dest}`);
}

console.log('BILI_SEGMENTS_OK');