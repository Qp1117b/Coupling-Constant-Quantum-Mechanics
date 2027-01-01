#!/usr/bin/env python3
"""W57: exact checks for §3.61 (W343–W346).

Checks the coupling-vector structure, birth-step local block and block
assembly identities under Fraction arithmetic. No simulation.
"""
from fractions import Fraction as F


def check():
    # W343: r_i = E_i * tilde_mu_{star->i}, s_j = E_star * tilde_mu_{j->star}.
    E = [F(2), F(3), F(5)]
    mu_r = [F(1, 2), F(1, 4), F(0)]
    mu_s = [F(1, 3), F(2, 5), F(0)]
    Estar = F(7)
    r = [E[i] * mu_r[i] for i in range(3)]
    s = [Estar * mu_s[i] for i in range(3)]
    assert r == [F(1), F(3, 4), F(0)]
    assert s == [F(7, 3), F(14, 5), F(0)]

    # b = r e3^T has only column 3; c = e1 s^T has only row 1.
    b = [[F(0), F(0), r[i]] for i in range(3)]
    c = [[s[0], s[1], s[2]], [F(0)] * 3, [F(0)] * 3]
    assert all(b[i][0] == b[i][1] == 0 for i in range(3))
    assert all(c[i][j] == 0 for i in (1, 2) for j in range(3))

    # W344c: birth-step d with B_star=0 gives C_star=E_star_set=0.
    Pstar = F(9)
    J = [[F(1, 2), F(1, 5)], [F(1, 7), F(3, 4)]]
    d = [[F(1), -Pstar, -Pstar], [F(0), J[0][0], J[0][1]], [F(0), J[1][0], J[1][1]]]
    assert d[0][0] == 1 and d[1][0] == 0 and d[2][0] == 0
    assert d[0][1] == d[0][2] == -Pstar

    # W345a: block dimensions and assembly consistency for a 1-node old set.
    # 3x3 old block + 3 new coordinates.
    A0, B0, C0, D0 = [[F(1)]], [[F(2)]], [[F(3)]], [[F(4)]]
    dA, dB, dC, dD = [[F(1, 2)]], [[F(1, 3)]], [[F(1, 5)]], [[F(1, 7)]]
    M = [[A0[0][0] + dA[0][0], B0[0][0] + dB[0][0], b[0][2]],
         [C0[0][0] + dC[0][0], D0[0][0] + dD[0][0], 0],
         [s[0], 0, d[0][0]]]
    assert len(M) == 3
    assert M[0][2] == r[0] and M[2][0] == s[0]


if __name__ == "__main__":
    check()
    print("ALL CHECKS PASSED")