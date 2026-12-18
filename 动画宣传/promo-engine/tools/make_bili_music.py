# -*- coding: utf-8 -*-
"""B 站主片原创配乐生成器（无采样、无外部音源）。

80 BPM / 4/4，每小节 3.0 s，全片 460 小节 = 1380.000 s。
章节边界与画面一致（秒）：
  0 / 36 / 90 / 186 / 240 / 306 / 372 / 540 / 612 / 666 / 720 / 750 / 822 /
  930 / 990 / 1110 / 1230 / 1326 / 1350 / 1380 s
即第 0 / 12 / 30 / 62 / 80 / 102 / 124 / 180 / 204 / 222 / 240 / 250 / 274 /
310 / 330 / 370 / 410 / 442 / 450 / 460 小节。

用法：
  python tools/make_bili_music.py
  -> out/bili-music-raw.wav（48 kHz / 16-bit / 立体声）
  python tools/make_bili_music.py --normalize public/bili-music.wav
  -> 经本机 ffmpeg（默认 Remotion 自带）两遍 loudnorm（I=-14 LUFS / TP=-1.5 dBTP）生成交付配乐

全部事件由固定表格与固定随机种子生成，输出可逐样本复现。
"""
import argparse
import json
import os
import re
import subprocess
import wave

import numpy as np
from scipy import signal

SR = 48000
DUR = 1380.0
N = int(round(SR * DUR))
BPM = 80.0
BEAT = 60.0 / BPM          # 0.75 s
BAR = 4 * BEAT             # 3.0 s
BARS = int(round(DUR / BAR))  # 460

# ---------------------------------------------------------------------------
# 和声材料：D 大调为底，局部借 B 小调 / 挂留制造张力
# ---------------------------------------------------------------------------
CH = {
    'Dmaj9':   dict(bass=38, pad=[50, 54, 57, 61, 64], arp=[62, 66, 69, 73, 76, 73, 69, 66]),
    'Bm7':     dict(bass=35, pad=[47, 54, 57, 62],     arp=[59, 62, 66, 69, 74, 69, 66, 62]),
    'Gmaj7':   dict(bass=43, pad=[50, 54, 59, 62],     arp=[62, 66, 71, 74, 79, 74, 71, 66]),
    'Aadd9':   dict(bass=45, pad=[45, 52, 57, 61, 64], arp=[57, 61, 64, 69, 73, 69, 64, 61]),
    'A6':      dict(bass=45, pad=[45, 52, 57, 61, 64], arp=[57, 61, 64, 69, 73, 69, 64, 61]),
    'Em7':     dict(bass=40, pad=[52, 55, 59, 62],     arp=[64, 67, 71, 74, 79, 74, 71, 67]),
    'F#m7':    dict(bass=42, pad=[54, 57, 61, 64],     arp=[66, 69, 73, 76, 81, 76, 73, 69]),
    'F#sus4':  dict(bass=42, pad=[54, 59, 61, 66],     arp=[66, 71, 73, 78, 83, 78, 73, 71]),
    'G6':      dict(bass=43, pad=[55, 59, 62, 64],     arp=[67, 71, 74, 76, 81, 76, 74, 71]),
    'D':       dict(bass=38, pad=[50, 57, 62, 66],     arp=[62, 66, 69, 74, 78, 74, 69, 66]),
    'D/F#':    dict(bass=42, pad=[54, 57, 62, 66],     arp=[66, 69, 74, 78, 81, 78, 74, 69]),
    'A':       dict(bass=45, pad=[52, 57, 61, 64],     arp=[64, 69, 73, 76, 81, 76, 73, 69]),
    'A/C#':    dict(bass=37, pad=[49, 52, 57, 61, 64], arp=[61, 64, 69, 73, 76, 73, 69, 64]),
    'Dadd9':   dict(bass=38, pad=[50, 54, 57, 62, 64], arp=[62, 66, 69, 74, 76, 74, 69, 66]),
    'Gmaj7/D': dict(bass=38, pad=[50, 54, 59, 62],     arp=[62, 66, 71, 74, 78, 74, 71, 66]),
}

BASE_PROG = (
    ['Dmaj9', 'Bm7', 'Gmaj7', 'Aadd9', 'Dmaj9', 'Bm7', 'Gmaj7', 'Aadd9', 'Dmaj9', 'Aadd9', 'Dmaj9', 'Aadd9']  # 0–11   hook 0–36 s
    + ['D', 'A/C#', 'Bm7', 'Gmaj7', 'D/F#', 'Em7', 'A6', 'D', 'A/C#', 'Bm7', 'Gmaj7', 'Em7', 'Gmaj7', 'Aadd9', 'D', 'A/C#', 'Bm7', 'Gmaj7']  # 12–29  node 36–90 s
    + ['Bm7', 'G6', 'Em7', 'F#sus4', 'Bm7', 'G6', 'Em7', 'F#m7', 'F#sus4', 'Bm7', 'G6', 'Em7', 'F#sus4', 'Bm7', 'Aadd9', 'F#sus4', 'Bm7', 'Aadd9',
       'Bm7', 'G6', 'Em7', 'F#sus4', 'Bm7', 'G6', 'Em7', 'Aadd9', 'Bm7', 'G6', 'Em7', 'F#sus4', 'Bm7', 'Aadd9']  # 30–61 noncommute 90–186 s
    + ['D', 'A', 'Bm7', 'Gmaj7', 'D', 'A', 'Bm7', 'G6', 'Em7', 'A6', 'D', 'A/C#', 'Bm7', 'Gmaj7', 'Em7', 'Aadd9', 'Em7', 'Aadd9']  # 62–79 readout 186–240 s
    + ['Gmaj7', 'D/F#', 'Em7', 'A6', 'Gmaj7', 'D/F#', 'Em7', 'A6', 'Bm7', 'G6', 'Aadd9', 'Gmaj7', 'D/F#', 'Em7', 'A6', 'Bm7', 'G6', 'Dadd9', 'A', 'Dadd9', 'A', 'Dadd9']  # 80–101 ledger 240–306 s
    + ['Bm7', 'G6', 'D', 'A', 'Bm7', 'G6', 'Dadd9', 'A', 'Em7', 'G6', 'Aadd9', 'Bm7', 'G6', 'D', 'A', 'Em7', 'G6', 'Aadd9', 'Dadd9', 'A', 'D', 'A']  # 102–123 simplex 306–372 s
    + ['Bm7', 'G6', 'Em7', 'F#sus4', 'Bm7', 'G6', 'D', 'A', 'Bm7', 'G6', 'Em7', 'Aadd9', 'Gmaj7', 'D/F#', 'Em7', 'F#sus4',
       'G6', 'Em7', 'Aadd9', 'D', 'Bm7', 'G6', 'Em7', 'F#sus4', 'Bm7', 'G6', 'D', 'A', 'Em7', 'G6', 'Aadd9', 'Bm7', 'D', 'A/C#', 'Bm7', 'Gmaj7',
       'Bm7', 'G6', 'D', 'A', 'Em7', 'G6', 'Aadd9', 'D', 'Bm7', 'G6', 'Em7', 'F#sus4', 'Bm7', 'G6', 'D', 'Aadd9', 'Em7', 'G6', 'Aadd9', 'D']  # 124–179 genesis 372–540 s
    + ['Dmaj9', 'Bm7', 'G6', 'Aadd9', 'Bm7', 'G6', 'D', 'A', 'Bm7', 'G6', 'Em7', 'A6', 'Dadd9', 'A', 'Bm7', 'G6', 'Em7', 'F#sus4', 'D', 'A/C#', 'Bm7', 'Gmaj7', 'D', 'A']  # 180–203 atg 540–612 s
    + ['Gmaj7', 'D/F#', 'Em7', 'A6', 'Gmaj7', 'D/F#', 'Bm7', 'G6', 'Em7', 'G6', 'Dadd9', 'Aadd9', 'Bm7', 'G6', 'Em7', 'Aadd9', 'Bm7', 'Aadd9']  # 204–221 causal 612–666 s
    + ['Bm7', 'G6', 'D', 'A', 'Bm7', 'G6', 'Em7', 'F#sus4', 'Dadd9', 'Gmaj7/D', 'Bm7', 'A6', 'D', 'A/C#', 'Bm7', 'Gmaj7', 'Em7', 'Aadd9']  # 222–239 matter 666–720 s
    + ['Em7', 'G6', 'D/F#', 'A6', 'Bm7', 'G6', 'D', 'Aadd9', 'D', 'Aadd9']  # 240–249 after3 720–750 s
)
assert len(BASE_PROG) == 250, len(BASE_PROG)

# 新增 7 个理论章节（23:00 版）：每章用循环和声块铺满，保证小节数与时间轴严格一致
def _rep(pat, bars):
    out = [pat[i % len(pat)] for i in range(bars)]
    return out

PROG = (
    BASE_PROG
    + _rep(['Dmaj9', 'Bm7', 'Gmaj7', 'Aadd9'], 24)                                       # 250–273 sc_overview 750–822 s
    + _rep(['Bm7', 'G6', 'Em7', 'F#sus4', 'D', 'A/C#', 'Bm7', 'Gmaj7', 'Em7', 'G6', 'Aadd9', 'Dadd9'], 36)  # 274–309 sc_proper 822–930 s
    + _rep(['D', 'A', 'Bm7', 'G6', 'Em7', 'Aadd9', 'D', 'A/C#', 'Bm7', 'Gmaj7'], 20)      # 310–329 sc_coupling 930–990 s
    + _rep(['Bm7', 'G6', 'D', 'A', 'Em7', 'G6', 'Aadd9', 'D'], 40)                        # 330–369 sc_prime 990–1110 s
    + _rep(['Bm7', 'G6', 'Em7', 'F#sus4', 'A6', 'D', 'Bm7', 'Gmaj7', 'Em7', 'F#m7'], 40)  # 370–409 sc_zeta 1110–1230 s
    + _rep(['D', 'A/C#', 'Bm7', 'Gmaj7', 'Em7', 'G6', 'Aadd9', 'D'], 32)                  # 410–441 sc_kernel 1230–1326 s
    + ['Bm7', 'G6', 'Em7', 'F#sus4', 'A6', 'D', 'A6', 'Bm7']                               # 442–449 formal 1326–1350 s
    + _rep(['Dadd9', 'Gmaj7/D'], 10)                                                       # 450–459 ending 1350–1380 s
)
assert len(PROG) == BARS, len(PROG)

SECTION_BOUNDS = [
    (0, 12, 'hook'),
    (12, 30, 'node'),
    (30, 62, 'noncommute'),
    (62, 80, 'readout'),
    (80, 102, 'ledger'),
    (102, 124, 'simplex'),
    (124, 180, 'genesis'),
    (180, 204, 'atg'),
    (204, 222, 'causal'),
    (222, 240, 'matter'),
    (240, 250, 'after3'),
    (250, 274, 'sc_overview'),
    (274, 310, 'sc_proper'),
    (310, 330, 'sc_coupling'),
    (330, 370, 'sc_prime'),
    (370, 410, 'sc_zeta'),
    (410, 442, 'sc_kernel'),
    (442, 450, 'formal'),
    (450, 460, 'ending'),
]

# 新章节沿用既有编曲语汇：只映射到编曲风格，小节内条件一律用 local（章节内第几小节）
STYLE = {
    'hook': 'hook', 'node': 'node', 'noncommute': 'noncommute', 'readout': 'readout',
    'ledger': 'ledger', 'simplex': 'simplex', 'genesis': 'chain', 'atg': 'simplex', 'causal': 'ledger',
    'matter': 'chain', 'after3': 'simplex',
    'sc_overview': 'chain', 'sc_proper': 'ledger', 'sc_coupling': 'simplex',
    'sc_prime': 'chain', 'sc_zeta': 'noncommute', 'sc_kernel': 'chain',
    'formal': 'noncommute', 'ending': 'ending',
}


def section_info(bar):
    for a, b, name in SECTION_BOUNDS:
        if a <= bar < b:
            return name, a, b - a
    return 'ending', BARS - 3, 3


def section_of(bar):
    return section_info(bar)[0]


def mtof(m):
    return 440.0 * (2.0 ** ((m - 69) / 12.0))


# ---------------------------------------------------------------------------
# 基础合成器
# ---------------------------------------------------------------------------
def fade_edges(sig, fin=0.004, fout=0.01):
    n = len(sig)
    a = min(n // 2, int(fin * SR))
    b = min(n // 2, int(fout * SR))
    if a > 0:
        sig[:a] *= 0.5 - 0.5 * np.cos(np.linspace(0, np.pi, a))
    if b > 0:
        sig[-b:] *= 0.5 + 0.5 * np.cos(np.linspace(0, np.pi, b))
    return sig


def pad_note(freq, dur, amp, phase=0.0):
    """暖色合成垫底：双失谐叠加 + 少量谐波，返回 (L, R)。"""
    rel = 0.9
    n = int((dur + rel) * SR)
    t = np.arange(n) / SR
    env = np.ones(n)
    a = int(0.55 * SR)
    env[:a] = 0.5 - 0.5 * np.cos(np.linspace(0, np.pi, a))
    r = int(rel * SR)
    env[-r:] = 0.5 + 0.5 * np.cos(np.linspace(0, np.pi, r))
    env *= 1.0 + 0.06 * np.sin(2 * np.pi * 0.19 * t + phase)

    def voice(det, ph):
        w = 2 * np.pi * freq * (1 + det) * t + ph
        return (
            np.sin(w)
            + 0.26 * np.sin(2 * w + 0.4)
            + 0.10 * np.sin(3 * w + 0.9)
            + 0.035 * np.sin(4 * w + 1.3)
        )

    hi = voice(0.0028, phase)
    lo = voice(-0.0028, phase + 0.7)
    mid = voice(0.0, phase + 1.6)
    L = (0.48 * hi + 0.18 * lo + 0.34 * mid) * env * amp
    R = (0.18 * hi + 0.48 * lo + 0.34 * mid) * env * amp
    return L, R


def bass_tone(freq, dur, amp, pluck=False):
    rel = 0.16
    n = int((dur + rel) * SR)
    t = np.arange(n) / SR
    w = 2 * np.pi * freq * t
    y = np.sin(w) + 0.24 * np.sin(2 * w + 0.2) + 0.07 * np.sin(3 * w + 0.6)
    if pluck:
        env = (1 - np.exp(-t * 600)) * np.exp(-t * 3.4)
    else:
        env = 1 - np.exp(-t * 55)
        decay = np.exp(-t * 0.55)
        env *= decay
        r = int(rel * SR)
        env[-r:] *= 0.5 + 0.5 * np.cos(np.linspace(0, np.pi, r))
    y = y * env * amp
    return fade_edges(y, 0.005, 0.02)


def pluck_tone(freq, amp, decay=4.4, bright=1.0, dur=1.7):
    n = int(dur * SR)
    t = np.arange(n) / SR
    w = 2 * np.pi * freq * t
    y = (
        np.sin(w)
        + 0.30 * bright * np.sin(2 * w + 0.35) * np.exp(-t * 1.7)
        + 0.13 * bright * np.sin(3 * w + 0.85) * np.exp(-t * 2.8)
        + 0.055 * bright * np.sin(4 * w + 1.2) * np.exp(-t * 4.2)
        + 0.025 * bright * np.sin(5 * w + 0.2) * np.exp(-t * 6.0)
    )
    env = (1 - np.exp(-t * 950)) * np.exp(-t * decay)
    y = y * env * amp
    return fade_edges(y, 0.002, 0.02)


def bell_tone(freq, amp, decay=2.1, dur=3.4):
    n = int(dur * SR)
    t = np.arange(n) / SR
    w = 2 * np.pi * freq * t
    parts = [
        (1.0, 1.0, 1.0),
        (2.01, 0.40, 1.7),
        (2.76, 0.20, 2.3),
        (4.08, 0.10, 3.2),
        (5.42, 0.05, 4.3),
    ]
    y = np.zeros(n)
    for mult, a, d in parts:
        y += a * np.sin(mult * w + 0.2 * mult) * np.exp(-t * decay * d)
    env = (1 - np.exp(-t * 1200))
    y = y * env * amp
    return fade_edges(y, 0.002, 0.03)


def make_perc_bank():
    rng = np.random.RandomState(20261217)
    # 细碎 shaker / tick
    n_t = int(0.09 * SR)
    tt = np.arange(n_t) / SR
    noise = rng.randn(n_t)
    sos_hi = signal.butter(2, [5200, 12500], 'bandpass', fs=SR, output='sos')
    tick_core = signal.sosfilt(sos_hi, noise)
    tick_core /= np.max(np.abs(tick_core)) + 1e-9
    tick = tick_core * np.exp(-tt * 70) * (1 - np.exp(-tt * 2500))
    # 木质 rim / brush
    n_r = int(0.11 * SR)
    tr = np.arange(n_r) / SR
    noise_r = rng.randn(n_r)
    sos_mid = signal.butter(2, [1400, 3800], 'bandpass', fs=SR, output='sos')
    rim_core = signal.sosfilt(sos_mid, noise_r)
    rim_core /= np.max(np.abs(rim_core)) + 1e-9
    rim = rim_core * np.exp(-tr * 58) * (1 - np.exp(-tr * 1800))
    # 柔和底鼓：正弦下扫
    n_k = int(0.48 * SR)
    tk = np.arange(n_k) / SR
    tau = 0.034
    phase = 2 * np.pi * (47.0 * tk + (128.0 - 47.0) * tau * (1 - np.exp(-tk / tau)))
    kick = np.sin(phase) * (1 - np.exp(-tk * 1600)) * np.exp(-tk * 17)
    return tick, rim, kick


TICK, RIM, KICK = make_perc_bank()


def add_mono(buf, sig, start, pan=0.0, gain=1.0):
    i0 = int(round(start * SR))
    if i0 >= len(buf):
        return
    i1 = min(len(buf), i0 + len(sig))
    n = i1 - i0
    if n <= 0:
        return
    # 等功率声像
    ang = (pan + 1.0) * np.pi / 4.0
    gl, gr = np.cos(ang) * gain, np.sin(ang) * gain
    buf[i0:i1, 0] += (sig[:n] * gl).astype(np.float32)
    buf[i0:i1, 1] += (sig[:n] * gr).astype(np.float32)


def add_stereo(buf, sig_l, sig_r, start, gain=1.0):
    i0 = int(round(start * SR))
    if i0 >= len(buf):
        return
    i1 = min(len(buf), i0 + len(sig_l))
    n = i1 - i0
    if n <= 0:
        return
    buf[i0:i1, 0] += (sig_l[:n] * gain).astype(np.float32)
    buf[i0:i1, 1] += (sig_r[:n] * gain).astype(np.float32)


# ---------------------------------------------------------------------------
# 编曲
# ---------------------------------------------------------------------------
def compose():
    pad_bus = np.zeros((N, 2), dtype=np.float32)
    bass_bus = np.zeros((N, 2), dtype=np.float32)
    keys_bus = np.zeros((N, 2), dtype=np.float32)
    tick_bus = np.zeros((N, 2), dtype=np.float32)
    rim_bus = np.zeros((N, 2), dtype=np.float32)
    kick_bus = np.zeros((N, 2), dtype=np.float32)

    def add_pluck(t, midi, amp, pan=0.0, decay=4.4, bright=1.0, echo=True):
        sig = pluck_tone(mtof(midi), amp, decay=decay, bright=bright)
        add_mono(keys_bus, sig, t, pan=pan)
        if echo:
            add_mono(keys_bus, sig, t + 0.375, pan=-0.62 * np.sign(pan or 1.0), gain=0.30)
            add_mono(keys_bus, sig, t + 0.75, pan=0.48 * np.sign(pan or 1.0), gain=0.12)

    for bar, name in enumerate(PROG):
        ch = CH[name]
        root = ch['bass']
        pad = ch['pad']
        arp = ch['arp']
        sec_name, sec_start, seclen = section_info(bar)
        local = bar - sec_start
        sec = STYLE[sec_name]
        t0 = bar * BAR

        # ---- 垫底和弦 ----
        pad_gain = {
            'hook': 0.30, 'node': 0.30, 'noncommute': 0.34, 'readout': 0.27,
            'ledger': 0.29, 'simplex': 0.31, 'chain': 0.35, 'ending': 0.38,
        }[sec]
        if sec_name == 'formal':
            pad_gain = 0.32
        for i, m in enumerate(pad):
            l, r = pad_note(mtof(m), BAR, pad_gain / max(3, len(pad)) * 2.2, phase=0.8 * i + 0.3 * bar)
            add_stereo(pad_bus, l.astype(np.float32), r.astype(np.float32), t0)
        # 高八度薄层：后半段逐步加入
        if sec in ('simplex', 'chain', 'ending'):
            for i, m in enumerate(pad[1:3]):
                l, r = pad_note(mtof(m + 12), BAR, 0.030 if sec != 'ending' else 0.040, phase=1.2 * i + bar)
                add_stereo(pad_bus, l.astype(np.float32), r.astype(np.float32), t0)

        # ---- 贝斯 ----
        if sec in ('hook', 'node', 'ending'):
            dur = 2.35 if sec != 'ending' else 2.6
            amp = {'hook': 0.20, 'node': 0.24, 'ending': 0.30}[sec]
            add_mono(bass_bus, bass_tone(mtof(root), dur, amp), t0, pan=0.0)
            if sec == 'node' and local >= 2:
                add_mono(bass_bus, bass_tone(mtof(root), 0.62, 0.13, pluck=True), t0 + 1.5, pan=0.0)
        elif sec == 'noncommute':
            amp = 0.26
            add_mono(bass_bus, bass_tone(mtof(root), 1.35, amp), t0, pan=0.0)
            add_mono(bass_bus, bass_tone(mtof(root), 0.55, 0.15, pluck=True), t0 + 1.5, pan=0.0)
            add_mono(bass_bus, bass_tone(mtof(root), 0.50, 0.12, pluck=True), t0 + 2.25, pan=0.0)
        elif sec == 'readout':
            add_mono(bass_bus, bass_tone(mtof(root), 2.3, 0.25), t0, pan=0.0)
            add_mono(bass_bus, bass_tone(mtof(root), 0.52, 0.15, pluck=True), t0 + 1.5, pan=0.0)
        elif sec in ('ledger', 'simplex'):
            add_mono(bass_bus, bass_tone(mtof(root), 2.3, 0.27), t0, pan=0.0)
            for bt in (0.75, 1.5, 2.25):
                add_mono(bass_bus, bass_tone(mtof(root), 0.42, 0.16, pluck=True), t0 + bt, pan=0.0)
        elif sec == 'chain':
            add_mono(bass_bus, bass_tone(mtof(root), 2.3, 0.29), t0, pan=0.0)
            for bt in (0.375, 0.75, 1.125, 1.5, 1.875, 2.25, 2.625):
                add_mono(bass_bus, bass_tone(mtof(root), 0.34, 0.16, pluck=True), t0 + bt, pan=0.0)

        # ---- 拨弦琶音 / 钟琴 ----
        if sec == 'hook':
            if local in (1, 2):
                for k, (bt, idx) in enumerate([(0.0, 0), (1.5, 2), (2.25, 4)]):
                    add_pluck(t0 + bt, arp[idx], 0.095, pan=-0.28 + 0.28 * k, decay=4.0)
            elif local >= 3:
                for k, (bt, idx) in enumerate([(0.0, 0), (0.75, 1), (1.5, 2), (2.25, 4)]):
                    add_pluck(t0 + bt, arp[idx], 0.105 + 0.008 * k, pan=-0.36 + 0.24 * k, decay=4.2)
        elif sec == 'node':
            pat = [0, 2, 1, 3, 4, 2, 3, 1]
            gain = 0.085 + 0.004 * min(local, 10)
            for k, idx in enumerate(pat):
                if local == 0 and k > 4:
                    continue
                add_pluck(t0 + k * 0.375, arp[idx], gain, pan=0.42 * (-1) ** k, decay=4.6, bright=0.85)
        elif sec == 'noncommute':
            pat = [0, None, 3, 2, None, 1, 4, None]
            tension = 1.0 + 0.025 * min(local, 14)
            for k, idx in enumerate(pat):
                if idx is None:
                    continue
                add_pluck(t0 + k * 0.375, arp[idx] - 12, 0.075 * tension, pan=0.5 * (-1) ** k, decay=5.4, bright=0.7)
            if local >= 4:
                add_pluck(t0 + 2.625, arp[5], 0.060 + 0.006 * min(local - 4, 8), pan=0.3, decay=5.0, bright=0.8)
        elif sec == 'readout':
            pat = [0, 1, 2, 3, 4, 3, 2, 1, 0, 2, 4, 3, 2, 4, 5, 3]
            for k, idx in enumerate(pat):
                add_pluck(t0 + k * 0.1875, arp[idx % len(arp)], 0.068, pan=0.55 * (-1) ** k, decay=5.6, bright=1.15)
            if local >= 4:
                spark = arp[4] + 12
                sig = bell_tone(mtof(spark), 0.045, decay=2.3)
                add_mono(keys_bus, sig, t0 + 1.5, pan=0.25)
                add_mono(keys_bus, sig, t0 + 1.875, pan=-0.30, gain=0.35)
        elif sec == 'ledger':
            pat = [0, 2, 1, 3, 2, None, 4, 2]
            for k, idx in enumerate(pat):
                if idx is None:
                    continue
                add_pluck(t0 + k * 0.375, arp[idx], 0.095, pan=0.40 * (-1) ** k, decay=4.2, bright=0.95)
            if local >= 4 and local % 2 == 0:
                add_pluck(t0 + 1.875, arp[5], 0.052, pan=-0.2, decay=4.8, bright=1.0)
        elif sec == 'simplex':
            pat = [0, 1, 2, 3, 4, 3, 2, 1, 2, 3, 4, 5, 4, 3, 2, 1]
            for k, idx in enumerate(pat):
                add_pluck(t0 + k * 0.1875, arp[idx % len(arp)] + 12, 0.060, pan=0.58 * (-1) ** k, decay=5.2, bright=1.2)
            # 每两小节一次高音闪烁
            if local % 2 == 0:
                sig = bell_tone(mtof(arp[4] + 12), 0.040, decay=2.2)
                add_mono(keys_bus, sig, t0 + 1.5, pan=0.28)
            if local >= 4:
                # 简洁五声音阶动机（D 大调：D E F# A B）
                motif = [86, 81, 83, 78, 81, 86]
                m = motif[(local - 4) % len(motif)]
                sig = bell_tone(mtof(m), 0.070, decay=1.9)
                add_mono(keys_bus, sig, t0 + 0.0, pan=-0.18)
                add_mono(keys_bus, sig, t0 + 0.75, pan=0.25, gain=0.30)
        elif sec == 'chain':
            pat = [0, 2, 1, 3, 4, 2, 5, 3]
            gain = 0.100 + 0.010 * min(local, 6)
            for k, idx in enumerate(pat):
                add_pluck(t0 + k * 0.375, arp[idx], gain, pan=0.46 * (-1) ** k, decay=4.4, bright=1.05)
                if local >= 2:
                    add_pluck(t0 + k * 0.375 + 0.1875, arp[(idx + 2) % len(arp)] + 12, 0.036, pan=-0.5 * (-1) ** k, decay=6.0, bright=1.2)
            if local >= 3:
                sig = bell_tone(mtof(arp[4] + 12), 0.060, decay=1.8)
                add_mono(keys_bus, sig, t0 + 1.5, pan=0.2)
        elif sec == 'ending':
            # 片尾三拍：疏朗的钟琴落点
            idxs = {0: [4, 7], 1: [2, 5], 2: [0, 4]}.get(local, [0, 4])
            for k, idx in enumerate(idxs):
                sig = bell_tone(mtof(arp[idx] + 12), 0.075 - 0.012 * k, decay=1.8 + 0.2 * k, dur=4.2)
                add_mono(keys_bus, sig, t0 + k * 0.75, pan=-0.22 + 0.44 * k)

        # ---- 打击与脉冲 ----
        if sec == 'hook':
            if local >= 1:
                for bt in (0.75, 1.5, 2.25):
                    add_mono(tick_bus, TICK, t0 + bt, pan=0.25 * (-1) ** int(bt * 4), gain=0.030)
        elif sec == 'node':
            for k in range(8):
                if local == 0 and k < 4:
                    continue
                add_mono(tick_bus, TICK, t0 + k * 0.375, pan=0.35 * (-1) ** k, gain=0.040 if k % 2 == 0 else 0.026)
        elif sec == 'noncommute':
            for k in range(16):
                add_mono(tick_bus, TICK, t0 + k * 0.1875, pan=0.32 * (-1) ** k, gain=0.034 if k % 4 == 2 else 0.020)
            add_mono(kick_bus, KICK, t0, gain=0.20)
            add_mono(kick_bus, KICK, t0 + 1.5, gain=0.15)
        elif sec == 'readout':
            for k in range(8):
                add_mono(tick_bus, TICK, t0 + k * 0.375, pan=0.30 * (-1) ** k, gain=0.036 if k % 2 == 1 else 0.022)
            add_mono(kick_bus, KICK, t0, gain=0.18)
            add_mono(kick_bus, KICK, t0 + 1.5, gain=0.14)
        elif sec in ('ledger', 'simplex'):
            for k in range(16):
                add_mono(tick_bus, TICK, t0 + k * 0.1875, pan=0.34 * (-1) ** k, gain=0.030 if k % 4 == 2 else 0.017)
            add_mono(kick_bus, KICK, t0, gain=0.30 if sec == 'ledger' else 0.25)
            add_mono(kick_bus, KICK, t0 + 1.5, gain=0.24 if sec == 'ledger' else 0.19)
            if sec == 'ledger':
                add_mono(kick_bus, KICK, t0 + 2.25, gain=0.11)
            for bt in (0.75, 2.25):
                add_mono(rim_bus, RIM, t0 + bt, pan=-0.16, gain=0.11 if sec == 'ledger' else 0.075)
        elif sec == 'chain':
            for k in range(16):
                add_mono(tick_bus, TICK, t0 + k * 0.1875, pan=0.36 * (-1) ** k, gain=0.040 if k % 4 == 2 else 0.024)
            for bt, g in ((0.0, 0.32), (1.0, 0.18), (1.5, 0.28), (2.5, 0.20)):
                add_mono(kick_bus, KICK, t0 + bt, gain=g)
            for bt in (0.75, 2.25):
                add_mono(rim_bus, RIM, t0 + bt, pan=-0.12, gain=0.115)
            if local == seclen - 1:
                for bt in (2.25, 2.4375, 2.625, 2.8125):
                    add_mono(rim_bus, RIM, t0 + bt, pan=0.25, gain=0.07)
        elif sec == 'ending':
            add_mono(tick_bus, TICK, t0, pan=-0.2, gain=0.028)

    return pad_bus, bass_bus, keys_bus, tick_bus, rim_bus, kick_bus, tick_bus  # last unused placeholder


def reverb_ir():
    rng = np.random.RandomState(20261218)
    n = int(2.1 * SR)
    t = np.arange(n) / SR
    decay = np.exp(-t * 2.6)
    sos = signal.butter(2, [280, 4200], 'bandpass', fs=SR, output='sos')
    ir_l = signal.sosfilt(sos, rng.randn(n)) * decay
    ir_r = signal.sosfilt(sos, rng.randn(n)) * decay
    # 少许早期反射
    for delay_ms, g in ((17, 0.5), (29, 0.35), (43, 0.25)):
        i = int(delay_ms * SR / 1000)
        ir_l[i] += g
        ir_r[i + 37] += g
    ir_l /= np.sqrt(np.sum(ir_l ** 2)) + 1e-9
    ir_r /= np.sqrt(np.sum(ir_r ** 2)) + 1e-9
    return ir_l.astype(np.float32), ir_r.astype(np.float32)


def convolve_stereo(bus, ir_l, ir_r):
    l = signal.fftconvolve(bus[:, 0], ir_l, mode='full')[:len(bus)]
    r = signal.fftconvolve(bus[:, 1], ir_r, mode='full')[:len(bus)]
    return np.stack([l, r], axis=1).astype(np.float32)


def master():
    pad, bass, keys, tick, rim, kick, _ = compose()
    print('  buses composed')

    sos_pad_hp = signal.butter(2, 95, 'highpass', fs=SR, output='sos')
    sos_pad_lp = signal.butter(2, 2350, 'lowpass', fs=SR, output='sos')
    pad = signal.sosfiltfilt(sos_pad_hp, pad, axis=0).astype(np.float32)
    pad = signal.sosfiltfilt(sos_pad_lp, pad, axis=0).astype(np.float32)

    sos_bass_lp = signal.butter(2, 430, 'lowpass', fs=SR, output='sos')
    sos_bass_hp = signal.butter(2, 30, 'highpass', fs=SR, output='sos')
    bass = signal.sosfiltfilt(sos_bass_hp, bass, axis=0).astype(np.float32)
    bass = signal.sosfiltfilt(sos_bass_lp, bass, axis=0).astype(np.float32)

    sos_keys_hp = signal.butter(2, 140, 'highpass', fs=SR, output='sos')
    sos_keys_lp = signal.butter(2, 9200, 'lowpass', fs=SR, output='sos')
    keys = signal.sosfiltfilt(sos_keys_hp, keys, axis=0).astype(np.float32)
    keys = signal.sosfiltfilt(sos_keys_lp, keys, axis=0).astype(np.float32)

    tick = signal.sosfiltfilt(signal.butter(2, 3600, 'highpass', fs=SR, output='sos'), tick, axis=0).astype(np.float32)
    rim = signal.sosfiltfilt(signal.butter(2, 900, 'highpass', fs=SR, output='sos'), rim, axis=0).astype(np.float32)
    kick = signal.sosfiltfilt(signal.butter(2, 28, 'highpass', fs=SR, output='sos'), kick, axis=0).astype(np.float32)

    ir_l, ir_r = reverb_ir()
    print('  convolving reverb')
    keys_wet = convolve_stereo(keys, ir_l, ir_r)
    pad_wet = convolve_stereo(pad, ir_l, ir_r)

    mix = (
        pad * 0.60 + pad_wet * 0.10
        + bass * 0.82
        + keys * 0.68 + keys_wet * 0.22
        + tick * 0.62 + rim * 0.62 + kick * 0.78
    ).astype(np.float32)

    # 整体轻微总线均衡：去次低频、柔化极高
    mix = signal.sosfiltfilt(signal.butter(2, 24, 'highpass', fs=SR, output='sos'), mix, axis=0).astype(np.float32)
    mix = signal.sosfiltfilt(signal.butter(2, 15500, 'lowpass', fs=SR, output='sos'), mix, axis=0).astype(np.float32)

    # 首尾淡入淡出
    n_fi = int(0.10 * SR)
    n_fo = int(1.9 * SR)
    mix[:n_fi] *= np.linspace(0.0, 1.0, n_fi, dtype=np.float32)[:, None] ** 2
    mix[-n_fo:] *= (0.5 + 0.5 * np.cos(np.linspace(0, np.pi, n_fo, dtype=np.float32)))[:, None]

    peak = float(np.max(np.abs(mix)))
    target = 0.92
    mix *= target / (peak + 1e-9)
    tail_peak = float(np.max(np.abs(mix[-int(0.2 * SR):])))
    print('  raw peak %.4f -> normalized %.4f, last 200ms peak %.5f' % (peak, target, tail_peak))
    return mix


def write_wav(path, stereo):
    os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
    pcm = np.clip(stereo, -1.0, 1.0)
    pcm = (pcm * 32767.0).astype('<i2')
    with wave.open(path, 'wb') as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    n = pcm.shape[0]
    print('wrote %s  %d frames  %.3f s  %.2f MB' % (path, n, n / SR, os.path.getsize(path) / 1024 / 1024))


def native_ffmpeg():
    """优先使用 BILI_FFMPEG，其次 imageio-ffmpeg 完整版，再退到 Remotion 自带 ffmpeg（不依赖 WSL）。"""
    env = os.environ.get('BILI_FFMPEG', '')
    if env and os.path.exists(env):
        return env
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:  # noqa: BLE001
        pass
    here = os.path.dirname(os.path.abspath(__file__))
    cand = os.path.join(
        os.path.dirname(here), 'node_modules', '@remotion',
        'compositor-win32-x64-msvc', 'ffmpeg.exe',
    )
    if os.path.exists(cand):
        return cand
    raise SystemExit('未找到可用的完整 ffmpeg（请设置 BILI_FFMPEG 或安装 imageio-ffmpeg）')


def normalize_with_native_ffmpeg(raw_path, dst_path):
    """经本机 ffmpeg 两遍 loudnorm 生成交付母带（48 kHz / 16-bit / 立体声）。"""
    ffmpeg = native_ffmpeg()
    target = 'loudnorm=I=-14:TP=-1.5:LRA=11'
    r1 = subprocess.run(
        [ffmpeg, '-hide_banner', '-nostats', '-i', raw_path, '-af', target + ':print_format=json', '-f', 'null', '-'],
        capture_output=True, timeout=600,
    )
    err = (r1.stderr or b'').decode('utf-8', 'replace')
    m = re.search(r'\{[^{}]*"input_i"[^{}]*\}', err, re.S)
    if r1.returncode != 0 or not m:
        print(err[-2000:])
        raise SystemExit('loudnorm pass-1 failed rc=%d' % r1.returncode)
    d = json.loads(m.group(0))
    af = (
        target
        + ':measured_I=%s:measured_TP=%s:measured_LRA=%s:measured_thresh=%s:offset=%s'
        % (d['input_i'], d['input_tp'], d['input_lra'], d['input_thresh'], d['target_offset'])
        + ':linear=true:print_format=summary'
    )
    r2 = subprocess.run(
        [ffmpeg, '-y', '-hide_banner', '-i', raw_path, '-af', af, '-ar', '48000', '-c:a', 'pcm_s16le', dst_path],
        capture_output=True, timeout=600,
    )
    out = (r2.stderr or b'').decode('utf-8', 'replace')
    for line in out.splitlines():
        if any(k in line for k in ('Input Integrated', 'Input True Peak', 'Output Integrated', 'Output True Peak', 'Normalization Type')):
            print('  ' + line.strip())
    if r2.returncode != 0:
        print(out[-2000:])
        raise SystemExit('loudnorm pass-2 failed rc=%d' % r2.returncode)
    print('mastered -> %s (%.2f MB)' % (dst_path, os.path.getsize(dst_path) / 1024 / 1024))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', default=os.path.join('out', 'bili-music-raw.wav'))
    ap.add_argument('--normalize', default='', help='另经本机 ffmpeg loudnorm 输出交付母带路径（如 public/bili-music.wav）')
    args = ap.parse_args()
    print('composing 80 BPM / %d bars / %.0f s ...' % (BARS, DUR))
    mix = master()
    write_wav(args.out, mix)
    rms = float(np.sqrt(np.mean(mix.astype(np.float64) ** 2)))
    print('raw RMS: %.2f dBFS' % (20 * np.log10(rms + 1e-12)))
    if args.normalize:
        normalize_with_native_ffmpeg(args.out, args.normalize)


if __name__ == '__main__':
    main()
