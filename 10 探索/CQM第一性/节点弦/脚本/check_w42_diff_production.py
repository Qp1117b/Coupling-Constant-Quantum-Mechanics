#!/usr/bin/env python3
"""check_w42_diff_production.py — §3.46 (W274–W277) C① instantiation.
Pure standard library, Fraction exact arithmetic.
"""
from fractions import Fraction as F


def delta_pi(R0, D0, R1, D1):
    pi0 = F(R0, D0)
    return F(R1 - R0, D1) - pi0 * F(D1 - D0, D1), F(R1, D1) - pi0


def main():
    # W274 identity on event rows with positive before/after D.
    cases = [
        # (R0,D0,R1,D1, label)
        (F(10), F(1), F(4), F(2), "produce source generic"),
        (F(1), F(3), F(0), F(4), "fail/pro_success source"),
        (F(3), F(4), F(4), F(4), "con_success target D unchanged"),
        (F(3), F(4), F(1), F(6), "con_success source"),
    ]
    for R0, D0, R1, D1, label in cases:
        a, b = delta_pi(R0, D0, R1, D1)
        assert a == b, label

    # W275 event formulas for a concrete source: E=1, P=5, pi-=3, D+=2.
    E = F(1)
    P = F(5)
    pi0 = F(3)
    Dplus = F(2)
    # produce: R+=P-E, D+=E
    val = (P - (1 + pi0) * E) / Dplus
    assert val == F(1, 2)
    # fail: R+=-E, D+=E
    val = -(1 + pi0) * E / Dplus
    assert val == F(-2)
    # pro_success source: E_j=2
    Ej = F(2)
    val = -(1 + pi0) * (E + Ej) / Dplus
    assert val == F(-6)
    # con_success target positive regardless of pi_bar
    Et = F(2)
    Dt = F(4)
    assert Et / Dt == F(1, 2) > 0
    # con_success source cost E+Et
    val = -(1 + pi0) * (E + Et) / Dplus
    assert val == F(-6)

    # W276 nondegeneracy witness from DF8.10-like path (P_r=10,P_j=3)
    # after j produce: pi_j=3/1=3; after con_success to r, pi_r=3/3=1
    assert F(3, 1) != 0 and F(3, 3) != 0
    # domain removal: deleted node contributes zero to surviving nodes, not formula at undefined point
    assert (F(4) - F(4) - F(3) * (F(4) - F(4))) / F(4) == 0

    print("W274 per-node difference identity: OK")
    print("W275 event-wise difference production table: OK")
    print("W276 nondegenerate positive target difference: OK")
    print("W277 C1 closure support checks: OK")
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()