#!/usr/bin/env python3
"""check_w36_joint_stopping.py — §3.35 W239–W242 exact finite-path verification.

Pure standard library, Fraction only. Enumerates a finite-state toy process with
previsible step-dependent h and deletion probability to verify:
  * product-of-(1-h_r) is NOT generally equal to exact first-success probability;
  * W239 exact success mass E[S_m J_{m-1} h_m];
  * W240 exact deletion-before-success mass E[1_{deletion=m} J_{m-1}];
  * W241 finite-horizon partition identity;
  * W242 truncations and remaining no-terminal mass.
No physical numbers are claimed: the toy is an algebraic counterexample/identity check.
"""
from fractions import Fraction as F
from collections import defaultdict


def product_hazard_counterexample():
    # Abstract two-step previsible hazard:
    # h1=1/2; h2=1/4 if step1 succeeded, h2=3/4 if step1 failed.
    h1 = F(1, 2)
    exact_step2 = (1 - h1) * F(3, 4)            # = 3/8
    wrong_product = (1 - h1) * (h1 * F(1, 4) + (1 - h1) * F(3, 4))  # = 1/4
    assert exact_step2 == F(3, 8)
    assert wrong_product == F(1, 4)
    assert exact_step2 != wrong_product
    # Exact indicator recursion J1=(1-I1): P(succ at2)=E[1{no succ1} h2].
    assert exact_step2 == F(1, 2) * F(3, 4)
    return exact_step2, wrong_product


def toy_markov():
    # Start-of-step live phases. At a live phase p, one event occurs:
    # success with h[p] -> post-success phase 'S' (J becomes 0);
    # failure -> fail[p] (J unchanged).
    # Before the next step a deletion coin d[post] kills the path (state 'D').
    # 'D' has S=0 and stays D forever.
    h = {"p0": F(0), "p1": F(1, 2), "p2": F(1, 4), "S": F(0)}
    fail = {"p0": "p1", "p1": "p2", "p2": "p1", "S": "S"}
    d = {"p0": F(0), "p1": F(1, 3), "p2": F(1, 4), "S": F(0)}

    # distribution over (start-state, J) where start-state in live phases or D;
    # J in {0,1} is "not yet succeeded up to previous event".
    dist = {("p0", 1): F(1)}
    succ_mass = defaultdict(F)   # P(tau_succ = m)
    del_mass = defaultdict(F)    # P(tau_del = m < tau_succ)
    residual = []                # E[S_{m+1} J_m] after step m

    M = 12
    for m in range(1, M + 1):
        nxt = defaultdict(F)
        for (state, J), pr in dist.items():
            if state == "D":
                nxt[("D", J)] += pr
                continue
            p = state
            # success branch
            ps = h[p]
            if ps:
                succ_mass[m] += pr * J * ps
                post, Jpost = "S", 0
                p_success = pr * ps
                # deletion coin after success; J=0 so del_mass not affected
                if d[post]:
                    nxt[("D", Jpost)] += p_success * d[post]
                nxt[(post, Jpost)] += p_success * (1 - d[post])
            # failure branch
            pf = 1 - ps
            if pf:
                post, Jpost = fail[p], J
                p_fail = pr * pf
                if d[post]:
                    # deletion at step m+1 before any success
                    if Jpost == 1:
                        del_mass[m + 1] += p_fail * d[post]
                    nxt[("D", Jpost)] += p_fail * d[post]
                nxt[(post, Jpost)] += p_fail * (1 - d[post])
        dist = nxt
        # residual after step m = start of m+1 live and J=1
        residual.append(sum(pr for (st, J), pr in dist.items()
                            if st != "D" and J == 1))

    # --- checks ---
    prod = product_hazard_counterexample()
    assert prod == (F(3, 8), F(1, 4))

    cum_s = F(0)
    cum_d = F(0)
    for m in range(1, M + 1):
        cum_s += succ_mass.get(m, F(0))
        cum_d += del_mass.get(m + 1, F(0))
        # W241 at horizon m: deletions through m+1 plus residual
        res = residual[m - 1]
        lhs = cum_s + cum_d + res
        assert lhs == 1, (m, cum_s, cum_d, res, lhs)
        assert succ_mass.get(m, F(0)) >= 0 and del_mass.get(m, F(0)) >= 0
    # residual decreases (monotone)
    assert all(residual[i + 1] <= residual[i] for i in range(len(residual) - 1))
    # Each probability mass <= 1
    assert all(v <= 1 for v in succ_mass.values())
    assert all(v <= 1 for v in del_mass.values())
    # After M events plus boundary M+1 deletion, total terminal mass = 1 - residual[M-1]
    total_terminal = sum(succ_mass.get(m, F(0)) for m in range(1, M + 1)) + \
        sum(del_mass.get(m, F(0)) for m in range(2, M + 2))
    assert total_terminal == 1 - residual[-1]
    # Both-terminal probabilities sum to total; remaining no-terminal = residual[-1]
    assert residual[-1] > 0  # positive probability of surviving without success in this toy
    return succ_mass, del_mass, residual


def main():
    s, d, r = toy_markov()
    print("W239/W240 exact toy masses (steps 1..8):")
    for m in range(1, 9):
        print(f"  m={m}: succ={s.get(m, F(0))}, del={d.get(m, F(0))}, residual={r[m-1]}")
    print("W241 partition identity checked for m=1..12")
    print("W242 truncations monotone residual checked; remaining no-terminal =", r[-1])
    print("correlated-hazard counterexample: exact=3/8, naive product=1/4")
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()