# -*- coding: utf-8 -*-
"""vibe 知识 · 配乐与音效合成（按时间轴逐章渲染，叠加写入 memmap，最后写 WAV）"""
import json, sys, os, wave
import numpy as np
from scipy.signal import fftconvolve

SR = 48000
FPS = 60
BEAT = 36  # 帧/拍 → 0.6 s（100 BPM）

HERE = os.path.dirname(os.path.abspath(__file__))
TL = json.load(open(sys.argv[1], encoding='utf-8'))
OUT = sys.argv[2]
BEATS = TL['beats']
TOTAL_FRAMES = TL['total']
TOTAL_SEC = TOTAL_FRAMES / FPS
N = int(round(TOTAL_SEC * SR))

rng = np.random.default_rng(20261219)

def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12.0)

CH = {
    'Am9':   {'bass': 33, 'pad': [57, 60, 64, 67, 71]},
    'Fmaj7': {'bass': 29, 'pad': [53, 57, 60, 64, 67]},
    'Cmaj7': {'bass': 36, 'pad': [48, 55, 59, 64, 67]},
    'G6':    {'bass': 31, 'pad': [55, 59, 62, 64, 69]},
    'Dm9':   {'bass': 38, 'pad': [57, 60, 62, 64, 65]},
    'Em9':   {'bass': 28, 'pad': [52, 55, 59, 62, 66]},
    'Em7':   {'bass': 28, 'pad': [52, 55, 59, 62, 64]},
    'Dsus4': {'bass': 38, 'pad': [50, 55, 57, 62, 67]},
}
PROG = {
    '序':   ['Am9', 'Fmaj7', 'Cmaj7', 'G6'],
    '节点弦': ['Fmaj7', 'Am9', 'Dm9', 'G6'],
    '操作': ['Dm9', 'Em7', 'Fmaj7', 'G6'],
    '账目': ['Cmaj7', 'Am9', 'Fmaj7', 'G6'],
    '读法': ['Am9', 'Fmaj7', 'Cmaj7', 'G6'],
    '发生学': ['Am9', 'Fmaj7', 'Dm9', 'Em7'],
    '动力学': ['Em9', 'Cmaj7', 'G6', 'Dsus4'],
    '细节': ['Fmaj7', 'Am9', 'Dm9', 'G6'],
    '超导': ['Cmaj7', 'G6', 'Am9', 'Fmaj7'],
    '目标': ['Cmaj7', 'G6', 'Am9', 'Fmaj7'],
    '收束': ['Am9', 'Fmaj7', 'Cmaj7', 'Cmaj7'],
}

def chord_at(gbeat, part):
    prog = PROG.get(part, PROG['发生学'])
    return CH[prog[int(gbeat // 8) % len(prog)]]

def env_pluck(n, tau):
    t = np.arange(n) / SR
    return np.exp(-t / tau)

def add(buf, sig, t0, gain=1.0, pan=0.0):
    """把单声道 sig 以 pan(-1..1) 叠加到立体声 buf 的 t0 秒处"""
    i0 = int(round(t0 * SR))
    if i0 < 0:
        sig = sig[-i0:]
        i0 = 0
    if i0 >= buf.shape[0]:
        return
    n = min(len(sig), buf.shape[0] - i0)
    if n <= 0:
        return
    l = np.cos((pan + 1) * np.pi / 4)
    r = np.sin((pan + 1) * np.pi / 4)
    buf[i0:i0 + n, 0] += sig[:n] * gain * l
    buf[i0:i0 + n, 1] += sig[:n] * gain * r

def tone(freq, dur, tau, harm=((1, 1.0),), attack=0.004):
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.zeros(n)
    for h, a in harm:
        s += a * np.sin(2 * np.pi * freq * h * t)
    e = np.exp(-t / tau) * np.minimum(1.0, t / attack)
    return s * e

def bell(freq, dur=1.6, tau=0.55):
    return tone(freq, dur, tau, harm=((1, 1.0), (2.0, 0.35), (3.01, 0.18), (4.2, 0.08)), attack=0.003)

def noise_sweep(dur, f0, f1, amp=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = rng.standard_normal(n)
    # 时变一阶低通 → 简易扫频噪声
    k = np.exp(-2 * np.pi * np.geomspace(f0, f1, n) / SR)
    y = np.zeros(n)
    acc = 0.0
    # 向量化近似：分段滤波
    seg = 2048
    zi = 0.0
    for s in range(0, n, seg):
        kk = k[s]
        a = 1 - kk
        y[s:s + seg] = a * x[s:s + seg] + kk * y[s - 1] if s > 0 else a * x[s:s + seg]
    e = np.sin(np.pi * t / dur) ** 1.5
    y = y * e
    m = np.abs(y).max()
    return (y / m * amp) if m > 0 else y

def sub_boom(freq=52, dur=1.8, tau=0.5):
    return tone(freq, dur, tau, harm=((1, 1.0), (0.5, 0.5)), attack=0.006)

def reverb_ir(dur=2.6, tau=0.65):
    n = int(dur * SR)
    t = np.arange(n) / SR
    ir = rng.standard_normal((n, 2)) * np.exp(-t / tau)[:, None]
    ir[:int(0.012 * SR)] *= np.linspace(0, 1, int(0.012 * SR))[:, None]
    return ir / np.sqrt((ir ** 2).sum(axis=0, keepdims=True))

IR = reverb_ir()

def render_chapter(beats, part):
    """beats: 属于同一章的节拍列表；返回 (起点秒, 立体声数组)"""
    f0 = beats[0]['from']
    L = sum(b['dur'] for b in beats)
    TAIL = int(3.2 * SR)
    n = int(round(L / FPS * SR)) + TAIL
    buf = np.zeros((n, 2), dtype=np.float64)
    t = np.arange(n) / SR
    g0 = f0 / BEAT  # 起始拍（全局）
    # ---------- 音乐层 ----------
    music = np.zeros((n, 2))
    # pad：按 8 拍分段
    seg_beats = 8
    first_seg = int(g0 // seg_beats) * seg_beats
    gb = first_seg
    while gb * 0.6 < (f0 / FPS + n / SR):
        c = chord_at(gb, part)
        ts = gb * 0.6 - f0 / FPS
        te = ts + seg_beats * 0.6
        i0 = max(0, int(ts * SR))
        i1 = min(n, int(te * SR) + int(1.4 * SR))
        if i1 > i0:
            tt = np.arange(i1 - i0) / SR
            dur = te - ts
            e = np.clip(tt / 1.1, 0, 1) * np.clip((dur + 1.4 - tt) / 1.4, 0, 1)
            for k, m in enumerate(c['pad']):
                f = mtof(m)
                for det, pan in ((1.0, -0.35), (1.0035, 0.35)):
                    s = np.sin(2 * np.pi * f * det * tt) + 0.32 * np.sin(4 * np.pi * f * det * tt)
                    s *= e * (0.030 if k else 0.038)
                    music[i0:i1, 0] += s * np.cos((pan + 1) * np.pi / 4)
                    music[i0:i1, 1] += s * np.sin((pan + 1) * np.pi / 4)
        gb += seg_beats
    # bass：每 2 拍
    b0 = int(g0 // 2) * 2
    gb = b0
    while gb * 0.6 < (f0 / FPS + n / SR):
        c = chord_at(gb, part)
        ts = gb * 0.6 - f0 / FPS
        s = tone(mtof(c['bass']), 1.4, 0.9, harm=((1, 1.0), (2, 0.28)), attack=0.02)
        add(music, s, ts, gain=0.15, pan=0.0)
        gb += 2
    # arp：每半拍
    a0 = int(g0 * 2)
    idx = 0
    ga = a0
    while ga * 0.3 < (f0 / FPS + n / SR):
        c = chord_at(ga / 2.0, part)
        order = [0, 2, 1, 3, 2, 4, 3, 1]
        m = c['pad'][order[idx % 8] % len(c['pad'])] + 12
        ts = ga * 0.3 - f0 / FPS
        s = tone(mtof(m), 0.5, 0.16, harm=((1, 1.0), (2, 0.4), (3, 0.12)), attack=0.003)
        add(music, s, ts, gain=0.050 if idx % 2 == 0 else 0.036, pan=(-0.55 if idx % 2 == 0 else 0.55))
        idx += 1
        ga += 1
    # 章节交叉淡化（0.35 s）
    fade = np.ones(n)
    k = int(0.35 * SR)
    fade[:k] = np.linspace(0, 1, k)
    Ls = int(round(L / FPS * SR))
    fade[Ls:Ls + k] = np.linspace(1, 0, k)
    fade[Ls + k:] = 0
    buf += music * fade[:, None]
    # 空气噪声底
    air = rng.standard_normal((n, 2)) * 0.0035
    buf += air * fade[:, None]
    # ---------- 音效层 ----------
    for b in beats:
        ts = (b['from'] - f0) / FPS
        ty = b.get('sfx') or b['t']
        if ty == 'title':
            add(buf, sub_boom(), ts, 0.30)
            add(buf, noise_sweep(0.9, 300, 5200, 0.5), ts - 0.35, 0.10, 0.0)
            for k2, m in enumerate([69, 76, 81]):
                add(buf, bell(mtof(m), 2.4, 0.9), ts + 0.08 * k2, 0.07, -0.4 + 0.4 * k2)
        elif ty == 'statement':
            add(buf, bell(mtof(81), 1.8, 0.7), ts, 0.075, -0.2)
            add(buf, bell(mtof(88), 1.5, 0.5), ts + 0.05, 0.040, 0.3)
        elif ty == 'points':
            add(buf, bell(mtof(76), 1.4, 0.5), ts, 0.060, 0.0)
            for k2 in range(min(max(b.get('n', 3), 1), 6)):
                add(buf, tone(mtof(84 + 2 * (k2 % 3)), 0.4, 0.10), ts + 0.32 + 0.34 * k2, 0.045, -0.5 + 0.25 * k2)
        elif ty == 'formula':
            add(buf, tone(mtof(93), 1.4, 0.5, harm=((1, 1.0), (1.5, 0.4))), ts, 0.055, 0.25)
            add(buf, tone(mtof(88), 1.4, 0.6), ts + 0.06, 0.040, -0.25)
        elif ty == 'chain':
            nn = min(max(b.get('n', 4), 2), 6)
            for k2 in range(nn):
                add(buf, tone(mtof(72 + 3 * k2), 0.7, 0.20), ts + 0.30 * k2, 0.050, -0.6 + 1.2 * k2 / max(nn - 1, 1))
        elif ty == 'table':
            add(buf, sub_boom(70, 0.9, 0.25), ts, 0.14)
            for k2 in range(3):
                add(buf, tone(mtof(79), 0.3, 0.08), ts + 0.35 + 0.3 * k2, 0.035, 0.4 - 0.4 * k2)
        elif ty == 'gap':
            add(buf, tone(mtof(63), 1.8, 0.8, harm=((1, 1.0), (1.06, 0.7))), ts, 0.070, 0.0)
            add(buf, tone(mtof(69), 1.6, 0.7), ts + 0.10, 0.035, 0.3)
        elif ty == 'compare':
            add(buf, bell(mtof(79), 1.4, 0.5), ts, 0.055, -0.6)
            add(buf, bell(mtof(84), 1.4, 0.5), ts + 0.18, 0.055, 0.6)
        elif ty == 'quote':
            add(buf, bell(mtof(72), 2.6, 1.1), ts, 0.070, 0.0)
            add(buf, bell(mtof(79), 2.6, 1.1), ts + 0.12, 0.045, 0.2)
        elif ty == 'bridge':
            add(buf, noise_sweep(1.0, 400, 6500, 0.6), ts - 0.1, 0.085, 0.0)
            add(buf, bell(mtof(69), 1.6, 0.6), ts + 0.55, 0.045, 0.0)
        else:  # 图形类
            for k2 in range(8):
                add(buf, tone(mtof(79 + [0, 4, 7, 11, 12, 16, 19, 24][k2]), 0.6, 0.16), ts + 0.16 * k2, 0.040, -0.7 + 0.2 * k2)
    # ---------- 混响 ----------
    wet = np.zeros_like(buf)
    for ch in range(2):
        wet[:, ch] = fftconvolve(buf[:, ch], IR[:, ch])[:n]
    out = buf + 0.32 * wet
    return f0 / FPS, out

def main():
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    mm = np.memmap(OUT + '.f32', dtype=np.float32, mode='w+', shape=(N, 2))
    # 按章分组
    chapters = []
    cur, cur_id = [], None
    for b in BEATS:
        if b['id'] != cur_id:
            if cur:
                chapters.append(cur)
            cur, cur_id = [], b['id']
        cur.append(b)
    if cur:
        chapters.append(cur)
    peak = 0.0
    for ci, ch in enumerate(chapters):
        t0, arr = render_chapter(ch, ch[0]['part'])
        i0 = int(round(t0 * SR))
        n = min(arr.shape[0], N - i0)
        if n <= 0:
            continue
        seg = arr[:n].astype(np.float32)
        mm[i0:i0 + n] += seg
        peak = max(peak, float(np.abs(seg).max()))
        print(f'[{ci + 1}/{len(chapters)}] {ch[0]["id"]} t0={t0:.2f}s n={n} peak={np.abs(seg).max():.3f}', flush=True)
    # 全局首尾淡入淡出 + 软限幅 + 归一化
    g = 0.89 / max(peak, 1e-6)
    fi = int(2.0 * SR)
    fo = int(3.5 * SR)
    wf = wave.open(OUT, 'wb')
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    CH = SR * 10
    for s in range(0, N, CH):
        e = min(N, s + CH)
        x = np.array(mm[s:e], dtype=np.float32) * g
        idx = np.arange(s, e)
        ramp = np.ones(e - s, dtype=np.float32)
        m = idx < fi
        ramp[m] = (idx[m] / fi) ** 1.5
        m2 = idx >= N - fo
        ramp[m2] = np.clip((N - idx[m2]) / fo, 0, 1) ** 1.5
        x *= ramp[:, None]
        x = np.tanh(x * 1.15) / np.tanh(1.15)
        pcm = np.clip(x * 32767.0, -32768, 32767).astype('<i2')
        wf.writeframes(pcm.tobytes())
    wf.close()
    del mm
    os.remove(OUT + '.f32')
    print('WAV 写出完成：', OUT, '时长', round(TOTAL_SEC, 2), 's', '峰值归一化增益', round(g, 3))

if __name__ == '__main__':
    main()
