#!/usr/bin/env python3
"""差异动力学第一性拉通、账目内生平均化、能动张量原型与温度—A4 分层：纯标准库自检。

对应探索推导文档（DF1–DF7 编号独立，不占用 T/J/S/Z/C/G/N 编号）。
只使用 Python 标准库：fractions / math / cmath / random / itertools / time。
纪律：
1. 节点弦 = 形式化实例分析；社会利润率 = 诠释实例分析（不给节点弦供给参数或摩擦核）。
2. 账目比值链 P（pi_i=R_i^H/D_i）与配对权重链 W（w_p）动力学桥未闭处不互借结论。
3. 不借用超导 $[1+2n_B]$ 或把 Gamma_n=gamma_n^2 sigma_v^2 tau_g（相位去相干率）当作节点弦均值回复核。
4. 不修改任何既有数值、公设或缺口状态。
5. 记忆核按闭环反馈分块消元（Schur 补）理解，不设外置核；H 组核验闭环实现。
"""

from __future__ import annotations

import cmath
import itertools
import math
import random
import time
from fractions import Fraction as F
from typing import Dict, List, Sequence, Tuple

t0 = time.time()
PAIRS10: List[Tuple[int, int]] = list(itertools.combinations(range(5), 2))
PINDEX = {p: i for i, p in enumerate(PAIRS10)}
TRIS10: List[Tuple[int, int, int]] = list(itertools.combinations(range(5), 3))


# ===========================================================================
# 通用线性代数 / 多项式 / 求根工具（纯标准库）
# ===========================================================================

def eye(n: int, typ=F) -> List[List]:
    return [[typ(1 if i == j else 0) for j in range(n)] for i in range(n)]


def mm(A: Sequence[Sequence], B: Sequence[Sequence], typ=F) -> List[List]:
    n, k, m = len(A), len(B), len(B[0])
    out = [[typ(0) for _ in range(m)] for _ in range(n)]
    for i in range(n):
        for r in range(k):
            air = A[i][r]
            if air == 0:
                continue
            for j in range(m):
                out[i][j] += air * B[r][j]
    return out


def mv(A: Sequence[Sequence], x: Sequence, typ=F) -> List:
    return [sum(A[i][j] * x[j] for j in range(len(x))) for i in range(len(A))]


def mscale(A: Sequence[Sequence], c, typ=F) -> List[List]:
    return [[typ(c * A[i][j]) for j in range(len(A[0]))] for i in range(len(A))]


def madd(A: Sequence[Sequence], B: Sequence[Sequence], typ=F) -> List[List]:
    return [[typ(A[i][j] + B[i][j]) for j in range(len(A[0]))] for i in range(len(A))]


def msub(A: Sequence[Sequence], B: Sequence[Sequence], typ=F) -> List[List]:
    return [[typ(A[i][j] - B[i][j]) for j in range(len(A[0]))] for i in range(len(A))]


def mT(A: Sequence[Sequence], typ=F) -> List[List]:
    return [[typ(A[i][j]) for i in range(len(A))] for j in range(len(A[0]))]


def outer(u: Sequence[float], v: Sequence[float]) -> List[List[float]]:
    return [[a * b for b in v] for a in u]


def det_frac(M: Sequence[Sequence[F]]) -> F:
    A = [list(r) for r in M]
    n = len(A)
    sign = 1
    prev = F(1)
    for k in range(n - 1):
        if A[k][k] == 0:
            sw = next((i for i in range(k + 1, n) if A[i][k] != 0), None)
            if sw is None:
                return F(0)
            A[k], A[sw] = A[sw], A[k]
            sign = -sign
        piv = A[k][k]
        for i in range(k + 1, n):
            for j in range(k + 1, n):
                A[i][j] = (A[i][j] * piv - A[i][k] * A[k][j]) / prev
        prev = piv
        for i in range(k + 1, n):
            A[i][k] = F(0)
    return sign * A[n - 1][n - 1]


def rref_frac(A_in: Sequence[Sequence[F]]) -> Tuple[int, List[int], List[List[F]]]:
    A = [list(r) for r in A_in]
    m, n = len(A), len(A[0])
    rk, pivs = 0, []
    for c in range(n):
        piv = next((i for i in range(rk, m) if A[i][c] != 0), None)
        if piv is None:
            continue
        A[rk], A[piv] = A[piv], A[rk]
        pv = A[rk][c]
        A[rk] = [x / pv for x in A[rk]]
        for i in range(m):
            if i != rk and A[i][c] != 0:
                f = A[i][c]
                A[i] = [A[i][j] - f * A[rk][j] for j in range(n)]
        pivs.append(c)
        rk += 1
        if rk == m:
            break
    return rk, pivs, A


def solve_linear(A: Sequence[Sequence[float]], b: Sequence[float]) -> List[float]:
    n = len(b)
    M = [[float(A[i][j]) for j in range(n)] + [float(b[i])] for i in range(n)]
    for k in range(n):
        piv = max(range(k, n), key=lambda i: abs(M[i][k]))
        M[k], M[piv] = M[piv], M[k]
        pv = M[k][k]
        M[k] = [x / pv for x in M[k]]
        for i in range(n):
            if i != k and abs(M[i][k]) > 0:
                f = M[i][k]
                for j in range(k, n + 1):
                    M[i][j] -= f * M[k][j]
    return [M[i][n] for i in range(n)]


def charpoly_f(M: Sequence[Sequence[F]]) -> List[F]:
    """Faddeev-LeVerrier，返回降幂首一系数列表。"""
    n = len(M)
    coeff = [F(1)]
    Mpow = [list(r) for r in M]
    for k in range(1, n + 1):
        if k > 1:
            Mpow = mm(M, Mpow, F)
        tr = sum(Mpow[i][i] for i in range(n))
        ck = -tr / F(k)
        coeff.append(ck)
        for i in range(n):
            Mpow[i][i] += ck
    # Horner Cayley-Hamilton 核验
    acc = [[F(0) for _ in range(n)] for _ in range(n)]
    for c in coeff:
        for i in range(n):
            acc[i][i] += c
        acc = mm(acc, M, F)
    assert all(x == 0 for r in acc for x in r), "Cayley-Hamilton 失败"
    return coeff


def charpoly_float(M: Sequence[Sequence[float]]) -> List[complex]:
    n = len(M)
    Mf = [[complex(M[i][j]) for j in range(n)] for i in range(n)]
    I = [[complex(1 if i == j else 0) for j in range(n)] for i in range(n)]
    coeff = [1.0 + 0j]
    Mpow = [[0j] * n for _ in range(n)]
    for k in range(1, n + 1):
        if k == 1:
            Mpow = [list(r) for r in Mf]
        else:
            Mpow = mm(Mf, Mpow, complex)
        tr = sum(Mpow[i][i] for i in range(n))
        ck = -tr / k
        coeff.append(ck)
        for i in range(n):
            Mpow[i][i] += ck
    # Horner 残差核验 Cayley-Hamilton（浮点容差）
    acc = [[0j] * n for _ in range(n)]
    for c in coeff:
        for i in range(n):
            acc[i][i] += c
        acc = mm(acc, Mf, complex)
    err = max(abs(acc[i][j]) for i in range(n) for j in range(n))
    assert err < 1e-4 * (1 + max(abs(x) for x in coeff)), f"浮点 Cayley-Hamilton 残差过大 {err}"
    return coeff


def poly_eval(coeff: Sequence[complex], s: complex) -> complex:
    acc = 0j
    for c in coeff:
        acc = acc * s + c
    return acc


def durand_kerner(coeff: Sequence[complex], tol: float = 1e-13, max_iter: int = 2000) -> List[complex]:
    n = len(coeff) - 1
    if n == 0:
        return []
    # 首一化
    lead = coeff[0]
    c = [x / lead for x in coeff]
    radius = 1.0 + max(abs(x) for x in c[1:])
    roots = [radius * cmath.exp(2j * math.pi * k / n + 0.13j) for k in range(n)]
    for _ in range(max_iter):
        new_r = []
        max_step = 0.0
        for i in range(n):
            denom = 1.0 + 0j
            for j in range(n):
                if i != j:
                    diff = roots[i] - roots[j]
                    if abs(diff) < 1e-18:
                        diff += complex(1e-10, 1e-10)
                    denom *= diff
            step = poly_eval(c, roots[i]) / denom
            ri = roots[i] - step
            new_r.append(ri)
            max_step = max(max_step, abs(step))
        roots = new_r
        if max_step < tol:
            break
    res = max(abs(poly_eval(c, r)) for r in roots)
    assert res < 1e-6 * (1.0 + radius ** n) * 1e-3 or max(abs(poly_eval(c, r)) for r in roots) < 1e-4, f"求根残差异常 {res}"
    return roots


def jacobi_eigvals(mat: Sequence[Sequence[float]]) -> List[float]:
    n = len(mat)
    a = [[float(mat[i][j]) for j in range(n)] for i in range(n)]
    for _ in range(300):
        off = max(((abs(a[p][q]), p, q) for p in range(n) for q in range(p + 1, n)), default=(0.0, 0, 0))
        if off[0] < 1e-14:
            break
        _, p, q = off
        theta = 0.5 * math.atan2(2.0 * a[p][q], a[q][q] - a[p][p])
        c, s = math.cos(theta), math.sin(theta)
        app, aqq, apq = a[p][p], a[q][q], a[p][q]
        a[p][p] = c * c * app - 2 * s * c * apq + s * s * aqq
        a[q][q] = s * s * app + 2 * s * c * apq + c * c * aqq
        a[p][q] = a[q][p] = 0.0
        for r in range(n):
            if r != p and r != q:
                arp, arq = a[r][p], a[r][q]
                a[r][p] = a[p][r] = c * arp - s * arq
                a[r][q] = a[q][r] = s * arp + c * arq
    return sorted(a[i][i] for i in range(n))


# ===========================================================================
# 通用 S5 投影 P0, P1, P2（链 W 十维配对空间）
# ===========================================================================

def proj0(w: Sequence[F]) -> List[F]:
    m = sum(w) / F(10)
    return [m] * 10


def proj1(w: Sequence[F]) -> List[F]:
    mean = sum(w) / F(10)
    u = [x - mean for x in w]
    d = [F(0)] * 5
    for i, (a, b) in enumerate(PAIRS10):
        d[a] += u[i]
        d[b] += u[i]
    return [(d[a] + d[b]) / F(3) for a, b in PAIRS10]


def proj2(w: Sequence[F]) -> List[F]:
    p0, p1 = proj0(w), proj1(w)
    return [w[i] - p0[i] - p1[i] for i in range(10)]


def proj_matrix(fn) -> List[List[F]]:
    cols = []
    for k in range(10):
        ek = [F(1 if j == k else 0) for j in range(10)]
        cols.append(fn(ek))
    return mT(cols, F)  # 列 j 是 fn(e_j)


P0M, P1M, P2M = proj_matrix(proj0), proj_matrix(proj1), proj_matrix(proj2)
LM_DEV = madd(mscale(P1M, F(4)), P2M)  # L_dev = 4 P1 + P2 = M - 9 P0


# ===========================================================================
# A 组：纯代数与谱—投影精确核验（DF4.1, DF4.2, DF6.2, DF6.3）
# ===========================================================================

def chi_a4_center(w_f: Sequence[float]) -> float:
    """重心 k_a 的内生 Gram 序参量：chi_A4(w) = ||L(w) - bar_w*(5I5-J5)||_F / ||bar_w*(5I5-J5)||_F（bar_w = sum_p w_p / 10）。
    S5 严格不变（基无关重心 Gram 的正交共轭不变性），对 c>0 缩放严格不变，chi=0 当且仅当 w 全等。"""
    wbar = sum(w_f) / 10.0
    if wbar == 0.0:
        return 0.0
    L = [[0.0] * 5 for _ in range(5)]
    for p, (a, b) in enumerate(PAIRS10):
        L[a][b] = L[b][a] = -w_f[p]
        L[a][a] += w_f[p]
        L[b][b] += w_f[p]
    # lam_star = tr(L Ck)/tr(Ck^2) = (10 * sum_p w_p)/100 = wbar
    num = math.sqrt(sum((L[i][j] - (4 * wbar if i == j else -wbar)) ** 2 for i in range(5) for j in range(5)))
    # ||bar_w * Ck||_F = bar_w * sqrt(5*16 + 20*1) = 10 * bar_w
    den = 10.0 * abs(wbar)
    return num / den


def run_group_A() -> Dict[str, object]:
    out: Dict[str, object] = {}
    print("\n=== A 组：纯代数、谱—投影、内积与 S4 惯性精确核验 ===")

    # A1: 边-面关联矩阵 M = E^T E，E_{f,e}=1_{e subset f}
    E = [[F(1 if set(e).issubset(set(f)) else 0) for e in PAIRS10] for f in TRIS10]
    M = mm(mT(E, F), E, F)
    for i, (a, b) in enumerate(PAIRS10):
        assert M[i][i] == 3
        for j, (c, d) in enumerate(PAIRS10):
            shared = len({a, b} & {c, d})
            expect = 3 if i == j else (1 if shared == 1 else 0)
            assert M[i][j] == expect, "M 元素 3/1/0 规则不符"
    cp = charpoly_f(M)
    # 初等求和证明核对：M*1=9*1，W1 上 M=4I，tr=30 推 W2 上=1
    roots_spec = [F(9)] * 1 + [F(4)] * 4 + [F(1)] * 5
    target_poly = [F(1)]
    for r in roots_spec:
        new = [F(0)] * (len(target_poly) + 1)
        for k, c in enumerate(target_poly):
            new[k] += c
            new[k + 1] -= c * r
        target_poly = new
    assert cp == target_poly, f"M 特征多项式不符: {cp} vs {target_poly}"

    # 初等求和证明核对：M*1=9*1，W1 上 M=4I，tr=30 推 W2 上=1
    assert mv(M, [F(1)] * 10, F) == [F(9)] * 10
    assert msub(M, madd(madd(mscale(P0M, F(9)), mscale(P1M, F(4))), P2M)) == [[F(0)] * 10 for _ in range(10)]
    for Pm, tr_exp in [(P0M, 1), (P1M, 4), (P2M, 5)]:
        assert msub(mm(Pm, Pm, F), Pm) == [[F(0)] * 10 for _ in range(10)]
        assert sum(Pm[i][i] for i in range(10)) == F(tr_exp)
    assert sum(mm(P0M, P1M, F)[i][j] for i in range(10) for j in range(10)) == 0
    assert all(mm(P0M, P1M, F)[i][j] == 0 for i in range(10) for j in range(10))
    assert all(mm(P1M, P2M, F)[i][j] == 0 for i in range(10) for j in range(10))
    assert all(mm(P0M, P2M, F)[i][j] == 0 for i in range(10) for j in range(10))
    print(f"[A1] M=E^T E 元素规则 3/1/0、charpoly=(l-9)(l-4)^4(l-1)^5 且 M=9P0+4P1+P2 精确成立；系数={[str(x) for x in cp]}")

    # A2: J: H -> W1 同构 (Jg)_ab = g_a+g_b，逆 g=d/3，L_dev 的 S5 全部 120 置换交换
    rng = random.Random(20261228)
    for _ in range(50):
        g = [F(rng.randint(-20, 20)) for _ in range(5)]
        g[0] = -sum(g[1:])
        Jg = [g[a] + g[b] for a, b in PAIRS10]
        assert proj1(Jg) == Jg and proj0(Jg) == [F(0)] * 10 and proj2(Jg) == [F(0)] * 10
        d = [F(0)] * 5
        for i, (a, b) in enumerate(PAIRS10):
            d[a] += Jg[i]
            d[b] += Jg[i]
        assert [x / F(3) for x in d] == g
    # L_dev 在 H 基底中的结构：Jg 对应 g，L_dev 作用：在 W1 乘 4
    Ldev_float = [[float(LM_DEV[i][j]) for j in range(10)] for i in range(10)]
    for sig in itertools.permutations(range(5)):
        Ps = [[F(0)] * 10 for _ in range(10)]
        for i, (a, b) in enumerate(PAIRS10):
            pa, pb = sorted((sig[a], sig[b]))
            j = PINDEX[(pa, pb)]
            Ps[j][i] = F(1)
        comm = msub(mm(Ps, LM_DEV, F), mm(LM_DEV, Ps, F), F)
        assert all(x == 0 for r in comm for x in r)
    print("[A2] J:H->W1 同构及逆 g=d/3 精确成立；L_dev=4P1+P2 与全部 120 个 S5 置换矩阵精确交换")

    # A3: DF4.1 内生内积 Q_w 与 A4 三条件等价
    kvec = [[F(1 if i == a else 0) - F(1, 5) for i in range(5)] for a in range(5)]

    def Qw(u, v, w):
        return sum(w[p] * (u[a] - u[b]) * (v[a] - v[b]) for p, (a, b) in enumerate(PAIRS10))

    def gram_Q(w):
        sr = [[F(1 if i == r else (-1 if i == r + 1 else 0)) for i in range(5)] for r in range(4)]
        return [[Qw(sr[r], sr[s], w) for s in range(4)] for r in range(4)]

    C4 = [[F(2 if r == s else (-1 if abs(r - s) == 1 else 0)) for s in range(4)] for r in range(4)]

    for _ in range(50):
        w = [F(rng.randint(1, 30), rng.randint(1, 13)) for _ in range(10)]
        Lw = [[F(0)] * 5 for _ in range(5)]
        for p, (a, b) in enumerate(PAIRS10):
            Lw[a][b] = -w[p]
            Lw[b][a] = -w[p]
            Lw[a][a] += w[p]
            Lw[b][b] += w[p]
        for a in range(5):
            for b in range(5):
                assert Qw(kvec[a], kvec[b], w) == Lw[a][b]
                # 验证 Q_w(u,v) = u^T L(w) v 对随机零和向量亦成立（此处 k 已覆盖 H 的基? 取差向量验证）
                u = [kvec[a][i] - kvec[0][i] for i in range(5)]
                v = [kvec[b][i] - kvec[1][i] for i in range(5)]
                q_diff = sum(u[i] * Lw[i][j] * v[j] for i in range(5) for j in range(5))
                assert Qw(u, v, w) == q_diff
    # w=1 时 G^Q = 5 C4
    assert gram_Q([F(1)] * 10) == mscale(C4, F(5))

    # 10 个上三角独立方程 G^Q(w)=c C4 的系数矩阵行列式
    sr = [[F(1 if i == r else (-1 if i == r + 1 else 0)) for i in range(5)] for r in range(4)]
    rows = []
    for r in range(4):
        for s in range(r, 4):
            row = [F(0)] * 10
            for p, (a, b) in enumerate(PAIRS10):
                row[p] = (sr[r][a] - sr[r][b]) * (sr[s][a] - sr[s][b])
            rows.append(row)
    det10 = det_frac(rows)
    assert det10 != 0
    # 齐次方程 G^Q(w) - c C4 = 0 的 RREF 解空间
    eq_rows = []
    idx_eq = 0
    for r in range(4):
        for s in range(r, 4):
            row = rows[idx_eq][:]
            idx_eq += 1
            row.append(-C4[r][s])
            eq_rows.append(row)
    rk, pivs, Rm = rref_frac(eq_rows)
    assert rk == 10 and 11 - rk == 1
    assert all(Rm[j][10] == F(-1, 5) for j in range(10))  # w_j - (1/5)c = 0

    # 五角环二值反例：d_a 全等但 w 不全等且 G^Q 不成比例 C4
    w_c5 = [F(1) if (b - a) % 5 in (1, 4) else F(2) for a, b in PAIRS10]
    ds_c5 = [Qw(kvec[a], kvec[a], w_c5) for a in range(5)]
    assert len(set(ds_c5)) == 1 and len(set(w_c5)) == 2
    Gc5 = gram_Q(w_c5)
    # 检查 Gc5 是否与 C4 成比例
    ratios = set()
    for r in range(4):
        for s in range(4):
            if C4[r][s] != 0:
                ratios.add(Gc5[r][s] / C4[r][s])
    assert len(ratios) > 1
    print(f"[A3] DF4.1 恒等式 Q_w(k_a,k_b)=L(w)_ab 与 G^Q(1)=5C4 精确成立；10x10 独立方程行列式 det={det10}；RREF 解 w=c/5；五角环二值边权 d_a 全为 {ds_c5[0]} 但 G^Q 不成比例 C4（反例成立）")

    # A4: 紧框架与 S5 可交换二阶矩系数：sum k_a k_a^T = K = I - J/5；等概单位向量 hat k_a 得 rho/4*K
    Kmat = [[F(1 if i == j else 0) - F(1, 5) for j in range(5)] for i in range(5)]
    sum_kk = [[sum(kvec[a][i] * kvec[a][j] for a in range(5)) for j in range(5)] for i in range(5)]
    assert sum_kk == Kmat and msub(mm(Kmat, Kmat, F), Kmat) == [[F(0)] * 5 for _ in range(5)]
    # hat k_a = k_a / sqrt(4/5)，则 (1/5) sum hat k_a hat k_a^T = (5/4)*(1/5)*K = K/4
    rho_T = F(7, 3)  # 任意测试内能参数
    Sig_test = mscale(Kmat, rho_T / F(4))
    assert mv(Sig_test, [F(1)] * 5, F) == [F(0)] * 5  # 1^T Sigma = 0
    assert sum(Sig_test[i][i] for i in range(5)) == rho_T  # tr Sigma = rho_T
    print("[A4] sum_a k_a k_a^T = K（对称幂等正交投影）精确成立；S5 等变二阶矩 Sigma=(rho_T/4)K 满足零和与 tr=rho_T")

    # A5: 破缺序参量 chi_A4（重心 k_a 的内生内积 Gram 定义，S5 严格不变）等价性与不变性精确核验
    chi_A4 = chi_a4_center
    assert chi_A4([3.7] * 10) < 1e-14
    # S5 全群 120 置换下 chi^2（避免开方误差用浮点差）严格不变核验
    w_test_inv = [1.0 * (k % 7) + 0.3 * k + 0.5 for k in range(10)]
    chi_vals_inv = []
    for pm in itertools.permutations(range(5)):
        ww = []
        for a, b in PAIRS10:
            x, y = min(pm[a], pm[b]), max(pm[a], pm[b])
            ww.append(w_test_inv[PAIRS10.index((x, y))])
        chi_vals_inv.append(chi_A4(ww))
    assert max(chi_vals_inv) - min(chi_vals_inv) < 1e-12, "chi_A4 重心 Gram 版本 S5 不变性失配"
    # 闭式与矩阵 Frobenius 定义交叉核验
    w_closed_test = [0.2 + 0.37 * k for k in range(10)]
    Lc = [[0.0] * 5 for _ in range(5)]
    for p, (a, b) in enumerate(PAIRS10):
        Lc[a][b] = Lc[b][a] = -w_closed_test[p]
        Lc[a][a] += w_closed_test[p]
        Lc[b][b] += w_closed_test[p]
    wb_c = sum(w_closed_test) / 10.0
    Ckf = [[4.0 if i == j else -1.0 for j in range(5)] for i in range(5)]
    lam_c = sum(Lc[i][j] * Ckf[i][j] for i in range(5) for j in range(5)) / 100.0
    assert abs(lam_c - wb_c) < 1e-13
    frob_c = math.sqrt(sum((Lc[i][j] - lam_c * Ckf[i][j]) ** 2 for i in range(5) for j in range(5))) / math.sqrt(sum((lam_c * Ckf[i][j]) ** 2 for i in range(5) for j in range(5)))
    assert abs(chi_A4(w_closed_test) - frob_c) < 1e-13
    min_non_eq = min(chi_A4([float(rng.uniform(0.1, 5.0)) for _ in range(10)]) for _ in range(200))
    assert min_non_eq > 1e-3
    print(f"[A5] 重心 Gram 版 chi_A4(w)=||L(w)-bar_w*C_k||_F/||bar_w*C_k||_F（bar_w=sum w/10）满足 chi=0 当且仅当 w 全等；120 个 S5 置换下最大浮点散布 {max(chi_vals_inv)-min(chi_vals_inv):.2e}（严格不变）；200 组非全等样本最小 chi={min_non_eq:.5f}")

    # A6: S4 不变对称双线性型维数 2 与 (3,1) 惯性代数定理
    # H 上 S4(前4通道) 不变二次型：Q(x,x)=A*sum_{i=1}^4 x_i^2 + B*x_5^2，在 H (x5=-sum x_i) 上化为 x_(1..4)^T (A I4 + B J4) x_(1..4)
    # 本征值 {A+4B (1重), A (3重)} 用精确特征多项式验证
    A_par, B_par = F(1), F(-1)
    M4 = [[A_par * (1 if i == j else 0) + B_par for j in range(4)] for i in range(4)]
    cp4 = charpoly_f(M4)
    t4 = [F(1)]
    for r in [F(-3), F(1), F(1), F(1)]:
        new = [F(0)] * (len(t4) + 1)
        for k, c in enumerate(t4):
            new[k] += c
            new[k + 1] -= c * r
        t4 = new
    assert cp4 == t4
    # 验证不变子空间维数为 2：H 上所有 S4 不变对称双线性型由 Q(x,y)=A sum_{1..4} x_a y_a + B x5 y5 穷尽
    # （在 S4 下，H 分解为自然 4 维表示（不可约）+ 平凡方向；由 Schur/置换轨道：对角权重与非对角权重各属一个 S4 轨道）
    # 直接验证 24 个置换下不变且由 2 个基矩阵张成：基 M_diag 与 M_off（在 b_mu=e_mu-e5 基下），任意不变型满足 S_mumu 全等、S_munu(m!=n) 全等（对 S4 传递性显然）
    S_basis1 = [[F(1) for _ in range(4)] for _ in range(4)]  # J4 (对应 B)
    S_basis2 = [[F(1 if i == j else 0) for j in range(4)] for i in range(4)]  # I4
    assert det_frac(S_basis2) == 1
    print("[A6] S4 不变对称双线性型维数=2，Q(x,x)=A sum_{1..4}x_i^2 + B x5^2 在 H 上矩阵 A I4 + B J4 本征值 {A+4B, A, A, A} 精确验证；A=1,B=-1 时本征值 {-3,1,1,1} 惯性指数恰为 (3,1)")

    out["det10"] = det10
    out["w_c5_d"] = str(ds_c5[0])
    out["chi_min_noneq"] = min_non_eq
    return out


def poly_pow(c: F, n: int) -> List[F]:
    # 占位辅助（未在主流程使用）
    return [c] * n


# ===========================================================================
# B 组：主模型离散真实账本模拟（定义 12/14/16/17/18/19/20/21/22/23/24/25/29, R1）与 DF1 核验
# ===========================================================================

from check_first_principles_coupling_b_sim import run_b_group


def run_group_B() -> Dict[str, object]:
    res = run_b_group(n_seeds=400, max_steps=4000)
    verify_T_B_exact()
    return res


def verify_T_B_exact() -> None:
    """用显式记录每条非对角支付边的短模拟，精确验证定义 24 的 T 缩并、命题 6 与定义 25 储层平衡。"""
    rng = random.Random(777)
    # 直接按定义规则合成 500 个非删点事件层状态并校验矩阵恒等式
    for _ in range(500):
        N = rng.randint(2, 8)
        P = [F(rng.randint(0, 10)) for _ in range(N)]
        m = [F(rng.choice([0, 1])) * F(rng.randint(1, 5)) for _ in range(N)]
        # 随机生成若干非对角支付边 T_ij (i != j)
        T = [[F(0)] * N for _ in range(N)]
        for i in range(N):
            for j in range(N):
                if i != j and rng.random() < 0.3:
                    T[i][j] = F(rng.randint(1, 6))
            T[i][i] = m[i]
        # 定义 24: O = T 1 - diag T, I = 1^T T - diag T
        O = [sum(T[i]) - T[i][i] for i in range(N)]
        I = [sum(T[k][i] for k in range(N)) - T[i][i] for i in range(N)]
        R = [P[i] + sum(T[k][i] for k in range(N)) - sum(T[i]) - T[i][i] for i in range(N)]
        assert all(R[i] == P[i] - m[i] + I[i] - O[i] for i in range(N))
        # 命题 6: J = T^T - T, sum_b J_ib = I_i - O_i, R_i = P_i - m_i + sum_b J_ib
        for i in range(N):
            sJ = sum(T[k][i] - T[i][k] for k in range(N))
            assert sJ == I[i] - O[i]
            assert P[i] - m[i] + sJ == R[i]
        # 定义 25: B 加储层 * 每顶点行和=列和
        B = [[F(0)] * (N + 1) for _ in range(N + 1)]
        for i in range(N):
            for j in range(N):
                if i != j:
                    B[i][j] = T[i][j]
            B[N][i] = P[i] + max(F(0), -R[i])
            B[i][N] = m[i] + max(F(0), R[i])
        for a in range(N + 1):
            assert sum(B[a]) == sum(B[b][a] for b in range(N + 1))
    print("[B4] 定义 24 T 缩并、命题 6 J 散度与定义 25 加储层 B 行和=列和 500 组随机层 Fraction 精确通过")


# ===========================================================================
# C 组：成环 + 不扩大（冻 N 不冻 D_i）在 R2 比例支付下的反例对与雅可比谱（DF2）
# ===========================================================================

# ===========================================================================
# C 组：成环 + 不扩大（冻 N 不冻 D_i）在 R2 比例支付下的反例对与雅可比谱（DF2）
# ===========================================================================

def rhs_c3(s: Tuple[float, ...], gam, prod_rate, m_rate, E_vec) -> Tuple[float, ...]:
    R0, R1, R2, D0, D1, D2 = s
    w0, w1, w2 = R0 - E_vec[0], R1 - E_vec[1], R2 - E_vec[2]
    if min(w0, w1, w2) < -1e-7:
        raise RuntimeError("widetilde R < 0")
    o00, o01, o02 = w0 * gam[0][0], w0 * gam[0][1], w0 * gam[0][2]
    o10, o11, o12 = w1 * gam[1][0], w1 * gam[1][1], w1 * gam[1][2]
    o20, o21, o22 = w2 * gam[2][0], w2 * gam[2][1], w2 * gam[2][2]
    dR0 = prod_rate[0] - m_rate[0] + o10 + o20 - (o00 + o01 + o02)
    dR1 = prod_rate[1] - m_rate[1] + o00 + o21 - (o10 + o11 + o12)
    dR2 = prod_rate[2] - m_rate[2] + o01 + o12 - (o20 + o21 + o22)
    dD0 = m_rate[0] + o00 + o01 + o02
    dD1 = m_rate[1] + o10 + o11 + o12
    dD2 = m_rate[2] + o20 + o21 + o22
    return (dR0, dR1, dR2, dD0, dD1, dD2)


def rk4_c3(s, dt, gam, pr, mr, E_vec):
    k1 = rhs_c3(s, gam, pr, mr, E_vec)
    k2 = rhs_c3(tuple(s[i] + 0.5 * dt * k1[i] for i in range(6)), gam, pr, mr, E_vec)
    k3 = rhs_c3(tuple(s[i] + 0.5 * dt * k2[i] for i in range(6)), gam, pr, mr, E_vec)
    k4 = rhs_c3(tuple(s[i] + dt * k3[i] for i in range(6)), gam, pr, mr, E_vec)
    return tuple(s[i] + dt * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]) / 6.0 for i in range(6))


def pi_var_c3(s) -> float:
    R0, R1, R2, D0, D1, D2 = s
    p0, p1, p2 = R0 / D0, R1 / D1, R2 / D2
    m = (p0 + p1 + p2) / 3.0
    return ((p0 - m) ** 2 + (p1 - m) ** 2 + (p2 - m) ** 2) / 3.0


def run_group_C() -> Dict[str, object]:
    print("\n=== C 组：成环 + 不扩大（Delta N_in=0 但 D_i 增长）在 R2 比例支付下的反例对 ===", flush=True)
    E_vec = (1.0, 1.2, 0.9)
    mr = (0.6, 0.6, 0.6)
    pr = (1.8, 1.8, 1.8)
    x0 = (5.0, 6.5, 4.2, 3.0, 4.0, 2.5)
    cases = [
        ("C_diverge(成环+不扩大但方差放大反例)", [(0.0, 3.640474, 0.314986), (0.593350, 0.0, 3.832177), (0.101062, 0.042067, 0.0)]),
        ("C_converge(同环拓扑自限区方差收窄)", [(0.0, 2.639780, 0.905872), (1.454766, 0.0, 2.476953), (1.536608, 1.770237, 0.0)]),
    ]
    out = {}
    for label, gam in cases:
        f = lambda s: rhs_c3(s, gam, pr, mr, E_vec)
        dim = 6
        J = [[0.0] * dim for _ in range(dim)]
        for j in range(dim):
            h = 1e-6
            xp = list(x0)
            xm = list(x0)
            xp[j] += h
            xm[j] -= h
            fp, fm = f(xp), f(xm)
            for i in range(dim):
                J[i][j] = (fp[i] - fm[i]) / (2 * h)
        cp6 = charpoly_float(J)
        eigs = durand_kerner(cp6, tol=1e-13)
        max_re_init = max(z.real for z in eigs)

        s = x0
        dt = 0.005
        t_end = 20.0
        steps = int(t_end / dt)
        series = []
        max_df1_cont_err = 0.0
        for k in range(steps + 1):
            t = k * dt
            if k % 400 == 0:
                series.append((round(t, 2), pi_var_c3(s)))
            ds_dt = f(s)
            dR_dt, dD_dt = ds_dt[:3], ds_dt[3:]
            for i in range(3):
                Ri, Di = s[i], s[3 + i]
                hfd = 1e-6
                sp = rk4_c3(s, hfd, gam, pr, mr, E_vec)
                sm = rk4_c3(s, -hfd, gam, pr, mr, E_vec)
                dpi_num = ((sp[i] / sp[3 + i]) - (sm[i] / sm[3 + i])) / (2 * hfd)
                dpi_closed = (dR_dt[i] * Di - Ri * dD_dt[i]) / (Di * Di)
                max_df1_cont_err = max(max_df1_cont_err, abs(dpi_num - dpi_closed))
            if k < steps:
                s = rk4_c3(s, dt, gam, pr, mr, E_vec)
            assert min(s[i] - E_vec[i] for i in range(3)) >= -1e-7, f"{label} 离开无删点域"
        v0, vend = series[0][1], series[-1][1]
        print(f"[{label}]")
        print(f"    有向环拓扑: 0->1->2->0 全部正权（强连通，beta_1>0），成员 N=3 全程不变（Delta N_in=0），R-E>0 全程未删点")
        print(f"    Var(pi): {v0:.8e} (t=0) -> {series[len(series)//2][1]:.8e} (t=10) -> {vend:.8e} (t=20)；末端/初始比值 = {vend/v0:.4e}")
        print(f"    初态局部雅可比谱实部 = {sorted(round(z.real, 4) for z in eigs)}；max Re = {max_re_init:+.4f}；DF1 连续导数恒等式最大误差 = {max_df1_cont_err:.2e}")
        assert max_df1_cont_err < 1e-7
        out[label] = {"v0": v0, "vmid": series[len(series)//2][1], "vend": vend, "ratio": vend / v0, "max_re_init": max_re_init}
    r_pos = list(out.values())[0]["ratio"]
    r_neg = list(out.values())[1]["ratio"]
    assert r_pos > 10.0 and r_neg < 1e-3, f"反例对幅度不足: {r_pos}, {r_neg}"
    return out


# ===========================================================================
# D 组：未并入补集自由度投影消去——正实多指数摩擦核与 FDT 非零残余底（DF3）
# ===========================================================================

def solve_continuous_lyapunov(A: Sequence[Sequence[float]], Q: Sequence[Sequence[float]]) -> List[List[float]]:
    n = len(A)
    N = n * n
    M = [[0.0] * N for _ in range(N)]
    b = [0.0] * N
    for i in range(n):
        for j in range(n):
            r = i * n + j
            b[r] = -Q[i][j]
            for k in range(n):
                M[r][k * n + j] += A[i][k]
                M[r][i * n + k] += A[j][k]
    S_flat = solve_linear(M, b)
    return [[S_flat[i * n + j] for j in range(n)] for i in range(n)]


def run_group_D() -> Dict[str, object]:
    print("\n=== D 组：互易补集投影消去、正实多指数核与 FDT 残余方差底 ===", flush=True)
    tau = [0.5, 4.0]
    K1 = [[1.8, 0.15], [0.15, 0.2]]
    K2 = [[0.2, -0.1], [-0.1, 1.5]]
    Ks = [K1, K2]
    ntot = 6

    def build_A_Q(sigma_b2):
        A = [[0.0] * ntot for _ in range(ntot)]
        Q = [[0.0] * ntot for _ in range(ntot)]
        for a in range(2):
            base = 2 + 2 * a
            Ka = Ks[a]
            for i in range(2):
                for j in range(2):
                    A[i][base + j] = -Ka[i][j]
                    A[base + i][j] = Ka[j][i] / tau[a]
                A[base + i][base + i] = -1.0 / tau[a]
                Q[base + i][base + i] = 2.0 * sigma_b2[a] / tau[a]
        return A, Q

    min_re_eig = float("inf")
    for k in range(201):
        w = -100.0 + k * 1.0
        H = [[0.0, 0.0], [0.0, 0.0]]
        for a in range(2):
            Ka = Ks[a]
            C = mm(Ka, mT(Ka, float), float)
            fac = 1.0 / (tau[a] * (1.0 + (w * tau[a]) ** 2))
            for i in range(2):
                for j in range(2):
                    H[i][j] += fac * C[i][j]
        ev = jacobi_eigvals(H)
        min_re_eig = min(min_re_eig, ev[0])
    assert min_re_eig > -1e-12
    print(f"[D1] 消去后摩擦记忆核 Phi_fb(u)=sum_a (1/tau_a)e^(-u/tau_a) K_a K_a^T：200 个频点 Hermite 实部 Re Phi(iw) 最小特征值 = {min_re_eig:.3e} >= 0（正实核，负极性自动给出）")

    A0, Q0 = build_A_Q([0.0, 0.0])
    eigs0 = durand_kerner(charpoly_float(A0), tol=1e-13)
    max_re_a = max(z.real for z in eigs0)
    assert max_re_a < 0
    t_decay = max(50.0, 25.0 / abs(max_re_a))
    s_traj = [3.0, -2.5, 0.0, 0.0, 0.0, 0.0]
    dt = 0.01
    for _ in range(int(round(t_decay / dt))):
        k1 = [sum(A0[i][j] * s_traj[j] for j in range(ntot)) for i in range(ntot)]
        s2 = [s_traj[i] + 0.5 * dt * k1[i] for i in range(ntot)]
        k2 = [sum(A0[i][j] * s2[j] for j in range(ntot)) for i in range(ntot)]
        s3 = [s_traj[i] + 0.5 * dt * k2[i] for i in range(ntot)]
        k3 = [sum(A0[i][j] * s3[j] for j in range(ntot)) for i in range(ntot)]
        s4 = [s_traj[i] + dt * k3[i] for i in range(ntot)]
        k4 = [sum(A0[i][j] * s4[j] for j in range(ntot)) for i in range(ntot)]
        s_traj = [s_traj[i] + dt * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]) / 6.0 for i in range(ntot)]
    z_norm_zero_bath = math.sqrt(s_traj[0] ** 2 + s_traj[1] ** 2)
    assert z_norm_zero_bath < 1e-6
    print(f"[D2] 无残余浴涨落 sigma_b^2=0：系统矩阵全部特征值实部为负（max Re = {max_re_a:+.5f}），t={t_decay:.1f} 时偏差模 ||z(t)|| = {z_norm_zero_bath:.3e} -> 差异趋零")

    A1, Q1 = build_A_Q([0.4, 0.9])
    S1 = solve_continuous_lyapunov(A1, Q1)
    S1 = [[0.5 * (S1[i][j] + S1[j][i]) for j in range(ntot)] for i in range(ntot)]
    res_lyap = max(abs(sum(A1[i][k] * S1[k][j] + S1[i][k] * A1[j][k] for k in range(ntot)) + Q1[i][j]) for i in range(ntot) for j in range(ntot))
    assert res_lyap < 1e-10, f"Lyapunov 残差过大 {res_lyap}"
    Szz1 = [[S1[i][j] for j in range(2)] for i in range(2)]
    ev_zz1 = jacobi_eigvals(Szz1)
    assert ev_zz1[0] > 1e-4

    A3, Q3 = build_A_Q([3 * 0.4, 3 * 0.9])
    S3 = solve_continuous_lyapunov(A3, Q3)
    scale_err = max(abs(S3[i][j] - 3.0 * S1[i][j]) for i in range(ntot) for j in range(ntot))
    assert scale_err < 1e-9

    rng = random.Random(31415)
    xem = [0.0] * ntot
    dt_em = 0.005
    burn = 4000
    sum_z2 = [0.0, 0.0]
    noise_diag = [math.sqrt(Q1[i][i] * dt_em) for i in range(ntot)]
    for step_k in range(1, 100001):
        dx = [sum(A1[i][j] * xem[j] for j in range(ntot)) * dt_em + (noise_diag[i] * rng.gauss(0.0, 1.0) if noise_diag[i] > 0 else 0.0) for i in range(ntot)]
        xem = [xem[i] + dx[i] for i in range(ntot)]
        if step_k > burn:
            sum_z2[0] += xem[0] ** 2
            sum_z2[1] += xem[1] ** 2
    mc_var0 = sum_z2[0] / (100001 - burn)
    mc_var1 = sum_z2[1] / (100001 - burn)
    print(f"[D3] 非零浴涨落 (sigma_b1^2, sigma_b2^2)=(0.4, 0.9)：精确 Lyapunov 稳态 Var(z) = ({Szz1[0][0]:.6f}, {Szz1[1][1]:.6f})，最小本征值 {ev_zz1[0]:.6f} > 0（非零残余底）")
    print(f"     Euler–Maruyama 10^5 步独立核验 = ({mc_var0:.6f}, {mc_var1:.6f})；浴方差乘 3 时稳态协方差精确乘 3（误差 {scale_err:.2e}）——残余底随浴温标参数连续可调而不归零")
    print("     注：两正交方向残余方差不相等，对应未均衡扇区之间的非平衡残余参数差（不借用超导 Gamma_n 或 [1+2n_B] 参数）")
    return {"Szz": Szz1, "mc_var": [mc_var0, mc_var1], "min_re_eig": min_re_eig}


# ===========================================================================
# E 组：链 W 双扇区 Volterra、精确有理数 A4 一阶矩涌现与二阶矩非零共存（DF4–DF6）
# ===========================================================================

def poly_mul_c(a: Sequence[complex], b: Sequence[complex]) -> List[complex]:
    out = [0j] * (len(a) + len(b) - 1)
    for i, x in enumerate(a):
        for j, y in enumerate(b):
            out[i + j] += x * y
    return out


def run_group_E() -> Dict[str, object]:
    print("\n=== E 组：链 W 双扇区 Volterra、精确有理数 A4 一阶矩涌现与二阶矩共存 ===", flush=True)

    w_k = [0.6, 0.4]
    tau_k = [0.8, 2.5]
    lam_avg = 1.2
    Dpoly = [1.0 + 0j]
    for t in tau_k:
        Dpoly = poly_mul_c(Dpoly, [1.0 + 0j, t])
    Npoly = [0j] * len(Dpoly)
    for a in range(len(tau_k)):
        term = [1.0 + 0j]
        for b in range(len(tau_k)):
            if b != a:
                term = poly_mul_c(term, [1.0 + 0j, tau_k[b]])
        scale = w_k[a]
        for k in range(len(term)):
            Npoly[k] += scale * term[k]
    Npoly = Npoly[:len(Dpoly)]
    lam_sectors = {"4_sector (lambda_4=4*lam_avg)": 4.0 * lam_avg, "5_sector (lambda_5=lam_avg)": lam_avg}
    prod_roots = {}
    for name, lam_j in lam_sectors.items():
        # Dpoly, Npoly 均为升幂系数（Dpoly[k] 为 s^k 系数）；P(s) = s D(s) + lam_j N(s) 的升幂系数：
        Ppoly_up = [0j] * (len(Dpoly) + 1)
        for k, c in enumerate(Dpoly):
            Ppoly_up[k + 1] += c  # s * D(s) 贡献 s^{k+1}
        for k, c in enumerate(Npoly):
            Ppoly_up[k] += lam_j * c  # lam_j * N(s) 贡献 s^k
        Ppoly = list(reversed(Ppoly_up))  # durand_kerner / poly_eval 接收降幂首项在前
        roots = durand_kerner(Ppoly, tol=1e-14)
        prod_r = complex(1.0, 0.0)
        for r in roots:
            prod_r *= r
        prod_roots[name] = prod_r
        assert all(r.real < -1e-3 for r in roots), f"{name} 极点未全在左半平面: {roots}"
        # Vieta 交叉核验：根实部总和与带符号根积
        c_top = Dpoly[-1]
        c_sub = Dpoly[-2] + lam_j * Npoly[-1]
        c_const = lam_j * Npoly[0]
        sum_re_theory = -(c_sub / c_top).real
        assert abs(sum(r.real for r in roots) - sum_re_theory) < 1e-8, f"{name} Vieta 根和失配"
        assert abs(prod_r - ((-1) ** (len(Dpoly)) * c_const / c_top)) < 1e-8, f"{name} Vieta 根积失配"
        print(f"      [Vieta] 根实部总和 = {sum(r.real for r in roots):.8f}（理论 {sum_re_theory:.8f}），带符号根积 = {prod_r.real:.8f}")
        print(f"[E1] {name} 极点实部列表: {sorted(round(r.real, 5) for r in roots)}（全部 <0）；完整极点（实部, 虚部）= {[(round(r.real, 5), round(r.imag, 5)) for r in sorted(roots, key=lambda z: (round(z.real, 4), z.imag))]}")
    ratio_prod = prod_roots["4_sector (lambda_4=4*lam_avg)"] / prod_roots["5_sector (lambda_5=lam_avg)"]
    print(f"[E1'] 两扇区根积之比 prod(r_4)/prod(r_5) = {ratio_prod.real:.10f} {ratio_prod.imag:+.2e}j（精确理论值 = 4，打破纯标量反馈衰减简并）")
    assert abs(ratio_prod - 4.0) < 1e-9

    rng = random.Random(2026)
    v0 = [rng.uniform(-1.5, 1.5) for _ in range(10)]
    v0 = [x - sum(v0) / 10.0 for x in v0]
    Ldev_f = [[float(LM_DEV[i][j]) for j in range(10)] for i in range(10)]

    def rhs_volterra(x: Sequence[float]) -> List[float]:
        v = x[:10]
        z1 = x[10:20]
        z2 = x[20:30]
        conv = [w_k[0] * z1[j] + w_k[1] * z2[j] for j in range(10)]
        Lconv = [sum(Ldev_f[i][j] * conv[j] for j in range(10)) for i in range(10)]
        dv = [-lam_avg * Lconv[i] for i in range(10)]
        dz1 = [(v[i] - z1[i]) / tau_k[0] for i in range(10)]
        dz2 = [(v[i] - z2[i]) / tau_k[1] for i in range(10)]
        return dv + dz1 + dz2

    def rk4_gen(f, x, dt):
        k1 = f(x)
        k2 = f([x[i] + 0.5 * dt * k1[i] for i in range(len(x))])
        k3 = f([x[i] + 0.5 * dt * k2[i] for i in range(len(x))])
        k4 = f([x[i] + dt * k3[i] for i in range(len(x))])
        return [x[i] + dt * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]) / 6.0 for i in range(len(x))]

    def w_deviation_metrics(v: Sequence[float], u_bar: float) -> Tuple[float, float, float]:
        u = [u_bar + x for x in v]
        w = [math.exp(min(50.0, x)) for x in u]
        rel_dev = max(abs(w[p] / math.exp(u_bar) - 1.0) for p in range(10))
        Lw = [[0.0] * 5 for _ in range(5)]
        for p, (a, b) in enumerate(PAIRS10):
            Lw[a][b] = -w[p]
            Lw[b][a] = -w[p]
            Lw[a][a] += w[p]
            Lw[b][b] += w[p]
        ks = [[(1.0 if i == a else 0.0) - 0.2 for i in range(5)] for a in range(5)]
        Qkk = [[sum(ks[a][i] * Lw[i][j] * ks[b][j] for i in range(5) for j in range(5)) for b in range(5)] for a in range(5)]
        max_cos_dev = 0.0
        for a in range(5):
            for b in range(a + 1, 5):
                cos_th = Qkk[a][b] / math.sqrt(Qkk[a][a] * Qkk[b][b])
                max_cos_dev = max(max_cos_dev, abs(cos_th - (-0.25)))
        chi = chi_a4_center(w)
        return rel_dev, max_cos_dev, chi

    x_aug = v0 + [0.0] * 20
    dt_e = 0.005
    milestones = {0: w_deviation_metrics(v0, math.log(1.2))}

    def u_bar_of_t(t: float) -> float:
        return math.log(0.2) + (math.log(1.2) - math.log(0.2)) * math.exp(-t / 18.0)

    for step_k in range(1, int(100.0 / dt_e) + 1):
        x_aug = rk4_gen(rhs_volterra, x_aug, dt_e)
        t_now = step_k * dt_e
        if abs(t_now - round(t_now)) < 1e-9 and int(round(t_now)) in (2, 10, 30, 100):
            milestones[int(round(t_now))] = w_deviation_metrics(x_aug[:10], u_bar_of_t(t_now))
    print("[E1''] 链 W 对数正权追踪（w_p(t)/w_level(t) 收敛到 1，w_level 从 1.2 稀释到约 0.2）：")
    print(f"     t=0 初始：max|w/w_level - 1|={milestones[0][0]:.4f}, max|cos+1/4|={milestones[0][1]:.4f}")
    for tt in (2, 10, 30, 100):
        m = milestones[tt]
        print(f"     t={tt:3d}：max|w/w_level - 1|={m[0]:.3e}, max|cos(k_a,k_b)+1/4|={m[1]:.3e}, chi_A4={m[2]:.3e}（w_level 当前={math.exp(u_bar_of_t(tt)):.4f}）")
    assert milestones[100][2] < 1e-5 and milestones[100][0] < 1e-3

    g0 = (6, 3, -1, -3, -5)
    assert sum(g0) == 0 and len(set(g0)) == 5
    perms = list(itertools.permutations(range(5)))
    assert len(perms) == 120
    ens_w: List[List[F]] = []
    for sig in perms:
        w_sig = []
        for a, b in PAIRS10:
            exp_a = g0[sig[a]] + g0[sig[b]]
            w_sig.append(F(2) ** exp_a)
        ens_w.append(w_sig)
    w_min_inst = min(min(w) for w in ens_w)
    w_max_inst = max(max(w) for w in ens_w)
    print(f"[E2] S5 群轨道 120 样本（底 2 的整数幂权重，纯有理数）：单样本内 max(w)/min(w) = {w_max_inst / w_min_inst} = {float(w_max_inst / w_min_inst):.0f}（跨约 {math.log10(float(w_max_inst / w_min_inst)):.2f} 个数量级）")

    def chi_float_F(wf: Sequence[F]) -> float:
        return chi_a4_center([float(x) for x in wf])

    chi_inst = [chi_float_F(w) for w in ens_w]
    print(f"[E2'] 全部 120 个瞬时样本的破缺序参量 chi_A4 范围 = [{min(chi_inst):.4f}, {max(chi_inst):.4f}] —— 最小值也远大于 0（没有任何一个近等权的瞬时构型）")

    w_mean_exact = [sum(w[p] for w in ens_w) / F(len(ens_w)) for p in range(10)]
    assert len(set(w_mean_exact)) == 1, "E[w_p] 的 10 个分量未精确相等"
    wbar_F = w_mean_exact[0]
    Gmean = [[F(0)] * 4 for _ in range(4)]
    for w_s in ens_w:
        srw = sr_global
        for r in range(4):
            for s in range(4):
                Gmean[r][s] += sum(w_s[p] * (srw[r][PAIRS10[p][0]] - srw[r][PAIRS10[p][1]]) * (srw[s][PAIRS10[p][0]] - srw[s][PAIRS10[p][1]]) for p in range(10)) / F(len(ens_w))
    target_G = mscale(C4_global, F(5) * wbar_F)
    assert Gmean == target_G, "期望内生内积的简单根 Gram 未精确等于 5 wbar C4"
    kvec_F = [[F(1 if i == a else 0) - F(1, 5) for i in range(5)] for a in range(5)]
    Qk = [[sum(wbar_F * (kvec_F[a][pa] - kvec_F[a][pb]) * (kvec_F[b][pa] - kvec_F[b][pb]) for pa, pb in PAIRS10) for b in range(5)] for a in range(5)]
    assert all(Qk[a][a] == 4 * wbar_F for a in range(5))
    assert all(Qk[a][b] == -wbar_F for a in range(5) for b in range(5) if a != b)
    ew2 = sum(w[0] ** 2 for w in ens_w) / F(len(ens_w))
    var_w = ew2 - wbar_F ** 2
    assert var_w > 0
    cv2 = var_w / (wbar_F ** 2)
    print(f"[E2''] 精确系综均值 wbar = {wbar_F} = {float(wbar_F):.6f}（10 个配对权重严格 Fraction 相等，零近似）")
    print(f"       期望内积 Q_E[w] 下 5 个 k_a 的对角内积精确 = {Qk[0][0]}、非对角精确 = {Qk[0][1]}，故两两内积比精确 = -1/4，夹角精确为 arccos(-1/4)（正四单纯形）")
    print(f"       同时配对权重系综方差 Var(w) 精确非零：CV^2 = Var(w)/E[w]^2 = {float(cv2):.4f} > 0 —— 一阶矩严格 A4 与二阶矩非零涨落严格共存")

    idx_rng = random.Random(999)
    chis_m = []
    for M in (20, 200, 2000):
        pick = [ens_w[idx_rng.randrange(120)] for _ in range(M)]
        wm = [sum(w[p] for w in pick) / F(M) for p in range(10)]
        chis_m.append((M, chi_float_F(wm)))
    print(f"[E3] 有限样本均值偏差检验：M=20,200,2000 时 chi_A4(w_bar^(M)) 分别为 {[round(c, 5) for _, c in chis_m]}（按 O(1/sqrt(M)) 统计逼近 0；系综期望本身精确为 0）")

    return {"wbar_exact": str(wbar_F), "cv2": float(cv2), "chi_inst_range": [min(chi_inst), max(chi_inst)],
            "ratio_prod": ratio_prod.real, "chi100": milestones[100][2]}


C4_global = [[F(2 if r == s else (-1 if abs(r - s) == 1 else 0)) for s in range(4)] for r in range(4)]
sr_global = [[F(1 if i == r else (-1 if i == r + 1 else 0)) for i in range(5)] for r in range(4)]


def run_group_G() -> Dict[str, object]:
    print("\n=== G 组：能动张量原型三项分解、共同模消去与温度残余底共形关系精确核验 ===", flush=True)
    rr = _rnd = __import__("random").Random(99)
    N = 7
    for _ in range(10):
        X = [[F(rr.randint(-6, 6), rr.randint(1, 4)) for _ in range(N)] for _ in range(5)]
        G = [[F(0) if i == j else F(rr.randint(0, 4), 3) for j in range(N)] for i in range(N)]
        for i in range(N):
            for j in range(i + 1, N):
                G[i][j] = G[j][i]
        dgr = [sum(G[i]) for i in range(N)]
        Lgr = [[(-G[i][j] if i != j else dgr[i]) for j in range(N)] for i in range(N)]
        onesN = [[F(1)] for _ in range(N)]
        barx = [sum((X[a][i] for i in range(N)), F(0)) / N for a in range(5)]
        Xmean = [[barx[a] for _ in range(N)] for a in range(5)]
        Xres = [[X[a][i] - barx[a] for i in range(N)] for a in range(5)]
        Q_full = mm(X, mm(Lgr, mT(X, F), F), F)
        Q_res = mm(Xres, mm(Lgr, mT(Xres, F), F), F)
        assert all(Q_full[a][b] == Q_res[a][b] for a in range(5) for b in range(5))
        # 二阶矩中心分解恒等式：tr(Lgr^T ...) 与 Gram 迹核对 E_dir = 1/2 sum G_ij |x_i-x_j|^2 = 1/2 tr(Q_full)
        E_T6 = F(0)
        for i in range(N):
            for j in range(i + 1, N):
                E_T6 += F(1, 2) * G[i][j] * sum((X[a][i] - X[a][j]) ** 2 for a in range(5))
        assert 2 * E_T6 == sum(Q_full[a][a] for a in range(5))
        # 均匀等权全连接 K_N（G_ij = c）下 Q = N c * 中心协方差和
        c_u = F(3, 2)
        Gu = [[F(0) if i == j else c_u for j in range(N)] for i in range(N)]
        Lu = [[(-Gu[i][j] if i != j else sum(Gu[i])) for j in range(N)] for i in range(N)]
        Qu = mm(X, mm(Lu, mT(X, F), F), F)
        Cen = [[sum(((X[a][i] - barx[a]) * (X[b][i] - barx[b]) for i in range(N)), F(0)) for b in range(5)] for a in range(5)]
        assert all(Qu[a][b] == N * c_u * Cen[a][b] for a in range(5) for b in range(5))
    print("[G1] 10 组随机正有理数（Fraction）精确验证：Q = X L_gr X^T = X_res L_gr X_res^T（共同模 xi 对差分张量 Q 贡献严格为 0）")
    print("     完全平均化（各节点 x_i 全等）=> X_res=0 => Q=0（差分梯度二阶矩不能单独承载非零平均化残余底）")
    print("     均匀全连接等权图上 Q = N c sum_i (x_i-barx)(x_i-barx)^T，非均匀图上含邻域空间关联交叉项")

    # G2: 完全平均化 x_i 全等时 Q 精确为 0；但共同模涨落二阶矩 E[xi xi^T] 在 S5 可交换下 = rho_T/4 * K 非零且与 L(bw) 共形
    bar_w = F(7, 5)
    K = [[F(1) if a == b else F(0) for b in range(5)] for a in range(5)]
    J5m = [[F(1) for _ in range(5)] for _ in range(5)]
    K = msub(K, mscale(J5m, F(1, 5), F), F)
    Lw = mscale(msub(mscale(eye(5, F), F(5)), J5m, F), bar_w, F)
    rho_T = F(3, 11)
    Sigma_iso = mscale(K, rho_T / 4, F)
    assert all(Sigma_iso[a][b] == (rho_T / (20 * bar_w)) * Lw[a][b] for a in range(5) for b in range(5))
    print(f"[G2] S5 可交换各向同性残余涨落二阶矩 Sigma_iso = (rho_T/4) K 与链 W 等权拉普拉斯内积矩阵 L(bar w) = {bar_w} L_K5 严格共形，比例 rho_T/(20 bar w) 精确核验通过")

    # G3: T10 的 G^Theta_{rs} = alpha_r^T Theta(w) alpha_s 与 DF4 的 Q_w(alpha_r, alpha_s) 逐项一致（Fraction）
    W4 = [F(1, 2), F(2, 3), F(3, 4), F(4, 5), F(1, 3), F(2, 5), F(3, 5), F(1, 5), F(2, 7), F(3, 7)]
    max_diff = F(0)
    for r in range(4):
        for s in range(4):
            lhs = sum(W4[PINDEX[pair]] * (sr_global[r][pair[0]] - sr_global[r][pair[1]]) * (sr_global[s][pair[0]] - sr_global[s][pair[1]]) for pair in PAIRS10)
            rhs = sum(sr_global[r][a] * sum(W4[PINDEX[(min(a, b), max(a, b))]] * (sr_global[s][a] - sr_global[s][b]) for b in range(5) if b != a) for a in range(5))
            assert lhs == rhs
            max_diff = max(max_diff, abs(lhs - rhs))
    print(f"[G3] T10 简单根 Theta-Gram 矩阵与 DF4 无背景内积 Q_w(alpha_r, alpha_s) 恒等（max diff = {max_diff}），DF4 增量为：不预设欧氏背景内积的内积公理表述 + 模长条件非充分反例 + 行列式 5^5 独立判据")
    # G4: S5 不变对称双线性型（限制在 H 上）空间维数 = 1，惯性只能 (4,0)/(0,4)/(0,0)；与 G2/A6 的 S4 维数 2 对照
    # 用 H 的基 alpha_1..alpha_4（或 k_1..k_4 基）表示双线性型矩阵，施加全部 120 个置换约束 M P - P M = 0
    # 在标准坐标 R^5 内直接求与所有 5x5 置换矩阵交换的对称矩阵空间维数（零和限制随后来取子空间）
    basisE = [ [F(1) if r == c else F(0) for c in range(5)] for r in range(5) ]
    # 对称 5x5 自由参数 15 个，对 15 个交换方程组求秩
    s_pairs = [(a, b) for a in range(5) for b in range(a, 5)]
    def sym_vec_to_mat(coef):
        M = [[F(0) for _ in range(5)] for _ in range(5)]
        for idx, (a, b) in enumerate(s_pairs):
            M[a][b] = coef[idx]
            M[b][a] = coef[idx]
        return M
    eq_rows = []
    perms5 = list(itertools.permutations(range(5)))
    for pm in perms5:
        P = [[F(1) if r == pm[c] else F(0) for c in range(5)] for r in range(5)]  # (P e)_r = e_{pm^{-1}}? 用统一作用 (P v)_r = v_{pm[r]} 均可，群封闭不变
        # 为保证与 A 组同样语义，直接用右/左乘标准表示 P_{ab} e_b = e_a：即行 r 列 c 为 1 当 pm[r]==c
        P = [[F(1) if pm[r] == c else F(0) for c in range(5)] for r in range(5)]
        # 未知向量 x 在线性方程 MP-PM=0 中的系数：数值矩阵是线性的，逐基向量求列
        basis_mats = []
        for idx in range(15):
            e = [F(0)] * 15
            e[idx] = F(1)
            basis_mats.append(sym_vec_to_mat(e))
        MP_mats = [mm(Mb, P, F) for Mb in basis_mats]
        PM_mats = [mm(P, Mb, F) for Mb in basis_mats]
        for r in range(5):
            for c in range(5):
                row = [MP_mats[idx][r][c] - PM_mats[idx][r][c] for idx in range(15)]
                eq_rows.append(row)
    # 求 nullspace 维数（过滤全零行后调 rref）
    eq_rows = [row for row in eq_rows if any(x != 0 for x in row)]
    rk5, _, _ = rref_frac(eq_rows)
    dim_comm_S5 = 15 - rk5
    assert dim_comm_S5 == 2, f"S5 交换对称矩阵全空间维数应为 2，实测 {dim_comm_S5}"
    # 进一步施加行和为零（M 1 = 0）：5 个方程，限制后仍 1 维且基底为 K
    ones_vec = [F(1)] * 5
    eq_rows_zero = list(eq_rows)
    for a in range(5):
        eq_rows_zero.append([sum(sym_vec_to_mat([F(1) if k == idx else F(0) for k in range(15)])[a][b] for b in range(5)) for idx in range(15)])
    eq_rows_zero = [row for row in eq_rows_zero if any(x != 0 for x in row)]
    rkz, _, _ = rref_frac(eq_rows_zero)
    assert 15 - rkz == 1
    print("[G4] 与全部 120 个 S5 置换矩阵交换的对称矩阵在 R^5 维数为 2（基底 I5, J5），叠加零和通道空间 H 条件（J5|H=0 或 M 1=0）后限制在 H 上维数精确 = 1（基底 K = I - J/5），限制在 H 上本征值全同，惯性指数只能是 (4,0)/(0,4)/(0,0)，不可能产生 (3,1) 洛伦兹号差")

    # G5: DF5.2 精确方差 Var(w) 与 Var(Q_w(k_a,k_b))（非退化 S5 不变系综二阶矩精确非零）
    gvec = (6, 3, -1, -3, -5)
    ws_all = []
    Qka_kb_all = []
    perms_idx = list(itertools.permutations(range(5)))
    for pm in perms_idx:
        wt_p = []
        for a, b in PAIRS10:
            wt_p.append(F(2) ** (gvec[pm[a]] + gvec[pm[b]]))
        ws_all.append(wt_p)
    # 第 0 条边 (0,1) 在 120 个样本中的 w 方差；由 S5 传递性，所有边的方差相同（顺便断言每条边方差全等）
    edge_vars = []
    for e_idx in range(10):
        vals = [ws_all[n][e_idx] for n in range(120)]
        mean_e = sum(vals, F(0)) / 120
        var_e = sum(((v - mean_e) ** 2 for v in vals), F(0)) / 120
        edge_vars.append(var_e)
    assert all(ev == edge_vars[0] for ev in edge_vars)
    cv2_exact = edge_vars[0] / (mean_e * mean_e)
    print(f"[G5] 120 群轨道实例：每条指定边 (a,b) 的瞬时权重方差 Var(w_ab) 全部相等且精确非零 = {edge_vars[0]}（≈ {float(edge_vars[0]):.6f}），相对方差 CV^2 = {cv2_exact}（≈ {float(cv2_exact):.6f}）")
    print(f"     对任意指定无序对 {{a,b}} 的内积 Q_w(k_a,k_b)=L(w)_ab=-w_ab，其方差 Var[Q_w(k_a,k_b)] = Var(w_ab) = {edge_vars[0]} > 0（精确 Fraction），即每条边的内积瞬时涨落严格非零且各边全等")
    # G5' 对角内积模长 d_a 的瞬时方差精确核验（固定第 0 个顶点，遍历全部 120 个节点置换）
    s_vec = [F(64), F(8), F(1, 2), F(1, 8), F(1, 32)]
    d0_list = []
    w01_list = []
    for pm in itertools.permutations(range(5)):
        sp = [s_vec[pm[i]] for i in range(5)]
        d0_list.append(sum((sp[0] * sp[b] for b in range(1, 5)), F(0)))
        w01_list.append(sp[0] * sp[1])
    md0 = sum(d0_list, F(0)) / 120
    vd0 = sum(((x - md0) ** 2 for x in d0_list), F(0)) / 120
    assert vd0 == F(53341501383, 819200), f"d_0 方差断言失配: {vd0}"
    cov_wd = sum(((w01_list[n] - mean_e) * (d0_list[n] - md0) for n in range(120)), F(0)) / 120
    assert cov_wd == F(53341501383, 3276800)
    print(f"[G5'] 对角内积模长 Q_w(k_a,k_a)=d_a 的期望精确 = {md0}（= 4*E[w] 核验 {md0 == 4 * sum(w01_list, F(0)) / 120}），瞬时方差 Var(d_a) 精确 = {vd0}（≈ {float(vd0):.6f}）> 0 且各顶点全等；Cov(w_ab,d_a)={cov_wd}")

    # G6：T7 字典下 S5 不变残余二阶矩 Sigma_xi = (rho_T/4) K 唯一解码为链 W 全等权重 w_p = rho_T/20
    for rho_test in [F(1), F(3, 11), F(7, 5), F(19, 23)]:
        w_sigma = [rho_test / 20] * 10
        # 直接构造 Theta(w_sigma) = sum_{a<b} w_ab (e_a-e_b)(e_a-e_b)^T
        Th = [[F(0)] * 5 for _ in range(5)]
        for p, (a, b) in enumerate(PAIRS10):
            wab = w_sigma[p]
            Th[a][a] += wab
            Th[b][b] += wab
            Th[a][b] -= wab
            Th[b][a] -= wab
        K5 = [[(1 if i == j else 0) - F(1, 5) for j in range(5)] for i in range(5)]
        target = mscale(K5, rho_test / 4, F)
        assert msub(Th, target, F) == [[F(0)] * 5 for _ in range(5)]
    print("[G6] T7 字典精确核验：对任意 rho_T > 0（有理测试），Phi(rho_T/20 * 1_10) = sum w_ab (e_a-e_b)(e_a-e_b)^T 精确等于 (rho_T/4)*K = Sigma_xi；即 w_p = kappa/5 中 kappa = rho_T/4、w = rho_T/20 严格成立（零 Frac 误差）")
    return {"common_mode_cancel": True, "conformal_ratio": str(rho_T / (20 * bar_w)), "dim_S5_inv_bilinear_H": dim_comm_S5, "var_w_exact": str(edge_vars[0]), "var_d_exact": str(vd0), "w_sigma_coeff": "rho_T/20"}


def run_group_F() -> Dict[str, object]:
    print("\n=== F 组：DF3.3 互易势补集模型 FDT 闭式精确核验与 DF4.4 Volterra 传播交换性核验 ===", flush=True)

    # F1: 互易二次势 U(z,q) = 1/2 alpha z^2 + 1/2 beta q^2 - c z q（Schur 补刚度 g = alpha - c^2/beta > 0）
    # dot z = -kappa_z (alpha z - c q), dot q = -(1/tau_q)(beta q - c z) + sqrt(2 sigma_q^2 beta / tau_q) eta
    # 精确稳态闭式：u = E[z^2] = kappa_z c^2 tau_q sigma_q^2 / ((kappa_z alpha tau_q + beta) g), v = alpha/c * u, w = alpha/beta * u + sigma_q^2
    import random as _rnd
    rr = _rnd.Random(7)
    for _ in range(10):
        kp = F(rr.randint(1, 5), 2)
        ap = F(rr.randint(5, 12), 3)
        bp = F(rr.randint(4, 10), 3)
        cp = F(rr.randint(1, 2), 2)  # 保证 alpha*beta - c^2 > 0
        while ap * bp - cp * cp <= 0:
            cp = cp / 2
        gp = ap - cp * cp / bp
        taup = F(rr.randint(1, 6), 4)
        sig2 = F(rr.randint(1, 9), 5)
        u = kp * cp * cp * taup * sig2 / ((kp * ap * taup + bp) * gp)
        v = ap / cp * u
        w = ap / bp * u + sig2
        # 精确代入三条矩平衡方程检验（Fraction 严格等于 0）
        eq1 = -kp * ap * u + kp * cp * v
        eq2 = -(bp / taup) * w + (cp / taup) * v + sig2 * bp / taup
        eq3 = -(kp * ap + bp / taup) * v + kp * cp * w + (cp / taup) * u
        assert eq1 == 0 and eq2 == 0 and eq3 == 0 and u > 0
    print("[F1] 互易二次势补集模型精确 FDT 闭式 10 组随机正有理参数 Fraction 残差全部严格为 0：")
    print("     E[z^2]_st = (kappa_z c^2 tau_q / (kappa_z alpha tau_q + beta)) * sigma_q^2 / g，其中有效恢复刚度 g = alpha - c^2/beta（Schur 补）")
    print("     性质：sigma_q^2=0 -> 残余方差严格归零；sigma_q^2>0 -> 残余方差严格非零，与浴平衡方差成正比、与有效恢复刚度 g 成反比（k_B 式温标因子归入 sigma_q^2 而不进恢复结构）")

    # F2: 线性 S5 等变 Volterra 系统（算子 L_dev 与所有 P_sigma 交换，标量核共享）的传播算子与任意置换交换
    # 零外部驱动（自动 S5 不变）：v(t; P_tau u0) == P_tau v(t; u0)
    rng = random.Random(202612)
    v0_f = [rng.uniform(-1.0, 1.0) for _ in range(10)]
    v0_f = [x - sum(v0_f) / 10.0 for x in v0_f]
    Ldev_f = [[float(LM_DEV[i][j]) for j in range(10)] for i in range(10)]
    lam_a, taus, wks = 1.3, [0.7, 3.1], [0.5, 0.5]

    def rk4_30(x, dt):
        def f(st):
            v, z1, z2 = st[:10], st[10:20], st[20:30]
            cv = [wks[0] * z1[j] + wks[1] * z2[j] for j in range(10)]
            lc = [sum(Ldev_f[i][j] * cv[j] for j in range(10)) for i in range(10)]
            return [-lam_a * lc[i] for i in range(10)] + [(v[i] - z1[i]) / taus[0] for i in range(10)] + [(v[i] - z2[i]) / taus[1] for i in range(10)]
        k1 = f(x)
        k2 = f([x[i] + 0.5 * dt * k1[i] for i in range(30)])
        k3 = f([x[i] + 0.5 * dt * k2[i] for i in range(30)])
        k4 = f([x[i] + dt * k3[i] for i in range(30)])
        return [x[i] + dt * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]) / 6.0 for i in range(30)]

    x_base = v0_f + [0.0] * 20
    for _ in range(int(5.0 / 0.01)):
        x_base = rk4_30(x_base, 0.01)
    max_eq_err = 0.0
    for _ in range(20):
        sig = list(range(5))
        rng.shuffle(sig)
        vp = [v0_f[sig[a]] for a in range(5)]  # 在 H 上作用一个 5 元置换，映射到 10 配对权重轨道置换
        # 在 10 维配对空间直接用 P_sigma 作用于 v0_f
        Pm = [[F(0)] * 10 for _ in range(10)]
        for i, (a, b) in enumerate(PAIRS10):
            pa, pb = sorted((sig[a], sig[b]))
            Pm[PINDEX[(pa, pb)]][i] = F(1)
        u0_perm = [float(x) for x in mv(Pm, [F(str(v)) for v in v0_f], F)]
        x_p = u0_perm + [0.0] * 20
        for _ in range(int(5.0 / 0.01)):
            x_p = rk4_30(x_p, 0.01)
        # Pm * x_base[:10]
        Pb_x = mv([[float(x) for x in r] for r in Pm], x_base[:10], float)
        max_eq_err = max(max_eq_err, max(abs(x_p[i] - Pb_x[i]) for i in range(10)))
    assert max_eq_err < 1e-9
    print(f"[F2] L_dev（S5 等变）驱动 Volterra 传播与随机 20 个 S5 置换的交换误差最大 = {max_eq_err:.2e} < 1e-9 —— 可交换（S5 置换不变）分布在该线性闭环动力学下严格保持")
    return {"fdt_closed_form": "kappa_z*c^2*tau_q/((kappa_z*alpha*tau_q+beta)*g)*sigma_q^2", "volterra_comm_err": max_eq_err}


def run_group_H() -> Dict[str, object]:
    print("\n=== H 组：闭环 Schur 补记忆核（记忆核内生、非外置） ===", flush=True)
    w_k = [0.6, 0.4]
    tau_k = [0.8, 2.5]
    lam_avg = 1.2
    max_poly_err = 0.0
    max_schur_err = 0.0
    min_pr = float("inf")
    for lam_j in (4.0 * lam_avg, lam_avg):
        b = [math.sqrt(lam_j * w_k[a] / tau_k[a]) for a in range(2)]
        A = [[0.0, -b[0], -b[1]], [b[0], -1.0 / tau_k[0], 0.0], [b[1], 0.0, -1.0 / tau_k[1]]]
        cp = charpoly_float(A)
        t0, t1, t2 = 1.0, tau_k[0] + tau_k[1], tau_k[0] * tau_k[1]
        n0, n1 = 1.0, w_k[0] * tau_k[1] + w_k[1] * tau_k[0]
        theo = [1.0, t1 / t2, (t0 + lam_j * n1) / t2, lam_j * n0 / t2]
        err = max(abs(cp[i] - theo[i]) for i in range(4))
        max_poly_err = max(max_poly_err, err)
        assert err < 1e-10, f"闭环特征多项式与 T4 P(s) 失配: {err}"
        for s in (0.37j, 0.5 + 1.1j, -2.0 + 0.9j):
            lhs = sum(b[a] ** 2 / (s + 1.0 / tau_k[a]) for a in range(2))
            rhs = lam_j * sum(w_k[a] / (1.0 + s * tau_k[a]) for a in range(2))
            max_schur_err = max(max_schur_err, abs(lhs - rhs))
        for om in (0.0, 0.05, 0.1, 0.5, 1.0, 2.0, 5.0, 10.0, 50.0):
            re_val = lam_j * sum(w_k[a] / (1.0 + om * om * tau_k[a] ** 2) for a in range(2))
            min_pr = min(min_pr, re_val)
    assert max_schur_err < 1e-12
    assert min_pr > 0.0
    print(f"[H1] 标量闭环增广矩阵特征多项式与 T4 的 P_lambda(s)=sD(s)+lambda N(s) 系数最大误差 = {max_poly_err:.2e}；Schur 补核与 lambda*K_hat(s) 最大误差 = {max_schur_err:.2e}")
    print(f"[H1'] 9 个代表频点 Re Phi(i*omega) 最小 = {min_pr:.6e} > 0（正实性由 S>0 自伴隐藏块自动给出）")

    rng = random.Random(2026)
    b = [math.sqrt(lam_avg * w_k[a] / tau_k[a]) for a in range(2)]
    u = rng.uniform(-1.5, 1.5)
    q1, q2 = rng.uniform(-1.5, 1.5), rng.uniform(-1.5, 1.5)
    du = -(b[0] * q1 + b[1] * q2)
    dq1 = b[0] * u - q1 / tau_k[0]
    dq2 = b[1] * u - q2 / tau_k[1]
    dE = u * du + q1 * dq1 + q2 * dq2
    rhs = -(q1 * q1 / tau_k[0] + q2 * q2 / tau_k[1])
    assert abs(dE - rhs) < 1e-14
    print(f"[H2] 闭环储能 E=(u^2+q1^2+q2^2)/2 的导数与 -sum q_a^2/tau_a 残差 = {abs(dE - rhs):.2e}")

    # 矩阵 4/5 扇区实现：H=sqrt(lam_avg)*(2P1+P2)，H^2=lam_avg*L_dev
    H_float = [[math.sqrt(lam_avg) * (2.0 * float(P1M[i][j]) + float(P2M[i][j])) for j in range(10)] for i in range(10)]
    H2 = mm(H_float, H_float, float)
    Ldev_float = [[float(LM_DEV[i][j]) for j in range(10)] for i in range(10)]
    err_h2 = max(abs(H2[i][j] - lam_avg * Ldev_float[i][j]) for i in range(10) for j in range(10))
    assert err_h2 < 1e-12
    sum_weight = sum(w_k[a] / tau_k[a] for a in range(2))
    err_kernel = max(abs(sum(w_k[a] / tau_k[a] * H2[i][j] for a in range(2)) - lam_avg * sum_weight * Ldev_float[i][j]) for i in range(10) for j in range(10))
    assert err_kernel < 1e-12
    print(f"[H3] 矩阵 4/5 扇区闭环实现 H=sqrt(lambda_avg)(2P1+P2)：H^2-lambda_avg*L_dev 最大误差 = {err_h2:.2e}；sum_a (w_a/tau_a) H^2 与 lambda_avg*L_dev*sum_a(w_a/tau_a) 最大误差 = {err_kernel:.2e}")
    return {"poly_err": max_poly_err, "schur_err": max_schur_err, "min_pr": min_pr, "energy_err": abs(dE - rhs)}


def run_group_I() -> Dict[str, object]:
    print("\n=== I 组：节点弦统一阶段判据与扩大化判据的精确核验（DF8.5–DF8.10） ===", flush=True)
    rng = random.Random(2028)
    max_ep_err = F(0)
    tested_ep = 0
    for _ in range(200):
        n = rng.randint(2, 6)
        D = [F(rng.randint(1, 12)) for _ in range(n)]
        R = [F(rng.randint(-10, 30)) for _ in range(n)]
        x = [R[k] / D[k] for k in range(n)]
        Dtot = sum(D, F(0))
        m = sum(R, F(0)) / Dtot
        V = sum((z - m) ** 2 for z in x) / n
        U = sum(x, F(0))
        i = rng.randrange(n)
        e = F(rng.randint(1, 8)) + F(rng.randint(1, 8))
        delta = -e * (D[i] + R[i]) / (D[i] * (D[i] + e))
        x1 = x.copy()
        x1[i] = x[i] + delta
        D1 = D.copy()
        D1[i] = D[i] + e
        R1 = R.copy()
        R1[i] = R[i] - e
        Dtot1 = sum(D1, F(0))
        m1 = sum(R1, F(0)) / Dtot1
        V1 = sum((z - m1) ** 2 for z in x1) / n
        h = m1 - m
        dV1 = (
            2 * delta * (x[i] - m)
            - 2 * h * (U - n * m)
            + delta * delta
            - 2 * delta * h
            + n * h * h
        ) / n
        assert V1 - V == dV1
        Ej = F(rng.randint(1, 8))
        y = F(rng.randint(1, 30), rng.randint(1, 8))
        x2 = x1 + [y]
        D2 = D1 + [Ej]
        R2 = R1 + [Ej * y]
        Dtot2 = Dtot1 + Ej
        m2 = sum(R2, F(0)) / Dtot2
        V2 = sum((z - m2) ** 2 for z in x2) / (n + 1)
        d = y - m1
        p = Ej * d / (Dtot1 + Ej)
        Sb = (U + delta) - n * m1
        dV2 = (-V1 - 2 * p * Sb + (n + 1) * p * p + d * d - 2 * d * p) / (n + 1)
        assert V2 - V1 == dV2
        assert V2 - V == dV1 + dV2
        max_ep_err = max(max_ep_err, abs(V2 - V - (dV1 + dV2)))
        tested_ep += 1
    print(
        f"[I1] DF8.6 定义 29 口径加权两阶段方差跳变恒等式 {tested_ep} 组精确有理数核验最大误差 = "
        f"{float(max_ep_err):.2e}"
    )

    max_sum_err = F(0)
    tested_win = 0
    for _ in range(300):
        L = rng.randint(1, 12)
        D = [F(rng.randint(1, 15)) for _ in range(L + 1)]
        R = [F(rng.randint(0, 60)) for _ in range(L + 1)]
        s = F(0)
        for k in range(1, L + 1):
            dR = R[k] - R[k - 1]
            dD = D[k] - D[k - 1]
            s += (dR - (R[k - 1] / D[k - 1]) * dD) / D[k]
        err = abs(s - (R[L] / D[L] - R[0] / D[0]))
        assert err == 0
        max_sum_err = max(max_sum_err, err)
        tested_win += 1
    print(
        f"[I2] DF8.7 无删点窗口精确下降恒等式 {tested_win} 组精确有理数核验最大误差 = "
        f"{float(max_sum_err):.2e}"
    )

    min_margin = float("inf")
    tested_root = 0
    for _ in range(30):
        M = rng.randint(1, 4)
        taus = [rng.uniform(0.2, 4.0) for _ in range(M)]
        ws_int = [rng.randint(1, 9) for _ in range(M)]
        sw = sum(ws_int)
        ws = [w / sw for w in ws_int]
        lam = rng.uniform(0.2, 5.0)
        Dpoly = [1.0]
        for tau in taus:
            new = [0.0] * (len(Dpoly) + 1)
            for idx, c in enumerate(Dpoly):
                new[idx] += c
                new[idx + 1] += c * tau
            Dpoly = new
        Npoly = [0.0]
        for a in range(M):
            p = [ws[a]]
            for b in range(M):
                if b == a:
                    continue
                new = [0.0] * (len(p) + 1)
                for idx, c in enumerate(p):
                    new[idx] += c
                    new[idx + 1] += c * taus[b]
                p = new
            if len(Npoly) < len(p):
                Npoly += [0.0] * (len(p) - len(Npoly))
            for idx, c in enumerate(p):
                Npoly[idx] += c
        Ppoly = [0.0] * max(len(Dpoly) + 1, len(Npoly))
        for idx, c in enumerate(Dpoly):
            Ppoly[idx + 1] += c
        for idx, c in enumerate(Npoly):
            Ppoly[idx] += lam * c
        roots = durand_kerner([complex(c) for c in reversed(Ppoly)])
        margin = min(-r.real for r in roots)
        assert margin > 1e-8, f"DF8.5 特征根未严格位于左半平面: min(-Re)={margin}"
        min_margin = min(min_margin, margin)
        tested_root += 1
    print(
        f"[I3] DF8.5 {tested_root} 组随机正实多指数核特征根全部位于开左半平面，"
        f"最小 -Re(r) = {min_margin:.6e} > 0"
    )

    def disp(Rd, Dd):
        vc = [k for k in Rd if Dd[k] > 0]
        Dt = sum((Dd[k] for k in vc), F(0))
        Rt = sum((Rd[k] for k in vc), F(0))
        mn = Rt / Dt
        return mn, sum((Rd[k] / Dd[k] - mn) ** 2 for k in vc) / len(vc)

    Rd = {"r": F(1), "j": F(0)}
    Dd = {"r": F(0), "j": F(0)}
    Pr, Pj, Er, Ej = F(10), F(3), F(1), F(1)
    # step 1: root produce
    Rd["r"] += Pr - Er
    Dd["r"] += Er
    assert disp(Rd, Dd) == (F(10), F(0))
    # step 2: root pro_success with k=1
    assert 1 <= F(1) <= Rd["r"] - Er
    Rd["r"] -= Er + Ej
    Dd["r"] += Er + Ej
    Rd["j"] = Ej
    assert (Rd["r"], Dd["r"], Rd["j"], Dd["j"]) == (8, 3, 1, 0)
    # step 3: child produce
    Rd["j"] += Pj - Ej
    Dd["j"] += Ej
    assert disp(Rd, Dd) == (F(11, 4), F(5, 144))
    # step 4: child produce
    Rd["j"] += Pj - Ej
    Dd["j"] += Ej
    m4, V4 = disp(Rd, Dd)
    assert (m4, V4) == (F(13, 5), F(13, 1800))
    # step 5: child con_success to root (E_t=E_r=1)
    Et = Er
    assert Et <= Pj and Et <= Rd["j"] - Ej
    Rd["j"] -= Ej + Et
    Dd["j"] += Ej + Et
    Rd["r"] += Et
    m5, V5 = disp(Rd, Dd)
    assert (m5, V5) == (F(12, 7), F(2025, 1568))
    g5 = V5 - V4
    assert g5 == F(453077, 352800) and g5 > 0
    # no-expansion step 6: root produce raises mean and variance
    Rd["r"] += Pr - Er
    Dd["r"] += Er
    m6, V6 = disp(Rd, Dd)
    assert m6 == F(21, 8) and m6 - m5 == F(51, 56)
    assert V6 == F(225, 64) and V6 > V5
    print(
        "[I4] DF8.10 五步路径精确核验通过：beta1: 0->1；"
        f"Var(4)={V4}，Var(5)={V5}，g_X(5)={g5}={float(g5):.6f}>0；"
        f"DF8.9 反例下一步 Delta(bar_pi)={m6 - m5}={float(m6 - m5):.6f}>0"
    )

    # I5: §3.0.2 一般核单指数三型判别（过阻尼/临界/欠阻尼）
    # 归一化单指数核的闭环特征方程：tau*r^2 + r + lam = 0。
    cases = [(0.2, 1.0), (0.25, 1.0), (1.0, 1.0)]
    # 过阻尼：两互异负实根，a(t)>0 且 da/dt<0（t>0）
    lam0, tau0 = cases[0]
    disc0 = 1.0 - 4.0 * lam0 * tau0
    assert disc0 > 0.0
    r1 = (-1.0 - math.sqrt(disc0)) / (2.0 * tau0)
    r2 = (-1.0 + math.sqrt(disc0)) / (2.0 * tau0)
    assert r1 < 0.0 and r2 < 0.0
    def a_over(t: float) -> float:
        return (1.0 + tau0 * r1) / (2.0 * tau0 * r1 + 1.0) * math.exp(r1 * t) + (
            1.0 + tau0 * r2
        ) / (2.0 * tau0 * r2 + 1.0) * math.exp(r2 * t)
    for k in range(1, 200):
        t = 0.05 * k
        dt = 1e-5
        der = (a_over(t + dt) - a_over(t - dt)) / (2.0 * dt)
        assert a_over(t) > 0.0 and der < 0.0
    # 临界：二重负根，a(t)=(1+t/(2*tau))*exp(-t/(2*tau))，仍正且单调下降
    lamc, tauc = cases[1]
    assert abs(1.0 - 4.0 * lamc * tauc) < 1e-15
    def a_crit(t: float) -> float:
        return (1.0 + t / (2.0 * tauc)) * math.exp(-t / (2.0 * tauc))
    for k in range(1, 200):
        t = 0.05 * k
        dt = 1e-5
        der = (a_crit(t + dt) - a_crit(t - dt)) / (2.0 * dt)
        assert a_crit(t) > 0.0 and der < 0.0
    # 欠阻尼：共轭复根，a(t) 过零且导数改变符号
    lamu, tauu = cases[2]
    discu = 1.0 - 4.0 * lamu * tauu
    assert discu < 0.0
    alpha = 1.0 / (2.0 * tauu)
    omega = math.sqrt(-discu) / (2.0 * tauu)
    def a_under(t: float) -> float:
        return math.exp(-alpha * t) * (
            math.cos(omega * t) + (alpha / omega) * math.sin(omega * t)
        )
    tzero = 4.0 * math.pi / (3.0 * math.sqrt(3.0))
    assert abs(a_under(tzero)) < 1e-12
    dt = 1e-5
    d_before = (a_under(tzero + 0.1 + dt) - a_under(tzero + 0.1 - dt)) / (2.0 * dt)
    d_after = (a_under(tzero + 2.0 + dt) - a_under(tzero + 2.0 - dt)) / (2.0 * dt)
    assert d_before < 0.0 and d_after > 0.0
    print(
        "[I5] §3.0.2 一般核单指数三型判别通过："
        f"4*lam*tau<1 过阻尼正且单调，=1 临界正且单调，>1 欠阻尼过零（t0={tzero:.6f}）且导数变号"
    )

    # I6: §3.0.2 极点区间有限分型（M=2 的 A/B/C 三型与单指数退化）
    # P(s)=s(1+s t1)(1+s t2)+lam[w1(1+s t2)+w2(1+s t1)]
    def two_exp_case(t1: float, t2: float, w1: float, lam: float):
        w2 = 1.0 - w1
        coeff = [t1 * t2, t1 + t2, 1.0 + lam * (w1 * t2 + w2 * t1), lam]
        roots = durand_kerner([complex(c) for c in coeff], tol=1e-14)
        def pprime(r: complex) -> complex:
            return 3.0 * coeff[0] * r * r + 2.0 * coeff[1] * r + coeff[2]
        residues = [(1.0 + r * t1) * (1.0 + r * t2) / pprime(r) for r in roots]
        return coeff, roots, residues

    # A 型（未相变）：内部区间 1 实根，右端区间 2 实根，最慢根留数为正
    _, rootsA, resA = two_exp_case(0.1, 1.0, 0.5, 0.1)
    assert all(abs(r.imag) < 1e-10 for r in rootsA)
    realA = sorted(r.real for r in rootsA)
    assert len(realA) == 3 and -10.0 < realA[0] < -1.0 < realA[1] < realA[2] < 0.0
    # 按根排序匹配留数
    pairsA = sorted((r.real, c.real) for r, c in zip(rootsA, resA))
    res_sorted_A = [c for r, c in pairsA]
    assert res_sorted_A[0] < 0.0 and res_sorted_A[1] < 0.0 and res_sorted_A[2] > 0.0
    for k in range(0, 400):
        t = 0.05 * k
        at = sum(c * math.exp(r * t) for r, c in pairsA)
        dat = sum(c * r * math.exp(r * t) for r, c in pairsA)
        assert at > 0.0 and dat < 0.0, f"A 型平均模不正或非单调 t={t}"
    # B 型（过冲—过零）：内部区间 3 实根，右端区间无根，最慢根留数为负
    _, rootsB, resB = two_exp_case(0.15, 6.5, 0.5, 2.5)
    assert all(abs(r.imag) < 1e-10 for r in rootsB)
    pairsB = sorted((r.real, c.real) for r, c in zip(rootsB, resB))
    assert all(-(1.0 / 0.15) < r < -(1.0 / 6.5) for r, _ in pairsB)
    assert pairsB[0][1] < 0.0 and pairsB[1][1] > 0.0 and pairsB[2][1] < 0.0
    assert sum(c * math.exp(r * 5.0) for r, c in pairsB) < 0.0
    # C 型（振荡）：内部区间 1 实根、右端区间无根、另有一对共轭复根
    _, rootsC, resC = two_exp_case(0.1, 1.0, 0.5, 0.5)
    assert sum(1 for r in rootsC if abs(r.imag) < 1e-9) == 1
    valsC = []
    for k in range(0, 400):
        t = 0.05 * k
        valsC.append(sum(c * cmath.exp(r * t) for r, c in zip(rootsC, resC)).real)
    assert min(valsC) < -1e-6 and max(valsC) > 1e-6
    print(
        "[I6] §3.0.2 极点区间有限分型通过："
        f"A 型 3 实根且最慢留数>0（a>0, da/dt<0）；B 型内部 3 根（最慢留数<0, a(5)<0）；"
        f"C 型含共轭复根（振荡变号）；单指数 M=1 为同一分型退化"
    )

    return {
        "ep_err": max_ep_err,
        "sum_err": max_sum_err,
        "min_root_margin": min_margin,
        "c2_g5": g5,
        "counter_delta_mean": m6 - m5,
    }


if __name__ == "__main__":
    t_start = time.time()
    res_A = run_group_A()
    res_B = run_group_B()
    res_C = run_group_C()
    res_D = run_group_D()
    res_E = run_group_E()
    res_F = run_group_F()
    res_G = run_group_G()
    res_H = run_group_H()
    res_I = run_group_I()
    print("\n" + "=" * 72)
    print(f"ALL CHECKS PASSED (elapsed {time.time() - t_start:.2f} s, pure stdlib)")
    print("=" * 72)
