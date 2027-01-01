# -*- coding: utf-8 -*-
"""su(5) 根数据与通道层度量自检（定理 T11–T13、命题 T14 的数值核对）。

纯标准库（不依赖 numpy / sympy / mpmath）。按根 AGENTS.md 第六节，临时工具脚本不提交。
运行：
    cd "10 探索/CQM第一性/节点弦"
    python check_su5_root_data.py
"""
from fractions import Fraction

N = 5
RESULTS = []


def check(name, ok, detail=""):
    RESULTS.append((name, bool(ok), detail))
    print("  [%s] %s%s" % ("通过" if ok else "失败", name,
                            ("  |  " + detail) if detail else ""))


# ------------------------------------------------------------
# 整数 5x5 矩阵工具
# ------------------------------------------------------------
def zeros():
    return [[0] * N for _ in range(N)]


def E(a, b):
    M = zeros()
    M[a][b] = 1
    return M


def diag(v):
    M = zeros()
    for i in range(N):
        M[i][i] = v[i]
    return M


def add(A, B):
    return [[A[i][j] + B[i][j] for j in range(N)] for i in range(N)]


def sub(A, B):
    return [[A[i][j] - B[i][j] for j in range(N)] for i in range(N)]


def mul(A, B):
    return [[sum(A[i][k] * B[k][j] for k in range(N)) for j in range(N)]
            for i in range(N)]


def comm(A, B):
    return sub(mul(A, B), mul(B, A))


def scale(c, A):
    return [[c * A[i][j] for j in range(N)] for i in range(N)]


def tr(A):
    return sum(A[i][i] for i in range(N))


def eq(A, B):
    return all(A[i][j] == B[i][j] for i in range(N) for j in range(N))


def flat(A):
    return [A[i][j] for i in range(N) for j in range(N)]


def rank_int(rows):
    """整数矩阵（行向量列表）的秩，高斯消元。"""
    M = [r[:] for r in rows]
    n = len(M)
    m = len(M[0])
    r = 0
    for c in range(m):
        piv = None
        for i in range(r, n):
            if M[i][c] != 0:
                piv = i
                break
        if piv is None:
            continue
        M[r], M[piv] = M[piv], M[r]
        pv = M[r][c]
        for i in range(r + 1, n):
            if M[i][c] != 0:
                f = M[i][c] // pv if pv != 0 else 0
                # 用精确消元
                a, b = M[i][c], pv
                g = 1
                while True:
                    # 逐行线性组合，保持整数
                    break
                M[i] = [b * M[i][k] - a * M[r][k] for k in range(m)]
        r += 1
        if r == n:
            break
    return r


# ------------------------------------------------------------
# 基：Cartan 4 个 + 根向量 20 个
# ------------------------------------------------------------
CARTAN = []
CARTAN_NAMES = []
for i in range(N - 1):
    v = [0] * N
    v[i] = 1
    v[i + 1] = -1
    CARTAN.append(diag(v))
    CARTAN_NAMES.append("h_%d" % (i + 1))

ROOTS = [(a, b) for a in range(N) for b in range(N) if a != b]
BASIS = CARTAN + [E(a, b) for (a, b) in ROOTS]
BASIS_NAMES = CARTAN_NAMES + ["E_%d%d" % (a + 1, b + 1) for (a, b) in ROOTS]
NB = len(BASIS)  # 24

C4 = [[2 if i == j else (-1 if abs(i - j) == 1 else 0) for j in range(N - 1)]
      for i in range(N - 1)]


def decompose(M):
    """把迹零 5x5 矩阵分解到 BASIS 上，返回长度 NB 的系数向量。"""
    coef = [0] * NB
    for idx, (a, b) in enumerate(ROOTS):
        coef[len(CARTAN) + idx] = M[a][b]
    d = [M[i][i] for i in range(N)]
    lam = [0] * (N - 1)
    acc = 0
    for i in range(N - 1):
        acc += d[i]
        lam[i] = acc
    if d[N - 1] != -lam[N - 2]:
        return None  # 非迹零
    for i in range(N - 1):
        coef[i] = lam[i]
    return coef


# ============================================================
print("=== H 根数据、Chevalley 实现与 Killing 型 ===")

# H1 矩阵单位括号公式
ok = True
for (a, b) in ROOTS:
    for (c, d) in ROOTS:
        lhs = comm(E(a, b), E(c, d))
        rhs = zeros()
        if b == c:
            rhs = add(rhs, E(a, d))
        if d == a:
            rhs = sub(rhs, E(c, b))
        if not eq(lhs, rhs):
            ok = False
check("H1 [E_ab,E_cd] = δ_bc E_ad − δ_da E_cb（全部 20×20 对）", ok)

# H2 根性质 [diag(h), E_ab] = (h_a−h_b) E_ab
ok = True
for hi in range(N - 1):
    for (a, b) in ROOTS:
        lhs = comm(CARTAN[hi], E(a, b))
        w = (1 if a == hi else 0) - (1 if a == hi + 1 else 0) \
            - ((1 if b == hi else 0) - (1 if b == hi + 1 else 0))
        if not eq(lhs, scale(w, E(a, b))):
            ok = False
check("H2 [h_i, E_ab] = α_ab(h_i) E_ab（4×20）", ok)

# H3 Chevalley 关系
e_gen = [E(i, i + 1) for i in range(N - 1)]
f_gen = [E(i + 1, i) for i in range(N - 1)]
ok = True
for i in range(N - 1):
    for j in range(N - 1):
        if not eq(comm(CARTAN[i], e_gen[j]), scale(C4[i][j], e_gen[j])):
            ok = False
        if not eq(comm(CARTAN[i], f_gen[j]), scale(-C4[i][j], f_gen[j])):
            ok = False
        target = CARTAN[i] if i == j else zeros()
        if not eq(comm(e_gen[i], f_gen[j]), target):
            ok = False
check("H3 Chevalley：[h_i,e_j]=C_ij e_j、[h_i,f_j]=−C_ij f_j、[e_i,f_j]=δ_ij h_i", ok)

# H4 Serre 关系
ok = True
for i in range(N - 1):
    for j in range(N - 1):
        if i == j:
            continue
        exp = 1 - C4[i][j]
        cur = e_gen[j]
        for _ in range(exp):
            cur = comm(e_gen[i], cur)
        if not eq(cur, zeros()):
            ok = False
        cur = f_gen[j]
        for _ in range(exp):
            cur = comm(f_gen[i], cur)
        if not eq(cur, zeros()):
            ok = False
check("H4 Serre：(ad e_i)^{1−C_ij}(e_j)=0 与 (ad f_i)^{1−C_ij}(f_j)=0（i≠j）", ok)

# H5 Killing 型 B(X,Y)=tr(ad X ad Y) = 10 tr(XY)
AD = []
for X in BASIS:
    A = [[0] * NB for _ in range(NB)]
    for j in range(NB):
        c = decompose(comm(X, BASIS[j]))
        if c is None:
            AD = None
            break
        for i in range(NB):
            A[i][j] = c[i]
    if AD is None:
        break
    AD.append(A)

if AD is None:
    check("H5 Killing 型 B = 10 tr(XY)（全部 24×24 基对）", False, "分解失败")
else:
    ok = True
    bad = 0
    for i in range(NB):
        for j in range(NB):
            val = 0
            Ai, Aj = AD[i], AD[j]
            for k in range(NB):
                s = 0
                for m in range(NB):
                    s += Ai[k][m] * Aj[m][k]
                val += s
            if val != 10 * tr(mul(BASIS[i], BASIS[j])):
                ok = False
                bad += 1
    check("H5 Killing 型 B(X,Y)=tr(adX adY)=10 tr(XY)（全部 24×24 基对）", ok,
          "不符对数 = %d" % bad)

# H6 Killing 型在简单根基下的 Gram = 10 C_4
ok = True
for i in range(N - 1):
    for j in range(N - 1):
        if 10 * tr(mul(CARTAN[i], CARTAN[j])) != 10 * C4[i][j]:
            ok = False
check("H6 简单根的 Killing-Gram = 10 C_4（B|_h = 10 id_H）", ok,
      "B(h_1,h_1)=%d, B(h_1,h_2)=%d" % (10 * tr(mul(CARTAN[0], CARTAN[0])),
                                      10 * tr(mul(CARTAN[0], CARTAN[1]))))

# H7 通道层度量 Θ|_H 与 B|_h 的比例
PAIRS = [(a, b) for a in range(N) for b in range(a + 1, N)]


def alpha_vec(p):
    a, b = p
    v = [0] * N
    v[a] += 1
    v[b] -= 1
    return v


def theta(w):
    """Θ = Σ_p w_p α_p ⊗ α_p（Fraction 5x5）。"""
    M = [[Fraction(0)] * N for _ in range(N)]
    for p in PAIRS:
        v = alpha_vec(p)
        for i in range(N):
            for j in range(N):
                M[i][j] += w[p] * v[i] * v[j]
    return M


def quad(M, u, v):
    return sum(u[i] * M[i][j] * v[j] for i in range(N) for j in range(N))


def hvec(i):
    v = [Fraction(0)] * N
    v[i] += 1
    v[i + 1] -= 1
    return v


def eucl(u, v):
    return sum(x * y for x, y in zip(u, v))


w_eq = Fraction(3, 7)
Th = theta({p: w_eq for p in PAIRS})
ok = True
for i in range(N - 1):
    for j in range(N - 1):
        lhs = quad(Th, hvec(i), hvec(j))
        rhs = (w_eq / 2) * 10 * eucl(hvec(i), hvec(j))
        if lhs != rhs:
            ok = False
check("H7 等权时 Θ|_H = (w/2)·B|_h（Θ|_H = 5w id_H，B|_h = 10 id_H）", ok,
      "w = %s，比值 = %s" % (str(w_eq), str(w_eq / 2)))

w_ne = {p: Fraction(1, 2) for p in PAIRS}
w_ne[PAIRS[0]] = Fraction(1, 3)
Th2 = theta(w_ne)
prop = True
c0 = None
for i in range(N - 1):
    for j in range(N - 1):
        if C4[i][j] != 0:
            c = quad(Th2, hvec(i), hvec(j)) / Fraction(C4[i][j])
            if c0 is None:
                c0 = c
            elif c != c0:
                prop = False
check("H7b 非等权时 Θ|_H 不与 B|_h 成比例（即不与 C_4 成比例）", not prop,
      "首非零比 = %s" % str(c0))

# H8 维数核对与 Cartan 分解
so5 = [sub(E(a, b), E(b, a)) for (a, b) in PAIRS]
sym = [add(E(a, b), E(b, a)) for (a, b) in PAIRS]
p_basis = CARTAN + sym
rank_so = rank_int([flat(M) for M in so5])
rank_p = rank_int([flat(M) for M in p_basis])
rank_all = rank_int([flat(M) for M in so5 + p_basis])
check("H8 维数：24 = 4 + 10 + 10；Cartan 分解 so(5) 10 ⊕ p 14，直和维数 24",
      rank_so == 10 and rank_p == 14 and rank_all == 24,
      "rank so(5)=%d, rank p=%d, rank 直和=%d" % (rank_so, rank_p, rank_all))

# H9 su(5) 上 Killing 型负定（紧实实形式）
def cmul(A, B):
    return [[sum(A[i][k] * B[k][j] for k in range(N)) for j in range(N)]
            for i in range(N)]


def ctr(A):
    return sum(A[i][i] for i in range(N))


def cE(a, b):
    return [[complex(1.0 if (i == a and j == b) else 0.0) for j in range(N)]
            for i in range(N)]


def cdiag(v):
    return [[complex(v[i] if i == j else 0.0) for j in range(N)]
            for i in range(N)]


I = complex(0.0, 1.0)
su_basis = []
for i in range(N - 1):
    v = [0] * N
    v[i] = 1
    v[i + 1] = -1
    su_basis.append([[I * x for x in row] for row in cdiag(v)])
for (a, b) in PAIRS:
    su_basis.append([[cE(a, b)[i][j] - cE(b, a)[i][j] for j in range(N)]
                     for i in range(N)])
for (a, b) in PAIRS:
    su_basis.append([[I * (cE(a, b)[i][j] + cE(b, a)[i][j])
                      for j in range(N)] for i in range(N)])

G = [[0j] * len(su_basis) for _ in su_basis]
for i in range(len(su_basis)):
    for j in range(len(su_basis)):
        G[i][j] = 10 * ctr(cmul(su_basis[i], su_basis[j]))

imag_max = max(abs(G[i][j].imag) for i in range(len(G)) for j in range(len(G)))
sym_err = max(abs(G[i][j] - G[j][i]) for i in range(len(G))
              for j in range(len(G)))


def cholesky(A):
    """实对称正定性的 Cholesky 检验；失败返回 None。"""
    n = len(A)
    L = [[0.0] * n for _ in range(n)]
    for i in range(n):
        for j in range(i + 1):
            s = A[i][j]
            for k in range(j):
                s -= L[i][k] * L[j][k]
            if i == j:
                if s <= 1e-12:
                    return None
                L[i][j] = s ** 0.5
            else:
                L[i][j] = s / L[j][j]
    return L


negG = [[-G[i][j].real for j in range(len(G))] for i in range(len(G))]
chol = cholesky(negG)
diag_neg = all(G[i][i].real < -1e-9 for i in range(len(G)))
# 注意：i·diag(h_i) 这组基在 tr 下不正交（⟨h_i,h_{i+1}⟩=−1），
# 故非对角元不全为零；负定性须由 −G 的 Cholesky 分解给出。
check("H9 su(5)（实维 24）上 Killing 型负定：G 实、对称、−G 正定（Cholesky）",
      len(su_basis) == 24 and imag_max < 1e-9 and sym_err < 1e-9
      and chol is not None and diag_neg,
      "维数=%d, max|Im|=%.2e, 对称残差=%.2e, −G Cholesky=%s, 对角元=%s" % (
          len(su_basis), imag_max, sym_err,
          "成功" if chol is not None else "失败",
          ", ".join("%.1f" % G[i][i].real for i in (0, 4, 14))))

# H10 权空间：5 的权 k_a 与 Λ²5 的权 k_a+k_b
kvec = []
for a in range(N):
    v = [Fraction(-1, N)] * N
    v[a] += 1
    kvec.append(v)

sum_k = [sum(kvec[a][i] for a in range(N)) for i in range(N)]
ok = all(x == 0 for x in sum_k)
inner_ab = {}
for a in range(N):
    for b in range(N):
        inner_ab[(a, b)] = eucl(kvec[a], kvec[b])
ok2 = all(inner_ab[(a, b)] == Fraction(-1, 5) for a in range(N)
          for b in range(N) if a != b)
ok3 = all(inner_ab[(a, a)] == Fraction(4, 5) for a in range(N))
check("H10 5 的权 k_a=e_a−(1/5)1：Σk_a=0，⟨k_a,k_b⟩=−1/5（a≠b），|k_a|²=4/5",
      ok and ok2 and ok3,
      "|k_a−k_b|² = %s" % str(inner_ab[(0, 0)] + inner_ab[(1, 1)]
                              - 2 * inner_ab[(0, 1)]))

# H11 正根集 ≠ Λ²5 权集（分栏）
lam2 = []
for (a, b) in PAIRS:
    lam2.append([kvec[a][i] + kvec[b][i] for i in range(N)])
pos_root = [alpha_vec(p) for p in PAIRS]
nrm_lam2 = set()
for v in lam2:
    nrm_lam2.add(eucl(v, v))
inner_lam2 = set()
for p1 in PAIRS:
    for p2 in PAIRS:
        if p1[0] == p2[0] and p1[1] != p2[1]:
            v1 = [kvec[p1[0]][i] + kvec[p1[1]][i] for i in range(N)]
            v2 = [kvec[p2[0]][i] + kvec[p2[1]][i] for i in range(N)]
            inner_lam2.add(eucl(v1, v2))
set_root = set(tuple(v) for v in pos_root)
set_lam2 = set(tuple(v) for v in lam2)
check("H11 正根集（|α|²=2）≠ Λ²5 权集（|k_a+k_b|²=6/5，内积 1/5）",
      nrm_lam2 == {Fraction(6, 5)} and inner_lam2 == {Fraction(1, 5)}
      and set_root.isdisjoint(set_lam2),
      "|Λ²权|²=%s, ⟨共用一指标⟩=%s, 交集=%d" % (
          str(sorted(nrm_lam2)), str(sorted(inner_lam2)),
          len(set_root & set_lam2)))

# H12 根的个数与长度
root_norms = set()
for (a, b) in ROOTS:
    v = alpha_vec((a, b))
    root_norms.add(eucl(v, v))
check("H12 根系：20 个根（10 正 10 负），全部 |α|²=2（单长）",
      len(ROOTS) == 20 and root_norms == {Fraction(2)},
      "根数=%d, 范数集=%s" % (len(ROOTS), str(sorted(root_norms))))

# H13 巧合标注：2n = |Φ^+| 仅在 n=5 成立
rows = []
ok = True
for n in (3, 4, 5, 6, 7):
    lhs = 2 * n
    rhs = n * (n - 1) // 2
    rows.append((n, lhs, rhs, lhs == rhs))
    if (n == 5) != (lhs == rhs):
        ok = False
check("H13 巧合标注：2n = |Φ⁺| 仅 n=5 成立（n²−5n=0 → n=5）", ok,
      "; ".join("n=%d: 2n=%d, |Φ⁺|=%d, 相等=%s" % r for r in rows))

# H14 伴随表示权分解 24 = 4 + 20
check("H14 伴随表示权分解：24 = 4（零权，重数 4）+ 20（根）",
      NB == 24 and len(ROOTS) == 20 and len(CARTAN) == 4,
      "dim = %d = %d + %d" % (NB, len(CARTAN), len(ROOTS)))


# ============================================================
# 展开侧：分块 5 = 3 + 2 的子代数链（命题 T17、T18）
# ============================================================
print("")
print("=== I 分块 5=3+2 的子代数链 ===")

I3 = [0, 1, 2]
I2 = [3, 4]


def coords_in(basis_list, M):
    """把矩阵 M 表为 basis_list 的线性组合（Fraction 高斯消元）；不在张成空间内返回 None。"""
    n = len(basis_list)
    A = [[Fraction(flat(B)[i]) for B in basis_list] + [Fraction(flat(M)[i])]
         for i in range(N * N)]
    r = 0
    piv = []
    for c in range(n):
        p = None
        for i in range(r, len(A)):
            if A[i][c] != 0:
                p = i
                break
        if p is None:
            return None
        A[r], A[p] = A[p], A[r]
        pv = A[r][c]
        A[r] = [x / pv for x in A[r]]
        for i in range(len(A)):
            if i != r and A[i][c] != 0:
                f = A[i][c]
                A[i] = [A[i][k] - f * A[r][k] for k in range(n + 1)]
        piv.append(c)
        r += 1
    for i in range(r, len(A)):
        if A[i][n] != 0:
            return None
    cvec = [Fraction(0)] * n
    for idx, c in enumerate(piv):
        cvec[c] = A[idx][n]
    return cvec


def killing_on(basis_list):
    """子空间（假定为子代数）上的 Killing 型矩阵 B_ij = tr(ad X_i ad X_j)。"""
    d = len(basis_list)
    ad = []
    for X in basis_list:
        Am = [[Fraction(0)] * d for _ in range(d)]
        for j in range(d):
            c = coords_in(basis_list, comm(X, basis_list[j]))
            if c is None:
                return None
            for i in range(d):
                Am[i][j] = c[i]
        ad.append(Am)
    Bm = [[Fraction(0)] * d for _ in range(d)]
    for i in range(d):
        for j in range(d):
            s = Fraction(0)
            for k in range(d):
                for m in range(d):
                    s += ad[i][k][m] * ad[j][m][k]
            Bm[i][j] = s
    return Bm


def block_diag_vec(lam3, lam2):
    """I3 上取常数 lam3、I2 上取常数 lam2 的迹零对角向量。"""
    v = [0] * N
    for a in I3:
        v[a] = lam3
    for a in I2:
        v[a] = lam2
    return v


# g3：I3 内的 6 个根向量 + 2 个对角（I3 内迹零）
g3 = [E(a, b) for a in I3 for b in I3 if a != b]
g3 += [diag([1, -1, 0, 0, 0]), diag([1, 0, -1, 0, 0])]
# g2：I2 内的 2 个根向量 + 1 个对角（I2 内迹零）
g2 = [E(a, b) for a in I2 for b in I2 if a != b]
g2 += [diag([0, 0, 0, 1, -1])]
# g1：一维阿贝尔，u 在每块内为常数，3·2 + 2·(−3) = 0
u_vec = block_diag_vec(2, -3)
g1 = [diag(u_vec)]
# 跨块：3×2 + 2×3 = 12
cross = [E(a, b) for a in I3 for b in I2] + [E(a, b) for a in I2 for b in I3]

# I1 维数与直和
r3 = rank_int([flat(M) for M in g3])
r2 = rank_int([flat(M) for M in g2])
r1 = rank_int([flat(M) for M in g1])
rc = rank_int([flat(M) for M in cross])
rall = rank_int([flat(M) for M in g3 + g2 + g1 + cross])
check("I1 维数：8 + 3 + 1 + 12 = 24，直和（分块 5=3+2）",
      r3 == 8 and r2 == 3 and r1 == 1 and rc == 12 and rall == 24,
      "rank g3=%d, g2=%d, g1=%d, 跨块=%d, 直和=%d" % (r3, r2, r1, rc, rall))

# I2 子代数封闭性（g3 ⊕ g2 ⊕ g1）
sub12 = g3 + g2 + g1
ok = True
for i in range(len(sub12)):
    for j in range(len(sub12)):
        if coords_in(sub12, comm(sub12[i], sub12[j])) is None:
            ok = False
check("I2 g3⊕g2⊕g1 对括号封闭（12 维子代数）", ok,
      "基对数 = %d" % (len(sub12) ** 2))

# I3 g1 与 g3⊕g2 逐元素对易
ok = True
for X in g1:
    for Y in g3 + g2:
        if not eq(comm(X, Y), zeros()):
            ok = False
check("I3 [g1, g3⊕g2] = 0（u 在每块内为常数）", ok)

# I4 Cartan 秩分解 4 = 2 + 1 + 1
h3 = [diag([1, -1, 0, 0, 0]), diag([1, 0, -1, 0, 0])]
h2 = [diag([0, 0, 0, 1, -1])]
h1 = [diag(u_vec)]
rh = rank_int([flat(M) for M in h3 + h2 + h1])
check("I4 Cartan 秩分解：4 = 2（su(3)）+ 1（su(2)）+ 1（u(1)）",
      rank_int([flat(M) for M in h3]) == 2 and rank_int([flat(M) for M in h2]) == 1
      and rh == 4, "rank H 子块直和 = %d" % rh)

# I5 子代数确为 sl(3) / sl(2)：Killing 型 = 2n tr(XY)
B3 = killing_on(g3)
B2 = killing_on(g2)
ok3 = ok2 = False
if B3 is not None:
    ok3 = all(B3[i][j] == 6 * tr(mul(g3[i], g3[j]))
              for i in range(len(g3)) for j in range(len(g3)))
if B2 is not None:
    ok2 = all(B2[i][j] == 4 * tr(mul(g2[i], g2[j]))
              for i in range(len(g2)) for j in range(len(g2)))
check("I5 g3 ≅ sl(3)（Killing = 6 tr）、g2 ≅ sl(2)（Killing = 4 tr）",
      ok3 and ok2, "g3: %s, g2: %s" % (ok3, ok2))

# I6 跨块不是子代数：括号落回 g3⊕g2⊕g1
ok_in = True
ok_cross = False
for i in range(len(cross)):
    for j in range(len(cross)):
        C = comm(cross[i], cross[j])
        if coords_in(sub12, C) is not None:
            ok_cross = True
        elif coords_in(cross, C) is None and not eq(C, zeros()):
            ok_in = False
check("I6 跨块 12 维不是子代数：括号落回 g3⊕g2⊕g1", ok_in and ok_cross,
      "跨块元数 = %d = 2×3×2" % len(cross))


# ============================================================
# 权格、根格与量子化条件（命题 T19、T20）
# ============================================================
print("")
print("=== J 权格、根格与量子化条件 ===")


def fvec(v):
    return [Fraction(x) for x in v]


def fsub(u, v):
    return [x - y for x, y in zip(u, v)]


def fdot(u, v):
    return sum(x * y for x, y in zip(u, v))


def alpha_f(j):
    """简单根 alpha_j = e_j − e_{j+1}（0 起指标）。"""
    v = [Fraction(0)] * N
    v[j] += 1
    v[j + 1] -= 1
    return v


def pair_alpha(v, j):
    """⟨v, alpha_j⟩ = v_j − v_{j+1}。"""
    return v[j] - v[j + 1]


def in_Q(v):
    """根格 Q = {x ∈ Z^5 : Σx = 0}（A_4）。"""
    return all(x.denominator == 1 for x in v) and sum(v) == 0


def in_P(v):
    """权格 P = {x : ⟨x, alpha_j⟩ ∈ Z, ∀j}。"""
    return all(pair_alpha(v, j).denominator == 1 for j in range(N - 1))


def det_frac(M):
    n = len(M)
    A = [row[:] for row in M]
    d = Fraction(1)
    for c in range(n):
        p = None
        for i in range(c, n):
            if A[i][c] != 0:
                p = i
                break
        if p is None:
            return Fraction(0)
        if p != c:
            A[c], A[p] = A[p], A[c]
            d = -d
        d *= A[c][c]
        pv = A[c][c]
        for i in range(c + 1, n):
            if A[i][c] != 0:
                f = A[i][c] / pv
                A[i] = [A[i][k] - f * A[c][k] for k in range(n)]
    return d


# 基本权 omega_i = (e_1+...+e_i) − (i/5)·1
OMEGA = []
for i in range(1, N):
    v = [Fraction(0)] * N
    for a in range(i):
        v[a] += 1
    for a in range(N):
        v[a] -= Fraction(i, N)
    OMEGA.append(v)

# J1 ⟨omega_i, alpha_j⟩ = delta_ij
ok = True
for i in range(N - 1):
    for j in range(N - 1):
        want = Fraction(1) if i == j else Fraction(0)
        if pair_alpha(OMEGA[i], j) != want:
            ok = False
check("J1 基本权 ω_i 满足 ⟨ω_i,α_j⟩=δ_ij（4×4）", ok,
      "ω_1 = %s" % str([str(x) for x in OMEGA[0]]))

# J2 指数 [P:Q] = |det C_4| = 5
C4f = [[Fraction(C4[i][j]) for j in range(N - 1)] for i in range(N - 1)]
dC4 = det_frac(C4f)
check("J2 指数 [P:Q] = |det C_4| = 5", dC4 == 5, "det C_4 = %s" % str(dC4))

# J3 陪集阶 5 → 中心 Z_5
w1 = OMEGA[0]
five_w1 = [5 * x for x in w1]
orders = []
for m in (1, 2, 3, 4, 5):
    mv = [m * x for x in w1]
    orders.append((m, in_Q(mv)))
ok = (not in_Q(w1)) and in_Q(five_w1) and all(
    (not o) for (m, o) in orders if m < 5)
check("J3 ω_1 ∉ Q 而 5ω_1 ∈ Q（m=1..4 均 ∉ Q）→ P/Q 的陪集阶 5，中心 Z_5", ok,
      "; ".join("m=%d ∈Q=%s" % (m, o) for (m, o) in orders))

# J4 权 k_a 的陪集归属
kfrac = [[Fraction(x) for x in kvec[a]] for a in range(N)]
ok1 = all(in_Q(fsub(kfrac[a], w1)) for a in range(N))
ok2 = (kfrac[0] == w1)
w4 = OMEGA[N - 2]
ok3 = all(in_Q(fsub([Fraction(-x) for x in kfrac[a]], w4)) for a in range(N))
ok4 = in_Q(fsub(w4, [Fraction(-x) for x in w1]))
check("J4 k_a ∈ ω_1+Q（a=1..5）、k_1=ω_1；−k_a ∈ ω_4+Q；ω_4 ≡ −ω_1 (mod Q)",
      ok1 and ok2 and ok3 and ok4,
      "k_1∈ω_1+Q=%s, −k_a∈ω_4+Q=%s, ω_4≡−ω_1=%s" % (ok1, ok3, ok4))

# J5 最高根与 Dynkin 标记
theta = [Fraction(0)] * N
for j in range(N - 1):
    for a in range(N):
        theta[a] += alpha_f(j)[a]
dyn = [pair_alpha(theta, j) for j in range(N - 1)]
check("J5 最高根 θ=e_1−e_5 的 Dynkin 标记 (1,0,0,1)",
      theta[0] == 1 and theta[N - 1] == -1 and all(x == 0 for x in theta[1:N - 1])
      and dyn == [Fraction(1), Fraction(0), Fraction(0), Fraction(1)],
      "θ = %s, 标记 = %s" % (str([str(x) for x in theta]),
                            str([str(x) for x in dyn])))

# J6 可积条件：Dynkin 标记为非负整数
dyn_w1 = [pair_alpha(w1, j) for j in range(N - 1)]
dyn_w4 = [pair_alpha(w4, j) for j in range(N - 1)]
ok = (dyn_w1 == [Fraction(1), Fraction(0), Fraction(0), Fraction(0)]
      and dyn_w4 == [Fraction(0), Fraction(0), Fraction(0), Fraction(1)]
      and all(x.denominator == 1 and x >= 0 for x in dyn_w1 + dyn_w4 + dyn))
check("J6 可积（最高权）条件：Dynkin 标记为非负整数；ω_1=(1,0,0,0)、ω_4=(0,0,0,1)、θ=(1,0,0,1)",
      ok, "ω_1=%s, ω_4=%s" % (str([str(x) for x in dyn_w1]),
                              str([str(x) for x in dyn_w4])))

# J7 通道层十类配对落在根格；k_a − k_b = alpha_ab
ok = True
for (a, b) in PAIRS:
    v = [Fraction(x) for x in alpha_vec((a, b))]
    if not in_Q(v):
        ok = False
    if fsub(kfrac[a], kfrac[b]) != v:
        ok = False
check("J7 十类配对 α_ab ∈ Q（根格），且 k_a − k_b = α_ab", ok)

# J8 权格整性：P 中元素与根的内积全为整数
ok = all(in_P(w) for w in OMEGA) and all(
    pair_alpha(w, j).denominator == 1 for w in OMEGA for j in range(N - 1))
check("J8 权格整性：⟨ω_i,α_j⟩ ∈ Z（∀i,j），ω_i ∈ P", ok)


# ============================================================
# 分块、边与 U(1) 生成元（命题 T21–T23）
# ============================================================
print("")
print("=== K 分块、边与 U(1) 生成元 ===")


def mmul(A, B):
    n = len(A)
    return [[sum(A[i][k] * B[k][j] for k in range(n)) for j in range(n)]
            for i in range(n)]


def bracket(A, B):
    AB = mmul(A, B)
    BA = mmul(B, A)
    return [[AB[i][j] - BA[i][j] for j in range(5)] for i in range(5)]


def unit(i, j):
    M = [[0j] * 5 for _ in range(5)]
    M[i][j] = 1 + 0j
    return M


def diag(v):
    return [[complex(v[i]) if i == j else 0j for j in range(5)] for i in range(5)]


def is_zero(M, tol=1e-12):
    return all(abs(M[i][j]) < tol for i in range(5) for j in range(5))


def in_block_support(M, I3, I2, tol=1e-12):
    """只允许块对角支撑：I3×I3 或 I2×I2。"""
    for i in range(5):
        for j in range(5):
            if abs(M[i][j]) > tol:
                if not ((i in I3 and j in I3) or (i in I2 and j in I2)):
                    return False
    return True


def block_basis(I3, I2):
    """块内 12 维基：sl(3)（8）+ sl(2)（3）+ u(1)（1）。"""
    B = []
    for (i, j) in [(a, b) for a in I3 for b in I3 if a < b]:
        B.append(unit(i, j))
        B.append(unit(j, i))
    v = [0] * 5
    v[I3[0]] = 1
    v[I3[1]] = -1
    B.append(diag(v))
    v = [0] * 5
    v[I3[0]] = 1
    v[I3[1]] = 1
    v[I3[2]] = -2
    B.append(diag(v))
    for (i, j) in [(a, b) for a in I2 for b in I2 if a < b]:
        B.append(unit(i, j))
        B.append(unit(j, i))
    v = [0] * 5
    v[I2[0]] = 1
    v[I2[1]] = -1
    B.append(diag(v))
    u = [0] * 5
    for a in I3:
        u[a] = 2
    for a in I2:
        u[a] = -3
    B.append(diag(u))
    return B, u


def cross_basis(I3, I2):
    B = []
    for a in I3:
        for b in I2:
            B.append(unit(a, b))
            B.append(unit(b, a))
    return B


def perms5():
    out = []

    def rec(cur, rest):
        if not rest:
            out.append(tuple(cur))
            return
        for x in rest:
            rec(cur + [x], [y for y in rest if y != x])
    rec([], list(range(5)))
    return out


ALLP = perms5()
SPLITS = []
for (a, b) in PAIRS:
    I2 = (a, b)
    I3 = tuple(x for x in range(5) if x not in I2)
    SPLITS.append((I3, I2))

# K1 分拆与边一一对应
ok = (len(SPLITS) == 10) and (len(set(SPLITS)) == 10)
for (I3, I2) in SPLITS:
    if set(I3) | set(I2) != set(range(5)) or set(I3) & set(I2):
        ok = False
    if len(I3) != 3 or len(I2) != 2:
        ok = False
check("K1 3+2 分拆共 10 种，与十类配对一一对应（边 {a,b} ↔ 补集 | {a,b}）", ok,
      "分拆数 = %d" % len(set(SPLITS)))

# K2 分拆的 S_5 轨道为单轨道（稳定子阶 12）
base = SPLITS[0]
stab = [p for p in ALLP
        if set(p[i] for i in base[0]) == set(base[0])
        and set(p[i] for i in base[1]) == set(base[1])]
orbit = set()
for p in ALLP:
    I3n = tuple(sorted(p[i] for i in base[0]))
    I2n = tuple(sorted(p[i] for i in base[1]))
    orbit.add((I3n, I2n))
check("K2 分拆的 S_5-轨道为单轨道：稳定子阶 12、轨道大小 10",
      len(stab) == 12 and len(orbit) == 10 and orbit == set(SPLITS),
      "稳定子阶 = %d，轨道大小 = %d" % (len(stab), len(orbit)))

# K3 u(1) 生成元：块内常值、迹零、10 个互不相同
U_list = []
ok = True
for (I3, I2) in SPLITS:
    _, u = block_basis(I3, I2)
    U_list.append(tuple(u))
    if sum(u) != 0:
        ok = False
    if any(u[a] != 2 for a in I3) or any(u[a] != -3 for a in I2):
        ok = False
check("K3 每个分拆给出块常值迹零生成元 u（I3 上 2、I2 上 −3），10 个互不相同",
      ok and len(set(U_list)) == 10, "互异 u 数 = %d" % len(set(U_list)))

# K4 全部 10 个分拆：12 维块内对括号封闭、跨块 12 维、[u, 块内] = 0
ok_dim = True
ok_close = True
ok_comm = True
for (I3, I2) in SPLITS:
    B, u = block_basis(I3, I2)
    C = cross_basis(I3, I2)
    if len(B) != 12 or len(C) != 12:
        ok_dim = False
    U = diag(u)
    for x in B:
        if not is_zero(bracket(U, x)):
            ok_comm = False
    for i in range(len(B)):
        for j in range(len(B)):
            Br = bracket(B[i], B[j])
            if not in_block_support(Br, I3, I2):
                ok_close = False
check("K4 全部 10 个分拆：块内 12 维 + 跨块 12 维 = 24；144 基对括号留在块对角支撑内",
      ok_dim and ok_close, "维数 %s，封闭 %s" % (ok_dim, ok_close))
check("K5 [u(1), 块内 12 维] = 0（对全部 10 个分拆、12 个基元逐一验证）", ok_comm)

# K6 ⟨u, k_a⟩ = u_a；秩分解 4 = 2+1+1
I3, I2 = SPLITS[0]
_, u0 = block_basis(I3, I2)
ok = True
for a in range(N):
    val = sum(u0[i] * kfrac[a][i] for i in range(N))
    if val != u0[a]:
        ok = False
check("K6 ⟨u, k_a⟩ = u_a（a∈I3 取 2、a∈I2 取 −3）；块内 Cartan 维数 2+1+1=4",
      ok, "u = %s" % str(u0))

# K7 外部对照（不入理论）：标准模型超荷在 5 上的权与 u 成比例
# 外部对照取标准指认：Y_a = −1/3（a∈I3，色指标）、Y_a = 1/2（a∈I2，弱二重态）
Y5 = [Fraction(-1, 3) if a in I3 else Fraction(1, 2) for a in range(N)]
ok = all(Fraction(u0[a]) == -6 * Y5[a] for a in range(N))
check("K7 外部对照（不入理论）：u = −6·Y，Y 在 I3 上取 −1/3、在 I2 上取 1/2（标准模型超荷在 5 上的权）",
      ok, "逐分量比值 = %s" % str([str(Fraction(u0[a]) / Y5[a]) for a in range(N)]))


# ============================================================
# Λ²5 的 U(1) 权、4+1 分块对照与分块族（命题 T24–T26）
# ============================================================
print("")
print("=== L Λ²5 的 U(1) 权、4+1 分块对照与分块族 ===")


def block_basis_pq(Ip, Iq):
    """一般分块 (p,q) 的块内基：sl(p) ⊕ sl(q) ⊕ u(1)。"""
    B = []
    for I in (Ip, Iq):
        for i in range(len(I)):
            for j in range(i + 1, len(I)):
                B.append(unit(I[i], I[j]))
                B.append(unit(I[j], I[i]))
    for I in (Ip, Iq):
        m = len(I)
        for i in range(m - 1):
            v = [0] * 5
            v[I[i]] = 1
            v[I[m - 1]] = -1
            B.append(diag(v))
    p, q = len(Ip), len(Iq)
    u = [0] * 5
    for a in Ip:
        u[a] = q
    for a in Iq:
        u[a] = -p
    B.append(diag(u))
    return B, u


def cross_basis_pq(Ip, Iq):
    B = []
    for a in Ip:
        for b in Iq:
            B.append(unit(a, b))
            B.append(unit(b, a))
    return B


def lambda2_weights(u, Ip, Iq):
    """Λ²5 的 10 个权在 u 下的取值，按（跨块、Ip 块内、Iq 块内）分组。"""
    cross, ip_in, iq_in = [], [], []
    for (a, b) in PAIRS:
        w = u[a] + u[b]
        if a in Ip and b in Ip:
            ip_in.append(w)
        elif a in Iq and b in Iq:
            iq_in.append(w)
        else:
            cross.append(w)
    return cross, ip_in, iq_in


# L1 Λ²5 在 3+2 分块下的 u(1) 权分解
I3, I2 = SPLITS[0]
_, u32 = block_basis_pq(I3, I2)
c32, p32, q32 = lambda2_weights(u32, I3, I2)
ok = (len(c32) == 6 and len(p32) == 3 and len(q32) == 1
      and all(x == -1 for x in c32) and all(x == 4 for x in p32)
      and all(x == -6 for x in q32))
check("L1 Λ²5 在 3+2 分块下：跨块 6 个权 −1、I3 块内 3 个权 4、I2 块内 1 个权 −6（合计 10）",
      ok, "分组大小 = %d/%d/%d" % (len(c32), len(p32), len(q32)))

# L2 外部对照：Λ²5 的 u 权与标准 10 的超荷权成比例
Ycross = Fraction(-1, 3) + Fraction(1, 2)
Yip = Fraction(-1, 3) + Fraction(-1, 3)
Yiq = Fraction(1, 2) + Fraction(1, 2)
ok = (Fraction(-1) == -6 * Ycross and Fraction(4) == -6 * Yip
      and Fraction(-6) == -6 * Yiq)
check("L2 外部对照（不入理论）：Λ²5 的 u 权 (−1,4,−6) = −6·(1/6,−2/3,1)（标准 10 的超荷权）",
      ok, "Y 权 = (%s, %s, %s)" % (str(Ycross), str(Yip), str(Yiq)))

# L3 4+1 分块：5 种分拆，块内 16 维 + 跨块 8 维 = 24，括号封闭
SPLITS41 = []
for b in range(5):
    Iq = (b,)
    Ip = tuple(x for x in range(5) if x != b)
    SPLITS41.append((Ip, Iq))
ok_dim = True
ok_close = True
ok_comm = True
for (Ip, Iq) in SPLITS41:
    B, u41 = block_basis_pq(Ip, Iq)
    C = cross_basis_pq(Ip, Iq)
    if len(B) != 16 or len(C) != 8:
        ok_dim = False
    U = diag(u41)
    for x in B:
        if not is_zero(bracket(U, x)):
            ok_comm = False
    for i in range(len(B)):
        for j in range(len(B)):
            if not in_block_support(bracket(B[i], B[j]), Ip, Iq):
                ok_close = False
check("L3 4+1 分块（5 种）：块内 16 维（sl(4) 15 ⊕ u(1) 1）+ 跨块 8 维 = 24；256 基对括号留在块对角支撑内",
      ok_dim and ok_close, "维数 %s，封闭 %s" % (ok_dim, ok_close))
check("L4 4+1 分块：[u(1), 块内 16 维] = 0（5 个分拆、16 个基元逐一验证）", ok_comm)

# L5 4+1 的 u(1) 权
Ip41, Iq41 = SPLITS41[4]          # Iq = (4,)，Ip = (0,1,2,3)
_, u41 = block_basis_pq(Ip41, Iq41)
c41, p41, q41 = lambda2_weights(u41, Ip41, Iq41)
ok = (all(x == 1 for a in Ip41 for x in [u41[a]])
      and all(x == -4 for a in Iq41 for x in [u41[a]])
      and len(c41) == 4 and all(x == -3 for x in c41)
      and len(p41) == 6 and all(x == 2 for x in p41) and len(q41) == 0)
check("L5 4+1 的 u 在 5 上权为 1（I4）与 −4（I1）；Λ²5 上跨块 4 个权 −3、I4 块内 6 个权 2",
      ok, "u = %s" % str(u41))

# L6 外部对照：4+1 的 u 权与 3+2 的标准超荷权不成比例
Y32 = [Fraction(-1, 3) if a in I3 else Fraction(1, 2) for a in range(N)]
ratios5 = [Fraction(u41[a]) / Y32[a] for a in range(N)]
ok5 = len(set(ratios5)) == 1
mult_u = sorted([(Fraction(-3), 4), (Fraction(2), 6)])
mult_y = sorted([(Ycross, 6), (Yip, 3), (Yiq, 1)])
okL = False
for c in (Fraction(1), Fraction(-1), Fraction(2), Fraction(-2), Fraction(6),
          Fraction(-6), Fraction(3), Fraction(-3), Fraction(12), Fraction(-12)):
    if sorted([(c * w, m) for (w, m) in mult_y]) == mult_u:
        okL = True
check("L6 外部对照（不入理论）：4+1 的 u 权与 3+2 的标准超荷权不成比例（5 上比值 %s；Λ²5 多重集不同）"
      % str([str(x) for x in ratios5]), (not ok5) and (not okL))

# L7 分块族与边／顶点对应
fams = [(p, 5 - p) for p in range(5, 0, -1) if p >= 5 - p and 5 - p >= 1]
ok = (fams == [(4, 1), (3, 2)])
n32 = len(SPLITS)
n41 = len(SPLITS41)
check("L7 分块族 p+q=5、p≥q≥1 只有 (4,1) 与 (3,2)；3+2 分拆 10 种 ↔ 2-子集（边），4+1 分拆 5 种 ↔ 1-子集（顶点）",
      ok and n32 == 10 and n41 == 5,
      "族 = %s，n(3+2) = %d，n(4+1) = %d" % (str(fams), n32, n41))

# L8 4+1 的 5 个 u 互异；3+2 与 4+1 的 u 权多重集不同
U41 = [tuple(block_basis_pq(Ip, Iq)[1]) for (Ip, Iq) in SPLITS41]
ms32 = sorted([Fraction(x) for x in u32])
ms41 = sorted([Fraction(x) for x in u41])
check("L8 4+1 的 5 个 u 互异；3+2 与 4+1 的 u 权多重集不同（{2,2,2,−3,−3} vs {1,1,1,1,−4}）",
      len(set(U41)) == 5 and ms32 != ms41,
      "3+2 = %s，4+1 = %s" % (str([str(x) for x in ms32]), str([str(x) for x in ms41])))


# ============================================================
# 泛函形式、伴随表示权分解与正根定向（命题 T27–T30）
# ============================================================
print("")
print("=== M 泛函形式、伴随表示权分解与正根定向 ===")

# H 的基：b_mu = e_mu − e_5（mu = 0..3）
HB = []
for mu in range(4):
    v = [Fraction(0)] * 5
    v[mu] = Fraction(1)
    v[4] = Fraction(-1)
    HB.append(v)

# M1 块常值生成元的泛函形式 ⟨u,x⟩ = 5·Σ_{a∈I_p} x_a
ok = True
for (Ip, Iq) in SPLITS + SPLITS41:
    _, uu = block_basis_pq(Ip, Iq)
    for x in HB:
        lhs = sum(Fraction(uu[a]) * x[a] for a in range(5))
        rhs = 5 * sum(x[a] for a in Ip)
        if lhs != rhs:
            ok = False
check("M1 对全部 10+5 个分拆与 H 的基：⟨u,x⟩ = 5·Σ_{a∈I_p} x_a（泛函只依赖 p-块坐标和）", ok)

# M2 定义 23 的依赖关系与 u_{4+1} 的余量读法
ok_dep = True
for x in HB:
    if x[4] != -sum(x[a] for a in range(4)):
        ok_dep = False
Ip41, Iq41 = SPLITS41[4]           # 4-块 = (0,1,2,3)，1-块 = (4,)
_, u41b = block_basis_pq(Ip41, Iq41)
ok_R = True
for x in HB:
    R = sum(x[a] for a in range(4))          # 定义 23：R = 1_4^T u
    lhs = sum(Fraction(u41b[a]) * x[a] for a in range(5))
    if lhs != 5 * R:
        ok_R = False
check("M2 定义 23：x_5 = −Σ_{a=1..4}x_a（第五通道依赖）；自然对齐下 ⟨u_{4+1},x⟩ = 5R(x)", ok_dep and ok_R,
      "依赖 %s，余量读法 %s" % (ok_dep, ok_R))

# M3 伴随 24 维在 u(1) 下的权分解
I3, I2 = SPLITS[0]
_, u32 = block_basis_pq(I3, I2)
U32 = diag(u32)
B24 = block_basis_pq(I3, I2)[0] + cross_basis_pq(I3, I2)
weights = []
ok_w = True
for X in B24:
    Br = bracket(U32, X)
    w = None
    for i in range(5):
        for j in range(5):
            if abs(X[i][j]) > 1e-12:
                w = Br[i][j] / X[i][j]
                break
        if w is not None:
            break
    if w is None:
        ok_w = False
        continue
    for i in range(5):
        for j in range(5):
            if abs(Br[i][j] - w * X[i][j]) > 1e-12:
                ok_w = False
    weights.append(int(round(w.real)) if abs(w.imag) < 1e-12 else w)
cnt = {}
for w in weights:
    cnt[w] = cnt.get(w, 0) + 1
check("M3 伴随 24 维在 u(1) 下：权 0 的 12 维（块内）+ 权 +5 的 6 维 + 权 −5 的 6 维（跨块）",
      ok_w and cnt.get(0) == 12 and cnt.get(5) == 6 and cnt.get(-5) == 6 and len(B24) == 24,
      "权计数 = %s" % str(sorted(cnt.items())))

# M4 外部对照：跨块根的 u 权 ±5 与标准超荷权 ∓5/6 成比例（比例 6）
Ycross_root = Fraction(-1, 3) - Fraction(1, 2)
ok = (Fraction(5) == 6 * (-Ycross_root)) and (Fraction(-5) == 6 * Ycross_root)
check("M4 外部对照（不入理论）：跨块根的 u 权 ±5 = 6·(∓5/6)，标准超荷权 Y_a−Y_b = −1/3−1/2 = −5/6",
      ok, "Y 权 = %s" % str(Ycross_root))

# M5 有序对 20 = 十类配对 × 2 个定向；正根取 a<b
ordered = [(a, b) for a in range(5) for b in range(5) if a != b]
pos = [(a, b) for (a, b) in ordered if a < b]
neg = [(a, b) for (a, b) in ordered if a > b]
ok = (len(ordered) == 20 and len(pos) == 10 and len(neg) == 10
      and set((min(a, b), max(a, b)) for (a, b) in ordered) == set(PAIRS))
ok2 = True
for (a, b) in PAIRS:
    if [Fraction(x) for x in alpha_vec((b, a))] != [-Fraction(x) for x in alpha_vec((a, b))]:
        ok2 = False
check("M5 有序对 20 = 十类配对 × 2 个定向；正根取 a<b（10 个）、负根取 a>b（10 个），α_ba = −α_ab",
      ok and ok2, "有序对 = %d，正根 = %d，负根 = %d" % (len(ordered), len(pos), len(neg)))

# M6 10 个 3+2 分拆给出 10 个互不相同的泛函（按 H 的基求值）
sigs = []
for (Ip, Iq) in SPLITS:
    _, uu = block_basis_pq(Ip, Iq)
    sigs.append(tuple(sum(Fraction(uu[a]) * x[a] for a in range(5)) for x in HB))
check("M6 10 个 3+2 分拆给出 10 个互不相同的 H 上泛函（按 H 的 4 个基求值的签名互异）",
      len(set(sigs)) == 10, "互异签名数 = %d" % len(set(sigs)))

# M7 自然对齐下 3+2 的泛函 = 5·(3-块坐标和)；对 (产,持,收 | 支,余) 即 5(P−m+I)
I3n = (0, 1, 2)
I2n = (3, 4)
_, un = block_basis_pq(I3n, I2n)
ok = True
for x in HB:
    lhs = sum(Fraction(un[a]) * x[a] for a in range(5))
    rhs = 5 * sum(x[a] for a in I3n)
    if lhs != rhs:
        ok = False
check("M7 对齐 (产,持,收 | 支,余)：⟨u,x⟩ = 5·(P−m+I) = 5·(R+O)", ok,
      "3-块 = %s" % str(I3n))


# ============================================================
# 3+2 与定义 23 的 4+1 结构、S_5 破缺层次（命题 T31、T32）
# ============================================================
print("")
print("=== N 3+2 与定义 23 的 4+1 结构、S_5 破缺层次 ===")

CH_YU = 4          # 余通道索引（通道顺序：产,持,收,支,余）

# N1 10 种 3+2 分拆中余通道的归属
cnt3 = sum(1 for (I3, I2) in SPLITS if CH_YU in I3)
cnt2 = sum(1 for (I3, I2) in SPLITS if CH_YU in I2)
ok = (cnt3 == 6 and cnt2 == 4 and cnt3 + cnt2 == 10
      and all(len(I3) == 3 and len(I2) == 2 for (I3, I2) in SPLITS))
check("N1 10 种 3+2 分拆中：余 ∈ 3-块 6 种、余 ∈ 2-块 4 种；无一种使余单独成块",
      ok, "余∈3-块 %d，余∈2-块 %d" % (cnt3, cnt2))

# N2 泛函形式（余 ∈ 3-块 / 余 ∈ 2-块）
ok = True
for (I3, I2) in SPLITS:
    _, uu = block_basis_pq(I3, I2)
    for x in HB:
        R = sum(x[a] for a in range(4))
        lhs = sum(Fraction(uu[a]) * x[a] for a in range(5))
        if CH_YU in I3:
            act = [a for a in I3 if a != CH_YU]
            rhs = 5 * (-R + sum(x[a] for a in act))
        else:
            rest = [a for a in range(4) if a not in I3]
            rhs = 5 * (R - sum(x[a] for a in rest))
        if lhs != rhs:
            ok = False
check("N2 余∈3-块：⟨u,x⟩ = 5(−R + x_a + x_b)；余∈2-块：⟨u,x⟩ = 5(R − x_d)（10 个分拆、H 的基逐一验证）",
      ok)


def stab_split(Ip, Iq):
    return [p for p in ALLP
            if set(p[i] for i in Ip) == set(Ip)
            and set(p[i] for i in Iq) == set(Iq)]


# N3 三层破缺的稳定子阶与轨道大小
s_order = len([p for p in ALLP if all(p[i] == i for i in range(5))])
s41 = len(stab_split(*SPLITS41[4]))
s32 = len(stab_split(*SPLITS[0]))
check("N3 破缺层次：通道顺序稳定子阶 1（轨道 120）、4+1 稳定子阶 24（轨道 5）、3+2 稳定子阶 12（轨道 10）",
      s_order == 1 and s41 == 24 and s32 == 12
      and len(ALLP) == 120,
      "阶 = %d / %d / %d" % (s_order, s41, s32))

# N4 等权 Θ 的 S_5 不变性（定理 T2 的数值复核）
w = Fraction(3, 7)
Theta = [[w * (4 if i == j else -1) for j in range(5)] for i in range(5)]
p = (1, 2, 3, 4, 0)
P = [[1 if p[i] == j else 0 for j in range(5)] for i in range(5)]
PT = [[P[j][i] for j in range(5)] for i in range(5)]


def mmulF(A, B):
    return [[sum(A[i][k] * B[k][j] for k in range(5)) for j in range(5)]
            for i in range(5)]


Theta2 = mmulF(mmulF(P, Theta), PT)
ok = all(Theta2[i][j] == Theta[i][j] for i in range(5) for j in range(5))
check("N4 等权 Θ = w(5I−J) 在循环置换下不变（定理 T2 的数值复核）", ok)

# N5 通道 ↔ 权的对应在 S_5 轨道内不唯一
tot = len(ALLP)
keep32 = len(stab_split(*SPLITS[0]))
keep41 = len(stab_split(*SPLITS41[4]))
keep_ord = s_order
check("N5 通道↔权的对应共 120 种；保持 3+2 分块 12 种、保持 4+1 分块 24 种、保持通道顺序 1 种",
      tot == 120 and keep32 == 12 and keep41 == 24 and keep_ord == 1,
      "120 / %d / %d / %d" % (keep32, keep41, keep_ord))


# ============================================================
# 块常值生成元 u 与通道层算子 Θ 的谱关系（命题 T33–T35）
# ============================================================
print("")
print("=== O 块常值生成元 u 与 Θ 的谱关系 ===")


def theta_w(wfun):
    """Θ = Σ_{a<b} w_ab (e_a−e_b)(e_a−e_b)^T（定义 27），5×5 有理矩阵。"""
    T = [[Fraction(0)] * 5 for _ in range(5)]
    for a in range(5):
        for b in range(a + 1, 5):
            w = wfun(a, b)
            al = [Fraction(0)] * 5
            al[a] = Fraction(1)
            al[b] = Fraction(-1)
            for i in range(5):
                for j in range(5):
                    T[i][j] += w * al[i] * al[j]
    return T


def wfun_pq(Ip, Iq, w_pp, w_qq, w_cross):
    def f(a, b):
        if a in Ip and b in Ip:
            return w_pp
        if a in Iq and b in Iq:
            return w_qq
        return w_cross
    return f


def tapply(T, v):
    return [sum(T[i][j] * v[j] for j in range(5)) for i in range(5)]


def is_eig(T, v, lam):
    Tv = tapply(T, v)
    return all(Tv[i] == lam * v[i] for i in range(5))


def evec(i, j):
    v = [Fraction(0)] * 5
    v[i] = Fraction(1)
    v[j] = Fraction(-1)
    return v


def ones5():
    return [Fraction(1)] * 5


def rank_frac(rows):
    M = [list(r) for r in rows]
    r = 0
    for c in range(5):
        piv = None
        for k in range(r, len(M)):
            if M[k][c] != 0:
                piv = k
                break
        if piv is None:
            continue
        M[r], M[piv] = M[piv], M[r]
        pv = M[r][c]
        M[r] = [x / pv for x in M[r]]
        for k in range(len(M)):
            if k != r and M[k][c] != 0:
                f = M[k][c]
                M[k] = [M[k][t] - f * M[r][t] for t in range(5)]
        r += 1
    return r


W33, W22, W32 = Fraction(3, 2), Fraction(5, 7), Fraction(11, 13)
W44, W41 = Fraction(7, 5), Fraction(2, 9)

# O1 u 是 Θ 的特征向量，特征值 5·w_cross（全部 10 个 3+2 分拆）
ok = True
for (I3, I2) in SPLITS:
    T = theta_w(wfun_pq(I3, I2, W33, W22, W32))
    _, uu = block_basis_pq(I3, I2)
    if not is_eig(T, [Fraction(x) for x in uu], 5 * W32):
        ok = False
check("O1 全部 10 个 3+2 分拆：Θu = 5·w_32·u（特征值只依赖跨块权重）", ok)

# O2 3+2 完整谱分解与正交性
ok = True
for (I3, I2) in SPLITS:
    T = theta_w(wfun_pq(I3, I2, W33, W22, W32))
    _, uu = block_basis_pq(I3, I2)
    uu = [Fraction(x) for x in uu]
    lam3 = 3 * W33 + 2 * W32
    lam2 = 2 * W22 + 3 * W32
    if not is_eig(T, ones5(), Fraction(0)):
        ok = False
    # 3-块内零和（2 维）的正交基：e_a−e_b 与 e_a+e_b−2e_c
    a0, a1, a2 = I3
    v3a = evec(a0, a1)
    v3b = [Fraction(0)] * 5
    v3b[a0] = Fraction(1)
    v3b[a1] = Fraction(1)
    v3b[a2] = Fraction(-2)
    v2 = evec(I2[0], I2[1])
    for v in (v3a, v3b):
        if not is_eig(T, v, lam3):
            ok = False
    if not is_eig(T, v2, lam2):
        ok = False
    # 正交性与维数：1_5、u、3-块内零和（2 维）、2-块内零和（1 维）
    B = [ones5(), uu, v3a, v3b, v2]
    for a in range(5):
        for b in range(a + 1, 5):
            if sum(B[a][t] * B[b][t] for t in range(5)) != 0:
                ok = False
    if rank_frac(B) != 5:
        ok = False
check("O2 3+2 谱分解：{0（1_5）, 5w_32（u）, 3w_33+2w_32（3-块零和，重数 2）, "
      "2w_22+3w_32（2-块零和）}，四个子空间两两正交、维数合计 5", ok)

# O3 4+1 情形
ok = True
for (I4, I1) in SPLITS41:
    T = theta_w(wfun_pq(I4, I1, W44, W44, W41))
    _, u41 = block_basis_pq(I4, I1)
    u41 = [Fraction(x) for x in u41]
    lam4 = 4 * W44 + W41
    if not is_eig(T, ones5(), Fraction(0)) or not is_eig(T, u41, 5 * W41):
        ok = False
    # 4-块内零和（3 维）的正交基
    b0, b1, b2, b3 = I4
    v4a = evec(b0, b1)
    v4b = [Fraction(0)] * 5
    v4b[b0] = Fraction(1)
    v4b[b1] = Fraction(1)
    v4b[b2] = Fraction(-2)
    v4c = [Fraction(0)] * 5
    v4c[b0] = Fraction(1)
    v4c[b1] = Fraction(1)
    v4c[b2] = Fraction(1)
    v4c[b3] = Fraction(-3)
    for v in (v4a, v4b, v4c):
        if not is_eig(T, v, lam4):
            ok = False
    B = [ones5(), u41, v4a, v4b, v4c]
    for a in range(5):
        for b in range(a + 1, 5):
            if sum(B[a][t] * B[b][t] for t in range(5)) != 0:
                ok = False
    if rank_frac(B) != 5:
        ok = False
check("O3 4+1 谱分解：{0（1_5）, 5w_41（u_41）, 4w_44+w_41（4-块零和，重数 3）}，"
      "子空间两两正交、维数合计 5", ok)

# O4 等权时全部特征值 = 5w（定理 T5 的数值复核）
W0 = Fraction(3, 7)
ok = True
for (I3, I2) in SPLITS + SPLITS41:
    T = theta_w(lambda a, b: W0)
    for i in range(5):
        for j in range(5):
            if T[i][j] != W0 * (4 if i == j else -1):
                ok = False
    for v in HB:
        if not is_eig(T, v, 5 * W0):
            ok = False
check("O4 等权 Θ = w(5I_5−J_5)（对角 4w、非对角 −w），在 H 上特征值全为 5w（定理 T5 数值复核）", ok)

# O5 简并条件
cases = [
    (Fraction(1), Fraction(1), Fraction(1), "全简并"),
    (Fraction(3), Fraction(1), Fraction(3), "w_32 = w_33"),
    (Fraction(1), Fraction(2), Fraction(2), "w_32 = w_22"),
    (Fraction(2), Fraction(1), Fraction(4), "3w_33−2w_22 = w_32"),
    (Fraction(1), Fraction(1), Fraction(2), "无简并"),
]
ok = True
I3t, I2t = SPLITS[0]
for (w33, w22, w32, tag) in cases:
    T = theta_w(wfun_pq(I3t, I2t, w33, w22, w32))
    _, uu = block_basis_pq(I3t, I2t)
    uu = [Fraction(x) for x in uu]
    lu, l3, l2 = 5 * w32, 3 * w33 + 2 * w32, 2 * w22 + 3 * w32
    if not (is_eig(T, uu, lu) and is_eig(T, evec(I3t[0], I3t[1]), l3)
            and is_eig(T, evec(I2t[0], I2t[1]), l2)):
        ok = False
    cond = (lu == l3, lu == l2, l3 == l2)
    if tag == "全简并" and cond != (True, True, True):
        ok = False
    if tag == "w_32 = w_33" and not (cond[0] and not cond[1] and not cond[2]):
        ok = False
    if tag == "w_32 = w_22" and not (cond[1] and not cond[0] and not cond[2]):
        ok = False
    if tag == "3w_33−2w_22 = w_32" and not (cond[2] and not cond[0] and not cond[1]):
        ok = False
    if tag == "无简并" and cond != (False, False, False):
        ok = False
check("O5 简并条件：5w_32=3w_33+2w_32 ⟺ w_32=w_33；5w_32=2w_22+3w_32 ⟺ w_32=w_22；"
      "3w_33+2w_32=2w_22+3w_32 ⟺ 3w_33−2w_22=w_32；全简并 ⟺ 等权", ok)

# O6 迹恒等式
ok = True
for (I3, I2) in SPLITS:
    T = theta_w(wfun_pq(I3, I2, W33, W22, W32))
    trT = sum(T[i][i] for i in range(5))
    if trT != 2 * (3 * W33 + 1 * W22 + 6 * W32):
        ok = False
    if trT != 5 * W32 + 2 * (3 * W33 + 2 * W32) + (2 * W22 + 3 * W32):
        ok = False
for (I4, I1) in SPLITS41:
    T = theta_w(wfun_pq(I4, I1, W44, W44, W41))
    trT = sum(T[i][i] for i in range(5))
    if trT != 2 * (6 * W44 + 4 * W41):
        ok = False
    if trT != 5 * W41 + 3 * (4 * W44 + W41):
        ok = False
check("O6 迹恒等式：tr Θ = 2·Σ_{a<b} w_ab = 谱之和（3+2 与 4+1）", ok)

# O7 权重在 10 条边上的轨道结构


def edge_orbits(group):
    edges = [(a, b) for a in range(5) for b in range(a + 1, 5)]
    seen = set()
    orbs = []
    for e in edges:
        if e in seen:
            continue
        orb = set()
        for p in group:
            orb.add(tuple(sorted((p[e[0]], p[e[1]]))))
        orbs.append(len(orb))
        seen |= orb
    return sorted(orbs, reverse=True)


o32 = edge_orbits(stab_split(*SPLITS[0]))
o41 = edge_orbits(stab_split(*SPLITS41[4]))
o5 = edge_orbits(ALLP)
ok = (o32 == [6, 3, 1] and o41 == [6, 4] and o5 == [10])
check("O7 权重轨道结构：S_5 → (10)；3+2 稳定子 → (6,3,1)；4+1 稳定子 → (6,4)",
      ok, "%s / %s / %s" % (str(o5), str(o32), str(o41)))

# O8 Θ 的稳定子：两值/三值权重稳定子相同（阶 12），谱能区分
def theta_stab(T):
    return [p for p in ALLP
            if all(T[p[i]][p[j]] == T[i][j] for i in range(5) for j in range(5))]


T_two = theta_w(wfun_pq(I3t, I2t, W33, W33, W32))      # 两值：w_33 = w_22
T_three = theta_w(wfun_pq(I3t, I2t, W33, W22, W32))    # 三值
T_eq = theta_w(lambda a, b: W0)
s_two, s_three, s_eq = len(theta_stab(T_two)), len(theta_stab(T_three)), len(theta_stab(T_eq))
ok = (s_two == 12 and s_three == 12 and s_eq == 120
      and (3 * W33 + 2 * W32) == (3 * W33 + 2 * W32)
      and (2 * W33 + 3 * W32) != (2 * W22 + 3 * W32))
check("O8 3+2 下两值权重（w_33=w_22）与三值权重的 Θ 稳定子阶同为 12，"
      "但谱 2w_22+3w_32 不同；等权时稳定子阶 120", ok,
      "阶 = %d / %d / %d" % (s_two, s_three, s_eq))

# O9 u 为 Θ 特征向量的充要条件：跨块权重矩阵的行和、列和为常数
def cross_wfun(Ip, Iq, mat, internal):
    """mat：跨块 p×q 权重矩阵；internal：块内权重函数 (a,b)->Fraction。"""
    def f(a, b):
        if a in Ip and b in Ip:
            return internal(a, b)
        if a in Iq and b in Iq:
            return internal(a, b)
        if a in Ip:
            return mat[Ip.index(a)][Iq.index(b)]
        return mat[Ip.index(b)][Iq.index(a)]
    return f


I3t, I2t = SPLITS[0]
_, uu = block_basis_pq(I3t, I2t)
uu = [Fraction(x) for x in uu]

# (a) 均衡但非块常值的跨块矩阵 [[0,2],[2,0],[1,1]]：行和 2、列和 3
mat_bal = [[Fraction(0), Fraction(2)],
           [Fraction(2), Fraction(0)],
           [Fraction(1), Fraction(1)]]
# (b) 不均衡：[[1,1],[1,1],[2,0]] 行和 2,2,2；列和 4,2
mat_unbal = [[Fraction(1), Fraction(1)],
             [Fraction(1), Fraction(1)],
             [Fraction(2), Fraction(0)]]
internal_var = lambda a, b: Fraction(1 + a + b)      # 块内权重非常值
internal_const = lambda a, b: Fraction(3, 2)

ok = True
for internal in (internal_var, internal_const):
    T = theta_w(cross_wfun(I3t, I2t, mat_bal, internal))
    if not is_eig(T, uu, Fraction(5)):                # λ = 5·w_32，w_32 = 1
        ok = False
    # 比值公式：对 a ∈ I_3，(Θu)_a/u_a = 5·(跨块行和_a)/2；对 b ∈ I_2，= 5·(跨块列和_b)/3
    Tu = tapply(T, uu)
    for a in I3t:
        rs = sum(mat_bal[I3t.index(a)][j] for j in range(2))
        if Tu[a] / uu[a] != 5 * rs / 2:
            ok = False
    for b in I2t:
        cs = sum(mat_bal[i][I2t.index(b)] for i in range(3))
        if Tu[b] / uu[b] != 5 * cs / 3:
            ok = False
# 不均衡反例：比值不恒定
T_un = theta_w(cross_wfun(I3t, I2t, mat_unbal, internal_const))
Tu = tapply(T_un, uu)
ratios = set(Tu[a] / uu[a] for a in range(5))
if len(ratios) == 1:
    ok = False
# 比值公式在不均衡情形同样成立
for a in I3t:
    rs = sum(mat_unbal[I3t.index(a)][j] for j in range(2))
    if Tu[a] / uu[a] != 5 * rs / 2:
        ok = False
for b in I2t:
    cs = sum(mat_unbal[i][I2t.index(b)] for i in range(3))
    if Tu[b] / uu[b] != 5 * cs / 3:
        ok = False
check("O9 u 为 Θ 特征向量 ⟺ 跨块权重矩阵行和、列和为常数（块内权重任意）；"
      "均衡非块常值例 [[0,2],[2,0],[1,1]] 给 λ=5，不均衡例 [[1,1],[1,1],[2,0]] 不给特征向量", ok,
      "不均衡比值集合大小 = %d" % len(ratios))

# O10 均衡非块常值跨块权重下，块内零和子空间不是特征子空间
T_bal = theta_w(cross_wfun(I3t, I2t, mat_bal, internal_const))
ok = True
for i in range(3):
    for j in range(i + 1, 3):
        v = evec(I3t[i], I3t[j])
        Tv = tapply(T_bal, v)
        # 在 I_2 上出现非零分量 ⟹ v 不是特征向量
        if any(Tv[b] == 0 for b in I2t):
            ok = False
        if is_eig(T_bal, v, Tv[I3t[i]]):
            ok = False
check("O10 均衡但非块常值跨块权重：u 仍是特征向量，但块内零和子空间不再不变"
      "（3-块零和向量的像在 2-块上出现非零分量）", ok)


# ============================================================
# 平均化下块结构与特征子空间的不变性（定理 T36）、ln w_p 对照（命题 T37）
# ============================================================
print("")
print("=== P 平均化下块结构与特征子空间的不变性 ===")

import math

LAM = 1.3          # λ_avg
TAU = 1.0          # τ（M = 1 单指数核，欠阻尼 λτ = 1.3 > 1/4）
OM = math.sqrt(4 * LAM * TAU - 1) / (2 * TAU)


def phi(t):
    """定理 T4（M=1）的标量基本解：τφ'' + φ' + λφ = 0，φ(0)=1、φ'(0)=0。"""
    return math.exp(-t / (2 * TAU)) * (math.cos(OM * t) + math.sin(OM * t) / (2 * TAU * OM))


def theta_f(wfun):
    T = [[0.0] * 5 for _ in range(5)]
    for a in range(5):
        for b in range(a + 1, 5):
            w = wfun(a, b)
            al = [0.0] * 5
            al[a] = 1.0
            al[b] = -1.0
            for i in range(5):
                for j in range(5):
                    T[i][j] += w * al[i] * al[j]
    return T


def tapply_f(T, v):
    return [sum(T[i][j] * v[j] for j in range(5)) for i in range(5)]


def is_eig_f(T, v, lam, tol=1e-7):
    Tv = tapply_f(T, v)
    return all(abs(Tv[i] - lam * v[i]) <= tol for i in range(5))


def theta_stab_f(T, tol=1e-7):
    return [p for p in ALLP
            if all(abs(T[p[i]][p[j]] - T[i][j]) <= tol
                   for i in range(5) for j in range(5))]


def wfun_from_map(wmap):
    def f(a, b):
        return wmap[(a, b)] if (a, b) in wmap else wmap[(b, a)]
    return f


I3t, I2t = SPLITS[0]


def block_class(a, b):
    if a in I3t and b in I3t:
        return "33"
    if a in I2t and b in I2t:
        return "22"
    return "32"


W0MAP = {}
for (a, b) in PAIRS:
    cls = block_class(a, b)
    W0MAP[(a, b)] = {"33": 1.0, "22": 2.0, "32": 3.0}[cls]

NP = len(PAIRS)
w0 = [W0MAP[p] for p in PAIRS]
wbar0 = sum(w0) / NP
c0 = [x - wbar0 for x in w0]


def rhs(w, Iv):
    wb = sum(w) / NP
    dw = [-LAM * Iv[k] for k in range(NP)]
    dI = [(w[k] - wb) / TAU - Iv[k] / TAU for k in range(NP)]
    return dw, dI


def rk4(w, Iv, dt):
    k1w, k1I = rhs(w, Iv)
    k2w, k2I = rhs([w[k] + dt / 2 * k1w[k] for k in range(NP)],
                   [Iv[k] + dt / 2 * k1I[k] for k in range(NP)])
    k3w, k3I = rhs([w[k] + dt / 2 * k2w[k] for k in range(NP)],
                   [Iv[k] + dt / 2 * k2I[k] for k in range(NP)])
    k4w, k4I = rhs([w[k] + dt * k3w[k] for k in range(NP)],
                   [Iv[k] + dt * k3I[k] for k in range(NP)])
    wn = [w[k] + dt / 6 * (k1w[k] + 2 * k2w[k] + 2 * k3w[k] + k4w[k]) for k in range(NP)]
    In = [Iv[k] + dt / 6 * (k1I[k] + 2 * k2I[k] + 2 * k3I[k] + k4I[k]) for k in range(NP)]
    return wn, In


DT = 0.0005
SAMPLES = [0.5, 1.0, 2.0, 3.0, 6.0]
wcur = list(w0)
Icur = [0.0] * NP
nstep = 0
snap = {}
for ts in SAMPLES:
    target = int(round(ts / DT))
    while nstep < target:
        wcur, Icur = rk4(wcur, Icur, DT)
        nstep += 1
    snap[ts] = list(wcur)

# P1 标量因子结构：w_p(t) − w̄ = c_p·φ(t)
ok = True
err_max = 0.0
for ts in SAMPLES:
    wt = snap[ts]
    wb = sum(wt) / NP
    if abs(wb - wbar0) > 1e-9:
        ok = False
    for k in range(NP):
        e = abs((wt[k] - wb) - c0[k] * phi(ts))
        err_max = max(err_max, e)
        if e > 1e-6:
            ok = False
check("P1 耦合系统 RK4 积分：w_p(t) − w̄ = (w_p(0) − w̄)·φ(t)，φ 为与 p 无关的标量基本解；w̄ 守恒",
      ok, "最大偏差 %.2e" % err_max)

# P2 块常值结构保持
ok = True
for ts in SAMPLES:
    wt = snap[ts]
    for cls in ("33", "22", "32"):
        vals = [wt[k] for k in range(NP) if block_class(*PAIRS[k]) == cls]
        if max(vals) - min(vals) > 1e-9:
            ok = False
check("P2 块常值初值下，w(t) 对一切采样时刻仍按同一分块取块常值（轨道类型不变）", ok)

# P3 Θ(t) = w̄(5I−J) + φ(t)·Θ_dev
Theta_dev = theta_f(wfun_from_map({PAIRS[k]: c0[k] for k in range(NP)}))
ok = True
for ts in SAMPLES:
    wt = snap[ts]
    Tt = theta_f(wfun_from_map({PAIRS[k]: wt[k] for k in range(NP)}))
    for i in range(5):
        for j in range(5):
            lhs = Tt[i][j]
            rhs_ = wbar0 * (4 if i == j else -1) + phi(ts) * Theta_dev[i][j]
            if abs(lhs - rhs_) > 1e-7:
                ok = False
check("P3 Θ(t) = w̄·(5I_5−J_5) + φ(t)·Θ_dev，Θ_dev = Φ(w(0) − w̄·1)", ok)

# P4/P5 特征子空间不变 + 谱线性插值
_, uu = block_basis_pq(I3t, I2t)
uu = [float(x) for x in uu]
v3a = [0.0] * 5
v3a[I3t[0]] = 1.0
v3a[I3t[1]] = -1.0
v3b = [0.0] * 5
v3b[I3t[0]] = 1.0
v3b[I3t[1]] = 1.0
v3b[I3t[2]] = -2.0
v2 = [0.0] * 5
v2[I2t[0]] = 1.0
v2[I2t[1]] = -1.0
w33_0, w22_0, w32_0 = 1.0, 2.0, 3.0
ok = True
for ts in SAMPLES:
    wt = snap[ts]
    Tt = theta_f(wfun_from_map({PAIRS[k]: wt[k] for k in range(NP)}))
    lam_u = 5 * (wbar0 + phi(ts) * (w32_0 - wbar0))
    lam_3 = 5 * wbar0 + phi(ts) * (3 * w33_0 + 2 * w32_0 - 5 * wbar0)
    lam_2 = 5 * wbar0 + phi(ts) * (2 * w22_0 + 3 * w32_0 - 5 * wbar0)
    if not is_eig_f(Tt, uu, lam_u):
        ok = False
    for v in (v3a, v3b):
        if not is_eig_f(Tt, v, lam_3):
            ok = False
    if not is_eig_f(Tt, v2, lam_2):
        ok = False
check("P4/P5 特征子空间在演化中不变（1_5、u、3-块零和、2-块零和）；特征值按 "
      "5w̄ + φ(t)·(初值特征值 − 5w̄) 线性插值", ok)

# P6 稳定子（轨道类型）不变
stab0 = set(theta_stab_f(theta_f(wfun_from_map(W0MAP))))
ok = (len(stab0) == 12)
for ts in SAMPLES:
    if abs(phi(ts)) < 1e-3:
        continue
    wt = snap[ts]
    st = set(theta_stab_f(theta_f(wfun_from_map({PAIRS[k]: wt[k] for k in range(NP)}))))
    if st != stab0:
        ok = False
check("P6 Θ(t) 的稳定子在 φ(t) ≠ 0 的采样时刻恒为 S_3×S_2（阶 12），与 Θ(0) 相同", ok,
      "阶 = %d" % len(stab0))

# P7 长时间极限
tinf = 40.0
Tinf = theta_f(wfun_from_map({PAIRS[k]: wbar0 + c0[k] * phi(tinf) for k in range(NP)}))
ok = True
for i in range(5):
    for j in range(5):
        if abs(Tinf[i][j] - wbar0 * (4 if i == j else -1)) > 1e-6:
            ok = False
for v in (uu, v3a, v3b, v2):
    if not is_eig_f(Tinf, v, 5 * wbar0, tol=1e-6):
        ok = False
check("P7 t → ∞：Θ(t) → w̄(5I_5−J_5)，特征值全为 5w̄（回到定理 T5）", ok,
      "φ(40) = %.2e" % phi(tinf))

# P8 ln w_p 对照：几何插值律（精确有理算术）
a33, b22, c32, g = Fraction(4), Fraction(1024), Fraction(16), Fraction(16)
ok = (g ** 10 == a33 ** 3 * b22 * c32 ** 6)
wmap_geo = {}
for (a, b) in PAIRS:
    cls = block_class(a, b)
    wmap_geo[(a, b)] = {"33": a33, "22": b22, "32": c32}[cls]
# φ = 1/2：w(t) = sqrt(g·w(0))
halves = {"33": Fraction(8), "22": Fraction(128), "32": Fraction(16)}
ok = ok and all(halves[c] ** 2 == g * {"33": a33, "22": b22, "32": c32}[c]
                for c in ("33", "22", "32"))
wmap_t = {p: halves[block_class(*p)] for p in PAIRS}
Tg = theta_w(wfun_from_map(wmap_t))
uuF = [Fraction(x) for x in block_basis_pq(I3t, I2t)[1]]
if not is_eig(Tg, uuF, 5 * halves["32"]):
    ok = False
if not is_eig(Tg, evec(I3t[0], I3t[1]), 3 * halves["33"] + 2 * halves["32"]):
    ok = False
if not is_eig(Tg, evec(I2t[0], I2t[1]), 2 * halves["22"] + 3 * halves["32"]):
    ok = False
wbar_arith = (3 * a33 + 1 * b22 + 6 * c32) / 10
w32_lin = (c32 + wbar_arith) / 2
if w32_lin == halves["32"]:
    ok = False
check("P8 ln w_p 对照：几何插值 w(t)=g^(1−φ)·w(0)^φ（φ=1/2 取 g=16、w(0)=(4,1024,16)）"
      "仍保持块常值，u 特征值 5·16=80；线性律给 5·323/5=323，二者可区分", ok,
      "几何 5w_32 = %s，线性 5w_32 = %s" % (str(5 * halves["32"]), str(5 * w32_lin)))

# ============================================================
print("")
npass = sum(1 for (_, ok, _) in RESULTS if ok)
print("核对项 %d，全部通过 %d，失败 %d" % (len(RESULTS), npass,
                                        len(RESULTS) - npass))
if npass != len(RESULTS):
    print("失败项：")
    for (name, ok, detail) in RESULTS:
        if not ok:
            print("  - " + name + ("  |  " + detail if detail else ""))
