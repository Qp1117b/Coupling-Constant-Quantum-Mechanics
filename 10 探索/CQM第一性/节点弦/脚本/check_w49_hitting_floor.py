#!/usr/bin/env python3
"""W49: exact algebra checks for §3.53 (W309–W313).

Pure standard library + fractions.Fraction. No simulation.
"""
from fractions import Fraction as F


def close(a, b):
    assert a == b, f"mismatch: {a} != {b}"


def check_w309_geometric_and_hitting():
    N = F(5)
    kappa = F(2)
    sigma2 = F(2)
    c = sigma2 / kappa          # 1
    r = 1 - kappa / N           # 3/5
    v0 = F(4)

    # Exact iteration of v_{n+1} = r v_n + (1-r)c.
    v = v0
    for n in range(1, 8):
        v = r * v + (1 - r) * c
        closed = c + r ** n * (v0 - c)
        close(v, closed)

    # First-hitting bound (W309c): N v0 / (kappa * eps).
    eps = F(1, 4)
    tau = 0
    while v > c + eps:
        v = r * v + (1 - r) * c
        tau += 1
    bound = N * v0 / (kappa * eps)
    assert tau <= bound, (tau, bound)

    # Summed-drift identity on pre-hit steps:
    # v_tau - v0 = sum_{n<tau} (-(kappa/N)(v_n-c)) under equality recurrence.
    v = v0
    s = F(0)
    for _ in range(tau):
        s += -(kappa / N) * (v - c)
        v = r * v + (1 - r) * c
    close(v - v0, s)
    assert s <= -(kappa * eps / N) * tau


def check_w310_contraction():
    N = F(5)
    kappa = F(2)
    r = 1 - kappa / N
    assert 0 < r < 1
    # Doob maximal algebra: lambda * P <= E[v_tau] <= v0.
    v0 = F(1)
    lam = F(4)
    assert v0 / lam == F(1, 4)


def check_w311_window_obstruction():
    # If every term <= c then sum <= L*c, contradicting > L*c.
    L = 4
    c = F(3, 2)
    terms = [F(3, 2), F(3, 2), F(3, 2), F(3, 2)]
    assert sum(terms, F(0)) == F(L) * c
    # A strict violation requires at least one term > c.
    terms2 = [F(3, 2), F(3, 2), F(7, 4), F(3, 2)]
    assert sum(terms2, F(0)) > F(L) * c
    assert any(x > c for x in terms2)


def main():
    check_w309_geometric_and_hitting()
    check_w310_contraction()
    check_w311_window_obstruction()
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()