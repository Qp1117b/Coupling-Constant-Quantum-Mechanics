# -*- coding: utf-8 -*-
"""
自检脚本：正四单纯形与能动张量原型的差异动力学推导（纯标准库，无第三方依赖）

核对内容：
  S1  十类配对全覆盖的代数恒等式  Sum_{a<b} alpha_ab (x) alpha_ab = 5 I_5 - J_5 = L_{K5}
  S1' 限制到 H 为 5 id_H；作用于 1_5 为 0
  S2  顶点 k_a = e_a - 1/5 * 1_5 的 Gram 矩阵与两两等距
  S2' 简单根 Gram C_4 = 2I - A_{A4}，顺序主子式 2,3,4,5，det C_4 = 5
  S3  谱两值判据：等权 <=> spec(L) = {0, mu^4} <=> 正四单纯形（正反两向）
  S3' 反例：非等权时 L 在 H 上不是标量倍数
  S4  S5 不变 <=> 配对权重全等
  S5  平均化能量 E = 1/2 tr(X^T L_gr X) 与 Q = X L_gr X^T = Sum G_ij (x_i-x_j)(x_i-x_j)
  S5' 守恒：Q 1_5 = 0
  S5.1 对称实现（每节点承载一个通道方向、图权重全等）下 Q = g L_{K5}
"""

from fractions import Fraction as F
from itertools import combinations

N = 5


# ---------- 基础线性代数（精确有理数） ----------
def zeros(n, m):
    return [[F(0) for _ in range(m)] for _ in range(n)]


def eye(n):
    return [[F(1) if i == j else F(0) for j in range(n)] for i in range(n)]


def ones(n):
    return [[F(1) for _ in range(n)] for _ in range(n)]


def matmul(A, B):
    n, k, m = len(A), len(B), len(B[0])
    out = zeros(n, m)
    for i in range(n):
        for p in range(k):
            a = A[i][p]
            if a == 0:
                continue
            for j in range(m):
                out[i][j] += a * B[p][j]
    return out


def matvec(A, v):
    return [sum((A[i][j] * v[j] for j in range(len(v))), F(0)) for i in range(len(A))]


def transpose(A):
    return [[A[i][j] for i in range(len(A))] for j in range(len(A[0]))]


def add(A, B, scale=F(1)):
    return [[A[i][j] + scale * B[i][j] for j in range(len(A[0]))] for i in range(len(A))]


def sub(A, B):
    return add(A, B, F(-1))


def scale(A, c):
    return [[c * A[i][j] for j in range(len(A[0]))] for i in range(len(A))]


def equal(A, B):
    return all(A[i][j] == B[i][j] for i in range(len(A)) for j in range(len(A[0])))


def is_zero(A):
    return all(A[i][j] == 0 for i in range(len(A)) for j in range(len(A[0])))


def trace(A):
    return sum((A[i][i] for i in range(len(A))), F(0))


def det(A):
    """精确有理数高斯消元求行列式。"""
    n = len(A)
    M = [[F(A[i][j]) for j in range(n)] for i in range(n)]
    d = F(1)
    for c in range(n):
        piv = None
        for r in range(c, n):
            if M[r][c] != 0:
                piv = r
                break
        if piv is None:
            return F(0)
        if piv != c:
            M[c], M[piv] = M[piv], M[c]
            d = -d
        d *= M[c][c]
        for r in range(c + 1, n):
            if M[r][c] == 0:
                continue
            f = M[r][c] / M[c][c]
            for j in range(c, n):
                M[r][j] -= f * M[c][j]
    return d


def outer(u, v):
    return [[u[i] * v[j] for j in range(len(v))] for i in range(len(u))]


def basis_vec(a):
    v = [F(0)] * N
    v[a] = F(1)
    return v


def all_ones_vec():
    return [F(1)] * N


def k_vec(a):
    """k_a = e_a - (1/5) 1_5"""
    v = [F(-1, 5)] * N
    v[a] += F(1)
    return v


def H_basis():
    """H = {x: sum x = 0} 的一组基：e_a - e_4, a=0..3"""
    return [[F(1) if j == a else (F(-1) if j == 4 else F(0)) for j in range(N)] for a in range(4)]


def is_in_H(v):
    return sum(v, F(0)) == 0


def is_scalar_multiple_on_H(L, mu):
    """检验 L 在 H 上是否恰为 mu * id_H。"""
    for v in H_basis():
        Lv = matvec(L, v)
        for i in range(N):
            if Lv[i] != mu * v[i]:
                return False
    return True


# ---------- S1：十类配对全覆盖 ----------
alpha = {}
for a, b in combinations(range(N), 2):
    v = [F(0)] * N
    v[a] = F(1)
    v[b] = F(-1)
    alpha[(a, b)] = v

S = zeros(N, N)
for key, v in alpha.items():
    S = add(S, outer(v, v))

L_K5 = [[F(4) if i == j else F(-1) for j in range(N)] for i in range(N)]  # = 5 I_5 - J_5
I5 = eye(N)
J5 = ones(N)

print("=== S1 十类配对全覆盖 ===")
print("  #配对数 =", len(alpha), "（应为 10）")
print("  Sum_{a<b} alpha_ab (x) alpha_ab == 5 I_5 - J_5 :", equal(S, sub(scale(I5, F(5)), J5)))
print("  Sum_{a<b} alpha_ab (x) alpha_ab == L_{K5}     :", equal(S, L_K5))
print("  作用于 1_5 为 0                              :", matvec(S, all_ones_vec()) == [F(0)] * N)

print("=== S1' 限制到 H ===")
print("  S|_H == 5 id_H :", is_scalar_multiple_on_H(S, F(5)))
print("  L_{K5}|_H == 5 id_H :", is_scalar_multiple_on_H(L_K5, F(5)))

# ---------- S2：顶点与正四单纯形 ----------
print("=== S2 顶点 k_a 与正四单纯形 ===")
Gram_k = [[sum((k_vec(a)[i] * k_vec(b)[i] for i in range(N)), F(0)) for b in range(N)] for a in range(N)]
target = [[F(1) - F(1, 5) if a == b else F(-1, 5) for b in range(N)] for a in range(N)]
print("  <k_a,k_b> == delta_ab - 1/5 :", equal(Gram_k, target))
dists = []
for a, b in combinations(range(N), 2):
    d = k_vec(a)
    e = k_vec(b)
    diff = [d[i] - e[i] for i in range(N)]
    dists.append(sum((diff[i] * diff[i] for i in range(N)), F(0)))
print("  |k_a - k_b|^2 (a<b) 全部相等 :", len(set(dists)) == 1, "值 =", dists[0], "（应为 2）")
print("  k_a 落在 H 内 :", all(is_in_H(k_vec(a)) for a in range(N)))
print("  5 个顶点线性相关（和为 0）:", [sum((k_vec(a)[i] for a in range(N)), F(0)) for i in range(N)] == [F(0)] * N)

print("=== S2' 简单根 Gram C_4 ===")
# 通道顺序：产,持,收,支,余 = 0,1,2,3,4
simple = [alpha[(0, 1)], alpha[(1, 2)], alpha[(2, 3)], alpha[(3, 4)]]
C4 = [[sum((simple[r][i] * simple[s][i] for i in range(N)), F(0)) for s in range(4)] for r in range(4)]
A_A4 = [[F(0) for _ in range(4)] for _ in range(4)]
for r in range(4):
    for s in range(4):
        if abs(r - s) == 1:
            A_A4[r][s] = F(1)
C4_target = sub(scale(eye(4), F(2)), A_A4)
print("  C_4 == 2 I - A_{A4} :", equal(C4, C4_target))
minors = [det([[C4[i][j] for j in range(m)] for i in range(m)]) for m in range(1, 5)]
print("  顺序主子式 :", [str(x) for x in minors], "（应为 2,3,4,5）")
print("  det C_4 =", det(C4), "（应为 5）")
print("  C_4 正定（顺序主子式全正）:", all(x > 0 for x in minors))

# ---------- 配对耦合张量 Theta 的构造（定义 27） ----------
def theta_from_weights(wts):
    T = zeros(N, N)
    for (a, b), wv in wts.items():
        T = add(T, scale(outer(alpha[(a, b)], alpha[(a, b)]), wv))
    return T


def permute_matrix(sigma):
    """通道重标号在 R^5 上的置换矩阵：e_a -> e_{sigma(a)}。"""
    M = zeros(N, N)
    for a in range(N):
        M[sigma[a]][a] = F(1)
    return M


def theta_permuted(T, sigma):
    M = permute_matrix(sigma)
    return matmul(matmul(M, T), transpose(M))


# ---------- S3：谱两值判据 ----------
print("=== S3 谱两值判据 ===")


def laplacian_from_weights(W):
    """W 对称、w_aa = 0、w_ab > 0（a≠b）时的加权图拉普拉斯 L = D - W。"""
    n = len(W)
    L = zeros(n, n)
    for i in range(n):
        deg = sum((W[i][j] for j in range(n)), F(0))
        L[i][i] = deg
        for j in range(n):
            if i != j:
                L[i][j] = -W[i][j]
    return L


# (i) 等权 => 谱 {0, 5w}
w = F(3, 7)
W_eq = [[F(0) if i == j else w for j in range(N)] for i in range(N)]
L_eq = laplacian_from_weights(W_eq)
print("  等权 w =", w, "：L == w(5I - J) :", equal(L_eq, scale(L_K5, w)))
print("  等权：L 1_5 = 0 :", matvec(L_eq, all_ones_vec()) == [F(0)] * N)
print("  等权：L|_H == 5w id_H :", is_scalar_multiple_on_H(L_eq, 5 * w))

# (ii) 谱 {0, mu^4} 且 ker = span{1} => L = mu (I - J/5) => w_ab = mu/5
mu = F(11, 3)
P = sub(I5, scale(J5, F(1, 5)))
print("  投影 P = I - J/5：P^2 == P :", equal(matmul(P, P), P))
print("  投影 P：P^T == P :", equal(transpose(P), P))
print("  投影 P：P 1_5 = 0 :", matvec(P, all_ones_vec()) == [F(0)] * N)
L_from_spec = scale(P, mu)
W_from_spec = [[F(0) if i == j else -L_from_spec[i][j] for j in range(N)] for i in range(N)]
print("  由谱两值重建的权重全等 :", len({W_from_spec[i][j] for i in range(N) for j in range(N) if i != j}) == 1,
      "值 =", W_from_spec[0][1], "（应为 mu/5 =", mu / 5, "）")
print("  由谱两值重建的 L|_H == mu id_H :", is_scalar_multiple_on_H(L_from_spec, mu))

# (iii) 反例：非等权 => 在 H 上不是标量倍数 => 至少两个不同的非零特征值
W_ne = [[F(0) for _ in range(N)] for _ in range(N)]
for i in range(N):
    for j in range(N):
        if i != j:
            W_ne[i][j] = F(1) if abs(i - j) == 1 else F(2)
L_ne = laplacian_from_weights(W_ne)
print("  非等权反例：L|_H 是否为某 mu 的标量倍数 :", any(is_scalar_multiple_on_H(L_ne, F(m)) for m in range(1, 40)))
# 用两个 H 向量的 Rayleigh 商展示非等值
v1 = H_basis()[0]
v2 = H_basis()[1]
def rayleigh(L, v):
    Lv = matvec(L, v)
    num = sum((v[i] * Lv[i] for i in range(N)), F(0))
    den = sum((v[i] * v[i] for i in range(N)), F(0))
    return num / den
r1, r2 = rayleigh(L_ne, v1), rayleigh(L_ne, v2)
print("  非等权反例：两个 H 向量的 Rayleigh 商 :", r1, ",", r2, "不相等 :", r1 != r2)

# (iv) 棱长判据：l_ab^2 := alpha_ab^T Theta alpha_ab
print("  --- 棱长判据 ---")
pairs = sorted(alpha.keys())
A_J = [[F(1) if (len(set(p) & set(q)) == 1) else F(0) for q in pairs] for p in pairs]
print("  配对邻接图（共享一个通道指标）度数 :", {sum(row) for row in A_J}, "（应为 6）")
M4A = [[F(4) * (F(1) if i == j else F(0)) + A_J[i][j] for j in range(10)] for i in range(10)]
print("  det(4I + A_J) =", det(M4A), "（非零，故棱长全等 => 权重全等）")

wts_test = {key: F(1) + F(idx, 7) for idx, key in enumerate(pairs)}
T_test = theta_from_weights(wts_test)
ell = []
for p in pairs:
    v = alpha[p]
    Tv = matvec(T_test, v)
    ell.append(sum((v[i] * Tv[i] for i in range(N)), F(0)))
# 公式核对：l_p^2 = 4 w_p + Sum_{q~p} w_q
ell_formula = []
for i, p in enumerate(pairs):
    tot = F(4) * wts_test[p]
    for j, q in enumerate(pairs):
        if A_J[i][j] == 1:
            tot += wts_test[q]
    ell_formula.append(tot)
print("  l_p^2 = 4 w_p + Sum_{q~p} w_q 公式核对 :", ell == ell_formula)
print("  非等权时棱长全等 :", len(set(ell)) == 1, "（应为 False）")
wts_eq2 = {key: F(2, 3) for key in pairs}
T_eq2 = theta_from_weights(wts_eq2)
ell_eq = [sum((alpha[p][i] * matvec(T_eq2, alpha[p])[i] for i in range(N)), F(0)) for p in pairs]
print("  等权时棱长全等 :", len(set(ell_eq)) == 1, "值 =", ell_eq[0], "（应为 10w =", F(10) * F(2, 3), "）")

# ---------- S4：S5 不变 <=> 权重全等 ----------
print("=== S4 S5 不变 <=> 权重全等 ===")

wts_eq = {key: F(1) for key in alpha}
T_eq = theta_from_weights(wts_eq)
print("  等权 Theta：", "等于 L_{K5} :", equal(T_eq, L_K5))

sigmas = [
    [1, 0, 2, 3, 4],
    [0, 2, 1, 3, 4],
    [0, 1, 2, 4, 3],
    [4, 0, 1, 2, 3],
    [1, 2, 3, 4, 0],
]
print("  等权 Theta 在生成元置换下不变 :", all(equal(theta_permuted(T_eq, s), T_eq) for s in sigmas))

wts_ne = dict(wts_eq)
wts_ne[(0, 1)] = F(2)
T_ne = theta_from_weights(wts_ne)
inv_ne = [s for s in sigmas if not equal(theta_permuted(T_ne, s), T_ne)]
print("  非等权 Theta 在置换下不变 :", len(inv_ne) == 0, "（应为 False；被破坏的置换数 =", len(inv_ne), "）")
print("  非等权 Theta|_H 是否为标量倍数 :", any(is_scalar_multiple_on_H(T_ne, F(m)) for m in range(1, 40)))

# 权重空间上的传递性：置换把配对 (a,b) 送到 (sigma(a),sigma(b))
print("  S5 在十类配对上传递（抽查）：", all(
    (min(s[a], s[b]), max(s[a], s[b])) in alpha for s in sigmas for (a, b) in alpha))

# ---------- S5：平均化能量与 Q ----------
print("=== S5 平均化能量与候选焊接张量 Q ===")
# 口径同《数学完整构造》§6.4：X 的第 i 列是节点 i 的五通道层流量 x_i ∈ H，
# 故 X 为 5 × |V| 矩阵，Q = X L_gr X^T ∈ Sym^2 H（通道 × 通道）。


def dirichlet_energy(Xc, G):
    """E = 1/2 Sum_{i<j} G_ij |x_i - x_j|^2"""
    n = len(G)
    tot = F(0)
    for i in range(n):
        for j in range(i + 1, n):
            if G[i][j] == 0:
                continue
            diff = [Xc[c][i] - Xc[c][j] for c in range(N)]
            tot += G[i][j] * sum((d * d for d in diff), F(0))
    return tot / 2


def laplacian_nodes(G):
    """节点层加权图拉普拉斯 L_gr = diag(G 1) - G。"""
    n = len(G)
    L = zeros(n, n)
    for i in range(n):
        L[i][i] = sum((G[i][j] for j in range(n)), F(0))
        for j in range(n):
            if i != j:
                L[i][j] = -G[i][j]
    return L


def Q_tensor(Xc, G):
    """Q = Sum_{i<j} G_ij (x_i-x_j)(x_i-x_j)^T 与 Q = X L_gr X^T。"""
    n = len(G)
    L = laplacian_nodes(G)
    Q1 = zeros(N, N)
    for i in range(n):
        for j in range(i + 1, n):
            if G[i][j] == 0:
                continue
            diff = [Xc[c][i] - Xc[c][j] for c in range(N)]
            Q1 = add(Q1, scale(outer(diff, diff), G[i][j]))
    Q2 = matmul(matmul(Xc, L), transpose(Xc))
    return Q1, Q2, L


# 一组确定性的 H 内通道向量（5 个节点），按列排成 X
nodes = [
    [F(2), F(-1), F(0), F(0), F(-1)],
    [F(0), F(3), F(-2), F(-1), F(0)],
    [F(-1), F(0), F(1), F(1), F(-1)],
    [F(1), F(1), F(-1), F(0), F(-1)],
    [F(-2), F(-3), F(2), F(2), F(1)],
]
Xc = transpose(nodes)  # 5 通道 × 5 节点
print("  各节点通道向量落在 H 内 :", all(is_in_H(x) for x in nodes))
G = [[F(0) for _ in range(5)] for _ in range(5)]
Gvals = [F(1), F(2), F(3), F(1, 2), F(5), F(2, 3), F(7), F(1, 3), F(4), F(9, 2)]
idx = 0
for i in range(5):
    for j in range(i + 1, 5):
        G[i][j] = G[j][i] = Gvals[idx]
        idx += 1

E1 = dirichlet_energy(Xc, G)
Q1, Q2, Lgr = Q_tensor(Xc, G)
E2 = trace(Q2) / 2
print("  E = 1/2 Sum G_ij |x_i-x_j|^2 :", E1)
print("  E = 1/2 tr(X L_gr X^T) = 1/2 tr(Q) :", E2, "相等 :", E1 == E2)
print("  Q = Sum G_ij (x_i-x_j)(x_i-x_j)^T == X L_gr X^T :", equal(Q1, Q2))
print("  Q 对称 :", equal(Q1, transpose(Q1)))
print("  Q 1_5 = 0 （零和守恒）:", matvec(Q1, all_ones_vec()) == [F(0)] * N)

# ---------- S5.1：对称实现（每节点承载一个通道方向、权重全等） ----------
print("=== S5.1 对称实现下 Q = g L_{K5} ===")
Xsc = transpose([k_vec(a) for a in range(N)])
g = F(6, 5)
Gs = [[F(0) if i == j else g for j in range(N)] for i in range(N)]
Qs1, Qs2, _ = Q_tensor(Xsc, Gs)
print("  Q == g L_{K5} :", equal(Qs1, scale(L_K5, g)))
print("  Q == X L_gr X^T :", equal(Qs1, Qs2))
print("  Q|_H == 5g id_H :", is_scalar_multiple_on_H(Qs1, 5 * g))
print("  Q 1_5 = 0 :", matvec(Qs1, all_ones_vec()) == [F(0)] * N)
print("  与通道层 Theta(w=g) 逐项相等 :", equal(Qs1, theta_from_weights({key: g for key in alpha})))
print("  E = 1/2 tr(Q) = 10 g :", trace(Qs1) / 2 == F(10) * g)

# ---------- S7：通道层平均化的收敛（定理 S7） ----------
print("=== S7 通道层平均化的收敛 ===")
import math


def khat_re_im(sigma, omega, ws, taus):
    """K_hat(s) = Sum_a w_a / (1 + s tau_a) 的实部与虚部。"""
    re = 0.0
    im = 0.0
    for w, t in zip(ws, taus):
        den = (1 + sigma * t) ** 2 + (omega * t) ** 2
        re += w * (1 + sigma * t) / den
        im += -w * (omega * t) / den
    return re, im


def re_khat_closed(sigma, omega, ws, taus):
    """Re K_hat(s) = Sum_a w_a (1 + sigma tau_a) / |1 + s tau_a|^2"""
    return sum(w * (1 + sigma * t) / ((1 + sigma * t) ** 2 + (omega * t) ** 2)
               for w, t in zip(ws, taus))


configs = [
    ([1.0], [1.0], 0.7),
    ([0.5, 0.5], [0.4, 2.5], 1.3),
    ([0.2, 0.3, 0.5], [0.1, 1.0, 7.0], 2.1),
]

scan_ok = True
min_val = None
min_mod = None
for ws, taus, lam in configs:
    for sigma in [0.0, 0.02, 0.1, 0.5, 2.0, 10.0]:
        for k in range(0, 2001):
            omega = k * 0.1
            re_k, im_k = khat_re_im(sigma, omega, ws, taus)
            # 闭式核对
            if abs(re_k - re_khat_closed(sigma, omega, ws, taus)) > 1e-12:
                scan_ok = False
            val = sigma + lam * re_k          # Re(s + lambda K_hat(s))
            if val <= 0.0:
                scan_ok = False
            mod = math.hypot(val, omega + lam * im_k)  # |s + lambda K_hat(s)|
            if mod <= 0.0:
                scan_ok = False
            if min_val is None or val < min_val:
                min_val = val
            if min_mod is None or mod < min_mod:
                min_mod = mod
print("  Re K_hat 闭式核对、Re(s + lambda K_hat) > 0（Re s >= 0 扫描）:", scan_ok)
print("  扫描中 Re(s + lambda K_hat) 的最小值 :", min_val)
print("  扫描中 |s + lambda K_hat| 的最小值 :", min_mod)

# 单指数解析根：tau s^2 + s + lambda = 0
tau_s, lam_s = 1.0, 0.7
disc = 1 - 4 * lam_s * tau_s
if disc >= 0:
    s1 = (-1 + math.sqrt(disc)) / (2 * tau_s)
    s2 = (-1 - math.sqrt(disc)) / (2 * tau_s)
else:
    s1 = complex(-1 / (2 * tau_s), math.sqrt(-disc) / (2 * tau_s))
    s2 = complex(-1 / (2 * tau_s), -math.sqrt(-disc) / (2 * tau_s))
print("  单指数两根 :", s1, s2, "实部均 < 0 :", s1.real < 0 and s2.real < 0)


def u_analytic(t, s1, s2):
    """u(0) = 1, u'(0) = 0 的解：u = (-s2 e^{s1 t} + s1 e^{s2 t}) / (s1 - s2)"""
    return ((-s2) * complex(math.exp(s1.real * t)) * complex(math.cos(s1.imag * t), math.sin(s1.imag * t))
            + s1 * complex(math.exp(s2.real * t)) * complex(math.cos(s2.imag * t), math.sin(s2.imag * t))
            ) / (s1 - s2)


def simulate(ws, taus, lam, u0, T, dt):
    """RK4 积分 u' = -lambda Sum_a m_a ， m_a' = (w_a/tau_a) u - m_a/tau_a ，m_a(0)=0。"""
    M = len(ws)
    u = u0
    m = [0.0] * M

    def deriv(u, m):
        du = -lam * sum(m)
        dm = [(ws[a] / taus[a]) * u - m[a] / taus[a] for a in range(M)]
        return du, dm

    steps = int(T / dt)
    for _ in range(steps):
        k1u, k1m = deriv(u, m)
        k2u, k2m = deriv(u + 0.5 * dt * k1u, [m[a] + 0.5 * dt * k1m[a] for a in range(M)])
        k3u, k3m = deriv(u + 0.5 * dt * k2u, [m[a] + 0.5 * dt * k2m[a] for a in range(M)])
        k4u, k4m = deriv(u + dt * k3u, [m[a] + dt * k3m[a] for a in range(M)])
        u = u + dt * (k1u + 2 * k2u + 2 * k3u + k4u) / 6.0
        m = [m[a] + dt * (k1m[a] + 2 * k2m[a] + 2 * k3m[a] + k4m[a]) / 6.0 for a in range(M)]
    return u, m


err = 0.0
for t in [5.0, 10.0, 20.0, 40.0]:
    u_num, _ = simulate([1.0], [tau_s], lam_s, 1.0, t, 0.0005)
    u_an = u_analytic(t, s1, s2).real
    err = max(err, abs(u_num - u_an))
print("  数值解与解析解最大偏差 :", err, "（应 < 1e-6）")

u_end, _ = simulate([0.2, 0.3, 0.5], [0.1, 1.0, 7.0], 2.1, 1.0, 200.0, 0.001)
print("  多指数核 T=200 时零均值模态 u :", u_end, "（应接近 0）")

# 守恒核对：完整方程带加权平均，Sum_p d_p delta_p 不变
d_w = [1.0, 2.0, 3.0, 4.0, 5.0]
delta0 = [0.5, -1.2, 0.3, 2.0, -0.6]
sum0 = sum(d_w[p] * delta0[p] for p in range(5))


def simulate_full(d_w, delta0, ws, taus, lam, T, dt):
    M = len(ws)
    P = len(d_w)
    delta = list(delta0)
    m = [[0.0] * M for _ in range(P)]

    def deriv(delta, m):
        D = sum(d_w)
        mean = sum(d_w[p] * delta[p] for p in range(P)) / D
        dd = [-lam * sum(m[p]) for p in range(P)]
        dm = [[(ws[a] / taus[a]) * (delta[p] - mean) - m[p][a] / taus[a] for a in range(M)]
              for p in range(P)]
        return dd, dm

    steps = int(T / dt)
    for _ in range(steps):
        k1d, k1m = deriv(delta, m)
        d2 = [delta[p] + 0.5 * dt * k1d[p] for p in range(P)]
        m2 = [[m[p][a] + 0.5 * dt * k1m[p][a] for a in range(M)] for p in range(P)]
        k2d, k2m = deriv(d2, m2)
        d3 = [delta[p] + 0.5 * dt * k2d[p] for p in range(P)]
        m3 = [[m[p][a] + 0.5 * dt * k2m[p][a] for a in range(M)] for p in range(P)]
        k3d, k3m = deriv(d3, m3)
        d4 = [delta[p] + dt * k3d[p] for p in range(P)]
        m4 = [[m[p][a] + dt * k3m[p][a] for a in range(M)] for p in range(P)]
        k4d, k4m = deriv(d4, m4)
        delta = [delta[p] + dt * (k1d[p] + 2 * k2d[p] + 2 * k3d[p] + k4d[p]) / 6.0 for p in range(P)]
        m = [[m[p][a] + dt * (k1m[p][a] + 2 * k2m[p][a] + 2 * k3m[p][a] + k4m[p][a]) / 6.0
              for a in range(M)] for p in range(P)]
    return delta


delta_end = simulate_full(d_w, delta0, [1.0], [1.0], 0.7, 60.0, 0.001)
sum1 = sum(d_w[p] * delta_end[p] for p in range(5))
D = sum(d_w)
mean0 = sum0 / D
dev_end = max(abs(delta_end[p] - mean0) for p in range(5))
print("  守恒 Sum_p d_p delta_p : 初值", sum0, "末值", sum1, "不变 :", abs(sum1 - sum0) < 1e-9)
print("  末态与加权平均的最大偏离 :", dev_end, "（应接近 0，即等权吸引子）")

print()
print("=== 汇总 ===")
checks = {
    "S1  配对全覆盖恒等式": equal(S, L_K5),
    "S1' 限制到 H 为 5 id_H": is_scalar_multiple_on_H(S, F(5)),
    "S2  顶点两两等距 |k_a-k_b|^2 = 2": len(set(dists)) == 1 and dists[0] == F(2),
    "S2' C_4 = 2I - A_{A4}, det = 5": equal(C4, C4_target) and det(C4) == F(5),
    "S3  等权 => L = w(5I-J), L|_H = 5w id_H": equal(L_eq, scale(L_K5, w)) and is_scalar_multiple_on_H(L_eq, 5 * w),
    "S3  谱两值 => 权重全等 mu/5": len({W_from_spec[i][j] for i in range(N) for j in range(N) if i != j}) == 1,
    "S3' 非等权 => H 上非标量倍数": not any(is_scalar_multiple_on_H(L_ne, F(m)) for m in range(1, 40)),
    "S3  棱长公式 l_p^2 = 4w_p + Sum_{q~p} w_q": ell == ell_formula,
    "S3  det(4I + A_J) 非零（棱长全等 => 权重全等）": det(M4A) != 0,
    "S3  等权时棱长全等 = 10w": len(set(ell_eq)) == 1 and ell_eq[0] == F(10) * F(2, 3),
    "S3  非等权时棱长不全等": len(set(ell)) != 1,
    "S4  等权 Theta 在置换下不变": all(equal(theta_permuted(T_eq, s), T_eq) for s in sigmas),
    "S4  非等权 Theta 被置换破坏": len(inv_ne) > 0,
    "S5  E 的两种写法相等": E1 == E2,
    "S5  Q 的两种写法相等": equal(Q1, Q2),
    "S5' Q 1_5 = 0": matvec(Q1, all_ones_vec()) == [F(0)] * N,
    "S5.1 对称实现 Q = g L_{K5}": equal(Qs1, scale(L_K5, g)),
    "S7  Re K_hat 闭式核对与 Re(s+lambda K_hat)>0（Re s>=0）": scan_ok,
    "S7  单指数两根实部 < 0": s1.real < 0 and s2.real < 0,
    "S7  数值解与解析解一致": err < 1e-6,
    "S7  多指数核零均值模态衰减到 0": abs(u_end) < 1e-6,
    "S7  守恒 Sum_p d_p delta_p 不变": abs(sum1 - sum0) < 1e-9,
    "S7  末态趋于加权平均（等权吸引子）": dev_end < 1e-6,
}
for name, ok in checks.items():
    print("  [%s] %s" % ("通过" if ok else "失败", name))
print("  全部通过 :", all(checks.values()))
