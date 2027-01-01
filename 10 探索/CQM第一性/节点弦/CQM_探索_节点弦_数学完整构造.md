**完整数学构造（定义、规则以及机制清晰的构造）是 Lean 形式化的前提。** 定义、规则与机制未齐备或仍属待推、缺口的内容不直接进入 Lean 形式化，也不以公理声明、占位定义或未经证明的断言替代。

# 节点弦模型：三原子操作、双谱与差异动力学的数学构造

## 摘要

节点弦模型以因果节点为基本存在单位，以节点弦 $\mathfrak{s}_v=(v,\hat E_v,\hat F_v)$ 为存在形态，以有向因果边为节点间关系。模型由两对形式共轭关系 $[\hat E,\hat T]=i\hbar$ 与 $[\hat L,\hat F]=ic$、两套独立本征谱、三个互斥原子操作及其概率演化律、五通道零和账目和差异动力学组成。本文给出一个参数化规则系统：定义关系与规则由主文给出，初态另行给定；在幂律谱分布假设下，数值参数为 $\sigma,s_E,\varepsilon,\lambda$（若两谱取无参数固定分布，则只余 $\varepsilon,\lambda$）；连接目标选择核 $\mu_{i\to t}$、全局调度核 $\kappa_\mathrm{sch}(i\mid\xi)$ 与分配—乘积传递规则 R2 是规则层对象而非额外数值参数。在 H1–H4 与 R1 下，给定初态、谱分布（及其形状参数，若有）、$\varepsilon,\lambda$ 以及 $\mu,\kappa_\mathrm{sch}$ 后，局部转移核合成出唯一的一步转移核与有限步路径概率；R2 给出成功主动边的传递因子、留存份额、路径乘积与有向闭路和乐的完整乘积传递机制，是扩大化—平均化之间的完整动力学机制，也给出有限图闭路谱的乘积根据；质数频率侧的谱权由 $W_n(s)=cn^{-s}$ 的定义与按频率值计权的支撑条件给出。五步差异动力学链是一般动力学规律；纯质数幂槽位占据完备 $\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)$ 与槽位计权规则才是使用 $\psi(x)$ 的判据，配对—提升—零点对应不再作为已给定机制；质数幂生成的主候选是质数节点量子-声子化（原子化完全孤立极限／粗粒化→占据数→玻色型 Fock→单模槽位记录 $p^{k_p}$），其条件性结构对应成立而动力学未证，归临-26；算术 $\zeta$、显式公式零点谱与相变序列不属本文主线。$\kappa_\mathrm{sch},\mu$ 的具体形式与 R2 的具体解析形式、逐边校准仍列为缺口。整数频率条件自动给出 $F_j\in\mathbb Z_{>0}$，节阈值下界 $1$ 自动满足，不列为独立参数。主文保留五通道账目代数、$C_4$ 与 $\Theta$ 的代数恒等式及待证命题索引；$A_4$ 相变骨架、正四单纯形度量、张量对接与质子尺度等待推项与外部对照隔离在附录 A，不作为已证明的物理结论。

**关键词**：节点弦；差异动力学；三原子操作；双谱；非对易关系；概率演化；$A_4$；算术张量几何

## 1 引言与规则范围

本文讨论的对象不是弦论意义下的弦，而是差异动力学中的有限本体单元。其核心结构包括：

1. **本体定义**：节点弦由因果节点、节点代价能量算符与再生产频率算符构成；因果边是节点间的有向边表关系（不预设几何空间），不是节点弦定义的一部分。
2. **谱结构**：独立成谱的只有频率谱与能量谱；固有时、长度及其他量均按固定系数倒数像或固有层关系给出，不另立独立谱。两谱的概率分布族是模型假设；当前取幂律族，$\sigma,s_E$ 只在各自族内有参数意义；也可采用无参数固定谱分布形式，此时 $\sigma,s_E$ 退出参数表；换分布的影响与形式结论保留条件见 §3.2。
3. **动力学规则**：产出、增殖、连接三个原子操作互斥；节点 $i$ 每次被调度执行事件时必付维持代价 $E_i$，未被调度的节点不扣维持代价；操作倾向 $q_i$ 按结果与遗忘项更新；增殖与连接各自分为成功、失败两个子结果。
4. **记账与结构**：五通道零和流量、交易张量、平衡张量、利润率、共享核平均化以及差异动力学五步链（一般动力学规律）。
5. **机制、待推与外部对照**：乘积传递与闭环和乐属于完整动力学机制；纯质数幂槽位占据完备与槽位计权规则是待推条件，配对—提升—零点对应不再作为已给机制，质数节点量子-声子化为质数幂生成的主候选机制（条件性结构对应，动力学未证，归临-26）；$A_4$ 组合骨架与正四单纯形度量、张量矩阵表示、质子尺度检验，以及各规则核与 R2 的具体解析形式、逐边校准与复化校准属于待推项；算术张量几何等属于外部对照。

本文严格区分以下层次：

- **定义与指定**：对象、状态量，以及已识别的差异化对象、扩大化对象、系统与形式这些元对象；系统状态、具体形式实现、参数与初态均不属于差异动力学；
- **规则**：局部转移核、全局调度、边界规则、删点规则 R1 与分配—乘积传递规则 R2；
- **前提**：H1–H4、初态与参数域；
- **一般动力学规律与机制**：五步差异动力学链、乘积传递与闭环和乐；纯质数幂槽位占据完备与槽位权重为待推判据（$Z_F$ 的频率值权重另属次级对照），配对—提升—零点对应不属于已给定机制，质数节点量子-声子化为质数幂生成的主候选机制（归临-26）；
- **恒等式与命题**：由定义、规则、前提与机制直接得到的结论；
- **待推**：具体函数形式、参数数值、校准、严格化、可达性证明与相变输出；
- **外部前提与对照**：算术张量几何等外部结果只作对照；$\zeta$ 的解析延拓、函数方程与零点谱若被引用，均按外部解析结果标明；RH/GRH 不作为本模型的内部结论或相变条件；
- **缺口**：尚未由现有规则推出的项，保留原有编号，不提升为已证结论。

全文采用简体中文与标准 LaTeX 记号。$h$ 为普朗克常数，$\hbar=h/(2\pi)$，$c$ 为光速。能量刻度统一以 $E$ 表示代价，产出统一以 $P$ 表示，频率谱谱值统一以 $f=F_\mathrm{fl}^{(i)}$ 表示，偏离量统一以 $k=f-F_i$ 表示。


### 1.1 规则系统定位

本文给出的是一个**参数化规则系统**：定义关系与规则由主文给出，初态另行给定；在幂律谱分布假设下，数值参数为 $(\sigma,s_E,\varepsilon,\lambda)$（若两谱取无参数固定分布，则只余 $\varepsilon,\lambda$）；目标选择核 $\mu_{i\to t}$、全局调度核 $\kappa_\mathrm{sch}(i\mid\xi)$ 与分配—乘积传递规则 R2 是规则层对象而非额外数值参数。五步差异动力学链是一般动力学规律；指定的元对象是差异化对象（如 $X=\pi_i=R_i^{H}/D_i$）、扩大化对象（如 $N$）、系统（如 $S$，由节点构成的总和，即节点及其关系）与形式（如 $F$，相变后的系统形式槽位）；系统状态、具体形式实现、数值参数与初态均不属于差异动力学，分别作为模型状态、形式实现、参数与初态输入。乘积传递与闭环和乐属于完整动力学机制；纯质数幂槽位完备与槽位权重是待推判据，配对—提升—零点对应不再作为已给机制，质数节点量子-声子化为质数幂生成的主候选机制（条件性结构对应，动力学未证，归临-26）。在 H1–H4 与 R1 下，给定初态、谱分布（及其形状参数，若有）、$\varepsilon,\lambda$ 与 $\mu,\kappa_\mathrm{sch}$ 后，局部转移核与全局转移核确定，有限步路径上的概率分布唯一（命题 11）；R2 给出成功主动边相对事件前可动用余额的传递因子、留存份额与沿路径的乘积传递。$\mu$、$\kappa_\mathrm{sch}$ 的具体形式与 R2 的具体解析形式、逐边校准仍属待推项；删点规则 R1 的物理依据见 §5.2。严格无界算符实现、全图危机化及所有相变、质子尺度结论不作为主链已证结论；主文仅保留五通道账目代数与 $C_4$、$\Theta$、$\mathcal Q$ 的代数恒等式，待推项与外部对照统一隔离在附录 A。

### 1.2 假设、规则与主要记号

除已给定义、初态约定与基本记号外，本文使用下列假设与规则；它们不是从第一性原理推出的定理，凡依赖它们的结果均在命题或说明中注明。

| 编号 | 内容 | 地位 |
|:---|:---|:---|
| H1 | 生成树前提：每个非根节点恰有一条入向前向边，前向边构成以原初节点为根的生成树，故 $N_\mathrm{fwd}=V-1$ | 计数假设；必然性列缺口 |
| H2 | 参数域：$\sigma>1$（使用无条件均值时 $\sigma>2$），$s_E>1$，$\varepsilon\in(0,1)$，$\lambda\in[0,1)$；若采用无参数固定谱分布，则 $\sigma,s_E$ 条件转为所选分布的归一化与矩条件 | 参数限定；无参数谱分布时转为分布条件 |
| H3 | 全局调度：离散全局步 $n=0,1,\dots$，$n=0$ 为初态；对 $n\ge1$ 层号取 $\tau=n$，每步按给定调度核 $\kappa_\mathrm{sch}(i\mid\xi_{n-1})$ 选一个存活节点执行一次事件；新节点出生步不执行事件、不扣维持代价 | 规则输入；$\kappa_\mathrm{sch}$ 具体形式待推 |
| H4 | 条件独立抽样：给定当前状态与已选操作后，频率谱值、能量谱值（仅在新节点出生时抽取；根节点产出值在初态抽取）与连接目标按 §4.7 顺序抽样，所需随机变量在给定状态下条件独立；成功或失败由抽到的谱值或目标确定性判定 | 概率模型假设 |
| R1 | 删点规则：被选节点若 $\widetilde R_i<0$，在该步事件前删除该节点及其前向子树，并删除与之关联的全部回边；其当前历史剩余余额注销记入 $W_\tau$ | 规则；物理依据见 §5.2 |
| R2 | 分配—乘积传递：对层 $\tau$ 的成功主动边 $e:i\to j$，记 $R_i^{H,(\tau,-)}=R_i^{H,(\le\tau-1)}$，以事件前可动用余额 $\widetilde R_i^{(\tau,-)}=R_i^{H,(\tau,-)}-E_i>0$ 定义传递因子 $r_e=E_e/\widetilde R_i^{(\tau,-)}\in(0,1]$、留存份额 $r_{i,\text{留}}=1-r_e$，路径取乘积、有向闭路取和乐 $\Omega_C=\prod_{e\in C}r_e$ | 完整乘积传递机制（已给定）；不改变定义 12、16、19 的支付与账目；具体解析形式、逐边校准、复化校准与推广列缺口 13、25、28 |

**规则 R2（分配—乘积传递规则）** 对第 $\tau$ 步的成功主动边 $e:i\to j$，记事件前历史剩余 $R_i^{H,(\tau,-)}:=R_i^{H,(\le \tau-1)}$（即 $R_i^{H,(-)}$ 在该步的层标写法），源节点在事件前的可动用余额为

$$
\widetilde R_i^{(\tau,-)}:=R_i^{H,(\tau,-)}-E_i>0
$$

（成功增殖或成功连接均保证 $E_e\le\widetilde R_i^{(\tau,-)}$）。定义边传递因子与留存份额

$$
r_e:=r_{ij}:=\frac{E_e}{\widetilde R_i^{(\tau,-)}}\in(0,1],
\qquad
r_{i,\text{留}}:=1-r_e\ge0,
\qquad
r_{i,\text{留}}\widetilde R_i^{(\tau,-)}
=\widetilde R_i^{(\tau,-)}-E_e
$$

即留存份额乘以事件前可动用余额等于事件后余额（留存额）。

每个事件层至多一条主动边（一次事件至多建一条边）；失败事件或无主动边时 R2 不适用。沿主动路径取 $\prod_{e\in\text{path}}r_e$；有向闭路的和乐定义为 $\Omega_C:=\prod_{e\in C}r_e$，只对由主动边构成的有向闭路定义，若允许逆边须另定逆边因子 $r_{e^{-1}}$（缺口 13）。R2 给出边传递因子、路径乘积与闭路和乐的完整乘积传递机制，并作为正利润率势 $Y_i=1+\pi_i$ 的乘性对齐 $Y_j=Y_i r_{ij}$ 的乘积根据；质数频率值的形式谱权 $W_p(s)=cp^{-s}$ 属附录 A.2 的复谱权读法，不由逐边实数 R2 校准产生；R2 只承担有限图闭路和乐的乘积根据，不承担算术 $\zeta$ 或零点对应。它不改变定义 12、16、19 的支付与账目，主链现有的回边代价单调性、共享核守恒与环秩归属不依赖 R2。R2 不由谱分布、数值参数、记账恒等式或差异动力学反推；其具体解析形式、逐边校准、逆边因子、复化校准与一般图推广仍属待推项（缺口 13、25、28）。

表 1 列出主文反复使用的记号，各量的完整定义见对应定义或规则。

| 记号 | 含义 |
|:---|:---|
| $F_i,\ E_i=hF_i$ | 节点固有频率与能量刻度维持代价 |
| $P_i=hn_i$ | 节点产出谱值；$n_i$ 在出生时按 $\sigma_E(n)$ 抽取 |
| $L_i^\text{固有},\ L_e,\ L_i$ | 长度像（均定义在各自频率／谱量子数 $\mathbb Z_{>0}$ 上）：节点固有长度像 $L_i^\text{固有}=hc/E_i^\text{固有}=c/F_i$（粗略物理图像称“弦长”）；连接代价长度像 $L_e=hc/E_e=c/F_e$（前向边取 $E_j$、回边取 $E_t$）；产出侧长度像 $L_i=hc/P_i$。集合论结构见 §2.5 |
| $R_i^{H,(-)},\ \widetilde R_i=R_i^{H,(-)}-E_i$ | 事件前历史剩余与可动用余额 |
| $K_i=\lfloor(\widetilde R_i)_+/h\rfloor$ | 增殖上界 |
| $q_i=(q_{i,\text{产}},q_{i,\text{增}},q_{i,\text{连}})$ | 操作倾向 |
| $R_i^{H,(\tau,-)},\ \widetilde R_i^{(\tau,-)},\ r_e,\ r_{i,\text{留}},\ \Omega_C$ | 事件前历史剩余 $R_i^{H,(\tau,-)}=R_i^{H,(\le\tau-1)}$、事件前可动用余额 $\widetilde R_i^{(\tau,-)}=R_i^{H,(\tau,-)}-E_i$、主动边传递因子、留存份额与有向闭路和乐（R2） |
| $Y_i=1+\pi_i$ | 正利润率势（历史口径；R2 乘性对齐用，单层口径见基础篇 §6） |
| $\theta_i,\ \chi_i$ | 给定增殖或连接操作时的条件成功率 |
| $\mu_{i\to t}$ | 连接目标选择核（待推规则） |
| $\kappa_\mathrm{sch}(i\mid\xi)$ | 全局调度核（规则输入，待推） |
| $\rho_i(f),\ \sigma_E(n)$ | 频率谱与能量谱权重 |
| $\sigma,\ s_E,\ \varepsilon,\ \lambda$ | 四个数值参数（幂律谱分布假设下；无参数固定谱分布时只余 $\varepsilon,\lambda$） |
| $\mathsf H^{(\pi)}(n)$、$\mathcal H^{(\pi)}_{ij}(n)$ | 节点弦利润率历史差异全对族（定义 30，§7.4） |
| $\mathcal K(t)$ | 共享平均化核（归一化；候选统一谱表示见 §7.4，具体谱测度与参数待推） |
| $K_\mathrm{mem}(t)$ | 一般记忆核的因果谱表示候选（§7.4；与转移核 $K(\xi,\cdot)$ 区分） |
| $\mathcal D_i$ | 删点映射：删除节点 $i$ 及其前向子树 |

## 2 节点弦的基本定义

### 2.1 节点弦与因果边

**定义 1（节点弦）** 节点 $v$ 的节点弦定义为

$$
\mathfrak{s}_v=(v;\hat E_v,\hat F_v),
$$

其中 $v$ 是因果节点，$\hat E_v$ 是节点代价能量算符，即存在论代价算符，$\hat F_v$ 是节点再生产频率算符。$\hat E_v$ 的谱给出能量本征值；$\hat F_v$ 的谱给出频率本征值。

因果边连接不同节点，按节点收成因果边表 $\vec e_v=(e_1,e_2,\dots)$，允许有限多条边；这里的“向量”仅指按边索引的列，不是几何空间中的向量。边只带有向性、相对节点的主动/被动正负角色、支付代价与重数，不预设内积、夹角或所在空间；边分为主动边与被动边。因果边不属于节点弦自身的定义部分。

**定义 2（边角色）** 对节点 $v$：

- 主动边：节点发出、相对该节点为支出并记负的边，包括前向边与主动回边；
- 被动边：节点接收、相对该节点为收入并记正的边，包括前向获得与回边获得；
- 前向边：前节点 $i$ 到后节点 $j$，支付后节点固有代价 $E_j$；
- 回边：节点 $i$ 到被回节点 $t$，支付被回节点固有代价 $E_t$；
- 自环骨架：单节点加自环的拓扑形态，自环不计入连接所建回边。

本文采用生成树前提作为计数约定：每个非根节点恰有一条入向前向边，前向边构成以原初节点为根的生成树，因此全图连通且 $N_\mathrm{fwd}=V-1$。该前提的必然性本身列入缺口。

**说明（边数据与序结构）** 因果边不预设任何内部或外部几何空间，也不带角度型方向；每条边只给出有向性、相对节点的主动/被动正负角色、支付代价与重数。前向边构成以原初节点为根的生成树，其祖先—后代关系给出树形偏序；回边可形成有向环，故完整图是带正负账目角色和代价权的有向多重图。取有向路径的可达关系得到预序，强连通分量凝聚后得到偏序；不得把完整含环图直接当作偏序集，也不得把因果边当作几何空间中的向量。

### 2.2 粗略物理图像（非定义）

节点弦的粗略物理图像是一根弦：弦按该节点的固有频率 $F_v$ 作单频振动，振动源指定在弦的一个端点，另一端不另设振源。这里“弦”“弦长”“单频振动”都只是帮助理解的粗略物理图像，不是数学定义，也不是模型假设；节点弦的严格定义见 §2.1，长度像的集合论结构见 §2.5。此图像不引入额外维或端点规范荷载体，也不把长度像另立为独立代价算符。

在能量刻度下，固有代价为

$$
E_v^\text{固有}=hF_v,
$$

其长度像为

$$
L_v^\text{固有}=\frac{c}{F_v}.
$$

产出侧的长度像另由产出谱值定义：

$$
L_v=\frac{hc}{P_v}.
$$

节点固有长度像定义在频率取值集 $\mathbb Z_{>0}$ 上（§2.5）；“弦长”只是这一长度像的粗略物理图像，不作算符等式使用；产出侧长度像 $L_v=hc/P_v$ 不由节点长度像给出。

### 2.3 两对共轭关系与两套谱

**定义 3（两对共轭关系）** 节点代价能量算符 $\hat E_v$ 与节点固有时 $\hat T_v$ 满足

$$
[\hat E_v,\hat T_v]=i\hbar,
$$

因果边长度算符 $\hat L_e$ 与节点频率算符 $\hat F_v$ 满足

$$
[\hat L_e,\hat F_v]=ic.
$$

由 Robertson 不等式，

$$
\Delta E\,\Delta T\ge\frac{\hbar}{2},\qquad
\Delta L\,\Delta F\ge\frac{c}{2}.
$$

两对共轭关系不得同时取定；独立成谱的只有两套：频率谱 $\operatorname{Spec}(F)$ 与能量谱 $\operatorname{Spec}(E)$。固有时 $\tau_i=1/F_i$ 与产出长度像 $L_i=hc/P_i$ 是固定系数倒数像，不是独立谱；不能写成 $\hat T=1/\hat F$ 或 $\hat L=hc/\hat E$，否则相应对易子归零。

由 $[\hat L,\hat F]=ic$ 得 $[\hat F,\hat L]=-ic$，故

$$
e^{i\theta\hat F}\hat L\,e^{-i\theta\hat F}
=\hat L+i\theta[\hat F,\hat L]
=\hat L+\theta c.
$$

因此 $\hat F$ 生成 $\hat L$ 的平移。频率本征值与长度像不能作为同一同时本征态上的确定配对值。

**有限维示例（非严格实现）** 为说明 Weyl 关系的离散类比，取 $M$ 维 Weyl 对

$$
C=\operatorname{diag}(1,\omega,\dots,\omega^{M-1}),\qquad
S=\text{循环移位},\qquad
\omega=e^{2\pi i/M},
$$

则 $CS=\omega SC$，$[C,S]=(\omega-1)SC$，且 $\lVert[C,S]\rVert=2\sin(\pi/M)$。重标度

$$
\hat L_M=\frac{c}{2\sin(\pi/M)}C
$$

可使 $\lVert[\hat L_M,\hat F_M]\rVert=c$。该有限维对只是实现示例，不是 $[\hat L,\hat F]=ic$ 的严格实现；有限维对易子不自动等于 $ic$。两对共轭关系在本文中作为形式共轭关系使用；严格无界自伴算符的定义域、Weyl 关系、谱测度以及 $L=hc/P$ 与固有长度像的谱层衔接均列入缺口 1。

### 2.4 固有层与谱层的区分

**定义 4（固有层量）** 对任意节点 $i$，

$$
F_i\in\mathbb Z_{>0},\qquad
\tau_i=\frac{1}{F_i},\qquad
E_i=hF_i,
$$

其中 $F_i$ 是节点固有频率，出生后固定；$\tau_i$ 是节点固有时；$E_i$ 是节点维持与供给支付的能量刻度代价。原初节点取

$$
F_\mathrm{root}=1,\qquad \tau_\mathrm{root}=1,\qquad E_\mathrm{root}=h.
$$

固有层量是确定的数，满足

$$
E_i^\text{固有}=hF_i,\qquad
E_i^\text{固有}\tau_i=h,\qquad
L_i^\text{固有}=\frac{hc}{E_i^\text{固有}}=\frac{c}{F_i}.
$$

**定义 5（能量谱与产出）** 独立成谱的是能量谱 $\operatorname{Spec}(E)$。节点 $i$ 的产出谱值 $P_i$ 在出生时按 $\sigma_E$ 抽取并固定；产出操作使用该值（不再重新抽取）：

$$
P_i\in\operatorname{Spec}(E),
$$

其长度像为

$$
L_i=\frac{hc}{P_i}.
$$

$P_i$ 只标节点，不标谱；$L_i$ 不独立成谱。$\operatorname{Spec}(E)$ 不是频率谱 $\rho_i(f)$；频率谱只定义在频率与固有时一侧。

**定义 6（频率谱与涨落频率）** 节点 $i$ 的涨落频率本征值为

$$
F_\mathrm{fl}^{(i)}=f\in\mathbb Z_{>0},
$$

频率谱的谱值为 $f$，不是偏离值。若 $f>F_i$，定义偏离量

$$
k:=f-F_i\in\mathbb Z_{>0}.
$$

只有增殖成功结果才把 $k$ 作为后节点固有频率 $F_j$。若显式写成节阈值，则由 $F_j=k\in\mathbb Z_{>0}$ 自动有下界 $f_0=1$，由正整数条件自动满足，不是独立待定参数。

**定义 7（节点状态）** 对节点 $i$，节点状态至少由下列量组成：

$$
\xi_i=(F_i,E_i,P_i,R_i^{H},D_i,q_i,\vec e_i,\dots),
$$

其中 $F_i$ 为固有频率，$E_i=hF_i$，$P_i$ 为产出谱值，$R_i^{H}$ 为历史剩余，$D_i$ 为历史总付出，$q_i=(q_{i,\text{产}},q_{i,\text{增}},q_{i,\text{连}})$ 为操作倾向，$\vec e_i$ 为因果边表（按边索引的形式向量，不预设几何空间）。未列出的内部记忆与图指针按需要记入历史场。

### 2.5 频率取值集与长度像的集合论结构

**实现域与两个像（关联 `CQM_探索_节点弦_集合论分析.md` §1.1）**。当前前沿存活的节点弦集合（实现域）记为 $V_{\mathrm{live}}$（主模型中即给定事件步的存活节点集 $V_n$）。它在固有频率上的像为频率像
$$
D_F:=F(V_{\mathrm{live}})
=\{F_v:v\in V_{\mathrm{live}}\}\subseteq\mathbb Z_{>0},
$$
在长度函数 $L(n)=c/n$ 下的像为长度像
$$
\mathcal R_{\mathrm{live}}
:=L(V_{\mathrm{live}})
=\{c/F_v:v\in V_{\mathrm{live}}\}\subseteq\mathcal R,
\qquad
\mathcal R:=\{c/n:n\in\mathbb Z_{>0}\}.
$$
$V_{\mathrm{live}}$ 是节点弦集合（实现域）；$D_F$ 是频率像；$\mathcal R_{\mathrm{live}}$ 是长度像，为波函数方案连接分支的候选支撑（`CQM_探索_节点弦_波函数方案（构造性推导）.md` §1.2 (W2)）。三者不得互称，也不把 $D_F$ 当作波函数“模态集”。同频节点在 $D_F$ 中只占一个频率值，其节点重数须另用占据数或权重记录。

**频率取值集**。节点固有频率取值于

$$
\operatorname{Spec}(F)=\mathbb Z_{>0},
$$

其序型为 $\omega$：最小元为 $1$（原初节点 $F_\mathrm{root}=1$），每元有唯一后继，且为离散全序。$\omega$ 是最小归纳集，$|\mathbb Z_{>0}|=\aleph_0$。节阈值下界 $1$ 由正整数条件自动满足（命题 2）。

**$\mathbb Z_{>0}$ 上的序与差**。节点弦之间的频率差为

$$
d(v,w)=|F_v-F_w|\in\mathbb Z_{\ge0};
$$

同频节点的差为 $0$（简并），故 $d$ 是伪距离。定义 6 与定义 16 中的偏离量 $k=f-F_i\in\mathbb Z_{>0}$ 是同一差运算；增殖成功以 $F_j=k$ 把该差立为新节点的固有频率。

**节点固有长度像（定义在 $\mathbb Z_{>0}$ 上）**。定义长度函数

$$
L:\mathbb Z_{>0}\to\mathbb R_{>0},\qquad L(n)=\frac{c}{n}.
$$

对节点 $i$，其固有频率 $F_i\in\mathbb Z_{>0}$，节点固有长度像为

$$
L_i^\text{固有}=L(F_i)=\frac{hc}{E_i^\text{固有}}=\frac{c}{F_i}
$$

（定义 4）。“弦长”只是这一长度像的粗略物理图像，不是独立几何量。它作为 $\mathbb Z_{>0}$ 上的函数取值，值域 $c\,\mathbb Z_{>0}^{-1}\subset\mathbb R$，作为序集同构于 $\omega^*$（最大元 $c$，向 $0$ 累积）。

**连接代价长度像（定义在 $\mathbb Z_{>0}$ 上）**。对节点弦之间的连接（因果边）$e$，连接代价为 $E_e=hF_e$（前向边 $i\to j$ 取 $E_e=E_j=hF_j$，§4.4；回边 $i\to t$ 取 $E_e=E_t=hF_t$，定义 19），连接代价长度像为

$$
L_e=L(F_e)=\frac{hc}{E_e}=\frac{c}{F_e}.
$$

作为 $\mathbb Z_{>0}$ 上的函数，$L$ 的定义域是 $\mathbb Z_{>0}$；作为边上的量，$L_e=L(F_e)$ 经由每条边所指的 $F_e\in\mathbb Z_{>0}$ 取值，故其定义域是边集。“连接弦长”“连接直线”等都只是该长度像的粗略物理图像，不预设几何空间。前向边 $i\to j$ 有 $L_e=c/F_j=L_j^\text{固有}$，回边 $i\to t$ 有 $L_e=c/F_t=L_t^\text{固有}$，即连接长度像在数值上等于连接所指向节点的固有长度像。两条连接之间的长度像差为

$$
|L_e-L_{e'}|=c\,\Bigl|\frac{1}{F_e}-\frac{1}{F_{e'}}\Bigr|.
$$

产出侧长度像 $L_i=hc/P_i=c/n_i$ 见定义 5，其索引为能量谱量子数 $n_i\in\mathbb Z_{>0}$（$\operatorname{Spec}(E)=h\mathbb Z_{>0}$），不属 $F$ 侧。

**不能推出什么**

- 不能把连接代价长度像 $L_e$ 与节点固有长度像 $L_i^\text{固有}$ 混为同一个量：前者挂在边集（经 $F_e$），后者挂在节点集（经 $F_i$），二者都是同一个定义在 $\mathbb Z_{>0}$ 上的长度函数 $L(n)=c/n$ 的取值。
- 不能把 $L_e$ 预设为直线距离或任何特定几何形状：连接只带有向性、代价与重数，不预设几何空间（§2.1）；“直线”“弦长”等形态属粗略物理图像，不由模型给定；连接长度像与端点节点固有长度像的相等只是数值等式。
- 不能把“弦长”当作几何定义：定义在 $\mathbb Z_{>0}$ 上的是长度函数 $L(n)=c/n$，不是几何空间中的长度；节点弦的“弦”只是粗略物理图像，不是数学定义。
- 不能把 $L_e$、$L_i^\text{固有}$ 与算符 $\hat L_e$ 的谱混同：$\hat L_e$ 满足 $[\hat L_e,\hat F_v]=ic$（定义 3），其严格实现属缺口 1。
- 不能把 $L_i=hc/P_i$ 写成 $F_i$ 的函数：$P_i$ 与 $F_i$ 独立（定义 9）。
- 不能把 $\operatorname{Spec}_F(V)=\mathbb Z_{>0}$ 写成对有限步 $V$ 成立：有限步时 $\operatorname{Spec}_F(V)$ 是 $\mathbb Z_{>0}$ 的有限子集。
- 不能把整数频率条件写成由规则推出：整数性是定义层设定，“整数涨落频率的来源与分布”仍列缺口 1–4、24、30。

### 2.6 存活判据与零利润点

节点自足的零利润条件为每次产出操作的净额非负：

$$
P_i-E_i\ge0,\qquad\text{即 }P_i\ge E_i=hF_i.
$$

边界

$$
P_i=E_i=hF_i
$$

是零利润点。长度刻度上对应 $L_i=hc/P_i\le c/F_i$，但长度刻度只作换算，不进账目。


### 2.7 状态空间、概率空间与路径测度

**约定 1（状态空间）** 记第 $n$ 个全局步结束后的状态为
$$
\xi_n=\bigl(n,G_n,\{(F_i,P_i,R_i^{H},q_i,\mathcal H_i)\}_{i\in V_n},N_{\mathrm{dead},n}\bigr),
$$
其中 $G_n=(V_n,E_n)$ 是有限有向图（前向边与回边），$V_n$ 为当前存活节点集，$R_i^{H}$ 为历史剩余，$q_i$ 为操作倾向，$\mathcal H_i$ 为节点逐层历史场，$N_{\mathrm{dead},n}$ 为累计删去节点数。初态分布 $\nu_0$ 支撑在单根节点状态族上：$V_0=\{\mathrm{root}\}$ 固定，$F_\mathrm{root}=1$，$R_\mathrm{root}^\mathrm{in}=h$，$q_\mathrm{root}^{(0)}=(\tfrac13,\tfrac13,\tfrac13)$，无边；$P_\mathrm{root}=hn_\mathrm{root}$，其中 $n_\mathrm{root}$ 按 $\sigma_E(n)$ 独立抽取并固定在根节点上，故 $\nu_0$ 一般不是单点分布。层号 $\tau=0$ 为初始层，初始层流量取零，即 $u_i^{(0)}=0$、$R_i^{(0)}=0$；初始配额 $R_\mathrm{root}^\mathrm{in}=h$ 不计入层余量，历史剩余从 $R_\mathrm{root}^\mathrm{in}$ 起算。记 $\mathcal X$ 为从初态经有限步可达的状态全体加上空图吸收态 $\partial$。

**约定 2（概率空间与路径测度）** 取路径空间
$$
\Omega=\mathcal X^{\mathbb N_0},\qquad
\mathcal F=\sigma(\text{所有有限维柱集}),
$$
初态分布为 $\nu_0$。给定局部转移核 $K_i(\xi,\cdot)$ 与调度核 $\kappa_\mathrm{sch}(i\mid\xi)$（§4.7、§5.1），全局一步转移核为
$$
K(\xi,\cdot)=\sum_{i\in V(\xi)}\kappa_\mathrm{sch}(i\mid\xi)\,K_i(\xi,\cdot),
\qquad K(\partial,\cdot)=\delta_\partial(\cdot).
$$
对任意 $n\ge1$ 与柱集 $A_0,A_1,\dots,A_n$，定义
$$
\mathbb P(\xi_0\in A_0,\xi_1\in A_1,\dots,\xi_n\in A_n)
=\int_{A_0}\nu_0(d\xi_0)\int_{A_1}K(\xi_0,d\xi_1)\cdots\int_{A_n}K(\xi_{n-1},d\xi_n).
$$
有限步柱集概率由上述乘积核递推唯一确定；无限时域路径测度取其在柱代数上的相容延拓（标准离散时间 Markov 链构造）。若 $\kappa_\mathrm{sch}$ 或 $\mu$ 未给定具体形式，则上述测度是以它们为参数的测度族，不是单一测度。删点映射与 $W_\tau$ 见 §5.2；局部抽样顺序见 §4.7。

## 3 两套谱与概率分布

### 3.1 频率谱

**定义 8（频率谱）** 节点 $i$ 的频率谱取

$$
\rho_i(f)=\frac{f^{-\sigma}}{\zeta(\sigma,F_i+1)},\qquad
f=F_i+1,F_i+2,\dots,
$$

其中 $\zeta(s,a)=\sum_{n\ge0}(n+a)^{-s}$ 为 Hurwitz zeta 函数，$\zeta(\sigma,F_i+1)=\sum_{f>F_i}f^{-\sigma}$，且 $\sigma>1$ 保证归一。

**参数条件**

- $\sigma>1$：分布可归一；
- $\sigma>2$：无条件均值 $\sum_f f\rho_i(f)$ 有限；
- 单步公式只使用条件量时，$1<\sigma\le2$ 不破坏条件公式；若引入平均子代数等无条件均值量，则须 $\sigma>2$。

给定增殖操作时，只有 $1\le k\le K_i$ 成功，其中 $K_i$ 由节点余额给出。由 $f=F_i+k$，有

$$
\theta_i:=\Pr(\text{增殖成功}\mid\text{增殖操作},i)
=\sum_{f=F_i+1}^{F_i+K_i}\rho_i(f).
$$

当 $K_i\ge1$ 时，

$$
\theta_i=\frac{\zeta(\sigma,F_i+1)-\zeta(\sigma,F_i+K_i+1)}
{\zeta(\sigma,F_i+1)}.
$$

当 $K_i=0$ 时 $\theta_i=0$。增殖失败只有 $k>K_i$（付不起 $E_j=hk$）一段，其条件概率为

$$
\theta_i^\text{高}
=\frac{\zeta(\sigma,F_i+K_i+1)}{\zeta(\sigma,F_i+1)},
\qquad
\theta_i+\theta_i^\text{高}=1.
$$

当 $K_i=0$ 时 $\theta_i^\text{高}=1$。

### 3.2 能量谱与产出分布

**定义 9（能量谱本征值族与权重）** 取能量谱本征值族

$$
\operatorname{Spec}(E)=h\,\mathbb Z_{>0},\qquad P=hn,\quad n\in\mathbb Z_{>0}.
$$

节点 $i$ 的产出为 $P_i=hn_i$，其中 $n_i$ 在出生时按能量谱权重独立抽取，与 $F_i$ 独立，自出生固定，不随事件步涨落。能量谱权重取

$$
\sigma_E(n)=\frac{n^{-s_E}}{\zeta(s_E)},\qquad
n\in\mathbb Z_{>0},\quad s_E>1.
$$

$s_E$ 与 $\sigma$ 不预设相同。$n_i$ 与 $F_i$ 是两套独立自由度：$P_i$ 不由 $hF_i$ 算出，$F_i$ 也不由 $P_i/h$ 反算；能量谱不是频率谱经 $hn$ 的像。

**两谱概率分布的假设地位**：§3.1 的频率谱 $\rho_i(f)\propto f^{-\sigma}$ 与本节能量谱 $\sigma_E(n)\propto n^{-s_E}$ 都是选定的谱概率分布假设，不是由节点弦定义、两对共轭、三原子规则或五步链唯一推出的形式；$\sigma,s_E$ 只在这两个幂律族内有形状参数意义。也可以假设不含可调形状参数的固定谱分布形式；此时 $\sigma,s_E$ 退出参数表，只剩 $\varepsilon,\lambda$ 两个数值参数（离散规则下二者独立；小步长连续极限下定态只依赖比值 $\lambda/\varepsilon$，$\lambda=0$ 时 $\varepsilon$ 只定弛豫速度），所选固定分布须自行满足支撑、归一化与所需矩条件。保持两谱独立、支撑与各自归一化时，更换频率谱分布改变 $\theta_i$、谱段权重、新节点 $F_j$ 的分布及增殖与存活数值，更换能量谱分布改变 $P_i$、$\delta_i$ 的分布、连接可行域与利润率数值；五通道零和、R2 的传递因子与路径乘积和乐、R1 删点账本、有限步路径唯一性及静态五通道配对等形式结论不变。若更换分布改变支撑结构（如有限截断、带空隙）或矩类（如有限均值），则 $\theta_i>0$、遍历性、定常分布及相变判据等依赖这些前提的结论须重新检查，不能视为只改数值。无参数谱分布同样受此边界约束；此外，若频率谱不再是幂律，权重的 $p^{-s}$ 复谱权读法不再由谱分布直接给出，Euler 乘积与频率值支撑覆盖只能另作外部对照或待推，R2 的传递因子、路径乘积与和乐代数不受影响；若把幂律指数固定为约定值，则指数退出自由参数，但仍保留相应 $p^{-s}$ 读法。

在设定 $P_i=hn_i$ 下可得下列恒等式：

$$
P_i=E_i\iff n_i=F_i,
$$

$$
P_i\ge E_i\iff n_i\ge F_i,
$$

$$
L_i=\frac{hc}{P_i}=\frac{c}{n_i},
$$

$$
L_iF_i=c\iff n_i=F_i.
$$

最后一条只在零利润点成立，不是一般关系。

**定义 10（自足筛选）** 新生节点频率为 $k$ 时，其产出满足自足的概率为

$$
S(k)=\Pr(n_j\ge k)=\sum_{n\ge k}\sigma_E(n)
=\frac{\zeta(s_E,k)}{\zeta(s_E)}.
$$

有 $S(1)=1$，且 $S(k)$ 随 $k$ 单调下降。

若 $n_i<F_i$，该节点处于亏损层，其负余量由历史剩余吸收；吸收后事件前可动用余额 $\widetilde R_i<0$ 时按 R1 删点。

### 3.3 复谱权与整数频率

**定义 11（复谱权）** 对整数频率 $n\in\mathbb Z_{>0}$，定义复谱权

$$
W_n(s)=c\,n^{-s}=c\,n^{-\sigma}e^{-i\omega\ln n},
\qquad s=\sigma+i\omega.
$$

其模为 $c\,n^{-\sigma}$，相位为 $-\omega\ln n$。$s=1$ 时

$$
W_n(1)=\frac{c}{n},
\qquad
\frac{c}{F_v}=W_{F_v}(1).
$$

$W_n(1)$ 只是固有代价长度像 $c/F_v$ 的谱权写法，与能量刻度代价 $E_v=hF_v$ 的乘积为 $hc$，不能充当产出谱值 $P_v$。复数是整数频率本征值的谱描述，不另设复层。

**乘法结构与复谱权** 由 $\mathbb Z_{>0}$ 的唯一素因子分解 $n=\prod_p p^{v_p(n)}$，复谱权以 $\mathbb Z_{>0}$ 的乘法结构为索引：

$$
W_n(s)=c\prod_p p^{-s\,v_p(n)},\qquad
\zeta(s)=\sum_{n\ge1}n^{-s}=\prod_p\bigl(1-p^{-s}\bigr)^{-1}.
$$

$s=1$ 时 $W_n(1)=c/n$，即节点固有长度像 $c/n$ 的谱权写法（“弦长”为粗略物理图像）。Euler 乘积与频率值完备的边界说明见附录 A.2；不将其延伸为算术零点对应。

**频率值谱（定义 11 附则）** 对节点集 $V$，记频率值支撑与频率占据数
$$
\operatorname{Spec}_F(V):=\{F_v:v\in V\}\subseteq\mathbb Z_{>0},
\qquad
m_n:=\#\{v\in V:F_v=n\}.
$$
若另研究频率值支撑与标准 $\zeta$ 的 Dirichlet 级数对应，可按不同频率值计有效谱权；同一频率的多个节点视为微观简并，只计一次频率值权重：
$$
Z_F(s):=\sum_{n\in\operatorname{Spec}_F(V)}W_n(s)
=c\sum_{n\ge1}\mathbf 1_{\{m_n\ge1\}}\,n^{-s}.
$$
这里 $Z_F$ 不是按节点重数加权的 $\sum_vW_{F_v}$。

**纯质数幂槽位占据（$\psi$ 的槽位计权工作定义）** 对频率为质数 $p$ 的节点另记位置标记 $k_v\in\mathbb N^+$；记录 $p^k$ 表示**频率为质数 $p$ 的节点弦占据第 $k$ 个位置标记的槽位 $(p,k)$**，不是频率值 $p^k$，节点频率仍为 $F_v=p$。记阈值槽位集合与已占据槽位集合为
$$
\mathcal P_{\mathrm{pow},X}:=\{(p,k):p\in\mathbb P,\ k\in\mathbb N^+,\ p^k\le X\},
\qquad
\mathcal O_{\mathrm{pow}}(t):=\{(F_v,k_v):v\in V(t),\ F_v\in\mathbb P\}.
$$
阈值内已占槽位记为 $\mathcal O_{\mathrm{pow},X}(t):=\mathcal O_{\mathrm{pow}}(t)\cap\mathcal P_{\mathrm{pow},X}$，并定义
$$
\psi_F(X):=\sum_{(p,k)\in\mathcal O_{\mathrm{pow},X}(t)}\ln p.
$$
槽位完备 $\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)$ 当且仅当 $\psi_F(X)=\psi(X)$；同一槽位 $(p,k)$ 被多个同频节点占据时只计一次 $\ln p$，不同槽位 $(p,k)$ 分别计 $\ln p$。频率像 $D=\operatorname{Spec}_F(V)$ 只记录不同频率值，同一质数 $p$ 的所有槽位在 $D$ 中只投影为一个 $p$，故槽位完备不能仅由 $D$ 判定。按槽位计权工作定义，每槽位贡献代表频率的对数权重 $\ln p$（$p$ 为选定频率单位后的无量纲频率本征值），$\psi_F(X)$ 是纯质数幂槽位频率的对数权重和；$\exp(\psi_F(X))=\prod_{p^k\le X}p=\operatorname{lcm}(1,\ldots,\lfloor X\rfloor)$ 只是无量纲频率比乘积，不是总频率和，也不代表自维持能量总和。非质数幂对应多频组合，其相对对数修正记 $\Delta_{\mathrm{comp}}$，未由动力学给出；槽位标记与生成归 `临-26`，不升格为定理。纯质数幂槽位集合由 $p\in\mathbb P$、$k\in\mathbb N^+$ 给出，不含 $1$（$1$ 不是质数幂；标准 lcm 中的 $1$ 只是乘法中性项，可省略）。

### 3.4 参数与规则缺口的分类

核心定义与规则中的相关项分为以下几类：

| 类别 | 内容 | 状态 |
|:---|:---|:---|
| 核心数值参数（幂律谱分布假设下） | $\sigma,\ s_E,\ \varepsilon,\ \lambda$ | 待定；$\sigma,s_E$ 只在各自幂律族内有参数意义，取无参数固定谱分布时退出参数表 |
| 谱概率分布族 | 频率谱 $\rho_i(f)$ 与能量谱 $\sigma_E(n)$ 的函数形式；当前取幂律族，也可取无参数固定形式 | 模型假设，非由规则唯一推出；支撑与所需矩类不变时，换分布只改具体数值，形式结论不变；取无参数固定形式时 $\sigma,s_E$ 退出参数表，只余 $\varepsilon,\lambda$ |
| 规则具体形式与校准待推 | 目标选择核 $\mu_{i\to t}$ 与全局调度核 $\kappa_\mathrm{sch}(i\mid\xi)$ 的具体形式；分配—乘积传递规则 R2 的具体解析形式、逐边校准、逆边因子、复化校准与一般图推广 | 规则对象已给定，不增加数值参数；R2 的完整乘积传递机制（传递因子、留存份额、路径乘积与和乐）已给；具体解析形式与校准列缺口 13、25、28 |
| 频率单位约定 | $F_\mathrm{root}=1$（选定频率单位下的原初节点固有频率） | 单位与原初频率约定 |
| 初态与出生初值 | $q_i^{(0)}=(\frac{1}{3},\frac{1}{3},\frac{1}{3})$（原初节点与新生节点的操作倾向初值） | 初态／出生层设定；初态不属于差异动力学 |
| 定义关系 | $E_i=hF_i$（固有代价与频率的能量刻度关系） | 定义关系，不是独立数值参数 |
| 自动下界 | $f_0=1$（正整数频率自动满足的下界，仅作节阈值记号） | 由正整数条件自动满足，不是独立固定量或待定参数 |
| 现实值 | $F_i,\ F_\mathrm{fl}^{(i)},\ f,\ k,\ n_i,\ P_i,\ R_i^{H}$ 等 | 随机实现或过程量 |

$\varepsilon$ 是操作倾向更新的步长，$\lambda$ 是遗忘率。目标选择核 $\mu_{i\to t}$ 定义在候选目标集上并满足归一化；全局调度核 $\kappa_\mathrm{sch}(i\mid\xi)$ 定义在当前存活节点集上并满足归一化（§1.2、§5.1）；分配—乘积传递规则 R2 以事件前可动用余额定义成功主动边的传递因子、留存份额与路径乘积（§1.2、§7.2）。三者同属规则层，不是由谱分布、数值参数、其他定义或差异动力学推出的结果；R2 给出差异动力学扩大化—平均化之间的完整乘积传递机制，主链现有的回边代价单调性、共享核守恒与环秩归属不依赖 R2。三者的具体形式、R2 的具体解析形式与推广仍属待推项（缺口 7、8、13、25、28），不能由后文的算术链、$A_4$ 骨架、张量对接和质子尺度内容反过来替代。谱概率分布族的选择同理：当前幂律形式是模型假设，$\sigma,s_E$ 只在族内有参数意义；取无参数固定谱分布时只剩 $\varepsilon,\lambda$ 两个数值参数，H2 中的 $\sigma,s_E$ 条件转为所选分布的归一化与矩条件，$p^{-s}$ 复谱权读法与频率值支撑覆盖另作外部对照或待推项；换族的形式结论保留条件见 §3.2。$\varepsilon$ 与 $\lambda$ 在离散更新律中分别控制单步调整幅度与遗忘混合，二者一般不合并；取小步长连续时间极限（$\varepsilon,\lambda\to0$ 且 $\lambda/\varepsilon$ 固定）时，定态只依赖比值 $\lambda/\varepsilon$，整体尺度只影响弛豫时间；$\lambda=0$ 时定态与 $\varepsilon$ 无关。把二者合为一个参数属于上述极限或附加约束，不是离散规则的普遍结论。

## 4 三个原子操作与局部转移核

### 4.1 一步一谱值与维持代价

**定义 12（事件步与支付规则）** 一次事件按下列规则执行：

1. 一次事件中，源节点的操作判定至多取一个谱值：产出使用已固定的 $P_i$（不重新抽取），增殖取频率谱值 $f$，连接不取谱值；增殖成功时新节点的 $n_j$ 按 $\sigma_E$ 独立抽取，属于出生层规则，不是源操作取谱值。
2. 节点 $i$ 每次被调度执行事件时，无论事件结果为何必付维持代价 $E_i=hF_i$；未被调度的节点不扣维持代价；删点步按规则 4 不记维持支付。
3. 事件前历史剩余记为 $R_i^{H,(-)}$，事件前可动用余额定义为

$$
\widetilde R_i:=R_i^{H,(-)}-E_i.
$$

4. 事件后的余额满足

$$
R_i^{H\prime}=R_i^{H,(-)}-E_i+\Delta_i^\mathrm{op},
$$

其中

$$
\Delta_i^\mathrm{op}=
\begin{cases}
P_i,&\text{产出},\\
-E_j,&\text{增殖成功},\\
0,&\text{增殖失败或连接失败},\\
-E_{i\to t},&\text{连接成功}.
\end{cases}
$$

若 $\widetilde R_i<0$，该节点无可行通道，按 §5.2 的删点规则 R1 处理（不记本步维持支付，也不抽操作）；下文事件转移只在 $\widetilde R_i\ge0$ 的情形下定义。

### 4.2 操作倾向与五类结果概率

**定义 13（操作倾向）** 节点 $i$ 的操作倾向为

$$
q_i=(q_{i,\text{产}},q_{i,\text{增}},q_{i,\text{连}}),
$$

满足

$$
q_{i,\text{产}},q_{i,\text{增}},q_{i,\text{连}}\ge0,\qquad
q_{i,\text{产}}+q_{i,\text{增}}+q_{i,\text{连}}=1.
$$

初值为

$$
q_i^{(0)}=\left(\frac13,\frac13,\frac13\right).
$$

给定操作后，增殖成功的条件概率为 $\theta_i$，连接成功的条件概率为 $\chi_i$。五类结果概率为

$$
p_\text{产}=q_{i,\text{产}},
$$

$$
p_\text{增}^\text{成}=q_{i,\text{增}}\theta_i,
\qquad
p_\text{增}^\text{败}=q_{i,\text{增}}(1-\theta_i),
$$

$$
p_\text{连}^\text{成}=q_{i,\text{连}}\chi_i,
\qquad
p_\text{连}^\text{败}=q_{i,\text{连}}(1-\chi_i).
$$

它们满足归一化

$$
p_\text{产}+p_\text{增}^\text{成}+p_\text{增}^\text{败}
+p_\text{连}^\text{成}+p_\text{连}^\text{败}=1.
$$

增殖与连接各自只有成功、失败两个子结果；产出不是增殖的结果。$K_i=0$ 时 $\theta_i=0$；候选目标集为空或没有可行目标时 $\chi_i=0$。

本文以 $q_i$ 为操作概率的本原变量，不再把非连接分支的频率谱权重 $a_i,b_i,\varphi_i$ 当作原子操作概率。若需要条件化到非连接分支，只能作为等价的条件读法，且不得把产出与频率谱共用支撑 $f\le F_i$ 与 $f>F_i$ 而混写。

### 4.3 产出操作

**定义 14（产出操作）** 当事件为产出时：

- 使用该节点已固定的产出谱值 $P_i\in\operatorname{Spec}(E)$（不再重新抽取）；
- 记产出流量 $P_i$，并记录长度像 $L_i=hc/P_i$；
- 支付维持代价 $E_i$；
- 不改变图结构，不产生新节点，不改变固有频率 $F_i$，不取频率谱值。

单步余量增量为

$$
\Delta R_i=P_i-E_i.
$$

产出操作后，节点 $i$ 的 $P_i$ 保持为该节点已固定的产出光谱值；产出不自动产生节点间利润率差异。

### 4.4 增殖操作

**定义 15（增殖上界）** 对事件前余额 $R_i^{H,(-)}$，定义

$$
\widetilde R_i:=R_i^{H,(-)}-E_i,
\qquad
K_i:=\left\lfloor\frac{(\widetilde R_i)_+}{h}\right\rfloor\in\mathbb Z_{\ge0}.
$$

其中 $(x)_+:=\max(x,0)$。当 $\widetilde R_i<h$ 时 $K_i=0$。连接可支付条件不进入 $K_i$ 的上界。

**定义 16（增殖操作）** 当事件为增殖时：

1. 取频率谱值 $f=F_\mathrm{fl}^{(i)}$，其中 $f>F_i$；
2. 计算偏离量 $k=f-F_i\in\mathbb Z_{>0}$；
3. 若

$$
1\le k\le K_i,
$$

则增殖成功：产生新节点 $j$，令

$$
F_j=k,\qquad E_j=hk,\qquad P_j=hn_j,
$$

其中 $n_j$ 按 $\sigma_E$ 独立抽取；节点 $i$ 支付前向边代价 $E_j$，写入前向边 $i\to j$；该支付记为新节点出生层收入 $I_j^{(\tau)}=E_j$、出生层余量 $R_j^{(\tau)}=E_j$。新节点不另设初始配额，约定 $R_j^\mathrm{in}:=0$（仅根节点取 $R_\mathrm{root}^\mathrm{in}=h$），故下一事件前历史剩余为 $E_j$。新节点在出生层不执行事件、不扣维持代价，初始操作倾向为

$$
q_j^{(0)}=\left(\frac13,\frac13,\frac13\right).
$$

4. 若

$$
k>K_i,
$$

则增殖失败：不产生新节点，不支付 $E_j$，不建边，不改记产出 $P_i$，只记本步维持代价 $E_i$，且失败占去一次事件机会、推进层号，不得在同一步重抽 $f$。

**命题 1（增殖成功条件概率）** 给定增殖操作且 $K_i\ge0$，

$$
\theta_i
=\sum_{f=F_i+1}^{F_i+K_i}\rho_i(f).
$$

当 $K_i\ge1$ 时，

$$
\theta_i
=\frac{\zeta(\sigma,F_i+1)-\zeta(\sigma,F_i+K_i+1)}
{\zeta(\sigma,F_i+1)}
=1-\frac{\zeta(\sigma,F_i+K_i+1)}{\zeta(\sigma,F_i+1)}.
$$

当 $K_i=0$ 时 $\theta_i=0$，且 $\theta_i^\text{高}=1$。

*证明.* 直接由 $\rho_i(f)$ 的定义与 $k=f-F_i$ 得求和区间 $f=F_i+1,\dots,F_i+K_i$。空和取 $0$，即 $K_i=0$ 情形。失败段 $f\ge F_i+K_i+1$ 的补概率由归一化得到。$\square$

**命题 2（正整数成节条件）** 在定义 6 与定义 16 下，增殖成功产生的后节点频率自动满足正整数条件；若显式写成节阈值，则下界为 $1$，由正整数条件自动满足，不是独立参数。

*证明.* 频率谱支撑为 $f>F_i$ 且 $f\in\mathbb Z_{>0}$，故 $k=f-F_i\in\mathbb Z_{>0}$，即 $k\ge1$。所有 $1\le k\le K_i$ 的后节点频率 $F_j=k$ 自动满足 $F_j\ge1$。不存在额外的 $k<1$ 失败段。$\square$

### 4.5 连接操作

**定义 17（候选集与可行集）** 节点 $i$ 的候选目标集与余额可行目标集分别为

$$
\mathcal E_i^\mathrm{c}
=\{t\in V,\ t\ne i:E_t\le P_i\}
=\{t\in V,\ t\ne i:hF_t\le P_i\},
$$

$$
\mathcal E_i^\circ
=\{t\in\mathcal E_i^\mathrm{c}:E_t\le\widetilde R_i\}
=\{t\in V,\ t\ne i:E_t\le\min(P_i,\widetilde R_i)\}.
$$

每步按当前存活节点集 $V_n$ 重算候选集与可行集；被删节点不进入候选集。

**定义 18（目标选择核与连接条件成功率）** 目标选择核 $\mu_{i\to t}$ 定义在候选目标集 $\mathcal E_i^\mathrm{c}$ 上，当 $\mathcal E_i^\mathrm{c}\ne\varnothing$ 时满足

$$
\mu_{i\to t}\ge0,\qquad
\sum_{t\in\mathcal E_i^\mathrm{c}}\mu_{i\to t}=1.
$$

给定连接操作时，成功条件概率为

$$
\chi_i:=\sum_{t\in\mathcal E_i^\circ}\mu_{i\to t},
$$

当 $\mathcal E_i^\mathrm{c}=\varnothing$ 或 $\mathcal E_i^\circ=\varnothing$ 时 $\chi_i=0$。

**定义 19（连接操作）** 当事件为连接时：

- 按 $\mu_{i\to t}$ 从候选目标集 $\mathcal E_i^\mathrm{c}$ 中选择目标 $t$；
- 若 $t\in\mathcal E_i^\circ$，则连接成功：在 $i$ 与 $t$ 之间建立一条主动回边 $i\to t$，支付

$$
E_{i\to t}=\min(E_t,P_i)=E_t,
$$

并要求 $E_t\le\widetilde R_i$；目标节点收到收入 $E_{i\to t}$；连接不产生新节点，不改变固有频率集合；
- 若 $t\in\mathcal E_i^\mathrm{c}\setminus\mathcal E_i^\circ$，或 $\mathcal E_i^\mathrm{c}=\varnothing$，则连接失败：不建回边、不支付 $E_{i\to t}$、不增收入，只记维持代价 $E_i$，仍占去一次事件机会并推进层号。

**命题 3（连接条件成功率的分解）** 连接成功的概率为

$$
p_\text{连}^\text{成}=q_{i,\text{连}}\chi_i
=q_{i,\text{连}}\sum_{t\in\mathcal E_i^\circ}\mu_{i\to t}.
$$

若 $\chi_i>0$，给定连接成功的落点条件分布为

$$
\Pr(t\mid \text{连接成功})
=\frac{\mu_{i\to t}}{\chi_i},\qquad t\in\mathcal E_i^\circ.
$$

*证明.* 由条件概率分解与 $\mathcal E_i^\circ\subseteq\mathcal E_i^\mathrm{c}$ 直接得到。$\square$

### 4.6 操作倾向的更新律

**定义 20（倾向更新律）** 节点 $i$ 每执行一次事件后，按事件结果以步长 $\varepsilon\in(0,1)$ 更新倾向：

1. **增殖成功**：

$$
q_{i,\text{增}}'=q_{i,\text{增}}+\varepsilon(1-q_{i,\text{增}}),
\qquad
q_{i,r}'=(1-\varepsilon)q_{i,r}\quad(r\neq\text{增).}
$$

2. **增殖失败**：

$$
q_{i,\text{增}}'=(1-\varepsilon)q_{i,\text{增}},
\qquad
q_{i,\text{产}}'=q_{i,\text{产}}+\varepsilon q_{i,\text{增}},
\qquad
q_{i,\text{连}}'=q_{i,\text{连}}.
$$

3. **连接成功**：

$$
q_{i,\text{连}}'=q_{i,\text{连}}+\varepsilon(1-q_{i,\text{连}}),
\qquad
q_{i,r}'=(1-\varepsilon)q_{i,r}\quad(r\neq\text{连).}
$$

4. **连接失败**：

$$
q_{i,\text{连}}'=(1-\varepsilon)q_{i,\text{连}},
\qquad
q_{i,\text{产}}'=q_{i,\text{产}}+\varepsilon q_{i,\text{连}},
\qquad
q_{i,\text{增}}'=q_{i,\text{增}}.
$$

5. **产出**：记

$$
\delta_i:=\operatorname{sgn}(P_i-E_i)
=\operatorname{sgn}(n_i-F_i).
$$

当 $\delta_i=+1$ 时，

$$
q_{i,\text{产}}'=q_{i,\text{产}}+\varepsilon(1-q_{i,\text{产}}),
\qquad
q_{i,r}'=(1-\varepsilon)q_{i,r}\quad(r\neq\text{产);}
$$

当 $\delta_i=-1$ 时，

$$
q_{i,\text{产}}'=(1-\varepsilon)q_{i,\text{产}},
$$

且当 $q_{i,\text{增}}+q_{i,\text{连}}>0$ 时，对其余两份额 $r\in\{\text{增},\text{连}\}$ 取

$$
q_{i,r}'
=q_{i,r}
+\varepsilon q_{i,\text{产}}\frac{q_{i,r}}{q_{i,\text{增}}+q_{i,\text{连}}};
$$

若 $\delta_i=-1$ 且 $q_{i,\text{增}}+q_{i,\text{连}}=0$，则不执行零分母重分配，取 $q_i'=q_i$；随后是否施加遗忘项按定义 21 明确。当 $\delta_i=0$ 时不作倾向更新；若 $\lambda>0$，定义 21 的遗忘项仍按每步更新末施加。上述更新保持 $q_i$ 在概率单纯形内。

**定义 21（遗忘项）** 每步更新末施加

$$
q_i\leftarrow q_i+\lambda\left(\frac13\mathbf 1-q_i\right),
\qquad \lambda\in[0,1).
$$

$\lambda>0$ 时过程存在等权回归，防止倾向锁定。

**命题 4（关闭产出反馈与遗忘时的定态）** 取 $\delta_i=0$、$\lambda=0$，并固定条件成功率 $\theta_i,\chi_i$。则单步期望变化为

$$
\mathbb E[\Delta q_{i,\text{增}}]
=\varepsilon q_{i,\text{增}}
\big(\theta_i-q_{i,\text{增}}-\chi_i q_{i,\text{连}}\big),
$$

$$
\mathbb E[\Delta q_{i,\text{连}}]
=\varepsilon q_{i,\text{连}}
\big(\chi_i-q_{i,\text{连}}-\theta_i q_{i,\text{增}}\big).
$$

定态方程为

$$
q_{i,\text{增}}+\chi_i q_{i,\text{连}}=\theta_i,
\qquad
q_{i,\text{连}}+\theta_i q_{i,\text{增}}=\chi_i.
$$

当 $\theta_i\ge\chi_i^2$ 且 $\chi_i\ge\theta_i^2$ 时，内部解为

$$
q_{i,\text{增}}^{*}
=\frac{\theta_i-\chi_i^2}{1-\theta_i\chi_i},
\qquad
q_{i,\text{连}}^{*}
=\frac{\chi_i-\theta_i^2}{1-\theta_i\chi_i},
\qquad
q_{i,\text{产}}^{*}=1-q_{i,\text{增}}^{*}-q_{i,\text{连}}^{*}.
$$

边界情形为：

- 若 $\chi_i<\theta_i^2$，则 $q_{i,\text{连}}^{*}=0$，$q_{i,\text{增}}^{*}=\theta_i$，$q_{i,\text{产}}^{*}=1-\theta_i$；
- 若 $\theta_i<\chi_i^2$，则 $q_{i,\text{增}}^{*}=0$，$q_{i,\text{连}}^{*}=\chi_i$，$q_{i,\text{产}}^{*}=1-\chi_i$；
- 若 $\theta_i=\chi_i=0$，则 $q_{i,\text{产}}^{*}\to1$；
- 若 $\theta_i=\chi_i=1$，则分母 $1-\theta_i\chi_i=0$，内部公式退化；定态方程化为 $q_{i,\text{产}}=0$、$q_{i,\text{增}}+q_{i,\text{连}}=1$，定态为整条边而非唯一一点，需由更新动力学或边界条件选取。

*证明.* 由定义 20 的更新规则取条件期望，代入五类结果概率并令 $\mathbb E[\Delta q]=0$，解二元线性方程即得。边界情形由单纯形约束 $q_{i,\text{增}},q_{i,\text{连}}\ge0$ 截断得到；$\theta_i=\chi_i=1$ 时两方程线性相关，解集为整条边 $q_{i,\text{产}}=0$、$q_{i,\text{增}}+q_{i,\text{连}}=1$，不是单点。$\square$

**命题 5（单步条件期望增量）** 在 $\widetilde R_i\ge0$ 且事件在节点 $i$ 处执行时，

$$
\mathbb E[\Delta R_i\mid i]
=-E_i+q_{i,\text{产}}P_i
-q_{i,\text{增}}\sum_{k=1}^{K_i}\rho_i(F_i+k)\,hk
-q_{i,\text{连}}\sum_{t\in\mathcal E_i^\circ}\mu_{i\to t}E_t.
$$

并且

$$
\mathbb E[\Delta V\mid i]=q_{i,\text{增}}\theta_i,
$$

$$
\mathbb E[\Delta N_\mathrm{back}\mid i]
=\mathbb E[\Delta\beta_1\mid i]
=q_{i,\text{连}}\chi_i,
$$

$$
\mathbb E[\Delta N_\mathrm{fwd}\mid i]=q_{i,\text{增}}\theta_i.
$$

*证明.* 由五类结果概率与 $\Delta R_i$、$\Delta V$、$\Delta N_\mathrm{back}$ 的逐事件定义相加得到。$\square$

**原初节点推论** 原初节点满足 $F_\mathrm{root}=1$、$E_\mathrm{root}=h$、$R_\mathrm{root}^\mathrm{in}=h$，故首个事件前

$$
\widetilde R_\mathrm{root}=0,\qquad K_\mathrm{root}=0,\qquad \theta_\mathrm{root}=0,
$$

且初始无其他节点，$\mathcal E_\mathrm{root}^\mathrm{c}=\varnothing$、$\chi_\mathrm{root}=0$。因此初始只有产出操作能带来正余额；若首个事件抽到增殖或连接，则该操作必失败并支付维持代价，且由 $R_\mathrm{root}^{H,(-)}=h$ 得一步后 $R_\mathrm{root}^{H\prime}=0$，下一事件前 $\widetilde R_\mathrm{root}=-h<0$，按 R1 删点并进入空图吸收态。首次成功增殖的必要条件是先经产出使 $P_\mathrm{root}>h$（等价于 $n_\mathrm{root}\ge2$）且节点仍存活。纯产出路径上，$P_\mathrm{root}=h$ 时每层净额为零，永不增殖；$P_\mathrm{root}<h$ 时首层后余额不足，下一事件前按 R1 删点。$P_\mathrm{root}=h$ 时若抽到失败操作仍可致删点，故“永不增殖”只对纯产出且存活的路径成立。

**分工推论** 节点间 $\theta_i$、$\chi_i$ 与 $\delta_i$ 不同时，其定态倾向 $q_i^{*}$ 不同，导致产出型、增殖型、连接型节点分化。子节点不从父代继承 $q_i$，一律从 $q_j^{(0)}=(\tfrac13,\tfrac13,\tfrac13)$ 起步；分工只在个体生涯内通过自身状态和图位置形成。若 $\theta_i,\chi_i$ 长期过小或余额不足，分工可能退化为纯产出型；此稳定性未由现有规则证明。

### 4.7 局部转移核与边界规则表

**规则 1（局部事件转移核）** 记 $\xi$ 为当前状态，$i$ 为按 §5.1 被选中的存活节点。事件步先检查 $\widetilde R_i$：若 $\widetilde R_i<0$，直接执行删点映射 $\mathcal D_i$（§5.2），不抽操作；若 $\widetilde R_i\ge0$，按下列顺序抽样：

1. 按 $q_i$ 抽操作 $a\in\{\text{产},\text{增},\text{连}\}$；
2. 抽到产出：使用已固定在节点上的 $P_i$，更新余额与倾向；
3. 抽到增殖：按 $\rho_i(F_i+k)$（$k\ge1$）抽 $k=f-F_i$；若 $1\le k\le K_i$，再按 $\sigma_E(n)$ 独立抽 $n_j$，产生新节点 $j$（$F_j=k$，$P_j=hn_j$）；若 $k>K_i$，判为增殖失败；
4. 抽到连接：若 $\mathcal E_i^\mathrm{c}\ne\varnothing$，按 $\mu_{i\to t}$ 抽 $t\in\mathcal E_i^\mathrm{c}$，$t\in\mathcal E_i^\circ$ 则成功，否则失败；若 $\mathcal E_i^\mathrm{c}=\varnothing$，直接判为连接失败；
5. 按结果执行账目、边、倾向更新和遗忘项。

成功或失败由抽到的 $k$ 或 $t$ 与阈值确定性判定，不另抽独立伯努利变量；$\theta_i,\chi_i$ 是上述抽样的边际条件概率，与命题 1、命题 3 一致。

记 $\Pi_i^\text{产}\xi$、$\Pi_i^{\text{增},k,n}\xi$、$\Pi_i^{\text{连},t}\xi$ 分别为对应结果一步后的状态映射，$\Pi_i^{\text{增},\mathrm{fail}}\xi$、$\Pi_i^{\text{连},\mathrm{fail}}\xi$ 为失败映射，$\mathcal D_i\xi$ 为删点映射。局部转移核为
$$
\begin{aligned}
K_i(\xi,\cdot)
&=\mathbf 1_{\{\widetilde R_i<0\}}\delta_{\mathcal D_i\xi}(\cdot)
+\mathbf 1_{\{\widetilde R_i\ge0\}}\Bigl[
q_{i,\text{产}}\delta_{\Pi_i^\text{产}\xi}(\cdot)
+q_{i,\text{增}}\sum_{k\ge1}\rho_i(F_i+k)K_i^{\text{增},k}(\xi,\cdot)\\
&\quad
+q_{i,\text{连}}\Bigl(
\mathbf 1_{\{\mathcal E_i^\mathrm{c}=\varnothing\}}\delta_{\Pi_i^\text{连,fail}\xi}(\cdot)
+\mathbf 1_{\{\mathcal E_i^\mathrm{c}\ne\varnothing\}}\sum_{t\in\mathcal E_i^\mathrm{c}}\mu_{i\to t}\delta_{\Pi_i^{\text{连},t}\xi}(\cdot)
\Bigr)\Bigr],
\end{aligned}
$$
其中
$$
K_i^{\text{增},k}(\xi,\cdot)
=\mathbf 1_{\{k>K_i\}}\delta_{\Pi_i^{\text{增},\mathrm{fail}}\xi}(\cdot)
+\mathbf 1_{\{1\le k\le K_i\}}\sum_{n\ge1}\sigma_E(n)\delta_{\Pi_i^{\text{增},k,n}\xi}(\cdot).
$$
这里 $k\ge1$ 的求和按 $\rho_i(F_i+k)$ 的支撑取遍正整数；$\rho_i$ 与 $\sigma_E$ 的归一性保证 $K_i(\xi,\mathcal X)=1$。当 $\mathcal E_i^\mathrm{c}\ne\varnothing$ 时，$\sum_{t\in\mathcal E_i^\circ}\mu_{i\to t}=\chi_i$ 是成功边际，余项之和为 $1-\chi_i$；增殖成功边际同理为 $\theta_i$。$\Pi$ 映射按定义 19、20、21 及账目规则合成：连接成功同时更新源节点 $i$ 与目标节点 $t$ 的余额和收入流量，其余状态分量按对应结果更新。

**边界规则表**

| 边界情形 | 规则 |
|:---|:---|
| $0\le\widetilde R_i<h$（含 $K_i=0$） | $K_i=0$，$\theta_i=0$；增殖的所有 $k\ge1$ 均归失败，仍记维持代价 $E_i$ |
| $\widetilde R_i=h$ | $K_i=\lfloor h/h\rfloor=1$；一般地 $K_i=\lfloor\widetilde R_i/h\rfloor$，区间端点不含额外截断 |
| $\mathcal E_i^\mathrm{c}=\varnothing$ | $\chi_i=0$，连接操作该步必为失败并记维持代价 $E_i$ |
| $\mathcal E_i^\mathrm{c}\ne\varnothing,\ \mathcal E_i^\circ=\varnothing$ | $\chi_i=0$；抽到任意候选目标均因余额不足失败 |
| $\delta_i=-1$ 且 $q_{i,\text{增}}+q_{i,\text{连}}=0$ | 节点已在 $(1,0,0)$；不执行零分母重分配，取 $q_i'=q_i$；若 $\lambda>0$，遗忘项仍按定义 21 施加 |
| $\delta_i=0$ | 不作倾向更新；若 $\lambda>0$，遗忘项仍按定义 21 在每步更新末施加 |
| $\theta_i=\chi_i=0$ | 定义 20 照常执行；极限态由命题 4 给出 $q_{i,\text{产}}^{*}\to1$ |
| $\theta_i=\chi_i=1$ | 命题 4 的内部解分母 $1-\theta_i\chi_i=0$，公式退化；定态为整条边 $q_{i,\text{产}}=0,\ q_{i,\text{增}}+q_{i,\text{连}}=1$，非唯一，由定义 20 的更新动力学或边界条件选取 |
| 新节点出生步 | 不另设初始配额（$R_j^\mathrm{in}=0$）；源支付记出生层收入 $I_j^{(\tau)}=E_j$、出生层余量 $R_j^{(\tau)}=E_j$；不执行事件、不扣维持代价；最早在下一全局步被调度 |
| 被选中节点 $\widetilde R_i<0$ | 先按 §5.2 删点，该步不抽操作、不记维持代价、不更新 $q_i$ |

## 5 全局调度、删点与图更新

### 5.1 全局步、层号与调度核

**规则 2（全局调度与层号）** 取离散全局步 $n=0,1,2,\dots$，$n=0$ 为初态 $\xi_0$；对 $n\ge1$，第 $n$ 步结束后的状态为 $\xi_n$，层号取 $\tau=n$。若 $V_{n-1}=\varnothing$，状态保持空图吸收态 $\partial$。若 $V_{n-1}\ne\varnothing$，按调度核 $\kappa_\mathrm{sch}(i\mid\xi_{n-1})$ 选择一个存活节点 $i_n\in V_{n-1}$，其中
$$
\kappa_\mathrm{sch}(i\mid\xi)\ge0,\qquad
\sum_{i\in V(\xi)}\kappa_\mathrm{sch}(i\mid\xi)=1.
$$
只有 $i_n$ 在第 $n$ 步执行一次事件；其他存活节点在该步不执行事件、不扣维持代价、不更新倾向；但若某存活节点作为成功连接的目标节点，则按定义 19 接收收入并更新其余额与层账目。新节点若在第 $n$ 步出生，记入出生层 $n$，但不参与第 $n$ 步的选择，最早在第 $n+1$ 步被调度。$\tau$ 是全局步层号，不是节点本地计数，也不是前向树上的因果深度。$\kappa_\mathrm{sch}$ 的具体形式是待推规则（缺口），不属于数值参数；$\kappa_\mathrm{sch}(i\mid\xi)=1/|V(\xi)|$（存活节点均匀调度）只是可运行的最简模板，不作为已由理论推出的结论。

**规则 3（空图与边界调度）** 若 $V_{n-1}=\varnothing$，不抽样、不更新，$\xi_n=\partial$；若被选中节点满足 $\widetilde R_i<0$，按 §5.2 删点；删点后的剩余图在同一全局步结束，下一步继续按 $\kappa_\mathrm{sch}$ 调度。候选集、可行集与所有归一化每步均只在当前存活节点集 $V_n$ 上计算。

### 5.2 删点规则

**规则 4（删点）** 设第 $n$ 步按规则 2 选中存活节点 $i$，且
$$
\widetilde R_i=R_i^{H,(-)}-E_i<0.
$$
该步不抽操作、不抽谱值、不记维持代价、不更新 $q_i$，直接执行删点映射 $\mathcal D_i$：

1. 令 $T_i$ 为当前前向树中以 $i$ 为根的子树（含 $i$ 及其全部前向后代）；
2. 从 $V$ 中删除 $T_i$ 的全部节点，使 $V'=V\setminus T_i$，并把这些节点的边与账目历史移入归档 $\mathcal H_\mathrm{dead}$；删除所有至少有一个端点属于 $T_i$ 的回边；
3. 若 $i$ 不是原初节点，删除连接 $i$ 到其父节点的前向边以及 $T_i$ 内部全部前向边；若 $i$ 是原初节点，则 $T_i=V$，整张图删空，过程进入吸收态 $\partial$；
4. 不向删除节点支付补偿，也不向其相邻节点追缴；被删除节点的当前历史剩余余额记为
$$
W_\tau:=\sum_{v\in T_i}R_v^{H,(\le n-1)},\qquad \tau=n,
$$
即删点前各被删节点的当前历史剩余；$W_\tau$ 可正可负，作为该层的注销余额从活动账目中扣除，并记 $N_{\mathrm{dead},n}=N_{\mathrm{dead},n-1}+|T_i|$。删点步活动节点层流量取零（$A_n=\varnothing$），删除子树余额注销记入外部储层；五通道零和主要对事件层定义，含删点时用总账注销项 $W_\tau$ 修正（§6.2）。

5. 该步结束，层号推进到 $n$；剩余图的候选集与可行集立即按 $V'$ 重新计算。

**R1 的物理依据**：节点的显在由每步维持代价支付；若 $\widetilde R_i<0$ 仍允许节点继续显在，就等于因果依然显在而无偿占用现实性（白嫖现实性）。故此时节点必须退出活动图，其前向子树随前向支撑一并删除，余额注销。

### 5.3 删点后的图统计量与账目修正

**命题 10（删点后的图统计量）** 设删点前 $G$ 满足 H1，前向树为 $T$，被删子树 $T_i$ 的节点数为 $s_i=|T_i|$，与 $T_i$ 至少一个端点关联的回边数为 $b_i^\mathrm{del}$。则删点后：

- 若 $i\ne\mathrm{root}$：$\Delta V=-s_i$，$\Delta N_\mathrm{fwd}=-s_i$，$\Delta N_\mathrm{back}=-b_i^\mathrm{del}$，$\Delta\beta_1=-b_i^\mathrm{del}$；
- 若 $i=\mathrm{root}$：$V'=\varnothing$，$N_\mathrm{fwd}'=N_\mathrm{back}'=\beta_1'=0$，即 $\Delta V=-V$、$\Delta N_\mathrm{fwd}=-(V-1)$、$\Delta N_\mathrm{back}=-N_\mathrm{back}$、$\Delta\beta_1=-\beta_1$；
- 删除后剩余非空图仍满足 H1，前向边构成以原初节点为根的生成树，故 $\beta_1'=N_\mathrm{back}'$。

*证明.* 非根情形下，$T_i$ 有 $s_i$ 个节点，内部前向边有 $s_i-1$ 条，再加父节点到 $i$ 的一条入向前向边，共删除 $s_i$ 条前向边；删除 $T_i$ 后，剩余前向边仍是连接根与剩余节点的树，故 $\Delta N_\mathrm{fwd}=-s_i$。回边中凡至少一个端点属于 $T_i$ 的一律删除，共 $b_i^\mathrm{del}$ 条；其余回边两端都在 $V\setminus T_i$，仍为剩余图的回边。删除节点数为 $s_i$，故 $\Delta V=-s_i$。剩余前向图是生成树，环秩仍等于剩余回边数，故 $\Delta\beta_1=-b_i^\mathrm{del}$。根节点情形，$T_i=V$，前向边数为 $V-1$，回边数为 $N_\mathrm{back}$，删空后四个统计量均为 $0$。$\square$

删点层的活动账目修正见 §6.2；无删点层 $W_\tau=0$。

### 5.4 给定目标核与调度核后的全局路径唯一性

**命题 11（有限步路径测度的唯一性）** 假设 H1–H4 与 R1 成立，$\mu_{i\to t}$、$\kappa_\mathrm{sch}(i\mid\xi)$ 满足各自归一化，初态分布 $\nu_0$ 给定。则对每个有限 $n$，由局部核 $K_i$ 与调度核 $\kappa_\mathrm{sch}$ 合成的全局核
$$
K(\xi,\cdot)=\sum_{i\in V(\xi)}\kappa_\mathrm{sch}(i\mid\xi)K_i(\xi,\cdot)
$$
满足 $K(\xi,\mathcal X)=1$，且柱集概率
$$
\mathbb P(\xi_0\in A_0,\xi_1\in A_1,\dots,\xi_n\in A_n)
=\int_{A_0}\nu_0(d\xi_0)\int_{A_1}K(\xi_0,d\xi_1)\cdots\int_{A_n}K(\xi_{n-1},d\xi_n)
$$
唯一确定；等价地，给定 $\mu$ 与 $\kappa_\mathrm{sch}$ 后有限步全局随机过程唯一。

*证明.* 对固定 $\xi$，局部核 $K_i(\xi,\cdot)$ 是概率测度：归一性由 $\rho_i$、$\sigma_E$、$\mu$ 的归一化与 §4.7 边界补全得到；$\kappa_\mathrm{sch}(i\mid\xi)$ 与 $\mu_{i\to t}$ 的归一性保证凸组合 $K(\xi,\cdot)$ 也归一。对 $n$ 归纳，用柱集乘积定义可得有限维分布的相容性；空图吸收态 $\partial$ 满足 $K(\partial,\cdot)=\delta_\partial$。$\square$

**说明** 命题 11 的唯一性以 $\mu$ 与 $\kappa_\mathrm{sch}$ 给定为前提；$\mu$、$\kappa_\mathrm{sch}$ 的具体形式和无限时域测度的极限性质仍属缺口。因此本文不声称仅凭谱分布与数值参数即可选出唯一物理过程，而是给出“给定初态、谱分布（及其形状参数，若有）、$\varepsilon,\lambda$、$\mu$、$\kappa_\mathrm{sch}$ 与 R1 后，局部及有限步全局核唯一”的参数化规则系统。

## 6 账目、张量与五通道几何

### 6.1 五通道零和流量

**定义 22（五通道流量）** 按通道顺序 $(\text{产},\text{持},\text{收},\text{支},\text{余})$，节点 $i$ 的历史层 $\tau$ 流量定义为

$$
x_i^{(\tau)}
=P_i^{(\tau)}e_\text{产}-m_i^{(\tau)}e_\text{持}
+I_i^{(\tau)}e_\text{收}-O_i^{(\tau)}e_\text{支}
-R_i^{(\tau)}e_\text{余}.
$$

其中层号 $\tau$ 按规则 2 取全局步号，$A_\tau$ 为第 $\tau$ 步实际执行事件的节点集（删点步为空集）；$m_i^{(\tau)}\equiv E_i\mathbf 1_{\{i\in A_\tau\}}$ 为持通道流量，$E_i=hF_i$；$P_i^{(\tau)}$ 为产出流量，$I_i^{(\tau)}$ 为收入，$O_i^{(\tau)}$ 为支出，$R_i^{(\tau)}$ 为该层余量。未执行事件且不是成功连接目标、也不是增殖成功新生节点的节点，各通道流量为零；成功连接的目标节点记收入通道并更新余额，其该层余量 $R_t^{(\tau)}=E_t$；增殖成功的新生节点在出生层记收入通道 $I_j^{(\tau)}=E_j$，源节点记支出通道 $O_i^{(\tau)}=E_j$，新节点该层余量 $R_j^{(\tau)}=E_j$。删点步取 $A_\tau=\varnothing$，不定义逐节点五通道零和，只通过总账注销项 $W_\tau$ 修正（§5.2、§6.2）。事件层五通道零和为

$$
\mathbf 1_5^\top x_i^{(\tau)}=0,
$$

即余额恒等式

$$
P_i^{(\tau)}+I_i^{(\tau)}
=O_i^{(\tau)}+m_i^{(\tau)}+R_i^{(\tau)}.
$$

**定义 23（4+1 分解）** 令

$$
H:=\left\{x\in\mathbb R^5:\sum_{a=1}^5 x_a=0\right\}\cong\mathbb R^4.
$$

取活性四维坐标

$$
u_i^{(\tau)}
=(P_i^{(\tau)},-m_i^{(\tau)},I_i^{(\tau)},-O_i^{(\tau)})^\top
\in\mathbb R^4,
$$

则

$$
R_i^{(\tau)}
=\mathbf 1_4^\top u_i^{(\tau)}
=P_i^{(\tau)}-m_i^{(\tau)}+I_i^{(\tau)}-O_i^{(\tau)}.
$$

历史剩余为

$$
R_i^{H,(-)}=R_i^{H,(<n)}
=R_i^\mathrm{in}+\sum_{k=1}^{n-1}R_i^{(k)},
\qquad
R_i^{H,(\le n)}:=R_i^\mathrm{in}+\sum_{k=1}^{n}R_i^{(k)},
\qquad
R_i^{H}=R_i^\mathrm{in}+\sum_{k\ge1}R_i^{(k)}.
$$

其中根节点 $R_\mathrm{root}^\mathrm{in}=h$；非根节点 $R_j^\mathrm{in}=0$，其出生层余量 $R_j^{(\tau_j)}=E_j$ 已含在层和中。

历史余量不能由当前层 $u_i^{(n)}$ 单独重构，必须保留历史场

$$
\mathcal H_i^{(n)}
=(u_i^{(0)},u_i^{(1)},\dots,u_i^{(n)}),
\qquad u_i^{(0)}=0.
$$

### 6.2 收支张量与平衡张量

**定义 24（分层收支张量）** 层 $\tau$ 的收支张量定义为

$$
T^{(\tau)}_{ij}
:=\sum_{e:i\to j,\ \tau(e)=\tau}E_e\quad(i\ne j),
\qquad
T^{(\tau)}_{ii}:=m_i^{(\tau)}.
$$

行指标 $i$ 为付出方，列指标 $j$ 为获得方。收支、维持与产出可由缩并读出：

$$
O^{(\tau)}=T^{(\tau)}\mathbf 1-\operatorname{diag}T^{(\tau)},
$$

$$
I^{(\tau)}=\mathbf 1^\top T^{(\tau)}-\operatorname{diag}T^{(\tau)},
\qquad
\mathbf m^{(\tau)}=\operatorname{diag}T^{(\tau)},
$$

$$
R^{(\tau)}
=P^{(\tau)}+\mathbf 1^\top T^{(\tau)}
-T^{(\tau)}\mathbf 1-\operatorname{diag}T^{(\tau)}.
$$

无删点路径上 $W_\tau=0$、$V_n=V$，对截至第 $n$ 步的活动节点集 $V_n$（$R_i^{H,(\le n)}$ 为节点累计历史剩余）有

$$
\sum_{i\in V_n}R_i^{H,(\le n)}
=E_\mathrm{root}
+\sum_{\tau=1}^{n}\sum_{i\in A_\tau}\big(P_i^{(\tau)}-m_i^{(\tau)}\big).
$$

含删点规则 R1 时，对截至第 $n$ 步的活动节点集 $V_n$ 有

$$
\sum_{i\in V_n}R_i^{H,(\le n)}
=E_\mathrm{root}
+\sum_{\tau=1}^{n}\sum_{i\in A_\tau}\big(P_i^{(\tau)}-m_i^{(\tau)}\big)
-\sum_{\tau=1}^{n}W_\tau,
$$

其中 $A_\tau\subseteq V_{\tau-1}$ 为第 $\tau$ 步实际执行操作的节点集（删点步该集合为空），$W_\tau$ 为第 $\tau$ 步注销的当前历史剩余余额项；无删点层 $W_\tau=0$，化为前一式。

**命题 6（对称—反对称分解）** 定义

$$
S^{(\tau)}=T^{(\tau)}+T^{(\tau)\top},
\qquad
J^{(\tau)}=T^{(\tau)\top}-T^{(\tau)}.
$$

则 $S$ 对称、$J$ 反对称，且逐分量

$$
\sum_bJ^{(\tau)}_{ib}
=I_i^{(\tau)}-O_i^{(\tau)},
$$

$$
R_i^{(\tau)}
=P_i^{(\tau)}-m_i^{(\tau)}
+\sum_bJ^{(\tau)}_{ib}.
$$

*证明.* 直接展开 $J_{ib}=T_{bi}-T_{ib}$ 并对 $b$ 求和。$\square$

**定义 25（闭合平衡张量）** 对事件层 $\tau\ge1$，取第 $\tau$ 步结束后的存活节点集 $V_\tau$，在其外增加储层顶点 $\star$，令 $\hat V_\tau=V_\tau\cup\{\star\}$，定义非负矩阵

$$
B^{(\tau)}_{ij}=T^{(\tau)}_{ij}\quad(i\ne j\in V_\tau),
\qquad
B^{(\tau)}_{ii}=0,
$$

$$
B^{(\tau)}_{\star i}
=P_i^{(\tau)}+(-R_i^{(\tau)})_+,
\qquad
B^{(\tau)}_{i\star}
=m_i^{(\tau)}+(R_i^{(\tau)})_+.
$$

则每个顶点满足行和等于列和：

$$
\sum_{b\in\hat V_\tau}B^{(\tau)}_{ab}
=\sum_{b\in\hat V_\tau}B^{(\tau)}_{ba}.
$$

删点层不定义 $B^{(\tau)}$（等价地约定该层 $T^{(\tau)}=0$、平衡张量取零）；删点的总账修正只由注销项 $W_\tau$ 给出。

### 6.3 五通道配对代数、$A_4$ 与配对张量

**说明 26（正四单纯形的地位）** $A_4$ 的十类正根、$C_4$ 与配对张量由 $e_a-e_b$ 直接定义。正四单纯形及其等边度量须由差异动力学相变推出（T1），本节不把它作为构造输入，也不取等权内积坐标来实现它。

**命题 7（十类配对与 $A_4$ 根）** 十类无序配对对应向量

$$
\alpha_{ab}=e_a-e_b,\qquad a<b,
\qquad \#\{\alpha_{ab}\}=\binom52=10.
$$

按顺序 $\text{产},\text{持},\text{收},\text{支},\text{余}$ 取单根

$$
\alpha_1=e_\text{产}-e_\text{持},\quad
\alpha_2=e_\text{持}-e_\text{收},\quad
\alpha_3=e_\text{收}-e_\text{支},\quad
\alpha_4=e_\text{支}-e_\text{余}.
$$

其 Gram 矩阵为

$$
C_4=(\alpha_r\cdot\alpha_s)
=
\begin{pmatrix}
2&-1&0&0\\
-1&2&-1&0\\
0&-1&2&-1\\
0&0&-1&2
\end{pmatrix}
=2I-A_{A_4}.
$$

$C_4$ 的顺序主子式为 $2,3,4,5$，$\det C_4=5$，$\operatorname{rank}C_4=4$，Weyl 群为 $S_5$。

*证明.* 直接计算内积；$\alpha_r\cdot\alpha_s=2\delta_{rs}-\delta_{|r-s|,1}$。顺序主子式递推得 $2,3,4,5$，故行列式为 $4+1=5$。$\square$

**定义 27（配对耦合张量）** 定义线性映射

$$
\Phi:\mathbb R^{10}\to\operatorname{Sym}^2H,
\qquad
\Phi(w)=\Theta
=\sum_{a<b}w_{ab}\,\alpha_{ab}\otimes\alpha_{ab}.
$$

分量形式为

$$
\Theta_{\mu\nu}
=\sum_{a<b}w_{ab}\,\alpha_{ab,\mu}\alpha_{ab,\nu}.
$$

**命题 8（十类配对与对称张量同构）** $\dim\operatorname{Sym}^2H=4+6=10$，故 $\Phi$ 是线性同构。取基 $e_a-e_\text{余}$ 与分量序 $(11,22,33,44,12,13,14,23,24,34)$，其系数矩阵行列式为 $1$。

*证明.* 十类配对 $\alpha_{ab}=e_a-e_b$ 张成 $\operatorname{Sym}^2H$；核维数为 $0$，故为同构。$\square$

**说明** 十类配对取全部 $\binom52$ 对属于五通道配对机制，是定义与机制层的指定，不列为待推；正四单纯形及其等边度量须由差异动力学相变给出，不能由五通道等权正交内积额外假定，当前未闭合。$\Theta$ 的指标是通道（$4\times4$），与节点对张量 $\Xi_{ab}=G_{ab}+\delta_{ab}E_a$（$V\times V$）是不同载体，二者焊接未闭合。

### 6.4 四维张量与节点—通道矩阵

**定义 28（$N$ 阶活性张量）** 将五通道零和约束施加于每条通道腿，完整节点多体账目可写为

$$
\mathcal X_i^{(N;n)}\in(\mathbb R^5)^{\otimes N}.
$$

作 4+1 分解后，活性部分为

$$
\mathcal S_i^{(N;n)}\in(\mathbb R^4)^{\otimes N}.
$$

节点完整对象按历史增广表示为

$$
\mathcal S_i^\mathrm{tot}
=\left(\mathcal S_i^\mathrm{active},\mathcal H_i\right),
\qquad
\mathcal S_i^\mathrm{active}
\in\bigoplus_{N\ge1}\bigoplus_n(\mathbb R^4)^{\otimes N},
$$

其中历史扇区保存各层活性序列。$N=1$ 给出一阶账目向量 $u_i^{(n)}$；$N=2$ 给出 $4\times4$ 矩阵候选载体，尚不是物理时空中的能动张量。

若把第 $\tau$ 层的存活节点列为矩阵 $X^{(\tau)}\in\mathbb R^{5\times |V_\tau|}$，第 $i$ 列取定义 22 的五通道层流量 $x_i^{(\tau)}\in H$，记 $X:=X^{(\tau)}$，则图拉普拉斯 $L_\mathrm{gr}=\operatorname{diag}(G\mathbf 1)-G$ 给出候选焊接张量

$$
\mathcal Q=XL_\mathrm{gr}X^\top
=\sum_{i<j}G_{ij}(x_i-x_j)\otimes(x_i-x_j)
\in\operatorname{Sym}^2H,
$$

其中 $G_{ij}=T_{ij}+T_{ji}$（$i\ne j$），$G_{ii}=0$。$\mathcal Q$ 与 $\Theta$ 的关系、与能动张量的焊接以及守恒方程均未给出。

## 7 差异动力学

### 7.1 差异化对象与平均量

**定义 29（利润率与差异度）** 节点 $i$ 的利润率为

$$
\pi_i=\frac{R_i^{H}}{D_i},
\qquad
D_i=\sum_{\tau\in A_i}\big(E_i+O_i^{(\tau)}\big),
$$

其中 $A_i$ 为节点实际执行过的事件层集。当 $D_i=0$ 时约定 $\pi_i$ 不参与差异度计算（从求和中剔除）。令 $V^\circ:=\{i\in V:D_i>0\}$；在 $V^\circ\ne\varnothing$（即 $\sum_{i\in V^\circ}D_i>0$）时定义平均利润率

$$
\bar\pi=\frac{\sum_{i\in V^\circ}R_i^{H}}{\sum_{i\in V^\circ}D_i}.
$$

差异度取节点利润率方差（删点后 $V$ 指当前存活节点集；初态不计算差异度）。在 $|V^\circ|\ge1$ 时取

$$
\operatorname{Var}_V(\pi)
=\frac{1}{|V^\circ|}\sum_{i\in V^\circ}(\pi_i-\bar\pi)^2,
$$

差异增长率取离散差分

$$
g_X^{(n)}
:=\operatorname{Var}_{V_n}(\pi^{(n)})
-\operatorname{Var}_{V_{n-1}}(\pi^{(n-1)}).
$$

初态以及 $|V_n^\circ|<1$ 或 $|V_{n-1}^\circ|<1$ 的步不定义 $g_X^{(n)}$；定理 3 的 $d/dt$ 仅属连续时间条件模型。

### 7.2 五步差异动力学链

差异动力学由五个环节组成（五步链为一般动力学规律；指定的元对象是差异化对象、扩大化对象、系统与形式，其中系统指由节点构成的总和；系统状态、具体形式实现、数值参数与初态不属于差异动力学；乘积传递与闭环和乐属于完整动力学机制；纯质数幂槽位占据完备与槽位权重为待推判据（$Z_F$ 的频率值权重另属次级对照），配对—提升—零点对应不作为已给机制，质数节点量子-声子化仅作主候选，归临-26）：

1. **差异化**：节点取不同的谱值 $F_i$、$P_i$ 与余额路径，产生 $\pi_i-\bar\pi$；差异化对象 $X=\pi_i=R_i^{H}/D_i$ 为定义指定。
2. **扩大化与乘积传递**：成功增殖新增节点与前向边；成功连接新增回边；环秩 $\beta_1$ 只由成功连接增加；成功主动边按 R2 定义传递因子与留存份额并作路径乘积，正利润率势按 $Y_j=Y_i r_{ij}$ 作乘性对齐（具体解析形式与校准条件待推）。
3. **平均化**：共享核使 $\pi_i$ 向 $\bar\pi$ 收敛，且 $\sum_iD_i\pi_i$ 在成员集与 $D_i$ 不变时守恒。
4. **危机化**：扩大失效且 $g_X^{(n)}<0$；在节点弦的节点层实现中，扩大失效可由增殖成功概率 $q_{i,\text{增}}\theta_i\to0$ 读出（通用读法仍是环秩停滞；仅树状增殖不构成扩大化）。
5. **相变**：不预设配对—提升—零点对应机制；原子化是局部关系／连接减少、结构简化、节点趋于孤立（仍保留残余局部关系；极端无连接时才只剩内禀属性，一般原子化不能直接假定完整 $S_n$），其发生学依赖未闭合（临-26）；质数节点量子-声子化为质数幂生成的主候选机制，紧致回路、归一化、选择定则与记忆核接口未证，归临-26；$A_4$ 预骨架与正四单纯形度量、全局同步振荡及相变形式 $F_\mathrm{sys}$ 待推。

| 环节 | 节点弦读法 | 状态 |
|:---|:---|:---|
| 差异化 | $F_i,P_i,R_i^{H},D_i,\pi_i$ 的分布与差异；$X=\pi_i=R_i^{H}/D_i$ 为差异化元对象 | 元对象已指定；系统状态、具体形式实现、参数与初态不列入差异动力学 |
| 扩大化与乘积传递 | 增殖成功 $q_{i,\text{增}}\theta_i$，连边 $q_{i,\text{连}}\chi_i$；成功主动边按 R2 取传递因子并作路径乘积，与 $Y_j=Y_i r_{ij}$ 对齐 | 机制已给定（R2）；逐事件恒等式已给；具体解析形式与逐边校准待推 |
| 平均化 | 共享核 $\mathcal K(t)$ 与 $\bar\pi$ 守恒 | 一般规律已定；$\mathcal K(t)$ 与定量闭合待推 |
| 危机化 | 扩大失效（通用：环秩停滞；节点层读数 $q_{i,\text{增}}\theta_i\to0$）且 $g_X^{(n)}<0$ | 规律与候选判据已定；可达性未证（§8.2 第 2 条） |
| 相变 | 不预设配对—提升—零点对应；原子化为局部关系／连接减少与孤立化（条件性引理，临-26）；质数节点量子-声子化仅作主候选（临-26）；仅记 $A_4$ 预骨架、全局同步等候选结构 | 非已给机制；原子化发生学未闭合；$A_4$ 骨架、正四单纯形度量与 $F_\mathrm{sys}$ 待推 |

R2 给出差异动力学“扩大化—平均化”之间的完整乘积传递机制：成功增殖、连接造成的节点与边变化按 $r_e$ 的路径乘积与有向闭路和乐进入利润率势的乘性对齐。主链现有的回边代价单调性、共享核守恒与环秩归属不依赖 R2；R2 的具体解析形式、逐边校准与一般图推广仍待推。R2 只承担有限图闭路和乐的乘积根据；纯质数幂槽位完备、槽位权重与 $\psi(x)$ 的适用域见附录 A.2，不将算术 $\zeta$、显式公式零点谱或相变触发条件作为 R2 的推论。

### 7.3 回边代价单调性

**定理 1（源节点的代价单调性）** 设节点 $i$ 在一次连接事件中选中 $t$ 且成功，事件前 $D_i^{(-)}>0$。记 $R_i^{H,(-)}$、$D_i^{(-)}$ 为事件前历史量，则事件后

$$
R_i^\mathrm{new}=R_i^{H,(-)}-E_i-E_t,
\qquad
D_i^\mathrm{new}=D_i^{(-)}+E_i+E_t,
$$

并且

$$
\pi_i^\mathrm{new}(t)
=\frac{R_i^{H,(-)}-E_i-E_t}{D_i^{(-)}+E_i+E_t},
$$

$$
\pi_i^\mathrm{new}(t)-\pi_i
=-\frac{(E_i+E_t)(D_i^{(-)}+R_i^{H,(-)})}
{D_i^{(-)}(D_i^{(-)}+E_i+E_t)},
$$

$$
\frac{\partial\pi_i^\mathrm{new}}{\partial E_t}
=-\frac{D_i^{(-)}+R_i^{H,(-)}}
{(D_i^{(-)}+E_i+E_t)^2}<0.
$$

因此，在余额可行目标集 $\mathcal E_i^\circ$ 内，固有代价 $E_t$ 最小与自身利润率 $\pi_i^\mathrm{new}$ 最大等价，且该序与历史 $R_i^{H,(-)},D_i^{(-)}$ 的取值无关。

*证明.* 事件中无产出，支付维持代价 $E_i$ 与回边代价 $E_t$，故余额与总付出如第一式；代入 $\pi=R/D$ 并对 $E_t$ 求导即得。$\square$

**定理 2（新节点、被回节点与利润率差异）** 设被回节点 $t$ 满足 $D_t>0$（已执行过事件）。新节点 $j$ 走最简两步路径“出生 $\to$ 一次产出 $\to$ 一次成功连接 $j\to t$”，则两步后

$$
R_j^\mathrm{new}=P_j-E_j-E_t,
\qquad
D_j^\mathrm{new}=2E_j+E_t,
$$

$$
\pi_j=\frac{P_j-E_j-E_t}{2E_j+E_t},
\qquad
\frac{\partial\pi_j}{\partial E_t}
=-\frac{P_j+E_j}{(2E_j+E_t)^2}<0.
$$

连接成功须 $E_t\le P_j-E_j$。被回节点 $t$ 满足

$$
\pi_t^\mathrm{new}=\pi_t+\frac{E_t}{D_t},
$$

且

$$
\frac{\partial}{\partial E_t}
\big(\pi_j-\pi_t^\mathrm{new}\big)
=-\frac{P_j+E_j}{(2E_j+E_t)^2}-\frac{1}{D_t}<0.
$$

因此，在两节点各自余额可行目标集内，较小的 $E_t$ 分别最大化源节点利润率、新节点利润率以及新节点与被回节点的利润率差异。

*证明.* 逐事件代入收支定义，求导即得。注意 $\pi_j<1$ 不自动成立；同值近似 $P_j=E_j$ 时 $\widetilde R_j=0$，正支付回边不可行。$\square$

**说明** 上述两定理限于单回边、单次连接/最简单两步路径；多回边、回边落回前节点、历史积累及余额门槛变化时的推广列入缺口。

### 7.4 平均化与共享核

**定义 30（利润率历史差异总和）** 对节点弦差异化对象 $X_i=\pi_i=R_i^{H}/D_i$，定义第 $n$ 层的全对历史族

$$
\mathsf H^{(\pi)}(n)
=\bigl(\mathcal H^{(\pi)}_{ij}(n)\bigr)_{i,j\in V_n},
\qquad
\mathcal H^{(\pi)}_{ij}(n)
=\sum_{k=1}^{n}\mathbf 1_{\{i,j\in V_k\}}
\bigl(\pi_i^{(k)}-\pi_j^{(k)}\bigr),
$$

其中 $\mathbf 1_{\{i,j\in V_k\}}$ 表示第 $k$ 层节点 $i,j$ 同时存活；节点被删除后，相应节点对历史随之终止。在定理 3 的连续时间条件模型中，对应写作

$$
\mathcal H^{(\pi)}_{ij}(t)
=\int_0^t\mathbf 1_{\{i,j\in V_{t'}\}}
\bigl(\pi_i(t')-\pi_j(t')\bigr)\,dt'.
$$

在成员集固定的任一共存段内，段增量 $\Delta\mathcal H^{(\pi)}_{ij}:=\mathcal H^{(\pi)}_{ij}(n_1)-\mathcal H^{(\pi)}_{ij}(n_0)$ 满足

$$
\Delta\mathcal H^{(\pi)}_{ii}=0,
\qquad
\Delta\mathcal H^{(\pi)}_{ij}=-\Delta\mathcal H^{(\pi)}_{ji},
\qquad
\Delta\mathcal H^{(\pi)}_{ij}+\Delta\mathcal H^{(\pi)}_{jk}
=\Delta\mathcal H^{(\pi)}_{ik}.
$$

故在该固定成员段内独立自由度为 $|V|-1$，不是 $\binom{|V|}{2}$ 个独立分量。对经历出生与删点的完整轨迹，逐段增量只分段上闭链：原有节点对继续累计，新共存对从首次共存层起累计，已删节点对历史移除；不同起始层给各对带来独立起点常数，式中的指示函数只累计双方共存层，累计全对族本身不等于单一全局节点势差，也不据此全局宣称独立自由度为 $|V_n|-1$。“总和”读作全对族或其对称投影，不是把所有节点对逐项相加成标量。当差异化对象取固有时流速 $v_\tau$ 时，连续时间形式退化为 `06` 的 $\mathcal H_{ij}(t)=\tau_i-\tau_j$；节点弦取 $X_i=\pi_i$，故 $\mathsf H^{(\pi)}$ 是利润率历史差异的全对族。该历史总和是差异动力学的历史本体，$K(t)$ 是其在时间域的组织方式，$\mathcal I_K$ 是记忆侧读数；三者不是数值相等关系，$\mathsf H^{(\pi)}$ 本身也不唯一确定 $K(t)$。

**定理 3（共享核守恒）** 设同一标量核 $\mathcal K(t)$ 作用于所有节点，满足

$$
\int_0^\infty\mathcal K(t)\,dt=1,
$$

并取独立条件系数 $\lambda_\mathrm{avg}>0$（不是定义 21 的倾向遗忘率 $\lambda$）。平均化方程为

$$
\dot\pi_i(t)
=-\lambda_\mathrm{avg}\int_0^t\mathcal K(t-t')
\big(\pi_i(t')-\bar\pi(t')\big)\,dt'.
$$

当成员集与 $D_i$ 不变时，

$$
\sum_iD_i\dot\pi_i(t)=0,
$$

故 $\sum_iD_i\pi_i$ 与 $\bar\pi$ 守恒。

*证明.* 由 $\sum_iD_i(\pi_i-\bar\pi)=0$，交换求和与积分即得。$\square$

**候选形式（统一记忆核的因果谱表示）** 为使差异动力学在正常态、超导态与节点弦平均化模型之间共享同一表示层，一般记忆核取候选统一形式（为与 §2.7 的转移核 $K(\xi,\cdot)$ 区分，记 $K_\mathrm{mem}(t)$，与既有 $K(t)$ 记号同义）：

$$
K_\mathrm{mem}(t)=\int_{\Sigma}e^{\lambda t}\,d\mu_K(\lambda),
\qquad t\ge0,
$$

等价地，在拉普拉斯域写作

$$
\widehat K_\mathrm{mem}(s)
=\int_{\Sigma}\frac{d\mu_K(\lambda)}{s-\lambda}.
$$

其中 $\Sigma\subset\mathbb C$ 为谱支撑集，$\mu_K$ 为相应谱测度。统一的是表示层，不是固定的一组极点与权重；不同物理态由不同的 $\mu_K$ 实现：

- 正常态 OU 核对应负实轴极点或连续谱，典型时间行为为 $e^{-\Gamma t}$；
- 超导态单一平台 $c_{ij}=0$ 只表示耗散矩阵退化；若另引外部虚轴模式或零点谱，须作为独立外部接口，不由本文规则推出，也不作为相变条件；
- 有限温度把模式按 $\lambda\mapsto\lambda-\Gamma_n$（$\Gamma_n=\gamma_n^2\sigma_v^2\tau_g$）向实轴负方向平移，使低阶窗口内仍可读、高阶模式先被抹掉；
- 全对冻结但 $c_{ij}\ne0$ 时，各节点只差固定相位平移，满足 $K(\tau_i)=K(\tau_j+c_{ij})$，不构成新的核类型。

**节点弦共享平均化核的归一化候选** 节点弦的 $\mathcal K(t)$ 取上述同一因果谱表示类，并附加定理 3 的因果性与归一化条件

$$
\mathcal K(t)=0\quad(t<0),
\qquad
\int_0^\infty\mathcal K(t)\,dt=1.
$$

最简可执行子类为归一化多指数核

$$
\mathcal K(t)
=\sum_{a=1}^{M}\frac{w_a}{\tau_a}e^{-t/\tau_a},
\qquad
w_a\ge0,\quad
\sum_{a=1}^{M}w_a=1,\quad
\tau_a>0,
$$

其拉普拉斯变换为

$$
\widehat{\mathcal K}(s)
=\sum_{a=1}^{M}\frac{w_a}{1+s\tau_a},
\qquad
\widehat{\mathcal K}(0)=1.
$$

其中 $M$、$w_a$、$\tau_a$ 与 $\lambda_\mathrm{avg}$ 属候选平均化核的形式参数，具体取法、谱测度校准与离散化仍属待推项（缺口 14、31），不列为新的核心数值参数。纯不衰减振荡项在普通函数意义下不满足 $\int_0^\infty\mathcal K(t)\,dt=1$，不能直接作为节点弦的归一化平均化核；它属于未归一化物理记忆核 $K_\mathrm{mem}$ 的虚轴模式。`06` 的质数核 $K_{\mathrm{SC}}(t)$ 未归一化且不自动满足概率核条件，不能直接等同于 $\mathcal K(t)$。

**闭环来源（Schur 补口径）**：$\mathcal K(t)$ 不是外置核，也不是独立外挂的浴参数。按闭环反馈分块消元，将系统分为慢偏差 $u$ 与未并入平均域的隐藏快模态 $q$；若隐藏块 $S=S^{\mathsf T}\succ0$ 且慢—快耦合 $B$ 为能量守恒型，则消去 $q$ 得记忆核
$$
\Phi(t)=Be^{-St}B^{\mathsf T}=\sum_a e^{-s_at}C_a,\qquad C_a=BP_aB^{\mathsf T}\succeq0,
$$
它自动正实并带闭环储能 $E=\frac12(\lVert u\rVert^2+\lVert q\rVert^2)$、$\dot E=-q^{\mathsf T}Sq\le0$。归一化多指数核对应 $s_a=1/\tau_a$、$w_a$ 为耦合 Gram 权重（$\sum_a w_a=1$ 为 $\mathcal K$ 的归一化约定）。按此口径，闭环反馈提供慢—快—慢传递结构，R2 的乘积分配传递结构与逐层累计提供隐藏块的传递权重与历史累积，核是这一闭环消元的残量；$(B,S)$ 与 $w_a,\tau_a$ 如何由主模型离散规则逐项识别仍属待推（缺口 14、31，状态不变）。

**$\mathsf H^{(\pi)}$ 与候选 $K(t)$ 的结构接口** 若按 `06` 式 DM.25 的结构桥梁读法接入模式相位，记 $N_t=|V_t|$、$M_t=\binom{N_t}{2}$，节点对经验测度与相位相干因子取为

$$
\hat\mu^{(\pi)}_t(\gamma)
=\frac{1}{M_t}\sum_{(i,j)\in\mathcal P_t}
\cos\bigl(\gamma\mathcal H^{(\pi)}_{ij}(t)\bigr),
\qquad
R^2(t;\gamma)
=\frac{1}{N_t}
+\frac{N_t-1}{N_t}\hat\mu^{(\pi)}_t(\gamma).
$$

在成员集不变且 $\mathcal H^{(\pi)}_{ij}(t)$ 冻结为 $c_{ij}$ 时，$\hat\mu^{(\pi)}_t(\gamma)$ 与 $R^2(t;\gamma)$ 不随时间衰减；$c_{ij}=0$ 对所有节点对成立时 $R^2(t;\gamma)=1$。其中相位标度 $\gamma$ 与节点弦频率 $F_i$、离散层号 $n$ 的校准及 $R^2$ 的数值同一仍属待推项（缺口 24、28；M10 的体现／识别边界不变）。

**说明** 若各节点使用不同核 $\mathcal K_i$，或成员集与 $D_i$ 变化，则守恒出现非零修正项；其形式未给出。定理 3 是共享核平均化的连续时间条件模型，不改变主文离散转移核；$\lambda_\mathrm{avg}$ 只属该模型，其离散化与 $\mathcal K(t)$ 的具体谱测度与参数仍属待推规则（缺口 14、31）。上列因果谱表示与归一化多指数子类为候选表示，不将具体核、相位校准或物理同一升格为已证结论。

### 7.5 扩大化、环秩与危机化

**命题 9（扩大与环秩的事件归属）** 在生成树前提与删点规则 R1 下，对一次非删点事件：

- 一次成功增殖新增 $1$ 个节点与 $1$ 条前向边，不建回边，因此

$$
\Delta V=1,\qquad
\Delta N_\mathrm{back}=0,\qquad
\Delta\beta_1=0;
$$

- 一次成功连接在已有节点间新增 $1$ 条回边，因此

$$
\Delta N_\mathrm{back}=1,\qquad
\Delta\beta_1=1;
$$

- 增殖失败与连接失败均不改图，不增节点、不增回边。

*证明.* 前向边形成生成树，故每新增一个节点恰增一条前向边；环秩 $\beta_1=N_\mathrm{back}$。增殖失败与连接失败不改图；删点对统计量的影响见命题 10。$\square$

**推论** 节点扩大的期望速率由 $q_{i,\text{增}}\theta_i$ 读出；回边与环秩增长的期望速率由 $q_{i,\text{连}}\chi_i$ 读出。若长期有 $\chi_i\to0$ 或 $q_{i,\text{连}}\to0$，图可停在树状，即使节点继续增殖。增殖失败按层记维持代价，使 $R_i^{H,(-)}$ 与 $\widetilde R_i$ 下降、$K_i$ 与 $\theta_i$ 下降，形成扩大失效的负反馈路径；但“扩大失效且 $g_X^{(n)}<0$”的全图危机化判据尚未证明可达（§8.2 第 2 条）。

**统一阶段判据与阶段判定（口径索引）**：节点弦上在无扩大化闭环阶段判定阶段判据是否成立，不按单步事件判定，按《CQM_探索_节点弦_差异动力学通用_第一性拉通与A4分层（论文式推导）》§3.0.1–§3.0.2 与 §8.4–§8.5 的 D0 与 $C_1$ 阶段判定；这不是完整差异动力学意义上的相变判定，具体相变情形与相变条件须走完①–⑤完整五步链。先由闭环 Schur 补推出参数待定的一般记忆核：标量形式 $\widehat K(s)=\lambda\sum_\alpha w_\alpha/(1+s\tau_\alpha)$，全状态双通道分别取平均核 $K_0$ 与偏差核 $K_1$，参数 $\lambda_\nu,w_{\nu\alpha},\tau_{\nu\alpha}$ 待定；固定 $(B,S)$ 后核唯一，一般闭环族不唯一。特征方程 $P(s)=sD(s)+\lambda N(s)=0$ 的根对任意正参数均位于开左半平面，偏差通道对任意正参数指数衰减；固定 $M$ 的极点区间分型给出简单根三分支：A（全部互异负实根且最慢根正留数，$a(t)>0$、$\dot a(t)<0$）、B（某内部区间三根，最慢根负留数，最终过零）、C（含共轭复根，振荡或最终为负）；全实根并不充分。单指数 $M=1$ 为同一分型退化：$4\lambda\tau<1$ 属 A、$=1$ 为重根边界仍正且单调、$>1$ 属 C 复根振荡，故单指数同样适用。平均模负漂移须落在连续核单调参数域或离散 $S_\mathrm{sat}$ 内，不能由正实核自动推出。随后按 §8.4–§8.5 的 $C_1$ 阶段判定与②扩大化环节分析：D0 指定 $X=\pi_i=R_i^{H}/D_i$、$N=V$、系统 $S$ 与平均量 $A=\bar\pi$；前置平均趋势与平均量下降合并为无扩大化闭环阶段判据 $C_1$——在闭环反馈＋记忆核、无扩大化、无新差异量注入的统一条件下，同一闭环生成元的偏差扇区有谱隙 $\gamma_\mathrm{avg}>0$（包络衰减、渐近 $g_X<0$），平均模有负漂移（$\bar\pi$ 持续下降）。②扩大化环节按定义并入入环反馈效果，不另立判据：新节点／新边进入既有闭环反馈即对旧核平均化率产生抵抗效果，不要求差异增长率转正，不设数值门槛，效果大小属额外维度；不以新核分型为依据；对扩大化节点自身的 $X$ 不设预先差异要求（只要求 $X$ 属性有定义且实际入环，“新节点的 $X$ 未平均化”只指尚未并入旧闭环平均化域）。仅树状增殖未入环不构成扩大化；扩大化后若要继续分析后续阶段，再以新核重判 $C_1$。有限分型表只列旧核的 A/B/C 与重根边界及其 $C_1$ 阶段读数，扩大化环节不入表。$C_1$ 只作为无扩大化闭环阶段判据与中间必要条件，不覆盖、也不替代完整五步链（①–⑤）；尤其②扩大化后新核动力学生成（波方案 §3.24 与 DF8.4c 已给已知新块条件性块更新接口；§3.25 与 DF8.4d 在扩张后同步平滑胞腔显式识别 $b,c,e,f,d$ 并化为秩一反馈；§3.26 与 DF8.4e 又把旧块参数漂移隔离为 (W198) 并给出由加入前旧核到扩张后完整核的两阶段更新 (W199–W200)；§3.27 与 DF8.4f 按既有定义 12 与 (W95) 给出成功增殖后新节点出生首步初始快照 (W201)–(W202)，证明首步 $x=0$ 使秩一反馈为零且无出边不入环 (W203)，并给出以后单边回边余额门槛 (W204) 与有向 SCC 入环见证 (W205)，§3.28 与 DF8.4g 又给出第二事件步前余额 $B_\star^{(2)}=E_\star(n_\star Z_\star+M_\star-1)$ (W206)、单回边条件 (W207)、首步后连接倾向系数 (W208)、第二事件步闭合旧闭环条件概率 (W209) 与局部乘积态下旧节点入边计数生成函数 (W210)，§3.29 与 DF8.4h 给出新增候选目标后的重分配守恒 (W211) 与带可行指示增量分解 (W212)–(W213)（比例收缩 (W214)–(W215) 仅为附加约定）；§3.30 与 DF8.4i 给出含成功支付项的余额递推 (W216)、倾向更新 (W217)、条件入环概率 (W218)、首次成功停时 (W219)、资格停时 (W220) 与删点概率 (W221)；§3.31 与 DF8.4j 给出出生全局时刻条件生存／停时分布 (W222)、条件无出生乘积 (W223) 与多出生生成函数 (W224)；§3.32 与 DF8.4k 给出剩余非负下界 (W226)、剩余不足维持费的删点判据 (W227)、删点概率 (W228) 与累计吸收 (W229)；§3.33 与 DF8.4l 给出分段胞腔时间有序拼接 (W230)–(W232)、边界注入 (W233) 与窗口有效核 (W234)；§3.34 与 DF8.4m 给出目标选择核支撑／归一化 (W235)、可行/不可行质量分解 (W236) 与重分配可行域 (W237)–(W238)，$\mu$ 是允许的归一化概率分布族而非缺口；§3.35 与 DF8.4n 以实际成功指示 $I_m^\mathrm{succ}$ 与路径指示 $J_m=\prod_{r\le m}(1-I_r^\mathrm{succ})$ 给出首次成功质量 (W239)、删点先于成功质量 (W240)、有限时域恒等式 (W241) 与终局概率分解 (W242)，并修正 (W219) 不能把 $J_{m-1}$ 换为条件概率乘积；§3.36 与 DF8.4o 给出边界参考缺陷 (W243)、边界线性化分解 (W244)、$g_a=M^{(a)}d_a$ (W245)、含 $J_a$ 的边界一步递推 (W246) 与修正传播 (W247)，(W233) 仅 $J_a=I$ 特例；§3.37 审计 (W248) 判定 $\mathrm{C}_{②}$ 尚未闭合；§3.38–§3.39 与 DF8.4q 给出③平均化在新核上的条件重判 (W249)–(W255)：全局偏差收缩 $\rho(A'_\perp)<1$、覆盖 $\lambda_2(L_{\mathcal C'})>0$、扩大集加权平均与方差跳变、持续噪声残差底，明确 $\mathrm{C}_{③}$ 未闭合；§3.40–§3.41 与 DF8.4r 给出④危机化方差一步增量 (W256)、$g_X<0$ 判据 (W257)、有效扩大失效 (W258)、窗口式判据 (W260)–(W262) 与两个反例，明确 $\mathrm{C}_{④}$ 未闭合；§3.42–§3.43 与 DF8.4s 给出⑤新形式 $F$ 的形式槽位 (W263)、新奇性—扬弃保留必要条件 (W264)、差异源重建形式条件 (W265)、条件性槽位判据 (W266)、规则缺口集合 (W267) 与四类排除项 (W268)，明确规则层未给出 $F$ 的实现、$\mathrm{C}_{⑤}$ 未闭合；§3.44–§3.45 与 DF8.4t 给出五步链逐项闭合审计 (W269)、必要行 (W270)、槽位条件充分行 (W271)、未闭合不等于否证边界 (W272) 与条件性判据框架 (W273)，审计结论为当时五步均未闭合、$\mathrm{DD}_5$ 未闭合；§3.46 与 DF8.4u 以 $X_i=\pi_i$ 给出逐节点差异恒等式与逐事件差异生产项 (W274–W276)，将 $\kappa_{①}$ 更新为闭合 (W277)；§3.47 与 DF8.4v 依模型输入槽位补最小同空间形式输入 $F_0$ (W278–W281)，更新审计为①闭合、②③④未闭合、$\mathrm{C}_{⑤}^\mathrm{input}$ 已实例化而轨迹未判 (W282)，§3.48 核验 W281 步5→6 为单步④窗口但长期容量与严格先后未证 (W283–W285)，§3.49 在受限模型类 $\mathscr M_2$ 上给出五步链实例级闭合见证 (W286–W290)：闭式新核演化、$A'_\perp=31/40<1$、容量为空的④窗口与 $F_0$ 轨迹到达均成立，记作 $\mathrm{DD}_5^{\mathscr M_2}$；一般规则域 $\mathrm{DD}_5^\mathrm{all}$ 仍开放。§3.50 与 DF8.4y 进一步把一般有限节点同步过程写成方程接口：非线性 Markov 母方程 (W291)、闭式条件漂移 (W292)、噪声协方差 (W293)、固定节点集精确方差平衡 (W294)、扩大化方差跳变 (W295)、五步方程接口 (W296) 与局部线性化二次型 (W297)；该展开是方程形式层，不给出一般域 $\mathcal B_\omega,A'_\perp,\Xi$ 的闭式，不闭合 $C_{②}$–$C_{⑤}$，不推出 $\mathrm{DD}_5^\mathrm{all}$ 或相变。§3.51 与 DF8.4z 再补含 R1 删点与出生的一般方差递推 (W298)–(W300)，并以次随机转移核 $\mathsf T_n=\mathcal Q_n+\mathcal R_n+\mathcal B_n+\mathcal D_n$ (W301) 给出首次入环／出生／删点及“先出生后入环”的路径和 (W302)、更新方程与 Neumann 解 (W303)，将 W20 的分散接口统一为全局算子式；规则值与可求和界未给，W20、$C_{②}$ 与完整新核动力学生成仍未闭合 (W304)。§3.52 与 DF8.4aa 由 (W294) 给出平均化充分条件 $\kappa=2\gamma-L^2>0$ 与残差底 $\sigma^2/\kappa$ (W305)、线性化谱充分条件 $\alpha>\ell^2/2$ (W306) 及④窗口下降的充分界 (W307)；参数仍须由规则给定，不闭合③／④或相变 (W308)。§3.53 与 DF8.4ab 给出几何首达时间界 (W309)、零噪声超鞅最大不等式 (W310) 及④窗口必含高于残差底偏移的必要条件 (W311–W313)，同样不闭合③／④或相变。§3.54 与 DF8.4ac 给出变节点集一般一步方差全通道恒等式 (W314)、加法矩账目 (W315)、停时累计恒等式 (W316–W317)，仍不闭合 W20、②–⑤或相变。§3.55 与 DF8.4ad 给出标记核规则级有限和 (W318)、出生／连接边际矩 (W319) 与节点数／边数增量期望 (W320–W321)，仍不闭合 W20、②–⑤或相变。§3.56 与 DF8.4ae 给出首次标记时间生成函数与预解式 (W322)、先出生后入环两阶段生成函数 (W323)、出生时刻新核块随机更新 (W324) 与截断等待界 (W325–W326)，仍不闭合 W20、②–⑤或相变。§3.57 与 DF8.4af 证明局部块三角性使 $\gamma_{31}\equiv0$、$c_\Sigma\equiv0$，秩一反馈消去，②新核变化只来自旧块参数漂移 (W327–W330)，仍不闭合②或相变。§3.58 与 DF8.4ag 给出目标重分配诱导的 $\delta\eta$、$\Delta\mathcal E$ 与非父节点旧块显式增量 (W331–W334)，仍不闭合②或相变；§3.59 与 DF8.4ah 给出 $\delta J_i^{qq}$ 变分恒等式 (W335)–(W338)，仍不闭合②或相变；§3.60 与 DF8.4ai 给出 $\delta\mathcal C_i$ 的阈值有限和与旧块全输入显式化 (W339)–(W342)，仍不闭合②或相变；§3.61 与 DF8.4aj 给出新节点 $\mathbf r,\mathbf s$、$d$ 与完整分块组装 (W343)–(W346)，仍不闭合②或相变；但闭式等待时间、删点—图变联合律及完整新核动力学生成仍未闭合）、④危机化与⑤新形式 $F$ 判据仍未闭合。论文式 §8.5 已给出节点弦模型内的阶段结果：DF8.5 在零和偏差子核与冻结 $V^\circ,D_i$ 的链 P 连续条件模型上证明 $C_1$ 的偏差扇区（$\gamma_\mathrm{avg}>0$ 的指数包络），其平均模守恒是该子核投影的代数结果；DF8.6 给出定义 29 口径下扩大化两阶段方差精确跳变与环条件必要条件；DF8.7 给出 $C_1$ 平均模扇区的无删点窗口精确判据，DF8.9 给出饱和条件 S_sat 下的严格闭合与不能无条件化的合法反例；DF8.8 给出节点弦 $C_1$ 的统一表述；DF8.10 给出已入环、产生抵抗效果并记录效果大小的五步合法路径（$g_X^{(5)}=453077/352800>0$ 仅作效果大小记录）。主模型参数识别（含 $\mathcal M_0$ 与 S_sat 的规则来源）与扩大化效果大小的第一性刻画仍属待推（缺口 9、14、19、31，状态不变）；$\bar\pi$ 下降是 $C_1$ 的平均模分量，不作通用平均化定义。


### 7.6 待证命题与命题索引

**待证命题 C2（分工退化）** 是否存在 $\theta_i,\chi_i$ 随余额与图状态趋于 $0$ 的条件与相应时间尺度，使在定义 20 与遗忘项下 $q_i$ 收敛到纯产出顶点 $(1,0,0)$？命题 4 只给固定 $\theta_i,\chi_i$ 的边界定态；随状态变化时的收敛性未证明。

| 编号 | 内容 | 前提与状态 |
|:---|:---|:---|
| 命题 1 | 增殖成功条件概率 | 给定增殖操作与 $K_i$；已证 |
| 命题 2 | 正整数成节条件 | 定义 6、定义 16；已证 |
| 命题 3 | 连接条件成功率分解 | 目标选择核归一；已证 |
| 命题 4 | 关闭产出反馈与遗忘时的定态 | 固定 $\theta_i,\chi_i$，$\delta_i=0,\lambda=0$；已证 |
| 命题 5 | 单步条件期望增量 | 节点 $i$ 被执行且 $\widetilde R_i\ge0$；已证 |
| 命题 6 | 对称—反对称分解 | 收支张量定义；已证 |
| 命题 7 | 十类配对与 $A_4$ 根 | 配对设定；已证（不涉及正四单纯形构造） |
| 命题 8 | 十类配对与对称张量同构 | 同上；已证 |
| 命题 9 | 扩大与环秩的事件归属 | H1、R1、非删点事件；已证 |
| 命题 10 | 删点后的图统计量 | H1、R1；已证 |
| 命题 11 | 给定目标核与调度核后的有限步路径唯一性 | H1–H4、R1、$\mu,\kappa_\mathrm{sch}$ 归一；已证 |
| 待证命题 C2 | 分工退化 | 变 $\theta_i,\chi_i$ 下的收敛性未证 |

## 8 缺口与不能推出项

### 8.1 核心缺口汇总

下列编号沿用节点弦原缺口清单，不提升状态：

- **算符与谱实现（缺口 1、2、3、4、24、30）**：两对共轭算符的严格实现、强弱读与谱测度；$2\pi$ 频率约定；固有层倒数像与谱层倒数的衔接；整数涨落频率的来源与分布；$P$ 与 $L$ 的完整谱测度、量纲锚定及与复参数 $s$ 的对接。两谱当前取幂律分布族是模型假设，不是规则唯一推出的形式，也未给出分布族的唯一选择；可取无参数固定谱分布，此时 $\sigma,s_E$ 退出参数表，$p^{-s}$ 复谱权读法、频率值支撑覆盖与 Euler 乘积另列外部对照或待推项。
- **动力学概率与核（缺口 5、6、7、8、9、10、11、12、14、22、31、32）**：候选目标集与生成树前提；$\mu_{i\to t}$ 与全局调度核 $\kappa_\mathrm{sch}(i\mid\xi)$ 的具体形式；分配—乘积传递规则 R2 的具体解析形式、逐边校准、逆边因子与一般图推广（缺口 13、25、28）；无限时域路径测度的极限性质；$q_i$ 的状态依赖与 $\varepsilon,\lambda$ 数值；平均化核 $\mathcal K(t)$；全图危机化速率；定理 1/2 的多回边与历史推广；路径测度；增殖/连接失败映射与子概率联合分布；亏损层吸收；初始配额来源；边界行为。
- **图、和乐与张量（缺口 13、15、17、18、19、20、21、25、26、27）**：一般图的和乐与非平衡推广；五通道配对代数为候选读法，正四单纯形度量、$A_4$ 骨架的动力学输出与等权内积来源待推；$SU(5)$ 规范场读法；$N$ 阶张量与物理能动张量焊接；支付额与算术张量价格的关系；收支张量跨层合并与期望平衡修正。
- **算术链与相变待推（缺口 16、23、24、28、29）**：不把配对—提升—零点对应列为已给机制；质数节点量子-声子化为质数幂生成的主候选机制（条件性结构对应成立，紧致回路、归一化、选择定则与记忆核接口未证，归临-26），声子占据数激发仅是结构对应，不是已证增殖动力学机制；纯质数幂槽位完备、按槽位 $(p,k)$ 计权 $\ln p$ 与相变形式 $F_\mathrm{sys}$ 均属待推，定量校准与 $P_i$ 记账耦合另列。
- **外部数学严格化（缺口 28、29）**：Euler 乘积、解析延拓与显式公式零点项只作外部解析对照，不由节点弦规则推出；RH/GRH 不作为本模型的内部推论或相变触发条件。

### 8.2 不能由现有规则推出的内容

1. **数值与分布族**：$\sigma,\ s_E,\ \varepsilon,\ \lambda$、$\mu_{i\to t}$ 的形状、$\mathcal K(t)$ 的具体谱测度与参数、$g_\text{组装}$、$P_i$ 与 $E_i$ 的联合分布均未给定；频率谱与能量谱的幂律概率分布族本身是模型假设，$\sigma,s_E$ 只在该族内有参数意义。若取无参数固定谱分布，自由数值参数只剩 $\varepsilon,\lambda$，但所选分布须自行满足支撑、归一化与矩条件，且 $p^{-s}$ 复谱权读法、频率值支撑覆盖与 Euler 乘积须另列外部对照或待推项。离散更新律下 $\varepsilon,\lambda$ 独立；取小步长连续极限（$\varepsilon,\lambda\to0$ 且 $\lambda/\varepsilon$ 固定）时定态只依赖比值 $\lambda/\varepsilon$，$\lambda=0$ 时 $\varepsilon$ 只定弛豫速度；合并为一个参数是附加极限或约束。只凭现有规则不能给出数值质量谱、质子半径或任何新的物理常数。
2. **相变与 $A_4$**：五步差异动力学链是一般动力学规律；不预设配对—提升—零点对应，也不把频率值支撑覆盖全部正整数作为已给条件。节点弦本来就是离散的，离散是其本征底空间，不是原子化的产物；原子化是局部关系／连接减少、结构简化、节点趋于孤立（仍保留残余局部关系；极端为无连接、度数为零、只剩内禀属性，只有此时且其余属性全同才得到完整 $S_n$，一般原子化不能直接假定完整 $S_n$），不是⑤内独立公设，其趋势须由②扩大化极限、③平均化占优、④危机化及连接衰退／删边律推出；当前②新核生成与 W20 未闭合，故只列条件性引理，归临-26。节点弦的危机化可达性、相变输出、$A_4$ 预骨架与正四单纯形度量尚未给出；$K_5$ 序列是依赖额外强制条件的待推方案，不是相变输出；$A_4$ 的五顶点不能充当质量本体。
3. **算术链：待推与外部边界**：纯质数幂槽位完备 $\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)$ 与按不同槽位 $(p,k)$ 计权 $\ln p$ 是使用 $\psi(x)$ 的待推条件；$\psi(x)$ 只需阈值纯质数幂槽位完备，不需要零点谱或显式公式右端。质数幂生成的主候选为质数节点量子-声子化（占据数 $k_p$、玻色型 Fock、单模槽位记录 $p^{k_p}$；加性量子在 $u=\ln f$，费米型只允许 $k_p\in\{0,1\}$），其闭环相位单值性候选条件、紧致回路、步长来源、归一化、选择定则与记忆核接口未证，归临-26；同一质数模式重复同源累积可读作声子占据数激发仅是结构对应，不是已证增殖动力学机制。Euler 乘积、显式公式零点项与节点弦记账的严格数学对应属外部对照；RH/GRH 不作为内部结论或相变条件；外部算术张量几何定理不能直接套用。
4. **张量与时空**：$4\times4$ 对称张量 $\Theta$、节点对张量 $\Xi$、候选张量 $\mathcal Q$ 与物理能动张量 $T_{\mu\nu}$ 之间的标架、号差、守恒方程和连续极限均未给出。
5. **算符实现**：$[\hat L,\hat F]=ic$ 的严格无界实现或弱读、时间—能量共轭对的谱测度、$L=hc/P$ 与 $L^\text{固有}=c/F$ 的谱层关系均未闭合。
6. **动力学稳定性**：一般 $\theta_i,\chi_i$ 下的倾向定态、边界行为、分工稳定性与节点种群长期存活判据均未证明；简化定态公式不能外推到完整模型。
7. **规则具体形式**：$\kappa_\mathrm{sch}$、$\mu$ 的具体形式未给出；R2 已给完整乘积传递机制（传递因子、留存份额、路径乘积与和乐），其具体解析形式、逐边校准、逆边因子、复化与一般图推广未给出；给定 $\mu$ 与 $\kappa_\mathrm{sch}$ 后有限步路径测度唯一，但谱分布与数值参数本身不选出 $\mu$、$\kappa_\mathrm{sch}$ 与 R2；$Y_j=Y_i r_{ij}$ 的具体校准未闭合（缺口 13、25、28）；质数频率值形式谱权 $W_p(s)=cp^{-s}$ 按复谱权定义读取，R2 不作逐边主链校准。


### 8.3 自检与验收标准

| 验收项 | 本文对应结果 | 状态 |
|:---|:---|:---|
| 给定初态、谱分布与参数、$\mu$、$\kappa_\mathrm{sch}$ 后下一步概率分布是否唯一 | 命题 11、§4.7 | 已给（以 $\mu$ 与 $\kappa_\mathrm{sch}$ 给定为前提） |
| 给定 R2 后分配—乘积传递机制是否闭合 | R2、§7.2 | 机制已给（传递因子、留存份额、路径乘积与和乐）；具体解析形式、逐边校准与一般图推广待推 |
| 纯质数幂槽位完备、槽位计权与支撑条件是否闭合 | 定义 11 附则、附录 A.2；仅为待推条件，不由已给零点机制生成 | 未闭合（按不同槽位 $(p,k)$ 计权 $\ln p$，同槽位重复节点不重复计权；$Z_F$ 的频率值权重另属次级对照；质数节点量子-声子化为质数幂生成的主候选机制，紧致回路、归一化、选择定则与记忆核接口未证，归临-26） |
| 每个边界情形是否都有规则 | §4.7 边界规则表 | 已列 |
| 每个命题是否有前提、证明或缺口编号 | §7.6、§8.1 | 已列 |
| 五通道配对机制与正四单纯形待推是否隔离 | 主文保留五通道账目代数与 $C_4$、$\Theta$、$\mathcal Q$ 的代数恒等式；正四单纯形度量、$A_4$ 相变骨架与附录 A 的待推内容隔离 | 是 |
| 规则与结论是否分层 | §1.1–1.2、§8.1 | 已列 |
| 未定量是否进入参数表或缺口表 | §3.4、§8.1 | 已列 |
| 相变、危机化与张量焊接是否不进入主链已证结论 | §7.6、附录 A | 是 |

## 9 结论

节点弦模型的可定义部分构成一个参数化、分层的规则系统：

- **本体与谱**：节点弦由 $\mathfrak{s}_v=(v,\hat E_v,\hat F_v)$ 定义，因果边作为节点间有向边表关系（不预设几何空间）外置；独立成谱的只有频率谱与能量谱，$E_i=hF_i$、$\tau_i=1/F_i$、$L_i=hc/P_i$ 与 $C_4$ 几何在各自层面给出。两对共轭关系作为形式关系使用，有限维 Weyl 对仅是实现示例。
- **局部规则**：三个原子操作由倾向 $q_i$ 与条件成功率 $\theta_i,\chi_i$ 给出完整五类结果概率；节点每次被调度执行事件时必付维持代价 $E_i$，未被调度的节点不扣维持代价，删点步不记维持支付；一次事件中源节点的操作判定至多取一个谱值（产出使用已固定的 $P_i$，增殖取频率谱值 $f$，连接不取谱值），成功或失败由抽样值确定而不另设独立伯努利变量，增殖成功新生节点的 $n_j$ 按 $\sigma_E$ 独立抽取属于出生层规则。局部转移核与边界规则表见 §4.7。
- **全局规则**：全局步与层号取 $\tau=n$；每步按给定调度核 $\kappa_\mathrm{sch}$ 选一个存活节点执行事件，其余存活节点不执行事件且不扣维持代价，但成功连接的目标节点按定义 19 接收收入；新节点出生步不执行事件；删点规则按 R1 删除前向子树并注销当前历史剩余余额项 $W_\tau$。分配—乘积传递规则 R2 给出成功主动边相对事件前可动用余额的传递因子 $r_e=E_e/\widetilde R_i^{(\tau,-)}$、留存份额、路径乘积与有向闭路和乐 $\Omega_C$ 的完整乘积传递机制，并以 $Y_j=Y_i r_{ij}$ 为乘性对齐条件；质数频率值形式谱权 $W_p(s)=cp^{-s}$ 属复谱权读法，不由 R2 逐边实数校准产生；R2 是差异动力学扩大化—平均化之间的完整动力学机制，并作为有限图闭路和乐的乘积根据，不改变定义 12、16、19 的支付与账目，主链现有的回边代价单调性、共享核守恒与环秩归属不依赖 R2。纯质数幂槽位完备与按槽位计权仅为待推判据，不再作为已给零点对应机制；质数幂生成的主候选为质数节点量子-声子化（条件性结构对应，紧致回路、归一化、选择定则与记忆核接口未证，归临-26）。给定 $\mu$ 与 $\kappa_\mathrm{sch}$ 后，局部转移核与有限步路径概率唯一（命题 11）；$\mu$、$\kappa_\mathrm{sch}$ 的具体形式与 R2 的具体解析形式、逐边校准仍属待推项。
- **账目与结构**：五通道零和流量、收支张量、平衡张量、回边代价单调性、共享核守恒与扩大化事件归属给出可检验的代数恒等式；含删点时总账加入注销项 $W_\tau$。利润率历史差异全对族 $\mathsf H^{(\pi)}$ 与记忆核因果谱表示候选见 §7.4。
- **机制与元对象**：五步差异动力学链是一般动力学规律；差异化对象、扩大化对象、系统与形式已指定，系统状态、具体形式实现、数值参数与初态不属于差异动力学；乘积传递与闭环和乐属于完整动力学机制，纯质数幂槽位完备与槽位权重为待推判据；质数节点量子-声子化为质数幂生成的主候选机制（条件性结构对应，动力学未证，归临-26）。
- **待推项**：核心数值参数为 $\sigma,s_E,\varepsilon,\lambda$（在幂律谱分布假设下；若取无参数固定谱分布，则只余 $\varepsilon,\lambda$；正整数频率自动满足下界 $f_0=1$，不列为独立参数）；调度核 $\kappa_\mathrm{sch}$、目标选择核 $\mu$、共享平均化核的具体谱测度与参数、分配—乘积传递规则 R2 的具体解析形式与校准、严格无界算符实现、全图危机化、$A_4$ 骨架与正四单纯形度量、质子尺度结论保留为待推项、待证命题或附录 A 的隔离内容；主文仅保留五通道账目代数与 $C_4$、$\Theta$、$\mathcal Q$ 的代数恒等式。
- **外部前提与对照**：显式公式、零点谱与 RH/GRH 只按外部解析结果标注，不作为本模型内部结论或相变条件；算术张量几何等外部定理只作对照，不作 CQM 内部已证结论。

因此，该对象可以作为节点弦模型参数化规则系统的统一表述；在 H1–H4 与 R1 下，给定初态、谱分布（及其形状参数，若有）、$\varepsilon,\lambda$、目标核 $\mu$ 与调度核 $\kappa_\mathrm{sch}$ 后，局部转移核与有限步全局路径测度唯一（命题 11）；R2 给出成功主动边传递因子、留存份额、路径乘积与有向闭路和乐的完整乘积传递机制；主链代数恒等式已证，待推项与缺口明确隔离。不能在现有状态下宣称仅凭谱分布与数值参数已选出唯一物理过程，也不能宣称所有物理结论已获证明。所有缺口与待推结论须与定义、恒等式一并保留。

## 附录 A 待推项、频率像边界与外部对接

本附录中的规则陈述只展开主文已给规则；不新增已给机制。其余内容为待推项、外部对照或边界说明，不进入主链的演绎；除非另行说明，各节的额外前提均独立成立，不作为主规则或已证物理结论。

### A.1 待推：$K_5$ 预骨架与 $A_4$ 骨架

若另行强制：已有最大频率为 $M$，频率谱恰为 $\{1,\dots,M\}$，每个新节点随后经独立连接操作且每次均成功，按严格容纳 $k>F_t$ 无筛选地连到全部可接旧节点，每次取最小可容纳新节点 $F_\mathrm{new}=M+1$，每次增殖可行（$1\le k\le K_i$ 恒成立），则得到条件序列：

| 步 | 原有频率 | 新节点 $F_\mathrm{new}$ | 所需 $F_\mathrm{fl}$ | 图 |
|:---:|:---|:---:|:---:|:---|
| 1 | $\{1\}$ | $2$ | $3$ | $K_2$ |
| 2 | $\{1,2\}$ | $3$ | $4$ | $K_3$ |
| 3 | $\{1,2,3\}$ | $4$ | $5$ | $K_4$ |
| 4 | $\{1,2,3,4\}$ | $5$ | $6$ | $K_5$ |

$K_5$ 有 $V=5$、$N_e=10$，满足 $\binom V2=2V$（即 $V=5$），并满足偶度、顶点传递与完备性，故组合骨架是 $A_4$。该序列依赖多项额外强制条件，不是完整差异动力学的相变输出，不能将其视为已证的 $A_4$ 相变。

$K_5$ 只是组合骨架；五个节点的代价 $E_v=hF_v$ 在该序列中互不相等，不能直接把棱长读成代价长度像 $c/F_v$ 而得到正四单纯形。正四单纯形度量必须由差异动力学相变连同五顶点骨架一起推出；当前未给出，不能用额外等权内积或复合代价映射代替这一推导。质量半径不能用 $\sqrt{2/5}$ 作为表面几何因子代替完整节点质量密度的二阶矩。

### A.2 纯质数幂槽位完备、$\psi(x)$ 与 $\zeta(s)$ 的边界

**主次关系（固定口径）**：本附录以阈值内纯质数幂槽位占据完备 $\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)$ 与按不同槽位 $(p,k)$ 计权一次 $\ln p$、得到 $\psi_F(X)=\psi(X)$ 为主判据；$\zeta(s)$ 的 Dirichlet 级数／Euler 乘积只在另行假设全局频率值支撑与常数权重时作次级结构对照；Riemann–von Mangoldt 显式公式右端与零点谱为外部解析边界，不是 $\psi$ 的定义，也不是使用 $\psi$ 或相变的前置条件。在此口径下，$\psi$ 是节点弦主线的时间域／动力学读出核心，全局振荡、记忆核、相变、耦合常数与相变量子接口围绕槽位占据演化与 $\psi$ 展开；记忆核 $K(t)=e^{-t/2}(\psi(e^t)-e^t)$ 为候选记忆侧读出，显式公式零点谱只是其外部谱表示；相变、耦合常数与 $☯$ 接口的证明状态按原文保留，不因此升格为已证。

由定义 11 与频率值谱附则，对节点集 $V$ 记频率值支撑与频率占据数
$$
\operatorname{Spec}_F(V):=\{F_v:v\in V\},\qquad
m_n:=\#\{v\in V:F_v=n\},
$$
并按不同频率值计有效谱权（同一频率的多个节点视为微观简并，只计一次）：
$$
Z_F(s):=\sum_{n\in\operatorname{Spec}_F(V)}W_n(s)
=c\sum_{n\ge1}\mathbf 1_{\{m_n\ge1\}}\,n^{-s},
\qquad W_n(s)=cn^{-s}.
$$

**本模型主线只到使用 $\psi(x)$ 的槽位判据。** 记阈值内纯质数幂槽位集合与已占据槽位集合为
$$
\mathcal P_{\mathrm{pow},X}:=\{(p,k):p\in\mathbb P,\ k\in\mathbb N^+,\ p^k\le X\},
\qquad
\mathcal O_{\mathrm{pow}}(t):=\{(F_v,k_v):v\in V(t),\ F_v\in\mathbb P\}.
$$
记录 $p^k$ 表示频率为质数 $p$ 的节点弦占据第 $k$ 个位置标记的槽位 $(p,k)$，不是节点频率值 $p^k$；频率像 $D=\operatorname{Spec}_F(V)$ 只记录不同频率值，同一质数频率的多个槽位在 $D$ 中只投影为一个 $p$，所以槽位完备不能仅由 $D$ 判定。阈值内已占槽位记为 $\mathcal O_{\mathrm{pow},X}(t):=\mathcal O_{\mathrm{pow}}(t)\cap\mathcal P_{\mathrm{pow},X}$，定义
$$
\psi_F(X):=\sum_{(p,k)\in\mathcal O_{\mathrm{pow},X}(t)}\ln p.
$$
若 $\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)$（每个阈值内纯质数幂槽位均被占据，同一槽位只计一次 $\ln p$，不同槽位 $(p,k)$ 分别计 $\ln p$），则
$$
\psi_F(X)=\sum_{p^k\le X}\ln p=\psi(X),
\qquad
\psi_0(X)=\sum_{n\le X}\Lambda(n),
\qquad
\psi(X):=\psi_0(X).
$$
这里 $\psi_0$ 是标准右连续 Chebyshev 函数，工作用函数 $\psi$ 按 $\psi(X):=\psi_0(X)$ 定义，对应包含末端质数幂的完整权重情形。
这是阈值上的左端算术函数等式，不需要 $\operatorname{Spec}_F(V)=\mathbb Z_{>0}$、Euler 乘积、解析延拓、函数方程或零点谱。按《CQM_探索_节点弦_切比雪夫-黎曼显式公式ψ的物理意义与质量假设核心研究（探索推导）》的槽位计权工作定义，每槽位贡献 $\ln(F_p/F_{\mathrm{unit}})=\ln p$，其中 $F_p=pF_{\mathrm{unit}}$、$p$ 为选定频率单位 $F_{\mathrm{unit}}$ 后的无量纲频率本征值；$\psi_F(X)=\sum\ln(F_p/F_{\mathrm{unit}})$ 是纯完备质数幂槽位代表频率的对数权重和，无量纲，不是总频率和，也不是带量纲绝对能量。$\exp(\psi_F(X))=\prod(F_p/F_{\mathrm{unit}})=\operatorname{lcm}(1,\ldots,\lfloor X\rfloor)$ 只是无量纲频率比乘积。非质数幂对应多频组合，其相对对数修正记 $\Delta_{\mathrm{comp}}$，当前未由动力学给出；上述定义是探索口径，不升格为定理，槽位标记与生成归 `临-26`。

**质数幂生成的候选机制（条件性、未闭合）**：节点弦本来就是离散的，离散是其本征底空间，不是原子化产生的结果。原子化是局部关系／连接减少、结构简化、节点趋于孤立，仍保留残余局部关系；最极端为节点与任何其他节点均无连接（局部连接图边集为空、度数为零），节点只剩内禀属性，此时若其余属性全同才得到完整 $S_n$ 与占据数描述，一般原子化不能直接假定完整 $S_n$。原子化不是⑤内独立公设，其趋势须由②扩大化达到极限、③平均化占优、④危机化及连接衰退／删边律推出；当前②扩大化的新核动力学生成与 W20 规则值未闭合，故只能列条件性引理，不能宣布已推出原子化，归临-26。生成链为离散→原子化→配对→非平凡质数化→质数节点量子-声子化→质数幂→$\psi+\zeta$（$\zeta$ 为次级全局结构对照）→显式公式（外部解析边界）。非平凡质数化由乘积合成 $\otimes$ 构造不可约原子并唯一分解到质数生成元；质数化后按质数节点量子-声子化生成 $p^k$：自由交换幺半群 $M\cong\bigoplus_p\mathbb N e_p$ 在完全孤立极限（或相应粗粒化）后由占据数 $(k_p)$ 标记，线性化为对称代数／玻色型 Fock 空间 $S(\bigoplus_p\mathbb C e_p)$，$\hat a_p^\dagger|k_p\rangle=\sqrt{k_p+1}|k_p+1\rangle$、$\hat N_p=\hat a_p^\dagger\hat a_p$、$\hat F=\exp(\sum_p\hat N_p\ln p)=\prod_p p^{\hat N_p}$，单模占据数 $k_p$ 的算术记录为 $p^{k_p}$（表示频率为 $p$ 的节点弦占据第 $k_p$ 个槽位，不表示物理频率值变成 $p^{k_p}$）；加性变量是 $u=\ln f$，不是 $kp$；费米型只允许 $k_p\in\{0,1\}$，不能产生高槽位记录。动力学候选为闭环相位单值性 $\theta_p\sim\theta_p+2\pi$、$\hat N_p=-i\partial_{\theta_p}$、候选条件 $\frac1{2\pi}\oint_{\mathcal C_p}p_u\,du=k_p$（$p_u=v_\tau/☯$，$u=\ln f$ 与既有 $u=\ln r$ 须先对齐），质数化给步长 $\ln p$，$\hat a_p^\dagger=e^{i\theta_p}\sqrt{\hat N_p+1}$；记忆核只负责延迟权重、相位偏移与扇区选择，不产生整数谱。形式上相当于玻色型声子（质数声子／算术声子类比），未证与晶格或材料声子同一；紧致回路、步长来源、归一化、选择定则与记忆核接口未证，归临-26。同一质数模式的重复同源累积在 Fock 对应下可读作声子占据数激发（单模槽位记录 $p^{k_p}$、多模 $\prod_p p^{k_p}$），仅是结构对应，不是已证的增殖动力学机制，仍归临-26。候选补位与分解配对只补质数生成元，不代替质数节点量子-声子化生成槽位记录 $p^k$；Goldbach 仅外部假设；均不当作已证。

**$\zeta$ 的 Dirichlet 级数读法（可选全局对照）。** 若另行假设全局频率值支撑覆盖全部正整数且权重为 $c$，即
$$
\operatorname{Spec}_F(V)=\mathbb Z_{>0},\qquad w_n=c,
$$
则
$$
Z_F(s)=c\sum_{n\ge1}n^{-s}=c\,\zeta(s),
\qquad \operatorname{Re}s>1,
$$
并可用唯一分解写成 Euler 乘积
$$
\sum_{n\ge1}n^{-s}=\prod_p(1-p^{-s})^{-1}.
$$
这里的 $r_p:=p^{-s}$ 只是复谱权读法的形式记号，不是主规则实数传递因子 $r_e=E_e/\widetilde R_i^{(\tau,-)}\in(0,1]$ 的直接等式。频率值支撑是否覆盖全部正整数、权重是否为常数、全局解析对接如何建立，均属待推或外部对照，不由 R2 给出。

**频率值权重恒等式与局域因子（可选对照）。** 若使用素因子分解 $n=\prod_p p^{k_p(n)}$，复谱权可写成

$$
W_n(s)=c\prod_p(p^{-s})^{k_p(n)},
\qquad
W_{n_1n_2}(s)=\frac{W_{n_1}(s)W_{n_2}(s)}{c}.
$$

对单一素因子 $p$，单条路径只给一个 $p^{-s}$ 因子；$(1-p^{-s})^{-1}$ 需要同一素数频率的 $k\ge0$ 次重复求和：

$$
\sum_{k\ge0}(p^{-s})^k=\bigl(1-p^{-s}\bigr)^{-1},
\qquad
\prod_p\bigl(1-p^{-s}\bigr)^{-1}=\zeta(s)\quad(\operatorname{Re}s>1).
$$

这里同样要求全局频率值支撑覆盖全部正整数且按不同频率值计权；按节点重数求和只给加权和，不自动给出按频率值计权的 $Z_F$。复谱权读法下的素数频率值形式权 $W_p(s)=cp^{-s}$ 与主规则实数传递因子 $r_e\in(0,1]$ 不是同一对象，R2 只在有限图闭路和乐层承担乘积根据。

**显式公式的边界（外部解析数论）。** 经典恒等式

$$
-\frac{\zeta'}{\zeta}(s)=\sum_{n\ge1}\Lambda(n)n^{-s}
$$

及 Riemann–von Mangoldt 显式公式属于外部解析数论。对 $x>1$，

$$
\psi_0^{\mathrm{mid}}(x)
=x-\sum_{\rho}\frac{x^\rho}{\rho}
-\ln 2\pi-\frac12\ln(1-x^{-2}),
$$

其中 $\psi_0^{\mathrm{mid}}(x)=\tfrac12(\psi(x+0)+\psi(x-0))$ 为显式公式的跳跃点半和约定（区别于标准右连续 $\psi_0$），零点求和按 $|\operatorname{Im}\rho|$ 截断后取极限。利用函数方程 $\xi(s)=\xi(1-s)$ 的零点配对 $\rho\leftrightarrow1-\rho$，每一对零点项的分母为 $\rho(1-\rho)$；在临界线配对 $\rho=\tfrac12+i\gamma$（$\gamma>0$）下，$\rho(1-\rho)=\tfrac14+\gamma^2$，共轭对给出 Re 展开

$$
\psi_0^{\mathrm{mid}}(x)
=x-2\sqrt{x}\sum_{\gamma>0}
\frac{\tfrac12\cos(\gamma\ln x)+\gamma\sin(\gamma\ln x)}
{\tfrac14+\gamma^2}
-\ln 2\pi-\frac12\ln(1-x^{-2}).
$$

该分母的倒数和构成相变量子 $☯$ 的谱表示：

$$
☯=\frac{\xi'(1)}{\xi(1)}
=\sum_{\rho}\frac{1}{1-\rho}
=\sum_{\text{pairs}}\frac{1}{\rho(1-\rho)}
=\sum_{\gamma>0}\frac{1}{\tfrac14+\gamma^2},
$$

其与耦合常数—固有时流速不对易关系 $[\hat u,\hat v_\tau]=i☯$ 的同源联系见 `CQM_探索_节点弦_群论分析.md` §3.8。若在外部采用临界线前提，则有经典条件误差界 $\psi(x)=x+O(x^{1/2}\log^2 x)$ 与 $\pi(x)=\operatorname{Li}(x)+O(x^{1/2}\log x)$；RH/GRH 不是本文的推导结论，也不构成 $\psi_F(X)=\psi(X)$ 或相变的条件。

显式公式是 $\psi$ 的零点谱展开，不是 $\psi$ 的定义。节点弦不把显式公式右端的零点谱、逐项谱权或相关算符作为本文结论，也不把它们作为动态生成 $\psi$ 的必要前提。零点谱、$☯$ 的显式公式求和表示与算符谱位接口只作为独立外部解析接口记载；不据此把零点谱、逐项谱权或相关算符写入本文主线，也不改变相变量子与耦合常数接口的证明状态。

### A.3 外部对照：与算术张量几何的对接层级

节点弦的五通道配对代数可与外部算术张量几何作分层对照，但不得把外部定理直接当作节点弦动力学结论。按对接颗粒度分为：

| 层级 | 内容 | 当前状态 |
|:---|:---|:---|
| G0 | 仅数学方向与结构类比 | 有对照，无定理映射 |
| G1 | 五通道配对代数、$A_4$ 根与 $C_4$ | 定义与恒等式已立 |
| G2 | 零和约束的有限商码张量、五站点共享标签 | 编码与共享标签待推 |
| G3 | 单步动力学与分支 | 未满足：根步为仿射平移，增殖改变站点数，子概率未编码为可读标签直和块 |
| G4 | 两误差下界、矩阵乘积界 | 仅张量幂族或电路条件成立时可用，未证适用于节点弦 |
| G5 | 数域算术转移 | 需数域、多嵌入、整除与多项式证书；与零点或 Langlands 对应未建立 |

节点的 $E_i=hF_i$ 与算术张量几何中的价格（price）是否同一量、代价零点是否推出 $A_4$ 根超平面、$A_4$ 骨架是否经连续极限推出时空或引力，均未证明。本文只保留五通道配对代数恒等式与分层对照，不跨层宣称物理结论。

### A.4 待推：尺度标定与质子检验

$\hbar$ 与 $c$ 只能联系能量—时间、长度—频率的量纲，不能单独确定频率和长度的 SI 单位。因此，若要与质子尺度比较，只能用质子质量标定频率单位：

$$
F_p=\frac{m_pc^2}{h},
\qquad
\ell_p=\frac{c}{F_p}=\frac{h}{m_pc}.
$$

由节点弦频率到物理长度的转换须依赖这一外部标定。质子质量半径应由完整节点骨架内所有节点的频率、位置和权重给出：

$$
R_\mathrm{mass}^2
=\frac{\sum_iM_i|\mathbf x_i-\bar{\mathbf x}|^2}
{\sum_iM_i},
\qquad
M_i=\frac{hF_i}{c^2},
$$

其中 $A_4$ 五顶点只是骨架，不能代替全体节点质量密度。将 $A_4$ 外接球半径

$$
R_c=\sqrt{\frac25}\,a
$$

直接当作质量半径，只是把五顶点当作全部质量的表面几何读法；它不满足全节点质量半径口径，也不能用于检验电荷半径或磁矩。当前模型未出现电荷与磁矩自由度，质子检验的核心只能是质量与半径；而完整骨架的总频率、棱长映射与质量分布均未由模型第一性给出，故质子尺度尚未闭合。$\sqrt{2/5}$ 外接球因子与质子电荷半径的数值接近只能记为数值巧合候选，不能当作已通过检验。

## 参考文献

1. W. Heisenberg, *Über den anschaulichen Inhalt der quantentheoretischen Kinematik und Mechanik*, Z. Phys. **43** (1927), 172–198, DOI: 10.1007/BF01397280.
2. E. H. Kennard, *Zur Quantenmechanik einfacher Bewegungstypen*, Z. Phys. **44** (1927), 326–352, DOI: 10.1007/BF01391200.
3. H. P. Robertson, *The Uncertainty Principle*, Phys. Rev. **34** (1929), 163–164, DOI: 10.1103/PhysRev.34.163.
4. B. Riemann, *Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse*, Monatsber. Königl. Preuß. Akad. Wiss. Berlin (1859), 671–680.
5. H. von Mangoldt, *Zu Riemann's Abhandlung „Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse“*, J. Reine Angew. Math. **114** (1895), 255–305.
6. H. von Koch, *Sur la distribution des nombres premiers*, Acta Math. **24** (1901), 159–182, DOI: 10.1007/BF02403071.
7. A. Weil, *Sur les formules explicites de la théorie des nombres premiers*, Comm. Sém. Math. Univ. Lund (1952), 252–265.
8. H. Iwaniec, E. Kowalski, *Analytic Number Theory*, AMS Colloquium Publications **53** (2004), Ch. 5.
9. E. Bonabeau, G. Theraulaz, J.-L. Deneubourg, *Quantitative study of the fixed threshold model for the regulation of division of labour in insect societies*, Proc. R. Soc. Lond. B **263** (1996), 1565–1569, DOI: 10.1098/rspb.1996.0229.
10. G. Theraulaz, E. Bonabeau, J.-L. Deneubourg, *Threshold reinforcement model of task allocation in social insects*, Proc. R. Soc. Lond. B **265** (1998), 327–332, DOI: 10.1098/rspb.1998.0299.
11. OpenAI, *Arithmetic tensor geometry*, 2026-12-11, GitHub: `https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf`（外部数学参照，未形式化验证部分不作为本文定理）.
12. OpenAI, *Euclidean geometry in the asymptotic spectrum of tensors*, 2026-11-24, GitHub: `https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf`（外部数学参照）.