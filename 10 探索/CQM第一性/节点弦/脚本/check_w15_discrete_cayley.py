# -*- coding: utf-8 -*-
"""§3.13.4 (W123)–(W129) Cayley step–residue and matrix-residue exact checks.
Pure Python stdlib (Fraction arithmetic); no floating-point assertion is used.
"""
from fractions import Fraction as F
import math


def norm(p):
    p = [F(x) for x in p]
    while len(p) > 1 and p[-1] == 0:
        p.pop()
    return p


def padd(a, b):
    n = max(len(a), len(b))
    r = [F(0)] * n
    for i, x in enumerate(a):
        r[i] += x
    for i, x in enumerate(b):
        r[i] += x
    return norm(r)


def pscale(a, c):
    return norm([c * x for x in a])


def pmul(a, b):
    r = [F(0)] * (len(a) + len(b) - 1)
    for i, x in enumerate(a):
        for j, y in enumerate(b):
            r[i + j] += x * y
    return norm(r)


def pderiv(a):
    return norm([F(i) * a[i] for i in range(1, len(a))])


def peval(a, z):
    z = F(z)
    out = F(0)
    for x in reversed(a):
        out = out * z + x
    return out


def pz(a):
    return norm([F(0)] + list(a))


def mul_all(polys):
    r = [F(1)]
    for p in polys:
        r = pmul(r, p)
    return r


def poly_det(M):
    n = len(M)
    if n == 1:
        return norm(M[0][0])
    res = [F(0)]
    for j in range(n):
        e = M[0][j]
        if all(x == 0 for x in e):
            continue
        minor = [[M[i][k] for k in range(n) if k != j] for i in range(1, n)]
        res = padd(res, pscale(pmul(e, poly_det(minor)), 1 if j % 2 == 0 else -1))
    return norm(res)


def kernel_d_n(taus, ws):
    facs = [[F(1), F(t)] for t in taus]
    d = mul_all(facs)
    n = [F(0)]
    for a in range(len(taus)):
        prods = [facs[b] for b in range(len(taus)) if b != a]
        term = mul_all(prods) if prods else [F(1)]
        n = padd(n, pscale(term, ws[a]))
    return norm(d), norm(n)


def P_poly(taus, ws, lam):
    d, n = kernel_d_n(taus, ws)
    return norm(padd(pz(d), pscale(n, lam)))


def M_av_rat(taus, ws, lam):
    """Rational similar matrix of M_av (diagonal congruence u_a=sqrt(lam)*b_a*x_a)."""
    m = len(taus)
    n = m + 1
    M = [[F(0)] * n for _ in range(n)]
    for a in range(m):
        M[0][a + 1] = F(-1)
        M[a + 1][0] = lam * ws[a] / taus[a]
        M[a + 1][a + 1] = -F(1) / taus[a]
    return M


def inv_frac(A):
    n = len(A)
    aug = [list(A[i]) + [F(1 if i == j else 0) for j in range(n)] for i in range(n)]
    for i in range(n):
        piv = next(r for r in range(i, n) if aug[r][i] != 0)
        aug[i], aug[piv] = aug[piv], aug[i]
        pv = aug[i][i]
        aug[i] = [x / pv for x in aug[i]]
        for r in range(n):
            if r != i and aug[r][i] != 0:
                f = aug[r][i]
                aug[r] = [aug[r][c] - f * aug[i][c] for c in range(2 * n)]
    return [row[n:] for row in aug]


def cayley_mat(M, dt):
    n = len(M)
    A = [[(F(1) if i == j else F(0)) - dt / 2 * M[i][j] for j in range(n)] for i in range(n)]
    B = [[(F(1) if i == j else F(0)) + dt / 2 * M[i][j] for j in range(n)] for i in range(n)]
    Ai = inv_frac(A)
    return [[sum(Ai[i][k] * B[k][j] for k in range(n)) for j in range(n)] for i in range(n)]


def apply_step_seq(M, dt, mcount):
    C = cayley_mat(M, dt)
    n = len(M)
    v = [F(1)] + [F(0)] * (n - 1)
    out = []
    for _ in range(mcount):
        out.append(v[0])
        v = [sum(C[i][j] * v[j] for j in range(n)) for i in range(n)]
    return C, out


def f_cay(r, dt):
    return (2 + dt * r) / (2 - dt * r)


def Q_poly(taus, ws, lam, dt):
    # Q_dt(zeta) = (zeta+1)^(M+1) P(s_zeta), s_zeta=(2/dt)(zeta-1)/(zeta+1)
    # Second term has (zeta+1)^2 because deg n_M = M-1.
    Ds = [[F(1) - 2 * F(t) / dt, F(1) + 2 * F(t) / dt] for t in taus]
    term1 = pscale(pmul([F(-1), F(1)], mul_all(Ds)), F(2) / dt)
    s2 = [F(0)]
    for a in range(len(taus)):
        prods = [Ds[b] for b in range(len(taus)) if b != a]
        pr = mul_all(prods) if prods else [F(1)]
        s2 = padd(s2, pscale(pr, ws[a]))
    term2 = pscale(pmul([F(1), F(2), F(1)], s2), lam)
    return norm(padd(term1, term2))


def G_num_poly(taus, ws, lam, dt):
    Ds = [[F(1) - 2 * F(t) / dt, F(1) + 2 * F(t) / dt] for t in taus]
    tilde_n = [F(0)]
    for a in range(len(taus)):
        prods = [Ds[b] for b in range(len(taus)) if b != a]
        pr = mul_all(prods) if prods else [F(1)]
        tilde_n = padd(tilde_n, pscale(pr, ws[a]))
    prodD = mul_all(Ds)
    return padd(prodD, pscale(pmul([F(1), F(1)], tilde_n), dt * lam / 2))


def series_G(taus, ws, lam, dt, K):
    s_poly = [F(2) / dt * (1 if k == 0 else (-1) ** k * 2) for k in range(K)]

    def trim(p):
        return (list(p) + [F(0)] * K)[:K]

    def smul(a, b):
        r = [F(0)] * K
        for i, x in enumerate(a):
            for j, y in enumerate(b):
                if i + j < K:
                    r[i + j] += x * y
        return r

    def sinv(b):
        r = [F(0)] * K
        r[0] = 1 / b[0]
        for n in range(1, K):
            r[n] = -sum(b[k] * r[n - k] for k in range(1, n + 1)) / b[0]
        return r

    dp = trim([F(1)])
    for t in taus:
        fac = trim([1 + t * s_poly[0]] + [t * c for c in s_poly[1:]])
        dp = smul(dp, fac)
    npoly = [F(0)] * K
    for i in range(len(taus)):
        term = trim([F(1)])
        for j in range(len(taus)):
            if j != i:
                fac = trim([1 + taus[j] * s_poly[0]] + [taus[j] * c for c in s_poly[1:]])
                term = smul(term, fac)
        npoly = [npoly[k] + ws[i] * term[k] for k in range(K)]
    Pp = smul(s_poly, dp)
    Pp = trim([Pp[k] + lam * npoly[k] for k in range(K)])
    num = trim([dp[k] + (dt * lam / 2) * npoly[k] for k in range(K)])
    pref = trim([F(2) / dt * ((-1) ** k) for k in range(K)])
    return smul(pref, smul(num, sinv(Pp)))


def main():
    A = ("A", [F(1)], [F(1)], F(4, 25), [F(-4, 5), F(-1, 5)])
    B = ("B", [F(1, 12), F(1, 2)], [F(6, 7), F(1, 7)], F(7, 2), [F(-7), F(-4), F(-3)])

    # 1. (W123)–(W124) characteristic polynomial Q_dt, mapped pole intervals
    for name, taus, ws, lam, roots in (A, B):
        P = P_poly(taus, ws, lam)
        M = M_av_rat(taus, ws, lam)
        n = len(M)
        sp = F(1)
        for t in taus:
            sp /= t
        detM = poly_det([[norm([F(-M[i][j]), F(1)]) if i == j else [F(-M[i][j])]
                          for j in range(n)] for i in range(n)])
        assert detM == pscale(P, sp)
        m = len(taus)
        poles = sorted([-F(1) / t for t in taus])
        for dt in [F(1, 10), F(1, 2), F(5, 2), F(5), F(6), F(20), F(50)]:
            Q = Q_poly(taus, ws, lam, dt)
            assert len(Q) == m + 2 and Q[-1] > 0
            assert peval(Q, F(1)) == lam * F(2) ** (m + 1)
            assert peval(Q, F(-1)) != 0
            qs = [f_cay(r, dt) for r in roots]
            qprod = [Q[-1]]
            for q in qs:
                qprod = pmul(qprod, [F(-q), F(1)])
            assert Q == qprod
            for zeta in [F(3, 7), F(-2, 5), F(9, 11), F(5, 4), F(0)]:
                s = (F(2) / dt) * (zeta - 1) / (zeta + 1)
                assert (zeta + 1) ** (m + 1) * peval(P, s) == peval(Q, zeta)
            pt = [f_cay(p, dt) for p in poles]
            assert all(-1 < q < 1 for q in pt)
            orig_int = [sum(1 for r in roots if poles[i] < r < poles[i + 1]) for i in range(m - 1)]
            new_int = [sum(1 for q in qs if pt[i] < q < pt[i + 1]) for i in range(m - 1)]
            orig_right = sum(1 for r in roots if poles[-1] < r < 0)
            new_right = sum(1 for q in qs if pt[-1] < q < 1)
            assert orig_int == new_int and orig_right == new_right
            assert not any(-1 < q < pt[0] for q in qs)
    print("[1] (W123)–(W124) Q_dt, roots varpi_k, Q(1), Q(-1), mapped pole intervals: PASS")

    # Jordan block size preservation at repeated root r=-1/2, dt=2
    Mj = M_av_rat([F(1)], [F(1)], F(1, 4))
    Cj, seqj = apply_step_seq(Mj, F(2), 25)
    Nj = [[Cj[i][j] - (F(1, 3) if i == j else F(0)) for j in range(2)] for i in range(2)]
    Nj2 = [[sum(Nj[i][k] * Nj[k][j] for k in range(2)) for j in range(2)] for i in range(2)]
    assert all(x == 0 for row in Nj2 for x in row) and Nj != [[F(0)] * 2 for _ in range(2)]
    kappa = seqj[1] / F(1, 3) - 1
    assert kappa == F(4, 3)
    for m in range(25):
        assert seqj[m] == (1 + kappa * m) * F(1, 3) ** m
    assert all(seqj[i] > seqj[i + 1] > 0 for i in range(24))
    print("[2] Jordan size-2 invariance and exact (1+4m/3)3^(-m) law at dt=2: PASS")

    # 2. (W125) modal weights and generating function polynomial identity
    for _, taus, ws, lam, roots in (A, B):
        d, _ = kernel_d_n(taus, ws)
        P = P_poly(taus, ws, lam)
        dp = pderiv(P)
        cs = [peval(d, r) / peval(dp, r) for r in roots]
        for dt in [F(1, 2), F(3), F(5), F(20)]:
            _, seq = apply_step_seq(M_av_rat(taus, ws, lam), dt, 30)
            qs = [f_cay(r, dt) for r in roots]
            assert seq == [sum(c * q ** m for c, q in zip(cs, qs)) for m in range(30)]
            Ntil = G_num_poly(taus, ws, lam, dt)
            Q = Q_poly(taus, ws, lam, dt)
            prodqv = mul_all([[F(-q), F(1)] for q in qs])
            lhs = pmul(pscale(pmul([F(0), F(1)], Ntil), F(2) / dt), prodqv)
            rhs_sum = [F(0)]
            for k in range(len(qs)):
                rest = [[F(-qs[j]), F(1)] for j in range(len(qs)) if j != k]
                term = pmul([F(0), F(1)], mul_all(rest))
                rhs_sum = padd(rhs_sum, pscale(term, cs[k]))
            rhs = pmul(Q, rhs_sum)
            assert lhs == rhs

    kernels = [
        ([F(1)], [F(1)], F(4, 25)),
        ([F(1)], [F(1)], F(1, 4)),
        ([F(1)], [F(1)], F(25, 64)),
        ([F(1, 12), F(1, 2)], [F(6, 7), F(1, 7)], F(7, 2)),
        ([F(1, 3), F(2), F(1, 5)], [F(1, 2), F(1, 3), F(1, 6)], F(9, 4)),
    ]
    for params in kernels:
        for dt in [F(1, 3), F(2), F(17), F(50)]:
            assert series_G(*params, dt, 18) == apply_step_seq(M_av_rat(*params), dt, 18)[1]
    _, seqC = apply_step_seq(M_av_rat([F(1)], [F(1)], F(25, 64)), F(2), 40)
    assert next(i for i, x in enumerate(seqC) if x < 0) == 3
    for lam in (F(25, 64), F(1, 4)):
        for dt in (F(2), F(5, 3)):
            C, seq = apply_step_seq(M_av_rat([F(1)], [F(1)], lam), dt, 40)
            tr = C[0][0] + C[1][1]
            det = C[0][0] * C[1][1] - C[0][1] * C[1][0]
            x = dt / 2
            y = dt * dt * lam / 4
            assert tr == 2 * (1 - y) / (1 + x + y) and det == (1 - x + y) / (1 + x + y)
            for m in range(38):
                assert seq[m + 2] == tr * seq[m + 1] - det * seq[m]
    print("[3] (W125) modal residues unchanged, G_dt polynomial & 18-term series identities, CH trace/det: PASS")

    # 3. (W126) sufficient condition bounds (M=1 A; B shows residues indispensable)
    d, _ = kernel_d_n(A[1], A[2])
    P = P_poly(A[1], A[2], A[3])
    dp = pderiv(P)
    cs = [peval(d, r) / peval(dp, r) for r in A[4]]
    for dt in [F(1, 4), F(1), F(12, 5)]:
        qs = [f_cay(r, dt) for r in A[4]]
        assert all(0 < q < 1 for q in qs)
        _, seq = apply_step_seq(M_av_rat(A[1], A[2], A[3]), dt, 30)
        qmax = max(qs)
        for m in range(30):
            assert seq[m] >= qmax ** m
            if m < 29:
                assert seq[m] - seq[m + 1] >= (seq[0] - seq[1]) * qmax ** m > 0
    _, seqB = apply_step_seq(M_av_rat(B[1], B[2], B[3]), F(1, 20), 200)
    assert all(f_cay(r, F(1, 20)) > 0 for r in B[4]) and sum(1 for x in seqB if x < 0) == 183
    print("[4] (W126) bounds under 0<varpi_k<1 + residue signs + D0>0; B sign failure despite 0<varpi_k<1: PASS")

    # 4. (W127) single-exponential exact window dt <= dt2 = 2 sqrt(tau/lam)
    # General rational point checks of parity expressions inside (dt1, dt2]
    for dt in (F(3), F(4), F(5)):
        _, seq = apply_step_seq(M_av_rat([F(1)], [F(1)], F(4, 25)), dt, 60)
        qs = sorted([f_cay(F(-4, 5), dt), f_cay(F(-1, 5), dt)], reverse=True)
        varpi_s = qs[0]
        varpi_f = qs[1]
        assert varpi_f < 0 < varpi_s and abs(varpi_f) <= varpi_s
        beta = -varpi_f
        for m in range(60):
            expect = (F(4, 3) * varpi_s ** m - F(1, 3) * beta ** m) if m % 2 == 0 \
                else (F(4, 3) * varpi_s ** m + F(1, 3) * beta ** m)
            assert seq[m] == expect and seq[m] > 0
            if m < 59:
                assert seq[m] > seq[m + 1]
    # Exact failure at dt=6 > dt2=5
    _, seq6 = apply_step_seq(M_av_rat([F(1)], [F(1)], F(4, 25)), F(6), 40)
    qs6 = [F(-7, 17), F(1, 4)]
    cs6 = [F(-1, 3), F(4, 3)]
    for m in range(40):
        assert seq6[m] == sum(c * q ** m for c, q in zip(cs6, qs6))
    assert seq6[4] == F(-23381, 5345344) < 0 and seq6[3] > seq6[2]
    # Symbolic boundary dt2 checks on rational square ratios tau/lam
    for tau, lam in [(F(4, 9), F(1)), (F(1, 4), F(4)), (F(9, 4), F(1, 16)), (F(2, 3), F(3, 8))]:
        ratio = tau / lam
        rn, rd = ratio.numerator, ratio.denominator
        if math.isqrt(rn) ** 2 == rn and math.isqrt(rd) ** 2 == rd:
            dt2 = 2 * F(math.isqrt(rn), math.isqrt(rd))
            x = dt2 / (2 * tau)
            y = dt2 * dt2 * lam / (4 * tau)
            assert y == 1 and 1 + x - y > 0
            C = cayley_mat(M_av_rat([tau], [F(1)], lam), dt2)
            assert C[0][0] + C[1][1] == 0
    print("[5] (W127) M=1 A exact window: dt=3,4,5 parity laws positive & decreasing; dt=6 exact negative a_4 and upward step: PASS")

    # 5. (W128)–(W129) matrix residues and non-scalar readout counterexample
    R_vec = [(F(-3), F(0)), (F(4), F(1))]
    assert tuple(a + b for a, b in zip(*R_vec)) == (F(1), F(1))
    for s in [F(0), F(1), F(2), F(5), F(1, 3)]:
        h1 = -F(3) / (s + 1) + F(4) / (s + 4)
        h2 = F(1) / (s + 4)
        assert h1 == (s - 8) / ((s + 1) * (s + 4)) and h2 == 1 / (s + 4)
    assert F(4) - F(3) * (F(4) / F(3)) == 0  # exact zero at e^{3 t_*}=4/3
    dt = F(1, 5)
    v1, v2 = f_cay(F(-1), dt), f_cay(F(-4), dt)
    assert v1 == F(9, 11) and v2 == F(3, 7)
    a_seq = [-F(3) * v1 ** m + F(4) * v2 ** m for m in range(10)]
    d_seq = [v2 ** m for m in range(10)]
    assert a_seq[0] == 1 and a_seq[1] == F(-57, 77) and all(x > 0 for x in d_seq)
    assert max(abs(v1), abs(v2)) == F(9, 11) and 1 - max(abs(v1), abs(v2)) == F(2, 11)
    MatR1 = [[F(1), F(2)], [F(2), F(4)]]
    ell = (F(1), F(-1))
    bv = (F(1), F(1))
    proj = sum(ell[i] * MatR1[i][j] * bv[j] for i in range(2) for j in range(2))
    assert proj == F(-3)
    print("[6] (W128)–(W129) matrix residue sum rule, t_* zero crossing, Cayley gap 2/11 with a_1=-57/77, PSD residue contrast -3: PASS")
    print("ALL CHECKS PASSED (pure stdlib Fraction, exact arithmetic).")


if __name__ == "__main__":
    main()

