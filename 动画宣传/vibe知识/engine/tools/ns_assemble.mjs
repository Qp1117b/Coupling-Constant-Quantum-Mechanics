// 《节点弦》宣传片 · 拼接分段并合成配乐，验收成片
// 用法：node tools/ns_assemble.mjs [音频 wav 路径] [输出 mp4 路径]
import path from 'path';
import fs from 'fs';
import {execFileSync} from 'child_process';

const ROOT = path.resolve('.');
const SEG_DIR = path.resolve('../输出/ns-segs');
const MANIFEST = path.join(SEG_DIR, 'manifest.json');
const AUDIO = path.resolve(process.argv[2] || '../输出/ns-audio.wav');
const OUT = path.resolve(process.argv[3] || '../输出/CQM-节点弦-1080p60.mp4');
const FFMPEG = path.resolve('node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe');
const FFPROBE = path.resolve('node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe');

if (!fs.existsSync(MANIFEST)) {
  console.error('缺少分段清单：' + MANIFEST);
  process.exit(1);
}
const manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
const segs = (manifest.segments || []).slice().sort((a, b) => a.i - b.i);
if (!segs.length) {
  console.error('清单内没有分段。');
  process.exit(1);
}
for (const s of segs) {
  const f = path.join(SEG_DIR, s.file);
  if (!fs.existsSync(f)) {
    console.error('分段缺失：' + f);
    process.exit(1);
  }
}

// 1) 拼接
const listFile = path.join(SEG_DIR, 'concat.txt');
fs.writeFileSync(listFile, segs.map((s) => `file '${path.join(SEG_DIR, s.file).replace(/\\/g, '/')}'`).join('\n') + '\n');
const videoOnly = path.join(SEG_DIR, 'video-only.mp4');
execFileSync(FFMPEG, ['-y', '-f', 'concat', '-safe', '0', '-i', listFile, '-c', 'copy', videoOnly], {stdio: 'inherit'});

// 2) 合成配乐
if (fs.existsSync(AUDIO)) {
  execFileSync(
    FFMPEG,
    ['-y', '-i', videoOnly, '-i', AUDIO, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', OUT],
    {stdio: 'inherit'}
  );
} else {
  console.warn('未找到配乐：' + AUDIO + '，仅输出无声成片。');
  fs.copyFileSync(videoOnly, OUT);
}

// 3) 验收
const probe = (file) =>
  JSON.parse(
    execFileSync(FFPROBE, [
      '-v', 'error',
      '-show_entries', 'format=duration,size:stream=codec_name,width,height,r_frame_rate,nb_frames',
      '-of', 'json',
      file,
    ]).toString()
  );
const info = probe(OUT);
const v = info.streams.find((s) => s.codec_name === 'h264') || info.streams[0];
const a = info.streams.find((s) => s.codec_name === 'aac');
const dur = parseFloat(info.format.duration);
console.log('成片：' + OUT);
console.log(`  时长 ${dur.toFixed(2)} s（预期 ${(manifest.total / 60).toFixed(2)} s）`);
console.log(`  视频 ${v.width}×${v.height} @ ${v.r_frame_rate}，帧数 ${v.nb_frames}`);
console.log(`  音频 ${a ? a.codec_name : '无'}，文件 ${(parseInt(info.format.size, 10) / 1048576).toFixed(1)} MB`);
if (Math.abs(dur - manifest.total / 60) > 1.5) {
  console.error('时长与时间轴不符，请复查。');
  process.exit(1);
}
console.log('拼接与验收完成。');
