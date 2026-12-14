"""节点弦稿对照：数值复核（纯标准库）。

用法：
    python "10 探索/CQM第一性/cqm_nodestring_checks.py"

只复核代数、级数与线性代数障碍，不产生任何物理结论。
对应文档：10 探索/CQM第一性/CQM_探索_节点弦及其差异动力学.md 附录 A。

输出按正文引用范围裁剪：旧 M2 的作废表、两尾高斯对照表与正文已列的重复表不再打印。
"""

import math

EULER = 0.5772156649015329


def xi_ratio():
    """xi'(1)/xi(1) = 1 + gamma/2 - ln(4 pi)/2。"""
    return 1.0 + EULER / 2.0 - 0.5 * math.log(4.0 * math.pi)


def zero_sum():
    """sum_rho 1/(rho(1-rho)) = 2 + gamma - ln(4 pi)（无条件下）。"""
    return 2.0 + EULER - math.log(4.0 * math.pi)


def zeta_partial(s, n_max):
    return sum(k ** (-s) for k in range(1, n_max + 1))


def zeta_tail(s, n_max):
    """Euler-Maclaurin 尾：sum_{k>N} k^{-s}。"""
    return n_max ** (1.0 - s) / (s - 1.0) + 0.5 * n_max ** (-s)


def log_zeta_tail(s, n_max):
    """sum_{k>N} ln k / k^s 的积分尾。"""
    u = math.log(n_max)
    return n_max ** (1.0 - s) * (u / (s - 1.0) + 1.0 / (s - 1.0) ** 2) \
        + 0.5 * u * n_max ** (-s)


def zeta(s, n_max=200_000):
    return zeta_partial(s, n_max) + zeta_tail(s, n_max)


def minus_dlog_zeta(s, n_max=200_000):
    num = sum(math.log(k) * k ** (-s) for k in range(1, n_max + 1))
    num += log_zeta_tail(s, n_max)
    return num / zeta(s, n_max)


def p_abs_gt_one(s, n_max=200_000):
    """P(F/f0 > 2) = P(n >= 3) = zeta(s,3)/zeta(s)，基态零点口径。"""
    z = zeta(s, n_max)
    return (z - 1.0 - 2.0 ** (-s)) / z


def gauss_one_sided(sigma):
    """同方差高斯单侧尾 P(a > 1) = 0.5 * erfc(1/(sigma*sqrt(2)))。"""
    return 0.5 * math.erfc(1.0 / (sigma * math.sqrt(2.0)))


def proliferation_table():
    """§5.7 表 2：每周期增殖概率 p、指数底数的对数 gamma、以及整胞腔折算。"""
    rows = []
    for s in (1.5, 2.0, 2.5, 3.0, 4.0):
        p = p_abs_gt_one(s)
        g = math.log1p(p)
        rows.append((s, p, g, g / 10.0, 1.0 / p))
    return rows


def simplex_growth(max_s=10):
    """§5.8 命题 4：4-单形共享一个三角面邻接时的复形增量。

    单形数 S、顶点 V=2S+3、边 E=7S+3、环秩 beta1=5S+1；beta1/V -> 5/2。
    """
    rows = []
    for s in range(1, max_s + 1):
        v = 2 * s + 3
        e = 7 * s + 3
        b = e - v + 1
        rows.append((s, v, e, b, b / float(v)))
    return rows


def simplex_incidence():
    """§5.8：邻接维数不同时的每步增量（共享面／边／顶点）。"""
    rows = []
    for name, shared_v, shared_e in (("2-face", 3, 3), ("1-edge", 2, 1),
                                     ("0-vertex", 1, 0)):
        dv = 5 - shared_v
        de = 10 - shared_e
        db = de - dv
        rows.append((name, dv, de, db, db / float(dv)))
    return rows


def simplex_union_check():
    """§5.8：直接构造两个 4-单形的并，核验 V=7, E=17, beta1=11。"""
    def simplex(vs):
        vs = list(vs)
        edges = {frozenset((a, b)) for i, a in enumerate(vs)
                 for b in vs[i + 1:]}
        return set(vs), edges

    v1, e1 = simplex(range(5))            # {0,1,2,3,4}
    v2, e2 = simplex([0, 1, 2, 5, 6])     # 共享三角面 {0,1,2}
    v = v1 | v2
    e = e1 | e2
    return len(v), len(e), len(e) - len(v) + 1


def quotient_growth(m=1, b=1, r=0, max_s=8):
    """§5.8 命题 4'：顶点团含 m 节点、边束含 b 边、团内多余边 r。

    N = 2mS + 3m，beta1 = 5r + 10b - 4 + (S-1)(2r + 7b - 2)。
    极限 beta1/N -> (2r + 7b - 2) / (2m)。
    """
    rows = []
    for s in range(1, max_s + 1):
        n = 2 * m * s + 3 * m
        beta = 5 * r + 10 * b - 4 + (s - 1) * (2 * r + 7 * b - 2)
        rows.append((s, n, beta, beta / float(n)))
    return rows


def subdivision_check(ell=10):
    """§5.8 读法 R3：K5 的每条边细分成长度 ell 的路径，beta1 不变。"""
    v = 5 + 10 * (ell - 1)
    e = 10 * ell
    return v, e, e - v + 1


def rooted_extra_edges(n=7, extra=3):
    """§5.7/§5.8 命题 3'：从单根出发、母边成树，beta1 等于额外边数。"""
    e = (n - 1) + extra
    return n, e, e - n + 1


def k5_subdivision(s=0):
    """K5 细分：5 个分支点 + s 个细分点；V=5+s、E=10+s、beta1=6、m=C(V,2)-E。"""
    v = 5 + s
    e = 10 + s
    b1 = e - v + 1
    m = v * (v - 1) // 2 - e
    return v, e, b1, m


def critical_p(eps):
    """增殖-平均化竞争的临界增殖率 p_c = ln(1/(1-eps))/ln2。"""
    return math.log(1.0 / (1.0 - eps)) / math.log(2.0)


def spectral_decay(n0=2, eps=0.1, kmax=10**6):
    """平均化乘性收缩 n->(1-eps)n，投影到最近档位；落到 n=1 即消亡。"""
    f = math.log(n0)
    k = 0
    while f >= 0.5 * math.log(2.0) and k < kmax:
        f *= (1.0 - eps)
        k += 1
    return k


def spectral_prob(s=2.0):
    """ζ 权：P(n=1)、P(n<=2)、P(n>=3)=p(s)。"""
    z = zeta(s)
    p1 = 1.0 / z
    p2 = (1.0 + 2.0 ** (-s)) / z
    return p1, p2, 1.0 - p2


def spectral_survival(s=2.0, eps=0.1, k=10, nmax=60):
    """谱权加权：k 步后仍停在 n>=2（未落到基准档）的权重和。"""
    z = zeta(s)
    total = 0.0
    for n in range(2, nmax + 1):
        w = n ** (-s) / z
        if k < spectral_decay(n, eps):
            total += w
    return total


def mean_decay(u0, lam_avg, lam_diff):
    """危机化之后平均量按率差线性下行：返回 (余额耗尽时标 t_c, u(t) 的斜率)。

    t_c = u0 / (lam_avg - lam_diff)，只在 lam_avg > lam_diff（危机化）时有限。
    """
    d = lam_avg - lam_diff
    if d <= 0.0:
        return float("inf"), 0.0
    return u0 / d, -d


def promotion_vtau(theta, tau0=1.0, dt_step=1.0):
    """提升：外部时对内禀计数步的步长 dt_step=dt/dk 给出 v_tau = theta*tau0/dt_step。"""
    return theta * tau0 / dt_step


def promotion_baseline_step(tau0=1.0):
    """基准对齐（归一化恒等式）：theta=1 <=> v_tau=1 要求 dt_step=tau0。"""
    return tau0


def promotion_lossy_example(tau0=1.0):
    """有损反例：不同 (theta, dt_step) 给出同一 v_tau。返回 [(theta, dt_step, v_tau), ...]。"""
    cases = [(1.0, 1.0), (2.0, 2.0), (0.5, 0.5)]
    return [(th, dt, promotion_vtau(th, tau0, dt)) for th, dt in cases]


def doubled_floor_weight(s=2.0):
    """增殖 n->2n 后最低可达档的权重（不重新归一）：2^-s/zeta(s)。归一后形状不变。"""
    return 2.0 ** (-s) / zeta(s)


def p1_after_steps(s=2.0, t=1, nmax=80):
    """降档链：每步 n->n-1、n=1 吸收，t 步后 P(n=1)=sum_{n<=t+1} P_s(n)。"""
    z = zeta(s)
    return sum(n ** (-s) / z for n in range(1, min(t + 1, nmax) + 1))


def eps_from_beta1(b1, kappa=0.1):
    """平均化能力正比于环秩：eps = kappa * beta1。"""
    return kappa * b1


def log2_zeta_tail(s, n_max):
    """sum_{k>N} (ln k)^2 / k^s 的积分尾（分部积分两次）。"""
    u = math.log(n_max)
    d = s - 1.0
    return n_max ** (1.0 - s) * (u * u / d + 2.0 * u / (d * d) + 2.0 / (d ** 3)) \
        + 0.5 * u * u * n_max ** (-s)


def spectral_energy_moments(s=2.0, nmax=200000):
    """谱能量 E=log n 的均值与方差；Var = (log zeta)''（逆温度 s 的涨落）。

    m1、m2 均补上积分尾：否则 s 小时与 minus_dlog_zeta（同一量的 -zeta'/zeta）不一致。
    """
    z = zeta(s, nmax)
    m1 = 0.0
    m2 = 0.0
    for n in range(1, nmax + 1):
        w = n ** (-s) / z
        e = math.log(n)
        m1 += w * e
        m2 += w * e * e
    m1 += log_zeta_tail(s, nmax) / z
    m2 += log2_zeta_tail(s, nmax) / z
    return m1, m2 - m1 * m1


def p_static_base(s=2.0, nmax=200000):
    """静态基准口径：阈值落点 E_n > 2，即 n>=8；p = 1 - sum_{n<=7} P_s(n)。"""
    z = zeta(s, nmax)
    tail = sum(n ** (-s) for n in range(1, 8)) / z
    return 1.0 - tail


def first_loop_two_step(R=1.0):
    """§5.9：两次增殖的精确首环概率（d=2、方向均匀、步长 1）。

    单事件 p = P(|u1 - u2| < R) = 2/pi * asin(R/2)，R in [0,2]；
    第二步两个新节点的方向独立，故 P2 = 1 - (1 - p)^2。
    """
    if R <= 0:
        p = 0.0
    elif R >= 2:
        p = 1.0
    else:
        p = 2.0 / math.pi * math.asin(R / 2.0)
    return p, 1.0 - (1.0 - p) ** 2


def first_loop_mc(R=1.0, K=8, trials=1000, seed=20261214):
    """§5.9：P-b 分支随机游走（d=2）的首环步数蒙特卡洛。"""
    import random
    rng = random.Random(seed)

    def cell(x, y):
        return (int(math.floor(x / R)), int(math.floor(y / R)))

    out = []
    for _ in range(trials):
        pts = [(0.0, 0.0)]
        grid = {cell(0.0, 0.0): [0]}
        hit_step = None
        for step in range(1, K + 1):
            new = []
            for (x, y) in pts:
                th = rng.uniform(0.0, 2.0 * math.pi)
                new.append((x + math.cos(th), y + math.sin(th)))
            found = False
            for j, (nx, ny) in enumerate(new):
                cx, cy = cell(nx, ny)
                for dx in (-1, 0, 1):
                    if found:
                        break
                    for dy in (-1, 0, 1):
                        if found:
                            break
                        for i in grid.get((cx + dx, cy + dy), ()):
                            if i == j:
                                continue
                            ox, oy = pts[i]
                            if (nx - ox) ** 2 + (ny - oy) ** 2 < R * R:
                                found = True
                                break
            base = len(pts)
            for j, (nx, ny) in enumerate(new):
                pts.append((nx, ny))
                grid.setdefault(cell(nx, ny), []).append(base + j)
            if found:
                hit_step = step
                break
        out.append(hit_step)
    return out


def first_loop_cum(hits, K):
    n = float(len(hits))
    c = 0
    cum = []
    for k in range(1, K + 1):
        c += sum(1 for h in hits if h == k)
        cum.append(c / n)
    never = sum(1 for h in hits if h is None) / n
    return cum, never


def density_dependent_growth(n0=1.0, rho=1.0, steps=(0, 10, 50, 100)):
    """§5.7 命题 2：p(N) = rho/N^alpha 时的期望上界。"""
    rows = []
    for alpha in (1.0, 0.5):
        for k in steps:
            bound = (n0 ** alpha + alpha * rho * k) ** (1.0 / alpha)
            rows.append((alpha, k, bound))
    return rows


def affine_relative_residual(m):
    """[L,N] = lam*N，N = diag(1..M)。

    对角上 [L,N]_{jj} = 0，右端 lam*n_j != 0，故最小二乘的相对残差恒为 1，
    与 M 无关；非对角可通过 L_{jk} = lam*n_j/(n_k-n_j) 精确满足。
    """
    ns = [float(k) for k in range(1, m + 1)]
    diag = sum((n) ** 2 for n in ns)
    total = sum((n) ** 2 for n in ns)
    return math.sqrt(diag / total)


def _matmul(a, b):
    return [[sum(a[i][p] * b[p][j] for p in range(len(b)))
             for j in range(len(b[0]))] for i in range(len(a))]


def _dag(a):
    return [[a[j][i].conjugate() for j in range(len(a))]
            for i in range(len(a[0]))]


def _sub(a, b):
    return [[a[i][j] - b[i][j] for j in range(len(a[0]))] for i in range(len(a))]


def _add(a, b):
    return [[a[i][j] + b[i][j] for j in range(len(a[0]))] for i in range(len(a))]


def _scale(a, c):
    return [[c * x for x in row] for row in a]


def _norm(a):
    return math.sqrt(sum(abs(x) ** 2 for row in a for x in row))


def _zero(n):
    return [[0j] * n for _ in range(n)]


def dichotomy_checks(m=6):
    """D/S dichotomy checks (finite matrices, pure stdlib).

    D side: clock-shift pair, [L,F] = ic is impossible, exponentiated
    relation U V = omega V U is exact.
    S side: truncated shift, [N,U] = U is exact, U*NU = N+1 - (m+1) P_top.
    """
    u = _zero(m)
    for k in range(m - 1):
        u[k + 1][k] = 1.0
    n = [[float(i + 1) if i == j else 0.0 for j in range(m)] for i in range(m)]
    comm = _sub(_sub(_matmul(n, u), _matmul(u, n)), u)
    utnu = _matmul(_matmul(_dag(u), n), u)
    np1 = [[float(i + 2) if i == j else 0.0 for j in range(m)]
           for i in range(m)]
    ptop = _zero(m)
    ptop[m - 1][m - 1] = 1.0
    defect = _add(_sub(utnu, np1), _scale(ptop, m + 1))

    omega = complex(math.cos(2.0 * math.pi / m), math.sin(2.0 * math.pi / m))
    uc = [[omega ** i if i == j else 0j for j in range(m)] for i in range(m)]
    vc = _zero(m)
    for k in range(m):
        vc[(k + 1) % m][k] = 1.0
    clock_res = _norm(_sub(_matmul(uc, vc), _scale(_matmul(vc, uc), omega)))
    comm_norm = _norm(_sub(_matmul(uc, vc), _matmul(vc, uc)))

    x0, h = 0.3, 1e-6
    f = lambda t: math.exp(-t * t / 2.0)
    df = lambda t: (f(t + h) - f(t - h)) / (2.0 * h)
    lhs = 1j * ((math.exp(x0 + h) * f(x0 + h) - math.exp(x0 - h) * f(x0 - h))
                / (2.0 * h)) - math.exp(x0) * (1j * df(x0))
    dil_res = abs(lhs - 1j * math.exp(x0) * f(x0))

    dil_ls = math.sqrt(sum(float(k) ** 2 for k in range(1, m + 1)))
    can_ls = math.sqrt(float(m))

    return {
        "m": m,
        "shift_comm": _norm(comm),
        "shift_defect": _norm(defect),
        "clock_res": clock_res,
        "clock_frob": comm_norm,
        "clock_op": abs(omega - 1.0),
        "dil_point": dil_res,
        "dil_ls": dil_ls,
        "can_ls": can_ls,
    }


def main():
    x = xi_ratio()
    print("xi'(1)/xi(1)                = %.15f" % x)
    print("2 + gamma - ln(4 pi)        = %.15f" % zero_sum())
    print("2 * xi'(1)/xi(1)            = %.15f" % (2.0 * x))
    print()

    print("表 1 复核（<E> = <log(F/f0)> = -zeta'/zeta，P = P(F/f0 > 2) = P(n>=3)，末列为同方差高斯单侧尾）：")
    for s in (1.5, 2.0, 2.5, 3.0, 4.0):
        v = _var_of(s)
        print("  s = %.1f   <E> = %.5f   Var = %.5f   P = %.5f   gauss1 = %.5f"
              % (s, minus_dlog_zeta(s), v, p_abs_gt_one(s),
                 gauss_one_sided(math.sqrt(v))))
    print()

    print("膨胀型有限维障碍（λ=1，相对残差，按 N = diag(1..M)）：")
    for m in (2, 4, 8):
        print("  M = %d   relative residual = %.6f"
              % (m, affine_relative_residual(m)))
    print()
    print("说明：对角方程 0 = lam*n_j 对 n_j = 1..M 全部违例，")
    print("      相对残差恒为 1，不随 M 减小；故膨胀型无精确解。")
    print()

    d = dichotomy_checks(6)
    print("D/S dichotomy checks (M = %d):" % d["m"])
    print("  S: ||[N,U]-U||_F              = %.3e" % d["shift_comm"])
    print("  S: ||U*NU-(N+1)+(M+1) P_top||_F = %.3e" % d["shift_defect"])
    print("  D: ||UV - omega VU||_F        = %.3e" % d["clock_res"])
    print("  D: ||[U,V]||_F, ||[U,V]||_op  = %.6f, %.6f"
          % (d["clock_frob"], d["clock_op"]))
    print("  D: |[L,N]f - iNf| (pointwise) = %.3e" % d["dil_point"])
    print("  D/S: min_L ||[L,N]-N||_F      = %.6f (dilation, relative 1)"
          % d["dil_ls"])
    print("  D/S: min_L ||[L,F]-iI||_F     = %.6f (canonical, relative 1)"
          % d["can_ls"])
    print("说明：移位型在有限维精确；膨胀型对离散 N 无解；")
    print("      D 的对易子下界由 2 sin(pi/M) ~ 2 pi/M 给出。")
    print()

    print("表 2 复核（p = P(F/f0>2) = P(n>=3)，gamma = ln(1+p)）：")
    print("     s      p          gamma      gamma/10   1/p")
    for s, p, g, g10, inv in proliferation_table():
        print("  %4.1f  %.6f  %.6f  %.6f  %8.4f" % (s, p, g, g10, inv))
    print()

    print("单纯形增殖（共享一个三角面，端点两行）：")
    rows = simplex_growth()
    for s, v, e, b, r in [rows[0], rows[-1]]:
        print("  S=%2d  V=%3d  E=%3d  beta1=%3d  beta1/V=%.4f"
              % (s, v, e, b, r))
    print()

    print("邻接维数与每步增量：")
    print("  shared      dV    dE  dbeta1  dbeta1/dV")
    for name, dv, de, db, r in simplex_incidence():
        print("  %-9s  %3d   %3d  %5d    %.3f" % (name, dv, de, db, r))
    v, e, b = simplex_union_check()
    print("  并复形实测：V=%d, E=%d, beta1=%d（对照 7/17/11）" % (v, e, b))
    print()

    print("商图分解 beta1/N 极限（命题 4'，纯图论练习）：")
    for m, b, r in ((1, 1, 0), (10, 1, 0), (10, 10, 0), (3, 1, 1)):
        rows = quotient_growth(m, b, r, max_s=8)
        limit = (2 * r + 7 * b - 2) / float(2 * m)
        print("  (m,b,r)=(%2d,%2d,%d) -> %.3f" % (m, b, r, limit))
    v, e, b1 = subdivision_check(10)
    print("  纯细分 ell=10：V=%d, E=%d, beta1=%d（细分不改变环秩）"
          % (v, e, b1))
    n, e, b1 = rooted_extra_edges(7, 3)
    print("  单根+额外边：N=%d, E=%d（主动边%d+额外%d）, beta1=%d（=额外边数）"
          % (n, e, n - 1, e - n + 1, b1))
    print()

    print("相变 I 前驱（§5.8.1）：K5 细分")
    print("  s    V    E  beta1    m")
    for s in range(5):
        v, e, b1, m = k5_subdivision(s)
        print("  %d   %2d   %2d    %d   %3d" % (s, v, e, b1, m))
    print()

    print("谱端点消亡（§5.8.2，构造）：平均化乘性收缩")
    print("  eps    p_c")
    for eps in (0.05, 0.10, 0.20, 0.30):
        print("  %.2f  %.4f" % (eps, critical_p(eps)))
    print("  消亡步数 eps=0.1：N=2,3,4,5,10 -> " +
          ", ".join(str(spectral_decay(n, 0.1)) for n in (2, 3, 4, 5, 10)))
    print("  谱权加权存活（s=2, eps=0.1）：k=0,5,10,20 -> " +
          ", ".join("%.4f" % spectral_survival(2.0, 0.1, k)
                    for k in (0, 5, 10, 20)))
    print()

    print("M2（危机化在前，平均量下降在后；取 r=1）：u(t)=u0-(lam_avg-lam_diff)t")
    print("  u0    lam_diff  lam_avg   t_c=u0/(lam_avg-lam_diff)")
    for u0, ld, la in ((1.0, 0.20, 0.30), (1.0, 0.24, 0.30),
                       (1.0, 0.24, 0.32), (1.0, 0.30, 0.30)):
        tc, slope = mean_decay(u0, la, ld)
        print("  %.2f    %.2f      %.2f     %s" %
              (u0, ld, la,
               "inf（未危机化）" if tc == float("inf") else "%.2f" % tc))
    print()

    print("降档链（§5.8.2，构造）：P(n=1,t)=sum_{n<=t+1} P_s(n)，s=2")
    print("  t    P(n=1,t)")
    for t in (0, 1, 2, 3, 5, 10):
        print("  %2d   %.4f" % (t, p1_after_steps(2.0, t)))
    print()

    print("平均化以 beta1 为前提（§5.8.2，构造，kappa=0.1）：eps=kappa*beta1")
    print("  beta1    eps     p_c")
    for b1 in range(1, 7):
        e = eps_from_beta1(b1)
        print("    %d   %.2f   %.4f"
              % (b1, e, critical_p(e) if e < 1.0 else float("inf")))
    print()

    print("谱的基态论证（§5.8.2）：E=log n、逆温度 s")
    print("     s   <E>      Var(E)   P(n=1)   p(基态零点, n>=3)  p(静态基准, n>=8)")
    for s in (1.5, 2.0, 2.5, 3.0):
        m1, v = spectral_energy_moments(s)
        p1, _, p3 = spectral_prob(s)
        print("  %.1f  %.4f   %.4f   %.4f   %.4f      %.4f"
              % (s, m1, v, p1, p3, p_static_base(s)))
    print()

    print("首环概率（§5.9，d=2、方向均匀、步长 1）：")
    for R in (0.5, 1.0, 1.4142, 1.8):
        p, p2 = first_loop_two_step(R)
        print("  R=%.4f 解析：p=%.4f, P2=1-(1-p)^2=%.4f" % (R, p, p2))
    K = 8
    for R in (0.5, 1.0, 1.4142, 1.8):
        hits = first_loop_mc(R, K=K, trials=1000)
        cum, never = first_loop_cum(hits, K)
        print("  MC R=%.4f：P(<=k)= %s ; never=%.3f"
              % (R, " ".join("%.3f" % x for x in cum), never))
    print()

    print("密度依赖的期望上界 E[N_k]（N0=1, rho=1）：")
    print("  alpha    k      bound")
    for alpha, k, bound in density_dependent_growth():
        print("  %.1f  %5d  %10.3f" % (alpha, k, bound))
    print()

    print("提升（§6.6，构造）：v_tau = theta*tau0/dt_step，dt_step=dt/dk")
    print("  tau0   dt_step   v_tau(theta=1)   基准对齐(dt_step=tau0)?")
    for tau0, dt in ((1.0, 0.5), (1.0, 1.0), (1.0, 2.0), (2.0, 2.0)):
        v = promotion_vtau(1.0, tau0, dt)
        print("  %.2f   %.2f      %.4f          %s"
              % (tau0, dt, v, "是" if abs(dt - tau0) < 1e-12 else "否"))
    print()

    print("换参保差（逐点可逆）：d_v_tau = tau0*d_theta/dt_step")
    print("  d_theta  dt_step   d_v_tau")
    for dth, dt in ((0.10, 1.0), (0.10, 0.5), (0.10, 2.0)):
        print("  %.2f     %.2f      %.6f"
              % (dth, dt, promotion_vtau(dth, 1.0, dt)))
    print()

    print("有损反例（同一 v_tau，不同 theta 与 dt_step）：")
    for th, dt, v in promotion_lossy_example():
        print("  (theta=%.1f, dt_step=%.1f) -> v_tau=%.6f" % (th, dt, v))
    print()

    print("判据层（同一坐标 u=log n 上的两个漂移率，r=1 即每步一次平均化事件）：lam_diff=p*log2，lam_avg=log(1/(1-eps))")
    print("  p     eps    lam_diff  lam_avg   g=ld-la   p_c     判据")
    for p, eps in ((0.05, 0.10), (0.10, 0.10), (0.15, 0.10),
                    (0.20, 0.10), (0.30, 0.10), (0.40, 0.10),
                    (0.03, 0.05), (0.10, 0.05), (0.16, 0.05)):
        ld = p * math.log(2.0)
        la = math.log(1.0 / (1.0 - eps))
        pc = critical_p(eps)
        print("  %.2f  %.2f   %.4f    %.4f   %+.4f   %.4f  %s"
              % (p, eps, ld, la, ld - la, pc,
                 "危机化（平均化占优）" if ld < la else "未危机化（增殖占优）"))
    print()

    print("P(n=1) 的两端点情形（§5.8.2，构造；均在 ζ 权族内）：")
    print("  s     平均化端（降档链 t=0,1,2,3,5,10）        增殖端(n->2n)：基准档 / 最低可达档(不归一)")
    for s in (1.5, 2.0, 2.5, 3.0):
        chain = " ".join("%.4f" % p1_after_steps(s, t) for t in (0, 1, 2, 3, 5, 10))
        print("  %.1f   %s     0.0000 / %.4f"
              % (s, chain, doubled_floor_weight(s)))


def _var_of(s, n_max=200_000):
    """Var(E) = (log zeta)''(s)；与 spectral_energy_moments 同源（含积分尾）。"""
    return spectral_energy_moments(s, n_max)[1]


if __name__ == "__main__":
    main()
