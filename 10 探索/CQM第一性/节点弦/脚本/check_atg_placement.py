# -*- coding: utf-8 -*-
"""算术张量几何在通道层站点放置上的可算部分：自检脚本（纯标准库）。

对应命题 A1–A13（见《节点弦张量矩阵方案与算术张量几何分析.md》§4.5–§4.7）。
外部定义依据：OpenAI, Euclidean geometry in the asymptotic spectrum of tensors
（本地 文献/OpenAI_算术张量几何/），p.1 与 p.28：
    W(S) = sqrt(2*pi) * E_g max_{s in S} <g, s>，H(Delta_S(q)) = W(S) log_2 q。
运行：python check_atg_placement.py
分辨率核对：$env:ATG_TN="3000"; python check_atg_placement.py（外层网格翻倍）
"""
import math
import os
from fractions import Fraction

PASS = 0
FAIL = 0


def check(name, ok, detail=""):
    global PASS, FAIL
    if ok:
        PASS += 1
        print("  [通过] %s%s" % (name, ("  |  " + detail) if detail else ""))
    else:
        FAIL += 1
        print("  [失败] %s%s" % (name, ("  |  " + detail) if detail else ""))


# ------------------------------------------------------------------
# 0. 基础工具
# ------------------------------------------------------------------
def phi_std(t):
    return math.exp(-0.5 * t * t) / math.sqrt(2.0 * math.pi)


def Phi_std(t):
    return 0.5 * (1.0 + math.erf(t / math.sqrt(2.0)))


def mu_numeric(n, T=12.0, N=40000):
    """mu_n = E max_{1<=a<=n} z_a = int_0^inf [1 - Phi(t)^n - Phi(-t)^n] dt，复合 Simpson。

    负半轴项不可省：E[M] = int_0^inf P(M>t) dt - int_{-inf}^0 P(M<=t) dt。
    """
    h = T / N

    def f(t):
        p = Phi_std(t)
        q = Phi_std(-t)
        return 1.0 - p ** n - q ** n

    tot = f(0.0) + f(T)
    for i in range(1, N):
        tot += f(i * h) * (4.0 if i % 2 == 1 else 2.0)
    return tot * h / 3.0


def mu_closed(n):
    """mu_n 的闭式（n = 2..5）。"""
    if n == 2:
        return 1.0 / math.sqrt(math.pi)
    if n == 3:
        return 1.5 / math.sqrt(math.pi)
    if n == 4:
        return 1.5 / math.sqrt(math.pi) + 3.0 * math.asin(1.0 / 3.0) / math.pi ** 1.5
    if n == 5:
        return 1.25 / math.sqrt(math.pi) + 7.5 * math.asin(1.0 / 3.0) / math.pi ** 1.5
    raise ValueError(n)


def theta_f(wfun, n=5):
    """Theta = sum_{a<b} w_ab (e_a-e_b)(e_a-e_b)^T（定义 27 的 5x5 实现，n 站点）。"""
    T = [[0.0] * n for _ in range(n)]
    for a in range(n):
        for b in range(a + 1, n):
            w = wfun(a, b)
            al = [0.0] * n
            al[a] = 1.0
            al[b] = -1.0
            for i in range(n):
                for j in range(n):
                    T[i][j] += w * al[i] * al[j]
    return T


def theta_frac(wfun, n=5):
    T = [[Fraction(0)] * n for _ in range(n)]
    for a in range(n):
        for b in range(a + 1, n):
            w = wfun(a, b)
            al = [Fraction(0)] * n
            al[a] = Fraction(1)
            al[b] = Fraction(-1)
            for i in range(n):
                for j in range(n):
                    T[i][j] += w * al[i] * al[j]
    return T


def site_vec(a, n=5):
    """k_a = e_a - (1/n) 1_n。"""
    v = [Fraction(-1, n)] * n
    v[a] = Fraction(1) - Fraction(1, n)
    return v


def orth_basis_H(n):
    """H_n 的标准正交基（Gram-Schmidt 作用于 e_mu - e_n）。"""
    cols = []
    for mu in range(n - 1):
        v = [0.0] * n
        v[mu] = 1.0
        v[n - 1] = -1.0
        for c in cols:
            d = sum(v[i] * c[i] for i in range(n))
            v = [v[i] - d * c[i] for i in range(n)]
        nrm = math.sqrt(sum(x * x for x in v))
        cols.append([x / nrm for x in v])
    return cols


def cholesky(A):
    m = len(A)
    L = [[0.0] * m for _ in range(m)]
    for i in range(m):
        for j in range(i + 1):
            s = sum(L[i][k] * L[j][k] for k in range(j))
            if i == j:
                val = A[i][i] - s
                if val <= 0:
                    raise ValueError("非正定")
                L[i][j] = math.sqrt(val)
            else:
                L[i][j] = (A[i][j] - s) / L[j][j]
    return L


class LCG(object):
    """确定性伪随机数（Park-Miller），保证可复跑。"""

    def __init__(self, seed=20261224):
        self.s = seed % 2147483647
        if self.s <= 0:
            self.s += 2147483646

    def uni(self):
        self.s = (self.s * 48271) % 2147483647
        return self.s / 2147483647.0

    def norm(self):
        u1 = self.uni()
        while u1 <= 1e-12:
            u1 = self.uni()
        u2 = self.uni()
        return math.sqrt(-2.0 * math.log(u1)) * math.cos(2.0 * math.pi * u2)


def sample_h(theta, n, rng):
    """h ~ N(0, Theta) on H_n：h = B L xi，M = B^T Theta B = L L^T。"""
    B = orth_basis_H(n)
    m = n - 1
    M = [[sum(B[p][i] * theta[i][j] * B[q][j] for i in range(n) for j in range(n))
          for q in range(m)] for p in range(m)]
    L = cholesky(M)
    xi = [rng.norm() for _ in range(m)]
    y = [sum(L[p][k] * xi[k] for k in range(p + 1)) for p in range(m)]
    return [sum(B[p][i] * y[p] for p in range(m)) for i in range(n)]


def mc_mean_width(theta, n, nsample=200000, seed=20261224):
    """W = sqrt(2*pi) * E max_a h_a，h ~ N(0, Theta) on H_n（命题 A2 的约化式）。"""
    rng = LCG(seed)
    tot = 0.0
    for _ in range(nsample):
        h = sample_h(theta, n, rng)
        tot += max(h)
    return math.sqrt(2.0 * math.pi) * tot / nsample


# ------------------------------------------------------------------
print("=== Q mu_n 闭式与归一化 ===")

# Q1 mu_n 闭式 vs 数值积分
ok = True
err = []
for n in (2, 3, 4, 5):
    c = mu_closed(n)
    v = mu_numeric(n)
    err.append(abs(c - v))
    if abs(c - v) > 1e-8:
        ok = False
check("Q1 mu_n 闭式（n=2..5）与数值积分 int_0^inf [1-Phi^n-Phi(-t)^n] dt 一致", ok,
      "最大偏差 %.2e" % max(err))

# Q2 归一化校验：线段取长度、三角形取半周长（[Euclid] 摘要）
r2 = math.sqrt(math.pi) * mu_closed(2)
r3 = math.sqrt(math.pi) * mu_closed(3)
check("Q2 归一化：W/边长 = sqrt(pi)*mu_n；n=2 给 1（线段取长度）、n=3 给 3/2（三角形半周长）",
      abs(r2 - 1.0) < 1e-12 and abs(r3 - 1.5) < 1e-12,
      "n=2: %.12f，n=3: %.12f" % (r2, r3))

# Q3 一般权重下 W = sqrt(2*pi) E max_a h_a 的外部校验：三角形 = 半周长
w12, w13, w23 = 0.7, 1.9, 3.1
Th3 = theta_f(lambda a, b: {(0, 1): w12, (0, 2): w13, (1, 2): w23}[(a, b)], n=3)
k3 = [site_vec(a, 3) for a in range(3)]


def edge2(theta, a, b, n=3):
    return theta[a][a] + theta[b][b] - 2.0 * theta[a][b]


half_perim = 0.5 * sum(math.sqrt(edge2(Th3, a, b)) for (a, b) in [(0, 1), (0, 2), (1, 2)])
W3 = mc_mean_width(Th3, 3, nsample=200000, seed=11)
check("Q3 一般权重（不等边三角形）：W = sqrt(2*pi)·E max_a h_a（h ~ N(0,Theta)）等于半周长",
      abs(W3 - half_perim) / half_perim < 2e-2,
      "蒙特卡洛 %.4f，半周长 %.4f" % (W3, half_perim))

# ------------------------------------------------------------------
print("")
print("=== R 站点 Gram 与通道层算子 Theta ===")

# R1 站点 Gram = Theta（精确有理算术）
I3, I2 = (2, 3, 4), (0, 1)


def w_block(a, b):
    if a in I3 and b in I3:
        return Fraction(3, 2)
    if a in I2 and b in I2:
        return Fraction(5, 7)
    return Fraction(11, 13)


def w_unbal(a, b):
    """跨块行和相等但列和不等的例子。"""
    if a in I3 and b in I3:
        return Fraction(3, 2)
    if a in I2 and b in I2:
        return Fraction(5, 7)
    m = {(2, 0): Fraction(1), (2, 1): Fraction(1),
         (3, 0): Fraction(1), (3, 1): Fraction(1),
         (4, 0): Fraction(2), (4, 1): Fraction(0)}
    if a in I3:
        return m[(a, b)]
    return m[(b, a)]


ok = True
for wf in (lambda a, b: Fraction(3, 7), w_block, w_unbal):
    T = theta_frac(wf)
    for a in range(5):
        for b in range(5):
            ka, kb = site_vec(a), site_vec(b)
            val = sum(ka[i] * T[i][j] * kb[j] for i in range(5) for j in range(5))
            if val != T[a][b]:
                ok = False
check("R1 站点 Gram：<k_a,k_b>_Theta = Theta_ab（等权、分块、不均衡三种权重，精确有理算术）", ok)

# R2 等权：Gram = w(5I-J)，边长^2 = 10w
W0 = Fraction(3, 7)
Teq = theta_frac(lambda a, b: W0)
ok = True
for a in range(5):
    for b in range(5):
        if Teq[a][b] != W0 * (4 if a == b else -1):
            ok = False
for a in range(5):
    for b in range(a + 1, 5):
        ka, kb = site_vec(a), site_vec(b)
        d = [ka[i] - kb[i] for i in range(5)]
        e2 = sum(d[i] * Teq[i][j] * d[j] for i in range(5) for j in range(5))
        if e2 != 10 * W0:
            ok = False
check("R2 等权：站点 Gram = w(5I_5-J_5)，全部十条边长^2 = 10w（正四单纯形，定理 T5）", ok)

# R3 分块权重下三类边长（与命题 T35 的轨道 (6,3,1) 对应）
W33, W22, W32 = Fraction(3, 2), Fraction(5, 7), Fraction(11, 13)
Tb = theta_frac(w_block)
cnt = {"32": 0, "33": 0, "22": 0}
ok = True
for a in range(5):
    for b in range(a + 1, 5):
        ka, kb = site_vec(a), site_vec(b)
        d = [ka[i] - kb[i] for i in range(5)]
        e2 = sum(d[i] * Tb[i][j] * d[j] for i in range(5) for j in range(5))
        if a in I3 and b in I3:
            cls, want = "33", 6 * W33 + 4 * W32
        elif a in I2 and b in I2:
            cls, want = "22", 4 * W22 + 6 * W32
        else:
            cls, want = "32", 2 * W33 + W22 + 7 * W32
        cnt[cls] += 1
        if e2 != want:
            ok = False
check("R3 分块权重下边长分三类：跨块 2w_33+w_22+7w_32（6 条）、3-块内 6w_33+4w_32（3 条）、"
      "2-块内 4w_22+6w_32（1 条）", ok and cnt == {"32": 6, "33": 3, "22": 1},
      "条数 %s" % str(cnt))

# ------------------------------------------------------------------
print("")
print("=== S 等权放置下的均宽与价格 ===")

# S1 等权闭式 vs 蒙特卡洛
w = 3.0 / 7.0
Teqf = theta_f(lambda a, b: w)
ell = math.sqrt(10.0 * w)
W_closed = math.sqrt(math.pi) * mu_closed(5) * ell
W_mc = mc_mean_width(Teqf, 5, nsample=200000, seed=7)
check("S1 等权五站点：W = sqrt(pi)*mu_5*边长（闭式）= sqrt(2*pi)·E max_a h_a（蒙特卡洛）",
      abs(W_mc - W_closed) / W_closed < 2e-2,
      "闭式 %.6f，蒙特卡洛 %.6f" % (W_closed, W_mc))

# S2 尺度律：Theta -> c Theta 给 W -> sqrt(c) W
W_c4 = mc_mean_width(theta_f(lambda a, b: 4.0 * w), 5, nsample=200000, seed=7)
check("S2 尺度律：W(c·Theta) = sqrt(c)·W(Theta)（c = 4 给 2 倍）",
      abs(W_c4 / W_mc - 2.0) < 6e-2,
      "比值 %.4f" % (W_c4 / W_mc))

# S3 共享标签 vs 十对独立导线
ratio = 10.0 / (math.sqrt(math.pi) * mu_closed(5))
ratio_tri = 3.0 / (math.sqrt(math.pi) * mu_closed(3))
check("S3 共享标签价格 / 独立导线价格之和：五站点 10/(sqrt(pi) mu_5)，三站点 3/(3/2)=2"
      "（与 [Euclid] 图 1 的 P/2 对 P 一致）",
      abs(ratio_tri - 2.0) < 1e-12 and abs(ratio - 4.8514) < 1e-3,
      "五站点比值 %.4f，三站点比值 %.4f" % (ratio, ratio_tri))

# S4 等权配置取到外部极值不等式的等号情形（KLZ 形式）
# 归一化到单位方差：xi_a = sqrt(n/(n-1)) * (z_a - mean(z))，应给 E max xi = sqrt(n/(n-1)) * mu_n
ok = True
detail = []
for n in (2, 3, 4, 5):
    rng = LCG(1000 + n)
    tot = 0.0
    var = 0.0
    ns = 200000
    c = math.sqrt(n / (n - 1.0))
    for _ in range(ns):
        z = [rng.norm() for _ in range(n)]
        m = sum(z) / n
        xi = [c * (t - m) for t in z]
        tot += max(xi)
        var += xi[0] * xi[0]
    est = tot / ns
    want = c * mu_closed(n)
    v = var / ns
    if abs(est - want) / want > 2e-2 or abs(v - 1.0) > 2e-2:
        ok = False
    detail.append("n=%d: 估计 %.4f / 闭式 %.4f，方差 %.4f" % (n, est, want, v))
check("S4 等权配置取到 KLZ 型极值不等式的等号情形："
      "E max_a xi_a = sqrt(n/(n-1))·mu_n（xi 为单位方差归一化，n=2..5）", ok,
      "；".join(detail))

# ------------------------------------------------------------------
print("")
print("=== T 零和码张量：切口秩与根步不变性 ===")


def code_C(ell, n=5):
    """C_ell = {x in (Z/ell)^n : sum x = 0}。"""
    out = []
    for idx in range(ell ** n):
        x = []
        t = idx
        for _ in range(n):
            x.append(t % ell)
            t //= ell
        if sum(x) % ell == 0:
            out.append(tuple(x))
    return out


# T1 切口秩
ok = True
detail = ""
for ell in (2, 3, 5):
    C = code_C(ell)
    if len(C) != ell ** 4:
        ok = False
    for mask in range(1, 31):          # 1 <= |S| <= 4 的 30 个非平凡子集
        S = [a for a in range(5) if (mask >> a) & 1]
        Sc = [a for a in range(5) if not ((mask >> a) & 1)]
        pS = set(tuple(x[a] for a in S) for x in C)
        pSc = set(tuple(x[a] for a in Sc) for x in C)
        if len(pS) != ell ** len(S) or len(pSc) != ell ** len(Sc):
            ok = False
        if len(pS) * len(pSc) != ell * len(C):
            ok = False
    detail = "ell=%d：|C|=%d" % (ell, len(C))
check("T1 零和码 C_ell：|C| = ell^4；对全部 30 个非平凡切口 S，"
      "|pi_S C||pi_{S^c} C| / |C| = ell（[Euclid] 附录 A 的秩公式输入）", ok, detail)

# T2 根步下逐点不变
ok = True
for ell in (2, 3, 5):
    C = set(code_C(ell))
    for a in range(5):
        for b in range(a + 1, 5):
            for D in range(ell):
                shifted = set()
                for x in C:
                    y = list(x)
                    y[a] = (y[a] + D) % ell
                    y[b] = (y[b] - D) % ell
                    shifted.add(tuple(y))
                if shifted != C:
                    ok = False
check("T2 根步不变性：C_ell + D(e_a-e_b) = C_ell 对全部 a<b 与全部 D（mod ell）"
      "⟹ 码张量 T_{C_ell} 在全部根步下逐点不变（不只是价格不增）", ok)

# ------------------------------------------------------------------
print("")
print("=== U 尺度与条件性数值 ===")

# U1 C_xi 复算（Euler-Maclaurin 修正的调和级数）
N = 100000
H = sum(1.0 / k for k in range(1, N + 1))
gamma = H - math.log(N) - 1.0 / (2 * N) + 1.0 / (12 * N ** 2) \
    - 1.0 / (120 * N ** 4) + 1.0 / (252 * N ** 6)
Cxi = 2.0 + gamma - math.log(4.0 * math.pi)
check("U1 C_xi = 2 + gamma_E - ln(4*pi) 复算与库内值 0.0461914179322421 一致",
      abs(Cxi - 0.0461914179322421) < 1e-12, "复算 %.16f" % Cxi)

# U2 条件性数值：w = C_xi/5 时的边长与均宽
w_cond = Cxi / 5.0
ell_cond = math.sqrt(10.0 * w_cond)
W_cond = math.sqrt(math.pi) * mu_closed(5) * ell_cond
check("U2 条件性数值（w = C_xi/5）：边长 sqrt(10w) = sqrt(2C_xi)，"
      "W = sqrt(pi) mu_5 边长（构造后验数字校验，待独立复现）",
      abs(ell_cond - math.sqrt(2.0 * Cxi)) < 1e-15,
      "边长 %.6f，W %.6f，W/边长 %.6f" % (ell_cond, W_cond, W_cond / ell_cond))

print("")
print("=== V 分块权重下的均宽：极差表示、双侧界与单调性 ===")

# 固定总权重：3*w_33 + w_22 + 6*w_32 = 10（即等权 w = 1 的总权重）
BW33, BW22, BW32 = 0.85, 0.85, 1.10


def w_block_f(a, b):
    if a in I3 and b in I3:
        return BW33
    if a in I2 and b in I2:
        return BW22
    return BW32


Tb = theta_f(w_block_f, 5)


def edge2_f(theta, a, b):
    return theta[a][a] + theta[b][b] - 2.0 * theta[a][b]


def edge2_frac(wf, a, b, n=5):
    """ell_ab^2 = 4 w_ab + sum_{c notin {a,b}} (w_ac + w_bc)。"""
    tot = Fraction(4) * wf(min(a, b), max(a, b))
    for c in range(n):
        if c == a or c == b:
            continue
        tot += wf(min(a, c), max(a, c)) + wf(min(b, c), max(b, c))
    return tot


# V1 极差表示（同一批样本）
rng = LCG(2026)
ns = 200000
s_max = 0.0
s_min = 0.0
s_pair = 0.0
for _ in range(ns):
    h = sample_h(Tb, 5, rng)
    s_max += max(h)
    s_min += min(h)
    s_pair += max(h[0], h[1])
W_direct = math.sqrt(2.0 * math.pi) * s_max / ns
W_range = math.sqrt(math.pi / 2.0) * (s_max - s_min) / ns
check("V1 极差表示：W = sqrt(2*pi)·E max_a h_a = sqrt(pi/2)·E max_{a,b}(h_a-h_b)"
      "（分块权重；依赖 E max = -E min）",
      abs(W_direct - W_range) / W_direct < 2e-2 and abs(s_max + s_min) / ns < 2e-2,
      "直接 %.6f，极差 %.6f，E max+E min = %.5f" % (W_direct, W_range, (s_max + s_min) / ns))

# V2 下界：W >= 最长边；单对闭式 E max(h_a,h_b) = ell_ab/sqrt(2*pi)
ell_max = max(math.sqrt(edge2_f(Tb, a, b)) for a in range(5) for b in range(a + 1, 5))
pair_want = math.sqrt(edge2_f(Tb, 0, 1)) / math.sqrt(2.0 * math.pi)
pair_est = s_pair / ns
check("V2 下界与单对闭式：W >= max 边长；E max(h_a,h_b) = ell_ab/sqrt(2*pi)",
      W_direct > ell_max and abs(pair_est - pair_want) / pair_want < 2e-2,
      "W %.4f > 最长边 %.4f；单对估计 %.5f / 闭式 %.5f" % (W_direct, ell_max, pair_est, pair_want))


# V3 上界：log-sum-exp，beta 一维极小化
def lse_bound(beta, theta):
    mx = 0.0
    terms = [0.0] * 5
    for a in range(5):
        for b in range(a + 1, 5):
            v = 0.5 * beta * beta * edge2_f(theta, a, b)
            terms.append(v)
    m = max(terms)
    tot = 5.0 * math.exp(-m)
    for v in terms[5:]:
        tot += 2.0 * math.exp(v - m)
    return math.sqrt(math.pi / 2.0) * (m + math.log(tot)) / beta


def golden_min(f, lo, hi, it=200):
    g = (math.sqrt(5.0) - 1.0) / 2.0
    c = hi - g * (hi - lo)
    d = lo + g * (hi - lo)
    fc, fd = f(c), f(d)
    for _ in range(it):
        if fc < fd:
            hi, d, fd = d, c, fc
            c = hi - g * (hi - lo)
            fc = f(c)
        else:
            lo, c, fc = c, d, fd
            d = lo + g * (hi - lo)
            fd = f(d)
    return f((lo + hi) / 2.0)


ub = golden_min(lambda b: lse_bound(b, Tb), 1e-3, 50.0)
check("V3 上界（log-sum-exp）：W <= sqrt(pi/2)·inf_beta (1/beta) ln(5 + 2 sum_{a<b} exp(beta^2 ell_ab^2/2))",
      W_direct <= ub and ub > 0.0,
      "W %.4f <= 上界 %.4f（上界/W = %.3f，界偏松属已知）" % (W_direct, ub, ub / W_direct))

# V4 平方边长和不变量：sum_{a<b} ell_ab^2 = 5 tr(Theta)
ok = True
for wf in (lambda a, b: Fraction(3, 7), w_block, w_unbal):
    T = theta_frac(wf)
    tr = sum(T[a][a] for a in range(5))
    tot = Fraction(0)
    for a in range(5):
        for b in range(a + 1, 5):
            tot += T[a][a] + T[b][b] - 2 * T[a][b]
    if tot != 5 * tr:
        ok = False
check("V4 不变量：sum_{a<b} ell_ab^2 = 5 tr(Theta)（等权、分块、不均衡，精确有理算术）", ok)

# V5 边长平方的显式公式
ok = True
for wf in (lambda a, b: Fraction(3, 7), w_block, w_unbal):
    T = theta_frac(wf)
    for a in range(5):
        for b in range(a + 1, 5):
            if T[a][a] + T[b][b] - 2 * T[a][b] != edge2_frac(wf, a, b):
                ok = False
check("V5 边长平方公式：ell_ab^2 = 4 w_ab + sum_{c notin {a,b}} (w_ac + w_bc)（系数全正）", ok)

# V6 单调性：权重逐坐标增大 ⟹ 全部边长平方不减 ⟹ W 不减（Sudakov-Fernique）
Tb2 = theta_f(lambda a, b: 1.5 * w_block_f(a, b), 5)
ok = True
for a in range(5):
    for b in range(a + 1, 5):
        if edge2_f(Tb2, a, b) < edge2_f(Tb, a, b) - 1e-15:
            ok = False
W_b2 = mc_mean_width(Tb2, 5, nsample=200000, seed=2026)
check("V6 单调性：权重同乘 1.5 后十条边长平方全部不减，W 不减（Sudakov-Fernique 型）",
      ok and W_b2 > W_direct,
      "W(分块) %.4f → W(1.5·分块) %.4f" % (W_direct, W_b2))

# V7 分块权重下的精确相关结构
Tb_fr = theta_frac(w_block)
sig3 = 2 * Fraction(3, 2) + 2 * Fraction(11, 13)
sig2 = Fraction(5, 7) + 3 * Fraction(11, 13)
ok = (Tb_fr[2][2] == sig3 and Tb_fr[0][0] == sig2
      and Tb_fr[2][3] == -Fraction(3, 2) and Tb_fr[0][1] == -Fraction(5, 7)
      and Tb_fr[2][0] == -Fraction(11, 13))
Teq_fr = theta_frac(lambda a, b: Fraction(3, 7))
rho_eq = Teq_fr[0][1] / Teq_fr[0][0]
check("V7 相关结构：sigma_3^2 = 2w_33+2w_32、sigma_2^2 = w_22+3w_32；"
      "等权时全部相关系数 = -1/4",
      ok and rho_eq == Fraction(-1, 4),
      "sigma_3^2 = %s，sigma_2^2 = %s，等权 rho = %s" % (sig3, sig2, rho_eq))


# V8 用定理 T34 的特征分解直接采样，协方差应等于 Theta
def sample_h_eig(rng):
    u = [-3.0 / math.sqrt(30.0)] * 2 + [2.0 / math.sqrt(30.0)] * 3   # I2={0,1}, I3={2,3,4}
    lam_u = 5.0 * BW32
    lam_3 = 3.0 * BW33 + 2.0 * BW32
    lam_2 = 2.0 * BW22 + 3.0 * BW32
    v1 = [0.0] * 5
    v1[2], v1[3] = 1.0 / math.sqrt(2.0), -1.0 / math.sqrt(2.0)
    v2 = [0.0] * 5
    v2[2], v2[3], v2[4] = 1.0 / math.sqrt(6.0), 1.0 / math.sqrt(6.0), -2.0 / math.sqrt(6.0)
    v3 = [0.0] * 5
    v3[0], v3[1] = 1.0 / math.sqrt(2.0), -1.0 / math.sqrt(2.0)
    x = [rng.norm() for _ in range(4)]
    return [math.sqrt(lam_u) * x[0] * u[i]
            + math.sqrt(lam_3) * (x[1] * v1[i] + x[2] * v2[i])
            + math.sqrt(lam_2) * x[3] * v3[i] for i in range(5)]


rng8 = LCG(77)
ns8 = 200000
cov = [[0.0] * 5 for _ in range(5)]
tot8 = 0.0
for _ in range(ns8):
    h = sample_h_eig(rng8)
    tot8 += max(h)
    for i in range(5):
        for j in range(5):
            cov[i][j] += h[i] * h[j]
for i in range(5):
    for j in range(5):
        cov[i][j] /= ns8
dev = max(abs(cov[i][j] - Tb[i][j]) for i in range(5) for j in range(5))
W_eig = math.sqrt(2.0 * math.pi) * tot8 / ns8
check("V8 定理 T34 特征分解采样：样本协方差 = Theta，且 W 与 Cholesky 采样一致",
      dev < 5e-2 and abs(W_eig - W_direct) / W_direct < 2e-2,
      "最大协方差偏差 %.4f，W(特征) %.4f / W(Cholesky) %.4f" % (dev, W_eig, W_direct))

# V9 固定总权重下分块与等权在边长平方序下不可比
Teq_f = theta_f(lambda a, b: 1.0, 5)
sum_blk = sum(edge2_f(Tb, a, b) for a in range(5) for b in range(a + 1, 5))
sum_eq = sum(edge2_f(Teq_f, a, b) for a in range(5) for b in range(a + 1, 5))
cls = {}
for a in range(5):
    for b in range(a + 1, 5):
        if a in I3 and b in I3:
            cls.setdefault("33", []).append(edge2_f(Tb, a, b))
        elif a in I2 and b in I2:
            cls.setdefault("22", []).append(edge2_f(Tb, a, b))
        else:
            cls.setdefault("32", []).append(edge2_f(Tb, a, b))
mixed = (cls["33"][0] < 10.0 and cls["22"][0] >= 10.0 and cls["32"][0] > 10.0)
check("V9 固定总权重（3w_33+w_22+6w_32 = 10w）下分块与等权不可比："
      "平方边长和相同（= 5 tr Theta），但三类边长平方与 10w 有大有小",
      abs(sum_blk - sum_eq) < 1e-12 and mixed,
      "sum ell^2：分块 %.4f = 等权 %.4f；ell^2_33 = %.3f、ell^2_22 = %.3f、ell^2_32 = %.3f（等权 10）"
      % (sum_blk, sum_eq, cls["33"][0], cls["22"][0], cls["32"][0]))

# V10/V11 嵌套一维积分（命题 A10）：分块权重下 W 的精确数值表示
def simpson1(f, lo, hi, n=600):
    h = (hi - lo) / n
    tot = f(lo) + f(hi)
    for i in range(1, n):
        tot += f(lo + i * h) * (4.0 if i % 2 == 1 else 2.0)
    return tot * h / 3.0


_SIG3 = math.sqrt(2.0 / 3.0)


def _fu3(x):
    """u_a = z_a - zbar 的边缘密度（方差 2/3）。"""
    return phi_std(x / _SIG3) / _SIG3


def m3_pdf(t):
    """m3 = max_a(z_a - zbar)（3 个 iid，zbar 为同一组均值）的一维积分密度；支撑 t >= 0。

    u_a = z_a - zbar 落在平面 sum u = 0 上，协方差 I_3 - J_3/3（方差 2/3、相关系数 -1/2）。
    t >= 0 时三事件 {u_a > t} 的三重交为空（sum u = 0），故
    F(t) = 1 - 3 P(u_1 > t) + 3 P(u_1 > t, u_2 > t)，
    f(t) = 3 f_u(t) - 6 int_t^inf f_u(x) f_{u_2|u_1}(t|x) dx，
    其中 u_2|u_1 = x ~ N(-x/2, 1/2)。
    """
    if t <= 0.0:
        return 0.0
    cond = lambda x: phi_std((t + 0.5 * x) / math.sqrt(0.5)) / math.sqrt(0.5)
    return 3.0 * _fu3(t) - 6.0 * simpson1(lambda x: _fu3(x) * cond(x), t, t + 12.0, 600)


def block_width_nested(w33, w22, w32, N=1200, M=1200):
    """W = sqrt(2*pi) * [sqrt(lam_3)*mu_3 + E[(X - M3)^+]]，X = a|zeta| - b*xi。

    a = sqrt(lam_2/2)，b = (5/sqrt(30))*sqrt(lam_u)，
    lam_u = 5 w32，lam_3 = 3 w33 + 2 w32，lam_2 = 2 w22 + 3 w32。
    """
    lam_u = 5.0 * w32
    lam_3 = 3.0 * w33 + 2.0 * w32
    lam_2 = 2.0 * w22 + 3.0 * w32
    a = math.sqrt(lam_2 / 2.0)
    b = (5.0 / math.sqrt(30.0)) * math.sqrt(lam_u)
    scale = math.sqrt(a * a + b * b)
    s_lo, s_hi = -12.0 * scale, 12.0 * scale
    ds = (s_hi - s_lo) / N
    surv = []
    for i in range(N + 1):
        s = s_lo + i * ds
        cdf = 2.0 * simpson1(lambda z: phi_std(z) * Phi_std((s - a * z) / b), 0.0, 9.0, 600)
        surv.append(1.0 - cdf)
    G = [0.0] * (N + 1)
    acc = 0.0
    for i in range(N, 0, -1):
        acc += 0.5 * (surv[i] + surv[i - 1]) * ds
        G[i - 1] = acc

    def G_at(m):
        if m <= s_lo:
            return G[0]
        if m >= s_hi:
            return 0.0
        x = (m - s_lo) / ds
        i = int(x)
        f = x - i
        return G[i] * (1.0 - f) + G[i + 1] * f

    dt = 12.0 / M
    tot = 0.0
    for i in range(M + 1):
        t = i * dt
        wgt = 1.0 if (i == 0 or i == M) else (4.0 if i % 2 == 1 else 2.0)
        tot += wgt * m3_pdf(t) * G_at(math.sqrt(lam_3) * t)
    corr = tot * dt / 3.0
    return math.sqrt(2.0 * math.pi) * (math.sqrt(lam_3) * mu_closed(3) + corr)


_norm = simpson1(m3_pdf, 0.0, 12.0, 800)
_mean = simpson1(lambda t: t * m3_pdf(t), 0.0, 12.0, 800)
check("V10 m3 密度自洽：int_0^inf f = 1，int_0^inf t f = mu_3（容斥一维积分公式）",
      abs(_norm - 1.0) < 1e-6 and abs(_mean - mu_closed(3)) < 1e-6,
      "归一化 %.6f，均值 %.6f / mu_3 %.6f" % (_norm, _mean, mu_closed(3)))

W_eq_nested = block_width_nested(1.0, 1.0, 1.0)
W_eq_closed = math.sqrt(10.0 * math.pi) * mu_closed(5)
check("V11 嵌套一维积分在等权极限下回到闭式：W = sqrt(10*pi)*mu_5",
      abs(W_eq_nested - W_eq_closed) / W_eq_closed < 5e-3,
      "积分 %.6f，闭式 %.6f" % (W_eq_nested, W_eq_closed))

W_blk_nested = block_width_nested(BW33, BW22, BW32)
check("V12 嵌套一维积分与蒙特卡洛一致（分块权重 w_33=0.85、w_22=0.85、w_32=1.10）",
      abs(W_blk_nested - W_direct) / W_direct < 1e-2,
      "积分 %.6f，蒙特卡洛 %.6f" % (W_blk_nested, W_direct))

print("")
print("=== W 平均化轨迹、3+2 族与 4+1 族的均宽（精确积分） ===")


def m4_pdf(t):
    """m4 = max_a(z_a - zbar)（4 个 iid）密度；平面 sum u = 0，var = 3/4，rho = -1/3。

    容斥 F(t) = 1 - 4P(u1>t) + 6P(u1>t,u2>t) - 4P(u1>t,u2>t,u3>t)（四重交为空）。
    f(t) = 4 f_u(t) - 12 I2 + 12 I3，
    I2 = int_t^inf f_u(x) f_{u2|u1}(t|x) dx，u2|u1=x ~ N(-x/3, 2/3)；
    I3 = int_{2t}^inf phi(u) sqrt2 phi(sqrt2 t + u/sqrt2) [2 Phi((u-2t)/sqrt2) - 1] du
    （三重项经 u = x+y、v = x-y 化为 1 维：u ~ N(0,1)、v ~ N(0,2) 独立）。
    """
    if t <= 0.0:
        return 0.0
    s4 = math.sqrt(0.75)
    fu = lambda x: phi_std(x / s4) / s4
    c2 = math.sqrt(2.0 / 3.0)
    I2 = simpson1(lambda x: fu(x) * (phi_std((t + x / 3.0) / c2) / c2), t, t + 12.0, 400)
    I3 = simpson1(
        lambda u: phi_std(u) * math.sqrt(2.0) * phi_std(math.sqrt(2.0) * t + u / math.sqrt(2.0))
        * (2.0 * Phi_std((u - 2.0 * t) / math.sqrt(2.0)) - 1.0),
        2.0 * t, 2.0 * t + 14.0, 400)
    return 4.0 * fu(t) - 12.0 * I2 + 12.0 * I3


_TN = int(os.environ.get("ATG_TN", "1500"))
_f3 = [m3_pdf(12.0 * i / _TN) for i in range(_TN + 1)]
_f4 = [m4_pdf(12.0 * i / _TN) for i in range(_TN + 1)]


def G_fun(m, a, b):
    """G(m) = E[(a|zeta| - b*xi - m)^+]，内层闭式 E[Y^+] = s*phi(mu/s) + mu*Phi(mu/s)。"""
    return 2.0 * simpson1(
        lambda z: phi_std(z) * (b * phi_std((a * z - m) / b) + (a * z - m) * Phi_std((a * z - m) / b)),
        0.0, 12.0, 400)


def W32(w33, w22, w32):
    """3+2 分块的均宽（命题 A10 的精确积分，内层用闭式 E[Y^+]）。"""
    lam_u = 5.0 * w32
    lam_3 = 3.0 * w33 + 2.0 * w32
    lam_2 = 2.0 * w22 + 3.0 * w32
    a = math.sqrt(lam_2 / 2.0)
    b = (5.0 / math.sqrt(30.0)) * math.sqrt(lam_u)
    s3 = math.sqrt(lam_3)
    dt = 12.0 / _TN
    tot = 0.0
    for i in range(_TN + 1):
        wgt = 1.0 if (i == 0 or i == _TN) else (4.0 if i % 2 == 1 else 2.0)
        tot += wgt * _f3[i] * G_fun(s3 * i * dt, a, b)
    return math.sqrt(2.0 * math.pi) * (s3 * mu_closed(3) + tot * dt / 3.0)


def W41(w44, w41):
    """4+1 分块的均宽：E max = sqrt(lam_4) mu_4 + 5 b' int f_m4(t)[phi(a_t) - a_t(1-Phi(a_t))]dt。"""
    lam_u = 5.0 * w41
    lam_4 = 4.0 * w44 + 1.0 * w41
    bp = math.sqrt(lam_u) / math.sqrt(20.0)
    s4 = math.sqrt(lam_4)
    dt = 12.0 / _TN
    tot = 0.0
    for i in range(_TN + 1):
        wgt = 1.0 if (i == 0 or i == _TN) else (4.0 if i % 2 == 1 else 2.0)
        at = s4 * i * dt / (5.0 * bp)
        tot += wgt * _f4[i] * (phi_std(at) - at * (1.0 - Phi_std(at)))
    return math.sqrt(2.0 * math.pi) * (s4 * mu_closed(4) + 5.0 * bp * tot * dt / 3.0)


# W1 m4 密度自洽
_n4 = simpson1(lambda t: _f4[int(round(t / 12.0 * _TN))], 0.0, 12.0, 1500)
_m4 = simpson1(lambda t: t * _f4[int(round(t / 12.0 * _TN))], 0.0, 12.0, 1500)
check("W1 m4 密度自洽：int f = 1，int t f = mu_4（容斥 + (u,v) 化一维）",
      abs(_n4 - 1.0) < 1e-4 and abs(_m4 - mu_closed(4)) < 1e-4,
      "归一化 %.6f，均值 %.6f / mu_4 %.6f" % (_n4, _m4, mu_closed(4)))

# W2 W32 与旧实现、蒙特卡洛一致
W_blk_new = W32(BW33, BW22, BW32)
check("W2 W32（内层闭式）与旧实现、蒙特卡洛三者一致",
      abs(W_blk_new - W_blk_nested) / W_blk_nested < 1e-4
      and abs(W_blk_new - W_direct) / W_direct < 1e-2,
      "新 %.6f，旧 %.6f，蒙特卡洛 %.6f" % (W_blk_new, W_blk_nested, W_direct))

# W3 W41 等权极限回到闭式
W41_eq = W41(1.0, 1.0)
check("W3 W41 在等权极限（w_44 = w_41 = 1）回到闭式 sqrt(10*pi)*mu_5",
      abs(W41_eq - W_eq_closed) / W_eq_closed < 1e-4,
      "W41 %.6f，闭式 %.6f" % (W41_eq, W_eq_closed))

# W4 平均化轨迹的边长平方（定理 T36：w_p(t) = wbar + phi (w_p(0) - wbar)）
ok = True
for phi_v in (1.0, 0.8, 0.6, 0.4, 0.2, 0.0):
    w33 = 1.0 + phi_v * (BW33 - 1.0)
    w22 = 1.0 + phi_v * (BW22 - 1.0)
    w32 = 1.0 + phi_v * (BW32 - 1.0)
    T = theta_f(lambda a_, b_: (w33 if (a_ in I3 and b_ in I3)
                                else (w22 if (a_ in I2 and b_ in I2) else w32)), 5)
    l33 = edge2_f(T, 2, 3)
    l22 = edge2_f(T, 0, 1)
    l32 = edge2_f(T, 2, 0)
    if abs(l33 - (10.0 - 0.5 * phi_v)) > 1e-12:
        ok = False
    if abs(l22 - 10.0) > 1e-12:
        ok = False
    if abs(l32 - (10.0 + 0.25 * phi_v)) > 1e-12:
        ok = False
    if abs(sum(edge2_f(T, a_, b_) for a_ in range(5) for b_ in range(a_ + 1, 5)) - 100.0) > 1e-10:
        ok = False
check("W4 平均化轨迹（定理 T36）：ell^2_33 = 10 - phi/2、ell^2_22 = 10、ell^2_32 = 10 + phi/4，"
      "平方边长和恒为 100", ok)

# W5 沿平均化轨迹的 W(phi)
traj = []
for phi_v in (1.0, 0.8, 0.6, 0.4, 0.2, 0.0):
    traj.append((phi_v, W32(1.0 + phi_v * (BW33 - 1.0), 1.0 + phi_v * (BW22 - 1.0),
                           1.0 + phi_v * (BW32 - 1.0))))
mono_up = all(traj[i][1] < traj[i + 1][1] for i in range(len(traj) - 1))
check("W5 沿平均化轨迹 W(phi)：phi=0 回到闭式，且随 phi 减小单调增（数值）",
      abs(traj[-1][1] - W_eq_closed) / W_eq_closed < 1e-4 and mono_up,
      "；".join("phi=%.1f: %.6f" % (p, v) for p, v in traj))

# W6 3+2 族扫描（固定总权重 4t + 6s = 10，t = w_33 = w_22，s = w_32）
_TLIST = (0.4, 0.6, 0.85, 0.95, 1.0, 1.05, 1.15, 1.3, 1.5)
scan32 = []
for t in _TLIST:
    s = (10.0 - 4.0 * t) / 6.0
    scan32.append((t, W32(t, t, s)))
eq32 = [v for t, v in scan32 if abs(t - 1.0) < 1e-12][0]
check("W6 3+2 族扫描（固定总权重）：等权 t=1 是否为极大",
      all(v <= eq32 + 1e-9 for t, v in scan32),
      "；".join("t=%.2f: %.6f" % (t, v) for t, v in scan32))

# W7 4+1 族扫描（固定总权重 6 w_44 + 4 w_41 = 10，要求 t < 5/3）
scan41 = []
for t in _TLIST:
    s = (10.0 - 6.0 * t) / 4.0
    scan41.append((t, W41(t, s)))
eq41 = [v for t, v in scan41 if abs(t - 1.0) < 1e-12][0]
fine41 = []
for t in (1.05, 1.07, 1.09, 1.11, 1.13, 1.15):
    fine41.append((t, W41(t, (10.0 - 6.0 * t) / 4.0)))
t_min = min(fine41, key=lambda r: r[1])
W41_lim = W41(5.0 / 3.0 - 1e-6, (10.0 - 6.0 * (5.0 / 3.0 - 1e-6)) / 4.0)
W41_lim_closed = math.sqrt(2.0 * math.pi) * math.sqrt(20.0 / 3.0) * mu_closed(4)
_v41 = dict(scan41)
check("W7 4+1 族：等权是局部极大而非全局极大；W 在 t* 处取局部极小后单调增，"
      "趋向退化极限 sqrt(2*pi)*sqrt(20/3)*mu_4",
      _v41[1.0] > _v41[0.95] and _v41[1.0] > _v41[1.05] and _v41[1.5] > _v41[1.0]
      and abs(W41_lim - W41_lim_closed) / W41_lim_closed < 1e-3,
      "；".join("t=%.2f: %.6f" % (t, v) for t, v in scan41)
      + "；局部极小 t*=%.2f: %.6f；极限 %.6f / 闭式 %.6f"
      % (t_min[0], t_min[1], W41_lim, W41_lim_closed))


def mc41(w44, w41, nsample=200000, seed=20261224):
    """4+1 分块均宽的蒙特卡洛（特征分解采样：h_a = c4 + sqrt(lam_4)(z_a - zbar_4)，h_5 = -4 c4）。"""
    su = math.sqrt(5.0 * w41) / math.sqrt(20.0)
    s4 = math.sqrt(4.0 * w44 + 1.0 * w41)
    rng = LCG(seed)
    tot = 0.0
    for _ in range(nsample):
        c4 = su * rng.norm()
        z = [rng.norm() for _ in range(4)]
        zb = sum(z) / 4.0
        tot += max(max(c4 + s4 * (zi - zb) for zi in z), -4.0 * c4)
    return math.sqrt(2.0 * math.pi) * tot / nsample


# W9 W41 蒙特卡洛交叉验证（非等权点）
_ok9 = True
_msg9 = []
for _t in (0.4, 1.0, 1.3, 1.5):
    _s = (10.0 - 6.0 * _t) / 4.0
    _a, _b = W41(_t, _s), mc41(_t, _s)
    _msg9.append("t=%.2f: 积分 %.6f / 蒙特卡洛 %.6f" % (_t, _a, _b))
    if abs(_a - _b) / _a > 1e-2:
        _ok9 = False
check("W9 W41 与蒙特卡洛在非等权点一致（特征分解采样 200000 次）", _ok9, "；".join(_msg9))

# W10 3+2 块权重的二维网格扫描（固定总权重 3 w_33 + w_22 + 6 w_32 = 10）
grid2 = []
for _w33 in (0.7, 0.85, 1.0, 1.15, 1.3):
    for _w22 in (0.7, 0.85, 1.0, 1.15, 1.3):
        _w32 = (10.0 - 3.0 * _w33 - _w22) / 6.0
        if _w32 <= 0.0:
            continue
        grid2.append((_w33, _w22, W32(_w33, _w22, _w32)))
_best = max(grid2, key=lambda r: r[2])
check("W10 3+2 块权重二维网格（25 点，固定总权重）：极大点落在等权 (1,1)",
      abs(_best[0] - 1.0) < 1e-12 and abs(_best[1] - 1.0) < 1e-12,
      "极大点 w_33=%.2f, w_22=%.2f, W=%.6f；等权 W=%.6f"
      % (_best[0], _best[1], _best[2], W_eq_closed))

# W8 3+2 族与 4+1 族在同参数下的比较
diffs = [(a_[0], a_[1] - b_[1]) for a_, b_ in zip(scan32, scan41)]
check("W8 3+2 族与 4+1 族在固定总权重同参数下 W 的差（候选读法，不作机制）",
      True,
      "；".join("t=%.2f: %+.6f" % (t, d) for t, d in diffs))

print("")
print("=== X 均宽关于权重的梯度（Stein 公式 + Sheppard 三元正象限闭式） ===")

I4 = (0, 1, 2, 3)


def cond_kappa(T, c, d, n=5):
    """kappa_cd = P({c,d} 为最大的两个 | h_c = h_d) / (sqrt(2 pi) ell_cd)。

    条件 u = h_c - h_d = 0 后，三个差 d_e = h_e - h_c 服从中心高斯，
    其条件协方差 S_ij = Cov(d_i,d_j) - Cov(d_i,u)Cov(u,d_j)/Var(u)；
    三元正象限概率用 Sheppard 公式 1/8 + (1/(4 pi)) sum arcsin(rho_ij)。
    """
    others = [e for e in range(n) if e != c and e != d]
    var_u = T[c][c] + T[d][d] - 2.0 * T[c][d]
    ell = math.sqrt(var_u)

    def cov_dd(e, f):
        return T[e][f] - T[e][c] - T[c][f] + T[c][c]

    def cov_du(e):
        return T[e][c] - T[e][d] - T[c][c] + T[c][d]

    S = [[cov_dd(e, f) - cov_du(e) * cov_du(f) / var_u for f in others] for e in others]
    r12 = S[0][1] / math.sqrt(S[0][0] * S[1][1])
    r13 = S[0][2] / math.sqrt(S[0][0] * S[2][2])
    r23 = S[1][2] / math.sqrt(S[1][1] * S[2][2])
    P3 = 0.125 + (math.asin(r12) + math.asin(r13) + math.asin(r23)) / (4.0 * math.pi)
    return P3 / (math.sqrt(2.0 * math.pi) * ell)


def grad_all(T, n=5):
    """返回 ({(a,b): dW/dw_ab}, {(a,b): kappa_ab})。

    dW/dw_ab = (sqrt(2 pi)/2) [4 kappa_ab + sum_{cd ~ ab} kappa_cd]，
    <alpha_ab, alpha_cd>^2 = 4（同一对）、1（共用一端点）、0（不相邻）。
    """
    kap = {}
    for a in range(n):
        for b in range(a + 1, n):
            kap[(a, b)] = cond_kappa(T, a, b)
    g = {}
    for a in range(n):
        for b in range(a + 1, n):
            s = 4.0 * kap[(a, b)]
            for c in range(n):
                for d in range(c + 1, n):
                    if (c, d) == (a, b):
                        continue
                    if len({a, b} & {c, d}) == 1:
                        s += kap[(c, d)]
            g[(a, b)] = (math.sqrt(2.0 * math.pi) / 2.0) * s
    return g, kap


def th32(t):
    """3+2 族：w_33 = w_22 = t，w_32 = (10 - 4t)/6（总权重恒为 10）。"""
    w33 = t
    w22 = t
    w32 = (10.0 - 4.0 * t) / 6.0
    return theta_f(lambda a_, b_: (w33 if (a_ in I3 and b_ in I3)
                                   else (w22 if (a_ in I2 and b_ in I2) else w32)), 5)


def th41(t):
    """4+1 族：w_44 = t，w_41 = (10 - 6t)/4（总权重恒为 10，t < 5/3）。"""
    w44 = t
    w41 = (10.0 - 6.0 * t) / 4.0
    return theta_f(lambda a_, b_: (w44 if (a_ in I4 and b_ in I4) else w41), 5)


def W32_t(t):
    return W32(t, t, (10.0 - 4.0 * t) / 6.0)


def W41_t(t):
    return W41(t, (10.0 - 6.0 * t) / 4.0)


def dWdt_32(t):
    """3+2 族的方向导数：3 G_33 + G_22 - 4 G_32。"""
    g, kap = grad_all(th32(t))
    return 3.0 * g[(2, 3)] + 1.0 * g[(0, 1)] - 4.0 * g[(0, 2)], kap


def dWdt_41(t):
    """4+1 族的方向导数：6 G_44 - 6 G_41。"""
    g, kap = grad_all(th41(t))
    return 6.0 * g[(0, 1)] - 6.0 * g[(0, 4)], kap


def mc_p3(theta, c, d, nsample=200000, seed=20261225):
    """P({c,d} 为最大的两个 | h_c = h_d) 的蒙特卡洛。

    h = B L xi，xi ~ N(0,I_4)；条件 alpha^T h = 0 等价于 xi 垂直于 beta = L^T B^T alpha，
    故把 xi 沿 beta_hat 的分量投掉即可。
    """
    n = len(theta)
    B = orth_basis_H(n)
    m = n - 1
    M = [[sum(B[p][i] * theta[i][j] * B[q][j] for i in range(n) for j in range(n))
          for q in range(m)] for p in range(m)]
    L = cholesky(M)
    a = [0.0] * n
    a[c] = 1.0
    a[d] = -1.0
    Ba = [sum(B[p][i] * a[i] for i in range(n)) for p in range(m)]
    beta = [sum(L[p][k] * Ba[p] for p in range(m)) for k in range(m)]
    nb = math.sqrt(sum(x * x for x in beta))
    bh = [x / nb for x in beta]
    rng = LCG(seed)
    cnt = 0
    for _ in range(nsample):
        xi = [rng.norm() for _ in range(m)]
        dot = sum(xi[k] * bh[k] for k in range(m))
        xi = [xi[k] - dot * bh[k] for k in range(m)]
        y = [sum(L[p][k] * xi[k] for k in range(p + 1)) for p in range(m)]
        h = [sum(B[p][i] * y[p] for p in range(m)) for i in range(n)]
        mval = h[c]
        if all(h[e] < mval for e in range(n) if e != c and e != d):
            cnt += 1
    return cnt / float(nsample)


# X1 等权：kappa 全等，梯度与齐次性一致
T_eq = theta_f(lambda a_, b_: 1.0, 5)
g_eq, kap_eq = grad_all(T_eq)
_kv = list(kap_eq.values())
_G = g_eq[(0, 1)]
_G_hom = W_eq_closed / 20.0
check("X1 等权：十个 kappa 全等，且梯度等于齐次性导出的 W/(20w)",
      (max(_kv) - min(_kv)) < 1e-12 and abs(_G - _G_hom) / _G_hom < 1e-9,
      "kappa 极差 %.2e；G %.9f / W/(20w) %.9f" % (max(_kv) - min(_kv), _G, _G_hom))

# X2 4+1 族：梯度 vs W41 的四点中心差分
_ok2 = True
_msg2 = []
for _t in (0.6, 1.3):
    _d, _ = dWdt_41(_t)
    _e = 0.05
    _fd = (-W41_t(_t + 2 * _e) + 8 * W41_t(_t + _e) - 8 * W41_t(_t - _e)
           + W41_t(_t - 2 * _e)) / (12 * _e)
    _msg2.append("t=%.2f: 公式 %+.6f / 差分 %+.6f" % (_t, _d, _fd))
    if abs(_d - _fd) > 2e-3:
        _ok2 = False
check("X2 4+1 族：梯度公式与 W41 的四点中心差分一致（步长 0.05）", _ok2, "；".join(_msg2))

# X3 3+2 族：梯度 vs W32 的四点中心差分（受 W32 约 1e-4 精度限制，容差放宽）
_ok3 = True
_msg3 = []
for _t in (0.85, 1.15):
    _d, _ = dWdt_32(_t)
    _e = 0.05
    _fd = (-W32_t(_t + 2 * _e) + 8 * W32_t(_t + _e) - 8 * W32_t(_t - _e)
           + W32_t(_t - 2 * _e)) / (12 * _e)
    _msg3.append("t=%.2f: 公式 %+.6f / 差分 %+.6f" % (_t, _d, _fd))
    if abs(_d - _fd) > 5e-3:
        _ok3 = False
check("X3 3+2 族：梯度公式与 W32 的四点中心差分一致（步长 0.05，容差 5e-3）",
      _ok3, "；".join(_msg3))

# X4 等权处两族 dW/dt = 0
_d32 = dWdt_32(1.0)[0]
_d41 = dWdt_41(1.0)[0]
check("X4 等权处两族的 dW/dt = 0（kappa 全等 ⟹ 差为零）",
      abs(_d32) < 1e-12 and abs(_d41) < 1e-12,
      "3+2: %+.3e；4+1: %+.3e" % (_d32, _d41))

# X5 3+2 族：符号与 (1 - t) 同号
_ok5 = True
_msg5 = []
for _t in (0.4, 0.6, 0.85, 0.95, 1.05, 1.15, 1.3, 1.5):
    _d, _ = dWdt_32(_t)
    _msg5.append("t=%.2f: %+.6f" % (_t, _d))
    if _d * (1.0 - _t) <= 0.0:
        _ok5 = False
check("X5 3+2 族：dW/dt 的符号与 (1 - t) 同号（等权为极大）", _ok5, "；".join(_msg5))

# X7 4+1 族第二零点 t*（二分 80 次）
_lo, _hi = 1.0, 1.3
for _ in range(80):
    _mid = 0.5 * (_lo + _hi)
    if dWdt_41(_mid)[0] < 0.0:
        _lo = _mid
    else:
        _hi = _mid
_tstar = 0.5 * (_lo + _hi)
check("X7 4+1 族第二零点 t*（kappa_44 = kappa_41，二分 80 次）",
      abs(dWdt_41(_tstar)[0]) < 1e-12 and 1.0 < _tstar < 1.3,
      "t* = %.9f，dW/dt = %+.3e" % (_tstar, dWdt_41(_tstar)[0]))

# X6 4+1 族符号模式
_ok6 = True
_msg6 = []
for _t in (0.4, 0.6, 0.85, 0.95, 1.05, 1.09, 1.15, 1.3, 1.5):
    _d, _ = dWdt_41(_t)
    _msg6.append("t=%.2f: %+.6f" % (_t, _d))
    if _t < 1.0 and _d <= 0.0:
        _ok6 = False
    if 1.0 < _t < _tstar and _d >= 0.0:
        _ok6 = False
    if _t > _tstar and _d <= 0.0:
        _ok6 = False
check("X6 4+1 族：t<1 正、1<t<t* 负、t>t* 正（等权为局部极大，t* 为局部极小）",
      _ok6, "；".join(_msg6))

# X8 条件概率：Sheppard 闭式 vs 蒙特卡洛
_ok8 = True
_msg8 = []
T_blk = th32(0.85)
for (_c, _d) in ((2, 3), (0, 1), (2, 0)):
    _ell = math.sqrt(T_blk[_c][_c] + T_blk[_d][_d] - 2.0 * T_blk[_c][_d])
    _p = cond_kappa(T_blk, _c, _d) * math.sqrt(2.0 * math.pi) * _ell
    _pm = mc_p3(T_blk, _c, _d)
    _msg8.append("(%d,%d): 闭式 %.6f / 蒙特卡洛 %.6f" % (_c, _d, _p, _pm))
    if abs(_p - _pm) > 5e-3:
        _ok8 = False
check("X8 条件概率 P({c,d} 为最大的两个 | h_c = h_d)：Sheppard 闭式 vs 蒙特卡洛 200000 次",
      _ok8, "；".join(_msg8))

# X9 梯度分量在块内全等
_ok9 = True
_msg9 = []
for _t in (0.85, 1.3):
    _g, _ = grad_all(th32(_t))
    _c33 = [_g[(min(a_, b_), max(a_, b_))] for a_ in I3 for b_ in I3 if a_ != b_]
    _c32 = [_g[(min(a_, b_), max(a_, b_))] for a_ in I3 for b_ in I2]
    if (max(_c33) - min(_c33)) > 1e-12 or (max(_c32) - min(_c32)) > 1e-12:
        _ok9 = False
    _msg9.append("t=%.2f: 33 类极差 %.1e，32 类极差 %.1e"
                 % (_t, max(_c33) - min(_c33), max(_c32) - min(_c32)))
check("X9 梯度分量在块内全等（3+2 族）", _ok9, "；".join(_msg9))

# X10 族导数闭式与直接求和一致
_ok10 = True
_msg10 = []
for _t in (0.6, 0.85, 1.15, 1.3):
    _g, _k = grad_all(th32(_t))
    _direct = 3.0 * _g[(2, 3)] + 1.0 * _g[(0, 1)] - 4.0 * _g[(0, 2)]
    _closed = 5.0 * math.sqrt(2.0 * math.pi) * (_k[(2, 3)] - _k[(0, 2)])
    _g4, _k4 = grad_all(th41(_t))
    _direct4 = 6.0 * _g4[(0, 1)] - 6.0 * _g4[(0, 4)]
    _closed4 = 15.0 * math.sqrt(2.0 * math.pi) * (_k4[(0, 1)] - _k4[(0, 4)])
    if abs(_direct - _closed) > 1e-12 or abs(_direct4 - _closed4) > 1e-12:
        _ok10 = False
    _msg10.append("t=%.2f: 3+2 差 %.1e，4+1 差 %.1e"
                  % (_t, abs(_direct - _closed), abs(_direct4 - _closed4)))
check("X10 族导数闭式（3+2: 5 sqrt(2pi)(k33 - k32)；4+1: 15 sqrt(2pi)(k44 - k41)）与直接求和一致",
      _ok10, "；".join(_msg10))

print("")
print("=== Y 等权处的 Hessian 与权重单纯形上的边界极大 ===")

EDGES10 = [(a, b) for a in range(5) for b in range(a + 1, 5)]


def theta_vec(wv, n=5):
    T = [[0.0] * n for _ in range(n)]
    for (a, b), ww in zip(EDGES10, wv):
        T[a][a] += ww
        T[b][b] += ww
        T[a][b] -= ww
        T[b][a] -= ww
    return T


def grad_vec(wv):
    g, _ = grad_all(theta_vec(wv))
    return [g[e] for e in EDGES10]


def hess_grid(w0, h=1e-4):
    """H_ij = d g_i / d w_j，对精确梯度做中心差分。"""
    n = 10
    H = [[0.0] * n for _ in range(n)]
    for j in range(n):
        wp = list(w0)
        wm = list(w0)
        wp[j] += h
        wm[j] -= h
        gp = grad_vec(wp)
        gm = grad_vec(wm)
        for i in range(n):
            H[i][j] = (gp[i] - gm[i]) / (2.0 * h)
    return H


def jacobi_eig(H):
    n = len(H)
    A = [row[:] for row in H]
    V = [[1.0 if i == j else 0.0 for j in range(n)] for i in range(n)]
    for _ in range(100):
        off = sum(A[i][j] ** 2 for i in range(n) for j in range(i + 1, n))
        if off < 1e-30:
            break
        for p in range(n):
            for q in range(p + 1, n):
                if abs(A[p][q]) < 1e-18:
                    continue
                th = 0.5 * math.atan2(2.0 * A[p][q], A[q][q] - A[p][p])
                c = math.cos(th)
                s = math.sin(th)
                for k in range(n):
                    akp = A[k][p]
                    akq = A[k][q]
                    A[k][p] = c * akp - s * akq
                    A[k][q] = s * akp + c * akq
                for k in range(n):
                    apk = A[p][k]
                    aqk = A[q][k]
                    A[p][k] = c * apk - s * aqk
                    A[q][k] = s * apk + c * aqk
                for k in range(n):
                    vkp = V[k][p]
                    vkq = V[k][q]
                    V[k][p] = c * vkp - s * vkq
                    V[k][q] = s * vkp + c * vkq
    ev = [(A[i][i], [V[k][i] for k in range(n)]) for i in range(n)]
    ev.sort(key=lambda r: -r[0])
    return ev


def quad(H, v):
    """v^T H v（不归一化）。"""
    return sum(H[i][j] * v[i] * v[j] for i in range(10) for j in range(10))


def vsum_vec(wv):
    """顶点触边和 s_a = sum_{b != a} w_ab 的 10 维线性映射（返回 s 向量作用于 wv）。"""
    s = [0.0] * 5
    for (a, b), ww in zip(EDGES10, wv):
        s[a] += ww
        s[b] += ww
    return s


H_eq = hess_grid([1.0] * 10, 1e-4)
_asym = max(abs(H_eq[i][j] - H_eq[j][i]) for i in range(10) for j in range(10))
_ev_eq = jacobi_eig(H_eq)
_eval = [e[0] for e in _ev_eq]
# 聚类：四舍五入到 1e-6
_groups = {}
for val, vec in _ev_eq:
    key = round(val, 6)
    _groups.setdefault(key, []).append((val, vec))
_mults = sorted(len(v) for v in _groups.values())
check("Y1 等权处 Hessian：对称（max|H_ij - H_ji| < 1e-9），特征值重数为 1、4、5",
      _asym < 1e-9 and _mults == [1, 4, 5],
      "不对称 %.1e；重数 %s；特征值 %s"
      % (_asym, _mults, "，".join("%+.9f" % v for v in _eval)))

_lam_triv = min(_eval)
_ok2 = abs(_lam_triv + W_eq_closed / 40.0) < 1e-8 and max(_eval) < 0.0
check("Y2 三个特征值全负（严格局部极大），且最小者等于 -W/40（1/2 次齐次性的 Euler 推论）",
      _ok2,
      "最小 %+.9f 对 -W/40 %+.9f；最大 %+.9f"
      % (_lam_triv, -W_eq_closed / 40.0, max(_eval)))

# Y3 特征子空间归属：重数 1 的向量 ∝ 1；重数 4 落在 {y_ab = x_a + x_b, sum x = 0}；重数 5 落在 {触边和全零}
_ok3 = True
_msg3 = []
for key, grp in sorted(_groups.items(), key=lambda kv: len(kv[1])):
    for val, vec in grp:
        nn = math.sqrt(sum(x * x for x in vec))
        if len(grp) == 1:
            _dev = max(abs(vec[i] / nn - 1.0 / math.sqrt(10.0)) for i in range(10))
            _ok3 = _ok3 and _dev < 1e-9
            _msg3.append("重数 1: 对 1/sqrt(10) 的偏差 %.1e" % _dev)
        elif len(grp) == 4:
            s = vsum_vec(vec)
            x = [s[a] / 3.0 for a in range(5)]
            _dev = max(abs(vec[i] - (x[a] + x[b])) for i, (a, b) in enumerate(EDGES10))
            _ok3 = _ok3 and _dev < 1e-9 and abs(sum(x)) < 1e-9
            _msg3.append("重数 4: 对 x_a+x_b 形式的偏差 %.1e" % _dev)
        else:
            s = vsum_vec(vec)
            _dev = max(abs(t) for t in s)
            _ok3 = _ok3 and _dev < 1e-9
            _msg3.append("重数 5: 触边和的最大绝对值 %.1e" % _dev)
check("Y3 特征子空间 = S_5 在边空间上的分解 10 = 1 ⊕ 4 ⊕ 5（常数 ⊕ {x_a+x_b, sum x = 0} ⊕ {触边和全零}）",
      _ok3, "；".join(_msg3[:3]) + "（其余同类）")

# Y4 两族方向上的二次型与 X5/X6 的差分斜率一致
_v32 = [0.0] * 10
for i, (a, b) in enumerate(EDGES10):
    if a in I3 and b in I3:
        _v32[i] = 1.0
    elif a in I2 and b in I2:
        _v32[i] = 1.0
    else:
        _v32[i] = -4.0 / 6.0
_v41 = [0.0] * 10
for i, (a, b) in enumerate(EDGES10):
    _v41[i] = 1.0 if b != 4 else -1.5
_q32 = quad(H_eq, _v32)
_q41 = quad(H_eq, _v41)
_dd32 = (dWdt_32(1.05)[0] - dWdt_32(0.95)[0]) / 0.1
_dd41 = (dWdt_41(1.05)[0] - dWdt_41(0.95)[0]) / 0.1
check("Y4 两族方向上的二次型：3+2 给 -0.10619、4+1 给 -0.05504，与差分斜率一致",
      abs(_q32 + 0.106194) < 2e-4 and abs(_q41 + 0.055036) < 2e-3
      and abs(_dd32 - _q32) < 2e-3 and abs(_dd41 - _q41) < 2e-3,
      "3+2: 二次型 %+.6f / 斜率 %+.6f；4+1: 二次型 %+.6f / 斜率 %+.6f"
      % (_q32, _dd32, _q41, _dd41))

# Y5 S_5 协变性：H 与生成置换 (0 1) 对易
_perm = {0: 1, 1: 0, 2: 2, 3: 3, 4: 4}
_eidx = {e: i for i, e in enumerate(EDGES10)}
_pmap = [_eidx[(min(_perm[a], _perm[b]), max(_perm[a], _perm[b]))] for (a, b) in EDGES10]
_ok5 = all(abs(H_eq[i][j] - H_eq[_pmap[i]][_pmap[j]]) < 1e-9 for i in range(10) for j in range(10))
check("Y5 S_5 协变性：H 与边置换 (0 1) 对易（故各不可约块上为标量）", _ok5, "最大偏差 %.1e" % max(
    abs(H_eq[i][j] - H_eq[_pmap[i]][_pmap[j]]) for i in range(10) for j in range(10)))

# Y6 退化边界：三角形面（3 条边各 10/3）的均宽闭式 = 3 sqrt(5)
_W_tri = [0.0] * 10
for i, e in enumerate(EDGES10):
    if e in ((0, 1), (0, 2), (1, 2)):
        _W_tri[i] = 10.0 / 3.0
_T_tri = theta_vec(_W_tri)
_ell2_tri = [edge2_f(_T_tri, a, b) for (a, b) in ((0, 1), (0, 2), (1, 2))]
_W_tri_closed = math.sqrt(2.0 * math.pi) * math.sqrt(10.0) * mu_closed(3)
check("Y6 三角形面（三边各 10/3）：三对距离平方均为 20，W = sqrt(2 pi) sqrt(10) mu_3 = 3 sqrt(5)",
      max(abs(x - 20.0) for x in _ell2_tri) < 1e-12 and abs(_W_tri_closed - 3.0 * math.sqrt(5.0)) < 1e-12,
      "ℓ² = %.12f, %.12f, %.12f；W = %.9f 对 3sqrt5 = %.9f"
      % (_ell2_tri[0], _ell2_tri[1], _ell2_tri[2], _W_tri_closed, 3.0 * math.sqrt(5.0)))

# Y7 排序：3 sqrt5 > K4 面 > 等权 > 单边
_W_k4 = math.sqrt(2.0 * math.pi) * math.sqrt(20.0 / 3.0) * mu_closed(4)
_W_one = 2.0 * math.sqrt(10.0)
check("Y7 固定总权重下的排序：三角形面 3√5 > K4 面 > 等权 > 单边（故等权不是全局极大）",
      3.0 * math.sqrt(5.0) > _W_k4 > W_eq_closed > _W_one,
      "3√5=%.6f；K4=%.6f；等权=%.6f；单边=%.6f"
      % (3.0 * math.sqrt(5.0), _W_k4, W_eq_closed, _W_one))

# Y8 三角形面的 KKT 检验（配对蒙特卡洛差分）：把 eps 权重从三角形移到面外一条边，W 必降


def _lcg_xi(seed, nsample, m=10):
    rng = LCG(seed)
    return [[rng.norm() for _ in range(m)] for _ in range(nsample)]


def _mc_edge_mean(wv, xis):
    sw = [math.sqrt(max(x, 0.0)) for x in wv]
    tot = 0.0
    for xi in xis:
        h = [0.0] * 5
        for e, (a, b) in enumerate(EDGES10):
            t = sw[e] * xi[e]
            h[a] += t
            h[b] -= t
        tot += max(h)
    return tot / len(xis)


_xis = _lcg_xi(31415926, 60000)
_ok8 = True
_msg8 = []
_m0 = _mc_edge_mean(_W_tri, _xis)
for _eps in (0.05, 0.1):
    _w1 = [0.0] * 10
    for i, e in enumerate(EDGES10):
        _w1[i] = _W_tri[i] * (10.0 - _eps) / 10.0
    _w1[2] = _eps  # 边 (0,3)
    _d = math.sqrt(2.0 * math.pi) * (_mc_edge_mean(_w1, _xis) - _m0)
    _msg8.append("eps=%.2f: ΔW=%+.5f" % (_eps, _d))
    if _d >= 0.0:
        _ok8 = False
check("Y8 三角形面是 KKT 点：把 eps 权重从三角形移到面外边 (0,3)，W 下降（配对采样 60000）",
      _ok8, "；".join(_msg8))

print("")
print("核对项 %d，全部通过 %d，失败 %d" % (PASS + FAIL, PASS, FAIL))
if FAIL:
    print("失败项：")
