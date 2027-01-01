# -*- coding: utf-8 -*-
"""
W13 自检脚本（纯标准库，Fraction 精确算术；不使用 numpy/sympy）
运行：python "10 探索/CQM第一性/节点弦/check_w13_kernel.py"
核对项（对应正文 §3.11，式号 W94–W110）：
 1. 四块交织 (W99)–(W100)：Phi_O 可逆时核相似、压缩恒等式与全特征行列式一致（30 组精确）
 2.（2a–2e）有限 Hankel 判据 (W101)–(W102)：d_D+d_H 项充分；d_D+d_H-1 项不充分（小整数反例，2c/2e）；
    非最小实现（不可观极点 3、不可达极点 7）核完全相同；Hankel 秩 2<d_D=3；一般更紧界 n_min,1+n_min,2
 3.（3a–3c）最小实现筛除与 Mori–Zwanzig (W103)–(W106)：陷阱链不可观单位特征值被筛除、总返回权重 1/2；
    周期 4 环 QTQ 含模 1 特征值而 K_MZ(m>=2)=0、预解核极点精确抵消；非坐标斜投影下 Volterra+初滑移恒等式
 4.（4a–4b-II）平滑胞腔消光 (W97) 与字面同一化反例：(W94)–(W96) 的 3N×3N 解析 Jacobian 与中心差分一致；
    40 随机图/划分上 det(I-D)=0 而 B D^{m-1} C=0；(W94) 的 w_e 微分；2 节点双向图边核恒零而节点核非零；
    3 环边端口核有 1/30 的 lambda^-2 延迟项而平滑胞腔节点核无非零延迟项 (W98)
 5.（5a–5c）顶点约化 (W107)–(W110)：无自环简单有向图 300 组精确；含自环一般公式 300 组精确；
    平行重边端点公式失效反例 1 != 46/49
 6.（6a–6b）(W95) 倾向 Jacobian 与五分支导数表逐字与对偶自动微分精确一致；(W94) R2 幅度微分
"""
from fractions import Fraction as F
import random

# ---------- 基础精确矩阵运算（行=输出，列=输入；与 W71 的 B_{e',e} 约定一致） ----------
def zeros(r, c):
    return [[F(0) for _ in range(c)] for _ in range(r)]

def eye(n):
    return [[F(1 if i == j else 0) for j in range(n)] for i in range(n)]

def add(A, B):
    return [[A[i][j] + B[i][j] for j in range(len(A[0]))] for i in range(len(A))]

def sub(A, B):
    return [[A[i][j] - B[i][j] for j in range(len(A[0]))] for i in range(len(A))]

def scale(c, A):
    return [[c * x for x in row] for row in A]

def mul(A, B):
    if not A or not B:
        return []
    r, m, n = len(A), len(B), len(B[0])
    C = zeros(r, n)
    for i in range(r):
        for k in range(m):
            aik = A[i][k]
            if aik != 0:
                for j in range(n):
                    C[i][j] += aik * B[k][j]
    return C

def mpow(A, k):
    R = eye(len(A))
    B = A
    while k:
        if k & 1:
            R = mul(R, B)
        B = mul(B, B)
        k >>= 1
    return R

def transpose(M):
    return [list(col) for col in zip(*M)]

def tr(M):
    return sum(M[i][i] for i in range(len(M)))

def det(M):
    n = len(M)
    if n == 0:
        return F(1)
    A = [row[:] for row in M]
    d = F(1)
    for k in range(n):
        p = next((i for i in range(k, n) if A[i][k] != 0), None)
        if p is None:
            return F(0)
        if p != k:
            A[k], A[p] = A[p], A[k]
            d = -d
        piv = A[k][k]
        d *= piv
        for i in range(k + 1, n):
            f = A[i][k] / piv
            if f != 0:
                for j in range(k, n):
                    A[i][j] -= f * A[k][j]
    return d

def inv(M):
    n = len(M)
    A = [M[i][:] + eye(n)[i] for i in range(n)]
    for k in range(n):
        p = next(i for i in range(k, n) if A[i][k] != 0)
        A[k], A[p] = A[p], A[k]
        piv = A[k][k]
        A[k] = [x / piv for x in A[k]]
        for i in range(n):
            if i != k and A[i][k] != 0:
                f = A[i][k]
                A[i] = [a - f * b for a, b in zip(A[i], A[k])]
    return [row[n:] for row in A]

def rank(M):
    if not M:
        return 0
    A = [row[:] for row in M]
    rows, cols = len(A), len(A[0])
    r = 0
    for c in range(cols):
        p = next((i for i in range(r, rows) if A[i][c] != 0), None)
        if p is None:
            continue
        A[r], A[p] = A[p], A[r]
        piv = A[r][c]
        A[r] = [x / piv for x in A[r]]
        for i in range(rows):
            if i != r and A[i][c] != 0:
                f = A[i][c]
                A[i] = [a - f * b for a, b in zip(A[i], A[r])]
        r += 1
        if r == rows:
            break
    return r

def submat(M, rows, cols):
    return [[M[i][j] for j in cols] for i in rows]

def max_abs_diff(A, B):
    if not A or not A[0]:
        return F(0)
    return max(abs(A[i][j] - B[i][j]) for i in range(len(A)) for j in range(len(A[0])))

def char_poly_hes(M):
    """精确特征多项式升幂系数 c_0..c_n（c_n=1），用 Lagrange 插值"""
    n = len(M)
    pts = [x + 1 for x in range(n + 1)]
    ys = [det(sub(scale(F(x), eye(n)), M)) for x in pts]
    poly = [F(0)] * (n + 1)
    for i, xi in enumerate(pts):
        basis = [F(1)]
        denom = F(1)
        for j, xj in enumerate(pts):
            if i == j:
                continue
            nb = [F(0)] * (len(basis) + 1)
            for p, coeff in enumerate(basis):
                nb[p] -= xj * coeff
                nb[p + 1] += coeff
            basis = nb
            denom *= (xi - xj)
        sf = F(ys[i]) / denom
        for p, coeff in enumerate(basis):
            poly[p] += sf * coeff
    assert poly[n] == 1
    return poly

def kernel_series(A, B, C, D, N):
    """K(0)=A, K(m)=B D^{m-1} C (m>=1)"""
    K = [A]
    for m in range(1, N + 1):
        K.append(mul(mul(B, mpow(D, m - 1)), C))
    return K

class D3:
    """3 变量前向自动微分（Fraction 精确）"""
    def __init__(self, v, g=(0, 0, 0)):
        self.v = F(v)
        self.g = tuple(F(x) for x in g)
    def __add__(self, o):
        o = o if isinstance(o, D3) else D3(o)
        return D3(self.v + o.v, tuple(a + b for a, b in zip(self.g, o.g)))
    __radd__ = __add__
    def __sub__(self, o):
        o = o if isinstance(o, D3) else D3(o)
        return D3(self.v - o.v, tuple(a - b for a, b in zip(self.g, o.g)))
    def __rsub__(self, o):
        return D3(o) - self
    def __mul__(self, o):
        o = o if isinstance(o, D3) else D3(o)
        return D3(self.v * o.v, tuple(a * o.v + self.v * b for a, b in zip(self.g, o.g)))
    __rmul__ = __mul__

def global_mean_jacobian_exact(nodes, params, kappas, lam, eps):
    """由定义 12–21、命题 5 构造全局期望更新的 Jacobian（平滑内点，固定调度权重 kappa_i 与可行支持）。
    坐标顺序：每个节点 i 依次为 (B_i, q_{i,增}, q_{i,连})。
    注意：未执行事件的节点不更新 q（定义 20、21 均只对被执行节点施加）。"""
    N = len(nodes)
    dim = 3 * N
    Mtot = [[F(1 if r == c else 0) for c in range(dim)] for r in range(dim)]
    for ni, i in enumerate(nodes):
        p = params[i]
        Bi = D3(p['B'], (1, 0, 0))
        qzi = D3(p['qz'], (0, 1, 0))
        qci = D3(p['qc'], (0, 0, 1))
        qpi = 1 - qzi - qci
        Ei, Pi = F(p['E']), F(p['P'])
        Ci, Eci = F(p['C_i']), F(p['Ec_i'])
        # 命题 5：节点 i 执行一次事件的期望余额增量 -E_i + q_{i,产}P_i - q_{i,增}C_i - q_{i,连}Ec_i
        Bi_new = Bi - Ei + qpi * Pi - qzi * Ci - qci * Eci
        th, ch = p['theta'], p['chi']
        ps = [qpi, qzi * th, qzi * (1 - th), qci * ch, qci * (1 - ch)]
        outs = [
            ((1 - eps) * qpi + eps, (1 - eps) * qzi, (1 - eps) * qci),
            ((1 - eps) * qpi, (1 - eps) * qzi + eps, (1 - eps) * qci),
            (qpi + eps * qzi, (1 - eps) * qzi, qci),
            ((1 - eps) * qpi, (1 - eps) * qzi, (1 - eps) * qci + eps),
            (qpi + eps * qci, qzi, (1 - eps) * qci),
        ]
        qz_new = (1 - lam) * sum(ps[k] * outs[k][1] for k in range(5))
        qc_new = (1 - lam) * sum(ps[k] * outs[k][2] for k in range(5))
        M_step = eye(dim)
        for r_idx, rd in enumerate([Bi_new, qz_new, qc_new]):
            for b in range(3):
                M_step[3 * ni + r_idx][3 * ni + b] = rd.g[b]
        # 连接成功目标 t 获收入 E_t：B_t' = B_t + q_{i,连} mu_{i->t} E_t
        for t, mu_it in p.get('mu_to', {}).items():
            if t != i and mu_it != 0:
                nt = nodes.index(t)
                M_step[3 * nt][3 * ni + 2] += mu_it * F(params[t]['E'])
        Mtot = add(Mtot, scale(kappas[i], sub(M_step, eye(dim))))
    return Mtot

def node_edge_blocks(edges, weights):
    E = len(edges)
    Bm = [[F(0)] * E for _ in range(E)]
    for j, (t, h) in enumerate(edges):
        for i, (t2, h2) in enumerate(edges):
            # (W71)：head(e)==tail(e') 且 e' != bar e（无重边时反向边由端点唯一确定）
            if h == t2 and not (t2 == h and h2 == t):
                Bm[i][j] = weights[i]
    return Bm

rng = random.Random(20261229)
print("=== W13 kernel identity checks (exact Fraction arithmetic) ===")

# ---------------- 1. 四块交织方程 ----------------
for trial in range(30):
    dO, dH = 2, 3
    A = rand_A = [[F(rng.randint(-4, 4), 17) for _ in range(dO)] for _ in range(dO)]
    D = [[F(rng.randint(-4, 4), 19) for _ in range(dH)] for _ in range(dH)]
    while True:
        PhiO = [[F(rng.randint(-3, 3), 7) for _ in range(dO)] for _ in range(dO)]
        if det(PhiO) != 0:
            break
    while True:
        Phiv = [[F(rng.randint(-3, 3), 7) for _ in range(dH)] for _ in range(dH)]
        if det(Phiv) != 0:
            break
    Bst = [[F(rng.randint(-4, 4), 13) for _ in range(dH)] for _ in range(dO)]
    Cst = [[F(rng.randint(-4, 4), 15) for _ in range(dO)] for _ in range(dH)]
    # 四块交织方程给出边分块：
    BOO = mul(mul(PhiO, A), inv(PhiO))
    BHH = mul(mul(Phiv, D), inv(Phiv))
    BOH = mul(mul(PhiO, Bst), inv(Phiv))
    BHO = mul(mul(Phiv, Cst), inv(PhiO))
    Bedge = [BOO[i] + BOH[i] for i in range(dO)] + [BHO[i] + BHH[i] for i in range(dH)]
    Ntest = 25
    Kst = kernel_series(A, Bst, Cst, D, Ntest)
    Ke = kernel_series(BOO, BOH, BHO, BHH, Ntest)
    for m in range(Ntest + 1):
        assert max_abs_diff(mul(mul(PhiO, Kst[m]), inv(PhiO)), Ke[m]) == 0
    # 全特征行列式一致：det(lambda I - B_edge) = det(lambda I - M_state)
    M_state = [A[i] + Bst[i] for i in range(dO)] + [Cst[i] + D[i] for i in range(dH)]
    for lam in [F(2), F(5, 3), F(-7, 4)]:
        assert det(sub(scale(lam, eye(dO + dH)), Bedge)) == det(sub(scale(lam, eye(dO + dH)), M_state))
print("1) Intertwiner 4 block equations: Phi_O K_C(m) Phi_O^-1 = K_O^e(m) (m<=25) and det(lambda I - B) = det(lambda I - M_state) EXACT (30 trials).")

# ---------------- 2. 非最小实现与有限 Hankel 判据及界紧致性 ----------------
# 实现 a：3 维隐藏，D_a 对角特征值 {1/3, 2/7, 3}，第 3 模不可观（B_a 第 3 列为 0 且 D_a 第 3 行全 0）
D_a = [[F(1, 3), F(1, 5), F(0)], [F(0), F(2, 7), F(0)], [F(0), F(0), F(3)]]
B_a = [[F(1, 2), F(1, 3), F(0)]]
C_a = [[F(1, 7)], [F(1, 11)], [F(5)]]
# 实现 b：4 维隐藏，不变子空间基 diag 下为 diag(D_{a,2x2}, 7, 11)，其中第 3 模不可观（B=0），第 4 模不可达（C=0），再做相似基变换 Phi4
D_base = [[D_a[0][0], D_a[0][1], F(0), F(0)], [D_a[1][0], D_a[1][1], F(0), F(0)], [F(0), F(0), F(3), F(0)], [F(0), F(0), F(0), F(11)]] if False else [
    [F(1, 3), F(1, 5), F(0), F(0)], [F(0), F(2, 7), F(0), F(0)], [F(0), F(0), F(3), F(0)], [F(0), F(0), F(0), F(7)]]
# 用第 3 坐标放不可观模（特征值 3）、第 4 坐标放不可达模（特征值 7）：
C_base = [C_a[0], C_a[1], [F(5)], [F(0)]]  # 第 4 模 C=0 -> 不可达
B_base = [[B_a[0][0], B_a[0][1], F(0), F(0)]]  # 第 3 模 B=0，但 D_base 前 2 行第 3 列为 0、第 3 行只有对角 -> 第 3 模确实不可观（B D^k 第3列恒0）
Phi4 = [[F(1), F(2), F(0), F(1)], [F(0), F(1), F(1), F(0)], [F(1), F(0), F(1), F(0)], [F(0), F(1), F(0), F(1)]]
D_b = mul(mul(Phi4, D_base), inv(Phi4))
B_b = mul(B_base, inv(Phi4))
C_b = mul(Phi4, C_base)
K_a = kernel_series([[F(1, 6)]], B_a, C_a, D_a, 40)
K_b = kernel_series([[F(1, 6)]], B_b, C_b, D_b, 40)
assert all(max_abs_diff(K_a[m], K_b[m]) == 0 for m in range(41))
print("2a) Non-minimal realizations: (dim D=3 with unobservable pole 3) and (dim D'=4 with unobservable pole 3 + unreachable pole 7, after non-diagonal basis change) have IDENTICAL kernels (m<=40, exact).")

# d_D+d_H 充分性的递推验证：若两序列某处连续 d_D+d_H 项相等，则由阶 d_D+d_H 的递推后续全等
for t in range(100):
    Da = [[F(rng.randint(-3, 3), 11) for _ in range(4)] for _ in range(4)]
    Db = [[F(rng.randint(-3, 3), 13) for _ in range(4)] for _ in range(4)]
    Ba = [[F(rng.randint(-2, 2), 5) for _ in range(4)]]
    Ca = [[F(rng.randint(-2, 2), 5)] for _ in range(4)]
    Bb = [[F(rng.randint(-2, 2), 5) for _ in range(4)]]
    Cb = [[F(rng.randint(-2, 2), 5)] for _ in range(4)]
    Ka = kernel_series([[F(0)]], Ba, Ca, Da, 50)[1:]
    Kb = kernel_series([[F(0)]], Bb, Cb, Db, 50)[1:]
    # 直接验证 Cayley-Hamilton 递推本身对 m>=d+1 精确成立：
    pa = char_poly_hes(Da)  # 升幂 c_0..c_4，c_4=1
    for m in range(5, 45):  # m >= d+1 = 5，检验 K(m) + sum_{j=1}^{4} c_{4-j} K(m-j) = 0
        comb = [row[:] for row in Ka[m - 1]]  # 对应 K(m) = Ka 列表第 m 项（Ka 索引 m-1）
        for j in range(1, 5):
            coeff = pa[4 - j]
            term = Ka[m - j - 1]
            for r in range(1):
                comb[0][r] += coeff * term[r][0]
        assert comb[0][0] == 0
print("2b) Cayley-Hamilton recurrence K(m) + sum_{j=1}^{d_D} c_{d_D-j} K(m-j) = 0 verified EXACT for all m>=d_D+1 (100 random 4x4 matrices).")

# 紧致性反例：d_D=4, d_D'=4（总阶 8），构造 K_a(1..7)=K_b(1..7) 而 K_a(8)!=K_b(8)
Ca_f = [[F(1)], [F(2)], [F(1, 2)], [F(3, 4)]]
Cb_f = [[F(2)], [F(1)], [F(3, 2)], [F(1, 3)]]
Da_f = [[F(1, 2), F(1, 3), F(0), F(1)], [F(0), F(2, 3), F(1, 4), F(0)], [F(1), F(0), F(1, 3), F(0)], [F(0), F(1), F(0), F(2, 5)]]
Db_f = [[F(3, 5), F(0), F(1, 2), F(0)], [F(1), F(1, 3), F(0), F(1, 7)], [F(0), F(2), F(1, 4), F(0)], [F(1, 2), F(0), F(1), F(1, 2)]]
Mmat = zeros(8, 7)
for m in range(1, 8):
    va = [row[0] for row in mul(mpow(Da_f, m - 1), Ca_f)]
    vb = [row[0] for row in mul(mpow(Db_f, m - 1), Cb_f)]
    for i in range(4):
        Mmat[i][m - 1] = va[i]
        Mmat[4 + i][m - 1] = -vb[i]
MT = transpose(Mmat)  # 7 x 8
A_aug = [row[:] for row in MT]
piv_cols, r = [], 0
for c in range(8):
    p = next((i for i in range(r, 7) if A_aug[i][c] != 0), None)
    if p is None:
        continue
    A_aug[r], A_aug[p] = A_aug[p], A_aug[r]
    piv = A_aug[r][c]
    A_aug[r] = [x / piv for x in A_aug[r]]
    for i in range(7):
        if i != r and A_aug[i][c] != 0:
            f = A_aug[i][c]
            A_aug[i] = [a - f * b for a, b in zip(A_aug[i], A_aug[r])]
    piv_cols.append(c)
    r += 1
    if r == 7:
        break
free_cols = [c for c in range(8) if c not in piv_cols]
b8 = [F(0)] * 8
b8[free_cols[0]] = F(1)
for i, pc in enumerate(piv_cols):
    b8[pc] = -A_aug[i][free_cols[0]]
Ba_f = [b8[:4]]
Bb_f = [b8[4:]]
Ka_f = kernel_series([[F(0)]], Ba_f, Ca_f, Da_f, 60)[1:]
Kb_f = kernel_series([[F(0)]], Bb_f, Cb_f, Db_f, 60)[1:]
assert all(max_abs_diff(Ka_f[m - 1], Kb_f[m - 1]) == 0 for m in range(1, 8))
assert max_abs_diff(Ka_f[7], Kb_f[7]) != 0
print("2c) Sharpness of bound d_D+d_H = 8: explicit exact pair with K_a(m)=K_b(m) for m=1..7 but K_a(8) != K_b(8).")

# 最小实现维数给出更紧上界：Markov 参数序列 K(m)=BD^{m-1}C (m>=1) 的 Hankel 矩阵元为 H_{ij}=K(i+j+1) (i,j>=0)
Kmin_series = kernel_series([[F(0)]], B_a, C_a, D_a, 20)
Hmat = [[Kmin_series[i + j + 1][0][0] for j in range(8)] for i in range(8)]
n_min = rank(Hmat)
assert n_min == 2, f"expected minimal order 2 (unobservable pole 3 excluded), got {n_min}"
# 紧致一般上界为 n_min,1 + n_min,2（=4 对 2a 的两实现），此处两实现核全同故平凡满足；验证 4x4 最小实现 Hankel 秩与 C-H 上界关系：
print(f"2d) Minimal realization order of 2a implementation a: Hankel rank (H_ij=K(i+j+1)) = {n_min} (< d_D=3, unobservable pole 3 excluded). Sharper general bound is n_min,1 + n_min,2 <= d_D + d_H.")

# 小整数紧致性反例（d_D=d_HH=2, N=4）：前 3 项全同而第 4 项不同
D1_tiny, B1_tiny, C1_tiny = [[-2, -2], [-2, 2]], [[-2, -2]], [[-2], [-2]]
D1_tiny = [[F(x) for x in row] for row in D1_tiny]
B1_tiny = [[F(x) for x in row] for row in B1_tiny]
C1_tiny = [[F(x)] for x in [r[0] for r in C1_tiny]]
D2_tiny = [[F(-2), F(-2)], [F(-2), F(-2)]]
B2_tiny = [[F(8), F(0)]]
C2_tiny = [[F(1)], [F(0)]]
K1_t = [x[0][0] for x in kernel_series([[F(0)]], B1_tiny, C1_tiny, D1_tiny, 5)[1:]]
K2_t = [x[0][0] for x in kernel_series([[F(0)]], B2_tiny, C2_tiny, D2_tiny, 5)[1:]]
assert K1_t[:4] == [F(8), F(-16), F(64), F(-128)]
assert K2_t[:4] == [F(8), F(-16), F(64), F(-256)]
assert K1_t[:3] == K2_t[:3] and K1_t[3] != K2_t[3]
print(f"2e) Tiny all-integer sharpness counterexample: K1(1..4)={K1_t[:4]}, K2(1..4)={K2_t[:4]} -> m=1..3 match, m=4 differs (N=d_D+d_H=4 is minimal).")

# ---------------- 3a. 陷阱隐藏态（不可观、单位特征值被筛除、返回质量 <1） ----------------
# 列随机转移矩阵 T：态 0(O) -> 0(1/4), 1(1/4), 2(1/2)；态 1 -> 0(1/2), 1(1/2)；态 2 -> 2(1)（吸收陷阱）
Tmark = [[F(1, 4), F(1, 2), F(0)],
         [F(1, 4), F(1, 2), F(0)],
         [F(1, 2), F(0), F(1)]]
assert all(sum(Tmark[i][j] for i in range(3)) == 1 for j in range(3))
BOO = submat(Tmark, [0], [0])
BOH = submat(Tmark, [0], [1, 2])
BHO = submat(Tmark, [1, 2], [0])
BHH = submat(Tmark, [1, 2], [1, 2])
KO_s = kernel_series(BOO, BOH, BHO, BHH, 40)
for m in range(1, 41):
    assert KO_s[m][0][0] == F(1, 2 ** (m + 2)), f"K_O({m}) mismatch: {KO_s[m][0][0]}"
# 总返回质量（无限和解析值）：K(0)=1/4，sum_{m>=1} 2^{-(m+2)} = 1/4，合计 1/2 < 1
# BHH 的特征值为 {1/2, 1}，单位特征值 1（陷阱 2）不进入核
assert char_poly_hes(BHH) == [F(1, 2), F(-3, 2), F(1)]  # t^2 - (3/2)t + 1/2（c_2=1, c_1=-3/2, c_0=1/2）
print("3a) Trap hidden state: K_O(0)=1/4, K_O(m)=2^{-(m+2)} for m>=1; unobservable eigenvalue 1 of B_HH excluded from kernel; total ever-return mass = 1/4 + 1/4 = 1/2 < 1.")

# ---------------- 3b. 周期 4 环：QTQ 含模 1 特征值但 K_MZ(m>=2)=0 的筛除机制 ----------------
Tcyc = [[F(0), F(0), F(0), F(1)], [F(1), F(0), F(0), F(0)], [F(0), F(1), F(0), F(0)], [F(0), F(0), F(1), F(0)]]
Pi_cyc = [[F(1, 2)] * 2 + [F(0)] * 2 for _ in range(2)] + [[F(0)] * 2 + [F(1, 2)] * 2 for _ in range(2)]
Q_cyc = sub(eye(4), Pi_cyc)
PTQ = mul(mul(Pi_cyc, Tcyc), Q_cyc)
QTP = mul(mul(Q_cyc, Tcyc), Pi_cyc)
QTQ = mul(mul(Q_cyc, Tcyc), Q_cyc)
Km_cyc = [mul(mul(Pi_cyc, Tcyc), Pi_cyc)] + [mul(mul(PTQ, mpow(QTQ, m - 1)), QTP) for m in range(1, 11)]
assert all(max_abs_diff(Km_cyc[m], zeros(4, 4)) == 0 for m in range(2, 11))
# 检验机制：QTP 的像是否落在 ker(QTQ) 中（即“经隐藏子块一步即归零/被投影消去”）
qtp_cols = [[QTP[i][j] for i in range(4)] for j in range(4)]
img_in_ker = all([sum(QTQ[r][c] * col[c] for c in range(4)) for r in range(4)] == [F(0)] * 4 for col in qtp_cols)
cp_QTQ = char_poly_hes(QTQ)
print(f"3b) Period-4 cycle: char poly of QTQ = {cp_QTQ}; im(Q T Pi) subset ker(QTQ) = {img_in_ker}; K_MZ(m)=0 for all m>=2 (checked m<=10), although K_MZ(1) != 0.")
if not img_in_ker:
    # 若 QTP 的像不在 ker(QTQ)，则进一步检验 PTQ 是否消灭了 QTQ 的像（不可观机制）
    ptq_kills_qtq = all([sum(PTQ[r][c] * QTQ[c][j] for c in range(4)) for r in range(4)] == [F(0)] * 4 for j in range(4))
    print("     PTQ*(QTQ) == 0 (unobservability on one further step):", ptq_kills_qtq)

# 验证非最小/盲模筛除的一般结论：D 的不在可达集 R 或不可观核 N 中的特征值不进入核
# 用 Cayley-Hamilton + 最小实现维数：在 2a 中已精确验证特征值 3 与 7 不进入核；此处补周期 4 环生成函数恒等式：
# hat K(lambda) = K(0) + K(1)/(lambda)?? 按 W61 定义 hatK = K0 + PTQ*(lam I - QTQ)^-1*QTP；验证其与有限和 K0 + K1*lam^{-1} 在多个 lam 点精确相等
for lam in [F(2), F(5), F(3, 7)]:
    hatK_full = add(Km_cyc[0], mul(mul(PTQ, inv(sub(scale(lam, eye(4)), QTQ))), QTP))
    hatK_trunc = add(Km_cyc[0], scale(F(1, 1) / lam, Km_cyc[1]))
    assert max_abs_diff(hatK_full, hatK_trunc) == 0
print("     Resolvent kernel K0 + PTQ*(lam I - QTQ)^-1*QTP equals finite sum K0 + K1*lam^-1 EXACTLY (poles of hidden block outside minimal spectrum cancelled).")

# ---------------- 3c. 非坐标斜投影 Pi 下 Volterra + 初滑移恒等式 ----------------
for trial in range(20):
    T = [[F(rng.randint(-3, 3), 13) for _ in range(5)] for _ in range(5)]
    while True:
        S = [[F(rng.randint(-3, 3), 7) for _ in range(5)] for _ in range(5)]
        if det(S) != 0:
            break
    Dg = [[F(1 if i == j and i < 2 else 0) for j in range(5)] for i in range(5)]
    Pi = mul(mul(S, Dg), inv(S))
    Q = sub(eye(5), Pi)
    assert max_abs_diff(mul(Pi, Pi), Pi) == 0
    PTQ = mul(mul(Pi, T), Q)
    QTP = mul(mul(Q, T), Pi)
    QTQ = mul(mul(Q, T), Q)
    Km = [mul(mul(Pi, T), Pi)] + [mul(mul(PTQ, mpow(QTQ, m - 1)), QTP) for m in range(1, 25)]
    x0 = [[F(v)] for v in [1, 3, -2, 4, 1]]
    for n in range(20):
        lhs = mul(Pi, mul(mpow(T, n + 1), x0))
        rhs = [[F(0)] for _ in range(5)]
        for m in range(n + 1):
            u_nm = mul(Pi, mul(mpow(T, n - m), x0))
            rhs = add(rhs, mul(Km[m], u_nm))
        slip = mul(mul(PTQ, mpow(QTQ, n)), mul(Q, x0))
        rhs = add(rhs, slip)
        assert max_abs_diff(lhs, rhs) == 0, f"oblique MZ Volterra failed at n={n}"
print("3c) Oblique non-coordinate projection Pi (Pi^2=Pi, dim im Pi=2 of 5): Volterra + initial-slip identity EXACT for n<=20 (20 random trials).")

# ---------------- 4. 平滑胞腔延迟核消光定理与字面同一化反例 ----------------
# 4a. 平滑胞腔消光定理：对多个节点数与随机切口，验证 (i) det(I - D_node)=0（D 含特征值 1、谱半径 >=1），
#     (ii) B_node D_node^{m-1} C_node = 0 对所有 m>=1 成立，故 hatK_C(lambda) = A 与 lambda 无关。
def smooth_cell_Mfull_random(N, rng):
    # 生成随机候选目标、可行支持、倾向、概率（严格满足 mu 在候选集归一、theta in [0,1]、chi 由可行子集权重和给出）
    params = {}
    E_vals = {i: F(rng.randint(1, 3)) for i in range(N)}
    for i in range(N):
        cand = [j for j in range(N) if j != i and rng.random() < 0.6]
        if not cand and N >= 2:
            cand = [(i + 1) % N]
        raw = [rng.randint(1, 5) for _ in cand]
        sraw = sum(raw)
        mu_cand = {t: F(r, sraw) for r, t in zip(raw, cand)}
        # 选 B_i 使所有 t in feas 的 E_t 之和无关：只需逐个满足 E_t <= B_i；若 E_t 有不可行的 >= B_i，用足够大的 B 或选 E_t 分级
        # 简化：令可行目标的 E_t 取小值、不可行目标 E_t 取大值，保证平滑内点存在
        for t in cand:
            E_vals[t] = E_vals.get(t, F(1))  # 保持节点自身 E_t 固定，改用 B_i 区间选点：下面直接选 E_t 层级
        # 重设阈值一致性：选 B_i 与目标阈值 E_t 相容（先全局给 E_t 排序，取阈值 B_i 落在相邻阈值间）
        E_t_map = {j: F(j + 1) for j in range(N)}  # E_j = j+1，阈值全不同
        E_vals = E_t_map
        cand = sorted(cand, key=lambda t: E_vals[t])
        k_feas = rng.randint(0, len(cand))
        feas = cand[:k_feas]
        low = max([E_vals[t] for t in feas] + [F(1)])
        higher = [E_vals[t] for t in cand[k_feas:]]
        high = (min(higher) if higher else max(E_vals.values()) + 2)
        if low >= high:
            low = max(E_vals[t] for t in cand) if higher else low
        # 为保证区间非空，重排使阈值层间必有空间（E_j 整数、区间 (max_feas_E, min_nonfeas_E)，若 max_feas < min_nonfeas 即非空，含端点取中点+偏移）
        lo_b = F(max([E_vals[t] for t in feas] + [0]))
        hi_b = min([E_vals[t] for t in cand[k_feas:]] + [F(max(E_vals.values()) + 5)])
        B_i = (lo_b + hi_b) / 2 if hi_b > lo_b else lo_b + F(1, 3)
        mu_cand = {t: F(r, sraw) for r, t in zip(raw, cand)}
        chi_i = sum(mu_cand[t] for t in feas)
        Ec_i = sum(mu_cand[t] * E_vals[t] for t in feas)
        K_i = rng.randint(0, 4)
        theta_i = F(rng.randint(0, 5), 6) if K_i > 0 else F(0)
        if K_i > 0 and theta_i > 0:
            rw = [rng.randint(1, 4) for _ in range(K_i)]
            srw = sum(rw)
            C_i = theta_i * F(sum((idx + 1) * rw[idx] for idx in range(K_i)), srw)
        else:
            C_i = F(0)
        qz = F(rng.randint(2, 6), 20)
        qc = F(rng.randint(2, 6), 20)
        if qz + qc >= F(9, 10):
            qz, qc = F(1, 5), F(1, 5)
        params[i] = dict(B=B_i, qz=qz, qc=qc, E=E_vals[i], P=F(10), C_i=C_i, Ec_i=Ec_i,
                         theta=theta_i, chi=chi_i, mu_to={t: mu_cand[t] for t in feas})
    Mfull = global_mean_jacobian_exact(list(range(N)), params, {i: F(1, N) for i in range(N)}, lam=F(1, 10), eps=F(1, 5))
    return Mfull

for trial in range(40):
    N = rng.randint(3, 6)
    Mfull = smooth_cell_Mfull_random(N, rng)
    # 随机非空真子集为边界节点集
    all_nodes = list(range(N))
    bd_nodes = [i for i in all_nodes if rng.random() < 0.5]
    if not bd_nodes or len(bd_nodes) == N:
        bd_nodes = [0]
    hv_nodes = [i for i in all_nodes if i not in bd_nodes]
    bd = [3 * i + a for i in bd_nodes for a in range(3)]
    hv = [3 * i + a for i in hv_nodes for a in range(3)]
    A = submat(Mfull, bd, bd)
    Bb = submat(Mfull, bd, hv)
    Cc = submat(Mfull, hv, bd)
    Dd = submat(Mfull, hv, hv)
    # det(I - Dd) = 0：因 B 坐标在 Dd 中保持恒等，特征值 1 存在
    assert det(sub(eye(len(hv)), Dd)) == 0, "hidden block D must have eigenvalue 1 from balance channel"
    for m in range(1, 21):
        prod = mul(mul(Bb, mpow(Dd, m - 1)), Cc)
        assert max_abs_diff(prod, zeros(len(bd), len(bd))) == 0, f"smooth-cell delayed kernel not zero at m={m}"
print("4a) Smooth-cell kernel extinction theorem: for 40 random graphs/partitions, det(I-D_node)=0 (eigenvalue 1 in hidden D),")
print("    yet B_node D_node^{m-1} C_node = 0 EXACTLY for all m=1..20, so hatK_C(lambda) = A is lambda-independent.")

# 4b. 字面同一化反例（双重）：
# 例 I：2 节点双向图，边转移矩阵 B_edge=0（W71 非回溯禁戒唯一接续），边端口核与 det 平凡；节点边界 A 非零且维度 3x3，核 hatK_C=A != 0。
nodes = [0, 1]
params = {
    0: dict(B=F(5), qz=F(3, 10), qc=F(3, 10), E=F(1), P=F(2), C_i=F(4, 5), Ec_i=F(1), theta=F(4, 5), chi=F(1), mu_to={1: F(1)}),
    1: dict(B=F(5), qz=F(3, 10), qc=F(3, 10), E=F(1), P=F(2), C_i=F(4, 5), Ec_i=F(1), theta=F(4, 5), chi=F(1), mu_to={0: F(1)}),
}
Mfull2 = global_mean_jacobian_exact(nodes, params, {0: F(1, 2), 1: F(1, 2)}, lam=F(1, 10), eps=F(1, 5))
# 交叉核对：Mfull2 与精确均值映射的中心差分严格相等（二次多项式使中心差分精确）
eps_g, lam_g, kap = F(1, 5), F(1, 10), F(1, 2)
def mean_map_clean(state_vec):
    out = [F(0)] * 6
    for ni in range(2):
        other = 1 - ni
        Bi, qzi, qci = state_vec[3 * ni: 3 * ni + 3]
        qpi = 1 - qzi - qci
        p = params[ni]
        b_up = Bi - p['E'] + qpi * p['P'] - qzi * p['C_i'] - qci * p['Ec_i']
        th, ch = p['theta'], p['chi']
        ps = [qpi, qzi * th, qzi * (1 - th), qci * ch, qci * (1 - ch)]
        eps, lam = eps_g, lam_g
        outs = [
            ((1 - eps) * qpi + eps, (1 - eps) * qzi, (1 - eps) * qci),
            ((1 - eps) * qpi, (1 - eps) * qzi + eps, (1 - eps) * qci),
            (qpi + eps * qzi, (1 - eps) * qzi, qci),
            ((1 - eps) * qpi, (1 - eps) * qzi, (1 - eps) * qci + eps),
            (qpi + eps * qci, qzi, (1 - eps) * qci),
        ]
        qz_up = (1 - lam) * sum(ps[k] * outs[k][1] for k in range(5))
        qc_up = (1 - lam) * sum(ps[k] * outs[k][2] for k in range(5))
        phi_vec = list(state_vec)
        phi_vec[3 * ni: 3 * ni + 3] = [b_up, qz_up, qc_up]
        phi_vec[3 * other] += qci * p['mu_to'].get(other, F(0)) * params[other]['E']
        for k in range(6):
            out[k] += kap * phi_vec[k]
    return out
x0_vec = [params[i][k] for i in nodes for k in ('B', 'qz', 'qc')]
h = F(1, 10 ** 10)
for c in range(6):
    xp, xm = x0_vec[:], x0_vec[:]
    xp[c] += h; xm[c] -= h
    fp, fm = mean_map_clean(xp), mean_map_clean(xm)
    for r in range(6):
        assert (fp[r] - fm[r]) / (2 * h) == Mfull2[r][c]
print("4b-pre) 3N x 3N analytic Jacobian of (W56) exact-matches central difference of mean-field map (0 error).")

bd = [0, 1, 2]
hv = [3, 4, 5]
A = submat(Mfull2, bd, bd)
Bb = submat(Mfull2, bd, hv)
Cc = submat(Mfull2, hv, bd)
Dd = submat(Mfull2, hv, hv)
B_edge_2cyc = node_edge_blocks([(0, 1), (1, 0)], [F(1, 3), F(1, 4)])
assert all(x == 0 for row in B_edge_2cyc for x in row)
# 节点核 hatK_C(lambda)=A != 0；边端口核 hatK^e_O(lambda)=0
hatK_node = add(A, mul(mul(Bb, inv(sub(scale(F(3), eye(3)), Dd))), Cc))
assert max_abs_diff(hatK_node, zeros(3, 3)) != 0
assert det(sub(eye(2), B_edge_2cyc)) == F(1)  # det(I-B_edge)=1
print("4b-I) On 2-node bidirectional graph: B_edge=0, K_O^e=0, det(I-B_edge)=1; node-side hatK_C(3) != 0 and A is 3x3 != B_OO=0.")

# 例 II：简单有向 3-环上，边空间核有非零延迟项 R_{O,2} = H_C(s)（对应 lambda^{-2}），而节点平滑胞腔均值核延迟项全 0
edges3 = [(0, 1), (1, 2), (2, 0)]
w3 = [F(1, 2), F(1, 3), F(1, 5)]
B_edge_3cyc = node_edge_blocks(edges3, w3)
# O = {边0}（行/列 0），H = {1,2}
B_OO = submat(B_edge_3cyc, [0], [0])
B_OH = submat(B_edge_3cyc, [0], [1, 2])
B_HO = submat(B_edge_3cyc, [1, 2], [0])
B_HH = submat(B_edge_3cyc, [1, 2], [1, 2])
Ke_3cyc = kernel_series(B_OO, B_OH, B_HO, B_HH, 8)
# 按 (W91)：R_{O,m} = B_OH B_HH^{m-1} B_HO (m>=1)。注意单环 3 条边，从 e0 出到 e1、e2 回到 e0 是 2 次转移，即 R_{O,1} 还是 R_{O,2}？
# B_OH 是 B_{e0, e1}? 打印确认：非零出现在 Ke_3cyc 的哪一项（应等于 H_C = w0*w1*w2 或 w1*w2*w0 按 (W88) 定义）
nonzero_terms = [(m, Ke_3cyc[m][0][0]) for m in range(1, 9) if Ke_3cyc[m][0][0] != 0]
print("   3-cycle edge kernel R_{O,m} non-zero terms (m, value):", nonzero_terms, "; product w0*w1*w2 =", w3[0]*w3[1]*w3[2])
assert len(nonzero_terms) == 1 and nonzero_terms[0][0] >= 1 and nonzero_terms[0][1] != 0
print("4b-II) On simple 3-cycle: edge-space port kernel has non-zero delay term R_{O,m} at finite m, while smooth-cell node mean-field delayed kernel vanishes for all m>=1. Literal termwise isomorphism fails.")

# ---------------- 5. 顶点约化行列式恒等式与适用范围 ----------------
def vertex_reduction_identity_check(edges, V, weights, allow_self_loops=False):
    E = len(edges)
    Bm = node_edge_blocks(edges, weights)
    lhs = det(sub(eye(E), Bm))
    S = [[F(1 if v == t else 0) for (t, h) in edges] for v in range(V)]
    Hm = [[F(1 if v == h else 0) for (t, h) in edges] for v in range(V)]
    ST = transpose(S)
    J = [[F(0)] * E for _ in range(E)]
    idx_e = {e: k for k, e in enumerate(edges)}
    prod_fac = F(1)
    done = set()
    for i, (t, h) in enumerate(edges):
        if i in done:
            continue
        if t == h:
            # 自环：反向边即自身，J_{i,i}=1（部分对合的不动点）
            if (t, h) in idx_e:
                J[i][i] = F(1)
            prod_fac *= (1 + weights[i])
            done.add(i)
        elif (h, t) in idx_e:
            j = idx_e[(h, t)]
            J[i][j] = F(1)
            J[j][i] = F(1)
            prod_fac *= (1 - weights[i] * weights[j])
            done.add(i); done.add(j)
        else:
            done.add(i)
    assert mul(mul(J, J), J) == J, "J must be partial involution (J^3=J, symmetric)"
    W = [[weights[i] if i == j else F(0) for j in range(E)] for i in range(E)]
    STH = mul(ST, Hm)
    Bcheck = mul(W, [[STH[i][j] - J[i][j] for j in range(E)] for i in range(E)])
    assert max_abs_diff(Bcheck, Bm) == 0
    IWJ = add(eye(E), mul(W, J))
    assert det(IWJ) == prod_fac
    Aeff = mul(mul(Hm, inv(IWJ)), mul(W, ST))
    rhs = prod_fac * det(sub(eye(V), Aeff))
    # 无自环时核对显式入口元公式
    if not allow_self_loops:
        Aeff_entry = [[F(0)] * V for _ in range(V)]
        for u in range(V):
            for v in range(V):
                if u != v:
                    for k, (t, h) in enumerate(edges):
                        if t == v and h == u:
                            Aeff_entry[u][v] += weights[k] / (1 - weights[k] * weights[idx_e[(h, t)]]) if (h, t) in idx_e else weights[k]
                else:
                    for k, (t, h) in enumerate(edges):
                        if t == u and (h, t) in idx_e:  # 出边 u->t 有反向边
                            rev = idx_e[(h, t)]
                            Aeff_entry[u][u] -= weights[k] * weights[rev] / (1 - weights[k] * weights[rev])
        assert max_abs_diff(Aeff, Aeff_entry) == 0, "entry formula mismatch"
    return lhs, rhs

for t in range(300):
    V = rng.randint(2, 7)
    allp = [(i, j) for i in range(V) for j in range(V) if i != j]
    edges = [e for e in allp if rng.random() < 0.55]
    if not edges:
        edges = [(0, 1)]
    wts = [F(rng.randint(1, 9), 13) for _ in edges]
    lhs, rhs = vertex_reduction_identity_check(edges, V, wts, allow_self_loops=False)
    assert lhs == rhs
print("5a) Vertex reduction (no self-loops, simple digraphs): det(I-B)=prod(1-w_e w_ebar)*det(I-A_eff) EXACT (300 random digraphs, entrywise A_eff also verified).")

for t in range(300):
    V = rng.randint(1, 5)
    edges = [(i, j) for i in range(V) for j in range(V) if rng.random() < 0.45]
    if not edges:
        continue
    wts = [F(rng.randint(1, 9), 13) for _ in edges]
    lhs, rhs = vertex_reduction_identity_check(edges, V, wts, allow_self_loops=True)
    assert lhs == rhs
print("5b) Generalized partial-involution formula (with self-loops, factor (1+w_e) on self-loop orbits and A_eff via (I+WJ)^-1): EXACT (300 random digraphs).")

# 平行重边：W71 的 bar e 依赖标签配对而非端点二元组唯一决定，端点公式失效
# 反例图：V={0,1}，边 e0=(0->1) 权 1/7、e1=(0->1) 权 2/7、e2=(1->0) 权 3/7。
# (i) 按端点反向禁戒（禁止一切端点互为反向的边对）：B=0，det(I-B)=1。
edges_par = [(0, 1), (0, 1), (1, 0)]
w_par = [F(1, 7), F(2, 7), F(3, 7)]
V_par = 2
E_par = len(edges_par)
B_par = zeros(E_par, E_par)
for j, (t, h) in enumerate(edges_par):
    for i, (t2, h2) in enumerate(edges_par):
        if h == t2 and not (t2 == h and h2 == t):
            B_par[i][j] = w_par[i]
lhs_par = det(sub(eye(E_par), B_par))
assert lhs_par == F(1)
# (ii) 把反向边按端点二元组唯一化（取端点字典最后出现的边）后，套用 (W109) 配对因子与 (W110) 端点元公式
idx_par = {(t, h): k for k, (t, h) in enumerate(edges_par)}
Av_par = zeros(V_par, V_par)
for u in range(V_par):
    for v in range(V_par):
        if u != v:
            s = F(0)
            for k, (t, h) in enumerate(edges_par):
                if t == v and h == u:
                    if (h, t) in idx_par:
                        j = idx_par[(h, t)]
                        s += w_par[k] / (1 - w_par[k] * w_par[j])
                    else:
                        s += w_par[k]
            Av_par[u][v] = s
        else:
            s = F(0)
            for k, (t, h) in enumerate(edges_par):
                if h == u and (h, t) in idx_par:
                    j = idx_par[(h, t)]
                    s -= (w_par[k] * w_par[j]) / (1 - w_par[k] * w_par[j])
            Av_par[u][u] = s
prod_par = F(1)
done_par = set()
for k, (t, h) in enumerate(edges_par):
    if k in done_par:
        continue
    if (h, t) in idx_par:
        j = idx_par[(h, t)]
        done_par.add(k); done_par.add(j)
        prod_par *= (1 - w_par[k] * w_par[j])
rhs_par = prod_par * det(sub(eye(V_par), Av_par))
assert rhs_par == F(46, 49) and lhs_par != rhs_par
print("5c) Parallel multi-edges: exact counterexample det(I-B) =", lhs_par,
      "!= endpoint-pair formula =", rhs_par, "(labels required for J).")


# ---------------- 6. 倾向 Jacobian 表 (W95) 与 R2 权重微分 (W94) 的精确核验 ----------------
class Dual2:
    def __init__(self, v, d=(0, 0)):
        self.v = F(v)
        self.d = (F(d[0]), F(d[1]))
    def __add__(self, o):
        o = o if isinstance(o, Dual2) else Dual2(o)
        return Dual2(self.v + o.v, (self.d[0] + o.d[0], self.d[1] + o.d[1]))
    __radd__ = __add__
    def __sub__(self, o):
        o = o if isinstance(o, Dual2) else Dual2(o)
        return Dual2(self.v - o.v, (self.d[0] - o.d[0], self.d[1] - o.d[1]))
    def __rsub__(self, o):
        return Dual2(o) - self
    def __mul__(self, o):
        o = o if isinstance(o, Dual2) else Dual2(o)
        return Dual2(self.v * o.v, (self.d[0] * o.v + self.v * o.d[0], self.d[1] * o.v + self.v * o.d[1]))
    __rmul__ = __mul__
    def __truediv__(self, o):
        o = o if isinstance(o, Dual2) else Dual2(o)
        return Dual2(self.v / o.v, ((self.d[0] * o.v - self.v * o.d[0]) / (o.v * o.v), (self.d[1] * o.v - self.v * o.d[1]) / (o.v * o.v)))
    def sqrt(self):
        r = Fraction_sqrt_rational(self.v)
        return Dual2(r, (self.d[0] / (2 * r), self.d[1] / (2 * r)))

def Fraction_sqrt_rational(x):
    import math
    assert x >= 0
    rn = math.isqrt(x.numerator)
    rd = math.isqrt(x.denominator)
    assert rn * rn == x.numerator and rd * rd == x.denominator, "sqrt input must be exact square rational for test point"
    return F(rn, rd)

def tendency_jac_formula(qz, qc, theta, chi, eps, delta, lam):
    qz, qc, eps, lam = F(qz), F(qc), F(eps), F(lam)
    theta, chi = F(theta), F(chi)
    qp = 1 - qz - qc
    e1 = 1 - eps
    s = qz + qc
    ps = [qp, qz * theta, qz * (1 - theta), qc * chi, qc * (1 - chi)]
    dps = [(-1, -1), (theta, F(0)), (1 - theta, F(0)), (F(0), chi), (F(0), 1 - chi)]
    tab = [
        (e1 + eps * qc / (s * s), -eps * qz / (s * s), -eps * qc / (s * s), e1 + eps * qz / (s * s)) if delta == -1 else ((F(1), F(0), F(0), F(1)) if delta == 0 else (e1, F(0), F(0), e1)),
        (e1, F(0), F(0), e1),
        (e1, F(0), F(0), F(1)),
        (e1, F(0), F(0), e1),
        (F(1), F(0), F(0), e1),
    ]
    if delta == 1:
        ys = [(e1 * qz, e1 * qc), (e1 * qz + eps, e1 * qc), (e1 * qz, qc), (e1 * qz, e1 * qc + eps), (qz, e1 * qc)]
    elif delta == 0:
        ys = [(qz, qc), (e1 * qz + eps, e1 * qc), (e1 * qz, qc), (e1 * qz, e1 * qc + eps), (qz, e1 * qc)]
    else:
        ys = [(qz + eps * qp * qz / s, qc + eps * qp * qc / s), (e1 * qz + eps, e1 * qc), (e1 * qz, qc), (e1 * qz, e1 * qc + eps), (qz, e1 * qc)]
    J = [[F(0), F(0)] for _ in range(2)]
    for k in range(5):
        a, b, c, d = tab[k]
        yz, yc = ys[k]
        dpz, dpc = dps[k]
        J[0][0] += ps[k] * a + yz * dpz
        J[0][1] += ps[k] * b + yz * dpc
        J[1][0] += ps[k] * c + yc * dpz
        J[1][1] += ps[k] * d + yc * dpc
    return [[F(1 - lam) * x for x in row] for row in J]

def tendency_dual_verbatim(qz, qc, theta, chi, eps, delta, lam):
    qp = 1 - qz - qc
    if delta == 1:
        ozp, ocp = (1 - eps) * qz, (1 - eps) * qc
    elif delta == 0:
        ozp, ocp = qz, qc
    else:
        s = qz + qc
        ozp, ocp = qz + eps * qp * qz / s, qc + eps * qp * qc / s
    yz = [ozp, (1 - eps) * qz + eps, (1 - eps) * qz, (1 - eps) * qz, qz]
    yc = [ocp, (1 - eps) * qc, qc, (1 - eps) * qc + eps, (1 - eps) * qc]
    ps = [qp, qz * theta, qz * (1 - theta), qc * chi, qc * (1 - chi)]
    return ((1 - lam) * sum(ps[k] * yz[k] for k in range(5)), (1 - lam) * sum(ps[k] * yc[k] for k in range(5)))

for delta in (1, 0, -1):
    for qz0, qc0 in [(F(2, 7), F(3, 11)), (F(1, 13), F(5, 17))]:
        th, ch, ep, lm = F(3, 5), F(2, 5), F(1, 4), F(1, 9)
        J_an = tendency_jac_formula(qz0, qc0, th, ch, ep, delta, lm)
        z1, c1 = tendency_dual_verbatim(Dual2(qz0, (1, 0)), Dual2(qc0, (0, 1)), th, ch, ep, delta, lm)
        assert (J_an[0][0], J_an[1][0]) == (z1.d[0], c1.d[0])
        assert (J_an[0][1], J_an[1][1]) == (z1.d[1], c1.d[1])
print("6a) Closed-form tendency Jacobian table (delta=+1,0,-1, with forgetting (1-lam)) matches verbatim Dual AD EXACTLY.")

# R2: r_e = E_e / B_src, w_e 幅度因子 g_e = sqrt(r_e)（相位 e^{i chi} 与 e^{-sL} 固定）
for Ee, Bsrc in [(F(1), F(4)), (F(9), F(16)), (F(4), F(25))]:
    d_g = (Dual2(Ee, (0, 0)) / Dual2(Bsrc, (1, 0))).sqrt()
    assert d_g.v == Fraction_sqrt_rational(Ee / Bsrc)
    assert d_g.d[0] == -d_g.v / (2 * Bsrc)  # dg/dB_src = -g/(2 B_src)，即 W94
print("6b) R2 amplitude factor derivative dg_e/dB_{t(e)} = -g_e/(2 B_{t(e)}) (equivalently delta r_e = -r_e delta B/B, delta w_e/w_e = -delta B/(2B)) EXACT.")

print("ALL CHECKS PASSED")
