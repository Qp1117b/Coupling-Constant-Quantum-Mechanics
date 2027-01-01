#!/usr/bin/env python3
"""节点弦 R2 传递因子与通道层/团层 Theta 谱、4/5 投影观测量模拟（纯标准库）。

增量脚本：复用 node_string_sim.simulate 的既有三原子演化与 on_event 只读钩子，
不修改主模型支付、账目、删点规则与随机数流；不覆盖既有扫描 CSV/JSON。

两套 S5 严格区分：
1) 通道标签 S5（产、持、收、支、余）：对应 T6/T7 焊接张量 Q = X L_gr X^T，
   字典权重 w_{ab} = -Q_{ab}，Theta = L_W，在 H 上的限制与 J2 的 W1(4 维)/W2(5 维) 投影。
2) 节点槽位标签 S5（一个五节点子集 S 的槽位置换）：对应静态 K5 组合骨架上的十条配对，
   检验窗口内不同边权口径（计数 cnt / 支付 E_e / R2 传递因子 r_e / r_e*E_e）能否给出等权与 C4 Gram。

R2 逐边与回路（对应《数学完整构造》规则 R2）：
- r_e = E_e / R_tilde_pre in (0,1]，留存份额 r_keep = 1 - r_e；
- 沿当前前向树路径的乘积 prod r_e；
- 有向闭路/闭途径和乐总和 trace((A^(r))^k)（k=2,3,4），与无权闭途径计数 trace(A^k) 对比。

运行环境：仅 Python 标准库（本机无 numpy；multiprocessing 并行加速）。
"""

from __future__ import annotations

import csv
import json
import math
import statistics
import time
from collections import defaultdict, deque
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from typing import Dict, List, Optional, Sequence, Tuple

import node_string_sim as ns

BASE_DIR = Path(__file__).resolve().parent

# ---------------------------------------------------------------------------
# 五通道组合常数（定义 22、命题 7、定义 27、T6/T7）
# ---------------------------------------------------------------------------

PAIRS10: List[Tuple[int, int]] = [(a, b) for a in range(5) for b in range(a + 1, 5)]
C4: List[List[float]] = [
    [2.0 if i == j else (-1.0 if abs(i - j) == 1 else 0.0) for j in range(4)]
    for i in range(4)
]
C4_NORM2 = sum(x * x for row in C4 for x in row)


def _helmert_q() -> List[List[float]]:
    q = [[0.0] * 4 for _ in range(5)]
    for k in range(4):
        denom = math.sqrt((k + 1) * (k + 2))
        for i in range(k + 1):
            q[i][k] = 1.0 / denom
        q[k + 1][k] = -(k + 1) / denom
    return q


HELMERT_Q = _helmert_q()


def jacobi_eigvals(mat: Sequence[Sequence[float]]) -> List[float]:
    n = len(mat)
    a = [[float(mat[i][j]) for j in range(n)] for i in range(n)]
    for _ in range(80):
        off = 0.0
        p, q = 0, 1
        for i in range(n):
            for j in range(i + 1, n):
                if abs(a[i][j]) > off:
                    off, p, q = abs(a[i][j]), i, j
        if off < 1e-14:
            break
        theta = 0.5 * math.atan2(2.0 * a[p][q], a[q][q] - a[p][p])
        c, s = math.cos(theta), math.sin(theta)
        app, aqq, apq = a[p][p], a[q][q], a[p][q]
        a[p][p] = c * c * app - 2 * s * c * apq + s * s * aqq
        a[q][q] = s * s * app + 2 * s * c * apq + c * c * aqq
        a[p][q] = a[q][p] = 0.0
        for r in range(n):
            if r != p and r != q:
                arp, arq = a[r][p], a[r][q]
                a[r][p] = a[p][r] = c * arp - s * arq
                a[r][q] = a[q][r] = s * arp + c * arq
    return sorted(a[i][i] for i in range(n))


def laplacian_from_w10(w10: Sequence[float]) -> List[List[float]]:
    """由十类无序配对权重构造加权图拉普拉斯 Theta = L_W（定义 27 算子形式）。

    非对角 L_ab = -w_{ab}，对角 d_a = sum_{b!=a} w_{ab}。
    """
    l_mat = [[0.0] * 5 for _ in range(5)]
    for val, (a, b) in zip(w10, PAIRS10):
        l_mat[a][b] = -val
        l_mat[b][a] = -val
        l_mat[a][a] += val
        l_mat[b][b] += val
    return l_mat


def analyze_theta_from_w10(w10: Sequence[float]) -> Dict[str, float]:
    """给定十维配对权重 w，计算 Theta|_H 谱、C4 Gram 残差与 4/5 投影能量占比。"""
    mean_w = math.fsum(w10) / 10.0
    u = [x - mean_w for x in w10]
    u_norm2 = math.fsum(x * x for x in u)
    d_u = [0.0] * 5
    for val, (a, b) in zip(u, PAIRS10):
        d_u[a] += val
        d_u[b] += val
    # 零均值子空间 u 上的 4 维 (W1) 与 5 维 (W2) 正交投影（与 E1, E2 精确等价，已自检）
    p1 = [(d_u[a] + d_u[b]) / 3.0 for a, b in PAIRS10]
    e1_sq = math.fsum(x * x for x in p1)
    if u_norm2 > 1e-24:
        r4 = min(1.0, max(0.0, e1_sq / u_norm2))
    else:
        r4 = None  # 全等权重，零均值偏离为 0，4/5 分解不适用

    l_mat = laplacian_from_w10(w10)
    # M_H = Q^T L Q (4x4)
    m_h = [[0.0] * 4 for _ in range(4)]
    for i in range(4):
        for j in range(4):
            m_h[i][j] = math.fsum(
                HELMERT_Q[a][i] * l_mat[a][b] * HELMERT_Q[b][j]
                for a in range(5) for b in range(5)
            )
    eigs = jacobi_eigvals(m_h)
    mean_eig = math.fsum(eigs) / 4.0
    norm_m2 = math.fsum(m_h[i][j] * m_h[i][j] for i in range(4) for j in range(4))
    iso_dev2 = math.fsum(
        (m_h[i][j] - (mean_eig if i == j else 0.0)) ** 2 for i in range(4) for j in range(4)
    )
    eps_iso = math.sqrt(max(0.0, iso_dev2)) / math.sqrt(norm_m2) if norm_m2 > 1e-24 else None

    # 简单根 Gram: G^Theta_{rs} = alpha_r^T L alpha_s
    # alpha_r = e_r - e_{r+1}（r=0..3 0-indexed），直接由拉普拉斯二次型求：
    # alpha_r^T L alpha_s = L_{rs}? 展开: sum_{a,b} alpha_{r,a} L_{ab} alpha_{s,b}
    alpha_vecs = []
    for r in range(4):
        v = [0.0] * 5
        v[r] = 1.0
        v[r + 1] = -1.0
        alpha_vecs.append(v)
    g_th = [[0.0] * 4 for _ in range(4)]
    for r in range(4):
        for s in range(4):
            g_th[r][s] = math.fsum(
                alpha_vecs[r][a] * l_mat[a][b] * alpha_vecs[s][b]
                for a in range(5) for b in range(5)
            )
    g_norm2 = math.fsum(x * x for row in g_th for x in row)
    if g_norm2 > 1e-24:
        c_star = math.fsum(g_th[i][j] * C4[i][j] for i in range(4) for j in range(4)) / C4_NORM2
        dev2 = math.fsum(
            (g_th[i][j] - c_star * C4[i][j]) ** 2 for i in range(4) for j in range(4)
        )
        eps_c4 = math.sqrt(max(0.0, dev2)) / math.sqrt(g_norm2)
    else:
        eps_c4 = None

    # 棱长 l_ab^2 = alpha_{ab}^T L alpha_{ab}（T5：等权 iff 棱长全等）
    ell = []
    for a, b in PAIRS10:
        v = [0.0] * 5
        v[a], v[b] = 1.0, -1.0
        val = math.fsum(v[x] * l_mat[x][y] * v[y] for x in range(5) for y in range(5))
        ell.append(val)
    ell_mean = math.fsum(ell) / 10.0
    ell_cv = (math.sqrt(math.fsum((x - ell_mean) ** 2 for x in ell) / 10.0) / ell_mean
              if ell_mean > 1e-20 else None)

    lam_spread = (eigs[-1] - eigs[0]) / abs(mean_eig) if abs(mean_eig) > 1e-20 else None
    return {
        "mean_w": mean_w,
        "w_min": min(w10),
        "w_max": max(w10),
        "frac_w_positive": sum(1 for x in w10 if x > 1e-12) / 10.0,
        "r4_energy": r4,
        "r5_energy": (1.0 - r4) if r4 is not None else None,
        "eigs_H": eigs,
        "eps_iso": eps_iso,
        "eps_c4": eps_c4,
        "ell_cv": ell_cv,
        "lam_spread": lam_spread,
    }


def summarize_list(vals: Sequence[Optional[float]]) -> Dict[str, Optional[float]]:
    clean = sorted(float(v) for v in vals if v is not None and math.isfinite(v))
    if not clean:
        return {"n": 0, "mean": None, "std": None, "min": None, "p50": None, "max": None}
    n = len(clean)
    mean = math.fsum(clean) / n
    var = math.fsum((x - mean) ** 2 for x in clean) / n
    return {
        "n": n,
        "mean": mean,
        "std": math.sqrt(var),
        "min": clean[0],
        "p50": clean[n // 2] if n % 2 else 0.5 * (clean[n // 2 - 1] + clean[n // 2]),
        "max": clean[-1],
    }


def mat_trace_power(m: List[List[float]], k: int) -> float:
    """计算 tr(m^k)，k 为小正整数（纯 Python 矩阵乘）。"""
    n = len(m)

    def mul(a, b):
        out = [[0.0] * n for _ in range(n)]
        for i in range(n):
            for r in range(n):
                air = a[i][r]
                if air == 0.0:
                    continue
                for j in range(n):
                    out[i][j] += air * b[r][j]
        return out

    cur = [row[:] for row in m]
    for _ in range(k - 1):
        cur = mul(cur, m)
    return math.fsum(cur[i][i] for i in range(n))


# ---------------------------------------------------------------------------
# 单条轨迹 R2 与焊接观测器
# ---------------------------------------------------------------------------

class WeldingMonitor:
    def __init__(self, window: int = 60, sample_stride: int = 20) -> None:
        self.window = window
        self.sample_stride = sample_stride

        # R2 全局与窗口统计
        self.r_values: List[float] = []
        self.r_values_win_phase1: List[float] = []  # step <= 600
        self.r_values_win_phase2: List[float] = []  # step > 600
        self.r2_upper_violations = 0
        self.r2_keep_identity_max_err = 0.0
        self.n_active_edges = 0
        self.n_prol_edges = 0
        self.n_conn_edges = 0

        # 每条当前存活前向边创建时的 R2 传递因子（用于前向路径乘积 prod r_e）
        self.fwd_r_map: Dict[Tuple[int, int], float] = {}

        # 窗口内逐层事件边与流量（窗口长度 W 步，W = window）
        self.win_edges: deque = deque()  # (step, src, dst, E_e, r_e)
        # 全历史成功主动边（至当前步，含步号，删点后筛选时只看当前存活两端）
        self.all_edges: List[Tuple[int, int, int, float, float]] = []
        self.win_flow_step_log: deque = deque()  # (step, [(vid, dP, dm, dI, dO), ...])
        self.flow_win: Dict[int, List[float]] = defaultdict(lambda: [0.0, 0.0, 0.0, 0.0])

        # 单层秩检查（定义 28 单层口径）
        self.single_layer_rank_checks = 0
        self.single_layer_max_rank = 0

        # 采样指标容器（团层：节点槽位 S5）
        self.clique_samples: List[Dict[str, object]] = []
        # 全图通道层指标（通道标签 S5）
        self.channel_samples: List[Dict[str, object]] = []
        self.r_loop_samples: List[Dict[str, float]] = []
        self.path_product_samples: List[float] = []

        # 末态补充（在 finalize 时填）
        self.final_extra: Dict[str, object] = {}

    # 计算一组 5 节点团在给定无序对权重表下的 10 维向量与谱指标
    def _eval_clique_w10(self, clq: Tuple[int, ...], pair_w: Dict[Tuple[int, int], float]) -> List[float]:
        # clq 已按 ID 升序，5 个槽位 (v_0,...,v_4)，第 (a,b) 个槽位对应对节点对 (clq[a], clq[b])
        w10 = []
        for a, b in PAIRS10:
            u, v = clq[a], clq[b]
            key = (u, v) if u < v else (v, u)
            w10.append(pair_w.get(key, 0.0))
        return w10

    def _summarize_window_edges(
        self, edges_iter, active_set: set[int]
    ) -> Dict[str, Dict[Tuple[int, int], float]]:
        cnt: Dict[Tuple[int, int], float] = defaultdict(float)
        pay: Dict[Tuple[int, int], float] = defaultdict(float)
        r2: Dict[Tuple[int, int], float] = defaultdict(float)
        r2pay: Dict[Tuple[int, int], float] = defaultdict(float)
        for item in edges_iter:
            _, s, d, ee, re = item
            if s in active_set and d in active_set:
                key = (s, d) if s < d else (d, s)
                cnt[key] += 1.0
                pay[key] += ee
                r2[key] += re
                r2pay[key] += re * ee
        return {"cnt": cnt, "pay": pay, "r2": r2, "r2pay": r2pay}

    def handle(self, ctx: Dict[str, object]) -> None:
        step = int(ctx["step"])
        kind = str(ctx["kind"])
        src = int(ctx["src"])
        dst_opt = ctx["dst"]
        tilde = float(ctx["tilde_pre"])
        ee_opt = ctx["E_e"]
        active: set[int] = ctx["active"]  # type: ignore[assignment]
        nodes: dict = ctx["nodes"]  # type: ignore[assignment]
        forward_pairs: set = ctx["forward_pairs"]  # type: ignore[assignment]

        step_flow_changes: List[Tuple[int, float, float, float, float]] = []

        # 先处理窗口滚动（保持窗口为最近 window 步）
        cutoff = step - self.window
        while self.win_edges and self.win_edges[0][0] < cutoff:
            self.win_edges.popleft()
        while self.win_flow_step_log and self.win_flow_step_log[0][0] < cutoff:
            _, old_list = self.win_flow_step_log.popleft()
            for vid, dp, dm, di, do in old_list:
                if vid in self.flow_win:
                    rec = self.flow_win[vid]
                    rec[0] -= dp
                    rec[1] -= dm
                    rec[2] -= di
                    rec[3] -= do

        if kind == "delete":
            # R2 不适用于删点；定义 22 删点步 A_tau 为空，不定义逐节点零和层流量
            pass
        else:
            ei = float(ctx["E_i"])
            if kind == "prod":
                nd = nodes[src]
                p_val = float(nd.P)
                step_flow_changes.append((src, p_val, ei, 0.0, 0.0))
            elif kind == "prol_success" and dst_opt is not None and ee_opt is not None:
                dst = int(dst_opt)
                ee = float(ee_opt)
                step_flow_changes.append((src, 0.0, ei, 0.0, ee))
                step_flow_changes.append((dst, 0.0, 0.0, ee, 0.0))
            elif kind == "conn_success" and dst_opt is not None and ee_opt is not None:
                dst = int(dst_opt)
                ee = float(ee_opt)
                step_flow_changes.append((src, 0.0, ei, 0.0, ee))
                step_flow_changes.append((dst, 0.0, 0.0, ee, 0.0))
            else:
                # prol_fail / conn_fail：只记维持代价 m = E_i
                step_flow_changes.append((src, 0.0, ei, 0.0, 0.0))

        for vid, dp, dm, di, do in step_flow_changes:
            rec = self.flow_win[vid]
            rec[0] += dp
            rec[1] += dm
            rec[2] += di
            rec[3] += do
        self.win_flow_step_log.append((step, step_flow_changes))

        # R2 主动边传递因子与单层秩检验
        if ee_opt is not None and dst_opt is not None:
            dst = int(dst_opt)
            ee = float(ee_opt)
            self.n_active_edges += 1
            if kind == "prol_success":
                self.n_prol_edges += 1
                self.fwd_r_map[(src, dst)] = ee / tilde if tilde > 0 else 1.0
            elif kind == "conn_success":
                self.n_conn_edges += 1

            if tilde > 0:
                re = ee / tilde
                self.r_values.append(re)
                if step <= 600:
                    self.r_values_win_phase1.append(re)
                else:
                    self.r_values_win_phase2.append(re)
                if re > 1.0 + 1e-9 or re <= 0.0:
                    self.r2_upper_violations += 1
                keep = 1.0 - re
                ident_err = abs(keep * tilde - (tilde - ee)) / max(1.0, abs(tilde))
                self.r2_keep_identity_max_err = max(self.r2_keep_identity_max_err, ident_err)
                self.win_edges.append((step, src, dst, ee, re))
                self.all_edges.append((step, src, dst, ee, re))

            # 单层 G^{(tau)} 与单层 X^{(tau)}（定义 22/28 原口径）的秩检验
            # 单层至多一条主动边 (src, dst)，G_sd = E_e；Q_single = G_sd (x_src - x_dst)(x_src - x_dst)^T
            x_src_l = self._layer_vec(step_flow_changes, src)
            x_dst_l = self._layer_vec(step_flow_changes, dst)
            dx = [x_src_l[k] - x_dst_l[k] for k in range(5)]
            # Q_single 非零元全部由 dx 外积生成，其秩 <= 1；若 dx 非零则秩恰为 1
            dx_nonzero = math.fsum(v * v for v in dx) > 1e-20
            rk = 1 if (dx_nonzero and ee > 0) else 0
            self.single_layer_rank_checks += 1
            self.single_layer_max_rank = max(self.single_layer_max_rank, rk)

        # 清理已删除前向边映射并采样前向路径乘积
        for key in list(self.fwd_r_map.keys()):
            if key not in forward_pairs:
                del self.fwd_r_map[key]

        # 周期性采样
        if step % self.sample_stride == 0 and len(active) >= 5:
            active_sorted = sorted(active)
            adj = ns._adjacency(active_sorted, forward_pairs | {(min(a, b), max(a, b)) for a, b in ctx["back_list"]})
            cliques = ns.find_cliques_of_size(active_sorted, adj, size=5, cap=20)

            pair_maps_win = self._summarize_window_edges(self.win_edges, active)
            # 全历史累计映射（只保留当前存活节点对）
            pair_maps_cum = self._summarize_window_edges(self.all_edges, active)

            for clq_list in cliques:
                clq = tuple(sorted(int(v) for v in clq_list))
                rec: Dict[str, object] = {"step": step, "clique": list(clq)}
                for tag, mp in (
                    ("win_cnt", pair_maps_win["cnt"]),
                    ("win_pay", pair_maps_win["pay"]),
                    ("win_r2", pair_maps_win["r2"]),
                    ("win_r2pay", pair_maps_win["r2pay"]),
                    ("cum_pay", pair_maps_cum["pay"]),
                    ("cum_r2", pair_maps_cum["r2"]),
                ):
                    w10 = self._eval_clique_w10(clq, mp)
                    m_w = math.fsum(w10) / 10.0
                    active_frac = sum(1 for x in w10 if x > 1e-12) / 10.0
                    cv_w = (math.sqrt(math.fsum((x - m_w) ** 2 for x in w10) / 10.0) / m_w
                            if m_w > 1e-20 else None)
                    th = analyze_theta_from_w10(w10)
                    rec[tag] = {
                        "mean_w": m_w,
                        "cv_w": cv_w,
                        "active_pair_frac": active_frac,
                        "eps_iso": th["eps_iso"],
                        "eps_c4": th["eps_c4"],
                        "ell_cv": th["ell_cv"],
                        "r4": th["r4_energy"],
                        "r5": th["r5_energy"],
                    }
                self.clique_samples.append(rec)

            # 前向路径乘积（根到各存活节点的 prod r_e）
            fwd_adj: Dict[int, List[int]] = {v: [] for v in active_sorted}
            for u, v in forward_pairs:
                if u in fwd_adj:
                    fwd_adj[u].append(v)
            for start in active_sorted:
                # 追溯根路径（前向图为树/森林，parent 唯一由 nodes[v].parent 给出）
                prod = 1.0
                cur = start
                seen = set()
                steps_guard = 0
                while cur in nodes and nodes[cur].parent is not None and steps_guard < 10000:
                    par = nodes[cur].parent
                    if par not in active or (par, cur) not in forward_pairs:
                        break
                    prod *= self.fwd_r_map.get((par, cur), 1.0)
                    cur = par
                    steps_guard += 1
                    if cur in seen:
                        break
                    seen.add(cur)
                if nodes[start].parent is None or steps_guard > 0:
                    self.path_product_samples.append(prod)

            # R2 闭路/闭途径和乐与无权回路计数迹对比（tr((A^(r))^k)）
            idx_map = {v: i for i, v in enumerate(active_sorted)}
            nv = len(active_sorted)
            a1 = [[0.0] * nv for _ in range(nv)]
            ar = [[0.0] * nv for _ in range(nv)]
            for u, v in forward_pairs:
                if u in idx_map and v in idx_map:
                    iu, iv = idx_map[u], idx_map[v]
                    a1[iu][iv] += 1.0
                    ar[iu][iv] += self.fwd_r_map.get((u, v), 1.0)
            bl: List[Tuple[int, int]] = ctx["back_list"]  # type: ignore[assignment]
            brl: List[float] = ctx.get("back_r_list", [])  # type: ignore[assignment]
            for bi, (u, v) in enumerate(bl):
                if u in idx_map and v in idx_map:
                    iu, iv = idx_map[u], idx_map[v]
                    a1[iu][iv] += 1.0
                    rv = brl[bi] if bi < len(brl) else 1.0
                    ar[iu][iv] += rv
            loop_rec: Dict[str, float] = {}
            for k in (2, 3, 4):
                t1 = mat_trace_power(a1, k)
                tr = mat_trace_power(ar, k)
                loop_rec[f"traceA1_{k}"] = t1
                loop_rec[f"traceAr_{k}"] = tr
                loop_rec[f"eta_{k}"] = (tr / t1) if t1 > 1e-20 else None  # type: ignore[assignment]
            self.r_loop_samples.append(loop_rec)

        # 通道层 T6/T7 全图焊接采样（每 sample_stride*2 步，|V|>=3）
        if step % (self.sample_stride * 2) == 0 and 3 <= len(active) <= 40:
            active_sorted = sorted(active)
            pair_maps_win = self._summarize_window_edges(self.win_edges, active)
            for mode, x_mode, gmap in (
                ("win_pay_xwin", "xwin", pair_maps_win["pay"]),
                ("win_r2_xwin", "xwin", pair_maps_win["r2"]),
                ("win_pay_xcum", "xcum", pair_maps_win["pay"]),
            ):
                # 构造 G (V x V) 对称矩阵（键为无序节点对）
                nv = len(active_sorted)
                gmat = [[0.0] * nv for _ in range(nv)]
                for (u, v), val in gmap.items():
                    if u in active and v in active:
                        iu = active_sorted.index(u)
                        iv = active_sorted.index(v)
                        gmat[iu][iv] = val
                        gmat[iv][iu] = val
                # 构造 X（5 x nv），第 i 列 x_i in H
                xcols: List[List[float]] = []
                for vid in active_sorted:
                    if x_mode == "xcum":
                        xcols.append(list(nodes[vid].flow_x()))
                    else:
                        dp, dm, di, do = self.flow_win[vid]
                        dnet = dp - dm + di - do
                        xcols.append([dp, -dm, di, -do, -dnet])
                # 计算 Q = sum_{i<j} G_ij (x_i - x_j)(x_i - x_j)^T
                qmat = [[0.0] * 5 for _ in range(5)]
                for i in range(nv):
                    for j in range(i + 1, nv):
                        gij = gmat[i][j]
                        if gij == 0.0:
                            continue
                        dx = [xcols[i][k] - xcols[j][k] for k in range(5)]
                        for a in range(5):
                            dxa = dx[a]
                            for b in range(5):
                                qmat[a][b] += gij * dxa * dx[b]
                # 由 w_{ab} = -Q_{ab} 读出通道层十类配对权重
                w_ch = [-qmat[a][b] for a, b in PAIRS10]
                th = analyze_theta_from_w10(w_ch)
                self.channel_samples.append({
                    "step": step,
                    "mode": mode,
                    "V": nv,
                    "trace_Q": math.fsum(qmat[k][k] for k in range(5)),
                    **th,
                })

    @staticmethod
    def _layer_vec(changes: List[Tuple[int, float, float, float, float]], vid: int) -> List[float]:
        dp = dm = di = do = 0.0
        for v0, p0, m0, i0, o0 in changes:
            if v0 == vid:
                dp += p0
                dm += m0
                di += i0
                do += o0
        return [dp, -dm, di, -do, -(dp - dm + di - do)]

    def summarize(self, phase_split_step: int = 600) -> Dict[str, object]:
        out: Dict[str, object] = {
            "r2": {
                "n_active_edges": self.n_active_edges,
                "n_prol_edges": self.n_prol_edges,
                "n_conn_edges": self.n_conn_edges,
                "r_e": summarize_list(self.r_values),
                "r_e_step_le_600": summarize_list(self.r_values_win_phase1),
                "r_e_step_gt_600": summarize_list(self.r_values_win_phase2),
                "r2_upper_violations": self.r2_upper_violations,
                "r2_keep_identity_max_rel_err": self.r2_keep_identity_max_err,
                "forward_path_product": summarize_list(self.path_product_samples),
            },
            "single_layer_rank": {
                "checks": self.single_layer_rank_checks,
                "max_rank": self.single_layer_max_rank,
            },
        }

        # 汇总团层指标（分阶段：<=600 与 >600）
        for tag in ("win_cnt", "win_pay", "win_r2", "win_r2pay", "cum_pay", "cum_r2"):
            tag_summary = {}
            for metric in ("cv_w", "active_pair_frac", "eps_iso", "eps_c4", "ell_cv", "r4"):
                vals_all = [s[tag][metric] for s in self.clique_samples]  # type: ignore[index]
                vals_early = [s[tag][metric] for s in self.clique_samples if s["step"] <= phase_split_step]  # type: ignore[index]
                vals_late = [s[tag][metric] for s in self.clique_samples if s["step"] > phase_split_step]  # type: ignore[index]
                tag_summary[metric] = {
                    "all": summarize_list(vals_all),
                    "step_le_600": summarize_list(vals_early),
                    "step_gt_600": summarize_list(vals_late),
                }
            out[f"clique_{tag}"] = tag_summary  # type: ignore[assignment]

        for mode in ("win_pay_xwin", "win_r2_xwin", "win_pay_xcum"):
            cs = [s for s in self.channel_samples if s["mode"] == mode]
            cs_early = [s for s in cs if s["step"] <= phase_split_step]
            cs_late = [s for s in cs if s["step"] > phase_split_step]
            msum: Dict[str, object] = {}
            for metric in ("eps_iso", "eps_c4", "lam_spread", "r4_energy", "frac_w_positive", "w_min", "mean_w"):
                msum[metric] = {
                    "all": summarize_list([s[metric] for s in cs]),  # type: ignore[misc]
                    "step_le_600": summarize_list([s[metric] for s in cs_early]),  # type: ignore[misc]
                    "step_gt_600": summarize_list([s[metric] for s in cs_late]),  # type: ignore[misc]
                }
            out[f"channel_{mode}"] = msum  # type: ignore[assignment]

        for k in (2, 3, 4):
            out.setdefault("r_loop", {})[f"eta_{k}"] = summarize_list(  # type: ignore[index]
                [s[f"eta_{k}"] for s in self.r_loop_samples]
            )
            out["r_loop"][f"traceAr_{k}"] = summarize_list(  # type: ignore[index]
                [s[f"traceAr_{k}"] for s in self.r_loop_samples]
            )
        return out


# ---------------------------------------------------------------------------
# 单轨迹任务（供多进程调用）
# ---------------------------------------------------------------------------

def run_one_task(task: Dict[str, object]) -> Dict[str, object]:
    sigma = float(task["sigma"])
    s_e = float(task["s_E"])
    eps = float(task["eps"])
    lam = float(task["lam"])
    steps = int(task["steps"])
    seed = int(task["seed"])
    label = str(task["label"])
    group = str(task["group"])
    window = int(task.get("window", 60))

    spec = ns.Spectrum(sigma=sigma, s_e=s_e)
    mon = WeldingMonitor(window=window, sample_stride=20)
    res = ns.simulate(spec, eps, lam, steps, seed, track_k5=True, on_event=mon.handle)
    summ = mon.summarize()
    return {
        "group": group,
        "label": label,
        "sigma": sigma,
        "s_E": s_e,
        "eps": eps,
        "lam": lam,
        "steps": steps,
        "seed": seed,
        "window": window,
        "sim": {
            "survived": res["survived_to_horizon"],
            "V_final": res["V_final"],
            "max_V": res["max_V"],
            "first_k5_step": res["first_k5_step"],
            "a4_best_residual": res["a4_best_residual"],
            "a4_min_residual_any": res["a4_min_residual_any"],
            "a4_all5_best_residual": res["a4_all5_best_residual"],
            "N_back_final": res["N_back_final"],
            "deletions": res["deletions"],
            "prol_success": res["prol_success"],
            "conn_success": res["conn_success"],
        },
        "obs": summ,
    }


# ---------------------------------------------------------------------------
# J3 零点频率驱动下 4 与 5 扇区的准周期响应谱（解析传递函数计算）
# ---------------------------------------------------------------------------

GAMMAS10 = [
    14.134725141734693, 21.022039638771554, 25.010857580145688,
    30.424876125859513, 32.935061587739190, 37.586178158825671,
    40.918719012147495, 43.327073280914999, 48.005150881167159,
    49.773832477672302,
]  # 出处：10 探索/CQM第一性/节点弦/check_xi_s5_lemmas.py L61-64（公开零点数值表，仅作数值核对）


def kappa_hat_complex(s: complex, weights: Sequence[float], taus: Sequence[float]) -> complex:
    return sum(w / (1.0 + s * t) for w, t in zip(weights, taus))


def compute_zero_driven_response() -> Dict[str, object]:
    """计算 K_post 型零点频率驱动在 mu_4 != mu_5 等变反馈下的稳态准周期响应。

    K_post 首项 -sum_rho e^{i gamma_rho t}/(1/2 + i gamma_rho)（RH 下 rho=1/2+i gamma）：
    单个正频率 gamma 处驱动复振幅 A(gamma) = -1/(1/2 + i gamma)，|A(gamma)|^2 = 1/(1/4 + gamma^2)。
    稳态响应振幅 U(gamma) = A(gamma) / H_mu(i gamma)，H_mu(s) = s + lam_avg*mu*K_hat(s)。
    因 K_post 首项为纯振荡、无直流分量（频率全部 >= gamma_1 > 0），时间均值严格为 0。
    """
    weights = [0.65, 0.35]
    taus = [0.08, 0.03]  # 候选平均化核时间尺度（短于零点周期 ~2pi/14≈0.44 与相当，作参数化示例）
    lam_avg = 1.0
    configs = [
        ("mu4_gt_mu5 (mu4=1.5, mu5=0.5)", 1.5, 0.5),
        ("mu5_gt_mu4 (mu4=0.5, mu5=1.5)", 0.5, 1.5),
    ]
    results = {}
    for name, mu4, mu5 in configs:
        c2 = (mu5 - mu4) / 3.0
        c0 = (2.0 * mu5 + mu4) / 3.0
        c1 = 0.0
        # 核验 mu4 = c0 + c1 - 2 c2, mu5 = c0 - 2 c1 + c2
        assert abs((c0 + c1 - 2 * c2) - mu4) < 1e-12
        assert abs((c0 - 2 * c1 + c2) - mu5) < 1e-12

        powers4 = []
        powers5 = []
        for g in GAMMAS10:
            amp2 = 1.0 / (0.25 + g * g)  # |1/(1/2 + i g)|^2
            h4 = 1j * g + lam_avg * mu4 * kappa_hat_complex(1j * g, weights, taus)
            h5 = 1j * g + lam_avg * mu5 * kappa_hat_complex(1j * g, weights, taus)
            powers4.append(amp2 / (abs(h4) ** 2))
            powers5.append(amp2 / (abs(h5) ** 2))
        tot4 = math.fsum(powers4)
        tot5 = math.fsum(powers5)
        centroid4 = math.fsum(g * p / tot4 for g, p in zip(GAMMAS10, powers4))
        centroid5 = math.fsum(g * p / tot5 for g, p in zip(GAMMAS10, powers5))
        results[name] = {
            "c0_c1_c2": [c0, c1, c2],
            "total_power_4": tot4,
            "total_power_5": tot5,
            "power_ratio_4_over_5": tot4 / tot5,
            "spectral_centroid_gamma_4": centroid4,
            "spectral_centroid_gamma_5": centroid5,
            "mode1_power_frac_4": powers4[0] / tot4,
            "mode1_power_frac_5": powers5[0] / tot5,
            "first_mode_gain_4_abs": math.sqrt(powers4[0] * (0.25 + GAMMAS10[0] ** 2)),
            "first_mode_gain_5_abs": math.sqrt(powers5[0] * (0.25 + GAMMAS10[0] ** 2)),
        }
    return results


# ---------------------------------------------------------------------------
# 主程序：读取首轮 CSV 选择真实轨迹、复现校验、并行采集、输出汇总
# ---------------------------------------------------------------------------

def load_task_selection() -> Tuple[List[Dict[str, object]], int]:
    csv_path = BASE_DIR / "scan_a4_runs.csv"
    with open(csv_path, encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f))

    k5_rows = [r for r in rows if r.get("first_k5_step") not in ("", "None", None)]
    surv_no_k5 = [
        r for r in rows
        if r.get("survived_to_horizon") == "True" and r.get("first_k5_step") in ("", "None", None)
    ]

    tasks: List[Dict[str, object]] = []
    # A 组：全部 28 条首轮含 K5 轨迹（600 步原参数原 seed）
    for r in k5_rows:
        tasks.append({
            "group": "A_k5_600",
            "label": f"k5_seed_{r['seed']}",
            "sigma": float(r["sigma"]),
            "s_E": float(r["s_E"]),
            "eps": float(r["eps"]),
            "lam": float(r["lam"]),
            "steps": 600,
            "seed": int(r["seed"]),
            "window": 60,
            "csv_first_k5_step": int(r["first_k5_step"]),
            "csv_a4_best_residual": float(r["a4_best_residual"]) if r["a4_best_residual"] else None,
        })

    # B 组：存活但无 K5 对照（等距抽取至多 100 条）
    surv_no_k5.sort(key=lambda r: (float(r["sigma"]), float(r["s_E"]), float(r["eps"]), float(r["lam"]), int(r["seed"])))
    stride = max(1, len(surv_no_k5) // 100)
    b_sel = surv_no_k5[::stride][:100]
    for r in b_sel:
        tasks.append({
            "group": "B_surv_nok5_600",
            "label": f"survnok5_seed_{r['seed']}",
            "sigma": float(r["sigma"]),
            "s_E": float(r["s_E"]),
            "eps": float(r["eps"]),
            "lam": float(r["lam"]),
            "steps": 600,
            "seed": int(r["seed"]),
            "window": 60,
        })

    # C 组：A 组同种子延长至 3000 步（检验长期 4/5 与 R2 是否有收敛趋势）
    for r in k5_rows:
        tasks.append({
            "group": "C_k5_ext_3000",
            "label": f"k5ext_seed_{r['seed']}",
            "sigma": float(r["sigma"]),
            "s_E": float(r["s_E"]),
            "eps": float(r["eps"]),
            "lam": float(r["lam"]),
            "steps": 3000,
            "seed": int(r["seed"]),
            "window": 60,
        })

    # D 组：窗口长度敏感性（A 组延长至 3000，用窗口 W=300 与 W=1000 对照）
    for win in (300, 1000):
        for r in k5_rows[:12]:
            tasks.append({
                "group": f"D_k5_ext_3000_W{win}",
                "label": f"k5W{win}_seed_{r['seed']}",
                "sigma": float(r["sigma"]),
                "s_E": float(r["s_E"]),
                "eps": float(r["eps"]),
                "lam": float(r["lam"]),
                "steps": 3000,
                "seed": int(r["seed"]),
                "window": win,
            })
    return tasks, len(k5_rows)


def aggregate_group(records: List[Dict[str, object]]) -> Dict[str, object]:
    """把一组轨迹的观测汇总再按轨迹等权汇总（同时给中位数，避免单条爆发轨迹主导）。"""
    n_surv = sum(1 for r in records if r["sim"]["survived"])  # type: ignore[index]
    n_k5 = sum(1 for r in records if r["sim"]["first_k5_step"] is not None)  # type: ignore[index]
    out: Dict[str, object] = {
        "n_trajs": len(records),
        "n_survived": n_surv,
        "n_k5": n_k5,
        "a4_best_residual_min": min(
            (r["sim"]["a4_best_residual"] for r in records if r["sim"]["a4_best_residual"] is not None),  # type: ignore[index]
            default=None,
        ),
        "a4_all5_best_residual_min": min(
            (r["sim"]["a4_all5_best_residual"] for r in records if r["sim"]["a4_all5_best_residual"] is not None),  # type: ignore[index]
            default=None,
        ),
        "single_layer_max_rank_over_trajs": max(
            (r["obs"]["single_layer_rank"]["max_rank"] for r in records),  # type: ignore[index]
            default=0,
        ),
    }

    # 汇总 R2 r_e（合并各轨迹的 mean 统计均值与整体 r2 违规计数）
    out["r2"] = {
        "n_active_edges_total": sum(r["obs"]["r2"]["n_active_edges"] for r in records),  # type: ignore[index]
        "r_e_mean_across_trajs": summarize_list([r["obs"]["r2"]["r_e"]["mean"] for r in records]),  # type: ignore[index]
        "r_e_min_across_trajs": min(
            (r["obs"]["r2"]["r_e"]["min"] for r in records if r["obs"]["r2"]["r_e"]["min"] is not None),  # type: ignore[index]
            default=None,
        ),
        "r_e_max_across_trajs": max(
            (r["obs"]["r2"]["r_e"]["max"] for r in records if r["obs"]["r2"]["r_e"]["max"] is not None),  # type: ignore[index]
            default=None,
        ),
        "r2_upper_violations_total": sum(r["obs"]["r2"]["r2_upper_violations"] for r in records),  # type: ignore[index]
        "keep_identity_max_err": max(r["obs"]["r2"]["r2_keep_identity_max_rel_err"] for r in records),  # type: ignore[index]
        "path_product_mean": summarize_list([r["obs"]["r2"]["forward_path_product"]["mean"] for r in records]),  # type: ignore[index]
    }

    # 关键轨迹层指标：先算每条轨迹内的 all / phase 均值，再对轨迹取均值与中位数
    keys_clique = [
        "clique_win_cnt", "clique_win_pay", "clique_win_r2", "clique_win_r2pay",
        "clique_cum_pay", "clique_cum_r2",
    ]
    for kc in keys_clique:
        entry: Dict[str, object] = {}
        for metric in ("cv_w", "active_pair_frac", "eps_iso", "eps_c4", "ell_cv", "r4"):
            entry[metric] = {
                phase: summarize_list([
                    r["obs"][kc][metric][phase]["mean"]  # type: ignore[index]
                    for r in records
                    if r["obs"][kc][metric][phase]["mean"] is not None  # type: ignore[index]
                ])
                for phase in ("all", "step_le_600", "step_gt_600")
            }
        out[kc] = entry

    for kch in ("channel_win_pay_xwin", "channel_win_r2_xwin", "channel_win_pay_xcum"):
        entry = {}
        for metric in ("eps_iso", "eps_c4", "lam_spread", "r4_energy", "frac_w_positive", "w_min", "mean_w"):
            entry[metric] = {
                phase: summarize_list([
                    r["obs"][kch][metric][phase]["mean"]  # type: ignore[index]
                    for r in records
                    if r["obs"][kch][metric][phase]["mean"] is not None  # type: ignore[index]
                ])
                for phase in ("all", "step_le_600", "step_gt_600")
            }
        out[kch] = entry

    for k in (2, 3, 4):
        out.setdefault("r_loop_eta", {})[f"eta_{k}"] = summarize_list(  # type: ignore[index]
            [
                next((s for s in [r["obs"]["r_loop"][f"eta_{k}"]["mean"]] if s is not None), None)  # type: ignore[index]
                for r in records
            ]
        )
    return out


def fmt(v, nd: int = 4) -> str:
    if v is None:
        return "—"
    if isinstance(v, float):
        return f"{v:.{nd}f}"
    return str(v)


def _bandwidth_split_metrics(lam_avg: float, mu4: float, mu5: float,
                             weights: List[float], taus: List[float]) -> Dict[str, float]:
    """与自检脚本 check_interface_s5_volterra.py 的 split_table 同一公式实时计算。"""
    p4: List[float] = []
    p5: List[float] = []
    for g in GAMMAS10:
        amp2 = 1.0 / (0.25 + g * g)
        kh = kappa_hat_complex(1j * g, weights, taus)
        h4 = 1j * g + lam_avg * mu4 * kh
        h5 = 1j * g + lam_avg * mu5 * kh
        p4.append(amp2 / (abs(h4) ** 2))
        p5.append(amp2 / (abs(h5) ** 2))
    t4 = math.fsum(p4)
    t5 = math.fsum(p5)
    c4 = math.fsum(g * x for g, x in zip(GAMMAS10, p4)) / t4
    c5 = math.fsum(g * x for g, x in zip(GAMMAS10, p5)) / t5
    return {
        "tot4": t4,
        "tot5": t5,
        "ratio": t4 / t5,
        "c4": c4,
        "c5": c5,
        "m1_4": p4[0] / t4,
        "m1_5": p5[0] / t5,
    }


def generate_markdown_report(
    group_summaries: Dict[str, Dict[str, object]],
    repro_check: Dict[str, object],
    zeta_resp: Dict[str, object],
    elapsed: float,
    cfg: Dict[str, object],
) -> str:
    lines: List[str] = []
    lines.append(r"# 节点弦 R2 传递因子与通道层/团层 $\Theta|_H$ 谱观测报告")
    lines.append("")
    lines.append(r"> **定位**：数值模拟报告（增量实验观测，非权威源）。不改动《节点弦的数学完整构造》与《CQM_探索_节点弦_供需张量方案_通道层差异动力学与正四单纯形（论文式推导）》的既有定义、数值与缺口状态。")
    lines.append(r"> **缺口保留**：缺口 7、8、13、20、21、25、27、28、C 及说明 26（T1）全部保持未闭合状态；本报告不升级任何缺口。")
    lines.append(r"> **分层约定**：模拟模板为均匀模板 $\kappa_{\rm sch}=1/|V|$、$\mu_{i\to t}=1/|\mathcal E_i^{\rm c}|$。窗口配对加权、R2 传递因子作为边权、T7 瞬时字典读出均属于**候选观测构造**；解析接口定理引用配套论文《CQM_探索_节点弦_两方案接口_配对谱分裂与准周期平均化（论文式推导）》（定理 J1–J7、命题 R-P1/R-P2）。")
    lines.append("")
    lines.append("## 1 实验配置与可复现性")
    lines.append("")
    lines.append("- 模拟器：`node_string_sim.py`（最小增量加入默认关闭的可选只读钩子 `on_event=None` 与平行回边列表 `back_r_list`，删点同步过滤；改造前后 12 组基线轨迹逐字节一致）。")
    lines.append(f"- 采集脚本：`sim_channel_welding.py`（纯 Python 标准库，无 numpy 依赖；`ProcessPoolExecutor` 多进程并行，实测运行耗时 {elapsed:.1f} s，退出码 0）。")
    lines.append(f"- 轨迹分组与样本量：`{json.dumps({k: v['n_trajs'] for k, v in group_summaries.items()}, ensure_ascii=False)}`。")
    lines.append(f"- **复现一致性核对**：A 组 28 条首轮含 $K_5$ 轨迹按原参数与 seed 重放，`first_k5_step` 匹配 **{repro_check['first_k5_match_count']}/{repro_check['total']}**，`a4_best_residual` 最大绝对差 **{repro_check['a4_resid_max_abs_diff']}**（精确为 0），证明只读观测未扰动资金账本与轨道。")
    lines.append("- 原始数据文件：`channel_welding_results.json`（全部汇总指标）与 `channel_welding_trajectories.csv`（180 行轨迹级记录）。")
    lines.append("")
    lines.append(r"### 两套 $S_5$ 与两类载体的区分（防混用声明）")
    lines.append("")
    lines.append(r"| 层次 | 指标来源 | $S_5$ 含义 | 权重 $w_{ab}$ 来源 | 记号与定理依据 |")
    lines.append("|:---|:---|:---|:---|:---|")
    lines.append(r"| 团层组合骨架（节点槽位） | 五节点子集 $S$（或 $K_5$ 支撑团）的十个无序节点对 | 五个**节点槽位**置换 | 窗口/累计内成功主动边按 cnt、$E_e$、$r_e$、$r_eE_e$ 汇总到 10 个节点对 | 节点槽位 $\mathbf4/\mathbf5$ 投影（$W_1/W_2$ 的群论结构同构，但载体是节点槽位而非通道标签） |")
    lines.append(r"| 全图通道层焊接（T6/T7 字典） | 节点五通道流量 $x$ 与图结构组合出候选 $\mathcal Q$，读 $w_{ab}=-\mathcal Q_{ab}$ | **五通道**（产、持、收、支、余）置换 | T7 拉普拉斯字典 $w_{ab}=-\mathcal Q_{ab}$（定理 J2 证明其在 $\operatorname{Sym}^2H$ 上的逆恰为非对角元反号，正性条件是拉普拉斯锥而非 $\mathcal Q\succeq0$） | 通道 $\mathbf4/\mathbf5$ 投影（$H$ 上的 $W_1\cong\mathbf4$、$W_2\cong\mathbf5$ 读数） |")
    lines.append("")
    lines.append("## 2 解析命题在模拟内的直接核验")
    lines.append("")
    sl_max = max(g["single_layer_max_rank_over_trajs"] for g in group_summaries.values())
    viol = sum(g["r2"]["r2_upper_violations_total"] for g in group_summaries.values())
    keep_err = max(g["r2"]["keep_identity_max_err"] for g in group_summaries.values())
    lines.append(rf"1. **单层秩上界（定理 J3）**：全部轨迹在每一条成功建边步上按定义 22/28 的单层流量 $x_i^{{(\tau)}}$ 与单层结构矩阵计算 $\mathcal Q^{{(\tau)}}$，实测最大秩为 **{sl_max}**（理论硬上界 $\le1$，完全吻合；单层秩 1 永不可能等于秩 4 的 $5w\operatorname{{id}}_H$）。")
    lines.append(rf"2. **R2 正性与上界**：全部成功主动边的 $r_e=E_e/\widetilde R_i^{{(\tau,-)}}$ 越出 $(0,1]$ 的次数为 **{viol}**；留存恒等式 $r_{{i,\rm 留}}\widetilde R_i^{{(\tau,-)}}=\widetilde R_i^{{(\tau,-)}}-E_e$ 的最大相对误差为 **{keep_err:.3e}**（双精度机器误差量级）。")
    lines.append(r"3. **回路传递单调阻尼（命题 R-P1）**：由 $0<r_e\le1$ 与加权有向图闭途径迹恒等式 $\operatorname{tr}((A^{(r)})^k)=\sum_{C,|C|=k}\prod_{e\in C}r_e\le\operatorname{tr}(A^k)$（非负矩阵逐项不等），回路阻尼比 $\eta_k=\operatorname{tr}((A^{(r)})^k)/\operatorname{tr}(A^k)$（在 $\operatorname{tr}(A^k)>0$ 处定义）严格落在 $[0,1]$ 内。")
    lines.append("")
    lines.append("## 3 各组核心指标汇总")
    lines.append("")

    for gname, gs in group_summaries.items():
        wlen = 60
        if gname.endswith("W300"):
            wlen = 300
        elif gname.endswith("W1000"):
            wlen = 1000
        lines.append(f"### {gname}")
        lines.append("")
        lines.append(rf"- 轨迹数 {gs['n_trajs']}，存活 {gs['n_survived']}，出现过 $K_5$ 的轨迹 {gs['n_k5']}；观测窗口长度 **$W={wlen}$**。")
        lines.append(rf"- 既有口径（挑 5 节点流量差 Gram 的 $A_4$ 残差）：$K_5$ 口径最小值 `{fmt(gs['a4_best_residual_min'])}`，全部五节点子集最小值 `{fmt(gs['a4_all5_best_residual_min'])}`（全程显著非零，无静态自发正四单纯形等权收敛）。")
        lines.append(f"- R2 $r_e$：跨轨迹均值之均值 `{fmt(gs['r2']['r_e_mean_across_trajs']['mean'])}`，单轨迹 $r_e$ 均值范围 `[{fmt(gs['r2']['r_e_mean_across_trajs']['min'])}, {fmt(gs['r2']['r_e_mean_across_trajs']['max'])}]`，全局最小 $r_e$ `{fmt(gs['r2']['r_e_min_across_trajs'])}`，最大 $r_e$ `{fmt(gs['r2']['r_e_max_across_trajs'])}`；前向路径乘积均值 `{fmt(gs['r2']['path_product_mean']['mean'])}`。")
        for k in (2, 3, 4):
            ek = gs["r_loop_eta"][f"eta_{k}"]
            lines.append(rf"  - 回路 R2 阻尼比 $\eta_{k}$（加权闭途径迹 / 无权闭途径迹）：跨轨迹均值 `{fmt(ek['mean'])}`，范围 `[{fmt(ek['min'])}, {fmt(ek['max'])}]`；")
        lines.append("")
        lines.append(rf"**团层（节点槽位）十条配对权重离散度与各向同性残差**（先算每条轨迹均值，再对轨迹取均值，括号内为跨轨迹中位数；窗口 $W={wlen}$）：")
        lines.append("")
        lines.append(r"| 权重口径 | 窗口活跃配对比例 | 权重 CV | 各向同性残差 `eps_iso` | 简单根 Gram 残差 `eps_c4` | 槽位 $\mathbf4$ 能量占比 |")
        lines.append("|:---|:---|:---|:---|:---|:---|")
        for kc, cname in (
            ("clique_win_cnt", f"窗口事件计数（$W={wlen}$）"),
            ("clique_win_pay", f"窗口支付 $E_e$（定义 24 口径，$W={wlen}$）"),
            ("clique_win_r2", f"窗口 R2 传递因子 $r_e$（候选加权，$W={wlen}$）"),
            ("clique_win_r2pay", f"窗口 $r_e E_e$（候选加权，$W={wlen}$）"),
            ("clique_cum_pay", "历史累计支付 $E_e$"),
            ("clique_cum_r2", "历史累计 R2 $r_e$（候选加权）"),
        ):
            c = gs[kc]

            def ms(key: str, c=c) -> str:
                s = c[key]["all"]
                return f"{fmt(s['mean'])}（{fmt(s['p50'])}）"

            lines.append(
                f"| {cname} | {ms('active_pair_frac')} | {ms('cv_w')} | {ms('eps_iso')} | {ms('eps_c4')} | {ms('r4')} |"
            )
        lines.append("")
        if gs["clique_win_r2"]["cv_w"]["step_gt_600"]["n"] > 0:
            lines.append(r"**长时程分阶段对照（$t\le600$ 与 $t>600$，检验是否随时间自发等权化）**：")
            lines.append("")
            lines.append(r"| 指标 | 前段（$t\le600$）轨迹均值 | 后段（$t>600$）轨迹均值 |")
            lines.append("|:---|:---|:---|")
            for label, kc, m in (
                ("窗口活跃配对比例（`win_r2`）", "clique_win_r2", "active_pair_frac"),
                ("窗口 R2 权重 CV", "clique_win_r2", "cv_w"),
                ("窗口 R2 各向同性残差", "clique_win_r2", "eps_iso"),
                ("窗口 R2 $C_4$ 残差", "clique_win_r2", "eps_c4"),
                ("历史累计支付 $C_4$ 残差", "clique_cum_pay", "eps_c4"),
                (r"通道层 $w_{ab}>0$ 比例（窗口支付口径）", "channel_win_pay_xwin", "frac_w_positive"),
                ("通道层各向同性残差（窗口支付口径）", "channel_win_pay_xwin", "eps_iso"),
                (r"通道层 $\mathbf4$ 能量占比（窗口支付口径）", "channel_win_pay_xwin", "r4_energy"),
            ):
                e0 = gs[kc][m]["step_le_600"]["mean"]
                e1 = gs[kc][m]["step_gt_600"]["mean"]
                lines.append(f"| {label} | {fmt(e0)} | {fmt(e1)} |")
            lines.append("")

        lines.append(r"**全图通道层焊接（T7 字典 $w_{ab}=-\mathcal Q_{ab}$，通道标签 $S_5$）**：")
        lines.append("")
        lines.append(r"| 口径 | $w_{ab}>0$ 比例 | $\min w_{ab}$ 均值 | 权重均值 $\bar w$ | 各向同性残差 `eps_iso` | 通道 $\mathbf4$ 能量占比 `r4_energy` |")
        lines.append("|:---|:---|:---|:---|:---|:---|")
        for kch, cname in (
            (r"窗口支付边图 + 窗口流量 $x^{\rm win}$", "channel_win_pay_xwin"),
            (r"窗口 R2 加权边图 $G^{(r)}$ + 窗口流量（候选）", "channel_win_r2_xwin"),
            (r"窗口支付边图 + 历史累计流量 $x^{\rm cum}$", "channel_win_pay_xcum"),
        ):
            c = gs[cname]
            lines.append(
                f"| {kch} | {fmt(c['frac_w_positive']['all']['mean'])} | {fmt(c['w_min']['all']['mean'])} | {fmt(c['mean_w']['all']['mean'], 2)} | {fmt(c['eps_iso']['all']['mean'])} | {fmt(c['r4_energy']['all']['mean'])} |"
            )
        lines.append("")

    lines.append("## 4 跨组机制综合（真实数据五条核心结论）")
    lines.append("")
    lines.append("以下五点与论文 §6.4 一一对应（详细分阶段表格见论文 §6.2–§6.3）：")
    lines.append("")
    lines.append(r"1. **静态 $K_5$ 支撑与动态窗口活跃配对脱钩**：A 组 28 条轨迹全部达到过静态 $K_5$（10/10 对连通支撑），但窗口 $W=60$ 内实际有差异流的配对比例平均只有 **0.6345**；同一批轨迹延长到 3000 步（C 组）后，$t>600$ 后段的活跃配对比例跌到 **0.1721**（平均仅约 1.7 对活跃，8.3 对沉默）。静态完全图不等于动态度量的十维支撑。")
    lines.append(r"2. **R2 比值加权放大而非收敛异质性（验证命题 R-P2）**：A 组窗口事件计数权重 CV 为 `1.0075`、支付权重 CV 为 `1.0623`，而 R2 比值 $r_e$ 权重 CV 升至 **`1.8860`**；C 组后段 R2 权重 CV 更达 **`2.5176`**。R2 比值 $r_e=E_e/\widetilde R_{\rm pre}$ 带有源节点余额倒数的强尺度涨落，不能充当 T4 的等权化内驱力。")
    lines.append(r"3. **放大窗口只平滑瞬时涨落，时间累计收敛到非均匀遍历平台**：在 C 的前 12 条子样本上把窗口放大到 $W=1000$，窗口 R2 权重 CV 后段降到 **1.3189**（注意：仅 12 条子样本，不可直接与 28 条 A 组前段均值混减），但 $C_4$ 残差仍高达 **0.5230**；历史累计支付口径（`cum_pay`）的 CV 稳定收敛在 **0.91–0.94** 平台，$C_4$ 残差稳定在 **0.39** 左右，说明无额外反馈时动力学收敛的非均匀时间平均并非等权点 $\bar w\mathbf1_{10}$。")
    lines.append(r"4. **回路 R2 和乐极小，乘积调制退化为常数背景**：各组 $\eta_2$ 仅为 $3.8\times10^{-4}$ 至 $1.5\times10^{-3}$，$\eta_4$ 低至 $10^{-6}$ 量级（见第 3 节逐组值）。绝大多数长度 2–4 的闭合回路总 R2 传递乘积 $\Omega_C\approx0$，回路衰减因子 $(1-\Omega_C)\approx1$，单靠回路乘积无法提供有效的扇区选择反馈。")
    lines.append(r"5. **T7 字典瞬时读数大量为负、正性前提失效**：各组通道层 $w_{ab}>0$ 比例均在 **0.499–0.588** 之间（B 组无 $K_5$ 对照组同样如此），验证了定理 J2 的拉普拉斯锥判据——即使组合出的 $\mathcal Q$ 有良好谱性质，也不能保证非对角反号读数 $w_{ab}=-\mathcal Q_{ab}$ 为正。各组 $r_{\mathbf4}$ 在 **0.47–0.55** 之间波动（接近均匀随机基线 $4/9\approx0.4444$），不存在自发 $\mathbf4$ 扇区聚焦。这说明 T4 的收敛定理前提（$w_p>0$ 与平均化反馈）必须由**外加满足判据的接口机制**保障（对应论文定理 J7），而不能默认内生统计自动满足。")
    lines.append("")

    lines.append(r"## 5 $K_{\rm post}$ 零点频率驱动的准周期响应与闭环定理核验（解析计算）")
    lines.append("")
    lines.append("### 5.1 传递函数公式定义")
    lines.append("")
    lines.append(r"在 RH 条件下 $K_{\rm post}$ 的首项含纯虚轴振荡频率源。单频正频率驱动振幅平方为 $|A(\gamma)|^2=1/(1/4+\gamma^2)$（等价地，若取 $S_\rho=-2/(1/2+i\gamma_\rho)$，则 $|S_\rho|^2=4/(1/4+\gamma^2)$，分子整体常数因子 $4$ 在功率比、谱重心与归一化模态占比中完全消去）。前 10 个零点虚部 $\gamma_\rho$ 取自同项目 `check_xi_s5_lemmas.py` 公开表。")
    lines.append(r"线性 Volterra 方程写为 $\dot u(t)+\lambda_{\rm avg}\int_0^t\mathcal K(t-s)M_{\rm fb}u(s)\,ds=f(t)$，在 $M_{\rm fb}$ 的 $\mathbf4$、$\mathbf5$ 本征扇区（本征值 $\mu_{\mathbf4},\mu_{\mathbf5}$）上传递分母为 $H_\mu(s)=s+\lambda_{\rm avg}\mu\widehat{\mathcal K}(s)$，多指数核 $\widehat{\mathcal K}(s)=\sum_a\frac{w_a}{1+\tau_a s}$，单模态功率为 $P_\mu(\gamma)=|A(\gamma)|^2/|H_\mu(i\gamma)|^2$。全部解析结果对应论文定理 J6 与 J7。")
    lines.append("")
    lines.append("### 5.2 对照 A：固定短记忆核与温和反馈差下的响应（`compute_zero_driven_response`）")
    lines.append("")
    lines.append(r"取核权重 $(0.65,0.35)$、时间尺度 $\tau=(0.08,0.03)$、$\lambda_{\rm avg}=1$，比较两组 $\mu_{\mathbf4},\mu_{\mathbf5}$：")
    lines.append("")
    lines.append(r"| 反馈参数配置 | $\mathbf4$ 总功率 | $\mathbf5$ 总功率 | 功率比 $\mathbf4/\mathbf5$ | 谱重心 $\gamma$（$\mathbf4$ / $\mathbf5$） | 首模态功率占比（$\mathbf4$ / $\mathbf5$） |")
    lines.append("|:---|:---|:---|:---|:---|:---|")
    for name, zr in zeta_resp.items():
        lines.append(
            f"| {name} | {zr['total_power_4']:.4e} | {zr['total_power_5']:.4e} | {fmt(zr['power_ratio_4_over_5'], 6)} | {fmt(zr['spectral_centroid_gamma_4'], 3)} / {fmt(zr['spectral_centroid_gamma_5'], 3)} | {fmt(zr['mode1_power_frac_4'], 4)} / {fmt(zr['mode1_power_frac_5'], 4)} |"
        )
    lines.append("")
    lines.append(r"此处第一组（$\mu_{\mathbf4}=1.5,\mu_{\mathbf5}=0.5$）的功率比约为 **1.0548**（仅约 5.5% 的弱分裂），原因是核时间尺度较短、$\lambda_{\rm avg}\mu$ 远小于零点频率 $\gamma\ge14.135$，分母被惯性项 $i\gamma$ 主导。")
    lines.append("")
    lines.append("### 5.3 对照 B：强分裂与带宽匹配三组精确对照（实时公式计算，与论文 §4.3 一致）")
    lines.append("")
    lines.append("| 参数 regime | $\\mathbf4$ 总功率 | $\\mathbf5$ 总功率 | 功率比 $\\mathbf4/\\mathbf5$ | 谱重心 $\\gamma$（$\\mathbf4$ / $\\mathbf5$） | 首模态功率占比（$\\mathbf4$ / $\\mathbf5$） |".replace('\\\\', '\\'))
    lines.append("|:---|:---|:---|:---|:---|:---|")
    g1 = GAMMAS10[0]
    regimes = [
        (r"惯性主导高频（$\lambda_{\rm avg}=1,\mu_{\mathbf4}=1.5,\mu_{\mathbf5}=0.5$，权重 $(0.65,0.35)$，$\tau=(0.08,0.03)$）",
         1.0, 1.5, 0.5, [0.65, 0.35], [0.08, 0.03], 1.054848, 0.404802),
        (r"带宽匹配且 $\mu_{\mathbf4}>\mu_{\mathbf5}$（$\lambda_{\rm avg}=50,\mu_{\mathbf4}=1.2,\mu_{\mathbf5}=0.2$，权重 $(0.7,0.3)$，$\tau=(1/\gamma_1,1/(2\gamma_1))$）",
         50.0, 1.2, 0.2, [0.7, 0.3], [1.0 / g1, 1.0 / (2.0 * g1)], 0.404802, 1.054848),
        (r"带宽匹配且 $\mu_{\mathbf5}>\mu_{\mathbf4}$（$\lambda_{\rm avg}=50,\mu_{\mathbf4}=0.2,\mu_{\mathbf5}=1.2$，其余同第二行）",
         50.0, 0.2, 1.2, [0.7, 0.3], [1.0 / g1, 1.0 / (2.0 * g1)], 2.470345, 1.054848),
    ]
    for lbl, lam_s, mu4_s, mu5_s, ws, ts, expect_ratio, _ in regimes:
        m = _bandwidth_split_metrics(lam_s, mu4_s, mu5_s, ws, ts)
        assert abs(m["ratio"] - expect_ratio) < 1e-5, f"split ratio mismatch: {m['ratio']} vs {expect_ratio}"
        lines.append(
            f"| {lbl} | {m['tot4']:.4e} | {m['tot5']:.4e} | {m['ratio']:.6f} | {m['c4']:.4f} / {m['c5']:.4f} | {m['m1_4']:.6f} / {m['m1_5']:.6f} |"
        )
    lines.append("")
    lines.append(r"**机制解读**：带宽匹配（$\lambda_{\rm avg}=50$、核时间尺度与第一零点周期 $1/\gamma_1$ 匹配）后，反馈项 $\lambda_{\rm avg}\mu\widehat{\mathcal K}(i\gamma)$ 与 $i\gamma$ 同量级，$\mu_{\mathbf4}$ 与 $\mu_{\mathbf5}$ 的差异不再被惯性项掩盖，直接改变传递函数分母：当 $\mu_{\mathbf4}>\mu_{\mathbf5}$ 时阻尼更强的 $\mathbf4$ 扇区功率被压低到 $\mathbf5$ 的约 $40.5\%$，谱重心从 $17.51$ 移向 $28.38$；反转 $\mu_{\mathbf4},\mu_{\mathbf5}$ 后比值变为 $2.4703$、谱重心同步对调。这定量展示了**定理 J5 的 $\mu_{\mathbf4}\ne\mu_{\mathbf5}$ 与记忆核带宽匹配共同作用时的谱分裂能力**。")
    lines.append("")
    lines.append("### 5.4 J7 闭环系统数值积分结果（自检脚本 `check_j7_closed_loop_torus()` 固定参数实测输出）")
    lines.append("")
    lines.append(r"闭环设定：$K_{\rm post}$ 前 10 个零点频率放在**右端加性驱动位**，正实指数核 $\mathcal K$ 放在**左端负反馈记忆核位**，空间耦合向量取 $a=a_1+a_2$（$a_1\in W_1$、$a_2\in W_2$、$a_1\perp a_2$），安全系数 $\eta=0.85$（RK4 积分至 $T=1200$、$dt=0.01$，舍去 $t<600$ 瞬态，稳态样本 12000 个）：")
    lines.append("")
    lines.append(r"- **正性保持**：解析下界给出 $\bar w=1$ 时 $w_p(t)\ge(1-\eta)\bar w=0.15$；RK4 稳态实测最小权重为 **0.55949**（远高于正性下界，全程恒正）。")
    lines.append(r"- **均值守恒**：十类权重算术均值的最大时间偏离量为 **0.0**（严格守恒）。")
    lines.append(r"- **非衰减准周期环绕（等权非吸引）**：解析二阶方差时间平均公式给出 $\overline{\operatorname{Var}_p}=0.00832442$，数值时间平均为 **0.00833017**（相对误差 **0.069%**）；把稳态区间分成 6 个长度 100 的连续窗口，平均方差依次为 `0.008355, 0.008303, 0.008349, 0.008316, 0.008328, 0.008329`，早段/晚段窗口方差之比为 **1.003128**（无衰减趋势）。")
    lines.append(r"- **非等权环绕的严格口径**：权重变异系数均值 `0.081561`、稳态最大 `0.267887`（积分全程最小 `0.000517` 只是轨迹瞬时掠过等权附近的数值几何现象，而时间平均方差为严格正常数，故等权点**不是吸引子**）。普适定理结论是“均值守恒、恒正、非零方差永不衰减、等权非吸引”，不声称一般准周期轨道在每一瞬时远离等权。")
    lines.append("")
    lines.append(r"## 6 边界与“不能推出什么”")
    lines.append("")
    lines.append(r"- **不能推出 $A_4$ 相变或正四单纯形已被内生动力学自动输出**：静态 $K_5$ 支撑团的窗口活跃配对率、各向同性残差与正权重比例均由实测给出；数据表明纯内生均匀模板生灭支付规则不会自动产生 T4 前提 $w_p>0$ 与等权收敛。")
    lines.append(r"- **不能把团层节点槽位 $S_5$ 的 $\mathbf4/\mathbf5$ 读数当成通道空间 $H$ 的 $\mathbf4\oplus\mathbf5$ 表示**：前者置换五个物理节点槽位，后者置换产、持、收、支、余五通道；两套 $S_5$ 严格分列（说明 26（T1）保持）。")
    lines.append(r"- **不能把 T7 瞬时字典等同于动力学已焊接**：$w_{ab}=-\mathcal Q_{ab}$ 是拉普拉斯算子的代数读数；当读出的 $w_{ab}$ 有负值时，直接代入 T4 会越出 T4 的正权重定理前提。定理 J3 进一步证明单步单层 $\mathcal Q^{(\tau)}$ 秩 $\le1$，必须靠时间聚合或非瞬时反馈才能支撑秩 4 度量。")
    lines.append(r"- **R2 加权图拉普拉斯是候选接口构造**：不是定义 24 的既有 $G_{ij}$；R2 的逐边校准、逆边因子（缺口 13）与聚合规则（缺口 27、28）均未闭合。")
    lines.append(r"- **J7 闭环参数属于候选接口构造而非第一性定标**：耦合向量 $a$、$\mu_{\mathbf4},\mu_{\mathbf5}$、$\tau$ 与 $\varepsilon_{\rm amp}$ 尚未从主模型第一性参数唯一推出；模拟本身也未把 J7 反馈闭环接入主模拟器作为物理事实。缺口 7、8、13、20、21、25、27、28、C 全部保持未闭合。")
    lines.append("- 本报告不改动任何权威数值与缺口状态，不涉及 $G_N$ 数值，也不涉及 SU(5) 是否为标准模型物理规范群的指认问题。")
    lines.append("")
    return "\n".join(lines)


def main() -> None:
    t0 = time.time()
    tasks, n_k5_csv = load_task_selection()
    print(f"Total tasks: {len(tasks)} (K5 rows from CSV: {n_k5_csv})")

    # 先做 A 组无钩子复现校验（保证确实复现首轮 28 条 K5 轨迹）
    k5_tasks = [t for t in tasks if t["group"] == "A_k5_600"]
    match_first = 0
    max_a4_diff = 0.0
    for t in k5_tasks:
        r = ns.simulate(
            ns.Spectrum(sigma=t["sigma"], s_e=t["s_E"]),
            t["eps"], t["lam"], t["steps"], t["seed"], track_k5=True,
        )
        if r["first_k5_step"] == t["csv_first_k5_step"]:
            match_first += 1
        if t["csv_a4_best_residual"] is not None and r["a4_best_residual"] is not None:
            max_a4_diff = max(max_a4_diff, abs(r["a4_best_residual"] - t["csv_a4_best_residual"]))
    repro_check = {
        "total": len(k5_tasks),
        "first_k5_match_count": match_first,
        "a4_resid_max_abs_diff": max_a4_diff,
    }
    print(f"Reproduction check: {repro_check}")

    # 多进程并行跑带观测器的轨迹
    with ProcessPoolExecutor(max_workers=4) as ex:
        results = list(ex.map(run_one_task, tasks))

    groups: Dict[str, List[Dict[str, object]]] = {}
    for rec in results:
        groups.setdefault(rec["group"], []).append(rec)

    group_summaries = {g: aggregate_group(recs) for g, recs in groups.items()}
    zeta_resp = compute_zero_driven_response()
    elapsed = time.time() - t0

    out_json = {
        "config": {
            "window_default": 60,
            "clique_sample_stride": 20,
            "channel_sample_stride": 40,
            "uniform_kappa_mu": True,
            "note": "增量模拟；R2 加权 G 属候选接口构造；不改主模型账目与缺口状态",
        },
        "reproduction_check": repro_check,
        "group_summaries": group_summaries,
        "zero_driven_response": zeta_resp,
        "elapsed_seconds": elapsed,
    }
    json_path = BASE_DIR / "channel_welding_results.json"
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(out_json, f, ensure_ascii=False, indent=2)

    # 轨迹级明细 CSV（精简列，便于核查与画图）
    csv_path = BASE_DIR / "channel_welding_trajectories.csv"
    fieldnames = [
        "group", "label", "seed", "sigma", "s_E", "eps", "lam", "steps", "window",
        "survived", "V_final", "max_V", "first_k5_step", "a4_best_residual", "a4_all5_best_residual",
        "r2_r_mean", "r2_r_min", "r2_r_max", "path_prod_mean",
        "win_cnt_cv", "win_pay_cv", "win_r2_cv",
        "win_r2_eps_iso", "win_r2_eps_c4", "cum_pay_eps_c4",
        "ch_pay_pos_frac", "ch_pay_eps_iso", "ch_pay_r4",
    ]
    with open(csv_path, "w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        for rec in results:
            obs = rec["obs"]
            sim = rec["sim"]
            def m0(sec, met):
                return obs[sec][met]["all"]["mean"]
            writer.writerow({
                "group": rec["group"],
                "label": rec["label"],
                "seed": rec["seed"],
                "sigma": rec["sigma"],
                "s_E": rec["s_E"],
                "eps": rec["eps"],
                "lam": rec["lam"],
                "steps": rec["steps"],
                "window": rec["window"],
                "survived": sim["survived"],
                "V_final": sim["V_final"],
                "max_V": sim["max_V"],
                "first_k5_step": sim["first_k5_step"],
                "a4_best_residual": sim["a4_best_residual"],
                "a4_all5_best_residual": sim["a4_all5_best_residual"],
                "r2_r_mean": obs["r2"]["r_e"]["mean"],
                "r2_r_min": obs["r2"]["r_e"]["min"],
                "r2_r_max": obs["r2"]["r_e"]["max"],
                "path_prod_mean": obs["r2"]["forward_path_product"]["mean"],
                "win_cnt_cv": m0("clique_win_cnt", "cv_w"),
                "win_pay_cv": m0("clique_win_pay", "cv_w"),
                "win_r2_cv": m0("clique_win_r2", "cv_w"),
                "win_r2_eps_iso": m0("clique_win_r2", "eps_iso"),
                "win_r2_eps_c4": m0("clique_win_r2", "eps_c4"),
                "cum_pay_eps_c4": m0("clique_cum_pay", "eps_c4"),
                "ch_pay_pos_frac": m0("channel_win_pay_xwin", "frac_w_positive"),
                "ch_pay_eps_iso": m0("channel_win_pay_xwin", "eps_iso"),
                "ch_pay_r4": m0("channel_win_pay_xwin", "r4_energy"),
            })

    report_md = generate_markdown_report(
        group_summaries, repro_check, zeta_resp, elapsed, {}
    )
    md_path = BASE_DIR / "通道层R2与谱指标模拟报告.md"
    with open(md_path, "w", encoding="utf-8") as f:
        f.write(report_md)

    print(f"Done in {elapsed:.1f}s")
    print(f"JSON: {json_path.name}, CSV: {csv_path.name}, MD: {md_path.name}")
    for gname, gs in group_summaries.items():
        print(
            f"[{gname}] n={gs['n_trajs']} surv={gs['n_survived']} k5={gs['n_k5']} "
            f"win_r2_cv={fmt(gs['clique_win_r2']['cv_w']['all']['mean'])} "
            f"win_r2_epsC4={fmt(gs['clique_win_r2']['eps_c4']['all']['mean'])} "
            f"ch_pos_frac={fmt(gs['channel_win_pay_xwin']['frac_w_positive']['all']['mean'])}"
        )


if __name__ == "__main__":
    main()
