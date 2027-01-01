#!/usr/bin/env python3
"""W55: exact checks for §3.59 (W335–W338).

Verifies the finite-difference identity for δJ_i^{qq} and its
new-target specialization under Fraction arithmetic. No simulation.
"""
from fractions import Fraction as F


def mat_add(A, B):
    return [[A[i][j] + B[i][j] for j in range(2)] for i in range(2)]


def mat_scale(c, A):
    return [[c * A[i][j] for j in range(2)] for i in range(2)]


def outer(u, v):
    return [[u[i] * v[j] for j in range(2)] for i in range(2)]


def success_term(p, J, y, grad):
    return mat_add(mat_scale(p, J), outer(y, grad))


def check():
    lam = F(1, 4)
    q = F(1, 2)
    mu1, mu2 = F(2, 5), F(3, 5)
    alpha = F(1, 4)
    d1, d2 = F(-1, 10), F(-3, 20)
    assert d1 + d2 == -alpha
    assert mu1 + d1 + mu2 + d2 + alpha == 1

    J1 = [[F(1), F(2)], [F(3), F(4)]]
    J2 = [[F(0), F(1, 2)], [F(1, 3), F(1)]]
    Js = [[F(2), F(1, 5)], [F(1, 7), F(3)]]
    y1 = [F(1, 2), F(1, 3)]
    y2 = [F(1, 4), F(2, 3)]
    ys = [F(3, 5), F(1, 6)]
    e2 = [F(0), F(1)]

    # Direct J^- and J^+ using (W335a) without prefactor.
    # For success to t: p = q*mu, grad_q p = (0, mu).
    def J_of(mu_map):
        out = [[F(0), F(0)], [F(0), F(0)]]
        for mu, J, y in mu_map:
            p = q * mu
            grad = [F(0), mu]
            out = mat_add(out, success_term(p, J, y, grad))
        return out

    Jminus = J_of([(mu1, J1, y1), (mu2, J2, y2)])
    Jplus = J_of([(mu1 + d1, J1, y1), (mu2 + d2, J2, y2), (alpha, Js, ys)])
    dJ_direct = mat_scale(1 - lam, mat_add(Jplus, mat_scale(-1, Jminus)))

    # Formula (W336): Δ*(q J + y e2^T).
    rhs = [[F(0), F(0)], [F(0), F(0)]]
    for d, J, y in [(d1, J1, y1), (d2, J2, y2), (alpha, Js, ys)]:
        term = mat_add(mat_scale(q, J), outer(y, e2))
        rhs = mat_add(rhs, mat_scale(d, term))
    rhs = mat_scale(1 - lam, rhs)
    assert dJ_direct == rhs, (dJ_direct, rhs)

    # Formula (W336b) under relative-weight-preserving convention.
    d1r, d2r = -alpha * mu1, -alpha * mu2
    Jplus_r = J_of([(mu1 + d1r, J1, y1), (mu2 + d2r, J2, y2), (alpha, Js, ys)])
    dJ_rel = mat_scale(1 - lam, mat_add(Jplus_r, mat_scale(-1, Jminus)))
    bracket = mat_add(mat_scale(q, Js), outer(ys, e2))
    for mu, J, y in [(mu1, J1, y1), (mu2, J2, y2)]:
        bracket = mat_add(bracket, mat_scale(-mu, mat_add(mat_scale(q, J), outer(y, e2))))
    rhs_rel = mat_scale((1 - lam) * alpha, bracket)
    assert dJ_rel == rhs_rel, (dJ_rel, rhs_rel)


if __name__ == "__main__":
    check()
    print("ALL CHECKS PASSED")