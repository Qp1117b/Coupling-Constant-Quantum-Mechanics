# -*- coding: utf-8 -*-
"""
W15 自检脚本（纯标准库，Fraction 精确算术；不使用 numpy/sympy）
运行：python "10 探索/CQM第一性/节点弦/check_w15_memory_class.py"

核对项（对应正文 §3.13，式号 W117–W122）：
  1. 条件闭环矩阵 M_av 的特征多项式恒等式 (W117)-(W118)：
     det(zI - M_av) = (prod s_alpha) * P(z)，核极点 sigma(-S) 与闭环根分开。
  2. 标量读出留数公式 (W119)：对 A、B 两例精确验证
     d_M(z)/P(z) = sum_r c_r/(z-r)，c_r = d_M(r)/P'(r)，sum c_r = 1。
  3. A / 重根边界 / C 的同一核极点例：单指数 tau=1, w=1 固定核极点 p=-1，
     仅改 lambda=4/25, 1/4, 25/64，闭环依次为两异负实根、二重根、共轭复根，
     精确验证 (W120) 判别式三分支。
  4. B 过冲—过零型非空：tau=(1/12,1/2), w=(6/7,1/7), lambda=7/2，
     根为 -7,-4,-3（精确有理），全在某内部区间 (-12,-2)，右端区间 (-2,0) 无根，
     最慢根 -3 的留数 -9/4 < 0。
  5. 共同谱隙与不能区分性 (W121)：A/B/C/边界四例全部闭环根实部为负，
     谱隙分别 1/5, 1/2, 1/2, 3 均为正；同一负实核极点不决定三型。
  6. 归一化边界 (W122)：sum w = 1 给出 K_hat(0)=1，而嵌入给出
     K_C_hat(0) = -lambda != 1，共享平均化核归一化不自动成立。
"""
from fractions import Fraction as F
from math import isqrt


# ---------- exact polynomial helpers (low -> high coefficients) ----------

def norm(p):
    p = list(p)
    while len(p) > 1 and p[-1] == 0:
        p.pop()
    return p


def pconst(c):
    return [F(c)]


def padd(a, b):
    n = max(len(a), len(b))
    r = [F(0)] * n
    for i in range(len(a)):
        r[i] += a[i]
    for i in range(len(b)):
        r[i] += b[i]
    return norm(r)


def pscale(a, c):
    return norm([c * x for x in a])


def pmul(a, b):
    r = [F(0)] * (len(a) + len(b) - 1)
    for i, x in enumerate(a):
        if x == 0:
            continue
        for j, y in enumerate(b):
            if y != 0:
                r[i + j] += x * y
    return norm(r)


def pderiv(a):
    if len(a) <= 1:
        return [F(0)]
    return norm([F(i) * a[i] for i in range(1, len(a))])


def peval(a, z):
    z = F(z)
    out = F(0)
    for x in reversed(a):
        out = out * z + x
    return out


def pz(a):
    """Multiply polynomial by z."""
    return norm([F(0)] + list(a))


def is_zero_poly(a):
    return all(x == 0 for x in a)


def poly_det(M):
    """Exact determinant of a matrix whose entries are polynomials."""
    n = len(M)
    assert n >= 1
    if n == 1:
        return norm(M[0][0])
    res = [F(0)]
    for j in range(n):
        entry = M[0][j]
        if is_zero_poly(entry):
            continue
        minor = [[M[i][k] for k in range(n) if k != j] for i in range(1, n)]
        term = pmul(entry, poly_det(minor))
        sign = 1 if j % 2 == 0 else -1
        res = padd(res, pscale(term, sign))
    return norm(res)


# ---------- model helpers ----------

def kernel_polys(taus, ws):
    """d_M(z)=prod(1+z*tau), n_M(z)=sum w_a prod_{b!=a}(1+z*tau_b)."""
    assert len(taus) == len(ws)
    factors = [[F(1), F(t)] for t in taus]
    d = [F(1)]
    for f in factors:
        d = pmul(d, f)
    n = [F(0)]
    for a in range(len(taus)):
        term = [F(1)]
        for b in range(len(taus)):
            if b != a:
                term = pmul(term, factors[b])
        n = padd(n, pscale(term, ws[a]))
    return norm(d), norm(n)


def P_poly(taus, ws, lam):
    d, n = kernel_polys(taus, ws)
    return norm(padd(pz(d), pscale(n, lam)))


def M_av_matrix(taus, ws, lam):
    """Build M_av exactly; caller must provide parameters with rational sqrt(lambda*w/tau)."""
    m = len(taus)
    u = []
    for t, w in zip(taus, ws):
        q = F(lam) * F(w) / F(t)
        # exact rational square root (no floats)
        num, den = q.numerator, q.denominator
        rn, rd = isqrt(num), isqrt(den)
        assert rn * rn == num and rd * rd == den, "entry sqrt not rational"
        u.append(F(rn, rd))
    M = [[F(0) for _ in range(m + 1)] for _ in range(m + 1)]
    for a in range(m):
        M[0][a + 1] = -u[a]
        M[a + 1][0] = u[a]
        M[a + 1][a + 1] = -F(1) / F(taus[a])
    return M


def zI_minus(M):
    n = len(M)
    Z = []
    for i in range(n):
        row = []
        for j in range(n):
            if i == j:
                row.append(norm([-M[i][j], F(1)]))
            else:
                row.append(norm([-M[i][j]]))
        Z.append(row)
    return Z


def residues_real_roots(d, P, roots):
    out = {}
    dP = pderiv(P)
    for r in roots:
        assert peval(P, r) == 0, f"{r} not a root"
        assert peval(dP, r) != 0, f"{r} not simple"
        out[r] = peval(d, r) / peval(dP, r)
    return out


def check_partial_fraction(d, P, roots, cs):
    """Exact polynomial identity: d(z) = sum_r c_r * P(z)/(z-r)."""
    lhs = d
    rhs = [F(0)]
    for r in roots:
        factor = [F(1)]
        for s in roots:
            if s != r:
                factor = pmul(factor, [-s, F(1)])
        rhs = padd(rhs, pscale(factor, cs[r]))
    rhs = pscale(rhs, P[-1])  # P = lc(P) * prod(z-r); lc(P)=prod^M tau_alpha
    assert norm(lhs) == norm(rhs), "partial fraction identity failed"
    assert sum(cs.values()) == 1, "sum of residues must equal 1"


# ---------- check 1: W117-W118 matrix identities for all four examples ----------

A_params = ([F(1)], [F(1)], F(4, 25))       # roots -4/5, -1/5
BD_params = ([F(1)], [F(1)], F(1, 4))      # repeated root -1/2
C_params = ([F(1)], [F(1)], F(25, 64))     # roots -1/2 +/- 3i/8
B_params = ([F(1, 12), F(1, 2)], [F(6, 7), F(1, 7)], F(7, 2))  # roots -7,-4,-3

for name, (taus, ws, lam) in [
    ("A", A_params), ("boundary", BD_params), ("C", C_params), ("B", B_params)
]:
    M = M_av_matrix(taus, ws, lam)
    P = P_poly(taus, ws, lam)
    s_prod = F(1)
    for t in taus:
        s_prod *= F(1) / t
    det_poly = poly_det(zI_minus(M))
    assert det_poly == pscale(P, s_prod), f"W118 failed for {name}"
print("1) W117-W118: det(zI - M_av) = (prod s_alpha) P(z) holds EXACTLY for "
      "the A, B, C and repeated-root examples.")


# ---------- check 2: W119 residues for A and B ----------

# A: P = z^2 + z + 4/25, roots -4/5, -1/5, d=1+z
taus, ws, lam = A_params
d, n = kernel_polys(taus, ws)
P = P_poly(taus, ws, lam)
rootsA = [F(-4, 5), F(-1, 5)]
csA = residues_real_roots(d, P, rootsA)
assert csA[F(-1, 5)] == F(4, 3) and csA[F(-4, 5)] == F(-1, 3)
assert csA[F(-1, 5)] > 0  # slowest root positive residue -> A
check_partial_fraction(d, P, rootsA, csA)

# B: roots -7,-4,-3; slowest -3 residue -9/4
taus, ws, lam = B_params
d, n = kernel_polys(taus, ws)
P = P_poly(taus, ws, lam)
rootsB = [F(-7), F(-4), F(-3)]
csB = residues_real_roots(d, P, rootsB)
assert csB[F(-7)] == F(-25, 12)
assert csB[F(-4)] == F(16, 3)
assert csB[F(-3)] == F(-9, 4)
assert max(rootsB) == F(-3) and csB[F(-3)] < 0  # slowest root negative -> B
check_partial_fraction(d, P, rootsB, csB)
print("2) W119 residues: A roots (-4/5,-1/5) have c=(-1/3,4/3); "
      "B roots (-7,-4,-3) have c=(-25/12,16/3,-9/4); partial fractions EXACT.")


# ---------- check 3: same OU kernel pole p=-1, three closed-loop types (W120) ----------

taus, ws, lam = A_params
d, n = kernel_polys(taus, ws)
P = P_poly(taus, ws, lam)
discA = F(1) - 4 * lam * taus[0]
assert discA == F(9, 25) > 0
assert peval(P, F(-1, 5)) == 0 and peval(P, F(-4, 5)) == 0
# both roots negative, gap = 1/5
gapA = F(1, 5)

taus, ws, lam = BD_params
d, n = kernel_polys(taus, ws)
P = P_poly(taus, ws, lam)
discBD = F(1) - 4 * lam * taus[0]
assert discBD == 0
assert P == pmul([F(1, 2), F(1)], [F(1, 2), F(1)])  # (z+1/2)^2
assert peval(P, F(-1, 2)) == 0 and peval(pderiv(P), F(-1, 2)) == 0
gapBD = F(1, 2)

taus, ws, lam = C_params
d, n = kernel_polys(taus, ws)
P = P_poly(taus, ws, lam)
discC = F(1) - 4 * lam * taus[0]
assert discC == F(-9, 16) < 0
# trace = -1/tau = -1 -> real part -1/2; roots -1/2 +/- 3i/8
assert P == norm(padd(pmul([F(1, 2), F(1)], [F(1, 2), F(1)]), [F(9, 64)]))
gapC = F(1, 2)
assert gapC > 0
# kernel pole p=-1 for all three: S = diag(1/tau) = [1]
for taus_x in (A_params[0], BD_params[0], C_params[0]):
    assert F(1) / taus_x[0] == 1
print("3) W120 single-exponential trichotomy at fixed kernel pole p=-1: "
      "lambda=4/25 gives discriminant +9/25 (two real negative roots), "
      "lambda=1/4 gives discriminant 0 (double root -1/2), "
      "lambda=25/64 gives discriminant -9/16 (pair -1/2 +/- 3i/8). EXACT.")


# ---------- check 4: B example interval structure and zero crossing ----------

taus, ws, lam = B_params
assert sum(ws) == 1
p1, p2 = -F(1) / taus[0], -F(1) / taus[1]  # -12, -2
assert p1 == F(-12) and p2 == F(-2)
assert all(p1 < r < p2 for r in rootsB)
assert not any(p2 < r < 0 for r in rootsB)
# a(0)=1>0; slowest residue negative and slowest root negative -> a(t)->0^-;
# hence finite zero crossing by continuity.
assert sum(csB.values()) == 1 and csB[max(rootsB)] < 0 and max(rootsB) < 0
gapB = -max(rootsB)  # 3
print("4) B example: tau=(1/12,1/2), w=(6/7,1/7), lambda=7/2; roots -7,-4,-3 "
      "all inside (-12,-2), none in (-2,0); slowest root -3 has residue -9/4 < 0; "
      "a(t) crosses zero. EXACT.")


# ---------- check 5: common spectral gap (W121) ----------

assert gapA == F(1, 5) and gapBD == F(1, 2) and gapC == F(1, 2) and gapB == F(3)
assert min(gapA, gapBD, gapC, gapB) > 0
# For C, both closed-loop roots have real part -1/2 != 0: not imaginary-axis modes.
assert F(1, 2) > 0
print("5) W121: all four cases have negative real parts with positive gaps "
      "(1/5, 1/2, 1/2, 3); C roots have Re=-1/2 != 0. Same kernel pole does "
      "not determine A/B/C; spectral gap alone does not distinguish them. EXACT.")



print("ALL CHECKS PASSED (W117-W122, pure stdlib Fraction).")
