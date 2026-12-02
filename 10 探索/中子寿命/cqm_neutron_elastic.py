"""CQM 中子寿命：正定边长弹簧模型下的声子谱与 FG 方差权重。

单铰链 Regge Hessian 非正定（6 负模），不能当稳定声子谱。
这里取最小正定完成：
    E_el = (1/2) sum_{i<j} (L_ij - L0_ij)^2
其 Hessian K 正半定；10 个零模（4 平移 + 6 转动），10 个正模。
再用 §3.8 的 c_{v,i} = d(delta_v)/dX_i 投影：
    |v_k(v)|^2 = |sum_i c_{v,i} . epsilon_{k,i}|^2
    A_k = (hbar omega_k / E_bind) |v_k(v)|^2
绝对标度 M、E_bind 未定；报告谱形与无量纲权重。

运行：
    python "10 探索/中子寿命/cqm_neutron_elastic.py"
"""

import math
import numpy as np

EPS0 = 0.0012
DELTA = 1.0 - EPS0

B = np.array([
    [4.0 / 5.0, 3.0 / 5.0, 2.0 / 5.0, 1.0 / 5.0],
    [-1.0 / 5.0, 3.0 / 5.0, 2.0 / 5.0, 1.0 / 5.0],
    [-1.0 / 5.0, -2.0 / 5.0, 2.0 / 5.0, 1.0 / 5.0],
    [-1.0 / 5.0, -2.0 / 5.0, -3.0 / 5.0, 1.0 / 5.0],
    [-1.0 / 5.0, -2.0 / 5.0, -3.0 / 5.0, -4.0 / 5.0],
])


def D_matrix(delta):
    return np.array([
        [2.0, -1.0, 0.0, 0.0],
        [-1.0, 2.0, -1.0, 0.0],
        [0.0, -1.0, 2.0, -delta],
        [0.0, 0.0, -delta, 2.0],
    ])


def gram_weights(delta):
    return B @ D_matrix(delta) @ B.T


def vertices_from_gram(G):
    H = np.zeros((4, 4))
    for i in range(4):
        for j in range(4):
            H[i, j] = G[i, j] - G[i, 4] - G[4, j] + G[4, 4]
    L = np.linalg.cholesky(H + 1e-15 * np.eye(4))
    X = np.zeros((5, 4))
    X[:4, :] = L
    return X


def edge_lengths(X):
    return np.array([[np.linalg.norm(X[i] - X[j]) for j in range(5)] for i in range(5)])


def vertex_deficit(X, v):
    L = edge_lengths(X)
    others = [x for x in range(5) if x != v]
    total = 0.0
    for ia in range(4):
        for ib in range(ia + 1, 4):
            a, b = others[ia], others[ib]
            cos_t = (L[v, a] ** 2 + L[v, b] ** 2 - L[a, b] ** 2) / (
                2.0 * L[v, a] * L[v, b]
            )
            cos_t = max(-1.0, min(1.0, cos_t))
            total += math.acos(cos_t)
    return 2.0 * math.pi - total


def flatten(X):
    return X.reshape(-1)


def unflatten(x):
    return x.reshape(5, 4)


def elastic_energy(X, L0):
    L = edge_lengths(X)
    e = 0.0
    for i in range(5):
        for j in range(i + 1, 5):
            e += 0.5 * (L[i, j] - L0[i, j]) ** 2
    return e


def hessian(func, X, eps=1e-4):
    x0 = flatten(X)
    n = x0.size
    K = np.zeros((n, n))
    for i in range(n):
        for j in range(i, n):
            ei = np.zeros(n); ei[i] = eps
            ej = np.zeros(n); ej[j] = eps
            fp = func(unflatten(x0 + ei + ej))
            fm = func(unflatten(x0 + ei - ej))
            mp = func(unflatten(x0 - ei + ej))
            mm = func(unflatten(x0 - ei - ej))
            K[i, j] = (fp - fm - mp + mm) / (4.0 * eps * eps)
            K[j, i] = K[i, j]
    return K


def gradient(func, X, eps=1e-5):
    x0 = flatten(X)
    n = x0.size
    g = np.zeros(n)
    for i in range(n):
        ei = np.zeros(n); ei[i] = eps
        g[i] = (func(unflatten(x0 + ei)) - func(unflatten(x0 - ei))) / (2.0 * eps)
    return g


def main():
    G = gram_weights(DELTA)
    X = vertices_from_gram(G)
    L0 = edge_lengths(X)

    print("=== 正定边长弹簧模型 ===")
    print(f"delta = {DELTA:.4f}")
    print(f"E_el(X0) = {elastic_energy(X, L0):.3e}")
    print()

    K = hessian(lambda Y: elastic_energy(Y, L0), X, eps=1e-4)
    w, V = np.linalg.eigh(K)
    idx = np.argsort(w)
    w = w[idx]
    V = V[:, idx]
    scale = max(abs(w[-1]), 1e-30)
    zero = np.abs(w) < 1e-6 * scale
    print("=== 弹簧 Hessian 本征值（升序） ===")
    for n, val in enumerate(w):
        print(f"  lambda_{n:02d} = {val:+.9e}")
    print(f"零模数 = {int(np.sum(zero))}, 正模数 = {int(np.sum(~zero))}")
    print()

    c = gradient(lambda Y: vertex_deficit(Y, 4), X, eps=1e-5)
    print(f"||c(v5)|| = {np.linalg.norm(c):.9e}")
    print(f"delta_v5 = {vertex_deficit(X, 4):+.9e} rad")
    print()

    print("=== 正模上的 FG 方差权重（M=1, hbar=1, E_bind=1） ===")
    print("  k   lambda_k        omega_k       |v_k|^2       omega*|v_k|^2")
    total_v2 = 0.0
    total_w = 0.0
    rows = []
    for n in range(20):
        if zero[n]:
            continue
        lam = w[n]
        omega = math.sqrt(max(0.0, lam))
        ck = float(c @ V[:, n])
        vk2 = ck * ck
        wk = omega * vk2
        rows.append((omega, vk2, wk))
        print(f"  {n:02d}  {lam:+.6e}  {omega:12.6e}  {vk2:12.6e}  {wk:12.6e}")
        total_v2 += vk2
        total_w += wk
    print()
    print(f"sum_k |v_k|^2 = {total_v2:.9e}")
    print(f"sum_k omega_k |v_k|^2 = {total_w:.9e}")
    print()

    print("=== 亏角 v5 的 Hessian 均值移动投影 ===")
    Hv = hessian(lambda Y: vertex_deficit(Y, 4), X, eps=1e-4)
    print(f"||H_v5||_F = {np.linalg.norm(Hv):.9e}")
    print("  k   S_k=eps^T H eps     B_k=omega*S_k/2")
    sum_S = 0.0
    sum_B = 0.0
    for n in range(20):
        if zero[n]:
            continue
        eps_k = V[:, n]
        Sk = float(eps_k @ Hv @ eps_k)
        omega = math.sqrt(max(0.0, w[n]))
        Bk = 0.5 * omega * Sk
        print(f"  {n:02d}  {Sk:+.6e}  {Bk:+.6e}")
        sum_S += Sk
        sum_B += Bk
    print()
    print(f"sum_k S_k = {sum_S:.9e}")
    print(f"sum_k B_k = {sum_B:.9e}")
    print(f"零点均值移动 = sum_k B_k/2 = {0.5 * sum_B:.9e} rad")
    print("注意：这是亏角的二阶均值移动，不是方差；B_k 可正可负。")
    print("注意：绝对标度 M、E_bind 未定；弹簧模型是正定完成，")
    print("      不是 Regge 作用量的直接 Hessian。")


if __name__ == "__main__":
    main()
