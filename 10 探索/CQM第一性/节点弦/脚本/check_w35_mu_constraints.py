# -*- coding: utf-8 -*-
"""Exact Fraction checks for W235-W238: mu simplex constraints, non-uniqueness and reallocation domain."""
from fractions import Fraction as Fr


def simplex_ok(mu, n):
    return len(mu) == n and all(x >= 0 for x in mu) and sum(mu) == 1


def main():
    # Candidate set of size 3, feasible {0,1}, infeasible {2}.
    C = [0, 1, 2]
    O = {0, 1}
    mu_uniform = [Fr(1, 3), Fr(1, 3), Fr(1, 3)]
    mu_min = [Fr(1), Fr(0), Fr(0)]
    mu_infeas = [Fr(0), Fr(0), Fr(1)]
    assert all(simplex_ok(mu, 3) for mu in (mu_uniform, mu_min, mu_infeas))
    chi = lambda mu: sum(mu[t] for t in O)
    assert chi(mu_uniform) == Fr(2, 3)
    assert chi(mu_min) == Fr(1)
    assert chi(mu_infeas) == Fr(0)
    assert mu_min != mu_infeas

    # W236 decomposition: chi=1/2, nu_f=(1/3,2/3), nu_inf=(1).
    chi_val = Fr(1, 2)
    nu_f = [Fr(1, 3), Fr(2, 3)]
    nu_inf = [Fr(1)]
    mu = [chi_val * nu_f[0], chi_val * nu_f[1], (1 - chi_val) * nu_inf[0]]
    assert mu == [Fr(1, 6), Fr(1, 3), Fr(1, 2)]
    assert simplex_ok(mu, 3)
    assert chi(mu) == chi_val
    assert [mu[i] / chi_val for i in O] == nu_f
    assert mu[2] / (1 - chi_val) == nu_inf[0]

    # W237-W238 reallocation domain.
    old = [Fr(1, 4), Fr(1, 4), Fr(1, 2)]
    alpha = Fr(1, 3)
    pi = [Fr(1, 2), Fr(1, 4), Fr(1, 4)]
    assert simplex_ok(old, 3) and simplex_ok(pi, 3) and 0 <= alpha <= 1
    post = [(1 - alpha) * x for x in pi]
    Delta = [post[i] - old[i] for i in range(3)]
    assert post == [Fr(1, 3), Fr(1, 6), Fr(1, 6)]
    assert Delta == [Fr(1, 12), Fr(-1, 12), Fr(-1, 3)]
    assert sum(Delta) == -alpha
    assert all(Delta[i] >= -old[i] for i in range(3))
    assert all(post[i] >= 0 for i in range(3))
    assert sum(post) + alpha == 1

    # Invalid Delta: correct sum but creates negative post probability.
    bad = [Fr(-1), Fr(0), Fr(2, 3)]  # sum = -1/3 = -alpha, but old[0]+bad[0] = -3/4 < 0
    assert sum(bad) == -alpha
    assert old[0] + bad[0] < 0
    print("W235-W236 mu simplex and feasible/infeasible decomposition check OK")
    print("W237-W238 reallocation polytope and invalid-point rejection check OK")
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()