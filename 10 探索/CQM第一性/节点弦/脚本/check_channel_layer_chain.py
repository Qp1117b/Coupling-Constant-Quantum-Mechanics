# -*- coding: utf-8 -*-
"""
check_channel_layer_chain.py

《CQM_探索_节点弦_供需张量方案_通道层差异动力学与正四单纯形（论文式推导）》自检脚本。
纯标准库（不依赖 numpy / sympy / mpmath）。

运行（在 10 探索/CQM第一性/节点弦/ 下）：
    python check_channel_layer_chain.py

核对项分组：
  A  骨架与完备性（定理 T1）
  B  环族不变量与通道重标号不变（定理 T2、T3）
  C  通道层平均化收敛（定理 T4、命题 T4.1）
  D  焊接字典（定理 T6、T7）
  E  覆盖的有限/截断/无限二分（定理 T8、T9）
  F  正四单纯形与张量交叉核对（定理 T5、T6）
"""

from fractions import Fraction
from itertools import combinations, permutations
import math
import cmath
import random

RESULTS = []


def check(name, ok, detail=""):
    RESULTS.append((name, bool(ok), detail))
    print(("  [通过] " if ok else "  [失败] ") + name + (("  |  " + detail) if detail else ""))


# ============================================================
# 工具
# ============================================================

def poly_mul(a, b):
    out = [0] * (len(a) + len(b) - 1)
    for i, x in enumerate(a):
        for j, y in enumerate(b):
            out[i + j] += x * y
    return out


def poly_add(a, b):
    n = max(len(a), len(b))
    aa = [0] * (n - len(a)) + list(a)
    bb = [0] * (n - len(b)) + list(b)
    return [x + y for x, y in zip(aa, bb)]


def poly_eval(coeffs, s):
    """coeffs 最高次在前。"""
    val = 0
    for c in coeffs:
        val = val * s + c
    return val


def poly_roots(coeffs, iters=800):
    """Durand-Kerner，纯标准库复数实现。coeffs 最高次在前。"""
    n = len(coeffs) - 1
    a = [c / coeffs[0] for c in coeffs]
    radius = 1.0 + max(abs(c) for c in a[1:]) if n > 0 else 1.0
    roots = [radius * 0.5 * cmath.exp(2j * math.pi * k / n + 0.3j) for k in range(n)]
    for _ in range(iters):
        new = []
        for i in range(n):
            denom = 1
            for j in range(n):
                if i != j:
                    denom *= (roots[i] - roots[j])
            val = poly_eval(a, roots[i])
            new.append(roots[i] - val / denom)
        roots = new
    return roots


def zeta(s, K=200000):
    tot = sum(n ** (-s) for n in range(1, K + 1))
    tail = K ** (1 - s) / (s - 1) - 0.5 * K ** (-s) + s * K ** (-s - 1) / 12.0
    return tot + tail


# ============================================================
# A  骨架与完备性（定理 T1）
# ============================================================
print("=== A 骨架与完备性（定理 T1） ===")

def all_graphs(n):
    edges = list(combinations(range(n), 2))
    for mask in range(1 << len(edges)):
        yield set(edges[i] for i in range(len(edges)) if (mask >> i) & 1)


def m_of(n, elist):
    return n * (n - 1) // 2 - len(elist)


def beta1(n, elist):
    # 简单图、连通时 beta1 = |E| - |V| + 1
    return len(elist) - n + 1


def degrees(n, elist):
    d = [0] * n
    for (u, v) in elist:
        d[u] += 1
        d[v] += 1
    return d


# A1 完全图的 m = 0
ok = all(m_of(V, set(combinations(range(V), 2))) == 0 for V in range(2, 9))
check("A1 完全图 K_V 的 m = C(V,2)-|E| = 0（V=2..8）", ok)

# A2 5 顶点全部 1024 个图：m = 0 <=> 完全图
n5 = 5
cnt_m0 = 0
cnt_m0_noncomplete = 0
cnt_noncomplete_m0_missing = 0
for elist in all_graphs(n5):
    complete = (len(elist) == n5 * (n5 - 1) // 2)
    m = m_of(n5, elist)
    if m == 0:
        cnt_m0 += 1
        if not complete:
            cnt_m0_noncomplete += 1
    if (not complete) and m == 0:
        cnt_noncomplete_m0_missing += 1
check("A2 5 顶点全部 1024 图：m=0 当且仅当完全图",
      cnt_m0 == 1 and cnt_m0_noncomplete == 0 and cnt_noncomplete_m0_missing == 0,
      "m=0 的图数 = %d" % cnt_m0)

# A3 圈秩 beta1(K_V) = C(V,2) - V + 1
ok = all(beta1(V, set(combinations(range(V), 2))) == V * (V - 1) // 2 - V + 1
         for V in range(2, 9))
check("A3 圈秩 beta1(K_V) = C(V,2)-V+1", ok,
      "beta1(K_5) = %d" % beta1(5, set(combinations(range(5), 2))))

# A4 完全图每并入一顶点 Delta beta1 = V-1
vals = [beta1(V, set(combinations(range(V), 2))) for V in range(2, 9)]
deltas = [vals[i + 1] - vals[i] for i in range(len(vals) - 1)]
ok = all(deltas[i] == (i + 2) - 1 for i in range(len(deltas)))
check("A4 完全图并入一新顶点 Delta beta1 = V-1", ok,
      "K_2..K_8 的 beta1 = %s" % vals)

# A5 5 顶点上的 4-正则图唯一为 K_5（标记图计数 + 同构类计数）
reg4 = [e for e in all_graphs(n5) if all(d == 4 for d in degrees(n5, e))]
def canon(n, adj):
    best = None
    for perm in permutations(range(n)):
        mapped = tuple(sorted((min(perm[u], perm[v]), max(perm[u], perm[v])) for (u, v) in adj))
        if best is None or mapped < best:
            best = mapped
    return best
iso = set(canon(n5, e) for e in reg4)
check("A5 5 顶点上 4-正则图唯一为 K_5", len(reg4) == 1 and len(iso) == 1,
      "标记图数 = %d，同构类数 = %d" % (len(reg4), len(iso)))

# A6 7 顶点上存在 4-正则、顶点传递、非完全图 C_7^2
def c7sq():
    n = 7
    adj = set()
    for i in range(n):
        for d in (1, 2):
            u, v = i, (i + d) % n
            adj.add((min(u, v), max(u, v)))
    return adj
c7 = c7sq()
deg7 = degrees(7, c7)
shift_ok = all((min((u + 1) % 7, (v + 1) % 7), max((u + 1) % 7, (v + 1) % 7)) in c7
               for (u, v) in c7)
check("A6 C_7^2 是 4-正则、顶点传递、非完全图",
      all(d == 4 for d in deg7) and len(c7) == 14 and shift_ok and m_of(7, c7) == 7,
      "度 = %s，|E| = %d，m = %d，循环移位自同构 = %s" % (set(deg7), len(c7), m_of(7, c7), shift_ok))

# A7 K_5 环长分布
def cycles_of_K(n, k):
    out = set()
    for sub in combinations(range(n), k):
        for order in permutations(sub):
            if order[0] != min(order):
                continue
            if order[1] > order[-1]:
                continue
            es = frozenset((min(order[i], order[(i + 1) % k]), max(order[i], order[(i + 1) % k]))
                           for i in range(k))
            out.add(es)
    return out

c3 = cycles_of_K(5, 3)
c4 = cycles_of_K(5, 4)
c5 = cycles_of_K(5, 5)
formula = lambda n, k: math.factorial(n) // (2 * k * math.factorial(n - k))
ok = (len(c3) == formula(5, 3) == 10 and len(c4) == formula(5, 4) == 15
      and len(c5) == formula(5, 5) == 12 and len(c3) + len(c4) + len(c5) == 37)
check("A7 K_5 环长分布 10 / 15 / 12，总数 37", ok,
      "3-环 %d，4-环 %d，5-环 %d，总 %d" % (len(c3), len(c4), len(c5), len(c3) + len(c4) + len(c5)))

# A8 C(V,2) = 10 的正整数解唯一为 V = 5
sols = [V for V in range(1, 50) if V * (V - 1) // 2 == 10]
check("A8 C(V,2)=10 的正整数解唯一为 V=5", sols == [5], "解 = %s" % sols)


# ============================================================
# B  环族不变量与通道重标号不变（定理 T2、T3）
# ============================================================
print("=== B 环族不变量与通道重标号不变（定理 T2、T3） ===")

S5 = list(permutations(range(5)))

def act_on_pair(sigma, p):
    a, b = p
    return (min(sigma[a], sigma[b]), max(sigma[a], sigma[b]))


def act_on_edgeset(sigma, es):
    return frozenset(act_on_pair(sigma, p) for p in es)


PAIRS = list(combinations(range(5), 2))

def orbit_of_set(items, act):
    """items: 元素列表；act(sigma, x) -> 元素。返回轨道列表（每个轨道为集合）。"""
    remaining = set(items)
    orbits = []
    while remaining:
        x = next(iter(remaining))
        orb = set(act(s, x) for s in S5)
        orbits.append(orb)
        remaining -= orb
    return orbits

# B1 S_5 在十类配对上传递（单轨道）
orb_pairs = orbit_of_set(PAIRS, act_on_pair)
check("B1 S_5 在十类配对上传递（单轨道，轨道大小 10）",
      len(orb_pairs) == 1 and len(orb_pairs[0]) == 10,
      "轨道数 = %d，轨道大小 = %d，稳定子阶 = %d"
      % (len(orb_pairs), len(orb_pairs[0]), 120 // len(orb_pairs[0])))

# B2 S_5 在每个环长上传递
allc = [("3", c) for c in c3] + [("4", c) for c in c4] + [("5", c) for c in c5]
orb_cycles = orbit_of_set([es for _, es in allc], act_on_edgeset)
sizes = sorted(len(o) for o in orb_cycles)
check("B2 S_5 在 K_5 简单环上按环长分层，每层单轨道",
      sizes == [10, 12, 15],
      "轨道大小 = %s（对应 3-环 10、5-环 12、4-环 15）" % sizes)

# B3 S_5-不变函数 <=> 只依赖环长
length_of = {es: k for k, cyc in ((3, c3), (4, c4), (5, c5)) for es in cyc}
orbit_by_length = {}
for o in orb_cycles:
    ks = set(length_of[es] for es in o)
    orbit_by_length[frozenset(ks)] = len(o)
ok = (len(orbit_by_length) == 3
      and all(len(k) == 1 for k in orbit_by_length))
check("B3 环权 S_5-不变 <=> 环权只依赖环长", ok,
      "轨道-环长对应 = %s" % {sorted(k)[0]: v for k, v in orbit_by_length.items()})

# B4 等权 <=> 通道重标号不变
random.seed(20261224)
def is_invariant(w):
    for s in S5:
        for p in PAIRS:
            if w[act_on_pair(s, p)] != w[p]:
                return False
    return True

w_eq = {p: Fraction(3, 7) for p in PAIRS}
w_neq = {p: Fraction(1, 2) for p in PAIRS}
w_neq[PAIRS[0]] = Fraction(1, 3)
check("B4 权重全等 <=> 在 S_5 下不变",
      is_invariant(w_eq) and (not is_invariant(w_neq)),
      "全等权重不变 = %s；非全等权重不变 = %s" % (is_invariant(w_eq), is_invariant(w_neq)))

# B5 通道层权 d_p 不全等时，加权平均算子不 S_5-等变
def wbar(w, d):
    num = sum(d[p] * w[p] for p in PAIRS)
    den = sum(d[p] for p in PAIRS)
    return num / den

d_eq = {p: Fraction(1) for p in PAIRS}
d_neq = {p: Fraction(1) for p in PAIRS}
d_neq[PAIRS[0]] = Fraction(2)
# 取把 PAIRS[0]=(0,1) 移到另一配对的置换，否则 sigma w = w、sigma d = d，等变性平凡成立
sigma = (1, 2, 0, 3, 4)
def sigma_w(w, s):
    out = {}
    for p in PAIRS:
        out[act_on_pair(s, p)] = w[p]
    return out
lhs = wbar(sigma_w(w_neq, sigma), d_eq)
rhs = wbar(w_neq, d_eq)
lhs2 = wbar(sigma_w(w_neq, sigma), d_neq)
rhs2 = wbar(w_neq, d_neq)
check("B5 通道层权 d_p 全等时加权平均 S_5-等变；不全等时不成立",
      lhs == rhs and lhs2 != rhs2,
      "d 全等：%s；d 不全等：%s" % (lhs == rhs, lhs2 != rhs2))


# ============================================================
# C  通道层平均化收敛（定理 T4、命题 T4.1）
# ============================================================
print("=== C 通道层平均化收敛（定理 T4、命题 T4.1） ===")

def build_P(M, w, tau, lam):
    """返回 D(s)、N(s)、P(s)=sD(s)+lam N(s)，系数最高次在前。"""
    D = [1]
    for t in tau:
        D = poly_mul(D, [t, 1])
    N = [0]
    for a in range(M):
        term = [w[a]]
        for b in range(M):
            if b != a:
                term = poly_mul(term, [tau[b], 1])
        N = poly_add(N, term)
    sD = poly_mul(D, [1, 0])
    P = poly_add(sD, [lam * x for x in N])
    return D, N, P

cases = []
random.seed(7)
for M in (1, 2, 3, 4):
    for trial in range(3):
        tau = [round(random.uniform(0.3, 3.0), 4) for _ in range(M)]
        while len(set(tau)) != M:
            tau = [round(random.uniform(0.3, 3.0), 4) for _ in range(M)]
        w = [random.uniform(0.1, 1.0) for _ in range(M)]
        s = sum(w)
        w = [x / s for x in w]
        lam = round(random.uniform(0.2, 2.0), 4)
        cases.append((M, w, tau, lam))

all_ok = True
sum_ok = True
prod_ok = True
p0_ok = True
resid_ok = True
worst_re = -1e9
worst_resid = 0.0
for (M, w, tau, lam) in cases:
    D, N, P = build_P(M, w, tau, lam)
    roots = poly_roots([complex(c) for c in P])
    maxre = max(r.real for r in roots)
    worst_re = max(worst_re, maxre)
    if not maxre < 0:
        all_ok = False
    # 根和
    s_roots = sum(roots)
    target_sum = -sum(1.0 / t for t in tau)
    if abs(s_roots - target_sum) > 1e-6 * max(1.0, abs(target_sum)):
        sum_ok = False
    # 根积
    p_roots = 1
    for r in roots:
        p_roots *= r
    target_prod = ((-1) ** (M + 1)) * lam / (1.0 * math.prod(tau))
    if abs(p_roots - target_prod) > 1e-5 * max(1.0, abs(target_prod)):
        prod_ok = False
    # P(0) = lam
    if abs(poly_eval(P, 0) - lam) > 1e-12:
        p0_ok = False
    # 残差
    for r in roots:
        worst_resid = max(worst_resid, abs(poly_eval([complex(c) for c in P], r)))
    if worst_resid > 1e-6:
        resid_ok = False

check("C1 一般 M（1..4）全部极点位于开左半平面", all_ok,
      "%d 组参数，最右极点实部最大值 = %.6e" % (len(cases), worst_re))
check("C2 根和 = -sum_a 1/tau_a", sum_ok)
check("C3 根积 = (-1)^(M+1) lam / prod tau_a", prod_ok)
check("C4 P(0) = lam > 0", p0_ok)
check("C5 求根残差 < 1e-6", resid_ok, "最大残差 = %.3e" % worst_resid)

# C6 闭右半平面无零点（Re 扫描）
def khat(M, w, tau, s):
    return sum(w[a] / (1 + s * tau[a]) for a in range(M))

min_re = 1e9
for (M, w, tau, lam) in cases:
    for sig in [0.0, 0.05, 0.2, 0.5, 1.0, 2.0, 5.0]:
        for om in [0.0, 0.1, 0.3, 1.0, 3.0, 10.0, 30.0]:
            s = complex(sig, om)
            val = (s + lam * khat(M, w, tau, s)).real
            min_re = min(min_re, val)
check("C6 Re(s + lam*Khat(s)) > 0 在闭右半平面扫描", min_re > 0,
      "最小值 = %.6e" % min_re)

# C7 单指数 Lyapunov 函数 E_u 单调不增
def rk4(f, t0, u0, dt, n):
    t = t0
    u = list(u0)
    traj = [(t, tuple(u))]
    for _ in range(n):
        k1 = f(t, u)
        k2 = f(t + dt / 2, [u[i] + dt / 2 * k1[i] for i in range(len(u))])
        k3 = f(t + dt / 2, [u[i] + dt / 2 * k2[i] for i in range(len(u))])
        k4 = f(t + dt, [u[i] + dt * k3[i] for i in range(len(u))])
        u = [u[i] + dt / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]) for i in range(len(u))]
        t += dt
        traj.append((t, tuple(u)))
    return traj

tau1, lam1 = 1.3, 0.8
f = lambda t, u: [u[1], (-u[1] - lam1 * u[0]) / tau1]
traj = rk4(f, 0.0, [1.0, -0.4], 0.001, 4000)
E = [0.5 * (tau1 * u[1] ** 2 + lam1 * u[0] ** 2) for (t, u) in traj]
mono = all(E[i + 1] <= E[i] + 1e-12 for i in range(len(E) - 1))
check("C7 单指数 Lyapunov 函数 E_u 单调不增", mono,
      "E(0) = %.6f，E(end) = %.6e" % (E[0], E[-1]))

# C8 欠阻尼时 Var = u^2 的导数可正（g_X<0 不能逐点成立）
tau2, lam2 = 1.0, 2.0   # lam*tau = 2 > 1/4，欠阻尼
f2 = lambda t, u: [u[1], (-u[1] - lam2 * u[0]) / tau2]
traj2 = rk4(f2, 0.0, [1.0, 0.0], 0.001, 3000)
var = [u[0] ** 2 for (t, u) in traj2]
dvar = [(var[i + 1] - var[i]) / 0.001 for i in range(len(var) - 1)]
max_dvar = max(dvar)
check("C8 欠阻尼时 d(u^2)/dt 可为正（速率判据 g_X<0 不能逐点读）", max_dvar > 1e-3,
      "max d(u^2)/dt = %.6f（lam*tau = 2 > 1/4）" % max_dvar)

# C9 单指数显式根与数值根一致
s_roots_explicit = [(-1 + cmath.sqrt(1 - 4 * lam1 * tau1)) / (2 * tau1),
                    (-1 - cmath.sqrt(1 - 4 * lam1 * tau1)) / (2 * tau1)]
D, N, P = build_P(1, [1.0], [tau1], lam1)
roots_num = poly_roots([complex(c) for c in P])
ok = all(min(abs(r - e) for e in s_roots_explicit) < 1e-9 for r in roots_num)
check("C9 单指数显式根 s_± = (-1±sqrt(1-4 lam tau))/(2 tau) 与数值根一致", ok,
      "数值根 = %s" % ["%.6f%+.6fi" % (r.real, r.imag) for r in roots_num])


# ============================================================
# D  焊接字典（定理 T6、T7）
# ============================================================
print("=== D 焊接字典（定理 T6、T7） ===")

CH = 5
def alpha_vec(p):
    v = [0] * CH
    v[p[0]] += 1
    v[p[1]] -= 1
    return v

def b_vec(a):
    """基 b_a = e_a - e_5（a = 0..3），通道 4 为"余"。"""
    v = [0] * CH
    v[a] += 1
    v[4] -= 1
    return v

def dot(u, v):
    return sum(x * y for x, y in zip(u, v))

COMP = [(0, 0), (1, 1), (2, 2), (3, 3), (0, 1), (0, 2), (0, 3), (1, 2), (1, 3), (2, 3)]

Phi = [[Fraction(0) for _ in PAIRS] for _ in COMP]
for ci, (a, b) in enumerate(COMP):
    ba, bb = b_vec(a), b_vec(b)
    for pi, p in enumerate(PAIRS):
        al = alpha_vec(p)
        Phi[ci][pi] = Fraction(dot(al, ba) * dot(al, bb))

def det_frac(M):
    n = len(M)
    A = [row[:] for row in M]
    det = Fraction(1)
    for i in range(n):
        piv = None
        for r in range(i, n):
            if A[r][i] != 0:
                piv = r
                break
        if piv is None:
            return Fraction(0)
        if piv != i:
            A[i], A[piv] = A[piv], A[i]
            det = -det
        det *= A[i][i]
        for r in range(i + 1, n):
            if A[r][i] != 0:
                fac = A[r][i] / A[i][i]
                for c in range(i, n):
                    A[r][c] -= fac * A[i][c]
    return det

detPhi = det_frac(Phi)
check("D1 Phi 在基 b_a=e_a-e_5、分量序 (11,22,33,44,12,13,14,23,24,34) 下可逆",
      detPhi != 0, "det Phi（双线性型矩阵元约定）= %s" % detPhi)

# D1b 对偶基 b^mu = k_mu = e_mu - (1/5) 1_5
G = [[Fraction(dot(b_vec(a), b_vec(b))) for b in range(4)] for a in range(4)]
detG = det_frac(G)
Ginv = [[Fraction(1 if a == b else 0) - Fraction(1, 5) for b in range(4)] for a in range(4)]
def dual_vec(mu):
    out = [Fraction(0)] * CH
    for nu in range(4):
        for i in range(CH):
            out[i] += Ginv[mu][nu] * b_vec(nu)[i]
    return out
kdual_ok = all(dual_vec(mu) == [Fraction(1) - Fraction(1, 5) if i == mu else Fraction(-1, 5)
                                for i in range(CH)] for mu in range(4))
check("D1b 对偶基 b^mu = k_mu = e_mu - (1/5) 1_5（Gram G = I_4 + J_4，det G = 5）",
      kdual_ok and detG == 5, "det G = %s" % detG)

# D1c 命题 8 的系数矩阵约定（以 {b_mu (x) b_nu} 为基、展开用对偶基）下 det = 1
Phi_coef = [[Fraction(0) for _ in PAIRS] for _ in COMP]
for ci, (a, b) in enumerate(COMP):
    ba, bb = dual_vec(a), dual_vec(b)
    for pi, p in enumerate(PAIRS):
        al = alpha_vec(p)
        Phi_coef[ci][pi] = Fraction(dot(al, ba) * dot(al, bb))
detCoef = det_frac(Phi_coef)
check("D1c 命题 8 约定下 det Phi_coef = 1（= det Phi / (det G)^5）",
      detCoef == 1 and detPhi == 5 ** 5,
      "det Phi_coef = %s，det Phi = %s = 5^5，(det G)^5 = %s" % (detCoef, detPhi, 5 ** 5))

def solve_frac(M, rhs):
    n = len(M)
    A = [row[:] + [rhs[i]] for i, row in enumerate(M)]
    for i in range(n):
        piv = None
        for r in range(i, n):
            if A[r][i] != 0:
                piv = r
                break
        A[i], A[piv] = A[piv], A[i]
        for r in range(n):
            if r != i and A[r][i] != 0:
                fac = A[r][i] / A[i][i]
                for c in range(i, n + 1):
                    A[r][c] -= fac * A[i][c]
    return [A[i][n] / A[i][i] for i in range(n)]

# D2 任意 Q 唯一对应 w = Phi^{-1} Q
random.seed(11)
q = [Fraction(random.randint(-5, 5)) for _ in COMP]
w_sol = solve_frac(Phi, q)
# 验证 Phi(w) = q
recon = [sum(Phi[ci][pi] * w_sol[pi] for pi in range(len(PAIRS))) for ci in range(len(COMP))]
check("D2 任意对称张量分量 q 唯一对应配对权重 w = Phi^{-1} q", recon == q,
      "w = %s" % [str(x) for x in w_sol])

# D3 Q|_H = c id_H  <=>  Theta_env = (c/5)(5 I_5 - J_5)  =>  w_p = c/5 全等
# 双线性型矩阵元约定下 Theta(b_a,b_b) = (c/5)*< (5I-J) b_a, b_b > = c (delta_ab + 1)
c = Fraction(7, 3)
q_iso = [c * (Fraction(2) if a == b else Fraction(1)) for (a, b) in COMP]
w_iso = solve_frac(Phi, q_iso)
check("D3 Q|_H = c id_H  =>  w_p = c/5 全等",
      all(x == c / 5 for x in w_iso), "w = %s，c/5 = %s" % ([str(x) for x in w_iso], str(c / 5)))

# D4 Phi 的 S_5-等变性（基无关形式：5x5 环境矩阵）
def theta_env(w):
    M = [[Fraction(0) for _ in range(CH)] for _ in range(CH)]
    for p in PAIRS:
        al = alpha_vec(p)
        for i in range(CH):
            for j in range(CH):
                M[i][j] += w[p] * al[i] * al[j]
    return M

def perm_matrix(s):
    P = [[Fraction(0) for _ in range(CH)] for _ in range(CH)]
    for i in range(CH):
        P[s[i]][i] = Fraction(1)
    return P

def mat_mul(A, B):
    return [[sum(A[i][k] * B[k][j] for k in range(len(B))) for j in range(len(B[0]))]
            for i in range(len(A))]

def mat_T(A):
    return [[A[j][i] for j in range(len(A))] for i in range(len(A[0]))]

w_rand = {p: Fraction(random.randint(1, 9)) for p in PAIRS}
sigma = (2, 0, 4, 1, 3)
Psg = perm_matrix(sigma)
lhs = theta_env(sigma_w(w_rand, sigma))
rhs = mat_mul(mat_mul(Psg, theta_env(w_rand)), mat_T(Psg))
check("D4 Phi 的 S_5-等变性：Theta(sigma w) = P_sigma Theta(w) P_sigma^T", lhs == rhs)

# D5 Theta(w 全等) = w (5 I_5 - J_5)；L_{K5} = 5 I_5 - J_5 对角为 4、非对角为 -1
w0 = Fraction(3, 11)
Th = theta_env({p: w0 for p in PAIRS})
L_K5 = [[Fraction(4 if i == j else -1) for j in range(CH)] for i in range(CH)]
ok = all(Th[i][j] == w0 * L_K5[i][j] for i in range(CH) for j in range(CH))
check("D5 权重全等 w 时 Theta = w (5 I_5 - J_5) = w L_{K5}", ok)


# ============================================================
# E  覆盖的有限/截断/无限二分（定理 T8、T9）
# ============================================================
print("=== E 覆盖的有限/截断/无限二分（定理 T8、T9） ===")

# E1 有限 N：至多命中 N 个不同值（确定性）
random.seed(3)
sig = 1.6
Z = zeta(sig)
def draw(N):
    return [random.choices(range(1, 400), weights=[n ** (-sig) for n in range(1, 400)], k=1)[0]
            for _ in range(N)]
ok = True
for N in (1, 2, 5, 17, 50):
    for _ in range(20):
        vals = draw(N)
        if len(set(vals)) > N:
            ok = False
check("E1 N 个节点至多命中 N 个不同频率值（确定性，覆盖 Z_{>0} 不可能）", ok)

# E2 截断覆盖界
rows = []
ok = True
for N in (100, 1000, 10000, 100000):
    lnN = math.log(N)
    M = int((N / (2 * Z * lnN)) ** (1.0 / sig))
    if M < 1:
        M = 1
    pn = [n ** (-sig) / Z for n in range(1, M + 1)]
    S = sum((1 - x) ** N for x in pn)
    bound = M / (N ** 2)
    rows.append((N, M, S, bound))
    if not (S <= bound + 1e-15):
        ok = False
check("E2 截断覆盖：sum_{n<=M}(1-p_n)^N <= M/N^2", ok,
      "; ".join("N=%d M=%d S=%.3e <= %.3e" % r for r in rows))

# E3 M(N) 渐近：M(N) = (N/(2 zeta ln N))^{1/sigma}
N1, N2 = 1000, 100000
M1 = (N1 / (2 * Z * math.log(N1))) ** (1.0 / sig)
M2 = (N2 / (2 * Z * math.log(N2))) ** (1.0 / sig)
ratio = M2 / M1
check("E3 M(N) ~ (N/(2 zeta(sigma) ln N))^{1/sigma}，随 N 增长", ratio > 1,
      "M(1000) = %.2f，M(100000) = %.2f，比值 = %.3f" % (M1, M2, ratio))

# E4 无限节点集：每个固定 n 的漏命中概率趋于 0
ok = True
for n in (1, 2, 5, 20):
    pn = n ** (-sig) / Z
    v = (1 - pn) ** 100000
    if not v < 1e-12:
        ok = False
check("E4 无限节点集：每个固定 n 的 P(m_n=0) = lim (1-p_n)^N = 0", ok,
      "n=1,2,5,20 在 N=1e5 时分别为 %.3e" % max((1 - n ** (-sig) / Z) ** 100000 for n in (1, 2, 5, 20)))

# E5 zeta(2) 数值核对
z2 = zeta(2.0)
check("E5 zeta(2) 数值 = pi^2/6", abs(z2 - math.pi ** 2 / 6) < 1e-9,
      "zeta(2) = %.12f，pi^2/6 = %.12f" % (z2, math.pi ** 2 / 6))


# ============================================================
# F  正四单纯形与张量交叉核对（定理 T5、T6）
# ============================================================
print("=== F 正四单纯形与张量交叉核对（定理 T5、T6） ===")

# F1 k_a = e_a - (1/5) 1_5，|k_a - k_b|^2 = 2
def kvec(a):
    return [Fraction(1) - Fraction(1, 5) if i == a else Fraction(-1, 5) for i in range(CH)]
ok = all(dot([x - y for x, y in zip(kvec(a), kvec(b))], [x - y for x, y in zip(kvec(a), kvec(b))]) == 2
         for a in range(CH) for b in range(CH) if a != b)
check("F1 |k_a - k_b|^2 = 2（a != b）", ok)

# F2 等权 Theta 在 H 上为 5w id_H
w0 = Fraction(2, 3)
Th = theta_env({p: w0 for p in PAIRS})
ok = True
for a in range(4):
    ba = b_vec(a)
    img = [sum(Th[i][j] * ba[j] for j in range(CH)) for i in range(CH)]
    for i in range(CH):
        if img[i] != 5 * w0 * ba[i]:
            ok = False
check("F2 等权 Theta 在 H 上为 5w id_H", ok, "w = 2/3，特征值 5w = %s" % str(5 * w0))

# F3 棱长 l_ab^2 = alpha_ab^T Theta alpha_ab = 10 w
ok = True
for p in PAIRS:
    al = alpha_vec(p)
    val = sum(al[i] * Th[i][j] * al[j] for i in range(CH) for j in range(CH))
    if val != 10 * w0:
        ok = False
check("F3 等权棱长 l_ab^2 = 10 w", ok, "w = 2/3，l^2 = %s" % str(10 * w0))

# F4 C_4 = 2I - A_{A4}，det = 5
A_A4 = [[0, 1, 0, 0],
        [1, 0, 1, 0],
        [0, 1, 0, 1],
        [0, 0, 1, 0]]
C4 = [[Fraction(2 if i == j else 0) - Fraction(A_A4[i][j]) for j in range(4)] for i in range(4)]
check("F4 det C_4 = 5", det_frac(C4) == 5, "det = %s" % det_frac(C4))

# F5 Q 1_5 = 0（零和守恒）
random.seed(19)
nv = 4
X = [[Fraction(random.randint(-4, 4)) for _ in range(nv)] for _ in range(CH)]
# 每列（节点通道向量 x_i）投影到 H：sum_a x_i[a] = 0
for j in range(nv):
    s = sum(X[i][j] for i in range(CH))
    for i in range(CH):
        X[i][j] -= s / CH
G = [[Fraction(0) for _ in range(nv)] for _ in range(nv)]
for i in range(nv):
    for j in range(nv):
        if i != j:
            G[i][j] = Fraction(random.randint(1, 5))
deg = [sum(G[i]) for i in range(nv)]
Lgr = [[(deg[i] if i == j else Fraction(0)) - G[i][j] for j in range(nv)] for i in range(nv)]
Q = [[sum(X[i][k] * Lgr[k][l] * X[j][l] for k in range(nv) for l in range(nv))
      for j in range(CH)] for i in range(CH)]
one = [Fraction(1)] * CH
ok = all(sum(Q[i][j] * one[j] for j in range(CH)) == 0 for i in range(CH))
check("F5 Q 1_5 = 0（零和守恒）", ok)


# ============================================================
# G  嘉当—度量同一性（定理 T10）
# ============================================================
print("=== G 嘉当—度量同一性（定理 T10） ===")

def simple_vec(i):
    """A_4 的第 i 个简单根 alpha_i = e_i - e_{i+1}（i = 0..3）。"""
    v = [0] * CH
    v[i] += 1
    v[i + 1] -= 1
    return v

def rank_frac(M):
    A = [row[:] for row in M]
    n = len(A)
    m = len(A[0])
    r = 0
    for c in range(m):
        piv = None
        for i in range(r, n):
            if A[i][c] != 0:
                piv = i
                break
        if piv is None:
            continue
        A[r], A[piv] = A[piv], A[r]
        for i in range(n):
            if i != r and A[i][c] != 0:
                fac = A[i][c] / A[r][c]
                for j in range(c, m):
                    A[i][j] -= fac * A[r][j]
        r += 1
        if r == n:
            break
    return r

# G1 简单根构成 H 的基
SM = [[Fraction(x) for x in simple_vec(i)] for i in range(4)]
check("G1 四个简单根 alpha_i = e_i - e_{i+1} 构成 H 的基（秩 4）",
      rank_frac(SM) == 4 and all(sum(simple_vec(i)) == 0 for i in range(4)),
      "秩 = %d" % rank_frac(SM))

# G2 简单根的欧氏 Gram 矩阵 = C_4
C4m = [[Fraction(2 if i == j else 0) - Fraction(1 if abs(i - j) == 1 else 0)
        for j in range(4)] for i in range(4)]
gram_euc_ok = all(Fraction(dot(simple_vec(i), simple_vec(j))) == C4m[i][j]
                  for i in range(4) for j in range(4))
check("G2 简单根的欧氏 Gram 矩阵 = C_4 = 2I - A_{A_4}", gram_euc_ok,
      "det C_4 = %s" % det_frac(C4m))

# G3 等权时 Theta-Gram = 5w C_4
def gram_theta(i, j, Th):
    a = simple_vec(i)
    b = simple_vec(j)
    return sum(a[x] * Th[x][y] * b[y] for x in range(CH) for y in range(CH))

w0g = Fraction(3, 7)
Thg = theta_env({p: w0g for p in PAIRS})
check("G3 等权时简单根的 Theta-Gram = 5w C_4",
      all(gram_theta(i, j, Thg) == 5 * w0g * C4m[i][j] for i in range(4) for j in range(4)),
      "w = %s，5w = %s" % (str(w0g), str(5 * w0g)))

# G4 Psi: w -> 简单根 Theta-Gram 可逆
COMP4 = [(0, 0), (1, 1), (2, 2), (3, 3), (0, 1), (0, 2), (0, 3), (1, 2), (1, 3), (2, 3)]
Psi = [[Fraction(0) for _ in PAIRS] for _ in COMP4]
for ci, (i, j) in enumerate(COMP4):
    a = simple_vec(i)
    b = simple_vec(j)
    for pi, p in enumerate(PAIRS):
        al = alpha_vec(p)
        Psi[ci][pi] = Fraction(sum(al[x] * a[x] for x in range(CH))
                              * sum(al[y] * b[y] for y in range(CH)))
detPsi = det_frac(Psi)
check("G4 Psi: w -> 简单根 Theta-Gram 可逆", detPsi != 0, "det Psi = %s" % detPsi)

# G5 Psi^{-1}(C_4) = (1/5) 1_10
qC4 = [C4m[i][j] for (i, j) in COMP4]
w_from_C4 = solve_frac(Psi, qC4)
check("G5 Psi^{-1}(C_4) = (1/5) 1_10（权重全等）",
      all(x == Fraction(1, 5) for x in w_from_C4),
      "w = %s" % [str(x) for x in w_from_C4])

# G6 非等权时 Theta-Gram 不与 C_4 成比例
w_neq2 = {p: Fraction(1, 2) for p in PAIRS}
w_neq2[PAIRS[0]] = Fraction(1, 3)
Th2 = theta_env(w_neq2)
g2 = [[gram_theta(i, j, Th2) for j in range(4)] for i in range(4)]
c0 = None
prop = True
for i in range(4):
    for j in range(4):
        if C4m[i][j] != 0:
            c = g2[i][j] / C4m[i][j]
            if c0 is None:
                c0 = c
            elif c != c0:
                prop = False
check("G6 非等权时简单根的 Theta-Gram 不与 C_4 成比例", (not prop) or c0 == 0,
      "首非零分量比 = %s，成比例 = %s" % (str(c0), prop))

# G7 A_{n-1}：det C_{n-1} = n 与 L_{K_n}|_H = n id（两条独立计算，标为巧合）
rows = []
ok = True
for n in (3, 4, 5, 6):
    Cn = [[Fraction(2 if i == j else 0) - Fraction(1 if abs(i - j) == 1 else 0)
           for j in range(n - 1)] for i in range(n - 1)]
    d = det_frac(Cn)
    # L_{K_n} = n I_n - J_n 在 H 上为 n id：取 H 中随机有理向量验证
    v = [Fraction((k * k + 1) % 7 - 3) for k in range(n)]
    s = sum(v)
    v = [x - s / n for x in v]
    Lv = [n * v[i] - sum(v) for i in range(n)]
    eig_ok = all(Lv[i] == n * v[i] for i in range(n))
    rows.append((n, d, eig_ok))
    if d != n or not eig_ok:
        ok = False
check("G7 A_{n-1}：det C_{n-1} = n 且 L_{K_n}|_H = n id（两条独立计算，标为巧合）", ok,
      "; ".join("n=%d det C=%s L|H=n id=%s" % r for r in rows))


# ============================================================
# 汇总
# ============================================================
print("")
npass = sum(1 for (_, ok, _) in RESULTS if ok)
print("核对项 %d，全部通过 %d，失败 %d" % (len(RESULTS), npass, len(RESULTS) - npass))
if npass != len(RESULTS):
    print("失败项：")
    for (name, ok, detail) in RESULTS:
        if not ok:
            print("  - " + name + ("  |  " + detail if detail else ""))
