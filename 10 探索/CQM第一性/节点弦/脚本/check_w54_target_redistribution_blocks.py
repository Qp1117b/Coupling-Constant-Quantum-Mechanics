#!/usr/bin/env python3
"""W54: exact algebra checks for §3.58 (W331–W334).

Checks target-redistribution conservation, ΔE_i identity, product
difference for changing E_i, and the corresponding W198/W332 block entries.
Pure Fraction arithmetic; no simulation.
"""
from fractions import Fraction as F


def check_w331():
    # Source j has old feasible targets t1,t2; new target star.
    mu_old = {"t1": F(2, 5), "t2": F(3, 5)}
    alpha = F(1, 4)
    delta = {"t1": F(-1, 10), "t2": F(-3, 20)}
    assert sum(mu_old.values()) == 1
    assert sum(delta.values()) == -alpha

    mu_new = {t: mu_old[t] + delta[t] for t in mu_old}
    mu_new["star"] = alpha
    assert sum(mu_new.values()) == 1
    assert all(v >= 0 for v in mu_new.values())

    E = {"t1": F(2), "t2": F(3), "star": F(5)}
    old_cost = sum(mu_old[t] * E[t] for t in mu_old)
    new_cost = sum(mu_new[t] * E[t] for t in mu_new)
    dE_formula = sum(delta[t] * E[t] for t in delta) + alpha * E["star"]
    assert new_cost - old_cost == dE_formula, (new_cost - old_cost, dE_formula)

    # eta_{j->i} = E_i * mu_{j->i}; E_i constant.
    for t in delta:
        assert E[t] * mu_new[t] - E[t] * mu_old[t] == E[t] * delta[t]

    # Product difference when E_i changes.
    dstar = F(1, 20)
    m_old = F(1, 2)
    m_new = m_old + dstar
    lhs = E["t1"] * m_new - (E["t1"] - F(1, 5)) * m_old
    rhs = E["t1"] * dstar + F(1, 5) * m_old
    assert lhs == rhs


def check_w332_block():
    # Two old nodes i=0,1; diagonal Ecal increment and off-diagonal eta increments.
    dE = [F(1, 3), F(-1, 4)]
    eta01 = F(2, 5)
    eta10 = F(-3, 7)
    dJ = [
        [[F(1, 2), F(1, 3)], [F(-1, 5), F(2, 7)]],
        [[F(1, 4), F(-1, 6)], [F(1, 8), F(0)]],
    ]

    def block(i, j):
        return [
            [F(0), F(0), (-dE[i] if i == j else eta01 if (i, j) == (0, 1) else eta10)],
            [F(0), (dJ[i][0][0] if i == j else F(0)), (dJ[i][0][1] if i == j else F(0))],
            [F(0), (dJ[i][1][0] if i == j else F(0)), (dJ[i][1][1] if i == j else F(0))],
        ]

    # Compare with W198 specialization δP=δC=0, δE=dE, δη=eta.
    def w198(i, j):
        dP = F(0)
        dC = F(0)
        return [
            [F(0), -(dP + dC if i == j else F(0)), (-(dP + dE[i]) if i == j else eta01 if (i, j) == (0, 1) else eta10)],
            [F(0), (dJ[i][0][0] if i == j else F(0)), (dJ[i][0][1] if i == j else F(0))],
            [F(0), (dJ[i][1][0] if i == j else F(0)), (dJ[i][1][1] if i == j else F(0))],
        ]

    for i in range(2):
        for j in range(2):
            assert block(i, j) == w198(i, j), (i, j)


def main():
    check_w331()
    check_w332_block()
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()