# 节点弦模型：统一推导流程与逐案试验

本文件从原初节点开始，统一写出节点弦模型的共同推导流程、概念口径、概率分布次序与模型差异位置。所有方案共用后段流程，只在最前端的微观事件假设上不同。

## 前置说明

节点弦是应该最基础的环节了，第一个有限本体，这个不解决后面的几乎展开不了

顺序：节点弦——单形（原初子）——时空——前重子——重子——元素——分子——凝聚态——超导

模型判据：理论推出质子质量半径，由于整个单形谱是概率分布的，A4只是其中一种，目前没有证据表明它是必然的，判据合规性：用普朗克公式算质子频率，得到频率标定，大量节点弦构成的骨架A4的频率可以用模型第一性算出，再通过代价量换算，得到代价量的单位，也是长度的单位，那么就能推出A4骨架对应的代价量，从而理论上计算出质子质量半径，但是有一个必要前提：A4实现路径不唯一但实现结果唯一

事件如果要保持连续性，又要保不对易关系，那么允许欠账是最好的，但是如果欠账允许，就麻烦多了

概率分布是时间和坐标（空间被原初节点生成出来）的函数，增殖率为0的区域或者节点自然构成了边界，等于说要求增殖率分布能求导出具有构成边界的零点来，那就能画出正四单纯形

由增殖率分布求导等于0的区域或者节点构成的边界，这正是关键线索，有两种情况：①求导等于0的区域或者节点是局部演化可以积累的②全局给出一个函数能够同时令增殖分布求导等于0给出所有边界区域或者节点，第二种可能在质数振荡/黎曼猜想下成立

质子内部存在夸克海，夸克是正四单纯形内部节点弦的进一步分化，SU(5)先分化出U(1)然后是SU(2)最后才是SU(3)，那夸克海里涨落的当然是节点弦构成的夸克

中子寿命就是由于缺陷导致的内部收支概率分布不平衡导致寿命有限

但是中子要等到时空出现后的三重相变去了，但是质子部份相关属性应该靠前点

---

## 0. 基本量与共同前设

原初节点取

$$
F_{\rm root}=1,\qquad \tau_{\rm root}=1,\qquad C_{\rm root}=c .
$$

对任意节点 $i$，定义：

- 固有频率 $F_i\in\mathbb Z_{>0}$：节点的身份标签，出生后固定；原初节点 $F_{\rm root}=1$。
- 固有时 $\tau_i=1/F_i$：节点自身的时间步长；出生后固定。
- 代价读数 $C_i=c/F_i$：节点的自维持与连接代价；与固有频率一一对应。
- 存在论距离：由出生时的固有频率与固有时共同确定，不随单次涨落改变。
- 涨落频率 $F_{\rm fl}^{(i)}=m\in\mathbb Z_{>0}$：节点本次涨落的频率。
- 涨落产出 $L_i=c/m$：当本次涨落进入生产支时，节点得到的产出读数。

频率代表身份，固有时与代价由身份决定；单次涨落只改变因果边的实现，不改变节点已有的固有频率与固有时。否则有限本体在与自身涨落的比较中就会改动自身同一性。

边一律相对节点命名：

- 主动边：节点发出、对该节点为支出（记负）的边；含前向边与主动回边。
- 被动边：节点接收、对该节点为收入（记正）的边。
- 闭环由主动边首尾相接构成；闭环条件是主动边向量和为零。

不使用母边、子边、生成边等旧称；主动边指向的既有节点称为被回节点。

## 1. 从原初节点出发的涨落分布

节点 $i$ 的涨落谱为

$$
\rho_i(m)=\Pr\left(F_{\rm fl}^{(i)}=m\right),\qquad \sum_{m=1}^{\infty}\rho_i(m)=1 .
$$

一次涨落 $m\sim\rho_i$ 按 $m$ 与固有频率 $F_i$ 的关系分为两支：

- 生产支：$1\le m\le F_i$，节点把该次涨落作为产出， $L_i=\frac{c}{m};$
 不改图，不产生新节点。
- 增殖支：$m\ge F_i+1$，剩余 $k=m-F_i\ge1 .$
 节点把握不了超出 $F_i$ 的部分，以剩余 $k$ 作为新节点的固有频率： $F_j=k=F_{\rm fl}^{(i)}-F_i .$
 但增殖支进入后还须支付前向边代价 $C_j=\frac{c}{F_j}=\frac{c}{k}.$
 记 $R_i^{(-)}$ 为节点在该事件前持有的历史剩余（即此前各层剩余之和，在逐层推进中等于事件前累计余额），则完成增殖须满足 $C_j\le R_i^{(-)} .$
 不满足时，该次事件虽已越出生产支，却不能形成新节点，不改记为生产支。

不设“空事件”分支。原初节点 $F_{\rm root}=1$ 时，$m=1$ 走生产支，$m\ge2$ 即走增殖支；$m=2$ 进入增殖支并给出 $k=1$、$F_j=1$，能否完成增殖仍受上述支付条件约束。

**原初节点的增殖前置**【构造】：原初节点无出生供给，初始又无其他节点，故事件前剩余 $R_{\rm root}^{(-)}=0$，不能直接支付任何 $C_j>0$。取 $F_{\rm root}=1$，生产支只有 $m=1$，每次生产给出 $L_{\rm root}=c$；扣除自持成本 $m_{\rm root}$ 后，单次积累为 $c-m_{\rm root}$。因此原初节点必须先在产出支积累，达到 $R_{\rm root}^{(-)}\ge C_j=c/k$ 后才能完成相应增殖。若 $m_{\rm root}=c$，剩余不增长，原初节点不能完成增殖；若 $m_{\rm root}<c$，则需一次或多次生产积累，$m_{\rm root}=0$ 时一次生产即可支付 $k=1$ 的代价。

采用剩余方案时，新节点的频率身份由其出生剩余直接给出，不把整个涨落频率 $m$ 或 $m+F_i$ 当作新节点频率。

生产分布与增殖分布是同一 $\rho_i$ 的两个互斥边缘：

$$
\Pr\left(L_i=\frac{c}{m}\right)=\rho_i(m),\qquad 1\le m\le F_i,
$$

$$
\Pr\left(F_j=k\right)=\rho_i(F_i+k),\qquad k\ge1 .
$$

以上为按分支给出的 $F_j$ 边际分布，未计支付门槛；实际写入图的增殖核在 §5.1 中乘上支付指示函数。

生产总概率与增殖总概率分别为

$$
a_i=\sum_{m=1}^{F_i}\rho_i(m),\qquad b_i=\sum_{m=F_i+1}^{\infty}\rho_i(m),
$$

且

$$
a_i+b_i=1 .
$$

## 2. 生产分布与节点存活

生产支给出该节点的产出分布

$$
P_i(L)=\sum_{m\le F_i:\,c/m=L}\rho_i(m).
$$

节点 $i$ 在第 $n$ 层的收支为

$$
R_i^{(n)} = L_i^{(n)}+I_i^{(n)}-O_i^{(n)}-m_i^{(n)},
$$

其中 $I_i^{(n)}$ 为被动边收入，$O_i^{(n)}$ 为主动边支出，$m_i^{(n)}$ 为自持成本。累计余额

$$
B_i^{(n)} = B_i^{(n-1)}+R_i^{(n)} .
$$

事件前持有的历史剩余记为 $R_i^{(-)}$；在逐层推进中它等于事件前累计余额 $B_i^{(n-1)}$。

供需存活条件为

$$
B_i^{(n)}\ge0,
$$

由此得到存活概率

$$
P_{\rm surv}(i,n) = \Pr\left( L_i^{(n)}+I_i^{(n)} \ge O_i^{(n)}+m_i^{(n)}-B_i^{(n-1)} \right).
$$

另有 $n=1$ 消亡通道：只有这一级的节点可以不经供需赤字而消亡，其概率另记。增殖支本身不产生本次产出，父节点仍须支付前向边；新节点在入环前也须满足存活条件。生产分布先于首环分布计算，并改变后续存活节点数与环结构。

## 3. 参考时间、坐标与主动边

### 3.1 时间

统一时间 $t$ 取原初节点固有时为单位：

$$
F_{\rm root}=1,\qquad \tau_{\rm root}=1,\qquad t=\frac{\text{原初固有时}}{\tau_{\rm root}} .
$$

节点 $i$ 的固有时为 $\tau_i=1/F_i$，在原初参考时间中的事件率为 $F_i$。连续时间生成元写为

$$
(\mathcal L f)(\mathcal X) = \sum_{i\in V} F_i \sum_{m\ge1}\rho_i(m) \left[ f(\mathcal X_{i,m})-f(\mathcal X) \right].
$$

“第 $n$ 层每节点一次事件”只是局部事件层，不是统一原初参考时间；严格的时间推进用上述生成元，或在每个原初周期内让频率为 $F_i$ 的节点平均发生 $F_i$ 次事件。

### 3.2 坐标

原初节点取为内部坐标原点：

$$
x_{\rm root}=0 .
$$

新节点 $j$ 由已有节点 $p$ 增殖产生，其坐标为

$$
x_j=x_p+\vec\ell_{p\to j},
$$

其中 $\vec\ell_{p\to j}$ 是父节点到新节点的主动边向量。任意时刻的节点坐标支撑为

$$
\operatorname{supp} n_t = \{x_i:i\in V_t\},
$$

未出生位置没有节点。图始终由原初节点连通地长出，不预先铺设空间。

节点分布、生产分布、增殖分布、首环分布都可以带时间与内部坐标：

$$
n(t,x),\qquad p_{\rm prod}(t,x),\qquad p_{\rm pro}(t,x),\qquad \rho_{\rm loop}(t,x).
$$

这里的 $x$ 是内部向量空间坐标，不是外部物理时空坐标。要得到物理空间坐标，须另给内部空间到物理空间的嵌入或粗粒化映射。

### 3.3 因果边向量

主动边 $e:a\to b$ 带内部向量 $\vec\ell_{ab}$，模长表示支付与代价大小，方向在内部向量空间中。其相对节点记账符号为：主动边记负，被动边记正。

若使用坐标差表示边向量，必须带内部联络：

$$
\vec\ell_{ab} = x_b-x_a+\vec\Phi_{ab}.
$$

不能直接令 $\vec\ell_{ab}=x_b-x_a$，否则任何闭合路径的坐标差和自动为零，成环条件会退化为恒等式。

沿闭合路径 $C$ 的 holonomy 为

$$
\vec\Phi_C = \sum_{e\in C}\vec\ell_e .
$$

## 4. 增殖极限、边界与闭环判据

### 4.1 三个不同判据

**增殖极限是导数趋于零。**

总量形式为

$$
\lim_{t\to\infty}\frac{dN(t)}{dt}=0 \quad\text{或}\quad \dot N(t)\to0 .
$$

局部区域形式为

$$
\lim_{t\to\infty} \frac{\partial}{\partial t} \bar p_{\rm pro}(t,x)=0 ,
$$

其中 $\bar p_{\rm pro}(t,x)$ 是窗口平均后的增殖概率场。它表示增殖速率进入饱和、不再继续增加，不等同于增殖概率本身为零。

**闭环判据是主动边向量和为零。**

闭合主动边序列

$$
C:a_0\to a_1\to\cdots\to a_m=a_0
$$

满足

$$
\sum_{r=0}^{m-1}\vec\ell_{a_ra_{r+1}}=0 .
$$

等价地写成

$$
\vec\Phi_C=0 .
$$

不是“连回已有节点”就算环，也不是图论环秩增加就算形成可反馈的环。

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

因为 $p_{\rm pro}\ge0$，严格零平均等价于窗内几乎所有节点增殖概率为零；数值上用阈值 $\bar p_{\rm pro}\le\epsilon_{\rm tol}$ 得有限厚度边界层。边界不是单个点，而是有厚度的零增殖区域。

三个判据分别回答：

- 是否停止继续增殖：导数趋于零；
- 某条主动边路径是否闭合：向量和为零；
- 哪些区域已不能再增殖：区域平均增殖概率为零。

### 4.2 平衡环空间

图 $G$ 上进入反馈的环空间是满足零和条件的平衡环空间：

$$
\mathcal Z_{\rm bal}(G) = \left\{ z:B_1z=0,\quad \sum_e z_e\vec\ell_e=0 \right\},
$$

其中 $B_1$ 是图关联矩阵。必须使用 $\mathcal Z_{\rm bal}(G)$，不能以图论环空间 $\ker B_1$ 代替。

新增增殖后，平衡环维度变化为

$$
\Delta L_{\rm bal} = \dim\mathcal Z_{\rm bal}(G') - \dim\mathcal Z_{\rm bal}(G).
$$

一次增殖可以为零且不产生新平衡环；节点数增加不自动等于可反馈环增加。

## 5. 增殖分布、首环分布与成环分布

### 5.1 增殖分布

在给定状态 $\mathcal X$ 下，一次事件由节点 $i$ 产生活动并形成新节点的概率密度写成

$$
\mathcal K_{\rm pro}(d\mathcal X';t,x\mid\mathcal X) = \sum_i F_i\,p_{\rm surv}(i,t\mid\mathcal X)\, \sum_{k\ge1} \rho_i(F_i+k)\, \mathbf 1_{\{c/k\le R_i^{(-)}\}}\, q_i(k;t,x\mid\mathcal X)\, \delta_{\mathcal X'-\Phi_{i,k}(x,\mathcal X)} .
$$

其中 $q_i(k;t,x\mid\mathcal X)$ 是剩余频率 $k$ 在目标位置与已有节点上完成主动连接的条件分布；$\Phi_{i,k}$ 是新节点、主动边与图的更新映射。

### 5.2 连接概率

新节点的剩余 $k$ 须能容纳被连接节点的身份。对目标节点 $t$，基本容量条件取

$$
k\ge F_t
$$

（严格身份包含时取 $k>F_t$，由具体连接核固定口径）。由于增殖支允许 $k=1$，取等与否直接决定 $F_j=1$ 能否接回 $F_t=1$ 的节点；两种口径须分别计算，不能默认采用严格版。满足条件的已有节点集合为

$$
\mathcal E_k=\{t\in V:F_t\le k\}.
$$

新节点至少发出主动边连到已有节点，这是闭环前提；否则只会形成树，不会产生环。连接本身按涨落剩余决定的概率分布进行，不加入额外适应度筛选：

$$
q_i(k;t,x\mid\mathcal X) = \frac{ \rho^{\rm target}_i(t\mid k,\mathcal X)\, \delta(x-x_t) }{ \sum_{t'\in\mathcal E_k}\rho^{\rm target}_i(t'\mid k,\mathcal X) } \mathbf 1_{\{t\in\mathcal E_k\}} .
$$

剩余多于完成连接所需的部分继续作为新节点的频率身份；不存在额外的“生成边”或“剩余边”新对象。

### 5.3 全局首环唯一

全局首环时刻定义为

$$
T_1 = \inf\left\{ t:\mathcal Z_{\rm bal}(G_t)\ne\{0\} \right\}.
$$

每条轨迹只有一个最早首环事件。初始只有原初节点，其他位置尚未有节点，因此不存在多个独立的局部首环，也不能先铺好空间再谈首环。

对连通图，若两条主动边 $i\to j$、$j\to i$ 的向量和为零，则形成二元平衡环；若其向量和不为零，则虽然图上有回边，仍不构成零和闭环，首环须等待后续增殖与后续边补成零和。

首环分布带“此前尚未成环”的全局生存因子。记状态 $\mathcal X_t$ 下在时刻 $t$、坐标 $x$ 附近首次补成平衡环的条件强度为

$$
\Lambda_{\rm loop}(t,dx\mid\mathcal X_t),
$$

则

$$
\Pr\left( T_1\in[t,t+dt),\, X_1\in dx \right) = \mathbb E\left[ \mathbf 1_{\{T_1>t\}}\, \Lambda_{\rm loop}(t,dx\mid\mathcal X_t) \right]dt .
$$

总首环概率为

$$
\Pr(T_1<\infty) = \int_0^\infty \mathbb E\left[ \mathbf 1_{\{T_1>t\}}\, \Lambda_{\rm loop}(t,\mathcal V\mid\mathcal X_t) \right]dt .
$$

离散层中同层多处并列成立时，规定首次成环层唯一，层内按事件顺序取第一个；连续时间生成元下并列概率为零。

长度 $m$ 的成环分布为

$$
P_{\rm loop}(m\mid G) = \sum_{\substack{C\subset G\\ |C|=m}} \Pr(C\text{ 的主动边全部存在})\, \mathbf 1_{\{\sum_{e\in C}\vec\ell_e=0\}} .
$$

若主动边向量独立同分布为 $\mu$，则

$$
P_{\rm loop}(m\mid G) = W_m(G)\,(\mu^{*m})(0),
$$

其中 $W_m(G)$ 是长度 $m$ 的闭合路径数，$(\mu^{*m})(0)$ 是 $m$ 条边向量和为零的概率。连续边向量分布下该概率通常为零，故零和成环需落在离散频率格或配对、质数化后的格点上。

## 6. 扩大化、边界与 $A_4$ 预骨架

### 6.1 扩大化极限

扩大化饱和由增殖导数趋于零刻画：

$$
\dot N(t)\to0 \quad\text{及}\quad \partial_t\bar p_{\rm pro}(t,x)\to0 .
$$

这里不把“闭环数不再增加”或“平衡环维数增量 $\Delta L_{\rm bal}\to0$”直接当成增殖极限；增殖是否饱和看增殖率，闭环是否成立看主动边向量和。

若容量约束使体相不再产生新节点，同时过渡层增殖率降到零，则进入扩大化极限。此时可以出现 $A_4$ 局域预骨架，但边界尚未完成闭合。

### 6.2 $A_4$ 局域序参量与边界

定义局域序参量

$$
q_{A4}(t) = \frac{ \left\langle \#\left\{\text{近似 }K_5\text{ 或 }4\text{-单纯形局域团簇}\right\} \right\rangle }{ \left\langle \#\left\{\text{候选五点团簇}\right\} \right\rangle }.
$$

若 $q_{A4}(t)$ 在扩大化极限附近出现平台，说明 $A_4$ 局域预骨架粗略成形。此时边界仍是区域平均增殖概率为零的停止层，主动边闭环尚未整体闭合；经相变阶段的原子化、配对、质数化后，才把预骨架接成闭合边界并满足

$$
\partial C=0,\qquad \oint_C\vec\ell=0 .
$$

边界形状可由边界密度给出：

$$
\chi_{\partial,\epsilon}(t,x) = \mathbf 1_{\{x\in\Omega_\partial(t)\}},
$$

$$
\rho_{\partial,\epsilon}(t,x) = \chi_{\partial,\epsilon}(t,x)\,n(t,x).
$$

边界轮廓取

$$
\{x:\rho_{\partial,\epsilon}(t,x)\ge\rho_c\} \quad\text{或}\quad \{\bar p_{\rm pro}(t,x)=0\}.
$$

这是内部坐标下的系综平均边界；物理空间形状需另加嵌入或粗粒化映射。边界内部、过渡层、边界层分别满足

$$
\bar p_{\rm pro}>0,\qquad 0<\bar p_{\rm pro}<\epsilon_{\rm tol},\qquad \bar p_{\rm pro}=0 .
$$

## 7. 差异动力学及其分布

差异化对象取节点利润率：

$$
\pi_i=\frac{R_i}{D_i},\qquad D_i=m_i+O_i,\qquad \bar\pi=\frac{\sum_iR_i}{\sum_iD_i}.
$$

进入平均化的是平衡环核：

$$
K_{\mathcal Z_{\rm bal}}(t) = \frac{ \sum_{C\in\mathcal Z_{\rm bal}(G)}w_C K_C(t) }{ \sum_{C\in\mathcal Z_{\rm bal}(G)}w_C },
$$

共享核平均化方程为

$$
\dot\pi_i(t) = -\lambda \int_0^t K_{\mathcal Z_{\rm bal}}(t-s) \left( \pi_i(s)-\bar\pi(s) \right)ds .
$$

成员集与 $D_i$ 不变时，

$$
\sum_iD_i\dot\pi_i=0, \qquad g_X = \frac{d}{dt}\operatorname{Var}_D(\pi) = -2\lambda\,\operatorname{Var}_D(\pi).
$$

$\pi_i$、收支、存活、平衡环结构都由概率核决定，因此差异动力学是随机过程。状态记为

$$
\mathcal X_n = \left( V_n,\{F_i\},\{\pi_i\},G_n,\mathcal Z_{\rm bal}(G_n) \right),
$$

其分布按

$$
\mu_{n+1}(d\mathcal X') = \int\mu_n(d\mathcal X)\, K_{\rm diff}(\mathcal X,d\mathcal X')
$$

推进。利润率方差的随机增长率

$$
g_X^{(n)} = \operatorname{Var}_{\mathcal X_n}(\pi) - \operatorname{Var}_{\mathcal X_{n-1}}(\pi)
$$

也按 $\mu_n$ 推前得到分布。

危机化要求扩大化失效与平均化同时发生：扩大化失效取增殖导数趋于零，平均化取 $g_X<0$。危机时间记为

$$
\tau_{\rm crisis} = \inf\left\{ t: \partial_t p_{\rm pro}\to0 \ \text{且}\ g_X<0 \right\}.
$$

其分布为

$$
\Pr(\tau_{\rm crisis}\in dt) = \int\mu_t(d\mathcal X)\, \mathbf 1_{\{\partial_t p_{\rm pro}=0,\ g_X<0\}}\,dt .
$$

## 8. 相变阶段：原子化、配对、质数化与 Zeta 提升

相变次序为

$$
\text{原子化} \to \text{配对} \to \text{质数化} \to \text{边界闭合} \to A_4\text{ 骨架} \to \text{Zeta 提升} \to \text{显式公式临界} \to \text{RH 稳定假设}.
$$

### 8.1 危机相关配对

配对是概率事件，且与危机化分布相关；越危机，配对概率越大。取危机度

$$
\mathcal C(\mathcal X) = w_1\mathcal H(-\Delta L_{\rm bal}) +w_2\max(0,-g_X) +w_3\frac{N_{\rm dead}}{N}, \qquad w_i\ge0 .
$$

匹配权重取

$$
\kappa_{ab}(\mathcal X) = \kappa_{ab}^{(0)} + \kappa_{ab}^{(1)}\mathcal C(\mathcal X), \qquad \kappa_{ab}^{(0)},\kappa_{ab}^{(1)}\ge0 .
$$

条件匹配分布为

$$
P_{\rm pair}(M\mid\mathcal X) = \frac{ \prod_{\{a,b\}\in M}\kappa_{ab}(\mathcal X) }{ \sum_{M'\in\mathcal M(\mathcal U)} \prod_{\{a,b\}\in M'}\kappa_{ab}(\mathcal X) },
$$

空匹配权重为 $1$。非空配对概率

$$
P(\text{有配对}\mid\mathcal X) = 1-\frac{1}{Z(\mathcal X)}
$$

随 $\mathcal C(\mathcal X)$ 单调不减。无条件配对分布须对危机分布平均：

$$
P_{\rm pair}(M) = \int\mu_{\rm crisis}(d\mathcal X)\, P_{\rm pair}(M\mid\mathcal X).
$$

### 8.2 质数化与 Zeta 提升

质数化核把频率档映到质数频率档：

$$
P_{\rm prime}(p\mid f,M) = \frac{\pi_p(f,M)} {\sum_q\pi_q(f,M)}, \qquad \eta_p(s) = \frac{p^{-s}}{\sum_q q^{-s}} .
$$

质数化模式数达到阈值 $N_\pi(t)\ge N_c$ 时触发 Zeta 提升，首达时间为随机停时

$$
T_\zeta = \inf\{t:N_\pi(t)\ge N_c\}.
$$

有限质数乘积

$$
\zeta_{P_t}(s) = \prod_{p\in P_t}(1-p^{-s})^{-1}
$$

经解析延拓提升为标准 $\zeta(s)$ 与完成化 $\xi(s)$。质数侧与零点侧由黎曼显式公式连接：

$$
\psi(x) = x - \sum_{\rho}\frac{x^\rho}{\rho} - \ln 2\pi - \frac12\ln(1-x^{-2}),
$$

其中

$$
\psi(x)=\sum_{n\le x}\Lambda(n).
$$

显式公式作为相变临界的谱闭合约束；RH/GRH 只作稳定阶段外部强化假设，不写成由节点弦动力学推出的定理。

### 8.3 边界闭合与 $A_4$

原子化、配对、质数化完成后，边界满足

$$
\partial C=0, \qquad \oint_C\vec\ell=0 .
$$

$A_4$ 是边界闭合的最小粗粒化骨架，具有 5 个角点、10 条边、10 个三角面与 5 个四面体；它不等于质子总节点数，也不是 5 个节点直接作为质子。

## 9. 质量半径检验

质子由大量节点弦构成，质量半径检验必须计入相变后的全部节点，不能只取 $A_4$ 的 5 个角点；$A_4$ 只是边界闭合的最小粗粒化骨架。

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
\rho_m(\mathbf{x}) = \sum_{\alpha=1}^{N_{\rm total}} w_\alpha\,p_\alpha(\mathbf{x}), \qquad \int p_\alpha(\mathbf{x})\,d^3x=1,
$$

$$
w_\alpha = \frac{\eta_\alpha f_\alpha} {\sum_{\beta=1}^{N_{\rm total}}\eta_\beta f_\beta}, \qquad \sum_{\alpha=1}^{N_{\rm total}}w_\alpha=1 .
$$

质量半径按总节点质量密度的二阶矩定义：

$$
R_m^2 = \frac{ \int |\mathbf{x}|^2\rho_m(\mathbf{x})\,d^3x }{ \int \rho_m(\mathbf{x})\,d^3x } = \sum_{\alpha=1}^{N_{\rm total}} w_\alpha \left\langle |\mathbf{x}|^2\right\rangle_\alpha .
$$

这里 $\mathbf{x}$ 必须由内部坐标经嵌入或粗粒化映射得到；$p_\alpha(\mathbf{x})$ 必须由相变后的边界节点分布给出，并包含原子化、配对、质数化与边界闭合后的总节点分布，不能用单个 $A_4$ 骨架或单环周期倒数替代。

单环周期倒数

$$
\left(\sum_r\tau_r\right)^{-1}
$$

只适用于单一全局相干模，不能替代总节点模式求和与总节点质量密度。

质量半径不是电荷半径：不得用质子 rms 电荷半径反解 $F_{\rm total}$、$N_{\rm total}$、$\eta_\alpha$ 或节点分布；反过来，最终检验的是由总节点质量密度算出的质量半径。光速与普朗克常数用于锚定频率、质量与长度单位；$\hbar$ 与 $h$ 的约定全程固定，不混用。

## 10. 统一流程与方案位置

所有方案的统一流程为

$$
\begin{aligned} &\text{原初节点 }(F_{\rm root}=1,\tau_{\rm root}=1,C_{\rm root}=c) \\ &\Rightarrow \text{涨落谱 }\rho_i(m) \Rightarrow \text{生产分布与增殖分布} \\ &\Rightarrow \text{收支、存活与 }n=1\text{ 消亡} \\ &\Rightarrow \text{时间、内部坐标与主动边向量} \\ &\Rightarrow \text{全局唯一零和首环与成环分布} \\ &\Rightarrow \text{增殖极限（导数趋于零）、区域边界与 }A_4\text{ 预骨架} \\ &\Rightarrow \text{平衡环反馈、利润率平均化与差异动力学分布} \\ &\Rightarrow \text{危机化} \\ &\Rightarrow \text{原子化—配对—质数化—边界闭合—}A_4 \\ &\Rightarrow \text{Zeta 提升—黎曼显式公式临界—RH 外部稳定假设} \\ &\Rightarrow \text{总节点分布与质量密度给出质量半径}. \end{aligned}
$$

方案差异只放在最前面的微观核：

$$
K_{\rm mic}^{(a)} = K_{\rm read}^{(a)} \circ K_{\rm event}^{(a)} \circ K_{\rm op}^{(\kappa_a)} .
$$

六个方案在统一流程中的位置是：

- 案 1：生产与增殖互斥，同一次事件只走一支；当前基线。
- 案 2：同一次事件同时增殖与产出，无排序；路径与源项归属不唯一，仅作对照。
- 案 3：同一次事件同时增殖与产出，显式分层排序；作为记账补丁。
- 案 4：算符保留 $[\hat L_e,\hat F_v]=i\kappa c$，读出取中心值；边界与账目用中心值。
- 案 5：算符保留不对易，读出取 POVM 条件分布；承认 $L$ 与 $F$ 不可同时确定。
- 案 6：取 $\kappa=0$，取消不对易，只保留统计谱 $\rho_i(F)$；作为无不对易备选。

各案后续的存活、零和成环、首环、差异动力学、危机化、配对、质数化、Zeta 提升与质量半径检验使用同一套核；模型之间只比较最前面的 $K_{\rm mic}^{(a)}$。

## 11. 缺口与待定项

- 涨落谱 $\rho_i(m)$ 未给定，生产分布、增殖分布与存活概率只能写为 $\rho_i$ 的泛函。
- 自持额 $m_i$、主动边支付规则、前向边支付与容量条件 $k\ge F_t$ 的严格口径仍需闭合。
- 增殖的前向边支付门槛 $C_j\le R_i^{(-)}$ 已写入 §1 与 §5.1，但自持额、收入流与逐层余额共同决定 $R_i^{(-)}$ 的演化，实际增殖率与扩大化失效时间仍不能数值化。
- 主动边向量分布 $\mu$、内部联络与 holonomy 的取值格点未定，致成环概率 $(\mu^{*m})(0)$ 无数值。
- 窗口尺度 $\epsilon$、边界阈值 $\epsilon_{\rm tol}$、局域序参量 $q_{A4}$ 的阈值未定。
- 平均化核 $K_{\mathcal Z_{\rm bal}}$ 与 $\lambda$ 未给，$g_X$ 分布与危机停时分布无法数值化。
- 配对核 $\kappa_{ab}^{(0)},\kappa_{ab}^{(1)}$、质数化核 $\pi_p(f,M)$、阈值 $N_c$、相变核 $K_{\rm tr}$ 均未给定。
- 总节点数 $N_{\rm total}$、模式频率 $f_\alpha$、权重 $\eta_\alpha$、物理空间嵌入 $p_\alpha(\mathbf{x})$ 的概率分布未给，质量半径尚无独立数值预言。
- 当前只能确认统一流程与各判据的逻辑位置，不能宣布任何方案已经推出 $A_4$ 相变或质子质量半径。
