#!/usr/bin/env python3
"""节点弦模型数值模拟原型（纯标准库）。

遵循主文档《CQM_探索_节点弦_数学完整构造》的规则：
- 初始单根节点 F_root=1, R_in=1(h=1), q=(1/3,1/3,1/3)；
- 频率谱 rho_i(f) ∝ f^{-sigma} (f>F_i)，能量谱 sigma_E(n) ∝ n^{-s_E}；
- 三原子操作：产出、增殖、连接；维持代价每事件步必付；
- 最简实现模板：存活节点均匀调度，候选目标均匀选择；
- R1 删点、实际有向图 K5 结构追踪与末态边表导出（--graph-trace）；
- 本脚本只做有限步 Monte Carlo 筛选，不宣称物理结论；R2 逐边传递因子尚未实现。
"""

from __future__ import annotations

import argparse
import bisect
import csv
import itertools
import json
import math
import random
from collections import deque
from dataclasses import dataclass, field
from pathlib import Path
from typing import Dict, Iterable, List, Optional, Sequence, Set, Tuple


# ---------------------------------------------------------------------------
# Hurwitz zeta 与谱采样
# ---------------------------------------------------------------------------

_B2K = [1.0 / 6.0, -1.0 / 30.0, 1.0 / 42.0, -1.0 / 30.0, 5.0 / 66.0, -691.0 / 2730.0]


def hurwitz_zeta(s: float, a: float = 1.0) -> float:
    """Euler–Maclaurin 计算 Hurwitz zeta(s, a)，适用 s>1, a>0。"""
    if s <= 1.0:
        raise ValueError("s must be > 1")
    n_terms = 80
    total = math.fsum((n + a) ** (-s) for n in range(n_terms))
    x = a + n_terms
    total += x ** (1.0 - s) / (s - 1.0) + 0.5 * x ** (-s)
    # Bernoulli 修正项
    for k, b in enumerate(_B2K, start=1):
        m = 2 * k - 1
        poch = 1.0
        for j in range(m):
            poch *= s + j
        total += b / math.factorial(2 * k) * poch * x ** (-s - m)
    return total


def _riemann_zeta(s: float) -> float:
    return hurwitz_zeta(s, 1.0)


class Spectrum:
    """预计算离散幂律分布表，支持逆 CDF 采样与尾部 Pareto 近似。"""

    def __init__(self, sigma: float, s_e: float, max_f: int = 20000) -> None:
        if sigma <= 1.0 or s_e <= 1.0:
            raise ValueError("sigma and s_e must be > 1")
        self.sigma = float(sigma)
        self.s_e = float(s_e)
        self.max_f = int(max_f)
        self.zeta_sigma = _riemann_zeta(self.sigma)
        self.zeta_s_e = _riemann_zeta(self.s_e)
        self.h_sigma = self._cumulative_table(self.sigma, self.zeta_sigma)
        self.h_e = self._cumulative_table(self.s_e, self.zeta_s_e)

    def _cumulative_table(self, s: float, zeta_s: float) -> List[float]:
        h = [0.0] * (self.max_f + 1)
        acc = 0.0
        for n in range(1, self.max_f + 1):
            acc += n ** (-s)
            h[n] = acc
        # 用精确尾差校正表尾，避免累计误差影响尾部采样
        if acc > zeta_s:
            h[-1] = zeta_s
        return h

    def sample_energy_n(self, rng: random.Random) -> int:
        u = rng.random() * self.zeta_s_e
        h = self.h_e
        if u <= h[-1]:
            idx = bisect.bisect_left(h, u, 1)
            return max(1, idx)
        # 尾部：连续近似
        rem = max(self.zeta_s_e - h[-1], 1e-300)
        u2 = (u - h[-1]) / rem
        x0 = self.max_f + 0.5
        val = x0 * (1.0 - u2) ** (-1.0 / (self.s_e - 1.0))
        return max(self.max_f + 1, int(math.floor(val)))

    def sample_k(self, fi: int, rng: random.Random) -> int:
        """从 f>F_i 的截断幂律采样 k=f-F_i>=1。"""
        h = self.h_sigma
        zsigma = self.zeta_sigma
        if fi < self.max_f:
            zeta_at = zsigma - h[fi]  # ζ(sigma, fi+1)
            if zeta_at <= 0.0:
                zeta_at = hurwitz_zeta(self.sigma, fi + 1.0)
            u = rng.random() * zeta_at
            # target = h[fi] + u; 二分找最小 n 满足 h[n] >= target
            target = h[fi] + u
            if target <= h[-1]:
                n = bisect.bisect_left(h, target, fi + 1)
                return max(1, n - fi)
            rem = max(zsigma - h[-1], 1e-300)
            u2 = (target - h[-1]) / rem
            x0 = self.max_f + 0.5
            fval = x0 * (1.0 - u2) ** (-1.0 / (self.sigma - 1.0))
            fval = max(self.max_f + 1, int(math.floor(fval)))
            return fval - fi
        # fi 已超出表格：直接用连续尾部 Pareto 近似
        x0 = fi + 0.5
        u = rng.random()
        fval = int(math.floor(x0 * (1.0 - u) ** (-1.0 / (self.sigma - 1.0))))
        fval = max(fi + 1, fval)
        return fval - fi


# ---------------------------------------------------------------------------
# 节点与图
# ---------------------------------------------------------------------------

@dataclass
class Node:
    idx: int
    F: int
    E: float
    P: float
    n_val: int
    R: float
    D: float = 0.0
    q_prod: float = 1.0 / 3.0
    q_prol: float = 1.0 / 3.0
    q_conn: float = 1.0 / 3.0
    parent: Optional[int] = None
    alive: bool = True
    # 历史累计五通道流量（用于 H≅R^4 中的 A4/正四单纯形几何筛选）
    cum_P: float = 0.0
    cum_m: float = 0.0
    cum_I: float = 0.0
    cum_O: float = 0.0

    def flow_x(self) -> Tuple[float, float, float, float, float]:
        """五通道零和流量向量 x=(P,-m,I,-O,-R_cum)∈H。"""
        r_cum = self.cum_P - self.cum_m + self.cum_I - self.cum_O
        return (self.cum_P, -self.cum_m, self.cum_I, -self.cum_O, -r_cum)


def _update_q(
    node: Node,
    operation: str,
    delta: int,
    eps: float,
    lam: float,
) -> None:
    old = (node.q_prod, node.q_prol, node.q_conn)
    qp, ql, qc = old
    if operation == "prod":
        if delta > 0:
            qp_new = qp + eps * (1.0 - qp)
            ql_new = (1.0 - eps) * ql
            qc_new = (1.0 - eps) * qc
        elif delta < 0:
            qp_new = (1.0 - eps) * qp
            denom = ql + qc
            if denom > 1e-15:
                ql_new = ql + eps * qp * ql / denom
                qc_new = qc + eps * qp * qc / denom
            else:
                ql_new, qc_new = ql, qc
        else:
            qp_new, ql_new, qc_new = qp, ql, qc
    elif operation == "prol_success":
        ql_new = ql + eps * (1.0 - ql)
        qp_new = (1.0 - eps) * qp
        qc_new = (1.0 - eps) * qc
    elif operation == "prol_fail":
        ql_new = (1.0 - eps) * ql
        qp_new = qp + eps * ql
        qc_new = qc
    elif operation == "conn_success":
        qc_new = qc + eps * (1.0 - qc)
        qp_new = (1.0 - eps) * qp
        ql_new = (1.0 - eps) * ql
    elif operation == "conn_fail":
        qc_new = (1.0 - eps) * qc
        qp_new = qp + eps * qc
        ql_new = ql
    else:
        raise ValueError(operation)

    # 遗忘项
    if lam > 0.0:
        one_third = 1.0 / 3.0
        qp_new += lam * (one_third - qp_new)
        ql_new += lam * (one_third - ql_new)
        qc_new += lam * (one_third - qc_new)

    # 数值归一化（理论上已保持）
    s = qp_new + ql_new + qc_new
    if s > 0.0:
        qp_new, ql_new, qc_new = qp_new / s, ql_new / s, qc_new / s
    node.q_prod, node.q_prol, node.q_conn = qp_new, ql_new, qc_new


# ---------------------------------------------------------------------------
# 团检测
# ---------------------------------------------------------------------------

def _adjacency(active: Sequence[int], edge_pairs: Set[Tuple[int, int]]) -> Dict[int, Set[int]]:
    adj: Dict[int, Set[int]] = {v: set() for v in active}
    for a, b in edge_pairs:
        if a in adj and b in adj:
            adj[a].add(b)
            adj[b].add(a)
    return adj


def find_cliques_of_size(
    active: Sequence[int],
    adj: Dict[int, Set[int]],
    size: int = 5,
    cap: int = 1,
) -> List[Tuple[int, ...]]:
    """按位集回溯查找大小为 size 的团，最多返回 cap 个。"""
    active_sorted = sorted(active)
    n = len(active_sorted)
    if n < size:
        return []
    index = {v: i for i, v in enumerate(active_sorted)}
    masks = [0] * n
    for i, v in enumerate(active_sorted):
        mask = 0
        for u in adj.get(v, ()):
            j = index.get(u)
            if j is not None:
                mask |= 1 << j
        masks[i] = mask

    results: List[Tuple[int, ...]] = []

    def rec(cands: int, need: int, chosen: List[int]) -> None:
        if len(results) >= cap:
            return
        if need == 0:
            results.append(tuple(active_sorted[i] for i in chosen))
            return
        while cands:
            if cands.bit_count() < need:
                return
            lsb = cands & -cands
            v = lsb.bit_length() - 1
            cands ^= lsb
            rec(cands & masks[v], need - 1, chosen + [v])
            if len(results) >= cap:
                return

    rec((1 << n) - 1, size, [])
    return results


# ---------------------------------------------------------------------------
# 四维 A4 几何筛选（H≅R^4，五点正四单纯形判据）
# ---------------------------------------------------------------------------

_C4 = (
    (2.0, -1.0, 0.0, 0.0),
    (-1.0, 2.0, -1.0, 0.0),
    (0.0, -1.0, 2.0, -1.0),
    (0.0, 0.0, -1.0, 2.0),
)


def _dot(a: Sequence[float], b: Sequence[float]) -> float:
    return math.fsum(x * y for x, y in zip(a, b))


def _det4(m: Sequence[Sequence[float]]) -> float:
    # 4x4 行列式，按第一行展开
    def det3(a: Sequence[Sequence[float]]) -> float:
        return (
            a[0][0] * (a[1][1] * a[2][2] - a[1][2] * a[2][1])
            - a[0][1] * (a[1][0] * a[2][2] - a[1][2] * a[2][0])
            + a[0][2] * (a[1][0] * a[2][1] - a[1][1] * a[2][0])
        )

    total = 0.0
    for j in range(4):
        minor = [[m[r][c] for c in range(4) if c != j] for r in range(1, 4)]
        total += ((-1.0) ** j) * m[0][j] * det3(minor)
    return total


def a4_geometry(xs: Sequence[Sequence[float]]) -> Dict[str, object]:
    """检验 H≅R^4 中五点的差向量 Gram 是否与 A4 嘉当矩阵 C4 成比例。

    输入五个节点的五通道零和向量 x∈H（位于四维子空间）。
    取四个简单根差向量 α_r=x_r-x_{r+1}，其 Gram 矩阵应与 c*C4 成比例；
    正则四维单纯形（A4 几何）的残差为 0，且 Gram 满秩。
    """
    if len(xs) != 5:
        raise ValueError("a4_geometry requires 5 points")
    alphas = [
        tuple(xs[r][k] - xs[r + 1][k] for k in range(5))
        for r in range(4)
    ]
    gram = [[0.0] * 4 for _ in range(4)]
    for r in range(4):
        for s in range(4):
            gram[r][s] = _dot(alphas[r], alphas[s])
    norm_g = math.sqrt(math.fsum(gram[r][s] ** 2 for r in range(4) for s in range(4)))
    c4_den = math.fsum(_C4[r][s] ** 2 for r in range(4) for s in range(4))
    scale = math.fsum(gram[r][s] * _C4[r][s] for r in range(4) for s in range(4)) / c4_den
    if norm_g > 1e-15:
        resid = math.sqrt(
            math.fsum((gram[r][s] - scale * _C4[r][s]) ** 2 for r in range(4) for s in range(4))
        ) / norm_g
    else:
        resid = None
    trace_g = math.fsum(gram[r][r] for r in range(4))
    det_g = _det4(gram)
    rank4 = (abs(det_g) > 1e-18 * max(1.0, trace_g ** 4)) if trace_g > 0 else False
    # 十个顶点两两距离的变异系数
    dists = []
    for i in range(5):
        for j in range(i + 1, 5):
            dists.append(math.sqrt(math.fsum((xs[i][k] - xs[j][k]) ** 2 for k in range(5))))
    mean_d = math.fsum(dists) / len(dists)
    if mean_d > 1e-15:
        dist_cv = math.sqrt(math.fsum((d - mean_d) ** 2 for d in dists) / len(dists)) / mean_d
    else:
        dist_cv = None
    det_norm = det_g / (trace_g ** 4) if trace_g > 0 else 0.0
    return {
        "a4_residual": resid,
        "a4_scale": scale,
        "a4_rank4": bool(rank4),
        "a4_gram": gram,
        "a4_det_norm": det_norm,
        "a4_dist_cv": dist_cv,
    }


# ---------------------------------------------------------------------------
# 单次模拟
# ---------------------------------------------------------------------------

def simulate(
    spec: Spectrum,
    eps: float,
    lam: float,
    steps: int,
    seed: int,
    track_k5: bool = True,
    trace_history: bool = False,
    trace_graph: bool = False,
    trace_evolution: bool = False,
    on_event=None,
) -> Dict[str, object]:
    rng = random.Random(seed)
    h = 1.0

    root_n = spec.sample_energy_n(rng)
    root = Node(
        idx=0,
        F=1,
        E=h,
        P=h * root_n,
        n_val=root_n,
        R=h,
        parent=None,
        cum_I=h,  # 根初始存在记法 u_root^(0)=h e_收
    )
    nodes: Dict[int, Node] = {0: root}
    active: Set[int] = {0}
    children: Dict[int, Set[int]] = {0: set()}
    forward_pairs: Set[Tuple[int, int]] = set()
    back_list: List[Tuple[int, int]] = []
    back_r_list: List[float] = []  # 与 back_list 平行的逐实例 R2 传递因子 r_e（仅 on_event 非空时维护）

    next_id = 1
    W_absorbed = 0.0
    dead_count = 0
    absorption_step: Optional[int] = None
    max_v = 1
    max_back = 0

    counts = {
        "prod": 0,
        "prol_attempt": 0,
        "prol_success": 0,
        "prol_fail": 0,
        "conn_attempt": 0,
        "conn_success": 0,
        "conn_fail": 0,
        "deletions": 0,
    }
    first_k4_step: Optional[int] = None
    first_k5_step: Optional[int] = None
    first_k5_freqs: Optional[List[int]] = None
    first_equal_k5_step: Optional[int] = None
    ever_equal_freq_k5 = False
    equal_freq_k5_freqs: List[int] = []
    k5_sums_seen: Set[int] = set()
    equal_k5_sums_seen: Set[int] = set()

    # 四维 A4 几何（H 中五点正四单纯形 Gram 判据）
    a4_best_residual: Optional[float] = None
    a4_best_step: Optional[int] = None
    a4_best_freqs: Optional[List[int]] = None
    a4_best_dist_cv: Optional[float] = None
    a4_best_scale: Optional[float] = None
    a4_best_gram: Optional[List[List[float]]] = None
    a4_best_nodes: Optional[List[int]] = None
    a4_best_rank4: Optional[bool] = None
    a4_best_det_norm: Optional[float] = None
    a4_min_residual_any: Optional[float] = None
    a4_hits_005 = 0
    a4_hits_010 = 0
    a4_hits_020 = 0
    first_a4_step_010: Optional[int] = None
    first_a4_step_020: Optional[int] = None

    # 差异历史总和 H_ij^(n)=sum_tau (pi_i^(tau)-pi_j^(tau))（离散化；只对共存且 D>0 的节点对）
    pair_hist: Dict[Tuple[int, int], float] = {}
    H_l2_max: Optional[float] = None
    H_abs_mean_max: Optional[float] = None
    H_abs_mean_final: Optional[float] = None
    H_l2_final: Optional[float] = None
    H_final_pairs: Optional[List[List[float]]] = None
    H_final_pi_pairs_abs_mean: Optional[float] = None
    H_trace: Optional[List[Dict[str, object]]] = [] if trace_history else None
    k5_graph_events: Optional[List[Dict[str, object]]] = [] if trace_graph else None
    seen_k5_graph_keys: Set[Tuple[int, Tuple[int, ...]]] = set()
    final_graph_snapshot: Optional[Dict[str, object]] = None
    evolution_trace: Optional[List[Dict[str, object]]] = [] if trace_evolution else None

    def update_pair_history(step: int) -> None:
        nonlocal H_l2_max, H_abs_mean_max, H_abs_mean_final, H_l2_final
        nonlocal H_final_pairs, H_final_pi_pairs_abs_mean
        defined = [v for v in sorted(active) if nodes[v].D > 0]
        pi = {v: nodes[v].R / nodes[v].D for v in defined}
        current_pairs = set()
        for ia, a in enumerate(defined):
            for b in defined[ia + 1:]:
                key = (a, b)
                current_pairs.add(key)
                diff = pi[a] - pi[b]
                pair_hist[key] = pair_hist.get(key, 0.0) + diff
        # 删除已不共存的节点对历史
        for key in list(pair_hist.keys()):
            if key not in current_pairs:
                del pair_hist[key]
        if pair_hist:
            vals = list(pair_hist.values())
            l2 = math.sqrt(math.fsum(v * v for v in vals))
            abs_mean = math.fsum(abs(v) for v in vals) / len(vals)
            if H_l2_max is None or l2 > H_l2_max:
                H_l2_max = l2
            if H_abs_mean_max is None or abs_mean > H_abs_mean_max:
                H_abs_mean_max = abs_mean
            H_l2_final = l2
            H_abs_mean_final = abs_mean
            H_final_pairs = [[a, b, pair_hist[(a, b)]] for (a, b) in sorted(pair_hist)]
            if len(defined) >= 2:
                diffs = [
                    abs(pi[defined[x]] - pi[defined[y]])
                    for x in range(len(defined))
                    for y in range(x + 1, len(defined))
                ]
                H_final_pi_pairs_abs_mean = math.fsum(diffs) / len(diffs)
            else:
                H_final_pi_pairs_abs_mean = None
            if H_trace is not None:
                H_trace.append({
                    "step": step,
                    "H_l2": l2,
                    "H_abs_mean": abs_mean,
                    "pi": {str(v): pi[v] for v in defined},
                })
        else:
            H_l2_final = None
            H_abs_mean_final = None
            H_final_pairs = []
            H_final_pi_pairs_abs_mean = None
            if H_trace is not None:
                H_trace.append({
                    "step": step,
                    "H_l2": None,
                    "H_abs_mean": None,
                    "pi": {str(v): pi[v] for v in defined},
                })

    def record_a4(clique: Sequence[int], step: int) -> None:
        nonlocal a4_best_residual, a4_best_step, a4_best_freqs
        nonlocal a4_best_dist_cv, a4_best_scale, a4_best_gram, a4_best_nodes
        nonlocal a4_best_rank4, a4_best_det_norm
        nonlocal a4_min_residual_any, a4_hits_005, a4_hits_010, a4_hits_020
        nonlocal first_a4_step_010, first_a4_step_020
        xs = [nodes[v].flow_x() for v in clique]
        geom = a4_geometry(xs)
        resid = geom["a4_residual"]
        if resid is None:
            return
        if a4_min_residual_any is None or resid < a4_min_residual_any:
            a4_min_residual_any = float(resid)
        if geom["a4_rank4"]:
            if resid <= 0.05:
                a4_hits_005 += 1
            if resid <= 0.10:
                a4_hits_010 += 1
                if first_a4_step_010 is None:
                    first_a4_step_010 = step
            if resid <= 0.20:
                a4_hits_020 += 1
                if first_a4_step_020 is None:
                    first_a4_step_020 = step
        if a4_best_residual is None or resid < a4_best_residual:
            a4_best_residual = float(resid)
            a4_best_step = step
            a4_best_freqs = [nodes[v].F for v in clique]
            a4_best_dist_cv = geom["a4_dist_cv"]
            a4_best_scale = geom["a4_scale"]
            a4_best_gram = geom["a4_gram"]
            a4_best_nodes = sorted(int(v) for v in clique)
            a4_best_rank4 = bool(geom["a4_rank4"])
            a4_best_det_norm = float(geom["a4_det_norm"])

    def current_edges() -> Set[Tuple[int, int]]:
        return forward_pairs | {(min(a, b), max(a, b)) for a, b in back_list}

    def capture_evolution(step: int, event_tag: str) -> None:
        if evolution_trace is None:
            return
        evolution_trace.append({
            "step": step,
            "event": event_tag,
            "active": sorted(int(v) for v in active),
            "dead_count": dead_count,
            "W_absorbed": W_absorbed,
            "nodes": {
                str(v): {
                    "id": int(v),
                    "F": nodes[v].F,
                    "E": nodes[v].E,
                    "P": nodes[v].P,
                    "R": nodes[v].R,
                    "D": nodes[v].D,
                    "parent": nodes[v].parent,
                    "q_prod": nodes[v].q_prod,
                    "q_prol": nodes[v].q_prol,
                    "q_conn": nodes[v].q_conn,
                    "flow_x": list(nodes[v].flow_x()),
                }
                for v in sorted(active)
            },
            "forward_edges": [[int(u), int(v)] for u, v in sorted(forward_pairs)],
            "back_edges": [[int(u), int(v)] for u, v in back_list],
        })

    def capture_k5_graph(clique: Sequence[int], step: int) -> None:
        """记录实际五节点诱导子图的有向边、方向、重数及连通性。"""
        if k5_graph_events is None:
            return
        clq = tuple(sorted(int(v) for v in clique))
        key = (step, clq)
        if key in seen_k5_graph_keys or len(k5_graph_events) >= 500:
            return
        seen_k5_graph_keys.add(key)
        cset = set(clq)
        internal_fwd = sorted((u, v) for u, v in forward_pairs if u in cset and v in cset)
        internal_back = [(u, v) for u, v in back_list if u in cset and v in cset]
        directed = set(internal_fwd) | set(internal_back)
        pairs = list(itertools.combinations(clq, 2))
        covered_pairs = {tuple(sorted((u, v))) for u, v in directed}
        dirs_by_pair = {}
        for a, b in pairs:
            dirs = []
            if (a, b) in directed:
                dirs.append(f"{a}->{b}")
            if (b, a) in directed:
                dirs.append(f"{b}->{a}")
            dirs_by_pair[f"{a}-{b}"] = dirs
        in_deg = {v: 0 for v in clq}
        out_deg = {v: 0 for v in clq}
        for u, v in internal_fwd + internal_back:
            out_deg[u] += 1
            in_deg[v] += 1
        # 五节点前向子图连通性（前向边本身构成全局有向树）
        fwd_adj = {v: set() for v in clq}
        for u, v in internal_fwd:
            fwd_adj[u].add(v)
            fwd_adj[v].add(u)
        fwd_seen = set()
        stack = [clq[0]]
        while stack:
            x = stack.pop()
            if x in fwd_seen:
                continue
            fwd_seen.add(x)
            stack.extend(fwd_adj[x] - fwd_seen)
        # 有向强连通分量数（按互达关系分组）
        reach = {}
        for s in clq:
            seen = {s}
            stack = [s]
            while stack:
                x = stack.pop()
                for u, v in directed:
                    if u == x and v not in seen:
                        seen.add(v)
                        stack.append(v)
            reach[s] = seen
        scc_left = set(clq)
        scc_sizes = []
        while scc_left:
            s0 = next(iter(scc_left))
            comp = {v for v in scc_left if v in reach[s0] and s0 in reach[v]}
            scc_sizes.append(len(comp))
            scc_left -= comp
        used_forward_pairs = {tuple(sorted(e)) for e in internal_fwd}
        used_back_dirs = set(internal_back)
        simple_one_per_pair = all(len(v) == 1 for v in dirs_by_pair.values())
        k5_graph_events.append({
            "step": step,
            "clique": list(clq),
            "freqs": [nodes[v].F for v in clq],
            "V_active": len(active),
            "N_back_total": len(back_list),
            "support_pairs_covered": len(covered_pairs),
            "is_k5_support": len(covered_pairs) == 10,
            "internal_forward_edges": [[u, v] for u, v in internal_fwd],
            "internal_back_edges": [[u, v] for u, v in internal_back],
            "internal_forward_count": len(internal_fwd),
            "internal_back_count": len(internal_back),
            "distinct_directed_edges": len(directed),
            "back_multiplicity_excess": len(internal_back) - len(used_back_dirs),
            "bidirectional_pairs": [k for k, v in dirs_by_pair.items() if len(v) == 2],
            "simple_one_edge_per_pair": simple_one_per_pair,
            "is_tournament_orientation": len(covered_pairs) == 10 and len(directed) == 10 and simple_one_per_pair,
            "forward_spanning_tree_on_clique": len(internal_fwd) == 4 and len(fwd_seen) == 5,
            "forward_tree_components": 5 - len(internal_fwd) if len(internal_fwd) < 4 else (1 if len(fwd_seen) == 5 else 2),
            "internal_cycle_rank_multigraph": len(internal_fwd) + len(internal_back) - 4,
            "in_degree_multiset": sorted(in_deg.values()),
            "out_degree_multiset": sorted(out_deg.values()),
            "scc_sizes": sorted(scc_sizes, reverse=True),
            "pair_directions": dirs_by_pair,
            "total_forward_tree_edges": len(forward_pairs),
            "total_back_edges_multigraph": len(back_list),
        })

    def check_cliques(step: int, force_k5: bool = False) -> None:
        nonlocal first_k4_step, first_k5_step, first_k5_freqs
        nonlocal first_equal_k5_step, ever_equal_freq_k5
        if len(active) < 4:
            return
        adj = _adjacency(active, current_edges())
        if first_k4_step is None:
            if find_cliques_of_size(active, adj, size=4, cap=1):
                first_k4_step = step
        if track_k5 and (force_k5 or len(active) >= 5) and (first_k5_step is None or force_k5):
            cliques = find_cliques_of_size(active, adj, size=5, cap=50)
            if cliques:
                first_freq_list = [nodes[v].F for v in cliques[0]]
                if first_k5_step is None:
                    first_k5_step = step
                    first_k5_freqs = first_freq_list
                for clq in cliques:
                    freq_list = [nodes[v].F for v in clq]
                    k5_sums_seen.add(sum(freq_list))
                    capture_k5_graph(clq, step)
                    record_a4(clq, step)
                    if len(set(freq_list)) == 1:
                        ever_equal_freq_k5 = True
                        if first_equal_k5_step is None:
                            first_equal_k5_step = step
                        fval = freq_list[0]
                        equal_k5_sums_seen.add(5 * fval)
                        if fval not in equal_freq_k5_freqs and len(equal_freq_k5_freqs) < 100:
                            equal_freq_k5_freqs.append(fval)

    def delete_subtree(start: int, step: int) -> None:
        nonlocal W_absorbed, dead_count
        # 收集子树
        stack = [start]
        subtree: Set[int] = set()
        while stack:
            v = stack.pop()
            if v not in active or v in subtree:
                continue
            subtree.add(v)
            for ch in children.get(v, ()):
                if ch in active:
                    stack.append(ch)
        if not subtree:
            return
        W = sum(nodes[v].R for v in subtree)
        W_absorbed += W
        dead_count += len(subtree)
        # 删除节点
        for v in subtree:
            active.discard(v)
            nodes[v].alive = False
            children.pop(v, None)
        # 清理父节点的 child 指针
        for v in list(subtree):
            p = nodes[v].parent
            if p is not None and p in children:
                children[p].discard(v)
        # 清理边
        new_back: List[Tuple[int, int]] = []
        new_back_r: List[float] = []
        for idx_b, (a, b) in enumerate(back_list):
            if a not in subtree and b not in subtree:
                new_back.append((a, b))
                if idx_b < len(back_r_list):
                    new_back_r.append(back_r_list[idx_b])
        back_list[:] = new_back
        if back_r_list or new_back_r:
            back_r_list[:] = new_back_r
        for e in list(forward_pairs):
            if e[0] in subtree or e[1] in subtree:
                forward_pairs.discard(e)
        counts["deletions"] += 1

    for step in range(1, steps + 1):
        if not active:
            if absorption_step is None:
                absorption_step = step - 1
            update_pair_history(step - 1)
            break

        # 均匀调度模板
        active_snapshot = sorted(active)
        i = rng.choice(active_snapshot)
        node = nodes[i]
        tilde = node.R - node.E
        # R2 事件前观测量（不改变任何既有计算与随机数流）
        r_pre = node.R
        e_pay = None
        edge_dst = None

        if tilde < -1e-12:
            delete_subtree(i, step)
            max_v = max(max_v, len(active))
            max_back = max(max_back, len(back_list))
            update_pair_history(step)
            capture_evolution(step, "delete")
            if on_event is not None:
                on_event({
                    "step": step,
                    "kind": "delete",
                    "src": i,
                    "dst": None,
                    "R_pre": r_pre,
                    "tilde_pre": tilde,
                    "E_i": node.E,
                    "E_e": None,
                    "active": active,
                    "nodes": nodes,
                    "forward_pairs": forward_pairs,
                    "back_list": back_list,
                    "back_r_list": back_r_list,
                })
            continue

        K = max(0, int(math.floor(tilde / h + 1e-12)))

        # 抽原子操作
        u = rng.random()
        if u < node.q_prod:
            op = 0
        elif u < node.q_prod + node.q_prol:
            op = 1
        else:
            op = 2

        if op == 0:
            # 产出：五通道累计 (P, -m)
            event_tag = "prod"
            delta_r = node.P - node.E
            node.R += delta_r
            node.D += node.E
            node.cum_P += node.P
            node.cum_m += node.E
            delta = 1 if node.n_val > node.F else (-1 if node.n_val < node.F else 0)
            _update_q(node, "prod", delta, eps, lam)
            counts["prod"] += 1

        elif op == 1:
            # 增殖
            counts["prol_attempt"] += 1
            k = spec.sample_k(node.F, rng)
            if k <= K:
                event_tag = "prol_success"
                counts["prol_success"] += 1
                child_id = next_id
                next_id += 1
                n_child = spec.sample_energy_n(rng)
                child = Node(
                    idx=child_id,
                    F=k,
                    E=h * k,
                    P=h * n_child,
                    n_val=n_child,
                    R=h * k,
                    parent=i,
                    cum_I=h * k,  # 出生层收入 I_j=E_j
                )
                # 父节点支付维持 + 前向边代价
                node.R -= node.E + child.E
                node.D += node.E + child.E
                node.cum_m += node.E
                node.cum_O += child.E
                nodes[child_id] = child
                active.add(child_id)
                children.setdefault(i, set()).add(child_id)
                children[child_id] = set()
                forward_pairs.add((i, child_id))
                e_pay = child.E
                edge_dst = child_id
                _update_q(node, "prol_success", 0, eps, lam)
                check_cliques(step)
            else:
                event_tag = "prol_fail"
                counts["prol_fail"] += 1
                node.R -= node.E
                node.D += node.E
                node.cum_m += node.E
                _update_q(node, "prol_fail", 0, eps, lam)

        else:
            # 连接
            counts["conn_attempt"] += 1
            candidates = [
                t for t in active
                if t != i and nodes[t].E <= node.P + 1e-12
            ]
            if not candidates:
                event_tag = "conn_fail"
                counts["conn_fail"] += 1
                node.R -= node.E
                node.D += node.E
                node.cum_m += node.E
                _update_q(node, "conn_fail", 0, eps, lam)
            else:
                target = rng.choice(candidates)
                target_node = nodes[target]
                if target_node.E <= tilde + 1e-12:
                    # 成功
                    event_tag = "conn_success"
                    counts["conn_success"] += 1
                    pay = target_node.E
                    node.R -= node.E + pay
                    node.D += node.E + pay
                    node.cum_m += node.E
                    node.cum_O += pay
                    target_node.R += pay
                    target_node.cum_I += pay
                    back_list.append((i, target))
                    if on_event is not None and tilde > 0:
                        back_r_list.append(pay / tilde)
                    e_pay = pay
                    edge_dst = target
                    _update_q(node, "conn_success", 0, eps, lam)
                    check_cliques(step, force_k5=True)
                else:
                    event_tag = "conn_fail"
                    counts["conn_fail"] += 1
                    node.R -= node.E
                    node.D += node.E
                    node.cum_m += node.E
                    _update_q(node, "conn_fail", 0, eps, lam)

        max_v = max(max_v, len(active))
        max_back = max(max_back, len(back_list))
        update_pair_history(step)
        capture_evolution(step, event_tag)
        # 可选只读观测钩子（默认 None；回调内应立即读取所需数值，勿跨步持有 Node 可变引用）
        if on_event is not None:
            on_event({
                "step": step,
                "kind": event_tag,
                "src": i,
                "dst": edge_dst,
                "R_pre": r_pre,
                "tilde_pre": tilde,
                "E_i": node.E,
                "E_e": e_pay,
                "active": active,
                "nodes": nodes,
                "forward_pairs": forward_pairs,
                "back_list": back_list,
                "back_r_list": back_r_list,
            })

        # 最终状态补做一次团检查
    if active and track_k5:
        check_cliques(steps, force_k5=True)

    # 结束统计
    active_sorted = sorted(active)
    final_edges = current_edges()
    adj_final = _adjacency(active_sorted, final_edges)
    k5_final = find_cliques_of_size(active_sorted, adj_final, 5, cap=200) if len(active_sorted) >= 5 else []
    k5_sums = []
    k5_equal = 0
    k5_equal_f: List[int] = []
    for clq in k5_final:
        fs = [nodes[v].F for v in clq]
        k5_sums.append(sum(fs))
        capture_k5_graph(clq, steps)
        record_a4(clq, steps)
        if len(set(fs)) == 1:
            k5_equal += 1
            k5_equal_f.append(fs[0])
    k4_final = find_cliques_of_size(active_sorted, adj_final, 4, cap=1) if len(active_sorted) >= 4 else []

    # 末态遍历全部五节点子集，在 H≅R^4 中筛选正四单纯形（不要求图为 K5）
    a4_all5_best_residual: Optional[float] = None
    a4_all5_best_freqs: Optional[List[int]] = None
    a4_all5_best_nodes: Optional[List[int]] = None
    a4_all5_best_rank4: Optional[bool] = None
    a4_all5_best_det_norm: Optional[float] = None
    a4_all5_best_dist_cv: Optional[float] = None
    a4_all5_best_gram: Optional[List[List[float]]] = None
    a4_all5_evaluated = 0
    a4_all5_rank4_count = 0
    if len(active_sorted) >= 5:
        for comb in itertools.combinations(active_sorted, 5):
            a4_all5_evaluated += 1
            geom = a4_geometry([nodes[v].flow_x() for v in comb])
            if geom["a4_rank4"]:
                a4_all5_rank4_count += 1
            resid = geom["a4_residual"]
            if resid is not None and (a4_all5_best_residual is None or resid < a4_all5_best_residual):
                a4_all5_best_residual = float(resid)
                a4_all5_best_freqs = [nodes[v].F for v in comb]
                a4_all5_best_nodes = list(comb)
                a4_all5_best_rank4 = bool(geom["a4_rank4"])
                a4_all5_best_det_norm = float(geom["a4_det_norm"])
                a4_all5_best_dist_cv = geom["a4_dist_cv"]
                a4_all5_best_gram = geom["a4_gram"]

    max_clique_size = 0
    for size in (5, 4, 3, 2):
        if find_cliques_of_size(active_sorted, adj_final, size, cap=1):
            max_clique_size = size
            break

    if trace_graph:
        final_graph_snapshot = {
            "V": len(active_sorted),
            "nodes": [
                {
                    "id": v,
                    "F": nodes[v].F,
                    "parent": nodes[v].parent,
                    "R": nodes[v].R,
                    "D": nodes[v].D,
                    "flow_x": list(nodes[v].flow_x()),
                }
                for v in active_sorted
            ],
            "forward_edges": [[u, v] for u, v in sorted(forward_pairs)],
            "back_edges": [[u, v] for u, v in back_list],
            "k5_final_cliques": [list(clq) for clq in k5_final],
            "a4_best_nodes": a4_best_nodes,
            "a4_all5_best_nodes": a4_all5_best_nodes,
        }

    total_R = sum(nodes[v].R for v in active_sorted)
    mean_q = {
        "q_prod": (sum(nodes[v].q_prod for v in active_sorted) / len(active_sorted)) if active_sorted else 0.0,
        "q_prol": (sum(nodes[v].q_prol for v in active_sorted) / len(active_sorted)) if active_sorted else 0.0,
        "q_conn": (sum(nodes[v].q_conn for v in active_sorted) / len(active_sorted)) if active_sorted else 0.0,
    }
    total_F_active = sum(nodes[v].F for v in active_sorted)

    return {
        "absorbed": len(active_sorted) == 0,
        "absorption_step": absorption_step,
        "V_final": len(active_sorted),
        "max_V": max_v,
        "N_back_final": len(back_list),
        "max_back": max_back,
        "N_dead": dead_count,
        "W_absorbed": W_absorbed,
        "total_R": total_R,
        "total_F_active": total_F_active,
        "max_F_active": max((nodes[v].F for v in active_sorted), default=0),
        **counts,
        "first_k4_step": first_k4_step,
        "first_k5_step": first_k5_step,
        "first_k5_freqs": first_k5_freqs,
        "first_equal_k5_step": first_equal_k5_step,
        "k5_final_count": len(k5_final),
        "k5_final_sums": k5_sums,
        "k5_final_equal_count": k5_equal,
        "k5_final_equal_freqs": k5_equal_f,
        "ever_equal_freq_k5": ever_equal_freq_k5,
        "equal_freq_k5_freqs": equal_freq_k5_freqs,
        "k5_sums_seen": sorted(k5_sums_seen),
        "equal_k5_sums_seen": sorted(equal_k5_sums_seen),
        # 四维 A4 几何筛选字段
        "a4_best_residual": a4_best_residual,
        "a4_best_step": a4_best_step,
        "a4_best_freqs": a4_best_freqs,
        "a4_best_nodes": a4_best_nodes,
        "a4_best_dist_cv": a4_best_dist_cv,
        "a4_best_scale": a4_best_scale,
        "a4_best_gram": a4_best_gram,
        "a4_best_rank4": a4_best_rank4,
        "a4_best_det_norm": a4_best_det_norm,
        "a4_min_residual_any": a4_min_residual_any,
        "a4_hits_005": a4_hits_005,
        "a4_hits_010": a4_hits_010,
        "a4_hits_020": a4_hits_020,
        "first_a4_step_010": first_a4_step_010,
        "first_a4_step_020": first_a4_step_020,
        "a4_all5_evaluated": a4_all5_evaluated,
        "a4_all5_rank4_count": a4_all5_rank4_count,
        "a4_all5_best_residual": a4_all5_best_residual,
        "a4_all5_best_freqs": a4_all5_best_freqs,
        "a4_all5_best_nodes": a4_all5_best_nodes,
        "a4_all5_best_rank4": a4_all5_best_rank4,
        "a4_all5_best_det_norm": a4_all5_best_det_norm,
        "a4_all5_best_dist_cv": a4_all5_best_dist_cv,
        "a4_all5_best_gram": a4_all5_best_gram,
        # 差异历史总和 H_ij = sum_tau (pi_i - pi_j)
        "H_l2_max": H_l2_max,
        "H_l2_final": H_l2_final,
        "H_abs_mean_max": H_abs_mean_max,
        "H_abs_mean_final": H_abs_mean_final,
        "H_final_pairs": H_final_pairs,
        "H_final_pi_pairs_abs_mean": H_final_pi_pairs_abs_mean,
        "H_trace": H_trace,
        "max_clique_final": max_clique_size,
        "mean_q_prod": mean_q["q_prod"],
        "mean_q_prol": mean_q["q_prol"],
        "mean_q_conn": mean_q["q_conn"],
        "root_energy_n": root_n,
        "survived_to_horizon": len(active_sorted) > 0,
        **({"k5_graph_events": k5_graph_events, "final_graph": final_graph_snapshot} if trace_graph else {}),
        **({"evolution_trace": evolution_trace} if trace_evolution else {}),
    }


# ---------------------------------------------------------------------------
# 参数扫描
# ---------------------------------------------------------------------------

def parse_floats(text: str) -> List[float]:
    return [float(x) for x in text.split(",") if x.strip()]


def scan(
    sigmas: Sequence[float],
    s_es: Sequence[float],
    epsilons: Sequence[float],
    lambdas: Sequence[float],
    steps: int,
    reps: int,
    base_seed: int,
    out_csv: Path,
    out_json: Path,
) -> None:
    rows: List[Dict[str, object]] = []
    summary: List[Dict[str, object]] = []

    total_combos = len(sigmas) * len(s_es) * len(epsilons) * len(lambdas)
    combo_i = 0
    for sigma in sigmas:
        for s_e in s_es:
            spec = Spectrum(sigma, s_e)
            for eps in epsilons:
                for lam in lambdas:
                    combo_i += 1
                    run_stats: List[Dict[str, object]] = []
                    for rep in range(reps):
                        seed = base_seed + combo_i * 100000 + rep
                        st = simulate(spec, eps, lam, steps, seed)
                        st.update({
                            "sigma": sigma, "s_E": s_e, "eps": eps, "lam": lam,
                            "rep": rep, "seed": seed,
                        })
                        run_stats.append(st)
                        rows.append(st)
                    # 汇总
                    n = len(run_stats)
                    surv = sum(1 for r in run_stats if r["survived_to_horizon"])
                    k4_any = sum(1 for r in run_stats if r["first_k4_step"] is not None or r["max_clique_final"] >= 4)
                    k5_any = sum(1 for r in run_stats if r["first_k5_step"] is not None or r["k5_final_count"] > 0)
                    eq_k5_any = sum(1 for r in run_stats if r["ever_equal_freq_k5"] or r["k5_final_equal_count"] > 0)
                    a4_005_any = sum(1 for r in run_stats if r["a4_hits_005"] > 0)
                    a4_010_any = sum(1 for r in run_stats if r["a4_hits_010"] > 0)
                    a4_020_any = sum(1 for r in run_stats if r["a4_hits_020"] > 0)
                    a4_resids = [r["a4_best_residual"] for r in run_stats if r["a4_best_residual"] is not None]
                    a4_min = min(a4_resids) if a4_resids else None
                    a4_all5_resids = [r["a4_all5_best_residual"] for r in run_stats if r["a4_all5_best_residual"] is not None]
                    a4_all5_min = min(a4_all5_resids) if a4_all5_resids else None
                    a4_all5_eval = sum(int(r["a4_all5_evaluated"]) for r in run_stats)
                    H_l2_maxs = [r["H_l2_max"] for r in run_stats if r["H_l2_max"] is not None]
                    H_abs_finals = [r["H_abs_mean_final"] for r in run_stats if r["H_abs_mean_final"] is not None]
                    H_pi_finals = [r["H_final_pi_pairs_abs_mean"] for r in run_stats if r["H_final_pi_pairs_abs_mean"] is not None]
                    max_clique = max(int(r["max_clique_final"]) for r in run_stats)
                    summary.append({
                        "sigma": sigma,
                        "s_E": s_e,
                        "eps": eps,
                        "lam": lam,
                        "n_runs": n,
                        "survived": surv,
                        "survive_rate": surv / n if n else 0.0,
                        "mean_V": sum(int(r["V_final"]) for r in run_stats) / n,
                        "max_V": max(int(r["max_V"]) for r in run_stats),
                        "mean_max_V": sum(int(r["max_V"]) for r in run_stats) / n,
                        "mean_back": sum(int(r["N_back_final"]) for r in run_stats) / n,
                        "max_back": max(int(r["max_back"]) for r in run_stats),
                        "mean_prol_success": sum(int(r["prol_success"]) for r in run_stats) / n,
                        "mean_conn_success": sum(int(r["conn_success"]) for r in run_stats) / n,
                        "k4_any": k4_any,
                        "k5_any": k5_any,
                        "equal_freq_k5_any": eq_k5_any,
                        "max_clique_final": max_clique,
                        "k5_sum_values": sorted({s for r in run_stats for s in r["k5_sums_seen"]} | {s for r in run_stats for s in r["k5_final_sums"]}),
                        "equal_k5_sums_seen": sorted({s for r in run_stats for s in r["equal_k5_sums_seen"]}),
                        "equal_k5_freqs": sorted({f for r in run_stats for f in r["equal_freq_k5_freqs"]} | {f for r in run_stats for f in r["k5_final_equal_freqs"]}),
                        "a4_005_any": a4_005_any,
                        "a4_010_any": a4_010_any,
                        "a4_020_any": a4_020_any,
                        "a4_evaluated_runs": len(a4_resids),
                        "a4_best_residual_min": a4_min,
                        "a4_all5_evaluated": a4_all5_eval,
                        "a4_all5_evaluated_runs": len(a4_all5_resids),
                        "a4_all5_best_residual_min": a4_all5_min,
                        "H_runs_with_pairs": len(H_l2_maxs),
                        "H_l2_max_mean": (sum(H_l2_maxs) / len(H_l2_maxs)) if H_l2_maxs else None,
                        "H_abs_mean_final_mean": (sum(H_abs_finals) / len(H_abs_finals)) if H_abs_finals else None,
                        "H_final_pi_pairs_abs_mean_mean": (sum(H_pi_finals) / len(H_pi_finals)) if H_pi_finals else None,
                    })
                    print(
                        f"[{combo_i}/{total_combos}] sigma={sigma} sE={s_e} eps={eps} lam={lam} "
                        f"surv={surv}/{n} k5={k5_any} eqK5={eq_k5_any} maxClq={max_clique}",
                        flush=True,
                    )

    out_csv.parent.mkdir(parents=True, exist_ok=True)
    fieldnames = sorted({k for row in rows for k in row.keys()})
    with out_csv.open("w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        for row in rows:
            writer.writerow({k: (json.dumps(v, ensure_ascii=False) if isinstance(v, (list, dict)) else v) for k, v in row.items()})
    with out_json.open("w", encoding="utf-8") as f:
        json.dump({"config": {
            "sigmas": list(sigmas), "s_es": list(s_es), "epsilons": list(epsilons),
            "lambdas": list(lambdas), "steps": steps, "reps": reps, "base_seed": base_seed,
            "templates": {"scheduler": "uniform alive nodes", "target_kernel": "uniform candidates"},
        }, "summary": summary}, f, ensure_ascii=False, indent=2)
    print(f"Wrote {out_csv} and {out_json}")


def main() -> None:
    parser = argparse.ArgumentParser(description="节点弦模型数值模拟原型")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_single = sub.add_parser("single", help="运行单次模拟")
    p_single.add_argument("--sigma", type=float, default=2.5)
    p_single.add_argument("--s-e", type=float, default=2.5)
    p_single.add_argument("--eps", type=float, default=0.1)
    p_single.add_argument("--lam", type=float, default=0.05)
    p_single.add_argument("--steps", type=int, default=300)
    p_single.add_argument("--seed", type=int, default=1)
    p_single.add_argument("--history-trace", action="store_true", help="输出逐步 π_i 与 H 聚合迹")
    p_single.add_argument("--graph-trace", action="store_true", help="输出 K5 实际图结构与末态边表")

    p_scan = sub.add_parser("scan", help="参数扫描")
    p_scan.add_argument("--sigmas", type=str, default="2.1,2.5,3.0,3.5")
    p_scan.add_argument("--s-es", type=str, default="2.1,2.5,3.0,3.5")
    p_scan.add_argument("--epsilons", type=str, default="0.1,0.25,0.5")
    p_scan.add_argument("--lambdas", type=str, default="0.0,0.05,0.2")
    p_scan.add_argument("--steps", type=int, default=300)
    p_scan.add_argument("--reps", type=int, default=20)
    p_scan.add_argument("--base-seed", type=int, default=20261220)
    p_scan.add_argument("--out-csv", type=Path, default=Path("scan_runs.csv"))
    p_scan.add_argument("--out-json", type=Path, default=Path("scan_summary.json"))

    args = parser.parse_args()
    if args.cmd == "single":
        spec = Spectrum(args.sigma, args.s_e)
        res = simulate(spec, args.eps, args.lam, args.steps, args.seed, trace_history=args.history_trace, trace_graph=args.graph_trace)
        print(json.dumps(res, ensure_ascii=False, indent=2))
    elif args.cmd == "scan":
        sigmas = parse_floats(args.sigmas)
        s_es = parse_floats(args.s_es)
        epsilons = parse_floats(args.epsilons)
        lambdas = parse_floats(args.lambdas)
        scan(sigmas, s_es, epsilons, lambdas, args.steps, args.reps, args.base_seed, args.out_csv, args.out_json)


if __name__ == "__main__":
    main()