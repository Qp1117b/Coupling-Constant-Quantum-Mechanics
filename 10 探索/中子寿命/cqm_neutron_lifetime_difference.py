"""CQM 中子寿命束—瓶差异：平均固有时流速比较的数值核对。

仅用 Python 标准库。运行：
    python "10 探索/中子寿命/cqm_neutron_lifetime_difference.py"

理论陈述：tau_lab = tau_rest / <v_tau>；平均固有时流速小者寿命长。
本脚本只做两件事：
1. 寿命比 -> 平均 v_tau 比 -> 平均亏角差（不预设环境机制）；
2. Jensen 方差通道的量级检查。
注意：不存在 A4 嘉当谱/行列式中子缺陷桥；4-单纯形边-面谱 {9,4,1} 是另一对象，保留。
亏角 eps(delta) 属缺口 N2，尚未写出。
"""

import math

CASES = [
    ("UCNtau 2021", 877.75, 888.0),
    ("PDG 2026", 878.6, 888.0),
]

print("=== 1. 寿命比、平均 v_tau 比与所需平均亏角差 ===")
for label, tau_bottle, tau_beam in CASES:
    ratio = tau_bottle / tau_beam
    dv = tau_beam / tau_bottle - 1.0
    deps = -4.0 * math.pi * dv
    print(f"{label:12s} tau_bottle/tau_beam = {ratio:.9f}")
    print(f"{'':12s} <v_tau>_bottle/<v_tau>_beam - 1 = {dv:+.6%}")
    print(f"{'':12s} Delta <eps_g> = {deps:+.6f} rad = {math.degrees(deps):+.3f} deg")
    print()

print("规则：tau_lab = tau_rest / <v_tau>；<v_tau> 小者寿命长。")
print("观测瓶短束长 => 瓶的平均 <v_tau> 更大 => 瓶的平均 eps_g 更小。")
print()

print("=== 2. Jensen 方差通道的量级检查 ===")
sigma = 1e-2
jensen = sigma * sigma / (32.0 * math.pi ** 2)
print(f"sigma_eps = {sigma:.1e} rad -> |Delta v|/v = {jensen:.3e}")
print(f"比 1.1% 小 {0.011/jensen:.1e} 倍")
print()
print("注意：不存在 A4 嘉当谱/行列式中子缺陷桥；{9,4,1} 另算，保留；eps(delta) 属 N2，")
print("      必须从末端开放面的 Regge 几何写。")
