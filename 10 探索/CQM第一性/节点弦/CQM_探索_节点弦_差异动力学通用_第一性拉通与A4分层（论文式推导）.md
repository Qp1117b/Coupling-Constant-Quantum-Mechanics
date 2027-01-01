# CQM_探索_节点弦_差异动力学通用_第一性拉通与A4分层（论文式推导）

> **作者**：ruster（AI 协同推导稿）
>
> **定位**：本文件属于 `10 探索/CQM第一性/节点弦/` 下的**理论初步分析与探索推导**，非权威源，不充当第一性前提，不新增公设，不改写既有定义、数值与缺口状态。第一性依据仍为 `00 第一性研究/00_量子引力发生学（公设的前提）.md` 所载十八阶发生学（前提）与标准数学／物理；`01 差异动力学`、主模型《CQM_探索_节点弦_数学完整构造.md》（下称《数学完整构造》）、《节点弦及其差异动力学》、《CQM_探索_节点弦_供需张量方案_通道层差异动力学与正四单纯形（论文式推导）.md》（下称《通道层文稿》）、《CQM_探索_节点弦_两方案接口_配对谱分裂与准周期平均化（论文式推导）.md》（下称《接口文稿》）在本文件中按各自权威属性分别作为机制定义、账目规则或既有定理引用，不把 `01 差异动力学`（自标动力学层构造／待推、本文不作依据）当作第一性依据。
>
> **修改边界**：本文件不改动 `00_量子引力发生学（公设的前提）.md` 原文、不触碰 `08 理论组织和形式化框架/` 与 `归档/归档 CNT/`；按用户本轮拍板，另同步更新本目录《数学完整构造》§7.4、《节点弦及其差异动力学》§7.4 与《通道层文稿》§5.1 的闭环记忆核口径（只改 `10 探索` 探索文档，不改写既有定义、数值与缺口状态）。凡涉及发生学第 13 条（第 852 行）、第 14 条（第 853 行）与第 474 行（§11.1）温度读法的调整，均只在 §7 写成**最小替换句草案（待用户拍板）**。缺口、未解决、待推等状态标注一律保持原样；涉及全局缺口编号（C、G2–G8（其中 G6 未定义）、G9–G22、N1–N4）与节点弦台账编号时，状态不因本文任何模型内定理而升级。本文不给出 $G_N$ 数值或偏差（若后续涉及 $G_N$ 数值或偏差，须强制注明“构造后验数字校验，待独立复现”与“待第三方复现”）。
>
> **核验说明**：本文件全部精确代数恒等式、行列式、秩、群轨道均值／方差、Lyapunov 方程闭式与模拟统计均以纯 Python 标准库（`fractions`、`math`、`cmath`、`itertools`、`random` 等）逐项核验通过，不依赖 `numpy`、`scipy`、`mpmath`；九组（A–I）核验结果汇总见 §9.3。

---

## 目录

- §0 三层分工口径、四条载体链分离与符号编号约定
- §1 链 P 的账目比值动力学：平均量跳变、方差解耦与非产出负定理（定理 DF1.1–DF1.4）
- §2 “成环＋不扩大必然平均化”的判定：字面命题否定、连续粗粒化反例对与既有 T 定理边界（定理 DF2.1–DF2.3）
- §3 闭环 Schur 补、未并入补集的互易投影消去、矩阵正实摩擦核与温度残余底（含 §3.0.1 一般核的参数待定形式、§3.0.2 根型分型与平均模单调参数域；定理 DF3.1–DF3.4）
- §4 链 W 的内生内积、正四单纯形判据、$L_\mathrm{dev}$ 内生谱分裂与全局正性 Volterra 平均化（定理 DF4.1–DF4.5）
- §5 一阶矩 $A_4$ 与二阶矩涨落的严格共存：化解“严格等边自由度为零”的群论定理（定理 DF5.1–DF5.3）
- §6 能动张量原型：从差分梯度张量 $\mathcal Q$ 到含残余温度底的三项能动张量原型 $\mathscr T_\mathrm{em}$（定理 DF6.1–DF6.3）
- §7 发生学分层与“$A_4$ 与时空共同显影”假说 $H_\mathrm{co}$：三分层拆解与最小修订句草案
- §8 差异动力学五步链的跨载体拉通总装：已焊合环节、未闭接口与接口方程形式（含 §8.4 无扩大化闭环阶段判据 $C_1$ 与阶段判定（非完整相变判定；②扩大化按定义并入，旧核分型不决定新核分型 DF8.4b，②新核块消元更新的条件接口 DF8.4c 见波方案 §3.24，同步平滑胞腔秩一识别 DF8.4d 见 §3.25，旧块漂移与两阶段更新 DF8.4e 见 §3.26，出生首步快照与首步入环障碍 DF8.4f 见 §3.27，出生后第二事件步余额门槛与入环概率 DF8.4g 见 §3.28，目标概率重分配分解 DF8.4h 见 §3.29，一般事件步余额递推与首次入环停时接口 DF8.4i 见 §3.30，出生全局时刻分布 DF8.4j 见 §3.31，余额剩余删点吸收 DF8.4k 见 §3.32，跨胞腔时间拼接与窗口有效核 DF8.4l 见 §3.33，目标选择核概率族与重分配可行域 DF8.4m 见 §3.34，成功回边、删点吸收与剩余路径的联合停时分解 DF8.4n 见 §3.35，跨胞腔边界注入与修正传播 DF8.4o 见 §3.36，$\mathrm{C}_{②}$ 闭合审计 W248 DF8.4p 见 §3.37，③平均化新核条件重判 DF8.4q 见 §3.38–§3.39，④危机化条件重判与反例 DF8.4r 见 §3.40–§3.41，⑤新形式 $F$ 形式槽位、规则缺口与排除项 DF8.4s 见 §3.42–§3.43，五步链闭合审计与相变条件边界 DF8.4t 见 §3.44–§3.45，①节点弦差异生产项闭合 DF8.4u 见 §3.46，⑤最小同空间形式输入 $F_0$ DF8.4v 见 §3.47）、§8.5 节点弦阶段证明与扩大化注入模块 DF8.5–DF8.10）
- §9 外部文献对照、缺口状态声明、核验结果总表与待拍板清单

---

## 0 三层分工口径、四条载体链分离与符号编号约定

### 0.1 三层分工口径（严格执行形式化实例与诠释实例分离）

本文件按既有拍板口径，把全部命题严格分入以下三层，禁止跨层借词、跨层借参、跨层互证：

1. **元语言层（非实例）**：差异动力学五步链
   $$
   X\ \text{差异化}\ \to\ N\ \text{扩大化}\ \to\ X\ \text{平均化}\ \to\ S\ \text{危机化}\ \to\ F\ \text{相变}
   $$
   槽位 $X$（差异化对象）、$N$（扩大化对象）、$S$（系统／形式载体）、$F$（相变形式）开放。$X,N,S,F$ 的具体取值随实例指定，不能把社会利润率 $\pi=R/D$ 绑定为元语言层的唯一槽位内容，也不能把社会范畴名称（“利润率”）贴到所有实例的比值上。“利润率”一词仅在链 P（节点弦账目比值实例）内部沿用《数学完整构造》定义 29 的术语；在链 W、链 X 与时空 $v_\tau$ 支内不使用“利润率”命名。
2. **形式化实例分析层：节点弦**。本层出方程、出定理、出严格恒等式与可复现数值／代数核验。凡模型内定理均标明前提，凡候选动力学方程均标明“条件模型／构造设定”，不冒充已由发生学或主模型离散规则唯一推出的物理定律。内部各子链之间的桥未闭合处，不得以一条链上的收敛定理去宣称另一条链也已收敛。
3. **诠释实例分析层：社会利润率**。仅作范畴对照与结构同构读法（例如资本积累中的集中—平均利润率趋向下降的社会机制，与节点弦链 P 中 $\bar\pi$ 的账本跳变方向作结构类比）。社会利润率**不供给**节点弦的任何摩擦核 $\mathcal K$、增益参数 $\lambda_\mathrm{avg}$、传递速率 $\gamma_{ij}$ 或温度参数；反之，节点弦链 W 证明的等权收敛定理也**不能**用来证明社会平均利润率趋向下降。

同时严格遵守《01_差异动力学》第 52、66、88、93 行登记的元语言语义（只作语义约定核对，不把该文当第一性依据）：

- ③ **平均化的对象是差异本身**，即偏差幅度收窄（在连续时间零均值偏差下对应 $g_X=\frac{d}{dt}\operatorname{Var}(X)<0$ 或离散对应差分 $g_X^{(n)}<0$），**不与“差异归零”合并**（存在非零残余涨落底时，差异收窄到非零平稳方差即属平均化完成态）；
- ④ **平均量 $\bar X$（均值／共同水平）的走向是逐实例读数**，不把“平均量下降”写成平均化的定义，也不把“平均量下降”直接等同于“差异收窄”。§1 将给这一语义边界提供链 P 上的精确代数证明与定量统计。

### 0.2 四条载体链分离表（拉通的前提是先划清桥位）

“差异动力学尚未拉通”的核心困难，在于库内同时存在四条都使用“平均化”一词、但状态空间与动力学变量不同的载体链。本文在展开推导前先将四条链严格分离；后文所谓“拉通”，指的是**给出元语言层各环节在每条链上的严格对应物、证明各链内部在明确前提下的严格定理，并给出跨链接口方程的精确形式与当前闭合状态**，绝不把四条链混写成同一条已闭合方程。

| 载体链 | 基本变量与状态空间 | 差异度／方差定义 | 平均化目标与残余 | 关键跨链桥现状 |
|:---|:---|:---|:---|:---|
| **链 P（账目比值链）** | $\pi_i=R_i^{H}/D_i$，$i\in V^\circ=\{j:D_j>0\}$（《数学完整构造》定义 29） | $\operatorname{Var}_V(\pi)=\frac{1}{\lvert V^\circ\rvert}\sum_{i\in V^\circ}(\pi_i-\bar\pi)^2$，$g_X^{(n)}$ 为离散差分（定义 29） | $\bar\pi=\frac{\sum_{V^\circ}R_i^{H}}{\sum_{V^\circ}D_i}$（$D$ 加权均值）；主模型离散规则**未给定独立的 $\pi_i\to\bar\pi$ 收敛核**（《节点弦及其差异动力学》缺口 9） | 与链 W 之间只有静态代数桥梁（T7／焊接关系），无把 $\pi_i$ 跳变映射为 $w_p$ 或 $v_p$ 演化的动力学方程 |
| **链 W（配对权重链）** | 配对权重 $w_p>0$（$p=1,\dots,10$，$10$ 类通道配对），或对数权重 $u_p=\ln w_p\in\mathbb R^{10}$ | 相对偏差 $u_p-\bar u$ 或 $w_p/\bar w-1$；破缺序参量 $\chi_{A_4}(w)$（本文 DF4.2 定义） | $w$ 形状向全等 $w_p=w_\mathrm{level}$ 收敛（$\iff$ $A_4$ 等边内积，T5、T10、本文 DF4）；共同水平 $w_\mathrm{level}$ 可独立升降 | T7（《通道层文稿》定理 T7）只给 $w\mapsto\Theta$ 的代数字典；$w_{ab}$ 取毛往来、层合并毛额还是净流的量纲与守恒口径仍属缺口 19 |
| **链 X（五通道零和流链）** | $x_i^{(\tau)}=P_i^{(\tau)}e_\text{产}-m_i^{(\tau)}e_\text{持}+I_i^{(\tau)}e_\text{收}-O_i^{(\tau)}e_\text{支}-R_i^{(\tau)}e_\text{余}\in H\subset\mathbb R^5$（定义 22、23），$H=\{x:\mathbf 1_5^{\mathsf T}x=0\}$ | 节点间差分二阶矩 $\mathcal Q=XL_\mathrm{gr}X^{\mathsf T}$（T6）或节点内相对于质心流的协方差 | 差异梯度收窄使 $\mathcal Q$ 减小；共同模 $\bar x$ 可独立存在与涨落 | $\mathcal Q$（节点对差分二阶矩）与节点收支张量 $T^{(\tau)}$、$\Xi_{ab}=G_{ab}+\delta_{ab}E_a$ 的跨层焊接未闭合（T10“不能推出什么”第 3 条、缺口 17、18、19） |
| **时空 $v_\tau$ 支** | 固有时流速 $v_\tau$、空间方差 $\mathcal V_{\bar v}=\operatorname{Var}(v_\tau)$（发生学第 ⑨ 阶相变 II 序参量） | $\mathrm{Var}(v_\tau)$（空间方差，相变 II 有序度指标） | 危机化后平均量被稀释、温度读数下行；残余底不为零（发生学第 474 行构造读法） | 从链 W／链 X 到 $\delta v_\tau$ 连续谱测度的定量映射未闭合（发生学 §1.7、§6.1、§7.1；缺口 20、21、23） |

**读表纪律**：链 P 的 $\bar\pi$ 下降、链 W 的 $w_p$ 等权收敛、时空 $v_\tau$ 支的温度读数变化，三者属于**不同状态空间中的不同观测量**。本文在 §1、§4、§3 分别证明它们各自成立的条件，在 §8 给出它们之间若要互推所必须满足的接口方程——在接口方程尚未由主模型规则闭合之前，不做跨链结论搬运。

### 0.3 定理编号、记号与“能推出什么／不能推出什么”格式

1. 本文定理独立编号为 **DF1–DF8**（含子号 DF1.1 等）与引理，不占、不改、不混用以下既有编号：
   - 《数学完整构造》的定义 1–33、命题 1–12、定理 1–3、规则 1–4、R1、R2；
   - 《通道层文稿》的定理 T1–T37、引理 T0；
   - 《接口文稿》的定理 J1–J7（其中 $J(5,2)$ 为 Johnson 结合方案记号）；
   - `01 差异动力学` 内的局部编号（如 D1–D5）。
2. 跨文档引用一律带文档简称前缀（如“《通道层文稿》定理 T4”或“T4（《通道层文稿》）”），绝不裸写“定理 3”造成主模型定理 3 与本文定理混淆。
3. 常用记号：
   - $\mathbf 1_5\in\mathbb R^5$、$\mathbf 1_{10}\in\mathbb R^{10}$ 为全 1 列向量，$J_5=\mathbf 1_5\mathbf 1_5^{\mathsf T}$，$I_n$ 为 $n$ 阶单位阵；
   - $K:=I_5-\frac15 J_5$ 为 $\mathbb R^5$ 到 $H$ 的正交投影阵（满足 $K^2=K$、$K^{\mathsf T}=K$、$K\mathbf 1_5=0$，在 $H$ 上限制为恒等算子）；
   - 配对指标集 $\mathcal P=\{(a,b):1\le a<b\le5\}$（$\lvert\mathcal P\rvert=10$），对边权向量 $w=(w_p)_{p\in\mathcal P}\in\mathbb R^{10}$，图拉普拉斯定义为 $L(w)=\sum_{a<b}w_{ab}(e_a-e_b)(e_a-e_b)^{\mathsf T}$，即对角元 $L(w)_{aa}=\sum_{b\ne a}w_{ab}=:d_a(w)$（加权度）、非对角元 $L(w)_{ab}=-w_{ab}$（$a\ne b$）；
   - 五通道重心超平面 $H=\{x\in\mathbb R^5:\sum_{a=1}^5x_a=0\}\cong\mathbb R^4$；$k_a:=e_a-\frac15\mathbf 1_5\in H$（$a=1,\dots,5$），$\sum_{a=1}^5 k_a=0$；$A_4$ 简单根取 $\alpha_r=e_r-e_{r+1}\in H$（$r=1,\dots,4$），其欧氏内积给出嘉当矩阵 $C_4=2I_4-A_{A_4}$，满足 $(C_4)_{rr}=2$、相邻 $(C_4)_{r,r+1}=(C_4)_{r+1,r}=-1$、其余为 $0$，$\det C_4=5$（与《通道层文稿》命题 7、定理 T10 完全一致）。
4. 每个 DF 定理末尾列出“**不能推出什么**”，显式封堵超出前提的外推。

---

## 1 链 P 的账目比值动力学：平均量跳变、方差解耦与非产出负定理

本节全部基于《数学完整构造》的既有定义与规则推导：定义 14（产出，$\Delta R_i=P_i-E_i$）、定义 15–16（增殖，$E_j=hk$，新节点出生层 $I_j^{(\tau)}=E_j$、$R_j^{(\tau)}=E_j$、不执行事件）、定义 19（连接，成功支付 $E_{i\to t}=\min(E_t,P_i)=E_t$，失败只记维持代价 $E_i$）、定义 22（五通道层流量与余额恒等式 $P_i^{(\tau)}+I_i^{(\tau)}=O_i^{(\tau)}+m_i^{(\tau)}+R_i^{(\tau)}$，$m_i^{(\tau)}=E_i\mathbf 1_{\{i\in A_\tau\}}$）、定义 29（$\pi_i=R_i^{H}/D_i$，$D_i=\sum_{\tau\in A_i}(E_i+O_i^{(\tau)})$，$V^\circ=\{i:D_i>0\}$，$\bar\pi=\frac{\sum_{V^\circ}R_i^{H}}{\sum_{V^\circ}D_i}$，$\operatorname{Var}_V(\pi)=\frac{1}{\lvert V^\circ\rvert}\sum_{V^\circ}(\pi_i-\bar\pi)^2$），以及规则 1–4（含 R1 删点）。

### 1.1 单节点余量—付出恒等式与参与集正性

**引理 DF1.1（单节点 $R+D$ 恒等式与 $1+\pi_i>0$）** 在主模型 H1、规则 1–4 与定义 14、16、19、22、29 下，对任意曾出生且当前存活的节点 $j\in V$（含根节点），记其历史累计余量 $R_j^{H}$（事件前写作 $R_j^{H,(-)}$，本节在不区分事件前后时简记 $R_j^{H}$）、累计付出分母 $D_j$、初始配额 $R_j^\mathrm{in}$（仅根节点 $R_\mathrm{root}^\mathrm{in}=h>0$，其余节点 $R_j^\mathrm{in}=0$）及跨全部层求和 $CPI_j:=\sum_{\tau}(P_j^{(\tau)}+I_j^{(\tau)})$，则

$$
D_j+R_j^{H}=R_j^\mathrm{in}+CPI_j.
$$

且当 $j$ 为根节点或由成功增殖出生的非根节点时，

$$
D_j+R_j^{H}\ge E_j>0.
$$

特别地，若 $j\in V^\circ$（即 $D_j>0$），则 $\pi_j=\frac{R_j^{H}}{D_j}$ 满足

$$
1+\pi_j=\frac{D_j+R_j^{H}}{D_j}>0,\qquad \pi_j>-1.
$$

**证明**。对每个曾出生的节点 $j$，把全部层（包括其执行事件的层、被回收到收入的层与出生层）的层余额恒等式 $R_j^{(\tau)}=P_j^{(\tau)}-m_j^{(\tau)}+I_j^{(\tau)}-O_j^{(\tau)}$ 累加。由定义 22 第 1018 行，未执行事件且非成功连接目标、非新生节点的层各通道流量为零；成功连接的目标节点 $t\notin A_\tau$ 满足 $m_t^{(\tau)}=O_t^{(\tau)}=P_t^{(\tau)}=0$、$I_t^{(\tau)}=E_t$、$R_t^{(\tau)}=E_t$；新生节点出生层同理满足 $m_j=O_j=P_j=0$、$I_j^{(\tau)}=R_j^{(\tau)}=E_j$。因此所有 $j\notin A_\tau$ 的非零流量层都满足 $m_j^{(\tau)}+O_j^{(\tau)}=0$ 且 $R_j^{(\tau)}=I_j^{(\tau)}$，而 $j\in A_\tau$ 时 $m_j^{(\tau)}=E_j$。对全部层求和得

$$
R_j^\mathrm{cum\,layer}=\sum_\tau R_j^{(\tau)}=\sum_\tau\bigl(P_j^{(\tau)}+I_j^{(\tau)}\bigr)-\sum_\tau\bigl(m_j^{(\tau)}+O_j^{(\tau)}\bigr)=CPI_j-\sum_{\tau\in A_j}\bigl(E_j+O_j^{(\tau)}\bigr)=CPI_j-D_j.
$$

加上初始配额 $R_j^\mathrm{in}$（根初态 $R_\mathrm{root}^{(0)}=R_\mathrm{root}^\mathrm{in}$ 且无层扣减，累加后恰为 $R_j^{H}=R_j^\mathrm{in}+\sum_\tau R_j^{(\tau)}$），移项即得 $D_j+R_j^{H}=R_j^\mathrm{in}+CPI_j$。又因 $P_j^{(\tau)}\ge0$、$I_j^{(\tau)}\ge0$ 对一切节点层成立（产出谱值 $P_j=h n_j>0$、回收收入 $I_j^{(\tau)}=E_t\ge0$、出生层收入 $I_j^{(\tau)}=E_j>0$），非根节点出生层至少贡献 $I_j^{(b)}=E_j>0$，根节点 $R_\mathrm{root}^\mathrm{in}=h=E_\mathrm{root}$，故 $D_j+R_j^{H}\ge E_j>0$。两端除以 $D_j>0$ 即得 $1+\pi_j>0$。$\square$

**自检**。上述 $D_j+R_j^{H}=R_j^\mathrm{in}+\sum_\tau(P_j^{(\tau)}+I_j^{(\tau)})$ 在 B 组全部 400 个随机种子、全部存活步共 **87,461 步**逐节点用精确整数算术断言通过，零误差（其中幸存子样本内前后 $V^\circ$ 非空参与均值统计的 **86,284 步**连同商跳变恒等式逐条 `Fraction` 断言通过）。全局总账恒等式

$$
\sum_{i\in V_n}R_i^{H}=E_\mathrm{root}+\sum_{\tau=1}^{n}\sum_{i\in A_\tau}\bigl(P_i^{(\tau)}-m_i^{(\tau)}\bigr)-\sum_{\tau=1}^{n}W_\tau
$$

（《数学完整构造》第 1114–1118 行，$W_\tau$ 为删点注销余额）亦在同批 87,461 步全部精确成立（含删点步 $W_\tau\ne0$ 的情形）。

### 1.2 连续时间条件模型与离散跳变中的 $D$ 权重漂移协方差项

《数学完整构造》定理 3（共享核守恒律）给出在**成员集与 $D_i$ 不变**前提下的连续时间平均量守恒；本定理把该守恒律成立的前提放宽到 $D_i$ 可变、$V^\circ$ 可变的一般情形，精确写出守恒律之外的全部修正项，从而说明**主模型离散路径上定理 3 的守恒前提为什么几乎步步失效**。

**定理 DF1.2（平均量的权重漂移—协方差精确分解）**

1. **连续时间开区间版**（条件模型读法，对应定理 3 的连续极限设定）：设 $I\subset\mathbb R_{>0}$ 为开区间，其上 $V^\circ$ 恒定、$D_i(t)>0$ 且可微、$R_i^{H}(t)$ 可微，记 $D_\mathrm{tot}(t)=\sum_{i\in V^\circ}D_i(t)>0$，$\bar\pi(t)=\frac{R_\mathrm{tot}(t)}{D_\mathrm{tot}(t)}$。则

$$
\frac{d\bar\pi}{dt}=\frac{1}{D_\mathrm{tot}}\Bigl[\sum_{i\in V^\circ}D_i\dot\pi_i+\sum_{i\in V^\circ}(\pi_i-\bar\pi)\,\dot D_i\Bigr]
=\underbrace{\frac{1}{D_\mathrm{tot}}\sum_{i\in V^\circ}D_i\dot\pi_i}_{\text{比率内禀漂移}}+\underbrace{\frac{\lvert V^\circ\rvert}{D_\mathrm{tot}}\operatorname{Cov}_{V^\circ}(\pi,\dot D)}_{D\text{ 尺度漂移\text{—}均值协方差修正项}},
$$

其中 $\operatorname{Cov}_{V^\circ}(\pi,\dot D):=\frac{1}{\lvert V^\circ\rvert}\sum_{i\in V^\circ}(\pi_i-\bar\pi)\dot D_i$（非 $D$ 加权协方差）。特别地，共享核条件 $\sum_{i\in V^\circ}D_i\dot\pi_i=0$ 成立时仍有

$$
\frac{d\bar\pi}{dt}=\frac{1}{D_\mathrm{tot}}\sum_{i\in V^\circ}\dot D_i(\pi_i-\bar\pi),
$$

仅当 $\sum_{i\in V^\circ}\dot D_i(\pi_i-\bar\pi)=0$（例如全部 $\dot D_i=0$，或 $\dot D_i$ 与 $\pi_i-\bar\pi$ 不相关加权相消）时 $\dot{\bar\pi}=0$。

2. **离散全局步精确跳变版（主模型原生）**：设第 $n$ 步前后 $V^{-\circ}:=V_{n-1}^\circ$ 与 $V^{+\circ}:=V_n^\circ$ 均非空，$D^-=\sum_{i\in V^{-\circ}}D_i^{(-)}>0$，$D^+=\sum_{i\in V^{+\circ}}D_i^{(+)}>0$。则恒有

$$
\Delta\bar\pi:=\bar\pi^{+}-\bar\pi^{-}=\frac{\Delta R-\bar\pi^{-}\Delta D}{D^{+}}=\frac{\Delta R_\mathrm{all}^{(\circ)}-\bar\pi^{-}\Delta D_\mathrm{all}^{(\circ)}}{D^{+}},
$$

其中 $\Delta R=\sum_{i\in V^{+\circ}}R_i^{H,(+)}-\sum_{i\in V^{-\circ}}R_i^{H,(-)}$，$\Delta D=D^{+}-D^{-}$。进一步，若**无 $V^\circ$ 成员进出**（$V^{+\circ}=V^{-\circ}=V^\circ$）且非删点步，则 $n_\circ:=\lvert V^\circ\rvert$ 不变，且有精确分解

$$
\Delta\bar\pi=\frac{1}{D^{+}}\Bigl[\underbrace{\sum_{i\in V^\circ}D_i^{+}\,\Delta\pi_i}_{\text{比率内禀漂移}}+\underbrace{\sum_{i\in V^\circ}\Delta D_i\,(\pi_i^{(-)}-\bar\pi^{-})}_{\Delta D\text{ 权重漂移协方差修正项}}\Bigr],
$$

其中 $\Delta D_i=D_i^{(+)}-D_i^{(-)}$，$\Delta\pi_i=\pi_i^{(+)}-\pi_i^{(-)}$，$D_i^{+}\pi_i^{(+)}=R_i^{H,(+)}$。

**证明**。

1. 连续版：由 $R_\mathrm{tot}=\sum D_i\pi_i$ 对 $t$ 求导得 $\dot R_\mathrm{tot}=\sum(\dot D_i\pi_i+D_i\dot\pi_i)$。又 $\frac{d}{dt}(R_\mathrm{tot}/D_\mathrm{tot})=(\dot R_\mathrm{tot}D_\mathrm{tot}-R_\mathrm{tot}\dot D_\mathrm{tot})/D_\mathrm{tot}^2$，分子等于 $\sum_i D_i\dot\pi_i D_\mathrm{tot}+\sum_i\dot D_i(\pi_i D_\mathrm{tot}-R_\mathrm{tot})$；括号内 $\pi_i D_\mathrm{tot}-R_\mathrm{tot}=D_\mathrm{tot}(\pi_i-\bar\pi)$，除以 $D_\mathrm{tot}^2$ 即得第一式；把 $\sum_i(\pi_i-\bar\pi)\dot D_i$ 写成 $\lvert V^\circ\rvert\operatorname{Cov}_{V^\circ}(\pi,\dot D)$ 用到 $\sum_i(\pi_i-\bar\pi)=0$（减去常数 $\overline{\dot D}$ 不改变总和）即得第二式。
2. 离散版：由 $\bar\pi^{+}=R_\mathrm{tot}^{+}/D^{+}$、$\bar\pi^{-}=R_\mathrm{tot}^{-}/D^{-}$ 通分，得 $D^{+}\Delta\bar\pi=(R_\mathrm{tot}^{+}-R_\mathrm{tot}^{-})-\bar\pi^{-}(D^{+}-D^{-})=\Delta R-\bar\pi^{-}\Delta D$。在无 $V^\circ$ 进出时，$\Delta R=\sum_{i\in V^\circ}(D_i^{+}\pi_i^{(+)}-D_i^{-}\pi_i^{(-)})$。利用恒等式 $D_i^{+}\pi_i^{(+)}-D_i^{-}\pi_i^{(-)}=D_i^{+}\Delta\pi_i+(\Delta D_i)\pi_i^{(-)}$（直接展开右边 $=D_i^{+}(\pi_i^{(+)}-\pi_i^{(-)})+(D_i^{+}-D_i^{-})\pi_i^{(-)}=D_i^{+}\pi_i^{(+)}-D_i^{-}\pi_i^{(-)}$），并对 $\sum_i(\Delta D_i)\pi_i^{(-)}$ 减去零和项 $\bar\pi^{-}\sum_i\Delta D_i$（因为 $\sum_{i\in V^\circ}(\pi_i^{(-)}-\bar\pi^{-})=0$ 与 $\sum_i D_i^{-}(\pi_i^{(-)}-\bar\pi^{-})=0$ 给出 $\sum_i(\Delta D_i)\bar\pi^{-}$ 移项相消）：
   $$
   \sum_i\bigl[D_i^{+}\Delta\pi_i+\Delta D_i(\pi_i^{(-)}-\bar\pi^{-})\bigr]=\sum_i D_i^{+}\Delta\pi_i+\sum_i\Delta D_i\,\pi_i^{(-)}-\bar\pi^{-}\Delta D.
   $$
   再注意 $\Delta R-\bar\pi^{-}\Delta D=\sum_i(D_i^{+}\pi_i^{(+)}-D_i^{-}\pi_i^{(-)})-\bar\pi^{-}\Delta D$，以及 $\sum_i D_i^{+}(\pi_i^{(-)}-\bar\pi^{-})=\sum_i(D_i^{-}+\Delta D_i)(\pi_i^{(-)}-\bar\pi^{-})=\sum_i\Delta D_i(\pi_i^{(-)}-\bar\pi^{-})$（用到 $D_i^{-}$ 加权和 $\sum_i D_i^{-}(\pi_i^{(-)}-\bar\pi^{-})=0$），故
   $$
   \sum_i D_i^{+}\Delta\pi_i+\sum_i\Delta D_i(\pi_i^{(-)}-\bar\pi^{-})=\sum_i D_i^{+}(\pi_i^{(+)}-\bar\pi^{-})=\sum_i D_i^{+}\pi_i^{(+)}-\bar\pi^{-}\sum_i D_i^{+}=\Delta R-\bar\pi^{-}\Delta D.
   $$
   两端除以 $D^{+}$ 即得离散分解式。$\square$

**命题意义（对主模型定理 3 前提的精确修正）**。在主模型离散规则下，源节点每执行一次非删点事件就有 $m_i^{(\tau)}=E_i>0$，故 $\Delta D_i=m_i^{(\tau)}+O_i^{(\tau)}\ge E_i>0$。因此定理 3 赖以成立的两个前提——“成员集 $V^\circ$ 不变”与“各节点 $D_i$ 不变”——在主模型真实离散路径上**不同时成立**：即便存在某种内部机制使 $\sum D_i\Delta\pi_i=0$，只要 $\Delta D_i>0$ 且 $\pi_i$ 不全等，权重漂移修正项依然非零。B 组实测：在无 $V^\circ$ 进出的非删点步中，协方差修正项 $\sum\Delta D_i(\pi_i^{(-)}-\bar\pi^{-})\ne0$ 的步数高达 **58,180 步**；同时幸存轨迹内新节点从 $D=0$ 首次执行事件跨入 $V^\circ$（携带存量余量 $R_j^{H}$ 整体进入分子）累计发生 **14,505 次**。这说明**共享核守恒律不能直接在主模型离散事件序列上闭合出 $\dot{\bar\pi}=0$ 或 $\bar\pi\to$ 常数**（主模型缺口 9、12、27 与《节点弦及其差异动力学》第 12、27 条的修正项未闭合问题与此精确对应）。

**不能推出什么**：DF1.2 只是平均值 $\bar\pi$ 的恒等式分解，既未给出 $\pi_i$ 自身向 $\bar\pi$ 收敛的机制（③ 平均化动力学），也未给出方差 $\operatorname{Var}(\pi)$ 的变化方向。

### 1.3 主模型离散事件的 $\Delta\bar\pi$ 精确闭式与符号分类定理

**定理 DF1.3（无 $V^\circ$ 进出非删点步上的分类闭式与符号判据）** 设第 $n$ 步为非删点步，满足 $V^{+\circ}=V^{-\circ}=V^\circ\ne\varnothing$，且按规则 1 选中的源节点为 $i$。记 $E_i=hF_i>0$、$\widetilde R_i=R_i^{H,(-)}-E_i$、$D^-=D_\mathrm{tot}^{(-)}>0$、$\bar\pi^{-}=R_\mathrm{tot}^{H,(-)}/D^{-}$。由引理 DF1.1 与 $D_i^{(-)}>0$，必有 $1+\bar\pi^{-}>0$。则各类事件的精确跳变闭式与符号判据如下：

1. **产出（produce）**：设源节点固定产出谱值为 $P_i$。则 $V^\circ$ 上总余量与总付出增量精确为 $\Delta R_\mathrm{tot}=P_i-E_i$、$\Delta D_\mathrm{tot}=E_i$，从而

$$
\Delta\bar\pi=\frac{P_i-(1+\bar\pi^{-})E_i}{D^{-}+E_i}
=\frac{E_i}{D^{-}+E_i}\Bigl(\frac{P_i-E_i}{E_i}-\bar\pi^{-}\Bigr).
$$

因分母 $D^{-}+E_i>0$ 严格为正，成立充要符号判据：

$$
\Delta\bar\pi>0\iff P_i>(1+\bar\pi^{-})E_i\iff \frac{P_i-E_i}{E_i}>\bar\pi^{-},
$$

$\Delta\bar\pi=0$ 与 $\Delta\bar\pi<0$ 分别对应等号与反向不等号（即**产出提高平均利润率的充要条件是该节点净产出率 $\frac{P_i-E_i}{E_i}$ 高于当前平均利润率 $\bar\pi^{-}$**）。

2. **增殖失败（pro_fail）与连接失败（con_fail）**：两者对账本的作用完全相同——只记源节点维持代价 $E_i$，不产生新节点、不产生节点间收入。故在无 $V^\circ$ 进出下 $\Delta R_\mathrm{tot}=-E_i$、$\Delta D_\mathrm{tot}=E_i$，精确成立

$$
\Delta\bar\pi=-\frac{(1+\bar\pi^{-})E_i}{D^{-}+E_i}<0
\qquad\text{（无条件严格负定理，无例外）}.
$$

3. **增殖成功（pro_success）**：设新生节点为 $j$，其频率偏离 $k=F_j\in\mathbb Z_{>0}$、固有代价 $E_j=hk>0$（核验取 $h=1$ 记账单位，$E_j=k$）。源节点支付维持 $m_i=E_i$ 与前向边支出 $O_i=E_j$，其 $\Delta R_i=-(E_i+E_j)$、$\Delta D_i=E_i+E_j$；新生节点 $j$ 出生层 $D_j=0$，故 **$j\notin V^{+\circ}$**（这正是“无 $V^\circ$ 成员进出”自动包含的情形：新生节点在出生层从不进入 $V^\circ$）。因此新生节点携带的出生余量 $R_j^{H}=E_j$ **不进入 $\bar\pi^{+}$ 的分子 $\sum_{V^{+\circ}}R_i^{H}$**，只有源节点的扣减进入。精确成立

$$
\Delta R_\mathrm{tot}=-(E_i+E_j),\qquad \Delta D_\mathrm{tot}=E_i+E_j,
$$

$$
\Delta\bar\pi=-\frac{(1+\bar\pi^{-})(E_i+E_j)}{D^{-}+E_i+E_j}<0
\qquad\text{（无条件严格负定理，无例外）}.
$$

4. **连接成功（con_success）**：设选中目标 $t\in\mathcal E_i^\circ$（$t\ne i$，$E_t\le\min(P_i,\widetilde R_i)$），在无 $V^\circ$ 进出下特别地 $t\in V^{-\circ}$（$D_t^{(-)}>0$）。源节点 $i$ 满足 $\Delta R_i=-(E_i+E_t)$、$\Delta D_i=E_i+E_t$；目标节点 $t$ 本步未执行事件（$t\notin A_\tau$），故 $m_t^{(\tau)}=O_t^{(\tau)}=0$，只收收入 $I_t^{(\tau)}=E_t$、层余量 $R_t^{(\tau)}=E_t$，其 $D_t$ **不变**（$\Delta D_t=0$）而 $R_t^{H}$ 增加 $E_t$。合计

$$
\Delta R_\mathrm{tot}=(-E_i-E_t)+E_t=-E_i,\qquad \Delta D_\mathrm{tot}=E_i+E_t,
$$

$$
\Delta\bar\pi=-\frac{E_i+\bar\pi^{-}(E_i+E_t)}{D^{-}+E_i+E_t}
=-\frac{(1+\bar\pi^{-})E_i+\bar\pi^{-}E_t}{D^{-}+E_i+E_t}.
$$

由此得**无条件成立的充要符号判据**：

$$
\Delta\bar\pi<0\iff E_i+\bar\pi^{-}(E_i+E_t)>0
\iff \bar\pi^{-}>-\frac{E_i}{E_i+E_t}.
$$

特别地，只要 $\bar\pi^{-}\ge0$（均值非负），就有**无条件严格 $\Delta\bar\pi<0$**；即便 $\bar\pi^{-}<0$，只要 $\bar\pi^{-}>-\frac{E_i}{E_i+E_t}$（注意由 $1+\bar\pi^{-}>0$ 与 $\frac{E_i}{E_i+E_t}\in(0,1)$，该充分负值区间非空）也严格为负。反之，当 $\bar\pi^{-}<-\frac{E_i}{E_i+E_t}$ 时 $\Delta\bar\pi>0$，等号时 $\Delta\bar\pi=0$。因此**不能把连接成功在所有可能状态下的 $\Delta\bar\pi$ 写成无条件负定理**；在 $\bar\pi^{-}\ge0$ 区间内它是无条件严格负的。

**证明**。四条闭式均由通用层恒等式直接代数代入得到：在无 $V^\circ$ 进出非删点步上，由 $R_j^{H,(+)}-R_j^{H,(-)}=P_j^{(\tau)}-m_j^{(\tau)}+I_j^{(\tau)}-O_j^{(\tau)}$ 与 $D_j^{(+)}-D_j^{(-)}=m_j^{(\tau)}+O_j^{(\tau)}$（后式对 $j\notin A_\tau$ 亦成立，因非执行节点 $m_j=O_j=0$），对 $j\in V^\circ$ 求和得

$$
\Delta R_\mathrm{tot}=\sum_{j\in V^\circ}\bigl(P_j^{(\tau)}+I_j^{(\tau)}-O_j^{(\tau)}-m_j^{(\tau)}\bigr),\qquad \Delta D_\mathrm{tot}=\sum_{j\in V^\circ}\bigl(m_j^{(\tau)}+O_j^{(\tau)}\bigr).
$$

- 产出：$V^\circ$ 内只有源节点非零（$P_i^{(\tau)}=P_i$，$m_i^{(\tau)}=E_i$，其余为 0），代入得 $\Delta R_\mathrm{tot}=P_i-E_i$、$\Delta D_\mathrm{tot}=E_i$；
- 增殖／连接失败：$V^\circ$ 内只有源节点 $m_i^{(\tau)}=E_i$ 非零，代入得 $(\Delta R_\mathrm{tot},\Delta D_\mathrm{tot})=(-E_i,E_i)$；
- 增殖成功：$V^\circ$ 内源节点贡献 $-E_i-E_j$ 与 $E_i+E_j$；新生节点 $j$ 虽有 $I_j^{(\tau)}=E_j$，但 $D_j=0$ 使 $j\notin V^{+\circ}$，故求和指标集 $V^\circ=V^{-\circ}=V^{+\circ}$ 不含 $j$，新生节点收入不进入 $V^\circ$ 求和。代入得 $(\Delta R_\mathrm{tot},\Delta D_\mathrm{tot})=(-(E_i+E_j),E_i+E_j)$；
- 连接成功：$V^\circ$ 内源节点 $(-m_i-O_i,\ m_i+O_i)=(-(E_i+E_t),\ E_i+E_t)$ 与目标节点 $(I_t^{(\tau)},\ 0)=(E_t,0)$ 相加，$E_t$ 在 $\Delta R_\mathrm{tot}$ 中严格相消，得 $(\Delta R_\mathrm{tot},\Delta D_\mathrm{tot})=(-E_i,E_i+E_t)$。

最后代入 DF1.2 离散跳变通式 $\Delta\bar\pi=\frac{\Delta R_\mathrm{tot}-\bar\pi^{-}\Delta D_\mathrm{tot}}{D^{-}+\Delta D_\mathrm{tot}}$（分母 $D^{-}+\Delta D_\mathrm{tot}=D^{+}>0$），整理分子即得上述全部闭式。各符号判据只需把不等式乘上严格正的分母 $D^{+}$ 即得等价性。$\square$

**自检**。B 组核验在 `simulate_one` 内对上述五条闭式与三类充要符号判据（产出 `>0` 判据及闭式相等、pro_fail/con_fail/pro_success 严格闭式、con_success 精确闭式与充要判据 `(dbar<0)==(pbar_prev>-E_i/(E_i+E_t))`）逐事件用 `Fraction` 精确断言，结果 **22,454 / 14,940 / 2,697 / 17,117 / 1,662 次全部通过，零反例**。

### 1.4 $V^\circ$ 进出、R1 删点与方差跳变的中心化恒等式：为什么平均量下降不等于差异收窄

**引理 DF1.3'（参与集进出与 R1 删点的边界项公式）**

1. **删点步（R1）**：设第 $n$ 步删去子树 $T_i$（$T_i\subseteq V_{n-1}$），剩余存活集 $V'=V_{n-1}\setminus T_i$。记删点前参与集 $V^{-\circ}$ 中被删子集与留存子集分别为 $V^\circ_\mathrm{del}=V^{-\circ}\cap T_i$ 与 $V^\circ_\mathrm{keep}=V^{-\circ}\setminus T_i$，并记 $R_\mathrm{del}^\circ=\sum_{v\in V^\circ_\mathrm{del}}R_v^{H,(-)}$、$D_\mathrm{del}^\circ=\sum_{v\in V^\circ_\mathrm{del}}D_v^{(-)}$。删点步无新执行事件、无新层流量（$A_\tau=\varnothing$，规则 4 第 4 条），故留存节点 $R_v^{H},D_v$ 不变；若 $V^{-\circ}_\mathrm{keep}\ne\varnothing$，则

$$
\bar\pi^{+}=\frac{R_\mathrm{tot}^{H,(-)}-R_\mathrm{del}^\circ}{D^{-}-D_\mathrm{del}^\circ},\qquad
\bar\pi^{+}-\bar\pi^{-}=\frac{D_\mathrm{del}^\circ\,(\bar\pi^{-}-\bar\pi_\mathrm{del}^\circ)}{D^{+}},
$$

其中 $\bar\pi_\mathrm{del}^\circ:=\frac{R_\mathrm{del}^\circ}{D_\mathrm{del}^\circ}$ 为被删参与节点的 $D$ 加权平均利润率（若 $V^\circ_\mathrm{del}=\varnothing$ 即 $D_\mathrm{del}^\circ=0$，则 $\Delta\bar\pi=0$）。因此：

$$
\Delta\bar\pi>0\iff \bar\pi_\mathrm{del}^\circ<\bar\pi^{-}\quad\text{（被删参与子树的平均利润率低于整体均值时，剩余均值被拉高）}.
$$

2. **一般成员进出（非删点）**：把 $V^{+\circ}\triangle V^{-\circ}$ 分成新进入集 $E_\mathrm{in}=V^{+\circ}\setminus V^{-\circ}$ 与退出集 $E_\mathrm{out}=V^{-\circ}\setminus V^{+\circ}$（含删点移除节点），记 $R_\mathrm{in}=\sum_{E_\mathrm{in}}R_v^{H,(+)}$、$D_\mathrm{in}=\sum_{E_\mathrm{in}}D_v^{(+)}$ 及 $R_\mathrm{out}=\sum_{E_\mathrm{out}}R_v^{H,(-)}$、$D_\mathrm{out}=\sum_{E_\mathrm{out}}D_v^{(-)}$，留存集 $S=V^{+\circ}\cap V^{-\circ}$ 上节点账目变化 $\Delta R_S,\Delta D_S$。则精确成立

$$
\Delta\bar\pi=\frac{\Delta R_S+\bar\pi^{-}\Delta D_S+(R_\mathrm{in}-\bar\pi^{-}D_\mathrm{in})-(R_\mathrm{out}-\bar\pi^{-}D_\mathrm{out})}{D^{+}}.
$$

其中 $\sum_{v\in E_\mathrm{in}}R_v^{H,(+)}(1-\dots)$ 形式的边界项 $R_\mathrm{in}-\bar\pi^{-}D_\mathrm{in}=\sum_{v\in E_\mathrm{in}}D_v^{(+)}(\pi_v^{(+)}-\bar\pi^{-})$ 明确表示：**新跨入 $V^\circ$ 的节点若携带的存量余量比率高（新节点首次执行前已积累 $R_v^{H}=E_v$ 而 $D_v^{(+)}$ 尚小，或高 $\pi$ 节点新进入 $D_i>0$），会一次性改变 $\bar\pi$ 而与平均化无关**。

**证明**。1 由 $R_\mathrm{tot}^{H,(-)}=R_\mathrm{keep}^\mathrm{tot}+R_\mathrm{del}^\circ$、$D^{-}=D_\mathrm{keep}^\mathrm{tot}+D_\mathrm{del}^\circ$ 直接通分：分子 $(R_\mathrm{tot}^{H,(-)}-R_\mathrm{del}^\circ)D^{-}-R_\mathrm{tot}^{H,(-)}(D^{-}-D_\mathrm{del}^\circ)=R_\mathrm{tot}^{H,(-)}D_\mathrm{del}^\circ-R_\mathrm{del}^\circ D^{-}$ 再化简（或直接对 $\frac{A-a}{B-b}-\frac AB=\frac{A b-aB}{B(B-b)}=\frac{B}{B-b}\frac{b}{B}(\frac AB-\frac ab)$ 代入 $A=R_\mathrm{tot}^{H,(-)},B=D^{-},a=R_\mathrm{del}^\circ,b=D_\mathrm{del}^\circ$ 得 $\frac{D_\mathrm{del}^\circ}{D^{+}}(\bar\pi^{-}-\bar\pi_\mathrm{del}^\circ)$），乘上正分母即得判据。2 把总和差按 $S$、$E_\mathrm{in}$、$E_\mathrm{out}$ 三不相交块拆开后代入 DF1.2 商跳变式并通分即得。$\square$

**方差跳变的中心化精确恒等式**：

**定理 DF1.4（$V^\circ$ 不变非删点步上平均量与方差解耦定理）** 在无 $V^\circ$ 进出非删点步上（$\lvert V^\circ\rvert=n_\circ$ 不变），定义节点比率的中心化跳变 $\delta_i:=\Delta\pi_i-\Delta\bar\pi$（满足 $\frac{1}{n_\circ}\sum_{i\in V^\circ}\delta_i=0$），则离散差异增长量 $g_X^{(n)}=\Delta\operatorname{Var}_V(\pi)$ 精确满足

$$
\Delta\operatorname{Var}_V(\pi)
=\frac{1}{n_\circ}\sum_{i\in V^\circ}\bigl[\delta_i^{2}+2(\pi_i^{(-)}-\bar\pi^{-})\,\delta_i\bigr]
=\frac{1}{n_\circ}\sum_{i\in V^\circ}\delta_i^{2}+\frac{2}{n_\circ}\sum_{i\in V^\circ}(\pi_i^{(-)}-\bar\pi^{-})(\Delta\pi_i-\Delta\bar\pi).
$$

因此：

1. **$\Delta\bar\pi<0$ 与 $\Delta\operatorname{Var}_V(\pi)<0$（即 $g_X^{(n)}<0$）彼此不能互推**：跳变公式的符号只由 $\Delta R_\mathrm{tot}-\bar\pi^{-}\Delta D_\mathrm{tot}$ 决定，而方差收窄取决于**中心化相对位移 $\delta_i=\Delta\pi_i-\Delta\bar\pi$ 是否让各节点靠近新均值**。由于 $-\Delta\bar\pi$ 对全部节点加上同一个常数平移，当 $\Delta\bar\pi$ 本身很大（例如大幅扣减余量把均值急剧拉低）时，原本低于均值的节点即便自身 $\Delta\pi_i<0$，其相对新均值的位置也可能反而偏离得更远。
2. **纯代数反例（证明 $\Delta\bar\pi<0$ 不蕴含 $g_X<0$）**：取 $n_\circ=2$，事件前 $\pi^{-}=(0,10)$，则 $\bar\pi^{-}=5$，$\operatorname{Var}^{-}=\frac{25+25}{2}=25$。取跳变 $\Delta\pi=(-6,4)$，则 $\Delta\bar\pi=-1<0$（平均量严格下降），事件后 $\pi^{+}=(-6,14)$，$\bar\pi^{+}=4$，而

$$
\operatorname{Var}^{+}=\frac{(-6-4)^2+(14-4)^2}{2}=\frac{100+100}{2}=100=4\operatorname{Var}^{-}.
$$

方差放大到原来的 4 倍（$g_X=+75>0$）。此例虽不声称对应某一条合法主模型规则序列，但严格证明了“$\Delta\bar\pi<0$ 时必有 $g_X<0$”这一命题在纯代数上为**假**；其逆命题“$g_X<0$（方差缩小）时必有 $\Delta\bar\pi<0$（均值下降）”同样为**假**——逆命题反例（方差缩小而均值上升，$g_X<0,\ \Delta\bar\pi>0$）：仍取 $n_\circ=2$，令 $\pi^{-}=(-10,10)$（均值 $0$、方差 $100$），$\Delta\pi=(20,-4)$，则 $\pi^{+}=(10,6)$，均值 $\bar\pi^{+}=8$（$\Delta\bar\pi=+8>0$），方差 $\operatorname{Var}^{+}=\frac{2^2+(-2)^2}{2}=4$（由 $100$ 降至 $4$，$g_X<0$）。

**证明**。由 $\pi_i^{(+)}-\bar\pi^{+}=(\pi_i^{(-)}-\bar\pi^{-})+(\Delta\pi_i-\Delta\bar\pi)=a_i+\delta_i$，平方展开 $\frac{1}{n_\circ}\sum_i(b_i^2-a_i^2)=\frac{1}{n_\circ}\sum_i(\delta_i^2+2a_i\delta_i)$ 即得第一等式；第二项直接代入 $\delta_i$ 定义。$\square$

### 1.5 主模型规则下的蒙特卡洛检验（给定运行模板假设，非第一性证明）

**运行模板声明**：本节模拟严格采用《数学完整构造》规则 1–4、R1 与定义 14–29，仅对规则标为待推的核采用**可运行模板假设**（主模型第 951 行明写均匀调度“只是可运行的最简模板，不作为已由理论推出的结论”）：全局均匀调度 $\kappa_\mathrm{sch}=1/\lvert V\rvert$；目标选择核 $\mu_{i\to t}$ 在候选集 $\mathcal E_i^\mathrm{c}$ 上均匀分布，每个连接事件先在 $\mathcal E_i^\mathrm{c}$ 抽唯一目标 $t$ 再判定 $t\in\mathcal E_i^\circ$（符合定义 18–19，不先判成功再抽）；初始单根 $F_\mathrm{root}=1$、$R_\mathrm{root}^\mathrm{in}=h$、$P=hn$ 按能量幂律 $\sigma_E=1.6$ 抽取；频率涨落幂律参数 $\sigma=2.0$，$\varepsilon=0.05$，$\lambda=0.02$，$q^{(0)}=(1/3,1/3,1/3)$，$h=1$ 记账单位。所有 $R,D,P,I,O$ 账目量用精确整数运算，$\bar\pi$ 与跳变恒等式用 `Fraction` 精确核验；$\operatorname{Var}(\pi)$ 与 $g_X$ 用双精度浮点计算（只作统计量，不作严格符号断言）。共跑 400 个独立随机种子，每种子最多 4000 步。

**初态吸收核验（再现《数学完整构造》第 888 行原初节点推论）**：400 个种子中存活步数中位数为 **2**，**79.0%（316/400）** 的轨迹在存活 $\le3$ 步内灭绝进入空图吸收态 $\partial$。这精确复现主模型第 888 行的预言：根初态可动用余量 $\widetilde R_\mathrm{root}=0$、$K_\mathrm{root}=0$、$\mathcal E_\mathrm{root}^\mathrm{c}=\varnothing$，若首事件非产出则必失败扣维持 $h$ 使下一步 $\widetilde R_\mathrm{root}=-h<0$ 触发 R1。为观察长期账本统计，取存活步数 $\ge150$ 的**幸存轨迹子样本**（共 **25 条**，合计 **86,289 步**，单条最长 4000 步）作事件类型分层统计——**必须注意：只对幸存轨迹统计本身带有条件选择偏差，不能当成无条件遍历定态分布**。

**幸存轨迹内各事件类型实测与 DF1.3／DF1.4 核验表**：

| 事件类型 | 事件次数 $n$ | 平均 $\Delta\bar\pi$ | 全样本 $\Delta\bar\pi<0$ 占比 | 平均 $\Delta\operatorname{Var}$ | $g_X<0$（方差收窄）占比 | 无 $V^\circ$ 进出步闭式／判据通过数 | 无 $V^\circ$ 进出步实测 $\Delta\bar\pi<0$ 数 |
|:---|:---|:---|:---|:---|:---|:---|:---|
| 产出 produce | 27,253 | $+0.01691$ | 0.280 | $+3.358796$ | 0.592 | 22,454 / 22,454 | 4,318 / 22,454 |
| 增殖成功 pro_success | 15,264 | $-0.06111$ | 1.000 | $-3.287937$ | 0.455 | 14,940 / 14,940 | 14,940 / 14,940 |
| 增殖失败 pro_fail | 7,227 | $-0.01591$ | 0.995 | $-1.724039$ | 0.475 | 2,697 / 2,697 | 2,697 / 2,697 |
| 连接成功 con_success | 17,788 | $-0.01069$ | 0.998 | $-2.904668$ | 0.526 | 17,117 / 17,117 | 17,117 / 17,117 |
| 连接失败 con_fail | 5,818 | $-0.05334$ | 0.999 | $-2.028053$ | 0.516 | 1,662 / 1,662 | 1,662 / 1,662 |
| R1 删点 delete | 12,909 | $+0.02019$ | 0.004 | $+2.770633$ | 0.268 | —（不适用） | —（不适用） |

此外实测得：con_success 的 17,117 个无 $V^\circ$ 进出步上，事件前平均利润率 $\bar\pi^{-}$ 的最小值为 **$0.10932>0$**，全部落在定理 DF1.3 第 4 条的 $\bar\pi^{-}\ge0$ 严格负区间内，因此全部 $17,117$ 步实测 $\Delta\bar\pi<0$；而全样本 con_success 的 $\Delta\bar\pi<0$ 占比为 $0.998$（其余 $0.002$ 的非负跳变发生在有 $V^\circ$ 成员进出的边界步，由引理 DF1.3' 的边界项解释）。同理 pro_fail、con_fail 全样本中不到 $0.5\%$ 的非负跳变亦来自 $V^\circ$ 进出边界（主要是失败节点自身跨入 $V^\circ$ 的边界贡献），在无进出子集内为 $100\%$ 严格负。

**由表直接读出的四条硬结论**：

1. **主模型离散规则本身不产生单调的 $\pi_i$ 向 $\bar\pi$ 收敛**。在无 $V^\circ$ 进出的非删点步上，维持代价与非产出扣减系统性地压低 $D$ 加权平均 $\bar\pi$（三种非产出事件无条件压低 $\bar\pi$，连接成功实测亦全压低）；平均量下降主要是**维持／支出代价对分子分母的机械侵蚀**，不是各节点向共同均值靠拢的证明。
2. **平均量 $\bar\pi$ 的持续下行与 ③ 平均化（方差收窄 $g_X<0$）严重解耦**。增殖成功在全部 14,940 个无进出步上 100% 压低 $\bar\pi$，但在全部样本中只有 **45.5%** 使方差收窄（即 $54.5\%$ 的增殖成功步方差非减）；连接成功 $99.8\%$ 压低 $\bar\pi$，方差收窄比例仅为 **52.6%**（几乎与抛硬币无异）；产出操作中 $72.0\%$ 全样本步骤 $\Delta\bar\pi\ge0$，同时 $g_X<0$ 占比为 $59.2\%$。**“利润率均值下降”既不是“差异收窄”的充分条件，也不是必要条件**。
3. **R1 删点是逆向幸存者偏差放大器**。12,909 次删点事件中，$\Delta\bar\pi<0$ 的只占 **0.4%**（即 **99.6%** 的删点步剩余平均利润率非减／被拉高），平均 $\Delta\bar\pi=+0.02019$；同时 $g_X<0$ 的只占 **26.8%**（即 **73.2%** 的删点步方差非减），平均 $\Delta\operatorname{Var}=+2.7706$。这与引理 DF1.3' 的代数方向完全一致：R1 触发条件是 $\widetilde R_i=R_i^{H,(-)}-E_i<0$，删除的是余额被维持与支出侵蚀的低余量子树，剔除低 $\pi$ 尾部后，留下来的节点均值自然被抬高，同时存活节点间的相对离散度往往扩大而非缩小。**“危机化靠删点自动完成平均化”在主模型规则下不成立**。
4. **对差异动力学链 P 拉通的直接推论**：要把链 P 真正纳入“③ 平均化使差异收窄”的形式化框架，**不能靠 $\bar\pi$ 的自然下行，也不能靠 R1 删点**，而必须显式给出作用在零均值偏差（或相对偏差）上的正实反馈核，或给出 $D_i$ 权重漂移与成员进出被控制的条件域——这恰好把问题引向 §2（成环反例）与 §3（补集正实摩擦核）以及 §4（链 W 对数坐标平均化）。

**不能推出什么**：DF1.1–DF1.4 不能证明链 P 的 $\pi_i$ 在无外部反馈核时收敛到 $\bar\pi$；不能证明主模型在无限时域内非空存活概率为正（缺口语义：《节点弦及其差异动力学》缺口 9、11、12、22，主模型 §8.2 第 6 条）；不能把 $\pi_i$ 的经验下行当作物理利润率或社会平均利润率趋向下降的证明（后者只属诠释层类比）。

---

## 2 “成环＋不扩大必然平均化”的判定：字面命题否定、连续粗粒化反例对与既有 T 定理边界

“成环（形成闭环／环族）＋不扩大（$\Delta N_\mathrm{in}=0$、成员数或平均域边界不再扩张）加上乘积传递，就必然使差异平均化”是一个常被直觉引用的命题。TRAE《成环平均化方案差距分析》指出该命题存在卡点。本节给出严格判定：**字面强命题为假**；并在一个与主模型 R2 比例支付同形式的条件连续粗粒化模型中给出**精确反例对**（同一环拓扑、同一初态、同样不扩大，一组方差放大两个数量级，一组方差缩小近五个数量级），最后校准 T1、T2、T4 的适用边界。

### 2.1 字面强命题不成立的三个独立结构性原因

**定理 DF2.1（成环＋不扩大不蕴含平均化的结构性理由）** 以下三条各自独立成立，任意一条都足以否证字面强命题的普适性：

1. **环秩为正不蕴含反馈算子在平均化域内正定（域内连通缺口）**。`01 差异动力学` 第 155、163 行把反馈几何通道写为环族拉普拉斯 $L_{\mathcal C}=\sum_{C\in\mathcal C}\kappa(C)L_C$（$\kappa(C)>0$），并明确要求域内连通条件 $\lambda_2(L_{\mathcal C})>0$（$L_{\mathcal C}$ 在域内零均值子空间上的最小本征值严格为正）。全局圈秩 $\beta_1=\lvert E\rvert-\lvert V\rvert+c>0$（$c$ 为连通分量数）只计回路总数，不保证单一连通支撑：例如**两个互不相交的三角形**，各含一个独立环，全局 $\beta_1=2>0$，但 $L_{\mathcal C}$ 的零空间维数为 $2$，$\lambda_2(L_{\mathcal C})=0$。两个三角形各自的节点偏差可以分别收敛到两个**不同的**簇均值 $m_1\ne m_2$，而簇间偏差永不收窄。乘积传递和环族不变量（《通道层文稿》定理 T2 的环权 $S_5$ 不变性）均不能消除这个零空间。
2. **传递重排对方差变化率的直接贡献严格为零**。按 `01` 第 159 行场方程与 R2 乘积传递的守恒结构，传递重排算子 $A_\mathrm{pass}(t)$ 在零均值投影后为反对称矩阵（$\Pi A_\mathrm{pass}\Pi$ 反对称），记零均值偏差 $z$，其二次型恒为

$$
z^{\mathsf T}\bigl(\Pi A_\mathrm{pass}\Pi\bigr)z=\tfrac12 z^{\mathsf T}\bigl(\Pi A_\mathrm{pass}\Pi+(\Pi A_\mathrm{pass}\Pi)^{\mathsf T}\bigr)z\equiv0.
$$

因此在纯重排（无产出源、无独立摩擦核）下，$\frac{d}{dt}\bigl(\frac12\lVert z\rVert^2\bigr)\big|_{A_\mathrm{pass}}=z^{\mathsf T}A_\mathrm{pass}z=0$。乘积传递因子 $r_{ij}\in(0,1)$ 与路径乘积和乐 $\Omega_C=\prod_{e\in C}r_e$ 给出的是**重分配比例与几何相位（环绕）信息**，不是负极性的耗散力：若直接把 $r_{ij}$ 的绕环乘积回授当作偏差反馈，串联传递函数 $\hat g_C(s)=\prod_{e\in C}(1+s\vartheta_e)^{-1}$ 在高频下虚轴实部变负（非正实核），超临界增益下出现右半平面极点（`01` 第 178 行亦明确给出这一高频失稳判据）。**绕环传递给出“通道”与“重排”，不自动给出“摩擦耗散”**。
3. **不扩大（$\Delta N_\mathrm{in}=0$）只冻结平均域算子维数，不冻结节点分母 $D_i$ 与余量 $R_i^{H}$ 的演化**。`01` 第 178 行对“不扩大”的精确作用定位为：在 Lyapunov 证明中冻结成员集 $N$ 与算子矩阵维数，使 $\dot V$ 不出现基跳变项。但在链 P 上，$D_i(t)$ 随每次事件继续增长（§1 已证 $\Delta D_i\ge E_i>0$），即使 $V^\circ$ 成员集完全不变，$\bar\pi$ 的权重漂移项 $\sum\Delta D_i(\pi_i-\bar\pi)$ 仍然非零；同时正实摩擦核 $\phi_\mathrm{fb}(t)$ 与负极性回授仍然需要独立机制来源（缺口 `审-1`、M9／M10、`临-1`／`审-10` 等状态未变）。

**证明**。第 1 条给显式矩阵：两分离三角形并集的图拉普拉斯 $L_{\mathcal C}=L_{K_3}\oplus L_{K_3}$（$3\times3$ 块直和），每块本征值为 $\{0,3,3\}$，整体本征值多重集为 $\{0,0,3,3,3,3\}$，故 $\beta_1=2$ 而 $\lambda_2=0$，两簇各自均值 $z$ 向量 $(a,a,a,b,b,b)$（$a\ne b$）严格落在 $\ker L_{\mathcal C}$ 中，是定态点。第 2、3 条证明已在上文代数式中给出。$\square$

**不能推出什么**：DF2.1 不否认“**当**环族拉普拉斯域内正定、**当**正实负极性摩擦核与增益参数给定、**当**源项满足收敛条件**时**，闭环耦合可以参与平均化”；它否定的只是“成环＋不扩大”**单独、自动、无条件地**推出差异收窄。

### 2.2 条件连续粗粒化 R2 比例支付模型与反例对定理

**模型性质声明**：本小节模型为**条件连续粗粒化模型（构造设定，不冒充主模型离散规则定理）**。它从主模型 R2 比例支付形式 $E_{i\to j}=r_{ij}\widetilde R_i$（$r_{ij}$ 为边传递因子，$\widetilde R_i=R_i^{H}-E_i$ 为可动用余量）提取连续支付通量率 $\phi_{ij}=\gamma_{ij}\widetilde R_i$（$\gamma_{ij}\ge0$ 为给定耦合速率参数），并把产出率与维持率近似为常数 $p_i$、$m_i^\mathrm{rate}$。写为

$$
\dot R_i^{H}=p_i-m_i^\mathrm{rate}+\sum_{j\ne i}\phi_{ji}-\sum_{j\ne i}\phi_{ij},\qquad
\dot D_i=m_i^\mathrm{rate}+\sum_{j\ne i}\phi_{ij},\qquad
\phi_{ij}=\gamma_{ij}\bigl(R_i^{H}-E_i\bigr),
$$

其中 $E_i$ 为节点固定维持尺度，$\pi_i=R_i^{H}/D_i$。此模型明确**不含**独立的正实摩擦记忆核 $\phi_\mathrm{fb}$，只用原始比例传递生成连续闭环动力学，用以检验“仅靠成环比例传递＋成员不扩大是否足以使 $\operatorname{Var}(\pi)$ 收窄”。

**定理 DF2.2（同环拓扑同初态下的方差发散—收敛反例对）** 取节点数 $N=3$（成员集全程冻结，$\Delta N_\mathrm{in}=0$），固有代价向量 $E_\mathrm{vec}=(1.0,\,1.2,\,0.9)$，初始条件 $R(0)=(5.0,\,6.5,\,4.2)$、$D(0)=(3.0,\,4.0,\,2.5)$，产出率 $p_i\equiv1.8$、维持率 $m_i^\mathrm{rate}\equiv0.6$（模型设定常数）。两组速率矩阵 $\gamma=(\gamma_{ij})$（对角元为 $0$，其余六个非对角元**全部严格为正**）取为：

$$
\gamma_\mathrm{div}=
\begin{pmatrix}
0 & 3.640474 & 0.314986\\
0.593350 & 0 & 3.832177\\
0.101062 & 0.042067 & 0
\end{pmatrix},
\qquad
\gamma_\mathrm{conv}=
\begin{pmatrix}
0 & 2.639780 & 0.905872\\
1.454766 & 0 & 2.476953\\
1.536608 & 1.770237 & 0
\end{pmatrix}.
$$

两组共同满足：

- **拓扑与边界条件全同**：均包含有向闭环 $0\to1\to2\to0$，全 6 条有向边权为正、强连通，圈秩 $\beta_1=6-3+1=4>0$；成员数 $N=3$ 全程不变（$\Delta N_\mathrm{in}=0$）；全程 $\widetilde R_i(t)=R_i^{H}(t)-E_i>0$，从未触发 R1 删点条件；**两组在初态处的局部雅可比矩阵特征值实部均非正**（谱实部最大值为 $0$ 量级，无正实部特征值）；
- **初态连续时间账本导数恒等式核验**：$\frac{d}{dt}(R_i^{H}/D_i)=\frac{\dot R_i^{H}D_i-R_i^{H}\dot D_i}{D_i^2}$ 与四阶 Runge–Kutta（RK4）积分轨迹的数值导数一致，最大绝对误差分别为 $1.20\times10^{-9}$（发散组）与 $6.60\times10^{-10}$（收敛组）。

但两组轨迹的方差走向截然相反：

| 观测量 | 发散反例组（$\gamma_\mathrm{div}$） | 自限收敛组（$\gamma_\mathrm{conv}$） |
|:---|:---|:---|
| $\operatorname{Var}(\pi)$ 在 $t=0$ | $5.48765432\times10^{-4}$ | $5.48765432\times10^{-4}$ |
| $\operatorname{Var}(\pi)$ 在 $t=10$ | $0.171260206$（约为初值的 **312 倍**） | $1.81650180\times10^{-7}$ |
| $\operatorname{Var}(\pi)$ 在 $t=20$ | $5.80215857\times10^{-2}$ | $7.05356617\times10^{-9}$ |
| 末端／初始方差比（$t=20$） | $1.0573\times10^{2}$（放大逾 105 倍） | $1.2854\times10^{-5}$（缩小约 7.78 万倍） |
| 初态雅可比谱实部列表 | $\{-4.415,\,-4.1009,\,-0.0082,\,-0.0001,\,0,\,0\}$ | $\{-5.8264,\,-4.671,\,-0.2868,\,0,\,0,\,0\}$ |

**证明（机制解释与核验）**。两组方程均为给定系数的光滑 ODE，RK4 积分结果如上表；初态局部雅可比由 $\dot R_i^{H},\dot D_i$ 对 $(R_j^{H},D_j)$ 求偏导直接计算后由纯 Python Durand–Kerner 多项式求根核验。之所以初态雅可比特征值实部全部非正仍出现方差上百倍放大，是因为：

1. **雅可比局部谱只控制无穷小邻域的渐近线性化趋势，不保证非线性有限距离轨道的全局单调方差收缩**，尤其不约束 $\operatorname{Var}(\pi)=\frac1N\sum(\pi_i-\frac1N\sum\pi_j)^2$ 这一非线性商函数的二次型时间导数符号；
2. **节点分母 $D_i(t)$ 的非均匀增长（$\dot D_i=m_i^\mathrm{rate}+\sum_j\gamma_{ij}(R_i^{H}-E_i)$ 依赖于节点自身余量）改变了各节点比率的加权尺度**：支付通量率 $\gamma_{ij}$ 的非正规（非对称）结构使支付强者进一步抬高 $\pi_i$ 或改变其分母增速，在 $\widetilde R_i$ 尚未跌破零的区间内，R1 删点不能介入纠偏；
3. 反过来，在 $\gamma_\mathrm{conv}$ 的对称性／自限配比下，同样的环与乘积比例传递结构使节点间相对支付差自我抑制，偏差迅速耗散到均值附近。这直接说明：**决定 $\operatorname{Var}(\pi)$ 走向的是耦合矩阵的代数结构（对称部分与正实负反馈结构），而不是“有没有环”或“环秩 $\beta_1$ 大不大”**。$\square$

**数值复核**：上述两组数字已由 §9.3 的 C 组核验复现。

**不能推出什么**：不能由 $\gamma_\mathrm{conv}$ 组方差收窄推出主模型离散规则在一般环拓扑下收敛；不能把 $\gamma_\mathrm{div}$、$\gamma_\mathrm{conv}$ 的具体矩阵数值当成第一性定出的常数（它们是用于证伪字面命题的反例参数实例）；不能把连续时间结论直接外推到离散事件步（离散层跳变另须满足基跳变条件）。

### 2.3 与《通道层文稿》T1、T2、T4 及《接口文稿》J5、J6 的边界衔接

为避免后续推演再次发生跨定理借结论，把既有定理与平均化命题的精确接口关系固定如下：

- **定理 T1（完备性 $\to$ 完全图骨架，《通道层文稿》§3.1）** 给出的是组合骨架命题：在通道层预骨架的完备性指标 $m=\binom{V}{2}-E$ 趋于 $0$（完备 $K_5$ 即 $m=0$）时，边数、圈秩 $\beta_1=\lvert E\rvert-\lvert V\rvert+1$ 等图论计数与完全图骨架建立联系。这里的 $V,E,\beta_1$ 是**图计数不变量**，不是 $\operatorname{Var}(X)$ 或 $\operatorname{Var}(\pi)$ 意义上的 Lyapunov 方差函数。把“完备化使缺口数 $m\to0$”或“$\dot\beta_1\to0$（在完备性保持 $m=0$ 的演化约束下）”读作“差异方差收窄”，属于把拓扑缺口序参量与概率／账目方差序参量混同。前者对应发生学第 ⑤ 阶相变 I 的序参量 $m$（第 853 行第 14 条明确写“序参量 $m=\binom{V}{2}-E$，临界 $m\to0$”），后者属于平均化与相变 II 的方差指标。
- **定理 T2（环族不变量与环权 $S_5$ 不变，《通道层文稿》§4.1）** 给出环权在置换重标号下的不变性，说明环族编码的是置换对称的内核结构；它同样不提供时间演化上的方差单调衰减率。
- **定理 T4（通道层平均化收敛，一般 $M$ 严格版，《通道层文稿》§5.1）** 的“一般 $M$”指的是正实指数型记忆核的**指数项个数 $M$ 任意**（$\mathcal K(t)=\sum_{a=1}^M\frac{w_a}{\tau_a}e^{-t/\tau_a}$，$w_a>0,\sum w_a=1,\tau_a>0$），而 T4 的微分—积分方程起点**已经假设了作用在 $w_p$ 偏差 $u_p=w_p-\bar w$ 上的标量反馈系数 $\lambda_\mathrm{avg}$**（即 $u_p$ 向标量均值靠拢的 Volterra 反馈），**环族拉普拉斯 $L_{\mathcal C}$ 并未进入 T4 的积分核方程**。因此：
  - T4 是一个强有力的**“给定正实反馈形式后严格收敛”**的条件定理；
  - T4 **不能**被引用来证明“成环／环族拉普拉斯自动产生了这个反馈项”——后者正是 T4 与主模型 R2 之间的缺口（电导尺度、环权对称化映射属 `G19` 与待推构造参数；$\mathcal K$ 谱测度与 $\lambda_\mathrm{avg}$ 第一性来源属缺口 12、31 与 `审-1`、M9／M10）。
- **定理 J5（《接口文稿》第 245 行）与定理 J6（《接口文稿》第 282 行）** 分别给出了 $S_5$ 等变反馈在 $W_0,W_1,W_2$ 三个子空间上的系数公式 $\mu_0=c_0+6c_1+3c_2$、$\mu_{\mathbf4}=c_0+c_1-2c_2$、$\mu_{\mathbf5}=c_0-2c_1+c_2$（证明标量反馈 $\kappa I_{10}$ 不能分裂 $\mathbf4/\mathbf5$ 两扇区，须 $c_1\ne c_2$）以及多指数正实核下的 Volterra 稳定性、准周期响应谱与静态排除条件。本文 §4 的链 W 平均化模型正是沿着 J5 允许的非平凡 $S_5$ 等变反馈方向推进，并给出一个**来自边—面关联几何的内生矩阵 $L_\mathrm{dev}$** 替代 J5 中的自由参数 $(c_0,c_1,c_2)$ 选择。

---

## 3 闭环 Schur 补、未并入补集的互易投影消去、矩阵正实摩擦核与温度残余底

§2 证明单靠 R2 比例乘积传递与成环不能保证平均化。那么负极性的摩擦记忆核与残余温度底从哪来？按已有规则的结构，记忆核不是外置对象：它来自闭环反馈的分块消元（Schur 补）。把闭环状态分成慢偏差 $z$ 与未并入平均域的隐藏快模态 $q$，慢—快耦合经 $B$、隐藏块本征谱经 $S$ 给出消元核 $\hat\Phi(s)=B(sI+S)^{-1}B^{\mathsf T}$；在 $S=S^{\mathsf T}\succ0$ 与能量守恒耦合下，$\Phi(t)=Be^{-St}B^{\mathsf T}=\sum_a e^{-s_at}C_a$（$C_a\succeq0$）自动正实，闭环储能 $E=\frac12(\lVert z\rVert^2+\lVert q\rVert^2)$ 满足 $\dot E=-q^{\mathsf T}Sq\le0$。按此口径，闭环反馈提供慢—快—慢的传递结构，R2 的乘积分配传递结构与逐层累计提供隐藏块的传递权重与历史累积，核是这一闭环消元的残量，而不是另设的核函数或外置浴。以下 §3.0 先证明这一闭环 Schur 补引理，§3.1 起取其中可解的线性浴子类（把隐藏块写为 $S=\operatorname{diag}(1/\tau_a)$ 的松弛模态）推出 DF3.1–DF3.4；该子类中的 $\tau_a,K_a,\sigma_{b,a}^2$ 是闭环隐藏块的暂定参数化，不是外置核本体，具体 $(B,S)$ 由主模型离散规则逐项识别仍属待推（缺口 9、14、19、31 状态不变）。

**模型边界声明**：以下 DF3.1–DF3.4 中的耦合常数（$\tau_a,K_a,\sigma_{b,a}^2$ 或 $\alpha,\beta,c,\kappa_z,\tau_q,\sigma_q^2$）是**条件模型参数**，用来证明“一旦补集与系统之间存在互易耦合与浴涨落，正实摩擦核、负极性与温度残余底就是严格数学推论”；**它们本身从节点弦第一性常数（$h,c$ 等）的第一性推导尚未闭合**（对应 `审-1`、M9／M10、`临-1` 等缺口，状态保持不变）。本节**不借用** `06 超导` 的 $\Gamma_n=\gamma_n^2\sigma_v^2\tau_g$ 或 $[1+2n_B]$ 因子（超导相位去相干率是单节点时间涨落量，不能充当节点弦均值回复核；$\sigma_v^2$ 的温度同一性亦依赖各态历经假设），也**不借用** `06` 未归一化的质数核 $\mathcal K(t)=e^{-t/2}(\psi(e^t)-e^t)$ 或主模型 §7.4 第 1496 行明文禁用的纯不衰减振荡核去冒充满足 $\int_0^\infty\mathcal K(t)dt=1$ 的归一化平均化核。

### 3.0 闭环 Schur 补引理（记忆核的内生来源）

**闭环 Schur 补引理（标准数学）** 设有限维闭环线性系统由慢偏差 $u(t)\in\mathbb R^n$ 与隐藏快模态 $q(t)\in\mathbb R^m$ 组成：

$$
\frac{d}{dt}\begin{pmatrix}u\\q\end{pmatrix}
=\begin{pmatrix}0 & -B\\ B^{\mathsf T} & -S\end{pmatrix}
\begin{pmatrix}u\\q\end{pmatrix}
+\begin{pmatrix}f\\0\end{pmatrix},
\qquad S=S^{\mathsf T}\succ0,\quad B\in\mathbb R^{n\times m}.
$$

则：

1. **消元给出记忆核**：由 $\dot q=B^{\mathsf T}u-Sq$ 得
   $$
   q(t)=e^{-St}q(0)+\int_0^t e^{-S(t-s)}B^{\mathsf T}u(s)\,ds,
   $$
   代入 $\dot u=-Bq+f$ 得
   $$
   \dot u(t)=f(t)-Be^{-St}q(0)-\int_0^t\Phi(t-s)u(s)\,ds,
   \qquad \Phi(t):=Be^{-St}B^{\mathsf T}.
   $$
   拉普拉斯域为闭环 Schur 补
   $$
   \hat\Phi(s)=B(sI+S)^{-1}B^{\mathsf T}.
   $$
2. **指数混合与正实性自动成立**：对 $S$ 作谱分解 $S=\sum_a s_aP_a$（$s_a>0$，$P_a$ 为正交投影），则
   $$
   \Phi(t)=\sum_a e^{-s_at}C_a,\qquad C_a=BP_aB^{\mathsf T}\succeq0,
   $$
   且在虚轴上
   $$
   \operatorname{Re}\hat\Phi(i\omega)
   =\frac12B\bigl[(S+i\omega I)^{-1}+(S-i\omega I)^{-1}\bigr]B^{\mathsf T}
   =B\,S(S^2+\omega^2I)^{-1}B^{\mathsf T}\succeq0 .
   $$
3. **储能与稳定性**：取 $E=\frac12(\lVert u\rVert^2+\lVert q\rVert^2)$，则
   $$
   \dot E=u^{\mathsf T}f-q^{\mathsf T}Sq\le u^{\mathsf T}f,
   $$
   无源时 $\dot E=-q^{\mathsf T}Sq\le0$，闭环矩阵特征值全部位于开左半平面。
4. **反问题（该类核的完备实现）**：任意矩阵指数混合核 $\Phi(t)=\sum_a e^{-s_at}C_a$（$s_a>0$，$C_a=C_a^{\mathsf T}\succeq0$）都可由上述闭环实现：取 $S=\operatorname{diag}(s_aI)$、$B=[U_1,\dots,U_M]$、$C_a=U_aU_a^{\mathsf T}$。因此正实多指数核类恰是“能量守恒耦合＋隐藏块自伴耗散”的闭环 Schur 补类，不是外置核的独立假设。
5. **边界条件**：若隐藏块 $A_{rr}$ 非自伴（含多级有向滞后串联等非互易结构），核 $\hat K(s)=D(sI-A_{rr})^{-1}C$ 的正实性不自动成立；$N$ 级一阶滞后串联 $\hat g_C(s)=\prod_{j=1}^N(1+s\tau_j)^{-1}$ 在虚轴上实部含 $\cos(N\arctan\omega\tau)$ 因子，$N\ge2$ 时高频变负。正实性须由隐藏块的自伴耗散（或 KYP／无源 LMI）保证，不能只凭“来自闭环”宣称。

**通道层 T4 的标量闭环实现**：对单个零均值偏差 $u$，取 $M$ 个隐藏模 $q_a$、$S=\operatorname{diag}(1/\tau_1,\dots,1/\tau_M)$、耦合 $b_a=\sqrt{\lambda_jw_a/\tau_a}$（$\lambda_j>0$，$w_a\ge0$，$\sum_a w_a=1$）。消去 $q_a$ 得
$$
\Phi(t)=\sum_{a=1}^M b_a^2e^{-t/\tau_a}=\lambda_j\sum_a\frac{w_a}{\tau_a}e^{-t/\tau_a}=\lambda_j\mathcal K(t),
\qquad
\hat\Phi(s)=\lambda_j\sum_a\frac{w_a}{1+s\tau_a}=\lambda_j\widehat{\mathcal K}(s),
$$
消元后的 Volterra 方程与特征方程 $s+\lambda_j\widehat{\mathcal K}(s)=0$ 逐项等于《通道层文稿》定理 T4 的方程与 $sD(s)+\lambda_jN(s)=0$；$w_a\ge0$ 恰好是 $b_a^2\ge0$ 的可实现条件，$\sum w_a=1$ 是 $\mathcal K$ 的归一化约定。对矩阵情形取 $H=(\lambda_\mathrm{avg}L_\mathrm{dev})^{1/2}=\sqrt{\lambda_\mathrm{avg}}(2P_1+P_2)$、$B_a=\sqrt{w_a/\tau_a}H$，则 $\Phi(t)=\lambda_\mathrm{avg}L_\mathrm{dev}\mathcal K(t)$，直接给出 DF4.4 的 $\mathbf4/\mathbf5$ 双扇区方程（详见 §4.4）。**这说明所谓“记忆核 $\mathcal K$”不是外置对象：它是闭环反馈（慢—快—慢传递）、R2 乘积分配传递（进入耦合权重 $w_a$）与逐层累计（隐藏块历史积分）经分块消元留下的 Schur 补；具体 $(B,S)$ 如何由主模型离散规则逐项算出，仍属待推。**

#### 3.0.1 一般核的参数待定形式

固定闭环矩阵对 $(B,S)$ 后，Schur 补给出的输入输出核唯一；但在“闭环反馈＋乘积分配传递＋逐层累计”的结构内，$(B,S)$ 只是被约束为 $S=S^{\mathsf T}\succ0$，其数值与隐藏维数并未被固定。因此先保留参数，写出一般核。

矩阵形式为

$$
\Phi(t)=Be^{-St}B^{\mathsf T}
=\sum_{\alpha=1}^{M}e^{-t/\tau_\alpha}C_\alpha,
\qquad
\tau_\alpha>0,\quad
C_\alpha=C_\alpha^{\mathsf T}\succeq0,
$$

$$
\widehat\Phi(z)=\sum_{\alpha=1}^{M}\frac{C_\alpha}{z+\tau_\alpha^{-1}} .
$$

对单个标量慢通道，记 $C_\alpha=c_\alpha\ge0$，并令

$$
\lambda:=\sum_{\alpha=1}^{M}c_\alpha\tau_\alpha>0,
\qquad
w_\alpha:=\frac{c_\alpha\tau_\alpha}{\lambda}>0,
\qquad
\sum_{\alpha=1}^{M}w_\alpha=1,
$$

则 $c_\alpha=\lambda w_\alpha/\tau_\alpha$，一般标量核写成

$$
K(t)=\sum_{\alpha=1}^{M}\frac{w_\alpha}{\tau_\alpha}e^{-t/\tau_\alpha},
\qquad
\widehat K(z)=\sum_{\alpha=1}^{M}\frac{w_\alpha}{1+z\tau_\alpha},
$$

其中参数

$$
\lambda>0,\qquad
w_\alpha>0,\quad \sum_{\alpha=1}^{M}w_\alpha=1,\qquad
\tau_\alpha>0
$$

全部待定；等 $\tau_\alpha$ 合并或 $w_\alpha=0$ 只导致低阶退化。

全状态双通道形式取平均余量 $a:=1+\bar\pi>0$ 与零和偏差 $u_i:=\pi_i-\bar\pi$（$\sum_i u_i=0$）。在平均—偏差通道解耦的子类中，用两套一般核

$$
K_\nu(t)=\sum_{\alpha=1}^{M_\nu}\frac{w_{\nu\alpha}}{\tau_{\nu\alpha}}
e^{-t/\tau_{\nu\alpha}},
\qquad
\widehat K_\nu(z)=\sum_{\alpha=1}^{M_\nu}
\frac{w_{\nu\alpha}}{1+z\tau_{\nu\alpha}},
\qquad \nu=0,1,
$$

写为

$$
\dot a(t)
=-\lambda_0\int_0^t K_0(t-s)a(s)\,ds,
$$

$$
\dot u_i(t)
=-\lambda_1\int_0^t K_1(t-s)u_i(s)\,ds,
$$

其中 $\lambda_0,\lambda_1>0$，$w_{\nu\alpha}>0$、$\sum_\alpha w_{\nu\alpha}=1$、$\tau_{\nu\alpha}>0$ 仍全部待定。一般矩阵核若不满足平均—偏差解耦，则保留矩阵式 $\Phi(t)$；双通道写法只是后续判据所需的解耦子类。

#### 3.0.2 一般核的参数分型与平均模单调性

对标量一般核，闭环特征方程为

$$
P(z)=zD(z)+\lambda N(z)=0,
$$

$$
D(z)=\prod_{\alpha=1}^{M}(1+z\tau_\alpha),
\qquad
N(z)=\sum_{\alpha=1}^{M}w_\alpha
\prod_{\beta\ne\alpha}(1+z\tau_\beta).
$$

对任意 $\lambda>0$、$w_\alpha>0$、$\tau_\alpha>0$，当 $\operatorname{Re}z\ge0$ 时，

$$
\operatorname{Re}\left(
z+\lambda\sum_{\alpha=1}^{M}
\frac{w_\alpha}{1+z\tau_\alpha}
\right)
=
\operatorname{Re}z
+\lambda\sum_{\alpha=1}^{M}
\frac{w_\alpha(1+\tau_\alpha\operatorname{Re}z)}
{\lvert1+z\tau_\alpha\rvert^2}>0 .
$$

故 $P(z)$ 的全部根满足 $\operatorname{Re}r_k<0$。按根型粗分三类：

1. **全负实根型**：过阻尼候选；多指数时仍须检查平均模解是否满足 $a(t)>0$、$\dot a(t)<0$。
2. **重负实根型**：临界候选；解含 $t^\ell e^{rt}$ 项，须逐项检查单调性。
3. **含共轭复根型**：振荡候选；复根对给出 $e^{-\alpha t}\cos(\omega t+\varphi)$（$\alpha>0$），可能产生平均模过冲。

最低阶 $M=1$ 时，特征方程

$$
\tau z^2+z+\lambda=0
$$

给出三个显式参数情况：

$$
4\lambda\tau<1:\quad
\text{两个互异负实根，平均模正且严格单调下降；}
$$

$$
4\lambda\tau=1:\quad
z=-\frac1{2\tau},\quad
a(t)=a(0)\left(1+\frac{t}{2\tau}\right)e^{-t/(2\tau)},
\text{单调下降；}
$$

$$
4\lambda\tau>1:\quad
z_\pm=-\frac1{2\tau}
\pm i\frac{\sqrt{4\lambda\tau-1}}{2\tau},
\text{共轭复根，可振荡过冲。}
$$

**极点区间分型定理（固定 $M$，先设 $\tau_\alpha$ 两两不同、零点均为单根）** 记 $p_\alpha=-1/\tau_\alpha$，按 $p_1<\cdots<p_M<0$ 排序，并记 $\Phi(s)=s+\lambda\widehat K(s)$。在 $(-\infty,p_1)$ 上各分母均为负且 $\Phi(s)<0$，无零点；在内部区间 $(p_a,p_{a+1})$ 上有

$$
\Phi(p_a^+)=+\infty,\qquad \Phi(p_{a+1}^-)=-\infty,
$$

故每个内部区间有奇数个简单零点；在右端区间 $(p_M,0)$ 上有

$$
\Phi(p_M^+)=+\infty,\qquad \Phi(0)=\lambda>0,
$$

故其简单零点数为偶数。设内部区间零点数为 $2m_a+1$、右端区间为 $2m_M$，由 $\deg P=M+1$ 得

$$
\sum_{a=1}^{M-1}m_a+m_M=1.
$$

所以简单根分支恰有三种互斥类型。下表给出扩大化前固定闭环 $(B,S)$ 的旧核自身的有限谱—留数类型与阶段判据 $C_1$ 的成立／不成立；$C_1$ 只判该固定旧核的无扩大化闭环阶段，不是完整五步差异动力学的相变结论。A/B/C 与重根边界只明确旧核可能处于哪些谱—留数状态；具体相变情形与相变条件须由完整①–⑤差异动力学推出，不得由本表直接宣布。效果强弱、幅度大小等属于额外维度。②扩大化环节按定义并入入环反馈效果，不另立判据：只要新节点／新边进入既有闭环反馈，即对旧核平均化率产生抵抗效果，不要求差异增长率转正，不设 $\Delta g_X^\mathrm{exp}>0$、$g_X^\mathrm{after}>0$ 等数值门槛；效果大小、是否转正属于额外维度，不以新核分型为依据。对扩大化节点自身的 $X$ 不设差异化前置条件：只要求 $X$ 属性有定义（$X:N\to\mathcal X$）且节点实际入环；“新节点的 $X$ 未平均化”只指尚未并入旧闭环平均化域，不是预先差异要求。扩大化后若继续分析长期演化，再以新核重判 $C_1$；旧核分型不决定新核分型（最小反例见 §8.4 命题 DF8.4b）。

| 有限类型（旧核固定） | $C_1$：旧核自身的无扩大化闭环阶段判定 |
|:---|:---|
| A 全负实根单调节（原表旧称“未相变型”）：每个内部区间各 1 根、右端区间 2 根；全部 $M+1$ 个根互异负实，最慢根留数为正 | **成立**：偏差谱隙；平均模 $a(t)>0$、$\dot a(t)<0$（离散层另需 $S_\mathrm{sat}$） |
| B 过冲—过零型：无复根，某内部区间 3 根、其余内部区间各 1 根、右端区间无根；最慢根留数为负 | **不成立**：平均模 $a(t)\to-\infty$，有限时刻过零 |
| C 振荡型：各内部区间各 1 根、右端区间无根，另有一对共轭复根 | **不成立**：复根主导则振荡过零，最慢实根主导则其负留数使平均模最终为负 |
| 重根边界（含 $t^\ell e^{rt}$ 项） | 须按重数逐项判号；单指数 $4\lambda\tau=1$ 仍正且单调，属重根临界边界（仅谱—留数状态描述） |

扩大化环节（②）不入此表：它按定义并入新节点／新边入环的反馈效果，旧核类型只决定 $C_1$，不阻断入环扩大化的抵抗效果；仅树状增殖未入环不构成扩大化。

理由：对简单零点 $r$，留数 $c_r=1/\Phi'(r)=D(r)/P'(r)$，正留数等价于正斜率零点；内部区间单根斜率为负，三根时仅中间根斜率为正，右端区间两根时仅较慢根斜率为正。A 型中其余留数全负，令 $g(t)=\sum_{r<r_{\max}}\frac{\lvert c_r\rvert}{c_{r_{\max}}}e^{(r-r_{\max})t}$，则 $g$ 单调不增且 $g(0)=(c_{r_{\max}}-1)/c_{r_{\max}}<1$，故 $a(t)=c_{r_{\max}}e^{r_{\max}t}(1-g(t))>0$；再由 $\dot a=-\lambda K*a$ 与 $K>0$ 得 $\dot a<0$。因此简单根下

$$
a(t)>0\ \forall t\ge0
\quad\Longleftrightarrow\quad
\text{全部根为互异负实根且最慢根留数为正（即 A 型）}.
$$

重根为参数边界（出现 $t^\ell e^{rt}$ 项），须按重数单独判号，不归入上述三种简单根类型；若 $\tau_\alpha$ 相同则合并极点后降低 $M$ 再计。

**单指数特例**：$M=1$ 没有内部区间，只剩右端区间 $(p_1,0)$，上述分型直接退化：$4\lambda\tau<1$ 对应 A 型两根（正且单调下降）；$4\lambda\tau=1$ 为二重根边界，$a(t)>0$ 且单调下降，仍属重根临界边界；$4\lambda\tau>1$ 对应 C 型共轭复根（振荡过冲，有限时刻过零）。故极点区间有限分型对单指数同样适用，并与上面的三参数情况完全一致。上述 A/B/C 与重根边界均针对固定 $(B,S)$ 的旧核；扩大化把 $(B,S)$ 改为 $(B',S')$，其入环反馈效果并入②扩大化环节（§8.4 DF8.2），不另立判据；扩大化后若继续分析长期演化，再以新核重判 $C_1$。

定义平均通道的单调参数域

$$
\mathcal M_0
:=\left\{
(\lambda_0,w_{0\alpha},\tau_{0\alpha}):
a(t)>0,\ \dot a(t)<0\ \forall t\ge0
\right\}.
$$

则同一一般核下：

- 偏差通道对任意正参数均指数衰减，$\gamma_\mathrm{avg}>0$（非退化通道）；
- 平均通道对任意正参数渐近收敛，但 $C_1$ 的平均模负漂移只在 $\mathcal M_0$ 内由连续核直接成立，或由离散逐步饱和条件 $S_\mathrm{sat}$ 保证；
- 复根型只表示有限维闭环平均模的阻尼振荡，不推出黎曼 $\zeta$ 零点谱或质数振荡；具体参数仍须由节点弦规则识别（缺口 9、14、19、31 状态不变）。

因此顺序是：先由闭环 Schur 补推出参数待定的一般核，再按根型／参数域讨论平均模行为，然后进入 §8.4–§8.5 的 $C_1$ 阶段判据与②扩大化环节的并入分析；完整相变判定仍须走完①–⑤完整差异动力学，不能由本阶段分型直接代替。扩大化环节的入环反馈效果按定义给出，不由核参数分型推出。

### 3.1 互易补集耦合消去与矩阵正实摩擦核

**模型设定（条件构造模型）**。以下取 §3.0 闭环 Schur 补的一个可解线性子类：隐藏快块取 $S=\operatorname{diag}(1/\tau_a)$ 的松弛模态并附互易白噪声。设系统零均值偏差向量为 $z(t)\in\mathbb R^r$（$r$ 为偏差空间维数，例如链 W 对数权重偏差空间 $\dim=9$，分解为 $\mathbf4+\mathbf5$ 扇区后各块独立处理），未并入平均域的补集模态为 $q^{(a)}(t)\in\mathbb R^r$（$a=1,\dots,\nu$）。取互易线性耦合矩阵 $K_a\in\mathbb R^{r\times r}$、浴弛豫时间 $\tau_a>0$、浴平衡方差参数 $\sigma_{b,a}^2\ge0$（形式内温标型参数），动力学写为

$$
\dot z(t)=f(t)-\sum_{a=1}^{\nu}K_a\,q^{(a)}(t),\qquad
\dot q^{(a)}(t)=-\frac{1}{\tau_a}q^{(a)}(t)+\frac{1}{\tau_a}K_a^{\mathsf T}z(t)+\sqrt{\frac{2\sigma_{b,a}^2}{\tau_a}}\,\eta^{(a)}(t),
$$

其中 $f(t)$ 为外部确定性驱动（产出／源项），$\eta^{(a)}(t)$ 为相互独立的零均值标准高斯白噪声（$\mathbb E[\eta^{(a)}_i(t)\eta^{(b)}_j(t')]=\delta_{ab}\delta_{ij}\delta(t-t')$）。冻结 $z$ 时，$q^{(a)}$ 的漂移项可写为 $-\frac{1}{\tau_a}\bigl(q^{(a)}-K_a^{\mathsf T}z\bigr)$，因此其**条件平衡均值恰为 $K_a^{\mathsf T}z$、条件平衡协方差矩阵恰为 $\sigma_{b,a}^2 I_r$**（均值随 $z$ 平移、方差与 $z$ 无关，Itô 二阶矩方程直接验证）。

**定理 DF3.1（Volterra 消去形式、矩阵正实核与负极性）**

1. **精确 Volterra 消去与分解**：消去全部补集变量 $q^{(a)}$，系统偏差满足精确的 Volterra 积分微分方程

$$
\dot z(t)=f(t)-\sum_{a=1}^{\nu}K_a\,e^{-t/\tau_a}q^{(a)}(0)-\int_0^{t}\Phi_\mathrm{fb}(t-s)\,z(s)\,ds+\zeta(t),
$$

其中**摩擦记忆核矩阵**、**初值记忆项**与**随机浴力**分别为

$$
\Phi_\mathrm{fb}(u)=\sum_{a=1}^{\nu}\frac{1}{\tau_a}e^{-u/\tau_a}\,C_a,\qquad C_a:=K_aK_a^{\mathsf T}\succeq0\ (\text{对称正半定}),
$$

$$
\zeta(t):=-\sum_{a=1}^{\nu}K_a\int_0^t\sqrt{\frac{2\sigma_{b,a}^2}{\tau_a}}\,e^{-(t-s)/\tau_a}\,dW^{(a)}(s),
$$

（$dW^{(a)}=\eta^{(a)}dt$；当 $q^{(a)}(0)$ 取给定常向量时，初值项 $-\sum_a K_a e^{-t/\tau_a}q^{(a)}(0)$ 为确定性指数衰减初值强迫，并入总驱动 $f_\mathrm{eff}(t)=f(t)-\sum_a K_a e^{-t/\tau_a}q^{(a)}(0)$ 即得标准无初值卷积形式 $\dot z=f_\mathrm{eff}-\Phi_\mathrm{fb}*z+\zeta$）。此时纯噪声强迫 $\zeta(t)$ 为零均值高斯过程（非平稳截断瞬态），其自相关矩阵精确为

$$
\operatorname{Cov}\bigl(\zeta(t),\zeta(s)\bigr)=\mathbb E\bigl[\zeta(t)\zeta(s)^{\mathsf T}\bigr]=\sum_{a=1}^{\nu}\sigma_{b,a}^2\Bigl(e^{-\lvert t-s\rvert/\tau_a}-e^{-(t+s)/\tau_a}\Bigr)C_a,
$$

当 $t,s\gg\tau_a$ 时截断项 $e^{-(t+s)/\tau_a}\to0$。

进一步，若取**条件平稳高斯初值**（设 $z(0)$ 为给定初值，令补集初值随机偏差 $\tilde q^{(a)}(0):=q^{(a)}(0)-K_a^{\mathsf T}z(0)$ 独立服从 $\mathcal N(0,\sigma_{b,a}^2 I_r)$，且各 $a$ 间相互独立并与 $W^{(a)}$ 独立），则把初值随机偏差项一并归入随机浴力后得到的总随机浴力

$$
\tilde\zeta(t):=-\sum_{a=1}^{\nu}K_a\Bigl(e^{-t/\tau_a}\tilde q^{(a)}(0)+\int_0^t\sqrt{\frac{2\sigma_{b,a}^2}{\tau_a}}\,e^{-(t-u)/\tau_a}\,dW^{(a)}(u)\Bigr)
$$

**从 $t=0$ 起对一切 $t,s\ge0$ 严格为平稳高斯过程**，其自相关矩阵精确为

$$
\operatorname{Cov}\bigl(\tilde\zeta(t),\tilde\zeta(s)\bigr)=\mathbb E\bigl[\tilde\zeta(t)\tilde\zeta(s)^{\mathsf T}\bigr]=\sum_{a=1}^{\nu}\sigma_{b,a}^2\,e^{-\lvert t-s\rvert/\tau_a}\,C_a.
$$

（自洽检验：在 $t=s$ 时上式给出每个 OU 浴模态的随机力方差矩阵恰为 $\sum_a\sigma_{b,a}^2 C_a$，与第 106 行各补集模态条件平衡方差 $\sigma_{b,a}^2 I_r$ 经 $K_a(\cdot)K_a^{\mathsf T}$ 映射后的方差完全一致。）采用双边傅里叶约定 $S_{\tilde\zeta}(\omega):=\int_{-\infty}^{\infty}\operatorname{Cov}(\tilde\zeta(t+\Delta),\tilde\zeta(t))\,e^{-i\omega\Delta}\,d\Delta$，利用 $\int_{-\infty}^{\infty}e^{-\lvert\Delta\rvert/\tau}e^{-i\omega\Delta}d\Delta=\frac{2\tau}{1+\omega^2\tau^2}$ 得功率谱密度矩阵

$$
S_{\tilde\zeta}(\omega)=\sum_{a=1}^{\nu}\frac{2\sigma_{b,a}^2\,\tau_a}{1+\omega^2\tau_a^2}\,C_a,
$$

**与摩擦核 $\Phi_\mathrm{fb}$ 由完全相同的系数矩阵 $C_a$ 和洛伦兹频率分母 $1+\omega^2\tau_a^2$ 决定**（见下述第 3 条 $\operatorname{Re}\widehat\Phi_\mathrm{fb}(i\omega)=\sum_a\frac{C_a}{1+\omega^2\tau_a^2}$），每个模式只差实常数因子 $2\sigma_{b,a}^2\tau_a$（噪声侧含浴涨落强度 $\sigma_{b,a}^2$，摩擦侧不含）。这正是 Mori 第二涨落耗散配比在本模型中的显式体现；保留逐模态独立的 $\sigma_{b,a}^2$ 以容纳不同扇区的非平衡残余温度底差异。

2. **负极性自动给出**：卷积耗散项在 $\dot z$ 右端以**严格负号**出现（$-\int_0^t\Phi_\mathrm{fb}(t-s)z(s)ds$），其负号来源于 $z$ 对补集位移的互易拖动引起补集反作用回授（恢复力），**不需要原初不对易算符充当时间箭头或负反馈极性来源**（与 `01` 第 164 行一致）。
3. **矩阵 Hermite 正实性（强于逐元素正性）**：$\Phi_\mathrm{fb}(u)$ 的 Laplace 变换在虚轴上的 Hermite 实部（对称部分）满足

$$
\widehat\Phi_\mathrm{fb}(i\omega)=\sum_{a=1}^{\nu}\frac{C_a}{1+i\omega\tau_a},\qquad \operatorname{Re}\widehat\Phi_\mathrm{fb}(i\omega):=\frac12\bigl(\widehat\Phi_\mathrm{fb}(i\omega)+\widehat\Phi_\mathrm{fb}(i\omega)^{\mathsf H}\bigr)=\sum_{a=1}^{\nu}\frac{C_a}{1+\omega^2\tau_a^2}\succeq0,\qquad \forall\omega\in\mathbb R.
$$

因此 $\Phi_\mathrm{fb}$ 属于**矩阵值正实（无源／passive）记忆核类**，对任意非零向量 $v\in\mathbb C^r$ 都有 $v^{\mathsf H}\operatorname{Re}\widehat\Phi_\mathrm{fb}(i\omega)v\ge0$。各补集浴模并联相加，正实核集合在非负线性组合下封闭，无串联相位累加失稳问题（与 `01` 第 168 行 Bochner／正实封闭性论断一致）。

**证明**。1：对一阶线性 SDE 用积分因子 $e^{t/\tau_a}$ 直接积分：

$$
q^{(a)}(t)=e^{-t/\tau_a}q^{(a)}(0)+\int_0^t\frac{1}{\tau_a}e^{-(t-s)/\tau_a}K_a^{\mathsf T}z(s)\,ds+\int_0^t\sqrt{\frac{2\sigma_{b,a}^2}{\tau_a}}\,e^{-(t-s)/\tau_a}\,dW^{(a)}(s).
$$

左乘 $K_a$ 并对 $a=1,\dots,\nu$ 求和，代入 $\dot z=f-\sum_a K_a q^{(a)}$，利用 $K_a\bigl(K_a^{\mathsf T}z(s)\bigr)=C_a z(s)$ 即得 Volterra 方程与 $\Phi_\mathrm{fb}$ 表达式。协方差公式由 Itô 等距性质直接计算：先算布朗积分部分的交叉项，对 $t\ge s\ge0$ 有 $\int_0^s e^{-(t-u)/\tau_a}e^{-(s-u)/\tau_a}du=\frac{\tau_a}{2}e^{-(t+s)/\tau_a}\bigl(e^{2s/\tau_a}-1\bigr)=\frac{\tau_a}{2}\bigl(e^{-(t-s)/\tau_a}-e^{-(t+s)/\tau_a}\bigr)$，乘以扩散方差系数 $\frac{2\sigma_{b,a}^2}{\tau_a}$（来自噪声幅值平方 $\frac{2\sigma_{b,a}^2}{\tau_a}$）与左右 $K_a(\cdot)K_a^{\mathsf T}=C_a$，即得 $\sigma_{b,a}^2\bigl(e^{-(t-s)/\tau_a}-e^{-(t+s)/\tau_a}\bigr)C_a$，对称化 $t,s$ 次序即得 $e^{-\lvert t-s\rvert/\tau_a}$ 形式。对总随机浴力 $\tilde\zeta(t)$，初值随机偏差 $-K_a e^{-t/\tau_a}\tilde q^{(a)}(0)$ 与布朗积分项不相关，且 $\mathbb E[\tilde q^{(a)}(0)(\tilde q^{(a)}(0))^{\mathsf T}]=\sigma_{b,a}^2 I_r$，其协方差贡献为 $\sigma_{b,a}^2 e^{-(t+s)/\tau_a}C_a$，恰好与布朗积分贡献中的截断负项 $-\sigma_{b,a}^2 e^{-(t+s)/\tau_a}C_a$ **逐项相消**，故得 $\sum_a\sigma_{b,a}^2 e^{-\lvert t-s\rvert/\tau_a}C_a$ 并对称成立。
2：负号由 $\dot z$ 定义式 $-\sum K_a q^{(a)}$ 保留，直接可见。
3：$\frac{1}{1+i\omega\tau_a}=\frac{1-i\omega\tau_a}{1+\omega^2\tau_a^2}$，实部为 $\frac{1}{1+\omega^2\tau_a^2}$；因 $C_a=K_aK_a^{\mathsf T}$ 对任意向量 $v\in\mathbb R^r$ 满足 $v^{\mathsf T}C_av=\lVert K_a^{\mathsf T}v\rVert^2\ge0$，非负权重 $\frac{1}{1+\omega^2\tau_a^2}>0$ 加和仍正半定。$\square$

**自检**。D 组数值核验（$r=2$，$\nu=2$ 个补集浴模，$\tau=(0.5,4.0)$，$K_1=\begin{pmatrix}1.8&0.15\\0.15&0.2\end{pmatrix}$，$K_2=\begin{pmatrix}0.2&-0.1\\-0.1&1.5\end{pmatrix}$）：在 $200$ 个频点上计算 $\operatorname{Re}\widehat\Phi_\mathrm{fb}(i\omega)$ 的最小本征值，最小值为 **$3.123\times10^{-5}>0$**（与解析上正半定锥封闭性一致）。

### 3.2 无残余涨落与有残余涨落的严格分野：FDT 非零残余底

**定理 DF3.2（残余底受浴方差参数控制的条件定理）** 考虑上述增广线性随机系统（写成 $\dot y_\mathrm{aug}=\mathcal A y_\mathrm{aug}+\text{扩散噪声}$，其中增广向量 $y_\mathrm{aug}=(z,q^{(1)},\dots,q^{(\nu)})$）。则：

1. **零浴涨落（$\sigma_{b,a}^2=0$ 对一切 $a$）**：系统为纯确定性齐次线性系统。若其系统矩阵 $\mathcal A$ 为 **Hurwitz 稳定**（全部特征值实部严格小于零），则从任意初值出发都有 $z(t)\to0$ 指数收敛——**偏差（差异）趋零，不存在非零残余方差底**。
2. **非零浴涨落（至少一个 $\sigma_{b,a}^2>0$，且耦合使噪声扩散矩阵在偏差能观／可控子空间上非退化）**：当 $\mathcal A$ Hurwitz 稳定时，增广系统存在唯一平稳高斯分布，其协方差矩阵 $\Sigma_\mathrm{st}$ 由连续代数 Lyapunov 方程

$$
\mathcal A\Sigma_\mathrm{st}+\Sigma_\mathrm{st}\mathcal A^{\mathsf T}+\mathcal Q_\mathrm{bath}=0
$$

唯一确定（$\mathcal Q_\mathrm{bath}\succeq0$ 为噪声扩散矩阵）。此时 $z$ 的边缘平稳协方差 $\Sigma_{zz}^\mathrm{st}\ne0$（在能控—能观秩条件成立下严格正定）；把全部浴方差参数同乘以因子 $\alpha>0$（即 $\sigma_{b,a}^2\mapsto\alpha\sigma_{b,a}^2$），则 $\Sigma_{zz}^\mathrm{st}\mapsto\alpha\Sigma_{zz}^\mathrm{st}$ **精确线性齐次缩放**（因为 $\mathcal A$ 与浴弛豫矩阵不依赖 $\sigma_{b,a}^2$，而 Lyapunov 方程对右端 $\mathcal Q_\mathrm{bath}$ 线性）。
3. **初等单模收敛率补充（对 `01` 第 173–177 行 Lyapunov 论证的严格化）**：`01` 第 175 行构造的辅助变量 Lyapunov 函数 $V(z,y)=\frac12\lVert z\rVert^2+\frac12\lambda_\mathrm{fb}\tau_D\,y^{\mathsf T}L_{\mathcal C}y$（$y=\int_0^t\frac1{\tau_D}e^{-(t-s)/\tau_D}z(s)ds$）在无源时满足 $\dot V=-\lambda_\mathrm{fb}y^{\mathsf T}L_{\mathcal C}y\le0$。由于 $\dot V$ 在 $y=0$ 而 $z\ne0$ 的瞬时点也为 $0$，$\dot V$ 本身并非关于 $z$ 负定。改用下述**初等正实 Hurwitz 定理**可直接给出指数收敛率而无需依赖极限集定理的拓扑细节。

**初等引理（严格正实标量多指数反馈核的 Hurwitz 定理，完全初等证明）** 设标量多指数核

$$
\mathcal K(t)=\sum_{a=1}^{M}\frac{w_a}{\tau_a}e^{-t/\tau_a},\qquad \tau_a>0,\quad w_a\ge0,\quad W:=\sum_{a=1}^{M}w_a>0.
$$

考虑标量偏差闭环 Volterra 方程 $\dot z(t)=-\lambda_\mathrm{fb}\int_0^t\mathcal K(t-s)z(s)\,ds$（$\lambda_\mathrm{fb}>0$）。则其全部增广特征根 $s$（满足特征方程 $s+\lambda_\mathrm{fb}\widehat{\mathcal K}(s)=0$）严格满足 $\operatorname{Re}s<0$，从而解以指数速率收敛到 $0$。

**证明（4 行初等证明）**。记 $s=\sigma+i\omega$，其 Laplace 变换为 $\widehat{\mathcal K}(s)=\sum_{a=1}^M\frac{w_a}{1+s\tau_a}$。对任意 $\sigma\ge0$ 与 $\omega\in\mathbb R$，因 $1+\sigma\tau_a\ge1>0$，

$$
\operatorname{Re}\widehat{\mathcal K}(\sigma+i\omega)=\sum_{a=1}^{M}w_a\,\frac{1+\sigma\tau_a}{(1+\sigma\tau_a)^2+\omega^2\tau_a^2}>0
$$

（每一项分母 $(1+\sigma\tau_a)^2+\omega^2\tau_a^2>0$，分子 $w_a(1+\sigma\tau_a)\ge0$，且至少一项因 $w_a$ 非全零而严格为正）。因此特征函数 $H(s)=s+\lambda_\mathrm{fb}\widehat{\mathcal K}(s)$ 在闭右半平面 $\sigma\ge0$ 上满足

$$
\operatorname{Re}H(\sigma+i\omega)=\sigma+\lambda_\mathrm{fb}\operatorname{Re}\widehat{\mathcal K}(\sigma+i\omega)>0\qquad(\forall\sigma\ge0).
$$

$H(s)\ne0$ 在整个闭右半平面成立。另一方面特征根恰为多项式 $P(s)=sD(s)+\lambda_\mathrm{fb}N(s)$（其中 $D(s)=\prod_a(1+s\tau_a)$，$N(s)=\sum_a w_a\prod_{b\ne a}(1+s\tau_b)$，在 $s\ne-1/\tau_a$ 处与 $H(s)=P(s)/D(s)$ 零点完全一致）的根；且 $s=-1/\tau_a$ 时 $P(-1/\tau_a)=\lambda_\mathrm{fb}N(-1/\tau_a)=\lambda_\mathrm{fb}w_a\prod_{b\ne a}(1-\tau_b/\tau_a)$，若 $s=-1/\tau_a$ 为根则要求分子相应项为 $0$，这只可能在重根或特定数值巧合下发生，而此时 $P(s)$ 在 $-1/\tau_a<0$ 的实负点才可能为零，仍满足 $\operatorname{Re}s<0$。故全部特征根实部严格小于零。由多指数 Markovian 增广状态空间实现，$z(t)$ 随增广系统矩阵指数衰减到 $0$。$\square$

（注：用 $\frac1{\tau_a}$ 归一化权重记法时 $W=\sum w_a$，一般非归一权重只须把 $\lambda_\mathrm{fb}W$ 并入总增益，结论相同；在 `01` 第 177 行 Lyapunov 框架下，LaSalle 不变集论证同样给出域内连通 $\lambda_2(L_{\mathcal C})>0$ 时 $\{z=0,y\in\ker L_{\mathcal C}\}$ 不变集只有 $\{z=0,y=0\}$，与上述 Hurwitz 结论一致且额外给出了指数衰减率的存在性。）

**D 组双浴数值定理核验**。取 $r=2$，$K_1,K_2,\tau_1,\tau_2$ 如上：

- **$\sigma_{b,a}^2=(0,0)$**：增广矩阵特征值全部位于左半平面，最大实部 **$-0.14007<0$**，积分到 $t=178.5$ 时偏差范数降至 **$\lVert z(t)\rVert=2.215\times10^{-11}\to0$**（无热底则差异归零）；
- **$\sigma_{b,a}^2=(0.4,0.9)$**：解精确 Lyapunov 方程 $\mathcal A\Sigma+\Sigma\mathcal A^{\mathsf T}+\mathcal Q_\mathrm{bath}=0$ 得稳态偏差协方差 $\Sigma_{zz}^\mathrm{st}$ 的两个对角方差为 **$(0.229549,\ 3.197684)$**，协方差矩阵最小本征值 **$0.203591>0$**（严格正定非零残余底）；独立用 Euler–Maruyama 随机模拟 **$10^5$ 步**交叉核验得 **$(0.242413,\ 3.173713)$**（在蒙特卡洛统计误差范围内吻合）；把 $(\sigma_{b,1}^2,\sigma_{b,2}^2)$ 同乘 $3$ 得 $(1.2,2.7)$ 时，Lyapunov 稳态协方差精确乘以 $3$（最大相对误差 **$5.33\times10^{-15}$**）；
- **不同方向残余底不相等**：同一浴内两个耦合方向残余方差分别为 $0.2295$ 与 $3.1977$（相差约 13.9 倍）——说明若把“温度”读作残余方差底，**未充分混合的多时间尺度浴可以对应非各向同性／非统一残余温度参数**（与 §9 非平衡有效温度外部文献对照方向一致，外部文献不作第一性依据）。

### 3.3 互易二次势模型的 FDT 精确闭式：残余方差与恢复刚度成反比

定理 DF3.2 用 Lyapunov 方程刻画了残余底，而下面给出可直接手算验证的闭式解析定理，它把**恢复刚度**与**温度型浴方差**如何共同决定残余差异写成一个显式分式。

**定理 DF3.3（互易二次势补集模型的精确 FDT 方差闭式）** 考虑具有互易二次势的系统—补集坐标 $(z,q)\in\mathbb R^2$：

$$
U(z,q)=\frac12\alpha z^2+\frac12\beta q^2-c\,zq,\qquad \alpha>0,\ \beta>0,\ g:=\alpha-\frac{c^2}{\beta}>0
$$

（$g>0$ 等价于 $U$ 的 Hessian 矩阵 $\begin{pmatrix}\alpha&-c\\-c&\beta\end{pmatrix}$ 正定；$g$ 为 $q$ 取条件极小后关于 $z$ 的 **Schur 补有效恢复刚度**：$U_\mathrm{eff}(z)=\min_q U(z,q)=\frac12 g z^2$）。取梯度弛豫动力学：

$$
\dot z=-\kappa_z(\alpha z-cq),\qquad
\dot q=-\frac{1}{\tau_q}(\beta q-cz)+\sqrt{\frac{2\sigma_q^2\beta}{\tau_q}}\,\eta(t),
$$

其中 $\kappa_z>0$ 为系统弛豫速率，$\tau_q>0$ 为浴弛豫时间，$\sigma_q^2\ge0$ 为浴平衡方差参数（冻结 $z$ 时 $q$ 的平稳方差恰为 $\frac{2\sigma_q^2\beta/\tau_q}{2\beta/\tau_q}=\sigma_q^2$）。则当联合系统稳定时，$z$ 的精确平稳方差闭式为

$$
\mathbb E[z^2]_\mathrm{st}=\frac{\kappa_z\,c^2\,\tau_q}{\kappa_z\alpha\tau_q+\beta}\cdot\frac{\sigma_q^2}{g},
\qquad
\mathbb E[zq]_\mathrm{st}=\frac{\alpha}{c}\,\mathbb E[z^2]_\mathrm{st}\quad(c\ne0\text{ 时}),\qquad
\mathbb E[q^2]_\mathrm{st}=\frac{\alpha}{\beta}\mathbb E[z^2]_\mathrm{st}+\sigma_q^2.
$$

特别地：

1. **温度残余底单调律**：$\mathbb E[z^2]_\mathrm{st}=C_\mathrm{fric}\cdot\frac{\sigma_q^2}{g}$，其中前置因子 $C_\mathrm{fric}:=\frac{\kappa_z c^2\tau_q}{\kappa_z\alpha\tau_q+\beta}$ 只由摩擦—弛豫结构参数决定、**不含浴平衡方差 $\sigma_q^2$**。因此残余差异方差与形式内温标参数 $\sigma_q^2$ **严格成正比**、与有效恢复刚度 $g$ **严格成反比**（$\propto\sigma_q^2/g$，正是涨落—耗散有效温度方差结构的精确模型实例）；
2. **零点判据**：当且仅当浴平衡方差参数 $\sigma_q^2=0$（在 $c\ne0$ 耦合非零时）有 $\mathbb E[z^2]_\mathrm{st}=0$；只要 $\sigma_q^2>0$ 且 $c\ne0$，残余方差严格非零。$k_B$ 型常数若作为温标单位换算因子，只会吸收进 $\sigma_q^2$ 的数值单位，**不进入恢复刚度 $g$ 或耦合拓扑结构**（对齐发生学第 474 行“$k_B$ 只是换算常数不进机制”）。

**证明（三条二阶矩平衡方程联立，初等代数）**。设 $u=\mathbb E[z^2]$、$v=\mathbb E[zq]$、$w=\mathbb E[q^2]$。由 Itô 公式对二次函数求期望（$z$ 方程无扩散噪声，$q$ 方程扩散系数平方为 $\frac{2\sigma_q^2\beta}{\tau_q}$，交叉项二次变分为零）：

$$
\dot u=-2\kappa_z\alpha u+2\kappa_z c v,
$$

$$
\dot v=-\Bigl(\kappa_z\alpha+\frac{\beta}{\tau_q}\Bigr)v+\kappa_z c\,w+\frac{c}{\tau_q}u,
$$

$$
\dot w=-\frac{2\beta}{\tau_q}w+\frac{2c}{\tau_q}v+\frac{2\sigma_q^2\beta}{\tau_q}.
$$

稳态时左端全置 $0$。由第一式 $\alpha u=cv$（$c\ne0$ 时 $v=\frac{\alpha}{c}u$）；由第三式 $w=\frac{c}{\beta}v+\sigma_q^2=\frac{\alpha}{\beta}u+\sigma_q^2$。代入第二式：

$$
0=-\Bigl(\kappa_z\alpha+\frac{\beta}{\tau_q}\Bigr)\frac{\alpha}{c}u+\kappa_z c\Bigl(\frac{\alpha}{\beta}u+\sigma_q^2\Bigr)+\frac{c}{\tau_q}u.
$$

两边乘 $c$ 并合并 $u$ 的系数：

$$
\Bigl[\kappa_z c^2\frac{\alpha}{\beta}-\kappa_z\alpha^2-\frac{\alpha\beta}{\tau_q}+\frac{c^2}{\tau_q}\Bigr]u=-\kappa_z c^2\sigma_q^2.
$$

注意方括号内可精确因式分解：

$$
-\kappa_z\alpha\Bigl(\alpha-\frac{c^2}{\beta}\Bigr)-\frac{1}{\tau_q}(\alpha\beta-c^2)=-\Bigl(\frac{\kappa_z\alpha}{\beta}+\frac{1}{\tau_q}\Bigr)(\alpha\beta-c^2)=-\beta g\Bigl(\frac{\kappa_z\alpha}{\beta}+\frac{1}{\tau_q}\Bigr)=-g\,\frac{\kappa_z\alpha\tau_q+\beta}{\tau_q}.
$$

代回得

$$
-\frac{\kappa_z\alpha\tau_q+\beta}{\tau_q}\,g\,u=-\kappa_z c^2\sigma_q^2
\quad\text{从而}\quad
u=\frac{\kappa_z c^2\tau_q}{\kappa_z\alpha\tau_q+\beta}\,\frac{\sigma_q^2}{g}.
$$

（$c=0$ 时 $u=0$ 由第一式与 $v$ 独立衰减直接验证，闭式同样给出 $u=0$。）$\square$

**自检**。F 组用 10 组随机正有理数参数（`Fraction`，保证 $\alpha\beta-c^2>0$）把候选 $u,v,w$ 代回三条矩平衡方程，残差全部**严格等于有理数 $0$**。

### 3.4 “平均量应该和温度有关”的精确分层：期望独立性与 Jensen 指数桥

用户提出“平均量应该和温度有关”。在差异动力学框架中，这句话既包含了深刻的物理直觉，也容易与“一阶矩均值与二阶矩方差解耦”的线性定理发生冲突。下面的定理把这句话拆成两个层次：**在线性对称偏差坐标内，均值的一阶矩演化与温度型方差参数严格独立**；**但一旦回到正的物理权重坐标（链 W 的 $w_p>0$），共同水平的算术读数与几何读数之差严格由二阶矩方差决定——在这一精确意义上，平均量（算术像）确实与温度（涨落方差）严格相关**。

**定理 DF3.4（温度—平均量的分层独立性—Jensen 桥定理）**

1. **线性闭环的一阶矩／二阶矩解耦（无参统计独立）**：对线性 SDE $\dot z(t)=A_\mathrm{lin}z(t)+f(t)+B_\mathrm{bath}\eta(t)$（$z\in\mathbb R^r$，扩散矩阵 $B_\mathrm{bath}B_\mathrm{bath}^{\mathsf T}=\mathcal Q_\mathrm{bath}\propto\sigma_q^2$），取数学期望得

$$
\frac{d}{dt}\mathbb E[z(t)]=A_\mathrm{lin}\mathbb E[z(t)]+f(t).
$$

**该方程不含任何浴方差参数 $\sigma_{b,a}^2$（温度参数）**：改变浴温度 $\sigma_{b,a}^2$ 只改变协方差 $\operatorname{Cov}(z)$（即 $\Sigma_{zz}^\mathrm{st}$）的宽度，不改变轨迹分布的一阶期望均值路径 $\mathbb E[z(t)]$（在零均值涨落下）。因此“温度”在形式层**不是**线性模型中 $\mathbb E[z]$ 的驱动项，而是**方差底的尺度参数**。
2. **几何均值与算术均值的精确分离（Jensen 桥）**：在链 W 的对数权重坐标 $u_p=\ln w_p$（$p\in\mathcal P$，$\lvert\mathcal P\rvert=10$）上，设 $u_p$ 的分布关于其均值 $\bar u=\mathbb E[u_p]$ 二阶矩有限，记 $\sigma_u^2:=\operatorname{Var}(u_p)$。则权重 $w_p=e^{u_p}$ 满足：

   - **几何平均共同水平** $w_\mathrm{level}:=e^{\bar u}=\exp(\mathbb E[\ln w_p])$ 由 $\bar u$ 单独决定；
   - **Jensen 严格不等式**：只要 $\sigma_u^2>0$（即 $u_p$ 非退化非随机常数），由于指数函数严格凸，

$$
\bar w_\mathrm{arith}:=\mathbb E[w_p]=\mathbb E\bigl[e^{u_p}\bigr]>e^{\mathbb E[u_p]}=w_\mathrm{level},
\qquad\text{即 }\ \ln\bar w_\mathrm{arith}-\bar u>0;
$$

   - **对数正态分布下的精确闭式**：若 $u_p\sim\mathcal N(\bar u,\sigma_u^2)$（高斯涨落，协方差二阶矩完全由 $\sigma_u^2$ 决定），则 $w_p=e^{u_p}$ 服从对数正态分布，其算术均值满足**精确恒等式**

$$
\bar w_\mathrm{arith}=w_\mathrm{level}\cdot\exp\Bigl(\frac12\sigma_u^2\Bigr),\qquad\text{等价地}\qquad
\ln\bar w_\mathrm{arith}=\bar u+\frac12\sigma_u^2.
$$

由此得出两个直接推论（直接回答“平均量与温度”的方向性）：

- **固定共同对数水平 $\bar u$（几何平均不变）时**：算术平均权重 $\bar w_\mathrm{arith}$ 随涨落方差 $\sigma_u^2$ **严格单调递增**（$\frac{\partial\bar w_\mathrm{arith}}{\partial(\sigma_u^2)}=\frac12\bar w_\mathrm{arith}>0$）；
- **固定算术平均权重 $\bar w_\mathrm{arith}$（例如《通道层文稿》定理 T4 的均值 $\bar w=\frac{1}{10}\sum_p w_p$ 守恒场景）时**：共同对数水平 $\bar u=\ln w_\mathrm{level}$ 满足

$$
\bar u=\ln\bar w_\mathrm{arith}-\frac12\sigma_u^2,\qquad \frac{\partial\bar u}{\partial(\sigma_u^2)}=-\frac12<0.
$$

即**当权重总和（算术平均）被守恒锁住时，涨落强度（形式内温度方差）越大，几何平均共同水平 $\bar u$（对数权重中心）被压得越低**——这正是“算术平均被平均化守恒固定，但热涨落改变了底层对数水平”的严格机制。

3. **发生学第 474 行温度读法的精确化定位**：发生学第 474 行（自标“构造”读法）写“温度＝平均化后的共同水平……危机化后平均量继续被稀释读数下行；真空温度不为零、零点底宽由 $\hbar$ 给定；$k_B$ 只是换算常数不进机制；温度是水平、危机化判据是率”。结合 DF3.2–DF3.4，形式层应当把这一构造读法精确区分为**两个互不混同的观测量**：

| 读数 | 形式变量 | 与差异平均化（③）的关系 | 与残余温度参数 $\sigma_q^2$（或 $\rho_T$）的关系 |
|:---|:---|:---|:---|
| **残余涨落底（热／内能底）** | 偏差或共同模的稳态协方差尺度，如 $\mathbb E[z^2]_\mathrm{st}\propto\sigma_q^2/g$、或 $\rho_T=\mathbb E\bigl[\lVert\tilde\xi\rVert^2\bigr]$（§6） | 平均化使差异收窄**逼近该残余底**，而非压到零（真空温度不为零的形式对应物） | **直接成正比**：$\sigma_q^2\to0$ 时残余底消失，$\sigma_q^2>0$ 时残余底非零且随其连续可调 |
| **共同水平（稀释读数）** | 链 W 的几何平均权重 $w_\mathrm{level}=e^{\bar u}$（或链 P 的 $\bar\pi$，或 $v_\tau$ 支的平均流速水平） | 差异收窄**不要求**共同水平趋零；共同水平可独立被注入（升高）或稀释（降低） | 在线性对称偏差下与 $\sigma_q^2$ 独立；在指数权重算术像 $\bar w_\mathrm{arith}$ 中通过 $\frac12\sigma_u^2$ 的 Jensen 项耦合 |

**不能推出什么**：DF3.4 不能证明链 P 的账目平均利润率 $\bar\pi=\frac{\sum R_i^{H}}{\sum D_i}$ 就是物理温度！链 P 的 $\bar\pi$ 由离散账本代价支付与删点截断驱动（§1 已证 R1 删点使 $\bar\pi$ 在 $99.6\%$ 情形下上升，那只是因为删掉了低值尾巴，绝不是热力学意义上的“升温”），把链 P 的 $\bar\pi$ 直接等同于温度或 $\sigma_q^2$ 属于跨链未桥接混用。同理，本文也未给出 $v_\tau$ 支的温度绝对定标（不碰 $\kappa$ 定标与质量比定标）。

---

## 4 链 W 的内生内积、正四单纯形判据、$L_\mathrm{dev}$ 内生谱分裂与全局正性 Volterra 平均化

本节在链 W（十类配对权重 $w_p>0$ 或对数权重 $u_p=\ln w_p\in\mathbb R^{10}$）内工作，给出五条定理：

- DF4.1–DF4.2：不预设背景欧氏内积的内生双线性型 $Q_w$，给出正四单纯形的内积判据、模长条件非充分的反例与破缺序参量 $\chi_{A_4}$，并厘清其与《通道层文稿》定理 T5、T10 的关系；
- DF4.3：从 5 顶点完全图的**边—面包含几何**导出内生算子 $L_\mathrm{dev}=M-9P_0$，给出 $\mathbf4/\mathbf5$ 扇区 $4:1$ 本征值比，并把其写成《接口文稿》定理 J5 的 $(A_0,A_1,A_2)$ 精确线性组合；
- DF4.4：在对数权重坐标上建立 Volterra 平均化模型，证明**无条件全局正性**（解除定理 J7 的小幅度参数 $\eta$ 限制）、双扇区 Hurwitz 稳定与准周期谱分裂（含精确 Vieta 根积比 $4:1$ 与根迹相等定理），以及**配对形状收敛与共同水平稀释的严格解耦**；
- DF4.5：证明 $S_5$ 对称只允许正定型 $(4,0)$（或反号 $(0,4)$）内积，而 $(3,1)$ 洛伦兹号差必须以 $4+1$ 通道分工把对称破缺到 $S_4$ 后才可能出现——这是 §7 发生学分层修正的核心代数依据。

### 4.1 无背景内积的内生双线性型 $Q_w$

**定义（内生双线性型与几何量）** 给定边权向量 $w=(w_{ab})_{a<b}\in\mathbb R^{10}$（$w_{ab}>0$ 对应物理权重域），定义双线性型

$$
Q_w(u,v):=\sum_{1\le a<b\le 5}w_{ab}\,(u_a-u_b)(v_a-v_b)=u^{\mathsf T}L(w)v,\qquad u,v\in\mathbb R^5,
$$

其中 $L(w)$ 为图拉普拉斯（对角元 $d_a(w)=\sum_{b\ne a}w_{ab}$，非对角元 $-w_{ab}$，行和为零 $L(w)\mathbf 1_5=0$）。向量 $k_a:=e_a-\frac15\mathbf 1_5\in H$（$a=1,\dots,5$）满足 $\sum_{a=1}^5k_a=0$。

**定理 DF4.1（内积良定性、Gram—拉普拉斯恒等式与等权夹角）**

1. 对任意实 $w$ 有矩阵恒等式 $Q_w(k_a,k_b)=L(w)_{ab}$，从而 $\{k_a\}$ 的 Gram 矩阵（在 $\mathbb R^5$ 标准基底的意义下写出矩阵元）就是 $L(w)$ 本身；对简单根 $\alpha_r=e_r-e_{r+1}$（$r=1,\dots,4$）有 $Q_w(\alpha_r,\alpha_s)=\alpha_r^{\mathsf T}L(w)\alpha_s$。
2. 当 $w_{ab}>0$ 对所有边成立时，$Q_w$ 限制在零和通道空间 $H=\{x\in\mathbb R^5:\mathbf 1_5^{\mathsf T}x=0\}$ 上是**严格正定的内积**（不依赖任何预先给定的欧氏内积）：对称性显然，双线性性显然，对 $u\in H$ 有

$$
Q_w(u,u)=\sum_{a<b}w_{ab}(u_a-u_b)^2\ge0,
$$

且 $Q_w(u,u)=0\iff u_a=u_b$ 对一切边成立 $\iff u=c\mathbf 1_5$，结合 $u\in H$ 得 $c=0$、$u=0$。因此在 $w>0$ 下，内蕴夹角余弦 $\cos_{Q_w}(u,v):=\frac{Q_w(u,v)}{\sqrt{Q_w(u,u)Q_w(v,v)}}$（$u,v\in H\setminus\{0\}$）完全由 $w$ 自身内蕴定义。
3. **等权 $\iff$ 正四单纯形内积**：若 $w_p=w_0>0$ 全等，则对一切 $a$ 有 $Q_w(k_a,k_a)=4w_0$，对一切 $a\ne b$ 有 $Q_w(k_a,k_b)=-w_0$，故 $k_1,\dots,k_5$ 两两夹角余弦精确为

$$
\cos_{Q_w}(k_a,k_b)=\frac{-w_0}{4w_0}=-\frac14\qquad(a\ne b),
$$

即 $\{k_1,\dots,k_5\}$（重心在原点的五个顶点向量）构成内积空间 $(H,Q_w)$ 中的**正四单纯形（正 4-simplex，4 维空间中的 5 顶点正单纯形）**。同时简单根 Gram 矩阵为 $G^Q(w_0\mathbf 1_{10})=5w_0\,C_4$。

**证明**。1：因 $L(w)\mathbf 1_5=0$，直接展开 $k_a^{\mathsf T}L(w)k_b=(e_a-\frac15\mathbf 1_5)^{\mathsf T}L(w)(e_b-\frac15\mathbf 1_5)=e_a^{\mathsf T}L(w)e_b-\frac15\mathbf 1_5^{\mathsf T}L(w)e_b-\frac15 e_a^{\mathsf T}L(w)\mathbf 1_5+\frac1{25}\mathbf 1_5^{\mathsf T}L(w)\mathbf 1_5=e_a^{\mathsf T}L(w)e_b=L(w)_{ab}$。3：$w$ 全等 $w_0$ 时 $L(w)=w_0(5I_5-J_5)$，对角元 $4w_0$、非对角元 $-w_0$；同理 $\alpha_r^{\mathsf T}J_5\alpha_s=0$（$\alpha_r\in H$），故 $G^Q_{rs}=w_0\,\alpha_r^{\mathsf T}(5I_5-J_5)\alpha_s=5w_0\,\alpha_r\cdot\alpha_s=5w_0(C_4)_{rs}$。$\square$

**与定理 T10 的关系（已精确核验无冲突）**。《通道层文稿》定理 T10 的 $\Theta(w)=\Phi(w)=\sum_{a<b}w_{ab}(e_a-e_b)(e_a-e_b)^{\mathsf T}$ 作为 $5\times5$ 矩阵恰好就是图拉普拉斯 $L(w)$（引理 T0 给出等权时 $\Theta=w(5I_5-J_5)$，非对角元同为 $-w_{ab}$、对角元同为加权度 $d_a(w)$），因此 T10 的简单根 $\Theta$-Gram 矩阵 $G^{\Theta}_{rs}=\alpha_r^{\mathsf T}\Theta(w)\alpha_s$ 与本文 $Q_w(\alpha_r,\alpha_s)$ **逐项恒等**（G3 用 10 个非等权 `Fraction` 有理数权重验证最大差严格为 `0`）。本文 DF4.1–DF4.2 相对 T10 的新增内容有三点（G3 亦如此登记）：

1. **不预设欧氏背景内积的内积公理表述**：DF4 把 $Q_w$ 直接作为 $H$ 上的内积对象，夹角余弦由 $Q_w$ 自身给出（T10 第 3 步证明中是把 $\Theta|_H=c\operatorname{id}_H$ 与预先给定的欧氏内积矩阵 $C_4$ 对比）；
2. **指出“加权度全等（模长全等）”只是正四单纯形的必要非充分条件**，并给出显式反例（DF4.2 第 2 条）；
3. 给出 Gram 方程 $10\times10$ 系数矩阵行列式的显式计算 $\det A_G=5^5$（与 T10 自检 G4 的 $\det\Psi=5^5$ 独立互证）以及连续破缺序参量 $\chi_{A_4}(w)$。

### 4.2 Gram—$C_4$ 判据、模长反例与全局 $S_5$ 不变破缺序参量 $\chi_{A_4}$

**定理 DF4.2（正四单纯形内积的代数充要判据与 $S_5$ 不变序参量）**

1. **嘉当简单根线性方程与行列式判据**：设固定简单根集 $\alpha_r=e_r-e_{r+1}$（$r=1,\dots,4$，给定一组 $A_4$ 根系的简单根标记）。方程组“简单根 Gram 矩阵正比于嘉当矩阵”

$$
G^Q_{rs}(w):=Q_w(\alpha_r,\alpha_s)=c\,(C_4)_{rs}\qquad(1\le r\le s\le4,\ c\in\mathbb R\ \text{给定})
$$

共有 $\binom{4+1}{2}=10$ 个独立线性方程，含 $10$ 个未知量 $(w_p)_{p\in\mathcal P}$。其 $10\times10$ 系数矩阵 $A_G$ 的行列式精确等于

$$
\det A_G=5^5=3125\ne0,\qquad \operatorname{rank}(A_G)=10.
$$

因此对任意给定的 $c\in\mathbb R$，方程组有**唯一解** $w_p=\frac{c}{5}$（$p=1,\dots,10$ 全等）。
2. **正四单纯形与全等权重的等价链（$w>0$ 物理域）**：在 $w_{ab}>0$ 下，以下命题两两等价（与 T5 四等价、T10 五等价一致）：

   (i) $w$ 全等（$w_p=w_0>0$ 对所有 $p$ 成立）；

   (ii) 简单根 Gram 矩阵满足 $G^Q(w)=\lambda C_4$ 对某常数 $\lambda>0$ 成立（此时 $\lambda=5w_0$）；

   (iii) 五个重心向量 $k_a$ 两两夹角余弦全等于 $-\frac14$（两两内积对称且模长全等）；

   (iv) $\{k_a\}$ 构成 $(H,Q_w)$ 中的正四单纯形（$\iff \Theta(w)|_H=5w_0\operatorname{id}_H$ 在背景欧氏度规读法下成立）。
3. **“模长（加权度）全等”不是充分条件（显式反例）**：取五角环 $C_5$（边 $(1,2),(2,3),(3,4),(4,5),(5,1)$）边权为 $1$，五角星补边（边 $(1,3),(3,5),(5,2),(2,4),(4,1)$）边权为 $2$。每个顶点关联两条环边与两条星补边，故所有顶点加权度全等：

$$
d_a(w)=\sum_{b\ne a}w_{ab}=2\times1+2\times2=6\qquad(a=1,\dots,5),
$$

每个 $k_a$ 的内生模长平方全等（$Q_w(k_a,k_a)=d_a(w)=6$），**5 个模长全等**！但相邻环边两顶点内积 $Q_w(k_1,k_2)=L(w)_{12}=-w_{12}=-1$，而星补边两顶点内积 $Q_w(k_1,k_3)=L(w)_{13}=-w_{13}=-2$——**非对角内积不全等**，Gram 矩阵不成比例于等边参考矩阵，**不构成正四单纯形**。
4. **全局 $S_5$ 不变的破缺序参量 $\chi_{A_4}(w)$（重心 Gram 定义）**：定义在 $w>0$ 上追踪时间演化与统计分布的破缺序参量时，必须避免依赖某一组固定简单根标记的坐标非不变量——**固定简单根基 $\{\alpha_r\}$ 的 Frobenius 偏差在一般 $S_5$ 置换下并不不变**（因为 $\alpha\mapsto$ 固定 $\alpha_r$ 只被 Dynkin 链保持子群保持，120 个置换下会产生 60 个不同的数值）。为保证**对全部 $S_5$ 严格不变**，改用五个重心向量 $\{k_a\}_{a=1}^5$（它们构成 $S_5$ 对称轨道本身）的内生内积 Gram 矩阵：

$$
G^{(k)}(w)_{ab}:=Q_w(k_a,k_b)=L(w)_{ab},\qquad C_k:=(5I_5-J_5)=\bigl(4\ \text{对角},\ -1\ \text{非对角}\bigr),
$$

定义

$$
\lambda_*(w):=\frac{\operatorname{tr}\bigl(G^{(k)}(w)\,C_k\bigr)}{\operatorname{tr}(C_k^2)}
=\frac{4\sum_a d_a(w)+\sum_{a\ne b}w_{ab}}{5\cdot16+20\cdot1}
=\frac{10\sum_{p}w_p}{100}=\frac1{10}\sum_{p=1}^{10}w_p=:\bar w_\mathrm{arith},
$$

$$
\chi_{A_4}(w):=\frac{\lVert G^{(k)}(w)-\lambda_*(w)\,C_k\rVert_F}{\lVert\lambda_*(w)\,C_k\rVert_F}
=\frac{\lVert L(w)-\bar w_\mathrm{arith}\,C_k\rVert_F}{10\,\bar w_\mathrm{arith}}\ \ge0.
$$

把平方展开化简（利用 $d_a-4\bar w$ 与非对角 $w_{ab}-\bar w$ 的交叉项相消）得到**无矩阵写法的显式闭式**：

$$
\chi_{A_4}(w)^2=\frac{\sum_{a=1}^5 d_a(w)^2+2\sum_{p=1}^{10}w_p^2-100\,\bar w_\mathrm{arith}^2}{100\,\bar w_\mathrm{arith}^2}
=\frac{\sum_a d_a(w)^2+2\sum_p w_p^2}{100\,\bar w_\mathrm{arith}^2}-1.
$$

在 $w\in\mathbb R_{>0}^{10}$ 上 $\bar w_\mathrm{arith}>0$ 严格成立，故分母 $10\bar w_\mathrm{arith}>0$ 恒非零，且 $\chi_{A_4}$ 满足以下全部性质：

   - **充要条件**：$\chi_{A_4}(w)=0\iff w$ 全等；
   - **全局 $S_5$ 严格不变性**：对任意置换 $\sigma\in S_5$ 及诱导的边置换 $P_\sigma w$，有

$$
\chi_{A_4}(P_\sigma w)=\chi_{A_4}(w);
$$

   - **共同缩放不变性**：$\chi_{A_4}(c\,w)=\chi_{A_4}(w)$ 对一切常数 $c>0$ 成立——只测量几何形状破缺，不测量共同权重水平大小；
   - **光滑性**：在 $w>0$ 上解析光滑。

**证明**。1：对 10 个方程 $Q_w(\alpha_r,\alpha_s)=c(C_4)_{rs}$ 的系数矩阵 $A_G$ 作精确有理数行最简形消元（`Fraction` RREF）得秩 10、行列式精确 `3125`；解 $w=c/5$ 由 DF4.1 第 3 条（$G^Q(c/5)=cC_4$）给出，单解性由 $\det A_G\ne0$ 立得。2：由 DF4.1 第 3 条与第 1 条合并立得（$G^Q(w)=\lambda C_4$ 由可逆性给出 $w=\frac{\lambda}{5}\mathbf 1_{10}$，进而 $L(w)=\frac{\lambda}{5}(5I_5-J_5)=\frac{\lambda}{5}C_k$，重心 Gram 非对角为 $-\frac{\lambda}{5}$、对角为 $\frac{4\lambda}{5}$，比值 $-\frac14$）。3：对角内积全为 $6$ 而非对角内积出现 $-1$ 与 $-2$ 两值，不可能全等于 $-\frac{6}{4}=-\frac32$，由 (iii) 直接否定正四单纯形。4：非负性与光滑性显然；证明各充要/不变性质：

   - $\chi_{A_4}(w)=0\iff L(w)=\bar w_\mathrm{arith}C_k$，比较其非对角元得 $-w_{ab}=-\bar w_\mathrm{arith}$ 对一切 $a\ne b$ 成立 $\iff$ 所有 $w_{ab}=\bar w_\mathrm{arith}$ 全等（逆方向显然）；
   - 对任意 $\sigma\in S_5$ 的置换矩阵 $\Pi_\sigma$，边重标号给出矩阵恒等式 $L(P_\sigma w)=\Pi_\sigma L(w)\Pi_\sigma^{\mathsf T}$。因为 $C_k=5I_5-J_5$ 满足 $\Pi_\sigma C_k\Pi_\sigma^{\mathsf T}=C_k$（$J_5$ 与任何置换矩阵交换），且 $\Pi_\sigma$ 是**正交矩阵**（$\Pi_\sigma^{-1}=\Pi_\sigma^{\mathsf T}$，正交相似保持 Frobenius 范数 $\lVert\Pi_\sigma X\Pi_\sigma^{\mathsf T}\rVert_F=\lVert X\rVert_F$，迹保持 $\operatorname{tr}(\Pi_\sigma X\Pi_\sigma^{\mathsf T}C_k)=\operatorname{tr}(X C_k)$），所以 $\lambda_*(P_\sigma w)=\lambda_*(w)=\bar w_\mathrm{arith}$ 且分子范数逐项相等，立得 $\chi_{A_4}(P_\sigma w)=\chi_{A_4}(w)$；
   - 缩放不变性由 $L(cw)=cL(w)$ 与 $\bar w_\mathrm{arith}(cw)=c\bar w_\mathrm{arith}$ 立得。$\square$

**自检（A3、A5）**。`Fraction` 精确核验：`det A_G = 3125`、RREF 秩 10、唯一解空间直线 $w=c/5$；五角环二值反例 $d_a=6$ 全等但 $G^Q$ 不成比例 $C_4$；该反例的重心 Gram 破缺序参量解析闭式为 $\chi_{A_4}=\frac{\sqrt{230-225}}{15}=\frac{\sqrt5}{15}\approx0.149071$（此时 $\bar w_\mathrm{arith}=\frac{15}{10}=1.5$，$100\bar w^2=225$）；200 组随机非全等样本的最小 $\chi_{A_4}$ 为 **$0.12541$**（严格远离 $0$）；对随机非全等权重取全部 **120 个 $S_5$ 置换**，$\chi_{A_4}$ 的最大浮点散布为 **$0.00\times10^{0}$**（严格不变）。

### 4.3 内生偏差算子 $L_\mathrm{dev}$ 的边—面几何来源与 J5 参数实现

**定义（边—面关联矩阵）**。考虑 5 个顶点构成的完全图 $K_5$：它有 $\binom{5}{2}=10$ 条边（对应十类通道配对指标 $p\in\mathcal P$），以及 $\binom{5}{3}=10$ 个三角形二维面（由 3 顶点确定，对应 $K_5$ 的 10 个 3-团）。定义 $10\times10$ 的**边—面关联矩阵** $E\in\{0,1\}^{10\times10}$：

$$
E_{f,e}:=
\begin{cases}
1, & \text{边 } e \text{ 是面（三角形）} f \text{ 的边（}e\subset f\text{）},\\
0, & \text{否则}.
\end{cases}
$$

定义二阶组合算子 $M:=E^{\mathsf T}E\in\mathbb R^{10\times10}$（对称矩阵）与偏差算子

$$
L_\mathrm{dev}:=M-9P_0=4P_1+P_2,
$$

其中 $P_0,P_1,P_2$ 为下文给出的两两正交、幂等的谱投影矩阵（$P_0=\frac1{10}J_{10}$ 为到常数向量空间 $W_0$ 的投影）。

**定理 DF4.3（边—面组合算子的精确谱、$S_5$ 等变性与 $L_\mathrm{dev}$ 在 J5 族中的坐标）**

1. **矩阵元组合规则**：$M=E^{\mathsf T}E$ 的元素满足

$$
M_{ee'}=
\begin{cases}
3, & e=e'\quad(\text{每条边恰属于 } \binom{3}{1}=3\text{ 个含该边的三角形面}),\\
1, & e\ne e'\ \text{且两边共一个顶点}\quad(\text{共端点的两条边恰唯一确定一个三角形面，故恰共属 }1\text{ 个面}),\\
0, & e\ne e'\ \text{且两边不交（无公共顶点）}\quad(\text{不交边不同时含于任何三角形面}).
\end{cases}
$$

2. **精确谱分解**：$M$ 的特征多项式为

$$
\chi_M(\lambda)=(\lambda-9)^1(\lambda-4)^4(\lambda-1)^5,
$$

精确矩阵恒等式

$$
M=9P_0+4P_1+P_2
$$

成立，其中 $P_0,P_1,P_2$ 均为幂等矩阵（$P_j^2=P_j$）、两两正交（$P_iP_j=0$ 对 $i\ne j$）、秩分别为 $\operatorname{tr}P_0=1$、$\operatorname{tr}P_1=4$、$\operatorname{tr}P_2=5$。由此偏差算子

$$
L_\mathrm{dev}=M-9P_0=4P_1+P_2
$$

满足 $L_\mathrm{dev}P_0=0$、$L_\mathrm{dev}|_{W_1}=4\,\operatorname{id}_{W_1}$、$L_\mathrm{dev}|_{W_2}=1\cdot\operatorname{id}_{W_2}$，其中 $W_1:=\operatorname{im}P_1$（$\dim=4$，即 $\mathbf4$ 扇区）与 $W_2:=\operatorname{im}P_2$（$\dim=5$，即 $\mathbf5$ 扇区）。本征值比内生固定为

$$
\mu_{\mathbf4}:\mu_{\mathbf5}=4:1.
$$

3. **$S_5$ 等变性**：$L_\mathrm{dev}$ 与 $S_5$ 在 10 条边上的**全部 120 个置换矩阵精确交换**（$L_\mathrm{dev}P_\sigma=P_\sigma L_\mathrm{dev}$ 对一切 $\sigma\in S_5$ 以整数矩阵精确成立）。
4. **与《接口文稿》定理 J5 的精确衔接**：J5 考虑最一般 $S_5$ 等变线性反馈 $M_\mathrm{fb}=c_0A_0+c_1A_1+c_2A_2$，其中 $A_0=I_{10}$，$A_1$ 为“配对交叠（两边共端点）”邻接矩阵（对角元 $0$、共端点边对处为 $1$、不交边对处为 $0$），$A_2$ 为“不交对边”邻接矩阵（对角元 $0$、共端点处为 $0$、不交对边处为 $1$，每行恰有 $\binom{3}{2}=3$ 条边与自己不交）。三者与 $M=E^{\mathsf T}E$ 的精确矩阵关系为

$$
A_1=M-3I_{10},\qquad A_2=J_{10}-I_{10}-A_1=J_{10}-M+2I_{10},\qquad A_0+A_1+A_2=J_{10}
$$

（直接在 $W_0,W_1,W_2$ 上检验本征值：$A_1$ 本征值为 $9-3=6$、$4-3=1$、$1-3=-2$；$A_2$ 本征值为 $10-9+2=3$、$0-4+2=-2$、$0-1+2=1$，与 J5 本征值表 $(6,1,-2)$、$(3,-2,1)$ 完全一致）。代入 J5 本征值公式

$$
\mu_0=c_0+6c_1+3c_2,\qquad \mu_{\mathbf4}=c_0+c_1-2c_2,\qquad \mu_{\mathbf5}=c_0-2c_1+c_2,
$$

可精确解得 $L_\mathrm{dev}$（其 $(\mu_0,\mu_{\mathbf4},\mu_{\mathbf5})=(0,4,1)$）对应的唯一参数三元组为

$$
(c_0,c_1,c_2)=\Bigl(\frac{21}{10},\ \frac{1}{10},\ -\frac{9}{10}\Bigr),
\qquad\text{即}\qquad
L_\mathrm{dev}=\frac{1}{10}\bigl(21A_0+A_1-9A_2\bigr).
$$

由此直接读出：

- $c_1-c_2=\frac1{10}-\bigl(-\frac9{10}\bigr)=1\ne0$，由 J5 第 3 条 $\mu_{\mathbf4}-\mu_{\mathbf5}=3(c_1-c_2)=3$，两扇区弛豫系数分裂是 J5 一般判据的特例；
- **但关键增量在于来源不同**：J5 的 $(c_0,c_1,c_2)$ 是外加的候选自由参数；本文的 $L_\mathrm{dev}$ **来自边—面包含矩阵 $E^{\mathsf T}E$ 的组合几何**，其 $4:1$ 本征值比由“3 边共面、共边共面数 1”的离散组合恒等式固定，不需要人为调节 $c_1,c_2$ 去凑 $4:1$；
- 同时 $L_\mathrm{dev}$ 行和为零（$L_\mathrm{dev}\mathbf 1_{10}=0$）且列和为零（对称矩阵），在 $W_0=\mathbb R\mathbf 1_{10}$ 上本征值为 $0$——这使 $L_\mathrm{dev}$ 成为**作用在零均值偏差空间 $W_0^\perp=W_1\oplus W_2$ 上的天然离散差分算子**（拉普拉斯型结构）。

**证明**。1：组合计数已逐条给出。2、3：由 `Fraction` 精确矩阵运算验证 $E^{\mathsf T}E$ 的元素规则、特征多项式（Faddeev–LeVerrier 递推，Cayley–Hamilton 残差严格为 0）、谱投影公式 $P_j=\prod_{k\ne j}\frac{M-\mu_k I}{\mu_j-\mu_k}$ 给出的 $P_0,P_1,P_2$ 满足幂等、两两正交与秩 $1,4,5$，以及与全部 120 个整数置换矩阵乘积逐项相等。4：解线性方程组

$$
c_0+6c_1+3c_2=0,\qquad c_0+c_1-2c_2=4,\qquad c_0-2c_1+c_2=1
$$

第二式减第三式得 $3(c_1-c_2)=3$，故 $c_1=c_2+1$；代回第三式得 $c_0=c_2+3$；代入第一式得 $10c_2+9=0$，解出 $c_2=-\frac9{10}$、$c_1=\frac1{10}$、$c_0=\frac{21}{10}$。由 J5 的 $(c_0,c_1,c_2)\mapsto(\mu_0,\mu_{\mathbf4},\mu_{\mathbf5})$ 行列式非零知其解唯一；代回 $A_0,A_1,A_2$ 本征值核验：$W_0$ 上 $\frac1{10}(21+6-27)=0$，$W_1$ 上 $\frac1{10}(21+1+18)=4$，$W_2$ 上 $\frac1{10}(21-2-9)=1$，全部吻合。$\square$

**不能推出什么**：DF4.3 证明了 $L_\mathrm{dev}$ 的组合几何来源、对称性与谱结构，但**不能**由此直接推出“主模型离散账本动力学必然生成强度为 $\lambda_\mathrm{avg}$、记忆核为 $\mathcal K$ 的 $L_\mathrm{dev}$ 反馈项”。从节点弦离散账本到连续权重反馈方程的机制导出仍是缺口（《节点弦及其差异动力学》缺口 9、19、20 与 `G19`）。下文 DF4.4 是在此**候选反馈算子给定**前提下的条件模型内严格定理。

### 4.4 链 W 对数权重 Volterra 平均化：全局正性、谱分裂与共同水平解耦

**候选动力学设定（条件模型）**。链 W 既有平均化讨论（如 T4）常直接对 $w_p$ 的线性偏差 $w_p-\bar w$ 写演化，若线性偏差负向幅度超过 $\bar w$，会导致 $w_p\le0$（《接口文稿》J5 第 262 行专门指出这一正性保持限制，定理 J7 第 3 条不得不用小幅度参数 $\eta\in(0,1)$ 把振荡幅度限制在 $\bar w$ 的 $(1-\eta)$ 邻域内才能保证 $w_p>0$）。本文改为直接在对数权重坐标 $u_p=\ln w_p$（前提初值 $w_p(0)>0$，故 $u_p(0)\in\mathbb R$ 严格有定义）上写偏差动力学：

$$
u_p(t)=\bar u(t)+v_p(t),\qquad \bar u(t)=\frac{1}{10}\sum_{q=1}^{10}u_q(t),\qquad v(t):=(v_p(t))\in V_{10}^0:=\{v\in\mathbb R^{10}:\mathbf 1_{10}^{\mathsf T}v=0\}=W_1\oplus W_2.
$$

对数偏差向量 $v\in V_{10}^0$ 满足零均值多指数 Volterra 积分微分方程（候选模型）：

$$
\dot v(t)=-\lambda_\mathrm{avg}\int_0^t\mathcal K(t-s)\,L_\mathrm{dev}\,v(s)\,ds+f_v(t),
$$

其中 $\lambda_\mathrm{avg}>0$，$f_v(t)\in V_{10}^0$ 为可选外部偏差驱动（无驱动时取 $f_v\equiv0$），核 $\mathcal K$ 为《通道层文稿》T4 与《接口文稿》J6 采用的**标准归一化正实多指数核**：

$$
\mathcal K(t)=\sum_{a=1}^{M}\frac{w_a}{\tau_a}e^{-t/\tau_a},\qquad \tau_a>0,\quad w_a\ge0,\quad \sum_{a=1}^{M}w_a=1,
$$

满足 $\mathcal K(t)>0$（当至少一个 $w_a>0$ 时）与 $\int_0^\infty\mathcal K(t)\,dt=\sum_a w_a=1$。其 Laplace 变换为 $\widehat{\mathcal K}(s)=\sum_{a=1}^M\frac{w_a}{1+s\tau_a}=\frac{N(s)}{D(s)}$，其中

$$
D(s)=\prod_{a=1}^{M}(1+s\tau_a),\qquad N(s)=\sum_{a=1}^{M}w_a\prod_{b\ne a}(1+s\tau_b).
$$

（**核验说明**：E1 的特征多项式展开须采用 $1+s\tau_a$ 标准归一形式（$\widehat{\mathcal K}(0)=\sum_a w_a=1$），并以 Vieta 断言核验；本文引用的全部数字均来自该归一形式下的核验结果。）

**定理 DF4.4（链 W 对数权重闭环的正性、稳定性、谱分裂与形状—水平解耦）**

1. **零均值不变性与无条件全局正性**：
   - 因为 $L_\mathrm{dev}$ 对称且 $L_\mathrm{dev}\mathbf 1_{10}=0$，有 $\mathbf 1_{10}^{\mathsf T}L_\mathrm{dev}=0$。若初值满足零均值 $v(0)\in V_{10}^0$ 且驱动满足 $f_v(t)\in V_{10}^0$，则 $\frac{d}{dt}(\mathbf 1_{10}^{\mathsf T}v)=-\lambda_\mathrm{avg}\int_0^t\mathcal K(t-s)(\mathbf 1_{10}^{\mathsf T}L_\mathrm{dev})v(s)ds+\mathbf 1_{10}^{\mathsf T}f_v(t)=0$，故对一切 $t\ge0$ 有 $v(t)\in V_{10}^0$，$\frac1{10}\sum_p u_p(t)=\bar u(t)$ 精确成立。
   - **全局正性无条件成立**：定义原始权重 $w_p(t):=e^{u_p(t)}=w_\mathrm{level}(t)\,e^{v_p(t)}$，其中

$$
w_\mathrm{level}(t):=e^{\bar u(t)}=\Bigl(\prod_{p=1}^{10}w_p(t)\Bigr)^{1/10}
$$

为权重的**几何平均共同水平**。对任意 $t\ge0$、任意初值 $w(0)>0$（无论初始偏离幅度多大，即使 $\max_p w_p/\min_p w_p=10^5$ 或更大），都有 $w_p(t)>0$ **严格成立**——**不需要定理 J7 的局部小振幅条件 $|v_p|\le\eta\bar w$**，不存在权重穿零或变负的可能。这就是在对数坐标 $u=\ln w$ 上建模相对于在线性 $w$ 坐标上建模的核心技术优势。
2. **扇区解耦与双扇区 Hurwitz 稳定性**：将 $v$ 按投影分解为 $v=v^{(\mathbf4)}+v^{(\mathbf5)}$，$v^{(\mathbf4)}=P_1v\in W_1$（维数 4），$v^{(\mathbf5)}=P_2v\in W_2$（维数 5）。因 $P_1,P_2$ 与 $L_\mathrm{dev}$ 交换，取无驱动 $f_v=0$ 时方程严格分裂为两个独立扇区方程：

$$
\dot v^{(\mathbf4)}(t)=-\lambda_{\mathbf4}\int_0^t\mathcal K(t-s)\,v^{(\mathbf4)}(s)\,ds,\qquad \lambda_{\mathbf4}:=4\lambda_\mathrm{avg}>0;
$$

$$
\dot v^{(\mathbf5)}(t)=-\lambda_{\mathbf5}\int_0^t\mathcal K(t-s)\,v^{(\mathbf5)}(s)\,ds,\qquad \lambda_{\mathbf5}:=\lambda_\mathrm{avg}>0.
$$

**闭环实现（核来自闭环 Schur 补，不是外置）**：取 $M$ 个隐藏快模 $q_a\in V_{10}^0$，令
$$
B_a:=\sqrt{\frac{w_a}{\tau_a}}H,
\qquad
H:=(\lambda_\mathrm{avg}L_\mathrm{dev})^{1/2}=\sqrt{\lambda_\mathrm{avg}}\bigl(2P_1+P_2\bigr),
\qquad
S=\operatorname{diag}\Bigl(\frac{1}{\tau_1}I_9,\dots,\frac{1}{\tau_M}I_9\Bigr).
$$
增广闭环
$$
\dot v=-\sum_{a=1}^{M}B_aq_a+f_v,
\qquad
\dot q_a=B_a^{\mathsf T}v-\frac{1}{\tau_a}q_a
$$
消去 $q_a$ 后得
$$
\Phi(t)=\sum_{a=1}^{M}B_ae^{-t/\tau_a}B_a^{\mathsf T}
=\lambda_\mathrm{avg}L_\mathrm{dev}\sum_{a=1}^{M}\frac{w_a}{\tau_a}e^{-t/\tau_a}
=\lambda_\mathrm{avg}L_\mathrm{dev}\,\mathcal K(t),
$$
恰为上面的两个扇区方程；隐藏块 $S$ 对称正定且耦合能量守恒，由 §3.0 闭环 Schur 补引理自动正实、全部极点左半平面，并有储能
$$
E=\frac12\lVert v\rVert^2+\frac12\sum_{a=1}^{M}\lVert q_a\rVert^2,
\qquad
\dot E=-\sum_{a=1}^{M}\frac{1}{\tau_a}\lVert q_a\rVert^2\le0 .
$$
在 $W_1$（$\mathbf4$ 扇区）与 $W_2$（$\mathbf5$ 扇区）上 $H$ 的本征值分别为 $2\sqrt{\lambda_\mathrm{avg}}$ 与 $\sqrt{\lambda_\mathrm{avg}}$，故增广闭环的特征多项式分别为 $sD(s)+4\lambda_\mathrm{avg}N(s)$ 与 $sD(s)+\lambda_\mathrm{avg}N(s)$，与下文极点表逐项一致。

每扇区内单模振幅满足标量特征方程 $s+\lambda_j\widehat{\mathcal K}(s)=0$，清分母得多项式

$$
P_{\lambda_j}(s)=sD(s)+\lambda_j N(s)=\prod_{a=1}^M\tau_a\cdot s^{M+1}+c_M s^M+\dots+\lambda_j.
$$

对 $j\in\{\mathbf4,\mathbf5\}$，均有 $\lambda_j>0$，且 $\widehat{\mathcal K}$ 满足严格正实条件，由 §3.2 的**初等严格正实 Hurwitz 定理**，全部 $M+1$ 个特征极点实部严格小于零（$\operatorname{Re}r_k^{(j)}<0$）。因此两个扇区均无源响应**指数收敛到 $0$**，存在常数 $C>0$ 与衰减速率 $\gamma_{\max}>0$ 使

$$
\lVert v(t)\rVert_2\le C\,e^{-\gamma_{\max}t}\lVert v(0)\rVert_2\qquad(\text{当 }f_v\equiv0).
$$

**这打破了定理 J5 第 3 条指出的纯标量反馈（$M=\lambda_\mathrm{avg}I_{10}$，即 T4 标量偏差方程）的 $\mathbf4/\mathbf5$ 同步衰减简并**——同时**完全遵守** J5，因为 J5 只禁止标量算子 $\kappa I_{10}$ 分裂扇区，而 $L_\mathrm{dev}$ 是非平凡 $S_5$ 等变矩阵算子。
3. **精确 Vieta 谱不变量定理（任意 $M$ 成立）**：由韦达定理，对任意 $M\ge1$、任意 $\tau_a>0,w_a\ge0$（$\sum w_a=1$）及任意 $\lambda_j>0$，$P_{\lambda_j}(s)$ 的 $M+1$ 个根 $r_1^{(j)},\dots,r_{M+1}^{(j)}$ 满足两条精确恒等式：

   - **带符号根积严格按 $4:1$ 分裂**：首项（$s^{M+1}$）系数为 $\prod_a\tau_a$，常数项为 $P_{\lambda_j}(0)=\lambda_j N(0)=\lambda_j\sum_a w_a=\lambda_j$（正是归一化条件 $\int_0^\infty\mathcal K dt=1$ 进入之处），故

$$
\prod_{k=1}^{M+1}r_k^{(j)}=(-1)^{M+1}\frac{\lambda_j}{\prod_{a=1}^M\tau_a}
\quad\text{从而}\quad
\frac{\prod_{k=1}^{M+1}r_k^{(\mathbf4)}}{\prod_{k=1}^{M+1}r_k^{(\mathbf5)}}=\frac{\lambda_{\mathbf4}}{\lambda_{\mathbf5}}=\frac{4\lambda_\mathrm{avg}}{\lambda_\mathrm{avg}}=4.
$$

   - **根实部总和（总阻尼迹）严格相等**：$N(s)=\sum_a w_a\prod_{b\ne a}(1+s\tau_b)$ 的最高次数是 $M-1$（不是 $M$），故 $\lambda_jN(s)$ **不贡献 $s^M$ 次项**；而 $sD(s)$ 的 $s^M$ 系数等于 $D(s)$ 的 $s^{M-1}$ 系数 $\sum_a\prod_{b\ne a}\tau_b$。因此 $c_M=\sum_a\prod_{b\ne a}\tau_b$ 与 $\lambda_j$ 无关，得

$$
\sum_{k=1}^{M+1}\operatorname{Re}r_k^{(j)}=-\frac{c_M}{\prod_a\tau_a}=-\sum_{a=1}^{M}\frac{1}{\tau_a}\qquad(j\in\{\mathbf4,\mathbf5\},\ \text{两扇区完全相同}).
$$

**物理意义**：非平凡反馈 $L_\mathrm{dev}$ 并没有简单地“把所有弛豫模的阻尼统一放大 4 倍”（那样会保持根的比例谱不变形、也不改变特征频率比），而是在**保持总阻尼预算 $\sum\operatorname{Re}r_k=-\sum_a1/\tau_a$ 不变**的前提下，**重新分配极点在复平面上的位置——同时改变根积（$4:1$）、慢模包络衰减率与准周期振荡频率**。这直接解释了为什么标量反馈（J5 禁止分裂的情形）与矩阵反馈在此处表现出完全不同的谱行为。
4. **配对形状收敛与共同水平变化严格解耦**：在 $f_v\equiv0$（无持续非均匀源）下，由第 2 条 $v(t)\to0$ 指数收敛，因此对**任意**共同对数水平轨迹 $\bar u(t)$（例如危机化—稀释阶段 $\bar u(t)$ 持续下降，或增长阶段 $\bar u(t)$ 上升，只要可测/连续使积分有意义），都有

$$
\frac{w_p(t)}{w_\mathrm{level}(t)}=e^{v_p(t)}\longrightarrow1\qquad(p=1,\dots,10\ \text{一致指数收敛}).
$$

从而：

   - $\max_p\bigl\lvert w_p(t)/w_\mathrm{level}(t)-1\bigr\rvert\to0$（链 W 配对权重形状收敛到全等）；
   - $Q_{w(t)}$ 的归一化 Gram 矩阵满足 $G^Q(w(t))=w_\mathrm{level}(t)G^Q(e^{v}) \to 5w_\mathrm{level}(t)\,C_4$（与共同因子 $w_\mathrm{level}$ 同比例），等边度量序参量

$$
\chi_{A_4}(w(t))\longrightarrow0;
$$

   - 简单根在 $Q_{w(t)}$ 下的夹角余弦收敛到 $-\frac14$（正四单纯形几何形状恢复）；
   - **但共同水平 $w_\mathrm{level}(t)=e^{\bar u(t)}$ 本身不收敛到固定常数也不被迫归零**：它随 $\bar u(t)$ 独立上升或稀释下行。若 $\bar u(t)\to-\infty$（例如持续稀释），则 $w_p(t)$ 与 $\bar w$ 一起趋于 $0$，**比值 $w_p(t)/w_\mathrm{level}(t)$ 依然收敛到 $1$**，$Q_{w(t)}$ 依然是等边 Gram（只是整体度量尺度随水平缩小）。这正是“③ 平均化收窄的是差异（形状），不是把共同水平压成零”在链 W 上的严格数学体现。
5. **非平衡二阶矩环绕（与持续源／浴涨落衔接）**：若存在非零持续随机或准周期偏差驱动 $f_v(t)$（例如 §3 的浴随机力 $\zeta(t)$ 或外部非零频准周期驱动），线性系统在 $W_1,W_2$ 上的功率传递函数 $|s+\lambda_j\widehat{\mathcal K}(s)|^{-2}$（$s=i\omega$）在上述共轭极点虚部附近产生**共振谱峰**——即使一阶矩平均 $\mathbb E[v(t)]$ 收敛到中心 $0$，二阶矩 $\mathbb E[v(t)v(t)^{\mathsf T}]$ 仍可达非零平稳值，形成**围绕 $A_4$ 中心的持续非零方差环绕**。这一定性结论与《接口文稿》定理 J6、J7 的非死寂准周期环绕读法在机制上衔接（J6/J7 只取外部零均值准周期源，本文未重证 J7 的具体频率数值，只指出同一传递函数极点结构产生谱峰）。

**证明**。1、2、4 已在上文括号中给出严格证明（指数映射 $e^x>0$ 全局成立；$\lVert v(t)\rVert$ 指数界来自 Hurwitz 线性系统的标准矩阵指数估计——Markovian 增广状态空间是有限维常系数线性系统，全部特征值实部 $\le-\gamma<0$ 蕴含增广矩阵指数 $\|e^{A_\mathrm{aug}t}\|\le Ce^{-\gamma t}$）。3 的两条 Vieta 恒等式证明已在上文系数展开中完整给出。5 为线性随机系统传递函数的基本事实（有理传递函数极点 $r_k^{(j)}=-\gamma_k\pm i\omega_k$ 给出脉冲响应 $e^{-\gamma_k t}\cos(\omega_k t+\phi)$，被有色平稳输入激励时输出功率谱在 $\omega\approx\omega_k$ 出现共振峰）。$\square$

**数值与精确自检（E 组与 F2）**。取 $M=2$，$w=(0.6,0.4)$，$\tau=(0.8,2.5)$，$\lambda_\mathrm{avg}=1.2$（故 $\lambda_{\mathbf4}=4.8$，$\lambda_{\mathbf5}=1.2$）：

| 核验项 | $\mathbf4$ 扇区（$\lambda_{\mathbf4}=4.8$） | $\mathbf5$ 扇区（$\lambda_{\mathbf5}=1.2$） |
|:---|:---|:---|
| 特征方程次数（$M+1$） | 3 次多项式（3 个极点） | 3 次多项式（3 个极点） |
| 完整极点 $(\operatorname{Re}r,\ \operatorname{Im}r)$ | $(-0.56397,\ 0)$；$(-0.54301,\ \pm1.99014)$ | $(-0.63267,\ 0)$；$(-0.50867,\ \pm0.83044)$ |
| 极点实部是否全部严格 $<0$ | 是（全部负） | 是（全部负） |
| 准周期振荡角频率 $\omega_j$ | $\omega_{\mathbf4}\approx1.99014$ | $\omega_{\mathbf5}\approx0.83044$（频率比 $\omega_{\mathbf4}/\omega_{\mathbf5}\approx2.396$） |
| 根实部总和（Vieta 理论值 $-\sum 1/\tau_a=-1.65$） | $-1.65000000$（数值与理论一致） | $-1.65000000$（数值与理论一致） |
| 带符号根积（Vieta 理论值 $-\lambda_j/2$） | $-2.40000000$ | $-0.60000000$ |

两扇区根积之比数值计算为 **$4.0000000000+1.85\times10^{-16}j$**（与精确理论值 $4$ 的偏差为 $10^{-16}$ 量级浮点舍入）。$F2$ 核验：$L_\mathrm{dev}$（$S_5$ 等变）驱动的 Volterra 传播算子与随机抽取的 $20$ 个 $S_5$ 置换矩阵的最大交换误差为 **$0.00\times10^{0}$**——即 $v(t;P_\sigma u_0)=P_\sigma v(t;u_0)$ 在数值精度内精确成立，**$S_5$ 可交换分布在该线性闭环动力学下严格保持为 $S_5$ 可交换分布**（不会自发破坏置换对称的分布结构）。

**共同水平稀释与形状收敛同步追踪**（`run_group_E` 中对 $\dot v=-\lambda_\mathrm{avg}\int\mathcal K(t-s)L_\mathrm{dev}v(s)ds$ 的精确 Markovian 嵌入 RK4 积分，增广辅助变量满足 $\dot z_a=(v-z_a)/\tau_a$，无卷积截断误差；同时令共同水平 $w_\mathrm{level}(t)=e^{\bar u(t)}$ 从 $1.2$ 持续稀释到约 $0.2$）：

| $t$ | $w_\mathrm{level}(t)$ | $\max_p\lvert w_p/w_\mathrm{level}-1\rvert$ | $\max_{a\ne b}\lvert\cos(k_a,k_b)+\frac14\rvert$ | $\chi_{A_4}(w(t))$（$S_5$ 不变） |
|:---|:---|:---|:---|:---|
| $0$（初值） | $1.2000$ | $2.1191$（最大相对偏差逾 2 倍） | $0.2079$ | $O(1)$ 初始破缺 |
| $2$ | $0.9939$ | $3.756\times10^{-1}$ | $5.311\times10^{-2}$ | $1.466\times10^{-1}$ |
| $10$ | $0.5591$ | $3.112\times10^{-3}$ | $4.932\times10^{-4}$ | $1.524\times10^{-3}$ |
| $30$ | $0.2805$ | $2.129\times10^{-7}$ | $4.674\times10^{-8}$ | $5.257\times10^{-8}$ |
| $100$ | $0.2014$（稀释约 6 倍） | $2.220\times10^{-16}$ | $0.000$（机器精度下为 $0$） | $1.378\times10^{-16}$ |

可见在共同水平 $w_\mathrm{level}$ 被稀释约 **6 倍**的同时，权重形状比值与正四单纯形几何偏差 $\chi_{A_4}$ 一路指数收敛到 **$10^{-16}$ 机器精度**。这定量展示了**链 W 上形状平均化与共同水平稀释各自独立演化**。

**不能推出什么**：

- 不能由 DF4.4 推出链 P 的 $\pi_i=R_i^{H}/D_i$ 按同一核收敛到 $\bar\pi$（链 W 的 $w_p$ 收敛与链 P 的 $\pi_i$ 收敛之间隔着未闭合的动力学桥，T7 只给静态字典）；
- 不能由 DF4.4 推出 $w_p$ 的共同水平 $w_\mathrm{level}$ 被第一性锁定在某个物理常数（本文定理反而证明形状收敛对 $w_\mathrm{level}$ 轨迹无约束；$w=g_\mathrm{eff}\alpha^2=C_\xi/5$ 一类的定量定标是 T6 条件性第 5 条的候选焊接假设，本文不证明其数值）；
- 不能推出 $\mathrm{SU}(5)$ 作为标准模型意义上物理规范群的规范场内容（规范势 $A_\mu$、场强 $F_{\mu\nu}$、主丛、物质表示与物理规范群指认均未给出；SU(5) 在此只作为物理群／代数结构层级，不确定是否是标准模型意义上的物理规范群——与发生学 §13.8 口径一致，缺口 21 状态不变）。

### 4.5 从 $S_5$ 到 $S_4$：为什么 $A_4$ 对称本身给不出 $(3,1)$ 时空号差

这一命题对回答用户“$A_4$ 是否和时空一起出现”至关重要。外部物理时空是 $3+1$ 维，度规号差为 $(3,1)$（或 $(1,3)$）。而链 W／链 X 的通道组织空间 $H=\{x\in\mathbb R^5:\sum x_a=0\}\cong\mathbb R^4$ 也是 4 维。一个自然的问题是：第 ⑤ 阶生成的正四单纯形 $A_4$ 度量（$H$ 上的内积 $Q_w$）是不是就已经是 $(3,1)$ 洛伦兹时空度规？

**定理 DF4.5（对称群对不变双线性型惯性的限制定理）**

1. **完整 $S_5$ 对称只允许正定型或负定型内积**：考虑 $H$ 上的对称双线性型 $B$（在 $H$ 的任一固定基底下的 $4\times4$ 实对称矩阵），要求其满足 $S_5$ 置换不变性（$B(\Pi_\sigma u,\Pi_\sigma v)=B(u,v)$ 对一切 $\sigma\in S_5$ 与 $u,v\in H$ 成立，其中 $\Pi_\sigma$ 为 $H$ 上的坐标置换作用）。则满足条件的对称双线性型空间维数**严格等于 $1$**：存在常数 $\kappa\in\mathbb R$ 使

$$
B(u,v)=\kappa\,\langle u,v\rangle_\mathrm{std}\quad\text{（或等价地，在 }k_a\text{ 内积读出下 }B=c\,Q_{\mathbf 1}\text{）},
$$

即矩阵正比于 $\operatorname{id}_H$（或 $5\times5$ 表示下 $M=aI_5+bJ_5$，限制到 $H$ 上为 $aI_5|_H$）。因此当 $B$ 非退化（$\kappa\ne0$）时，其**惯性指数只能是 $(4,0)$（$\kappa>0$，正定型欧氏内积）或 $(0,4)$（$\kappa<0$，负定型）**，**严格不可能为 $(3,1)$ 或 $(1,3)$**。
2. **$S_4$（保持 $4+1$ 通道划分）不变双线性型允许 $(3,1)$ 号差**：若对称性缩减为保持五通道中某一特定通道（例如定义 23 中 $e_\text{余}$ 对应的“余”通道，取 $e_5$）不动、置换其余 4 个活性通道 $\{1,2,3,4\}$ 的子群 $S_4\subset S_5$（对应定义 23 的 $4+1$ 分解），则 $S_4$ 不变的对称双线性型空间维数为 **$2$**，一般形式为

$$
Q_{A,B}(x,y)=A\sum_{a=1}^{4}x_a y_a+B\,x_5 y_5\qquad(x,y\in\mathbb R^5).
$$

限制到零和超平面 $H$ 上（用 $x_5=-\sum_{a=1}^4x_a$ 消元，或在 $H$ 的坐标表示下）矩阵可写为 $A\,I_4+B\,J_4$（$J_4$ 为 $4\times4$ 全 1 矩阵），其 4 个本征值精确为

$$
\{A+4B,\ A,\ A,\ A\}.
$$

因此惯性指数的精确分类为：

   - 当 $A>0$ 且 $A+4B<0$ 时，4 个本征值中恰有 **3 个为正（$A$）、1 个为负（$A+4B$）**，惯性指数精确等于 **$(3,1)$**（实例：$A=1,B=-1$ 时本征值为 $\{1,1,1,-3\}$，排序本征值 $\{-3,1,1,1\}$，惯性指数 $(3,1)$）；
   - 反之，号差为 $(3,1)$（且正号空间对应活性四维子空间内方向、负号对应特殊剩余方向）的非退化 $S_4$ 不变双线性型，参数充要条件即 $A>0$ 且 $A+4B<0$（全反号时给出 $(1,3)$ 的等价物理号差）。

**证明**。1：设 $M\in\mathbb R^{5\times5}$ 为与所有坐标置换矩阵 $\Pi_\sigma$ 交换的实对称矩阵，即 $M\Pi_\sigma=\Pi_\sigma M$ 对一切 $\sigma\in S_5$ 成立。由矩阵元关系 $M_{kl}=M_{\sigma(k),\sigma(l)}$ 对一切置换成立可知：对角元 $M_{aa}$ 全等于同一常数 $a$（任意两对角指标可由对换互换），非对角元 $M_{ab}$（$a\ne b$）全等于同一常数 $b$（$S_5$ 在无序对 $\{a,b\}$ 上作用传递），故 $M=(a-b)I_5+bJ_5$。若要求 $B$ 作为算子把 $H$ 映入 $H$（零和限制 $M\mathbf 1_5=0$），则 $(a-b)+5b=0$，故 $b=-\frac{a-b}{5}$，令 $\alpha=a-b$ 即得 $M=\alpha(I_5-\frac15J_5)=\alpha K$，其中 $K|_H=\operatorname{id}_H$。因此 $M$ 限制在 $H$ 上的所有非零本征值全等于 $\alpha$，惯性指数只能是 $(4,0)$、$(0,4)$（或 $\alpha=0$ 的零矩阵）。（G4 用全部 120 个置换矩阵的 `Fraction` RREF 精确验证：与所有置换交换的对称矩阵在 $\mathbb R^5$ 中维数为 $2$，叠加零和条件 $M\mathbf 1_5=0$ 后维数严格等于 $1$。）
2：在 $H$ 的坐标 $(x_1,\dots,x_4)$（其中 $x_5=-\sum_{a=1}^4x_a$）下，任意 $S_4$ 不变的二次多项式 $Q(x)$ 只能由两个基本 $S_4$ 不变二次式 $\sigma_2^{(1)}:=\sum_{a=1}^4x_a^2$ 与 $\sigma_2^{(2)}:=\bigl(\sum_{a=1}^4x_a\bigr)^2$ 线性组合而成。事实上，展开代入 $x_5=-\sum_{a=1}^4x_a$ 得 $x_5^2=\bigl(\sum_{a=1}^4x_a\bigr)^2=\sigma_2^{(2)}$，$x_5\sum_{a=1}^4x_a=-\sigma_2^{(2)}$，以及 $\sum_{1\le a<b\le4}x_ax_b=\frac12(\sigma_2^{(2)}-\sigma_2^{(1)})$——全部归并为 $\sigma_2^{(1)},\sigma_2^{(2)}$ 的常系数组合。因此限制在 $H$ 上的双线性型恰为**二维参数族**

$$
Q_H(x,y)=\bigl(A\,I_4+B\,J_4\bigr)\ \text{矩阵形式}\quad\Longleftrightarrow\quad Q_H(x,x)=A\sum_{a=1}^4x_a^2+B\Bigl(\sum_{a=1}^4x_a\Bigr)^2,
$$

即对角元 $A+B$、非对角元 $B$ 的矩阵 $AI_4+BJ_4$（A6 直接以一般 $S_4$ 不变矩阵基作 `Fraction` RREF，精确验证在 $H$ 上解空间维数严格为 $2$）。矩阵 $AI_4+BJ_4$ 对全 1 向量 $(1,1,1,1)$ 方向的特征值为 $A+4B$（$J_4$ 特征值 $4$），对与 $(1,1,1,1)$ 正交的 3 维子空间的特征值全为 $A$（$J_4$ 特征值 $0$，三重），故 4 个本征值精确为 $\{A+4B,\ A,\ A,\ A\}$。于是当 $A>0$ 且 $A+4B<0$ 时，三个正本征值与一个负本征值给出惯性指数精确为 **$(3,1)$**（例如 $A=1,B=-1$ 时本征值 $\{1,1,1,-3\}$）；反之，若 $H$ 上的 $S_4$ 不变双线性型惯性指数等于 $(3,1)$（即 3 正 1 负），因为三重简并本征值 $A$ 在 $S_4$ 不变子空间上重数为 $3\ne1$，该三重简并值 $A$ 必须为正、单值 $A+4B$ 必须为负，充要条件正是 $A>0,\ A+4B<0$（反号情形 $A<0,A+4B>0$ 给出惯性指数 $(1,3)$）。$\square$

**发生学意义（为 §7 埋下严格定理基础）**：

1. $A_4$ 正四单纯形的内积度量（$S_5$ 对称）在 $H$ 上只能产生**正定型欧氏内积**（惯性 $(4,0)$）——它是**内部组织空间的度量**，不是外部洛伦兹时空度规；
2. 外部时空 $(3,1)$ 号差的出现，在代数上**必然要求破缺 $S_5$ 全对称到保持 $4+1$ 通道角色划分的子群（如 $S_4$）**，让某一个通道（“余”通道或时间/外部度规方向）与其他 4 个通道承担不同的惯性角色（本征值 $A+4B<0$ 对 $A>0$）；
3. 而按定义 23，五通道零和流本来就是 $(\text{产},\text{持},\text{收},\text{支},\text{余})$ 的账目平衡：$4+1$ 划分（活性四维 $u_i^{(\tau)}=(P_i^{(\tau)},-m_i^{(\tau)},I_i^{(\tau)},-O_i^{(\tau)})$ 加余通道）是链 X 节点层就存在的**通道语义划分**，但在第 ⑤ 阶 $A_4$ 组合对称达到峰值（$S_5$ Weyl 对称）时，这种通道语义差异被群对称抹平。只有在后续环节（闭环、时间方向或时空相变 II 中通道角色重新分工）使 $S_5\to S_4$ 的对称破缺发生时，$(3,1)$ 号差才具备出现的代数条件。**因此，“$A_4$ 作为正四单纯形几何单元与外部洛伦兹时空的锁合显影”确实应当与时空涌现同阶段发生，但 $A_4$ 的 10 维组合组织空间与根系骨架不可能等到那时才第一次出现**——它必须先在内部组织空间就位（第 ⑤ 阶）。这为 §7 给出推荐 $H_\mathrm{co}^\mathrm{w}$ 提供了决定性依据。

---

## 5 一阶矩 $A_4$ 与二阶矩涨落的严格共存：化解“严格等边自由度为零”的群论定理

本节回到链 W（权重空间 $\mathbb R^{10}$ 与内积 $Q_w$），处理发生学第 13 条指出的核心困难：“严格等边的正四单纯形几何自由度为零，只剩组合曲率量子 $n_f$，给不出连续的 $\delta v_\tau$”。本节证明：**若把“正四单纯形几何”理解为系综一阶矩（或群平均）的期望内积几何，而把连续涨落自由度放在二阶矩（方差与协方差谱）上，则严格 $A_4$ 几何与非零连续内积涨落不仅不矛盾，而且对所有 $S_5$ 不变概率分布无条件共存**。这比只举单个例子更强：它是一个纯群论的分布无关定理。

### 5.1 群平均传递定理（DF5.1）

先给出无随机性的群轨道平均恒等式与随机变量的系综平均定理。

**定理 DF5.1（$S_5$ 群平均与系综期望的一阶矩精确 $A_4$ 定理）**

1. **确定性向量的 $S_5$ 轨道平均恒等式**：对任意向量 $w^{(0)}\in\mathbb R^{10}$（哪怕 10 个分量极度不均匀），记 $P_\sigma$ 为 $\sigma\in S_5$ 在十类配对空间 $\mathbb R^{10}$ 上诱导的边置换作用，则其全群轨道平均恒等于常数向量

$$
\frac{1}{120}\sum_{\sigma\in S_5}P_\sigma w^{(0)}=\bar w_\mathrm{arith}\bigl(w^{(0)}\bigr)\,\mathbf 1_{10},
\qquad \bar w_\mathrm{arith}\bigl(w^{(0)}\bigr)=\frac{1}{10}\sum_{p=1}^{10}w_p^{(0)}.
$$

2. **随机权重系综期望定理**：设 $W=(w_{ab})_{1\le a<b\le5}$ 是定义在概率空间 $(\Omega,\mathcal F,\mathbb P)$ 上的 $\mathbb R^{10}$ 值随机向量，满足：

   - （$S_5$ 置换不变分布）对一切 $\sigma\in S_5$，$P_\sigma W$ 与 $W$ 同分布；
   - （一阶矩有限）$\mathbb E[\lvert w_p\rvert]<\infty$ 对一切 $p$ 成立。

   则 $\mathbb E[W]=\bar w_\mathrm{ens}\,\mathbf 1_{10}$，其中 $\bar w_\mathrm{ens}=\mathbb E[w_p]$ 与分量 $p$ 无关，且 $\bar w_\mathrm{ens}=\frac1{10}\sum_{q}\mathbb E[w_q]$。
3. **期望内积保持线性、严格给出正四单纯形**：由 $Q_w(u,v)$ 对 $w$ 的线性性，定义**系综平均内积**（期望度量）为 $\overline Q(u,v):=\mathbb E[Q_W(u,v)]$，则

$$
\overline Q(u,v)=\mathbb E\Bigl[\sum_{a<b}w_{ab}(u_a-u_b)(v_a-v_b)\Bigr]=\sum_{a<b}\mathbb E[w_{ab}](u_a-u_b)(v_a-v_b)=Q_{\mathbb E[W]}(u,v).
$$

若进一步 $w_p>0$ 几乎处处成立（从而 $\bar w_\mathrm{ens}>0$），则：

   - 期望拉普拉斯矩阵为 $\Theta_\mathrm{ens}:=\Theta(\mathbb E[W])=L(\mathbb E[W])=\bar w_\mathrm{ens}(5I_5-J_5)=5\bar w_\mathrm{ens}K$（$K=I_5-\frac15J_5$），在 $H$ 上 $\Theta_\mathrm{ens}|_H=5\bar w_\mathrm{ens}\,\operatorname{id}_H$；
   - 五个重心向量 $k_a$ 在期望内积 $\overline Q=Q_{\mathbb E[W]}$ 下的内积满足

$$
\overline Q(k_a,k_b)=Q_{\mathbb E[W]}(k_a,k_b)=
\begin{cases}
4\bar w_\mathrm{ens}, & a=b,\\
-\bar w_\mathrm{ens}, & a\ne b,
\end{cases}
$$

从而任意 $a\ne b$ 的两两夹角余弦**精确等于**

$$
\cos_{\overline Q}(k_a,k_b)=\frac{-\bar w_\mathrm{ens}}{\sqrt{4\bar w_\mathrm{ens}\cdot4\bar w_\mathrm{ens}}}=-\frac14;
$$

   - 简单根 Gram 矩阵满足 $Q_{\mathbb E[W]}(\alpha_r,\alpha_s)=\overline Q(\alpha_r,\alpha_s)=5\bar w_\mathrm{ens}(C_4)_{rs}$（精确正比于嘉当矩阵 $C_4$，比例系数 $c=5\bar w_\mathrm{ens}$）；
   - 破缺序参量满足 $\chi_{A_4}(\mathbb E[W])=0$（严格为零，非渐近近似）。

**证明**。1：令 $\mathcal A(w):=\frac1{120}\sum_{\sigma\in S_5}P_\sigma w$。对任意固定的 $\tau\in S_5$，由群乘法封闭性 $\tau\sigma$ 遍历 $S_5$，故 $P_\tau\mathcal A(w)=\frac1{120}\sum_{\sigma}P_{\tau\sigma}w=\mathcal A(w)$，即 $\mathcal A(w)$ 是 $S_5$ 不变向量。由于 $S_5$ 在 $\binom{5}{2}=10$ 个无序对指标上作用传递（任意两个边指标 $\{a,b\},\{c,d\}$ 之间存在置换 $\sigma$ 使 $\{\sigma(a),\sigma(b)\}=\{c,d\}$），不变向量的 10 个分量必须全部相等；又因每个 $P_\sigma$ 只是坐标重排，保持总和 $\sum_q w_q$ 不变，故公共分量值等于 $\frac1{10}\sum_q w_q=\bar w_\mathrm{arith}(w)$。2：随机变量期望算子 $\mathbb E$ 与确定性线性算子 $P_\tau$ 交换（$\mathbb E[P_\tau W]=P_\tau\mathbb E[W]$），由 $P_\tau W$ 与 $W$ 同分布得 $\mathbb E[W]=\mathbb E[P_\tau W]=P_\tau\mathbb E[W]$ 对一切 $\tau$ 成立，故 $\mathbb E[W]$ 是 $S_5$ 不变向量，同理 10 个分量全等且公共值为总和期望的 $1/10$。3：由 $Q_w$ 对 $w$ 线性（求和与常数倍数和期望交换）得 $\overline Q=Q_{\mathbb E[W]}$；其余各项由 $\mathbb E[W]=\bar w_\mathrm{ens}\mathbf 1_{10}$ 代入 DF4.1 第 3 条与 DF4.2 第 2、4 条立得。$\square$

**意义**。这条定理把“正四单纯形 $A_4$ 是怎么涌现出来的”从一个脆弱的、要求每个样本都静态等边的强条件，放宽为一个**极强的群对称结论**：

> **只要微观权重分布具有通道重标号置换不变性（$S_5$ 不变），无论单个微观构型的权重偏离等权有多远、概率分布多么偏斜，系综平均内积 $\overline Q$ 都精确（零误差、零渐近）给出正四单纯形 $A_4$ 的内积结构！**

这与《通道层文稿》定理 T3（“单轨道：等权 $\iff$ 通道重标号不变”）的关系是互补且递进的：T3 断言**静态权重向量 $w$ 本身**在 $S_5$ 下不变当且仅当 $w$ 全等；DF5.1 断言**概率分布**在 $S_5$ 下不变时，其**一阶矩期望向量 $\mathbb E[W]$** 自动全等——微观样本不必静态不变，只需统计规律不变！

### 5.2 极端有理数实例与 Jensen 共同水平放大桥（DF5.2）

**定理 DF5.2（极端非对称底构型的精确群轨道平均闭式与 Jensen 放大）**

1. **显式闭式**：取任意底构型 $w^{(0)}_{ab}=s_a s_b$，其中 $s_a=2^{g_a}>0$（$a=1,\dots,5$，$g_a$ 为实数，特别可取整数使 $s_a$ 为 2 的整数幂）。在 $S_5$ 轨道均匀分布（120 个置换轨道成员各以概率 $1/120$ 出现）下，任意指定无序对 $\{a,b\}$ 上的系综期望权重满足精确闭式

$$
\mathbb E_\mathrm{orb}[w_{ab}]=\bar w=\frac{1}{10}\sum_{1\le u<v\le5}s_u s_v=\frac{1}{20}\Bigl(\bigl(\sum_{u=1}^5 s_u\bigr)^2-\sum_{u=1}^5 s_u^2\Bigr)=\frac{S_1^2-S_2}{20},
$$

其中 $S_1=\sum_{u=1}^5 s_u$，$S_2=\sum_{u=1}^5 s_u^2$。
2. **极端数值实例（全部 `Fraction` 精确核验）**：取

$$
g=(6,\ 3,\ -1,\ -3,\ -5),\qquad s=2^g=\Bigl(64,\ 8,\ \frac12,\ \frac18,\ \frac1{32}\Bigr).
$$

该单一样本的 10 条边权 $s_as_v$ 为：$512, 32, 8, 2, 4, 1, \frac14, \frac1{16}, \frac1{64}, \frac1{256}$，最大边权与最小边权之比达

$$
\frac{\max_p w_p^{(0)}}{\min_p w_p^{(0)}}=\frac{512}{1/256}=512\times256=131072=2^{17},
$$

跨越约 $5.12$ 个十进制数量级（极端非等权、极度不均匀）！但其 $S_5$ 群轨道平均的 10 个分量**全部精确等于**

$$
\bar w=\frac1{10}\Bigl(512+32+8+2+4+1+\frac14+\frac1{16}+\frac1{64}+\frac1{256}\Bigr)=\frac1{10}\cdot\frac{143189}{256}=\frac{143189}{2560}=55.933203125.
$$

（等价手算核验：$S_1=\frac{2048+256+16+4+1}{32}=\frac{2325}{32}$，$S_2=64^2+8^2+\frac14+\frac1{64}+\frac1{1024}=\frac{4260113}{1024}$，$\frac{S_1^2-S_2}{20}=\frac{1}{20}\cdot\frac{5405625-4260113}{1024}=\frac{1145512}{20480}=\frac{143189}{2560}$。）代入 DF5.1 得期望内积的重心内积对角元精确为 $\frac{143189}{640}$、非对角元精确为 $-\frac{143189}{2560}$，比精确为 $-1/4$。
3. **Jensen 共同水平放大（连接温度—平均量桥 DF3.4）**：注意到上述底指数 $g_a$ 满足算术平均 $\frac1{5}\sum_a g_a=\frac{6+3-1-3-5}{5}=0$。如果误用“先平均对数指数再取指数”的规则，会得到基准参考值 $2^{\mathbb E[g_a+g_b]}=2^{0}=1$。然而真实的算术系综平均权重却是

$$
\bar w_\mathrm{ens}=\frac{143189}{2560}\approx55.9332\gg1.
$$

这正是 Jensen 不等式 $e^{\mathbb E[u]}\le\mathbb E[e^u]$（对非退化分布严格不等号成立）的指数放大效应：$\mathbb E[w_{ab}]=\mathbb E[e^{u_{ab}}]$ 相对于 $e^{\mathbb E[u_{ab}]}$ 被权重对数的方差严格放大。这意味着：**在 $S_5$ 不变系综中，即使权重对数涨落的中心位置固定，增强涨落强度（在本模型类比中对应更宽的分布／更高的无序度）也会改变一阶矩共同水平 $\bar w_\mathrm{ens}$，但不会改变 $\mathbb E[W]$ 的正四单纯形等边形状（$w_p$ 期望全等）**——又一次精确印证 §3 DF3.4“共同水平与涨落方差通过非线性平均耦合，而形状判据 $\chi_{A_4}$ 可以与之解耦”的结构。
4. **有限样本均值的经验收敛（大数律）**：若从该 $S_5$ 不变轨道分布中独立抽取 $M$ 个样本并取样本平均权重 $\bar w^{(M)}=\frac1M\sum_{m=1}^M W^{(m)}$，由弱大数定律 $\bar w^{(M)}\xrightarrow{\mathbb P}\bar w_\mathrm{ens}\mathbf 1_{10}$，再由 $\chi_{A_4}$ 在 $w>0$ 上的连续性得 $\chi_{A_4}(\bar w^{(M)})\xrightarrow{\mathbb P}0$。数值实例（固定随机种子独立抽样，E3）：

| 样本数 $M$ | $20$ | $200$ | $2000$ |
|:---|:---|:---|:---|
| $\chi_{A_4}\bigl(\bar w^{(M)}\bigr)$ | $0.57404$ | $0.11603$ | $0.05074$ |

样本均值随 $M$ 增大以统计误差尺度 $O(1/\sqrt M)$ 逼近 $0$，而系综期望本身在任意有限 $M$ 之外都是**精确数学 $0$**（$M=\infty$ 的期望值）。

**证明**。1：在 $\sigma$ 均匀遍历 $S_5$ 的 120 个元素时，对固定的无序对 $\{a,b\}$，有序对 $(\sigma(a),\sigma(b))$ 均匀遍历全部 $5\times4=20$ 个不同有序指标对，每个有序对恰被 $3!=6$ 个置换取到。每个无序对 $\{u,v\}$ 对应两个有序对 $(u,v),(v,u)$，而 $s_us_v=s_vs_u$，故 $s_us_v$ 在 120 个样本中**恰出现 $2\times6=12$ 次**（$12\times10=120$ 核对）。因此 $\frac1{120}\sum_{\sigma}s_{\sigma(a)}s_{\sigma(b)}=\frac{12}{120}\sum_{\{u,v\}}s_us_v=\frac1{10}\sum_{\{u,v\}}s_us_v$。恒等式 $\sum_{u<v}s_us_v=\frac12(S_1^2-S_2)$ 由 $(\sum s_u)^2=\sum s_u^2+2\sum_{u<v}s_us_v$ 展开即得。2、3、4：直接代入数值与引用 DF5.1、Jensen 不等式及弱大数定律。$\square$

### 5.3 二阶矩内积涨落的非零共存定理（DF5.3）与发生学第 13 条的精确化

现在给出本节核心：系综一阶矩严格 $A_4$ 的同时，**每一个瞬时内积与内积模长都在进行强烈的非零随机涨落**。

**定理 DF5.3（$S_5$ 不变系综的内积瞬时方差结构与共存定理）**

1. **协方差矩阵的 $S_5$ 不变性降维定理**：设 $W\in\mathbb R^{10}$ 满足 $S_5$ 置换不变分布且二阶矩有限。则其 $10\times10$ 协方差矩阵 $\Sigma_w:=\operatorname{Cov}(W)$（其中 $(\Sigma_w)_{pq}=\mathbb E[w_pw_q]-\mathbb E[w_p]\mathbb E[w_q]$）满足 $\Sigma_wP_\sigma=P_\sigma\Sigma_w$ 对一切 $\sigma\in S_5$ 成立，故必属于 J5 的三参数交换代数，即存在实常数 $\gamma_0,\gamma_1,\gamma_2$ 使

$$
\Sigma_w=\gamma_0A_0+\gamma_1A_1+\gamma_2A_2,
$$

在 $W_0,W_1,W_2$ 三个正交不变扇区上的特征值分别为 $\mu_0=\gamma_0+6\gamma_1+3\gamma_2$、$\mu_{\mathbf4}=\gamma_0+\gamma_1-2\gamma_2$、$\mu_{\mathbf5}=\gamma_0-2\gamma_1+\gamma_2$。进一步由 $\Sigma_w$ 对称半正定，要求

$$
\mu_0\ge0,\qquad \mu_{\mathbf4}\ge0,\qquad \mu_{\mathbf5}\ge0.
$$

**物理意义**：$10\times10$ 对称矩阵原本有 $\frac{10\times11}{2}=55$ 个独立矩阵元（对应 55 个独立方差与协方差），但通道置换对称性 $S_5$ 把内积/权重的涨落二阶矩结构**严格约束为至多 3 个独立的二阶矩参数**（分别描述全同水平涨落、$\mathbf4$ 扇区形状涨落与 $\mathbf5$ 扇区形状涨落）！
2. **连接内积与模长内积的瞬时方差非零且各向同性**：对任意 $S_5$ 不变分布（$w_p>0$ a.s.，非退化即 $\Sigma_w\ne0$）：

   - 所有 $10$ 条边的连接内积 $Q_W(k_a,k_b)=-w_{ab}$（$a\ne b$）的瞬时方差**全部相等**且精确等于 $\sigma_w^2:=\operatorname{Var}(w_{ab})$：

$$
\operatorname{Var}\bigl[Q_W(k_a,k_b)\bigr]=\operatorname{Var}(w_{ab})=\sigma_w^2\qquad(1\le a\ne b\le5\ \text{全等});
$$

   - 所有 $5$ 个顶点的模长平方内积 $Q_W(k_a,k_a)=d_a(W)=\sum_{c\ne a}w_{ac}$ 的瞬时方差**全部相等**（记为 $\sigma_d^2=\operatorname{Var}(d_a)$）。在 $S_5$ 不变性下，$\sigma_d^2$ 完全由上述 $\gamma_0,\gamma_1,\gamma_2$ 决定：注意协方差矩阵 $\Sigma_w=\gamma_0A_0+\gamma_1A_1+\gamma_2A_2$ 的元素只取三个常数值——$p=q$（同一条边）时为 $\gamma_0$，$p\ne q$ 但两边共端点时（即 $(A_1)_{pq}=1$ 处）为 $\gamma_1$，两边不交时（即 $(A_2)_{pq}=1$ 处）为 $\gamma_2$。由于 $d_a(W)=\sum_{c\ne a}w_{ac}$ 是顶点 $a$ 关联的固定 $4$ 条边之和，方差展开含 $4$ 个方差项（各为 $\gamma_0$）与 $4\times3=12$ 个有序协方差项（共端点边对，各为 $\gamma_1$），立得精确闭式

$$
\sigma_w^2=\gamma_0,\qquad
\sigma_d^2=\sum_{c\ne a}\operatorname{Var}(w_{ac})+\sum_{c\ne a}\sum_{d\ne a,\ d\ne c}\operatorname{Cov}(w_{ac},w_{ad})=4\gamma_0+12\gamma_1
$$

（每个 $a$ 关联 4 条边，两两不同的关联边有序对 $(c,d)$（$c\ne d$，均 $\ne a$）共 $4\times3=12$ 个，每对协方差均为 $\gamma_1$）。

3. **实例中的精确非零方差值（`Fraction` 精确核验，G5、G5'）**：对定理 DF5.2 的 120 原子轨道系综（$s=(64,8,\frac12,\frac18,\frac1{32})$），精确计算得：

   - 连接内积方差：每条边 $\operatorname{Var}[Q_W(k_a,k_b)]=\sigma_w^2=\frac{152022440049}{6553600}\approx23196.783455$，各边严格全等；
   - 相对涨落强度（变异系数平方）：

$$
\mathrm{CV}_w^2=\frac{\sigma_w^2}{\bar w^2}=\frac{4903949679}{661389991}\approx7.414611>1,
$$

瞬时权重标准差约为系综平均权重 $\bar w$ 的 **$2.72$ 倍**——瞬时内积相对于均值并不是小扰动，而是强非线性涨落！
   - 模长内积方差：$\mathbb E[d_a]=\frac{143189}{640}=4\bar w$（精确），瞬时方差，瞬时方差

$$
\operatorname{Var}[Q_W(k_a,k_a)]=\sigma_d^2=\frac{53341501383}{819200}\approx65114.137430>0\quad(\text{各顶点严格全等});
$$

   - 交叉协方差：$\operatorname{Cov}(w_{ab},d_a)=\frac{53341501383}{3276800}\approx16278.534358$（精确非零）。
4. **破缺序参量的非线性非交换性（最锋利区分）**：对上述 120 原子轨道系综：

   - **单个瞬时样本的破缺度是严格正常数**：由 DF4.2 第 4 条 $S_5$ 不变性，120 个瞬时样本的 $\chi_{A_4}$ 全取同一个值，实测全部 120 个值落在区间 $[1.5886,\ 1.5886]$ 内（即恒为正常数 $c_0=\chi_{A_4}(w^{(0)})\approx1.5886>0$，远非 $0$）。因此对一切 $S_5$ 置换轨道系综成立精确恒等式

$$
\mathbb E\bigl[\chi_{A_4}(W)\bigr]=\chi_{A_4}(w^{(0)})=c_0\approx1.5886\ne0;
$$

   - **系综平均构型的破缺度精确为零**：与此同时，由 DF5.1，$\chi_{A_4}(\mathbb E[W])=\chi_{A_4}(\bar w\mathbf 1_{10})=0$ **严格为零**。

两者**严格共存、毫无矛盾**：

$$
\chi_{A_4}\bigl(\mathbb E[W]\bigr)=0\quad\text{（系综一阶矩几何精确 }A_4\text{）},
\qquad
\mathbb E\bigl[\chi_{A_4}(W)\bigr]=c_0>0\ \text{且}\ \operatorname{Var}[Q_W(k_a,k_b)]>0\quad\text{（瞬时内积非零涨落）}.
$$

（注：$\chi_{A_4}$ 含平方根与商，对 $w$ 非线性，故 $\chi_{A_4}(\mathbb E[W])\ne\mathbb E[\chi_{A_4}(W)]$ 丝毫不违反数学规律；真正严格线性可交换的是**内积本身** $Q$：$\mathbb E[Q_W]=Q_{\mathbb E[W]}$。）

**证明**。1：$\operatorname{Cov}(P_\sigma W)=\operatorname{Cov}(W)$（同分布）而 $\operatorname{Cov}(P_\sigma W)=P_\sigma\Sigma_wP_\sigma^{\mathsf T}=P_\sigma\Sigma_wP_\sigma^{-1}$，故 $P_\sigma\Sigma_w=\Sigma_wP_\sigma$；由 J5（最一般 $S_5$ 等变矩阵即 $A_0,A_1,A_2$ 的线性组合，维数 3）立得三参数形式及扇区本征值，对称半正定要求三特征值非负。2：方差相等由 $S_5$ 在边指标上传递（对角/非对角内积分别由边权与其负值给出，方差对乘 $-1$ 不变）；$\sigma_d^2=4\gamma_0+12\gamma_1$ 由方差展开式（对角 4 项、非对角有序对 $4\times3=12$ 项）立得。3：以精确有理数遍历 120 个置换以 `Fraction` 计算二阶原点矩减均值平方得出，G5 与 G5' 断言通过。4：$S_5$ 不变性使 $\chi_{A_4}(P_\sigma w^{(0)})=\chi_{A_4}(w^{(0)})$（常值随机变量的期望等于常数），另由 DF5.1 得 $\chi_{A_4}(\mathbb E[W])=0$。$\square$

### 5.4 回应发生学第 13 条：什么被推翻、什么被精确化、什么仍是缺口

把上述定理放回发生学第 13 条的原文语境，给出严谨的分层判词：

1. **第 13 条原有论断在“静态单一确定性几何”层完全成立，本文不推翻它**：若 $w_p(t)$ 在每一时刻都是确定性严格等权（$w(t)=\bar w(t)\mathbf 1_{10}$），那么内生度量 $Q_{w(t)}$ 只是同一个 4 维欧氏内积乘上一个随时间变化的标量因子 $\bar w(t)$——**其形状不变、内禀形状自由度维数为零**（剩余自由度只有一个共同标度 $\bar w(t)$ 与离散拓扑/组合标签 $n_f$）。此时若把时空度规直接取为该静态内积，确实得不到丰富的时间通道流速涨落 $\delta v_\tau$。DF4.2 已严格证明：$\overline Q$ 作为双线性内积要严格 $A_4$ 形状，其一阶矩权重就必须全等（内积形状层面没有“非等权但仍严格正四单纯形”的余地）。
2. **本文给出的出路是把自由度从一阶矩形状转移到二阶矩涨落谱（统计—热浴层）**：
   - 一阶矩给出**刚性的对称几何骨架**（$A_4$ 正四单纯形的内积结构与 $S_5$ Weyl 群对称）；
   - 二阶矩给出**围绕该骨架的连续非零涨落自由度**（内积 $Q_W(k_a,k_b)$ 的瞬时方差、协方差谱，以及在 DF4.4 的动力学传递函数下激发的**非零准周期振荡谱峰** $\omega_{\mathbf4},\omega_{\mathbf5}$——它们是随时间连续演化的振动模，而非静态内积形状参数）；
   - 这与物理中“晶体/背景几何的平均结构是各向同性的（一阶矩对称），但声子与格波在其中持续传播振荡（二阶矩功率谱非零）”的机制在数学结构上同类（**仅为外部物理类比，不作 CQM 已证依据**；外部对照见 §9 的涌现度规与群场论文献）。
3. **明确未闭合的桥（诚实红线，绝不跨链借结论）**：从链 W 的**内积二阶矩功率谱**（$Q_W$ 的协方差谱与准周期峰）到发生学第 13 条所要求的**外部时空固有时流速涨落 $\delta v_\tau$ 及其连续谱测度** $\mathrm{Var}(v_\tau)$，其**定量映射方程尚未闭合**。本文只证明了“连续二阶矩涨落在数学上可以与严格 $A_4$ 一阶矩共存、并且具有 $S_5$ 分裂的准周期特征频率”，并未证明 $\delta v_\tau$ 就等于 $Q_W$ 的涨落或证明 $\mathrm{Var}(v_\tau)$ 的具体相变 II 临界值。此映射仍属缺口（缺口 18、19、20 与相变 II 序参量桥）的开放部分，状态不升级。

---

## 6 能动张量原型：从差分梯度张量 $\mathcal Q$ 到含残余温度底的三项能动张量原型 $\mathscr T_\mathrm{em}$

本节处理“推出能动张量原型，使用差异动力学，打通差异动力学”的第二核心目标。我们先精确复述《通道层文稿》定理 T6 给出的能动张量原型 $\mathcal Q$ 及其含义，证明它作为“节点间差分梯度二阶矩”的共同模消去性质（DF6.1–DF6.2），随后提出**包含共同模定向与残余温度底的三项能动张量原型 $\mathscr T_\mathrm{em}$**（DF6.3），证明在 $S_5$ 不变残余涨落下它经 T7 字典解码出的链 W 权重**自动是正四单纯形全等权重**，从而给出“温度残余底维持 $A_4$ 正定型度量不坍缩”的严格定理。

### 6.1 记号与既有定理 T6、T7 的精确锚定

按《通道层文稿》T6（第 522–539 行）与《数学完整构造》§6.4：

- 节点集 $V$，节点数记为 $N_\mathrm{nd}:=|V|$。$X\in\mathbb R^{5\times|V|}$，其第 $i$ 列为节点 $i$ 的五通道层流量 $x_i\in H=\{x\in\mathbb R^5:\mathbf 1_5^{\mathsf T}x=0\}$（五通道账目零和约束，$\mathbf 1_5$ 为 5 维全 1 列向量）；
- 节点对对称交互强度 $G_{ij}:=T_{ij}+T_{ji}$（$i\ne j$，其中 $T_{ij}$ 为节点间传递强度，本文定理在无特殊说明时取 $G_{ij}=G_{ji}\ge0$），节点图拉普拉斯 $L_\mathrm{gr}:=\operatorname{diag}(G\mathbf 1_{|V|})-G\in\mathbb R^{|V|\times|V|}$（对称，$L_\mathrm{gr}\mathbf 1_{|V|}=0$）；
- **定理 T6 已无条件证明**：平均化能量 $E(X)=\frac12\sum_{i<j}G_{ij}\lVert x_i-x_j\rVert^2=\frac12\operatorname{tr}(XL_\mathrm{gr}X^{\mathsf T})$，且

$$
\mathcal Q:=XL_\mathrm{gr}X^{\mathsf T}=\sum_{i<j}G_{ij}\,(x_i-x_j)\otimes(x_i-x_j)\in\operatorname{Sym}^2H,
\qquad \mathcal Q\,\mathbf 1_5=0;
$$

- **定理 T7 已无条件证明（焊接字典）**：映射 $\Phi:\mathbb R^{10}\to\operatorname{Sym}^2H$，$\Phi(w):=\Theta(w)=\sum_{a<b}w_{ab}(e_a-e_b)(e_a-e_b)^{\mathsf T}$（即图拉普拉斯 $L(w)$，非对角元 $-w_{ab}$）是线性同构。其中 $\operatorname{Sym}^2H:=\{M\in\mathbb R^{5\times5}_\mathrm{sym}:M\mathbf 1_5=0\}$（维数 $15-5=10$）。因此对任意 $\mathcal Q\in\operatorname{Sym}^2H$，存在唯一权重 $w=\Phi^{-1}(\mathcal Q)$ 使 $\Theta(w)=\mathcal Q$，且直接读出公式为

$$
\bigl(\Phi^{-1}(M)\bigr)_{p=\{a,b\}}=-M_{ab}\qquad(1\le a<b\le5,\ a,b\ \text{此处为通道标号}).
$$

  特别地，T7 明确声明其**边界**：字典只给静态对应，**不给**节点层动力学与通道层 $w$ 动力学的演化对应；T6 的守恒式是通道零和守恒 $\mathcal Q\mathbf 1_5=0$，**不等于**物理时空能动守恒方程 $\nabla_\mu T^{\mu\nu}=0$，$\mathcal Q$ 也不直接等同于闵氏时空的能动张量 $T_{\mu\nu}$。本文严格遵守这些边界。

### 6.2 共同模消去定理与方差—空间关联分解（DF6.1、DF6.2）

**定义（跨节点共同通道流 $\xi$ 与残差流 $z_i$）**。对任意 $X\in\mathbb R^{5\times|V|}$（第 $i$ 列 $x_i\in H$），定义跨节点平均的共同通道流向量（质心流/共同模）：

$$
\xi:=\frac{1}{|V|}\sum_{i\in V}x_i=\frac{1}{|V|}X\mathbf 1_{|V|}\in H
$$

（因 $\xi^{\mathsf T}\mathbf 1_5=\frac1{|V|}\sum_i x_i^{\mathsf T}\mathbf 1_5=0$，故 $\xi\in H$）。节点 $i$ 相对共同模的偏差流（空间残差）与残差矩阵分别为

$$
z_i:=x_i-\xi\in H\quad(i\in V),\qquad X_\mathrm{res}:=X-\xi\mathbf 1_{|V|}^{\mathsf T}\in\mathbb R^{5\times|V|}
$$

（满足 $\sum_{i\in V}z_i=0$）。

**定理 DF6.1（差分张量 $\mathcal Q$ 的共同模消去与空间平均化零点定理）**

1. 对任意实对称 $G_{ij}$（含 $L_\mathrm{gr}\mathbf 1_{|V|}=0$），差分张量 $\mathcal Q$ 完全由残差流 $z_i$ 决定，**共同模 $\xi$ 对其贡献严格为零**：

$$
\mathcal Q=XL_\mathrm{gr}X^{\mathsf T}=X_\mathrm{res}L_\mathrm{gr}X_\mathrm{res}^{\mathsf T}
=\sum_{i\in V}d_i^\mathrm{gr}\,z_i\otimes z_i-\sum_{\substack{i,j\in V\\ i\ne j}}G_{ij}\,z_i\otimes z_j,
$$

其中 $d_i^\mathrm{gr}:=\sum_{j\ne i}G_{ij}$ 为节点 $i$ 的图加权度。
2. **完全空间平均化（均匀极限）蕴含 $\mathcal Q=0$**：若所有节点的通道流全同 $x_i=x_0$（对一切 $i\in V$），则 $\xi=x_0$、$X_\mathrm{res}=0$，从而

$$
\mathcal Q=0,\qquad \Phi^{-1}(\mathcal Q)=0\in\mathbb R^{10}.
$$

  反向地，在 $G_{ij}\ge0$ 且节点图连通（$L_\mathrm{gr}$ 的零空间恰为一维 $\mathbb R\mathbf 1_{|V|}$）时，$\mathcal Q=0\iff x_i-x_j=0$ 对所有节点对成立 $\iff$ 所有 $x_i$ 全同。**即使共同模 $\xi\ne0$ 非零（例如全系统存在统一的净通道流或统一的同步涨落均值），只要各节点空间分布均匀，$\mathcal Q$ 仍然严格为零！**
3. **对 T6 条件性第 5 条与 T7 焊接的直接推论**：若把 $\Theta$（$A_4$ 度量张量）直接等同为差分张量 $\mathcal Q$（即仅用 $\mathcal Q$ 送入 T7 字典得到 $w=\Phi^{-1}(\mathcal Q)$），则当系统发生**完全空间平均化**（所有节点通道流趋于一致，$x_i-x_j\to0$）时，$\Theta(w)$ 同步趋于零矩阵，等效链 W 权重 $w=\Phi^{-1}(\mathcal Q)\to0$——**退出链 W 正权物理域 $w_p>0$，导致内积尺度坍缩为零**！这正是“把内积度量仅绑定于空间差分梯度”在强平均化阶段的内生死穴。

**证明**。1：因 $L_\mathrm{gr}$ 对称且 $L_\mathrm{gr}\mathbf 1_{|V|}=0$，有 $\mathbf 1_{|V|}^{\mathsf T}L_\mathrm{gr}=0$ 与 $L_\mathrm{gr}\xi\mathbf 1_{|V|}^{\mathsf T}$ 型项全为零：

$$
XL_\mathrm{gr}X^{\mathsf T}=(\xi\mathbf 1_{|V|}^{\mathsf T}+X_\mathrm{res})L_\mathrm{gr}(\xi\mathbf 1_{|V|}^{\mathsf T}+X_\mathrm{res})^{\mathsf T}=X_\mathrm{res}L_\mathrm{gr}X_\mathrm{res}^{\mathsf T}
$$

（四项展开中三项含 $\xi\mathbf 1_{|V|}^{\mathsf T}L_\mathrm{gr}=0$ 或 $L_\mathrm{gr}\mathbf 1_{|V|}\xi^{\mathsf T}=0$，全部消失）。代入 $L_\mathrm{gr}=\operatorname{diag}(d^\mathrm{gr})-G$ 展开 $X_\mathrm{res}$ 的第 $i$ 列 $z_i$ 得

$$
X_\mathrm{res}L_\mathrm{gr}X_\mathrm{res}^{\mathsf T}=\sum_{i\in V}d_i^\mathrm{gr}z_iz_i^{\mathsf T}-\sum_{i,j\in V}G_{ij}z_iz_j^{\mathsf T}.
$$

又因 $L_\mathrm{gr}$ 行和为零，$\sum_{j\in V}G_{ij}=d_i^\mathrm{gr}$ 已含对角 $j=i$ 项（$G_{ii}=0$），故非对角求和写法一致。2：$X_\mathrm{res}=0\iff z_i=0\ \forall i\iff x_i=\xi\ \forall i$；$\mathcal Q=0$ 在 $G_{ij}\ge0$ 下由 $\operatorname{tr}(\mathcal Q)=\sum_{i<j}G_{ij}\lVert x_i-x_j\rVert^2=0$ 及连通图零空间性质立得等价于所有 $x_i$ 全等。3：由 $\Phi^{-1}$ 线性连续（有限维线性映射自动连续）与 $\mathcal Q=0\iff w=0$ 立得。$\square$

**定理 DF6.2（均匀全连接下的极简闭式与随机独立场期望）**

1. 当节点图是均匀全连接等权图（$G_{ij}=c>0$ 对一切 $i\ne j$ 成立，$d_i^\mathrm{gr}=(|V|-1)c$）时，由 $\sum_{i\in V}z_i=0$ 得交叉项严格抵消：

$$
\sum_{i,j\in V}G_{ij}z_i\otimes z_j=c\Bigl(\sum_{i}z_i\Bigr)\otimes\Bigl(\sum_{j}z_j\Bigr)=0,
$$

从而

$$
\mathcal Q=|V|\,c\sum_{i\in V}z_i\otimes z_i
=|V|\,c\Bigl(\sum_{i\in V}x_i\otimes x_i-|V|\,\xi\otimes\xi\Bigr).
$$

2. 进一步，若各节点的通道流 $x_1,\dots,x_{|V|}$ 在统计上相互独立且同分布，具有均值 $\mu_x\in H$ 与协方差 $\Sigma_x:=\operatorname{Cov}(x_i)$（$5\times5$ 对称半正定，满足 $\Sigma_x\mathbf 1_5=0$），则

$$
\mathbb E\bigl[\mathcal Q\bigr]=|V|\,(|V|-1)\,c\,\Sigma_x.
$$

**意义**：在均匀全连接且节点流独立同分布的情形下，差分张量期望 $\mathbb E[\mathcal Q]$ 与**节点流协方差** $\Sigma_x$ 成正比，比例系数为 $|V|(|V|-1)c$；但只要 $x_i$ 完全同步（相关系数为 $1$、$z_i$ 退化为 $0$）或 $\Sigma_x\to0$，$\mathbb E[\mathcal Q]$ 同样趋于零——**它只捕捉“空间非均匀性方差”，捕捉不到“全场同相的整体热浴涨落”**。

**证明**。1：展开 $(x_i-\xi)(x_i-\xi)^{\mathsf T}$ 对 $i$ 求和，利用 $\xi=\frac1{|V|}\sum_i x_i$ 得 $\sum_i(x_i-\xi)(x_i-\xi)^{\mathsf T}=\sum_i x_ix_i^{\mathsf T}-|V|\xi\xi^{\mathsf T}$。2：在独立同分布下，样本均值 $\xi$ 与 $x_i-\mu_x$ 的关系给出 $\mathbb E[(x_i-\xi)(x_i-\xi)^{\mathsf T}]=\frac{|V|-1}{|V|}\Sigma_x$（经典样本协方差无偏因子 $\frac{|V|-1}{|V|}$：$\operatorname{Var}(x_i-\xi)=\operatorname{Var}(x_i)+\operatorname{Var}(\xi)-2\operatorname{Cov}(x_i,\xi)=\Sigma_x+\frac1{|V|}\Sigma_x-\frac2{|V|}\Sigma_x=\frac{|V|-1}{|V|}\Sigma_x$），乘以 $|V|^2c$ 的系数（$|V|\,c\cdot|V|$ 项）得 $|V|(|V|-1)c\Sigma_x$。$\square$

**自检（G1）**：用 10 组随机有理数矩阵 $X$ 与非均匀图 $G_{ij}$ 以 `Fraction` 精确验证了 $XL_\mathrm{gr}X^{\mathsf T}=X_\mathrm{res}L_\mathrm{gr}X_\mathrm{res}^{\mathsf T}$、$\mathcal Q$ 在 $x_i$ 全同时精确为零矩阵、以及均匀全连接下 $\mathcal Q=|V|c\sum_i(x_i-\xi)(x_i-\xi)^{\mathsf T}$ 与 T6 能量恒等式 $2E(X)=\operatorname{tr}\mathcal Q$，零残差通过。

### 6.3 三项能动张量原型 $\mathscr T_\mathrm{em}$ 与残余温度底的 $A_4$ 非坍缩定理（DF6.3）

**候选构造（明确标为候选模型设定，不改动 T6 原定理陈述）**。为克服纯差分梯度张量 $\mathcal Q$ 对共同模与整体热浴残余涨落“失明”、并在完全空间平均化时坍缩为零矩阵的局限，本文引入**三项能动张量原型**（系综形式与瞬时形式分别写出）：

$$
\mathscr T_\mathrm{em}[X]:=\mathbb E[\xi\xi^{\mathsf T}]+\beta_\mathrm{gr}\bigl(d_\mathrm{norm}^\mathrm{gr}\bigr)^{-1}\,\mathbb E\bigl[\mathcal Q(X)\bigr]
=\underbrace{\bar\xi\,\bar\xi^{\mathsf T}}_{\text{(I) 定向相干项}}+\underbrace{\Sigma_\xi}_{\text{(II) 残余涨落温度底项}}+\underbrace{\beta_\mathrm{gr}\bigl(d_\mathrm{norm}^\mathrm{gr}\bigr)^{-1}\,\mathbb E[\mathcal Q(X)]}_{\text{(III) 空间差分梯度项}},
$$

其中 $\xi=\frac1{|V|}\sum_i x_i\in H$，$\bar\xi=\mathbb E[\xi]$，$\Sigma_\xi=\operatorname{Cov}(\xi)$，$\beta_\mathrm{gr}>0$ 为差分项相对耦合常数，$d_\mathrm{norm}^\mathrm{gr}:=\frac1{|V|}\sum_{i\in V}d_i^\mathrm{gr}>0$ 为平均图加权度（用于无量纲尺度归一的正常数）。对确定性构型去掉期望号，记瞬时原型 $\mathscr T_\mathrm{em}^\mathrm{inst}[X]:=\xi\xi^{\mathsf T}+\beta_\mathrm{gr}(d_\mathrm{norm}^\mathrm{gr})^{-1}\mathcal Q(X)$。

三个分项的物理含义：

- **(I) 定向相干项 $\bar\xi\bar\xi^{\mathsf T}$**：描述跨节点平均的宏观净通道流方向与强度，承载非零整体流偏置；
- **(II) 残余温度底项 $\Sigma_\xi$**：描述围绕共同均值的整体二阶矩涨落（对应 §3 补集互易浴与 FDT 维持的非零残余方差底：即使一阶矩流 $\bar\xi$ 收敛到零、空间差分也被平均化抹平，只要浴噪声维持 $\Sigma_\xi\ne0$，该项就**非零且不随时间衰减到零**）；
- **(III) 空间差分梯度项**：保留 T6 原有的空间非均匀性（剪切/应力）贡献，在分布偏离各向同性时给出形状偏离。

**定理 DF6.3（三项原型的守恒性、$S_5$ 各向同性解码与 $A_4$ 非坍缩定理）**

1. **零和通道守恒与半正定性（无条件成立）**：设 $G_{ij}=G_{ji}\ge0$、$\beta_\mathrm{gr}>0$，且二阶矩有限。则 $\mathscr T_\mathrm{em}\in\operatorname{Sym}^2H$（即 $5\times5$ 实对称矩阵，满足零和约束 $\mathscr T_\mathrm{em}\mathbf 1_5=0$），且限制在 $H$ 上**半正定**（$\mathscr T_\mathrm{em}|_H\succeq0$）。三个分项各自都是对称、零和、半正定矩阵。
2. **$S_5$ 通道置换不变下的残余温度底精确形式**：设 $\xi$ 的分布关于 5 个通道指标的置换群 $S_5$ 不变（$\Pi_\sigma\xi\overset{d}{=}\xi$ 对一切 $5\times5$ 坐标置换矩阵 $\Pi_\sigma$ 成立），并记残余温度底的二阶矩强度为

$$
\rho_T:=\mathbb E\bigl[\lVert\xi-\bar\xi\rVert^2\bigr]=\operatorname{tr}\Sigma_\xi\ \ge0.
$$

则必有 $\bar\xi=0$（定向相干项 (I) 自动消失），且

$$
\mathbb E[\xi\xi^{\mathsf T}]=\Sigma_\xi=\frac{\rho_T}{4}\,K,\qquad K:=I_5-\frac15J_5
$$

（$K$ 为到 $H$ 的正交投影矩阵：$K^2=K$、$K\mathbf 1_5=0$，在 $H$ 上 $K|_H=\operatorname{id}_H$）。
3. **与链 W 等权内积矩阵的严格共形关系**：链 W 取任意全等正权 $w=\bar w\mathbf 1_{10}$（$\bar w>0$）时，其内积矩阵 $\Theta(\bar w\mathbf 1_{10})=L(\bar w\mathbf 1_{10})=\bar w(5I_5-J_5)=5\bar w K$ 与残余温度底矩阵 $\Sigma_\xi$ **严格共形**，共形比例精确为

$$
\Sigma_\xi=\frac{\rho_T}{20\bar w}\,\Theta(\bar w\mathbf 1_{10}),
\qquad\text{即限制在 }H\text{ 上：}\quad
\Sigma_\xi|_H=\frac{\rho_T}{4}\,\operatorname{id}_H,\quad
\Theta(\bar w\mathbf 1_{10})|_H=5\bar w\,\operatorname{id}_H.
$$

4. **经 T7 焊接字典的唯一权重解码与非坍缩定理（核心结论）**：将候选能动张量原型 $\mathscr T_\mathrm{em}$ 作为送入 T7 字典的张量（候选接口设定），定义其解码链 W 权重 $w^{(\mathrm{em)}}:=\Phi^{-1}(\mathscr T_\mathrm{em})\in\mathbb R^{10}$（唯一存在，T7 第 1 条）。在 $S_5$ 残余温度底假设下，由 $\Phi^{-1}$ 的线性性（线性同构的逆也是线性映射）得精确**仿射解码公式**

$$
w^{(\mathrm{em)}}=\frac{\rho_T}{20}\,\mathbf 1_{10}+\beta_\mathrm{gr}\bigl(d_\mathrm{norm}^\mathrm{gr}\bigr)^{-1}\,\Phi^{-1}\bigl(\mathbb E[\mathcal Q]\bigr),
$$

其逐分量显式形式（利用 $\Phi^{-1}(M)_{\{a,b\}}=-M_{ab}$）为

$$
w^{(\mathrm{em)}}_{ab}=\frac{\rho_T}{20}-\frac{\beta_\mathrm{gr}}{d_\mathrm{norm}^\mathrm{gr}}\,\mathbb E[\mathcal Q_{ab}]\qquad(1\le a<b\le5,\ \text{指标 }a,b\text{ 为通道指标}).
$$

由此立即推出四个严格结论：

   - **非坍缩定理（完全空间平均化极限）**：当系统达到完全空间平均化或差分梯度期望趋于零（$\mathbb E[\mathcal Q]\to0$），只要残余温度底 $\rho_T>0$ 非零，就有

$$
w^{(\mathrm{em)}}\longrightarrow\frac{\rho_T}{20}\,\mathbf 1_{10}\ne0,
\qquad
w_p^{(\mathrm{em)}}=\frac{\rho_T}{20}>0\quad(\text{所有 }p\text{ 严格为正});
$$

   - **$A_4$ 几何自动恢复定理**：在上述完全空间平均化极限（或 $\mathbb E[\mathcal Q]=\kappa_{\mathcal Q}K$ 的各向同性差分情形）下，$w^{(\mathrm{em)}}$ **严格全等**（各向同性差分下 $w_p^{(\mathrm{em)}}=\frac{\rho_T}{20}+\frac{\beta_\mathrm{gr}}{5\,d_\mathrm{norm}^\mathrm{gr}}\kappa_{\mathcal Q}$ 与 $p$ 无关），故内生内积 $Q_{w^{(\mathrm{em)}}}$ **严格为正四单纯形 $A_4$ 内积**，两两夹角余弦精确为 $-\frac14$，$\chi_{A_4}(w^{(\mathrm{em)}})=0$（破缺度精确为零），且对应的内积缩放参数自动满足 T6 条件性第 5 条所需的结构关系 $\Theta(\mathscr T_\mathrm{em})|_H=\kappa\operatorname{id}_H$、$w=\frac{\kappa}{5}\mathbf 1_{10}$——其中

$$
\kappa=\frac{\rho_T}{4}>0,\qquad w_p=\frac{\kappa}{5}=\frac{\rho_T}{20}>0,
$$

$\kappa$ 由温度底二阶矩 $\rho_T$ 内生决定（而不是无约束的外加假设值）；
   - **温度底保护正权域的充分判据（一般非各向同性空间差分下）**：即便 $\mathbb E[\mathcal Q]$ 偏离各向同性（存在空间剪切差分），只要残余温度底 $\rho_T$ 满足下述显式下界

$$
\rho_T\ >\ \frac{20\,\beta_\mathrm{gr}}{d_\mathrm{norm}^\mathrm{gr}}\,\max_{1\le a<b\le5}\bigl\lvert\mathbb E[\mathcal Q_{ab}]\bigr\rvert,
$$

就有 $w_p^{(\mathrm{em)}}>0$ 对全部 10 个配对严格成立——**残余温度底足够高时，$A_4$ 度量对应的内积保持严格正定型（正权物理域不丢失）**；
   - **共同缩放极限下的连续恢复**：若空间差分相对温度底趋于零（$\frac{\beta_\mathrm{gr}}{d_\mathrm{norm}^\mathrm{gr}}\max_{a,b}\lvert\mathbb E[\mathcal Q_{ab}]\rvert\to0$）且 $\rho_T>0$ 固定，则由 $w>0$ 域上的连续映射 $\chi_{A_4}$ 得

$$
\lim\ \chi_{A_4}\bigl(w^{(\mathrm{em)}}\bigr)=\chi_{A_4}\Bigl(\frac{\rho_T}{20}\mathbf 1_{10}\Bigr)=0.
$$

**证明**。1：由 $\xi\in H$ 有 $\xi^{\mathsf T}\mathbf 1_5=0$，从而 $(\xi\xi^{\mathsf T})\mathbf 1_5=\xi(\xi^{\mathsf T}\mathbf 1_5)=0$；$\mathcal Q\mathbf 1_5=0$ 由 T6 第 3 条给出。正系数求和保持对称、零和与半正定性（$\xi\xi^{\mathsf T}$、$\bar\xi\bar\xi^{\mathsf T}$、$\Sigma_\xi$ 以及 $G_{ij}\ge0$ 下 $\mathcal Q=\sum_{i<j}G_{ij}(x_i-x_j)(x_i-x_j)^{\mathsf T}$ 均为半正定矩阵的非负组合，取期望保持半正定锥封闭）。2：$S_5$ 置换不变分布的均值 $\bar\xi$ 满足 $\Pi_\sigma\bar\xi=\bar\xi$（因 $\bar\xi=\mathbb E[\Pi_\sigma\xi]=\Pi_\sigma\bar\xi$）对一切 $\sigma\in S_5$ 成立，故 $\bar\xi=c\mathbf 1_5$；又 $\bar\xi\in H$，故 $\bar\xi^{\mathsf T}\mathbf 1_5=5c=0$，即 $c=0$、$\bar\xi=0$。同理协方差矩阵 $\Sigma_\xi=\mathbb E[\xi\xi^{\mathsf T}]$ 满足 $\Pi_\sigma\Sigma_\xi\Pi_\sigma^{\mathsf T}=\Sigma_\xi$ 且 $\Sigma_\xi\mathbf 1_5=0$，由 DF4.5 第 1 条证明中的交换对称矩阵分类（与所有 $\Pi_\sigma$ 交换的对称矩阵必为 $\alpha I_5+\beta J_5$，零和条件给 $\alpha+5\beta=0$）知 $\Sigma_\xi=\alpha K$；取迹 $\operatorname{tr}(\alpha K)=4\alpha=\rho_T$ 得 $\alpha=\frac{\rho_T}{4}$。3：$L(\bar w\mathbf 1_{10})=\bar w(5I_5-J_5)=5\bar w K$，故 $\Sigma_\xi=\frac{\rho_T}{4}K=\frac{\rho_T}{20\bar w}(5\bar w K)=\frac{\rho_T}{20\bar w}\Theta(\bar w\mathbf 1_{10})$。4：先验证 $w=\frac{\rho_T}{20}\mathbf 1_{10}$ 是 $\frac{\rho_T}{4}K$ 的字典原像：直接计算 $\Phi(w)=\sum_{a<b}w_{ab}(e_a-e_b)(e_a-e_b)^{\mathsf T}$，当 $w_{ab}\equiv w_0=\frac{\rho_T}{20}$ 时非对角元为 $-w_0=-\frac{\rho_T}{20}$、对角元为 $4w_0=\frac{\rho_T}{5}$，恰等于矩阵 $\frac{\rho_T}{4}K$（其非对角元为 $\frac{\rho_T}{4}\cdot(-\frac15)=-\frac{\rho_T}{20}$，对角元为 $\frac{\rho_T}{4}\cdot\frac45=\frac{\rho_T}{5}$）——两矩阵逐项相等！由 $\Phi$ 单射（T7 第 1 条）得 $\Phi^{-1}(\frac{\rho_T}{4}K)=\frac{\rho_T}{20}\mathbf 1_{10}$。一般仿射式由 $\Phi^{-1}$ 线性性展开，逐分量式由 $\Theta(w)_{ab}=-w_{ab}$（$a\ne b$）读出。其余充要/充分结论、$\chi_{A_4}$ 极限与 $\kappa=\rho_T/4$ 关系均由上述显式公式直接代入与连续性立得。$\square$

**自检（A4、G2、G6 精确 `Fraction` 核验）**：

- A4：精确验证重心恒等式 $\sum_{a=1}^5 k_a k_a^{\mathsf T}=K=I_5-\frac15J_5$（对称幂等正交投影），以及 $S_5$ 等变二阶矩 $\Sigma=\frac{\rho_T}{4}K$ 满足零和与 $\operatorname{tr}\Sigma=\rho_T$；
- G2：$\Sigma_\xi=\frac{\rho_T}{4}K$ 与链 W 等权拉普拉斯 $L(\bar w\mathbf 1_{10})=5\bar w K$ 的共形比例 $\frac{\rho_T}{20\bar w}$ 以 `Fraction` 精确矩阵乘法核验（测试有理数 $\bar w=7/5$、$\rho_T=3/11$ 严格零误差）；
- G6：对任意测试有理数 $\rho_T>0$（取 $\rho_T\in\{1,\frac3{11},\frac75,\frac{19}{23}\}$），直接按 $\Theta(w)=\sum_{a<b}w_{ab}(e_a-e_b)(e_a-e_b)^{\mathsf T}$ 构造 $w_p=\frac{\rho_T}{20}$ 对应的矩阵，精确验证其与 $\frac{\rho_T}{4}K$ 的差矩阵全部 25 个元素严格等于 `Fraction(0)`——即 $w_p=\kappa/5$（$\kappa=\rho_T/4$）与 T7 字典严格一致，零浮点误差。

### 6.4 DF6 机制总结与严格边界（哪些已打通、哪些未打通）

DF6.1–DF6.3 把此前分散在“差异动力学（平均化/温度残余底）”“节点层流二阶矩（T6）”“通道层配对权重 $w$ 与 $A_4$ 度量（T5/T7/DF4）”之间的接口推进到了一个新的严格定理层面，其逻辑链可干净地画成：

$$
\underbrace{\text{非零残余温度底 }\rho_T>0\ \text{（}\S3\text{ 互易补集浴/FDT 提供非零二阶矩机制}}_{\text{候选热浴机制，不改主模型离散规则）}}
\ \xrightarrow{\ \text{DF6.3 (2)}\ }\ 
\Sigma_\xi=\frac{\rho_T}{4}K
\ \xrightarrow{\ \text{T7 字典 }\Phi^{-1}\ \text{（无条件同构）}\ }\ 
w_p^{(\mathrm{em)}}=\frac{\rho_T}{20}\ (\text{全等})
\ \xrightarrow{\ \text{DF4.1/DF4.2}\ }\ 
\text{严格正四单纯形 }A_4\text{ 内积}.
$$

同时空间非均匀差分项作为**可控偏移**线性叠加在上面，且被 $\rho_T$ 下界约束保护在正权域内。**这就把“温度（残余方差）—能动张量原型二阶矩—链 W 等权权重—$A_4$ 正四单纯形内积”四个环节用严格代数公式串在了一条候选接口链上**，并严格解释了：

- 为什么 $A_4$ 内积不会在平均化完成时坍缩为零矩阵（因为温度底 $\rho_T$ 进入的是 $\Sigma_\xi$ 二阶矩项，不是差分梯度 $\mathcal Q$）；
- 为什么“温度”与“$A_4$ 度量尺度”直接挂钩（$\kappa=\rho_T/4$、$w_p=\rho_T/20$ 随温度底强度缩放）；
- 为什么发生学第 474 行“温度是共同水平、真空温度不为零”的读法与几何结构相容：在正四单纯形形状保持不变（$w_p$ 全等）的前提下，内积度量的整体尺度 $\kappa=\rho_T/4$ 正是由二阶矩残余方差水平（温度底）承载的！

**但是——必须毫不含糊地写清以下四条未闭合边界（红线，不升级缺口）**：

1. **T6 原数值 $C_\xi$ 未被证明等于 $\rho_T/4$**：T6 原条件性第 5 条给出的候选数值 $C_\xi=2+\gamma_E-\ln(4\pi)\approx0.0461914179322421$ 与 $w=C_\xi/5$ **保持原样、不作修改、也不宣称本文已证明它们**。本文证明的是：若定义 $\mathscr T_\mathrm{em}$ 并由 $S_5$ 残余温度底提供 $\Sigma_\xi=\frac{\rho_T}{4}K$，则 $\kappa$ 与 $w$ 满足比例关系 $\kappa=\rho_T/4$、$w_p=\rho_T/20$；要论证 $\rho_T/4=C_\xi$（从而 $\rho_T\approx0.18476567$），需要**从主模型第一性机制独立推导出 $\rho_T$ 的数值定标**，目前该定标**未推导（待推）**。
2. **$\mathscr T_\mathrm{em}$ 作为进入 $\Phi^{-1}$ 的物理张量是候选设定**：DF6.3 第 4 条“$\mathscr T_\mathrm{em}$ 经 T7 字典解码为 $w$”是**候选接口映射**——T7 字典本身作为线性同构 $\Phi$ 是无条件数学事实，但“节点层能动原型张量应当取 $\mathscr T_\mathrm{em}$ 而非 T6 的 $\mathcal Q$”属于**对候选物理模型的扩展建议**，须用户拍板是否纳入主模型候选接口（对应缺口 19、20 的相关接口，本文不将其状态改为已闭合）。
3. **动力学演化桥仍未闭合**：DF6.3 给的是静态/系综二阶矩的代数接口。节点层账本的离散演化规则（链 P／链 X）如何在连续极限下**内生地生成**保持 $S_5$ 不变的残余温度底 $\rho_T(t)$、并使它满足 DF4.4 那样的连续 Volterra 弛豫律，其**动力学机制推导仍是未闭合缺口**（缺口 9、19、20 与 `G19` 原状态不变）。本文没有证明 $S_5$ 对称性必然在相变 I 后的所有时刻自动保持——$S_5$ 不变分布是 DF5、DF6.3(b) 的**明确假设前提**（尽管 T1、T2、T3 证明了完全图骨架与环族反馈在 $S_5$ 下不变，但具体随机初值或对称破缺外源可破坏瞬时 $S_5$ 不变性，这一点由 DF4.3 的 $S_5$ 等变传播只能保证“$S_5$ 不变初值与等变驱动保持 $S_5$ 不变”，不能保证任意初值自动 $S_5$ 对称）。
4. **不是闵氏时空 $T_{\mu\nu}$、不借超导参数**：$\mathscr T_\mathrm{em}\in\operatorname{Sym}^2H$ 是通道内积空间的对称张量（5 维表示、零空间含 $\mathbf 1_5$、秩 $\le4$），不是外部闵氏时空上的能动张量 $T_{\mu\nu}$，未给出时空坐标指标 $\mu,\nu$ 与 $\nabla_\mu T^{\mu\nu}=0$ 场方程（与 T6 既有边界一致）。本节全部推导**未借用** `06 超导` 的 $\Gamma_n$、$[1+2n_B]$、$2\pi/\theta_0$ 数值或主模型禁用纯振荡核，所有 $4:1$、$1/4$、$-\frac14$、$\frac{\rho_T}{20}$ 等数字均由 $K_5$／10 配对／5 通道的初等组合计数与谱投影严格推出。

---

## 7 发生学分层与“$A_4$ 与时空共同显影”假说 $H_\mathrm{co}$：三分层拆解与最小修订句草案

本节正面处理用户提出的发生学问题：“$A_4$ 和时空一起出现的这种可能，也就是发生学需要修正”与“平均量应该和温度有关”。本节给出三类严格不同的 $A_4$ 读法，用定理证明各自的成立阶段条件，再给出三种发生学方案的相容性比较与**最小替换句草案**。

**再次强调边界（红线）**：本节所有修订句均为**待用户拍板草案**。本文**未改动** `00 第一性研究/00_量子引力发生学（公设的前提）.md` 的任何字符。若用户批准，还须按项目规范单独执行正式文档审校与同步流程，且不触碰未被明确指名的 `08 理论组织和形式化框架/`。

### 7.1 发生学原文的精确锚点（逐字核对行号与关键措辞）

经 Read 核对 `00 第一性研究/00_量子引力发生学（公设的前提）.md` 原文：

1. **第 10 条（第 849 行，“内部空间先于外部空间”）**：
   > “内部空间先于外部空间。十维内部组织空间（第 ⑤ 阶）先立，外部时空要等第 ⑨ 阶的声子平凡相变；用弦论的十维去证 CQM 的十维，或以外部时空反推内部维数，均属倒置（本文 §1.6、§7.1）。”
2. **第 13 条（第 852 行，“原初不对易先于 $A_4$ 生成，$A_4$ 生成先于闭环”）**：
   > “第 ④ 阶立原初不对易 $A$ 与光速标度（开链频率层）；第 ⑤ 阶才由相变 I 生成 $A_4$；第 ⑥ 阶才是闭环层。把 $A_4$ 当作 $A$ 的前提，等于让正四单纯形自己产生差异——而严格等边的正四单纯形几何自由度为零，只剩组合曲率量子 $n_f$（$2\pi/\theta_0=4.7668$ 非整数，$\min|\delta_f|=0.3074$），给不出连续的 $\delta v_\tau$（本文 §1.7、§6.1、§7.1）。”
3. **第 14 条（第 853 行，“相变 I 先于相变 II”）**：
   > “第 ⑤ 阶的 $A_4$ 生成是相变 I（序参量 $m=\binom{V}{2}-E$，临界 $m\to0$）；第 ⑨ 阶的时空涌现是相变 II（序参量 $\mathrm{Var}(v_\tau)$）。两级各有单一序参量；把两者并成一次相变，等于让同一次相变既选胞腔又定有序度（本文 §1.7）。”
4. **第 17 条（第 856 行，“原初子先于前重子，前重子先于核子”）中的独立硬约束**：
   > “原初子（第 ⑤ 阶）在 $A_4$ 边上组织自身……三层都承载 $A_4$ 几何——原初子组织它，前重子与核子继承它（本文 §七、§十二、§十八）。”
   注意这一条给出的独立约束：**连第 ⑤ 阶的原初子本身都是站在 $A_4$ 边上组织自身的**！如果 $A_4$ 要到第 ⑨ 阶时空涌现时才第一次出现，那么第 ⑤ 阶原初子组织自身所依赖的“$A_4$ 边”在第 ⑤ 阶根本不存在，将直接违反第 17 条。
5. **§11.1 温度构造读法（第 474 行，自标“此读法为构造”）**：核心命题依次为：
   - 温度＝平均化后的共同水平（被抹平到同一水平的那个共同值，“均匀性本身就是温度”）；
   - 对时空而言被平均化的是固有时流速 $v_\tau$，温度读的就是它的共同水平，宇宙学的温度史是这一平均化余额的历史；
   - 危机化之后平均化并未结束，平均量继续被平均、被稀释，温度读数随之下行（不是热源冷却）；
   - 真空温度不为零：零点底宽由 $\hbar$ 给定（第 ⑥ 阶），温度只能逼近这个底；$k_B$ 只是换算常数不进机制，绝对刻度要等第 ⑫ 阶的 $G$ 才可能定；
   - 温度是水平、危机化判据是率：两者是同一过程的原函数与导数。此读法为构造。
6. **同一阶的其他相关口径（第 471、473、475 行）**：
   - 第 471 行：“时钟先于度规”，$v_{\tau,i}=\omega_i/\omega_\mathrm{ref}$ 只用局部刚度与再生产频率、不涉及度规；$c$ 是输入常数、不是本框架推导对象（第 469 行）；
   - 第 473 行（自标“此条为构造”）：“增殖的几何单位是一个完整正四单纯形（5 顶点、10 条边、10 三角面、5 四面体）”，并明写“单形邻接面上亏角涨落与 $B$ 传递的定量形式未给”；
   - 第 475 行：“单形上的洛伦兹协变目前没有构造，该子项为待推”（Regge 复形点群只是 $O(3)$ 的有限子群，不含 boost）。

### 7.2 $A_4$ 的三分层拆解与号差分层定理（DF7.1）

上述原文之所以产生“$A_4$ 到底在第 ⑤ 阶还是在第 ⑨ 阶出现”的疑问，根源在于把三种含义不同、成立条件不同的“$A_4$”压缩进了同一个记号 $A_4$。本文将其严格拆解为三个层级（记号为本文分析记号，不改主模型定义）：

| 层级记号 | 名称与精确数学对象 | 载体空间 | 成立的代数／机制条件 | 对应发生学位置 |
|:---|:---|:---|:---|:---|
| $A_4^\mathrm{comb}$ | **组合与根系骨架 $A_4$**：5 顶点完全图 $K_5$、10 条边、10 个三角形面、5 个四面体胞腔的正四单纯形组合复形，以及由十类配对/简单根张成的十维组织空间 $V_{10}$ 与 $A_4$ 根系（嘉当矩阵 $C_4$，Weyl 群 $S_5$）；SU(5) 作为对应物理群（是否为标准模型意义上的物理规范群尚不确定，缺口 21 状态不变） | 十维内部组织空间 $V_{10}\cong\mathbb R^{10}$（配对空间）与 $H\cong\mathbb R^4$（五通道零和空间） | 相变 I：缺失边数序参量 $m=\binom{V}{2}-E\to0$（定理 T1 给出 $m=0\iff$ 完全图 $K_V$，十类配对与 $V=5$ 给出 $K_5$）；内部空间按第 10 条先立 | **第 ⑤ 阶（相变 I）必须先立**。否则违反第 10、13、17 条与后续闭环/曲率链条 |
| $A_4^\mathrm{met}$ | **正四单纯形内积度量 $A_4$**：$(H,Q_{\mathbb E[w]})$（或确定性等权 $Q_{\bar w\mathbf 1_{10}}$）上的正定型双线性内积，使重心向量 $\{k_a\}_{a=1}^5$ 两两夹角余弦精确为 $-\frac14$，内积矩阵 $\Theta\propto K$ | 五通道零和超平面 $H=\{x\in\mathbb R^5:\mathbf 1_5^{\mathsf T}x=0\}$（4 维内部通道几何） | 配对权重全等 $w_p$ 全等（DF4.2），或更一般地对任意 $S_5$ 置换不变概率分布取系综一阶矩 $\mathbb E[W]$（DF5.1，微观样本无需瞬时等权）；正定惯性指数 $(4,0)$（或整体反号 $(0,4)$，DF4.5） | 第 ⑤ 阶组合骨架生成后**在内部 $H$ 上即可定义与趋近**（相变 I 后权重平均化的产物，$\chi_{A_4}(\mathbb E[w])=0$） |
| $A_4^\mathrm{Lor}$ | **外部时空几何单元 $A_4$**：与外部时空 $3+1$ 维洛伦兹度规（惯性指数 $(3,1)$ 或 $(1,3)$）锁合显影的正四单纯形几何单元（单形邻接面承载 $A$ 亏角涨落与 $B$ 乘积传递、参与 $\delta v_\tau$ 与外部时空度规关系） | 外部时空切片/胞腔邻接结构（第 ⑨ 阶相变 II 后的时空载体） | ① 外部时空涌现（相变 II，主序参量 $\mathrm{Var}(v_\tau)$）提供共同时钟与外部时空背景（第 471、472 行）；② 内积出现 $(3,1)$ 号差，而 DF4.5 已证这**要求破缺 $S_5$ 到含 $S_4$ 的通道角色分工**；③ $A_4$ 内积与外部 $(3,1)$ 度规的锁合映射（§8 接口 IV，当前未闭合） | **第 ⑨ 阶（相变 II）与时空一起显影／锁合**（注意“显影与锁合”不等于组合骨架此时才首次生成） |

**定理 DF7.1（$A_4^\mathrm{Lor}$ 的号差必要条件与 $4+1$ 通道分工的显式惯性实现）**

1. **$S_5$ 对称在 $A_4^\mathrm{met}$ 层给不出洛伦兹号差**：由 DF4.5 第 1 条，任何在 $H$ 上关于五通道 $S_5$ 置换不变的非退化对称双线性型惯性指数只能是 $(4,0)$ 或 $(0,4)$。因此，若 $A_4^\mathrm{met}$ 始终保持完整 $S_5$ 置换对称，它**永远不能**充当 $(3,1)$ 洛伦兹号差的外部时空度规。洛伦兹号差是 $A_4^\mathrm{Lor}$ 特有的结构，不以纯内部欧氏正单纯形度量的形式在第 ⑤ 阶就完备存在。
2. **$4+1$ 通道角色分工给出 $(3,1)$ 的显式 3 行正交模型**：采用《数学完整构造》定义 22、23 的五通道零和坐标 $x=(x_1,x_2,x_3,x_4,x_5)$，其中活性四维坐标为

$$
u=(u_1,u_2,u_3,u_4)=(P,-m,I,-O)\in\mathbb R^4,
$$

余量满足 $R=\mathbf 1_4^{\mathsf T}u=u_1+u_2+u_3+u_4$，五通道零和向量 $x\in H$ 的第 5 坐标为 $x_5=-R=-\sum_{a=1}^4x_a$。取限制在 $H$ 上关于保持第 5 通道（“余”通道）的 $S_4$ 子群不变的二维双线性型族（DF4.5 第 2 条）：

$$
B_{A,B}(u,v):=u^{\mathsf T}(AI_4+BJ_4)\,v=A\sum_{a=1}^4u_av_a+B\Bigl(\sum_{a=1}^4u_a\Bigr)\Bigl(\sum_{a=1}^4v_a\Bigr)
$$

（其对角元为 $A+B$、非对角元为 $B$，即 DF4.5 第 2 条的矩阵 $AI_4+BJ_4$；括号内 $R_u:=\mathbf 1_4^{\mathsf T}u$、$R_v:=\mathbf 1_4^{\mathsf T}v$ 分别为对应余量。）当参数满足 $A>0$ 且 $A+4B<0$（例如 $A=1,B=-1$）时，$H$ 在活性坐标表示 $\mathbb R^4$ 中精确分解为两个在 $B_{A,B}$ 下**相互正交**的子空间直和：

$$
H=H_\mathrm{space}\oplus H_\mathrm{time},\qquad
H_\mathrm{space}:=\{u\in\mathbb R^4:\mathbf 1_4^{\mathsf T}u=0\}\quad(\text{即 }R=0\text{，}\dim=3),
$$

$$
H_\mathrm{time}:=\{u\in\mathbb R^4:u_1=u_2=u_3=u_4\}\quad(\text{即 }u\propto\mathbf 1_4\text{，}R\ne0\text{ 方向，}\dim=1).
$$

且 $B_{A,B}$ 在 $H_\mathrm{space}$ 上等于 $A$ 乘以标准欧氏内积（正定，惯性 $(3,0)$），在 $H_\mathrm{time}$ 上等于 $(A+4B)$ 乘以非负二次型（负定，惯性 $(0,1)$）。故 $(H,B_{A,B})$ 的整体惯性指数**精确为 $(3,1)$**。

**证明**。1 即 DF4.5 第 1 条。2：记 $M:=AI_4+BJ_4$，任取 $u\in H_\mathrm{space}$（$\sum_a u_a=0$）与 $v\in H_\mathrm{time}$（$v_a=c$ 全等），则

$$
B_{A,B}(u,v)=u^{\mathsf T}Mv=A\sum_{a=1}^4u_av_a+B\Bigl(\sum_{a=1}^4u_a\Bigr)\Bigl(\sum_{a=1}^4v_a\Bigr)=Ac\sum_{a=1}^4u_a+B\cdot0\cdot4c=0,
$$

两子空间关于 $B_{A,B}$ 严格正交；维数分别为 $4-1=3$ 与 $1$，故 $\mathbb R^4$（即 $H$ 的活性坐标表示）有直和分解 $\mathbb R^4=H_\mathrm{space}\oplus H_\mathrm{time}$。对 $u\in H_\mathrm{space}$ 有 $u^{\mathsf T}Mu=A\lVert u\rVert^2$（因 $J_4u=\mathbf 1_4(\mathbf 1_4^{\mathsf T}u)=0$），当 $A>0$ 且 $u\ne0$ 时严格正定；取向量 $e_\mathrm{time}:=\frac12\mathbf 1_4\in H_\mathrm{time}$，其欧氏范数平方 $\lVert e_\mathrm{time}\rVert^2=\frac14\cdot4=1$，且由 $J_4\mathbf 1_4=4\mathbf 1_4$ 知 $Me_\mathrm{time}=(A+4B)e_\mathrm{time}$，故对任意 $v=t\,e_\mathrm{time}\in H_\mathrm{time}$ 有

$$
B_{A,B}(v,v)=v^{\mathsf T}Mv=t^2\,e_\mathrm{time}^{\mathsf T}\bigl((A+4B)e_\mathrm{time}\bigr)=(A+4B)\,t^2.
$$

当 $A+4B<0$ 时该二次型在 $H_\mathrm{time}$ 上严格负定。正定 3 维子空间与负定 1 维子空间正交互补，惯性指数精确为 $(3,1)$。$\square$

**DF7.1 的物理—结构诠释（清晰对应定义 23）**：

- $H_\mathrm{space}$ 是**零余量活性收支子空间**（$R=u_1+u_2+u_3+u_4=0$，即 $P-m+I-O=0$ 的净余量为零平面），维数 3，本征值三重简并 $A>0$——**三重简并在通道 $S_4$ 对称下正对应各向同性的 3 维空间方向**；
- $H_\mathrm{time}$ 是由 $\mathbf 1_4$ 方向（四个活性通道等额同步涨落、引起余额 $R$ 改变的方向）张成的 **1 维余量积累子空间**——它在 $A+4B<0$ 时承担唯一的负号惯性方向；
- 这意味着：一旦平均化—危机化动力学使系统不再平等对待五通道（$S_5$ 对称破缺为保持余通道特殊地位的 $S_4$，或进一步 $S_3$ 等子群），**“余量积累方向”与“零余额三维活性流量面”的惯性分裂自动给出 $3+1$ 号差结构**！
- 同时必须诚实写明：DF7.1 证明的是**惯性号差 $(3,1)$ 的代数可实现条件**，它**尚未证明**发生学要求的“洛伦兹 boost 群（无限阶双曲元）”对称或 Lorentz 协变（对照第 475 行：“单形上的洛伦兹协变目前没有构造，该子项为待推”——惯性号差 $(3,1)$ 是洛伦兹协变的必要非充分条件，本文不宣称已完成第 475 行的待推项）！

### 7.3 三种发生学方案的比较与判定（命题 DF7.2）

围绕“$A_4$ 是否与时空一起出现”，列出三种逻辑上明确的方案并逐一判定其与发生学既有条款的张力：

| 方案编号与名称 | 核心主张 | 与第 10 条（$V_{10}$ 第 ⑤ 阶先立）的关系 | 与第 13、17 条（$A_4$ 在第 ⑤ 阶立、先于闭环与原初子组织）的关系 | 与第 14 条（两级单一主序参量分离）的关系 | 判定 |
|:---|:---|:---|:---|:---|:---|
| **方案 $H_\mathrm{co}^\mathrm{0}$：维持原文不改** | $A_4$（组合骨架与内部正四单纯形几何）在第 ⑤ 阶由相变 I 生成；外部时空在第 ⑨ 阶相变 II 涌现；第 ⑨ 阶的增殖单位沿用第 473 行“完整正四单纯形”作为几何单位 | 完全相容 | 完全相容（第 ⑤ 阶 $A_4$ 先于第 ⑥ 阶闭环与第 ⑨ 阶） | 完全相容（$m\to0$ 与 $\mathrm{Var}(v_\tau)$ 严格分离） | **低风险基线方案**（优点是不动发生学原文；代价是没有直接回答“$A_4$ 与时空一起显影”中的内积锁合与 $(3,1)$ 号差如何接上） |
| **方案 $H_\mathrm{co}^\mathrm{w}$（推荐相容弱版）** | 区分 $A_4^\mathrm{comb}$、$A_4^\mathrm{met}$、$A_4^\mathrm{Lor}$ 三层：第 ⑤ 阶相变 I 立 $A_4^\mathrm{comb}$（骨架与 $V_{10}$）并确立内生内积族 $Q_w$，系综一阶矩可形成 $A_4^\mathrm{met}$ 正四单纯形（正定型）；第 ⑨ 阶相变 II 由单一主序参量 $\mathrm{Var}(v_\tau)$ 驱动外部时空涌现，协同伴随 $S_5\to S_4$（$4+1$ 通道角色分工）的惯性号差显影与 $\chi_{A_4}$ 锁合检查，使 $A_4$ 几何单元（$A_4^\mathrm{Lor}$）与外部时空 $(3,1)$ 度规**一起锁合显影** | **相容**：十维内部空间 $V_{10}$ 与 $A_4^\mathrm{comb}$ 仍在第 ⑤ 阶先立，绝不用外部时空反推内部维数 | **相容**：第 ⑤ 阶已生成 $A_4$ 组合骨架供闭环（⑥）与原初子组织使用，先于 $A_4^\mathrm{Lor}$ 与外部时空；第 13 条“静态严格等边一阶矩给不出连续 $\delta v_\tau$”原论断保留并补充二阶矩涨落出路（§5） | **相容**：相变 I 主序参量仍只有 $m=\binom{V}{2}-E$，相变 II 主序参量仍只有 $\mathrm{Var}(v_\tau)$；$\chi_{A_4}$ 与惯性号差为锁合伴随指标，不作为第二个并列主选择序参量 | **推荐拍板方案**（既保留了用户“$A_4$ 与时空一起出现”的物理直觉——在**外部时空度量锁合与显影层**精确成立，又通过了全部结构前置性铁律检验） |
| **方案 $H_\mathrm{co}^\mathrm{s}$：强版同时首次生成** | $A_4$ 本身（含组合骨架与 $V_{10}$）推迟到第 ⑨ 阶才与外部时空一起首次生成，第 ⑤ 阶相变 I 只生成内部 $V_{10}$ 而无 $A_4$ | **高张力**：若 $A_4^\mathrm{comb}$（十类配对完全图 $K_5$ 组织形态）推迟到⑨，须说明第 ⑤ 阶十维空间 $V_{10}$ 的胞腔结构为何不是 $K_5$，与 T1（$m\to0\iff K_V$）冲突 | **正面冲突**：违反第 13 条“第 ⑤ 阶才由相变 I 生成 $A_4$……$A_4$ 生成先于闭环”（闭环⑥将在没有 $A_4$ 下发生）、违反第 17 条“原初子（第 ⑤ 阶）在 $A_4$ 边上组织自身”（第 ⑤ 阶原初子将无 $A_4$ 边可用） | **张力大**：若让 $A_4$ 等边几何选择并入相变 II，会使相变 II 同时承担时空有序度 $\mathrm{Var}(v_\tau)$ 与正四单纯形胞腔几何锁定两重选择 | **不推荐**（需同时改写第 10、13、14、17 四条骨架条款，结构代价过高） |

**命题 DF7.2（$H_\mathrm{co}^\mathrm{w}$ 的相容性核验结论）**。在上述定义下，相容弱版假说 $H_\mathrm{co}^\mathrm{w}$ 满足以下四条相容性条件：

1. **发生学前置性相容**：$V_{10}$、$A_4^\mathrm{comb}$ 与相变 I（$m\to0$）的位置保持在第 ⑤ 阶，外部时空保持在第 ⑨ 阶（第 10、13、17 条无倒置）；
2. **主序参量单一性相容**：相变 I 唯一主序参量为 $m=\binom{V}{2}-E$（选胞腔/骨架），相变 II 唯一主序参量为 $\mathrm{Var}(v_\tau)$（定外部时空有序度）；$\chi_{A_4}(\mathbb E[w])=0$ 与 $4+1$ 通道惯性分工 $(A>0,\ A+4B<0)$ 只作为**相变 II 完成时内外几何锁合的伴随判据与检查条件**（类似一致性约束，不与 $\mathrm{Var}(v_\tau)$ 争夺主序参量地位，第 14 条不冲突）；
3. **号差代数可实现性**：由 DF7.1，相变 II 前后若通道统计对称性发生 $S_5\to S_4$ 的角色分化（“余”通道与四个活性通道分工），则在 $H$ 上允许 $(3,1)$ 号差惯性，不再需要把外部洛伦兹号差硬塞进 $S_5$ 对称的 $A_4^\mathrm{met}$；
4. **自由度来源相容（承接第 13 条）**：第 13 条关于“静态严格等边内积只有零几何形状自由度、给不出连续 $\delta v_\tau$”的洞察保留；本文 §5 证明连续涨落自由度可寄托于**二阶矩内积涨落谱与共同水平涨落**，§4 证明其动力学可在 $W_1,W_2$ 扇区产生分裂准周期频率，但**从该涨落谱到外部 $\delta v_\tau$ 连续谱测度的定量桥仍未闭合**（本文不宣称已闭合，列为 §8 接口 IV）。

### 7.4 最小替换句草案（仅供用户拍板，未改动 `00` 原文）

若用户拍板采纳**方案 $H_\mathrm{co}^\mathrm{w}$**（推荐），为保持对 `00_量子引力发生学（公设的前提）.md` 的最小干预，**第 10、14、17 条原文一字不改**，只建议对第 13 条后半句给出如下最小增补替换（行内原有数值 $4.7668$、$0.3074$ 与原节锚点 `本文 §1.7、§6.1、§7.1` 全部原样保留）：

- **第 13 条原文（第 852 行）对应段**：
  > ……把 $A_4$ 当作 $A$ 的前提，等于让正四单纯形自己产生差异——而严格等边的正四单纯形几何自由度为零，只剩组合曲率量子 $n_f$（$2\pi/\theta_0=4.7668$ 非整数，$\min|\delta_f|=0.3074$），给不出连续的 $\delta v_\tau$（本文 §1.7、§6.1、§7.1）。
- **建议替换文本草案 A（针对第 13 条对应段，保留全部原值与原锚点）**：
  > ……把 $A_4$ 当作 $A$ 的前提，等于让正四单纯形自己产生差异。这里区分 $A_4$ 的三层读法：第 ⑤ 阶相变 I 生成的是组合骨架与内部组织空间中的 $A_4^\mathrm{comb}$（5 顶点、10 边、10 面、5 四面体及十维内部组织空间 $V_{10}$），其重心内积在系综一阶矩 $S_5$ 不变时可呈严格等边的正四单纯形 $A_4^\mathrm{met}$；静态严格等边的一阶矩内积几何自由度为零，只剩组合曲率量子 $n_f$（$2\pi/\theta_0=4.7668$ 非整数，$\min|\delta_f|=0.3074$），不能仅凭静态形状给不出连续涨落的 $\delta v_\tau$，连续涨落的候选载体在一阶矩周围非零的二阶矩内积涨落与准周期谱（从该涨落谱到 $\delta v_\tau$ 连续谱测度的定量映射待推）。与外部时空 $(3,1)$ 度规锁合的时空几何单元 $A_4^\mathrm{Lor}$ 则在第 ⑨ 阶随外部时空一起显影：内部 $A_4^\mathrm{met}$ 保持 $S_5$ 对称时内积惯性只可为 $(4,0)$，$(3,1)$ 号差要求通道角色分工使对称破缺至保持余通道的 $S_4$（$4+1$ 通道惯性分工）——因此“$A_4$ 与时空一起显影”在外部时空度量锁合层成立，而 $A_4$ 组合骨架与十维内部空间仍在第 ⑤ 阶先立，第 10、14、17 条次序不变（本文 §1.7、§6.1、§7.1）。

  （说明：草案 A 中“不能仅凭静态形状给不出连续涨落的 $\delta v_\tau$”这句读起来有双重否定拗口感——正式建议句宜写得更通顺，**最终建议采用下面润色后的草案 A 正式句**，保持一句话清晰流畅：）
- **草案 A 正式润色句（推荐）**：
  > ……把 $A_4$ 当作 $A$ 的前提，等于让正四单纯形自己产生差异。$A_4$ 分三层读：第 ⑤ 阶相变 I 生成组合骨架与十维内部组织空间中的 $A_4^\mathrm{comb}$，其重心内积在 $S_5$ 不变系综的一阶矩上可呈严格等边的正四单纯形 $A_4^\mathrm{met}$；单一静态严格等边的一阶矩内积形状自由度为零，只剩组合曲率量子 $n_f$（$2\pi/\theta_0=4.7668$ 非整数，$\min|\delta_f|=0.3074$），给不出连续的 $\delta v_\tau$，连续涨落的候选载体转向围绕该一阶矩中心的非零二阶矩内积涨落与准周期谱（该涨落谱到 $\delta v_\tau$ 连续谱测度的定量映射仍属待推）。与外部时空 $(3,1)$ 度规锁合的时空几何单元 $A_4^\mathrm{Lor}$ 则在第 ⑨ 阶与外部时空一起显影：$S_5$ 对称不变的内积惯性只可为 $(4,0)$，$(3,1)$ 号差要求余通道与活性通道的 $4+1$ 角色分工使对称破缺至 $S_4$；故“$A_4$ 与时空一起显影”在外部时空度量锁合层成立，而 $A_4$ 组合骨架与十维内部空间在第 ⑤ 阶先立，第 10、14、17 条次序不变（本文 §1.7、§6.1、§7.1）。

### 7.5 “平均量与温度关系”的精确化：第 474 行构造读法的张力检验与修订草案

用户指出“平均量应该和温度有关”，并引向发生学第 474 行“温度＝平均化后的共同水平”。本文用已经严格证明的定理（§1 DF1、§3 DF3.4、§4 DF4.4、§6 DF6.3）检验这一读法，发现一个**必须指出的内部张力**，同时给出既尊重原文意图又消除张力的精确化草案。

**1. 原文“温度＝一阶矩共同水平”读法得到的模型支持（正面结果）**：

- 在链 W 中，配对权重的**几何平均共同水平** $w_\mathrm{level}=e^{\bar u}$ 确实与“差异是否抹平（$\chi_{A_4}$）”严格解耦：DF4.4 第 4 条证明，在共同水平 $w_\mathrm{level}$ 从 $1.2$ 持续稀释到 $0.2014$（约 6 倍下降）的同时，破缺序参量 $\chi_{A_4}$ 一路降到 $1.378\times10^{-16}$——**差异收窄（均匀化）不意味着共同水平不变，共同水平可以在均匀化后继续被稀释下行**。这定量支持了原文“危机化后平均量继续被稀释、读数下行”与“温度是水平、差异收窄/危机化判据是率”的区分；
- 在含残余温度底的能动张量原型中（DF6.3），保持 $A_4$ 正四单纯形形状不变（$w_p$ 全等、$\chi_{A_4}=0$）的整体度量尺度 $\kappa=\rho_T/4$ 正是一个**整体水平参数**（由残余方差底 $\rho_T$ 承载），而不由形状破缺参数承载——同样支持“温度读共同水平/整体尺度，不读差异破缺度”。

**2. 模型揭示的张力：一阶矩均值余额与二阶矩残余温度底不是同一个量**：

- **张力一（一阶矩均值方程与扩散温度的独立性，D 组、DF3.4 第 1 条已证）**：在一切线性漂移—扩散弛豫模型中，均值 $\mathbb E[z(t)]$ 的演化方程 $\frac{d}{dt}\mathbb E[z]=-\mathcal A\mathbb E[z]+f$ **完全不含浴涨落扩散参数 $\sigma_{b,a}^2$**。D 组精确核验：把浴方差 $\sigma_{b,a}^2$ 从 $(0.4,0.9)$ 改为 $(0,0)$，系统矩阵特征值不变（最大实部 $-0.14007$ 不变），期望轨迹 $\mathbb E[z(t)]$ 以同样方式衰减到 $0$；但只有非零 $\sigma_{b,a}^2$ 才能维持非零稳态二阶矩方差（$(0.229549,3.197684)$）。**换言之，“一阶矩共同水平”与“非零残余方差底”在动力学上由不同方程控制**。
- **张力二（“真空温度不为零，零点底宽由 $\hbar$ 给定”是二阶矩宽度读数）**：第 474 行同时主张“温度＝$v_\tau$ 的共同水平（一阶矩均值）”与“真空温度不为零，零点底宽由 $\hbar$ 给定”。但“底宽”（零点涨落的宽度）在物理与概率论上是**标准差／二阶矩尺度** $\sqrt{\langle(\delta v_\tau)^2\rangle}$，而不是均值 $\bar v_\tau$！即使一阶矩共同水平 $\bar v_\tau$ 被完全平均化到同一值（甚至均值接近 $0$），只要二阶矩残余底非零，系统仍有非零的量子/热浴涨落宽度。反过来，若系统所有 $v_{\tau,i}$ 完全无方差（$\mathrm{Var}(v_\tau)=0$ 的严格经典死寂极限）而只有一个非零共同常数 $\bar v_\tau$，则“共同水平”是一阶矩常数，并不给出零点底宽。**若把温度单义绑定在一阶矩共同水平上，就无法解释为什么均值被抹平后真空底宽还能非零**。
- **张力三（链 P 的 $\bar\pi$ 不是温度）**：DF1 与 B 组模拟证明，链 P 的平均利润率 $\bar\pi$ 在无 $V^\circ$ 进出非删点步上的方向由 $\pi_i=R_i^{H}/D_i$ 的账期稀释与规则闭式决定（pro_fail、con_fail 等在 $D$ 增长下 100% 压低 $\bar\pi$），而 R1 删点在 $99.6\%$ 情形下因截断低值尾巴而**抬高** $\bar\pi$——这种由删点幸存者偏差引起的 $\bar\pi$ 上升绝不是热力学升温（与 §3.4 末尾声明一致）。所以“平均量与温度有关”不能在链 P 上不加区分地读作“$\bar\pi$ 上升＝温度升高”。

**3. 最小修订句草案 B（第 474 行温度读法的精确化，只作草案待拍板，不改原文）**：

为消除上述张力、同时保留原文“温度是平均化留下的水平而非危机化的率、危机化后稀释下行、$k_B$ 只是换算常数”的全部核心洞见，建议将第 474 行中的温度概念精确区分为**水平读数**与**底宽读数**两个层次（若用户拍板采纳 $H_\mathrm{co}^\mathrm{w}$ 一并修订）：

- **修订草案 B1（双层精细版，推荐）**——将第 474 行“温度＝平均化后的共同水平”起首段及“真空温度不为零”句微调为：
  > **温度读平均化留下的水平与残余底宽，危机化判据用率。** 危机化的判据用率——差异增长率追不上平均化率；温度不是这个率。温度有两个不可混同的读数：一是**共同水平读数**（平均化余额的一阶矩水平，如 $w_\mathrm{level}$ 或 $v_\tau$ 的共同均值水平），它是被抹平到同一水平后留下的均值余额，危机化之后平均化并未结束，共同水平继续被平均、被稀释，该读数随之下行——宇宙学平均温度史的下行主要是这一余额的稀释史，不是热源冷却；二是**残余温度底读数**（未被平均化抹掉的二阶矩涨落强度 $\rho_T$，承载内积度量尺度的非零正定性，见能动张量原型的残余温度底项），真空温度不为零指的是这一**零点底宽**由 $\hbar$ 给定（第 ⑥ 阶，$[\hat E,\hat T]=i\hbar$），温度底宽只能逼近这个非零残余底，不能被平均化抹成零。$k_B$ 只是把温标折成开尔文的换算常数，不进入机制；绝对刻度要等第 ⑫ 阶的 $G$ 才可能定。温度读的是水平与残余底，危机化判据读的是率；两者同属一个平均化—危机化过程，但不是同一个数学量（一阶矩均值方程不含浴方差参数，二阶矩稳态底宽由浴方差参数决定）。此读法为构造。

- **修订草案 B2（极简保守版，若用户希望尽量保留原句字面）**——保留原文首句“温度＝平均化后的共同水平”不动，仅在“真空温度不为零：零点底宽由 ħ 给定（第 ⑥ 阶）”处补入半句限定，消除字面上的“均值＝底宽”歧义：
  > 真空温度不为零：这里非零的是平均化后残余的零点底宽（二阶矩涨落尺度，区别于可被稀释下行的一阶矩共同均值水平），其底宽由 ħ 给定（第 ⑥ 阶），残余底宽只能逼近这个底，抹不掉它。

**说明（诚实红线）**：无论 B1 还是 B2，以上修订草案都**只澄清数学层级关系**，本文**没有**给出第 474 行所说的“温度绝对刻度要等第 ⑫ 阶 $G$”的具体数值公式，也**没有**证明 $\rho_T$ 就等于 $k_BT$ 或等于第 ⑥ 阶 $\hbar$ 的某个闭式倍数——从主模型第一性常数（$\hbar$、$h$、$E_i$、$c$ 等）推导稳态 $\rho_T$ 的**定量定标仍是未闭合桥**（见 §8 接口 III）。在 CQM 框架中，$k_B$ 只是换算常数、$c$ 是输入常数、引力常数与 $c$ 不互解（发生学第 8 条），本文一概遵守。

---

## 8 差异动力学五步链的跨载体拉通总装：已焊合环节、未闭接口与接口方程形式

本节回答用户最关心的问题：“目前打通没有？对拉通差异动力学有没有实质进展？”——答案是：**四条载体链内部与链 W—链 X 之间的若干关键环节获得了严格定理级焊合（特别是内生 $L_\mathrm{dev}$ 谱分裂、一阶矩 $A_4$ 与二阶矩涨落共存、残余温度底经 T7 字典非坍缩恢复 $A_4$），但链 P $\leftrightarrow$ 链 W 动力学桥、残余温度底第一性定标、以及内积涨落谱 $\to\delta v_\tau$ 相变 II 桥这三座跨链大桥仍未闭合。**

### 8.1 五步链槽位在四条载体链上的严格对应总表

先固定元语言层五步链（开放槽位不写死社会利润率）：

$$
\text{① 差异化（差异化对象槽位，元语言记 }X\text{）}\ \to\ \text{② 扩大化（扩大化对象槽位，}N\text{）}\ \to\ \text{③ 平均化（对差异化对象差异幅度的收窄）}\ \to\ \text{④ 危机化（率判据 }g_X\text{／差异增长率与平均化率之比）}\ \to\ \text{⑤ 相变（形式 }F\text{）}.
$$

下表逐链给出五个环节在本模型中的**精确对应物**（注意区分元语言槽位字母 $X,N,S,F$ 与链 X 流矩阵 $X\in\mathbb R^{5\times|V|}$）：

| 五步链环节（元语言槽位） | 链 P（账目比值 $\pi_i=R_i^{H}/D_i$） | 链 W（配对权重 $w_p$／对数偏差 $v\in V_{10}^0$） | 链 X（五通道零和流 $x_i\in H$） | 时空 $v_\tau$ 支（发生学 ⑨ 阶） |
|:---|:---|:---|:---|:---|
| **① 差异化**（差异化对象） | 节点间账目比值差异 $\pi_i-\bar\pi$（产出 $P$、账期支付 $m$、收支 $I,O$ 的非均匀事件打破同步，《数学完整构造》定义 29） | 十类配对权重偏离等权：$w_p\ne w_q$ 或对数偏差 $v_p\ne0$（$\chi_{A_4}(w)>0$） | 节点间五通道流差 $x_i-x_j\ne0$（$z_i\ne0$）与通道内部非均匀流 | 各局部固有时流速差异 $\delta v_{\tau,i}$ 与空间方差源 $\mathrm{Var}(v_\tau)>0$ |
| **② 扩大化**（扩大化对象） | 新节点出生进入 $V$（$N_\mathrm{in}$ 增殖）与既有节点 $D_i$ 账期基数增长（扩大 $R,D$ 总规模） | 配对相互作用次数/边集扩大（发生学拓扑扩大对应 $m=\binom{V}{2}-E$ 边补充；权重承载面扩大） | 新节点加入使流矩阵 $X$ 列数增加、传递图边 $G_{ij}$ 增多 | 增殖几何单位扩张（第 473 行：完整正四单纯形单位进入邻接乘积回路） |
| **③ 平均化**（收窄的是差异幅度） | 加权平均值 $\bar\pi=\frac{\sum R_i^{H}}{\sum D_i}$ 收敛目标；但主模型离散规则无独立 $\pi_i\to\bar\pi$ 核（缺口 9）；无进出步上方差变化由 DF1.4 闭式给出 | **本文定理级推进**：DF4.4 对数坐标 Volterra $L_\mathrm{dev}$ 反馈使 $v(t)\to0$（$\chi_{A_4}\to0$，$w_p/w_\mathrm{level}\to1$）**同时 $w_\mathrm{level}$ 独立升降/稀释**；解除 J7 的 $\eta$ 小振幅限制 | T4／DF3 型反馈压低差分二阶矩 $\mathcal Q$（DF6.1 空间均匀化时 $\mathcal Q\to0$）；共同模 $\xi$ 与二阶矩残余底 $\Sigma_\xi$ 可独立保留 | 局部 $v_\tau$ 相互平均靠拢，平均量（共同水平）被稀释（第 474 行）；残余零点底宽不被抹零（待接口 III 定量导出） |
| **④ 危机化**（率判据，非水平） | 主模型危机化判据 $g_X$（差异增长/方差项相对平均化率）；B 组实证：**$g_X<0$ 占比在各类事件中约为 $0.455$–$0.592$**（欠阻尼振荡使 $g_X<0$ 不能逐点成立，T4.1／DF1.4） | 偏差振幅瞬时反弹使 $\frac{d}{dt}\operatorname{Var}(v)>0$ 的可能：DF4.4 复极点带非零虚部（$\omega_{\mathbf4}\approx1.99,\ \omega_{\mathbf5}\approx0.83$），包络指数收敛但**瞬时偏差可准周期起伏**（非单调死寂衰减） | 差分梯度能量 $E(X)=\frac12\operatorname{tr}\mathcal Q$ 相对平均化耗散率的率判据（在欠阻尼机制中同样非逐点单调） | 差异增长率追不上平均化率的临界翻转（$m$、$\dot\beta_1$ 与 $\mathrm{Var}(v_\tau)$ 的制度关联，第 472、474 行；具体率方程定量闭合待推） |
| **⑤ 相变**（新形式 $F$） | 危机化后系统形态重组／删点与吸收态或新稳态（B 组：400 种子中位数 2 步、$79.0\%$ 在 $\le3$ 步进空图吸收态——**说明裸离散规则极易走向删除坍缩，而非自动进入健康持续平均化**） | 权重形状进入 $A_4$ 等边吸引子（$\chi_{A_4}=0$），系综一阶矩呈严格正四单纯形内积 $A_4^\mathrm{met}$（DF4.4、DF5.1），并由 $L_\mathrm{dev}$ 给出内生 $\mathbf4/\mathbf5$ 谱分裂（根积比 $4:1$） | 五通道流形成有序闭环传递（发生学第 ⑥–⑧ 阶闭环与曲率方向；本文只证到张量代数与守恒层） | 相变 II：外部时空涌现（主序参量 $\mathrm{Var}(v_\tau)$），$A_4^\mathrm{Lor}$ 与 $(3,1)$ 时空度规锁合显影（$H_\mathrm{co}^\mathrm{w}$ 草案，接口 IV 未闭合） |

### 8.2 跨链接口矩阵：哪里通了、哪里还断着（一目了然）

下表按“行链状态 $\to$ 列链状态”列出跨链桥的现状（严格区分：无条件定理、条件模型内定理、候选静态字典、未闭合缺口）：

| 接口（从 $\to$ 到） | 已有的严格数学桥梁 | 闭合状态判定 | 断点在哪里 |
|:---|:---|:---|:---|
| **链 W $\leftrightarrow$ 内积与 $A_4$ 嘉当矩阵**（链内桥） | DF4.1（$Q_w(k_a,k_b)=L(w)_{ab}$，无背景内积公理表述）、DF4.2（$\det A_G=5^5=3125$ 充要判据、模长非充分反例、$S_5$ 严格不变序参量 $\chi_{A_4}$）；T5、T10、G3 | **已闭合（无条件数学定理）** | 无（纯代数层已完全打通） |
| **链 W 反馈算子 $\to$ $L_\mathrm{dev}$ 几何来源与谱分裂** | DF4.3（$L_\mathrm{dev}=M-9P_0=4P_1+P_2$ 来自边—面包含矩阵 $E^{\mathsf T}E$，$c=(21,1,-9)/10$ 精确实现 J5 非平凡分裂条件）；DF4.4（对数坐标全局正性、双扇区 Hurwitz、Vieta 根积比 $4:1$、总阻尼迹相等） | **条件模型内已闭合（无条件代数 + 候选动力学设定下的严格定理）** | “为什么主模型离散账本演化在等权邻域自然产生强度为 $L_\mathrm{dev}$ 的线性反馈”**未证**（J5 只给一般形式，DF4.3 给几何来源候选） |
| **$S_5$ 对称 $\to$ 一阶矩 $A_4$ 与二阶矩涨落共存** | DF5.1（群平均传递与系综期望定理，分布无关）、DF5.2（极端有理数闭式 $\frac{143189}{2560}$）、DF5.3（协方差 3 参数降维与瞬时内积方差非零闭式） | **已闭合（在 $S_5$ 不变分布假设下无条件成立）** | 假设前提“权重分布保持 $S_5$ 不变”由 T2（环族反馈 $S_5$ 不变）部分支持，但一般初值/非对称外源下的 $S_5$ 自发保持条件未在所有链上证明 |
| **链 X（节点流 $X$）$\to$ 链 W（配对权重 $w$）与 $A_4$ 度量**（能动张量原型接口） | T6（$\mathcal Q=XL_\mathrm{gr}X^{\mathsf T}$）、T7（$\Phi$ 线性同构静态字典）、DF6.1–DF6.2（$\mathcal Q$ 共同模消去）、DF6.3（三项 $\mathscr T_\mathrm{em}$ 在 $S_5$ 残余底 $\rho_T>0$ 下经 T7 解码为 $w_p=\frac{\rho_T}{20}$ 全等，$\kappa=\rho_T/4$） | **代数字典与静态二阶矩映射已焊通（条件定理）**；**动力学演化桥未闭合** | T7 只保证给定张量唯一解码 $w$，**不证明**节点流随时间演化时 $w(t)$ 的动力学由 $\Phi^{-1}(\mathscr T_\mathrm{em}[X(t)])$ 决定（T7 边界原文）；$T^{(\tau)}$、$\Xi_{ab}$ 与 $\Theta/\mathcal Q$ 量纲载体桥未闭合（缺口 17、18、19） |
| **链 P（$\pi_i=R_i^{H}/D_i$ 账本比值）$\to$ 链 W（$w_p$ 权重）** | T7 只给 $\mathcal Q\leftrightarrow w$ 字典；链 P 的 $\pi_i$ 跳变闭式（DF1.3）与链 W 的 $w_p$ 偏差方程（DF4.4）各自独立 | **未闭合（核心断点一）** | 没有任何已由主模型规则证明的函数把单步账本事件 $(P,m,I,O,E)$ 映射为 $w_{ab}$ 的增量 $\Delta w_{ab}$；在链 P 上证得的 $\bar\pi$ 走向不能搬到 $w_p$ 或 $w_\mathrm{level}$ 上 |
| **温度底（浴参数 $\sigma_b^2$ / $\hbar$ 零点底）$\to$ 能动残余底 $\rho_T$ 与共同水平 $w_\mathrm{level}$** | DF3.1–DF3.3（正实核与 FDT 给出非零残余二阶矩机制：$\mathbb E[z^2]_\mathrm{st}\propto\sigma_q^2/g$）、DF3.4（Jensen 桥）、DF6.3（$\rho_T$ 到 $\kappa$ 的映射） | **机制链条在候选连续模型内焊通；第一性定标桥未闭合** | 补集浴 $\sigma_{b,a}^2$ 如何由主模型离散账本噪声内生决定、$\rho_T$ 是否等于 $4C_\xi$（原数值 $C_\xi\approx0.0461914$ 原样保留，未证相等）均未推导 |
| **链 W／链 X 二阶矩涨落谱 $\to$ 时空 $\delta v_\tau$ 连续谱与相变 II $\mathrm{Var}(v_\tau)$** | DF5.3（非零连续内积方差存在性）、DF4.4 第 5 条（分裂准周期共振峰机制）、DF7.1（$S_4$ 允许 $(3,1)$ 号差） | **结构可能性已证（必要条件层），动力学—谱测度映射桥未闭合（核心断点三）** | 内积涨落 $Q_W$ 的谱测度与固有时流速 $v_\tau=\omega/\omega_\mathrm{ref}$（第 471 行）之间的映射方程未给；$\mathrm{Var}(v_\tau)$ 相变 II 临界条件未从链 W／链 X 导出 |

### 8.3 下一步数学论文式攻关的四座桥的精确接口方程形式

要把目前“各自内部严格、跨链靠静态字典与条件假设相连”的状态推进为**完全由第一性定义与规则拉通**的状态，下一步不应再泛泛讨论，而应集中攻克下列四个**方程形式明确、可用严格数学证伪**的接口问题：

1. **接口 I（链 P $\leftrightarrow$ 链 W 动力学桥）——离散到账本的权重生成算子与雅可比识别方程**
   - 定义：在主模型给定规则 1–4、R1、R2 下，把第 $\tau$ 层全系统账本状态记为 $S_\tau=\bigl\{(R_i^{(\tau)},D_i^{(\tau)},E_i^{(\tau)})\bigr\}_{i\in V_\tau}\cup\{T_{ij}^{(\tau)}\}$。一个候选动力学桥是一个确定性映射（或马尔可夫核）$\mathcal M_\mathrm{PW}:S_\tau\mapsto w^{(\tau)}\in\mathbb R_{>0}^{10}$，使得链 W 的一步演化直接由 $w^{(\tau+1)}=\mathcal M_\mathrm{PW}(S_{\tau+1})$ 给出，而 $S_{\tau+1}$ 完全由主模型规则从 $S_\tau$ 和随机事件抽取产生。
   - 必须同时满足的三个物理一致性公理（可作为筛除伪桥的判据）：
     - **正性公理**：$w_{ab}^{(\tau)}>0$ 对一切 $\tau$ 严格成立（对应 DF4.4 的全局正性要求）；
     - **$S_5$ 等变公理**：在通道重标号下 $\mathcal M_\mathrm{PW}$ 满足置换协变；
     - **等权雅可比识别方程**：在完全图/对称参考构型（对应 $\bar w\mathbf 1_{10}$ 等权参考点）附近作单步线性化，若该桥收敛到连续极限，则要求偏差矩阵 $\delta w^{(\tau+1)}-\dots$ 的雅可比满足

$$
J_{\mathcal M_\mathrm{PW}}\big|_{\text{参考构型}}=I_{10}-\Delta\tau\,\lambda_\mathrm{avg}\,L_\mathrm{dev}+\text{共同模项}
$$

       （其零均值偏差块精确等于 $-\Delta\tau\,\lambda_\mathrm{avg}L_\mathrm{dev}$），或经积分消元后给出非平凡的 $L_\mathrm{dev}$ 核。**可证伪判据**：只要能从主模型具体传递规则（如 $T_{ij}$ 传递或定义 25 的加储层规则）算出映射 $\mathcal M_\mathrm{PW}$ 在等权点处的雅可比谱，并检验其两个非零本征值之比是否为 $4:1$（或一般 $c_1\ne c_2$ 的非简并比），就能判定 DF4.4 的连续 Volterra 模型究竟是主模型的真实粗粒化，还是仅是一个外部嫁接的好模型。
2. **接口 II（$T^{(\tau)}$、$\Xi_{ab}$ 与 $\mathscr T_\mathrm{em}$ 的张量缩并与量纲桥）**
   - 节点对张量 $T_{ij}^{(\tau)}$（定义 24）与 $\Xi_{ab}=G_{ab}+\delta_{ab}E_a$（$V\times V$ 节点对指标）同 $\mathscr T_\mathrm{em}$（$5\times5$ 通道指标、$\mathbf 1_5$ 零和）之间隔着一次**通道—节点投影/关联矩阵收缩**。接口方程须写成形如 $\Theta_{ab}=\sum_{i,j}K_{a,i}^{(\tau)}K_{b,j}^{(\tau)}\mathcal T_{ij}^{(\tau)}$ 的显式双线性收缩（$K_{a,i}$ 为节点 $i$ 在第 $a$ 通道上的流投影系数），并要求收缩后自动满足 $\Theta\mathbf 1_5=0$ 与总账守恒恒等式（C 组 B4 已验证定义 24、25 的层内守恒律，可作为收缩映射必须保持的恒等式基准）。此桥不闭合前，不能声称物理收支张量 $T^{(\tau)}$ 已等于 $A_4$ 内积。
3. **接口 III（残余温度底 $\rho_T$ 的微观第一性定标与 $C_\xi$ 检验）**
   - 目标方程：从主模型离散规则的内生涨落（事件发生率 $p_\mathrm{event}$、产出比 $P_i/E_i$ 分布、$h$ 与 $\hbar$ 的第 ⑥ 阶关系）推导二阶矩稳态方程 $\rho_T=\mathcal F_\mathrm{micro}(\text{账本参数},\hbar)$。
   - 明确可证伪靶标：T6 条件性第 5 条既有候选值 $C_\xi=2+\gamma_E-\ln(4\pi)\approx0.0461914179322421$ 与 $w=C_\xi/5$（原值不动、状态不改）。由本文 DF6.3 的精确解码公式 $w_p=\rho_T/20=\kappa/5$，若主模型内生推导给出 $\kappa=\frac{\rho_T}{4}=C_\xi$（等价于 $\rho_T=4C_\xi\approx0.18476567$），则 T6 条件性第 5 条的常数从外加候选假设升级为内生推导结果；若推出不同数值，则该候选常数被证伪。**本文当前不宣称已算出 $\rho_T$ 数值，此为目标明确的第一性待推问题。**
4. **接口 IV（$A_4^\mathrm{met}$ 二阶矩涨落 $\to$ 固有时流速 $\delta v_\tau$ 与 $(3,1)$ 时空锁合）**
   - 按第 471 行“时钟先于度规”，外部固有时流速本由局部再生产频率比给出：$v_{\tau,i}=\omega_i/\omega_\mathrm{ref}$，不依赖度规。这提示了一条**不循环论证**的攻坚路线：不要去把外部 $v_\tau$ 硬定义为 $Q_w$ 的函数（那会落入第 10 条“以外部时空反推内部维数”或第 475 行的循环），而应当寻找**驱动链 W／链 X 权重与流涨落的同一个微观闭环再生产频率 $\omega_i$**，使链 W 内积涨落的准周期极点频率（$\omega_{\mathbf4},\omega_{\mathbf5}$）与固有时流速涨落 $\delta v_{\tau,i}=\delta\omega_i/\omega_\mathrm{ref}$ 的功率谱**同源推导**。
   - 具体接口方程形式：要求存在由闭环拓扑给出的频率响应算子 $\mathcal R_\omega$，使得

$$
S_{\delta v_\tau}(\omega)=\bigl\lvert\mathcal R_\omega(i\omega)\bigr\rvert^2\,S_{\delta w}(\omega)
$$

   在非简并极限下成立，并且相变 II 临界由 $\mathrm{Var}(v_\tau)=\int S_{\delta v_\tau}(\omega)d\omega$（或空间方差定义式）的阈值条件单独给出（保持第 14 条 $\mathrm{Var}(v_\tau)$ 单一主序参量地位），而锁合条件检验该临界处是否同时满足 $\chi_{A_4}(\mathbb E[w])\to0$ 与 $4+1$ 惯性号差形成。若两条件在临界处不能同时满足，则 $H_\mathrm{co}^\mathrm{w}$ 在该模型内被证伪，退回 $H_\mathrm{co}^\mathrm{0}$——这就是给发生学假说配上的**可证伪判据**。

### 8.4 统一阶段判据 $C_1$ 与阶段判定（非完整相变判定）

本小节把 §1、§2、§3.0、§4.4 已得结果汇总为一组可操作的阶段判据，回答“在无扩大化闭环阶段，系统是否满足阶段判据 $C_1$”。按 §3.0.1–§3.0.2，先由闭环 Schur 补写出参数待定的一般核，再按特征根型讨论：偏差通道对任意正参数有 $\gamma_\mathrm{avg}>0$；平均通道只有落在单调参数域 $\mathcal M_0$ 内才由连续核直接满足负漂移，离散层则须 $S_\mathrm{sat}$。在这一般核与参数分型之后，再讨论 $C_1$；$C_1$ 不是任意正实核的自动同义展开。②扩大化环节按定义并入入环反馈效果，不另立判据，也不由核参数分型推出。本节给出的 $\mathrm{D0}\wedge C_1$ 只是阶段判定，不是完整五步差异动力学意义上的相变判定；旧核分型仅明确固定旧核的谱—留数状态，具体相变情形与相变条件须走完①–⑤完整差异动力学才能推出。

按统一条件下的无扩大化闭环过程，DF8.1 的前置平均趋势判据与 DF8.3 的平均量下降判据合并为同一个**无扩大化闭环阶段判据 $C_1$**：在闭环反馈、无扩大化、无新差异量注入的统一条件下，同一个闭环生成元同时要求偏差扇区有谱隙 $\gamma_\mathrm{avg}>0$ 与平均模有负漂移；两者分别是该判据的偏差扇区读数与平均模读数。它不新增主模型公设，不改变 §0.1 的边界，也不把 `01 差异动力学` 的“平均量下降是逐实例读数”上提为通用定义。以下闭环均为有限连通图上的普遍闭环反馈系统，不限定为 $K_5$；$K_5$ 的 10 边两扇区只是 DF4.4 的一个可检验实现。

**定理 DF8.1（一般闭环前置平均趋势判据，条件定理）** 设 $G=(V,E)$ 为有限连通加权图，$\lvert V\rvert=n$，$L$ 为对称半正定图拉普拉斯，满足 $L\mathbf 1_n=0$ 且 $\lambda_2(L)>0$。令偏差 $u$ 取值于零和子空间 $V_0=\{u:\mathbf 1_n^{\mathsf T}u=0\}$，取隐藏块 $q$、耦合矩阵 $B$ 与自伴耗散块 $S=S^{\mathsf T}\succ0$，构成闭环

$$
\dot u=-Bq,\qquad
\dot q=B^{\mathsf T}u-Sq .
$$

消去 $q$ 得记忆核与闭环 Volterra 方程

$$
\Phi(t)=Be^{-St}B^{\mathsf T}=\sum_a e^{-s_at}C_a,\qquad C_a=BP_aB^{\mathsf T}\succeq0,
$$

$$
\dot u(t)=-\int_0^t\Phi(t-t')u(t')\,dt',
$$

其中 $P_a$ 为 $S$ 的谱投影。其拉普拉斯变换与正实性为

$$
\hat\Phi(s)=B(sI+S)^{-1}B^{\mathsf T},\qquad
\operatorname{Re}\hat\Phi(i\omega)=BS(S^2+\omega^2I)^{-1}B^{\mathsf T}\succeq0 .
$$

若 $B$ 在 $V_0$ 上非退化，且按 $L$ 的非零谱扇区 $\lambda_j>0$（$j=2,\ldots,n$）化归为 DF4.4 型标量核传递函数 $\lambda_j\hat{\mathcal K}(s)$，则各扇区特征多项式为

$$
P_{\lambda_j}(s)=sD(s)+\lambda_j N(s)=0,
$$

其中 $D(s)=\prod_{a=1}^{M}(1+s\tau_a)$、$N(s)=\sum_{a=1}^{M}w_a\prod_{b\ne a}(1+s\tau_b)$ 为 DF4.4 标准归一化多指数核的分子分母。

设对每个 $j$ 其全部根 $r_k(\lambda_j)$ 位于开左半平面（DF4.4 的多指数实现已逐扇区验证；两指数数值组给出 §9.3 的极点表；一般矩阵实现可按 $\operatorname{Re}\hat\Phi(i\omega)\succeq0$ 与非退化条件逐扇区检验），定义

$$
\gamma_\mathrm{avg}:=\min_{j=2,\ldots,n}\Bigl(-\max_k\operatorname{Re}r_k(\lambda_j)\Bigr)>0 .
$$

则对任意 $0<\varepsilon<\gamma_\mathrm{avg}$，存在 $C_\varepsilon>0$，使无扩大闭环演化满足

$$
\lVert(u(t),q(t))\rVert
\le C_\varepsilon e^{-(\gamma_\mathrm{avg}-\varepsilon)t}
\lVert(u(0),q(0))\rVert .
$$

因此对 $u(0)\ne0$，可见偏差的振幅包络与方差满足

$$
\limsup_{t\to\infty}\frac1t\ln\frac{\lVert u(t)\rVert}{\lVert u(0)\rVert}
\le-\gamma_\mathrm{avg}<0,
\qquad
\limsup_{t\to\infty}\frac1t\ln\frac{\lVert u(t)\rVert^2}{\lVert u(0)\rVert^2}
\le-2\gamma_\mathrm{avg}<0 .
$$

这就是**前置平均趋势判据**：在无扩大化、闭环反馈＋记忆核条件下，包络／谱意义上的平均化率 $\gamma_\mathrm{avg}$（振幅）或 $2\gamma_\mathrm{avg}$（方差）严格大于差异增长率的上界，且差异的长期包络增长率为负。

**不能推出什么**：DF8.1 不能推出逐点 $g_X(t)=\frac{d}{dt}\operatorname{Var}(X)<0$（欠阻尼反弹反例见 T4.1 与 DF1.4，B 组实测 $g_X<0$ 的步数占比仅约 $0.455$–$0.592$）；不能从主模型离散规则识别出 $L,B,S,w_a,\tau_a$ 或 $\lambda_\mathrm{avg}$（缺口 9、14、19、31 状态不变）；不能把 $K_5$ 或任一特定图当作本判据成立的前提。

**定义 DF8.2（扩大化环节：入环反馈效果；并入②，不另立判据）** 设扩大前系统为 $(V,E,L)$，扩大后为 $(V',E',L')$。扩大化按理论口径即新节点／新边进入既有闭环反馈（环秩增加或形成新闭环，且 $L'$ 在慢偏差子空间上的限制相对旧 $L$ 严格改变）；仅树状增节点不构成扩大化。只要入环扩大化实际发生，新节点／新边进入既有反馈、成为闭环的一部分，即对旧核平均化率产生抵抗效果；不要求差异增长率转正，不设 $\Delta g_X^\mathrm{exp}>0$、$g_X^\mathrm{after}>0$ 或任何数值门槛。效果大小、强弱、是否转正属于额外维度。对扩大化节点自身的 $X$ 不设差异化前置条件：只要求其作为 $N$ 的元素具有 $X$ 属性定义（$X:N\to\mathcal X$），且该节点实际入环；“新节点的 $X$ 未平均化”只指尚未并入旧闭环平均化域，不是要求其在扩大化前已有非零差异、偏离旧均值或达到任何差异门槛；D0 的实例非退化是整体实例层前置要求，不是单节点 $X$ 的差异门槛。

旧核的 A/B/C 与重根边界类型只决定 $C_1$，不阻断入环扩大化的抵抗效果；该效果不以新核分型为依据，无需判断新核。若需量化效果，可在候选分解中记

$$
g_X^\mathrm{after}
=-2\gamma_\mathrm{avg}\operatorname{Var}(X)+J_\mathrm{exp}+J_\mathrm{topology},
$$

其中 $\gamma_\mathrm{avg}$ 取旧核平均化率，$J_\mathrm{exp}$ 为新增节点／边带来的差异注入项，$J_\mathrm{topology}$ 为反馈拓扑改变 $L\to L'$ 带来的增益项；这些量只刻画效果大小，其第一性表达式仍待推，归入接口 I 与缺口 9、14、19、31。

**边界**：DF8.2 是②扩大化环节的定义性内容，不是独立判据，也不是主模型无条件定理。未进入闭环反馈的树状增殖不构成扩大化，不得用节点数增长替代；仅树状增殖时不产生扩大化抵抗效果（不是“扩大化无效”）。若继续分析扩大化后的长期演化，再以新核分型并重判 $C_1$。

**判据 DF8.3（平均量下降判据，逐实例判据）** 先在具体实例上指定平均量 $A$，在其定义域内考察漂移。离散情形记窗口增量

$$
\Delta_n A:=\sum_{k=1}^n(A_{k+1}-A_k),
$$

连续情形考察 $\dot A$ 或 $\frac1t\int_0^t\dot A(s)\,ds$。称 $A$ 满足平均量下降判据，若在扩大失效或饱和后的窗口内出现持续负漂移

$$
\Delta_n A<0\quad\text{（对所有充分大的窗口）},
\qquad\text{或}\qquad
\dot A<0\quad\text{（连续情形）}.
$$

节点弦链 P 取

$$
A=\bar\pi=\frac{\sum_{i\in V^\circ}R_i^{H}}{\sum_{i\in V^\circ}D_i}.
$$

在无 $V^\circ$ 进出、非删点步上，DF1.2–DF1.3 给出

$$
\Delta\bar\pi
=\frac{\Delta R-\bar\pi^{-}\Delta D}{D^{+}}
=\frac{1}{D^{+}}\Bigl[\sum_i D_i^{+}\Delta\pi_i
+\sum_i\Delta D_i(\pi_i^{(-)}-\bar\pi^{-})\Bigr].
$$

在此前提下：

- pro_fail、con_fail、pro_success 三类事件无条件 $\Delta\bar\pi<0$；
- produce 事件满足

$$
\Delta\bar\pi<0
\iff P_i<(1+\bar\pi^{-})E_i ;
$$

- con_success 事件在 $\bar\pi^{-}\ge0$ 时无条件 $\Delta\bar\pi<0$，一般情形按 DF1.3 的充要阈值

$$
\Delta\bar\pi<0
\iff \bar\pi^{-}>-\frac{E_i}{E_i+E_t}
$$

判定。

因此链 P 上判据 DF8.3 可直接逐事件用上述闭式核验，不需要引入外置差异源。

**边界**：判据 DF8.3 不是“平均化”的定义；按 §0.1 与 `01 差异动力学` 现行口径，平均量走向是逐实例读数。链 W 的共同水平 $w_\mathrm{level}=e^{\bar u}$ 与链 P 的 $\bar\pi$ 属于不同状态空间，不得互相替代；DF4.4 只证明形状 $v\to0$ 与共同水平解耦，未给出 $w_\mathrm{level}$ 的下降方程，因此不得把 $\bar\pi$ 的判据直接搬到链 W。推广到任意实例时，必须为每个实例单独指定平均量 $A$，否则没有平均模读数。

**合并判据 $C_1$（无扩大化闭环阶段判据，DF8.1 与 DF8.3 的统一）** 设统一阶段条件

$$
\mathcal H_\mathrm{stage}:\quad
\text{闭环反馈＋记忆核}\ \wedge\ \text{无扩大化}\ \wedge\ \text{无新差异量注入}.
$$

将状态扩充为 $Z=(A,u,q)$，其中 $A$ 为指定平均量，$u$ 为相对平均量的偏差，$q$ 为闭环隐藏记忆块。称系统满足无扩大化闭环阶段判据 $C_1$，若同一个闭环生成元在 $\mathcal H_\mathrm{stage}$ 下同时满足：

1. **偏差扇区平均化占优**：偏差闭环有严格谱隙 $\gamma_\mathrm{avg}>0$（DF8.1），从而偏差包络指数衰减、渐近 $g_X<0$；这就是偏差扇区的读数（前置平均趋势）；
2. **平均模负漂移**：指定平均量满足 $\Delta_nA<0$（充分大窗口；连续情形 $\dot A<0$，DF8.3）；这就是平均模扇区的读数（平均量下降）。

$C_1$ 不是把平均量下降当作偏差收敛的推论，而是同一阶段条件下同一闭环生成元在偏差扇区与平均模扇区的联合判据。按 §3.0.2，偏差扇区由正实性对任意正参数成立；平均模扇区另须平均通道响应 $a(t)=1+\bar\pi(t)>0$、$\dot a(t)<0$（连续核的参数域 $\mathcal M_0$）或离散饱和条件 $S_\mathrm{sat}$。DF8.5 的零和偏差子核只覆盖偏差扇区，其平均模守恒是该子核投影的代数结果，不是完整未相变全状态核的固有性质。

**命题 DF8.4（无扩大化闭环阶段的阶段判定，非完整相变判定）** 给定实例 $I=(X,N,S,F)$ 及指定的平均量 $A$。先要求：

- **（D0）对象可定义**：差异化对象 $X$、扩大化对象 $N$、系统 $S$（含反馈图与状态空间）、平均量 $A$、均值 $\bar X$、差异量 $\operatorname{Var}_N(X)$ 与增长率 $g_X$ 均有明确定义，且实例非空、非退化。

在无扩大化闭环阶段，称**阶段判据 $C_1$ 成立**，当且仅当

$$
\mathrm{D0}\wedge\mathrm{C}_1
$$

成立（②扩大化环节按定义并入入环反馈效果，不另立判据），其中 $C_1$ 为上述无扩大化闭环阶段判据（DF8.1 与 DF8.3 合并：偏差扇区平均化占优＋平均模负漂移）。这里 $\mathrm{D0}\wedge C_1$ 只判该固定闭环阶段是否满足阶段判据，不是完整五步差异动力学意义上的相变判定；$C_1$ 是二值阶段判据与中间必要条件，不能由它直接宣布完整相变。旧核的 A/B/C 与重根边界只明确固定旧核的谱—留数状态，说明可能有哪些平均模情形；具体相变情形与相变条件必须走完①差异化→②扩大化→③平均化→④危机化→⑤新形式 $F$ 的完整差异动力学才能推出，不得由 $C_1$、核分型或任何局部谱工具直接宣布。

两条阶段条件缺一不可：

| 条件 | 刻画的环节 | 缺失后果 |
|:---|:---|:---|
| D0 | 对象与平均量槽位 | 不能给出阶段判定：没有可检验的差异化对象、平均量与增长率 |
| $C_1$ | 无扩大化闭环阶段：偏差扇区平均化占优＋平均模负漂移 | 不能判该阶段满足阶段判据：缺偏差谱隙则无平均化拉回；缺平均模负漂移则无平均量下行 |

②扩大化环节按定义并入，不单列条件：新节点／新边进入既有闭环反馈即对旧核平均化率产生抵抗效果，不要求差异增长率转正，不设数值门槛，也不以新核分型为依据；仅树状增殖未入环不构成扩大化。对扩大化节点自身的 $X$ 只要求有属性定义且实际入环，不设预先差异要求。旧核分型不决定扩大化后的新核分型（见命题 DF8.4b）。

对节点弦而言，D0 取链 P 的 $X=\pi_i=R_i^{H}/D_i$、$N=V$、$A=\bar\pi$ 与图反馈系统 $S$；$C_1$ 的偏差扇区在冻结权重连续条件模型上由 DF8.5 给出条件定理，平均模扇区由 DF1.2–DF1.3 的逐事件闭式与 DF8.7 的窗口判据核验（DF8.9 给出饱和条件下的严格闭合与不可无条件化反例），统一形式见 DF8.8；DF8.6 给出定义 29 口径下扩大化两阶段方差精确跳变与环条件必要条件，DF8.10 给出已入环扩大化并记录效果大小的显式合法路径（入环即产生抵抗效果，不设数值门槛；仅树状增殖或未发生扩大化时不构成扩大化）。在节点弦上，D0 成立且 $C_1$ 成立只表示该阶段判据成立，不表示完整差异动力学相变已证；②扩大化环节按定义并入入环反馈效果，不另立判据。

完整五步链的判据按五步逐环节给出：

$$
\mathrm{DD}_5(I)
\iff
\mathrm{D0}\wedge\mathrm{C}_{①}\wedge\mathrm{C}_{②}\wedge\mathrm{C}_{③}\wedge\mathrm{C}_{④}\wedge\mathrm{C}_{⑤},
$$

其中 $\mathrm{C}_{①}$ 为①差异化对象与差异生产项的非退化定义；$\mathrm{C}_{②}$ 为②扩大化的动力学生成判据（含新核 $(B',S')$ 与图／节点演化，不能以入环定义或拓扑见证代替）；$\mathrm{C}_{③}$ 为③平均化的全局判据；$\mathrm{C}_{④}$ 为④危机化判据（含 $g_X<0$ 与扩大失效的动力学）；$\mathrm{C}_{⑤}$ 为⑤新形式 $F$ 的判据或形式跃迁条件。本文当前仅给出 $C_1$ 的阶段条件定理与②扩大化的定义性抵抗效果及局部实现，$\mathrm{C}_{①}$–$\mathrm{C}_{⑤}$ 的完整动力学判据尚未闭合（尤其 $\mathrm{C}_{②}$ 的新核生成、$\mathrm{C}_{④}$ 与 $\mathrm{C}_{⑤}$ 未给；其中 $\mathrm{C}_{②}$ 仅有 DF8.4c–DF8.4m 的条件性块消元／同步平滑胞腔识别／旧块漂移两阶段／出生首步快照与首步入环障碍／第二事件步余额门槛与入环概率／目标概率重分配分解／一般余额递推与首次入环停时／出生全局时刻停时分布／剩余阈值删点吸收／跨胞腔时间拼接／目标选择核概率族／联合停时分解／边界注入接口，仍未闭合闭式等待时间、删点—图变联合律及完整新核动力学生成；$\mu$ 为允许的归一化概率分布族，不作为缺口；③只有 DF8.4q 的条件矩阵判据，$\mathrm{C}_{③}$ 未闭合；④只有 DF8.4r 的条件窗口判据与反例，$\mathrm{C}_{④}$ 未闭合；⑤只有 DF8.4s 的形式槽位、必要条件、排除项与规则缺口清单，规则层未给出 $F$ 实现，$\mathrm{C}_{⑤}$ 未闭合；DF8.4t 审计给出五步均未闭合、$\mathrm{DD}_5$ 未闭合及必要／条件充分分行边界；DF8.4u／§3.46 已补节点弦逐节点差异恒等式与逐事件差异生产项，$\mathrm{C}_{①}$ 闭合；DF8.4v／§3.47 已补最小同空间形式输入 $F_0$，$\mathrm{C}_{⑤}^\mathrm{input}$ 实例化而轨迹到达未判，②③④仍未闭合）；故 (DD5) 只作五步槽位定义，不能由 $\mathrm{D0}\wedge C_1$ 代替，也不能宣称完整五步链已证。

**结论口径**：在 D0 成立且处于无扩大化闭环阶段时，$C_1$ 成立只判该阶段满足阶段判据，不成立则不能判该阶段满足阶段判据（②扩大化环节按定义并入入环反馈效果，不另立判据）；$C_1$ 不是任何系统自动满足，也不是完整五步链的充分条件。省略 $C_1$ 的偏差或平均模扇区、用节点数增长代替入环扩大化、或用逐点单调代替包络判据，均超出已证范围；把 $C_1$ 或旧核 A/B/C 分型直接写成完整相变结论亦超出已证范围。

**命题 DF8.4b（旧核分型不决定②扩大化后的新核分型）** 在标量单指数闭环模型

$$
\widehat K(s)=\frac{\lambda}{1+s\tau},\qquad \lambda=\tau=1,
$$

图拉普拉斯非零本征值 $\mu$ 上的闭环特征方程为 $\tau s^2+s+\mu\lambda=0$，判别式为 $1-4\mu\lambda\tau$：大于零且两根互异负实时为 A 型，小于零时为 C 型。取旧图为双节点单边 $K_2$、边权 $w=1/10$，则 $\mu=2w=1/5$，$1-4\mu=1/5>0$，旧核为 A 型。现按②把新节点以两条正权边接入旧闭环，形成加权三角形：

- 若两条新边权均为 $\varepsilon=1/100$，新图非零本征值为 $2w+\varepsilon=21/100$ 与 $3\varepsilon=3/100$，两者均有 $4\mu<1$，新核仍为 A 型；
- 若两条新边权均为 $\varepsilon=1/10$，新图为等权 $K_3$，非零本征值为 $3/10$（二重），$1-4\mu=1-6/5=-1/5<0$，新核为 C 型，两根为 $-\frac12\pm\frac{i}{2\sqrt5}$。

两种接入都使新节点／新边进入既有闭环（扩大化发生，且按定义对旧核平均化率产生抵抗效果），但同一 A 型旧核分别得到 A 型与 C 型新核。故旧核 A/B/C 分型不含扩大化后新核 $(B',S')$ 与图耦合的信息，不能决定“哪一种”相变情形；该小例只证明旧核分型不封闭，不充当完整五步链判据。

**条件接口 DF8.4c（波方案 §3.24：②新核的块消元更新）** 为把 DF8.4b 的“旧分型不确定新分型”推进到可计算接口，波方案 §3.24 在固定边谱参数 $s$、固定旧边界切口与已知线性一步分块下，把新节点纳入隐藏块，给出同一闭环记忆核由 $C$ 到 $C'$ 的块 Schur 更新 (W189)、特征行列式因子分解 (W190)、标量退化 (W191) 与边界核不变判据 (W192)。其核心是：若旧块为 $\begin{pmatrix}A&B\\ C&D\end{pmatrix}$、扩充隐藏块为 $\begin{pmatrix}D&e\\ f&d\end{pmatrix}$，记 $R(z)=(zI-D)^{-1}$、$\Sigma(z)=zI-d-fR(z)e$、$X=BRe+b$、$Y=c+fRC$，则
$$
\widehat{\mathcal K}_{C'}(z)=\widehat{\mathcal K}_C(z)+X(z)\Sigma(z)^{-1}Y(z),
\qquad
\det(zI-M_{C'})
=\det(zI-M_C)\det\!\bigl[\Sigma-Y(zI-\widehat{\mathcal K}_C)^{-1}X\bigr].
$$
这是固定线性分块下的精确块代数（按有理恒等式延拓到例外点），并非第二套同时使用的记忆核；$z$ 只是延迟变量，步长仍为频率 $1$ 对应的固定周期 $T$，每步全体既有节点同步更新，切口只是代数分块而非参考节点。旧核 A/B/C 分型只固定旧因子 $\det(zI-M_C)$ 与 $\widehat{\mathcal K}_C$ 的类型，新因子仍依赖新块 $b,c,e,f,d$，故同一旧核可更新为不同分型的新核（DF8.4b 是标量特例）。该接口仍**不**识别 $b,c,e,f,d$ 由节点弦局域规则与平滑胞腔参数给出的具体值，不给出非线性入环时刻、概率、出生／R1 删点或跨阈值时变块，也不证明实际扩张过程满足固定线性分块模型；故它只在条件线性化层推进 $\mathrm{C}_{②}$ 的“新核生成”一环，$\mathrm{C}_{②}$ 仍未闭合，$\mathrm{DD}_5$ 与完整相变情形均不由此推出。

**条件接口 DF8.4d（波方案 §3.25：②新核块的同步平滑胞腔识别与秩一反馈）** 在扩张后冻结的新平滑胞腔快照上，把 (W177) 的全体节点同步 Jacobian 按旧切口 $(\partial,H)$ 与新节点 $\star$ 分块。记 $r_i=E_i\tilde\mu_{\star\to i}$、$s_i=E_\star\tilde\mu_{i\to\star}$，则新节点块满足 (W193)：
$$
b=\mathbf r_\partial e_3^{\mathsf T},\qquad e=\mathbf r_H e_3^{\mathsf T},\qquad
c=e_1\mathbf s_\partial^{\mathsf T},\qquad f=e_1\mathbf s_H^{\mathsf T},\qquad
d=\begin{pmatrix}
1&-(P_\star+\mathcal C_\star)&-(P_\star+\mathcal E_\star)\\
0&(J_\star^{qq})_{11}&(J_\star^{qq})_{12}\\
0&(J_\star^{qq})_{21}&(J_\star^{qq})_{22}
\end{pmatrix}.
$$
于是 $b,e$ 只有第 3 列（$q_{\star,\text{连}}$）非零，$c,f$ 只有第 1 行（$B_\star$）非零；定义
$$
x=\mathbf r_\partial+B(zI-D)^{-1}\mathbf r_H,\quad
y^{\mathsf T}=\mathbf s_\partial^{\mathsf T}+\mathbf s_H^{\mathsf T}(zI-D)^{-1}C,\quad
\rho_H=\mathbf s_H^{\mathsf T}(zI-D)^{-1}\mathbf r_H,
$$
并令 $\gamma_{31}=[(zI_3-d)^{-1}]_{31}$，则
$$
\Sigma:=zI_3-d-\rho_He_1e_3^{\mathsf T},\quad
c_\Sigma=[\Sigma^{-1}]_{31}=\frac{\gamma_{31}}{1-\rho_H\gamma_{31}},
$$
核更新退化为秩一标量反馈 (W196)–(W197)：
$$
\widehat{\mathcal K}_{C'}(z)
=\widehat{\mathcal K}_C(z)+c_\Sigma(z)\,x(z)y(z)^{\mathsf T},
$$
$$
\det(zI-M_{C'})
=\det(zI-M_C)\det\Sigma\,
\Bigl[1-c_\Sigma\,y^{\mathsf T}(zI-\widehat{\mathcal K}_C)^{-1}x\Bigr].
$$
这说明在同步平滑胞腔一阶线性化中，新节点对旧边界核的更新秩至多为 $1$，只经 $q_{\star,\text{连}}$ 列与 $B_\star$ 行耦合；新节点的 $B_\star,q_{\star,\text{增}}$ 通道只通过局部 $d$ 与 $\rho_H,\gamma_{31}$ 进入标量 $c_\Sigma$。边界与 DF8.4c 相同且更明确：这里的 $A,B,C,D$ 必须取同一**扩张后**参数点的旧子块；若新增目标改变旧节点 $\mathcal E_i,\tilde\mu_{i\to t}$ 等，加入前旧核与扩张后旧子块核不同，旧块参数漂移须另计；该接口不描述出生事件本身，不生成 $P_\star,\mathcal C_\star,\mathcal E_\star,J_\star^{qq}$ 的跨胞腔值，故仍只是条件接口，不闭合 $\mathrm{C}_{②}$，不推出 $\mathrm{DD}_5$。

**条件接口 DF8.4e（波方案 §3.26：旧块参数漂移与两阶段核更新）** 若新增节点作为新目标使旧节点局部参数改变，记出生前后差分为
$$
\delta P_i=P_i^+-P_i^-,\quad
\delta\mathcal C_i=\mathcal C_i^+-\mathcal C_i^-,\quad
\delta\mathcal E_i=\mathcal E_i^+-\mathcal E_i^-,\quad
\delta J_i^{qq}=(J_i^{qq})^+-(J_i^{qq})^-,
$$
$$
\eta_{j\to i}:=E_i\tilde\mu_{j\to i},\qquad
\delta\eta_{j\to i}:=\eta_{j\to i}^+-\eta_{j\to i}^-.
$$
扩张后旧子块相对加入前旧块的漂移 $\Delta M_\mathrm{old}=M_C-M_0$ 由 (W198) 逐节点给出：
$$
(\Delta M_\mathrm{old})_{ij}=
\begin{pmatrix}
0&-\delta_{ij}\,\delta(P_i+\mathcal C_i)&-\delta_{ij}\,\delta(P_i+\mathcal E_i)+(1-\delta_{ij})\delta\eta_{j\to i}\\
0&\delta_{ij}(\delta J_i^{qq})_{11}&\delta_{ij}(\delta J_i^{qq})_{12}\\
0&\delta_{ij}(\delta J_i^{qq})_{21}&\delta_{ij}(\delta J_i^{qq})_{22}
\end{pmatrix}.
$$
按 $\partial,H$ 分成 $\Delta A,\Delta B,\Delta C,\Delta D$；令 $R_0=(zI-D_0)^{-1}$、$R=(zI-D_0-\Delta D)^{-1}$，则旧核一阶段漂移为 (W199)
$$
\widehat{\mathcal K}_C-\widehat{\mathcal K}_0
=\Delta A+\bigl(\Delta B+B_0R_0\Delta D\bigr)RC_0+(B_0+\Delta B)R\Delta C.
$$
再叠加 DF8.4d 的扩张后秩一反馈，得由加入前旧核到扩张后完整核的两阶段公式 (W200)
$$
\widehat{\mathcal K}_{C'}
=\widehat{\mathcal K}_0+\Delta A+\bigl(\Delta B+B_0R_0\Delta D\bigr)RC_0
+(B_0+\Delta B)R\Delta C+c_\Sigma xy^{\mathsf T}.
$$
其中 $\Delta M_\mathrm{old}=0$ 时退化为 DF8.4d。(W198)–(W200) 仍是扩张后冻结平滑胞腔快照上的精确块代数；$\delta P_i,\delta\mathcal C_i,\delta\mathcal E_i,\delta J_i^{qq},\delta\eta_{j\to i}$ 是给定增量，不由出生时刻规则推出，也不解决目标概率归一化重分配、出生概率与时间拼接。阶段一／阶段二是代数分解而非物理时间顺序；该接口不闭合 $\mathrm{C}_{②}$，不推出 $\mathrm{DD}_5$；出生参数跳变律与时间拼接列为 W20。

**条件接口 DF8.4f（波方案 §3.27：出生首步快照与首步入环障碍）** 条件于父节点 $i$ 一次成功增殖结果 $k=f-F_i\in[1,K_i(B_i)]$ 与独立抽得 $n_\star\sim\sigma_E$，按既有定义 12 得新节点
$$
F_\star=k,\qquad E_\star=hk,\qquad P_\star=hn_\star,\qquad q_\star^{(0)}=(1/3,1/3,1/3).
$$
出生层不执行事件、$R_\star^{H,(-)}=E_\star$，故首个事件步前可动用余额 $B_\star^0=R_\star^{H,(-)}-E_\star=0$，$K_\star(0)=0$、$\mathcal C_\star^0=\mathcal E_\star^0=\theta_\star^0=\chi_\star^0=0$、可行集为空。在 $\theta=\chi=0$、$q=(1/3,1/3)$ 处代入 (W95)，令 $\delta_\star=\operatorname{sgn}(P_\star-E_\star)=\operatorname{sgn}(n_\star-k)$，得
$$
J_\star^{qq,0}=(1-\lambda)
\begin{cases}
\begin{pmatrix}1-\frac23\varepsilon&\frac13\varepsilon\\\frac13\varepsilon&1-\frac23\varepsilon\end{pmatrix},&\delta_\star=+1,\\[4pt]
\begin{pmatrix}1-\frac23\varepsilon&0\\0&1-\frac23\varepsilon\end{pmatrix},&\delta_\star=0,\\[4pt]
\begin{pmatrix}1-\frac{11}{12}\varepsilon&-\frac{5}{12}\varepsilon\\-\frac{5}{12}\varepsilon&1-\frac{11}{12}\varepsilon\end{pmatrix},&\delta_\star=-1,
\end{cases}
$$
与局部块 $d_\star^0=\begin{pmatrix}1&-P_\star&-P_\star\\0&J_{11}&J_{12}\\0&J_{21}&J_{22}\end{pmatrix}$（(W201)–(W202)）。首个事件步因可行集为空，$\tilde\mu_{\star\to t}=0$（所有旧节点 $t$），故 $\mathbf r_\partial=\mathbf r_H=0$、$x(z)\equiv0$，(W196) 的秩一反馈 $c_\Sigma xy^{\mathsf T}=0$ (W203)；新节点无出边，不能入环。设 $\star$ 以后以单条回边 $\star\to t$ 闭合到父节点所在旧闭环，则必要余额门槛为 (W204)
$$
B_\star^{(-)}\ge E_\mathrm{back}^{(i)}:=\min\{E_t:t\in V_\mathrm{old},\ E_t\le P_\star,\ t\leadsto i\}.
$$
更一般地，入环的充分必要拓扑条件是 $\star$ 属于扩张后非平凡有向强连通分量（等价于存在经过 $\star$ 的有向闭环）(W205)；底层无向环秩 $\beta_1$ 增加只是必要粗计数，不能单独作充分见证（旧图 $A\leftrightarrow B$ 加两条仅指向 $S$ 的入边使 $\beta_1:1\to2$，但 $S$ 出度为 $0$、无有向闭环）。首步无出边且 $B_\star^0=0$，故最早回边事件步不早于出生后第二个事件步。该接口只给出条件于成功增殖的出生首步初始快照与首步障碍；不给出出生全局时刻分布、旧目标概率归一化重分配 $\delta\eta$、到达门槛的随机等待时间或完整跨胞腔核拼接，不闭合 W20 或 $\mathrm{C}_{②}$，不推出 $\mathrm{DD}_5$，不建立两方案统一桥。

**条件接口 DF8.4g（波方案 §3.28：出生后第二事件步余额门槛与入环概率）** 记 $\star$ 在全局步 $n$ 出生、步 $n+1$ 执行首个事件。令 $Z_\star\in\{0,1\}$ 指示首步产出，$M_\star$ 为步 $n+1$ 旧节点成功连入 $\star$ 的条数（按步前节点集，出生步旧节点尚不能以 $\star$ 为目标）。出生首步必扣维持 $E_\star$ 且 $\theta_\star=\chi_\star=0$，旧节点每成功连入一次支付 $E_\star$，故步 $n+1$ 末余额与第二事件步前可动用余额为
$$
R_\star^{(1)}=E_\star(n_\star Z_\star+M_\star),\qquad
B_\star^{(2)}=E_\star(n_\star Z_\star+M_\star-1).
\tag{W206}
$$
$B_\star^{(2)}<0$ 当且仅当 $Z_\star=M_\star=0$，此时 $\star$ 在第二事件步前按 R1 删点；否则第二事件步单回边 $\star\to t$ 的余额可行性条件为 (W207)
$$
E_\star(n_\star Z_\star+M_\star-1)\ge E_t,\qquad E_t\le P_\star,\qquad t\leadsto i.
$$
首步后连接倾向可精确写为 (W208) $q_{\star,\text{连}}^{(2)}=1/3+\varepsilon(1-\lambda)c_\star$，其中 $c_\star=-1/3$（首步连接失败或产出且 $\delta_\star=+1$）、$0$（首步增殖失败或产出且 $\delta_\star=0$）、$+1/6$（首步产出且 $\delta_\star=-1$）。给定首步历史，第二事件步发出经过 $\star$ 的入环回边之条件概率为 (W209)
$$
\Pr(\text{入环回边}\mid\mathcal H_\star^{(1)})
=\mathbf 1_{\{B_\star^{(2)}\ge0\}}\,q_{\star,\text{连}}^{(2)}
\sum_{t\in\mathcal B_\star^{(2)}}\mu_{\star\to t}^{(2)},\qquad
\mathcal B_\star^{(2)}=\{t:E_t\le\min(P_\star,B_\star^{(2)}),\ t\leadsto i\}.
$$
在局部乘积态条件独立下，$M_\star=\sum_jI_{j\to\star}$ 的生成函数为 (W210)
$$
\mathbb E[z^{M_\star}\mid\xi^{(n+1,-)}]=\prod_{j\in V_\mathrm{old}}(1-p_{j\to\star}+p_{j\to\star}z),
\quad
p_{j\to\star}=q_{j,\text{连}}^{(n+1)}\mu_{j\to\star}^{(n+1)}\mathbf 1_{\{E_\star\le P_j,\ E_\star\le B_j^{(n+1)}\}}.
$$
若旧节点不条件独立，乘积式不成立，仅保留联合分布读法。该接口只把 W20 的等待推进到第二事件步的条件表达，不给 $\mu$ 具体形式、$\delta\eta$ 归一化重分配、出生全局时刻分布、第二事件步之后的多次等待／删点吸收或完整跨胞腔拼接，不闭合 W20 或 $\mathrm{C}_{②}$，不推出 $\mathrm{DD}_5$，不建立统一桥。

**条件接口 DF8.4h（波方案 §3.29：新增候选目标后的目标概率重分配）** 对旧源节点 $j$ 的新增候选 $\star$，定义 $\alpha_j:=\mu_{j\to\star}^+\in[0,1]$ 与旧目标增量 $\Delta_{j\to i}:=\mu_{j\to i}^+-\mu_{j\to i}^-$（$i\in\mathcal C_j^-$）。由前后归一化精确得 (W211)
$$
\sum_{i\in\mathcal C_j^-}\Delta_{j\to i}=-\alpha_j.
$$
设前后旧目标可行指示为 $\varepsilon_{j,i}^\pm:=\mathbf 1_{\{i\in\mathcal E_j^{\circ,\pm}\}}$、新目标可行指示为 $\varepsilon_{j,\star}^+:=\mathbf 1_{\{\star\in\mathcal E_j^{\circ,+}\}}$，则精确增量为 (W212)–(W213)
$$
\delta\chi_j=\sum_{i\in\mathcal C_j^-}\bigl(\varepsilon_{j,i}^+\mu_{j\to i}^+-\varepsilon_{j,i}^-\mu_{j\to i}^-\bigr)+\varepsilon_{j,\star}^+\alpha_j,
$$
$$
\delta\mathcal E_j=\sum_{i\in\mathcal C_j^-}E_i\bigl(\varepsilon_{j,i}^+\mu_{j\to i}^+-\varepsilon_{j,i}^-\mu_{j\to i}^-\bigr)+\varepsilon_{j,\star}^+\alpha_jE_\star,
\qquad
\delta\eta_{j\to i}=E_i\bigl(\varepsilon_{j,i}^+\mu_{j\to i}^+-\varepsilon_{j,i}^-\mu_{j\to i}^-\bigr).
$$
旧目标可行指示不变时，$\delta\eta_{j\to i}=E_i\varepsilon_{j,i}\Delta_{j\to i}$。若再附加“旧候选相对权重保持”约定 $\mu_{j\to i}^+=(1-\alpha_j)\mu_{j\to i}^-$，才得 (W214)–(W215) 的比例闭式 $\delta\eta_{j\to i}=-\alpha_j\eta_{j\to i}^-$、$\delta\chi_j=\alpha_j(\varepsilon_{j,\star}^+-\chi_j^-)$、$\delta\mathcal E_j=\alpha_j(\varepsilon_{j,\star}^+E_\star-\mathcal E_j^-)$。一般归一化不能推出该比例约定；$\alpha_j,\Delta_{j\to i}$ 取值仍依赖待推的 $\mu$ 函数形式，故该接口只给出 $\delta\eta$ 的精确参数化守恒分解，不闭合 W20 或 $\mathrm{C}_{②}$。

**条件接口 DF8.4i（波方案 §3.30：一般事件步余额递推与首次入环停时）** 令 $\star$ 第 $m$ 次自身事件在全局步 $n+m$ 发生，事件前可动用余额为 $B_\star^{(m)}$，$B_\star^{(1)}=0$；若 $B_\star^{(m)}<0$ 按 R1 删点不执行事件。记 $Z_{\star,m},A_{\star,m},C_{\star,m}$ 分别为第 $m$ 次事件产出、增殖成功、连接成功的互斥指示，$M_{\star,m}$ 为该同步步当前旧节点成功连入 $\star$ 的条数；成功增殖时子节点能量为 $hK_{\star,m}$，成功连接时目标代价为 $E_{t_{\star,m}}$。则精确余额递推为 (W216)
$$
B_\star^{(m+1)}
=B_\star^{(m)}+E_\star\bigl(n_\star Z_{\star,m}+M_{\star,m}-1\bigr)
-hK_{\star,m}A_{\star,m}-E_{t_{\star,m}}C_{\star,m},
\qquad
q_\star^{(m+1)}=\mathcal U_{\varepsilon,\lambda}(q_\star^{(m)},r_{\star,m},\delta_\star),
$$
其中首事件步 $A_{\star,1}=C_{\star,1}=0$，退化为 (W206)；$\mathcal U$ 为定义 20–21 的更新映射 (W217)。定义存活指示 $S_m=\prod_{r=1}^m\mathbf 1_{\{B_\star^{(r)}\ge0\}}$、当前可闭合落点集 $\mathcal B_m=\{t\in V_\mathrm{old}^{[m]}:E_t\le\min(P_\star,B_\star^{(m)}),\,t\leadsto i\text{ 在 }G^{[m]}\text{ 中}\}$，以及条件入环概率 (W218)
$$
h_m=q_{\star,\text{连}}^{(m)}\sum_{t\in\mathcal B_m}\mu_{\star\to t}^{(m)}
\quad(B_\star^{(m)}\ge0\text{ 时}),\qquad h_m=0\ \text{否则}.
$$
记 $I_m^\mathrm{succ}$ 为实际成功回边指示、$J_m:=\prod_{r=1}^m(1-I_r^\mathrm{succ})$ 为尚未成功指示 ($J_0=1$)，首次成功回边停时 $\tau_\mathrm{back}^\mathrm{succ}$ 的精确路径质量为 (W219)
$$
\Pr(\tau_\mathrm{back}^\mathrm{succ}=m)
=\mathbb E\!\left[S_mJ_{m-1}h_m\right],
$$
资格停时与第 $m$ 步前删点概率分别为 (W220)–(W221)
$$
\tau_\mathrm{elig}=\inf\{m\ge1:S_m=1,\ \mathcal B_m\ne\varnothing\},\qquad
\Pr(\text{第 }m\text{ 步前删点})=\mathbb E\!\left[\mathbf 1_{\{S_{m-1}=1\}}\mathbf 1_{\{B_\star^{(m)}<0\}}\right].
$$
这些式是精确递推／停时分解，期望中的 $h_m,B_\star^{(m)},q_\star^{(m)},G^{[m]}$ 仍有随机依赖，不给出闭式等待分布或期望，也不给 $\mu$ 形式或完整跨胞腔核拼接；不闭合 W20 或 $\mathrm{C}_{②}$，不推出 $\mathrm{DD}_5$ 或任何具体相变情形。

**条件接口 DF8.4j（波方案 §3.31：同步更新下出生发生的全局时刻分布）** 令第 $n$ 步出生计数 $N_n:=\sum_{i\in V_{n-1}}I_{i,n}^\text{增}$，$\tau_\mathrm{birth}:=\inf\{n\ge1:N_n\ge1\}$，$\varrho_n:=\Pr(N_n=0\mid\mathcal F_{n-1})$。由条件期望链式法则 (W222)
$$
\Pr(\tau_\mathrm{birth}>n)=\mathbb E\!\left[\prod_{m=1}^n\varrho_m\right],\qquad
\Pr(\tau_\mathrm{birth}=n)=\mathbb E\!\left[\left(\prod_{m=1}^{n-1}\varrho_m\right)(1-\varrho_n)\right].
$$
在局部乘积态下 $\varrho_n=\prod_{i\in V_{n-1}}(1-\alpha_{i,n})$ (W223)，且 $N_n$ 的生成函数为 $\mathbb E[z^{N_n}\mid\xi_{n-1}]=\prod_i(1-\alpha_{i,n}+\alpha_{i,n}z)$ (W224)。同一步可多出生；未给闭式几何分布，且 $\varrho_n$ 依赖随机历史，不闭合 W20。

**条件接口 DF8.4k（波方案 §3.32：余额剩余判据与 R1 删点吸收）** 对已执行第 $m$ 次事件的 $\star$，令 $R_\star^{(m+1,\mathrm{after)}}$ 为事件后层剩余，则 (W225)–(W227)
$$
R_\star^{(m+1,\mathrm{after)}}
=E_\star+B_\star^{(m)}+E_\star(n_\star Z_{\star,m}+M_{\star,m}-1)
-hK_{\star,m}A_{\star,m}-E_{t_{\star,m}}C_{\star,m},
$$
由定义 15–19 的可行性有 $S_m=1\Rightarrow R_\star^{(m+1,\mathrm{after)}}\ge0,\ B_\star^{(m+1)}\ge-E_\star$，且
$$
S_m=1,\ B_\star^{(m+1)}<0
\Leftrightarrow
S_m=1,\ 0\le R_\star^{(m+1,\mathrm{after)}}<E_\star.
$$
删点停时 $\tau_\mathrm{del}=\inf\{m\ge1:B_\star^{(m)}<0\}$ 的逐时质量与累计吸收为 (W228)–(W229)
$$
\Pr(\tau_\mathrm{del}=m)=\mathbb E\!\left[\mathbf 1_{\{S_{m-1}=1\}}\mathbf 1_{\{0\le R_\star^{(m,\mathrm{after)}}<E_\star\}}\right],
\qquad
\Pr(\tau_\mathrm{del}\le m)=1-\mathbb E[S_m].
$$
特别地 $m=2$ 退化为 $n_\star Z_\star+M_\star=0$。该式纠正了整数 $-1$ 阈值的误用；无闭式吸收率，不闭合 W20。

**条件接口 DF8.4l（波方案 §3.33：跨胞腔线性化时间拼接与窗口有效核）** 在公共补零坐标中，沿固定分支按胞腔分段 $0=m_0<\cdots<m_r=N$，每段一步矩阵为常值 $M^{(a)}$，记扰动递推 $x_{n+1}=M_nx_n+\eta_n$。定义 $\Phi_{n,m}:=M_{n-1}\cdots M_m$，则 (W230)–(W233)
$$
x_N=\Phi_{N,m}x_m+\sum_{k=m}^{N-1}\Phi_{N,k+1}\eta_k,\qquad
\Phi_{N,0}=\bigl(M^{(r-1)}\bigr)^{m_r-m_{r-1}}\cdots\bigl(M^{(0)}\bigr)^{m_1-m_0},
$$
$$
x_N=\Phi_{N,0}x_0+\sum_{a=1}^{r-1}\Phi_{N,m_a+1}g_a\quad(\eta_{m_a}=g_a,\text{其余 }\eta=0).
$$
令 $\mathscr M_N:=\Phi_{N,0}$ 按同一 $(\partial,H)$ 切口分块，窗口有效核定义为 (W234)
$$
\widehat{\mathcal K}^\mathrm{win}_N(z)=A_N+B_N(zI-D_N)^{-1}C_N,\qquad
\det(zI-\mathscr M_N)=\det(zI-D_N)\det\bigl(zI-\widehat{\mathcal K}^\mathrm{win}_N(z)\bigr).
$$
这是 $N$ 步窗口传播子的核，不是原一步核；各 $M^{(a)}$、时长与边界跳变仍需规则层给定，不闭合 W20 或 $\mathrm{C}_{②}$。

**条件接口 DF8.4m（波方案 §3.34：目标选择核的概率族与重分配可行域）** 对源节点 $i$ 的候选集 $\mathcal C_i$ 与可行集 $\mathcal O_i$，目标选择核满足 (W235)
$$
\mu_{i\to t}\ge0,\qquad \operatorname{supp}\mu_{i\to\cdot}\subseteq\mathcal C_i,\qquad \sum_{t\in\mathcal C_i}\mu_{i\to t}=1.
$$
当两类集合均非空时，以 $\chi_i=\sum_{t\in\mathcal O_i}\mu_{i\to t}\in[0,1]$ 分解为 (W236)
$$
\mu_{i\to t}=\chi_i\nu_{i\to t}^\mathrm{f}\ (t\in\mathcal O_i),\qquad
\mu_{i\to t}=(1-\chi_i)\nu_{i\to t}^\mathrm{inf}\ (t\in\mathcal C_i\setminus\mathcal O_i).
$$
现行规则只把 $\mu$ 限制在概率单纯形，不要求也不选出唯一 $\mu$；$\chi_i$ 可在 $[0,1]$ 取值，内部条件分布也可在相应单纯形中取任意值。新增候选 $\star$ 后，后核可行域为 $(\mathcal C_j^-\cup\{\star\})$ 上任意概率分布，等价写成 (W237)–(W238)
$$
\mu_{j\to i}^+=(1-\alpha_j)\pi_{j\to i},\qquad
\Delta_{j\to i}=(1-\alpha_j)\pi_{j\to i}-\mu_{j\to i}^-,
\qquad \alpha_j\in[0,1],\ \pi_j\in\Delta(\mathcal C_j^-).
$$
因此 $\mu$ 是模型允许的目标分布族而非缺口；后续接口均对任意允许 $\mu$ 成立，不闭合 W20 或 $\mathrm{C}_{②}$。

**条件接口 DF8.4n（波方案 §3.35：成功入环、删点吸收与等待的联合停时分解）** 记 $I_m^\mathrm{succ}$ 为第 $m$ 次事件实际成功回边指示，$J_0=1$、$J_m=\prod_{r=1}^m(1-I_r^\mathrm{succ})$ 为到第 $m$ 步尚未成功指示，$S_m=\prod_{r=1}^m\mathbf 1_{\{B_\star^{(r)}\ge0\}}$，$h_m$ 为给定 $\mathcal F_{m-1}$ 的入环条件概率（$S_m=0$ 或 $B_\star^{(m)}<0$ 时 $h_m=0$）。由塔性质得首次成功回边停时的精确路径质量 (W239)
$$
\Pr(\tau_\mathrm{back}^\mathrm{succ}=m)=\mathbb E[S_mJ_{m-1}h_m],
$$
其中保留随机指示 $J_{m-1}$，一般不能换为 $\prod_{r<m}(1-h_r)$；后者仅在 $h_r$ 为确定性常数或不依赖先前结果的附加条件下退化为几何式。删点早于任何成功的质量为 (W240)
$$
\Pr(\tau_\mathrm{del}=m<\tau_\mathrm{back}^\mathrm{succ})=\mathbb E[\mathbf 1_{\{\tau_\mathrm{del}=m\}}J_{m-1}],\qquad m\ge2.
$$
对任意 $m\ge1$ 有有限时域路径恒等式 (W241)
$$
\sum_{r=1}^{m}\mathbb E[S_rJ_{r-1}h_r]+\sum_{r=2}^{m+1}\mathbb E[\mathbf 1_{\{\tau_\mathrm{del}=r\}}J_{r-1}]+\mathbb E[S_{m+1}J_m]=1,
$$
其中第二类须计到 $m+1$ 是因 $S_{m+1}=1$ 已排除在 $m+1$ 步前删点。令 $m\to\infty$ 得终局概率分解 (W242)：成功先于删点的概率为 $\sum_{m\ge1}\mathbb E[S_mJ_{m-1}h_m]$，删点先于成功的概率为 $\sum_{m\ge2}\mathbb E[\mathbf 1_{\{\tau_\mathrm{del}=m\}}J_{m-1}]$，两者皆不发生的概率（永久存活且永不入环，允许为正）为 $\lim_{m\to\infty}\mathbb E[S_{m+1}J_m]$。该分解对任意允许 $\mu$ 与任意相关性成立，不假定旧图冻结或跨步独立；仍不给出闭式分布或期望，不闭合 W20 或 $\mathrm{C}_{②}$。

**条件接口 DF8.4o（波方案 §3.36：跨胞腔边界注入的显式定义与修正传播）** 边界 $m_a$ 的参考状态 $z^-,z^+$、边界映射 $H_a$ 与参考缺陷 $d_a:=H_a(z^-)-z^+$ (W243)，线性化 $J_a=DH_a(z^-)$ 下偏差满足 $x^+=J_ax^-+d_a+R_a(x^-)$ (W244)。定义 $g_a:=M^{(a)}d_a$ (W245)，则边界后一步为 $x_{m_a+1}=M^{(a)}J_ax_{m_a}^-+g_a+\eta^\mathrm{noise}_{m_a}$ (W246)。若 $J_a=I$ 可由 (W231) 得 (W233) 的注入响应 $\Phi_{N,m_a+1}g_a$；若 $J_a\neq I$，须将边界步矩阵换为 $\widetilde M^{(a)}=M^{(a)}J_a$ 得 (W247) $x_N=\Phi^J_{N,0}x_0+\sum_{a=1}^{r-1}\Phi^J_{N,m_a+1}g_a+\text{噪声项}$。删点按公共坐标零行嵌入、出生按固定初值零偏差嵌入；$g_a$ 是参考快照切换的确定性源项，不是任意外源或第二记忆核。仍不给出 $M^{(a)}$ 数值、闭式时长与规则缺陷表，不闭合 W20 或 $\mathrm{C}_{②}$。

**审计接口 DF8.4p（波方案 §3.37：$\mathrm{C}_{②}$ 闭合审计 W248）** 按 $\mathrm{C}_{②}$ 要求逐项核对入环事件与联合分布、旧块参数跳变与目标重分配、新核块局域识别、跨胞腔拼接与边界注入、新核完整动力学生成五环节：现有 DF8.4c–DF8.4o 仅提供条件性块代数、精确事件路径分解与条件性时间拼接；仍缺 $B_\star^{(m)},G^{[m]},h_m$ 联合分布与闭式等待、出生／入环时刻各参数增量的规则取值（或对任意允许 $\mu$ 的统一生成式）、各胞腔实际矩阵／时长／参考缺陷，以及把实际 $M^{(a)},J_a,g_a$ 代入同一闭环后的完整新核动力学生成。审计结论 (W248)：不能宣布 $\mathrm{C}_{②}$ 闭合；不声称 $\mathrm{C}_{②}$ 为假，不改变任何既有定义或缺口状态，不推出 $\mathrm{DD}_5$ 或任何具体相变情形。

**条件接口 DF8.4q（波方案 §3.38–§3.39：③平均化在新核上的条件重判）** 在扩大化后新核的同步一步矩阵 $M_{C'}$ 上定义全局均值投影 $\Pi'$、零均值投影 $\Pi'_\perp$ 与 $A'_\perp=\Pi'_\perp M_{C'}\Pi'_\perp$ (W249a)。全局偏差包络指数衰减当且仅当 $\rho(A'_\perp)<1$ (W249)；对称正实拉普拉斯类中全局平均化域覆盖条件为 $\lambda_2(L_{\mathcal C'})>0$ (W250)，一般非对称矩阵改用零均值子空间不可约且 $\rho(A'_\perp)<1$ (W251)。固定扩大集 $V'$ 上正权平均量满足望远镜恒等式 (W252) $\bar X_L'-\bar X_0'=\sum_{n<L}\sum_iw_i'\Delta X_i^{(n)}$，且 $\bar X_{V'}-\bar X_V=\frac{N}{N'}(\bar X_\mathrm{new}-\bar X_V)$ (W253)；方差跳变满足 (W254) $v_{N'}-v_N=\frac{\Delta N}{N'-1}(\mathcal V_\mathrm{in}-v_N)$；持续噪声下偏差协方差满足 Lyapunov 方程 (W255) $C'_\infty=A'_\perp C'_\infty (A'_\perp)^{\mathsf T}+Q'_\perp$，$Q'_\perp\neq0$ 给出非零残差底。以上区分了局部包络衰减与全局平均化完成；因 $M_{C'}$、$L_{\mathcal C'}$、$Q'_\perp$ 规则值未给，$\mathrm{C}_{③}$ 未闭合，不推出 $\mathrm{C}_{④}$、$\mathrm{C}_{⑤}$ 或相变。

**条件接口 DF8.4r（波方案 §3.40–§3.41：④危机化的条件重判与反例）** 固定扩大集 $V'$ 上偏差二阶矩 $C_{n+1}=AC_nA^{\mathsf T}+Q$，归一方差一步增量精确为 (W256) $v_{n+1}-v_n=\frac{1}{N'-1}[\operatorname{tr}((A^{\mathsf T}A-I)C_n)+\operatorname{tr}Q]$，故一步 $g_X<0$ 当且仅当 (W257) 括号内严格负；有效扩大指示 (W258a) 与窗口内扩大失效 (W258) 要求 $\mathcal E_n=0$（仅树状增殖、孤立节点或无向 $\beta_1$ 增加均不算有效扩大），长期失效另需剩余扩大容量为空（不虚构）。扩大边界方差跳变由 (W259) 给出。窗口内固定 $V'$ 且 $\mathcal E_n=0$ 时，(W260) 给出精确窗口增量；条件性窗口判据 (W261) 为“窗口内无有效扩大且 $v_L-v_0<0$”。(W262) 给出两个合法反例：$g_X<0$ 但扩大仍活跃不等于④；扩大失效但非正规 $A$ 使 $\operatorname{tr}(ACA^{\mathsf T}-C)>0$ 或 $Q\ne0$ 使 $g_X\ge0$ 也不等于④。因 $A,Q,\mathcal E_n$ 与长期扩大容量规则值未给，$\mathrm{C}_{④}$ 未闭合，不推出 $\mathrm{C}_{⑤}$、$\mathrm{DD}_5$ 或相变。

**条件接口 DF8.4s（波方案 §3.42–§3.43：⑤新形式 $F$ 的形式槽位、排除项与规则缺口）** 现行节点弦规则没有给出危机化后的新形式 $F$，故只能给出形式槽位与必要条件。定义 (W263) $F=(\mathcal X_F,T_F,\iota_F,\mathcal A_F,D_F)$，其中 $\iota_F:\mathcal X\to\mathcal X_F$ 为旧状态嵌入／保留接口，$\mathcal A_F$ 为 $F$ 的非空不变类，$D_F$ 为差异读出；(W264a) 要求新奇性 $\mathcal A_F\not\subseteq\iota_F(\mathcal A_0)$ 或 $T_F|_{\mathcal A_F}$ 与旧动力学不共轭，(W264b) 要求扬弃保留 $\Pi_\mathrm{old}(\mathcal A_F)\neq\varnothing$；(W265) 要求 $D_F$ 在 $\mathcal A_F$ 上不恒为零且沿 $T_F$ 的时间平均下极限为正（内生差异源，外置噪声不计）。(W266) 给出条件性槽位判据：若规则层给出 $F$ 的实现并满足 (W264)–(W265)，则可核对 $\mathrm{C}_{⑤}$ 成立；当前规则未给出 $\mathcal X_F,T_F,\iota_F,\mathcal A_F,D_F$ 与转移映射 $\Gamma_F$，(W267) 的规则缺口集合非空，(W268) 列出旧形式重复、单纯清除／坍缩、平均化抹平与外置驱动四类排除项。故 $\mathrm{C}_{⑤}$ 未闭合，完整五步链 $\mathrm{DD}_5$ 与相变均未闭合；本节形式判据不冒充 $F$ 的具体构造，不推出相变或统一桥。

**审计接口 DF8.4t（波方案 §3.44–§3.45：五步链闭合审计与相变条件边界 W269–W273）** 逐项审计①差异化、②扩大化、③平均化、④危机化、⑤新形式 $F$：在 §3.44 原审计时点，五步均未闭合，审计总判 (W269) 为 $\kappa_i=\text{未闭合}$（$i=1,\ldots,5$）。其后按 [CONFLICT-已澄清] 口径，版本 A 为上述时点快照，版本 B 由 DF8.4u／波方案 §3.46 (W277) 与 DF8.4v／§3.47 (W282) 更新为 $\kappa_{①}$ 在规则域上闭合、②③④未闭合、$\mathrm{C}_{⑤}^\mathrm{input}$ 已实例化而 $\mathrm{C}_{⑤}^\mathrm{traj}$ 未判；两版本均给出 $\mathrm{DD}_5$ 未闭合，当前状态采用版本 B。相变条件表分四行：必要行 (W270) 把 $\mathrm{DD}_5$ 展开为 $\mathrm{C}_{①}\wedge\cdots\wedge\mathrm{C}_{⑤}$，只是槽位展开、不是显式充分条件；条件充分行 (W271) 为 $(\mathrm{D0}\wedge\mathrm{I}_1\wedge\cdots\wedge\mathrm{I}_5)\Rightarrow\mathrm{DD}_5$，其中 $\mathrm{I}_i$ 要求规则层判据已实例化，当前未发生；否定／未判定边界 (W272) 明确 $\neg\mathrm{I}_i\not\Rightarrow\neg\mathrm{C}_i$，故“未闭合”不等于“已否证”，也不能推出相变不可能；条件性判据框架 (W273) 不升级为无条件相变定理。当前不得宣布完整五步链已证或具体相变情形，只能如实记录闭合状态与缺口。

**闭合接口 DF8.4u（波方案 §3.46：①差异化在节点弦上的显式闭合 W274–W277）** 按 D0 的节点弦口径取 $X_i=\pi_i=R_i^{H}/D_i$。对事件前后均有定义的节点，逐节点精确有 $\Delta\pi_i=(\Delta R_i-\pi_i^-\Delta D_i)/D_i^+$ (W274)；代入定义 14–23 与规则 1–4 得逐事件差异生产项 (W275)：产出 $(P_i-(1+\pi_i^-)E_i)/D_i^+$、失败与增殖成功分别为 $-(1+\pi_i^-)E_i/D_i^+$ 与 $-(1+\pi_i^-)(E_i+E_j)/D_i^+$、连接成功源节点 $-(1+\pi_i^-)(E_i+E_t)/D_i^+$、连接目标 $E_t/D_t>0$、删点留存节点 $0$。合法连接成功对目标给严格正差异，DF8.10 类路径存在非零差异步，故差异生产项在合法规则域上非恒零 (W276)，$\kappa_{①}$ 更新为闭合 (W277)。此条只闭合 $\mathrm{C}_{①}$ 的定义与非退化，不闭合②–⑤或 $\mathrm{DD}_5$，不推出相变。

**输入接口 DF8.4v（波方案 §3.47：⑤形式实现作为模型输入与最小同空间 $F_0$ W278–W282）** 按《数学完整构造》的分类，具体形式实现 $F$ 与初态、数值参数同属模型输入，不是差异动力学微规则；此前“规则层未产生 $F$”不作为规则缺口，改为选定并核验一个输入实现。取 $h=1,E_r=E_j=1,P_r=4,P_j=3$，在 $(\pi_i,D_i)$ 空间定义同步产出一轮块 $T_F: D_i^+=D_i+E_i,\ \pi_i^+=(D_i\pi_i+P_i-E_i)/(D_i+E_i)$ 与差异读数 $D_F=\operatorname{Var}_{V'}(\pi_i)$ (W278)。令 $c_i=P_i/E_i-1=(3,2)$，则 $\mathcal A_F=\{\pi=(3,2),D_i>0\}$ 在 $T_F$ 下不变，$\delta_i^+=(D_i/(D_i+E_i))\delta_i$ 严格收缩到 $0$，$D_F|_{\mathcal A_F}=1/4>0$ (W279)；相对旧同质对角类 $\mathcal A_0^\mathrm{hom}$ 有新奇性、同坐标嵌入保留旧二节点闭环与通道、$\mathcal A_F$ 上差异源常值正，故满足 (W263)–(W265) (W280)。合法六步前缀（$P_r=4,P_j=3$）给出 $\beta_1:0\to1$、$v_5=1/64\to v_6=0$，再施加 $F_0$ 第一块得 $v=1/36>0$ 并趋 $1/4$ (W281)。更新审计为 $\kappa_{①}$ 闭合、②③④未闭合、$\mathrm{C}_{⑤}^\mathrm{input}$ 已实例化而 $\mathrm{C}_{⑤}^\mathrm{traj}$ 未判 (W282)；不宣布任一路径到达 $F_0$、③先于④或相变已证。

**输入接口 DF8.4w（波方案 §3.48：W281 路径的④窗口与严格顺序障碍 W283–W285）** 在 W281 六步前缀上，步5→步6 是一个满足 (W261) 的单步④条件窗口：$\mathcal E_6=0$ 且 $v_6-v_5=-1/64<0$ (W283)；但步6 末两节点余额 $B=(0,0)$，任一合法产出又使 $B$ 变为 $(2,1)>0$，规则层未证明长期扩大容量耗尽，且 $\tau_3=6$ 与④窗口 $(5,6]$ 终点重合，不构成严格“③先于④” (W284)。要升级为完整 $\mathrm{DD}_5$ 见证，须补长期扩大容量证书与不依赖 $F_0$ 的收缩窗口 (W285)；故 W282 审计保持不变，$\mathrm{DD}_5$ 与相变仍未闭合。

**输入接口 DF8.4x（波方案 §3.49：受限二节点模型类 $\mathscr M_2$ 的五步链闭合见证 W286–W290）** 明确模型类输入限制 $\mathscr M_2$：节点集固定为 $\{r,j\}$、有向边集固定为 $\{r\to j,j\to r\}$、不再出生第三节点或新边，其余规则不变。在 $\mathscr M_2$ 上，步5后同步产出块给出闭式 $D_i(n)=D_i(0)+n$、$\pi_i(n)=c_i+\frac{D_i(0)}{D_i(0)+n}(\pi_i(0)-c_i)$ 且 $v_n\to0$ (W286)，冻结一步新核 $A'_\perp=31/40<1$、$\lambda_2=2>0$、$Q'_\perp=0$ (W287)；容量为空且 $v_6-v_5=-1/64<0$ 使④窗口成立 (W288)；施加 $F_0$ 第一块得 $v_7=1/36\to1/4$ 使 $\mathrm{C}_{⑤}^\mathrm{traj}$ 成立 (W289)。故在 $\mathscr M_2$ 上实例级 $\mathrm{DD}_5^{\mathscr M_2}$ 成立；一般规则域 $\mathrm{DD}_5^\mathrm{all}$ 仍开放 (W290)，不改既有缺口状态。

**方程接口 DF8.4y（波方案 §3.50：一般同步一步的漂移—协方差—方差方程与五步算子链 W291–W297）** 回到未加 $\mathscr M_2$ 限制的一般有限节点同步过程。记步前状态 $\varsigma_n$、联合结果 $\omega^{(n)}\sim P_n(\cdot\mid\varsigma_n)$，得非线性 Markov 母方程 $\varsigma_{n+1}=\Phi_{\omega^{(n)}}(\varsigma_n)$ (W291)。以 $\pi_i=R_i^{H}/D_i$，由 (W10) 逐结果求和得闭式条件漂移 $b_i(\varsigma_n)=\mathbb E[\Delta\pi_i\mid\mathcal F_n]$ (W292)，含产出项、失败/增殖/连接各项与全体源节点指向 $i$ 的目标收入项；由此得增量分解 $\pi_i^{n+1}=\pi_i^n+b_i+\xi_i$、$\mathbb E[\xi_i\mid\mathcal F_n]=0$、条件协方差 $\Xi$ (W293)。固定节点集 $V$ 时总体方差 $v=\frac1N\|P_\perp\pi\|^2$ 满足精确离散平衡 $\mathbb E[\Delta v\mid\mathcal F_n]=\frac2N\langle\pi-\bar\pi,b\rangle+\frac1N\|P_\perp b\|^2+\frac1N\operatorname{tr}(P_\perp\Xi P_\perp)$ (W294)；一步扩大化的方差跳变为 $v_{V'}=\frac{N}{N'}v_V+\frac{\Delta N}{N'}v_\Delta+\frac{N\Delta N}{(N')^2}( \bar\pi_\Delta-\bar\pi_V)^2$ (W295)。在保留 W256–W262 判据不变时，五步链的方程接口写为 $\pi$ 的随机递推、$\varsigma$ 的状态转移算子、W294 方差平衡、$\mathcal E_n=0$ 且窗口累积 $\mathbb E[\Delta v_m]<0$、以及 $\varsigma_\tau\in\mathcal A_F$ 且 $D_F|_{\mathcal A_F}>0$ (W296)。局部线性化给出 $\mathbb E[\Delta v_n\mid\mathcal F_n]=\frac2N z_n^{\mathsf T}A'_\perp z_n+\frac1N\|P_\perp A'_\perp z_n\|^2+\frac1N\operatorname{tr}(P_\perp\Xi P_\perp)+o(\|z_n\|^2)$ (W297)。以上只把完整差异动力学的方程形式展开，不给出一般域 $\mathcal B_\omega$、$A'_\perp$、$\Xi$ 的闭式，不闭合 $C_{②}$–$C_{⑤}$，不推出 $\mathrm{DD}_5^\mathrm{all}$ 或相变；不修改 W282/W285 审计与任何既有缺口。

**方程接口 DF8.4z（波方案 §3.51：含出生／R1 删点的方差递推与 W20 全局算子 W298–W304）** 对删点集 $D\subsetneq V$（$d=|D|$）给出总体方差精确恒等式 $v_{V\setminus D}=\frac{N}{N-d}v_V-\frac{d}{N-d}v_D-\frac dN(\bar\pi_R-\bar\pi_D)^2$ (W298)，以及删点后再接入 $b$ 个新节点的复合递推 $v_{V'}=\frac{N-d}{N'}v_{\circ\setminus D}+\frac b{N'}v_B+\frac{(N-d)b}{(N')^2}(\bar\pi_B-\bar\pi_R)^2$ (W299)。由 (W298) 得 $v_{V^-}\le\frac{N}{N-d}v_V$，但系数大于 $1$，删点后绝对方差可升可降；出生项非负但与稀释竞争，净符号不预定 (W300)。进一步把一般同步步按互斥优先级分解为次随机转移核 $\mathsf T_n=\mathcal Q_n+\mathcal R_n+\mathcal B_n+\mathcal D_n$ (W301)；以仅中性步的核乘积定义 $S_n$，给出首次入环／出生／删点质量 $p_R,p_B,p_D$ 的路径和、质量恒等式 $S_{m-1}=S_m+p_R+p_B+p_D$ 及“先出生后入环”联合质量 $p_{B\to R}$ (W302)；在冻结胞腔上给更新方程 $h_\star=\star+\mathcal Qh_\star$ 及 Neumann 解 $h_\star=\sum_k\mathcal Q^k\star$、截断等待期望 $\mathbb E[\tau_\mathrm{mark}\wedge L]=\sum_{n=0}^{L-1}(\mathcal Q^n\mathbf1)$ (W303)。这把 W20 的出生时刻、等待、删点吸收与跨胞腔边界统一为同一算子式，但核的具体规则值和可求和界未给，故 W20 的规则值／闭式分布、$C_{②}$ 与完整新核动力学生成仍未闭合 (W304)；不修改既有缺口与审计。

**充分条件接口 DF8.4aa（波方案 §3.52：平均化与危机化窗口的界 W305–W308）** 在固定 $V$、局部域 $\mathcal D$ 上若存在 $\gamma,L,\sigma^2$ 使 $\langle z,b\rangle\le-\gamma\|z\|^2$、$\|P_\perp b\|^2\le L^2\|z\|^2$、$\operatorname{tr}(P_\perp\Xi P_\perp)\le\sigma^2$，则 (W294) 给出 $\mathbb E[\Delta v_n\mid\mathcal F_n]\le-\frac{\kappa}{N}v_n+\frac{\sigma^2}{N}$，$\kappa:=2\gamma-L^2$ (W305)。当 $0<\kappa\le N$ 时 $\mathbb E[v_n]\le(1-\kappa/N)^nv_0+\frac{\sigma^2}{\kappa}[1-(1-\kappa/N)^n]$，于是 $\sigma^2=0$ 时平均化成立，$\sigma^2>0$ 时有残差底 $\sigma^2/\kappa$。局部线性化 $b\approx A'_\perp z$ 下取 $\alpha=-\max\operatorname{eig}((A'_\perp+(A'_\perp)^{\mathsf T})/2)$、$\ell=\|A'_\perp\|_2$，得充分条件 $\alpha>\ell^2/2$ (W306)，它与 $\rho(A'_\perp)<1$ 不同轴。对窗口求和得 $\mathbb E[v_{n+L}-v_n]\le-\frac{\kappa}{N}\sum\mathbb E[v_m]+\frac{L\sigma^2}{N}$，故在 $\mathcal E_m=0$ 且 $\sum\mathbb E[v_m]>L\sigma^2/\kappa$ 时窗口方差下降 (W307)。这些均为充分条件，$\gamma,L,\sigma^2$ 仍须由具体规则核给定，不闭合③／④、不证明③先于④或 $\mathrm{DD}_5$ (W308)。

**首达时间界 DF8.4ab（波方案 §3.53：W309–W313）** 在 (W305) 下记 $c=\sigma^2/\kappa$、$r=1-\kappa/N$，迭代得 $\mathbb E[v_n]\le c+r^n(v_0-c)$；对首达 $\tau_\varepsilon=\inf\{n:v_n\le c+\varepsilon\}$，在 $\{n<\tau_\varepsilon\}$ 上 $v_n-c>\varepsilon$，停时求和给 $\mathbb E[\tau_\varepsilon]\le Nv_0/(\kappa\varepsilon)$ (W309)。$\sigma^2=0$ 时 $v_n$ 为非负超鞅，Doob 最大不等式给 $\Pr(\sup_{m\ge0}v_m\ge\lambda)\le v_0/\lambda$ (W310)。(W307) 窗口的必要条件 $\sum\mathbb E[v_m]>Lc$ 说明窗口内至少一步高于残差底；若自 $\tau_0$ 起轨道陷于 $\{v\le c\}$，则不存在满足 (W307) 前提的④窗口 (W311–W312)。这些只给局部停留时间估计与④窗口必要条件，不保证轨道留在域内或首达后停留，不闭合③／④或相变 (W313)。

**全通道一步方程与停时累计 DF8.4ac（波方案 §3.54：W314–W317）** 记保集事件 $K=\{V'=V\}$ 的未归一化矩 $\beta_K=\mathbb E[\mathbf1_K\Delta\pi\mid\mathcal F_n]$、$M_K=\mathbb E[\mathbf1_K\Delta\pi\Delta\pi^{\mathsf T}\mid\mathcal F_n]$，由 $v'-v=\frac2N\langle z,\Delta\pi\rangle+\frac1N\|P_\perp\Delta\pi\|^2$ 得
$$
\mathbb E[v_{n+1}-v_n\mid\mathcal F_n]
=\frac2N\langle z,\beta_K\rangle+\frac1N\operatorname{tr}(P_\perp M_KP_\perp)
+\mathbb E[\mathbf1_\Delta(v_{n+1}-v_n)\mid\mathcal F_n]
\tag{W314b}
$$
对任意变节点集一步成立。变集通道用可加量 $Q=\sum\pi_i^2$、$S_1=\sum\pi_i$、$N$ 的加法账目 (W315) 表示，$v=Q/N-(S_1/N)^2$；随机分母不能拆开取期望。对任意停时 $\tau$ 将 (W314b) 求和得累计方差恒等式 (W316)，取 $\tau=\tau_F$ 只给出到达 $F$ 槽位前的方差占用账目，不含 $\tau_F$ 分布或可求和界，不闭合 W20、③④⑤或 $\mathrm{DD}_5$ (W317)。

**标记核有限和与边际矩 DF8.4ad（波方案 §3.55：W318–W321）** 以 W10 联合结果表与优先级指示 $\chi_e$ 把 W301 的四类核写成有限和 (W318)；定义单点出生率 $\alpha_i=q_{i,\text{增}}\sum_{f\in\mathcal K_i(B_i)}\rho_i(f)$ 与连接成功率 $\beta_i=q_{i,\text{连}}\sum_{t\in\mathcal E_i^\circ}\mu_{i\to t}$，得出生数、连接数期望 (W319c) 与含协方差交叉项的精确方差 (W319d)。节点数与边数的一步期望增量为 $\mathbb E[N_{n+1}-N_n\mid\varsigma]=\sum_i\alpha_i-\sum_i\Pr(R_i^\mathrm{after}<E_i\mid\varsigma)$ 与 $\mathbb E[|A_{n+1}|-|A_n|\mid\varsigma]=\sum_i\beta_i-\mathbb E[E_\mathrm{rem}(D_n)\mid\varsigma]$ (W320)。这些量仍依赖状态与联合结果，不是闭式分布或新核块，不闭合 W20、②–⑤或相变 (W321)。

**生成时刻与入环等待 DF8.4ae（波方案 §3.56：W322–W326）** 定义首次标记时间生成函数 $G_e(z)=\sum_{n\ge1}z^np_e(n)$；冻结核下 $G_e(z)=z\nu_0(I-z\mathcal Q)^{-1}\mathcal E\mathbf1$，时变核保留乘积级数并有余项界 $|R_{e,N}(z)|\le |z|^{N+1}/(1-|z|)$ (W322)。先出生后首次入环的两阶段生成函数为 $G_{B\to R}(z)=\sum_{n\ge1}\sum_{m\ge n+1}z^m\,d\mu_n^B\widetilde{\mathcal Q}_n\cdots\widetilde{\mathcal Q}_{m-2}\widetilde{\mathcal R}_{m-1}\mathbf1$ (W323b–c)，冻结核下可因子化为 $[z\nu_0(I-z\mathcal Q)^{-1}\mathcal B][z(I-z\widetilde{\mathcal Q})^{-1}\widetilde{\mathcal R}\mathbf1]$ (W323)。出生时刻条件测度 $d\nu_n^B=d\mu_n^B/p_B(n)$ 给出新核块的分布级更新 $\mathbb E[\widehat{\mathcal K}_{C'}(z)\mid\tau_B=n]=\int\widehat{\mathcal K}_{C'}(z;\varsigma)d\nu_n^B$ (W324)。截断等待尾和与 $\|\mathcal Q\|<1$ 下的有限期望界如 (W325)；以上均为 W301–W303、W193–W200 的重写，不闭合 W20、②–⑤或相变 (W326)。

**局部块三角性与秩一反馈消去 DF8.4af（波方案 §3.57：W327–W330）** 新节点局部块 $d=\begin{pmatrix}1&-\alpha_\star^{\mathsf T}\\0&J_\star^{qq}\end{pmatrix}$ 为块上三角，故 $(zI_3-d)^{-1}$ 左下块为零，$\gamma_{31}\equiv0$、$c_\Sigma\equiv0$ (W327)。于是 (W196) 化为 $\widehat{\mathcal K}_{C'}=\widehat{\mathcal K}_C$；结合旧块漂移，新核由 $\widehat{\mathcal K}_0+\Delta A+(\Delta B+B_0R_0\Delta D)RC_0+(B_0+\Delta B)R\Delta C$ 给出，即②在第一阶层只通过旧块参数漂移改变边界核 (W328)。特征因子化为 $\det\Sigma=\det(zI_3-d)=(z-1)\det(zI_2-J_\star^{qq})$ (W329)。旧块增量 $\delta P,\delta\mathcal C,\delta\mathcal E,\delta J^{qq},\delta\eta$ 的出生时刻取值仍缺，不闭合 W20、②–⑤或相变 (W330)。

**目标重分配诱导旧块增量 DF8.4ag（波方案 §3.58：W331–W334）** 对源 $j$ 加入新目标 $\star$，记 $\alpha_j=\mu_{j\to\star}^+$、$\Delta_{j\to i}=\mu_{j\to i}^+-\mu_{j\to i}^-$，则 $\sum_{i\in C_j^-}\Delta_{j\to i}=-\alpha_j$；在目标 $i$ 维持能不变时 $\delta\eta_{j\to i}=E_i\Delta_{j\to i}$ 且 $\Delta\mathcal E_i=\sum_t\Delta_{i\to t}E_t+\alpha_iE_\star$ (W331)。对非父节点旧块，$\delta P_i=\delta\mathcal C_i=0$，$\Delta M_\mathrm{old}$ 的非零块元为对角 $B$-$q_\text{连}$ 列的 $-\Delta\mathcal E_i$、非对角 $E_i\Delta_{j\to i}$ 及 $q$-$q$ 块的 $\delta J_i^{qq}$ (W332)。代入 (W328) 得目标重分配驱动的旧块核更新 (W333)。$\alpha,\Delta$ 仍依赖具体允许的 $\mu$，父节点与同一步事件的 $\delta P,\delta\mathcal C,\delta J^{qq}$ 仍须联合结果，不闭合 W20、②–⑤或相变 (W334)。

**目标重分布诱导的 $\delta J_i^{qq}$ 变分恒等式 DF8.4ah（波方案 §3.59：W335–W338）** 由 (W177) 对目标概率表取精确差分，有 $\delta J_i^{qq}=(1-\lambda)\sum_{\omega\in\Omega_i^+}[p_\omega^+J_\omega^++\mathbf y_\omega^+(\nabla_qp_\omega^+)^{\mathsf T}-p_\omega^-J_\omega^--\mathbf y_\omega^-(\nabla_qp_\omega^-)^{\mathsf T}]$ (W335b)，在 $\delta J_\omega=\delta\mathbf y_\omega=0$ 时化为 $\delta J_i^{qq}=(1-\lambda)\sum_\omega[\delta p_\omega J_\omega+\mathbf y_\omega(\nabla_q\delta p_\omega)^{\mathsf T}]$ (W335)。简单增广 $C_i^+=C_i^-\cup\{\star\}$ 下 $\delta p_t=q_{i,\text{连}}\Delta_{i\to t}$、$\delta p_\mathrm{fail}=0$，故 $\delta J_i^{qq}=(1-\lambda)[\sum_{t\in C_i^-}\Delta_{i\to t}(q_{i,\text{连}}J_t+\mathbf y_te_2^{\mathsf T})+\alpha_i(q_{i,\text{连}}J_\star+\mathbf y_\star e_2^{\mathsf T})]$ (W336)；相对权重保持约定下化为 $\alpha_i$ 的加权差 (W336b)，但该式不是主模型普遍律。代回 (W333) 得包含目标重分布驱动的旧块核更新路径 (W337)，仍不闭合 W20、②–⑤、$\mathrm{DD}_5$ 或相变 (W338)。

**父节点阈值增量 $\delta\mathcal C_i$ 与旧块收束 DF8.4ai（波方案 §3.60：W339–W342）** 由 $K_i(B_i)=\lfloor(B_i)_+/h\rfloor$ 与 $c_{ik}=\rho_i(F_i+k)hk$ 得 $\delta\mathcal C_i=\sum_{k=1}^{\max(K_i^+,K_i^-)}(\mathbf1_{\{k\le K_i^+\}}-\mathbf1_{\{k\le K_i^-\}})c_{ik}$ (W339)；规则层旧节点 $\delta P_i=0$，同步步余额满足 $B_i^+=B_i^--E_i+P_iI_i^\mathrm{prod}-hK_{i,\mathrm{dev}}I_i^\mathrm{bud}-\sum_tE_tI_{i\to t}^\mathrm{succ}+E_i\sum_{j\ne i}I_{j\to i}^\mathrm{succ}$ (W340)。代入 $\delta\mathcal E_i,\delta\eta,\delta J_i^{qq}$ 后，旧块增量全部块元由 $(K_i^\pm,(\alpha_i,\Delta_{i\to t}),J_t,\mathbf y_t)$ 显式表出 (W341)；$K_i^\pm$ 的联合分布与同一步多节点相关仍未给出，不闭合 W20、②–⑤或相变 (W342)。

**新节点耦合向量与局部块显式组装 DF8.4aj（波方案 §3.61：W343–W346）** 边界耦合为 $(\mathbf r_\partial)_i=E_i\tilde\mu_{\star\to i}$、$(\mathbf r_H)_t=E_t\tilde\mu_{\star\to t}$、$(\mathbf s_\partial)_j=E_\star\tilde\mu_{j\to\star}$、$(\mathbf s_H)_t=E_\star\tilde\mu_{t\to\star}$ (W343)，新节点局部块 $d$ 的首行由 $P_\star+\mathcal C_\star(B_\star)$、$P_\star+\mathcal E_\star(B_\star,\mu_\star)$ 给出，$q$-$q$ 块为 $J_\star^{qq}$，出生首步 $B_\star=0$ 时退化为 $d_\star^0=\begin{pmatrix}1&-P_\star&-P_\star\\0&J_{\star,11}^{qq}&J_{\star,12}^{qq}\\0&J_{\star,21}^{qq}&J_{\star,22}^{qq}\end{pmatrix}$ (W344)。结合旧块 (W341) 与边界 (W343) 得完整扩张 Jacobian 分块 $M_{C'}^\mathrm{syn}=\begin{pmatrix}A_0+\Delta A&B_0+\Delta B&b\\C_0+\Delta C&D_0+\Delta D&e\\c&f&d\end{pmatrix}$ (W345a)，核更新在一阶层由 (W327) 化为 $\widehat{\mathcal K}_0+\Delta A+(\Delta B+B_0R_0\Delta D)RC_0+(B_0+\Delta B)R\Delta C$ (W345b)；仍条件于冻结快照与给定 $B_\star,\mu$，不闭合 W20、②–⑤或相变 (W346)。

### 8.5 节点弦阶段证明：$C_1$ 的偏差/平均扇区与②扩大化环节的注入模块

本节只使用《数学完整构造》定义 29、§7.4 定理 3、命题 9、DF1.2–DF1.4 与 DF8.1–DF8.3，不引入新规则、数值参数或外置差异源。按 §3.0.1–§3.0.2，先固定闭环 Schur 补的一般核并保留参数，再按根型分型；随后按 §8.4 的合并口径，把前置平均趋势判据与平均量下降判据统一为无扩大化闭环阶段判据 $C_1$。DF8.5 给出其偏差扇区在零和偏差子核与链 P 连续条件模型上的条件定理；DF8.7 给出其平均模扇区在无删点窗口上的精确判据，DF8.9 给出饱和充分条件与不可无条件化的合法反例；DF8.8 给出节点弦上的统一表述。DF8.6 给出定义 29 口径下②扩大化环节的两阶段方差精确跳变与环条件必要条件；DF8.10 给出已入环扩大化并记录效果大小的显式合法路径。以上各条在主模型上的完整闭合边界见本节末表。

#### 8.5.1 $C_1$ 偏差扇区（前置平均趋势）：链 P 冻结权重段的偏差子核（DF8.5）

本小节只在零和偏差子核中证明偏差扇区；全状态双通道核及平均通道参数条件见 §3.0.1–§3.0.2，平均模的离散判据见 DF8.7—DF8.9。DF8.5 中加权平均守恒是上面偏差方程零和投影的代数结果，不能当作任意未相变闭环的全状态核性质。

**定理 DF8.5（链 P 冻结权重段的前置平均趋势判据，条件定理）** 设节点弦处于链 P 连续时间平均化条件模型（《数学完整构造》§7.4 定理 3）：在时间区间 $I$ 上参与集 $V^\circ$ 固定，$n=\lvert V^\circ\rvert\ge2$，$D_i>0$ 均为常数，且

$$
\dot\pi_i(t)
=-\lambda_\mathrm{avg}\int_0^t\mathcal K(t-t')\bigl(\pi_i(t')-\bar\pi(t')\bigr)\,dt',
\qquad
\bar\pi=\frac{\sum_{i\in V^\circ}D_i\pi_i}{\sum_{i\in V^\circ}D_i},
$$

其中 $\lambda_\mathrm{avg}>0$，核取归一化多指数核

$$
\mathcal K(t)=\sum_{a=1}^{M}\frac{w_a}{\tau_a}e^{-t/\tau_a},
\qquad
\tau_a>0,\quad w_a\ge0,\quad \sum_{a=1}^{M}w_a=1,
$$

并设有至少一个 $w_a>0$（零权项不改变核，可只保留有效项）。记

$$
D(s)=\prod_{a=1}^{M}(1+s\tau_a),
\qquad
N(s)=\sum_{a=1}^{M}w_a\prod_{b\ne a}(1+s\tau_b),
\qquad
P(s)=sD(s)+\lambda_\mathrm{avg}N(s).
$$

则：

1. 多项式 $P(s)$ 的 $M+1$ 个根 $r_1,\dots,r_{M+1}$ 全部满足 $\operatorname{Re}r_k<0$，故

$$
\gamma_\mathrm{avg}:=-\max_{1\le k\le M+1}\operatorname{Re}r_k>0 .
$$

2. 对任意 $0<\varepsilon<\gamma_\mathrm{avg}$，存在常数 $C_\varepsilon>0$，使对一切 $t\in I$ 有

$$
\lVert\pi(t)-\bar\pi\mathbf 1_n\rVert_2
\le C_\varepsilon e^{-(\gamma_\mathrm{avg}-\varepsilon)t}
\lVert\pi(0)-\bar\pi\mathbf 1_n\rVert_2,
$$

$$
\operatorname{Var}_{V^\circ}(\pi(t))
\le C_\varepsilon^2 e^{-2(\gamma_\mathrm{avg}-\varepsilon)t}
\operatorname{Var}_{V^\circ}(\pi(0)).
$$

因此振幅包络率不大于 $-\gamma_\mathrm{avg}$，方差包络率不大于 $-2\gamma_\mathrm{avg}$；在该条件模型上 $C_1$ 的偏差扇区成立。

**证明**。由定义 $\sum_{i\in V^\circ}D_i(\pi_i-\bar\pi)=0$，且 $D_i$ 为常数，故

$$
\sum_{i\in V^\circ}D_i\dot\pi_i(t)
=-\lambda_\mathrm{avg}\int_0^t\mathcal K(t-t')
\sum_{i\in V^\circ}D_i\bigl(\pi_i(t')-\bar\pi(t')\bigr)\,dt'=0,
$$

从而 $\bar\pi(t)=\bar\pi(0)=:\bar\pi_0$ 为常数，且 $\sum_iD_i\pi_i$ 守恒。令 $u_i(t):=\pi_i(t)-\bar\pi_0$，则每个分量满足同一标量 Volterra 方程

$$
\dot u_i(t)=-\lambda_\mathrm{avg}\int_0^t\mathcal K(t-t')u_i(t')\,dt'.
$$

拉普拉斯变换给出

$$
\widehat u_i(s)=\frac{u_i(0)}{s+\lambda_\mathrm{avg}\widehat{\mathcal K}(s)}
=\frac{u_i(0)D(s)}{P(s)},
\qquad
\widehat{\mathcal K}(s)=\frac{N(s)}{D(s)}.
$$

下面证明 $P(s)$ 的根全部位于开左半平面。$D(s)$ 的根为 $-1/\tau_a<0$；对任意 $\operatorname{Re}s\ge0$，分母 $1+s\tau_a\ne0$，且

$$
\operatorname{Re}\Bigl(s+\lambda_\mathrm{avg}\widehat{\mathcal K}(s)\Bigr)
=\operatorname{Re}s+\lambda_\mathrm{avg}\sum_{a=1}^{M}
\frac{w_a(1+\tau_a\operatorname{Re}s)}{\lvert1+s\tau_a\rvert^2}>0,
$$

故 $s+\lambda_\mathrm{avg}\widehat{\mathcal K}(s)\ne0$，即 $P(s)=D(s)\bigl(s+\lambda_\mathrm{avg}\widehat{\mathcal K}(s)\bigr)$ 在闭右半平面没有根。于是全部根 $r_k$ 满足 $\operatorname{Re}r_k<0$，$\gamma_\mathrm{avg}>0$。

对 $\widehat u_i(s)=u_i(0)D(s)/P(s)$ 作部分分式展开，其逆变换是有限个 $t^\ell e^{r_k t}$ 的线性组合（$\ell$ 不超过根的重数减一）。因全部 $\operatorname{Re}r_k\le-\gamma_\mathrm{avg}$，对任意 $\varepsilon>0$ 可将多项式因子吸收进指数 $e^{\varepsilon t}$，得到

$$
\lvert u_i(t)\rvert\le C_\varepsilon e^{-(\gamma_\mathrm{avg}-\varepsilon)t}\lvert u_i(0)\rvert .
$$

有限个分量取最大常数即得向量二范数界；再代入 $\operatorname{Var}_{V^\circ}(\pi)=\frac1n\sum_i u_i^2$ 即得方差界。$\square$

**不能推出什么**：

- 主模型非删点事件满足 $\Delta D_i>0$，且 $V^\circ$ 可进出（DF1.2、DF1.3'），故 DF8.5 不证明带变权重与成员集进出的完整离散模型满足 $C_1$ 的偏差扇区；
- 上述估计是包络界，不推出逐点 $g_X(t)<0$ 或方差单调下降；
- 不识别 $\lambda_\mathrm{avg},w_a,\tau_a$ 与主模型离散规则的对应（缺口 14、31，状态不变）；
- 不推出链 W 共同水平 $w_\mathrm{level}$ 的下降或收敛；
- 本定理的平均模守恒是上面偏差方程零和投影的代数结果，只描述偏差子核，不能当作完整未相变系统的全状态核，也不推出平均模负漂移（全状态核见 §3.0.1，平均模另见 DF8.7—DF8.9）。

#### 8.5.2 ②扩大化环节的净差异注入模块与环条件（DF8.6）

**定理 DF8.6（增殖—首次产出的两阶段方差精确跳变，定义 29 口径）** 设第 $n$ 步前 $V^\circ=\{1,\dots,n\}$ 有 $n\ge2$ 个节点，$D_k>0$，利润率 $x_k=R_k/D_k$，记 $D=\sum_{k=1}^nD_k$、$U=\sum_{k=1}^n x_k$，按定义 29 取

$$
m:=\bar\pi=\frac1D\sum_{k=1}^nD_kx_k,
\qquad
V:=\frac1n\sum_{k=1}^n(x_k-m)^2.
$$

第 $n$ 步源节点 $i\in V^\circ$ 发生成功增殖，新生节点为 $j$，$E_j=hk>0$；记 $e:=E_i+E_j$。则源节点

$$
D_i^+=D_i+e,\qquad R_i^+=R_i^{H}-e,\qquad x_i^+=x_i+\delta,
$$

其中

$$
\delta:=x_i^+-x_i
=-\frac{e(D_i+R_i^{H})}{D_i(D_i+e)}<0 .
$$

令 $D':=D+e$、$m':=\bar\pi^+$、$h:=m'-m$，则精确成立

$$
m'=\frac{Dm-e}{D+e},
\qquad
h=-\frac{e(1+m)}{D+e}<0,
$$

且第一步（增殖成功）的方差跳变为

$$
\Delta V_1:=V'-V
=\frac1n\left[2\delta(x_i-m)-2h\,(U-nm)+\delta^2-2\delta h+n h^2\right].
$$

第二步（新生节点 $j$ 首次产出并进入 $V^\circ$）中，出生层有 $R_j^{H}=E_j$、$D_j=0$；产出操作给出 $\Delta R_j=P_j-E_j$、$\Delta D_j=E_j$，故

$$
R_j^+=P_j,\qquad D_j^+=E_j,\qquad
y:=\pi_j^+=\frac{P_j}{E_j}.
$$

记

$$
d:=y-m',\qquad p:=\frac{E_jd}{D+e+E_j}=m''-m',\qquad S_b:=U+\delta-nm',
$$

则第二步的方差跳变精确为

$$
\Delta V_2:=V''-V'
=\frac1{n+1}\left[-V'-2pS_b+(n+1)p^2+d^2-2dp\right],
$$

从而两阶段总跳变为

$$
g_X^\mathrm{ep}:=V''-V=\Delta V_1+\Delta V_2 .
$$

式中的均值与方差均按定义 29 的 $D$ 加权均值 $\bar\pi$ 取中心，不使用算术均值替代。

**证明**。第一步后旧的 $n$ 个节点中只有 $i$ 改变，$D$ 与 $R$ 的变化给出 $\delta$ 与 $m'=\frac{Dm-e}{D+e}$；直接化简得 $h=m'-m=-\frac{e(1+m)}{D+e}$。设 $a_k:=x_k-m$、$b_k:=x_k^+-m'$，则 $b_k=a_k+\delta\mathbf 1_{\{k=i\}}-h$。于是

$$
V'-V=\frac1n\sum_{k=1}^n(b_k^2-a_k^2)
=\frac1n\Bigl(2\sum_ka_k(\delta\mathbf 1_{\{k=i\}}-h)+\sum_k(\delta\mathbf 1_{\{k=i\}}-h)^2\Bigr),
$$

代入 $\sum_ka_k=U-nm$ 与 $\sum_ka_k^2=nV$ 即得 $\Delta V_1$。

第二步只新增一个节点，旧节点权值 $D_k^+$ 与利润率 $x_k^+$ 不变。记 $m''=\frac{(D+e)m'+E_jy}{D+e+E_j}$，则 $p=m''-m'=\frac{E_j(y-m')}{D+e+E_j}$。旧节点相对新均值的偏差为 $b_k-p$，新节点偏差为 $d-p$。令 $S_b=\sum_k b_k=U+\delta-nm'$，则

$$
V''-V'
=\frac1{n+1}\Bigl[\sum_{k=1}^n(b_k-p)^2+(d-p)^2-(n+1)V'\Bigr],
$$

展开并利用 $\sum b_k=S_b$、$\sum b_k^2=nV'$ 即得 $\Delta V_2$。$\square$

**入环前提（扩大化的定义，不单列为判据条件）**：由《数学完整构造》命题 9，一次成功增殖只新增节点与前向边，$\Delta\beta_1=0$；只有一次成功连接新增回边，$\Delta\beta_1=1$。上述两阶段（成功增殖＋首次产出）不含成功连接，故 $\beta_1$ 不变，不构成扩大化。因此：

- 任何仅由增殖与产出组成、没有成功连接进入闭环的路径，即使 $g_X^\mathrm{ep}>0$，仍只是树状增殖，不是扩大化；
- 扩大化路径必须至少含一次成功连接以形成新闭环；其后差异增长率与旧核平均化率的比较只刻画效果大小，不构成扩大化的成立条件。

**不能推出什么**：

- 本式只把两步净跳变写精确，不推出其符号为正；符号由 $\delta$、$y$ 及权重漂移共同决定；是否构成扩大化只看是否发生入环扩大化并产生抵抗效果，不以净跳变符号或数值大小为门槛。
- 两阶段仍不含成功连接，按《数学完整构造》命题 9 有 $\Delta\beta_1=0$，不构成扩大化。

#### 8.5.3 $C_1$ 平均模扇区（平均量下降）：链 P 无删点窗口的精确平均量下降判据（DF8.7）

**定理 DF8.7（链 P 无删点窗口上的精确平均量下降判据）** 设第 $1,\dots,L$ 步均为非删点步，且整个窗口内参与集 $V^\circ$ 固定；记第 $k$ 步前、后的平均利润率为 $\bar\pi_{k-1},\bar\pi_k$，第 $k$ 步后的参与集总付出为 $D_k=\sum_{i\in V^\circ}D_i^{(k)}>0$，该步在 $V^\circ$ 上的总余量与总付出增量为 $\Delta R_k,\Delta D_k$。则

$$
\bar\pi_L-\bar\pi_0
=\sum_{k=1}^{L}
\frac{\Delta R_k-\bar\pi_{k-1}\Delta D_k}{D_k}.
$$

因此 $\bar\pi_L<\bar\pi_0$（即平均模扇区在该窗口上成立）当且仅当右端严格小于零；若窗口内每一步的右端项均为严格负，则平均模扇区严格成立。

由 DF1.3，各步右端项的分子为：

- produce：$P_{i_k}-(1+\bar\pi_{k-1})E_{i_k}$；
- pro_fail、con_fail：$-(1+\bar\pi_{k-1})E_{i_k}<0$；
- pro_success：$-(1+\bar\pi_{k-1})(E_{i_k}+E_{j_k})<0$；
- con_success：$-(1+\bar\pi_{k-1})E_{i_k}-\bar\pi_{k-1}E_{t_k}$。

由此得到直接充分条件：若窗口内只含 pro_fail、con_fail、pro_success，则无条件 $\bar\pi_L<\bar\pi_0$；若还含 produce 与 con_success，则只要每个 produce 步满足 $P_{i_k}<(1+\bar\pi_{k-1})E_{i_k}$，且每个 con_success 步满足 $\bar\pi_{k-1}>-\frac{E_{i_k}}{E_{i_k}+E_{t_k}}$（特别地 $\bar\pi_{k-1}\ge0$ 时自动满足），仍有 $\bar\pi_L<\bar\pi_0$。

**证明**。由 $\bar\pi_k=R_k/D_k$（$R_k=\sum_{i\in V^\circ}R_i^{(k)}$）直接相减：

$$
\bar\pi_k-\bar\pi_{k-1}
=\frac{R_k}{D_k}-\frac{R_{k-1}}{D_{k-1}}
=\frac{(R_k-R_{k-1})-\bar\pi_{k-1}(D_k-D_{k-1})}{D_k}
=\frac{\Delta R_k-\bar\pi_{k-1}\Delta D_k}{D_k}.
$$

对 $k=1,\dots,L$ 求和即得窗口恒等式；各事件分子闭式代入 DF1.3 即得符号判据。$\square$

**边界（为什么“扩大失效”本身不自动推出平均模负漂移）**：扩大失效仅给出 $q_{i,\text{增}}\theta_i\to0$；它不禁止源节点执行产出。由 DF1.3，若某 produce 步满足 $P_{i_k}>(1+\bar\pi_{k-1})E_{i_k}$，则该步 $\Delta\bar\pi_k>0$。因此，要把“扩大失效或饱和”推进为平均模负漂移的自动结论，必须额外证明饱和条件（例如窗口内所有产出源均满足净产出率不高于当前平均利润率，或正负事件按上式加权后负项占优）；该饱和条件在当前主模型中尚未由规则推出。链 W 的共同水平 $w_\mathrm{level}$ 不在此窗口定理内。

#### 8.5.4 节点弦 $C_1$ 与②扩大化环节的证明状态总表

| 判据／环节 | 本节已给结果 | 成立条件 | 尚未闭合 |
|:---|:---|:---|:---|
| 一般核与参数分型（§3.0.1–§3.0.2） | 闭环 Schur 补给出参数待定矩阵核与标量核；特征根全在开左半平面；极点区间分型给出简单根 A（全负实根单调节，最慢根正留数）、B（某内部区间三根，最终过零）、C（含共轭复根，振荡或最终为负）三型，并给重根边界与单指数三参数退化 | $S=S^{\mathsf T}\succ0$、互易耦合；参数 $\lambda_\nu,w_{\nu\alpha},\tau_{\nu\alpha}$ 待定 | 平均模单调参数域 $\mathcal M_0$ 的具体节点弦参数识别；$\mathcal M_0$ 外一般只保证渐近收敛；旧核分型不决定扩大化后的新核分型（DF8.4b） |
| $C_1$ 偏差扇区（前置平均趋势） | DF8.5：零和偏差子核特征根全在左半平面，$\gamma_\mathrm{avg}>0$，给出振幅与方差指数包络界；§3.0.1 双通道核给出同一偏差通道形式 | 链 P 连续条件模型，$V^\circ$ 固定且 $D_i$ 为常数；偏差通道对任意正参数成立 | 主模型每步 $\Delta D_i>0$ 与 $V^\circ$ 进出下的离散版本；$\lambda_\mathrm{avg},w_a,\tau_a$ 的规则识别（缺口 14、31） |
| $C_1$ 平均模扇区（平均量下降） | DF8.7：无删点固定 $V^\circ$ 窗口上的精确求和恒等式与逐事件充分条件；DF8.9：饱和条件 S_sat 下严格逐窗负漂移，并给出合法升温反例 | $V^\circ$ 固定；S_sat 要求每个 produce 满足 $P_{i_k}<(1+\bar\pi_{k-1})E_{i_k}$，每个 con_success 满足相应阈值；连续核另见 §3.0.2 的 $\mathcal M_0$ | 从调度核与账目规则推出 S_sat 或长期加权负项占优；仅凭无扩大化不能自动推出（DF8.9 反例） |
| ②扩大化环节（并入定义，不另立判据） | DF8.6：定义 29 口径的增殖—首次产出两阶段方差精确跳变与环条件必要条件；DF8.10：五步合法路径已入环，对旧核平均化率产生抵抗效果并记录效果大小（$g_X^{(5)}=453077/352800>0$ 仅作效果大小记录） | 新节点／新边实际进入既有闭环反馈即并入扩大化；DF8.10 另要求连接目标满足 $E_t\le\min(P_j,\widetilde R_j)$（取 $P_r=10,P_j=3,k=1$） | 效果大小的第一性刻画与 $J_\mathrm{exp}$、$J_\mathrm{topology}$ 的一般分解；入环即产生抵抗效果为定义内容，不依赖这些量 |

**结论口径**：§3.0.1–§3.0.2 先给出参数待定的一般核与根型／参数域分型；DF8.5–DF8.10 在此之后把节点弦 $C_1$ 阶段判据与②扩大化环节推进到：统一阶段判据 $C_1$ 的偏差扇区在零和偏差子核与冻结权重连续条件模型上有严格条件定理，偏差通道对任意正参数指数衰减；平均模扇区的连续核单调性由参数域 $\mathcal M_0$ 判定，离散层有精确窗口判据与饱和条件 $S_\mathrm{sat}$ 下的严格闭合（并证明不能无条件化）；②扩大化环节有定义 29 口径下的两阶段精确跳变，并在显式合法路径上实现入环扩大化。完整离散主模型的 $C_1$ 偏差谱隙识别、$\mathcal M_0$ 与 S_sat 的规则来源、扩大化效果大小的第一性刻画仍待闭合；这些结果只服务阶段判据与②局部实现，不能据此宣称节点弦 $C_1$ 在所有轨迹上无条件成立，更不能据此宣称完整五步差异动力学相变已证。

**相变侧原子化发生学接口（未闭合，不改本节状态）**：节点弦本来就是离散的，离散是其本征底空间，不是原子化产生的结果。原子化是局部关系／连接减少、局部结构简化、节点趋于孤立，仍保留残余局部关系；最极端为节点与任何其他节点均无连接（局部连接图边集为空、度数为零），节点只剩内禀属性，此时若其余属性全同才得到完整 $S_n$ 与占据数描述，一般原子化不能直接假定完整 $S_n$。原子化不是⑤内独立公设，其趋势须由②扩大化达到极限、③平均化占优、④危机化及连接衰退／删边律推出；当前②扩大化的新核动力学生成与 W20 规则值未闭合，故原子化只可列为条件性引理，不能宣布已推出，归临-26。质数化、质数节点量子-声子化与声子占据数读法属相变侧细节链，不替代五步链，也不改变 DF8.4–DF8.10 的既有状态；其生成链与条件性边界见《集合论分析》§8.3。

#### 8.5.5 节点弦上的统一阶段判据（DF8.8）

**定义 DF8.8（节点弦无扩大化闭环阶段判据 $C_1$）** 取节点弦链 P 的 $A=\bar\pi$、$X=\pi_i=R_i^{H}/D_i$ 与偏差 $u_i=\pi_i-\bar\pi$，在统一阶段条件

$$
\mathcal H_\mathrm{stage}^\mathrm{node}:\quad
\text{闭环反馈＋记忆核}\ \wedge\ \text{无扩大化}\ \wedge\ \text{无新差异量注入}
$$

下，将前置平均趋势与平均量下降两扇区合并为同一个阶段判据 $C_1$：

1. **偏差扇区**：闭环偏差生成元满足 DF8.5 的谱隙条件 $\gamma_\mathrm{avg}>0$，偏差包络指数衰减且渐近 $g_X<0$；
2. **平均模扇区**：平均量 $\bar\pi$ 在无删点固定 $V^\circ$ 窗口上满足 DF8.7 的负漂移条件 $\bar\pi_L-\bar\pi_0<0$。

$C_1$ 成立当且仅当上述两个扇区条件在同一阶段条件下同时成立；它是同一闭环过程在偏差模与平均模上的联合判据，不再把前置平均趋势与平均量下降作为两个彼此并列的独立判据。按 §3.0.2，偏差扇区对任意正参数成立；平均模须落在单调参数域 $\mathcal M_0$ 内，或离散层满足 $S_\mathrm{sat}$。DF8.5 的零和偏差子核只给偏差扇区，其平均模守恒是该子核投影的代数结果，不代表完整未相变全状态核；此时平均模守恒时 $C_1$ 因平均模不满足负漂移而不成立。

**结论口径（节点弦）**：节点弦的阶段判定按 D0 成立下的 $C_1$ 进行——$C_1$ 成立只判无扩大化闭环阶段满足阶段判据，不成立则不能判该阶段满足阶段判据（②扩大化环节按定义并入入环反馈效果，不另立判据）；这不是完整差异动力学意义上的相变判定，具体相变情形与相变条件须按①–⑤五步链推出。DF8.5、DF8.7、DF8.9 给出 $C_1$ 两个扇区的条件定理与饱和闭合，DF8.6 给出扩大化环节的精确注入模块，DF8.10 给出入环扩大化的显式合法实现。完整离散主模型上的 $C_1$ 偏差谱隙识别、扩大化效果大小的一般定量刻画、②扩大化后新核的完整动力学生成、④危机化与⑤新形式 $F$ 判据仍待进一步闭合（其中②仅有 DF8.4c／波方案 §3.24 的已知新块条件性块消元更新、DF8.4d／§3.25 的扩张后同步平滑胞腔块识别及秩一反馈接口、DF8.4e／§3.26 的旧块参数漂移和两阶段核更新接口与 DF8.4f／§3.27 的出生首步初始快照和首步入环障碍接口与 DF8.4g／§3.28 的第二事件步余额门槛、连接倾向系数、入环条件概率及入边计数生成函数接口、DF8.4h／§3.29 的目标概率重分配守恒与增量分解接口与 DF8.4i／§3.30 的一般事件步含支付余额递推与首次入环停时接口、DF8.4j／§3.31 的出生全局时刻条件生存分布接口、DF8.4k／§3.32 的余额剩余阈值与删点吸收接口、DF8.4l／§3.33 的跨胞腔线性时间拼接与窗口有效核接口、DF8.4m／§3.34 的目标选择核概率分布族与重分配可行域接口、DF8.4n／§3.35 的首次回边成功、删点吸收与剩余路径联合停时分解接口、DF8.4o／§3.36 的跨胞腔边界注入与修正传播接口、DF8.4p／§3.37 的 $\mathrm{C}_{②}$ 闭合审计、DF8.4q／§3.38–§3.39 的③平均化新核条件判据接口、DF8.4r／§3.40–§3.41 的④危机化条件窗口判据与反例、DF8.4s／§3.42–§3.43 的⑤新形式 $F$ 形式槽位、排除项与规则缺口、DF8.4t／§3.44–§3.45 的五步链闭合审计与相变条件必要／条件充分边界、DF8.4u／§3.46 的节点弦逐节点差异生产项与 $\mathrm{C}_{①}$ 闭合、DF8.4v／§3.47 的最小同空间形式输入 $F_0$ 与输入级审计更新；$\mu$ 本身不要求唯一，后面接口以一般 $\mu$ 为参数；闭式等待时间、删点—图变联合律及完整新核动力学生成仍未完成；$\mathrm{C}_{⑤}^\mathrm{input}$ 已实例化而轨迹到达未判，②③④仍未闭合。入环扩大化本身按定义对旧核平均化率产生抵抗效果，不设数值门槛）。

#### 8.5.6 $C_1$ 平均模扇区的饱和闭合与不可无条件化（DF8.9）

**定理 DF8.9（$C_1$ 平均模扇区的饱和闭合定理）** 设第 $1,\dots,L$ 步均为非删点步，整个窗口内 $V^\circ$ 固定且无新节点进入 $V^\circ$（因而无增殖成功，不含扩大化）；允许事件为 produce、pro_fail、con_fail、con_success。若窗口内满足饱和条件

$$
\text{(S}_\mathrm{sat}\text{)}\qquad
\begin{cases}
\text{每个 produce 步：}P_{i_k}<(1+\bar\pi_{k-1})E_{i_k},\\[2pt]
\text{每个 con\_success 步：}\bar\pi_{k-1}>-\dfrac{E_{i_k}}{E_{i_k}+E_{t_k}},
\end{cases}
$$

则每一步 $\Delta\bar\pi_k<0$，从而对任意 $1\le l\le L$ 有 $\bar\pi_l<\bar\pi_0$，且 $\bar\pi_k$ 严格递减并收敛到某 $\pi_\infty\in[-1,\bar\pi_0)$。因此在该窗口上 $C_1$ 的平均模扇区（DF8.8 第 2 条）成立。

**证明**。由 DF8.7，各事件对 $\Delta\bar\pi_k$ 的分子分别为：produce 为 $P_{i_k}-(1+\bar\pi_{k-1})E_{i_k}<0$；pro_fail 与 con_fail 为 $-(1+\bar\pi_{k-1})E_{i_k}<0$；con_success 为 $-(1+\bar\pi_{k-1})E_{i_k}-\bar\pi_{k-1}E_{t_k}<0$（由 S_sat 第二式）；增殖成功不在窗口内。各项分子严格为负，分母 $D_k>0$，故每步 $\Delta\bar\pi_k<0$，求和得 $\bar\pi_l<\bar\pi_0$。由引理 DF1.1，对每个 $i\in V^\circ$ 有 $1+\pi_i>0$，以正权 $D_i/\sum D_i$ 加权得 $1+\bar\pi_k>0$，即 $\bar\pi_k>-1$。严格递减且有下界 $-1$ 的实数列收敛。$\square$

**不能无条件化（合法反例）**：取 §8.5.7 显式路径第 5 步后的状态：根节点 $r$ 与子节点 $j$ 均在 $V^\circ$，图含回边 $j\to r$ 且 $\beta_1=1$；根节点 $(F_r,E_r,P_r)=(1,1,10)$、$(R_r^{H},D_r)=(9,3)$、$\pi_r=3$，子节点 $(F_j,E_j,P_j)=(1,1,3)$、$(R_j^{H},D_j)=(3,4)$、$\pi_j=3/4$，此时 $D=7$、$\bar\pi=12/7$。下一步只让根节点执行 produce：$\Delta R_r=9$、$\Delta D_r=1$，得 $R_r^{H}=18$、$D_r=4$、$\pi_r=9/2$，而子节点不变；无新节点、无新边、无删点、$V^\circ$ 不变，但

$$
\bar\pi=\frac{18+3}{4+4}=\frac{21}{8}>\frac{12}{7},
\qquad
\Delta\bar\pi=\frac{51}{56}>0.
$$

同时按定义 29，$\operatorname{Var}$ 由 $2025/1568$ 增至 $225/64$。故仅凭“无扩大化＋$V^\circ$ 固定＋无删点”不能推出平均模负漂移，也不能推出偏差自动收窄；必须叠加 S_sat（或 DF8.7 的加权负项占优）及闭环核条件。S_sat 是充分条件而非必要条件（不同事件的正负项可在窗口内相消），其精确充要条件即 DF8.7 的窗口求和为负。

#### 8.5.7 入环扩大化的显式可实现性（DF8.10）

**定理 DF8.10（入环扩大化的显式节点弦路径）** 在 H1–H4、R1 与规则 1–4 下，取 $h=1$、初始单根 $F_r=1$、$E_r=1$、$R_r^\mathrm{in}=1$，并取可容许谱值 $P_r=10$（$n_r=10$）、新生节点 $j$ 的 $k=1$ 与 $P_j=3$（$n_j=3$）。按下列事件序列（每步选中对应节点）：

| 步 | 事件 | 根节点 $r$：$(R,D,\pi)$ | 子节点 $j$：$(R,D,\pi)$ | $\beta_1$ | $\bar\pi$ | $\operatorname{Var}_{V^\circ}(\pi)$ |
|:---:|:---|:---|:---|:---:|:---:|:---:|
| 1 | $r$ produce | $(10,1,10)$ | — | $0$ | $10$ | $0$ |
| 2 | $r$ pro_success（$k=1$） | $(8,3,8/3)$ | $(1,0,\text{—})$ | $0$ | $8/3$ | $0$ |
| 3 | $j$ produce | $(8,3,8/3)$ | $(3,1,3)$ | $0$ | $11/4$ | $5/144$ |
| 4 | $j$ produce | $(8,3,8/3)$ | $(5,2,5/2)$ | $0$ | $13/5$ | $13/1800$ |
| 5 | $j$ con_success（$t=r$） | $(9,3,3)$ | $(3,4,3/4)$ | $1$ | $12/7$ | $2025/1568$ |

则第 5 步同时满足：

1. **合法性**：第 2 步前 $\widetilde R_r=10-1=9$，$K_r=9\ge k=1$，故成功增殖合法；第 5 步前 $\widetilde R_j=5-1=4$，且 $E_r=1\le\min(P_j,\widetilde R_j)=\min(3,4)=3$，故回边 $j\to r$ 成功；全程 $\widetilde R_i\ge0$ 且非删点。该事件序列的每一步概率严格为正（$q_r^{(0)}=(1/3,1/3,1/3)$，在 $\varepsilon\in(0,1)$、$\lambda\in[0,1)$ 下倾向始终在内点；$k=1$、$P_r=10$、$P_j=3$ 在谱分布支撑内取正概率）。
2. **入环（扩大化的定义前提）**：由命题 9，第 5 步成功连接新增一条回边，$\beta_1$ 由 $0$ 变为 $1$。把有向边按对称部分计入二节点图拉普拉斯，连接前为 $\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$（$\lambda_2=2$），连接后两节点间边权由 $1$ 增至 $2$，为 $\begin{pmatrix}2&-2\\-2&2\end{pmatrix}$（$\lambda_2=4$），故 $L'$ 在零和子空间上的限制严格改变。
3. **效果大小的记录（非扩大化成立门槛）**：由 DF8.6 或定义 29 直接代入，

$$
\operatorname{Var}^{(5)}-\operatorname{Var}^{(4)}
=\frac{2025}{1568}-\frac{13}{1800}
=\frac{453077}{352800}>0 .
$$

第 5 步成功连接使新边入环，扩大化实际发生，按定义对旧核平均化率产生抵抗效果。作为效果大小的记录：第 5 步方差增量为 $453077/352800>0$，按 $h=1$ 有 $g_X^\mathrm{after}=453077/352800$，属于额外维度，不作为扩大化或抵抗效果的成立门槛。

故该合法正概率路径已入环并构成节点弦上的扩大化环节实现。本定理只证明该类路径存在；效果大小的一般 $J_\mathrm{exp}$、$J_\mathrm{topology}$ 分解仍待推。

---

## 9 外部文献对照、缺口状态声明、核验结果总表与待拍板清单

### 9.1 外部文献对照表（只作对照，不作 CQM 第一性依据）

按项目规则“先调研，再推演；外部文献结论与 CQM 构造假设分栏标注，不得把外部结论当作 CQM 已证内容；检索到的外部观点若 CQM 未涉及，只作对照，不引入理论”，下表汇总本轮研究中检索与比对过的外部文献。每篇只提取与本文定理结构可对照的观点；CQM 内部推导不引用外部文献的未证假设。

| 主题 | 外部出处（URL／DOI，逐字保留来源） | 外部文献核心结论（外部文献层） | 与本文 CQM 推导的对照关系（不作 CQM 第一性依据） |
|:---|:---|:---|:---|
| 等角紧框架（ETF）与正单纯形／群轨道 ETF | `https://arxiv.org/html/1903.09177v1`、`https://arxiv.org/html/1901.10612v2` | 满足特定内积余弦条件的向量集构成紧框架（含单纯形 ETF 与群轨道 ETF 的构造条件） | 本文 DF4.1/DF5.1 的等边 Gram 条件（对角 $4$、非对角 $-1$，余弦 $-1/4$）在结构上对应 5 向量正单纯形框架；本文完全由 $K_5$ 图拉普拉斯自证，不借用外部存在性定理 |
| 紧框架势与框架完成 | `https://arxiv.org/html/0801.3813v1`、`https://arxiv.org/html/1302.3859v1` | 框架势极小化与给定谱/向量条件完成紧框架的变分判据 | 只作“内积 Gram 矩阵偏离目标形状的变分度量”之方法对照；本文 $\chi_{A_4}$ 用重心 Gram 对 $5I_5-J_5$ 的相对 Frobenius 距离自证，未引入外部框架势泛函 |
| 群场论（GFT）能动张量与涌现度规 | `https://arxiv.org/html/2312.10016v1/` | 在群场论凝聚态／宇宙学框架下从微观场量关联函数导出有效能动张量与涌现度规的关系 | 外部对照：与本文 DF6“能动张量原型包含均值相干项与二阶矩涨落项”在“能动量来自二阶矩/关联函数”上结构呼应；外部理论的作用量、群变量与场方程**不引入** CQM |
| 4-simplex 胶合与单纯形量子几何、张量群场论（TGFT） | `https://arxiv.org/html/2412.14622v1/`、`https://arxiv.org/html/2210.03149v1`、`https://arxiv.org/html/2112.02585v1` | 研究正四单纯形（4-simplex）通过共享四面体胶合生成 4 维复形几何及曲率/自由度 | 外部对照：与发生学第 473 行“增殖的几何单位是一个完整正四单纯形”在“以完整 4-simplex 为基本单元而非单顶点拼接”上形成外部呼应；胶合振幅与自旋泡沫变量不引入 CQM，第 473 行定量形式仍标“未给” |
| Jacobson 时空热力学与纠缠平衡 | `https://arxiv.org/pdf/1401.5262`、`https://arxiv.org/html/1612.04374v1` | 时空引力场方程可理解为热力学状态方程／熵与面积（纠缠熵）平衡的推导关系 | 只作“几何/度规结构与温度、熵产生之间热力学联系”的外部视角对照；Jacobson 局域平衡假设、Clausius 关系不充当 CQM 第一性依据，CQM 第 474 行把温度定义为平均化构造读法，两者机制不同 |
| 非平衡有效温度（多时间尺度自由度有效温度可不统一） | `https://arxiv.org/html/1104.4901v1` | 非平衡系统中不同自由度或不同时间尺度的有效温度可以不相等，非平衡稳态不服从单一全局热力学温度 | 与本文 D 组模型结果（浴强度非对称 $(\sigma_{b1}^2,\sigma_{b2}^2)=(0.4,0.9)$ 时两正交方向稳态残余方差不相等、各自保留非平衡残余差）在**定性图像**上相互印证；本文该结论是 Lyapunov 方程自推的精确代数解，不依赖外部非平衡统计公式 |
| 随机热力学摩擦度规、4D Lorentzian Regge 计算 | `https://arxiv.org/html/2512.24540v4`、`https://arxiv.org/html/2407.13601` | 随机热力学中的摩擦张量与度量几何结构研究；4 维洛伦兹 Regge 离散几何的数值与结构进展 | 只作外部交叉对照登记；不引入其摩擦度规定义或 Regge 积分测度到 CQM 链 W／链 X 中 |
| Mori–Zwanzig／广义朗之万方程（GLE）与正实反馈、共识稳定 | GLE 综述 `https://arxiv.org/html/2312.10134v2/`、`https://arxiv.org/pdf/2201.02457`；Olfati-Saber & Murray（图共识与延迟平均化，DOI `10.1109/TAC.2004.834113`）；Zames（输入到状态/小增益与正实反馈，DOI `10.1109/TAC.1966.1098316`） | 投影消去内部快变量产生非马尔可夫记忆核与噪声，二者受涨落耗散关系约束；正实反馈保证闭环耗散稳定；图拉普拉斯决定共识网络谱（注：Olfati-Saber & Murray 与 Zames 两篇的经典 DOI 亦见于 TRAE 分享文档的参考文献转引列表，本文同时核对登记于此。） | 本文 §2 对“成环即平均化”的否定（两个分离三角形 $\beta_1=2$ 而 $\lambda_2=0$、反对称流不收敛到均值）与图共识理论中“连通性 $\lambda_2(L)>0$ 才保证共识”的外部结论在**数学结构上相容**，但本文证明全部由 $L(w)$ 谱自推；本文 DF3.1 正实核由 Volterra 消去直接给出 Hermite 正实矩阵证明 |
| 完全单调核 Volterra 方程稳定性、时变图共识谱隙 | `https://arxiv.org/abs/2606.23558`、`https://arxiv.org/abs/2503.06957`、`https://arxiv.org/abs/1610.06863`、`https://arxiv.org/abs/2010.00143` | 完全单调／正核 Volterra 方程的稳定性与预解谱分析；时变或随机图共识过程的谱隙与收敛估计 | 只作 DF8.5（归一化正实多指数核的根位置与指数包络）及 DF8.9（离散事件窗口的饱和负漂移）在“正核反馈给出指数稳定性、图谱隙控制收敛”上的外部方法对照；本文两条定理均由链 P 内部代数与 DF1.3 事件闭式自证，不引用上述文献的稳定性判据或图的随机模型 |
| TRAE 分享文档转引的外部理论线索（未独立逐篇复核原刊页码） | TRAE 分享链接：`https://share.traecontent.cn/share/GM_1_Z00L8EW_C?enter_from=pc`；其中转引的文献出处：Zwanzig DOI `10.1007/BF01008729`、Mori DOI `10.1143/PTP.33.423`、Mori–Zwanzig 相关 DOI `10.1073/pnas.0902633106`、Caldeira–Leggett DOI `10.1016/0003-4916(83)90202-6`（注：`10.1073/pnas.0902633106` 的具体卷期归属以原刊为准，本文仅作转引线索登记） | TRAE 文档借 Mori–Zwanzig／Caldeira–Leggett 记忆核与正实反馈框架，给出“元语言层五步链槽位开放／形式化实例（节点弦出定理）／诠释实例（社会利润率只作对照）”三层口径，并分析成环平均化方案的差距 | 本文采纳了用户确认的**拍板三层口径**（§0.1），并在数学上**独立自证**了正实核、Hurwitz 稳定性与温度残余底，**未直接搬用** TRAE 文档中未经独立证明的方程或常数；其中 TRAE 转引的具体文献编号只作外部对照线索，不作为 CQM 证明链的一环 |

（诚实说明：上表 `https://arxiv.org/html/2512.24540v4` 与 `https://arxiv.org/html/2407.13601` 等 URL 来自本轮研究前期检索与 TRAE 对照清单登记；表内文献仅作外部对照用途，本文任何 DF 定理的证明均不依赖访问这些链接，纯数学证明在 CQM 内部自洽闭合。）

### 9.2 缺口、未解决项与数值状态完整声明（一律不升级）

1. **本文定位为理论初步分析与探索推导**：所有 DF 定理均属于“给定模型假设下的严格数学定理”或“主模型离散规则下的代数恒等式”，它们**不等于**已经证明 CQM 物理模型完整拉通，更不改变现有权威定义与物理定标。凡文中出现条件连续模型（DF2.2 比例支付模型、DF3 补集浴 Volterra／SDE 模型、DF4.4 对数 Volterra 模型、DF6.3 残余温度底映射、DF8.5 冻结权重链 P 连续模型），均已显式标明为条件模型或候选设定，**不冒充**由主模型离散规则唯一导出的动力学方程。
2. **全局缺口编号与状态保留**：
   - **缺口**状态保持不变的全局编号包括：**C、G2–G8（其中 G6 未定义，保持“未定义”标注）、G9–G22、N1–N4**；
   - 其他必须保留原状的台账标记（本文均不改动其状态，其中超导链台账项仅作不改动状态声明、不作为本文依据）：**G18**–**G22**（含 **G19**）、**M1**、**M2**、**M5**、**M8**、**M9**、**M10**、**W-3**、**E4**、**审-1** 至 **审-15**（含 **审-10**）、**临-1** 至 **临-26**（含 **临-1**、**临-16**、**临-24**、**临-25**、**临-26**）；
   - **未解决**、**待推**、**构造后验数字校验**、**待第三方复现**等字样所对应的各项声明维持原效力；本文正文与自检不消除上述任何标记。
3. **不同文档中的局部“缺口 N”编号歧义显式区分**：库内不同文档的“缺口 9”等编号含义不同，跨文引用时必须指明出处文档：
   - 《节点弦及其差异动力学》登记的缺口 9（平均化核与 $\pi_i\to\bar\pi$ 动力学未给）在本文 §1、§8 明确写出；它与《数学完整构造》§8.1 缺口台账中的编号 9（全图危机化速率相关含义）不是同一条目；
   - 《数学完整构造》§8.1 缺口 12、31、以及缺口 17、18、19、20、21、23 等，凡本文引用处均指向其主题（如缺口 17/18/19 对应收支张量 $T^{(\tau)}$、$\Xi_{ab}$、$\mathcal Q$ 与配对权重 $w$ 跨层焊接未闭合，缺口 19 对应权重 $w_{ab}$ 口径未定与动力学桥，缺口 20/21 对应 $A_4$／能动张量／规范群展开接口与 $\mathrm{SU}(5)$ 物理内容待研究，缺口 23 对应时空流速谱桥待推——**以上主题仅作本文引用的解释性定位，缺口台账中的原始编号、定义与状态以原台账文档为准，本文不修改台账**）。
4. **SU(5) 与规范群口径**：本文一致遵循已确认的口径——**SU(5) 是物理群，不确定是否为标准模型意义上的物理规范群**（“规范群”或“规范物理群”特指标准物理意义上的群）。第 ⑤ 阶从 $A_4$ 根系得到的是嘉当矩阵 $C_4$、Weyl 群 $S_5$、十维配对空间与外代数/物理群结构；规范势 $A_\mu$、场强 $F_{\mu\nu}$、主丛联络与曲率、物质表示及物理规范场动力学内容是否完备，仍属未解决／待推（缺口 21 状态不变，发生学 §13.8 口径不变）。
5. **既有数值与定标保留**：
   - 发生学第 13 条登记的 $2\pi/\theta_0=4.7668$ 与 $\min|\delta_f|=0.3074$（其非整数论证属于原文既有口径，本文在 §7 草案中原样引用、不改数值，不独立声称复核了 $\theta_0$ 的物理测量定义）；
   - T6 条件性第 5 条候选数值 $C_\xi=2+\gamma_E-\ln(4\pi)\approx0.0461914179322421$ 与 $w=C_\xi/5$ **原样保留**，本文不宣称证明或推翻其数值；
   - 本文**不碰** $G$ 的定标、$\kappa$ 的物理定标、质量比定标；第 469 行 $c=299\,792\,458\ \mathrm{m\,s^{-1}}$ 作为输入常数的原文口径不变，本文不以任何模型内公式去“推导”$c$。

### 9.3 A–I 九组核验结果总表

本文全部精确代数断言、矩阵行列式与 RREF 秩、120 元置换群轨道恒等式、Lyapunov 方程残差、OU 稳态方差与主模型离散规则模拟均通过纯 Python 标准库（仅用 `fractions.Fraction`、`math`、`cmath`、`itertools`、`random` 等，不依赖 `numpy`、`scipy`、`mpmath`）核验。

- **核验范围**：A–I 九组的核验方式与关键通过结果汇总如下表；全部断言通过，不依赖 numpy、scipy、mpmath；脚本统一置于同目录 `脚本/`。

- **核验结果汇总**：九组按 A → B → C → D → E → F → G → H → I 的顺序核验，各组核验内容与关键结果如下：

| 组 | 对应正文本节与定理 | 核验方式 | 关键通过结果（真实输出摘录） |
|:---|:---|:---|:---|
| A | DF4.1–DF4.3、DF4.5、DF6.3、DF5（§5） | 精确有理数 `Fraction` 矩阵运算与 RREF | $\det A_G=3125$；$M=E^{\mathsf T}E$ 本征值 $9,4,1$（重数 $1,4,5$）；$L_\mathrm{dev}=4P_1+P_2$ 与全部 120 个置换精确交换；模长全等反例成立；$S_5$ 不变序参量 $\chi_{A_4}$ 在 120 个置换下散布 `0.00e+00`、200 组非全等最小值 `0.12541`；$S_4$ 双线性型维数 2、$A=1,B=-1$ 惯性 $(3,1)$ |
| B | DF1.1–DF1.3'、DF1.4（§1）、定义 24/25（B4） | 主模型离散规则 400 种子模拟 + 幸存轨迹 `Fraction` 总账恒等核验 | 存活步中位数 `2`、$\le3$ 步吸收比例 `0.790`；幸存步总账核验 `86284` 步零误差（全部种子 `87461` 步零误差）；无进出非删点步四类闭式与符号判据通过数分别为 `22454/22454`、`14940/14940`、`2697/2697`、`17117/17117`、`1662/1662`；$V^\circ$ 进入 `14505` 次，$D$ 权重漂移协方差项非零 `58180` 步；删点全样本 $\Delta\bar\pi<0$ 占比仅 `0.004`（即 $99.6\%$ 非负） |
| C | DF2.2（§2）、R2 比例支付连续粗粒化 | 同拓扑 $0\to1\to2\to0$、同初态反例对积分与雅可比谱 | 两组 $N=3$ 冻结（$\Delta N_\mathrm{in}=0$）、圈秩 $\beta_1=4$、$\widetilde R_i>0$ 无删点；发散例 $\operatorname{Var}(\pi)$ 从 $5.48765432\times10^{-4}$ 升至 $0.171260206$（末端/初始 $1.0573\times10^2$）；收敛例降至 $7.05356617\times10^{-9}$（比值 $1.2854\times10^{-5}$）；导数恒等式误差 $1.20\times10^{-9}$、$6.60\times10^{-10}$ |
| D | DF3.1–DF3.2（§3） | 矩阵 Laplace 频域采样、Lyapunov 精确解与 Euler–Maruyama 交叉核验 | $\operatorname{Re}\widehat\Phi(i\omega)$ 200 频点最小本征值 $3.123\times10^{-5}>0$；$\sigma_b^2=0$ 时 $t=178.5$ 偏差模 $2.215\times10^{-11}\to0$；非零 $\sigma_b^2$ 下稳态方差 $(0.229549,3.197684)$，最小本征值 $0.203591>0$；浴方差乘 3 协方差精确乘 3（误差 $5.33\times10^{-15}$） |
| E | DF4.4（§4）、DF5.2（§5） | Durand–Kerner 复根求解、Vieta 断言、Markovian 增广 RK4 积分、有理数群轨道精确均值 | $\mathbf4$ 极点实部 $[-0.56397,-0.54301\pm1.99014]$、$\mathbf5$ 为 $[-0.63267,-0.50867\pm0.83044]$（全左半平面）；根实部总和均 $-1.65000000$（严格相等）；根积比 $4.0000000000$（理论精确 4）；共同水平稀释至 $0.2014$ 时 $\chi_{A_4}=1.378\times10^{-16}$、$w/w_\mathrm{level}-1$ 为 $10^{-16}$；120 样本均值精确 $\frac{143189}{2560}$；$M=20,200,2000$ 均值破缺度 $[0.57404,0.11603,0.05074]$ |
| F | DF3.3（§3）、DF4.4 传播对称性（§4） | 互易二次势 Schur 补矩平衡 `Fraction` 残差、Volterra 增广传播交换 | 10 组随机正有理参数矩平衡残差精确为 `0`（$\mathbb E[z^2]_\mathrm{st}=\frac{\kappa_z c^2\tau_q}{\kappa_z\alpha\tau_q+\beta}\frac{\sigma_q^2}{g}$，$g=\alpha-c^2/\beta>0$）；$L_\mathrm{dev}$ 驱动 Volterra 传播与 20 个随机 $S_5$ 置换的最大交换误差 `0.00e+00` |
| G | DF6.1–DF6.3（§6）、DF4.2/DF4.5 与 T10 衔接 | `Fraction` 张量与二阶矩恒等式精确核验 | $XL_\mathrm{gr}X^{\mathsf T}=X_\mathrm{res}L_\mathrm{gr}X_\mathrm{res}^{\mathsf T}$ 精确成立；均匀全连接 $\mathcal Q=\lvert V\rvert\,c\sum z_iz_i^{\mathsf T}$；共形比 $\frac{\rho_T}{20\bar w}$ 精确通过；$Q_w(\alpha_r,\alpha_s)=G^\Theta_{rs}$ 逐项差 `0`；连接内积方差 $\frac{152022440049}{6553600}$、模长方差 $\frac{53341501383}{819200}$ 精确相等非零；**G6** 验证 $\Phi(\frac{\rho_T}{20}\mathbf 1_{10})=\frac{\rho_T}{4}K$ 严格矩阵相等（零误差） |
| H | §3.0 闭环 Schur 补引理、DF4.4 闭环实现（§4） | 增广闭环矩阵特征多项式与 T4 $P_\lambda(s)$ 对比、Schur 补核频域核验、储能导数残差、$H^2=\lambda_\mathrm{avg}L_\mathrm{dev}$ 矩阵恒等 | 标量增广矩阵特征多项式与 $sD(s)+\lambda_jN(s)$ 系数最大误差 `0.00e+00`；Schur 补核与 $\lambda_j\widehat{\mathcal K}(s)$ 最大误差 $4.97\times10^{-16}$；9 个代表频点 $\operatorname{Re}\Phi(i\omega)$ 最小 $4.804\times10^{-4}>0$；储能导数残差 `0.00e+00`；$H^2-\lambda_\mathrm{avg}L_\mathrm{dev}$ 与 $\sum_a(w_a/\tau_a)H^2-\lambda_\mathrm{avg}L_\mathrm{dev}\sum_a w_a/\tau_a$ 最大误差均 $8.88\times10^{-16}$ |
| I | §3.0.2、DF8.5–DF8.10（§8.5） | 定义 29 口径精确有理数两阶段方差跳变、窗口求和恒等式、随机多指数核特征根、DF8.10 五步路径与 DF8.9 反例、单指数三型判别 | 加权两阶段方差跳变 200 组最大误差 `0.00e+00`；窗口求和恒等式 300 组最大误差 `0.00e+00`；30 组随机正实多指数核特征根全部位于开左半平面，最小 $-\operatorname{Re}r=1.359512\times10^{-1}>0$；五步路径 $\beta_1:0\to1$、$\operatorname{Var}^{(4)}=13/1800$、$\operatorname{Var}^{(5)}=2025/1568$、$g_X^{(5)}=453077/352800=1.284232>0$；DF8.9 反例下一步 $\Delta\bar\pi=51/56=0.910714>0$；单指数过阻尼／临界／欠阻尼三型判别通过（欠阻尼过零点 $t_0=2.418399$，导数变号） |

### 9.4 需用户拍板的事项清单（本文未擅自执行的事项）

以下事项超出本文“探索记录、不改原文与缺口状态”的权限，均留给用户明确拍板：

1. **发生学是否修订及采用哪一版**（§7.3、§7.4）：
   - **推荐选项**：采纳相容弱版假说 $H_\mathrm{co}^\mathrm{w}$（区分 $A_4^\mathrm{comb}/A_4^\mathrm{met}/A_4^\mathrm{Lor}$ 三层），按 §7.4“草案 A 正式润色句”最小替换第 852 行第 13 条对应段（保留 $4.7668$、$0.3074$ 与全部原节锚点，第 10、14、17 条一字不动）；
   - 同时请选择温度读法修订粒度：采用 §7.5 **草案 B1**（精细区分一阶矩共同水平读数与二阶矩残余温度底读数，推荐，能消除“均值被抹平但零点底宽非零”的张力），或 **草案 B2**（保留首句字面、只补二阶矩底宽限定），或**维持第 474 行原文不改**；
   - 保守选项：采纳 $H_\mathrm{co}^\mathrm{0}$，发生学原文完全不改（本文只作为 `10 探索` 的推演与开放问题记录留存）。
2. **闭环 Schur 补记忆核口径的登记与候选连续模型**：
   - 按用户本轮拍板，记忆核定位为**闭环反馈分块消元（Schur 补）的产物**，而不是外置核或独立浴；§3.1 的线性浴是“隐藏块取对角松弛＋互易白噪声”的可解参数化子类，§3.0 的闭环 Schur 补引理是其一般形式。本目录《数学完整构造》§7.4、《节点弦及其差异动力学》§7.4 与《通道层文稿》§5.1 已按此口径同步补充闭环来源说明；$(B,S)$ 与 $w_a,\tau_a$ 如何由主模型离散规则逐项识别仍属缺口 9、14、19、31（状态不变）。
   - 是否同意把 §4 的对数权重 Volterra 方程（DF4.4，全局正性、内生 $L_\mathrm{dev}$）与 §6 的三项能动张量原型 $\mathscr T_\mathrm{em}$（DF6.3，纳入残余温度底项）登记为节点弦拉通的**正式候选接口模型**（注意：即便登记为候选接口，在接口 I—IV 闭合前，缺口 17–21、`G19` 等状态仍保持“未闭合／待推”，不提前升级为已证）。
3. **下一阶段第一性攻关优先级**（§8.3）：
   - 建议首选 **接口 I（链 P $\leftrightarrow$ 链 W 动力学桥的离散雅可比识别）**：直接检验主模型离散账本规则在等权构型处的线性化本征值比是否内生接近 $4:1$（或给出偏离 $4:1$ 的精确闭式），这是判断“DF4 的 $L_\mathrm{dev}$ 分裂是主模型内生产物还是外加好模型”的最硬核判据；
   - 并列候选为 **接口 III（$\rho_T$ 的微观定标与 $4C_\xi$ 检验）**：若能从主模型更新随机性与第 ⑥ 阶 $\hbar$ 底宽推出 $\rho_T$ 闭式并检验是否等于 $4C_\xi\approx0.18476567$，将一举打通“温度底—能动张量—$A_4$ 度量尺度”的数值环。
