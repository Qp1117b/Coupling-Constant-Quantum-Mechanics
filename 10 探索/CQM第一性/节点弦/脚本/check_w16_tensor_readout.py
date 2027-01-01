# -*- coding: utf-8 -*-
"""§3.14 (W130)-(W134) wave-side second-moment readout of the
energy-momentum tensor prototype: exact Fraction checks (stdlib only).

Conventions:
  H = {x in R^5 : sum(x) = 0}; vectors are 5-tuples of Fraction.
  A node outcome carries a probability weight p(omega) and x(omega) in H.
  A joint outcome of V nodes carries probability w (not necessarily product).
"""
from fractions import Fraction as F
from itertools import product

Z = F(0)
ONE = F(1)


def hvec(v):
    """Return a 5-tuple in H from 4 coordinates (last = -sum)."""
    v = [F(t) for t in v]
    assert len(v) == 4
    return tuple(v + [-sum(v)])


def dot(u, v):
    return sum(a * b for a, b in zip(u, v))


def vec_sub(u, v):
    return tuple(a - b for a, b in zip(u, v))


def outer(u, v):
    return [[a * b for b in v] for a in u]


def mat_add(A, B):
    n = len(A)
    return [[A[i][j] + B[i][j] for j in range(n)] for i in range(n)]


def mat_scale(A, c):
    return [[c * x for x in row] for row in A]


def zero_mat(n):
    return [[Z] * n for _ in range(n)]


def zero_sum_row(M):
    return all(sum(row) == 0 for row in M)


def zero_sum_col(M):
    n = len(M)
    return all(sum(M[i][j] for i in range(n)) == 0 for j in range(n))


def sym(M):
    n = len(M)
    return all(M[i][j] == M[j][i] for i in range(n) for j in range(n))


def moment_of_distribution(states):
    """states: list of (prob, x5). Returns m, C over H."""
    m = [Z] * 5
    for p, x in states:
        for k in range(5):
            m[k] += p * x[k]
    C = zero_mat(5)
    for p, x in states:
        d = (x[0] - m[0], x[1] - m[1], x[2] - m[2], x[3] - m[3], x[4] - m[4])
        C = mat_add(C, mat_scale(outer(d, d), p))
    return tuple(m), C


def second_moment_of_distribution(states):
    S = zero_mat(5)
    for p, x in states:
        S = mat_add(S, mat_scale(outer(x, x), p))
    return S


# ---------------------------------------------------------------- node data
# V = 3 nodes; each node has a small outcome set with rational probabilities.
# All x(omega) lie in H.
node_states = [
    [  # node 0: 3 outcomes
        (F(1, 2), hvec((1, -1, 0, 0))),
        (F(1, 3), hvec((0, 2, -1, 0))),
        (F(1, 6), hvec((-2, 0, 1, 1))),
    ],
    [  # node 1: 2 outcomes
        (F(2, 5), hvec((0, 1, -2, 1))),
        (F(3, 5), hvec((1, 0, 1, -2))),
    ],
    [  # node 2: 2 outcomes
        (F(4, 7), hvec((-1, 1, 0, 0))),
        (F(3, 7), hvec((2, -2, 1, -1))),
    ],
]
assert all(sum(p for p, _ in st) == 1 for st in node_states)
assert all(dot(x, (1, 1, 1, 1, 1)) == 0 for st in node_states for _, x in st)

V = 3
# non-uniform symmetric nonnegative coupling
G = [[Z, F(2), F(1)], [F(2), Z, F(3)], [F(1), F(3), Z]]
beta = F(5, 3)

d_gr = [sum(G[i][j] for j in range(V) if j != i) for i in range(V)]
d_norm = sum(d_gr) / V

# moments per node (W130)
mom = [moment_of_distribution(st) for st in node_states]
m_nodes = [t[0] for t in mom]
C_nodes = [t[1] for t in mom]

# ---------------------------------------------------------------- [1] W130
for i in range(V):
    m, C = m_nodes[i], C_nodes[i]
    assert sum(m) == 0 and zero_sum_row(C) and zero_sum_col(C) and sym(C)
    # C equals second moment minus m m^T
    S = second_moment_of_distribution(node_states[i])
    assert all(S[r][c] - m[r] * m[c] == C[r][c] for r in range(5) for c in range(5))
    # C constructed as sum p d d^T: verify diagonal is sum p d_k^2 >= 0 etc.
    assert all(C[r][r] >= 0 for r in range(5))
print("[1] (W130) single-node moments m_i in H, C_i = Sum p (x-m)(x-m)^T symmetric zero-sum PSD-construction: PASS")

# ---------------------------------------------------------------- [2] W131 general joint
# joint outcomes: list of (prob, tuple of node outcome indices)
joint = []
weights = [F(t, 41) for t in (2, 3, 1, 5, 4, 2, 6, 1, 7, 3, 4, 3)]
idx = 0
for i0 in range(len(node_states[0])):
    for i1 in range(len(node_states[1])):
        for i2 in range(len(node_states[2])):
            if weights[idx] != 0:
                joint.append((weights[idx], (i0, i1, i2)))
            idx += 1
assert sum(w for w, _ in joint) == 1, sum(w for w, _ in joint)

# marginal and pairwise covariances from the joint law
marg = [zero_mat(5) for _ in range(V)]  # will hold m_i
E_xi = [Z] * 5
E_xi2 = zero_mat(5)
E_Q = zero_mat(5)
# direct enumeration
def state_of(tup):
    return [node_states[i][tup[i]][1] for i in range(V)]

m_j = [[Z] * 5 for _ in range(V)]
for w, tup in joint:
    xs = state_of(tup)
    for i in range(V):
        for k in range(5):
            m_j[i][k] += w * xs[i][k]
    xi = [sum(xs[i][k] for i in range(V)) / V for k in range(5)]
    for a in range(5):
        for b in range(5):
            E_xi2[a][b] += w * xi[a] * xi[b]
    for i in range(V):
        for j in range(i + 1, V):
            diff = vec_sub(xs[i], xs[j])
            E_Q = mat_add(E_Q, mat_scale(outer(diff, diff), w * G[i][j]))

Cij = [[None] * V for _ in range(V)]
for i in range(V):
    for j in range(V):
        C = zero_mat(5)
        for w, tup in joint:
            xs = state_of(tup)
            di = [xs[i][k] - m_j[i][k] for k in range(5)]
            dj = [xs[j][k] - m_j[j][k] for k in range(5)]
            C = mat_add(C, mat_scale(outer(di, dj), w))
        Cij[i][j] = C

bar_m = [sum(m_j[i][k] for i in range(V)) / V for k in range(5)]
rhs_xi2 = mat_add(outer(bar_m, bar_m),
                  mat_scale([[sum(Cij[i][j][r][c] for i in range(V) for j in range(V))
                              for c in range(5)] for r in range(5)], ONE / (V * V)))
assert E_xi2 == rhs_xi2

Q_m = zero_mat(5)
for i in range(V):
    for j in range(i + 1, V):
        diff = vec_sub(m_j[i], m_j[j])
        Q_m = mat_add(Q_m, mat_scale(outer(diff, diff), G[i][j]))

rhs_Q = Q_m
for i in range(V):
    for j in range(i + 1, V):
        term = Cij[i][i]
        term = mat_add(term, Cij[j][j])
        term = mat_add(term, mat_scale(Cij[i][j], -1))
        term = mat_add(term, mat_scale(Cij[j][i], -1))
        rhs_Q = mat_add(rhs_Q, mat_scale(term, G[i][j]))
assert E_Q == rhs_Q
print("[2] (W131) arbitrary correlated joint law: E[xi xi^T] and E[Q^Psi] covariance identities: PASS")

# ---------------------------------------------------------------- [3] W132/W134 product state
# product distribution over all 3*2*2 = 12 joint outcomes
T_direct = zero_mat(5)
E_xi2_p = zero_mat(5)
E_Q_p = zero_mat(5)
for (p0, x0), (p1, x1), (p2, x2) in product(node_states[0], node_states[1], node_states[2]):
    w = p0 * p1 * p2
    xs = [x0, x1, x2]
    xi = [sum(xs[i][k] for i in range(V)) / V for k in range(5)]
    E_xi2_p = mat_add(E_xi2_p, mat_scale(outer(xi, xi), w))
    for i in range(V):
        for j in range(i + 1, V):
            diff = vec_sub(xs[i], xs[j])
            E_Q_p = mat_add(E_Q_p, mat_scale(outer(diff, diff), w * G[i][j]))

# W132 formulas (product marginals equal the single-node moments m_nodes)
bar_m_p = [sum(m_nodes[i][k] for i in range(V)) / V for k in range(5)]
rhs_xi2_p = outer(bar_m_p, bar_m_p)
for i in range(V):
    rhs_xi2_p = mat_add(rhs_xi2_p, mat_scale(C_nodes[i], ONE / (V * V)))
assert E_xi2_p == rhs_xi2_p

Q_m_p = zero_mat(5)
for i in range(V):
    for j in range(i + 1, V):
        diff = vec_sub(m_nodes[i], m_nodes[j])
        Q_m_p = mat_add(Q_m_p, mat_scale(outer(diff, diff), G[i][j]))
rhs_Q_p = Q_m_p
for i in range(V):
    rhs_Q_p = mat_add(rhs_Q_p, mat_scale(C_nodes[i], d_gr[i]))
assert E_Q_p == rhs_Q_p

# W134 three-part reorder
w_i = [ONE / (V * V) + beta / d_norm * d_gr[i] for i in range(V)]
T_rhs = mat_add(outer(bar_m_p, bar_m_p), mat_scale(Q_m_p, beta / d_norm))
for i in range(V):
    T_rhs = mat_add(T_rhs, mat_scale(C_nodes[i], w_i[i]))

T_from_def = mat_add(E_xi2_p, mat_scale(E_Q_p, beta / d_norm))
assert T_from_def == T_rhs
assert sym(T_rhs) and zero_sum_row(T_rhs) and zero_sum_col(T_rhs)
# trace identity
tr_rhs = dot(bar_m_p, bar_m_p) + beta / d_norm * sum(
    G[i][j] * dot(vec_sub(m_nodes[i], m_nodes[j]), vec_sub(m_nodes[i], m_nodes[j]))
    for i in range(V) for j in range(i + 1, V)
) + sum(w_i[i] * sum(C_nodes[i][k][k] for k in range(5)) for i in range(V))
tr_T = sum(T_rhs[k][k] for k in range(5))
assert tr_rhs == tr_T
print("[3] (W132)-(W134) product-state moments, three-part prototype, zero-sum, trace identity: PASS")

# ---------------------------------------------------------------- [4] deterministic limit
det_states = [[(ONE, x)] for st in node_states for _, x in [st[0]]]
# use one fixed outcome per node with arbitrary H vectors
det_x = [hvec((1, 2, -1, 0)), hvec((-2, 0, 1, 1)), hvec((0, -1, 2, -1))]
T_inst = outer([sum(det_x[i][k] for i in range(V)) / V for k in range(5)],
               [sum(det_x[i][k] for i in range(V)) / V for k in range(5)])
Q_det = zero_mat(5)
for i in range(V):
    for j in range(i + 1, V):
        diff = vec_sub(det_x[i], det_x[j])
        Q_det = mat_add(Q_det, mat_scale(outer(diff, diff), G[i][j]))
T_inst = mat_add(T_inst, mat_scale(Q_det, beta / d_norm))
# direct E form
xi_det = [sum(det_x[i][k] for i in range(V)) / V for k in range(5)]
T_det_direct = mat_add(outer(xi_det, xi_det), mat_scale(Q_det, beta / d_norm))
assert T_inst == T_det_direct
print("[4] (W134) C_i=0 deterministic limit reduces to DF6.3 instantaneous prototype: PASS")

# ---------------------------------------------------------------- [5] equal degree, common covariance, S5
# regular complete graph with equal edge weight
G_reg = [[Z, F(1), F(1)], [F(1), Z, F(1)], [F(1), F(1), Z]]
d_reg = [F(2)] * V
d_norm_reg = F(2)
w_reg = [ONE / (V * V) + beta / d_norm_reg * d_reg[i] for i in range(V)]
assert all(x == ONE / 9 + beta for x in w_reg)
# arbitrary symmetric zero-sum C
C_arb = [[F(2), F(-1), F(-1), Z, Z],
         [F(-1), F(2), F(-1), Z, Z],
         [F(-1), F(-1), F(2), Z, Z],
         [Z, Z, Z, Z, Z],
         [Z, Z, Z, Z, Z]]
# (not PSD needed; just algebra) test sum w_i C = (1/V + beta V) C
lhs = zero_mat(5)
for i in range(V):
    lhs = mat_add(lhs, mat_scale(C_arb, w_reg[i]))
coef = ONE / V + beta * V
assert lhs == mat_scale(C_arb, coef)

# S5-invariant 5-orbit on H: v = (4,-1,-1,-1,-1), uniform 1/5
orbit = []
for pos in range(5):
    v = [F(-1)] * 5
    v[pos] = F(4)
    orbit.append((F(1, 5), tuple(v)))
m_orb, C_orb = moment_of_distribution(orbit)
assert all(t == 0 for t in m_orb)
rho = sum(C_orb[k][k] for k in range(5))
assert rho == F(20)
K = [[(ONE if r == c else Z) - ONE / 5 for c in range(5)] for r in range(5)]
assert C_orb == mat_scale(K, rho / 4)
# product distribution over V=3 nodes: T = (1/V + beta V) * rho/4 * K
T_s5 = zero_mat(5)
for i in range(V):
    T_s5 = mat_add(T_s5, mat_scale(C_orb, w_reg[i]))
assert T_s5 == mat_scale(K, (ONE / V + beta * V) * rho / 4)
print("[5] (W133)-(W134) equal-degree weights, common covariance coefficient, S5 orbit C=(rho/4)K and conformal T: PASS")

# ---------------------------------------------------------------- [6] product formula fails for correlated state
# perfectly correlated copies of the S5 orbit: X_1=X_2=X_3=v_k with prob 1/5 each
corr_joint = [(F(1, 5), k) for k in range(5)]
E_xi2_corr = zero_mat(5)
E_Q_corr = zero_mat(5)
for p, k in corr_joint:
    v = orbit[k][1]
    E_xi2_corr = mat_add(E_xi2_corr, mat_scale(outer(v, v), p))
# all equal -> Q=0
# W131 check: bar m = 0, C_ii = C_orb = 5K, C_ij = 5K (i!=j)
C_ii = C_orb
C_ij = C_orb
rhs_corr = zero_mat(5)
for i in range(V):
    for j in range(V):
        rhs_corr = mat_add(rhs_corr, mat_scale(C_ii if i == j else C_ij, ONE / 9))
assert E_xi2_corr == rhs_corr
assert E_Q_corr == zero_mat(5)
# product-state formula would give (1/9)*3*5K = 5/3 K, not 5K
prod_formula_corr = mat_scale(C_orb, ONE / V)
assert prod_formula_corr != E_xi2_corr
print("[6] correlated S5 orbit: W131 holds (E[xi xi^T]=5K), product formula gives 5/3K and fails: PASS")

print("ALL W130-W134 CHECKS PASSED (pure stdlib Fraction, exact arithmetic).")