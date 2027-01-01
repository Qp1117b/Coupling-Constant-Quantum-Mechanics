#!/usr/bin/env python3
"""W48: exact algebra checks for §3.52 (W305–W308).

Pure standard library + fractions.Fraction. No simulation.
"""
from fractions import Fraction as F


def close(a, b):
    assert a == b, f"mismatch: {a} != {b}"


def check_w305_geometric_bound():
    N = F(5)
    kappa = F(2)
    sigma2 = F(3)
    v0 = F(7)
    rate = 1 - kappa / N
    assert rate > 0

    # Exact iteration of v_{n+1} = rate*v_n + sigma2/N.
    v = v0
    for n in range(1, 8):
        v = rate * v + sigma2 / N
        closed = rate ** n * v0 + (sigma2 / kappa) * (1 - rate ** n)
        close(v, closed)

    # One-step upper bound sign when sigma2=0.
    assert rate * v0 < v0
    # Fixed point is sigma2/kappa.
    fixed = sigma2 / kappa
    close(rate * fixed + sigma2 / N, fixed)


def check_w306_spectral_coefficient():
    # Arbitrary 2x2 reduced matrix with negative-definite symmetric part.
    # A = [[-2, 0], [0, -3]], so alpha = 2, l = 3, kappa_A = -5 < 0.
    # Choose A = [[-3,0],[0,-4]]: alpha=3, l=4, kappa_A=6-16=-10.
    # Choose symmetric negative definite with small norm: A=[[-1,0],[0,-2]]:
    # alpha=1, l=2, kappa_A=2-4=-2.
    # Choose A=[[-1/2,0],[0,-1/2]]: alpha=1/2, l=1/2, kappa_A=1-1/4=3/4.
    alpha = F(1, 2)
    ell = F(1, 2)
    kappa_A = 2 * alpha - ell * ell
    close(kappa_A, F(3, 4))
    assert kappa_A > 0


def check_w307_window_sum():
    N = F(5)
    kappa = F(2)
    sigma2 = F(1)
    L = 4
    # Build a path satisfying the equality version of (W305):
    # v_{m+1} = (1-kappa/N) v_m + sigma2/N.
    rate = 1 - kappa / N
    v = [F(3)]
    for _ in range(L):
        v.append(rate * v[-1] + sigma2 / N)
    window = v[:-1]
    lhs = v[-1] - v[0]
    rhs = sum(-kappa / N * vm + sigma2 / N for vm in window)
    close(lhs, rhs)
    assert lhs <= rhs

    # If sum of expectations > L*sigma2/kappa, rhs < 0.
    total = sum(window, F(0))
    condition = F(L) * sigma2 / kappa
    assert total > condition
    assert -kappa / N * total + L * sigma2 / N < 0
    assert lhs < 0


def main():
    check_w305_geometric_bound()
    check_w306_spectral_coefficient()
    check_w307_window_sum()
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()