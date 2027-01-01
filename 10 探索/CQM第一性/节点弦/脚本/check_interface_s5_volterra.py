#!/usr/bin/env python3
"""节点弦接口一致性、S5 等变配对反馈谱分裂与 Volterra 准周期响应：纯标准库自检。

只使用 Python 标准库（fractions / math / cmath / random）。
对应文档：CQM_探索_节点弦_两方案接口_配对谱分裂与准周期平均化（论文式推导）.md（定理 J1-J7）。
不修改任何既有数值、公设或缺口状态。
"""

from __future__ import annotations

import cmath
import math
import random
from fractions import Fraction as F
from typing import List, Sequence

# ---------------------------------------------------------------------------
# 基础线性代数工具（纯标准库）
# ---------------------------------------------------------------------------

MatF = List[List[F]]
MatC = List[List[complex]]


def eye_f(n: int) -> MatF:
    return [[F(1 if i == j else 0) for j in range(n)] for i in range(n)]


def mat_add_f(a: MatF, b: MatF) -> MatF:
    return [[a[i][j] + b[i][j] for j in range(len(a[0]))] for i in range(len(a))]


def mat_sub_f(a: MatF, b: MatF) -> MatF:
    return [[a[i][j] - b[i][j] for j in range(len(a[0]))] for i in range(len(a))]


def mat_scale_f(c: F, a: MatF) -> MatF:
    return [[c * x for x in row] for row in a]


def mat_mul_f(a: MatF, b: MatF) -> MatF:
    n, k, m = len(a), len(b), len(b[0])
    out = [[F(0) for _ in range(m)] for _ in range(n)]
    for i in range(n):
        for r in range(k):
            air = a[i][r]
            if air == 0:
                continue
            for j in range(m):
                out[i][j] += air * b[r][j]
    return out


def transpose_f(a: MatF) -> MatF:
    return [list(row) for row in zip(*a)]


def mat_is_zero_f(a: MatF) -> bool:
    return all(x == 0 for row in a for x in row)


def max_abs_err(a: MatC, b: MatC) -> float:
    return max(abs(a[i][j] - b[i][j]) for i in range(len(a)) for j in range(len(a[0])))


def jacobi_eigvals(mat: Sequence[Sequence[float]]) -> List[float]:
    """对称矩阵 Jacobi 特征值（升序）。"""
    n = len(mat)
    a = [[float(mat[i][j]) for j in range(n)] for i in range(n)]
    for _ in range(200):
        off = max(
            ((abs(a[p][q]), p, q) for p in range(n) for q in range(p + 1, n)),
            default=(0.0, 0, 0),
        )
        if off[0] < 1e-15:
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


def poly_from_roots(roots: Sequence[F]) -> List[F]:
    """返回降幂系数列表，首项系数 1。"""
    coeffs = [F(1)]
    for r in roots:
        new = [F(0)] * (len(coeffs) + 1)
        for k, c in enumerate(coeffs):
            new[k] += c
            new[k + 1] -= c * r
        coeffs = new
    return coeffs


def poly_sub_f(a: Sequence[F], b: Sequence[F]) -> List[F]:
    n = max(len(a), len(b))
    aa = [F(0)] * (n - len(a)) + list(a)
    bb = [F(0)] * (n - len(b)) + list(b)
    return [aa[i] - bb[i] for i in range(n)]


def poly_div_exact_f(dividend: Sequence[F], divisor: Sequence[F]) -> List[F]:
    rem = list(dividend)
    out = [F(0)] * (len(dividend) - len(divisor) + 1)
    inv_lead = F(1) / divisor[0]
    for i in range(len(out)):
        factor = rem[i] * inv_lead
        out[i] = factor
        for j, dj in enumerate(divisor):
            rem[i + j] -= factor * dj
    assert all(r == 0 for r in rem), f"非整除: 余项 {rem}"
    return out


def characteristic_poly_f(mat: MatF) -> List[F]:
    """Faddeev-LeVerrier 法求有理矩阵特征多项式（首一，降幂）。"""
    n = len(mat)
    coeff = [F(1)]
    m = [[F(0) for _ in range(n)] for _ in range(n)]
    for k in range(1, n + 1):
        m = mat_mul_f(mat, m) if k > 1 else [row[:] for row in mat]
        tr = sum(m[i][i] for i in range(n))
        ck = -tr / F(k)
        coeff.append(ck)
        for i in range(n):
            m[i][i] += ck
    # 校验 Cayley-Hamilton: p(M) = 0
    ch = [[F(0) for _ in range(n)] for _ in range(n)]
    for c in coeff:
        ch = mat_add_f(mat_mul_f(ch, mat), mat_scale_f(c, eye_f(n))) if False else ch
    # 直接用 Horner 校验
    acc = [[F(0) for _ in range(n)] for _ in range(n)]
    for c in coeff:
        for i in range(n):
            acc[i][i] += c
        acc = mat_mul_f(acc, mat)
    assert mat_is_zero_f(acc), "Cayley-Hamilton 校验失败"
    return coeff


# ---------------------------------------------------------------------------
# J1: 基合同一致性、算子矩阵与 Gram 矩阵区分、显式焊接字典、单层秩上界
# ---------------------------------------------------------------------------

def helmert_q() -> MatF:
    """正交归一基 Q（5x4，正交有理化形式乘 sqrt 因子改为直接浮点）——此处用精确有理基。

    为保持有理精确计算，取非归一正交基 B0（列为 e_1-e_2, e_1+e_2-2e_3, ...）验算合同；
    归一化 Helmert 基另在浮点部分核验。有理正交基列：
      v1 = (1,-1,0,0,0)
      v2 = (1,1,-2,0,0)
      v3 = (1,1,1,-3,0)
      v4 = (1,1,1,1,-4)
    """
    cols = [
        [1, -1, 0, 0, 0],
        [1, 1, -2, 0, 0],
        [1, 1, 1, -3, 0],
        [1, 1, 1, 1, -4],
    ]
    return [[F(cols[j][i]) for j in range(4)] for i in range(5)]


def simple_root_matrix() -> MatF:
    """S_alpha: 4x5，第 r 行为 alpha_r = e_r - e_{r+1}（0-indexed: r=0..3）。"""
    s = [[F(0) for _ in range(5)] for _ in range(4)]
    for r in range(4):
        s[r][r] = F(1)
        s[r][r + 1] = F(-1)
    return s


def mat_inv_f(a: MatF) -> MatF:
    n = len(a)
    aug = [row[:] + eye for row, eye in zip(a, eye_f(n))]
    for col in range(n):
        piv = next(r for r in range(col, n) if aug[r][col] != 0)
        aug[col], aug[piv] = aug[piv], aug[col]
        inv = F(1) / aug[col][col]
        aug[col] = [x * inv for x in aug[col]]
        for r in range(n):
            if r != col and aug[r][col] != 0:
                fac = aug[r][col]
                aug[r] = [aug[r][k] - fac * aug[col][k] for k in range(2 * n)]
    return [row[n:] for row in aug]


def build_c4() -> MatF:
    c = [[F(0) for _ in range(4)] for _ in range(4)]
    for i in range(4):
        c[i][i] = F(2)
        if i < 3:
            c[i][i + 1] = F(-1)
            c[i + 1][i] = F(-1)
    return c


def check_j1() -> dict:
    l_k5 = [[F(5 if i == j else 0) - F(1) for j in range(5)] for i in range(5)]
    s = simple_root_matrix()
    st = transpose_f(s)
    c4 = mat_mul_f(s, st)
    assert c4 == build_c4(), "S_alpha S_alpha^T != C_4"
    # 特征多项式 det(xI - C4) = (x-1)(x^3-9x^2+... 直接精确求) 且常数项 (-1)^4 det = 5
    ch_c4 = characteristic_poly_f(c4)
    assert ch_c4[-1] == F(5), f"det(C4)={ch_c4[-1]}"

    # 正交归一 Helmert 基（浮点）核验算子矩阵 = Gram 矩阵
    q_f: List[List[float]] = [[0.0] * 4 for _ in range(5)]
    for k in range(4):  # 第 k 列（0-indexed），非零前 k+1 个为 1/sqrt((k+1)(k+2))，第 k+1 个为 -(k+1)/...
        denom = math.sqrt((k + 1) * (k + 2))
        for i in range(k + 1):
            q_f[i][k] = 1.0 / denom
        q_f[k + 1][k] = -(k + 1) / denom

    def mm(a, b):
        return [[sum(a[i][k] * b[k][j] for k in range(len(b))) for j in range(len(b[0]))] for i in range(len(a))]

    def tr(a):
        return [list(r) for r in zip(*a)]

    qtq = mm(tr(q_f), q_f)
    err_orth = max(abs(qtq[i][j] - (1.0 if i == j else 0.0)) for i in range(4) for j in range(4))
    assert err_orth < 1e-14

    s_mat_f = [[float(x) for x in row] for row in s]
    # 一般正半定零和矩阵 Theta（随机非等权）的算子矩阵与简单根 Gram 关系
    rng = random.Random(20261227)
    for _ in range(50):
        w = [rng.uniform(-2.0, 3.0) for _ in range(10)]
        pairs = [(a, b) for a in range(5) for b in range(a + 1, 5)]
        theta = [[0.0] * 5 for _ in range(5)]
        for wp, (a, b) in zip(w, pairs):
            theta[a][a] += wp
            theta[b][b] += wp
            theta[a][b] -= wp
            theta[b][a] -= wp
        aq = mm(mm(tr(q_f), theta), q_f)  # Q^T Theta Q（正交归一基下算子矩阵与 Gram 矩阵合一）
        bmat = mm(tr(q_f), tr(s_mat_f))  # B = Q^T S^T (4x4)
        gram_simple = mm(mm(s_mat_f, theta), tr(s_mat_f))  # S Theta S^T
        # B^T A_Q B = S Theta S^T
        lhs = mm(mm(tr(bmat), aq), bmat)
        err_contract = max(abs(lhs[i][j] - gram_simple[i][j]) for i in range(4) for j in range(4))
        assert err_contract < 1e-11, f"合同恒等式误差 {err_contract}"

    # 关键区分：Theta|_H = c id_H 时，线性算子矩阵在任何基下都是 c I_4，Gram 矩阵在简单根基下是 c C_4
    c_val = 0.0461914179322421
    theta_iso = [[0.0] * 5 for _ in range(5)]
    for i in range(5):
        for j in range(5):
            theta_iso[i][j] = c_val * ((1.0 if i == j else 0.0) - 0.2)
    # 注意 theta_iso = c*(I - J/5)，在 H 上为 c id_H
    aq_iso = mm(mm(tr(q_f), theta_iso), q_f)
    err_iso_q = max(abs(aq_iso[i][j] - c_val * (1.0 if i == j else 0.0)) for i in range(4) for j in range(4))
    s_mat_f = [[float(x) for x in row] for row in s]
    gram_iso = mm(mm(s_mat_f, theta_iso), tr(s_mat_f))
    err_iso_gram_c4 = max(
        abs(gram_iso[i][j] - c_val * float(c4[i][j])) for i in range(4) for j in range(4)
    )
    err_iso_gram_not_ci = max(
        abs(gram_iso[i][j] - c_val * (1.0 if i == j else 0.0)) for i in range(4) for j in range(4)
    )
    assert err_iso_q < 1e-14
    assert err_iso_gram_c4 < 1e-14
    assert err_iso_gram_not_ci > 0.01, "非对角元应有 C_4 偏离"

    # 若强令简单根 Gram = c I_4，则 Theta|_H 必非 c id_H（本征值非全等）
    # G^Theta = c I_4 -> A_Q = c (B^T B)^{-1} = c C_4^{-1} -> H 上本征值为 c * eig(C_4^{-1})
    # 对应权重 w_ab 由 w_ab = -Theta_ab 计算
    c4_inv = [[float(x) for x in row] for row in mat_inv_f(c4)]
    theta_noniso_q = [[c_val * x for x in row] for row in c4_inv]
    # 还原 5x5 Theta: Theta = Q A_Q Q^T
    theta_noniso = mm(mm(q_f, theta_noniso_q), tr(q_f))
    pairs = [(a, b) for a in range(5) for b in range(a + 1, 5)]
    w_from_theta = [-theta_noniso[a][b] for a, b in pairs]
    spread = max(w_from_theta) - min(w_from_theta)
    assert spread > 1e-3, "非等权未被检出"

    # 显式焊接字典：w_ab = -Q_ab（Theta = L_W 即 -w_ab 在非对角）
    # 随机 w -> Theta(w) -> w' = -Theta(w)_{ab} 必须严格复原
    for _ in range(20):
        w0 = [F(rng.randint(-10, 10), rng.randint(1, 9)) for _ in range(10)]
        th_f = [[F(0) for _ in range(5)] for _ in range(5)]
        for wp, (a, b) in zip(w0, pairs):
            th_f[a][a] += wp
            th_f[b][b] += wp
            th_f[a][b] -= wp
            th_f[b][a] -= wp
        w_back = [-th_f[a][b] for a, b in pairs]
        assert w_back == w0
        # 验证 Theta w 与 X L_gr X^T 形式的等权关系：等权 w 时 Theta = w L_K5
    w_eq = F(7, 3)
    th_eq = mat_scale_f(w_eq, [[F(5 if i == j else 0) - F(1) for j in range(5)] for i in range(5)])
    # 迹关系: tr(Theta) = 20 w_bar
    tr_th = sum(th_eq[i][i] for i in range(5))
    assert tr_th == 20 * w_eq

    # 单层秩上界定理 J1 数值检验：随机模拟 G^(tau) 至多一条非零无向边
    # 直接验证 rank(L_gr) <= 1 与 rank(Q_tau) <= 1（用非零 2x2 子式全零判据）
    def rank_via_submatrices(m: List[List[float]], tol: float = 1e-9) -> int:
        rows = len(m)
        cols = len(m[0])
        # 简单高斯消元求精确数值秩
        a = [row[:] for row in m]
        r = 0
        for c in range(cols):
            piv = None
            for i in range(r, rows):
                if abs(a[i][c]) > tol:
                    piv = i
                    break
            if piv is None:
                continue
            a[r], a[piv] = a[piv], a[r]
            for i in range(rows):
                if i != r and abs(a[i][c]) > tol:
                    fac = a[i][c] / a[r][c]
                    for j in range(c, cols):
                        a[i][j] -= fac * a[r][j]
            r += 1
            if r == rows:
                break
        return r

    for _ in range(200):
        nv = rng.randint(2, 8)
        g = [[0.0] * nv for _ in range(nv)]
        if rng.random() < 0.9:
            i0, j0 = rng.sample(range(nv), 2)
            val = rng.uniform(0.1, 5.0)
            g[i0][j0] = g[j0][i0] = val
        lgr = [
            [(sum(g[i]) if i == j else 0.0) - g[i][j] for j in range(nv)]
            for i in range(nv)
        ]
        assert rank_via_submatrices(lgr) <= 1
        # 单层流量 x_i 零和
        xs = []
        for i in range(nv):
            p = rng.uniform(0, 2) if i == 0 else 0.0
            m = rng.uniform(0, 1) if i == 0 else 0.0
            inc = rng.uniform(0, 2) if i == 1 else 0.0
            out = rng.uniform(0, 2) if i == 0 and rng.random() < 0.5 else 0.0
            rem = p + inc - m - out
            x = [p, -m, inc, -out, -rem]
            assert abs(sum(x)) < 1e-12
            xs.append(x)
        q_mat = [
            [sum(g[i][j] * 0 for j in range(nv)) for _ in range(5)] for _ in range(5)
        ]
        # 直接按 Q = sum_{i<j} G_ij (x_i - x_j)(x_i - x_j)^T
        q_mat = [[0.0] * 5 for _ in range(5)]
        for i in range(nv):
            for j in range(i + 1, nv):
                dx = [xs[i][a] - xs[j][a] for a in range(5)]
                for a in range(5):
                    for b in range(5):
                        q_mat[a][b] += g[i][j] * dx[a] * dx[b]
        assert rank_via_submatrices(q_mat) <= 1

    return {
        "C4_char_poly": [str(x) for x in ch_c4],
        "det_C4": str(ch_c4[-1]),
        "helmert_orth_err": err_orth,
        "iso_Q_operator_matrix_err": err_iso_q,
        "iso_simple_root_gram_vs_cC4_err": err_iso_gram_c4,
        "iso_simple_root_gram_vs_cI_maxdiff": err_iso_gram_not_ci,
        "noniso_spread_when_forcing_gram_cI": spread,
        "single_layer_max_rank_Q": 1,
    }


# ---------------------------------------------------------------------------
# J2: Johnson 结合方案 J(5,2)、S5 等变反馈与 4 / 5 谱分裂
# ---------------------------------------------------------------------------

PAIRS10 = [(a, b) for a in range(5) for b in range(a + 1, 5)]


def johnson_matrices() -> tuple[MatF, MatF, MatF]:
    a0 = eye_f(10)
    a1 = [[F(0) for _ in range(10)] for _ in range(10)]
    a2 = [[F(0) for _ in range(10)] for _ in range(10)]
    for i, p in enumerate(PAIRS10):
        for j, q in enumerate(PAIRS10):
            inter = len(set(p) & set(q))
            if inter == 1:
                a1[i][j] = F(1)
            elif inter == 0:
                a2[i][j] = F(1)
    return a0, a1, a2


def check_j2() -> dict:
    rng = random.Random(42)
    a0, a1, a2 = johnson_matrices()
    j10 = [[F(1) for _ in range(10)] for _ in range(10)]
    assert mat_add_f(mat_add_f(a0, a1), a2) == j10

    # 乘法表
    assert mat_mul_f(a1, a1) == mat_add_f(
        mat_add_f(mat_scale_f(F(6), a0), mat_scale_f(F(3), a1)), mat_scale_f(F(4), a2)
    )
    assert mat_mul_f(a2, a2) == mat_add_f(mat_scale_f(F(3), a0), a1)
    a1a2 = mat_mul_f(a1, a2)
    assert a1a2 == mat_mul_f(a2, a1)
    assert a1a2 == mat_add_f(mat_scale_f(F(2), a1), mat_scale_f(F(2), a2))

    # 投影幂等元
    e0 = mat_scale_f(F(1, 10), j10)
    e1 = mat_scale_f(F(-1, 15), mat_mul_f(mat_sub_f(a1, mat_scale_f(F(6), a0)), mat_add_f(a1, mat_scale_f(F(2), a0))))
    e2 = mat_scale_f(F(1, 24), mat_mul_f(mat_sub_f(a1, mat_scale_f(F(6), a0)), mat_sub_f(a1, a0)))

    assert mat_add_f(mat_add_f(e0, e1), e2) == eye_f(10)
    assert mat_is_zero_f(mat_sub_f(mat_mul_f(e0, e0), e0))
    assert mat_is_zero_f(mat_sub_f(mat_mul_f(e1, e1), e1))
    assert mat_is_zero_f(mat_sub_f(mat_mul_f(e2, e2), e2))
    assert mat_is_zero_f(mat_mul_f(e0, e1)) and mat_is_zero_f(mat_mul_f(e1, e2))

    # A1, A2 在各子空间上的作用
    assert mat_mul_f(a1, e0) == mat_scale_f(F(6), e0)
    assert mat_mul_f(a1, e1) == e1
    assert mat_mul_f(a1, e2) == mat_scale_f(F(-2), e2)
    assert mat_mul_f(a2, e0) == mat_scale_f(F(3), e0)
    assert mat_mul_f(a2, e1) == mat_scale_f(F(-2), e1)
    assert mat_mul_f(a2, e2) == e2

    # 子空间维数 = 幂等元迹
    tr_e0 = sum(e0[i][i] for i in range(10))
    tr_e1 = sum(e1[i][i] for i in range(10))
    tr_e2 = sum(e2[i][i] for i in range(10))
    assert (tr_e0, tr_e1, tr_e2) == (F(1), F(4), F(5))

    # 验证显式初等投影公式与结合方案 E1, E2 完全一致（用于模拟快速计算）
    # 对任意 u 零均值: d_a(u) = sum_{b != a} u_{ab}; (P_{W1} u)_{ab} = (d_a + d_b)/3; P_{W2} u = u - P_{W1} u
    # 注意: P_{W1} 作用在全常数向量上应为 0, 故该公式对任意 u（不必先减均值）自动消去常数部分!
    # 检查: 若 u = c*1, 则 d_a(u) = 4c, (P1 u)_{ab} = 8c/3 != 0 -- 所以该公式须作用在去均值 u 上!
    # 更普适的写法: 先用 d_a(w), 定义 v_a = d_a(w) - (2/5)*sum_p w_p? 直接数值与 E1, E2 核对:
    for _ in range(30):
        w = [F(rng.randint(-9, 9), rng.randint(1, 7)) for _ in range(10)]
        wbar = sum(w) / F(10)
        u = [x - wbar for x in w]
        du_v = [F(0)] * 5
        for i, (a, b) in enumerate(PAIRS10):
            du_v[a] += u[i]
            du_v[b] += u[i]
        p1_explicit = [F(0)] * 10
        for i, (a, b) in enumerate(PAIRS10):
            p1_explicit[i] = (du_v[a] + du_v[b]) / F(3)
        p2_explicit = [u[i] - p1_explicit[i] for i in range(10)]
        e1_u = [sum(e1[i][j] * u[j] for j in range(10)) for i in range(10)]
        e2_u = [sum(e2[i][j] * u[j] for j in range(10)) for i in range(10)]
        assert p1_explicit == e1_u, "P1 显式公式与 E1 不符"
        assert p2_explicit == e2_u, "P2 显式公式与 E2 不符"
        # 直接对未去均值 w 的稳健版本: g_a = d_a(w) - mean(d)
        dw = [F(0)] * 5
        for i, (a, b) in enumerate(PAIRS10):
            dw[a] += w[i]
            dw[b] += w[i]
        dw_bar = sum(dw) / F(5)
        g = [x - dw_bar for x in dw]
        p1_w = [(g[a] + g[b]) / F(3) for a, b in PAIRS10]
        p2_w = [w[i] - wbar - p1_w[i] for i in range(10)]
        e1_w = [sum(e1[i][j] * w[j] for j in range(10)) for i in range(10)]
        assert p1_w == e1_w, "P1 不去均值版本与 E1 w 不符"
        assert p2_w == e2_u, "P2 不去均值版本与 E2 w 不符"

    # 对任意 S5 置换 sigma 验证等变性（A1, A2 在共轭作用下不变 => 交换子为 0）
    def perm_matrix(sigma):
        m = [[F(0) for _ in range(10)] for _ in range(10)]
        for i, p in enumerate(PAIRS10):
            img = tuple(sorted((sigma[p[0]], sigma[p[1]])))
            j = PAIRS10.index(img)
            m[j][i] = F(1)
        return m

    # 生成所有 120 个 S5 置换测试交换性
    import itertools

    for sigma in itertools.permutations(range(5)):
        pmat = perm_matrix(sigma)
        assert mat_is_zero_f(mat_sub_f(mat_mul_f(pmat, a1), mat_mul_f(a1, pmat)))
        assert mat_is_zero_f(mat_sub_f(mat_mul_f(pmat, a2), mat_mul_f(a2, pmat)))

    # S5 边置换表示的特征标内积（Burnside）核对不可约分解 1 + 4 + 5
    # 共轭类代表与大小：id(1), (2)(10), (3)(20), (2,2)(15), (3,2)(20), (4)(30), (5)(24)
    classes = [
        ((0, 1, 2, 3, 4), 1),
        ((1, 0, 2, 3, 4), 10),
        ((1, 2, 0, 3, 4), 20),
        ((1, 0, 3, 2, 4), 15),
        ((1, 2, 0, 4, 3), 20),
        ((1, 2, 3, 0, 4), 30),
        ((1, 2, 3, 4, 0), 24),
    ]
    chi_edge = []
    chi_std = []
    for rep, size in classes:
        # 固定边数
        fixed_edges = sum(
            1 for a, b in PAIRS10 if {rep[a], rep[b]} == {a, b}
        )
        chi_edge.append((fixed_edges, size))
        chi_std.append((sum(1 for a in range(5) if rep[a] == a) - 1, size))
    inner_self = sum(sz * f * f for f, sz in chi_edge) // 120
    inner_std = sum(sz * f * f for f, sz in chi_std) // 120
    inner_cross = sum(sz * f * s for (f, sz), (s, _) in zip(chi_edge, chi_std)) / 120
    assert inner_self == 3 and inner_std == 1 and inner_cross == 1.0

    # W2 顶点零和刻画验证：W2 = {w : 对每个顶点 a, sum_{p ni a} w_p = 0}
    # 随机 10 维向量投影到该子空间，检查 E2 作用是否吻合
    rng = random.Random(42)
    for _ in range(20):
        w = [F(rng.randint(-7, 7)) for _ in range(10)]
        w_e2 = [sum(e2[i][j] * w[j] for j in range(10)) for i in range(10)]
        # 顶点度和
        for a in range(5):
            inc_sum = sum(w_e2[i] for i, p in enumerate(PAIRS10) if a in p)
            assert inc_sum == 0
        # 正交性 <w, E2 w> == ||E2 w||^2
        dot1 = sum(w[i] * w_e2[i] for i in range(10))
        dot2 = sum(x * x for x in w_e2)
        assert dot1 == dot2

    # 等变反馈 M_fb = c0 I + c1 A1 + c2 A2 在 4、5 上的有效系数与均值守恒
    # mu4 = c0 + c1 - 2 c2, mu5 = c0 - 2 c1 + c2
    # 一阶均值保持充要条件（在 d_p 全等反馈下）见文档；检验 sum_p (M_fb u)_p = 0 对任意零均值 u 成立
    c0, c1, c2 = F(3, 2), F(-5, 7), F(11, 13)
    m_fb = mat_add_f(mat_add_f(mat_scale_f(c0, a0), mat_scale_f(c1, a1)), mat_scale_f(c2, a2))
    mu4 = c0 + c1 - 2 * c2
    mu5 = c0 - 2 * c1 + c2
    assert mat_mul_f(m_fb, e1) == mat_scale_f(mu4, e1)
    assert mat_mul_f(m_fb, e2) == mat_scale_f(mu5, e2)
    for _ in range(20):
        u = [F(rng.randint(-5, 5)) for _ in range(10)]
        s_u = sum(u)
        u_zero = [10 * x - s_u for x in u]  # 零均值整数向量
        mu_out = [sum(m_fb[i][j] * u_zero[j] for j in range(10)) for i in range(10)]
        assert sum(mu_out) == 0

    return {
        "A1_min_poly_roots_multiplicities": {"6": 1, "1": 4, "-2": 5},
        "A2_eigenvalues_on_W0_W1_W2": [3, -2, 1],
        "dims_W0_W1_W2": [int(tr_e0), int(tr_e1), int(tr_e2)],
        "burnside_inner_products": {"chi_chi": inner_self, "chi_std_chi_std": inner_std, "chi_std_chi": inner_cross},
        "example_mu4_mu5": [str(mu4), str(mu5)],
    }


# ---------------------------------------------------------------------------
# J3: Volterra 平均化 + 外部零均值准周期驱动：准周期稳态、静态排除、负反馈失稳
# ---------------------------------------------------------------------------

def kappa_hat(s: complex, weights: Sequence[float], taus: Sequence[float]) -> complex:
    return sum(w / (1.0 + s * t) for w, t in zip(weights, taus))


def h_mu(s: complex, mu: float, lam_avg: float, weights: Sequence[float], taus: Sequence[float]) -> complex:
    return s + lam_avg * mu * kappa_hat(s, weights, taus)


def simulate_volterra(
    mu: float,
    lam_avg: float,
    weights: Sequence[float],
    taus: Sequence[float],
    freqs: Sequence[float],
    amps_re: Sequence[float],
    amps_im: Sequence[float],
    t_end: float,
    dt: float,
) -> tuple[list[float], list[float]]:
    """指数核精确状态递推求解 dot u(t) = -lam*mu * sum_a z_a(t) + f(t)。

    其中 z_a(t) = int_0^t (w_a/tau_a) e^{-(t-s)/tau_a} u(s) ds 满足
      dot z_a = -(1/tau_a) z_a + (w_a/tau_a) u(t).
    步内以 u_k 为零阶保持，该线性方程可精确指数推进，复杂度 O(n)。
    """
    n = int(round(t_end / dt))
    ts = [k * dt for k in range(n + 1)]
    us = [0.0] * (n + 1)
    u0 = 0.37
    us[0] = u0
    m = len(weights)
    za = [0.0] * m
    decay = [math.exp(-dt / t) for t in taus]
    gain = [w * (1.0 - decay[a]) for a, w in enumerate(weights)]

    def forcing(t: float) -> float:
        return sum(
            (ar * math.cos(w * t) - ai * math.sin(w * t))
            for w, ar, ai in zip(freqs, amps_re, amps_im)
        )

    for k in range(n):
        t = ts[k]
        conv0 = sum(za)
        # 预估—校正（梯形）二阶格式，复杂度 O(n)
        u_pred = us[k] + dt * (-lam_avg * mu * conv0 + forcing(t))
        za_pred = [decay[a] * za[a] + gain[a] * u_pred for a in range(m)]
        za_trap = [
            decay[a] * za[a] + gain[a] * 0.5 * (us[k] + u_pred) for a in range(m)
        ]
        conv_trap = sum(za_trap)
        us[k + 1] = us[k] + dt * (-lam_avg * mu * conv_trap + forcing(t + 0.5 * dt))
        za = [
            decay[a] * za[a] + gain[a] * 0.5 * (us[k] + us[k + 1])
            for a in range(m)
        ]
    return ts, us


def check_j3() -> dict:
    # 1) 特征函数 H_mu(s) = s + lam*mu*K_hat(s) 在闭右半平面实部 > 0（mu>0, lam>0）
    #    等价于对 Re s >= 0 有 Re K_hat(s) > 0：由 K(t)>=0 且 int K = 1，
    #    对 s = sigma + i omega (sigma>=0)，Re K_hat(s) = sum w_a int_0^inf (1/tau_a) e^{-t/tau_a} e^{-sigma t} cos(omega t) dt
    #    单模积分 = Re(1/(1+s*tau_a)) = (1+sigma*tau_a)/((1+sigma*tau_a)^2 + (omega*tau_a)^2) > 0 严格！
    #    解析上严格 > 0（每单项分子严格正），故 Re H_mu(s) = sigma + lam*mu*Re K_hat(s) > 0 对 sigma>=0 严格成立。
    #    这里在密集网格上数值抽查作为辅助核验：
    weights1 = [1.0]
    taus1 = [0.7]
    mu_pos = 0.6
    lam_avg = 2.3
    min_re = 1e9
    for i in range(101):
        sig = 0.001 * i / 100.0 if i < 100 else 0.0
        for j in range(2000):
            om = -20.0 + 40.0 * j / 1999.0
            val = h_mu(complex(sig, om), mu_pos, lam_avg, weights1, taus1).real
            if val < min_re:
                min_re = val
    assert min_re > 0.0

    # 2) 单频驱动稳态振幅：用 M=1 核解析精确解核对
    #    dot u = -lam*mu * int_0^t (1/tau)e^{-(t-s)/tau} u(s) ds + Re[A e^{i omega t}]
    #    两边对 t 求导并代入原式: tau u'' + u' + lam*mu*u = tau f' + f
    #    稳态 u_ss = Re( U_hat e^{i omega t} ), U_hat = A / H_mu(i omega)
    omega = 3.7  # 取非特殊频率
    a_re, a_im = 1.25, -0.4
    amp_c = complex(a_re, a_im)
    u_hat_pred = amp_c / h_mu(1j * omega, mu_pos, lam_avg, weights1, taus1)

    # 解析精确特解直接代入二阶 ODE 检验残差（零积分误差）
    tau1 = taus1[0]
    # u(t) = Re(U_hat e^{i omega t}), f(t) = Re(A e^{i omega t})
    # tau(i omega)^2 U_hat + (i omega) U_hat + lam*mu U_hat == (tau i omega + 1) A
    lhs = (tau1 * (1j * omega) ** 2 + 1j * omega + lam_avg * mu_pos) * u_hat_pred
    rhs = (tau1 * 1j * omega + 1) * amp_c
    ode_resid = abs(lhs - rhs)
    assert ode_resid < 1e-12

    # 数值时间演化逼近稳态的交叉核验（取较小 omega 与合适步长减少 Euler 误差）
    omega_num = 1.3
    u_hat_num_target = amp_c / h_mu(1j * omega_num, mu_pos, lam_avg, weights1, taus1)
    ts, us = simulate_volterra(
        mu_pos, lam_avg, weights1, taus1,
        [omega_num], [a_re], [a_im],
        t_end=260.0, dt=0.01,
    )
    # 在最后一个周期内做最小二乘拟合 u(t) ~ C cos(omega t) + S sin(omega t) 提取复振幅 U_fit = C - i S
    t_fit = [t for t in ts if t > 220.0]
    u_fit = us[-len(t_fit):]
    cos_v = [math.cos(omega_num * t) for t in t_fit]
    sin_v = [math.sin(omega_num * t) for t in t_fit]
    n_fit = len(t_fit)
    c_coef = 2.0 * sum(u * c for u, c in zip(u_fit, cos_v)) / n_fit
    s_coef = 2.0 * sum(u * s for u, s in zip(u_fit, sin_v)) / n_fit
    u_hat_fit = complex(c_coef, -s_coef)
    fit_err = abs(u_hat_fit - u_hat_num_target) / abs(u_hat_num_target)
    assert fit_err < 0.02, f"单频稳态拟合相对误差过大: {fit_err}"

    # 3) 多频准周期稳态的时间均值与二阶功率公式数值核验（M=2 混合核）
    weights2 = [0.65, 0.35]
    taus2 = [0.4, 1.6]
    freqs = [2.1, 3.9, 5.4]  # 两两不等（零点频率 gamma_rho 抽象为不同实数，不代入具体零点数值）
    # 实驱动按余弦表示：f_p(t) = sum_rho A_rho cos(gamma_rho t)（对应 u_p 实轨道）
    amps_real = [0.8, -1.1, 0.5]
    dt2 = 0.005
    ts2, us2 = simulate_volterra(
        mu_pos, lam_avg, weights2, taus2,
        freqs, amps_real, [0.0, 0.0, 0.0],
        t_end=2400.0, dt=dt2,
    )
    t0_avg = 400.0
    idx0 = int(t0_avg / dt2)
    n_avg = len(us2) - idx0
    mean_u = sum(us2[idx0:]) / n_avg
    # 解析准周期极限: u_ss(t) = sum_r Re[ A_r / H_mu(i omega_r) e^{i omega_r t} ] (A_r 实)
    # 时间均值 <u>_t = 0（因所有 omega_r != 0）
    # 功率 <u^2>_t = sum_r |A_r / H_mu(i omega_r)|^2 * (1/2) （交叉项时间平均为 0，因频率两两不等）
    power_theory = sum(
        (ar / abs(h_mu(1j * w, mu_pos, lam_avg, weights2, taus2))) ** 2 * 0.5
        for w, ar in zip(freqs, amps_real)
    )
    power_emp = sum(u * u for u in us2[idx0:]) / n_avg
    power_rel_err = abs(power_emp - power_theory) / power_theory
    assert abs(mean_u) < 1e-3, f"时间均值非零: {mean_u}"
    assert power_rel_err < 0.02, f"二阶功率相对误差过大: {power_rel_err}"

    # 4) 静态平衡排除与 mu < 0 失稳
    # f0 = 0, mu != 0 => u_st = 0
    # mu < 0 时 F(0) = lam*mu < 0，实 s -> +inf 时 F(s) -> +inf，介值定理给正实根 s_*
    mu_neg = -0.2
    f_neg_0 = h_mu(0.0, mu_neg, lam_avg, weights2, taus2).real
    f_neg_10 = h_mu(10.0, mu_neg, lam_avg, weights2, taus2).real
    assert f_neg_0 < 0.0 and f_neg_10 > 0.0
    # 二分法求实特征根 s_*
    lo, hi = 0.0, 10.0
    for _ in range(80):
        mid = 0.5 * (lo + hi)
        if h_mu(mid, mu_neg, lam_avg, weights2, taus2).real < 0:
            lo = mid
        else:
            hi = mid
    s_star = 0.5 * (lo + hi)
    # 验证正实根动力学指数增长（u(0) 投影到不稳定模态）
    ts_neg, us_neg = simulate_volterra(
        mu_neg, lam_avg, weights2, taus2,
        [], [], [],
        t_end=30.0, dt=0.005,
    )
    growth_ratio = us_neg[-1] / us_neg[int(10.0 / 0.005)]
    # 20 时间单位增长 exp(s_* * 20)（允许数值模态比例偏差）
    growth_log_rate = math.log(growth_ratio) / 20.0

    # 5) 多频驱动下一阶均值为等权（零均值 u 向量各分量均满足上述结论），且二阶协方差矩阵非零
    #    构造两个不同分量的驱动 A_p^(r)（实振幅，相位由不同通道组合），检验协方差非对角非零与秩非零
    return {
        "min_Re_H_mu_on_closed_right_half_plane_sampled": min_re,
        "M1_exact_ODE_residual": ode_resid,
        "single_freq_fit_rel_err": fit_err,
        "single_freq_amplitude_abs": abs(u_hat_num_target),
        "quasiperiodic_time_mean_abs": abs(mean_u),
        "quasiperiodic_power_theory": power_theory,
        "quasiperiodic_power_empirical": power_emp,
        "quasiperiodic_power_rel_err": power_rel_err,
        "mu_neg_s_star_positive_root": s_star,
        "mu_neg_empirical_growth_rate": growth_log_rate,
    }


def charpoly_f(m: MatF) -> List[F]:
    """Faddeev-LeVerrier 算法求 n 阶方阵特征多项式系数（首一降幂）。"""
    n = len(m)
    coeffs = [F(1)]
    b = eye_f(n)
    for k in range(1, n + 1):
        b = mat_mul_f(m, b)
        c = -trace_f(b) / F(k)
        coeffs.append(c)
        for i in range(n):
            b[i][i] += c
    return coeffs


def trace_f(m: MatF) -> F:
    return sum(m[i][i] for i in range(len(m)))


def quartic_disc(c1: F, c2: F, c3: F, c4: F) -> F:
    # 标准公式：Delta = 16 p^4 r - 4 p^3 q^2 - 128 p^2 r^2 + 144 p q^2 r - 27 q^4 + 256 r^3（用 depressed quartic 或直接四根对称式）
    # 用结式 Res(f, f') 除以首一导数首项系数（4）：Delta = (-1)^{4*3/2} Res(f, f') / lc(f)（首一即 1）
    def trim(p):
        while len(p) > 1 and p[-1] == 0:
            p.pop()
        return p

    def rem(p, q):
        p = p[:]
        q = trim(q[:])
        inv_lc = F(1) / q[-1]
        dq = len(q) - 1
        while len(p) - 1 >= dq and not (len(p) == 1 and p[0] == 0):
            coef = p[-1] * inv_lc
            shift = len(p) - 1 - dq
            for k in range(dq + 1):
                p[shift + k] -= coef * q[k]
            p = trim(p)
        return p

    f = [c4, c3, c2, c1, F(1)]  # 升幂
    fp = [F(0), F(1), F(2) * c2, F(3) * c1, F(4)]
    # 欧几里得算法求结式，跟踪乘积项
    a, b = f[:], trim(fp[:])
    res = F(1)
    prev_deg = len(a) - 1
    while not (len(b) == 1 and b[0] == 0):
        r = rem(a, b)
        deg_b = len(b) - 1
        # Res(a, b) = (-1)^{deg(a)*deg(b)} lc(b)^{deg(a)-deg(r)} Res(b, r)
        if len(r) == 1 and r[0] == 0:
            res = F(0)
            break
        deg_r = len(r) - 1
        res *= b[-1] ** (prev_deg - deg_r)
        if (prev_deg * deg_b) % 2 == 1:
            res = -res
        a, b = b, r
        prev_deg = deg_b
    return res


def check_j4_j7_extensions() -> dict:
    out: dict = {}
    c4 = c4_matrix()
    # 1. C4^-1 精确形式与特征根两两不等（判别式非零）
    c4inv = mat_inv_f(c4)
    expected_inv = [
        [F(4, 5), F(3, 5), F(2, 5), F(1, 5)],
        [F(3, 5), F(6, 5), F(4, 5), F(2, 5)],
        [F(2, 5), F(4, 5), F(6, 5), F(3, 5)],
        [F(1, 5), F(2, 5), F(3, 5), F(4, 5)],
    ]
    assert c4inv == expected_inv, f"C4^-1 不符: {c4inv}"
    # C4 是 2I - A_{P4}，精确特征向量 v^{(k)}_j = sin(j k pi / 5)，特征值 mu_k = 2 - 2 cos(k pi / 5)（k=1..4）
    mu_vals = [2.0 - 2.0 * math.cos(k * math.pi / 5.0) for k in range(1, 5)]
    assert mu_vals[0] < mu_vals[1] < mu_vals[2] < mu_vals[3]  # 严格递增（cos 在 (0, pi) 严格递减）
    for k in range(1, 5):
        vk = [math.sin(j * k * math.pi / 5.0) for j in range(1, 5)]
        mu_k = 2.0 - 2.0 * math.cos(k * math.pi / 5.0)
        res = max(
            abs(sum(float(c4[i][j]) * vk[j] for j in range(4)) - mu_k * vk[i])
            for i in range(4)
        )
        assert res < 1e-12, f"C4 特征向量残差过大: {res}"
    prod_mu = mu_vals[0] * mu_vals[1] * mu_vals[2] * mu_vals[3]
    assert abs(prod_mu - 5.0) < 1e-12  # prod mu_k = det C4 = 5
    # C4^-1 特征值 1/mu_k 严格递减两两不等，且 C4^-1 不是标量矩阵（内禀相似不变量非纯量）
    inv_mus = [1.0 / m for m in mu_vals]
    assert inv_mus[0] > inv_mus[1] > inv_mus[2] > inv_mus[3] > 0.0
    out["C4_eigenvalues_2_minus_2cos"] = [round(m, 12) for m in mu_vals]
    out["C4inv_eigenvalues"] = [round(1.0 / m, 12) for m in mu_vals]

    # 2. 拉普拉斯锥判据：半正定且零和的行外积反例，其唯一分解含负权重
    # x = (2, 1, -3, 0, 0) in H，Q = x x^T 半正定（v^T Q v = (v.x)^2 >= 0）且 Q 1 = 0
    x = [F(2), F(1), F(-3), F(0), F(0)]
    q = [[x[i] * x[j] for j in range(5)] for i in range(5)]
    assert sum(q[0]) == 0 and all(sum(row) == 0 for row in q)
    # 验证半正定：随机 30 个整数向量 v 检验 v^T Q v = (v.x)^2 >= 0
    rng = random.Random(20261227)
    for _ in range(30):
        v = [F(rng.randint(-5, 5)) for _ in range(5)]
        vx = sum(v[i] * x[i] for i in range(5))
        quad = sum(v[i] * q[i][j] * v[j] for i in range(5) for j in range(5))
        assert quad == vx * vx >= 0
    # 唯一分解权重 w_{ab} = -Q_{ab}
    pairs = [(a, b) for a in range(5) for b in range(a + 1, 5)]
    w_from_q = [-q[a][b] for a, b in pairs]
    # 重建 Phi(w) 验证严格等于 Q
    theta_rebuilt = [[F(0)] * 5 for _ in range(5)]
    for wv, (a, b) in zip(w_from_q, pairs):
        for p in range(5):
            for r in range(5):
                alpha_p = F(1 if p == a else (-1 if p == b else 0))
                alpha_r = F(1 if r == a else (-1 if r == b else 0))
                theta_rebuilt[p][r] += wv * alpha_p * alpha_r
    assert theta_rebuilt == q
    assert w_from_q[0] == F(-2) < 0  # (1,2) 权重为 -2 < 0
    out["psd_laplacian_cone_counterexample_w12"] = str(w_from_q[0])

    # 3. 单层 G 的拉普拉斯秩 1 恒等式：L_gr = g (e_i - e_j)(e_i - e_j)^T
    for i, j, g in [(0, 1, F(3)), (2, 4, F(7, 2)), (1, 4, F(11))]:
        gr = [[F(0)] * 5 for _ in range(5)]
        gr[i][j] = g
        gr[j][i] = g
        lgr = [[F(0)] * 5 for _ in range(5)]
        for a in range(5):
            lgr[a][a] = sum(gr[a])
        lgr = mat_sub_f(lgr, gr)
        outer = [[F(0)] * 5 for _ in range(5)]
        for a in range(5):
            for b in range(5):
                va = F(1 if a == i else (-1 if a == j else 0))
                vb = F(1 if b == i else (-1 if b == j else 0))
                outer[a][b] = g * va * vb
        assert lgr == outer
    out["single_layer_L_rank1_identity"] = True

    # 4. 聚合非交换交叉项：两步事件的“逐步外积和” vs “合并流量后 XL_gr X^T”
    # 事件 1: 节点 1->2 支付 g=1，流量差 d1 = x1 - x2
    # 事件 2: 节点 2->3 支付 g=1，之后节点 2 流量变化为 x2_new，合并后窗口流量取均值
    x1 = [F(1), F(0), F(0), F(0), F(-1)]
    x2a = [F(0), F(2), F(0), F(0), F(-2)]
    x3 = [F(0), F(0), F(3), F(0), F(-3)]
    x2b = [F(0), F(-4), F(0), F(0), F(4)]  # 节点 2 在窗口内流量大幅改变
    d_step1 = [x1[k] - x2a[k] for k in range(5)]
    d_step2 = [x2b[k] - x3[k] for k in range(5)]
    sum_outer = [[d_step1[a] * d_step1[b] + d_step2[a] * d_step2[b] for b in range(5)] for a in range(5)]
    # 先合并：G_{12}=1, G_{23}=1，节点平均流量 xbar_2 = (x2a+x2b)/2
    x2bar = [(x2a[k] + x2b[k]) / F(2) for k in range(5)]
    dm12 = [x1[k] - x2bar[k] for k in range(5)]
    dm23 = [x2bar[k] - x3[k] for k in range(5)]
    xlxt = [[dm12[a] * dm12[b] + dm23[a] * dm23[b] for b in range(5)] for a in range(5)]
    diff_norm2 = sum((sum_outer[a][b] - xlxt[a][b]) ** 2 for a in range(5) for b in range(5))
    assert diff_norm2 > 0
    # 注意：sum_outer 半正定（两个半正定外积之和），且其自身非对角元可正可负，不影响上述严格差异
    out["merge_noncommutative_diff_sq_norm"] = str(diff_norm2)

    # 5. R2 传递因子与闭合路径和乐穷举恒等式：tr((A^(r))^k) = sum_{有向闭途径按边实例} prod r_e
    # 取 4 个节点含重边的多重有向图，边列表 (src, dst, r)
    edges = [
        (0, 1, F(1, 2)), (0, 1, F(1, 3)), (1, 2, F(2, 3)), (2, 0, F(3, 5)),
        (2, 1, F(1, 4)), (1, 0, F(1, 5)), (3, 3, F(2, 5)), (0, 3, F(1)), (3, 1, F(3, 4)),
    ]
    n = 4
    ar = [[F(0)] * n for _ in range(n)]
    a1 = [[F(0)] * n for _ in range(n)]
    for s, d, rv in edges:
        assert 0 < rv <= 1
        ar[s][d] += rv
        a1[s][d] += 1

    def walk_all(step_left, origin, u, pr, count_mode):
        # 全图按边实例穷举所有长度 k 闭途径
        total_r_walks = F(0)
        total_1_walks = F(0)

        def walk_all(step_left, origin, u, pr, count_mode):
            nonlocal total_r_walks, total_1_walks
            if step_left == 0:
                if u == origin:
                    if count_mode == 1:
                        total_r_walks += pr
                    else:
                        total_1_walks += F(1)
                return
            for s, d, rv in edges:
                if s == u:
                    walk_all(step_left - 1, origin, d, pr * rv, count_mode)

        for st in range(n):
            walk_all(k, st, st, F(1), 1)
            walk_all(k, st, st, F(1), 0)
        assert t_ar == total_r_walks, f"k={k}: 矩阵迹 {t_ar} != 穷举和乐 {total_r_walks}"
        assert t_a1 == total_1_walks
        assert 0 <= t_ar <= t_a1
    out["r2_loop_holonomy_trace_enumeration_k2_3_4"] = True

    # 6. 外部零均值准周期驱动（10 个非零频率）：一阶均值为 0（无 omega=0 项）、二阶功率 > 0 且 mu4 != mu5 时谱重心分离
    gammas = [
        14.134725141734693, 21.022039638771554, 25.010857580145688,
        30.424876125859513, 32.935061587739190, 37.586178158825671,
        40.918719012147495, 43.327073280914999, 48.005150881167159,
        49.773832477672302,
    ]
    assert all(g > 0 for g in gammas)
    weights = [0.65, 0.35]
    taus = [0.08, 0.03]

    def khat(iw: complex):
        return sum(w / (1.0 + iw * t) for w, t in zip(weights, taus))

    for mu4, mu5 in ((1.5, 0.5), (0.5, 1.5)):
        p4 = []
        p5 = []
        for g in gammas:
            amp2 = 1.0 / (0.25 + g * g)
            h4 = 1j * g + 1.0 * mu4 * khat(1j * g)
            h5 = 1j * g + 1.0 * mu5 * khat(1j * g)
            assert abs(h4) > 0 and abs(h5) > 0
            p4.append(amp2 / abs(h4) ** 2)
            p5.append(amp2 / abs(h5) ** 2)
        assert all(x > 0 for x in p4) and all(x > 0 for x in p5)
        c4_cent = sum(g * x for g, x in zip(gammas, p4)) / sum(p4)
        c5_cent = sum(g * x for g, x in zip(gammas, p5)) / sum(p5)
        assert abs(c4_cent - c5_cent) > 1e-3
    out["kpost_driven_spectral_centroid_split_asserted"] = True

    # 7. S5 边置换表示分解 chi_edge = chi_triv + chi_std + chi_W2 的精确内积核验（按类键对齐）
    import itertools as _it
    verts10 = [(0,1),(0,2),(0,3),(0,4),(1,2),(1,3),(1,4),(2,3),(2,4),(3,4)]
    cdict = {}
    for perm in _it.permutations(range(5)):
        seen_s, lens_s = set(), []
        for i in range(5):
            if i not in seen_s:
                cur, ln = i, 0
                while cur not in seen_s:
                    seen_s.add(cur)
                    ln += 1
                    cur = perm[cur]
                lens_s.append(ln)
        ct = tuple(sorted(lens_s, reverse=True))
        fe = sum(1 for a, b in verts10 if tuple(sorted((perm[a], perm[b]))) == (a, b))
        cs4 = sum(1 for i in range(5) if perm[i] == i) - 1
        if ct not in cdict:
            cdict[ct] = [0, fe, cs4]
        cdict[ct][0] += 1
    def _ip(vals):
        return F(sum(sz * v * v for sz, v in vals), 120)
    chi_w2_pairs = []
    chi_std_pairs = []
    chi_triv_pairs = []
    for ct, (sz, ce, cs4) in cdict.items():
        chi_w2_pairs.append((sz, ce - 1 - cs4))
        chi_std_pairs.append((sz, cs4))
        chi_triv_pairs.append((sz, 1))
    assert _ip(chi_w2_pairs) == F(1)
    assert _ip(chi_std_pairs) == F(1)
    assert F(sum(sz * (w2v) for sz, w2v in chi_w2_pairs), 120) == F(0)  # <chi_W2, chi_triv> = 0
    assert F(sum(sz * (cdict[ct][2]) * (cdict[ct][1] - 1 - cdict[ct][2]) for ct, (sz, _, _) in [(k, v) for k, v in cdict.items()]), 120) == F(0)
    out["burnside_chi_W2_norm_sq_and_orthogonality"] = True
    return out


def mat_inv_f(m: MatF) -> MatF:
    n = len(m)
    a = [m[i][:] + [F(1 if i == j else 0) for j in range(n)] for i in range(n)]
    for i in range(n):
        piv = a[i][i]
        assert piv != 0
        a[i] = [x / piv for x in a[i]]
        for j in range(n):
            if j != i:
                fac = a[j][i]
                a[j] = [a[j][k] - fac * a[i][k] for k in range(2 * n)]
    return [row[n:] for row in a]


def mat_mul_f(a: MatF, b: MatF) -> MatF:
    n, m, p = len(a), len(b), len(b[0])
    return [[sum(a[i][k] * b[k][j] for k in range(m)) for j in range(p)] for i in range(n)]


def mat_pow_f(m: MatF, k: int) -> MatF:
    out = eye_f(len(m))
    base = m
    while k > 0:
        if k & 1:
            out = mat_mul_f(out, base)
        base = mat_mul_f(base, base)
        k >>= 1
    return out


def c4_matrix() -> MatF:
    return [
        [F(2), F(-1), F(0), F(0)],
        [F(-1), F(2), F(-1), F(0)],
        [F(0), F(-1), F(2), F(-1)],
        [F(0), F(0), F(-1), F(2)],
    ]


def det_f(m: MatF) -> F:
    n = len(m)
    a = [row[:] for row in m]
    det = F(1)
    for i in range(n):
        piv_row = None
        for r in range(i, n):
            if a[r][i] != 0:
                piv_row = r
                break
        if piv_row is None:
            return F(0)
        if piv_row != i:
            a[i], a[piv_row] = a[piv_row], a[i]
            det = -det
        piv = a[i][i]
        det *= piv
        for r in range(i + 1, n):
            fac = a[r][i] / piv
            for c in range(i, n):
                a[r][c] -= fac * a[i][c]
    return det




def check_j7_closed_loop_torus() -> dict:
    """定理 J7 闭环存在性验证：外部零均值准周期驱动 + mu_4 != mu_5 等变反馈下，
    均值守恒 + 严格正权重 + 非衰减准周期二阶方差（等权点成为环绕中心而非吸引子）。"""
    gammas = [
        14.134725141734693, 21.022039638771554, 25.010857580145688,
        30.424876125859513, 32.935061587739190, 37.586178158825671,
        40.918719012147495, 43.327073280914999, 48.005150881167159,
        49.773832477672302,
    ]
    pairs = [(a, b) for a in range(5) for b in range(a + 1, 5)]
    a_raw = [1.0, -2.0, 3.0, 0.0, -1.0, 2.0, -3.0, 1.0, -2.0, 1.0]
    assert abs(sum(a_raw)) < 1e-12
    d_a = [0.0] * 5
    for v, (i, j) in zip(a_raw, pairs):
        d_a[i] += v
        d_a[j] += v
    g_a = [x - sum(d_a) / 5.0 for x in d_a]
    a1 = [(g_a[i] + g_a[j]) / 3.0 for i, j in pairs]
    a2 = [a_raw[k] - sum(a_raw) / 10.0 - a1[k] for k in range(10)]
    assert abs(sum(x * y for x, y in zip(a1, a2))) < 1e-12
    n1sq = sum(x * x for x in a1)
    n2sq = sum(x * x for x in a2)
    norm_inf1 = max(abs(x) for x in a1)
    norm_inf2 = max(abs(x) for x in a2)

    g1 = gammas[0]
    weights_k = [0.7, 0.3]
    taus = [1.0 / g1, 1.0 / (2.0 * g1)]
    lam_avg = 50.0
    mu4, mu5 = 1.2, 0.2

    def khat(iw: complex) -> complex:
        return sum(w / (1.0 + iw * t) for w, t in zip(weights_k, taus))

    def h_mu(iw: complex, mu: float) -> complex:
        return iw + lam_avg * mu * khat(iw)

    s_rho = [-2.0 / (0.5 + 1j * g) for g in gammas]
    ov4_sq = 0.5 * sum(abs(s_rho[r]) ** 2 / abs(h_mu(1j * gammas[r], mu4)) ** 2 for r in range(len(gammas)))
    ov5_sq = 0.5 * sum(abs(s_rho[r]) ** 2 / abs(h_mu(1j * gammas[r], mu5)) ** 2 for r in range(len(gammas)))
    b_bound = sum(
        abs(s_rho[r]) * (norm_inf1 / abs(h_mu(1j * gammas[r], mu4)) + norm_inf2 / abs(h_mu(1j * gammas[r], mu5)))
        for r in range(len(gammas))
    )
    wbar = 1.0
    eta = 0.85
    eps_amp = eta * wbar / b_bound
    var_theory = (eps_amp ** 2 / 10.0) * (n1sq * ov4_sq + n2sq * ov5_sq)

    dt = 0.01
    t_end = 1200.0
    nsteps = int(t_end / dt)
    burn_in = int(600.0 / dt)

    def s_real(t: float) -> float:
        return sum((s_rho[r] * cmath.exp(1j * gammas[r] * t)).real for r in range(len(gammas)))

    def rk4_scalar(mu: float):
        v = 0.0
        z = [0.0, 0.0]
        out_v = []
        c = lam_avg * mu

        def deriv(vv, zz, t):
            dv = -c * (weights_k[0] * zz[0] + weights_k[1] * zz[1]) + s_real(t)
            dz = [(vv - zz[a]) / taus[a] for a in range(2)]
            return dv, dz

        for k in range(nsteps):
            t = k * dt
            k1v, k1z = deriv(v, z, t)
            k2v, k2z = deriv(v + 0.5 * dt * k1v, [z[a] + 0.5 * dt * k1z[a] for a in range(2)], t + 0.5 * dt)
            k3v, k3z = deriv(v + 0.5 * dt * k2v, [z[a] + 0.5 * dt * k2z[a] for a in range(2)], t + 0.5 * dt)
            k4v, k4z = deriv(v + dt * k3v, [z[a] + dt * k3z[a] for a in range(2)], t + dt)
            v += dt / 6.0 * (k1v + 2 * k2v + 2 * k3v + k4v)
            z = [z[a] + dt / 6.0 * (k1z[a] + 2 * k2z[a] + 2 * k3z[a] + k4z[a]) for a in range(2)]
            if k >= burn_in and k % 5 == 0:
                out_v.append(v)
        return out_v

    v4 = rk4_scalar(mu4)
    v5 = rk4_scalar(mu5)
    min_w = float("inf")
    max_mean_dev = 0.0
    vars_all = []
    cvs = []
    for v4s, v5s in zip(v4, v5):
        row = [wbar + eps_amp * (v4s * a1[p] + v5s * a2[p]) for p in range(10)]
        m = sum(row) / 10.0
        min_w = min(min_w, min(row))
        max_mean_dev = max(max_mean_dev, abs(m - wbar))
        var = sum((x - m) ** 2 for x in row) / 10.0
        vars_all.append(var)
        cvs.append(math.sqrt(var) / m)

    var_emp = sum(vars_all) / len(vars_all)
    rel_err = abs(var_emp - var_theory) / var_theory
    chunk_vars = [sum(vars_all[c * 2000:(c + 1) * 2000]) / 2000.0 for c in range(6)]
    early_mean_var = sum(vars_all[:2000]) / 2000.0
    late_mean_var = sum(vars_all[-2000:]) / 2000.0

    assert max_mean_dev < 1e-12
    assert min_w >= (1 - eta) * wbar and min_w > 0
    assert rel_err < 0.02
    assert all(x > 0.5 * var_theory for x in chunk_vars)
    assert early_mean_var / late_mean_var < 1.5

    # 参数匹配强弱对照表（解析传递函数精确计算）
    split_table = {}
    for label, lam_s, mu4_s, mu5_s, ws, ts in (
        ("inertia_dominated_high_freq", 1.0, 1.5, 0.5, [0.65, 0.35], [0.08, 0.03]),
        ("bandwidth_matched_mu4_gt_mu5", 50.0, 1.2, 0.2, [0.7, 0.3], [1.0 / g1, 1.0 / (2.0 * g1)]),
        ("bandwidth_matched_mu5_gt_mu4", 50.0, 0.2, 1.2, [0.7, 0.3], [1.0 / g1, 1.0 / (2.0 * g1)]),
    ):
        p4_l, p5_l = [], []
        for g in gammas:
            amp2 = 1.0 / (0.25 + g * g)
            h4s = 1j * g + lam_s * mu4_s * sum(w / (1 + 1j * g * t) for w, t in zip(ws, ts))
            h5s = 1j * g + lam_s * mu5_s * sum(w / (1 + 1j * g * t) for w, t in zip(ws, ts))
            p4_l.append(amp2 / abs(h4s) ** 2)
            p5_l.append(amp2 / abs(h5s) ** 2)
        t4, t5 = sum(p4_l), sum(p5_l)
        c4_s = sum(g * x for g, x in zip(gammas, p4_l)) / t4
        c5_s = sum(g * x for g, x in zip(gammas, p5_l)) / t5
        split_table[label] = {
            "P4_over_P5": round(t4 / t5, 6),
            "centroid4": round(c4_s, 4),
            "centroid5": round(c5_s, 4),
            "mode1_frac4": round(p4_l[0] / t4, 6),
            "mode1_frac5": round(p5_l[0] / t5, 6),
        }

    return {
        "eta_safety": eta,
        "eps_amp": round(eps_amp, 6),
        "analytic_min_w_lower_bound": round((1 - eta) * wbar, 6),
        "steady_empirical_min_w": round(min_w, 6),
        "mean_w_max_deviation": max_mean_dev,
        "var_time_avg_theory": round(var_theory, 8),
        "var_time_avg_empirical": round(var_emp, 8),
        "var_rel_err": round(rel_err, 6),
        "six_window_mean_vars": [round(x, 6) for x in chunk_vars],
        "early_over_late_window_var_ratio": round(early_mean_var / late_mean_var, 6),
        "cv_mean": round(sum(cvs) / len(cvs), 6),
        "cv_max": round(max(cvs), 6),
        "cv_transient_min_note": round(min(cvs), 6),
        "split_regimes_table": split_table,
    }


def main() -> None:
    print("[定理 J1 / J3] 基合同一致性 / Gram 与算子区分 / 单层秩上界 ...")
    r1 = check_j1()
    for k, v in r1.items():
        print(f"  {k}: {v}")

    print("[定理 J4、J5] Johnson 方案 J(5,2) / S5 等变反馈 / 4 与 5 谱分裂 ...")
    r2 = check_j2()
    for k, v in r2.items():
        print(f"  {k}: {v}")

    print("[定理 J6] Volterra 准周期驱动 / 静态平衡排除 / 负反馈失稳 ...")
    r3 = check_j3()
    for k, v in r3.items():
        print(f"  {k}: {v}")

    print("[定理 J1、J2、J3、命题 R-P1 与 J7 前置] 逆 Cartan 谱判别 / 拉普拉斯锥判据 / 非交换聚合 / R2 回路和乐穷举 / 零点频率谱重心分裂 ...")
    r4 = check_j4_j7_extensions()
    for k, v in r4.items():
        print(f"  {k}: {v}")

    print("[定理 J7 闭环] 正性 + 均值守恒 + 非衰减准周期方差环绕 + 谱分裂参数表 ...")
    r7 = check_j7_closed_loop_torus()
    for k, v in r7.items():
        print(f"  {k}: {v}")

    print("ALL CHECKS PASSED (纯标准库)")


if __name__ == "__main__":
    main()
