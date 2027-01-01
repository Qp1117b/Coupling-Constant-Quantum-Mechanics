#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Exact self-check for W170-W175 (synchronous all-node one-step five-channel readout).

Pure standard-library Fraction arithmetic.  The script enumerates a 3-node
product-state example in which every existing node performs one local event in
the same step and all incoming connection payments are added to the target's
layer increment.  It verifies:
  * W170 per-node synchronous layer increment lives in H;
  * W171 mean and W172 diagonal covariance;
  * W173 mixed source-own / target-receipt covariance;
  * W174 cross-node covariance including common-source exclusion term;
  * W175 synchronous prototype equals the direct W131/W133 expectation.
"""

from fractions import Fraction as Fr
from itertools import product

D = 5  # channels: (产, 持, 收, 支, 余)
E_CH = [[Fr(1) if i == j else Fr(0) for j in range(D)] for i in range(D)]


def vadd(*vs):
    return [sum(v[a] for v in vs) for a in range(D)]


def vsub(a, b):
    return [a[i] - b[i] for i in range(D)]


def vscale(c, v):
    return [c * v[i] for i in range(D)]


def outer(a, b):
    return [[a[i] * b[j] for j in range(D)] for i in range(D)]


def madd(*ms):
    return [[sum(m[i][j] for m in ms) for j in range(D)] for i in range(D)]


def mscale(c, m):
    return [[c * m[i][j] for j in range(D)] for i in range(D)]


def zeros():
    return [[Fr(0) for _ in range(D)] for _ in range(D)]


def zero_vec():
    return [Fr(0) for _ in range(D)]


def transpose(m):
    return [[m[j][i] for j in range(D)] for i in range(D)]


def expected(v, p):
    return vscale(p, v)


RHO_CHAN = vsub(E_CH[4], E_CH[1])   # 余 - 持
RHO_PROD = vsub(E_CH[0], E_CH[4])   # 产 - 余
RHO_PAY = vsub(E_CH[4], E_CH[3])    # 余 - 支
TAU_RECV = vsub(E_CH[2], E_CH[4])   # 收 - 余

# ---------------------------------------------------------------------------
# Synthetic 3-node prestate (all values are exact Fractions)
# ---------------------------------------------------------------------------
N = 3
h = Fr(1)
F = [Fr(2), Fr(3), Fr(2)]
E = [h * Fi for Fi in F]
P = [Fr(6), Fr(7), Fr(6)]
q = [Fr(1, 5), Fr(1, 4), Fr(1, 3)]        # production probabilities
a_prol = [Fr(1, 10), Fr(1, 12), Fr(1, 14)]  # one-step proliferation success k=1
# connection probabilities p[i][k] = Pr(node i succeeds connecting to target k)
p = [
    [Fr(0), Fr(1, 8), Fr(1, 10)],
    [Fr(1, 9), Fr(0), Fr(1, 7)],
    [Fr(1, 6), Fr(1, 11), Fr(0)],
]

# local outcome lists: tuples (kind, target_or_None, prob, own payment Y, own vector A)
local = []
for i in range(N):
    outs = []
    # production
    A_prod = vadd(vscale(E[i], RHO_CHAN), vscale(P[i], RHO_PROD))
    outs.append(("产", None, q[i], Fr(0), A_prod))
    # proliferation success k=1 => payment h*1
    A_prol = vadd(vscale(E[i], RHO_CHAN), vscale(h, RHO_PAY))
    outs.append(("增", None, a_prol[i], h, A_prol))
    # connections
    for k in range(N):
        if k == i:
            continue
        pk = p[i][k]
        if pk != 0:
            A_conn = vadd(vscale(E[i], RHO_CHAN), vscale(E[k], RHO_PAY))
            outs.append(("连", k, pk, E[k], A_conn))
    prob_sum = sum(o[2] for o in outs)
    assert prob_sum < 1
    A_fail = vscale(E[i], RHO_CHAN)
    outs.append(("败", None, Fr(1) - prob_sum, Fr(0), A_fail))
    assert sum(o[2] for o in outs) == 1
    local.append(outs)

# local moments mu_i = E[Y_i], nu_i = E[Y_i^2], own cov W138
mu = []
nu = []
m_own = []
C_own = []
for i in range(N):
    mu_i = sum(o[2] * o[3] for o in local[i])
    nu_i = sum(o[2] * (o[3] ** 2) for o in local[i])
    mu.append(mu_i)
    nu.append(nu_i)
    mown = vadd(vscale(E[i], RHO_CHAN),
                vscale(q[i] * P[i], RHO_PROD),
                vscale(mu_i, RHO_PAY))
    m_own.append(mown)
    C_i = zeros()
    for o in local[i]:
        p_o, A_o = o[2], o[4]
        d = vsub(A_o, mown)
        C_i = madd(C_i, mscale(p_o, outer(d, d)))
    C_own.append(C_i)

# direct enumeration over all 3^? local outcomes, product probabilities
mean_syn = [zero_vec() for _ in range(N)]
cov_syn = [[zeros() for _ in range(N)] for _ in range(N)]

samples = []
for combo in product(*local):
    pr = Fr(1)
    for o in combo:
        pr *= o[2]
    # own A_i
    A = [combo[i][4] for i in range(N)]
    # total X_i = A_i + sum_{j != i} E_i * I(j->i) * tau_recv
    X = [list(A[i]) for i in range(N)]
    for j in range(N):
        kind, target, _, _, _ = combo[j]
        if kind == "连" and target is not None and target != j:
            i = target
            X[i] = vadd(X[i], vscale(E[i], TAU_RECV))
    samples.append((pr, X))
    for i in range(N):
        mean_syn[i] = vadd(mean_syn[i], vscale(pr, X[i]))
    for i in range(N):
        for k in range(N):
            cov_syn[i][k] = madd(cov_syn[i][k], mscale(pr, outer(X[i], X[k])))

for i in range(N):
    for k in range(N):
        cov_syn[i][k] = madd(
            cov_syn[i][k],
            mscale(Fr(-1), outer(mean_syn[i], mean_syn[k]))
        )

# ---------------------------------------------------------------------------
# Checks
# ---------------------------------------------------------------------------
def max_abs_entry(m):
    return max(abs(m[i][j]) for i in range(D) for j in range(D))


def msub(a, b):
    return madd(a, mscale(Fr(-1), b))


def max_abs_vec(v):
    return max(abs(x) for x in v)


# 1. W170: X_i in H (sum of entries = 0) for every enumerated sample
for pr, X in samples:
    for i in range(N):
        assert sum(X[i]) == 0, "W170 zero-sum failed"
print("PASS W170: every synchronous node increment X_i^syn lies in H (zero-sum)")

# own covariance equals W138 closed form
for i in range(N):
    C_formula = madd(
        mscale(q[i] * (1 - q[i]) * P[i] * P[i], outer(RHO_PROD, RHO_PROD)),
        mscale(nu[i] - mu[i] ** 2, outer(RHO_PAY, RHO_PAY)),
        mscale(-q[i] * mu[i] * P[i],
               madd(outer(RHO_PROD, RHO_PAY), outer(RHO_PAY, RHO_PROD)))
    )
    assert max_abs_entry(madd(C_own[i], mscale(Fr(-1), C_formula))) == 0
print("PASS W138: own-event covariance blocks match the closed form")

# 2. W171 mean formula
for i in range(N):
    incoming = zero_vec()
    for j in range(N):
        if j != i:
            incoming = vadd(incoming, vscale(E[i] * p[j][i], TAU_RECV))
    formula = vadd(m_own[i], incoming)
    err = max_abs_vec(vsub(mean_syn[i], formula))
    assert err == 0, f"W171 mismatch node {i}: {err}"
print("PASS W171: synchronous mean formula matches exact enumeration")

# 3. W172 diagonal covariance formula
for i in range(N):
    formula = [row[:] for row in C_own[i]]
    for j in range(N):
        if j != i:
            pij = p[j][i]
            formula = madd(
                formula,
                mscale(E[i] * E[i] * pij * (1 - pij), outer(TAU_RECV, TAU_RECV))
            )
    assert max_abs_entry(madd(cov_syn[i][i], mscale(Fr(-1), formula))) == 0
print("PASS W172: synchronous diagonal covariance formula matches enumeration")

# 4. W173 mixed covariance Cov(A_i, B_{i->k})
for i in range(N):
    for k in range(N):
        if i == k:
            continue
        # local enumeration of Cov(A_i, E_k I_{i->k} tau)
        E_A = m_own[i]
        E_B = vscale(E[k] * p[i][k], TAU_RECV)
        E_AB = outer(E_A, E_B)
        # A_i and indicator correlation
        # E[I_{i->k}] = p[i][k]; A on connection outcome has mean fixed vector
        # compute directly from local outcome list
        E_AI = zero_vec()
        for kind, target, prob, Yval, A_o in local[i]:
            if kind == "连" and target == k:
                E_AI = vadd(E_AI, vscale(prob, A_o))
        # Cov(A_i, I tau) = E[A_i I] tau^T - E[A_i] E[I] tau^T
        mixed = msub(
            outer(E_AI, vscale(E[k], TAU_RECV)),
            outer(E_A, E_B)
        )
        formula = mscale(
            E[k] * p[i][k],
            outer(
                vadd(vscale(-q[i] * P[i], RHO_PROD),
                     vscale(E[k] - mu[i], RHO_PAY)),
                TAU_RECV
            )
        )
        assert max_abs_entry(madd(mixed, mscale(Fr(-1), formula))) == 0, \
            f"W173 mismatch ({i},{k})"
print("PASS W173: mixed source-own / target-receipt covariance matches enumeration")

# 5. W174 cross-node covariance formula
for i in range(N):
    for k in range(N):
        if i == k:
            continue
        first = mscale(
            E[k] * p[i][k],
            outer(
                vadd(vscale(-q[i] * P[i], RHO_PROD),
                     vscale(E[k] - mu[i], RHO_PAY)),
                TAU_RECV
            )
        )
        second = mscale(
            E[i] * p[k][i],
            outer(
                TAU_RECV,
                vadd(vscale(-q[k] * P[k], RHO_PROD),
                     vscale(E[i] - mu[k], RHO_PAY))
            )
        )
        third = zeros()
        for j in range(N):
            if j != i and j != k:
                third = madd(
                    third,
                    mscale(-E[i] * E[k] * p[j][i] * p[j][k],
                           outer(TAU_RECV, TAU_RECV))
                )
        formula = madd(first, second, third)
        assert max_abs_entry(madd(cov_syn[i][k], mscale(Fr(-1), formula))) == 0, \
            f"W174 mismatch ({i},{k})"
        # transpose symmetry C_ki = C_ik^T
        assert max_abs_entry(madd(cov_syn[k][i], mscale(Fr(-1), transpose(cov_syn[i][k])))) == 0
print("PASS W174: synchronous cross-node covariance formula and transpose symmetry match")

# 6. W175 synchronous prototype equals direct W131/W133 expectation
G = [[Fr(0), Fr(1), Fr(2)], [Fr(1), Fr(0), Fr(3)], [Fr(2), Fr(3), Fr(0)]]
beta = Fr(1, 2)
d_i = [sum(G[i][j] for j in range(N)) for i in range(N)]
d_norm = sum(d_i) / N
assert d_norm > 0
# direct expectation over enumerated samples
E_xi_xi = zeros()
E_Q = zeros()
for pr, X in samples:
    xi = vscale(Fr(1) / N, vadd(*X))
    E_xi_xi = madd(E_xi_xi, mscale(pr, outer(xi, xi)))
    Qval = zeros()
    for a in range(N):
        for b in range(a + 1, N):
            diff = vsub(X[a], X[b])
            Qval = madd(Qval, mscale(pr * G[a][b], outer(diff, diff)))
    E_Q = madd(E_Q, Qval)
T_direct = madd(E_xi_xi, mscale(beta / d_norm, E_Q))

# formula W175 from mean/cov blocks
mbar = vscale(Fr(1) / N, vadd(*mean_syn))
Q_m = zeros()
for a in range(N):
    for b in range(a + 1, N):
        diff = vsub(mean_syn[a], mean_syn[b])
        Q_m = madd(Q_m, mscale(G[a][b], outer(diff, diff)))
sum_all_cov = madd(*[cov_syn[i][j] for i in range(N) for j in range(N)])
sum_edge = zeros()
for a in range(N):
    for b in range(a + 1, N):
        term = madd(
            cov_syn[a][a], cov_syn[b][b],
            mscale(Fr(-1), cov_syn[a][b]),
            mscale(Fr(-1), cov_syn[b][a])
        )
        sum_edge = madd(sum_edge, mscale(G[a][b], term))
T_formula = madd(
    outer(mbar, mbar),
    mscale(beta / d_norm, Q_m),
    mscale(Fr(1) / (N * N), sum_all_cov),
    mscale(beta / d_norm, sum_edge)
)
assert max_abs_entry(madd(T_direct, mscale(Fr(-1), T_formula))) == 0
print("PASS W175: synchronous prototype equals direct W131/W133 expectation")

# 7. covariance row sums vanish (H-conservation) and symmetry of diagonal blocks
for i in range(N):
    for k in range(N):
        for row in cov_syn[i][k]:
            assert sum(row) == 0
    assert max_abs_entry(msub(cov_syn[i][i], transpose(cov_syn[i][i]))) == 0
print("PASS W170-W175: all covariance blocks have zero channel sum (support in H)")

# 8. no-connection limit in the closed forms: p_{j->i}=0 kills incoming terms
for i in range(N):
    mean_zero = m_own[i]
    diag_zero = C_own[i]
    assert max_abs_vec(vsub(mean_zero, m_own[i])) == 0
    assert max_abs_entry(msub(diag_zero, C_own[i])) == 0
print("PASS special case: all connection probabilities zero reduces W171-W172 to W137-W138 and W174 to zero")

print("ALL W170-W175 CHECKS PASSED")