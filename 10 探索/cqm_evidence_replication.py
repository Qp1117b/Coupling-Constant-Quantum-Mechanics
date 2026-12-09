"""
证据接线复算：结构量与 Tc 的类内／同结构约束
============================================

用途：为推导链缺口行提供可复跑、可核查的库内约束。不改任何理论结论，不升级缺口状态。

三个判别：

  (A) 类内判别：若 Tc ∝ sqrt(F_struct)，则任一类内 Tc 的 max/min 应等于该类内
      sqrt(F) 的 max/min。实测两者之比给出「标度律在类内差多少倍」。同时给出秩相关
      与 sqrt(F) 的类内动态范围：动态范围可观而秩相关近零，才不是「无判别力」的平凡结果。

  (A2) 全样本稳健性：剔除 sqrt(F) 两端各 1% 后重算秩相关，判断全样本相关是否
      只由长尾驱动。

  (B) 同结构判别：按 Materials Project 结构 ID 分组（同结构、不同化学掺杂），组内
      结构量近似固定。若组内 Tc 仍差很多倍，则结构量在结构固定时无判别力，Tc 离散
      必由非结构量承担；此判别同时排除动态范围不足的平凡解释。

数据：3DSC（Nature Sci Data 2023, doi:10.1038/s41597-023-02721-y, CC BY 4.0）
      元素质量：CQM 元素 FG 表（06 超导/cqm_analysis/element_fg_table.json）

用法：python "10 探索/cqm_evidence_replication.py"
只用标准库。
"""
import csv
import json
import math
import re
import collections
import statistics
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parent.parent
CSV = ROOT / "06 超导" / "cqm_analysis" / "data_raw" / "3DSC_MP.csv"
ELEM = ROOT / "06 超导" / "cqm_analysis" / "element_fg_table.json"

MIN_TC = 0.5      # 下限截断：Tc 过低时比值被小分母放大
TRIM = 0.01       # 全样本去尾比例（两端各 1%）

Z_COORD = {"cubic": 8, "tetragonal": 8, "orthorhombic": 6,
           "hexagonal": 8, "trigonal": 6, "monoclinic": 6, "triclinic": 6}

MASS = {}


def parse_formula(f):
    """化学式 → {符号: 计数}；忽略掺杂占位小数，精确到符号计数。"""
    f = re.sub(r"\s+", "", f.strip())
    f = f.split("(")[0] if f.startswith("(") else f
    out = collections.defaultdict(float)
    for sym, num in re.findall(r"([A-Z][a-z]?)(\d*\.?\d*)", f):
        if sym in MASS:
            out[sym] += float(num) if num else 1.0
    return dict(out)


def load_rows():
    """读 3DSC 表头行之后的数据行。"""
    with open(CSV, encoding="utf-8") as fh:
        lines = fh.readlines()
    hi = [i for i, l in enumerate(lines) if l.startswith("formula_sc,")][0]
    hdr = lines[hi].rstrip("\n").split(",")
    body = [l for l in lines[hi + 1:] if l.strip()]
    return list(csv.DictReader(body, fieldnames=hdr))


def f_struct(r):
    """结构—质量指纹：
       inter = (2z/M_cell)/L^2，L = V^(1/3)
       intra = sum(1/m_i)/l^2，l = (V/ns)^(1/3)
       与 06 超导/cqm_analysis/first_principles_tc.py 同式。
    """
    L = r["V"] ** (1.0 / 3.0)
    l = (r["V"] / r["ns"]) ** (1.0 / 3.0)
    comp = r["comp"]
    M_cell = sum(MASS[s] * n for s, n in comp.items())
    S_inv = sum(n / MASS[s] for s, n in comp.items())
    z = Z_COORD.get(r["sys"], 6)
    return (2.0 * z / M_cell) / L ** 2 + S_inv / l ** 2


def spearman(xs, ys):
    """平均秩 Spearman（并列取平均秩）。"""
    n = len(xs)
    if n < 3:
        return float("nan")

    def rank(a):
        order = sorted(range(len(a)), key=lambda i: a[i])
        rr = [0.0] * n
        i = 0
        while i < n:
            j = i
            while j + 1 < n and a[order[j + 1]] == a[order[i]]:
                j += 1
            avg = (i + j) / 2 + 1
            for k in range(i, j + 1):
                rr[order[k]] = avg
            i = j + 1
        return rr

    rx, ry = rank(xs), rank(ys)
    mx, my = statistics.mean(rx), statistics.mean(ry)
    num = sum((rx[i] - mx) * (ry[i] - my) for i in range(n))
    den = math.sqrt(sum((v - mx) ** 2 for v in rx) * sum((v - my) ** 2 for v in ry))
    return num / den if den else float("nan")


def ratio(xs):
    """max/min 比；用于标度律预期与实测的对照。"""
    if not xs or min(xs) <= 0:
        return float("nan")
    return max(xs) / min(xs)


def main():
    global MASS
    MASS = {e["symbol"]: e["mass"] for e in json.load(open(ELEM, encoding="utf-8"))}
    rows = load_rows()
    rec = []
    for r in rows:
        try:
            tc = float(r["tc"])
            V = float(r["cell_volume_2"])
            ns = int(float(r["nsites_2"]))
            comp = parse_formula(r["formula_sc"])
        except (ValueError, KeyError):
            continue
        if tc <= 0 or V <= 0 or ns <= 0 or not comp:
            continue
        d = dict(formula=r["formula_sc"], tc=tc, V=V, ns=ns, comp=comp,
                 sys=r.get("crystal_system_2", ""), cls=r.get("sc_class", ""),
                 mid=r.get("material_id_2", "").strip())
        d["sf"] = math.sqrt(f_struct(d))
        rec.append(d)

    keep = [d for d in rec if d["tc"] >= MIN_TC]
    print(f"可计算样本 = {len(rec)} / 5773；Tc >= {MIN_TC} K 后 = {len(keep)}")
    sf_all = [d["sf"] for d in keep]
    tc_all = [d["tc"] for d in keep]
    rho_all = spearman(sf_all, tc_all)
    print(f"全样本：Spearman(sqrt(F), Tc) = {rho_all:+.3f}")
    print(f"  sqrt(F) 全样本 max/min = {ratio(sf_all):.2f}；Tc 全样本 max/min = {ratio(tc_all):.1f}")

    print()
    print("=== (A2) 全样本稳健性：剔除 sqrt(F) 两端各 1% ===")
    srt = sorted(keep, key=lambda d: d["sf"])
    cut = max(1, int(len(srt) * TRIM))
    trim = srt[cut:len(srt) - cut]
    rho_t = spearman([d["sf"] for d in trim], [d["tc"] for d in trim])
    print(f"  去尾后 n = {len(trim)}，Spearman = {rho_t:+.3f}")
    print(f"  （原值 {rho_all:+.3f}；去尾后大幅下降说明全样本相关由长尾驱动）")

    print()
    print("=== (A) 类内判别：Tc ∝ sqrt(F) 要求类内 Tc 比值 = 类内 sqrt(F) 比值 ===")
    by = collections.defaultdict(list)
    for d in keep:
        by[d["cls"]].append(d)
    print(f"  {'类别':<14}{'n':>6}{'rho':>8}{'sqrtF比':>10}{'Tc比':>11}{'缺口倍数':>10}")
    gaps = []
    for cls, sub in sorted(by.items(), key=lambda kv: -len(kv[1])):
        if len(sub) < 15:
            continue
        rho = spearman([d["sf"] for d in sub], [d["tc"] for d in sub])
        rs = ratio([d["sf"] for d in sub])
        rt = ratio([d["tc"] for d in sub])
        gap = rt / rs if rs else float("nan")
        gaps.append(gap)
        print(f"  {cls:<14}{len(sub):>6}{rho:>+8.3f}{rs:>10.2f}{rt:>11.1f}{gap:>9.0f}x")
    if gaps:
        print(f"  类内「实测 Tc 比值 / 标度律预期比值」的中位 = {statistics.median(gaps):.0f}x")

    print()
    print("=== (B) 同结构判别：按 Materials Project 结构 ID 分组 ===")
    grp = collections.defaultdict(list)
    for d in keep:
        if d["mid"]:
            grp[d["mid"]].append(d)
    multi = {k: v for k, v in grp.items() if len(v) >= 3}
    stat = []
    for mid, v in multi.items():
        tcs = [d["tc"] for d in v]
        sfs = [d["sf"] for d in v]
        stat.append(dict(mid=mid, n=len(v), tmin=min(tcs), tmax=max(tcs),
                         ratio=max(tcs) / max(min(tcs), 1e-9),
                         sf_ratio=max(sfs) / max(min(sfs), 1e-12)))
    ratios = [s["ratio"] for s in stat]
    print(f"  结构 ID 数 = {len(grp)}；含 >=3 条超导记录的 = {len(multi)}")
    print(f"  组内 Tc 比值：中位 = {statistics.median(ratios):.2f}x，最大 = {max(ratios):.2f}x")
    print(f"  组内 Tc 比值 >= 2x 的组占比 = {sum(1 for x in ratios if x >= 2) / len(ratios):.1%}")
    print(f"  组内 Tc 比值 >= 3x 的组占比 = {sum(1 for x in ratios if x >= 3) / len(ratios):.1%}")

    tight = [s for s in stat if s["sf_ratio"] <= 1.05]
    if tight:
        tr = [s["ratio"] for s in tight]
        print()
        print("=== (B2) 强形式：结构量几乎固定的组（组内 sqrt(F) 变化 <= 5%） ===")
        print(f"  这样的组 = {len(tight)} / {len(stat)}")
        print(f"  其组内 Tc 比值：中位 = {statistics.median(tr):.2f}x，最大 = {max(tr):.2f}x")
        print(f"  其中 Tc 比值 >= 2x 的组占比 = {sum(1 for x in tr if x >= 2) / len(tr):.1%}")
        rs = spearman([s["sf_ratio"] for s in tight], [s["ratio"] for s in tight])
        print(f"  组内 Tc 比值 与 组内 sqrt(F) 比值 的秩相关 = {rs:+.3f}")
        print("  （近零说明结构量在组内连边际解释力也没有）")
        print("  组内 Tc 比值最大的 8 组（对照组内 sqrt(F) 变化）：")
        print(f"  {'结构 ID':<14}{'n':>4}{'Tc 区间':>20}{'Tc 比值':>10}{'sqrtF 比值':>13}")
        for s in sorted(stat, key=lambda s: -s["ratio"])[:8]:
            print(f"  {s['mid']:<14}{s['n']:>4}{s['tmin']:>9.1f} - {s['tmax']:<8.1f}"
                  f"{s['ratio']:>9.2f}x{s['sf_ratio']:>12.4f}")
    else:
        print("  无满足条件的组")

    print()
    print("=== 边界（不能推出什么） ===")
    print("  1. 本复算只判别「结构量是否具备判别力」，不判定 Tc 的真实决定因素是什么。")
    print("  2. 结构 ID 相同只保证底层结构原型相同，掺杂引入的无序／占位／序参量未被分离。")
    print("  3. 3DSC 的 Tc 为文献汇编值，含人工筛选与单位口径差异。")
    print("  4. 秩相关低不等于标度律被否证；本复算只给约束，不升级任何缺口状态。")


if __name__ == "__main__":
    main()

