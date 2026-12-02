"""CQM 中子寿命差异：由 D(delta) 显式推到 5 权 4-单纯形顶点角亏。

第一性链条（本文只做这一步，不引入 c/rho 拟合）：
    D(delta) = A4 型单根 Gram 矩阵（4x4）
    alpha_i = nu_i - nu_{i+1},  sum_i nu_i = 0
    G(delta) = B D(delta) B^T（5x5 权 Gram 矩阵）
    L_ij^2 = G_ii + G_jj - 2 G_ij
    theta_{v,ab} = arccos[(L_va^2 + L_vb^2 - L_ab^2)/(2 L_va L_vb)]
    delta_v = 2*pi - sum_{a<b, a,b != v} theta_{v,ab}

delta_v 是 FG 正文的顶点角亏（顶点面角和之亏），不是 v_tau 里的铰链亏角。
从顶点角亏到铰链亏角的换算、以及瓶/束声子平均，仍是 N2/D-a，不在本脚本内。

仅用 Python 标准库。运行：
    python "10 探索/中子寿命/cqm_neutron_geometry.py"
"""

import math

EPS0 = 0.0012
DELTA = 1.0 - EPS0


def D_matrix(delta):
    """A4 型单根 Gram 矩阵；只改 alpha3-alpha4 非对角元。"""
    return [
        [2.0, -1.0, 0.0, 0.0],
        [-1.0, 2.0, -1.0, 0.0],
        [0.0, -1.0, 2.0, -delta],
        [0.0, 0.0, -delta, 2.0],
    ]


# nu = B alpha；B 的每一列和为 0（sum nu_i = 0）
B = [
    [4.0 / 5.0, 3.0 / 5.0, 2.0 / 5.0, 1.0 / 5.0],
    [-1.0 / 5.0, 3.0 / 5.0, 2.0 / 5.0, 1.0 / 5.0],
    [-1.0 / 5.0, -2.0 / 5.0, 2.0 / 5.0, 1.0 / 5.0],
    [-1.0 / 5.0, -2.0 / 5.0, -3.0 / 5.0, 1.0 / 5.0],
    [-1.0 / 5.0, -2.0 / 5.0, -3.0 / 5.0, -4.0 / 5.0],
]


def gram_weights(delta):
    D = D_matrix(delta)
    G = [[0.0] * 5 for _ in range(5)]
    for i in range(5):
        for j in range(5):
            G[i][j] = sum(B[i][k] * D[k][l] * B[j][l]
                          for k in range(4) for l in range(4))
    return G


def edge_lengths(G):
    L = [[0.0] * 5 for _ in range(5)]
    for i in range(5):
        for j in range(5):
            L[i][j] = math.sqrt(max(0.0, G[i][i] + G[j][j] - 2.0 * G[i][j]))
    return L


def vertex_deficits(L):
    """delta_v = 2pi - sum_{a<b, a,b != v} theta_{v,ab}。"""
    deficits = []
    for v in range(5):
        others = [x for x in range(5) if x != v]
        total = 0.0
        for ia in range(4):
            for ib in range(ia + 1, 4):
                a, b = others[ia], others[ib]
                cos_t = (L[v][a] ** 2 + L[v][b] ** 2 - L[a][b] ** 2) / (
                    2.0 * L[v][a] * L[v][b]
                )
                cos_t = max(-1.0, min(1.0, cos_t))
                total += math.acos(cos_t)
        deficits.append(2.0 * math.pi - total)
    return deficits


def main():
    G_ref = gram_weights(1.0)      # 质子 A4：delta=1
    G_def = gram_weights(DELTA)    # 中子：delta=1-eps0
    L_ref = edge_lengths(G_ref)
    L_def = edge_lengths(G_def)
    d_ref = vertex_deficits(L_ref)
    d_def = vertex_deficits(L_def)

    print("=== D(delta) -> B D B^T -> 5 权 Gram -> 边长 -> 顶点角亏 ===")
    print(f"delta = 1 - eps0 = {DELTA:.4f}")
    print()
    print("质子 A4（delta=1）:")
    print(f"  G_ii = {G_ref[0][0]:.9f}, G_ij(i!=j) = {G_ref[0][1]:.9f}")
    print(f"  L_ij = {L_ref[0][1]:.9f}")
    print("  vertex deficits =", " ".join(f"{x:+.3e}" for x in d_ref))
    print()
    print("中子缺陷（delta=1-eps0）:")
    print(f"  G_ii = {G_def[0][0]:.9f}, G_ij(i!=j) = {G_def[0][1]:.9f}")
    print(f"  L_ij 范围 = [{min(L_def[i][j] for i in range(5) for j in range(i+1,5)):.9f}, "
          f"{max(L_def[i][j] for i in range(5) for j in range(i+1,5)):.9f}]")
    print("  vertex deficits =", " ".join(f"{x:+.6e}" for x in d_def))
    print()
    print("=== 与所需 0.13 rad 的比较 ===")
    terminal = d_def[4]
    print(f"终端顶点 v5 的角亏      = {terminal:+.6e} rad")
    print(f"所需 |Delta eps|       = 1.300000e-01 rad")
    print(f"所需/|终端角亏|        = {0.13/abs(terminal):.1f} 倍")
    print()
    v_tau = math.sqrt(max(0.0, 1.0 - terminal / (2.0 * math.pi)))
    print("=== 若 eps = 终端顶点角亏（核心理论读法） ===")
    print(f"v_tau(中子)            = {v_tau:.9f}")
    print(f"相对质子 v_tau=1 的寿命比 = {1.0/v_tau:.9f}")
    print(f"最大寿命效应           = {1.0/v_tau - 1.0:.3%}")
    print(f"观测所需约 1.1%，倍数   = {0.011/(1.0/v_tau - 1.0):.1f} 倍")
    print()
    print("注意：以上是顶点角亏。v_tau 用的是铰链亏角；")
    print("      顶点->铰链的换算（N2）与瓶/束声子平均（D-a）仍未写出。")
    print("      本脚本不引入 c 或 rho(omega) 拟合。")


if __name__ == "__main__":
    main()
