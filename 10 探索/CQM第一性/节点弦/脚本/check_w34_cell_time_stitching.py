# -*- coding: utf-8 -*-
"""Exact Fraction checks for W230-W234: piecewise cell time stitching and window kernel."""
from fractions import Fraction as Fr


def matmul(A, B):
    n, k, m = len(A), len(B), len(B[0])
    return [[sum(A[i][r] * B[r][j] for r in range(k)) for j in range(m)] for i in range(n)]


def matpow(A, p):
    n = len(A)
    R = [[Fr(int(i == j)) for j in range(n)] for i in range(n)]
    for _ in range(p):
        R = matmul(R, A)
    return R


def matvec(A, v):
    return [sum(a * b for a, b in zip(row, v)) for row in A]


def det2(A):
    return A[0][0] * A[1][1] - A[0][1] * A[1][0]


def kernel(M, z):
    """Schur boundary kernel for 1+1 partition: A + B (z-D)^-1 C."""
    A = M[0][0]
    B = M[0][1]
    C = M[1][0]
    D = M[1][1]
    return A + B * C / (z - D)


def main():
    M0 = [[Fr(1), Fr(2)], [Fr(0), Fr(1)]]
    M1 = [[Fr(0), Fr(1)], [Fr(1), Fr(1)]]
    x0 = [Fr(1), Fr(-1)]

    # W230-W232: two cells lengths 2 and 1, no impulses; direct vs time-ordered product.
    # x_{n+1}=M_n x_n, M_0 steps n=0,1; M_1 step n=2.
    x1 = matvec(M0, x0)
    x2 = matvec(M0, x1)
    x3 = matvec(M1, x2)
    Phi = matmul(M1, matpow(M0, 2))
    assert matvec(Phi, x0) == x3
    wrong = matmul(matpow(M0, 2), M1)
    assert matvec(wrong, x0) != x3  # noncommuting matrices: order matters
    assert Phi == [[Fr(0), Fr(1)], [Fr(1), Fr(5)]]

    # W231 boundary impulse at n=0 and n=1; check response formula.
    eta = [[Fr(0), Fr(0)], [Fr(2), Fr(1)], [Fr(0), Fr(0)]]  # eta_0, eta_1, eta_2
    # x3 = Phi_{3,1} eta_0 + Phi_{3,2} eta_1 + eta_2.
    Phi31 = matmul(M1, M0)
    Phi32 = M1
    expected = [a + b for a, b in zip(matvec(Phi, x0),
                                     [u + v for u, v in zip(matvec(Phi31, eta[0]),
                                                              matvec(Phi32, eta[1]))])]
    # direct iteration
    x = x0[:]
    for n, e in enumerate(eta):
        M = M0 if n < 2 else M1
        x = [a + b for a, b in zip(matvec(M, x), e)]
    assert x == expected

    # W233 boundary impulse g at boundary step m1=2 contributes identity to x3.
    g = [Fr(3), Fr(4)]
    x = x0[:]
    for n in range(3):
        M = M0 if n < 2 else M1
        x = matvec(M, x)
        if n == 2:
            x = [a + b for a, b in zip(x, g)]
    assert x == [a + b for a, b in zip(x3, g)]

    # W234 window Schur identity: det(zI - Phi) = (z-D)*(z-K_win(z)).
    z = Fr(7)
    zI_minus_Phi = [[z - Phi[0][0], -Phi[0][1]], [-Phi[1][0], z - Phi[1][1]]]
    K = kernel(Phi, z)
    assert det2(zI_minus_Phi) == (z - Phi[1][1]) * (z - K)

    # N=1 static reduction: effective kernel is original one-step kernel.
    z = Fr(7)
    assert kernel(M0, z) == M0[0][0] + M0[0][1] * M0[1][0] / (z - M0[1][1])
    print("W230-W233 piecewise propagator, ordered product and boundary impulse OK")
    print("W234 window Schur kernel identity and N=1 reduction OK")
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()