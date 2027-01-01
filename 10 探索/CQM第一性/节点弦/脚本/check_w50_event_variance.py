#!/usr/bin/env python3
"""W50: exact algebra checks for §3.54 (W314–W317).

Enumerates a handful of abstract outcomes with Fraction arithmetic;
no random sampling, no dynamics simulation.
"""
from fractions import Fraction as F


def mean(xs):
    return sum(xs, F(0)) / len(xs)


def var(xs):
    m = mean(xs)
    return sum((x - m) ** 2 for x in xs) / len(xs)


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def p_perp_sq(delta):
    m = mean(delta)
    return sum((d - m) ** 2 for d in delta)  # ||P_perp delta||^2


def check_w314_w315():
    V = [F(1, 4), F(1, 2), F(3, 4)]
    N = len(V)
    v0 = var(V)
    z = [x - mean(V) for x in V]

    # Outcomes: (weight, kind, new_pi_on_old_or_full, new_pi_birth)
    # kind K: same V, new_pi has length 3
    # kind B: all three old survive + one birth
    # kind D: delete index 1 and birth one new node (old survivors 0,2)
    outcomes = [
        (F(1, 4), "K", [F(1, 2), F(1, 3), F(3, 4)], []),
        (F(1, 4), "K", [F(1, 8), F(1, 2), F(7, 8)], []),
        (F(1, 6), "B", [F(1, 3), F(2, 5), F(4, 5)], [F(1, 5)]),
        (F(1, 6), "B", [F(1, 6), F(1, 6), F(5, 6)], [F(3, 4)]),
        (F(1, 12), "D", [F(1, 3), F(4, 5)], [F(1, 2)]),  # survivors 0,2
        (F(1, 12), "D", [F(2, 3), F(1, 4)], [F(1, 10)]),
    ]
    assert sum(w for w, *_ in outcomes) == 1

    beta_K = [F(0)] * N
    lhs_K = F(0)
    second_K = F(0)
    lhs_total = F(0)
    lhs_delta = F(0)

    for w, kind, new, births in outcomes:
        if kind == "K":
            v1 = var(new)
            dv = v1 - v0
            lhs_K += w * dv
            lhs_total += w * dv
            delta = [new[i] - V[i] for i in range(N)]
            for i in range(N):
                beta_K[i] += w * delta[i]
            second_K += w * p_perp_sq(delta)
        elif kind == "B":
            full = new + births
            v1 = var(full)
            dv = v1 - v0
            lhs_total += w * dv
            lhs_delta += w * dv

            # W315 additive bookkeeping Q, S1, N
            Q0 = sum(x * x for x in V)
            S10 = sum(V)
            Q1 = sum(x * x for x in full)
            S11 = sum(full)
            N1 = len(full)
            assert v1 == Q1 / N1 - (S11 / N1) ** 2
            assert N1 == N + len(births)

            # W315b uses direct Q,S,N difference
            dQ = Q1 - Q0
            dS = S11 - S10
            dN = N1 - N
            v1_b = (Q0 + dQ) / (N + dN) - ((S10 + dS) / (N + dN)) ** 2
            assert v1_b == v1
        else:  # D: delete index 1, survivors are 0 and 2, then birth
            surv = new + births
            v1 = var(surv)
            dv = v1 - v0
            lhs_total += w * dv
            lhs_delta += w * dv

            Q0 = sum(x * x for x in V)
            S10 = sum(V)
            Q1 = sum(x * x for x in surv)
            S11 = sum(surv)
            N1 = len(surv)
            # additive: subtract deleted old square, update survivors, add births
            deleted = V[1]
            assert N1 == N - 1 + len(births)
            old_survivors = [V[0], V[2]]
            assert Q1 == (
                Q0
                - deleted * deleted
                + sum(new[i] ** 2 - old_survivors[i] ** 2 for i in range(2))
                + sum(b * b for b in births)
            )
            assert S11 == (
                S10
                - deleted
                + sum(new[i] - old_survivors[i] for i in range(2))
                + sum(births)
            )
            # W298/W299 check the post-deletion survivor variance
            v_surv_only = var(new)
            v_birth_only = var(births)
            mR = mean(new)
            mB = mean(births)
            nR = len(new)
            nB = len(births)
            assert v1 == (
                F(nR, N1) * v_surv_only
                + F(nB, N1) * v_birth_only
                + F(nR * nB, N1 * N1) * (mB - mR) ** 2
            )

    rhs_K = F(2, N) * dot(z, beta_K) + F(1, N) * second_K
    assert lhs_K == rhs_K, (lhs_K, rhs_K)
    assert lhs_total == rhs_K + lhs_delta
    # Full W314b identity in expectation
    total_rhs = rhs_K + lhs_delta
    assert lhs_total == total_rhs


def check_w316_telescoping():
    # Scalar telescoping identity: v_3 - v_0 = sum (v_{n+1}-v_n).
    vs = [F(3, 4), F(1, 2), F(2, 3), F(1, 3)]
    lhs = vs[-1] - vs[0]
    rhs = sum(vs[i + 1] - vs[i] for i in range(len(vs) - 1))
    assert lhs == rhs


def main():
    check_w314_w315()
    check_w316_telescoping()
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()