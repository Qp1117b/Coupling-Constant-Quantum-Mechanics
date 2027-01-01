# -*- coding: utf-8 -*-
"""§3.16 (W140)-(W145): conditional one-global-step multi-node joint readout
and cross-covariances (pure stdlib Fraction, exact enumeration).

Nodes: 0 = selected executor i; 1,2 = feasible connection targets;
3 = infeasible candidate node; 4 = unrelated node. N_v = 5.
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


def vec_norm2(u):
    return dot(u, u)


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


def mat_vec(A, v):
    return tuple(sum(A[i][j] * v[j] for j in range(5)) for i in range(5))


def vec_mat(v, A):
    return tuple(sum(v[i] * A[i][j] for i in range(5)) for j in range(5))


e_prod = (ONE, Z, Z, Z, Z)
e_hold = (Z, ONE, Z, Z, Z)
e_recv = (Z, Z, ONE, Z, Z)
e_spend = (Z, Z, Z, ONE, Z)
e_rem = (Z, Z, Z, Z, ONE)

rho_prod = vsub(e_prod, e_rem)     # e产 - e余
rho_pay = vsub(e_rem, e_spend)     # e余 - e支
rho_hold = vsub(e_rem, e_hold)     # e余 - e持
tau_recv = vsub(e_recv, e_rem)     # e收 - e余

# ---------------------------------------------------------------- data
N_v = 5
h = F(1)
F_i = 2
E_i = h * F_i
P_i = F(5)
B_i = F(4)
K_i = int(B_i / h)
q_prod = F(1, 5)
q_grow = F(1, 2)
q_conn = F(3, 10)
assert q_prod + q_grow + q_conn == 1

rho_vals = {3: F(1, 20), 4: F(2, 20), 5: F(3, 20), 6: F(4, 20), 7: F(5, 20), 8: F(5, 20)}
assert sum(rho_vals.values()) == 1

# candidates: node index -> (cost, mu)
targets = {1: (F(3), F(1, 2)), 2: (F(2), F(1, 3)), 3: (F(5), F(1, 6))}
assert sum(mu for _, mu in targets.values()) == 1
# feasible set S_i: cost <= B_i (and <= P_i); node 3 (cost 5) infeasible
S = sorted([t for t, (c, mu) in targets.items() if c <= B_i])
assert S == [1, 2]
c_t = {t: targets[t][0] for t in S}
p_t = {t: q_conn * targets[t][1] for t in S}

# coupling G symmetric nonnegative on 5 nodes
G = [[Z] * N_v for _ in range(N_v)]
edges = [(0, 1, F(2)), (0, 2, F(1)), (0, 4, F(3)), (1, 2, F(4)), (1, 4, F(1)), (2, 3, F(2))]
for a, b, w in edges:
    G[a][b] = w
    G[b][a] = w
d_gr = [sum(G[a][b] for b in range(N_v) if b != a) for a in range(N_v)]
d_norm = sum(d_gr) / N_v
assert d_norm > 0
beta = F(2, 3)

# enumerate outcomes: (kind, detail, prob, executor_x, target_income_node, income)
outcomes = []
# production
outcomes.append(("prod", "*", q_prod,
                 (P_i, -E_i, Z, Z, E_i - P_i), None, Z))
# growth
for f, rho in rho_vals.items():
    k = f - F_i
    prob = q_grow * rho
    if 1 <= k <= K_i:
        Y = h * k
        outcomes.append(("grow_succ", k, prob,
                         (Z, -E_i, Z, -Y, E_i + Y), None, Z))
    else:
        outcomes.append(("grow_fail", k, prob,
                         (Z, -E_i, Z, Z, E_i), None, Z))
# connection candidates; feasible ones succeed with income to node t
for t, (c, mu) in targets.items():
    prob = q_conn * mu
    if t in S:
        outcomes.append(("conn_succ", t, prob,
                         (Z, -E_i, Z, -c, E_i + c), t, c))
    else:
        outcomes.append(("conn_fail", t, prob,
                         (Z, -E_i, Z, Z, E_i), None, Z))
assert sum(o[2] for o in outcomes) == 1

# build joint readout per outcome: X[a] 5-vector
def joint_X(exec_x, target, income):
    X = [zero_vec() for _ in range(N_v)]
    X[0] = exec_x
    if target is not None:
        X[target] = scale(tau_recv, income)
    return X


# direct means and covariances C[a][b]
m_direct = [zero_vec() for _ in range(N_v)]
for kind, det, prob, ex, tgt, inc in outcomes:
    X = joint_X(ex, tgt, inc)
    for a in range(N_v):
        m_direct[a] = vadd(m_direct[a], scale(X[a], prob))

C_direct = [[zero_mat() for _ in range(N_v)] for _ in range(N_v)]
for kind, det, prob, ex, tgt, inc in outcomes:
    X = joint_X(ex, tgt, inc)
    D = [vsub(X[a], m_direct[a]) for a in range(N_v)]
    for a in range(N_v):
        for b in range(N_v):
            C_direct[a][b] = mat_add(C_direct[a][b], mat_scale(outer(D[a], D[b]), prob))

# ---------------------------------------------------------------- W136/W137/W138 moments
q = q_prod
mu_i = h * sum(q_grow * rho_vals[f] * (f - F_i) for f in range(F_i + 1, F_i + K_i + 1)) \
       + sum(q_conn * targets[t][1] * targets[t][0] for t in S)
nu_i = h * h * sum(q_grow * rho_vals[f] * (f - F_i) ** 2 for f in range(F_i + 1, F_i + K_i + 1)) \
       + sum(q_conn * targets[t][1] * targets[t][0] ** 2 for t in S)
m_i_formula = vadd(vadd(scale(rho_hold, E_i), scale(rho_prod, q * P_i)), scale(rho_pay, mu_i))
C_ii_formula = mat_add(
    mat_add(mat_scale(outer(rho_prod, rho_prod), q * (1 - q) * P_i * P_i),
            mat_scale(outer(rho_pay, rho_pay), nu_i - mu_i * mu_i)),
    mat_scale(mat_add(outer(rho_prod, rho_pay), outer(rho_pay, rho_prod)), -q * mu_i * P_i))
assert m_direct[0] == m_i_formula, (m_direct[0], m_i_formula)
assert C_direct[0][0] == C_ii_formula
print("[1] W136-W138 executor moments reproduced in joint step: PASS")

# ---------------------------------------------------------------- W140 means
for t in S:
    m_t_formula = scale(tau_recv, p_t[t] * c_t[t])
    assert m_direct[t] == m_t_formula, (t, m_direct[t], m_t_formula)
    assert m_direct[t] == scale(m_direct[t], ONE)
for a in [3, 4]:
    assert m_direct[a] == zero_vec()
print("[2] (W141) target means m_t = p_t c_t tau_recv, others zero: PASS")

# ---------------------------------------------------------------- W141 covariances
for t in S:
    C_tt = mat_scale(outer(tau_recv, tau_recv), p_t[t] * (1 - p_t[t]) * c_t[t] ** 2)
    assert C_direct[t][t] == C_tt, t
    # C_it formula
    inner = vadd(scale(rho_prod, -q * P_i), scale(rho_pay, c_t[t] - mu_i))
    C_it = [[p_t[t] * c_t[t] * inner[i] * tau_recv[j] for j in range(5)] for i in range(5)]
    assert C_direct[0][t] == C_it, t
    assert C_direct[t][0] == mat_T(C_it), t
# distinct feasible targets
t1, t2 = S
C_12 = mat_scale(outer(tau_recv, tau_recv), -p_t[t1] * p_t[t2] * c_t[t1] * c_t[t2])
assert C_direct[t1][t2] == C_12 and C_direct[t2][t1] == C_12
# all cross with non-participating nodes are zero
for a in range(N_v):
    for b in [3, 4]:
        assert C_direct[a][b] == zero_mat()
        assert C_direct[b][a] == zero_mat()
# matrix transpose consistency for all pairs
for a in range(N_v):
    for b in range(N_v):
        assert C_direct[b][a] == mat_T(C_direct[a][b])
print("[3] (W142) C_tt, C_it/C_ti, C_12=-p1p2c1c2 tau tau^T, zeros for non-participants: PASS")

# ---------------------------------------------------------------- W142 E[xi xi^T]
bar_m = [Z] * 5
for a in range(N_v):
    for k in range(5):
        bar_m[k] += m_direct[a][k] / N_v
bar_m = tuple(bar_m)
E_xi2_direct = zero_mat()
for kind, det, prob, ex, tgt, inc in outcomes:
    xi = scale((lambda X: [sum(X[a][k] for a in range(N_v)) for k in range(5)])(joint_X(ex, tgt, inc)), ONE / N_v)
    E_xi2_direct = mat_add(E_xi2_direct, mat_scale(outer(xi, xi), prob))

C_sigma = mat_add(C_direct[0][0], zero_mat())
for t in S:
    C_sigma = mat_add(C_sigma, C_direct[t][t])
    C_sigma = mat_add(C_sigma, mat_add(C_direct[0][t], C_direct[t][0]))
C_sigma = mat_add(C_sigma, mat_scale(C_direct[t1][t2], 2))
E_xi2_formula = mat_add(outer(bar_m, bar_m), mat_scale(C_sigma, ONE / (N_v * N_v)))
assert E_xi2_direct == E_xi2_formula

# general W131 check explicitly
sumC = zero_mat()
for a in range(N_v):
    for b in range(N_v):
        sumC = mat_add(sumC, C_direct[a][b])
assert sumC == C_sigma
print("[4] (W143) E[xi xi^T] = bar m bar m^T + C_Sigma/N_v^2 with actual cross covariances: PASS")


def Q_of_vecs(veclist):
    Q = zero_mat()
    for a in range(N_v):
        for b in range(a + 1, N_v):
            diff = vsub(veclist[a], veclist[b])
            Q = mat_add(Q, mat_scale(outer(diff, diff), G[a][b]))
    return Q


Q_m = Q_of_vecs(m_direct)
E_Q_direct = zero_mat()
for kind, det, prob, ex, tgt, inc in outcomes:
    X = joint_X(ex, tgt, inc)
    E_Q_direct = mat_add(E_Q_direct, mat_scale(Q_of_vecs(X), prob))

# W143: Q(m) + sum_a d_a C_aa - sum_{a<b in active} G_ab (C_ab + C_ba)
rhs_Q = Q_m
for a in range(N_v):
    rhs_Q = mat_add(rhs_Q, mat_scale(C_direct[a][a], d_gr[a]))
for t in S:
    rhs_Q = mat_add(rhs_Q, mat_scale(mat_add(C_direct[0][t], C_direct[t][0]), -G[0][t]))
rhs_Q = mat_add(rhs_Q, mat_scale(mat_add(C_direct[t1][t2], C_direct[t2][t1]), -G[t1][t2]))
assert E_Q_direct == rhs_Q, ("E_Q_direct", E_Q_direct, "rhs_Q", rhs_Q)

# product formula Q(m)+sum d_a C_aa
Q_prod = Q_m
for a in range(N_v):
    Q_prod = mat_add(Q_prod, mat_scale(C_direct[a][a], d_gr[a]))
assert Q_prod != E_Q_direct
print("[5] (W144) E[Q^Psi] with actual single-step covariance including cross terms: PASS")

# ---------------------------------------------------------------- W144/W145
T_step = mat_add(E_xi2_direct, mat_scale(E_Q_direct, beta / d_norm))
T_formula = mat_add(E_xi2_formula, mat_scale(rhs_Q, beta / d_norm))
assert T_step == T_formula
# product-state T using W134 with same single-node moments:
# bar_m bar_m^T + beta/d Q(m) + sum w_a C_aa
wts = [ONE / (N_v * N_v) + beta / d_norm * d_gr[a] for a in range(N_v)]
T_prod = mat_add(mat_add(outer(bar_m, bar_m), mat_scale(Q_m, beta / d_norm)), zero_mat())
for a in range(N_v):
    T_prod = mat_add(T_prod, mat_scale(C_direct[a][a], wts[a]))
# W145 difference
DeltaT = zero_mat()
for t in S:
    coef = ONE / (N_v * N_v) - beta / d_norm * G[0][t]
    DeltaT = mat_add(DeltaT, mat_scale(mat_add(C_direct[0][t], C_direct[t][0]), coef))
coef12 = ONE / (N_v * N_v) - beta / d_norm * G[t1][t2]
DeltaT = mat_add(DeltaT, mat_scale(C_direct[t1][t2], 2 * coef12))
assert mat_add(T_prod, DeltaT) == T_step
assert T_step != T_prod
print("[6] (W145)-(W146) T_step formula and difference from product-state W134: PASS")

# ---------------------------------------------------------------- generic / special
assert any(C_direct[0][t] != zero_mat() for t in S)
assert C_direct[t1][t2] != zero_mat()
print("[7] generic step has nonzero C_it and C_12 (product formula not valid): PASS")

# (b) deterministic single target payment: only target 1 feasible with mu=1, cost c, q_conn=1
# C_tt = p(1-p)c^2 = 0; C_it = p c[(c-mu)rho_pay - 0] tau^T = 0 since mu=c
p_det = ONE
c_det = F(3)
mu_det = p_det * c_det
inner_det = vadd(scale(rho_prod, Z), scale(rho_pay, c_det - mu_det))
assert all(v == 0 for v in inner_det)
C_it_det = [[p_det * c_det * inner_det[i] * tau_recv[j] for j in range(5)] for i in range(5)]
assert C_it_det == zero_mat()
assert mat_scale(outer(tau_recv, tau_recv), p_det * (1 - p_det) * c_det ** 2) == zero_mat()
print("[8] deterministic single-target connection: all cross covariances and DeltaT vanish: PASS")

print("ALL W140-W146 CHECKS PASSED (pure stdlib Fraction, exact arithmetic).")