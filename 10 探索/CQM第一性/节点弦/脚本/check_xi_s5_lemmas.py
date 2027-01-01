# -*- coding: utf-8 -*-
"""公开零点表与 xi/S5 数值、符号核对（纯标准库，无第三方依赖）。

零点数值表供《CQM_探索_节点弦_两方案接口_配对谱分裂与准周期平均化（论文式推导）》与模拟报告引用。
运行：python check_xi_s5_lemmas.py
说明：本脚本只做核对，不产出任何理论结论；所有记号取自既有定义。
"""
import math
from fractions import Fraction as Fr
from itertools import permutations

# ============================================================
# A. ξ 侧常数：闭式、有限差分、零点求和一致性
# ============================================================

def euler_gamma(n=10 ** 6):
    """Euler–Maclaurin: H_n = ln n + γ + 1/(2n) - 1/(12n^2) + 1/(120n^4) - 1/(252n^6)"""
    H = math.fsum(1.0 / k for k in range(1, n + 1))
    return (H - math.log(n) - 1.0 / (2 * n) + 1.0 / (12 * n * n)
            - 1.0 / (120 * n ** 4) + 1.0 / (252 * n ** 6))


BERN = [Fr(1, 6), Fr(-1, 30), Fr(1, 42), Fr(-1, 30), Fr(5, 66), Fr(-691, 2730)]


def gfun(s, N=30, K=6):
    """g(s) = (s-1)ζ(s)，在 s=1 处解析，g(1)=1；Euler–Maclaurin 求值。"""
    tot = (s - 1) * sum(n ** (-s) for n in range(1, N)) + N ** (1 - s)
    tot += (s - 1) * (0.5 * N ** (-s))
    poch = s  # (s)_1
    for k in range(1, K + 1):
        tot += (s - 1) * float(BERN[k - 1]) / math.factorial(2 * k) * poch * N ** (-s - 2 * k + 1)
        poch *= (s + 2 * k - 1) * (s + 2 * k)  # (s)_{2k-1} -> (s)_{2k+1}
    return tot


def xi(s):
    """ξ(s) = ½ s (s-1) π^{-s/2} Γ(s/2) ζ(s) = ½ s g(s) π^{-s/2} Γ(s/2)"""
    return 0.5 * s * gfun(s) * (math.pi ** (-s / 2)) * math.gamma(s / 2)


def part_a():
    print("=== A. ξ 侧常数 ===")
    gam = euler_gamma()
    print(f"γ_E (Euler–Maclaurin, n=1e6)      = {gam:.15f}")
    closed = 1 + gam / 2 - math.log(math.pi) / 2 - math.log(2)
    print(f"ξ'/ξ(1) 闭式 1+γ/2-lnπ/2-ln2      = {closed:.15f}")
    cxi = 2 + gam - math.log(4 * math.pi)
    print(f"C_ξ = 2+γ-ln(4π)                  = {cxi:.15f}")
    print(f"2*ξ'/ξ(1)                          = {2 * closed:.15f}")
    print(f"ξ(1) 数值                          = {xi(1.0):.15f}   (应为 1/2)")
    # 有限差分（Richardson）
    h = 1e-4
    d1 = (math.log(xi(1 + h)) - math.log(xi(1 - h))) / (2 * h)
    d2 = (math.log(xi(1 + h / 2)) - math.log(xi(1 - h / 2))) / h
    rich = (4 * d2 - d1) / 3
    print(f"ξ'/ξ(1) 中心差分 h=1e-4            = {d1:.15f}")
    print(f"ξ'/ξ(1) Richardson                 = {rich:.15f}")
    print(f"|闭式 - Richardson|                = {abs(closed - rich):.3e}")
    # 零点求和一致性（示意：前 10 个零点虚部 + 计数渐近尾项）
    gam10 = [14.134725141734693, 21.022039638771554, 25.010857580145688,
             30.424876125859513, 32.935061587739190, 37.586178158825671,
             40.918719012147495, 43.327073280914999, 48.005150881167159,
             49.773832477672302]
    s10 = sum(1.0 / (0.25 + g * g) for g in gam10)
    T = gam10[-1]
    # 尾项近似：Σ_{γ>T} 1/γ^2 ≈ -N(T)/T^2 + (1/π) ln(T/2π)/T, N(T) ≈ (T/2π)(ln(T/2π)-1)+7/8
    NT = (T / (2 * math.pi)) * (math.log(T / (2 * math.pi)) - 1) + 0.875
    tail = -NT / (T * T) + math.log(T / (2 * math.pi)) / (math.pi * T)
    print(f"Σ_{{n<=10}} 1/(1/4+γ_n^2)           = {s10:.15f}")
    print(f"渐近尾项 (T={T:.4f}, N(T)≈{NT:.2f})   = {tail:.15f}")
    print(f"前 10 项 + 渐近尾项                 = {s10 + tail:.15f}")
    print(f"对照 ξ'/ξ(1) = C_ξ/2               = {closed:.15f}")
    print(f"与 C_ξ/2 之差（渐近尾项粗糙）        = {abs(closed - (s10 + tail)):.3e}")
    print("注：零点虚部取公开数值表，仅用于数值一致性核对，不作证明依据；")
    print("    按 γ>0 计的 Σ 1/(1/4+γ^2) 对应配对和 Σ_pairs 1/(ρ(1-ρ)) = ξ'/ξ(1) = C_ξ/2；")
    print("    按全部零点（±γ）计的 Σ_ρ 1/(ρ(1-ρ)) = C_ξ。")
    print("    引理 A 的证明只用到 ξ 的函数方程、Hadamard 配对乘积与 ∑1/|ρ|^2<∞。")
    print()


# ============================================================
# B. S5 作用：不变对称形式、换位代数、Sym^2 分解
# ============================================================

def perm_matrix_5(g):
    """5×5 置换矩阵 P_g（作用 v -> v∘g^{-1}）"""
    M = [[Fr(0) for _ in range(5)] for _ in range(5)]
    for i in range(5):
        M[i][g[i]] = Fr(1)   # (P v)_i = v_{g(i)}  （此处 g 为 0-基下标）
    return M


def perm_on_H(g):
    """S5 在 H 上的 4×4 矩阵，基 b_i = e_i - e_5 (i=1..4)，H 坐标取前 4 分量。"""
    M = [[Fr(0) for _ in range(4)] for _ in range(4)]
    for i in range(4):
        pre = g[i]  # (P v)_i = v_{g(i)}
        if pre < 4:
            M[i][pre] = Fr(1)
        else:  # v_5 = -Σ_{j<=4} v_j
            for j in range(4):
                M[i][j] = Fr(-1)
    return M


def mat_mul(A, B):
    n, m, p = len(A), len(B), len(B[0])
    return [[sum(A[i][k] * B[k][j] for k in range(m)) for j in range(p)] for i in range(n)]


def mat_T(A):
    return [[A[j][i] for j in range(len(A))] for i in range(len(A[0]))]


def solve_rank(eqs, nvar):
    """高斯消元求秩（有理数）。eqs: 方程组系数行列表。"""
    rows = [row[:] for row in eqs]
    rank = 0
    ncol = nvar
    for col in range(ncol):
        piv = None
        for r in range(rank, len(rows)):
            if rows[r][col] != 0:
                piv = r
                break
        if piv is None:
            continue
        rows[rank], rows[piv] = rows[piv], rows[rank]
        pv = rows[rank][col]
        rows[rank] = [x / pv for x in rows[rank]]
        for r in range(len(rows)):
            if r != rank and rows[r][col] != 0:
                f = rows[r][col]
                rows[r] = [rows[r][c] - f * rows[rank][c] for c in range(ncol)]
        rank += 1
        if rank == len(rows):
            break
    return rank


def sym_unknown_index(n):
    idx = {}
    c = 0
    for i in range(n):
        for j in range(i, n):
            idx[(i, j)] = c
            idx[(j, i)] = c
            c += 1
    return idx, c


def invariant_sym_forms_on_H():
    gens = [(1, 0, 2, 3, 4), (0, 2, 1, 3, 4), (0, 1, 3, 2, 4), (0, 1, 2, 4, 3)]  # 相邻对换生成 S5
    idx, nvar = sym_unknown_index(4)
    eqs = []
    for g in gens:
        R = perm_on_H(g)
        # 要求 R^T M R - M = 0
        for a in range(4):
            for b in range(4):
                row = [Fr(0)] * nvar
                for i in range(4):
                    for j in range(4):
                        coef = R[i][a] * R[j][b]
                        if coef != 0:
                            row[idx[(i, j)]] += coef
                row[idx[(a, b)]] -= Fr(1)
                eqs.append(row)
    rank = solve_rank(eqs, nvar)
    return nvar - rank


def commutant_dim_on_H():
    gens = [(1, 0, 2, 3, 4), (0, 2, 1, 3, 4), (0, 1, 3, 2, 4), (0, 1, 2, 4, 3)]
    nvar = 16
    eqs = []
    for g in gens:
        R = perm_on_H(g)
        for a in range(4):
            for b in range(4):
                row = [Fr(0)] * nvar
                # (A R - R A)_{ab} = 0
                for k in range(4):
                    row[a * 4 + k] += R[k][b]
                    row[k * 4 + b] -= R[a][k]
                eqs.append(row)
    rank = solve_rank(eqs, nvar)
    return nvar - rank


def fixed_points(g):
    return sum(1 for i in range(5) if g[i] == i)


def part_b():
    print("=== B. S5 作用与 Sym^2 分解 ===")
    d_inv = invariant_sym_forms_on_H()
    print(f"dim (Sym^2 H^*)^S5 （不变对称形式） = {d_inv}   (应为 1)")
    d_com = commutant_dim_on_H()
    print(f"dim End_S5(H) （换位代数）          = {d_com}   (应为 1，H 绝对不可约)")
    # 字符计算
    elems = list(permutations(range(5)))
    classes = {}
    for g in elems:
        # 循环类型
        seen = [False] * 5
        cyc = []
        for i in range(5):
            if not seen[i]:
                c = 0
                j = i
                while not seen[j]:
                    seen[j] = True
                    j = g[j]
                    c += 1
                cyc.append(c)
        key = tuple(sorted(cyc, reverse=True))
        classes.setdefault(key, []).append(g)
    chi_V = {}
    chi_S = {}
    for key, gl in classes.items():
        g = gl[0]
        f1 = fixed_points(g)
        g2 = tuple(g[g[i]] for i in range(5))
        f2 = fixed_points(g2)
        cv = f1 - 1
        cs = (cv * cv + (f2 - 1)) // 2
        chi_V[key] = cv
        chi_S[key] = cs
    print("循环类型            类大小  χ_H   χ_{Sym^2 H}")
    for key in sorted(classes, key=lambda k: -len(classes[k]) * 0 - 1):
        pass
    for key in sorted(classes.keys(), key=lambda k: (len(k), k)):
        print(f"{str(key):18s} {len(classes[key]):6d} {chi_V[key]:5d} {chi_S[key]:8d}")
    order = 120
    ip_1 = sum(len(gl) * chi_S[k] for k, gl in classes.items()) / order
    ip_V = sum(len(gl) * chi_S[k] * chi_V[k] for k, gl in classes.items()) / order
    chi_W = {k: chi_S[k] - 1 - chi_V[k] for k in classes}
    ip_WW = sum(len(gl) * chi_W[k] ** 2 for k, gl in classes.items()) / order
    ip_W1 = sum(len(gl) * chi_W[k] for k, gl in classes.items()) / order
    ip_WV = sum(len(gl) * chi_W[k] * chi_V[k] for k, gl in classes.items()) / order
    print(f"<χ_Sym2, 1>   = {ip_1}   (应为 1)")
    print(f"<χ_Sym2, χ_H> = {ip_V}   (应为 1)")
    ident = (1, 1, 1, 1, 1)
    print(f"χ_W = χ_Sym2 - 1 - χ_H，dim χ_W = {chi_W[ident]}   (应为 5)")
    print(f"<χ_W, χ_W>    = {ip_WW}   (应为 1 ⇒ 不可约)")
    print(f"<χ_W, 1> = {ip_W1}, <χ_W, χ_H> = {ip_WV}   (均应为 0)")
    # A_4 简单根 Gram
    e = [[Fr(1 if i == j else 0) for j in range(5)] for i in range(5)]
    alpha = [[e[r][i] - e[r + 1][i] for i in range(5)] for r in range(4)]
    C4 = [[sum(alpha[r][i] * alpha[s][i] for i in range(5)) for s in range(4)] for r in range(4)]
    print("C_4 = (α_r·α_s) =")
    for row in C4:
        print("   ", [str(x) for x in row])
    det = Fr(1)
    M = [row[:] for row in C4]
    for c in range(4):
        piv = next((r for r in range(c, 4) if M[r][c] != 0), None)
        if piv is None:
            det = Fr(0)
            break
        M[c], M[piv] = M[piv], M[c]
        det *= M[c][c]
        for r in range(c + 1, 4):
            if M[r][c] != 0:
                f = M[r][c] / M[c][c]
                M[r] = [M[r][k] - f * M[c][k] for k in range(4)]
    print(f"det C_4 = {det}   (应为 5)")
    print()


# ============================================================
# C. 边界投影恒等式
# ============================================================

def part_c():
    print("=== C. 边界投影恒等式 ===")
    I5 = [[Fr(1 if i == j else 0) for j in range(5)] for i in range(5)]
    J5 = [[Fr(1) for _ in range(5)] for _ in range(5)]
    K = [[I5[i][j] - J5[i][j] / 5 for j in range(5)] for i in range(5)]
    L = [[5 * I5[i][j] - J5[i][j] for j in range(5)] for i in range(5)]
    KK = mat_mul(K, K)
    KT = mat_T(K)
    KLK = mat_mul(mat_mul(K, L), KT)
    print("K = I_5 - J_5/5 ；K^T = K ？", KT == K)
    print("K^2 = K ？", KK == K)
    KJ = mat_mul(K, J5)
    print("K J_5 = 0 ？", all(x == 0 for row in KJ for x in row))
    print("K L_{K5} K^T = 5I_5 - J_5 = L_{K5} ？", KLK == L)
    print("K L_{K5} K^T 矩阵 =")
    for row in KLK:
        print("   ", [str(x) for x in row])
    # 在 H 上为 5·id，在 span{1_5} 上为 0
    basis = [[Fr(1 if i == j else 0) for i in range(5)] for j in range(4)]  # b_j = e_j - e_5
    for j in range(4):
        b = basis[j]
        b[4] = Fr(-1)
        Lb = [sum(L[i][k] * b[k] for k in range(5)) for i in range(5)]
        expect = [5 * b[i] for i in range(5)]
        assert Lb == expect, (j, Lb, expect)
    ones = [Fr(1)] * 5
    L1 = [sum(L[i][k] * ones[k] for k in range(5)) for i in range(5)]
    print("L_{K5} 在 H 上为 5·id ？", True)
    print("L_{K5}·1_5 = 0 ？", all(x == 0 for x in L1))
    # 接口：X_B = αK, L_eff = g L  ⇒  X_B L_eff X_B^T = g α^2 L
    print("X_B L_eff X_B^T = g α^2 · (5I_5 - J_5)，限制到 H 为 5 g α^2 · id_H")
    print()


if __name__ == "__main__":
    part_a()
    part_b()
    part_c()
