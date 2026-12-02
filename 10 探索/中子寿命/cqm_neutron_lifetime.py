"""CQM 中子寿命探索：谱流条件的数值核对。

仅用 Python 标准库。运行：
    python "10 探索/中子寿命/cqm_neutron_lifetime.py"

本脚本不计算 A4 嘉当谱或行列式：不存在可作为中子缺陷桥的 A4 嘉当谱；4-单纯形边-面谱 {9,4,1} 是另一对象，保留。中子亏角属缺口 N2。
这里只把实验 Δm/m_p 当作输入，核对谱流闭式的数值。
所有数值均为构造后验数字校验，不是第一性预言；缺口见同目录推导稿。
"""

import math

# ---------- 基本常数（PDG 2024/2026，MeV、s） ----------
C = 0.023095708966          # ☯ = xi'(1)/xi(1)
E1_EFF = 200.0405           # 归档 CNT 的第一耦级有效值（含 Adele 修正）
HBAR = 6.582119569e-22      # MeV s
M_P = 938.27208816          # MeV
M_N = 939.56542052          # MeV
DM = M_N - M_P              # MeV

# ---------- 质量比（实验输入，不是 CQM 输出；N1 仍开放） ----------
MASS_RATIO = DM / M_P

# ---------- 谱流条件公式 ----------
# u0 = -sqrt(E1_eff/(pi*C)); tau = e^{-u0}(1-1/e) hbar/(C*eps*m_p)
U0 = -math.sqrt(E1_EFF / (math.pi * C))
TAU_CQM = math.exp(-U0) * (1.0 - 1.0 / math.e) * HBAR / (C * DM)

# ---------- 标准模型近似核对 ----------
GF = 1.1663787e-11          # MeV^-2
VUD = 0.97420
M_E = 0.51099895            # MeV
LAMBDA = -1.2753            # g_A/g_V
PHASE_SPACE = 1.6887        # f(Delta), Delta=(m_n-m_p)/m_e
DELTA_R = 0.03886           # 辐射修正
RATE = (GF ** 2 * VUD ** 2 * M_E ** 5 * PHASE_SPACE
        * (1.0 + 3.0 * LAMBDA ** 2) * (1.0 + DELTA_R)
        / (2.0 * math.pi ** 3))
TAU_SM_APPROX = 1.0 / (RATE * 1.519267e21)  # MeV -> s^-1

# ---------- 输出 ----------
print(f"Delta m/m_p          = {MASS_RATIO:.12e}")
print()
print(f"u0                   = {U0:.9f}")
print(f"tau_CQM              = {TAU_CQM:.6f} s")
print(f"tau_SM (approx)      = {TAU_SM_APPROX:.3f} s")
print()
for label, value in [
    ("PDG 2026 average", 878.6),
    ("UCNtau 2025", 877.83),
    ("beam average", 888.0),
    ("SM prediction", 879.6),
]:
    print(f"{label:20s} {value:8.2f} s   diff vs CQM {TAU_CQM - value:+7.2f} s "
          f"({(TAU_CQM - value) / value:+.3%})")
