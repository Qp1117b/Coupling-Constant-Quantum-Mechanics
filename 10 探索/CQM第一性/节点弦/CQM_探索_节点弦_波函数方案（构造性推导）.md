# 节点弦波函数方案：三操作概率幅、离散长度像与闭环谱（构造性推导）

> **定位**：本文属于 `10 探索/CQM第一性/节点弦/` 下的**理论初步分析**与**构造性方案**，不是权威源，不充当第一性前提，不改写《CQM 探索：节点弦的数学完整构造》（下称《数学完整构造》）与《节点弦及其差异动力学》的既有定义、数值、概率规则与缺口状态。文中“概率波函数方案”是新增候选描述；除明确引用外部文献的对照项外，均标为**构造**或**待推**，不提升为已证结论。本文与《CQM_探索_节点弦_供需张量方案与算术张量几何分析》（下称《供需张量方案》）不是互斥关系。波函数方案沿量子力学传统，是当前探索的主方向；供需张量方案沿五通道账目、张量载体与候选能动张量焊接推进，是通向能动张量即 GR 侧的分析路径。两者互为参考分析与结合：一个沿量子力学传统，一个通向能动张量即 GR，合起来指向“量子力学＋GR（量子引力＋标准模型）”的方向性视角。探索上以波函数方案为主方向，供需张量方案作互参、对照与结合分析；两方案仍各自成文，不建立统一桥、不合并公式编号与概率规则，此定位不改变两方案各自的缺口状态，也不把方向性视角提升为已证物理结论。

**重构口径**：节点弦的波定义为节点在单次事件步上的三操作概率幅态，其可观测量本征值为产、增、连三种操作；单位模载波与边相位只作各结果附带的离散频率、长度像与相位读出。波态定义在离散结果空间和离散长度像上，不引入连续物理空间或连续波动方程；连接分支显式依赖当前存活节点弦集合的长度像 $\mathcal R_\mathrm{live}$（不是实现域本身；频率像见 `CQM_探索_节点弦_集合论分析.md` §1.1）与事件前可动用余额 $\widetilde R_i^{(-)}$，剩余余额同时经 $K_i(B_i)$ 进入增殖成功投影。

## 0 理论主线与状态图例

本文按“定义与符号 → 假设与模型 → 核心方程 → 方程变换与推导 → 条件命题与证明 → 结论与适用域”组织，阅读时可沿下表回链：

| 层级 | 内容 | 主要位置 |
|:---|:---|:---|
| 定义与符号 | 操作本征值、结果空间、离散长度像、五类概率、节点状态 $(B_i,q_{i,\text{增}},q_{i,\text{连}})$ | §1、§2、§3.1–§3.5、§3.11.1 |
| 假设与模型 | 主模型规则不变、平滑胞腔条件、局部乘积态与固定结果分支 | §1.1、§3.11.1、§3.22.1 |
| 核心方程 | 五类结果概率 (W10)、约束—更新方程 (W30)–(W40)、闭环核 (W55)–(W64)、同步 Jacobian (W176)–(W177) | §2、§3.6、§3.7、§3.22 |
| 方程推导链 | 核更新、出生／入环、停时与方差递推、目标重分布、旧块与新块显式化 | §3.24–§3.61（W189–W346） |
| 结论与适用域 | 与主模型逐项对应、能解释与不能推出清单、待推项 W1–W20、结论 | §4–§8 |
| 验证、示例与附录 | 限定模型的精确反例、精确算例与适用域（均回链方程） | §9 |

**状态标签**：`[定义]` 为既有定义或代数约定；`[构造]` 为既有规则的重组或条件性方案；`[恒等式]` 为纯代数恒等式；`[条件命题]` 须在其明示前提下成立；`[规则推论]` 由《数学完整构造》定义 12–21 直接推出；`[GAP]` 为尚未闭合的缺口；`[CONFLICT]` 为版本差异的显式记录（若不改变结论，注明已澄清版本）。所有未闭合项仍以 §7 的 W1–W20 为准，不由行文简化改变缺口状态。

### 0.1 符号、术语与冲突表

| 符号／术语 | 含义与首次定义 | 口径说明 |
|:---|:---|:---|
| $\hat{\mathsf A}_i$ | 三操作可观测量，本征值产、增、连 | §1.2 (W1)；不是连续空间算符 |
| $q_{i,\text{产}},q_{i,\text{增}},q_{i,\text{连}}$ | 三操作分支概率；$q_{i,\text{产}}=1-q_{i,\text{增}}-q_{i,\text{连}}$ | §1.2；主模型既有变量 |
| $f,\rho_i(f),K_i(B_i)$ | 增殖内部频率、频率概率、成功频带上界 $K_i(B_i)=\lfloor(B_i)_+/h\rfloor$ | §1.2、§2 (W10) |
| $t,\mu_{i\to t},\mathcal E_i^\circ$ | 连接目标、目标选择概率、事件前可行目标集 | §1.2、§2；$\mu$ 是允许的归一化概率分布族，不要求唯一 |
| $r\in\mathcal R=\{c/n:n\in\mathbb Z_{>0}\}$ | 离散长度像 | §1.1、§1.3；只作读出标签，不是连续空间坐标 |
| $B_i,x_i=(B_i,q_{i,\text{增}},q_{i,\text{连}})^{\mathsf T}$ | 事件前可动用余额与节点状态坐标 | §3.11.1 |
| $\mathcal C_i,\mathcal E_i,\eta_{j\to i}$ | 增殖成功代价期望、连接目标能期望、目标收入系数 $E_i\tilde\mu_{j\to i}$ | §3.11.1；具体差分的口径见 §3.58–§3.61 |
| $M_C,M^\mathrm{syn},M_{C'}^\mathrm{syn}$ | 固定切口一步矩阵、同步一步 Jacobian、扩张后同步 Jacobian | §3.22 (W177)、§3.57–§3.61 |
| $\widehat{\mathcal K}_C(z),\widehat{\mathcal K}_C^\mathrm{e}(z)$ | 节点状态闭环记忆核、边空间端口核 | §3.7、§3.10；同一闭环核的两个条件接口，不是两套记忆核 |
| “波方案” | 本文《节点弦波函数方案》的简称 | 与《供需张量方案》非互斥、各自成文；波方案为主方向，供张方案作互参、对照与结合分析，不合并编号、不建立统一桥 |
| “供张方案” | 《节点弦供需张量方案与算术张量几何分析》的简称 | 非互斥、各自成文；供张方案作互参、对照与结合分析，不合并编号、不建立统一桥 |

**符号／版本冲突记录**

| 项 | 版本 A | 版本 B | 差异与处置 |
|:---|:---|:---|:---|
| 新节点秩一反馈 $c_\Sigma$ | §3.25 (W196)：一般分块式含 $c_\Sigma xy^{\mathsf T}$ | §3.57 (W327)：同步平滑胞腔一阶层块三角使 $\gamma_{31}\equiv0,c_\Sigma\equiv0$ | 已澄清：A 为未代入块结构的一般式，B 为代入 (W193) 后的精确值；本层用 B，A 留作跨层核对式，详见 §3.25.2 [CONFLICT-已澄清] |
| 目标重分配 $\delta\eta$ | §3.29 (W213)：一般 $\delta\eta$ 依赖前后指示与两侧参数 | §3.58 (W331)：旧维持能不变时 $\delta\eta_{j\to i}=E_i\Delta_{j\to i}$ | 已澄清：W331 是 W213 在“旧节点维持能不变、目标仅重分配”条件下的化简，不是替代一般式 |
| “同步更新”与旧调度核 | §3.16–§3.18 曾按单节点调度核 $\kappa_\mathrm{sch}$ 记账 | §3.19–§3.23 起按固定步长 $T$、全体既有节点同步更新 | 口径以同步为准；旧调度核公式只作历史接口与对照，不再作为时间推进规则 |
| 跨文档同符号 $P_i$ | 本文：节点维持能 $P_i=hn_i$（§1.2、§2） | 《供张方案》：产出通道 $P_i$（其 §2.1） | **不建立统一桥、不作换算**；两文各自成文，引用时必须带文档前缀，按各自定义解读 |
| 跨文档同符号 $I_i,O_i$ | 本文未以 $I_i,O_i$ 作主符号 | 《供张方案》：收入通道 $I_i$、支出通道 $O_i$（其 §2.1） | 仅在《供张方案》内使用；本文的 $K_i,\mathcal E_i$ 等不与它们混写 |
| 五步审计的 $\mathrm{C}_{①}$ 状态 | 版本 A：(W269)、原 (W273) 文字与 DF8.4t 初稿记“五步均未闭合” | 版本 B：(W277)、(W282) 与 DF8.4u/v 记规则域上 $\mathrm{C}_{①}$ 闭合、$\mathrm{C}_{⑤}^\mathrm{input}$ 实例化 | 已澄清：当前状态采用版本 B（②③④未闭合、$\mathrm{C}_{⑤}^\mathrm{traj}$ 未判），版本 A 仅作时点快照；两者均给出 $\mathrm{DD}_5$ 未闭合 |

## 1 定义与符号：构造边界与三操作概率波

### 1.1 边界约定

1. **波本体是操作概率幅**：节点弦的波是给定节点当前状态下，对一次事件步的三种操作及其内部结果的条件概率幅表示；它不是节点在连续空间中振动的位移场，也不是连续时间演化的薛定谔波函数。
2. **三种操作是本征值**：操作可观测量 $\hat{\mathsf A}_i$ 只有产、增、连三个本征值标签；增殖与连接的本征子空间内部还带有涨落频率 $f$ 或候选目标 $t$ 的自由度。成功与失败是这两个分支内部的投影，不是新增的操作本征值。
3. **离散长度像不是物理空间**：代价长度坐标取离散长度像

$$
r\in\mathcal R:=\left\{\frac{c}{n}:n\in\mathbb Z_{>0}\right\},\qquad r_n:=\frac{c}{n}.
$$

$r$ 不是连续空间坐标，只作为各结果附带的离散长度像标签或读出算符的谱；当前前沿存活的节点弦集合记为 $V_\mathrm{live}$（实现域），它只实现当前长度像子集 $\mathcal R_\mathrm{live}=\{c/F_v:v\in V_\mathrm{live}\}\subseteq\mathcal R$，不构成 $\mathcal R$ 的定义域。$\mathcal R_\mathrm{live}$ 直接进入连接分支的候选支撑；事件前可动用余额 $B_i:=\widetilde R_i^{(-)}$ 直接进入增殖成功频带、连接成功阈值与 R1 存活门槛。频率像 $D=F(V_\mathrm{live})=\{F_v:v\in V_\mathrm{live}\}$ 与 $\mathcal R_\mathrm{live}$ 是同一存活集的两种不同投影，不能互相替代，也不能把频率像当作本方案的模态标签集（关联：`CQM_探索_节点弦_集合论分析.md` §1.1、§7）。
4. **主模型规则不变**：维持代价、五类结果概率、$q_i$ 更新、$\rho_i(f)$、$\mu_{i\to t}$、$K_i(B_i)$、R1 删点与 R2 传递因子仍按《数学完整构造》执行；本方案只把既有概率、频率、长度像与相位信息重组为三操作概率幅态。
5. **相位与干涉待推**：分支相位 $\varphi_{i,\text{产}}$、$\chi_i(f)$、$\phi_{i\to t}$、$\phi_e$ 目前只作为相位自由度，不进入主模型概率模方；分支间干涉、相位动力学与可观测相位均属待推项，不写成现有规则的推论。

### 1.2 操作可观测量、结果空间与波态

定义节点 $i$ 的操作可观测量

$$
\hat{\mathsf A}_i
=\sum_{a\in\{\text{产},\text{增},\text{连}\}}
a\,\Pi_a,
\qquad
\Pi_a\Pi_b=\delta_{ab}\Pi_a,
\qquad
\sum_a\Pi_a=I,
\tag{W1}
$$

其中 $\Pi_\text{产}$、$\Pi_\text{增}$、$\Pi_\text{连}$ 为三个操作本征子空间的投影，本征值取操作标签 $\text{产}$、$\text{增}$、$\text{连}$。三个本征子空间彼此正交；增殖与连接子空间并非一维，而分别携带下列内部标签。

记当前存活节点弦集合 $V_\mathrm{live}$ 的长度像 $\mathcal R_\mathrm{live}=\{c/F_v:v\in V_\mathrm{live}\}$ 与节点事件前可动用余额 $B_i:=\widetilde R_i^{(-)}$，并记 $L_i:=c/n_i$、$r_t:=c/F_t$。沿用主模型的候选集、可行集与目标选择核：

$$
\begin{aligned}
\mathcal E_i^\mathrm{c}(\mathcal R_\mathrm{live})
&=\{t\ne i:t\in V_\mathrm{live},\ r_t\in\mathcal R_\mathrm{live},\ r_t\ge L_i\}
=\{t\in V_\mathrm{live}\setminus\{i\}:F_t\le n_i\},\\
\mathcal E_i^\circ(\mathcal R_\mathrm{live},B_i)
&=\{t\in\mathcal E_i^\mathrm{c}(\mathcal R_\mathrm{live}):r_t\ge r_{i,\mathrm{bud}}(B_i)\},\\
r_{i,\mathrm{bud}}(B_i)&:=\frac{hc}{B_i}\quad(B_i>0).
\end{aligned}
\tag{W2}
$$

当 $B_i\le0$ 时取 $\mathcal E_i^\circ(\mathcal R_\mathrm{live},B_i)=\varnothing$。这里 $\mathcal R_\mathrm{live}$ 决定连接候选支撑，$B_i$ 决定候选目标中哪些可行；增殖成功频带另由 $K_i(B_i)=\lfloor(B_i)_+/h\rfloor$ 给出。

节点 $i$ 的单步操作结果空间定义为

$$
\Omega_i(\mathcal R_\mathrm{live})
=\{\ast\}_\text{产}
\sqcup\{f\in\mathbb Z_{>0}:f>F_i\}_\text{增}
\sqcup\mathcal E_i^\mathrm{c}(\mathcal R_\mathrm{live}).
\tag{W3}
$$

其中 $\ast$ 为产出分支的唯一结果标签；若 $\mathcal E_i^\mathrm{c}(\mathcal R_\mathrm{live})=\varnothing$，则连接分支保留单点失败标签 $\varnothing$，并按主模型判连接失败。

节点 $i$ 的三操作概率幅态写为

$$
\begin{aligned}
|\Psi_i\rangle
={}&\sqrt{q_{i,\text{产}}}\,e^{i\varphi_{i,\text{产}}}|\text{产}\rangle\\
&+\sqrt{q_{i,\text{增}}}\sum_{f>F_i}a_i(f)e^{i\chi_i(f)}|\text{增},f\rangle\\
&+\sqrt{q_{i,\text{连}}}\sum_{t\in\mathcal E_i^\mathrm{c}(\mathcal R_\mathrm{live})}g_{i\to t}e^{i\phi_{i\to t}}|\text{连},t\rangle.
\end{aligned}
\tag{W4}
$$

其中 $q_{i,\text{产}}+q_{i,\text{增}}+q_{i,\text{连}}=1$；复振幅满足

$$
|a_i(f)|^2=\rho_i(f),\qquad
\sum_{f>F_i}\rho_i(f)=1;
\qquad
|g_{i\to t}|^2=\mu_{i\to t},\qquad
\sum_{t\in\mathcal E_i^\mathrm{c}(\mathcal R_\mathrm{live})}\mu_{i\to t}=1
\tag{W5}
$$

（$\mathcal E_i^\mathrm{c}(\mathcal R_\mathrm{live})\ne\varnothing$ 时取后一归一化；$\mathcal E_i^\mathrm{c}(\mathcal R_\mathrm{live})=\varnothing$ 时将 (W4) 第三项替换为单点失败态 $\sqrt{q_{i,\text{连}}}e^{i\varphi_{i,\varnothing}}|\text{连},\varnothing\rangle$）。$\rho_i(f)$ 与 $\mu_{i\to t}$ 仍由主模型给出，本方案不新增其函数形式；$\chi_i(f)$、$\phi_{i\to t}$、$\varphi_{i,\text{产}}$ 只进入相位表示。

三个操作分支的模方分别是三种操作的选择概率：

$$
\begin{aligned}
\|\Pi_\text{产}|\Psi_i\rangle\|^2&=q_{i,\text{产}},\\
\|\Pi_\text{增}|\Psi_i\rangle\|^2&=q_{i,\text{增}},\\
\|\Pi_\text{连}|\Psi_i\rangle\|^2&=q_{i,\text{连}}.
\end{aligned}
\tag{W6}
$$

因此 $|\Psi_i\rangle$ 是归一化的单步操作概率幅态；它描述的是“节点 $i$ 下一次操作会落在哪个本征分支、以及落在该分支哪个内部结果上”的概率幅，而不是随时间连续传播的物理波。

直接依赖分层如下：连接分支的候选支撑由 $\mathcal R_\mathrm{live}$ 给出，可行投影由 $B_i$ 给出；增殖成功投影由 $B_i$ 经 $K_i(B_i)$ 给出；产出分支概率 $q_{i,\text{产}}$ 不直接依赖 $\mathcal R_\mathrm{live}$ 或 $B_i$。产出与增殖操作本身不直接进入连接分支；二者只通过改变余额或经增殖改变 $\mathcal R_\mathrm{live}$，间接影响后续事件步。完整态 $|\Psi_i\rangle$ 仍含产、增、连三个分支，且 $q_i$ 按所有结果更新，故存在经由 $q_i$ 的历史间接依赖。

### 1.3 离散长度像读出与频率参数

定义离散长度像

$$
\mathcal R:=\left\{\frac{c}{n}:n\in\mathbb Z_{>0}\right\},
\qquad
r_n:=\frac{c}{n}.
\tag{W7}
$$

在每个结果基上定义长度像读出算符 $\hat r_i$（对角算符，只作结果附带的长度标签，不是概率波的基底坐标）：

$$
\begin{aligned}
\hat r_i|\text{产}\rangle&:=L_i|\text{产}\rangle,
\qquad L_i:=\frac{hc}{P_i}=\frac{c}{n_i},\\
\hat r_i|\text{增},f\rangle&:=\frac{c}{f-F_i}|\text{增},f\rangle,\\
\hat r_i|\text{连},t\rangle&:=\frac{c}{F_t}|\text{连},t\rangle.
\end{aligned}
\tag{W8}
$$

$\hat r_i$ 的谱属于 $\mathcal R$。不同 $f$ 或不同 $t$ 可以给出相同的 $r$，因此 $\hat r_i$ 的谱不能替代 $|\text{增},f\rangle$、$|\text{连},t\rangle$ 这些结果标签；$r$ 只作附着在结果上的离散长度像读出。增殖成功与否、连接成功与否仍由分支内部的频带与集合条件决定，不由 $r$ 单独决定；对失败结果，$c/(f-F_i)$、$c/F_t$ 只作候选长度标签，不表示子节点或边实际存在。

对任意正整数 $\alpha\in\mathbb Z_{>0}$，统一记角频率与波数

$$
\omega_\alpha:=2\pi\alpha,\qquad
k_\alpha:=\frac{\omega_\alpha}{c}=\frac{2\pi\alpha}{c},
\qquad
k_i=k_{F_i},\quad \omega_i=\omega_{F_i}.
\tag{W9}
$$

$F_i$ 仍是主模型的节点固有频率参数，出现在增殖分支的支撑 $f>F_i$、资源频带上限 $K_i(B_i)$ 以及能量账目中；$F_i$ 不是操作可观测量 $\hat{\mathsf A}_i$ 的本征值。

## 2 假设与模型：三操作概率与五类事件概率

由 (W4)–(W6)，五类事件概率全部由三分支波态的投影给出：

$$
\begin{aligned}
p_\text{产}&=q_{i,\text{产}},\\
p_\text{增}^\text{成}
&=q_{i,\text{增}}\sum_{f=F_i+1}^{F_i+K_i(B_i)}\rho_i(f),
&
p_\text{增}^\text{败}
&=q_{i,\text{增}}\left(1-\sum_{f=F_i+1}^{F_i+K_i(B_i)}\rho_i(f)\right),\\
p_\text{连}^\text{成}
&=q_{i,\text{连}}\sum_{t\in\mathcal E_i^\circ(\mathcal R_\mathrm{live},B_i)}\mu_{i\to t},
&
p_\text{连}^\text{败}
&=q_{i,\text{连}}\left(1-\sum_{t\in\mathcal E_i^\circ(\mathcal R_\mathrm{live},B_i)}\mu_{i\to t}\right),
\end{aligned}
\tag{W10}
$$

其中 $K_i(B_i)=\lfloor(B_i)_+/h\rfloor$，$\mathcal E_i^\circ(\mathcal R_\mathrm{live},B_i)$ 由 (W2) 给出；$\mathcal E_i^\mathrm{c}(\mathcal R_\mathrm{live})=\varnothing$ 时取空和为 $0$，于是 $p_\text{连}^\text{成}=0$、$p_\text{连}^\text{败}=q_{i,\text{连}}$。五类概率之和为 $1$，与主模型既有概率规则一致。

操作本征值仍只有三种：产、增、连。成功与失败不是第四、第五种操作本征值，而是增、连本征子空间内部按频带条件 $1\le k_\mathrm{dev}\le K_i(B_i)$（$k_\mathrm{dev}:=f-F_i$）与目标集合 $\mathcal E_i^\circ(\mathcal R_\mathrm{live},B_i)$ 的投影结果。相位 $\chi_i(f)$、$\phi_{i\to t}$ 不进入 (W10) 的模方。

## 3 核心方程、变换与推导链：三分支读出、记忆核与差异动力学

### [构造] 3.1 产出分支

产出分支的态分量为

$$
\Pi_\text{产}|\Psi_i\rangle
=\sqrt{q_{i,\text{产}}}\,e^{i\varphi_{i,\text{产}}}|\text{产}\rangle.
\tag{W11}
$$

主模型定义 14 给出产出流量 $P_i=hn_i$ 与产出长度像 $L_i=hc/P_i=c/n_i$；产出不建边、不产生新节点、不取频率谱值，节点载波频率 $F_i$ 与能量账目不变。产出是节点内禀操作，其相位读出只依赖时间：

$$
u_{i,\text{产}}(T)
:=\exp\!\left[i\left(-\omega_{n_i}T+\varphi_{0,i}^\mathrm{out}\right)\right].
\tag{W12}
$$

产出长度像 $L_i=c/n_i\in\mathcal R$ 只作结果读出，不进入相位自变量。$u_{i,\text{产}}$ 只是产出结果的相位读出，不是独立的概率波分支，也没有改变 $p_\text{产}=q_{i,\text{产}}$；两套谱仍保持独立：一般 $n_i\ne F_i$，只在零利润点 $P_i=E_i$ 时 $n_i=F_i$。

### [构造] 3.2 增殖分支

增殖分支的态分量为

$$
\Pi_\text{增}|\Psi_i\rangle
=\sqrt{q_{i,\text{增}}}\sum_{f>F_i}
a_i(f)e^{i\chi_i(f)}|\text{增},f\rangle.
\tag{W13}
$$

给定增殖操作，抽到频率模式 $f>F_i$ 的条件概率为 $|a_i(f)|^2=\rho_i(f)$。定义偏离量

$$
k_\mathrm{dev}:=f-F_i\in\mathbb Z_{>0}
\qquad(\text{主模型记作 }k).
\tag{W14}
$$

由 (W9) 的线性色散 $\omega_\alpha=ck_\alpha$，差频关系与波数匹配自动成立：

$$
\omega_f-\omega_i=\omega_{k_\mathrm{dev}},
\qquad
k_f-k_i-k_{k_\mathrm{dev}}
=\frac{2\pi}{c}(f-F_i-k_\mathrm{dev})=0.
\tag{W15}
$$

当 $1\le k_\mathrm{dev}\le K_i(B_i)$ 时增殖成功，主模型给出子节点频率与能量

$$
F_j=k_\mathrm{dev},\qquad E_j=hF_j=hk_\mathrm{dev},
$$

前向边长度像

$$
L_{i\to j}^\mathrm{fwd}:=\frac{c}{k_\mathrm{dev}}=\lambda_j=L_j^\text{固有}.
$$

成功结果的相位读出只依赖时间：

$$
u_{i\to j}^\mathrm{fwd}(T)
:=\exp\!\left[i\left(-\omega_{k_\mathrm{dev}}T+\varphi_{0,j}\right)\right].
\tag{W16}
$$

增殖是节点内禀操作，前向边长度像 $L_{i\to j}^\mathrm{fwd}=c/k_\mathrm{dev}$ 只作结果读出，不进入相位自变量；$k_{k_\mathrm{dev}}L_{i\to j}^\mathrm{fwd}=2\pi$ 只说明空间相位读出在该长度像上闭合，不形成连续的 $r$ 相位传播。子节点一旦形成，其自身的操作概率波按 (W4) 以频率参数 $F_j=k_\mathrm{dev}$ 重新构造；本分支的成功只给出结果参数与相位读出，不额外增加概率波分支。

当 $k_\mathrm{dev}>K_i(B_i)$ 时增殖失败：结果仍留在 $|\text{增},f\rangle$ 分支中，按 (W10) 计入 $p_\text{增}^\text{败}$；不形成子节点概率波、不建前向桥、不支付 $E_j$，只记维持代价 $E_i=hF_i$。

### [构造] 3.3 连接分支

连接分支的态分量为

$$
\Pi_\text{连}|\Psi_i\rangle
=\sqrt{q_{i,\text{连}}}\sum_{t\in\mathcal E_i^\mathrm{c}(\mathcal R_\mathrm{live})}
g_{i\to t}e^{i\phi_{i\to t}}|\text{连},t\rangle.
\tag{W17}
$$

若 $\mathcal E_i^\mathrm{c}(\mathcal R_\mathrm{live})=\varnothing$，按 (W4) 注记取单点失败态 $\sqrt{q_{i,\text{连}}}e^{i\varphi_{i,\varnothing}}|\text{连},\varnothing\rangle$。目标 $t$ 的条件选择概率为 $|g_{i\to t}|^2=\mu_{i\to t}$；候选条件为 $r_t\in\mathcal R_\mathrm{live}$、$r_t\ge L_i=c/n_i$，可行条件再加 $r_t\ge r_{i,\mathrm{bud}}(B_i)=hc/B_i$。若 $t\in\mathcal E_i^\circ(\mathcal R_\mathrm{live},B_i)$，连接成功，主模型建立主动回边 $i\to t$、支付 $E_t=hF_t$，边长度像为

$$
L_{i\to t}^\mathrm{back}:=\frac{c}{F_t}=\lambda_t=L_t^\text{固有}.
$$

成功结果的连接相位读出定义在 $(r_t,T)$ 上。取连接模式频率 $\nu\in\mathbb Z_{>0}$，令

$$
\Theta_{i\to t}(r_t,T)
:=k_\nu r_t-\omega_\nu T+\varphi_{0,i}+\phi_{i\to t},
\qquad
u_{i\to t}^\mathrm{back}(r_t,T):=e^{i\Theta_{i\to t}(r_t,T)}.
\tag{W18}
$$

其中 $r_t=L_{i\to t}^\mathrm{back}=c/F_t$。固定 $r_t$ 时，

$$
\Theta_{i\to t}(r_t,T+\Delta T)
=\Theta_{i\to t}(r_t,T)-\omega_\nu\Delta T,
$$

故固定 $r_t$ 的相位并不静止，而按连接模式频率 $\nu$ 随时间转动。若取 $\nu=F_t$，则 $k_t r_t=2\pi$，空间相位项闭合，相位读出退为 $e^{-i\omega_tT+i\varphi_{0,i}+i\phi_{i\to t}}$，但时间相位仍保留；若 $\nu\ne F_t$，则 $r$ 上的相对相位 $2\pi\nu/F_t$ 与时间相位 $e^{-i\omega_\nu T}$ 同时存在。同样不复写连续区间 $0\le r\le L$。

若选中的 $t\in\mathcal E_i^\mathrm{c}(\mathcal R_\mathrm{live})\setminus\mathcal E_i^\circ(\mathcal R_\mathrm{live},B_i)$，或 $\mathcal E_i^\mathrm{c}(\mathcal R_\mathrm{live})=\varnothing$，按 (W10) 计入 $p_\text{连}^\text{败}$：不建边、不支付、不记收入，只记维持代价 $E_i$。

### [构造] 3.4 R2 分配幅与和乐读出（连接成功后的权重）

R2 的 $r_e$ 不是操作概率分支，而是连接成功后的能量分配比；其振幅与矩阵只作分配—乘积传递规则的权重读出。对成功主动边 $e:i\to t$，定义

$$
r_e:=\frac{E_{i\to t}}{\widetilde R_i^{(\tau,-)}}\in(0,1],
\qquad
r_{i,\text{留}}:=1-r_e,
\tag{W19}
$$

其中 $\widetilde R_i^{(\tau,-)}=R_i^{H,(\tau,-)}-E_i$ 是事件前可动用余额。定义传递振幅与留存振幅

$$
t_e:=\sqrt{r_e}\,e^{i\phi_e},
\qquad
s_e:=\sqrt{1-r_e}\,e^{i\phi_e'},
\qquad
|t_e|^2+|s_e|^2=1.
\tag{W20}
$$

取 $\phi_e=-\pi/2$、$\phi_e'=0$ 时，对应二阶无损耗分配矩阵

$$
U_e=
\begin{pmatrix}
\sqrt{1-r_e} & -i\sqrt{r_e}\\
-i\sqrt{r_e} & \sqrt{1-r_e}
\end{pmatrix},
\qquad
U_eU_e^{\dagger}=I_2.
\tag{W21}
$$

若仅为形式对照，可引入连续插值参数与耦合矩阵
$U_e=\exp(-i\lvert\kappa_{it}\rvert L_e\sigma_x)$，其中 $\lvert\kappa_{it}\rvert L_e=\arcsin\sqrt{r_e}$；该插值式只作外部形式对照，不构成离散 $\mathcal R$ 上的动力学，$\kappa_{it}$ 的具体校准属待推项 W5。

对主动路径 $P=(e_1,\dots,e_m)$ 与有向闭路 $C$，定义复传递振幅与复和乐

$$
\mathcal T_P:=\prod_{e\in P}t_e,
\qquad
|\mathcal T_P|^2=\prod_{e\in P}r_e,
\tag{W22}
$$

$$
\mathcal H_C:=\prod_{e\in C}t_e,
\qquad
|\mathcal H_C|^2=\prod_{e\in C}r_e=\Omega_C.
\tag{W23}
$$

主模型 R2 的路径乘积与闭路和乐分别对应 $|\mathcal T_P|^2$ 与 $|\mathcal H_C|^2$；复相位部分 $\sum_{e\in P}\phi_e$、$\sum_{e\in C}\phi_e$ 不进入主模型概率。边相位候选读法为

$$
\phi_e(\nu):=k_\nu L_e
=\frac{\omega_\nu}{c}L_e
=\frac{2\pi\nu}{F_e},
\tag{W24}
$$

其中 $L_e=c/F_e\in\mathcal R$（前向边 $F_e=F_j$，回边 $F_e=F_t$）。对与边代价频率匹配的桥 $\nu=F_e$，有 $\phi_e(F_e)=2\pi\equiv0\pmod{2\pi}$；若把 (W24) 代入闭路，得到候选相位 $\Phi_C(\nu)=2\pi\nu\sum_{e\in C}1/F_e\pmod{2\pi}$。该式只给出连接相位在 $r$ 上的空间部分；完整连接相位按 (W18) 还含时间项 $-\omega_\nu T$。该相位是否作为可观测和乐相位进入主模型，属待推项 W4。

### [构造] 3.5 节点频率与相位读出（载波降格）

为保留主模型频率与长度像之间的对应，对节点 $i$ 的频率 $F_i$ 定义内禀相位基准因子

$$
u_i(T)
:=\exp\!\left[i\left(-\omega_i T+\varphi_{0,i}\right)\right].
\tag{W25}
$$

$u_i$ 只依赖节点内禀时间；$r$ 不是它的自变量。$u_i$ 不是节点弦的概率波本体：它的模恒为 $1$，不编码 $q_{i,\text{产}},q_{i,\text{增}},q_{i,\text{连}}$，也不承载能量或余额。它只是节点频率 $F_i$ 的相位读出；在分支相位中可整体乘入或消去，不改变 (W10) 的概率。由此得到

$$
\lambda_i:=\frac{2\pi}{k_i}=\frac{c}{F_i}=L_i^\text{固有},
\qquad
T_i:=\frac{2\pi}{\omega_i}=\frac{1}{F_i}=\tau_i,
\qquad
\lambda_iF_i=c.
\tag{W26}
$$

在两次事件之间，内禀相位基准按离散相位参数平移

$$
u_i(T+\Delta T)=e^{-i\omega_i\Delta T}u_i(T).
\tag{W27}
$$

不引入连续波动方程或空间差分。相位周期条件按相位增量读作

$$
k_iL_i^\text{固有}=2\pi,
\qquad
e^{ik_iL_i^\text{固有}}=1.
\tag{W28}
$$

该条件不要求 $r+\lambda_i\in\mathcal R$（$\mathcal R$ 对加法不封闭）。

若仅为与主模型算符层对照，引入连续插值变量 $r\in\mathbb R$ 与形式算符

$$
\hat k_i^{(\mathrm{int})}:=-i\partial_r,
\qquad
[\hat L,\hat k_i^{(\mathrm{int})}]=i,
\qquad
\left[\hat L,\frac{c}{2\pi}\hat k_i^{(\mathrm{int})}\right]=\frac{ic}{2\pi}.
\tag{W29}
$$

(W29) 只是连续插值形式下的对照，不是离散 $\mathcal R$ 上概率幅波的字面算符等式。主模型规定一写的是 $[\hat L_e,\hat F_v]=ic$，而能量刻度写为 $E_v=hF_v$；在连续插值对照中自然出现因子 $ic/(2\pi)$，两者相差 $2\pi$ 约定。本文不修改规定一，也不把 (W29) 当作对规定一的推导；该 $2\pi$ 因子作为波方案与算符层的接口待推项 W2 保留（对应《数学完整构造》§8 第 1 条已有的约定问题）。

### [构造] 3.6 波函数的约束—更新方程（构造）

本小节把 (W4)、(W10)、(W17) 汇总为离散波函数的约束方程与更新方程；它是对既有规则的重写，不新增概率规则或相位动力学。

**连接分量的约束方程。** 对事件前可动用余额 $B_i=\widetilde R_i^{(-)}>0$ 与当前长度像 $D:=\mathcal R_\mathrm{live}$，定义连接分支在目标标签 $t$ 上的分量

$$
\psi_{i,t}(B_i,D)
:=\langle \text{连},t|\Pi_\text{连}|\Psi_i\rangle
=\sqrt{q_{i,\text{连}}}\,g_{i\to t}e^{i\phi_{i\to t}}\,
\mathbf 1_{\{t\in\mathcal E_i^\mathrm{c}(D)\}},
\tag{W30}
$$

其中 $|g_{i\to t}|^2=\mu_{i\to t}$。同一长度像 $r$ 上保留目标标签纤维：

$$
\boldsymbol\psi_{i,\text{连}}(r;B_i,D)
=\bigl(\psi_{i,t}(B_i,D)\bigr)_{t:r_t=r}.
\tag{W31}
$$

对应纤维权重为

$$
\varrho_{i,\text{连}}(r;B_i,D)
=\sum_{t:r_t=r}|\psi_{i,t}(B_i,D)|^2
=q_{i,\text{连}}
\sum_{\substack{t\in\mathcal E_i^\mathrm{c}(D)\\t:r_t=r}}
\mu_{i\to t}.
\tag{W32}
$$

成功连接的投影读出为

$$
\psi_{i,t}^\mathrm{succ}(B_i,D)
=\mathbf 1_{\{t\in\mathcal E_i^\circ(\mathcal R_\mathrm{live},B_i)\}}\,
\psi_{i,t}(B_i,D).
\tag{W33}
$$

由此，连接分支对余额与长度像的直接依赖是：候选支撑由 $D$ 与 $L_i=c/n_i$ 决定，可行投影由 $B_i$ 经 $r_{i,\mathrm{bud}}(B_i)=hc/B_i$ 决定；产出与增殖操作本身不直接进入 (W30)–(W33)，只通过改变 $B_i$ 或 $D$ 间接影响后续事件步。

**离散更新方程。** 记节点 $i$ 第 $n$ 次自身事件的结果为 $\omega^{(n)}$，$\mathcal U_{\omega,\lambda}$ 为定义 20 与定义 21 的合成，则

$$
q_i^{(n+1)}
=\mathcal U_{\omega^{(n)},\lambda}\bigl(q_i^{(n)}\bigr).
\tag{W34}
$$

若在该步中 $D$、$\mu$ 与所选相位规范不变，连接分量按 $q_{i,\text{连}}$ 缩放：

$$
\psi_{i,t}^{(n+1)}
=e^{i\Delta\phi_{i\to t}^{(n)}}
\sqrt{\frac{q_{i,\text{连}}^{(n+1)}}{q_{i,\text{连}}^{(n)}}}\,
\psi_{i,t}^{(n)}.
\tag{W35}
$$

若 $D$ 或 $B_i$ 改变，则按 (W30) 以新的支撑与阈值重新构造连接分量。记 $B_i^{(n)}$ 为节点 $i$ 第 $n$ 次自身事件前的可动用余额，$I_i^{(n)}$ 为两次自身事件之间收到的收入，则

$$
B_i^{(n+1)}
=B_i^{(n)}
+\Delta_i^{\mathrm{op},(n)}
-E_i
+I_i^{(n)},
\qquad
D^{(n+1)}
=\left\{
\frac{c}{F_v}:v\in V_\mathrm{live}^{(n+1)}
\right\}.
\tag{W36}
$$

按 R1 删点的节点退出 $V_\mathrm{live}$ 与 $D$，其波函数支撑随之删除。

**平均场振幅方程与定态方程。** 在固定 $\theta_i=\theta_i(B_i)$、$\chi_i=\chi_i(B_i,D)$，并取 $\delta_i=0$、$\lambda=0$ 的条件下，由主模型命题 4 与 (W34) 的平均场连续极限得（$\tau=n\varepsilon$，$c_{i,\text{增}}:=\sqrt{q_{i,\text{增}}}$，$c_{i,\text{连}}:=\sqrt{q_{i,\text{连}}}$）

$$
\begin{aligned}
\frac{dc_{i,\text{增}}}{d\tau}
&=\frac12 c_{i,\text{增}}
\left(\theta_i-c_{i,\text{增}}^2-\chi_i c_{i,\text{连}}^2\right),\\
\frac{dc_{i,\text{连}}}{d\tau}
&=\frac12 c_{i,\text{连}}
\left(\chi_i-c_{i,\text{连}}^2-\theta_i c_{i,\text{增}}^2\right),
\qquad
c_{i,\text{产}}^2=1-c_{i,\text{增}}^2-c_{i,\text{连}}^2.
\end{aligned}
\tag{W37}
$$

该式是条件固定下的平均场连续极限，不是新的离散主规则。对应定态方程为

$$
c_{i,\text{增}}^2+\chi_i c_{i,\text{连}}^2=\theta_i,
\qquad
c_{i,\text{连}}^2+\theta_i c_{i,\text{增}}^2=\chi_i,
\tag{W38}
$$

其内部解为

$$
q_{i,\text{连}}^{*}
=\frac{\chi_i-\theta_i^2}{1-\theta_i\chi_i},
\qquad
q_{i,\text{增}}^{*}
=\frac{\theta_i-\chi_i^2}{1-\theta_i\chi_i},
\qquad
q_{i,\text{产}}^{*}=1-q_{i,\text{增}}^{*}-q_{i,\text{连}}^{*},
\tag{W39}
$$

边界情形按主模型命题 4 截断。其中

$$
\theta_i(B_i)
=\sum_{f=F_i+1}^{F_i+K_i(B_i)}\rho_i(f),
\qquad
\chi_i(B_i,D)
=\sum_{t\in\mathcal E_i^\circ(\mathcal R_\mathrm{live},B_i)}\mu_{i\to t}.
\tag{W40}
$$

因此 $B_i$ 直接进入 $\theta_i$ 与 $\chi_i$，$D$ 直接进入 $\chi_i$；$q_{i,\text{产}}$ 的本次事件概率不直接依赖 $B_i$ 与 $D$。相位分层为：产出按 (W12)、增殖按 (W16) 只含内禀时间相位；连接按 (W18) 含 $(r_t,T)$ 相位，固定 $r_t$ 仍按连接模式频率随时间转动。$\phi_{i\to t}$ 的独立动力学不由 (W30)–(W40) 给出，仍属待推项 W6。

### [构造] 3.7 多体波函数的三类拓扑方程（构造）

本小节把单节点波态 (W4) 与约束—更新方程 (W30)–(W40) 推广到多节点开放系统。按当前有向图 $G=(V,E)$ 的强连通分量结构，多体拓扑归为三类：无环连接型（含无边退化）、闭环型、混合型。

记节点集 $V=\{1,\dots,N\}$，当前长度像 $D=\mathcal R_\mathrm{live}$，各节点事件前可动用余额 $B_i=\widetilde R_i^{(-)}$。节点 $i$ 的结果空间与局域波函数仍取 (W3)–(W5)；多体结果空间为乘积空间

$$
\Omega_G(D):=\prod_{i\in V}\Omega_i(D),\qquad
\boldsymbol\omega=(\omega_1,\dots,\omega_N).
\tag{W41}
$$

多体势波函数定义为

$$
\Psi_G(\boldsymbol\omega;B,D),
\qquad
\sum_{\boldsymbol\omega\in\Omega_G(D)}
\left|\Psi_G(\boldsymbol\omega;B,D)\right|^2=1.
\tag{W42}
$$

全局一步按调度核选择一个节点执行事件，其余节点待命；节点 $i$ 被执行且结果为 $\omega_i$ 的一步概率为

$$
P(\omega_i\text{ 在节点 }i)
=
\kappa_\mathrm{sch}(i\mid\xi)\,
\left|\psi_i(\omega_i;B_i,D)\right|^2.
\tag{W43}
$$

因此 $\Psi_G$ 是各节点下一操作势幅的组合量，不表示所有节点同时执行操作。不同节点事件的真正联合路径幅须按全局调度顺序与局部更新逐层合成。

#### 3.7.1 无环连接型

图 $G$ 为 DAG（开放链、树、一般无环有向图，无边为其退化情形），存在拓扑序 $v_1\prec\cdots\prec v_N$。在固定当前完整状态 $\xi$ 时，多体势幅按拓扑序作条件乘积：

$$
\Psi_G^\mathrm{acyc}
(\omega_{v_1},\dots,\omega_{v_N}\mid\xi)
=
\prod_{r=1}^{N}
\psi_{v_r}
\bigl(\omega_{v_r};B_{v_r},D,\xi_{<r}\bigr),
\tag{W44}
$$

其中 $\xi_{<r}$ 为拓扑序中位于 $v_r$ 之前的祖先数据（父节点增殖偏离量、边参数、余额等）。把固定图数据并入参数后，可简写为

$$
\Psi_G^\mathrm{acyc}(\boldsymbol\omega)
=
\prod_{i\in V}\psi_i(\omega_i;B_i,D).
\tag{W45}
$$

前向边 $i\to j$ 只作单向参数传递：

$$
F_j=k_\mathrm{dev}=f-F_i,\qquad
L_{i\to j}^\mathrm{fwd}=\frac{c}{F_j}=\frac{c}{k_\mathrm{dev}},
\tag{W46}
$$

并取内禀时间相位读出 (W16)。单向连接边 $i\to t$ 只进入源节点 $i$ 的连接分量 (W17)，成功后更新

$$
B_i\longmapsto B_i-E_t,\qquad
B_t\longmapsto B_t+E_t,
\tag{W47}
$$

目标节点 $t$ 的后续局域波函数以新的 $B_t$ 重构，但不存在 $t\to i$ 的闭合反馈项。沿路径只有 R2 乘积传递

$$
\mathcal T_P=\prod_{e\in P}t_e,\qquad
|\mathcal T_P|^2=\prod_{e\in P}r_e,
\tag{W48}
$$

不存在闭环和乐约束 $\prod_{e\in C}t_e=1$。若各连通分支之间既不共享候选目标、也不共享阈值与余额通道，则多体波函数进一步分解为

$$
\Psi_G=\bigotimes_{\alpha}\Psi_{G_\alpha}.
\tag{W49}
$$

若不同节点仍共享同一长度像 $D$，则只能写成条件乘积 (W45)，不能据此断言它们完全独立。

#### 3.7.2 闭环型

纯闭环型指图由闭环强连通块构成，或由多个互不耦合的闭环块直积构成。对闭环块 $C$ 取切口边 $e_*=(v_m\to v_1)$，记

$$
C^\circ=C\setminus\{e_*\},
$$

切开后的开放链波函数为

$$
\Psi_{C^\circ}^\mathrm{open}
(\boldsymbol\omega_C\mid\xi_\partial)
=
\prod_{i\in C}
\psi_i(\omega_i;B_i,D),
\tag{W50}
$$

其中 $\xi_\partial$ 是切口处需要匹配的边界数据，包括余额、传递权重、相位与节点状态参数。闭环和乐因子定义为

$$
\mathcal H_C
=
\prod_{e\in C}\left(t_e e^{i\Theta_e}\right),
\qquad
|\mathcal H_C|^2=\Omega_C=\prod_{e\in C}r_e,
\tag{W51}
$$

候选相位和乐为

$$
\Phi_C(\nu)
=
\sum_{e\in C}\phi_e(\nu)
=
2\pi\nu\sum_{e\in C}\frac{1}{F_e}
\pmod{2\pi}.
\tag{W52}
$$

闭环块波函数用切开—闭合算符写成

$$
\Psi_C^\mathrm{loop}
=
\mathcal N_C^{-1}\,
\operatorname{Close}_{C}\!
\left[
\Psi_{C^\circ}^\mathrm{open}\,
\mathcal H_C
\right].
\tag{W53}
$$

闭合条件包括：拓扑闭合（路径末端返回起点）；R2 传递闭合（沿闭路的传递因子按 $\mathcal H_C$ 合成）；余额闭合（沿闭路支付与收入相容）；状态反馈（闭路内节点更新后的 $q_i,B_i$ 进入后续事件步的局域波函数）；以及候选相位和乐按 (W52) 保留。平稳闭环块还要求边界状态自洽：

$$
\xi_\partial^\mathrm{out}=\xi_\partial^\mathrm{in}.
\tag{W54}
$$

非平稳情形不要求瞬时闭合。记切口边界扰动 $u_n:=\delta\xi_\partial(n)$；若固定全部边界初值并把环内其余状态作为隐藏块消去，闭环反馈可写成边界变量的 Volterra 方程：

$$
u_{n+1}
=
\sum_{m=0}^{n}
\mathcal K_C(n,m)\,u_{n-m}
+
\eta_n,
\qquad
\mathcal K_C(n,m)=0\ (m>n),
\tag{W55}
$$

其中 $\mathcal K_C(n,m)$ 为闭环记忆核，$\eta_n$ 为包含隐藏块初态记忆与外源项的驱动项。下面由闭环局域更新给出核的第一性消元形式。

沿切口处参考轨线对闭环一步更新作一阶展开，将边界扰动与环内其余状态分别记为 $u_n$ 与 $v_n$：

$$
u_{n+1}=A_nu_n+B_nv_n+f_n,
\qquad
v_{n+1}=C_nu_n+D_nv_n+g_n.
\tag{W56}
$$

其中 $A_n$ 是边界自身的一步响应，$B_n$ 是环内状态对边界的反馈，$C_n$ 是边界对环内状态的驱动，$D_n$ 是切开后环内块的一步传播与保持；这些块由局域更新方程、R2 传递因子、余额收支与闭路相位因子分块组装，不引入外部记忆核或外部浴参数。迭代隐藏块：

$$
v_n=
D_{n-1}\cdots D_0v_0+
\sum_{j=0}^{n-1}
D_{n-1}\cdots D_{j+1}
\bigl(C_ju_j+g_j\bigr).
\tag{W57}
$$

代回第一式：

$$
u_{n+1}
=
A_nu_n+
\sum_{j=0}^{n-1}
B_nD_{n-1}\cdots D_{j+1}C_j\,u_j
+
\eta_n,
\tag{W58}
$$

其中

$$
\eta_n=
f_n+
B_nD_{n-1}\cdots D_0v_0+
\sum_{j=0}^{n-1}
B_nD_{n-1}\cdots D_{j+1}g_j.
\tag{W59}
$$

按延迟 $m=n-j$ 重排，闭环记忆核为

$$
\mathcal K_C(n,0)=A_n,
\qquad
\mathcal K_C(n,m)=
B_nD_{n-1}\cdots D_{n-m+1}C_{n-m}
\quad(1\le m\le n).
\tag{W60}
$$

时间平移不变时，

$$
\mathcal K_C(0)=A,
\qquad
\mathcal K_C(m)=BD^{m-1}C\quad(m\ge1),
\qquad
\widehat{\mathcal K}_C(z)=A+B(zI-D)^{-1}C.
\tag{W61}
$$

因此 $\mathcal K_C$ 不是外置核，而是闭环反馈“边界—环内—边界”分块消元与逐事件累计的内生结果；R2 乘积传递进入 $B_n,C_n,D_n$ 的权重，闭环和乐与相位因子进入相应传递块。结构上还须区分三类情形：(i) 若切开后环内块无保持项且无内部子环，则 $D_n$ 幂零，核只有有限支撑，闭环仍通过延迟反馈形成递归；(ii) 若存在倾向更新、遗忘或内部子环，则 $D_n$ 一般有非零谱半径；但这只是核出现无限长尾的必要非充分条件，还须相应隐藏模对输入 $C_n$ 可达且经输出 $B_n$ 可观（§3.11.2 在平滑胞腔均值映射中给出 $1\in\sigma(D_n)$ 而 $B_nD_n^{m-1}C_n=0$ 的精确消光例，见 (W97)），满足可达可观且时间平移不变、可对角化时核写成多指数和；(iii) 正实性不由“成环”自动给出，尚需内部块耗散性与互易耦合条件。连续时间线性对应中，取 $D=-S$、$C=B^{\mathsf T}$、$S=S^{\mathsf T}\succeq0$，才有

$$
\Phi(t)=Be^{-St}B^{\mathsf T},
\qquad
\operatorname{Re}\widehat\Phi(i\omega)
=
BS(S^2+\omega^2I)^{-1}B^{\mathsf T}\succeq0,
\tag{W62}
$$

此式只作标准数学物理对照，不把 CQM 传递块直接等同于该线性浴模型；$\operatorname{Close}_C$ 的完整严格定义、$A_n,B_n,C_n,D_n$ 由节点弦局域规则的逐项显式识别以及正实性条件仍属待推项 W10。§3.11 由定义 12–21、命题 5 与 R2 显式识别平滑胞腔与固定结果分支下的 $A_n,B_n,C_n,D_n$ 一阶形式，并给出边—态交织、有限 Hankel 判据、平滑胞腔消光与残余边界；跨阈值与非线性部分的残余接口仍归 W10，并与 W9 的统计闭合边界相接。若固定全部当前状态 $\xi$，单步势幅仍可条件写成 (W45)；闭环耦合体现在边界闭合、历史幅的不可分解性与后续状态反馈，不额外增加瞬时相干和项。

#### 3.7.3 混合型

一般图按强连通分量分解：

$$
\mathcal C(G)=\{C_1,\dots,C_M\},
$$

压缩各分量得到压缩图

$$
G_\mathrm{cond}=(\{C_\alpha\},E_\mathrm{cond}),
$$

其必为 DAG。混合型的多体势幅按拓扑序作块状条件乘积：

$$
\Psi_G^\mathrm{mixed}
(\boldsymbol\omega\mid\xi)
=
\prod_{\alpha\in\operatorname{Topo}(G_\mathrm{cond})}
\Psi_{C_\alpha}
\bigl(\boldsymbol\omega_{C_\alpha}\mid\xi_{<\alpha},D\bigr),
\tag{W63}
$$

其中各块取

$$
\Psi_{C_\alpha}
=
\begin{cases}
\psi_i, & C_\alpha=\{i\}\ \text{且无自环},\\
\Psi_{C_\alpha}^\mathrm{loop}, & C_\alpha\ \text{含闭环}.
\end{cases}
\tag{W64}
$$

块间边只能单向：若两个强连通分量之间存在双向路径，它们将合并为同一强连通分量。因此闭环块与开链块之间只有单向输入输出；反馈只在各闭环块内部。完全分离的连通分支在最外层取张量积。该块状分解的严格性、闭环块与开链块接口的统一证成，以及 $\operatorname{Close}_C$ 的严格定义，仍列为待推项 W10。

### [构造] 3.8 闭环谱行列式、统一衰减与内部共振（构造）

本小节把闭环相位因子整理为内部谱行列式与原始闭路乘积。它只建立闭环动力学谱结构，不改变 (W10) 的单步事件概率测度，也不承担算术 \(\zeta\)、显式公式或零点谱接口。

取原始有向闭环 $C$（不是较短闭环的重复），记

$$
\ell_C:=\sum_{e\in C}L_e
=c\sum_{e\in C}\frac1{F_e},
\qquad
L_e=\frac{c}{F_e}.
\tag{W65}
$$

把与谱参数无关的 R2 边相位、端点相位与目标相位常项并入 $\chi_e^{(0)}$，定义闭环传递幅

$$
\mathcal H_C(k)
=
\left(\prod_{e\in C}\sqrt{r_e}\,e^{i\chi_e^{(0)}}\right)
\exp\!\left(i k\ell_C\right).
\tag{W66}
$$

当取实模式 $k=k_\nu=2\pi\nu/c$ 时，

$$
\arg\mathcal H_C(k_\nu)
=
\sum_{e\in C}\chi_e^{(0)}
+
2\pi\nu\sum_{e\in C}\frac1{F_e}
\pmod{2\pi},
\tag{W67}
$$

其中空间相位部分与 (W24) 一致。单闭环相位闭合条件为

$$
\mathcal H_C(k)=1,
\tag{W68}
$$

一般复谱参数下写成谱方程

$$
1-\mathcal H_C(k)=0.
\tag{W69}
$$

若 $\prod_{e\in C}r_e<1$，实 $k$ 上一般没有严格闭合模，方程的零点进入复 $k$ 平面并对应衰减／共振；因此“离散相位量子化”与“稳定闭合模”不是同一件事，后者还要求幅度闭合条件。

对一般有限有向图，记有向边集为 $\vec E$，$e=(i\to j)$ 的权为

$$
w_e(s):=\sqrt{r_e}\,e^{i\chi_e^{(0)}}e^{-sL_e},
\qquad s=-ik.
\tag{W70}
$$

定义边转移矩阵 $\mathbb B(s)$：

$$
\mathbb B(s)_{e',e}
=
\mathbf 1_{\{\mathrm{head}(e)=\mathrm{tail}(e')\}}\,
\mathbf 1_{\{e'\ne\bar e\}}\,
w_{e'}(s),
\tag{W71}
$$

其中 $\bar e$ 为反向边（若存在）；无反向边时第二个示性函数取 $1$。有限图上闭环谱由

$$
D_G(s):=\det\!\left(I-\mathbb B(s)\right)=0
\tag{W72}
$$

给出。其原始闭路乘积形式为闭路谱行列式的倒数

$$
\zeta_\mathrm{cyc}(s)
:=
\det\!\left(I-\mathbb B(s)\right)^{-1}
=
\prod_{C\in\mathcal P_\mathrm{prim}}
\left(1-\mathcal H_C(s)\right)^{-1},
\tag{W73}
$$

其中 $\mathcal H_C(s)$ 为 (W66) 取 $k=is$ 后的解析延续，$\mathcal P_\mathrm{prim}$ 为原始闭环集合。收敛域内等价地对数展开为

$$
-\log\det\!\left(I-\mathbb B(s)\right)
=
\sum_{m\ge1}\frac1m\operatorname{tr}\mathbb B(s)^m
=
\sum_{C\in\mathcal P_\mathrm{prim}}
\sum_{k\ge1}\frac1k\mathcal H_C(s)^k.
\tag{W74}
$$

这里原始闭路扮演周期轨道理论中的素周期轨道角色：原始闭路为素元，重复闭路为幂次，乘积给出形式 Euler 乘积结构。其零点／极点对应内部闭路谱或共振；对谱行列式作围道积分得到的“原始闭路求和 ↔ 谱零点求和”只是有限图谱行列式的迹恒等式，与算术显式公式无关。复合闭环满足

$$
\ell_{C_1C_2}=\ell_{C_1}+\ell_{C_2},
\qquad
\mathcal H_{C_1C_2}(s)=\mathcal H_{C_1}(s)\mathcal H_{C_2}(s),
\tag{W75}
$$

故路径长度与传递幅都按复合相加／相乘，原始闭环自动成为自由交换幺半群的不可约生成元；这是周期轨道意义的素元分解，不是算术素数分解。

若只讨论内部单变量谱，可把每个原始闭路的衰减—长度比显式化：

$$
\mathcal H_C(s)
=
\exp\!\left[-(\sigma_C+s)\ell_C+i\chi_C^{(0)}\right],
\qquad
\sigma_C:=-\frac{1}{2\ell_C}\sum_{e\in C}\ln r_e.
\tag{W76}
$$

若要把闭路谱化成单一复变量的内部形式，可要求 $\sigma_C$ 对所有原始闭环为同一常数 $\sigma$、净常数相位 $\chi_C^{(0)}\equiv0\pmod{2\pi}$ 并使长度项作为唯一谱变量；这些只是内部谱参数化条件，不涉及算术素数分档、$\zeta_{\mathcal M}$ 或 Riemann $\zeta$。

进一步，把 $\sigma_C=\sigma$ 与零净和乐写成边权条件。对所有有向闭环成立 $\sigma_C=\sigma$，等价于存在顶点势 $\beta_v$ 使

$$
\ln r_e+2\sigma L_e
=\beta_{\operatorname{head}(e)}-\beta_{\operatorname{tail}(e)}.
\tag{W77}
$$

对所有有向闭环成立 $\sum_{e\in C}\chi_e^{(0)}\equiv0\pmod{2\pi}$，等价于存在顶点相位势 $\gamma_v$ 使

$$
\chi_e^{(0)}
\equiv
\gamma_{\operatorname{head}(e)}-\gamma_{\operatorname{tail}(e)}
\pmod{2\pi}.
\tag{W78}
$$

两式成立时，顶点因子沿闭环望远镜消去，边权化为

$$
w_e(s)
=
e^{(\beta_{\operatorname{head}(e)}-\beta_{\operatorname{tail}(e)})/2}
e^{i(\gamma_{\operatorname{head}(e)}-\gamma_{\operatorname{tail}(e)})}
e^{-(\sigma+s)L_e},
$$

原始闭环传递幅只剩长度项

$$
\mathcal H_C(s)=e^{-(\sigma+s)\ell_C},
\qquad
\zeta_\mathrm{cyc}(s)
=
\prod_{C\in\mathcal P_\mathrm{prim}}
\left(1-e^{-(\sigma+s)\ell_C}\right)^{-1}.
\tag{W79}
$$

这说明：衰减率与常数相位若不能化为“统一线性衰减＋顶点规范势”，闭路谱就带逐闭路权重与相位扭曲，不能按单一复变量读取。取实模式 $k=k_\nu$ 时，单闭环忽略常数相位只给 $\nu\sum_{e\in C}1/F_e\in\mathbb Z$，得到有理频率格点；它不产生素数分布或算术零点谱。闭环相位动力学、边驻留时间与分支干涉规则属待推项 W11，当前不改 (W10) 概率。

**与算术 $\zeta$ 的外部对照条件（不进入本方案主线）**：若另行尝试把 (W73)–(W79) 与算术 $\zeta$ 逐因子对照，至少还需同时满足：$\sigma_C$ 对所有原始闭环为同一常数 $\sigma$、净常数相位 $\chi_C^{(0)}\equiv0\pmod{2\pi}$、长度与对数素生成元满足 $\ln q_C=\ell_C$（至多差统一尺度），并由原始闭环计数给出相应素数分档计数；此外还须补原始闭环长度多重集与 $\{\ln q_p\}$ 的严格对应、解析延拓与函数方程。以上条件均未证明，保留为外部接口条件（W12）；即使形式条件成立，也只是动力系统闭路谱，不是已证的算术 $\zeta$ 或显式公式零点谱，也不进入⑤新形式 $F$ 的判据。

上述统一化条件 (W76)–(W79) 只服务于内部闭路谱的单变量写法，不承担与算术 $\zeta$ 或显式公式右端零点谱的对应。若以后单独研究该外部接口，应作为非本方案主线的独立问题处理，不进入差异动力学五步链。

### [构造] 3.9 闭环记忆核与边转移谱的严格对接（构造）

§3.7.2 的边界记忆核 (W60)–(W61) 与 §3.8 的边转移行列式 (W71)–(W73) 目前分别从切口消元和边传递写出。本小节建立两者的精确代数对接：先给一般分块恒等式，再在单闭环上给出显式闭合核与回路 Zeta 的同一性，最后列出一般图对接的条件。

时间平移不变时，把切口后的闭环一步线性化写成块矩阵

$$
M_C(s)=
\begin{pmatrix}
A(s)&B(s)\\
C(s)&D(s)
\end{pmatrix},
\qquad
\widehat{\mathcal K}_C(\lambda)
=A(s)+B(s)\bigl(\lambda I-D(s)\bigr)^{-1}C(s).
\tag{W80}
$$

这里 $\widehat{\mathcal K}_C(\lambda)$ 即 (W61) 的边界记忆核生成函数，只是把形式变量写成 $\lambda$。对 $\lambda\notin\sigma(D(s))$，由 Schur 补恒等式得到

$$
\det\bigl(\lambda I-M_C(s)\bigr)
=
\det\bigl(\lambda I-D(s)\bigr)
\det\!\left[\lambda I-\widehat{\mathcal K}_C(\lambda)\right].
\tag{W81}
$$

该式是有限维分块矩阵的恒等式，不要求正实性、随机性或稳定性。它说明：边界记忆核 $\widehat{\mathcal K}_C(\lambda)$ 的固定点方程与隐藏块谱共同组成完整闭环一步算子的谱；记忆核不是与闭环谱并列的外置对象。

对无紧随反向边的简单有向闭环 $C$（长度 $L\ge3$），按 (W71) 限制到该环，边转移算符为

$$
\bigl(T_C(s)\bigr)_{e',e}
=
\mathbf 1_{\{\operatorname{head}(e)=\operatorname{tail}(e')\}}
\mathbf 1_{\{e'\ne\bar e\}}
w_{e'}(s),
\tag{W82}
$$

其中 $w_e(s)$ 取 (W70)，且 $\mathcal H_C(s)=\prod_{e\in C}w_e(s)$。沿环乘满一圈给出

$$
T_C(s)^L=\mathcal H_C(s)I_L,
\qquad
\det\bigl(\lambda I_L-T_C(s)\bigr)=\lambda^L-\mathcal H_C(s),
\qquad
\det\bigl(I_L-T_C(s)\bigr)=1-\mathcal H_C(s).
\tag{W83}
$$

在切口节点处取边界态，令 $A=0$、隐藏块 $D$ 为长度 $L-1$ 的幂零链移位。由 (W60) 得

$$
\mathcal K_C(m)=
\begin{cases}
0, & 0\le m\le L-2,\\
\mathcal H_C(s), & m=L-1,\\
0, & m\ge L,
\end{cases}
\qquad
\widehat{\mathcal K}_C(\lambda)
=\mathcal H_C(s)\lambda^{-(L-1)}.
\tag{W84}
$$

于是边界核的固定点方程 $\lambda=\widehat{\mathcal K}_C(\lambda)$ 精确给出 $\lambda^L=\mathcal H_C(s)$，与 (W83) 的特征方程一致；取 $\lambda=1$ 即回到单闭环条件 $\mathcal H_C(s)=1$（(W68)）。因此单闭环中“反馈每次绕环累积 $\mathcal H_C$”与“边转移行列式 $1-\mathcal H_C$”是同一传输算符的两种读法，不是两套独立规则。

将每条边的步数记入形式变量 $z$（只计边步，不引入物理时间），令 $zT_C(s)$ 进入传输算符，则由 (W83) 有

$$
\det\bigl(I_L-zT_C(s)\bigr)=1-z^L\mathcal H_C(s),
\qquad
\bigl(I_L-zT_C(s)\bigr)^{-1}
=
\frac{\sum_{q=0}^{L-1}z^qT_C(s)^q}{1-z^L\mathcal H_C(s)},
\tag{W85}
$$

以及原始回路 Zeta 的单环形式

$$
\zeta_C(s,z)
:=\det\bigl(I_L-zT_C(s)\bigr)^{-1}
=
\sum_{q=0}^{\infty}z^{Lq}\mathcal H_C(s)^q.
$$

$q$ 只计绕环圈数；极点由 $z^L=\mathcal H_C(s)^{-1}$ 给出。取 $z=1$ 即回到 (W73) 的单原始回路因子 $(1-\mathcal H_C(s))^{-1}$；取 $\lambda$ 的 $\lambda^L=\mathcal H_C(s)$ 则给出一圈转移的本征模。

对一般闭环图，若把边转移矩阵 (W71) 按同一组切口分块写成 $A,B,C,D$，且 $1\notin\sigma(D(s))$，即存在分块排列使 $M_C(s)$ 与 $\mathbb B_C(s)$ 相同，则 (W81) 取 $\lambda=1$ 给出条件性恒等式

$$
\det\bigl(I-\mathbb B_C(s)\bigr)
=
\det\bigl(I-D(s)\bigr)
\det\bigl[I-\widehat{\mathcal K}_C(1)\bigr].
\tag{W86}
$$

(W86) 的成立依赖切口分块与边转移算符的同一化；在一般图的情形该同一化尚未逐项证明，列待推项 W13。§3.11 由定义 12–21、命题 5 与 R2 显式识别平滑胞腔内的节点状态分块 (W94)–(W96)，给出字面逐项同一化的三条结构障碍与精确反例 (W98)、平滑胞腔延迟核消光定理 (W97)，以及核同一成立的精确条件：四块交织充分条件 (W99)–(W100) 与有限 Hankel 充要判据 (W101)–(W102)。一般图上的无条件字面同一化不成立；残余的非线性与跨阈值接口仍归 W13/W10/W9。直接以边转移矩阵 $\mathbb B(s)$ 为对象、不预设状态空间分块等同的版本见 §3.10；该节给出任意有限图的端口核恒等式，但节点状态空间核与边空间核的一般同构仍归 W13。当前不改 (W10) 概率测度，也不声称一般闭环的 $\operatorname{Close}_C$ 或正实性已经闭合。

### [构造] 3.10 一般有限图的边空间端口核与多端口 Schur 恒等式（构造）

§3.9 的 (W86) 以状态空间分块 $M_C(s)$ 与边转移矩阵 $\mathbb B(s)$ 已按同一排列为前提。本小节不预设这一等同，直接在边空间对任意有限有向图选取端口边集，构造边空间切口记忆核，并给出它与回路 Zeta 的一般代数恒等式。该核与 §3.7.2 的节点状态空间核 $\widehat{\mathcal K}_C$ 是不同对象，分别记号为 $\widehat{\mathcal K}^\mathrm{e}_O$ 与 $\widehat{\mathcal K}_C$；二者的精确关系、字面同一化的反例与成立条件见 §3.11，残余仍归 W13。

取 (W71) 的边转移矩阵 $\mathbb B(s)$。选取端口边子集 $O\subseteq\vec E$（切口集合），记隐藏边集 $H:=\vec E\setminus O$。按 $O,H$ 重排行列，将 $\mathbb B(s)$ 分块为

$$
\mathbb B(s)=
\begin{pmatrix}
\mathbb B_{OO}(s) & \mathbb B_{OH}(s)\\
\mathbb B_{HO}(s) & \mathbb B_{HH}(s)
\end{pmatrix}.
\tag{W87}
$$

对 $\lambda\notin\sigma(\mathbb B_{HH}(s))$，定义边空间切口记忆核

$$
\widehat{\mathcal K}^\mathrm{e}_{O}(\lambda;s)
:=\mathbb B_{OO}(s)
+\mathbb B_{OH}(s)
\bigl(\lambda I_H-\mathbb B_{HH}(s)\bigr)^{-1}
\mathbb B_{HO}(s).
\tag{W88}
$$

对 $\lambda I_{\vec E}-\mathbb B(s)$ 按 $O,H$ 作 Schur 补，得到有限维代数恒等式

$$
\det\!\bigl(\lambda I_{\vec E}-\mathbb B(s)\bigr)
=
\det\!\bigl(\lambda I_H-\mathbb B_{HH}(s)\bigr)\,
\det\!\bigl[\lambda I_O-\widehat{\mathcal K}^\mathrm{e}_{O}(\lambda;s)\bigr].
\tag{W89}
$$

取 $\lambda=1$，当 $1\notin\sigma(\mathbb B_{HH}(s))$ 时有

$$
\det\!\bigl(I_{\vec E}-\mathbb B(s)\bigr)
=
\det\!\bigl(I_H-\mathbb B_{HH}(s)\bigr)\,
\det\!\bigl[I_O-\widehat{\mathcal K}^\mathrm{e}_{O}(1;s)\bigr].
\tag{W90}
$$

在 $|\lambda|>\rho(\mathbb B_{HH}(s))$ 的收敛域内展开预解式，定义端口返回权重

$$
\mathcal R_{O,m}(s)
:=\mathbb B_{OH}(s)\mathbb B_{HH}(s)^{m-1}\mathbb B_{HO}(s)
\quad(m\ge1),
$$

则有

$$
\widehat{\mathcal K}^\mathrm{e}_{O}(\lambda;s)
=
\mathbb B_{OO}(s)
+\sum_{m\ge1}\lambda^{-m}\mathcal R_{O,m}(s).
\tag{W91}
$$

$\mathcal R_{O,m}(s)$ 求和的是：从某条端口边出发，经过 $m$ 条隐藏边后抵达下一条端口边的全部允许路径的传递权乘积；抵达端口边的权 $w_{e'}$ 计入矩阵积，出发端口边自身的权不计入该段。

若 $O$ 与 (W71) 所允许的每一条有向闭环都相交（即 $O$ 是反馈边集），则隐藏边子图无有向闭环，$\mathbb B_{HH}(s)$ 幂零。此时预解式截断为有限和：

$$
\widehat{\mathcal K}^\mathrm{e}_{O}(\lambda;s)
=
\mathbb B_{OO}(s)
+\sum_{m=1}^{|H|}\lambda^{-m}\mathcal R_{O,m}(s),
\tag{W92}
$$

其中超过幂零指数的项取零；并且 $\det(I_H-\mathbb B_{HH}(s))=1$。于是回路 Zeta 精确化为端口核行列式：

$$
\det\!\bigl(I_{\vec E}-\mathbb B(s)\bigr)
=
\det\!\bigl[I_O-\widehat{\mathcal K}^\mathrm{e}_{O}(1;s)\bigr],
\qquad
\zeta_\mathrm{cyc}(s)
=
\det\!\bigl[I_O-\widehat{\mathcal K}^\mathrm{e}_{O}(1;s)\bigr]^{-1}.
\tag{W93}
$$

单闭环 $C$ 取 $O=\{e_*\}$ 时，$\mathbb B_{OO}=0$，隐藏边为其余 $L-1$ 条边，只有 $m=L-1$ 项非零，且 $\mathcal R_{O,L-1}=\prod_{e\in C}w_e(s)=\mathcal H_C(s)$，故 $\widehat{\mathcal K}^\mathrm{e}_{O}(\lambda;s)=\mathcal H_C(s)\lambda^{-(L-1)}$，与 (W84) 一致；此时 (W93) 回到 $\det(I-\mathbb B)=1-\mathcal H_C(s)$ 与单环 Zeta (W85)。多端口时，(W93) 把一般有限图的原始回路 Zeta 写成 $|O|\times|O|$ 端口核的行列式，端口核的矩阵元自动汇总所有穿过切口的原始闭环组合。

若把 (W80)–(W81) 中的 $M_C(s)$ 取为 $\mathbb B(s)$、其分块取为 (W87)，则 (W89)–(W90) 即 (W81) 与 (W86) 的边空间一般版本。但这只完成边空间内部的对接；节点状态空间 (W56)–(W61) 的 $A,B,C,D$ 是否能对任意图实现为 (W87) 的边分块，仍属待推项 W13。§3.11 进一步由局域规则显式识别平滑胞腔与固定结果分支下的 $A,B,C,D$ (W94)–(W96)，证明一般图上无条件字面逐项同一化不成立（反例 I/II 与消光定理 (W97)–(W98)），并给出四块交织充分条件 (W99)–(W100) 与有限 Hankel 充要判据 (W101)–(W102)；跨阈值、支撑跳变、R1 与非线性路径的残余接口仍归 W13/W10/W9，不把 W13 记为整体闭合。

### [条件命题] 3.11 节点状态核与边空间核：局域实现、精确判据与字面同一化的边界（构造）

本小节针对待推项 W13，不预设节点状态空间分块 (W56)–(W61) 与边空间分块 (W87) 逐坐标相同，也不修改 (W10) 的概率测度或主模型规则；除明确说明的标准数学工具外，不引入新的物理参数、概率规则或阈值。本小节给出四组结果与一条边界汇总：(1) 由主模型定义 12–21、命题 5 与 R2 在平滑胞腔及固定结果分支下显式识别 (W56) 的 $A,B,C,D$ 与 $J_{w\xi}$；(2) 给出节点状态核与边空间核字面逐项同一化的三条结构性障碍、精确反例与平滑胞腔延迟核消光定理，并精确化 §3.7.2 的谱半径分类；(3) 给出核同一严格成立的充分条件（四块交织）与充要条件（有限 Hankel 判据，项数界紧致），并给出最小实现的可达—可观模态筛除与任意幂等投影下的 Mori–Zwanzig Volterra 初滑移恒等式；(4) 给出边转移矩阵行列式到顶点约化矩阵的解析恒等式及其在自环与平行重边下的适用范围。以下矩阵约定行对应输出（下一步或下一端口）、列对应输入，与 (W71) 的 $\mathbb B_{e',e}$ 一致；记 $\operatorname{tail}(e)$、$\operatorname{head}(e)$ 分别为有向边 $e$ 的尾（源）与头（目标）。所证恒等式均为有限维代数恒等式或节点弦局域规则的直接推论，不把外部工具当作 CQM 物理结论。

#### 3.11.1 (W56) 的 $A,B,C,D$ 由局域规则的显式识别

对节点子集 $\partial\subset V$，取边界变量 $u_n=(\delta x_i)_{i\in\partial}$，节点状态坐标

$$
x_i=(B_i,q_{i,\text{增}},q_{i,\text{连}})^{\mathsf T},
\qquad
q_{i,\text{产}}=1-q_{i,\text{增}}-q_{i,\text{连}},
$$

隐藏节点集 $V_H:=V\setminus\partial$。单闭环切口时 $V_H$ 为切开后的非边界节点集合；若边界变量取边幅而非节点状态，则按 §3.11.3 的线性映射处理。下面把 (W56) 的 $A,B,C,D$ 理解为全局期望更新 Jacobian 按 $(\partial,V_H)$ 分块后的四块。

**平滑胞腔条件（纯数学条件，不新增物理规则）**：沿参考轨线在考察窗口内，各节点 $i$ 的以下量局部恒定：$K_i(B_i)$（从而增殖成功频带上界与 $\theta_i$ 不变）；候选集 $\mathcal E_i^\mathrm{c}$ 与可行集 $\mathcal E_i^\circ$（从而固定 $\mu_{i\to t}$ 下的 $\theta_i,\chi_i,\mathcal C_i,\mathcal E_i$ 不变）；局部目标选择核 $\mu_{i\to t}$（$\partial\mu_{i\to t}/\partial B=0$）；$\delta_i=\operatorname{sgn}(P_i-E_i)$ 的符号；存活节点集与图拓扑（无 R1 删点，无增殖新增节点或连接新增回边改变 $\mathcal R_\mathrm{live}$ 与 $D$）；以及调度权重 $\kappa_i$（全局层调度核在局部取常数，$\sum_i\kappa_i=1$）。若 $\kappa_\mathrm{sch}$ 随状态变化，须另加 $\partial\kappa_\mathrm{sch}/\partial\xi$ 项，本文不展开。这里只研究光滑分段内的一阶变分，不声称跨胞腔的阈值跳跃已被一阶导数捕捉。记

$$
\mathcal C_i:=\sum_{k=1}^{K_i(B_i)}\rho_i(F_i+k)\,hk,
\qquad
\mathcal E_i:=\sum_{t\in\mathcal E_i^\circ(\mathcal R_\mathrm{live},B_i)}\mu_{i\to t}E_t,
\qquad
\tilde\mu_{i\to t}:=\mu_{i\to t}\mathbf 1_{\{t\in\mathcal E_i^\circ\}}.
$$

令 $\Phi_j$ 为仅节点 $j$ 被调度执行一次事件时的状态更新映射（未执行节点与仅收收入的目标节点，其 $q$ 不变），全局单层期望更新为 $\bar\Phi(x)=\sum_{j\in V}\kappa_j\Phi_j(x)$。由定义 12、19–21 与命题 5（平滑胞腔内 $\theta_i,\chi_i,\delta_i$ 为常数）：

- 当节点 $i$ 被调度，$\bar B_i'=B_i-E_i+q_{i,\text{产}}P_i-q_{i,\text{增}}\mathcal C_i-q_{i,\text{连}}\mathcal E_i$，故

$$
\frac{\partial\bar B_i'}{\partial B_i}=1,\qquad
\frac{\partial\bar B_i'}{\partial q_{i,\text{增}}}=-(P_i+\mathcal C_i),\qquad
\frac{\partial\bar B_i'}{\partial q_{i,\text{连}}}=-(P_i+\mathcal E_i).
$$

- 对 $t\ne i$，$\bar B_t'=B_t+q_{i,\text{连}}\tilde\mu_{i\to t}E_t$，故 $\partial\bar B_t'/\partial q_{i,\text{连}}=\tilde\mu_{i\to t}E_t$；未执行节点与目标节点的 $q$ 不变。

倾向分支的 $2\times2$ Jacobian 如下。以 $q_z:=q_{i,\text{增}}$、$q_c:=q_{i,\text{连}}$、$q_p:=1-q_z-q_c$、$e_\varepsilon:=1-\varepsilon$、$s_q:=q_z+q_c$。五类结果 $\omega$ 的未遗忘更新 $(y_{z,\omega},y_{c,\omega})$ 及导数四元组 $(\partial_{q_z}y_z,\partial_{q_c}y_z,\partial_{q_z}y_c,\partial_{q_c}y_c)$ 为：

| 结果分支 $\omega$ | 概率 $p_{i,\omega}$ | 未遗忘更新 $(y_{z,\omega},y_{c,\omega})$ | 导数四元组 |
|:---|:---|:---|:---|
| 增成 | $q_z\theta_i$ | $(e_\varepsilon q_z+\varepsilon,\ e_\varepsilon q_c)$ | $(e_\varepsilon,0,0,e_\varepsilon)$ |
| 增败 | $q_z(1-\theta_i)$ | $(e_\varepsilon q_z,\ q_c)$ | $(e_\varepsilon,0,0,1)$ |
| 连成 | $q_c\chi_i$ | $(e_\varepsilon q_z,\ e_\varepsilon q_c+\varepsilon)$ | $(e_\varepsilon,0,0,e_\varepsilon)$ |
| 连败 | $q_c(1-\chi_i)$ | $(q_z,\ e_\varepsilon q_c)$ | $(1,0,0,e_\varepsilon)$ |
| 产，$\delta_i=+1$ | $q_p$ | $(e_\varepsilon q_z,\ e_\varepsilon q_c)$ | $(e_\varepsilon,0,0,e_\varepsilon)$ |
| 产，$\delta_i=0$ | $q_p$ | $(q_z,\ q_c)$ | $(1,0,0,1)$ |
| 产，$\delta_i=-1$ | $q_p$ | $(q_z+\varepsilon q_p q_z/s_q,\ q_c+\varepsilon q_p q_c/s_q)$ | $(e_\varepsilon+\varepsilon q_c/s_q^2,\ -\varepsilon q_z/s_q^2,\ -\varepsilon q_c/s_q^2,\ e_\varepsilon+\varepsilon q_z/s_q^2)$ |

当 $\delta_i=-1$ 且 $s_q=0$ 时按定义 20 不执行零分母重分配，取 $q'=q$，故未遗忘更新为 $(q_z,q_c)$、导数四元组为 $(1,0,0,1)$。遗忘项按定义 21 在每步更新末施加，使 $q_r'=(1-\lambda)y_r+\lambda/3$，故倾向 Jacobian 多乘因子 $(1-\lambda)$，即

$$
J_i^{qq}
=(1-\lambda)\left[\sum_\omega p_{i,\omega}J_\omega
+\sum_\omega \mathbf y_\omega\bigl(\nabla_q p_{i,\omega}\bigr)^{\mathsf T}\right],
\qquad
\mathbf y_\omega:=\binom{y_{z,\omega}}{y_{c,\omega}},
\tag{W95}
$$

其中 $J_\omega$ 的第 $1,2$ 行分别为 $(\partial_{q_z}y_{z,\omega},\partial_{q_c}y_{z,\omega})$ 与 $(\partial_{q_z}y_{c,\omega},\partial_{q_c}y_{c,\omega})$，$\nabla_q p_{i,\omega}:=(\partial_{q_z}p_{i,\omega},\partial_{q_c}p_{i,\omega})^{\mathsf T}$。五类概率对 $(q_z,q_c)$ 的梯度依次为 $(-1,-1)$、$(\theta_i,0)$、$(1-\theta_i,0)$、$(0,\chi_i)$、$(0,1-\chi_i)$（分支顺序同表）。

将节点 $i$ 被调度时的局域一步 Jacobian 记为 $M^{(i)}$：其第 $i$ 节点行取上述 $B_i'$ 与 $q_i'$ 的偏导，目标 $t\ne i$ 的 $B_t'$ 行按 $\tilde\mu_{i\to t}E_t$ 加入 $q_{i,\text{连}}$ 列，其余行取相应单位阵。全局单层期望映射的 Jacobian 为

$$
M_n^\mathrm{st}=\sum_{j\in V}\kappa_jM_n^{(j)},\qquad
A_n=(M_n^\mathrm{st})_{\partial,\partial},\quad
B_n=(M_n^\mathrm{st})_{\partial,V_H},\quad
C_n=(M_n^\mathrm{st})_{V_H,\partial},\quad
D_n=(M_n^\mathrm{st})_{V_H,V_H}.
\tag{W96}
$$

时间平移不变且各步处于同一平滑胞腔时略去下标 $n$，即 (W56)/(W80) 的 $A,B,C,D$；时间依赖时保留下标 $n$，相应核按 (W60) 取逐时刻乘积。

**固定单一结果分支的简化**：若 (W56) 不是对期望映射求导，而是沿指定结果序列 $\omega^{(n)}$ 与指定调度序列的确定性映射求导，且处于平滑胞腔（该分支的支付额与收入 $E_t$ 为常数），则该分支上每个节点 $i$ 的 $B_i'$ 只含 $B_i$ 与常数项，$q_i'$ 只依赖 $q_i$，均不依赖其他节点的扰动；故 $M^{(n)}$ 按节点分块对角，对任意切口都有 $B_n=C_n=0$，跨切口一阶边界—隐藏耦合为零。于是节点弦均值映射中的非对角块 $B,C$ 完全来自对结果分布按 $q,\rho,\mu,\kappa$ 的加权求和；跨胞腔的延迟反馈还须考虑支撑跳跃与阈值（§3.11.2 末段）。

**R2 边权对状态扰动的微分**：固定相位 $\chi_e^{(0)}$ 与长度 $L_e=c/F_e$，由 (W70) 的 $w_e(s)=\sqrt{r_e}\,e^{i\chi_e^{(0)}}e^{-sL_e}$ 与 R2 的 $r_e=E_e/B_{\operatorname{tail}(e)}$（$B_{\operatorname{tail}(e)}>0$），对源节点可动用余额扰动 $\delta B_{\operatorname{tail}(e)}$，得

$$
\delta r_e=-\frac{r_e}{B_{\operatorname{tail}(e)}}\delta B_{\operatorname{tail}(e)},
\qquad
\delta w_e=-\frac{w_e}{2B_{\operatorname{tail}(e)}}\delta B_{\operatorname{tail}(e)}.
\tag{W94}
$$

写成矩阵形式 $\delta\mathbf w=J_{w\xi}\,\delta\mathbf x$，则 $J_{w\xi}$ 仅在第 $(e,B_{\operatorname{tail}(e)})$ 元非零，值为 $-w_e/(2B_{\operatorname{tail}(e)})$；对 $q_{i,\text{增}},q_{i,\text{连}}$ 各列全为零。因此在相位与 $F_e$ 固定时，边传递幅对倾向扰动的一阶响应为零，$\delta q$ 方向落在 $J_{w\xi}$ 的核中；这只是固定相位与长度的一阶变分，不把边权扰动等同于节点状态扰动。

#### 3.11.2 字面逐项同一化的证伪与平滑胞腔消光定理

**三条结构性障碍**：

1. **坐标载体与维数**：$\widehat{\mathcal K}_C$ 是作用在状态边界空间 $\mathcal X_\partial$ 上的响应核（本节节点坐标为每节点三维，故 $d_\partial=3|\partial|$），而 $\widehat{\mathcal K}^\mathrm{e}_O$ 是作用在边幅空间 $\mathbb C^O$ 上的返回核（维数 $|O|$）。未指定同构映射 $\Phi_O$ 时二者甚至不在同一空间上；一般情形 $A\ne\mathbb B_{OO}$。
2. **时间标度与非回溯禁戒**：主模型一个全局层按 H3 只调度一个节点执行一次事件，而 $\mathbb B(s)^m$ 的一幂表示在冻结图快照上沿边推进一跳并乘上沿途边权，且 (W71) 禁止 $e\to\bar e$ 的立即反向。反例 I（双节点双向图，数值参数与依赖方程见 §9.1.1）：取仅含两条有向边 $e_1=(0\to1)$、$e_2=(1\to0)$ 的双向图，从 $e_1$ 出发唯一可能的下一跳是反向边 $e_2=\bar e_1$，由 (W71) 被排除；故 $\mathbb B(s)=0$，$\widehat{\mathcal K}^\mathrm{e}_O(\lambda;s)=\mathbb B_{OO}=0$。同一参数下 (W97) 给出 $\widehat{\mathcal K}_C(\lambda)=A\ne0$（$A$ 由 (W95)–(W96) 给出），因此 (W86) 的前提在一般节点状态切口上不成立。
3. **期望求和与路径乘积**：均值映射 Jacobian 是“先按 $q,\rho,\mu,\kappa$ 加权平均再求导”，而 (W88)/(W91) 是冻结快照上路径权 $\prod w_e(s)$ 的非回溯路径和；跨随机余额波动时一般有 $\mathbb E[\prod r_e]\ne\prod\mathbb E[r_e]$，对期望求导与沿路径取乘积不可交换。

**定理（平滑胞腔延迟核消光）**：在 §3.11.1 的平滑胞腔条件下，任取非空真子集划分 $\partial\sqcup V_H=V$（$\partial\ne\varnothing,V_H\ne\varnothing$），对 (W96) 提取的 $A,B,C,D$ 有：

1. $M^\mathrm{st}$ 的 $qq$ 块按节点分块对角，即 $\partial\bar q_i'/\partial q_j=0\ (j\ne i)$，且 $\partial\bar q_i'/\partial B_j=0$ 对一切 $i,j$ 成立；
2. $C$ 的非零元只出现在隐藏 $B_H$ 行、边界 $q_\partial$ 列（具体为边界的 $q_{i,\text{连}}$ 列）；$B$ 的非零元只出现在边界 $B_\partial$ 行、隐藏 $q_H$ 列（具体为隐藏的 $q_{t,\text{连}}$ 列）；按隐藏坐标排序 $(q_H,B_H)$，$D$ 为块下三角：

$$
D=\begin{pmatrix}D_{qq}&0\\ D_{Bq}&I_{|V_H|}\end{pmatrix}.
$$

3. 从而（时间平移不变版本；时变情形按每步相同结构逐项成立）

$$
K_C(m)=BD^{m-1}C=0\quad(\forall m\ge1),\qquad
\widehat{\mathcal K}_C(\lambda)=A,\qquad
1\in\sigma(D).
\tag{W97}
$$

*证明.* 平滑胞腔内倾向更新只依赖本节点 $q_i$ 且与余额 $B$ 无关，故 $qq$ 块按节点分块对角且 $\partial\bar q'/\partial B=0$。由 §3.11.1 的收支偏导，$\partial\bar B_i'/\partial B_i=1$、$\partial\bar B_i'/\partial B_j=0\ (j\ne i)$，而目标收入只进入 $B_t$ 行与源节点 $q_{i,\text{连}}$ 列，因此 $B,C$ 的支集如上，且按 $(q_H,B_H)$ 排序时 $D$ 的 $q_H$ 行对 $B_H$ 列为零、$B_H$ 行对 $B_H$ 列为恒等，即 $D$ 为所示块下三角。由于 $C$ 的值域落在隐藏 $B_H$ 坐标子空间，而 $D(0,v_B)=(0,v_B)$，故 $D^{m-1}C=C$ 对该子空间不变；又 $B$ 只从 $q_H$ 列读出（在 $B_H$ 子空间上为零），于是 $BD^{m-1}C=0\ (m\ge1)$，代入 (W61) 得 $\widehat{\mathcal K}_C(\lambda)=A$。恒等块给出 $1\in\sigma(D)$（$V_H\ne\varnothing$）。证毕。

**对 §3.7.2 分类的精确化**：§3.7.2 的 (i)–(iii) 按隐藏块 $D_n$ 是否幂零或是否有非零谱半径分类。由 (W97)，$D$ 可有特征值 $1$（谱半径 $\ge1$）而所有延迟核系数全为零。因此 $D$ 的非零谱半径只是核具有非零延迟长尾的**必要非充分条件**；核出现非零延迟项还要求相应隐藏模对输入 $C$ 可达且经输出 $B$ 可观。该结论不改变 (W56)–(W62) 的代数恒等式，只精确化其成立解释。

**非零延迟节点状态核的来源**：跨越平滑胞腔边界的有限扰动——余额 $B_i$ 跨过 $h$ 的整数倍或 $E_t$ 阈值使 $K_i,\mathcal E_i^\circ$ 跳变；$\mu$ 随候选/可行支撑重归一；增殖新增节点或连接新增回边改变 $\mathcal R_\mathrm{live}$ 与图拓扑；R1 删点改变存活支撑——均属非光滑分段映射，不能由胞腔内一阶偏导捕捉。其记忆响应须按实际轨线的非线性映射（或跨阈值割线算子／路径算子）计算；这与 W9 的统计闭合边界、W10 的 $\operatorname{Close}_C$ 非线性识别边界一致，不写成已闭合。

反例 II（有向 3 环，取一组非零边权，精确值见 §9.1.2）：同一切口下边端口核 (W98) 在 $\lambda^{-2}$ 有非零项而平滑胞腔节点核 (W97) 只有 $\lambda^0$ 项，两者不能逐项同一化；延迟幂次与维数结构不由同一组 $A,B,C,D$ 自动给出。

#### 3.11.3 核同一严格成立的条件：四块交织与有限 Hankel 判据

上述结果否定的是“无条件字面逐项同一”，不排除在特定切口、特定映射下两个核精确相等或相似。下面给出充分判据与充要判据。

设节点状态边界空间维数为 $d_\partial$、隐藏状态空间维数为 $d_v$（平滑胞腔坐标下 $d_\partial=3|\partial|$、$d_v=3|V_H|$）；边端口集 $O$ 与隐藏边集 $H=\vec E\setminus O$ 的维数分别为 $|O|$、$|H|$。取线性映射 $\Phi_O:\mathcal X_\partial\to\mathbb C^{|O|}$、$\Phi_v:\mathcal X_v\to\mathbb C^{|H|}$ 及左逆 $\Psi_O,\Psi_v$（满足 $\Psi_O\Phi_O=I_{d_\partial}$、$\Psi_v\Phi_v=I_{d_v}$；存在左逆等价于 $\Phi_O,\Phi_v$ 单射）。记时间平移不变（或固定 $s$）的节点状态一步矩阵为

$$
M_C(s)=\begin{pmatrix}A(s)&B(s)\\ C(s)&D(s)\end{pmatrix},
$$

边转移矩阵按 (W87) 分块为 $\mathbb B_{OO},\mathbb B_{OH},\mathbb B_{HO},\mathbb B_{HH}$。统一核序列约定为 $K_C(0)=A$、$K_C(m)=BD^{m-1}C\ (m\ge1)$，以及 $\mathcal K^\mathrm{e}_O(0)=\mathbb B_{OO}$、$\mathcal R_{O,m}=\mathbb B_{OH}\mathbb B_{HH}^{m-1}\mathbb B_{HO}\ (m\ge1)$；生成函数为 $\widehat{\mathcal K}_C(\lambda)=\sum_{m\ge0}\lambda^{-m}K_C(m)$ 与 $\widehat{\mathcal K}^\mathrm{e}_O(\lambda;s)=\sum_{m\ge0}\lambda^{-m}\mathcal K^\mathrm{e}_O(m)$，在 $|\lambda|>\max(\rho(D),\rho(\mathbb B_{HH}))$ 内收敛。

**命题 1（四块交织充分条件）**：若存在带左逆的 $\Phi_O,\Phi_v$ 使

$$
\begin{aligned}
\Phi_O A&=\mathbb B_{OO}\Phi_O, &\qquad \Phi_O B&=\mathbb B_{OH}\Phi_v,\\
\Phi_v C&=\mathbb B_{HO}\Phi_O, &\qquad \Phi_v D&=\mathbb B_{HH}\Phi_v,
\end{aligned}
\tag{W99}
$$

则对一切 $m\ge1$ 及 $|\lambda|$ 充分大有

$$
\begin{aligned}
\Psi_O\mathcal R_{O,m}\Phi_O&=K_C(m), &
\widehat{\mathcal K}_C(\lambda)&=\Psi_O\widehat{\mathcal K}^\mathrm{e}_O(\lambda;s)\Phi_O,\\
\Phi_O^{-1}\widehat{\mathcal K}^\mathrm{e}_O(\lambda;s)\Phi_O&=\widehat{\mathcal K}_C(\lambda), &
\det\bigl(\lambda I_O-\widehat{\mathcal K}^\mathrm{e}_O(\lambda;s)\bigr)&=\det\bigl(\lambda I_\partial-\widehat{\mathcal K}_C(\lambda)\bigr),
\end{aligned}
\tag{W100}
$$

其中瞬时项也满足 $\Psi_O\mathbb B_{OO}\Phi_O=A$；第二行两式在 $d_\partial=|O|$、$d_v=|H|$ 且 $\Phi_O,\Phi_v$ 可逆时成立。此时 $\det(\lambda I_H-\mathbb B_{HH})=\det(\lambda I_{V_H}-D)$，故 (W86) 与 (W89)–(W90) 给出同一全行列式

$$
\det\bigl(\lambda I_{\vec E}-\mathbb B(s)\bigr)=\det\bigl(\lambda I-M_C(s)\bigr);
$$

取 $\lambda=1$ 且 $1\notin\sigma(D)\cup\sigma(\mathbb B_{HH})$ 时，(W86) 精确成立。

*证明.* 由 $\Phi_vD=\mathbb B_{HH}\Phi_v$ 归纳得 $\mathbb B_{HH}^{m-1}\Phi_v=\Phi_vD^{m-1}$。于是

$$
\mathbb B_{OH}\mathbb B_{HH}^{m-1}\mathbb B_{HO}\Phi_O
=\mathbb B_{OH}\mathbb B_{HH}^{m-1}\Phi_vC
=\mathbb B_{OH}\Phi_vD^{m-1}C
=\Phi_OBD^{m-1}C.
$$

左乘 $\Psi_O$ 并用 $\Psi_O\Phi_O=I$ 得第一式；在 $|\lambda|$ 充分大的收敛域逐项比较生成函数即得压缩核恒等式，再按解析延拓到公共解析域。瞬时项由左乘 $\Psi_O$ 于 $\Phi_OA=\mathbb B_{OO}\Phi_O$ 得到。可逆情形中 $\Psi_O=\Phi_O^{-1}$，且 $\Phi_v$ 给出 $D$ 与 $\mathbb B_{HH}$ 相似，从而得到相似式、两行列式等式及全行列式等式。证毕。

*注.* $\Phi_O,\Phi_v$ 不必是坐标子集嵌入；例如节点状态空间可以是边空间的非局域线性组合。若取坐标嵌入，则 (W99) 要求 $A$ 在 $\operatorname{im}\Phi_O$ 上等于 $\mathbb B_{OO}$ 的限制，这是很强的条件，再次说明一般节点切口不会自动满足。

**命题 2（有限 Hankel 充要判据）**：设 $d_D=\dim D$、$d_H=|H|$（允许 $d_D\ne d_H$）。则压缩核恒等式 $\widehat{\mathcal K}_C(\lambda)=\Psi_O\widehat{\mathcal K}^\mathrm{e}_O(\lambda;s)\Phi_O$ 在公共解析域内对一切 $\lambda$ 成立，当且仅当

$$
A=\Psi_O\mathbb B_{OO}\Phi_O,\qquad
K_C(m)=\Psi_O\mathcal R_{O,m}\Phi_O\quad(1\le m\le d_D+d_H).
\tag{W101}
$$

（此处把两边核压缩到状态边界空间 $\mathcal X_\partial$ 上比较；当 $\Phi_O$ 可逆时即直接比较未压缩核。上式等价于要求 $\widehat{\mathcal K}_C$ 与 $\Psi_O\widehat{\mathcal K}^\mathrm{e}_O\Phi_O$ 的 Laurent 系数在有限项内一致。）

*证明.* 必要性由两边在 $|\lambda|$ 充分大时的 Laurent 展开系数比较得到：常数项给出 $A=\Psi_O\mathbb B_{OO}\Phi_O$，$\lambda^{-m}$ 项给出 $K_C(m)=\Psi_O\mathcal R_{O,m}\Phi_O$ 对一切 $m\ge1$ 成立。充分性：设 $\chi_D(t)=t^{d_D}+\sum_{k=0}^{d_D-1}c_kt^k$ 为 $D$ 的特征多项式，由 Cayley–Hamilton 有 $\chi_D(D)=0$。定义移位算子 $(\mathcal S K)(m):=K(m+1)$，则对 $m\ge1$ 有

$$
K_C(m)=-\sum_{j=1}^{d_D}c_{d_D-j}K_C(m-j)\quad(m\ge d_D+1),\qquad
\bigl[\chi_D(\mathcal S)K_C\bigr](m)=BD^{m-1}\chi_D(D)C=0.
\tag{W102}
$$

同理，令 $\chi_{HH}(t)=t^{d_H}+\sum_{k=0}^{d_H-1}\tilde c_kt^k$ 为 $\mathbb B_{HH}$ 的特征多项式，则 $\bigl[\chi_{HH}(\mathcal S)\mathcal R\bigr](m)=\mathbb B_{OH}\mathbb B_{HH}^{m-1}\chi_{HH}(\mathbb B_{HH})\mathbb B_{HO}=0$ 对一切 $m\ge1$ 成立。因常系数多项式算子 $\chi_D(\mathcal S)$ 与 $\chi_{HH}(\mathcal S)$ 可交换，乘积 $\chi_D(\mathcal S)\chi_{HH}(\mathcal S)$ 零化差序列

$$
\Delta_m:=K_C(m)-\Psi_O\mathcal R_{O,m}\Phi_O\qquad(m\ge1).
$$

乘积多项式的次数为 $N=d_D+d_H$ 且首项系数为 $1$，故 $[\chi_D(\mathcal S)\chi_{HH}(\mathcal S)\Delta](m)=0\ (\forall m\ge1)$ 给出由前 $N$ 项唯一决定全序列的递推。若 (W101) 给出 $\Delta_1=\dots=\Delta_N=0$（连同瞬时项 $A=\Psi_O\mathbb B_{OO}\Phi_O$），归纳得一切 $m\ge1$ 有 $\Delta_m=0$，故两压缩核相等。证毕。

**紧致性（项数界 $d_D+d_H$ 不能减为 $N-1$）**：有限 Hankel 判据 (W101) 的一般项数界是 $d_D+d_H$；其紧性由 §9.1.3 的 $4\times4$ 实实现算例给出（前 $3=N-1$ 项相同而第 $4$ 项不同)，正文不以此算例代替 (W102) 的递推证明。最小实现维数界的标准理论对照见 Kalman (1963)，只作线性系统工具引用。

#### 3.11.4 最小实现模态筛除与 Mori–Zwanzig 投影

**最小实现与商空间**：对有限维实现 $K(m)=BD^{m-1}C$（$m\ge1$），定义可达子空间与不可观子空间

$$
\mathcal S_\mathrm{reach}:=\sum_{k=0}^{d_D-1}\operatorname{im}(D^kC)\subseteq\mathbb C^{d_v},
\qquad
\mathcal K_\mathrm{unobs}:=\bigcap_{k=0}^{d_D-1}\ker(BD^k)\subseteq\mathbb C^{d_v},
$$

以及最小实现维数

$$
d_{\min}:=\dim\mathcal S_\mathrm{reach}-\dim\bigl(\mathcal S_\mathrm{reach}\cap\mathcal K_\mathrm{unobs}\bigr).
\tag{W103}
$$

由 Cayley–Hamilton，$k\ge d_D$ 的像与核不再扩大上述两个子空间；在商空间 $\mathcal S_\mathrm{reach}/(\mathcal S_\mathrm{reach}\cap\mathcal K_\mathrm{unobs})$ 上诱导的实现 $(D_{\min},B_{\min},C_{\min})$ 维数为 $d_{\min}$，且 $K(m)=B_{\min}D_{\min}^{m-1}C_{\min}$ 对一切 $m\ge1$ 成立。它是核序列的最小实现；同一核的所有最小实现彼此相似，非最小实现的额外维数只能落在不可达子空间（$C$ 的像之外）或不可观子空间 $\mathcal K_\mathrm{unobs}$ 中。因此核 $\widehat{\mathcal K}_C(\lambda)$ 只保留同时可达且可观的模态，不可达或不可观极点被约去。不可观极点 $3$ 与不可达极点 $7$ 被完全筛除、非对角基变换不改变核（精确例）；Hankel 秩排除不可观极点（秩 $2<d_D=3$）。标准最小实现与 Hankel 秩理论见 Kalman (1963)，此处只作线性系统工具引用，不引入 CQM 物理指认。

**Mori–Zwanzig 投影与精确 Volterra 初滑移恒等式**：设 $T$ 为有限维线性一步算符（可取固定 $s$ 的 $M_C(s)$，或冻结图上的边／态转移算符），$\Pi$ 为任意幂等投影（$\Pi^2=\Pi$，不要求正交或坐标投影），记 $Q:=I-\Pi$。定义投影记忆核

$$
K_\mathrm{MZ}(0):=\Pi T\Pi,\qquad
K_\mathrm{MZ}(m):=\Pi TQ(QTQ)^{m-1}QT\Pi\quad(m\ge1).
\tag{W104}
$$

则对一切 $n\ge0$ 有精确算符恒等式

$$
\Pi T^{n+1}
=\sum_{m=0}^{n}K_\mathrm{MZ}(m)\,\Pi T^{n-m}
+\Pi TQ(QTQ)^nQ.
\tag{W105}
$$

末项 $\Pi TQ(QTQ)^nQ$ 称为初滑移项。对 $n$ 归纳即得 (W105)：$n=0$ 时由 $\Pi T=\Pi T(\Pi+Q)$ 成立；归纳步在 (W105) 两端右乘 $T$ 并使用 $QT=QT\Pi+QTQ$ 与 $(QTQ)^nQ=(QTQ)^n\ (n\ge1)$，即可把新增项合并为 $\Pi TQ(QTQ)^{n+1}Q$。作用到给定初态 $x_0$ 时，

$$
\Pi T^{n+1}x_0
=\sum_{m=0}^{n}K_\mathrm{MZ}(m)\,\Pi T^{n-m}x_0
+\Pi TQ(QTQ)^nQx_0.
$$

只要 $Qx_0\ne0$，初滑移项一般不为零，不能丢弃；当 $x_0\in\operatorname{im}\Pi$ 时该项为零。该恒等式说明投影后的记忆核与初滑移都由同一对 $(T,\Pi)$ 决定，不是外置对象；但它只对线性算符成立，不把非线性跨阈值动力学纳入。

**两个有限维检验例**：

- 陷阱链：取端口 $O=\{0\}$ 与列随机一步矩阵

$$
T=\begin{pmatrix}1/4&1/2&0\\ 1/4&1/2&0\\ 1/2&0&1\end{pmatrix}.
$$

令 $\Pi$ 为到端口坐标的投影，则 $K_O=K_\mathrm{MZ}$，且

$$
K_O(0)=\frac14,\qquad
K_O(m)=2^{-(m+2)}\quad(m\ge1),\qquad
K_O(0)+\sum_{m\ge1}K_O(m)=\frac12<1.
\tag{W106}
$$

隐藏块 $\mathbb B_{HH}=\operatorname{diag}(1/2,1)$ 的单位特征值 $1$ 对应吸收陷阱态，从端口可达但不能返回端口（不可观），故被核筛除；总返回权重只有 $1/2$。

- 周期 4 环：取 4 状态循环置换 $T$（$0\to1\to2\to3\to0$，列随机）与块平均投影 $\Pi$：$\Pi$ 在 $\{0,1\}$ 与 $\{2,3\}$ 上各取 $1/2$ 权重（$\Pi^2=\Pi$），$Q=I-\Pi$。直接计算得

$$
\chi_{QTQ}(t)=t^3(t+1),\qquad
\operatorname{im}(QT\Pi)\subseteq\ker(QTQ),
$$

故

$$
K_\mathrm{MZ}(m)=\Pi TQ(QTQ)^{m-1}QT\Pi=0\quad(m\ge2),\qquad K_\mathrm{MZ}(1)\ne0,
$$

且预解核 $\widehat K(\lambda)=K_\mathrm{MZ}(0)+\Pi TQ(\lambda I-QTQ)^{-1}QT\Pi=K_\mathrm{MZ}(0)+\lambda^{-1}K_\mathrm{MZ}(1)$ 的所有高阶极点精确抵消。尽管 $QTQ$ 有模为 $1$ 的特征值 $-1$，投影延迟核仍为有限支撑；这与 (W97) 的平滑胞腔消光、W103 的模态筛除一起，表明隐藏块谱半径本身不足以判定延迟核的长尾行为。

#### 3.11.5 边转移行列式的顶点约化与适用范围

记有限有向图的顶点集为 $V$、有向边集为 $\vec E$，边 $e\in\vec E$ 的尾、头分别为 $\operatorname{tail}(e),\operatorname{head}(e)$，权 $w_e(s)$ 取 (W70)。定义尾、头关联矩阵 $\mathsf S,\mathsf T\in\{0,1\}^{|V|\times|\vec E|}$：

$$
\mathsf S_{v,e}:=\mathbf 1_{\{v=\operatorname{tail}(e)\}},\qquad
\mathsf T_{v,e}:=\mathbf 1_{\{v=\operatorname{head}(e)\}}.
$$

再定义边标签上的部分对合 $J\in\{0,1\}^{|\vec E|\times|\vec E|}$：若边 $e$ 的指定反向边 $\bar e\in\vec E$ 存在，则令 $J_{\bar e,e}=J_{e,\bar e}=1$；自环 $e=(v\to v)$ 取 $\bar e=e$，故 $J_{e,e}=1$；无指定反向边的边对应行、列为零。于是 $J^{\mathsf T}=J$、$J^3=J$，且 $J$ 按标签指定配对（反向边对给出 $2\times2$ 对换块，自环给出 $1\times1$ 块 $[1]$，未配对边给出零块）。记 $W(s):=\operatorname{diag}(w_e(s))$。由

$$
\bigl(\mathsf S^{\mathsf T}\mathsf T\bigr)_{e',e}
=\sum_v\mathbf 1_{\{\operatorname{tail}(e')=v\}}\mathbf 1_{\{\operatorname{head}(e)=v\}}
=\mathbf 1_{\{\operatorname{tail}(e')=\operatorname{head}(e)\}},
$$

得到 (W71) 的关联矩阵分解

$$
\mathbb B(s)=W(s)\bigl(\mathsf S^{\mathsf T}\mathsf T-J\bigr).
\tag{W107}
$$

若存在同端点的多条平行边，须先按标签指定 $J$ 的配对，上式方有确定含义；否则 $\bar e$ 不由端点二元组唯一确定。

设 $I+W(s)J$ 可逆（在 $\det(I+WJ)\ne0$ 的开域内；特别在 $|w_e|$ 足够小时成立），定义顶点约化矩阵

$$
A_\mathrm{eff}(s):=\mathsf T\bigl(I+W(s)J\bigr)^{-1}W(s)\mathsf S^{\mathsf T}.
\tag{W108}
$$

由 Sylvester 行列式恒等式 $\det(I_P-UV)=\det(I_Q-VU)$（取 $U=(I+WJ)^{-1}WS^{\mathsf T}$、$V=\mathsf T$），并用 $J$ 的块分解（反向边对贡献 $1-w_e w_{\bar e}$，自环贡献 $1+w_e$，未配对边贡献 $1$），得

$$
\begin{aligned}
\det\bigl(I_{\vec E}-\mathbb B(s)\bigr)
&=\det\bigl(I+W(s)J\bigr)\det\bigl(I_V-A_\mathrm{eff}(s)\bigr)\\
&=\prod_{\text{反向边对}\{e,\bar e\}}\bigl(1-w_e w_{\bar e}\bigr)
\prod_{\text{自环 }e}\bigl(1+w_e\bigr)
\det\bigl(I_V-A_\mathrm{eff}(s)\bigr),
\end{aligned}
\tag{W109}
$$

其中连乘对一切无序反向边对与自环各取一次，$w_e=w_e(s)$。

**无自环简单图的显式元**：若图为无自环、无重边的简单有向图，则每条边至多有一条反向边；约定 $\bar e\notin\vec E$ 时 $w_{\bar e}:=0$。由 (W108) 的逆矩阵块计算得

$$
(A_\mathrm{eff})_{u,v}=\sum_{e:\,v\to u}\frac{w_e}{1-w_e w_{\bar e}}\quad(u\ne v),
\qquad
(A_\mathrm{eff})_{u,u}=-\sum_{e:\,\operatorname{head}(e)=u}\frac{w_e w_{\bar e}}{1-w_e w_{\bar e}}
=-\sum_{e:\,\operatorname{tail}(e)=u}\frac{w_e w_{\bar e}}{1-w_e w_{\bar e}}.
\tag{W110}
$$

对角两式经反向边双射 $e\mapsto\bar e$ 等价（对 300 个随机简单有向图可验证元公式与两种对角写法恒等）。若存在自环 $e=(v\to v)$，它不参与反向配对，而在 $\det(I+WJ)$ 中给因子 $1+w_e$，并对 $(A_\mathrm{eff})_{v,v}$ 贡献 $+\dfrac{w_e}{1+w_e}$（与来自非自环边的对角项相加）。

**平行重边边界**：若存在两条同端点平行边，则 $e\mapsto\bar e$ 不由端点二元组确定，(W110) 的端点公式失效，须先按标签指定配对 $J$；此时 (W107)–(W109)（$A_\mathrm{eff}$ 按矩阵定义 (W108)）仍成立，而只依赖端点的显式式 (W110) 仅在无重边简单图上成立。给出 $1\ne46/49$ 的有理数反例见 §9.1.4。顶点约化只作用于边空间行列式，不把节点状态核与边空间核逐项同一化。

**不能推出什么（§3.11 边界）**：

1. 不能把 (W97)–(W98) 读作一般节点状态核恒等于边空间核；它们说明字面逐项同一化在一般图上不成立，以及平滑胞腔内节点均值延迟核消光。
2. 不能把 (W99)–(W101) 的成立当作自动的：四块交织是充分条件，有限 Hankel 判据是充要条件，但均以给定线性映射、左逆与有限项核为前提；一般节点切口的坐标嵌入不会自动满足 W99。
3. 不能把 (W103)–(W106) 的最小实现筛除或 Mori–Zwanzig 投影当作新的物理规则或概率测度；它们是对固定有限维线性实现/线性算符的代数恒等式。初滑移项对一般初态不能丢弃，线性投影不覆盖跨阈值非线性动力学。
4. 不能把 (W109)–(W110) 的顶点约化行列式当作节点弦状态空间识别或回路 Zeta 的新概率规则；行列式层面的约化不推出核层面同构，重边与自环须按标签 $J$ 分别处理。
5. 本小节不修改 (W10) 概率测度、主模型定义、数值与缺口状态，也不把 W13 记为整体闭合：字面版已证伪并给出精确判据，残余的跨阈值/支撑跳变/R1/非线性路径闭合归 W10、W9；W10、W9 自身状态不变。


### [构造] 3.12 以波函数方案为核心的差异动力学五步链接口（构造）

本小节把 §3.7–§3.11 的闭环记忆核、边转移谱行列式与图拓扑，逐槽接到《CQM_探索_节点弦_差异动力学通用_第一性拉通与A4分层（论文式推导）》（下称《差异动力学拉通》）§8.4–§8.5 的五步链槽位定义上。按最新口径，“相变就是差异动力学走完”指完整①–⑤五步链各环节的显式判据均成立，而不是仅由 $\mathrm{D0}\wedge C_1$ 宣布；五步槽位定义为

$$
\mathrm{DD}_5(I)
\iff
\mathrm{D0}\wedge\mathrm{C}_{①}\wedge\mathrm{C}_{②}\wedge\mathrm{C}_{③}\wedge\mathrm{C}_{④}\wedge\mathrm{C}_{⑤},
\tag{W111}
$$

其中 $\mathrm{D0}$ 为对象可定义；$\mathrm{C}_{①}$ 为①差异化对象及差异生产项的非退化定义，$\mathrm{C}_{②}$ 为②扩大化的动力学生成判据（含扩大化后新核 $(B',S')$ 与图／节点演化，不能以入环定义或拓扑见证代替），$\mathrm{C}_{③}$ 为③平均化的全局判据，$\mathrm{C}_{④}$ 为④危机化判据（含 $g_X<0$ 与扩大失效的动力学），$\mathrm{C}_{⑤}$ 为⑤相变的新形式 $F$ 判据或形式跃迁条件。无扩大化闭环阶段判据 $\mathrm{C}_1$ 及其 $\mathrm{D0}\wedge\mathrm{C}_1$ 阶段判定只对应固定旧核的阶段读数，不能替代 $\mathrm{C}_{①}$–$\mathrm{C}_{⑤}$ 中的任一项，也不能据此宣布完整相变。本文已给出 $\mathrm{C}_1$ 的条件性阶段结果、②的定义性抵抗效果、(W112) 拓扑见证与条件性块更新接口 (W189)–(W192)；按后续落盘结果，$\mathrm{C}_{①}$ 已在规则域上闭合 (W277)，$\mathrm{C}_{⑤}^\mathrm{input}$ 已实例化而 $\mathrm{C}_{⑤}^\mathrm{traj}$ 未判 (W282)，$\mathrm{C}_{②}$ 的完整新核动力学生成与 $\mathrm{C}_{③}$、$\mathrm{C}_{④}$ 的全局条件仍未闭合，故 (W111) 只作槽位定义，不是已证的完整判据。本小节只给波方案与 (W111) 的接口条件及不能推出边界，不给出 $\mathrm{C}_{①}$–$\mathrm{C}_{⑤}$、新的概率规则、动力学方程、数值或缺口状态变动。

记波侧数据为 $\mathfrak W=(G,\{w_e(s)\},\mathbb B(s),\mathcal P_\mathrm{prim},\{\mathcal K_C\})$：$G=(\vec E,V)$ 为有限有向图，$w_e(s)$ 与 $\mathbb B(s)$ 取 (W70)–(W71)，$\mathcal P_\mathrm{prim}$ 为原始闭环集，$\mathcal K_C$ 取 (W60)–(W61)。波方案本身不预选五步链的 $X$：边界扰动 $u_n$ (W55)、节点状态扰动 $\delta x_i=(\delta B_i,\delta q_{i,\text{增}},\delta q_{i,\text{连}})$ (W94–W96) 与边幅扰动 $\delta w_e$ (W94) 都只是波侧候选偏差坐标。只有再指定一个读出映射 $\mathcal O_X$，把某一波侧偏差坐标与实例的 $X-\bar X$ 对齐后，才能谈波侧谱隙对 $\mathrm{C}_1$ 偏差扇区的贡献；未指定 $\mathcal O_X$ 时，不得把任一扰动变量直接读作该实例的 $X$。

#### 3.12.1 五步链槽位与波侧对象的逐项对应

| 五步链槽位 | 波方案中的可见对象 | 波方案可提供的候选子条件 | 不提供或不能推出 |
|:---|:---|:---|:---|
| ① 差异化（$X$） | 节点状态 $x_i=(B_i,q_{i,\text{增}},q_{i,\text{连}})$、边权 $w_e(s)$、边界扰动 $u_n$；相对参考轨线的非零偏差模式 | 偏差模式的线性化、传播与相位／权重读出；在 $G$、$\theta_i,\chi_i$ 等固定时给出偏差如何进入 $A,B,C,D$ 与 $\mathbb B(s)$ | 不定义哪一物理量是实例的 $X$，不给差异生产项及 $\mathrm{C}_{①}$；$\mathcal O_X$ 未指定前，$u_n$、$\delta x_i$、$\delta w_e$ 都不能自动当作 $X-\bar X$ |
| ② 扩大化（$N$） | 图增广 $G\to G'$：新节点／新边进入 $\vec E$、环秩 $\beta_1=\lvert\vec E\rvert-\lvert V\rvert+c(G)$、原始闭环集、转移矩阵与核阶数 | 拓扑见证 (W112)：新增节点或边落在有向闭环中（等价于属于非平凡有向强连通分量）；仅树状增节点／加边不产生闭环，不构成扩大化；底层无向环秩 $\beta_1$ 增加只是必要粗计数，裸 $\beta_1$ 增加不作充分见证（入汇点反例见 §3.27） | 不判定 $L'$ 在慢偏差子空间上的限制是否严格改变（DF8.2），不给 $J_\mathrm{exp}$、$J_\mathrm{topology}$ 效果大小，不给入环概率；不把节点数增长当扩大化 |
| ③ 平均化（$X$） | 边界记忆核 $\mathcal K_C(m)$ (W60–W61)、边空间端口核 $\widehat{\mathcal K}^\mathrm{e}_O$ (W88)、谱行列式 $D_G(s)$ (W72)、局域识别 $M_C$ (W80) | 在给定 $\mathcal O_X$、平滑胞腔或给定线性实现、核同一条件与稳定谱前提下，由 (W113)–(W115) 给偏差包络指数衰减，作为 $\mathrm{C}_1$ 偏差扇区的波侧机制候选 | 不给平均模负漂移（$\mathrm{C}_1$ 的平均量扇区）、不推出逐点 $g_X<0$、不把一般闭环或一般正核自动当成正实稳定；参数 $\lambda_\mathrm{avg},w_a,\tau_a$ 与主模型离散规则的识别仍属 DF8.5 的待推项 |
| ④ 危机化（$S$） | 偏差模式包络率 $\gamma_W$；图谱环秩 $\beta_1$ 及其增广记录；差异生产／注入项的相对大小不由波侧图对象给出 | 当 $\mathcal O_X$ 指定且线性化成立时，为 DF8.2 的 $-2\gamma_\mathrm{avg}\operatorname{Var}(X)$ 项提供候选率 $\gamma_W$；$\beta_1$ 可作扩大失效的图谱读数之一（$\dot\beta_1\to0$） | 不给 $\dot\beta_1$ 的演化律与 $\dot\beta_1\to0$ 的第一性判据，不给 $J_\mathrm{exp}$、$J_\mathrm{topology}$，不给完整 $g_X$ 符号或危机化判定；④危机化不是⑤相变；波方案不能以“存在谱隙”直接称危机化已发生 |
| ⑤ 相变（$F$） | 无波侧判据；闭路谱只读内部谱、共振与衰减 | 不进入⑤槽位 | 不给原子化判据、配对、纯质数幂槽位完备或⑤新形式 $F$ 的判据 $\mathrm{C}_{⑤}$；原子化发生在节点关系层，是相变侧机制序列的候选环节，其发生学依赖未闭合（临-26），不等于五步链⑤走完；闭路谱不等于算术 $\zeta$ 或零点谱，不承担 W12 外部对应 |

#### 3.12.2 ②扩大化的拓扑见证

对由 $G$ 仅加入新节点／新边得到的 $G'$，记 $\beta_1(G)=|\vec E|-|V|+c(G)$，其中 $c(G)$ 为弱连通分量数。若新节点／新边实际进入既有闭环反馈，则存在一条使用新增节点或新增边的有向闭环（等价地，新增节点或边属于某个非平凡有向强连通分量）：
$$
\mathcal P_\mathrm{prim}(G')\ \text{中存在使用新增节点或新增边的有向原始闭环}
\quad\Longleftrightarrow\quad
\text{新增节点或边属于某个非平凡有向强连通分量}.
\tag{W112}
$$
该有向见证蕴含底层无向环秩 $\beta_1$ 不下降，且当新增边连接原同弱连通部分时 $\beta_1$ 严格增加；但 $\beta_1$ 单独增加不是充分条件：多条入边指向一个无出边的汇点可使底层无向环秩增加，却不存在经过该点的有向闭环（反例见 §3.27.4）。反之，仅向树状末端加入新节点／新边时，新增部分不在任何有向闭环中，$\beta_1$ 与原始闭环集均不变，不构成 DF8.2 的②扩大化。式 (W112) 只是拓扑见证：DF8.2 的完整扩大化仍需 $L'$ 在慢偏差子空间上的限制相对旧 $L$ 严格改变，且入环即产生对旧核平均化率的抵抗效果是定义内容，不设数值门槛，不要求 $g_X^\mathrm{after}>0$；效果大小 $J_\mathrm{exp}$、$J_\mathrm{topology}$ 仍需另推。不得把“出现新节点”或“出现树状新边”直接等同于扩大化。

#### 3.12.3 波侧谱隙到 $\mathrm{C}_1$ 偏差扇区的条件链

设 $\mathcal O_X$ 已指定，且波侧偏差坐标 $z$（$u_n$、$\delta x_i$ 或 $\delta w_e$ 中之一）在 $\mathcal O_X$ 下对应 $X-\bar X$。把 §3.7–§3.11 的闭环对象固定为有限维线性实现 $M_W$：可取 (W80)–(W81) 的闭环分块实现、满足 (W99)–(W101) 的节点—边交织实现并按 (W103) 约化为最小实现，或边空间端口核 (W88)–(W93) 的边实现；取连续时间生成元时记

$$
\gamma_W:=-\max\operatorname{Re}\sigma(M_W),\qquad
\text{离散事件层记}\quad
\rho_W:=\rho(M_W).
\tag{W113}
$$

在平滑胞腔 (W94–W96) 或给定线性实现内，设不可达／不可观模态已按 (W103) 筛除，初始滑移项或隐藏块初始分量满足稳定衰减条件，且 $\gamma_W>0$（连续时间）或 $\rho_W<1$（离散事件层）。则连续时间对任意 $0<\varepsilon<\gamma_W$、离散事件层对任意 $0<\varepsilon<1-\rho_W$，存在 $C_\varepsilon>0$，使相应实现状态偏差满足指数包络界

$$
\|z(t)\|\le C_\varepsilon e^{-(\gamma_W-\varepsilon)t}\|z(0)\|,
\qquad
\|z_m\|\le C_\varepsilon(\rho_W+\varepsilon)^m\|z_0\|,
\tag{W114}
$$

分别对应连续时间与离散事件层。这里的谱隙与包络是有限维线性实现的标准矩阵结论；它不替代 (W60)–(W61) 的 Volterra 核，也不把 (W105) 的初滑移项无条件丢弃。

若进一步满足统一阶段条件 $\mathcal H_\mathrm{stage}$（闭环反馈、无扩大化、无新差异量注入）且 $\mathcal O_X$ 确将 $z$ 认作 $X-\bar X$，则 (W114) 只推出 $\mathrm{C}_1$ 的偏差扇区候选：

$$
\mathcal H_\mathrm{stage}\wedge \mathcal O_X\wedge \mathrm{Gap}_W
\quad\text{仅推出}\quad
\text{偏差包络指数衰减}\quad(\mathrm{C}_1\text{ 的偏差扇区}),
\tag{W115}
$$

其中 $\mathrm{Gap}_W$ 表示 (W113) 的 $\gamma_W>0$ 或 $\rho_W<1$ 以及上述可达—可观、初滑移衰减与线性化条件。$\mathrm{C}_1$ 还要求同一闭环生成元在平均模扇区给出指定平均量 $A$ 的负漂移（DF8.3、DF8.7–DF8.9），而 (W115) 不含平均模。以典型零和偏差子核 $\dot u=-Lu$、$L\mathbf 1=0$、$L=L^{\mathsf T}\succeq0$ 为例，$\mathbf 1^{\mathsf T}u(t)=\mathbf 1^{\mathsf T}u(0)$ 守恒：即使零和偏差包络按 $\gamma_W>0$ 衰减，平均量仍可不动，不能据此宣称平均量下降。故 (W115) 不能升级为 $\mathrm{C}_1$，更不能升级为 (W111) 的 $\mathrm{DD}_5$。波方案也不能给出 ④ 所需的 $\dot\beta_1$ 演化律或扩大失效判据，也不能给出 ⑤ 的 $\mathrm{C}_{⑤}$。因此

$$
\mathrm{Gap}_W\wedge \mathcal H_\mathrm{stage}
\quad\text{不推出}\quad
\mathrm{C}_1^\mathrm{avg},
\qquad
\mathrm{C}_1\wedge(\text{§3.7–§3.11 的波侧结果})
\quad\text{不推出}\quad
\mathrm{DD}_5(I).
\tag{W116}
$$

式 (W116) 是本节的核心边界：谱隙、核长尾、回路 Zeta 与图谱增广都不构成“差异动力学走完”的充分条件；完整走完必须逐项给出 $\mathrm{C}_{①}$–$\mathrm{C}_{⑤}$ 的五步显式判据。D0 是前置条件，$C_1$ 只是固定旧核的无扩大化闭环阶段判据，不能代替 $\mathrm{C}_{②}$ 的新核动力学生成、$\mathrm{C}_{③}$ 的全局平均化、$\mathrm{C}_{④}$ 的危机化动力学与 $\mathrm{C}_{⑤}$ 的新形式 $F$ 判据。

#### 3.12.4 ⑤相变与回路谱的边界

§3.8–§3.10 的闭路谱行列式与端口核只描述内部闭环谱、衰减与共振，不进入⑤新形式 \(F\) 的判据，也不构成相变前置。五步链中的⑤不能由回路谱、零点谱或外部解析前提替代；“系统演化出阈值内纯质数幂槽位完备 \(\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)\Rightarrow\) 可使用 \(\psi(x)\)”属于《集合论分析》的槽位占据与算术左端问题（\(p^k\) 表示频率为 \(p\) 的节点弦占据第 \(k\) 个位置标记的槽位，不是频率值），不需要先构造 \(\zeta\) 的零点谱或显式公式右端。

因此，\(D_G(s)=0\) 的零点只能读作闭路共振，不能等同于算术 \(\zeta\) 的非平凡零点或相变临界点；闭路谱也不再承担 W12 原先设想的算术 \(\zeta\) 对应任务。W11 保留为内部闭环相位动力学待推项。GRH 等外部解析结果既不是⑤的触发器，也不是使用 \(\psi(x)\) 的前提，不进入本方案主线。

若另行把闭路谱接到外部零点谱，至少还需补：①原始闭路长度多重集与素数分档 \(\{\ln q_p\}\) 的严格对应、计数测度一致与尺度对应；②解析延拓与函数方程；③原子化、配对与质数化的独立动力学来源；④显式公式右端零点谱作为外部解析边界的独立说明。上述四项均不构成本方案已证内容，也不进入⑤槽位。

**相变侧原子化与质数节点量子-声子化的接口边界**：节点弦本来就是离散的，离散是波方案离散长度像与本征底空间，不是原子化产生的结果。原子化不是⑤新形式 $F$ 的判据，也不是⑤内独立公设；它指局部关系／连接较原结构减少、局部结构简化、节点趋于孤立，仍保留残余局部关系；最极端为节点与任何其他节点均无连接（局部连接图边集为空、度数为零），节点只剩内禀属性，此时若其余属性全同才得到完整 $S_n$ 与占据数描述，一般原子化不能直接假定完整 $S_n$。原子化趋势须由②扩大化达到极限、③平均化占优、④危机化及连接衰退／删边律推出；当前②扩大化的新核动力学生成与 W20 规则值未闭合，故只能列条件性引理，不能宣布已推出原子化，归临-26。质数节点量子-声子化及声子占据数读法属相变侧细节链（\(p^k\) 表示频率为 \(p\) 的节点弦占据第 \(k\) 个位置标记的槽位，不是物理频率值），波方案只读取内部闭路谱，不构造该链，不把闭路谱当算术 $\zeta$ 或零点谱；相关生成链与声子占据数边界见《集合论分析》§8.3。

**不能推出什么（§3.12 边界汇总）**：

1. 不能由闭环谱隙、记忆核存在或回路 Zeta 推出差异动力学五步链已走完（$\mathrm{DD}_5$）；最多在指定 $\mathcal O_X$ 与线性化条件下给出 $\mathrm{C}_1$ 偏差扇区的候选包络。
2. 不能由图增广、节点数增长或 $\beta_1$ 增加单独推出②扩大化已发生并产生可观抵抗；入环与 $L'$ 限制改变、效果大小仍需另判。
3. 不能把 $\mathrm{C}_1$ 的偏差扇区当成完整 $\mathrm{C}_1$，更不能把 $\mathrm{D0}\wedge\mathrm{C}_1$ 当成完整相变判定或 $\mathrm{DD}_5$；平均模负漂移、$\mathrm{C}_{①}$、$\mathrm{C}_{②}$ 的新核动力学生成、$\mathrm{C}_{③}$、$\mathrm{C}_{④}$ 与 $\mathrm{C}_{⑤}$ 均未由波方案给出。旧核 A/B/C 分型只明确固定旧核的谱—留数状态，不决定扩大化后新核分型，也不判定具体相变情形。
4. 不能推出外部零点谱、算术稳定性结论或 $T_c$；不把闭路谱或外部解析结果当作相变触发器。
5. 本小节不改变 (W10) 概率测度、主模型定义、数值与任何缺口状态；W10–W13 等边界保持原样，新增 W14 仅登记五步链接口待推项；原子化发生学依赖与质数节点量子-声子化为相变侧细节链，未由波侧接口闭合，归临-26。


### [条件命题] 3.13 节点弦记忆核分类的波侧谱—留数重述（构造）

节点弦既有两套与“记忆核分类”直接相关的口径。其一是《CQM_探索_节点弦_差异动力学通用_第一性拉通与A4分层（论文式推导）》（下称《差异动力学拉通》）§3.0.1–§3.0.2 的旧核极点区间分型：固定闭环 $(B,S)$（扩大化前）后，对一般标量多指数核写出特征方程 $P(z)=zD(z)+\lambda N(z)=0$，按核极点区间内的根数、有无共轭复根与最慢根留数分成 A 全负实根单调节（原表旧称“未相变型”）、B 过冲—过零型、C 振荡型三型，另有重根边界；单指数 $M=1$ 是该分型的退化。A/B/C 只明确固定旧核的谱—留数状态，不是完整相变结论；具体相变情形须由完整五步差异动力学推出。其二是《CQM_探索_节点弦_数学完整构造》§7.4 的统一因果谱表示 $K_\mathrm{mem}(t)=\int_\Sigma e^{\lambda t}\,d\mu_K(\lambda)$：按谱支撑与谱测度区分正常态 OU 核（负实轴极点或连续谱）、超导态单一平台 $c_{ij}=0$ 时的虚轴零点模式 $\lambda=i\gamma_n$（权重由 $-\rho_n^{-1}$ 给出）与 $O(e^{-t/2})$ 衰减尾、有限温度平移等，共享平均化核还要求因果与归一化。

这两套口径不是同一分类轴：前者看的是“标量核＋闭环反馈”这一**旧核的闭环特征根**分布与留数，并接 $C_1$ 阶段判定；后者看的是**核本身的谱测度与支撑**。在 §3.0.2 的 $\tau_\alpha$ 两两不同前提与本节参数域内，A/B/C 三型的记忆核极点 $p_\alpha=-1/\tau_\alpha$ 均为互异负实（核本身的 OU 型极点），不随反馈强度 $\lambda$ 改变；分型差异来自闭环特征根的位置、重数与留数，而非核极点是否落在负实轴。§3.7–§3.12 已给出闭环记忆核 $\mathcal K_C(m)=BD^{m-1}C$、生成函数 (W61)/(W80)、完整闭环谱分解 (W81) 与偏差谱隙 (W113)–(W115)，但此前没有把上述分类作为独立小节用波侧谱与留数重述。本小节补这一接口：只给条件性波侧重述，不新增物理规则，不改节点弦或主模型的缺口状态。

#### 3.13.1 条件嵌入：标量平均核的波侧闭环实现

沿用节点弦一般标量核记号。为避免与 (W80) 的隐藏块 $D(s)$ 混淆，记分母、分子多项式为

$$
\widehat K(z)
=\sum_{\alpha=1}^{M}\frac{w_\alpha}{1+z\tau_\alpha}
=\frac{n_M(z)}{d_M(z)},\qquad
d_M(z)=\prod_{\alpha=1}^{M}(1+z\tau_\alpha),\qquad
n_M(z)=\sum_{\alpha=1}^{M}w_\alpha\prod_{\beta\ne\alpha}(1+z\tau_\beta),
$$

其中 $\lambda>0$，$w_\alpha>0$，$\sum_{\alpha=1}^M w_\alpha=1$，$\tau_\alpha>0$ 全部待定。闭环 Volterra 方程为 $\dot a=-\lambda\int_0^tK(t-s)a(s)\,ds$，其特征方程 $z+\lambda\widehat K(z)=0$ 等价于

$$
P(z):=z\,d_M(z)+\lambda\,n_M(z)=0.
$$

先指定标量平均读出 $\mathcal O_A$，把某个波侧边界／节点变量线性投影为标量 $a$；未指定 $\mathcal O_A$ 前，不得把任一变量直接读作平均模 $a$（与 §3.12 的 $\mathcal O_X$ 边界相同）。给定 $(w_\alpha,\tau_\alpha,\lambda)$ 后，定义波侧闭环矩阵

$$
S=\operatorname{diag}(s_1,\dots,s_M),\qquad s_\alpha:=\tau_\alpha^{-1},\qquad
b_\alpha:=\sqrt{\frac{w_\alpha}{\tau_\alpha}}=\sqrt{w_\alpha s_\alpha},
$$

$$
M_\mathrm{av}:=
\begin{pmatrix}
0&-\sqrt{\lambda}\,b^{\mathsf T}\\
\sqrt{\lambda}\,b&-S
\end{pmatrix}.
\tag{W117}
$$

这是 (W61)/(W80) 的一个条件性标量实现：在 (W80) 中取 $A=0$、$B=-\sqrt\lambda\,b^{\mathsf T}$、$C=\sqrt\lambda\,b$、隐藏块 $D=-S$，并取端口 $\mathcal O_A=(1,0,\dots,0)$，则 $\widehat{\mathcal K}_C(z)=-\lambda\widehat K(z)$。隐藏块谱 $\sigma(-S)=\{p_\alpha=-1/\tau_\alpha\}$ 是**核极点**，不是节点弦分型的特征根；分型根由完整闭环矩阵给出：

$$
\det(zI-M_\mathrm{av})
=\Bigl(\prod_{\alpha=1}^{M}s_\alpha\Bigr)P(z),
\qquad
z\in\sigma(M_\mathrm{av})\iff P(z)=0.
\tag{W118}
$$

在 (W81) 的分块行列式恒等式中代入上述 $A=0$、$D=-S$ 与 $B,C$，隐藏块因子 $\det(zI+S)$ 与 $\widehat{\mathcal K}_C(z)$ 的核极点相消后即得 (W118)：$M_\mathrm{av}$ 的 $M+1$ 个特征值全部由 $P(z)=0$ 给出，核极点 $\sigma(-S)$ 不额外成为闭环特征值。节点弦 A/B/C 分型按 $P(z)=0$ 的根分类，不按 $\sigma(-S)$ 的核极点分类。

对初值 $v_0=(a_0,0,\dots,0)^{\mathsf T}$，标量读出的拉普拉斯—预解式为

$$
\mathcal O_A(zI-M_\mathrm{av})^{-1}v_0
=\frac{a_0}{z+\lambda\widehat K(z)}
=\frac{a_0\,d_M(z)}{P(z)}.
$$

在 $P$ 的简单零点 $r_k$ 处，部分分式给出

$$
a(t)=\sum_{k=1}^{M+1}c_{r_k}a_0e^{r_kt},\qquad
c_r=\frac{d_M(r)}{P'(r)}
=\operatorname{Res}_{z=r}\frac{1}{z+\lambda\widehat K(z)}
=\frac{\mathcal O_A\operatorname{Res}_{z=r}(zI-M_\mathrm{av})^{-1}v_0}{a_0}.
\tag{W119}
$$

若 $P$ 有重根 $r$（重数 $\nu_r$），则以 Jordan 块与主部替代 (W119)，出现 $t^\ell e^{rt}$（$0\le\ell<\nu_r$）项，不能只用简单根留数公式。本嵌入只对固定标量平均通道成立；若 (W80) 含非零直通 $A$、读出非标量、核为矩阵或多通道，或存在 §3.11 所述跨阈值、支撑跳变与非线性路径效应，则不能直接套用本节分型。参数 $(w_\alpha,\tau_\alpha,\lambda)$ 与 $\mathcal O_A$ 如何由节点弦规则识别仍属待推（缺口 9、14、19、31；W10、W15）。

#### 3.13.2 三型与重根在波侧谱、留数上的对应

按《差异动力学拉通》§3.0.2，在固定 $M$、$\tau_\alpha$ 两两不同且 $P$ 零点均为单根时，把核极点排序为 $p_1<\cdots<p_M<0$；每个内部区间 $(p_a,p_{a+1})$ 含奇数个简单根，右端区间 $(p_M,0)$ 含偶数个简单根。简单根分支恰有三型。由 (W117)–(W119)，它们在波侧等价于 $M_\mathrm{av}$ 的谱与 $\mathcal O_A$ 读出留数的条件：

| 节点弦旧核型 | 波侧等价条件（$M_\mathrm{av}$ 与 $\mathcal O_A$） | 标量读出 $a(t)$（$a_0>0$） | $C_1$（阶段口径） |
|:---|:---|:---|:---|
| A 全负实根单调节（原表旧称“未相变型”） | $\sigma(M_\mathrm{av})$ 为 $M+1$ 个互异负实单根；每个内部区间 $(p_a,p_{a+1})$ 恰 $1$ 个，右端区间 $(p_M,0)$ 恰 $2$ 个；最慢根 $r_{\max}$ 的读出留数 $c_{r_{\max}}>0$ | $a(t)>0$，$\dot a(t)<0$ | **成立**：偏差谱隙；平均模 $a(t)>0$、$\dot a(t)<0$（离散层另需 $S_\mathrm{sat}$） |
| B 过冲—过零型 | $\sigma(M_\mathrm{av})\subset\mathbb R_{<0}$ 为互异单根，无复根；某内部区间含 $3$ 个、其余内部区间各 $1$ 个、右端区间无根；$c_{r_{\max}}<0$ | 有限时刻过零后转负，按 $c_{r_{\max}}e^{r_{\max}t}\to0^-$ 趋于零，不满足 $a(t)>0$ | **不成立** |
| C 振荡型 | 各内部区间各 $1$ 个实根（留数均为负）、右端区间无根；此外恰含一对非实共轭根 $-\alpha\pm i\omega$（$\alpha,\omega>0$），合计 $M+1$ 个根 | 复根主导则阻尼振荡过零；最慢实根主导时 $c_{r_{\max}}<0$ 使 $a(t)$ 最终为负 | **不成立** |
| 重根边界 | $P$ 含重根（$M_\mathrm{av}$ 出现非平凡 Jordan 块或最小多项式重因子） | 含 $t^\ell e^{rt}$ 项，须按重数逐项判号；$M=1$、$4\lambda\tau=1$ 时 $r=-1/(2\tau)$，仍正且单调 | $M=1$ 重根仍属未相变临界边界；一般重根不归入三型 |

表中 A/B/C 名称按谱—留数状态统一命名：A 型全负实根单调节在原表旧称“未相变型”，此处不用旧称以免把固定旧核状态误读为完整相变结论；$C_1$ 列只表示固定旧核的无扩大化闭环阶段判据是否成立。按《差异动力学拉通》§8.4 命题 DF8.4 的阶段口径，$\mathrm{D0}\wedge C_1$ 只是阶段判定，不是完整五步差异动力学意义上的相变结论；要推出具体相变情形与相变条件，必须走完①–⑤完整差异动力学。原表 A 型旧称与 $C_1$ 列“成立”之间不再构成相变判据方向的张力：前者是旧核谱—留数标签，后者是阶段判据读数，二者都不是完整相变结论；旧核分型也不决定扩大化后的新核分型（DF8.4b）。另按 (W119) 与 $\Re r_k<0$，B 型过零后为负并趋于 $0^-$，故 $a(t)>0$ 失败；原表“$a(t)\to-\infty$”的字面极限写法不采，这里按根与留数公式直接给出行为，判据仍按阶段口径为“不成立”。表中三型与重根边界均针对固定旧核、无扩大化阶段；②扩大化按定义并入入环反馈效果，不入此表。

单指数 $M=1$（$w_1=1$）时 $P(z)=\tau z^2+z+\lambda$，闭环矩阵为

$$
M_\mathrm{av}=
\begin{pmatrix}
0&-\sqrt{\lambda/\tau}\\
\sqrt{\lambda/\tau}&-\tau^{-1}
\end{pmatrix},
$$

判别式 $\Delta:=1-4\lambda\tau$ 给出完整退化分型：

$$
\Delta>0:\ \text{两互异负实根（A）};\qquad
\Delta=0:\ \text{重根 }-\frac1{2\tau}\text{（边界）};\qquad
\Delta<0:\ \text{共轭复根 }-\frac1{2\tau}\pm i\frac{\sqrt{4\lambda\tau-1}}{2\tau}\text{（C）}.
\tag{W120}
$$

对应地，$4\lambda\tau<1$ 时由 (W119) 得两实指数项；$4\lambda\tau=1$ 时 $a(t)=a_0(1+t/(2\tau))e^{-t/(2\tau)}$，正且单调下降；$4\lambda\tau>1$ 时 $a(t)=a_0e^{-t/(2\tau)}[\cos(\omega t)+\frac{1}{2\tau\omega}\sin(\omega t)]$，其中 $\omega=\sqrt{4\lambda\tau-1}/(2\tau)$，阻尼振荡并有限时刻过零。

三型共有的谱隙与不能区分性如下。对任意正参数及 $\operatorname{Re}z\ge0$，

$$
\operatorname{Re}\bigl(z+\lambda\widehat K(z)\bigr)
=\operatorname{Re}z
+\lambda\sum_{\alpha=1}^{M}
\frac{w_\alpha(1+\tau_\alpha\operatorname{Re}z)}{\lvert1+z\tau_\alpha\rvert^2}>0,
$$

故 $P$ 的全部零点（从而 $\sigma(M_\mathrm{av})$ 的全部特征值）位于开左半平面。记 $\gamma_\mathrm{av}:=-\max\operatorname{Re}\sigma(M_\mathrm{av})>0$，则

$$
\gamma_\mathrm{av}>0\ \text{对 A、B、C 三型及 $M=1$ 重根边界均成立};\qquad
\text{仅由 }\gamma_\mathrm{av}>0\text{（或 }\gamma_W>0\text{）不能区分三型，也不能判 }C_1.
\tag{W121}
$$

进一步，固定 $\tau_\alpha$ 时核极点集 $\{p_\alpha\}=\sigma(-S)$ 在三型中相同；仅改变反馈强度 $\lambda$ 就可使同一核从 A 经边界变到 C。单指数例中取 $\tau=1$、$\lambda=4/25,1/4,25/64$，核极点始终为 $p=-1$，而闭环依次为 A（根 $-4/5,-1/5$）、重根边界（$r=-1/2$）、C（根 $-1/2\pm3i/8$）。故“核极点在负实轴（OU 型）”与“偏差谱隙为正”都不能决定 A/B/C。波侧要判定三型，至少须给出：① $\mathcal O_A$ 与 $(w_\alpha,\tau_\alpha,\lambda)$ 的规则识别；② $M_\mathrm{av}$（或等价闭环实现）的全部特征值、重数及其相对核极点区间的分布；③ 最慢根或重根 Jordan 主部的读出留数符号。仅有 $\gamma_W>0$、$\rho_W<1$、Hankel 秩或回路 Zeta 均不够。

#### 3.13.3 与 §7.4 因果谱表示、共享平均化核及 §3.12 的边界

1. **与 §7.4 谱测度分类的关系**：$M_\mathrm{av}$ 为有限维实矩阵，特征值集有限，恰由 $P$ 的 $M+1$ 个闭环根 $r_k$ 组成（核极点 $-s_\alpha$ 是隐藏块 $-S$ 的谱、即记忆核的极点，在耦合闭环中相消，不额外成为 $M_\mathrm{av}$ 的特征值）；对正参数全部闭环根满足 $\operatorname{Re}r_k<0$。因此本节的有限维多指数嵌入只有有限个负实轴核极点与有限个左半平面闭环根：它不含连续谱，不能自动给出 §7.4 正常态 OU 的连续谱分支；也不能给出虚轴非零模式 $\lambda=i\gamma_n$ 及超导态单一平台 $c_{ij}=0$ 下的 $K_{\mathrm{SC}}$ 零点尾。C 型复根对有 $\operatorname{Re}=-\alpha<0$，只是有限维阻尼振荡，不是无衰减虚轴模式；要得到虚轴模式须另给零耗散边界、相位介导结构或其它非耗散机制，并补齐 §7.4 的 $c_{ij}=0$ 与相应接口，波方案不提供这些条件。故复根不能推出外部零点谱、质数振荡或算术稳定性结论。

2. **与“正常态 OU 核”不同轴**：§7.4 的 OU 核是核本身的极点或连续谱落在负实轴；A/B/C 分型则看反馈后的闭环根与读出留数。单指数例已显示同一负实核极点可对应 A、边界或 C（(W121) 后段）。因此“负实轴核极点”不能充当 A 型判据，“A 型”也不能反过来等同于 §7.4 的正常态或已证超导态。

3. **共享平均化核的归一化不是自动的**：节点弦共享平均化核要求因果与归一化 $\int_0^\infty\mathcal K(t)\,dt=1$，即 $\widehat{\mathcal K}(0)=1$。本节嵌入中节点弦核满足 $\widehat K(0)=\sum_\alpha w_\alpha=1$，但波侧 Schur 核按 (W80) 符号为 $\widehat{\mathcal K}_C(z)=-\lambda\widehat K(z)$，于是 $\widehat{\mathcal K}_C(0)=-\lambda\ne1$（$\lambda>0$）。因此

$$
\widehat K(0)=1,\qquad \widehat{\mathcal K}_C(0)=-\lambda,\qquad
\int_0^\infty\mathcal K(t)\,dt=1\ \text{不能由 (W117)–(W119) 自动得到}.
\tag{W122}
$$

纯不衰减振荡项同样不满足普通函数意义下的归一化（《数学完整构造》§7.4），不能直接充当共享平均化核 $\mathcal K(t)$。归一化、符号约定与 $(w_\alpha,\tau_\alpha,\lambda)$ 的主模型识别仍属待推（缺口 14、31；W10、W15）。

4. **与 §3.12 的 $C_1$ 及五步链关系**：A/B/C 分型只覆盖固定旧核在无扩大化阶段的根型、留数与平均模符号；A 型的 $C_1$ 阶段判定仍以连续核（或离散 $S_\mathrm{sat}$）与 $\mathcal O_A$ 对 $a=1+\bar\pi$ 的识别为前提，②扩大化不入表，④危机化、$C_{①}$–$C_{⑤}$ 与完整 $\mathrm{DD}_5$ 均不由此得到。三型都有偏差谱隙并不改变 (W115)–(W116) 的边界：谱隙只给偏差扇区包络，平均模符号与负漂移须由 (W119) 的留数结构与 $\mathcal O_A$ 另判；A 型也不升级为完整 $\mathrm{C}_1$、完整相变结论或 $\mathrm{DD}_5$。

**不能推出什么（§3.13 边界汇总）**：

1. 不能把 (W117)–(W121) 当成新的 CQM 动力学规则或已从节点弦规则推出的参数识别；它只是给定 $(w_\alpha,\tau_\alpha,\lambda)$、$\mathcal O_A$ 与线性闭环实现后的条件性波侧重述。
2. 不能仅由核极点落在负实轴（OU 型）、$\gamma_W>0$、$\rho_W<1$、Hankel 秩或回路 Zeta 判定 A/B/C；A/B/C 取决于闭环根分布、重数与最慢读出留数符号。
3. 不能把三型共有的偏差谱隙当成 $C_1$；B/C 失败在平均模 $a(t)$ 的正性与单调性，不在偏差通道稳定。
4. 不能用 C 型复根推出外部零点谱、质数振荡、超导态质数核或算术稳定性结论；有限维左半平面复根只表示阻尼振荡。
5. 不能把 (W117) 的有限维嵌入等同于 §7.4 的连续谱或虚轴零点谱，也不能把 $\widehat{\mathcal K}_C(0)=-\lambda$ 直接当成归一化平均化核。
6. 不能由 A 型推出完整 $C_1$、$C_{①}$–$C_{⑤}$、②扩大化的新核动力学生成或 $\mathrm{DD}_5$；②扩大化按定义并入，不入分型表，(W116) 的边界不变。
7. 本小节不改变 (W10) 概率测度、主模型定义、节点弦权威文档、数值与任何缺口状态；新增待推项 W15 仅登记本接口的参数识别边界。


#### 3.13.4 离散步长下的 Cayley 步—留数对接与矩阵留数接口（构造）

§3.13.1–§3.13.3 给出连续时间标量闭环模型的谱—留数重述。节点弦的实际更新发生在离散事件步上，因此须说明 (W117) 的离散化如何与同一套谱投影、模态权重和留数对接，并明确它不是节点弦事件计数步的离散 Volterra 递推。本小节只处理梯形法（Crank–Nicolson）Cayley 步与线性矩阵读出，不引入新的节点弦规则，不改主模型与节点弦原分型表。

**（1）Cayley 步算子、谱映射与不变量。** 取步长 $\Delta t>0$，把 (W117) 的一阶实现写成 $\dot v=M_\mathrm{av}v$，$v_0=(a_0,0,\dots,0)^{\mathsf T}$，$a(t)=\mathcal O_Av$，作梯形步／Crank–Nicolson 步（参考文献 [13]）：

$$
\mathcal C_{\Delta t}
:=\left(I-\frac{\Delta t}{2}M_\mathrm{av}\right)^{-1}
\left(I+\frac{\Delta t}{2}M_\mathrm{av}\right),\quad
f_{\Delta t}(r):=\frac{2+\Delta t\,r}{2-\Delta t\,r},\quad
\varpi_k:=f_{\Delta t}(r_k),\quad
a_m^{(\Delta t)}:=a_0\left(\mathcal C_{\Delta t}^{\,m}\right)_{11}.
\tag{W123}
$$

由于 $\operatorname{Re}\sigma(M_\mathrm{av})<0$（(W121) 前的不等式），$I-\frac{\Delta t}{2}M_\mathrm{av}$ 对一切 $\Delta t>0$ 可逆，且 $\mathcal C_{\Delta t}=f_{\Delta t}(M_\mathrm{av})$。$f_{\Delta t}$ 是 $\sigma(M_\mathrm{av})$ 到 $\sigma(\mathcal C_{\Delta t})$ 的双射；对 $\operatorname{Re}r<0$ 与任意 $\Delta t>0$，

$$
\lvert 2+\Delta t\,r\rvert^2<\lvert 2-\Delta t\,r\rvert^2\iff \operatorname{Re}r<0,
$$

故 $|\varpi_k|<1$ 对全部 $k$ 成立，离散谱隙 $\gamma^\mathrm{d}_{\Delta t}:=1-\max_k|\varpi_k|>0$。又 $f_{\Delta t}$ 在 $(-\infty,0)$ 上严格递增（$f'_{\Delta t}(r)=4/(2-\Delta t\,r)^2>0$）且 $f'_{\Delta t}(r_k)\ne0$，故 $\mathcal C_{\Delta t}$ 与 $M_\mathrm{av}$ 共享每个特征值的 Riesz 谱投影 $P_k$ 与 Jordan 块尺寸。于是对 $P$ 的简单零点，

$$
\mathcal C_{\Delta t}=\sum_k\varpi_kP_k,\qquad
a_m^{(\Delta t)}=a_0\sum_{k=1}^{M+1}c_{r_k}\varpi_k^{\,m},\qquad
c_{r_k}=\frac{d_M(r_k)}{P'(r_k)},
$$

其中模态权重 $c_{r_k}$ 与 (W119) 的连续权重相同，不因离散化改变。若 $P$ 有重根，则以 $M_\mathrm{av}$ 与 $\mathcal C_{\Delta t}$ 的同一 Jordan 块和主部替代（如二重根时 $a_m^{(\Delta t)}$ 含 $(A_0+A_1m)\varpi^m$ 项），不能只用简单根公式。

**（2）离散特征多项式与映射极点区间。** 记

$$
s_\zeta:=\frac{2}{\Delta t}\frac{\zeta-1}{\zeta+1},\qquad
D_{\alpha,\Delta t}(\zeta):=\left(1+\frac{2\tau_\alpha}{\Delta t}\right)\zeta+\left(1-\frac{2\tau_\alpha}{\Delta t}\right),\qquad
\widetilde n_{\Delta t}(\zeta):=\sum_{\alpha=1}^{M}w_\alpha\prod_{\beta\ne\alpha}D_{\beta,\Delta t}(\zeta).
$$

$\mathcal C_{\Delta t}$ 的特征多项式为

$$
Q_{\Delta t}(\zeta):=(\zeta+1)^{M+1}P(s_\zeta)
=\frac{2}{\Delta t}(\zeta-1)\prod_{\alpha=1}^{M}D_{\alpha,\Delta t}(\zeta)+\lambda(\zeta+1)^2\widetilde n_{\Delta t}(\zeta).
\tag{W124}
$$

注意第二项为 $(\zeta+1)^2\widetilde n_{\Delta t}$ 而不是 $(\zeta+1)\widetilde n_{\Delta t}$（$\deg\widetilde n_{\Delta t}=M-1$，乘后与第一项同为 $M+1$ 次），且 $Q_{\Delta t}(1)=\lambda 2^{M+1}>0$、$Q_{\Delta t}(-1)\ne0$。$Q_{\Delta t}$ 的根恰为 $\varpi_k=f_{\Delta t}(r_k)$。记映射极点 $\widetilde p_\alpha:=f_{\Delta t}(p_\alpha)=\frac{1-2\tau_\alpha/\Delta t}{1+2\tau_\alpha/\Delta t}\in(-1,1)$。因为 $f_{\Delta t}$ 在 $(-\infty,0)$ 上严格递增且保持实轴序，原闭环根落在核极点区间 $(p_a,p_{a+1})$、$(p_M,0)$ 的个数等于 $\varpi_k$ 落在映射区间 $(\widetilde p_a,\widetilde p_{a+1})$、$(\widetilde p_M,1)$ 的个数；共轭复根仍映射为共轭复根。因此 §3.13.2 的 A/B/C 根型判别与重根边界（改用 $Q_{\Delta t}$ 与映射极点区间重述）保持不变。

**（3）生成函数与两种留数口径。** 由 $\mathcal C_{\Delta t}$ 的步进生成函数（$\zeta$ 为离散 $\zeta$-变换变量，不等于连续拉普拉斯变量 $z$），

$$
\mathcal G_{\Delta t}(\zeta)
:=\frac1{a_0}\sum_{m\ge0}a_m^{(\Delta t)}\zeta^{-m}
=\frac{2\zeta}{\Delta t}\,
\frac{\displaystyle\prod_{\alpha=1}^{M}D_{\alpha,\Delta t}(\zeta)
+\frac{\Delta t}{2}\lambda(\zeta+1)\widetilde n_{\Delta t}(\zeta)}
{Q_{\Delta t}(\zeta)}
=\sum_{k=1}^{M+1}c_{r_k}\frac{\zeta}{\zeta-\varpi_k}.
\tag{W125}
$$

其中分子须保留 $\frac{\Delta t}{2}\lambda(\zeta+1)\widetilde n_{\Delta t}$ 项，不能把连续拉普拉斯像 $\frac{a_0}{z+\lambda\widehat K(z)}$ 直接当作离散 $\zeta$-变换。若只取第二式，$\operatorname{Res}_{\zeta=\varpi_k}\mathcal G_{\Delta t}=c_{r_k}\varpi_k$；这与模态权重 $c_{r_k}=(P_k)_{11}$ 相差一个 $\varpi_k$ 因子，二者不可混用。

**（4）一般步长充分条件与单指数精确窗口。** 设 $P$ 的根均为简单实根，且 $0<\varpi_k<1$、最慢根 $r_{\max}$ 的留数 $c_{r_{\max}}>0$、其余 $c_{r_k}<0$，并记首步差 $D_0:=a_0-a_1^{(\Delta t)}=a_0[1-\sum_kc_{r_k}\varpi_k]>0$。由 $a_m^{(\Delta t)}/a_0-\varpi_{\max}^m=\sum_{k\ne\max}c_{r_k}(\varpi_k^m-\varpi_{\max}^m)\ge0$ 及 $[a_m^{(\Delta t)}-a_{m+1}^{(\Delta t)}]-D_0\varpi_{\max}^m=a_0\sum_{k\ne\max}c_{r_k}(1-\varpi_k)(\varpi_k^m-\varpi_{\max}^m)\ge0$，得

$$
a_m^{(\Delta t)}\ge a_0\varpi_{\max}^m>0,\qquad
a_m^{(\Delta t)}-a_{m+1}^{(\Delta t)}\ge D_0\varpi_{\max}^m>0\qquad(m\ge0).
\tag{W126}
$$

对 $M\ge2$，$0<\varpi_k<1$ 本身不能推出 $D_0>0$，故一般步长下留数符号与首步差必须单独核对。满足 $0<\varpi_k<1$ 而在前 $200$ 步出现 $183$ 个负项的 B 型核精确反例（依赖 (W123)–(W126) 的参数与步长）见 §9.1.5。

$M=1$（$w_1=1$）A 型（$\Delta:=1-4\lambda\tau>0$）有精确的充要窗口。记慢、快根 $r_\mathrm{s}>r_\mathrm{f}$（$r_\mathrm{s,f}=(-1\pm\sqrt\Delta)/(2\tau)$），令

$$
\Delta t_1:=\frac{2}{|r_\mathrm{f}|}=\frac{4\tau}{1+\sqrt\Delta},\qquad
\Delta t_2:=2\sqrt{\frac{\tau}{\lambda}},\qquad
\Delta t_3:=\frac{1+\sqrt{1+4\lambda\tau}}{\lambda},
\qquad
\Delta t_1<\Delta t_2<\Delta t_3 .
$$

则

$$
0<\Delta t\le\Delta t_2
\iff
a_m^{(\Delta t)}>0\ \text{且}\ a_{m+1}^{(\Delta t)}<a_m^{(\Delta t)}\quad(\forall m\ge0).
\tag{W127}
$$

证明要点：写 $x=\Delta t/(2\tau)$、$y=\Delta t^2\lambda/(4\tau)$，则 $\operatorname{tr}\mathcal C_{\Delta t}=2(1-y)/(1+x+y)$、$\det\mathcal C_{\Delta t}=(1-x+y)/(1+x+y)$，且 $a_1^{(\Delta t)}/a_0=(1+x-y)/(1+x+y)<1$（$y>0$）。条件 $\Delta t\le\Delta t_2$ 等价于 $y\le1$，也等价于 $\varpi_\mathrm{s}+\varpi_\mathrm{f}\ge0$ 即 $|\varpi_\mathrm{f}|\le\varpi_\mathrm{s}$；$\Delta t=\Delta t_1$ 是 $\varpi_\mathrm{f}=0$ 的边界，$\Delta t=\Delta t_3$ 是 $a_1^{(\Delta t)}=0$ 的边界。对 $\Delta t\in(\Delta t_1,\Delta t_2]$，记 $\varpi_\mathrm{s}>0$、$\beta:=-\varpi_\mathrm{f}\in(0,\varpi_\mathrm{s}]$，并记 $c:=|c_{r_\mathrm{f}}|$、$c_{r_\mathrm{s}}=1+c$，则奇偶步精确式为

$$
\frac{a_{2j}^{(\Delta t)}}{a_0}=(1+c)\varpi_\mathrm{s}^{2j}-c\beta^{2j},\qquad
\frac{a_{2j+1}^{(\Delta t)}}{a_0}=(1+c)\varpi_\mathrm{s}^{2j+1}+c\beta^{2j+1}.
$$

偶步正性由 $\beta\le\varpi_\mathrm{s}$ 得 $a_{2j}^{(\Delta t)}/a_0\ge\varpi_\mathrm{s}^{2j}>0$；相邻差在偶步为 $(1+c)\varpi_\mathrm{s}^{2j}(1-\varpi_\mathrm{s})-c\beta^{2j}(1+\beta)\ge\varpi_\mathrm{s}^{2j}[1-\varpi_\mathrm{s}(1+2c)]>0$，其中 $\varpi_\mathrm{s}(1+2c)$ 随 $\Delta t$ 增大而减小，且 $\varpi_\mathrm{s}(\Delta t_1)(1+2c)=1$，故在 $(\Delta t_1,\Delta t_2]$ 上严格小于 $1$（在 $\Delta t_1$ 处可直接核验序列正且严格递减）；奇步差为 $(1+c)\varpi_\mathrm{s}^{2j+1}(1-\varpi_\mathrm{s})+c\beta^{2j+1}(1+\beta)>0$。在 $0<\Delta t\le\Delta t_1$ 两特征值同为 $(0,1)$ 且 $c_{r_\mathrm{s}}>0>c_{r_\mathrm{f}}$、(W126) 的 $D_0>0$，结论同。若 $\Delta t>\Delta t_2$，则 $\beta>\varpi_\mathrm{s}$，快根项 $c_{r_\mathrm{f}}\varpi_\mathrm{f}^m$ 在 $m\to\infty$ 的偶子列主导并取负值，故正性与单调性同时失效。数值例：$\tau=1$、$\lambda=4/25$ 时 $\Delta t_1=5/2$、$\Delta t_2=5$；$\Delta t=5$ 时 $\varpi_\mathrm{s}=1/3$、$\varpi_\mathrm{f}=-1/3$，$a_{2j}^{(\Delta t)}/a_0=3^{-2j}$、$a_{2j+1}^{(\Delta t)}/a_0=\frac53 3^{-(2j+1)}$ 全正且严格递减；$\Delta t=6$ 时 $\varpi_\mathrm{s}=1/4$、$\varpi_\mathrm{f}=-7/17$，$a_4^{(\Delta t)}/a_0=-23381/5345344<0$ 且 $a_3^{(\Delta t)}>a_2^{(\Delta t)}$。

**（5）非标量／多通道线性矩阵留数接口。** 把 (W117) 的标量端口推广为线性矩阵读出 $H(s):=Y(sI-M_\mathrm{av})^{-1}B_\mathrm{in}$，其中 $Y$、$B_\mathrm{in}$ 为给定常数矩阵。设 $P$ 零点均为简单根，$P_k$ 为 $M_\mathrm{av}$ 的 Riesz 谱投影，则

$$
\mathsf R_k:=\operatorname{Res}_{s=r_k}H(s)=YP_kB_\mathrm{in},\qquad
H(s)=\sum_{k}\frac{\mathsf R_k}{s-r_k},\qquad
Y\mathcal C_{\Delta t}^{\,m}B_\mathrm{in}=\sum_k\varpi_k^{\,m}\mathsf R_k,\qquad
\sum_k\mathsf R_k=YB_\mathrm{in}.
\tag{W128}
$$

矩阵留数 $\mathsf R_k$ 与连续模态权重 $c_{r_k}$ 是不同对象：$c_{r_k}=(P_k)_{11}$ 是标量端口分量，$\mathsf R_k$ 是矩阵，必须对实际标量通道算 $\ell^{\mathsf T}\mathsf R_kb$（$\ell$ 为输出方向、$b$ 为输入方向），不能由 $\gamma^\mathrm{d}_{\Delta t}>0$ 或 $\mathsf R_k\succeq0$ 直接判定某个标量通道的正性与单调性。反例（仅作线性代数示例，明确不冒充正 $w_\alpha$ 标量核生成的 $M_\mathrm{av}$）：取 $M^\mathrm{ex}=\operatorname{diag}(-1,-4)$、$x_0=(1,1)^{\mathsf T}$、$Y^\mathrm{ex}=\begin{pmatrix}-3&4\\0&1\end{pmatrix}$，则

$$
Y^\mathrm{ex}(sI-M^\mathrm{ex})^{-1}x_0=\frac{1}{s+1}\binom{-3}{0}+\frac{1}{s+4}\binom{4}{1},\qquad
\binom{a(t)}{\delta(t)}=\binom{-3e^{-t}+4e^{-4t}}{e^{-4t}} .
$$

连续读出 $a(t)$ 在 $t_*=\frac13\ln\frac43$ 过零；对 $\Delta t=1/5$，$\varpi_1=9/11$、$\varpi_2=3/7$，$\rho(\mathcal C_{\Delta t})=9/11$、$\gamma^\mathrm{d}_{\Delta t}=2/11>0$，$\delta_m=(3/7)^m>0$ 衰减，但

$$
\frac{a_1^{(\Delta t)}}{a_0}=-3\cdot\frac{9}{11}+4\cdot\frac{3}{7}=-\frac{57}{77}<0;
\qquad
\mathsf R=\begin{pmatrix}1&2\\2&4\end{pmatrix}\succeq0,\ \ell=(1,-1)^{\mathsf T},\ b=(1,1)^{\mathsf T}\ \Longrightarrow\ \ell^{\mathsf T}\mathsf Rb=-3<0.
\tag{W129}
$$

因此多通道读出的正性／单调性须逐通道检验 $\ell^{\mathsf T}\mathsf R_kb$ 的符号与首步差，不能用谱隙、矩阵正性或最大特征值替代。

**不能推出什么（§3.13.4 边界）**：

1. (W123)–(W129) 只是 (W117) 的条件性离散化与线性留数接口，不是节点弦事件计数步的离散 Volterra 递推，也不等于 (W10) 的 $S_\mathrm{sat}$ 或任何新的主模型规则；Cayley 步参数 $\Delta t$ 不是节点弦时间步。
2. 未给出 $\mathcal O_A$、$(w_\alpha,\tau_\alpha,\lambda)$ 与主模型规则的逐项识别（缺口 9、14、19、31）；重根、B/C 型与一般步长下的正性—单调性也不能仅由谱隙或 $0<\varpi_k<1$ 推出。
3. 矩阵留数接口只对线性有限维实现成立；跨阈值、支撑跳变、R1、非线性路径与多通道正实性未覆盖；W15 不记为整体闭合。
4. 不改变 (W10) 概率测度、主模型缺口状态、节点弦原分型表与 §7.4 谱表示边界；也不推出完整 $\mathrm C_1$、完整五步判据 $\mathrm C_{①}$–$\mathrm C_{⑤}$ 或 $\mathrm{DD}_5$。


### [条件命题] 3.14 能动张量原型的波侧二阶矩读出接口（构造）

《CQM_探索_节点弦_供需张量方案与算术张量几何分析》§5.2 与《差异动力学第一性拉通》§6（DF6.1–DF6.3）在五通道零和空间 $H=\{x\in\mathbb R^5:\mathbf 1_5^{\mathsf T}x=0\}$ 上给出候选能动张量原型：由五通道流矩阵 $X$、非负节点对耦合 $G_{ij}=G_{ji}\ge0$ 与图拉普拉斯 $L_\mathrm{gr}$ 定义 $\mathcal Q=XL_\mathrm{gr}X^{\mathsf T}$，并由共同模 $\xi=\frac1{|V|}\sum_i x_i$ 的定向相干项、残余涨落项与空间差分项组成 $\mathscr T_\mathrm{em}$。那些构造以给定节点流 $x_i\in H$ 及其系综二阶矩为出发点，尚未涉及这些流如何从波侧结果概率读出。本小节只补一个**条件性波侧二阶矩读出接口**：以 (W4)/(W10) 的模方概率为出发点，把逐结果五通道读出的一、二阶矩重排为 DF6.3 的三项代数结构，给出精确恒等式与边界。本节不建立两方案统一桥，不重定义五通道账目、$A_4$ 根系、$C_4$ 或 $\Theta$，不新增概率规则，也不把任何结果提升为物理时空能动张量。

#### 3.14.1 结果—账目读出与单节点一、二阶矩

对节点 $i\in V$，沿用 (W3) 的结果空间 $\Omega_i(\mathcal R_\mathrm{live})$（含产出分支的 $\ast$、增殖分支的 $f>F_i$、连接分支的 $t$ 及相应失败标签），记结果概率 $p_i(\omega):=|\langle\omega|\Psi_i\rangle|^2$，其具体分布由 (W4)–(W10) 给出。**条件性输入**：给定逐结果读出映射

$$
x_i:\ \Omega_i(\mathcal R_\mathrm{live})\to H,
$$

即把每个结果 $\omega$ 读成五通道零和账目向量 $x_i(\omega)$。$x_i(\omega)$ 是读出输入，不是由 $|\Psi_i\rangle$ 推出的账目定义；不给定它时本小节结论不适用。定义对角读出算符

$$
\hat{\mathsf x}_i:=\sum_{\omega\in\Omega_i(\mathcal R_\mathrm{live})}x_i(\omega)\,|\omega\rangle\langle\omega|,
\qquad
\mathsf m_i:=\langle\Psi_i|\hat{\mathsf x}_i|\Psi_i\rangle=\sum_\omega p_i(\omega)x_i(\omega),
$$

$$
\mathsf C_i:=\langle\Psi_i|\hat{\mathsf x}_i\hat{\mathsf x}_i^{\mathsf T}|\Psi_i\rangle-\mathsf m_i\mathsf m_i^{\mathsf T}
=\sum_\omega p_i(\omega)\bigl(x_i(\omega)-\mathsf m_i\bigr)\bigl(x_i(\omega)-\mathsf m_i\bigr)^{\mathsf T}.
\tag{W130}
$$

因 $\hat{\mathsf x}_i$ 在结果基下对角，$\mathsf m_i$、$\mathsf C_i$ 只依赖模方概率 $p_i(\omega)$，不依赖 (W4) 的相位；且 $\mathsf m_i\in H$，$\mathsf C_i\in\operatorname{Sym}^2H$、$\mathsf C_i\succeq0$。若允许非对角读出算符，$\mathsf m_i$ 与二阶矩将出现 $\bar c_{i\omega}c_{i\omega'}$ 型相干项，属 W6 的相位可观测性边界，本小节不纳入。

#### 3.14.2 节点间相关与乘积态下的二阶矩分解

记节点集 $V$、节点数 $N_v:=|V|$，设 $G_{ij}=G_{ji}\ge0$（$i\ne j$），$d_i^\mathrm{gr}:=\sum_{j\ne i}G_{ij}$，$d_\mathrm{norm}^\mathrm{gr}:=\frac1{N_v}\sum_{i\in V}d_i^\mathrm{gr}>0$。把各节点结果视为联合随机变量 $\boldsymbol\omega=(\omega_i)_{i\in V}$，记 $X_i:=x_i(\omega_i)$、$\mathsf m_i:=\mathbb E[X_i]$、$\mathsf C_{ij}:=\mathbb E[(X_i-\mathsf m_i)(X_j-\mathsf m_j)^{\mathsf T}]$（$i=j$ 时回到 $\mathsf C_{ii}=\mathsf C_i$），并按 DF6 的读法记

$$
\xi:=\frac1{N_v}\sum_{i\in V}X_i,\qquad
\mathcal Q^\Psi:=\sum_{i<j}G_{ij}(X_i-X_j)(X_i-X_j)^{\mathsf T}.
$$

则对任意联合分布（不要求独立）有精确恒等式

$$
\mathbb E[\xi\xi^{\mathsf T}]
=\bar{\mathsf m}\bar{\mathsf m}^{\mathsf T}+\frac{1}{N_v^2}\sum_{i,j\in V}\mathsf C_{ij},
\qquad
\bar{\mathsf m}:=\frac1{N_v}\sum_i\mathsf m_i,
$$

$$
\mathbb E[\mathcal Q^\Psi]
=\mathcal Q(\mathsf m)+\sum_{i<j}G_{ij}\bigl(\mathsf C_i+\mathsf C_j-\mathsf C_{ij}-\mathsf C_{ji}\bigr),
\qquad
\mathcal Q(\mathsf m):=\sum_{i<j}G_{ij}(\mathsf m_i-\mathsf m_j)(\mathsf m_i-\mathsf m_j)^{\mathsf T}.
\tag{W131}
$$

**乘积态情形**：若多体波态为乘积态 $|\Psi_\mathrm{prod}\rangle=\bigotimes_{i\in V}|\Psi_i\rangle$（各节点结果独立），则 $\mathsf C_{ij}=0$（$i\ne j$），于是

$$
\mathbb E[\xi\xi^{\mathsf T}]=\bar{\mathsf m}\bar{\mathsf m}^{\mathsf T}+\frac{1}{N_v^2}\sum_i\mathsf C_i,
\qquad
\mathbb E[\mathcal Q^\Psi]=\mathcal Q(\mathsf m)+\sum_i d_i^\mathrm{gr}\mathsf C_i.
\tag{W132}
$$

若多体波态为闭环型或混合型强连通块（§3.7.2–§3.7.3）所给的非乘积条件态，节点间一般存在 $\mathsf C_{ij}\ne0$，必须使用 (W131)；乘积态式 (W132) 不适用。

#### 3.14.3 波侧能动张量原型的三部重排与性质

给定常数 $\beta_\mathrm{gr}>0$ 与 $d_\mathrm{norm}^\mathrm{gr}>0$，仿 DF6.3 的 $\mathscr T_\mathrm{em}$ 定义**波侧条件原型**

$$
\mathsf T_\mathrm{em}^\Psi:=\mathbb E[\xi\xi^{\mathsf T}]+\frac{\beta_\mathrm{gr}}{d_\mathrm{norm}^\mathrm{gr}}\mathbb E[\mathcal Q^\Psi].
\tag{W133}
$$

在乘积态下代入 (W132) 得

$$
\mathsf T_\mathrm{em}^\Psi
=\underbrace{\bar{\mathsf m}\bar{\mathsf m}^{\mathsf T}}_{\text{(I) 定向相干项}}
+\underbrace{\frac{\beta_\mathrm{gr}}{d_\mathrm{norm}^\mathrm{gr}}\mathcal Q(\mathsf m)}_{\text{(III) 平均差分梯度项}}
+\underbrace{\sum_{i\in V}w_i\mathsf C_i}_{\text{(II) 波侧协方差项}},
\qquad
w_i:=\frac{1}{N_v^2}+\frac{\beta_\mathrm{gr}}{d_\mathrm{norm}^\mathrm{gr}}\,d_i^\mathrm{gr}>0.
\tag{W134}
$$

其中 (I)+(III) 就是把 DF6.3 的瞬时原型 $\mathscr T_\mathrm{em}^\mathrm{inst}$ 中的确定性流换成波侧平均读出 $\mathsf m_i$ 后的表达式（若 $\mathsf C_i=0$ 则 (W134) 精确回到瞬时原型）；(II) 是单节点读出协方差按节点权重 $w_i$ 的加权和。若改按 DF6.3 原分组，则 $\Sigma_\xi=\operatorname{Cov}(\xi)=\frac{1}{N_v^2}\sum_i\mathsf C_i$ 进 (II)，而 $\frac{\beta_\mathrm{gr}}{d_\mathrm{norm}^\mathrm{gr}}\sum_i d_i^\mathrm{gr}\mathsf C_i$ 留在 (III) 内；两种写法代数恒等，只是把“空间差分”与“波侧涨落”按来源分开，不是新增物理项。由 (W130) 的 $\mathsf C_i\succeq0$ 与 $G_{ij}\ge0$ 立即得到：

1. **零和与半正定**：若所有 $x_i(\omega)\in H$，则 $\mathsf T_\mathrm{em}^\Psi\in\operatorname{Sym}^2H$、$\mathsf T_\mathrm{em}^\Psi\mathbf 1_5=0$、$\mathsf T_\mathrm{em}^\Psi|_H\succeq0$；三个分项各自对称、零和、半正定。对一般联合分布（不要求乘积态），(W131) 代入 (W133) 后仍是 $\mathbb E[\xi\xi^{\mathsf T}]+\frac{\beta_\mathrm{gr}}{d_\mathrm{norm}^\mathrm{gr}}\mathbb E[\mathcal Q^\Psi]$，即两个半正定外积期望的非负组合，故零和与半正定同样成立。
2. **等度与共同协方差**：若节点图等度（$d_i^\mathrm{gr}\equiv d$），则 $w_i=1/N_v^2+\beta_\mathrm{gr}$；若进一步每个节点的读出协方差相同 $\mathsf C_i\equiv\mathsf C$，则 (II) $=(1/N_v+\beta_\mathrm{gr}N_v)\mathsf C$。
3. **$S_5$ 等变残余底（条件性）**：若各节点读出分布关于通道置换群 $S_5$ 不变，则 $\mathsf m_i=0$、$\mathsf C_i=\frac{\rho_i}{4}K$（$\rho_i:=\operatorname{tr}\mathsf C_i$、$K=I_5-\frac15J_5$），(W134) 化为
$$
\mathsf T_\mathrm{em}^\Psi=\frac14\left[\frac{1}{N_v^2}\sum_i\rho_i+\frac{\beta_\mathrm{gr}}{d_\mathrm{norm}^\mathrm{gr}}\sum_i d_i^\mathrm{gr}\rho_i\right]K;
$$
若所有 $\rho_i\equiv\rho$，则 $\mathsf T_\mathrm{em}^\Psi=\left(\frac1{N_v}+\beta_\mathrm{gr}N_v\right)\frac{\rho}{4}K$，与等权 $\Theta$ 共形。这里 $\rho$ 是波侧读出二阶矩强度，不是对 DF6.3 中 $\rho_T$ 或 $C_\xi$ 的数值推导；$S_5$ 不变性只是条件假设。
4. **迹读出与不坍缩**：$\operatorname{tr}\mathsf T_\mathrm{em}^\Psi=\|\bar{\mathsf m}\|^2+\frac{\beta_\mathrm{gr}}{d_\mathrm{norm}^\mathrm{gr}}\sum_{i<j}G_{ij}\|\mathsf m_i-\mathsf m_j\|^2+\sum_i w_i\operatorname{tr}\mathsf C_i$。当平均读出已空间平均化（$\mathsf m_i\equiv\bar{\mathsf m}$）而 $\mathcal Q(\mathsf m)=0$ 时，(W134) 退为 $\bar{\mathsf m}\bar{\mathsf m}^{\mathsf T}+\sum_iw_i\mathsf C_i$；只要某个 $\mathsf C_i\ne0$ 或 $\bar{\mathsf m}\ne0$，原型不坍缩为零。这与 DF6.3 的残余温度底非坍缩在代数上同型，但这里的残余来自波侧结果协方差而非外置浴假设，其数值仍待定。

**不能推出什么（§3.14 边界）**：

1. 不能把 (W130)–(W134) 当成五通道账目 $x_i$、$A_4/C_4$、$\Theta$ 或 $\mathscr T_\mathrm{em}$ 的推导：结果—账目映射 $x_i(\omega)$ 是条件性输入，未从主模型账目或波态唯一确定；$G_{ij}$、$\beta_\mathrm{gr}$ 与 $d_\mathrm{norm}^\mathrm{gr}$ 的动力学也未由波方案给出。
2. 不能把 $\mathsf T_\mathrm{em}^\Psi$ 称为物理时空能动张量 $T_{\mu\nu}$：它是 $H$ 上的零和对称半正定张量（$5\times5$、$H$ 上秩 $\le4$），没有洛伦兹号差、时空指标或 $\nabla_\mu T^{\mu\nu}=0$ 场方程。
3. 不能由 (W134) 的 $S_5$ 情形式推出 $\rho_T$、$C_\xi$ 或 $w=C_\xi/5$ 的数值定标，也不能推出 $A_4$ 相变或温度数值；$S_5$ 不变性只是假设前提。
4. 乘积态公式依赖节点间结果独立；一般相关或纠缠波态须用 (W131) 的 $\mathsf C_{ij}$，而波方案未给出多体闭环或混合型的联合分步分布；非对角读出的相干项属 W6，未纳入；跨事件步的动力学演化未给出。
5. §3.13.4 的线性矩阵留数 $\mathsf R_k$ (W128) 是线性读出量，不能替代本节二阶矩协方差 (W130)；两者接口层级不同。
6. 本节不建立波函数方案与供需张量方案的统一桥、不合并两方案公式编号与概率规则；不改变 (W10)、主模型定义与任何缺口状态；新增待推项 W16。


### [条件命题] 3.15 逐结果五通道账目读出的规则实现与二阶矩闭式（构造）

§3.14 把逐结果读出 $x_i(\omega)\in H$ 作为条件性输入，没有把它接到主模型账目更新上。本小节承接该节，利用主模型 §2 的单步层账目更新、§7.6 的五通道零和流定义与供需张量方案 §2.5 的根步表，对**执行事件的节点**给出一个规则化读出约定：取该节点本次自身事件在层账目中的增量 $\Delta x_i(\omega)$ 为读出。由此均值与协方差完全由 (W10) 的五类概率、$\rho_i(f)$、$\mu_{i\to t}$、$P_i$、$E_i$ 与目标代价决定。仍是条件性读出约定，不新增主模型规则，不改五通道账目定义、$A_4$、$C_4$ 或 $\Theta$，也不把读出提升为物理时空 $T_{\mu\nu}$ 的组成部分；多节点联合读出与跨事件步传播列 W17。

#### 3.15.1 单事件层账目的根步读出

按通道顺序 $(\text{产},\text{持},\text{收},\text{支},\text{余})$，记五通道标准基为 $e_a$，定义三个通道方向

$$
\rho_\text{产}:=e_\text{产}-e_\text{余},\qquad
\rho_\text{持}:=e_\text{余}-e_\text{持},\qquad
\rho_\text{支}:=e_\text{余}-e_\text{支}.
$$

三者都属于 $H$。按主模型 §7.6 的单根 $\alpha_1=e_\text{产}-e_\text{持}$、$\alpha_2=e_\text{持}-e_\text{收}$、$\alpha_3=e_\text{收}-e_\text{支}$、$\alpha_4=e_\text{支}-e_\text{余}$，有

$$
\rho_\text{产}=\alpha_1+\alpha_2+\alpha_3+\alpha_4,\qquad
\rho_\text{持}=-(\alpha_2+\alpha_3+\alpha_4),\qquad
\rho_\text{支}=-\alpha_4,
$$

即它们是 $A_4$ 根格中的有符号根方向，与《CQM_探索_节点弦_供需张量方案与算术张量几何分析》§2.5 的“产出／维持／支付”根步表逐项一致。每步必付的维持代价给出确定性向量 $E_i\rho_\text{持}$；产出给出 $P_i\rho_\text{产}$；增殖成功或连接成功的支付给出 $Y_i\rho_\text{支}$。

设节点 $i$ 的当前前态给定 $(F_i,P_i,E_i=hF_i,K_i,\mathcal R_\mathrm{live},B_i)$，结果 $\omega$ 按 (W3) 取 $\ast$、$(\text{增},f)$ 或 $(\text{连},t)$（候选集为空时取 $\varnothing$）。记产出指示 $Z_i(\omega):=\mathbf 1_{\{\omega=\ast\}}$，并定义支付额变量

$$
Y_i(\omega):=
\begin{cases}
h(f-F_i)=hk,&\omega=(\text{增},f),\ 1\le k=f-F_i\le K_i,\\[2pt]
E_{i\to t},&\omega=(\text{连},t),\ t\in\mathcal E_i^\circ(\mathcal R_\mathrm{live},B_i),\\[2pt]
0,&\text{其余结果（含增殖失败、连接失败）}.
\end{cases}
$$

在 $t\in\mathcal E_i^\circ$ 上 $E_{i\to t}=\min(E_t,P_i)=E_t$（候选集上 $E_t\le P_i$）。定义本事件的**规则化单事件账目读出**

$$
\Delta x_i(\omega)
:=E_i\rho_\text{持}+P_i Z_i(\omega)\rho_\text{产}+Y_i(\omega)\rho_\text{支}\in H .
\tag{W135}
$$

按结果展开如下（候选集 $\mathcal E_i^\mathrm{c}=\varnothing$ 时取连接失败行）：

| 结果 $\omega$ | 条件 | $\Delta x_i(\omega)$ |
|:---|:---|:---|
| 产出 $\ast$ | $\omega=\ast$ | $E_i\rho_\text{持}+P_i\rho_\text{产}$ |
| 增殖成功 $(\text{增},f)$ | $1\le k=f-F_i\le K_i$ | $E_i\rho_\text{持}+hk\,\rho_\text{支}$ |
| 增殖失败 $(\text{增},f)$ | $k=f-F_i>K_i$ | $E_i\rho_\text{持}$ |
| 连接成功 $(\text{连},t)$ | $t\in\mathcal E_i^\circ$ | $E_i\rho_\text{持}+E_{i\to t}\rho_\text{支}$ |
| 连接失败 $(\text{连},t)$ 或 $\varnothing$ | $t\notin\mathcal E_i^\circ$ | $E_i\rho_\text{持}$ |

与主模型层账目逐项核对：按通道序 $(\text{产},\text{持},\text{收},\text{支},\text{余})$，产出时 $\Delta x_i=(P_i,-E_i,0,0,E_i-P_i)$；增殖成功或连接成功时 $\Delta x_i=(0,-E_i,0,-Y_i,E_i+Y_i)$；增失败或连失败时 $\Delta x_i=(0,-E_i,0,0,E_i)$，与主模型 §2 的层账目更新一致。因 $Z_iY_i=0$（产出不支付，成功支付不产出），(W135) 是“确定性维持项 + 产出指示项 + 非负支付项”的互斥线性组合。

**范围说明**：本节读出的是执行节点**自身事件**的单事件层增量。按 H3，每步只有一个执行节点；目标节点收到的收入转移 $E_{i\to t}(e_\text{收}-e_\text{余})$ 属于目标节点的层账目，不在执行节点的 $\Delta x_i(\omega)$ 内。本小节选定的 $\Delta x_i(\omega)$ 是由主模型账目更新与 (W10) 概率固定的一个规范候选，不是所有可能读出的唯一选择（层累计值、历史余额等读出规范未在此比较）；在固定前态下，取 $x_i(\omega)=\Delta x_i(\omega)$ 后 §3.14 的 (W130)–(W134) 全部适用。

#### 3.15.2 均值、协方差与二阶矩闭式

记 $q:=q_{i,\text{产}}$，并定义支付额的一、二阶矩

$$
\begin{aligned}
\mu_i:=\mathbb E[Y_i]
&=h\sum_{k=1}^{K_i}q_{i,\text{增}}\,\rho_i(F_i+k)\,k
+\sum_{t\in\mathcal E_i^\circ}q_{i,\text{连}}\,\mu_{i\to t}\,E_{i\to t},\\
\nu_i:=\mathbb E[Y_i^2]
&=h^2\sum_{k=1}^{K_i}q_{i,\text{增}}\,\rho_i(F_i+k)\,k^2
+\sum_{t\in\mathcal E_i^\circ}q_{i,\text{连}}\,\mu_{i\to t}\,E_{i\to t}^2.
\end{aligned}
\tag{W136}
$$

空和取 $0$（$K_i=0$ 或 $\mathcal E_i^\circ=\varnothing$）；这里用了 (W10) 的 $p_\text{增}^\text{成}=q_{i,\text{增}}\sum_k\rho_i(F_i+k)$ 与 $p_\text{连}^\text{成}=q_{i,\text{连}}\sum_{t\in\mathcal E_i^\circ}\mu_{i\to t}$。由 $\mathbb E[Z_i]=q$、$Z_iY_i=0$ 与 $Z_i^2=Z_i$ 得

$$
\mathsf m_i=\mathbb E[\Delta x_i]
=E_i\rho_\text{持}+qP_i\rho_\text{产}+\mu_i\rho_\text{支}.
\tag{W137}
$$

又 $\operatorname{Cov}(P_iZ_i,Y_i)=P_i(\mathbb E[Z_iY_i]-q\mu_i)=-q\mu_iP_i$；指示变量的方差用标准范畴 one-hot 协方差 $\operatorname{Var}(Z_i)=q(1-q)$（参考文献 [23]），得

$$
\begin{aligned}
\mathsf C_i
&=\operatorname{Cov}(\Delta x_i)\\
&=q(1-q)P_i^2\,\rho_\text{产}\rho_\text{产}^{\mathsf T}
+(\nu_i-\mu_i^2)\,\rho_\text{支}\rho_\text{支}^{\mathsf T}
-q\mu_iP_i\left(\rho_\text{产}\rho_\text{支}^{\mathsf T}+\rho_\text{支}\rho_\text{产}^{\mathsf T}\right)\\
&=A_i\Sigma_iA_i^{\mathsf T},\qquad
A_i:=\bigl(P_i\rho_\text{产}\ \ \rho_\text{支}\bigr),\quad
\Sigma_i:=\begin{pmatrix}q(1-q)&-q\mu_i\\-q\mu_i&\nu_i-\mu_i^2\end{pmatrix}.
\end{aligned}
\tag{W138}
$$

由 $Y_i\ge0$、$Z_iY_i=0$ 与 $\Pr(Y_i>0)\le 1-q$，Cauchy–Schwarz 给 $\mu_i^2\le\nu_i\Pr(Y_i>0)\le(1-q)\nu_i$，故

$$
\det\Sigma_i=q\bigl[(1-q)\nu_i-\mu_i^2\bigr]\ge0,\qquad
\operatorname{tr}\Sigma_i=q(1-q)+(\nu_i-\mu_i^2)\ge0,
$$

从而 $\Sigma_i\succeq0$、$\mathsf C_i\succeq0$，且 $\mathsf C_i$ 的像含于 $\operatorname{span}\{\rho_\text{产},\rho_\text{支}\}$、秩至多 $2$。由于 $\|\rho_\text{产}\|^2=\|\rho_\text{支}\|^2=2$、$\rho_\text{产}\cdot\rho_\text{支}=-1$，迹读出为

$$
\operatorname{tr}\mathsf C_i
=2q(1-q)P_i^2+2(\nu_i-\mu_i^2)+2q\mu_iP_i.
\tag{W139}
$$

由此直接得到几个特例与接口：

- **无成功支付**（$\mu_i=\nu_i=0$）：$\mathsf C_i=q(1-q)P_i^2\rho_\text{产}\rho_\text{产}^{\mathsf T}$，只剩产出的二元不确定性；若同时 $q=0$，则 $\mathsf C_i=0$、$\Delta x_i=E_i\rho_\text{持}$ 为确定向量。
- **纯支付**（$q=0$）：$\mathsf C_i=(\nu_i-\mu_i^2)\rho_\text{支}\rho_\text{支}^{\mathsf T}$。
- **代入 §3.14**：在形式乘积态下将 (W137)–(W138) 代入 (W132)/(W134)，波侧原型写成
  $$
  \mathsf T_\mathrm{em}^\Psi
  =\bar{\mathsf m}\bar{\mathsf m}^{\mathsf T}
  +\frac{\beta_\mathrm{gr}}{d_\mathrm{norm}^\mathrm{gr}}\mathcal Q(\mathsf m)
  +\sum_{i\in V}w_i\mathsf C_i,
  $$
  其中每个 $\mathsf C_i$ 支撑在 $\operatorname{span}\{\rho_\text{产},\rho_\text{支}\}$、秩至多 $2$；原型的波侧协方差项在该规范读出下只沿“产出方向”与“支付方向”张成，不含其他通道方向。这是 (W130)–(W134) 在该读出约定下的具体化，不是新的张量项。
- **$S_5$ 等变不是自动的**：$\mathsf m_i$ 含确定性维持项 $E_i\rho_\text{持}$（$S_5$ 不变的 $H$ 向量只有 $0$），且 $\rho_\text{产},\rho_\text{支}$ 固定了产、余、支通道方向；故 §3.14 第 3 条的 $S_5$ 共形底只是独立条件模型，不能声称已由主模型账目或本规范读出生成。

**不能推出什么（§3.15 边界）**：

1. 只覆盖执行节点自身事件的单事件层增量读出；不覆盖同一全局步中目标节点接收收入 $E_{i\to t}(e_\text{收}-e_\text{余})$ 的账目、节点间联合结果分布与 $\mathsf C_{ij}$、跨事件步累计协方差、停时与 R1 删点。
2. 不推出 $q_i$、$\rho_i(f)$、$\mu_{i\to t}$、$P_i$、$K_i$ 或 $E_i$ 的函数形式与数值；不推出 $q_i$ 的更新律或调度核 $\kappa_\mathrm{sch}$。
3. 不推导五通道账目定义、$A_4/C_4$、$\Theta$、$\mathcal Q$ 或物理 $T_{\mu\nu}$，不推出 $\nabla_\mu T^{\mu\nu}=0$、温度数值或相变；供需张量方案 §2.5 的根步表只作通道方向对照，不建立统一桥、不合并公式编号或概率规则。
4. 仅在形式乘积态下可代入 (W132)/(W134)；一般相关或纠缠波态的 $\mathsf C_{ij}$、非对角读出相干项（W6）与跨事件步动力学仍未给出，列 W17；W16 保留编号且不记为整体闭合。
5. 不改变 (W10) 概率测度、主模型定义、节点弦权威文档、数值、缺口状态与 §3.14 的既有边界；本节新增待推项 W17。


### [条件命题] 3.16 单全局步多节点联合读出与交叉协方差（构造）

§3.15 只处理执行节点自身事件的单节点读出。按 H3，一个全局步只有一个执行节点 $i$；若执行节点的连接成功，目标节点还要接收收入并更新其层账目。本小节在**条件于全局步选中执行节点 $i$ 及其前态**的前提下，把 (W135) 扩展为该步的多节点联合读出，给出目标收入、执行节点—目标交叉协方差与目标—目标交叉协方差的闭式，并代入 §3.14 的一般联合分布恒等式 (W131)；不推导节点被选中的调度概率，也不做跨事件步平均。调度核 $\kappa_\mathrm{sch}$ 仍归主模型，本小节只给出条件单步联合读数。

#### 3.16.1 单全局步的联合读出

固定执行节点 $i$ 与前态 $(F_i,P_i,E_i,K_i,\mathcal R_\mathrm{live},B_i)$。记该步执行节点的可成功连接目标集为 $S_i:=\mathcal E_i^\circ(\mathcal R_\mathrm{live},B_i)$（不含 $i$；可能为空），并对 $t\in S_i$ 记

$$
c_t:=E_{i\to t}=E_t,\qquad p_t:=q_{i,\text{连}}\mu_{i\to t},\qquad
\tau_\text{收}:=e_\text{收}-e_\text{余}\in H .
$$

令 $I_t:=\mathbf 1_{\{\text{本步连接成功且目标为 }t\}}$（$t\in S_i$）。$I_t$ 之间两两互斥，且与产出指示 $Z_i$、增殖成功分支互斥；$\Pr(I_t=1)=p_t$，$\sum_{t\in S_i}p_t=p_\text{连}^\text{成}$。定义该全局步各节点的层增量读出

$$
X_i:=\Delta x_i=E_i\rho_\text{持}+P_iZ_i\rho_\text{产}+Y_i\rho_\text{支},
\qquad
X_t:=c_t I_t\,\tau_\text{收}\quad(t\in S_i),
\qquad
X_a:=0\quad\bigl(a\notin\{i\}\cup S_i\bigr).
\tag{W140}
$$

这里 $X_i$ 就是 (W135)，其中 $Y_i=hk$（增殖成功 $k$）或 $c_t$（$I_t=1$）或 $0$；$X_t$ 是主模型目标节点收入转移 $E_{i\to t}(e_\text{收}-e_\text{余})$ 的层账目。对 $a\notin\{i\}\cup S_i$，本步不执行事件也不接收收入，故层增量为 $0$。当 $S_i=\varnothing$ 时，(W140) 退化为只有 $X_i$ 非零。

在给定执行节点 $i$ 的条件下，记 $q:=q_{i,\text{产}}$，并令 $\mu_i,\nu_i$ 仍由 (W136) 给出。各节点均值为

$$
\mathsf m_i=E_i\rho_\text{持}+qP_i\rho_\text{产}+\mu_i\rho_\text{支},
\qquad
\mathsf m_t=p_tc_t\tau_\text{收}\ (t\in S_i),
\qquad
\mathsf m_a=0\quad\bigl(a\notin\{i\}\cup S_i\bigr).
\tag{W141}
$$

注意 $\mathsf m_i$ 已含确定性维持项与全部支付（增殖支付 + 连接支付）的均值，而目标节点均值只来自连接收入。

#### 3.16.2 交叉协方差闭式

由 (W140)–(W141) 得各节点协方差块。执行节点自身块仍为 (W138)：

$$
\mathsf C_{ii}
=q(1-q)P_i^2\,\rho_\text{产}\rho_\text{产}^{\mathsf T}
+(\nu_i-\mu_i^2)\,\rho_\text{支}\rho_\text{支}^{\mathsf T}
-q\mu_iP_i\bigl(\rho_\text{产}\rho_\text{支}^{\mathsf T}+\rho_\text{支}\rho_\text{产}^{\mathsf T}\bigr)
$$

（其中 $q:=q_{i,\text{产}}$）。目标节点及节点间交叉块为

$$
\begin{aligned}
\mathsf C_{tt}
&=p_t(1-p_t)c_t^2\,\tau_\text{收}\tau_\text{收}^{\mathsf T},\\[2pt]
\mathsf C_{it}
&=p_tc_t\Bigl[-qP_i\rho_\text{产}+(c_t-\mu_i)\rho_\text{支}\Bigr]\tau_\text{收}^{\mathsf T},
\qquad
\mathsf C_{ti}=\mathsf C_{it}^{\mathsf T},\\[2pt]
\mathsf C_{ts}
&=-p_tp_sc_tc_s\,\tau_\text{收}\tau_\text{收}^{\mathsf T}
\quad(t,s\in S_i,\ t\ne s),\\[2pt]
\mathsf C_{ab}&=0\quad\text{其余情形}.
\end{aligned}
\tag{W142}
$$

其中用了 $\operatorname{Cov}(P_iZ_i,I_t)=-qP_i p_t$、$\operatorname{Cov}(Y_i,I_t)=p_t(c_t-\mu_i)$（因 $Y_iI_t=c_tI_t$ 且 $\mathbb E[Y_iI_t]=c_t p_t$，增殖成功分支与 $I_t$ 互斥而计入 $\mu_i$）以及 $I_tI_s=0$（$t\ne s$）。$\mathsf C_{tt}$ 与 $\mathsf C_{ts}$ 都是沿 $\tau_\text{收}$ 的秩一矩阵；$\mathsf C_{it}$ 一般不对称，$\mathsf C_{ti}$ 为其转置；$X_a=0$ 确定性的节点与所有节点的交叉协方差为零。

#### 3.16.3 代入一般联合恒等式 (W131)

记

$$
\mathsf C_\Sigma
:=\mathsf C_{ii}+\sum_{t\in S_i}\mathsf C_{tt}
+\sum_{t\in S_i}(\mathsf C_{it}+\mathsf C_{ti})
+2\sum_{\substack{s<t\\s,t\in S_i}}\mathsf C_{st},
\qquad
\bar{\mathsf m}=\frac{1}{N_v}\Bigl(\mathsf m_i+\sum_{t\in S_i}\mathsf m_t\Bigr).
$$

则 (W131) 的第一式在此单步联合分布上成为

$$
\mathbb E[\xi\xi^{\mathsf T}]
=\bar{\mathsf m}\bar{\mathsf m}^{\mathsf T}
+\frac{1}{N_v^2}\mathsf C_\Sigma.
\tag{W143}
$$

对 $\mathbb E[\mathcal Q^\Psi]$，利用 $d_a^\mathrm{gr}=\sum_{b\ne a}G_{ab}$ 与恒等式 $\sum_{a<b}G_{ab}(\mathsf C_{aa}+\mathsf C_{bb})=\sum_{a\in V}d_a^\mathrm{gr}\mathsf C_{aa}$，以及非参与节点 $a\notin\{i\}\cup S_i$ 有 $\mathsf C_{aa}=0,\mathsf C_{ab}=0$，得

$$
\mathbb E[\mathcal Q^\Psi]
=\mathcal Q(\mathsf m)
+\sum_{a\in V}d_a^\mathrm{gr}\mathsf C_{aa}
-\sum_{t\in S_i}G_{it}(\mathsf C_{it}+\mathsf C_{ti})
-\sum_{\substack{s<t\\s,t\in S_i}}G_{st}(\mathsf C_{st}+\mathsf C_{ts}).
\tag{W144}
$$

其中 $\mathcal Q(\mathsf m)$ 用全部节点均值（非参与节点均值为 $0$）；第二项包含参与节点与所有邻点的耦合贡献，故即使某邻点读出为零，其 $G_{ab}$ 仍通过 $d_a^\mathrm{gr}$ 计入。定义该条件单步的波侧原型

$$
\mathsf T_\mathrm{em}^{\Psi,\mathrm{step}}
:=\mathbb E[\xi\xi^{\mathsf T}]
+\frac{\beta_\mathrm{gr}}{d_\mathrm{norm}^\mathrm{gr}}\mathbb E[\mathcal Q^\Psi],
\tag{W145}
$$

右端由 (W143)–(W144) 给出。它是 (W133) 在 H3 单步真实联合读数上的条件版本。

**与乘积态公式 (W134) 的差**：设 $\mathsf T_\mathrm{em}^{\Psi,\mathrm{prod}}$ 是用同一批单节点均值、单节点协方差按 (W134) 算出的形式乘积态原型（令所有 $\mathsf C_{ab}=0,a\ne b$）。将 (W143)–(W144) 与 (W134) 相减，只剩交叉协方差项：

$$
\mathsf T_\mathrm{em}^{\Psi,\mathrm{step}}-\mathsf T_\mathrm{em}^{\Psi,\mathrm{prod}}
=\sum_{t\in S_i}\Bigl(\frac{1}{N_v^2}-\frac{\beta_\mathrm{gr}}{d_\mathrm{norm}^\mathrm{gr}}G_{it}\Bigr)(\mathsf C_{it}+\mathsf C_{ti})
+2\sum_{\substack{s<t\\s,t\in S_i}}\Bigl(\frac{1}{N_v^2}-\frac{\beta_\mathrm{gr}}{d_\mathrm{norm}^\mathrm{gr}}G_{st}\Bigr)\mathsf C_{st}.
\tag{W146}
$$

因此 (W134) 的乘积态原型不是 H3 单步联合读数的普遍形式：只要 $S_i$ 非空且交叉协方差非零，目标收入转移、执行节点—目标关联与目标—目标互斥关联就会通过 (W146) 修正原型。仅当 $S_i=\varnothing$、$p_t=0$、或所有交叉项 $\mathsf C_{it}+\mathsf C_{ti}$ 与 $\mathsf C_{st}$ 都为零（例如确定性单一目标支付且无其他支付／产出不确定性的退化情形）时，两式才一致。

**不能推出什么（§3.16 边界）**：

1. 本节条件于执行节点 $i$ 已被选中及其前态；不推导节点选择概率、调度核 $\kappa_\mathrm{sch}$ 或全局步分布，也不做多步平均。
2. 只给出一个全局步的层增量联合读数；不覆盖跨事件步 $q_i,B_i,\mathcal R_\mathrm{live}$ 更新下的协方差传播、停时、R1 删点、历史累计账目或层累计读出规范比较（仍列 W17）。
3. 不改变 (W10) 概率测度、五通道账目定义、$A_4/C_4$、$\Theta$、$\mathcal Q$ 或 $\beta_\mathrm{gr}$；不把 $\mathsf T_\mathrm{em}^{\Psi,\mathrm{step}}$ 称为物理时空 $T_{\mu\nu}$，不推出 $\nabla_\mu T^{\mu\nu}=0$、温度数值或相变。
4. 交叉协方差块 $\mathsf C_{it}$ 一般不对称，但 (W146) 的组合 $\mathsf C_{it}+\mathsf C_{ti}$ 对称；这不表示 $\mathsf C_{it}$ 自身对称。$\mathsf C_{tt}$、$\mathsf C_{ts}$ 及 $\mathsf C_{it}+\mathsf C_{ti}$ 的像都受 $\rho_\text{产}$、$\rho_\text{支}$、$\tau_\text{收}$ 方向限制，不自动生成 $S_5$ 等变形式。
5. 不建立波函数方案与供需张量方案的统一桥，不合并公式编号或概率规则；不改 W10–W16、主模型缺口状态与节点弦权威文档。


### [条件命题] 3.17 状态给定下的调度混合读出与跨事件步累计协方差接口（构造）

§3.16 条件于具体执行节点 $i$ 被选中。按 H3，实际系统在状态 $\varsigma_n$ 下按全局调度核 $\kappa_\mathrm{sch}(i\mid\varsigma_n)$ 从当前存活节点中选一个执行事件；$\kappa_\mathrm{sch}$ 的具体形式在主模型中仍属待推。本小节不猜调度核，只对任意给定的归一化调度核给出两件事：(1) 把 §3.16 的条件单步块对调度核作混合，得到状态给定下的单步均值、协方差块与条件原型的精确公式 (W147)–(W149)；(2) 给出历史累计五通道读出的协方差恒等式 (W150)–(W152)，并澄清本方案采用的“单事件层增量”与主模型单层五通道流及历史累计余额之间的口径关系。全节不新增调度规则、不改主模型状态更新或缺口状态。

#### 3.17.1 调度混合的单步均值与协方差块

记第 $n$ 步结束后的系统状态为 $\varsigma_n$，$\mathcal F_n$ 为到该步为止的全部历史信息（若状态过程非马尔可夫，以下条件一律用 $\mathcal F_n$ 理解；若马尔可夫可换为 $\varsigma_n$）。对每个可能被选中的节点 $i$，设 $\mathsf m_a^{(i)}(\varsigma_n)$ 与 $\mathsf C_{ab}^{(i)}(\varsigma_n)$ 是条件于 $i$ 被选中时由 §3.16 (W141)–(W142) 给出的节点 $a$ 的均值与节点对 $(a,b)$ 的协方差块；对不被选中的节点，这些块取 $0$。记 $\kappa_i:=\kappa_\mathrm{sch}(i\mid\varsigma_n)$，满足 $\kappa_i\ge0$、$\sum_{i\in V(\varsigma_n)}\kappa_i=1$。定义状态给定下的调度混合均值与协方差块

$$
\bar{\mathsf m}_a(\varsigma_n):=\sum_i\kappa_\mathrm{sch}(i\mid\varsigma_n)\,\mathsf m_a^{(i)}(\varsigma_n),
\tag{W147}
$$

$$
\bar{\mathsf C}_{ab}(\varsigma_n)
:=\sum_i\kappa_i\,\mathsf C_{ab}^{(i)}(\varsigma_n)
+\sum_i\kappa_i\bigl(\mathsf m_a^{(i)}-\bar{\mathsf m}_a\bigr)\bigl(\mathsf m_b^{(i)}-\bar{\mathsf m}_b\bigr)^{\mathsf T}.
\tag{W148}
$$

第一项是“给定执行节点后”的组内协方差平均，第二项是不同执行节点均值差异造成的组间协方差；$\bar{\mathsf C}_{ba}=\bar{\mathsf C}_{ab}^{\mathsf T}$。仅当调度核支撑在单一节点上时第二项消失并回到 §3.16；若 $\kappa_i$ 取存活节点上的均匀模板，则第二项一般仍不为零，不能只平均 $\mathsf C^{(i)}$。

将 W131/W143 用于状态给定下的单步分布，记 $\bar{\mathsf m}:=N_v^{-1}\sum_a\bar{\mathsf m}_a$，得

$$
\begin{aligned}
\mathbb E[\xi\xi^{\mathsf T}\mid\varsigma_n]
&=\bar{\mathsf m}\bar{\mathsf m}^{\mathsf T}
+\frac{1}{N_v^2}\sum_{a,b\in V}\bar{\mathsf C}_{ab}(\varsigma_n),\\
\mathbb E[\mathcal Q^\Psi\mid\varsigma_n]
&=\mathcal Q(\bar{\mathsf m})
+\sum_{a<b}G_{ab}\bigl(\bar{\mathsf C}_{aa}+\bar{\mathsf C}_{bb}-\bar{\mathsf C}_{ab}-\bar{\mathsf C}_{ba}\bigr).
\end{aligned}
\tag{W149}
$$

相应地 $\bar{\mathsf T}_\mathrm{em}^{\Psi,\mathrm{mix}}(\varsigma_n):=\mathbb E[\xi\xi^{\mathsf T}\mid\varsigma_n]+(\beta_\mathrm{gr}/d_\mathrm{norm}^\mathrm{gr})\mathbb E[\mathcal Q^\Psi\mid\varsigma_n]$ 是状态给定、调度核已混合但尚未对历史求平均的条件单步原型。$\kappa_\mathrm{sch}$ 的具体形式仍归主模型待推；本小节只说明任意给定归一化核下的代数形式。

#### 3.17.2 单层五通道流与历史累计账目的口径区分

在 H3 单层口径下，§3.15 与 §3.16 的 $X_a^{(n)}$ 与主模型 §7.6 的单层五通道流 $x_a^{(n)}$ 一致：对执行节点 $i$，本层 $P_i$ 为产出值（若走产出分支）或 $0$，$m_i=E_i$，$I_i=0$，$O_i=Y_i$，$R_i^{(n)}=P_i-m_i-O_i$（失败时 $P_i=O_i=0$）；故
$x_i^{(n)}=(P_i,-E_i,0,-Y_i,-R_i^{(n)})$，正是 (W135)。对连接成功的目标节点 $t$，本层 $P_t=m_t=O_t=0$、$I_t=c_t$、$R_t^{(n)}=c_t$，故 $x_t^{(n)}=c_t(e_\text{收}-e_\text{余})=X_t^{(n)}$；其余节点本层为零流。于是 §3.15/§3.16 所说的“单事件层增量”是指**相对于无事件零流层的单层账目流量**，不是历史余额 $R_i^{H}$ 的增量。二者不可混同：

- **层读出**：$X_a^{(n)}\in H$，其单步协方差块由 (W138)、(W142) 及调度混合 (W148) 给出；
- **历史累计五通道读出**：
  $$
  \mathsf S_a^{(N)}:=\sum_{n=1}^{N}X_a^{(n)}\in H,
  \tag{W150}
  $$
  其前四个分量为各层 $P,-m,I,-O$ 的累计，第五分量的负值累计各层残差；若单列初态余额，只作确定性平移（随机初态则另加初态协方差与交叉项，本小节按确定性初态处理）。它不是单层 $X_a^{(n)}$ 的 $N$ 倍协方差，也不能把单层 $\mathsf C_i$ 直接乘以 $N$ 当作累计协方差。

设 $X^{(n)}$ 为把所有节点五通道流堆叠成的 $5|V|$ 维向量，$\mathsf S^{(N)}$ 为其前 $N$ 步累计，$\mathsf S^{(0)}=0$。记
$\mathsf M_{n+1}(\mathcal F_n):=\mathbb E[X^{(n+1)}\mid\mathcal F_n]$（堆叠均值块）与 $\mathsf C_{n+1}(\mathcal F_n):=\operatorname{Cov}(X^{(n+1)}\mid\mathcal F_n)$（堆叠协方差块矩阵）。由协方差双线性与塔性质，精确地有

$$
\begin{aligned}
\operatorname{Cov}(\mathsf S^{(N+1)})
&=\operatorname{Cov}(\mathsf S^{(N)})
+\mathbb E\bigl[\mathsf C_{N+1}(\mathcal F_N)\bigr]
+\operatorname{Cov}\bigl(\mathsf M_{N+1}(\mathcal F_N)\bigr)\\
&\quad+\operatorname{Cov}\bigl(\mathsf S^{(N)},\mathsf M_{N+1}(\mathcal F_N)\bigr)
+\operatorname{Cov}\bigl(\mathsf M_{N+1}(\mathcal F_N),\mathsf S^{(N)}\bigr).
\end{aligned}
\tag{W151}
$$

这是对任意满足 H3 的历史相关过程都成立的恒等式，不假设各步独立或同分布。仅当 $\mathsf M_{N+1}(\mathcal F_N)=0$（零条件均值鞅差）时后两项与 $\operatorname{Cov}(\mathsf M)$ 才消失，退化为 $\operatorname{Cov}(\mathsf S^{(N)})+\mathbb E[\mathsf C_{N+1}]$；在 CQM 中维持项、产出与支付使条件均值一般非零，且 $q_i,B_i,\mathcal R_\mathrm{live}$ 的更新使相邻步相关，故后三项一般不能删去。对时间平均读出 $\bar X^{(N)}:=N^{-1}\mathsf S^{(N)}$，有

$$
\operatorname{Cov}\bigl(\bar X^{(N)}\bigr)=\frac{1}{N^2}\operatorname{Cov}(\mathsf S^{(N)}),
\tag{W152}
$$

它一般不等于单步协方差的 $1/N$ 倍；只有上述鞅差且步间不相关等退化条件下才相合。(W150) 的累计读出与 §3.16 的层读出分别对应不同时间尺度：§3.14–§3.16 的原型公式 (W143)–(W146) 是**层尺度**条件单步原型；若要用历史累计读出构造原型，须以 (W151) 给出的 $\operatorname{Cov}(\mathsf S^{(N)})$ 及相应均值差重新代入，不能直接套用单步 $\mathsf C_i$。

**不能推出什么（§3.17 边界）**：

1. 不推导调度核 $\kappa_\mathrm{sch}(i\mid\varsigma)$ 的具体形式、平稳分布或长时极限；(W147)–(W149) 对任意给定归一化核都是恒等式，但核本身仍属主模型待推项。
2. (W151) 是精确恒等式而非闭合递推：要计算 $\mathbb E[\mathsf C_{N+1}(\mathcal F_N)]$、$\operatorname{Cov}(\mathsf M_{N+1})$ 与交叉项，仍需状态转移核及 $q_i,B_i,\mathcal R_\mathrm{live}$ 的随机更新、阈值跳变、增殖出生与 R1 删点的完整条件分布；这些未解，W17 保留编号且不记为整体闭合。
3. 层读出与历史累计读出的口径关系已区分，但不决定哪一层时间尺度（层流、时间平均或历史累计）应进入供需张量方案的候选 $T_{\mu\nu}$；不改 $\mathcal Q,\Theta$、A4/C4、缺口状态或物理指认。
4. 不给出 $G_{ij},\beta_\mathrm{gr},\rho_T$ 的规则定标与数值，不把 $\bar{\mathsf T}_\mathrm{em}^{\Psi,\mathrm{mix}}$ 称为物理 $T_{\mu\nu}$，不推出 $\nabla_\mu T^{\mu\nu}=0$、温度或相变，不自动生成 $S_5$ 等变形式。
5. 不纳入非对角读出相干项（W6）与相位动力学；不建立波函数方案与供需张量方案的统一桥，不合并公式编号或概率规则；不改 W10–W16 与主模型定义、数值、缺口状态。


### [条件命题] 3.18 固定图时间窗内的层平均、时均与累计原型比较（构造）

§3.17 已澄清单层五通道流、时间平均流与历史累计读出属于不同时间尺度，但尚未给出同一套 DF6.3 型权重下三类原型的精确关系。本小节在**固定节点集 $V$、固定 $N_v$、固定非负耦合 $G_{ab}$ 与固定 $\beta_\mathrm{gr},d_\mathrm{norm}^\mathrm{gr}$** 的时间窗 $n=1,\dots,N$ 内，把 §3.14 的同一原型函数分别施加于逐层读出、窗内时均读出与累计读出，给出精确差额恒等式 (W153)–(W158)。这是对 W17 第③项的代数澄清，不是对原型物理时间尺度的规定；含出生、R1 删点或图结构变化的窗口不在本小节公式的直接适用范围内。

对任意 $V$ 上的向量栈 $\mathbf v=(v_a)_{a\in V}$（$v_a\in H$），定义取值于 $5\times5$ 对称矩阵的二次泛函

$$
\Phi_G(\mathbf v):=\bar v\,\bar v^{\mathsf T}
+\frac{\beta_\mathrm{gr}}{d_\mathrm{norm}^\mathrm{gr}}
\sum_{a<b}G_{ab}(v_a-v_b)(v_a-v_b)^{\mathsf T},
\qquad
\bar v:=\frac1{N_v}\sum_{a\in V}v_a,
$$

以及对 $V\times V$ 块阵列 $\mathbf C=(\mathsf C_{ab})_{a,b\in V}$ 定义的线性泛函

$$
\mathcal L_G(\mathbf C):=
\frac1{N_v^2}\sum_{a,b\in V}\mathsf C_{ab}
+\frac{\beta_\mathrm{gr}}{d_\mathrm{norm}^\mathrm{gr}}
\sum_{a<b}G_{ab}\bigl(\mathsf C_{aa}+\mathsf C_{bb}-\mathsf C_{ab}-\mathsf C_{ba}\bigr).
$$

则 §3.14 的 DF6.3 型原型可写成 $\mathfrak T_G(\mathbf m,\mathbf C):=\Phi_G(\mathbf m)+\mathcal L_G(\mathbf C)$：给定均值块 $\mathbf m=(\mathsf m_a)$ 与协方差块 $\mathbf C=(\mathsf C_{ab})$ 时，$\mathfrak T_G$ 正给出 (W133)–(W134)。该映射对第二变量线性，且对 $(\alpha\mathbf m,\alpha^2\mathbf C)$ 二次齐次。

设 $X_a^{(n)}\in H$ 为时间窗内第 $n$ 步的读出（可取 §3.15/§3.16 的单层流，亦可取任意满足五通道零和的读出），记

$$
\mu_a^{(n)}:=\mathbb E[X_a^{(n)}],\qquad
\mathsf C_{ab}^{(n,m)}:=\operatorname{Cov}(X_a^{(n)},X_b^{(m)}),
$$

以及窗内时均流、时均均值与时均协方差块

$$
\bar X_a^{(N)}:=\frac1N\sum_{n=1}^N X_a^{(n)},\qquad
\hat\mu_a^{(N)}:=\frac1N\sum_{n=1}^N\mu_a^{(n)},\qquad
\hat{\mathsf C}_{ab}^{(N)}:=\operatorname{Cov}(\bar X_a^{(N)},\bar X_b^{(N)})
=\frac1{N^2}\sum_{n,m=1}^N\mathsf C_{ab}^{(n,m)}.
$$

定义三类原型矩阵：

- 层平均原型 $\displaystyle \overline{\mathsf T}^{(N)}:=\frac1N\sum_{n=1}^N\mathfrak T_G\bigl(\mu^{(n)},\mathsf C^{(n,n)}\bigr)$；
- 窗内时均原型 $\displaystyle \mathsf T_\mathrm{win}^{(N)}:=\mathfrak T_G\bigl(\hat\mu^{(N)},\hat{\mathsf C}^{(N)}\bigr)$；
- 历史累计原型 $\displaystyle \mathsf T_\mathrm{cum}^{(N)}:=\mathfrak T_G\Bigl(\sum_{n=1}^N\mu^{(n)},\operatorname{Cov}(\mathsf S^{(N)})\Bigr)$，其中 $\mathsf S_a^{(N)}=\sum_{n=1}^N X_a^{(n)}$ 为 W150 的累计读出。

以下五式不假设步间独立或平稳；特别地，W153–W155 对任意相关、非平稳的固定图窗口成立。

**均值部分的时均差额**：因为 $\Phi_G$ 是向量栈的齐次二次矩阵值泛函（其每个矩阵元为对称双线性型的对角），有精确恒等式

$$
\Phi_G(\hat\mu^{(N)})-\frac1N\sum_{n=1}^N\Phi_G(\mu^{(n)})
=-\frac1{N^2}\sum_{1\le n<m\le N}\Phi_G\bigl(\mu^{(n)}-\mu^{(m)}\bigr).
\tag{W153}
$$

由于 $G_{ab}\ge0$、$\beta_\mathrm{gr}/d_\mathrm{norm}^\mathrm{gr}>0$，每个 $\Phi_G(\mathbf v)\succeq0$；故 W153 的右端在 Loewner 序下 $\preceq0$。也就是说，只要各层均值 $\mu^{(n)}$ 不完全相同，窗内时均就会把均值相干项／均值差分梯度项按上式严格压低，压低量由各层均值差 $\mu^{(n)}-\mu^{(m)}$ 给出，而不是把逐层均值项直接平均即可。

**协方差部分的时均差额**：由 $\hat{\mathsf C}_{ab}^{(N)}$ 的双重和展开，块恒等式为

$$
\hat{\mathsf C}_{ab}^{(N)}-\frac1N\sum_{n=1}^N\mathsf C_{ab}^{(n,n)}
=\frac1{N^2}\sum_{n\ne m}\mathsf C_{ab}^{(n,m)}
-\frac{N-1}{N^2}\sum_{n=1}^N\mathsf C_{ab}^{(n,n)},
\tag{W154}
$$

右端第一项是全部跨步块协方差之和（$n\ne m$，含正、负相关），第二项是单层协方差的 $1/N$ 时间平均扣减。二者缺一不可；仅当跨步协方差全零时第一项才消失，且此时仍需保留第二项。

将 W153 与 W154 代入 $\mathfrak T_G$ 的线性分解，得窗内时均原型与层平均原型的精确差额

$$
\begin{aligned}
\mathsf T_\mathrm{win}^{(N)}-\overline{\mathsf T}^{(N)}
&=-\frac1{N^2}\sum_{1\le n<m\le N}\Phi_G\bigl(\mu^{(n)}-\mu^{(m)}\bigr)\\
&\quad+\mathcal L_G\left(
\frac1{N^2}\sum_{n\ne m}\mathsf C^{(n,m)}
-\frac{N-1}{N^2}\sum_{n=1}^N\mathsf C^{(n,n)}
\right).
\end{aligned}
\tag{W155}
$$

右侧第一项是时间非平稳均值造成的二次损失，第二项是平均协方差块相对逐层协方差平均的净差额（含跨步相关与 $1/N$ 收缩两种效应）；两项均为精确代数项，不因“时间平均”而自动抵消。

**累计原型与时均原型的比例**：由于 $\bar X^{(N)}=N^{-1}\mathsf S^{(N)}$ 且 $\mathfrak T_G$ 对均值二次、对协方差一次，即对任意 $\alpha\ne0$ 有 $\mathfrak T_G(\alpha\mathbf m,\alpha^2\mathbf C)=\alpha^2\mathfrak T_G(\mathbf m,\mathbf C)$，故

$$
\mathsf T_\mathrm{cum}^{(N)}=N^2\,\mathsf T_\mathrm{win}^{(N)}.
\tag{W156}
$$

这就是 W150–W152 的层流—累计读出关系在 DF6.3 型原型函数上的精确版本：累计原型的均值与协方差块分别为时均的 $N$ 倍与 $N^2$ 倍，乘入二次泛函后得到 $N^2$ 倍。若要与层平均 $\overline{\mathsf T}^{(N)}$ 比较，应使用 $N^2$ 倍后的 (W155)，不能把“累计原型”与“层平均原型”直接按同量纲等同。

**无跨步相关时的退化形式**：若 $\mathsf C_{ab}^{(n,m)}=0$ 对所有 $n\ne m$ 与所有 $a,b$ 成立（只要求不相关，不要求独立），则 $\hat{\mathsf C}^{(N)}=N^{-2}\sum_n\mathsf C^{(n,n)}$，W155 化为

$$
\mathsf T_\mathrm{win}^{(N)}-\overline{\mathsf T}^{(N)}
=-\frac1{N^2}\sum_{1\le n<m\le N}\Phi_G\bigl(\mu^{(n)}-\mu^{(m)}\bigr)
-\frac{N-1}{N^2}\sum_{n=1}^N\mathcal L_G\bigl(\mathsf C^{(n,n)}\bigr).
\tag{W157}
$$

此时跨步项消失，但时均仍然压低均值项，并把协方差项按 $(N-1)/N^2$ 的系数扣减；只有各层均值相同且协方差项在给定的 $\mathcal L_G$ 下满足相应零差额条件时，窗内时均原型才与层平均原型一致。

**宽平稳窗中的块自协方差形式**：若窗内各层均值相同且 $\mathsf C_{ab}^{(n,m)}$ 只依赖滞后 $k=m-n$（宽平稳，二阶矩层面），记

$$
\Gamma_{ab}(k):=\operatorname{Cov}\bigl(X_a^{(n)},X_b^{(n+k)}\bigr)\qquad(k\ge0),
$$

则对所有 $a,b\in V$ 有块矩阵恒等式

$$
\hat{\mathsf C}_{ab}^{(N)}
=\frac1N\Gamma_{ab}(0)
+\frac1{N^2}\sum_{k=1}^{N-1}(N-k)\bigl(\Gamma_{ab}(k)+\Gamma_{ba}(k)^{\mathsf T}\bigr).
\tag{W158}
$$

W158 是标量时间序列“样本均值方差＝$N^{-2}\sum_{s,t}\gamma(t-s)$”公式的块矩阵版（标准对照见 [24]）；这里不假设高斯性、马尔可夫性或遍历性，也不引入时间序列估计语境。平稳时 W153 的均值差额为零，W155 的差额完全由 W158 的协方差差额给出。

**不能推出什么（§3.18 边界）**：

1. W153–W156 只在固定节点集 $V$、固定 $N_v$、固定 $G_{ab}$ 与固定 $\beta_\mathrm{gr},d_\mathrm{norm}^\mathrm{gr}$ 的时间窗内成立；H3 中实际存在增殖出生、R1 删点与存活集变化，跨这些事件的窗口需要另行处理节点索引与图权变化，不能直接套用本式。
2. 本小节只给同一原型函数在三种时间尺度上的精确代数差额，不推导 $\kappa_\mathrm{sch}(i\mid\varsigma)$、状态转移核、$q_i,B_i,\mathcal R_\mathrm{live}$ 的随机更新、停时或 R1 删点；W17 第①②项保留为未闭合。
3. 本小节不决定层平均、时均或累计原型哪一种应作为供需张量方案候选 $T_{\mu\nu}$ 的波侧时间尺度；W17 第③项只是口径澄清，不记为整体闭合。W153 的负半定性仅在固定 $G\ge0$、$\beta_\mathrm{gr}/d_\mathrm{norm}^\mathrm{gr}>0$ 下成立；不对 $\mathcal L_G$ 项的符号作额外断言。
4. 不给出 $G_{ij}$、$\beta_\mathrm{gr}$、$d_\mathrm{norm}^\mathrm{gr}$ 或 $\rho_T$ 的规则定标与数值，不推出物理 $T_{\mu\nu}$、$\nabla_\mu T^{\mu\nu}=0$、温度、相变或 $S_5$ 等变形式；不纳入非对角读出相干项（W6），不改 W10–W17 与主模型定义、数值、缺口状态，不建立两方案统一桥。


### [条件命题] 3.19 全体节点同步更新下的单一记忆核读出协方差接口（构造）

§3.7.2 的 W55–W62 已由闭环、R2 乘积传递与反馈分块消元给出**唯一**闭环记忆核 $\mathcal K_C(n,m)=B_nD_{n-1}\cdots D_{n-m+1}C_{n-m}$，不存在第二个“边界记忆核”或“参考节点核”：W56–W60 的 $u,v$ 只是同一闭环一步更新的代数坐标分块，不是物理上选定参考节点，也不是另设时钟。全系统的时间步长固定为频率 $1$ 对应的周期 $T$，即 $t_n=t_0+nT$，每一步所有既有节点同时更新；本节不引入单节点调度核，也不把任何节点指定为参考节点。§3.14–§3.18 给出的五通道随机读出单步与跨步协方差接口，在本小节统一接到这一同步闭环传递结构上：不把记忆核当作外置对象，也不新增物理规则，只把 W56–W60 的同一闭环传递块写回全体节点坐标，把 §3.15/§3.16 的单步结果协方差作为读出噪声块，给出读出协方差的线性化表达。§3.15–§3.18 中按单执行节点写出的条件块在本节只作为步前读出噪声的可选输入，不再作为时间推进或节点调度规则。以下默认处于固定拓扑、固定结果分支的平滑胞腔内，对同步一步更新轨线作一阶线性化；跨阈值、支撑跳变、增殖出生与 R1 删点的非线性接口仍按 W10、W13 保留。

记全体既有节点的线性化状态扰动为 $z_n\in\mathbb R^{d_V}$（$d_V$ 为所有既有节点局域状态自由度之和）。将 W56–W59 的同一闭环线性化传递写回全体节点坐标，得到同步一步闭环矩阵 $M_n$，并记 $T$ 为频率 $1$ 对应的时间步长：

$$
M_n:=\begin{pmatrix}A_n&B_n\\ C_n&D_n\end{pmatrix},
\qquad
t_{n+1}-t_n=T,
\qquad
z_{n+1}=M_nz_n+w_n,
\tag{W159}
$$

这里把矩阵写成 W56 的坐标分块只是便于与既有公式对接，坐标块 $(u,v)$ 的维数为 $d_u,d_v$（$d_u+d_v=d_V$）；实际状态 $z_n$ 已包含全体既有节点，每一步所有节点同步更新，不需要也不存在“参考节点”。$w_n$ 是本步结果扰动进入全体节点状态的零均值噪声项（其零均值条件于步前历史；$A_n,B_n,C_n,D_n$ 仍由 W56–W60 的局域更新、R2 传递与反馈给出，不因本小节改写）。记 $\mathcal F_n$ 为第 $n$ 步开始前的历史 $\sigma$-代数；对每个既有节点 $a\in V$ 的五通道线性化读出写为

$$
X_a^{(n)}=\bar x_a^{(n)}+H_a^{(n)}z_n+\eta_a^{(n)},
\qquad
\mathbb E[\eta_a^{(n)}\mid\mathcal F_n]=0,\quad
\mathbb E[w_n\mid\mathcal F_n]=0,
\tag{W160}
$$

其中 $H_a^{(n)}:\mathbb R^{d_V}\to H$ 是读出对状态扰动的线性响应，$\eta_a^{(n)}\in H$ 是本步结果读出噪声；记 $\mathsf R_{ab}^{(n)}:=\operatorname{Cov}(\eta_a^{(n)},\eta_b^{(n)})$、$\Sigma_n^{ww}:=\operatorname{Cov}(w_n)$、$\Sigma_{n,b}^{w\eta}:=\operatorname{Cov}(w_n,\eta_b^{(n)})$（$d_V\times5$）。当步前态固定、$H_a^{(n)}=0$ 时，$\mathsf R_{ab}^{(n)}$ 就是 §3.15/§3.16 的单步读出协方差块 (W138) 或 (W142)；有状态扰动时，W160 把读出协方差分成状态项与即时噪声项。

记 $P_n:=\operatorname{Cov}(z_n)$。在 $(w_n,\eta^{(n)})$ 与步前历史正交（特别地 $w_n\perp z_n$）的条件下，由 $z_{n+1}=M_nz_n+w_n$ 得

$$
P_{n+1}=M_nP_nM_n^{\mathsf T}+\Sigma_n^{ww}.
\tag{W161}
$$

若 $w_n$ 与 $z_n$ 有同一步相关，则右端还须加 $\operatorname{Cov}(M_nz_n,w_n)+\operatorname{Cov}(w_n,M_nz_n)$；本小节只在零条件均值线性化噪声下使用 (W161)。将 (W161) 在 $n=m$ 处代入 $X_a^{(n)}$ 得同一步读出协方差

$$
\mathsf C_{ab}^{(n,n)}
:=H_a^{(n)}P_nH_b^{(n)\mathsf T}+\mathsf R_{ab}^{(n)}.
\tag{W162}
$$

记块传播子 $\Phi_{n,m}:=M_{n-1}M_{n-2}\cdots M_m$（$n>m$），$\Phi_{n,n}:=I_d$。对 $n>m$，由 $z_n=\Phi_{n,m+1}(M_mz_m+w_m)+$（与 $X_b^{(m)}$ 无关的后续噪声）及噪声的正交性，得交叉读出协方差块

$$
\mathsf C_{ab}^{(n,m)}
=H_a^{(n)}\Phi_{n,m}P_mH_b^{(m)\mathsf T}
+H_a^{(n)}\Phi_{n,m+1}\Sigma_{m,b}^{w\eta},
\qquad n>m,
\tag{W163}
$$

并约定 $\mathsf C_{ab}^{(m,n)}=(\mathsf C_{ba}^{(n,m)})^{\mathsf T}$。第一项是步前状态不确定度经块传播子 $\Phi_{n,m}$ 的传递；第二项是第 $m$ 步状态噪声与同一步读出的交叉协方差 $\Sigma_{m,b}^{w\eta}$ 经 $\Phi_{n,m+1}$ 的传递。特别地，若一步状态噪声完全由同一读出噪声线性驱动 $w_m=G_m\eta^{(m)}$，则 $\Sigma_{m,b}^{w\eta}=G_m\mathsf R_{\cdot b}^{(m)}$（$\mathsf R_{\cdot b}^{(m)}$ 为按节点堆叠的块列）；若另有与读出噪声独立的动态噪声，只把其协方差块另行加入 $\Sigma^{ww}$ 与 $\Sigma^{w\eta}$ 即可，不改变 (W161)–(W163) 的形式。

**同一记忆核的坐标块表示（纯代数，不是第二个核）**：若仅为把 W159 与 W56–W60 的记号逐项对接而按代数坐标块 $(u,v)$ 分块，记 $\Phi_{n,m}$ 的对应坐标块为 $G_{n,m}:=[\Phi_{n,m}]_{uu}$；这里的 $u$ 只是矩阵坐标分块，不指任何参考节点或物理边界。由 W57–W60 的同一隐藏块消元，$G_{n,m}$ 满足离散 Volterra 递推

$$
G_{m,m}=I_{d_u},\qquad
G_{n+1,m}=A_nG_{n,m}+\sum_{j=m}^{n-1}\mathcal K_C(n,n-j)G_{j,m}
\quad(n\ge m),
\tag{W164}
$$

其中 $\mathcal K_C(n,0)=A_n$、$\mathcal K_C(n,\ell)=B_nD_{n-1}\cdots D_{n-\ell+1}C_{n-\ell}$（$1\le\ell\le n$）即 W60 的**唯一**闭环记忆核。$G_{n,m}$ 只是同一核所对应坐标块传播子的记号，本身不是另一个记忆核；若不使用坐标分块，W159–W163 的全状态传播子 $\Phi_{n,m}$ 已完整表示同一个同步闭环更新。若读出算符 $H_a^{(n)}$ 只通过该坐标块 $u_n$ 读出，则 W163 中的 $\Phi_{n,m}$ 可直接用 W164 的 $G_{n,m}$ 替换；若读出还依赖 $v$ 块，则由完整传播子 $\Phi_{n,m}$ 给出。R2 乘积传递与反馈已通过 $B_n,C_n,D_n$ 进入唯一核 $\mathcal K_C$，不需要也不允许另设一套记忆核来解释参考节点或边界。

将 (W161) 展开到初始状态 $P_0$ 与各步噪声，得累计状态协方差

$$
P_n=\Phi_{n,0}P_0\Phi_{n,0}^{\mathsf T}
+\sum_{k=0}^{n-1}\Phi_{n,k+1}\Sigma_k^{ww}\Phi_{n,k+1}^{\mathsf T}.
\tag{W165}
$$

将 (W162)–(W163) 按 $a,b$ 堆叠为 §3.18 的 $\mathsf C^{(n,m)}$ 后，W153–W158 的层平均、窗内时均与累计原型差额即可在这组线性化块下显式计算：均值项来自 W160 的状态读出 $H_a^{(n)}z_n$ 与确定性均值 $\bar x_a^{(n)}$，协方差项由 W162 的同一步部分与 W163 的交叉传播部分组成；W151 的 $\mathbb E[\mathsf C]$、$\operatorname{Cov}(\mathsf M)$ 与交叉项也分别对应到 $P_n$、$\Phi_{n,m}$、$\Sigma^{ww}$ 与 $\Sigma^{w\eta}$ 的线性化块。此处只给接口与条件公式，不把线性化表达式当作非线性原过程的精确协方差；后者仍受 W10、W13 的跨胞腔缺口约束。

**不能推出什么（§3.19 边界）**：

1. W159–W165 只在固定拓扑、固定结果分支与平滑胞腔的一阶线性化下成立；阈值跳变、支撑重归一、增殖出生、R1 删点、图结构改变和非线性记忆响应不在其中（仍归 W10、W13）。所有既有节点每一步按同一时间步长 $T$（频率 $1$ 对应的周期）同步更新，不存在单节点调度核或参考节点时钟；跨拓扑变化时“既有节点集”本身改变，不能直接套用固定 $d_V$ 的公式。
2. W159–W160 中的 $M_n$、$H_a^{(n)}$ 须来自具体局域更新线性化；$\Sigma_n^{ww}$、$\Sigma^{w\eta}$ 是状态更新噪声与读出噪声的联合协方差输入。§3.15/§3.16 的 (W138)/(W142) 只给 $\mathsf R_{ab}^{(n)}$（读出侧的即时协方差），不由它单独推出 $\Sigma^{ww}$ 或 $\Sigma^{w\eta}$；同样地，W160 的 $H_a^{(n)}$ 不由 W138 单独给出。
3. W164 的 Volterra 递推就是 W58–W60 在坐标块传播子层面的改写，不是新的闭环规则或第二套记忆核；坐标分块 $(u,v)$ 不是参考节点。W163–W165 也不推出单节点调度核、事件排序或非线性的无条件路径分布。
4. 不给出 $G_{ij}$、$\beta_\mathrm{gr}$、$d_\mathrm{norm}^\mathrm{gr}$ 或 $\rho_T$ 的规则定标与数值，不把任何读出协方差或原型称为物理时空 $T_{\mu\nu}$，不推出 $\nabla_\mu T^{\mu\nu}=0$、温度、相变或 $S_5$ 等变形式；不纳入 W6 的非对角读出相干项，不改既有 W 条目与同一节点弦模型的定义、数值、缺口状态，不建立两方案统一桥。


### [条件命题] 3.20 固定步长 $T$ 的同步稳态协方差与离散谱密度（条件性延拓）

承接 §3.19。在固定拓扑、固定结果分支、平滑胞腔内，若全体既有节点同步更新的一步闭环矩阵 $M_n\equiv M$ 已时间平移不变（步长固定为频率 $1$ 对应的周期 $T$），且线性化闭环满足 $\rho(M)<1$，噪声块 $\Sigma^{ww},\Sigma^{w\eta},\mathsf R$ 不随步变化、跨步不相关，则 (W161) 的平稳解存在并满足离散 Lyapunov 方程

$$
P=MPM^{\mathsf T}+\Sigma^{ww},
\qquad
P=\sum_{k=0}^{\infty}M^k\Sigma^{ww}(M^{\mathsf T})^k.
\tag{W166}
$$

这里仍然只有同一个全体节点同步更新矩阵 $M$ 与同一个闭环记忆核 $\mathcal K_C$：$P$ 是 $M$ 的稳态协方差，不是另设一套记忆核，也不依赖任何参考节点。若 $\rho(M)<1$ 不成立，或平滑胞腔中存在单位圆上的模态（W97 已指出平滑胞腔的隐藏块可有 $1\in\sigma(D)$，故该条件不自动成立），(W166) 的平稳解不能使用，应退回 W159–W165 的有限步协方差公式，不把平稳性当作普遍性质。§3.23 进一步证明：对 §3.22 的平滑胞腔同步矩阵 $M^\mathrm{syn}$，$B$ 坐标纯扰动必给出 $N_v$ 个特征值 $1$，故本节的 $\rho(M)<1$ 前提对完整 $M^\mathrm{syn}$ 不可能成立；但层读出斜率对 $B$ 不可观，可将层读出约化到 $q$ 子态并在另验 $\rho(Q)<1$ 下使用 (W185)–(W188)。

记全体节点读出向量为 $X^{(n)}=\bar x+H z_n+\eta^{(n)}$（$H$ 按节点堆叠 $H_a$，$\eta^{(n)}$ 按节点堆叠 $\eta_a^{(n)}$），并定义同一步与正向滞后读出协方差块

$$
\mathsf C_{ab}(0):=H_aPH_b^{\mathsf T}+\mathsf R_{ab},
\qquad
\mathsf C_{ab}(k):=H_aM^{k-1}\bigl(MPH_b^{\mathsf T}+\Sigma_b^{w\eta}\bigr)
\quad(k\ge1),
\tag{W167}
$$

其中 $\Sigma_b^{w\eta}:=\operatorname{Cov}(w_n,\eta_b^{(n)})$，负滞后约定为 $\mathsf C_{ab}(-k)=\mathsf C_{ba}(k)^{\mathsf T}$。$k=0$ 的同一步块退化为 (W162)，$k\ge1$ 的块是 (W163) 在时间平移不变、平稳二阶矩下的特例；所有既有节点使用同一时间步长 $T$ 同步更新，因此滞后只由整数步 $k$ 标记，不需要节点参考时钟。

令 $Q:=MPH^{\mathsf T}+\Sigma^{w\eta}$（$\Sigma^{w\eta}$ 按节点堆叠 $\Sigma_b^{w\eta}$）。在 $\rho(M)<1$ 下，以数字角频率 $\omega$ 定义读出离散谱密度

$$
\mathsf S(\omega):=\sum_{k\in\mathbb Z}\mathsf C(k)e^{-i\omega kT},
\qquad |\omega|\le\frac{\pi}{T},
\tag{W168}
$$

其中 $\mathsf C(k)$ 按 $a,b$ 堆叠为块矩阵。对几何级数求和得

$$
\begin{aligned}
\mathsf S(\omega)
={}&\mathsf C(0)
+e^{-i\omega T}H\bigl(I_{d_V}-e^{-i\omega T}M\bigr)^{-1}Q\\
&+e^{i\omega T}Q^{\mathsf T}
\bigl(I_{d_V}-e^{i\omega T}M^{\mathsf T}\bigr)^{-1}H^{\mathsf T}.
\end{aligned}
\tag{W169}
$$

(W169) 是同一同步闭环矩阵 $M$ 下读出协方差的离散傅里叶谱，不是第二个记忆核，也不是新的物理场；由于采样步长为 $T$，谱只依赖于无量纲相位 $\omega T$，并以 $2\pi/T$ 为周期，$|\omega|\le\pi/T$ 即奈奎斯特频带。频率 $1$ 对应的周期 $T$ 在此只确定离散步长和频率标度，不把读出序列外推为连续时间波函数。

**§3.20 边界**：

1. W166–W169 只在固定节点集、固定拓扑、平滑胞腔、时间平移不变的同步一步矩阵 $M$、平稳噪声与 $\rho(M)<1$ 下成立；不处理出生、R1 删点、图结构改变、阈值跳变或时变胞腔。平滑胞腔并不自动保证 $\rho(M)<1$（尤其隐藏块可有单位模模态），故平稳性必须单独检查。§3.23 证明：对平滑胞腔同步矩阵 $M^\mathrm{syn}$，完整状态因 $B$ 坐标单位特征值 $1$ 必不满足 $\rho(M^\mathrm{syn})<1$，层读出约化到 $q$ 子态后只条件于 $\rho(Q)<1$（见 (W182)–(W188)），完整状态的 (W166)–(W169) 不得直接套用。
2. $M$、$H$、$\Sigma^{ww}$、$\Sigma^{w\eta}$ 仍须来自同一节点弦模型的具体局域线性化；(W138)/(W142) 只给 $\mathsf R$，不由它单独推出这些块；$\mathsf S(\omega)$ 只是读出协方差谱，不推出 $G_{ij}$、$\beta_\mathrm{gr}$、$d_\mathrm{norm}^\mathrm{gr}$、$\rho_T$ 的规则定标或数值。
3. W166–W169 不把读出谱或任何协方差称为物理 $T_{\mu\nu}$，不推出 $\nabla_\mu T^{\mu\nu}=0$、温度、相变、$S_5$ 等变形式或 W6 的非对角读出相干项；不改既有 W 条目与同一节点弦模型定义、数值、缺口状态，不建立两方案统一桥。


### [条件命题] 3.21 全体既有节点同步更新的一步五通道联合读出（构造）

§3.16–§3.17 的联合读出以 H3“每步只选一个执行节点 $i$”为前提，目标节点收入只来自该单个源节点。按统一时间口径，时间步长固定为频率 $1$ 对应的周期 $T$，每步所有既有节点同步更新；§3.19–§3.20 已把同一闭环记忆核写成全体节点同步一步矩阵 $M_n$，但其中的读出噪声块仍作为条件性输入。本小节把 §3.15–§3.16 的规范层账目读出扩展到**固定节点集 $V$ 的全体节点同步一步**：每个既有节点 $i\in V$ 在同一步各执行一次自身事件，同时接收其他节点连接成功产生的收入转移；不引入调度核，不指定参考节点，不改 (W10) 概率测度、主模型账目或五通道定义。只给出条件于步前态与局部结果联合分布的一步联合读出及协方差；一般相关波态的联合分布仍按 W131 处理，局部乘积态给出闭式。

#### 3.21.1 同步一步的节点层增量

固定步前态 $\varsigma_n$ 与既有节点集 $V$（$N_v=|V|$），步长取时间步 $T$ 即频率 $1$ 对应的周期。对每个 $i\in V$，令 $\omega_i\in\Omega_i$ 为节点 $i$ 本步自身事件的结果，记

$$
A_i:=\Delta x_i(\omega_i)=E_i\rho_\text{持}+P_iZ_i(\omega_i)\rho_\text{产}+Y_i(\omega_i)\rho_\text{支},
$$

即 (W135) 的规范单事件读出。对 $j\ne i$，定义源节点 $j$ 本步连接成功且以 $i$ 为目标的指示

$$
I_{j\to i}(\omega_j):=\mathbf 1_{\{\omega_j=(\text{连},i),\ i\in\mathcal E_j^\circ(\mathcal R_\mathrm{live},B_j)\}},
$$

并记其边缘概率 $p_{j\to i}:=q_{j,\text{连}}\mu_{j\to i}$（当 $i\in\mathcal E_j^\circ(\mathcal R_\mathrm{live},B_j)$，否则取 $p_{j\to i}=0$）。在可行候选集上 $E_{j\to i}=E_i$，故源 $j$ 向目标 $i$ 的收入转移读出为

$$
B_{j\to i}(\omega_j):=E_i I_{j\to i}(\omega_j)\,\tau_\text{收},
\qquad
\tau_\text{收}:=e_\text{收}-e_\text{余}\in H .
$$

定义节点 $i$ 在全体节点同步一步中的**总层增量**

$$
\begin{aligned}
X_i^\mathrm{syn}(\boldsymbol\omega)
&:=A_i+\sum_{j\in V\setminus\{i\}}B_{j\to i}(\omega_j)\\
&=E_i\rho_\text{持}
+P_iZ_i(\omega_i)\rho_\text{产}
+Y_i(\omega_i)\rho_\text{支}
+E_i\Bigl(\sum_{j\ne i}I_{j\to i}(\omega_j)\Bigr)\tau_\text{收}.
\end{aligned}
\tag{W170}
$$

右端每个节点读入仍属于 $H$，故 $X_i^\mathrm{syn}(\boldsymbol\omega)\in H$。与 §3.16 的 H3 单执行节点情形不同，(W170) 对全部 $i\in V$ 同时保留自身事件项 $A_i$ 与来自所有其他源节点的收入项；若多个源节点同一步均连接成功到同一目标 $i$，按 (W170) 直接相加各笔收入转移，不另加优先级、同时连接数限制或目标容量限制。$i$ 自身事件若为连接成功到 $t$，其支付已包含在 $A_i$ 的 $Y_i(\omega_i)\rho_\text{支}$ 中，不在 $X_i^\mathrm{syn}$ 中重复计入；对应收入只进入目标节点 $t$ 的 $X_t^\mathrm{syn}$。当 $p_{j\to i}=0$（无连接候选或连失败）时相应项自动为零，$X_i^\mathrm{syn}$ 退化为 $A_i$。

#### 3.21.2 同步一步的均值、协方差块与原型

记 $\boldsymbol\omega=(\omega_i)_{i\in V}$ 的联合分布为步前态给出的 $P(\boldsymbol\omega\mid\varsigma_n)$。对任意联合分布，由期望线性性与 $I_{j\to i}$ 的边缘概率得

$$
\mathsf m_i^\mathrm{syn}
:=\mathbb E[X_i^\mathrm{syn}]
=\mathsf m_i+E_i\sum_{j\ne i}p_{j\to i}\tau_\text{收},
\tag{W171}
$$

其中 $\mathsf m_i:=E_i\rho_\text{持}+q_{i,\text{产}}P_i\rho_\text{产}+\mu_i\rho_\text{支}$ 与 $\mu_i$ 来自 (W136)–(W137)。第一项是节点自身事件的均值，第二项是全部其他源节点向 $i$ 支付收入的均值；该项对一般联合分布只依赖各源节点边缘概率。

若多体波态在步前态下为局部乘积态 $\bigotimes_{i\in V}|\Psi_i\rangle$（各节点自身事件结果独立），则不同源节点的事件独立，且目标 $i$ 自身的 $A_i$ 与来自 $j\ne i$ 的收入 $B_{j\to i}$ 独立。记自身事件协方差 $\mathsf C_i$ 仍由 (W138) 给出。对每个源 $j\ne i$，$I_{j\to i}$ 为 Bernoulli$(p_{j\to i})$，其贡献 $B_{j\to i}$ 的协方差为 $E_i^2p_{j\to i}(1-p_{j\to i})\tau_\text{收}\tau_\text{收}^{\mathsf T}$；不同源 $j$ 相互独立，故对角块为

$$
\mathsf C_{ii}^\mathrm{syn}
=\mathsf C_i
+E_i^2\sum_{j\ne i}p_{j\to i}(1-p_{j\to i})\,\tau_\text{收}\tau_\text{收}^{\mathsf T}.
\tag{W172}
$$

自身事件与自身作为源的连接支付对目标收入的交叉协方差直接沿用 §3.16 的 H3 条件块：对 $i\ne k$，

$$
\begin{aligned}
\operatorname{Cov}(A_i,B_{i\to k})
&=E_kp_{i\to k}
\Bigl[-q_{i,\text{产}}P_i\rho_\text{产}
+(E_k-\mu_i)\rho_\text{支}\Bigr]\tau_\text{收}^{\mathsf T},
\end{aligned}
\tag{W173}
$$

其中用了 $\operatorname{Cov}(P_iZ_i,I_{i\to k})=-q_{i,\text{产}}P_ip_{i\to k}$、$\operatorname{Cov}(Y_i,I_{i\to k})=p_{i\to k}(E_k-\mu_i)$，正是 (W142) 中 $\mathsf C_{it}$ 的同一表达式。

在局部乘积态下，对 $i\ne k$，(W170) 中 $X_i^\mathrm{syn}$ 与 $X_k^\mathrm{syn}$ 的非零交叉来源有三类：源 $i$ 的自身事件 $\mathrm{Cov}(A_i,B_{i\to k})$、源 $k$ 的自身事件 $\mathrm{Cov}(B_{k\to i},A_k)$，以及第三个源 $j\ne i,k$ 不能同一步同时指向 $i$ 与 $k$ 所给的负协方差。于是

$$
\begin{aligned}
\mathsf C_{ik}^\mathrm{syn}
&=\operatorname{Cov}(A_i,B_{i\to k})
+\operatorname{Cov}(B_{k\to i},A_k)
-\sum_{j\in V\setminus\{i,k\}}E_iE_kp_{j\to i}p_{j\to k}\,
\tau_\text{收}\tau_\text{收}^{\mathsf T}\\
&=E_kp_{i\to k}
\Bigl[-q_{i,\text{产}}P_i\rho_\text{产}
+(E_k-\mu_i)\rho_\text{支}\Bigr]\tau_\text{收}^{\mathsf T}\\
&\quad
+E_ip_{k\to i}\tau_\text{收}
\Bigl[-q_{k,\text{产}}P_k\rho_\text{产}
+(E_i-\mu_k)\rho_\text{支}\Bigr]^{\mathsf T}\\
&\quad
-\sum_{j\in V\setminus\{i,k\}}E_iE_kp_{j\to i}p_{j\to k}\,
\tau_\text{收}\tau_\text{收}^{\mathsf T},
\qquad
\mathsf C_{ki}^\mathrm{syn}=(\mathsf C_{ik}^\mathrm{syn})^{\mathsf T}.
\end{aligned}
\tag{W174}
$$

其中第一项来自源 $i$ 的支付与节点 $i$ 自身事件的关联，第二项来自源 $k$ 的支付与节点 $k$ 自身事件的关联，第三项来自共同源 $j$ 的互斥目标选择（$I_{j\to i}I_{j\to k}=0$，$i\ne k$）；其余配对在局部乘积态下独立而为零。需注意：即使各节点自身事件独立，目标收入转移仍使 $\mathsf C_{ik}^\mathrm{syn}\ne0$，故 (W174) 一般非零，不能把同步一步简单当作各节点独立块或套用 (W134) 的纯对角乘积态形式。若波态是闭环型或混合型的非乘积条件态，则 (W172)–(W174) 不适用，必须按 (W170) 的联合协方差直接代入 (W131)。

将 (W170)–(W174) 代入 (W131)–(W133)，得同步一步的 DF6.3 型波侧条件原型

$$
\begin{aligned}
\mathsf T_\mathrm{em}^{\Psi,\mathrm{syn}}
&:=\overline{\mathsf m}^\mathrm{syn}
\bigl(\overline{\mathsf m}^\mathrm{syn}\bigr)^{\mathsf T}
+\frac{\beta_\mathrm{gr}}{d_\mathrm{norm}^\mathrm{gr}}\mathcal Q(\mathsf m^\mathrm{syn})\\
&\quad+\frac{1}{N_v^2}\sum_{i,j\in V}\mathsf C_{ij}^\mathrm{syn}
+\frac{\beta_\mathrm{gr}}{d_\mathrm{norm}^\mathrm{gr}}
\sum_{i<j}G_{ij}
\bigl(\mathsf C_{ii}^\mathrm{syn}+\mathsf C_{jj}^\mathrm{syn}
-\mathsf C_{ij}^\mathrm{syn}-\mathsf C_{ji}^\mathrm{syn}\bigr),
\end{aligned}
\tag{W175}
$$

其中

$$
\overline{\mathsf m}^\mathrm{syn}:=\frac1{N_v}\sum_{i\in V}\mathsf m_i^\mathrm{syn},
\qquad
\mathcal Q(\mathsf m^\mathrm{syn})
:=\sum_{i<j}G_{ij}
(\mathsf m_i^\mathrm{syn}-\mathsf m_j^\mathrm{syn})
(\mathsf m_i^\mathrm{syn}-\mathsf m_j^\mathrm{syn})^{\mathsf T}.
$$

(W175) 只是 (W133) 在全体节点同步一步读出上的代入：每个 $X_i^\mathrm{syn}\in H$，故 $\xi\in H$、$\mathbb E[\xi\xi^{\mathsf T}]\succeq0$、$\mathcal Q^\Psi\succeq0$，从而 $\mathsf T_\mathrm{em}^{\Psi,\mathrm{syn}}$ 仍对称、零和、在 $H$ 上半正定。与 §3.16 的 H3 单步原型 (W145) 不同，(W175) 不再只含单一执行节点与目标节点，而是包含全部既有节点的自身事件与全部目标收入；(W175) 中的交叉块 $\mathsf C_{ij}^\mathrm{syn}$ 即使在各节点自身结果独立时也一般非零，因此不能直接用 (W134) 的 $\sum_iw_i\mathsf C_i$ 代替。

#### 3.21.3 与 §3.19–§3.20 的接口及边界

若把一步五通道读出按节点堆叠，记中心化同步层读数 $\delta X_i^\mathrm{syn}:=X_i^\mathrm{syn}-\mathsf m_i^\mathrm{syn}$，则在步前态固定、局部乘积态下，其节点块协方差矩阵正好由 (W172) 的对角块与 (W174) 的交叉块给出。它可作为同一节点弦模型在**该同步层读出约定下**的一个规则化读出协方差输入候选：当 §3.19–§3.20 的读出量取为层账目五通道时，可将该块协方差用于相应的同一步读出块。但必须区分两层：(W170) 是单步层账目增量，不是状态坐标 $z_n$ 的线性化映射 $H_a z_n+\eta_a$；它不给出 $M_n$、$H_a$、$\Sigma^{ww}$、$\Sigma^{w\eta}$，不把 (W172)/(W174) 当作 §3.20 平稳谱密度所需的全部噪声输入，也不把 $X_i^\mathrm{syn}$ 与 §3.19 的状态坐标 $z_n$ 混同。

**§3.21 边界**：

1. 本节条件于固定步前态与步前既有节点集 $V$；每个 $i\in V$ 在同一步执行一次自身事件并按统一时间步长 $T$ 同步推进。不处理同一生存期内新出生节点进入本步读数、R1 删点、图结构改变、阈值跳变、停时或存活集变化；这些仍归主模型与 W17。
2. (W170) 只把 (W135) 的自身事件读出与 (W140) 的目标收入项按同步全体既有节点相加；不改变 (W10) 概率测度、五通道账目定义、$A_4/C_4$、$\Theta$、$\mathcal Q$、$\beta_\mathrm{gr}$ 或 $G_{ij}$，也不推导 $q_i,\rho_i,\mu_{i\to t},P_i,E_i$ 的函数形式与数值。多源同时指向同一目标时只按账目转移相加，不增加主模型未给出的限制或规则。
3. (W172)–(W174) 仅在局部乘积态（各节点自身事件独立）下成立；一般相关、闭环或混合型多体波态的联合分布不由本节给出，须回到 (W170) 与 (W131) 的一般联合协方差形式；非对角读出相干项仍属 W6，未纳入。
4. 本节始终不引入调度核 $\kappa_\mathrm{sch}$，也不指定参考节点；§3.16–§3.17 的 H3 单执行节点条件与调度混合块保留为历史条件性读出工具，不再作为同步时间推进规则。本节不建立波函数方案与供需张量方案的统一桥、不合并公式编号或概率规则，不把 $\mathsf T_\mathrm{em}^{\Psi,\mathrm{syn}}$ 称为物理时空 $T_{\mu\nu}$，不推出 $\nabla_\mu T^{\mu\nu}=0$、温度、相变或 $S_5$ 等变形式。
5. W170–W175 不推出 $G_{ij}$、$\beta_\mathrm{gr}$、$d_\mathrm{norm}^\mathrm{gr}$、$\rho_T$ 的规则定标或数值；不闭合 §3.19–§3.20 的局域线性化、平稳性检验或跨步递推。W16 与 W17 均保留编号且不记为整体闭合。


### [条件命题] 3.22 平滑胞腔内全体节点同步状态均值映射、读出线性化与噪声联合协方差（构造）

§3.21 给出了全体既有节点同步一步的五通道读出及其均值／协方差，但 §3.19–§3.20 中的 $M_n$、$H_a$、$\Sigma^{ww}$、$\Sigma^{w\eta}$ 仍作为条件性输入。本小节沿用 §3.11.1 的局域状态坐标与平滑胞腔条件，在**全体既有节点每步同步执行自身事件**的口径下，把这些输入在局部乘积态与固定结果分支的一阶期望映射层面逐项写出：同步状态均值映射与 Jacobian (W176)–(W177)、同步层读出的精确仿射斜率 (W178)、状态新颖度协方差 (W179) 以及状态—读出交叉协方差 (W180)。这不引入调度核 $\kappa_\mathrm{sch}$，不指定参考节点；所有节点同一步一起更新，旧 §3.11.1 的 H3 单执行节点加权 $\sum_j\kappa_jM^{(j)}$ 由同步平均映射 $\bar\Phi^\mathrm{syn}$ 的 Jacobian 取代。所得为平滑胞腔内的一步条件性局部识别，不闭合跨阈值、出生、R1 删点或非线性记忆。

#### 3.22.1 同步状态均值映射与 Jacobian

取 §3.11.1 的局域状态坐标

$$
x_i=(B_i,q_{i,\text{增}},q_{i,\text{连}})^{\mathsf T}\in\mathbb R^3,
\qquad
q_{i,\text{产}}=1-q_{i,\text{增}}-q_{i,\text{连}},
$$

记全状态 $x=(x_i)_{i\in V}$。沿用 §3.11.1 的平滑胞腔量与记法

$$
\mathcal C_i:=\sum_{k=1}^{K_i(B_i)}\rho_i(F_i+k)\,hk,\qquad
\mathcal E_i:=\sum_{t\in\mathcal E_i^\circ(\mathcal R_\mathrm{live},B_i)}\mu_{i\to t}E_t,
\qquad
\tilde\mu_{j\to i}:=\mu_{j\to i}\mathbf 1_{\{i\in\mathcal E_j^\circ\}},
$$

并将在该胞腔内视为固定的 $F_i,E_i,P_i,\theta_i,\chi_i,\delta_i$ 与上述 $\mathcal C_i,\mathcal E_i,\tilde\mu_{j\to i}$ 保留为参数。令 $\mathbf y_i^{(\omega)}\in\mathbb R^2$ 为 (W95) 表中节点 $i$ 在结果 $\omega$ 下的未遗忘倾向更新向量，定义含遗忘的结果更新向量

$$
\mathbf u_i(\omega):=(1-\lambda)\mathbf y_i^{(\omega)}+\frac{\lambda}{3}\mathbf 1_2,
\qquad
\bar{\mathbf u}_i(q_i):=\mathbb E_{\omega_i\sim p_i(\cdot)}[\mathbf u_i(\omega_i)]
=\sum_\omega p_i(\omega)\mathbf u_i(\omega).
$$

在全体既有节点同步一步中，每个节点 $i$ 同时更新自己的 $B_i$ 与 $\mathbf q_i=(q_{i,\text{增}},q_{i,\text{连}})^{\mathsf T}$，并接收所有其他源节点连接成功的收入；故条件期望一步映射为

$$
\bar\Phi_i^\mathrm{syn}(x):=
\begin{pmatrix}
\bar B_i^\mathrm{syn}(x)\\[2pt]
\bar{\mathbf u}_i(q_i)
\end{pmatrix}
=
\begin{pmatrix}
B_i-E_i+q_{i,\text{产}}P_i-q_{i,\text{增}}\mathcal C_i-q_{i,\text{连}}\mathcal E_i
+\displaystyle\sum_{j\ne i}q_{j,\text{连}}\tilde\mu_{j\to i}E_i\\[6pt]
\bar{\mathbf u}_i(q_i)
\end{pmatrix}.
\tag{W176}
$$

这里 $\mathbb E$ 对局部乘积态下的 (W10) 结果分布取，**不**对调度核加权：所有既有节点都执行一次自身事件，因此没有 $(1-\kappa_i)$ 的“未选中保持”项；目标收入来自全部 $j\ne i$，不再只是单个执行源。$\bar B_i^\mathrm{syn}$ 对 $x$ 为仿射函数，$\bar{\mathbf u}_i(q_i)$ 由 (W95) 的分支表与概率 $p_i(\omega)$ 给出。

记 $J_i^{qq}:=\partial\bar{\mathbf u}_i/\partial(q_{i,\text{增}},q_{i,\text{连}})$；由 (W95)，
$J_i^{qq}=(1-\lambda)\bigl[\sum_\omega p_{i,\omega}J_\omega+\sum_\omega\mathbf y_{i,\omega}(\nabla_q p_{i,\omega})^{\mathsf T}\bigr]$。
在节点分块次序 $x_i=(B_i,q_{i,\text{增}},q_{i,\text{连}})^{\mathsf T}$ 下，同步平均映射 (W176) 在参考状态 $x^*$ 处的 Jacobian $M^\mathrm{syn}:=\partial\bar\Phi^\mathrm{syn}/\partial x|_{x^*}$ 的节点块为

$$
(M^\mathrm{syn})_{ij}=
\begin{pmatrix}
\delta_{ij} &
-\delta_{ij}(P_i+\mathcal C_i) &
-\delta_{ij}(P_i+\mathcal E_i)+(1-\delta_{ij})E_i\tilde\mu_{j\to i}\\[4pt]
0 & \delta_{ij}(J_i^{qq})_{11} & \delta_{ij}(J_i^{qq})_{12}\\[4pt]
0 & \delta_{ij}(J_i^{qq})_{21} & \delta_{ij}(J_i^{qq})_{22}
\end{pmatrix},
\qquad i,j\in V.
\tag{W177}
$$

与 (W96) 的 H3 调度加权 $M_n^\mathrm{st}=\sum_j\kappa_jM_n^{(j)}$ 对比：(W177) 的 $qq$ 块各节点取全量 $J_i^{qq}$（无 $(1-\kappa_i)I$ 保持项）；$B$ 行的自身 $q$ 导数取全量权重 $1$，且对每个 $j\ne i$ 都有来自源 $j$ 的目标收入列 $E_i\tilde\mu_{j\to i}$（不再乘 $\kappa_j$）。因此不能在同步口径下把旧 $\sum_j\kappa_jM^{(j)}$ 直接当作全体节点同步一步矩阵；只有当所有节点都按同步规则执行时 (W177) 才给出完整的局域状态 Jacobian。由于 $B$ 更新对 $x$ 是仿射的，$B$ 行没有二次余项；$qq$ 块来自 (W95) 的二次型期望，在偏离 $x^*$ 时存在二阶及高阶余项，故 (W177) 只是平滑胞腔内的一阶 Jacobian。

#### 3.22.2 同步层读出的斜率与状态—读出联合协方差

由 §3.21 (W171)，固定参数下同步层读出均值对状态 $x$ 的依赖来自 $q_{i,\text{产}}$、$\mu_i=q_{i,\text{增}}\mathcal C_i+q_{i,\text{连}}\mathcal E_i$ 与其他节点的 $q_{j,\text{连}}$，而不依赖任何 $B_j$：

$$
\mathsf m_i^\mathrm{syn}(x)
=\mathsf m_i^\mathrm{syn}(x^*)+H_i^\mathrm{syn}(x-x^*),
\tag{W178}
$$

其中 $H_i^\mathrm{syn}:\mathbb R^{3|V|}\to H$ 为 $5\times3|V|$ 矩阵，其节点列块为

$$
(H_i^\mathrm{syn})_{:,B_j}=0,
\qquad
(H_i^\mathrm{syn})_{:,q_{j,\text{增}}}
=\delta_{ij}\bigl(-P_i\rho_\text{产}+\mathcal C_i\rho_\text{支}\bigr),
$$

$$
(H_i^\mathrm{syn})_{:,q_{j,\text{连}}}
=\delta_{ij}\bigl(-P_i\rho_\text{产}+\mathcal E_i\rho_\text{支}\bigr)
+(1-\delta_{ij})E_i\tilde\mu_{j\to i}\tau_\text{收}.
$$

因固定参数下 $q_{i,\text{产}}=1-q_{i,\text{增}}-q_{i,\text{连}}$、$\mu_i$ 与目标收入均对 $q$ 仿射，(W178) 在平滑胞腔内是**精确恒等式**而非近似展开；$H_i^\mathrm{syn}$ 即 §3.19 (W160) 中 $H_a^{(n)}$ 在该同步层读出规范下的候选。记步前状态的线性化读出噪声

$$
\eta_i:=X_i^\mathrm{syn}-\mathsf m_i^\mathrm{syn}(x)\in H,
\qquad
\mathbb E[\eta_i\mid x]=0,
$$

则 $X_i^\mathrm{syn}=\mathsf m_i^\mathrm{syn}(x^*)+H_i^\mathrm{syn}(x-x^*)+\eta_i$，即 (W160) 的同步层读出形式；其条件协方差块 $\mathsf C_{ib}^\mathrm{syn}=\operatorname{Cov}(\eta_i,\eta_b)$ 在局部乘积态下由 (W172) 与 (W174) 给出。

下面给出一步**状态新颖度**及其与 $\eta$ 的联合协方差。对节点 $i$ 定义去除其他源收入的局部中心化新颖度

$$
\mathbf s_i(\omega_i):=
\begin{pmatrix}
P_i\bigl(Z_i-q_{i,\text{产}}\bigr)-(Y_i-\mu_i)\\
\mathbf u_i(\omega_i)-\bar{\mathbf u}_i
\end{pmatrix}\in\mathbb R^3,
\qquad
R_{j\to i}(\omega_j):=E_i\bigl(I_{j\to i}-p_{j\to i}\bigr)\in\mathbb R,
$$

则同步状态一步的新颖度为

$$
\xi_i^\mathrm{st}:=
\begin{pmatrix}
\xi_{B_i}\\ \xi_{q_i}
\end{pmatrix}
=\mathbf s_i+e_B\sum_{j\ne i}R_{j\to i},
\qquad
e_B=(1,0,0)^{\mathsf T},\quad
\mathbb E[\xi_i^\mathrm{st}\mid x]=0.
$$

记 $\mathbf u_i^{(\text{连})}:=\mathbf u_i((\text{连},\text{成}))$（连成分支的更新向量，与目标无关），并定义源—目标状态混合协方差列向量

$$
\mathfrak c_{i\to k}:=\operatorname{Cov}(\mathbf s_i,R_{i\to k})
=E_kp_{i\to k}
\begin{pmatrix}
\mu_i-E_k-q_{i,\text{产}}P_i\\
u_{z,i}^{(\text{连})}-\bar u_{z,i}\\
u_{c,i}^{(\text{连})}-\bar u_{c,i}
\end{pmatrix}
\in\mathbb R^3.
$$

在局部乘积态下，$\xi^\mathrm{st}$ 的条件协方差块为

$$
\Sigma_{ii}^{ww}
=\operatorname{Cov}(\mathbf s_i)
+\sum_{j\ne i}E_i^2p_{j\to i}(1-p_{j\to i})\,e_Be_B^{\mathsf T},
\tag{W179}
$$

$$
\Sigma_{ik}^{ww}
=\mathfrak c_{i\to k}e_B^{\mathsf T}
+e_B\mathfrak c_{k\to i}^{\mathsf T}
-\sum_{j\in V\setminus\{i,k\}}E_iE_kp_{j\to i}p_{j\to k}\,
e_Be_B^{\mathsf T},
\qquad i\ne k.
$$

第一项来自源 $i$ 自身状态新颖度与其向 $k$ 支付收入的关联，第二项来自源 $k$ 自身状态新颖度与其向 $i$ 支付收入的关联，第三项来自共同源 $j$ 的互斥目标选择；其余项在局部乘积态下独立为零。可见即使各节点自身事件独立，同步状态新颖度也会通过收入转移产生节点间块协方差；只有 $p_{j\to i}=0$ 时才退化为对角块 $\operatorname{Cov}(\mathbf s_i)$。

再记

$$
\mathfrak q_i
:=\operatorname{Cov}_{\omega_i}\bigl(\mathbf u_i(\omega_i),A_i(\omega_i)\bigr)
=\sum_\omega p_i(\omega)
\bigl[\mathbf u_i(\omega)-\bar{\mathbf u}_i\bigr]
\bigl[A_i(\omega)-\mathsf m_i\bigr]^{\mathsf T}
\in\mathbb R^{2\times5},
\qquad
e_5=(0,0,0,0,1)^{\mathsf T}.
$$

由 $\xi_{B_i}=-e_5^{\mathsf T}\eta_i$（层读出的第五分量为余额增量的相反数）以及 $\xi_{q_i}$ 只依赖本节点结果 $\omega_i$，状态—读出交叉协方差块 $\Sigma_{ib}^{\mathrm{st},\eta}:=\operatorname{Cov}(\xi_i^\mathrm{st},\eta_b)$ 为

$$
\Sigma_{ib}^{\mathrm{st},\eta}
=
\begin{pmatrix}
-e_5^{\mathsf T}\mathsf C_{ib}^\mathrm{syn}\\[2pt]
\mathfrak r_{ib}
\end{pmatrix},
\qquad
\mathfrak r_{ib}:=
\begin{cases}
\mathfrak q_i, & b=i,\\[2pt]
E_bp_{i\to b}\bigl(\mathbf u_i^{(\text{连})}-\bar{\mathbf u}_i\bigr)\tau_\text{收}^{\mathsf T}, & b\ne i.
\end{cases}
\tag{W180}
$$

这里 $b=i$ 的 $q$ 行来自同一节点自身事件对 $\mathbf u_i$ 与 $A_i$ 的联合依赖；$b\ne i$ 时只有源 $i$ 向目标 $b$ 的连接收入项依赖 $\omega_i$，故 $q$ 行只剩 $\operatorname{Cov}(\mathbf u_i(\omega_i), E_b(I_{i\to b}-p_{i\to b})\tau_\text{收}^{\mathsf T})$，其余项独立为零。

#### 3.22.3 与 §3.19–§3.20 的接口及边界

在平滑胞腔内把同步一步写成 $x_{n+1}=\Phi_{\boldsymbol\omega_n}^\mathrm{syn}(x_n)$，其条件均值为 (W176)，令状态新颖度 $\xi_n^\mathrm{st}:=x_{n+1}-\bar\Phi^\mathrm{syn}(x_n)$。相对参考状态 $x^*$ 记 $z_n:=x_n-x^*$，则一阶展开给出

$$
z_{n+1}=M^\mathrm{syn}z_n+\xi_n^\mathrm{st}+r_n,
\qquad
r_n=O(\|z_n\|^2),
\tag{W181}
$$

其中 $r_n$ 来自 $\bar{\mathbf u}_i$ 的非线性部分（主要为 $qq$ 块的二次项），$B$ 行没有二次余项。若按 §3.19 的一阶线性化约定舍弃 $r_n$，则 (W159) 的 $M_n$ 在平滑胞腔内可取 $M^\mathrm{syn}$ (W177)，$w_n$ 可取条件零均值状态新颖度 $\xi_n^\mathrm{st}$；其条件协方差由 (W179) 给出，而 $w_n$ 与层读出噪声 $\eta_b$ 的交叉协方差由 (W180) 给出，即 $\Sigma^{ww}\to\Sigma^{ww}_\mathrm{syn}$、$\Sigma^{w\eta}_{b}\to\Sigma^{\mathrm{st},\eta}_{\cdot b}$。当读出量取同步层读出 $X_b^\mathrm{syn}$ 时，$H_b\to H_b^\mathrm{syn}$、$\mathsf R_{ab}\to\mathsf C_{ab}^\mathrm{syn}$（(W172)/(W174)）。因此 §3.19–§3.20 中的四个线性化输入在“平滑胞腔、固定结果分支、局部乘积态、一阶线性化”层面都获得了局域规则表达；但这些量仍依赖当前前态 $q$（尤其 $\Sigma^{ww}_\mathrm{syn}$、$\mathsf C^\mathrm{syn}$ 通过概率 $q$ 依赖状态），而且 §3.23 将证明完整 $M^\mathrm{syn}$ 必含 $B$ 的单位特征值 $1$，故不能直接对它使用 (W166)–(W169) 的 $\rho(M)<1$ 平稳公式；只有在固定参考胞腔把噪声冻结、并对约化倾向子态 $Q$ 另验 $\rho(Q)<1$ 后，才可按 §3.23 的 (W185)–(W188) 作为该胞腔层读出的线性化稳态近似使用。

**§3.22 边界**：

1. 本节沿用 §3.11.1 平滑胞腔条件，并明确在本胞腔内把 $F_i,E_i,P_i,\mathcal C_i,\mathcal E_i,\tilde\mu_{j\to i},\theta_i,\chi_i,\delta_i$ 视为固定参数；不处理 $K_i(B_i)$ 或 $\mathcal E_i^\circ$ 的阈值跳变、支撑重归一、增殖出生、R1 删点、图结构或存活集变化。旧 §3.11.1 的调度核加权 $M_n^\mathrm{st}$ 不再作为同步时间推进规则；本节不引入 $\kappa_\mathrm{sch}$ 或参考节点。
2. $\bar\Phi^\mathrm{syn}$ 与 $M^\mathrm{syn}$ 是局部乘积态下对 (W10) 结果分布取条件期望所得的平均一步映射及其一阶 Jacobian，不是单条随机轨线的确定性映射；$qq$ 块来自 (W95) 的二次型，$r_n$ 一般非零。不能把 (W177) 当作全局精确线性化，也不能把 (W179)–(W180) 当作非线性多步过程的精确协方差；跨胞腔记忆响应仍归 W10、W13。
3. (W179)–(W180) 的闭式用了局部乘积态下不同源节点结果独立；闭环型或混合型非乘积多体波态的相关性需回到一般联合分布直接计算，或按强连通块分解另行处理。非对角读出相干项（W6）仍未纳入。
4. 即使 $M^\mathrm{syn}$ 在某个参考点给定，完整矩阵的 $\rho(M^\mathrm{syn})<1$ 也**不可能成立**：§3.23 的 (W182)–(W183) 表明只要 $N_v\ge1$，$B$ 坐标纯扰动是特征值 $1$ 的 $N_v$ 个特征向量；倾向更新 $J_i^{qq}$ 的谱也需单独检查，约化稳态只条件于 $\rho(Q)=\max_i\rho(J_i^{qq})<1$（见 §3.23）。$q_i$ 与收入转移使 $\Sigma^{ww}_\mathrm{syn}$、$\Sigma^{\mathrm{st},\eta}$、$\mathsf C^\mathrm{syn}$ 依赖前态，故完整状态的 (W166)–(W169) 不能直接套用，约化层读出稳态 (W185)–(W188) 也只是冻结参考胞腔下的条件性近似，不是原随机过程的普遍平稳结论。
5. W176–W181 不推导 $q_i,\rho_i,\mu_{i\to t}$ 的新形式或数值，不改变 (W10)、五通道账目、$A_4/C_4$、$\Theta$、$\mathcal Q$、$\beta_\mathrm{gr}$ 或 $G_{ij}$；不建立两方案统一桥、不合并公式编号或概率规则，不把任何读出协方差、原型或 $M^\mathrm{syn}$ 称为物理 $T_{\mu\nu}$ 或 $\nabla_\mu T^{\mu\nu}=0$。W16、W17 保留编号且不记为整体闭合。


### [条件命题] 3.23 平滑胞腔同步线性化的单位平衡模、可观测约化与 q 子态谱（构造）

§3.22 给出了平滑胞腔内同步平均映射的 Jacobian $M^\mathrm{syn}$ (W177)，而 §3.20 的稳态协方差与离散谱密度以 $\rho(M)<1$ 为前提。本小节先由 (W177) 的块结构指出：只要存在既有节点，$M^\mathrm{syn}$ 必有 $N_v$ 个特征值 $1$（平衡坐标 $B$ 的纯扰动模），故 $\rho(M^\mathrm{syn})\ge1$，(W166) 不能直接套用于完整状态。另一方面，同步层读出斜率 $H_i^\mathrm{syn}$ (W178) 对所有 $B_j$ 列恒为零，因此这些单位平衡模在该层读出中不可观测。由此在平滑胞腔内把层读出约化到倾向子态 $\mathbf q=(q_{i,\text{增}},q_{i,\text{连}})_{i\in V}$，给出约化 $q$ 子态的 Lyapunov 稳态协方差、滞后协方差与离散谱密度 (W182)–(W188)。这是对 §3.20 条件适用范围的精确化，不新增物理规则，也不把 $B$ 坐标从完整节点弦模型中删除。

#### 3.23.1 单位平衡模与谱分解

按全体节点的平衡坐标与倾向坐标分块排列状态：

$$
x=\binom{B}{\mathbf q},
\qquad
B=(B_i)_{i\in V}\in\mathbb R^{N_v},
\qquad
\mathbf q=(q_{i,\text{增}},q_{i,\text{连}})_{i\in V}\in\mathbb R^{2N_v}.
$$

由 (W177) 的节点块结构，$B$ 行对 $B$ 块的导数为单位阵，$q$ 行对 $B$ 块的导数为零，故存在 $N_v\times 2N_v$ 实矩阵 $\mathcal A_{Bq}$ 使

$$
M^\mathrm{syn}=
\begin{pmatrix}
I_{N_v} & \mathcal A_{Bq}\\
0 & Q
\end{pmatrix},
\qquad
Q:=\operatorname{diag}_{i\in V}J_i^{qq}\in\mathbb R^{2N_v\times 2N_v}.
\tag{W182}
$$

其中 $\mathcal A_{Bq}$ 的行块 $i$、列块 $j$ 为
$\bigl[-\delta_{ij}(P_i+\mathcal C_i),\;-\delta_{ij}(P_i+\mathcal E_i)+(1-\delta_{ij})E_i\tilde\mu_{j\to i}\bigr]$。
对任意 $b\in\mathbb R^{N_v}$，

$$
M^\mathrm{syn}\binom{b}{0}=\binom{b}{0},
\qquad
\det(\lambda I_{3N_v}-M^\mathrm{syn})
=(\lambda-1)^{N_v}\det(\lambda I_{2N_v}-Q),
$$

因而

$$
\sigma(M^\mathrm{syn})=\{1\}\cup\bigcup_{i\in V}\sigma(J_i^{qq}),
\qquad
\rho(M^\mathrm{syn})=\max\{1,\rho(Q)\}\ge1\quad(N_v\ge1).
\tag{W183}
$$

这里 $N_v\ge1$ 只要存在既有节点即成立；特征值 $1$ 的几何重数至少为 $N_v$，对应全部 $B$ 坐标纯扰动 $(b,0)$。这不是某个参数取值下的偶然简并，也不是参考节点或第二记忆核，而是平滑胞腔内平衡更新对 $B$ 的仿射斜率恒为 $1$（平衡收支只通过 $q$ 依赖目标收入，且本胞腔内 $q$ 不依赖 $B$）的直接代数后果。因而 §3.20 中 $\rho(M)<1$ 的条件对完整状态 $M^\mathrm{syn}$ **不可能成立**；若 $B$ 的随机平衡新颖度向单位根模有非零投影，其方差随步数增长，完整状态的 (W166) 平稳协方差一般不存在。这比 §3.20 原先“平滑胞腔不自动保证 $\rho(M)<1$”更强：对 $M^\mathrm{syn}$ 而言是结构上必不满足，而不是尚待验证。

同时，由 (W178) 对所有节点 $j$ 有 $(H_i^\mathrm{syn})_{:,B_j}=0$，故

$$
H_i^\mathrm{syn}\binom{b}{0}=0\qquad(\forall b\in\mathbb R^{N_v},\ i\in V).
$$

即 $B$ 坐标的纯单位模在同步层读出 $X_i^\mathrm{syn}$ 的线性化响应中完全不可观测：在固定光滑胞腔内把全部余额平移一个足够小的量，不改变 $(q_i,\theta_i,\chi_i,\mu_{i\to t})$ 与层读出均值 (W171)。但 $B$ 并非在完整节点弦模型中“无意义”：它仍进入 $K_i(B_i)$、$r_{i,\mathrm{bud}}(B_i)$ 与 R1 阈值，只是越过平滑胞腔边界后一阶线性化与零 $B$ 列结论不再适用（见 §3.23.3 边界）。

#### 3.23.2 约化 $q$ 子态的稳态协方差与读出谱

只考察平滑胞腔内可观测的倾向扰动 $\delta\mathbf q_n\in\mathbb R^{2N_v}$。由 (W179)，状态新颖度 $\xi_n^\mathrm{st}=(\xi_{n,B},\xi_{n,q})$ 的 $q$ 块为 $\xi_{n,q}=\mathbf u(\omega_n)-\bar{\mathbf u}$，其协方差块中，不同节点间的 $qq$ 块恒为零（因为 $q_i$ 更新只依赖本节点结果 $\omega_i$；W179 中 $B$—$q$ 交叉项只落在 $B$ 行或 $B$ 列）。因此定义

$$
\Sigma^{qq}:=\operatorname{Cov}(\xi_{n,q})
=\operatorname{diag}_{i\in V}\Sigma_i^q,
\qquad
\Sigma_i^q:=\operatorname{Cov}_{\omega_i}\bigl(\mathbf u_i(\omega_i)\bigr)\in\mathbb R^{2\times2}.
\tag{W184}
$$

记 $H_i^q$ 为 $H_i^\mathrm{syn}$ 取自 $q$ 列的 $5\times 2N_v$ 块（即删去全部 $B_j$ 零列），并记按节点堆叠的 $H^q\in\mathbb R^{5N_v\times 2N_v}$。在选取 $q$ 参考点后，同步层读出的线性化形式为

$$
\delta\mathbf q_{n+1}=Q\,\delta\mathbf q_n+w_n^q,
\qquad
X_i^{(n)}=\bar x_i^{(n)}+H_i^q\,\delta\mathbf q_n+\eta_i^{(n)},
$$

其中 $w_n^q:=\xi_{n,q}$、$\mathrm{Cov}(w_n^q)=\Sigma^{qq}$、$\mathrm{Cov}(\eta_i^{(n)})=\mathsf C_{ii}^\mathrm{syn}$、$\mathrm{Cov}(\eta_i^{(n)},\eta_b^{(n)})=\mathsf C_{ib}^\mathrm{syn}$；这里略去 $q$ 映射的二阶余项 $r_n^q$，与 §3.22 的一阶期望映射口径一致。若进一步满足**约化稳定条件**

$$
\rho(Q)=\max_{i\in V}\rho(J_i^{qq})<1,
$$

则 $q$ 子态存在唯一有限平稳协方差

$$
P_q=Q P_q Q^{\mathsf T}+\Sigma^{qq}
=\sum_{k=0}^{\infty}Q^k\Sigma^{qq}\bigl(Q^{\mathsf T}\bigr)^k,
\qquad
\mathsf C_{ab}(0)=H_a^qP_qH_b^{q\mathsf T}+\mathsf C_{ab}^\mathrm{syn}.
\tag{W185}
$$

这里 $\mathsf C_{ab}^\mathrm{syn}$ 是 §3.21 的同步层读出即时噪声协方差 (W172)/(W174)，在平滑胞腔参考点取常值。注意 (W185) 只用 $Q$ 的谱半径条件，不再要求完整 $M^\mathrm{syn}$ 的 $\rho<1$：$B$ 的单位平衡模被 $H_i^\mathrm{syn}$ 的零 $B$ 列自动消去，故不进入该层读出的平稳协方差；若 $B$ 的单位模被某个其他读出算符直接观测，则不能使用约化公式。

记 $\Sigma_b^{q\eta}:=\operatorname{Cov}(w_n^q,\eta_b^{(n)})\in\mathbb R^{2N_v\times5}$，其节点块由 (W180) 的后两行给出：

$$
\bigl(\Sigma_b^{q\eta}\bigr)_i=
\begin{cases}
\mathfrak q_i, & i=b,\\[2pt]
E_bp_{i\to b}\bigl(\mathbf u_i^{(\text{连})}-\bar{\mathbf u}_i\bigr)\tau_\text{收}^{\mathsf T}, & i\ne b,
\end{cases}
\tag{W186}
$$

其中 $\mathfrak q_i$ 与 $\mathbf u_i^{(\text{连})}$ 见 §3.22。令 $\mathsf C_{ab}(k):=\operatorname{Cov}(X_a^{(n+k)},X_b^{(n)})$ 为第一指标较晚、第二指标较早的正向滞后块（$k\ge0$；负滞后约定为 $\mathsf C_{ab}(-k)=\mathsf C_{ba}(k)^{\mathsf T}$）。在 $\rho(Q)<1$ 下，$k\ge1$ 时

$$
\mathsf C_{ab}(k)
=H_a^q Q^{k-1}\bigl(QP_qH_b^{q\mathsf T}+\Sigma_b^{q\eta}\bigr),
\tag{W187}
$$

记按节点堆叠的 $\Sigma^{q\eta}=(\Sigma_b^{q\eta})_b$、$\widetilde Q:=QP_qH^{q\mathsf T}+\Sigma^{q\eta}$ 及 $\mathsf C(0)$ 的块矩阵，则读出离散谱密度为

$$
\begin{aligned}
\mathsf S(\omega)
={}&\mathsf C(0)
+e^{-i\omega T}H^q
\bigl(I_{2N_v}-e^{-i\omega T}Q\bigr)^{-1}\widetilde Q\\
&+e^{i\omega T}\widetilde Q^{\mathsf T}
\bigl(I_{2N_v}-e^{i\omega T}Q^{\mathsf T}\bigr)^{-1}H^{q\mathsf T},
\qquad |\omega|\le\frac{\pi}{T}.
\end{aligned}
\tag{W188}
$$

(W188) 与 §3.20 的 (W169) 形式相同，但只作用于约化倾向子态与层读出斜率 $H^q$，不使用完整 $M^\mathrm{syn}$ 的伪逆或 $B$ 坐标；中心频率仍只依赖无量纲相位 $\omega T$，以 $2\pi/T$ 为周期。因 $B$ 的单位模不进入 $H^q$，即使完整状态协方差没有平稳解，平滑胞腔层读出仍可在 $\rho(Q)<1$ 下具有有限稳态协方差和离散谱；若 $\rho(Q)\ge1$，则 (W185)–(W188) 失效，应退回 q 子块的有限步协方差 (W161)–(W163) 或非线性过程本身。

#### 3.23.3 边界

1. (W182)–(W183) 的 $N_v$ 个单位特征值只依赖 §3.22 平滑胞腔块结构 (W177) 与 $N_v\ge1$，对任何参数均成立；因此 §3.20 的完整状态 $\rho(M)<1$ 前提对 $M^\mathrm{syn}$ 必不满足。$B$ 单位模未被删除，只是在固定胞腔的层读出线性化中不可观测；一旦离开平滑胞腔，$B_i$ 进入 $K_i(B_i)$、$r_{i,\mathrm{bud}}(B_i)$ 与 R1 阈值，$B$ 的效应必须由非线性规则和跨胞腔接口处理，不能由本节的约化公式代替。
2. (W184)–(W188) 仍条件于固定光滑胞腔、固定结果分支、局部乘积态与一阶 $q$ 期望映射；未纳入 $q$ 更新的二阶余项 $r_n^q$、状态依赖噪声冻结条件、跨阈值／增殖出生／R1 删点／图变。$\rho(Q)<1$ 只是约化 $q$ 线性化的额外条件，不由 $J_i^{qq}$ 的表达式自动成立，也不由 §3.11.1 的平滑胞腔自动保证，须逐节点检查。
3. 若改用对 $B_j$ 列不全为零的其他读出算符，$B$ 单位模可能变为可观，不能删除 $B$ 块或套用 (W185)–(W188)；本节只处理 §3.21 (W170)–(W171) 的层读出规范在该平滑胞腔中的约化。
4. 所有结论不改变 (W10)、五通道账目、$A_4/C_4$、$\Theta$、$\mathcal Q$、$\beta_\mathrm{gr}$、$G_{ij}$、同一闭环记忆核 $\mathcal K_C$ 或主模型缺口状态；不引入调度核或参考节点，不建立波函数方案与供需张量方案的统一桥，不把约化谱、协方差或 $M^\mathrm{syn}$ 称为物理 $T_{\mu\nu}$、连续谱或 $\nabla_\mu T^{\mu\nu}=0$。W16、W17 保留编号且不记为整体闭合。


### [条件命题] 3.24 ②扩大化后新核的块消元更新接口（构造）

§3.23 的约化谱仍在固定拓扑上；《差异动力学第一性拉通》DF8.4b 已用同一旧核的两个扩张实例说明：旧核的 A/B/C 分型不决定入环扩大化后的新核分型。为推进 (W111) 中②“新核的动力学生成”槽位，本小节在波方案内给出一个新节点进入既有闭环后，同一闭环记忆核 $\mathcal K_C$ 的边界—隐藏块扩张更新公式。这里的“新核”仍是同一个记忆核定义在扩大后的闭环 $C'$ 上的值 $\widehat{\mathcal K}_{C'}$：公式只把旧核与新增块联系起来，不是同时另设一个记忆核，也不引入调度核。

#### 3.24.1 固定边谱参数下的块扩张

固定边谱参数 $s$（与 §3.9 相同，以下省略不写），把旧闭环的一步分块矩阵写成 (W80) 的形式
$$
M_C=\begin{pmatrix}A&B\\ C&D\end{pmatrix},
\qquad
\widehat{\mathcal K}_C(z)=A+B(zI-D)^{-1}C ,
$$
其中 $u$ 为边界坐标、$v$ 为旧隐藏坐标，$z$ 为延迟变量。设新节点进入闭环后，在**同一旧边界切口**下把新节点的 $p$ 个隐藏坐标记入扩充隐藏块；因切口只是分块坐标而非参考节点，取同一旧边界不指定任何节点为动力学参考点，也不改变全体既有节点同步更新口径。扩充后的一步矩阵为
$$
M_{C'}=
\begin{pmatrix}
A&B&b\\
C&D&e\\
c&f&d
\end{pmatrix},
$$
其中 $b,c,e,f,d$ 分别为新增块，$p$ 为新节点纳入隐藏部分的坐标数。记
$$
R(z):=(zI-D)^{-1},\qquad
\Sigma(z):=zI_p-d-f R(z)e,
$$
$$
X(z):=B R(z)e+b,\qquad
Y(z):=c+f R(z)C.
$$
对 $z$ 避开 $D$ 与 $\Sigma$ 的极点，分块求逆给出
$$
\widehat{\mathcal K}_{C'}(z)
=\widehat{\mathcal K}_C(z)
+X(z)\Sigma(z)^{-1}Y(z).
\tag{W189}
$$
(W189) 中第一项是旧闭环在同一延迟变量下的核，第二项完全由新节点耦合块及旧隐藏块预解式 $R(z)$ 构成；若新增块使 $X\Sigma^{-1}Y$ 非零，则边界核发生更新；若该乘积恒为零，则边界核不变（但新隐藏模态仍可改变完整行列式，见 (W190)）。

#### 3.24.2 新特征行列式与旧核分型的不足

将 $w$ 坐标连同已消元的 $v$ 坐标代回 §3.9 的块行列式恒等式 (W81)，并记扩充隐藏块为
$$
H:=\begin{pmatrix}D&e\\ f&d\end{pmatrix},
$$
则先有
$$
\det(zI-M_{C'})=\det(zI-H)\det\!\bigl(zI_p-\widehat{\mathcal K}_{C'}(z)\bigr),
$$
再由 (W189)、$\det(zI-H)=\det(zI-D)\det\Sigma(z)$ 与矩阵行列式引理，得到
$$
\det(zI-M_{C'})
=\det(zI-M_C)\,
\det\!\Bigl[\Sigma(z)-Y(z)\bigl(zI-\widehat{\mathcal K}_C(z)\bigr)^{-1}X(z)\Bigr].
\tag{W190}
$$
(W190) 是有理恒等式，按多项式恒等延拓到使 $(zI-\widehat{\mathcal K}_C)^{-1}$ 或 $\Sigma^{-1}$ 不存在的例外点。它把扩大后闭环的全部特征根（计重数）表示为旧闭环特征因子与新反馈因子的乘积；旧核在公式中只通过 $\widehat{\mathcal K}_C$、$R$ 和旧块出现，新节点对特征根的贡献则通过 $b,c,e,f,d$ 与这些旧对象组合。故知道旧核的 A/B/C 分型不足以确定新核分型；DF8.4b 的标量反例正是 (W190) 在标量边界、单隐藏模态下的特殊情形：同一 A 型旧核随新边权不同，新因子可以保持 A 型，也可以产生 C 型复根。

当边界为一维且新节点只贡献一个隐藏模态（$d_u=p=1$）时，(W189)–(W190) 化为
$$
\widehat{\mathcal K}_{C'}(z)
=\widehat{\mathcal K}_C(z)
+\frac{\bigl(BR e+b\bigr)\bigl(c+fRC\bigr)}
{z-d-fRe},
\tag{W191}
$$
$$
\det(zI-M_{C'})
=\det(zI-M_C)\left[
z-d-fRe-\frac{(c+fRC)(BRe+b)}{z-\widehat{\mathcal K}_C(z)}
\right].
$$
这里 $B,C,e,f$ 均为一维分块（$R$ 仍为旧隐藏块预解式）；(W191) 直接显示：新边权与旧隐藏块如何通过 $BRe$、$fRC$ 等项改变新特征因子，而不是由旧核分型决定。

由 (W189) 立即得到核更新判据：作为有理函数，
$$
\widehat{\mathcal K}_{C'}\equiv\widehat{\mathcal K}_C
\quad\Longleftrightarrow\quad
X(z)\Sigma(z)^{-1}Y(z)\equiv0.
\tag{W192}
$$
特别地，若新节点只连到旧图而不形成返回旧边界的通道，使 $Y\equiv0$ 或 $X\equiv0$，则边界记忆核不变；但 (W190) 中 $\det\Sigma$ 仍可给出新的隐藏谱因子。因此“有新节点入图”不等于“边界记忆核已更新”，更不能直接宣布②完整扩大化或相变；这与 §3.12 对②拓扑见证的边界口径一致。

#### 3.24.3 边界

1. (W189)–(W192) 是固定边谱参数 $s$、固定线性一步分块 $M_C(s),M_{C'}(s)$ 下的精确块代数恒等式；它们给出“若新节点块 $b,c,e,f,d$ 已知，则新核如何由旧核更新”的接口，不推导这些块在出生时刻的生成值或证明实际入环过程满足该线性分块模型，也不给出新节点生成的动力学时刻、概率或拓扑条件。§3.25 仅在扩张后冻结的同步平滑胞腔快照中，用 (W177) 参数显式识别这些块并化为秩一反馈，不反填本节一般块代数，也不覆盖出生事件。
2. 本节只推进 (W111) 的②“新核动力学生成”中的**条件性块更新**一环；§3.25 补上扩张后平滑胞腔的块识别与秩一简化，但②仍包括出生前后旧块 $A,B,C,D$ 的参数漂移、新节点参数在出生时刻的取值、非线性能量／余额驱动的入环、R1 删点造成的时变块与跨胞腔口径；因此②不因本节闭合，$\mathrm{DD}_5$ 与任何完整相变结论也不由本节推出。
3. 切口 $(u,v)$ 只是同一闭环一步矩阵的代数分块，不是参考节点；更换切口作块置换／相似变换不改变完整 $\det(zI-M_{C'})$ 与核的传递语义，但 (W189) 中单个 $\widehat{\mathcal K}_C$ 的矩阵表示可随切口改变。步长仍是 §3.19–§3.23 的固定 $T$（频率 $1$ 对应周期），每步所有既有节点同步更新；$z$ 只是延迟生成变量，不是物理时间，也不引入调度核。
4. 本节所有结论不改变 (W10)、三操作概率、五通道账目、$A_4/C_4$、$\Theta$、$\mathcal Q$、$\beta_\mathrm{gr}$、$G_{ij}$ 或同一闭环记忆核 $\mathcal K_C$ 的定义；不把 $\widehat{\mathcal K}_{C'}$ 称为第二个同时使用的记忆核，不建立波函数方案与供需张量方案的统一桥，不把块行列式或新核因子称为物理 $T_{\mu\nu}$、连续谱或 $\nabla_\mu T^{\mu\nu}=0$。
5. 有理恒等式 (W190) 在例外点的延拓只按多项式恒等理解；若 $zI-\widehat{\mathcal K}_C$ 或 $\Sigma$ 奇异，须回到未消元的块矩阵或 (W81) 的原恒等式处理，不能把形式分式在极点处的取值当作谱值。


### [条件命题] 3.25 ②新核块的同步平滑胞腔局域识别与秩一反馈（构造）

§3.24 把②新核更新化成块 $b,c,e,f,d$ 的 Schur 代数，但这些块尚未由波方案局域规则显式给出。本小节把 §3.22 的全体节点同步 Jacobian (W177) 应用于一个**已经包含新节点、且参数已冻结的新平滑胞腔快照**，在旧切口下把新节点（三个坐标 $B_\star,q_{\star,\text{增}},q_{\star,\text{连}}$）纳入隐藏块，得到 $b,c,e,f,d$ 的显式参数表达 (W193)，并由此把 (W189)–(W190) 化为秩一标量反馈 (W194)–(W196)。这里描述的是新节点已入图后的新胞腔一阶线性化，不把出生事件本身当成平滑胞腔内的连续映射。

#### 3.25.1 扩张图快照上的块识别

设扩张后节点集为 $V'=V_\mathrm{old}\cup\{\star\}$，取旧切口 $\partial\sqcup H=V_\mathrm{old}$，并按节点分块次序 $x_i=(B_i,q_{i,\text{增}},q_{i,\text{连}})^{\mathsf T}$。沿用 (W176)–(W177) 在同一扩张后平滑胞腔参数点上的 $P_i,\mathcal C_i,\mathcal E_i,E_i,\tilde\mu_{j\to i}$ 与局部 $2\times2$ 倾向 Jacobian $J_i^{qq}$（$i\in V'$）。对旧节点 $i\in\partial\cup H$，记新节点到旧节点的目标收入系数与旧节点到新节点的目标收入系数为
$$
r_i:=E_i\tilde\mu_{\star\to i},\qquad
s_i:=E_\star\tilde\mu_{i\to\star}.
$$
定义只落在旧 $B$ 坐标上的向量 $\mathbf r_\partial\in\mathbb R^{3|\partial|}$、$\mathbf r_H\in\mathbb R^{3|H|}$：
$$
(\mathbf r_\partial)_{(i,B)}=r_i,\quad
(\mathbf r_\partial)_{(i,q_\text{增})}=(\mathbf r_\partial)_{(i,q_\text{连})}=0,
\qquad
(\mathbf r_H)_{(t,B)}=r_t,\quad
(\mathbf r_H)_{(t,q_\text{增})}=(\mathbf r_H)_{(t,q_\text{连})}=0,
$$
以及只落在旧 $q_\text{连}$ 坐标上的向量 $\mathbf s_\partial\in\mathbb R^{3|\partial|}$、$\mathbf s_H\in\mathbb R^{3|H|}$：
$$
(\mathbf s_\partial)_{(i,q_\text{连})}=s_i,\quad
(\mathbf s_\partial)_{(i,B)}=(\mathbf s_\partial)_{(i,q_\text{增})}=0,
\qquad
(\mathbf s_H)_{(t,q_\text{连})}=s_t,\quad
(\mathbf s_H)_{(t,B)}=(\mathbf s_H)_{(t,q_\text{增})}=0.
$$
取新节点坐标的标准基 $e_1=(1,0,0)^{\mathsf T}$、$e_3=(0,0,1)^{\mathsf T}$。把扩张后的同步 Jacobian 按 $(\partial,H,\star)$ 分块为
$$
M_{C'}^\mathrm{syn}=
\begin{pmatrix}
A&B&b\\
C&D&e\\
c&f&d
\end{pmatrix},
$$
则 (W177) 的块结构直接给出
$$
b=\mathbf r_\partial e_3^{\mathsf T},\qquad
e=\mathbf r_H e_3^{\mathsf T},\qquad
c=e_1\mathbf s_\partial^{\mathsf T},\qquad
f=e_1\mathbf s_H^{\mathsf T},
\tag{W193}
$$
以及新节点自身的 $3\times3$ 局部块
$$
d=
\begin{pmatrix}
1&-(P_\star+\mathcal C_\star)&-(P_\star+\mathcal E_\star)\\[2pt]
0&(J_\star^{qq})_{11}&(J_\star^{qq})_{12}\\[2pt]
0&(J_\star^{qq})_{21}&(J_\star^{qq})_{22}
\end{pmatrix}.
$$
推导只用到 (W177) 三点：旧节点 $B$ 行只在列 $q_{\star,\text{连}}$ 上依赖新节点（系数 $E_i\tilde\mu_{\star\to i}$）；新节点 $B$ 行只在旧节点 $q_{j,\text{连}}$ 列上依赖旧节点（系数 $E_\star\tilde\mu_{j\to\star}$）；所有 $q$ 行只依赖本节点 $q$，且 $B$ 列在 $q$ 行中为零。故 $b,e$ 只有第 3 列非零，$c,f$ 只有第 1 行非零。$A,B,C,D$ 是同一扩张后参数点上的旧节点—旧节点子块；若加入新节点改变了旧节点的 $\mathcal E_i$ 或 $\tilde\mu_{i\to t}$ 等参数，须在扩张后参数点重取这四块（见 §3.25.3 第 2 条），不能把加入前的旧块直接代入。

#### 3.25.2 核更新与特征因子的秩一化简

记 $R(z):=(zI-D)^{-1}$，并定义
$$
x(z):=\mathbf r_\partial+B R(z)\mathbf r_H,\qquad
y(z)^{\mathsf T}:=\mathbf s_\partial^{\mathsf T}+\mathbf s_H^{\mathsf T}R(z)C,
\qquad
\rho_H(z):=\mathbf s_H^{\mathsf T}R(z)\mathbf r_H.
$$
由 (W193) 得
$$
X(z)=B R(z)e+b=x(z)e_3^{\mathsf T},\qquad
Y(z)=c+fR(z)C=e_1y(z)^{\mathsf T},
\tag{W194}
$$
且 $fR(z)e=e_1\mathbf s_H^{\mathsf T}R(z)\mathbf r_H e_3^{\mathsf T}=\rho_H(z)e_1e_3^{\mathsf T}$，所以
$$
\Sigma(z)=zI_3-d-\rho_H(z)e_1e_3^{\mathsf T}.
$$
令
$$
\gamma_{31}(z):=\bigl[(zI_3-d)^{-1}\bigr]_{31}
$$
（第 3 行第 1 列元）。对 $zI_3-d-\rho_He_1e_3^{\mathsf T}$ 应用秩一求逆公式，注意 $e_3^{\mathsf T}(zI_3-d)^{-1}e_1=\gamma_{31}(z)$，得
$$
c_\Sigma(z):=[\Sigma(z)^{-1}]_{31}
=\frac{\gamma_{31}(z)}{1-\rho_H(z)\gamma_{31}(z)}.
\tag{W195}
$$
将其代入 (W189)，秩一乘积使新核更新化为**标量反馈乘秩一外积**：
$$
\widehat{\mathcal K}_{C'}(z)
=\widehat{\mathcal K}_C(z)+c_\Sigma(z)\,x(z)y(z)^{\mathsf T}.
\tag{W196}
$$
即在此同步平滑胞腔块结构中，新节点对旧边界核的一阶反馈只通过一个有效标量回路 $c_\Sigma$ 与一个输入向量 $x$、一个输出行 $y^{\mathsf T}$ 耦合；新节点的 $B_\star$、$q_{\star,\text{增}}$ 通道不直接出现在 $b,c,e,f$ 中，它们只通过 $d$ 与 $\rho_H$、$\gamma_{31}$ 进入有效标量 $c_\Sigma$。因此即使新节点有三个状态坐标，对旧边界核的更新秩仍至多为 $1$。按 §3.57 (W327)，由 (W193) 的块三角性恒有 $\gamma_{31}\equiv0$、$c_\Sigma\equiv0$，故该项在本同步平滑胞腔一阶层恒等消去；(W196) 保留一般表达只用于跨出该层时核对。

[CONFLICT-已澄清] **版本 A（§3.25，W196）**：在一般分块公式中，新节点对旧核的秩一反馈写作 $c_\Sigma xy^{\mathsf T}$。**版本 B（§3.57，W327）**：同一同步平滑胞腔一阶层中 $zI_3-d$ 为块上三角，故 $\gamma_{31}\equiv0$、$c_\Sigma\equiv0$，该项恒为零。两者不是相互否定：A 是未使用块三角性时的一般代数式，B 是代入 (W193) 块结构后的精确取值；本层应使用 B，A 只作跨出该层或改变块结构时的核对式。来源：(W193)–(W196)、(W327)–(W330)。

相应地，记 $A_K(z):=zI_{d_\partial}-\widehat{\mathcal K}_C(z)$，由 (W190) 与秩一行列式引理（$Y A_K^{-1}X=e_1\,y^{\mathsf T}A_K^{-1}x\,e_3^{\mathsf T}$）得到标量特征因子
$$
\det\!\bigl[\Sigma-Y(zI-\widehat{\mathcal K}_C)^{-1}X\bigr]
=\det\Sigma(z)\left[1-c_\Sigma(z)\,y(z)^{\mathsf T}A_K(z)^{-1}x(z)\right],
\tag{W197}
$$
从而
$$
\det(zI-M_{C'})
=\det(zI-M_C)\det\Sigma(z)
\left[1-\frac{\gamma_{31}(z)}{1-\rho_H(z)\gamma_{31}(z)}
\,y(z)^{\mathsf T}(zI-\widehat{\mathcal K}_C(z))^{-1}x(z)\right].
$$
该式是有理恒等式，按多项式恒等延拓到使 $1-\rho_H\gamma_{31}=0$ 或 $A_K$ 奇异的例外点。它表明：(i) 若 $x\equiv0$ 或 $y\equiv0$，则新核与旧核相同，与 (W192) 一致；(ii) 新节点内部 $d$ 与旧隐藏反馈 $\rho_H$ 只通过标量 $c_\Sigma$ 改变新核对旧边界的作用；(iii) 不能仅凭旧核分型判断 $c_\Sigma$ 后的新核分型，仍需 $r_i,s_i,d$ 的具体参数值。

#### 3.25.3 边界

1. (W193)–(W197) 只描述**新节点已经进入图后**的新平滑胞腔快照的一阶同步 Jacobian；出生／入环事件本身跨越胞腔边界，不在其中。它不给出新节点生成的时刻、概率、能量阈值或出生后的参数弛豫，也不覆盖 R1 删点、跨阈值、支撑跳变或图拓扑的再变化。
2. (W193) 的 $A,B,C,D$ 必须在与 $b,c,e,f,d$ 相同的**扩张后**平滑胞腔参数点上提取。若新增节点使旧节点获得新目标，从而改变旧节点的 $\mathcal E_i$、$\mathcal C_i$ 或 $\tilde\mu_{i\to t}$，则加入前的旧块与扩张后的旧子块并不相同；此时 (W196) 仍精确给出“扩张后旧子块核 $\widehat{\mathcal K}_C$”到新核 $\widehat{\mathcal K}_{C'}$ 的秩一更新，但要把加入**前**的旧核更新到加入后的核，还须另计旧块参数漂移（$A,B,C,D$ 的变化），本小节不将该漂移冒充已闭合。只有扩张前后旧节点参数不变时，(W196) 才直接是从加入前旧核出发的更新；§3.26 的 (W198)–(W200) 已把旧块漂移与两阶段合成写成精确块代数，但出生时刻参数增量取值仍未闭合。
3. 本节不推导 $J_\star^{qq},P_\star,\mathcal C_\star,\mathcal E_\star$ 与 $\tilde\mu_{\star\to i},\tilde\mu_{i\to\star}$ 如何由更底层的节点弦规则在出生时刻生成；它们仍按 (W95)、(W176)–(W177) 的平滑胞腔参数处理，其跨胞腔生成归 W18“局域块识别／实际入环动力学”未闭合项。故 C② 仍未闭合，$\mathrm{DD}_5$ 与具体相变情形均不由本节推出。
4. 切口只是代数分块而非参考节点；步长仍是固定 $T$（频率 $1$ 对应周期），每一步所有既有节点（含新节点，在扩张后的胞腔快照中）同步更新，$z$ 只是延迟变量。$\widehat{\mathcal K}_{C'}$ 仍是同一个闭环记忆核在扩张后闭环上的值，不是第二套同时使用的记忆核。
5. 本节不新增概率规则、数值参数、物理场或 $T_{\mu\nu}$ 指认，不改变 (W10)、三操作概率、五通道账目、$A_4/C_4$、$\Theta$、$\mathcal Q$、$\beta_\mathrm{gr}$ 或 $G_{ij}$，不建立波函数方案与供需张量方案的统一桥；$A_K$ 或 $\Sigma$ 奇异时须回到未消元块矩阵处理。


### [条件命题] 3.26 ②旧块参数漂移与两阶段核更新（构造）

§3.25 的 (W196) 以扩张后参数点的旧子块核 $\widehat{\mathcal K}_C$ 为基准；若新节点作为新目标使旧节点的 $\mathcal E_i,\tilde\mu_{i\to t},J_i^{qq}$ 等发生变化，则加入前旧核 $\widehat{\mathcal K}_0$ 与扩张后旧子块核 $\widehat{\mathcal K}_C$ 不同。本小节把这一旧块参数漂移从 (W193)–(W197) 中分离出来，给出由出生前旧核经两阶段到扩张后完整核的精确块公式。仍然只在**扩张后冻结平滑胞腔快照**上做一阶同步 Jacobian 代数；不规定参数在出生时刻如何跳变。

#### 3.26.1 旧块漂移的块结构

用上标 $-$ 表示加入新节点前的旧胞腔参数，上标 $+$ 表示加入新节点后、冻结的扩张后胞腔参数（同一旧节点集 $V_\mathrm{old}$）。对 $i\in V_\mathrm{old}$ 记
$$
\delta P_i:=P_i^+-P_i^-,\quad
\delta\mathcal C_i:=\mathcal C_i^+-\mathcal C_i^-,\quad
\delta\mathcal E_i:=\mathcal E_i^+-\mathcal E_i^-,\quad
\delta J_i^{qq}:=(J_i^{qq})^+-(J_i^{qq})^-,
$$
并对旧节点 $j\ne i$ 记目标收入系数增量
$$
\eta_{j\to i}:=E_i\tilde\mu_{j\to i},\qquad
\delta\eta_{j\to i}:=\eta_{j\to i}^+-\eta_{j\to i}^-.
$$
令 $\Delta M_\mathrm{old}:=M_C-M_0$ 为扩张后旧节点 $3|V_\mathrm{old}|\times3|V_\mathrm{old}|$ 子块与加入前旧 Jacobian $M_0$ 之差。由 (W177) 逐项比较，节点块为
$$
(\Delta M_\mathrm{old})_{ij}=
\begin{pmatrix}
0&-\delta_{ij}\,\delta(P_i+\mathcal C_i)&-\delta_{ij}\,\delta(P_i+\mathcal E_i)+(1-\delta_{ij})\delta\eta_{j\to i}\\[2pt]
0&\delta_{ij}(\delta J_i^{qq})_{11}&\delta_{ij}(\delta J_i^{qq})_{12}\\[2pt]
0&\delta_{ij}(\delta J_i^{qq})_{21}&\delta_{ij}(\delta J_i^{qq})_{22}
\end{pmatrix},
\tag{W198}
$$
其中 $\delta(P_i+\mathcal C_i)=\delta P_i+\delta\mathcal C_i$、$\delta(P_i+\mathcal E_i)=\delta P_i+\delta\mathcal E_i$。按旧切口 $\partial\sqcup H$ 把 $\Delta M_\mathrm{old}$ 分成
$$
\Delta M_\mathrm{old}=
\begin{pmatrix}\Delta A&\Delta B\\ \Delta C&\Delta D\end{pmatrix}.
$$
(W198) 说明：旧节点参数漂移只通过四块 $\Delta A,\Delta B,\Delta C,\Delta D$ 进入旧子块；新节点本身的耦合列／行 $b,c,e,f$ 及局部块 $d$ 则按扩张后参数由 (W193) 给出。这里 $\delta\eta_{j\to i}$ 已包含 $E_i$ 与 $\tilde\mu_{j\to i}$ 两方面的变化，故允许新增目标后旧目标概率发生再分配；若旧节点参数不变，则 $\Delta M_\mathrm{old}=0$。

#### 3.26.2 第一阶段：旧块参数漂移下的核更新

记加入前旧块为 $M_0=\begin{pmatrix}A_0&B_0\\ C_0&D_0\end{pmatrix}$，扩张后旧子块为
$$
M_C=M_0+\Delta M_\mathrm{old}
=\begin{pmatrix}A_0+\Delta A&B_0+\Delta B\\ C_0+\Delta C&D_0+\Delta D\end{pmatrix}.
$$
令
$$
R_0(z):=(zI-D_0)^{-1},\qquad R(z):=(zI-(D_0+\Delta D))^{-1}.
$$
加入前旧核 $\widehat{\mathcal K}_0=A_0+B_0R_0C_0$，扩张后旧子块核 $\widehat{\mathcal K}_C=(A_0+\Delta A)+(B_0+\Delta B)R(C_0+\Delta C)$。由预解式恒等式 $R-R_0=R_0\Delta D R$，直接展开得
$$
\widehat{\mathcal K}_C(z)-\widehat{\mathcal K}_0(z)
=\Delta A+\bigl(\Delta B+B_0R_0(z)\Delta D\bigr)R(z)C_0
+(B_0+\Delta B)R(z)\Delta C.
\tag{W199}
$$
(W199) 是固定 $z$ 的块代数恒等式，按有理恒等式延拓到 $R_0,R$ 的极点。它把“旧节点参数变化”对记忆核的影响完整隔离成三项：直接块增量 $\Delta A$、经旧隐藏预解式的源项漂移，以及经扩张后旧隐藏预解式的汇项漂移；不需要把旧参数变化重复计入新节点的秩一反馈。

#### 3.26.3 第二阶段：叠加新节点秩一反馈

在扩张后冻结参数点上按 §3.25 计算
$$
R=(zI-D)^{-1},\quad
x=\mathbf r_\partial+B R\mathbf r_H,\quad
y^{\mathsf T}=\mathbf s_\partial^{\mathsf T}+\mathbf s_H^{\mathsf T}RC,
$$
$$
\rho_H=\mathbf s_H^{\mathsf T}R\mathbf r_H,\quad
\gamma_{31}=[(zI_3-d)^{-1}]_{31},\quad
c_\Sigma=\frac{\gamma_{31}}{1-\rho_H\gamma_{31}},
$$
其中 $D=D_0+\Delta D$、$B=B_0+\Delta B$、$C=C_0+\Delta C$，$r_i,s_i$ 取扩张后参数值。结合 (W199) 与 (W196) 得由加入前旧核到扩张后完整核的两阶段公式
$$
\widehat{\mathcal K}_{C'}(z)
=\widehat{\mathcal K}_0(z)
+\Delta A+\bigl(\Delta B+B_0R_0(z)\Delta D\bigr)R(z)C_0
+(B_0+\Delta B)R(z)\Delta C
+c_\Sigma(z)\,x(z)y(z)^{\mathsf T}.
\tag{W200}
$$
完整特征行列式仍由 (W197) 给出，只需把其中的 $\widehat{\mathcal K}_C$ 取为 (W199) 的右端，$M_C$ 取扩张后旧子块，$\Sigma$ 取扩张后 $D,C,d$ 与 $\mathbf s_H,\mathbf r_H$ 所定义的秩一修正矩阵。若旧节点参数不变（$\Delta M_\mathrm{old}=0$），(W200) 退化为 (W196) 直接以 $\widehat{\mathcal K}_0$ 为旧核的形式。

#### 3.26.4 边界

1. (W198)–(W200) 仍是**扩张后冻结平滑胞腔快照**上的精确块代数：它们给出“若知道出生后旧节点参数增量 $\delta P_i,\delta\mathcal C_i,\delta\mathcal E_i,\delta J_i^{qq},\delta\eta$ 与新节点耦合 $r_i,s_i$，则如何把这些漂移与秩一反馈合成新核”。它们不推导这些增量如何由出生时刻的 $B_i,F_i,\theta_i,\chi_i,\tilde\mu$ 等生成，也不给出出生时刻、出生概率或跨胞腔时间拼接；后者仍是 W19 的出生部分与新列待推项 W20。
2. (W198) 的 $\delta\eta_{j\to i}$ 是一般参数差；若模型要求旧目标概率在加入新目标后归一化重分配，则归一化关系应在选定胞腔参数 $ \tilde\mu^+$ 时另行满足，不能由 (W198) 自动推出，也不能把任意 $\delta\eta$ 当作合法节点弦参数。
3. 阶段一与阶段二的划分是代数分解，不是物理上“先改旧参数、再接入新节点”的时间顺序；实际出生事件可同时改变旧块与新节点块，故不能用两阶段公式声称出生过程中的中间态具有物理意义。
4. 仍取固定步长 $T$（频率 $1$ 对应周期），全体节点（在扩张后快照中含新节点）同步更新；切口只是块分块而非参考节点，$z$ 是延迟变量。$\widehat{\mathcal K}_{C'}$ 仍为同一闭环记忆核在扩张后图上的值，不是第二套记忆核；不推出 $\mathrm{C}_{②}$ 闭合、$\mathrm{DD}_5$ 或任何具体相变情形，不建立两方案统一桥。
5. 不改变 (W10) 三操作概率、五通道账目、$A_4/C_4$、$\Theta$、$\mathcal Q$、$\beta_\mathrm{gr}$、$G_{ij}$ 或主模型缺口状态；$R_0,R$ 或 $(zI_3-d)$ 奇异时按原未消元块矩阵和有理恒等式处理。


### [构造] 3.27 出生快照的初始参数与首步入环障碍（规则推论）

§3.26 把出生后参数记为给定增量，留下 W20“出生事件的参数跳变律与时间拼接”。本小节不再引入新规则，而是直接套用《数学完整构造》定义 12 与 §4.1 的增殖成功规则，写出**新节点出生层及其首个事件步快照**的初始局部参数，并证明一个规则层面的首步入环障碍：新节点在出生后的首个事件步不能成功连接出边，故出生本身不构成②入环扩大化。以下条件于父节点 $i$ 的一次增殖成功结果 $k=f-F_i\in[1,K_i(B_i)]$ 及独立抽得的能量谱值 $n_\star$；不对出生发生的全局时刻分布作额外假设。

#### 3.27.1 出生层与首个事件步的初始数据

由《数学完整构造》定义 12 的增殖成功规则，新节点 $\star$ 出生时
$$
F_\star=k,\qquad E_\star=hk,\qquad P_\star=hn_\star,
$$
其中 $n_\star$ 按 $\sigma_E$ 独立抽取；出生层收入与余量为 $I_\star^{(\tau_\star)}=R_\star^{(\tau_\star)}=E_\star$，初始操作倾向
$$
q_\star^{(0)}=\left(\frac13,\frac13,\frac13\right).
$$
新节点在出生层不执行事件、不扣维持代价，故其首个事件步的事件前历史剩余为 $R_\star^{H,(-)}=E_\star$，事件前可动用余额
$$
B_\star^0:=R_\star^{H,(-)}-E_\star=0,
\qquad
q_{\star,\text{增}}^0=q_{\star,\text{连}}^0=\frac13.
$$
由 $K_i(B_i)=\lfloor(B_i)_+/h\rfloor$、$\mathcal C_i=\sum_{k=1}^{K_i(B_i)}\rho_i(F_i+k)hk$ 与 $\mathcal E_i=\sum_{t\in\mathcal E_i^\circ}\mu_{i\to t}E_t$，在 $B_\star^0=0$ 处有
$$
K_\star(0)=0,\qquad
\mathcal C_\star^0=0,\qquad
\mathcal E_\star^0=0,\qquad
\mathcal E_\star^\circ(\mathcal R_\mathrm{live},0)=\varnothing,
$$
从而
$$
\theta_\star^0=0,\qquad \chi_\star^0=0.
$$
这些值由定义 12 直接给出，不含待定参数；其中 $K_\star,B_\star,\mathcal E_\star^\circ$ 均按事件前可动用余额而非出生层余量 $R_\star$ 读取。

#### 3.27.2 出生首步局部块

记
$$
\delta_\star:=\operatorname{sgn}(P_\star-E_\star)=\operatorname{sgn}(n_\star-k).
$$
在 $\theta_\star^0=\chi_\star^0=0$、$q_{\star,\text{增}}^0=q_{\star,\text{连}}^0=1/3$ 处对 (W95) 求值（此时只有增败、连败与产三类分支具非零概率），得 $2\times2$ 倾向 Jacobian 的分段闭式
$$
J_\star^{qq,0}=(1-\lambda)
\begin{cases}
\begin{pmatrix}1-\frac23\varepsilon&\frac13\varepsilon\\[2pt]\frac13\varepsilon&1-\frac23\varepsilon\end{pmatrix},&\delta_\star=+1,\\[8pt]
\begin{pmatrix}1-\frac23\varepsilon&0\\[2pt]0&1-\frac23\varepsilon\end{pmatrix},&\delta_\star=0,\\[8pt]
\begin{pmatrix}1-\frac{11}{12}\varepsilon&-\frac{5}{12}\varepsilon\\[2pt]-\frac{5}{12}\varepsilon&1-\frac{11}{12}\varepsilon\end{pmatrix},&\delta_\star=-1.
\end{cases}
\tag{W201}
$$
相应新节点在首个事件步快照中的局部 $3\times3$ 块（按坐标 $(B_\star,q_{\star,\text{增}},q_{\star,\text{连}})$）为
$$
d_\star^0=
\begin{pmatrix}
1&-P_\star&-P_\star\\[2pt]
0&(J_\star^{qq,0})_{11}&(J_\star^{qq,0})_{12}\\[2pt]
0&(J_\star^{qq,0})_{21}&(J_\star^{qq,0})_{22}
\end{pmatrix}.
\tag{W202}
$$
这是因为 $B_\star^0=0$ 处 $\mathcal C_\star^0=\mathcal E_\star^0=0$，故 (W177) 的对角块中 B 行对两个倾向的偏导均为 $-P_\star$；q 行只含 $J_\star^{qq,0}$。

#### 3.27.3 首步入环障碍

在首个事件步快照，因 $\mathcal E_\star^\circ(\mathcal R_\mathrm{live},0)=\varnothing$，对所有旧节点 $t$ 有 $\tilde\mu_{\star\to t}=\mu_{\star\to t}\mathbf 1_{\{t\in\mathcal E_\star^\circ\}}=0$，于是
$$
r_t=E_t\tilde\mu_{\star\to t}=0\quad(\forall t\in V_\mathrm{old})
\quad\Longrightarrow\quad
\mathbf r_\partial=0,\ \mathbf r_H=0.
$$
由 §3.25 的 $x(z)=\mathbf r_\partial+B R(z)\mathbf r_H$ 立即有 $x(z)\equiv0$，故 (W196) 的秩一反馈在该快照恒为零：
$$
c_\Sigma(z)\,x(z)y(z)^{\mathsf T}=0.
\tag{W203}
$$
注意这并不要求 $y\equiv0$：旧节点仍可能把新节点选为可行目标，使 $s_t=E_\star\tilde\mu_{t\to\star}$ 非零（旧节点只向新节点收入），但只要新节点无可行发出目标，$\mathbf r=0$ 就使 $x=0$，秩一反馈仍为零。拓扑上，出生层只有父节点 $i\to\star$ 这条指向新节点的前向边；新节点在首个事件步不能成功连接，故没有从 $\star$ 发出的回边。任何经过 $\star$ 的有向闭环都要求 $\star$ 至少有一条出边，因此出生层不存在使用新节点的有向闭环，底层 $\beta_1$ 也不因出生而增加。到首个事件步，即使旧节点向 $\star$ 连入多条边使底层无向环秩 $\beta_1$ 增加，$\star$ 仍无出边，不存在经过 $\star$ 的有向闭环；按 (W112) 的**有向闭环**见证，**出生层／首个事件步快照仍不构成②入环扩大化**（裸 $\beta_1$ 增加不能单独作为入环见证，反例见 §3.27.4）。即使旧节点因目标集加入 $\star$ 而产生 (W198) 的旧块参数漂移 $\Delta M_\mathrm{old}\neq0$，该漂移本身也不等于新节点进入闭环反馈；它只经 (W199) 改变旧子块核，不满足 W112 的入环见证。

#### 3.27.4 以后入环的余额门槛与最早步

若新节点以后要通过一条回边 $\star\to t$ 闭合到父节点所在的旧闭环，则目标 $t$ 须同时满足：$t$ 在旧图中能沿有向路径到达父节点 $i$（记 $t\leadsto i$），$t$ 在新节点候选集中 $E_t\le P_\star$，且在连接事件步前可动用余额足够 $E_t\le B_\star^{(-)}$。因此一条边闭合到父节点所在闭环的必要条件是
$$
B_\star^{(-)}\ge E_\mathrm{back}^{(i)}
:=\min\{E_t:t\in V_\mathrm{old},\ E_t\le P_\star,\ t\leadsto i\},
\tag{W204}
$$
其中集合须非空；若为空，则不能靠单条回边直接闭合到父节点所在闭环，需更多边或其他路径。由于新节点在出生层不执行事件，且首个事件步 $B_\star^0=0$ 不可能支付任何正代价 $E_t>0$，其最早能成功发出回边的事件步是出生后的**第二个事件步**（即若出生发生在全局层 $\tau_\star$，最早为 $\tau_\star+2$）；若首个事件步结束时仍因 $\delta_\star\le0$ 且无足够旧节点收入使 $B_\star^{(-)}$ 达到门槛，则入环更晚或不能入环。这个“最早两步”是同步全体节点每步更新、固定步长 $T$ 下的离散时序结论；在 H3 单节点调度口径下只需把“事件步”换成“该节点被调度的第二个事件”，本节不把它与调度分布混同。

当存在满足 (W204) 的目标 $t$、连接操作被选中且成功（$\mu_{\star\to t}>0$、所需余额满足）时，边 $\star\to t$ 与旧路径 $t\leadsto i$、前向边 $i\to\star$ 构成包含新节点的有向闭环，此时 $\beta_1$ 严格增加（若 $t$ 与 $i$ 原本处于同一弱连通分量）并满足 W112 拓扑见证；同时该事件后新节点在扩张后快照中有 $r_t=E_t\tilde\mu_{\star\to t}>0$，从而 $x$ 可非零，(W193)–(W200) 的新核更新接口才真正作用。条件 (W204) 只是**必要门槛**，不保证目标选择概率为正、连接事件早晚或实际入环；目标选择核 $\mu$ 的具体形式仍是待推项。

一般地，新增节点进入闭环反馈的充分必要拓扑条件是它属于扩张后有向图的某个非平凡强连通分量（等价地，存在经过该节点的有向闭游走）：
$$
\star\in\mathrm{SCC}_\mathrm{nontriv}(G')
\quad\Longleftrightarrow\quad
\exists\ \text{经过 }\star\text{ 的有向闭环}.
\tag{W205}
$$
这是对 (W112) 有向闭环见证的等价表述。底层无向环秩 $\beta_1$ 增加只是必要粗计数，不是单独充分的入环判据：取旧图仅有两条反向边 $A\to B$、$B\to A$（$|V|=2,|\vec E|=2,\beta_1=1$），加入新节点 $S$ 与两条都指向 $S$ 的入边 $A\to S$、$B\to S$（其中 $A\to S$ 可为父节点前向边）；此时 $|V|=3,|\vec E|=4,c=1$，故 $\beta_1=4-3+1=2>1$，但 $S$ 出度为 $0$，不存在经过 $S$ 的有向闭环，$S$ 仍是单点强连通分量。出生首步正是这种“无出边汇点”情形，故不能用底层 $\beta_1$ 增加宣称②已发生；必须先满足 (W204) 并由新节点成功发出返回旧闭环的回边，才能通过 (W205) 入环。

#### 3.27.5 对 W20 的推进与边界

1. 本节用既有的《数学完整构造》定义 12 与 W95，显式给出了新节点出生首步的
   $$
   F_\star,E_\star,P_\star,q_\star^0,B_\star^0,K_\star(0),\mathcal C_\star^0,\mathcal E_\star^0,\theta_\star^0,\chi_\star^0,J_\star^{qq,0},d_\star^0
   $$
   以及出生首步的入环障碍 (W203)、以后单边闭合的必要门槛 (W204) 与有向 SCC 入环见证 (W205)。这把 W20 中“新节点出生初始值”推进为条件于成功增殖结果 $(k,n_\star)$ 的显式规则表达。
2. 本节仍未给出出生发生的全局概率时刻分布（需整条随机路径与调度规则）、旧节点目标概率加入新节点后的归一化重分配律 $\delta\eta$（目标选择核 $\mu$ 的具体形式待推，只能约束其支撑与归一化）、出生后到首次达到 (W204) 门槛的随机等待时间，以及从出生步到入环步的完整跨胞腔记忆核拼接。故 W20 未闭合，W19 的出生部分也不由本节闭合。
3. 本节没有新增概率规则、数值参数或物理假设；(W201) 是 W95 在 $\theta=\chi=0$、$q=(1/3,1/3)$ 处的直接代入，以 `Fraction` 精确核验可确认三分段公式。$P_\star,E_\star,h$ 均为正（由主模型正频率与 $h>0$），故 $B_\star^0=0$ 对所有正目标代价均严格不可行。
4. 所有结论仍在同一节点弦模型和波函数方案固定步长 $T$、全体既有节点同步更新口径内；出生前父节点执行增殖会支付 $E_\star$ 并改变父节点余额，但该支付属于出生层账目，不在本节的局部 Jacobian 参数快照内。不推出 $\mathrm{C}_{②}$ 闭合、$\mathrm{DD}_5$ 或任何具体相变情形，不建立两方案统一桥。
5. 随本节结果同步修正 §3.12.2 (W112) 的拓扑见证口径：入环以“使用新增节点／边的有向原始闭环”（等价于新增节点／边属于非平凡有向强连通分量）为准；底层无向环秩 $\beta_1$ 增加只是必要粗计数，裸 $\beta_1$ 增加不作单独充分见证。该修正不改变②“入环即对旧核平均化率产生抵抗效果”的定义口径与既有模型状态。


### [构造] 3.28 出生后第二事件步的余额门槛与入环概率接口（构造）

§3.27 只到出生首步快照与首个事件步障碍。本小节继续按固定步长 $T$、全体既有节点同步更新口径，把新节点首个事件步结束后到第二事件步的余额、连接倾向与成功入环概率写成条件性接口；不引入新概率规则，不指定 $\mu$ 或 $\kappa_\mathrm{sch}$ 的具体形式。

#### 3.28.1 首个事件步后的余额与第二事件步门槛

记新节点 $\star$ 在全局步 $n$ 出生，并在步 $n+1$ 执行首个事件；按步前节点集规则，出生步旧节点不把尚未出生的 $\star$ 当作同一步目标，故旧节点成功连接到 $\star$ 最早发生在步 $n+1$。令
$$
Z_\star:=\mathbf 1_{\{\star\text{ 的首个事件为产出}\}}\in\{0,1\},\qquad
M_\star:=\sum_{j\in V_\mathrm{old}}\mathbf 1_{\{j\text{ 在步 }n+1\text{ 成功连接到 }\star\}}.
$$
出生层余量为 $R_\star=E_\star$。步 $n+1$ 中 $\star$ 必扣维持 $E_\star$，且该步 $\theta_\star=\chi_\star=0$：若 $Z_\star=1$，产出加上 $P_\star=E_\star n_\star$；若 $Z_\star=0$（增殖失败或连接失败），操作收入为零。每个旧节点成功连接 $\star$ 时按定义 19 支付 $E_{j\to\star}=\min(E_\star,P_j)=E_\star$ 给 $\star$，故步 $n+1$ 结束后
$$
R_\star^{(1)}=E_\star\bigl(n_\star Z_\star+M_\star\bigr).
$$
第二事件步（步 $n+2$）事件前可动用余额为
$$
B_\star^{(2)}=R_\star^{(1)}-E_\star
=E_\star\bigl(n_\star Z_\star+M_\star-1\bigr).
\tag{W206}
$$
因 $n_\star\ge1$，$B_\star^{(2)}<0$ 当且仅当 $Z_\star=0$ 且 $M_\star=0$：首步既未产出又无旧节点连入时，$\star$ 在第二事件步前按 R1 删点，不可能发出回边。若 $B_\star^{(2)}\ge0$，则第二事件步可执行事件；以单条回边 $\star\to t$ 闭合父节点 $i$ 所在旧闭环还需同时满足候选与可行条件 $E_t\le P_\star$、$E_t\le B_\star^{(2)}$ 及 $t\leadsto i$，即
$$
E_\star\bigl(n_\star Z_\star+M_\star-1\bigr)\ge E_t,\qquad
E_t\le P_\star,\qquad t\leadsto i.
\tag{W207}
$$
若记 (W204) 的 $E_\mathrm{back}^{(i)}$ 非空，则“第二事件步存在满足候选、余额与可达条件的回边落点”这一余额可行性判据具体化为 $B_\star^{(2)}\ge E_\mathrm{back}^{(i)}$；候选集为空时该门槛记为不可达。实际成功入环还需 (W209) 中对应目标 $\mu_{\star\to t}^{(2)}>0$ 且连接操作被选中成功。该式把 §3.27 的未来门槛拆成首步产出指示 $Z_\star$、出生抽得的 $n_\star$ 与同一步旧节点入边数 $M_\star$ 三项可核对的规则量。

#### 3.28.2 首步后的连接倾向系数

首个事件 $q_\star^{(0)}=(1/3,1/3,1/3)$ 且三类结果各以 $1/3$ 发生（增殖、连接均必失败）。逐项代入定义 20 并施加遗忘项（定义 21）后，第二事件步前的连接倾向可统一写成
$$
q_{\star,\text{连}}^{(2)}
=\frac13+\varepsilon(1-\lambda)c_\star,
\tag{W208}
$$
其中按首步结果取值
$$
c_\star=
\begin{cases}
-\dfrac13,&\text{首步为连接失败，或首步产出且 }\delta_\star=+1,\\[4pt]
0,&\text{首步为增殖失败，或首步产出且 }\delta_\star=0,\\[4pt]
+\dfrac16,&\text{首步产出且 }\delta_\star=-1,
\end{cases}
\qquad
\delta_\star=\operatorname{sgn}(n_\star-k).
$$
例如首步增殖失败不改变 $q_{\star,\text{连}}=1/3$，遗忘项不改等权值；首步连接失败把 $q_{\star,\text{连}}$ 先降为 $(1-\varepsilon)/3$，再遗忘回归得 $(1-\varepsilon(1-\lambda))/3$；首步产出且 $\delta_\star=-1$ 把非产出倾向各分得 $\varepsilon/6$，再遗忘回归得 $1/3+\varepsilon(1-\lambda)/6$。若首步产出且 $\delta_\star=+1$，产出倾向增强、连接倾向按 $(1-\varepsilon)/3$ 收缩，与连接失败同系数。

#### 3.28.3 第二事件步成功入环的条件概率与入边计数生成函数

给定首步历史 $\mathcal H_\star^{(1)}=(Z_\star,\text{首步结果},n_\star,M_\star)$ 与步 $n+1$ 末状态，定义第二事件步的可行目标集与可闭合旧闭环的可行回边落点集
$$
\mathcal E_\star^{\circ,(2)}
=\{t\in V_\mathrm{old}:E_t\le\min(P_\star,B_\star^{(2)})\},\qquad
\mathcal B_\star^{(2)}
=\{t\in\mathcal E_\star^{\circ,(2)}:t\leadsto i\}.
$$
那么第二事件步发出“使用新节点并闭合父节点所在旧闭环”的回边之条件概率为
$$
\Pr\bigl(\text{第二事件步发出入环回边}\mid\mathcal H_\star^{(1)}\bigr)
=\mathbf 1_{\{B_\star^{(2)}\ge0\}}\ q_{\star,\text{连}}^{(2)}
\sum_{t\in\mathcal B_\star^{(2)}}\mu_{\star\to t}^{(2)}.
\tag{W209}
$$
这里 $\mu_{\star\to t}^{(2)}$ 是第二事件步候选集上的同一目标选择核；当 $B_\star^{(2)}<0$ 时按 R1 删点，指示因子为零；当 $\mathcal B_\star^{(2)}=\varnothing$ 时空和为零。若某 $t\in\mathcal B_\star^{(2)}$ 被成功选中，边 $\star\to t$ 与旧路径 $t\leadsto i$、出生前向边 $i\to\star$ 构成经过 $\star$ 的有向闭环，满足 (W205)。该式不推导 $\mu$ 的具体数值，但把“以后随机等待时间”的首个非零可能事件步压缩为可核对的条件概率表达式。

旧节点同步步中成功连入 $\star$ 的条数 $M_\star$ 由各旧节点的局部成功概率合成。对每个旧节点 $j\in V_\mathrm{old}$，在步 $n+1$ 的连接成功指向 $\star$ 的概率为
$$
p_{j\to\star}
=q_{j,\text{连}}^{(n+1)}\mu_{j\to\star}^{(n+1)}
\mathbf 1_{\{E_\star\le P_j,\ E_\star\le B_j^{(n+1)}\}},
\qquad
B_j^{(n+1)}=R_j^{H,(-),n+1}-E_j.
$$
在 §3.21／§3.22 所用的同一局部乘积态条件独立假设下，$M_\star$ 是独立 Bernoulli 指示量之和，其概率生成函数为
$$
\mathbb E\bigl[z^{M_\star}\mid\xi^{(n+1,-)}\bigr]
=\prod_{j\in V_\mathrm{old}}
\bigl(1-p_{j\to\star}+p_{j\to\star}z\bigr).
\tag{W210}
$$
若旧节点事件不条件独立，则不能使用乘积形式，只能由多体波态的联合分布读取 $M_\star$；该边界与 §3.21 相同。

#### 3.28.4 对 W20 的推进与边界

1. §3.28 把 W20 中“出生后到首次达到门槛的随机等待时间”的首个可执行窗口——出生后第二事件步——具体化为 (W206)–(W210)：首步余额、单回边余额条件、首步后连接倾向、第二事件步入环条件概率及同步入边计数生成函数。这些公式只使用定义 12、定义 19–21、既有 $q$ 更新与同一 $\mu,\varepsilon,\lambda$，未新增概率规则、数值参数或外部假设。
2. 仍未闭合的 W20 内容：① 出生发生的全局概率时刻分布（需整条全局调度与随机路径）；② 旧节点目标概率加入 $\star$ 后的归一化重分配律 $\delta\eta$（$\mu$ 的具体形式仍待推，本文只保留 $\mu$ 符号）；③ 第二事件步之后若未入环的多次等待、吸收／删点概率与完整跨胞腔记忆核拼接。故 W20 未闭合，W19 的出生部分也不由本节闭合；不推出 $\mathrm{C}_{②}$ 完整闭合、$\mathrm{DD}_5$ 或任何具体相变情形。
3. (W210) 的乘积生成函数依赖旧节点同步事件的局部条件独立性；没有该假设时仅保留 $M_\star$ 的联合分布表达式与 (W206)、(W209) 的逐历史条件公式。本文不把局部乘积态当成一般多体波态的普遍性质。
4. 所有公式仍条件于父节点成功增殖结果 $(k,n_\star)$、固定步长 $T$、全体既有节点同步更新且不指定参考节点；不建立波函数方案与供需张量方案的统一桥，不改写主模型定义、缺口编号或既有数值。


### [构造] 3.29 新节点加入候选集后的目标概率重分配分解（构造）

本小节只处理旧源节点 $j$ 的候选目标集中加入 $\star$ 后，目标选择核 $\mu_{j\to t}$ 的精确归一化重分配，不假定 $\mu$ 的函数形式。设加入前旧源 $j$ 的候选集为 $\mathcal C_j^-:=\mathcal E_j^\mathrm{c,-}$，加入后为 $\mathcal C_j^+$。若 $\star$ 满足候选条件 $E_\star\le P_j$ 且存活，则 $\mathcal C_j^+=\mathcal C_j^-\cup\{\star\}$；否则 $\mathcal C_j^+=\mathcal C_j^-$，旧目标概率不变。以下条件于 $\star$ 已进入候选集且本步无其他旧源参数变化。

定义新目标分配质量与旧目标概率增量：
$$
\alpha_j:=\mu_{j\to\star}^+\in[0,1],\qquad
\Delta_{j\to i}:=\mu_{j\to i}^+-\mu_{j\to i}^-,\quad i\in\mathcal C_j^-.
$$
由加入前后归一化 $\sum_{i\in\mathcal C_j^-}\mu_{j\to i}^++\alpha_j=1$ 与 $\sum_{i\in\mathcal C_j^-}\mu_{j\to i}^-=1$，有精确守恒
$$
\sum_{i\in\mathcal C_j^-}\Delta_{j\to i}=-\alpha_j.
\tag{W211}
$$
仅由归一化不能确定各旧目标的 $\Delta_{j\to i}$ 如何分摊；它们可正可负，除非另给 $\mu$ 的规则。设加入前后旧目标可行指示分别为 $\varepsilon_{j,i}^\pm:=\mathbf 1_{\{i\in\mathcal E_j^{\circ,\pm}\}}$，新目标可行指示为 $\varepsilon_{j,\star}^+:=\mathbf 1_{\{\star\in\mathcal E_j^{\circ,+}\}}$，则连接条件成功率与平均连接代价的增量精确为
$$
\delta\chi_j
=\sum_{i\in\mathcal C_j^-}\bigl(\varepsilon_{j,i}^+\mu_{j\to i}^+-\varepsilon_{j,i}^-\mu_{j\to i}^-\bigr)
+\varepsilon_{j,\star}^+\alpha_j,
\tag{W212}
$$
$$
\delta\mathcal E_j
=\sum_{i\in\mathcal C_j^-}E_i\bigl(\varepsilon_{j,i}^+\mu_{j\to i}^+-\varepsilon_{j,i}^-\mu_{j\to i}^-\bigr)
+\varepsilon_{j,\star}^+\alpha_jE_\star.
$$
当旧源余额不变、仅加入 $\star$ 时，旧目标可行指示不变，记 $\varepsilon_{j,i}:=\varepsilon_{j,i}^-=\varepsilon_{j,i}^+$，则
$$
\delta\eta_{j\to i}:=E_i(\tilde\mu_{j\to i}^+-\tilde\mu_{j\to i}^-)
=E_i\varepsilon_{j,i}\Delta_{j\to i},
\tag{W213}
$$
$$
\delta\chi_j=\sum_{i\in\mathcal C_j^-}\varepsilon_{j,i}\Delta_{j\to i}
+\varepsilon_{j,\star}^+\alpha_j.
$$
一般情形下不能把它化简为 $\alpha_j(\varepsilon_{j,\star}^+-\chi_j^-)$：因为旧可行目标的概率损失可正可负，不等于 $\alpha_j\chi_j^-$；后一简洁式仅在采用下面的相对权重保持约定时成立。一般情形以 (W212)–(W213) 的带 $\varepsilon_{j,i}$ 形式为准；若本步旧节点删点或源余额跳变导致 $\varepsilon_{j,i}^+\ne\varepsilon_{j,i}^-$，必须保留前后两套指示，不能只用 $\Delta_{j\to i}$。

**特殊约定：相对权重保持** 若额外规定加入 $\star$ 只按统一保留因子收缩旧候选概率，即
$$
\mu_{j\to i}^+=(1-\alpha_j)\mu_{j\to i}^-,\qquad i\in\mathcal C_j^-,
\tag{W214}
$$
则 $\Delta_{j\to i}=-\alpha_j\mu_{j\to i}^-$；在旧目标可行指示不变时得到简洁闭式
$$
\delta\eta_{j\to i}=-\alpha_jE_i\varepsilon_{j,i}\mu_{j\to i}^-=-\alpha_j\eta_{j\to i}^-,
$$
$$
\delta\chi_j=\alpha_j(\varepsilon_{j,\star}^+-\chi_j^-),\qquad
\delta\mathcal E_j=\alpha_j(\varepsilon_{j,\star}^+E_\star-\mathcal E_j^-).
\tag{W215}
$$
式 (W214)–(W215) 是**附加归一化约定**，不是主模型归一化自行推出的结果；只有 $j$ 的旧候选相对权重在新增目标后保持不变时才可使用，不能用它代替一般 (W211)–(W213)。把 (W213)（或特殊约定下的 (W215)）与 $P_i^+,J_i^{qq,+}$ 一起代入 (W198)，就得到由源节点目标核重分配引起的旧块漂移；但 $\alpha_j$ 与一般 $\Delta_{j\to i}$ 的取值仍取决于待推的 $\mu$ 函数形式，故本节只是把 $\delta\eta$ 的参数化来源写清，不闭合归一化重分配本身。

#### 3.29.1 边界

1. 本节只给出“新增一个候选目标后概率质量守恒与可观测系数增量”的精确分解；不推导 $\mu_{j\to t}$ 的函数形式，也不把 $\alpha_j$ 当作模型给定参数。
2. 一般归一化下旧目标概率不一定各自收缩，$\Delta_{j\to i}$ 可正可负；因此不能用“旧概率都按比例变小”作为普遍结论。相对权重保持 (W214) 只能作为条件性附加约定，并且要明确记录。
3. 如果同时发生旧节点出生／删点、源余额跨阈值、候选集重算或可行集变化，必须使用 (W212)–(W213) 的前后两套指示与集合；本节不闭合 W20 或 $\mathrm{C}_{②}$，不推出 $\mathrm{DD}_5$ 或任何具体相变情形。
4. 本节仍沿用固定步长 $T$、全体既有节点同步更新口径，不改主模型定义、数值与缺口编号，不建立两方案统一桥。


### [构造] 3.30 出生后一般事件步的余额递推与首次入环停时接口（构造）

§3.28 只给出第二事件步的余额与条件概率。本小节按同一步前状态与同步更新口径，把新节点此后每次自身事件的余额写成递推，并给出首次成功发出闭合旧闭环回边的停时表达式；不假设 $\mu$ 或 $\kappa_\mathrm{sch}$ 的具体形式。

按 $\star$ 自身事件编号，令第 $m$ 次事件发生在全局步 $n+m$（$m=1$ 为出生后的首个事件步，对应步 $n+1$），事件前可动用余额记为 $B_\star^{(m)}:=R_\star^{H,(-),(m)}-E_\star$，操作倾向为 $q_\star^{(m)}$。由定义 12，$B_\star^{(1)}=0$；若某步事件前 $B_\star^{(m)}<0$，按 R1 先删点，不执行第 $m$ 次事件。若 $B_\star^{(m)}\ge0$，记
$$
Z_{\star,m}:=\mathbf 1_{\{\star\text{ 第 }m\text{ 次事件为产出}\}},\qquad
A_{\star,m}:=\mathbf 1_{\{\star\text{ 第 }m\text{ 次事件为增殖成功}\}},\qquad
C_{\star,m}:=\mathbf 1_{\{\star\text{ 第 }m\text{ 次事件为连接成功}\}},
$$
$$
M_{\star,m}:=\sum_{j\in V_\mathrm{old}^{[m]}}\mathbf 1_{\{j\text{ 在全局步 }n+m\text{ 成功连接到 }\star\}},
$$
其中 $V_\mathrm{old}^{[m]}$ 为第 $m$ 次事件所在全局步步前的当前存活旧节点集；同一事件中 $Z_{\star,m},A_{\star,m},C_{\star,m}$ 至多一个为 $1$（三者互斥）。若 $A_{\star,m}=1$，记本次增殖的频率偏离量为 $K_{\star,m}\in\mathbb Z_{>0}$，按定义 16 新子节点能量为 $E_\mathrm{child}=hK_{\star,m}$；若 $C_{\star,m}=1$，记本次连接选中的目标为 $t_{\star,m}$，按定义 19 支付 $E_{t_{\star,m}}$。于是事件后余额满足含全部成功支付项的精确递推
$$
B_\star^{(m+1)}
=B_\star^{(m)}+E_\star\bigl(n_\star Z_{\star,m}+M_{\star,m}-1\bigr)
-hK_{\star,m}A_{\star,m}-E_{t_{\star,m}}C_{\star,m}.
\tag{W216}
$$
式 (W216) 对所有 $m\ge1$ 成立。首事件步 $\theta_\star=\chi_\star=0$，故 $A_{\star,1}=C_{\star,1}=0$；取 $m=1$、$B_\star^{(1)}=0$ 即回到 (W206)。若 $A_{\star,m}=C_{\star,m}=0$，则 (W216) 退化为旧写的“产出与入边收入减去一次维持费用”式；对 $m\ge2$，成功的增殖或连接必须扣除相应子节点代价或目标边代价，不能省略这两项。
$$
q_\star^{(m+1)}=\mathcal U_{\varepsilon,\lambda}\bigl(q_\star^{(m)},r_{\star,m},\delta_\star\bigr),
\tag{W217}
$$
其中 $r_{\star,m}\in\{\text{产},\text{增成},\text{增败},\text{连成},\text{连败}\}$ 为第 $m$ 次事件结果；在 $B_\star^{(m)}=0$ 的首步有 $\theta=\chi=0$，故 (W217) 给出 (W208) 的系数闭式。若 $B_\star^{(m)}<0$，定义停时过程终止，不再更新 $q_\star$。

定义到第 $m$ 次事件前的存活指示与当前可闭合落点集：
$$
S_m:=\prod_{r=1}^{m}\mathbf 1_{\{B_\star^{(r)}\ge0\}}
\quad(S_0:=1),\qquad
\mathcal B_m:=\left\{t\in V_\mathrm{old}^{[m]}:E_t\le\min(P_\star,B_\star^{(m)}),\ t\leadsto i\ \text{在 }G^{[m]}\text{ 中}\right\},
$$
其中若父节点 $i$ 或旧路径已删，约定 $\mathcal B_m=\varnothing$。在 $B_\star^{(m)}\ge0$ 时，第 $m$ 次事件发出闭合父节点旧闭环回边的条件概率为
$$
h_m:=q_{\star,\text{连}}^{(m)}\sum_{t\in\mathcal B_m}\mu_{\star\to t}^{(m)},
\tag{W218}
$$
$B_\star^{(m)}<0$ 或 $S_m=0$ 时约定 $h_m=0$。$m=1$ 时 $B_\star^{(1)}=0$，无正代价可行落点，故 $h_1=0$；$m=2$ 时 $\mathcal B_2$ 即 (W209) 的 $\mathcal B_\star^{(2)}$，式 (W218) 退化为 (W209)。

令 $I_m^\mathrm{succ}$ 为第 $m$ 次事件实际成功发出闭合旧闭环回边的指示（$B_\star^{(m)}<0$ 或 $S_m=0$ 时约定为 $0$），并定义路径上的“到第 $m$ 次事件为止尚未成功”指示
$$
J_0:=1,\qquad J_m:=J_{m-1}(1-I_m^\mathrm{succ})=\prod_{r=1}^{m}(1-I_r^\mathrm{succ}).
$$
给定历史 $\mathcal F_{m-1}$，$J_{m-1}$ 与 $S_m$ 已知，故 $\mathbb E[I_m^\mathrm{succ}\mid\mathcal F_{m-1}]=\mathbf 1_{\{S_m=1\}}h_m$。令 $\tau_\mathrm{back}^\mathrm{succ}:=\inf\{m\ge1:\star\text{ 在第 }m\text{ 次事件成功发出闭合旧闭环的回边}\}$。首次成功事件的质量函数为
$$
\Pr(\tau_\mathrm{back}^\mathrm{succ}=m)
=\mathbb E\!\left[S_m\,J_{m-1}\,h_m\right].
\tag{W219}
$$
这里保留路径指示 $J_{m-1}$，不能把 $J_{m-1}$ 直接换为 $(1-h_r)$ 的乘积：$h_r$ 是给定步前历史的条件概率，下一步的 $h_{r+1}$ 可依赖第 $r$ 步结果，路径事件与后续条件概率相关；只有所有 $h_r$ 均为确定性常数或不依赖先前结果的额外条件下，才有 $\prod(1-h_r)$ 的简单退化式。相应首次达到余额门槛的资格停时为
$$
\tau_\mathrm{elig}:=\inf\{m\ge1:S_m=1,\ \mathcal B_m\ne\varnothing\},
\tag{W220}
$$
第 $m$ 步前因 $B_\star^{(m)}<0$ 按 R1 删点的概率为
$$
\Pr(\text{第 }m\text{ 步前删点})
=\mathbb E\!\left[\mathbf 1_{\{S_{m-1}=1\}}\mathbf 1_{\{B_\star^{(m)}<0\}}\right].
\tag{W221}
$$
式 (W219) 与 (W221) 是精确路径分解，但期望中的 $h_m$、$B_\star^{(m)}$、$q_\star^{(m)}$ 与旧图 $G^{[m]}$ 仍有随机依赖；没有给出其闭式联合分布。若只问“是否有资格”，可用 (W220)，实际入环还必须乘 $h_m$。

#### 3.30.1 边界

1. (W216)–(W221) 是条件于既有规则与当前局部乘积态／多体联合分布的精确递推和停时分解，不新增概率规则、数值参数或物理假设；不假定旧节点事件跨节点独立。
2. 仍未给出：$\mu$ 具体形式、旧目标概率重分配 $\alpha_j,\Delta_{j\to i}$ 的规则值（§3.29 只给守恒分解）、出生全局时刻概率分布、$\tau_\mathrm{back}^\mathrm{succ}$ 的闭式分布与期望、删点后旧图变化的显式联合律，以及出生步到入环步的完整跨胞腔记忆核拼接。故 W20 仍未闭合，$\mathrm{C}_{②}$ 与 $\mathrm{DD}_5$ 不由此推出。
3. (W219) 中若旧图在等待期间被删或父路径断裂，则 $\mathcal B_m$ 自动为空，$h_m=0$；本节不把旧图冻结当作普遍事实，冻结只可作为额外条件性简化。
4. 本节不改 W10–W19、主模型缺口状态或两方案边界；不建立统一桥，不推出任何具体相变情形。


### [构造] 3.31 同步更新下出生发生的全局时刻分布（构造）

§3.27–§3.30 都条件于父节点已经发生一次成功增殖，未写“出生发生在哪一全局步”的概率分布。本小节仍按固定步长 $T$、全体既有节点同步执行一次事件的口径，把出生停时的精确分布写成条件生存概率的乘积分解；不引入调度核 $\kappa_\mathrm{sch}$，不假定各步或各节点独立，不声称得到闭式几何分布。

记第 $n$ 个全局步执行前的存活节点集为 $V_{n-1}$，$\mathcal F_{n-1}$ 为该步前的全部历史。每步中每个既有节点 $i\in V_{n-1}$ 都执行一次自身事件；令 $I_{i,n}^\text{增}$ 指示 $i$ 在第 $n$ 步的增殖事件成功，定义第 $n$ 步出生计数
$$
N_n:=\sum_{i\in V_{n-1}}I_{i,n}^\text{增}\in\mathbb Z_{\ge0}.
$$
$N_n\ge1$ 即该步至少有一个新节点出生（允许同一步多个父节点同时增殖成功，产生多个新生节点）。令全局首次出生步为
$$
\tau_\mathrm{birth}:=\inf\{n\ge1:N_n\ge1\}\in\mathbb Z_{\ge1}\cup\{+\infty\}.
$$
定义第 $n$ 步在给定步前历史下的“无出生”条件概率
$$
\varrho_n:=\Pr(N_n=0\mid\mathcal F_{n-1})\in[0,1].
$$
由条件概率的链式法则与塔性质，
$$
\Pr(\tau_\mathrm{birth}>n)=\mathbb E\!\left[\prod_{m=1}^{n}\varrho_m\right],
\qquad
\Pr(\tau_\mathrm{birth}=n)
=\mathbb E\!\left[\left(\prod_{m=1}^{n-1}\varrho_m\right)(1-\varrho_n)\right],
\tag{W222}
$$
其中约定空积为 $1$。相应物理时刻 $T_\mathrm{birth}:=T\,\tau_\mathrm{birth}$ 的分布为 $\Pr(T_\mathrm{birth}=nT)$ 同上式；$\Pr(\tau_\mathrm{birth}=+\infty)$ 由尾概率极限给出。式 (W222) 对任意节点间相关性均成立，因为 $\varrho_m$ 是给定整段历史后的条件概率，不要求各步独立。

在 §3.21／§3.28 所用的局部乘积态条件下，给定步前状态 $\xi_{n-1}$，各既有节点的增殖成功指示条件独立，且
$$
\Pr(I_{i,n}^\text{增}=1\mid\xi_{n-1})
=\alpha_{i,n}:=q_{i,\text{增}}^{(n)}\,\theta_i(\xi_{n-1}^{(-,n)}),
$$
其中 $q_{i,\text{增}}^{(n)}$ 为步前节点倾向，$\theta_i$ 按定义 18 取该步前余额与频率谱对应的增殖条件成功率。于是
$$
\varrho_n=\prod_{i\in V_{n-1}}(1-\alpha_{i,n}),
\tag{W223}
$$
并且同一步出生计数 $N_n$ 的条件概率生成函数为
$$
\mathbb E\!\left[z^{N_n}\mid\xi_{n-1}\right]
=\prod_{i\in V_{n-1}}\bigl(1-\alpha_{i,n}+\alpha_{i,n}z\bigr),
\tag{W224}
$$
其中 $z^r$ 的系数即同一步恰有 $r$ 个节点出生的条件概率；特别地，单出生概率为 $\sum_i\alpha_{i,n}\prod_{j\ne i}(1-\alpha_{j,n})$，多出生概率为 $1-\varrho_n-\Pr(N_n=1\mid\xi_{n-1})$。若节点事件仅满足联合分布而不满足条件独立，则 (W224) 的乘积式不成立，只能保留 $N_n$ 的联合分布与 (W222) 的条件概率分解。

由 (W222)–(W224) 还可读出“首次出生步上的期望出生数”。因为 $\{N_n>0\}=\{\tau_\mathrm{birth}\le n\}$ 且 $N_n\mathbf 1_{\{N_n=0\}}=0$，在局部乘积态下
$$
\mathbb E\!\left[N_n\mathbf 1_{\{\tau_\mathrm{birth}=n\}}\right]
=\mathbb E\!\left[\left(\prod_{m=1}^{n-1}\varrho_m\right)\sum_{i\in V_{n-1}}\alpha_{i,n}\right].
$$
若需要指定父节点 $i$，则事件“第 $n$ 步之前无出生且 $i$ 在第 $n$ 步增殖成功”的概率为
$\mathbb E[(\prod_{m<n}\varrho_m)\alpha_{i,n}]$；由于同一步可多产，这些父节点概率之和是首次出生步的期望出生数，不是“至少出生一个”的概率。

#### 3.31.1 对 W20 的推进与边界

1. (W222)–(W224) 把 W20 中“出生发生在哪一全局步”写成了与主模型规则一致的精确条件生存／停时分解；在全体既有节点同步执行事件的口径下不需要调度核 $\kappa_\mathrm{sch}$，也没有把渐近出生率当作模型输入。
2. 式 (W222) 中的 $\varrho_n$ 是随机历史 $\mathcal F_{n-1}$ 上的条件概率，$V_{n-1}$、$q_{i,\text{增}}^{(n)}$、$B_i$ 与图均在随机演化；因此这只是精确分布表达，不是闭式分布、期望或几何参数，也不给出 $\mu$ 的具体形式。首次出生后的多出生竞争由 (W224) 记录，但后续每个新生节点各自的入环动力学仍须用 §3.30 的条件停时继续处理。
3. 本节不新增概率规则、数值参数或独立性假设；局部乘积态只是 (W223)–(W224) 乘积出式的条件，条件不成立时仍以 (W222) 与联合分布为准。不闭合 W20 或 $\mathrm{C}_{②}$，不推出 $\mathrm{DD}_5$，不建立两方案统一桥。

### [构造] 3.32 出生后余额的剩余判据、删点边界与吸收分解（构造）

§3.30 的 (W216) 写出余额递推，但删点条件仍只用 $B_\star^{(m)}<0$ 表示。本小节把成功增殖／连接的全部支付项展开，证明一个精确的“剩余不足一次维持费”判据：在任一已执行事件后，节点余额不会跌破 $-E_\star$，故 R1 删点必然发生在某次事件后剩余 $R_\star^{(m+1,\mathrm{after)}}\in[0,E_\star)$ 的边界上；由此把删点吸收概率写成逐事件边界穿越的精确分解。

承接 §3.30：若 $\star$ 在第 $m$ 次事件前存活，即 $S_m=1$（$B_\star^{(r)}\ge0$ 对 $r\le m$），按定义 12、16、17、19，执行一次事件后的层剩余 $R_\star^{(m+1,\mathrm{after)}}$ 与下一事件前余额 $B_\star^{(m+1)}$ 满足
$$
B_\star^{(m+1)}=R_\star^{(m+1,\mathrm{after)}}-E_\star,
$$
其中由 (W216)
$$
R_\star^{(m+1,\mathrm{after)}}
=E_\star+B_\star^{(m)}+E_\star(n_\star Z_{\star,m}+M_{\star,m}-1)
-hK_{\star,m}A_{\star,m}-E_{t_{\star,m}}C_{\star,m}.
\tag{W225}
$$
按五类互斥结果逐项核对：产出时 $R_\star^\mathrm{after}=B_\star^{(m)}+P_\star+E_\star M_{\star,m}\ge0$；增殖成功时，定义 15–16 给出 $E_\mathrm{child}=hK_{\star,m}\le B_\star^{(m)}$，故 $R_\star^\mathrm{after}=B_\star^{(m)}-hK_{\star,m}+E_\star M_{\star,m}\ge0$；连接成功时定义 17 给出 $E_{t_{\star,m}}\le B_\star^{(m)}$，故 $R_\star^\mathrm{after}=B_\star^{(m)}-E_{t_{\star,m}}+E_\star M_{\star,m}\ge0$；增殖失败、连接失败或未取到任何成功操作时，无额外支付，且 $B_\star^{(m)}\ge0$，故 $R_\star^\mathrm{after}\ge0$。因此

$$
S_m=1\ \Longrightarrow\ R_\star^{(m+1,\mathrm{after)}}\ge0,\qquad B_\star^{(m+1)}\ge -E_\star.
\tag{W226}
$$
于是，对已经执行过第 $m$ 次事件的路径，下一事件前发生 R1 删点当且仅当层剩余虽非负却不足以再支付一次维持费用：
$$
S_m=1,\quad B_\star^{(m+1)}<0
\quad\Longleftrightarrow\quad
S_m=1,\quad 0\le R_\star^{(m+1,\mathrm{after)}}<E_\star.
\tag{W227}
$$
这把删点边界从“余额为负”的符号条件改写为“事件后剩余落入半开区间 $[0,E_\star)$”的精确阈值条件；若事件未能执行或节点已删，则不再产生 $R_\star^\mathrm{after}$。注意 $B_\star^{(m+1)}$ 可以取 $(-E_\star,0)$ 中的任意值，不能把删点简单化为“余额恰等于 $-1$”或“整数一步跌到 $-1$”。

令删点停时 $\tau_\mathrm{del}:=\inf\{m\ge1:B_\star^{(m)}<0\}$（$B_\star^{(1)}=0$，故 $\tau_\mathrm{del}\ge2$）。由 (W227)，对 $m\ge2$，
$$
\Pr(\tau_\mathrm{del}=m)
=\mathbb E\!\left[\mathbf 1_{\{S_{m-1}=1\}}\mathbf 1_{\{B_\star^{(m)}<0\}}\right]
=\mathbb E\!\left[\mathbf 1_{\{S_{m-1}=1\}}\mathbf 1_{\{0\le R_\star^{(m,\mathrm{after)}}<E_\star\}}\right].
\tag{W228}
$$
这里第一个等号与 (W221) 一致，第二个等号使用 $R_\star^{(m,\mathrm{after)}}=E_\star+B_\star^{(m)}$ 与 (W227)。把 (W225) 代入可见，穿越条件等价于
$$
0\le E_\star+B_\star^{(m-1)}+E_\star(n_\star Z_{\star,m-1}+M_{\star,m-1}-1)
-hK_{\star,m-1}A_{\star,m-1}-E_{t_{\star,m-1}}C_{\star,m-1}<E_\star,
$$
即支付后的剩余值落入 $[0,E_\star)$。特别地，在 $m=2$ 时 $R_\star^{(2,\mathrm{after)}}=E_\star(n_\star Z_\star+M_\star)$，条件退化为 $n_\star Z_\star+M_\star=0$，与 (W206) 的 $B_\star^{(2)}<0\iff Z_\star=M_\star=0$ 完全一致。

由 $S_m=\prod_{r=1}^m\mathbf 1_{\{B_\star^{(r)}\ge0\}}$ 与 $\tau_\mathrm{del}$ 的定义，路径上有 $S_m=\mathbf 1_{\{\tau_\mathrm{del}>m\}}$，故累计吸收概率满足
$$
\Pr(\tau_\mathrm{del}\le m)
=\sum_{r=2}^{m}\Pr(\tau_\mathrm{del}=r)
=1-\mathbb E[S_m],\qquad m\ge1,
\tag{W229}
$$
并令 $m\to\infty$ 得最终删点概率 $\Pr(\tau_\mathrm{del}<\infty)=1-\lim_{m\to\infty}\mathbb E[S_m]$（极限存在，因 $S_m$ 单调不增）。式 (W229) 是严格的“存活—吸收”互补分解，但 $\mathbb E[S_m]$ 仍含随机图、余额与倾向的联合依赖，不能由此得到闭式等待时间或吸收率。

#### 3.32.1 边界

1. (W225)–(W229) 只使用定义 12、15–19 与 (W216) 的支付项，是精确路径恒等式；它们修正并补全 §3.30 的一般余额递推，不改变 (W201)–(W215) 中首事件步 $A_{\star,1}=C_{\star,1}=0$ 的结论，也不改变 (W218)–(W221) 的定义。
2. (W227) 说明删点阈值是 $R_\star^\mathrm{after}<E_\star$ 而非整数余额等号；只有 $B_\star^{(m)}$ 恰为 $E_\star$ 的整数倍时，才可把归一化余额写成整数步并谈“$-1$ 边界”。本文不把这一特殊情形当作普遍事实。
3. 本节不给出 $\mu$ 形式、$\alpha_j,\Delta_{j\to i}$ 规则值、首次成功回边的闭式等待分布或跨胞腔核拼接；不闭合 W20 或 $\mathrm{C}_{②}$，不推出 $\mathrm{DD}_5$ 或具体相变情形，不建立统一桥。


### [构造] 3.33 跨胞腔线性化时间拼接与窗口有效核接口（构造）

§3.24–§3.26 的新核更新都是**单一平滑胞腔快照**上的静态分块代数：旧核 $\widehat{\mathcal K}_0(z)$、扩张后旧子块核 $\widehat{\mathcal K}_C(z)$ 与新核 $\widehat{\mathcal K}_{C'}(z)$ 都在各自固定的同步平滑胞腔参数点取得。出生、入环是跨胞腔事件，§3.31–§3.32 只给出时刻／余额条件，尚未把这些不同快照按实际时间顺序拼接。本小节给出：在固定一条结果分支与胞腔时间分段后，线性化扰动的精确时间传播子、分段乘积和边界注入响应；并明确“窗口有效核”只能是窗口传播子的 Schur 核，不能直接把入环后的快照核当作整个跨胞腔历史核。这里不推导各胞腔的实际时长、边界跳跃值或（W200）中的参数增量。

设考察窗口为全局步 $0,1,\dots,N$，将沿该分支出现的所有节点坐标统一补零嵌入一公共有限维空间（尚未出生的节点坐标先置零，新生时由边界项写入初值）。沿固定分支的相邻胞腔分数段为
$$
0=m_0<m_1<\cdots<m_r=N,
$$
在第 $a$ 段 $n\in[m_a,m_{a+1}-1]$ 上，平滑胞腔一步线性化矩阵取常值 $M^{(a)}$（维数已按公共空间补齐）。记 $x_n$ 为步 $n$ 结束时的线性化全状态扰动（含边界坐标与全部既有隐藏坐标），则
$$
x_{n+1}=M_n x_n+\eta_n,\qquad M_n=M^{(a)}\ (m_a\le n<m_{a+1}),
\tag{W230}
$$
其中 $\eta_n$ 汇集本步噪声增量与胞腔边界处的确定性参数跳变／新生初值注入（边界项只在 $n=m_a$ 非零）。定义时间有序传播子
$$
\Phi_{n,m}:=M_{n-1}M_{n-2}\cdots M_m\quad(n>m),\qquad \Phi_{m,m}:=I.
$$
则对任意 $0\le m\le N$，
$$
x_N=\Phi_{N,m}x_m+\sum_{k=m}^{N-1}\Phi_{N,k+1}\eta_k.
\tag{W231}
$$
式 (W231) 是跨胞腔线性时间拼接的基本恒等式；它不要求各 $M^{(a)}$ 可交换，且 $N$ 与 $m$ 可落在不同胞腔。若只看分段常值矩阵的齐次传播，则
$$
\Phi_{N,0}
=\bigl(M^{(r-1)}\bigr)^{m_r-m_{r-1}}\cdots
\bigl(M^{(1)}\bigr)^{m_2-m_1}
\bigl(M^{(0)}\bigr)^{m_1-m_0},
\tag{W232}
$$
乘法顺序为“晚期胞腔左乘、早期胞腔右乘”；因为不同胞腔矩阵一般不交换，写成 $(M^{(1)})^{L_1}(M^{(0)})^{L_0}$ 与 $(M^{(0)})^{L_0}(M^{(1)})^{L_1}$ 不同，不能用单个静态矩阵代替整段历史。若在边界步 $m_a$ 仅有注入 $\eta_{m_a}=g_a$（其余 $\eta_k=0$），则
$$
x_N=\Phi_{N,0}x_0+\sum_{a=1}^{r-1}\Phi_{N,m_a+1}g_a.
\tag{W233}
$$
即每个出生／入环边界注入的扰动按其后各胞腔的实际持续时间与时间顺序向前传播；早先胞腔的参数漂移不能事后并入最后一个快照的局部块。

若要给整个窗口一个“有效核”读数，令窗口有效一步矩阵为 $\mathscr M_N:=\Phi_{N,0}$，并在与 (W189)–(W197) 相同的边界／隐藏切口下把它分块为 $(A_N,B_N,C_N,D_N)$（公共空间补齐后切口维数一致）。定义窗口有效边界核
$$
\widehat{\mathcal K}^\mathrm{win}_N(z)
:=A_N+B_N\bigl(zI-D_N\bigr)^{-1}C_N,
\tag{W234}
$$
则由与 (W81) 相同的 Schur 补恒等式，
$$
\det\!\bigl(zI-\mathscr M_N\bigr)
=\det(zI-D_N)\det\!\bigl(zI-\widehat{\mathcal K}^\mathrm{win}_N(z)\bigr).
$$
当所有胞腔矩阵相同、无边界注入且 $N=1$ 时，(W234) 退化为原有一步核 $\widehat{\mathcal K}_C(z)$；当 $N>1$ 时它是 $N$ 步窗口传播子的有效核，其谱因子的根是 $\mathscr M_N$ 的窗口特征根，不是原一步矩阵 $M$ 的谱根；不能把它与原核混同或直接套用 (W196) 的 $\widehat{\mathcal K}_{C'}$。

#### 3.33.1 对 W20 的推进与边界

1. (W230)–(W234) 把“出生步到入环步的跨胞腔线性时间拼接”写成了精确传播子公式：只要各平滑胞腔的分段时长、局部矩阵 $M^{(a)}$ 与边界注入 $g_a$ 已知，跨胞腔扰动响应与窗口有效核即唯一按时间顺序给出。它覆盖 §3.25–§3.26 只在出生后／入环后单一快照取核的边界，并把边界影响显式列为 $g_a$。
2. 仍未给出：各 $M^{(a)}$ 的参数在出生／入环时的具体跳变值（§3.29 只给 $\delta\eta$ 守恒分解，$\mu$ 形式仍待推）、各胞腔持续时间的闭式分布（§3.31 只给条件生存分解）、边界注入 $g_a$ 的规则表达（尤其新生首步的仿射跳变）、旧图删点导致的分段维数变化如何在固定公共空间中计入 $M_n$。因此本节仅给时间拼接的精确接口，不闭合 W20、不闭合 $\mathrm{C}_{②}$，不推出 $\mathrm{DD}_5$ 或任何具体相变情形。
3. 本节不把窗口有效核称为新的物理记忆核，不建立波函数方案与供需张量方案的统一桥，不改主模型定义、数值或缺口状态。


### [构造] 3.34 目标选择核 $\mu$ 的支撑约束、概率族与重分配可行域（构造）

§3.29 已把新增候选目标后的重分配写成 $\alpha_j,\Delta_{j\to i}$ 的守恒分解。本小节从定义 17–19 推导 $\mu$ 必须满足的支撑、单纯形约束、可行/不可行质量分解与重分配可行域；同时明确：$\mu$ 是候选目标上的概率分布，**现行规则只给支撑与归一化，不要求也不存在唯一的 $\mu$**。这种不选值是概率分布的规则自由度，不是模型缺口，也不是停手理由；后续结论均对任意允许的 $\mu$ 成立，或以一般 $\mu$ 为参数。

#### 3.34.1 支撑约束与可行/不可行质量分解

对源节点 $i$，记候选集 $\mathcal C_i:=\mathcal E_i^\mathrm{c}=\{t\in V:t\ne i,\ E_t\le P_i\}$，可行集 $\mathcal O_i:=\mathcal E_i^{\circ}=\{t\in\mathcal C_i:E_t\le B_i\}$，其中 $B_i=\widetilde R_i^{(-)}$ 为事件前可动用余额。由定义 18，当 $\mathcal C_i\ne\varnothing$ 时
$$
\mu_{i\to t}\ge0,\qquad
\operatorname{supp}\mu_{i\to\cdot}\subseteq\mathcal C_i,\qquad
\sum_{t\in\mathcal C_i}\mu_{i\to t}=1.
\tag{W235}
$$
当 $\mathcal C_i=\varnothing$ 时目标核不定义（或约定空支撑），连接直接失败，$\chi_i=0$。注意候选条件只排除 $E_t>P_i$ 的目标，**不排除**余额不足的目标；故 $\mu_{i\to t}$ 可以对不可行目标 $t\in\mathcal C_i\setminus\mathcal O_i$ 赋予正概率，失败概率正由此产生。

若 $\mathcal O_i\ne\varnothing$ 且 $\mathcal C_i\setminus\mathcal O_i\ne\varnothing$，定义可行质量与两组条件分布
$$
\chi_i:=\sum_{t\in\mathcal O_i}\mu_{i\to t}\in[0,1],\qquad
\nu_{i\to t}^\mathrm{f}:=\frac{\mu_{i\to t}}{\chi_i}\ (t\in\mathcal O_i),\qquad
\nu_{i\to t}^\mathrm{inf}:=\frac{\mu_{i\to t}}{1-\chi_i}\ (t\in\mathcal C_i\setminus\mathcal O_i),
$$
则 $\nu^\mathrm{f},\nu^\mathrm{inf}$ 分别为各自集合上的概率分布，且
$$
\mu_{i\to t}=
\begin{cases}
\chi_i\,\nu_{i\to t}^\mathrm{f},&t\in\mathcal O_i,\\
(1-\chi_i)\,\nu_{i\to t}^\mathrm{inf},&t\in\mathcal C_i\setminus\mathcal O_i.
\end{cases}
\tag{W236}
$$
若 $\mathcal C_i=\mathcal O_i$（全部可行），则 $\chi_i=1$，(W236) 只保留第一支，$\nu^\mathrm{f}=\mu$；若 $\mathcal O_i=\varnothing$，则 $\chi_i=0$ 且 $\mu$ 只支撑在不可行候选上，连接必失败。式 (W236) 把目标核精确拆成“条件成功率 $\chi_i$”与“两类内部条件分布”，但两者都未由候选集、余额或谱值单独确定。

#### 3.34.2 $\mu$ 是概率分布族而非单一核

**命题 W-MU（现行规则把 $\mu$ 保留为概率分布族）** 固定一个候选集 $\mathcal C_i$。若 $|\mathcal C_i|\ge2$，现行定义 12–21、H1–H4 与 R1 只要求 $\mu_{i\to t}$ 是 $\mathcal C_i$ 上的概率分布（非负、支撑于 $\mathcal C_i$、和为 $1$）；满足这些条件的分布构成概率单纯形，一般含多个不同分布，它们产生不同的连接成功率 $\chi_i$ 或目标落点条件分布，均与现行规则相容。若 $|\mathcal C_i|=1$，则分布退化为唯一点质量 $1$。这种多分布共存是模型允许的目标选择概率自由度，不是待消除的矛盾或缺口。

*证明.* 对 $|\mathcal C_i|\ge2$，任取两个不同的目标 $a,b\in\mathcal C_i$，令 $\mu^{(a)}$ 为支撑在 $a$ 上的点质量（$\mu^{(a)}_{i\to a}=1$，其余 $0$），$\mu^{(b)}$ 为支撑在 $b$ 上的点质量。二者均非负、支撑于 $\mathcal C_i$、和为 $1$，故满足定义 18；定义 19 只通过 $\chi_i=\sum_{t\in\mathcal O_i}\mu_{i\to t}$ 与目标抽样进入转移概率，不添加额外限制；倾向更新只依赖事件结果类别与 $\delta_i$，也不约束 $\mu$ 的形状。因此二者均与全部规则相容而彼此不同；若 $a,b$ 一个可行一个不可行，则相应 $\chi_i$ 分别为 $1,0$，差异直接可观测。$|\mathcal C_i|=1$ 时归一化给出唯一值 $1$。$\square$

**推论** 当 $\mathcal O_i$ 与 $\mathcal C_i\setminus\mathcal O_i$ 均非空时，(W236) 中的 $\chi_i$ 可在整个 $[0,1]$ 内任意取值而不违反现行规则；当 $|\mathcal O_i|\ge2$ 时即使固定 $\chi_i$，$\nu^\mathrm{f}$ 仍可在可行集单纯形上任意选取，同理 $\nu^\mathrm{inf}$。因此“归一化”只把 $\mu$ 限制在概率单纯形内，不选出单一函数形式；把 $\chi_i$ 设为某个谱函数、余额函数或固定权重都属于在概率分布族中作具体选择，本文不把任何具体选择当作模型必然结论，后续公式保留一般 $\mu$ 参数。

#### 3.34.3 新增候选后重分配的精确可行域

现把 §3.29 的 $\alpha_j,\Delta_{j\to i}$ 写成可行域。设旧源 $j$ 的原候选集 $\mathcal C_j^-=\{i_1,\dots,i_m\}$ 与原核 $\mu_{j\to i}^-$ 已固定；加入新目标 $\star$（若 $\star$ 不在 $\mathcal C_j^+$，则 $\alpha_j=0,\Delta=0$）。**后核的完整可行集就是 $(\mathcal C_j^-\cup\{\star\})$ 上的全部概率分布**：
$$
\mu_{j\to i}^+\ge0\ (i\in\mathcal C_j^-),\quad \alpha_j:=\mu_{j\to\star}^+\ge0,\quad
\sum_{i\in\mathcal C_j^-}\mu_{j\to i}^++\alpha_j=1.
\tag{W237}
$$
等价地，存在 $\alpha_j\in[0,1]$ 与 $\pi_j\in\Delta(\mathcal C_j^-)$ 使
$$
\mu_{j\to i}^+=(1-\alpha_j)\pi_{j\to i},\qquad
\Delta_{j\to i}=(1-\alpha_j)\pi_{j\to i}-\mu_{j\to i}^-.
\tag{W238}
$$
因此所有相容的后核恰由参数 $\alpha_j$ 与旧候选上的任意概率分布 $\pi_j$ 给出；$\Delta_{j\to i}$ 的逐项下界为 $\Delta_{j\to i}\ge-\mu_{j\to i}^-$，上界受 $\sum_i\Delta_{j\to i}=-\alpha_j$ 与 $\mu_{j\to i}^+\le1$ 约束，并非任意零和向量。把 $\mu_{j\to i}^+$ 代入 (W212)–(W213) 即得对任意允许 $\mu$ 成立的 $\delta\chi_j,\delta\mathcal E_j,\delta\eta_{j\to i}$；把 $\eta_{j\to i}^+$ 代入 §3.26 的 (W198) 即得旧块漂移。后续不再等待“唯一的 $\mu$”：所有可观测接口以 $\mu$ 为参数，或给出对任意 $\mu$ 都成立的恒等式。

#### 3.34.4 边界

1. (W235)–(W238) 只使用定义 17–19 的候选集、可行集与归一化，以及 §3.29 的增量定义；不引入新规则、数值参数或物理假设，也不把某个方便选取的 $\chi_i,\nu,\alpha_j,\pi_j$ 当作模型结论。
2. 由于 (W236) 中的 $\chi_i$ 可以在 $[0,1]$ 内任意取值，任何以“$\mu$ 的归一化”为理由把 $\chi_i$ 直接等同于某个既定量（如 $1/2$、$B_i/P_i$ 或候选数倒数）的做法都缺少规则依据；除非明确说明新增了何种规则约定。
3. 本节不把任何具体 $\mu$ 选值当作模型结论，也不把概率分布族当作缺口；所有公式对任意允许 $\mu$ 成立。本节不给出相变结论，不闭合 W20、$\mathrm{C}_{②}$、$\mathrm{DD}_5$，不建立两方案统一桥，不改主模型缺口状态。


### [构造] 3.35 成功入环、删点吸收与等待的联合停时分解（构造）

§3.30 与 §3.32 分别给出成功回边停时和删点吸收的单个表达式。本小节把二者与“尚未发生任何终止”的剩余路径放进同一路径分解，并修正一个易混淆点：首次成功概率中必须保留路径指示 $J_{m-1}$，不能把“尚未成功”直接替换为条件概率 $(1-h_r)$ 的乘积，因为后续 $h_{r+1}$ 可以依赖第 $r$ 步的随机结果。全节对任意允许的 $\mu$ 与任意随机历史成立，不假定旧图冻结或条件独立。

承接 §3.30–§3.32：令 $\mathcal F_m$ 为第 $m$ 次自身事件结束后的全部历史；$S_m$ 为第 $m$ 次事件前存活指示（$S_0=1$）；$I_m^\mathrm{succ}$ 为第 $m$ 次事件实际成功发出闭合旧闭环回边的指示，若 $S_m=0$ 或 $B_\star^{(m)}<0$ 则约定 $I_m^\mathrm{succ}=0$；并定义
$$
J_0:=1,\qquad J_m:=J_{m-1}(1-I_m^\mathrm{succ})=\prod_{r=1}^{m}(1-I_r^\mathrm{succ}),
$$
即 $J_m=1$ 表示到第 $m$ 次事件为止尚未成功入环。给定 $\mathcal F_{m-1}$，$S_m$ 与 $J_{m-1}$ 均为已知指示，且由 §3.30 的条件概率定义
$$
\mathbb E\!\left[I_m^\mathrm{succ}\mid\mathcal F_{m-1}\right]
=\mathbf 1_{\{S_m=1\}}h_m,
\tag{W239a}
$$
其中 $h_m$ 只依赖步前状态（含旧图 $G^{[m]}$ 与目标分布 $\mu$）；当 $S_m=0$ 时约定 $h_m=0$。注意 $h_m$ 不是确定性常数，且 $J_{m-1}$ 与 $h_m$ 一般相关。

定义 $\tau_\mathrm{back}^\mathrm{succ}:=\inf\{m\ge1:I_m^\mathrm{succ}=1\}$。由 $S_mJ_{m-1}\in\mathcal F_{m-1}$ 与塔性质得首次成功回边停时的精确路径质量
$$
\Pr(\tau_\mathrm{back}^\mathrm{succ}=m)
=\mathbb E\!\left[S_m\,J_{m-1}\,h_m\right].
\tag{W239}
$$
这正是对 (W219) 的规范写法：若把 $J_{m-1}$ 替换成 $\prod_{r=1}^{m-1}(1-h_r)$，一般不等价，因为 $\prod(1-h_r)$ 是在每步用条件概率替代实际路径指示，而 $h_r$ 与后续结果相关；只有 $h_r$ 全为确定性常数（或额外满足 $h_{r+1}$ 与前面结果条件独立）时才能退化为简单乘积。

令删点停时 $\tau_\mathrm{del}:=\inf\{m\ge1:B_\star^{(m)}<0\}$（$B_\star^{(1)}=0$，故 $\tau_\mathrm{del}\ge2$）。在删点早于任何成功回边的事件上，路径在删点前尚未成功，故
$$
\Pr(\tau_\mathrm{del}=m<\tau_\mathrm{back}^\mathrm{succ})
=\mathbb E\!\left[\mathbf 1_{\{\tau_\mathrm{del}=m\}}\,J_{m-1}\right],
\qquad m\ge2.
\tag{W240}
$$
这里 $\mathbf 1_{\{\tau_\mathrm{del}=m\}}=S_{m-1}\mathbf 1_{\{B_\star^{(m)}<0\}}$，由 §3.32 等价于 $S_{m-1}\mathbf 1_{\{0\le R_\star^{(m,\mathrm{after)}}<E_\star\}}$；该式不需要 $h_m$，因为删点在事件 $m$ 执行之前发生，$I_m^\mathrm{succ}=0$ 自动成立。

对任意有限时域 $m\ge1$，把第 $m$ 次事件结束后、第 $m+1$ 次事件前的删点判定也归入边界，样本路径在下列三类中恰好落入一类：(i) 某步 $r\le m$ 已成功入环；(ii) 在第 $m+1$ 步或以前删点且此前尚未成功；(iii) 到第 $m+1$ 次事件前仍存活（即 $B_\star^{(r)}\ge0$ 对 $r\le m+1$）且尚未成功。由互斥性与可加性得精确恒等式
$$
\sum_{r=1}^{m}\mathbb E\!\left[S_rJ_{r-1}h_r\right]
+\sum_{r=2}^{m+1}\mathbb E\!\left[\mathbf 1_{\{\tau_\mathrm{del}=r\}}J_{r-1}\right]
+\mathbb E\!\left[S_{m+1}J_m\right]=1.
\tag{W241}
$$
这里第三项 $\mathbb E[S_{m+1}J_m]$ 对应“到第 $m+1$ 次事件前尚未删点且前 $m$ 步尚未成功”的剩余概率：$J_m$ 排除前 $m$ 步已成功，$S_{m+1}$ 排除在第 $m+1$ 步前删点；由于 $S_{m+1}=1$ 已严格排除第 $m+1$ 步删点，第二类必须求到 $r=m+1$。该恒等式对任意相关性成立，不要求旧图冻结。

令 $m\to\infty$，利用 $S_{m+1}J_m$ 单调不增与单调收敛定理，得三种互相穷尽的终局概率分解
$$
\Pr(\tau_\mathrm{back}^\mathrm{succ}<\tau_\mathrm{del})
=\sum_{m=1}^{\infty}\mathbb E\!\left[S_mJ_{m-1}h_m\right],
\tag{W242}
$$
$$
\Pr(\tau_\mathrm{del}<\tau_\mathrm{back}^\mathrm{succ})
=\sum_{m=2}^{\infty}\mathbb E\!\left[\mathbf 1_{\{\tau_\mathrm{del}=m\}}J_{m-1}\right],
$$
$$
\Pr(\tau_\mathrm{back}^\mathrm{succ}=\infty,\ \tau_\mathrm{del}=\infty)
=\lim_{m\to\infty}\mathbb E\!\left[S_{m+1}J_m\right],
$$
三者之和为 $1$（允许“永久存活但永不入环”的正概率）。若只关心“曾达到资格”而非实际成功，可由 $\tau_\mathrm{elig}$ 给出资格停时质量；但 $J_m$ 只由实际 $I_m^\mathrm{succ}$ 决定，资格未转化为成功时 $J_m$ 仍为 $1$，故 (W241)–(W242) 的正确分解不能用“资格概率”替换 $h_m$。

**条件性退化（附加假设，不作一般结论）** 若某窗口内旧图完全冻结、余额与目标分布使每步入环条件概率恒为常数 $h\in(0,1)$、且不存在删点，则 $J_m=\prod_{r=1}^m(1-I_r^\mathrm{succ})$ 与独立同分布伯努利成功相容，得 $\Pr(\tau_\mathrm{back}^\mathrm{succ}=m)=h(1-h)^{m-1}$ 的几何退化。该式依赖“常 $h$、无删点、跨步独立”的强附加条件；一般节点弦过程中 $h_m$ 随余额、旧图与 $\mu$ 演化，不能使用该闭式代替 (W239)–(W242)。

#### 3.35.1 边界

1. (W239)–(W242) 是任意允许 $\mu$ 与任意随机路径下的精确停时—路径分解；修正了 W219 的路径指示写法，保留 $J_{m-1}$ 而非条件概率乘积，不假定各步独立、不假定旧图冻结。
2. 本节仍不给出 $\tau_\mathrm{back}^\mathrm{succ}$、$\tau_\mathrm{del}$ 的闭式分布或期望：这些需对联合随机历史求期望；也不把条件性几何退化式当作一般结论。$\mu$ 只作为给定概率分布进入 $h_m$ 与旧图演化，本节不要求其唯一或选值。
3. 不闭合 W20 或 $\mathrm{C}_{②}$，不推出 $\mathrm{DD}_5$ 或任何具体相变情形，不建立两方案统一桥，不改主模型定义、数值与缺口状态。


### [构造] 3.36 跨胞腔边界注入的显式接口：参考缺陷、边界线性化与删点／出生嵌入（构造）

§3.33 的 (W233) 把边界注入 $g_a$ 写成待给项。本小节按“边界映射 $H_a$＋边界前后参考快照”给出 $g_a$ 的显式定义，并指出 (W233) 隐含了边界识别 $J_a=I$；若边界映射的线性化 $J_a\neq I$（例如删点后公共补零坐标的行被截断、出生后新坐标由固定初值写入），必须把 $J_a$ 并入边界一步矩阵，否则会漏掉参考跳变之外的坐标变换项。全节只整理 §3.26–§3.29、§3.33 的接口，不给定参数数值或闭式时长。

设边界位于步 $m_a$，边界前胞腔矩阵为 $M^{(a-1)}$、边界后胞腔矩阵为 $M^{(a)}$。令 $z^-$ 为边界前已嵌入公共空间的参考状态，$z^+$ 为边界后新胞腔的参考状态；边界事件（出生、删点或两者并发）的参考映射记为 $H_a$，使实际状态满足 $y^+=H_a(y^-)$（公共坐标已补零对齐）。写参考缺陷
$$
d_a:=H_a(z^-)-z^+,
\tag{W243}
$$
并以 $J_a:=DH_a(z^-)$ 表示边界映射在参考点的线性化（公共维数补齐；被删坐标的行取零，新生坐标由固定初值写入时对应新坐标列为零行）。对偏差 $x^-:=y^--z^-$，有精确分解
$$
x^+=y^+-z^+=J_a x^-+d_a+R_a(x^-),
\tag{W244}
$$
其中 $R_a(x^-)=H_a(z^-+x^-)-H_a(z^-)-J_a x^-$ 为二阶及高阶余项（一阶线性化取 $R_a=0$）。$d_a$ 是参考快照与边界映射的失配项：若参考轨迹跨边界严格满足 $z^+=H_a(z^-)$，则 $d_a=0$；若边界只换局部参数但状态参考在公共坐标中保持不变，则 $J_a=I$、$d_a=H_a(z^-)-z^+=0$；若参数或快照参考点发生有限跳变而坐标不混合，则 $J_a=I$、$d_a=H_a(z^-)-z^+\neq0$，此时 $d_a$ 就是参考状态的确定性跳变量。$d_a$ 不表示实际状态跳跃——实际状态始终由 $y^+=H_a(y^-)$ 给定——而是线性化偏差围绕哪一条参考轨迹展开所产生的仿射源。

把 (W244) 代入边界步 $m_a$ 后胞腔的一步线性化 $x_{m_a+1}=M^{(a)}x_{m_a}^++M^{(a)}R_a(x_{m_a}^-)+\eta_{m_a}^\mathrm{noise}$，略去二阶余项并记
$$
g_a:=M^{(a)}d_a,
\tag{W245}
$$
得带边界线性化的一步递推
$$
x_{m_a+1}=M^{(a)}J_a x_{m_a}^-+g_a+\eta_{m_a}^\mathrm{noise}.
\tag{W246}
$$
当 $J_a=I$ 时 $x_{m_a+1}=M^{(a)}x_{m_a}^-+g_a+\eta_{m_a}^\mathrm{noise}$，且由 (W231) 立即得到 (W233) 的边界响应项 $\Phi_{N,m_a+1}g_a$；因此在 $J_a=I$ 的情形下，$g_a$ 的显式含义就是“新胞腔矩阵乘以参考缺陷”：$g_a$ 不是任意外源，而是边界映射把参考快照送到新胞腔后的确定性失配经新矩阵一步放大。若 $J_a\neq I$，则 (W233) 的纯注入形式不完整；应把边界步矩阵换为 $\widetilde M^{(a)}:=M^{(a)}J_a$，其余胞腔仍用 $M^{(b)}$，此时
$$
x_N=\Phi^{J}_{N,0}x_0+\sum_{a=1}^{r-1}\Phi^{J}_{N,m_a+1}\,g_a
+\text{噪声传播项},
\tag{W247}
$$
其中 $\Phi^J_{N,0}$ 是把 (W232) 中边界步的 $M^{(a)}$ 替换为 $M^{(a)}J_a$ 后的时间有序乘积，$\Phi^J_{N,m_a+1}$ 同理只使用边界后的矩阵；当全部 $J_a=I$ 时 (W247) 退化为 (W233)。

**三类边界的 $J_a,d_a,g_a$ 口径（由既有接口读出，不新增规则值）**：

1. **纯参数漂移与目标重分配（出生后旧节点参数改变）**：由 §3.26 的 (W198)–(W200) 与 §3.29 的 (W211)–(W213)，旧节点 $(P_i,\mathcal C_i,\mathcal E_i,J_i^{qq},\eta_{j\to i})$ 的增量 $\delta P_i,\delta\mathcal C_i,\delta\mathcal E_i,\delta J_i^{qq},\delta\eta_{j\to i}$ 决定 $M^{(a)}$ 与 $M^{(a-1)}$ 的差以及新参考快照 $z^+$；在公共坐标不混合、仅数值参考点改变的截面上 $J_a=I$，$d_a=H_a(z^-)-z^+$。具体数值仍由 §3.29 的 $\alpha_j,\Delta_{j\to i}$（以及允许的 $\mu$）与 §3.27 的新节点初值给定，本文不代入具体 $\mu$ 或数值。
2. **删点 R1（坐标保留但失活）**：按 R1 被删节点在公共补零空间中保留坐标、其后演化置零，故 $J_a$ 在删除坐标对应行取零、其余坐标取恒等，$d_a$ 的删除坐标为参考状态置零后的差。该嵌入使不同胞腔维数可以统一写在 (W246)–(W247) 中，不把删点解释为波坍缩或额外动力学；删除时刻仍由 §3.32 的 $0\le R_\star^\mathrm{after}<E_\star$ 条件给定。
3. **新生首步（新坐标写入固定初值）**：由 §3.27 的 (W201)–(W203)，新生节点的 $F_\star,E_\star,P_\star,q_\star^{(0)},J_\star^{qq,0}$ 与 $d_\star^0$ 是规则值，故新坐标在出生参考快照 $z^+$ 中直接写入这些初值。按模型，实际新生状态与参考初值取同一规则值，故新生坐标上的偏差 $x^+_\mathrm{new}=0$；边界映射 $H_a$ 在参考点已包含该初值写入时，$J_a$ 对新坐标取零行（其扰动初值为零），且 $d_a$ 在新坐标上的分量为零，$g_a$ 的新坐标分量由 $M^{(a)}$ 的对应列作用在旧坐标缺陷 $d_{a,\mathrm{old}}$ 上产生。若旧节点因候选集扩张发生参数或参考快照改变，则 $g_a$ 的旧坐标分量仍按 (W243)–(W245) 由 $d_{a,\mathrm{old}}$ 给出。因此“首步 $x=0$、秩一反馈为零”(W203) 与“边界参考缺陷可非零”是不同层面的陈述：前者说新节点的偏差初值为零，后者说旧块参考跳变经边界后矩阵仍在偏差方程中留下确定性源项；两者都不新增参数规则。

#### 3.36.1 边界

1. (W243)–(W247) 给出 $g_a$ 与 $J_a$ 的显式定义及修正传播公式，对任意允许 $\mu$、任意分段时长和任意边界类型成立；当 $J_a=I$ 且参考跨边界严格匹配 $d_a=0$ 时，$g_a=0$ 并退回 §3.33 的无注入情形。
2. 仍不给出各 $M^{(a)}$ 的实际数值、各胞腔时长的闭式分布、参考缺陷 $d_a$ 的规则数值表或删点—图变联合律；这些需由后续闭合 W20 的步骤给出。本节不闭合 W20 或 $\mathrm{C}_{②}$，不推出 $\mathrm{DD}_5$ 或任何具体相变情形。
3. 本节不把窗口有效核或边界注入称为第二个记忆核，不建立两方案统一桥，不改主模型定义、数值和缺口状态。


### [条件命题] 3.37 $\mathrm{C}_{②}$ 闭合审计：条件接口清单与未闭合项（审计结论 W248）

本节不新增动力学规则，只按既有 $\mathrm{C}_{②}$ 口径（②扩大化要求新核 $(B',S')$ 与图／节点演化的动力学生成，不能以入环定义、拓扑见证或局部谱代替）对 §3.24–§3.36 已落盘接口逐项审计。审计结论写为
$$
\text{在当前已落盘规则与接口下，}\ \mathrm{C}_{②}\text{ 未闭合（只到条件接口层），缺口集 }\mathcal G_{②}\neq\varnothing .
\tag{W248}
$$
具体而言，**审计结论 (W248)：按当前已落盘规则与接口，不能宣布 $\mathrm{C}_{②}$ 闭合；现有成果停在“同一闭环记忆核的条件性块代数＋精确事件路径分解＋条件性时间拼接”层，距离完整 ② 动力学还缺规则层数值生成和联合分布。** 该结论只否定“已闭合”的宣称，不声称 $\mathrm{C}_{②}$ 为假，也不改变任何既有定义或缺口状态。

| 闭合所需环节 | 已落盘内容 | 未闭合缺口 | 能否单独构成 $\mathrm{C}_{②}$ |
|:---|:---|:---|:---|
| ① 入环事件与拓扑增广 | W205 有向 SCC 见证；W206–W209 第二事件步门槛与条件概率；W216–W221 一般余额与停时；W239–W242 联合停时路径分解 | 首次成功／删点时间的闭式分布或期望；$B_\star^{(m)},G^{[m]},h_m$ 联合分布；$\mu$ 仅作为允许分布族，不能反向定值 | 否；事件存在或路径分解不等于新核生成 |
| ② 新节点首步与旧块参数跳变 | W201–W203 新节点首步初值与 $x=0$ 秩一反馈障碍；W198–W200 旧块漂移两阶段块代数；W211–W215 目标概率重分配守恒分解；W235–W238 $\mu$ 概率族与可行域 | 出生／入环时刻各参数增量的规则取值（或对任意允许 $\mu,\alpha,\Delta$ 的统一生成式）；旧块参数如何由局部规则闭合生成 | 否；已知增量下的块代数是条件恒等式 |
| ③ 新核块的局域识别 | W193–W197 扩张后同步平滑胞腔一阶识别与秩一反馈 | 只在一阶平滑胞腔快照成立，不覆盖跨阈值、支撑跳变、删点或非线性响应；旧核分型不决定新核分型 | 否；单快照条件接口 |
| ④ 跨胞腔时间拼接与边界注入 | W230–W234 时间有序传播子与窗口有效核；W243–W247 边界缺陷、$J_a$ 修正与 $g_a=M^{(a)}d_a$ | 各胞腔实际矩阵 $M^{(a)}$、胞腔时长分布、参考缺陷 $d_a$ 规则值；删点—图变联合律 | 否；传播恒等式需输入实际分段数据 |
| ⑤ 新核完整动力学生成 | 上述接口给出“给定参数后如何拼”的精确骨架 | 把实际 $M^{(a)}$、$J_a$、$g_a$ 代入同一闭环反馈并生成新核随同步时间步的完整演化；非线性／跨阈值拓扑变化 | 否；这是 $\mathrm{C}_{②}$ 的核心，当前仍缺 |

由表可见，五环节中没有任何一项可以由“定义”“局部谱”“窗口有效核”或“入环存在”单独代替；其中⑤依赖②④的规则取值与①的联合分布，故即使接口链完整，也不能把条件性骨架当已证动力学。故 W20 未闭合，$\mathrm{C}_{②}$ 未闭合，$\mathrm{DD}_5$ 与任何具体相变情形均不由此推出。后续推进应优先补①的联合律／闭式等待边界与②④的规则生成，而不是提前宣布相变。

**[GAP] 最小补充任务（$\mathrm{C}_{②}$）**：在给定允许的 $\mu$ 与状态相关核下，给出 $(B_\star^{(m)},G^{[m]},h_m)$ 的联合分布或可求和界，并把 §3.58–§3.61 的显式块元代入同一同步路径，生成 $\mathrm{C}_{②}$ 所要求的新核完整时间演化；在此之前只保留条件接口，不写成已闭合。

### [条件命题] 3.38 ③平均化在新核上的条件重判（I）：全局偏差收缩与平均化域覆盖

§3.24–§3.37 给出的是②扩大化后新核的块代数、事件路径与边界传播接口；它们不等于③平均化。本小节按“**在扩大化后的新核上重判，不沿用旧核 $C_1$ 代替③**”的要求，给出新核全局偏差收缩与覆盖的精确矩阵条件。全节只使用 §3.13、§3.19–§3.23 的同一同步一步线性化框架与标准矩阵分析，不新增节点弦规则或数值；结论全部以新核矩阵及其分块为条件。

**设定。** 固定一次实际入环扩大化后的节点集 $V'=V\cup V_\mathrm{new}$（$|V'|=N'$），并在某个同步平滑胞腔内取其线性化新核一步矩阵 $M_{C'}$（$N'\times N'$；若考察连续生成元则把下文 $M_{C'}$ 换为相应生成元 $\mathscr L_{C'}$，把 $\rho<1$ 换为谱横坐标 $<0$）。定义全局均值投影与零均值偏差投影
$$
\Pi':=\frac1{N'}\mathbf 1\mathbf 1^{\mathsf T},\qquad
\Pi'_\perp:=I_{N'}-\Pi',
\qquad
A'_\perp:=\Pi'_\perp M_{C'}\Pi'_\perp .
\tag{W249a}
$$
记 $\rho'_\perp:=\rho(A'_\perp)$ 为偏差子空间谱半径。则有精确等价：
$$
\boxed{\ \exists C>0,\ \gamma>0:\ \|(A'_\perp)^n\|\le C e^{-\gamma n}\ (\forall n\ge0)\iff \rho'_\perp<1\ }.
\tag{W249}
$$
即新核上的全局偏差包络指数衰减当且仅当扩大化后零均值偏差子空间上的有效矩阵谱半径严格小于 $1$；此时可取任意 $\gamma<-\log\rho'_\perp$。该式对任意有限维 $M_{C'}$ 成立，不要求对称、可逆或各节点独立；若 $\rho'_\perp\ge1$，则不存在这样的全局包络衰减常数，不能仅凭旧核偏差谱隙或局部块稳定宣布③成立。注意 $M_{C'}$ 与旧核 $M_C$ 的块关系仍受 §3.24–§3.26 的条件限制；本节不把 $\rho'_\perp<1$ 当作已由入环自动推出。

**平均化域覆盖条件（W250）。** 仅要求某个局部偏差子块稳定还不够：若反馈图在扩大化后仍不连通（例如旧闭环与新生块之间只有单向无回程，或存在不再受反馈作用的孤立分量），每个闭合强连通分量可保留独立均值，节点间差不必趋同。对 §2.2 的对称正实拉普拉斯耦合类（反馈图 $G'$ 的环族 Laplacian $L_{\mathcal C'}$），全局平均化域的精确连通条件是
$$
\lambda_2(L_{\mathcal C'})>0,
\tag{W250}
$$
其中 $\lambda_2$ 为第二小特征值（代数连通度）。在对称拉普拉斯扩散 $\dot z=-L_{\mathcal C'}z$ 下，零均值子空间谱隙即 $\lambda_2(L_{\mathcal C'})$：$\lambda_2>0$ 当且仅当反馈图连通且每个连通分量内所有节点均被反馈边覆盖，此时偏差以速率 $\lambda_2$ 指数衰减并收敛到唯一全局均值；若 $\lambda_2=0$，至少有一个分量均值守恒，节点间差不能在全域消失。对一般非对称 $M_{C'}$，对应判据为：$M_{C'}$ 在零均值子空间上不可约且 $\rho'_\perp<1$（等价于相应投影块不存在模为 $1$ 的守恒分量均值）；$\lambda_2(L_{\mathcal C'})>0$ 只是对称正实类的可检验充分且必要覆盖形式。特别地，(W205) 的有向 SCC 入环见证只保证存在有向闭环，不保证 $\lambda_2(L_{\mathcal C'})>0$ 或 $\rho'_\perp<1$；有向入环不能自动覆盖全部旧分量或对全部偏差模态产生收缩。

**局部包络 vs 全局完成（W251）。** 由 (W249)–(W250)，旧核稳定只给出局部块谱信息；新核全局③的“差异拉向统一平均”至少同时要求覆盖、收缩与持续外源受控，即
$$
\text{对称正实类全局平均化完成（无持续外源时）}
\iff \lambda_2(L_{\mathcal C'})>0\ \wedge\ \rho'_\perp<1\ \wedge\ Q'_\perp=0,
\tag{W251}
$$
一般非对称情形把第一项换为零均值子空间不可约。三者缺一不能宣布全局平均化完成：有覆盖无收缩时差异沿模态驻留或放大；有收缩无覆盖时各分量保留各自均值，只发生分量内平均；即便两者都有，持续噪声 $Q'_\perp\neq0$ 也给出非零残差底而不收敛到零（见 §3.39 (W255)）。

#### 3.38.1 边界

1. (W249)–(W251) 是任意有限维新核矩阵下的精确线性代数判据，不假定 $M_{C'}$ 对称、可逆、节点独立或旧图冻结；节点弦规则未给 $M_{C'}$ 的实际数值，故它们仍是条件判据而非③已闭合的证明。
2. 不沿用旧核 $C_1$、旧核 A/B/C 分型或旧核偏差谱隙替代③；新核须重新计算 $\rho'_\perp$ 与覆盖条件。也不把有向 SCC 入环见证当作覆盖或收缩。
3. 不闭合 W20、$\mathrm{C}_{②}$ 或 $\mathrm{C}_{③}$，不推出 $\mathrm{DD}_5$ 或具体相变情形；不建立两方案统一桥，不改主模型定义、数值与缺口状态。

### [条件命题] 3.39 ③平均化在新核上的条件重判（II）：平均量漂移、方差跳变与残差底

§3.38 处理全局偏差收缩与覆盖，本节处理“平均到同一极限之后共同水平怎么走”和“旧集已平均是否等于全局平均完成”两个易混问题。所用公式均为 §2.1 方差跳变恒等式与 §3.19–§3.23 协方差递推的同一闭环框架在新核上的直接代入，不新增规则。

**（1）扩大集上的平均量漂移（W252）。** 固定扩大后的节点集 $V'$ 与一组正权 $D_i'>0$（在节点弦平均量读数中取 $D_i'$ 为相应付出权重；若未指定具体平均量则 $D_i'$ 只是抽象正权），令 $D'=\sum_{i\in V'}D_i'$、$w_i'=D_i'/D'$，定义 $\bar X':=\sum_iw_i'X_i$。若在一个无删点、无再出生的固定 $V'$ 窗口中每节点一步增量为 $\Delta X_i^{(n)}$，则精确望远镜恒等式为
$$
\bar X_L'-\bar X_0'
=\sum_{n=0}^{L-1}\sum_{i\in V'}w_i'\,\Delta X_i^{(n)}.
\tag{W252}
$$
因此在该固定 $V'$ 窗口上，平均量下降当且仅当上式右端严格小于零；逐事件分子全负是其充分条件。将此式用到扩大化后的新集时必须把 $V_\mathrm{new}$ 的节点及相应权重 $D_i'$ 计入：旧集平均 $\bar X_V$ 与扩大集平均 $\bar X_{V'}$ 一般相差
$$
\bar X_{V'}-\bar X_V
=\frac{N}{N'}\bigl(\bar X_\mathrm{new}-\bar X_V\bigr),
\tag{W253}
$$
故即使旧集 $\bar X_V$ 持续下降，加入均值较高的新批次后扩大集共同水平可以上升；反之加入均值较低的新批次可使其下降。平均水平的正负走向不能由“旧集平均量下降”或“入环扩大化抵抗效果”直接推出，也不能拿旧集 $C_1$ 平均模读数当新集读数；须在新集 $V'$ 上按 (W252) 重新核对每步加权增量。

**（2）方差跳变与“旧集已平均 ≠ 全局平均完成”（W254）。** 设扩大前旧集 $V$（$N\ge2$）的 $1/(N-1)$ 归一方差为 $v_N$，新批次 $\Delta V$（$\Delta N\ge1$）内部方差为 $\tilde v_\Delta$（$1/\Delta N$ 归一），新批均值与旧均值之差为 $\delta_\mu:=\bar X_{\Delta V}-\bar X_V$，并记
$$
\mathcal V_\mathrm{in}:=\tilde v_\Delta+\frac{N}{N+\Delta N}\,\delta_\mu^2.
$$
由 §2.1 的平方和组内—组间正交分解（本处只在新核扩大集上复述并定位），扩大后 $N'=N+\Delta N$ 的方差满足精确恒等式
$$
v_{N'}-v_N
=\frac{\Delta N}{N'-1}\bigl(\mathcal V_\mathrm{in}-v_N\bigr),
\qquad
\operatorname{sgn}(v_{N'}-v_N)=\operatorname{sgn}(\mathcal V_\mathrm{in}-v_N).
\tag{W254}
$$
该式揭示两点。第一，即使旧集内部偏差按 (W249) 完全衰减（$v_N\to0$），若新批次内部方差 $\tilde v_\Delta>0$ 或新旧均值差 $\delta_\mu\neq0$，扩大后全局方差仍可严格为正，不能把旧集包络衰减读作全局平均化完成。第二，新节点的 $X$ 按理论定义不要求入环前已平均化，故 $\mathcal V_\mathrm{in}$ 可非零；③的全局完成须待新批次也被同一新核反馈覆盖并按 (W249)–(W250) 衰减，此时 $v_{N'}$ 才随偏差收缩趋于零（在无持续外源时）。这给出“局部包络衰减”与“全局平均化完成”的精确判据差别。

**（3）持续噪声下的残差底（W255）。** 沿用 §3.19–§3.20 的线性化读出框架，把零均值偏差子空间上的新核一步矩阵记为 $A'_\perp$（在公共补零坐标中作用；若有新坐标则投影后再限制），一步偏差噪声联合协方差为 $Q'_\perp\succeq0$。若 $\rho'_\perp<1$，离散 Lyapunov 方程
$$
C'_\infty=A'_\perp C'_\infty (A'_\perp)^{\mathsf T}+Q'_\perp
\tag{W255}
$$
有唯一半正定解 $C'_\infty=\sum_{n=0}^\infty (A'_\perp)^n Q'_\perp((A'_\perp)^{\mathsf T})^n$。若 $Q'_\perp=0$，则 $C'_\infty=0$，偏差仅由初值决定并指数衰减到全局均值；若 $Q'_\perp\neq0$ 且其在零均值子空间上可观，则 $C'_\infty\neq0$，系统收敛到非零残差底而非零偏差。因此“全局平均化完成”在持续浴／过程噪声不为零时只能读作收敛到稳态残差底，不能声称节点属性严格相等；是否 $Q'_\perp=0$ 属于规则层与涨落模型输入，本文不擅自设定。

#### 3.39.1 边界与 $\mathrm{C}_{③}$ 状态

1. (W252)–(W255) 是标准账目／方差／协方差恒等式在新核扩大集上的条件应用；不指定节点弦具体 $D_i'$、$\bar X$ 或 $Q'_\perp$ 数值，不推出平均量上升或下降的具体方向。
2. 本节仍不给出新核 $M_{C'}$、$A'_\perp$、$L_{\mathcal C'}$ 的规则值，故 $\rho'_\perp<1$、$\lambda_2>0$、$Q'_\perp$ 是否为非零残差底均只能逐情形检验。**$\mathrm{C}_{③}$ 未闭合**：本节的 (W249)–(W255) 只给出③在任意给定新核参数下的精确条件判据与局部／全局区分，不能由入环扩大化、旧核 $C_1$、旧核分型或局部包络衰减直接宣布③完成。
3. 不闭合 W20、$\mathrm{C}_{②}$ 或 $\mathrm{C}_{③}$，不推出 $\mathrm{C}_{④}$、$\mathrm{C}_{⑤}$、$\mathrm{DD}_5$ 或任何具体相变情形；不建立两方案统一桥，不改主模型定义、数值与缺口状态。


### [条件命题] 3.40 ④危机化的条件重判（I）：差异增长率与扩大失效的精确分解

④危机化的通用定义是“扩大失效且 $g_X<0$”。本节不把 $g_X<0$ 单列、单步余额转负、某个核分型或旧核 $C_1$ 当成④，而是在 §3.38–§3.39 的新核框架上把 $g_X$ 与扩大事件分别写成可核对的精确量，再在 §3.41 给出④的条件判据与反例。全节对任意给定新核矩阵 $A'_\perp$、噪声协方差 $Q'_\perp$ 与扩大事件指示成立，不虚拟规则数值。

**（1）固定节点集一步的差异增长率恒等式（W256）。** 固定扩大后的节点集 $V'$（$N'=|V'|\ge2$，无删点、无再出生），在零均值偏差子空间上令 $C_n\succeq0$ 为第 $n$ 步的偏差二阶矩矩阵（确定性轨线时 $C_n=z_nz_n^{\mathsf T}$；随机轨线时取相应协方差），$A:=A'_\perp$，$Q:=Q'_\perp$。一步更新为
$$
C_{n+1}=A C_n A^{\mathsf T}+Q .
\tag{W255'}
$$
记 $v_n:=\operatorname{tr}(C_n)/(N'-1)$ 为 $1/(N'-1)$ 归一方差读数（与 §2.1 一致），则方差一步增量为
$$
v_{n+1}-v_n
=\frac{1}{N'-1}\Bigl[\operatorname{tr}\!\bigl((A^{\mathsf T}A-I)C_n\bigr)+\operatorname{tr}Q\Bigr].
\tag{W256}
$$
该式是精确恒等式，不要求 $A$ 对称、可逆或正态。由此得精确符号判据：
$$
g_X<0\ \text{（一步版本）}\iff
\operatorname{tr}\!\bigl((A^{\mathsf T}A-I)C_n\bigr)+\operatorname{tr}Q<0.
\tag{W257}
$$
特别地：若 $Q=0$ 且 $A$ 为一致收缩（$\|A\|_2<1$），则 $A^{\mathsf T}A-I\prec0$，对任意 $C_n\ne0$ 有严格负增量；但仅 $\rho(A)<1$ 不够——非正规矩阵可以有 $\rho(A)<1$ 而某一步 $\operatorname{tr}((A^{\mathsf T}A-I)C_n)>0$（见 §3.41 反例）。若 $Q\neq0$，正噪声项可抵消甚至压过收缩项，使 $g_X\ge0$。

**（2）扩大事件的精确定义与“扩大失效”（W258）。** 按定义 29 与 §3.20 的口径，记第 $n$ 步发生**有效扩大**的指示为
$$
\mathcal E_n:=1\{\text{第 }n\text{ 步有新节点／新边进入既有闭环反馈，且 }L' \text{ 在慢偏差子空间上的限制相对旧 }L\text{ 严格改变}\}.
\tag{W258a}
$$
只树状增殖、只增加孤立节点、只增加不形成新闭环的边，均使 $\mathcal E_n=0$；仅存在无向环增广 $\beta_1$ 增加也不够（须 §3.27 (W205) 有向 SCC 见证及对慢偏差子空间限制严格改变）。对窗口 $\mathcal W=\{0,\dots,L-1\}$，定义
$$
\text{窗口内扩大失效}\iff \mathcal E_n=0\quad(\forall n\in\mathcal W),
\tag{W258}
$$
并把“长期／持续扩大失效”另记为：存在 $N_0$ 使 $\mathcal E_n=0$ 对所有 $n\ge N_0$，且此时刻后规则层不存在可形成新闭环的剩余候选（即扩大容量为空或有效入环概率恒零）。有限窗口内 $\mathcal E_n=0$ 只称“窗口内未发生有效扩大”，不自动等于长期扩大容量耗尽；后者需要规则层的可扩大性判据，本文不虚构。未发生有效扩大时，新节点批次不会引入新的闭环反馈抵抗项，平均化只由既有 $A'_\perp$ 作用。

**（3）扩大跳变与平均漂移的先后分解（W259）。** 在扩大事件发生的边界步，由 §2.1 的方差跳变恒等式 (W254)（对 $N'=N+\Delta N$）有精确瞬时跳变
$$
\Delta v^\mathrm{exp}
=\frac{\Delta N}{N'-1}\bigl(\mathcal V_\mathrm{in}-v_N\bigr),
\qquad
\mathcal V_\mathrm{in}=\tilde v_\Delta+\frac{N}{N'}\delta_\mu^2 .
\tag{W259}
$$
该步的总方差变化等于“若未加入新批次的平均／噪声步变化”与“批次加入的精确跳变”之和，但两项的参考集不同（$N$ 与 $N'$），故不能简单用同一个 $A'_\perp$ 把两项相加；正确顺序是：先在旧集 $V$ 上用旧一步核计算到边界前，再在边界按 (W259) 跳变到 $V'$，之后在 $V'$ 上用新核 $A'_\perp$ 按 (W256) 演化。这个顺序分解给出“扩大抵抗平均化”的精确读数：即使旧集内 $v$ 下降，若 $\mathcal V_\mathrm{in}>v_N$，加入批次瞬时可使 $v$ 上升，扩大项对 $g_X<0$ 形成抵抗；反之若 $\mathcal V_\mathrm{in}<v_N$，该次扩大本身也降低方差，不能把一切扩大都说成必然抵抗。抵抗效果按理论定义是入环对旧核平均化率的定性效果，其大小与是否转正属额外维度，不由 (W259) 单独断言。

### [条件命题] 3.41 ④危机化的条件判据、反例与未闭合边界

**（1）窗口式④条件判据（W260）。** 设在窗口 $\mathcal W=\{0,\dots,L-1\}$ 内既无 R1 删点、也无节点集改变（固定 $V'$），且窗口内未发生有效扩大 (W258)，偏差协方差按 (W255') 演化。由 (W256) 望远镜求和得精确窗口增量
$$
v_L-v_0
=\frac{1}{N'-1}\sum_{n=0}^{L-1}
\Bigl[\operatorname{tr}\!\bigl((A^{\mathsf T}A-I)C_n\bigr)+\operatorname{tr}Q\Bigr].
\tag{W260}
$$
因此在该窗口上，④的“$g_X<0$”分量成立当且仅当上式右端严格小于零；若再满足窗口内扩大失效 (W258)，则该窗口上满足④的**条件性窗口判据**：
$$
\boxed{\ \mathcal E_n=0\ (\forall n\in\mathcal W)\quad\text{且}\quad v_L-v_0<0\ }.
\tag{W261}
$$
注意这是“窗口式”判据：它不自动升级为完整④，因为 (i) 有限窗口内无扩大不等于长期扩大容量耗尽；(ii) 未给出 $A'_\perp,C_0,Q$ 的规则值及窗口长度分布；(iii) 未覆盖非线性、跨阈值、删点与再出生；(iv) $g_X<0$ 只在窗口平均或窗口总量意义成立，不是逐步严格负。完整 $\mathrm{C}_{④}$ 需在 $L\to\infty$ 或规则层给出的长期窗口上验证，当前未闭合。

**（2）两个必要的独立反例（W262）。** 反例 A 由 (W259) 的正向扩大跳变构造：旧集内平均化使方差先下降，窗口内若发生一次有效扩大带来足够大的正跳变，仍可令窗口净增量 $v_L-v_0<0$ 而 $\mathcal E_\mathrm{exp}=1\ne0$。反例 B 由 (W256)–(W257) 构造：在固定集 $\mathcal E_n=0$ 与 $Q=0$ 下，非正规矩阵 $A$ 可满足 $\rho(A)<1$ 而对某 $C_n\succeq0$ 有 $\operatorname{tr}((A^{\mathsf T}A-I)C_n)>0$；$Q\ne0$ 且 $\operatorname{tr}Q>0$ 时噪声项也可使增量非负。两组精确参数、矩阵与数值核验移至 §9.1.6，正文只使用其符号结论：不能用 $g_X<0$ 单独宣布④，也不能用扩大失效或 $\rho(A)<1$ 替代 $g_X<0$ 的核对。

两反例合写为：存在路径使 $g_X<0$ 而 $\mathcal E=1$，亦存在路径使 $\mathcal E=0$ 而 $g_X>0$，故两分量不能互相推出：
$$
\exists\,\text{路径}:\ (g_X<0,\ \mathcal E=1\Rightarrow\neg④),\qquad
\exists\,\text{路径}:\ (\mathcal E=0,\ g_X>0\Rightarrow\neg④).
\tag{W262}
$$

**（3）$\mathrm{C}_{④}$ 状态与边界。** (W256)–(W262) 只是给定 $A'_\perp,Q'_\perp,\mathcal E_n$ 后对④两个分量的精确条件判据与反例；它们不给出 $A'_\perp$、$Q'_\perp$、有效扩大事件 $\mathcal E_n$ 与长期扩大容量的规则生成，不把窗口式判据推广为对所有轨迹成立，也不由 $C_1$、核分型、单步余额转负或平均量下降推出④。故 **$\mathrm{C}_{④}$ 未闭合**，不推出 $\mathrm{C}_{⑤}$、$\mathrm{DD}_5$ 或任何具体相变情形；不建立两方案统一桥，不改主模型定义、数值与缺口状态。


### [条件命题] 3.42 ⑤新形式 $F$ 的槽位审计与条件性形式判据

本节只处理 $\mathrm{C}_{⑤}$ 的槽位口径（“以新形式重建差异源，系统取形式 $F$”），不虚构任何节点弦规则未给出的 $F$ 具体内容。先核对现行规则是否给出 $F$ 的构造：§1–§3.41 与《数学完整构造》的节点弦规则只给出节点参数、三操作事件、连接／增殖／删点、闭环记忆核与差异动力学各接口；**没有一条规则给出危机化后新形式 $F$ 的状态空间、生成元、吸引子或形式跃迁映射**。因此本节只能给出形式层的条件判据（必要结构与判定逻辑），并明确 $\mathrm{C}_{⑤}$ 未闭合；不得把任何核分型、谱分支或 ④ 之后的新参数自动称为 $F$。

**（1）形式槽位的形式化（W263）。** 对一条已进入④危机化窗口的合法路径，记其当前动力学为 $T$、状态空间为 $\mathcal X$、旧形式在危机阶段的不变集或极限行为集合为 $\mathcal A_0\subseteq\mathcal X$（$\mathcal A_0$ 可以为旧闭环的吸引集、吸收态或其上持续轨迹集合；不预设它存在唯一吸引子）。称系统取**新形式** $F$，若在某个扩展或重构的状态空间 $\mathcal X_F$（允许含新节点类型、新关系或新读出坐标）上给定：
$$
F:=(\mathcal X_F,\ T_F,\ \iota_F,\ \mathcal A_F,\ D_F),
\tag{W263}
$$
其中 $T_F$ 为 $F$ 的形式动力学（映射、半流或事件算子），$\iota_F:\mathcal X\to\mathcal X_F$ 为旧状态嵌入或保留接口，$\mathcal A_F\subseteq\mathcal X_F$ 为非空不变类（$T_F\mathcal A_F\subseteq\mathcal A_F$；离散情形允许周期不变类），$D_F$ 为 $F$ 上的差异源或差异读出泛函。此条只是把“新形式”写成可审计对象：没有 $T_F$、$\iota_F$、$\mathcal A_F$ 与 $D_F$ 的规则定义，就不存在可宣布的 $F$。

**（2）新奇性—保留性必要条件（W264）。** 新形式 $F$ 相对旧形式不是简单重复、也不是单纯抹除，须同时满足两条形式必要条件：
$$
\text{（新奇）}\quad \mathcal A_F\not\subseteq\iota_F(\mathcal A_0)
\quad\text{或}\quad T_F|_{\mathcal A_F}\not\cong T|_{\mathcal A_0},
\tag{W264a}
$$
$$
\text{（扬弃保留）}\quad \Pi_\mathrm{old}(\mathcal A_F)\neq\varnothing,
\tag{W264b}
$$
其中 $\Pi_\mathrm{old}$ 为 $F$ 到旧结构可观测量的保留投影（可理解为 $F$ 中仍保留的旧节点关系、账目或守恒读出的子代数）。若 $\mathcal A_F\subseteq\iota_F(\mathcal A_0)$ 且 $T_F$ 与 $T$ 在 $\mathcal A_0$ 上共轭，则只是旧形式的同一实现，不构成新形式；若 $\Pi_\mathrm{old}(\mathcal A_F)=\varnothing$，则旧结构全部被抹掉，不是“扬弃保留”意义上的 $F$，而是单纯吸收／清除。两条合记为
$$
\mathrm{Cond}^\mathrm{nec}_F:=\text{(W264a)}\wedge\text{(W264b)}.
\tag{W264}
$$
两条都只是必要条件，不是 $\mathrm{C}_{⑤}$ 的充分条件；具体什么才算保留与创新仍须规则层给出。

**（3）差异源重建的形式条件（W265）。** 按理论口径，$F$ 须“以新形式重建差异源”。形式化为：存在非负差异泛函 $D_F\ge0$ 与 $F$ 的不变类 $\mathcal A_F$，使 $D_F$ 在 $\mathcal A_F$ 上不恒为零，且沿 $T_F$ 不单调归零，即
$$
\exists x\in\mathcal A_F:\quad D_F(x)>0,
\qquad\text{且}\qquad
\liminf_{n\to\infty}\frac1n\sum_{k=0}^{n-1}D_F(T_F^k x)>0
\tag{W265}
$$
（连续时间把平均换为时间平均；若 $D_F$ 取方差型读数，则对应“新形式下差异不被平均化完全抹平”）。若所有 $x\in\mathcal A_F$ 上 $D_F(T_F^k x)\to0$，则 $F$ 只是更彻底的均一化／坍缩，不是重建差异源；若 $D_F>0$ 但仅由外置噪声维持，须区分内生差异源与外置涨落，本文不把外置噪声当作 $F$ 的内生差异源。该条同样只是形式判据：$D_F$ 的具体定义须由规则层指定，不能拿旧方差读数或 ④ 的负 $g_X$ 直接充当 $F$ 的差异源。

**（4）$\mathrm{C}_{⑤}$ 的当前状态（W266）。** 由于现行节点弦规则未给出 $\mathcal X_F,T_F,\iota_F,\mathcal A_F,D_F$ 的任何具体实现，亦未给出从危机状态到 $\mathcal X_F$ 的转移映射，故 (W263)–(W265) 只能作为“若某规则层构造给出满足这些条件的 $F$，则可核对 $\mathrm{C}_{⑤}$”的条件性槽位判据：
$$
\boxed{\ \text{若规则层给出 }F\text{ 的实现并满足 (W264)–(W265)，则 }\mathrm{C}_{⑤}\text{ 成立；当前规则层未给出该实现，}\mathrm{C}_{⑤}\text{ 未闭合。}\ }
\tag{W266}
$$
特别地，以下均不能构成 $\mathrm{C}_{⑤}$：旧核/新核的 A/B/C 分型、记忆核谱根、$g_X<0$ 的窗口、节点数无限增长、平均化完成、旧基态回到某个稳定核或任何局部谱工具。$\mathrm{C}_{⑤}$ 未闭合即完整五步链未闭合，故不得宣称相变已证或完整理论完成。

#### 3.42.1 边界

1. (W263)–(W266) 是形式槽位判据，不新增节点弦规则、不规定 $F$ 的具体物理内容或数学形式，也不把形式判据冒充已实现的 $\mathrm{C}_{⑤}$。
2. 不闭合并推 W20 或 $\mathrm{C}_{②}$–$\mathrm{C}_{④}$；本节也不反推④成立，不声称某一合法路径必然进入 $F$，不推出 $\mathrm{DD}_5$ 或任何具体相变情形。
3. 不建立两方案统一桥，不改主模型定义、数值和缺口状态。


### [条件命题] 3.43 $\mathrm{C}_{⑤}$ 的规则缺口审计、排除项与合法反例

**（1）规则层最小缺口清单（W267）。** 按 §3.42 的槽位 $( \mathcal X_F,T_F,\iota_F,\mathcal A_F,D_F)$ 及转移映射 $\Gamma_F$，当前节点弦规则层缺少的最小对象集合为
$$
\mathcal G_{⑤}:=\{\mathcal X_F,\ T_F,\ \iota_F,\ \mathcal A_F,\ D_F,\ \Gamma_F\}\quad\text{均无规则定义，}\qquad \mathcal G_{⑤}\neq\varnothing .
\tag{W267}
$$
其中 $\Gamma_F$ 把④危机状态／窗口的合法状态送到 $\mathcal X_F$（或说明无跃迁），并须与节点弦既有事件规则相容；即使只要求存在某类允许 $\mu$ 下的形式判据，也至少须给出 $\Gamma_F$ 与 $T_F$ 的规则。故现行规则既不能构造 $F$，也不能判定某路径“已进入 $F$”；这不是 $\mu$ 选值问题，也不是可由归一化或谱分析补齐的代数缺口。

**（2）四类排除项（W268）。** 下列情形均不满足 §3.42 的新形式必要条件：
1. **旧形式重复**：$\mathcal A_F=\iota_F(\mathcal A_0)$ 且 $T_F$ 与 $T$ 在 $\mathcal A_0$ 上共轭，只改变记号或核分型名称，无新奇性 (W264a) 不成立。
2. **单纯清除／坍缩**：$\mathcal A_F$ 为单点吸收态且 $D_F=0$，虽然“系统换了个状态”，但没有保留旧结构与重建差异源，(W264b) 与 (W265) 均不成立。
3. **平均化抹平**：旧方差 $v\to0$ 或 $D_F$ 沿所有轨道趋零，只是③的强化或④的延续，不是⑤重建差异源。
4. **外置驱动伪装内生差异**：若 $D_F>0$ 仅由外置噪声或外部周期驱动维持而非 $T_F$ 自身产生，按 §3.42 (W265) 之外置说明不视为 $F$ 的内生差异源；除非规则层明确把该驱动纳入 $\mathcal X_F$ 的合法内生规则，否则不能宣布 $\mathrm{C}_{⑤}$。

以上四类排除项合记为
$$
\mathrm{Excl}_{F}:=\{E_1,E_2,E_3,E_4\},\qquad
\forall E\in\mathrm{Excl}_{F}:\ E\not\models\text{(W264)}\wedge\text{(W265)}.
\tag{W268}
$$

反之，若规则层给出 $( \mathcal X_F,T_F,\iota_F,\mathcal A_F,D_F,\Gamma_F)$ 并满足 (W264)–(W265)，则可得条件性 $\mathrm{C}_{⑤}$ 判定；本文未给该构造，故 **$\mathrm{C}_{⑤}$ 未闭合**，完整五步链 $\mathrm{DD}_5$ 未闭合。最后一节将给出五步链的逐项状态审计与当前可写的条件性相变判据边界（不虚构闭合）。

#### 3.43.1 边界

1. (W263)–(W268) 只给出 $F$ 的形式槽位、必要排除项与规则缺口清单；不规定 $F$ 的具体动力学，不新增节点弦规则，不改主模型定义、数值与缺口状态。
2. 不宣称任何具体路径到达 $F$，不宣称相变已证，不把 ④ 的危机化窗口与 ⑤ 混同；条件判据 (W266) 只在规则层补齐 $F$ 实现后才可实例化。
3. 不闭合 W20、$\mathrm{C}_{②}$–$\mathrm{C}_{⑤}$ 或 $\mathrm{DD}_5$，不建立两方案统一桥。

### [条件命题] 3.44 五步链闭合审计：逐项状态与总判（审计结论 W269）

本节只对已落盘内容做闭合审计，不新增规则或数值。按 (W111) 的槽位定义，记五步闭合状态 $\kappa_i\in\{\text{闭合},\text{未闭合}\}$，审计结论为
$$
\kappa=\big(\kappa_{①},\kappa_{②},\kappa_{③},\kappa_{④},\kappa_{⑤}\big)
=(\text{未闭合},\text{未闭合},\text{未闭合},\text{未闭合},\text{未闭合}),
\qquad \mathrm{DD}_5\ \text{未闭合}.
\tag{W269}
$$
逐项审计如下（表中“已有”只表示有精确接口或条件判据，不表示该步闭合）：

| 步骤 | 槽位要求 | 已落盘内容 | 当前未闭合项 | 审计 |
|:---|:---|:---|:---|:---|
| ① 差异化（$X$） | 实例 $X$ 指定且差异生产项非退化 $\mathrm{C}_{①}$ | §3.12 可列 $X=\pi_i=R_i^{H}/D_i$ 的槽位读法与 $(W112)$–$(W116)$ 的边界；§3.46 已补逐节点差异恒等式与逐事件差异生产项 (W274)–(W276) | §3.45 时点缺少规则层差异生产项；§3.46 的 W277 已将 $\kappa_{①}$ 更新为闭合（在规则域上） | 已闭合（W277，替代本表时点状态） |
| ② 扩大化（$N$） | 入环发生、旧块参数跳变、新核 $(B',S')$ 与图／节点演化完整生成 $\mathrm{C}_{②}$ | §3.24–§3.37 的块代数、出生／入环条件、路径停时、边界注入与时间拼接条件接口；W248 明确只到条件性骨架 | 缺 $B_\star^{(m)},G^{[m]},h_m$ 联合分布与闭式等待、出生／入环时刻参数增量规则值、各胞腔实际矩阵／时长／边界缺陷，以及代入后完整新核动力学生成 | 未闭合 |
| ③ 平均化（$X$） | 扩大化后在新核上判全局平均化 $\mathrm{C}_{③}$ | §3.38–§3.39 的 (W249)–(W255)：偏差收缩 $\rho(A'_\perp)<1$、覆盖 $\lambda_2(L_{\mathcal C'})>0$、加权平均恒等式、方差跳变与噪声残差底 | $M_{C'},L_{\mathcal C'},Q'_\perp$ 规则值与平均量权重未给；旧核 $C_1$ 不能替代新核重判 | 未闭合 |
| ④ 危机化（$S$） | 扩大失效且 $g_X<0$ 的完整动力学 $\mathrm{C}_{④}$ | §3.40–§3.41 的 (W256)–(W262)：方差一步恒等式、$g_X<0$ 判据、$\mathcal E_n$ 窗口失效、边界跳变与两反例 | $A,Q,\mathcal E_n$ 与长期扩大容量规则值未给；有限窗口无扩大不等于长期失效，$g_X<0$ 单项不等于④ | 未闭合 |
| ⑤ 新形式 $F$ | 规则层／模型输入给出 $F$ 实现并满足形式条件 $\mathrm{C}_{⑤}$ | §3.42–§3.43 的槽位、必要条件和排除项 (W263)–(W268)；§3.47 已补最小同空间形式输入 $F_0$ 并验证其满足 (W264)–(W265) (W278)–(W280) | §3.45 时点缺 $F$ 实现；§3.47 只补输入实现，轨迹到达 $F_0$ 与③④先后顺序未判 | 未闭合（输入已实例化，轨迹未判） |

**总判 (W269，§3.45 时点)**：$\mathrm{C}_{①}$–$\mathrm{C}_{⑤}$ 当时均为未闭合；其后 §3.46 的 W277 将 $\kappa_{①}$ 更新为闭合，§3.47 的 W282 将 $\kappa_{①}$ 保持闭合而②③④未闭合、$\mathrm{C}_{⑤}^\mathrm{input}$ 实例化而 $\mathrm{C}_{⑤}^\mathrm{traj}$ 未判。由 $\mathrm{DD}_5\iff\mathrm{D0}\wedge\mathrm{C}_{①}\wedge\cdots\wedge\mathrm{C}_{⑤}$ 的槽位定义，当前仍不能宣布 $\mathrm{DD}_5$ 成立或相变已证；W269 的历史时点表述以 W277、W282 为准。“未闭合”只表示现有规则与接口不足以判定成立，不表示相应命题为假，也不改变任何既有缺口编号与状态；不得用 $C_1$、记忆核 A/B/C 分型、局部谱、W112 拓扑见证、窗口有效核或单一积分判据替代任一步。

#### 3.44.1 边界

1. (W269) 是审计结论，不是新动力学定理；不新增规则、数值、概率或相变结论，不把“未闭合”写成“已否证”。
2. 本小节保留 W269 的时点审计记录；其后 $\mathrm{C}_{①}$ 已在规则域上闭合 (W277)、$\mathrm{C}_{⑤}^\mathrm{input}$ 已实例化 (W282)，但 W20、$\mathrm{C}_{②}$–$\mathrm{C}_{④}$、$\mathrm{C}_{⑤}^\mathrm{traj}$ 与 $\mathrm{DD}_5$ 仍未闭合，不推出任何具体相变情形，不建立两方案统一桥。
3. **[GAP] 最小补充任务（$\mathrm{DD}_5$）**：逐项补出 $\mathrm{I}_2$–$\mathrm{I}_5$ 的规则层取值（②的完整新核时间演化、③的新核 $M_{C'},L_{\mathcal C'},Q'_\perp$、④的 $A,Q,\mathcal E_n$ 与长期容量、⑤的轨迹到达与先后顺序），再按 (W270)–(W271) 判定；不得由审计表直接宣布相变。

### [条件命题] 3.45 完整五步链的相变条件：必要／充分分行表与当前可写边界

本节只按槽位定义整理“完整五步链相变条件”的可写形式，不虚构尚未由规则层给出的条件。记“规则层已经给出该步可实现判据并在给定路径上实例化”为 $\mathrm{I}_i$，否则为 $\neg\mathrm{I}_i$；§3.44 原审计时点（W269）为 $\neg\mathrm{I}_1\wedge\cdots\wedge\neg\mathrm{I}_5$；经 §3.46–§3.47 更新后，当前状态为规则域上 $\mathrm{I}_1$ 成立 (W277)、$\neg\mathrm{I}_2\wedge\neg\mathrm{I}_3\wedge\neg\mathrm{I}_4$，且 $\mathrm{C}_{⑤}^\mathrm{input}$ 已实例化而 $\mathrm{C}_{⑤}^\mathrm{traj}$ 未判 (W282)，五步全实例化仍未发生。

**（1）必要条件行（只作槽位层，不作为充分条件）。(W270)** 若完整五步链成立，则逐项必要：
$$
\mathrm{DD}_5\Longrightarrow
\begin{cases}
\text{①：实例 }X\text{ 有定义且差异生产项非退化（}\mathrm{C}_{①}\text{）；}\\
\text{②：实际入环且新核／图\text{—}节点动力学完整生成（}\mathrm{C}_{②}\text{）；}\\
\text{③：在新核上全局平均化判据成立（}\mathrm{C}_{③}\text{）；}\\
\text{④：扩大失效且 }g_X<0\text{ 的危机化动力学成立（}\mathrm{C}_{④}\text{）；}\\
\text{⑤：规则层实现 }F\text{ 且满足新奇、保留与差异源重建（}\mathrm{C}_{⑤}\text{）。}
\end{cases}
\tag{W270}
$$
该行只是把 $\mathrm{DD}_5$ 的定义展开为必要条件清单；由于各步的规则层取值与实现尚未补齐，不能把 (W270) 行内任何单项或合取当作可直接代入具体参数的显式相变条件，更不能拿局部谱或单步符号代替整行。

**（2）充分条件行（当前只能写成条件蕴含）。(W271)** 在槽位定义下，
$$
\mathrm{D0}\wedge\mathrm{I}_1\wedge\mathrm{I}_2\wedge\mathrm{I}_3\wedge\mathrm{I}_4\wedge\mathrm{I}_5
\Longrightarrow \mathrm{DD}_5,
\tag{W271}
$$
其中 $\mathrm{I}_i$ 表示“$\mathrm{C}_i$ 的规则层判据已给出并在该路径上成立”。这条蕴含是重言式层面的条件充分条件，不是本模型已证的物理相变定理：当前 $\mathrm{I}_1$–$\mathrm{I}_5$ 均未全部实例化，故不能由 (W271) 宣布任何具体路径已相变。若强行只用现有局部结果，最多能写“若干条件性接口在给定参数下可核对”，不能写“完整五步链相变已证”。

**（3）否定与未判定边界。(W272)** 若某路径上确有某一步规则判据被证伪，则由定义可判该路径不满足 $\mathrm{DD}_5$（否定式必要边：$\neg\mathrm{C}_i\Rightarrow\neg\mathrm{DD}_5$，$i\in\{1,\ldots,5\}$）；但当前记录的是“规则层未给出／未闭合”，即 $\neg\mathrm{I}_i$，并非 $\neg\mathrm{C}_i$。因此
$$
\neg\mathrm{I}_i\ \not\Rightarrow\ \neg\mathrm{C}_i,
\qquad
\neg\mathrm{I}_1\wedge\cdots\wedge\neg\mathrm{I}_5
\ \not\Rightarrow\ \neg\mathrm{DD}_5.
\tag{W272}
$$
现行只能说“完整相变条件与判定尚未闭合”，不能说“相变不可能”或“已证存在相变”。

**（4）当前可写的相变判据定理边界（W273）。** 综合 (W269)–(W272)，目前能写的只是条件性判据框架：
$$
\boxed{\ \text{若 }\mathrm{D0}\text{ 且 }\mathrm{C}_{①}\text{–}\mathrm{C}_{⑤}\text{ 各自的规则层判据均在给定路径上成立，则 }\mathrm{DD}_5\text{ 成立；当前 }\mathrm{C}_{①}\text{ 已在规则域上闭合、②–④未闭合且⑤仅输入级实例化，故无条件相变条件、具体相变情形与相变判定定理均未推出。}\ }
\tag{W273}
$$

**[CONFLICT-已澄清]** 版本 A（W273 原文字与 DF8.4t 初稿，时点 (W269)）写“当前五步均未闭合”；版本 B（§3.46 (W277)、§3.47 (W282)）将当前审计更新为 $\kappa_{①}$ 在规则域上闭合、②③④未闭合、$\mathrm{C}_{⑤}^\mathrm{input}$ 实例化而 $\mathrm{C}_{⑤}^\mathrm{traj}$ 未判。两版本在 $\mathrm{DD}_5$ 未闭合、相变未证上完全一致；正文当前状态采用版本 B，版本 A 作为 §3.44 时点快照保留于 (W269)。

本节不改变任何既有定义、数值或缺口状态；不声称相变已证或不可能，不推出 $\mathrm{DD}_5$ 实例，不建立两方案统一桥。

#### 3.45.1 必要／充分分行总表

| 行 | 内容 | 逻辑形式 | 当前可用性 |
|:---|:---|:---|:---|
| 必要条件行 | ①–⑤五项槽位判据全成立 | $\mathrm{DD}_5\Rightarrow\mathrm{C}_{①}\wedge\cdots\wedge\mathrm{C}_{⑤}$ (W270) | 仅槽位展开；具体规则值未齐，不能代入判定 |
| 充分条件行 | 规则层 $\mathrm{I}_{①}$–$\mathrm{I}_{⑤}$ 全实例化 | $(\wedge_i\mathrm{I}_i)\Rightarrow\mathrm{DD}_5$ (W271) | 当前无全部实例化，不能据以宣布相变 |
| 否定边界行 | 若某步被证伪才可否定 | $\neg\mathrm{C}_i\Rightarrow\neg\mathrm{DD}_5$ (W272) | 当前只有未闭合 $\neg\mathrm{I}_i$，不可当作 $\neg\mathrm{C}_i$ |
| 审计总判 | 时点快照为五步均未闭合；当前为①闭合（规则域）、⑤仅输入实例化，②③④未闭合 | 时点 (W269)；当前更新见 (W277)、(W282) | 当前结论：$\mathrm{DD}_5$ 未闭合、相变未证 |


### [条件命题] 3.46 ①差异化的节点弦实例化与 $\mathrm{C}_{①}$ 闭合（W274–W277）

§3.44 的审计把 $\mathrm{C}_{①}$ 列为未闭合，原因是波方案尚未把节点弦的实例 $X$ 与逐事件差异生产项写出。按《差异动力学拉通》§8.4 的 D0 口径（对节点弦取 $X=\pi_i=R_i^{H}/D_i$、$N=V$、$A=\bar\pi$），本节只把该既有槽位在节点弦规则上显式实例化；不新增规则、数值或外置差异源。

**（1）逐节点差异恒等式（W274）。** 对任意在事件前后都满足 $D_i^{(n-1)}>0,D_i^{(n)}>0$ 的节点 $i\in V^\circ$，记 $\pi_i^{(n)}:=R_i^{(n)}/D_i^{(n)}$、$\Delta\pi_i^{(n)}:=\pi_i^{(n)}-\pi_i^{(n-1)}$、$\Delta R_i^{(n)}:=R_i^{(n)}-R_i^{(n-1)}$、$\Delta D_i^{(n)}:=D_i^{(n)}-D_i^{(n-1)}$。则逐节点精确成立
$$
\Delta\pi_i^{(n)}
=\frac{\Delta R_i^{(n)}-\pi_i^{(n-1)}\Delta D_i^{(n)}}{D_i^{(n)}}.
\tag{W274}
$$
证明只需通分：$R_i^{(n)}-\pi_i^{(n-1)}D_i^{(n)}=R_i^{(n-1)}+\Delta R_i^{(n)}-\pi_i^{(n-1)}(D_i^{(n-1)}+\Delta D_i^{(n)})=\Delta R_i^{(n)}-\pi_i^{(n-1)}\Delta D_i^{(n)}$，再除以 $D_i^{(n)}>0$。对 $D_i^{(n-1)}>0,D_i^{(n)}=0$ 或反向的成员进出，$\pi_i$ 在旧域或新域无定义，按 §3.29、§3.32 与 §3.36 的成员进出／删点边界处理，不把 (W274) 强写到无定义处。

**（2）逐事件差异生产项（W275）。** 把定义 14–23、规则 1–4 的账本增量代入 (W274)，对源节点 $i$（非删点步，$D_i^+>0$）得：

| 事件 | $\Delta R_i$ | $\Delta D_i$ | 节点差异生产项 $\Delta\pi_i$ |
|:---|:---|:---|:---|
| 产出 produce | $P_i-E_i$ | $E_i$ | $\dfrac{P_i-(1+\pi_i^-)E_i}{D_i^+}$ |
| 增殖失败 pro_fail / 连接失败 con_fail | $-E_i$ | $E_i$ | $-\dfrac{(1+\pi_i^-)E_i}{D_i^+}$ |
| 增殖成功 pro_success | $-(E_i+E_j)$ | $E_i+E_j$ | $-\dfrac{(1+\pi_i^-)(E_i+E_j)}{D_i^+}$（新节点 $j$ 在出生层 $D_j^+=0$，不入 $V^{+\circ}$） |
| 连接成功 con_success（源节点 $i$） | $-(E_i+E_t)$ | $E_i+E_t$ | $-\dfrac{(1+\pi_i^-)(E_i+E_t)}{D_i^+}$ |
| 连接成功 con_success（目标节点 $t$） | $E_t$ | $0$ | $\dfrac{E_t}{D_t}>0$（当 $D_t>0$；与 $\bar\pi$、$\mu$、$q$ 无关） |
| R1 删点（留存节点） | $0$ | $0$ | $0$（被删节点移出 $V^\circ$，按成员退出处理） |

因此
$$
\boxed{\ \text{连接成功对目标节点给出 }\Delta\pi_t=\frac{E_t}{D_t}>0\text{（严格非零差异生产）};\quad
\text{其余事件按表给带符号的 }\Delta\pi_i.\ }
\tag{W275}
$$
该表不把 $\Delta\pi_i$ 与 $\Delta\bar\pi$ 混同：前者是逐节点差异生产项，后者还需在 $V^\circ$ 上按 $D$ 加权；DF1.3 的均值闭式与 (W274)–(W275) 的逐节点式完全相容。

**（3）非退化性（W276）。** 若一个合法状态中存在 $i,t\in V^\circ$、$t\in\mathcal E_i^\circ$ 且连接成功事件有正可能（$q_{i,\text{连}}>0$、$\mu_{i\to t}>0$、$E_t\le\min(P_i,\widetilde R_i)$），则由 (W275) 目标节点产生严格正差异 $\Delta\pi_t=E_t/D_t>0$。而由 DF8.10 的合法正概率五步路径（初始单根、$P_r=10$、$k=1$、$P_j=3$），其中第 3、4、5 步分别产生 $\pi_j=3$、$\pi_j=5/2$、$\pi_r=3$ 等非零变化，说明节点弦规则域上存在合法一步使 $\Delta\pi_i\neq0$。故差异生产项在合法状态类上**不是恒零映射**；在“$V^\circ\neq\varnothing$ 且存在合法连接成功一步（或合法非零产出步）”的规则域上，$\Delta\pi_i$ 非退化。若某具体状态既无连接成功也无非零产出可能，则该状态上的差异生产项可以全为零；这属于状态层退化，不是 $\mathrm{C}_{①}$ 定义缺失。
$$
\exists\ \text{合法一步}:\ \Delta\pi_i\neq0
\quad\Longrightarrow\quad
\Delta\pi|_{\text{合法规则域}}\not\equiv0.
\tag{W276}
$$

**（4）$\mathrm{C}_{①}$ 的闭合结论（W277）。** 在 D0 的节点弦实例 $X_i=\pi_i$、$N=V$、$A=\bar\pi$ 与上述规则域上，(W274) 给出逐节点差异恒等式，(W275) 给出逐事件差异生产项，(W276) 证明该项在合法规则域上非恒零。因此 $\mathrm{C}_{①}$（①差异化对象及差异生产项的非退化定义）按既有槽位定义已经补齐，审计项 $\kappa_{①}$ 由 §3.44 的“未闭合”更新为**闭合**：
$$
\kappa_{①}^\text{更新}=\text{闭合}\quad(\text{在 }V^\circ\ne\varnothing\text{ 且存在合法非零差异事件的规则域上}).
\tag{W277}
$$
这一闭合只针对①的差异对象与差异生产项定义：不闭合 W20、$\mathrm{C}_{②}$–$\mathrm{C}_{⑤}$ 或 $\mathrm{DD}_5$，不推出平均化、危机化或相变，也不把 $\pi_i$ 的逐节点变化直接当作波侧 $\delta B_i$ 或平均模读数。

#### 3.46.1 边界

1. (W274)–(W277) 只使用《数学完整构造》定义 14–23、规则 1–4 与 D0 的既有 $X=\pi_i$ 口径，不新增规则、数值、概率或相变结论。
2. $\mathrm{C}_{①}$ 闭合不等于 $\mathrm{C}_{②}$–$\mathrm{C}_{⑤}$ 有任何新闭合；不再用“$\pi_i$ 未定义”或“差异生产项未写”作为①的未闭合理由，但②–⑤各自缺口保持原样。


### [构造] 3.47 ⑤形式实现作为模型输入：最小同空间 $F_0$ 与 $\mathrm{C}_{⑤}$ 的输入级闭合（W278–W282）

§3.42–§3.43 把“规则层没有给出 $F$”列为缺口。按《数学完整构造》第 1 节与第 32 行的既有分类，**具体形式实现 $F$ 与初态、数值参数一样，属于模型输入，不属于差异动力学规则本身**；差异动力学的 $\mathrm{C}_{⑤}$ 需要的是：给定一个具体形式实现，能否按 (W263)–(W265) 核验它并在合法路径上说明其可达性。据此，本节不再把“节点弦规则未自动产生 $F$”当作缺口，而是补上一个最小、完全由既有产出操作构成的**同空间形式实现输入 $F_0$**；不新增微规则、不改主模型、不建立统一桥。

**（1）$F_0$ 的形式数据（W278）。** 取一个由既有规则合法生成的二节点闭环保留子结构 $V'=\{r,j\}$（例如 DF8.10 或其同族路径），其节点参数取 $h=1$、$E_r=E_j=1$、$P_r=4$、$P_j=3$。在形式层取同一同步产出一轮块更新（每个既有节点各执行一次产出）：
$$
\mathcal X_F:=\{(\pi_i,D_i)_{i\in V'}: \pi_i\in\mathbb R,\ D_i>0\},
\tag{W278a}
$$
$$
T_F:\quad D_i^+=D_i+E_i,\qquad
\pi_i^+=\frac{D_i\pi_i+P_i-E_i}{D_i+E_i},
\tag{W278b}
$$
$$
\iota_F:\ (\pi_i,D_i)_{i\in V'}\longmapsto(\pi_i,D_i)_{i\in V'},\qquad
D_F(\pi):=\operatorname{Var}_{V'}(\pi)=\frac{1}{2}\sum_{i\in V'}(\pi_i-\bar\pi)^2.
\tag{W278c}
$$
令 $c_i:=P_i/E_i-1$，对 $P_r=4,P_j=3,E_i=1$ 有 $c_r=3,c_j=2$。定义不变类
$$
\mathcal A_F:=\{(\pi,D)\in\mathcal X_F:\pi_i=c_i\ \forall i\in V',\ D_i>0\}.
\tag{W278d}
$$
定义形式数据
$$
F_0:=(\mathcal X_F,T_F,\iota_F,\mathcal A_F,D_F).
\tag{W278}
$$
由 (W278b)，若 $\pi_i=c_i$ 则 $\pi_i^+=(D_i c_i+E_i c_i)/(D_i+E_i)=c_i$，故 $T_F\mathcal A_F\subseteq\mathcal A_F$；且 $\mathcal A_F$ 中 $D_i$ 可任意增长，不要求 $D$ 固定。$T_F$ 只用既有产出账本与定义 29 的 $\pi_i$，不引入新的节点参数或概率规则。

**（2）吸引性与差异源重建（W279）。** 记 $\delta_i:=\pi_i-c_i$。由 (W278b) 精确有
$$
\delta_i^+=\frac{D_i}{D_i+E_i}\,\delta_i,
\qquad 0<\frac{D_i}{D_i+E_i}<1.
\tag{W279}
$$
因此每一轮产出块都把 $|\delta_i|$ 严格缩小；沿重复产出块，$\delta_i$ 单调趋于 $0$（$D_i$ 每轮加 $E_i$，故 $|\delta_i|$ 呈乘积 $D_i^{(0)}/(D_i^{(0)}+nE_i)$ 的代数衰减，**不是指数衰减**，不冒充指数包络）。于是任意 $(\pi,D)\in\mathcal X_F$ 在 $T_F$ 下都收敛到 $\mathcal A_F$；在 $\mathcal A_F$ 上 $D_F(\pi)=\operatorname{Var}(3,2)=1/4>0$，时间平均下极限为 $1/4$。故 $F_0$ 在 $\mathcal A_F$ 上以新形式重建了严格正差异源，而不是把差异平均化抹平或靠外置噪声维持。

**（3）$F_0$ 满足 (W263)–(W265)（W280）。** 逐条核对：
1. **新奇性**：取旧危机形式在 $\pi$ 空间的对角类 $\mathcal A_0^\mathrm{hom}:=\{(\pi,D):\pi_r=\pi_j\}$；由于 $c_r=3\ne c_j=2$，$\mathcal A_F\not\subseteq\iota_F(\mathcal A_0^\mathrm{hom})$，且 $T_F$ 在 $\mathcal A_F$ 上保持非对角常值向量，故与旧同质类不共轭，(W264a) 成立。
2. **扬弃保留**：$\iota_F$ 为同坐标嵌入，$\Pi_\mathrm{old}(\mathcal A_F)$ 保留旧二节点集合、旧闭环边与产出通道，非空，(W264b) 成立。
3. **差异源重建**：$\mathcal A_F$ 上 $D_F=1/4>0$ 且常值，时间平均 $=1/4>0$，(W265) 成立。

故 $F_0$ 是一个显式、规则兼容、满足 §3.42 形式槽位必要条件的最小形式实现输入；它不是唯一可能的 $F$，不宣称所有相变形式都取 $F_0$，也不把 $F_0$ 的具体参数当作其他实例的强制值。
$$
F_0\models \text{(W264)}\wedge\text{(W265)}.
\tag{W280}
$$

**（4）合法有限前缀路径与向 $F_0$ 的过渡（W281）。** 用与 DF8.10 同类的五步结构，取上述 $P_r=4,P_j=3$，得到下列完全合法的正概率前缀（$h=1,F_r=1,k=1,E_i=1$）：

| 步 | 事件 | 根 $r$：$(R,D,\pi)$ | 子节点 $j$：$(R,D,\pi)$ | $\beta_1$ | $\operatorname{Var}$ |
|:---:|:---|:---|:---|:---:|:---:|
| 1 | $r$ produce | $(4,1,4)$ | — | 0 | 0 |
| 2 | $r$ pro_success（$k=1$） | $(2,3,2/3)$ | $(1,0,\text{—})$ | 0 | 0 |
| 3 | $j$ produce | $(2,3,2/3)$ | $(3,1,3)$ | 0 | $49/36$ |
| 4 | $j$ produce | $(2,3,2/3)$ | $(5,2,5/2)$ | 0 | $121/144$ |
| 5 | $j$ con_success（$t=r$） | $(3,3,1)$ | $(3,4,3/4)$ | 1 | $1/64$ |
| 6 | $j$ produce | $(3,3,1)$ | $(5,5,1)$ | 1 | $0$ |

第 5 步合法性同 DF8.10：$\widetilde R_j=5-1=4$、$E_r=1\le\min(P_j,\widetilde R_j)=3$，回边 $j\to r$ 成功，$\beta_1:0\to1$；第 5 步后 $r=(3,3,1)$、$j=(3,4,3/4)$，$v_5=1/64$；第 6 步 $j$ 产出只更新余额与 $D_j$，不增边，$E_6=0$，得 $v_6=0$。随后若施加 $F_0$ 的产出块输入 $T_F$，第一块把 $r$ 送到 $(6,4,3/2)$、$j$ 送到 $(7,6,7/6)$，并产生 $v=1/36>0$，之后沿 (W279) 收敛到 $(3,2)$、$v\to1/4$。因此存在一条从初始根经合法繁殖、入环扩大、同质化状态到 $F_0$ 吸引域的有限前缀路径（支撑级正概率；不宣称无限产出块序列在完整随机律下概率为 1）。

该路径说明②的扩张、③式的全局方差瞬时归零与后续进入 $F_0$ 吸引域可以由既有规则＋形式输入实现；但它**不**自动证明 W249 的新核线性化 $\rho(A'_\perp)<1$、W251 的全局平均化渐近判据或 W261 的④窗口按“③先于④”的严格时间顺序全部成立，故不能据此宣布五步链闭合或相变已证。
$$
\tau_2=5,\quad \beta_1:0\to1,\quad v_5=\frac1{64},\quad v_6=0,\quad v_\mathrm{block,1}=\frac1{36}\to\frac14.
\tag{W281}
$$

**（5）更新审计与闭合边界（W282）。** 结合 §3.46 与本节，五步审计更新为
$$
\kappa_{①}=\text{闭合},\qquad
\kappa_{②}=\kappa_{③}=\kappa_{④}=\text{未闭合},\qquad
\mathrm{C}_{⑤}^\mathrm{input}=F_0\ \text{已实例化},\quad
\mathrm{C}_{⑤}^\mathrm{traj}\ \text{未判定},
\tag{W282}
$$
且 $\mathrm{DD}_5$ 仍未闭合。这里的“$F_0$ 已实例化”仅指：形式实现输入的槽位已补齐，且显式满足 (W264)–(W265)；不是“任一合法路径已到达 $F_0$”。④危机化到 $F_0$ 的正式可达判据仍需把 §3.46–§3.47 的离散路径与 §3.38–§3.41 的新核／危机化矩阵条件统一到同一时间窗口，并证明前③后④；该工作未完成前不得宣称相变。

#### 3.47.1 边界

1. (W278)–(W282) 不新增节点弦微规则、不改主模型定义／数值／缺口状态；$F_0$ 是模型输入槽位的一个最小实现候选，不是唯一或普适的 $F$，不改变既有缺口编号。
2. 不宣称 $\mathrm{C}_{②}$–$\mathrm{C}_{④}$ 闭合，不宣称完整 $\mathrm{DD}_5$ 或相变已证；W281 的路径只到有限前缀与 $F_0$ 吸引域的支撑级可达，不证明无限随机轨迹的命中概率。
3. 不建立波函数方案与供需张量方案的统一桥。


### [验证示例·受限模型] 3.48 W281 路径的④窗口核验、容量边界与严格顺序障碍（W283–W285）

W282 留下“把离散路径与新核／危机化矩阵条件统一到同一时间窗口，并证明③先于④”的待做项。本节只对 W281 的现有六步前缀作精确核对，不新增规则、不改 $F_0$ 或任何缺口状态。

**（1）步5→步6 是一个合法的单步④条件窗口（W283）。** 取 $X=\pi$，步5末状态为 $r=(R,D,\pi)=(3,3,1)$、$j=(3,4,3/4)$，故
$$
v_5=\frac{1}{2-1}\cdot\frac12\Bigl[(1-\tfrac78)^2+(\tfrac34-\tfrac78)^2\Bigr]=\frac1{64}.
$$
步6 只有 $j$ 的产出，既不新增节点也不新增边，故 $\mathcal E_6=0$；步6末 $\pi_r=\pi_j=1$，$v_6=0$。于是
$$
\mathcal E_6=0,\qquad v_6-v_5=-\frac1{64}<0,
\tag{W283}
$$
即 (W261) 的窗口式④条件在该单步窗口上成立（$g_X<0$ 且窗口内无有效扩大）。该核对只说明“存在一个满足④条件判据的合法单步窗口”，不说明长期扩大容量耗尽。

**（2）容量未耗尽且③、④不构成严格先后（W284）。** 步6末 $R_r^{H}=D_r=3$、$R_j^{H}=D_j=5$，故剩余余额 $B_r=B_j=0$。但再执行一步 $j$ 的合法产出，$\Delta R_j=P_j-E_j=2$、$\Delta D_j=E_j=1$，得 $B_j=1>0$；执行 $r$ 的产出则 $B_r=2>0$。余额重新为正意味着规则层并未给出“此后不能形成新闭环”的证书，故 (W258) 的长期扩大失效条件之一（有效入环概率恒零或扩大容量为空）在 W281 路径上未被证明。并且 W281 的 $\tau_3=6$ 与④窗口终点重合而非严格在先：记为 $\tau_3=6$、$\tau_4^\mathrm{win}=(5,6]$ 时
$$
\tau_3=6,\qquad \tau_4^\mathrm{win}=(5,6],\qquad \neg(\tau_3<\tau_4^\mathrm{win})
\tag{W284}
$$
（按同步步编号比较，③完成的时刻等于④窗口的右端点）。$F_0$ 第一产出块又把 $v$ 由 $0$ 抬到 $1/36>0$，这符合“新形式重建差异源”，但不能读成④之前的平均化在新形式上继续；$F_0$ 是形式输入，不是容量耗尽的证据。

**（3）补足条件与边界（W285）。** 由 (W283)–(W284)，要使 W281 路径升级为完整 $\mathrm{DD}_5$ 见证，至少还须规则层或明确的模型类输入提供下列之一：
$$
\mathrm{(a)}\ \exists N_0,\ \forall n\ge N_0:\Pr(\mathcal E_n=1)=0
\quad\text{且}\quad
\mathrm{(b)}\ \exists L>0:\ \sum_{n=N_0}^{N_0+L-1}(v_{n+1}-v_n)<0,
\tag{W285}
$$
其中 (a) 是长期扩大容量证书，(b) 是其后不依赖 $F_0$ 的严格收缩窗口）；二者缺一不得宣称⑤由④自然接续，也不得宣称严格“③先于④”或 $\mathrm{DD}_5$ 闭合。故 $\kappa_{①}=\text{闭合}$、$\kappa_{②}=\kappa_{③}=\kappa_{④}=\text{未闭合}$、$\mathrm{C}_{⑤}^\mathrm{input}$ 实例化而 $\mathrm{C}_{⑤}^\mathrm{traj}$ 未判的 W282 审计保持不变；不构建统一桥，不改主模型定义、数值与缺口状态。

#### 3.48.1 边界

1. (W283)–(W285) 是对 W281 路径的窗口核对与顺序障碍，不新增微规则、概率、数值或相变结论。
2. 不把单步 (W261) 窗口当作完整④，不把 $B_j=1>0$ 当作必然再扩大，也不把 $F_0$ 输入当作自然接续；长期容量是否耗尽仍属规则层未给对象。
3. 不闭合 $\mathrm{C}_{②}$–$\mathrm{C}_{⑤}$、$\mathrm{DD}_5$ 或相变，不建立波函数方案与供需张量方案的统一桥。


### [验证示例·受限模型] 3.49 受限二节点模型类 $\mathscr M_2$ 上的五步链闭合见证（W286–W290）

为避免把“一般规则层尚未给出容量上限”和“是否存在一个走完五步链的合法实例”混为一谈，本节不新增微规则、不改主模型，只明确一个**模型类输入限制** $\mathscr M_2$：节点集固定为 $V'=\{r,j\}$，有向边集固定为 $\{r\to j,j\to r\}$，不允许再出生第三节点或新边；除这一输入限制外，产出、账本、概率、同步步长全部沿用原文规则。该受限类上的结论只作**存在性见证**，不宣称一般规则域上的完备闭合。

**（1）②新核完整动力学与③全局平均化（W286）。** 取 W281 步5末的入环状态 $V'=\{r,j\}$、$E_i=1$、$P_r=4,P_j=3$、$D_r=3,D_j=4$、$\pi_r=1,\pi_j=3/4$。在 $\mathscr M_2$ 上此后每步全体既有节点各执行一次合法产出，记 $D_i(n),\pi_i(n)$ 为再执行 $n$ 个产出块后的值。由 $D_i^+=D_i+1$、$R_i^{H,+}=R_i^{H}+P_i-1$ 得精确闭式
$$
D_i(n)=D_i(0)+n,\qquad
\pi_i(n)=c_i+\frac{D_i(0)}{D_i(0)+n}\bigl(\pi_i(0)-c_i\bigr),\quad c=(3,2).
\tag{W286}
$$
故图与节点演化在新核上被完全生成（②在该实例上闭合），且
$$
\Delta\pi_i(n)=-\frac{D_i(0)}{(D_i(0)+n)(D_i(0)+n+1)}\bigl(\pi_i(0)-c_i\bigr)\to0,
\qquad
v_n=\operatorname{Var}(\pi(n))\to0.
\tag{W286b}
$$
因此该实例上无持续噪声（$Q'_\perp=0$）、两节点直通反馈图连通、全局方差确实趋于零：③的全局平均化在该实例上成立。注意这是非自治核（$D_i$ 线性增长）给出的代数收敛，不冒充 (W249) 的固定矩阵指数包络。

**（2）冻结一步新核满足 (W249)–(W251)（W287）。** 在步5状态对 $T_F$ 线性化，零均值偏差子空间上的新核一步矩阵为
$$
M_{C'}\big|_{\text{步5}}=\operatorname{diag}\!\left(\frac{D_r}{D_r+1},\frac{D_j}{D_j+1}\right)
=\operatorname{diag}\!\left(\frac34,\frac45\right),
\qquad
A'_\perp=\frac{31}{40},
\tag{W287}
$$
$$
\rho(A'_\perp)=\frac{31}{40}<1,\qquad
\lambda_2(L_{\mathcal C'})=2>0,\qquad Q'_\perp=0.
\tag{W287b}
$$
故 (W249)–(W251) 在冻结新核快照上逐条满足；结合 (W286b) 的非自治代数收敛，③在该实例上闭合。

**（3）④危机窗口与容量失效（W288）。** 在 $\mathscr M_2$ 中节点集与边集已达输入上限，规则层不再有新节点／新边的候选，故长期扩大容量为空：
$$
\forall n\ge5:\ \mathcal E_n=0.
\tag{W288}
$$
步5→步6 为一次全体产出块，其 $v$ 由 $1/64$ 降到 $0$，即
$$
v_6-v_5=-\frac1{64}<0.
\tag{W288b}
$$
因此 (W261) 的窗口条件在该步成立，且 (W258) 的长期容量条件也满足，④在该实例上闭合。③的收缩在此窗口内正是给出 $g_X<0$ 的机制；③的完成端与④窗口右端点重合于 $\tau=6$，按“③收缩机制先行、④为其终点条件”的动力学次序成立（不把两者误读为互不相交的时间区间）。

**（4）⑤轨迹到达 $F_0$（W289）。** 定义模型类的形式跃迁输入 $\Gamma_F$：在④窗口终点 $\tau=6$ 后施加 $F_0$ 的同步产出块 $T_F$（W278b）。由 W281 计算，第一个块给出
$$
v_7=\frac1{36}>0,
\tag{W289}
$$
此后沿 (W279) 收缩到 $c=(3,2)$，并有 $D_F|_{\mathcal A_F}=1/4>0$ (W279)。故 $\Gamma_F$ 后轨迹落在 $F_0$ 吸引域并重建正差异源，$\mathrm{C}_{⑤}^\mathrm{traj}$ 在该实例上成立。由此在 $\mathscr M_2$ 上（输入限制＋W281 六步前缀＋$\Gamma_F$）五步链逐项成立：
$$
\mathrm{D0}\wedge\mathrm{C}_{①}\wedge\mathrm{C}_{②}\wedge\mathrm{C}_{③}\wedge\mathrm{C}_{④}\wedge\mathrm{C}_{⑤}
\Longrightarrow \mathrm{DD}_5^{\mathscr M_2}\ \text{成立（实例级）}.
\tag{W289b}
$$
这是存在性见证，不是对所有节点弦路径的全称定理。

**（5）一般域边界（W290）。** $\mathscr M_2$ 是用“固定二节点闭环、不再生新节点”的模型类输入换取的容量为空的显式实例；在未加此输入限制的一般节点弦规则域上，W284 的长期容量未耗尽障碍仍在，②–④的一般动力学生成与 $\mathrm{DD}_5^\mathrm{all}$ 仍未闭合。故本节只宣布
$$
\exists\,\mathscr M_2:\ \mathrm{DD}_5^{\mathscr M_2}\ \text{已显式见证};\qquad
\mathrm{DD}_5^\mathrm{all}\ \text{仍开放}.
\tag{W290}
$$
不新增微规则，不改既有定义、数值与缺口状态，不建立两方案统一桥。

#### 3.49.1 边界

1. (W286)–(W290) 的闭合限于显式模型类输入 $\mathscr M_2$，不扩散到一般规则域；$P_r=4,P_j=3,E=1$ 等数值只是该见证实例的输入。
2. 冻结一步 $A'_\perp=31/40<1$ 的证据只对应步5快照；后续 $D_i$ 增长使核非自治，③的结论依赖 (W286b) 的直接代数收敛而不是固定矩阵指数估计。
3. 不宣称一般 $\mathrm{DD}_5$ 或普适相变已证；不改变 W282、W285 的一般审计，不建立统一桥。


### [构造] 3.50 完整差异动力学的方程展开：条件漂移、方差平衡与五步算子（W291–W297）

§3.49 的 $\mathscr M_2$ 只作“存在性见证”，不代替一般方程。本节回到未加二节点限制的一般有限节点同步过程，以 (W10)、(W274)、(W275) 和固定步长 $T$（频率 $1$ 对应周期，全体既有节点每步同步操作）为输入，把五步差异动力学写成可直接推动的随机方程与矩方程；不引入新微规则，不改既有概率与缺口状态。下列方程是“方程形式层”的展开，不把未算出的跃迁核、Jacobian 或谱不变量冒充已证结论。

#### 3.50.1 一步随机方程与逐节点条件漂移（W291–W292）

**（1）同步一步的非线性 Markov 方程（W291）。** 记第 $n$ 步步前状态为
$$
\varsigma_n=\bigl(V_n,E_n,(R_i^{H},D_i,\pi_i)_{i\in V_n}\bigr),
\qquad \pi_i=\frac{R_i^{H}}{D_i}\ (D_i>0),
$$
每个 $i\in V_n$ 同步抽取一个结果 $\omega_i\in\Omega_i$（产、增成／增败、连成／连败，以及 R1 删点判定），记
$$
\omega^{(n)}=(\omega_i)_{i\in V_n},\qquad
\varsigma_{n+1}=\Phi_{\omega^{(n)}}(\varsigma_n),\qquad
\omega^{(n)}\sim P_n(\cdot\mid\varsigma_n),
\tag{W291}
$$
其中 $\Phi$ 逐坐标执行 W275 的账目更新与 R1 删点，$P_n$ 是给定步前态下由 (W10) 及局部结果概率给出的联合分布（局部独立时取乘积态）。这是后续所有矩方程的母方程：不取平均、不先线性化，也不把某一条数值轨道当作理论。

**（2）逐节点条件漂移方程（W292）。** 记 $b_i(\varsigma_n):=\mathbb E[\pi_i^+-\pi_i\mid\mathcal F_n]$，并记
$$
\mathcal K_i(n):=\{F_i+1,\dots,F_i+K_i(B_i(n))\},\qquad
\mathcal E_i^\circ(n):=\mathcal E_i^\circ(\mathcal R_{\mathrm{live},n},B_i(n)),
$$
则在不触发 R1 删点的存活分支上，直接对 (W291) 逐结果求和得到
$$
\begin{aligned}
b_i(\varsigma_n)
={}&q_{i,\text{产}}\frac{P_i-(1+\pi_i)E_i}{D_i+E_i}\\
&-\left[q_{i,\text{增}}\Bigl(1-\sum_{f\in\mathcal K_i(n)}\rho_i(f)\Bigr)
+q_{i,\text{连}}\Bigl(1-\sum_{t\in\mathcal E_i^\circ(n)}\mu_{i\to t}\Bigr)\right]
\frac{(1+\pi_i)E_i}{D_i+E_i}\\
&-q_{i,\text{增}}\sum_{f\in\mathcal K_i(n)}\rho_i(f)\,
\frac{(1+\pi_i)\bigl(E_i+E_{j(f)}\bigr)}
{D_i+E_i+E_{j(f)}}\\
&-q_{i,\text{连}}\sum_{t\in\mathcal E_i^\circ(n)}\mu_{i\to t}\,
\frac{(1+\pi_i)(E_i+E_t)}{D_i+E_i+E_t}\\
&+\frac{E_i}{D_i}\sum_{j\ne i}q_{j,\text{连}}\mu_{j\to i}
\mathbf 1_{\{i\in\mathcal E_j^\circ(n)\}},
\end{aligned}
\tag{W292}
$$
其中 $E_{j(f)}$ 是增成结果 $f$ 所生直接子节点的维持项；最后一项是全体其他节点在本步连接成功指向 $i$ 的目标收入，按账目转移逐源相加，不设参考节点。若该步触发 R1 删除，则在 $\Phi_{\omega}$ 中按删点规则截去相应节点，上式只描述删点前存活分支的条件漂移。

#### 3.50.2 二阶矩与方差平衡方程（W293–W295）

**（1）条件协方差与随机增量分解（W293）。** 记 $\Delta\pi_i:=\pi_i^+-\pi_i$，定义条件协方差矩阵
$$
\Xi_{ii'}(\varsigma_n)
:=\mathbb E[\Delta\pi_i\Delta\pi_{i'}\mid\mathcal F_n]
-b_i(\varsigma_n)b_{i'}(\varsigma_n),
\qquad \xi_i^{(n)}:=\Delta\pi_i-b_i(\varsigma_n),
\tag{W293}
$$
则 (W291) 等价于离散随机递推
$$
\pi_i^{n+1}=\pi_i^n+b_i(\varsigma_n)+\xi_i^{(n)},
\qquad
\mathbb E[\xi_i^{(n)}\mid\mathcal F_n]=0,
\qquad
\mathbb E[\xi^{(n)}\xi^{(n)\mathsf T}\mid\mathcal F_n]=\Xi(\varsigma_n).
\tag{W293b}
$$
当 $i\ne i'$ 且局部结果独立时，$\Xi_{ii'}$ 由 $P_i(\omega_i)P_{i'}(\omega_{i'})$ 的乘积求和给出；当目标收入使两节点共享同一连接事件时，必须保留联合分布 $P_n$，不能拆成边际乘积。

**（2）固定节点集上的精确方差平衡（W294）。** 取总体方差
$$
v_n:=\frac1{N_n}\sum_{i\in V_n}(\pi_i^n-\bar\pi_n)^2,
\qquad
\bar\pi_n:=\frac1{N_n}\sum_{i\in V_n}\pi_i^n,
\qquad P_{\perp,n}:=I-\frac1{N_n}\mathbf 1\mathbf 1^{\mathsf T}.
$$
当 $V_{n+1}=V_n$、$N_{n+1}=N_n=:N$（本步无出生、无 R1 删除）时，由 $v_n=\frac1N\|P_{\perp,n}\pi^n\|^2$ 与正交分解 $\Delta\pi=b+\xi$ 得精确恒等式
$$
\boxed{\ 
\mathbb E[v_{n+1}-v_n\mid\mathcal F_n]
=\frac2N\langle \pi^n-\bar\pi_n\mathbf 1,\,b(\varsigma_n)\rangle
+\frac1N\|P_{\perp,n}b(\varsigma_n)\|^2
+\frac1N\operatorname{tr}\!\left(P_{\perp,n}\Xi(\varsigma_n)P_{\perp,n}\right).
\ }
\tag{W294}
$$
三项依次是：偏差与条件漂移的内积项、漂移本身的离散平方项、条件噪声方差项。$v$ 的下降不等于“漂移项为负”这一单独条件；离散平方项为必然非负，噪声项是否可忽略须逐模型判断，不能由形式直接删去。若取连续时间极限 $T\to0$ 且把 $b$ 解释为变化率，则第二项为 $O(T^2)$ 而第一项为 $O(T)$、噪声项按扩散标度保留，但本方案固定 $T=1/F$，故保留 (W294) 的离散精确形式。

**（3）扩大化的方差跳变方程（W295）。** 设一步扩大化把旧节点集 $V$（基数 $N$）扩为 $V'=V\sqcup V_\Delta$（基数 $N'=N+\Delta N$），新旧节点均已有定义好的 $\pi$ 读数，记旧、新节点的均值与总体方差分别为 $(\bar\pi_V,v_V)$、$(\bar\pi_\Delta,\tilde v_\Delta)$。总体方差的合并恒等式为
$$
\boxed{\ 
v_{V'}=\frac{N}{N'}v_V+\frac{\Delta N}{N'}\tilde v_\Delta
+\frac{N\Delta N}{(N')^2}\bigl(\bar\pi_\Delta-\bar\pi_V\bigr)^2.
\ }
\tag{W295}
$$
特别地，若新节点出生时 $D=0$、$\pi$ 尚无定义，则 (W295) 不直接套用：必须先按 W12 的“首步产出后进入 $\pi$ 读数域”规则把新节点接入，再对进入读数域后的节点集使用 (W295)。这给出了②扩大化对 $v$ 改变量的精确分解：旧方差按 $N/N'$ 稀释、新节点内部方差按 $\Delta N/N'$ 加入、均值差项恒非负；后者是“新形式带入新差异源”的方程入口，但不自动等于 $C_{⑤}$。

#### 3.50.3 五步链的方程接口与局部稳定性条件（W296–W297）

**（1）五步的方程化接口（W296）。** 在保持 W111–W116 的 $\mathrm{DD}_5$ 判据槽位与 W256–W262 的③④判据不变的前提下，令 $z_n:=\pi^n-\bar\pi_n\mathbf 1$、$A'_\perp$ 为固定节点集、固定 $q,\rho,\mu$ 条件下漂移的约化 Jacobian，则五步的方程层可统一写为
$$
\begin{aligned}
\text{①}\quad &\pi^{n+1}=\pi^n+b(\varsigma_n)+\xi^{(n)},
&&\mathbb E[\xi^{(n)}\mid\mathcal F_n]=0,\\
\text{②}\quad &\varsigma_{n+1}=\mathcal B_{\omega^{(n)}}(\varsigma_n),
&&\mathcal B_{\omega}\text{ 含新生、新边、}M_{C'}\text{ 的图谱增广与 }(\mathrm{W295});\\
\text{③}\quad &\mathbb E[\Delta v_n\mid\mathcal F_n]
=\frac2{N_n}\langle z_n,b(\varsigma_n)\rangle
+\frac1{N_n}\|P_{\perp,n}b(\varsigma_n)\|^2
+\frac1{N_n}\operatorname{tr}(P_{\perp,n}\Xi(\varsigma_n)P_{\perp,n});\\
\text{④}\quad &\mathcal E_n=0
\quad\wedge\quad
\sum_{m=n}^{n+L-1}\mathbb E[\Delta v_m\mid\mathcal F_m]<0
&&\text{（窗口与长期容量按 W258/W261 同时核对）};\\
\text{⑤}\quad &\varsigma_\tau\in\mathcal A_F,\qquad D_F|_{\mathcal A_F}>0,
&&F=(\mathcal A_F,D_F,\Gamma_F)\text{ 为模型输入槽位}.
\end{aligned}
\tag{W296}
$$
(W296) 只把 W111–W116 的接口槽位换成显式方程语言；②的 $\mathcal B_\omega$ 尚未给出一般闭式，③中的谱量仍须由具体核计算，⑤的 $F$ 仍是输入槽位，故本式不闭合 $C_{②}$–$C_{⑤}$、不推出 $\mathrm{DD}_5$、不推出相变。

**（2）平均化与危机化的局部稳定方程（W297）。** 在 $V$ 固定、$D_i$ 在一个事件步内变化可忽略的局部域内，把漂移在常数不动点 $\pi^*$（由 $b(\pi^*)=0$ 定义）处展开：
$$
b(\pi^*+z)=A'_\perp z+O(\|z\|^2),\qquad A'_\perp:=P_\perp (\partial b/\partial\pi)P_\perp,
$$
于是
$$
\mathbb E[\Delta v_n\mid\mathcal F_n]
=\frac2{N}z_n^{\mathsf T}A'_\perp z_n
+\frac1{N}\|P_\perp A'_\perp z_n\|^2
+\frac1{N}\operatorname{tr}(P_\perp\Xi P_\perp)
+o(\|z_n\|^2).
\tag{W297}
$$
因此③的平均化方向由该二次型的负定性给出必要条件；④的危机化窗口由同一二次型在连续窗口上的累积为负并与 $\mathcal E_n=0$ 同时成立给出。两者是 (W294) 的局部推论，不是新判据；因 $A'_\perp$ 与 $\Xi$ 必须由具体闭环核、目标选择核 $\mu$ 和同步更新矩阵计算，故 (W297) 不提供无输入的普适相变阈值，也不以 $C_1$ 或 A/B/C 分型替代完整五步链。

#### 3.50.4 边界与核验

1. (W291)–(W297) 是方程形式层展开，新增的是显式漂移／协方差／方差平衡公式与五步方程接口，不是一般域闭合定理；$\mathrm{DD}_5^\mathrm{all}$ 仍开放。
2. 不修改 (W10) 概率规则、$K_i(B_i)$、$\mu_{i\to t}$、R1 删点、R2 传递因子或既有缺口编号；不建立与供需张量方案的统一桥。
3. (W292) 中的目标收入项按全体源节点求和，保留同步更新与无参考节点约定；不同源对同一目标的同时成功按账目转移相加，不从单源条件块外推。

### [构造] 3.51 含出生／R1 删点的一般方差递推与 W20 全局算子接口（W298–W304）

§3.50 的 (W294) 只在固定节点集 $V$ 上给出精确方差平衡，未把②出生与 R1 删点的集合变化纳入；W20 的剩余四项（出生全局时刻、目标重分配、第二事件步后的等待与删点吸收、跨胞腔拼接）也一直分散在各节的标量路径式里。本节给出两条无参数模拟的推进：其一，补齐含 R1 删点与出生的一步总体方差精确递推；其二，把全体同步过程写成带标记事件的全局次随机转移核，用路径和与更新方程统一给出首次出生、首次入环、首次删点的分布及它们的时间拼接。所有公式只使用 (W10) 与既有规则，不新增微规则，不给具体参数值。

#### 3.51.1 R1 删点与出生复合的方差递推（W298–W300）

**（1）删点的总体方差恒等式（W298）。** 设节点集 $V$（$|V|=N$）的 $\pi$ 读数为 $\{\pi_i\}_{i\in V}$，均值 $\bar\pi$、总体方差 $v_V$。对非空删点集 $D\subsetneq V$（$d:=|D|$，$1\le d<N$），记 $V^-=V\setminus D$、$N^-:=N-d$，并记删点集与留存集的均值／方差分别为 $(\bar\pi_D,v_D)$ 与 $(\bar\pi_R,v_R)$。由总体方差的全方差分解
$$
v_V=\frac{N^-}{N}v_R+\frac dN v_D+\frac{N^-d}{N^2}(\bar\pi_R-\bar\pi_D)^2
$$
反解得
$$
\boxed{\ 
v_{V^-}
=\frac{N}{N-d}v_V-\frac{d}{N-d}v_D
-\frac{d}{N}(\bar\pi_R-\bar\pi_D)^2.
\ }
\tag{W298}
$$
等价地，用留存集相对原均值的差 $\bar\pi_R-\bar\pi$ 写为
$$
v_{V^-}=\frac{N}{N-d}v_V-\frac{d}{N-d}v_D
-\frac{N}{d}(\bar\pi_R-\bar\pi)^2,
\tag{W298b}
$$
因为 $\bar\pi_R-\bar\pi=\frac dN(\bar\pi_R-\bar\pi_D)$。当 $d=N$ 时 $V^-=\varnothing$，约定 $v_{V^-}=0$，不套用上式。

**（2）删点—出生复合的一步方差递推（W299）。** 设先按 (W291) 对旧节点集 $V$ 执行全体同步操作，得到步后、删点前的 $\pi$ 读数 $\pi_i^\circ$ 与总体方差 $v^\circ=v_V+\Delta v_V$；这一期望增量由 (W294) 给出（无删点分支）。随后 R1 删去集合 $D$（$d=|D|$，$0\le d<N$），得留存集 $V^-=V\setminus D$ 及 $v_{V^-}$；再从留存集中取得 $b$ 个新节点组成 $B$（$b\ge0$），其 $\pi$ 读数均值为 $\bar\pi_B$、总体方差为 $v_B$。令 $N':=N-d+b$、$V':=V^-\sqcup B$。若 $N-d>0$，两次合并给出精确递推
$$
v_{V'}
=\frac{N-d}{N'}v_{\circ\setminus D}
+\frac{b}{N'}v_B
+\frac{(N-d)b}{(N')^2}(\bar\pi_B-\bar\pi_R)^2,
\tag{W299}
$$
其中 $v_{\circ\setminus D}$ 由 (W298) 作用于步后读数给出。将 (W298) 代入即得
$$
\boxed{\ 
\begin{aligned}
v_{V'}
={}&\frac{N}{N'}\Bigl(v_V+\Delta v_V\Bigr)
-\frac{d}{N'}v_D^\circ
-\frac{d(N-d)}{NN'}(\bar\pi_R^\circ-\bar\pi_D^\circ)^2\\
&+\frac{b}{N'}v_B
+\frac{(N-d)b}{(N')^2}(\bar\pi_B-\bar\pi_R^\circ)^2.
\end{aligned}
\ }
\tag{W299b}
$$
更稳妥的写法是保留两步复合形式 (W299)+(W298)，不把不同分母误并；当 $b=0$ 时 (W299) 退化为 (W298)，当 $d=0$ 时退化为 (W295)，当 $d=0,b=0$ 时退化为 (W294) 的确定性版本。若一次同步步既有删点又有出生，先删点再接入新节点只作**代数复合顺序**，不主张规则的物理先后；R1 判定与出生结果同源于 (W291) 的联合结果，因此取期望时须保留二者的相关性，不能把 $v_D,v_B,\bar\pi_R$ 当作独立随机量相乘。

**（3）结构符号与不宣称（W300）。** 由 (W298)，删点相对项满足
$$
v_{V^-}\le \frac{N}{N-d}v_V,
\tag{W300}
$$
因为右端扣除的两项均非负；但系数 $N/(N-d)>1$，所以删点后总体方差**绝对值可升可降**，不能把“删点”直接读作“平均化”或“危机化”。由 (W299)，出生对总体方差的增加项 $b v_B/N'+(N-d)b(\Delta\bar\pi)^2/(N')^2$ 恒非负，但与旧方差按 $1/N'$ 稀释同时发生，净符号仍由留存集和新生集的取值共同决定。故 (W298)–(W299) 只给精确递推与符号边界，不推出③或④的成立；无条件代入仍缺 $D,B$ 的联合分布与 $\bar\pi_D,\bar\pi_B,v_D,v_B$ 的规则值。

#### 3.51.2 全局标记转移核与 W20 的路径和（W301–W304）

**（1）带标记事件的次随机转移核（W301）。** 记 $\mathfrak S$ 为含节点集、边集与全部局部参数的可容许状态集。给定步 $\varsigma_n\to\varsigma_{n+1}$，按以下互斥优先标记划分四类事件：先看本步是否有新节点进入有向强连通分量（②入环扩大化，记 $E_R$）；若否，看是否有成功增殖出生（$E_B$）；若否，看是否有 R1 删点（$E_D$）；若皆无，记为中性步 $E_0$。第一步的转移核按此划分分解为
$$
\mathsf T_n=\mathcal Q_n+\mathcal R_n+\mathcal B_n+\mathcal D_n,
\tag{W301}
$$
其中 $\mathcal Q_n=\mathsf T_n\mathbf 1_{E_0}$，$\mathcal R_n,\mathcal B_n,\mathcal D_n$ 分别为先满足相应优先级的受限核；它们的总质量对每个 $\varsigma_n$ 相加为 $1$。这里优先级只为保证四类互不相交；若同一步同时出生与删点，其完整结果仍在 $\mathcal B_n$（或 $\mathcal R_n$）后的状态中保留，不把同时发生的事件删掉。该分解把 W20 的“出生—等待—入环—删点”放到同一条全局随机轨迹上，且不要求各步或各节点独立。

**（2）首次标记事件的路径和（W302）。** 对给定初态 $\varsigma_0$，记初始点质量为 $\nu_0:=\delta_{\varsigma_0}$，并定义前 $n$ 步均未发生标记事件的存活质量
$$
S_n:=\nu_0\mathcal Q_0\mathcal Q_1\cdots\mathcal Q_{n-1}\mathbf 1
\qquad(n\ge1),\qquad S_0:=1,
\tag{W302a}
$$
（这里核按行作用于测度，$\mathbf 1$ 为常值函数）。对 $m\ge1$，首次入环、首次出生、首次删点的概率质量分别为
$$
\begin{aligned}
p_R(m)&:=\nu_0\mathcal Q_0\cdots\mathcal Q_{m-2}\mathcal R_{m-1}\mathbf 1,\\
p_B(m)&:=\nu_0\mathcal Q_0\cdots\mathcal Q_{m-2}\mathcal B_{m-1}\mathbf 1,\\
p_D(m)&:=\nu_0\mathcal Q_0\cdots\mathcal Q_{m-2}\mathcal D_{m-1}\mathbf 1,
\end{aligned}
\tag{W302b}
$$
其中 $m=1$ 时空乘积取恒等。由 (W301) 的总质量守恒，
$$
S_{m-1}=S_m+p_R(m)+p_B(m)+p_D(m),
\tag{W302c}
$$
从而对所有 $M\ge1$
$$
\sum_{m=1}^{M}\bigl[p_R(m)+p_B(m)+p_D(m)\bigr]=1-S_M,
\tag{W302d}
$$
且进入标记事件的总概率为 $1-\lim_{M\to\infty}S_M\le1$；若极限为 $0$，三类首次事件几乎必发生且互斥地划分轨道。该式是 (W222)、(W239)–(W242) 的统一算子版本：不把步前条件概率当成常数乘积，不需任何独立性假设。

对“先出生后入环”的联合质量，直接按出生步 $n$ 与入环步 $m>n$ 分段：
$$
p_{B\to R}(m)
=\sum_{n=1}^{m-1}
\nu_0\mathcal Q_0\cdots\mathcal Q_{n-2}
\mathcal B_{n-1}
\Bigl[\mathcal Q_n\cdots\mathcal Q_{m-2}\mathcal R_{m-1}\mathbf 1\Bigr],
\tag{W302e}
$$
方括号表示从出生步后的状态出发继续传播到入环步。这给出 W20 的“出生—等待—入环”完整时间拼接的统一表达式；同样可写 $p_{B\to D},p_{R\to D}$ 等联合质量。它仍依赖 $\mathcal B_n,\mathcal D_n,\mathcal R_n$ 的具体状态相关核，故不提供闭式期望。

**（3）更新方程与预解式（W303）。** 在时间平移不变或冻结胞腔的局部情形 $\mathcal Q_n\equiv\mathcal Q,\mathcal B_n\equiv\mathcal B,\mathcal D_n\equiv\mathcal D,\mathcal R_n\equiv\mathcal R$，记
$$
r(\varsigma):=(\mathcal R\mathbf 1)(\varsigma),\qquad
b(\varsigma):=(\mathcal B\mathbf 1)(\varsigma),\qquad
d(\varsigma):=(\mathcal D\mathbf 1)(\varsigma),
$$
则先入环、先出生、先删点的概率函数满足更新方程
$$
\begin{aligned}
h_R(\varsigma)&=r(\varsigma)+(\mathcal Q h_R)(\varsigma),\\
h_B(\varsigma)&=b(\varsigma)+(\mathcal Q h_B)(\varsigma),\\
h_D(\varsigma)&=d(\varsigma)+(\mathcal Q h_D)(\varsigma),
\end{aligned}
\tag{W303a}
$$
其最小非负解由单调 Neumann 级数
$$
h_\star(\varsigma)=\sum_{k=0}^{\infty}(\mathcal Q^k \star)(\varsigma),
\qquad \star\in\{r,b,d\},
\tag{W303b}
$$
给出；当 $\|\mathcal Q\|<1$ 时级数绝对收敛并等于唯一有界解 $(I-\mathcal Q)^{-1}\star$，一般情形按非负级数取单调极限。任何首次标记事件的总等待时间 $\tau_\mathrm{mark}:=\min\{n\ge1:E_R\cup E_B\cup E_D\text{ 发生}\}$ 的截断期望为
$$
\mathbb E[\tau_\mathrm{mark}\wedge L]
=\sum_{n=0}^{L-1}(\mathcal Q^n\mathbf 1)(\varsigma_0),
\tag{W303c}
$$
若 $\sum_{n\ge0}(\mathcal Q^n\mathbf 1)(\varsigma_0)<\infty$ 则为有限期望，否则发散到 $+\infty$。因此 W20 的等待时间“闭式”问题在算子层被归结为使 $\mathcal Q^n\mathbf 1$ 可求和或给出其求和核；无需附加独立性或常数 hazard 假设。

**（4）W20 的边界与②的审计（W304）。** 由 (W301)–(W303)，W20 的四个分散接口现在合并为同一条全局路径和：
- 出生全局时刻分布：$p_B(m)$；
- 目标概率重分配 $\delta\eta$：仍以 §3.29 的参数化 $(\alpha_j,\pi_j)$（或等价重分配核）进入 $\mathcal B_n$ 的状态更新；
- 第二事件步之后的等待与 R1 删点吸收：$p_{B\to R},p_{B\to D}$ 及 $h_D$；
- 跨胞腔边界拼接：由 (W230)–(W247) 的块传播子嵌入 $\mathcal Q_n,\mathcal B_n,\mathcal D_n,\mathcal R_n$ 的核内，不再另设第二记忆核。
故 W20 由“分散的路径式”推进到“统一算子式”，但 $\mathcal Q_n,\mathcal B_n,\mathcal D_n,\mathcal R_n$ 的状态依赖核、具体参数与可求和界仍未由既有规则给出，故 W20 的**规则值／闭式分布**部分仍未闭合，$\mathrm{C}_{②}$ 与完整新核动力学生成仍未闭合；不得由 (W303b) 的形式收敛级数宣布②或 $\mathrm{DD}_5$ 已证。

#### 3.51.3 边界与核验

1. (W298)–(W300) 只给总体方差在删点与出生复合下的精确代数恒等式及符号界，不把“删点/出生”直接判定为③或④；不修改 W282/W285 审计与任何缺口编号。
2. (W301)–(W304) 的优先级划分只是互斥记账，不改变同步更新中同一步多事件同时发生的规则；也不引入调度核、参考节点或第二个记忆核。
3. 除 (W303b) 在 $\|\mathcal Q\|<1$ 下可作为形式预解式外，所有结论均为精确恒等式或单调极限；不把未求和的算子级数写成闭式等待分布。

### [构造] 3.52 由一般方差平衡导出的平均化充分条件与危机化窗口界（W305–W308）

§3.50 的 (W294) 是精确恒等式，但未给出“在什么条件下 $v_n$ 必然衰减、衰减到何残差底”。本节在不取具体参数、不做数值模拟的前提下，直接对 (W294) 做逐项上界，给出平均化的充分条件、残差底公式与④窗口的充分下界。所有条件都是**充分条件**，不是③／④的必要条件；常数须由具体模型给定，故不宣称③／④闭合。

#### 3.52.1 漂移强负与噪声有界下的平均化（W305）

在固定节点集 $V$（$N=|V|$）、一个平滑胞腔／参数域 $\mathcal D$ 内，假设存在常数 $\gamma>0,L\ge0,\sigma^2\ge0$，使对一切 $\varsigma\in\mathcal D$：
$$
\langle z,b(\varsigma)\rangle\le -\gamma\|z\|^2,
\qquad
\|P_\perp b(\varsigma)\|^2\le L^2\|z\|^2,
\qquad
\operatorname{tr}\!\bigl(P_\perp\Xi(\varsigma)P_\perp\bigr)\le \sigma^2,
\tag{W305a}
$$
其中 $z=\pi-\bar\pi\mathbf1$、$v=\|z\|^2/N$。代入精确方差平衡 (W294) 得
$$
\mathbb E[v_{n+1}-v_n\mid\mathcal F_n]
\le -\frac{\kappa}{N}v_n+\frac{\sigma^2}{N},
\qquad
\kappa:=2\gamma-L^2.
\tag{W305}
$$
故只要 $\kappa>0$ 且 $0<\kappa\le N$（使 $1-\kappa/N\ge0$），对任何步前状态在 $\mathcal D$ 内的轨道有
$$
\mathbb E[v_n\mid\varsigma_0]
\le \left(1-\frac{\kappa}{N}\right)^n v_0
+\frac{\sigma^2}{\kappa}\left[1-\left(1-\frac{\kappa}{N}\right)^n\right],
\tag{W305b}
$$
从而 $\mathbb E[v_n]$ 以速率 $1-\kappa/N$ 指数衰减到不超过 $\sigma^2/\kappa$ 的残差底。特别地，当 $\sigma^2=0$ 时 $\mathbb E[v_n]\le(1-\kappa/N)^n v_0\to0$，即该域内平均化成立。若 $\kappa>N$，仍可在每一步直接使用 (W305) 的单步负漂移，但指数形式应按实际系数处理，不能把负系数解释为概率；若 $0<\kappa\le N$ 则 (W305b) 为标准几何衰减。这里的 $\gamma,L,\sigma^2$ 只是 (W294) 的三项的界常数，不是新物理参数；是否落在某条具体轨道的 $\mathcal D$ 内须另行核验。

#### 3.52.2 线性化情形与谱量判据（W306）

在 (W297) 的局部线性化 $b\approx A'_\perp z$ 下，令
$$
\alpha:=-\max\operatorname{eig}\!\left(\frac{A'_\perp+(A'_\perp)^{\mathsf T}}{2}\right),
\qquad
\ell:=\|A'_\perp\|_2
$$
（若 $\alpha>0$ 即 $A'_\perp$ 的对称部分负定），并设局部噪声迹 $\operatorname{tr}(P_\perp\Xi P_\perp)\le\sigma^2$。在足够小的邻域内，二次余项可吸收进常数，得
$$
\kappa_A:=2\alpha-\ell^2>0
\quad\Longrightarrow\quad
\mathbb E[v_{n+1}-v_n\mid\mathcal F_n]
\le -\frac{\kappa_A}{N}v_n+\frac{\sigma^2}{N}+o(v_n).
\tag{W306}
$$
因此 $\alpha>\ell^2/2$ 是局部平均化的一个纯谱充分条件；当 $\sigma^2=0$ 且余项可忽略时 $v_n\to0$，当 $\sigma^2>0$ 时残差底为 $O(\sigma^2/\kappa_A)$。注意该条件比“$\rho(A'_\perp)<1$”更强且不同轴：$\rho<1$ 是离散线性映射的渐近稳定判据，而 (W306) 是针对总体方差的二次型收缩充分条件；两者不可互相冒充，且 (W306) 仍依赖局部化假设、$\sigma^2$ 与余项，不取代 (W249)–(W251) 的精确等价判据。

#### 3.52.3 ④窗口的充分界（W307）

在 (W305) 的条件下，对窗口 $n,\ldots,n+L-1$ 求和并取期望得
$$
\mathbb E[v_{n+L}-v_n\mid\mathcal F_n]
\le -\frac{\kappa}{N}\sum_{m=n}^{n+L-1}\mathbb E[v_m\mid\mathcal F_n]
+\frac{L\sigma^2}{N}.
\tag{W307}
$$
故若该窗口内有效扩大指示 $\mathcal E_m=0$（按 W258 口径），且
$$
\sum_{m=n}^{n+L-1}\mathbb E[v_m\mid\mathcal F_n]>\frac{L\sigma^2}{\kappa},
\tag{W307b}
$$
则 $\mathbb E[v_{n+L}-v_n\mid\mathcal F_n]<0$，从而 (W261) 的窗口方差下降条件成立；若 $\sigma^2=0$，则只需窗口内存在至少一个 $\mathbb E[v_m]>0$ 即可使右侧严格为负，此时 (W305) 的收缩直接给 (W261) 的窗口条件。该式只给④窗口的**充分条件**，不证明 $\mathcal E_m=0$ 的长期容量条件，也不证明③先于④或⑤，故不构成④闭合或相变证明。

#### 3.52.4 边界与核验

1. (W305)–(W307) 全部是 (W294) 的逐项上界推论；$\gamma,L,\sigma^2,\alpha,\ell$ 必须由具体核、目标选择核 $\mu$ 与噪声协方差给出，本节不赋值、不把充分条件写成必要条件。
2. 不把 $\rho(A'_\perp)<1$、(W306) 的 $\alpha>\ell^2/2$ 与②的展开核更新混为同一判据；不把 (W307) 的窗口下降当成④的完整判据或长期容量证明。
3. 不修改 $\mathrm{C}_{②}$–$\mathrm{C}_{⑤}$、$\mathrm{DD}_5$ 审计、既有缺口或两方案边界。

### [构造] 3.53 平均化域的首达时间界与残差底对④窗口的障碍（W309–W313）

§3.52 给出 (W305) 的几何衰减与 (W307) 的窗口充分界，但未回答两个方程层问题：进入平均化域后多快到达残差底附近，以及残差底是否容许 (W307) 意义的④窗口。本节只由 (W305) 做确定性不等式迭代与停机求和，不引入新参数、不做轨道模拟。

#### 3.53.1 残差底的几何收敛与首达时间期望（W309）

沿用 §3.52.1 的固定 $V,N$ 与域 $\mathcal D$，设 (W305) 在轨道离出 $\mathcal D$ 前成立，记
$$
c:=\frac{\sigma^2}{\kappa},\qquad r:=1-\frac{\kappa}{N}\in[0,1).
\tag{W309a}
$$
由 (W305) 直接迭代得
$$
\mathbb E[v_n]\le c+r^n(v_0-c)\qquad(n\ge0),
\tag{W309}
$$
等价地 $\mathbb E[v_{n+1}-c\mid\mathcal F_n]\le r(v_n-c)$。对任意 $\varepsilon>0$，定义首达停时 $\tau_\varepsilon:=\inf\{n\ge0:v_n\le c+\varepsilon\}$。若 $v_0>c+\varepsilon$，则在 $\{n<\tau_\varepsilon\}$ 上 $v_n-c>\varepsilon$，由 (W305) 对 $n\wedge\tau_\varepsilon$ 求和并取期望：
$$
\mathbb E[v_{\tau_\varepsilon\wedge M}]-v_0
\le -\frac{\kappa}{N}\mathbb E\!\left[\sum_{n=0}^{\tau_\varepsilon\wedge M-1}(v_n-c)\right]
\le -\frac{\kappa\varepsilon}{N}\mathbb E[\tau_\varepsilon\wedge M].
\tag{W309b}
$$
令 $M\to\infty$，由 $v_{\tau_\varepsilon\wedge M}\ge0$ 得
$$
\boxed{\ \mathbb E[\tau_\varepsilon]\le \frac{N v_0}{\kappa\varepsilon}.\ }
\tag{W309c}
$$
若 $v_0\le c+\varepsilon$ 则 $\tau_\varepsilon=0$。这只是首达某邻域的期望上界，不保证到达后停留；停留须另加不变域或吸引条件。

#### 3.53.2 零噪声超鞅最大不等式（W310）

当 $\sigma^2=0$ 时 $c=0$，(W305) 化为 $\mathbb E[v_{n+1}\mid\mathcal F_n]\le r v_n=(1-\kappa/N)v_n$，故 $\{v_n\}$ 为非负超鞅。由 Doob 最大不等式，对任意 $\lambda>0$ 与 $n\ge0$，
$$
\Pr\!\left(\max_{0\le m\le n}v_m\ge\lambda\right)\le\frac{v_0}{\lambda},
\qquad
\Pr\!\left(\sup_{m\ge0}v_m\ge\lambda\right)\le\frac{v_0}{\lambda}.
\tag{W310}
$$
它只约束偏离初值上方的概率，不推出平均化已完成；$\sigma^2>0$ 时 $v_n$ 不是超鞅，只能对 $v_n-c$ 使用条件期望压缩 (W309)，不能把 (W310) 直接搬用。

#### 3.53.3 残差底对④窗口的障碍与陷阱推论（W311–W312）

由 (W307)，若窗口 $n,\ldots,n+L-1$ 满足窗口方差下降的充分条件，则必有
$$
\sum_{m=n}^{n+L-1}\mathbb E[v_m\mid\mathcal F_n]>\frac{L\sigma^2}{\kappa}=Lc.
\tag{W311}
$$
因此若该窗口内逐时有 $\mathbb E[v_m\mid\mathcal F_n]\le c$（特别地若 $v_m\le c$ 路径上成立），则 (W307) 的前提不成立，不能判定该窗口为④意义下的危机窗口。等价地，任何满足 (W307) 充分条件的窗口，其内至少存在一步 $m$ 使 $\mathbb E[v_m\mid\mathcal F_n]>c$：④窗口必须包含高于残差底的方差偏移。

若进一步存在首达后的陷阱条件：从 $\tau_0$ 起轨道不离开 $\{v\le c\}$，则窗口内 $\mathbb E[v_m\mid\mathcal F_n]\le c$，与 (W311) 矛盾，故该陷阱下不存在满足 (W307) 充分条件的④窗口。对 $\varepsilon>0$，当窗口内 $v_m\le c+\varepsilon$ 时 (W307) 的右端仍可能超过 $Lc$，故陷阱 $\{v\le c+\varepsilon\}$ 不自动排除④窗口，只能给出“超过残差底的总余量 $>0$”这一必要条件。因此不能由 (W309) 的有限首达期望推出③先于④、长期④不可能或容量耗尽；它只把④的发生定位到残差底之上的偏移，并把③的局部到达时间量化为 (W309c)。

**W312 边界。** 上述结果为 (W305) 的直接推论，不闭合 $\mathrm{C}_{③}$、$\mathrm{C}_{④}$、$\mathrm{C}_{⑤}$ 或 $\mathrm{DD}_5$，不推出具体相变实例；$\gamma,L,\sigma^2$ 仍须由具体规则核给定，且轨道是否始终留在 $\mathcal D$、到达后是否停留、扩大容量是否耗尽均未证明。)

#### 3.53.4 核验与边界

1. (W309)–(W312) 是 (W305)、(W307) 的代数与停时推论，不新增概率规则、不赋值 $\gamma,L,\sigma^2$、不修改 W282/W285 审计。

### [构造] 3.54 变节点集的一般一步方差全通道恒等式与停时求和（W314–W317）

§3.50 的 (W294) 只对固定节点集成立，§3.51 的 (W298)–(W299) 只给逐实现恒等式；本节把二者合成一条对任意节点集变化都成立的一步期望恒等式，并给出停时累计形式。所有公式只由代数恒等式与条件期望得出，不赋值、不模拟。

#### 3.54.1 保集通道与变集通道的精确分解（W314）

固定步前状态 $\varsigma$，$V=V(\varsigma)$，$N=|V|$，$z=\pi-\bar\pi\mathbf1$。把本步结果分为两类：$K:=\{V'=V\}$（一步后节点集不变，含中性步与只改边／参数而不增删节点的情形）与 $\Delta:=\{V'\ne V\}$（本步有出生或 R1 删点；两者可同时发生）。记未归一化一阶、二阶增量矩
$$
\beta_K:=\mathbb E\!\left[\mathbf1_K\,\Delta\pi\mid\mathcal F_n\right],\qquad
M_K:=\mathbb E\!\left[\mathbf1_K\,\Delta\pi\,\Delta\pi^{\mathsf T}\mid\mathcal F_n\right],
\tag{W314a}
$$
其中 $\Delta\pi$ 只取 $V$ 上旧坐标。因为 $z\perp\mathbf1$，恒等式
$$
v'-v=\frac{2}{N}\langle z,\Delta\pi\rangle+\frac{1}{N}\|P_\perp\Delta\pi\|^2
\qquad(\text{在 }K\text{ 上})
$$
逐实现成立，取期望得
$$
\boxed{\ 
\mathbb E\!\left[\mathbf1_K(v_{n+1}-v_n)\mid\mathcal F_n\right]
=\frac{2}{N}\langle z,\beta_K\rangle
+\frac{1}{N}\operatorname{tr}\!\left(P_\perp M_KP_\perp\right).
\ }
\tag{W314}
$$
因此对全事件，
$$
\mathbb E[v_{n+1}-v_n\mid\mathcal F_n]
=\frac{2}{N}\langle z,\beta_K\rangle
+\frac{1}{N}\operatorname{tr}\!\left(P_\perp M_KP_\perp\right)
+\mathbb E\!\left[\mathbf1_\Delta(v_{n+1}-v_n)\mid\mathcal F_n\right].
\tag{W314b}
$$
当 $K$ 为全事件时，取 $\beta_K=\mathbf1p$、$M_K=\mathbb E[\Delta\pi\Delta\pi^{\mathsf T}]$ 即退回 (W294)；当 $\mathbf1_\Delta=1$ 时保集项为零。注意 $M_K$ 是未归一化二阶矩，不能写成 $\beta_K\beta_K^{\mathsf T}$（除非先除以 $p_K$ 再作条件协方差），也不能丢掉 $K$ 的概率质量；出生／删点通道的方差变化不在 (W314a) 中，必须由 (W314b) 的最后一项承接。

#### 3.54.2 变集通道的加法矩账目（W315）

对任一实现，记留存集 $S:=V\cap V'$、出生集 $B:=V'\setminus V$、删点集 $D:=V\setminus V'$，其基数 $s,b,d$ 满足 $N'=s+b=N-d+b$。对平方和 $Q:=\sum_{i\in V}\pi_i^2$、和 $S_1:=\sum_{i\in V}\pi_i$ 与计数 $N$，逐实现有加法恒等式
$$
\begin{aligned}
Q' - Q
&=\sum_{i\in S}\bigl[(\pi_i^+)^2-\pi_i^2\bigr]
+\sum_{j\in B}(\pi_j^+)^2-\sum_{i\in D}\pi_i^2,\\
S_1' - S_1
&=\sum_{i\in S}(\pi_i^+-\pi_i)
+\sum_{j\in B}\pi_j^+-\sum_{i\in D}\pi_i,\\
N'&=N-d+b.
\end{aligned}
\tag{W315}
$$
而 $v=\frac{Q}{N}-\left(\frac{S_1}{N}\right)^2$。把 (W315) 代入得变集通道的精确表达式
$$
v_{n+1}-v_n
=\frac{Q+\Delta Q}{N+\Delta N}
-\left(\frac{S_1+\Delta S_1}{N+\Delta N}\right)^2
-\frac{Q}{N}+\left(\frac{S_1}{N}\right)^2,
\tag{W315b}
$$
其中 $\Delta N=b-d$。它与 (W299b) 是同一恒等式的两种写法：$Q,S_1,N$ 是可加量，适合逐事件取期望；$v$ 的分母含随机 $N'$，不能把 $\mathbb E[1/N']$ 拆成 $1/\mathbb E[N']$。因此全通道一步方程 (W314b) 与加法账目 (W315) 联合使用，不引入新的集合平均量。

#### 3.54.3 停时累计方差恒等式（W316）

对任意停时 $\tau$（关于 $\{\mathcal F_n\}$）与截断 $M\ge0$，将 (W314b) 沿 $n=0,\ldots,\tau\wedge M-1$ 求和并取期望，得精确累计恒等式
$$
\mathbb E[v_{\tau\wedge M}]-v_0
=\mathbb E\sum_{n=0}^{\tau\wedge M-1}\left[
\frac{2}{N_n}\langle z_n,\beta_{K,n}\rangle
+\frac{1}{N_n}\operatorname{tr}\!\left(P_{\perp,n}M_{K,n}P_{\perp,n}\right)
+\mathbb E\!\left[\mathbf1_{\Delta,n}(v_{n+1}-v_n)\mid\mathcal F_n\right]\right].
\tag{W316}
$$
特别地，取 $\tau=\tau_F:=\inf\{n:\varsigma_n\in\mathcal A_F\}$ 时，左端是到达 $F$ 槽位前的期望方差差；右端给出到达前各步保集二次型与变集跳变的累计占用。该式只是精确账目：要由此判断 $\mathrm{C}_{③}$／$\mathrm{C}_{④}$ 或 $\mathrm{C}_{⑤}$，仍须知道 $\tau_F$ 的分布、$K$ 与 $\Delta$ 通道的规则值以及变集项的正负；它不证明 $\tau_F<\infty$，不证明到达前方差单调下降，也不闭合 W20、$\mathrm{C}_{②}$–$\mathrm{C}_{⑤}$、$\mathrm{DD}_5$ 或相变。

**W317 边界。** (W314)–(W316) 是 (W294)、(W298)、(W299)、(W301) 的精确合并，不含新规则、新参数或数值；它把“含出生／删点的一般一步方差平衡”写成了全事件恒等式与停时求和形式，但 $\beta_K,M_K$、变集项的联合分布与首个 $F$ 命中时间仍未由规则层给出。

#### 3.54.4 核验与边界

1. (W314)–(W316) 不修改既有概率规则、缺口编号与 W282/W285 审计；不把未归一化矩 $M_K$ 与条件协方差混同。

### [构造] 3.55 标记核的规则级有限和表达与出生／连接边际矩（W318–W321）

§3.51 的 $\mathcal Q_n,\mathcal R_n,\mathcal B_n,\mathcal D_n$ 与 §3.54 的 $\beta_K,M_K$ 一直以抽象核记；本节把 W301 的四类标记核写成 W10 概率与 W291 母方程的有限和，并给出出生数、连接成功数的精确边际矩。只做有限和重写，不引入新微规则，不把抽象核误认为已算出闭式分布。

#### 3.55.1 四类标记核的规则级有限和（W318）

固定步前态 $\varsigma\in\mathfrak S$，令 $\Omega(\varsigma):=\prod_{i\in V(\varsigma)}\Omega_i$ 为一步联合结果集；当局部乘积态成立时
$$
P(\omega\mid\varsigma)=\prod_{i\in V(\varsigma)}p_i(\omega_i\mid\varsigma),
\tag{W318a}
$$
一般相关情形仍以母方程 (W291) 的 $P(\omega\mid\varsigma)$ 为准。对每个 $\omega$，按 W301 优先级定义互斥指示 $\chi_0,\chi_R,\chi_B,\chi_D$（和恒为 $1$），并记 $\varsigma'=\Phi_\omega(\varsigma)$。则
$$
\begin{aligned}
(\mathcal Q_n f)(\varsigma)&=\sum_{\omega\in\Omega(\varsigma)}P(\omega\mid\varsigma)\chi_0(\omega;\varsigma)f(\Phi_\omega(\varsigma)),\\
(\mathcal R_n f)(\varsigma)&=\sum_{\omega}P(\omega\mid\varsigma)\chi_R(\omega;\varsigma)f(\Phi_\omega(\varsigma)),\\
(\mathcal B_n f)(\varsigma)&=\sum_{\omega}P(\omega\mid\varsigma)\chi_B(\omega;\varsigma)f(\Phi_\omega(\varsigma)),\\
(\mathcal D_n f)(\varsigma)&=\sum_{\omega}P(\omega\mid\varsigma)\chi_D(\omega;\varsigma)f(\Phi_\omega(\varsigma)),
\end{aligned}
\tag{W318}
$$
且各核总质量为 $p_e(\varsigma)=\sum_\omega P(\omega\mid\varsigma)\chi_e(\omega;\varsigma)$，$\sum_ep_e=1$。这把 W301 的抽象核分解落实为 W10 概率表的有限和；但 $P$、$\Phi_\omega$ 与指示 $\chi_e$ 仍依赖 $\varsigma$，故 (W318) 是规则级精确表达，不是闭式分布。

#### 3.55.2 出生数与连接成功数的边际矩（W319）

对节点 $i$，记本步“发生一次成功增殖并生出新节点”的指示为 $I_i^B(\omega):=\mathbf1\{\omega_i=\text{增成且 }f(\omega_i)\in\mathcal K_i(B_i)\}$，其单点概率为
$$
\alpha_i(\varsigma):=\Pr(I_i^B=1\mid\varsigma)
=q_{i,\text{增}}\sum_{f\in\mathcal K_i(B_i)}\rho_i(f).
\tag{W319a}
$$
记本步“节点 $i$ 成功连接一条出边”的指示为 $I_i^C(\omega)$，其概率为
$$
\beta_i(\varsigma):=\Pr(I_i^C=1\mid\varsigma)
=q_{i,\text{连}}\sum_{t\in\mathcal E_i^\circ(\varsigma)}\mu_{i\to t}.
\tag{W319b}
$$
记本步出生总数 $N_n^B:=\sum_iI_i^B$、成功连接总数 $N_n^C:=\sum_iI_i^C$。由期望线性得
$$
\mathbb E[N_n^B\mid\varsigma]=\sum_i\alpha_i,\qquad
\mathbb E[N_n^C\mid\varsigma]=\sum_i\beta_i,
\tag{W319c}
$$
无条件依赖相关性。对出生数，记 $P_{ij}^{BB}:=\Pr(I_i^B=I_j^B=1\mid\varsigma)$，则精确方差为
$$
\operatorname{Var}(N_n^B\mid\varsigma)
=\sum_i\alpha_i(1-\alpha_i)+2\sum_{i<j}\bigl(P_{ij}^{BB}-\alpha_i\alpha_j\bigr).
\tag{W319d}
$$
局部乘积态下 $P_{ij}^{BB}=\alpha_i\alpha_j$，交叉项消失，得 Poisson–二项方差 $\sum_i\alpha_i(1-\alpha_i)$；一般相关态不得丢弃交叉项。同理，连接成功数的方差由 $P_{ij}^{CC}:=\Pr(I_i^C=I_j^C=1\mid\varsigma)$ 给出同型公式。

#### 3.55.3 节点数增量与边增量的一步期望（W320）

记 $N_n=|V_n|$，$N_n^D:=\sum_i\mathbf1\{R_i^\mathrm{after}(\omega)<E_i\}$ 为本步 R1 删点数（删除判定按 W227 的层剩余阈值）。则节点数一步精确增量为
$$
N_{n+1}-N_n=N_n^B-N_n^D
\quad\Longrightarrow\quad
\mathbb E[N_{n+1}-N_n\mid\varsigma]
=\sum_i\alpha_i-\sum_i\Pr(R_i^\mathrm{after}<E_i\mid\varsigma).
\tag{W320a}
$$
记图 $G_n=(V_n,A_n)$，$A_n$ 为有向边集；本步成功连接新增边数即 $N_n^C$，删点集 $D_n$ 移除所有至少一个端点在 $D_n$ 中的边。记 $E_\mathrm{rem}(D_n)$ 为这些被移除的边数，则
$$
|A_{n+1}|-|A_n|=N_n^C-E_\mathrm{rem}(D_n)
\quad\Longrightarrow\quad
\mathbb E[|A_{n+1}|-|A_n|\mid\varsigma]
=\sum_i\beta_i-\mathbb E[E_\mathrm{rem}(D_n)\mid\varsigma].
\tag{W320b}
$$
若删点仅按点集计且图在步前固定，$E_\mathrm{rem}(D)=\sum_{i\in D}\deg_{G}(i)-|A(D)|$（内边被度数和计两次，故减一次），但删点与同一步连接结果相关时必须以联合结果取期望，不能把 $\mathbb E[E_\mathrm{rem}]$ 分解为独立乘积。此式只给节点与边计数的边际漂移，不给出新核矩阵块、分型或覆盖性。

#### 3.55.4 边界与核验（W321）

(W318)–(W320) 只把 W301 的标记核、W222–W224 的出生计数与图边计数写成规则级有限和与精确矩；$\alpha_i,\beta_i$ 仍依赖状态 $\varsigma$（$q,\rho,\mu,B$ 随步演化），$\Pr(R_i^\mathrm{after}<E_i)$ 依赖同一步联合结果，故未给出闭式分布、可求和界或完整新核动力学生成，不闭合 W20、$\mathrm{C}_{②}$–$\mathrm{C}_{⑤}$、$\mathrm{DD}_5$ 或相变。


### [构造] 3.56 W20 生成时刻与入环等待的算子生成函数（W322–W326）

§3.51 的 (W302)–(W303) 只给逐时刻路径和与预解式记号，§3.55 只给单步边际矩。本节把“首次标记事件在何时发生”“先出生后到首次入环的等待”和“出生后状态上随机新核块的分布”写成统一的生成函数与预解式关系，并明确其有限性与边界；不假定时间齐次、不假定 $\|\mathcal Q\|<1$、不做轨道模拟。

#### 3.56.1 首次标记事件时间的生成函数（W322）

沿用 (W301) 的互斥标记核 $\mathcal Q_n,\mathcal R_n,\mathcal B_n,\mathcal D_n$ 与 (W302) 的 $p_e(n)$（$e=R,B,D$）。定义生成函数
$$
G_e(z):=\sum_{n\ge1}z^np_e(n),\qquad G_0(z):=\sum_{n\ge1}z^n p_0(n),
\tag{W322a}
$$
其中 $p_0(n):=\nu_0\mathcal Q_0\cdots\mathcal Q_{n-1}\mathbf1$ 为前 $n$ 步均中性且第 $n+1$ 步才发生事件的边缘项；对 $|z|<1$，由 $0\le p_e(n)\le1$ 绝对收敛。若标记核冻结为常核（记为 $\mathcal Q,\mathcal E$），则形式预解式给出
$$
\boxed{\ 
G_e(z)=z\,\nu_0(I-z\mathcal Q)^{-1}\mathcal E\mathbf1
=\nu_0\sum_{k\ge0}z^{k+1}\mathcal Q^k\mathcal E\mathbf1
\ }
\tag{W322}
$$
在 $\|z\mathcal Q\|<1$ 绝对成立；在 $|z|<1$ 时按 $\sum_{k<N}$ 逐项收敛到 $G_e(z)$。对时变核，写成有限和加余项：
$$
G_e(z)=\sum_{n=1}^Nz^np_e(n)+R_{e,N}(z),\qquad
|R_{e,N}(z)|\le\frac{|z|^{N+1}}{1-|z|}\quad(|z|<1),
\tag{W322b}
$$
因为 $0\le p_e(n)\le1$。特别地 $G_e(1)=\sum_{n\ge1}p_e(n)=\Pr(\tau_e<\infty)$，可以小于 $1$；$G_e(z)$ 的系数只给首次标记事件的分布，不等于永久吸收概率，也不推出 $\mathbb E[\tau_e]<\infty$。

#### 3.56.2 先出生后入环的两阶段生成函数（W323）

设首次标记事件是出生且发生在第 $n$ 步（$n\ge1$），出生后的状态测度为
$$
d\mu_n^B:=\nu_0\mathcal Q_0\cdots\mathcal Q_{n-2}\mathcal B_{n-1},\qquad p_B(n)=d\mu_n^B\mathbf1.
\tag{W323a}
$$
出生后转入受禁于再次标记事件的等待核 $\widetilde{\mathcal Q}_n,\widetilde{\mathcal R}_n,\widetilde{\mathcal B}_n,\widetilde{\mathcal D}_n$（均由同一 W301 规则在出生后状态空间上定义，不另设第二套规则）。对 $m\ge n+1$，定义“第 $n$ 步出生、第 $m$ 步首次再入环”的联合质量
$$
p_{B\to R}(n,m):=
d\mu_n^B\,\widetilde{\mathcal Q}_n\cdots\widetilde{\mathcal Q}_{m-2}\,\widetilde{\mathcal R}_{m-1}\mathbf1,
\tag{W323b}
$$
（$m=n+1$ 时中间乘积为空，直接为 $d\mu_n^B\widetilde{\mathcal R}_n\mathbf1$）。两阶段生成函数为数
$$
G_{B\to R}(z):=\sum_{n\ge1}\sum_{m\ge n+1}z^mp_{B\to R}(n,m).
\tag{W323c}
$$
它只统计“先出生、之后首次再入环”，不含出生前已入环或出生后先删点的路径；因此
$$
\sum_{n,m}p_{B\to R}(n,m)\le\sum_np_B(n),\qquad
G_{B\to R}(1)=\Pr(\tau_B<\tau_R\text{ 且出生后首次标记事件为入环}),
\tag{W323d}
$$
这里 $\tau_B,\tau_R$ 按 W301 的优先标记定义。若前段核冻结为 $(\mathcal Q,\mathcal B)$、后段核冻结为 $(\widetilde{\mathcal Q},\widetilde{\mathcal R})$ 且前后状态空间可直积分解，则对 $|z|$ 足够小有因子化
$$
G_{B\to R}(z)
=\bigl[z\,\nu_0(I-z\mathcal Q)^{-1}\mathcal B\bigr]
\bigl[z(I-z\widetilde{\mathcal Q})^{-1}\widetilde{\mathcal R}\mathbf1\bigr].
\tag{W323}
$$
对时变核不能把两段各自代入预解式后相乘，只能保留 (W323c) 的双重乘积级数；上式也不等于已经求出入环时刻的闭式分布。

#### 3.56.3 出生时刻条件测度与新核随机块更新（W324）

当 $p_B(n)>0$ 时，定义出生时刻条件测度 $d\nu_n^B:=d\mu_n^B/p_B(n)$，它是出生后状态空间上的概率测度。记 §3.25–§3.26 在给定出生后状态 $\varsigma$ 上由 (W193)–(W200) 得到的新核更新矩阵为 $\widehat{\mathcal K}_{C'}(z;\varsigma)$（$z$ 为边谱延迟变量；此处只把它当作状态的可测矩阵值函数）。则出生时刻的新核更新分布由
$$
\mathbb E\!\left[\widehat{\mathcal K}_{C'}(z)\mid \tau_B=n\right]
=\int\widehat{\mathcal K}_{C'}(z;\varsigma)\,d\nu_n^B(\varsigma),
\tag{W324a}
$$
给出，模型对全部出生时刻的加权（次概率）矩阵更新为
$$
\sum_{n\ge1}\int\widehat{\mathcal K}_{C'}(z;\varsigma)\,d\mu_n^B(\varsigma)
=\mathbb E\!\left[\mathbf1_{\{\tau_B<\infty\}}\widehat{\mathcal K}_{C'}(z;\varsigma_{\tau_B})\right].
\tag{W324}
$$
若核冻结且 $\|\mathcal Q\|<1$，其全概率版本可写为 $\nu_0(I-\mathcal Q)^{-1}\mathcal B$ 作用在矩阵值函数上；时变或 $\|\mathcal Q\|\ge1$ 时只保留 (W324) 的级数形式。该式把“新核在随机出生时刻生成”表述为对条件测度的矩阵积分，但 $\widehat{\mathcal K}_{C'}(z;\varsigma)$ 的规则值、旧块参数漂移与跨胞腔时长仍需由 W198–W200 与 §3.33／§3.36 给出，故不闭合 W20 或 $\mathrm{C}_{②}$。

#### 3.56.4 截断等待期望与有限性条件（W325）

首次标记停时 $\tau:=\inf\{n\ge1:\text{第 }n\text{ 步发生任一标记事件}\}$ 的截断期望由尾和给出：
$$
\mathbb E[\tau\wedge L]
=\sum_{n=0}^{L-1}\Pr(\tau>n)
=\sum_{n=0}^{L-1}\nu_0\mathcal Q_0\cdots\mathcal Q_{n-1}\mathbf1.
\tag{W325a}
$$
若核冻结为 $\mathcal Q$ 且 $\|\mathcal Q\|<1$，则
$$
\mathbb E[\tau]=\nu_0(I-\mathcal Q)^{-1}\mathbf1\le\frac{\|\nu_0\|}{1-\|\mathcal Q\|}<\infty,
\tag{W325}
$$
且尾概率满足 $\Pr(\tau>n)\le\|\nu_0\|\,\|\mathcal Q\|^n$。反之，$\|\mathcal Q\|=1$ 时级数可能发散或收敛到无穷，不能由形式记号 $(I-\mathcal Q)^{-1}$ 推出有限等待；$\tau$ 的有限期望也不等于 $\tau$ 有几何分布或出生率常数。

#### 3.56.5 边界与核验（W326）

(W322)–(W325) 只是 W301–W303 与 W193–W200 的生成函数／预解式重写：它们把 W20 的出生时刻分布、先出生后入环等待和随机新核块更新统一到同一算子框架，但不给出时变核的闭式预解式、$\|\mathcal Q\|<1$ 的验证、$\mu$ 与 $\rho$ 的规则值、完整新核动力学或跨胞腔拼接；故不闭合 W20、$\mathrm{C}_{②}$–$\mathrm{C}_{⑤}$、$\mathrm{DD}_5$ 或相变。


### [构造] 3.57 新节点局部块三角性与秩一反馈的恒等消去（W327–W330）

§3.25 的 (W193)–(W197) 把新节点对旧边界核的更新写成秩一项 $c_\Sigma xy^{\mathsf T}$，并留下“$c_\Sigma$ 是否恒为零”的判据问题。本节直接由 (W193) 的局部块 $d$ 的三角结构证明：在 (W177) 的同步平滑胞腔一阶 Jacobian 层，该秩一项**恒等于零**，从而把②的新核更新精确归约为旧块参数漂移 (W199)，不含新节点内部反馈项。这是既有块的精确代数推论，不修改 (W193)–(W200) 的定义或概率规则。

#### 3.57.1 局部块 $d$ 的三角结构与 $\gamma_{31}\equiv0$（W327）

把 (W193) 的局部块按坐标 $(B_\star,q_{\star,\text{增}},q_{\star,\text{连}})$ 写成
$$
d=
\begin{pmatrix}
1&-\alpha_\star^{\mathsf T}\\[2pt]
0&J_\star^{qq}
\end{pmatrix},
\qquad
\alpha_\star^{\mathsf T}:=
\begin{pmatrix}P_\star+\mathcal C_\star,&P_\star+\mathcal E_\star\end{pmatrix},
\tag{W327a}
$$
其中 $J_\star^{qq}$ 为 $2\times2$ 矩阵。于是对任意 $z$，$zI_3-d$ 仍是同型块上三角矩阵，其逆也是块上三角矩阵：
$$
(zI_3-d)^{-1}=
\begin{pmatrix}
(z-1)^{-1}&*\\[2pt]
0&(zI_2-J_\star^{qq})^{-1}
\end{pmatrix},
\tag{W327b}
$$
这里 $*$ 表示不必写出的右上块；关键是左下块恒为零。因此 (W195) 中的标量
$$
\gamma_{31}(z):=\bigl[(zI_3-d)^{-1}\bigr]_{31}=0
\qquad(\forall z\text{ 在预解集内}),
\tag{W327}
$$
进而
$$
c_\Sigma(z)=\frac{\gamma_{31}(z)}{1-\rho_H(z)\gamma_{31}(z)}=0.
\tag{W327c}
$$
这不是某组参数的偶然抵消，而是 W177 中 $q$ 行对 $B$ 列导数为零所导致的块三角性；只要扩张后仍在同一平滑胞腔内、按 (W177) 取一阶同步 Jacobian，就有 (W327)。

#### 3.57.2 新核更新归结为旧块参数漂移（W328）

把 (W327c) 代入 (W196) 得
$$
\widehat{\mathcal K}_{C'}(z)=\widehat{\mathcal K}_C(z)+0\cdot x(z)y(z)^{\mathsf T}
=\widehat{\mathcal K}_C(z),
\tag{W328a}
$$
即新节点局部块、$b,c,e,f$ 与耦合向量 $x,y$ 在该一阶层不通过秩一项改变边界核；它们的作用只进入扩张后块矩阵的特征因子（见 W329）。若再加入 §3.26 的旧块参数漂移，则由 (W199)–(W200)
$$
\widehat{\mathcal K}_{C'}(z)
=\widehat{\mathcal K}_0(z)
+\Delta A+(\Delta B+B_0R_0\Delta D)RC_0+(B_0+\Delta B)R\Delta C,
\tag{W328}
$$
其中 $\Delta A,\Delta B,\Delta C,\Delta D$ 由 (W198) 的 $\delta P_i,\delta\mathcal C_i,\delta\mathcal E_i,\delta J_i^{qq},\delta\eta_{j\to i}$ 给出，$R=(zI-(D_0+\Delta D))^{-1}$。故在 (W177) 一阶层，**②新核生成的唯一通道是旧块参数漂移 $\Delta M_\mathrm{old}$**；新节点自身的 $d$ 块只乘一个特征因子而不改变边界核值。若旧节点参数不变，则 $\widehat{\mathcal K}_{C'}=\widehat{\mathcal K}_0$，即出生本身（不加旧目标重分配与新边）在边界核的一阶层不改变核。

#### 3.57.3 特征因子简化与新节点单位模（W329）

由 $c_\Sigma=0$，§3.25 的特征行列式标量因子 (W197) 化为
$$
\det\Sigma(z)\left[1-c_\Sigma(z)\,y(z)^{\mathsf T}A_K(z)^{-1}x(z)\right]
=\det\Sigma(z)
=\det(zI_3-d).
\tag{W329a}
$$
再由 (W327a) 的块三角性，
$$
\det(zI_3-d)=(z-1)\det(zI_2-J_\star^{qq}).
\tag{W329}
$$
因此新节点加入同步块矩阵后，其局部特征多项式只贡献一个 $z=1$ 的 $B_\star$ 单位因子与 $J_\star^{qq}$ 的两个 $q$ 特征根，不再通过 $c_\Sigma$ 与旧隐藏反馈 $\rho_H$ 耦合；旧隐藏块的作用只保留在 $\widehat{\mathcal K}_C$ 的块 Schur 补中。此结论只在 (W177) 一阶平滑胞腔块结构下成立，不能外推到跨阈值、$q$ 行对 $B$ 导数非零或非线性跳跃的情形。

#### 3.57.4 对②的口径与核验（W330）

(W327)–(W329) 把 §3.25 的秩一反馈在同步平滑胞腔一阶层消去，纠正“新节点内部 $d$ 通过 $c_\Sigma$ 改变旧边界核”的误读：在该层 $c_\Sigma\equiv0$，②的核变化只能由 (W198)–(W199) 的旧块参数漂移产生，而 $\delta P_i,\delta\mathcal C_i,\delta\mathcal E_i,\delta J_i^{qq},\delta\eta_{j\to i}$ 的出生时刻取值仍须由归一化重分配、目标可行集与 W201–W203 规则给出；故这不闭合 W20、$\mathrm{C}_{②}$–$\mathrm{C}_{⑤}$、$\mathrm{DD}_5$ 或相变。


### [构造] 3.58 新节点加入后的目标重分配诱导旧块增量（W331–W334）

§3.57 把②在第一阶层的核更新归结为旧块参数漂移 $\Delta A,\Delta B,\Delta C,\Delta D$，而 (W198) 又把这些增量归结为 $\delta P_i,\delta\mathcal C_i,\delta\mathcal E_i,\delta J_i^{qq},\delta\eta_{j\to i}$。本节只推进其中可由目标概率重分配直接写出的两项 $\delta\mathcal E_i,\delta\eta_{j\to i}$，并说明它们如何进入 (W328)；不虚构 $P_i,\mathcal C_i,J_i^{qq}$ 的跨胞腔规则值。

#### 3.58.1 目标重分配对 $\eta$ 与 $\mathcal E$ 的精确增量（W331）

设旧节点源 $j$ 在加入新节点 $\star$ 前的可行目标集为 $C_j^-$，加入后为 $C_j^+=C_j^-\cup\{\star\}$（若同时有旧目标掉出可行集，须改用 §3.29 带前后指示的 (W212)–(W213)，不能只用本段的增广式）。沿用 (W212)–(W213)
$$
\alpha_j:=\mu_{j\to\star}^+,\qquad
\Delta_{j\to i}:=\mu_{j\to i}^+-\mu_{j\to i}^-,
$$
则归一化给出精确守恒
$$
\sum_{i\in C_j^-}\Delta_{j\to i}=-\alpha_j.
\tag{W331a}
$$
在旧节点维持能 $E_i$ 不随目标集改变（$E_i^+=E_i^-=E_i$）时，目标收入系数 $\eta_{j\to i}=E_i\tilde\mu_{j\to i}$ 的增量为
$$
\delta\eta_{j\to i}=E_i(\tilde\mu_{j\to i}^+-\tilde\mu_{j\to i}^-)
=E_i\Delta_{j\to i}\qquad(i\in C_j^-),
\tag{W331b}
$$
而新目标项为 $\eta_{j\to\star}^+=E_\star\alpha_j$。若 $E_i$ 本身因节点状态改变而改变，则须把 (W331b) 换成完整乘积差
$$
\delta\eta_{j\to i}=E_i^+\Delta_{j\to i}+(E_i^+-E_i^-)\mu_{j\to i}^-,
\tag{W331b'}
$$
不能只保留 $E_i\Delta$ 一项。

同理，对源节点 $i$ 的连接期望成本
$$
\mathcal E_i=\sum_{t\in C_i^-}\mu_{i\to t}^-E_t
$$
加入新目标 $\star$ 后，在旧目标维持能不变时
$$
\mathcal E_i^+-\mathcal E_i^-
=\sum_{t\in C_i^-}\Delta_{i\to t}E_t+\alpha_iE_\star.
\tag{W331}
$$
用守恒 (W331a) 可改写为
$$
\Delta\mathcal E_i
=\alpha_iE_\star-\sum_{t\in C_i^-}\alpha_i^{(t)}E_t
$$
仅当采用“旧目标相对权重保持”附加约定 $\Delta_{i\to t}=-\alpha_i\mu_{i\to t}^-$ 时成立；一般情形必须保留逐项 $\Delta_{i\to t}$，不能把 $\Delta\mathcal E_i$ 写成单一 $\alpha_i$ 乘常数的形式。若旧可行集有掉出项，还需加入相应的边界项，并使用 (W212)–(W213) 的带指示版本。

#### 3.58.2 旧块增量的规则表达（W332）

在 §3.57 (W328) 的旧块漂移中，按 (W198)
$$
\delta(P_i+\mathcal E_i)=\delta P_i+\Delta\mathcal E_i,\qquad
\delta(P_i+\mathcal C_i)=\delta P_i+\delta\mathcal C_i.
\tag{W332a}
$$
其中对非增殖父节点的旧节点，加入新节点不改变其 $K_i(B_i)$、$\rho_i$ 和 $P_i$，故在这些节点上
$$
\delta P_i=0,\qquad \delta\mathcal C_i=0,
\tag{W332b}
$$
而 $\Delta\mathcal E_i$ 由 (W331) 给出；对增殖父节点或同一步发生自身事件的节点，$\delta P_i,\delta\mathcal C_i,\delta J_i^{qq}$ 还包含其自身事件引起的状态变化，不能由纯目标重分配式覆盖，须回到 W291 的联合结果与 W198 的定义。于是对非父节点旧块，$\Delta M_\mathrm{old}$ 的节点块可直接写成
$$
(\Delta M_\mathrm{old})_{ij}=
\begin{pmatrix}
0&0&-\delta_{ij}\Delta\mathcal E_i+(1-\delta_{ij})E_i\Delta_{j\to i}\\[2pt]
0&\delta_{ij}(\delta J_i^{qq})_{11}&\delta_{ij}(\delta J_i^{qq})_{12}\\[2pt]
0&\delta_{ij}(\delta J_i^{qq})_{21}&\delta_{ij}(\delta J_i^{qq})_{22}
\end{pmatrix},
\tag{W332}
$$
其余块元与 (W198) 一致；这里只写出由目标重分配直接确定的部分。

#### 3.58.3 代入两张旧块核更新式（W333）

把 (W332) 给出的 $\Delta A,\Delta B,\Delta C,\Delta D$ 代入 §3.57 的 (W328)：
$$
\widehat{\mathcal K}_{C'}(z)
=\widehat{\mathcal K}_0(z)
+\Delta A+(\Delta B+B_0R_0(z)\Delta D)R(z)C_0
+(B_0+\Delta B)R(z)\Delta C,
\tag{W333}
$$
得到在同步平滑胞腔一阶层由“目标重分配 $( \alpha_j,\Delta_{j\to i})$”驱动的显式核更新路径。它把 §3.57 的抽象旧块漂移与 §3.29 的目标重分配参数连接起来：给定任意允许的 $(\alpha,\Delta)$ 与 $E_i,E_t,E_\star,\delta J_i^{qq},\delta P_i,\delta\mathcal C_i$，即可按 (W331)–(W332) 逐块计算 $\Delta M_\mathrm{old}$，再按 (W333) 得新核。若采用“旧目标相对权重保持”约定，则 $\Delta_{j\to i}=-\alpha_j\mu_{j\to i}^-$，(W331)–(W332) 进一步化为 $\alpha_j$ 的线性表达；但该约定仍只是附加选择，不是主模型归一化的必然结果。

#### 3.58.4 边界与核验（W334）

(W331)–(W333) 只把旧块漂移中的 $\Delta\mathcal E_i,\delta\eta_{j\to i}$ 用目标重分配参数显式写出，并代入 (W328)；$\alpha_j,\Delta_{j\to i}$ 仍须由具体允许的 $\mu$ 给定，$\delta P_i,\delta\mathcal C_i,\delta J_i^{qq}$ 对父节点及同一步事件相关，跨胞腔／非线性层还可能破坏 (W177) 的一阶块结构。因此不闭合 W20、$\mathrm{C}_{②}$–$\mathrm{C}_{⑤}$、$\mathrm{DD}_5$ 或相变。


### [构造] 3.59 目标重分布诱导的 $\delta J_i^{qq}$ 变分恒等式（W335–W338）

§3.58 把旧块增量中的 $\delta\mathcal E_i,\delta\eta_{j\to i}$ 写成目标重分配表达，但旧块 $q$-$q$ 块仍含 $\delta J_i^{qq}$。本节只由 (W177) 的 $J_i^{qq}$ 公式对目标概率表取精确变分，给出 $\delta J_i^{qq}$ 的显式表达；不把 $J_\omega,\mathbf y_\omega$ 的具体局域式当作新规则，不虚构数值。

#### 3.59.1 分支表的变分恒等式（W335）

记节点 $i$ 的局部结果集为 $\Omega_i$，其概率 $p_{i,\omega}(q;\mu)$ 依赖本节点倾向 $q=(q_\text{增},q_\text{连})$ 与目标概率 $\mu$；记 $J_\omega$ 与 $\mathbf y_{i,\omega}$ 为 (W95) 中结果 $\omega$ 的局域 $q$-更新矩阵与结果—状态向量，它们在固定分支类型下不随目标概率 $\mu$ 改变。由 (W177)
$$
J_i^{qq}(\mu)
=(1-\lambda)\left[\sum_{\omega\in\Omega_i}p_{i,\omega}(\mu)J_\omega
+\sum_{\omega\in\Omega_i}\mathbf y_{i,\omega}\bigl(\nabla_q p_{i,\omega}(\mu)\bigr)^{\mathsf T}\right].
\tag{W335a}
$$
把加入新目标 $+$ 后的结果集统一写成 $\Omega_i^+$，并在旧结果上令 $\delta p_\omega:=p_\omega^+-p_\omega^-$、$\delta\mathbf y_\omega:=\mathbf y_\omega^+-\mathbf y_\omega^-$，约定新目标结果在旧表中 $p_\omega^-=0$。则对目标概率重分布（保持分支类型与 $\Omega^+$ 固定）有精确差分恒等式
$$
\boxed{\ 
\delta J_i^{qq}
=(1-\lambda)\sum_{\omega\in\Omega_i^+}\left[
p_\omega^+J_\omega^+ +\mathbf y_\omega^+(\nabla_qp_\omega^+)^{\mathsf T}
-p_\omega^-J_\omega^- -\mathbf y_\omega^-(\nabla_qp_\omega^-)^{\mathsf T}
\right].
\ }
\tag{W335b}
$$在 $\delta J_\omega=0,\delta\mathbf y_\omega=0$（目标重分布不改变各结果内禀局域参数）时，(W335b) 化为
$$
\delta J_i^{qq}
=(1-\lambda)\sum_{\omega\in\Omega_i^+}
\left[\delta p_\omega J_\omega+\mathbf y_\omega(\nabla_q\delta p_\omega)^{\mathsf T}\right].
\tag{W335}
$$
这里 $\delta p_\omega$ 必须逐结果取变分；不能只对总成功概率 $\sum_t\mu_{i\to t}$ 求导而丢掉不同目标 $t$ 对应的不同 $J_t,\mathbf y_t$。

#### 3.59.2 加入新目标 $\star$ 的特殊化（W336）

在简单增广 $C_i^+=C_i^-\cup\{\star\}$、旧目标均仍可行且 $q,\rho$ 局部冻结时，连接成功结果 $t$ 的概率为 $p_t=q_\text{连}\mu_{i\to t}$，其梯度 $\nabla_qp_t=\mu_{i\to t}e_2$（$e_2=(0,1)^{\mathsf T}$ 对应 $q_\text{连}$）；连接失败结果为 $p_\mathrm{fail}=q_\text{连}(1-\sum_{t\in C_i^+}\mu_{i\to t})$。由守恒 $\sum_{t\in C_i^-}\Delta_{i\to t}+\alpha_i=0$，失败概率及其梯度不变：$\delta p_\mathrm{fail}=0$。故
$$
\delta p_t=q_{i,\text{连}}\Delta_{i\to t},\qquad
\nabla_q(\delta p_t)=\Delta_{i\to t}e_2
\quad(t\in C_i^-),
$$
$$
p_\star^+=q_{i,\text{连}}\alpha_i,\qquad
\nabla_qp_\star^+=\alpha_ie_2.
\tag{W336a}
$$
代入 (W335b) 得
$$
\delta J_i^{qq}
=(1-\lambda)
\left[
\sum_{t\in C_i^-}\Delta_{i\to t}\bigl(q_{i,\text{连}}J_t+\mathbf y_t e_2^{\mathsf T}\bigr)
+\alpha_i\bigl(q_{i,\text{连}}J_\star+\mathbf y_\star e_2^{\mathsf T}\bigr)
\right],
\tag{W336}
$$
若 $J_t,\mathbf y_t$ 也随目标可行状态变化，还须加上相应的 $\delta J_t,\delta\mathbf y_t$ 项；若旧目标掉出可行集，须把 $\Delta_{i\to t}$ 替换为 (W212)–(W213) 的带指示增量，且失败项不再为零。若采用“旧目标相对权重保持”约定 $\Delta_{i\to t}=-\alpha_i\mu_{i\to t}^-$，则 (W336) 化为 $\alpha_i$ 的单一加权差：
$$
\delta J_i^{qq}\big|_\mathrm{rel}
=(1-\lambda)\alpha_i
\left[
(q_{i,\text{连}}J_\star+\mathbf y_\star e_2^{\mathsf T})
-\sum_{t\in C_i^-}\mu_{i\to t}^-\bigl(q_{i,\text{连}}J_t+\mathbf y_t e_2^{\mathsf T}\bigr)
\right],
\tag{W336b}
$$
但该式仍只是附加约定下的特例，不是主模型普遍公式。

#### 3.59.3 与旧块增量及核更新的接通（W337）

把 (W336) 代入 (W332) 的 $q$-$q$ 块，旧块增量 $\Delta M_\mathrm{old}$ 的 $\delta J_i^{qq}$ 部分便由目标重分配参数 $(\alpha,\Delta)$ 与分支矩阵 $J_t,\mathbf y_t$ 显式给出；再代入 (W333) 即得完整的旧块漂移核更新路径：
$$
\widehat{\mathcal K}_{C'}(z)
=\widehat{\mathcal K}_0(z)
+\Bigl[\Delta A+\Delta B R_0\Delta D\,RC_0+B_0R_0\Delta D\,RC_0+\Delta B\,R\Delta C+B_0R\Delta C\Bigr]_{W332,W336}.
\tag{W337}
$$
其中方括号表示按 (W328)、(W332)、(W336) 的定义逐块代入，不是新的独立公式或额外假设。该式表明：在固定平滑胞腔与线性化层，②的旧块漂移现在只剩 $\delta P_i,\delta\mathcal C_i$ 的父节点／同一步事件贡献与分支表 $J_t,\mathbf y_t$ 的给定值；所有由目标重分布驱动的部分已由 $(\alpha,\Delta)$ 显式参数化。但这些参数与父节点增量仍须由具体允许的模型轨迹和 W291 联合结果给出，故仍不闭合 W20 或 $\mathrm{C}_{②}$。

#### 3.59.4 边界与核验（W338）

(W335)–(W337) 是 (W177) 的精确变分与 (W331)–(W333) 的代入，不含新规则、新参数或数值。$\Omega_i$、$J_\omega,\mathbf y_\omega$ 的局域显式仍属 W95 既有定义；$q,\rho,\mu$ 的状态依赖、父节点 $\delta P,\delta\mathcal C$ 与跨阈值非线性均未由本节闭合，不推出 W20、$\mathrm{C}_{②}$–$\mathrm{C}_{⑤}$、$\mathrm{DD}_5$ 或相变。


### [构造] 3.60 父节点阈值增量 $\delta\mathcal C_i$ 的精确表达与旧块闭合收束（W339–W342）

到位 (W336)，旧块旧块元的剩余不确定量集中在 $\delta P_i$ 与 $\delta\mathcal C_i$。本节直接由主模型定义 $P_i=hn_i$ 与 $\mathcal C_i=\sum_{k=1}^{K_i(B_i)}\rho_i(F_i+k)hk$、$K_i(B_i)=\lfloor(B_i)_+/h\rfloor$ 写出其精确增量；只做规则代数，不引入新规则。

#### 3.60.1 阈值计数增量的精确公式（W339）

对旧节点 $i$，记加入新节点前后快照的余额为 $B_i^-,B_i^+$，阈值计数为 $K_i^\pm:=K_i(B_i^\pm)=\lfloor(B_i^\pm)_+/h\rfloor$，并记
$$
c_{ik}:=\rho_i(F_i+k)\,hk,\qquad k\in\mathbb Z_{>0}.
$$
若 $F_i$ 在快照比较中不变（定义 12、14：旧节点频率不因新增目标或子节点出生而改写），则
$$
\mathcal C_i^+-\mathcal C_i^-
=\sum_{k=1}^{K_i^+}c_{ik}-\sum_{k=1}^{K_i^-}c_{ik}
=\sum_{k=1}^{\max(K_i^+,K_i^-)}
\bigl(\mathbf1_{\{k\le K_i^+\}}-\mathbf1_{\{k\le K_i^-\}}\bigr)c_{ik}.
\tag{W339}
$$
等价地，若 $K_i^+\ge K_i^-$，$\delta\mathcal C_i=\sum_{k=K_i^-+1}^{K_i^+}c_{ik}$；若 $K_i^+<K_i^-$，$\delta\mathcal C_i=-\sum_{k=K_i^++1}^{K_i^-}c_{ik}$。此式是精确的有限和恒等式；当 $K_i^+=K_i^-$ 时 $\delta\mathcal C_i=0$，即使余额 $B_i$ 改变但未跨越 $h$ 的整数阈值也不改变 $\mathcal C_i$。

#### 3.60.2 旧节点 $P_i$ 与同步步内 $K_i^\pm$ 的规则来源（W340）

在定义 12、14 的规则层，旧节点产出流量 $P_i=hn_i$ 中 $n_i$ 不因新增目标或子节点出生而改变，故对旧节点 $i\in V_\mathrm{old}$
$$
\delta P_i=0.
\tag{W340a}
$$
余额 $B_i^+$ 由该全局同步步内节点 $i$ 的实际结果与全部入边收入决定；按定义 12 的账目，可写为
$$
B_i^+=B_i^- -E_i
+P_i I_i^\mathrm{prod}
-hK_{i,\mathrm{dev}} I_i^\mathrm{bud}
-\sum_{t\in V_\mathrm{old}\cup\{\star\}}E_t I_{i\to t}^\mathrm{succ}
+E_i\sum_{j\ne i}I_{j\to i}^\mathrm{succ},
\tag{W340b}
$$
其中 $I_i^\mathrm{prod},I_i^\mathrm{bud}$ 为节点 $i$ 本步产出、增殖成功指示，$K_{i,\mathrm{dev}}=f-F_i$ 为本次增殖偏离量，$I_{i\to t}^\mathrm{succ}$ 为成功连接目标 $t$ 的指示，$I_{j\to i}^\mathrm{succ}$ 为源 $j$ 成功连入 $i$ 的指示（同一步互斥结果由 W10 与优先级给出）。若只考察“旧节点均为非父节点且未执行成功连接”的简化情形，则 $B_i^+=B_i^- -E_i+P_iI_i^\mathrm{prod}+E_i\sum_{j\ne i}I_{j\to i}^\mathrm{succ}$；一般情形必须保留 (W340b) 的全部项，不能把余额变化简化为单纯的入边收入。由 (W340b) 取 $K_i^+=\lfloor(B_i^+)_+/h\rfloor$、$K_i^-=\lfloor(B_i^-)_+/h\rfloor$，再代入 (W339) 即得父节点与所有旧节点的精确 $\delta\mathcal C_i$。

#### 3.60.3 旧块增量的完全规则参数化（W341）

结合 (W331)、(W336)、(W340)，对旧节点 $i\in V_\mathrm{old}$ 有
$$
\delta P_i=0,\qquad
\delta\mathcal C_i=\sum_{k=1}^{\max(K_i^+,K_i^-)}
\bigl(\mathbf1_{\{k\le K_i^+\}}-\mathbf1_{\{k\le K_i^-\}}\bigr)c_{ik},
$$
$$
\delta\mathcal E_i=\sum_{t\in C_i^-}\Delta_{i\to t}E_t+\alpha_iE_\star,\qquad
\delta\eta_{j\to i}=E_i\Delta_{j\to i},
\tag{W341a}
$$
其中 $\delta\mathcal E_i$ 在旧目标掉出可行集时须按 (W212) 补指示项，$\delta J_i^{qq}$ 按 (W336) 代入；旧节点频率 $F_i$ 与维持能 $E_i$ 在规则层不变。从而 (W198) 的旧块增量 $\Delta M_\mathrm{old}$ 与 (W199)–(W200)/(W328)/(W333)/(W337) 的核更新中不再出现任何未被命名的“旧块增量规则值”：所有块元均由
$$
\bigl(K_i^-,K_i^+,\;(\alpha_i,\Delta_{i\to t})_{t\in C_i^-},\;J_t,\mathbf y_t\bigr)
\tag{W341b}
$$
这些显式变量表出；其中 $K_i^\pm$ 由 (W340b) 的同步步结果给出，$(\alpha_i,\Delta)$ 由允许的 $\mu$ 给出，$J_t,\mathbf y_t$ 属 W95 既有分支表。新节点的耦合 $r_i=E_i\tilde\mu_{\star\to i}$、$s_j=E_\star\tilde\mu_{j\to\star}$ 与局部块 $d$ 仍按 (W193) 与定义 12 的出生首步快照给定。故在扩张后冻结平滑胞腔一阶层，$\widehat{\mathcal K}_{C'}$ 的全部代数输入现已参数化写清。

#### 3.60.4 边界与核验（W342）

(W339)–(W341) 只是把 $\mathcal C_i$ 的规则定义与 (W198)、(W333)、(W336) 逐项代入；$K_i^\pm$ 的联合分布、同一步多节点出生/删点/收入相关仍由 W20 与 §3.51–§3.56 的规则级核处理。不据此宣布 W20 已闭合、$\mathrm{C}_{②}$ 完整闭合、$\mathrm{C}_{③}$–$\mathrm{C}_{⑤}$、$\mathrm{DD}_5$ 或任何具体相变情形已证；跨出平滑胞腔的二阶余项、阈值跳变时的 $B$ 单位模响应与 $q$ 更新非线性仍未纳入。


### [构造] 3.61 新节点耦合向量 $r,s$ 与局部块 $d$ 的显式组装（W343–W346）

§3.60 把旧块增量全部块元写清后，剩余的是新节点边界列／行与局部块。本节只按 (W176)–(W177)、(W193) 与定义 12 写出它们，不新增规则。

#### 3.61.1 边界耦合向量（W343）

对旧切口 $\partial\sqcup H$ 及新节点 $\star$，由 (W177) 的 $B$ 行非对角元 $E_i\tilde\mu_{\star\to i}$（旧节点 $i$ 的 B 行对 $q_{\star,\text{连}}$ 列）以及 $E_\star\tilde\mu_{j\to\star}$（新节点 B 行对旧节点 $j$ 的 $q_{j,\text{连}}$ 列），(W193) 中的向量 $\mathbf r_\partial,\mathbf r_H,\mathbf s_\partial,\mathbf s_H$ 逐项为
$$
(\mathbf r_\partial)_{i}=E_i\tilde\mu_{\star\to i}\quad(i\in\partial),\qquad
(\mathbf r_H)_{t}=E_t\tilde\mu_{\star\to t}\quad(t\in H),
\tag{W343a}
$$
$$
(\mathbf s_\partial)_{j}=E_\star\tilde\mu_{j\to\star}\quad(j\in\partial),\qquad
(\mathbf s_H)_{t}=E_\star\tilde\mu_{t\to\star}\quad(t\in H),
\tag{W343b}
$$
其中 $\tilde\mu_{a\to b}=\mu_{a\to b}\mathbf1_{\{b\in\mathcal E_a^\circ(\mathcal R_\mathrm{live},B_a)\}}$ 按同一扩张后快照读取（注意源是 $\star$ 时用 $B_\star$，源是旧节点时用各自 $B_j$）。因此 $b=\mathbf r_\partial e_3^{\mathsf T}$、$e=\mathbf r_He_3^{\mathsf T}$、$c=e_1\mathbf s_\partial^{\mathsf T}$、$f=e_1\mathbf s_H^{\mathsf T}$ 的所有非零元都只是允许目标核 $\mu$ 与扩张后余额可行指示的乘积，不含额外待定耦合常数。

#### 3.61.2 新节点局部块（W344）

按定义 12、19–21 与 (W176)，新节点局部块在任意冻结快照为
$$
d(B_\star,\mu_\star)=
\begin{pmatrix}
1&-(P_\star+\mathcal C_\star(B_\star))&-(P_\star+\mathcal E_\star(B_\star,\mu_\star))\\
0&(J_\star^{qq})_{11}&(J_\star^{qq})_{12}\\
0&(J_\star^{qq})_{21}&(J_\star^{qq})_{22}
\end{pmatrix},
\tag{W344a}
$$
其中
$$
\mathcal C_\star(B_\star)=\sum_{k=1}^{K_\star(B_\star)}\rho_\star(F_\star+k)\,hk,\qquad
\mathcal E_\star(B_\star,\mu_\star)=\sum_{t\in\mathcal E_\star^\circ(\mathcal R_\mathrm{live},B_\star)}\mu_{\star\to t}E_t,
\tag{W344b}
$$
$P_\star=hn_\star$、$E_\star=hk_\mathrm{birth}$ 由出生结果给定，$J_\star^{qq}$ 由 W95 分支表与 $q_\star$ 给出。特别地，在出生首步 $B_\star=0$ 有 $K_\star(0)=0$、$\mathcal E_\star^\circ=\varnothing$，故 $\mathcal C_\star=0,\mathcal E_\star=0$，于是
$$
d_\star^0=
\begin{pmatrix}
1&-P_\star&-P_\star\\
0&(J_\star^{qq})_{11}&(J_\star^{qq})_{12}\\
0&(J_\star^{qq})_{21}&(J_\star^{qq})_{22}
\end{pmatrix},
\tag{W344c}
$$
与 §3.27 的出生首步快照 (W202) 一致；首步后 $B_\star$ 与可行目标集变化时仍用一般式 (W344a)–(W344b)，不得把 (W344c) 冻结到后续步骤。

#### 3.61.3 全块组装（W345）

扩张后同步 Jacobian 的完整 $3(|V_\mathrm{old}|+1)$ 阶块矩阵现可写成
$$
M_{C'}^\mathrm{syn}=
\begin{pmatrix}
A_0+\Delta A&B_0+\Delta B&b\\
C_0+\Delta C&D_0+\Delta D&e\\
c&f&d
\end{pmatrix},
\tag{W345a}
$$
其中 $\Delta A,\Delta B,\Delta C,\Delta D$ 由 (W198) 与 (W341) 给出，$b,c,e,f$ 由 (W343) 给出，$d$ 由 (W344a) 给出。相应地，
$$
\widehat{\mathcal K}_{C'}(z)
=\widehat{\mathcal K}_0(z)
+\Delta A+\bigl(\Delta B+B_0R_0(z)\Delta D\bigr)R(z)C_0
+(B_0+\Delta B)R(z)\Delta C
+\bigl[\text{按 (W196) 的秩一项；本一阶层由 (W327) 恒为零}\bigr],
\tag{W345b}
$$
即在同步平滑胞腔一阶层直接化为前三项之和（与 (W328)、(W333)、(W337) 一致）。式 (W343)–(W345) 把“给定扩张后快照、$B_\star$、$\mu$”到完整新核的代数路径逐项写全。

#### 3.61.4 边界与核验（W346）

(W343)–(W345) 仍是**条件于扩张后冻结快照与给定状态**的精确代数组装：$\mu$ 不唯一、$K_\star(B_\star)$ 与可行集随余额和旧图演化、出生时刻和后续等待时间仍由 W20／§3.51–§3.56 的随机核决定；跨阈值、删点、再次出生和二阶余项不在其中。故仍不闭合 W20、$\mathrm{C}_{②}$–$\mathrm{C}_{⑤}$、$\mathrm{DD}_5$ 或任何具体相变情形；固定步长仍为 $T$，全体既有节点同步更新，切口只是代数分块而非参考节点。


## 4 与主模型的逐项对应

| 主模型对象或规则 | 波函数方案读法 | 对应关系 |
|:---|:---|:---|
| 节点参数 $F_i$、$E_i=hF_i$、$L_i^\text{固有}=c/F_i$ | 节点参数与相位基准 $u_i$，不是操作本征值 | (W25)–(W28)；$F_i$ 出现在分支定义域与能量账目 |
| 操作选择概率 $q_{i,\text{产}},q_{i,\text{增}},q_{i,\text{连}}$ | 三个本征分支的模方 | (W6)，$\hat{\mathsf A}_i$ 由 (W1) 定义 |
| 频率谱 $\rho_i(f)$ | 增分支内部概率幅模方 $\lvert a_i(f)\rvert^2$ | (W4)–(W5) |
| 剩余余额 $B_i=\widetilde R_i^{(-)}$ | 经 $K_i(B_i)$ 进入增殖成功频带，经 $r_{i,\mathrm{bud}}(B_i)$ 进入连接可行投影，并经 R1 进入存活门槛 | (W2)、(W10)、(W30)–(W33)、(W40) |
| 长度像 $\mathcal R_\mathrm{live}$（当前存活节点弦集合的长度像，不是实现域本身） | 决定连接分支的候选支撑；不直接进入增殖成功频带 | (W2)–(W4)、(W17)、(W30)–(W32)、(W40)；关联 `CQM_探索_节点弦_集合论分析.md` §1.1 |
| 增殖成功条件 $1\le k\le K_i(B_i)$ | 增分支内按 $1\le k_\mathrm{dev}\le K_i(B_i)$ 投影 | (W10)、(W14)–(W16) |
| 目标选择核 $\mu_{i\to t}$ | 连分支内部概率幅模方 $\lvert g_{i\to t}\rvert^2$ | (W4)–(W5)、(W17) |
| 成功连接条件 $t\in\mathcal E_i^\circ(\mathcal R_\mathrm{live},B_i)$ | 连分支内按 $\mathcal E_i^\circ(\mathcal R_\mathrm{live},B_i)$ 投影 | (W2)、(W10)、(W17)–(W18)、(W33) |
| 产出流量 $P_i=hn_i$ 与长度像 $L_i=c/n_i$ | 产分支唯一结果与长度像读出 | (W11)–(W12) |
| R2 分配比 $r_e$、路径乘积、闭路和乐 | 连接成功后的分配振幅与和乐读出，不是操作概率分支 | (W19)–(W24) |
| 五类结果概率 | 三分支模方及内部投影 | (W10)，与主模型一致 |
| 多体势波函数与三类拓扑 | 无环连接型按拓扑序条件乘积；闭环型用切开—闭合算符并由闭环分块消元给出记忆核；混合型按强连通分量压缩图作块状条件乘积 | (W41)–(W64) |
| 闭环相位量子化与回路谱行列式 | 闭环传递幅给出离散相位条件；边转移矩阵给出谱行列式、原始回路 Zeta 与对数迹展开 | (W65)–(W79) |
| 闭环记忆核与边转移谱对接 | 分块消元给出记忆核生成函数的固定点方程；单闭环上边转移 $L$ 次幂给 $\mathcal H_C$ 与特征方程 $\lambda^L=\mathcal H_C$；一般图对接有条件 | (W80)–(W86) |
| 一般图的边空间端口核 | 对边转移矩阵按端口集 $O$ 与隐藏边集 $H$ 分块，Schur 补给出边空间切口核 $\widehat{\mathcal K}^\mathrm{e}_O$；反馈边集下核为有限和，回路 Zeta 化为 $\lvert O\rvert$ 维端口核行列式 | (W87)–(W93) |
| 节点状态核—边空间核接口与顶点约化 | 由定义 12–21、命题 5 与 R2 显式识别平滑胞腔及固定结果分支下的 $A,B,C,D$ 与 $J_{w\xi}$；给出字面逐项同一化的结构障碍、反例与平滑胞腔延迟核消光；给出四块交织充分条件、有限 Hankel 充要判据、最小实现筛除、Mori–Zwanzig Volterra 初滑移与顶点约化行列式 | (W94)–(W110)；条件、反例与边界见 §3.11；不改 (W10) 概率测度与主模型缺口状态 |
| 差异动力学五步链与波方案接口 | 按五步完整判据槽位 $\mathrm{DD}_5\iff\mathrm{D0}\wedge\mathrm{C}_{①}\wedge\mathrm{C}_{②}\wedge\mathrm{C}_{③}\wedge\mathrm{C}_{④}\wedge\mathrm{C}_{⑤}$ 列槽位：①偏差坐标、②图谱增广、③闭环谱隙与记忆核、④危机化率读数、⑤新形式 $F$（无波侧判据，闭路谱只读内部谱、共振与衰减）；$\mathrm{D0}\wedge C_1$ 只作阶段槽位，给出②的拓扑见证与③的偏差扇区候选 | (W111)–(W116)；仅为条件性接口，不给出 $\mathrm{C}_{①}$–$\mathrm{C}_{⑤}$、②的新核动力学生成、平均模全局条件、$\mathrm{DD}_5$ 结论或 GRH，见 §3.12 |
| 节点弦记忆核 A/B/C 分型与单指数退化 | 给定标量读出 $\mathcal O_A$ 与 $(w_\alpha,\tau_\alpha,\lambda)$ 后，以闭环矩阵 $M_\mathrm{av}$ 的谱、核极点区间分布与标量读出留数重述 A 全负实根单调节（原表旧称“未相变型”）、B 过冲—过零型、C 振荡型及重根边界；单指数判别式 $1-4\lambda\tau$ 给三退化情形 | (W117)–(W122)；仅固定旧核谱—留数状态分类与条件嵌入，不改变节点弦原表口径、不推出 §7.4 虚轴零点谱、共享核归一化或完整 $C_1$，也不由旧核分型宣布相变结论，见 §3.13 |
| 记忆核离散步长—留数与非标量读出接口（条件模型） | 在固定标量闭环模型上，梯形法／Cayley 步把连续根 $r_k$ 映为 $\varpi_k=f_{\Delta t}(r_k)$，保持谱投影、Jordan 尺寸与模态权重 $c_{r_k}$；离散特征多项式 $Q_{\Delta t}$ 与映射极点区间保持 A/B/C 根型；单指数 A 型正性—单调性有精确窗口 $\Delta t\le2\sqrt{\tau/\lambda}$，多通道线性读出用矩阵留数 $\mathsf R_k$ 并须逐通道核对 $\ell^{\mathsf T}\mathsf R_kb$ | (W123)–(W129)；仅 (W117) 的条件性离散化与线性留数，不是事件计数步离散 Volterra 递推，不推出完整 $C_1$ 或 $\mathrm{DD}_5$，见 §3.13.4 |
| 能动张量原型的波侧二阶矩读出接口（条件性） | 给定逐结果五通道零和读出 $x_i(\omega)\in H$、非负耦合 $G_{ij}$、$\beta_\mathrm{gr}$ 与 $d_\mathrm{norm}^\mathrm{gr}$ 后，由波侧模方概率 (W4)/(W10) 定义单节点一、二阶矩 (W130)，给出 $\mathbb E[\xi\xi^{\mathsf T}]$、$\mathbb E[\mathcal Q^\Psi]$ 在一般联合分布与乘积态下的协方差分解 (W131)–(W132)，并重排为 DF6.3 型三项原型 (W133)–(W134)；含等度／共同协方差／$S_5$ 等变情形与不坍缩说明 | (W130)–(W134)；仅条件性读出，不推出五通道账目、$A_4/C_4$、温度数值或物理 $T_{\mu\nu}$，不建立两方案统一桥，见 §3.14 |
| 逐结果五通道账目读出的规则实现与二阶矩闭式（条件性规范读出） | 给定执行节点前态与主模型单步层账目更新，取单事件层增量 $\Delta x_i(\omega)=E_i\rho_\text{持}+P_iZ_i\rho_\text{产}+Y_i\rho_\text{支}$ 为读出：与主模型层账目逐项一致，由 (W10) 概率给出 $\mu_i,\nu_i$ (W136)、均值 (W137)、协方差闭式与 $A_i\Sigma_iA_i^{\mathsf T}$ (W138)、迹读出 (W139)；$\mathsf C_i\succeq0$、秩 $\le2$、支撑于 $\operatorname{span}\{\rho_\text{产},\rho_\text{支}\}$，不自动 $S_5$ 等变 | (W135)–(W139)；仅执行节点单事件层增量，不覆盖目标节点收入转移、节点间联合读出、跨事件步传播、$S_5$ 生成或物理 $T_{\mu\nu}$，不建立统一桥，见 §3.15 |
| 单全局步多节点联合读出与交叉协方差（条件性） | 条件于执行节点 $i$ 被选中后，按 H3 联合读出执行节点 (W135)、目标收入 $X_t=c_tI_t\tau_\text{收}$ 与其余节点零 (W140)；给出均值 (W141)、目标与交叉协方差块 (W142)、真实单步联合下的 $\mathbb E[\xi\xi^{\mathsf T}]$ (W143)、$\mathbb E[\mathcal Q^\Psi]$ (W144)、条件原型 (W145) 及相对乘积态 (W134) 的交叉协方差修正 (W146) | (W140)–(W146)；条件于执行节点被选中，不含调度核、跨事件步传播、读出规范比较、$S_5$ 生成或物理 $T_{\mu\nu}$，不建立统一桥，见 §3.16 |
| 状态给定下的调度混合读出与跨事件步累计协方差接口（条件性） | 对任意给定归一化调度核 $\kappa_\mathrm{sch}(i\mid\varsigma_n)$，将 §3.16 的条件块按核混合，给出 $\bar{\mathsf m}_a$ (W147)、$\bar{\mathsf C}_{ab}$ (W148，含组内平均与组间均值差项)、状态给定下的 $\mathbb E[\xi\xi^{\mathsf T}\mid\varsigma_n]$ 与 $\mathbb E[\mathcal Q^\Psi\mid\varsigma_n]$ (W149)；区分单层五通道流与历史累计读出 $\mathsf S_a^{(N)}$ (W150)，给出累计协方差精确恒等式 (W151) 与时间平均缩放 (W152) | (W147)–(W152)；只给给定调度核下的恒等式，不推导 $\kappa_\mathrm{sch}$ 形式、平稳分布或闭合状态转移；不决定层／累计读出的物理选择，不推出 $G_{ij}$／$\beta_\mathrm{gr}$／$\rho_T$、物理 $T_{\mu\nu}$ 或 $S_5$，不建立统一桥，见 §3.17 |
| 固定图时间窗内的层平均、时均与累计原型比较（条件性） | 在固定 $V,N_v,G_{ab},\beta_\mathrm{gr},d_\mathrm{norm}^\mathrm{gr}$ 的 $N$ 步窗口内，定义二次均值泛函 $\Phi_G$ 与线性协方差泛函 $\mathcal L_G$，给出时均均值差额 (W153)、协方差块差额 (W154)、窗内时均原型与层平均原型之差 (W155)、累计与时均原型的 $N^2$ 比例 (W156)、无跨步相关退化 (W157) 与宽平稳块自协方差形式 (W158) | (W153)–(W158)；只作同一原型函数在三种时间尺度上的代数比较，不决定物理时间尺度取舍，不推导 $\kappa_\mathrm{sch}$、状态转移、出生／删点或闭合递推，不推出 $G_{ij}$／$\beta_\mathrm{gr}$／$\rho_T$、物理 $T_{\mu\nu}$ 或 $S_5$，见 §3.18 |
| 全体节点同步更新的单一记忆核读出协方差接口（条件性） | 固定步长 $T$ 为频率 $1$ 对应的周期，每一步所有既有节点同步更新；把 W56–W60 的同一闭环传递写成全体节点同步一步矩阵 $M_n$，以状态噪声与读出噪声的联合协方差块给出状态协方差递推 (W161)、同一步读出协方差 (W162)、跨步读出协方差 (W163)、同一核的坐标块 Volterra 表示 (W164) 及展开协方差 (W165)；步前态固定时 (W162) 退化为 (W138)/(W142)，$G_{n,m}$ 只是同一核的坐标块传播子而非第二个核，坐标分块不是参考节点 | (W159)–(W165)；条件性线性化接口，不把读出协方差提升为非线性原过程的精确协方差，不给出 $M_n$ 的局域识别、噪声协方差输入、跨阈值／出生／R1 或物理 $T_{\mu\nu}$，不建立统一桥，见 §3.19 |
| 固定步长 $T$ 的同步稳态读出协方差与离散谱密度（条件性） | 在固定拓扑、平滑胞腔、$M_n\equiv M$、平稳噪声与 $\rho(M)<1$ 下，给出离散 Lyapunov 稳态协方差 (W166)、正向滞后读出协方差 (W167)、离散谱密度定义 (W168) 与预解式闭式 (W169)；仍用同一个全体节点同步矩阵 $M$ 与同一个记忆核 $\mathcal K_C$，谱只依赖 $\omega T$ 并以 $2\pi/T$ 为周期 | (W166)–(W169)；平稳性须单独检查；§3.23 表明平滑胞腔 $M^\mathrm{syn}$ 必有 $B$ 单位特征值 $1$，层读出约化后只对 $Q=\operatorname{diag}_iJ_i^{qq}$ 的条件 $\rho(Q)<1$ 适用 (W182)–(W188)，不把读出谱当作物理场／能量谱，不推出 $G_{ij}$／$\beta_\mathrm{gr}$／$\rho_T$、物理 $T_{\mu\nu}$ 或 $S_5$，不建立统一桥，见 §3.20、§3.23 |
| 全体既有节点同步更新的一步五通道联合读出（条件性） | 固定步长 $T$ 下每步所有既有节点同步执行自身事件，并把来自其他节点连接成功的目标收入相加：定义节点总层增量 (W170)、同步均值 (W171)、局部乘积态对角协方差 (W172)、源—目标混合协方差 (W173)、交叉协方差 (W174) 及同步 DF6.3 型条件原型 (W175)；不引入调度核与参考节点，多目标收入按账目转移相加 | (W170)–(W175)；仅单步层增量、条件于步前态与固定 $V$，局部乘积态闭式；一般相关波态须回到 W131，不覆盖出生／R1／阈值／图变、$M_n,H_a,\Sigma^{ww},\Sigma^{w\eta}$ 的局域线性化、平稳性或物理 $T_{\mu\nu}$，不建立统一桥，见 §3.21 |
| 平滑胞腔内同步状态均值映射、读出线性化与噪声联合协方差（条件性） | 沿用 §3.11.1 的局域状态 $x_i=(B_i,q_{i,\text{增}},q_{i,\text{连}})$ 与平滑胞腔固定参数，按全体节点同步一步给出条件期望状态映射 (W176)、同步 Jacobian $M^\mathrm{syn}$ (W177)、同步层读出精确仿射斜率 $H_i^\mathrm{syn}$ (W178)、状态新颖度协方差 $\Sigma^{ww}_\mathrm{syn}$ (W179)、状态—读出交叉协方差 $\Sigma^{\mathrm{st},\eta}$ (W180) 及一阶展开余项 (W181)；旧 H3 调度加权 $M^\mathrm{st}=\sum_j\kappa_jM^{(j)}$ 被同步平均映射取代 | (W176)–(W181)；仅平滑胞腔、局部乘积态与一阶期望映射；$q$ 映射的非线性余项 $r_n$ 未纳入、状态依赖噪声未冻结、完整 $M^\mathrm{syn}$ 的 $\rho<1$ 必不成立，不覆盖跨阈值／出生／R1／图变，不推出 $G_{ij}$／$\beta_\mathrm{gr}$／$\rho_T$、物理 $T_{\mu\nu}$ 或统一桥，见 §3.22 |
| 平滑胞腔同步线性化的单位平衡模、约化 $q$ 子态与读出谱（条件性） | 由 $M^\mathrm{syn}$ 的块结构证明 $B$ 坐标纯扰动给出 $N_v$ 个特征值 $1$ (W182)–(W183)，故完整状态不满足 $\rho(M)<1$；因 $H_i^\mathrm{syn}$ 的 $B$ 列为零，把层读出约化到倾向子态，给出块对角 $\Sigma^{qq}$ (W184)、条件 $\rho(Q)<1$ 下的 Lyapunov 稳态协方差与零滞后读出 (W185)、$q$—读出交叉块 (W186)、滞后协方差 (W187) 与离散谱密度 (W188)；同一闭环记忆核与固定步长 $T$，不引入参考节点 | (W182)–(W188)；仅平滑胞腔、固定结果分支、局部乘积态与一阶 $q$ 期望映射；完整状态 $B$ 单位根不入层读出，但离开平滑胞腔 $B_i$ 仍进入 $K_i(B_i)$、$r_{i,\mathrm{bud}}(B_i)$ 与 R1；$\rho(Q)<1$ 须逐节点另验，不覆盖 $q$ 非线性余项、状态依赖噪声、跨阈值／出生／R1／图变、物理 $T_{\mu\nu}$ 或统一桥，见 §3.23 |
| ②扩大化后新核的块消元更新接口（条件性） | 在同一旧边界切口下把新节点纳入隐藏块，给出同一闭环记忆核由 $C$ 到 $C'$ 的块 Schur 更新 (W189)、特征行列式因子分解 (W190)、标量退化 (W191) 与边界核不变判据 (W192)；旧核分型不足以决定新核，DF8.4b 为标量特例 | (W189)–(W192)；仅固定边谱参数与已知线性分块下的块代数，不推导新块 $b,c,e,f,d$ 的局域规则值或实际入环时刻／概率，②“新核动力学生成”仍未闭合，不由旧核分型宣布相变，不建立统一桥，见 §3.24 |
| ②新核块的同步平滑胞腔局域识别与秩一反馈（条件性） | 在扩张后冻结的同步平滑胞腔快照上，由 (W177) 把新节点纳入隐藏块，给出 (W193) 的 $b,e$ 仅第 3 列、$c,f$ 仅第 1 行及局部 $d$；由此得到 $X=xe_3^{\mathsf T}$、$Y=e_1y^{\mathsf T}$ (W194)、标量 $c_\Sigma=\gamma_{31}/(1-\rho_H\gamma_{31})$ (W195)、核更新 $\widehat{\mathcal K}_{C'}=\widehat{\mathcal K}_C+c_\Sigma xy^{\mathsf T}$ (W196) 与特征行列式标量因子 (W197) | (W193)–(W197)；仅扩张后同一平滑胞腔一阶同步 Jacobian，不覆盖出生事件、旧块参数漂移（若新增目标改变 $\mathcal E_i,\tilde\mu$ 等）、$J_\star^{qq}$ 等跨胞腔生成，②仍未闭合，见 §3.25 |
| ②旧块参数漂移与两阶段核更新（条件性） | 在扩张后冻结的同步平滑胞腔快照上，把旧节点 $(P_i,\mathcal C_i,\mathcal E_i,J_i^{qq},\eta_{j\to i})$ 的出生前后增量写成旧块漂移 (W198)，按 $\partial,H$ 分为 $\Delta A,\Delta B,\Delta C,\Delta D$；给出旧核一阶段漂移恒等式 (W199) 与由加入前旧核到扩张后完整核的两阶段公式 (W200)，旧参数不变时退化为 (W196) | (W198)–(W200)；只给已知出生后参数增量时的块代数，不推导出生时刻参数增量、概率、时间拼接或跨胞腔规律，参数增量仍受归一化等模型约束，W19 的出生部分与 W20 仍未闭合，见 §3.26 |
| W20 出生快照初始参数与首步入环障碍（规则推论） | 由既有定义 12 与 (W95) 给出新节点出生首步 $F_\star=k,E_\star=hk,P_\star=hn_\star$、$q_\star^0=(1/3,1/3,1/3)$、$B_\star^0=R_\star-E_\star=0$、$K_\star(0)=0,\mathcal C_\star^0=\mathcal E_\star^0=\theta_\star^0=\chi_\star^0=0$；给出 $J_\star^{qq,0}$ 三分段闭式 (W201)、局部块 $d_\star^0$ (W202)，证明首步 $r_t=0\Rightarrow x=0\Rightarrow$ 秩一反馈为零 (W203) 且无出边故不入环；给出以后单边入环余额门槛 (W204)、有向 SCC 见证 (W205) 与最早事件步 ≥出生后第二步 | (W201)–(W205)；仅条件于成功增殖结果 $(k,n_\star)$ 与既有规则，不给出出生全局时刻分布、旧目标 $\mu$ 重分配、等待时间或完整跨胞腔拼接；同步修正 W112 的裸 $\beta_1$ 见证边界，不全闭合 W20，不推出 $\mathrm{DD}_5$，见 §3.27 |
| W20 出生后第二事件步余额门槛与入环概率接口（条件性） | 记首步产出指示 $Z_\star$ 与同步步旧节点成功连入条数 $M_\star$，得第二事件步前可动用余额 (W206) $B_\star^{(2)}=E_\star(n_\star Z_\star+M_\star-1)$、单回边余额条件 (W207) 与删点分支 $Z=M=0$；给首步后连接倾向系数闭式 (W208)；给第二事件步闭合父节点旧闭环的条件概率 (W209)（含 $\mu$ 符号）及局部乘积态下 $M_\star$ Bernoulli 生成函数 (W210) | (W206)–(W210)；条件于首步结果、$\varepsilon,\lambda$ 与给定 $\mu$；不给定 $\mu$ 具体形式、旧目标归一化重分配、出生全局时刻分布、第二事件步之后等待时间或完整跨胞腔拼接；不闭合 W20 或②，不推出 $\mathrm{DD}_5$，见 §3.28 |
| 新节点加入候选集后的目标概率重分配分解（构造） | 对旧源 $j$ 定义新目标质量 $\alpha_j=\mu_{j\to\star}^+$ 与旧目标增量 $\Delta_{j\to i}=\mu_{j\to i}^+-\mu_{j\to i}^-$，给出归一化守恒 (W211) $\sum_i\Delta_{j\to i}=-\alpha_j$、带前后可行指示的 $\delta\chi_j,\delta\mathcal E_j,\delta\eta_{j\to i}$ 精确分解 (W212)–(W213)；另列仅供条件使用的相对权重保持约定 (W214)–(W215) | (W211)–(W215)；不推导 $\mu$ 函数形式或 $\alpha,\Delta$ 取值；一般归一化下旧目标概率可非单调变化，比例收缩仅为附加约定；不闭合 W20 或②，不推出 $\mathrm{DD}_5$，见 §3.29 |
| 出生后一般事件步余额递推与首次入环停时接口（条件性） | 按 $\star$ 自身第 $m$ 次事件定义 $B_\star^{(m)},Z_{\star,m},A_{\star,m},C_{\star,m},M_{\star,m}$，给出含成功增殖子节点代价与成功连接目标代价的余额递推 (W216) 与倾向更新接口 (W217)；定义存活指示 $S_m$、当前可闭合落点集 $\mathcal B_m$、条件入环概率 $h_m$ (W218)，给出首次成功回边停时质量 (W219)、资格停时 (W220) 与第 $m$ 步前删点概率 (W221) | (W216)–(W221)；精确路径递推与停时分解，但期望含随机依赖，不给出 $\mu$ 形式、$\alpha,\Delta$ 规则值、闭式等待期望或完整跨胞腔拼接；不闭合 W20 或②，不推出 $\mathrm{DD}_5$，见 §3.30 |
| 出生发生的全局时刻分布（条件性） | 同步全体既有节点更新下以出生计数 $N_n$ 与条件无出生概率 $\varrho_n$ 定义首次出生步 $\tau_\mathrm{birth}$，给出条件生存乘积与尾分解 (W222)、局部乘积态下 $\varrho_n$ 的乘积式 (W223) 与 $N_n$ 生成函数 (W224) | (W222)–(W224)；精确停时分布与多出生生成函数，但 $\varrho_n$ 依赖随机历史，无闭式分布／期望，不闭合 W20，见 §3.31 |
| 出生后余额剩余判据与 R1 删点吸收（构造） | 由 (W216) 定义层剩余 $R_\star^{(m+1,\mathrm{after)}}$ (W225)，证明已执行事件后 $R_\star^\mathrm{after}\ge0$、$B_\star^{(m+1)}\ge-E_\star$ (W226)，删点当且仅当剩余落入 $[0,E_\star)$ (W227)，给出删点时刻概率 (W228) 与累计吸收 (W229) | (W225)–(W229)；精确路径与吸收恒等式，不含闭式等待或联合律；不闭合 W20 或②，见 §3.32 |
| 跨胞腔线性化时间拼接与窗口有效核（构造） | 对分段常值胞腔矩阵给出一阶扰动传播 (W230)–(W231)、时间有序分段乘积 (W232)、边界注入响应 (W233) 与窗口传播子的 Schur 有效核 (W234) | (W230)–(W234)；精确时间拼接恒等式与窗口有效核定义，输入矩阵／时长／边界跳变仍待给，不闭合 W20 或②，见 §3.33 |
| 目标选择核的概率族与重分配可行域（构造） | 由定义 17–19 给出 $\mu$ 的支撑与归一化 (W235)、可行/不可行质量分解 (W236)、现行规则保留概率分布族的命题及重分配可行域 (W237)–(W238) | (W235)–(W238)；$\mu$ 是允许的归一化目标分布，不要求唯一；结论对任意允许 $\mu$ 成立，不闭合 W20 或②，见 §3.34 |
| 成功入环、删点吸收与剩余路径的联合停时分解（构造） | 定义实际成功指示 $I_m^\mathrm{succ}$ 与尚未成功路径指示 $J_m=\prod_{r\le m}(1-I_r^\mathrm{succ})$，修正 W219 为首次成功质量 $\mathbb E[S_mJ_{m-1}h_m]$ (W239)；删点早于成功的质量 (W240)；有限时域路径恒等式 (W241) 与无穷时域终局概率分解 (W242) | (W239)–(W242)；任意允许 $\mu$ 与任意相关性下精确，不把条件概率 $(1-h_r)$ 乘积当路径概率；仍无闭式分布／期望，不闭合 W20 或②，见 §3.35 |
| 跨胞腔边界注入的显式接口与修正传播（构造） | 定义参考缺陷 $d_a=H_a(z^-)-z^+$ (W243)、边界线性化偏差分解 (W244) 与 $g_a=M^{(a)}d_a$ (W245)，给 $J_a\neq I$ 时边界一步递推 (W246) 与修正传播公式 (W247)；明确删点零行嵌入、出生零偏差嵌入 | (W243)–(W247)；$J_a=I$ 退化为 (W233)；仍不给出 $M^{(a)}$ 数值、闭式时长与规则缺陷表，不闭合 W20 或②，见 §3.36 |
| $\mathrm{C}_{②}$ 闭合审计（审计结论） | 按 $\mathrm{C}_{②}$ 口径对入环事件、旧块参数跳变、新核块识别、跨胞腔拼接与新核完整动力学生成五环节逐项核对；审计结论 (W248)：现有规则与接口只能到条件性骨架，不能宣布 $\mathrm{C}_{②}$ 闭合 | 不声称 $\mathrm{C}_{②}$ 为假；列出①联合分布／闭式等待与②④规则生成等未闭合缺口；不闭合 W20、不推出 $\mathrm{DD}_5$ 或相变，见 §3.37 |
| ③平均化在新核上的偏差收缩与覆盖（条件性） | 在扩大化后新核一步矩阵 $M_{C'}$ 上定义 $A'_\perp=\Pi'_\perp M_{C'}\Pi'_\perp$，证明全局偏差包络指数衰减 $\iff\rho'_\perp<1$ (W249)；对称正实拉普拉斯类覆盖条件 $\lambda_2(L_{\mathcal C'})>0$ (W250)；一般不可约覆盖与局部／全局区分 (W251) | (W249)–(W251)；只给任意给定新核矩阵的条件判据，未给 $M_{C'}$、$L_{\mathcal C'}$ 规则值；$\mathrm{C}_{③}$ 未闭合，不推出 $\mathrm{DD}_5$ 或相变，见 §3.38 |
| ③平均量漂移、方差跳变与残差底（条件性） | 固定扩大集 $V'$ 上的加权平均望远镜恒等式 (W252)、扩大集与原集均值差 (W253)、方差跳变恒等式 (W254)、持续噪声下的 Lyapunov 残差底 (W255) | (W252)–(W255)；只给精确恒等式与条件判据，不指定 $D_i',\bar X,Q'_\perp$ 数值或方向；$\mathrm{C}_{③}$ 未闭合，见 §3.39 |
| ④危机化条件重判与反例（条件性） | 固定 $V'$ 上 $v_{n+1}-v_n$ 精确式 (W256)、一步 $g_X<0$ 符号判据 (W257)、有效扩大指示与窗口扩大失效 (W258)/(W258a)、扩大边界跳变 (W259)、窗口求和 (W260)、窗口式④判据 (W261) 与两个合法反例 (W262) | (W256)–(W262)；只给给定 $A,Q,\mathcal E_n$ 下的条件判据，未给规则值、长期扩大容量或闭式窗口分布；$\mathrm{C}_{④}$ 未闭合，不推出 $\mathrm{C}_{⑤}$ 或相变，见 §3.40–§3.41 |
| ⑤新形式 $F$ 的形式槽位、排除项与规则缺口（条件性） | 定义 $F=(\mathcal X_F,T_F,\iota_F,\mathcal A_F,D_F)$ 及新奇—扬弃保留—差异源重建必要条件 (W263)–(W265)；给出条件性槽位判据 (W266)、规则缺口集合 (W267) 与四类排除项 (W268) | (W263)–(W268)；只给形式槽位与必要条件，不规定 $F$ 具体内容、状态空间、生成元或转移映射；规则层未给出 $F$ 实现，$\mathrm{C}_{⑤}$ 与 $\mathrm{DD}_5$ 未闭合，不推出相变，见 §3.42–§3.43 |
| 五步链闭合审计与相变条件边界（审计结论） | 逐项审计①–⑤，时点快照 (W269) 为 $\kappa_i$ 全未闭合，其后由 (W277) 闭合规则域上的 $\mathrm{C}_{①}$、由 (W282) 实例化 $\mathrm{C}_{⑤}^\mathrm{input}$；必要行 (W270)、条件充分行 (W271)、否定／未判定边界 (W272) 与条件性判据框架 (W273) | 当前②③④未闭合、$\mathrm{C}_{⑤}^\mathrm{traj}$ 未判，五步全实例化未发生；不给出无条件相变条件或具体相变判定，$\mathrm{DD}_5$ 未闭合，见 §3.44–§3.47 |
| ①差异化在节点弦上的显式闭合 | 取 D0 的 $X_i=\pi_i=R_i^{H}/D_i$；逐节点恒等式 (W274)、逐事件差异生产项表 (W275)、非退化性 (W276) 与 $\mathrm{C}_{①}$ 闭合结论 (W277) | $\kappa_{①}$ 更新为闭合（规则域 $V^\circ\ne\varnothing$ 且存在合法非零差异事件）；不闭合②–⑤或 $\mathrm{DD}_5$，见 §3.46 |
| ⑤形式实现作为模型输入：最小同空间 $F_0$ | 取 $P_r=4,P_j=3,E=1$，定义同空间 $F_0=(\mathcal X_F,T_F,\iota_F,\mathcal A_F,D_F)$ (W278)，证明产出块收缩与 $D_F=1/4$ (W279)、满足 (W264)–(W265) (W280)，给出合法六步前缀与前缀后的 $F_0$ 第一块 $v=1/36$ (W281)，更新审计 (W282) | $F_0$ 是模型输入槽位的最小实现候选；$\mathrm{C}_{⑤}^\mathrm{input}$ 已实例化，$\mathrm{C}_{⑤}^\mathrm{traj}$ 未判；②③④与 $\mathrm{DD}_5$ 仍未闭合，不宣布相变，见 §3.47 |
| 完整差异动力学的方程展开：漂移—协方差—方差平衡与五步算子 | 回到一般有限节点同步过程：非线性 Markov 母方程 (W291)、逐节点闭式条件漂移 (W292)、零均值噪声与条件协方差 (W293)、固定节点集精确总体方差平衡 (W294)、扩大化方差跳变 (W295)、五步方程化接口 (W296) 与局部线性化二次型 (W297) | (W291)–(W297) 是方程形式层展开，不给定一般域 $\mathcal B_\omega,A'_\perp,\Xi$ 的闭式；不闭合 $\mathrm{C}_{②}$–$\mathrm{C}_{⑤}$，不推出 $\mathrm{DD}_5^\mathrm{all}$ 或相变，见 §3.50 |
| 含出生／R1 删点的一般方差递推与 W20 全局算子接口 | 给出删点总体方差恒等式 (W298)、删点—出生复合递推 (W299) 及符号边界 (W300)；把同步步分解为次随机转移核 $\mathsf T_n=\mathcal Q_n+\mathcal R_n+\mathcal B_n+\mathcal D_n$ (W301)，给出首次入环／出生／删点及“先出生后入环”的路径和 (W302)、更新方程、Neumann 解与截断等待期望 (W303)，并给出 W20 边界 (W304) | (W298)–(W304) 是精确代数恒等式与算子路径表示；仍不给出 $\mathcal Q_n,\mathcal B_n,\mathcal D_n,\mathcal R_n$ 的规则值与可求和界，不闭合 W20 的规则值／闭式分布、$\mathrm{C}_{②}$ 或完整新核动力学生成，见 §3.51 |
| 平均化充分条件与危机化窗口界 | 由 (W294) 逐项上界得平均化充分条件 $\kappa=2\gamma-L^2>0$ 与几何衰减及残差底 (W305)；线性化纯谱条件 $\alpha>\ell^2/2$ (W306)；窗口求和得④窗口下降的充分界 (W307) 与条件边界 (W308) | (W305)–(W308) 为一般方程层的充分条件接口；$\gamma,L,\sigma^2$ 须由规则核给定，不闭合③／④、不证明③先于④或长期容量耗尽，不推出 $\mathrm{DD}_5$ 或相变，见 §3.52 |
| 平均化域首达时间界与残差底对④窗口的障碍 | 由 (W305) 给出几何收敛 $\mathbb E[v_n]\le c+r^n(v_0-c)$ (W309)、首达残差底邻域的期望时间界 $\mathbb E[\tau_\varepsilon]\le N v_0/(\kappa\varepsilon)$ (W309c)；零噪声超鞅最大不等式 (W310)；满足 (W307) 的④窗口必含高于残差底偏移 (W311)，以及残差底陷阱下的边界 (W312–W313) | 只给平均化域的停留时间估计与④窗口的必要条件；不保证轨道留在域内或到达后停留，不闭合③／④、不推出 $\mathrm{DD}_5$ 或相变，见 §3.53 |
| 变节点集一般一步方差全通道恒等式与停时求和 | 定义保集通道未归一化矩 $\beta_K,M_K$ 并给出精确分解 (W314)；给出变集通道的加法矩账目 $Q,S_1,N$ (W315) 与 $v=Q/N-(S_1/N)^2$ 的等价式 (W315b)；给出任意停时的累计方差恒等式 (W316) 与边界 (W317) | (W314)–(W317) 是 (W294)、(W298)、(W299)、(W301) 的精确合并；仍缺 $\beta_K,M_K$、变集通道规则值与首个 $F$ 命中时间分布，不闭合 W20、$\mathrm{C}_{②}$–$\mathrm{C}_{⑤}$、$\mathrm{DD}_5$ 或相变，见 §3.54 |
| 标记核规则级有限和与出生／连接边际矩 | 用 W10 联合结果概率把 $\mathcal Q_n,\mathcal R_n,\mathcal B_n,\mathcal D_n$ 写成有限和 (W318)；给出出生率 $\alpha_i$、连接率 $\beta_i$、出生数期望与含交叉项的精确方差 (W319)；给出节点数增量与边增量的一步期望 (W320) 及边界 (W321) | (W318)–(W321) 是规则级有限和与边际矩，仍依赖状态与联合结果，未给出闭式分布、新核块或覆盖性，不闭合 W20、$\mathrm{C}_{②}$–$\mathrm{C}_{⑤}$、$\mathrm{DD}_5$ 或相变，见 §3.55 |
| W20 生成时刻与入环等待的算子生成函数 | 首次标记事件时间生成函数 $G_e(z)$ 及其冻结核预解式与时变截断余项 (W322)；先出生后首次入环的两阶段生成函数与冻结核因子化 (W323)；出生时刻条件测度上的随机新核块更新 (W324)；截断等待尾和与 $\lVert Q\rVert<1$ 有限性条件 (W325)；边界 (W326) | (W322)–(W326) 是 W301–W303、W193–W200 的生成函数／预解式重写；不提供时变闭式预解式、规则值或完整新核动力学，不闭合 W20、$\mathrm{C}_{②}$–$\mathrm{C}_{⑤}$、$\mathrm{DD}_5$ 或相变，见 §3.56 |
| 新节点局部块三角性与秩一反馈恒等消去 | 由 $d$ 的上三角结构证明 $\gamma_{31}\equiv0$、$c_\Sigma\equiv0$ (W327)；从而 $\widehat{\mathcal K}_{C'}=\widehat{\mathcal K}_C$，新核变化只来自旧块参数漂移 (W328)；特征因子化为 $\det(zI_3-d)=(z-1)\det(zI_2-J_\star^{qq})$ (W329)；②口径与边界 (W330) | (W327)–(W330) 是 W193–W200 块代数的精确推论；旧块增量 $\delta P,\delta\mathcal C,\delta\mathcal E,\delta J^{qq},\delta\eta$ 的出生时刻取值仍缺，不闭合 W20、②–⑤或相变，见 §3.57 |
| 新节点加入后的目标重分配诱导旧块增量 | 给出目标重分配守恒 $\sum\Delta=-\alpha$ 与 $\delta\eta_{j\to i}$、$\Delta\mathcal E_i$ 的精确增量 (W331)；写出非父节点旧块 $\Delta M_\mathrm{old}$ 的显式块元 (W332)，并代入旧块核更新 (W333)；边界 (W334) | (W331)–(W334) 只显式化 $\Delta\mathcal E_i,\delta\eta$ 并代入 W328；$\alpha,\Delta,\delta P,\delta\mathcal C,\delta J^{qq}$ 仍依赖具体 $\mu$ 与同一步事件，不闭合 W20、②–⑤或相变，见 §3.58 |
| 目标重分布诱导的 $\delta J_i^{qq}$ 变分恒等式 | 由 (W177) 对目标概率表取精确差分 (W335b)，在分支参数固定下得 (W335)；加入新目标 $\star$ 时 $\delta p_t=q_\text{连}\Delta_{i\to t}$、$\delta p_\mathrm{fail}=0$，得 $\delta J_i^{qq}$ 的 (W336) 及相对权重保持特例 (W336b)，代入旧块核更新 (W337) 与边界 (W338) | (W335)–(W338) 是 (W177) 的精确变分与 (W331)–(W333) 的代入；$(\alpha,\Delta)$ 与父节点增量仍依赖具体轨迹，不闭合 W20、②–⑤或相变，见 §3.59 |
| 父节点阈值增量 $\delta\mathcal C_i$ 与旧块收束 | 由 $K_i(B_i)=\lfloor(B_i)_+/h\rfloor$ 写出 $\delta\mathcal C_i$ 的精确阈值有限和 (W339)；规则层 $\delta P_i=0$ 与同步步 $B_i^+$ 的账目 (W340)；将 $\delta P,\delta C,\delta E,\delta\eta,\delta J^{qq}$ 全部用显式变量表出 (W341)，并给边界 (W342) | (W339)–(W341) 只把定义 12、14 与既有旧块公式逐项代入；$K_i^\pm$ 与同一步事件的联合分布仍未给，不闭合 W20、②–⑤或相变，见 §3.60 |
| 新节点耦合向量与局部块显式组装 | 由 $E_i\tilde\mu_{\star\to i}$、$E_\star\tilde\mu_{j\to\star}$ 给出 $\mathbf r,\mathbf s$ (W343)，由 $\mathcal C_\star(B_\star),\mathcal E_\star(B_\star,\mu_\star)$ 给出 $d$ (W344) 及出生首步特例，并组装完整分块 $M_{C'}^\mathrm{syn}$ 与核更新 (W345) 及边界 (W346) | (W343)–(W345) 只按 (W176)–(W177)、(W193) 与定义 12 逐项写出；$\mu$ 不唯一、$B_\star$ 与图演化及等待时间仍未闭合，不推出 W20、②–⑤或相变，见 §3.61 |

## 5 能解释什么、不能推出什么

### 5.1 能解释什么（按方程组归纳）

1. **波本体与五类概率**：单步三操作概率幅 $|\Psi_i\rangle$ 的本征值为产、增、连，模方给出 $q_{i,\text{产}},q_{i,\text{增}},q_{i,\text{连}}$；增、连分支的内部投影给出五类事件概率 (W1–W10)。离散长度像 $r=c/n$ 只是结果附带的读出，不是连续空间坐标。
2. **相位、长度与分配**：节点内禀相位、连接相位 $(r_t,T)$、R2 分配振幅与和乐分别由 (W11)–(W24) 读出；它们不改变当前概率测度。
3. **约束—更新与多体拓扑**：约束方程、离散更新方程与平均场极限 (W30)–(W40)；多体波态按无环、闭环、混合三类有向 SCC 处理，闭环记忆核由边界—环内分块消元给出 (W41)–(W64)。$\operatorname{Close}_C$ 的严格化与矩阵块逐项识别仍归 W10。
4. **闭环谱与边空间端口核**：闭环相位量子化、边转移谱行列式、原始回路 Zeta 与对数迹展开 (W65)–(W79)；一般有限图的端口核与回路 Zeta 行列式 (W87)–(W93)。节点状态核与边空间核的字面同一化仅在四块交织 (W99–W100) 或有限 Hankel 判据 (W101–W102) 下成立，并配最小实现筛除 (W103)、Mori–Zwanzig 恒等式 (W104–W106) 与顶点约化 (W107–W110)。
5. **五步槽位与记忆核分型**：$\mathrm{DD}_5\iff\mathrm{D0}\wedge\mathrm{C}_{①}\wedge\cdots\wedge\mathrm{C}_{⑤}$ 的槽位接口 (W111–W116)；固定旧核的 A/B/C 分型与单指数退化的谱—留数重述 (W117–W122)；固定标量闭环的 Cayley 离散步与矩阵留数接口 (W123–W129)。这些均为条件性重述，不替代完整动力学。
6. **读出协方差与同步线性化**：给定读出 $x_i(\omega)\in H$、耦合与噪声输入下，五通道二阶矩与账目读出 (W130–W158)；固定步长 $T$、全体既有节点同步更新时，同一闭环核给出读出协方差接口 (W159–W165)，平滑胞腔一阶同步 Jacobian 为 (W176–W181)。$M^\mathrm{syn}$ 必含 $B$ 单位特征值 $1$ (W182–W183)，故完整状态不适用 $\rho(M)<1$ 的稳态公式；约化 $q$ 子态须另验 $\rho(Q)<1$ (W184–W188)。
7. **②扩大化的条件块代数**：已知新块时的 Schur 更新与行列式因子分解 (W189–W192)；扩张后同步平滑胞腔一阶识别 (W193–W197)；旧块参数漂移与两阶段核更新 (W198–W200)。同步平滑胞腔一阶层 $c_\Sigma\equiv0$ (W327–W330)，新核变化在层内只来自旧块参数漂移。
8. **W20 相关接口**：出生首步快照与门槛 (W201–W205)、第二事件步余额与条件入环概率 (W206–W210)、目标概率重分配守恒与可行域 (W211–W215、W235–W238)、路径余额递推与首次入环停时分解 (W216–W229、W239–W242)、跨胞腔时间拼接与边界注入 (W230–W234、W243–W247)；以及同步步方程展开、方差恒等式与标记核生成函数 (W291–W326)。全部为条件恒等式或给定核下的接口。
9. **旧块与新块的显式代入**：$\delta J_i^{qq}$ 变分 (W335–W338)、阈值增量 $\delta\mathcal C_i$ 与旧块收束 (W339–W342)、新节点耦合向量与局部块组装 (W343–W346)。这些只把既有定义代入块公式，不生成出生时刻规则值。
10. **五步审计与受限见证**：$\mathrm{C}_{②}$ 审计 (W248) 与五步审计 (W269–W273)；$\mathrm{C}_{①}$ 已由 $X_i=\pi_i$ 的逐节点恒等式与差异生产项闭合 (W274–W277)；$F_0$ 只实例化 $\mathrm{C}_{⑤}^\mathrm{input}$ (W278–W282)；受限二节点类上的五步链见证 (W283–W290) 仅说明该受限类可走通，不作为一般证明。

### 5.2 不能由波方案推出什么

1. **不能推出新微规则或具体概率律**：$q_i$ 更新律、$\rho_i(f)$、$\mu_{i\to t}$ 的函数形式仍属主模型定义或既有缺口；$\mu$ 是允许的归一化概率分布族，不要求唯一。
2. **不能把相位读出当作已观测物理量或闭合波方程**：(W10) 的概率只依赖模方；分支相位规范、干涉动力学归 W4、W6；$(W30)$–$(W40)$ 不是已闭合的确定性复波方程，统计闭合归 W9。
3. **不能把离散长度像当作连续空间或实体弦**：无连续坐标、张力、线密度、位移场或薛定谔方程；$r\in\mathcal R$ 只是读出标签。
4. **不能推出 R1、$A_4/C_4$、五通道几何、能动张量、温度或质子尺度**：W130–W188 的二阶矩与原型只在给定零和读出、$G_{ij}$、$\beta_\mathrm{gr}$、$d_\mathrm{norm}^\mathrm{gr}$、乘积态或给定噪声输入下成立；不推出账目本身、$\nabla_\mu T^{\mu\nu}=0$ 或物理 $T_{\mu\nu}$，不建立与供需张量方案的统一桥。
5. **闭路谱只读内部谱，不承担算术接口**：(W65)–(W79) 只给内部闭路谱行列式、衰减与共振描述；不把闭路谱或有限维记忆核复根当作算术 $\zeta$、零点谱或显式公式右端。外部零点谱与显式公式不属于本方案主线，也不作为使用 $\psi(x)$ 或相变的前置条件。
6. **不能把节点核与边空间核无条件字面同一化**：(W97)–(W98) 给出结构障碍与反例；W99–W102 才是精确条件；跨阈值、支撑跳变、R1 删点与非线性路径的残余记忆响应归 W9、W10、W13，不记为整体闭合。
7. **不能由局部谱、记忆核分型、窗口有效核或拓扑见证直接宣布相变**：$\mathrm{C}_1$ 只是阶段判据；A/B/C 分型只描述固定旧核；(W112) 只是②扩大化的拓扑见证；$\mathrm{C}_{①}$ 闭合不推出②–⑤；$F_0$ 只到输入级，$\mathrm{C}_{⑤}^\mathrm{traj}$ 未判。
8. **不能把条件接口当作 $\mathrm{C}_{②}$ 或 W20 闭合**：W248 审计表明联合分布、闭式等待、旧块参数规则值、各胞腔实际矩阵／时长／边界缺陷以及完整新核动力学生成仍缺。W216–W247、W291–W326 是精确恒等式或条件接口；W327–W346 是给定块结构与参数后的代数代入，不能生成出生时刻取值或取代同一同步路径的时间有序演化。
9. **不能把平均化、危机化、新形式的条件判据当作闭合**：W249–W255 依赖给定新核 $M_{C'}$、$L_{\mathcal C'}$、$Q'_\perp$ 等规则值；W256–W262 的两反例说明 $g_X<0$ 单项或窗口无扩大均不等于④；W263–W268 只是 $F$ 的形式槽位与排除项，规则层未给出 $F$ 实现；W305–W313 只是充分界、首达时间估计与必要条件，不证明③先于④或长期容量耗尽。
10. **不能由未闭合审计推出相变已证或不可能**：W269–W273 区分“规则层未给出”($\neg\mathrm I_i$) 与“命题为假”；未闭合不等于否证，不推出 $\mathrm{DD}_5$、任何具体相变情形或“完整理论完成”。

## 6 与外部波模型的对照（分层）

以下外部结论只作概率幅、边相位与耦合矩阵的术语和结构对照，不引入 CQM 的参数、方程或物理指认。

| 外部来源 | 外部结论 | 本方案借用与不借用 |
|:---|:---|:---|
| arXiv:2201.01866v1（弦的横向振动模型） | 一维弦的位移场 $u(x,t)$ 满足波动方程，结合边界条件给出驻波与离散模；弦的波长、频率、张力、线密度共同决定色散 | 只对照“单频相位 + 波长 $c/F$ + 周期 $1/F$”的运动学形态；不采用其连续弦振动方程，不引入张力、线密度、物理端点边界与位移场实体 |
| arXiv:2503.17962v2（非线性域工程综述） | 三波混频包含和频与差频产生，输出频率由输入频率的和或差给出，并受相位匹配条件约束 | 只对照增殖分支的差频读法 (W14)–(W15) 与相位匹配；不引入非线性极化率、泵浦场、量子光学过程或材料结构 |
| arXiv:2302.07193v3（量子图的两种量子化） | 度规图上的边传播给出相位因子 $e^{ikL_e}$，顶点用散射矩阵耦合，闭路条件可由传播矩阵与散射矩阵写出 | 只对照边相位 (W24)、路径乘积 (W22) 与闭路和乐 (W23) 的形式；不引入图哈密顿量、顶点散射幺正性要求或量子图能谱 |
| arXiv:2411.08118v1（耦合模理论） | 耦合波导的模振幅满足一阶耦合模方程，可由耦合段传输矩阵描述功率交换 | 只对照 R2 分配矩阵 (W20)–(W21) 及其形式连续插值；不引入折射率、麦克斯韦方程、传播距离动力学或实际光波导参数 |
| Kalman (1963)，DOI: 10.1137/0301010 | 有限维线性系统的可控/可观分解、最小实现与 Hankel 秩理论；传递函数约去不可达与不可观模态 | 只作 §3.11.3–§3.11.4 的有限 Hankel 判据、最小实现维数与模态筛除的标准线性系统工具对照；不引入 CQM 节点参数、概率规则或物理指认 |
| Mori (1965)，DOI: 10.1143/PTP.33.423；Zwanzig (1961)，DOI: 10.1103/PhysRev.124.983；arXiv:1611.06277v2；arXiv:2101.05873v3 | 投影算符下的记忆核与广义 Langevin/Volterra 方程；记忆核由投影动力学内生产生；后续文献讨论非线性粗粒化与数据驱动 MZ 学习 | 只作 §3.11.4 的投影记忆核 (W104)–(W105) 与初滑移项的标准数学对照；不把节点弦均值映射等同于热浴、布朗运动或平衡态随机力，不引入新参数或物理指认 |
| Kempton (2016)，DOI: 10.4236/ojdm.2016.64018；arXiv:2210.13262v3 | 非回溯随机游走的加权 Ihara 行列式与广义加权 zeta 函数的 Ihara 表达式；边转移行列式可约化为顶点矩阵行列式 | 只作 §3.11.5 的加权非回溯转移与顶点约化行列式 (W107)–(W110) 的标准图论工具对照；不把 CQM 回路 Zeta 等同于 Ihara zeta，不引入图论物理参数或新的概率规则 |
| Crank & Nicolson (1947)，DOI: 10.1017/S0305004100023197；arXiv:2301.06731v3；arXiv:2608.22703v1 | 梯形法／隐式中点与内部 Cayley 变换的离散耗散性；有理映射 $r(\infty)=-1$（Crank–Nicolson）在大刚性模态下不保正性 | 只作 §3.13.4 Cayley 步 (W123)–(W127) 的标准数值分析工具对照；不把 $\Delta t$ 当节点弦事件步，不引入主模型时间离散或数值参数 |
| arXiv:1006.5428v1；arXiv:1607.06526v1；arXiv:2512.10851v1 | Möbius 谱变换；不可对角化算符的谱投影与亚纯函数演算；含重特征值情形的谱分解求和 | 只作 §3.13.4 的 Möbius 谱映射、Jordan／谱投影与矩阵留数 (W124)、(W128) 的线性代数工具对照；不引入其电力系统／控制模型或 CQM 参数 |
| arXiv:2405.10878v1；arXiv:1602.00573；arXiv:1410.5786v2 | 相对论动能理论中 $T^{\mu\nu}=\int dP\,p^\mu p^\nu f$ 作为分布函数的二阶矩，以及应力—能量张量涨落的讨论 | 只作 §3.14 把对称二阶张量写成分布二阶矩的外部结构对照；不把 CQM 通道读出 $x_i(\omega)$ 等同于四动量，不引入洛伦兹号差、流体力学或温度数值 |
| arXiv:2205.14525v1 | 广义全协方差律与条件期望分解 | 只作 §3.14 协方差分解 (W131)–(W132) 的标准概率工具对照；不引入其条件变量结构或 CQM 参数 |
| Zaki & Meira, *Data Mining and Machine Learning*, Ch.3（参考 PDF：`zaki-meira-ch3-dsta-reference.pdf`） | 范畴（one-hot）随机向量的协方差矩阵为 $\operatorname{diag}(p)-pp^{\mathsf T}$，对角元 $p_a(1-p_a)$、非对角元 $-p_ap_b$，每行和为零 | 只作 §3.15 的产出指示变量 $Z_i$ 方差 $q(1-q)$ 与 $\mathsf C_i$ 闭式 (W138) 的标准概率公式对照；不引入其数据挖掘语境、互信息、属性相关性或 CQM 参数 |
| University of Utah Math 6070 讲义 Proposition 15（参考 PDF：`TimeSeries.pdf`） | 宽平稳标量时间序列的样本均值方差为 $\operatorname{Var}(\bar x_N)=N^{-1}\sum_{h=-(N-1)}^{N-1}(1-\lvert h\rvert/N)\gamma(h)$ | 只作 §3.18 的块自协方差公式 (W158) 的标准时间序列工具对照；不引入其估计、遍历、具体数据语境或把 CQM 读出当作统计样本 |

**外部对照分层说明**：上表文献只提供波动方程、三波混频、度规图相位、耦合模、线性实现、Mori–Zwanzig 投影、Ihara 顶点约化、Cayley 步、Möbius 谱变换、动能理论二阶矩、全协方差律及 one-hot／时间序列协方差等标准数学与统计工具对照；本文的三种操作本征值、$q_i$、$\rho_i(f)$、$\mu_{i\to t}$、$F_i\in\mathbb Z_{>0}$、$c/F_i$、$E_i=hF_i$、$K_i(B_i)$、连接条件 (W2) 与 R2 分配比 $r_e$ 均来自主模型定义或本文构造，不从外部文献推出任何 CQM 定理或物理指认，也不把概率幅读出、五通道账目或原型与外部对象作物理同一。§3.11–§3.24 只使用标准线性系统、投影、分块求逆与 Schur 补；§3.25–§3.61 只使用既有定义 12–21、(W177) 块结构与标准概率、停时、矩阵乘积代数，均未新增外部文献；所有接口、读出协方差或约化谱都不得当作非线性原过程、连续谱或物理张量的证明。

## 7 待推项（波方案内部编号，不改主模型缺口表）

| 编号 | 待推项 | 现状与边界 |
|:---|:---|:---|
| W1 | 概率波方案的构成地位 | 本文为理论初步分析与构造，不由 `00 第一性研究/00_量子引力发生学（公设的前提）.md` 推出；若提升为理论组成，须另立发生学与公理依据 |
| W2 | $[L,F]=ic$ 与相位 $2\pi F$ 的 $2\pi$ 约定 | 连续插值对照中给出 $[\hat L,\hat F]=ic/(2\pi)$；离散 $\mathcal R$ 上不把微分算符等式当作字面关系；与规定一相差 $2\pi$，保留为接口待推（对应主模型 §8 第 1 条） |
| W3 | 离散长度像 $r$ 与概率波基的关系 | $r\in\mathcal R=\{c/n:n\in\mathbb Z_{>0}\}$ 只作结果附带的读出；不把 $r$ 当作唯一波坐标；其与长度算符 $\hat L_e$ 的严格关系未定 |
| W4 | 分支相位与边相位读出 | $\varphi_{i,\text{产}}$、$\chi_i(f)$、$\phi_{i\to t}$、$\phi_e$ 的规范与可观测性未定；(W24) 只是候选边相位，不进入主模型 R2 |
| W5 | 形式耦合常数 | $\kappa_{it}$ 只是形式插值参数；与离散规则 $q_i,\rho_i,\mu_{i\to t}$ 的定量对应未给，不作为新数值参数 |
| W6 | 分支间干涉与相位动力学 | 当前 (W10) 的概率只依赖模方，分支相位不进入概率；若允许 $\mathcal T_P+\mathcal T_{P'}$ 或操作分支间干涉，须新增规则，当前不改主模型概率测度；(W65)–(W79) 的谱行列式只作闭环谱读出，未建立相位对事件概率的反馈作用 |
| W7 | 维持代价与 R1 的波解释 | R1 仍是账目边界；概率波方案不把删点解释为波坍缩、波吸收或新的传播方程 |
| W8 | 产出分支与三操作波态的归一化边界 | 产分支当前为单点结果；若把多个产出模式并入产分支，须重新规定其内部概率幅与归一化，当前 $p_\text{产}=q_{i,\text{产}}$ 不变 |
| W9 | 波函数约束—更新方程的统计闭合 | (W30)–(W40) 是现有规则的重写与条件性平均场极限；离散随机更新如何闭合为确定性复波方程未建立，相位动力学仍归 W6 |
| W10 | 多体闭环闭合算符与混合块分解的严格化 | (W55)–(W64) 中 $\mathcal K_C$ 已由边界—环内分块消元给出 (W56)–(W62)，但 $\operatorname{Close}_C$ 的完整严格定义、$A_n,B_n,C_n,D_n$ 的节点弦逐项显式识别、正实性条件，以及强连通分量块状条件乘积的严格证成未完成；相位和乐仍归 W4，多体干涉仍归 W6 |
| W11 | 闭环相位动力学与边驻留时间映射 | (W65)–(W79) 中 $\chi_e^{(0)}$ 与边驻留时间／时间相位如何由节点弦事件时刻与相位更新确定未给出；当前只用常数相位与空间项 $kL_e$ 作谱参数化 |
| W12 | 闭路谱单变量化条件（内部谱） | (W73)–(W79) 仅登记闭路谱行列式与内部共振；衰减—长度比统一（边权条件 (W77)）、常数相位规范（(W78)）与单变量形式 (W79) 只作内部谱参数化，不承担与算术 $\zeta$、显式公式或零点谱的对应 |
| W13 | 一般闭环的节点状态空间核—边空间核同一化 | 边空间的任意有限图恒等式已由 (W87)–(W93) 给出：Schur 补给出边空间端口核，反馈边集下核有限且回路 Zeta 等于端口核行列式；若令 $M_C(s)=\mathbb B(s)$，则 (W86) 成为 (W90) 的特例。§3.11 给出部分推进并证伪字面无条件同一化：由定义 12–21、命题 5 与 R2 显式识别平滑胞腔及固定结果分支下的 $A,B,C,D$ 与 $J_{w\xi}$ (W94)–(W96)；给出字面逐项同一化的三条结构障碍、2 节点双向图与 3 环反例、平滑胞腔延迟核消光 (W97)–(W98)；给出核同一成立的精确条件——四块交织充分条件 (W99)–(W100) 与有限 Hankel 充要判据 (W101)–(W102)（项数界 $d_D+d_H$ 紧致），并给出最小实现可达—可观模态筛除 (W103)、任意幂等投影 Mori–Zwanzig Volterra 初滑移 (W104)–(W106) 与边转移行列式的顶点约化及适用范围 (W107)–(W110)。仍未闭合：跨阈值跳变、支撑重归一、增殖与回边改变拓扑、R1 删点及非线性路径算子等跨平滑胞腔的记忆响应，不能由胞腔内一阶偏导捕捉；其残余接口归 W10（$\operatorname{Close}_C$ 与 $A,B,C,D$ 逐项识别、正实性）与 W9（统计闭合），不记为整体闭合 |
| W14 | 差异动力学五步链走完判据与波函数方案的接口 | §3.12 按五步完整判据槽位 $\mathrm{DD}_5\iff\mathrm{D0}\wedge\mathrm{C}_{①}\wedge\mathrm{C}_{②}\wedge\mathrm{C}_{③}\wedge\mathrm{C}_{④}\wedge\mathrm{C}_{⑤}$ 建立波侧槽位对应：$\mathcal O_X$ 读出、图谱增广拓扑见证 (W112)、稳定实现谱隙到 $\mathrm{C}_1$ 偏差扇区的候选链 (W113)–(W115)，并明确 $\mathrm{Gap}_W\wedge\mathcal H_\mathrm{stage}$ 不推出 $\mathrm{C}_1$ 平均模扇区与 $\mathrm{DD}_5$ (W116)。§3.46 (W277) 已闭合规则域上的 $\mathrm{C}_{①}$，§3.47 (W282) 仅实例化 $\mathrm{C}_{⑤}^\mathrm{input}$ 而 $\mathrm{C}_{⑤}^\mathrm{traj}$ 未判；仍未给出 $\mathrm{C}_{②}$–$\mathrm{C}_{④}$ 的完整动力学判据、②的新核动力学生成、平均模负漂移、④扩大失效判据与 $J_\mathrm{exp}$、$J_\mathrm{topology}$ 的一般分解；不改 W10–W13 与主模型缺口状态，也不把外部 GRH 当相变触发器；§3.24 已给出已知新块下的条件性核更新 (W189)–(W192)，但 $b,c,e,f,d$ 的规则识别、实际入环动力学与②闭合仍未完成；原子化发生学依赖与质数节点量子-声子化属相变侧细节链，未由波侧接口闭合，归临-26 |
| W15 | 节点弦记忆核 A/B/C 分型的波侧参数识别、离散接口与归一化 | §3.13 给出条件嵌入 $M_\mathrm{av}$ (W117)–(W119) 及三型、重根、单指数退化的谱—留数重述 (W120)–(W121)，并明确共同偏差谱隙不区分三型、B/C 失败在平均模扇区、有限维嵌入无虚轴零点谱与连续谱、$\widehat{\mathcal K}_C(0)=-\lambda$ 不自动归一化 (W122)。§3.13.4 给出固定标量闭环的 Cayley 离散步—留数对接 (W123)–(W127) 与线性矩阵留数接口 (W128)–(W129)：谱投影、Jordan 尺寸与模态权重保持，单指数 A 型正性—单调性有精确窗口 $\Delta t\le2\sqrt{\tau/\lambda}$，多通道读出须逐通道核对 $\ell^{\mathsf T}\mathsf R_kb$。仍未闭合：① $\mathcal O_A$、$(w_\alpha,\tau_\alpha,\lambda)$ 与主模型规则的逐项识别（缺口 9、14、19、31）；② 事件计数步的离散 Volterra 递推对接（Cayley 步不等于 $S_\mathrm{sat}$）；③ 归一化；④ 多通道读出声符判据与跨阈值非线性接口；W15 保留编号且不记为整体闭合 |
| W16 | 能动张量原型的波侧二阶矩读出接口 | §3.14–§3.23 在给定结果—账目读出 $x_i(\omega)\in H$、耦合 $G_{ij}$、常数 $\beta_\mathrm{gr},d_\mathrm{norm}^\mathrm{gr}$、局部乘积态或给定噪声输入下，给出单节点与单步联合二阶矩 (W130–W146)、调度混合与累计协方差 (W147–W152)、三尺度原型差额 (W153–W158)、同步单一记忆核协方差接口 (W159–W165) 及平滑胞腔同步 $M^\mathrm{syn},H_i^\mathrm{syn}$ (W176–W188)。仍未闭合：$q_i,B_i,\mathcal R_\mathrm{live}$ 的随机演化与逐项规则化识别、非平稳／时变窗口、停时与 R1 删点、$G_{ij},\beta_\mathrm{gr}$ 定标与 $\rho_T$ 数值、非对角读出相干项 (W6)、约化 $\rho(Q)<1$ 与 $B$ 单位根跨阈值处理。不推出五通道账目本身、$A_4/C_4$、温度数值、物理 $T_{\mu\nu}$ 或 $\nabla_\mu T^{\mu\nu}=0$；不改 W10–W15 与主模型缺口状态，不建立统一桥 |
| W17 | 同步读出协方差、跨步传播与读出规范 | 时间推进统一为固定步长 $T$（频率 $1$ 对应周期）、每步全体既有节点同步更新、不设参考节点。§3.19–§3.23 给出同一闭环核的读出协方差 (W159–W165)、同步一步联合读出 (W170–W175)、$M^\mathrm{syn}$ 与一步噪声块 (W176–W181)，并证明 $M^\mathrm{syn}$ 含 $B$ 单位特征值 $1$ (W182–W183)，约化 $q$ 子态须另验 $\rho(Q)<1$ (W184–W188)。仍未闭合：①平滑胞腔外状态过程规则化、长时平稳与 $B$ 单位根跨界处理；② $q$ 映射非线性余项、状态依赖噪声与闭合递推、停时／R1 删点；③层平均、时均、历史累计读出规范的物理取舍；④ $S_5$ 共形生成；⑤ $G_{ij},\beta_\mathrm{gr}$ 定标与 $\rho_T$；⑥非对角读出相干项 (W6) 与相关／纠缠波态 $\mathsf C_{ij}$。不推出物理 $T_{\mu\nu}$、温度或统一桥；不改 W10–W16 与缺口状态 |
| W18 | ②扩大化新核的块消元更新与同步局域识别 | §3.24 在固定边谱参数 $s$ 与同一旧边界切口下，把新节点纳入隐藏块，给出同一闭环记忆核由 $C$ 到 $C'$ 的块 Schur 更新 (W189)、新特征行列式因子分解 (W190)、标量退化 (W191) 与边界核不变判据 (W192)；(W190) 与 DF8.4b 说明旧核 A/B/C 分型不决定新核分型。§3.25 进一步在扩张后冻结的同步平滑胞腔快照上，由 (W177) 显式识别 $b,e$ 仅第 3 列、$c,f$ 仅第 1 行及局部 $d$ (W193)，并化为秩一更新 (W194)–(W197)。仍未闭合：① 出生／入环事件本身与跨胞腔的参数生成（含新节点 $P_\star,\mathcal C_\star,\mathcal E_\star,J_\star^{qq}$ 与 $\tilde\mu$ 的出生时刻值）；② 出生时刻旧节点参数增量与新节点参数的取值律（旧块漂移代数已由 §3.26 W198–W200 给出，但出生时刻取何值仍待 W20）；③ R1 删点、跨阈值、支撑重跳变与出生后的图再变化；④ 旧核与新核在同一同步步序列上的时间拼接及非平衡暂态。W18 只给条件性块代数与扩张后一阶识别，不闭合②、不推出 $\mathrm{DD}_5$ 或相变情形，不改 W10–W17 与主模型缺口状态，不建立两方案统一桥 |
| W19 | 扩张前后旧块参数漂移与两阶段核拼接 | §3.25 的 (W196) 以扩张后旧子块核 $\widehat{\mathcal K}_C$ 为基准；§3.26 已把出生前后旧节点的 $P_i,\mathcal C_i,\mathcal E_i,J_i^{qq},\eta_{j\to i}=E_i\tilde\mu_{j\to i}$ 增量隔离成旧块漂移 (W198)，给出旧核一阶段恒等式 (W199) 与由加入前旧核到扩张后完整核的两阶段公式 (W200)。仍未闭合：出生时刻这些增量如何由 $B_i,F_i,\theta_i,\chi_i,\tilde\mu$ 与局部规则选择、旧目标概率归一化重分配律、出生概率与时间拼接；该部分归 W20，W19 不推出完整②或相变结论，不改 W10–W18 与缺口状态，不建立统一桥 |
| W20 | 出生事件的参数跳变律与时间拼接 | §3.27–§3.37 给出出生首步快照 (W201–W205)、第二事件步门槛与条件入环概率 (W206–W210)、目标重分配守恒与可行域 (W211–W215、W235–W238)、余额递推与入环／删点停时分解 (W216–W229、W239–W242)、跨胞腔传播与边界注入 (W230–W234、W243–W247)；W248 审计判定当前仅到条件接口层，$\mathrm{C}_{②}$ 未闭合。§3.50–§3.56 给出同步步方程展开、方差恒等式与标记核生成函数 (W291–W326)；§3.57–§3.61 给出 $c_\Sigma\equiv0$、旧块增量、$\delta J_i^{qq}$、$\delta\mathcal C_i$ 与新节点块的显式代入 (W327–W346)，但均为给定块结构／参数后的代数式。仍未闭合：$(K_i^\pm,\tau_R,\tau_\mathrm{del})$ 的闭式联合分布或可求和期望界、删点与旧图变化的显式联合律、各胞腔实际参数／时长与边界注入值，以及代入同一同步路径后的完整新核动力学生成。**[GAP] 最小补充任务**：在给定允许的 $\mu$ 与状态相关核下给出 $(K_i^\pm,\tau_R,\tau_\mathrm{del})$ 联合分布或可求和界，并把 §3.58–§3.61 的显式块元接入同一同步路径的时间有序核更新，验证闭合新动力学；不改 W10–W19 与缺口状态，不建立统一桥 |

## 8 结论

以下只作主线汇总；各条的完整方程、条件、证明与边界均见 §3–§7，本文不因汇总而提升任何未闭合项的状态。

1. **[构造] 波本体与操作本征值**：节点弦的波是单步三操作概率幅态 $|\Psi_i\rangle$，$\hat{\mathsf A}_i$ 的本征值为产、增、连，模方分别给出 $q_{i,\text{产}},q_{i,\text{增}},q_{i,\text{连}}$ (W1–W10)。离散长度像 $r=c/n$ 是读出标签，不是连续空间坐标。
2. **[规则推论] 五类结果概率**：增分支按 $1\le k_\mathrm{dev}\le K_i(B_i)$、连分支按 $\mathcal E_i^\circ(\mathcal R_\mathrm{live},B_i)$ 投影，得到 (W10) 的五类概率；产出本次概率不直接依赖 $B_i$ 或 $\mathcal R_\mathrm{live}$。
3. **[恒等式／条件命题] 约束—更新与多体拓扑**：约束方程、离散更新方程、平均场与定态方程由 (W30)–(W40) 给出；多体波态按无环、闭环、混合三类有向 SCC 处理 (W41–W64)。闭环记忆核由边界—环内分块消元给出 (W55–W62)；$\operatorname{Close}_C$ 的严格化、矩阵块逐项识别与正实性条件仍列 W10。
4. **[条件命题] 闭路谱、边空间端口核与谱行列式**：分块 Schur 恒等式把记忆核与完整一步谱连接 (W80–W81)，一般有限图边转移矩阵给出端口核与闭路谱行列式 (W87–W93)。节点状态核与边空间核的字面同一化只在四块交织或有限 Hankel 判据下成立 (W99–W102)；跨阈值、支撑跳变、R1 与非线性路径残余归 W9、W10、W13。上述结果只描述内部谱，不承担算术 $\zeta$、显式公式或零点谱接口。
5. **[条件命题] 读出协方差与同步局域化**：固定步长 $T$、全体既有节点同步更新下，单一记忆核给出读出协方差接口 (W159–W165)；平滑胞腔线性化给出 $M^\mathrm{syn}$、$H_i^\mathrm{syn}$ 与一步噪声协方差 (W176–W181)。$M^\mathrm{syn}$ 必含 $B$ 单位特征值 $1$ (W182–W183)，完整状态不能套用 $\rho(M)<1$ 的稳态公式；约化 $q$ 态须另验 $\rho(Q)<1$ (W184–W188)。
6. **[构造／条件命题] 差异动力学五步槽位**：$\mathrm{DD}_5\iff\mathrm{D0}\wedge\mathrm{C}_{①}\wedge\mathrm{C}_{②}\wedge\mathrm{C}_{③}\wedge\mathrm{C}_{④}\wedge\mathrm{C}_{⑤}$ 为槽位定义 (W111)；波侧读出、拓扑见证、谱隙与 Zeta 只给候选接口 (W112–W116)，不能由局部谱、记忆核分型或拓扑见证直接推出相变。①已由 $X_i=\pi_i$ 的逐节点恒等式与差异生产项闭合 (W274–W277)；$F_0$ 只实例化 $\mathrm{C}_{⑤}^\mathrm{input}$ (W278–W282)，$\mathrm{C}_{⑤}^\mathrm{traj}$ 未判。
7. **[规则推论／条件代数] 入环扩大化与旧块／新块显式化**：§3.24–§3.61 给出已知新块的条件核更新 (W189–W200)、出生首步与第二事件步门槛 (W201–W210)、目标重分配 (W211–W215)、余额与停时分解 (W216–W229)、跨胞腔传播 (W230–W247)、完整五步方程接口与方差平衡 (W291–W317)、标记核生成函数 (W318–W326)。§3.57 证明同步平滑胞腔一阶层 $\gamma_{31}\equiv0$、$c_\Sigma\equiv0$，秩一反馈恒等消去 (W327–W330)；§3.58–§3.61 进一步把旧块增量、$\delta J_i^{qq}$、$\delta\mathcal C_i$ 及新节点耦合与局部块用显式变量表出 (W331–W346)。
8. **[GAP] W20 与 $\mathrm{C}_{②}$–$\mathrm{C}_{⑤}$ 仍未闭合**：首次成功、删点与出生时刻的闭式联合分布／可求和期望界，跨胞腔实际参数、边界注入及完整新核动力学生成尚未给出；③平均化只有条件谱判据与充分界 (W249–W255、W305–W313)，④只有窗口判据与反例 (W256–W262)，⑤只有形式槽位与 $F_0$ 输入实例 (W263–W268、W278–W282)。故 $\mathrm{DD}_5$ 与任何具体相变情形均未证，也不能由未闭合宣布“相变不可能”；最小补充任务见 §7 W20。
9. **[适用域] 读出与物理解释边界**：§3.14–§3.18 的五通道二阶矩与原型只在给定零和读出、$G_{ij}$、$\beta_\mathrm{gr}$、$d_\mathrm{norm}^\mathrm{gr}$ 及乘积态／给定调度等下成立 (W130–W158)，不推出五通道账目、$A_4/C_4$、温度、物理 $T_{\mu\nu}$ 或 $\nabla_\mu T^{\mu\nu}=0$，也不建立波方案与供需张量方案的统一桥。
10. **[总体状态] 理论定位**：本文是 `10 探索/CQM第一性/节点弦/` 下的理论初步分析与构造性方案，不改写《数学完整构造》与《节点弦及其差异动力学》的既有定义、数值、概率规则与缺口状态；待推项以 §7 表 W1–W20 为准。完整清单、逐项对照与外部对照分别见 §4、§5、§6。

## 9 验证、示例与附录

> 本节只收验证、精确算例与适用域说明，**不参与核心推导链**。所有数值均为精确有理数（或精确整数）算术，量纲为无量纲（概率、计数与归一化权重）；近似为精确恒等式、截断误差为零（不取浮点近似）；各算例的适用域均限于所列图、矩阵或受限模型，不能外推为一般五步闭合或相变结论。

### 9.1 数值反例与有限维算例（均回链方程）

#### 9.1.1 双节点双向图：边端口核为零而节点核非零

- **依赖方程**：(W70)–(W71)（边权与非回溯禁戒）、(W88)/(W91)（边路径和）、(W94)–(W97)（节点状态矩阵与平滑胞腔延迟核消光）；被检验命题为 (W86)。
- **参数取值**：双向图 $e_1=(0\to1),e_2=(1\to0)$，$E_i=1$、$P_i=2$、$\theta_i=4/5$、$\chi_i=1$、$\kappa_i=1/2$、$\varepsilon=1/5$、$\lambda=1/10$；$s$ 固定，边权取 (W70) 的 $w_e$。平滑胞腔参数条件满足，且从任一边出发的唯一端点下一跳是其反向边，被 (W71) 排除。
- **结果**：$\mathbb B(s)=0$，故任意非空端口 $O$ 有 $\widehat{\mathcal K}^\mathrm{e}_O(\lambda;s)=\mathbb B_{OO}=0$、$\det(I-\mathbb B)=1$；而节点状态矩阵 $A$ 为非零 $3\times3$ 阵，平滑胞腔内 $\widehat{\mathcal K}_C(\lambda)=A\ne0$。故 (W86) 的切口同一前提在一般节点状态切口上不成立。
- **单位、误差与适用域**：全部无量纲，Fraction 精确算术、误差为零；只适用于所列两节点双向图、参数与固定 $s$ 的一阶线性响应层。

#### 9.1.2 有向 3 环：边空间延迟项与节点平滑胞腔核对不上

- **依赖方程**：(W88)/(W91)、(W97) 与端口核定义；结果式为 (W98)。
- **参数取值**：简单有向 3 环 $C=(0\to1\to2\to0)$，边权 $w_{e_0}=1/2$、$w_{e_1}=1/3$、$w_{e_2}=1/5$（相位与 $s$ 已吸收进权值），端口 $O=\{e_0\}$、隐藏边 $H=\{e_1,e_2\}$。
- **结果**：由 (W88)/(W91) 得 $\mathcal R_{O,1}=0$、$\mathcal R_{O,2}=w_{e_0}w_{e_1}w_{e_2}=1/30\ne0$、$\mathcal R_{O,m}=0\ (m\ge3)$，从而
  $$
  \widehat{\mathcal K}^\mathrm{e}_O(\lambda;s)=\mathbb B_{OO}+\sum_{m\ge1}\lambda^{-m}\mathcal R_{O,m}=\mathcal H_C(s)\lambda^{-2},
  \qquad
  \mathcal H_C(s)\big|_{w=(1/2,1/3,1/5)}=\frac{1}{30}.
  \tag{W98}
  $$
  同一 3 环的平滑胞腔节点均值核由 (W97) 得 $\widehat{\mathcal K}_C(\lambda)=A$（$\lambda^{-m}$ 项全为零），故边端口核在 $\lambda^{-2}$ 有非零延迟项而节点核只有 $\lambda^0$ 项，二者不能逐项同一化。
- **单位、误差与适用域**：全部无量纲、精确有理数、误差为零；仅适用于冻结快照单 3 环的线性路径和，不构成 CQM 节点实例。

#### 9.1.3 有限 Hankel 项数界 $d_D+d_H$ 的紧性算例

- **依赖方程**：(W102) 的 Cayley–Hamilton 递推与 (W101) 的充要判据；标准最小实现理论只作工具对照（Kalman, 1963）。
- **参数取值**：取 $d_D=d_H=2$（$N=4$）与两组实线性实现（无量纲）：
  $$
  \begin{aligned}
  D^{(1)}&=\begin{pmatrix}-2&-2\\ -2&2\end{pmatrix}, & B^{(1)}&=\begin{pmatrix}-2&-2\end{pmatrix}, & C^{(1)}&=\begin{pmatrix}-2\\ -2\end{pmatrix},\\
  D^{(2)}&=\begin{pmatrix}-2&-2\\ -2&-2\end{pmatrix}, & B^{(2)}&=\begin{pmatrix}8&0\end{pmatrix}, & C^{(2)}&=\begin{pmatrix}1\\ 0\end{pmatrix}.
  \end{aligned}
  $$
  Markov 参数 $K(m)=BD^{m-1}C$ 给出 $K^{(1)}(1..4)=(8,-16,64,-128)$、$K^{(2)}(1..4)=(8,-16,64,-256)$。
- **结果**：前 $3=N-1$ 项相同而第 $4$ 项不同，故 (W101) 若只核 $N-1=3$ 项会误判，$d_D+d_H$ 作为只依赖实现维数的界是紧的。更紧的界可由两序列最小实现维数给出：差序列阶数不超过 $n_{\min,K}+n_{\min,\mathcal R}\le d_D+d_H$，但此处对 $d_D+d_H$ 的证明不依赖外部最小实现定理。
- **单位、误差与适用域**：精确整数、误差为零；仅适用于 $d_D=d_H=2$ 的实线性实现，不构成 CQM 节点实例。

#### 9.1.4 平行重边：端点元公式 (W110) 失效

- **依赖方程**：(W71)（按端点的反向禁戒）、(W107)–(W109)（标签配对的顶点约化）与 (W110)（按端点的显式元公式）。
- **参数取值**：两顶点 $\{0,1\}$，边为两条 $0\to1$ 平行边 $e_0,e_1$ 与一条 $1\to0$ 边 $e_2$；边权 $w_{e_0}=1/7$、$w_{e_1}=2/7$、$w_{e_2}=3/7$。
- **结果**：按 (W71) 的端点反向禁戒有 $\mathbb B=0$，故 $\det(I-\mathbb B)=1$；若把反向边按端点二元组唯一化后套用 (W109) 与 (W110)，得到 $46/49\ne1$。因此重边图必须按标签指定配对 $J$ 后使用 (W107)–(W109)，(W110) 只限无重边简单图。
- **单位、误差与适用域**：边权与行列式均无量纲，Fraction 精确算术、误差为零；适用域仅为该重边图及同类标签配对讨论。

#### 9.1.5 Cayley 离散步：$0<\varpi_k<1$ 不保证首步差 $D_0>0$

- **依赖方程**：(W123)–(W125) 的 Cayley 步与模态权重，以及 (W126) 首步差 $D_0=a_0[1-\sum_k c_{r_k}\varpi_k]$。
- **参数取值**：B 型二指数核 $(\tau_1,\tau_2)=(1/12,1/2)$、$(w_1,w_2)=(6/7,1/7)$、$\lambda=7/2$，对应闭环根 $r=(-7,-4,-3)$；离散步长 $\Delta t=1/20$。
- **结果**：由 $f_\mathrm{Cay}(r,\Delta t)=(2+\Delta t\,r)/(2-\Delta t\,r)$ 得 $\varpi_k$ 分别对应 $r=-3,-4,-7$ 的 $37/43,\ 9/11,\ 33/47$，全部落在 $(0,1)$；但按 (W123) 的离散序列计算前 $200$ 项，负项恰有 $183$ 个，故 $D_0>0$ 不成立，$0<\varpi_k<1$ 不足以保证正性和单调性。
- **单位、误差与适用域**：$\tau,\lambda,\Delta t$ 在同一时间单位下取值，$\varpi_k$ 与 $a_m$ 无量纲；Fraction 精确算术、误差为零。只证伪一般 $M\ge2$ 下“$0<\varpi_k<1\Rightarrow D_0>0$”的推断，不影响 $M=1$ 的 (W127) 精确窗口。

#### 9.1.6 ④危机化的两反例：$g_X$ 与扩大失效不可互相替代

- **依赖方程**：方差一步恒等式 (W256)、符号判据 (W257)、有效扩大指示与窗口失效 (W258)/(W258a)、扩大跳变 (W259)、窗口求和 (W260)。
- **参数取值与结果**（方差、跳变量均无量纲，Fraction 精确算术、误差为零）：
  1. **反例 A（$g_X<0$ 但扩大仍活跃）**：取窗口初方差 $v_0=4$、窗口内旧集平均使方差减 $3$（中间量 $v_1^\mathrm{avg}=1$），并发生一次有效扩大带来正跳变 $\Delta v^\mathrm{exp}=2$，则窗口末 $v_L=3<4=v_0$，窗口增量 $g_X<0$；但 $\mathcal E_\mathrm{exp}=1\ne0$，不满足 (W258) 的扩大失效，故④不成立。
  2. **反例 B（扩大失效但 $g_X>0$）**：取固定集 $V'$（$\mathcal E_n=0$）、$Q=0$，$A=\begin{pmatrix}0&2\\0&0\end{pmatrix}$、$C=\begin{pmatrix}0&0\\0&1\end{pmatrix}$。则 $\rho(A)=0<1$，而 $ACA^{\mathsf T}=\begin{pmatrix}4&0\\0&0\end{pmatrix}$，由 (W256) 得 $\operatorname{tr}(ACA^{\mathsf T}-C)=4-1=3>0$，一步方差严格上升，故 $g_X>0$、④不成立。
- **适用域**：仅用于证伪“$g_X<0\iff$④”与“$\rho(A)<1$ 或 $\mathcal E=0\Rightarrow g_X<0$”，不给出 $A'_\perp,Q'_\perp,\mathcal E_n$ 的规则值，不闭合 $\mathrm{C}_{④}$。

### 9.2 受限模型的五步链见证（不作为一般证明）

- §3.49（W286–W290）在受限二节点模型类 $\mathscr M_2$ 上给出五步链闭合见证，依赖方程 (W50)–(W53)、(W225)–(W233)、(W291)–(W297)；具体参数、条件与适用域见 §3.49 原表。它只说明该受限类内五步链可逐项走通，**不推出一般 $\mathrm{C}_{④}$、$\mathrm{C}_{⑤}^\mathrm{traj}$、$\mathrm{DD}_5$ 或相变**。
- §3.47（W278–W282）的 $F_0$ 只实例化 $\mathrm{C}_{⑤}^\mathrm{input}$；§3.48（W283–W285）给出该路径的窗口核验与容量边界；均按原节适用域，不外推。
