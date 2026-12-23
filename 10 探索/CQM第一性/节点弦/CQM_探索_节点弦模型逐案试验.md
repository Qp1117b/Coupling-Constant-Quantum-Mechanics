# 节点弦模型：统一推导流程与逐案试验

节点弦模型从原初节点出发，采用统一的推导流程、概念口径与概率分布次序；微观事件假设取核心方案：产出、增殖、连接三个原子操作互斥，同一次事件只走一种。

逐层账目采用五通道 $(产,持,收,支,余)$ 的 4+1 分解：完整节点保留五通道零和账目；单层平衡余量由同层四个活性通道决定，而历史—积累—剩余总量及多步路径不能由当前四维活性向量给出。若已知每层四个活性通道的完整演化，逐层余量与累计前缀可由平衡式和历史求和推出，因此它们不是独立于完整活性史的额外动力学自由度；但在增广状态中必须保留历史—积累—剩余/非马尔可夫记忆核扇区。标准张量结构作用于四维活性部分 $(产,-持,收,-支)$，历史扇区不占标准张量腿。$N$ 阶四维张量是节点完整多体因果供需结构在活性通道上的展开；$N=1$ 给出逐层标量账目所需的活性四维向量，$N=2$ 给出 $4\times4$ 矩阵候选载体。

**框架边界（不预设几何空间）** 节点弦框架不预设内部或外部几何空间：因果边不带角度型方向，也没有坐标、模长、内积或联络；边数据只包含有向性、主动/被动正负角色、支付代价与重数。文中涉及内部坐标 $x$、边向量 $\vec\ell$、模长、联络、按 $\vec\ell$ 求和的闭环条件、区域边界形状及空间质量密度的表达式，均属依赖几何前提的探索性试算记号，不作为框架的定义、前提或结论；坐标、距离与空间几何只能由因果序与五通道账目在差异动力学中导出，该导出尚未给出。

## 前置说明：研究定位与关键判据

节点弦是最基础的环节，也是第一个有限本体；这一环节不解决，后面的单形、时空、重子与宏观结构几乎无法展开。

- **演化顺序**：节点弦 → 单形（原初子）→ 时空 → 前重子 → 重子 → 元素 → 分子 → 凝聚态 → 超导。
- **核心判据（质子质量半径）**：理论应能推出质子质量半径。由于整个单形谱是概率分布，$A_4$ 只是其中一种实现，目前没有证据表明它必然出现。判据的合规路径是：先用 $F_p=m_pc^2/h$ 得到频率的 SI 标定，再由 $\ell_p=c/F_p=h/(m_pc)$ 得到长度单位；大量节点弦构成的 $A_4$ 骨架的频率可由模型第一性算出，再用固有代价 $E=hF$ 与长度像 $L=hc/P$、$c/F$ 换算出长度与质量半径。必要前提是：**$A_4$ 实现路径不唯一，但实现结果唯一**。
- **欠账口径**：当前采用不透支的支付门槛，所有前向支付与连接支付都以事件前可动用余额为界；欠账口径及其上限、清偿期限与违约处理属于未闭合扩展。
- **边界的来源**：概率分布以时间与因果序/账目状态为参数；空间结构若出现，只能由序与账目在差异动力学中导出，不能预设为输入。增殖率为 $0$ 的区域或节点自然构成边界；这要求增殖率分布求导后出现能够构成边界的零点，从而给出边界形状。
- **寻找边界的两种路线**：① 求导等于 $0$ 的区域或节点由局部演化逐步积累得到；② 由全局函数同时给出所有边界区域或节点，后者可能在质数振荡／黎曼猜想框架下成立。
- **质子内部与夸克**：质子内部存在夸克海；夸克是正四单纯形内部节点弦的进一步分化。$SU(5)$ 先分化出 $U(1)$，然后是 $SU(2)$，最后才是 $SU(3)$；夸克海中的涨落由节点弦构成的夸克承担。
- **中子寿命与次序**：中子寿命有限，源于缺陷导致的内部收支概率分布不平衡；中子要等到时空出现后的三重相变阶段处理，而质子的相关属性应更靠前。

---

## 0. 基本量、五通道账目与 4+1 分解

### 0.1 原初节点与基本量

原初节点取

$$
F_{\rm root}=1,\qquad \tau_{\rm root}=1,\qquad E_{\rm root}=h .
$$

对任意节点 $i$，定义：

- 固有频率 $F_i\in\mathbb Z_{>0}$：节点的身份本征值，出生后固定；原初节点 $F_{\rm root}=1$。
- 固有时 $\tau_i=1/F_i$：节点自身的时间步长；出生后固定。
- 代价读数 $E_i=hF_i$（能量刻度）：节点的维持与供给支付额；与固有频率同向对应（频率越高代价越大）。
- 存在论距离：由出生时的固有频率与固有时共同确定，不随单次涨落改变。
- 涨落频率 $F_{\rm fl}^{(i)}=f\in\mathbb Z_{>0}$：节点本次涨落的频率本征值。
- 产出本征值 $P_i$（产出操作读取 $\operatorname{Spec}(E)$ 的谱值；长度像 $L_i=hc/P_i$ 由固定系数直接算出，不独立成谱；产出段 $f\le F_i$ 读 $P_i$，下标只标节点，不由 $F_i$ 计算；与代价 $E_i$ 是否同值未定）：节点在该层得到的产出；增殖段取频率谱 $\rho_i(f)$ 的谱值 $f=F_{\rm fl}^{(i)}$，再由谱值换算偏离 $k=f-F_i$（$k$ 本身不是谱值），不写产出。
- 初始配额 $R_i^{\rm in}$：原初节点 $R_{\rm root}^{\rm in}=h$；非根节点 $R_j^{\rm in}=0$，其出生层前向供给记收入 $I_j^{(\tau_j)}=E_j$ 与层余量 $R_j^{(\tau_j)}=E_j$，不另设初始配额。
- 可动用余额 $\widetilde R_i:=R_i^{(-)}-E_i$（事件前历史剩余先扣本步必付的维持代价；首事件前根节点 $R_{\rm root}^{(-)}=h=E_{\rm root}$、非根节点 $R_j^{(-)}=E_j$，故均为 $\widetilde R_i=0$）。
- 增殖上界 $K_i=\lfloor(\widetilde R_i)_+/h\rfloor$（$\widetilde R_i<h$ 时 $K_i=0$；连接可支付条件不进上界，由连接操作判定）：增殖成功当且仅当 $1\le k\le K_i$；$k>K_i$ 为增殖失败结果。

频率代表身份，固有时与代价由身份决定；单次涨落只改变因果边的实现，不改变节点已有的固有频率与固有时。否则有限本体在与自身涨落的比较中就会改动自身同一性。

### 0.2 五通道流量与四维活性坐标

五通道按固定顺序排列为

$$
(产,持,收,支,余).
$$

对事件层 $n\ge1$，记单层带符号五通道流量为

$$
x_i^{(n)}
=(P_i^{(n)},-m_i,I_i^{(n)},-O_i^{(n)},-R_i^{(n)})^{\top}\in H
:=\left\{x\in\mathbb R^5:\mathbf 1_5^{\top}x=0\right\},
$$

其零和条件就是事件层余额恒等式

$$
P_i^{(n)}+I_i^{(n)}=m_i+O_i^{(n)}+R_i^{(n)},
$$

亦即事件层余量为

$$
R_i^{(n)}=P_i^{(n)}-m_i+I_i^{(n)}-O_i^{(n)}.
$$

初始层 $n=0$ 单独记：$R_{\rm root}^{(0)}:=0$，初始配额 $R_{\rm root}^{\rm in}=h$ 不计入层余量；$u_{\rm root}^{(0)}=h\hat e_{\rm 收}$、$x_{\rm root}^{(0)}=h(e_{\rm 收}-e_{\rm 余})$ 作为初始存在记法，初始层不执行事件、不扣维持代价。非根节点不设初始层，其出生层 $\tau_j$ 记 $I_j^{(\tau_j)}=E_j$、$R_j^{(\tau_j)}=E_j$，满足出生层五通道零和 $0=I_j^{(\tau_j)}+R_j^{(\tau_j)}-E_j$（即 $P_j=O_j=m_j=0$、$I_j^{(\tau_j)}=R_j^{(\tau_j)}=E_j$）；首次事件前可动用余额 $\widetilde R_i=0$。

把前四个活性通道写成四维活性向量

$$
u_i^{(n)}=(P_i^{(n)},-m_i,I_i^{(n)},-O_i^{(n)})^{\top}\in\mathbb R^4,
$$

则第 $n$ 层的平衡余量由同层活性部分的带符号和读出：

$$
R_i^{(n)}=\mathbf 1_4^{\top}u_i^{(n)}
=P_i^{(n)}-m_i+I_i^{(n)}-O_i^{(n)}.
$$

这里必须区分两个对象：

- $R_i^{(n)}$ 是**单层平衡余量**，由同层四个活性通道的平衡关系决定，只是“余”通道在该层的增量；
- “余”作为历史—积累—剩余总量是初始层与各事件层的跨层累计
  $$
  R_i^{(≤n)}:=R_i^{\rm in}+\sum_{k=1}^{n}R_i^{(k)},
  \qquad
  R_i:=R_i^{\rm in}+\sum_{k\ge1}R_i^{(k)},
  \qquad
  R_i^{(-)}:=R_i^{(≤n-1)}
  $$
  （$n\ge1$；根初始层取 $R_{\rm root}^{\rm in}=R_{\rm root}^{(0)}=E_{\rm root}$）。
  它不能由当前层四维活性向量 $u_i^{(n)}$ 单独重构，必须由保存各层流量序列的历史场
  $$
  \mathcal H_i^{(n)}:=(u_i^{(0)},u_i^{(1)},\ldots,u_i^{(n)})
  $$
  或等价的多层张量历史给出；$R_i^{(≤n)}$ 只是该历史场的标量前缀读出。

五维零和坐标与四维活性坐标之间的逐层嵌入、投影为

$$
\iota(u)=(u_1,u_2,u_3,u_4,-u_1-u_2-u_3-u_4)^{\top}\in H,
\qquad
\pi(v)=(v_1,v_2,v_3,v_4)^{\top}.
$$

于是

$$
x_i^{(n)}=\iota(u_i^{(n)}),
\qquad
\pi\circ\iota=\mathrm{id}_{\mathbb R^4},
\qquad
\iota\circ\pi=\mathrm{id}_H.
$$

若把某一层的全部节点并列为矩阵，设 $U^{(n)}$ 的第 $i$ 列为 $u_i^{(n)}$，则

$$
X^{(n)}=M_{\rm emb}U^{(n)},\qquad
M_{\rm emb}:=
\begin{pmatrix}
I_4\\[2pt]
-\mathbf 1_4^{\top}
\end{pmatrix}\in\mathbb R^{5\times4}.
$$

第五行的**单层余量** $R_i^{(n)}$ 不是独立的第五个标准张量指标，而是前四行同层活性部分的带符号和；**历史累积余量** $R_i^{(≤n)}$ 与完整多步历史不能由当前四维活性向量给出，而由历史—积累—剩余/记忆核扇区 $\mathcal H_i$ 承载。给定完整逐层四通道演化时，$R_i^{(≤n)}$ 可由逐层求和推出，故它不是独立于活性历史的额外自由度；但在当前层状态的马尔可夫描述中必须另存历史扇区。4+1 分解中的“1”指这个历史记忆/增广扇区，不是指单层余量这一个已由四通道决定的标量，也不是新的独立动力学变量。

“持”通道的流量大小记 $m_i\equiv E_i=hF_i$（即节点的维持代价），并带固有频率本征值 $F_i$。频率不是新的第五个数值通道，而是挂在持通道纤维上的身份量；维持代价每个事件步必付、与通道无关，不是自由量，恒等于节点固有代价

$$
E_i=hF_i.
$$

维持代价 $E_i$ 不是可自由下调的量：若 $E_i$ 可自由下调，"每个事件步必付维持代价"就不成立，剩余与利润率也会多出一条不存在的调节自由度。

单层账目中的活性向量允许余量 $R_i^{(n)}\in\mathbb R$ 带符号：当 $R_i^{(n)}\ge0$ 时该层同时是一个五通道非负账目；当 $R_i^{(n)}<0$ 时表示本层赤字，由历史前缀 $R_i^{(≤n-1)}$ 覆盖，不能把本层赤字误写成非负余量，也不能把单层赤字当成历史总余量。

### 0.3 单事件根步与账目更新

按通道顺序 $(产,持,收,支)$ 取活性坐标标准基 $\hat e_{\rm 产},\hat e_{\rm 持},\hat e_{\rm 收},\hat e_{\rm 支}$，并取五通道标准基 $e_{\rm 产},e_{\rm 持},e_{\rm 收},e_{\rm 支},e_{\rm 余}$。若第 $n$ 层某事件使实际通道量增加 $\Delta>0$，则活性向量与五通道向量在本层的增量为

$$
u_i^{(n)\prime}=u_i^{(n)}+\sigma_a\Delta\,\hat e_a,
\qquad
x_i^{(n)\prime}=x_i^{(n)}+\sigma_a\Delta\,(e_a-e_{\rm 余}),
$$

其中

$$
\sigma_{\rm 产}=+1,\qquad
\sigma_{\rm 持}=-1,\qquad
\sigma_{\rm 收}=+1,\qquad
\sigma_{\rm 支}=-1.
$$

逐项展开为：

| 事件（改变量 $\Delta>0$） | 活性四维变化 $\Delta u_i^{(n)}$ | 五通道变化 $\Delta x_i^{(n)}$ |
|:---|:---|:---|
| 产出 $\Delta P$ | $+\Delta\hat e_{\rm 产}$ | $\Delta(e_{\rm 产}-e_{\rm 余})$ |
| 维持代价 $\Delta m$（$\equiv\Delta E$） | $-\Delta\hat e_{\rm 持}$ | $\Delta(e_{\rm 余}-e_{\rm 持})$ |
| 收入 $\Delta I$ | $+\Delta\hat e_{\rm 收}$ | $\Delta(e_{\rm 收}-e_{\rm 余})$ |
| 支出 $\Delta O$ | $-\Delta\hat e_{\rm 支}$ | $\Delta(e_{\rm 余}-e_{\rm 支})$ |

因此无论事件如何组合，更新后的单层五通道向量自动保持零和：

$$
\mathbf 1_5^{\top}x_i^{(n)\prime}=0,
$$

单层余量自动随活性变化给出

$$
R_i^{(n)\prime}=\mathbf 1_4^{\top}u_i^{(n)\prime},
\qquad
\Delta R_i^{(n)}=
\begin{cases}
+\Delta,& \text{产出或收入},\\
-\Delta,& \text{维持代价或支出}.
\end{cases}
$$

这里 $\Delta R_i^{(n)}$ 只是本层余量增量；历史总余量 $R_i^{(≤n)}=R_i^{\rm in}+\sum_{k=1}^n R_i^{(k)}$ 须由历史场与初始配额逐层累计，不能从当前层 $\Delta R_i^{(n)}$ 单独得到。

上述根步对应四个简单根方向：

$$
\alpha_1=e_{\rm 产}-e_{\rm 持},\quad
\alpha_2=e_{\rm 持}-e_{\rm 收},\quad
\alpha_3=e_{\rm 收}-e_{\rm 支},\quad
\alpha_4=e_{\rm 支}-e_{\rm 余}.
$$

产出 $\Delta P$ 沿 $\Delta(\alpha_1+\alpha_2+\alpha_3+\alpha_4)$ 移动；维持代价 $\Delta E$ 沿 $-\Delta(\alpha_2+\alpha_3+\alpha_4)$ 移动；收入 $\Delta I$ 沿 $\Delta(\alpha_3+\alpha_4)$ 移动；支出 $\Delta O$ 沿 $-\Delta\alpha_4$ 移动。活性向量 $u_i$ 与简单根坐标

$$
c_i=(P_i,\ P_i-m_i,\ P_i-m_i+I_i,\ P_i-m_i+I_i-O_i)
=(P_i,\ P_i-m_i,\ P_i-m_i+I_i,\ R_i)
$$

之间由前缀和矩阵连接：

$$
c_i=A u_i,\qquad
A=
\begin{pmatrix}
1&0&0&0\\
1&1&0&0\\
1&1&1&0\\
1&1&1&1
\end{pmatrix}.
$$

涉及 $A_4$ 嘉当矩阵与 Dynkin 标签的公式在简单根坐标 $c_i$ 中计算，不能把活性通道坐标 $u_i$ 直接当作简单根坐标。

### 0.4 $N$ 阶四维活性张量与多体事件

完整节点的未分解多体账目先写在五通道张量空间：

$$
\mathcal X_i^{(N;n)}\in(\mathbb R^5)^{\otimes N},
$$

其每条通道腿满足五通道零和约束。作 4+1 分解时，把“余”的历史—积累—剩余部分从标准张量腿中移出，留在历史—积累—剩余/记忆核扇区（不占标准张量腿）；各层活性四通道仍写成

$$
\mathcal S_i^{(N;n)}
\in(\mathbb R^4)^{\otimes N},
\qquad
\mathcal S_{i,a_1\cdots a_N}^{(N;n)}
\quad(a_r\in\{产,持,收,支\}).
$$

完整节点对象采用 4+1 分解：

$$
\mathcal S_i^{\rm tot}
=
\left(\mathcal S_i^{\rm active},\mathcal H_i\right),
$$

其中

$$
\mathcal S_i^{\rm active}
\in
\bigoplus_{N\ge1}\bigoplus_{n}
(\mathbb R^4)^{\otimes N},
$$

而历史扇区必须保留多步序列，不能退化成当前层的一个标量：

$$
\mathcal H_i^{(n)}
=
\left(
\mathcal S_i^{\rm active(0)},\mathcal S_i^{\rm active(1)},\ldots,\mathcal S_i^{\rm active(n)}
\right),
\qquad
R_i^{(≤n)}
=
\sum_{k=0}^{n}\mathbf 1_4^{\top}u_i^{(k)},
\qquad
R_i=\sum_{k\ge0}\mathbf 1_4^{\top}u_i^{(k)} .
$$

历史扇区还承载依赖整段路径的非马尔可夫记忆核。即使两个节点的当前活性向量 $u_i^{(n)}$ 相同，只要历史前缀 $R_i^{(≤n-1)}$ 或路径不同，其支付门槛、存活状态与后续演化就不同；因此多步历史不能由单层四维活性张量还原。给定逐层活性张量序列时，历史余量可由逐层平衡式读出；但在当前层状态的描述中必须由历史场 $\mathcal H_i$ 保存，它是历史增广/记忆变量，不是额外独立自由度。当前层的单层平衡余量 $R_i^{(n)}=\mathbf 1_4^{\top}u_i^{(n)}$ 只是同一层四通道的平衡读出。

$N=2$ 时张量分量与 $4\times4$ 矩阵

$$
\mathcal S_{i,ab}^{(2;n)}
$$

一一对应。该二阶四维张量是能动张量原型的候选载体，尚不是物理时空中的 $T_{\mu\nu}$；物理身份仍需涌现时空标架、洛伦兹号差、对称性与守恒方程。

逐层收支账目读取的是一阶活性部分：

$$
u_i^{(n)}:=\mathcal S_i^{(1;n)}
=(P_i^{(n)},-m_i,I_i^{(n)},-O_i^{(n)})^{\top}.
$$

更高阶 $N\ge2$ 的分量保留同一节点参与多条因果边时的多体关联；它们不代替一阶账目读出，除非另行规定明确的缩并映射。当前试验公式只显式使用一阶活性账目；完整 $N$ 阶事件核与一般缩并列为待推项。

对于二元转移事件 $i\to j$，在活性张量中记通道分辨的转移张量

$$
\Delta\mathcal T_{ij}
=C_{ij}\,e_{\rm 支}\otimes e_{\rm 收}
\in(\mathbb R^4)^{\otimes2}.
$$

其局部一阶读出为

$$
\Delta u_i=-C_{ij}\hat e_{\rm 支},
\qquad
\Delta u_j=+C_{ij}\hat e_{\rm 收},
$$

对应的五通道变化分别为

$$
\Delta x_i=C_{ij}(e_{\rm 余}-e_{\rm 支}),
\qquad
\Delta x_j=C_{ij}(e_{\rm 收}-e_{\rm 余}).
$$

这给出 $N=2$ 张量分量与逐节点收、支账目之间的关系：父节点的支出与新节点的收入是同一二元转移张量的两个局部边际，不能把因果边表与通道转移张量混为同一对象。

边一律相对节点命名：

- 主动边：节点发出、对该节点为支出（记负）的边；含前向边与主动回边。
- 被动边：节点接收、对该节点为收入（记正）的边。
- 闭环由主动边首尾相接的有向闭合路径构成；闭环反馈与和乐按 R2 的有向闭路乘积描述，不预设边向量和为零的几何条件。

主动边指向的既有节点称为被回节点。

## 1. 从原初节点出发的频率谱分布

节点 $i$ 的频率谱为

$$
\rho_i(f)=\Pr\left(F_{\rm fl}^{(i)}=f\right),\qquad \sum_{f=1}^{\infty}\rho_i(f)=1 .
$$

其中 $f$ 是涨落频率本征值 $F_{\rm fl}^{(i)}$，也就是频率谱的谱值，不是偏离值；相对固有频率的偏离（剩余）$k=f-F_i$ 是取到谱值后另行换算的差，只在增殖段 $f>F_i$ 定义，且只有增殖成功结果 $1\le k\le K_i$ 才把 $k$ 作为新节点固有频率 $F_j=k$。

一次事件先以总概率 $p_{\text{连}}$ 决定是否走连接操作；不走连接时（概率 $1-p_{\text{连}}$）才取频率谱的谱值 $f\sim\rho_i(f)$，按 $f$ 与固有频率 $F_i$、上界 $K_i$ 的关系分为三个谱段（产出段、增殖失败段、增殖成功段），其条件权重 $a_i,\varphi_i,b_i$ 满足 $a_i+\varphi_i+b_i=1$；这三个权重只是非连接分支的谱段条件权重，不属于增殖内部的结果划分。三种原子操作互斥且穷尽：产出、增殖、连接，故
$$
p_{\text{产}}=(1-p_{\text{连}})a_i,\qquad
p_{\text{增}}=(1-p_{\text{连}})(\varphi_i+b_i),\qquad
p_{\text{产}}+p_{\text{增}}+p_{\text{连}}=1 .
$$
增殖操作内部只有成功、失败两个结果，其子概率为
$$
p_{\text{增}}^{\text{成}}=(1-p_{\text{连}})b_i,\qquad
p_{\text{增}}^{\text{败}}=(1-p_{\text{连}})\varphi_i,\qquad
p_{\text{增}}^{\text{成}}+p_{\text{增}}^{\text{败}}=p_{\text{增}} .
$$
连接操作内部也只有成功、失败两个结果。记候选目标集 $\mathcal E_i^{\rm c}=\{t\ne i:E_t\le P_i\}$，余额可行目标集 $\mathcal E_i^\circ=\{t\in\mathcal E_i^{\rm c}:E_t\le\widetilde R_i\}$，目标选择核 $\mu_{i\to t}$ 定义在 $\mathcal E_i^{\rm c}$ 上（$\mathcal E_i^{\rm c}\ne\varnothing$ 时 $\sum_{t\in\mathcal E_i^{\rm c}}\mu_{i\to t}=1$），则给定连接操作时的成功条件概率为 $\chi_i=\sum_{t\in\mathcal E_i^\circ}\mu_{i\to t}$（$\mathcal E_i^{\rm c}=\varnothing$ 时 $\chi_i=0$），连接子概率为
$$
p_{\text{连}}^{\text{成}}=p_{\text{连}}\chi_i,\qquad
p_{\text{连}}^{\text{败}}=p_{\text{连}}(1-\chi_i),\qquad
p_{\text{连}}^{\text{成}}+p_{\text{连}}^{\text{败}}=p_{\text{连}} .
$$

连接操作不取频率谱值。选中 $t\in\mathcal E_i^\circ$ 时连接成功并支付 $E_t\le\widetilde R_i$；选中 $t\in\mathcal E_i^{\rm c}\setminus\mathcal E_i^\circ$（余额不足）或候选集为空时连接失败，只记维持代价并推进层号。$p_{\text{连}}$ 与 $\mu_{i\to t}$ 的具体形式未给（缺口 31）。非连接分支只取一个谱读数，连接操作不取谱读数。一步只支付一份维持代价，收款方只有自己、新节点、既有节点三种。三种操作概率按上式直接归一，失败结果保留为独立子概率：增殖成功段为空（$b_i=0$）时 $p_{\text{增}}^{\text{成}}=0$、$p_{\text{增}}^{\text{败}}=p_{\text{增}}$；无可支付目标（$\mathcal E_i^\circ=\varnothing$）时 $\chi_i=0$、$p_{\text{连}}^{\text{成}}=0$、$p_{\text{连}}^{\text{败}}=p_{\text{连}}$，连接失败只记维持代价并推进层号。无论走哪个通道，维持代价 $E_i$ 每个事件步必付（每次事件支付 $E_i$，见 §0.2）。增殖只判余额支付，连接可支付条件移到连接操作（§4），故增殖上界定义为

$$
\widetilde R_i:=R_i^{(-)}-E_i,\qquad
K_i:=\left\lfloor\frac{(\widetilde R_i)_+}{h}\right\rfloor\in\mathbb Z_{\ge0},
$$

其中 $R_i^{(-)}$ 为事件前持有历史剩余（逐层推进中等于 $R_i^{(\le n-1)}$），$\widetilde R_i$ 是扣去本步维持代价后的可动用余额；$\widetilde R_i<0$ 时按删点规则 R1 删点，$\widetilde R_i<h$ 时 $K_i=0$；连接可支付条件不进上界，由连接操作的成功条件判定（$t\in\mathcal E_i^\circ$）。

- 产出段（产出操作）：$1\le f\le F_i$，只读能量谱，
  $$
  P_i\in\operatorname{Spec}(E),\qquad L_i=\frac{hc}{P_i}\quad\text{（长度像；下标只标节点）},
  $$
  本层活性账目更新为
  $$
  u_i^{(n)\prime}=u_i^{(n)}-m_i\hat e_{\rm 持}+P_i\hat e_{\rm 产},
  \qquad
  R_i^{(n)\prime}=P_i-m_i+I_i^{(n)}-O_i^{(n)} .
  $$
  不改图，不产生新节点。维持代价每个事件步必付（每次事件支付 $E_i$），余量零点在 $P_i=E_i$（即 $P_i=hF_i$）；盈余按能量刻度判：$P_i>E_i$ 贡献正余量，$P_i<E_i$ 为负，须由历史剩余吸收（缺口 30）。

- 增殖失败结果（增殖失败段）：$k=f-F_i$ 满足 $k>K_i$（付不起 $E_j=hk$）。已取频率谱的谱值 $f$，未成功：不支付前向边、不改图、不改频率本征值、不改记产出；按层记维持代价（每次事件支付 $E_i$），本层活性账目更新为
  $$
  u_i^{(n)\prime}=u_i^{(n)}-m_i\hat e_{\rm 持},
  \qquad
  R_i^{(n)\prime}=-m_i+I_i^{(n)}-O_i^{(n)} .
  $$
  失败层推进层号并占去一次事件机会；不得在同一步重抽 $f$。

- 增殖成功结果（增殖成功段）：$1\le k\le K_i$，$k=f-F_i$，以 $k$ 作为新节点固有频率，
  $$
  F_j=k=F_{\rm fl}^{(i)}-F_i,\qquad E_j=hF_j=hk.
  $$
  上界 $K_i$ 已含余额支付门槛 $E_j=hk\le\widetilde R_i$（本步维持代价先扣），下界 $1$ 由正整数频率自动满足；连接可支付条件（$t\in\mathcal E_i^\circ$）由连接操作另行判定，不进增殖上界。达标后父节点支付
  $$
  u_i^{(n)\prime}=u_i^{(n)}-E_j\hat e_{\rm 支}-m_i\hat e_{\rm 持},
  \qquad
  R_i^{(n)\prime}=-E_j-m_i+I_i^{(n)}-O_i^{(n)},
  $$
  新节点同时收到被动边收入，其初始活性向量取
  $$
  u_j^{(0)}=E_j\hat e_{\rm 收},
  \qquad
  x_j^{(0)}=E_j(e_{\rm 收}-e_{\rm 余}).
  $$
  该收入计入新节点出生层：$I_j^{(\tau_j)}=E_j$、$R_j^{(\tau_j)}=E_j$，非根节点不另设初始配额（$R_j^{\rm in}=0$）；出生层不执行事件、不扣维持代价，故下一事件前历史剩余为 $E_j$，首个事件步支付维持 $E_j$ 后 $\widetilde R_j=0$。若 $j$ 的首个事件是产出且读得 $P_j$，该层后余额为 $P_j$（$E_j+(P_j-E_j)$）；此后若发生连接成功，按支出根步扣减并同样受历史前缀 $R_j^{(\le n)}\ge0$ 约束。新节点频率本征值 $F_j=k$ 挂在持通道纤维上，代价为 $E_j=hk$，能量谱值 $P_j$ 与长度像 $L_j=hc/P_j$（与 $E_j$ 是否同值未定）自出生固定；此后维持代价与连接支出继续按 §0.3 根步更新。

- 增殖失败不转产出：增殖失败结果已取频率谱的谱值 $f$（偏离 $k=f-F_i$），同一步内不再取能量谱读数，故 $\Delta P_i=0$；不得改记为产出操作，也不补记支出或收入。连接失败结果只记维持代价、不建回边、不支付 $E_{i\to t}$、不增收入，不并入增殖失败结果；其子概率为 $p_{\text{连}}^{\text{败}}$。原初节点 $F_{\rm root}=1$ 时，$f=1$ 属产出段、走产出操作，$f\ge2$ 属增殖段、走增殖操作；$f=2$ 给出 $k=1$、$F_j=1$，能否成功仍受上界 $K_i$ 约束。

**原初节点的增殖前置**【初态设定】：原初节点无来源前向边；其初始层取原初存在配额 $R_{\rm root}^{\rm in}=R_{\rm root}^{(0)}=E_{\rm root}=h$（设定），只够支付首个事件步的维持代价。初始无其他节点，故事件前余额 $R_{\rm root}^{(-)}=h$、可动用余额 $\widetilde R_{\rm root}=0$、$K_{\rm root}=0$：增殖无成功段，连接无候选目标，能带来正余额的只有产出操作；失败结果只扣维持代价归零、下一步按 R1 删点。取 $F_{\rm root}=1$，产出段只有 $f=1$，每次产出操作取能量谱值 $P_{\rm root}$（长度像 $L_{\rm root}=hc/P_{\rm root}$）；每层必付维持代价 $E_{\rm root}=h$，则产出层活性向量与层余量为

$$
u_{\rm root}^{(n)}
=(P_{\rm root},-E_{\rm root},0,0)^{\top},
\qquad
R_{\rm root}^{(n)}=P_{\rm root}-E_{\rm root}=P_{\rm root}-h,
$$

初始配额 $h$ 保留在累计余额中。$P_{\rm root}$ 的数值未由理论给定（缺口 30），故积累速率待定。由此得原初节点增殖的必要条件 $P_{\rm root}>h=E_{\rm root}$：$P_{\rm root}=h$ 时每层净额为零，余额停在初始配额 $h$，永不增殖；同值近似 $P_{\rm root}\simeq h$ 恰好落在这一退化情形。$P_{\rm root}>h$ 时每层积累 $P_{\rm root}-h$，经 $n$ 个产出层后余额为 $h+n(P_{\rm root}-h)$，达到 $R_{\rm root}^{(\le n)}\ge E_j+E_i=hk+h$（等价于 $\widetilde R_{\rm root}=R_{\rm root}^{(\le n)}-h\ge hk=E_j$）后才能完成相应增殖；$P_{\rm root}<h$ 时首层后余额 $P_{\rm root}<h$，下一事件前 $\widetilde R_{\rm root}<0$，按 R1 删点，整图进入空图吸收态。

成功增殖时，新节点的频率身份由出生剩余 $F_j=k=f-F_i$ 直接给出，不把整个涨落频率 $f$ 或 $f+F_i$ 当作新节点频率。

产出段只读能量谱，产出分布退化为该节点能量本征值上的点质量

$$
p^{\rm pro}_i(E)=(1-p_{\text{连}})a_i\,\delta_{E,\,P_i},\qquad L_i=\frac{hc}{P_i} .
$$

后节点固有频率的边际分布为

$$
\Pr\left(F_j=k\right)=(1-p_{\text{连}})\rho_i(F_i+k),\qquad 1\le k\le K_i;
$$

$k$ 在 $1\le k\le K_i$ 之外（即 $k>K_i$）落在增殖失败段。非连接分支谱段条件权重分别为

$$
a_i=\sum_{f=1}^{F_i}\rho_i(f),\qquad
b_i=\sum_{k=1}^{K_i}\rho_i(F_i+k),\qquad
\varphi_i=1-a_i-b_i,
$$

其中 $K_i=0$ 时 $b_i=0$、$\varphi_i=1-a_i$，且

$$
a_i+\varphi_i+b_i=1 .
$$

三者是非连接分支内部的频率谱三个谱段条件权重，不是三个原子操作各自的概率；相应概率为：产出操作 $p_{\text{产}}=(1-p_{\text{连}})a_i$；增殖操作总概率 $p_{\text{增}}=(1-p_{\text{连}})(\varphi_i+b_i)$，其中增殖成功子概率 $p_{\text{增}}^{\text{成}}=(1-p_{\text{连}})b_i$、增殖失败子概率 $p_{\text{增}}^{\text{败}}=(1-p_{\text{连}})\varphi_i$；连接操作总概率 $p_{\text{连}}=p_{\text{连}}^{\text{成}}+p_{\text{连}}^{\text{败}}$，其中 $p_{\text{连}}^{\text{成}}=p_{\text{连}}\chi_i$、$p_{\text{连}}^{\text{败}}=p_{\text{连}}(1-\chi_i)$。三原子操作概率和及五类结果概率和均为 $1$。

## 2. 产出分布、层账目与节点存活

产出段只读能量谱，该节点的产出分布为

$$
p^{\rm pro}_i(E)=(1-p_{\text{连}})a_i\,\delta_{E,\,P_i},\qquad L_i=\frac{hc}{P_i}.
$$

节点 $i$ 在第 $n$ 层的活性四维向量由本层全部事件根步相加：

$$
u_i^{(n)}
=
\begin{pmatrix}
P_i^{(n)}\\[2pt]
-m_i\\[2pt]
I_i^{(n)}\\[2pt]
-O_i^{(n)}
\end{pmatrix}
=
(P_i^{(n)},-m_i,I_i^{(n)},-O_i^{(n)})^{\top}.
$$

其中 $P_i^{(n)}$ 为产出，$I_i^{(n)}$ 为被动边收入，$O_i^{(n)}$ 为主动边支出，$m_i\equiv E_i$ 为持通道流量（维持代价）。本层平衡余量为

$$
R_i^{(n)}
=\mathbf 1_4^{\top}u_i^{(n)}
=P_i^{(n)}-m_i+I_i^{(n)}-O_i^{(n)}.
$$

五个通道的带符号零和坐标写成

$$
x_i^{(n)}=\iota(u_i^{(n)})
=(P_i^{(n)},-m_i,I_i^{(n)},-O_i^{(n)},-R_i^{(n)})^{\top},
$$

满足 $P_i^{(n)}+I_i^{(n)}=m_i+O_i^{(n)}+R_i^{(n)}$。当 $R_i^{(n)}<0$ 时，本层为赤字层，账面平衡仍成立，但本层余量读出为负，由历史前缀覆盖。

全部节点在该层并列为

$$
U^{(n)}=\begin{pmatrix}u_1^{(n)}&\cdots&u_{V_n}^{(n)}\end{pmatrix},
\qquad
X^{(n)}=M_{\rm emb}U^{(n)}.
$$

历史—积累—剩余前缀由历史场逐层累计：

$$
R_i^{(≤n)}=R_i^{(≤n-1)}+R_i^{(n)}
=R_i^{(≤n-1)}+\mathbf 1_4^{\top}u_i^{(n)}\quad(n\ge1),
\qquad
R_i^{(≤0)}=R_i^{\rm in},
\quad
R_{\rm root}^{\rm in}=h,
\quad
R_j^{\rm in}=0\ (j\ne\text{root}).
$$

这里的 $R_i^{(≤n)}$ 是历史场 $\mathcal H_i^{(n)}=(u_i^{(0)},u_i^{(1)},\ldots,u_i^{(n)})$ 的标量前缀读出；完整历史总余量 $R_i=R_i^{\rm in}+\sum_{k\ge1}R_i^{(k)}$ 不能由当前层 $u_i^{(n)}$ 单独得到。

事件前持有的历史剩余记为 $R_i^{(-)}$；在逐层推进中它等于事件前历史前缀 $R_i^{(≤n-1)}$。它不是第五个张量通道，而是历史场/记忆核扇区的累计前缀读出；给定完整逐层四通道演化时可由逐层求和推出。

供需存活条件为

$$
R_i^{(≤n)}\ge0,
$$

等价于

$$
\mathbf 1_4^{\top}u_i^{(n)}+R_i^{(≤n-1)}\ge0.
$$

由此得到存活概率

$$
p_{\rm surv}(i,n)
=
\Pr\left(
\mathbf 1_4^{\top}u_i^{(n)}+R_i^{(≤n-1)}\ge0
\right),
$$

即

$$
p_{\rm surv}(i,n)
=
\Pr\left(
P_i^{(n)}+I_i^{(n)}\ge O_i^{(n)}+E_i-R_i^{(≤n-1)}
\right).
$$

另有 $n=1$ 初始余额破产边界：只有这一级的节点可以不经供需赤字而触发余额破产，其概率另记，属于可行性边界，不列为第四种原子操作；在全局离散模板下触发后按删点规则 R1 删除节点及其前向子树并注销终局余额 $W_\tau$。增殖操作本身不产生本次产出，父节点仍须支付前向边；新节点在入环前也须满足存活条件。产出分布先于首环分布计算，并改变后续存活节点数与环结构。

## 3. 参考时间、坐标、主动边与通道转移

### 3.1 时间

统一时间 $t$ 取原初节点固有时为单位：

$$
F_{\rm root}=1,\qquad \tau_{\rm root}=1,\qquad t=\frac{\text{原初固有时}}{\tau_{\rm root}} .
$$

节点 $i$ 的固有时为 $\tau_i=1/F_i$，在原初参考时间中的事件率为 $F_i$。事件按三种原子操作（产出、增殖、连接）分通道，生成元的形式写为

$$
\begin{aligned}
(\mathcal L g)(\mathcal X)
=
\sum_{i\in V}F_i\Big[&
(1-p_{\text{连}}(i\mid\mathcal X))\Big(
a_i\big(g(\mathcal X_i^{\rm prod})-g(\mathcal X)\big)
+\sum_{k=1}^{K_i}\rho_i(F_i+k)\big(g(\mathcal X_{i,k}^{\rm pro})-g(\mathcal X)\big)
+\varphi_i\big(g(\mathcal X_i^{\rm fail})-g(\mathcal X)\big)
\Big)\\
&+p_{\text{连}}(i\mid\mathcal X)\Big(
\sum_{t\in\mathcal E_i^\circ}\mu_{i\to t}(\mathcal X)\big(g(\mathcal X_{i\to t}^{\rm con})-g(\mathcal X)\big)
+\Big(1-\sum_{t\in\mathcal E_i^\circ}\mu_{i\to t}(\mathcal X)\Big)\big(g(\mathcal X_i^{\rm con,fail})-g(\mathcal X)\big)
\Big)
\Big].
\end{aligned}
$$

这里状态 $\mathcal X$ 包含节点的 $N$ 阶活性张量状态、多步历史场 $\{\mathcal H_i\}$、累计前缀 $\{R_i^{(≤n)}\}$、图与主动边；$\widetilde R_i=R_i^{(-)}-E_i$ 为可动用余额，$K_i=\lfloor(\widetilde R_i)_+/h\rfloor$，候选目标集 $\mathcal E_i^{\rm c}=\{t\ne i:E_t\le P_i\}$，余额可行目标集 $\mathcal E_i^\circ=\{t\in\mathcal E_i^{\rm c}:E_t\le\widetilde R_i\}$，目标选择核 $\mu_{i\to t}$ 在 $\mathcal E_i^{\rm c}$ 上归一（$\mathcal E_i^{\rm c}=\varnothing$ 时求和项为零）。连接条件成功概率 $\chi_i=\sum_{t\in\mathcal E_i^\circ}\mu_{i\to t}$，故 $p_{\text{连}}^{\text{成}}(i\mid\mathcal X)=p_{\text{连}}(i\mid\mathcal X)\chi_i$、$p_{\text{连}}^{\text{败}}(i\mid\mathcal X)=p_{\text{连}}(i\mid\mathcal X)(1-\chi_i)$，二者之和为 $p_{\text{连}}(i\mid\mathcal X)$。更新按 4+1 账目执行：产出通道按 §1 产出根步更新 $u_i$（读能量谱值 $P_i$，长度像 $L_i=hc/P_i$）；增殖通道再由 $\rho_i$ 取 $f=F_i+k$，增殖成功结果（$1\le k\le K_i$）按 §1 成功增殖根步只更新父节点、新节点、频率本征值与前向边，不建回边，增殖失败结果（$k>K_i$）只记维持代价 $-m_i\hat e_{\rm 持}$，不改图、不支付、不增节点、不改记为产出；连接成功只在 $t\in\mathcal E_i^\circ$ 时发生，在 $i$ 与既有 $t$ 之间建一条回边并支付 $E_{i\to t}=E_t$，不建节点；连接失败（候选集为空或选中不可支付目标）只记维持代价 $-m_i\hat e_{\rm 持}$，不建边、不支付、不增收入。五种结果都占一次事件机会并推进层号。非连接分支内部权重 $a_i+\varphi_i+b_i=1$，三原子操作总概率为 $1$；$p_{\text{连}}$ 与 $\mu_{i\to t}$ 的具体形式未给（缺口 31）。

“第 $n$ 层每节点一次事件”只是局部事件层，不是统一原初参考时间；连续时间推进用上述生成元，或在每个原初周期内让频率为 $F_i$ 的节点平均发生 $F_i$ 次事件。主论文的离散全局调度模板（H3）取层号 $\tau=n$，每步按全局调度核 $\kappa_{\rm sch}(i\mid\xi)$ 选一个存活节点执行事件；本文生成元与 H3 的对应关系列入缺口 8、22，不把两者等同。

### 3.2 位置与序：不预设几何空间

节点弦框架不预设内部坐标空间或外部物理空间，也不为节点预设坐标 $x$。原初节点是生成树的根；其余节点由增殖获得前向边并与父节点相连，节点之间的基本结构只是：

- 前向边给出的树形序（父节点—子节点、祖先—后代）；
- 回边给出的有向闭路结构；
- 每条边携带的主动/被动正负角色、支付代价与重数。

若后续要引入“位置”或“区域”，只能由因果序与五通道账目的差异动力学导出嵌入或粗粒化映射；该映射尚未给出，不把 $x\in\mathbb R^d$、内部向量空间或节点分布 $n(t,x)$ 当作框架输入。

### 3.3 因果边的代数角色与通道转移张量

因果边连接别的节点，不是节点弦自身的定义部分；主动边与被动边都计入因果边表，可有多条。每条边 $e:a\to b$ 只记录源 $a$、目标 $b$、边类型（前向/回边）、相对节点的记账符号（主动为支出记负，被动为收入记正）、支付代价 $E_e$、重数，以及适用时的 R2 传递因子 $r_e$。边没有内部向量 $\vec\ell$，不定义模长、方向角、内部联络或边向量的内积；不得用 $x_b-x_a$ 或联络把边数据表示为几何向量。闭环只用有向闭路的图结构与 R2 乘积和乐 $\Omega_C=\prod_{e\in C}r_e$ 描述；不能把几何向量和为零当作框架定义。

因果边数据与通道转移张量是两个不同载体：

- 因果边表 $\vec e_v$ 属边索引列表与账目关系，控制有向图结构、支付和路径乘积；
- 通道转移张量 $\Delta\mathcal T_{ab}=C_{ab}e_{\rm 支}\otimes e_{\rm 收}\in(\mathbb R^4)^{\otimes2}$ 属节点 $N=2$ 活性通道张量，控制父节点支出与新节点收入；
- 二者按 §0.3 的支出/收入根步更新两个端点的账目，不能互相替代。

## 4. 增殖极限、边界与闭环判据

### 4.1 三个不同判据

**增殖极限是导数趋于零。**

总量形式为

$$
\lim_{t\to\infty}\frac{dV(t)}{dt}=0 \quad\text{或}\quad \dot V(t)\to0 .
$$

局部区域形式为

$$
\lim_{t\to\infty} \frac{\partial}{\partial t} \bar p_{\rm pro}(t,x)=0 ,
$$

其中 $\bar p_{\rm pro}(t,x)$ 是窗口平均后的增殖概率场。它表示增殖速率进入饱和、不再继续增加，不等同于增殖概率本身为零。

**闭环判据按有向闭路及其 R2 和乐表述，不预设几何向量和。**

闭合主动边序列

$$
C:a_0\to a_1\to\cdots\to a_\ell=a_0
$$

的存在性只由有向图结构决定；沿该闭路的 R2 乘积和乐为

$$
\Omega_C=\prod_{e\in C}r_e .
$$

不能以内部边向量和为零定义闭环；是否构成可反馈环还须结合账目与差异动力学，相关判据待推。不是“连回已有节点”就算环，也不是图论环秩增加就算形成可反馈的环。

**边界层判据是区域平均增殖概率为零。**

取粗粒化尺度 $\epsilon$ 与归一窗 $W_\epsilon$，定义

$$
\bar p_{\rm pro}(t,x) = \int W_\epsilon(x-y)\, p_{\rm pro}(t,y)\,dy .
$$

边界层与内部区为

$$
\Omega_\partial(t) = \left\{x:\bar p_{\rm pro}(t,x)=0\right\},
$$

$$
\Omega_{\rm bulk}(t) = \left\{x:\bar p_{\rm pro}(t,x)>0\right\}.
$$

离散块上写作

$$
\bar p_{\rm pro}(B,t) = \frac{\sum_{i\in B}w_i(t)p_{\rm pro}(i,t)} {\sum_{i\in B}w_i(t)} .
$$

因为 $p_{\rm pro}\ge0$，严格零平均等价于窗内几乎所有节点的增殖成功子概率为零；数值上用阈值 $\bar p_{\rm pro}\le\epsilon_{\rm tol}$ 得有限厚度边界层。边界不是单个点，而是有厚度的零增殖区域。增殖成功子概率为 $(1-p_{\text{连}})b_i$，其中 $b_i=\sum_{k=1}^{K_i}\rho_i(F_i+k)$ 是增殖成功段条件权重；可动用余额 $\widetilde R_i=R_i^{(-)}-E_i<h$ 时 $K_i=0$、$b_i=0$，故上界耗尽自身给出增殖成功子概率为零的节点；增殖失败结果只记维持代价、不增节点，使 $R_i^{(-)}$ 与 $\widetilde R_i$ 下降、$K_i$ 下降、$b_i$ 下降，边界层有内生来源。同一余额门槛也作用于连接：余额下降使 $\mathcal E_i^\circ$ 缩小、$\chi_i$ 下降，连接成功子概率下降。

三个判据分别回答：

- 是否停止继续增殖：导数趋于零；
- 某条主动边路径是否构成可反馈闭环：由有向闭路结构与 R2 和乐及账目判据判定（判据待推）；
- 哪些区域已不能再增殖：区域平均增殖概率为零。

### 4.2 有向环空间与待推的反馈环判据

图 $G$ 的图论环空间为 $\ker B_1$，其中 $B_1$ 是图关联矩阵。节点弦框架不预设内部向量空间，故不以 $\sum_e z_e\vec\ell_e=0$ 定义“平衡环空间”，也不把图论环空间 $\ker B_1$ 直接当作已完成反馈判据；哪些有向闭路构成可反馈的平衡环，须由有向闭路结构、支付代价、R2 和乐与差异动力学给出，当前未闭合。文中 $\mathcal Z_{\rm bal}(G)$ 只作为待定的反馈平衡环集合/空间的占位记号，其判据与维数均待推，不赋予数值；在判据未给出前不定义 $\Delta L_{\rm bal}$ 的数值。一次增殖只增节点与前向边、不增回边仍成立，节点数增加不自动等于可反馈环增加。

## 5. 增殖分布、首环分布与成环分布

### 5.1 增殖分布

在给定状态 $\mathcal X$ 下，一次成功增殖事件由节点 $i$ 产生新节点的概率密度写成

$$
\mathcal K_{\rm pro}(d\mathcal X';t\mid\mathcal X)
=
\sum_i F_i\,p_{\rm surv}(i,t\mid\mathcal X)
\big(1-p_{\text{连}}(i\mid\mathcal X)\big)
\sum_{k=1}^{K_i}\rho_i(F_i+k)\,
\delta_{\mathcal X'-\Phi_{i,k}(\mathcal X)} .
$$

其中：

- $K_i=\lfloor(\widetilde R_i)_+/h\rfloor$ 是增殖上界，可动用余额 $\widetilde R_i=R_i^{(-)}-E_i$（事件前累计前缀剩余减去本步必付的维持代价），$\widetilde R_i<h$ 时 $K_i=0$；连接可支付条件不进上界，由连接操作的成功条件单独判定（§5.2）；
- $\Phi_{i,k}$ 是 $N$ 阶活性张量状态、历史场与图的更新映射：父节点活性向量增加 $-E_j\hat e_{\rm 支}$（并扣本层维持代价 $-m_i\hat e_{\rm 持}$），新节点初始活性向量取 $+E_j\hat e_{\rm 收}$，并写入频率本征值 $F_j=k$、代价 $E_j=hk$、能量谱值 $P_j$ 与长度像 $L_j=hc/P_j$、坐标 $x_j$（按 §3.2 由前向边给出）与相应前向边；本事件不建回边。

增殖失败结果（$k>K_i$）的更新映射为 $\Phi^{\rm fail}_{i,k}$：只写本层维持代价 $-m_i\hat e_{\rm 持}$，不改图、不支付、不写入新节点、不改记为产出；其条件强度为

$$
\mathcal K_{\rm fail}(d\mathcal X';t\mid\mathcal X)
=
\sum_i F_i\,p_{\rm surv}(i,t\mid\mathcal X)
\big(1-p_{\text{连}}(i\mid\mathcal X)\big)
\sum_{k\in\mathcal F_i}\rho_i(F_i+k)\,
\delta_{\mathcal X'-\Phi^{\rm fail}_{i,k}(\mathcal X)},
\qquad
\mathcal F_i:=\{k>K_i\}.
$$

谱段条件权重 $a_i+\varphi_i+b_i=1$（§1）是非连接分支内部的归一权重，其中 $b_i=\sum_{k=1}^{K_i}\rho_i(F_i+k)$、$\varphi_i=1-a_i-b_i$；乘上 $1-p_{\text{连}}$ 后给出产出操作概率 $p_{\text{产}}=(1-p_{\text{连}})a_i$ 与增殖操作的两个子概率 $p_{\text{增}}^{\text{成}}=(1-p_{\text{连}})b_i$、$p_{\text{增}}^{\text{败}}=(1-p_{\text{连}})\varphi_i$，且增殖子概率之和为 $p_{\text{增}}=(1-p_{\text{连}})(\varphi_i+b_i)$。连接操作总概率 $p_{\text{连}}$ 单独占据剩余权重，并再分为成功、失败两个子概率 $p_{\text{连}}^{\text{成}}=p_{\text{连}}\chi_i$、$p_{\text{连}}^{\text{败}}=p_{\text{连}}(1-\chi_i)$；五类结果概率之和为 $1$，故增殖核、失败核与连接核的分离不破坏三原子操作总概率为 $1$。连接总概率 $p_{\text{连}}$ 与目标选择核 $\mu_{i\to t}$ 的具体形式未给（缺口 31），不并入增殖核或增殖失败核。失败层占用一次事件机会并推进层号，不得在同一步重抽 $f$。

### 5.2 连接操作与连接核

连接是与产出、增殖并列的独立原子操作，内部只有成功、失败两个结果；它不建节点，成功时才在节点 $i$ 与既有节点 $t\in\mathcal E_i^\circ$ 之间建一条主动回边并支付
$$
E_{i\to t}=\min(E_t,P_i)=E_t .
$$

连接分两层筛选目标。先由产出容纳给定候选目标集：
$$
\mathcal E_i^{\rm c}=\{t\ne i:E_t\le P_i\}\qquad(\text{同值近似 }\{t\ne i:F_t\le F_i\}).
$$
再由事件前可动用余额 $\widetilde R_i=R_i^{(-)}-E_i$ 给出余额可行目标集：
$$
\mathcal E_i^\circ=\{t\in\mathcal E_i^{\rm c}:E_t\le\widetilde R_i\}
=\{t\ne i:E_t\le\min(P_i,\widetilde R_i)\}.
$$
候选目标集为空时 $\chi_i=0$；候选目标存在但余额不足时，余额可行目标集缩小或为空，选中不在 $\mathcal E_i^\circ$ 内的候选目标即为连接失败。目标选择核 $\mu_{i\to t}$ 定义在候选目标集上（$\mathcal E_i^{\rm c}\ne\varnothing$ 时 $\sum_{t\in\mathcal E_i^{\rm c}}\mu_{i\to t}=1$），给定连接操作时的成功条件概率为
$$
\chi_i=\sum_{t\in\mathcal E_i^\circ}\mu_{i\to t},
\qquad
p_{\text{连}}^{\text{成}}=p_{\text{连}}\chi_i,\qquad
p_{\text{连}}^{\text{败}}=p_{\text{连}}(1-\chi_i).
$$
连接失败时只记维持代价、不建回边、不支付、不增收入，仍占一次事件机会并推进层号；失败子概率保留在连接操作总概率内。连接不要求由刚增殖的新节点在同一步完成，也不并入增殖操作。$p_{\text{连}}$ 与 $\mu_{i\to t}$ 的具体形式未给（缺口 31），连接核写为
$$
\begin{aligned}
\mathcal K_{\rm con}(d\mathcal X';t\mid\mathcal X)
={}&\sum_i F_i\,p_{\rm surv}(i,t\mid\mathcal X)\,p_{\text{连}}(i\mid\mathcal X)\Bigg[
\sum_{t'\in\mathcal E_i^\circ}\mu_{i\to t'}(\mathcal X)\,
\delta_{\mathcal X'-\Phi^{\rm con}_{i\to t'}\mathcal X}\\
&+\Big(1-\sum_{t'\in\mathcal E_i^\circ}\mu_{i\to t'}(\mathcal X)\Big)\,
\delta_{\mathcal X'-\Phi^{\rm con,fail}_i\mathcal X}\Bigg],
\end{aligned}
$$
其中 $\mathcal E_i^{\rm c}=\varnothing$ 时内层求和为零、全部连接归入失败项；$\Phi^{\rm con}_{i\to t'}$ 只加回边 $i\to t'$ 并按 $E_{i\to t'}=E_{t'}$ 记源侧支出、目标侧收入；$\Phi^{\rm con,fail}_i$ 只记本层维持代价 $-m_i\hat e_{\rm 持}$，不建边、不支付、不增收入。不得把连接并入增殖操作或增殖失败结果。

### 5.3 全局首环唯一

全局首环时刻定义为

$$
T_1 = \inf\left\{ t:G_t\text{ 含由主动边构成的有向闭路} \right\}.
$$

每条轨迹只有一个最早出现有向闭路的事件。初始只有原初节点，其他位置尚未有节点，因此不存在多个独立的局部首环，也不能先铺好空间再谈首环。

对连通图，两条主动边 $i\to j$、$j\to i$ 构成二元有向闭路；是否构成可反馈环须按 R2 和乐与账目判据判定，该判据待推，不能由几何向量和为零定义。

首环分布带“此前尚未成环”的全局生存因子。记状态 $\mathcal X_t$ 下在时刻 $t$ 首次出现有向闭路的条件强度为

$$
\Lambda_{\rm loop}(t,dx\mid\mathcal X_t),
$$

则

$$
\Pr\left( T_1\in[t,t+dt),\, X_1\in dx \right)
=
\mathbb E\left[ \mathbf 1_{\{T_1>t\}}\,
\Lambda_{\rm loop}(t,dx\mid\mathcal X_t) \right]dt .
$$

总首环概率为

$$
\Pr(T_1<\infty)
=
\int_0^\infty
\mathbb E\left[
\mathbf 1_{\{T_1>t\}}\,
\Lambda_{\rm loop}(t,\mathcal V\mid\mathcal X_t)
\right]dt .
$$

离散层中同层多处并列成立时，规定首次成环层唯一，层内按事件顺序取第一个；连续时间生成元下并列概率为零。

长度 $\ell$ 的闭合路径只按有向图结构计数。记 $W_\ell(G)$ 为长度 $\ell$ 的闭合路径数；哪些闭合路径构成平衡环属待推判据，因此在无几何表述下不把成环分布写成边向量和为零的概率。

## 6. 扩大化、边界与 $A_4$ 预骨架

### 6.1 扩大化极限

扩大化饱和由增殖导数趋于零刻画：

$$
\dot V(t)\to0 \quad\text{及}\quad \partial_t\bar p_{\rm pro}(t,x)\to0 .
$$

这里不把“闭环数不再增加”或“反馈环维度增量 $\Delta L_{\rm bal}\to0$”直接当成增殖极限；增殖是否饱和看增殖率，反馈环判据待推。

若容量约束使体相不再产生新节点，同时过渡层增殖率降到零，则进入扩大化极限。此时可以出现 $A_4$ 局域预骨架，但边界尚未完成闭合。

### 6.2 $A_4$ 局域序参量与边界

定义局域序参量

$$
q_{A4}(t)
=
\frac{
\left\langle
\#\left\{\text{近似 }K_5\text{ 或 }4\text{-单纯形局域团簇}\right\}
\right\rangle
}{
\left\langle
\#\left\{\text{候选五点团簇}\right\}
\right\rangle
}.
$$

若 $q_{A4}(t)$ 在扩大化极限附近出现平台，说明 $A_4$ 局域预骨架粗略成形。此时边界仍是区域平均增殖概率为零的停止层，主动边闭环尚未整体闭合；经相变阶段的原子化、配对、质数化后，预骨架才可能接成闭合边界。闭合判据须由序与账目在差异动力学中导出，不能预设几何向量积分；$A_4$ 的代数检验以通道嘉当矩阵 $C_4$ 为准。

边界形状可由边界密度给出：

$$
\chi_{\partial,\epsilon}(t,x) = \mathbf 1_{\{x\in\Omega_\partial(t)\}},
$$

$$
\rho_{\partial,\epsilon}(t,x) = \chi_{\partial,\epsilon}(t,x)\,n(t,x).
$$

边界轮廓取

$$
\{x:\rho_{\partial,\epsilon}(t,x)\ge\rho_c\}
\quad\text{或}\quad
\{\bar p_{\rm pro}(t,x)=0\}.
$$

这是依赖尚未导出位置映射的系综平均边界；物理空间形状需另加嵌入或粗粒化映射。边界内部、过渡层、边界层分别满足

$$
\bar p_{\rm pro}>0,\qquad
0<\bar p_{\rm pro}<\epsilon_{\rm tol},\qquad
\bar p_{\rm pro}=0 .
$$

## 7. 差异动力学及其分布

差异化对象取节点利润率。节点的历史总余量是初始层与各事件层单层平衡余量的总和，而不是当前层活性向量的一次读出：

$$
R_i=R_i^{\rm in}+\sum_{\tau\ge1}R_i^{(\tau)}
=\sum_{\tau\ge0}\mathbf 1_4^{\top}u_i^{(\tau)},
$$

$$
D_i=\sum_{\tau\in A}\left(E_i+O_i^{(\tau)}\right)
=
\sum_{\tau\in A}\left[
-\left(\hat e_{\rm 持}+\hat e_{\rm 支}\right)^{\top}u_i^{(\tau)}
\right],
$$

其中 $\hat e_{\rm 持},\hat e_{\rm 支}$ 为活性四维坐标标准基，$A$ 为节点实际执行事件的事件层集。利润率写为

$$
\pi_i=\frac{R_i}{D_i}
=
\frac{E_i+\sum_{\tau\in A}\mathbf 1_4^{\top}u_i^{(\tau)}}
{\sum_{\tau\in A}\left[-\left(\hat e_{\rm 持}+\hat e_{\rm 支}\right)^{\top}u_i^{(\tau)}\right]}
=
\frac{E_i+\sum_{\tau\in A}(P_i^{(\tau)}+I_i^{(\tau)}-m_i-O_i^{(\tau)})}
{\sum_{\tau\in A}(E_i+O_i^{(\tau)})},
$$

并要求 $D_i>0$。这里 $R_i$ 依赖完整历史场 $\mathcal H_i$，不能由当前层 $u_i^{(n)}$ 单独给出。平均利润率为

$$
\bar\pi=\frac{\sum_iR_i}{\sum_iD_i}.
$$

进入平均化的是平衡环核：

$$
K_{\mathcal Z_{\rm bal}}(t)
=
\frac{
\sum_{C\in\mathcal Z_{\rm bal}(G)}w_C K_C(t)
}{
\sum_{C\in\mathcal Z_{\rm bal}(G)}w_C
},
$$

共享核平均化方程为

$$
\dot\pi_i(t)
=
-\lambda\int_0^t
K_{\mathcal Z_{\rm bal}}(t-s)
\left(
\pi_i(s)-\bar\pi(s)
\right)ds .
$$

这里 $K_{\mathcal Z_{\rm bal}}$ 属于历史—积累—剩余/非马尔可夫记忆核扇区，不是活性张量的第五个通道指标。成员集与 $D_i$ 不变时，

$$
\sum_iD_i\dot\pi_i=0,
\qquad
g_X = \frac{d}{dt}\operatorname{Var}_D(\pi) = -2\lambda\,\operatorname{Var}_D(\pi).
$$

$\pi_i$、收支、存活、平衡环结构都由概率核决定，因此差异动力学是随机过程。状态记为

$$
\mathcal X_n
=
\left(
V_n,\{F_i\},\{\mathcal S_i^{\rm active}\},\{\mathcal H_i\},\{R_i^{(≤n)}\},G_n,\mathcal Z_{\rm bal}(G_n)
\right),
$$

其中更一般的多体关联保存在 $\{\mathcal S_i^{(N)}\}$ 中，当前利润率读出使用各层一阶活性账目 $u_i^{(\tau)}$ 的历史求和。其分布按

$$
\mu_{n+1}(d\mathcal X')
=
\int\mu_n(d\mathcal X)\, K_{\rm diff}(\mathcal X,d\mathcal X')
$$

推进。利润率方差的随机增长率

$$
g_X^{(n)}
=
\operatorname{Var}_{\mathcal X_n}(\pi)
-
\operatorname{Var}_{\mathcal X_{n-1}}(\pi)
$$

也按 $\mu_n$ 推前得到分布。

危机化要求扩大化失效与平均化同时发生：扩大化失效取增殖导数趋于零，平均化取 $g_X<0$。危机时间记为

$$
\tau_{\rm crisis}
=
\inf\left\{ t: \partial_t p_{\rm pro}\to0 \ \text{且}\ g_X<0 \right\}.
$$

其分布为

$$
\Pr(\tau_{\rm crisis}\in dt)
=
\int\mu_t(d\mathcal X)\,
\mathbf 1_{\{\partial_t p_{\rm pro}=0,\ g_X<0\}}\,dt .
$$

## 8. 相变阶段：原子化、配对、质数化与 Zeta 提升

相变次序为

$$
\text{原子化}\to
\text{配对}\to
\text{质数化}\to
\text{边界闭合}\to
A_4\text{ 骨架}\to
\text{Zeta 提升}\to
\text{显式公式临界}\to
\text{RH 稳定假设}.
$$

### 8.1 危机相关配对

配对是概率事件，且与危机化分布相关；越危机，配对概率越大。取危机度

$$
\mathcal C(\mathcal X)
=
w_1\mathcal H(-\Delta L_{\rm bal})
+w_2\max(0,-g_X)
+w_3\frac{V_{\rm dead}}{V(t)},
\qquad w_i\ge0 .
$$

其中 $V(t)$ 为当前存活节点数，$V_{\rm dead}$ 为累计按删点规则 R1 删去的节点数（删点同时注销终局余额 $W_\tau$，见主论文 §5.2 与命题 10）。

匹配权重取

$$
\kappa_{ab}(\mathcal X)
=
\kappa_{ab}^{(0)}
+\kappa_{ab}^{(1)}\mathcal C(\mathcal X),
\qquad
\kappa_{ab}^{(0)},\kappa_{ab}^{(1)}\ge0 .
$$

条件匹配分布为

$$
p_{\rm pair}(M\mid\mathcal X)
=
\frac{
\prod_{\{a,b\}\in M}\kappa_{ab}(\mathcal X)
}{
\sum_{M'\in\mathcal M(\mathcal U)}
\prod_{\{a,b\}\in M'}\kappa_{ab}(\mathcal X)
},
$$

空匹配权重为 $1$。非空配对概率

$$
P(\text{有配对}\mid\mathcal X)
=
1-\frac{1}{Z(\mathcal X)}
$$

随 $\mathcal C(\mathcal X)$ 单调不减。无条件配对分布须对危机分布平均：

$$
p_{\rm pair}(M)
=
\int\mu_{\rm crisis}(d\mathcal X)\,
p_{\rm pair}(M\mid\mathcal X).
$$

当前保留标量危机核 $\kappa_{ab}$；若将配对权重细化为通道分辨张量 $\kappa_{ab,cd}$，须另行给出其从 $N$ 阶活性张量与历史场的读出规则，不能直接由标量式改写冒充已证。

### 8.2 质数化与 Zeta 提升

质数化核把频率档映到质数频率档：

$$
P_{\rm prime}(p\mid f,M)
=
\frac{\pi_p(f,M)}
{\sum_q\pi_q(f,M)},
\qquad
\eta_p(s)
=
\frac{p^{-s}}{\sum_q q^{-s}} .
$$

质数化模式数达到阈值 $N_\pi(t)\ge N_c$ 时触发 Zeta 提升，首达时间为随机停时

$$
T_\zeta = \inf\{t:N_\pi(t)\ge N_c\}.
$$

有限质数乘积

$$
\zeta_{\mathbb P_t}(s) = \prod_{p\in\mathbb P_t}(1-p^{-s})^{-1}
$$

在相变 I 的质数扇区按频率值支撑覆盖（$\operatorname{Spec}_F=\mathbb Z_{>0}$）与按不同频率值计权读取；同一频率的多个节点视为微观简并，只计一次，不要求每个素数频率恰有一个节点。经解析延拓提升为标准 $\zeta(s)$ 与完成化 $\xi(s)$。质数侧与零点侧由黎曼显式公式连接：

$$
\psi(x) = x - \sum_{\rho}\frac{x^\rho}{\rho} - \ln 2\pi - \frac12\ln(1-x^{-2}),
$$

其中

$$
\psi(x)=\sum_{n\le x}\Lambda(n).
$$

显式公式作为相变临界的谱闭合约束；RH/GRH 只作稳定阶段外部强化假设，不写成由节点弦动力学推出的定理。

### 8.3 边界闭合与 $A_4$

原子化、配对、质数化完成后，边界闭合判据须由序与账目导出，不能预设几何向量积分；$A_4$ 的代数检验以通道嘉当矩阵 $C_4$ 为准。

$A_4$ 是边界闭合的最小粗粒化骨架，具有 5 个角点、10 条边、10 个三角面与 5 个四面体；它不等于质子总节点数，也不是 5 个节点直接作为质子。

## 9. 质量半径检验

质子由大量节点弦构成，质量半径检验必须计入相变后的全部节点，不能只取 $A_4$ 的 5 个角点；$A_4$ 的五顶点始终只是骨架（边界闭合的最小粗粒化骨架），质量半径须由骨架内全体内容在完整差异动力学下给出，$\sqrt{2/5}$ 外接球因子只是表面几何量，不能充当质量半径。节点活性张量 $\mathcal S_i^{(N)}$ 与历史场 $\mathcal H_i$ 是相变核的状态载体；质量半径读出仍按全部节点的模式求和，不能用单个张量分量或单个张量迹替代总节点求和。

首先保留总节点模式求和：

$$
F_{\rm total} = \sum_{\alpha=1}^{N_{\rm total}} \eta_\alpha f_\alpha,
$$

$$
M_{\rm total} = \frac{h}{c^2} \sum_{\alpha=1}^{N_{\rm total}} \eta_\alpha f_\alpha .
$$

其中 $N_{\rm total}$ 为相变后的总节点数，$f_\alpha$ 与 $\eta_\alpha$ 为总节点的模式频率与权重，均为相变核输出的随机变量。$m_p$ 只作频率单位锚，不能再由同一 $m_p$ 反解 $F_{\rm total}$ 后当作独立预言。

相变后的总节点在物理空间中的归一化质量密度记为

$$
\rho_{\rm mass}(\mathbf{x}) = \sum_{\alpha=1}^{N_{\rm total}} w_\alpha\,p_\alpha(\mathbf{x}),
\qquad
\int p_\alpha(\mathbf{x})\,d^3x=1,
$$

$$
w_\alpha = \frac{\eta_\alpha f_\alpha} {\sum_{\beta=1}^{N_{\rm total}}\eta_\beta f_\beta},
\qquad
\sum_{\alpha=1}^{N_{\rm total}}w_\alpha=1 .
$$

质量半径按总节点质量密度的二阶矩定义：

$$
R_{\rm mass}^2
=
\frac{
\int |\mathbf{x}|^2\rho_{\rm mass}(\mathbf{x})\,d^3x
}{
\int \rho_{\rm mass}(\mathbf{x})\,d^3x
}
=
\sum_{\alpha=1}^{N_{\rm total}}
w_\alpha
\left\langle |\mathbf{x}|^2\right\rangle_\alpha .
$$

这里 $\mathbf{x}$ 必须由因果序与五通道账目经尚未给出的嵌入或粗粒化映射得到；$p_\alpha(\mathbf{x})$ 必须由相变后的边界节点分布给出，并包含原子化、配对、质数化与边界闭合后的总节点分布，不能用单个 $A_4$ 骨架或单环周期倒数替代。

单环周期倒数

$$
\left(\sum_r\tau_r\right)^{-1}
$$

只适用于单一全局相干模，不能替代总节点模式求和与总节点质量密度。

质量半径不是电荷半径：不得用质子 rms 电荷半径反解 $F_{\rm total}$、$N_{\rm total}$、$\eta_\alpha$ 或节点分布；反过来，最终检验的是由总节点质量密度算出的质量半径。光速与普朗克常数只给固定换算系数，不能单独确定频率与长度的 SI 单位；频率的 SI 单位须以质子质量标定（$F_p=m_pc^2/h$），长度 SI 单位随之由 $\ell_p=c/F_p=h/(m_pc)$ 定出。标定只定单位，不得用质子质量或质子半径反调理论频率。电荷尚未出现，磁矩、电荷分布等尚不能计算，检验核心是质子质量半径；$\hbar$ 与 $h$ 的约定全程固定，不混用。

## 10. 统一流程与方案位置

统一流程为

$$
\begin{aligned}
&\text{原初节点 }(F_{\rm root}=1,\tau_{\rm root}=1,E_{\rm root}=h) \\
&\to \text{频率谱 }\rho_i(f)
\to \text{三种原子操作（产出／增殖／连接）与子概率（增殖成功／失败；连接成功／失败；非连接谱段权重 }a_i,\varphi_i,b_i\text{；4+1 活性张量根步、上界 }K_i\text{、失败记维持代价）} \\
&\to \text{层活性向量 }u_i^{(n)}\text{、单层余量 }R_i^{(n)}\text{、历史场 }\mathcal H_i\text{ 与累计前缀 }R_i^{(≤n)}\text{（存活）} \\
&\to \text{时间、因果序/账目关系、因果边表与通道转移张量} \\
&\to \text{全局首个有向闭路与图论闭路计数（反馈环判据待推）} \\
&\to \text{增殖极限（导数趋于零）、区域边界与 }A_4\text{ 预骨架} \\
&\to \text{有向闭路结构、利润率平均化与差异动力学分布} \\
&\to \text{危机化} \\
&\to \text{原子化—配对—质数化—边界闭合—}A_4 \\
&\to \text{Zeta 提升—黎曼显式公式临界—RH 外部稳定假设} \\
&\to \text{总节点分布与质量密度给出质量半径}.
\end{aligned}
$$

微观核取核心方案（产出、增殖、连接三种原子操作互斥，同一次事件只走一种）：

$$
K_{\rm mic} = K_{\rm read} \circ K_{\rm event} \circ K_{\rm op}.
$$

层账目、存活、有向闭路、首环、差异动力学、危机化、配对、质数化、Zeta 提升与质量半径检验均按此方案与同一套 4+1 账目展开。五步差异动力学链属于一般动力学规律；指定的元对象是差异化对象、扩大化对象、系统与形式，其中系统指由节点构成的总和；系统状态、具体形式实现、数值参数与初态不属于差异动力学；配对—提升—零点对应机制已给定；$A_4$ 骨架、正四单纯形度量、相变核与质量半径数值等待推。

**全局调度与删点对照**：主论文以 H3 的离散全局步、R1 的删点规则与 R2 的分配—乘积传递规则作为规则层；本文连续时间生成元是层局部描述，其中的连续时间消亡通道只作候选扩展，不替代 R1。采用 R1 后，某步删去前向子树 $T_i$ 的节点数为 $|T_i|$、删去关联回边数为 $b_i^{\rm del}$，剩余非空图仍有 $\beta_1=N_{\rm back}$；空图进入吸收态。R2 以成功主动边的事件前可动用余额定义传递因子、留存份额与有向闭路和乐，给出差异动力学的完整乘积传递机制，并作为有限图回路 zeta 与相变前非平凡环和乐反馈的乘积根据；质数扇区的谱权由 $W_n(s)=cn^{-s}$ 与按频率值计权的支撑覆盖给出；R2 不改变记账支付，不由四参数或差异动力学推出；其具体解析形式、逐边校准、逆边因子与一般图推广列缺口 13、25、28。

## 11. 缺口与待定项

- 频率谱 $\rho_i(f)$ 未给定，非连接分支谱段条件权重 $(a_i,\varphi_i,b_i)$ 与存活概率只能写为 $\rho_i(f)$ 的泛函；$K_i=\lfloor(\widetilde R_i)_+/h\rfloor$ 随余额 $\widetilde R_i=R_i^{(-)}-E_i$ 状态依赖。
- 维持代价必付 $E_i=hF_i$（由频率确定的代价量，不自由调节）、主动边支付规则、前向边支付与连接支付（连接成功须选到 $t\in\mathcal E_i^\circ=\{t\in\mathcal E_i^{\rm c}:E_t\le\widetilde R_i\}$）的严格口径仍需闭合；三种原子操作概率为 $p_{\text{产}}=(1-p_{\text{连}})a_i$、$p_{\text{增}}=(1-p_{\text{连}})(\varphi_i+b_i)$、$p_{\text{连}}$（和为 $1$），增殖子概率 $p_{\text{增}}^{\text{成}}=(1-p_{\text{连}})b_i$、$p_{\text{增}}^{\text{败}}=(1-p_{\text{连}})\varphi_i$，连接子概率 $p_{\text{连}}^{\text{成}}=p_{\text{连}}\chi_i$、$p_{\text{连}}^{\text{败}}=p_{\text{连}}(1-\chi_i)$；$p_{\text{连}}$、$\mu_{i\to t}$ 与 $\chi_i$ 的联合分布未给。
- 增殖上界 $K_i=\lfloor(\widetilde R_i)_+/h\rfloor$ 与增殖失败结果（$k>K_i$，按层记维持代价 $E_i$）见 §1 与 §5.1；连接可支付条件由连接操作成功条件判定（$t\in\mathcal E_i^\circ$），连接失败结果同样只记维持代价并推进层号；维持代价、收入流与逐层余量共同决定 $R_i^{(-)}$ 与 $\widetilde R_i$ 的演化，实际三种事件概率、增殖率与扩大化失效时间仍不能数值化。
- 增殖失败与连接失败的写入映射 $\Phi^{\rm fail}_{i,k}$、$\Phi^{\rm con,fail}_i$ 的层—时间对应、增殖失败不转产出与同层不重抽的形式化未完成；失败结果对 $\bar\pi$、$g_X$ 与 $V_s$ 的定量影响未给。
- 单层余量 $R_i^{(n)}$ 允许为负并用历史前缀 $R_i^{(≤n)}$ 判定存活；非负账本 $R_i^{(n)}\ge0$ 只是其特例。历史总余量 $R_i=R_i^{\rm in}+\sum_{\tau\ge1}R_i^{(\tau)}$ 不能由当前层四维活性向量单独给出，但可由完整逐层四通道演化求和推出；它不是额外独立动力学自由度，只需在增广状态中以多步历史场/记忆核扇区保存。其完整多体历史相关与核动力学仍需闭合。
- 因果边表分布（有向边重数与支付额分布）、R2 逐边因子与闭路和乐的取值格点未定，致成环概率与反馈环判据无数值。
- 窗口尺度 $\epsilon$、边界阈值 $\epsilon_{\rm tol}$、局域序参量 $q_{A4}$ 的阈值未定。
- 平均化核 $K_{\mathcal Z_{\rm bal}}$ 与 $\lambda$ 未给，$g_X$ 分布与危机停时分布无法数值化。
- 配对—提升—零点对应机制已给定；配对核 $\kappa_{ab}^{(0)},\kappa_{ab}^{(1)}$、质数化核 $\pi_p(f,M)$、阈值 $N_c$、相变核 $K_{\rm tr}$ 的数值未给定。
- 总节点数 $N_{\rm total}$、模式频率 $f_\alpha$、权重 $\eta_\alpha$、物理空间嵌入 $p_\alpha(\mathbf{x})$ 的概率分布未给，质量半径尚无独立数值预言。
- $N\ge2$ 的四维活性张量分量、$N$ 阶全局事件核、通道分辨转移张量与一阶账目 $u_i$ 的一般缩并关系尚未给定；$N=2$ 矩阵目前只是候选载体，不能直接称为物理 $T_{\mu\nu}$。
- “相变—对称性使完整 N 阶五维结构约化为有效二阶四维张量”仍是待推机制；当前只在静态账目层使用 4+1 分解，不能把有效二阶约化写成已证动力学结论。
- 全局调度核 $\kappa_{\rm sch}(i\mid\xi)$、目标选择核 $\mu_{i\to t}$ 的具体形式、分配—乘积传递规则 R2 的具体解析形式、逐边校准与一般图推广未给；给定 $\mu$ 与 $\kappa_{\rm sch}$ 后有限步路径测度唯一，R2 的传递因子、留存份额、路径乘积与和乐机制已给出而具体校准未给，无限时域极限未给。
- 当前只能确认统一流程、4+1 账目更新与各判据的逻辑位置，不能宣布任何方案已经推出 $A_4$ 相变或质子质量半径。
