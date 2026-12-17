# CausalString（因果弦）Lean 形式化

本目录是 `08 理论组织和形式化框架/04_Lean对接/Lean源码/CQMFormal/CausalString/` 的形式化模块，对应“节点弦 N 阶五维因果供需张量”的静态骨架与 4+1 分解。

## 文件

- `CausalString.lean`：单文件 Lean 4 形式化（不依赖其他自建模块）。
- 通道顺序固定为：产、持、收、支、余（`produce, hold, receive, spend, remain`）。
- 完整节点保留五维零和账目：`产 + 收 = 持 + 支 + 余`。
- 4+1 分解将活性部分写成 `k` 阶四维张量 `(Fin k → Fin 4) → ℝ`，余量/历史由独立的 `HistoryField := FlowHistory` 承载；`HistoryField` 是按层索引的完整层流量序列 `ℕ → LayerFlow`，用于保存多步历史与前缀累计，而不是当前层的单个标量。`k = 2` 时与 `4 × 4` 矩阵对应，作为能动张量原型的候选载体。
- A4 嘉当矩阵 `C4` 的简单根坐标、Dynkin 标签、迹与行列式（`det C4 = 5`）均以 Lean 定理检查。
- 带符号单层流量 `LayerFlow` 允许单层余量为负；`FlowHistory` 以累计前缀剩余判定存活；事件步 `productionOffset`、`holdOffset`、`receiveOffset`、`spendOffset` 及其五通道根步、支付门槛后的余额非负、利润率活性坐标读出、二元通道转移张量 `pairTransfer` 的“支→收”分量均由 Lean 定理检查。

## 验证

在本机（Windows，Lean v4.29.1，不使用 WSL）设置 `LEAN_PATH` 指向本地 `.lake/build/lib/lean` 与各依赖包的构建目录后，在 `04_Lean对接/Lean源码/CQMFormal/CausalString/` 运行：

```powershell
lean CausalString.lean
```

无错误输出、退出码 0 即通过。形式化覆盖静态账目、带符号层流量、事件根步、历史累计存活条件与利润率读出；不包含动力学概率核、ATG 全局代价、相变—对称性导致的有效二阶约化或 SU(5) 物理紧化的证明。