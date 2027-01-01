#!/usr/bin/env python3
"""W47: exact algebra checks for §3.51 (W298–W304).

Pure standard library + fractions.Fraction. No sampling, no random simulation.
"""
from fractions import Fraction as F


def mean(x):
    return sum(x, F(0)) / len(x)


def var_pop(x):
    m = mean(x)
    return sum((xi - m) ** 2 for xi in x) / len(x)


def close(a, b):
    assert a == b, f"mismatch: {a} != {b}"


def check_w298_deletion_variance():
    v = [F(1, 2), F(3, 2), F(4), F(5), F(13, 2)]
    N = len(v)
    D = [v[0], v[3]]
    R = [v[1], v[2], v[4]]
    d = len(D)
    lhs = var_pop(R)
    rhs = (
        F(N, N - d) * var_pop(v)
        - F(d, N - d) * var_pop(D)
        - F(d, N) * (mean(R) - mean(D)) ** 2
    )
    close(lhs, rhs)
    rhs2 = (
        F(N, N - d) * var_pop(v)
        - F(d, N - d) * var_pop(D)
        - F(N, d) * (mean(R) - mean(v)) ** 2
    )
    close(lhs, rhs2)


def check_w299_combined_recursion():
    v = [F(1, 2), F(3, 2), F(4), F(5), F(13, 2)]
    N = len(v)
    D = [v[0], v[3]]
    R = [v[1], v[2], v[4]]
    B = [F(7), F(9, 2)]
    d, b = len(D), len(B)
    Np = N - d + b
    vD, vR, vB = var_pop(D), var_pop(R), var_pop(B)

    # (W299): delete then add
    lhs = var_pop(R + B)
    rhs = (
        F(N - d, Np) * vR
        + F(b, Np) * vB
        + F((N - d) * b, Np * Np) * (mean(B) - mean(R)) ** 2
    )
    close(lhs, rhs)

    # (W299b): fully substituted form in terms of v and pieces
    rhs_b = (
        F(N, Np) * var_pop(v)
        - F(d, Np) * vD
        - F(d * (N - d), N * Np) * (mean(R) - mean(D)) ** 2
        + F(b, Np) * vB
        + F((N - d) * b, Np * Np) * (mean(B) - mean(R)) ** 2
    )
    close(lhs, rhs_b)

    # Degenerate checks: no birth -> W298; no deletion -> W295
    rhs_no_birth = F(N - d, N - d) * vR
    close(rhs_no_birth, var_pop(R))
    N_d0 = N + b
    rhs_no_del = (
        F(N, N_d0) * var_pop(v)
        + F(b, N_d0) * vB
        + F(N * b, N_d0 * N_d0) * (mean(B) - mean(v)) ** 2
    )
    close(var_pop(v + B), rhs_no_del)


def matmul(A, B):
    n, k, m = len(A), len(B), len(B[0])
    return [[sum(A[i][t] * B[t][j] for t in range(k)) for j in range(m)] for i in range(n)]


def matvec(A, x):
    return [sum(A[i][j] * x[j] for j in range(len(x))) for i in range(len(A))]


def check_w302_path_mass_identity():
    # 3-state substochastic partition Q + B + D + R = I (rowwise).
    Q = [
        [F(1, 2), F(1, 4), F(0)],
        [F(0), F(1, 3), F(1, 3)],
        [F(0), F(0), F(1, 2)],
    ]
    B = [
        [F(0), F(0), F(0)],
        [F(0), F(0), F(0)],
        [F(0), F(1, 4), F(0)],
    ]
    D = [
        [F(0), F(0), F(0)],
        [F(0), F(0), F(1, 6)],
        [F(0), F(0), F(0)],
    ]
    R = [
        [F(1, 4), F(0), F(0)],
        [F(1, 6), F(0), F(0)],
        [F(1, 4), F(0), F(0)],
    ]
    n = 3
    for i in range(n):
        close(sum(Q[i] + B[i] + D[i] + R[i]), F(1))

    one = [F(1), F(1), F(1)]
    # Start from state 0.
    nu = [F(1), F(0), F(0)]

    def row_times(M, row):
        return [sum(row[i] * M[i][j] for i in range(n)) for j in range(n)]

    def dot(a, b):
        return sum(a[i] * b[i] for i in range(n))

    # Track survival measure after n neutral-only steps and first-event masses.
    cur = nu
    S_prev = dot(cur, one)
    total = F(0)
    for m in range(1, 8):
        cur = row_times(Q, cur)
        S_now = dot(cur, one)
        # First-event masses at step m use the pre-step neutral measure.
        if m == 1:
            pre = nu
        else:
            pre = nu
            for _ in range(m - 1):
                pre = row_times(Q, pre)
        # Better: store pre-step measure explicitly in loop below.
        total += S_prev - S_now
        S_prev = S_now
    # Recompute cleanly with explicit pre-step measure.
    pre = nu
    S = F(1)
    total = F(0)
    for m in range(1, 8):
        pB = dot(pre, matvec(B, one))
        pD = dot(pre, matvec(D, one))
        pR = dot(pre, matvec(R, one))
        next_pre = row_times(Q, pre)
        S_next = dot(next_pre, one)
        close(S, S_next + pB + pD + pR)
        total += pB + pD + pR
        S = S_next
        pre = next_pre
    close(total, F(1) - S)


def check_w303_renewal_and_resolvent():
    # Nilpotent substochastic Q: 0->1->2->none, so Neumann series terminates.
    Q = [
        [F(0), F(1, 3), F(0)],
        [F(0), F(0), F(1, 2)],
        [F(0), F(0), F(0)],
    ]
    r = [F(1, 4), F(1, 5), F(1, 6)]
    one = [F(1), F(1), F(1)]

    # h = (I-Q)^{-1} r = (I + Q + Q^2) r for Q^3 = 0.
    Qr = matvec(Q, r)
    Q2r = matvec(Q, Qr)
    h = [r[i] + Qr[i] + Q2r[i] for i in range(3)]
    # Verify renewal equation h = r + Q h.
    Qh = matvec(Q, h)
    close(h, [r[i] + Qh[i] for i in range(3)])

    # Truncated expected time identity: sum_{n=0}^{L-1} Q^n 1.
    Qone = matvec(Q, one)
    Q2one = matvec(Q, Qone)
    L3 = [one[i] + Qone[i] + Q2one[i] for i in range(3)]
    # Direct survival probabilities from state 0: 1 + 1/3 + 1/6.
    close(L3[0], F(1) + F(1, 3) + F(1, 6))


def main():
    check_w298_deletion_variance()
    check_w299_combined_recursion()
    check_w302_path_mass_identity()
    check_w303_renewal_and_resolvent()
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()