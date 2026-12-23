# -*- coding: utf-8 -*-
"""从 BiliPromo（23:00 版）主片剪出约 55 s 高密度预告切片。

按 80 BPM 节拍网格选取十一段（覆盖节点弦 → 不对易与谱 → 发生学 → 超导 27 环 →
固有时相变 → 耦合跃阶 → Goldbach 配对 → Zeta 与黎曼 → 结尾），
段间 0.30 s 交叉淡化：源时长合计 58.3 s，扣除 10 处交叉淡化后为 55.3 s。

用法：
  C:/Python314/python.exe tools/bili_trailer.py [输入mp4] [输出mp4]
默认输入 out/bili-promo-1080p60.mp4，输出 out/bili-promo-trailer.mp4。
使用本机 ffmpeg（BILI_FFMPEG，否则 imageio-ffmpeg / Remotion 自带），不依赖 WSL。
"""
import os
import re
import subprocess
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
DEFAULT_IN = os.path.join(ROOT, 'out', 'bili-promo-1080p60.mp4')
DEFAULT_OUT = os.path.join(ROOT, 'out', 'bili-promo-trailer.mp4')
SRC = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else DEFAULT_IN)
DST = os.path.abspath(sys.argv[2] if len(sys.argv) > 2 else DEFAULT_OUT)

SEGMENTS = [
    (0.0, 5.3, 'Hook'),
    (132.0, 137.3, 'NonCommute·Spectrum'),
    (386.0, 391.3, 'Genesis·PrimitiveToSpacetime'),
    (470.0, 475.3, 'Genesis·Inflation'),
    (526.0, 531.3, 'Genesis·Asymmetry'),
    (766.0, 771.3, 'Superconductivity·27Rings'),
    (900.0, 905.3, 'ProperTime·PhaseTransition'),
    (968.0, 973.3, 'Coupling·U1toZn'),
    (1078.0, 1083.3, 'Prime·Goldbach'),
    (1197.0, 1202.3, 'Zeta·Riemann'),
    (1368.0, 1373.3, 'Ending'),
]
XFADE = 0.30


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

if not os.path.exists(SRC):
    print('TRAILER_FAIL 输入成片不存在:', SRC)
    sys.exit(1)
os.makedirs(os.path.dirname(DST), exist_ok=True)

durs = [end - start for start, end, _ in SEGMENTS]
total = sum(durs) - XFADE * (len(SEGMENTS) - 1)

args = ['-y', '-hide_banner', '-loglevel', 'error']
for start, end, _ in SEGMENTS:
    args += ['-ss', '%.3f' % start, '-t', '%.3f' % (end - start), '-i', SRC]

parts = []
for i, (start, end, _) in enumerate(SEGMENTS):
    parts.append('[%d:v]setpts=PTS-STARTPTS,fps=60,format=yuv420p,settb=AVTB[v%d]' % (i, i))
    parts.append('[%d:a]asetpts=PTS-STARTPTS,aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo[a%d]' % (i, i))

acc = durs[0]
vcur = 'v0'
acur = 'a0'
for i in range(1, len(SEGMENTS)):
    off = acc - XFADE
    parts.append('[%s][v%d]xfade=transition=fade:duration=%.2f:offset=%.2f[vx%d]' % (vcur, i, XFADE, off, i))
    parts.append('[%s][a%d]acrossfade=d=%.2f:c1=tri:c2=tri[ax%d]' % (acur, i, XFADE, i))
    vcur = 'vx%d' % i
    acur = 'ax%d' % i
    acc += durs[i] - XFADE

args += [
    '-filter_complex', ';'.join(parts),
    '-map', '[%s]' % vcur,
    '-map', '[%s]' % acur,
    '-t', '%.3f' % total,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', '60',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-c:a', 'aac', '-b:a', '320k', '-ar', '48000',
    '-movflags', '+faststart',
    DST,
]

print('剪接段:', ' / '.join('%s %.1f–%.1fs' % (name, a, b) for a, b, name in SEGMENTS))
print('目标时长: %.2f s（%d 段，%d 处 %.2f s 交叉淡化）' % (total, len(SEGMENTS), len(SEGMENTS) - 1, XFADE))
r = subprocess.run([FFMPEG] + args, capture_output=True, timeout=1200)
if r.returncode != 0:
    print('TRAILER_FAIL ffmpeg rc=%d' % r.returncode)
    print((r.stderr or b'').decode('utf-8', 'replace')[-3000:])
    sys.exit(1)

# 全片解码复核（视频流解到 null，取最终进度帧数）
chk = subprocess.run(
    [FFMPEG, '-hide_banner', '-i', DST, '-map', '0:v:0', '-f', 'null', '-'],
    capture_output=True,
    timeout=600,
)
info = (chk.stderr or b'').decode('utf-8', 'replace')
f_hits = re.findall(r'frame=\s*(\d+)', info)
frames = int(f_hits[-1]) if f_hits else -1
d = re.search(r'Duration:\s*(\d+):(\d+):([\d.]+)', info)
secs = (int(d.group(1)) * 3600 + int(d.group(2)) * 60 + float(d.group(3))) if d else -1
expected_frames = round(total * 60)
size_mb = os.path.getsize(DST) / 1024 / 1024
print('解码复核: rc=%d, %d 帧, %.2f s, %.2f MB' % (chk.returncode, frames, secs, size_mb))
if (
    chk.returncode != 0
    or not (45.0 <= secs <= 60.0)
    or abs(frames - expected_frames) > 6
):
    print('TRAILER_FAIL 时长、帧数或解码不合格（期望约 %d 帧）' % expected_frames)
    sys.exit(1)
print('TRAILER_PASS ->', DST)