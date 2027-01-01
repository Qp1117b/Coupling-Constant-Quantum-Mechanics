# -*- coding: utf-8 -*-
"""
W14 interface self-check (pure stdlib, exact Fraction arithmetic).
Run: python "10 探索/CQM第一性/节点弦/check_w14_interface.py"

Covers §3.12 (W111-W116):
  0. (W111) five-step slot truth table: DD5 iff D0 and C_step1..C_step5;
     D0/C1 stage criterion do not replace any missing step;
     D0 and C1 alone is insufficient when either the differentiation slot or
     the phase-transition criterion is false.
  1. (W112) Graph expansion topological witness: tree addition leaves beta1 and
     primitive closed-walk support unchanged; in-cycle addition creates new
     directed cycles and raises beta1.
  2. (W73-W75, W79 formal side) On a figure-eight bouquet of two directed
     3-cycles sharing one vertex, the truncated Euler product over primitive
     cyclic words equals det(I - z*B)^-1 through order 18. This checks the
     formal primitive-loop Euler product only; it does not identify primitive
     loops with arithmetic primes.
  3. (W113-W116) Exact zero-sum spectral-gap illustration: a rational discrete
     Laplacian flow has deviation envelope decaying by (1/2)^m while its mean is
     conserved. A deviation spectral gap therefore does not imply average-mode
     negative drift, C1, or DD5.
"""
from fractions import Fraction as F
from itertools import permutations


# ---------- basic graph helpers ----------

def weak_components(vertices, edges):
    adj = {v: set() for v in vertices}
    for u, v in edges:
        adj.setdefault(u, set()).add(v)
        adj.setdefault(v, set()).add(u)
    seen = set()
    comps = 0
    for v in vertices:
        if v not in seen:
            comps += 1
            stack = [v]
            seen.add(v)
            while stack:
                x = stack.pop()
                for y in adj[x]:
                    if y not in seen:
                        seen.add(y)
                        stack.append(y)
    return comps


def beta1(vertices, edges):
    return len(edges) - len(vertices) + weak_components(vertices, edges)


def reachable(start, target, edges):
    adj = {}
    for u, v in edges:
        adj.setdefault(u, []).append(v)
    seen = set()
    stack = [start]
    while stack:
        x = stack.pop()
        if x == target:
            return True
        if x in seen:
            continue
        seen.add(x)
        for y in adj.get(x, []):
            if y not in seen:
                stack.append(y)
    return False


# ---------- exact polynomial helpers for the formal Euler product ----------

def poly_mul(p, q, limit=None):
    r = [F(0)] * (len(p) + len(q) - 1)
    for i, a in enumerate(p):
        if a == 0:
            continue
        for j, b in enumerate(q):
            if b != 0:
                r[i + j] += a * b
    if limit is not None:
        r = r[:limit + 1]
    return r


def perm_sign(p):
    inv = 0
    for i in range(len(p)):
        for j in range(i + 1, len(p)):
            if p[i] > p[j]:
                inv += 1
    return -1 if inv % 2 else 1


def det_I_minus_zB(B):
    """Coefficients c_0..c_n of det(I - z B), exact Fraction."""
    n = len(B)
    res = [F(0)] * (n + 1)
    for p in permutations(range(n)):
        term = [F(1)]
        for i in range(n):
            j = p[i]
            if i == j:
                entry = [F(1), -B[i][j]]
            else:
                entry = [F(0), -B[i][j]]
            term = poly_mul(term, entry)
        s = perm_sign(p)
        for k, c in enumerate(term):
            res[k] += s * c
    return res


def series_inverse(poly, N):
    """Inverse of a power series with constant term 1, through degree N."""
    assert poly[0] == 1
    g = [F(0)] * (N + 1)
    g[0] = F(1)
    for m in range(1, N + 1):
        s = F(0)
        for k in range(1, min(m, len(poly) - 1) + 1):
            s += poly[k] * g[m - k]
        g[m] = -s
    return g


def is_primitive_word(w):
    n = len(w)
    for d in range(1, n):
        if n % d == 0 and w == w[:d] * (n // d):
            return False
    return True


def canonical_rotation(w):
    return min(w[i:] + w[:i] for i in range(len(w)))


# ---------- check 0: W111 logical interface ----------

def dd5_interface(D0, steps):
    return D0 and all(steps)


for D0 in (False, True):
    for mask in range(32):
        steps = tuple(bool(mask & (1 << i)) for i in range(5))
        lhs = dd5_interface(D0, steps)
        rhs = D0 and all(steps)
        assert lhs == rhs
# D0 and C1 are only a stage criterion in DF8.4; missing any step blocks DD5.
assert dd5_interface(True, (True, True, True, True, False)) is False
assert dd5_interface(True, (False, True, True, True, True)) is False
assert dd5_interface(False, (True, True, True, True, True)) is False
assert dd5_interface(True, (True, True, True, True, True)) is True
print("0) W111 five-step slot table: DD5 iff D0 and C_step1..C_step5; "
      "D0/C1 stage criterion do not replace any missing step. LOGICAL CHECK.")


# ---------- check 1: W112 topological witness ----------

V0 = {0, 1, 2}
E0 = [(0, 1), (1, 2), (2, 0)]
assert beta1(V0, E0) == 1

# Tree growth: add leaf 3 with edge 2 -> 3. No directed cycle uses the new edge.
V_tree = {0, 1, 2, 3}
E_tree = E0 + [(2, 3)]
assert beta1(V_tree, E_tree) == 1
assert not reachable(3, 2, E_tree)

# In-cycle expansion: add node 3 and edges 2 -> 3, 3 -> 0.
V_exp = {0, 1, 2, 3}
E_exp = E0 + [(2, 3), (3, 0)]
assert beta1(V_exp, E_exp) == 2
assert reachable(3, 2, E_exp) and reachable(0, 3, E_exp)
print("1) W112 topological witness: tree addition keeps beta1=1 with no new closed walk; "
      "in-cycle addition raises beta1 to 2 and puts new edges on directed cycles. EXACT.")


# ---------- check 2: formal primitive-loop Euler product (W73-W75) ----------

# Figure-eight bouquet: two directed 3-cycles sharing vertex 0.
# Cycle A: 0->1->2->0, Cycle B: 0->3->4->0. No immediate reverse edges exist.
edges_bouquet = [(0, 1), (1, 2), (2, 0), (0, 3), (3, 4), (4, 0)]
weights_bouquet = [F(1, 2), F(1, 2), F(1, 2), F(1, 3), F(1, 3), F(1, 3)]
n_edges = len(edges_bouquet)
B = [[F(0)] * n_edges for _ in range(n_edges)]
for j, (tail_j, head_j) in enumerate(edges_bouquet):
    for i, (tail_i, head_i) in enumerate(edges_bouquet):
        if tail_i == head_j and (tail_i, head_i) != (head_j, tail_j):
            B[i][j] = weights_bouquet[i]

poly = det_I_minus_zB(B)
N = 18
series = series_inverse(poly, N)

a = F(1, 2) ** 3
b = F(1, 3) ** 3
euler_prod = [F(0)] * (N + 1)
euler_prod[0] = F(1)
max_word_len = N // 3
primitive_count = 0
for m in range(1, max_word_len + 1):
    seen = set()
    for bits in range(1 << m):
        w = tuple((bits >> i) & 1 for i in range(m))
        if not is_primitive_word(w):
            continue
        cr = canonical_rotation(w)
        if cr in seen:
            continue
        seen.add(cr)
        primitive_count += 1
        wt = F(1)
        for x in cr:
            wt *= a if x == 0 else b
        deg = 3 * m
        factor = [F(0)] * (N + 1)
        power = F(1)
        k = 0
        while k * deg <= N:
            factor[k * deg] = power
            power *= wt
            k += 1
        euler_prod = poly_mul(euler_prod, factor, N)
        if len(euler_prod) < N + 1:
            euler_prod += [F(0)] * (N + 1 - len(euler_prod))
assert euler_prod == series
assert poly[3] == -(a + b)
print(f"2) Formal primitive-loop Euler product on two-cycle bouquet: {primitive_count} primitive "
      f"necklaces through length {max_word_len} reproduce det(I-zB)^-1 through z^{N} EXACTLY "
      f"(coefficient of z^3 = -(a+b) = {poly[3]}); formal graph zeta only, no arithmetic prime claim.")


# ---------- check 3: spectral gap vs conserved average mode (W113-W116) ----------

def matvec(M, v):
    return [sum(M[i][j] * v[j] for j in range(len(v))) for i in range(len(M))]


L = [
    [F(2), F(-1), F(-1)],
    [F(-1), F(2), F(-1)],
    [F(-1), F(-1), F(2)],
]
ones = [F(1), F(1), F(1)]
assert matvec(L, ones) == [F(0), F(0), F(0)]
assert [sum(L[i][j] for i in range(3)) for j in range(3)] == [F(0), F(0), F(0)]

# v is a zero-sum eigenvector of L with eigenvalue 3.
v_zero = [F(1), F(-1), F(0)]
assert sum(v_zero) == 0 and matvec(L, v_zero) == [3 * x for x in v_zero]

# One-step matrix A = I - (1/6) L: eigenvalue 1 on mean, 1/2 on zero-sum.
alpha = F(1, 6)
A = [[(F(1) if i == j else F(0)) - alpha * L[i][j] for j in range(3)] for i in range(3)]
assert matvec(A, ones) == ones
assert matvec(A, v_zero) == [F(1, 2) * x for x in v_zero]

u0 = [F(1), F(0), F(0)]
mean = sum(u0) / 3
u = u0[:]
for m in range(0, 13):
    expected = [mean + (F(1, 2) ** m) * (u0[i] - mean) for i in range(3)]
    assert u == expected
    assert sum(u) == F(1)
    u = matvec(A, u)
print("3) Zero-sum spectral gap: deviation envelope decays as (1/2)^m while the average "
      "stays exactly 1/3 for m=0..12; gap on V0 gives no average-mode negative drift, "
      "so it cannot imply C1 or DD5. EXACT.")

print("ALL CHECKS PASSED")
