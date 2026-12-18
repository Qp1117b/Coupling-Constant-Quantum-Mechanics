# 节点弦及其差异动力学

节点弦只有一套整数频率标签：节点固有频率 $F_i$ 与涨落频率标签 $F_{\rm fl}^{(i)}$ 均取正整数，原初节点 $F_{\rm root}=1$，后节点 $F_j\in\mathbb Z_{>0}$。这些整数是读出层的模标签，不是连续谱算符 $\hat F_v$ 的精确本征值；算符层服从 $[\hat L_e,\hat F_v]=ic$（令 $\hat k=\hat F/c$ 即 $[\hat L_e,\hat k]=i$），只给联合不确定性与标度 $c$，不给 $\hat L=c/\hat F$。读出层的模波长定义为 $\lambda(n):=c/n=W_n(1)$。一步只取一个谱读数：原谱（固有频率谱）给出 $\tau_i=1/F_i$、代价 $C_i=\lambda(F_i)=c/F_i$ 与生产支产出 $L_i=\lambda(F_i)=c/F_i=C_i$；涨落谱（相对固有频率的超出部分）$k=F_{\rm fl}^{(i)}-F_i$ 只在 $F_{\rm fl}^{(i)}>F_i$ 时读取，给出后节点固有频率 $F_j=k$。生产支（$F_{\rm fl}\le F_i$）只读原谱，增殖支（$F_{\rm fl}>F_i$）只读涨落谱，两个谱读数不在一步内同时出现。增殖支按阈值 $K_i$ 分成失败支（$k<K_i$：不改图、不支付、不改记生产、按层记自持 $m_i$）与成功支（$k\ge K_i$：产出后节点 $j$，$F_j=k$、$L_j=C_j=c/k$，前节点经前向边支付 $C_j$）；失败支与成功支都占一次事件机会并推进层号，失败不得在同一步转成生产支。以下 §2–§7 的等式与序关系只要未标明算符层，全部是这一读数层的 $c$-数恒等式、定义或构造；算符层的宽度与读出层中心值的关系见 §1、§2。每个整数标签 $n$ 都带复谱权 $W_n(s)=c\,n^{-s}=c\,n^{-\sigma}e^{-i\omega\ln n}$（$s=\sigma+i\omega$），$s=1$ 回到模波长读数 $c/n$；复数是整数频率标签的谱描述，不是质数化才引入的附加结构。配对-质数化的作用是让质数频率标签 $F_v=p$ 普遍出现，从而把同一整数谱的乘性分解写成 Euler 乘积，接到 $\zeta$ 函数与黎曼显式公式；RH／GRH 只作外部强化假设。

主动边上以分配比乘积传递：源节点可分配额 $B_i=L_i+I_i$，主动边 $e:i\to j$ 的支付额为 $w_{ij}$（前向边 $w_{ij}=C_j$，回边 $w_{it}=\min(C_t,L_i)$），定义 $r_{ij}=w_{ij}/B_i$；沿路径乘积 $\prod_er_e$ 是单位产出份额的传递比，实际传递量须乘源侧基准 $B_{i_0}$，成环时环路乘积 $\Omega_C=\prod_{e\in C}r_e$ 给出和乐与反馈。记账以 $L$ 为向量：按历史层（因果深度，原初节点为 $\tau=0$）逐层记产出、自我维持、收入、支出，剩余 $R_i$ 是四者的历史总和；一份产出可流向三条通道——自我维持、收入（获得他人供给）、支出（主动供给他人）——不预设哪一条固定；原初节点不设例外。差异化对象取利润率 $\pi_i=R_i/D_i$，经正势 $Y_i=1+\pi_i=B_i/D_i$ 作乘性对齐；频率势与复谱变量的对接在 §7.4 的频率—算术链中给出。§7 把节点弦对到差异动力学（`00 第一性研究/01_差异动力学（统一相变链条）.md`）的 $X$–$N$–$S$–$F$ 四元组与五步链上，推至回边代价几何、全局共享核 $K(t)$、收支张量、五通道配对几何（正四单纯形与 $C_4$，§7.5–7.6）、概率—历史分层与算术链；配对-质数化的关键不是给频率加复数（复数已是整数频率的谱描述），而是让质数频率节点 $F_v=p$ 普遍出现，并把乘性传递提升为 Zeta 函数与黎曼显式公式：局域因子 $(1-p^{-s})^{-1}$ 给出 $\zeta(s)$，显式公式把零点项 $\sum_\rho x^\rho/\rho$ 读成质数计数的全局同步振荡，并由零点实部控制振荡幅值；广义黎曼猜想（GRH）只作外部强化假设，节点弦不证明它。Goldbach 加性配对与 $P(s)$ 单列。核心结构均为【构造】，未闭合处列入 §8。

## 0 记号与边角色

| 记号 | 含义 |
| :--- | :--- |
| $F_i$ | 节点固有频率标签（正整数；读出层）；原初节点 $F_{\rm root}=1$，后节点 $F_j\in\mathbb Z_{>0}$；出生固定；不是连续谱 $\hat F_v$ 的精确本征值 |
| $F_{\rm fl}$ | 节点自己那次涨落的频率标签（正整数；读出层）；$F_{\rm fl}\le F$ 进生产支（读原谱），$F_{\rm fl}>F$ 进增殖支（读涨落谱 $k=F_{\rm fl}-F$） |
| $f_0$ | 成节阈值（正整数）；$F_j\ge f_0$ 才成节 |
| $c$ | 归一化常数与不对易标度；读数层 $\lambda(n)=c/n$，满足 $L_iF_i=c$、$C_iF_i=c$（均为读数层乘积） |
| $\hat k$ | 波数型共轭量 $\hat k=\hat F_v/c$；$[\hat L_e,\hat k]=i$；强读为连续谱，整数频率标签不作其精确本征值 |
| $\tau_i$ | 节点固有时；$\tau_i=1/F_i$ |
| $C_i$ | 自维持代价、连接代价读数（固有长度）；$C_i=c\tau_i=c/F_i=\lambda(F_i)$；$m_i\le C_i$；不是 $\hat L_e$ 的本征值 |
| $F_{\rm fl}^{(i)}$ | 节点 $i$ 自己那次涨落的频率标签（正整数；读出层）；$F_{\rm fl}^{(i)}\le F_i$ 走生产支；$F_{\rm fl}^{(i)}>F_i$ 走增殖支，按 $k=F_{\rm fl}^{(i)}-F_i$ 与阈值 $K_i$ 分成失败与成功 |
| $L_i$ | 原谱产出读数（$s=1$ 模波长）；$L_i=\lambda(F_i)=c/F_i=C_i$，只在生产支写入；不是涨落频率读数，不是 $\hat L_e$ 的本征值 |
| $L_{\rm fl}$ | 生产支产出，数值上等于 $L_i$；归属发生该次事件的节点 |
| $\operatorname{Spec}_0(L)$ | L 的模波长原谱（读出层谱集）；$\operatorname{Spec}_0(L):=\{\lambda(n)=c/n:n\in\mathbb Z_{>0}\}=\{c,c/2,c/3,\dots\}$；F 原谱 $\mathbb Z_{>0}$ 经 $\lambda$ 的像，不是 $\hat L_e$ 的本征谱 |
| $K_i$ | 增殖阈值；$K_i:=\max(\lceil c/R_i^{(-)}\rceil,\,f_0,\,\kappa_{\rm conn})$，$R_i^{(-)}\le0$ 时 $K_i=\infty$；成功增殖当且仅当 $k\ge K_i$ |
| $a_i,\varphi_i,b_i$ | 生产支、失败支、成功增殖支概率；$a_i+\varphi_i+b_i=1$ |
| $s$、$\sigma$、$\omega$ | 整数频率标签的复谱参数 $s=\sigma+i\omega$；$W_n(s)=c n^{-s}=c n^{-\sigma}e^{-i\omega\ln n}$；$s=1$ 给模波长实读数；不是另一层本体 |
| $W_n(s)$ | 整数模标签 $n$ 的复谱权 $W_n(s)=c n^{-s}$；$s=1$ 时 $W_n(1)=c/n$（模波长读数，§7.4） |
| $w_{ij}$ | 主动边支付额；前向边 $w_{ij}=C_j$，回边 $w_{it}=\min(C_t,L_i)$ |
| $B_i$、$r_{ij}$、$r_C$ | 可分配额 $B_i=L_i+I_i$；主动边分配比 $r_{ij}=w_{ij}/B_i$；路径／环路乘积 $r_C=\prod_{e\in C}r_e$ |
| $Y_i$、$\eta$、$Z_i$ | 正利润率势 $Y_i=1+\pi_i=B_i/D_i$；频率势系数 $\eta>0$ 与传递缺陷 $Z_i=Y_iF_i^s/\eta$ 是 §7.4 的候选对齐（构造） |
| $\lambda_e$、$\Lambda_C$、$\Omega_C$ | 边对数分配比 $\lambda_e=\ln r_e$；环和乐 $\Lambda_C=\sum_{e\in C}\lambda_e$；$\Omega_C=\prod_{e\in C}r_e=e^{\Lambda_C}$ |
| $L_i^{(\tau)}$ | 第 $\tau$ 层的产出；历史向量 $\mathbf L_i=(L_i^{(\tau)})_\tau$ |
| $m_i^{(\tau)}$ | 第 $\tau$ 层的自我维持额；$m_i\le C_i=L_i$，$m_i=C_i=L_i$ 为足额自持（亦即产出自持）；失败层亦记自持 |
| $I_i^{(\tau)}$ | 第 $\tau$ 层的收入（前向获得＋回边获得） |
| $O_i^{(\tau)}$ | 第 $\tau$ 层的支出（前向支付＋回边支付） |
| $R_i^{(\tau)}$ | 第 $\tau$ 层剩余；$R_i^{(\tau)}=L_i^{(\tau)}+I_i^{(\tau)}-O_i^{(\tau)}-m_i^{(\tau)}$ |
| $R_i$ | 剩余历史总和；$R_i=\sum_\tau R_i^{(\tau)}$ |
| $R_i^{(-)}$ | 事件前持有的历史剩余；不欠账口径下增殖前向支付要求 $C_j\le R_i^{(-)}$ |
| $D_i$ | 总付出；$D_i=m_i+O_i$ |
| $\pi_i$ | 利润率；$\pi_i=R_i/D_i$；差异化对象 $X$ |
| $\bar\pi$ | 平均利润率；$\bar\pi=\sum_iR_i/\sum_iD_i$ |
| $\tau$ | 历史层（因果深度）；原初节点为 $\tau=0$ |
| ${\rm ch}(i)$ | 后节点集（前向边目标） |
| $T(i)$ | 回边目标集；$b_i=\#\{k:i\in T(k)\}$ |
| $\mathcal E_i$ | eligible 集；$\{t:C_t\le L_i\}$ |
| $\ell_{i\to t}$ | 回边支付额；$\ell_{i\to t}=\min(C_t,L_i)$ |
| $A_i$ | 主动支付总额；$\sum_{j\in{\rm ch}(i)}C_j+\sum_{t\in T(i)}\ell_{i\to t}$ |
| $L_{{\rm net},i}$ | 单层 L 余额；$L_{{\rm net},i}=L_i-A_i$ |
| $V,E,E_{\rm fwd},E_{\rm back}$ | 节点数、总边数、前向边数、回边数；$E_{\rm fwd}=V-1$ |
| $\beta_1$ | 环秩；$\beta_1=E_{\rm back}$ |
| $V_s$ | 成节但无出向回边的节点数；$\mathcal E_i^\circ=\mathcal E_i\setminus\{i\}=\varnothing$ |
| $\rho_i$、$q(j\mid L_i)$ | 回边落点分布与条件形状；支撑为 $\mathcal E_i^\circ$ |
| $\ell_i$ | 节点 $i$ 所在环的环长 |
| $p_L$ | 种群中 $L$ 的分布；只用于平均与统计 |
| $\epsilon$、$\epsilon_i^{\rm eco}$ | 结构消亡率、供需消亡率 |
| $\kappa$、$\kappa'$ | 系数 |
| $\psi_i$、$\sigma_i$ | 净流 $\psi_i=R_i-L_i$；节点源 $\sigma_i=\psi_i/D_i$ |
| $K(t)$、$\lambda$ | 全局共享记忆核（$\int_0^\infty K=1$）与平均化率 |
| $T^{(\tau)}_{ij}$ | 收支张量（层 $\tau$）：毛额 $i\to j$（$i\ne j$），对角 $T^{(\tau)}_{ii}=m_i^{(\tau)}$ |
| $S^{(\tau)}_{ab}$ | 往来张量（对称）；$S^{(\tau)}=T^{(\tau)}+T^{(\tau)\top}$，$S^{(\tau)}_{ii}=2m_i^{(\tau)}$ |
| $J^{(\tau)}_{ab}$ | 净流张量（反对称）；$J^{(\tau)}=T^{(\tau)\top}-T^{(\tau)}$，边 $a\to b$ 权 $w$：$J^{(\tau)}_{ab}=-w$，$J^{(\tau)}_{ba}=+w$ |
| $G_{ab}$ | 耦合矩阵；$G_{ab}=T_{ab}+T_{ba}$（$a\ne b$），$G_{aa}=0$；单向时 $=\lvert J_{ab}\rvert$ |
| $B^{(\tau)}_{ab}$、$\star$ | 闭合平衡收支张量（$\hat V=V\cup\{\star\}$）与储层顶点 |
| $\mathcal T_{a_1\cdots a_N}$ | $N$ 腿张量化；$u^{(r)}(e)$ 为交易 $e$ 在第 $r$ 腿的标签 |
| $H$、$e_a$ | 五通道零和流空间 $H=\{x\in\mathbb R^5:\sum_ax_a=0\}\cong\mathbb R^4$；通道按 产、持、收、支、余 排列（持＝自我维持 $m$）；$e_a$ 为 $\mathbb R^5$ 标准基：产、持、余对应单位向量（无方向），收、支对应有向向量（支为流出、收为流入，净流沿 $e_收-e_支$） |
| $\alpha_{ab}$、$\alpha_r$ | 配对向量／正根 $e_a-e_b\in H$（10 个）与单根（4 个） |
| $P_{ab}$、$\Theta_{\mu\nu}$ | 配对张量 $(e_a-e_b)^{\otimes2}$；$\Theta=\sum_{a<b}w_{ab}P_{ab}\in\mathrm{Sym}^2H$（$4\times4$ 对称）；十分量 $\leftrightarrow$ 十类配对，见 §7.6 |
| $C_4$ | A4 嘉当矩阵（$4\times4$）；$C_4=(\alpha_r\cdot\alpha_s)=2I-A_{A_4}$，$\det C_4=5$ |
| $\Xi_{ab}$ | 节点对张量入口；$\Xi_{ab}=G_{ab}+\delta_{ab}E_a$（$V\times V$，与 $\Theta$ 不同载体） |
| $\mathcal F_t$、$\mathcal O_t$ | 已实现事件 $\sigma$-代数与可观测部分 |
| $(x)_+$、$\mathbf 1_{\{\cdot\}}$ | 正部 $\max(x,0)$ 与示性函数 |
| $m(v)$ | 节点带正整数频率；素因子分解 $F_v=\prod_p p^{k_p(v)}$ 是同一频率的记法，不是外加标签；质数频率节点 $F_v=p$ 的普遍出现由配对-质数化给出（§7.4） |

**边角色**

- 主动边：节点发出、相对该节点为付出（记负）的边；含前向边与回边。
- 前向边：前节点 $i$ 到后节点 $j$，支付后节点的连接代价 $C_j$；每个后节点恰一条（生成树前提）。
- 回边：节点 $i$ 到被回节点 $t\in\mathcal E_i^\circ=\mathcal E_i\setminus\{i\}$，支付被回节点的连接代价 $C_t$，实际额为 $\ell_{i\to t}=\min(C_t,L_i)$；除 $\mathcal E_i^\circ=\varnothing$ 者外每个节点至少一条，含原初节点，可多条、不设上限；自环单列为闭弦型骨架，不计入增殖回边。
- 被动边：节点接收、相对该节点为获得（记正）的边；含前向获得与回边获得。
- 剩余（F）：涨落高出固有频率的部分 $F_{\rm fl}-F$，是节点把握不住的那部分频率。
- 产出（L）：原谱读数 $L_i=\lambda(F_i)=c/F_i=C_i$，是读出层中心值，只在生产支写入，是节点在该层的产出与支付能力；复谱权 $W_n(s)$ 是整数标签的谱读法，$s=1$ 回到实读数，不另设复层。
- 三条去向：自我维持 $m_i\le C_i$、收入 $I_i$、支出 $O_i$（按被支付方的 $C$ 计）；产出与收入共同承担自维持与支付。
- 余额与剩余：$L_{{\rm net},i}=L_i-A_i$ 是单层留存读数；$R_i=\sum_\tau R_i^{(\tau)}$ 是历史总和。
- 利润率：$\pi_i=R_i/D_i$，$D_i=m_i+O_i$ 为总付出。

**频率刻度**：$\tau_i=1/F_i$（固有时）、$C_i=c\tau_i=c/F_i$（自维持代价与连接代价）、$F_{\rm fl}^{(i)}$（自身涨落频率，正整数）、$L_i=c/F_i$（原谱产出，生产支写入）；$C_i$ 是自我维持额的上限，$m_i\le C_i=L_i$。

**生成树前提**（计数用）【构造】：每个非根节点恰有一条入向前向边，前向边构成以原初节点为根的生成树；$E_{\rm fwd}=V-1$，全图连通。

## 1 节点弦的定义

**定义**【构造】：节点弦是

$$
\mathfrak{s}=(v,e;\hat L_e,\hat F_v),
$$

由节点 $v$、因果边 $e$、因果边长度算符 $\hat L_e$（存在论代价算符）、再生产频率算符 $\hat F_v$（存在论重量算符）构成。$\hat L_e$ 的模是边长度，符号只在供需读法中出现：相对节点为正即获得、为负即付出。

**算符层与读出层的分工**【构造】：算符 $\hat L_e$、$\hat F_v$ 满足规定一；令 $\hat k_v:=\hat F_v/c$，则 $[\hat L_e,\hat k_v]=i$，是标准位置—波数型正则对：二者没有同时本征态，强读实现为无穷维无界连续谱算符。$\hat L_e$ 与 $\hat F_v$ 之间不能写成算符等式 $\hat L_e=c\,\hat F_v^{-1}$——那会使对易子为零，直接与规定一冲突。读出层另取正整数模标签 $n\in\mathbb Z_{>0}$，定义模波长读数

$$
\lambda(n):=\frac{c}{n}=W_n(1),
$$

它是 $s=1$ 的 $c$-数实读数，不是 $\hat L_e$ 在 $\hat F_v$ 本征态上的本征值。节点固有频率标签 $F_i\in\mathbb Z_{>0}$（原初节点 $F_{\rm root}=1$，后节点 $F_j\in\mathbb Z_{>0}$）给出固有时读数 $\tau_i=1/F_i$ 与连接／自维持代价读数 $C_i=\lambda(F_i)=c/F_i$；生产支只读原谱，产出读数 $L_i=\lambda(F_i)=c/F_i$（也是支付能力）；涨落频率标签 $F_{\rm fl}^{(i)}\in\mathbb Z_{>0}$ 只在增殖支取涨落谱读数 $k=F_{\rm fl}^{(i)}-F_i$。$\hat F_v$ 是节点的再生产频率，也是它此刻能把握的频率上限；正整数谱属于读出层／有限模有效谱，不是连续谱正则对的精确本征谱。定义只用到整数标签与 $s=1$ 的实读数；复谱权 $W_n(s)$ 与素因子分解是同一整数标签的另两种读法，在 §7.4 展开。

**L 的模波长原谱**【定义·读出层】：F 侧的正整数原谱 $\mathbb Z_{>0}$ 经模波长映射 $\lambda(n)=c/n$ 像到 L 侧，

$$
\operatorname{Spec}_0(L):=\lambda(\mathbb Z_{>0})
=\left\{\frac{c}{n}:n\in\mathbb Z_{>0}\right\}
=\left\{c,\frac c2,\frac c3,\dots\right\}.
$$

它是 L 的模波长原谱：以 $n=1$ 的 $c$ 为最大元、以 $0$ 为聚点；复合频率标签的读数仍落在同一像集内。$\operatorname{Spec}_0(L)$ 是一套读出层谱集，不是另一套独立标签，不是 $\hat L_e$ 的本征值谱，也不是 F 的涨落谱 $\rho_i(m)$：后者是同一正整数频率标签族上的概率分布，前者是整数标签经 $\lambda$ 的像集。$\hat L_e$ 的强读谱仍按算符层为连续谱；把 $\operatorname{Spec}_0(L)$ 当作 $\hat L_e$ 的离散本征谱，是把读出层的像集误当成算符谱。

**规定一**【构造】：

$$
[\hat L_e,\hat F_v]=ic,\qquad
\Delta L_e\cdot\Delta F_v\ge\frac{c}{2}.
$$

第二式是第一式的 Robertson 形式（$\Delta A\,\Delta B\ge\frac12\lvert\langle[A,B]\rangle\rvert$），不是独立假设。

**有限维实现**【构造】：取 $M$ 维钟-移位对 $\hat L_M=C=\mathrm{diag}(1,\omega,\dots,\omega^{M-1})$、$\hat F_M=S$（循环移位），$\omega=e^{2\pi i/M}$，则 $CS=\omega SC$，$[C,S]=(\omega-1)SC$，$\lVert[C,S]\rVert=\lvert\omega-1\rvert=2\sin(\pi/M)\to0$。有限维对易子不自动回到 $ic$；须重标度 $\hat L_M=\frac{c}{2\sin(\pi/M)}C$ 才有 $\lVert[\hat L_M,\hat F_M]\rVert=c$，此时谱间距同步放大、极限算符无界。精确的 $ic$ 只能是无穷维实现或弱读（§8）；这一有限维对只作离散模的有效实现，不把整数标签提升为精确本征谱。

**规定二**【构造】：$\hat F_v$ 生成 $\hat L_e$ 的平移。由 $[\hat L,\hat F]=ic$ 得 $[\hat F,\hat L]=-ic$，故

$$
e^{i\theta\hat F}\hat L\,e^{-i\theta\hat F}=\hat L+i\theta[\hat F,\hat L]=\hat L+\theta c .
$$

其读法是：$\hat F_v$ 是边长平移的生成元（$\hat k=\hat F/c$ 给单位平移），不是“给定频率本征值便生成一个确定长度 $c/F$”。节点不是先有固定位置再连边，但也不是频率本征值直接生成一个确定长度；$c/F$ 只在读出层作为模标签 $F$ 的模波长 $\lambda(F)$ 出现（§2、§3、§7.4）。

**约定说明**：若 $\hat F_v$ 取普通频率 $\nu$（周期每秒），正则角波数为 $k=2\pi\nu/c$，对易子标度为 $c/(2\pi)$；若取角频率 $\omega=2\pi\nu$，波数为 $\omega/c$，对易子标度回到 $c$。本文按 $s=1$ 谱权 $W_n(1)=c/n$ 的计数频率归一化约定记账，$2\pi$ 因子与对易子系数一并列入 §8 第 1 条，不另设物理常数。

**规定三**【构造】：节点带正整数频率标签，复合对应乘法；素因子分解 $n=\prod_p p^{k_p(n)}$ 对每个整数标签都成立，不需要另设层。整数标签是读出层／有限模的模标签，不是连续谱 $\hat F_v$ 的精确本征值。配对-质数化的作用是让质数频率标签节点 $F_v=p$ 普遍出现（§7.4），从而把乘性结构接到 Euler 乘积；它不是另一层本体。

**拓扑形态**：单节点加单边为开弦型；单节点加自环（$V=1$、$E_{\rm back}=1$、$\beta_1=1$）为闭弦型骨架。

**外部依据（标准量子力学）**：W. Heisenberg, *Z. Phys.* **43**, 172–198 (1927), DOI: 10.1007/BF01397280；E. H. Kennard, *Z. Phys.* **44**, 326–352 (1927), DOI: 10.1007/BF01391200；H. P. Robertson, *Phys. Rev.* **34**, 163–164 (1929), DOI: 10.1103/PhysRev.34.163（正则不对易对无同时本征态、Robertson 不等式）。

## 2 增殖：三支划分与产出

**一步一读数**【构造】：一次事件只取一个谱读数。原谱（固有频率谱）读数给出 $\tau_i=1/F_i$、$C_i=\lambda(F_i)=c/F_i$ 与生产支产出 $L_i=\lambda(F_i)=c/F_i$；涨落谱（相对固有频率的超出部分）读数 $k=F_{\rm fl}^{(i)}-F_i$ 只在 $F_{\rm fl}^{(i)}>F_i$ 时取用，给出后节点固有频率 $F_j=k$。同一事件不得同时取两个谱读数。

**三支划分**【构造】：节点 $i$ 的涨落标签 $m=F_{\rm fl}^{(i)}$ 按 $m$ 与固有频率 $F_i$、阈值 $K_i$ 的关系分成三段。定义增殖阈值

$$
K_i:=\max\left(\left\lceil\frac{c}{R_i^{(-)}}\right\rceil,\ f_0,\ \kappa_{\rm conn}\right)\in\mathbb Z_{>0}\cup\{\infty\},
$$

其中 $R_i^{(-)}$ 为事件前节点持有的历史剩余（逐层推进中等于事件前历史前缀 $R_i^{(\le n-1)}$），$R_i^{(-)}\le0$ 时 $K_i=\infty$；$f_0$ 为成节阈值；$\kappa_{\rm conn}$ 为连接容纳门槛（宽松口径 $k\ge F_t$ 取 $\kappa_{\rm conn}=1$，严格身份包含 $k>F_t$ 取 $\kappa_{\rm conn}=2$，因 $F_{\rm root}=1$ 恒在 $V$ 中）。三段为

$$
\underbrace{1\le m\le F_i}_{生产支},\qquad
\underbrace{F_i+1\le m\le F_i+K_i-1}_{失败支},\qquad
\underbrace{m\ge F_i+K_i}_{成功增殖支}.
$$

三段概率为同一 $\rho_i$ 的区间和

$$
a_i=\sum_{m=1}^{F_i}\rho_i(m),\qquad
\varphi_i=\sum_{k=1}^{K_i-1}\rho_i(F_i+k),\qquad
b_i=\sum_{k\ge K_i}\rho_i(F_i+k),
\qquad
a_i+\varphi_i+b_i=1 .
$$

- 生产支：$1\le m\le F_i$，只读原谱，
  $$
  L_i=\lambda(F_i)=\frac{c}{F_i}=C_i,
  $$
  本层活性账目更新为
  $$
  u_i^{(n)\prime}=u_i^{(n)}+C_i\hat e_{\rm 产}-m_i^{(n)}\hat e_{\rm 持},
  \qquad
  R_i^{(n)\prime}=C_i-m_i^{(n)}+I_i^{(n)}-O_i^{(n)},
  $$
  不改图，不产生新节点。产出自持 $m_i^{(n)}=C_i=L_i$ 时该层余量为零；$m_i^{(n)}<C_i$ 时该层贡献正余量。
- 失败支：$F_i+1\le m\le F_i+K_i-1$（即 $1\le k\le K_i-1$）。已取涨落谱读数 $k$，未达 $K_i$：不支付前向边、不改图、不改频率标签、不改记生产支；按层记自持（$m_i^{(n)}\le C_i$），本层活性账目更新为
  $$
  u_i^{(n)\prime}=u_i^{(n)}-m_i^{(n)}\hat e_{\rm 持},
  \qquad
  R_i^{(n)\prime}=-m_i^{(n)}+I_i^{(n)}-O_i^{(n)} .
  $$
  失败层同属一次事件，推进层号并占去一次事件机会；不得在同一步重抽 $m$。
- 成功增殖支：$m\ge F_i+K_i$（即 $k\ge K_i$），$k=m-F_i$，取 $F_j=k$ 为后节点固有频率，前向边代价
  $$
  C_j=\frac{c}{F_j}=\frac{c}{k}.
  $$
  阈值 $K_i$ 已含 $C_j\le R_i^{(-)}$、$F_j\ge f_0$ 与连接容纳条件 $k\ge F_t$（或 $k>F_t$）；达标后父节点支付
  $$
  u_i^{(n)\prime}=u_i^{(n)}-C_j\hat e_{\rm 支}-m_i^{(n)}\hat e_{\rm 持},
  \qquad
  R_i^{(n)\prime}=R_i^{(n)}-C_j-m_i^{(n)},
  $$
  新节点 $j$ 初始活性向量取
  $$
  u_j^{(0)}=C_j\hat e_{\rm 收},
  \qquad
  x_j^{(0)}=C_j(e_{\rm 收}-e_{\rm 余}),
  $$
  其固有频率标签 $F_j=k$、产出读数 $L_j=C_j=c/F_j$ 自出生固定；此后自持与回边支出按 §0.3 根步更新。该收入计入新节点初始层，随后新节点发出主动边时按支出根步扣减并同样受历史前缀 $R_j^{(\le n)}\ge0$ 约束。
- 失败不转生产：失败支已取涨落谱读数 $k$，同一步内不再取原谱读数，故产通道恒为 $0$；不得把该事件改记为生产支、不得补记支出或收入。连接不成立（无满足容纳条件的已有节点）并入 $k<K_i$ 的失败支，同样只记自持。

**原初节点的增殖前置**【构造】：原初节点无出生供给，初始又无其他节点，故首次增殖前 $R_{\rm root}^{(-)}=0$，$K_{\rm root}=\infty$，不能直接支付任何 $C_j>0$，只能先生产。取 $F_{\rm root}=1$，生产支只有 $m=1$，每次生产给出 $L_{\rm root}=\lambda(F_{\rm root})=c$；设每层自持为 $m_{\rm root}$，则生产层 $R_{\rm root}^{(n)}=c-m_{\rm root}$。因此原初节点必须经生产支积累，达到 $R_{\rm root}^{(\le n)}\ge C_j$（即 $k\ge K_{\rm root}$）后才能完成相应增殖。若 $m_{\rm root}=c$，生产层余量为零，$R_{\rm root}$ 不增长；若 $m_{\rm root}<c$，则需一次或多次生产积累，$m_{\rm root}=0$ 时一次生产即可支付 $k=1$ 的代价。

采用剩余方案时，新节点的频率身份由出生剩余 $F_j=k$ 直接给出，不把整个涨落频率 $m$ 或 $m+F_i$ 当作新节点频率。

**产出与增殖的分布**【恒等】：生产支只读原谱，产出分布退化为点质量

$$
P_i(L)=a_i\,\delta_{L,\,c/F_i}.
$$

成功增殖支给出后节点固有频率分布

$$
\Pr\left(F_j=k\right)=\rho_i(F_i+k),\qquad k\ge K_i;
$$

$k<K_i$ 的同段落在失败支内，不产生新节点。失败支概率为 $\varphi_i=\sum_{k=1}^{K_i-1}\rho_i(F_i+k)$，成功支概率 $b_i=\sum_{k\ge K_i}\rho_i(F_i+k)$。

**产出与自维持代价的关系**【恒等·读数层】：生产支读原谱，$L_i=\lambda(F_i)=C_i=c/F_i$，故

$$
C_i-L_i=0 .
$$

原谱产出恰好等于自维持代价上限；自持额 $m_i\le C_i=L_i$，$m_i=C_i$ 为足额自持（此时亦即产出自持 $m_i=L_i$），$m_i<C_i$ 时差额 $C_i-m_i$ 留存为余量。自持不设触发门槛，但进入支付能力与历史余量。

**供给**【构造】：前节点把后节点的连接代价 $C_j$ 经前向边支付给后节点 $j$；前节点自己的 $m_i$ 由自己的产出与收入承担，不因支付而扣除。后节点经回边支付被回节点的连接代价 $C_t$，实际额 $\ell_{j\to t}=\min(C_t,L_j)=\min(C_t,C_j)$。前向边在前节点侧是主动边、在后节点侧是被动边；回边在后节点侧是主动边、在被回节点侧是被动边。原初节点同规则：无来源前向边，但同样支付、同样收取、同样承担 $m_{\rm root}$。

**L 余额**【恒等】：由 $L_j=C_j=c/F_j$ 与 $C_i=c/F_i$，余额 $L_j>C_i$ 当且仅当

$$
F_j<F_i .
$$

节点 $j$ 尚无后节点、只有一条回边回到前节点 $i$ 时，$L_{{\rm net},j}=L_j-\min(C_i,L_j)=(L_j-C_i)_+$；加上成节条件 $F_j\ge f_0$，余额为正的节点是固有频率低于前节点者。根无前节点；取 $F_{\rm root}=1$ 时 $C_{\rm root}=c$ 为最大代价，$L_j=c/F_j\le c$，等号仅当 $F_j=1$，故 $F_j>1$ 的节点对根的余额为零（回边封顶在 $L_j$），$F_j=1$ 的节点与根代价相等（余额为零）。

**前节点的互补余额**【恒等】：同一事件里前节点 $i$ 的前向支出为 $C_j$。单子情形下 $L_{{\rm net},i}=L_i-C_j-\sum_{t\in T(i)}\ell_{i\to t}$，$C_j>L_i$ 时为负，即后节点余额为正恰好对应前节点余额为负，单层缺口须由事件前历史剩余 $R_i^{(-)}$ 补足；不欠账口径下只有 $C_j\le R_i^{(-)}$ 时前节点才付得起（此即 $k\ge\lceil c/R_i^{(-)}\rceil$），否则为失败支。若 $C_j>C_i$（即 $k<F_i$），回边支付封顶在 $L_j$，后节点余额为零，前节点余额为正。

**链**【恒等】：单链情形，各节点产出由原谱给出，

$$
L_k=\frac{c}{F_k},\qquad
L_{{\rm net},k+1}=(L_{k+1}-C_k)_+ .
$$

$L_{k+1}>C_k\iff F_{k+1}<F_k$：沿链的余额序由后节点固有频率与前节点固有频率的比较给出。

**出芽**：增殖是出芽，不是对分：前节点保有 $F_i$ 与 $L_i$，不被消耗；后节点的 $F_j$、$L_j$ 由出生剩余 $F_j=k$ 给出，后节点也不是前节点的一半；后节点自己的涨落标签 $F_{\rm fl}^{(j)}$ 在它的下一次事件中另取。

## 3 L 的产出读法与代价序

**L 的读法**【定义】：$\hat L_e$ 是因果边长度、存在论代价；模是代价大小，符号相对节点取正为获得、负为付出。读出层的 $L_i=\lambda(F_i)=c/F_i=W_{F_i}(1)$ 是节点 $i$ 的原谱产出读数（只在生产支写入），也是它的产出与支付能力；$C_i=\lambda(F_i)=c/F_i=W_{F_i}(1)$ 是自维持代价与连接代价读数。二者数值相同但角色不同：$L_i$ 是产通道流量，$C_i$ 是代价上界；生产支读原谱给 $L_i=C_i$，不另读涨落谱。算符层受 $[\hat L_e,\hat F_v]=ic$ 约束；$L$ 不是剩余、不是频率、不是固有时；固有时在 $\tau$，重量在 $F$，代价在 $L$。

**L 的模波长原谱**【定义·读出层】：$\operatorname{Spec}_0(L)=\lambda(\mathbb Z_{>0})=\{c/n:n\in\mathbb Z_{>0}\}$ 是 F 原谱 $\mathbb Z_{>0}$ 经 $\lambda$ 的像（§1）。节点 $i$ 的原谱产出 $L_i=\lambda(F_i)$ 只是该谱集中由 $F_i$ 选出的一个点；生产支产出分布 $P_i(L)=a_i\delta_{L,c/F_i}$ 是单点退化，不是对 $\hat L_e$ 谱测度的断言，也不是把 L 侧谱测度钉成点谱。闭环 $\gamma$ 的环长 $\ell_\gamma=\sum_{e\in\gamma}C_e$ 属复合导出量，不称 L 原谱。

**归一化只对层（读数层）**：原谱 $L_iF_i=c$，代价 $C_iF_i=c$；都是读出层的 $c$-数乘积，不是算符恒等式；没有 $\hat L=c/\hat F$。涨落谱 $k=F_{\rm fl}-F_i$ 无量纲，挂在新节点的固有频率标签上。

**代价序**【构造】：回边支付被回节点的连接代价 $C_t$，可接目标须付得起：

$$
\mathcal E_i=\{t:C_t\le L_i\}=\{t:C_t\le C_i\}=\{t:F_t\ge F_i\} .
$$

即回边只能接固有频率不低于自己的目标；按 $C_t$ 升序排，$C_t<C_{t'}\iff F_t>F_{t'}$：连接代价更低的目标是固有频率更高的节点。$\mathcal E_i$ 含 $i$ 本身（$C_i\le C_i$）；增殖回边的被回节点取 $\mathcal E_i^\circ:=\mathcal E_i\setminus\{i\}$（自环单列为闭弦型骨架，§4）。前向边不受此约束，是唯一可上行的边。

**两种序**：产出序 $L_j\le L_i\iff C_j\le C_i\iff F_j\ge F_i$ 由原谱给出，与连接代价序一致；没有相互独立的第二个序。

**回边支付额**【构造】：$\ell_{i\to t}=\min(C_t,L_i)=\min(C_t,C_i)$。$t\in\mathcal E_i$ 时 $C_t\le C_i$，封顶不生效，$\ell=C_t$；$t\notin\mathcal E_i$ 时封顶在支付方的产出 $C_i$。

**eligible 集**：$\mathcal E_i=\{t:C_t\le C_i\}=\{t:F_t\ge F_i\}$，含 $i$；增殖回边目标集为 $\mathcal E_i^\circ=\mathcal E_i\setminus\{i\}$，代价序给边界，不给选中边。

## 4 连接与闭环

**规则**【构造】：除 $\mathcal E_i^\circ=\mathcal E_i\setminus\{i\}=\varnothing$ 的节点（计入 $V_s$）外，每个节点（含原初节点）至少发一条回边，可多条、不设上限；回边的被回节点取 $\mathcal E_i^\circ$（指向其他既有节点），自环单列为闭弦型骨架（§1），不计入增殖回边；回边允许与前向边平行（回到前节点）。图＝前向边＋回边。

**原初节点入环**【构造】：根同样发回边、同样收回边、同样承担 $m_{\rm root}$；根在环上当且仅当

$$
T({\rm root})\ne\varnothing\quad\text{且}\quad\exists k:\ {\rm root}\in T(k).
$$

根的唯一结构特征是没有来源前向边，不构成记账或闭环上的例外。取 $F_{\rm root}=1$ 时 $C_{\rm root}=c$ 为最大代价；$\mathcal E_i=\{t:F_t\ge F_i\}$ 含根当且仅当 $F_i=1$。故 $F_i>1$ 的节点不能以根为被回节点（只能按封顶回边读，§8）；$F_i=1$ 的节点与根同代价，可足额互接。根自身的目标集 $\mathcal E_{\rm root}^\circ=\{t\ne{\rm root}:F_t=1\}$；若无同频节点则根是 $V_s$ 节点、不发回边，但仍可被回边指向。

**计数**【恒等】：由生成树前提，$E_{\rm fwd}=V-1$；记回边总数 $E_{\rm back}=\sum_i\lvert T(i)\rvert$，则

$$
E=(V-1)+E_{\rm back},\qquad \beta_1=E-V+1=E_{\rm back}.
$$

回边数下界：

$$
E_{\rm back}\ge V-V_s,
$$

其中 $V_s$ 是无出向回边的节点数（$\mathcal E_i^\circ=\varnothing$），根同样计入。每条回边闭一个独立环；环秩等于回边数。

**落点**：回边的支撑是 $\mathcal E_i^\circ$；落点分布 $\rho_i$ 与条件形状 $q(j\mid L_i)$ 见 §5。

**首环**【构造】：第一个后节点 $j$ 由成功增殖产生（$F_j=k\ge K_i$），其回边目标集为 $\mathcal E_j^\circ=\{t\ne j:F_t\ge F_j\}$。若 $F_j=1$，根（$F_{\rm root}=1$）与 $j$ 同代价，根在 $\mathcal E_j^\circ$ 内，$j$ 发足额回边回到根，成 2 环；若 $F_j>1$，根不在 $\mathcal E_j^\circ$ 内，须等已有 $F_t\ge F_j$ 的目标出现，此前 $j$ 是 $V_s$ 节点，首环推迟到该目标出现（或按封顶回边读，§8）。

## 5 剩余、利润率、平均化与消亡

**边分布**：节点 $i$ 的回边落点分布为

$$
\rho_i(j)=q(j\mid L_i)\,\mathbf 1_{\{C_j\le L_i\}},\qquad \sum_{j\in\mathcal E_i}q(j\mid L_i)=1 .
$$

$L_i$ 出生固定，节点预算确定，$\rho_i$ 只对目标随机；$p_L$ 是种群中 $L$ 的分布，只用于平均与统计，不进入单节点的目标选择。

**L 的历史向量**【定义】：$L$ 按历史层 $\tau$（因果深度，原初节点 $\tau=0$）分量；前向边 $i\to j$ 使 $\tau_j=\tau_i+1$。每条边记在它建立的那一层：出生产出与自我维持记在出生层 $\tau_i$；前向边 $i\to j$ 的支付 $C_j$ 记在 $\tau_j$；回边 $i\to t$ 的支付记在 $\tau_i$。

**三通道记账**【定义】：节点 $i$ 在第 $\tau$ 层有产出 $L_i^{(\tau)}$、自我维持 $m_i^{(\tau)}$、收入 $I_i^{(\tau)}$、支出 $O_i^{(\tau)}$：

$$
I_i^{(\tau)}=\mathbf 1_{\{i\ne{\rm root}\}}C_i\,\mathbf 1_{\{\tau=\tau_i\}}+\sum_{k:\,i\in T(k)}\ell_{k\to i}\,\mathbf 1_{\{\tau=\tau_k\}},
$$

$$
O_i^{(\tau)}=\sum_{j\in{\rm ch}(i)}C_j\,\mathbf 1_{\{\tau=\tau_j\}}+\sum_{t\in T(i)}\ell_{i\to t}\,\mathbf 1_{\{\tau=\tau_i\}},\qquad \ell_{k\to i}=\min(C_i,L_k).
$$

**剩余：历史总和**【定义】：

$$
R_i^{(\tau)}=L_i^{(\tau)}+I_i^{(\tau)}-O_i^{(\tau)}-m_i^{(\tau)},\qquad \boxed{\ R_i=\sum_\tau R_i^{(\tau)}\ }
$$

即剩余＝产出＋收入−支出−自我维持的历史总和。$L_{{\rm net},i}=L_i-A_i$ 只是单层留存，不是历史总和。

**闭式**【恒等】：逐层求和并逐边配对，

$$
R_i=\mathbf 1_{\{i\ne{\rm root}\}}C_i+\sum_{k:\,i\in T(k)}\ell_{k\to i}-\sum_{j\in{\rm ch}(i)}C_j-\sum_{t\in T(i)}\ell_{i\to t}+(L_i-m_i).
$$

产出自持 $m_i=L_i$ 时末项消失；对根同一式。

**总量守恒**【恒等】：逐边配对回边与逐条配对前向边（$\sum_i\sum_{j\in{\rm ch}(i)}C_j=\sum_{i\ne{\rm root}}C_i$），

$$
\sum_i\sum_{k:\,i\in T(k)}\ell_{k\to i}=\sum_i\sum_{t\in T(i)}\ell_{i\to t},\qquad
\boxed{\ \sum_iR_i=\sum_i(L_i-m_i)\ }
$$

全图剩余总和等于各层产出之和去除各层自我维持之和（$L_i,m_i$ 均为按层求和后的历史总量）。生产层产出自持（$m_i=L_i=C_i$，与足额自持同一）时该层余量为零；$m_i<C_i$ 的层给出正余量；失败层无产出、只记自持，对 $\sum_iR_i$ 贡献 $-m_i^{(n)}$，由此前生产层的正余量覆盖。

**利润率**【定义】：

$$
\pi_i=\frac{R_i}{D_i},\qquad D_i=m_i+O_i .
$$

**平均利润率**【恒等】：

$$
\bar\pi=\frac{\sum_iR_i}{\sum_iD_i}=\frac{\sum_i(L_i-m_i)}{\sum_i(m_i+O_i)},
$$

它是 $\pi_i$ 按 $D_i$ 的加权平均，故 $\min_i\pi_i\le\bar\pi\le\max_i\pi_i$。

**$\bar\pi$ 随自我维持的变化**【恒等】：记 $N_{\rm tot}=\sum_i(L_i-m_i)$、$D_{\rm tot}=\sum_i(m_i+O_i)$，

$$
\frac{\partial\bar\pi}{\partial m_k}=-\frac{D_{\rm tot}+N_{\rm tot}}{D_{\rm tot}^2}=-\frac{\sum_i(L_i+O_i)}{D_{\rm tot}^2}<0 .
$$

产出自持（$m_i=L_i=C_i$，即足额自持）时 $\bar\pi=0$；$m_i<L_i=C_i$ 时 $\bar\pi>0$；$m_i>L_i$ 不可达（自持上界 $C_i=L_i$）。$m_i$ 上升则 $\bar\pi$ 下降；失败层无产出、只记自持，拉低 $\bar\pi$。

**平均化**【构造】：$\pi_i>\bar\pi$ 的节点吸引连接，$\pi_i<\bar\pi$ 的节点失去连接并消亡。不动点若存在则 $\pi_i\equiv\pi^*$，由 $\pi^*\sum_iD_i=\sum_iR_i$ 得 $\pi^*=\bar\pi$。

**可分配额与分配比**【构造】：节点 $i$ 的可分配总额取
$$
B_i:=L_i+I_i .
$$
主动边 $e:i\to j$ 的支付额为 $w_{ij}$（前向边 $w_{ij}=C_j$，回边 $w_{it}=\ell_{i\to t}=\min(C_t,L_i)$），定义分配比
$$
r_{ij}:=\frac{w_{ij}}{B_i}\qquad(B_i>0).
$$
由 $R_i=B_i-O_i-m_i$ 与 $O_i=\sum_{j\in{\rm out}(i)}w_{ij}$，有
$$
\sum_{j\in{\rm out}(i)}r_{ij}+\frac{m_i}{B_i}+\frac{R_i}{B_i}=1 .
$$
$R_i<0$ 时 $R_i/B_i$ 为负，须单列赤字渠道或改用 $D_i$ 归一（§8）；$r_{ij}$ 本身是支付额与可分配额之比；它与频率谱权 $p^{-s}$ 的校准是 §7.4 的构造，不由记账自动给出。

**增一后节点的 $\pi_i$ 变化**【恒等】：节点 $i$ 收后节点 $j$，支出增 $C_j$、$D_i$ 增 $C_j$；若 $j$ 的回边落向 $i$，收入增 $\ell_{j\to i}$。故

$$
\pi_i^{\rm new}=\frac{R_i+\ell_{j\to i}-C_j}{D_i+C_j}.
$$

- 回边落回 $i$ 且足额（$C_i<L_j$，$\ell_{j\to i}=C_i$）：

  $$
  \pi_i^{\rm new}-\pi_i=\frac{(C_i-C_j)D_i-R_iC_j}{D_i(D_i+C_j)},
  $$

  上升当且仅当 $C_i(1+\pi_i)>C_j$。

- 回边落向别的节点：

  $$
  \pi_i^{\rm new}-\pi_i=-\frac{L_j(D_i+R_i)}{D_i(D_i+L_j)}<0,
  $$

  因为 $D_i+R_i=L_i+I_i>0$。

**消亡通道**【构造】：结构通道 $\epsilon=\kappa\beta_1$（全图量）；供需通道 $\epsilon_i^{\rm eco}=\kappa'(\bar\pi-\pi_i)_+$（节点量）。总消亡率取 $\epsilon+\epsilon_i^{\rm eco}$，或作为选择规则 $\pi_i<\bar\pi$ 则消亡；二者相加属跨层级并列（构造）。$\beta_1$ 实现时是确定值，按分布读时取 $E[\beta_1]$。$q$ 只改环长不改环数；若 $\epsilon$ 只依赖 $\beta_1$，$q$ 对平均化是惰性的；若 $\epsilon$ 依赖环结构，例如 $\epsilon_i=\kappa/\ell_i$ 或 $\kappa\,\mathbf 1_{\{\ell_i=2\}}$，$q$ 才经环长进入消亡。

**自洽回路**：$\rho_i\to$ 环结构与 $\beta_1\to\epsilon\to$ 消亡 $\to V$、$L$ 分布 $\to\mathcal E$ 与 $\ell\to\rho_i$；同时 $\pi_i$、$\bar\pi$ 反馈到 $\epsilon_i^{\rm eco}$，$\bar\pi$ 由 $m_i$ 的取法定。

## 6 传递结构与和乐

**乘积传递结构**【构造】：主动边 $e:i\to j$ 的分配比 $r_{ij}=w_{ij}/B_i$ 是边传递因子。沿主动路径 $i_0\to i_1\to\cdots\to i_n$ 取乘积

$$
\prod_{e\in\,\text{path}}r_e=\frac{w_{i_0i_1}}{B_{i_0}}\cdots\frac{w_{i_{n-1}i_n}}{B_{i_{n-1}}},
$$

它是单位产出份额的传递比；实际传递量须乘源侧基准 $B_{i_0}$；中间节点自己的产出 $L_k$ 另作独立源项线性叠加，不能把路径乘积乘到终点节点自己的产出上。成环时

$$
\lambda_e:=\ln r_e,\qquad
\Lambda_C:=\sum_{e\in C}\lambda_e,\qquad
\Omega_C:=\prod_{e\in C}r_e=e^{\Lambda_C}.
$$

闭环积 $\Omega_C=1$ 等价于单值传递，$\Omega_C\ne1$ 给出环和乐（拓扑缺陷／反馈源）。乘积传递不要求先成环；环只额外提供闭环条件与反馈。令 $u_i=\ln Y_i$，边传递又可写为 $u_j-u_i=\ln r_{ij}$（先在 $r_e>0$ 的实正域定义；复谱权的解析分支在 §7.4 之后处理）。

**与利润率的乘性对齐**【构造】：保留差异化对象 $X=\pi_i=R_i/D_i$，取正势

$$
Y_i:=1+\pi_i=\frac{B_i}{D_i}>0,\qquad u_i:=\ln Y_i .
$$

要求沿主动边

$$
Y_j=Y_i\,r_{ij}\iff w_{ij}=D_iY_j .
$$

联立 $Y_j=Y_ir_{ij}$ 与 $r_{ij}=w_{ij}/B_i$ 给出 $w_{ij}=D_iY_j$，故这是对 $w_{ij}$ 或 $m_i$ 的校准条件，不由 $r_{ij}=w_{ij}/B_i$ 自动成立（§8）。只到这一步：$Y_i$ 是正利润率势，$r_{ij}$ 是实分配比；把 $Y_i$ 进一步写成整数频率的复谱势 $Y_i=\eta F_i^{-s}$、并引入桥接 $m_i^{\rm bridge}$ 与缺陷 $Z_i$，是 §7.4 的构造，不是记账恒等式。$\pi_i\le0$ 时 $\ln\pi_i$ 无定义，故用 $Y_i>0$ 而非直接 $\ln\pi_i$。平均化仍按 §5 的 $\bar\pi=\sum_iR_i/\sum_iD_i$ 与 §7.4 的共享核；若 $m_i$ 随桥接变化，$D_i$ 改变使 $\sum_iD_i\dot\pi_i=0$ 出现修正项（§8）。

**纯单调环**【定义】：$n$ 个节点按连接代价序严格单调 $C_1<\cdots<C_n$，前向边 $i\to i+1$（$1\le i\le n-1$），回边 $i\to i-1$（$2\le i\le n$），节点 1 为根。产出自持 $m_i=L_i$、各边足额支付（$C_{i-1}\le L_i$）下：

$$
R_1=C_1-C_2,\quad R_i=2C_i-C_{i-1}-C_{i+1},\quad R_n=C_n-C_{n-1},
$$

$$
D_1=L_1+C_2,\quad D_i=L_i+C_{i-1}+C_{i+1},\quad D_n=L_n+C_{n-1},
$$

$$
\psi_1=C_1-C_2-L_1,\quad \psi_i=2C_i-C_{i-1}-C_{i+1}-L_i,\quad \psi_n=C_n-C_{n-1}-L_n .
$$

$\sigma_i=\psi_i/D_i$ 是净往来源项（辅助诊断）；环上收支逐边配对，$\sum_i(I_i-O_i)=0$。$n=2$ 时节点可分配额为 $B_1=L_1+C_1$、$B_2=L_2+C_2$，两条主动边分别支付 $C_2$、$C_1$，故

$$
r_{12}=\frac{C_2}{L_1+C_1},\qquad
r_{21}=\frac{C_1}{L_2+C_2},\qquad
\Omega_2=r_{12}r_{21}
=\frac{C_1C_2}{(L_1+C_1)(L_2+C_2)}.
$$

由 $L_i=C_i$，$\Omega_2=\frac{C_1C_2}{(C_1+C_1)(C_2+C_2)}=\tfrac14$：二环节点和乐恒为 $\tfrac14$，不依赖逐点比值。

**环上几何与反馈**：一般环的乘积和乐统一为 $\Omega_C=\prod_{e\in C}r_e=\prod_{e:i\to j\in C}(w_{ij}/B_i)$，取决于支付额、可分配额与源节点，而不存在与节点值无关的常数。差异动力学反馈项

$$
\mathcal B^-(t)=-\sum_C\kappa(C)\int_0^tK(t-t')\big(1-\Omega_C(t')\big)\,dt'
$$

在 $r_e>0$（且 $\ln r_e$ 有定义）的实正域内由 $\Omega_C\gtrless1$ 判定符号；复 $s$ 下 $\Omega_C$ 为复数和乐，其相位读法与实反馈的耦合未定（§8）。

**环上每节点皆源**【恒等】：取环 $C$ 为简单有向环 $i\to i+1$（模 $n$），环上每节点恰有一条入边。只看环本身时，由 $B_i=L_i+I_i$ 与 $I_i=w_{i-1,i}=r_{i-1,i}B_{i-1}$，

$$
B_i=L_i+r_{i-1,i}B_{i-1}.
$$

沿环展开得

$$
B_i=\frac{\sum_{k\in C}P_{k\to i}L_k}{1-\Omega_C},
\qquad
P_{k\to i}:=\prod_{e:\,k\leadsto i}r_e,\quad P_{i\to i}=1,
$$

其中 $P_{k\to i}$ 是源节点 $k$ 沿环走到 $i$ 的路径乘积，$\Omega_C=\prod_{e\in C}r_e$。分子是环上每个节点自己的产出 $L_k$ 作为源项、各带路径乘积的线性叠加，每个 $L_k$ 只计一次；分母 $1-\Omega_C$ 汇总反复绕环的回流。由 $B_i=L_i+w_{i-1,i}>w_{i-1,i}$ 连乘得 $\prod_iB_i>\prod_iw_{i-1,i}=\prod_{e\in C}w_e$，故 $r_e>0$、$L_i>0$ 时 $\Omega_C<1$ 自动成立，分母为正。若另有环外往来或外部注入，只作为附加源项进入同一线性叠加，不计为环自身的产出。

**环的总产出**：由节点源合成，$\sum_{i\in C}B_i=\sum_{i\in C}L_i+\sum_{i\in C}I_i$；环上没有独立于节点的总量。

**剩余与下一轮**【构造】：一层内的剩余仍为 $R_i=B_i-O_i-m_i$。若下一轮把剩余再当源，须另立回流规则，例如下一轮节点源写为 $L_i'+(R_i)_+$（赤字另记）；现行 $B_i=L_i+I_i$ 不自动把上一轮的 $R_i$ 计入。

**一般图**：分支时各环和乐符号不定，无闭式界；平均化极限 $\pi_i\to\bar\pi$ 时 $Y_i\to1+\bar\pi$，边因子与和乐须满足相应一致性条件，收敛条件未给（§8）。

## 7 差异动力学推演

### 7.1 四元组与五步链的对位

| 元语言槽位 | 节点弦的量 | 依据 |
| :--- | :--- | :--- |
| $X$（被差异化的属性） | 利润率 $\pi_i=R_i/D_i$ | §5 |
| $N$（节点集） | 节点集 $V$ | §4 |
| $S$（节点及其关系的总和） | 前向边＋回边构成的图 | §4 |
| $F$（相变后的系统形式，记 $F_{\rm sys}$） | 未给 | §8 |

| 步 | 节点弦的读法 | 状态 |
| :--- | :--- | :--- |
| ① 差异化 | 节点各自原谱产出 $L_i=c/F_i=C_i$（$W_{F_i}(1)$ 的实读数），$F_j\ne F_i$ 时 $L_j\ne L_i$；失败层只记自持，经 $R_i,D_i$ 改变利润率；利润率差 $\pi_i-\bar\pi$ | 构造 |
| ② 扩大化 | 增殖并入新节点；回边按代价选择（§7.3）；主动边乘积传递（§6） | 构造 |
| ③ 平均化 | $\pi_i\to\bar\pi$（§5）与共享核 $K(t)$（§7.4）；正势 $Y_i=1+\pi_i=B_i/D_i$ | 构造 |
| ④ 危机化 | $\bar\pi$ 随 $m_i$ 上升而下降（§5）；扩大失效（§7.2）；全图速率判据未给 | 部分 |
| ⑤ 相变 | 配对-质数化（§7.4）使质数频率节点普遍出现，再谈 Euler 局域因子、显式公式零点项与 GRH 强化；形式 $F_{\rm sys}$ 未给 | 未给 |

$X=\pi$ 的依据：节点弦的记账给出剩余 $R_i$ 与总付出 $D_i$，利润率 $\pi_i=R_i/D_i$ 是剩余与付出之比；经正势 $Y_i=1+\pi_i=B_i/D_i$ 与分配比乘积传递对齐（§6）。节点弦的 $\pi_i$ 是记账定义，频率势对齐与质数谱展开是配对-质数化的构造条件（§7.4）。

### 7.2 增殖与扩大失效

**$V_s$ 节点判据**【恒等】：回边目标集 $\mathcal E_i^\circ=\{t\ne i:C_t\le C_i\}$，故

$$
\mathcal E_i^\circ=\varnothing\iff\nexists\, t\ne i:\ C_t\le C_i ,
$$

即 $V_s=\#\{i:\mathcal E_i^\circ=\varnothing\}$ 是不存在其他代价不高于自己的节点的节点集；若全图有唯一最小代价节点 $i^*$，则 $i^*\in V_s$，其余节点都有可接目标。

**环秩密度**【恒等】：由 $E_{\rm back}\ge V-V_s$ 与 $\beta_1=E_{\rm back}$，

$$
\frac{\beta_1}{V}\ge1-\frac{1+V_s}{V}.
$$

**单事件扩大判据**【构造】：不欠账口径下，成功增殖（$k\ge K_i$）产生后节点 $j$，使 $\beta_1$ 至少增 $1$ 当且仅当 $\mathcal E_j^\circ\ne\varnothing$，即存在 $t\ne j$ 使 $C_t\le C_j$（等价 $F_t\ge F_j$）；否则 $j$ 是 $V_s$ 节点，$\beta_1$ 不增，扩大在该事件上失效。同一事件的失败支（$k<K_i$）不产生后节点、不增 $\beta_1$，且按层记自持使 $R_i^{(-)}$ 下降、$K_i$ 上升、$b_i$ 下降：失败→余额下降→阈值上升→更多失败的负反馈使扩大化失效有路径可达。

**④ 的联合判据**：差异动力学 ④ 要求扩大失效且 $g_X<0$。节点弦的扩大失效由成功概率 $b_i\to0$（$R_i^{(-)}\le0\Rightarrow K_i=\infty$）与 $V_s$ 节点占比共同判定；$g_X<0$ 的全图速率形式未给（§8）。这是单次事件判据加反馈机制，不是全图速率判据。

### 7.3 回边代价几何

**代价量**【定义】：每条边是带符号实数：主动边（付出）为负、被动边（获得）为正。回边 $i\to t$ 在源侧记 $-\ell_{i\to t}$、目标侧记 $+\ell_{i\to t}$，全图逐边配对，总量守恒（§5）。回边的代价距离 $\ell_{i\to t}=\min(C_t,L_i)$，在 $\mathcal E_i$ 内 $\ell=C_t$。

**定理 A（源节点的代价单调性）**【恒等】：节点 $i$ 接目标 $t$、支付连接代价 $C_t$ 后

$$
\pi_i^{\rm new}(t)=\frac{R_i-C_t}{D_i+C_t}=\pi_i-\frac{C_t(D_i+R_i)}{D_i(D_i+C_t)},\qquad
\frac{\partial\pi_i^{\rm new}}{\partial C_t}=-\frac{D_i+R_i}{(D_i+C_t)^2}<0 .
$$

故在 eligible 目标内，**连接代价 $C_t$ 最小 $\iff$ 自身利润率最大**，与 $R_i,D_i$ 的取值无关（$D_i+R_i=L_i+I_i>0$）。

**定理 B（新节点、被回节点与利润率差异）**【恒等】：新节点 $j$（产出自持、只有一条回边 $j\to t$、除前向获得外无其他往来）：出生供给 $C_j$ 为收入，回边支付 $C_t$，

$$
R_j=L_j+C_j-C_t-L_j=C_j-C_t,\qquad D_j=L_j+C_t=C_j+C_t,
$$

$$
\pi_j=\frac{C_j-C_t}{C_j+C_t}<1,\qquad
\frac{\partial\pi_j}{\partial C_t}=-\frac{2C_j}{(C_j+C_t)^2}<0 .
$$

付得起时 $C_t\le L_j=C_j$，故 $C_t<C_j$ 时 $\pi_j>0$，$C_t=C_j$ 时 $\pi_j=0$（同代价互接）；新节点利润率上界为 $1$。

被回节点 $t$ 收入增 $C_t$、$D_t$ 不变，$\pi_t^{\rm new}=\pi_t+C_t/D_t$。新节点与被回节点的利润率差异

$$
\pi_j-\pi_t^{\rm new}=\frac{C_j-C_t}{C_j+C_t}-\pi_t-\frac{C_t}{D_t},\qquad
\frac{\partial}{\partial C_t}=-\frac{2C_j}{(C_j+C_t)^2}-\frac{1}{D_t}<0 .
$$

**结论**：在 eligible 目标内，最小 $C_t$ 同时最大化前节点利润率 $\pi_i^{\rm new}$、新节点利润率 $\pi_j$ 与新-被回利润率差异 $\pi_j-\pi_t^{\rm new}$；即连接代价最低的目标（固有频率最高者）同时给出三者最优。这是 $X=\pi$ 侧的 ② 判据。

**一般情形**：封顶（$C_t>L_i$）、多回边、回边落回前节点（$t=i$，前节点另承担前向支出 $C_j$）时上式不成立，为条件结论（§8）。

### 7.4 全局共享 $K(t)$ 与算术链

**全局共享核**【构造】：平均化的记忆核形式，同一标量核作用于所有节点：

$$
\dot\pi_i(t)=-\lambda\int_0^tK(t-t')\big(\pi_i(t')-\bar\pi(t')\big)\,dt',\qquad \int_0^\infty K=1 .
$$

**定理 C（共享核守恒）**【恒等】：由 $\sum_iD_i(\pi_i-\bar\pi)=0$，当每个节点用同一标量核 $K$、且成员集与 $D_i$ 不变时

$$
\sum_iD_i\dot\pi_i=-\lambda\int_0^tK(t-t')\sum_iD_i\big(\pi_i(t')-\bar\pi(t')\big)\,dt'=0,
$$

故 $\sum_iD_i\pi_i$ 与 $\bar\pi$ 守恒：平均化只把 $\pi_i-\bar\pi$ 拉向零，不改平均利润率。若各节点用各自的核 $K_i$，则 $\sum_iD_i\dot\pi_i=-\lambda\int_0^t\sum_iD_i(K_i-K)(\pi_i-\bar\pi)\,dt'$ 一般非零，$\bar\pi$ 漂移。

**代价最小化**：把平均量漂移 $\lvert\dot{\bar\pi}\rvert$ 记作共享不足的代价，则全局共享核 $K(t)$ 是它的零点：相变要求全局共享 $K(t)$ 使该代价最小。成员集或 $D_i$ 变化时守恒的修正项未给（§8）。

**频率谱与复谱权**【构造】：

节点只有一套正整数频率标签（读出层有效谱）：固有频率标签 $F_v\in\mathbb Z_{>0}$（原初节点 $F_{\rm root}=1$），涨落频率标签 $F_{\rm fl}^{(v)}\in\mathbb Z_{>0}$。生产支 $F_{\rm fl}^{(v)}\le F_v$ 只读原谱；增殖支 $F_{\rm fl}^{(v)}>F_v$ 只读涨落谱 $k=F_{\rm fl}^{(v)}-F_v$，一步内两谱读数不同时出现。同一归一化常数 $c$ 给出原谱读数：
$$
C_v=\lambda(F_v)=\frac{c}{F_v},\qquad L_v=\lambda(F_v)=\frac{c}{F_v}=C_v
$$
（$L_v$ 只在生产支写入；增殖支只取 $k$，不写 $L$）。$C_v$ 是自维持／连接代价读数，$L_v$ 是原谱产出读数；二者是同一原谱标签的 $s=1$ 读数，不是同一算符对的同时本征值。后节点 $F_j$ 取 $k$ 的正整数，其分布未给（§8）。同一套正整数原谱经 $\lambda(n)=c/n$ 的像即 L 的模波长原谱 $\operatorname{Spec}_0(L)=\{\lambda(n):n\in\mathbb Z_{>0}\}$（§1、§3）；$L_v$ 只是该像集中由 $F_v$ 选出的点，不是另一组谱标签。

每个整数频率 $n$ 都带复谱权
$$
W_n(s)=c\,n^{-s}=c\,n^{-\sigma}e^{-i\omega\ln n},\qquad s=\sigma+i\omega .
$$
幅值 $n^{-\sigma}$、相位 $-\omega\ln n$，是整数频率谱权的幅值—相位描述；$s=1$（$\sigma=1,\omega=0$）回到实读数
$$
W_n(1)=\frac{c}{n},\qquad C_v=W_{F_v}(1),\qquad L_v=W_{F_v}(1).
$$
所以复数是整数模标签的谱描述，不是质数化才引入的附加结构；$s\ne1$ 不改变 $s=1$ 的实产出与代价。算符层 $\hat L_e$、$\hat F_v$ 不对易，不能把它们同时取成这里的 $c/F$ 与 $F$；$W_n(1)$ 是读出层的模波长读数，宽度关系见 §2。$F_{\rm root}=1$ 使 $C_{\rm root}=c$ 为最大代价；$\mathcal E_i=\{t:F_t\ge F_i\}$ 含根当且仅当 $F_i=1$，故 $F_i>1$ 的节点不能以根为被回节点（只能按封顶回边读），这与“原初节点不设例外”的兼容性列入 §8。

**配对-质数化：让质数频率节点普遍出现**【构造／待推】：

素因子分解 $n=\prod_p p^{k_p(n)}$ 对每个正整数都成立；它的算术存在性不需要另一层。配对-质数化的作用是让**质数频率节点** $F_v=p$ 在全图普遍出现：配对先把频率／通道成对，质数化再把成对结构实现为素数频率节点，使 Euler 乘积的每个素因子都有节点承载，而不是只覆盖少数质数频率的例外节点。这与 `10 探索/AGENTS.md` 的“先配对算符化，后节点质数化；质数化是配对算符的实现”同序；`00 第一性研究/01_差异动力学（统一相变链条）.md` §3.2 也把质数化定为配对算符的实现。Goldbach 加性配对 $2n=p+q$ 是配对步骤的加性条件（未证猜想），与乘性素因子分解分开，不替代“质数频率节点普遍出现”的机制。该普遍出现尚未从配对动力学推出（§8）。

在这个读法下，同一频率的谱权按素因子分解：
$$
W_n(s)=c\prod_p(p^{-s})^{k_p(n)},\qquad
W_{n_1n_2}(s)=\frac{W_{n_1}(s)W_{n_2}(s)}{c}.
$$

**Euler 乘积与 Zeta 提升**：

对整数频率谱求和（取固有频率 $F_v$；换成涨落频率 $F_{\rm fl}^{(v)}$ 同理），若每个正整数频率恰有一个节点承载（覆盖条件），则
$$
\sum_v W_{F_v}(s)=c\sum_{n\ge1}n^{-s}=c\,\zeta(s)\quad(\operatorname{Re}s>1),
$$
且由唯一分解，
$$
\sum_{n\ge1}n^{-s}=\prod_p(1-p^{-s})^{-1}.
$$
单条边只给一个 $p^{-s}$；$(1-p^{-s})^{-1}$ 需要同一素数频率的 $k\ge0$ 次重复求和，即自由乘法幺半群与计数函数。质数频率节点普遍出现是连乘覆盖全图的条件；复合频率 $p^k$ 与 $\prod p^{k_p}$ 的承载、覆盖、密度、权重纯粹性与复合自由仍未证（§8）。$P(s)=\sum_p p^{-s}=\sum_{k\ge1}\frac{\mu(k)}{k}\ln\zeta(ks)$ 为经典恒等式。

**频率势候选对齐**【构造】：在 §6 的正势 $Y_i=1+\pi_i=B_i/D_i$ 上，可要求
$$
Y_i=\eta F_i^{-s}=\eta\prod_p(p^{-s})^{k_p(i)}\quad(\eta>0),
\qquad
\pi_i=\eta F_i^{-s}-1 .
$$
频率势取节点固有频率标签 $F_i$（身份量）；涨落频率 $F_{\rm fl}^{(i)}$ 只是一次事件的标签，不作势的指标；其与势的差异由缺陷 $Z_i$ 吸收（§8）。记账与频率势的桥接由自持额承担：
$$
m_i^{\rm bridge}:=\frac{B_i}{\eta F_i^{-s}}-O_i,
\qquad
0\le m_i^{\rm bridge}\le C_i
\iff
\frac{B_i}{O_i+C_i}\le\eta F_i^{-s}\le\frac{B_i}{O_i}\quad(O_i>0).
$$
可行时两套口径一致；不可行时不得写成恒等式，只能把 $Z_i:=Y_iF_i^s/\eta$ 作为传递缺陷，由反馈项驱动 $Z_i\to1$（§8）。复 $s$ 下 $Y_i,\pi_i$ 一般为复势，实利润率如何取实部／模长或与复扇区对接未定（§8）；$\pi_i\le0$ 时 $\ln\pi_i$ 无定义，故用 $Y_i>0$ 而非直接 $\ln\pi_i$。若 $m_i$ 随桥接变化，$D_i$ 改变使共享核守恒式 $\sum_iD_i\dot\pi_i=0$ 出现修正项（§8）。

**局域因子的闭式**：由 $\ln\zeta(s)=\sum_{k\ge1}\frac1kP(ks)$，Möbius 反演得 $P(s)=\sum_{k\ge1}\frac{\mu(k)}{k}\ln\zeta(ks)$。质数频率节点取 $F_v=p$ 时 $P_V(s)=\sum_{v:\,F_v=p}p^{-s}\to P(s)$（覆盖条件：每个素数恰有一个节点承载；否则得到加权和）。在乘积传递结构下，质数频率边的基本分配比校准为 $r_p=p^{-s}$（$s=1$ 时 $r_p=1/p$，复解析延拓为 $p^{-s}=p^{-\sigma}e^{-i\omega\ln p}$）；同一素数重复 $k$ 次的权为 $(p^{-s})^k$，对 $k\ge0$ 求和得局域因子
$$
\sum_{k\ge0}(p^{-s})^k=\big(1-p^{-s}\big)^{-1},
\qquad
\prod_p\big(1-p^{-s}\big)^{-1}=\zeta(s)\quad(\operatorname{Re}s>1).
$$
这里须区分：单条路径乘积只给一个 $r_p^k$；$(1-p^{-s})^{-1}$ 需要 $k\ge0$ 的全部重复／路径求和，即自由乘法幺半群与计数函数；Goldbach 配对 $2n=p+q$ 是配对步骤的加性约束，与乘性 Euler 因子分开，且为未证猜想，不提供质数无穷／密度（Euler 乘积需 Euclid／PNT 型条件）。局域因子要连乘为 $\zeta(s)$，还要求质数频率节点覆盖所有质数、复合频率 $p^k$ 与 $\prod p^{k_p}$ 都有承载、权重纯粹为 $p^{-s}$、复合乘法自由（无额外节点权重），否则得到加权 Euler 乘积；解析延拓、函数方程与 RH／GRH 稳定形式是后续独立步骤（§8）。

**显式公式与全局同步振荡**【经典结果＋构造对照】：以下 $\psi(x)$ 为 Chebyshev 函数、$\Lambda(n)$ 为 von Mangoldt 函数、$\rho=\beta+i\gamma$ 为 $\zeta$ 的非平凡零点；三者分别以自变量／下标区别于 §0 的净流 $\psi_i$、环和乐 $\Lambda_C$ 与回边落点分布 $\rho_i$。

由 Euler 乘积取对数导数（$\operatorname{Re}s>1$），

$$
-\frac{\zeta'}{\zeta}(s)=\sum_{n\ge1}\Lambda(n)n^{-s},
\qquad
\Lambda(n)=\begin{cases}\ln p,&n=p^k,\\0,&\text{其他},\end{cases}
$$

再由 Perron 公式作围道移动，得黎曼—von Mangoldt 显式公式（$x>1$，$x$ 不是质数幂时）

$$
\psi(x)=\sum_{n\le x}\Lambda(n)
=x-\sum_{\rho}\frac{x^{\rho}}{\rho}-\ln2\pi-\frac12\ln(1-x^{-2}).
$$

写 $\rho=\beta+i\gamma$，则 $x^\rho/\rho=x^\beta e^{i\gamma\ln x}/\rho$；以 $x=e^t$ 读出时，它是 $e^{\beta t}e^{i\gamma t}/\rho$：每个非平凡零点给一个频率 $\gamma$、幅值指数 $\beta$ 的振荡，主项 $x$ 是平均计数。所有质数共享同一零点集 $\{\rho\}$，故这些振荡由同一组 $\gamma$ 锁相，是**全局同步振荡**；$\beta$ 决定包络，$\gamma$ 决定节奏。这是经典数论事实，不是节点弦推出的。

节点弦的对应是【构造】：整数频率的复谱权在 $s=\sigma+i\omega$ 下给

$$
F_i^{-s}=\prod_p(p^{-s})^{k_p(i)},
\qquad
e^{-i\omega\ln F_i}=\prod_p e^{-i\omega k_p(i)\ln p};
$$

同一 $\omega$ 作用于全图即“全局同步”的乘法写法，$\sigma$ 给幅值包络。若把 $\zeta$ 的非平凡零点 $\rho=\beta+i\gamma$ 读作全局共振点，则 $\omega=\gamma$ 对应振荡频率、$\sigma=\beta$ 对应包络指数；这一步是读法／构造，节点弦尚未从 $L_i$ 记账或共享核 $K(t)$ 推出零点集。本节的共享平均核 $K(t)$ 与 `06 超导/CQM_超导核心理论.md` §0.6 的质数形式记忆核 $K(t)=e^{-t/2}(\psi(e^t)-e^t)$ 不是同一对象；后者是超导态记忆核，二者是否存在结构性对应依赖 `06` 登记的 M1，本文不改其状态。

RH 与 GRH 的地位【外部假设】：RH 断言全部非平凡零点 $\beta=1/2$，等价于 $\psi(x)-x=O(x^{1/2}\log^2x)$（von Koch 1901）；GRH 是同一陈述对 Dirichlet $L(s,\chi)$ 的非平凡零点的推广；对 $\mathrm{GL}(n)$ $L$ 函数的进一步推广常称大黎曼猜想（Grand Riemann Hypothesis）。对模 $q$ 的算术级数，显式公式把 $\psi(x;q,a)$ 写成主项 $x/\varphi(q)$ 加各 Dirichlet 特征 $L(s,\chi)$ 的零点项；GRH 下所有 $\rho_\chi$ 都有 $\operatorname{Re}\rho_\chi=1/2$，对应的误差界为 $\psi(x;q,a)=x/\varphi(q)+O(x^{1/2}\log^2x)$（对 $q$ 的一致性范围另计）。节点弦只把“零点共线 $\leftrightarrow$ 全局同步振荡不散”作稳定性判据，不证明 RH／GRH；无条件版本由 Riemann–von Mangoldt 零点计数

$$
N(T)=\frac{T}{2\pi}\ln\frac{T}{2\pi e}+O(\ln T)
$$

控制振荡幅值。特征 $\chi$、导子 $q$、函数方程与各配对扇区的零点同切片表述均未引入（§8 第 29 条）。这条链对应 `00 第一性研究/01_差异动力学（统一相变链条）.md` §3.3–3.4 的“乘积结构 → Zeta → 显式公式 → 零点谱稳定”；该文已把 RH／GRH 定为外部假设，节点弦在此只作同一次序的算术侧落点，不改其状态。

**外部依据**（本节经典结果）：Riemann, *Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse*, Monatsber. Königl. Preuß. Akad. Wiss. Berlin (1859), 671–680；H. von Mangoldt, *Zu Riemann's Abhandlung „Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse“*, J. Reine Angew. Math. **114** (1895), 255–305；H. von Koch, *Sur la distribution des nombres premiers*, Acta Math. **24** (1901), 159–182, DOI: 10.1007/BF02403071；A. Weil, *Sur les formules explicites de la théorie des nombres premiers*, Comm. Sém. Math. Univ. Lund (1952), 252–265；H. Iwaniec, E. Kowalski, *Analytic Number Theory*, AMS Colloq. Publ. **53** (2004), Ch. 5（显式公式与 GRH 的标准表述）。

**三点对照**：

| 外部要素 | 节点弦的对应 |
| :--- | :--- |
| 代价最小 | 回边代价 $\ell=\min(C_t,L_i)$；定理 A/B 的同一偏序（§7.3） |
| 全局信息共享 | 共享核 $K(t)$ 与平均量守恒（定理 C） |
| 算术几何 | 配对-质数化的质数频率节点、$\zeta(s)$、显式公式零点项与 GRH 强化（构造／外部假设） |

### 7.5 L 的产收支张量化

**原则**：产 $L$、收 $I$、支 $O$ 不是三个孤立标量，而是同一张收支张量的不同缩并：交易是"源—汇"有序对（秩 2），层与内部标签是附加指标腿；收/支是列/行与 $\mathbf 1$ 的缩并，产出是源向量，剩余是缩并与源项的组合。

**收支张量（分层）**【定义】：层 $\tau$ 记的每笔交易 $e:i\to j$ 带权 $w_e$：前向边 $i\to j$ 记 $w=C_j$ 于层 $\tau_j$，回边 $i\to t$ 记 $w=\ell_{i\to t}$ 于层 $\tau_i$；同一权同时给主动边分配比 $r_e=w_e/B_i$（$B_i=L_i+I_i$，§5–§6）。定义

$$
T^{(\tau)}_{ij}:=\sum_{e:\,i\to j,\ \tau(e)=\tau}w_e\quad(i\ne j),\qquad T^{(\tau)}_{ii}:=m_i^{(\tau)},\qquad T^{(\tau)}\in\mathbb R^V\otimes\mathbb R^V .
$$

行指标 $i$ 为付出方、列指标 $j$ 为获得方（两类指标不同）。产出为节点向量 $L^{(\tau)}\in\mathbb R^V$。记 $\mathbf 1\in\mathbb R^V$ 为全 1 向量，$\mathrm{diag}\,T^{(\tau)}$ 为对角向量。

**账目即缩并**【恒等】：

$$
O^{(\tau)}=T^{(\tau)}\mathbf 1-\mathrm{diag}\,T^{(\tau)},\qquad
I^{(\tau)}=\mathbf 1^\top T^{(\tau)}-\mathrm{diag}\,T^{(\tau)},\qquad
m^{(\tau)}=\mathrm{diag}\,T^{(\tau)},
$$

$$
\boxed{\ R^{(\tau)}=L^{(\tau)}+\mathbf 1^\top T^{(\tau)}-T^{(\tau)}\mathbf 1-\mathrm{diag}\,T^{(\tau)}\ },\qquad R=\sum_\tau R^{(\tau)},\qquad \sum_iR_i=\sum_i(L_i-m_i).
$$

逐分量即 $R_i^{(\tau)}=L_i^{(\tau)}+\sum_jT^{(\tau)}_{ji}-\sum_jT^{(\tau)}_{ij}-m_i^{(\tau)}$，与 §5 的逐层定义一致。毛周转（收＋持＝支＋持的总尺度）：

$$
\mathbf 1^\top T^{(\tau)}\mathbf 1=\sum_i\big(O_i^{(\tau)}+m_i^{(\tau)}\big)=\sum_i\big(I_i^{(\tau)}+m_i^{(\tau)}\big).
$$

**对称—反对称分解（毛往来与净流）**【定义】：

$$
S^{(\tau)}:=T^{(\tau)}+T^{(\tau)\top},\qquad J^{(\tau)}:=T^{(\tau)\top}-T^{(\tau)},\qquad T^{(\tau)}=\frac12\big(S^{(\tau)}-J^{(\tau)}\big),
$$

$S$ 对称：$S^{(\tau)}_{ii}=2m_i^{(\tau)}$，$S^{(\tau)}_{ij}=T^{(\tau)}_{ij}+T^{(\tau)}_{ji}$ 是 $i,j$ 间双向毛流量和；$J$ 反对称：$J_{ij}=T_{ji}-T_{ij}$，源侧负、汇侧正。于是

$$
\sum_bJ^{(\tau)}_{ib}=I_i^{(\tau)}-O_i^{(\tau)},\qquad R_i^{(\tau)}=L_i^{(\tau)}-m_i^{(\tau)}+\sum_bJ^{(\tau)}_{ib}.
$$

$S_{ij}\ge\lvert J_{ij}\rvert$，等号当且仅当该节点对之间只有单向边；只用 $J$ 会把互逆的两笔流量相消。耦合矩阵取毛往来：$G_{ab}:=S_{ab}$（$a\ne b$）、$G_{aa}=0$，即 $G_{ab}=T_{ab}+T_{ba}$；度 $d_a=\sum_bG_{ab}$，图拉普拉斯 $L_{\rm gr}=\mathrm{diag}(d)-G$ 对称半正定。

**闭合：平衡收支张量**【构造】：产出 $L$ 与剩余 $R$ 不是节点间边。补储层顶点 $\star$，$\hat V=V\cup\{\star\}$，定义 $\hat V\times\hat V$ 非负矩阵

$$
B^{(\tau)}_{ij}=T^{(\tau)}_{ij}\ (i\ne j\in V),\quad B^{(\tau)}_{ii}=0,\qquad
B^{(\tau)}_{\star i}=L_i^{(\tau)}+\big(-R_i^{(\tau)}\big)_+,\qquad
B^{(\tau)}_{i\star}=m_i^{(\tau)}+\big(R_i^{(\tau)}\big)_+ .
$$

则每个顶点收支平衡：

$$
\sum_{b\in\hat V}B^{(\tau)}_{ab}=\sum_{b\in\hat V}B^{(\tau)}_{ba}\qquad(\forall a\in\hat V).
$$

节点 $i$：出 $(m_i+(R_i)_+)+O_i$，入 $(L_i+(-R_i)_+)+I_i$，由 $R_i=L_i+I_i-O_i-m_i$ 相等；储层：入 $\sum_i(m_i+(R_i)_+)$，出 $\sum_i(L_i+(-R_i)_+)$，由 $\sum_iR_i=\sum_i(L_i-m_i)$ 相等。块读法：$B_{\star V}$ 承载产与赤字补入，$B_{VV}$ 承载节点间收/支毛额，$B_{V\star}$ 承载持与结余回流；产、持、收、支、余同属一张量，守恒就是平衡张量的行和等于列和。对称部分 $(B+B^\top)/2$ 的行和等于吞吐量 $q_a=\sum_bB_{ab}$，反对称部分 $(B-B^\top)/2$ 的行和为零（无散净流）。

**分层与 N 腿扩展**【构造】：分层收支张量记 $\mathsf T_{ij}^{\ \ \tau}$（源、汇、层三指标）。每笔交易 $e$ 看成带若干指标腿：第 1 腿源节点、第 2 腿汇节点、第 3 腿层、第 $r\ge4$ 腿内部标签（通道、方向、分量）。统一写法

$$
\mathcal T_{a_1\cdots a_N}=\sum_e w_e\prod_{r=1}^{N}u^{(r)}_{a_r}(e),
$$

$u^{(r)}(e)$ 是交易 $e$ 在第 $r$ 腿的标签向量。缩并规则：汇腿缩 $\mathbf 1$ 减对角＝支出；源腿缩 $\mathbf 1$ 减对角＝收入；节点双腿同缩＝毛周转；层腿缩 $\mathbf 1_\tau$＝历史总账（$R=\sum_\tau R^{(\tau)}$）。$N=2$ 是层合并的 $T=\sum_\tau T^{(\tau)}$，$N=3$ 为 $\mathsf T_{ij}^{\ \ \tau}$。内部腿例：通道腿 $c\in\{\text{产、持、收、支、余}\}$ 把三通道账并成一个高阶阵列（五通道零和结构与配对几何见 §7.6）；配对腿 $a,b\in\{1,\dots,5\}$ 把对称部分嵌入 $4\times4$ 张量 $\Theta$。

**概率侧**：$T^{(\tau)}$ 在已实现层是 $\mathcal F_t$-可测的确定值，写入后不被未来改写；未实现层取条件期望 $\mathbb E[T^{(\tau)}\mid\mathcal F_t]$。线性恒等式（$J,S$ 与 $R$ 的关系、$\sum_iR_i=\sum_i(L_i-m_i)$）逐路径成立，故对条件期望仍成立；闭合块 $B$ 含 $(R_i)_\pm$ 非线性项，逐路径平衡但取期望不必平衡，概率侧以 $T$（或正负部分列）为准。

**与能动张量的衔接**：对称部分 $S$（或 $B$ 的对称部分）给出耦合／应力入口，反对称部分 $J$ 给出无散净流，对角与源项给出能量入口；节点对层面可写 $\Xi_{ab}=G_{ab}+\delta_{ab}E_a$（$E_a=D_a$ 或 $R_a$）；通道层的 $4\times4$ 张量 $\Theta$ 见 §7.6，两者载体的焊接未给。

### 7.6 五通道配对几何：正四单纯形、A4 与 $C_4$

**五通道零和流**【恒等】：由 §5 定义，$R_i=L_i+I_i-O_i-m_i$，即

$$
L_i+I_i=O_i+m_i+R_i .
$$

完整账单按 **产、持、收、支、余** 排列：产 $L$（原谱产出）、持 $m$（自我维持）、收 $I$（外部流入）、支 $O$（对外支付）、余 $R$（留存）。五通道各带标准基向量 $e_{\rm 产},e_{\rm 持},e_{\rm 收},e_{\rm 支},e_{\rm 余}$（$\mathbb R^5$ 标准基）：产、持、余为单位向量（无方向），只取标量分量；收、支为有向向量，支为流出、收为流入，净流 $I_i-O_i$ 沿 $e_{\rm 收}-e_{\rm 支}$。节点记账流量是五通道零和向量

$$
x_i=L_i\,e_{\rm 产}-m_i\,e_{\rm 持}+I_i\,e_{\rm 收}-O_i\,e_{\rm 支}-R_i\,e_{\rm 余}
=(L_i,\,-m_i,\,I_i,\,-O_i,\,-R_i)\in H:=\Big\{x\in\mathbb R^5:\ \sum_{a=1}^{5}x_a=0\Big\}\cong\mathbb R^4 .
$$

余额关系是一条线性约束，故 $\dim H=5-1=4$。这里的 $5$ 是账户通道数，与节点数 $V$ 无关；$V$ 不由本节固定。

**与 4+1 分解的接口**【构造】：五通道零和空间 $H$ 按 产、持、收、支、余 排列时，活性四维坐标取 $(产,-持,收,-支)$，余量由零和约束读出；历史—积累—剩余总量及多步路径进入增广状态中的记忆核／历史场扇区。$N$ 阶活性张量与 $4\times4$ 矩阵对应见《节点弦模型逐案试验》§0.4 与《节点弦张量矩阵方案与算术张量几何分析》§2.6；此处只给接口，4+1 约化机制与张量—能动张量焊接仍未闭合（§8）。

**配对＝两通道间的转移**【定义】：一份流量记作从通道 $b$ 到通道 $a$ 的转移，记向量 $t(e_a-e_b)$。无序对 $\{a,b\}\subset\{1,\dots,5\}$ 给出方向向量

$$
\alpha_{ab}=e_a-e_b\in H,\qquad a<b,\qquad \alpha_{ba}=-\alpha_{ab},\qquad \#\{\alpha_{ab}\}=\binom52=10 ,
$$

即 A4 的 10 个正根（连同 $-\alpha_{ab}$ 共 20 个根）。记账定义未在通道对之间设排斥，故配对势取全部十对。这是差异动力学 ⑥ 配对在记账层的实现：原子化后的基本事件只涉及两个通道（如产→持、收→支），通道两两配对。

**正四单纯形**【恒等】：在 $H$ 的欧氏内积下令 $v_a=e_a-\frac15\mathbf 1$，则

$$
v_a\cdot v_b=\delta_{ab}-\frac15,\qquad \lVert v_a\rVert^2=\frac45,\qquad \lVert v_a-v_b\rVert^2=2\quad(a\ne b).
$$

五个 $v_a$ 是 $\mathbb R^4\cong H$ 中正四单纯形（5-cell）的五个顶点，十条边为 $\alpha_{ab}=v_a-v_b$（边长 $\sqrt2$）；以五通道为顶点、十类配对为边是完全图 $K_5$（度 $4$，边数 $10$，圈秩 $6$）。

**正四单纯形的条件与更深结构**：
1. **正则性来自额外内积**。余额恒等式只给 $H$ 上的仿射 4-单纯形（重心坐标）；把它变成**正**四单纯形，用的是把五通道取为正交归一的 $e_a\cdot e_b=\delta_{ab}$ 这一等权内积。通道若异权（不同尺度或耦合），顶点仍在，但边长不再相等，只剩一般仿射单纯形。故“正”是等权假设，不是余额恒等式的推论。
2. **顶点是 $\mathbf 5$ 的权，不是根**。$v_a$ 两两内积为 $-1/5$、模长平方 $4/5$，正是 $SU(5)$ 基本表示 $\mathbf 5$ 的五个权的构型（根长平方归一为 $2$）；$\sum_a v_a=0$，任意两个权之差 $v_a-v_b=e_a-e_b$ 恰为根。四条单根取哪四条依赖通道次序（Dynkin 图的路径），十对配对只是十个正根方向，而非全部根系（全根系 $20$ 个根 $=\{\pm\alpha_{ab}\}$）；由 $10$ 个根的凸包得到的根多胞形与这个权单纯形是两个不同多胞形。
3. **格指数与中心**。根格 $Q$ 由单根张成，权格 $P$ 含五个权；$[P:Q]=\det C_4=5$，$P/Q\cong\mathbb Z_5$（$SU(5)$ 的中心）。行列式 $5$ 不是偶然数字，而是权格比根格多出的指数；正四单纯形的对称群 $S_5$（120 阶）与 A4 的 Weyl 群相同，$H$ 被根超平面分成 $120$ 个 Weyl 室（通道次序的置换）。
4. **地位**：以上是“五通道等权正交内积 + 两两配对”下的几何恒等式；为何配对势取全部十对、为何五通道等权，以及 $C_4$ 是否就是能动张量，仍不由本节给出（§8-20、21）。

**嘉当矩阵**【恒等】：按通道顺序 产、持、收、支、余，单根依次为 $\alpha_1=e_{\rm 产}-e_{\rm 持}$、$\alpha_2=e_{\rm 持}-e_{\rm 收}$、$\alpha_3=e_{\rm 收}-e_{\rm 支}$、$\alpha_4=e_{\rm 支}-e_{\rm 余}$，Gram 矩阵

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

**$4\times4$ 对称张量＝配对耦合**【恒等】：$H\cong\mathbb R^4$，$\dim\mathrm{Sym}^2H=4+6=10$。十类配对给十个秩-1 对称张量 $P_{ab}:=(e_a-e_b)\otimes(e_a-e_b)$（与 $a,b$ 次序无关），映射

$$
\Phi:\quad (w_{ab})\longmapsto \Theta=\sum_{a<b}w_{ab}\,(e_a-e_b)\otimes(e_a-e_b)\in\mathrm{Sym}^2H,
\qquad \Theta_{\mu\nu}=\sum_{a<b}w_{ab}\,\alpha_{ab,\mu}\alpha_{ab,\nu}.
$$

取基 $e_a-e_{\rm 余}$（$a\in\{产,持,收,支\}$）与分量序 $(11,22,33,44,12,13,14,23,24,34)$，系数矩阵行列式为 $1$，故 $\Phi:\mathbb R^{10}\to\mathrm{Sym}^2H$ 是线性同构：十类配对的耦合 $w_{ab}$ 与 $4\times4$ 对称张量的十个分量一一对应。$4=5-1$ 是余额约束的余维，$10=\binom52$ 是配对数，两者都由 §5 的五项余额恒等式给出。

**与节点层张量的区别**：$\Theta$ 的指标是通道（$4\times4$），与 §7.5 的节点对张量 $\Xi_{ab}=G_{ab}+\delta_{ab}E_a$（指标是节点，$V\times V$）是不同载体；$\Theta$ 作为能动张量的物理读法（量纲、守恒方程 $\nabla^\mu\Theta_{\mu\nu}=0$ 的记账对应、$w_{ab}$ 取值）与两者的焊接未给（§8）。

### 7.7 概率—历史分层

**基本立场**：链路处处有概率（$\rho_i$ 选目标、$F_{\rm fl}$ 涨落、是否成节），但增殖、连接、变化一旦发生就成为已实现路径、被确定下来，后续以该实现为条件。系统按"已实现—未实现"分层。

**分层**【定义】：$\mathcal F_t$ 为截至 $t$ 的全部已实现事件（节点出生、边建立、各次 $F_{\rm fl}$ 取值、各层记账）生成的 $\sigma$-代数，$\mathcal O_t\subset\mathcal F_t$ 为可观测部分。

- 已实现：$G_t$、$\beta_1(t)$、$T^{(\tau)}$、$J^{(\tau)}$、$R_i(t)$、$\pi_i(t)$ 是 $\mathcal F_t$-可测的确定值；未观测历史按 $P(\cdot\mid\mathcal O_t)$ 边缘化。
- 未实现：新节点的 $F_j$ 与 $F_{\rm fl}^{(j)}$、回边落点 $j\sim\rho_i$、成节与否是 $\mathcal F_t$-条件分布；$E[\cdot\mid\mathcal F_t]$ 为条件期望。

**三层读法**：

| 层 | 内容 | 例 |
| :--- | :--- | :--- |
| 结构性趋势 | 对所有实现路径成立的恒等式与序关系 | 代价序 $C_t\le C_i$；$\beta_1=E_{\rm back}$；$V_s$ 判据 $\mathcal E_i^\circ=\varnothing$；定理 A/B |
| 方程 | 逐层记账、流张量、平均化的闭式 | $R_i=(L_i-m_i)+\sum_bJ_{ib}$；$\sum_iR_i=\sum_i(L_i-m_i)$；$\pi_i=R_i/D_i$；$\sum_iD_i\dot\pi_i=0$ |
| 概率 | 条件分布与条件期望 | $\rho_i$；$P(G_{t+\Delta}\mid\mathcal F_t)$；$E[\beta_1(t+\Delta)\mid\mathcal F_t]$ |

**历史不可改写**：$R_i(t)=\sum_{\tau\le t}R_i^{(\tau)}$ 是已实现层的积分，写入后不被未来改写，未来只新增层 $R_i^{(t+1)}$。实验只给一条实现路径；可检验的是对所有路径成立的条件恒等式与条件分布预测。


## 8 缺口

1. 算符层与读出层的接口：$[\hat L,\hat F]=ic$ 取强读还是弱读（精确强读要求连续无界谱，有限维需重标度且极限无界）；整数频率标签是读出层模标签、有限模有效谱还是弱读谱；$2\pi$ 频率约定（普通频率 $\nu$ 给 $k=2\pi\nu/c$、对易子标度 $c/(2\pi)$；角频率 $\omega=2\pi\nu$ 给 $k=\omega/c$、对易子标度 $c$）未定；读出中心 $\bar L=c/\bar F$ 的宽度与 $\Delta L\,\Delta F\ge c/2$ 的相容条件（宽谱下界）；归一化常数 $c$ 的精确性。
2. 规定三：整数频率标签与增殖的相容性；复合频率对应乘法的严格性；质数频率标签节点普遍出现与增殖的相容性。
3. 整数频率 $F_{\rm fl}^{(i)}$ 与 $F_i$ 的来源与分布；$f_0$ 的数值；$F_j=f_0$ 边界是否成节。
4. 根的涨落 $F_{\rm fl}^{(\rm root)}$ 分布未给；$F_{\rm root}=1$ 使 $C_{\rm root}=c$ 为最大代价，$\mathcal E_i$ 含根当且仅当 $F_i=1$，故根入环须由 $F_i=1$ 的节点足额互接或按封顶回边读，这与“根不设例外”的兼容性未定；后节点 $F_j=k\in\mathbb Z_{>0}$ 的分布未给。
5. 生成树前提是否必然；同一节点被多个前节点出芽时 $E_{\rm fwd}$ 与 $\beta_1$ 计数如何改写；被回节点能否多次出芽。
6. 增殖阈值 $K_i=\max(\lceil c/R_i^{(-)}\rceil,f_0,\kappa_{\rm conn})$：$\kappa_{\rm conn}$ 取 $1$（$k\ge F_t$）还是 $2$（$k>F_t$）未定；取不欠账口径，若允许欠账，欠账上限、清偿期限与违约处理未给。无论哪种口径，$R_i^{(-)}$ 与逐层收支、自持额、收入流、失败层扣自持的联立演化仍待求；失败层与成功层的支付顺序、失败支概率 $\varphi_i$ 的分布未给；失败同层不得重抽、失败占层的层—时间对应未形式化。
7. $q(j\mid L)$ 的条件形状；多条回边是否独立同分布于 $\rho_i$；$p_L$ 与 $q$ 的关系。
8. 历史层 $\tau$ 与概率时间 $t$ 的映射；层上记账规则的唯一性。
9. 平均化的核与权重：$\pi_i\to\bar\pi$ 的动力学；$m_i$ 的动力学未给。
10. $\epsilon=\kappa\beta_1$ 与 $\epsilon_i^{\rm eco}=\kappa'(\bar\pi-\pi_i)_+$ 是否可加；$\kappa,\kappa'$ 的数值；$\epsilon$ 是否依赖节点或环长（$\ell_i$）；$\beta_1$ 读实现值还是期望。
11. ④ 的全图速率判据；$g_X<0$ 在 $\pi$ 侧的闭式。
12. 共享核定理 C 的适用范围：成员集或 $D_i$ 变化时的修正项；$K(t)$ 的形状与 $\lambda$ 的数值。
13. 一般图的和乐：乘积和乐 $\Omega_C=\prod_{e\in C}r_e$ 与 $\beta_1$、$\epsilon$ 的定量关系；一般图的和乐界；$C$ 定价下 $\Omega_C\gtrless1$ 的判据；复 $s$ 下复数和乐的相位读法与实反馈耦合。
14. 定理 A/B 的一般化：封顶（$C_t>L_i$）、多回边、回边落回前节点时的代价单调性。
15. 代价量 $\ell$ 与算术张量几何中"代价"（price）是否同一量；由此引出的“因果序—代价几何化—零点边界—根系／单形”链路与差异动力学是否同路、缺哪些桥接条件，见《节点弦张量矩阵方案与算术张量几何分析》§6。
16. 算术链：原子化与素因子分解 $F_v=\prod_p p^{k_p(v)}$ 的对应；十类通道配对（§7.6）的质数频率节点与配对势；配对-质数化使质数频率节点普遍出现的机制；局域因子 $(1-p^{-s})^{-1}$ 到 $\zeta(s)$、$P(s)$ 的提升与 $L_i$ 记账的耦合；显式公式零点项与 $L_i$ 记账的耦合；RH／GRH 稳定形式的节点弦表述。
17. 张量化：内部标签 $u^{(r)}$ 的物理语义与 $N$ 上限；$\mathcal T$ 的演化方程；储层块 $B_{\star V},B_{V\star}$ 的观测读法（产与赤补、自持与结余同弧，分解不唯一）；$B$ 含 $(R_i)_\pm$ 非线性，条件期望不保平衡的修正。
18. 收支张量的跨层合并：$T=\sum_\tau T^{(\tau)}$ 后 $S,J$ 逐层与合并读法的关系；同一对节点在不同层的相反方向边；$G$ 的合并规则。
19. 配对耦合 $\Theta=\sum_{a<b}w_{ab}(e_a-e_b)\otimes(e_a-e_b)$ 的量纲与守恒方程；$w_{ab}$ 取毛往来、层合并毛额还是净流；与节点对张量 $\Xi_{ab}=G_{ab}+\delta_{ab}E_a$ 的焊接。
20. 五通道的动力学地位：余额恒等式 $L+I=O+m+R$ 给出五项（按 产、持、收、支、余 排列）；原子化—配对相变是否必然归约到这五通道（而非其他分解）；配对势取全部 $\binom52$ 对（无排斥）的动力学依据；正四单纯形所需“五通道等权正交”内积条件的来源；五通道配对与节点数 $V$、回边数 $E_{\rm back}$ 无固定对应。
21. $SU(5)$ 的规范场读法未给（现只到秩 4 根系 A4）；Weyl 群 $S_5$ 与通道置换的对应；10 正根分 4 单根＋6 复合根、$\Lambda^2\mathbb C^5\cong\mathbf{10}$ 与十类配对的对应只到线性同构层；守恒方程在记账中的形式。
22. 概率：路径测度 $P$ 的形式；$F_{\rm fl}^{(i)}$、$F_j$、$\rho_i$、三支概率 $(a_i,\varphi_i,b_i)$、成节的联合／条件分布；$K_i$ 随 $R_i^{(-)}$ 演化使三支概率状态依赖；是否独立或泊松；可观测方案 $\mathcal O_t$。
23. ⑤ 相变的形式 $F_{\rm sys}$ 未给。
24. 频率与复参数：所有频率均为正整数；复谱权 $W_n(s)=c n^{-s}=c n^{-\sigma}e^{-i\omega\ln n}$ 对每个整数频率都有定义，$s=1$ 给实产出／代价。$s=\sigma+i\omega$ 的相位 $e^{-i\omega\ln n}$ 如何进入实利润率、观测与逆 Mellin 变换未给；正整数频率谱与 $s$ 的谱测度对应、$s=1$ 实切片的唯一性未定；配对-质数化使质数频率节点 $F_v=p$ 普遍出现的机制未证。
25. 产出分配比 $r_{ij}=w_{ij}/B_i$ 与支付额 $w_{ij}$、可分配额 $B_i$、自持 $m_i$ 的校准未闭合：$r_{ij}$ 不自动等于频率谱权 $p^{-s}$；$R_i<0$ 时 $R_i/B_i$ 为负，是否单列赤字渠道或改用 $D_i$ 归一未定；$Y_j=Y_ir_{ij}$ 联立给出 $w_{ij}=D_iY_j$，对每条主动边同时成立的条件未给。
26. 简单有向环的环流已由 §6 以每节点为源的线性恒等式给出（每节点恰有一条入边、只看环本身）；未定的是：环外往来、分支或多环重叠时源项 $L_k$ 的归属（同一节点同属多环时是否重复计入各环）与一般图的收敛条件；上一轮剩余 $R_i$ 进入下一轮源项的回流规则未给；复 $s$ 下复数和乐与源项相位的耦合未给。
27. 桥接量 $m_i^{\rm bridge}$ 的可行区间 $0\le m_i^{\rm bridge}\le C_i$ 是否对全部节点成立未给；不成立时缺陷 $Z_i=Y_iF_i^s/\eta$ 趋向 $1$ 的反馈动力学与稳定性未给；$m_i$ 随桥接变化导致 $D_i$ 改变时，共享核定理 C 的守恒式 $\sum_iD_i\dot\pi_i=0$ 的修正项未给；复 $s$ 与实利润率的兼容性未定。
28. 配对-质数化到 Euler 乘积的条件未闭合：配对-质数化使质数频率节点 $F_v=p$ 普遍出现的机制未给；质数频率节点是否覆盖所有质数、复合频率 $p^k$ 与 $\prod p^{k_p}$ 的承载、质数无穷性与密度条件（Euclid／PNT 型）未证；Goldbach 加性配对（$2n=p+q$）与乘性 Euler 局域因子分开后，回边素数对与通道配对的对应未给；权重是否纯粹为 $p^{-s}$（无额外节点权重）、复合频率乘法是否自由未保证；$\zeta(s)$ 的解析延拓、函数方程及 Zeta 提升与 $L_i$ 记账的耦合均未给；显式公式零点项与节点弦全局同步振荡的严格对应见第 29 条。
29. 显式公式与全局同步振荡：$-\zeta'/\zeta$ 的对数导数与 $\psi(x)$ 零点展开到节点弦 $L_i$ 记账的严格对应未给；整数频率谱权的 $\omega$ 与零点虚部 $\gamma$、$\sigma$ 与零点实部 $\beta$ 的映射未给；§7.4 的共享平均核 $K(t)$ 与 `06` 的质数形式记忆核 $K(t)=e^{-t/2}(\psi(e^t)-e^t)$ 是否存在结构性对应未证（`06` 已登记依赖 M1）；RH 的平方根误差判据与节点弦稳定性判据的等价性未给；GRH 所需的特征 $\chi$、导子 $q$、函数方程与各配对扇区的零点同切片表述未给。
30. L 的模波长原谱 $\operatorname{Spec}_0(L)=\{\lambda(n)=c/n:n\in\mathbb Z_{>0}\}$ 只是读出层谱集（§1、§3）：其最大元 $c$、聚点 $0$ 与 $\hat L_e$ 连续谱／谱测度的严格关系未给；倒正整数谱是否应按节点或边的多重性加权成谱测度、如何与 $\Delta L\,\Delta F\ge c/2$ 的宽度下界相容未定；$L_i$ 的点质量产出分布只是生产支单点读数，不能当作 $\hat L_e$ 的本征谱。

## 9 不能推出什么（总）

- 数值：$c$、$f_0$、$\kappa_{\rm conn}$、各节点 $F_{\rm fl}^{(i)}$ 与 $F_i$ 的分布、$\rho_i$、$m_i^{(n)}$ 及 $L_{\rm root}$ 的分布、$\eta$、$\kappa$、$\kappa'$、$K(t)$、$\lambda$ 均未给。
- $[\hat L,\hat F]=ic$ 的强读与弱读；$LF=c$ 只作 $s=1$ 读出／模波长，不能作为精确算符关系或同一态上的同时本征值；宽度关系与 $2\pi$ 约定未定。
- 差异沿链传播的机制：$Y_i=1+\pi_i$ 与频率谱势 $\eta F_i^{-s}$ 的桥接可行性、$w_{ij}=D_iY_j$ 的逐边校准、边传递因子与 $p^{-s}$ 的校准、链上 $L$（$=C$）与 $k$ 的递推未给；生成树前提的必然性。
- 配对-质数化的次序：$L_i=c/F_i=C_i$ 是 $s=1$ 的原谱实读数、不是算符本征值，不需要另一层；配对-质数化使质数频率标签节点 $F_v=p$ 普遍出现的机制未证；复参数 $s$ 的谱地位与 $s=1$ 实切片的唯一性未定。
- $q$、$\rho_i$ 的形式；$m_i$ 的动力学；$\bar\pi$ 是否必然下降（只给 $m_i\uparrow\Rightarrow\bar\pi\downarrow$）。
- 一般图的和乐符号；定理 A/B 在封顶、多回边下的单调性。
- ⑤ 相变形式 $F_{\rm sys}$；原子化—配对相变是否必然归约到五通道（§7.6）；十类配对无排斥的动力学依据；$SU(5)$ 的规范场读法；$\Theta_{\mu\nu}$ 的量纲与守恒方程、与 $\Xi_{ab}$ 的焊接。
- 收支张量的演化方程；储层块 $B_{\star V}$、$B_{V\star}$ 的分解（产／赤补、自持／结余不唯一）；条件期望不保平衡的修正。
- $N$ 腿张量内部标签语义与演化方程；路径测度 $P$ 与可观测方案；失败支（$k<K_i$）的写入映射 $\Phi^{\rm fail}_{i,k}$ 与三支概率的联合分布未形式化。
- 外部算术张量几何的任何定理对节点弦的适用性。
- 复谱参数 $s$ 的相位读数与实利润率兼容性、$r_{ij}=w_{ij}/B_i$ 与 $p^{-s}$ 的校准、环外往来与多环重叠时的源项归属、剩余 $R_i$ 回流下一轮的规则、桥接 $m_i^{\rm bridge}$ 的可行性与 $Z_i$ 反馈、配对-质数化的质数频率节点普遍出现与覆盖、Euler 乘积到显式公式／解析延拓／函数方程／RH／GRH 稳定形式——均未闭合；这些构造不构成对 §8 其他缺口或既有恒等式的闭合。
- $\operatorname{Spec}_0(L)=\{c/n:n\in\mathbb Z_{>0}\}$ 只是读出层模波长谱集：不能推出 $\hat L_e$ 具有离散本征谱 $\{c/n\}$，也不能推出 L 的谱测度是点谱；倒正整数谱的权重、聚点 $0$ 的物理读法与宽度关系未定。
