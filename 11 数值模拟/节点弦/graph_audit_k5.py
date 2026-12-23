#!/usr/bin/env python3
"""对 scan_a4_runs.csv 中的 K5 轨迹做实际有向图审计。

读取扫描参数与种子，调用同一模拟程序重现轨迹，保存每个 K5 团事件的有向边、
方向、重数、连通性以及末态边表；同时检查非 K5 的节点几何候选是否真的缺边。
"""

from __future__ import annotations

import csv
import json
from pathlib import Path
from typing import Dict, List

from node_string_sim import Spectrum, simulate


HERE = Path(__file__).resolve().parent


def _as_int_list(text: str) -> List[int]:
    return [int(x) for x in json.loads(text)] if text else []


def _pair_coverage(nodes: List[int], forward_edges: List[List[int]], back_edges: List[List[int]]) -> Dict[str, object]:
    cset = set(nodes)
    directed = set()
    for u, v in forward_edges + back_edges:
        if u in cset and v in cset:
            directed.add((int(u), int(v)))
    pairs = [(a, b) for i, a in enumerate(sorted(nodes)) for b in sorted(nodes)[i + 1:]]
    covered = {tuple(sorted((u, v))) for u, v in directed}
    return {
        "nodes": sorted(nodes),
        "pairs_total": len(pairs),
        "pairs_covered": len(covered),
        "missing_pairs": [list(p) for p in pairs if p not in covered and (p[1], p[0]) not in covered],
        "is_k5_support": len(covered) == 10,
        "directed_edges": sorted([list(e) for e in directed]),
        "source_indegree": {str(v): sum(1 for u, _ in directed if _ == v) for v in sorted(nodes)},
        "source_outdegree": {str(v): sum(1 for u, _ in directed if u == v) for v in sorted(nodes)},
    }


def main() -> None:
    scan_csv = HERE / "scan_a4_runs.csv"
    out_json = HERE / "graph_audit_k5.json"
    rows = list(csv.DictReader(scan_csv.open(encoding="utf-8-sig")))
    summary_path = HERE / "scan_a4_summary.json"
    steps = 600
    if summary_path.exists():
        steps = int(json.loads(summary_path.read_text(encoding="utf-8"))["config"]["steps"])
    k5_rows = [
        r for r in rows
        if r.get("first_k5_step") not in ("", None, "None")
        or int(float(r.get("k5_final_count") or 0)) > 0
    ]

    records = []
    all_events = []
    for row in k5_rows:
        spec = Spectrum(float(row["sigma"]), float(row["s_E"]))
        st = simulate(
            spec,
            float(row["eps"]),
            float(row["lam"]),
            steps=steps,
            seed=int(row["seed"]),
            trace_graph=True,
        )
        events = st.get("k5_graph_events", [])
        for ev in events:
            ev = dict(ev)
            ev["seed"] = int(row["seed"])
            all_events.append(ev)
        records.append({
            "seed": int(row["seed"]),
            "params": {k: float(row[k]) for k in ("sigma", "s_E", "eps", "lam")},
            "first_k5_step": int(row["first_k5_step"]) if row["first_k5_step"] else None,
            "first_k5_freqs": _as_int_list(row["first_k5_freqs"]),
            "k5_final_count": int(float(row["k5_final_count"] or 0)),
            "k5_sums_seen": _as_int_list(row["k5_sums_seen"]),
            "a4_best_residual": float(row["a4_best_residual"]) if row["a4_best_residual"] else None,
            "a4_best_nodes": _as_int_list(row["a4_best_nodes"]),
            "a4_best_freqs": _as_int_list(row["a4_best_freqs"]),
            "events": events,
            "final_graph": st.get("final_graph"),
        })

    # 非 K5 的节点几何最佳候选：其五节点在末态图中实际缺多少条边
    all5_checks = []
    for row in sorted(
        [r for r in rows if r.get("a4_all5_best_residual")],
        key=lambda r: float(r["a4_all5_best_residual"]),
    )[:5]:
        spec = Spectrum(float(row["sigma"]), float(row["s_E"]))
        st = simulate(
            spec,
            float(row["eps"]),
            float(row["lam"]),
            steps=steps,
            seed=int(row["seed"]),
            trace_graph=True,
        )
        fg = st.get("final_graph") or {}
        nodes = _as_int_list(row["a4_all5_best_nodes"])
        all5_checks.append({
            "seed": int(row["seed"]),
            "a4_all5_residual": float(row["a4_all5_best_residual"]),
            "a4_all5_freqs": _as_int_list(row["a4_all5_best_freqs"]),
            "graph_check": _pair_coverage(nodes, fg.get("forward_edges", []), fg.get("back_edges", [])),
        })

    unique_cliques = {}
    for ev in all_events:
        key = tuple(ev["clique"])
        unique_cliques.setdefault(key, ev)

    def _count(pred) -> int:
        return sum(1 for ev in all_events if pred(ev))

    aggregate = {
        "k5_runs": len(k5_rows),
        "total_k5_snapshot_events": len(all_events),
        "distinct_k5_cliques_by_node_ids": len(unique_cliques),
        "events_is_k5_support": _count(lambda e: e["is_k5_support"]),
        "events_forward_spanning_tree_on_clique": _count(lambda e: e["forward_spanning_tree_on_clique"]),
        "events_is_tournament_orientation": _count(lambda e: e["is_tournament_orientation"]),
        "events_simple_one_edge_per_pair": _count(lambda e: e["simple_one_edge_per_pair"]),
        "events_have_bidirectional_pair": _count(lambda e: bool(e["bidirectional_pairs"])),
        "events_all_freqs_equal": _count(lambda e: len(set(e["freqs"])) == 1),
        "freq_sums_in_events": sorted({sum(e["freqs"]) for e in all_events}),
        "internal_forward_count_values": sorted({e["internal_forward_count"] for e in all_events}),
        "internal_back_count_min": min(e["internal_back_count"] for e in all_events),
        "internal_back_count_max": max(e["internal_back_count"] for e in all_events),
        "distinct_directed_edges_min": min(e["distinct_directed_edges"] for e in all_events),
        "distinct_directed_edges_max": max(e["distinct_directed_edges"] for e in all_events),
        "back_multiplicity_excess_max": max(e["back_multiplicity_excess"] for e in all_events),
        "scc_sizes_examples": sorted({tuple(e["scc_sizes"]) for e in all_events}),
        "total_forward_tree_edges_range": [
            min(e["total_forward_tree_edges"] for e in all_events),
            max(e["total_forward_tree_edges"] for e in all_events),
        ],
        "all5_best_candidates_graph_coverage": all5_checks,
    }

    out = {
        "source_scan": scan_csv.name,
        "how_to_read": "K5 团必须是实际模拟图中有向边的五节点完全支撑子图；节点通道流 Gram 残差只作补充，不替代图结构审计。",
        "aggregate": aggregate,
        "k5_runs": records,
    }
    out_json.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(aggregate, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()