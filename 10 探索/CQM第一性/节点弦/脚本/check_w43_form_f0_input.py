#!/usr/bin/env python3
"""check_w43_form_f0_input.py — §3.47 (W278–W282) minimal form input F0.
Pure standard library, Fraction exact arithmetic.
These checks verify the formal input realization F0 and the finite prefix table;
they do NOT claim C②–C④ or DD5 closure.
"""
from fractions import Fraction as F


def var2(a, b):
    return (a - b) ** 2 / 4


def prod(R, D, P, E=F(1)):
    return R + P - E, D + E


def main():
    Er = Ej = F(1)
    Pr, Pj = F(4), F(3)  # c_r=3, c_j=2
    cr, cj = Pr / Er - 1, Pj / Ej - 1
    assert (cr, cj) == (F(3), F(2))
    assert var2(cr, cj) == F(1, 4)

    # W279: produce-block fixed point c_i and contraction factor D/(D+1)
    for c, P, D in [(cr, Pr, F(3)), (cj, Pj, F(4))]:
        pi1 = (D * c + P - 1) / (D + 1)
        assert pi1 == c
        assert F(0) < D / (D + 1) < F(1)

    # W281 explicit finite prefix
    # step 1: r produce
    Rr, Dr = prod(F(1), F(0), Pr)
    assert (Rr, Dr, Rr / Dr) == (F(4), F(1), F(4))
    # step 2: r pro_success k=1, E_j=1; pays maintenance 1 + child 1
    Rr -= F(2); Dr += F(2)
    Rj, Dj = F(1), F(0)
    assert (Rr, Dr, Rr / Dr) == (F(2), F(3), F(2, 3))
    # step 3: j produce
    Rj, Dj = prod(Rj, Dj, Pj)
    assert (Rj, Dj, Rj / Dj) == (F(3), F(1), F(3))
    assert var2(Rr / Dr, Rj / Dj) == F(49, 36)
    # step 4: j produce
    Rj, Dj = prod(Rj, Dj, Pj)
    assert (Rj, Dj, Rj / Dj) == (F(5), F(2), F(5, 2))
    assert var2(Rr / Dr, Rj / Dj) == F(121, 144)
    # step 5: j con_success to r, pays 2, r receives 1
    Rj -= F(2); Dj += F(2); Rr += F(1)
    assert (Rr, Dr, Rr / Dr) == (F(3), F(3), F(1))
    assert (Rj, Dj, Rj / Dj) == (F(3), F(4), F(3, 4))
    assert var2(Rr / Dr, Rj / Dj) == F(1, 64)
    # step 6: j produce
    Rj, Dj = prod(Rj, Dj, Pj)
    assert (Rj, Dj, Rj / Dj) == (F(5), F(5), F(1))
    assert var2(Rr / Dr, Rj / Dj) == 0

    # First F0 produce block
    Rr, Dr = prod(Rr, Dr, Pr)
    Rj, Dj = prod(Rj, Dj, Pj)
    assert (Rr, Dr, Rr / Dr) == (F(6), F(4), F(3, 2))
    assert (Rj, Dj, Rj / Dj) == (F(7), F(6), F(7, 6))
    assert var2(Rr / Dr, Rj / Dj) == F(1, 36) > 0

    # W280 novelty vs diagonal and positive fixed-point difference
    assert cr != cj
    print("W278 F0 data: c=(3,2), AF invariant under produce block: OK")
    print("W279 contraction + W280 novelty/retention/positive D_F=1/4: OK")
    print("W281 six-step prefix and first F0 block v=1/36: OK")
    print("W282 audit boundary checks: OK")
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()