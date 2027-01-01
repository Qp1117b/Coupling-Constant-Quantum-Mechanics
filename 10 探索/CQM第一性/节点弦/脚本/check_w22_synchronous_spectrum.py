# -*- coding: utf-8 -*-
"""§3.20 (W166)-(W169): synchronous all-node fixed-step T stationary readout
covariance and discrete spectral density (pure stdlib Fraction, exact).

Model: two-dimensional stable synchronous closed-loop state
    z_{n+1} = M z_n + w_n,  X_n = xbar + H z_n + eta_n,
with M rational, rho(M)<1; noise blocks Sigma^ww, Sigma^weta, R constant.
Checks:
  [1] W166 discrete Lyapunov equation and series fixed point (exact)
  [2] W167 stationary lag covariance matches time-invariant W163
  [3] W168-W169 Hermitian spectral density and exact geometric-resolvent
      identity at omega*T = 0, pi/2, pi (complex Fractions).
"""
from fractions import Fraction as F

Z = F(0)
ONE = F(1)


def zeros(p, q):
    return [[Z for _ in range(q)] for _ in range(p)]


def eye(n):
    A = zeros(n, n)
    for i in range(n):
        A[i][i] = ONE
    return A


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


def solve_linear(A, b):
    n = len(A)
    M = [list(A[i]) + [b[i]] for i in range(n)]
    for col in range(n):
        piv = None
        for r in range(col, n):
            if M[r][col] != 0:
                piv = r
                break
        assert piv is not None, "singular system"
        if piv != col:
            M[col], M[piv] = M[piv], M[col]
        pv = M[col][col]
        M[col] = [x / pv for x in M[col]]
        for r in range(n):
            if r == col:
                continue
            factor = M[r][col]
            if factor != 0:
                M[r] = [M[r][j] - factor * M[col][j] for j in range(n + 1)]
    return [M[i][n] for i in range(n)]


def solve_lyapunov(M, Sigma):
    d = len(M)
    n = d * d
    A = zeros(n, n)
    b = [Z] * n
    for i in range(d):
        for j in range(d):
            row = i * d + j
            b[row] = Sigma[i][j]
            for p in range(d):
                for q in range(d):
                    col = p * d + q
                    A[row][col] = (ONE if (i == p and j == q) else Z) - M[i][p] * M[j][q]
    x = solve_linear(A, b)
    return [[x[i * d + j] for j in range(d)] for i in range(d)]


# ---- rational matrices ----
d, r = 2, 5
M = [[F(1, 2), F(1, 4)], [Z, F(1, 3)]]
H = [[F(1, 2), F(1, 3)],
     [F(1, 3), F(-1, 2)],
     [F(1, 4), F(1, 5)],
     [F(2, 3), F(1, 6)],
     [F(-1, 5), F(1, 2)]]
Sigma_ww = [[F(1, 2), F(1, 6)], [F(1, 6), F(1, 3)]]
Sigma_we = [[F(1, 4), F(-1, 5), F(1, 6), F(1, 10), F(-1, 8)],
            [F(1, 7), F(1, 4), F(-1, 6), F(1, 12), F(1, 9)]]
R = [[F(1, 2) if i == j else F(0) for j in range(r)] for i in range(r)]
# add a small symmetric non-diagonal part
for i in range(r):
    for j in range(r):
        if i < j:
            v = F(1, 10) * F((i + j) % 3 - 1)
            R[i][j] = v
            R[j][i] = v
# Make R positive semidefinite by adding diagonal shift
for i in range(r):
    R[i][i] += F(1, 2)

# Verify rho(M)<1 via explicit eigenvalues for this upper triangular M
assert M[0][0] == F(1, 2) and M[1][1] == F(1, 3) and M[1][0] == 0

# ---- [1] W166 Lyapunov ----
P = solve_lyapunov(M, Sigma_ww)
assert P == mat_T(P), "P not symmetric"
res = mat_sub(P, mat_add(mat_mul(mat_mul(M, P), mat_T(M)), Sigma_ww))
assert res == zeros(d, d), res
# Finite truncation + explicit tail equals P using the resolvent identity
K = 5
S = zeros(d, d)
Mk = eye(d)
for k in range(K):
    S = mat_add(S, mat_mul(mat_mul(Mk, Sigma_ww), mat_T(Mk)))
    Mk = mat_mul(M, Mk)
# tail: sum_{k=K}^\infty M^k Sigma (M^T)^k = M^K P (M^T)^K
P_from_W165_tail = mat_add(S, mat_mul(mat_mul(Mk, P), mat_T(Mk)))
assert P_from_W165_tail == P
print("[1] (W166) discrete Lyapunov P=MPM^T+Sigma and series fixed point: PASS")

# ---- [2] W167 stationary lags vs time-invariant W163 ----
Q = mat_add(mat_mul(mat_mul(M, P), mat_T(H)), Sigma_we)
C0 = mat_add(mat_mul(mat_mul(H, P), mat_T(H)), R)


def lag(k):
    assert k >= 1
    Pk = eye(d)
    for _ in range(k - 1):
        Pk = mat_mul(M, Pk)
    # C(k)=H M^{k-1} Q
    return mat_mul(mat_mul(H, Pk), Q)


# W163 time-invariant at n=m+1: H M P H^T + H Sigma^{weta}
C1 = lag(1)
C1_W163 = mat_add(mat_mul(mat_mul(mat_mul(H, M), P), mat_T(H)), mat_mul(H, Sigma_we))
assert C1 == C1_W163
# W163 n=m+2: H M^2 P H^T + H M Sigma^{weta}
C2 = lag(2)
C2_W163 = mat_add(mat_mul(mat_mul(mat_mul(H, mat_mul(M, M)), P), mat_T(H)),
                  mat_mul(mat_mul(H, M), Sigma_we))
assert C2 == C2_W163
print("[2] (W167) stationary lag blocks agree with time-invariant W163: PASS")

# ---- complex Fraction arithmetic ----
def cadd(a, b):
    return (a[0] + b[0], a[1] + b[1])


def csub(a, b):
    return (a[0] - b[0], a[1] - b[1])


def cneg(a):
    return (-a[0], -a[1])


def cmul(a, b):
    return (a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0])


def cdiv(a, b):
    den = b[0] * b[0] + b[1] * b[1]
    assert den != 0
    return ((a[0] * b[0] + a[1] * b[1]) / den,
            (a[1] * b[0] - a[0] * b[1]) / den)


def conj(a):
    return (a[0], -a[1])


def cpow(a, n):
    res = (ONE, Z)
    base = a
    while n:
        if n & 1:
            res = cmul(res, base)
        base = cmul(base, base)
        n >>= 1
    return res


def czeros(p, q):
    return [[(Z, Z) for _ in range(q)] for _ in range(p)]


def ceye(n):
    A = czeros(n, n)
    for i in range(n):
        A[i][i] = (ONE, Z)
    return A


def caddm(A, B):
    return [[cadd(A[i][j], B[i][j]) for j in range(len(A[0]))] for i in range(len(A))]


def cmulm(A, B):
    p, q, rr = len(A), len(B), len(B[0])
    assert len(A[0]) == q
    return [[sumc([cmul(A[i][k], B[k][j]) for k in range(q)]) for j in range(rr)] for i in range(p)]


def sumc(xs):
    out = (Z, Z)
    for x in xs:
        out = cadd(out, x)
    return out


def cscale(A, c):
    return [[cmul(c, x) for x in row] for row in A]


def inv2(A):
    assert len(A) == 2 and len(A[0]) == 2
    a, b, c, dd = A[0][0], A[0][1], A[1][0], A[1][1]
    det = csub(cmul(a, dd), cmul(b, c))
    return [[cdiv(dd, det), cdiv(cneg(b), det)],
            [cdiv(cneg(c), det), cdiv(a, det)]]


def Hc(A):
    return [[conj(A[j][i]) for j in range(len(A))] for i in range(len(A[0]))]


# reals to complex
Hc0 = [[(x, Z) for x in row] for row in H]
Qc = [[(x, Z) for x in row] for row in Q]


def direct_term_k(z, k):
    # z^k H M^{k-1} Q
    Mk = eye(d)
    for _ in range(k - 1):
        Mk = mat_mul(Mk, M)
    Mk_c = [[(x, Z) for x in row] for row in Mk]
    return cmulm(cmulm(Hc0, cscale(Mk_c, cpow(z, k))), Qc)


for label, z in [("0", (ONE, Z)), ("pi/2", (Z, -ONE)), ("pi", (-ONE, Z))]:
    I = ceye(d)
    zM = cscale([[(x, Z) for x in row] for row in M], z)
    A = caddm(I, cscale(zM, (-ONE, Z)))  # I - z M
    X = inv2(A)
    # check inverse
    assert cmulm(A, X) == I
    positive = cmulm(cmulm(Hc0, X), Qc)
    positive = cscale(positive, z)
    zbar = conj(z)
    zbarM = cscale([[(x, Z) for x in row] for row in M], zbar)
    A2 = caddm(I, cscale(zbarM, (-ONE, Z)))  # I - zbar M
    X2 = inv2(A2)
    # Q^T (I - zbar M^T)^-1 H^T, with (I - zbar M^T) = (I - zbar M)^T
    A2T = [[A2[j][i] for j in range(d)] for i in range(d)]
    X2T = inv2(A2T)
    negative = cscale(cmulm(cmulm(Hc(Qc), X2T), Hc(Hc0)), zbar)
    S_formula = caddm(caddm([[(x, Z) for x in row] for row in C0], positive), negative)
    # Hermitian check
    assert S_formula == Hc(S_formula), label
    # geometric partial sum + tail identity:
    K = 4
    S_part = czeros(r, r)
    for k in range(1, K + 1):
        S_part = caddm(S_part, direct_term_k(z, k))
    # tail positive from k=K+1: z^{K+1} H M^K (I-zM)^-1 Q
    MK = eye(d)
    for _ in range(K):
        MK = mat_mul(MK, M)
    MK_c = [[(x, Z) for x in row] for row in MK]
    tail_pos = cmulm(cmulm(cmulm(Hc0, cscale(MK_c, cpow(z, K + 1))), X), Qc)
    S_total = caddm(S_part, tail_pos)
    # negative counterpart = Hermitian conjugate of total positive sum
    S_total = caddm(S_total, Hc(S_total))
    S_total = caddm(S_total, [[(C0[i][j], Z) for j in range(r)] for i in range(r)])
    assert S_total == S_formula, label
    print(f"    omega*T={label}: Hermitian and geometric-resolvent identity PASS")

print("[3] (W168)-(W169) discrete spectral density and exact resolvent sum: PASS")
print("ALL W166-W169 CHECKS PASSED (pure stdlib Fraction, exact arithmetic).")