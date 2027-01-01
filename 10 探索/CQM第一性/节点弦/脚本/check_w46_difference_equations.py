#!/usr/bin/env python3
"""W46: exact algebraic checks for §3.50 (W291–W297).

Pure standard library + fractions.Fraction.  No random sampling and no simulation:
the arrays below are arbitrary rational patch values used only to verify exact
algebraic identities (drift enumeration, variance balance, variance merge).
"""
from fractions import Fraction as F


def close(a, b):
    assert a == b, f"mismatch: {a} != {b}"


def mean(x):
    N = len(x)
    return sum(x, F(0)) / N


def var_pop(x):
    N = len(x)
    m = mean(x)
    return sum((xi - m) ** 2 for xi in x) / N


def check_w292_drift_enumeration():
    """Node-level enumeration of the five event types equals (W292) term-by-term."""
    D, E_i, P_i, pi = F(7, 3), F(2), F(11, 5), F(5, 4)
    q_out, q_pro, q_con = F(3, 10), F(4, 10), F(3, 10)

    # Two possible child-maintenance values under successful proliferation.
    E_j1, E_j2 = F(3), F(5)
    rho1, rho2 = F(1, 4), F(1, 6)
    rho_success = rho1 + rho2
    rho_fail = 1 - rho_success

    # Two feasible targets under successful connection.
    E_t1, E_t2 = F(2), F(7, 2)
    mu1, mu2 = F(1, 3), F(1, 2)
    mu_success = mu1 + mu2
    mu_fail = 1 - mu_success

    # Incoming target income from one other source with probability q_j * mu_{j->i}.
    E_src = F(4)  # target maintenance E_i of the income receiver is E_i below
    qj_con, muj_i = F(1, 2), F(1, 5)
    incoming = E_i / D * (qj_con * muj_i)

    # Direct enumeration of Δπ on surviving branch.
    d_pro = (P_i - (1 + pi) * E_i) / (D + E_i)
    d_fail = -(1 + pi) * E_i / (D + E_i)
    d_pro1 = -(1 + pi) * (E_i + E_j1) / (D + E_i + E_j1)
    d_pro2 = -(1 + pi) * (E_i + E_j2) / (D + E_i + E_j2)
    d_con1 = -(1 + pi) * (E_i + E_t1) / (D + E_i + E_t1)
    d_con2 = -(1 + pi) * (E_i + E_t2) / (D + E_i + E_t2)

    enumerated = (
        q_out * d_pro
        + q_pro * rho_fail * d_fail
        + q_pro * rho1 * d_pro1
        + q_pro * rho2 * d_pro2
        + q_con * mu_fail * d_fail
        + q_con * mu1 * d_con1
        + q_con * mu2 * d_con2
        + incoming
    )

    closed = (
        q_out * (P_i - (1 + pi) * E_i) / (D + E_i)
        - (q_pro * rho_fail + q_con * mu_fail) * (1 + pi) * E_i / (D + E_i)
        - q_pro * rho1 * (1 + pi) * (E_i + E_j1) / (D + E_i + E_j1)
        - q_pro * rho2 * (1 + pi) * (E_i + E_j2) / (D + E_i + E_j2)
        - q_con * mu1 * (1 + pi) * (E_i + E_t1) / (D + E_i + E_t1)
        - q_con * mu2 * (1 + pi) * (E_i + E_t2) / (D + E_i + E_t2)
        + incoming
    )
    close(enumerated, closed)

    # The two closed-form pieces in W292 must also match on total failure probability.
    close(rho_fail + rho_success, 1)
    close(mu_fail + mu_success, 1)


def check_w294_variance_balance():
    """Exact discrete variance balance with a finite zero-mean perturbation law."""
    N = 3
    pi = [F(1, 2), F(3, 2), F(5, 2)]
    b = [F(1, 5), F(-2, 5), F(1, 10)]

    # Finite support law for ξ with exact zero mean.
    # Support vectors chosen so that the covariance is non-diagonal and nonzero.
    supports = [
        ([F(1, 3), F(-1, 3), F(0)], F(1, 4)),
        ([F(-1, 3), F(2, 3), F(-1, 3)], F(1, 4)),
        ([F(0), F(-1, 3), F(1, 3)], F(1, 4)),
        ([F(0), F(0), F(0)], F(1, 4)),
    ]
    mean_xi = [F(0), F(0), F(0)]
    for v, p in supports:
        for k in range(N):
            mean_xi[k] += p * v[k]
    close(mean_xi, [F(0), F(0), F(0)])

    # Covariance matrix of ξ.
    Xi = [[F(0) for _ in range(N)] for _ in range(N)]
    for v, p in supports:
        for i in range(N):
            for j in range(N):
                Xi[i][j] += p * v[i] * v[j]

    # Direct expectation of v(pi + b + ξ) - v(pi).
    lhs = F(0)
    for v, p in supports:
        nxt = [pi[k] + b[k] + v[k] for k in range(N)]
        lhs += p * (var_pop(nxt) - var_pop(pi))

    # RHS of W294: 2/N <z,b> + 1/N ||P_perp b||^2 + 1/N tr(P_perp Xi P_perp).
    z = [pi[k] - mean(pi) for k in range(N)]
    inner = sum(z[k] * b[k] for k in range(N))
    b_centered = [b[k] - mean(b) for k in range(N)]
    b_sq = sum(x * x for x in b_centered)
    # P_perp = I - J/N.  tr(P Xi P) = sum Xi_ii - (1/N) sum_{ij} Xi_ij.
    tr_xi = sum(Xi[k][k] for k in range(N))
    sum_all_xi = sum(Xi[i][j] for i in range(N) for j in range(N))
    noise_trace = tr_xi - sum_all_xi / N
    rhs = F(2, N) * inner + F(1, N) * b_sq + F(1, N) * noise_trace
    close(lhs, rhs)

    # Deterministic branch ξ=0: the b^2 term is mandatory and exact.
    nxt = [pi[k] + b[k] for k in range(N)]
    lhs_det = var_pop(nxt) - var_pop(pi)
    rhs_missing_sq = F(2, N) * inner
    rhs_exact = F(2, N) * inner + F(1, N) * b_sq
    close(lhs_det, rhs_exact)
    assert lhs_det != rhs_missing_sq, "deterministic b^2 term must not vanish"


def check_w295_variance_merge():
    """Exact population-variance merge identity under expansion."""
    old = [F(1, 2), F(7, 5), F(4, 3)]
    new = [F(2), F(5, 4), F(9, 2), F(1, 10)]
    N, M = len(old), len(new)
    Np = N + M
    merged = old + new
    lhs = var_pop(merged)
    rhs = (
        F(N, Np) * var_pop(old)
        + F(M, Np) * var_pop(new)
        + F(N * M, Np * Np) * (mean(new) - mean(old)) ** 2
    )
    close(lhs, rhs)


def check_w297_linearized_balance():
    """Quadratic expansion of W294 in the deterministic linear branch."""
    N = 3
    z = [F(1, 3), F(-2, 3), F(1, 3)]
    # A = P_perp J P_perp: build J then project twice.
    J = [[F(0), F(1, 2), F(0)], [F(1, 3), F(-1), F(1, 4)], [F(0), F(2, 5), F(-1, 2)]]

    def mat_vec(M, v):
        return [sum(M[i][j] * v[j] for j in range(N)) for i in range(N)]

    def project(v):
        m = mean(v)
        return [x - m for x in v]

    Az = project(mat_vec(J, project(z)))
    ztAz = sum(z[i] * Az[i] for i in range(N))
    norm_Az = sum(x * x for x in Az)
    lhs = var_pop([z[i] + Az[i] for i in range(N)]) - var_pop(z)
    rhs = F(2, N) * ztAz + F(1, N) * norm_Az
    close(lhs, rhs)


def main():
    check_w292_drift_enumeration()
    check_w294_variance_balance()
    check_w295_variance_merge()
    check_w297_linearized_balance()
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()