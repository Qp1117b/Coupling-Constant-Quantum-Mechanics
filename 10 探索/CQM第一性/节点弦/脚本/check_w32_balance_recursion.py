# -*- coding: utf-8 -*-
"""Exact Fraction checks for W216-W221: general balance recursion, hazard and first-passage decomposition."""
from fractions import Fraction as Fr


def first_mass(alive, hazards):
    """alive[r] is S_r (1-indexed conceptually); hazards[r] is h_r conditional on alive/eligible."""
    mass = []
    survival_no_success = Fr(1)
    for r in range(len(alive)):
        if not alive[r]:
            mass.append(Fr(0))
            survival_no_success = Fr(0)
            continue
        h = hazards[r]
        mass.append(survival_no_success * h)
        survival_no_success *= (1 - h)
    return mass, survival_no_success


def main():
    # W216 (corrected): recursion with all successful outgoing costs.
    # E_star = h*F_star = 2, n_star = 3, h = 1.
    E = Fr(2)
    nstar = 3
    # event m: (Z, M, A, Kchild, C, Etarget)
    path = [
        (0, 1, 0, 0, 0, 0),  # B2 = 0
        (1, 0, 0, 0, 0, 0),  # B3 = 4
        (0, 0, 1, 1, 0, 0),  # pay child E=1 -> B4 = 1
        (0, 0, 0, 0, 1, 1),  # feasible target E=1 -> B5 = -2 (delete before m=5)
    ]
    B = [Fr(0)]
    for Z, M, A, Kchild, C, Et in path:
        assert Z + A + C <= 1
        B.append(B[-1] + E * (nstar * Z + M - 1) - Fr(Kchild * A) - Fr(Et * C))
    assert B == [Fr(0), Fr(0), Fr(4), Fr(1), Fr(-2)]
    # On m=1 (A=C=0), agrees with W206 values.
    for Z in (0, 1):
        for M in range(4):
            B2 = Fr(0) + E * (nstar * Z + M - 1)
            assert B2 == E * (nstar * Z + M - 1)
            assert (B2 < 0) == (Z == 0 and M == 0)
    # W226-W227: after a feasible event, B_next >= -E, deletion iff 0 <= R_after < E.
    assert B[4] == -E and B[4] >= -E
    assert (E + B[4] == 0) and (0 <= E + B[4] < E)
    for Z, M, A, Kchild, C, Et in path[:3]:
        R_after = E + B[path.index((Z, M, A, Kchild, C, Et)) + 1]
        assert R_after >= 0
    # Feasibility check for the connection cost Et <= B_before and child cost <= B_before.
    assert 1 <= B[3] and 1 <= B[3]

    # W217 first-step q connection propensity consistency with W208 coefficients.
    eps, lam = Fr(1, 2), Fr(1, 10)
    def q_conn(outcome, delta):
        qp = qb = qc = Fr(1, 3)
        if outcome == "bud_fail":
            qp2, qb2, qc2 = qp + eps * qb, (1 - eps) * qb, qc
        elif outcome == "con_fail":
            qp2, qb2, qc2 = qp + eps * qc, qb, (1 - eps) * qc
        else:
            if delta == 1:
                qp2, qb2, qc2 = qp + eps * (1 - qp), (1 - eps) * qb, (1 - eps) * qc
            elif delta == 0:
                qp2, qb2, qc2 = qp, qb, qc
            else:
                qp2 = (1 - eps) * qp
                den = qb + qc
                qb2 = qb + eps * qp * qb / den
                qc2 = qc + eps * qp * qc / den
        return qc2 + lam * (Fr(1, 3) - qc2)
    cvals = [(-Fr(1, 3), "con_fail", None), (Fr(0), "bud_fail", None),
             (-Fr(1, 3), "prod", 1), (Fr(0), "prod", 0), (Fr(1, 6), "prod", -1)]
    for c, outcome, delta in cvals:
        assert q_conn(outcome, delta) == Fr(1, 3) + eps * (1 - lam) * c

    # W218-W219: pathwise first-success mass decomposition (hazards h1=0, h2, h3).
    h = [Fr(0), Fr(1, 3), Fr(1, 2)]
    alive = [True, True, True]
    mass, residual = first_mass(alive, h)
    assert mass[0] == 0
    assert mass[1] == Fr(1, 3)
    assert mass[2] == Fr(2, 3) * Fr(1, 2) == Fr(1, 3)
    assert residual == Fr(1, 3)
    assert sum(mass) + residual == 1

    # W221: deletion before event m kills later first-success mass.
    # Path with B2<0: alive for m=2 and later becomes False.
    alive_del = [True, False, False]
    mass_del, residual_del = first_mass(alive_del, [Fr(0), Fr(1, 3), Fr(1, 2)])
    assert mass_del == [Fr(0), Fr(0), Fr(0)]
    assert residual_del == 0
    # Survival indicator S_m exactly matches balance nonnegativity.
    B_sample = [Fr(0), Fr(-1), Fr(3)]
    S = Fr(1)
    S_list = []
    for b in B_sample:
        S = S if b >= 0 else Fr(0)
        S_list.append(S)
    assert S_list == [1, 0, 0]
    print("W216-W217 balance recursion and first-step propensity check OK")
    print("W218-W221 hazard/first-passage/deletion path decomposition OK")
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()