#!/usr/bin/env python3
"""W56: exact checks for §3.60 (W339–W342).

Checks the finite-sum threshold identity for δC_i and the rule-level
C_i(B) relation under Fraction arithmetic. No simulation.
"""
from fractions import Fraction as F


def K_of(B, h):
    return max(B, F(0)) // h


def C_of(K, c):
    return sum(c[:K], F(0))


def delta_C_formula(Km, Kp, c):
    m = max(Km, Kp)
    total = F(0)
    for k in range(1, m + 1):
        ind_p = F(1) if k <= Kp else F(0)
        ind_m = F(1) if k <= Km else F(0)
        total += (ind_p - ind_m) * c[k - 1]
    return total


def check():
    h = F(1)
    rho = [F(0), F(1, 2), F(1, 3), F(1, 4), F(1, 5), F(1, 7)]
    c = [rho[k] * h * k for k in range(1, 6)]

    for Km, Kp in [(2, 5), (5, 2), (3, 3), (0, 3), (4, 1), (1, 1)]:
        direct = C_of(Kp, c) - C_of(Km, c)
        assert direct == delta_C_formula(Km, Kp, c)

    # Balance threshold: moving B without crossing h leaves K and C unchanged.
    B0, h2 = F(7, 2), F(1)
    B1 = F(19, 5)
    assert K_of(B0, h2) == K_of(B1, h2) == 3
    assert C_of(K_of(B0, h2), c) == C_of(K_of(B1, h2), c)

    # Negative balance uses positive part.
    assert K_of(F(-3), h) == 0
    assert K_of(F(0), h) == 0

    # W340b accounting is an identity once the outcome indicators are fixed.
    B, E, P, Kdev, Et = F(5), F(2), F(7), 3, F(4)
    Iprod, Ibud, Isucc, Iin = F(0), F(1), F(0), F(2)
    Bp = B - E + P * Iprod - F(1) * Kdev * Ibud - Et * Isucc + E * Iin
    Bp_expected = F(5) - F(2) - F(3) + F(4)
    assert Bp == Bp_expected


if __name__ == "__main__":
    check()
    print("ALL CHECKS PASSED")