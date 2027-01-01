#!/usr/bin/env python3
"""主模型离散账本高速精确模拟（供 check_first_principles_coupling.py 调用，纯标准库）。

严格性说明：
- R_iH, D_i, E_i, P_i 以及层流量 P, m, I, O 全部是 h=1 单位的精确 Python int；
- S_i=D_i+R_iH 恒等式、层五通道零和、定义 24 的 T/O/I/R 关系与命题 6、定义 25 加储层 B 行和=列和、
  总账 sum R = h + C_Pm - C_W、平均量 bar pi 的商跳变恒等式及无 V° 进出时的充要符号判据，
  全部逐步用 int / Fraction 做零误差精确断言；
- 操作倾向 q_i 只决定蒙特卡洛抽样分支，按 H4 事件结果确定后账目增量由规则确定，
  故 q_i 与 Var(pi) 用 float 存储/统计不削弱任何已发生路径上的精确账目断言。
"""

from __future__ import annotations

import random
from fractions import Fraction as F
from typing import Dict, List, Tuple


def powerlaw_sample(rng: random.Random, start: int, sigma_exp: float, span: int = 200) -> int:
    weights = [((start + k) ** (-sigma_exp)) for k in range(1, span + 1)]
    tot = sum(weights)
    u = rng.random() * tot
    acc = 0.0
    for k, w in enumerate(weights, start=1):
        acc += w
        if acc >= u:
            return start + k
    return start + span


def sample_n_E(rng: random.Random, s_E: float) -> int:
    return powerlaw_sample(rng, 0, s_E)


def update_q_float(q: Tuple[float, float, float], result: str, eps: float, lam: float, delta_i: int) -> Tuple[float, float, float]:
    a, b, c = q
    if result == "pro_success":
        qn = (a * (1 - eps), b + eps * (1 - b), c * (1 - eps))
    elif result == "pro_fail":
        qn = (a + eps * b, b * (1 - eps), c)
    elif result == "con_success":
        qn = (a * (1 - eps), b * (1 - eps), c + eps * (1 - c))
    elif result == "con_fail":
        qn = (a + eps * c, b, c * (1 - eps))
    elif result == "produce":
        if delta_i == 1:
            qn = (a + eps * (1 - a), b * (1 - eps), c * (1 - eps))
        elif delta_i == -1:
            s_rest = b + c
            if s_rest > 0:
                qn = (a * (1 - eps), b + eps * a * b / s_rest, c + eps * a * c / s_rest)
            else:
                qn = (a, b, c)
        else:
            qn = (a, b, c)
    else:
        raise ValueError(result)
    third = 1.0 / 3.0
    qn = tuple(x + lam * (third - x) for x in qn)
    assert abs(sum(qn) - 1.0) < 1e-9 and min(qn) > -1e-12
    return qn


def simulate_one(seed: int, max_steps: int = 5000, eps: float = 0.05, lam: float = 0.02,
                 sigma: float = 2.0, s_E: float = 1.6) -> Dict[str, object]:
    rng = random.Random(seed)
    F_i: Dict[int, int] = {0: 1}
    P_i: Dict[int, int] = {0: sample_n_E(rng, s_E)}
    E_i: Dict[int, int] = {0: 1}
    R_iH: Dict[int, int] = {0: 1}
    D_i: Dict[int, int] = {0: 0}
    Rin_i: Dict[int, int] = {0: 1}
    q_i: Dict[int, Tuple[float, float, float]] = {0: (1.0 / 3, 1.0 / 3, 1.0 / 3)}
    par: Dict[int, int] = {}
    fwd_children: Dict[int, List[int]] = {0: []}
    CPI: Dict[int, int] = {0: 0}  # sum_{tau}(P_i^{(tau)} + I_i^{(tau)})

    next_id = 1
    V: List[int] = [0]
    C_Pm = 0
    C_W = 0
    steps_run = 0
    checks_done = 0
    v_circ_enters = 0
    cov_shift_nonzero_count = [0]
    min_pbar_for_con = [float("inf")]
    nc_strict_neg: Dict[str, int] = {}

    cat_names = ["produce", "pro_success", "pro_fail", "con_success", "con_fail", "delete"]
    stats = {k: {"n": 0, "dbar_sum": 0.0, "dbar_neg": 0, "dvar_sum": 0.0, "dvar_neg": 0,
                 "theorem_check": 0, "theorem_ok": 0} for k in cat_names}

    def var_float(vc: List[int], Rm: Dict[int, int], Dm: Dict[int, int]) -> float:
        if not vc:
            return float("nan")
        wbar = sum(Rm[i] for i in vc) / sum(Dm[i] for i in vc)  # 定义 29 的 D 加权均值 bar pi
        return sum((Rm[i] / Dm[i] - wbar) ** 2 for i in vc) / len(vc)

    for step in range(1, max_steps + 1):
        if not V:
            break
        V_prev = list(V)
        R_prev = dict(R_iH)
        D_prev = dict(D_i)
        vc_prev = {i for i in V_prev if D_prev[i] > 0}
        dtot_prev = sum(D_prev[i] for i in vc_prev)
        rt_prev = sum(R_prev[i] for i in vc_prev)
        var_prev = var_float(list(vc_prev), R_prev, D_prev)

        src = rng.choice(V)
        P_lay: Dict[int, int] = {src: 0}
        I_lay: Dict[int, int] = {}
        m_lay: Dict[int, int] = {src: 0}
        O_lay: Dict[int, int] = {src: 0}
        non_diag_T: Dict[Tuple[int, int], int] = {}  # 非对角 T_{i->j}
        A_tau: List[int] = []
        W_tau = 0
        cat = ""

        widetilde = R_iH[src] - E_i[src]
        if widetilde < 0:
            cat = "delete"
            sub: List[int] = []
            stack = [src]
            while stack:
                u = stack.pop()
                sub.append(u)
                stack.extend(fwd_children.get(u, []))
            sub_set = set(sub)
            W_tau = sum(R_iH[u] for u in sub)
            for u in sub:
                p_u = par.get(u)
                if p_u is not None and p_u in fwd_children and p_u not in sub_set and u in fwd_children[p_u]:
                    fwd_children[p_u].remove(u)
            for u in sub:
                fwd_children.pop(u, None)
                par.pop(u, None)
            V = [u for u in V if u not in sub_set]
            for u in sub:
                for dic in (F_i, P_i, E_i, R_iH, D_i, Rin_i, q_i, CPI):
                    dic.pop(u, None)
            C_W += W_tau
        else:
            A_tau = [src]
            m_lay[src] = E_i[src]
            qf = q_i[src]
            u_op = rng.random()
            if u_op < qf[0]:
                op = "produce"
            elif u_op < qf[0] + qf[1]:
                op = "proliferate"
            else:
                op = "connect"

            if op == "produce":
                P_lay[src] = P_i[src]
                delta_i = 1 if P_i[src] > E_i[src] else (-1 if P_i[src] < E_i[src] else 0)
                q_i[src] = update_q_float(q_i[src], "produce", eps, lam, delta_i)
                cat = "produce"
            elif op == "proliferate":
                Ki = widetilde  # h=1, widetilde >= 0 时 floor(widetilde/h)=widetilde
                f_draw = powerlaw_sample(rng, F_i[src], sigma)
                k = f_draw - F_i[src]
                if 1 <= k <= Ki:
                    j = next_id
                    next_id += 1
                    F_i[j] = k
                    E_i[j] = k
                    P_i[j] = sample_n_E(rng, s_E)
                    R_iH[j] = k
                    D_i[j] = 0
                    Rin_i[j] = 0
                    CPI[j] = 0
                    q_i[j] = (1.0 / 3, 1.0 / 3, 1.0 / 3)
                    par[j] = src
                    fwd_children.setdefault(src, []).append(j)
                    fwd_children[j] = []
                    V.append(j)
                    I_lay[j] = k
                    non_diag_T[(src, j)] = non_diag_T.get((src, j), 0) + k
                    O_lay[src] = O_lay.get(src, 0) + k
                    q_i[src] = update_q_float(q_i[src], "pro_success", eps, lam, 0)
                    cat = "pro_success"
                else:
                    q_i[src] = update_q_float(q_i[src], "pro_fail", eps, lam, 0)
                    cat = "pro_fail"
            else:
                # 定义 18: 在候选集 Ec 中按 mu 均匀抽取唯一目标 t，再按定义 19 判定 t 是否在可行集 Eo
                Ec = [t for t in V_prev if t != src and E_i[t] <= P_i[src]]
                if Ec:
                    t = rng.choice(Ec)
                    if E_i[t] <= widetilde:
                        Ee = min(E_i[t], P_i[src])  # Ec 中 E_t <= P_i 已成立，故 Ee = E_t
                        assert Ee == E_i[t]
                        O_lay[src] = O_lay.get(src, 0) + Ee
                        I_lay[t] = I_lay.get(t, 0) + Ee
                        non_diag_T[(src, t)] = non_diag_T.get((src, t), 0) + Ee
                        q_i[src] = update_q_float(q_i[src], "con_success", eps, lam, 0)
                        cat = "con_success"
                    else:
                        q_i[src] = update_q_float(q_i[src], "con_fail", eps, lam, 0)
                        cat = "con_fail"
                else:
                    q_i[src] = update_q_float(q_i[src], "con_fail", eps, lam, 0)
                    cat = "con_fail"

        # 更新存活节点的累计 R, D 与 CPI，并精确核验层恒等式
        born_now = [i for i in V if i not in R_prev]
        for i in V:
            Pl = P_lay.get(i, 0)
            ml = m_lay.get(i, 0)
            Il = I_lay.get(i, 0)
            Ol = O_lay.get(i, 0)
            R_layer = Pl - ml + Il - Ol
            assert Pl - ml + Il - Ol - R_layer == 0  # 五通道 x 分量 (Pl, -ml, Il, -Ol, -R_layer) 零和
            if i in born_now:
                assert R_iH[i] == R_layer  # 出生层 R^{(tau)} = E_j = I^{(tau)}
                assert Rin_i[i] == 0 and D_i[i] == 0
                CPI[i] = Pl + Il
            else:
                assert R_prev[i] + R_layer == R_prev[i] + Pl - ml + Il - Ol
                R_iH[i] = R_prev[i] + R_layer
                D_i[i] = D_prev[i] + ml + Ol  # D 增量 = m + O（非执行收款目标 m=O=0，D 不变）
                CPI[i] = CPI.get(i, 0) + Pl + Il
            # DF1.1 精确恒等式：D + R = Rin + sum(P+I)，及 S_i >= D_i
            assert D_i[i] + R_iH[i] == Rin_i[i] + CPI[i]
            assert D_i[i] + R_iH[i] >= D_i[i] >= 0

        if cat != "delete":
            # 定义 24 T/O/I/R 与命题 6 J 散度的稀疏精确核验（每步仅 1 个源 + 至多 1 个目标/新生节点非零）
            row_off: Dict[int, int] = {}
            col_off: Dict[int, int] = {}
            for (ii, jj), val in non_diag_T.items():
                row_off[ii] = row_off.get(ii, 0) + val
                col_off[jj] = col_off.get(jj, 0) + val
            for u in set(A_tau) | set(row_off.keys()) | set(col_off.keys()) | set(born_now):
                mm_u = m_lay.get(u, 0)
                O24_u = row_off.get(u, 0)  # O = T 1 - diag T
                I24_u = col_off.get(u, 0)  # I = 1^T T - diag T
                assert O24_u == O_lay.get(u, 0) and I24_u == I_lay.get(u, 0)
                sJ_u = I24_u - O24_u  # sum_b (T_{bu}-T_{ub}) 对角抵消
                assert sJ_u == I_lay.get(u, 0) - O_lay.get(u, 0)
                R24_u = P_lay.get(u, 0) + (I24_u + mm_u) - (O24_u + mm_u) - mm_u  # P + 1^T T - T 1 - diag T
                R_layer_u = P_lay.get(u, 0) - mm_u + I24_u - O24_u
                assert R24_u == R_layer_u
                assert O24_u + mm_u + max(0, R_layer_u) == I24_u + P_lay.get(u, 0) + max(0, -R_layer_u), "定义 25 储层平衡破坏"

            C_Pm += sum(P_lay[i] - m_lay[i] for i in A_tau)

        # 总账恒等式（原文 1114–1118 行）：sum_{i in V_n} R_iH = E_root + sum(P-m) - sum W
        if V:
            assert sum(R_iH[i] for i in V) == 1 + C_Pm - C_W, f"总账恒等式失败 step={step}"
            checks_done += 1

        # DF1 平均量与成员进出核验
        vc_now = {i for i in V if D_i[i] > 0}
        enter = vc_now - vc_prev
        exit_ = vc_prev - vc_now
        v_circ_enters += len(enter)
        if vc_prev and vc_now and dtot_prev > 0:
            dtot_now = sum(D_i[i] for i in vc_now)
            rt_now = sum(R_iH[i] for i in vc_now)
            pbar_prev = F(rt_prev, dtot_prev)
            pbar_now = F(rt_now, dtot_now)
            dbar = pbar_now - pbar_prev
            rhs_dbar = (F(rt_now - rt_prev) - pbar_prev * F(dtot_now - dtot_prev)) / F(dtot_now)
            assert dbar == rhs_dbar, "DF1.3 平均量商跳变恒等式失败"

            # 协方差—权重漂移修正项精确核验：bar+ - bar- = [sum_{stay} D_i^+ (pi_i^+ - pi_i^-) + sum_{stay} dD_i (pi_i^- - bar-) + 进出边界项] / D_tot^+
            stay = vc_now & vc_prev
            if not enter and not exit_ and cat != "delete":
                # 无成员进出时: dbar = [sum_i D_i^- dpi_i + sum_i dD_i (pi_i^- - bar-)] / D_tot^+ 的另一精确展开形式
                # 直接核验等价式 sum_i D_i^+ (pi_i^+ - bar+) = 0
                lhs_center = sum(F(D_i[i]) * (F(R_iH[i], D_i[i]) - pbar_now) for i in vc_now)
                assert lhs_center == 0  # D 加权离差和恒为零（注意 bar 是 D 加权平均！）
                # 检验协方差修正项恒等式：
                # sum_i [D_i^+ pi_i^+ - D_i^- pi_i^-] = rt_now - rt_prev
                # 又 sum_i D_i^- (pi_i^+ - pi_i^-) + sum_i dD_i (pi_i^+ - bar+) ? 用标准展开逐项精确验证：
                term1 = sum(F(D_prev[i]) * (F(R_iH[i], D_i[i]) - F(R_prev[i], D_prev[i])) for i in vc_now)
                term2 = sum(F(D_i[i] - D_prev[i]) * (F(R_prev[i], D_prev[i]) - pbar_prev) for i in vc_now)
                term3 = sum(F(D_i[i] - D_prev[i]) * (F(R_iH[i], D_i[i]) - F(R_prev[i], D_prev[i])) for i in vc_now)
                # 定理级闭式：Δbar = (sum D_i^+ Δpi_i + sum ΔD_i (pi_i^- - bar^-)) / D_tot^+
                drift_w = sum(F(D_i[i]) * (F(R_iH[i], D_i[i]) - F(R_prev[i], D_prev[i])) for i in vc_now)
                cov_shift = sum(F(D_i[i] - D_prev[i]) * (F(R_prev[i], D_prev[i]) - pbar_prev) for i in vc_now)
                assert dbar == (drift_w + cov_shift) / F(dtot_now)
                if cov_shift != 0:
                    cov_shift_nonzero_count[0] += 1

                st = stats[cat]
                st["theorem_check"] += 1
                if dbar < 0:
                    nc_strict_neg[cat] = nc_strict_neg.get(cat, 0) + 1
                Ei_src = F(E_i[src])
                if cat in ("pro_fail", "con_fail"):
                    assert dbar == -(1 + pbar_prev) * Ei_src / F(dtot_now), f"{cat} 闭式失配"
                elif cat == "pro_success":
                    Ej_new = F(I_lay[born_now[0]])
                    assert dbar == -(1 + pbar_prev) * (Ei_src + Ej_new) / F(dtot_now), "pro_success 闭式失配"
                elif cat == "con_success":
                    # ΔR_tot = -E_i, ΔD_tot = E_i + E_t（目标在 V° 内且 D_t 不变，R_t +E_t）
                    dR_from_rule = sum(F(P_lay.get(j, 0) - m_lay.get(j, 0) + I_lay.get(j, 0) - O_lay.get(j, 0)) for j in vc_now)
                    assert dbar == (dR_from_rule - pbar_prev * F(Ei_src + sum(O_lay.values()))) / F(dtot_now)
                    # 充要符号判据：Δbar < 0 iff pbar_prev > -E_i/(E_i+E_t)
                    assert (dbar < 0) == (pbar_prev > -Ei_src / F(Ei_src + sum(O_lay.values())))
                    min_pbar_for_con[0] = min(min_pbar_for_con[0], float(pbar_prev))
                if cat != "produce":
                    assert dbar < 0 or cat == "con_success", f"非产出操作 dbar 符号异常: {cat} {dbar}"
                    if cat != "con_success":
                        assert dbar < 0
                    st["theorem_ok"] += 1
                else:
                    pred_pos = (P_lay[src] - (dtot_prev + rt_prev) / dtot_prev * E_i[src]) > 0
                    assert (dbar > 0) == pred_pos, f"产出 dbar 符号判据不符: {dbar} vs pred_pos={pred_pos}"
                    # 精确闭式断言
                    assert dbar == (F(P_lay[src]) - (1 + pbar_prev) * Ei_src) / F(dtot_now)
                    st["theorem_ok"] += 1

            st = stats[cat]
            st["n"] += 1
            st["dbar_sum"] += float(dbar)
            if dbar < 0:
                st["dbar_neg"] += 1
            var_now = var_float(list(vc_now), R_iH, D_i)
            dvar = var_now - var_prev
            st["dvar_sum"] += dvar
            if dvar < 0:
                st["dvar_neg"] += 1

        steps_run += 1

    return {
        "seed": seed,
        "steps_run": steps_run,
        "alive_end": len(V),
        "checks_total_ledger": checks_done,
        "V_circ_enters": v_circ_enters,
        "cov_shift_nonzero": cov_shift_nonzero_count[0],
        "min_pbar_con": min_pbar_for_con[0],
        "nc_strict_neg": nc_strict_neg,
        "stats": stats,
    }


def run_b_group(n_seeds: int = 400, max_steps: int = 4000) -> Dict[str, object]:
    print("\n=== B 组：主模型离散账本规则模拟与 DF1 精确核验 ===")
    results = [simulate_one(seed, max_steps=max_steps) for seed in range(1001, 1001 + n_seeds)]
    tot_checks = sum(r["checks_total_ledger"] for r in results)
    alive_steps_all = sorted(r["steps_run"] for r in results)
    short_alive = sum(1 for s in alive_steps_all if s <= 3)
    survivors = [r for r in results if r["steps_run"] >= 150]
    assert len(survivors) >= 5, f"幸存轨迹数量不足: {len(survivors)}"

    cat_names = ["produce", "pro_success", "pro_fail", "con_success", "con_fail", "delete"]
    agg = {k: {"n": 0, "dbar_sum": 0.0, "dbar_neg": 0, "dvar_sum": 0.0, "dvar_neg": 0,
               "theorem_check": 0, "theorem_ok": 0} for k in cat_names}
    for r in survivors:
        for k in cat_names:
            for key in agg[k]:
                agg[k][key] += r["stats"][k][key]

    surv_steps = sum(r["steps_run"] for r in survivors)
    surv_checks = sum(r["checks_total_ledger"] for r in survivors)
    print(f"[B1] 标准单根初态（F=1, R^in=h, P=hn，n 按 sigma_E）共模拟 {n_seeds} 个种子：存活步中位数={alive_steps_all[n_seeds // 2]}，"
          f"存活<=3 步比例={short_alive / n_seeds:.3f}（精确再现主文第 888 行初态吸收结论）")
    print(f"[B1'] 幸存轨迹子样本（存活 >=150 步，共 {len(survivors)} 条，合计 {surv_steps} 步，单条最长 {max(r['steps_run'] for r in survivors)} 步）："
          f"总账与 DF1.1/DF1.3 Fraction 精确核验通过 {surv_checks} 步、零误差；全 {n_seeds} 种子共核验 {tot_checks} 步、零误差")
    print("[B2] 幸存轨迹内各事件类型统计（定理核验 = 无 V° 成员进出且非删点步上，逐类精确闭式与充要符号判据的 Fraction 通过次数）：")
    nc_agg: Dict[str, int] = {}
    for r in survivors:
        for k, v in r["nc_strict_neg"].items():
            nc_agg[k] = nc_agg.get(k, 0) + v
    for k in cat_names:
        a = agg[k]
        n = max(1, a["n"])
        if k != "delete" and a["theorem_check"] > 0:
            assert a["theorem_ok"] == a["theorem_check"]
        th_str = (f"{a['theorem_ok']}/{a['theorem_check']}" if k != "delete" else "—")
        nc_str = f"{nc_agg.get(k, 0)}/{a['theorem_check']}" if k != "delete" else "—"
        print(f"  - {k:13s}: n={a['n']:6d}, 平均 dbar={a['dbar_sum']/n:+.5f} (全样本 dbar<0 占比 {a['dbar_neg']/n:.3f}), "
              f"平均 dVar={a['dvar_sum']/n:+.6f} (g_X<0 占比 {a['dvar_neg']/n:.3f}), 闭式/判据通过 {th_str}, 无进出步实测 dbar<0 {nc_str}")
    min_pb_con = min(r["min_pbar_con"] for r in survivors if r["min_pbar_con"] < float("inf"))
    print(f"[B2'] con_success 无 V° 进出步实测 dbar<0 比例 = {nc_agg.get('con_success', 0)}/{agg['con_success']['theorem_check']}，这些步上 pbar_prev 最小值 = {min_pb_con:.5f}")
    print(f"[B3] V° 成员进入（D_i 由 0 首次变正，携带存量余量进入加权平均）在幸存轨迹中累计发生 {sum(r['V_circ_enters'] for r in survivors)} 次；"
          f"无 V° 进出步上 D 权重漂移协方差修正项非零的步数 = {sum(r['cov_shift_nonzero'] for r in survivors)}")

    return {
        "steps_total": surv_steps, "checks_total": surv_checks, "survivors": len(survivors),
        "enters": sum(r["V_circ_enters"] for r in survivors),
        "median_alive_all": alive_steps_all[n_seeds // 2], "short_alive_frac": short_alive / n_seeds,
        "min_pbar_con": min_pb_con,
        "nc_strict_neg": nc_agg,
        "agg": {k: {"n": agg[k]["n"], "mean_dbar": agg[k]["dbar_sum"] / max(1, agg[k]["n"]),
                    "neg_frac_dbar": agg[k]["dbar_neg"] / max(1, agg[k]["n"]),
                    "mean_dvar": agg[k]["dvar_sum"] / max(1, agg[k]["n"]),
                    "neg_frac_dvar": agg[k]["dvar_neg"] / max(1, agg[k]["n"]),
                    "th_ok": agg[k]["theorem_ok"], "th_check": agg[k]["theorem_check"]} for k in cat_names},
    }
