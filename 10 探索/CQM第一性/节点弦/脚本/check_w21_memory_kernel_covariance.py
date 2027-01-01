# -*- coding: utf-8 -*-
"""§3.19 (W159)-(W165): synchronous all-node single-memory-kernel readout
covariance interface (pure stdlib Fraction, exact arithmetic).

The check uses a two-coordinate-block linearized system
    z_{n+1} = M_n z_n + w_n,  z_n = (u_n, v_n),
    X_n     = xbar_n + H_n z_n + eta_n,
with time-varying 2x2 blocks A_n,B_n,C_n,D_n, nonzero cross covariance
Cov(w_n, eta_n), and exact finite-distribution paths over three steps.
The coordinate blocks (u,v) are purely algebraic, not a reference node.
Checks:
  [1] W159 & W161 state covariance recursion
  [2] W162 same-step readout covariance
  [3] W163 cross-step readout covariance via block propagator
  [4] W164 coordinate-block Volterra representation of the same kernel
  [5] W165 unrolled covariance formula
"""
from fractions import Fraction as F
from itertools import product

Z = F(0)
ONE = F(1)


def zeros(p, q):
    return [[Z for _ in range(q)] for _ in range(p)]


def eye(n):
    M = zeros(n, n)
    for i in range(n):
        M[i][i] = ONE
    return M


def mat_add(A, B):
    return [[A[i][j] + B[i][j] for j in range(len(A[0]))] for i in range(len(A))]


def mat_sub(A, B):
    return [[A[i][j] - B[i][j] for j in range(len(A[0]))] for i in range(len(A))]


def mat_scale(A, c):
    return [[c * x for x in row] for row in A]


def mat_mul(A, B):
    p, q, r = len(A), len(B), len(B[0])
    assert len(A[0]) == q
    return [[sum(A[i][k] * B[k][j] for k in range(q)) for j in range(r)]
            for i in range(p)]


def mat_T(A):
    return [[A[i][j] for i in range(len(A))] for j in range(len(A[0]))]


def mv(A, v):
    return tuple(sum(A[i][j] * v[j] for j in range(len(v))) for i in range(len(A)))


def vadd(u, v):
    return tuple(a + b for a, b in zip(u, v))


def vsub(u, v):
    return tuple(a - b for a, b in zip(u, v))


def scale(u, c):
    return tuple(c * a for a in u)


def outer(u, v):
    return [[a * b for b in v] for a in u]


def hvec(v4):
    v = [F(x) for x in v4]
    return tuple(v + [-sum(v)])


def block2(A, B, C, D):
    du, dv = len(A), len(D)
    assert len(A[0]) == du and len(B) == du and len(B[0]) == dv
    assert len(C) == dv and len(C[0]) == du and len(D[0]) == dv
    M = []
    for i in range(du):
        M.append(list(A[i]) + list(B[i]))
    for i in range(dv):
        M.append(list(C[i]) + list(D[i]))
    return M


du = 2
dv = 2
d = du + dv
r = 5
Nstep = 3          # transitions 0,1,2 => states z0..z3
Nread = 3          # readouts X0,X1,X2

# Time-varying block matrices
A = [
    [[ONE, Z], [Z, F(1, 2)]],
    [[F(1, 2), ONE], [Z, ONE]],
    [[ONE, F(1, 3)], [Z, F(1, 2)]],
]
B = [
    [[ONE, ONE], [Z, ONE]],
    [[Z, ONE], [ONE, Z]],
    [[ONE, Z], [F(1, 2), ONE]],
]
C = [
    [[ONE, Z], [ONE, ONE]],
    [[F(1, 2), Z], [Z, ONE]],
    [[ONE, ONE], [Z, F(1, 2)]],
]
D = [
    [[F(1, 2), Z], [Z, F(1, 3)]],
    [[ONE, Z], [F(1, 2), F(1, 2)]],
    [[F(1, 3), ONE], [Z, F(1, 2)]],
]
M = [block2(A[n], B[n], C[n], D[n]) for n in range(Nstep)]

# Readout maps H_n: 5 x 4
H = []
for n in range(Nread):
    # arbitrary exact maps; columns need not be restricted for covariance algebra
    Hn = [[F((n + 1) * (i + 1) + (j + 1) * (i - j)) for j in range(d)]
          for i in range(r)]
    H.append(Hn)

# One-step noise outcomes: 4 +/- pairs (8 outcomes), equal probability 1/8.
# State coordinates: (u1,u2,v1,v2); readout coordinates in H (zero-sum).
state_dirs = [
    (ONE, Z, Z, Z),
    (Z, ONE, Z, Z),
    (Z, Z, ONE, ONE),
    (Z, Z, ONE, -ONE),
]
read_dirs = [
    hvec((1, -1, 0, 0)),
    hvec((0, 1, -1, 0)),
    hvec((0, 0, 1, -1)),
    hvec((0, 0, 0, 1)),
]


def per_step_noise(n):
    """Return 8 pairs (w, eta), each probability 1/8, zero mean."""
    outs = []
    for j in range(4):
        w = scale(state_dirs[j], F(n + 1))
        eta = scale(read_dirs[j], F(n + 2))
        outs.append((w, eta, F(1, 8)))
        outs.append((scale(w, -ONE), scale(eta, -ONE), F(1, 8)))
    assert sum(p for _, _, p in outs) == 1
    return outs


noise = [per_step_noise(n) for n in range(Nstep)]


def noise_moments(n):
    outs = noise[n]
    Sww = zeros(d, d)
    Sww_eta = zeros(d, r)
    Se_eta = zeros(r, r)
    for w, eta, p in outs:
        Sww = mat_add(Sww, mat_scale(outer(w, w), p))
        Sww_eta = mat_add(Sww_eta, mat_scale(outer(w, eta), p))
        Se_eta = mat_add(Se_eta, mat_scale(outer(eta, eta), p))
    return Sww, Sww_eta, Se_eta


Sww = []
Swe = []
See = []
for n in range(Nstep):
    s1, s2, s3 = noise_moments(n)
    Sww.append(s1)
    Swe.append(s2)
    See.append(s3)

# ---------------------------------------------------------------- enumerate paths
z_init = (ONE, Z, -ONE, Z)
paths = []
for init_sign in (1, -1):
    z0 = tuple(F(init_sign) * x for x in z_init)
    p_init = F(1, 2)
    for o0, o1, o2 in product(range(8), repeat=3):
        prob = p_init * F(1, 8) ** 3
        os = (o0, o1, o2)
        zs = [z0]
        z = z0
        for n in range(Nstep):
            w, _, _ = noise[n][os[n]]
            z = vadd(mv(M[n], z), w)
            zs.append(z)
        Xs = []
        for n in range(Nread):
            _, eta, _ = noise[n][os[n]]
            Xs.append(vadd(mv(H[n], zs[n]), eta))
        paths.append((prob, zs, Xs))
assert sum(p for p, _, _ in paths) == 1


def cov_vecs(vals_probs):
    mean = tuple(sum(p * v[k] for p, v in vals_probs) for k in range(len(vals_probs[0][1])))
    C = zeros(len(mean), len(mean))
    for p, v in vals_probs:
        dv = vsub(v, mean)
        C = mat_add(C, mat_scale(outer(dv, dv), p))
    return mean, C


def cov_cross(vals_probs_xy):
    m1 = tuple(sum(p * x[k] for p, x, y in vals_probs_xy) for k in range(len(vals_probs_xy[0][1])))
    m2 = tuple(sum(p * y[k] for p, x, y in vals_probs_xy) for k in range(len(vals_probs_xy[0][2])))
    C = zeros(len(m1), len(m2))
    for p, x, y in vals_probs_xy:
        C = mat_add(C, mat_scale(outer(vsub(x, m1), vsub(y, m2)), p))
    return C


P_direct = []
for n in range(Nstep + 1):
    _, Pn = cov_vecs([(p, zs[n]) for p, zs, _ in paths])
    P_direct.append(Pn)

X_direct = []
X_means = []
for n in range(Nread):
    mn, Cn = cov_vecs([(p, Xs[n]) for p, _, Xs in paths])
    X_means.append(mn)
    X_direct.append(Cn)

# ---------------------------------------------------------------- [1] W159-W160
P_rec = [P_direct[0]]
for n in range(Nstep):
    Pn1 = mat_add(mat_mul(mat_mul(M[n], P_rec[n]), mat_T(M[n])), Sww[n])
    P_rec.append(Pn1)
    assert Pn1 == P_direct[n + 1], n
assert P_direct[1] != zeros(d, d)
print("[1] (W159)-(W161) state covariance recursion with nonzero cross-block M_n and noise: PASS")

# ---------------------------------------------------------------- [2] W162 same-step
for n in range(Nread):
    calc = mat_add(mat_mul(mat_mul(H[n], P_direct[n]), mat_T(H[n])), See[n])
    assert calc == X_direct[n], n
print("[2] (W162) same-step readout covariance H_n P_n H_n^T + R_n: PASS")


# ---------------------------------------------------------------- [3] W162 cross-step
def Phi(n, m):
    """Full state propagator from z_m to z_n, n >= m."""
    assert n >= m
    R = eye(d)
    for k in range(n - 1, m - 1, -1):
        R = mat_mul(R, M[k])
    return R


for n in range(Nread):
    for m in range(n):
        C_direct = cov_cross([(p, Xs[n], Xs[m]) for p, _, Xs in paths])
        C_calc = mat_add(
            mat_mul(mat_mul(mat_mul(H[n], Phi(n, m)), P_direct[m]), mat_T(H[m])),
            mat_mul(mat_mul(H[n], Phi(n, m + 1)), Swe[m]),
        )
        assert C_calc == C_direct, (n, m)
# cross covariance is genuinely nonzero
assert cov_cross([(p, Xs[1], Xs[0]) for p, _, Xs in paths]) != zeros(r, r)
print("[3] (W163) cross-step readout covariance via Phi_{n,m} and Cov(w_m,eta_m): PASS")


# ---------------------------------------------------------------- [4] W163 memory kernel
def K_C(n, lag):
    """W60: K_C(n,0)=A_n; K_C(n,m)=B_n D_{n-1}...D_{n-m+1} C_{n-m}."""
    assert lag <= n
    if lag == 0:
        return A[n]
    R = B[n]
    for k in range(n - 1, n - lag, -1):
        R = mat_mul(R, D[k])
    R = mat_mul(R, C[n - lag])
    return R


# boundary propagator G[n][m] = [Phi(n,m)]_{uu}
def G(n, m):
    P = Phi(n, m)
    return [[P[i][j] for j in range(du)] for i in range(du)]


# check Volterra recursion for all m<=n up to state 3
for m in range(Nstep + 1):
    assert G(m, m) == eye(du)
    for n in range(m, Nstep):
        rhs = mat_mul(A[n], G(n, m))
        for j in range(m, n):
            rhs = mat_add(rhs, mat_mul(K_C(n, n - j), G(j, m)))
        assert rhs == G(n + 1, m), (n, m)
# explicit 2-step hidden feedback kernel contribution at n=2 is nonzero
assert K_C(2, 2) != zeros(du, du)
print("[4] (W164) coordinate-block propagator Volterra recursion with the single W60 kernel: PASS")


# ---------------------------------------------------------------- [5] W164 unrolled
for n in range(Nstep + 1):
    P_un = mat_add(
        mat_mul(mat_mul(Phi(n, 0), P_direct[0]), mat_T(Phi(n, 0))),
        zeros(d, d),
    )
    for k in range(n):
        Phi_k = Phi(n, k + 1)
        P_un = mat_add(P_un, mat_mul(mat_mul(Phi_k, Sww[k]), mat_T(Phi_k)))
    assert P_un == P_direct[n], n
print("[5] (W165) unrolled state covariance with initial P_0 and propagated noise terms: PASS")
print("ALL W159-W165 CHECKS PASSED (pure stdlib Fraction, exact arithmetic).")