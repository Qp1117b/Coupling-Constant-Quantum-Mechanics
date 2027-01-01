# -*- coding: utf-8 -*-
"""Exact Fraction checks for W189-W192 (wave-scheme kernel Schur update)."""
from fractions import Fraction as Fr


def zeros(r, c):
    return [[Fr(0) for _ in range(c)] for _ in range(r)]


def eye(n):
    return [[Fr(1) if i == j else Fr(0) for j in range(n)] for i in range(n)]


def add(A, B):
    return [[A[i][j] + B[i][j] for j in range(len(A[0]))] for i in range(len(A))]


def sub(A, B):
    return [[A[i][j] - B[i][j] for j in range(len(A[0]))] for i in range(len(A))]


def scale(A, c):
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
    out = Fr(1)
    for col in range(n):
        piv = next((r for r in range(col, n) if M[r][col] != 0), None)
        if piv is None:
            return Fr(0)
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


def block2(A, B, C, D):
    return [A[i] + B[i] for i in range(len(A))] + [C[i] + D[i] for i in range(len(C))]


def vblock(A, C):
    return [row[:] for row in A] + [row[:] for row in C]


def hblock(A, B, C, D):
    top = [A[i] + B[i] for i in range(len(A))]
    bot = [C[i] + D[i] for i in range(len(C))]
    return top + bot


def close(A, B, tol=Fr(0)):
    return all(x == y for ra, rb in zip(A, B) for x, y in zip(ra, rb))


def check_all():
    # Dimensions: boundary u=2, old hidden v=2, new hidden w=2.
    A = [[Fr(1, 2), Fr(-1, 3)], [Fr(1, 5), Fr(2, 5)]]
    B = [[Fr(1, 3), Fr(-1, 4)], [Fr(2, 5), Fr(1, 7)]]
    C = [[Fr(2, 3), Fr(1, 5)], [Fr(-1, 2), Fr(1, 4)]]
    D = [[Fr(1, 4), Fr(1, 6)], [Fr(-1, 5), Fr(1, 3)]]
    b = [[Fr(-1, 2), Fr(1, 6)], [Fr(1, 3), Fr(1, 7)]]
    e = [[Fr(1, 5), Fr(-1, 7)], [Fr(1, 4), Fr(2, 9)]]
    f = [[Fr(1, 3), Fr(-1, 5)], [Fr(1, 6), Fr(1, 4)]]
    c = [[Fr(2, 5), Fr(-1, 4)], [Fr(1, 7), Fr(3, 5)]]
    d = [[Fr(1, 6), Fr(1, 8)], [Fr(-1, 9), Fr(1, 4)]]

    I2 = eye(2)
    I4 = eye(4)
    M_old = block2(A, B, C, D)
    M_new = ([A[i] + B[i] + b[i] for i in range(2)]
             + [C[i] + D[i] + e[i] for i in range(2)]
             + [c[i] + f[i] + d[i] for i in range(2)])
    H = hblock(D, e, f, d)
    Bb = [B[i] + b[i] for i in range(2)]
    Cc = vblock(C, c)

    for z in [Fr(2), Fr(3), Fr(5, 2)]:
        zI2 = scale(I2, z)
        zI4 = scale(I4, z)
        R = inv(sub(zI2, D))
        K_old = add(A, mul(mul(B, R), C))
        K_direct = add(A, mul(mul(Bb, inv(sub(zI4, H))), Cc))
        RCC = mul(R, C)
        BRE = mul(mul(B, R), e)
        Sigma = sub(sub(zI2, d), mul(f, mul(R, e)))
        X = add(BRE, b)
        Y = add(c, mul(f, RCC))
        K_formula = add(K_old, mul(mul(X, inv(Sigma)), Y))
        assert close(K_direct, K_formula), "W189 failed at z=%s" % z

        lhs = det(sub(scale(eye(6), z), M_new))
        rhs = det(sub(scale(eye(4), z), M_old)) * det(
            sub(Sigma, mul(mul(Y, inv(sub(zI2, K_old))), X))
        )
        assert lhs == rhs, "W190 failed at z=%s" % z

    # W192: if c=f=0, Y=0 so the boundary kernel is unchanged; hidden factor still adds det(zI-d).
    c0 = zeros(2, 2)
    f0 = zeros(2, 2)
    z = Fr(4)
    R = inv(sub(scale(I2, z), D))
    K_old = add(A, mul(mul(B, R), C))
    Sigma = sub(scale(I2, z), d)
    Y0 = add(c0, mul(f0, mul(R, C)))
    X = add(mul(mul(B, R), e), b)
    assert close(add(K_old, mul(mul(X, inv(Sigma)), Y0)), K_old)
    M_new0 = ([A[i] + B[i] + b[i] for i in range(2)]
              + [C[i] + D[i] + e[i] for i in range(2)]
              + [c0[i] + f0[i] + d[i] for i in range(2)])
    assert det(sub(scale(eye(6), z), M_new0)) == det(sub(scale(eye(4), z), M_old)) * det(Sigma)
    print("W192 decoupled-boundary-kernel check OK")


if __name__ == "__main__":
    check_all()
    print("ALL CHECKS PASSED")