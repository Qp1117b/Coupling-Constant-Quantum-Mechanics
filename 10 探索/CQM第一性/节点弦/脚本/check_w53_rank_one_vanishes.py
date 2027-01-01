#!/usr/bin/env python3
"""W53: exact checks for §3.57 (W327–W330).

Block-triangularity of the new-node local block d implies gamma31=0,
cSigma=0, and det(zI-d)=(z-1)det(zI-Jqq).  Pure Fraction arithmetic.
"""
from fractions import Fraction as F


def eye(n):
    return [[F(1) if i == j else F(0) for j in range(n)] for i in range(n)]


def add(A, B):
    return [[A[i][j] + B[i][j] for j in range(len(A[0]))] for i in range(len(A))]


def sub(A, B):
    return [[A[i][j] - B[i][j] for j in range(len(A[0]))] for i in range(len(A))]


def scale(c, A):
    return [[c * x for x in row] for row in A]


def mul(A, B):
    return [[sum(A[i][k] * B[k][j] for k in range(len(B))) for j in range(len(B[0]))]
            for i in range(len(A))]


def inv(A):
    n = len(A)
    M = [row[:] + eye(n)[i] for i, row in enumerate(A)]
    for col in range(n):
        piv = next(r for r in range(col, n) if M[r][col] != 0)
        M[col], M[piv] = M[piv], M[col]
        p = M[col][col]
        M[col] = [x / p for x in M[col]]
        for r in range(n):
            if r != col and M[r][col] != 0:
                fac = M[r][col]
                M[r] = [M[r][j] - fac * M[col][j] for j in range(2 * n)]
    return [row[n:] for row in M]


def det(A):
    n = len(A)
    M = [row[:] for row in A]
    out = F(1)
    for col in range(n):
        piv = next((r for r in range(col, n) if M[r][col] != 0), None)
        if piv is None:
            return F(0)
        if piv != col:
            M[col], M[piv] = M[piv], M[col]
            out = -out
        p = M[col][col]
        out *= p
        for r in range(col + 1, n):
            if M[r][col] != 0:
                fac = M[r][col] / p
                for j in range(col, n):
                    M[r][j] -= fac * M[col][j]
    return out


def check():
    # Arbitrary local parameters (not a model simulation).
    P = F(3, 2)
    Ccal = F(1, 4)
    Ecal = F(11, 10)
    J = [[F(1, 3), F(1, 7)], [F(-1, 5), F(1, 2)]]
    d = [
        [F(1), -(P + Ccal), -(P + Ecal)],
        [F(0), J[0][0], J[0][1]],
        [F(0), J[1][0], J[1][1]],
    ]

    for z in [F(2), F(3), F(5, 2)]:
        M = sub(scale(z, eye(3)), d)
        Minv = inv(M)
        # Lower-left block is zero => row 3, col 1 entry is zero.
        assert Minv[2][0] == 0
        # Also row 2/3 col 1 zero.
        assert Minv[1][0] == 0
        gamma31 = Minv[2][0]
        rhoH = F(1, 4)
        assert 1 - rhoH * gamma31 != 0
        cSigma = gamma31 / (1 - rhoH * gamma31)
        assert cSigma == 0

        # Characteristic factorization.
        zIminus_d_det = det(M)
        zminus1 = z - 1
        Jdet = det(sub(scale(z, eye(2)), J))
        assert zIminus_d_det == zminus1 * Jdet, (zIminus_d_det, zminus1 * Jdet)

        # Sigma = zI - d - rhoH e1 e3^T still has zero lower-left entries.
        Sigma = sub(M, [[F(0), F(0), rhoH], [F(0), F(0), F(0)], [F(0), F(0), F(0)]])
        Sinv = inv(Sigma)
        assert Sinv[2][0] == 0

    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    check()