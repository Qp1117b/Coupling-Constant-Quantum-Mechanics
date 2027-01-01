#!/usr/bin/env python3
"""DF8.4b 自检：同一 A 型旧核在不同入环耦合下可得到 A 型或 C 型新核。

纯标准库 + Fraction 精确算术；模型为标量单指数闭环
    K_hat(s)=1/(1+s)，lambda=tau=1，
图拉普拉斯非零本征值 mu 上的特征方程为 s^2+s+mu=0，
判别式 Delta=1-4*mu：Delta>0 为 A 型（互异负实根），Delta<0 为 C 型（共轭复根）。

旧图 K2 边权 w=1/10，非零本征值 mu=2w=1/5 -> A 型。
新节点以两条正权边 eps 接入旧闭环形成加权三角形：
非零本征值为 2w+eps 与 3eps。
  eps=1/100 -> 两模式均 A 型；
  eps=1/10  -> 等权 K3，两模式均为 mu=3/10 -> C 型。
"""
from fractions import Fraction as F


def classify(mu):
    """返回 (类型, 判别式)；lambda=tau=1。"""
    disc = F(1) - 4 * mu
    if disc > 0:
        return "A", disc
    if disc < 0:
        return "C", disc
    return "boundary", disc


def triangle_nonzero_eigs(w, eps):
    # 旧边权 w，新节点与两个旧节点各连一条权 eps 的边
    return [2 * w + eps, 3 * eps]


def main():
    w = F(1, 10)
    old_mu = 2 * w
    old_type, old_disc = classify(old_mu)
    assert old_mu == F(1, 5)
    assert old_type == "A"
    assert old_disc == F(1, 5)

    eps_a = F(1, 100)
    eigs_a = triangle_nonzero_eigs(w, eps_a)
    assert eigs_a == [F(21, 100), F(3, 100)]
    for mu in eigs_a:
        typ, disc = classify(mu)
        assert typ == "A" and disc > 0

    eps_c = F(1, 10)
    eigs_c = triangle_nonzero_eigs(w, eps_c)
    assert eigs_c == [F(3, 10), F(3, 10)]
    for mu in eigs_c:
        typ, disc = classify(mu)
        assert typ == "C" and disc == F(-1, 5)

    # 一般加权三角形的迹校验：两个非零本征值之和 = tr L = 2w + 4eps
    for eps in (eps_a, eps_c):
        assert sum(triangle_nonzero_eigs(w, eps)) == 2 * w + 4 * eps

    # C 型根对 s=-1/2 +/- i/(2 sqrt(5))：和=-1，积=3/10，|s|^2=3/10
    for mu in eigs_c:
        assert mu == F(3, 10)
        assert (-1) ** 2 - 4 * mu == F(-1, 5)
        assert F(1, 4) + F(1, 20) == mu

    print("DF8.4b counterexample checks:")
    print(f"  old K2: w={w}, mu={old_mu}, Delta={old_disc} -> {old_type}")
    print(f"  expansion eps={eps_a}: eigs={eigs_a}, "
          f"Delta={[classify(mu)[1] for mu in eigs_a]} -> A")
    print(f"  expansion eps={eps_c}: eigs={eigs_c}, "
          f"Delta={[classify(mu)[1] for mu in eigs_c]} -> C")
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()