# 节点弦 Rattle 模拟程序

本目录用 Anthropic Rattle（Rust 风格方言）重写 `../node_string_sim.py` 的核心单次 Monte Carlo 筛选原型。

## 工具链位置

- `11 数值模拟/rattle` 指向实际检出目录 `/home/life/rattle`。工作区所在 fuse 文件系统不支持仓库内 `antt/mathlib/.../Names/Con.antt`、带 `*` 的路径和符号链接，无法在该挂载点完成检出，因此实际仓库放在 ext4 的 `/home/life/rattle`，并在 `11 数值模拟/` 下建立同名符号链接。
- 编译器构建：在 `/home/life/rattle/rattle` 执行 `./bootstrap.sh`，产物为 `build/rattle`。源码为 commit `3237c14`（Anthropic Rattle 初始发布）。2026-12-23 04:15 完成 Stage 1–5 bootstrap，Stage 4 与 Stage 5 产物一致，`build/rattle` 的 SHA-256 为 `f33002fbf311d44a0c1d4df229dbcbed5bdb06e401a992fb12f615fdc35747e0`。

## 程序内容

`src/main.rt` 实现了：

- 根节点初态：`F_root=1`、`R_root=1`、`q=(1/3,1/3,1/3)`，`n_root` 按 `n^{-s_E}` 采样，`P_root=h n_root`；
- 截断幂律频率谱 `rho_i(f) ∝ f^{-sigma} (f>F_i)` 与能量谱 `sigma_E(n) ∝ n^{-s_E}`，使用 Euler–Maclaurin Hurwitz zeta 与预计算累积表；
- 产出、增殖、连接三类原子操作，维持代价、增殖上界 `K_i`、连接候选集与 `q` 倾向更新及遗忘项；
- R1 子树删点与余额注销 `W_absorbed`；
- 实际图结构上的 `K4`/`K5` 团筛选、`first_k4_step`、`first_k5_step`、等频 `K5` 统计与末态团统计；
- 四维通道空间 $H\cong\mathbb R^4$ 中的 $A_4$ 几何审计：实际 $K_5$ 团与末态全部五节点子集的差向量 Gram 残差、比例系数、满秩判定、行列式归一化与十对距离变异系数；
- 差异历史总和 $\mathcal H_{ij}^{(n)}=\sum_{\tau\le n}(\pi_i^{(\tau)}-\pi_j^{(\tau)})$ 的 `H_l2_max`、`H_abs_mean_final`、`H_final_pairs` 等统计及 `--history-trace`；
- 实际有向图审计（`--graph-trace`）：每次 $K_5$ 快照的团内前向边、回边方向与重数、双向对、度多重集、强连通分量与末态图；
- 输出 JSON 摘要。

## 与 Python 原型的差异

- 随机数发生器使用 SplitMix64，**不是** Python 的 Mersenne Twister，因此同 seed 数值轨迹不同；
- R2 逐边传递因子、路径乘积与闭路和乐在 Python 原型与 Rattle 版中均尚未实现（`筛选报告.md` 已将其列为待推）；
- 程序写 `#![dialect(Rust)]`，Rattle 构建只证明内存安全，不证明模型物理结论，也不宣称相变或 `A4` 已被推出。

## 运行

```bash
cd "11 数值模拟/节点弦/rattle_sim"
bazel run //:node_string_rattle -- 600 2.5 2.05 0.25 0.05 1
# 参数：[steps] [sigma] [s_e] [eps] [lam] [seed]

# 输出逐步演化轨迹（节点快照、前向边、回边、事件类型）
bazel run //:node_string_rattle -- 3000 4.0 2.05 0.25 0.2 32 --trace > evolution_seed_32.json

# 输出差异历史总和 H_ij 逐步迹与 K5 有向图审计/末态图
bazel run //:node_string_rattle -- 3000 4.0 2.05 0.25 0.2 32 --history-trace --graph-trace > audit_seed_32.json
```

`--trace` 输出 `evolution` 数组，每项对应一步：

- `step`、`event`（`init` / `prod` / `prol_success` / `prol_fail` / `conn_success` / `conn_fail` / `delete`）；
- `active`、`dead_count`、`w_absorbed`；
- `nodes`：每个活跃节点的 `F,E,P,R,D,parent,q_*,flow_x`；
- `forward_edges`、`back_edges`。

不写 `--trace` 时只输出末态摘要，便于参数扫描。

本目录已用 bootstrap 生成的 Rattle 编译器实际构建通过：

```bash
bazel build //:node_string_rattle
# 59 个 action，耗时约 6 分 35 秒（首次包含 Rattle 标准库契约/定理校验）
```

已验证示例：

- `node_string_rattle 600 2.5 2.05 0.25 0.05 1`：吸收，`V_final=0`；
- `node_string_rattle 3000 4.0 2.05 0.25 0.2 32 --trace`：`V_final=24`、`max_V=38`、`first_k4_step=359`、`first_k5_step=1128`、`k5_final_count=19`、`ever_equal_freq_k5=true`、`trace_steps=3001`，与本机 `rustc` 语义验证结果一致；
- 同参数加 `--history-trace --graph-trace`：`a4_best_residual=0.714168291827322`、`a4_best_nodes=[0, 185, 241, 316, 349]`、`a4_all5_evaluated=42504`、`a4_all5_best_residual=0.34576419345841686`、`H_l2_max=120731.28665947498`、`k5_graph_events=500`、`H_trace=3000`，与本机 `rustc` 版本一致。

也可用本机 `rustc` 验证同一源码的 Rust 语义（去掉 `#![dialect(Rust)]` 行即可）：

```bash
rustc --edition 2021 -O /tmp/opencode/main.rs -o /tmp/opencode/main_rs
/tmp/opencode/main_rs 600 4.0 2.05 0.25 0.05 6
```
