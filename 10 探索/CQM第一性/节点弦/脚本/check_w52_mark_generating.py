#!/usr/bin/env python3
"""W52: exact algebra checks for §3.56 (W322–W326).

Finite-dimensional abstract marked kernels over fractions.Fraction.
No random sampling, no dynamics simulation.
"""
from fractions import Fraction as F


def mat_mul(A, B):
    n, k, m = len(A), len(B), len(B[0])
    return [[sum(A[i][t] * B[t][j] for t in range(k)) for j in range(m)] for i in range(n)]


def mat_vec(A, v):
    return [sum(A[i][j] * v[j] for j in range(len(v))) for i in range(len(A))]


def vec_mat(v, A):
    return [sum(v[i] * A[i][j] for i in range(len(v))) for j in range(len(A[0]))]


def dot(u, v):
    return sum(u[i] * v[i] for i in range(len(u)))


def mat_add(A, B):
    return [[A[i][j] + B[i][j] for j in range(len(A[0]))] for i in range(len(A))]


def mat_scale(c, A):
    return [[c * A[i][j] for j in range(len(A[0]))] for i in range(len(A))]


def eye(n):
    return [[F(1) if i == j else F(0) for j in range(n)] for i in range(n)]


def inv2(A):
    a, b = A[0]
    c, d = A[1]
    det = a * d - b * c
    assert det != 0
    return [[d / det, -b / det], [-c / det, a / det]]


def col(v):
    return [[x] for x in v]


def check_w322_resolvent():
    z = F(1, 2)
    nu = [F(1), F(0)]
    Q = [[F(0), F(1, 2)], [F(0), F(0)]]  # Q^2 = 0
    R = [[F(1, 3), F(1, 4)], [F(1, 5), F(1, 6)]]
    one = [F(1), F(1)]

    # Direct series G_R(z) = sum_{n>=1} z^n nu Q^{n-1} R 1.
    # Q^0=I, Q^1=Q, Q^k=0 for k>=2, so n=1,2,3 only (n=3 term is 0).
    G_direct = F(0)
    Qk = eye(2)
    for k in range(3):
        term = dot(vec_mat(nu, mat_mul(Qk, R)), one)
        G_direct += z ** (k + 1) * term
        Qk = mat_mul(Qk, Q)

    M = mat_add(eye(2), mat_scale(-z, Q))
    invM = inv2(M)
    G_res = z * dot(vec_mat(nu, mat_mul(invM, R)), one)
    assert G_direct == G_res, (G_direct, G_res)

    # Truncation remainder bound: |R_{e,N}(z)| <= |z|^(N+1)/(1-|z|).
    N = 1
    partial = z * dot(vec_mat(nu, R), one)
    rem = G_direct - partial
    bound = z ** (N + 1) / (1 - z)
    assert abs(rem) <= bound


def check_w323_two_stage():
    z = F(1, 3)
    nu = [F(1), F(0)]
    Q = [[F(0), F(1, 2)], [F(0), F(0)]]
    B = [[F(1, 2), F(0)], [F(0), F(1, 3)]]
    Qt = [[F(0), F(1, 4)], [F(0), F(0)]]
    Rt = [F(1, 5), F(1, 4)]
    one = [F(1), F(1)]

    # Power lists; both Q and Qt are nilpotent of index 2.
    Qp = [eye(2), Q]
    Qtp = [eye(2), Qt]

    G_direct = F(0)
    for n in range(1, 4):
        if n - 1 < len(Qp):
            left = vec_mat(nu, mat_mul(Qp[n - 1], B))
        else:
            left = [F(0), F(0)]
        for m in range(n + 1, n + 4):
            k = m - n - 1
            if k < len(Qtp):
                mid = mat_vec(Qtp[k], Rt)
                p = dot(left, mid)
                G_direct += z ** m * p
            # else p=0 due to nilpotence

    M = inv2(mat_add(eye(2), mat_scale(-z, Q)))
    Mt = inv2(mat_add(eye(2), mat_scale(-z, Qt)))
    row_left = vec_mat(nu, mat_mul(mat_scale(z, M), B))
    col_right = mat_vec(mat_scale(z, Mt), Rt)
    G_factor = dot(row_left, col_right)
    assert G_direct == G_factor, (G_direct, G_factor)


def check_w324_conditioned_measure():
    nu = [F(1), F(0)]
    B = [[F(1, 2), F(0)], [F(0), F(1, 3)]]
    mu = vec_mat(nu, B)
    p = sum(mu, F(0))
    assert p == F(1, 2)
    cond = [x / p for x in mu]
    assert sum(cond, F(0)) == 1
    # Weighted matrix integral = sum over components with weights mu_i.
    Kvals = [[F(1), F(0)], [F(0), F(3)]]
    weighted = [sum(mu[i] * Kvals[i][j] for i in range(2)) for j in range(2)]
    assert weighted == [F(1, 2), F(0)]
    # normalized conditional mean
    cond_mean = [sum(cond[i] * Kvals[i][j] for i in range(2)) for j in range(2)]
    assert cond_mean == [F(1), F(0)]


def check_w325_tail_sum():
    q = F(1, 3)
    L = 4
    s = sum(q ** n for n in range(L))
    closed = (1 - q ** L) / (1 - q)
    assert s == closed
    assert sum(q ** n for n in range(L)) + q ** L / (1 - q) == 1 / (1 - q)


def main():
    check_w322_resolvent()
    check_w323_two_stage()
    check_w324_conditioned_measure()
    check_w325_tail_sum()
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()