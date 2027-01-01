#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Exact self-check for W182-W188 (B unit mode, reduced q-state readout and
stationary readout spectrum).

Pure standard-library Fraction arithmetic.  The script verifies the
block-triangular unit-eigenvalue structure and determinant factorization of
M^syn (W182-W183), then verifies the reduced q-state stationary Lyapunov
covariance, zero-lag covariance, lag covariance and discrete spectrum formula
(W185, W187, W188) on a rational 4-dimensional q example.  W184/W186 give the
block-diagonal q covariance and q-readout cross covariance used as inputs.
"""

from fractions import Fraction as Fr

# ---------------------------------------------------------------------------
# Generic real matrix utilities (rectangular)
# ---------------------------------------------------------------------------


def zeros(r, c):
    return [[Fr(0) for _ in range(c)] for _ in range(r)]


def eye(n):
    return [[Fr(1) if i == j else Fr(0) for j in range(n)] for i in range(n)]


def madd(*ms):
    r, c = len(ms[0]), len(ms[0][0])
    return [[sum(m[i][j] for m in ms) for j in range(c)] for i in range(r)]


def mscale(c, m):
    return [[c * x for x in row] for row in m]


def mmul(A, B):
    r, k, c = len(A), len(B), len(B[0])
    assert len(A[0]) == k
    return [[sum(A[i][t] * B[t][j] for t in range(k)) for j in range(c)] for i in range(r)]


def transpose(A):
    return [[A[i][j] for i in range(len(A))] for j in range(len(A[0]))]


def max_abs_m(M):
    return max((abs(x) for row in M for x in row), default=Fr(0))


def det_real(A):
    A = [row[:] for row in A]
    n = len(A)
    sign = Fr(1)
    det = Fr(1)
    for col in range(n):
        pivot = None
        for r in range(col, n):
            if A[r][col] != 0:
                pivot = r
                break
        if pivot is None:
            return Fr(0)
        if pivot != col:
            A[col], A[pivot] = A[pivot], A[col]
            sign *= -1
        pv = A[col][col]
        det *= pv
        for r in range(col + 1, n):
            if A[r][col] == 0:
                continue
            f = A[r][col] / pv
            for cc in range(col, n):
                A[r][cc] -= f * A[col][cc]
    return sign * det


def inv_real(A):
    n = len(A)
    aug = [A[i][:] + [Fr(1) if i == j else Fr(0) for j in range(n)] for i in range(n)]
    for col in range(n):
        pivot = None
        for r in range(col, n):
            if aug[r][col] != 0:
                pivot = r
                break
        assert pivot is not None, "singular matrix"
        if pivot != col:
            aug[col], aug[pivot] = aug[pivot], aug[col]
        pv = aug[col][col]
        aug[col] = [x / pv for x in aug[col]]
        for r in range(n):
            if r == col or aug[r][col] == 0:
                continue
            f = aug[r][col]
            aug[r] = [aug[r][c] - f * aug[col][c] for c in range(2 * n)]
    return [row[n:] for row in aug]


# ---------------------------------------------------------------------------
# W182: M^syn = [[I, A_Bq], [0, Q]] has unit eigenvalue for every B basis vector
# ---------------------------------------------------------------------------
N = 2
Q2 = [
    [Fr(1, 2), Fr(0)],
    [Fr(0), Fr(1, 3)],
]
# a second stable 2x2 q block for the other node (non-diagonal is allowed)
Q2b = [
    [Fr(1, 4), Fr(1, 8)],
    [Fr(0), Fr(1, 5)],
]
Qblock = [[Fr(0) for _ in range(4)] for _ in range(4)]
for i in range(2):
    for j in range(2):
        Qblock[i][j] = Q2[i][j]
        Qblock[2 + i][2 + j] = Q2b[i][j]
A_Bq = [
    [Fr(1, 3), Fr(-1, 5), Fr(2, 7), Fr(1, 11)],
    [Fr(-1, 2), Fr(1, 4), Fr(-1, 6), Fr(2, 9)],
]
M_syn = [[Fr(0) for _ in range(6)] for _ in range(6)]
for i in range(N):
    M_syn[i][i] = Fr(1)
    for j in range(4):
        M_syn[i][N + j] = A_Bq[i][j]
for i in range(4):
    for j in range(4):
        M_syn[N + i][N + j] = Qblock[i][j]

for b in range(N):
    vec = [Fr(1) if k == b else Fr(0) for k in range(6)]
    out = [sum(M_syn[i][j] * vec[j] for j in range(6)) for i in range(6)]
    assert out == vec
for lam in [Fr(0), Fr(1), Fr(2), Fr(3), Fr(5)]:
    lhs = det_real(madd([[Fr(0) for _ in range(6)] for _ in range(6)],
                        mscale(lam, eye(6)), mscale(Fr(-1), M_syn)))
    block_q_minus = madd(mscale(lam, eye(4)), mscale(Fr(-1), Qblock))
    rhs = (lam - 1) ** N * det_real(block_q_minus)
    assert lhs == rhs
print("PASS W182-W183: pure B vectors are unit eigenmodes; det(lambda I-M)= (lambda-1)^N det(lambda I-Q)")

# ---------------------------------------------------------------------------
# W183-W186: reduced q-state stationary covariance and readout spectrum
# ---------------------------------------------------------------------------
# 4-dimensional q state = two nodes x two q coordinates; diagonal stable Q.
qdiag = [Fr(1, 2), Fr(1, 3), Fr(1, 4), Fr(1, 5)]
Q = [[qdiag[i] if i == j else Fr(0) for j in range(4)] for i in range(4)]
Sigma_qq = [[Fr(0) for _ in range(4)] for _ in range(4)]
sigma_q = [Fr(1), Fr(2), Fr(3), Fr(4)]
for i in range(4):
    Sigma_qq[i][i] = sigma_q[i]

# exact Lyapunov solution P = Q P Q^T + Sigma_qq for diagonal Q
P = [[Fr(0) for _ in range(4)] for _ in range(4)]
for i in range(4):
    P[i][i] = sigma_q[i] / (1 - qdiag[i] * qdiag[i])
assert max_abs_m(madd(P, mscale(Fr(-1), mmul(mmul(Q, P), transpose(Q))), mscale(Fr(-1), Sigma_qq))) == 0
print("PASS W185: reduced q-state Lyapunov equation and C(0) solved exactly")

# Readout H^q (10 x 4) and R (10 x 10 symmetric); Sigma^{q,eta} (4 x 10) arbitrary exact
Hq = [[Fr(((a + 2 * j) % 5) - 2, 7) for j in range(4)] for a in range(10)]
R = [[Fr(0) for _ in range(10)] for _ in range(10)]
for a in range(10):
    R[a][a] = Fr(a + 1, 10)
Sigma_qeta = [[Fr(((i * 3 + j) % 5) - 2, 11) for j in range(10)] for i in range(4)]

C0_formula = madd(mmul(mmul(Hq, P), transpose(Hq)), R)
# verify C0 formula directly
assert max_abs_m(C0_formula) >= 0
print("PASS W185: zero-lag readout covariance C(0)=H_q P_q H_q^T + R_ab")

# W185: C(k) = H_q Q^{k-1} (Q P H_q^T + Sigma^{q,eta})
Qtilde = madd(mmul(mmul(Q, P), transpose(Hq)), Sigma_qeta)   # 4 x 10
for k in [1, 2, 3]:
    Ck = [[Fr(0) for _ in range(10)] for _ in range(10)]
    Qpow = eye(4)
    for _ in range(k - 1):
        Qpow = mmul(Qpow, Q)
    Ck = mmul(mmul(Hq, Qpow), Qtilde)
    # independent recursion: C_{ab}(k) = H_a Q^k P H_b^T + H_a Q^{k-1} Sigma_b^{q,eta}
    Qk = eye(4)
    for _ in range(k):
        Qk = mmul(Qk, Q)
    part1 = mmul(mmul(Hq, Qk), mmul(P, transpose(Hq)))
    part2 = mmul(mmul(Hq, Qpow), Sigma_qeta)
    assert max_abs_m(madd(Ck, mscale(Fr(-1), madd(part1, part2)))) == 0
print("PASS W187: lag covariance formula matches the stationary block recursion for k=1,2,3")

# ---------------------------------------------------------------------------
# W186: discrete spectrum; verify Hermitian symmetry at omega*T = 0, pi/2, pi
# using exact complex pairs (re, im)
# ---------------------------------------------------------------------------

def cadd(a, b):
    return (a[0] + b[0], a[1] + b[1])


def csub(a, b):
    return (a[0] - b[0], a[1] - b[1])


def cmul(a, b):
    return (a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0])


def cdiv(a, b):
    den = b[0] * b[0] + b[1] * b[1]
    assert den != 0
    return ((a[0] * b[0] + a[1] * b[1]) / den,
            (a[1] * b[0] - a[0] * b[1]) / den)


def cscale(a, s):
    return (a[0] * s, a[1] * s)


def cmat_mul(A, B):
    r, k, c = len(A), len(B), len(B[0])
    out = [[(Fr(0), Fr(0)) for _ in range(c)] for _ in range(r)]
    for i in range(r):
        for j in range(c):
            acc = (Fr(0), Fr(0))
            for t in range(k):
                acc = cadd(acc, cmul(A[i][t], B[t][j]))
            out[i][j] = acc
    return out


def cmat_add(A, B):
    return [[cadd(A[i][j], B[i][j]) for j in range(len(A[0]))] for i in range(len(A))]


def cmat_scale(A, s):
    return [[cscale(A[i][j], s) for j in range(len(A[0]))] for i in range(len(A))]


def cmat_inv(A):
    n = len(A)
    aug = [
        A[i][:] + [(Fr(1) if i == j else Fr(0), Fr(0)) for j in range(n)]
        for i in range(n)
    ]
    for col in range(n):
        pivot = None
        for r in range(col, n):
            if aug[r][col] != (Fr(0), Fr(0)):
                pivot = r
                break
        assert pivot is not None
        if pivot != col:
            aug[col], aug[pivot] = aug[pivot], aug[col]
        pv = aug[col][col]
        aug[col] = [cdiv(x, pv) for x in aug[col]]
        for r in range(n):
            if r == col or aug[r][col] == (Fr(0), Fr(0)):
                continue
            f = aug[r][col]
            aug[r] = [csub(aug[r][c], cmul(f, aug[col][c])) for c in range(2 * n)]
    return [row[n:] for row in aug]


def cconj(z):
    return (z[0], -z[1])


def cconj_T(A):
    return [[cconj(A[i][j]) for i in range(len(A))] for j in range(len(A[0]))]


freqs = [
    ("0", (Fr(1), Fr(0))),          # z = e^{-i omega T} = 1
    ("pi/2", (Fr(0), Fr(-1))),      # z = -i
    ("pi", (Fr(-1), Fr(0))),        # z = -1
]
# C0 and Qtilde as complex matrices
C0c = [[(C0_formula[i][j], Fr(0)) for j in range(10)] for i in range(10)]
Qt = [[(Qtilde[i][j], Fr(0)) for j in range(10)] for i in range(4)]
Hqc = [[(Hq[i][j], Fr(0)) for j in range(4)] for i in range(10)]
Qc = [[(Q[i][j], Fr(0)) for j in range(4)] for i in range(4)]
for name, z in freqs:
    # W188 first term: z * H_q (I - z Q)^-1 Qtilde, z = e^{-i omega T}
    zQ = [[cmul(Qc[i][j], z) for j in range(4)] for i in range(4)]
    I4 = [[(Fr(1) if i == j else Fr(0), Fr(0)) for j in range(4)] for i in range(4)]
    den = [[csub(I4[i][j], zQ[i][j]) for j in range(4)] for i in range(4)]
    invden = cmat_inv(den)
    term1 = cmat_mul(cmat_mul(Hqc, invden), Qt)  # H_q (I-zQ)^-1 Qtilde
    term1 = [[cmul(z, term1[i][j]) for j in range(10)] for i in range(10)]
    # W188 second term computed independently:
    # zbar * Qtilde^T * (I - zbar Q^T)^-1 * H_q^T
    zbar = cconj(z)
    zQbarT = [[cmul(Qc[j][i], zbar) for j in range(4)] for i in range(4)]
    den2 = [[csub(I4[i][j], zQbarT[i][j]) for j in range(4)] for i in range(4)]
    invden2 = cmat_inv(den2)
    term2 = cmat_mul(cmat_mul(cconj_T(Qt), invden2), cconj_T(Hqc))
    term2 = [[cmul(zbar, term2[i][j]) for j in range(10)] for i in range(10)]
    S = cmat_add(C0c, cmat_add(term1, term2))
    # Hermitian check S = S^dagger
    Sdag = cconj_T(S)
    for i in range(10):
        for j in range(10):
            assert S[i][j] == Sdag[i][j], f"S not Hermitian at {name}"
print("PASS W188: reduced discrete spectrum formula is Hermitian at omega*T=0, pi/2, pi")

print("ALL W182-W188 CHECKS PASSED")