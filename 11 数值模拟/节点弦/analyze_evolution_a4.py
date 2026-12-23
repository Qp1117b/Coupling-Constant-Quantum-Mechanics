#!/usr/bin/env python3
"""结合 3D 演化图像与代数数据检查 K5/A4 结构。

读取 evolution_3d_godot/data/evolution_seed_*.json：
1. 统计演化中的 K5 团（注意导出器每帧最多保留 20 个团）；
2. 对 K5 团内五个节点计算 4D 通道流差向量 Gram 对 A4 嘉当矩阵 C4 的相对残差；
3. 同时给出 3D 诊断力导向布局的十对边长变异系数（仅用于说明图像里的形状，
   不是物理空间度量）。

五通道零和向量 x 与 flow4d 的 Helmert 变换是正交变换，因此可由 flow4d 逆变换
还原 x，再调用 node_string_sim.a4_geometry 做与模拟器一致的 A4 几何判据。
"""

from __future__ import annotations

import json
import math
from pathlib import Path
from typing import Dict, List

from node_string_sim import a4_geometry

BASE = Path(__file__).resolve().parent / "evolution_3d_godot" / "data"
S2 = math.sqrt(2.0)
S6 = math.sqrt(6.0)
S12 = math.sqrt(12.0)
S20 = math.sqrt(20.0)


def flow4d_to_flow5(y: List[float]) -> List[float]:
    a = y[0] / S2
    b = y[1] / S6
    c = y[2] / S12
    d = y[3] / S20
    return [a + b + c + d, -a + b + c + d, -2.0 * b + c + d, -3.0 * c + d, -4.0 * d]


def dist_stats(pts: List[List[float]]) -> Dict[str, float]:
    ds: List[float] = []
    for i in range(len(pts)):
        for j in range(i + 1, len(pts)):
            ds.append(math.sqrt(sum((pts[i][k] - pts[j][k]) ** 2 for k in range(3))))
    mean_d = math.fsum(ds) / len(ds)
    std_d = math.sqrt(math.fsum((d - mean_d) ** 2 for d in ds) / len(ds))
    return {
        "mean": mean_d,
        "std": std_d,
        "cv": std_d / mean_d if mean_d > 0 else None,
        "min": min(ds),
        "max": max(ds),
        "max_over_min": max(ds) / min(ds) if min(ds) > 0 else None,
        "distances": ds,
    }


def median(xs: List[float]):
    if not xs:
        return None
    ys = sorted(xs)
    n = len(ys)
    if n % 2:
        return ys[n // 2]
    return 0.5 * (ys[n // 2 - 1] + ys[n // 2])


def clique_record(fr: Dict, clq: List[int], nodes_by_id: Dict[int, Dict]) -> Dict:
    xs = [flow4d_to_flow5(nodes_by_id[v]["flow4d"]) for v in clq]
    geom = a4_geometry(xs)
    pts = [nodes_by_id[v]["pos"] for v in clq]
    d3 = dist_stats(pts)
    freqs = [int(nodes_by_id[v]["F"]) for v in clq]
    fwd = {tuple(e) for e in fr["forward_edges"]}
    back_dir = {(int(e[0]), int(e[1])): int(e[2]) for e in fr["back_edges"]}
    undirected = set()
    fwd_inside = 0
    back_mult = 0
    back_unique = 0
    for i in range(len(clq)):
        for j in range(i + 1, len(clq)):
            u, v = clq[i], clq[j]
            undirected.add((min(u, v), max(u, v)))
            if (u, v) in fwd or (v, u) in fwd:
                fwd_inside += 1
            c1 = back_dir.get((u, v), 0)
            c2 = back_dir.get((v, u), 0)
            back_mult += c1 + c2
            if c1 + c2 > 0:
                back_unique += 1
    return {
        "step": int(fr["step"]),
        "clique": clq,
        "freqs": freqs,
        "equal_freq": len(set(freqs)) == 1,
        "freq_sum": sum(freqs),
        "a4_residual": geom["a4_residual"],
        "a4_rank4": geom["a4_rank4"],
        "a4_det_norm": geom["a4_det_norm"],
        "a4_flow_dist_cv": geom["a4_dist_cv"],
        "layout3d_dist": d3,
        "clique_undirected_pairs": len(undirected),
        "clique_forward_pairs": fwd_inside,
        "clique_back_unique_pairs": back_unique,
        "clique_back_multiplicity": back_mult,
    }


def analyze_seed(seed: int) -> Dict:
    path = BASE / f"evolution_seed_{seed}.json"
    meta = json.loads(path.read_text(encoding="utf-8"))
    frames = meta["frames"]
    k5_steps = [int(fr["step"]) for fr in frames if fr["k5"]]
    first_k5_step = int(meta["key_steps"]["first_k5"])
    first_eq = meta["simulation_summary"].get("first_equal_k5_step")
    max_k5_step = int(meta["key_steps"]["max_k5"])
    final_step = int(meta["key_steps"]["final"])

    all_res: List[float] = []
    all_3d_cv: List[float] = []
    all_flow_cv: List[float] = []
    unique_cliques = set()
    equal_snapshots = 0
    k5_snapshot_cliques = 0
    capped_frames = 0
    for fr in frames:
        clqs = fr.get("k5", [])
        if not clqs:
            continue
        if len(clqs) >= 20:
            capped_frames += 1
        nodes_by_id = {int(nd["id"]): nd for nd in fr["nodes"]}
        for clq in clqs:
            rec = clique_record(fr, [int(v) for v in clq], nodes_by_id)
            all_res.append(float(rec["a4_residual"]))
            all_3d_cv.append(float(rec["layout3d_dist"]["cv"]))
            if rec["a4_flow_dist_cv"] is not None:
                all_flow_cv.append(float(rec["a4_flow_dist_cv"]))
            unique_cliques.add(tuple(sorted(int(v) for v in clq)))
            k5_snapshot_cliques += 1
            if rec["equal_freq"]:
                equal_snapshots += 1

    def rec_at(step: int) -> List[Dict]:
        fr = frames[step - 1]
        nodes_by_id = {int(nd["id"]): nd for nd in fr["nodes"]}
        return [clique_record(fr, [int(v) for v in clq], nodes_by_id) for clq in fr.get("k5", [])]

    first_recs = rec_at(first_k5_step)
    eq_recs = rec_at(int(first_eq)) if first_eq else []
    max_recs = rec_at(max_k5_step)
    final_recs = rec_at(final_step)

    summary_4d = {
        "snapshot_clique_evaluations": len(all_res),
        "unique_5node_cliques": len(unique_cliques),
        "a4_residual_min": min(all_res) if all_res else None,
        "a4_residual_median": median(all_res),
        "a4_residual_le_0.20": sum(1 for r in all_res if r <= 0.20),
        "a4_residual_le_0.10": sum(1 for r in all_res if r <= 0.10),
        "a4_flow_dist_cv_median": median(all_flow_cv),
        "layout3d_dist_cv_median": median(all_3d_cv),
        "frames_total": len(frames),
        "frames_with_k5": len(k5_steps),
        "k5_step_range": [min(k5_steps), max(k5_steps)] if k5_steps else None,
        "capped_at_20_frames": capped_frames,
        "equal_freq_snapshot_cliques": equal_snapshots,
        "simulation_summary": meta["simulation_summary"],
        "key_steps": meta["key_steps"],
    }
    return {
        "seed": seed,
        "params": meta["params"],
        "long_run_summary": summary_4d,
        "first_k5_step": first_k5_step,
        "first_k5_cliques": first_recs,
        "first_equal_k5_step": first_eq,
        "first_equal_k5_cliques": eq_recs,
        "max_k5_step": max_k5_step,
        "max_k5_cliques_shown": len(max_recs),
        "max_k5_first_record": max_recs[0] if max_recs else None,
        "final_step": final_step,
        "final_k5_cliques_shown": len(final_recs),
        "final_k5_first_record": final_recs[0] if final_recs else None,
    }


def main() -> None:
    out = {
        "note": "4D A4 residual is computed from Helmert-reconstructed 5-channel flow vectors "
                "in the zero-sum hyperplane H; layout3d_dist describes only the diagnostic "
                "force-directed 3D positions used for visualization, not physical space.",
        "seeds": [analyze_seed(24161279), analyze_seed(23161235)],
    }
    out_path = Path(__file__).resolve().parent / "evolution_a4_analysis.json"
    out_path.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    print("Wrote", out_path)
    for s in out["seeds"]:
        print("seed", s["seed"])
        ls = s["long_run_summary"]
        for k in ("frames_total", "frames_with_k5", "k5_step_range", "capped_at_20_frames",
                  "snapshot_clique_evaluations", "unique_5node_cliques",
                  "a4_residual_min", "a4_residual_median", "a4_residual_le_0.20",
                  "a4_flow_dist_cv_median", "layout3d_dist_cv_median"):
            print("  ", k, ls[k])
        print("  first_k5", s["first_k5_step"], s["first_k5_cliques"][0])
        if s["first_equal_k5_step"]:
            print("  first_equal_k5", s["first_equal_k5_step"], s["first_equal_k5_cliques"][0])


if __name__ == "__main__":
    main()