# -*- coding: utf-8 -*-
"""Exact Fraction checks for W222-W229: birth stopping law and balance/deletion absorption."""
from fractions import Fraction as Fr


def poly_gf(alphas):
    """Coefficients of product_i (1-a_i + a_i z), exact Fractions."""
    coeff = [Fr(1)]
    for a in alphas:
        nxt = [Fr(0)] * (len(coeff) + 1)
        for r, c in enumerate(coeff):
            nxt[r] += c * (1 - a)
            nxt[r + 1] += c * a
        coeff = nxt
    return coeff


def main():
    # W222-W224: deterministic state-conditioned hazards over two steps, two nodes.
    alphas = [[Fr(1, 4), Fr(1, 3)], [Fr(1, 2), Fr(1, 5)]]
    rho = []
    for step in alphas:
        g = Fr(1)
        for a in step:
            g *= (1 - a)
        rho.append(g)
    assert rho == [Fr(1, 2), Fr(2, 5)]
    p1 = 1 - rho[0]
    p2 = rho[0] * (1 - rho[1])
    tail2 = rho[0] * rho[1]
    assert p1 == Fr(1, 2)
    assert p2 == Fr(3, 10)
    assert tail2 == Fr(1, 5)
    assert p1 + p2 + tail2 == 1

    # W224: N_n generating function and expectation sum_i alpha_i.
    c1 = poly_gf(alphas[0])
    assert c1 == [Fr(1, 2), Fr(5, 12), Fr(1, 12)]
    assert sum(c1) == 1
    mean1 = sum(alphas[0])
    assert mean1 == Fr(7, 12) == c1[1] + 2 * c1[2]

    # W225-W227: balance recursion with all successful outgoing costs.
    E = Fr(2)       # E_star = h F_star, h = 1, F_star = 2
    nstar = 3
    # (Z, M, A, Kchild, C, E_target)
    path = [
        (0, 1, 0, 0, 0, 0),  # B2 = 0
        (1, 0, 0, 0, 0, 0),  # B3 = 4
        (0, 0, 1, 1, 0, 0),  # pay child 1 -> B4 = 1
        (0, 0, 0, 0, 0, 0),  # failure -> B5 = -1 in (-2, 0), delete before event 5
    ]
    B = [Fr(0)]
    for Z, M, A, Kchild, C, Et in path:
        assert Z + A + C <= 1
        B.append(B[-1] + E * (nstar * Z + M - 1) - Fr(Kchild * A) - Fr(Et * C))
    assert B == [Fr(0), Fr(0), Fr(4), Fr(1), Fr(-1)]
    for m in range(len(path)):
        assert B[m] >= 0  # surviving before each executed event in the sample
        R_after = E + B[m + 1]
        assert R_after >= 0
        assert B[m + 1] >= -E
        # Feasibility of displayed successful payments at event m.
        if path[m][2] == 1:
            assert path[m][3] <= B[m]
        if path[m][4] == 1:
            assert path[m][5] <= B[m]
    assert B[4] == Fr(-1) and -E < B[4] < 0
    assert Fr(0) <= E + B[4] < E
    # W227 equivalence on the boundary step.
    assert (B[4] < 0) == (0 <= E + B[4] < E)

    # m=2 specialization reproduces W206: R_after^(2)=E(n Z + M), deletion iff Z=M=0.
    for Z in (0, 1):
        for M in range(3):
            R2 = E * (nstar * Z + M)
            B2 = R2 - E
            assert (B2 < 0) == (Z == 0 and M == 0)

    # W229: cumulative absorption = 1 - E[S_m] on a synthetic law with possibly infinite deletion time.
    # P(tau_del=2)=1/4, P(tau_del=3)=1/4, P(tau_del=inf)=1/2.
    del_mass = {2: Fr(1, 4), 3: Fr(1, 4)}
    survival = {0: Fr(1), 1: Fr(1), 2: Fr(3, 4), 3: Fr(1, 2)}
    for m in (1, 2, 3):
        assert 1 - survival[m] == sum(del_mass.get(r, Fr(0)) for r in range(2, m + 1))
    assert Fr(1) - survival[3] == Fr(1, 2)  # eventual deletion probability
    print("W222-W224 birth-time survival/product/generating-function check OK")
    print("W225-W229 balance remaining-threshold and deletion-absorption check OK")
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()