# -*- coding: utf-8 -*-
"""Exact Fraction checks for W211-W215: target-probability renormalization decomposition."""
from fractions import Fraction as Fr


def main():
    # W211: probability conservation when star enters the candidate set.
    mu_old = [Fr(1, 2), Fr(1, 3), Fr(1, 6)]
    assert sum(mu_old) == 1
    alpha = Fr(1, 5)
    # General signed redistribution (not proportional to old probabilities).
    delta = [Fr(-1, 5), Fr(0), Fr(0)]
    assert sum(delta) == -alpha
    mu_new = [mu_old[i] + delta[i] for i in range(3)]
    assert all(x >= 0 for x in mu_new)
    assert sum(mu_new) + alpha == 1

    # W212-W213: feasibility indicators and increments.
    E_t = [Fr(2), Fr(3), Fr(5)]
    E_star = Fr(4)
    eps_old = [True, True, False]
    eps_star = True
    chi_old = sum(mu_old[i] for i in range(3) if eps_old[i])
    chi_new = sum(mu_new[i] for i in range(3) if eps_old[i]) + (alpha if eps_star else 0)
    d_chi = sum(delta[i] for i in range(3) if eps_old[i]) + (alpha if eps_star else 0)
    assert chi_new - chi_old == d_chi
    ecal_old = sum(mu_old[i] * E_t[i] for i in range(3) if eps_old[i])
    ecal_new = sum(mu_new[i] * E_t[i] for i in range(3) if eps_old[i]) + (alpha * E_star if eps_star else 0)
    d_ecal = sum(delta[i] * E_t[i] for i in range(3) if eps_old[i]) + (alpha * E_star if eps_star else 0)
    assert ecal_new - ecal_old == d_ecal
    for i in range(3):
        eta_delta = E_t[i] * mu_new[i] - E_t[i] * mu_old[i] if eps_old[i] else Fr(0)
        expected = E_t[i] * delta[i] if eps_old[i] else Fr(0)
        assert eta_delta == expected

    # W214-W215: proportional-contraction special convention.
    mu_prop = [(1 - alpha) * x for x in mu_old]
    assert all(mu_prop[i] - mu_old[i] == -alpha * mu_old[i] for i in range(3))
    assert sum(mu_prop) + alpha == 1
    chi_prop = sum(mu_prop[i] for i in range(3) if eps_old[i]) + (alpha if eps_star else 0)
    assert chi_prop - chi_old == alpha * ((1 if eps_star else 0) - chi_old)
    ecal_prop = sum(mu_prop[i] * E_t[i] for i in range(3) if eps_old[i]) + (alpha * E_star if eps_star else 0)
    assert ecal_prop - ecal_old == alpha * ((E_star if eps_star else Fr(0)) - ecal_old)
    # Feasibility can change: G212 must retain both indicator sets.
    eps_new = [True, False, True]
    chi_gen = sum(mu_new[i] for i in range(3) if eps_new[i]) + (alpha if eps_star else 0)
    d_chi_gen = sum(mu_new[i] * (1 if eps_new[i] else 0) - mu_old[i] * (1 if eps_old[i] else 0) for i in range(3))
    if eps_star:
        d_chi_gen += alpha
    assert chi_gen - chi_old == d_chi_gen
    print("W211-W213 target renormalization conservation/increments OK")
    print("W214-W215 proportional-contraction convention and indicator-change check OK")
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()