# -*- coding: utf-8 -*-
"""Exact Fraction checks for W206-W210: second-event balance, connection propensity and cycle-closing probability."""
from fractions import Fraction as Fr


def q_after_first(outcome, delta, eps, lam):
    q = [Fr(1, 3), Fr(1, 3), Fr(1, 3)]  # production, proliferation, connection
    qp, qb, qc = q
    if outcome == "bud_fail":
        qb2 = (1 - eps) * qb
        qp2 = qp + eps * qb
        qc2 = qc
    elif outcome == "con_fail":
        qc2 = (1 - eps) * qc
        qp2 = qp + eps * qc
        qb2 = qb
    elif outcome == "prod":
        if delta == 1:
            qp2 = qp + eps * (1 - qp)
            qb2 = (1 - eps) * qb
            qc2 = (1 - eps) * qc
        elif delta == 0:
            qp2, qb2, qc2 = qp, qb, qc
        elif delta == -1:
            qp2 = (1 - eps) * qp
            den = qb + qc
            qb2 = qb + eps * qp * qb / den
            qc2 = qc + eps * qp * qc / den
        else:
            raise ValueError(delta)
    else:
        raise ValueError(outcome)
    # forgetting step toward (1/3,1/3,1/3)
    vals = []
    for x in (qp2, qb2, qc2):
        vals.append(x + lam * (Fr(1, 3) - x))
    assert sum(vals) == 1
    assert min(vals) >= 0
    return tuple(vals)


def c_coeff(outcome, delta):
    if outcome == "con_fail" or (outcome == "prod" and delta == 1):
        return Fr(-1, 3)
    if outcome == "bud_fail" or (outcome == "prod" and delta == 0):
        return Fr(0)
    if outcome == "prod" and delta == -1:
        return Fr(1, 6)
    raise ValueError((outcome, delta))


def main():
    # W208: exact connection propensity after first event.
    for eps in [Fr(1, 5), Fr(1, 2), Fr(4, 5)]:
        for lam in [Fr(0), Fr(1, 10), Fr(2, 5)]:
            cases = [("bud_fail", None), ("con_fail", None)]
            cases += [("prod", d) for d in (1, 0, -1)]
            for outcome, delta in cases:
                q = q_after_first(outcome, delta, eps, lam)
                want = Fr(1, 3) + eps * (1 - lam) * c_coeff(outcome, delta)
                assert q[2] == want, (outcome, delta, eps, lam, q[2], want)
    print("W208 post-first-step connection propensity OK")

    # W206-W207: balance and second-step threshold.
    E = Fr(2)
    nstar = 3
    for Z in (0, 1):
        for M in range(4):
            R = E * (nstar * Z + M)
            B2 = R - E
            assert B2 == E * (nstar * Z + M - 1)
            assert (B2 < 0) == (Z == 0 and M == 0)
            for Et in [Fr(1), Fr(5, 2), Fr(4), Fr(5)]:
                feasible = (Et <= E * nstar) and (Et <= B2)
                formula = (B2 >= Et) and (Et <= E * nstar)
                assert feasible == formula
    print("W206-W207 post-first-step balance and threshold OK")

    # W209: second-step cycle-closing probability = indicator * q_conn * sum mu over closeable feasible targets.
    eps, lam = Fr(1, 2), Fr(1, 10)
    qconn = q_after_first("prod", 1, eps, lam)[2]
    mu = {"a": Fr(1, 4), "b": Fr(1, 3), "c": Fr(5, 12)}
    assert sum(mu.values()) == 1
    Pstar, B2 = Fr(6), Fr(2)
    E_t = {"a": Fr(1), "b": Fr(3), "c": Fr(2)}
    reaches_parent = {"a": True, "b": True, "c": False}
    feasible_back = [t for t in mu if E_t[t] <= min(Pstar, B2) and reaches_parent[t]]
    got = qconn * sum(mu[t] for t in feasible_back)
    want = qconn * mu["a"]
    assert got == want
    # If B2<0, R1 deletes the node before any event, so the branch probability is zero.
    def prob(B):
        return Fr(0) if B < 0 else qconn * sum(mu[t] for t in mu if E_t[t] <= min(Pstar, B) and reaches_parent[t])
    assert prob(Fr(-1)) == 0
    print("W209 second-step cycle-closing probability OK")

    # W210: product Bernoulli generating function for M_star under local product conditional independence.
    ps = [Fr(1, 4), Fr(1, 3), Fr(2, 5)]
    def convolve(seq):
        poly = [Fr(1)]
        for p in seq:
            nxt = [Fr(0)] * (len(poly) + 1)
            for k, a in enumerate(poly):
                nxt[k] += a * (1 - p)
                nxt[k + 1] += a * p
            poly = nxt
        return poly
    poly = convolve(ps)
    assert sum(poly) == 1
    assert sum(k * poly[k] for k in range(len(poly))) == sum(ps)
    # Direct convolution for two nodes equals polynomial coefficients.
    p1, p2 = ps[0], ps[1]
    conv = [(1 - p1) * (1 - p2), p1 * (1 - p2) + (1 - p1) * p2, p1 * p2]
    assert conv == convolve([p1, p2])
    print("W210 incoming-count Bernoulli generating function OK")
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()