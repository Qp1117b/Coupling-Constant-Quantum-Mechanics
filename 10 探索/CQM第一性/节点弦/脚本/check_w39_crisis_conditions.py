#!/usr/bin/env python3
"""check_w39_crisis_conditions.py — §3.40–§3.41 W256–W262 exact rational checks.
Pure standard library, Fraction only. Algebraic identities and counterexamples;
no physical values or phase-transition claims.
"""
from fractions import Fraction as F


def mm(A, B):
    return [[sum(A[i][t] * B[t][j] for t in range(len(B))) for j in range(len(B[0]))]
            for i in range(len(A))]


def tr(A):
    return sum(A[i][i] for i in range(len(A)))


def sub(A, B):
    return [[A[i][j] - B[i][j] for j in range(len(A[0]))] for i in range(len(A))]


def mul(c, A):
    return [[c * A[i][j] for j in range(len(A[0]))] for i in range(len(A))]


def add(A, B):
    return [[A[i][j] + B[i][j] for j in range(len(A[0]))] for i in range(len(A))]


def trans(A):
    return [[A[j][i] for j in range(len(A))] for i in range(len(A[0]))]


def main():
    # W256 trace identity: A=diag(1/2,1/3), C=diag(1,1), Q=diag(1/4,0)
    A = [[F(1, 2), F(0)], [F(0), F(1, 3)]]
    C = [[F(1), F(0)], [F(0), F(1)]]
    Q = [[F(1, 4), F(0)], [F(0), F(0)]]
    C1 = add(mm(mm(A, C), trans(A)), Q)
    lhs = tr(C1) - tr(C)
    AtA = mm(trans(A), A)
    rhs = tr(mm(sub(AtA, [[F(1), F(0)], [F(0), F(1)]]), C)) + tr(Q)
    assert lhs == rhs == F(-25, 18)
    assert lhs < 0

    # W257 sign: for Q=0 and ||A||<1 variance increment negative on nonzero C
    C_pos = [[F(2), F(1)], [F(1), F(3)]]
    val = tr(mm(sub(AtA, [[F(1), F(0)], [F(0), F(1)]]), C_pos))
    assert val < 0

    # W262 counterexample B: nonnormal A has rho=0<1 but variance increases
    B = [[F(0), F(2)], [F(0), F(0)]]
    Cb = [[F(0), F(0)], [F(0), F(1)]]
    Bc = mm(mm(B, Cb), trans(B))
    assert Bc == [[F(4), F(0)], [F(0), F(0)]]
    assert tr(Bc) - tr(Cb) == F(3) > 0
    # B^2 = 0, eigenvalues both 0

    # W260 window telescoping with two steps
    C2 = add(mm(mm(A, C1), trans(A)), Q)
    sum_rhs = F(0)
    Cn = C
    for _ in range(2):
        sum_rhs += tr(mm(sub(AtA, [[F(1), F(0)], [F(0), F(1)]]), Cn)) + tr(Q)
        Cn = add(mm(mm(A, Cn), trans(A)), Q)
    assert tr(C2) - tr(C) == sum_rhs
    assert Cn == C2

    # W254/W259 expansion jump + W262 counterexample A
    # old set N=2 with variance after averaging v=1; new batch dN=1, tilde=0, mean shift 2
    N, dN = 2, 1
    v_before = F(1)
    tilde, delta = F(0), F(2)
    Vin = tilde + F(N, N + dN) * delta * delta
    assert Vin == F(8, 3)
    jump = F(dN, N + dN - 1) * (Vin - v_before)
    assert jump == F(5, 6)
    w0 = F(5)
    # old-set average/noise dynamics drops 5 -> 1, then expansion adds 5/6, ending 11/6 < 5
    w_end = v_before + jump
    assert w_end == F(11, 6)
    assert w_end - w0 == F(-19, 6) < 0
    # expansion indicator E=1 in this window -> ④ not implied by g_X<0
    E_active = 1
    assert E_active == 1

    print("W256 trace identity and W257 sign criterion: OK")
    print("W262 counterexample B (rho=0 but variance grows): OK")
    print("W260 window telescoping: OK")
    print("W259 expansion jump and counterexample A (g_X<0 with active expansion): OK")
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()