#!/usr/bin/env python3
"""check_w38_averaging_new_kernel.py — §3.38–§3.39 W249–W255 exact rational checks.
Pure standard library, Fraction only. Algebraic identities and toy examples;
no physical values or phase-transition conclusions are claimed.
"""
from fractions import Fraction as F


def mv(A, v):
    return [sum(A[i][j] * v[j] for j in range(len(v))) for i in range(len(A))]


def mm(A, B):
    return [[sum(A[i][t] * B[t][j] for t in range(len(B))) for j in range(len(B[0]))]
            for i in range(len(A))]


def madd(A, B):
    return [[A[i][j] + B[i][j] for j in range(len(A[0]))] for i in range(len(A))]


def mscale(c, A):
    return [[c * A[i][j] for j in range(len(A[0]))] for i in range(len(A))]


def eye(n):
    return [[F(int(i == j)) for j in range(n)] for i in range(n)]


def proj_perp(n):
    return [[F(int(i == j)) - F(1, n) for j in range(n)] for i in range(n)]


def main():
    # ---- W249: averaging matrix on 2 nodes -> A_perp = 0 ----
    Mavg = [[F(1, 2), F(1, 2)], [F(1, 2), F(1, 2)]]
    P2 = proj_perp(2)
    Aavg = mm(mm(P2, Mavg), P2)
    assert Aavg == [[F(0), F(0)], [F(0), F(0)]]

    # ---- W249/W250: disconnected class retains mean, no global averaging ----
    # Node 1 is an isolated closed component; nodes 2,3 average among themselves.
    Mdisc = [[F(1), F(0), F(0)],
             [F(0), F(1, 2), F(1, 2)],
             [F(0), F(1, 2), F(1, 2)]]
    P3 = proj_perp(3)
    Adisc = mm(mm(P3, Mdisc), P3)
    x = [F(1), F(0), F(0)]
    # after 5 steps node deviations remain nonzero
    for _ in range(5):
        x = mv(Mdisc, x)
    assert x == [F(1), F(0), F(0)]
    dev = [x[i] - sum(x) / 3 for i in range(3)]
    assert any(d != 0 for d in dev)
    # A_perp applied to initial zero-mean vector of x stays nonzero
    x0 = [F(2, 3), F(-1, 3), F(-1, 3)]
    y = x0
    for _ in range(5):
        y = mv(Adisc, y)
    assert any(v != 0 for v in y)

    # ---- W250: 2-node symmetric Laplacian has lambda2 > 0 ----
    L = [[F(1), F(-1)], [F(-1), F(1)]]
    # eigenvalues 0 and 2: L*[1,1]=0, L*[1,-1]=2*[1,-1]
    assert mv(L, [F(1), F(1)]) == [F(0), F(0)]
    assert mv(L, [F(1), F(-1)]) == [F(2), F(-2)]
    # disconnected Laplacian zero -> no global mixing
    Ldisc = [[F(0), F(0)], [F(0), F(0)]]
    assert mv(Ldisc, [F(1), F(-1)]) == [F(0), F(0)]

    # ---- W252 telescoping weighted average ----
    w = [F(1, 6), F(1, 3), F(1, 2)]
    X0 = [F(1), F(2), F(4)]
    inc = [[F(1, 2), F(-1, 3), F(1, 5)],
           [F(-1, 4), F(1, 2), F(-1, 10)]]
    avg0 = sum(w[i] * X0[i] for i in range(3))
    X1 = [X0[i] + inc[0][i] for i in range(3)]
    X2 = [X1[i] + inc[1][i] for i in range(3)]
    avg2 = sum(w[i] * X2[i] for i in range(3))
    rhs = sum(w[i] * (inc[0][i] + inc[1][i]) for i in range(3))
    assert avg2 - avg0 == rhs

    # ---- W253 enlarged-set mean shift ----
    N, dN = 2, 2
    old_mean, new_mean = F(2), F(5)
    global_mean = (N * old_mean + dN * new_mean) / (N + dN)
    assert global_mean - old_mean == F(N, N + dN) * (new_mean - old_mean)
    assert global_mean == F(7, 2)

    # ---- W254 variance jump identity ----
    # old N=2 values [0,2]: v_N = 2
    N = 2
    vN = F(2)
    # new batch dN=1 value [4]: internal variance 0
    dN = 1
    tilde = F(0)
    delta_mu = F(3)
    Vin = tilde + F(N, N + dN) * delta_mu * delta_mu
    v_new = vN + F(dN, N + dN - 1) * (Vin - vN)
    # global [0,2,4] variance with 1/(3-1): mean 2, sq dev 4+0+4=8 /2=4
    assert v_new == F(4)
    # new batch internal variance > 0 keeps global variance positive even if old v=0
    vN0 = F(0)
    Vin2 = F(1) + F(1, 2) * F(0)  # N=1? use N=2,dN=1, delta=0, tilde=1
    v_new2 = vN0 + F(1, 2) * (F(1) - vN0)
    assert v_new2 == F(1, 2) > 0

    # ---- W255 Lyapunov residual floor ----
    a = F(1, 2)
    q = F(1)
    c = q / (1 - a * a)
    assert c == F(4, 3)
    assert c == a * a * c + q
    assert F(0) == a * a * F(0) + F(0)

    print("W249 contraction / W250 coverage / disconnected counterexample: OK")
    print("W252 telescoping weighted average and W253 mean shift: OK")
    print("W254 variance jump identity (old averaged + new batch): OK")
    print("W255 Lyapunov residual floor: OK")
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()