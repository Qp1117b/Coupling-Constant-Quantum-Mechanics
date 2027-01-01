# -*- coding: utf-8 -*-
"""§3.15 (W135)-(W139): canonical per-event five-channel ledger readout
and its exact mean/covariance closed forms (pure stdlib Fraction).

Conventions:
  channel order (产,持,收,支,余), x in H = {sum x = 0}.
  rho_prod = e产 - e余, rho_pay = e余 - e支, rho_hold = e余 - e持.
"""
from fractions import Fraction as F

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


def zero_mat(n):
    return [[Z] * n for _ in range(n)]


def det3(M):
    return (M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1])
            - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0])
            + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]))


e_prod = (ONE, Z, Z, Z, Z)
e_hold = (Z, ONE, Z, Z, Z)
e_recv = (Z, Z, ONE, Z, Z)
e_spend = (Z, Z, Z, ONE, Z)
e_rem = (Z, Z, Z, Z, ONE)

rho_prod = vsub(e_prod, e_rem)   # e产 - e余
rho_pay = vsub(e_rem, e_spend)   # e余 - e支
rho_hold = vsub(e_rem, e_hold)   # e余 - e持

assert dot(rho_prod, rho_prod) == 2
assert dot(rho_pay, rho_pay) == 2
assert dot(rho_prod, rho_pay) == -1
assert all(sum(v) == 0 for v in (rho_prod, rho_pay, rho_hold))

# ---------------------------------------------------------------- synthetic node
h = F(1)
F_i = 2
E_i = h * F_i                 # 2
P_i = F(5)
B_i = F(4)
K_i = int(B_i / h)            # 4
q_prod = F(1, 5)
q_grow = F(1, 2)
q_conn = F(3, 10)
assert q_prod + q_grow + q_conn == 1

# rho_i(f) on f > F_i: f = 3..8, weights sum 20/20
rho_vals = {
    3: F(1, 20),
    4: F(2, 20),
    5: F(3, 20),
    6: F(4, 20),
    7: F(5, 20),
    8: F(5, 20),
}
assert sum(rho_vals.values()) == 1

# candidate targets t=1,2,3 with costs 3,2,5; mu = 1/2,1/3,1/6
targets = [
    (1, F(3), F(1, 2)),
    (2, F(2), F(1, 3)),
    (3, F(5), F(1, 6)),
]
assert sum(mu for _, _, mu in targets) == 1
feasible = [(t, Et, mu) for (t, Et, mu) in targets if Et <= B_i]
E_to_t = {t: min(Et, P_i) for (t, Et, mu) in targets}

# enumerate all outcomes: (kind, detail, prob, x_direct, expected via W135)
outcomes = []
# production: directly from main-model layer ledger (P_i,-E_i,0,0,E_i-P_i)
x_prod = (P_i, -E_i, Z, Z, E_i - P_i)
outcomes.append(("prod", "*", q_prod, x_prod))
# growth f = 3..8; k=f-F_i
for f, rho in rho_vals.items():
    k = f - F_i
    prob = q_grow * rho
    if 1 <= k <= K_i:
        Y = h * k
        x = (Z, -E_i, Z, -Y, E_i + Y)
        outcomes.append(("grow_succ", (f, k), prob, x))
    else:
        x = (Z, -E_i, Z, Z, E_i)
        outcomes.append(("grow_fail", (f, k), prob, x))
# connection targets
for t, Et, mu in targets:
    prob = q_conn * mu
    if t in [tt for tt, _, _ in feasible]:
        Y = E_to_t[t]
        x = (Z, -E_i, Z, -Y, E_i + Y)
        outcomes.append(("conn_succ", t, prob, x))
    else:
        x = (Z, -E_i, Z, Z, E_i)
        outcomes.append(("conn_fail", t, prob, x))

assert sum(p for _, _, p, _ in outcomes) == 1

# check each direct x equals W135 formula
for kind, detail, prob, x in outcomes:
    Z_ind = ONE if kind == "prod" else Z
    if kind == "grow_succ":
        Y = h * detail[1]
    elif kind == "conn_succ":
        Y = E_to_t[detail]
    else:
        Y = Z
    x135 = vadd(vadd(scale(rho_hold, E_i), scale(rho_prod, P_i * Z_ind)), scale(rho_pay, Y))
    assert x == x135, (kind, detail, x, x135)
    assert sum(x) == 0 and all(v == int(v) for v in x)
print("[1] (W135) outcome table matches main-model layer ledger; x in H; Z*Y=0 decomposition: PASS")

# direct moments by enumeration
m_direct = [Z] * 5
for _, _, p, x in outcomes:
    m_direct = [a + p * b for a, b in zip(m_direct, x)]
C_direct = zero_mat(5)
for _, _, p, x in outcomes:
    d = [x[i] - m_direct[i] for i in range(5)]
    C_direct = mat_add(C_direct, mat_scale(outer(d, d), p))

# formulas W136
mu_i = h * sum(q_grow * rho_vals[f] * (f - F_i) for f in range(F_i + 1, F_i + K_i + 1)) \
       + sum(q_conn * mu * E_to_t[t] for (t, Et, mu) in feasible)
nu_i = h * h * sum(q_grow * rho_vals[f] * (f - F_i) ** 2 for f in range(F_i + 1, F_i + K_i + 1)) \
       + sum(q_conn * mu * E_to_t[t] ** 2 for (t, Et, mu) in feasible)

# direct E[Y], E[Y^2] from outcomes
EY_direct = Z
EY2_direct = Z
for kind, detail, p, x in outcomes:
    if kind == "grow_succ":
        Yv = h * detail[1]
    elif kind == "conn_succ":
        Yv = E_to_t[detail]
    else:
        Yv = Z
    EY_direct += p * Yv
    EY2_direct += p * Yv * Yv
assert mu_i == EY_direct and nu_i == EY2_direct
print("[2] (W136) mu_i, nu_i sums match direct enumeration: mu=%s, nu=%s: PASS" % (mu_i, nu_i))

# W137 mean
m_formula = vadd(vadd(scale(rho_hold, E_i), scale(rho_prod, q_prod * P_i)), scale(rho_pay, mu_i))
assert tuple(m_direct) == m_formula
assert sum(m_formula) == 0
print("[3] (W137) m_i = E_i rho_hold + q P_i rho_prod + mu_i rho_pay: PASS")

# W138 covariance
term1 = mat_scale(outer(rho_prod, rho_prod), q_prod * (1 - q_prod) * P_i * P_i)
term2 = mat_scale(outer(rho_pay, rho_pay), nu_i - mu_i * mu_i)
term3 = mat_scale(mat_add(outer(rho_prod, rho_pay), outer(rho_pay, rho_prod)), -q_prod * mu_i * P_i)
C_formula = mat_add(mat_add(term1, term2), term3)
assert C_direct == C_formula
# matrix factorization A Sigma A^T
A_cols = [scale(rho_prod, P_i), rho_pay]
Sigma = [[q_prod * (1 - q_prod), -q_prod * mu_i],
         [-q_prod * mu_i, nu_i - mu_i * mu_i]]
C_factor = zero_mat(5)
for r in range(2):
    for c in range(2):
        C_factor = mat_add(C_factor, mat_scale(outer(A_cols[r], A_cols[c]), Sigma[r][c]))
assert C_formula == C_factor
# Sigma PSD: principal minors nonnegative
assert Sigma[0][0] >= 0 and Sigma[1][1] >= 0
detSigma = Sigma[0][0] * Sigma[1][1] - Sigma[0][1] * Sigma[1][0]
assert detSigma == q_prod * ((1 - q_prod) * nu_i - mu_i * mu_i)
assert detSigma >= 0
# rank <= 2: all 3x3 minors of C vanish
from itertools import combinations
for rows in combinations(range(5), 3):
    for cols in combinations(range(5), 3):
        sub = [[C_formula[i][j] for j in cols] for i in rows]
        assert det3(sub) == 0
# symmetry and zero-sum rows/cols
assert all(C_formula[i][j] == C_formula[j][i] for i in range(5) for j in range(5))
assert all(sum(row) == 0 for row in C_formula)
assert all(sum(C_formula[i][j] for i in range(5)) == 0 for j in range(5))
print("[4] (W138) covariance closed form, A Sigma A^T, Sigma PSD, rank<=2, zero-sum: PASS")

# W139 trace
tr_direct = sum(C_direct[i][i] for i in range(5))
tr_formula = 2 * q_prod * (1 - q_prod) * P_i * P_i + 2 * (nu_i - mu_i * mu_i) + 2 * q_prod * mu_i * P_i
assert tr_direct == tr_formula
# mean norm^2 and deterministic hold norm^2
assert dot(rho_hold, rho_hold) == 2
print("[5] (W139) trace formula: tr C_i=%s: PASS" % tr_formula)

# ---------------------------------------------------------------- special limits
def enumerate_with(qp, qg, qc, Bval):
    """small independent check of special limits using the same W135 formula."""
    Kv = int(F(Bval) / h)
    outs = []
    outs.append((qp, vadd(scale(rho_prod, P_i), scale(rho_hold, E_i))))
    for f, rho in rho_vals.items():
        k = f - F_i
        p = qg * rho
        if 1 <= k <= Kv:
            outs.append((p, vadd(scale(rho_hold, E_i), scale(rho_pay, h * k))))
        else:
            outs.append((p, scale(rho_hold, E_i)))
    feas = [(t, Et, mu) for (t, Et, mu) in targets if Et <= Bval]
    for t, Et, mu in targets:
        p = qc * mu
        if t in [tt for tt, _, _ in feas]:
            outs.append((p, vadd(scale(rho_hold, E_i), scale(rho_pay, min(Et, P_i)))))
        else:
            outs.append((p, scale(rho_hold, E_i)))
    assert sum(p for p, _ in outs) == 1
    return outs


def direct_C(outs):
    m = [Z] * 5
    for p, x in outs:
        m = [a + p * b for a, b in zip(m, x)]
    C = zero_mat(5)
    for p, x in outs:
        d = [x[i] - m[i] for i in range(5)]
        C = mat_add(C, mat_scale(outer(d, d), p))
    return tuple(m), C

# (a) K=0, no success payments: q_prod=1/2, growth fail=1/2 -> C = q(1-q) P^2 rho_prod rho_prod^T
outs_a = enumerate_with(F(1, 2), F(1, 2), Z, 0)
m_a, C_a = direct_C(outs_a)
assert C_a == mat_scale(outer(rho_prod, rho_prod), F(1, 4) * P_i * P_i)
assert m_a == vadd(scale(rho_hold, E_i), scale(rho_prod, F(1, 2) * P_i))
# (b) pure failure q_grow=1, B=0 -> C=0, m=E_i rho_hold
outs_b = enumerate_with(Z, ONE, Z, 0)
m_b, C_b = direct_C(outs_b)
assert C_b == zero_mat(5) and m_b == scale(rho_hold, E_i)
# (c) pure payment: deterministic single feasible target (t=1 only, mu=1) -> C=0
# use targets with single mu=1 handled manually
outs_c = [(ONE, vadd(scale(rho_hold, E_i), scale(rho_pay, F(3))))]
m_c, C_c = direct_C(outs_c)
assert C_c == zero_mat(5) and m_c == vadd(scale(rho_hold, E_i), scale(rho_pay, F(3)))
print("[6] special limits: no-success binary production covariance, failure-only deterministic, single-target payment deterministic: PASS")

# ---------------------------------------------------------------- S5 non-automaticity
# m_i contains nonzero deterministic maintenance vector, not S5 invariant
assert tuple(m_direct) == m_formula
m0 = scale(rho_hold, E_i)
assert m0 == (Z, -E_i, Z, Z, E_i)
assert not all(x == m0[0] for x in m0)   # not S5-invariant constant vector
# span of rho_prod, rho_pay is only 2-dimensional
assert rho_prod != rho_pay
print("[7] canonical readout fixes channel directions and has nonzero m0=E_i rho_hold: S5 invariance is not automatic: PASS")

print("ALL W135-W139 CHECKS PASSED (pure stdlib Fraction, exact arithmetic).")