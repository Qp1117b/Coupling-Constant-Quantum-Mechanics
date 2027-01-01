# -*- coding: utf-8 -*-
"""§3.18 (W153)-(W158): fixed-graph time-window prototype comparison:
layer-average vs window-mean vs cumulative readout (pure Fraction, exact).

Checks:
  [1] W153 quadratic mean-gap identity
  [2] W154 block covariance gap and W155 window-vs-layer prototype identity
  [3] W156 cumulative/time-average prototype homogeneity N^2
  [4] W157 uncorrelated-layer reduction
  [5] W158 wide-sense-stationary block autocovariance formula
"""
from fractions import Fraction as F
from itertools import product

Z = F(0)
ONE = F(1)


def vadd(u, v):
    return tuple(a + b for a, b in zip(u, v))


def vsub(u, v):
    return tuple(a - b for a, b in zip(u, v))


def scale(u, c):
    return tuple(c * a for a in u)


def outer(u, v):
    return [[a * b for b in v] for a in u]


def mat_add(A, B):
    n = len(A)
    return [[A[i][j] + B[i][j] for j in range(n)] for i in range(n)]


def mat_sub(A, B):
    return mat_add(A, mat_scale(B, -ONE))


def mat_scale(A, c):
    return [[c * x for x in row] for row in A]


def mat_T(A):
    n = len(A)
    return [[A[j][i] for j in range(n)] for i in range(n)]


def zero_mat(n=5):
    return [[Z] * n for _ in range(n)]


def zero_vec(n=5):
    return tuple([Z] * n)


def mat_sum(iterable):
    res = zero_mat()
    for A in iterable:
        res = mat_add(res, A)
    return res


def vec_sum(iterable):
    res = zero_vec()
    for u in iterable:
        res = vadd(res, u)
    return res


def hvec(v4):
    v = [F(x) for x in v4]
    return tuple(v + [-sum(v)])


# H-basis vectors (zero-sum five-channel vectors)
v1 = hvec((1, -1, 0, 0))      # (1,-1,0,0,0)
v2 = hvec((0, 1, -1, 0))      # (0,1,-1,0,0)
v3 = hvec((0, 0, 1, -1))      # (0,0,1,-1,0)
v4 = hvec((2, 0, -1, 0))      # (2,0,-1,0,-1)
v5 = hvec((-1, 0, 0, 2))      # (-1,0,0,2,-1)
v6 = hvec((0, -1, 0, 1))      # (0,-1,0,1,0)

N = 3
V = 3
G = [[Z, F(2), F(1)],
     [F(2), Z, F(3)],
     [F(1), F(3), Z]]
d_gr = [sum(G[a][b] for b in range(V) if b != a) for a in range(V)]
d_norm = sum(d_gr) / F(V)
beta = F(2, 3)
coef = beta / d_norm                   # = 1/6 for this G
assert d_norm == F(4) and coef == F(1, 6)


def flow(n, L, b):
    """Deterministic stacked node flow (three H-vectors) at step n."""
    def f(x):
        return F(x)
    node0 = vadd(scale(v1, f(n + L + 1)), scale(v4, f(b)))
    node1 = vsub(scale(v2, f(L + b + 1)), scale(v5, f(n)))
    node2 = vadd(scale(v3, f(2 * L + 1)), scale(v6, f(b + n)))
    return [node0, node1, node2]


def phi_G(m):
    """Quadratic mean functional: outer(mean xi, mean xi) + coef*Q(m)."""
    avg = tuple(sum(m[a][k] for a in range(V)) / F(V) for k in range(5))
    res = outer(avg, avg)
    for a in range(V):
        for b in range(a + 1, V):
            diff = vsub(m[a], m[b])
            res = mat_add(res, mat_scale(outer(diff, diff), coef * G[a][b]))
    return res


def L_G(Cblocks):
    """Linear covariance functional for a VxV block array of 5x5 matrices."""
    res = zero_mat()
    inv = F(1, V * V)
    for a in range(V):
        for b in range(V):
            res = mat_add(res, mat_scale(Cblocks[a][b], inv))
    for a in range(V):
        for b in range(a + 1, V):
            term = mat_add(mat_add(Cblocks[a][a], Cblocks[b][b]),
                           mat_scale(mat_add(Cblocks[a][b], Cblocks[b][a]), -ONE))
            res = mat_add(res, mat_scale(term, coef * G[a][b]))
    return res


def proto(m, Cblocks):
    return mat_add(phi_G(m), L_G(Cblocks))


def moments(paths):
    """paths: list of (prob, seq), seq[n][a] is 5-vector.
    Returns mu[n][a], C[(n,m,a,b)]."""
    Nn = len(paths[0][1])
    mu = [[zero_vec() for _ in range(V)] for _ in range(Nn)]
    for p, seq in paths:
        for n in range(Nn):
            for a in range(V):
                mu[n][a] = vadd(mu[n][a], scale(seq[n][a], p))
    C = {}
    for n in range(Nn):
        for m in range(Nn):
            for a in range(V):
                for b in range(V):
                    M = zero_mat()
                    for p, seq in paths:
                        dn = vsub(seq[n][a], mu[n][a])
                        dm = vsub(seq[m][b], mu[m][b])
                        M = mat_add(M, mat_scale(outer(dn, dm), p))
                    C[(n, m, a, b)] = M
    return mu, C


def blocks_at(C, n, m):
    return [[C[(n, m, a, b)] for b in range(V)] for a in range(V)]


def blocks_zero():
    return [[zero_mat() for _ in range(V)] for _ in range(V)]


def blocks_add(A, B, cb=ONE, ca=ONE):
    return [[mat_add(mat_scale(A[a][b], ca), mat_scale(B[a][b], cb))
             for b in range(V)] for a in range(V)]


# ---------------------------------------------------------------- correlated window
# latent L in {0,1}; per-step bits b1,b2,b3 with L-dependent probabilities
pL = {0: [F(1, 3), F(1, 2), F(2, 3)],
      1: [F(2, 3), F(1, 2), F(1, 3)]}
paths = []
for L in (0, 1):
    for b1, b2, b3 in product((0, 1), repeat=3):
        bs = (b1, b2, b3)
        prob = F(1, 2)
        for n in range(1, N + 1):
            p1 = pL[L][n - 1]
            prob *= p1 if bs[n - 1] == 1 else (ONE - p1)
        seq = [flow(n, L, bs[n - 1]) for n in range(1, N + 1)]
        paths.append((prob, seq))
assert sum(p for p, _ in paths) == 1

mu, C = moments(paths)
muhat = [tuple(sum(mu[n][a][k] for n in range(N)) / F(N) for k in range(5))
         for a in range(V)]

Chat = [[zero_mat() for _ in range(V)] for _ in range(V)]
for a in range(V):
    for b in range(V):
        M = zero_mat()
        for n in range(N):
            for m in range(N):
                M = mat_add(M, C[(n, m, a, b)])
        Chat[a][b] = mat_scale(M, F(1, N * N))

# ---------------------------------------------------------------- [1] W153
lhs_mean = mat_add(phi_G(muhat),
                   mat_scale(mat_sum(phi_G(mu[n]) for n in range(N)),
                             -F(1, N)))
rhs_mean = zero_mat()
for n in range(N):
    for m in range(n + 1, N):
        diff = [vsub(mu[n][a], mu[m][a]) for a in range(V)]
        rhs_mean = mat_add(rhs_mean, mat_scale(phi_G(diff), -F(1, N * N)))
assert lhs_mean == rhs_mean
assert lhs_mean != zero_mat()
print("[1] (W153) quadratic mean-gap identity for non-identical marginals: PASS")

# ---------------------------------------------------------------- [2] W154-W155
Dblocks = blocks_zero()
diag_avg = blocks_zero()
cross_sum = blocks_zero()
for a in range(V):
    for b in range(V):
        diag = zero_mat()
        for n in range(N):
            diag = mat_add(diag, C[(n, n, a, b)])
        diag_avg[a][b] = mat_scale(diag, F(1, N))
        cs = zero_mat()
        for n in range(N):
            for m in range(N):
                if n != m:
                    cs = mat_add(cs, C[(n, m, a, b)])
        cross_sum[a][b] = cs
        Dblocks[a][b] = mat_sub(Chat[a][b], diag_avg[a][b])
        rhs_block = mat_add(mat_scale(cs, F(1, N * N)),
                            mat_scale(diag, -F(N - 1, N * N)))
        assert Dblocks[a][b] == rhs_block, (a, b)
assert any(Dblocks[a][b] != zero_mat() for a in range(V) for b in range(V))
assert any(cross_sum[a][b] != zero_mat() for a in range(V) for b in range(V))

T_layers = [proto(mu[n], blocks_at(C, n, n)) for n in range(N)]
T_layer_avg = mat_scale(mat_sum(T_layers), F(1, N))
T_win = proto(muhat, Chat)
T_win_formula = mat_add(rhs_mean, L_G(Dblocks))
assert mat_sub(T_win, T_layer_avg) == T_win_formula
assert mat_sub(T_win, T_layer_avg) != zero_mat()
print("[2] (W154)-(W155) covariance block gap and window-vs-layer prototype identity: PASS")

# ---------------------------------------------------------------- [3] W156
S_paths = []
for p, seq in paths:
    Sseq = []
    for a in range(V):
        acc = zero_vec()
        for n in range(N):
            acc = vadd(acc, seq[n][a])
        Sseq.append(acc)
    S_paths.append((p, [Sseq]))
muS, CS = moments(S_paths)
meanS = [vec_sum(mu[n][a] for n in range(N)) for a in range(V)]
for a in range(V):
    assert muS[0][a] == meanS[a]
CumBlocks = blocks_at(CS, 0, 0)
for a in range(V):
    for b in range(V):
        assert CumBlocks[a][b] == mat_scale(Chat[a][b], F(N * N))
T_cum = proto(meanS, CumBlocks)
assert T_cum == mat_scale(T_win, F(N * N))
print("[3] (W156) cumulative vs window-mean prototype homogeneity N^2: PASS")

# ---------------------------------------------------------------- [4] W157
p_ind = [F(1, 2), F(1, 3), F(1, 4)]
ind_paths = []
for qs in product((0, 1), repeat=3):
    prob = ONE
    for n in range(N):
        prob *= p_ind[n] if qs[n] == 1 else (ONE - p_ind[n])
    seq = [flow(n + 1, 0, qs[n]) for n in range(N)]
    ind_paths.append((prob, seq))
assert sum(p for p, _ in ind_paths) == 1
mu_i, C_i = moments(ind_paths)
for n in range(N):
    for m in range(N):
        if n != m:
            for a in range(V):
                for b in range(V):
                    assert C_i[(n, m, a, b)] == zero_mat(), (n, m, a, b)
muhat_i = [tuple(sum(mu_i[n][a][k] for n in range(N)) / F(N) for k in range(5))
           for a in range(V)]
Chat_i = blocks_zero()
for a in range(V):
    for b in range(V):
        M = zero_mat()
        for n in range(N):
            M = mat_add(M, C_i[(n, n, a, b)])
        Chat_i[a][b] = mat_scale(M, F(1, N * N))
T_win_i = proto(muhat_i, Chat_i)
T_layer_i = mat_scale(mat_sum(proto(mu_i[n], blocks_at(C_i, n, n))
                              for n in range(N)), F(1, N))
mean_gap_i = zero_mat()
for n in range(N):
    for m in range(n + 1, N):
        diff = [vsub(mu_i[n][a], mu_i[m][a]) for a in range(V)]
        mean_gap_i = mat_add(mean_gap_i, mat_scale(phi_G(diff), -F(1, N * N)))
cov_drop_i = mat_scale(
    mat_sum(L_G(blocks_at(C_i, n, n)) for n in range(N)),
    -F(N - 1, N * N))
assert mat_sub(T_win_i, T_layer_i) == mat_add(mean_gap_i, cov_drop_i)
assert mean_gap_i != zero_mat() and cov_drop_i != zero_mat()
print("[4] (W157) uncorrelated-layer reduction (mean gap + (1-1/N) covariance drop): PASS")

# ---------------------------------------------------------------- [5] W158
U_stack = [
    [v1, v2, v3],
    [v4, v5, v6],
]
eps_choices = [
    [zero_vec(), zero_vec(), zero_vec()],
    [scale(v1, F(1, 2)), scale(v2, F(1, 2)), scale(v3, F(1, 2))],
]
stat_paths = []
for u in (0, 1):
    for bits in product((0, 1), repeat=3):
        prob = F(1, 2) * F(1, 2) ** 3
        seq = [[vadd(U_stack[u][a], eps_choices[bits[n]][a]) for a in range(V)]
               for n in range(N)]
        stat_paths.append((prob, seq))
assert sum(p for p, _ in stat_paths) == 1
mu_s, C_s = moments(stat_paths)
for n in range(1, N):
    for a in range(V):
        assert mu_s[n][a] == mu_s[0][a]
    for a in range(V):
        for b in range(V):
            assert C_s[(n, n, a, b)] == C_s[(0, 0, a, b)]
for k in (1, 2):
    for n in range(N - k):
        for a in range(V):
            for b in range(V):
                assert C_s[(n, n + k, a, b)] == C_s[(0, k, a, b)]

Chat_s = blocks_zero()
for a in range(V):
    for b in range(V):
        M = zero_mat()
        for n in range(N):
            for m in range(N):
                M = mat_add(M, C_s[(n, m, a, b)])
        Chat_s[a][b] = mat_scale(M, F(1, N * N))
Rhs_s = [[zero_mat() for _ in range(V)] for _ in range(V)]
for a in range(V):
    for b in range(V):
        M = mat_scale(C_s[(0, 0, a, b)], F(1, N))
        for k in range(1, N):
            gamma_ab = C_s[(0, k, a, b)]
            gamma_ba_T = mat_T(C_s[(0, k, b, a)])
            M = mat_add(M, mat_scale(mat_add(gamma_ab, gamma_ba_T), F(N - k, N * N)))
        Rhs_s[a][b] = M
        assert Chat_s[a][b] == Rhs_s[a][b], (a, b)
# stationary mean gap is zero; window-vs-layer difference is purely covariance gap
for n in range(N):
    assert mu_s[n] == mu_s[0]
assert phi_G(mu_s[0]) == phi_G(mu_s[0])
assert proto(mu_s[0], Chat_s) != mat_add(phi_G(mu_s[0]), L_G(blocks_at(C_s, 0, 0)))
print("[5] (W158) wide-sense-stationary block autocovariance formula: PASS")
print("ALL W153-W158 CHECKS PASSED (pure stdlib Fraction, exact arithmetic).")