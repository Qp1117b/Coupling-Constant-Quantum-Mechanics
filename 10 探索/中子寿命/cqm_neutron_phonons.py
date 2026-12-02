"""CQM 中子寿命：最小铰链的 Regge Hessian、声子谱与 FG 方差权重。

链条：
    D(delta) -> G = B D B^T -> 5 权顶点 X_i (R^4)
    S_R = A_h (2*pi - theta_h)（终端三角形 h 的边界铰链）
    K_ij = d^2 S_R / dX_i dX_j
    K epsilon_k = M omega_k^2 epsilon_k
    c_{v,i} = d(delta_v)/dX_i
    |v_k(v)|^2 = |sum_i c_{v,i} . epsilon_{k,i}|^2
    sigma_v^2 = sum_k (hbar omega_k / E_bind) |v_k(v)|^2 (n_k + 1/2)

绝对标度 M、E_bind 未定；本脚本报告无量纲谱权重与符号。
仅用 numpy（已确认可用）。运行：
    python "10 探索/中子寿命/cqm_neutron_phonons.py"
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
    """取 v5 为原点；H_ij = G_ij - G_i5 - G_5j + G_55，Cholesky 给 4D 坐标。"""
    H = np.zeros((4, 4))
    for i in range(4):
        for j in range(4):
            H[i, j] = G[i, j] - G[i, 4] - G[4, j] + G[4, 4]
    L = np.linalg.cholesky(H + 1e-15 * np.eye(4))
    X = np.zeros((5, 4))
    X[:4, :] = L
    # 核对边长
    err = 0.0
    for i in range(5):
        for j in range(i + 1, 5):
            Lij = np.linalg.norm(X[i] - X[j])
            Lij_ref = math.sqrt(max(0.0, G[i, i] + G[j, j] - 2.0 * G[i, j]))
            err = max(err, abs(Lij - Lij_ref))
    return X, err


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


def hodge3(a, b, c):
    """4D 中 a∧b∧c 的 Hodge 对偶（向量）。"""
    n = np.zeros(4)
    for i in range(4):
        idx = [j for j in range(4) if j != i]
        M = np.array([[a[j] for j in idx],
                      [b[j] for j in idx],
                      [c[j] for j in idx]])
        n[i] = ((-1) ** i) * np.linalg.det(M)
    return n


def hinge_area_angle(X, hinge=(2, 3, 4)):
    """返回终端三角形 h 的面积与 4D 二面角 theta_h。"""
    i, j, k = hinge
    others = [x for x in range(5) if x not in hinge]
    a, b = others[0], others[1]
    e1 = X[j] - X[i]
    e2 = X[k] - X[i]
    G2 = np.array([[e1 @ e1, e1 @ e2], [e2 @ e1, e2 @ e2]])
    area = 0.5 * math.sqrt(max(0.0, np.linalg.det(G2)))
    n_a = hodge3(X[j] - X[i], X[k] - X[i], X[a] - X[i])
    n_b = hodge3(X[j] - X[i], X[k] - X[i], X[b] - X[i])
    denom = np.linalg.norm(n_a) * np.linalg.norm(n_b)
    cos_t = float(n_a @ n_b / denom) if denom > 1e-30 else 0.0
    # 凸单纯形内角取锐角；正则 4-单纯形应为 arccos(1/4)
    if cos_t < 0.0:
        cos_t = -cos_t
    cos_t = max(-1.0, min(1.0, cos_t))
    theta = math.acos(cos_t)
    return area, theta


def regge_action(X, hinge=(2, 3, 4)):
    area, theta = hinge_area_angle(X, hinge)
    return area * (2.0 * math.pi - theta)


def flatten(X):
    return X.reshape(-1)


def unflatten(x):
    return x.reshape(5, 4)


def hessian(func, X, eps=1e-4):
    x0 = flatten(X)
    n = x0.size
    K = np.zeros((n, n))
    f0 = func(X)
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
    return K, f0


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
    X, err = vertices_from_gram(G)
    print("=== 5 权顶点（delta=0.9988） ===")
    print(f"Cholesky 边长最大误差 = {err:.3e}")
    print("X =")
    print(np.array2string(X, precision=6, suppress_small=True))
    print()

    area, theta = hinge_area_angle(X)
    S0 = regge_action(X)
    print("=== 终端铰链 h=(3,4,5) ===")
    print(f"面积 A_h = {area:.9f}")
    print(f"二面角 theta_h = {theta:.9f} rad ({math.degrees(theta):.4f} deg)")
    print(f"正则值 arccos(1/4) = {math.acos(0.25):.9f} rad")
    print(f"S_R = A_h(2pi-theta_h) = {S0:.9f}")
    Q, _ = np.linalg.qr(np.random.default_rng(0).normal(size=(4, 4)))
    print(f"旋转不变性检查: S(X)={S0:.12f}, S(XQ^T)={regge_action(X @ Q.T):.12f}")
    print(f"平移不变性检查: S(X+t)={regge_action(X + np.array([0.1, 0.2, 0.3, 0.4])):.12f}")
    print()

    print("=== Regge Hessian K (20x20) ===")
    K, _ = hessian(regge_action, X, eps=1e-4)
    w, V = np.linalg.eigh(K)
    idx = np.argsort(w)
    w = w[idx]
    V = V[:, idx]
    print("本征值（前 20，按升序）:")
    for n, val in enumerate(w):
        print(f"  lambda_{n:02d} = {val:+.9e}")
    scale = max(abs(w[-1]), 1e-30)
    zero = np.abs(w) < 1e-6 * scale
    print(f"零模数（|lambda|<1e-6*max） = {int(np.sum(zero))}")
    print(f"非零模数 = {int(np.sum(~zero))}")
    print()

    print("=== 亏角 v5 的梯度与 Hessian ===")
    c = gradient(lambda Y: vertex_deficit(Y, 4), X, eps=1e-5)
    print(f"||c(v5)|| = {np.linalg.norm(c):.9e}")
    Hv, d0 = hessian(lambda Y: vertex_deficit(Y, 4), X, eps=1e-4)
    print(f"delta_v5 = {d0:+.9e} rad")
    print(f"||H_v5||_F = {np.linalg.norm(Hv):.9e}")
    print()

    print("=== 非零模上的 FG 方差权重（M=1, hbar=1, E_bind=1） ===")
    print("  k   lambda_k        omega_k       |v_k|^2       omega*|v_k|^2")
    total_v2 = 0.0
    total_w = 0.0
    for n in range(20):
        if zero[n]:
            continue
        lam = w[n]
        omega = math.sqrt(lam) if lam > 0 else float("nan")
        ck = float(c @ V[:, n])
        vk2 = ck * ck
        wk = omega * vk2 if lam > 0 else float("nan")
        print(f"  {n:02d}  {lam:+.6e}  {omega:12.6e}  {vk2:12.6e}  {wk:12.6e}")
        total_v2 += vk2
        if lam > 0:
            total_w += wk
    print()
    print(f"sum_k |v_k|^2 = {total_v2:.9e}")
    print(f"sum_k omega_k |v_k|^2 = {total_w:.9e}")
    print()
    print("注意：绝对标度 M、E_bind 未定；若 Regge Hessian 有负本征值，")
    print("      则该单铰链 Regge 作用量不是稳定谐波势，omega_k 无实数频率。")
    print("      权重只给谱形，不给绝对 sigma_v^2。")


if __name__ == "__main__":
    main()
