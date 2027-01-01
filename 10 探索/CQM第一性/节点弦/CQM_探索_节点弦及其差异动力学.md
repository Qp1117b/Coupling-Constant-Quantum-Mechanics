# 节点弦及其差异动力学

节点弦有两套独立本征谱，不能互相代入计算：频率谱与能量谱 $\operatorname{Spec}(E)$；长度与固有时都不是独立谱，只是固定系数倒数像（$L=hc/P$、$\tau=1/F$），只在已确定数据上取等号。其一是频率本征谱：节点固有频率本征值 $F_i$ 与涨落频率本征值 $F_\mathrm{fl}^{(i)}$ 均以频率为量纲（$[F]=T^{-1}$），选定频率单位后取正整数数值，原初节点 $F_\mathrm{root}=1$（该单位下的数值），后节点 $F_j\in\mathbb Z_{>0}$；单位未取只意味着数值未换算到具体单位，不使频率变成无量纲量。这些正整数就是频率算符 $\hat F_v$ 的本征值，频率谱就是本征谱；本征谱超出有限本体的把握，未被把握的剩余部分以增殖释放出去。其二是能量谱：产出操作读取节点 $i$ 的能量本征值 $P_i\in\operatorname{Spec}(E)$，其长度像 $L_i=hc/P_i$ 由固定系数直接给出，不另立一套谱。频率谱只属于频率与固有时：$\rho_i(f)$ 定义在频率本征值族上，谱值是涨落频率本征值 $f=F_\mathrm{fl}^{(i)}\in\mathbb Z_{>0}$（不是偏离值），固有时按 $\tau=1/F$ 同域读；产出与长度不取频率谱。算符关系服从 $[\hat L_e,\hat F_v]=ic$，只给联合不确定性与标度 $c$，不给算符等式 $\hat L=c/\hat F$，函数关系只在已确定数据上取等号。一次非连接操作只取一个谱值，连接操作不取谱值：频率本征谱给出 $\tau_i=1/F_i$ 与固有代价 $E_i=hF_i$（能量刻度）；产出段取产出本征值 $P_i$（长度像 $L_i=hc/P_i$）；频率谱 $\rho_i(f)$ 的谱值是涨落频率本征值 $f=F_\mathrm{fl}^{(i)}\in\mathbb Z_{>0}$，不是偏离值；当 $f>F_i$ 进增殖段时，才由谱值相对固有频率算得偏离（剩余）$k=f-F_i$，且仅增殖成功结果（$1\le k\le K_i$）把 $k$ 作为后节点固有频率 $F_j=k$。产出段（$F_\mathrm{fl}\le F_i$）只取能量谱值，增殖段（$F_\mathrm{fl}>F_i$）只取频率谱并换算偏离 $k$；两谱值不在一步内同时出现。增殖操作内部只有成功、失败两个结果：增殖失败结果（$k>K_i$：不改图、不支付、不改记产出、按层记维持代价 $E_i$）与增殖成功结果（$1\le k\le K_i$：产生后节点 $j$，$F_j=k$、$P_j$ 为能量谱值（与 $E_j$ 是否同值未定）、长度像 $L_j=hc/P_j$，前节点经前向边支付 $E_j=hF_j=hk$）都占一次事件机会并推进层号；增殖失败不得在同一步转成产出。连接操作内部也只有成功、失败两个结果：给定连接操作时，节点 $i$ 在产出候选集 $\mathcal E_i^\mathrm{c}=\{t\ne i:E_t\le P_i\}$ 上按目标选择核 $\mu_{i\to t}$ 选择目标；选中余额可支付的目标 $t\in\mathcal E_i^\circ=\{t\in\mathcal E_i^\mathrm{c}:E_t\le\widetilde R_i\}$（其中 $\widetilde R_i=R_i^{H,(-)}-E_i$ 为扣去本步维持代价后的可动用余额）才成功，建回边并支付 $E_{i\to t}=E_t$；选中不可支付目标或候选集为空则失败，不建边、不支付、不增收入、只记维持代价并推进层号。记给定连接操作时的成功条件概率 $\chi_i=\sum_{t\in\mathcal E_i^\circ}\mu_{i\to t}$，则 $p_{\text{连}}^{\text{成}}=p_{\text{连}}\chi_i$、$p_{\text{连}}^{\text{败}}=p_{\text{连}}(1-\chi_i)$。产出、增殖、连接三种原子操作互斥且总概率为 $1$；增殖与连接各自的成功、失败子概率分别求和还原为对应操作的总概率。以下 §2–§7 的等式与序关系只要未标明算符关系，全部是 $c$-数恒等式、定义或机制；账目一律按能量刻度书写（产出 $P$、代价 $E=hF$，同为能量直接加减），长度像 $c/F$ 与 $L=hc/P$ 只在长度像／量纲讨论里出现，不进账目。算符的宽度与本征谱中心值的关系见 §1、§2。每个频率本征值 $n$（固定频率单位下的整数数值）都带复谱权 $W_n(s)=c\,n^{-s}=c\,n^{-\sigma}e^{-i\omega\ln n}$（$s=\sigma+i\omega$）；复数是整数频率本征值的谱描述，不是质数化才引入的附加结构。真正需要由演化回答的是阈值内纯质数幂槽位完备 $\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)$ 与槽位权重条件；满足阈值槽位完备并每个不同槽位 $(p,k)$ 按 $\ln p$ 计权一次即可使用 $\psi(x)$。零点谱与显式公式右端不属于该判据；配对—提升—零点对应不再作为已给定机制，RH／GRH 也不作为本模型的内部结论或相变条件。质数幂生成的主候选机制是质数节点量子-声子化：原子化达到完全孤立极限（或相应粗粒化）后以占据数 $(k_p)$ 标记并线性化为玻色型 Fock 空间，单模槽位记录 $p^{k_p}$（$p^k$ 表示频率为 $p$ 的节点弦占据第 $k$ 个槽位，不是频率值）；其真空态、归一化、选择定则与记忆核耦合未证，归临-26。

主动边上以事件前可动用余额作乘积传递：成功主动边 $e:i\to j$ 的支付额为 $E_{i\to j}$（前向边 $E_{i\to j}=E_j$，回边 $E_{i\to t}=\min(E_t,P_i)$），以源节点事件前可动用余额 $\widetilde R_i^{(\tau,-)}=R_i^{H,(\tau,-)}-E_i>0$ 定义 $r_{ij}=E_{i\to j}/\widetilde R_i^{(\tau,-)}\in(0,1]$，留存份额 $1-r_{ij}$；沿主动路径取乘积 $\prod_er_e$，有向闭路取和乐 $\Omega_C=\prod_{e\in C}r_e$。分配—乘积传递规则 R2 不以层总额 $B_i=P_i+I_i$ 作分母，也不改变定义 16、19 的支付与账目；它给出差异动力学的完整乘积传递机制，并作为有限图闭路和乐的乘积根据；纯质数幂槽位完备与槽位计权判据见 §7.4，不由逐边 R2 校准给出；主链的回边代价单调性、共享核守恒与环秩归属不依赖 R2。另记层总额 $B_i=P_i+I_i$ 与流量吸收比 $\rho_{ij}=E_{i\to j}/B_i$（仅用于层内流量分解，不是 R2 因子）。记账以 $P$ 为向量：按历史层 $\tau$（全局步号，原初节点初始层为 $\tau=0$）逐层记产出、维持、收入、支出，剩余 $R_i^{H}$ 是四者的历史总和；一份产出可流向三条通道——维持、收入（获得他人供给）、支出（主动供给他人）——不预设哪一条固定；原初节点不设例外。差异化对象取利润率 $\pi_i=R_i^{H}/D_i$，经正利润率势 $Y_i=1+\pi_i$ 作乘性对齐；频率势与复谱变量的对照在 §7.4 的频率—算术链中给出（只作相变前机制对照）。§7 把节点弦对到差异动力学（`00 第一性研究/01_差异动力学（统一相变链条）.md`）的 $X$–$N$–$S$–$F$ 四元组与五步链上，推至回边代价几何、全局共享核 $\mathcal K(t)$、收支张量、五通道配对代数（A4 与 $C_4$，§7.5–7.6）、概率—历史分层与算术侧边界；算术侧只保留阈值内纯质数幂槽位完备与 $\psi(x)$ 判据，显式公式零点谱不属主线。五步差异动力学链是一般动力学规律；指定的元对象是差异化对象、扩大化对象、系统与形式，其中系统指由节点构成的总和；系统状态、具体形式实现、数值参数与初态不属于差异动力学；乘积传递与闭环和乐属于完整动力学机制，质数幂完备与权重为待推判据；未闭合处列入 §8。

## 0 记号与边角色

| 记号 | 含义 |
| :--- | :--- |
| $\vec e$、$e_r$ | 节点间的因果边表 $\vec e=(e_1,e_2,\dots)$（有限非空、可多条）；这里的“向量”仅指按边索引的列，不是几何空间中的向量，不预设内积、夹角或所在空间；边只带有向性、相对节点的主动/被动正负角色、支付代价与重数，含节点发出的主动边与节点接收的被动边；因果边属于节点间关系，不列入节点弦定义 |
| $F_i$ | 节点固有频率本征值（量纲 $T^{-1}$；选定频率单位后取正整数数值）；属于频率本征谱；原初节点 $F_\mathrm{root}=1$（该单位下的数值），后节点 $F_j\in\mathbb Z_{>0}$；出生固定；有限本体只把握部分本征谱，剩余经增殖释放 |
| $c$ | 归一化常数与不对易标度；代价 $E_i=hF_i$ 的长度像为 $c/F_i$（$E_i\cdot c/F_i=hc$）；$L$ 与 $F$ 之间只有 $[\hat L_e,\hat F_v]=ic$，不写逐点乘积 $L_iF_i=c$ |
| $\tau_i$ | 节点固有时；$\tau_i=1/F_i$ |
| $E_i$ | 能量刻度下的固有代价：$E_i:=hF_i$；每个事件步必付的维持代价，亦为前向边供给额与被回边支付额；长度像 $c\tau_i=c/F_i$ 只在长度像／量纲讨论里用，不进账目 |
| $L_i^\text{固有}$ | 节点固有长度像（定义在 $\mathbb Z_{>0}$ 上；粗略物理图像称“弦长”）：$L_i^\text{固有}=hc/E_i^\text{固有}=c/F_i$（已确定数据时）；只在长度像／量纲讨论里用，不进账目 |
| $L_e$ | 连接代价长度像（定义在 $\mathbb Z_{>0}$ 上；连接弦长或连接直线均为粗略物理图像）：$L_e=hc/E_e=c/F_e$（前向边取 $E_e=E_j$、回边取 $E_e=E_t$）；只在长度像／量纲讨论里用，不进账目 |
| $m_i$、$m_i^{(\tau)}$ | 五通道账目的持分量（持通道流量）：$m_i\equiv E_i=hF_i$，每个事件步必付、不随通道变（失败层亦记）；逐层 $m_i^{(\tau)}:=E_i\mathbf 1_{\{i\in A_\tau\}}$（出生层为 $0$）。$E$ 用于代价、支付、预算与比较（$E_i=hF_i$、$E_{i\to j}$、$P_i\ge E_i$），$m$ 用于五通道账目及其导出的向量（$R_i^{H}=P_i+I_i-O_i-m_i$ 等）；频率谱的谱值记 $f$，不带下标的 $m$ 只作持通道流量 |
| $F_\mathrm{fl}^{(i)}$（简写 $F_\mathrm{fl}$） | 节点 $i$ 自己那次涨落的频率本征值（正整数），即频率谱 $\rho_i(f)$ 的谱值 $f=F_\mathrm{fl}^{(i)}$；$F_\mathrm{fl}^{(i)}\le F_i$ 属产出段（走产出操作，取能量谱），$F_\mathrm{fl}^{(i)}>F_i$ 属增殖段（走增殖事件；由偏离 $k=F_\mathrm{fl}^{(i)}-F_i$ 与上界 $K_i$ 判成功或失败；$k$ 不是频率谱的谱值） |
| $\rho_i(f)$ | 节点 $i$ 的频率谱（涨落型）概率质量（分布在正整数谱值上）：$\rho_i(f)\ge0$、$\sum_{f\ge1}\rho_i(f)=1$；$f$ 是涨落频率本征值本身，不是偏离值 |
| $L_i$ | 产出的长度像，$L_i=hc/P_i$（固定系数倒数，已确定数据时直接算出）；$P_i\in\operatorname{Spec}(E)$ 是产出操作读到的能量本征值，产通道流量按能量刻度记 $P_i$，$L$ 不独立成谱、不进账目；下标只标节点；只在产出操作写入 |
| $\operatorname{Spec}(E)$、$\operatorname{Spec}(L)$ | 独立成谱的是 $\operatorname{Spec}(E)$（能量本征谱，产出值 $P$ 取它的本征值；固有代价 $E=hF$ 是能量刻度）；$\operatorname{Spec}(L)=hc/\operatorname{Spec}(E)$ 是其固定系数倒数像，不独立；频率谱只定义在频率与固有时上（$\rho_i(f)$、$\tau=1/F$），$\operatorname{Spec}(E)$ 不是频率谱 |
| $K_i$ | 增殖上界（能量刻度）；$K_i:=\lfloor(\widetilde R_i)_+/h\rfloor$，其中 $\widetilde R_i:=R_i^{H,(-)}-E_i$ 为扣去本步维持代价后的可动用余额；$\widetilde R_i<h$ 时 $K_i=0$；成功增殖当且仅当 $1\le k\le K_i$（$hk=E_j\le\widetilde R_i$）；$k>K_i$ 付不起，属增殖失败结果；连接可支付条件不在上界内，由连接操作的成功条件判定（§4） |
| $a_i,\varphi_i,b_i$ | 非连接分支的频率谱三个谱段条件权重：产出段 $a_i=\sum_{f=1}^{F_i}\rho_i(f)$，增殖成功段 $b_i=\sum_{k=1}^{K_i}\rho_i(F_i+k)$（$K_i=0$ 时为空和 $0$），增殖失败段 $\varphi_i=1-a_i-b_i$；$a_i+\varphi_i+b_i=1$。增殖操作内部只有成功、失败两种结果，不含产出 |
| $p_{\text{产}},p_{\text{增}},p_{\text{连}}$ | 三原子操作概率；$p_{\text{产}}=(1-p_{\text{连}})a_i$，$p_{\text{增}}=(1-p_{\text{连}})(\varphi_i+b_i)$，$p_{\text{连}}$ 为连接操作总概率；$p_{\text{产}}+p_{\text{增}}+p_{\text{连}}=1$ |
| $p_{\text{增}}^{\text{成}},p_{\text{增}}^{\text{败}},p_{\text{连}}^{\text{成}},p_{\text{连}}^{\text{败}}$ | 增殖与连接的子概率：$p_{\text{增}}^{\text{成}}=(1-p_{\text{连}})b_i$、$p_{\text{增}}^{\text{败}}=(1-p_{\text{连}})\varphi_i$，$p_{\text{增}}^{\text{成}}+p_{\text{增}}^{\text{败}}=p_{\text{增}}$；$p_{\text{连}}^{\text{成}}=p_{\text{连}}\chi_i$、$p_{\text{连}}^{\text{败}}=p_{\text{连}}(1-\chi_i)$，$p_{\text{连}}^{\text{成}}+p_{\text{连}}^{\text{败}}=p_{\text{连}}$，其中 $\chi_i$ 由余额可行目标集与目标选择核给出（§3–§4） |
| $s$、$\sigma$、$\omega$ | 整数频率本征值的复谱参数 $s=\sigma+i\omega$；$W_n(s)=c n^{-s}=c n^{-\sigma}e^{-i\omega\ln n}$；$s=1$ 给跨谱参考值；不是另一层本体 |
| $W_n(s)$ | 整数频率本征值 $n$ 的复谱权 $W_n(s)=c n^{-s}$；$s=1$ 的 $c/n$ 是跨谱归一化参考（约定），不是能量谱的定义（§7.4） |
| $\operatorname{Spec}_F(V),\ Z_F(s)$ | 频率值支撑（不同频率值集合）与按频率值计权的有效频率谱；$Z_F(s)=\sum_{n\in\operatorname{Spec}_F(V)}W_n(s)$，同一频率的多个节点只计一次（§7.4）；供 $\zeta$ 侧对照，不充当 $\psi$ 的槽位判据 |
| $\mathcal O_{\mathrm{pow}}(t),\ \psi_F(X)$ | 纯质数幂槽位占据集与代表频率对数权重和；槽位记录 $p^k\leftrightarrow(p,k)$ 表示频率为 $p$ 的节点占据第 $k$ 槽位，不是频率值 $p^k$（§7.4） |
| $E_{i\to j}$ | 主动边支付额（能量）；前向边 $E_{i\to j}=E_j$，回边 $E_{i\to t}=\min(E_t,P_i)$，在候选目标集 $\mathcal E_i^\mathrm{c}$ 上 $E_{i\to t}=E_t$ |
| $B_i$、$R_i^{H,(\tau,-)}$、$\widetilde R_i^{(\tau,-)}$、$r_{ij}$、$r_C$ | 层产出收入总额 $B_i=P_i+I_i$（$I_i$ 为该层收入）；事件前历史剩余 $R_i^{H,(\tau,-)}=R_i^{H,(\le\tau-1)}$；事件前可动用余额 $\widetilde R_i^{(\tau,-)}=R_i^{H,(\tau,-)}-E_i$；成功主动边传递因子 $r_{ij}=E_{i\to j}/\widetilde R_i^{(\tau,-)}$；路径／有向闭路乘积 $r_C=\prod_{e\in C}r_e$ |
| $Y_i$、$\eta$、$Z_i$ | 正利润率势（§6 单层口径）$Y_i=1+\pi_i^{(\tau)}=B_i/D_i^{(\tau)}$；频率势系数 $\eta>0$ 与传递缺陷 $Z_i=Y_iF_i^s/\eta$ 是 §7.4 的机制对照（具体参数与桥接校准待推） |
| $\lambda_e$、$\Lambda_C$、$\Omega_C$ | 边对数分配比 $\lambda_e=\ln r_e$；环和乐 $\Lambda_C=\sum_{e\in C}\lambda_e$；$\Omega_C=\prod_{e\in C}r_e=e^{\Lambda_C}$ |
| $P_i$、$P_i^{(\tau)}$ | 产出操作读取的能量谱本征值 $P_i\in\operatorname{Spec}(E)$；第 $\tau$ 层记 $P_i^{(\tau)}$，历史向量 $\mathbf P_i=(P_i^{(\tau)})_\tau$ |
| $I_i^{(\tau)}$ | 第 $\tau$ 层的收入：回边获得；若节点 $i$ 在该层出生，另含前向边出生供给 $E_i$ |
| $O_i^{(\tau)}$ | 第 $\tau$ 层的支出（前向支付＋回边支付） |
| $R_i^{(\tau)}$ | 第 $\tau$ 层剩余；对执行事件的节点 $R_i^{(\tau)}=P_i^{(\tau)}+I_i^{(\tau)}-O_i^{(\tau)}-m_i$（$m_i\equiv E_i$，每个事件层维持代价均为 $E_i$，失败层亦记）；仅在出生层接收出生供给的节点该层不执行事件、不扣维持代价，取 $R_i^{(\tau_i)}=E_i$ |
| $R_i^\mathrm{in}$ | 初始配额：原初节点 $R_\mathrm{root}^\mathrm{in}=h$；非根节点 $R_j^\mathrm{in}=0$，其出生层获得的前向出生供给记 $I_j^{(\tau_j)}=E_j$、出生层余量 $R_j^{(\tau_j)}=E_j$ |
| $R_i^{H}$ | 剩余历史总和；$R_i^{H}=\sum_{\tau\ge 0}R_i^{(\tau)}$（根的初始层 $R_\mathrm{root}^{(0)}=E_\mathrm{root}$，其余为各事件层与出生层之和） |
| $R_i^{H,(-)}$、$\widetilde R_i$ | 事件前持有的历史剩余 $R_i^{H,(-)}=R_i^\mathrm{in}+\sum_{\text{既往事件层}}R_i^{(\tau)}$；可动用余额 $\widetilde R_i:=R_i^{H,(-)}-E_i$（本步维持代价先扣）；$\widetilde R_i<0$ 时按删点规则 R1 删除节点及其前向子树并注销终局余额；增殖上界与连接可支付目标均以 $\widetilde R_i$ 为界 |
| $D_i$ | 总付出；单层 $D_i^{(\tau)}=E_i+O_i^{(\tau)}$（按执行事件层计），历史总付出 $D_i=\sum_{\tau\in A}(E_i+O_i^{(\tau)})$，$A$ 为节点实际执行过的事件层集 |
| $\pi_i$ | 利润率；历史 $\pi_i=R_i^{H}/D_i$，单层 $\pi_i^{(\tau)}=R_i^{(\tau)}/D_i^{(\tau)}$；差异化对象 $X$ |
| $\bar\pi$ | 平均利润率；$\bar\pi=\sum_iR_i^{H}/\sum_iD_i$ |
| $\tau$ | 历史层（全局步号）；原初节点初始层为 $\tau=0$，第 $n$ 个全局步的层号为 $\tau=n$；不是前向树上的因果深度 |
| $\mathrm{ch}(i)$ | 后节点集（前向边目标） |
| $T(i)$ | 回边目标集；回边入度 $\nu_i=\#\{k:i\in T(k)\}$ |
| $\mathcal E_i$、$\mathcal E_i^\mathrm{c}$、$\mathcal E_i^\circ$ | 产出可容纳集 $\mathcal E_i=\{t:E_t\le P_i\}=\{t:hF_t\le P_i\}$；候选目标集 $\mathcal E_i^\mathrm{c}:=\mathcal E_i\setminus\{i\}$；余额可行目标集 $\mathcal E_i^\circ:=\{t\in\mathcal E_i^\mathrm{c}:E_t\le\widetilde R_i\}$ |
| $A_i$ | 主动支付总额；$\sum_{j\in\mathrm{ch}(i)}E_j+\sum_{t\in T(i)}E_{i\to t}$ |
| $P_{\mathrm{net},i}$ | 单层产出余额；$P_{\mathrm{net},i}=P_i-A_i$ |
| $V,N_e,N_\mathrm{fwd},N_\mathrm{back}$ | 当前存活图的节点数、总边数、前向边数、回边数；$N_\mathrm{fwd}=V-1$ |
| $\beta_1$ | 当前存活图的环秩；$\beta_1=N_\mathrm{back}$ |
| $N_\mathrm{dead},W_\tau$ | 累计删去节点数；第 $\tau$ 步删点注销的终局余额，$W_\tau:=\sum_{v\in T_i}R_v^{H,(\le n-1)}$（$\tau=n$，$T_i$ 为删点前前向子树） |
| $V_s$ | 结构上无出向回边资格的节点数，即候选目标集 $\mathcal E_i^\mathrm{c}=\mathcal E_i\setminus\{i\}=\varnothing$ 的节点数 |
| $\mu_{i\to t}$、$\chi_i$ | 目标选择核与连接条件成功概率：$\mu_{i\to t}$ 定义在候选目标集 $\mathcal E_i^\mathrm{c}$ 上（$\mathcal E_i^\mathrm{c}\ne\varnothing$ 时 $\sum_{t\in\mathcal E_i^\mathrm{c}}\mu_{i\to t}=1$）；$\chi_i:=\sum_{t\in\mathcal E_i^\circ}\mu_{i\to t}$ 为给定连接操作时的成功条件概率，$\mathcal E_i^\mathrm{c}=\varnothing$ 时 $\chi_i=0$；条件成功落点分布为 $\mu_{i\to t}/\chi_i$（$\chi_i>0$） |
| $\kappa_\mathrm{sch}(i\mid\xi)$ | 全局调度核：给定当前状态 $\xi$ 时选中存活节点 $i$ 执行事件的概率；满足归一化，具体形式待推；不是既有系数 $\kappa$ |
| $\ell_i$ | 节点 $i$ 所在环的环长 |
| $p_P$ | 种群中 $P$ 的分布；只用于平均与统计 |
| $\epsilon$、$\epsilon_i^\mathrm{eco}$ | 结构消亡率、供需消亡率 |
| $\kappa$、$\kappa'$ | 系数 |
| $\psi_i$、$\sigma_i$ | 净流 $\psi_i=R_i^{H}-P_i$；节点源 $\sigma_i=\psi_i/D_i$ |
| $\mathcal K(t)$、$\lambda$ | 全局共享记忆核（$\int_0^\infty \mathcal K=1$）与平均化率 |
| $T^{(\tau)}_{ij}$ | 收支张量（层 $\tau$）：毛额 $i\to j$（$i\ne j$）；对角仅在节点 $i$ 于该层执行事件时取 $T^{(\tau)}_{ii}=m_i$，仅接收出生供给的出生层取 $0$（§7.5） |
| $S^{(\tau)}_{ab}$ | 往来张量（对称）；$S^{(\tau)}=T^{(\tau)}+T^{(\tau)\top}$，$S^{(\tau)}_{ii}=2T^{(\tau)}_{ii}$ |
| $J^{(\tau)}_{ab}$ | 净流张量（反对称）；$J^{(\tau)}=T^{(\tau)\top}-T^{(\tau)}$，边 $a\to b$ 权 $E_e$：$J^{(\tau)}_{ab}=-E_e$，$J^{(\tau)}_{ba}=+E_e$ |
| $G_{ab}$ | 耦合矩阵；$G_{ab}=T_{ab}+T_{ba}$（$a\ne b$），$G_{aa}=0$；单向时 $=\lvert J_{ab}\rvert$ |
| $B^{(\tau)}_{ab}$、$\star$ | 闭合平衡收支张量（$\hat V=V\cup\{\star\}$）与储层顶点 |
| $\mathcal T_{a_1\cdots a_N}$ | $N$ 腿张量化；$u^{(r)}(e)$ 为交易 $e$ 在第 $r$ 腿的标签 |
| $H$、$e_a$ | 五通道零和流空间 $H=\{x\in\mathbb R^5:\sum_ax_a=0\}\cong\mathbb R^4$；通道按 产、持、收、支、余 排列（持＝维持代价流量 $m$，$m_i\equiv E_i=hF_i$）；$e_a$ 为 $\mathbb R^5$ 标准基：产、持、余对应单位向量（无方向），收、支对应有向向量（支为流出、收为流入，净流沿 $e_\text{收}-e_\text{支}$） |
| $\alpha_{ab}$、$\alpha_r$ | 配对向量／正根 $e_a-e_b\in H$（10 个）与单根（4 个） |
| $\Pi_{ab}$、$\Theta_{\mu\nu}$ | 配对张量 $(e_a-e_b)^{\otimes2}$；$\Theta=\sum_{a<b}w_{ab}\Pi_{ab}\in\mathrm{Sym}^2H$（$4\times4$ 对称）；十分量 $\leftrightarrow$ 十类配对，见 §7.6 |
| $C_4$ | A4 嘉当矩阵（$4\times4$）；$C_4=(\alpha_r\cdot\alpha_s)=2I-A_{A_4}$，$\det C_4=5$ |
| $\Xi_{ab}$ | 节点对张量入口；$\Xi_{ab}=G_{ab}+\delta_{ab}E_a$（$V\times V$，与 $\Theta$ 不同载体） |
| $\mathcal F_t$、$\mathcal O_t$ | 已实现事件 $\sigma$-代数与可观测部分 |
| $(x)_+$、$\mathbf 1_{\{\cdot\}}$ | 正部 $\max(x,0)$ 与示性函数 |

**边角色**

因果边连接别的节点，不是节点弦自身的定义部分。同一节点可有多条因果边，按该节点收成因果边表 $\vec e=(e_1,e_2,\dots)$（有限非空、可多条）；这里的“向量”仅指按边索引的列，不是几何空间中的向量，边不预设内积、夹角或所在空间，只带有向性、相对节点的主动/被动正负角色、支付代价与重数：节点发出的为主动边，节点接收的为被动边。

- 主动边：节点发出、相对该节点为付出（记负）的边；含前向边与回边。
- 前向边：前节点 $i$ 到后节点 $j$，支付后节点的固有代价 $E_j$；每个后节点恰一条（生成树前提）。
- 回边：节点 $i$ 到被回节点 $t\in\mathcal E_i^\circ$（先满足产出容纳 $t\in\mathcal E_i^\mathrm{c}$，再满足余额可支付 $E_t\le\widetilde R_i$），支付被回节点的固有代价 $E_t$，实际额为 $E_{i\to t}=\min(E_t,P_i)$（在候选集上 $E_{i\to t}=E_t$）；除候选目标集 $\mathcal E_i^\mathrm{c}=\varnothing$ 的节点（计入 $V_s$）外，长期统计上每个节点至少一条，含原初节点，可多条、不设上限；自环单列为自环骨架，不计入连接所建回边。
- 被动边：节点接收、相对该节点为获得（记正）的边；含前向获得与回边获得。
- 剩余（F）：涨落频率本征值高出固有频率的部分 $k=F_\mathrm{fl}-F_i$，是由谱值换算出的偏离量，不是频率谱的谱值本身，是节点把握不住的那部分频率。
- 产出（P）：产出操作读到 $P_i\in\operatorname{Spec}(E)$，其长度像 $L_i=hc/P_i$ 由固定系数给出（已确定数据时），下标只标节点，不由 $F_i$ 计算，也不写成 $c/F_i$；它是节点在该层的产出与支付算术量（产通道流量），与代价 $E_i=hF_i$ 是否同值未定。复谱权 $W_n(s)$ 是频率本征值的谱描述，不另设复层。
- 三条去向：维持代价 $E_i$（每个事件步必付，与走哪个通道无关）、收入 $I_i$、支出 $O_i$（按被支付方的 $E$ 计）；产出与收入共同承担维持与支付。
- 余额与剩余：$P_{\mathrm{net},i}=P_i-A_i$ 是单层留存读数；$R_i^{H}=R_i^\mathrm{in}+\sum_{\tau\in A}R_i^{(\tau)}$ 是历史总和。
- 利润率：$\pi_i=R_i^{H}/D_i$，$D_i=\sum_\tau(E_i+O_i^{(\tau)})$ 为历史总付出（单层为 $E_i+O_i^{(\tau)}$）。

**能量刻度**：$\tau_i=1/F_i$（固有时）、$E_i=hF_i$（维持代价与供给支付额，能量刻度）、$F_\mathrm{fl}^{(i)}$（自身涨落频率，正整数）、$P_i$（能量谱值，产出操作写入）；长度像 $c\tau_i=c/F_i$ 与 $L_i=hc/P_i$ 只在长度像／量纲讨论里用，不进账目；$E_i$ 就是每个事件步必付的维持代价，余量零点在 $P_i=E_i$（即 $P_i=hF_i$，零利润）；$P_i$ 与 $E_i$ 是否同值未定。

**生成树前提（H1，计数用）**【前提】：每个非根节点恰有一条入向前向边，前向边构成以原初节点为根的生成树；$N_\mathrm{fwd}=V-1$，全图连通。

**全局调度与层号（H3）**【规则】：取离散全局步 $n=0,1,2,\dots$，$n=0$ 为初态；对 $n\ge1$，以 $\xi_{n-1}$ 记第 $n-1$ 步结束后的状态（$\xi_0$ 为初态），层号取 $\tau=n$（全局步号，不是前向树因果深度）。每步按全局调度核 $\kappa_\mathrm{sch}(i\mid\xi_{n-1})$ 从当前存活节点中选一个节点执行一次事件；其余存活节点该步不执行事件、不扣维持代价、不更新倾向；但作为成功连接目标节点的存活节点按定义接收收入并更新其余额与层账目。新节点若在第 $n$ 步出生，记入出生层 $n$，但出生步不执行事件、不扣维持代价，最早在第 $n+1$ 步被调度。$\kappa_\mathrm{sch}$ 满足 $\kappa_\mathrm{sch}(i\mid\xi)\ge0$、$\sum_{i\in V(\xi)}\kappa_\mathrm{sch}(i\mid\xi)=1$；其具体形式待推，$\kappa_\mathrm{sch}(i\mid\xi)=1/|V(\xi)|$ 只是可运行的最简模板。

**删点规则 R1（规则）**【规则】：若按规则 H3 被选中的存活节点 $i$ 满足 $\widetilde R_i<0$，该步不抽操作、不抽谱值、不记维持代价、不更新节点倾向参数，直接删除前向树中以 $i$ 为根的子树 $T_i$：删除 $T_i$ 的全部节点及至少一个端点属于 $T_i$ 的回边；删除父节点到 $i$ 的入向前向边（若 $i$ 为根则 $T_i=V$，整图删空并进入空图吸收态）；被删节点的终局余额记为 $W_\tau:=\sum_{v\in T_i}R_v^{H,(\le n-1)}$（$\tau=n$，$T_i$ 为删点前前向子树），从活动账目注销。删除后剩余非空图仍满足 H1，所有候选集与可行集立即只在当前存活节点集上计算。R1 的物理依据：节点的显在由每步维持代价支付；若 $\widetilde R_i<0$ 仍允许节点继续显在，就等于因果依然显在而无偿占用现实性（白嫖现实性），故必须退出活动图并注销余额。

## 1 节点弦的定义

**定义**【定义/指定】：节点弦是因果节点的存在形态，不是弦论的弦：

$$
\mathfrak{s}=(v;\hat E_v,\hat F_v),
$$

由因果节点 $v$、节点代价能量算符 $\hat E_v$（存在论代价算符，代价是能量）、再生产频率算符 $\hat F_v$（存在论重量算符）构成。因果边连接别的节点，含主动边与被动边，是边表形式向量、可多条，属节点间关系，不列入节点弦定义；因果边不预设几何空间，只带有向性、正负角色与代价。$\hat E_v$ 的谱给出能量本征值；节点 $i$ 的产出谱值 $P_i$ 在产出操作读取，其长度像 $L_i=hc/P_i$（已确定数据时）只在长度像／量纲讨论中出现，不充当存在论代价算符。

**粗略物理图像**【非定义性描述】：节点弦的粗略物理图像是一根弦：弦按该节点的固有频率 $F_v$ 振动，振动源指定在弦的一个端点（节点端），另一端不另设振源。“弦”“弦长”“单频振动”都只是粗略物理图像，不是数学定义，也不是模型假设。节点自身只有定义在频率取值集 $\mathbb Z_{>0}$ 上的长度像（节点固有长度像 $L_i^\text{固有}=c/F_i$，“弦长”只是它的粗略物理图像）；此图像不引入弦论的额外维或端点规范荷载体，也不把长度像另立为独立代价算符；能量刻度下固有代价仍记 $E_i^\text{固有}=hF_i$，产出侧的长度像仍为 $L_i=hc/P_i$。长度像不作算符等式使用；产出侧长度像 $L_i=hc/P_i$ 不由节点长度像给出。

**算符关系与两套本征谱**【定义/指定】：节点代价能量算符 $\hat E_v$ 与节点固有时 $\hat T_v$ 构成能量—时间共轭对，满足 $[\hat E_v,\hat T_v]=i\hbar$；几何侧因果边长度算符 $\hat L_e$ 与节点频率算符 $\hat F_v$ 满足规定一 $[\hat L_e,\hat F_v]=ic$。两对共轭均不能同时取定，这不取消独立成谱的两套：频率谱就是 $\hat F_v$ 的本征谱（本征值 $F_i$，选定频率单位后取正整数）；产出侧独立成谱的是能量谱 $\operatorname{Spec}(E)$，产出操作读到能量本征值 $P_i$。长度不是第三套谱：$L_i=hc/P_i$ 是固定系数的倒数像，作为已确定数据时直接算出；固有时 $\tau_i=1/F_i$ 同理，是频率的倒数像。所以本征谱只有两套——$\operatorname{Spec}(F)$ 与 $\operatorname{Spec}(E)$——长度与固有时都寄生其上。$\hat L_e$ 与 $\hat F_v$ 之间不能写成算符等式 $\hat L_e=c\,\hat F_v^{-1}$（那会使对易子为零），也不能把 $F_i$ 与 $L_i$ 当作同一同时本征态上的配对值；$c$ 只作不对易标度；代价刻度是能量 $E_i=hF_i$，长度像 $c/F_i$ 只在长度像讨论里用。节点固有频率 $F_i$（频率量纲；原初节点 $F_\mathrm{root}=1$，后节点 $F_j\in\mathbb Z_{>0}$）给出固有时 $\tau_i=1/F_i$ 与固有代价 $E_i=hF_i$（能量刻度）；长度像 $c/F_i$ 只在长度像讨论里用。频率谱只属于频率与固有时：$\rho_i(f)$ 的谱值是涨落频率本征值 $f=F_\mathrm{fl}^{(i)}\in\mathbb Z_{>0}$（不是偏离值），只在增殖段由其换算偏离 $k=f-F_i$，且仅增殖成功结果（$1\le k\le K_i$）把 $k$ 作为后节点频率本征值。频率本征谱超出有限本体的把握，未被把握的剩余部分以增殖释放出去；从“超出把握”到 $k$ 的分布仍列入 §8。复谱权 $W_n(s)$ 与素因子分解是同一整数频率本征值的另两种读法，在 §7.4 展开。

**能量谱**【定义】：独立成谱的是 $\operatorname{Spec}(E)$，谱值由 E 自己的量子数标定，节点 $i$ 在产出操作读到的 $P_i\in\operatorname{Spec}(E)$；$i$ 只标节点，不标谱。长度是它的固定系数倒数像 $L_i=hc/P_i$，不独立成谱。$\operatorname{Spec}(E)$ 不是频率谱 $\rho_i(f)$——频率谱只定义在频率与固有时上。

**两对共轭、两个标度**【定义/指定】：节点弦有两对共轭关系，各自带一个标度——

$$
[\hat E,\hat T]=i\hbar\ \Longrightarrow\ \Delta E\,\Delta T\ge\frac{\hbar}{2},
\qquad
[\hat L,\hat F]=ic\ \Longrightarrow\ \Delta L\,\Delta F\ge\frac{c}{2}.
$$

$\hbar$ 管能量—时间对，$c$ 管长度—频率对。配对必须跨侧：$E$ 与 $T$ 成对、$L$ 与 $F$ 成对；同侧配对（$E$ 与 $L$、$F$ 与 $T$）是函数关系，对易子为零，不构成不对易。两对天然跨扇区——$(E,T)$ 把能量侧的 $E$ 与增殖侧的 $T$ 绑在一起，$(L,F)$ 把产出侧的 $L$ 与增殖侧的 $F$ 绑在一起——所以“一步只做一件事”的互斥与这两条不等式是同一事实的两种说法。

**固有层与谱层必须分开**【定义/指定】：固有层全是确定的数，可以取等号：固有代价 $E_i^\text{固有}=hF_i$、固有时 $\tau_i=1/F_i$、乘积 $E_i^\text{固有}\tau_i=h$、固有长度 $L_i^\text{固有}=hc/E_i^\text{固有}=c/F_i$。谱层只作倒数像，不取算符等号：$\operatorname{Spec}(L)=hc/\operatorname{Spec}(E)$、$\operatorname{Spec}(\hat T)=1/\operatorname{Spec}(F)$，且 $\hat L\ne hc/\hat E$、$\hat T\ne1/\hat F$——否则对应的对易子归零。独立成谱的只有 $E$ 与 $F$；$L$ 与 $\hat T$ 分别由 $E$ 与 $F$ 的固定系数倒数给出。因此 $E=hF$ 只在固有层成立、在谱层不成立，$L=c/F$ 也只在固有层成立、在谱层不成立。频率谱只在频率与固有时这一侧（$\rho_i(f)$ 与 $\tau=1/F$），能量与长度不设频率谱。

**谱概率分布假设**【模型假设】：频率谱 $\rho_i(f)\propto f^{-\sigma}$ 与能量谱 $\sigma_E(n)\propto n^{-s_E}$ 都是选定的概率分布假设，不是从节点弦定义、两对共轭、三原子规则或五步链唯一推出的形式；$\sigma,s_E$ 只在各自幂律族内有参数意义。也可假设无参数固定谱分布形式；此时 $\sigma,s_E$ 退出参数表，只剩 $\varepsilon,\lambda$ 两个数值参数（离散规则下二者独立；小步长连续极限下定态只依赖比值 $\lambda/\varepsilon$，$\lambda=0$ 时 $\varepsilon$ 只定弛豫速度），所选固定分布须自行满足支撑、归一化与所需矩条件。保持两谱独立、支撑与归一化时，更换频率谱分布改变 $\theta_i$、谱段权重 $(a_i,\varphi_i,b_i)$、新节点 $F_j$ 的分布以及增殖与存活数值，更换能量谱分布改变 $P_i$、$\delta_i=\operatorname{sgn}(n_i-F_i)$ 的分布、连接可行域与利润率数值；五通道零和、R2 的路径乘积与和乐、R1 删点账本及有限步路径唯一性等形式结论不变。若更换分布改变支撑结构（如有限截断、带空隙）或矩类（如有限均值），则 $\theta_i>0$、遍历性、定常分布及相变判据等依赖这些前提的结论须重新检查，不能视为只改数值。若频率谱不再为幂律，权重的 $p^{-s}$ 复谱权桥接不再由谱分布直接给出，Euler 乘积与频率值支撑覆盖另作外部对照或待推项，R2 的传递因子、路径乘积与和乐代数不受影响；若把幂律指数固定为约定值，则指数退出自由参数，但仍保留相应 $p^{-s}$ 读法。

**存活判据**【恒等】：节点自足的条件是每步产出不小于固有代价（同一能量刻度直接比较），

$$
P_i\ge E_i=hF_i .
$$

$P_i=E_i$ 即 $P_i=hF_i$，是同一条边界（零利润），不是两种情形。频率越高，固有代价越大，越难自足——方向与物理一致。长度刻度上同一判据写作 $L_i=hc/P_i\le c/F_i$（两刻度互为倒数、不等号反向），只作换算，不进账目。

**规定一**【定义/指定】：

$$
[\hat L_e,\hat F_v]=ic,\qquad
\Delta L_e\cdot\Delta F_v\ge\frac{c}{2}.
$$

第二式是第一式的 Robertson 形式（$\Delta A\,\Delta B\ge\frac12\lvert\langle[A,B]\rangle\rvert$），不是独立假设。

**有限维实现**【定义/指定】：取 $M$ 维钟-移位对 $\hat L_M=C=\mathrm{diag}(1,\omega,\dots,\omega^{M-1})$、$\hat F_M=S$（循环移位），$\omega=e^{2\pi i/M}$，则 $CS=\omega SC$，$[C,S]=(\omega-1)SC$，$\lVert[C,S]\rVert=\lvert\omega-1\rvert=2\sin(\pi/M)\to0$。有限维对易子不自动回到 $ic$；须重标度 $\hat L_M=\frac{c}{2\sin(\pi/M)}C$ 才有 $\lVert[\hat L_M,\hat F_M]\rVert=c$，此时谱间距同步放大、极限算符无界。精确的 $ic$ 要求无界算符实现或弱读（§8）；这一有限维对只作有限本体局部把握的截断实现，不替代完整的频率谱与能量谱。

**规定二**【定义/指定】：$\hat F_v$ 生成 $\hat L_e$ 的平移。由 $[\hat L,\hat F]=ic$ 得 $[\hat F,\hat L]=-ic$，故

$$
e^{i\theta\hat F}\hat L\,e^{-i\theta\hat F}=\hat L+i\theta[\hat F,\hat L]=\hat L+\theta c .
$$

其读法是：$\hat F_v$ 是边长平移的生成元。频率本征值给出 F 的本征谱；产出侧取能量谱值 $P_i$，长度像 $L_i=hc/P_i$ 由固定系数给出，不写成 $c/F$ 的计算结果；由于 $\hat L$ 与 $\hat F$ 不对易，不能把 $F$ 与 $L$ 当作同一同时本征态上的确定值配对。$P_i$ 作为产出在 §2、§3、§7.4 的账目中使用，$L_i=hc/P_i$ 只是它的长度像。

**约定说明**：若 $\hat F_v$ 取普通频率 $\nu$（周期每秒），正则角波数为 $k=2\pi\nu/c$，对易子标度为 $c/(2\pi)$；若取角频率 $\omega=2\pi\nu$，波数为 $\omega/c$，对易子标度回到 $c$。本文按 $s=1$ 谱权 $W_n(1)=c/n$ 的计数频率归一化约定作为固有代价长度像的参考（约定），$2\pi$ 因子与对易子系数一并列入 §8 第 1 条，不另设物理常数。

**规定三**【定义】：节点带正整数频率本征值，复合对应乘法；素因子分解 $n=\prod_p p^{k_p(n)}$ 对每个频率本征值都成立，不需要另设层。频率本征谱就是本征谱；有限本体只把握其中一部分，剩余经增殖释放。系统能否演化出纯质数幂槽位完备的占据集 $\mathcal O_{\mathrm{pow}}(t)$ 及相应槽位计权规则属待推；不再预设配对—提升—零点对应机制，也不要求频率值支撑覆盖全部正整数才能使用阈值 $\psi(x)$。质数幂生成的候选路径是：离散（节点弦本征底空间）→原子化（局部关系／连接减少、结构简化、节点趋于孤立；极端为无连接，一般原子化仍保留残余局部关系，不能直接假定完整 $S_n$）→配对→非平凡质数化（由乘积合成 $\otimes$ 构造不可约原子并唯一分解到质数生成元）→质数节点量子-声子化（占据数 $k_p$、玻色型 Fock、单模槽位记录 $p^{k_p}$）→质数幂→$\psi+\zeta$（$\zeta$ 为次级全局结构对照）→显式公式（外部解析边界）。原子化不是⑤内独立公设，其趋势须由②扩大化达到极限、③平均化占优、④危机化及连接衰退／删边律推出；当前②扩大化的新核动力学生成与 W20 规则值未闭合，故只列条件性引理，归临-26。

**拓扑形态**：单节点加单边为单边连接形态；单节点加自环（$V=1$、$N_\mathrm{back}=1$、$\beta_1=1$）为自环骨架。

**外部依据（标准量子力学）**：W. Heisenberg, *Z. Phys.* **43**, 172–198 (1927), DOI: 10.1007/BF01397280；E. H. Kennard, *Z. Phys.* **44**, 326–352 (1927), DOI: 10.1007/BF01391200；H. P. Robertson, *Phys. Rev.* **34**, 163–164 (1929), DOI: 10.1103/PhysRev.34.163（正则不对易对无同时本征态、Robertson 不等式）。

**外部对照（标准弦模型）**：一维弦在端点受迫、另一端固定时由一维波动方程给驻波与共振模（arXiv:2110.04668v1；arXiv:2604.17702）。此处只取“单频振动 + 单端振源 + 长度参数”的粗略物理图像形态（“弦长”不是几何定义），不把外部张力、线密度等参数引入 CQM，也不以此代替算符实现。

## 2 三种原子操作与非连接谱段划分

**一步一谱值**【规则】：一次非连接操作只取一个谱值；连接操作不取谱值。频率本征谱给出 $\tau_i=1/F_i$ 与固有代价 $E_i=hF_i$；产出段取能量谱值 $P_i$（长度像 $L_i=hc/P_i$ 由固定系数给出）；频率谱只属于频率与固有时，$\rho_i(f)$ 的谱值是涨落频率本征值 $f=F_\mathrm{fl}^{(i)}\in\mathbb Z_{>0}$，不是偏离值。当 $f>F_i$ 进增殖段时，才由谱值相对固有频率算得偏离（剩余）$k=f-F_i$；仅增殖成功段（$1\le k\le K_i$）把 $k$ 作为后节点固有频率 $F_j=k$。同一事件不得同时取两个谱值。产出不从频率本征值代入 $hF$ 算出。

**三种原子操作与子概率**【规则】：一次事件只做以下三种操作之一——产出、增殖、连接；三者互斥且穷尽。增殖操作内部只有成功、失败两个结果；连接操作内部也只有成功、失败两个结果；产出不是增殖的结果。记节点 $i$ 的连接操作总概率为 $p_{\text{连}}\in[0,1]$；未走连接时（概率 $1-p_{\text{连}}$）才取频率谱的谱值（涨落频率本征值）$f\sim\rho_i(f)$，并按非连接分支内部的三个谱段条件权重 $a_i,\varphi_i,b_i$（$a_i+\varphi_i+b_i=1$，见下文谱段划分）分派：产出段进入产出操作，增殖失败段与增殖成功段进入增殖操作的两个结果。记给定连接操作时的成功条件概率为 $\chi_i\in[0,1]$（由候选目标集、余额可行目标集与目标选择核给出，§3–§4；无候选目标或无可支付目标时 $\chi_i=0$），则连接成功子概率为 $p_{\text{连}}^{\text{成}}=p_{\text{连}}\chi_i$、失败子概率为 $p_{\text{连}}^{\text{败}}=p_{\text{连}}(1-\chi_i)$。于是
$$
p_{\text{产}}=(1-p_{\text{连}})a_i,\qquad
p_{\text{增}}=(1-p_{\text{连}})(\varphi_i+b_i),\qquad
p_{\text{连}}=p_{\text{连}}^{\text{成}}+p_{\text{连}}^{\text{败}},
$$
$$
p_{\text{增}}^{\text{成}}=(1-p_{\text{连}})b_i,\qquad
p_{\text{增}}^{\text{败}}=(1-p_{\text{连}})\varphi_i,\qquad
p_{\text{产}}+p_{\text{增}}+p_{\text{连}}=1,
$$
其中 $p_{\text{增}}^{\text{成}}+p_{\text{增}}^{\text{败}}=p_{\text{增}}$，$p_{\text{连}}^{\text{成}}+p_{\text{连}}^{\text{败}}=p_{\text{连}}$；五类结果概率 $p_{\text{产}},p_{\text{增}}^{\text{成}},p_{\text{增}}^{\text{败}},p_{\text{连}}^{\text{成}},p_{\text{连}}^{\text{败}}$ 之和也为 $1$。

连接操作不取频率谱值。给定连接操作时，节点 $i$ 在候选目标集 $\mathcal E_i^\mathrm{c}=\{t\ne i:E_t\le P_i\}$ 上按目标选择核 $\mu_{i\to t}$ 选择目标，其中 $\sum_{t\in\mathcal E_i^\mathrm{c}}\mu_{i\to t}=1$（$\mathcal E_i^\mathrm{c}\ne\varnothing$）；选中 $t\in\mathcal E_i^\circ=\{t\in\mathcal E_i^\mathrm{c}:E_t\le\widetilde R_i\}$ 才可支付并成功，故
$$
\chi_i=\sum_{t\in\mathcal E_i^\circ}\mu_{i\to t},
$$
候选集为空时 $\chi_i=0$；余额不足使 $\mathcal E_i^\circ$ 缩小或为空时，选中不可支付目标的连接一律归入失败结果。$p_{\text{连}}$ 与 $\mu_{i\to t}$ 的具体形式未给（缺口 31）。同一事件不得既记产出又记增殖，也不得在增殖操作内顺带供养别人或建边。三种操作概率按上式直接归一，失败结果保留为独立子概率：增殖成功段为空（$b_i=0$）时 $p_{\text{增}}^{\text{成}}=0$、$p_{\text{增}}^{\text{败}}=p_{\text{增}}$；无可支付目标（$\mathcal E_i^\circ=\varnothing$）时 $\chi_i=0$、$p_{\text{连}}^{\text{成}}=0$、$p_{\text{连}}^{\text{败}}=p_{\text{连}}$。事件前可动用余额 $\widetilde R_i=R_i^{H,(-)}-E_i<0$ 时节点无可行通道，按删点规则 R1 删除节点及其前向子树——这是可行性边界，不是第四个自由概率。

**维持代价每个事件步必付**【规则】：不论走哪个通道，$E_i$ 每个事件步照付；$E_i$ 是这笔支付的固定量值（$E_i=hF_i$，由 $F_i$ 确定），不是可调量。代价 $E_i=hF_i$（能量刻度），与产出 $P_i$ 同量纲同刻度；频率越高代价越大。账目因此统一写成

$$
R'=R-E_i+\Delta^\mathrm{op}_i,\qquad
\Delta^\mathrm{op}_i=
\begin{cases}
P_i,&\text{产出操作},\\
-E_j,&\text{增殖成功},\\
0,&\text{增殖失败或连接失败},\\
-E_{i\to t},&\text{连接成功},
\end{cases}
$$

增殖额恰好是一步维持 $E_j$（不是任意大的 $D_j$）：它预付新节点一步的存在权，下一步起由新节点自己的产出承担。$E_{i\to t}=\min(E_t,P_i)$ 是给既有节点的维持供给额（§3）。增殖失败与连接失败只记维持代价 $-E_i$，不支付前向边或回边、不建边、不增节点，但仍占一次事件机会并推进层号。维持代价三项照付，所以增殖与连接都是纯支出项，资金只能来自产出操作净额 $P_i-E_i$ 的累积：两者都有预算约束，不因剩余存在而自动发生。

**单步期望增量**【恒等】：在节点 $i$ 处于可执行事件（$\widetilde R_i\ge0$）且五类结果概率按上式给出的条件下，一步的余额、节点数、边数与环秩条件期望为

$$
\mathbb E[\Delta R_i\mid i]
=-E_i+(1-p_{\text{连}})a_iP_i
-(1-p_{\text{连}})\sum_{k=1}^{K_i}\rho_i(F_i+k)\,hk
-p_{\text{连}}\sum_{t\in\mathcal E_i^\circ}\mu_{i\to t}E_t,
$$

$$
\mathbb E[\Delta V\mid i]=(1-p_{\text{连}})b_i,\qquad
\mathbb E[\Delta N_\mathrm{back}\mid i]=\mathbb E[\Delta\beta_1\mid i]=p_{\text{连}}\chi_i,\qquad
\mathbb E[\Delta N_\mathrm{fwd}\mid i]=(1-p_{\text{连}})b_i .
$$

余额期望中的最后一项是连接成功时的平均支付，失败的连接不支付；余额只通过 $K_i$ 与 $\mathcal E_i^\circ$ 进入各项，故余额下降会同时压缩增殖期望支出项的可选上界与连接成功概率。

**非连接谱段划分**【定义】：节点 $i$ 的涨落频率 $f=F_\mathrm{fl}^{(i)}$ 按 $f$ 与固有频率 $F_i$、上界 $K_i$ 的关系分为三个谱段（产出段、增殖失败段、增殖成功段）；三个谱段只是非连接分支的频率谱划分，增殖操作仍只有成功与失败两种结果。新节点代价 $E_j=hF_j=hk$（能量刻度）：偏离 $k$ 越大代价越高，故付得起要求 $hk\le \widetilde R_i$，给出增殖上界

$$
\widetilde R_i:=R_i^{H,(-)}-E_i,\qquad
K_i:=\left\lfloor\frac{(\widetilde R_i)_+}{h}\right\rfloor\in\mathbb Z_{\ge0},
$$

其中 $R_i^{H,(-)}$ 为事件前节点持有的历史剩余（逐层推进中等于事件前历史前缀 $R_i^{H,(\le n-1)}$），$\widetilde R_i$ 是扣去本步维持代价后的可动用余额；$\widetilde R_i<0$ 时按删点规则 R1 删点，$\widetilde R_i<h$ 时 $K_i=0$。成功增殖被夹在 $1\le k\le K_i$；失败只有 $k>K_i$（付不起）。增殖只判余额支付，不判连接；连接可支付条件（目标存在、$E_t\le \min(P_i,\widetilde R_i)$）由连接操作单独判定（§3–§4）。三个谱段为

$$
\underbrace{1\le f\le F_i}_{\text{产}\text{出}\text{段}},\qquad
\underbrace{k>K_i}_{\text{增}\text{殖}\text{失}\text{败}\text{段}},\qquad
\underbrace{1\le k\le K_i}_{\text{增}\text{殖}\text{成}\text{功}\text{段}}.
$$

三个谱段的条件权重为同一频率谱 $\rho_i(f)$ 的区间和（$\rho_i(f)\ge0$、$\sum_{f\ge1}\rho_i(f)=1$；在非连接分支内部归一）：

$$
a_i=\sum_{f=1}^{F_i}\rho_i(f),\qquad
b_i=\sum_{k=1}^{K_i}\rho_i(F_i+k),\qquad
\varphi_i=1-a_i-b_i,
\qquad
a_i+\varphi_i+b_i=1,
$$

其中 $K_i=0$ 时 $b_i=0$、$\varphi_i=1-a_i$。乘上非连接因子 $1-p_{\text{连}}$ 后：产出操作概率为 $(1-p_{\text{连}})a_i$；增殖操作总概率为 $(1-p_{\text{连}})(\varphi_i+b_i)$，其中增殖成功子概率为 $(1-p_{\text{连}})b_i$、增殖失败子概率为 $(1-p_{\text{连}})\varphi_i$；连接操作总概率为 $p_{\text{连}}=p_{\text{连}}^{\text{成}}+p_{\text{连}}^{\text{败}}$。三种原子操作概率之和为 $1$，五类结果概率之和也为 $1$。

- 产出段（产出操作）：$1\le f\le F_i$，只读能量谱，
  $$
  P_i\in\operatorname{Spec}(E),\qquad L_i=\frac{hc}{P_i}\ \text{（长度像；下标只标节点）},
  $$
  本层活性账目更新为
  $$
  u_i^{(n)\prime}=u_i^{(n)}+P_i\hat e_\text{产}-m_i\hat e_\text{持},
  \qquad
  R_i^{(n)\prime}=P_i-m_i+I_i^{(n)}-O_i^{(n)},
  $$
  不改图，不产生新节点。产通道记的是产出 $P_i$（能量刻度），不是代价 $E_i=hF_i$。维持代价每个事件步必付且恒为 $E_i$，余量零点在 $P_i=E_i$（即 $P_i=hF_i$）；盈余按能量刻度判：$P_i>E_i$ 该层贡献正余量，$P_i<E_i$ 该层为负，须由历史剩余吸收（缺口 30）。$P_i-E_i$ 的符号是利润率分布的来源（§5）。
- 增殖失败结果（增殖失败段）：$k=f-F_i$ 满足 $k>K_i$（付不起 $E_j=hk$）。已取频率谱值 $f$，未成功：不支付前向边、不改图、不改频率本征值、不改记产出；按层记维持代价（每次事件支付 $E_i$），本层活性账目更新为
  $$
  u_i^{(n)\prime}=u_i^{(n)}-m_i\hat e_\text{持},
  \qquad
  R_i^{(n)\prime}=-m_i+I_i^{(n)}-O_i^{(n)} .
  $$
  失败层同属一次事件，推进层号并占去一次事件机会；不得在同一步重抽 $f$。
- 增殖成功结果（增殖成功段）：$1\le k\le K_i$，$k=f-F_i$，取 $F_j=k$ 为后节点固有频率，前向边代价
  $$
  E_j=hF_j=hk\le\widetilde R_i .
  $$
  上界 $K_i$ 已含 $E_j\le\widetilde R_i$（本步维持代价先扣），下界 $1$ 由正整数频率自动满足；新节点出生时只有出生供给 $E_j\hat e_\text{收}$，这笔预付覆盖它一步的存在权，故下一步自然存在、不需再为它做连接；它不带任何回边，若它要供养别的既有节点，须另用一次连接操作且成功（须同时满足余额可支付与目标选择，§4）。达标后父节点支付
  $$
  u_i^{(n)\prime}=u_i^{(n)}-E_j\hat e_\text{支}-m_i\hat e_\text{持},
  \qquad
  R_i^{(n)\prime}=-E_j-m_i+I_i^{(n)}-O_i^{(n)},
  $$
  新节点 $j$ 初始活性向量取
  $$
  u_j^{(0)}=E_j\hat e_\text{收},
  \qquad
  x_j^{(0)}=E_j(e_\text{收}-e_\text{余}),
  $$
  其固有频率本征值 $F_j=k$、能量谱值 $P_j$ 与长度像 $L_j=hc/P_j$（与 $E_j$ 是否同值未定）自出生固定。该收入计入新节点出生层：$I_j^{(\tau_j)}=E_j$、出生层余量 $R_j^{(\tau_j)}=E_j$；非根节点不另设初始配额，$R_j^\mathrm{in}=0$。出生层不执行事件、不扣维持代价，故下一事件前历史剩余为 $E_j$；新节点首个事件步支付维持 $E_j$ 后 $\widetilde R_j=0$，此后维持代价与连接支出按 §0.3 根步更新。若 $j$ 的首个事件是产出且读得 $P_j$，该层后余额为 $P_j$（$E_j+(P_j-E_j)=P_j$）；若发生连接成功，按支出根步扣减并同样受历史前缀 $R_j^{H,(\le n)}\ge0$ 约束。
- 增殖失败不转产出：增殖失败结果已取涨落频率本征值 $f$（偏离 $k=f-F_i$），同一步内不再取能量谱，故产通道恒为 $0$；不得把该事件改记为产出操作、不得补记支出或收入。连接失败结果只记维持代价、不建回边、不支付 $E_{i\to t}$、不增收入，不并入增殖失败结果；失败来源为候选集为空或选中了余额不可支付的目标，其子概率为 $p_{\text{连}}^{\text{败}}$。

**原初节点的增殖前置**【初态设定】：原初节点无来源前向边；取原初初始层带一份原初存在配额 $R_\mathrm{root}^{(0)}=R_\mathrm{root}^\mathrm{in}=E_\mathrm{root}=h$（设定），只够支付首个事件步的维持代价，不来自其他节点。初始层无事件、无其他节点，故事件前余额 $R_\mathrm{root}^{H,(-)}=h$、可动用余额 $\widetilde R_\mathrm{root}=0$、$K_\mathrm{root}=0$：增殖无成功段，连接无候选目标；能带来正余额的只有产出操作，而失败结果只扣维持代价并归零、下一步按 R1 删点并进入空图吸收态。取 $F_\mathrm{root}=1$，产出段只有 $f=1$，每次产出取能量谱值 $P_\mathrm{root}$（长度像 $L_\mathrm{root}=hc/P_\mathrm{root}$）；每层必付维持代价 $E_\mathrm{root}=h$，故产出层净额是 $P_\mathrm{root}-h$。由此得原初节点能够增殖的**必要条件**

$$
P_\mathrm{root}>hF_\mathrm{root}=E_\mathrm{root}=h ,
$$

即根的产出必须超过自己的固有代价。$P_\mathrm{root}=h$ 时每层净额为零，余额停在初始配额 $h$，永不增殖；同值近似 $P_\mathrm{root}\simeq h$ 恰好落在这一退化情形，故不能把同值近似当作原初节点的默认口径。$P_\mathrm{root}>h$ 时每层积累 $P_\mathrm{root}-h$，初始配额 $h$ 保留，经 $n$ 个产出层后余额为 $h+n(P_\mathrm{root}-h)$，达到 $R_\mathrm{root}^{H,(\le n)}\ge E_j+E_i=hk+h$（等价于 $\widetilde R_\mathrm{root}=R_\mathrm{root}^{H,(\le n)}-h\ge hk=E_j$）后方可完成相应增殖。$P_\mathrm{root}<h$ 时首层后余额降为 $P_\mathrm{root}<h$，下一事件前 $\widetilde R_\mathrm{root}<0$，按 R1 删点，整图进入空图吸收态。$P_\mathrm{root}$ 的数值未由理论给定（缺口 30），故积累速率与首次增殖时刻随之待定。

**外部对照：临界即必亡**【对照】：若每步平均产生 $m_\mathrm{GW}$ 个子节点且各步独立，整棵树是 Galton–Watson 分支过程：$m_\mathrm{GW}<1$ 与 $m_\mathrm{GW}=1$ 都以概率 $1$ 灭绝，只有 $m_\mathrm{GW}>1$ 才有正存活概率，灭绝概率是生成函数方程 $s=\phi(s)$ 在 $[0,1)$ 的最小根（标准结论，综述见 arXiv:1411.2817）。这条只作外部数学对照，不是 CQM 的推导：它给出硬约束——一步至多一子（$m_\mathrm{GW}\le1$）的节点弦长期必灭绝，要存活必须 $m_\mathrm{GW}>1$（一步多子）或有外部持续供给（根的余额）。

成功增殖时，新节点的频率身份由出生剩余 $F_j=k=f-F_i$ 直接给出，不把整个涨落频率 $f$ 或 $f+F_i$ 当作新节点频率。

**产出与增殖的分布**【恒等】：产出段只读能量谱，产出分布退化为该节点能量本征值上的点质量

$$
p^\mathrm{pro}_i(E)=(1-p_{\text{连}})a_i\,\delta_{E,\,P_i},\qquad L_i=\frac{hc}{P_i}.
$$

增殖成功段给出后节点固有频率的边际分布

$$
\Pr\left(F_j=k\right)=(1-p_{\text{连}})\rho_i(F_i+k),\qquad 1\le k\le K_i;
$$

$k$ 在 $1\le k\le K_i$ 之外（即 $k>K_i$）落在增殖失败段内，不产生新节点。非连接分支谱段条件权重为 $b_i=\sum_{k=1}^{K_i}\rho_i(F_i+k)$（增殖成功段）与 $\varphi_i=1-a_i-b_i$（增殖失败段）；对应的增殖子概率分别为 $(1-p_{\text{连}})b_i$（成功）与 $(1-p_{\text{连}})\varphi_i$（失败），产出操作概率为 $(1-p_{\text{连}})a_i$。

**产出与维持代价的关系**【本征谱·待定】：产出段取能量谱值 $P_i$；代价是能量 $E_i=hF_i$。两者之差

$$
P_i-E_i=P_i-hF_i
$$

的符号未由理论给定：同值 $P_i=E_i$（即 $P_i=hF_i$）是零利润点，不是恒等。维持代价每个事件步必付 $E_i$，余量零点在 $P_i=E_i$；若 $P_i<E_i$，该层为负，须由历史剩余补足，该情形是否允许未定（缺口 30）。维持不设触发门槛，但直接进入支付能力与历史余量。

**供给**【规则】：前节点把后节点的固有代价 $E_j$ 经前向边支付给后节点 $j$；前节点自己的 $E_i$ 由自己的产出与收入承担，不因支付而扣除。后节点经回边支付被回节点的固有代价 $E_t$，实际额 $E_{j\to t}=\min(E_t,P_j)$（以产出 $P_j$ 为上限，不以 $E_j$ 代替 $P_j$），且连接成功要求事件前可动用余额 $\widetilde R_j=R_j^{H,(-)}-E_j\ge E_t$。前向边在前节点侧是主动边、在后节点侧是被动边；回边在后节点侧是主动边、在被回节点侧是被动边。原初节点同规则：无来源前向边，但同样支付、同样收取、同样承担 $E_\mathrm{root}$。

**单层余额**【定义】：节点 $j$ 尚无后节点、只有一条回边回到前节点 $i$ 时，$E_{\mathrm{net},j}=P_j-\min(E_i,P_j)=(P_j-E_i)_+$；正整数频率 $F_j=k$ 自动满足，单层余额为正者是产出超过前节点代价 $E_i=hF_i$ 者。单层余额只读本层收支，连接成功还须事件前可动用余额 $\widetilde R_j\ge E_i$。根无前节点；取 $F_\mathrm{root}=1$ 时 $E_\mathrm{root}=h$ 是最小代价，任何 $P_j>h$ 的候选节点对根的单层余额 $(P_j-h)_+>0$；实际回边足额付 $h$ 仍以 $\widetilde R_j\ge h$ 为条件，$P_j$ 不受 $hF_j$ 封顶。

**前节点的互补余额**【恒等】：同一事件里前节点 $i$ 的前向支出为 $E_j=hk$。单子情形下 $P_{\mathrm{net},i}=P_i-E_j-\sum_{t\in T(i)}E_{i\to t}$，$E_j>P_i$ 时为负，即后节点余额为正恰好对应前节点余额为负，单层缺口须由事件前历史剩余 $R_i^{H,(-)}$ 补足；不欠账口径下只有 $E_j\le\widetilde R_i$ 时前节点才付得起（此即 $k\le\widetilde R_i/h$，即 $k\le K_i$），否则为增殖失败结果（$k>K_i$）。若 $E_i\ge P_j$，回边支付封顶在 $P_j$，后节点单层余额 $(P_j-E_i)_+=0$；实际连接仍须 $\widetilde R_j\ge E_{j\to t}$。

**链**：单链情形，各节点产出取能量谱值 $P_k$，

$$
E_{\mathrm{net},k+1}=(P_{k+1}-E_k)_+ .
$$

$P_{k+1}>E_k\iff F_{k+1}>F_k$ 只在同值近似 $P_{k+1}\simeq E_{k+1}=hF_{k+1}$ 下成立；一般情况下沿链的余额序由产出谱值 $P$ 与代价刻度 $E_k=hF_k$ 的比较给出，不能化成频率比较。

**出芽**：增殖是出芽，不是对分：前节点保有 $F_i$ 与 $P_i$，不被消耗；后节点的 $F_j$ 由出生剩余 $k$ 给出（$P_j$ 由能量谱值另定），后节点也不是前节点的一半；后节点自己的涨落频率 $F_\mathrm{fl}^{(j)}$ 在它的下一次事件中另取。

## 3 产出的能量刻度与回边代价序

**产出与代价**【定义】：$\hat E_v$ 是节点代价能量算符、存在论代价（能量）；节点 $i$ 在产出操作读到产出谱值 $P_i$，其长度像 $L_i=hc/P_i$ 只在长度像／量纲讨论里用。独立成谱的是产出 $\operatorname{Spec}(E)$；下标只标节点，$P_i$ 是节点的支付算术量，也是产通道流量。代价是能量 $E_i=hF_i$（维持代价与供给支付额），与产出同刻度同量纲；长度像 $L_i=hc/P_i$ 与 $c/F_i$ 只在长度像／量纲讨论里用，不进账目。$P_i$ 与 $E_i$ 是否同值未定，同值（$P_i=hF_i$）只是零利润点。算符关系受 $[\hat L_e,\hat F_v]=ic$ 约束；$L$ 不是剩余、不是频率、不是固有时；固有时在 $\tau$，重量在 $F$，代价在 $E=hF$，长度只是倒数像。

**能量谱（谱定义）**【定义】：独立成谱的是 $\operatorname{Spec}(E)$，谱值由 E 自己的量子数标定；节点 $i$ 在产出操作读到 $P_i\in\operatorname{Spec}(E)$，$i$ 只标节点、不标谱。长度像 $L_i=hc/P_i$ 是固定系数倒数像，不独立成谱，完整谱结构见缺口 30。产出段分布 $p^\mathrm{pro}_i(E)=(1-p_{\text{连}})a_i\delta_{E,P_i}$ 是能量本征值上的单点退化，不是对完整 $\hat E$ 谱测度的断言，完整谱测度与权重见缺口 30。闭环 $\gamma$ 的环上代价和 $E_\gamma=\sum_{e\in\gamma}E_e$（能量）属复合导出量，不称能量谱。

**归一化（$c$-数取值）**：$E_i=hF_i$ 是代价的能量刻度；代价的长度像写作 $c/F_i=c\tau_i$，乘积 $E_i\cdot(c/F_i)=hc$ 是数值对应（约定），不是算符恒等式。$L_iF_i=c$ 不一般成立：$L=hc/P$ 是产出的固定系数倒数像，$L_iF_i=c$ 只在零利润点 $P_i=hF_i$ 成立。两对之间只有 $[\hat L_e,\hat F_v]=ic$ 与 $\Delta L\,\Delta F\ge c/2$，没有逐点乘积。频率谱只属于频率与固有时，其谱值是频率本征值 $f=F_\mathrm{fl}$，偏离 $k=F_\mathrm{fl}-F_i$ 量纲为频率（$T^{-1}$），与 $K_i$、$F_j$ 同量纲；只有增殖成功结果把 $k$ 作为新节点的频率本征值。

**能量刻度账目**【约定】：§2 起五通道账目一律按能量刻度：产 $P$、持 $m$（$m_i\equiv E_i=hF_i$）、收 $I$、支 $O$、余 $R$ 同为能量，可直接加减、逐项配对；存活与盈余同判：$P_i\ge E_i=hF_i$ 为自足，$P_i>E_i$ 为正余量。长度像 $L_i=hc/P_i$、$c/F_i$ 不进账目。

**回边代价序**【定义/指定】：回边支付被回节点的固有代价 $E_t=hF_t$，可接目标须先由支付方的产出容纳：

$$
\mathcal E_i=\{t:E_t\le P_i\}=\{t:hF_t\le P_i\} ,
$$

含 $i$ 本身当且仅当 $E_i\le P_i$（$P_i$ 与 $E_i$ 是否同值未定，故 $i$ 不一定在 $\mathcal E_i$ 内）。同值近似 $P_i\simeq E_i$ 下化为 $\mathcal E_i=\{t:F_t\le F_i\}$；一般情况下可接目标集由 $P$ 的谱值切断。代价 $E_t=hF_t$ 与频率同向单调：$E_t<E_{t'}\iff F_t<F_{t'}$——固有代价更低的目标是固有频率更低的节点（高频率节点代价大，须由产出足够大的节点供养）。去掉自环后的产出候选目标集为 $\mathcal E_i^\mathrm{c}:=\mathcal E_i\setminus\{i\}$（自环单列为自环骨架，§4）；候选目标还要通过余额支付门槛才可成功连接：记 $\widetilde R_i=R_i^{H,(-)}-E_i$ 为扣去本步维持代价后的可动用余额，余额可行目标集为

$$
\mathcal E_i^\circ:=\{t\in\mathcal E_i^\mathrm{c}:E_t\le\widetilde R_i\}=\{t\ne i:E_t\le\min(P_i,\widetilde R_i)\} .
$$

在候选集上 $E_{i\to t}=\min(E_t,P_i)=E_t$，故成功连接所付金额不超过 $\widetilde R_i$；余额不足时 $\mathcal E_i^\circ$ 缩小或为空，选中不在 $\mathcal E_i^\circ$ 内的候选目标即为连接失败。前向边不受此约束，是唯一可上行的边。

**两种序**：产出序由 $P$ 的谱值给出（$P_j\le P_i$），代价序由 $E_i=hF_i$ 给出（$E_j\le E_i\iff F_j\le F_i$）；两个序一般不重合，$P_j\le P_i\iff E_j\le E_i\iff F_j\le F_i$ 只在同值近似 $P\simeq E$ 下成立。代价序是结构性的（对所有实现路径成立）；产出序依赖 $P$ 的谱值，其数值未定（缺口 30）。

**回边支付额**【定义/指定】：$E_{i\to t}=\min(E_t,P_i)$。$E_t\le P_i$ 时封顶不生效，$E_{i\to t}=E_t$；$E_t>P_i$ 时封顶在支付方的产出 $P_i$。不能把 $P_i$ 换成 $E_i$。

**eligible 集**：$\mathcal E_i=\{t:E_t\le P_i\}$，含 $i$ 当且仅当 $E_i\le P_i$；同值近似下化为 $\{t:F_t\le F_i\}$。候选目标集为 $\mathcal E_i^\mathrm{c}=\mathcal E_i\setminus\{i\}$，余额可行目标集为 $\mathcal E_i^\circ=\{t\in\mathcal E_i^\mathrm{c}:E_t\le\widetilde R_i\}$；代价序与余额门槛共同给出成功目标边界，不给选中边。

## 4 连接与闭环

**连接操作**【规则】：连接是与产出、增殖并列的独立原子操作，其内部只有成功、失败两个结果。给定连接操作时，节点 $i$ 在候选目标集 $\mathcal E_i^\mathrm{c}=\{t\ne i:E_t\le P_i\}$ 上按目标选择核 $\mu_{i\to t}$ 选择目标（$\mathcal E_i^\mathrm{c}\ne\varnothing$ 时 $\sum_{t\in\mathcal E_i^\mathrm{c}}\mu_{i\to t}=1$）。选中目标 $t\in\mathcal E_i^\circ=\{t\in\mathcal E_i^\mathrm{c}:E_t\le\widetilde R_i\}$（即余额可支付）时连接成功：在 $i$ 与 $t$ 之间建一条主动回边，支付 $E_{i\to t}=\min(E_t,P_i)=E_t$；选中 $t\in\mathcal E_i^\mathrm{c}\setminus\mathcal E_i^\circ$（余额不足）或候选集为空时连接失败：不建回边、不支付 $E_{i\to t}$、不增收入，只记维持代价 $-E_i$。两种结果都占一次事件机会并推进层号。给定连接操作时的成功条件概率为
$$
\chi_i:=\sum_{t\in\mathcal E_i^\circ}\mu_{i\to t},\qquad
p_{\text{连}}^{\text{成}}=p_{\text{连}}\chi_i,\qquad
p_{\text{连}}^{\text{败}}=p_{\text{连}}(1-\chi_i),
$$
其中 $\mathcal E_i^\mathrm{c}=\varnothing$ 时 $\chi_i=0$、$p_{\text{连}}^{\text{成}}=0$、$p_{\text{连}}^{\text{败}}=p_{\text{连}}$。余额门槛 $E_t\le\widetilde R_i$ 同时进入增殖上界 $K_i$ 与连接成功条件 $\mathcal E_i^\circ$：增殖付不起则归入增殖失败，连接付不起则归入连接失败；两者都不产生支付或边。图的两类边因此各有归属：增殖事件只给生成树（前向边），连接成功才给回边；故 $\beta_1=N_\mathrm{back}$ 计的是连接成功次数，不是连接操作总次数，更不是增殖事件次数。

**增殖不等于连接**【定义/指定】：两者的收款对象不同。增殖段付 $E_j$，预付**新节点自己**一步的维持代价，故新节点在下一步自然存在，不需要再为它做一次连接；连接支付 $E_{i\to t}\le E_t$，供给**已经存在的节点** $t$ 的维持代价。所以“增殖发生”不蕴含“连接发生”，反之亦然。入环只是连接在拓扑上的一种情形：当 $t$ 恰在 $i$ 的下游、这条供给边把路径闭合时才成环；连接本身不要求成环，也不以成环为目的。图的两类边因此对应两种时间结构——前向边是增殖的一次性预付，回边是连接的可持续供给（可多条、不设上限）。

**三种事件是同一笔维持代价的三种收款方**【定义/指定】：一步只支付一份维持代价，收款方三选一——

- 付给自己：产出操作，$\Delta^\mathrm{op}_i=P_i-E_i=P_i-hF_i$；
- 付给新节点：增殖成功，$\Delta^\mathrm{op}_i=-E_j=-hF_j$；
- 付给既有节点：连接成功，$\Delta^\mathrm{op}_i=-E_{i\to t}$，$E_{i\to t}=\min(E_t,P_i)=\min(hF_t,P_i)$；
- 增殖失败或连接失败：无处可付，$\Delta^\mathrm{op}_i=0$，仍记维持代价 $-E_i$。

三种操作互斥且穷尽，所以 $p_{\text{产}}+p_{\text{增}}+p_{\text{连}}=1$ 是“一份维持量只能付给一个对象”的直接结果；每种操作内部的成功／失败再分为子概率且各自守恒：$p_{\text{增}}^{\text{成}}+p_{\text{增}}^{\text{败}}=p_{\text{增}}$，$p_{\text{连}}^{\text{成}}+p_{\text{连}}^{\text{败}}=p_{\text{连}}$。环由此可读作互养闭环：沿环的转移比乘积就是和乐。

**长期统计要求**【规则】：正因增殖与连接互不蕴含，不能把“每个节点至少发一条回边”当作结构公理，只能当作长期统计或选择性要求。$V_s$ 由候选目标集为空（$\mathcal E_i^\mathrm{c}=\varnothing$）定义，与“尚未入环的节点”一般不同集；余额可行目标集 $\mathcal E_i^\circ$ 为空只表示该事件层余额不足，不改变 $V_s$ 的结构资格。若连接成功条件概率 $\chi_i$ 长期过小，图会长期停在树上，回边收入、和乐与闭环都不出现；要让闭环结构稳定出现，必须另设耦合（例如“未入环者不得再增殖”，或连接概率随层数上升），该耦合的形式未定（缺口 31）。

**长期规则**【规则】：除候选目标集 $\mathcal E_i^\mathrm{c}=\mathcal E_i\setminus\{i\}=\varnothing$ 的节点（计入 $V_s$）外，长期统计上要求每个节点（含原初节点）至少发一条回边，可多条、不设上限；回边的被回节点从余额可行目标集 $\mathcal E_i^\circ=\{t\in\mathcal E_i^\mathrm{c}:E_t\le\widetilde R_i\}$ 中按目标选择核 $\mu_{i\to t}$ 选取（指向其他既有节点）；自环单列为自环骨架（§1），不计入连接所建回边；回边允许与前向边平行（回到前节点）。图＝前向边＋回边。

**原初节点入环**【定义/指定】：根同样发回边、同样收回边、同样承担 $E_\mathrm{root}$；根在环上当且仅当

$$
T(\mathrm{root})\ne\varnothing\quad\text{且}\quad\exists k:\ \mathrm{root}\in T(k).
$$

根的唯一结构特征是没有来源前向边，不构成记账或闭环上的例外。取 $F_\mathrm{root}=1$ 时 $E_\mathrm{root}=h$ 为最小代价；同值近似下非根节点 $i$ 的候选集 $\mathcal E_i^\mathrm{c}=\{t\ne i:F_t\le F_i\}$ 含根当且仅当 $F_i\ge1$（等价于 $i\ne\mathrm{root}$ 且 $F_i\ge1$），故自足的非根节点都能以根为候选目标；足额支付 $h$ 还要求 $\widetilde R_i\ge h$；一般情况下候选集 $\mathcal E_i^\mathrm{c}=\{t\ne i:hF_t\le P_i\}$ 含根当且仅当 $P_i\ge h$，余额可行集 $\mathcal E_i^\circ$ 含根还要求 $\widetilde R_i\ge h$；$P_i<h$ 的亏损节点不能以根为被回节点。根自身的目标集为 $\mathcal E_\mathrm{root}^\mathrm{c}=\{t\ne\mathrm{root}:hF_t\le P_\mathrm{root}\}$、$\mathcal E_\mathrm{root}^\circ=\{t\in\mathcal E_\mathrm{root}^\mathrm{c}:hF_t\le\widetilde R_\mathrm{root}\}$（同值近似下 $\mathcal E_\mathrm{root}^\mathrm{c}=\{t\ne\mathrm{root}:F_t\le1\}$）；若无候选节点则根是 $V_s$ 节点、不发回边，但仍可被回边指向；余额不足时根在本层全部连接操作归入失败结果。

**计数**【恒等】：由生成树前提，$N_\mathrm{fwd}=V-1$；记回边总数 $N_\mathrm{back}=\sum_i\lvert T(i)\rvert$，则

$$
N_e=(V-1)+N_\mathrm{back},\qquad \beta_1=N_e-V+1=N_\mathrm{back}.
$$

回边数下界：

$$
N_\mathrm{back}\ge V-V_s,
$$

其中 $V_s$ 是候选目标集为空的节点数（$\mathcal E_i^\mathrm{c}=\varnothing$），根同样计入。每条回边闭一个独立环；环秩等于回边数。

**落点**：一次成功连接的目标在 $\mathcal E_i^\circ$ 内，条件落点分布为 $\mu_{i\to t}/\chi_i$（$\chi_i>0$）；目标选择核 $\mu_{i\to t}$ 与连接条件成功概率 $\chi_i$ 见 §5.2。

**首环**【定义/指定】：第一个后节点 $j$ 由成功增殖产生（$F_j=k$，$1\le k\le K_i$），其产出候选目标集为 $\mathcal E_j^\mathrm{c}=\{t\ne j:hF_t\le P_j\}$，余额可行目标集为 $\mathcal E_j^\circ=\{t\in\mathcal E_j^\mathrm{c}:hF_t\le\widetilde R_j\}$。根（$E_\mathrm{root}=h$）在候选集 $\mathcal E_j^\mathrm{c}$ 内当且仅当 $P_j\ge h$；但要成功回边到根，还须在连接事件发生时 $\widetilde R_j\ge h$。新节点出生供给 $E_j$ 只覆盖其一步存在权，故 $j$ 须先经产出等事件积累余额；例如经过一次产出事件后（未发生其他收支时）其事件前余额为 $P_j$，下一事件的可动用余额为 $P_j-E_j$，当 $P_j-E_j\ge h$ 时即可回边到根并得 2 环；$P_j<h$ 时根不在候选集内，$j$ 须等已有 $hF_t\le P_j$ 的目标出现，此前 $j$ 是 $V_s$ 节点。候选目标存在但余额不足时连接归入失败结果，不建边、不得环。

## 5 剩余、利润率、平均化与消亡

**边分布**：节点 $i$ 的目标选择核定义在候选目标集 $\mathcal E_i^\mathrm{c}=\{t\ne i:E_t\le P_i\}$ 上：

$$
\mu_{i\to t}\ge0,\qquad \sum_{t\in\mathcal E_i^\mathrm{c}}\mu_{i\to t}=1\quad(\mathcal E_i^\mathrm{c}\ne\varnothing),
\qquad
\chi_i=\sum_{t\in\mathcal E_i^\circ}\mu_{i\to t},\qquad
\mathcal E_i^\circ=\{t\in\mathcal E_i^\mathrm{c}:E_t\le\widetilde R_i\} .
$$

$\chi_i$ 是给定连接操作时的成功条件概率；条件于连接成功，落点分布为 $\mu_{i\to t}/\chi_i$（$t\in\mathcal E_i^\circ$，$\chi_i>0$）。$\mathcal E_i^\mathrm{c}=\varnothing$ 时 $\chi_i=0$，全部连接操作归入失败。$P_i$ 出生固定、$\widetilde R_i$ 随历史层变化，$\mu_{i\to t}$ 只对目标选择随机且可依赖状态；$p_P$ 是种群中 $P$ 的分布，只用于平均与统计，不进入单节点的目标选择。

**P 的历史向量**【定义】：$P$ 按历史层 $\tau$（全局步号，原初节点初始层为 $\tau=0$）分量；前向树的因果深度是另一概念，不与层号 $\tau$ 等同。前向边 $i\to j$ 只把 $j$ 的因果深度加一；$j$ 的出生层 $\tau_j$ 是父节点成功增殖所在的全局步号。每条边记在它建立的那一层：节点 $i$ 在每个实际执行的事件层都记维持代价 $E_i$，产出只在产出操作所在层记 $P_i^{(\tau)}$；前向边 $i\to j$ 的支付 $E_j$ 记在出生层 $\tau_j$；回边 $i\to t$ 的支付记在建立该回边的事件层。

**分层五通道记账**【定义】：节点 $i$ 在第 $\tau$ 层有产出 $P_i^{(\tau)}$、维持代价 $E_i$、收入 $I_i^{(\tau)}$、支出 $O_i^{(\tau)}$。记 $A_\tau$ 为在层 $\tau$ 实际执行事件的节点集；求和 $\sum_{\tau\in A}$ 遍历节点 $i$ 实际经历的事件层（失败层亦记维持代价，$P_i^{(\tau)}=0$）。非根出生层 $\tau_i$ 只接收出生供给，不执行事件、不扣维持代价；根初始层 $\tau=0$ 只记原初存在配额 $R_\mathrm{root}^{(0)}=E_\mathrm{root}$。

$$
I_i^{(\tau)}=\mathbf 1_{\{i\ne\mathrm{root}\}}E_i\,\mathbf 1_{\{\tau=\tau_i\}}+\sum_{k:\,i\in T(k)}E_{k\to i}\,\mathbf 1_{\{\tau=\tau_k\}},
$$

$$
O_i^{(\tau)}=\sum_{j\in\mathrm{ch}(i)}E_j\,\mathbf 1_{\{\tau=\tau_j\}}+\sum_{t\in T(i)}E_{i\to t}\,\mathbf 1_{\{\tau=\tau_i\}},\qquad E_{k\to i}=\min(E_i,P_k).
$$

**剩余：历史总和**【定义】：

$$
R_i^{(\tau)}=P_i^{(\tau)}+I_i^{(\tau)}-O_i^{(\tau)}-m_i\mathbf 1_{\{i\in A_\tau\}}\qquad(\tau\ge1),
\qquad R_\mathrm{root}^{(0)}=E_\mathrm{root},
\qquad \boxed{\ R_i^{H}=\sum_{\tau\ge0}R_i^{(\tau)}\ }
$$

即剩余＝初始配额＋各事件层（产出＋收入−支出−维持代价）之和；$P_{\mathrm{net},i}=P_i-A_i$ 只是单层留存，不是历史总和。非根出生层满足 $i\notin A_{\tau_i}$、$P_i^{(\tau_i)}=O_i^{(\tau_i)}=0$、$R_i^\mathrm{in}=0$，故 $R_i^{(\tau_i)}=I_i^{(\tau_i)}=E_i$。

**闭式**【恒等】：逐层求和并逐边配对，

$$
R_i^{H}=E_i+\sum_{k:\,i\in T(k)}E_{k\to i}-\sum_{j\in\mathrm{ch}(i)}E_j-\sum_{t\in T(i)}E_{i\to t}+\sum_{\tau\in A}\big(P_i^{(\tau)}-m_i\big).
$$

其中首项 $E_i$ 为初始配额：根为原初存在配额（设定），非根为出生供给。产出层 $P_i^{(\tau)}=E_i$（零利润）时该事件层贡献为零。

**总量守恒**【恒等】：逐边配对回边与逐条配对前向边（$\sum_i\sum_{j\in\mathrm{ch}(i)}E_j=\sum_{i\ne\mathrm{root}}E_i$），非根初始配额 $\sum_{i\ne\mathrm{root}}E_i$ 恰与全部前向支付相消。在无删点路径上，

$$
\sum_i\sum_{k:\,i\in T(k)}E_{k\to i}=\sum_i\sum_{t\in T(i)}E_{i\to t},\qquad
\sum_iR_i^{H}=E_\mathrm{root}+\sum_i\sum_{\tau\in A}\big(P_i^{(\tau)}-m_i\big).
$$

含删点规则 R1 时，对截至第 $n$ 步的当前存活节点集 $V_n$ 有

$$
\boxed{\ \sum_{i\in V_n}R_i^{(n)}=E_\mathrm{root}+\sum_{\tau=1}^{n}\sum_{i\in A_\tau}\big(P_i^{(\tau)}-m_i^{(\tau)}\big)-\sum_{\tau=1}^{n}W_\tau\ }
$$

其中 $A_\tau\subseteq V_{\tau-1}$ 为第 $\tau$ 步实际执行事件的节点集（删点步为空集），$W_\tau$ 为第 $\tau$ 步注销的终局余额；无删点层 $W_\tau=0$，退化为前一式。全图剩余总和等于原初存在配额 $E_\mathrm{root}$ 加上各事件层产出之和、减去各事件层维持代价之和、再减去各删点层注销余额之和（每个事件层维持代价均为固定的 $E_i$，$P_i^{(\tau)}$ 为该层产通道流量）。产出层零利润点是 $P_i^{(\tau)}=E_i$（即 $P_i^{(\tau)}=hF_i$）；$P_i^{(\tau)}>E_i$ 的层给出正余量；失败层无产出、只记维持代价，对活动总和贡献 $-E_i$，由此前产出层的正余量覆盖。

**利润率**【定义】：

$$
\pi_i=\frac{R_i^{H}}{D_i},\qquad D_i=\sum_{\tau\in A}\big(E_i+O_i^{(\tau)}\big) .
$$

**利润率的谱来源**【定义】：节点利润率按 $\pi_i=R_i^{H}/D_i$ 定义（$R_i^{H}$ 含初始配额与各事件层累计，$D_i$ 按事件层计）。对**单个产出事件层的层口径**（无对外支付，不计既往层与初始配额），该层余量 $R_i^{(\tau)}=P_i^{(\tau)}-E_i$、该层付出 $D_i^{(\tau)}=E_i$，故层利润率为

$$
\pi_i^{(\tau)}=\frac{P_i^{(\tau)}-E_i}{E_i}=\frac{P_i^{(\tau)}}{hF_i}-1,
$$

即产出与固有代价之比减一（能量刻度）。它是能量谱值与固有代价在该层的相对位置：$P_i^{(\tau)}=E_i$（即 $P_i^{(\tau)}=hF_i$）给 $\pi_i^{(\tau)}=0$（该层零利润），$P_i^{(\tau)}>E_i$ 给正层利润；节点利润率 $\pi_i$ 再经累计余额与累计付出给出。

**平均利润率**【恒等】：

$$
\bar\pi=\frac{\sum_iR_i^{H}}{\sum_iD_i}=\frac{E_\mathrm{root}+\sum_i\sum_{\tau\in A}(P_i^{(\tau)}-E_i)}{\sum_i\sum_{\tau\in A}(E_i+O_i^{(\tau)})},
$$

它是 $\pi_i$ 按 $D_i$ 的加权平均，故 $\min_i\pi_i\le\bar\pi\le\max_i\pi_i$。

**维持代价不是可调量**【恒等】：维持代价固定为 $E_i$ 后不存在"调低维持代价以提高利润率"的自由度；在给定初始配额边界项下，$\bar\pi$ 由能量谱、固有代价 $hF$ 与各事件层支出共同决定。$P_i^{(\tau)}=E_i$ 的产出层贡献零层利润（零余量）；$P_i^{(\tau)}>E_i$ 的层贡献正余量，$P_i^{(\tau)}<E_i$ 的层为负，须由历史剩余吸收，是否允许未定（缺口 30）。失败层无产出、只记维持代价，拉低 $\bar\pi$；$\bar\pi$ 的分布宽度来自能量谱测度，不由 $E_i$ 单方面决定。

**平均化**【规则】：$\pi_i>\bar\pi$ 的节点吸引连接，$\pi_i<\bar\pi$ 的节点失去连接并消亡。不动点若存在则 $\pi_i\equiv\pi^*$，由 $\pi^*\sum_iD_i=\sum_iR_i^{H}$ 得 $\pi^*=\bar\pi$。

**层总额与流量吸收比**【定义/指定】：节点 $i$ 该层产出与收入之和记为

$$
B_i:=P_i+I_i .
$$

主动边 $e:i\to j$ 的支付额为 $E_{i\to j}$（前向边 $E_{i\to j}=E_j$，回边 $E_{i\to t}=\min(E_t,P_i)$）。在 $B_i>0$ 时定义流量吸收比

$$
\rho_{ij}:=\frac{E_{i\to j}}{B_i}.
$$

由 $R_i^{(\tau)}=B_i-O_i-m_i$ 与 $O_i=\sum_{j\in\mathrm{out}(i)}E_{i\to j}$，有

$$
\sum_{j\in\mathrm{out}(i)}\rho_{ij}+\frac{m_i}{B_i}+\frac{R_i^{(\tau)}}{B_i}=1 .
$$

这是层内流量分解；$\rho_{ij}$ 不是 R2 的传递因子 $r_e=E_e/\widetilde R_i^{(\tau,-)}$。$R_i^{(\tau)}<0$ 时 $R_i^{(\tau)}/B_i$ 为负，须单列赤字渠道或改用 $D_i$ 归一（§8）；$\rho_{ij}$ 与频率值谱权因子 $p^{-s}$ 的形式对照属 §7.4 的机制对照，不由记账自动给出；R2 传递因子不作质数扇区逐边校准。

**增一后节点的 $\pi_i$ 变化**【恒等】：按原子操作分两步计。设增殖事件前节点 $i$ 的历史余额与历史总付出为 $R_i^{H,(-)},D_i^{(-)}$。一次成功增殖只执行增殖操作：本层付出维持代价 $E_i$ 与前向支付 $E_j$，无产出、无回边收入，故

$$
R_i^\mathrm{pro}=R_i^{H,(-)}-E_i-E_j,\qquad
D_i^\mathrm{pro}=D_i^{(-)}+E_i+E_j,
$$

$$
\pi_i^\mathrm{pro}=\frac{R_i^{H,(-)}-E_i-E_j}{D_i^{(-)}+E_i+E_j},\qquad
\pi_i^\mathrm{pro}-\pi_i=-\frac{(E_i+E_j)(D_i^{(-)}+R_i^{H,(-)})}{D_i^{(-)}(D_i^{(-)}+E_i+E_j)}<0 ,
$$

其中用到 $D_i^{(-)}+R_i^{H,(-)}=\sum_{\text{既往层}}(P_i+I_i)>0$；纯支出事件使源节点利润率下降。

若此后 $j$ 在另一次成功连接事件中把回边指向 $i$，且只计 $i$ 的这笔被动收入 $E_{j\to i}$（不计 $i$ 同期自身事件），则

$$
\pi_i^\mathrm{back}=\pi_i^\mathrm{pro}+\frac{E_{j\to i}}{D_i^\mathrm{pro}},
\qquad
\pi_i^\mathrm{back}-\pi_i>0
\iff
E_{j\to i}>(E_i+E_j)(1+\pi_i).
$$

因 $E_{j\to i}\le E_i$，当 $\pi_i\ge0$ 时右端至少为 $E_i+E_j>E_i$，单次回边回收不可能把利润率抬回增殖前水平；提高需满足上式（只可能在 $\pi_i<0$ 时）或依靠后续多次收入。回边落向别的节点时 $E_{j\to i}=0$，利润率严格下降。

**消亡通道（候选，未入主链）**【待推】：余额破产的删点已由规则 R1 给出；下列结构／供需消亡率是长期统计的候选扩展，不替代 R1。结构通道 $\epsilon=\kappa\beta_1$（全图量）；供需通道 $\epsilon_i^\mathrm{eco}=\kappa'(\bar\pi-\pi_i)_+$（节点量）。总消亡率取 $\epsilon+\epsilon_i^\mathrm{eco}$，或作为选择规则 $\pi_i<\bar\pi$ 则消亡；二者相加属跨层级并列（模型选择）。$\beta_1$ 实现时是确定值，按分布读时取 $E[\beta_1]$。目标选择核 $\mu_{i\to t}$ 与回边落点只改环长、不改环数；若 $\epsilon$ 只依赖 $\beta_1$，落点分布对平均化是惰性的；若 $\epsilon$ 依赖环结构，例如 $\epsilon_i=\kappa/\ell_i$ 或 $\kappa\,\mathbf 1_{\{\ell_i=2\}}$，落点才经环长进入消亡。

**自洽回路**：目标选择核 $\mu_{i\to t}$ 与余额门槛 $\widetilde R_i$ $\to$ 环结构与 $\beta_1\to\epsilon\to$ 消亡 $\to$ 节点数 $V$、边数 $N_e$ 的分布 $\to\mathcal E_i^\mathrm{c},\mathcal E_i^\circ$ 与 $E_{i\to t}\to\mu_{i\to t}$；同时 $\pi_i$、$\bar\pi$ 反馈到 $\epsilon_i^\mathrm{eco}$，$\bar\pi$ 由 $P_i$ 与 $E_i=hF_i$ 的分布定。

## 6 传递结构与和乐

本节单层传递与环分析中，$R_i^{(\tau)},D_i,O_i,B_i,P_i,I_i,\pi_i$ 为对应层量（即 §5 的 $R_i^{(\tau)}$、$D_i^{(\tau)}=E_i+O_i^{(\tau)}$ 等，层标从简）；分配—乘积传递规则 R2 另记事件前历史剩余 $R_i^{H,(\tau,-)}:=R_i^{H,(\le\tau-1)}$，并以事件前可动用余额 $\widetilde R_i^{(\tau,-)}:=R_i^{H,(\tau,-)}-E_i$ 为源侧基准，二者不混用。差异化对象 $X=\pi_i=R_i^{H}/D_i$ 取历史量（§7.1）；本节的单层 $\pi_i^{(\tau)}$ 仅用于层传递与乘性对齐，两者不混写。

**乘积传递结构**【规则 R2】：对第 $\tau$ 步的成功主动边 $e:i\to j$，定义传递因子与留存份额

$$
r_e:=r_{ij}:=\frac{E_{i\to j}}{\widetilde R_i^{(\tau,-)}}\in(0,1],
\qquad
r_{i,\text{留}}:=1-r_e\ge0.
$$

R2 不改变定义 16、19 的支付与账目，只规定主动边权、路径乘积与有向闭路和乐；失败事件或无主动边时不适用。沿主动路径 $i_0\to i_1\to\cdots\to i_n$（各边各自记于其事件层）取乘积

$$
\prod_{e\in\,\text{path}}r_e
=\frac{E_{i_0\to i_1}}{\widetilde R_{i_0}^{(\tau_0,-)}}
\cdots
\frac{E_{i_{n-1}\to i_n}}{\widetilde R_{i_{n-1}}^{(\tau_{n-1},-)}}.
$$

路径乘积是各边相对其源侧事件前可动用余额的连乘，不表示同一层内可直接转出的绝对额；实际支付额仍按定义逐边由源节点支出。中间节点自己的产出 $P_k$ 另作独立源项线性叠加，不能把路径乘积乘到终点节点自己的产出上。对由主动边构成的有向闭路 $C$ 定义

$$
\lambda_e:=\ln r_e,\qquad
\Lambda_C:=\sum_{e\in C}\lambda_e,\qquad
\Omega_C:=\prod_{e\in C}r_e=e^{\Lambda_C}.
$$

若允许逆边，须另定逆边因子 $r_{e^{-1}}$（缺口 13）；无向闭路不定义和乐。闭环积 $\Omega_C=1$ 等价于单值传递，$\Omega_C\ne1$ 给出环和乐（拓扑缺陷／反馈源）。乘积传递不要求先成环；环只额外提供闭环条件与反馈。令 $u_i=\ln Y_i$，边传递又可写为 $u_j-u_i=\ln r_{ij}$（先在 $r_e>0$ 的实正域定义；复谱权的解析分支在 §7.4 之后处理）。R2 给出差异动力学的完整乘积传递机制，并作为有限图闭路和乐的乘积根据；纯质数幂槽位完备与槽位计权判据见 §7.4。主链的回边代价单调性、共享核守恒与环秩归属不依赖 R2。具体解析形式、逐边校准与一般图推广仍属缺口 13、25、28。

**与利润率的乘性对齐**【规则校准】：层传递使用单层正势（历史差异化对象 $X=\pi_i=R_i^{H}/D_i$ 在 §7.1 分记）

$$
Y_i:=1+\pi_i^{(\tau)}=\frac{B_i}{D_i^{(\tau)}}>0,\qquad u_i:=\ln Y_i .
$$

要求沿主动边

$$
Y_j=Y_i\,r_{ij}
\iff
E_{i\to j}=\widetilde R_i^{(\tau,-)}\frac{Y_j}{Y_i}.
$$

联立 $Y_j=Y_ir_{ij}$ 与 $r_{ij}=E_{i\to j}/\widetilde R_i^{(\tau,-)}$ 给出 $E_{i\to j}=\widetilde R_i^{(\tau,-)}Y_j/Y_i$，故这是对 $E_{i\to j}$（从而对 $O_i$）的校准条件，不由定义自动成立（§8）。只到这一步：$Y_i$ 是单层正利润率势，$r_{ij}$ 是成功主动边的传递因子；把 $Y_i$ 进一步写成整数频率的复谱势 $Y_i=\eta F_i^{-s}$、并引入桥接 $E_i^\mathrm{bridge}$ 与缺陷 $Z_i$，是 §7.4 的机制对照，其具体参数、定义域与桥接校准待推。新节点或未执行事件节点 $D_j=0$ 时 $Y_j$ 如何定义列缺口 25。$\pi_i^{(\tau)}\le0$ 时 $\ln\pi_i^{(\tau)}$ 无定义，故用 $Y_i>0$ 而非直接 $\ln\pi_i^{(\tau)}$。平均化仍按 §5 的 $\bar\pi=\sum_iR_i^{H}/\sum_iD_i$ 与 §7.4 的共享核；维持代价固定为 $E_i$，不随桥接变化，$D_i$ 经 $O_i$ 与成员集变化使 $\sum_iD_i\dot\pi_i=0$ 出现修正项（§8）。

**纯单调环**【定义】：$n$ 个节点按固有代价序严格单调 $E_1<\cdots<E_n$，前向边 $i\to i+1$（$1\le i\le n-1$），回边 $i\to i-1$（$2\le i\le n$），节点 1 为根。维持代价每个事件步必付（每次事件支付 $E_i$）、各边足额支付（$E_{i-1}\le P_i$）下：

$$
R_1^{(\tau)}=P_1-E_2,\quad R_i^{(\tau)}=P_i+E_i-E_{i-1}-E_{i+1},\quad R_n^{(\tau)}=P_n-E_{n-1},
$$

$$
D_1=E_1+E_2,\quad D_i=E_i+E_{i-1}+E_{i+1},\quad D_n=E_n+E_{n-1},
$$

$$
\psi_1=-E_2,\quad \psi_i=E_i-E_{i-1}-E_{i+1},\quad \psi_n=-E_{n-1}.
$$

$\sigma_i=\psi_i/D_i$ 是净往来源项（辅助诊断）；环上收支逐边配对，$\sum_i(I_i-O_i)=0$。$n=2$ 时两条主动边分别支付 $E_2$、$E_1$，按 R2 以各自事件前可动用余额 $\widetilde R_1^{H,(\tau_1,-)}=R_1^{H,(\tau_1,-)}-E_1$、$\widetilde R_2^{H,(\tau_2,-)}=R_2^{H,(\tau_2,-)}-E_2$ 为分母，故

$$
r_{12}=\frac{E_2}{\widetilde R_1^{H,(\tau_1,-)}},\qquad
r_{21}=\frac{E_1}{\widetilde R_2^{H,(\tau_2,-)}},\qquad
\Omega_2=r_{12}r_{21}
=\frac{E_1E_2}{\widetilde R_1^{H,(\tau_1,-)}\widetilde R_2^{H,(\tau_2,-)}}.
$$

每条成功主动边满足 $0<r_e\le1$，故二环和乐 $0<\Omega_2\le1$；其具体值依赖两条边所在层的事件前可动用余额，不取与节点值无关的常数。$\Omega_2=1$ 仅当两条边都把事件前可动用余额付尽。

**环上几何与反馈**：由主动边构成的有向环 $C$ 的和乐统一为 $\Omega_C=\prod_{e\in C}r_e=\prod_{e:i\to j\in C}(E_{i\to j}/\widetilde R_i^{(\tau_e,-)})$，取决于支付额与各源节点事件前可动用余额；无向闭路或含逆边的闭路不定义（逆边因子见缺口 13）。它按完整乘积传递机制进入差异动力学反馈项

$$
\mathcal B^-(t)=-\sum_C\kappa(C)\int_0^t\mathcal K(t-t')\big(1-\Omega_C(t')\big)\,dt'
$$

在 $\widetilde R_i^{(\tau_e,-)}>0$（故 $r_e>0$、$\ln r_e$ 有定义）时由 $\Omega_C\gtrless1$ 判定符号；复 $s$ 下 $\Omega_C$ 为复数和乐，其相位读法与实反馈的耦合未定（§8）。反馈项中的环权重 $\kappa(C)$、核 $\mathcal K(t)$ 与接入局部转移核的方式待推（缺口 25、27）。接口对齐：`01_差异动力学` §2.2 的反馈形式现写为作用于偏差 $X_i-\bar X$ 的正实反馈摩擦核 $\phi_\mathrm{fb}$ 与环族拉普拉斯算子 $L_{\mathcal C}$ 的卷积（乘积传递比值 $r_{ij}$ 对称化为电导 $g_{ij}^\mathrm{fb}$ 进入 $L_{\mathcal C}$，读出关联 $K(t)$ 与摩擦核分工）；上式 $(1-\Omega_C)$ 保留为本节按 R2 和乐写出的早期候选记录，其在 $L_{\mathcal C}$ 上的具体映射仍属缺口 25、27 未闭，且接口一致性文稿命题 R-P2 与模拟实测表明直接用 $r_e$ 作权重会被源余额比放大异质性。

**流量吸收比与环上每节点皆源**【定义/指定】：另记流量吸收比 $\rho_{ij}:=E_{i\to j}/B_i$（$B_i=P_i+I_i$ 为该层产出与收入之和），它描述支付占层收入产出总额的比例，与 R2 的 $r_e=E_e/\widetilde R_i^{(\tau,-)}$ 不同；不要将两者混用。取简单有向环 $i\to i+1$（模 $n$），环上每节点恰有一条入边。只看环本身时，由 $B_i=P_i+I_i$ 与 $I_i=E_{i-1\to i}=\rho_{i-1,i}B_{i-1}$ 有 $B_i=P_i+\rho_{i-1,i}B_{i-1}$，若环上各 $\rho_{i-1,i}$ 在层间取同一值，形式解为

$$
B_i=\frac{\sum_{k\in C}\Gamma^{\rho}_{k\to i}P_k}{1-\Omega^\rho_C},
\qquad
\Gamma^{\rho}_{k\to i}:=\prod_{e:\,k\leadsto i}\rho_e,\quad \Gamma^{\rho}_{i\to i}=1,
\qquad
\Omega^\rho_C:=\prod_{e\in C}\rho_e.
$$

这里 $\Gamma^\rho$、$\Omega^\rho$ 是流量吸收比的辅助乘积，不是 R2 的路径乘积与和乐 $\Omega_C$。由 $B_i=P_i+E_{i-1\to i}>E_{i-1\to i}$ 只能推出 $\prod_i\rho_{i-1,i}<1$，即 $\Omega^\rho_C<1$，保证上式分母为正；该不等式不转移到 R2 的和乐 $\Omega_C$。若另有环外往来或外部注入，只作为附加源项进入同一线性叠加，不计为环自身的产出。

**环的总产出**：由节点源合成，$\sum_{i\in C}B_i=\sum_{i\in C}P_i+\sum_{i\in C}I_i$；环上没有独立于节点的总量。

**剩余与下一轮**【定义/指定】：一层内的剩余仍为 $R_i^{(\tau)}=B_i-O_i-E_i$。若下一轮把剩余再当源，须另立回流规则，例如下一轮节点源写为 $P_i'+(R_i^{(\tau)})_+$（赤字另记）；现行 $B_i=P_i+I_i$ 不自动把上一轮的 $R_i^{(\tau)}$ 计入。

**一般图**：分支时各环和乐符号不定，无闭式界；平均化极限 $\pi_i\to\bar\pi$ 时 $Y_i\to1+\bar\pi$，边因子与和乐须满足相应一致性条件，收敛条件未给（§8）。

## 7 差异动力学推演

### 7.1 四元组与五步链的对位

| 元语言槽位 | 节点弦的量 | 依据 |
| :--- | :--- | :--- |
| $X$（被差异化的属性） | 利润率 $\pi_i=R_i^{H}/D_i$；差异动力学元对象，已指定 | §5 |
| $N$（扩大化对象） | 节点集 $V$；差异动力学元对象，已指定 | §4 |
| $S$（系统） | 由节点构成的总和（前向边＋回边构成的图）；差异动力学元对象，已指定；具体系统状态不属于差异动力学 | §4 |
| $F$（相变后的系统形式，记 $F_\mathrm{sys}$） | 形式槽位 $F$ 已指定；节点弦相变后的具体形式 $F_\mathrm{sys}$ 待推 | §7.1、§8 |

| 步 | 节点弦的读法 | 状态 |
| :--- | :--- | :--- |
| ① 差异化 | 节点各自取能量谱值 $P_i$（长度像 $L_i=hc/P_i$，不由 $F_i$ 计算），$P_j\ne P_i$ 时 $R_j^{H}$ 等随之不同；失败层只记维持代价，经 $R_i^{H},D_i$ 改变利润率；利润率差 $\pi_i-\bar\pi$；差异化对象 $X=\pi_i=R_i^{H}/D_i$ | 元对象已指定；系统状态、具体形式实现、参数与初态不列入差异动力学 |
| ② 扩大化 | 增殖新增节点与前向边；连接成功按代价选择回边（通用口径：新节点／新边进入既有闭环反馈，仅树状增殖不构成扩大化）；成功主动边按 R2 定义传递因子与留存份额（§6） | R2 完整乘积传递机制已给定；具体解析形式与逐边校准待推 |
| ③ 平均化 | $\pi\to\bar\pi$（§5）与共享核 $\mathcal K(t)$（§7.4）；单层正势 $Y_i=1+\pi_i^{(\tau)}=B_i/D_i^{(\tau)}$ | 一般规律已定；共享核与定量闭合待推 |
| ④ 危机化 | $\bar\pi$ 随 $E_i$ 上升而下降（§5）；扩大失效（§7.2）；全图速率判据未给 | 规律与候选判据已定；可达性未证 |
| ⑤ 相变 | 不预设配对—提升—零点对应；原子化为局部关系／连接减少与孤立化（条件性引理，临-26）；仅记 $A_4$ 预骨架、全局同步等候选结构 | 非已给机制；原子化发生学未闭合；相变输出与 $F_\mathrm{sys}$ 待推 |

$X=\pi$ 的依据：节点弦的记账给出剩余 $R_i^{H}$ 与总付出 $D_i$，利润率 $\pi_i=R_i^{H}/D_i$ 是剩余与付出之比；经单层正势 $Y_i=1+\pi_i^{(\tau)}=B_i/D_i^{(\tau)}$ 与分配比乘积传递对齐（§6）。节点弦的 $\pi_i$ 是记账定义；频率势对齐只作相变前机制对照，不作为质数扇区主链条件；质数频率值的谱侧对照按不同频率值计权由 §7.4 的频率值支撑覆盖给出（仅作 $\zeta$ 侧对照，不充当 $\psi$ 的槽位判据），具体定量校准待推（§7.4）。差异动力学的指定元对象是差异化对象 $X$、扩大化对象 $N$、系统 $S$（由节点构成的总和）与形式 $F$；系统状态、具体形式实现、数值参数与初态不属于差异动力学，五步链与机制不依赖其具体取值。

### 7.2 增殖与扩大失效

**$V_s$ 节点判据**【恒等】：候选目标集 $\mathcal E_i^\mathrm{c}=\{t\ne i:E_t\le P_i\}$，故

$$
\mathcal E_i^\mathrm{c}=\varnothing\iff\nexists\, t\ne i:\ E_t\le P_i ,
$$

同值近似 $P_i\simeq E_i$ 下化为 $\mathcal E_i^\mathrm{c}=\{t\ne i:F_t\le F_i\}$：$V_s=\#\{i:\mathcal E_i^\mathrm{c}=\varnothing\}$ 是不存在其他节点代价不高于自己产出的节点集，同值近似下即全图最低频率节点集；若全图有唯一最小代价节点 $i^*$，则 $i^*\in V_s$，其余节点都有候选目标。余额可行目标集 $\mathcal E_i^\circ=\{t\in\mathcal E_i^\mathrm{c}:E_t\le\widetilde R_i\}$ 可以因本层余额不足而为空，这不改变节点是否计入 $V_s$。

**环秩密度**【条件恒等】：若长期统计要求成立（每个 $i\notin V_s$ 至少发一条回边），则由 $N_\mathrm{back}\ge V-V_s$ 与 $\beta_1=N_\mathrm{back}$，

$$
\frac{\beta_1}{V}\ge1-\frac{V_s}{V}.
$$

**事件归属与扩大失效**【恒等】：不欠账口径下，一次成功增殖（$1\le k\le K_i$）只新增 $1$ 个节点与 $1$ 条前向边，不建回边，故

$$
\Delta V=1,\qquad \Delta N_\mathrm{back}=0,\qquad \Delta\beta_1=0 .
$$

回边与环秩只由连接成功增加：一次成功连接（本步维持代价已付，目标选择落在 $\mathcal E_i^\circ\ne\varnothing$ 内）在 $i$ 与 $t\in\mathcal E_i^\circ$ 之间加一条回边，$\Delta N_\mathrm{back}=1$、$\Delta\beta_1=1$；连接失败（候选集为空或选中不可支付目标）不加边、$\Delta N_\mathrm{back}=0$。因此节点扩大按增殖成功子概率 $(1-p_{\text{连}})b_i$ 读，$\beta_1$ 计的是连接成功次数，不用增殖事件代替连接操作。上界 $K_i$ 有限时，增殖失败结果不产生后节点、不增 $\beta_1$，且按层记维持代价使 $R_i^{H,(-)}$ 下降、可动用余额 $\widetilde R_i$ 下降、上界 $K_i$ 下降、$b_i$ 下降：失败→余额下降→上界下降→更多 $k>K_i$ 的失败的负反馈使节点扩大化失效有路径可达。余额收缩同时使连接可行目标集 $\mathcal E_i^\circ$ 缩小、$\chi_i$ 下降、$p_{\text{连}}^{\text{成}}$ 下降，回边增长也受同一余额约束。若连接成功条件概率长期过小，节点仍可在图上扩张而长期停在树状（$\beta_1=0$）。

**④ 的联合判据**：差异动力学 ④ 要求扩大失效且 $g_X<0$。节点弦的扩大失效由增殖成功子概率 $(1-p_{\text{连}})b_i\to0$（可动用余额 $\widetilde R_i<h\Rightarrow K_i=0\Rightarrow b_i=0$，或在成功段无谱质量）判定；$V_s$ 占比与连接成功条件概率 $\chi_i$（受余额可行目标集与目标选择核约束）决定回边与闭环，不代替增殖率。$g_X<0$ 的全图速率形式未给（§8）。这是单次事件判据加反馈机制，不是全图速率判据。

**统一阶段判据与阶段判定（口径索引）**：按《CQM_探索_节点弦_差异动力学通用_第一性拉通与A4分层（论文式推导）》§3.0.1–§3.0.2 与 §8.4–§8.5，节点弦上在无扩大化闭环阶段判定阶段判据是否成立，按 D0 与 $C_1$ 判定（②扩大化环节按定义并入入环反馈效果，不另立判据）；这不是完整差异动力学意义上的相变判定，具体相变情形与相变条件须走完①–⑤完整五步链。先由闭环 Schur 补推出参数待定的一般记忆核：标量形式 $\widehat K(s)=\lambda\sum_\alpha w_\alpha/(1+s\tau_\alpha)$，全状态双通道分别取平均核 $K_0$ 与偏差核 $K_1$，参数 $\lambda_\nu,w_{\nu\alpha},\tau_{\nu\alpha}$ 待定；固定 $(B,S)$ 后核唯一，一般闭环族不唯一。特征方程 $P(s)=sD(s)+\lambda N(s)=0$ 的根对任意正参数均位于开左半平面，偏差通道对任意正参数指数衰减；固定 $M$ 的极点区间分型给出简单根三分支：A（全部互异负实根且最慢根正留数，$a(t)>0$、$\dot a(t)<0$）、B（某内部区间三根，最慢根负留数，最终过零）、C（含共轭复根，振荡或最终为负）；全实根并不充分。单指数 $M=1$ 为同一分型退化：$4\lambda\tau<1$ 属 A、$=1$ 为重根边界仍正且单调、$>1$ 属 C 复根振荡，故单指数同样适用。平均模负漂移须落在连续核单调参数域或离散 $S_\mathrm{sat}$ 内，不能由正实核自动推出。随后按 §8.4–§8.5 的 $C_1$ 阶段判定与②扩大化环节分析：D0 指定 $X=\pi_i=R_i^{H}/D_i$、$N=V$、系统 $S$ 与平均量 $A=\bar\pi$；前置平均趋势与平均量下降合并为无扩大化闭环阶段判据 $C_1$——在闭环反馈＋记忆核、无扩大化、无新差异量注入的统一条件下，同一闭环生成元的偏差扇区有谱隙 $\gamma_\mathrm{avg}>0$（包络衰减、渐近 $g_X<0$），平均模有负漂移（$\bar\pi$ 持续下降）。②扩大化环节按定义并入入环反馈效果，不另立判据：新节点／新边进入既有闭环反馈即对旧核平均化率产生抵抗效果，不要求差异增长率转正，不设数值门槛，效果大小属额外维度；不以新核分型为依据；对扩大化节点自身的 $X$ 不设预先差异要求（只要求 $X$ 属性有定义且实际入环，“新节点的 $X$ 未平均化”只指尚未并入旧闭环平均化域）。仅树状增殖未入环不构成扩大化；扩大化后若要继续分析后续阶段，再以新核重判 $C_1$。有限分型表只列旧核的 A/B/C 与重根边界及其 $C_1$ 阶段读数，扩大化环节不入表。$C_1$ 只作为无扩大化闭环阶段判据与中间必要条件，不覆盖、也不替代完整五步链（①–⑤）；尤其②扩大化后新核动力学生成（波方案 §3.24 与 DF8.4c 已给已知新块条件性块更新接口；§3.25 与 DF8.4d 在扩张后同步平滑胞腔显式识别 $b,c,e,f,d$ 并化为秩一反馈；§3.26 与 DF8.4e 又把旧块参数漂移隔离为 (W198) 并给出由加入前旧核到扩张后完整核的两阶段更新 (W199–W200)；§3.27 与 DF8.4f 按既有定义 12 与 (W95) 给出成功增殖后新节点出生首步初始快照 (W201)–(W202)，证明首步 $x=0$ 使秩一反馈为零且无出边不入环 (W203)，并给出以后单边回边余额门槛 (W204) 与有向 SCC 入环见证 (W205)，§3.28 与 DF8.4g 又给出第二事件步前余额 $B_\star^{(2)}=E_\star(n_\star Z_\star+M_\star-1)$ (W206)、单回边条件 (W207)、首步后连接倾向系数 (W208)、第二事件步闭合旧闭环条件概率 (W209) 与局部乘积态下旧节点入边计数生成函数 (W210)，§3.29 与 DF8.4h 给出新增候选目标后的重分配守恒 (W211) 与带可行指示增量分解 (W212)–(W213)（比例收缩 (W214)–(W215) 仅为附加约定）；§3.30 与 DF8.4i 给出含成功支付项的余额递推 (W216)、倾向更新 (W217)、条件入环概率 (W218)、首次成功停时 (W219)、资格停时 (W220) 与删点概率 (W221)；§3.31 与 DF8.4j 给出出生全局时刻条件生存／停时分布 (W222)、条件无出生乘积 (W223) 与多出生生成函数 (W224)；§3.32 与 DF8.4k 给出剩余非负下界 (W226)、剩余不足维持费的删点判据 (W227)、删点概率 (W228) 与累计吸收 (W229)；§3.33 与 DF8.4l 给出分段胞腔时间有序拼接 (W230)–(W232)、边界注入 (W233) 与窗口有效核 (W234)；§3.34 与 DF8.4m 给出目标选择核支撑／归一化 (W235)、可行/不可行质量分解 (W236) 与重分配可行域 (W237)–(W238)，$\mu$ 是允许的归一化概率分布族而非缺口；§3.35 与 DF8.4n 以实际成功指示 $I_m^\mathrm{succ}$ 与路径指示 $J_m=\prod_{r\le m}(1-I_r^\mathrm{succ})$ 给出首次成功质量 (W239)、删点先于成功质量 (W240)、有限时域恒等式 (W241) 与终局概率分解 (W242)，并修正 (W219) 不能把 $J_{m-1}$ 换为条件概率乘积；§3.36 与 DF8.4o 给出边界参考缺陷 (W243)、边界线性化分解 (W244)、$g_a=M^{(a)}d_a$ (W245)、含 $J_a$ 的边界一步递推 (W246) 与修正传播 (W247)，(W233) 仅 $J_a=I$ 特例；§3.37 审计 (W248) 判定 $\mathrm{C}_{②}$ 尚未闭合；§3.38–§3.39 与 DF8.4q 给出③平均化在新核上的条件重判 (W249)–(W255)：全局偏差收缩 $\rho(A'_\perp)<1$、覆盖 $\lambda_2(L_{\mathcal C'})>0$、扩大集加权平均与方差跳变、持续噪声残差底，明确 $\mathrm{C}_{③}$ 未闭合；§3.40–§3.41 与 DF8.4r 给出④危机化方差一步增量 (W256)、$g_X<0$ 判据 (W257)、有效扩大失效 (W258)、窗口式判据 (W260)–(W262) 与两个反例，明确 $\mathrm{C}_{④}$ 未闭合；§3.42–§3.43 与 DF8.4s 给出⑤新形式 $F$ 的形式槽位 (W263)、新奇性—扬弃保留必要条件 (W264)、差异源重建形式条件 (W265)、条件性槽位判据 (W266)、规则缺口集合 (W267) 与四类排除项 (W268)，明确规则层未给出 $F$ 的实现、$\mathrm{C}_{⑤}$ 未闭合；§3.44–§3.45 与 DF8.4t 给出五步链逐项闭合审计 (W269)、必要行 (W270)、槽位条件充分行 (W271)、未闭合不等于否证边界 (W272) 与条件性判据框架 (W273)，审计结论为当时五步均未闭合、$\mathrm{DD}_5$ 未闭合；§3.46 与 DF8.4u 以 $X_i=\pi_i$ 给出逐节点差异恒等式与逐事件差异生产项 (W274–W276)，将 $\kappa_{①}$ 更新为闭合 (W277)；§3.47 与 DF8.4v 依模型输入槽位补最小同空间形式输入 $F_0$ (W278–W281)，更新审计为①闭合、②③④未闭合、$\mathrm{C}_{⑤}^\mathrm{input}$ 已实例化而轨迹未判 (W282)，§3.48 核验 W281 步5→6 为单步④窗口但长期容量与严格先后未证 (W283–W285)，§3.49 在受限模型类 $\mathscr M_2$ 上给出五步链实例级闭合见证 (W286–W290)：闭式新核演化、$A'_\perp=31/40<1$、容量为空的④窗口与 $F_0$ 轨迹到达均成立，记作 $\mathrm{DD}_5^{\mathscr M_2}$；一般规则域 $\mathrm{DD}_5^\mathrm{all}$ 仍开放。§3.50 与 DF8.4y 进一步把一般有限节点同步过程写成方程接口：非线性 Markov 母方程 (W291)、闭式条件漂移 (W292)、噪声协方差 (W293)、固定节点集精确方差平衡 (W294)、扩大化方差跳变 (W295)、五步方程接口 (W296) 与局部线性化二次型 (W297)；该展开是方程形式层，不给出一般域 $\mathcal B_\omega,A'_\perp,\Xi$ 的闭式，不闭合 $C_{②}$–$C_{⑤}$，不推出 $\mathrm{DD}_5^\mathrm{all}$ 或相变。§3.51 与 DF8.4z 再补含 R1 删点与出生的一般方差递推 (W298)–(W300)，并以次随机转移核 $\mathsf T_n=\mathcal Q_n+\mathcal R_n+\mathcal B_n+\mathcal D_n$ (W301) 给出首次入环／出生／删点及“先出生后入环”的路径和 (W302)、更新方程与 Neumann 解 (W303)，将 W20 的分散接口统一为全局算子式；规则值与可求和界未给，W20、$C_{②}$ 与完整新核动力学生成仍未闭合 (W304)。§3.52 与 DF8.4aa 由 (W294) 给出平均化充分条件 $\kappa=2\gamma-L^2>0$ 与残差底 $\sigma^2/\kappa$ (W305)、线性化谱充分条件 $\alpha>\ell^2/2$ (W306) 及④窗口下降的充分界 (W307)；参数仍须由规则给定，不闭合③／④或相变 (W308)。§3.53 与 DF8.4ab 给出几何首达时间界 (W309)、零噪声超鞅最大不等式 (W310) 及④窗口必含高于残差底偏移的必要条件 (W311–W313)，同样不闭合③／④或相变。§3.54 与 DF8.4ac 给出变节点集一般一步方差全通道恒等式 (W314)、加法矩账目 (W315)、停时累计恒等式 (W316–W317)，仍不闭合 W20、②–⑤或相变。§3.55 与 DF8.4ad 给出标记核规则级有限和 (W318)、出生／连接边际矩 (W319) 与节点数／边数增量期望 (W320–W321)，仍不闭合 W20、②–⑤或相变。§3.56 与 DF8.4ae 给出首次标记时间生成函数与预解式 (W322)、先出生后入环两阶段生成函数 (W323)、出生时刻新核块随机更新 (W324) 与截断等待界 (W325–W326)，仍不闭合 W20、②–⑤或相变。§3.57 与 DF8.4af 证明局部块三角性使 $\gamma_{31}\equiv0$、$c_\Sigma\equiv0$，秩一反馈消去，②新核变化只来自旧块参数漂移 (W327–W330)，仍不闭合②或相变。§3.58 与 DF8.4ag 给出目标重分配诱导的 $\delta\eta$、$\Delta\mathcal E$ 与非父节点旧块显式增量 (W331–W334)，仍不闭合②或相变；§3.59 与 DF8.4ah 给出 $\delta J_i^{qq}$ 变分恒等式 (W335)–(W338)，仍不闭合②或相变；§3.60 与 DF8.4ai 给出 $\delta\mathcal C_i$ 的阈值有限和与旧块全输入显式化 (W339)–(W342)，仍不闭合②或相变；§3.61 与 DF8.4aj 给出新节点 $\mathbf r,\mathbf s$、$d$ 与完整分块组装 (W343)–(W346)，仍不闭合②或相变；但闭式等待时间、删点—图变联合律及完整新核动力学生成仍未闭合）、④危机化与⑤新形式 $F$ 判据仍未闭合。论文式 §8.5 已给出节点弦模型内的阶段结果：DF8.5 在零和偏差子核与冻结 $V^\circ,D_i$ 的链 P 连续条件模型上证明 $C_1$ 的偏差扇区（$\gamma_\mathrm{avg}>0$ 的指数包络），其平均模守恒是该子核投影的代数结果；DF8.6 给出定义 29 口径下扩大化两阶段方差精确跳变与环条件必要条件；DF8.7 给出 $C_1$ 平均模扇区的无删点窗口精确判据，DF8.9 给出饱和条件 S_sat 下的严格闭合与不能无条件化的合法反例；DF8.8 给出节点弦 $C_1$ 的统一表述；DF8.10 给出已入环、产生抵抗效果并记录效果大小的五步合法路径（$g_X^{(5)}=453077/352800>0$ 仅作效果大小记录）。主模型参数识别（含 $\mathcal M_0$ 与 S_sat 的规则来源）与扩大化效果大小的第一性刻画仍属待推（缺口 9、14、19、31，状态不变）；$\bar\pi$ 下降是 $C_1$ 的平均模分量，不作通用平均化定义。

### 7.3 回边代价几何

以下定理 A、B 按原子操作逐事件记账：记事件前节点历史余额与历史总付出为 $R_i^{H,(-)},D_i^{(-)}$，事件后量加 $\mathrm{new}$。单层书写只在明确该层维持代价已计入时使用。

**边支付额**【定义】：每条边是带符号实数：主动边（付出）为负、被动边（获得）为正。回边 $i\to t$ 在源侧记 $-E_{i\to t}$、目标侧记 $+E_{i\to t}$，全图逐边配对，总量守恒（§5）。回边的支付额 $E_{i\to t}=\min(E_t,P_i)$，在候选目标集 $\mathcal E_i^\mathrm{c}$ 内 $E_{i\to t}=E_t$；成功连接的目标须进一步落在余额可行目标集 $\mathcal E_i^\circ$ 内，故实际支付 $E_t\le\widetilde R_i$。

**定理 A（源节点的代价单调性）**【恒等】：节点 $i$ 在一次连接事件中选中 $t$ 且成功（$D_i^{(-)}>0$），本层支付维持代价 $E_i$ 与回边 $E_t$，无产出，故

$$
R_i^\mathrm{new}=R_i^{H,(-)}-E_i-E_t,\qquad
D_i^\mathrm{new}=D_i^{(-)}+E_i+E_t,
$$

$$
\pi_i^\mathrm{new}(t)=\frac{R_i^{H,(-)}-E_i-E_t}{D_i^{(-)}+E_i+E_t},\qquad
\pi_i^\mathrm{new}(t)-\pi_i=-\frac{(E_i+E_t)(D_i^{(-)}+R_i^{H,(-)})}{D_i^{(-)}(D_i^{(-)}+E_i+E_t)},
$$

$$
\frac{\partial\pi_i^\mathrm{new}}{\partial E_t}=-\frac{D_i^{(-)}+R_i^{H,(-)}}{(D_i^{(-)}+E_i+E_t)^2}<0 .
$$

其中 $D_i^{(-)}+R_i^{H,(-)}=\sum_{\text{既往层}}(P_i+I_i)>0$。故在余额可行目标集 $\mathcal E_i^\circ$ 内，**固有代价 $E_t$ 最小 $\iff$ 自身利润率 $\pi_i^\mathrm{new}$ 最大**，与历史 $R_i^{H,(-)},D_i^{(-)}$ 的取值无关；余额门槛只把可行集合截为 $\mathcal E_i^\circ$，不改变其中的代价单调序。

**定理 B（新节点、被回节点与利润率差异）**【恒等】：新节点 $j$ 除前向出生供给外无其他往来，取满足原子互斥的最简两步路径：出生（初始配额 $E_j$，无事件）$\to$ 一次产出事件（读 $P_j$、支付维持 $E_j$）$\to$ 一次连接事件 $j\to t$ 且成功（支付维持 $E_j$ 与回边 $E_t$）。两步后累计

$$
R_j^\mathrm{new}=E_j+(P_j-E_j)+(-E_j-E_t)=P_j-E_j-E_t,
\qquad
D_j^\mathrm{new}=E_j+(E_j+E_t)=2E_j+E_t,
$$

$$
\pi_j=\frac{P_j-E_j-E_t}{2E_j+E_t},\qquad
\frac{\partial\pi_j}{\partial E_t}=-\frac{P_j+E_j}{(2E_j+E_t)^2}<0 .
$$

连接事件前 $j$ 的余额为 $P_j$，可动用余额为 $\widetilde R_j=P_j-E_j$；连接成功须 $E_t\le\widetilde R_j=P_j-E_j$（这已蕴含候选条件 $E_t\le P_j$）。若 $P_j\le E_j$，则 $\widetilde R_j\le0$，任何正支付目标都不可行，$j$ 须继续产出积累；付得起时 $\pi_j\ge0$，边界 $E_t=P_j-E_j$ 给出 $\pi_j=0$。$\pi_j<1$ 不自动成立；特别地，同值近似 $P_j=E_j$ 时 $\widetilde R_j=0$，正支付回边不可行，故不能把同值近似直接代入得到正支付目标下的利润率公式。

被回节点 $t$ 收入增 $E_t$、$D_t$ 不变，$\pi_t^\mathrm{new}=\pi_t+E_t/D_t$。新节点与被回节点的利润率差异

$$
\pi_j-\pi_t^\mathrm{new}=\frac{P_j-E_j-E_t}{2E_j+E_t}-\pi_t-\frac{E_t}{D_t},\qquad
\frac{\partial}{\partial E_t}=-\frac{P_j+E_j}{(2E_j+E_t)^2}-\frac{1}{D_t}<0 .
$$

**结论**：在各自余额可行目标集内（源节点用其 $\mathcal E_i^\circ$，新节点用其自身的 $\mathcal E_j^\circ$），较小的 $E_t$ 分别最大化源节点利润率 $\pi_i^\mathrm{new}$（定理 A）、新节点利润率 $\pi_j$ 及新-被回利润率差异 $\pi_j-\pi_t^\mathrm{new}$（定理 B）。若同一目标同时落在两节点各自的可行集内，则它随自身代价 $E_t$ 的偏序对两者同时最优；两节点可行集不同，不能把一方可行集直接当作另一方的公共可行集。这是 $X=\pi$ 侧的 ② 判据。

**一般情形**：多回边、回边落回前节点（$t=i$）、超过一次产出事件的历史积累以及余额门槛随层变化时，上式不成立，为条件结论（§8）。

### 7.4 全局共享 $\mathcal K(t)$ 与算术链

**全局共享核**【定义/指定】：平均化的记忆核形式，同一标量核作用于所有节点：

$$
\dot\pi_i(t)=-\lambda\int_0^t\mathcal K(t-t')\big(\pi_i(t')-\bar\pi(t')\big)\,dt',\qquad \int_0^\infty \mathcal K=1 .
$$

**闭环来源**【机制口径】：$\mathcal K(t)$ 不是外置核。按闭环反馈分块消元（Schur 补），将闭环状态分为慢偏差 $u_i=\pi_i-\bar\pi$ 与未并入平均域的隐藏快模态 $q$；在能量守恒耦合与隐藏块自伴耗散 $S=S^{\mathsf T}\succ0$ 下，消去 $q$ 得 Volterra 核
$$
\Phi(t)=Be^{-St}B^{\mathsf T}=\sum_a e^{-s_at}C_a,\qquad C_a=BP_aB^{\mathsf T}\succeq0,
$$
正实且满足储能 $E=\frac12\lVert u\rVert^2+\frac12\lVert q\rVert^2$、$\dot E=-q^{\mathsf T}Sq\le0$。按此口径，闭环反馈提供慢—快—慢传递结构，R2 的乘积分配传递结构与逐层累计提供隐藏块的传递权重与历史累积，归一化后给出 $\mathcal K(t)$；$M,w_a,\tau_a$ 与 $(B,S)$ 的第一性识别仍属待推（缺口 14、31，状态不变）。

**定理 C（共享核守恒）**【恒等】：由 $\sum_iD_i(\pi_i-\bar\pi)=0$，当每个节点用同一标量核 $\mathcal K$、且成员集与 $D_i$ 不变时

$$
\sum_iD_i\dot\pi_i=-\lambda\int_0^t\mathcal K(t-t')\sum_iD_i\big(\pi_i(t')-\bar\pi(t')\big)\,dt'=0,
$$

故 $\sum_iD_i\pi_i$ 与 $\bar\pi$ 守恒：平均化只把 $\pi_i-\bar\pi$ 拉向零，不改平均利润率。若各节点用各自的核 $\mathcal K_i$，则 $\sum_iD_i\dot\pi_i=-\lambda\int_0^t\sum_iD_i(\mathcal K_i-\mathcal K)(\pi_i-\bar\pi)\,dt'$ 一般非零，$\bar\pi$ 漂移。

**代价最小化**：把平均量漂移 $\lvert\dot{\bar\pi}\rvert$ 记作共享不足的代价，则全局共享核 $\mathcal K(t)$ 是它的零点：相变要求全局共享 $\mathcal K(t)$ 使该代价最小。成员集或 $D_i$ 变化时守恒的修正项未给（§8）。

**频率谱与复谱权**【定义/指定】：

节点只有一套正整数频率本征值（频率本征谱）：固有频率本征值 $F_v\in\mathbb Z_{>0}$（原初节点 $F_\mathrm{root}=1$），涨落频率本征值 $F_\mathrm{fl}^{(v)}\in\mathbb Z_{>0}$。频率谱 $\rho_v(f)$ 是后者的分布，其谱值为 $f=F_\mathrm{fl}^{(v)}$，不是偏离值；频率谱只属于频率与固有时，产出与长度不取频率谱。产出段 $f\le F_v$ 只取能量谱值 $P_v$；增殖段 $f>F_v$ 取涨落频率本征值 $f$，换算偏离 $k=f-F_v$，仅增殖成功结果（$1\le k\le K_v$）以 $k$ 为后节点频率；一步内两谱值不同时出现。代价是能量
$$
E_v=hF_v\quad\text{（维持／供给代价，能量刻度）}
$$
产出 $P_v$ 由 $\operatorname{Spec}(E)$ 直接读出，是独立谱；它的长度像 $L_v=hc/P_v$ 不独立成谱。**不取 $P_v=E_v$**：同值只对应零利润点 $P_v=hF_v$。$E_v$ 与 $P_v$ 的数值关系未定（缺口 30）。$P_v$ 只在产出操作写入；增殖段只取涨落频率本征值 $f$ 并换算偏离 $k=f-F_v$，不写 $P$。长度像 $L_v=hc/P_v$ 与 $c/F_v$ 只在长度像讨论里用；因 $[\hat L_e,\hat F_v]=ic$，$L$ 与 $F$ 不能在同一同时本征态上配对。后节点 $F_j$ 取 $k$ 的正整数本征值，其分布未给（§8）。$\operatorname{Spec}(E)$ 不是 $F$ 谱经 $hn$ 的像；$P_v$ 也不由 $hF_v$ 算出。

每个整数频率 $n$ 都带复谱权
$$
W_n(s)=c\,n^{-s}=c\,n^{-\sigma}e^{-i\omega\ln n},\qquad s=\sigma+i\omega .
$$
幅值 $n^{-\sigma}$、相位 $-\omega\ln n$，是整数频率谱权的幅值—相位描述；$s=1$（$\sigma=1,\omega=0$）给固有代价长度像的参考值
$$
W_n(1)=\frac{c}{n},\qquad \frac{c}{F_v}=W_{F_v}(1)
$$
（$W_n(1)$ 是固有代价长度像 $c/F_v$ 的谱权写法，与能量刻度代价 $E_v=hF_v$ 的乘积为 $hc$，不充当 $L_v$）。
所以复数是整数频率本征值的谱描述，不是质数化才引入的附加结构；$s\ne1$ 不改变 $s=1$ 的参考值。算符 $\hat L_e$、$\hat F_v$ 不对易，不能把它们同时取成这里的 $c/F$ 与 $F$；$W_n(1)$ 只是固有代价长度像的参考，不是能量谱的定义或取值，产出谱值由产出段读取 $P_i$，长度像按 $L=hc/P$ 换算。$F_\mathrm{root}=1$ 使 $E_\mathrm{root}=h$ 为最小代价；代价序边界 $\{t:E_t\le P_i\}=\{t:hF_t\le P_i\}$ 在同值近似下化为 $\{t:F_t\le F_i\}$，含根当且仅当 $P_i\ge h$（同值近似下恒含根）；$P_i<h$ 的亏损节点不能以根为被回节点；这与“原初节点不设例外”的兼容性列入 §8。

**频率值支撑与有效谱计数**【定义/指定】：对节点集 $V$，记频率值支撑、频率占据数与纯质数幂槽位占据集
$$
\operatorname{Spec}_F(V):=\{F_v:v\in V\}\subseteq\mathbb Z_{>0},
\qquad
m_n:=\#\{v\in V:F_v=n\},
$$
$$
\mathcal P_{\mathrm{pow},X}:=\{(p,k):p\in\mathbb P,\ k\in\mathbb N^+,\ p^k\le X\},
\qquad
\mathcal O_{\mathrm{pow}}(t):=\{(F_v,k_v):v\in V(t),\ F_v\in\mathbb P\}.
$$
这里对频率为质数的节点另记位置标记 $k_v\in\mathbb N^+$；记录 $p^k$ 表示频率为质数 $p$ 的节点弦占据第 $k$ 个位置标记的槽位 $(p,k)$，不是节点频率值 $p^k$，节点频率仍为 $F_v=p$。频率像 $D=\operatorname{Spec}_F(V)$ 只记录不同频率值；同一质数频率的多个槽位在 $D$ 中只投影为一个频率值 $p$，因此质数幂槽位完备不能只由 $D$ 判定。非质数幂频率对应至少两个质数频率槽位的多频组合，不进入纯槽位和，若计入完整频率描述另记修正 $\Delta_{\mathrm{comp}}$。

相变 I 的质数扇区中，$Z_F$ 按不同频率值计有效谱权；同一频率的多个节点视为微观简并，只计一次频率值权重：
$$
Z_F(s):=\sum_{n\in\operatorname{Spec}_F(V)}W_n(s)
=c\sum_{n\ge1}\mathbf 1_{\{m_n\ge1\}}\,n^{-s}.
$$
这里 $Z_F$ 不是按节点重数加权的 $\sum_vW_{F_v}$，也不是 $\psi$ 的槽位求和。

**主次关系（固定口径）**：节点弦算术主线以纯质数幂槽位占据完备 $\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)$ 与按不同槽位 $(p,k)$ 计权一次 $\ln p$、直接得到 $\psi_F(X)=\psi(X)$ 为主；$\zeta$ 的 Dirichlet 级数／Euler 乘积只是次级全局结构对照；显式公式右端零点谱与逐项谱权为外部边界，不进入主线判据。 在此口径下，$\psi$ 是节点弦主线的时间域／动力学读出核心，全局振荡、记忆核、相变、耦合常数与相变量子接口围绕槽位占据演化与 $\psi$ 展开；记忆核 $K(t)=e^{-t/2}(\psi(e^t)-e^t)$ 为候选记忆侧读出，显式公式零点谱只是其外部谱表示；相变、耦合常数与 $☯$ 接口的证明状态按原文保留，不因此升格为已证。

**纯质数幂槽位完备与 $\psi(x)$（主判据）**：

素因子分解 $n=\prod_p p^{k_p(n)}$ 对每个正整数都成立，其算术存在性不需要另一层机制。节点弦需要由演化回答的是槽位占据集 $\mathcal O_{\mathrm{pow}}(t)$ 是否满足阈值完备与每个槽位一次 $\ln p$ 的计权规则，而不是先预设一个“配对—提升—零点对应”机制。质数幂生成的主候选机制是质数节点量子-声子化：自由交换幺半群 $M\cong\bigoplus_p\mathbb N e_p$ 在原子化达到完全孤立极限（或相应粗粒化）后，$S_n$ 去标签使状态由占据数向量 $(k_p)$ 标记，线性化为对称代数／玻色型 Fock 空间，$\hat a_p^\dagger|k_p\rangle=\sqrt{k_p+1}|k_p+1\rangle$、$\hat N_p=\hat a_p^\dagger\hat a_p$、$\hat F=\exp(\sum_p\hat N_p\ln p)=\prod_p p^{\hat N_p}$；单模占据数 $k_p$ 的算术记录为 $p^{k_p}$，在槽位工作定义下表示频率为 $p$ 的节点弦占据第 $k_p$ 个槽位，不表示物理频率值变成 $p^{k_p}$；加性变量在 $u=\ln f$ 而不是 $kp$，费米型只允许 $k_p\in\{0,1\}$，不能产生高槽位记录。动力学候选为闭环相位单值性：$\theta_p\sim\theta_p+2\pi$、$\hat N_p=-i\partial_{\theta_p}$、候选条件 $\frac1{2\pi}\oint_{\mathcal C_p}p_u\,du=k_p$（$p_u=v_\tau/☯$，$u=\ln f$ 与既有 $u=\ln r$ 须先对齐），质数化给步长 $\ln p$，$\hat a_p^\dagger=e^{i\theta_p}\sqrt{\hat N_p+1}$；记忆核只负责延迟权重、相位偏移与扇区选择，不产生整数谱。形式上相当于玻色型声子（质数声子／算术声子类比），未证与晶格或材料声子同一；紧致回路、步长来源、归一化、选择定则与记忆核接口未证，归临-26。同一质数模式的重复同源累积可读作该模式声子占据数激发（单模记录 $p^{k_p}$、多模记录 $\prod_p p^{k_p}$），但这只是结构对应，不是已证的增殖动力学机制，仍归临-26。原子化是局部关系／连接减少、节点趋于孤立（极端为无连接时节点只剩内禀属性；只有完全孤立且其余属性全同才得到完整 $S_n$，一般原子化不能直接假定完整 $S_n$），不是⑤内独立公设，其趋势须由②扩大化极限、③平均化占优、④危机化及连接衰退／删边律推出；当前②新核生成与 W20 未闭合，故原子化只列条件性引理，归临-26。节点弦本来就是离散的，离散是其本征底空间，不是原子化产物。

阈值内已占据槽位与 $\psi_F$ 定义为
$$
\mathcal O_{\mathrm{pow},X}(t):=\mathcal O_{\mathrm{pow}}(t)\cap\mathcal P_{\mathrm{pow},X},
\qquad
\psi_F(X):=\sum_{(p,k)\in\mathcal O_{\mathrm{pow},X}(t)}\ln p.
$$
若 $\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)$（每个阈值内纯质数幂槽位均被占据，且每个不同槽位只计一次 $\ln p$；同槽位重复节点不重复计权），则
$$
\psi_F(X)
=\sum_{\substack{(p,k)\in\mathcal O_{\mathrm{pow}}(t)\\ p^k\le X}}\ln p
=\sum_{p^k\le X}\ln p
=\psi(X),
\qquad
\psi_0(X)=\sum_{n\le X}\Lambda(n),
\qquad
\psi(X):=\psi_0(X).
$$
这里 $\psi_0$ 是标准右连续 Chebyshev 函数，工作用函数 $\psi$ 按 $\psi(X):=\psi_0(X)$ 定义，对应包含末端质数幂的完整权重情形。
该式只使用左端 $\psi$ 的槽位计权定义，不需要 $\operatorname{Spec}_F=\mathbb Z_{>0}$、Euler 乘积、解析延拓、函数方程或零点谱。有限 $X$ 只要求阈值内纯质数幂槽位完备；系统是否、何时演化出该条件，以及槽位标记 $k_v$ 与计权规则，均属待推。按《CQM_探索_节点弦_切比雪夫-黎曼显式公式ψ的物理意义与质量假设核心研究（探索推导）》的槽位计权定义，每槽位贡献代表频率的对数权重 $\ln p$（$p$ 为选定频率单位后的无量纲频率本征值）；$\psi_F(X)=\sum\ln p$ 是纯质数幂槽位频率的对数权重和，不是总频率和，也不代表自维持能量总和。$\exp(\psi_F(X))=\prod_{p^k\le X}p=\operatorname{lcm}(1,\ldots,\lfloor X\rfloor)$ 只是无量纲频率比乘积。非质数幂多频组合的相对对数修正记 $\Delta_{\mathrm{comp}}$，当前未由动力学给出；上述工作定义是探索口径，不升格为已证定理。纯质数幂槽位集合由 $p\in\mathbb P$、$k\in\mathbb N^+$ 给出，不含 $1$（$1$ 不是质数幂；标准 lcm 中的 $1$ 只是乘法中性项，可省略）。

**全局 $\zeta$ 的 Dirichlet 级数读法（可选全局对照）**：

这里 $\zeta$ 侧谱权仍按不同频率值计权（取固有频率 $F_v$；换成涨落频率 $F_\mathrm{fl}^{(v)}$ 同理；该计权是 $Z_F$ 的谱对照口径，不是 $\psi$ 的槽位计权），
$$
Z_F(s):=\sum_{n\in\operatorname{Spec}_F(V)}W_n(s)
=c\sum_{n\ge1}\mathbf 1_{\{m_n\ge1\}}\,n^{-s},
\qquad W_n(s)=c\,n^{-s}.
$$
若另行假设频率值支撑覆盖全部正整数且权重为 $c$，即
$$
\operatorname{Spec}_F(V)=\mathbb Z_{>0}
\quad(\text{等价于 }m_n\ge1\ \forall n\ge1),
$$
则
$$
Z_F(s)=c\sum_{n\ge1}n^{-s}=c\,\zeta(s)
\quad(\operatorname{Re}s>1),
\qquad
\sum_{n\ge1}n^{-s}=\prod_p(1-p^{-s})^{-1}.
$$
这里 $r_p:=p^{-s}$ 只是复谱权读法的形式记号，不是主规则实数传递因子 $r_e=E_e/\widetilde R_i^{(\tau,-)}\in(0,1]$ 的直接等式。频率值支撑覆盖全部正整数、权重纯粹性、复合频率承载及解析延拓均属待推或外部对照，不由 R2 给出。可在复谱权读法下另记质数频率势 $Y_i=\eta F_i^{-s}$ 及局域因子 $\sum_{k\ge0}(p^{-s})^k=(1-p^{-s})^{-1}$，但只作相变前机制对照，不作为 $\psi(x)$ 的使用条件；复 $s$ 下实利润率如何读取及与记账的桥接列入缺口 24、25、28。Goldbach 加性配对 $2n=p+q$ 是未证猜想，与乘性素因子分解无关，不进入本机制。

**频率势对齐（相变前机制对照，可选）**：在 §6 的单层正势 $Y_i=1+\pi_i^{(\tau)}=B_i/D_i^{(\tau)}$ 上，作为相变前机制对照可要求

$$
Y_i=\eta F_i^{-s}=\eta\prod_p(p^{-s})^{k_p(i)}\quad(\eta>0),
\qquad
\pi_i^{(\tau)}=\eta F_i^{-s}-1.
$$

该对齐只作相变前机制对照或规范读法，不作为相变 I 质数扇区的主链条件；逐边同时要求 $r_{ij}=(F_j/F_i)^{-s}$ 与多分支增殖不相容，质数扇区谱权由 $W_n(s)=cn^{-s}$ 与频率值支撑条件给出。频率势取节点固有频率本征值 $F_i$（身份量）；涨落频率 $F_\mathrm{fl}^{(i)}$ 只是一次事件的频率本征值，不作势的指标；其与势的差异由缺陷 $Z_i$ 吸收（§8）。记账与频率势的桥接由维持代价承担：

$$
E_i^\mathrm{bridge}:=\frac{B_i}{\eta F_i^{-s}}-O_i^{(\tau)},
\qquad
E_i^\mathrm{bridge}=E_i
\iff
\eta F_i^{-s}=\frac{B_i}{O_i^{(\tau)}+E_i}.
$$

可行时两套口径一致；不可行时不得写成恒等式，只能把 $Z_i:=Y_iF_i^s/\eta$ 作为传递缺陷，由反馈项驱动 $Z_i\to1$（§8）。复 $s$ 下 $Y_i,\pi_i$ 一般为复势，实利润率如何取实部／模长或与复扇区对接未定（§8）；$\pi_i\le0$ 时 $\ln\pi_i$ 无定义，故用 $Y_i>0$ 而非直接 $\ln\pi_i$。维持代价固定为 $E_i$，不随桥接变化；单层 $D_i^{(\tau)}=E_i+O_i^{(\tau)}$，历史总付出 $D_i=\sum_\tau(E_i+O_i^{(\tau)})$ 只能经各层 $O_i^{(\tau)}$ 与成员集变化，共享核守恒式 $\sum_iD_i\dot\pi_i=0$ 的修正项由该变化产生（§8）。

**局域因子与质数求和（可选全局对照）**：由 $\ln\zeta(s)=\sum_{k\ge1}\frac1kP(ks)$，Möbius 反演得
$$
P(s)=\sum_{k\ge1}\frac{\mu(k)}{k}\ln\zeta(ks).
$$
质数频率值 $p$ 在频率值支撑中出现时，定义 $P_F(s):=\sum_{p\in\operatorname{Spec}_F}p^{-s}$；在另行假设支撑覆盖 $\operatorname{Spec}_F=\mathbb Z_{>0}$ 且按频率值计权时 $P_F(s)=\sum_p p^{-s}=P(s)$。此处的按频率值计权是 $\zeta$ 侧对照口径，不需要每个素数频率恰有一个节点；若按节点重数求和才会得到加权和；$\psi$ 侧则按不同槽位 $(p,k)$ 计权 $\ln p$，二者不可混用。复谱权读法下，素数频率值的形式权为 $W_p(s)=cp^{-s}$（整体常数吸收进 $c$）；同一素数重复 $k$ 次的谱权为 $(p^{-s})^k$，对 $k\ge0$ 求和得局域因子
$$
\sum_{k\ge0}(p^{-s})^k=\bigl(1-p^{-s}\bigr)^{-1},
\qquad
\prod_p\bigl(1-p^{-s}\bigr)^{-1}=\zeta(s)\quad(\operatorname{Re}s>1).
$$
这里须区分：单条路径乘积只给一个 $r_p^k$；$(1-p^{-s})^{-1}$ 需要 $k\ge0$ 的全部重复／路径求和，即自由乘法幺半群与计数函数；Goldbach 配对 $2n=p+q$ 是配对步骤的加性约束，与乘性 Euler 因子分开，且为未证猜想，不提供质数无穷／密度（Euler 乘积需 Euclid／PNT 型条件）。局域因子连乘为 $\zeta(s)$ 及频率值支撑覆盖、复合频率承载、权重纯粹性与复合自由均只作外部对照或待推，不由已给机制生成；解析延拓与函数方程属外部经典数学，RH／GRH 只作外部前提；定量校准待推（§8）。

**显式公式、零点谱与 RH/GRH 的边界（不属本节主线）**：

经典恒等式

$$
-\frac{\zeta'}{\zeta}(s)=\sum_{n\ge1}\Lambda(n)n^{-s},
\qquad
\Lambda(n)=\begin{cases}\ln p,&n=p^k,\\0,&\text{其他},\end{cases}
$$

及 Riemann–von Mangoldt 显式公式属于外部解析数论。对 $x>1$，

$$
\psi_0^{\mathrm{mid}}(x)
=x-\sum_{\rho}\frac{x^\rho}{\rho}
-\ln 2\pi-\frac12\ln(1-x^{-2}),
$$

其中 $\psi_0^{\mathrm{mid}}(x)=\tfrac12(\psi(x+0)+\psi(x-0))$ 为显式公式的跳跃点半和约定（区别于标准右连续 $\psi_0$）。利用函数方程 $\xi(s)=\xi(1-s)$ 的零点配对 $\rho\leftrightarrow1-\rho$，每一对零点项的分母为 $\rho(1-\rho)$；临界线配对 $\rho=\tfrac12+i\gamma$ 下分母化为 $\tfrac14+\gamma^2$，共轭对给出 Re 展开

$$
\psi_0^{\mathrm{mid}}(x)
=x-2\sqrt{x}\sum_{\gamma>0}
\frac{\tfrac12\cos(\gamma\ln x)+\gamma\sin(\gamma\ln x)}
{\tfrac14+\gamma^2}
-\ln 2\pi-\frac12\ln(1-x^{-2}),
$$

该分母的倒数和与相变量子 $☯$、不对易关系 $[\hat u,\hat v_\tau]=i☯$ 的同源联系见 `CQM_探索_节点弦_集合论分析.md` §4 与 `CQM_探索_节点弦_群论分析.md` §3.8。

写 $\rho=\beta+i\gamma$，则 $x^\rho/\rho=x^\beta e^{i\gamma\ln x}/\rho$；以 $x=e^t$ 读出时，它是 $e^{\beta t}e^{i\gamma t}/\rho$：每个非平凡零点给一个频率 $\gamma$、幅值指数 $\beta$ 的振荡，主项 $x$ 是平均计数。所有质数共享同一零点集 $\{\rho\}$，故这些振荡由同一组 $\gamma$ 锁相，是**全局同步振荡**；$\beta$ 决定包络，$\gamma$ 决定节奏。这是经典数论事实，不是节点弦推出的。节点弦的对应只作机制层对照：整数频率的复谱权在 $s=\sigma+i\omega$ 下给 $F_i^{-s}=\prod_p(p^{-s})^{k_p(i)}$ 与 $e^{-i\omega\ln F_i}=\prod_p e^{-i\omega k_p(i)\ln p}$；同一 $\omega$ 作用于全图可写成“全局同步”的乘法形式，$\sigma$ 给幅值包络。若把 $\zeta$ 的非平凡零点 $\rho=\beta+i\gamma$ 读作全局共振点，则 $\omega=\gamma$ 对应振荡频率、$\sigma=\beta$ 对应包络指数；这一步只是机制层对应，零点集的严格数学对应属外部严格化，定量校准属待推项，不列为已给机制；节点弦不证明 RH/GRH。

RH 断言全部非平凡零点 $\beta=1/2$，在外部采用时等价于 $\psi(x)-x=O(x^{1/2}\log^2 x)$ 与 $\pi(x)=\operatorname{Li}(x)+O(x^{1/2}\log x)$（von Koch 1901）；GRH 是同一陈述对 Dirichlet $L(s,\chi)$ 的非平凡零点的推广；对 $\mathrm{GL}(n)$ $L$ 函数的进一步推广常称大黎曼猜想。节点弦只把“零点共线 $\leftrightarrow$ 全局同步振荡不散”作外部稳定性判据，不证明 RH／GRH；无条件版本的零点计数 $N(T)=\frac{T}{2\pi}\ln\frac{T}{2\pi e}+O(\ln T)$ 控制振荡幅值，特征 $\chi$、导子 $q$、函数方程与各配对扇区的零点同切片表述均未引入（§8 第 29 条）。

显式公式是 $\psi$ 的零点谱展开，不是 $\psi$ 的定义；本文不推导其右端，也不要求节点弦先构造零点谱才能使用 $\psi$。零点谱、逐项谱权、相关算符与相变量子 $☯$ 的显式公式表示均不进入本节主线；若另作外部共振读法，应与节点弦内部动力学严格分开，且不得充当相变触发条件。RH/GRH 按外部解析前提处理，不作本模型内部结论。本节的共享平均核 $\mathcal K(t)$ 与 `06 超导/CQM_超导核心理论.md` §0.6 的质数形式记忆核 $\mathcal K(t)=e^{-t/2}(\psi(e^t)-e^t)$ 不是同一对象，二者是否存在结构性对应依赖 `06` 登记的 M1，本文不改其状态。

**外部依据**（仅列左端 $\psi$、显式公式与经典解析背景）：Riemann (1859)；von Mangoldt (1895)；von Koch (1901)；Weil (1952)；Iwaniec–Kowalski, *Analytic Number Theory* (2004), Ch. 5。

**三点对照**：

| 外部要素 | 节点弦的对应 |
| :--- | :--- |
| 代价最小 | 回边支付额 $E_{i\to t}=\min(E_t,P_i)$；定理 A/B 在各自余额可行目标集内的代价偏序（§7.3） |
| 全局信息共享 | 共享核 $\mathcal K(t)$ 与平均量守恒（定理 C） |
| 算术侧边界（主次） | **主**：纯质数幂槽位完备 $\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)$ ＋按槽位计权 $\ln p$ $\Rightarrow\psi_F(X)=\psi(X)$；**次**：全局 $\operatorname{Spec}_F=\mathbb Z_{>0}$ 的频率值支撑仅作 $Z_F=c\zeta$ 对照；**外部**：显式公式零点谱不属主线 |
### 7.5 产出与收支张量化

**原则**：产 $P$、收 $I$、支 $O$ 不是三个孤立标量，而是同一张收支张量的不同缩并：交易是"源—汇"有序对（秩 2），层与内部标签是附加指标腿；收/支是列/行与 $\mathbf 1$ 的缩并，产出是源向量，剩余是缩并与源项的组合。

**收支张量（分层）**【定义】：层 $\tau$ 记的每笔交易 $e:i\to j$ 带权 $E_e$：前向边 $i\to j$ 记 $E_e=E_j$ 于层 $\tau_j$，回边 $i\to t$ 记 $E_e=E_{i\to t}$ 于层 $\tau_i$；同一权同时给流量吸收比 $\rho_e=E_e/B_i$（$B_i=P_i+I_i$，§5–§6）；R2 的传递因子另按 $r_e=E_e/\widetilde R_i^{(\tau,-)}$ 定义。定义

$$
T^{(\tau)}_{ij}:=\sum_{e:\,i\to j,\ \tau(e)=\tau}E_e\quad(i\ne j),\qquad T^{(\tau)}_{ii}:=m_i^{(\tau)}:=E_i\mathbf 1_{\{i\in A_\tau\}},\qquad T^{(\tau)}\in\mathbb R^V\otimes\mathbb R^V .
$$

行指标 $i$ 为付出方、列指标 $j$ 为获得方（两类指标不同）。产出为节点向量 $P^{(\tau)}\in\mathbb R^V$。记 $\mathbf 1\in\mathbb R^V$ 为全 1 向量，$\mathrm{diag}\,T^{(\tau)}$ 为对角向量；$m_i^{(\tau)}$ 是节点 $i$ 在层 $\tau$ 的持通道流量（实际支付的维持代价；执行事件时为 $E_i$，仅在出生层接收出生供给时为 $0$）。

**账目即缩并**【恒等】：

$$
O^{(\tau)}=T^{(\tau)}\mathbf 1-\mathrm{diag}\,T^{(\tau)},\qquad
I^{(\tau)}=\mathbf 1^\top T^{(\tau)}-\mathrm{diag}\,T^{(\tau)},\qquad
\mathbf m^{(\tau)}=\mathrm{diag}\,T^{(\tau)},
$$

$$
\boxed{\ R^{(\tau)}=P^{(\tau)}+\mathbf 1^\top T^{(\tau)}-T^{(\tau)}\mathbf 1-\mathrm{diag}\,T^{(\tau)}\ },\qquad R=E_\mathrm{root}e_\mathrm{root}+\sum_{\tau\ge1}R^{(\tau)},\qquad \sum_iR_i^{H}=E_\mathrm{root}+\sum_{\tau\ge1}\sum_i\big(P_i^{(\tau)}-m_i^{(\tau)}\big).
$$

逐分量即 $R_i^{(\tau)}=P_i^{(\tau)}+\sum_jT^{(\tau)}_{ji}-\sum_jT^{(\tau)}_{ij}-m_i^{(\tau)}$，与 §5 的逐层定义一致；根初始层 $R_\mathrm{root}^{(0)}=E_\mathrm{root}$ 以边界项保留。非根出生层中 $T^{(\tau)}_{ii}=0$、列和第 $i$ 分量为出生供给 $E_i$、行和第 $i$ 分量为 $0$，故 $R_i^{(\tau_i)}=E_i$。毛周转（收＋持＝支＋持的总尺度）：

$$
\mathbf 1^\top T^{(\tau)}\mathbf 1=\sum_i\big(O_i^{(\tau)}+m_i^{(\tau)}\big)=\sum_i\big(I_i^{(\tau)}+m_i^{(\tau)}\big).
$$

**对称—反对称分解（毛往来与净流）**【定义】：

$$
S^{(\tau)}:=T^{(\tau)}+T^{(\tau)\top},\qquad J^{(\tau)}:=T^{(\tau)\top}-T^{(\tau)},\qquad T^{(\tau)}=\frac12\big(S^{(\tau)}-J^{(\tau)}\big),
$$

$S$ 对称：$S^{(\tau)}_{ii}=2T^{(\tau)}_{ii}$，$S^{(\tau)}_{ij}=T^{(\tau)}_{ij}+T^{(\tau)}_{ji}$ 是 $i,j$ 间双向毛流量和；$J$ 反对称：$J_{ij}=T_{ji}-T_{ij}$，源侧负、汇侧正。于是

$$
\sum_bJ^{(\tau)}_{ib}=I_i^{(\tau)}-O_i^{(\tau)},\qquad R_i^{(\tau)}=P_i^{(\tau)}-m_i^{(\tau)}+\sum_bJ^{(\tau)}_{ib}.
$$

$S_{ij}\ge\lvert J_{ij}\rvert$，等号当且仅当该节点对之间只有单向边；只用 $J$ 会把互逆的两笔流量相消。耦合矩阵取毛往来：$G_{ab}:=S_{ab}$（$a\ne b$）、$G_{aa}=0$，即 $G_{ab}=T_{ab}+T_{ba}$；度 $d_a=\sum_bG_{ab}$，图拉普拉斯 $L_\mathrm{gr}=\mathrm{diag}(d)-G$ 对称半正定。

**闭合：平衡收支张量**【定义/指定】：产出 $P$ 与剩余 $R$ 不是节点间边。补储层顶点 $\star$，$\hat V=V\cup\{\star\}$，定义 $\hat V\times\hat V$ 非负矩阵

$$
B^{(\tau)}_{ij}=T^{(\tau)}_{ij}\ (i\ne j\in V),\quad B^{(\tau)}_{ii}=0,\qquad
B^{(\tau)}_{\star i}=P_i^{(\tau)}+\big(-R_i^{(\tau)}\big)_+,\qquad
B^{(\tau)}_{i\star}=m_i^{(\tau)}+\big(R_i^{(\tau)}\big)_+ .
$$

则每个顶点收支平衡：

$$
\sum_{b\in\hat V}B^{(\tau)}_{ab}=\sum_{b\in\hat V}B^{(\tau)}_{ba}\qquad(\forall a\in\hat V).
$$

对 $\tau\ge1$ 的每一层，节点 $i$：出 $(m_i^{(\tau)}+(R_i^{(\tau)})_+)+O_i^{(\tau)}$，入 $(P_i^{(\tau)}+(-R_i^{(\tau)})_+)+I_i^{(\tau)}$，由 $R_i^{(\tau)}=P_i^{(\tau)}+I_i^{(\tau)}-O_i^{(\tau)}-m_i^{(\tau)}$ 相等；储层：入 $\sum_i(m_i^{(\tau)}+(R_i^{(\tau)})_+)$，出 $\sum_i(P_i^{(\tau)}+(-R_i^{(\tau)})_+)$，由 $\sum_iR_i^{(\tau)}=\sum_i(P_i^{(\tau)}-m_i^{(\tau)})$ 相等。块读法：$B_{\star V}$ 承载产与赤字补入，$B_{VV}$ 承载节点间收/支毛额，$B_{V\star}$ 承载持与结余回流；产、持、收、支、余同属一张量，守恒就是平衡张量的行和等于列和。对称部分 $(B+B^\top)/2$ 的行和等于吞吐量 $q_a=\sum_bB_{ab}$，反对称部分 $(B-B^\top)/2$ 的行和为零（无散净流）。

**分层与 N 腿扩展**【定义/指定】：分层收支张量记 $\mathsf T_{ij}^{\ \ \tau}$（源、汇、层三指标）。每笔交易 $e$ 看成带若干指标腿：第 1 腿源节点、第 2 腿汇节点、第 3 腿层、第 $r\ge4$ 腿内部标签（通道、方向、分量）。统一写法

$$
\mathcal T_{a_1\cdots a_N}=\sum_e E_e\prod_{r=1}^{N}u^{(r)}_{a_r}(e),
$$

$u^{(r)}(e)$ 是交易 $e$ 在第 $r$ 腿的标签向量。缩并规则：汇腿缩 $\mathbf 1$ 减对角＝支出；源腿缩 $\mathbf 1$ 减对角＝收入；节点双腿同缩＝毛周转；层腿缩 $\mathbf 1_\tau$＝历史总账（$R=\sum_\tau R^{(\tau)}$）。$N=2$ 是层合并的 $T=\sum_\tau T^{(\tau)}$，$N=3$ 为 $\mathsf T_{ij}^{\ \ \tau}$。内部腿例：通道腿 $c\in\{\text{产、持、收、支、余}\}$ 把单层五通道账并成一个高阶阵列（五通道零和结构与配对几何见 §7.6）；配对腿 $a,b\in\{1,\dots,5\}$ 把对称部分嵌入 $4\times4$ 张量 $\Theta$。

**概率侧**：$T^{(\tau)}$ 在已实现层是 $\mathcal F_t$-可测的确定值，写入后不被未来改写；未实现层取条件期望 $\mathbb E[T^{(\tau)}\mid\mathcal F_t]$。线性恒等式（$J,S$ 与 $R$ 的关系、$\sum_iR_i^{H}=E_\mathrm{root}+\sum_i\sum_\tau(P_i^{(\tau)}-m_i^{(\tau)})$）逐路径成立，故对条件期望仍成立；闭合块 $B$ 含 $(R_i^{(\tau)})_\pm$ 非线性项，逐路径平衡但取期望不必平衡，概率侧以 $T$（或正负部分列）为准。

**与能动张量的衔接**：对称部分 $S$（或 $B$ 的对称部分）给出耦合／应力入口，反对称部分 $J$ 给出无散净流，对角与源项给出能量入口；节点对层面可写 $\Xi_{ab}=G_{ab}+\delta_{ab}E_a$（$E_a=D_a$ 或 $R_a$）；通道层的 $4\times4$ 张量 $\Theta$ 见 §7.6，两者载体的焊接未给。账目按能量刻度书写后，$T^{(\tau)}$ 的每笔权 $E_e$、对角 $m_i$、源项 $P_i$ 与 $\Theta$ 的十个分量 $w_{ab}$ 同为能量量纲，$\Theta$ 与能动张量的焊接由此有了量纲入口，守恒方程 $\nabla^\mu\Theta_{\mu\nu}=0$ 仍未给（§8）。

### 7.6 五通道配对代数：A4 与 $C_4$

**五通道零和流**【恒等】：按单层口径（层标 $(\tau)$ 从简），由 §5 定义，$R_i^{(\tau)}=P_i+I_i-O_i-m_i$，即

$$
P_i+I_i=O_i+m_i+R_i^{(\tau)} .
$$

完整账单按 **产、持、收、支、余** 排列：产 $P$（产出值）、持 $m$（维持代价流量，$m_i\equiv E_i=hF_i$）、收 $I$（外部流入）、支 $O$（对外支付）、余 $R$（留存）；五项同为能量量纲。五通道各带标准基向量 $e_\text{产},e_\text{持},e_\text{收},e_\text{支},e_\text{余}$（$\mathbb R^5$ 标准基）：产、持、余为单位向量（无方向），只取标量分量；收、支为有向向量，支为流出、收为流入，净流 $I_i-O_i$ 沿 $e_\text{收}-e_\text{支}$。节点记账流量是五通道零和向量

$$
x_i=P_i\,e_\text{产}-m_i\,e_\text{持}+I_i\,e_\text{收}-O_i\,e_\text{支}-R_i^{(\tau)}\,e_\text{余}
=(P_i,\,-m_i,\,I_i,\,-O_i,\,-R_i^{(\tau)})\in H:=\Big\{x\in\mathbb R^5:\ \sum_{a=1}^{5}x_a=0\Big\}\cong\mathbb R^4 .
$$

余额关系是一条线性约束，故 $\dim H=5-1=4$。这里的 $5$ 是账户通道数，与节点数 $V$ 无关；$V$ 不由本节固定。

**与 4+1 分解的接口**【定义/指定】：五通道零和空间 $H$ 按 产、持、收、支、余 排列时，活性四维坐标取 $(\text{产},-\text{持},\text{收},-\text{支})$，余量由零和约束读出；历史—积累—剩余总量及多步路径进入增广状态中的记忆核／历史场扇区。$N$ 阶活性张量与 $4\times4$ 矩阵对应见《节点弦张量矩阵方案与算术张量几何分析》§2.6；此处只给接口，4+1 约化机制与张量—能动张量焊接仍未闭合（§8）。

**配对＝两通道间的转移**【定义】：一份流量记作从通道 $b$ 到通道 $a$ 的转移，记向量 $t(e_a-e_b)$。无序对 $\{a,b\}\subset\{1,\dots,5\}$ 给出方向向量

$$
\alpha_{ab}=e_a-e_b\in H,\qquad a<b,\qquad \alpha_{ba}=-\alpha_{ab},\qquad \#\{\alpha_{ab}\}=\binom52=10 ,
$$

即 A4 的 10 个正根（连同 $-\alpha_{ab}$ 共 20 个根）。记账定义未在通道对之间设排斥，故配对势取全部十对。这是差异动力学 ⑥ 配对在记账层的候选读法：通道层的基本转移事件只涉及两个通道（如产→持、收→支），通道两两配对；此处“通道层转移”不等同于节点弦的原子化（节点原子化指局部关系／连接减少、结构简化、节点趋于孤立，仍保留残余局部关系）。

**边界说明** 正四单纯形及其等边度量须由差异动力学相变推出（T1），是本节的待推目标，不是五通道记账的构造输入；本节不预设其坐标实现或等权内积实现，下面只保留由 $e_a-e_b$ 直接给出的 A4 十类正根、$C_4$ 与配对张量。

**嘉当矩阵**【恒等】：按通道顺序 产、持、收、支、余，单根依次为 $\alpha_1=e_\text{产}-e_\text{持}$、$\alpha_2=e_\text{持}-e_\text{收}$、$\alpha_3=e_\text{收}-e_\text{支}$、$\alpha_4=e_\text{支}-e_\text{余}$，Gram 矩阵

$$
C_4=(\alpha_r\cdot\alpha_s)=
\begin{pmatrix}
2&-1&0&0\\
-1&2&-1&0\\
0&-1&2&-1\\
0&0&-1&2
\end{pmatrix}
=2I-A_{A_4},
$$

顺序主子式 $2,3,4,5$，$\det C_4=5$，$\mathrm{rank}\,C_4=4$，Weyl 群 $S_5$。10 个正根分 4 个单根与 6 个复合根 $\alpha_r+\cdots+\alpha_s$（$s\ge r+1$）；$\Lambda^2\mathbb C^5\cong\mathbf{10}$，$\dim SU(5)=4+2\times10=24=5^2-1$。换线序只换单根集，$\alpha_{ab}$ 与 $C_4$ 的类型不变。

**$4\times4$ 对称张量＝配对耦合**【恒等】：$H\cong\mathbb R^4$，$\dim\mathrm{Sym}^2H=4+6=10$。十类配对给十个秩-1 对称张量 $\Pi_{ab}:=(e_a-e_b)\otimes(e_a-e_b)$（与 $a,b$ 次序无关），映射

$$
\Phi:\quad (w_{ab})\longmapsto \Theta=\sum_{a<b}w_{ab}\,(e_a-e_b)\otimes(e_a-e_b)\in\mathrm{Sym}^2H,
\qquad \Theta_{\mu\nu}=\sum_{a<b}w_{ab}\,\alpha_{ab,\mu}\alpha_{ab,\nu}.
$$

取基 $e_a-e_\text{余}$（$a\in\{\text{产},\text{持},\text{收},\text{支}\}$）与分量序 $(11,22,33,44,12,13,14,23,24,34)$，系数矩阵行列式为 $1$，故 $\Phi:\mathbb R^{10}\to\mathrm{Sym}^2H$ 是线性同构：十类配对的耦合 $w_{ab}$ 与 $4\times4$ 对称张量的十个分量一一对应。$4=5-1$ 是余额约束的余维，$10=\binom52$ 是配对数，两者都由 §5 的五项余额恒等式给出。

**与节点层张量的区别**：$\Theta$ 的指标是通道（$4\times4$），与 §7.5 的节点对张量 $\Xi_{ab}=G_{ab}+\delta_{ab}E_a$（指标是节点，$V\times V$）是不同载体；$\Theta$ 作为能动张量的物理读法（量纲、守恒方程 $\nabla^\mu\Theta_{\mu\nu}=0$ 的记账对应、$w_{ab}$ 取值）与两者的焊接未给（§8）。

### 7.7 概率—历史分层

**基本立场**：链路处处有概率（$\mu_{i\to t}$ 选目标、$\rho_i(f)$ 涨落、增殖与连接是否成功），但增殖、连接、变化一旦发生就成为已实现路径、被确定下来，后续以该实现为条件。系统按"已实现—未实现"分层。

**分层**【定义】：$\mathcal F_t$ 为截至 $t$ 的全部已实现事件（节点出生、边建立、各次 $F_\mathrm{fl}$ 取值、各层记账）生成的 $\sigma$-代数，$\mathcal O_t\subset\mathcal F_t$ 为可观测部分。

- 已实现：$G_t$、$\beta_1(t)$、$T^{(\tau)}$、$J^{(\tau)}$、$R_i^{H}(t)$、$\pi_i(t)$ 是 $\mathcal F_t$-可测的确定值；未观测历史按 $P(\cdot\mid\mathcal O_t)$ 边缘化。
- 未实现：新节点的 $F_j$ 与 $F_\mathrm{fl}^{(j)}$、回边成功落点 $j\in\mathcal E_i^\circ$（条件分布 $\mu_{i\to j}/\chi_i$）、连接成功与否、增殖成功与否是 $\mathcal F_t$-条件分布；$E[\cdot\mid\mathcal F_t]$ 为条件期望。

**三层读法**：

| 层 | 内容 | 例 |
| :--- | :--- | :--- |
| 结构性趋势 | 对所有实现路径成立的恒等式与序关系 | 代价序 $E_t\le P_i$（同值近似 $F_t\le F_i$）；余额门槛 $E_t\le\widetilde R_i$；$\beta_1=N_\mathrm{back}$；$V_s$ 判据 $\mathcal E_i^\mathrm{c}=\varnothing$；定理 A/B |
| 方程 | 逐层记账、流张量、平均化的闭式 | $R_i^{H}=\sum_{\tau\ge0}R_i^{(\tau)}=E_i+\sum_{\tau\in A}(P_i^{(\tau)}-m_i)+\sum_{\text{回边入}}-\sum_{\text{前向出}}-\sum_{\text{回边出}}$；$\sum_iR_i^{H}=E_\mathrm{root}+\sum_i\sum_{\tau\in A}(P_i^{(\tau)}-m_i)$；$\pi_i=R_i^{H}/D_i$；$\sum_iD_i\dot\pi_i=0$ |
| 概率 | 条件分布与条件期望 | $\rho_i(f)$、$\mu_{i\to t}$、$\chi_i$；$P(G_{t+\Delta}\mid\mathcal F_t)$；$E[\beta_1(t+\Delta)\mid\mathcal F_t]$ |

**历史不可改写**：$R_i^{H}(t)=\sum_{\tau\le t}R_i^{(\tau)}$ 是已实现层的积分，写入后不被未来改写，未来只新增层 $R_i^{(t+1)}$。实验只给一条实现路径；可检验的是对所有路径成立的条件恒等式与条件分布预测。


## 8 缺口

1. 两对共轭的算符实现与谱测度：$[\hat E,\hat T]=i\hbar$ 与 $[\hat L,\hat F]=ic$ 的算符实现、强读或弱读与谱测度；独立成谱的只有 $E$ 与 $F$，$L=hc/P$ 与 $\tau=1/F$ 为何只能作倒数像而不能写成算符函数（写成算符函数会使对易子归零）未给严格论证；固有层等式（$E^\text{固有}=hF$、$\tau=1/F$、$E^\text{固有}\tau=h$）与谱层倒数像的衔接条件未给；$2\pi$ 频率约定（普通频率 $\nu$ 与角频率 $\omega=2\pi\nu$ 相差 $h/\hbar$，故固有代价写 $h\nu$ 还是 $\hbar\omega$）未定；$\Delta E\,\Delta T\ge\hbar/2$ 与 $\Delta L\,\Delta F\ge c/2$ 在互斥事件结构下的相容条件未给。
2. 规定三与增殖的相容性：整数频率本征值与增殖的相容性；复合频率对应乘法在增殖中的实现严格性。质数频率节点是否普遍出现、纯质数幂槽位占据集是否满足阈值完备与按槽位计权规则均属待推，不再由“配对—提升—零点对应”机制给定；质数幂生成的主候选为质数节点量子-声子化（条件性结构对应，动力学未证，归临-26）。
3. 整数频率 $F_\mathrm{fl}^{(i)}$ 与 $F_i$ 的来源与分布；频率谱当前取幂律形式是模型假设，谱概率分布族未由规则唯一确定；也可取无参数固定谱分布，此时 $\sigma$ 退出参数表。
4. 根的涨落 $F_\mathrm{fl}^{(\mathrm{root)}}$ 分布未给；$F_\mathrm{root}=1$ 使 $E_\mathrm{root}=h$ 为最小代价，候选集 $\mathcal E_i^\mathrm{c}$ 含根当且仅当 $P_i\ge h$、余额可行集 $\mathcal E_i^\circ$ 含根还要求 $\widetilde R_i\ge h$，故 $P_i<h$ 的亏损节点不能以根为被回节点，这与“根不设例外”的兼容性未定；后节点 $F_j=k\in\mathbb Z_{>0}$ 的分布未给。
5. 生成树前提（H1）是否必然；同一节点被多个前节点出芽时 $N_\mathrm{fwd}$ 与 $\beta_1$ 计数如何改写；被回节点能否多次出芽。
6. 增殖上界 $K_i=\lfloor(\widetilde R_i)_+/h\rfloor$（增殖成功段 $1\le k\le K_i$）：连接可支付条件由连接操作成功条件单独判定（§4），候选资格为 $E_t\le P_i$，成功还需 $E_t\le\widetilde R_i$；是否另加频率条件仍未定；取不欠账口径，欠账上限、清偿期限与违约处理未给。$R_i^{H,(-)}$ 与逐层收支、维持代价、收入流、失败层扣维持代价的联立演化仍待求；失败层与成功层的支付顺序、增殖失败段权重 $\varphi_i=1-a_i-b_i$ 的分布未给；失败同层不得重抽、失败占层的层—时间对应未形式化。
7. 目标选择核 $\mu_{i\to t}$ 的具体形式（对 $P_i$、余额与图状态的依赖）；多条回边是否独立同分布于 $\mu_{i\to t}$；$p_P$ 与 $\mu_{i\to t}$ 的关系。
8. 全局步层号 $\tau=n$ 与概率时间 $t$ 的映射；全局调度核 $\kappa_\mathrm{sch}(i\mid\xi)$ 的具体形式；层上记账规则的唯一性。
9. 平均化的核与权重：$\pi_i\to\bar\pi$ 的动力学未给；$F_i$ 的出生分布与演化未给（$E_i=hF_i$ 随 $F_i$ 固定，不另设独立动力学）。
10. $\epsilon=\kappa\beta_1$ 与 $\epsilon_i^\mathrm{eco}=\kappa'(\bar\pi-\pi_i)_+$ 是否可加；$\kappa,\kappa'$ 的数值；$\epsilon$ 是否依赖节点或环长（$\ell_i$）；$\beta_1$ 读实现值还是期望。
11. ④ 的全图速率判据；$g_X<0$ 在 $\pi$ 侧的闭式。
12. 共享核定理 C 的适用范围：成员集或 $D_i$ 变化时的修正项；$\mathcal K(t)$ 的形状与 $\lambda$ 的数值。
13. 一般图的和乐：乘积和乐 $\Omega_C=\prod_{e\in C}r_e$ 与 $\beta_1$、$\epsilon$ 的定量关系；一般图的和乐界；$E$ 定价下 $\Omega_C\gtrless1$ 的判据；复 $s$ 下复数和乐的相位读法与实反馈耦合。
14. 定理 A/B 的一般化：多回边、回边落回前节点、超过“出生→一次产出→一次连接”的历史积累及余额门槛随层变化时的代价单调性；定理 B 的最简两步式 $\pi_j=(P_j-E_j-E_t)/(2E_j+E_t)$ 定义域为 $E_t\le\widetilde R_j=P_j-E_j$（要求 $P_j>E_j$），同值近似 $P_j=E_j$ 时正支付回边不可行；多步产出积累下的 $\pi_j$ 与上界未给。
15. 支付额 $E_{i\to t}$、代价 $E_i$ 与算术张量几何中"代价"（price）是否同一量；由此引出的“因果序—代价几何化—零点边界—根系／单形”链路与差异动力学是否同路、缺哪些桥接条件，见《节点弦张量矩阵方案与算术张量几何分析》§6。
16. 算术链：待推项与外部边界。阈值内纯质数幂槽位是否满足 $\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)$、是否每个不同槽位 $(p,k)$ 按 $\ln p$ 计权一次，是使用 $\psi(x)$ 的待推条件；$D=\mathbb Z_{>0}$、权重常数与 $Z_D=c\zeta$ 只属可选全局对照，不由已给机制生成。零点谱、逐项谱权、显式公式右端与相关算符不列入本文主线；RH／GRH 不作为内部结论或相变条件。Goldbach 加性配对保留为外部猜想。
17. 张量化：内部标签 $u^{(r)}$ 的物理语义与 $N$ 上限；$\mathcal T$ 的演化方程；储层块 $B_{\star V},B_{V\star}$ 的观测读法（产与赤补、维持代价与结余同弧，分解不唯一）；$B$ 含 $(R_i^{(\tau)})_\pm$ 非线性，条件期望不保平衡的修正。
18. 收支张量的跨层合并：$T=\sum_\tau T^{(\tau)}$ 后 $S,J$ 逐层与合并读法的关系；同一对节点在不同层的相反方向边；$G$ 的合并规则。
19. 配对耦合 $\Theta=\sum_{a<b}w_{ab}(e_a-e_b)\otimes(e_a-e_b)$ 的量纲与守恒方程；$w_{ab}$ 取毛往来、层合并毛额还是净流；与节点对张量 $\Xi_{ab}=G_{ab}+\delta_{ab}E_a$ 的焊接。
20. 五通道配对机制与正四单纯形：余额恒等式 $P+I=O+E+R$ 给出五项（按 产、持、收、支、余 排列）；五通道十对配对机制已给定；待推的是差异动力学相变是否输出 $A_4$ 骨架及其正四单纯形度量（含五通道等权内积条件的来源）以及五通道配对与节点数 $V$、回边数 $N_\mathrm{back}$ 的对应关系。
21. $SU(5)$ 的规范场读法未给（现只到秩 4 根系 A4）；Weyl 群 $S_5$ 与通道置换的对应；10 正根分 4 单根＋6 复合根、$\Lambda^2\mathbb C^5\cong\mathbf{10}$ 与十类配对的对应只到线性同构层；守恒方程在记账中的形式。
22. 概率：路径测度 $\mathbb P$ 的形式（给定初态、参数、$\mu$、$\kappa_\mathrm{sch}$ 后有限步路径测度由局部核合成确定，无限时域极限未给）；$F_\mathrm{fl}^{(i)}$、$F_j$、$\rho_i(f)$、非连接分支谱段条件权重 $(a_i,\varphi_i,b_i)$、三原子操作概率 $(p_{\text{产}},p_{\text{增}},p_{\text{连}})$ 与子概率 $(p_{\text{增}}^{\text{成}},p_{\text{增}}^{\text{败}},p_{\text{连}}^{\text{成}},p_{\text{连}}^{\text{败}})$、增殖成功的联合／条件分布；$K_i$ 与连接可行集 $\mathcal E_i^\circ$ 随 $R_i^{H,(-)}$ 演化，使谱段权重、连接总概率、条件成功概率 $\chi_i$ 均状态依赖；是否独立或泊松；可观测方案 $\mathcal O_t$。
23. ⑤ 相变的形式 $F_\mathrm{sys}$ 未给。
24. 频率与复参数：所有频率均为正整数；复谱权 $W_n(s)=c n^{-s}=c n^{-\sigma}e^{-i\omega\ln n}$ 对每个整数频率都有定义，$s=1$ 给固有代价长度像的参考值，但不是能量谱的取值。$s=\sigma+i\omega$ 的相位 $e^{-i\omega\ln n}$ 如何进入实利润率、观测与逆 Mellin 变换未给；正整数频率谱与 $s$ 的谱测度对应、$s=1$ 实切片的唯一性未定；复化与量纲校准待推，不预设零点对应机制（缺口 25、28）。
25. 分配—乘积传递规则 R2 的具体解析形式、逐边校准与推广仍未闭合：R2 的乘积传递机制已给定（传递因子 $r_{ij}=E_{i\to j}/\widetilde R_i^{(\tau,-)}$、留存份额、路径乘积与和乐）；待推的是 $r_{ij}$ 与支付额 $E_{i\to j}$、事件前可动用余额 $\widetilde R_i^{(\tau,-)}$、维持代价 $E_i$ 的解析校准，逆边因子 $r_{e^{-1}}$ 与一般图闭路结构（缺口 13）；$Y_j=Y_ir_{ij}$ 联立给出 $E_{i\to j}=\widetilde R_i^{(\tau,-)}Y_j/Y_i$，对每条主动边同时成立的条件未给，新节点或未执行事件节点 $D_j=0$ 时 $Y_j$ 的定义未给。质数频率值谱权 $W_p(s)=cp^{-s}$ 由 $W_n$ 定义与频率值支撑覆盖读取，不由逐边 R2 实数校准产生。
26. 简单有向环的环流已由 §6 以每节点为源的线性恒等式给出（每节点恰有一条入边、只看环本身）；未定的是：环外往来、分支或多环重叠时源项 $P_k$ 的归属（同一节点同属多环时是否重复计入各环）与一般图的收敛条件；R2 的逐边校准与逆边因子（缺口 13、25、28）；复 $s$ 下复数和乐与源项相位的耦合未给。
27. 桥接量 $E_i^\mathrm{bridge}$ 的可行条件 $E_i^\mathrm{bridge}=E_i$ 是否对全部节点成立未给；不成立时缺陷 $Z_i=Y_iF_i^s/\eta$ 趋向 $1$ 的反馈动力学与稳定性未给；$E_i$ 固定，$D_i=\sum_\tau(E_i+O_i^{(\tau)})$ 经各层 $O_i^{(\tau)}$ 与成员集变化时，共享核定理 C 的守恒式 $\sum_iD_i\dot\pi_i=0$ 的修正项未给；复 $s$ 与实利润率的兼容性未定。
28. 槽位完备性与权重：不把配对—提升—零点对应列为已给机制。纯质数幂槽位完备 $\mathcal P_{\mathrm{pow},X}\subseteq\mathcal O_{\mathrm{pow}}(t)$、按槽位计权 $\ln p$、槽位标记 $k_v$ 的生成、全局频率值支撑 $D=\mathbb Z_{>0}$ 与常数权重、与 $P_i$ 记账的耦合均属待推；Euler 乘积、解析延拓与函数方程只属外部对照；零点谱与显式公式右端不列为待推。质数幂生成的主候选机制为质数节点量子-声子化（原子化完全孤立极限／粗粒化→占据数→玻色型 Fock→单模槽位记录 $p^{k_p}$），其紧致回路、步长来源、归一化、选择定则与记忆核接口未证，归临-26；同一质数模式重复同源累积读作声子占据数激发仅是结构对应，不是已证增殖动力学机制。Goldbach 加性配对（$2n=p+q$）保留为外部猜想。
29. 显式公式与零点谱的边界：显式公式属于外部解析数论，是 $\psi$ 的零点谱展开，不是 $\psi$ 的定义；零点谱、逐项谱权与相关算符不进入本文主线，也不作为使用 $\psi(x)$ 或相变的前置。§7.4 的共享平均核 $\mathcal K(t)$ 与 `06` 的质数形式记忆核 $\mathcal K(t)=e^{-t/2}(\psi(e^t)-e^t)$ 不是同一对象，两者对应依赖 `06` 登记的 M1，状态不变。RH/GRH 不作内部结论或相变触发条件。
30. 能量谱 $\operatorname{Spec}(E)$ 与它的固定系数倒数像 $\operatorname{Spec}(L)=hc/\operatorname{Spec}(E)$（§1、§3）：独立成谱的是 $E$，$L$ 不独立成谱；$\operatorname{Spec}(E)$ 的完整谱测度、权重、聚点与量纲锚定（单位与谱间距）未给，故由 $P_i$ 或 $L_i$ 切断的代价序边界 $\{t:hF_t\le P_i\}$ 目前无法数值化；$P$ 谱与频率谱两套测度独立、不绑定标号，两者共用 $h$ 与 $c$ 只作标度参照；频率谱只定义在频率与固有时上（$\rho_i(f)$、$\tau=1/F$），$P$ 与 $L$ 不取频率谱；逐点乘积 $L_iF_i=c$ 只在零利润点 $P_i=hF_i$ 成立，不是一般关系；单点产出值不等于完整谱测度；$\operatorname{Spec}(L)$ 是否恰为 $\{c/n\}$、其最大元与聚点是否分别为 $c$ 与 $0$ 均未定；能量谱当前取幂律权重是模型假设，谱概率分布族未由规则唯一确定，换分布是否只改数值取决于是否保持支撑与所需矩类；也可取无参数固定能量谱，此时 $s_E$ 退出参数表。

31. 三种原子操作概率结构的未定项（§2、§4）：连接操作总概率 $p_{\text{连}}$ 的状态依赖形式；目标选择核 $\mu_{i\to t}$ 的具体形状（第7条）；条件成功概率 $\chi_i=\sum_{t\in\mathcal E_i^\circ}\mu_{i\to t}$ 与余额 $\widetilde R_i$ 的联合分布；连接成功落点可否长期重复、多条回边之间的相关性；平均子代数 $m_\mathrm{GW}$ 由账目算出的表达式未给，故“$m_\mathrm{GW}\le1$ 必灭绝”（Galton–Watson 标准结论，arXiv:1411.2817）只能作外部对照引用，不是 CQM 已证结论；增殖与连接的失败结果均按层记维持代价、占一次事件机会，失败子概率保留在各自操作总概率内；$P_\mathrm{root}>h$（等价 $L_\mathrm{root}<c$）是原初节点增殖的必要条件，但 $P_\mathrm{root}$ 的数值未定，故原初节点能否增殖、何时增殖仍未定；“每个节点至少一条回边”的长期要求与连接成功条件概率 $\chi_i$ 如何对齐未定，若 $\chi_i$ 长期过小，闭环结构与和乐无法稳定出现，所需耦合（未入环者不得再增殖／连接概率随层数上升／增殖成功即要求入环）尚未选定。

32. 能量刻度账目（§2–§5）的闭环与边界：代价 $E_i=hF_i$、产 $P_i$、可动用余额 $\widetilde R_i=R_i^{H,(-)}-E_i$、上界 $K_i=\lfloor(\widetilde R_i)_+/h\rfloor$（增殖成功段 $1\le k\le K_i$）、候选目标集 $\mathcal E_i^\mathrm{c}=\{t\ne i:hF_t\le P_i\}$、余额可行目标集 $\mathcal E_i^\circ=\{t\in\mathcal E_i^\mathrm{c}:hF_t\le\widetilde R_i\}$、$E_{i\to t}=\min(E_t,P_i)$。初始配额取根节点 $R_\mathrm{root}^\mathrm{in}=h$、非根节点 $R_j^\mathrm{in}=0$；非根节点出生层记收入 $I_j^{(\tau_j)}=E_j$ 与层余量 $R_j^{(\tau_j)}=E_j$，不重复设初始配额，其物理来源未给。仍未定：$h$ 的数值与 $\operatorname{Spec}(E)$ 的谱测度（缺口 30）使 $K_i$、$\mathcal E_i^\mathrm{c}$、$\mathcal E_i^\circ$ 无法数值化；亏损层（$P_i<E_i$）是否允许；定理 B 的最简两步式 $\pi_j=(P_j-E_j-E_t)/(2E_j+E_t)$ 仅覆盖“出生→一次产出→一次连接”，多步产出积累下的可行域与利润率上界未给；$P_i$ 与 $E_i$ 的联合分布未给；$\Theta$ 与能动张量的焊接只到量纲入口，守恒方程未给（§7.5–7.6）。

## 9 不能推出什么（总）

- 数值：$c$、连接总概率 $p_{\text{连}}$、目标选择核 $\mu_{i\to t}$、全局调度核 $\kappa_\mathrm{sch}(i\mid\xi)$、各节点 $F_\mathrm{fl}^{(i)}$ 与 $F_i$ 的分布、$\rho_i(f)$、$P_\mathrm{root}$ 的分布、$\eta$、$\kappa$、$\kappa'$、$\mathcal K(t)$、$\lambda$ 均未给（$E_i=hF_i$ 由 $F_i$ 随定，不另列分布）。
- $[\hat L,\hat F]=ic$ 的算符实现与强读／弱读；$L=hc/P$ 只是产出的固定系数倒数像（已确定数据时），不是同一同时本征态上的算符等式，也不是独立谱；宽度关系与 $2\pi$ 约定未定。
- 差异沿链传播的定量校准：$Y_i=1+\pi_i$ 与频率谱势 $\eta F_i^{-s}$ 的桥接可行性、$E_{i\to j}=D_iY_j$ 的逐边校准、边传递因子与频率值谱权的形式对照（不作质数扇区主链校准）、链上 $P$ 与 $k$ 的递推未给；生成树前提的必然性。
- 频率像完备性与复参数：$L_i=hc/P_i$ 是产出的固定系数倒数像（不写成 $c/F_i$），不独立成谱；纯质数幂槽位完备与槽位计权规则待推；$Z_F$ 所用的频率值权重另属次级对照；复参数 $s$ 的谱地位与 $s=1$ 实切片的唯一性待定，不预设零点对应机制。
- 频率谱与能量谱的概率分布族；$\rho_i(f)$ 与 $\mu_{i\to t}$ 的形式，$p_{\text{连}}$ 的状态依赖；$F_i$ 的分布与演化；$\bar\pi$ 是否必然下降（只给 $E_i\uparrow\Rightarrow\bar\pi\downarrow$，而 $E_i=hF_i$ 由频率决定）。
- 一般图的和乐符号；定理 A/B 在多回边、历史积累与余额门槛变化下的单调性。
- ⑤ 相变形式 $F_\mathrm{sys}$；五通道配对代数为候选读法，正四单纯形度量与 $A_4$ 骨架的相变输出待推；$SU(5)$ 的规范场读法；$\Theta_{\mu\nu}$ 的量纲与守恒方程、与 $\Xi_{ab}$ 的焊接。
- 收支张量的演化方程；储层块 $B_{\star V}$、$B_{V\star}$ 的分解（产／赤补、维持代价／结余不唯一）；条件期望不保平衡的修正。
- $N$ 腿张量内部标签语义与演化方程；路径测度 $\mathbb P$ 与可观测方案；增殖失败与连接失败的写入映射 $\Phi^\mathrm{fail}_{i,k}$、$\Phi^\mathrm{con,fail}_i$ 与谱段条件权重、连接总概率及条件成功概率 $\chi_i$ 的联合分布未形式化。
- 外部算术张量几何的任何定理对节点弦的适用性。
- 待推项：复谱参数 $s$ 的相位读数与实利润率兼容性、R2 传递因子的逐边解析形式与一般图推广（不承担质数频率值 $p^{-s}$ 的主链生成）、环外往来与多环重叠时的源项归属、剩余 $R_i^{H}$ 回流下一轮的规则、桥接 $E_i^\mathrm{bridge}$ 的可行性与 $Z_i$ 反馈；这些待推项不构成对 §8 其他缺口或既有恒等式的闭合。
- 外部对照：解析延拓、函数方程与显式公式的经典数学部分属外部数学；RH／GRH 不作为内部结论或相变条件。
- $\operatorname{Spec}(E)$ 是产出侧唯一的独立谱，$L=hc/P$ 只是它的固定系数倒数像：不能把产出段离散产出值直接等同于 $\hat L_e$ 的完整谱测度；完整谱的权重、聚点与宽度关系未定。
