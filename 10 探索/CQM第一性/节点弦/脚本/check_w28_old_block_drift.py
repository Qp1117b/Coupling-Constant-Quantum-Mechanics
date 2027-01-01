# -*- coding: utf-8 -*-
"""Exact Fraction checks for W198-W200: old-block parameter drift and two-stage update."""
from fractions import Fraction as Fr


def zeros(r, c):
    return [[Fr(0) for _ in range(c)] for _ in range(r)]


def eye(n):
    return [[Fr(1) if i == j else Fr(0) for j in range(n)] for i in range(n)]


def add(A, B):
    return [[A[i][j] + B[i][j] for j in range(len(A[0]))] for i in range(len(A))]


def sub(A, B):
    return [[A[i][j] - B[i][j] for j in range(len(A[0]))] for i in range(len(A))]


def scale(A, c):
    return [[c * x for x in row] for row in A]


def mul(A, B):
    return [[sum(A[i][k] * B[k][j] for k in range(len(B))) for j in range(len(B[0]))]
            for i in range(len(A))]


def outer(u, v):
    return [[u[i][0] * v[j] for j in range(len(v))] for i in range(len(u))]


def inv(A):
    n = len(A)
    M = [row[:] + eye(n)[i] for i, row in enumerate(A)]
    for col in range(n):
        piv = next(r for r in range(col, n) if M[r][col] != 0)
        M[col], M[piv] = M[piv], M[col]
        p = M[col][col]
        M[col] = [x / p for x in M[col]]
        for r in range(n):
            if r != col and M[r][col] != 0:
                fac = M[r][col]
                M[r] = [M[r][j] - fac * M[col][j] for j in range(2 * n)]
    return [row[n:] for row in M]


def eq(A, B):
    return len(A) == len(B) and all(len(ra) == len(rb) and all(x == y for x, y in zip(ra, rb))
                                    for ra, rb in zip(A, B))


def block_row(params, mu, i, j, delta):
    P, Cc, Ecal, E, J = params[i]
    if delta:
        return [
            [Fr(1), -(P + Cc), -(P + Ecal)],
            [Fr(0), J[0][0], J[0][1]],
            [Fr(0), J[1][0], J[1][1]],
        ]
    c = E * mu[j][i]
    return [[Fr(0), Fr(0), c], [Fr(0), Fr(0), Fr(0)], [Fr(0), Fr(0), Fr(0)]]


def block_matrix(nodes, params, mu):
    rows = []
    for i in nodes:
        blocks = [block_row(params, mu, i, j, i == j) for j in nodes]
        for r in range(3):
            rows.append(sum((blocks[k][r] for k in range(len(nodes))), []))
    return rows


def block(M, r0, c0, n=3, m=3):
    return [M[r0 + i][c0:c0 + m] for i in range(n)]


def jminus(A, B):
    return [[A[i][j] - B[i][j] for j in range(2)] for i in range(2)]


def jplus(*Ms):
    out = [[Fr(0) for _ in range(3)] for _ in range(3)]
    for M in Ms:
        out = add(out, M)
    return out


# Pre-expansion old parameters (nodes 0,1)
J0_pre = [[Fr(1, 2), Fr(1, 5)], [Fr(1, 7), Fr(1, 3)]]
J1_pre = [[Fr(1, 4), Fr(-1, 6)], [Fr(1, 5), Fr(2, 5)]]
params_pre = [
    (Fr(2), Fr(1, 2), Fr(7, 5), Fr(3, 2), J0_pre),
    (Fr(1), Fr(1, 3), Fr(3, 2), Fr(5, 4), J1_pre),
]
mu_pre = [[Fr(0) for _ in range(3)] for _ in range(3)]
mu_pre[1][0] = Fr(1, 3)
mu_pre[0][1] = Fr(2, 5)

# Post-expansion parameters (old nodes 0,1 may drift; new node 2)
J0_post = [[Fr(1, 2), Fr(7, 30)], [Fr(1, 7), Fr(1, 3)]]
J1_post = [[Fr(1, 4), Fr(-1, 6)], [Fr(1, 5), Fr(2, 5)]]
J2 = [[Fr(1, 3), Fr(1, 7)], [Fr(-1, 5), Fr(1, 2)]]
params_post = [
    (Fr(2), Fr(1, 2), Fr(8, 5), Fr(3, 2), J0_post),
    (Fr(1), Fr(1, 3), Fr(7, 4), Fr(5, 4), J1_post),
    (Fr(3, 2), Fr(1, 4), Fr(11, 10), Fr(4, 5), J2),
]
mu_post = [[Fr(0) for _ in range(3)] for _ in range(3)]
mu_post[1][0] = Fr(1, 4)   # old hidden -> boundary (changed)
mu_post[0][1] = Fr(1, 3)   # boundary -> old hidden (changed)
mu_post[2][0] = Fr(2, 5)   # new -> boundary
mu_post[2][1] = Fr(3, 7)   # new -> old hidden
mu_post[0][2] = Fr(5, 6)   # boundary -> new
mu_post[1][2] = Fr(4, 9)   # old hidden -> new


def check_w198_drift():
    M0 = block_matrix([0, 1], params_pre, mu_pre)
    Mpost = block_matrix([0, 1], params_post, mu_post)
    assert eq(M0, block_matrix([0, 1], params_pre, mu_pre))
    Dmat = sub(Mpost, M0)
    for i in [0, 1]:
        for j in [0, 1]:
            r0, c0 = 3 * i, 3 * j
            delta = block(Dmat, r0, c0)
            P0, C0, Ec0, E0, J0 = params_pre[i]
            P1, C1, Ec1, E1, J1 = params_post[i]
            dP, dC, dEc = P1 - P0, C1 - C0, Ec1 - Ec0
            dJ = jminus(J1, J0)
            if i == j:
                want = [
                    [Fr(0), -dC, -dEc],
                    [Fr(0), dJ[0][0], dJ[0][1]],
                    [Fr(0), dJ[1][0], dJ[1][1]],
                ]
            else:
                eta0 = E0 * mu_pre[j][i]
                eta1 = E1 * mu_post[j][i]
                deta = eta1 - eta0
                want = [[Fr(0), Fr(0), deta], [Fr(0), Fr(0), Fr(0)], [Fr(0), Fr(0), Fr(0)]]
            assert eq(delta, want), "W198 drift block mismatch i=%d j=%d" % (i, j)
    print("W198 old-block drift identification OK")
    return M0, Mpost


def check_all():
    M0, Mpost = check_w198_drift()
    Mfull = block_matrix([0, 1, 2], params_post, mu_post)

    A0, B0 = block(M0, 0, 0), block(M0, 0, 3)
    C0, D0 = block(M0, 3, 0), block(M0, 3, 3)

    A = block(Mpost, 0, 0)
    B = block(Mpost, 0, 3)
    C = block(Mpost, 3, 0)
    D = block(Mpost, 3, 3)

    b = block(Mfull, 0, 6)
    e = block(Mfull, 3, 6)
    c = block(Mfull, 6, 0)
    f = block(Mfull, 6, 3)
    d = block(Mfull, 6, 6)

    dA, dB, dC, dD = sub(A, A0), sub(B, B0), sub(C, C0), sub(D, D0)

    e1 = [[Fr(1)], [Fr(0)], [Fr(0)]]
    e3T = [Fr(0), Fr(0), Fr(1)]
    P2, C2, Ec2, E2, J2post = params_post[2]
    r_bd = [[params_post[0][3] * mu_post[2][0]], [Fr(0)], [Fr(0)]]
    r_h = [[params_post[1][3] * mu_post[2][1]], [Fr(0)], [Fr(0)]]
    s_bd = [Fr(0), Fr(0), E2 * mu_post[0][2]]
    s_h = [Fr(0), Fr(0), E2 * mu_post[1][2]]

    for z in [Fr(2), Fr(3), Fr(5, 2)]:
        I3 = eye(3)
        R0 = inv(sub(scale(I3, z), D0))
        R = inv(sub(scale(I3, z), D))
        K0 = add(A0, mul(mul(B0, R0), C0))
        KC = add(A, mul(mul(B, R), C))
        # W199 old-block drift identity
        drift = add(
            add(dA, mul(mul(add(dB, mul(mul(B0, R0), dD)), R), C0)),
            mul(mul(add(B0, dB), R), dC),
        )
        assert eq(add(K0, drift), KC), "W199 kernel drift identity failed at z=%s" % z
        print("W199 old-block drift kernel identity OK at z=%s" % z)

        # W200 rank-one new-node part on post-expansion old blocks
        x = add(r_bd, mul(mul(B, R), r_h))
        yT = add([s_bd], mul(mul([s_h], R), C))[0]
        rhoH = sum(s_h[k] * sum(R[k][l] * r_h[l][0] for l in range(3)) for k in range(3))
        Sigma = sub(sub(scale(I3, z), d), scale(outer(e1, e3T), rhoH))
        gamma31 = inv(sub(scale(I3, z), d))[2][0]
        assert (1 - rhoH * gamma31) != 0
        cSigma = gamma31 / (1 - rhoH * gamma31)
        rank1 = scale(outer(x, yT), cSigma)
        Want = add(K0, add(drift, rank1))

        H = [[D[i][j] if j < 3 else e[i][j - 3] for j in range(6)] for i in range(3)]
        H += [[f[i][j] if j < 3 else d[i][j - 3] for j in range(6)] for i in range(3)]
        Bb = [B[i] + b[i] for i in range(3)]
        Ccm = C + c
        Kfull_direct = add(A, mul(mul(Bb, inv(sub(scale(eye(6), z), H))), Ccm))
        assert eq(Want, Kfull_direct), "W200 two-stage full kernel failed at z=%s" % z
        print("W200 two-stage pre-to-full kernel update OK at z=%s" % z)

    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    check_all()