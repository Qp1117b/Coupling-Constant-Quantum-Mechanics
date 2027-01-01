# -*- coding: utf-8 -*-
"""Exact Fraction checks for W193-W197: W177 block identification and rank-one update."""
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


def dot(row, col):
    return sum(row[j] * col[j][0] for j in range(len(row)))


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


def det(A):
    n = len(A)
    M = [row[:] for row in A]
    out = Fr(1)
    for col in range(n):
        piv = next((r for r in range(col, n) if M[r][col] != 0), None)
        if piv is None:
            return Fr(0)
        if piv != col:
            M[col], M[piv] = M[piv], M[col]
            out = -out
        p = M[col][col]
        out *= p
        for r in range(col + 1, n):
            if M[r][col] != 0:
                fac = M[r][col] / p
                for j in range(col, n):
                    M[r][j] -= fac * M[col][j]
    return out


def eq(A, B):
    return len(A) == len(B) and all(len(ra) == len(rb) and all(x == y for x, y in zip(ra, rb))
                                    for ra, rb in zip(A, B))


def block_row(i, j, delta):
    if delta:
        return [
            [Fr(1), -(P[i] + Cc[i]), -(P[i] + Ecal[i])],
            [Fr(0), J[i][0][0], J[i][0][1]],
            [Fr(0), J[i][1][0], J[i][1][1]],
        ]
    c = Ee[i] * mu[j][i]
    return [
        [Fr(0), Fr(0), c],
        [Fr(0), Fr(0), Fr(0)],
        [Fr(0), Fr(0), Fr(0)],
    ]


def block_matrix(nodes):
    rows = []
    for i in nodes:
        cols = []
        for j in nodes:
            cols.append(block_row(i, j, i == j))
        for r in range(3):
            rows.append(cols[0][r] + cols[1][r] + (cols[2][r] if len(cols) > 2 else []))
    return rows


def block(M, row0, n, col0, m):
    return [M[row0 + i][col0:col0 + m] for i in range(n)]


# node 0 = boundary, node 1 = old hidden, node 2 = new node
P = [Fr(2), Fr(1), Fr(3, 2)]
Cc = [Fr(1, 2), Fr(1, 3), Fr(1, 4)]
Ee = [Fr(3, 2), Fr(5, 4), Fr(4, 5)]
Ecal = [Fr(7, 5), Fr(3, 2), Fr(11, 10)]  # cumulative E_i (own q_连 coefficient)
J = [
    [[Fr(1, 2), Fr(1, 5)], [Fr(1, 7), Fr(1, 3)]],
    [[Fr(1, 4), Fr(-1, 6)], [Fr(1, 5), Fr(2, 5)]],
    [[Fr(1, 3), Fr(1, 7)], [Fr(-1, 5), Fr(1, 2)]],
]
# mu[j][i] = tilde_mu_{j -> i}
mu = [[Fr(0) for _ in range(3)] for _ in range(3)]
mu[2][0] = Fr(2, 5)   # new -> boundary
mu[2][1] = Fr(3, 7)   # new -> old hidden
mu[0][2] = Fr(5, 6)   # boundary -> new
mu[1][2] = Fr(4, 9)   # old hidden -> new
mu[1][0] = Fr(1, 3)   # old hidden -> boundary
mu[0][1] = Fr(2, 5)   # boundary -> old hidden


def check_all():
    Mold = block_matrix([0, 1])
    Mnew = block_matrix([0, 1, 2])
    A = block(Mnew, 0, 3, 0, 3)
    B = block(Mnew, 0, 3, 3, 3)
    C = block(Mnew, 3, 3, 0, 3)
    D = block(Mnew, 3, 3, 3, 3)
    b = block(Mnew, 0, 3, 6, 3)
    e = block(Mnew, 3, 3, 6, 3)
    c = block(Mnew, 6, 3, 0, 3)
    f = block(Mnew, 6, 3, 3, 3)
    d = block(Mnew, 6, 3, 6, 3)

    e1 = [[Fr(1)], [Fr(0)], [Fr(0)]]
    e3 = [[Fr(0)], [Fr(0)], [Fr(1)]]
    e3T = [Fr(0), Fr(0), Fr(1)]

    r_bd = [[Ee[0] * mu[2][0]], [Fr(0)], [Fr(0)]]
    r_h = [[Ee[1] * mu[2][1]], [Fr(0)], [Fr(0)]]
    s_bd = [Fr(0), Fr(0), Ee[2] * mu[0][2]]
    s_h = [Fr(0), Fr(0), Ee[2] * mu[1][2]]

    # W193 sparsity / local-block identification
    assert eq(b, outer(r_bd, e3T)), "b rank/sparsity failed"
    assert eq(e, outer(r_h, e3T)), "e rank/sparsity failed"
    assert eq(c, outer(e1, s_bd)), "c rank/sparsity failed"
    assert eq(f, outer(e1, s_h)), "f rank/sparsity failed"
    assert eq(d, block_row(2, 2, True)), "d local block failed"
    print("W193 block identification OK")

    for z in [Fr(2), Fr(3), Fr(5, 2)]:
        I3 = eye(3)
        R = inv(sub(scale(I3, z), D))
        Kold = add(A, mul(mul(B, R), C))

        # W194 rank-one structures and scalar cSigma
        x = add(r_bd, mul(mul(B, R), r_h))
        yT = add([s_bd], mul(mul([s_h], R), C))[0]
        rhoH = sum(s_h[k] * sum(R[k][l] * r_h[l][0] for l in range(3)) for k in range(3))
        Sigma = sub(sub(scale(I3, z), d), scale(outer(e1, e3T), rhoH))
        X = add(mul(mul(B, R), e), b)
        Y = add(c, mul(mul(f, R), C))
        assert eq(X, outer(x, e3T)), "X rank-one failed"
        assert eq(Y, outer(e1, yT)), "Y rank-one failed"

        invSigma = inv(Sigma)
        cSigma = invSigma[2][0]
        D0inv = inv(sub(scale(I3, z), d))
        gamma31 = D0inv[2][0]
        assert (1 - rhoH * gamma31) != 0
        assert cSigma == gamma31 / (1 - rhoH * gamma31), "cSigma scalar formula failed"
        print("W194 rank-one scalar formula OK at z=%s" % z)

        # W195 kernel update directly from full hidden-block inversion
        H = [[D[i][j] if j < 3 else e[i][j - 3] for j in range(6)] for i in range(3)]
        H += [[f[i][j] if j < 3 else d[i][j - 3] for j in range(6)] for i in range(3)]
        Bb = [B[i] + b[i] for i in range(3)]
        Ccmat = C + c
        Knew_direct = add(A, mul(mul(Bb, inv(sub(scale(eye(6), z), H))), Ccmat))
        Knew_rank1 = add(Kold, scale(outer(x, yT), cSigma))
        assert eq(Knew_direct, Knew_rank1), "W195 rank-one kernel update failed"

        # W196 scalar characteristic factor and full determinant identity
        A0inv = inv(sub(scale(I3, z), Kold))
        alpha = dot(yT, mul(A0inv, x))
        factor_scalar = det(Sigma) * (1 - cSigma * alpha)
        factor_direct = det(sub(Sigma, mul(mul(Y, A0inv), X)))
        assert factor_scalar == factor_direct, "W196 scalar factor failed"
        assert det(sub(scale(eye(9), z), Mnew)) == det(sub(scale(eye(6), z), Mold)) * factor_direct
        print("W195-W197 kernel/determinant rank-one reduction OK at z=%s" % z)

    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    check_all()