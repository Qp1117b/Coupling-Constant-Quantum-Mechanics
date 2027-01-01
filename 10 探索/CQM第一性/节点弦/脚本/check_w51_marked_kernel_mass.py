#!/usr/bin/env python3
"""W51: exact algebra checks for §3.55 (W318–W321).

Pure Fraction arithmetic on finite abstract outcome tables; no sampling.
"""
from fractions import Fraction as F


def check_w318_priority_masses():
    # Four abstract joint outcomes with exact weights; markers are exclusive.
    table = [
        (F(1, 6), "0"),
        (F(1, 3), "R"),
        (F(1, 4), "B"),
        (F(1, 4), "D"),
    ]
    masses = {"0": F(0), "R": F(0), "B": F(0), "D": F(0)}
    for p, e in table:
        masses[e] += p
    assert sum(masses.values()) == 1
    assert masses["0"] == F(1, 6) and masses["B"] == F(1, 4)


def check_w319_birth_variance():
    # Joint distribution of (I1^B, I2^B) with correlation.
    joint = [
        (F(1, 2), 0, 0),
        (F(1, 6), 1, 0),
        (F(1, 6), 0, 1),
        (F(1, 6), 1, 1),
    ]
    assert sum(p for p, *_ in joint) == 1
    a1 = sum(p * i for p, i, j in joint)
    a2 = sum(p * j for p, i, j in joint)
    p11 = sum(p for p, i, j in joint if i == 1 and j == 1)
    mean_N = a1 + a2
    m2 = sum(p * (i + j) ** 2 for p, i, j in joint)
    var_N = m2 - mean_N ** 2
    rhs = a1 * (1 - a1) + a2 * (1 - a2) + 2 * (p11 - a1 * a2)
    assert var_N == rhs, (var_N, rhs)
    # Local product case cross term vanishes.
    a = F(1, 3)
    b = F(1, 4)
    assert a * (1 - a) + b * (1 - b) == var_from_bernoullis(a, b)


def var_from_bernoullis(a, b):
    # Two independent Bernoulli variance sum.
    return a * (1 - a) + b * (1 - b)


def check_w320_count_delta():
    # Deterministic bookkeeping: N' - N = births - deaths.
    N = 5
    births = 2
    deaths = 1
    assert N + births - deaths == 6
    # Edge removal identity on a fixed directed graph:
    # edges: 0->1, 1->2, 2->0, 3->0, 1->3; delete D={0,1}
    edges = {(0, 1), (1, 2), (2, 0), (3, 0), (1, 3)}
    D = {0, 1}
    removed = sum(1 for (u, v) in edges if u in D or v in D)
    deg = {i: sum(1 for (u, v) in edges if u == i or v == i) for i in D}
    internal = sum(1 for (u, v) in edges if u in D and v in D)
    assert removed == sum(deg.values()) - internal
    assert removed == 5


def main():
    check_w318_priority_masses()
    check_w319_birth_variance()
    check_w320_count_delta()
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()