# -*- coding: utf-8 -*-
"""B 站主片成片级自动验收（BiliPromo · 23:00 版 · 含发生学与超导专章）。

用法：
  C:/Python314/python.exe tools/bili_verify.py [mp4路径]

默认使用本机 ffmpeg（BILI_FFMPEG，否则 imageio-ffmpeg / Remotion 自带），不依赖 WSL。
硬门禁：全片解码、82800 帧、1380 s、1920×1080 / 60 fps、H.264 yuv420p bt709、
AAC 48 kHz 立体声、响度与峰值、1 fps 帧差 / 静帧 / 黑帧 / 分段运动死角，并抽 28 帧接触表。
任何硬门禁不过即 exit 1。
"""
import os
import re
import subprocess
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
DEFAULT_MP4 = os.path.join(ROOT, 'out', 'bili-promo-1080p60.mp4')
MP4 = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else DEFAULT_MP4)
OUT = os.path.join(ROOT, 'out', 'bili-verify')
os.makedirs(OUT, exist_ok=True)


def native_ffmpeg():
    env = os.environ.get('BILI_FFMPEG', '')
    if env and os.path.exists(env):
        return env
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:  # noqa: BLE001
        pass
    cand = os.path.join(
        ROOT, 'node_modules', '@remotion', 'compositor-win32-x64-msvc', 'ffmpeg.exe',
    )
    if os.path.exists(cand):
        return cand
    raise SystemExit('未找到可用的完整 ffmpeg（请设置 BILI_FFMPEG 或安装 imageio-ffmpeg）')


FFMPEG = native_ffmpeg()


def run_ff(args, timeout=900, binary=False):
    return subprocess.run(
        [FFMPEG] + args,
        capture_output=True,
        timeout=timeout,
        text=not binary,
        encoding=None if binary else 'utf-8',
        errors=None if binary else 'replace',
    )


fails = []


def ok(cond, label):
    if not cond:
        fails.append(label)


if not os.path.exists(MP4):
    print('BILI_VERIFY_FAIL 成片不存在:', MP4)
    sys.exit(1)

# V0 ffmpeg 可用性
try:
    v = run_ff(['-version'], timeout=60)
    ok(v.returncode == 0, 'V0 本机 ffmpeg 不可用：%s' % (v.stderr or '').strip()[:200])
except Exception as exc:  # noqa: BLE001
    print('BILI_VERIFY_FAIL 无法调用本机 ffmpeg:', exc)
    sys.exit(1)

# V1 完整解码 + 流参数
r = run_ff(['-hide_banner', '-i', MP4, '-f', 'null', '-'], timeout=1200)
info = (r.stderr or '') + (r.stdout or '')
ok(r.returncode == 0, 'V1 全片解码退出码 %d' % r.returncode)
frame_hits = re.findall(r'frame=\s*(\d+)', info)
frames = int(frame_hits[-1]) if frame_hits else -1
FRAMES_EXPECTED = 82800
SECS_EXPECTED = 1380.0
ok(frames == FRAMES_EXPECTED, 'V1 帧数 %d ≠ %d' % (frames, FRAMES_EXPECTED))
d = re.search(r'Duration:\s*(\d+):(\d+):([\d.]+)', info)
secs = (int(d.group(1)) * 3600 + int(d.group(2)) * 60 + float(d.group(3))) if d else -1
ok(abs(secs - SECS_EXPECTED) < 0.3, 'V1 时长 %.2fs ≠ %.0fs' % (secs, SECS_EXPECTED))
streams = [ln.strip() for ln in info.splitlines() if 'Stream #' in ln]
vstream = next((s for s in streams if 'Video:' in s), '')
astream = next((s for s in streams if 'Audio:' in s), '')
ok('1920x1080' in vstream, 'V1 视频非 1920x1080')
ok('60 fps' in vstream, 'V1 视频非 60 fps：%s' % vstream[:120])
ok('h264' in vstream.lower(), 'V1 视频不是 H.264')
ok('yuv420p' in vstream, 'V1 像素格式非 yuv420p：%s' % vstream[:120])
ok('bt709' in vstream, 'V1 色彩空间非 bt709：%s' % vstream[:120])
ok('aac' in astream.lower(), 'V1 音频不是 AAC：%s' % astream[:120])
ok('48000 Hz' in astream, 'V1 音频采样率非 48 kHz')
ok('stereo' in astream, 'V1 音频非立体声')
ok(bool(astream), 'V1 缺音轨')

# V2 1 fps 帧差 / 静帧 / 黑帧 / 分段运动量
W, H = 160, 90
p = run_ff(
    ['-v', 'error', '-i', MP4, '-vf', 'fps=1,scale=%d:%d' % (W, H), '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-'],
    timeout=1200,
    binary=True,
)
raw = p.stdout or b''
ok(p.returncode == 0, 'V2 1 fps 解码退出码 %d' % p.returncode)
nfr = len(raw) // (W * H * 3)
ok(nfr >= 1378, 'V2 抽帧仅 %d 帧' % nfr)
if nfr >= 2:
    a = np.frombuffer(raw[: nfr * W * H * 3], dtype=np.uint8).reshape(nfr, H, W, 3).astype(np.int16)
    diff = np.abs(np.diff(a, axis=0)).mean(axis=(1, 2, 3))
    mean_diff = float(diff.mean())
    median_diff = float(np.median(diff))
    max_diff = float(diff.max())
    static_ratio = float((diff < 1.0).mean())
    lum = a.mean(axis=(1, 2, 3))
    black = int((lum < 3).sum())
    segmeans = []
    for i in range(0, min(int(SECS_EXPECTED), nfr), 30):
        seg = diff[i : i + 30]
        if len(seg):
            segmeans.append(float(seg.mean()))
    ok(mean_diff >= 2.0, 'V2 运动量不足：均值 %.2f < 2.0' % mean_diff)
    ok(static_ratio < 0.15, 'V2 静止帧过多：%.0f%%' % (100 * static_ratio))
    ok(black == 0, 'V2 黑帧 %d 个' % black)
    for i, seg in enumerate(segmeans):
        st = i * 30
        ok(seg >= 1.5, 'V2 第 %d–%d s 运动死角 %.2f' % (st, st + 30, seg))
else:
    mean_diff = median_diff = max_diff = static_ratio = -1.0
    black = -1
    segmeans = []

# V3 音频解码与统计
pa = run_ff(
    ['-v', 'error', '-i', MP4, '-map', '0:a:0', '-f', 'f32le', '-ac', '2', '-ar', '48000', '-'],
    timeout=1200,
    binary=True,
)
ok(pa.returncode == 0, 'V3 音频解码退出码 %d' % pa.returncode)
abuf = pa.stdout or b''
ns = len(abuf) // 8
if ns > 0:
    audio = np.frombuffer(abuf[: ns * 8], dtype='<f4').reshape(-1, 2)
    audio_secs = ns / 48000.0
    peak = float(np.max(np.abs(audio)))
    rms_db = float(20 * np.log10(np.sqrt(np.mean(audio.astype(np.float64) ** 2)) + 1e-12))
    bounds = [0, 36, 90, 186, 240, 306, 372, 540, 612, 666, 720, 750, 822, 930, 990, 1110, 1230, 1326, 1350, 1380]
    ar = []
    for a0, b0 in zip(bounds[:-1], bounds[1:]):
        seg = audio[int(a0 * 48000) : int(b0 * 48000)]
        ar.append(float(20 * np.log10(np.sqrt(np.mean(seg.astype(np.float64) ** 2)) + 1e-12)) if seg.size else -99.0)
    silent_ratio = float((np.max(np.abs(audio), axis=1) < 1e-4).mean())
    ok(abs(audio_secs - SECS_EXPECTED) < 0.15, 'V3 音轨时长 %.3fs ≠ %.0fs' % (audio_secs, SECS_EXPECTED))
    ok(peak > 0.1, 'V3 音轨峰值过低（可能静音）')
    ok(peak < 0.999, 'V3 音轨削波峰值 %.4f' % peak)
    ok(silent_ratio < 0.25, 'V3 静音比例过高：%.0f%%' % (100 * silent_ratio))
    ok(min(ar) > -40.0, 'V3 存在近乎无声章节：%s' % ['%.1f' % x for x in ar])
    ok(max(ar) - min(ar) < 8.0, 'V3 章节响度落差过大：%.1f dB' % (max(ar) - min(ar)))
else:
    audio_secs = peak = rms_db = silent_ratio = -1.0
    ar = []

# V3b EBU R128 响度 / 真峰值（本机 ffmpeg 需带 ebur128；缺失则记录但不硬失败）
pe = run_ff(
    ['-hide_banner', '-nostats', '-i', MP4, '-map', '0:a:0', '-af', 'ebur128=peak=true', '-f', 'null', '-'],
    timeout=1200,
)
einfo = (pe.stderr or '') + (pe.stdout or '')
tail = einfo.rsplit('Summary:', 1)[-1] if 'Summary:' in einfo else einfo
mi = re.search(r'I:\s+(-?[\d.]+)\s+LUFS', tail)
mp = re.search(r'Peak:\s+(-?[\d.]+)\s+dBFS', tail)
lufs = float(mi.group(1)) if mi else float('nan')
tp = float(mp.group(1)) if mp else float('nan')
if pe.returncode == 0 and mi is not None:
    ok(-16.0 <= lufs <= -12.5, 'V3b 积分响度 %.1f LUFS 超出 [-16.0, -12.5]' % lufs)
    ok(tp <= -1.0, 'V3b 真峰值 %.1f dBTP > -1.0' % tp)
else:
    print('  WARN V3b 本机 ffmpeg 无法读取 ebur128，跳过响度门禁')

# V4 抽 28 帧接触表（4 列 × 7 行，供最后一次目视）
TS = [
    (8, 'Hook·节点弦'), (55, '节点弦·多边供需'), (115, '不对易·独立谱'), (155, '不对易·涨落谱'),
    (205, '读出层·长度像'), (270, '五通道账·4+1'), (330, '从账本到几何'), (400, '发生学·原初子到时空'),
    (445, '发生学·前重子'), (475, '发生学·暴涨'), (510, '发生学·正反不对称'), (575, 'ATG·全局代价'),
    (630, '类因果集'), (690, '质量与规范群'), (735, '物质→超导中继'), (768, '超导·27环'),
    (805, '超导·配对相位锚'), (855, '固有时流速'), (885, '固有时·五步'), (950, '耦合常数·涨落'),
    (1010, '配对与质数化'), (1080, 'Goldbach配对'), (1130, 'Zeta提升'), (1200, '黎曼与稳定性'),
    (1250, '记忆核'), (1285, 'BCS回归'), (1338, '形式化与缺口'), (1370, '结尾'),
]
COLS = 4
CW, CH = 480, 270
LABEL_H = 30
rows = (len(TS) + COLS - 1) // COLS
sheet = Image.new('RGB', (COLS * CW, rows * (CH + LABEL_H)), (244, 239, 227))
draw = ImageDraw.Draw(sheet)
try:
    font = ImageFont.truetype('C:/Windows/Fonts/msyh.ttc', 18)
except Exception:  # noqa: BLE001
    font = ImageFont.load_default()
for i, (t, name) in enumerate(TS):
    f = os.path.join(OUT, 'mp4_%03d.png' % t)
    rr = run_ff(['-y', '-loglevel', 'error', '-ss', str(t), '-i', MP4, '-frames:v', '1', f], timeout=120)
    if rr.returncode != 0 or not os.path.exists(f):
        ok(False, 'V4 抽帧失败 t=%ss' % t)
        continue
    im = Image.open(f).convert('RGB').resize((CW, CH), Image.LANCZOS)
    x, y = (i % COLS) * CW, (i // COLS) * (CH + LABEL_H)
    sheet.paste(im, (x, y))
    draw.text((x + 10, y + CH + 4), 't=%ss  %s' % (t, name), fill=(19, 22, 28), font=font)
sheet_path = os.path.join(OUT, '_contact.png')
sheet.save(sheet_path)

size_mb = os.path.getsize(MP4) / 1024 / 1024
print('===== CQM B 站主片 · 成片级验收（23:00 版 · 发生学与超导专章） =====')
print('  文件        %s (%.2f MB)' % (os.path.basename(MP4), size_mb))
print('  V1 解码     rc=%d, %d 帧, %.2fs' % (r.returncode, frames, secs))
print('  V1 视频     %s' % vstream[:150])
print('  V1 音频     %s' % astream[:150])
print('  V2 运动量   均值 %.2f / 中位 %.2f / 最大 %.2f' % (mean_diff, median_diff, max_diff))
print('  V2 静止帧   %.1f%%   黑帧 %d' % (100 * static_ratio, black))
print('  V2 分段     ' + ' '.join('%.2f' % v for v in segmeans))
print('  V3 音轨     %.2fs, peak %.3f, RMS %.1f dBFS, 静音 %.1f%%' % (audio_secs, peak, rms_db, 100 * silent_ratio))
print('  V3 章节RMS  ' + ' '.join('%.1f' % v for v in ar))
print('  V3b 响度    %.1f LUFS / 真峰值 %.1f dBTP' % (lufs, tp))
print('  V4 接触表   %s' % sheet_path)
if fails:
    for f in fails:
        print('  FAIL  ' + f)
    print('BILI_VERIFY_FAIL %d 项' % len(fails))
    sys.exit(1)
print('BILI_VERIFY_PASS  0 failures')