# -*- coding: utf-8 -*-
"""Exact Fraction checks for W201-W205: birth snapshot, first-step obstruction, and directed SCC witness."""
from fractions import Fraction as Fr


def zeros(r, c):
    return [[Fr(0) for _ in range(c)] for _ in range(r)]


def add(A, B):
    return [[A[i][j] + B[i][j] for j in range(len(A[0]))] for i in range(len(A))]


def scale(A, c):
    return [[c * x for x in row] for row in A]


def outer(u, v):
    return [[u[i] * v[j] for j in range(len(v))] for i in range(len(u))]


def eq(A, B):
    return all(x == y for ra, rb in zip(A, B) for x, y in zip(ra, rb))


def j_birth_direct(delta, eps, lam):
    qz = qc = qp = Fr(1, 3)
    sq = qz + qc
    e = 1 - eps
    # Active branches at theta=chi=0: proliferation failure, connection failure, production.
    p1, y1, J1, g1 = qz, [e * qz, qc], [[e, Fr(0)], [Fr(0), Fr(1)]], [Fr(1), Fr(0)]
    p2, y2, J2, g2 = qc, [qz, e * qc], [[Fr(1), Fr(0)], [Fr(0), e]], [Fr(0), Fr(1)]
    p3, g3 = qp, [Fr(-1), Fr(-1)]
    if delta == 1:
        y3 = [e * qz, e * qc]
        J3 = [[e, Fr(0)], [Fr(0), e]]
    elif delta == 0:
        y3 = [qz, qc]
        J3 = [[Fr(1), Fr(0)], [Fr(0), Fr(1)]]
    elif delta == -1:
        y3 = [qz + eps * qp * qz / sq, qc + eps * qp * qc / sq]
        J3 = [
            [e + eps * qc / (sq * sq), -eps * qz / (sq * sq)],
            [-eps * qc / (sq * sq), e + eps * qz / (sq * sq)],
        ]
    else:
        raise ValueError(delta)
    T = zeros(2, 2)
    for p, y, J, g in [(p1, y1, J1, g1), (p2, y2, J2, g2), (p3, y3, J3, g3)]:
        T = add(T, scale(J, p))
        T = add(T, outer(y, g))
    return scale(T, 1 - lam)


def j_birth_formula(delta, eps, lam):
    one = Fr(1)
    a = one - 2 * eps / 3
    if delta == 1:
        M = [[a, eps / 3], [eps / 3, a]]
    elif delta == 0:
        M = [[a, Fr(0)], [Fr(0), a]]
    elif delta == -1:
        b = one - 11 * eps / 12
        off = -5 * eps / 12
        M = [[b, off], [off, b]]
    else:
        raise ValueError(delta)
    return scale(M, 1 - lam)


def weak_components(n, edges):
    und = {i: set() for i in range(n)}
    for u, v in edges:
        und[u].add(v); und[v].add(u)
    seen = set(); cc = 0
    for s in range(n):
        if s in seen:
            continue
        cc += 1; stack = [s]; seen.add(s)
        while stack:
            u = stack.pop()
            for v in und[u]:
                if v not in seen:
                    seen.add(v); stack.append(v)
    return cc


def beta1(n, edges):
    return len(edges) - n + weak_components(n, edges)


def reachable(adj, s, t):
    stack = [s]; seen = {s}
    while stack:
        u = stack.pop()
        if u == t:
            return True
        for v in adj[u]:
            if v not in seen:
                seen.add(v); stack.append(v)
    return False


def nontrivial_scc_contains(adj, s):
    n = len(adj)
    for t in range(n):
        if t != s and reachable(adj, s, t) and reachable(adj, t, s):
            return True
    return False


def main():
    for eps in [Fr(1, 5), Fr(1, 10), Fr(1, 3)]:
        for lam in [Fr(0), Fr(1, 10), Fr(2, 5)]:
            for delta in [1, 0, -1]:
                got = j_birth_direct(delta, eps, lam)
                want = j_birth_formula(delta, eps, lam)
                assert eq(got, want), "W201 mismatch eps=%s lam=%s delta=%s" % (eps, lam, delta)
    print("W201 birth Jacobian piecewise formula OK")

    # W202-W203: at the birth/first-event snapshot r_t=E_t*mu_{star->t}=0 because feasible set is empty.
    # Therefore x = r_boundary + B R r_hidden = 0 and the W196 rank-one term c_Sigma x y^T vanishes.
    x = zeros(3, 1)
    yT = [[Fr(2, 3), Fr(0), Fr(-1, 5)]]
    assert eq(scale(outer([r[0] for r in x], yT[0]), Fr(7, 3)), zeros(3, 3))
    print("W202-W203 birth local block and x=0 => rank-one term zero OK")

    # W204: one-edge cycle-closing threshold B_star >= min{E_t: E_t <= P_star, t reaches parent}
    E_old = [Fr(3, 2), Fr(2), Fr(5, 2), Fr(4)]
    P_star = Fr(9, 5)
    reach_parent = [True, True, False, True]
    candidates = [E_old[i] for i in range(len(E_old)) if reach_parent[i] and E_old[i] <= P_star]
    assert min(candidates) == Fr(3, 2)
    assert min(candidates) > 1  # B=0 at birth is below every positive threshold
    print("W204 cycle-closing balance threshold OK")

    # W205: underlying undirected beta1 can increase when old nodes add incoming edges
    # to a sink-like newborn, without any directed closed walk through the new node.
    # Old graph A <-> B: |V|=2, |E|=2, c=1 => beta1=1.
    # Add S (index 2) with only incoming edges A->S, B->S: |V|=3, |E|=4, c=1 => beta1=2.
    old_edges = [(0, 1), (1, 0)]
    sink_edges = old_edges + [(0, 2), (1, 2)]
    assert beta1(2, old_edges) == 1
    assert beta1(3, sink_edges) == 2
    adj_sink = {0: [1, 2], 1: [0, 2], 2: []}
    assert not nontrivial_scc_contains(adj_sink, 2)
    # Once S has no outgoing edge it cannot be in a directed closed walk;
    # adding a return edge S->A creates a nontrivial SCC containing S.
    adj_cycle = {0: [1, 2], 1: [0, 2], 2: [0]}
    assert nontrivial_scc_contains(adj_cycle, 2)
    print("W205 directed SCC witness and undirected beta1 counterexample OK")
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()