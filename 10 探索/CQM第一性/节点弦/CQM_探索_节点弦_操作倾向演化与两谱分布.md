# CQM 探索：节点弦的操作倾向演化与两谱分布

> 探索记录（非权威源）。只记推演与开放问题；不改写 `CQM_探索_节点弦及其差异动力学.md` 的既有定义、数值与缺口状态。本记录续用其记号，未定项一律指向该文档 §8 的既有缺口编号，不新增编号。

## 0 记号

| 记号 | 含义 |
|:---|:---|
| $F_i$ | 节点 $i$ 的固有频率本征值（正整数；$F_{\rm root}=1$） |
| $E_i=hF_i$ | 固有代价（能量刻度），每个事件步必付的维持代价 |
| $\tau_i=1/F_i$ | 固有时（频率的固定系数倒数像） |
| $P_i$ | 产出操作读到的能量谱本征值，$P_i=hn_i$ |
| $n_i$ | 能量谱的量子数（正整数），与 $F_i$ 独立抽取，自出生固定 |
| $L_i=hc/P_i=c/n_i$ | 产出的长度像（固定系数倒数像，不进账目） |
| $L_i^{\rm 固有}=c/F_i$ | 节点固有长度像（定义在 $\mathbb Z_{>0}$ 上；粗略物理图像称“弦长”，固定系数倒数像，不进账目） |
| $L_e=hc/E_e=c/F_e$ | 连接代价长度像（定义在 $\mathbb Z_{>0}$ 上；连接弦长或连接直线均为粗略物理图像；前向边取 $E_j$、回边取 $E_t$，不进账目） |
| $f=F_{\rm fl}^{(i)}$ | 涨落频率本征值（不是偏离值）；支撑为 $f>F_i$ |
| $k=f-F_i$ | 偏离，仅在增殖段换算 |
| $\widetilde R_i=R_i^{(-)}-E_i$ | 事件前可动用余额 |
| $K_i=\left\lfloor(\widetilde R_i)_+/h\right\rfloor$ | 增殖上界 |
| $\rho_i(f)$ | 频率谱（涨落型），在 $f>F_i$ 上归一 |
| $\theta_i$ | 给定增殖操作时的成功条件概率 |
| $\sigma_E(n)$ | 能量谱权重 |
| $\sigma$ | 频率谱指数（复谱权 $W_n(s)=cn^{-s}$ 的实部，$s=\sigma+i\omega$） |
| $s_E$ | 能量谱权重指数 |
| $q_i=(q_{i,\text{产}},q_{i,\text{增}},q_{i,\text{连}})$ | 操作倾向，$q_{i,\text{产}}+q_{i,\text{增}}+q_{i,\text{连}}=1$ |
| $\chi_i=\sum_{t\in\mathcal E_i^\circ}\mu_{i\to t}$ | 给定连接操作时的成功条件概率 |
| $\mathcal E_i^{\rm c}=\{t\ne i:E_t\le P_i\}$ | 候选目标集 |
| $\mathcal E_i^\circ=\{t\in\mathcal E_i^{\rm c}:E_t\le\widetilde R_i\}$ | 余额可行目标集 |
| $\varepsilon$ | 倾向更新步长 |
| $\lambda$ | 遗忘率 |
| $\kappa_{\rm sch}(i\mid\xi)$ | 全局调度核：给定当前状态 $\xi$ 时选中存活节点 $i$ 执行事件的概率；具体形式待推，不是既有系数 $\kappa$ |
| $R1$ | 删点规则：被选节点 $\widetilde R_i<0$ 时删除节点及其前向子树，注销终局余额 $W_\tau$ |
| $R_i^{(\tau,-)},\ \widetilde R_i^{(\tau,-)},\ r_e,\ r_{i,\rm 留}$ | 事件前历史剩余、事件前可动用余额、成功主动边传递因子与留存份额（分配—乘积传递规则 R2） |
| $\Omega_C$ | 有向闭路乘积和乐 $\prod_{e\in C}r_e$（R2） |
| $R_i^{(\tau)}=P_i^{(\tau)}+I_i^{(\tau)}-O_i^{(\tau)}-m_i^{(\tau)}$ | 第 $\tau$ 层剩余（$m_i^{(\tau)}=E_i\mathbf 1_{\{i\in A_\tau\}}$ 为持通道流量） |

## 1 结构读法

**一步一谱值**【规则】：一次事件只做产出、增殖、连接三种操作之一，三者互斥且穷尽。源节点的操作判定至多取一个谱值：产出操作使用出生时已抽取并固定的产出谱值 $P_i$，不重新抽取；增殖操作取频率谱值 $f$；连接操作不取谱值。增殖成功时新节点的产出谱值 $n_j$ 按 $\sigma_E$ 独立抽取，属出生层规则，不是源操作取谱值。同一事件不得同时取两个谱值。

**操作倾向与条件成功率**【定义】：记节点 $i$ 的操作倾向为 $q_i=(q_{i,\text{产}},q_{i,\text{增}},q_{i,\text{连}})$，$q_{i,\cdot}\ge0$、$q_{i,\text{产}}+q_{i,\text{增}}+q_{i,\text{连}}=1$，初值 $q_i^{(0)}=(\tfrac13,\tfrac13,\tfrac13)$。给定操作后的成败由条件成功率决定：增殖取 $\theta_i$（由频率谱与上界 $K_i$ 给出，§2），连接取 $\chi_i$（由候选目标集、余额可行目标集与目标选择核给出）。五类结果的概率为

$$
p_{\text{产}}=q_{i,\text{产}},\qquad
p_{\text{增}}^{\text{成}}=q_{i,\text{增}}\theta_i,\qquad
p_{\text{增}}^{\text{败}}=q_{i,\text{增}}(1-\theta_i),
$$

$$
p_{\text{连}}^{\text{成}}=q_{i,\text{连}}\chi_i,\qquad
p_{\text{连}}^{\text{败}}=q_{i,\text{连}}(1-\chi_i),
$$

$$
p_{\text{产}}+p_{\text{增}}^{\text{成}}+p_{\text{增}}^{\text{败}}+p_{\text{连}}^{\text{成}}+p_{\text{连}}^{\text{败}}=1 .
$$

增殖操作内部只有成功、失败两个结果；连接操作内部也只有成功、失败两个结果；产出不是增殖的结果。候选集为空或无可支付目标时 $\chi_i=0$；$K_i=0$ 时 $\theta_i=0$。

**与三段划分的读法差异**【定义】：既有文档 §2 按 $f$ 与 $F_i$、$K_i$ 的关系把非连接分支划为产出段（$1\le f\le F_i$）、增殖失败段与增殖成功段，权重 $(a_i,\varphi_i,b_i)$。本记录的操作由 $q_i$ 决定，产出操作不取频率谱值，产出段在此读法下不出现；频率谱的支撑取 $f>F_i$ 并在其上归一，$\theta_i$ 是给定增殖操作时的条件成功率。既有文档的 $(a_i,\varphi_i,b_i)$ 与 $p_{\text{连}}$ 在此读法下由 $(\text{不出现},1-\theta_i,\theta_i)$ 与 $q_{i,\text{连}}$ 承担。

**维持代价每个事件步必付**【规则】：不论走哪个操作，$E_i$ 每个事件步照付；$E_i=hF_i$ 是由 $F_i$ 确定的固定量值，不是可调量。账目按能量刻度写

$$
R'=R-E_i+\Delta^{\rm op}_i,\qquad
\Delta^{\rm op}_i=
\begin{cases}
P_i,&\text{产出},\\
-E_j,&\text{增殖成功},\\
0,&\text{增殖失败或连接失败},\\
-E_{i\to t},&\text{连接成功}.
\end{cases}
$$

增殖额恰为一步维持 $E_j=hk$；$E_{i\to t}=\min(E_t,P_i)$。增殖失败与连接失败只记维持代价 $-E_i$，不支付、不建边、不增节点，仍占一次事件机会并推进层号。

**全局调度与层号（H3）**【规则】：取离散全局步 $n=0,1,\dots$，$n=0$ 为初态；对 $n\ge1$，以 $\xi_{n-1}$ 记第 $n-1$ 步结束后的状态（$\xi_0$ 为初态），层号取 $\tau=n$；每步按全局调度核 $\kappa_{\rm sch}(i\mid\xi_{n-1})$ 从当前存活节点中选一个执行一次事件，其余存活节点该步不执行事件、不扣维持代价、不更新倾向；但作为成功连接目标节点的存活节点按定义接收收入并更新其余额与层账目。新节点若在第 $n$ 步出生，记入出生层 $n$，出生步不执行事件、不扣维持代价，最早下一全局步被调度。$\kappa_{\rm sch}$ 的具体形式待推；$\kappa_{\rm sch}(i\mid\xi)=1/|V(\xi)|$ 只是可运行的最简模板。

**删点规则 R1**【规则】：被选中的存活节点 $i$ 若 $\widetilde R_i<0$，该步不抽操作、不记维持代价、不更新 $q_i$，删除前向树中以 $i$ 为根的子树 $T_i$ 及至少一个端点属于 $T_i$ 的回边；若 $i$ 为根则整图删空并进入空图吸收态。被删节点的终局余额 $W_\tau:=\sum_{v\in T_i}R_v^{(\le n-1)}$（$\tau=n$，$T_i$ 为删点前前向子树） 从活动账目注销；候选集与可行集立即只在当前存活节点集上计算。物理依据：节点的显在由每步维持代价支付，若 $\widetilde R_i<0$ 仍继续显在，就等于因果依然显在而无偿占用现实性（白嫖现实性）。

**分配—乘积传递规则 R2**【规则】：对第 $\tau$ 步的成功主动边 $e:i\to j$，记 $R_i^{(\tau,-)}:=R_i^{(\le\tau-1)}$，以事件前可动用余额 $\widetilde R_i^{(\tau,-)}:=R_i^{(\tau,-)}-E_i>0$ 定义传递因子与留存份额

$$
r_e:=r_{ij}:=\frac{E_{i\to j}}{\widetilde R_i^{(\tau,-)}}\in(0,1],
\qquad
r_{i,\rm 留}:=1-r_e\ge0.
$$

每个事件层至多一条主动边；失败事件或无主动边时 R2 不适用。沿主动路径取乘积 $\prod_{e\in\text{path}}r_e$；对由主动边构成的有向闭路取和乐 $\Omega_C:=\prod_{e\in C}r_e$，若允许逆边须另定逆边因子 $r_{e^{-1}}$（缺口 13）。R2 不改变定义 12、16、19 的支付与账目，只定义边传递因子与路径乘积读法；它给出正利润率势的乘性对齐条件 $Y_j=Y_i r_{ij}$；在 Zeta 侧只承担有限图回路 zeta 与相变前环和乐反馈的乘积根据，质数频率值的形式谱权 $W_p(s)=cp^{-s}$ 属复谱权定义，不由逐边 R2 实数校准产生；配对—提升—零点对应机制按完整动力学机制给定，并给定相变 I 后的频率值支撑覆盖与按频率值计权，其具体解析形式、复化与量纲校准列缺口 13、25、28。R2 不由四个数值参数、记账恒等式或差异动力学反推；它是差异动力学扩大化—平均化之间的完整乘积传递机制，主链的回边代价单调性、共享核守恒与环秩归属不依赖 R2。

## 2 频率谱

**分布**【定义】：节点 $i$ 的频率谱（涨落型）取

$$
\rho_i(f)=\frac{f^{-\sigma}}{\zeta(\sigma,F_i+1)},\qquad
f=F_i+1,F_i+2,\dots,\quad \sigma>1 ,
$$

其中 $\zeta(s,a)=\sum_{n\ge0}(n+a)^{-s}$ 为 Hurwitz zeta，$\zeta(\sigma,F_i+1)=\sum_{f>F_i}f^{-\sigma}$。因 $|W_n(s)|=c\,n^{-\sigma}$，频率谱是整数频率本征值复谱权的模归一化，$\sigma$ 即 $s=\sigma+i\omega$ 的实部；频率谱是名称，涨落谱是其类型。

**谱概率分布的假设地位**：本记录与 §3 的频率谱、能量谱都取幂律形式，它们是选定的谱概率分布假设，不是由规则唯一推出的形式；$\sigma,s_E$ 只在各自幂律族内有参数意义。也可假设无参数固定谱分布形式；此时 $\sigma,s_E$ 退出参数表，只剩 $\varepsilon,\lambda$ 两个数值参数，所用固定分布须自行满足支撑、归一化与所需矩条件。保持两谱独立、支撑与归一化时，换分布只改变 $\theta_i$、$\delta_i$ 的分布、操作倾向定态与分工等具体数值；五步机制、账本代数与更新律的形式不变。若换分布改变支撑结构（如有限截断、带空隙）或矩类（如有限均值），则遍历性、定态与分工等依赖这些前提的结论须重新检查，不能视为只改数值。若频率谱不再为幂律，$p^{-s}$ 复谱权桥接、频率值支撑覆盖与 Euler 乘积须另作外部对照或待推项，更新律与账目形式不变；若把幂律指数固定为约定值，则指数退出自由参数，但仍保留相应 $p^{-s}$ 读法。

**条件成功率**【恒等】：给定增殖操作，成功当且仅当 $1\le k\le K_i$（$k=f-F_i$）；频率谱支撑为 $f>F_i$ 且谱值为正整数，故 $k\ge1$ 自动成立。于是

$$
\theta_i=\sum_{f=F_i+1}^{F_i+K_i}\rho_i(f),\qquad
\theta_i=\frac{\zeta(\sigma,F_i+1)-\zeta(\sigma,F_i+K_i+1)}{\zeta(\sigma,F_i+1)}
\quad(K_i\ge1),
$$

空和取 $0$：$K_i=0$ 时 $\theta_i=0$。失败只有 $k>K_i$（付不起 $E_j=hk$）一段，其条件概率为

$$
\theta_i^{\rm 高}=\frac{\zeta(\sigma,F_i+K_i+1)}{\zeta(\sigma,F_i+1)},
$$

且 $\theta_i+\theta_i^{\rm 高}=1$；$K_i=0$ 时 $\theta_i=0$、$\theta_i^{\rm 高}=1$。

**参数下界**【定义】：$\sigma>1$ 保证归一；$\sigma>2$ 保证无条件均值 $\sum_f f\rho_i(f)<\infty$。本记录的等式只用条件量（$\theta_i$、$\theta_i^{\rm 高}$、$K_i$、实际 $E$ 值），未用无条件均值，故 $1<\sigma\le2$ 不破坏已列等式；若后续引入无条件均值（如平均子代数 $m_{\rm GW}$ 的闭式），须取 $\sigma>2$。

**缺口**：$\sigma$ 的数值（缺口 3）；$\rho_i$ 的形式在此给定，既有文档缺口 22 登记的 $\rho_i(f)$ 与谱段权重的联合／条件分布仍未闭合（形式已给、数值未给）。

## 3 产出谱

**本征值族**【定义】：能量谱 $\operatorname{Spec}(E)$ 的本征值由 E 自己的量子数 $n\in\mathbb Z_{>0}$ 标定，以原初存在配额 $E_{\rm root}=hF_{\rm root}=h$ 为能量单位：

$$
\operatorname{Spec}(E)=h\,\mathbb Z_{>0},\qquad P=hn .
$$

节点 $i$ 的 $P_i=hn_i$，$n_i$ 在出生时按能量谱权重独立抽取，与 $F_i$ 独立（两套独立自由度，不互相代入计算），自出生固定、不随步涨落。能量谱不是频率谱经 $hn$ 的像，$P_i$ 也不由 $hF_i$ 算出。

**立刻得到的恒等**【恒等】：

- 零利润点：$P_i=E_i\iff n_i=F_i$；
- 自足判据：$P_i\ge E_i\iff n_i\ge F_i$；
- 根的增殖必要条件：$P_{\rm root}>h\iff n_{\rm root}\ge2$；$n_{\rm root}=1$ 即 $P_{\rm root}=h$ 的退化情形，纯产出路径每层净额为零、永不增殖，抽到失败操作仍可致删点；
- 候选目标集：$\mathcal E_i^{\rm c}=\{t\ne i:hF_t\le hn_i\}=\{t\ne i:F_t\le n_i\}$；
- 余额可行目标集：$\mathcal E_i^\circ=\{t\in\mathcal E_i^{\rm c}:hF_t\le\widetilde R_i\}$；
- 回边支付额：$E_{i\to t}=\min(hF_t,hn_i)=h\min(F_t,n_i)$；
- 层利润率：$\pi_i^{(\tau)}=\dfrac{P_i^{(\tau)}}{hF_i}-1=\dfrac{n_i}{F_i}-1$；
- 长度像：$L_i=\dfrac{hc}{P_i}=\dfrac{c}{n_i}$；
- 节点固有长度像与连接代价长度像（均定义在 $\mathbb Z_{>0}$ 上；“弦长”为粗略物理图像）：$L_i^{\rm 固有}=\dfrac{c}{F_i}$，$L_e=\dfrac{hc}{E_e}=\dfrac{c}{F_e}$（前向边取 $E_j$、回边取 $E_t$）；
- 两序不重合：产出序 $n_j\le n_i$ 与代价序 $F_j\le F_i$ 是两个独立序，只在 $n_i=F_i$ 时对齐；$L_iF_i=c$ 只在零利润点成立；
- 定理 B 的定义域条件 $E_t\le\widetilde R_j=P_j-E_j$ 即 $n_j\ge F_j+1$。

**权重**【定义】：能量谱权重取

$$
\sigma_E(n)=\frac{n^{-s_E}}{\zeta(s_E)},\qquad n\in\mathbb Z_{>0},\quad s_E>1 ,
$$

$s_E$ 与频率谱的 $\sigma$ 不预设相同（两谱独立）。$s_E>2$ 时无条件均值有限。新生节点 $j$ 的 $n_j$ 按 $\sigma_E$ 抽取。

**自足筛选**【恒等】：新生节点 $F_j=k$ 的自足概率为

$$
S(k)=\Pr(n_j\ge k)=\sum_{n\ge k}\sigma_E(n)=\frac{\zeta(s_E,k)}{\zeta(s_E)} ,
$$

$S(1)=1$，且 $S(k)$ 随 $k$ 单调下降。增殖产生的频率分布被产出谱筛选，高频节点更难自足；频率分布的稳态由 $\sigma$ 与 $s_E$ 的竞争决定。

**亏损层**【规则】：$n_i<F_i$ 的产出层贡献负余量，由历史剩余吸收；吸收后事件前可动用余额 $\widetilde R_i<0$ 时按删点规则 R1 删除节点及其前向子树，并注销终局余额 $W_\tau$。

**缺口**：$s_E$ 的数值、能量谱的聚点与量纲锚定（缺口 30）；本征值族与代价集 $\{hF\}$ 数值同集、独立抽取的读法是否可接受（缺口 30）；亏损层吸收与既有文档缺口 30、32 的关系（缺口 30、32）；$P_i$ 与 $E_i$ 的联合分布（缺口 32）。

## 4 操作倾向的演化

**辩证法读法**【读法对照】：三条操作倾向自等权 $q_i^{(0)}=(\tfrac13,\tfrac13,\tfrac13)$ 出发，不预设主次。某扩张操作成功则其份额变大，失败则其份额缩小、差额归产出（退回积累，即迂回）；产出积累使余额与 $K_i$ 上升，扩张条件改善后再扩张。这是"成功则增、失败则退、退中有进"的否定之否定读法：产出积累是自我限定，扩张是自我追逐，受挫退回是迂回，条件改变后再次自我超越。每一步只按结果调整份额，方向不预设；$\delta_i$ 是层盈亏的静态偏置，遗忘项保留等权余地以防锁定。

**更新律**【规则】：节点 $i$ 每次事件后按结果更新 $q_i$，步长 $\varepsilon\in(0,1)$：

- 增殖成功：$q_{i,\text{增}}\leftarrow q_{i,\text{增}}+\varepsilon(1-q_{i,\text{增}})$，其余两个份额按 $(1-\varepsilon)$ 等比压缩；
- 增殖失败：$q_{i,\text{增}}\leftarrow q_{i,\text{增}}(1-\varepsilon)$，差额 $\varepsilon q_{i,\text{增}}$ 归产出；
- 连接成功：$q_{i,\text{连}}\leftarrow q_{i,\text{连}}+\varepsilon(1-q_{i,\text{连}})$，其余两个份额按 $(1-\varepsilon)$ 等比压缩；
- 连接失败：$q_{i,\text{连}}\leftarrow q_{i,\text{连}}(1-\varepsilon)$，差额 $\varepsilon q_{i,\text{连}}$ 归产出；
- 产出：记 $\delta_i=\operatorname{sgn}(P_i-E_i)=\operatorname{sgn}(n_i-F_i)$。$\delta_i=+1$ 时 $q_{i,\text{产}}\leftarrow q_{i,\text{产}}+\varepsilon(1-q_{i,\text{产}})$、其余两个份额按 $(1-\varepsilon)$ 等比压缩；$\delta_i=-1$ 时 $q_{i,\text{产}}\leftarrow q_{i,\text{产}}(1-\varepsilon)$、差额按等比分给增殖与连接；若 $q_{i,\text{增}}+q_{i,\text{连}}=0$，不执行零分母重分配，取 $q_i'=q_i$；$\delta_i=0$ 时不更新。

每条更新都保持 $q_{i,\text{产}}+q_{i,\text{增}}+q_{i,\text{连}}=1$ 与非负。因 $P_i$、$E_i$ 自出生固定，$\delta_i$ 是节点常量，产出通道给的是静态偏置；动态适应由增殖与连接两条通道承担。

**遗忘项**【规则】：每步末向等概率回归

$$
q_i\leftarrow q_i+\lambda\left(\tfrac13\mathbf 1-q_i\right),\qquad \lambda\in[0,1) ,
$$

$\lambda>0$ 时过程遍历，存在定态分布。

**参数约化**【说明】：离散更新律中 $\varepsilon$ 与 $\lambda$ 分别控制单步调整幅度与遗忘混合，二者一般不合并；取小步长连续时间极限（$\varepsilon,\lambda\to0$ 且 $\lambda/\varepsilon$ 固定）时，定态只依赖比值 $\lambda/\varepsilon$，整体尺度只影响弛豫时间；$\lambda=0$ 时定态与 $\varepsilon$ 无关。因此“后两个参数合为一个”只在上述极限或附加约束（如固定 $\lambda/\varepsilon$）下成立，不是离散规则的普遍结论。

**单步期望变化**【恒等】：关闭产出反馈（$\delta_i=0$）与遗忘（$\lambda=0$）时，

$$
\mathbb E[\Delta q_{i,\text{增}}]
=\varepsilon\,q_{i,\text{增}}\big(\theta_i-q_{i,\text{增}}-\chi_i q_{i,\text{连}}\big),
$$

$$
\mathbb E[\Delta q_{i,\text{连}}]
=\varepsilon\,q_{i,\text{连}}\big(\chi_i-q_{i,\text{连}}-\theta_i q_{i,\text{增}}\big),
$$

交叉项来自"某一扩张操作成功时其余份额等比压缩"。定态方程为

$$
q_{i,\text{增}}+\chi_i q_{i,\text{连}}=\theta_i,\qquad
q_{i,\text{连}}+\theta_i q_{i,\text{增}}=\chi_i .
$$

**定态解**【恒等】：当 $\theta_i\ge\chi_i^{2}$ 且 $\chi_i\ge\theta_i^{2}$ 时内部解落在单纯形内，

$$
q_{i,\text{增}}^{*}=\frac{\theta_i-\chi_i^{2}}{1-\theta_i\chi_i},\qquad
q_{i,\text{连}}^{*}=\frac{\chi_i-\theta_i^{2}}{1-\theta_i\chi_i},\qquad
q_{i,\text{产}}^{*}=1-q_{i,\text{增}}^{*}-q_{i,\text{连}}^{*} .
$$

$q_{i,\text{产}}^{*}\ge0$ 在 $\theta_i,\chi_i\in[0,1]$ 上恒成立（分子为 $\theta_i^{2}+\chi_i^{2}-\theta_i\chi_i-\theta_i-\chi_i+1$，作为 $\theta_i$ 的二次式判别式为 $-3(\chi_i-1)^{2}\le0$）。两个扩张操作经"成功时压缩其余份额"相互竞争，被压垮一方的份额归零：

- 若 $\chi_i<\theta_i^{2}$：$q_{i,\text{连}}^{*}=0$，$q_{i,\text{增}}^{*}=\theta_i$，$q_{i,\text{产}}^{*}=1-\theta_i$；
- 若 $\theta_i<\chi_i^{2}$：$q_{i,\text{增}}^{*}=0$，$q_{i,\text{连}}^{*}=\chi_i$，$q_{i,\text{产}}^{*}=1-\chi_i$；
- 若 $\theta_i=\chi_i=0$：$q_{i,\text{产}}^{*}\to1$；
- 若 $\theta_i=\chi_i=1$：$1-\theta_i\chi_i=0$，公式退化，$q_{i,\text{产}}^{*}\to0$。

开启产出反馈或遗忘后，定态由上述两式加上产出通道与遗忘项的期望变化共同确定，一般无初等闭式。

**子节点初值**【规则】：新节点 $j$ 出生时操作倾向为 $q_j^{(0)}=(\tfrac13,\tfrac13,\tfrac13)$，与父节点的 $q_i$ 无关。出生层记收入 $I_j^{(\tau_j)}=E_j$、层余量 $R_j^{(\tau_j)}=E_j$，非根节点不另设初始配额（$R_j^{\rm in}=0$）；首个事件步前历史剩余为 $E_j$，支付维持 $E_j$ 后 $\widetilde R_j=0$、$K_j=0$、$\theta_j=0$，且 $\mathcal E_j^\circ=\varnothing$、$\chi_j=0$（同 §5 原初节点），关闭产出反馈与遗忘时定态为 $q_{j,\text{产}}^{*}\to1$：新节点在重新积累前只能产出。倾向的分化只来自自身的 $F_j$、$n_j$、余额路径与图位置，不来自父代；遗忘项防的是状态移动时过度锁定。

**缺口**：$\varepsilon$、$\lambda$ 的数值；$\varepsilon$ 与一步维持代价的相对强度（结构通道与适应通道的竞争）；产出反馈的静态偏置与遗忘基线的合成形式；边界行为与一般情形的定态（缺口 31）。

## 5 账目、单步期望与原初节点

**单步期望增量**【恒等】：在 $\widetilde R_i\ge0$ 且五类结果概率按 §1 给出的条件下，

$$
\mathbb E[\Delta R_i\mid i]
=-E_i+q_{i,\text{产}}P_i
-q_{i,\text{增}}\sum_{k=1}^{K_i}\rho_i(F_i+k)\,hk
-q_{i,\text{连}}\sum_{t\in\mathcal E_i^\circ}\mu_{i\to t}E_t ,
$$

$$
\mathbb E[\Delta V\mid i]=q_{i,\text{增}}\theta_i,\qquad
\mathbb E[\Delta N_{\rm back}\mid i]=\mathbb E[\Delta\beta_1\mid i]=q_{i,\text{连}}\chi_i,\qquad
\mathbb E[\Delta N_{\rm fwd}\mid i]=q_{i,\text{增}}\theta_i .
$$

余额只通过 $K_i$ 与 $\mathcal E_i^\circ$ 进入各项，故余额下降同时压缩增殖期望支出项的可选上界与连接成功概率。

**增殖成功**【规则】：$1\le k\le K_i$，$F_j=k$、$E_j=hk\le\widetilde R_i$；父节点支付 $E_j$ 并记维持代价 $E_i$；新节点出生层记收入 $I_j^{(\tau)}=E_j$、层余量 $R_j^{(\tau)}=E_j$（不另设初始配额，不执行事件、不扣维持代价），$P_j=hn_j$ 按 $\sigma_E$ 独立抽取，$q_j^{(0)}=(\tfrac13,\tfrac13,\tfrac13)$（与父节点 $q_i$ 无关）。增殖失败不转产出：失败结果已取频率谱值 $f$，同一步内不再取能量谱，产通道恒为 $0$。

**原初节点**【初态设定】：$F_{\rm root}=1$、$E_{\rm root}=h$、初始配额 $R_{\rm root}^{(0)}=h$、$\widetilde R_{\rm root}=0$、$K_{\rm root}=0$，故 $\theta_{\rm root}=0$；初始无其他节点，$\mathcal E_{\rm root}^{\rm c}=\varnothing$，故 $\chi_{\rm root}=0$。按 §4 的定态，根的倾向趋向 $q_{\rm root,\text{产}}^{*}\to1$：根自动转向产出积累；余额攒够使 $K_{\rm root}\ge1$ 后 $\theta_{\rm root}>0$，增殖才成为可能。根的增殖必要条件为 $n_{\rm root}\ge2$。

**沿用不变的结果**【恒等】：定理 A（源节点的代价单调性）、定理 B（新节点、被回节点与利润率差异）、定理 C（共享核守恒）、传递因子 $r_e=E_e/\widetilde R_i^{(\tau,-)}$ 与有向闭路和乐 $\Omega_C=\prod_{e\in C}r_e$、扩大失效（增殖成功只加 1 节点 1 前向边、$\Delta\beta_1=0$；环秩只由连接成功增加）的陈述不含操作概率，在此读法下原样成立，只需作替换

$$
p_{\text{连}}\mapsto q_{i,\text{连}},\qquad
(1-p_{\text{连}})a_i\mapsto q_{i,\text{产}},\qquad
(1-p_{\text{连}})b_i\mapsto q_{i,\text{增}}\theta_i,\qquad
(1-p_{\text{连}})\varphi_i\mapsto q_{i,\text{增}}(1-\theta_i) .
$$

## 6 分工演化

**分工的来源**【定义】：节点间 $\theta_i$（经 $K_i$、$F_i$）与 $\chi_i$（经候选目标集与余额可行目标集）不同，定态倾向 $q_i^{*}$ 不同，操作混合比不同；叠加产出通道的静态偏置 $\delta_i$，出现产出型、增殖型、连接型三类节点；分工由节点自身状态决定，不靠父代传递（子节点一律从 $(\tfrac13,\tfrac13,\tfrac13)$ 起步），遗忘项防止状态移动时过度锁定。分工可读为差异动力学五步链中"差异化"在操作空间上的实现。

**演化序列**【定义】：从同一初值 $q^{(0)}=(\tfrac13,\tfrac13,\tfrac13)$ 出发，分工按如下次序展开：① 新生节点 $\theta_j=\chi_j=0$，第一段生涯只有产出能带来正余额，抽到增殖或连接必失败并可能删点；② 余额与 $K_j$ 越过门槛后 $\theta_j,\chi_j>0$，定态 $q_j^{*}$ 开始偏离纯产出，偏向条件成功率高的一侧；③ 节点间 $F_j$、$n_j$、余额路径与图位置不同，$(\theta_j,\chi_j,\delta_j)$ 不同，$q_j$ 落向不同的 $q_j^{*}$，分化出产出型、增殖型、连接型；④ 已分化的倾向改变后续事件分布与余额，反过来移动 $\theta_j,\chi_j$（结构通道与适应通道耦合），分工随状态流动；⑤ 子节点从等权重新起步，分工不跨代记忆，只在个体生涯内演化。对称初态下 $(\theta_j,\chi_j,\delta_j)$ 全同，无分工；$\chi_j<\theta_j^{2}$ 或 $\theta_j<\chi_j^{2}$ 时退化为两型。

**外部对照**【对照】：强化阈值模型中，执行某任务降低该任务阈值、不执行升高阈值，由此自组织出分工（Bonabeau, Theraulaz & Deneubourg 1996, Proc. R. Soc. Lond. B 263:1565–1569, doi:10.1098/rspb.1996.0229；Theraulaz, Bonabeau & Deneubourg 1998, Proc. R. Soc. Lond. B 265:327–332, doi:10.1098/rspb.1998.0299）；从未分化个体出发也能演化出稳定分工（Behav. Ecol. Sociobiol. 2012, 66:947–957）。win-stay/lose-shift 与"胜增偏好、负降偏好"的累积式（arXiv:2402.16668）给出同类的概率更新读法。这些只作外部数学与行为学对照，不是 CQM 的推导。

**待证命题 C2（分工退化）**：命题 4 只给固定 $\theta_i,\chi_i$ 的边界定态；$\theta_i,\chi_i$ 随余额与图状态变化时，$q_i$ 是否收敛到纯产出顶点 $(1,0,0)$ 及其时间尺度未证，属待证命题 C2。

**缺口**：分工是否稳定出现、倾向的稳态分布与 $\bar\pi$ 的关系（缺口 9、31）。

## 7 分布族的外部对照

- 最大熵 + 约束 $\langle\ln n\rangle=\chi$ 给出幂律 $p_n=n^{-z}/\zeta(z)$，$z>1$（arXiv:1212.5567；New J. Phys. 15 (2013) 043021）。
- zeta 分布 $p_s(x)\propto x^{-s}$ 在 $s>1$ 才可归一；左截断 zeta 即 Hurwitz zeta 分布（arXiv:2104.10548）。
- Galton–Watson 分支过程的灭绝判据（arXiv:1411.2817）沿用既有文档的外部对照口径：一步至多一子的节点弦长期必灭绝，要存活必须一步多子或有外部持续供给。

## 8 缺口（指向既有编号）

| 既有编号 | 此读法涉及的未定项 |
|:---|:---|
| 3 | $\sigma$ 的数值 |
| 9 | 频率分布的稳态（$\sigma$ 与 $s_E$ 的竞争）；分工与 $\bar\pi$ 的关系 |
| 22 | 路径测度与联合／条件分布；给定初态、参数、$\mu$、$\kappa_{\rm sch}$ 后有限步路径测度确定，无限时域极限未给；$\rho_i$ 与 $\sigma_E$ 的数值 |
| 24 | 复谱权 $s=\sigma+i\omega$ 的相位如何进入实利润率；$\sigma$ 作为复谱权实部的谱测度地位 |
| 30 | 能量谱的本征值族与权重指数 $s_E$ 的数值、聚点与量纲锚定；本征值族与代价集同集的读法；亏损层是否允许 |
| 31 | 操作倾向 $q_i$ 的状态依赖形式；$\varepsilon$、$\lambda$ 的数值；$\chi_i$ 与 $\mu_{i\to t}$ 的形状；全局调度核 $\kappa_{\rm sch}$ 与边界行为 |
| 32 | 账目闭环与边界（含删点注销项 $W_\tau$）；$P_i$ 与 $E_i$ 的联合分布；亏损层吸收 |

## 9 不能推出什么

- $\sigma$、$s_E$、$\varepsilon$、$\lambda$ 的数值均未给；$q_i$ 的定态闭式只在关闭产出反馈与遗忘时给出，一般情形只有方程。
- 内部定态解落在单纯形外时的边界行为只给出四个特殊情形，一般边界的稳定性未证。
- 分工是否必然出现、是否稳定未证，只给出机制来源；倾向不跨代记忆（子节点从 $(\tfrac13,\tfrac13,\tfrac13)$ 起步），若节点寿命短于适应时间（$\sim1/\varepsilon$），种群层面能否看到稳定分工未证；子节点出生时 $\theta=\chi=0$，其生涯第一段由产出主导。
- 能量谱本征值族与代价集 $\{hF\}$ 数值同集、独立抽取的读法未证；$\operatorname{Spec}(E)$ 的完整谱测度、聚点与量纲锚定仍未给（缺口 30）。
- 亏损层（$n_i<F_i$）由历史剩余吸收并由 R1 删点：节点的显在由每步维持代价支付，若 $\widetilde R_i<0$ 仍继续显在，就等于因果依然显在而无偿占用现实性；与既有文档缺口 30、32 的账目边界关系见基础篇。
- 全局调度核 $\kappa_{\rm sch}$ 的具体形式未给；给定 $\kappa_{\rm sch}$ 后有限步路径测度唯一，但四个参数本身不选出 $\kappa_{\rm sch}$。
- 结构通道（增殖成功付 $E_j$ → 余额降 → $K_i$ 降 → $\theta_i$ 降）与适应通道（增殖成功 → $q_{i,\text{增}}$ 升）的净效果未算；弛豫振荡是否存在、周期如何未给。
- 此读法的构造未追到发生学或标准数学／物理；本记录不闭合既有文档 §8 的任何缺口状态。
