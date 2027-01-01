#!/usr/bin/env python3
"""check_w37_boundary_injection.py — §3.36 W243–W247 exact rational verification.
Pure standard library, Fraction only. No physical values claimed.
"""
from fractions import Fraction as F


def mv(A, v):
    return [sum(A[i][j] * v[j] for j in range(len(v))) for i in range(len(A))]


def mm(A, B):
    n, k, m = len(A), len(B), len(B[0])
    return [[sum(A[i][t] * B[t][j] for t in range(k)) for j in range(m)] for i in range(n)]


def madd(A, B):
    return [[A[i][j] + B[i][j] for j in range(len(A[0]))] for i in range(len(A))]


def msub(A, B):
    return [[A[i][j] - B[i][j] for j in range(len(A[0]))] for i in range(len(A))]


def eye(n):
    return [[F(int(i == j)) for j in range(n)] for i in range(n)]


def eq(A, B):
    return A == B


def main():
    M0 = [[F(1), F(2)], [F(0), F(1)]]
    M1 = [[F(2), F(0)], [F(1), F(1)]]
    M2 = [[F(1), F(1)], [F(0), F(2)]]
    J1 = [[F(1), F(0)], [F(1), F(1)]]
    d = [F(1, 3), F(-1, 2)]
    x0 = [F(1), F(2)]

    # --- W243–W247 with J != I ---
    x1 = mv(M0, x0)                 # pre-boundary deviation at m1=1
    z_minus = [F(2), F(-1)]
    z_plus = [F(7, 5), F(1, 2)]
    # linear boundary map H(y)=J1*y+c, choose c so H(z_minus)-z_plus=d
    Hz = mv(J1, z_minus)
    c = [z_plus[i] + d[i] - Hz[i] for i in range(2)]
    H = lambda y: [mv(J1, y)[i] + c[i] for i in range(2)]
    assert H(z_minus) == [z_plus[i] + d[i] for i in range(2)]
    # exact W244: y+-z+ = J1 x^- + d (H affine => R=0)
    y_minus = [z_minus[i] + x1[i] for i in range(2)]
    assert [H(y_minus)[i] - z_plus[i] for i in range(2)] == \
           [mv(J1, x1)[i] + d[i] for i in range(2)]

    g = mv(M1, d)                   # W245
    x2 = mv(M1, [mv(J1, x1)[i] + d[i] for i in range(2)])
    x3 = mv(M2, x2)
    # W247 N=3, boundary m1=1
    PhiJ = mm(M2, mm(M1, mm(J1, M0)))
    lhs = mv(PhiJ, x0)
    lhs = [lhs[i] + mv(M2, g)[i] for i in range(2)]
    assert lhs == x3, (lhs, x3)

    # --- J=I pure injection degenerates to W233 ---
    JI = eye(2)
    x2b = mv(M1, [mv(JI, x1)[i] + d[i] for i in range(2)])
    x3b = mv(M2, x2b)
    rhs = mv(mm(M2, mm(M1, M0)), x0)
    rhs = [rhs[i] + mv(M2, mv(M1, d))[i] for i in range(2)]
    assert rhs == x3b

    # --- exact reference d=0: pure boundary linearization ---
    d0 = [F(0), F(0)]
    xp0 = mv(J1, x1)
    x2c = mv(M1, xp0)
    x3c = mv(M2, x2c)
    assert x3c == mv(mm(M2, mm(M1, mm(J1, M0))), x0)

    # --- deletion embedding: J has zero row on deleted coord ---
    Jdel = [[F(1), F(0)], [F(0), F(0)]]
    xpre = [F(3), F(4)]
    xpost = mv(Jdel, xpre)
    assert xpost == [F(3), F(0)]

    # --- birth embedding: new coordinate column zero, initial deviation zero ---
    Jbirth = [[F(1), F(0)], [F(0), F(1)], [F(0), F(0)]]
    xold = [F(5), F(-2)]
    dbirth = [F(1, 7), F(-1, 5), F(0)]   # old-coordinate reference defect, new coord zero
    xpost_b = mv(Jbirth, xold)
    xpost_b = [xpost_b[i] + dbirth[i] for i in range(3)]
    assert xpost_b[2] == 0
    Mnew = [[F(1), F(0), F(2)], [F(0), F(1), F(0)], [F(0), F(0), F(3)]]
    gb = mv(Mnew, dbirth)
    # newborn row of g comes only from old defect via Mnew column 3 coupling
    assert gb[2] == 0
    assert gb[1] == dbirth[1]

    print("W243 reference defect and W244 exact decomposition: OK")
    print("W245/W246 boundary injection with J!=I: OK")
    print("W247 modified propagator identity: OK")
    print("W233 degeneration (J=I) and d=0 pure boundary: OK")
    print("deletion embedding and birth zero-deviation embedding: OK")
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()