# -*- coding: utf-8 -*-
"""check_atg_weights_global.py

复跑 §4.9 命题 A16 的数值探索：在权重单纯形 {w >= 0, sum w = 10} 上，
穷举 10 条边的 1024 个子集（每个子集对应单纯形的一个面），在每个面上做
投影梯度上升（精确梯度：命题 A14 的 kappa 闭式；未选中的边取地板 1e-7），
用配对采样（CRN，同一样本比较各面）给出各面极大点的 W，
确认全局极大候选落在三角形面（3 条边各 10/3），W = 3 sqrt(5) ≈ 6.708204。

用法：python check_atg_weights_global.py   （约 1–2 分钟，只依赖标准库）
"""
import math

EDGES = [(a, b) for a in range(5) for b in range(a + 1, 5)]
FLOOR = 1e-7


def theta_w(w):
    T = [[0.0] * 5 for _ in range(5)]
    for (a, b), v in zip(EDGES, w):
        T[a][a] += v
        T[b][b] += v
        T[a][b] -= v
        T[b][a] -= v
    return T


def cond_kappa(T, c, d, n=5):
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


def grad_w(w):
    T = theta_w(w)
    kap = {}
    for (a, b) in EDGES:
        kap[(a, b)] = cond_kappa(T, a, b)
    g = []
    for (a, b) in EDGES:
        s = 4.0 * kap[(a, b)]
        for (c, d) in EDGES:
            if (c, d) != (a, b) and len({a, b} & {c, d}) == 1:
                s += kap[(c, d)]
        g.append((math.sqrt(2.0 * math.pi) / 2.0) * s)
    return g


def proj_floor(v, floor=FLOOR, s=10.0):
    lo, hi = min(v) - s - 1.0, max(v) + 1.0
    for _ in range(100):
        mid = 0.5 * (lo + hi)
        if sum(max(x - mid, floor) for x in v) > s:
            lo = mid
        else:
            hi = mid
    tau = 0.5 * (lo + hi)
    return [max(x - tau, floor) for x in v]


def ascent(w0, iters=200, lr=0.3):
    w = list(w0)
    for _ in range(iters):
        g = grad_w(w)
        w = proj_floor([w[i] + lr * g[i] for i in range(10)])
    return w


class LCG(object):
    def __init__(self, seed):
        self.s = seed % 2147483647

    def uni(self):
        self.s = (self.s * 48271) % 2147483647
        return self.s / 2147483647.0

    def norm(self):
        u1 = self.uni()
        while u1 <= 1e-12:
            u1 = self.uni()
        u2 = self.uni()
        return math.sqrt(-2.0 * math.log(u1)) * math.cos(2.0 * math.pi * u2)


if __name__ == "__main__":
    rng = LCG(12345)
    NS = 20000
    XIS = [[rng.norm() for _ in range(10)] for _ in range(NS)]

    def W_crn(w):
        sw = [math.sqrt(max(x, 0.0)) for x in w]
        tot = 0.0
        for xi in XIS:
            h0 = sw[0] * xi[0] + sw[1] * xi[1] + sw[2] * xi[2] + sw[3] * xi[3]
            h1 = -sw[0] * xi[0] + sw[4] * xi[4] + sw[5] * xi[5] + sw[6] * xi[6]
            h2 = -sw[1] * xi[1] - sw[4] * xi[4] + sw[7] * xi[7] + sw[8] * xi[8]
            h3 = -sw[2] * xi[2] - sw[5] * xi[5] - sw[7] * xi[7] + sw[9] * xi[9]
            h4 = -sw[3] * xi[3] - sw[6] * xi[6] - sw[8] * xi[8] - sw[9] * xi[9]
            tot += max(h0, h1, h2, h3, h4)
        return math.sqrt(2.0 * math.pi) * tot / NS

    res = []
    for mask in range(1, 1024):
        k = bin(mask).count("1")
        w0 = [10.0 / k if (mask >> i) & 1 else FLOOR for i in range(10)]
        tot = sum(w0)
        w0 = [x * 10.0 / tot for x in w0]
        wf = ascent(w0)
        res.append((W_crn(wf), mask, wf))
    res.sort(reverse=True, key=lambda t: t[0])

    tri_sets = [frozenset([(0, 1), (0, 2), (1, 2)]), frozenset([(0, 1), (0, 3), (1, 3)]),
                frozenset([(0, 1), (0, 4), (1, 4)]), frozenset([(0, 2), (0, 3), (2, 3)]),
                frozenset([(0, 2), (0, 4), (2, 4)]), frozenset([(0, 3), (0, 4), (3, 4)]),
                frozenset([(1, 2), (1, 3), (2, 3)]), frozenset([(1, 2), (1, 4), (2, 4)]),
                frozenset([(1, 3), (1, 4), (3, 4)]), frozenset([(2, 3), (2, 4), (3, 4)])]

    print("top 10 面：")
    ok_top = True
    for val, mask, wf in res[:10]:
        act = frozenset(EDGES[i] for i in range(10) if wf[i] > 1e-3)
        is_tri = act in tri_sets
        ok_top = ok_top and is_tri
        print("  W_CRN=%.5f  mask=%04d 支撑=%s  %s" % (val, mask, sorted(act), "三角形面" if is_tri else "非三角形"))
    print("等权 W_CRN = %.5f（闭式 6.518406），K4 面 = 6.662206，三角形面 3sqrt5 = %.6f"
          % (W_crn([1.0] * 10), 3.0 * math.sqrt(5.0)))
    if ok_top:
        print("[通过] 1024 个面受限上升的 top 10 全为三角形面（等权 10/3）")
    else:
        print("[失败] top 10 中出现非三角形面")