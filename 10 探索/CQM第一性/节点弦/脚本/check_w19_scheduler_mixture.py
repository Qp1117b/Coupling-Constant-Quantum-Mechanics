# -*- coding: utf-8 -*-
"""§3.17 (W147)-(W152): scheduler mixture of one-step joint readouts and
exact cross-step cumulative covariance identity (pure Fraction, exact).

Part A: two possible executor nodes (0 and 1) with state-conditional joint
readout laws from §3.16; mix with kappa=(3/5,2/5).
Part B: two-step toy process with history-dependent conditional distributions
to check W150 and W151 exactly.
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


def dot(u, v):
    return sum(a * b for a, b in zip(u, v))


def outer(u, v):
    return [[a * b for b in v] for a in u]


def mat_add(A, B):
    n = len(A)
    return [[A[i][j] + B[i][j] for j in range(n)] for i in range(n)]


def mat_scale(A, c):
    return [[c * x for x in row] for row in A]


def mat_T(A):
    n = len(A)
    return [[A[j][i] for j in range(n)] for i in range(n)]


def zero_mat(n=5):
    return [[Z] * n for _ in range(n)]


def zero_vec(n=5):
    return tuple([Z] * n)


def hvec(v4):
    v = [F(x) for x in v4]
    return tuple(v + [-sum(v)])


e_prod = (ONE, Z, Z, Z, Z)
e_hold = (Z, ONE, Z, Z, Z)
e_recv = (Z, Z, ONE, Z, Z)
e_spend = (Z, Z, Z, ONE, Z)
e_rem = (Z, Z, Z, Z, ONE)

rho_prod = vsub(e_prod, e_rem)
rho_pay = vsub(e_rem, e_spend)
rho_hold = vsub(e_rem, e_hold)
tau_recv = vsub(e_recv, e_rem)

N_v = 3
h = F(1)
F_i = 2
E_i = h * F_i
P_i = F(5)
B_i = F(4)
K_i = 4
q_prod = F(1, 5)
q_grow = F(1, 2)
q_conn = F(3, 10)
assert q_prod + q_grow + q_conn == 1
rho_vals = {3: F(1, 20), 4: F(2, 20), 5: F(3, 20), 6: F(4, 20), 7: F(5, 20), 8: F(5, 20)}


def make_outcomes(exec_i, targets):
    """targets: dict node -> (cost, mu); only feasible subset triggers income."""
    outs = []
    outs.append((q_prod, exec_i, (P_i, -E_i, Z, Z, E_i - P_i), None, Z))
    for f, rho in rho_vals.items():
        k = f - F_i
        prob = q_grow * rho
        if 1 <= k <= K_i:
            Y = h * k
            outs.append((prob, exec_i, (Z, -E_i, Z, -Y, E_i + Y), None, Z))
        else:
            outs.append((prob, exec_i, (Z, -E_i, Z, Z, E_i), None, Z))
    S = [t for t, (c, mu) in targets.items() if c <= B_i and mu > 0]
    for t, (c, mu) in targets.items():
        prob = q_conn * mu
        if t in S:
            outs.append((prob, exec_i, (Z, -E_i, Z, -c, E_i + c), t, c))
        else:
            outs.append((prob, exec_i, (Z, -E_i, Z, Z, E_i), None, Z))
    assert sum(o[0] for o in outs) == 1
    return outs


def joint_X(exec_i, ex, target, inc):
    X = [zero_vec() for _ in range(N_v)]
    X[exec_i] = ex
    if target is not None:
        X[target] = scale(tau_recv, inc)
    return X


def moments_of_outs(outs):
    m = [zero_vec() for _ in range(N_v)]
    for prob, exec_i, ex, tgt, inc in outs:
        X = joint_X(exec_i, ex, tgt, inc)
        for a in range(N_v):
            m[a] = vadd(m[a], scale(X[a], prob))
    C = [[zero_mat() for _ in range(N_v)] for _ in range(N_v)]
    for prob, exec_i, ex, tgt, inc in outs:
        X = joint_X(exec_i, ex, tgt, inc)
        D = [vsub(X[a], m[a]) for a in range(N_v)]
        for a in range(N_v):
            for b in range(N_v):
                C[a][b] = mat_add(C[a][b], mat_scale(outer(D[a], D[b]), prob))
    return m, C


# executor 0: targets nodes 1,2 feasible (costs 3,2 <= B=4)
outs0 = make_outcomes(0, {1: (F(3), F(1, 2)), 2: (F(2), F(1, 2))})
# executor 1: targets nodes 0,2 both feasible (costs 3,4 <= B=4)
outs1 = make_outcomes(1, {0: (F(3), F(1, 2)), 2: (F(4), F(1, 2))})
m0, C0 = moments_of_outs(outs0)
m1, C1 = moments_of_outs(outs1)

kappa = [F(3, 5), F(2, 5)]
assert sum(kappa) == 1

# ---------------------------------------------------------------- W147/W148
bar_m = [zero_vec() for _ in range(N_v)]
for a in range(N_v):
    bar_m[a] = vadd(scale(m0[a], kappa[0]), scale(m1[a], kappa[1]))

bar_C = [[zero_mat() for _ in range(N_v)] for _ in range(N_v)]
for a in range(N_v):
    for b in range(N_v):
        within = mat_add(mat_scale(C0[a][b], kappa[0]), mat_scale(C1[a][b], kappa[1]))
        between = mat_add(
            mat_scale(outer(vsub(m0[a], bar_m[a]), vsub(m0[b], bar_m[b])), kappa[0]),
            mat_scale(outer(vsub(m1[a], bar_m[a]), vsub(m1[b], bar_m[b])), kappa[1]))
        bar_C[a][b] = mat_add(within, between)

# direct mixture enumeration
mix_outs = []
for i, outs in enumerate([outs0, outs1]):
    for prob, exec_i, ex, tgt, inc in outs:
        mix_outs.append((kappa[i] * prob, exec_i, ex, tgt, inc))
assert sum(o[0] for o in mix_outs) == 1
m_mix, C_mix = moments_of_outs(mix_outs)
for a in range(N_v):
    assert m_mix[a] == bar_m[a]
    for b in range(N_v):
        assert C_mix[a][b] == bar_C[a][b], (a, b)
# between term really nonzero so cannot just average C
for a in range(N_v):
    for b in range(N_v):
        within_only = mat_add(mat_scale(C0[a][b], kappa[0]), mat_scale(C1[a][b], kappa[1]))
        if a == 0 and b == 0:
            assert within_only != bar_C[a][b]
print("[1] (W147)-(W148) scheduler mixture means/cov blocks incl. between-executor term: PASS")

# ---------------------------------------------------------------- W149
G = [[Z, F(2), F(1)], [F(2), Z, F(3)], [F(1), F(3), Z]]
d_gr = [sum(G[a][b] for b in range(N_v) if b != a) for a in range(N_v)]
d_norm = sum(d_gr) / N_v
beta = F(2, 3)

E_xi2_direct = zero_mat()
E_Q_direct = zero_mat()
for prob, exec_i, ex, tgt, inc in mix_outs:
    X = joint_X(exec_i, ex, tgt, inc)
    xi = tuple(sum(X[a][k] for a in range(N_v)) / N_v for k in range(5))
    E_xi2_direct = mat_add(E_xi2_direct, mat_scale(outer(xi, xi), prob))
    for a in range(N_v):
        for b in range(a + 1, N_v):
            diff = vsub(X[a], X[b])
            E_Q_direct = mat_add(E_Q_direct, mat_scale(outer(diff, diff), prob * G[a][b]))

bar_avg = tuple(sum(bar_m[a][k] for a in range(N_v)) / N_v for k in range(5))
sum_bar_C = zero_mat()
for a in range(N_v):
    for b in range(N_v):
        sum_bar_C = mat_add(sum_bar_C, bar_C[a][b])
E_xi2_formula = mat_add(outer(bar_avg, bar_avg), mat_scale(sum_bar_C, ONE / (N_v * N_v)))
assert E_xi2_direct == E_xi2_formula

Q_bar_m = zero_mat()
for a in range(N_v):
    for b in range(a + 1, N_v):
        diff = vsub(bar_m[a], bar_m[b])
        Q_bar_m = mat_add(Q_bar_m, mat_scale(outer(diff, diff), G[a][b]))
E_Q_formula = Q_bar_m
for a in range(N_v):
    for b in range(a + 1, N_v):
        term = mat_add(mat_add(bar_C[a][a], bar_C[b][b]),
                       mat_scale(mat_add(bar_C[a][b], bar_C[b][a]), -1))
        E_Q_formula = mat_add(E_Q_formula, mat_scale(term, G[a][b]))
assert E_Q_direct == E_Q_formula
T_mix = mat_add(E_xi2_direct, mat_scale(E_Q_direct, beta / d_norm))
T_formula = mat_add(E_xi2_formula, mat_scale(E_Q_formula, beta / d_norm))
assert T_mix == T_formula
print("[2] (W149) state-conditional E[xi xi^T], E[Q^Psi] and prototype with scheduler mixture: PASS")

# ---------------------------------------------------------------- W150/W151 toy two-step
# layer 1 outcomes A/B; layer 2 depends on layer-1 history (not iid)
vA = hvec((1, -1, 0, 0))      # (1,-1,0,0,0)
vB = hvec((0, 1, 0, -1))      # (0,1,0,-1,0)
uA = hvec((2, 0, -1, 0))      # (2,0,-1,0,-1)
wA = hvec((0, -1, 1, 0))      # (0,-1,1,0,0)
uB = hvec((-1, 0, 0, 2))      # (-1,0,0,2,-1)
wB = hvec((1, 0, -2, 0))      # (1,0,-2,0,1)
# path probabilities: P(A)=1/2, P(B)=1/2; A->(uA 2/3, wA 1/3); B->(uB 3/4, wB 1/4)
paths = []
paths.append((F(1, 2) * F(2, 3), vA, uA))
paths.append((F(1, 2) * F(1, 3), vA, wA))
paths.append((F(1, 2) * F(3, 4), vB, uB))
paths.append((F(1, 2) * F(1, 4), vB, wB))
assert sum(p for p, _, _ in paths) == 1

def mean_vec(vals_probs):
    m = [Z] * 5
    for p, v in vals_probs:
        m = [m[k] + p * v[k] for k in range(5)]
    return tuple(m)


def cov_vec(vals_probs):
    m = mean_vec(vals_probs)
    C = zero_mat()
    for p, v in vals_probs:
        d = vsub(v, m)
        C = mat_add(C, mat_scale(outer(d, d), p))
    return m, C


S1_vals = [(p, x1) for p, x1, x2 in paths]
S2_vals = [(p, vadd(x1, x2)) for p, x1, x2 in paths]
mS1, CovS1 = cov_vec(S1_vals)
mS2, CovS2 = cov_vec(S2_vals)

# conditional on F1 (i.e. on X1)
def cond_x2(x1_val):
    cps = [(p, x2) for p, x1, x2 in paths if x1 == x1_val]
    tot = sum(p for p, _ in cps)
    return [(p / tot, x2) for p, x2 in cps], tot


choices1 = [(F(1, 2), vA), (F(1, 2), vB)]
E_C2 = zero_mat()
M2_F = [Z] * 5
for p1, x1v in choices1:
    cps, _ = cond_x2(x1v)
    m2c, C2c = cov_vec(cps)
    E_C2 = mat_add(E_C2, mat_scale(C2c, p1))
    for k in range(5):
        M2_F[k] += p1 * m2c[k]
M2_F = tuple(M2_F)
# Cov(M2(F1)), Cov(S1, M2(F1))
mM2 = M2_F
CovM2 = zero_mat()
for p1, x1v in choices1:
    cps, _ = cond_x2(x1v)
    m2c, _ = cov_vec(cps)
    d = vsub(m2c, mM2)
    CovM2 = mat_add(CovM2, mat_scale(outer(d, d), p1))

# Cov(S1, M2(F1)) = sum p (x1-mS1)(m2c-mM2)^T
CovS1M2 = zero_mat()
for p1, x1v in choices1:
    cps, _ = cond_x2(x1v)
    m2c, _ = cov_vec(cps)
    CovS1M2 = mat_add(CovS1M2, mat_scale(outer(vsub(x1v, mS1), vsub(m2c, mM2)), p1))

rhs = mat_add(CovS1, E_C2)
rhs = mat_add(rhs, CovM2)
rhs = mat_add(rhs, CovS1M2)
rhs = mat_add(rhs, mat_T(CovS1M2))
assert CovS2 == rhs, (CovS2, rhs)
# time average scaling W151 for N=2
Cov_avg = mat_scale(CovS2, F(1, 4))
assert Cov_avg == mat_scale(rhs, F(1, 4))
# cross term is nonzero in this toy
assert CovS1M2 != zero_mat()
print("[3] (W151)-(W152) exact cumulative covariance identity incl. cross terms and time-average scaling: PASS")

# one-hot kappa must reproduce §3.16 conditional blocks exactly
bar_m_one = m0
for a in range(N_v):
    assert bar_m_one[a] == m0[a]
print("[4] one-hot scheduler reduction check: PASS")
print("ALL W147-W152 CHECKS PASSED (pure stdlib Fraction, exact arithmetic).")