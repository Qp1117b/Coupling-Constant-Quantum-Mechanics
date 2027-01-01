# 节点弦的集合论分析

> 文档定位：本文以**当前前沿存活的节点弦集合**为对象，讨论其频率取值域、频率像、纯质数幂槽位占据与长度像、阈值完备性、质数计数函数、Chebyshev 加权函数，以及作为次级全局编码的 $\zeta$ 型生成函数。实现域是存活节点弦集合本身；频率像、槽位占据集与长度像分别是它在频率值、槽位记录与 $c/F_v$ 下的不同投影，都不是波函数“模态集”。**主次固定为：纯质数幂槽位占据完备并按不同槽位计权一次 $\ln p$，由此得到 $\psi(x)$；其中 $p^k$ 表示频率为质数 $p$ 的节点弦占据第 $k$ 个位置标记的槽位，不是节点频率值 $p^k$。$\zeta$ 的 Dirichlet 级数／Euler 乘积只是次级全局结构对照；显式公式右端零点谱、相关算符与逐项谱权是外部边界，不构成本文目标或使用 $\psi(x)$ 的前提。**

## 0. 摘要

设节点固有频率的取值域为正整数集

$$
I=\mathbb N^+.
$$

当前前沿存活的节点弦集合——即**实现域**——记为

$$
V_{\mathrm{live}}
:=\{\text{已实现且在当前前沿存活的节点弦}\}.
$$

定义频率映射与频率像

$$
F:V_{\mathrm{live}}\to I,\qquad v\mapsto F_v,
\qquad
D:=F(V_{\mathrm{live}})
=\{F_v:v\in V_{\mathrm{live}}\}\subseteq\mathbb N^+.
$$

$D$ 只是**频率像**，不是实现域，也不是波函数的模态标签集。若需强调时刻，记 $V_{\mathrm{live}}(t)$、$D(t)$ 或 $D_t$；下文在不引起歧义时简记 $D$。当前存活集另有长度像

$$
\mathcal R_{\mathrm{live}}
:=\{c/F_v:v\in V_{\mathrm{live}}\}\subseteq \mathcal R,
\qquad
\mathcal R:=\{c/n:n\in\mathbb N^+\},
$$

它是波函数方案连接分支的候选支撑（`CQM_探索_节点弦_波函数方案（构造性推导）.md` §1.2 (W2)），不是频率像。本文的核心问题是：在什么集合论条件下，定义在频率像 $D$ 上的阈值计数与加权累积能够与标准质数计数 $\pi(X)$、Chebyshev 函数 $\psi(X)$ 对应；$\zeta$ 只作为次级全局生成函数对照，不列为主线目标。

核心结论如下：

1. **质数完备条件** 保证频率像上的质数计数与标准 $\pi(X)$ 相等：
   $$
   D\cap\{p\le X:p\ \text{为质数}\}=\{p\le X:p\ \text{为质数}\}
   \quad\Longrightarrow\quad
   \pi_D(X)=\pi(X).
   $$
2. **纯质数幂槽位完备条件** 保证槽位上的频率对数权重和与标准 $\psi(X)$ 相等。记 $\mathcal P_{\mathrm{pow},X}:=\{(p,k):p\in\mathbb P,\ k\in\mathbb N^+,\ p^k\le X\}$ 为阈值内纯质数幂槽位集合，$\mathcal O_{\mathrm{pow}}(t):=\{(F_v,k_v):v\in V_{\mathrm{live}}(t),\ F_v\in\mathbb P\}$ 为已占据槽位集合；若
   $$
   \mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t),
   \qquad
   \psi_F(X):=\sum_{(p,k)\in\mathcal O_{\mathrm{pow}}(t),\,p^k\le X}\ln p,
   $$
   则每个纯质数幂槽位都被占据且只计一次，得到 $\psi_F(X)=\psi(X)$。按本文采用的槽位计权工作定义，$\psi_F(X)=\sum\ln(F_p/F_{\mathrm{unit}})$ 是纯完备质数幂槽位代表频率比的对数权重和，其中 $F_p=pF_{\mathrm{unit}}$、$p$ 为选定频率单位后的无量纲频率本征值；$\exp(\psi_F(X))=\prod(F_p/F_{\mathrm{unit}})=\operatorname{lcm}(1,\ldots,\lfloor X\rfloor)$ 只是无量纲频率比乘积，不是频率之和，也不是带量纲绝对能量。该等式只吻合显式公式的**左端算术对象**；右端零点谱与逐项谱权属于独立外部目标，不是使用 \(\psi(x)\) 的前提，也不由纯质数幂槽位完备自动给出。纯质数幂槽位集合由 $p\in\mathbb P$、$k\in\mathbb N^+$ 给出，不含 $1$（$1$ 不是质数幂；标准 $\operatorname{lcm}(1,\ldots,n)$ 中的 $1$ 只是区间起点／乘法中性项，可省略）。$\psi(x)$ 是纯质数幂槽位代表频率的对数权重和（频率对数之和），不是总频率和，也不代表自维持能量总和。
3. **次级全局对照条件** 是得到标准 $\zeta$ 函数级数表示的条件（不是主线判据）：
   $$
   D=\mathbb N^+,\qquad w_\omega=1\quad(\forall\omega\in D)
   \quad\Longleftrightarrow\quad
   Z_D(s)=\zeta(s).
   $$
4. **显式公式不是 \(\psi\) 的定义，也不是本文主线**：\(\psi(x)\) 是纯质数幂槽位逐槽位计权 $\ln p$ 的频率对数权重和；Riemann–von Mangoldt 显式公式是 \(\psi\) 的外部零点谱展开。零点谱、显式公式右端与相关算符均不进入“使用 \(\psi(x)\)”的条件。
5. **有限时刻的存活节点弦集合与频率像均为有限集**；有限和不能承载全局 \(\zeta\) 的无限零点谱。若另行研究显式公式零点谱，须取无限时间极限或另设无限系统；这仍不是使用阈值 \(\psi(x)\) 的前提，因为有限 \(X\) 只要求阈值内纯质数幂槽位完备。

**主次关系（固定口径）**：
- **主（节点弦算术主线）**：纯质数幂槽位占据集合 $\mathcal O_{\mathrm{pow}}(t)$ 的阈值完备 $\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)$ 与按不同槽位 $(p,k)$ 计权 $\log p$，得到 $\psi_F(X)=\psi(X)$；研究目标是这一条件的演化生成、保持与权重规则。
- **次（全局结构对照）**：$Z_D(s)$ 与 $\zeta(s)$ 的 Dirichlet 级数／Euler 乘积对应，只在另行假设 $D=\mathbb N^+$、权重为常数时成立；它不给出节点弦频率像、不生成纯质数幂槽位完备，也不进入相变判据。
- **外部边界**：显式公式右端零点谱、逐项谱权与相关算符属于外部解析接口，不是 $\psi(x)$ 的定义或使用前提。 在此口径下，$\psi$ 是节点弦主线的时间域／动力学读出核心，全局振荡、记忆核、相变、耦合常数与相变量子接口围绕频率像演化与 $\psi$ 展开；记忆核 $K(t)=e^{-t/2}(\psi(e^t)-e^t)$ 为候选记忆侧读出，显式公式零点谱只是其外部谱表示；相变、耦合常数与 $☯$ 接口的证明状态按原文保留，不因此升格为已证。

---

## 1. 基本设定与符号约定

### 1.1 频率取值域、存活节点弦与两个像

设质数集为

$$
\mathbb P=\{2,3,5,7,\dots\},
$$

质数幂集为

$$
\mathcal P_{\mathrm{pow}}
=\{p^k:p\in\mathbb P,\ k\in\mathbb N^+\}.
$$

频率的**取值域**为

$$
I=\mathbb N^+.
$$

当前前沿存活的节点弦集合（**实现域**）记为 $V_{\mathrm{live}}$；每个节点 $v\in V_{\mathrm{live}}$ 带有固有频率 $F_v\in I$。频率映射与频率像分别为

$$
F:V_{\mathrm{live}}\to I,\qquad v\mapsto F_v,
\qquad
D:=F(V_{\mathrm{live}})
=\{F_v:v\in V_{\mathrm{live}}\}\subseteq\mathbb N^+.
$$

因此严格的对象链是

$$
V_{\mathrm{live}}
\;\xrightarrow{\;F\;}\;
D=F(V_{\mathrm{live}})
\;\subseteq\;\mathbb N^+,
$$

而不是把 $D$ 直接定义为节点集或模态集。对同一存活集，长度像为

$$
\mathcal R_{\mathrm{live}}
:=\{c/F_v:v\in V_{\mathrm{live}}\}
\subseteq\mathcal R:=\{c/n:n\in\mathbb N^+\}.
$$

波函数方案中的连接候选支撑用的是 $\mathcal R_{\mathrm{live}}$（`CQM_探索_节点弦_波函数方案（构造性推导）.md` §1.2 (W2)）；频率像 $D$ 只用于频率计数、谱权与算术对应。两者不可互相替代。

这里 $F$ 不要求是单射。若不同存活节点 $v\ne w$ 有相同固有频率 $F_v=F_w$，则频率像 $D$ 中只保留一个频率值；节点层面的重数由占据数

$$
\mu(f):=\#\{v\in V_{\mathrm{live}}:F_v=f\}
$$

单独记录，不能通过集合的基数重复计算。本文的阈值计数均按 $D$ 中不同频率值计算；若改用按节点计数，必须显式引入 $\mu(f)$ 或权重 $w_\omega$，不能把两者混同。

在节点弦主模型中，任一有限事件步的存活节点集 $V_n$ 有限，因此对应的实现域 $V_{\mathrm{live}}$ 与频率像 $D$ 在有限时刻均为有限集；无限频率像只能来自无限时间极限或另行设定的无限系统。若 $D$ 无限，它仍未必等于 $\mathbb N^+$，也未必包含全部质数或全部质数幂。

**纯质数幂槽位占据（槽位计权工作定义所需的附加数据）。** 对频率为质数 $p$ 的节点，另记位置标记 $k_v\in\mathbb N^+$。按本文采用的槽位计权工作定义，记录 $p^k$ 表示**频率为质数 $p$ 的节点弦占据第 $k$ 个位置标记的槽位 $(p,k)$**，不是该节点的频率值 $p^k$：节点固有频率仍为 $F_v=p$，$k_v$ 只标记该频率下的槽位位置。记槽位记录集合与阈值内已占据槽位集合为
$$
\mathcal P_{\mathrm{pow}}:=\{(p,k):p\in\mathbb P,\ k\in\mathbb N^+\},
\qquad
\mathcal P_{\mathrm{pow},X}:=\{(p,k)\in\mathcal P_{\mathrm{pow}}:p^k\le X\},
$$
$$
\mathcal O_{\mathrm{pow}}(t):=\{(F_v,k_v):v\in V_{\mathrm{live}}(t),\ F_v\in\mathbb P\},
\qquad
\mathcal O_{\mathrm{pow},X}(t):=\mathcal O_{\mathrm{pow}}(t)\cap\mathcal P_{\mathrm{pow},X}.
$$
同一槽位 $(p,k)$ 被多个同频节点占据时，集合 $\mathcal O_{\mathrm{pow}}$ 只记一次 $\ln p$（不把同槽位重数重复计入 $\psi_F$），但实际维持支出可按节点数增加；同一质数 $p$ 占据不同槽位 $(p,1),(p,2),\ldots$ 时，各槽位分别贡献 $\ln p$。频率像 $D$ 只记录不同频率值，同一质数 $p$ 的所有槽位在 $D$ 中都投影为同一个 $p$；因此纯质数幂槽位完备 $\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)$ 不能只由频率像 $D$ 的集合包含关系判定。非质数幂频率对应至少两个不同质数频率槽位的多频组合，不进入纯槽位和；若计入完整频率描述，另加修正 $\Delta_{\mathrm{comp}}$（其动力学权重未定）。

### 1.2 阈值与完备性记号

以下条件均对给定前沿时刻 $t$ 的存活频率像 $D=D(t)$ 陈述；$D_X:=D\cap[1,X]$。对实数阈值 $X\ge1$，记

$$
\mathbb P_X:=\{p\in\mathbb P:p\le X\},
\qquad
\mathcal P_{\mathrm{pow},X}
:=\{p^k\le X:p\in\mathbb P,\ k\in\mathbb N^+\},
\qquad
D_X:=D\cap[1,X].
$$

定义以下完备性层级：

| 名称 | 集合论条件 | 说明 |
|:---|:---|:---|
| 阈值质数完备（$\pi$） | $\mathbb P_X\subseteq D$ | 阈值 $X$ 内的每个质数频率值都出现在频率像中 |
| 阈值纯质数完备 | $D_X=\mathbb P_X$ | 阈值 $X$ 内 $D$ 恰好只含质数，不含 $1$ 与合数 |
| 阈值质数幂槽位完备（$\psi$） | $\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)$ | 阈值 $X$ 内的每个纯质数幂槽位 $(p,k)$ 均被频率为 $p$ 的节点占据 |
| 全局质数完备 | $\mathbb P\subseteq D$ | 所有质数频率值都在 $D$ 中 |
| 全局质数幂槽位完备 | $\mathcal P_{\mathrm{pow}}\subseteq\mathcal O_{\mathrm{pow}}(t)$ | 所有纯质数幂槽位均被占据 |
| 全局完备 | $D=\mathbb N^+$ | 频率像 $D$ 就是全部正整数（数值谱完备，不单独保证槽位完备） |

> 术语说明：下文把“阈值质数幂完备”用作“阈值纯质数幂槽位完备”的简称时，所指条件恒为 $\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)$，不是 $\mathcal P_{\mathrm{pow},X}\subseteq D$，也不是把数值 $p^k$ 当成频率值放进 $D$。口语中的“连续实现域”不是实数连续区间；$\pi$ 侧要求阈值内质数频率值不跳过，$\psi$ 侧要求阈值内纯质数幂槽位不跳过。

### 1.3 符号冲突说明

本文只在下列含义内使用这些符号，避免与节点弦其他文档中的同名记号混用：

| 符号 | 本文含义 | 容易混淆的对象 |
|:---|:---|:---|
| $V_{\mathrm{live}}(t)$ | 当前前沿存活的节点弦集合（实现域） | 历史节点集、删点前节点集 |
| $F_v$ | 节点 $v$ 的固有频率 | 涨落频率本征值 $f$ |
| $D\equiv D(t)$ | 频率像 $\{F_v:v\in V_{\mathrm{live}}(t)\}$，**不是**实现域本身 | 节点集；历史总付出 $D_i$ 或删点集；波函数模态标签集 |
| $\mathcal R_{\mathrm{live}}(t)$ | 长度像 $\{c/F_v:v\in V_{\mathrm{live}}(t)\}$ | 频率像；连续长度空间 |
| $\mu_t(f)$ | 频率占据数 $\#\{v\in V_{\mathrm{live}}(t):F_v=f\}$ | 概率幅权重 |
| $\omega$ | 频率变量（历史记号；本文不再把它当作标签映射） | 其他语境中的频率映射或权重 |
| $\pi_D(X)$ | $D$ 中不超过 $X$ 的质数个数（质数限定计数） | 节点盈利率 $\pi_i$ |
| $N_D(X)$ | $D$ 中不超过 $X$ 的全部元素个数（全元素计数） | 节点数 $N$ |
| $k_v$ | 频率为质数的节点 $v$ 的位置标记；记录 $p^{k_v}$ 表示槽位 $(p,k_v)$，不是频率值 | 空间索引或时间步号 |
| $\mathcal O_{\mathrm{pow}}(t)$ | 频率为质数的节点所占据的纯质数幂槽位集合 $\{(F_v,k_v)\}$ | 频率像 $D$；节点集本身 |
| $\psi_F(X)$ | 已占据纯质数幂槽位的频率对数权重和 $\sum_{(p,k)\in\mathcal O_{\mathrm{pow}},p^k\le X}\ln p$ | 节点净流 $\psi_i$；频率像上的旧求和 |
| $\Lambda(p^k)$ | 槽位记录 $p^k\leftrightarrow(p,k)$ 的算术权 $\log p$（每个槽位只计一次） | 频率值上的权；节点文档中的回路和乐 $\Lambda_C$ |

---

## 2. 完备性层级与基本命题

### 2.1 基本包含关系

**命题 1（纯质数幂槽位完备推出质数频率值完备）** 对任意阈值 $X\ge1$，若阈值内每个纯质数幂槽位 $(p,k)$ 都被占据，则阈值内每个质数频率值都出现在频率像中：
$$
\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)
\quad\Longrightarrow\quad
\mathbb P_X\subseteq D.
$$

**证明** 任取 $p\in\mathbb P_X$。槽位 $(p,1)$ 的算术记录为 $p^1=p\le X$，故 $(p,1)\in\mathcal P_{\mathrm{pow},X}$。由 $\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)$，存在存活节点 $v$ 满足 $(F_v,k_v)=(p,1)$，于是 $F_v=p\in D$。由于 $p$ 任意，故 $\mathbb P_X\subseteq D$。$\square$

**命题 2（全局频率值完备与槽位完备的相对强弱）** 有
$$
\mathcal P_{\mathrm{pow}}\subseteq\mathcal O_{\mathrm{pow}}(t)
\quad\Longrightarrow\quad
\mathbb P\subseteq D.
$$
反向不成立：$D=\mathbb N^+$ 或 $\mathbb P\subseteq D$ 只记录频率值，不记录同一质数频率的多个槽位是否被占据；即使全部频率值都出现，仍可能只占据每个质数频率的 $k=1$ 槽位而缺少 $k\ge2$ 的槽位，故不能推出 $\mathcal P_{\mathrm{pow}}\subseteq\mathcal O_{\mathrm{pow}}(t)$。

**说明** 集合包含 $\mathcal P_{\mathrm{pow},X}\subseteq D$ 会把 $p^k$ 当作频率值，不能与槽位记录混同。若仅在形式上把 $p^k$ 视为频率值，则它只对应“质数幂频率值出现”的数值谱条件；它不保证频率为 $p$ 的节点占据了槽位 $(p,k)$。在槽位口径下，$\pi$ 侧只需 $\mathbb P_X\subseteq D$，$\psi$ 侧需要 $\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)$。

### 2.2 阈值完备性的判定

对固定阈值 $X$：

- 若只要求“所有质数频率值都出现”，条件为 $\mathbb P_X\subseteq D$；
- 若要求“阈值内恰好只出现质数频率值”，条件为 $D_X=\mathbb P_X$；
- 若要求“所有纯质数幂槽位都被占据”，条件为 $\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)$。

三者的强弱关系为
$$
D_X=\mathbb P_X
\quad\Longrightarrow\quad
\mathbb P_X\subseteq D,
$$
以及
$$
\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)
\quad\Longrightarrow\quad
\mathbb P_X\subseteq D.
$$
但 $\mathbb P_X\subseteq D$ 不能推出 $\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)$：频率值 $p$ 只需出现一次即可进入 $D$，而槽位完备还要求对每个 $p\le X$ 占据从 $(p,1)$ 到 $(p,\lfloor\log_p X\rfloor)$ 的全部位置标记；$p^k$ 只是这些槽位的算术记录，不是额外的频率值。

---

## 3. 三层总体函数

### 3.1 全元素阈值计数

定义 $D$ 的未加权全元素阈值计数为

$$
N_D(X):=\#\{\omega\in D:\omega\le X\}.
$$

其与标准质数计数函数

$$
\pi(X):=\#\{p\in\mathbb P:p\le X\}
$$

的关系是：

$$
N_D(X)=\pi(X)
\quad\Longleftrightarrow\quad
D_X=\mathbb P_X
\quad\Longleftrightarrow\quad
D\cap[1,X]=\mathbb P_X.
$$

因此，若 $D$ 在阈值内含有 $1$ 或合数，即使所有质数都不缺，$N_D(X)$ 也会大于 $\pi(X)$。这正是下面把 $\pi_D$ 定义为“质数限定计数”的原因。

### 3.2 质数限定计数

定义

$$
\pi_D(X):=\#\{\omega\in D:\omega\in\mathbb P,\ \omega\le X\}.
$$

则

$$
\pi_D(X)=\pi(X)
\quad\Longleftrightarrow\quad
\mathbb P_X\subseteq D.
$$

**证明** 由于 $\pi_D(X)$ 只统计 $D$ 中的质数，超过 $X$ 的元素和非质数元素均不贡献计数，故

$$
\pi_D(X)=\#(\mathbb P_X\cap D).
$$

因此 $\pi_D(X)=\pi(X)=\#\mathbb P_X$ 当且仅当 $\mathbb P_X\subseteq D$。$\square$

特别地：

- 额外加入 $1$ 或非质数合数，不改变 $\pi_D(X)$；
- 额外加入大于 $X$ 的质数，不改变 $\pi_D(X)$；
- 缺少阈值内任一质数，则 $\pi_D(X)<\pi(X)$。

### 3.3 纯质数幂槽位的 $\psi_F(X)$ 与槽位计权工作定义

对槽位记录 $p^k\leftrightarrow(p,k)$ 定义 von Mangoldt 算术权
$$
\Lambda(p^k)=
\begin{cases}
\log p, & (p,k)\in\mathcal P_{\mathrm{pow}},\\
0, & \text{其他（非质数幂记录）}.
\end{cases}
$$
在已占据纯质数幂槽位集合 $\mathcal O_{\mathrm{pow}}(t)$ 上定义阈值频率对数权重和
$$
\psi_F(X)
:=
\sum_{\substack{(p,k)\in\mathcal O_{\mathrm{pow}}(t)\\ p^k\le X}}\ln p
=
\sum_{\substack{(p,k)\in\mathcal O_{\mathrm{pow},X}(t)}}\ln p.
$$
标准 Chebyshev 函数先定义为纯完备槽位集合 $\mathcal P_{\mathrm{pow},X}$ 上的右连续和，再定义工作用函数：
$$
\psi_0(X)
:=
\sum_{p^k\le X}\ln p
=
\sum_{(p,k)\in\mathcal P_{\mathrm{pow},X}}\ln p
=
\sum_{n\le X}\Lambda(n),
\qquad
\psi(X):=\psi_0(X).
$$
各槽位权非负，且 $(p,k)$ 每个只计一次，因此
$$
\psi_F(X)\le\psi(X),
\qquad
\psi_F(X)=\psi(X)
\iff
\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t).
$$

**证明** 将 $\psi_F(X)$ 按质数频率分组。对每个 $p\le X$，设阈值内已占据的槽位为 $k\in K_p(t)\subseteq\{1,\ldots,\lfloor\log_p X\rfloor\}$，则
$$
\psi_F(X)=\sum_{p\le X}\ln p\sum_{k\in K_p(t)}1
=\sum_{p\le X}|K_p(t)|\ln p
\le\sum_{p\le X}\left\lfloor\log_p X\right\rfloor\ln p
=\psi(X).
$$
等号当且仅当每个 $p\le X$ 的每个 $1\le k\le\lfloor\log_p X\rfloor$ 均属于 $K_p(t)$，即每个阈值内纯质数幂槽位均被占据，条件为 $\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)$。$\square$

由此可得：

- 同一质数 $p$ 的不同槽位 $(p,1),(p,2),\ldots$ 分别贡献 $\ln p$；$k=2$ 的槽位贡献仍是 $\ln 2$，不是 $\ln 4$；
- 同一槽位 $(p,k)$ 被多个同频节点占据时，集合 $\mathcal O_{\mathrm{pow}}$ 只把 $\ln p$ 计一次；额外节点可增加实际维持支出，但不重复增加 $\psi_F$；
- 加入非质数幂频率（或非质数幂记录）不进入纯槽位和，不改变 $\psi_F$；其多频组合修正另归 $\Delta_{\mathrm{comp}}$；
- 缺少阈值内任一纯质数幂槽位 $(p,k)$ 会使 $\psi_F(X)$ 减少 $\ln p$；
- 大于 $X$ 的槽位不影响阈值 $\psi_F(X)$，但会影响更大的阈值或全局极限。

按《CQM_探索_节点弦_切比雪夫-黎曼显式公式ψ的物理意义与质量假设核心研究（探索推导）》的槽位计权工作定义，对频率为质数 $p$ 的节点弦，$p$ 是选定频率单位 $F_{\mathrm{unit}}$ 后的无量纲频率本征值，$F_p=pF_{\mathrm{unit}}$；占据任一位置标记 $k$ 的槽位 $(p,k)$ 贡献对数频率权重
$$
\ln\frac{F_p}{F_{\mathrm{unit}}}=\ln p.
$$
因此纯完备时
$$
\psi_F(X)=\sum_{p^k\le X}\ln\frac{F_p}{F_{\mathrm{unit}}}
=\sum_{p^k\le X}\ln p
$$
是纯完备质数幂槽位代表频率的对数权重和，无量纲，不是总频率和，也不是带量纲绝对能量；其指数形式
$$
\exp\!\bigl(\psi_F(X)\bigr)
=
\prod_{(p,k)\in\mathcal O_{\mathrm{pow},X}(t)}\frac{F_p}{F_{\mathrm{unit}}}
\xrightarrow[\text{纯完备}]{}
\prod_{p^k\le X}p
=
\operatorname{lcm}(1,2,\ldots,\lfloor X\rfloor)
$$
只是无量纲频率比乘积。
非质数幂对应多频组合；若计入完整频率描述，须另加相对对数修正 $\Delta_{\mathrm{comp}}(X)$，其权重与相互作用未由 CQM 动力学给出。上述槽位计权工作定义是探索口径，不是从动力学推出的定理，不改变缺口编号或 `临-26` 状态。

### 3.4 全局生成函数与 $\zeta$ 函数（次级结构对照）

定义 $D$ 上的全局生成函数

$$
Z_D(s):=\sum_{\omega\in D}w_\omega\,\omega^{-s},
$$

其中 $w_\omega$ 为权重（或测度系数），其取值范围与归一化尚未固定。

标准的 Riemann $\zeta$ 函数 Dirichlet 级数表示为

$$
\zeta(s)=\sum_{n=1}^{\infty}n^{-s},\qquad
\operatorname{Re}s>1,
$$

并有 Euler 乘积

$$
\zeta(s)=\prod_{p\in\mathbb P}(1-p^{-s})^{-1},
\qquad \operatorname{Re}s>1.
$$

由此得到：

$$
D=\mathbb N^+,\qquad w_\omega=1\quad(\forall\omega\in D)
\quad\Longrightarrow\quad
Z_D(s)=\sum_{n=1}^{\infty}n^{-s}=\zeta(s).
$$

更精确地，若要求 $Z_D(s)$ 的 Dirichlet 系数与 $\zeta(s)$ 的系数逐项一致，则必须有 $D=\mathbb N^+$ 且在 $\operatorname{Re}s>1$ 上 $w_\omega=1$ 对所有 $\omega\in D$ 成立；若允许任意复权重，则“对应”需要另行定义系数匹配或解析延拓意义，不能仅凭集合包含关系断言。

**质数集与复合数集的区别**：若 $D$ 只包含所有质数而缺少合数，且取 $w_\omega=1$，则

$$
Z_D(s)=\sum_{p\in\mathbb P}p^{-s}=:P(s)
$$

是质数 $\zeta$ 函数（prime zeta），不等于 $\sum_{n\ge1}n^{-s}$。此时仍可以用全部质数写出 Euler 乘积 $\prod_{p\in\mathbb P}(1-p^{-s})^{-1}$，但该乘积不是“只对 $D$ 中元素求和的 $Z_D(s)$”。因此：

- “包含所有质数”是 Euler 乘积质数侧完备的条件；
- “$D=\mathbb N^+$ 且 $w_\omega=1$”才是 $Z_D(s)=\zeta(s)$ 的级数条件。

---

## 4. 与显式公式的边界（非本文主线）

$\psi(x)=\sum_{p^k\le x}\log p$ 由质数幂上的对数加权定义，是左端算术函数。Riemann–von Mangoldt 显式公式是 \(\psi\) 的外部零点谱展开，属于解析数论恒等式，不是 \(\psi\) 的定义，也不是使用 \(\psi(x)\) 的前提。

### 4.1 Riemann–von Mangoldt 显式公式

对 $x>1$，Riemann–von Mangoldt 显式公式为

$$
\psi_0^{\mathrm{mid}}(x)
=x-\sum_{\rho}\frac{x^\rho}{\rho}
-\ln 2\pi-\frac12\ln(1-x^{-2}),
$$

其中 $\psi_0^{\mathrm{mid}}(x)=\tfrac12(\psi(x+0)+\psi(x-0))$ 为显式公式的跳跃点半和约定（区别于标准右连续 $\psi_0$），零点求和按 $|\operatorname{Im}\rho|$ 截断后取极限。

### 4.2 零点配对、Re 展开分母与谱权

利用函数方程 $\xi(s)=\xi(1-s)$ 的零点配对 $\rho\leftrightarrow 1-\rho$，每一对零点项合并为

$$
-\left(\frac{x^\rho}{\rho}+\frac{x^{1-\rho}}{1-\rho}\right)
=-\frac{x^\rho(1-\rho)+x^{1-\rho}\rho}{\rho(1-\rho)},
$$

其分母为 $\rho(1-\rho)$。在临界线配对 $\rho=\tfrac12+i\gamma$（$\gamma>0$）下，$\rho(1-\rho)=\tfrac14+\gamma^2$，共轭对给出 Re 展开

$$
\psi_0^{\mathrm{mid}}(x)
=x-2\sqrt{x}\sum_{\gamma>0}
\frac{\tfrac12\cos(\gamma\ln x)+\gamma\sin(\gamma\ln x)}
{\tfrac14+\gamma^2}
-\ln 2\pi-\frac12\ln(1-x^{-2}).
$$

分子中的 $\tfrac12$ 与 $\gamma$ 决定零点对的振荡振幅与相位结构，分母 $\rho(1-\rho)$（临界线情形 $\tfrac14+\gamma^2$）给出零点对谱权。仅由阈值纯质数幂槽位完备与左端 $\psi$ 计权相等，不能自动得到右端的逐项谱权与零点谱。

### 4.3 与相变量子及不对易关系的联系

该分母的倒数和构成相变量子 $☯$ 的谱表示：

$$
☯=\frac{\xi'(1)}{\xi(1)}
=\sum_{\rho}\frac{1}{1-\rho}
=\sum_{\text{pairs}}\frac{1}{\rho(1-\rho)}
=\sum_{\gamma>0}\frac{1}{\tfrac14+\gamma^2},
$$

其与耦合常数—固有时流速不对易关系 $[\hat u,\hat v_\tau]=i☯$ 的同源联系见 `CQM_探索_节点弦_群论分析.md` §3.8。本节只把显式公式及其 Re 展开列为外部解析边界，不把该谱表示作为本文结论或使用 $\psi(x)$ 的前提。

### 4.4 RH/GRH 的外部地位与条件误差界

RH/GRH 不是本文的推导结论。若在外部采用临界线前提 $\rho=\tfrac12+i\gamma$，非平凡零点被限制在该临界线上，并给出如下经典条件误差界：

$$
\psi(x)=x+O\!\left(x^{1/2}\log^2 x\right),
$$

$$
\pi(x)=\operatorname{Li}(x)+O\!\left(x^{1/2}\log x\right).
$$

零点谱产生的振荡不会消失，只是其包络在临界线前提下统一受 $x^{1/2}$ 控制；这些条件界不改变显式公式的恒等性质，也不构成 $\psi_F(X)=\psi(X)$ 或相变的条件。

本文主线只到 §2–§3 的完备性与权重条件：阈值纯质数幂槽位占据完备 $\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)$ 且每个不同槽位 $(p,k)$ 按 $\ln p$ 计权一次，即足以得到 $\psi_F(X)=\psi(X)$。

- 显式公式右端的零点谱与逐项谱权；
- 相变量子 $☯$ 的显式公式求和表示及其与相关算符的形式对应；
- $Z_D(s)$ 到标准 $\zeta(s)$ 的解析延拓、函数方程或零点谱匹配。

这些对象若另行研究，应作为独立的外部解析接口处理；本文不把它们作为结论，也不以它们作为左端 \(\psi\) 的生成前提。

---

## 5. $\pi$ 与 $\operatorname{Li}$ 的关系

定义对数积分

$$
\operatorname{Li}(x)
=\operatorname{PV}\int_0^x\frac{dt}{\log t},
\qquad x>1.
$$

质数计数函数满足

$$
\pi(x)=\operatorname{Li}(x)+E(x),
$$

其中误差项 $E(x)$ 包含 $\zeta$ 非平凡零点谱项、低阶项与跳跃修正。需要明确：

- $\pi(x)$ 是整数计数函数；
- $\operatorname{Li}(x)$ 一般不是整数；
- 显式公式的平滑版本在质数跳跃点给出半整数 $\pi_0(x)=\frac12(\pi(x+0)+\pi(x-0))$，取右极限才得到整数值 $\pi(x)$；
- $\psi(x)$ 不是整数计数，而是质数幂的对数加权累积；其主项是 $x$，零点谱项给出振荡，不存在“补成整数”的问题。

---

## 6. 额外元素、缺失元素与有限存活集

### 6.1 槽位与频率像变化的阈值影响

下表针对给定时刻的频率像 $D=D(t)$、已占据槽位集合 $\mathcal O_{\mathrm{pow}}=\mathcal O_{\mathrm{pow}}(t)$ 与频率占据数 $\mu(f)=\#\{v:F_v=f\}$；$N_D(X)$ 仍按不同频率值计数。记 $K_p(X):=\lfloor\log_p X\rfloor$。

| 操作 | 对 $\psi_F(X)$ | 对 $\pi_D(X)$ | 对 $N_D(X)$ | 对其他对象的影响 |
|:---|:---:|:---:|:---:|:---|
| 新增槽位 $(p,k)$ 且 $p^k\le X$（此前未占） | 加 $\ln p$ | 若 $p$ 原本不在 $D$ 则加 $1$，否则不变 | 若 $p$ 原本不在 $D$ 且 $p\le X$ 则加 $1$，否则不变 | 可能使槽位完备接近 $\psi$；同槽位重复节点不再计权 |
| 同一槽位 $(p,k)$ 新增同频节点 | 不变 | 不变 | 不变 | 实际维持支出可增加；$\mu(p)$ 增加 |
| 加入非质数幂频率 $m\le X$ | 不变 | 不变（$m$ 非质数） | 若 $m\notin D$ 则加 $1$ | 进入 $\Delta_{\mathrm{comp}}$ 的候选修正并可能影响 $Z_D$ |
| 加入 $1$ | 不变 | 不变 | 若 $1\notin D$ 则加 $1$ | 影响 $Z_D$ 与归一化 |
| 缺少槽位 $(p,k)\le X$ | 减 $\ln p$ | 若 $p$ 的其他槽位仍占据则不变；若 $p$ 完全缺失则减 $1$ | 若 $p$ 完全缺失则减 $1$ | 破坏纯质数幂槽位完备 |
| 缺少全部 $p$ 频率及其槽位 | 减 $K_p(X)\ln p$ | 减 $1$ | 若 $p\le X$ 则减 $1$ | 同时破坏质数频率值与槽位完备 |
| 新增槽位 $(p,k)$ 且 $p^k>X$ | 阈值不变 | 若 $p$ 原本不在 $D$ 且 $p\le X$ 则加 $1$，否则不变 | 若 $p$ 原本不在 $D$ 且 $p\le X$ 则加 $1$，否则不变 | 影响全局 $\mathcal O_{\mathrm{pow}}$、较大阈值与 $Z_D$ |

注意：表中的“$\pi_D(X)$ 不变”依赖于第 3.2 节把 $\pi_D$ 定义为质数限定计数；若改用全元素计数 $N_D(X)$，额外频率值通常会改变计数。槽位记录与频率值计数不能混用：同一质数 $p$ 的多个槽位只给 $D$ 贡献一个频率值 $p$，却在 $\mathcal O_{\mathrm{pow}}$ 中贡献多个槽位。

### 6.2 有限存活集的限制

设给定时刻的实现域 $V_{\mathrm{live}}$ 有限，故频率像 $D=F(V_{\mathrm{live}})$ 有限。则：

1. 若 $D\ne\varnothing$，令 $M=\max D$。对任意 $X>M$，$D$ 不可能包含 $X$ 以内新增的质数频率值；有限时刻的 $D$ 不可能对所有 $X$ 满足全局频率值完备性；
2. 有限 $D$ 与有限 $\mathcal O_{\mathrm{pow}}$ 只能在某个有限阈值 $X\le M$ 上满足阈值质数完备或阈值纯质数幂槽位完备；
3. $Z_D(s)=\sum_{\omega\in D}w_\omega\omega^{-s}$ 是有限指数和（有限 Dirichlet 多项式），在整个复平面上解析，不是标准 $\zeta$ 函数；
4. 有限和不能内禀生成标准 $\zeta$ 的无限零点谱。显式公式中的无限零点求和来自全局 $\zeta$（或相应的无限频率标签纤维）；有限存活集只能做阈值截断近似或有限零点近似；
5. 若要内禀承载无限零点谱，必须取无限时间极限或另行设定无限系统，使 $V_{\mathrm{live}}$ 与 $D$ 在极限中无限。

若 $D$ 无限但缺失无穷多个质数频率值，或 $\mathcal O_{\mathrm{pow}}$ 缺失无穷多个纯质数幂槽位，则对应的 $\pi_D(X)$ 或 $\psi_F(X)$ 与标准函数的差为缺失项之和；此时 $Z_D(s)$ 仍可能是收敛的 Dirichlet 级数，但它不是标准 $\zeta$，其零点谱也不能一般地等同于 $\zeta$ 的零点谱。并且，即使 $\psi_F=\psi$ 或 $Z_D=\zeta$ 在算术侧成立，也不自动给出显式公式右侧的逐项谱权 $\mathfrak c_\gamma^{-1}$；后者需要单独的算符—谱测度匹配，属于独立外部接口（§4）。

---

## 7. 与波函数方案的接口：不是模态集

按 `CQM_探索_节点弦_波函数方案（构造性推导）.md` §1.1–1.2，节点弦波函数定义在三种操作的结果空间上，其本体不是以频率值为指标的模式叠加。需要严格区分三层对象：

1. **实现域** $V_{\mathrm{live}}$：当前前沿存活的节点弦集合；
2. **频率像** $D=F(V_{\mathrm{live}})\subseteq\mathbb N^+$：用于 $\pi_D$、频率占据数与 $Z_D$ 讨论的不同频率值集合；
3. **纯质数幂槽位占据集** $\mathcal O_{\mathrm{pow}}(t)=\{(F_v,k_v):F_v\in\mathbb P\}$：用于 $\psi_F(X)$ 与纯槽位完备判定的附加数据；它不是频率像，不能由 $D$ 单独决定；
4. **长度像** $\mathcal R_{\mathrm{live}}=\{c/F_v:v\in V_{\mathrm{live}}\}$：波函数方案 §1.2 (W2) 中连接分支的候选支撑。

波函数的单节点态在结果空间展开（`CQM_探索_节点弦_波函数方案（构造性推导）.md` (W3)–(W5)）：

$$
|\Psi_i\rangle
=\sqrt{q_{i,\text{产}}}e^{i\varphi_{i,\text{产}}}|\text{产}\rangle
+\sqrt{q_{i,\text{增}}}\sum_{f>F_i}a_i(f)e^{i\chi_i(f)}|\text{增},f\rangle
+\sqrt{q_{i,\text{连}}}\sum_{t\in\mathcal E_i^\mathrm{c}(\mathcal R_{\mathrm{live}})}
g_{i\to t}e^{i\phi_{i\to t}}|\text{连},t\rangle.
$$

其中增殖分支的 $f$ 是涨落频率结果标签，连接分支的 $t$ 是目标节点标签；二者都不是“频率像 $D$ 的模态基”。频率 $F_v$ 在波函数方案中只作为节点固有频率参数和相位读出（§1.3 (W8)–(W9)），不把 $D$ 当作模态标签集。

若后续另行构造以频率值为指标的谱表示 $\{|\omega\rangle\}_{\omega\in D}$，则必须先定义该表示的权重、内积与算符；这属于额外假设，不是实现域或频率像的推论。在该额外表示中，自由相位才可写成

$$
c_\omega(t)\sim e^{-i\omega t},
$$

时间周期按频率约定取 $T_\omega=2\pi/\omega$（角频率）或 $T_\omega=1/\omega$（普通频率），两种约定不得混用。若进一步写演化方程

$$
i\dot c_\omega(t)=\sum_{\omega'\in D}H_{\omega\omega'}c_{\omega'}(t),
$$

则耦合矩阵 $H_{\omega\omega'}$、厄米性、自伴性与测度条件必须额外给定，不能由 $D$ 推出。本文不把 $D$ 定义为模态集，也不以该额外谱表示替代波函数方案的三操作结果空间。（关联：`CQM_探索_节点弦_数学完整构造.md` §2.5；`CQM_探索_节点弦_波函数方案（构造性推导）.md` §1.2、§1.3。）

---

## 8. 结论、研究问题与待定对象

### 8.1 最简结论

1. 频率取值域为 $I=\mathbb N^+$；实现域是当前前沿存活的节点弦集合 $V_{\mathrm{live}}$，频率像 $D=F(V_{\mathrm{live}})\subseteq\mathbb N^+$ 与长度像 $\mathcal R_{\mathrm{live}}=\{c/F_v:v\in V_{\mathrm{live}}\}$ 是它的两个不同投影，都不是“模态集”。
2. 若阈值内质数完备 $\mathbb P_X\subseteq D$，则质数限定计数 $\pi_D(X)=\pi(X)$；若要求全元素计数 $N_D(X)=\pi(X)$，则还须 $D_X=\mathbb P_X$，不能混入 $1$ 或合数。
3. 若阈值内纯质数幂槽位完备 $\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)$ 且每个不同槽位 $(p,k)$ 按 $\ln p$ 计权一次（同槽位重复节点不重复计权），则 $\psi_F(X)=\psi(X)$。按槽位计权定义，$\psi_F(X)=\sum\ln p$ 是纯质数幂槽位代表频率的对数权重和，$\exp(\psi_F(X))=\prod_{p^k\le X}p=\operatorname{lcm}(1,\ldots,\lfloor X\rfloor)$ 只是无量纲频率比乘积，不代表自维持能量总和；非质数幂多频组合另加 $\Delta_{\mathrm{comp}}$。这只是显式公式左端算术对象的吻合，不自动给出右端零点谱权。
4. 若 $D=\mathbb N^+$ 且 $w_\omega=1$，则 $Z_D(s)=\zeta(s)$（先在 $\operatorname{Re}s>1$ 上，再按解析延拓理解）；仅包含所有质数只给出质数侧完备，不能仅凭“包含全部质数”使 $Z_D(s)$ 等于 $\zeta(s)$。
5. **显式公式是外部解析展开，不是本文结论或使用 \(\psi\) 的前提**：本文不推导显式公式右端，也不把零点谱、逐项谱权或相关算符列为系统演化目标（§4）。
6. **有限时刻的存活节点弦集合、频率像与槽位占据集均为有限集**，只能建立有限阈值上的完备对应；这足以在阈值 \(X\) 上使用 \(\psi_F(X)=\psi(X)\)，不需要无限零点谱。
7. **当前研究问题只剩纯质数幂槽位的演化生成与计权规则**：从节点弦规则推出槽位标记 $k_v$、阈值或全局槽位完备 \(\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)\) 以及每个不同槽位计权一次的规则；\(Z_D=\zeta\)、解析延拓与零点谱属于独立可选的外部问题，不是本文主线。

### 8.2 不能推出什么

- 不能把实现域、频率像、长度像混同：$V_{\mathrm{live}}$ 是节点弦集合，$D=F(V_{\mathrm{live}})$ 是频率像，$\mathcal R_{\mathrm{live}}=\{c/F_v\}$ 是长度像；$D$ 不是波函数模态集。
- 不能由“阈值质数完备”推出 $D=\mathbb N^+$，也不能推出所有质数都在 $D$ 中。
- 不能由“全局质数完备”（包含全部质数）直接推出 $Z_D(s)=\zeta(s)$；后者还需要 $D=\mathbb N^+$ 且权重为 $1$。
- 不能把 $1$ 或非质数合数计入 $\pi_D$ 后再声称它不影响 $\pi_D$；质数限定计数与全元素计数必须分开。
- 不能把 \(\psi(x)\) 当成显式公式本身；显式公式是 \(\psi\) 的外部零点谱展开，不是 \(\psi\) 的定义。
- 不能把 $p^k$ 当成频率值 $p^k$：它只是频率为 $p$ 的节点占据第 $k$ 个槽位的记录；频率像完备（$\mathbb P_X\subseteq D$）不能推出槽位完备（$\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}$）。
- 不能在 $\psi$ 前任意乘常数并声称为物理意义；纯完备时 $\psi_F(X)=\sum_{(p,k)\in\mathcal O_{\mathrm{pow}},p^k\le X}\ln p$ 是纯质数幂槽位代表频率的对数权重和，$\exp(\psi)$ 只是无量纲频率比乘积，不是总频率和或绝对能量。
- 不能由纯质数幂槽位完备或 \(\psi_F=\psi\) 推出显式公式右端的零点谱或逐项谱权；但这些右端对象也不是使用 \(\psi(x)\) 的前提。
- 不能把 RH/GRH 的可用性当成集合论条件或演化机制的推论；它们既不是纯质数幂槽位完备的条件，也不是相变触发条件。
- 不能把有限存活集或有限频率像当作标准 \(\zeta\) 无限零点谱的内禀实现；有限阈值完备只需有限频率像。
- 不能从 \(D\) 的集合论结构推出耦合矩阵 \(H\)、权重 \(w_\omega\)、频率映射 \(F\) 的具体形式，也不能推出外部零点谱相关算符或谱测度。

### 8.3 真正的研究问题：解析前提的演化生成

集合论分析只给出“达到什么条件才能使用解析工具”的判定表；动力学部分必须回答这些条件如何由系统演化生成。以下按生成链分层列出待推问题、条件性结构与边界；各条均不升级为已证结论。

#### 8.3.1 实现域与频率像的生成

从产出、增殖、连接三类操作及其组合规则，推出当前前沿存活节点集 $V_{\mathrm{live}}(t)$、频率像 $D(t)=F(V_{\mathrm{live}}(t))$ 及其极限，而不是把 $D$ 直接当作给定集合或模态集。

#### 8.3.2 生成链与两层关系

生成链记为

$$
\text{离散}\to\text{原子化}\to\text{配对}\to\text{非平凡质数化}\to\text{质数节点量子-声子化}\to\text{质数幂}\to\psi+\zeta\to\text{显式公式（外部解析边界）}.
$$

五步相变链是概括的一般链，本链是⑤原子化之后的具体细节链，二者为一般与细节关系。

#### 8.3.3 原子化的条件性位置

节点弦本来就是离散的，离散是其本征底空间，不是原子化产生的结果；原子化是局部关系／连接减少、结构简化、节点趋于孤立，不是关系归零，仍保留残余局部关系；最极端状态是节点与任何其他节点均无连接（局部连接图边集为空、度数为零），节点只剩内禀属性，此时若其余属性全同才得到完整 $S_n$ 与占据数描述，一般原子化不能直接假定完整 $S_n$。原子化不是⑤内独立公设，其趋势须由②扩大化达到极限、③平均化占优、④危机化及连接衰退／删边律推出；当前②扩大化的新核动力学生成与 W20 规则值未闭合，故原子化只列为条件性引理，不能宣布已推出，归 `临-26`。

#### 8.3.4 非平凡质数化

在生成槽位记录 $p^k$ 之前须先有非平凡质数化：由乘积合成 $\otimes$ 构造不可约原子并证明唯一分解（自由交换幺半群同构到质数生成元），该桥归 `临-26`。

#### 8.3.5 质数节点量子-声子化：占据数、Fock 空间与槽位记录读出

质数化完成后按顺序进入质数节点量子-声子化：质数生成元 $p$ 作为对数频率步长 $\ln p$ 的离散量子，第 $k$ 个占据态 $|k\rangle_p$ 记录频率为 $p$ 的节点弦占据第 $k$ 个位置槽位（记录为 $p^k$，节点频率仍为 $p$），候选升阶算符等价于槽位记录的同源乘积 $p^k\otimes p=p^{k+1}$。其结构机制是自由交换幺半群

$$
M\cong\bigoplus_{p\in\mathbb P}\mathbb N e_p
$$

在原子化达到完全孤立极限（或按相应粗粒化）后，$S_n$ 去标签使状态只由占据数向量 $(k_p)$ 标记，线性化即对称代数／玻色型 Fock 空间

$$
S\!\left(\bigoplus_{p\in\mathbb P}\mathbb C e_p\right),
$$

其占据数、产生湮灭算符与槽位记录读出为

$$
\hat a_p^\dagger|k_p\rangle=\sqrt{k_p+1}|k_p+1\rangle,\qquad
\hat N_p=\hat a_p^\dagger\hat a_p,\qquad
\hat F=\exp\!\left(\sum_p\hat N_p\ln p\right)=\prod_p p^{\hat N_p},
$$

单模占据数 $k_p$ 的算术记录为 $p^{k_p}$（表示频率为 $p$ 的节点弦占据第 $k_p$ 个槽位，不表示节点频率值变成 $p^{k_p}$）；费米型只允许 $k_p\in\{0,1\}$，不能产生高槽位记录；加性变量是 $u=\ln f$，不是频率加法 $kp$。该量子-声子化是质数幂生成的主候选机制，条件性结构对应成立，真空态、内积、归一化、可达性、阶梯算符与选择定则及记忆核耦合未证，归 `临-26`。

#### 8.3.6 声子占据数激发与闭环相位单值性候选

同一质数模式的重复同源累积在 Fock 对应下可读作该模式的声子占据数激发（单模槽位记录 $p^{k_p}$、多模槽位记录乘积 $\prod_p p^{k_p}$），但这只是结构对应，不是已证的增殖动力学机制，仍归 `临-26`。

动力学候选为闭环相位单值性：配对与闭环反馈给闭合回路 $\mathcal C_p$ 及相位 $\theta_p\sim\theta_p+2\pi$，单值条件使

$$
\hat N_p=-i\partial_{\theta_p},\qquad
\hat a_p^\dagger=e^{i\theta_p}\sqrt{\hat N_p+1}
$$

取整数 $k_p$；候选条件为

$$
\frac{1}{2\pi}\oint_{\mathcal C_p}p_u\,du=k_p,\qquad
p_u=\frac{v_\tau}{☯},
$$

其中 $u=\ln f$ 与既有 $u=\ln r$ 须先对齐归一化；质数化给步长 $\ln p$，故 $\hat F=\prod_p p^{\hat N_p}$。记忆核只负责延迟权重、相位偏移与扇区选择，不产生整数谱。形式上相当于玻色型声子（每质数 $p$ 为一简正模、$k_p$ 为占据数，质数声子／算术声子形式类比），但未证与晶格或材料声子同一；紧致回路、步长来源、归一化、选择定则与记忆核接口未证，归 `临-26`。

#### 8.3.7 候选补位、分解配对与未证边界

候选补位规则：若偶数 $E=p+q$ 有 Goldbach 分解，已有质数节点 $p$ 与 $E$ 配对可取补质数 $q=E-p$ 补充生成元，再经质数节点量子-声子化生成 $q^k$；该规则只对合法分解成立，Goldbach 为外部假设，覆盖性与权重归一未证；同源选择定则及与记忆核的接口仍未证。

分解配对候选机制：偶数节点按 $E=p+q$ 概率分解为质数对，奇数节点按 $N=p+E\to p+q+r$ 递归分解（二质数情形仅 $N=2+(N-2)$）；它是加性分解，只补质数生成元，不代替质数节点量子-声子化生成 $p^k$，权重与覆盖性未证，归 `临-26`。

#### 8.3.8 纯质数幂槽位完备、权重与占据数的生成

**槽位完备的生成。** 证明阈值内或全局的槽位覆盖 $\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)$（或极限成立）；这是槽位占据关系，不是 $\mathcal P_{\mathrm{pow},X}\subseteq D$ 的频率值包含关系。频率像 $D$ 可以含非质数幂频率；同一质数频率的多个槽位在 $D$ 中只投影为一个频率值 $p$，槽位完备还要求每个 $p^k\le X$ 的位置 $k$ 上有频率为 $p$ 的节点占据。每个不同槽位 $(p,k)$ 只计一次 $\ln p$；同槽位重复节点不重复计入 $\psi_F$，但可能增加实际维持支出。若只生成质数频率值而不生成高位置槽位，则只能对应 $\pi$ 侧，不能对应 $\psi$ 与 Euler 局部因子。

**权重、占据数与测度的生成。** 由节点占据数 $\mu_t(f)$、槽位标记 $k_v$、出生/删点与传递规则导出槽位占据集 $\mathcal O_{\mathrm{pow}}(t)$ 及权重规则，使阈值 $\psi_F$ 与 $\psi$ 一致；$Z_D$ 与 $\zeta$（或相应 Dirichlet 级数）的频率值权重匹配只作可选全局对照；同频节点不能未经槽位规则就直接重复计数。非质数幂多频组合的修正 $\Delta_{\mathrm{comp}}$ 需另行由动力学给出，均归 `临-26`。

#### 8.3.9 复合频率、乘积传递与止步边界

**复合频率与乘积传递（仅作可选对照）。** 说明乘积传递／闭路结构何时产生复合频率的幂次累积；它只为“全局 \(D=\mathbb N^+\) 时 \(Z_D=\zeta\)”提供可选结构对照，不是阈值 \(\psi_F=\psi\) 的前提；非质数幂多频组合在完整频率描述中的相对对数修正另记 $\Delta_{\mathrm{comp}}$。

**止步边界。** 显式公式右端零点谱、逐项谱权、相关算符与谱测度不纳入本文待推项；若另行研究，应作为独立外部接口，不回到纯质数幂槽位完备或相变链中充当必要环节。

### 8.4 待定对象

以下对象在本篇集合论分析中尚未固定：

| 对象 | 当前状态 | 影响 |
|:---|:---|:---|
| 频率映射 $F:V_{\mathrm{live}}\to I$ | 待定 | 决定 $D=F(V_{\mathrm{live}})$ 的有限/无限、是否为 $\mathbb N^+$ 或其子集 |
| 存活节点集 $V_{\mathrm{live}}(t)$ 的“前沿”定义 | 待定 | 决定取全部存活节点还是前向树前沿子集；两者给出的频率像不同 |
| 槽位标记 $k_v$ 与占据集 $\mathcal O_{\mathrm{pow}}(t)$ | 待定（归 `临-26`） | 决定纯质数幂槽位是否完备、同槽位重复节点如何计权，以及 $\psi_F$ 的生成 |
| 权重/测度 $w_\omega$、占据数 $\mu_t(f)$ | 待定 | 决定 $Z_D(s)$ 的频率值权重与归一化；与槽位权重 $\ln p$ 分开 |
| 显式公式右端零点谱、逐项谱权与相关算符 | 不属本文主线 | 仅为外部可选接口；不是使用 $\psi$ 或纯质数幂槽位完备的条件 |
| 额外频率指标表示的耦合矩阵 $H_{\omega\omega'}$ | 待定 | 若另行构造该表示，决定其具体动力学；集合论层不推出，也不把它当作模态集定义 |
| 频率像 $D(t)$ 的有限/无限与增长方式 | 待定 | 决定可满足的完备性层级与有限/无限限制 |
| 动力学生成 $V_{\mathrm{live}}(t)$、$D(t)$ 与 $\mathcal O_{\mathrm{pow}}(t)$ 的规则 | 待定 | 决定系统是否能演化出纯质数幂槽位完备、前沿存活与所需谱权 |

### 8.5 外部依据

本节所列解析数论结果均为外部经典结果，不作为 CQM 内部定理：

- B. Riemann, *Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse*, Monatsber. Königl. Preuß. Akad. Wiss. Berlin (1859), 671–680.
- H. von Mangoldt, *Zu Riemann's Abhandlung „Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse“*, J. Reine Angew. Math. **114** (1895), 255–305.
- H. von Koch, *Sur la distribution des nombres premiers*, Acta Math. **24** (1901), 159–182, DOI: 10.1007/BF02403071.
- H. Iwaniec, E. Kowalski, *Analytic Number Theory*, AMS Colloq. Publ. **53** (2004), Ch. 5（显式公式与 RH 误差界标准表述）。
- 另见 `CQM_探索_节点弦及其差异动力学.md` §7.4 的外部依据条目。
