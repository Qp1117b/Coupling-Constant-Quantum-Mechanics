# 节点弦及其差异动力学

节点弦以 $F$ 与 $L$ 分工：节点固有频率 $F$ 是存在论重量，管触发、涨落频率与成节；因果边长度 $L$ 是存在论代价，取**涨落产出**，管供给、收入、支出与剩余。节点的产出来自自己的涨落：$L_i=L_{\rm fl}^{(i)}=c/F_{\rm fl}^{(i)}$；涨落高出固有频率（$F_{\rm fl}^{(i)}>F_i$）时节点把握不住它，发生增殖，产出一个后节点；后节点的产出由其自己的涨落给出，$L_j=c/F_{\rm fl}^{(j)}$，前节点经前向边供给 $L_j$。固有频率对应的 $C_i=c/F_i=c\tau_i$ 是自维持代价；产出 $L_i<C_i$，自持缺口 $C_i-L_i$ 由收入补足。

记账以 $L$ 为向量：按历史层（因果深度，原初节点为 $\tau=0$）逐层记产出、自我维持、收入、支出，剩余 $R_i$ 是四者的历史总和；一份产出可流向三条通道——自我维持、收入（获得他人供给）、支出（主动供给他人）——不预设哪一条固定；原初节点不设例外。差异化对象取利润率 $\pi_i=R_i/D_i$。§7 把节点弦对到差异动力学（`00 第一性研究/01_差异动力学（统一相变链条）.md`）的 $X$–$N$–$S$–$F$ 四元组与五步链上，推至回边代价几何、全局共享核 $K(t)$、收支张量、五通道配对几何（正四单纯形与 $C_4$，§7.5–7.6）与概率—历史分层。

## 0 记号与边角色

| 记号 | 含义 |
| :--- | :--- |
| $F_i$ | 节点固有频率（存在论重量）；出生固定 |
| $F_{\rm fl}$ | 节点自己那次涨落的频率；触发条件 $F_{\rm fl}>F$ |
| $f_0$ | 成节阈值；$F_j\ge f_0$ 才成节 |
| $c$ | 归一化常数，$L_{\rm fl}F_{\rm fl}=c$（构造） |
| $\tau_i$ | 节点固有时；$\tau_i=1/F_i$ |
| $C_i$ | 自维持代价、连接代价（固有长度）；$C_i=c\tau_i=c/F_i$；$m_i\le C_i$ |
| $F_{\rm fl}^{(i)}$ | 节点 $i$ 自己那次涨落的频率；$F_{\rm fl}^{(i)}>F_i$ 时发生增殖 |
| $L_i$ | 节点产出（自己的涨落产出）；$L_i=L_{\rm fl}^{(i)}=c/F_{\rm fl}^{(i)}$ |
| $L_{\rm fl}$ | 本次涨落产出，$L_{\rm fl}=c/F_{\rm fl}$；归属发生涨落的节点 |
| $L_i^{(\tau)}$ | 第 $\tau$ 层的产出；历史向量 $\mathbf L_i=(L_i^{(\tau)})_\tau$ |
| $m_i^{(\tau)}$ | 第 $\tau$ 层的自我维持额；$m_i\le C_i$，$m_i=C_i$ 为足额自持，$m_i=L_i$ 为产出自持 |
| $I_i^{(\tau)}$ | 第 $\tau$ 层的收入（前向获得＋回边获得） |
| $O_i^{(\tau)}$ | 第 $\tau$ 层的支出（前向支付＋回边支付） |
| $R_i^{(\tau)}$ | 第 $\tau$ 层剩余；$R_i^{(\tau)}=L_i^{(\tau)}+I_i^{(\tau)}-O_i^{(\tau)}-m_i^{(\tau)}$ |
| $R_i$ | 剩余历史总和；$R_i=\sum_\tau R_i^{(\tau)}$ |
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
| $s$ | 成节但无出向回边的节点数；$\mathcal E_i=\varnothing$ |
| $\rho_i$、$q(j\mid L_i)$ | 回边落点分布与条件形状；支撑为 $\mathcal E_i$ |
| $\ell_i$ | 节点 $i$ 所在环的环长 |
| $p_L$ | 种群中 $L$ 的分布；只用于平均与统计 |
| $\epsilon$、$\epsilon_i^{\rm eco}$ | 结构消亡率、供需消亡率 |
| $\kappa$、$\kappa'$ | 系数 |
| $\psi_i$、$\sigma_i$ | 净流 $\psi_i=R_i-L_i$；节点源 $\sigma_i=\psi_i/D_i$ |
| $\Lambda_C$、$\Omega_C$ | 环 $C$ 的加性和乐与和乐；$\Omega_C=e^{\Lambda_C}$ |
| $K(t)$、$\lambda$ | 全局共享记忆核（$\int_0^\infty K=1$）与平均化率 |
| $T^{(\tau)}_{ij}$ | 收支张量（层 $\tau$）：毛额 $i\to j$（$i\ne j$），对角 $T^{(\tau)}_{ii}=m_i^{(\tau)}$ |
| $S^{(\tau)}_{ab}$ | 往来张量（对称）；$S^{(\tau)}=T^{(\tau)}+T^{(\tau)\top}$，$S^{(\tau)}_{ii}=2m_i^{(\tau)}$ |
| $J^{(\tau)}_{ab}$ | 净流张量（反对称）；$J^{(\tau)}=T^{(\tau)\top}-T^{(\tau)}$，边 $a\to b$ 权 $w$：$J^{(\tau)}_{ab}=-w$，$J^{(\tau)}_{ba}=+w$ |
| $G_{ab}$ | 耦合矩阵；$G_{ab}=T_{ab}+T_{ba}$（$a\ne b$），$G_{aa}=0$；单向时 $=\lvert J_{ab}\rvert$ |
| $B^{(\tau)}_{ab}$、$\star$ | 闭合平衡收支张量（$\hat V=V\cup\{\star\}$）与储层顶点 |
| $\mathcal T_{a_1\cdots a_N}$ | $N$ 腿张量化；$u^{(r)}(e)$ 为交易 $e$ 在第 $r$ 腿的标签 |
| $H$、$e_a$ | 五通道零和流空间 $H=\{x\in\mathbb R^5:\sum_ax_a=0\}\cong\mathbb R^4$；通道按 产、持、支、收、余 排列（持＝自我维持 $m$）；$e_a$ 为 $\mathbb R^5$ 标准基：产、持、余对应单位向量（无方向），收、支对应有向向量（支为流出、收为流入，净流沿 $e_收-e_支$） |
| $\alpha_{ab}$、$\alpha_r$ | 配对向量／正根 $e_a-e_b\in H$（10 个）与单根（4 个） |
| $P_{ab}$、$\Theta_{\mu\nu}$ | 配对张量 $(e_a-e_b)^{\otimes2}$；$\Theta=\sum_{a<b}w_{ab}P_{ab}\in\mathrm{Sym}^2H$（$4\times4$ 对称）；十分量 $\leftrightarrow$ 十类配对，见 §7.6 |
| $C_4$ | A4 嘉当矩阵（$4\times4$）；$C_4=(\alpha_r\cdot\alpha_s)=2I-A_{A_4}$，$\det C_4=5$ |
| $\Xi_{ab}$ | 节点对张量入口；$\Xi_{ab}=G_{ab}+\delta_{ab}E_a$（$V\times V$，与 $\Theta$ 不同载体） |
| $\mathcal F_t$、$\mathcal O_t$ | 已实现事件 $\sigma$-代数与可观测部分 |
| $(x)_+$、$\mathbf 1_{\{\cdot\}}$ | 正部 $\max(x,0)$ 与示性函数 |
| $m(v)$ | 节点的正整数标记 |

**边角色**

- 主动边：节点发出、相对该节点为付出（记负）的边；含前向边与回边。
- 前向边：前节点 $i$ 到后节点 $j$，支付后节点的连接代价 $C_j$；每个后节点恰一条（生成树前提）。
- 回边：节点 $i$ 到被回节点 $t$，支付被回节点的连接代价 $C_t$，实际额为 $\ell_{i\to t}=\min(C_t,L_i)$；除 $\mathcal E_i=\varnothing$ 者外每个节点至少一条，含原初节点，可多条、不设上限。
- 被动边：节点接收、相对该节点为获得（记正）的边；含前向获得与回边获得。
- 剩余（F）：涨落高出固有频率的部分 $F_{\rm fl}-F$，是节点把握不住的那部分频率。
- 产出（L）：涨落产出 $L_i=L_{\rm fl}^{(i)}=c/F_{\rm fl}^{(i)}$，是节点的全部产出，也是它的支付能力。
- 三条去向：自我维持 $m_i\le C_i$、收入 $I_i$、支出 $O_i$（按被支付方的 $C$ 计）；产出与收入共同承担自维持与支付。
- 余额与剩余：$L_{{\rm net},i}=L_i-A_i$ 是单层留存读数；$R_i=\sum_\tau R_i^{(\tau)}$ 是历史总和。
- 利润率：$\pi_i=R_i/D_i$，$D_i=m_i+O_i$ 为总付出。

**分层刻度**：$\tau_i=1/F_i$（固有时）、$C_i=c\tau_i$（自维持代价与连接代价）、$F_{\rm fl}^{(i)}$（自身涨落频率）、$L_i=c/F_{\rm fl}^{(i)}$（产出）；$C_i$ 是自我维持额的上限。

**生成树前提**（计数用）【构造】：每个非根节点恰有一条入向前向边，前向边构成以原初节点为根的生成树；$E_{\rm fwd}=V-1$，全图连通。

## 1 节点弦的定义

**定义**【构造】：节点弦是

$$
\mathfrak{s}=(v,e;\hat L_e,\hat F_v),
$$

由节点 $v$、因果边 $e$、因果边长度算符 $\hat L_e$（存在论代价算符）、再生产频率算符 $\hat F_v$（存在论重量算符）构成。$\hat L_e$ 的模是边长度，符号只在供需读法中出现：相对节点为正即获得、为负即付出。同一算符按所用频率读出两种长度：按固有频率读出连接代价 $C_i=c/F_i$（也是自维持代价），按涨落频率读出产出 $L_i=c/F_{\rm fl}^{(i)}$（也是支付能力）。$\hat F_v$ 是节点的再生产频率，也是它此刻能把握的频率上限；对应固有时 $\tau=1/F$。

**规定一**【构造】：

$$
[\hat L_e,\hat F_v]=ic,\qquad
\Delta L_e\cdot\Delta F_v\ge\frac{c}{2}.
$$

第二式是第一式的 Robertson 形式（$\Delta A\,\Delta B\ge\frac12\lvert\langle[A,B]\rangle\rvert$），不是独立假设。

**有限维实现**【构造】：取 $M$ 维钟-移位对 $\hat L_M=C=\mathrm{diag}(1,\omega,\dots,\omega^{M-1})$、$\hat F_M=S$（循环移位），$\omega=e^{2\pi i/M}$，则 $CS=\omega SC$，$[C,S]=(\omega-1)SC$，$\lVert[C,S]\rVert=\lvert\omega-1\rvert=2\sin(\pi/M)\to0$。有限维对易子不自动回到 $ic$；须重标度 $\hat L_M=\frac{c}{2\sin(\pi/M)}C$ 才有 $\lVert[\hat L_M,\hat F_M]\rVert=c$，此时谱间距同步放大、极限算符无界。精确的 $ic$ 只能是无穷维实现或弱读（§8）。

**规定二**【构造】：$\hat F_v$ 生成 $\hat L_e$ 的平移。由 $[\hat L,\hat F]=ic$ 得 $[\hat F,\hat L]=-ic$，故

$$
e^{i\theta\hat F}\hat L\,e^{-i\theta\hat F}=\hat L+i\theta[\hat F,\hat L]=\hat L+\theta c .
$$

节点不是先有固定位置再连边，而是先给频率、频率再生成其因果长度：节点以固有频率生成的长度 $C_i=c/F_i$ 是它的连接代价，以涨落频率生成的长度 $L_i=c/F_{\rm fl}^{(i)}$ 是它的产出与支付能力。

**规定三**【构造】：节点可带正整数标记 $m(v)$，复合对应乘法；质数标记生成不可约因果结构。

**拓扑形态**：单节点加单边为开弦型；单节点加自环（$V=1$、$E_{\rm back}=1$、$\beta_1=1$）为闭弦型骨架。

## 2 增殖：涨落与产出

**触发**【构造】：节点自己的涨落频率超过固有频率时，节点把握不住这次涨落，发生增殖：

$$
F_{\rm fl}^{(i)}>F_i .
$$

高出部分 $F_{\rm fl}^{(i)}-F_i$ 是节点把握不住的频率，增殖就在这一部分上发生，产出一个后节点。

节点此刻的固有时是 $\tau=1/F$，自维持代价是 $C=c\tau=c/F$（不是产出）。

**产出**【构造】：涨落给出发生涨落的节点的产出：

$$
L_i=L_{\rm fl}^{(i)}=\frac{c}{F_{\rm fl}^{(i)}} .
$$

后节点 $j$ 的固有频率与涨落频率是它自己的量，触发条件为 $F_{\rm fl}^{(j)}>F_j$，产出为

$$
L_j=L_{\rm fl}^{(j)}=\frac{c}{F_{\rm fl}^{(j)}} ,
$$

前节点经前向边支付 $C_j$。成节条件是 $F_j\ge f_0$。

**产出与自维持代价的次序**【恒等】：由 $F_{\rm fl}^{(i)}>F_i$，

$$
L_i=\frac{c}{F_{\rm fl}^{(i)}}<C_i=\frac{c}{F_i},
$$

缺口为

$$
C_i-L_i=\frac{c\,(F_{\rm fl}^{(i)}-F_i)}{F_iF_{\rm fl}^{(i)}} .
$$

节点自己的产出不足以覆盖自维持代价，差额须由收入补足。

**自持不设门槛**【构造】：自我维持额以自维持代价为上界，$m_i\le C_i$；$m_i=C_i$ 为足额自持，$m_i=L_i$ 为产出自持。自持缺口由收入补足：非根节点的出生供给恰为 $C_i$，出生即足额自持；原初节点无出生供给，$m_{\rm root}$ 由自身产出与收入承担。节点的产出 $L_i$ 全部是支付能力。自持不阻止任何后续环节——触发仍由 $F_{\rm fl}^{(i)}>F_i$ 决定，回边仍按代价序 $C_t$ 选取，差异动力学接入（§7.1）照常。自持是记账上的可取状态，不是演化上的门槛条件。

**供给**【构造】：前节点把后节点的连接代价 $C_j$ 经前向边支付给后节点 $j$；前节点自己的 $m_i$ 由自己的产出与收入承担，不因支付而扣除。后节点经回边支付被回节点的连接代价 $C_t$，实际额 $\ell_{j\to t}=\min(C_t,L_j)$。前向边在前节点侧是主动边、在后节点侧是被动边；回边在后节点侧是主动边、在被回节点侧是被动边。原初节点同规则：无来源前向边，但同样支付、同样收取、同样承担 $m_{\rm root}$。

**L 余额**【恒等】：节点 $j$ 尚无后节点、只有一条回边回到前节点 $i$ 时，$A_j=\ell_{j\to i}$，

$$
L_{{\rm net},j}=L_j-A_j=L_j-\min(C_i,L_j)=(L_j-C_i)_+ .
$$

由 $L_j=c/F_{\rm fl}^{(j)}$ 与 $C_i=c/F_i$，余额为正（$L_j>C_i$）当且仅当

$$
F_{\rm fl}^{(j)}<F_i ,
$$

即后节点的涨落频率低于前节点的固有频率。再加上成节条件 $F_j\ge f_0$，余额为正的节点是产出长于前节点固有长度者。根无前节点，余额条件直接是 $L_j>C_{\rm root}$。

**前节点的互补余额**【恒等】：同一事件里前节点 $i$ 的前向支出为 $C_j$。单子情形下 $L_{{\rm net},i}=L_i-C_j-\sum_{t\in T(i)}\ell_{i\to t}$，$C_j>L_i$ 时为负，即后节点余额为正恰好对应前节点余额为负，缺口由前节点的历史剩余 $R_i$ 吸收（§5）。若 $F_{\rm fl}^{(j)}>F_i$，则 $L_j<C_i$，回边支付封顶在 $L_j$，后节点余额为零，前节点余额为正。

**链**【恒等】：单链情形，各节点产出由自己的涨落给出，

$$
L_k=\frac{c}{F_{\rm fl}^{(k)}},\qquad
L_{{\rm net},k+1}=(L_{k+1}-C_k)_+ .
$$

$L_{k+1}>C_k\iff F_{\rm fl}^{(k+1)}<F_k$：沿链的余额序由后节点涨落频率与前节点固有频率的比较给出。

**出芽**：增殖是出芽，不是对分：前节点保有 $F_i$ 与 $L_i$，不被消耗；后节点的 $F_j$、$F_{\rm fl}^{(j)}$、$L_j$ 由它自己的涨落给出，后节点也不是前节点的一半。

## 3 L 的产出读法与代价序

**L 的读法**【定义】：$L$ 是因果边长度、存在论代价；模是代价大小，符号相对节点取正为获得、负为付出。产地是涨落：$L_i=L_{\rm fl}^{(i)}=c/F_{\rm fl}^{(i)}$，是节点的全部产出与支付能力。$C_i=c/F_i$ 是自维持代价与连接代价，不是产出。$L$ 不是剩余、不是频率、不是固有时；固有时在 $\tau$，重量在 $F$，代价在 $L$。

**归一化只对层**：涨落层 $L_{\rm fl}F_{\rm fl}=c$；固有层 $C_iF_i=c$；没有 $L_iF_i=c$。

**代价序**【构造】：回边支付被回节点的连接代价 $C_t$，可接的目标须付得起：

$$
\mathcal E_i=\{t:C_t\le L_i\}\iff\{t:F_t\ge F_{\rm fl}^{(i)}\} .
$$

即回边只能接固有频率不低于自身涨落频率的目标。按 $C_t$ 升序排，$C_t<C_{t'}\iff F_t>F_{t'}$：连接代价更低的目标是固有频率更高的节点。前向边不受此约束，是唯一可上行的边。

**两种序**：产出序 $L_j<L_i\iff F_{\rm fl}^{(j)}>F_{\rm fl}^{(i)}$ 由涨落频率给出；连接代价序由固有频率给出。$L_j<L_i$ 与 $C_j<C_i$ 之间没有蕴含关系。

**回边支付额**【构造】：$\ell_{i\to t}=\min(C_t,L_i)$。付得起（$C_t\le L_i$）时封顶不生效，$\ell=C_t$；付不起时封顶在支付方的产出 $L_i$。

**eligible 集**：$\mathcal E_i=\{t:C_t\le L_i\}$；由 $C_i>L_i$ 得 $i\notin\mathcal E_i$。代价序给边界，不给选中边。

## 4 连接与闭环

**规则**【构造】：除 $\mathcal E_i=\varnothing$ 的节点（计入 $s$）外，每个节点（含原初节点）至少发一条回边，可多条、不设上限；回边允许与前向边平行（回到前节点）。图＝前向边＋回边。

**原初节点入环**【构造】：根同样发回边、同样收回边、同样承担 $m_{\rm root}$；根在环上当且仅当

$$
T({\rm root})\ne\varnothing\quad\text{且}\quad\exists k:\ {\rm root}\in T(k).
$$

根的唯一结构特征是没有来源前向边，不构成记账或闭环上的例外。若 $L_{\rm root}<C_{\min}$，则 $\mathcal E_{\rm root}=\varnothing$，根是 $s$ 节点、不发回边，但仍可被回边指向。

**计数**【恒等】：由生成树前提，$E_{\rm fwd}=V-1$；记回边总数 $E_{\rm back}=\sum_i\lvert T(i)\rvert$，则

$$
E=(V-1)+E_{\rm back},\qquad \beta_1=E-V+1=E_{\rm back}.
$$

回边数下界：

$$
E_{\rm back}\ge V-s,
$$

其中 $s$ 是无出向回边的节点数（$\mathcal E_i=\varnothing$），根同样计入。每条回边闭一个独立环；环秩等于回边数。

**落点**：回边的支撑是 $\mathcal E_i$；落点分布 $\rho_i$ 与条件形状 $q(j\mid L_i)$ 见 §5。

**首环**【构造】：第一个后节点 $j$ 只有根可接（若 ${\rm root}\in\mathcal E_j$，即 $C_{\rm root}\le L_j$），回边落点为根的概率为 1，成 2 环。$C_{\rm root}\le L_j$ 时回边足额支付 $C_{\rm root}$；$C_{\rm root}>L_j$ 时支付封顶在 $L_j$，根从该回边获得 $L_j$。$F_j<f_0$ 不成节。根只要 $\mathcal E_{\rm root}\ne\varnothing$ 也同样发回边。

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

全图剩余总和等于产出去除自我维持后的余额。产出自持（$m_i=L_i$）时全图剩余总和为零；$m_i<L_i$ 时为正，等于未用于自我维持的产出的总和；足额自持（$m_i=C_i$）时为 $-\sum_i(C_i-L_i)<0$，即全图自持缺口的总和。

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

产出自持（$m_i=L_i$）时 $\bar\pi=0$；$m_i<L_i$ 时 $\bar\pi>0$；$m_i>L_i$ 时 $\bar\pi<0$，足额自持（$m_i=C_i$）落在此段；$m_i$ 上升则 $\bar\pi$ 下降。

**平均化**【构造】：$\pi_i>\bar\pi$ 的节点吸引连接，$\pi_i<\bar\pi$ 的节点失去连接并消亡。不动点若存在则 $\pi_i\equiv\pi^*$，由 $\pi^*\sum_iD_i=\sum_iR_i$ 得 $\pi^*=\bar\pi$。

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

**传递结构**【构造】：$X$ 沿边传递，闭环和乐 $\Lambda_C=\sum_{i\in C}\lambda_i$、$\Omega_C=e^{\Lambda_C}$；闭环积为 1 等价于单值传递，非零和乐即拓扑缺陷。节点弦取 $X=\pi$，边 $i\to j$ 的对数增量取节点源

$$
\lambda_{ij}:=\sigma_i,\qquad \sigma_i:=\frac{\psi_i}{D_i}=\frac{R_i-L_i}{D_i}=\frac{I_i-O_i-m_i}{D_i},
$$

即每经过源点 $i$ 叠加其净往来源项。闭环和乐

$$
\Lambda_C=\sum_{i\in C}\sigma_i .
$$

$\sigma_i$ 是净往来（收入−支出）扣除自我维持后占总付出的份额；产出自持下 $\sigma_i=(I_i-O_i-L_i)/(L_i+O_i)$。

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

$\sigma_i=\psi_i/D_i$；环上收支逐边配对，$\sum_i(I_i-O_i)=0$。

**定理一（首环和乐）**【恒等】：$n=2$ 时

$$
\Lambda_2=\frac{C_1-C_2-L_1}{L_1+C_2}+\frac{C_2-C_1-L_2}{L_2+C_1},
$$

故

$$
\Omega_2=\exp\Lambda_2 ,
$$

和乐由 $C$ 与 $L$ 的比值定。在无涨落极限 $C_i=L_i$（$F_{\rm fl}^{(i)}=F_i$）下，$\Lambda_2=-\frac{L_2}{L_1+L_2}-\frac{L_1}{L_1+L_2}=-1$，$\Omega_2=e^{-1}$。

**定理二（$n\ge3$ 的和乐界）**【构造】：由 Cauchy–Schwarz

$$
-\Lambda_n=\sum_{i=1}^{n}\frac{\lvert\psi_i\rvert}{D_i}\ \ge\ \frac{\big(\sum_i\lvert\psi_i\rvert\big)^2}{\sum_i\lvert\psi_i\rvert D_i},
$$

一般 $C$ 下 $\psi_i$ 的符号不定，上式右端不给统一常数；在 $C_i=L_i$ 的极限下 $\psi_i$ 逐点同号，等号链回到 $\lvert\Lambda_n\rvert\ge1$ 与 $n=2$ 的取等。

**推论**：一般 $C$ 下 $\Omega_C$ 依赖 $C/L$ 的逐点比值，不存在与节点值无关的常数 $1-e^{-1}$；该常数只在 $C_i=L_i$ 的极限下出现。差异动力学反馈项

$$
\mathcal B^-(t)=-\sum_C\kappa(C)\int_0^tK(t-t')\big(1-\Omega_C(t')\big)\,dt'
$$

的符号随之由 $\Omega_C\gtrless1$ 判定，而不由固定常数给出。

**一般图**：有分支时 $\sigma_i$ 可正可负，$\Lambda_C$ 符号不定，无闭式界。

**平均化极限**：$\pi_i\to\bar\pi$ 时 $\sigma_i\to\bar\pi-L_i/D_i$，$\Lambda_C\to\sum_{i\in C}(\bar\pi-L_i/D_i)$；收敛条件未给（§8）。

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
| ① 差异化 | 节点各自涨落：$L_i=c/F_{\rm fl}^{(i)}$，$L_j\ne L_i$，利润率差 $\pi_i-\bar\pi$ | 构造 |
| ② 扩大化 | 增殖并入新节点；回边按代价选择（§7.3） | 构造 |
| ③ 平均化 | $\pi_i\to\bar\pi$（§5）与共享核 $K(t)$（§7.4） | 构造 |
| ④ 危机化 | $\bar\pi$ 随 $m_i$ 上升而下降（§5）；扩大失效（§7.2）；全图速率判据未给 | 部分 |
| ⑤ 相变 | 算术链四前提（§7.4）；形式 $F_{\rm sys}$ 未给 | 未给 |

$X=\pi$ 的依据：节点弦的记账给出剩余 $R_i$ 与总付出 $D_i$，利润率 $\pi_i=R_i/D_i$ 是剩余与付出之比，与 $F$ 不同物（$F$ 管触发与涨落，$\pi$ 管剩余分配）；差异动力学 §5.1 的社会实例取的正是利润率。节点弦的 $\pi_i$ 是纯记账定义。

### 7.2 增殖与扩大失效

**$s$ 节点判据**【恒等】：在代价序 $C_t\le L_i$ 下

$$
\mathcal E_i=\varnothing\iff L_i<\min_kC_k=:C_{\min},
$$

故 $s=\#\{i:L_i<C_{\min}\}$。

**环秩密度**【恒等】：由 $E_{\rm back}\ge V-s$ 与 $\beta_1=E_{\rm back}$，

$$
\frac{\beta_1}{V}\ge1-\frac{1+s}{V}.
$$

**单事件扩大判据**【构造】：一次增殖 $i\to j$ 使 $\beta_1$ 至少增 1 当且仅当 $j$ 有可接目标，即 $L_j\ge C_{\min}$，亦即

$$
F_{\rm fl}^{(j)}\le \frac{c}{C_{\min}} ;
$$

反之 $L_j<C_{\min}$ 时新节点为 $s$ 节点，$\beta_1$ 不增，扩大在该事件上失效。

**④ 的联合判据**：差异动力学 ④ 要求扩大失效且 $g_X<0$。节点弦的扩大失效由 $L_j<C_{\min}$ 判定；$g_X<0$ 的全图速率形式未给（§8）。这是单次事件判据，不是全图速率判据。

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
R_j=L_j+C_j-C_t-L_j=C_j-C_t,\qquad D_j=L_j+C_t,
$$

$$
\pi_j=\frac{C_j-C_t}{L_j+C_t}<\frac{C_j}{L_j}=\frac{F_{\rm fl}^{(j)}}{F_j},\qquad
\frac{\partial\pi_j}{\partial C_t}=-\frac{L_j+C_j}{(L_j+C_t)^2}<0 .
$$

付得起时 $C_t\le L_j<C_j$，故 $\pi_j>0$；利润率可大于 $1$，上界为涨落频率与固有频率之比。

被回节点 $t$ 收入增 $C_t$、$D_t$ 不变，$\pi_t^{\rm new}=\pi_t+C_t/D_t$。新节点与被回节点的利润率差异

$$
\pi_j-\pi_t^{\rm new}=\frac{C_j-C_t}{L_j+C_t}-\pi_t-\frac{C_t}{D_t},\qquad
\frac{\partial}{\partial C_t}=-\frac{L_j+C_j}{(L_j+C_t)^2}-\frac{1}{D_t}<0 .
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

**算术链四前提**：

| 步 | 节点弦的对应 | 状态 |
| :--- | :--- | :--- |
| ① 原子化 | 节点为因果原子，标记 $m(v)$ 不可再分，产出 $L_i$ 不细化 | 构造；对应规定三 |
| ② 配对质数化 | 通道两两配对 $\{a,b\}$（§7.6，十对）；回边 $i\to t$ 的标签为素数对 $(p_i,p_t)$ | 构造；通道配对计数 $\binom52=10$；回边素数对与通道配对的对应未给 |
| ③ Zeta 提升 | $P(s)=\sum_pp^{-s}=\sum_{k\ge1}\frac{\mu(k)}{k}\ln\zeta(ks)$（$\operatorname{Re}s>1$） | 经典恒等式；与记账的耦合未给 |
| ④ RH 稳定形式 | $P(s)$ 的奇点来自 $\zeta(ks)$：极点 $s=1/k$、零点 $s=\rho/k$；RH 等价于零点奇点全在 $\operatorname{Re}s=1/(2k)$ | 等价重述 |

**③ 的闭式**：由 $\ln\zeta(s)=\sum_{k\ge1}\frac1kP(ks)$，Möbius 反演得 $P(s)=\sum_{k\ge1}\frac{\mu(k)}{k}\ln\zeta(ks)$。原子节点取素数标记 $p_v$ 时 $Z_V(s)=\sum_vp_v^{-s}\to P(s)$。

**三点对照**：

| 外部要素 | 节点弦的对应 |
| :--- | :--- |
| 代价最小 | 回边代价 $\ell=\min(C_t,L_i)$；定理 A/B 的同一偏序（§7.3） |
| 全局信息共享 | 共享核 $K(t)$ 与平均量守恒（定理 C） |
| 算术几何 | 素数标记、$P(s)$ 与 RH 稳定形式（构造） |

### 7.5 L 的产收支张量化

**原则**：产 $L$、收 $I$、支 $O$ 不是三个孤立标量，而是同一张收支张量的不同缩并：交易是"源—汇"有序对（秩 2），层与内部标签是附加指标腿；收/支是列/行与 $\mathbf 1$ 的缩并，产出是源向量，剩余是缩并与源项的组合。

**收支张量（分层）**【定义】：层 $\tau$ 记的每笔交易 $e:i\to j$ 带权 $w_e$：前向边 $i\to j$ 记 $w=C_j$ 于层 $\tau_j$，回边 $i\to t$ 记 $w=\ell_{i\to t}$ 于层 $\tau_i$。定义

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

节点 $i$：出 $(m_i+(R_i)_+)+O_i$，入 $(L_i+(-R_i)_+)+I_i$，由 $R_i=L_i+I_i-O_i-m_i$ 相等；储层：入 $\sum_i(m_i+(R_i)_+)$，出 $\sum_i(L_i+(-R_i)_+)$，由 $\sum_iR_i=\sum_i(L_i-m_i)$ 相等。块读法：$B_{\star V}$ 承载产与赤字补入，$B_{VV}$ 承载节点间收/支毛额，$B_{V\star}$ 承载持与结余回流；产、持、支、收、余同属一张量，守恒就是平衡张量的行和等于列和。对称部分 $(B+B^\top)/2$ 的行和等于吞吐量 $q_a=\sum_bB_{ab}$，反对称部分 $(B-B^\top)/2$ 的行和为零（无散净流）。

**分层与 N 腿扩展**【构造】：分层收支张量记 $\mathsf T_{ij}^{\ \ \tau}$（源、汇、层三指标）。每笔交易 $e$ 看成带若干指标腿：第 1 腿源节点、第 2 腿汇节点、第 3 腿层、第 $r\ge4$ 腿内部标签（通道、方向、分量）。统一写法

$$
\mathcal T_{a_1\cdots a_N}=\sum_e w_e\prod_{r=1}^{N}u^{(r)}_{a_r}(e),
$$

$u^{(r)}(e)$ 是交易 $e$ 在第 $r$ 腿的标签向量。缩并规则：汇腿缩 $\mathbf 1$ 减对角＝支出；源腿缩 $\mathbf 1$ 减对角＝收入；节点双腿同缩＝毛周转；层腿缩 $\mathbf 1_\tau$＝历史总账（$R=\sum_\tau R^{(\tau)}$）。$N=2$ 是层合并的 $T=\sum_\tau T^{(\tau)}$，$N=3$ 为 $\mathsf T_{ij}^{\ \ \tau}$。内部腿例：通道腿 $c\in\{\text{产、持、支、收、余}\}$ 把三通道账并成一个高阶阵列（五通道零和结构与配对几何见 §7.6）；配对腿 $a,b\in\{1,\dots,5\}$ 把对称部分嵌入 $4\times4$ 张量 $\Theta$。

**概率侧**：$T^{(\tau)}$ 在已实现层是 $\mathcal F_t$-可测的确定值，写入后不被未来改写；未实现层取条件期望 $\mathbb E[T^{(\tau)}\mid\mathcal F_t]$。线性恒等式（$J,S$ 与 $R$ 的关系、$\sum_iR_i=\sum_i(L_i-m_i)$）逐路径成立，故对条件期望仍成立；闭合块 $B$ 含 $(R_i)_\pm$ 非线性项，逐路径平衡但取期望不必平衡，概率侧以 $T$（或正负部分列）为准。

**与能动张量的衔接**：对称部分 $S$（或 $B$ 的对称部分）给出耦合／应力入口，反对称部分 $J$ 给出无散净流，对角与源项给出能量入口；节点对层面可写 $\Xi_{ab}=G_{ab}+\delta_{ab}E_a$（$E_a=D_a$ 或 $R_a$）；通道层的 $4\times4$ 张量 $\Theta$ 见 §7.6，两者载体的焊接未给。

### 7.6 五通道配对几何：正四单纯形、A4 与 $C_4$

**五通道零和流**【恒等】：由 §5 定义，$R_i=L_i+I_i-O_i-m_i$，即

$$
L_i+I_i=O_i+m_i+R_i .
$$

完整账单按 **产、持、支、收、余** 排列：产 $L$（自身涨落产出）、持 $m$（自我维持）、支 $O$（对外支付）、收 $I$（外部流入）、余 $R$（留存）。五通道各带标准基向量 $e_{\rm 产},e_{\rm 持},e_{\rm 支},e_{\rm 收},e_{\rm 余}$（$\mathbb R^5$ 标准基）：产、持、余为单位向量（无方向），只取标量分量；收、支为有向向量，支为流出、收为流入，净流 $I_i-O_i$ 沿 $e_{\rm 收}-e_{\rm 支}$。节点记账流量是五通道零和向量

$$
x_i=L_i\,e_{\rm 产}-m_i\,e_{\rm 持}-O_i\,e_{\rm 支}+I_i\,e_{\rm 收}-R_i\,e_{\rm 余}
=(L_i,\,-m_i,\,-O_i,\,I_i,\,-R_i)\in H:=\Big\{x\in\mathbb R^5:\ \sum_{a=1}^{5}x_a=0\Big\}\cong\mathbb R^4 .
$$

余额关系是一条线性约束，故 $\dim H=5-1=4$。这里的 $5$ 是账户通道数，与节点数 $V$ 无关；$V$ 不由本节固定。

**配对＝两通道间的转移**【定义】：一份流量记作从通道 $b$ 到通道 $a$ 的转移，记向量 $t(e_a-e_b)$。无序对 $\{a,b\}\subset\{1,\dots,5\}$ 给出方向向量

$$
\alpha_{ab}=e_a-e_b\in H,\qquad a<b,\qquad \alpha_{ba}=-\alpha_{ab},\qquad \#\{\alpha_{ab}\}=\binom52=10 ,
$$

即 A4 的 10 个正根（连同 $-\alpha_{ab}$ 共 20 个根）。记账定义未在通道对之间设排斥，故配对势取全部十对。这是差异动力学 ⑥ 配对在记账层的实现：原子化后的基本事件只涉及两个通道（如产→持、支→收），通道两两配对。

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

**嘉当矩阵**【恒等】：按通道顺序 产、持、支、收、余，单根依次为 $\alpha_1=e_{\rm 产}-e_{\rm 持}$、$\alpha_2=e_{\rm 持}-e_{\rm 支}$、$\alpha_3=e_{\rm 支}-e_{\rm 收}$、$\alpha_4=e_{\rm 收}-e_{\rm 余}$，Gram 矩阵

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

取基 $e_a-e_{\rm 余}$（$a\in\{产,持,支,收\}$）与分量序 $(11,22,33,44,12,13,14,23,24,34)$，系数矩阵行列式为 $1$，故 $\Phi:\mathbb R^{10}\to\mathrm{Sym}^2H$ 是线性同构：十类配对的耦合 $w_{ab}$ 与 $4\times4$ 对称张量的十个分量一一对应。$4=5-1$ 是余额约束的余维，$10=\binom52$ 是配对数，两者都由 §5 的五项余额恒等式给出。

**与节点层张量的区别**：$\Theta$ 的指标是通道（$4\times4$），与 §7.5 的节点对张量 $\Xi_{ab}=G_{ab}+\delta_{ab}E_a$（指标是节点，$V\times V$）是不同载体；$\Theta$ 作为能动张量的物理读法（量纲、守恒方程 $\nabla^\mu\Theta_{\mu\nu}=0$ 的记账对应、$w_{ab}$ 取值）与两者的焊接未给（§8）。

### 7.7 概率—历史分层

**基本立场**：链路处处有概率（$\rho_i$ 选目标、$F_{\rm fl}$ 涨落、是否成节），但增殖、连接、变化一旦发生就成为已实现路径、被确定下来，后续以该实现为条件。系统按"已实现—未实现"分层。

**分层**【定义】：$\mathcal F_t$ 为截至 $t$ 的全部已实现事件（节点出生、边建立、各次 $F_{\rm fl}$ 取值、各层记账）生成的 $\sigma$-代数，$\mathcal O_t\subset\mathcal F_t$ 为可观测部分。

- 已实现：$G_t$、$\beta_1(t)$、$T^{(\tau)}$、$J^{(\tau)}$、$R_i(t)$、$\pi_i(t)$ 是 $\mathcal F_t$-可测的确定值；未观测历史按 $P(\cdot\mid\mathcal O_t)$ 边缘化。
- 未实现：新节点的 $F_j$ 与 $F_{\rm fl}^{(j)}$、回边落点 $j\sim\rho_i$、成节与否是 $\mathcal F_t$-条件分布；$E[\cdot\mid\mathcal F_t]$ 为条件期望。

**三层读法**：

| 层 | 内容 | 例 |
| :--- | :--- | :--- |
| 结构性趋势 | 对所有实现路径成立的恒等式与序关系 | 代价序 $C_t\le L_i$；$\beta_1=E_{\rm back}$；$s$ 判据 $L_i<C_{\min}$；定理 A/B |
| 方程 | 逐层记账、流张量、平均化的闭式 | $R_i=(L_i-m_i)+\sum_bJ_{ib}$；$\sum_iR_i=\sum_i(L_i-m_i)$；$\pi_i=R_i/D_i$；$\sum_iD_i\dot\pi_i=0$ |
| 概率 | 条件分布与条件期望 | $\rho_i$；$P(G_{t+\Delta}\mid\mathcal F_t)$；$E[\beta_1(t+\Delta)\mid\mathcal F_t]$ |

**历史不可改写**：$R_i(t)=\sum_{\tau\le t}R_i^{(\tau)}$ 是已实现层的积分，写入后不被未来改写，未来只新增层 $R_i^{(t+1)}$。实验只给一条实现路径；可检验的是对所有路径成立的条件恒等式与条件分布预测。

## 8 缺口

1. 归一化常数 $c$ 与 $L_{\rm fl}F_{\rm fl}=c$ 的精确性；$[\hat L,\hat F]=ic$ 取强读还是弱读（有限维需重标度，极限算符无界）。
2. 规定三：质数标记与增殖的相容性；复合对应乘法的严格性。
3. $F_{\rm fl}^{(i)}$ 与 $F_i$ 的来源与分布；$f_0$ 的数值；$F_j=f_0$ 边界是否成节。
4. 根的涨落 $F_{\rm fl}^{(\rm root)}$ 与 $L_{\rm root}$ 未给；后节点固有频率 $F_j$ 的分布未给。
5. 生成树前提是否必然；同一节点被多个前节点出芽时 $E_{\rm fwd}$ 与 $\beta_1$ 计数如何改写；被回节点能否多次出芽。
6. 前节点余额为负的增殖是否另设限制；前向边与回边的支付顺序（若先支付前向边，eligible 集是否改为 $C_j\le L_i-\sum_{j\in{\rm ch}(i)}C_j$）。
7. $q(j\mid L)$ 的条件形状；多条回边是否独立同分布于 $\rho_i$；$p_L$ 与 $q$ 的关系。
8. 历史层 $\tau$ 与概率时间 $t$ 的映射；层上记账规则的唯一性。
9. 平均化的核与权重：$\pi_i\to\bar\pi$ 的动力学；$m_i$ 的动力学未给。
10. $\epsilon=\kappa\beta_1$ 与 $\epsilon_i^{\rm eco}=\kappa'(\bar\pi-\pi_i)_+$ 是否可加；$\kappa,\kappa'$ 的数值；$\epsilon$ 是否依赖节点或环长（$\ell_i$）；$\beta_1$ 读实现值还是期望。
11. ④ 的全图速率判据；$g_X<0$ 在 $\pi$ 侧的闭式。
12. 共享核定理 C 的适用范围：成员集或 $D_i$ 变化时的修正项；$K(t)$ 的形状与 $\lambda$ 的数值。
13. 一般图的和乐：$\sigma_i$ 可正可负、符号不定；和乐与 $\beta_1$、$\epsilon$ 的定量关系；一般图的和乐界；$C$ 定价下 $\Omega_C\gtrless1$ 的判据。
14. 定理 A/B 的一般化：封顶（$C_t>L_i$）、多回边、回边落回前节点时的代价单调性。
15. 代价量 $\ell$ 与算术张量几何中"代价"（price）是否同一量。
16. 算术链：原子化与 $m(v)$ 的对应；十类通道配对（§7.6）的素数标记与配对势；Zeta 提升与 $L_i$ 记账的耦合；RH 稳定形式的节点弦证明。
17. 张量化：内部标签 $u^{(r)}$ 的物理语义与 $N$ 上限；$\mathcal T$ 的演化方程；储层块 $B_{\star V},B_{V\star}$ 的观测读法（产与赤补、自持与结余同弧，分解不唯一）；$B$ 含 $(R_i)_\pm$ 非线性，条件期望不保平衡的修正。
18. 收支张量的跨层合并：$T=\sum_\tau T^{(\tau)}$ 后 $S,J$ 逐层与合并读法的关系；同一对节点在不同层的相反方向边；$G$ 的合并规则。
19. 配对耦合 $\Theta=\sum_{a<b}w_{ab}(e_a-e_b)\otimes(e_a-e_b)$ 的量纲与守恒方程；$w_{ab}$ 取毛往来、层合并毛额还是净流；与节点对张量 $\Xi_{ab}=G_{ab}+\delta_{ab}E_a$ 的焊接。
20. 五通道的动力学地位：余额恒等式 $L+I=O+m+R$ 给出五项（按 产、持、支、收、余 排列）；原子化—配对相变是否必然归约到这五通道（而非其他分解）；配对势取全部 $\binom52$ 对（无排斥）的动力学依据；正四单纯形所需“五通道等权正交”内积条件的来源；五通道配对与节点数 $V$、回边数 $E_{\rm back}$ 无固定对应。
21. $SU(5)$ 的规范场读法未给（现只到秩 4 根系 A4）；Weyl 群 $S_5$ 与通道置换的对应；10 正根分 4 单根＋6 复合根、$\Lambda^2\mathbb C^5\cong\mathbf{10}$ 与十类配对的对应只到线性同构层；守恒方程在记账中的形式。
22. 概率：路径测度 $P$ 的形式；$F_{\rm fl}^{(i)}$、$F_j$、$\rho_i$、成节的联合／条件分布；是否独立或泊松；可观测方案 $\mathcal O_t$。
23. ⑤ 相变的形式 $F_{\rm sys}$ 未给。

## 9 不能推出什么（总）

- 数值：$c$、$f_0$、各节点 $F_{\rm fl}^{(i)}$ 与 $F_i$ 的分布、$L_{\rm root}$、$\kappa$、$\kappa'$、$K(t)$、$\lambda$ 均未给。
- $[\hat L,\hat F]=ic$ 的强读与弱读；$LF=c$ 与它的精确对齐。
- 差异沿链传播的机制：链上只有 $L$ 与 $F_{\rm fl}$ 的逐节点取值，递推未给；生成树前提的必然性。
- $q$、$\rho_i$ 的形式；$m_i$ 的动力学；$\bar\pi$ 是否必然下降（只给 $m_i\uparrow\Rightarrow\bar\pi\downarrow$）。
- 一般图的和乐符号；定理 A/B 在封顶、多回边下的单调性。
- ⑤ 相变形式 $F_{\rm sys}$；原子化—配对相变是否必然归约到五通道（§7.6）；十类配对无排斥的动力学依据；$SU(5)$ 的规范场读法；$\Theta_{\mu\nu}$ 的量纲与守恒方程、与 $\Xi_{ab}$ 的焊接。
- 收支张量的演化方程；储层块 $B_{\star V}$、$B_{V\star}$ 的分解（产／赤补、自持／结余不唯一）；条件期望不保平衡的修正。
- $N$ 腿张量内部标签语义与演化方程；路径测度 $P$ 与可观测方案。
- 外部算术张量几何的任何定理对节点弦的适用性。
