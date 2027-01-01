# CQM_探索_节点弦_两方案接口_接口一致性、$S_5$ 配对谱分裂与 Volterra 准周期响应（论文式推导）

> **定位与边界声明（必读）**
> - 本文属于 `10 探索/` 探索性解析推导，是**理论初步分析**，不是权威源。不改动《CQM 探索：节点弦的数学完整构造》（下称“主模型”）与《CQM_探索_节点弦_供需张量方案_通道层差异动力学与正四单纯形（论文式推导）》（下称“通道层文稿”）的既有定义、数值与缺口状态。
> - 本文**不新增公设**。全部定理仅基于既有定义（主模型定义 16、19、22、24、27、28 与规则 R2）和标准数学（线性代数、Johnson 结合方案、常微分/积分方程 Laplace 理论、初等 Fourier 时间平均）推出。
> - **定理编号约定**：本文主定理使用 **J1–J7**（接口与动力学桥接独立序列），R2 辅助命题使用 **R-P1、R-P2**，与主模型缺口编号（C、G、N 及缺口 1–32）、通道层定理编号（T1–T37）和张量方案编号（Z、B）严格分开，互不占用。
> - **严格区分“已证定理”与“候选接口构造”**：文中凡在既有定义之外引入的新参数或新耦合方式（如通道层等变反馈矩阵 $M_\mathrm{fb}$ 作用于 $w_p$、外部准周期驱动源到十类配对的零和耦合向量 $a$、R2 因子作为边权的读法），均显式标注为**候选接口构造**；定理只断言“在该构造下严格成立什么”，不断言“该构造已由第一性唯一推出”。
> - 纯标准库精确核验：定理 J1–J7 的代数与数值断言全部通过（仅依赖 `fractions`、`math`、`cmath`、`random`）。配套数值模拟：`11 数值模拟/节点弦/sim_channel_welding.py` 与报告 `通道层R2与谱指标模拟报告.md`。

---

## 0 既有接口与三处纯数学断点的精确定位

先把既有结果摆齐，再指出本文真正证明和解决的三处**纯数学接口断点**（不把它们冒充成已被第一性闭合的物理缺口）。

1. **组合与算子层（已有，直接引用）**
   - 五通道空间 $H=\{x\in\mathbb R^5:\mathbf1_5^{\mathsf T}x=0\}$，$\dim H=4$。简单根 $\alpha_r=e_r-e_{r+1}$（$r=1,2,3,4$，通道序 $(\text{产},\text{持},\text{收},\text{支},\text{余})$），Cartan 矩阵
     $$C_4=\begin{pmatrix}2&-1&0&0\\-1&2&-1&0\\0&-1&2&-1\\0&0&-1&2\end{pmatrix},\qquad \det C_4=5$$
     （主模型命题 7、通道层文稿定理 T10）。
   - 配对耦合算子（主模型定义 27）：
     $$\Phi:\mathbb R^{10}\to\operatorname{Sym}^2H,\qquad \Theta(w)=\sum_{a<b}w_{ab}\,\alpha_{ab}\otimes\alpha_{ab}.$$
     其中 $10$ 个无序配对指标 $p\in\binom{[5]}{2}$，$\alpha_{ab}=e_a-e_b\in H$。
   - 正四单纯形四等价（通道层文稿定理 T5）：在 $w_{ab}>0$（定理 T4 前提）下，$w_{ab}=w$ 全等 $\iff$ $\Theta|_H=5w\operatorname{id}_H$ $\iff$ $S_5$ 不变 $\iff$ 十类棱长 $\ell_{ab}^2=\alpha_{ab}^{\mathsf T}\Theta\alpha_{ab}=10w$ 全等；且简单根 Gram 矩阵 $G^\Theta_{rs}=\alpha_r^{\mathsf T}\Theta\alpha_s$ 满足 $G^\Theta=cC_4 \iff \Theta|_H=c\operatorname{id}_H$（定理 T10）。

2. **断点一：基合同错位（Gram 矩阵 $\ne$ 线性算子矩阵）**
   在非正交简单根基 $\{\alpha_1,\dots,\alpha_4\}$ 下，把“各向同性度量”写成简单根 Gram 矩阵 $G^\Theta=cI_4$ 是错误的（正确的是 $cC_4$）。若程序或推导在简单根基下强行要求 $G^\Theta=cI_4$，还原出的 $\Theta|_H$ 究竟是什么、$w_{ab}$ 是否仍等权？此前没有用一行内禀不变量定理封死（§1 定理 J1 给出严格解答）。

3. **断点二：标量反馈与 $S_5$ 扇区不可分、以及 $\mathcal Q$ 读出负权重**
   - 通道层定理 T4 的反馈是标量形式的：$\dot u=-\lambda_\mathrm{avg}\int\mathcal K*u$（其中 $u_p=w_p-\bar w$ 十个分量共用同一个标量弛豫算子）。它的直接结果是全部偏离模态同速衰减、$w_p\to\bar w$ 全等。因此**在 $S_5$ 等变线性反馈类里，是否允许 $\mathbf4$ 与 $\mathbf5$ 两个不可约子空间有不同弛豫率？保持等变性和正性的参数域是什么？**此前未写成算子定理（§2 定理 J4、J5 给出完整解答）。
   - 主模型定义 28 的候选焊接张量 $\mathcal Q=XL_\mathrm{gr}X^{\mathsf T}$ 与定义 27 的 $\Theta(w)$ 如何通过定理 T7 字典读出 $w_{ab}$？为什么数值上读出的 $w_{ab}$ 大量为负，即便 $\mathcal Q$ 半正定？单层（单步）$\mathcal Q^{(\tau)}$ 能否直接就是秩 4 的正四单纯形度量？（§1 定理 J2、J3 给出显式公式、拉普拉斯锥判据和秩上界定理。）

4. **断点三：外部准周期驱动源与 T4 平均化核不兼容（加性源 vs 核）**
   通道层文稿 §5.4 与定理 T36 已指出：平均化核 $\mathcal K(t)$ 是正实指数衰减函数（$\int_0^\infty\mathcal K(t)dt=1$），而外部零均值准周期驱动源不是平均化核。若把这种驱动源当成 $\mathcal K$ 塞进 T4 的负反馈位置，稳定性与正性都会失效（本文定理 J6 第 5 条证明负反馈必然失稳）。反过来，**如果把外部零均值准周期源放在加性外力 $f_p(t)$ 的位置，让 $\mathcal K$ 仍取正实衰减核，并让反馈带 $\mu_{\mathbf4}\ne\mu_{\mathbf5}$ 的 $S_5$ 等变谱结构，能否同时严格实现：均值守恒、权重恒正、永不衰减到等权（非吸引子环绕）以及 $\mathbf4/\mathbf5$ 谱分裂？**§4 定理 J7 给出肯定回答与显式参数判据。

---

## 1 接口一致性定理（基合同、显式字典与单层秩上界）

### 1.1 记号与基

- 简单根向量组矩阵 $S_\alpha\in\mathbb R^{4\times5}$，其第 $r$ 行为 $\alpha_r^{\mathsf T}=e_r^{\mathsf T}-e_{r+1}^{\mathsf T}$。故 $S_\alpha\mathbf1_5=0$，且 $S_\alpha S_\alpha^{\mathsf T}=C_4$。
- 取 $H$ 的一组标准正交归一基（Helmert 基），列向量为
  $$Q=\bigl(q_1,\dots,q_4\bigr)\in\mathbb R^{5\times4},\qquad (q_k)_i=\begin{cases}\dfrac{1}{\sqrt{(k+1)(k+2)}},& i\le k,\\[4pt] -\dfrac{k+1}{\sqrt{(k+1)(k+2)}},& i=k+1,\\[4pt] 0,& i>k+1,\end{cases}$$
  其中 $k=1,2,3,4$，$i=1,\dots,5$。直接内积核验得 $Q^{\mathsf T}Q=I_4$、$Q^{\mathsf T}\mathbf1_5=0$，且 $QQ^{\mathsf T}=P_H:=I_5-\frac15J_5$ 是 $\mathbb R^5$ 到 $H$ 上的正交投影。
- 过渡矩阵 $B_\mathrm{ch}:=Q^{\mathsf T}S_\alpha^{\mathsf T}\in\mathbb R^{4\times4}$（满足 $S_\alpha^{\mathsf T}=QB_\mathrm{ch}$，即简单根在正交归一基 $Q$ 下的坐标矩阵）。

### 1.2 定理 J1（算子矩阵与 Gram 矩阵的合同恒等式、$C_4^{-1}$ 谱反证）

**陈述**。设 $\Theta\in\mathbb R^{5\times5}$ 对称且 $\Theta\mathbf1_5=0$（即 $\Theta$ 保持 $H$，主模型定义 27 的 $\Theta(w)$ 自动满足此条件）。对 $H$ 的任意基矩阵 $B\in\mathbb R^{5\times4}$（满列秩、$B^{\mathsf T}\mathbf1_5=0$），定义：

- 基 $B$ 下的**限制度量 Gram 矩阵** $G_B^\Theta:=B^{\mathsf T}\Theta B$；
- 基 $B$ 下的**线性算子矩阵** $A_B\in\mathbb R^{4\times4}$，由坐标关系 $\Theta B=B A_B$ 唯一确定。

则：

1. **合同—相似恒等式**：记基度量 $G_B:=B^{\mathsf T}B$（对称正定），有
   $$G_B^\Theta=G_B A_B,\qquad A_B=G_B^{-1}G_B^\Theta.$$
   特别地，在正交归一基 $Q$ 下 $G_Q=I_4$，故 $A_Q=G_Q^\Theta=Q^{\mathsf T}\Theta Q$（算子矩阵与 Gram 矩阵合一）；在简单根基 $S_\alpha^{\mathsf T}$ 下 $G_{S_\alpha^{\mathsf T}}=C_4$，故
   $$G^\Theta:=G^\Theta_{S_\alpha^{\mathsf T}}=C_4 A_{S_\alpha^{\mathsf T}},\qquad A_{S_\alpha^{\mathsf T}}=C_4^{-1}G^\Theta.$$
   此外，$B_\mathrm{ch}$ 满足合同关系
   $$B_\mathrm{ch}^{\mathsf T}B_\mathrm{ch}=S_\alpha Q Q^{\mathsf T}S_\alpha^{\mathsf T}=S_\alpha P_H S_\alpha^{\mathsf T}=C_4,\qquad G^\Theta=B_\mathrm{ch}^{\mathsf T}A_Q B_\mathrm{ch}.$$
2. **各向同性的三重等价（T10 的基合同精确版）**：对 $c\in\mathbb R$，
   $$\Theta|_H=c\operatorname{id}_H \iff A_Q=cI_4 \iff G^\Theta=cC_4.$$
3. **$cI_4$ 误置反证（内禀谱判据）**：若误把简单根 Gram 矩阵强制设为 $G^\Theta=cI_4$（$c\ne0$），则在 $H$ 上的线性算子不是 $c\operatorname{id}_H$，而是内禀算子 $\Theta|_H=c(C_4^{-1})_H$，其在任意正交归一基 $Q$ 下的矩阵 $A_Q$ 相似于 $cC_4^{-1}$，具有四个严格两两不等的非零实特征值
   $$\frac{c}{\mu_1}>\frac{c}{\mu_2}>\frac{c}{\mu_3}>\frac{c}{\mu_4}\quad(c>0\text{ 时严格降序}),\qquad \mu_k=2-2\cos\frac{k\pi}{5}>0\ (k=1,2,3,4),$$
   其中 $\{\mu_1,\mu_2,\mu_3,\mu_4\}=\left\{\frac{3-\sqrt5}{2},\frac{5-\sqrt5}{2},\frac{3+\sqrt5}{2},\frac{5+\sqrt5}{2}\right\}\approx\{0.381966,1.381966,2.618034,3.618034\}$，乘积 $\mu_1\mu_2\mu_3\mu_4=5$（等价地，四个特征值的精确集合为 $\left\{\dfrac{3+\sqrt5}{2}c,\ \dfrac{5+\sqrt5}{10}c,\ \dfrac{3-\sqrt5}{2}c,\ \dfrac{5-\sqrt5}{10}c\right\}\approx\{2.618034c,\ 0.723607c,\ 0.381966c,\ 0.276393c\}$）。因此 $\Theta|_H$ 的内禀特征值两两不等，**不依赖正交归一基 $Q$ 的选取**；从而在任何正交归一基下还原出的十类配对权重 $w_{ab}$ 都**严格非等权**（且由定理 J2 可知当 $Q$ 取 Helmert 基时 $w_{ab}=-c(QC_4^{-1}Q^{\mathsf T})_{ab}$ 中必有负值）。

**证明**。

1. 由定义 $\Theta B=B A_B$，左乘 $B^{\mathsf T}$ 得 $B^{\mathsf T}\Theta B=(B^{\mathsf T}B)A_B$，即 $G_B^\Theta=G_B A_B$；因 $G_B$ 正定可逆，$A_B=G_B^{-1}G_B^\Theta$。对 $B=S_\alpha^{\mathsf T}$，$G_B=S_\alpha S_\alpha^{\mathsf T}=C_4$。对过渡矩阵，$S_\alpha^{\mathsf T}=QB_\mathrm{ch}$ 且 $Q^{\mathsf T}Q=I_4$，故 $B_\mathrm{ch}=Q^{\mathsf T}S_\alpha^{\mathsf T}$；于是 $B_\mathrm{ch}^{\mathsf T}B_\mathrm{ch}=S_\alpha Q Q^{\mathsf T}S_\alpha^{\mathsf T}=S_\alpha P_H S_\alpha^{\mathsf T}=S_\alpha S_\alpha^{\mathsf T}=C_4$（最后一步用到 $S_\alpha\mathbf1_5=0$ 使 $P_H$ 在 $S_\alpha^{\mathsf T}$ 上作用为恒等）。再由 $\Theta B=B A_B$ 在 $B=Q$ 与 $B=S_\alpha^{\mathsf T}$ 间作坐标变换：$\Theta S_\alpha^{\mathsf T}=\Theta QB_\mathrm{ch}=QA_QB_\mathrm{ch}=S_\alpha^{\mathsf T}(B_\mathrm{ch}^{-1}A_QB_\mathrm{ch})$，故 $A_{S_\alpha^{\mathsf T}}=B_\mathrm{ch}^{-1}A_QB_\mathrm{ch}$，代回 $G^\Theta=C_4A_{S_\alpha^{\mathsf T}}=B_\mathrm{ch}^{\mathsf T}B_\mathrm{ch}B_\mathrm{ch}^{-1}A_QB_\mathrm{ch}=B_\mathrm{ch}^{\mathsf T}A_QB_\mathrm{ch}$。
2. 若 $\Theta|_H=c\operatorname{id}_H$，则 $\Theta Q=Q(cI_4)$ 且 $\Theta\alpha_r=c\alpha_r$，从而 $A_Q=cI_4$、$G^\Theta_{rs}=\alpha_r^{\mathsf T}(c\alpha_s)=c\alpha_r^{\mathsf T}\alpha_s=c(C_4)_{rs}$（内积 $\alpha_r\cdot\alpha_s=2\delta_{rs}-\delta_{|r-s|,1}$）。反之，若 $G^\Theta=cC_4$，则 $B_\mathrm{ch}^{\mathsf T}(A_Q-cI_4)B_\mathrm{ch}=G^\Theta-cB_\mathrm{ch}^{\mathsf T}B_\mathrm{ch}=0$。因 $B_\mathrm{ch}$ 可逆（$|\det B_\mathrm{ch}|=\sqrt{\det C_4}=\sqrt5\ne0$），左乘 $B_\mathrm{ch}^{-\mathsf T}$、右乘 $B_\mathrm{ch}^{-1}$ 得 $A_Q=cI_4$，进而 $\Theta|_H=c\operatorname{id}_H$。
3. 若 $G^\Theta=cI_4$，由 $A_Q=G_Q^{-1}\dots$ 或合同式直接求逆：$cI_4=B_\mathrm{ch}^{\mathsf T}A_QB_\mathrm{ch}$ 推出 $A_Q=cB_\mathrm{ch}^{-\mathsf T}B_\mathrm{ch}^{-1}=c(B_\mathrm{ch}^{\mathsf T}B_\mathrm{ch})^{-1}=cC_4^{-1}$。
   为证 $C_4$ 的特征值两两不等，取候选向量 $v^{(k)}=\bigl(\sin\frac{k\pi}{5},\sin\frac{2k\pi}{5},\sin\frac{3k\pi}{5},\sin\frac{4k\pi}{5}\bigr)^{\mathsf T}$（$k=1,2,3,4$）。记 $v^{(k)}_0=\sin0=0$、$v^{(k)}_5=\sin k\pi=0$，则对 $j=1,\dots,4$ 均有
   $$v^{(k)}_{j-1}+v^{(k)}_{j+1}=2\cos\Bigl(\frac{k\pi}{5}\Bigr)\sin\Bigl(\frac{jk\pi}{5}\Bigr)=2\cos\Bigl(\frac{k\pi}{5}\Bigr)v^{(k)}_j$$
   （其中 $j=1$ 时 $-v_0^{(k)}$ 项为零、$j=4$ 时 $-v_5^{(k)}$ 项为零，与三对角结构 $C_4=2I-A_{P_4}$ 完全吻合）。故 $C_4v^{(k)}=(2-2\cos\frac{k\pi}{5})v^{(k)}=\mu_kv^{(k)}$。因 $k\pi/5\in(0,\pi)$ 且余弦在 $(0,\pi)$ 上严格递减，$0<\mu_1<\mu_2<\mu_3<\mu_4$ 严格递增两两不等；且 $v^{(k)}_1=\sin(k\pi/5)>0$ 非零。于是 $C_4^{-1}v^{(k)}=\mu_k^{-1}v^{(k)}$，其四个特征值 $\mu_k^{-1}$ 同样两两不等。线性算子内禀特征值不随相似变换改变，故 $\Theta|_H$ 不是标量算子 $\mu\operatorname{id}_H$。由定理 T5 的四等价（$\Theta|_H=\mu\operatorname{id}_H\iff w_{ab}$ 全等），其配对权重严格非等权。$\square$

**精确数值注记（Helmert 基下的显式负权重实例）**。直接求逆得
$$C_4^{-1}=\frac15\begin{pmatrix}4&3&2&1\\3&6&4&2\\2&4&6&3\\1&2&3&4\end{pmatrix}$$
（通式 $(C_4^{-1})_{rs}=\min(r,s)-\frac{rs}{5}$，可直接相乘验证 $C_4C_4^{-1}=I_4$）。把 $\Theta=cQC_4^{-1}Q^{\mathsf T}$ 在标准五通道基下按 $w_{ab}=-\Theta_{ab}$ 读出，十个权重除以 $c$ 依次为：
$$(-0.279051,\ 0.546474,\ 0.797114,\ 0.587470,\ 0.080198,\ 0.370461,\ 0.334488,\ -0.155196,\ 0.022801,\ -0.304758),$$
不仅大小悬殊，而且 10 个权重中有 **3 个为负**（不满足定理 T4 的 $w_p>0$ 前提）。注意非等权结论本身不依赖 Helmert 基的选择（由第 3 条特征值证明保证），此处列具体向量只为直观展示数值偏离量级。

**精确核验**：（`iso_simple_root_gram_vs_cC4_err=0.0`、若误作 `cI` 最大偏差 `0.0461914179322421`、非等权离散度 `0.050897018`））、（$C_4$ 四个正弦特征向量方程残差 $<10^{-12}$，$\prod\mu_k=5$ 误差 $<10^{-12}$，$C_4^{-1}$ 精确有理矩阵断言）。

**不能推出什么**：定理 J1 只澄清“怎样正确检验各向同性”以及“误置 $cI_4$ 会得到什么”，不提供把非各向同性 $\Theta$ 变成各向同性的动力学机制。

### 1.3 定理 J2（T7 字典的显式逆、拉普拉斯锥判据与 T7—T10 相容性）

**陈述**。设 $w=(w_{ab})\in\mathbb R^{10}$（$w_{ab}$ 允许为任意实数），$W\in\mathbb R^{5\times5}$ 为对应的无自环对称权重矩阵（$W_{ab}=W_{ba}=w_{ab}$ 若 $\{a,b\}$ 为配对，否则 $0$；$W_{aa}=0$），$L_W:=\operatorname{diag}(W\mathbf1_5)-W$ 为加权图拉普拉斯。

1. **算子—拉普拉斯同一性**：主模型定义 27 的 $\Theta(w)=\sum_{a<b}w_{ab}\alpha_{ab}\otimes\alpha_{ab}$ 作为 $5\times5$ 矩阵**精确等于 $L_W$**：
   $$\bigl(\Theta(w)\bigr)_{ab}=\begin{cases}-w_{ab},&a\ne b,\\\sum_{c\ne a}w_{ac},&a=b.\end{cases}$$
   因此对一切 $w\in\mathbb R^{10}$ 有 $\Theta(w)\mathbf1_5=0$。
2. **显式逆字典（T7 的算子实现）**：若 $\mathcal Q\in\operatorname{Sym}^2H$（等价于 $\mathcal Q^{\mathsf T}=\mathcal Q$ 且 $\mathcal Q\mathbf1_5=0$），则矩阵方程 $\Theta(w)=\mathcal Q$（在 $5\times5$ 矩阵上相等，等价于在 $H$ 上作为线性算子相等）存在**唯一解**：
   $$w_{ab}=-\mathcal Q_{ab}\qquad(a<b),\qquad\text{等价地 }\ w_{ab}=-\mathcal Q_{ba}.$$
   其十类权重的均值由迹给出：$\bar w:=\frac1{10}\sum_{a<b}w_{ab}=\frac{\operatorname{tr}\mathcal Q}{20}$（因为 $\operatorname{tr}L_{K_5}=20$）。
   若只给出 $H$ 上的 $4\times4$ 算子矩阵 $M_H$（例如 $M_H=Q^{\mathsf T}\mathcal Q Q$），先作零扩张 $\mathcal Q_5:=Q M_H Q^{\mathsf T}$（自动满足 $\mathcal Q_5\mathbf1_5=0$ 且在 $H$ 上与原算子一致），同样读出 $w_{ab}=-(\mathcal Q_5)_{ab}$。
3. **拉普拉斯锥判据（为什么 $\mathcal Q\succeq0$ 仍读出负 $w_{ab}$）**：定义**非负边权拉普拉斯锥**
   $$\mathcal L_+:=\{\Phi(w):w_{ab}\ge0\ \text{对一切 }a<b\}\subset\operatorname{Sym}^2H.$$
   对任意 $\mathcal Q\in\operatorname{Sym}^2H$，有
   $$\mathcal Q\in\mathcal L_+ \iff \mathcal Q_{ab}\le0\quad\text{对一切 }a\ne b.$$
   而且成员关系只取决于 $\mathcal Q$ 的非对角元符号，**与 $\mathcal Q$ 作为矩阵是否半正定（$\mathcal Q\succeq0$）无关**：
   - 正向：若 $w_{ab}\ge0$ 全成立，则 $L_W=\Phi(w)$ 是对角元为邻边权和、非对角为 $-w_{ab}\le0$ 的拉普拉斯矩阵，自动满足 $L_W\succeq0$（因 $x^{\mathsf T}L_Wx=\sum_{a<b}w_{ab}(x_a-x_b)^2\ge0$）；
   - 反向存在性（半正定但出锥的初等反例）：存在 $\mathcal Q\succeq0$ 且 $\mathcal Q\in\operatorname{Sym}^2H$，但其唯一读出权重含严格负分量。显式有理反例：取 $x=(2,1,-3,0,0)^{\mathsf T}\in H$，令 $\mathcal Q=xx^{\mathsf T}$，则 $x^{\mathsf T}\mathbf1=2+1-3=0$，对任意 $v$ 有 $v^{\mathsf T}\mathcal Q v=(v^{\mathsf T}x)^2\ge0$（故 $\mathcal Q\succeq0$），但 $\mathcal Q_{12}=2\cdot1=2>0$，从而 $w_{12}=-\mathcal Q_{12}=-2<0$。
4. **T7 字典与 T10 各向同性判据的无冲突证明**：等权 $w_{ab}=w$ 时 $\Theta(w)=wL_{K_5}$，其非对角元为 $-w$（定理 J2 第 1 条读出公式给出 $w_{ab}=-(-w)=w$），其简单根 Gram 矩阵为
   $$\alpha_r^{\mathsf T}(wL_{K_5})\alpha_s=w\alpha_r^{\mathsf T}(5I_5-J_5)\alpha_s=5w\,\alpha_r^{\mathsf T}\alpha_s=5w(C_4)_{rs}$$
   （因 $\alpha_r,\alpha_s\perp\mathbf1_5$，$J_5\alpha_s=0$）。故 $w=-(\mathcal Q)_{ab}$ 的逐元字典与“简单根 Gram 矩阵 $=5wC_4$”完全一致；产生矛盾的从来不是字典本身，而是把 $cC_4$ 误写成 $cI_4$（定理 J1 第 3 条）。

**证明**。第 1 条：$\alpha_{ab}\otimes\alpha_{ab}=(e_a-e_b)(e_a-e_b)^{\mathsf T}$ 展开为 $e_ae_a^{\mathsf T}-e_ae_b^{\mathsf T}-e_be_a^{\mathsf T}+e_be_b^{\mathsf T}$，对 $a<b$ 求和立即得非对角 $-w_{ab}$、对角 $\sum_{c\ne a}w_{ac}$，且每行元素之和为 $0$。第 2 条：$\Phi$ 为同构（主模型命题 8，$\dim\operatorname{Sym}^2H=10$），非对角元相等直接给出 $-w_{ab}=\mathcal Q_{ab}$；对角元由 $\mathcal Q\mathbf1_5=0$ 自动满足 $\mathcal Q_{aa}=-\sum_{c\ne a}\mathcal Q_{ac}=\sum_{c\ne a}w_{ac}$，故等式无额外相容性障碍。迹公式：$\operatorname{tr}\mathcal Q=\operatorname{tr}L_W=\sum_a\sum_{b\ne a}w_{ab}=2\sum_{a<b}w_{ab}=20\bar w$，故 $\bar w=\frac{\operatorname{tr}\mathcal Q}{20}$（注意十类配对权重未加权的算术平均是 $\frac1{10}\sum w_{ab}=\frac{\operatorname{tr}\mathcal Q}{20}$；而通道层文稿定理 T4 中按 $d_p$ 加权的平均 $\bar w_\mathrm{T4}=\frac{\sum_pd_pw_p}{\sum_pd_p}$ 当 $d_p\equiv d$ 全等时 $\sum_pd_p=10d$，与这里的算术平均一致；若 $d_p$ 不等则按 T4 原式加权，此处引用时须指明 $d_p\equiv d$ 的等通道权情形）。第 3 条正向与反向反例如陈述中已证。第 4 条直接计算（引理 T0：$\sum_{a<b}\alpha_{ab}\otimes\alpha_{ab}=5I_5-J_5=L_{K_5}$）。$\square$

**重要一致性注记（$d_p$ 加权与无权均值）**。通道层文稿定理 T4 定义 $\bar w=\frac{\sum_pd_dw_p}{\sum_pd_p}$；本文后续定理 J5–J7 讨论十维向量 $w\in\mathbb R^{10}$ 在 $S_5$ 置换下的表示分解时，采用欧氏内积正交补分解 $\mathbb R^{10}=W_0\oplus W_1\oplus W_2$，其中 $W_0=\operatorname{span}\{\mathbf1_{10}\}$ 对应无权算术均值 $\bar w_\mathrm{arith}=\frac1{10}\sum_pw_p$。两者相容的条件正是通道层文稿命题 T3.1 的 **$d_p\equiv d$ 全等**（$S_5$ 轨道等权必要条件）；下文凡写 $\bar w$ 并涉及 $W_0$ 投影时，均明确指**算术平均** $\frac1{10}\sum_pw_p$，而在 $d_p\equiv d$ 下它与 T4 的 $\bar w$ 相同。

**精确核验**：（$w_{ab}=-\Theta_{ab}$ 有理数随机复原误差 $0$、$B^{\mathsf T}A_QB=S_\alpha\Theta S_\alpha^{\mathsf T}$ 误差 $<10^{-11}$）、（反例 $x=(2,1,-3,0,0)$ 给出 $Q\succeq0$ 与 $w_{12}=-2<0$，重建 $\Phi(w)=Q$ 精确成立）。

**不能推出什么**：定理 J2 只给出瞬时线性同构 $\Phi^{-1}$ 的显式矩阵公式，不给出 $\mathcal Q(t)$ 的动力学如何随时间演化（通道层文稿定理 T7 已强调“$\mathcal Q$ 的演化诱导 $w$ 的演化未给”），也不保证读出 $w_{ab}$ 非负。

### 1.4 定理 J3（单层焊接张量秩上界与跨窗聚合非交换定理）

**陈述**。采用主模型定义 22（五通道层流量 $x_i^{(\tau)}=(P^{(\tau)},-m^{(\tau)},I^{(\tau)},-O^{(\tau)},-R^{(\tau)})\in H$）与定义 24/28 的单层（单个原子时间层 $\tau$）支付矩阵与图拉普拉斯。在主模型主循环的原子步规则下：每一层 $\tau$ 至多执行一次主动操作（扩展操作候选之一：增殖或连接），且若该次主动操作成功，则至多发生一笔源节点 $i$ 到目标节点 $j$（$i\ne j$）的支付 $E_e>0$（否则无主动支付）。则：

1. **单层对称支付矩阵的秩 1 结构**：对称化支付矩阵 $G^{(\tau)}$（$G^{(\tau)}_{ij}=G^{(\tau)}_{ji}=E_e$ 若该层发生 $i\to j$ 成功主动支付，其余非对角与对角全为 $0$）的图拉普拉斯精确为秩 $\le1$ 矩阵：
   $$L_\mathrm{gr}^{(\tau)}=\operatorname{diag}(G^{(\tau)}\mathbf1_5)-G^{(\tau)}=E_e\,(e_i-e_j)(e_i-e_j)^{\mathsf T}$$
   （空层 $E_e=0$ 时 $L_\mathrm{gr}^{(\tau)}=0$）。
2. **单层候选焊接张量的秩上界**：定义 28 在单层 $\tau$ 取值时，$\mathcal Q^{(\tau)}:=X^{(\tau)}L_\mathrm{gr}^{(\tau)}(X^{(\tau)})^{\mathsf T}$ 满足
   $$\mathcal Q^{(\tau)}=E_e\,\bigl(x_i^{(\tau)}-x_j^{(\tau)}\bigr)\otimes\bigl(x_i^{(\tau)}-x_j^{(\tau)}\bigr),\qquad \operatorname{rank}\mathcal Q^{(\tau)}\le1.$$
   其限制到 $H$ 的秩同样 $\le1$。由于正四单纯形等边度量 $\Theta|_H=5w\operatorname{id}_H$（$w>0$）在 $H$ 上的秩为 $4$，**按定义 22/28 的单层严格口径，任何单层 $\mathcal Q^{(\tau)}$ 都不可能是正四单纯形度量，甚至不可能是任何满秩正定度量**。
3. **两种跨层聚合不等（非交换性）**：考虑窗口 $\mathcal W$ 内 $K\ge2$ 次成功主动事件 $e_1,\dots,e_K$，事件 $k$ 的有序节点对为 $(i_k,j_k)$、支付 $g_k>0$、事件发生时流量差为 $\Delta_k:=x_{i_k}^{(k)}-x_{j_k}^{(k)}\in H$。区分两种张量：
   - **逐步二次型之和（事件即时外积和）**：
     $$\mathcal Q_\mathrm{step}:=\sum_{k=1}^K g_k\,\Delta_k\Delta_k^{\mathsf T}.$$
     由于每项 $g_k\Delta_k\Delta_k^{\mathsf T}$ 半正定且秩 $\le1$，有 $0\le\operatorname{rank}\mathcal Q_\mathrm{step}\le\min(4,K)$；当且仅当 $\{\Delta_k\}_{k=1}^K$ 的线性张成等于 $H$（存在 4 个线性无关的差分向量）时 $\operatorname{rank}\mathcal Q_\mathrm{step}=4$ 且 $\mathcal Q_\mathrm{step}|_H$ 正定。若进一步 $g_k>0$ 全成立，$\mathcal Q_\mathrm{step}$ 是对称正定半正定组合，但仍须由定理 J2 检验非对角元符号是否在拉普拉斯锥 $\mathcal L_+$ 内。
   - **先合并再相乘（定义 28 窗口合并口径）**：先合并窗口内每个节点 $i$ 的总流量 $\bar x_i:=\sum_{k:\,i\in\{i_k,j_k\}}\dots$（或窗口流量时间平均 $\frac1{|\mathcal W|}\sum_{t\in\mathcal W}x_i^{(t)}$，记为 $\tilde x_i$）以及累计对称支付 $G_{ij}^{\mathcal W}=\sum_{k:\{i_k,j_k\}=\{i,j\}}g_k$，再计算 $\mathcal Q_\mathrm{merge}:=\tilde X L(G^{\mathcal W})\tilde X^{\mathsf T}=\sum_{\{i,j\}}G_{ij}^{\mathcal W}(\tilde x_i-\tilde x_j)(\tilde x_i-\tilde x_j)^{\mathsf T}$。一般地
     $$\mathcal Q_\mathrm{merge}\ne\mathcal Q_\mathrm{step},$$
     两者之差是事件序列内节点流量变化引起的交叉协变项。

**证明**。第 1 条：单层至多一条成功主动支付边 $\{i,j\}$，权重 $G_{ij}=G_{ji}=E_e$，故 $G\mathbf1_5=E_e(e_i+e_j)$，于是
$$L_\mathrm{gr}=\operatorname{diag}\bigl(E_e(e_i+e_j)\bigr)-E_e(e_ie_j^{\mathsf T}+e_je_i^{\mathsf T})=E_e\bigl(e_ie_i^{\mathsf T}-e_ie_j^{\mathsf T}-e_je_i^{\mathsf T}+e_je_j^{\mathsf T}\bigr)=E_e(e_i-e_j)(e_i-e_j)^{\mathsf T}.$$
第 2 条：代入 $L_\mathrm{gr}^{(\tau)}$ 与 $X^{\mathsf T}(e_i-e_j)=x_i^{(\tau)}-x_j^{(\tau)}$，由外积结合律立即得到外积式；非零向量外积矩阵秩为 $1$，零向量外积秩为 $0$。第 3 条：取 $K=2$、事件 $1$ 在节点 $\{1,2\}$（$\Delta_1=x_1-x_{2a}$）、事件 $2$ 在节点 $\{2,3\}$ 且节点 $2$ 的流量已从 $x_{2a}$ 变为 $x_{2b}$（$\Delta_2=x_{2b}-x_3$），合并流量取均值 $\tilde x_2=\frac{x_{2a}+x_{2b}}{2}$，则 $\mathcal Q_\mathrm{merge}=\frac12\Delta_1\Delta_1^{\mathsf T}+\dots$ 的交叉展开与 $\mathcal Q_\mathrm{step}$ 相差非零对称交叉矩阵（自检给出精确有理数实例差范数平方 $=2736\ne0$）。$\square$

**精确核验与模拟双重验证**：（200 组随机单层矩阵 `rank(Q_tau) <= 1` 全过））、（单层 $L_\mathrm{gr}$ 秩 1 矩阵恒等式、`merge_noncommutative_diff_sq_norm = 2736`）；模拟报告 §2 实测全部轨迹每一条成功建边步的单层秩最大值为 **$1$**（`single_layer_max_rank = 1`）。

**推论 J3.1（跨层合并的秩 4 可达性与正性不自动性）**。要获得秩 4 的通道层度量 $\Theta|_H$，**跨层/跨窗聚合是必要的**（单层秩 $\le1$ 永远不够）；但跨层聚合有两种不同代数对象：逐步外积和 $\mathcal Q_\mathrm{step}$ 只要 4 个独立差分方向即可满秩正定，而定义 28 的合并式 $\mathcal Q_\mathrm{merge}$ 受交叉项支配。无论哪一种，**矩阵正定 $\succeq0$ 都不蕴含读出权重 $w_{ab}$ 非负**（定理 J2 第 3 条），更不蕴含等权（T5）。

**不能推出什么**：定理 J3 不否定 $\mathcal Q_\mathrm{step}$ 或 $\mathcal Q_\mathrm{merge}$ 可作为某种平均化目标，也不证明它们会自发进入拉普拉斯锥 $\mathcal L_+$；实际上下文模拟显示它们显著偏离 $\mathcal L_+$（约一半读出权重为负）。

---

## 2 Johnson 结合方案 $J(5,2)$ 与 $S_5$ 等变反馈的 $\mathbf4/\mathbf5$ 谱分裂

### 2.1 记号与关系矩阵

把十类无序通道配对 $p=\{a,b\}\subset[5]$（$a\ne b$）看作顶点集 $V_{10}=\binom{[5]}{2}$（$\lvert V_{10}\rvert=10$）。$S_5$ 在 $[5]$ 上的自然作用诱导 $V_{10}$ 上的传递置换作用（单轨道性即通道层文稿定理 T3）。在实函数空间 $\mathbb R^{10}$ 上取标准欧氏内积 $\langle x,y\rangle=\sum_{p\in V_{10}}x_py_p$。

对任意 $p,q\in V_{10}$，交集大小 $\lvert p\cap q\rvert\in\{2,1,0\}$ 在 $S_5$ 作用下保持不变。定义三个关系矩阵 $A_0,A_1,A_2\in\mathbb R^{10\times10}$：

- $A_0=I_{10}$（$\lvert p\cap q\rvert=2$，即 $p=q$）；
- $A_1$：$(A_1)_{pq}=1$ 当且仅当 $\lvert p\cap q\rvert=1$（$q$ 与 $p$ 恰共享一个通道指标，行和 $6$），即 **Johnson 图 $J(5,2)$（线线图 $L(K_5)$，三角形图 $T(5)$）的邻接矩阵**；
- $A_2$：$(A_2)_{pq}=1$ 当且仅当 $\lvert p\cap q\rvert=0$（$p\cap q=\varnothing$，行和 $3$），即 **Petersen 图（$J(5,2)$ 的补图）的邻接矩阵**。

三者均为实对称矩阵，且 $A_0+A_1+A_2=J_{10}$（全 $1$ 矩阵）。

### 2.2 定理 J4（$J(5,2)$ 结合方案代数、不可约子空间与初等投影公式）

**陈述**。

1. **乘法表与交换性**：$A_0,A_1,A_2$ 两两交换，张成维数 $3$ 的交换结合代数（$J(5,2)$ 的 Bose–Mesner 结合方案代数），精确乘法表为
   $$A_1^2=6A_0+3A_1+4A_2,\qquad A_2^2=3A_0+A_1,\qquad A_1A_2=A_2A_1=2A_1+2A_2.$$
2. **$S_5$ 等变线性算子刻画**：线性映射 $M:\mathbb R^{10}\to\mathbb R^{10}$ 满足 $S_5$ 等变性 $M(\sigma\cdot w)=\sigma\cdot M(w)$（对一切 $\sigma\in S_5$）当且仅当存在唯一常数 $c_0,c_1,c_2\in\mathbb R$ 使
   $$M=c_0A_0+c_1A_1+c_2A_2.$$
   此外，任意 $S_5$ 等变线性算子都保持 $W_0=\operatorname{span}\{\mathbf1_{10}\}$ 及其标准正交补 $W_0^\perp=\{w:\sum_pw_p=0\}$ 不变。
3. **三个两两正交的不变不可约子空间（维数 $1,4,5$，对应 $S_5$ 实不可约表示 $\mathbf1\oplus\mathbf4\oplus\mathbf5$）**：定义
   $$W_0:=\operatorname{span}\{\mathbf1_{10}\}\quad(\dim W_0=1);$$
   $$W_1:=\left\{w\in\mathbb R^{10}:\exists v\in\mathbb R^5,\ \sum_{a=1}^5v_a=0,\ w_{ab}=v_a+v_b\ \text{对一切 }a<b\right\}\quad(\dim W_1=4);$$
   $$W_2:=\left\{w\in\mathbb R^{10}:d_a(w):=\sum_{b\ne a}w_{ab}=0\ \text{对一切 }a\in[5]\right\}\quad(\dim W_2=5),$$
   其中 $d_a(w)$ 称为 $w$ 在第 $a$ 个通道上的**星度**。

   **关键辨析**：不带零和约束 $\sum_av_a=0$ 的像空间 $U_\mathrm{plus}:=\{w_{ab}=v_a+v_b:v\in\mathbb R^5\}$ 的维数是 $5$（不是 $4$），它等于 $W_0\oplus W_1$（因 $v_a+v_b=(v_a-\bar v)+(v_b-\bar v)+2\bar v$，$\bar v=\frac15\sum v_i$，末项给出常数分量 $W_0$），包含平凡子空间 $W_0$。只有施加零均值约束 $\sum_av_a=0$ 后得到的子空间才是维数 $4$ 的 $W_1$（$\cong\mathbf4$）。同理，$W_2$ 的维数是 $5$（不是 4 也不是 6）。

   两个非平凡扇区有明确的通道几何含义：
   - $W_1\cong\mathbf4$：五通道零和标量势 $v\in H$（$\sum v_a=0$）生成的配对场 $w_{ab}=v_a+v_b$，作为 $S_5$ 表示与五通道超平面 $H$（标准表示 $\mathbf4$）同构；
   - $W_2\cong\mathbf5$：每个通道星度都为零的配对权重场 $B_\mathrm{inc}w=0$（$B_\mathrm{inc}\in\mathbb R^{5\times10}$ 为 $K_5$ 的节点—边关联矩阵），维数 $5$，与 $H$ 不等价。

4. **星度恒等式与本征值表**：对任意 $w\in\mathbb R^{10}$，有精确逐元恒等式
   $$(A_1w)_{ab}=d_a(w)+d_b(w)-2w_{ab},\qquad (Jw)_{ab}=\sum_{q\in V_{10}}w_q=\frac12\sum_{c=1}^5d_c(w),\qquad A_2w=(J_{10}-I_{10}-A_1)w.$$
   由此 $A_1,A_2$ 在 $W_0,W_1,W_2$ 上的限制均为标量，本征值表为：

   | 算子 | $W_0$（$\mathbf1$，维 1） | $W_1$（$\mathbf4$，维 4） | $W_2$（$\mathbf5$，维 5） |
   |:---|:---|:---|:---|
   | $A_0=I_{10}$ | $1$ | $1$ | $1$ |
   | $A_1$（$J(5,2)$ 邻接） | $6$ | $1$ | $-2$ |
   | $A_2$（Petersen 邻接） | $3$ | $-2$ | $1$ |
   | $A_1+A_2$（$J_{10}-I_{10}$） | $9$ | $-1$ | $-1$ |

   最后一行揭示：**在零均值子空间 $W_0^\perp=W_1\oplus W_2$ 上，对称完全图耦合 $A_1+A_2$ 等于 $-I$（它在 $\mathbf4$ 和 $\mathbf5$ 上的本征值同为 $-1$）**。因此，只含 $A_1+A_2$ 的对称邻接型反馈把 $\mathbf4$ 与 $\mathbf5$ 以同一速率同步处理，不能产生扇区谱分裂；要分裂两扇区，必须让相邻配对耦合与不相交配对耦合强度不同（即 $c_1\ne c_2$），这正是“十类配对中哪两类更亲/更疏”的区分进入动力学之处。

5. **显式正交幂等元与 $O(10)$ 初等投影公式**：投影到 $W_0,W_1,W_2$ 的正交投影矩阵的两种等价形式为
   $$E_0=\frac1{10}J_{10}=\frac1{40}(A_1-I_{10})(A_1+2I_{10}),$$
   $$E_1=\frac25I_{10}+\frac1{15}A_1-\frac4{15}A_2=-\frac1{15}(A_1-6I_{10})(A_1+2I_{10}),$$
   $$E_2=\frac12I_{10}-\frac16A_1+\frac16A_2=\frac1{24}(A_1-6I_{10})(A_1-I_{10}).$$
   它们满足 $E_r^2=E_r$、$E_rE_s=0$（$r\ne s$）、$E_0+E_1+E_2=I_{10}$、$\operatorname{tr}E_r=\dim W_r=(1,4,5)$。并且不借助 $10\times10$ 矩阵，只用通道星度即可线性时间算出：
   令 $g_a:=d_a(w)-\bar d(w)$，其中 $\bar d(w):=\frac15\sum_{a=1}^5d_a(w)=4\bar w_\mathrm{arith}(w)$（这里 $\bar w_\mathrm{arith}(w)=\frac1{10}\sum_pw_p$），则
   $$(E_1w)_{ab}=\frac{g_a+g_b}{3},\qquad (E_2w)_{ab}=w_{ab}-\bar w_\mathrm{arith}(w)-(E_1w)_{ab},\qquad (E_0w)_{ab}=\bar w_\mathrm{arith}(w).$$

**证明**。

1. **乘法表（初等组合计数）**：固定 $p\in V_{10}$，计算 $(A_\alpha A_\beta)_{pq}$ 即计数满足指定交集条件的中间配对 $r$ 的个数。因为每个位置上的值只取决于 $\lvert p\cap q\rvert$（对称性保证 $A_1A_2$ 对称，故 $A_1A_2=A_2A_1$）：
   - $A_1^2$：$p=q$ 时，$r$ 只需与 $p$ 交 1 元，共 $6$ 个；$\lvert p\cap q\rvert=1$（写 $p=\{a,b\},q=\{a,c\}$，指标 $a,b,c$ 互异）时，公共相邻的 $r$ 或者含公共端点 $a$（此时 $r=\{a,x\}$，要求 $x\ne b$ 且 $x\ne c$，在 $[5]\setminus\{a,b,c\}$ 中可选，恰 $5-3=2$ 个），或者不含 $a$ 且必须同时含 $b,c$（$r=\{b,c\}$，$1$ 个），合计 $2+1=3$ 个；$\lvert p\cap q\rvert=0$（$p=\{a,b\},q=\{c,d\}$，四个指标互异）时，$r$ 须从 $p$ 取一元、从 $q$ 取一元，共 $2\times2=4$ 个。故 $A_1^2=6I+3A_1+4A_2$。
   - $A_2^2$：$p=q$ 时与 $p$ 不相交的配对数 $\binom{3}{2}=3$；$\lvert p\cap q\rvert=1$（$p=\{a,b\},q=\{a,c\}$）时，$r$ 须同时避开 $\{a,b,c\}$，只能在余下的二元集 $\{d,e\}$ 中取 $r=\{d,e\}$，恰 $1$ 个；$\lvert p\cap q\rvert=0$ 时，$p\cup q$ 已含 4 个不同指标，$r$ 无法避开它们取到 2 个元素，故对应 $A_2$ 的计数为 $0$。故 $A_2^2=3I+A_1$。（这等价于标准强正则图参数：Petersen 图为 $\mathrm{SRG}(10,3,0,1)$、$J(5,2)$ 为 $\mathrm{SRG}(10,6,3,4)$，此处由上述计数独立证出，不引用外部文献作证明。）
   - $A_1A_2$：对角元为 $0$（没有 $r$ 既与 $p$ 交 1 元又与 $p$ 交 0 元）；$\lvert p\cap q\rvert=1$（$p=\{a,b\},q=\{a,c\}$）时，要求 $\lvert p\cap r\rvert=1$ 且 $\lvert r\cap q\rvert=0$，后者把 $r$ 限制为 $\{b,d,e\}$（$[5]\setminus\{a,c\}$）的三条边 $\{b,d\},\{b,e\},\{d,e\}$，其中前两条与 $p$ 恰交 1 元（$\{d,e\}$ 与 $p$ 不交），恰 **$2$** 个；$\lvert p\cap q\rvert=0$（$p=\{a,b\},q=\{c,d\}$）时，$\lvert r\cap q\rvert=0$ 限制 $r\subset\{a,b,e\}$（$e$ 为第 5 个指标），其中与 $p=\{a,b\}$ 恰交 1 元的是 $\{a,e\},\{b,e\}$（排除 $\{a,b\}=p$），也恰 **$2$** 个。故 $A_1A_2=A_2A_1=2A_1+2A_2$。
2. **$S_5$ 等变矩阵元刻画**：等变性给出 $M_{(\sigma p)(\sigma q)}=M_{pq}$。$S_5$ 在三类关系 $\lvert p\cap q\rvert\in\{2,1,0\}$ 上分别传递，故 $M_{pq}$ 只依赖于 $\lvert p\cap q\rvert$，从而 $M=c_0A_0+c_1A_1+c_2A_2$；唯一性由 $A_0,A_1,A_2$ 支撑互不重叠（线性无关）保证。又 $A_1\mathbf1_{10}=6\mathbf1_{10}$、$A_2\mathbf1_{10}=3\mathbf1_{10}$，故 $M\mathbf1_{10}=(c_0+6c_1+3c_2)\mathbf1_{10}$，即 $W_0$ 为不变子空间；由 $M$ 对称知 $W_0^\perp$ 亦不变。
3. **子空间维数、正交性、$S_5$ 不变性与不可约性**：
   - 维数与直和正交：映射 $\phi:v\mapsto(v_a+v_b)_{a<b}$ 为线性单射（若 $v_a+v_b=0$ 对一切 $a\ne b$ 成立，取三指标 $a,b,c$ 得 $v_a=-v_b=v_c$ 与 $v_a=-v_c$，故 $v=0$），故 $\dim U_\mathrm{plus}=5$。而 $\sum_{a<b}(v_a+v_b)=4\sum_av_a$，故 $\phi(v)\perp\mathbf1_{10}\iff\sum_av_a=0$，其约束超平面维数 $4$，经单射映成 $W_1$，故 $\dim W_1=4$。对 $w^{(1)}_{ab}=v_a+v_b\in W_1$（自动满足 $S_v=\sum v_a=0$）与 $w^{(2)}\in W_2$：
     $$\langle w^{(1)},w^{(2)}\rangle=\sum_{a<b}(v_a+v_b)w^{(2)}_{ab}=\sum_{a=1}^5v_a\,d_a(w^{(2)})=0,\qquad \langle \mathbf1_{10},w^{(2)}\rangle=\sum_{a<b}w^{(2)}_{ab}=\frac12\sum_{a=1}^5d_a(w^{(2)})=0,$$
     且 $W_0\perp W_1$（因 $\sum v_a=0$）。故三者两两正交。
   - $W_2$ 维数为 $5$：令 $d(w)=B_\mathrm{inc}w$，其中 $B_\mathrm{inc}\in\mathbb R^{5\times10}$ 的第 $a$ 行在含通道 $a$ 的 4 个配对列上取 $1$、其余取 $0$（$K_5$ 节点—边关联矩阵）。若 $\sum_{a=1}^5\lambda_a(B_\mathrm{inc})_{a,:}=\mathbf0^{\mathsf T}$，则对每条配对 $\{a,b\}$ 有 $\lambda_a+\lambda_b=0$；取 $K_5$ 中的三角形三边 $\{a,b\},\{b,c\},\{a,c\}$ 得三式相加 $2\lambda_a=0$，故 $\lambda_a=0$。因此 5 行线性无关，$\operatorname{rank}B_\mathrm{inc}=5$，于是 $\dim W_2=\dim\ker B_\mathrm{inc}=10-5=5$。维数总和 $1+4+5=10$，故 $\mathbb R^{10}=W_0\oplus W_1\oplus W_2$（正交直和）。三个子空间的 $S_5$ 不变性由定义直接保持（置换通道只重排 $v_a$、$w_{ab}$ 或重命名 $d_a$）。
   - **不可约性（Burnside 特征标内积精确证明）**：用 $S_5$ 的 7 个共轭类（按循环型键对齐计算，全部 120 个置换直接枚举核验）列出三个特征标：$V_{10}$ 边置换表示特征标 $\chi_{V_{10}}(\sigma)=\#\{p\in V_{10}:\sigma(p)=p\}$，$W_0$ 平凡特征标 $\chi_0(\sigma)\equiv1$，$W_1$ 标准表示特征标 $\chi_{H}(\sigma)=\operatorname{tr}_{H}(\sigma)=\#\{a:\sigma(a)=a\}-1$（因为 $\mathbb R^5=\mathbb R\mathbf1\oplus H$）。由正交补关系得 $W_2$ 的特征标 $\chi_{W_2}=\chi_{V_{10}}-\chi_0-\chi_H$，其逐类精确整数值如下表（循环型写为 $(\ell_1,\dots)$）：

     | 循环型 | 类大小 $\lvert C\rvert$ | $\chi_{V_{10}}$ | $\chi_0$ | $\chi_H$ | $\chi_{W_2}=\chi_{V_{10}}-\chi_0-\chi_H$ |
     |:---|:---|:---|:---|:---|:---|
     | $(1,1,1,1,1)$ | $1$ | $10$ | $1$ | $4$ | $5$ |
     | $(2,1,1,1)$ | $10$ | $4$ | $1$ | $2$ | $1$ |
     | $(2,2,1)$ | $15$ | $2$ | $1$ | $0$ | $1$ |
     | $(3,1,1)$ | $20$ | $1$ | $1$ | $1$ | $-1$ |
     | $(3,2)$ | $20$ | $1$ | $1$ | $-1$ | $1$ |
     | $(4,1)$ | $30$ | $0$ | $1$ | $0$ | $-1$ |
     | $(5)$ | $24$ | $0$ | $1$ | $-1$ | $0$ |

     由特征标第一正交关系直接代入类大小计算内积 $\langle\chi,\psi\rangle=\frac1{120}\sum_C\lvert C\rvert\chi(C)\psi(C)$，得精确结果：
     $$\langle\chi_H,\chi_H\rangle=\frac{1\cdot16+10\cdot4+15\cdot0+20\cdot1+20\cdot1+30\cdot0+24\cdot1}{120}=\frac{120}{120}=1,$$
     $$\langle\chi_{W_2},\chi_{W_2}\rangle=\frac{1\cdot25+10\cdot1+15\cdot1+20\cdot1+20\cdot1+30\cdot1+24\cdot0}{120}=\frac{120}{120}=1,$$
     $$\langle\chi_0,\chi_{W_2}\rangle=\frac{5+10+15-20+20-30+0}{120}=0,\qquad \langle\chi_H,\chi_{W_2}\rangle=\frac{20+20+0-20-20+0+0}{120}=0.$$
     （以及显然 $\langle\chi_0,\chi_H\rangle=0$，$\langle\chi_0,\chi_0\rangle=1$。）实正交表示的特征标内积等于其不可约分量重数平方和 $\sum_i m_i^2$，内积为 $1$ 当且仅当该表示为**单一不可约表示**。因此 $W_0\cong\mathbf1$、$W_1\cong\mathbf4$（$H$ 的标准表示）、$W_2\cong\mathbf5$ 三者均为不可约，且两两正交（故互不等价）。此外 $\langle\chi_{V_{10}},\chi_{V_{10}}\rangle=3$ 也与分解 $\mathbf1\oplus\mathbf4\oplus\mathbf5$（三重 multiplicity-free 直和）一致。$\square$
4. **星度恒等式与本征值**：与 $\{a,b\}$ 交恰 1 元的配对分为含 $a$ 不含 $b$ 的 3 个配对与含 $b$ 不含 $a$ 的 3 个配对，故 $(A_1w)_{ab}=\sum_{c\ne a,b}w_{ac}+\sum_{c\ne a,b}w_{bc}=(d_a(w)-w_{ab})+(d_b(w)-w_{ab})=d_a(w)+d_b(w)-2w_{ab}$。又 $(Jw)_{ab}=\sum_{q}w_q$（与 $a,b$ 无关），且 $\sum_{c}d_c(w)=\sum_{c}\sum_{e\ne c}w_{ce}=2\sum_{q}w_q$。由 $A_2=J_{10}-I_{10}-A_1$ 逐扇区代入：
   - 在 $W_0$（$w=c\mathbf1_{10}$）上：$d_a=4c$，$(A_1w)_{ab}=4c+4c-2c=6c$，$(Jw)_{ab}=10c$，$(A_2w)_{ab}=10c-c-6c=3c$；
   - 在 $W_1$（$w_{ab}=v_a+v_b$，$S_v=\sum v_a=0$）上：$d_a(w)=\sum_{b\ne a}(v_a+v_b)=4v_a+(S_v-v_a)=3v_a$（因 $S_v=0$），故 $(A_1w)_{ab}=3v_a+3v_b-2(v_a+v_b)=v_a+v_b=w_{ab}$，而 $(Jw)_{ab}=4S_v=0$，从而 $(A_2w)_{ab}=0-w_{ab}-w_{ab}=-2w_{ab}$；
   - 在 $W_2$（$d_a(w)=0$ 全成立）上：$(A_1w)_{ab}=0+0-2w_{ab}=-2w_{ab}$，且 $(Jw)_{ab}=\frac12\sum_cd_c=0$，故 $(A_2w)_{ab}=0-w_{ab}-(-2w_{ab})=w_{ab}$。
   $A_1$ 的三个本征值 $6,1,-2$ 两两不同且 $\mathbb R^{10}=W_0\oplus W_1\oplus W_2$ 为 $A_1$ 的正交谱分解，故最小多项式无重根，由 Lagrange 插值给出正交投影算子 $E_0=\frac1{40}(A_1-I)(A_1+2I)$、$E_1=-\frac1{15}(A_1-6I)(A_1+2I)$、$E_2=\frac1{24}(A_1-6I)(A_1-I)$。代入 $A_1^2=6I+3A_1+4A_2$ 逐项化简（已用有理数矩阵乘法逐元素断言相等）即得线性组合式，幂等、正交与迹性质由正交投影定义立即成立。
   初等投影公式证明：对 $g_a=d_a(w)-\bar d$，因 $\bar d=\frac15\sum_cd_c(w)=4\bar w_\mathrm{arith}$，故 $\sum_ag_a=0$。定义 $\tilde u_{ab}:=\frac{g_a+g_b}{3}$，则 $\tilde u$ 属于 $W_1$（其势参数 $u_a=g_a/3$ 满足 $\sum_au_a=0$），其通道星度为 $\tilde d_a(\tilde u)=3u_a+S_u=g_a$（沿用上面 $W_1$ 的 $d_a$ 公式，$S_u=0$）。令 $r:=w-\bar w_\mathrm{arith}\mathbf1_{10}-\tilde u$，则 $r$ 的每个通道星度为
   $$d_a(r)=d_a(w)-4\bar w_\mathrm{arith}-g_a=d_a(w)-\bar d-\bigl(d_a(w)-\bar d\bigr)=0\quad(\forall a),$$
   故 $r\in W_2$；同时 $\sum_p r_p=\sum_pw_p-10\bar w_\mathrm{arith}-\sum_p\tilde u_p=0-0=0$（自洽验证），且 $\tilde u\perp\mathbf1_{10},\tilde u\perp r$（由正交分解唯一性），故 $\tilde u=E_1w$、$r=E_2w$，即得初等公式。$\square$

**精确核验**：（乘法表、幂等元与迹 $(1,4,5)$、本征值表、120 个 $S_5$ 置换等变核验、初等公式与矩阵 $E_rw$ 在不去均值 $w$ 上精确相等）、（$\langle\chi_H,\chi_H\rangle=1,\langle\chi_{W_2},\chi_{W_2}\rangle=1,\langle\chi_{W_2},\chi_0\rangle=0,\langle\chi_{W_2},\chi_H\rangle=0$ 全部有理数精确断言）。

**不能推出什么**：定理 J4 只给出十维权重空间在 $S_5$ 下的表示分解和投影代数，本身不规定通道权重 $w_p$ 的演化方程，也不把通道 $H$（4 维）与权重空间 $W_1$（4 维）在动力学上自动等同——二者只是作为 $S_5$ 表示同构（都对应标准表示 $\mathbf4$），具体桥接映射须显式给出。

### 2.3 定理 J5（$S_5$ 等变线性反馈的两扇区弛豫系数与标量不可分裂定理）

**陈述**。考虑**候选接口构造**：在通道层配对权重 $w\in\mathbb R^{10}$ 上引入 $S_5$ 等变线性反馈算子 $M_\mathrm{fb}=c_0A_0+c_1A_1+c_2A_2$（$c_0,c_1,c_2\in\mathbb R$，候选参数，非主模型既有常数）。

1. **两扇区有效弛豫系数**：$M_\mathrm{fb}$ 在 $W_0,W_1,W_2$ 上的限制分别为标量 $\mu_0,\mu_{\mathbf4},\mu_{\mathbf5}$，精确公式为
   $$\mu_0=c_0+6c_1+3c_2,\qquad \mu_{\mathbf4}=c_0+c_1-2c_2,\qquad \mu_{\mathbf5}=c_0-2c_1+c_2.$$
   对任意指定三元组 $(\mu_0,\mu_{\mathbf4},\mu_{\mathbf5})\in\mathbb R^3$，映射 $(c_0,c_1,c_2)\mapsto(\mu_0,\mu_{\mathbf4},\mu_{\mathbf5})$ 是 $\mathbb R^3\to\mathbb R^3$ 的线性同构（行列式 $-30\ne0$），故三个扇区的弛豫系数可以**完全独立地任意指定**。
2. **$\mu_{\mathbf4}\ne\mu_{\mathbf5}$ 的 $c_1=0$ 显式参数族**：若只要求指定两个非平凡扇区的弛豫系数 $(\mu_{\mathbf4},\mu_{\mathbf5})$（例如零均值驱动下 $\mu_0$ 不进入动力学），只需取 $c_1=0$，并令
   $$c_2=\frac{\mu_{\mathbf5}-\mu_{\mathbf4}}{3},\qquad c_0=\frac{\mu_{\mathbf4}+2\mu_{\mathbf5}}{3},$$
   则自动满足 $\mu_{\mathbf4}=c_0-2c_2$ 与 $\mu_{\mathbf5}=c_0+c_2$。
3. **标量反馈不可分裂定理（对定理 T4 的统一解释）**：若反馈算子为**标量乘单位算子** $M=\kappa I_{10}$（特别地，定理 T4 的作用在 $u_p=w_p-\bar w$ 上的标量 Volterra 反馈 $M_\mathrm{T4}=\lambda_\mathrm{avg}I$ 即属此类），则 $\mu_{\mathbf4}=\mu_{\mathbf5}=\kappa$，$\mathbf4$ 与 $\mathbf5$ 两扇区严格同步衰减或同步振荡；同样，纯对称完全图耦合 $M=c_0I+c_s(A_1+A_2)$ 在 $W_0^\perp$ 上也给出 $\mu_{\mathbf4}=\mu_{\mathbf5}=c_0-c_s$，仍然**不能分裂 $\mathbf4$ 与 $\mathbf5$**。
   反之，$\mu_{\mathbf4}\ne\mu_{\mathbf5}$ 当且仅当 $c_1\ne c_2$，此时两个扇区在记忆核反馈下具有不同的传递函数与弛豫/振荡特征（详见定理 J6、J7）。

**证明**。第 1 条由定理 J4 第 4 条本征值表线性叠加直接得到；行列式
$$\det\begin{pmatrix}1&6&3\\1&1&-2\\1&-2&1\end{pmatrix}=1\cdot(1-4)-6\cdot(1+2)+3\cdot(-2-1)=-3-18-9=-30\ne0,$$
故可逆。第 2 条代入 $c_1=0$ 检验 $c_0-2c_2=\frac{\mu_{\mathbf4}+2\mu_{\mathbf5}-2\mu_{\mathbf5}+2\mu_{\mathbf4}}{3}=\mu_{\mathbf4}$，$c_0+c_2=\frac{\mu_{\mathbf4}+2\mu_{\mathbf5}+\mu_{\mathbf5}-\mu_{\mathbf4}}{3}=\mu_{\mathbf5}$。第 3 条：$c_2=c_1$ 时 $\mu_{\mathbf4}-\mu_{\mathbf5}=3(c_1-c_2)=0$；标量 $M=\kappa I$ 显然 $\mu_{\mathbf4}=\mu_{\mathbf5}=\kappa$；对 $M=c_0I+c_s(A_1+A_2)$，$(A_1+A_2)|_{W_0^\perp}=-I$，故 $\mu_{\mathbf4}=\mu_{\mathbf5}=c_0-c_s$。$\square$

**正性保持前提的严格衔接（不破坏定理 T4 的 $w_p>0$ 条件）**：定理 J5 是线性代数定理，对任意实系数 $(c_0,c_1,c_2)$ 成立；但若要把 $M_\mathrm{fb}$ 接入要求 $w_p(t)>0$ 的动力学（对照定理 T4），必须另外保证轨道不穿越边界 $w_p=0$。定理 J7 第 3 条给出**显式充分正性判据**（通过幅度参数 $\eta\in(0,1)$ 和三角不等式直接保证 $w_p(t)\ge(1-\eta)\bar w>0$）。

**精确核验**：（随机 $(c_0,c_1,c_2)$ 下 $\mu_{\mathbf4},\mu_{\mathbf5}$ 公式及 $c_1=0$ 参数化验证）、（$\mu_{\mathbf4}\ne\mu_{\mathbf5}$ 下谱重心分裂与参数实现断言）。

**不能推出什么**：不能由定理 J5 推出 CQM 的通道层真实反馈矩阵必然等于 $M_\mathrm{fb}$，也不能推出 $\mu_{\mathbf4},\mu_{\mathbf5}$ 的具体数值；它们只是把“$S_5$ 等变 + 区分十类配对交叠关系”这一最小对称假设转化为线性算子后所允许的最一般形式。

---

## 3 Volterra 正实记忆核、准周期驱动与静态平衡排除

### 3.1 设定与传递函数

设平均化核取通道层文稿定理 T4 的**最简可执行正实指数核子类**（**既有定义**，非 $K_\mathrm{post}$）：
$$\mathcal K(t)=\sum_{a=1}^{M}\frac{w_a}{\tau_a}e^{-t/\tau_a},\qquad w_a>0,\quad \sum_{a=1}^{M}w_a=1,\quad \tau_a>0,$$
满足 $\mathcal K(t)>0$（$t>0$）与 $\int_0^\infty\mathcal K(t)\,dt=\sum_aw_a=1$。记其 Laplace 变换为
$$\widehat{\mathcal K}(s)=\int_0^\infty e^{-st}\mathcal K(t)\,dt=\sum_{a=1}^{M}\frac{w_a}{1+s\tau_a}=\frac{N(s)}{D(s)},\qquad D(s)=\prod_{a=1}^{M}(1+s\tau_a),$$
其中 $N(s)=\sum_{a=1}^M w_a\prod_{b\ne a}(1+s\tau_b)$，$\deg N\le M-1$。设反馈强度 $\lambda_\mathrm{avg}>0$，子空间有效反馈系数 $\mu\in\mathbb R$（$\mu\ne0$），记标量传递分母函数
$$H_\mu(s):=s+\lambda_\mathrm{avg}\mu\,\widehat{\mathcal K}(s),\qquad P_\mu(s):=sD(s)+\lambda_\mathrm{avg}\mu N(s),$$
在 $D(s)\ne0$ 处有 $H_\mu(s)=P_\mu(s)/D(s)$。$\deg P_\mu=M+1$（首项系数 $\prod_{a=1}^M\tau_a>0$）。

### 3.2 定理 J6（Volterra 平均化的稳定性、准周期响应谱与静态排除）

**陈述**。考虑 $\mathbb R^{10}$ 值 Volterra 积分微分方程（**候选动力学形式**，与定理 T4 同族但含外加驱动 $f$）：
$$\dot u(t)=-\lambda_\mathrm{avg}\int_0^t\mathcal K(t-t')\,M_\mathrm{fb}u(t')\,dt'+f(t),\qquad u(0)=u_0.$$
设 $M_\mathrm{fb}=c_0A_0+c_1A_1+c_2A_2$ 为定理 J5 的 $S_5$ 等变反馈算子，其在 $W_1,W_2$ 上的本征值分别记为 $\mu_{\mathbf4},\mu_{\mathbf5}$，并设 $\mu_{\mathbf4}>0$、$\mu_{\mathbf5}>0$，驱动满足零均值条件 $\mathbf1_{10}^{\mathsf T}f(t)=0$。对 $u$ 作正交投影分解 $u(t)=u^{(\mathbf4)}(t)+u^{(\mathbf5)}(t)$（$u^{(\mathbf4)}=E_1u\in W_1$，$u^{(\mathbf5)}=E_2u\in W_2$），两边作用 $E_1,E_2$ 得到两个**完全解耦的向量值 Volterra 方程**（下式中 $r\in\{\mathbf4,\mathbf5\}$ 标记扇区，$\mu_r$ 取对应本征值）：
$$\dot u^{(r)}(t)=-\lambda_\mathrm{avg}\mu_r\int_0^t\mathcal K(t-t')u^{(r)}(t')\,dt'+f^{(r)}(t),\qquad u^{(r)}(0)=E_ru_0,$$
其中 $f^{(r)}:=E_rf\in W_r$。由 $\mathbf1_{10}^{\mathsf T}f=0$ 与 $M_\mathrm{fb}$ 保持 $W_0^\perp$，解自动满足 $u(t)\in W_0^\perp$（对一切 $t\ge0$）。

每个扇区方程对各坐标分量都是**同一标量核乘以同一标量系数 $\mu_r$ 的卷积**，其传递特性完全由标量函数 $H_\mu(s)=s+\lambda_\mathrm{avg}\mu\widehat{\mathcal K}(s)$（$\mu\in\{\mu_{\mathbf4},\mu_{\mathbf5}\}$）决定，且与下述单标量方程
$$\dot v(t)=-\lambda_\mathrm{avg}\mu\int_0^t\mathcal K(t-t')v(t')\,dt'+s(t),\qquad v(0)=v_0\in\mathbb R$$
严格同构（向量值解即为同一标量脉冲响应核分别与各坐标分量卷积）。以下对标量方程陈述五条结论，向量情形由逐分量线性叠加直接继承：

1. **闭右半平面严格正性与指数衰减脉冲响应**：对一切 $\mu>0$，在闭右半平面 $s=\sigma+i\omega$（$\sigma\ge0$）上有严格不等式
   $$\operatorname{Re}H_\mu(\sigma+i\omega)=\sigma+\lambda_\mathrm{avg}\mu\sum_{a=1}^{M}\frac{w_a(1+\sigma\tau_a)}{(1+\sigma\tau_a)^2+(\omega\tau_a)^2}>0.$$
   记脉冲响应核的 Laplace 变换为 $G_\mu(s):=\frac{1}{H_\mu(s)}=\frac{D(s)}{P_\mu(s)}$。则 $G_\mu(s)$ 为严格真分式（$\deg D=M<\deg P_\mu=M+1$），其全部极点（计重数）均为有限个且实部严格小于零。因此存在常数 $\gamma_\mu>0$ 与 $C_g>0$，使其逆 Laplace 变换 $g_\mu(t)=\mathcal L^{-1}[G_\mu(s)]$ 满足指数衰减界
   $$\lvert g_\mu(t)\rvert\le C_g e^{-\gamma_\mu t}\qquad(\text{对一切 }t\ge0),\qquad g_\mu(0)=1,$$
   且 $\int_0^\infty g_\mu(t)\,dt=G_\mu(0)=\frac{1}{\lambda_\mathrm{avg}\mu}$。若 $\tau_a$ 两两不同，则 $D$ 与 $P_\mu$ 无公共根，$G_\mu$ 的极点集恰等于 $P_\mu$ 的全部 $M+1$ 个根（计重数）。

2. **单指数特例的精确二阶常微分方程等价**：当 $M=1$（$\mathcal K(t)=\frac1{\tau}e^{-t/\tau}$，$w_1=1$，$\tau>0$）且驱动 $s(t)$ 连续可微时，原 Volterra 方程与二阶线性常微分方程
   $$\tau\ddot v(t)+\dot v(t)+\lambda_\mathrm{avg}\mu\,v(t)=\tau\dot s(t)+s(t)$$
   在初始条件 $v(0)=v_0$、$\dot v(0)=s(0)$ 下严格等价。此时 $H_\mu(s)=\frac{\tau s^2+s+\lambda_\mathrm{avg}\mu}{1+s\tau}$，二次分母的根 $s_\pm=\frac{-1\pm\sqrt{1-4\lambda_\mathrm{avg}\mu\tau}}{2\tau}$ 在欠阻尼（$4\lambda_\mathrm{avg}\mu\tau>1$）时实部均为 $-\frac1{2\tau}<0$（包络衰减率 $1/(2\tau)$ 与 $\lambda_\mathrm{avg}\mu$ 无关，与通道层文稿 §5.2 一致），在过阻尼或临界阻尼时两根均为负实数（同样严格渐近稳定）。

3. **单频与多频准周期驱动的稳态精确极限**：设实驱动为非零频简谐叠加
   $$s(t)=\operatorname{Re}\Bigl(\sum_{\rho=1}^{R}S_\rho e^{i\omega_\rho t}\Bigr),\qquad \omega_\rho>0,\quad \omega_\rho\ne\omega_{\rho'}\ (\rho\ne\rho'),$$
   其中 $S_\rho\in\mathbb C$。则解 $v(t)$ 唯一分解为 $v(t)=v_\mathrm{ss}(t)+v_\mathrm{tr}(t)$，其中稳态部分严格为
   $$v_\mathrm{ss}(t)=\operatorname{Re}\Bigl(\sum_{\rho=1}^{R}\frac{S_\rho}{H_\mu(i\omega_\rho)}e^{i\omega_\rho t}\Bigr),$$
   瞬态部分满足 $\lvert v_\mathrm{tr}(t)\rvert\le C\,e^{-\gamma_\mu t}\to0$（$t\to\infty$，常数 $C$ 与 $t$ 无关）。从而：

   - **一阶时间平均严格为零**：
     $$\lim_{T\to\infty}\frac1T\int_0^Tv(t)\,dt=0.$$
     推论到通道层权重：若 $w(t)=\bar w\mathbf1_{10}+u(t)$（$\bar w$ 为初始算术均值），则 $\lim_{T\to\infty}\frac1T\int_0^T w(t)\,dt=\bar w\mathbf1_{10}$。
   - **二阶时间平均严格非零且谱线精确**：记时间平均 $\langle X\rangle:=\lim_{T\to\infty}\frac1T\int_0^TX(t)\,dt$，在 $\omega_\rho>0$ 两两不等条件下（**不要求在有理数域 $\mathbb Q$ 上线性无关**）：
     $$\bigl\langle v_\mathrm{ss}(t)^2\bigr\rangle=\frac12\sum_{\rho=1}^{R}\frac{\lvert S_\rho\rvert^2}{\lvert H_\mu(i\omega_\rho)\rvert^2},\qquad \langle v(t)^2\rangle=\langle v_\mathrm{ss}(t)^2\rangle.$$
     只要存在某个 $S_\rho\ne0$，就有 $\langle v(t)^2\rangle>0$。
   - **向量扇区版本**：在 $W_r$ 扇区（$r\in\{\mathbf4,\mathbf5\}$）上，若驱动 $f^{(r)}(t)=\operatorname{Re}\sum_{\rho}S_\rho^{(r)}e^{i\omega_\rho t}$（$S_\rho^{(r)}\in W_r$ 为常向量），则稳态解为
     $$u^{(r)}_\mathrm{ss}(t)=\operatorname{Re}\sum_{\rho}\frac{S_\rho^{(r)}}{H_{\mu_r}(i\omega_\rho)}e^{i\omega_\rho t},$$
     且分量二阶矩的时间平均满足精确公式
     $$\Bigl\langle\frac1{10}\sum_{p\in V_{10}}\bigl(u^{(r)}_\mathrm{ss}(t)\bigr)_p^2\Bigr\rangle=\frac{1}{20}\sum_{\rho=1}^{R}\frac{\|S_\rho^{(r)}\|^2}{\lvert H_{\mu_r}(i\omega_\rho)\rvert^2}.$$

4. **静态平衡排除定理（解释 T36 $\phi_\infty=0$ 及为何纯静态反馈不能维持差异）**：
   - 对常值标量驱动 $s(t)\equiv s_0$（或常向量 $f(t)\equiv f_0$）且 $\mu>0$，系统存在唯一静态平衡 $v_\mathrm{st}=\frac{s_0}{\lambda_\mathrm{avg}\mu}$（向量情形在 $W_r$ 上为 $u_\mathrm{st}^{(r)}=\frac{1}{\lambda_\mathrm{avg}\mu_r}f^{(r)}$），它全局指数吸引：一切解满足 $v(t)-v_\mathrm{st}=O(e^{-\gamma_\mu t})\to0$。特别地，当 $f_0=0$（无外加驱动）且均值 $\bar w$ 守恒时，$u(t)\to0$、$w_p(t)\to\bar w$ 趋于全等（与定理 T36 在无直流外部维持下 $\phi_\infty=0$ 一致）。
   - 若实驱动 $s(t)$ 为非零频简谐叠加（如第 3 条且至少一个 $S_\rho\ne0$），则系统**不存在任何常数静态平衡解**，其渐近轨道是围绕零均值中心振幅非零的准周期曲线。

5. **负反馈系数反号（$\mu<0$）必然指数失稳定理**：若 $\mu<0$，记 $\kappa:=-\lambda_\mathrm{avg}\mu>0$，则对任意 $\lambda_\mathrm{avg}>0$ 与任意正实核参数 $w_a,\tau_a$：
   - 实变量函数 $H_\mu(\xi)=\xi-\kappa\widehat{\mathcal K}(\xi)$ 在 $[0,+\infty)$ 上严格单调递增（导数 $H_\mu'(\xi)=1+\kappa\sum_{a=1}^M\frac{w_a\tau_a}{(1+\xi\tau_a)^2}>1>0$），且 $H_\mu(0)=-\kappa<0$、$\lim_{\xi\to+\infty}H_\mu(\xi)=+\infty$，故存在**唯一正实零点 $s_*>0$**。
   - 由于 $s_*>0$ 时 $D(s_*)=\prod(1+s_*\tau_a)>0$，有 $P_\mu(s_*)=D(s_*)H_\mu(s_*)=0$ 且 $D(s_*)\ne0$，即 $s_*$ 是 $G_\mu(s)=\frac{D(s)}{P_\mu(s)}$ 的正实极点（故所有极点中的最大实部满足 $\sigma_{\max}:=\max_j\operatorname{Re}s_j\ge s_*>0$）。
   - 脉冲响应满足指数发散率估计 $\limsup_{t\to\infty}\frac{\ln\lvert g_\mu(t)\rvert}{t}\ge\sigma_{\max}\ge s_*>0$，从而以该扇区非零初始偏离 $u_0^{(r)}\ne0$（使其初值投影对应坐标不为零）出发的齐次解随时间无界指数增长。系统**对任意小的正 $\lambda_\mathrm{avg}$ 都发生指数失稳**。

**证明**。

1. 对 $s=\sigma+i\omega$（$\sigma\ge0$），复数倒数展开给出
   $$\operatorname{Re}\frac{1}{1+s\tau_a}=\frac{1+\sigma\tau_a}{(1+\sigma\tau_a)^2+(\omega\tau_a)^2}>0$$
   （分子 $1+\sigma\tau_a\ge1>0$，分母严格为正）。乘以 $w_a>0$ 对 $a=1,\dots,M$ 求和得 $\operatorname{Re}\widehat{\mathcal K}(s)>0$，故 $\operatorname{Re}H_\mu(s)=\sigma+\lambda_\mathrm{avg}\mu\operatorname{Re}\widehat{\mathcal K}(s)>0$。于是 $H_\mu$ 在闭右半平面无零点，$G_\mu(s)=\frac{D(s)}{P_\mu(s)}$ 约去公因子后的极点全部位于开左半平面。又因 $G_\mu$ 是严格真分式，$g_\mu(t)=\mathcal L^{-1}[G_\mu(s)]$ 不含 Dirac $\delta$ 项且连续。由初值定理得 $g_\mu(0)=\lim_{s\to\infty}sG_\mu(s)=1$；又因下述指数衰减保证积分绝对收敛，$G_\mu(0)=\int_0^\infty g_\mu(t)dt=\frac{1}{\lambda_\mathrm{avg}\mu}$。
   设 $G_\mu$ 的全部（相消后的）极点为 $s_1,\dots,s_L$，重数 $m_1,\dots,m_L$，令 $\gamma_0:=\min_{1\le j\le L}(-\operatorname{Re}s_j)>0$。部分分式展开为 $G_\mu(s)=\sum_{j=1}^L\sum_{k=1}^{m_j}\frac{c_{jk}}{(s-s_j)^k}$，逆 Laplace 给出
   $$g_\mu(t)=\sum_{j=1}^L\sum_{k=1}^{m_j}\frac{c_{jk}}{(k-1)!}t^{k-1}e^{s_jt}.$$
   取 $\gamma_\mu:=\gamma_0/2>0$，因 $t^{k-1}e^{-\gamma_0 t/2}$ 在 $t\ge0$ 有界，存在统一常数 $C_g>0$ 使 $\lvert g_\mu(t)\rvert\le C_ge^{-\gamma_\mu t}$。若 $\tau_a$ 两两不同，对 $s=-1/\tau_c$ 有 $N(-1/\tau_c)=w_c\prod_{b\ne c}(1-\tau_b/\tau_c)\ne0$（同定理 T4 第 5 条证明），故 $P_\mu(-1/\tau_c)=\lambda_\mathrm{avg}\mu N(-1/\tau_c)\ne0$，即 $D$ 与 $P_\mu$ 无公共根，极点集恰为 $P_\mu$ 的全部根（计重数）。

2. 记 $\widehat v(s)=\mathcal L[v](s)$、$\widehat s(s)=\mathcal L[s](s)$。对 $M=1$，原 Volterra 方程两边取 Laplace 变换，由卷积定理得
   $$\Bigl(s+\frac{\lambda_\mathrm{avg}\mu}{1+s\tau}\Bigr)\widehat v(s)=v_0+\widehat s(s).$$
   两边同乘 $1+s\tau$，整理为
   $$(\tau s^2+s+\lambda_\mathrm{avg}\mu)\widehat v(s)=(1+s\tau)v_0+(1+s\tau)\widehat s(s).$$
   另一方面，对二阶方程 $\tau\ddot v+\dot v+\lambda_\mathrm{avg}\mu v=\tau\dot s+s$ 用分部积分 Laplace 变换公式 $\mathcal L[\dot v]=s\widehat v-v_0$、$\mathcal L[\ddot v]=s^2\widehat v-sv_0-\dot v(0)$ 与 $\mathcal L[\dot s]=s\widehat s-s(0)$，代入初值 $\dot v(0)=s(0)$，左端为 $(\tau s^2+s+\lambda_\mathrm{avg}\mu)\widehat v-(1+s\tau)v_0-\tau s(0)$，右端为 $(1+s\tau)\widehat s-\tau s(0)$。两边同时消去 $-\tau s(0)$ 并移项，得到的 $\widehat v(s)$ 满足与上面完全相同的代数方程。由逆 Laplace 变换唯一性，两初值问题等价。特征方程 $\tau s^2+s+\lambda_\mathrm{avg}\mu=0$ 的根：当 $1-4\lambda_\mathrm{avg}\mu\tau<0$ 时为共轭复数，实部均为 $-\frac1{2\tau}$；当 $1-4\lambda_\mathrm{avg}\mu\tau\ge0$ 时 $0\le\sqrt{1-4\lambda_\mathrm{avg}\mu\tau}<1$（因 $\lambda_\mathrm{avg}\mu\tau>0$），两根 $s_-<s_+$ 均为负实数。两种情形下两根实部均严格小于 $0$。

3. 由第 1 条 $g_\mu(t)$ 指数衰减且 $\widehat v(s)=v_0G_\mu(s)+G_\mu(s)\widehat s(s)$，对应时域卷积表示
   $$v(t)=v_0g_\mu(t)+\int_0^tg_\mu(\tau)s(t-\tau)\,d\tau.$$
   考虑复值信号 $\tilde s(t)=\sum_{\rho=1}^R S_\rho e^{i\omega_\rho t}$（其实部即 $s(t)$），定义复值函数
   $$\tilde v(t):=v_0g_\mu(t)+\int_0^tg_\mu(\tau)\tilde s(t-\tau)\,d\tau.$$
   由 $G_\mu(s)=1/H_\mu(s)$，对 $\tilde v$ 取 Laplace 变换得 $\mathcal L[\tilde v](s)=v_0G_\mu(s)+G_\mu(s)\mathcal L[\tilde s](s)$，两边乘以 $H_\mu(s)$ 即 $s\mathcal L[\tilde v](s)-\tilde v(0)=-\lambda_\mathrm{avg}\mu\widehat{\mathcal K}(s)\mathcal L[\tilde v](s)+\mathcal L[\tilde s](s)$，且 $\tilde v(0)=v_0g_\mu(0)+0=v_0$。故 $\tilde v$ 满足以 $\tilde s$ 为驱动、同一实初值 $v_0$ 的复值 Volterra 方程；对该方程两端取实部（因 $\lambda_\mathrm{avg},\mu,\mathcal K$ 均为实数）知 $v(t):=\operatorname{Re}\tilde v(t)$ 满足原实方程与初值 $v(0)=v_0$，由解的唯一性成立。

   计算单个频率分量的卷积积分：
   $$\int_0^tg_\mu(\tau)S_\rho e^{i\omega_\rho(t-\tau)}\,d\tau=S_\rho e^{i\omega_\rho t}\int_0^\infty g_\mu(\tau)e^{-i\omega_\rho\tau}\,d\tau-S_\rho e^{i\omega_\rho t}\int_t^\infty g_\mu(\tau)e^{-i\omega_\rho\tau}\,d\tau.$$
   第一个积分由绝对收敛性及 Laplace 积分与有理函数 $G_\mu$ 在 $\operatorname{Re}s\ge0$ 内的重合性等于 $G_\mu(i\omega_\rho)=\frac{1}{H_\mu(i\omega_\rho)}$；记第二个尾积分为 $r_\rho(t):=S_\rho e^{i\omega_\rho t}\int_t^\infty g_\mu(\tau)e^{-i\omega_\rho\tau}d\tau$，其模满足
   $$\lvert r_\rho(t)\rvert\le\lvert S_\rho\rvert C_g\int_t^\infty e^{-\gamma_\mu\tau}\,d\tau=\frac{\lvert S_\rho\rvert C_g}{\gamma_\mu}e^{-\gamma_\mu t}.$$
   对 $\rho=1,\dots,R$ 求和取实部，并记 $v_\mathrm{tr}(t):=\operatorname{Re}\bigl(v_0g_\mu(t)-\sum_{\rho=1}^Rr_\rho(t)\bigr)$，立即得 $v(t)=v_\mathrm{ss}(t)+v_\mathrm{tr}(t)$ 及瞬态估计（取 $C:=C_g(\lvert v_0\rvert+\gamma_\mu^{-1}\sum_\rho\lvert S_\rho\rvert)$）。

   - 一阶时间平均：对 $\omega\ne0$，
     $$\Bigl\lvert\frac1T\int_0^Te^{i\omega t}\,dt\Bigr\rvert=\frac{\lvert e^{i\omega T}-1\rvert}{\lvert\omega\rvert T}\le\frac{2}{\lvert\omega\rvert T}\to0\quad(T\to\infty),$$
     而 $\frac1T\int_0^T\lvert v_\mathrm{tr}(t)\rvert dt\le\frac{C}{\gamma_\mu T}\to0$。故 $\langle v\rangle=0$。向量扇区同理。
   - 二阶时间平均：记 $Z_\rho:=\frac{S_\rho}{H_\mu(i\omega_\rho)}\in\mathbb C$。由 $v_\mathrm{ss}(t)=\frac12\sum_\rho\bigl(Z_\rho e^{i\omega_\rho t}+\overline{Z_\rho}e^{-i\omega_\rho t}\bigr)$ 平方展开为四重求和。当 $\rho\ne\rho'$ 时，指数频率为 $\pm(\omega_\rho-\omega_{\rho'})\ne0$ 或 $\pm(\omega_\rho+\omega_{\rho'})\ne0$（因 $\omega_\rho,\omega_{\rho'}>0$），其时间平均均为 $0$；当 $\rho=\rho'$ 时，$e^{i(\omega_\rho-\omega_{\rho'})t}\equiv1$ 的两项各贡献 $\frac14\lvert Z_\rho\rvert^2$。又因 $v_\mathrm{ss}(t)$ 一致有界且 $v_\mathrm{tr}$ 指数衰减，交叉项与瞬态平方的时间平均均为 $0$。于是
     $$\bigl\langle v(t)^2\bigr\rangle=\frac12\sum_{\rho=1}^{R}\lvert Z_\rho\rvert^2=\frac12\sum_{\rho=1}^{R}\frac{\lvert S_\rho\rvert^2}{\lvert H_\mu(i\omega_\rho)\rvert^2}.$$
     若某 $S_\rho\ne0$，对应项严格为正，有限正项和严格大于零。
   - 向量扇区版本：对 $W_r$ 的标准正交基 $\{e^{(k)}\}_{k=1}^{\dim W_r}$ 展开 $u^{(r)}_\mathrm{ss}(t)=\sum_k v_k^{(r)}(t)e^{(k)}$（每个 $v_k^{(r)}(t)$ 是以 $S_{\rho,k}^{(r)}$ 为复振幅、以 $H_{\mu_r}(i\omega_\rho)$ 为分母的标量稳态解），利用基的正交性展开 $\|u^{(r)}_\mathrm{ss}(t)\|^2=\sum_kv_k^{(r)}(t)^2$。对每个 $k$ 应用上述标量功率公式，再注意 $\sum_k|S_{\rho,k}^{(r)}|^2=\|S_\rho^{(r)}\|^2$，得
     $$\bigl\langle\|u^{(r)}_\mathrm{ss}(t)\|^2\bigr\rangle=\frac12\sum_{\rho}\frac{\|S_\rho^{(r)}\|^2}{\lvert H_{\mu_r}(i\omega_\rho)\rvert^2}.$$
     因 $\sum_{p\in V_{10}}u_p^{(r)}=0$，$\frac1{10}\sum_p(u_p^{(r)})^2=\frac1{10}\|u^{(r)}\|^2$，代入即得所列公式。

4. 常值驱动 $s(t)\equiv s_0$ 时 $\widehat s(s)=\frac{s_0}{s}$（$\operatorname{Re}s>0$），代入得
   $$\widehat v(s)=\frac{v_0D(s)}{P_\mu(s)}+\frac{s_0D(s)}{sP_\mu(s)}.$$
   记 $R(s):=\frac{s_0D(s)}{sP_\mu(s)}$。因 $\mu>0$，$P_\mu(0)=\lambda_\mathrm{avg}\mu N(0)=\lambda_\mathrm{avg}\mu\ne0$，故 $s=0$ 是 $R(s)$ 的单极点（$D(0)=1$），留数为
   $$\operatorname{Res}_{s=0}R(s)=\frac{s_0D(0)}{P_\mu(0)}=\frac{s_0}{\lambda_\mathrm{avg}\mu}=v_\mathrm{st}.$$
   作部分分式分解 $R(s)=\frac{v_\mathrm{st}}{s}+R_1(s)$。由于 $R(s)$ 与 $\frac{v_\mathrm{st}}{s}$ 在 $s\to\infty$ 时均为 $O(1/s)$，差 $R_1(s)$ 也是严格真有理函数；$R_1(s)$ 的极点只能来自 $H_\mu(s)$ 的非零零点，故 $R_1(s)$ 的全部极点实部严格小于 $0$。由第 1 条同样的部分分式与指数界论证，$\mathcal L^{-1}[R_1(s)]$ 按指数衰减到 $0$，而 $\mathcal L^{-1}[v_0D(s)/P_\mu(s)]=v_0g_\mu(t)$ 也指数衰减，故 $v(t)=v_\mathrm{st}+O(e^{-\gamma_\mu t})\to v_\mathrm{st}$（统一取 $\gamma_\mu$ 为相应极点实部绝对值最小值的一半）。
   对非零频简谐驱动情形，若 $v(t)\equiv C_0$ 为某常数，则由第 3 条 $v_\mathrm{ss}(t)=C_0-v_\mathrm{tr}(t)\to C_0$（$t\to\infty$）。因 $\lvert v_\mathrm{ss}(t)-C_0\rvert=\lvert v_\mathrm{tr}(t)\rvert\le Ce^{-\gamma_\mu t}$ 满足 $\frac1T\int_0^T\lvert v_\mathrm{ss}(t)-C_0\rvert dt\le\frac{C}{\gamma_\mu T}\to0$，时间平均给出 $\langle v_\mathrm{ss}\rangle=C_0$；但第 3 条给出 $\langle v_\mathrm{ss}\rangle=0$，故 $C_0=0$。于是 $\lim_{t\to\infty}v_\mathrm{ss}(t)=0$，进而 $\langle v_\mathrm{ss}^2\rangle=\lim_{T\to\infty}\frac1T\int_0^Tv_\mathrm{ss}(t)^2dt=0$（因 $v_\mathrm{ss}^2$ 一致有界且逐点趋于 $0$），这与第 3 条 $\langle v_\mathrm{ss}^2\rangle>0$（至少一个 $S_\rho\ne0$）矛盾。故不存在任何常数静态平衡解。

5. 令 $\mu<0$，记 $\kappa:=-\lambda_\mathrm{avg}\mu>0$。对实数 $\xi\ge0$，$\widehat{\mathcal K}(\xi)=\sum_a\frac{w_a}{1+\xi\tau_a}$，其导数为 $\widehat{\mathcal K}'(\xi)=-\sum_a\frac{w_a\tau_a}{(1+\xi\tau_a)^2}<0$。因此
   $$H_\mu(\xi)=\xi-\kappa\widehat{\mathcal K}(\xi),\qquad H_\mu'(\xi)=1-\kappa\widehat{\mathcal K}'(\xi)=1+\kappa\sum_{a=1}^M\frac{w_a\tau_a}{(1+\xi\tau_a)^2}>1>0,$$
   故 $H_\mu$ 在 $[0,+\infty)$ 上严格单调递增。又 $H_\mu(0)=-\kappa<0$，且 $\lim_{\xi\to+\infty}\widehat{\mathcal K}(\xi)=0$ 给出 $\lim_{\xi\to+\infty}H_\mu(\xi)=+\infty$，由介值定理与严格单调性存在唯一 $s_*>0$ 使 $H_\mu(s_*)=0$。因 $s_*>0$ 时 $D(s_*)>0$，有 $P_\mu(s_*)=D(s_*)H_\mu(s_*)=0$ 且 $D(s_*)\ne0$，故 $s_*$ 为 $G_\mu(s)$ 的正实极点。
   把 $G_\mu(s)$ 的部分分式展开按极点实部排序，设所有极点中最大实部为 $\sigma_{\max}:=\max_{1\le j\le L}\operatorname{Re}s_j$（显然 $\sigma_{\max}\ge s_*>0$），记实部等于 $\sigma_{\max}$ 的极点指标子集为 $J_{\max}$，最高重数为 $m_*:=\max_{j\in J_{\max}}m_j$。把 $g_\mu(t)e^{-\sigma_{\max}t}$ 整理为
   $$g_\mu(t)e^{-\sigma_{\max}t}=t^{m_*-1}Q(t)+O(t^{m_*-2}),\qquad Q(t):=\sum_{j\in J_{\max}:\,m_j=m_*}c_{j,m_*}e^{i(\operatorname{Im}s_j)t}$$
   （当 $t\to\infty$：实部严格小于 $\sigma_{\max}$ 的极点贡献 $e^{(\operatorname{Re}s_j-\sigma_{\max})t}t^{k-1}\to0$，同一实部 $\sigma_{\max}$ 但重数 $m_j<m_*$ 的项除以 $t^{m_*-1}$ 后同样趋于 $0$）。每个最高重数极点 $s_j$ 的部分分式最高阶系数满足 $c_{j,m_j}=\lim_{s\to s_j}(s-s_j)^{m_j}G_\mu(s)\ne0$（因 $P_\mu(s)$ 在 $s_j$ 恰有 $m_j$ 重零点且 $D(s_j)\ne0$），故三角多项式 $Q(t)$ 的系数至少一个非零。对任意 $\beta\in\mathbb R$，由 $\frac1T\int_0^Te^{i\beta t}dt\to\delta_{\beta,0}$（Kronecker delta，仅 $\beta=0$ 时为 $1$）直接计算交叉项时间平均得精确恒等式
   $$\lim_{T\to\infty}\frac1T\int_0^T\lvert Q(t)\rvert^2\,dt=\sum_{j\in J_{\max}:\,m_j=m_*}\lvert c_{j,m_*}\rvert^2>0.$$
   若 $g_\mu(t)$ 在 $[0,+\infty)$ 上有界（记 $\lvert g_\mu(t)\rvert\le B$），则由 $\lvert t^{m_*-1}Q(t)+O(t^{m_*-2})\rvert=\lvert g_\mu(t)e^{-\sigma_{\max}t}\rvert\le B e^{-\sigma_{\max}t}$，两边同除以 $t^{m_*-1}$ 得 $\lvert Q(t)\rvert\le B t^{-(m_*-1)}e^{-\sigma_{\max}t}+O(1/t)\to0$（$t\to\infty$），从而 $\lvert Q(t)\rvert^2$ 一致有界且逐点趋于 $0$，其时间平均必为 $0$，与上式严格大于 $0$ 矛盾。故 $g_\mu(t)$ 无界；进一步，因 $\langle\lvert Q\rvert^2\rangle>0$，存在 $\delta>0$ 与序列 $t_n\to+\infty$ 使 $\lvert Q(t_n)\rvert\ge\delta$，代入渐近展开得 $\lvert g_\mu(t_n)\rvert\ge\frac{\delta}{2}t_n^{m_*-1}e^{\sigma_{\max}t_n}$（$n$ 充分大），取对数除以 $t_n$ 即得 $\limsup_{t\to\infty}\frac{\ln\lvert g_\mu(t)\rvert}{t}\ge\sigma_{\max}\ge s_*>0$。$\square$

**精确核验**：（$M=1$ 精确 ODE 残差 `6.28e-16`；闭右半平面采样 $\min\operatorname{Re}H_\mu=0.007005>0$；单频 $\omega=1.3$ 数值演化拟合振幅相对误差 `1.22%`、理论振幅 `1.34960`；三频 $2.1,3.9,5.4$ 驱动在 $T=2400$ 的时间均值绝对值 `3.40e-5`、二阶功率理论 `0.177290` vs 数值经验 `0.176604`（误差 `0.387%`）；$\mu_\mathrm{neg}=-0.2$ 正实根二分求解 $s_*=0.362947$ 与数值增长率 `0.363223` 吻合）。

**不能推出什么**：
- 定理 J6 第 3 条给出的“一阶均值趋于 $\bar w$、二阶矩非零”，描述的是差异化对象 $w_p$ **围绕固定均值 $\bar w$ 持续振荡**，而不是 $w_p(t)$ 逐时刻等权（等权要求 $\operatorname{Var}_p(w_p)=0$，此处时间平均方差严格 $>0$）。它证明的是：外部零均值非零频准周期源进入**外力通道**时，通道层可以实现“一阶均值守恒（平均构型为正四单纯形）、二阶矩持续非零涨落”的状态，而不是静态正四单纯形吸引子。
- 定理 J6 不证明通道层真实的反馈系数 $\mu_{\mathbf4},\mu_{\mathbf5}$ 的取值，也不证明外部准周期源到 $f^{(r)}(t)$ 的耦合必然发生；后者在 §4 定理 J7 中明确作为候选接口构造处理。

---

## 4 外部零均值准周期驱动的通道层闭环（非死寂环绕定理）

### 4.1 结构定位：外部准周期源是驱动而非记忆核

通道层文稿中的 $K_\mathrm{post}$ 是相变后记忆侧关联读出量，与定理 T4 的平均化记忆核 $\mathcal K$ 属于**两种不同的动力学位置**，绝不可混用；其零点谱表示属于外部解析读法，不作为本文的驱动来源或系统内禀机制：

- **$\mathcal K$（记忆核位置，方程左端负反馈卷积项）**：必须满足 $\mathcal K(t)>0$、$\int_0^\infty\mathcal K(t)dt=1$（本文 §3 取正实指数混合核 $\mathcal K(t)=\sum_{a=1}^M\frac{w_a}{\tau_a}e^{-t/\tau_a}$）。它的作用是把 $w_p$ 的偏离往均值方向拉，提供**正实耗散与平均化**。由定理 J6 第 1 条，只有正实指数核加正系数 $\mu>0$ 才保证闭右半平面严格正实部（$\operatorname{Re}H_\mu(s)>0$）。
- **外部准周期源（外加驱动位置，方程右端 $f(t)$）**：取一组有限非零、互不相同的实频率 $\{\gamma_\rho\}$ 与复振幅 $\{S_\rho\}$，令实标量驱动 $s(t)=\operatorname{Re}\sum_\rho S_\rho e^{i\gamma_\rho t}$。由于所有 $\gamma_\rho>0$，其 Fourier 谱**不含直流分量**（时间平均为零）。若把它直接当作左端记忆核 $\mathcal K$ 用，它不满足正实性 $\operatorname{Re}\widehat{\mathcal K}(s)>0$，会使 $H_\mu$ 在闭右半平面产生零点从而导致失稳；把它放在右端加性驱动位 $f(t)$，则由定理 J6 第 3 条，它只负责持续注入准周期振荡能量、阻止轨道收敛到静态等权，而正性边界由下面的幅度判据显式保护。

因此本文采用的闭环接口方程（**候选接口构造**，不新增公设，不改定理 T4 定义本身）为：在零均值偏离 $u:=w-\bar w\mathbf1_{10}\in W_0^\perp$ 上，
$$\dot u(t)=-\lambda_\mathrm{avg}\int_0^t\mathcal K(t-t')\,M_\mathrm{fb}u(t')\,dt'+f(t),\qquad w(t)=\bar w\mathbf1_{10}+u(t),$$
其中 $\bar w:=\frac1{10}\sum_{p\in V_{10}}w_p(0)$ 为初始算术均值。

### 4.2 定理 J7（均值守恒—正性—非衰减准周期环绕中心—$\mathbf4/\mathbf5$ 谱分裂闭环）

**陈述**。设 $M_\mathrm{fb}=c_0A_0+c_1A_1+c_2A_2$ 由定理 J5 给定，在 $W_1,W_2$ 上的本征值满足 $\mu_{\mathbf4}>\mu_{\mathbf5}>0$。取以下显式接口参数（用于给出完全可复算的闭环实例）：

1. **标量驱动源 $s(t)$（外部零均值准周期源）**：取 $R_\mathrm{z}=10$ 个互异正频率 $\gamma_\rho$，沿用一组固定算例参数作为数学演示；令复振幅 $S_\rho:=-\frac{2}{\frac12+i\gamma_\rho}$（仅作算例振幅参数，模方为 $\lvert S_\rho\rvert^2=\frac{4}{\frac14+\gamma_\rho^2}>0$），定义实标量驱动
   $$s(t):=\operatorname{Re}\Bigl(\sum_{\rho=1}^{R_\mathrm{z}}S_\rho e^{i\gamma_\rho t}\Bigr).$$
   由于全部 $\gamma_\rho>0$ 且两两不等（已数值断言前 10 个驱动频率互异），$s(t)$ 是零均值准周期函数（$\langle s\rangle=0$）。

2. **空间染色接口向量 $a$（把标量源染色到十类配对）**：取固定的整数向量
   $$a:=(a_{12},a_{13},a_{14},a_{15},a_{23},a_{24},a_{25},a_{34},a_{35},a_{45})=(1,-2,3,0,-1,2,-3,1,-2,1)\in\mathbb R^{10}.$$
   直接求和得 $\sum_{p\in V_{10}}a_p=1-2+3+0-1+2-3+1-2+1=0$，故 $E_0a=0$。令 $a_1:=E_1a\in W_1$、$a_2:=E_2a\in W_2$，由 $a\in W_1\oplus W_2$ 与正交投影性质有精确分解 $a=a_1+a_2$ 且 $a_1\perp a_2$。显式计算（由星度 $d_a(a)$ 与初等公式 $(E_1a)_{ab}=\frac{g_a+g_b}{3}$）得 $\lVert a_1\rVert_\infty=3$、$\lVert a_2\rVert_\infty=\frac43$（精确有理值，自检断言），且 $a_1\ne0,\ a_2\ne0$。

   定义加性驱动向量
   $$f(t):=\varepsilon_\mathrm{amp}\,s(t)\,a=\varepsilon_\mathrm{amp}\,s(t)\,a_1+\varepsilon_\mathrm{amp}\,s(t)\,a_2,\qquad \varepsilon_\mathrm{amp}>0.$$
   因为 $a_1\in W_1,\ a_2\in W_2$，驱动在两个扇区的投影分别为 $f^{(\mathbf4)}(t)=\varepsilon_\mathrm{amp}s(t)a_1$ 与 $f^{(\mathbf5)}(t)=\varepsilon_\mathrm{amp}s(t)a_2$（其对应复振幅向量为 $S_\rho^{(\mathbf4)}=\varepsilon_\mathrm{amp}S_\rho a_1\in W_1$ 与 $S_\rho^{(\mathbf5)}=\varepsilon_\mathrm{amp}S_\rho a_2\in W_2$），即**两个表示扇区接收同一个外部准周期源 $s(t)$，但受各自不同的反馈传递函数 $1/H_{\mu_{\mathbf4}}(i\gamma_\rho)$ 与 $1/H_{\mu_{\mathbf5}}(i\gamma_\rho)$ 滤波**。

3. **逐点正性保证定理（充分判据，非渐近近似）**：定义解析包络上界常数
   $$B_\mathrm{bound}:=\sum_{\rho=1}^{R_\mathrm{z}}\lvert S_\rho\rvert\Bigl(\frac{\lVert a_1\rVert_\infty}{\lvert H_{\mu_{\mathbf4}}(i\gamma_\rho)\rvert}+\frac{\lVert a_2\rVert_\infty}{\lvert H_{\mu_{\mathbf5}}(i\gamma_\rho)\rvert}\Bigr)>0.$$
   对任意给定的均值基准 $\bar w>0$ 与安全裕度参数 $\eta\in(0,1)$，选取接口幅度系数
   $$\varepsilon_\mathrm{amp}:=\frac{\eta\,\bar w}{B_\mathrm{bound}},$$
   则方程的**稳态解**（即舍去指数衰减瞬态后的轨道 $w_\mathrm{ss}(t)=\bar w\mathbf1_{10}+u^{(\mathbf4)}_\mathrm{ss}(t)+u^{(\mathbf5)}_\mathrm{ss}(t)$）满足**对一切 $t\in\mathbb R$ 逐点严格成立**的正性下界：
   $$w_p^\mathrm{ss}(t)\ge(1-\eta)\bar w>0\qquad(\text{对一切 }p\in V_{10}\text{ 与一切 }t).$$
   因此，只要初始瞬态衰减后（或在 $t\ge t_*$ 满足指数瞬态界 $C e^{-\gamma_{\min}t_*}\le\delta_\mathrm{safe}$ 的时刻起），完整解 $w(t)$ 同样满足 $w_p(t)\ge(1-\eta)\bar w-Ce^{-\gamma_{\min}t}$，对一切充分大 $t$ 严格有 $w_p(t)>0$（**定理 T4 的正权重前提在轨道层面严格保持**）。

4. **一阶均值守恒与等权构型的“准周期环绕中心”定理（排除静态吸引子）**：对上述稳态解，以下四条精确成立：
   - **算术均值严格逐时刻守恒**：$\frac1{10}\sum_{p\in V_{10}}w_p^\mathrm{ss}(t)\equiv\bar w$（更强地，原方程精确解的算术均值对一切 $t\ge0$ 恒等于初始均值 $\bar w$，不仅限于时间平均）。这意味着**一阶平均几何构型精确固定为正四单纯形等权构型**。
   - **$\mathbf4/\mathbf5$ 两扇区波形非同步（函数线性无关）**：当 $\mu_{\mathbf4}\ne\mu_{\mathbf5}$ 时，只要 $a_1$ 与 $a_2$ 对应的某个同频分量（例如首模态 $\gamma_1$，$S_1\ne0$）满足 $\frac{1}{H_{\mu_{\mathbf4}}(i\gamma_1)}\ne\frac{1}{H_{\mu_{\mathbf5}}(i\gamma_1)}$，两扇区的稳态标量包络函数 $v_{\mathbf4}(t)$ 与 $v_{\mathbf5}(t)$（定义为 $u^{(\mathbf4)}_\mathrm{ss}(t)=\varepsilon_\mathrm{amp}v_{\mathbf4}(t)a_1$、$u^{(\mathbf5)}_\mathrm{ss}(t)=\varepsilon_\mathrm{amp}v_{\mathbf5}(t)a_2$）**作为实值准周期函数不互为常数倍、时间包络不同步**，因为它们的 Fourier 谱振幅比 $\frac{\lvert H_{\mu_{\mathbf4}}(i\gamma_\rho)\rvert^{-1}}{\lvert H_{\mu_{\mathbf5}}(i\gamma_\rho)\rvert^{-1}}=\frac{\lvert H_{\mu_{\mathbf5}}(i\gamma_\rho)\rvert}{\lvert H_{\mu_{\mathbf4}}(i\gamma_\rho)\rvert}$ 随 $\rho$ 变化而非恒定常数。
   - **二阶方差时间平均严格等于非零解析常数，永不衰减**：十类配对权重在稳态解下的逐时刻算术方差 $\operatorname{Var}_p(w_p^\mathrm{ss}(t)):=\frac1{10}\sum_p\bigl(u_p^\mathrm{ss}(t)\bigr)^2$（因 $u^\mathrm{ss}\in W_0^\perp$）满足精确时间平均公式：
     $$\overline{\operatorname{Var}_p\bigl(w_p^\mathrm{ss}(t)\bigr)}=\frac{\varepsilon_\mathrm{amp}^2}{20}\sum_{\rho=1}^{R_\mathrm{z}}\lvert S_\rho\rvert^2\Bigl(\frac{\lVert a_1\rVert^2}{\lvert H_{\mu_{\mathbf4}}(i\gamma_\rho)\rvert^2}+\frac{\lVert a_2\rVert^2}{\lvert H_{\mu_{\mathbf5}}(i\gamma_\rho)\rvert^2}\Bigr)>0$$
     （这里用到了 $a_1\perp a_2$ 使交叉项内积 $\langle a_1,a_2\rangle=0$ 恒消去！注意这是逐时刻平方和后再时间平均的精确等式，**不需要 $\lVert a_1\rVert^2=\lVert a_2\rVert^2$**）。而且 $\lVert a_1\rVert^2=\operatorname{rank}(E_1)$ 约束下的非零常数由投影性质精确给出：对零均值向量 $a$ 且 $a\ne0$，$\lVert a_1\rVert^2+\lVert a_2\rVert^2=\lVert a\rVert^2$（毕达哥拉斯定理）。
   - **等权点是准周期环绕中心而非吸引子**：在稳态环面上，$w_\mathrm{ss}(t)=\bar w\mathbf1_{10}+u_\mathrm{ss}(t)$ 是定义在 $\mathbb R^{10}$ 的 $W_0^\perp$ 超平面上的有界、时间均值严格为 $\bar w\mathbf1_{10}$、二阶方差时间平均严格为非零正常数的准周期轨道。它**永远不会收敛到等权点**（因为 $\limsup_{t\to\infty}\operatorname{Var}_p(w_p^\mathrm{ss}(t))\ge\overline{\operatorname{Var}_p}>0$），且在任意长时间窗口上的时间平均方差恒收敛于同一正常数。换言之，正四单纯形等权构型在稳态动力学中扮演的是**时间平均意义上的环绕中心**，而不是把差异逐时刻吸干的吸引不动点。（严格边界说明：一般准周期轨道只保证时间平均均值为零与二阶矩非零，不保证其值域任意逼近原点——反例为平面圆周运动 $u(t)=(\cos t,\sin t,0,\dots)$，各坐标时间均值均为 $0$ 而 $\|u(t)\|\equiv1$ 恒不接近 $0$。至于**本文自检具体参数实例**是否频繁瞬时掠过等权点邻域，属于下述数值观测事实而非一般定理断言。）这与定理 T4/T36 的 $w(t)\to\bar w\mathbf1_{10}$、$\operatorname{Var}_p\to0$（差异熄灭）形成**严格数学对立**：这里的正四单纯形是**动态环绕的均值中心**，不是把差异吸干的静态不动点。

5. **带宽匹配下的 $\mathbf4/\mathbf5$ 频谱分裂尺度律**：定义扇区 $r$ 的稳态功率在频率 $\gamma_\rho$ 处的分布权重 $P^{(r)}_\rho:=\frac{\lvert S_\rho\rvert^2}{\lvert H_{\mu_r}(i\gamma_\rho)\rvert^2}$，总功率 $P_r:=\sum_{\rho=1}^{R_\mathrm{z}}P^{(r)}_\rho$，功率比 $P_{\mathbf4}/P_{\mathbf5}$，谱重心 $\mathrm{Centroid}_r:=\frac{1}{P_r}\sum_{\rho=1}^{R_\mathrm{z}}\gamma_\rho P^{(r)}_\rho$ 与第一模态能量占比 $f_1^{(r)}:=P^{(r)}_1/P_r$。则：

   - 由于 $\widehat{\mathcal K}(s)$ 为低通型正实指数核（$\lvert\widehat{\mathcal K}(i\omega)\rvert$ 随 $\omega$ 增大总体衰减），$H_\mu(i\omega)=\bigl(i\omega+\lambda_\mathrm{avg}\mu\widehat{\mathcal K}(i\omega)\bigr)$ 的模长在 $\mu$ 增大时会在中低频段增大（更强的反馈阻抗把响应压向更低频的主模态）。因此**反馈系数 $\mu$ 较大的扇区倾向于低通化（谱重心向首模态 $\gamma_1$ 移动、$f_1$ 增大），反馈系数 $\mu$ 较小的扇区保留更弥散的多频成分（谱重心更高、$f_1$ 更低）**。
   - 当核时间尺度 $\tau_a$ 与驱动频率周期尺度 $1/\gamma_1$ 匹配（例如 $\tau_1=1/\gamma_1,\tau_2=1/(2\gamma_1)$）且反馈强度 $\lambda_\mathrm{avg}$ 足够大时，$\mu_{\mathbf4}\ne\mu_{\mathbf5}$ 产生**数量级显著的频谱分裂**（功率比 $P_{\mathbf4}/P_{\mathbf5}$ 偏离 $1$ 达两倍以上，且交换 $\mu_{\mathbf4},\mu_{\mathbf5}$ 时功率比与模态占比发生**精确对称反转**）；反之，若时间尺度严重失配（例如高频惯性 $\tau\ll1/\gamma_1$ 使驱动落在核的低通截止之外、$s+\lambda_\mathrm{avg}\mu\widehat{\mathcal K}(s)\approx i\omega$ 高频惯性主导），则 $H_{\mu_{\mathbf4}}(i\gamma_\rho)\approx H_{\mu_{\mathbf5}}(i\gamma_\rho)\approx i\gamma_\rho$，两扇区频谱几乎重合（$P_{\mathbf4}/P_{\mathbf5}\approx1$）。这一尺度律在 §4.3 给出精确数值对照。

**证明**。

1. $\mu_{\mathbf4},\mu_{\mathbf5}$ 的定义与 $c_1=0$ 参数化由定理 J5 给出（检验 $\mu_{\mathbf4}=c_0-2c_2$、$\mu_{\mathbf5}=c_0+c_2$）。$a$ 的零和与 $a_1,a_2$ 的显式分量由定理 J4 第 5 条初等公式直接计算：对 $a=(1,-2,3,0,-1,2,-3,1,-2,1)$ 按 $\mathrm{PAIRS10}$ 顺序（对应通道 $1,2,3,4,5$），下面按与模拟脚本一致的 `PAIRS10` 顺序逐边精确计算五个通道星度。
   按 $\mathrm{PAIRS10}=[(0,1),(0,2),(0,3),(0,4),(1,2),(1,3),(1,4),(2,3),(2,4),(3,4)]$（通道编号 $1,2,3,4,5$ 对应索引 $0,1,2,3,4$）：
   $$a_{12}=1,\ a_{13}=-2,\ a_{14}=3,\ a_{15}=0,\ a_{23}=-1,\ a_{24}=2,\ a_{25}=-3,\ a_{34}=1,\ a_{35}=-2,\ a_{45}=1.$$
   求和 $1-2+3+0-1+2-3+1-2+1=0$。通道星度：
   - $d_1=a_{12}+a_{13}+a_{14}+a_{15}=1-2+3+0=2$；
   - $d_2=a_{12}+a_{23}+a_{24}+a_{25}=1-1+2-3=-1$；
   - $d_3=a_{13}+a_{23}+a_{34}+a_{35}=-2-1+1-2=-4$；
   - $d_4=a_{14}+a_{24}+a_{34}+a_{45}=3+2+1+1=7$；
   - $d_5=a_{15}+a_{25}+a_{35}+a_{45}=0-3-2+1=-4$。
   五者之和 $2-1-4+7-4=0$，与 $\frac15\sum d_c=\bar d=0$、$\bar w_\mathrm{arith}(a)=0$ 一致。记通道星度向量为 $h:=(h_1,h_2,h_3,h_4,h_5)=(2,-1,-4,7,-4)$（满足零均值 $\bar d=\frac15\sum_{c=1}^5h_c=0$），由 $(E_1a)_{ab}=\frac{h_a+h_b}{3}$ 得 $a_1$ 的十个分量依次为：
   $$\frac{2-1}{3}=\frac13,\quad \frac{2-4}{3}=-\frac23,\quad \frac{2+7}{3}=3,\quad \frac{2-4}{3}=-\frac23,\quad \frac{-1-4}{3}=-\frac53,\quad \frac{-1+7}{3}=2,\quad \frac{-1-4}{3}=-\frac53,\quad \frac{-4+7}{3}=1,\quad \frac{-4-4}{3}=-\frac83,\quad \frac{7-4}{3}=1.$$
   直接检查 $a_1$ 各分量绝对值最大为 $3$（第 3 个分量 $3$），最小为 $-\frac83$（第 9 个分量），故 $\lVert a_1\rVert_\infty=3$ 精确成立；并且由 $W_1$ 的星度公式（$\sum_a h_a=0$）知 $a_1$ 的通道星度恰为 $\tilde d_c(a_1)=3\cdot\frac{h_c}{3}=h_c$。再算 $a_2=a-a_1$ 的十个分量精确分数：
   $$1-\frac13=\frac23,\ -2+\frac23=-\frac43,\ 3-3=0,\ 0+\frac23=\frac23,\ -1+\frac53=\frac23,\ 2-2=0,\ -3+\frac53=-\frac43,\ 1-1=0,\ -2+\frac83=\frac23,\ 1-1=0.$$
   直接检查 $a_2$ 各分量绝对值最大为 $\frac43$，故 $\lVert a_2\rVert_\infty=\frac43$ 精确成立。且验证 $a_1$ 的通道星度全为 $h_a$（例如通道 1：$\frac13-\frac23+3-\frac23=2=h_1$；通道 4：$3+2+1+1=7=h_4$），$a_2$ 的通道星度全为 $0$（例如通道 1：$\frac23-\frac43+0+\frac23=0$；通道 4：$0+0+0+0=0$）。故 $a_1\in W_1$、$a_2\in W_2$、$a=a_1+a_2$ 且 $a_1\perp a_2$ 全部为精确恒等式。

2. 正性证明（第 3 条）：由定理 J6 第 3 条向量扇区版本，稳态解为
   $$u_\mathrm{ss}(t)=\varepsilon_\mathrm{amp}\operatorname{Re}\sum_{\rho=1}^{R_\mathrm{z}}\frac{S_\rho e^{i\gamma_\rho t}}{H_{\mu_{\mathbf4}}(i\gamma_\rho)}a_1+\varepsilon_\mathrm{amp}\operatorname{Re}\sum_{\rho=1}^{R_\mathrm{z}}\frac{S_\rho e^{i\gamma_\rho t}}{H_{\mu_{\mathbf5}}(i\gamma_\rho)}a_2.$$
   对每个配对位置 $p\in V_{10}$，记 $v_{\mathbf4}(t)$ 为括号内第一项标量准周期因子（即 $u^{(\mathbf4)}_\mathrm{ss}(t)=\varepsilon_\mathrm{amp}v_{\mathbf4}(t)a_1$，$u^{(\mathbf5)}_\mathrm{ss}(t)=\varepsilon_\mathrm{amp}v_{\mathbf5}(t)a_2$），由三角不等式与 $\lvert\operatorname{Re}z\rvert\le\lvert z\rvert$：
   $$\lvert v_{\mathbf4}(t)\rvert=\Bigl\lvert\operatorname{Re}\sum_{\rho}\frac{S_\rho e^{i\gamma_\rho t}}{H_{\mu_{\mathbf4}}(i\gamma_\rho)}\Bigr\rvert\le\sum_{\rho}\frac{\lvert S_\rho\rvert}{\lvert H_{\mu_{\mathbf4}}(i\gamma_\rho)\rvert},$$
   同理 $\lvert v_{\mathbf5}(t)\rvert\le\sum_\rho\frac{\lvert S_\rho\rvert}{\lvert H_{\mu_{\mathbf5}}(i\gamma_\rho)\rvert}$。于是
   $$\lvert u_p^\mathrm{ss}(t)\rvert\le\varepsilon_\mathrm{amp}\Bigl(\lvert v_{\mathbf4}(t)\rvert\,\lvert (a_1)_p\rvert+\lvert v_{\mathbf5}(t)\rvert\,\lvert (a_2)_p\rvert\Bigr)\le\varepsilon_\mathrm{amp}\Bigl(\lVert a_1\rVert_\infty\sum_\rho\frac{\lvert S_\rho\rvert}{\lvert H_{\mu_{\mathbf4}}(i\gamma_\rho)\rvert}+\lVert a_2\rVert_\infty\sum_\rho\frac{\lvert S_\rho\rvert}{\lvert H_{\mu_{\mathbf5}}(i\gamma_\rho)\rvert}\Bigr)=\varepsilon_\mathrm{amp}B_\mathrm{bound}.$$
   代入 $\varepsilon_\mathrm{amp}=\frac{\eta\bar w}{B_\mathrm{bound}}$ 得 $\lvert u_p^\mathrm{ss}(t)\rvert\le\eta\bar w$，从而 $w_p^\mathrm{ss}(t)=\bar w+u_p^\mathrm{ss}(t)\ge(1-\eta)\bar w>0$。由于上述推导对**任意实数 $t$**（包括负 $t$，因为稳态解是定义在全实轴上的准周期函数）逐点成立，结论得证。

3. 第 4 条各款证明：
   - 均值守恒：因 $u^{(\mathbf4)}_\mathrm{ss}(t)\in W_1\subset W_0^\perp$、$u^{(\mathbf5)}_\mathrm{ss}(t)\in W_2\subset W_0^\perp$，两向量各分量之和恒为 $0$，故 $\frac1{10}\sum_p w_p^\mathrm{ss}(t)\equiv\bar w$。对原方程（含瞬态），因为 $\mathbf1_{10}^{\mathsf T}f(t)=0$ 且 $M_\mathrm{fb}$ 对称并在 $W_0$ 上为 $\mu_0$，由初始条件 $\mathbf1_{10}^{\mathsf T}u_0=0$ 出发，解的唯一性保证 $\mathbf1_{10}^{\mathsf T}u(t)\equiv0$（更直接：对坐标和 $S_u(t)=\sum_p u_p(t)$ 求导，$\dot S_u=-\lambda_\mathrm{avg}\int_0^t\mathcal K(t-\tau)\bigl(\mathbf1_{10}^{\mathsf T}M_\mathrm{fb}u(\tau)\bigr)d\tau+\mathbf1_{10}^{\mathsf T}f(t)$，而 $M_\mathrm{fb}$ 对称且 $M_\mathrm{fb}\mathbf1_{10}=\mu_0\mathbf1_{10}$ 给出 $\mathbf1_{10}^{\mathsf T}M_\mathrm{fb}u=\mu_0\mathbf1_{10}^{\mathsf T}u=\mu_0 S_u$，于是标量 $S_u$ 满足齐次 Volterra 方程 $\dot S_u=-\lambda_\mathrm{avg}\mu_0(\mathcal K*S_u)$、$S_u(0)=0$，唯一解 $S_u(t)\equiv0$；若 $\mu_0>0$ 亦自动稳定，此处由齐次初值 $0$ 恒得 $S_u\equiv0$ 对任意实数 $\mu_0$ 成立）。
   - 波形非同步：$v_{\mathbf4}(t)=\operatorname{Re}\sum_\rho\frac{S_\rho}{H_{\mu_{\mathbf4}}(i\gamma_\rho)}e^{i\gamma_\rho t}$，$v_{\mathbf5}(t)=\operatorname{Re}\sum_\rho\frac{S_\rho}{H_{\mu_{\mathbf5}}(i\gamma_\rho)}e^{i\gamma_\rho t}$。两准周期函数的第 $\rho$ 频率复 Fourier 系数分别为 $\tilde Z^{(4)}_\rho=\frac{S_\rho}{2H_{\mu_{\mathbf4}}(i\gamma_\rho)}$ 与 $\tilde Z^{(5)}_\rho=\frac{S_\rho}{2H_{\mu_{\mathbf5}}(i\gamma_\rho)}$。若存在常数 $\kappa\in\mathbb C$ 使 $v_{\mathbf4}=\kappa v_{\mathbf5}$（或实常数倍），则对所有 $\rho$ 必须有 $\frac{H_{\mu_{\mathbf5}}(i\gamma_\rho)}{H_{\mu_{\mathbf4}}(i\gamma_\rho)}=\text{常数}$。计算其在 $\gamma_1$ 与 $\gamma_2$ 处的值：对低通指数核，$\lvert\widehat{\mathcal K}(i\gamma_2)\rvert<\lvert\widehat{\mathcal K}(i\gamma_1)\rvert$，且相位角随频率改变（数值核验已直接断言比值非恒定常数），故比值不为常数，两波形函数在有理数域（乃至实数域）上线性无关（作为函数）。由于 $a_1\perp a_2$ 且均非零，空间方向也正交，轨道嵌入在 $W_0^\perp$ 内一个至少由 $a_1,a_2$ 张成的二维（实则更高维环面）子空间内环绕。
   - 二阶方差公式：$\operatorname{Var}_p(w_p^\mathrm{ss}(t))=\frac1{10}\bigl\|u^\mathrm{ss}(t)\bigr\|^2$（因均值 $\bar w$ 被消去）。代入 $u^\mathrm{ss}=\varepsilon_\mathrm{amp}(v_{\mathbf4}a_1+v_{\mathbf5}a_2)$，由 $a_1\perp a_2$（欧氏内积 $\langle a_1,a_2\rangle=0$）得精确逐时刻展开（无交叉项残留！）：
     $$\|u^\mathrm{ss}(t)\|^2=\varepsilon_\mathrm{amp}^2\bigl(v_{\mathbf4}(t)^2\|a_1\|^2+2v_{\mathbf4}(t)v_{\mathbf5}(t)\langle a_1,a_2\rangle+v_{\mathbf5}(t)^2\|a_2\|^2\bigr)=\varepsilon_\mathrm{amp}^2\bigl(\|a_1\|^2v_{\mathbf4}(t)^2+\|a_2\|^2v_{\mathbf5}(t)^2\bigr).$$
     注意这比一般的 Cauchy–Schwarz 交叉项估计更强：**交叉项不仅时间平均为零，而是逐时刻恒等于零**（因为 $a_1$ 与 $a_2$ 空间正交，而在 $v_{\mathbf4}a_1+v_{\mathbf5}a_2$ 展开中所有 $(a_1)_p(a_2)_p$ 对 $p$ 求和就是 $\langle a_1,a_2\rangle=0$）！对时间取平均，代入定理 J6 第 3 条 $\langle v_{\mathbf4}^2\rangle=\frac12\sum_\rho\frac{\lvert S_\rho\rvert^2}{\lvert H_{\mu_{\mathbf4}}(i\gamma_\rho)\rvert^2}$ 与 $\langle v_{\mathbf5}^2\rangle$ 的同型公式（每个 $v_{\mathbf4}$ 是带幅度 $\varepsilon_\mathrm{amp}$ 外的纯标量，$\varepsilon_\mathrm{amp}$ 为实常数提到平方外），立即得
     $$\overline{\operatorname{Var}_p}=\frac{\varepsilon_\mathrm{amp}^2}{10}\Bigl(\frac{\|a_1\|^2}{2}\sum_\rho\frac{\lvert S_\rho\rvert^2}{\lvert H_{\mu_{\mathbf4}}(i\gamma_\rho)\rvert^2}+\frac{\|a_2\|^2}{2}\sum_\rho\frac{\lvert S_\rho\rvert^2}{\lvert H_{\mu_{\mathbf5}}(i\gamma_\rho)\rvert^2}\Bigr),$$
     整理系数 $\frac{\varepsilon_\mathrm{amp}^2}{20}$ 即为陈述中的公式。由于所有项非负且 $S_\rho\ne0$、$\|a_1\|>0,\|a_2\|>0$，该常数严格大于 $0$。
   - 环绕中心而非吸引子：$\limsup_{t\to\infty}\operatorname{Var}_p(w_p^\mathrm{ss}(t))\ge\lim_{T\to\infty}\frac1T\int_0^T\operatorname{Var}_p dt=\overline{\operatorname{Var}_p}>0$（非负函数的上极限不小于其下密度极限平均，证明：若 $\limsup< \overline{\operatorname{Var}_p}-\epsilon$，则存在 $T_0$ 使一切 $t>T_0$ 有 $\operatorname{Var}_p(t)\le\overline{\operatorname{Var}_p}-\epsilon/2$，积分平均给出 $\overline{\operatorname{Var}_p}\le\overline{\operatorname{Var}_p}-\epsilon/2$，矛盾）。故轨道与等权点集 $\{\bar w\mathbf1_{10}\}$ 的距离的 $\limsup$ 严格大于 $0$，等权点不是吸引子。同时时间平均一阶矩 $\langle u_\mathrm{ss}\rangle=0$，即轨道围绕均值中心 $\bar w\mathbf1_{10}$ 准周期环绕。关于瞬时掠过等权邻域的数值观测：在本实例参数下，数值积分实测 $\mathrm{CV}_w(t)$ 的瞬时最小值低至 $0.000517$（远小于其时间均值 $0.081561$），显示该具体准周期轨道的轨道点确实会频繁掠过等权构型的紧邻域，但每次掠过不停留、不收敛，而是继续沿准周期轨道向外展开。这是**本实例的数值几何形态**，与上述普适定理“均值恒守恒 + 方差时间平均非零 + 不收敛到等权点”相互印证而不相互依赖。

4. 第 5 条频谱分裂尺度律的解析解释与对称反转：$H_\mu(i\omega)=i\omega+\lambda_\mathrm{avg}\mu\widehat{\mathcal K}(i\omega)$ 对固定的 $\omega>0$ 是 $\mu$ 的仿射函数，而 $P^{(r)}_\rho=\frac{\lvert S_\rho\rvert^2}{\lvert H_{\mu_r}(i\gamma_\rho)\rvert^2}$ 的分母模方严格依赖于 $\mu_r$。交换 $\mu_{\mathbf4}$ 与 $\mu_{\mathbf5}$ 的数值时，两个扇区的公式结构完全对称互换（因 $P_{\mathbf4},P_{\mathbf5},\mathrm{Centroid}_r,f_1^{(r)}$ 各自只依赖于本扇区的 $\mu_r$、共同的 $\mathcal K,\lambda_\mathrm{avg}$ 与共同的驱动谱 $\lvert S_\rho\rvert^2$，空间向量 $a_1,a_2$ 的范数因子在 $P_{\mathbf4}/P_{\mathbf5}$ 比值中若计入常数比例仍保持互换对称），故三组参数表中的第 2 行与第 3 行在交换 $\mu_{\mathbf4}\leftrightarrow\mu_{\mathbf5}$ 后，$P_{\mathbf4}/P_{\mathbf5}$ 严格变为倒数（数值 $0.404802$ 与 $2.470345$，乘积 $1.000000$），谱重心与第一模态占比精确对调。低通压缩机制由 $\operatorname{Re}\widehat{\mathcal K}(i\omega)=\sum_a\frac{w_a}{1+(\omega\tau_a)^2}$ 随 $\omega$ 递减与正虚部相位共同决定：$\lambda_\mathrm{avg}\mu$ 较大时 $\widehat{\mathcal K}(i\omega)$ 对分母 $H_\mu(i\omega)$ 的贡献占比更大，使响应包络向 $\widehat{\mathcal K}$ 衰减最慢的最低频 $\gamma_1$ 集中。$\square$

**精确核验**：（精确断言 $\lVert a_1\rVert_\infty=3$、$\lVert a_2\rVert_\infty=4/3$、$a_1\in W_1,a_2\in W_2,a_1\perp a_2$；RK4 积分步长 $dt=0.01$ 至 $T=1200$，舍去 $t<600$ 瞬态后取 12000 个稳态样本）。精确数值结果（五位/六位有效数字）：

- 安全系数 $\eta=0.85$ 下解析幅度 $\varepsilon_\mathrm{amp}=6.59772$；解析正性下界 $(1-\eta)\bar w=0.15$，实测稳态最小权重 $\min w_p(t)=0.55949>0.15$（解析充分界成立但保守，符合三角不等式上界特性）；
- 权重算术均值最大偏离 `mean_w_max_deviation = 0.0`（双精度下精确为 $0$）；
- 方差时间平均理论值 $\overline{\operatorname{Var}_p}=0.00832442$ vs 数值实测 $0.00833017$（相对误差 $0.069\%$）；
- 连续 6 个长度为 100 的时间窗口平均方差依次为 $0.008355,0.008303,0.008349,0.008316,0.008328,0.008329$，首尾比 $1.003128$（**零衰减**，对照 T4/T36 的方差收敛到 $0$）；
- $\mathrm{CV}_w$ 的时间均值为 $0.081561$、最大值 $0.267887$、瞬时最小值为 $0.000517$（如实记录并解释为准周期回归掠过等权邻域，非吸引收敛）。

### 4.3 频谱分裂参数对照表（精确核验输出）

在同一外部准周期驱动 $\{(\gamma_\rho,S_\rho)\}_{\rho=1}^{10}$ 下，三组不同核/反馈参数给出完全不同的扇区分裂形态：

| 参数区间（候选接口演示） | 参数取值 | $P_{\mathbf4}/P_{\mathbf5}$ | 谱重心 $\mathrm{Centroid}_{\mathbf4}$ / $\mathrm{Centroid}_{\mathbf5}$ | 首模态占比 $f_1^{(\mathbf4)}$ / $f_1^{(\mathbf5)}$ |
|:---|:---|:---|:---|:---|
| 高频惯性主导（时间尺度失配） | $\lambda_\mathrm{avg}=1,\ \mu_{\mathbf4}=1.5,\ \mu_{\mathbf5}=0.5,\ \mathcal K$ 权重 $(0.65,0.35)$、$\tau=(0.08,0.03)$ | $1.054848$ | $17.8546$ / $17.9470$ | $0.700083$ / $0.694248$ |
| 带宽匹配且 $\mu_{\mathbf4}>\mu_{\mathbf5}$ | $\lambda_\mathrm{avg}=50,\ \mu_{\mathbf4}=1.2,\ \mu_{\mathbf5}=0.2,\ \mathcal K$ 权重 $(0.7,0.3)$、$\tau=(1/\gamma_1,1/(2\gamma_1))$ | $0.404802$ | $28.3825$ / $17.5080$ | $0.150762$ / $0.715145$ |
| 带宽匹配且 $\mu_{\mathbf5}>\mu_{\mathbf4}$（对称反转） | $\lambda_\mathrm{avg}=50,\ \mu_{\mathbf4}=0.2,\ \mu_{\mathbf5}=1.2$，核参数同上 | $2.470345$ | $17.5080$ / $28.3825$ | $0.715145$ / $0.150762$ |

这组数据给出一条清晰的物理—结构读法（属于本文定理推导出的候选接口性质，不是第一性定标结果）：**$\mathbf4$ 与 $\mathbf5$ 两个表示扇区是否分离、哪一个扇区发生差异平均化收敛（低谱重心、高基频占比），取决于两扇区的有效反馈弛豫系数 $\mu_{\mathbf4},\mu_{\mathbf5}$ 的比值与记忆核带宽是否匹配外部驱动频段**。若反馈是各向同性标量（定理 T4 或 $\mu_{\mathbf4}=\mu_{\mathbf5}$），两扇区传递函数相同，无论多强的外部驱动都无法在频域上把 $\mathbf4$ 与 $\mathbf5$ 区分开。

**精确核验**：各分区情形的数值断言与结果如上表。

**不能推出什么**：
- 定理 J7 中的空间染色向量 $a$、反馈矩阵系数 $(c_0,c_1,c_2)$（或 $\mu_{\mathbf4},\mu_{\mathbf5}$）、平均化核参数 $\mathcal K$ 与驱动幅度系数 $\eta$ 全部属于**候选接口构造参数**，本文证明的是“**若**通道层动力学存在这类 $S_5$ 等变反馈与外部准周期驱动接口，**则**必然同时实现正性保持、一阶均值守恒、非衰减差异环绕、排除静态死寂与可控 $\mathbf4/\mathbf5$ 谱分裂”这一条件性数学定理。本文**没有**从第一性节点弦规则唯一推出 $a$ 或 $\mu_{\mathbf4}/\mu_{\mathbf5}$ 的数值。
- 定理 J7 建立的是通道层配对权重 $w\in\mathbb R^{10}$ 的闭环动力学，它与五节点图拉普拉斯 $\Theta=L(w)$ 的本征向量在 $H$（$\mathbf4$）上的正四单纯形几何（定理 T4/T5/T7）之间的接口一致性由定理 J1、J2 衔接，但“为何物理上 $\mu_{\mathbf4}$ 对应 $\mathbf4$ 而 $\mu_{\mathbf5}$ 对应 $\mathbf5$ 的反馈参数不同”仍是开放问题（见 §8 缺口清单）。

---

## 5 R2 传递因子与回路和乐的解析界（辅助命题 R-P1、R-P2）

### 5.1 背景与定义（严格区分既有规则与候选加权）

在主模型节点弦模拟器 `node_string_sim.py` 中，每条存活有向主动边实例 $e:i\to j$ 在支付事件中具有的传递截断规则（**既有规则**）为：源节点尝试支付 $E_e$（受余额 $\tilde R_\mathrm{pre}$ 约束后实际支付 $\tilde E_e\le \tilde R_\mathrm{pre}$，满额时 $E_e=\tilde E_e$；在模拟器里成功主动边满足支付额 $E_i^\mathrm{paid}$ 与可用余额的比例关系，本文按 R2 定义显式写出观测量），R2 传递因子定义为**实际支付与支付前可用余额之比**（**候选接口观测量**，只读记录，不改变模拟器资金账本）：
$$r_e:=\frac{E_e}{\tilde R_\mathrm{pre}}\in(0,1],$$
其中 $E_e>0$ 为本次成功主动连接的实际支付额（$E_e\le\tilde R_\mathrm{pre}$），$\tilde R_\mathrm{pre}>0$ 为支付前可用余额。相应未传递（留存/损耗）份额为 $1-r_e\ge0$，满足精确留存恒等式
$$r_{i,\text{留}}:=1-r_e=\frac{\tilde R_\mathrm{pre}-E_e}{\tilde R_\mathrm{pre}},\qquad (1-r_e)\,\tilde R_\mathrm{pre}=\tilde R_\mathrm{pre}-E_e.$$

由 $r_e$ 构成**加权有向邻接矩阵** $A^{(r)}$（**候选接口构造**）：在当前时刻 $t$ 的存活节点集 $V_\mathrm{act}(t)$ 上，对有序对 $(i,j)$ 定义
$$A^{(r)}_{ij}(t):=\sum_{e:\,i\to j\ \text{当前存活有向边实例}}r_e.$$
与之对应的无权多重图邻接矩阵 $A(t)$ 定义为 $A_{ij}(t):=\sum_{e:\,i\to j}1$（即当前存活有向边实例的条数，允许重边与自环）。注意：这里对平行有向边**逐边实例区分**，不合并成单条边的算术平均，以免丢失重边的独立路径计数。

### 5.2 命题 R-P1（前向路径与有向闭途径的和乐公式及迹恒等式）

**陈述**。在固定时刻 $t$（以下省略时间宗量 $t$），把长度为 $k$ 的有向闭途径定义为一个有序边实例元组 $C=(e_1,e_2,\dots,e_k)$，其中存在节点序列 $(i_1,i_2,\dots,i_k)$（$i_{k+1}:=i_1$）使每条边满足 $e_l:i_l\to i_{l+1}$（$l=1,\dots,k$），从而首尾相接闭合（$i_{k+1}=i_1$）（**允许经过重复节点与重复边实例**；有向边实例不允许把反向边倒过来走，即逆边因子不引入——逆边因子属于未闭合缺口 13，本文不构造逆边因子）。

1. 对每条有向闭途径 $C=(e_1,\dots,e_k)$，定义其 **R2 传递和乐**为传递因子的连乘积
   $$\Omega_C:=\prod_{l=1}^{k}r_{e_l}\in(0,1].$$
   对沿前向路径 $P=(e_1,\dots,e_k)$（首尾不要求相同）的路径传递乘积同样定义为 $\prod_{l=1}^k r_{e_l}$，表示连续 $k$ 次传递后保留下来的原始份额比例。
2. **闭途径和乐和矩阵迹恒等式**：对任意整数 $k\ge1$，在当前存活有向多重图上（按矩阵迹的标准计数约定，即按有序起点指标与有序边实例元组计数，不把循环移位合并商掉）满足
   $$\sum_{C:\text{长度 }k\text{ 的有向闭途径}}\Omega_C=\operatorname{tr}\bigl((A^{(r)})^k\bigr),$$
   其中右端矩阵迹展开式严格写为
   $$\operatorname{tr}\bigl((A^{(r)})^k\bigr)=\sum_{i_1\in V_\mathrm{act}}\sum_{i_2\in V_\mathrm{act}}\cdots\sum_{i_k\in V_\mathrm{act}}A^{(r)}_{i_1 i_2}A^{(r)}_{i_2 i_3}\cdots A^{(r)}_{i_k i_1}$$
   （末项下标循环约定 $A^{(r)}_{i_k i_1}$，因为矩阵乘法 $(A^{(r)})^k_{i_1 i_1}=\sum_{i_2,\dots,i_k}A^{(r)}_{i_1 i_2}A^{(r)}_{i_2 i_3}\cdots A^{(r)}_{i_k i_1}$）。
   这里左端的求和范围与右端展开式一一对应为：**有序闭边序列元组 $(e_1,\dots,e_k)$，满足 $e_1:i_1\to i_2,\dots,e_k:i_k\to i_1$（按有序指标起点 $i_1$ 与有序边实例元组计数，不另除以 $k$ 做无标号循环商）**。在此精确约定下，和式不含任何对称因子 $\frac1k$ 歧义。
3. **回路阻尼比界**：定义第 $k$ 阶回路传递阻尼比（候选观测量）为
   $$\eta_k^\mathrm{loop}:=\frac{\operatorname{tr}\bigl((A^{(r)})^k\bigr)}{\operatorname{tr}(A^k)}\in[0,1]\qquad(\text{只要分母 }\operatorname{tr}(A^k)>0).$$
   若把单条闭合反馈回路上的 $(1-\Omega_C)$ 解释为“回路绕一圈后耗散掉的份额”，则当 $\Omega_C\ll1$（即 $\eta_k^\mathrm{loop}\ll1$）时，回路反馈中的乘性传递因子 $1-\Omega_C\approx1$ 趋于常数化（与 $r_e$ 的具体异质性脱钩），微分反馈效应被常数背景稀释。

**证明**。

1. $\Omega_C\in(0,1]$ 由每个因子 $0<r_e\le1$ 有限相乘直接得到（有限个 $(0,1]$ 区间数的乘积仍在 $(0,1]$）。
2. 对矩阵乘积归纳或直接由分配律展开：$(A^{(r)})_{ij}=\sum_{e:i\to j}r_e$ 是把从 $i$ 到 $j$ 的一步有向边实例按其 $r_e$ 加权求和。考虑 $(A^{(r)})^k$ 的 $(i_1,i_1)$ 对角元：
   $$((A^{(r)})^k)_{i_1 i_1}=\sum_{i_2,\dots,i_k}\prod_{l=1}^k\Bigl(\sum_{e_l:i_l\to i_{l+1}}r_{e_l}\Bigr)$$
   （令 $i_{k+1}:=i_1$）。由分配律把内层 $k$ 个求和展开为对有序边实例元组 $(e_1,\dots,e_k)$ 的单一求和（每个 $e_l$ 独立遍历从 $i_l$ 到 $i_{l+1}$ 的全部存活有向边实例，重边自动被单独计入，自环 $i_l=i_{l+1}$ 也自动包含），乘积展开后每项恰为 $\prod_{l=1}^k r_{e_l}=\Omega_C$（因为 $r_e$ 只依赖于边实例 $e_l$ 自身，而同一元组 $(i_1,\dots,i_k)$ 下不同的边实例选择给出不同的有序边实例元组 $C$，不会重复或遗漏）。对所有 $i_1\in V_\mathrm{act}$ 求和即得
   $$\operatorname{tr}\bigl((A^{(r)})^k\bigr)=\sum_{i_1,\dots,i_k}\sum_{\substack{(e_1,\dots,e_k):\\ e_l:i_l\to i_{l+1}}}\prod_{l=1}^k r_{e_l}=\sum_{C\text{ 为长度 }k\text{ 有序闭边元组}}\Omega_C.$$
   等式两端为同一有限非负实数集的两重求和顺序交换，严格相等（纯交换求和，无需无穷级数收敛性）。这就是命题 R-P1 的精确陈述。
3. 对任意 $(i_1,\dots,i_k)$ 对应的非空边元组集合，每个元组 $C$ 的权重 $\Omega_C=\prod_{l=1}^k r_{e_l}$ 满足 $0<\Omega_C\le\prod_{l=1}^k1=1$（因为 $0<r_e\le1$）。把所有满足节点序列 $(i_1,\dots,i_k)$ 的边元组对应的无权贡献（每个元组贡献 $1$）相加，得到无权矩阵乘积对应项
   $$A_{i_1 i_2}A_{i_2 i_3}\cdots A_{i_k i_1}=\prod_{l=1}^k\Bigl(\sum_{e_l:i_l\to i_{l+1}}1\Bigr)=\#\{\text{满足节点序列的边实例元组数}\}.$$
   对每个非空组应用 $0<\sum_{C\text{ in 组}}\Omega_C\le\sum_{C\text{ in 组}}1$，再对全部 $(i_1,\dots,i_k)$ 求和（求和保持非严格不等号），即得
   $$0<\operatorname{tr}\bigl((A^{(r)})^k\bigr)\le\operatorname{tr}(A^k).$$
   当分母 $\operatorname{tr}(A^k)>0$（即图中存在长度 $k$ 的有向闭途径）时，同除以正数 $\operatorname{tr}(A^k)$ 即得 $0<\eta_k^\mathrm{loop}\le1$；当分母为 $0$ 时不定义（模拟脚本对该情形记为空值，不计入均值，故模拟报告中的均值均来自分母 $>0$ 的有效轨迹样本）。$\square$

**精确核验**：多重有向图穷举（构造含重边、自环与多节点环的任意小多重有向图，对 $k=2,3,4$ 用递归 DFS 按边实例逐一穷举全部有序闭途径并累加 $\Omega_C$，断言其与矩阵幂迹 $\operatorname{tr}((A^{(r)})^k)$ 完全相等（浮点误差 $<10^{-14}$），同时断言 $0\le\eta_k^\mathrm{loop}\le1$）。

**不能推出什么**：命题 R-P1 给出的是**当前时刻冻结图快照**上的加权闭途径计数恒等式，是静态/瞬时组合恒等式。它**不等于**节点弦真实跨时刻动态路径上的时间记忆核（跨时刻有向闭回路的时间序列核属于通道层文稿的相变后记忆核候选层，且其逆边权重属于未闭合缺口 13）。同时，R2 的 $r_e$ 是支付比值观测量，本文不把它改写为主模型支付规则本身。

### 5.3 命题 R-P2（R2 因子的极值与异质性放大机制：算术不等式）

**陈述**。设同一时刻两条成功主动边实例 $e_1,e_2$ 分别由两个不同源节点 $i_1\ne i_2$ 发起，其源节点支付前可用余额分别为 $\tilde R_\mathrm{pre}^{(1)},\tilde R_\mathrm{pre}^{(2)}$，实际支付额分别为 $E^{(1)},E^{(2)}$。则 R2 因子 $r_{e_1}=E^{(1)}/\tilde R_\mathrm{pre}^{(1)}$ 与 $r_{e_2}=E^{(2)}/\tilde R_\mathrm{pre}^{(2)}$ 的比较满足精确不等式
$$\frac{r_{e_1}}{r_{e_2}}=\frac{E^{(1)}/\tilde R_\mathrm{pre}^{(1)}}{E^{(2)}/\tilde R_\mathrm{pre}^{(2)}}=\frac{E^{(1)}}{E^{(2)}}\cdot\frac{\tilde R_\mathrm{pre}^{(2)}}{\tilde R_\mathrm{pre}^{(1)}}.$$
因此：即使两笔实际支付额完全相等（$E^{(1)}=E^{(2)}>0$），只要两源节点的支付前可用余额之比极端（例如 $\tilde R_\mathrm{pre}^{(2)}/\tilde R_\mathrm{pre}^{(1)}=10^4$），其 R2 比值也相差同一极端倍数 $10^4$。反之，对支付额口径（直接以 $E_e$ 作配对权重）或计数口径（权重 $1$），同一源余额差异完全不进入权重比值。

具体推论：当部分节点余额接近零（$\tilde R_\mathrm{pre}$ 很小）而少量节点积累巨额余额（$\tilde R_\mathrm{pre}$ 很大）时，低余额节点发起的支付给出 $r_e\approx1$ 的大比值，而高余额节点发起的小额支付给出 $r_e\approx E_e/\tilde R_\mathrm{pre}\ll1$ 的微小比值；以 $r_e$ 作为十类配对（或配对节点对）的权重时，配对权重分布的变异系数 $\mathrm{CV}_w=\frac{\sqrt{\frac1{10}\sum_p(w_p-\bar w)^2}}{\bar w}$ **会被余额比异质性放大**，而不是被压低（即 $\mathrm{CV}_w(r_e)$ 完全可以大于 $\mathrm{CV}_w(E_e)$ 与 $\mathrm{CV}_w(1)$）。

**证明**。比例恒等式由分数除法定义立得。关于变异系数的无必然压缩性：给出一般充分判据——变异系数对正缩放不变（$\mathrm{CV}_w(\lambda w)=\mathrm{CV}_w(w)$ 对 $\lambda>0$），但对逐元素非线性变换 $w\mapsto w/E$（除以随源变化的余额 $\tilde R_\mathrm{pre}$）不满足单调性。构造一个两行三点显式反例（配对向量长度 10 中仅三组权重非零的情形同样适用，或取简化的任意正数列）：设某三组配对支付额全为 $E=1$，对应源余额分别为 $\tilde R_\mathrm{pre}\in\{1,100,10000\}$，则支付额权重的变异系数为 $0$（全等），而 R2 比值为 $\{1,0.01,0.0001\}$，其均值为 $\frac{1.0101}{3}=0.3367$，标准差约为 $0.4675$，变异系数 $\mathrm{CV}_w\approx1.388\gg0$。同理，若 $\{r_e\}$ 的均值很小而方差大，增加极端比值 $r_e=1$ 会同时增大 $\bar w$ 的偏移与方差。故一般不存在 $\mathrm{CV}_w(r_e)\le\mathrm{CV}_w(E_e)$ 的不等式。$\square$

**不能推出什么**：命题 R-P2 只是比值与方差的初等算术命题，不是主模型不等式定律；它解释了为什么在第 6 节模拟中“换成 R2 边权”不但不能使十类权重收敛到等权（$\mathrm{CV}_w\to0$），反而使 $\mathrm{CV}_w$ 从约 $1.0$ 上升到 $1.89$（短时程）乃至 $2.52$（长时程）。

---

## 6 与数值模拟的真实数据对照（增量实验观测）

本节全部数值来自实际运行生成的数据文件，无任何拟合编造：

- 原始结果数据：`11 数值模拟/节点弦/channel_welding_results.json`；
- 轨迹级精简指标表：`11 数值模拟/节点弦/channel_welding_trajectories.csv`（共 180 行轨迹记录）；
- 采集脚本：`11 数值模拟/节点弦/sim_channel_welding.py`（纯 Python 标准库，`ProcessPoolExecutor` 多进程并行，实际耗时 342.3 s，退出码 0）；
- 配套说明报告：`11 数值模拟/节点弦/通道层R2与谱指标模拟报告.md`。

### 6.1 模拟器最小改造、复现核验与样本分组

对 `node_string_sim.py` 仅做**默认关闭的只读观测增量**：新增可选回调参数 `on_event=None` 与平行回边传递列表 `back_r_list`（成功连接时追加 $E_e/\tilde R_\mathrm{pre}$，删点 `delete_subtree` 中同步过滤），并向回调字典传入 `step, kind, src, dst, R_pre, tilde_pre, E_i, E_e, active, nodes, forward_pairs, back_list, back_r_list`。改造前后的行为一致性经双重核验：12 组基线轨迹在三种模式逐字节一致；首轮 28 条含 $K_5$ 轨迹按原参数与随机种子重放，`first_k5_step` 精确匹配 **28**（28 条），$A_4$ 最优残差最大绝对差 **0.0**（精确为 0）。这证明增量观测没有改变主模型的任何演化轨道与资金账本。

五组样本设置如下：

| 组别 | 轨迹来源与样本量 | 步数与窗口 | 团层样本说明 |
|:---|:---|:---|:---|
| A（`A_k5_600`） | 首轮 28 条含 $K_5$ 轨迹（存活 27 条） | 600 步，窗口 $W=60$ | 全部出现 $K_5$（28/28）；五节点槽位拉普拉斯最小残差 0.726119（原 $K_5$ 组口径）/ 0.351902（全部五节点子集最小口径） |
| B（`B_surv_nok5_600`） | 100 条存活但全程无 $K_5$ 的对照轨迹（存活 100 条） | 600 步，窗口 $W=60$ | 无 $K_5$，团层静态团指标自然为空（下表以“—”处理，不伪造 0） |
| C（`C_k5_ext_3000`） | A 组同一批 28 条含 $K_5$ 种子延长至 3000 步（存活 27 条） | 3000 步，窗口 $W=60$ | 检验长时程是否自发收敛到等权；最小 $K_5$ 残差 0.4587（全子集 0.2307），仍显著非零 |
| D-$W=300$ / D-$W=1000$ | C 组前 12 条子样本（存活 11 条） | 3000 步，窗口 $W=300$ 与 $W=1000$ | 检验放大时间平滑窗口能否压低异质性；**注意这两组是对 12 条子样本统计的，其 $t\le600$ 段均值与 A 组 28 条统计口径样本数不同，不能直接相减** |

所有观测定义严格对应本文与通道层文稿：

- **团层权重 $w_{10}$ 各口径**：在某 5 节点团（或五节点子集）上，把窗口内该配对的有向主动连接事件计数（`win_cnt`）、支付总额 $\sum E_e$（`win_pay`）或 R2 传递因子之和 $\sum r_e$（`win_r2`）作为 10 类配对权重 $w_{ab}$；历史累计口径（`cum_pay`）把窗口换成从开始到当前的全部历史。它们均非负，变异系数 $\mathrm{CV}_w=\sigma(w)/\bar w$ 在 $\bar w>0$ 时计算。
- **通道层权重（定理 J2 的 T6/T7 字典）**：把节点流量向量 $x$（窗口内净流量或累计流量）与权重矩阵组合成 $\mathcal Q$（模拟器中以流量外积加权组合构造候选焊接张量 $\mathcal Q$，此处属候选接口读法），按拉普拉斯字典 $w_{ab}=-\mathcal Q_{ab}$（$a\ne b$）读出十维通道配对权重。由定理 J2 的拉普拉斯锥判据，$w_{ab}\ge0$ 当且仅当 $w$ 落在拉普拉斯正权锥 $L_+$ 内，这与 $\mathcal Q$ 是否半正定无关。
- **谱观测量**：$\varepsilon_\mathrm{iso}:=\dfrac{\lVert M_H-\bar\lambda_M I_4\rVert_F}{\lVert M_H\rVert_F}$（其中 $M_H=Q_\mathrm{Helmert}^{\mathsf T}L(w)Q_\mathrm{Helmert}$，$\bar\lambda_M$ 为其平均特征值；$\varepsilon_\mathrm{iso}=0$ 当且仅当 $M_H$ 为标量矩阵）；$\varepsilon_{C_4}:=\dfrac{\lVert G^\Theta-c_*C_4\rVert_F}{\lVert G^\Theta\rVert_F}$（最小二乘最优 $c_*$，由定理 J1 知 $\varepsilon_{C_4}=0\iff\varepsilon_\mathrm{iso}=0$）；$\mathbf4$ 扇区能量占比 $r_{\mathbf4}:=\dfrac{\lVert E_1u\rVert^2}{\lVert u\rVert^2}$（$u=w-\bar w\mathbf1_{10}$）。**随机零均值各向同性基线**：对均匀随机方向 $u\in W_0^\perp$，由对称性 $\mathbb E[r_{\mathbf4}]=\dfrac{\dim W_1}{\dim W_0^\perp}=\dfrac49\approx0.4444$。

### 6.2 团层实测指标汇总（来自 JSON 精确读取）

| 样本组与阶段 | 团层配对权重口径 | 窗口活跃配对比例 | $\mathrm{CV}_w$ | $\varepsilon_\mathrm{iso}$ | $\varepsilon_{C_4}$ | $\mathbf4$ 扇区能量占比 $r_{\mathbf4}$ |
|:---|:---|:---|:---|:---|:---|:---|
| A（28 条含 $K_5$，$W=60$，全期） | 窗口事件计数 | 0.6345 | 1.0075 | 0.4917 | 0.4283 | 0.5481 |
| A（28 条含 $K_5$，$W=60$，全期） | 窗口支付 $E_e$ | 0.6345 | 1.0623 | 0.5142 | 0.4447 | 0.5719 |
| A（28 条含 $K_5$，$W=60$，全期） | 窗口 R2 比值 $r_e$ | 0.6345 | 1.8860 | 0.7200 | 0.6394 | 0.5190 |
| A（28 条含 $K_5$，$W=60$，全期） | 历史累计支付 $E_e$ | 1.0000 | 0.9220 | 0.4770 | 0.4075 | 0.6079 |
| C（同 28 条延至 3000 步，$W=60$，全期） | 窗口事件计数 | 0.2030 | 2.1490 | 0.7314 | 0.6778 | 0.4718 |
| C（同 28 条延至 3000 步，$W=60$，全期） | 窗口支付 $E_e$ | 0.2030 | 2.1750 | 0.7373 | 0.6815 | 0.4737 |
| C（同 28 条延至 3000 步，$W=60$，全期） | 窗口 R2 比值 $r_e$ | 0.2030 | 2.4983 | 0.8096 | 0.7564 | 0.4759 |
| C（同 28 条延至 3000 步，$W=60$，全期） | 历史累计支付 $E_e$ | 1.0000 | 0.9363 | 0.4825 | 0.4035 | 0.6284 |
| C 后段（$t>600$） | 窗口事件计数 | 0.1721 | 2.2291 | 0.7531 | 0.6974 | 0.4755 |
| C 后段（$t>600$） | 窗口支付 $E_e$ | 0.1721 | 2.2557 | 0.7585 | 0.7018 | 0.4741 |
| C 后段（$t>600$） | 窗口 R2 比值 $r_e$ | 0.1721 | 2.5176 | 0.8123 | 0.7575 | 0.4813 |
| C 后段（$t>600$） | 历史累计支付 $E_e$ | 1.0000 | 0.9065 | 0.4726 | 0.3920 | 0.6391 |
| D-$W=300$（C 的 12 条子样本，全期） | 窗口事件计数 | 0.5395 | 1.3888 | 0.5886 | 0.5280 | 0.5094 |
| D-$W=300$（C 的 12 条子样本，全期） | 窗口支付 $E_e$ | 0.5395 | 1.4272 | 0.5998 | 0.5348 | 0.5143 |
| D-$W=300$（C 的 12 条子样本，全期） | 窗口 R2 比值 $r_e$ | 0.5395 | 1.8759 | 0.7136 | 0.6392 | 0.4877 |
| D-$W=300$（C 的 12 条子样本，全期） | 历史累计支付 $E_e$ | 1.0000 | 0.9295 | 0.4791 | 0.4010 | 0.6356 |
| D-$W=1000$（C 的 12 条子样本，全期） | 窗口事件计数 | 0.8935 | 0.8415 | 0.4356 | 0.3733 | 0.5579 |
| D-$W=1000$（C 的 12 条子样本，全期） | 窗口支付 $E_e$ | 0.8935 | 0.8583 | 0.4414 | 0.3734 | 0.5667 |
| D-$W=1000$（C 的 12 条子样本，全期） | 窗口 R2 比值 $r_e$ | 0.8935 | 1.3708 | 0.6087 | 0.5230 | 0.5264 |
| D-$W=1000$（C 的 12 条子样本，全期） | 历史累计支付 $E_e$ | 1.0000 | 0.9295 | 0.4791 | 0.4010 | 0.6356 |

*注*：B 组（100 条无 $K_5$ 存活对照）所有团层指标均无样本（自然为“—”），符合预期；其通道层指标见下节。C 组后段定义为 $t>600$。

### 6.3 通道层实测指标与回路阻尼比

| 样本组 | 通道层 $w_{ab}=-\mathcal Q_{ab}$ 统计口径 | $w_{ab}>0$ 比例 | 权重均值 $\bar w$ | 各向同性偏离 $\varepsilon_\mathrm{iso}$ | 特征值相对展宽 $\lambda_\mathrm{spread}$ | $r_{\mathbf4}$ |
|:---|:---|:---|:---|:---|:---|:---|
| A（28 条含 $K_5$） | 窗口支付 $E_e$ × 窗口流量 | 0.5128 | 774284.96 | 0.8429 | 3.7323 | 0.5069 |
| A（28 条含 $K_5$） | 窗口 R2 $r_e$ × 窗口流量 | 0.5329 | 5148.41 | 0.8384 | 3.6891 | 0.4950 |
| A（28 条含 $K_5$） | 窗口支付 $E_e$ × 累计流量 | 0.5452 | 9203615.05 | 0.8631 | 3.9620 | 0.4991 |
| B（100 条无 $K_5$ 存活对照） | 窗口支付 $E_e$ × 窗口流量 | 0.4994 | 3254991.85 | 0.8470 | 3.7794 | 0.4914 |
| B（100 条无 $K_5$ 存活对照） | 窗口 R2 $r_e$ × 窗口流量 | 0.5121 | 6790.10 | 0.8460 | 3.7708 | 0.4837 |
| B（100 条无 $K_5$ 存活对照） | 窗口支付 $E_e$ × 累计流量 | 0.5394 | 211058891.62 | 0.8625 | 3.9565 | 0.5115 |
| C（延至 3000 步，全期） | 窗口支付 $E_e$ × 窗口流量 | 0.5257 | 589687.22 | 0.8372 | 3.6718 | 0.5212 |
| C（延至 3000 步，全期） | 窗口 R2 $r_e$ × 窗口流量 | 0.5578 | 4536.11 | 0.8272 | 3.5744 | 0.5156 |
| C（延至 3000 步，全期） | 窗口支付 $E_e$ × 累计流量 | 0.5878 | 94656063.50 | 0.8620 | 3.9473 | 0.4847 |
| D-$W=1000$（12 条子样本） | 窗口支付 $E_e$ × 窗口流量 | 0.5778 | 593359710.53 | 0.8606 | 3.9344 | 0.4722 |
| D-$W=1000$（12 条子样本） | 窗口 R2 $r_e$ × 窗口流量 | 0.5881 | 5104183.53 | 0.8596 | 3.9216 | 0.4759 |
| D-$W=1000$（12 条子样本） | 窗口支付 $E_e$ × 累计流量 | 0.5872 | 1276149843.78 | 0.8635 | 3.9664 | 0.4711 |

回路传递阻尼比 $\eta_k^\mathrm{loop}=\operatorname{tr}((A^{(r)})^k)/\operatorname{tr}(A^k)$（命题 R-P1，对满足 $\operatorname{tr}(A^k)>0$ 的有效轨迹采样求均值）实测为：

| 样本组 | $\eta_2^\mathrm{loop}$ 均值 | $\eta_3^\mathrm{loop}$ 均值 | $\eta_4^\mathrm{loop}$ 均值 |
|:---|:---|:---|:---|
| A（28 条） | 1.486e-03 | 4.341e-04 | 1.588e-05 |
| B（100 条） | 2.943e-03 | 1.169e-04 | 1.432e-04 |
| C（28 条，3000 步） | 3.893e-04 | 3.419e-05 | 2.365e-06 |

### 6.4 五条核心实证结论（与本文定理严格互证）

1. **静态 $K_5$ 图覆盖与窗口内动态差异流覆盖严重脱钩**。
   虽然 28 条轨迹都达到了静态完全图 $K_5$（10 对节点间全部存在过主动边，图论支撑为 10/10 对），但在长度 $W=60$ 的滑动窗口内，实际有差异流发生的配对比例（`active_pair_frac`）在 A 组仅为 **0.6345**，到 C 组 3000 步的后段（$t>600$）更跌至 **0.1721**（10 对配对中平均只有约 **1.7 对**在窗口内活跃，其余 8.3 对处于“沉默冻结”状态）。因此，“图中存在 $K_5$ 的静态边支撑”绝不意味着“十类配对权重在动力学上同时非零地展开”；只用静态 $K_5$ 邻接矩阵做正四单纯形判据会掩盖这一动态稀疏化。

2. **换用 R2 传递因子作边权不仅不收敛到等权，反而通过余额比放大异质性（验证命题 R-P2）**。
   A 组窗口口径下，事件计数权重的 $\mathrm{CV}_w=1.0075$、窗口支付权重 $\mathrm{CV}_w=1.0623$，而窗口 R2 比值权重 $\mathrm{CV}_w$ 跃升至 **1.8860**（对应的 $\varepsilon_{C_4}$ 也从 $0.4283,0.4447$ 升至 $0.6394$）。C 组长时程（3000 步）窗口 R2 权重的 $\mathrm{CV}_w$ 全期达 **2.4983**、后段达 **2.5176**——不仅没有随时间向 $\mathrm{CV}_w=0$（等权）衰减，反而更加偏离等权。原因正是 R-P2 证明的比值结构 $r_e=E_e/\tilde R_\mathrm{pre}$：不同源节点余额 $\tilde R_\mathrm{pre}$ 跨越多个数量级（A 组实测单次 $r_e$ 从全局最小约 $5.37\times10^{-5}$ 到最大 $1.0$），使配对权重被源节点余额比的极端差异主导。

3. **单纯放大时间窗口只能平滑涨落，不能消除遍历期望的非均匀平台；历史累计收敛到非等权期望值**。
   在 12 条子样本上把窗口从 $W=60$ 放大到 $W=300$、$W=1000$：窗口 R2 的 $\mathrm{CV}_w$ 后段从 $1.8860$（28 条）/$1.8712$（12 条 $W=300$）降至 $W=1000$ 的 **1.3189**（全期窗口活跃配对率回升到 $0.8935$、后段为 $0.8834$），但 $\varepsilon_{C_4}$ 仍有 **0.5230**，远未收敛到 $0$。与此同时，历史累计支付口径（`cum_pay`，包含所有曾经发生过的连接，故 `active_pair_frac` 恒为 1）收敛得非常平稳：其 $\mathrm{CV}_w$ 在 A 组为 $0.9220$、C 组全期 $0.9363$、C 组后段 $0.9065$，$\varepsilon_{C_4}$ 后段仍停在 **0.3920**。这说明长时程时间平均收敛到的是一个由节点寿命分布、余额分配和生灭删点历史共同决定的**非均匀遍历期望权重**，而不是定理 T4 假设下需要额外反馈推动的等权点 $\bar w\mathbf1_{10}$。

4. **回路 R2 传递和乐 $\Omega_C$ 极小，回路反馈中的乘性调制被常数背景稀释（命题 R-P1 的直接推论）**。
   实测回路传递阻尼比在各组都非常小（A 组 $\eta_2^\mathrm{loop}\approx1.49\times10^{-3}$、$\eta_3^\mathrm{loop}\approx4.34\times10^{-4}$、$\eta_4^\mathrm{loop}\approx1.59\times10^{-5}$；C 组更是降至 $\eta_2^\mathrm{loop}\approx3.89\times10^{-4}$）。这意味着绝大多数闭合回路的总 R2 传递份额 $\Omega_C=\prod_{e\in C}r_e$ 极其接近 $0$，从而回路衰减因子中的 $(1-\Omega_C)\approx1$ 几乎为常数。换句话说，**把 R2 的回路乘积直接用作反馈核系数，会使反馈耦合强度退化为近似与 $r_e$ 无关的均匀背景**，无法单独提供驱动差异结构或分离 $\mathbf4/\mathbf5$ 扇区所需的微分耦合。

5. **瞬时字典读出的 $w_{ab}$ 约一半为负，越出正权拉普拉斯锥；$\mathbf4$ 扇区占比接近随机基线 $4/9$，无自发正四单纯形对称聚焦**。
   通道层按 $w_{ab}=-\mathcal Q_{ab}$ 读出的权重，$w_{ab}>0$ 的比例在所有组中都只有 **0.499–0.588**（例如 A 组窗口支付口径为 **0.5128**，B 组为 **0.4994**），且 $\min w_{ab}$ 可以是大额负数（A 组窗口支付口径平均 $\bar w$ 约 $7.74\times10^5$，但各采样最小 $w_{ab}$ 的跨轨迹均值低至约 $-4.49\times10^4$，累计口径最小值的跨轨迹均值甚至到 $-9.55\times10^5$）。这直接实证了定理 J2 的核心论断：**决定 $w_{ab}>0$ 的是拉普拉斯锥非对角非正条件，而不是矩阵 $\mathcal Q$ 的半正定性**（流量外积型 $\mathcal Q$ 完全可以半正定，但 $w_{ab}$ 仍大量为负）。同时，各组 $r_{\mathbf4}$（团层约 $0.47$–$0.55$，通道层 `r4_energy` 约 $0.49$–$0.52$）都在随机各向同性期望 $\frac49\approx0.4444$ 附近小幅波动，没有任何一组自发收敛到 $r_{\mathbf4}=1$ 或 $\varepsilon_\mathrm{iso}=0$。此外，全部轨迹实测单层算子秩最大值 `single_layer_max_rank = 1`，R2 越出 $(0,1]$ 次数为 **0**，留存恒等式相对误差在机器精度量级（$\le1.32\times10^{-16}$），为定理 J3 与 R2 定义提供了直接数值佐证。

**综合结论（诚实分层）**：上述 180 条真实轨迹证明了两件事——(i) 仅靠节点弦模拟器内生的生灭、支付与边生灭统计，**不会自动产生定理 T4 的正性前提（$w_p>0$）和等权吸引收敛**；(ii) 要在理论上获得“均值守恒 + 正性保持 + 永不衰减到静态等权 + $\mathbf4/\mathbf5$ 谱分裂”同时成立的通道层动力学，确实需要 §2–§4 所构造的**外加 $S_5$ 等变反馈 $M_\mathrm{fb}$ 与 外部零均值准周期驱动接口**（定理 J5–J7），或者从第一性机制中推导出与该接口等价的作用。前者属于在纯内生统计规则上未观察到的性质，后者属于已严格证明的条件性数学定理与候选接口构造——两者共同把下一步要打通的缺口压缩得非常具体（见 §8）。

---

## 7 外部文献对照（分栏标注，不作第一性依据）

按项目规范，本节检索确认的真实外部文献仅作数学背景与方法论对照，**外部文献结论与 CQM 构造及本文已证定理严格分栏**。本文 Johnson 结合方案与 $S_5$ 表示部分（定理 J4、J5）全部为初等自证，未依赖任何外部文献的定理陈述。

| 外部文献（已确认出处与链接） | 外部文献结论（外部作者观点/结果） | CQM 本文对应内容（本文已证定理 vs 候选构造） |
|:---|:---|:---|
| Laurent Bartholdi, *Counting Paths in Graphs*, Enseign. Math. 45 (1999) 83–131，arXiv:math/0012161（[链接](https://arxiv.org/pdf/math/0012161v2)） | 研究 $d$-正则（不必传递）无向图中路径折返峰（bump）计数的生成函数 $F(u,t)$ 与路径长度生成函数 $G(t)$ 之间的显式变换方程，推广 Grigorchuk–Cohen 的 cogrowth–谱半径关系，导出图自由积与直积的回路级数以及 Ihara–Selberg zeta 函数的推广形式。 | **对照背景**：Bartholdi 的级数通过参数 $u$ 对“折返峰”作组合消元（涉及非回退路径结构）；命题 R-P1 则只对有限有向多重图**按长度 $k$ 不加非回退限制地**求全部闭途径权重总和 $\sum_C\Omega_C=\operatorname{tr}((A^{(r)})^k)$（本文自足证明，未引入 bump 变量或逆边非回退因子）。CQM 通道层跨时刻动态 $K_\mathrm{post}$ 核与图上 zeta/非回退回路级数的深层代数对应仍属未闭合接口（见 §8），本文不借外部公式宣称该对应已建立。 |
| Ayaka Ishikawa, Hideaki Morita, Iwao Sato, *The Ihara expression for generalized weighted zeta functions of Bartholdi type on finite digraphs*, arXiv:2202.06001（[链接](https://arxiv.org/html/2202.06001v1)） | 对允许重边与多重自环的一般有限有向图，给出广义 Bartholdi 型加权 zeta 函数的统一 Ihara 表达式（把按既约闭路定义的乘积型 zeta 函数写为有限矩阵行列式形式，统一已知有限有向图的各类 Ihara 公式）。 | **对照背景**：R2 回路传递乘积 $\Omega_C=\prod_{e\in C}r_e$ 在形式上是带边权的闭途径权重积；但 R-P1 的 $\operatorname{tr}((A^{(r)})^k)$ 包含**立即折返与重复边等非既约闭途径**，而 Ishikawa–Morita–Sato 的行列式 Ihara 表达式来自对既约闭路（素闭路乘积经非回退消元）的计数。两者相差的正是非回退投影贡献，本文不把 Ihara 行列式公式冒充为 R-P1 的等价改写或已接入主模型。 |
| Marko Kostic, *Generalized weighted pseudo-almost periodic solutions and generalized weighted pseudo-almost automorphic solutions of abstract Volterra integro-differential inclusions*, arXiv:1808.02749（[链接](https://arxiv.org/abs/1808.02749)） | 研究 Banach 空间中抽象 Volterra 积分微分包含（inclusions）的广义加权伪几乎自守解与伪几乎周期解的存在唯一性，核心工具是加权伪几乎周期（自守）性质在卷积乘积下的保持定理。 | **对照背景**：本文定理 J6 是**有限维、常系数、严格正实指数混合核**下的自足定理，仅处理有限频率离散谱驱动并给出**显式传递函数分母 $H_\mu(s)$ 与闭式二阶时间平均公式**（不依赖伪几乎周期空间的抽象紧性嵌入定理）。外部一般理论可作后续无限维推广的参考，不替代本文初等证明。 |
| Quentin Griette, Franco Herrera, *Slowly oscillating periodic solutions in a nonlinear Volterra equation with non-symmetric feedback*, arXiv:2506.09564（[链接](https://arxiv.org/abs/2506.09564)） | 研究非对称反馈非线性 Volterra 方程（Gurtin–MacCamy 种群动力学模型的特例）在平凡定态失稳时的慢振荡周期解：通过构造初值前向不变集，将初值集同胚于另一 Banach 空间的凸子集并用不动点方法证明周期解存在，且在奇异参数极限下收敛到离散差分方程的解。 | **对照背景**：外部工作说明即使无非线性对称性，Volterra 记忆核在非线性反馈失稳时也能支撑非平凡的慢振荡周期解，其证明依赖非线性不动点与前向不变集构造；本文定理 J6/J7 走的是另一条**完全线性化（在 $u$ 上线性 $S_5$ 等变反馈 + 外加显式外部零均值准周期源）**路线，不依赖非线性周期分支，而是用 Laplace 变换显式给出稳态解、精确二阶功率公式与正性幅度充分界。CQM 若未来从内生非线性规则推出非线性反馈 $M_\mathrm{fb}(u)$ 并使外部驱动趋于零，才可能进入 Griette–Herrera 型内生周期解问题，本文未做此推广。 |

---

## 8 未闭合接口清单、缺口保留与边界总结

### 8.1 本文严格证明了什么（纯数学闭环部分）

在不新增公设、不改主模型既有定义和数值的前提下，本文把“节点弦/通道层到正四单纯形与差异动力学接口”中的**三处纯数学断点**闭合成了严格定理：

1. **基合同与字典（定理 J1、J2、J3）**：彻底封死了“把非正交简单根 Gram 矩阵写成 $cI_4$”的误置（内禀谱 $cC_4^{-1}$ 严格各向异性）；给出拉普拉斯算子与十维权重 $w_{ab}$ 的精确互逆公式 $w_{ab}=-\mathcal Q_{ab}$（$\mathcal Q\in\operatorname{Sym}^2H$）与正性判据 $w_{ab}\ge0\iff w\in L_+$（与 $\mathcal Q\succeq0$ 无关，并给出半正定出锥反例）；证明单步单层 $\mathcal Q^{(\tau)}$ 秩 $\le1$，永远不可能等于秩 $4$ 的 $5w\operatorname{id}_H$，且“先合并再相乘”的定义 28 与“逐步外积求和”相差非交换交叉项（有理反例差范数平方精确为 $2736$）。
2. **$S_5$ 配对空间谱结构（定理 J4、J5）**：自证 $J(5,2)$ 结合方案乘法表、$\mathbb R^{10}=W_0\oplus W_1\oplus W_2$（$\mathbf1\oplus\mathbf4\oplus\mathbf5$，维数 $1,4,5$，带零和约束的 $W_1$ 定义与不含约束时 $U_\mathrm{plus}$ 维数为 $5$ 的关键辨析，Burnside 特征标内积精确为 $1$ 证不可约）；给出 $O(10)$ 初等投影公式；证明标量反馈与对称完全图耦合 $A_1+A_2$ 在 $W_0^\perp$ 上为标量（$\mu_{\mathbf4}=\mu_{\mathbf5}$）**不可能分裂** $\mathbf4$ 与 $\mathbf5$，而 $c_1\ne c_2$（$\mu_{\mathbf4}\ne\mu_{\mathbf5}$）可独立指定两扇区弛豫系数。
3. **Volterra 核与外部零均值准周期驱动（定理 J6、J7）**：证明正实指数混合核加 $\mu>0$ 反馈在闭右半平面严格正实部、脉冲响应指数衰减；证明有限非零频准周期驱动下的显式稳态解、一阶时间均值为零、二阶功率精确公式；证明常值驱动或无驱动下唯一静态平衡收敛（解释 T36 $\phi_\infty=0$），而纯非零频驱动排除一切静态平衡；证明 $\mu<0$ 时必存在唯一正实极点 $s_*>0$ 导致无条件指数失稳。进一步给出 **J7 闭环定理**：把外部零均值准周期源放在加性驱动位、$\mathcal K$ 放在正实记忆核位，配合 $\mu_{\mathbf4}\ne\mu_{\mathbf5}$，用显式幅度判据 $\varepsilon_\mathrm{amp}=\eta\bar w/B_\mathrm{bound}$（$\eta<1$）同时严格实现**正性保持（$w_p\ge(1-\eta)\bar w>0$）、算术均值逐时刻守恒、二阶方差时间平均为严格非零解析常数且不随时间衰减（等权点为准周期环绕中心而非吸引子）以及 $\mathbf4/\mathbf5$ 频谱分裂**。
4. **R2 观测量组合界（命题 R-P1、R-P2）**：严格证明多重有向图闭途径传递和乐与矩阵迹恒等式 $\sum_C\Omega_C=\operatorname{tr}((A^{(r)})^k)$ 及 $0\le\eta_k^\mathrm{loop}\le1$（不引入逆边因子），并用比例恒等式说明 R2 比值权重放大余额异质性的机制。

### 8.2 本文明确没有证明什么（候选构造成分）

- $S_5$ 等变反馈 $M_\mathrm{fb}=c_0A_0+c_1A_1+c_2A_2$ 作为**通道配对权重 $w_{ab}$ 的动力学反馈算子**，是本文引入的**候选接口构造**。主模型定义 27 的 $\Theta(w)$ 是线性拉普拉斯映射，通道层文稿 T4 的反馈是标量卷积；为什么真实节点弦动力学中相邻配对（$\lvert p\cap q\rvert=1$）的反馈系数 $c_1$ 会与不相交配对（$\lvert p\cap q\rvert=0$）的 $c_2$ 不同，本文**尚未从主模型第一性规则推出**，而是证明了“一旦给定 $c_1\ne c_2$，就能严格产生谱分裂”。
- 定理 J7 中的空间染色向量 $a=(1,-2,3,0,-1,2,-3,1,-2,1)$、反馈比值 $\mu_{\mathbf4}=1.2,\mu_{\mathbf5}=0.2$、核时间尺度 $\tau=(1/\gamma_1,1/(2\gamma_1))$ 与安全系数 $\eta=0.85$ 是为了展示**充分判据可执行且非空**而选取的显式实例，不是从节点弦第一性参数（如 $c$、温度或 $\alpha$）唯一计算出来的定标数值。
- R2 因子 $r_e=E_e/\tilde R_\mathrm{pre}$ 作为加权邻接矩阵 $A^{(r)}$ 的边权属于**候选观测加权**，不改动主模型支付与连接规则。

### 8.3 主模型与通道层既有缺口状态保留清单（一律不改、不升级、不关闭）

本文所有定理均在**不触碰**以下既有缺口状态的前提下成立，相关缺口继续保持原编号与未闭合状态（缺口编号与说明 26（T1）与主模型、通道层文稿台账保持一致）：

| 缺口/台账编号 | 未闭合内容概述 | 本文工作的关系（为什么本文定理不关闭它） |
|:---|:---|:---|
| **缺口 7、缺口 8** | 正四单纯形构型从主模型第一性生灭与支付规则中的自发涌现、以及其参数/对称性的第一性定标 | 本文只证明给定正权重 $w$ 与反馈接口后的几何与谱等价关系（J1、J4），以及显式反馈接口的充分闭环（J7）；180 条模拟恰恰表明纯内生统计不自动收敛到等权（§6），故缺口 7、8 保持未闭合。 |
| **缺口 13** | 逆边（反向连接）因子、跨时刻逆向反馈回路中逆边权重的精确定义与耦合 | R-P1 明确只对有向存活边实例计数，不构造逆边因子；本文没有触碰逆边权重，故缺口 13 保持未闭合。 |
| **缺口 20、缺口 21** | 外部准周期驱动与通道层动力学接口的物理来源与参数自洽（含驱动到实际耦合强度的映射） | 定理 J6、J7 证明了该外部驱动放在加性驱动位时的数学后果（正性、均值守恒、非衰减、频谱分裂），但其耦合向量 $a$ 和幅度系数 $\varepsilon_\mathrm{amp}$ 仍是候选参数，未由通道层原始归一化唯一推出，故缺口 20、21 保持未闭合。 |
| **缺口 25** | 差异动力学 $S_5$ / 表示扇区结构与真实物理（如正四单纯形几何激发、扇区选择定则）之间的第一性桥接 | J5 给出的是数学上 $S_5$ 等变线性算子的最一般形式，未给出主模型内禀动力学为什么选取特定 $(c_0,c_1,c_2)$，故缺口 25 保持未闭合。 |
| **说明 26（对应 T1）** | 通道标签 $S_5$ 与节点槽位 $S_5$ 之间的作用域区分（两套 $S_5$ 不能混作同一个群作用） | 本文在团层与通道层模拟指标中始终分开统计（团层在 5 节点槽位上构造成团与拉普拉斯，通道层在 5 类通道标签上计算 $w_{ab}$ 与 $H$ 上谱），未合并两套 $S_5$ 作用；说明 26（T1）的口径区分继续保持。 |
| **缺口 27、缺口 28** | 单层瞬时算子到聚合焊接度量 $\mathcal Q$ 的时间聚合规则、以及与 $\Theta(w)$ 的一致正权读出 | 定理 J3 证明了单层秩 $\le1$ 的硬上界与聚合非交换性（只能说明为什么不能指望单步给出秩 4 度量），并没有给出从第一性时间积分规则导出同时满足 $w_{ab}>0$ 与 $S_5$ 等变的聚合映射；模拟实测正权重比例仅约 $0.5$。故缺口 27、28 保持未闭合。 |
| **主模型缺口 C 及其他未列缺口** | 主模型台账中的 C 等其余未闭合理论缺口 | 本文不涉及其推导链条，严格保持原状态。 |

### 8.4 下一步拉通的具体数学路线（由本文定理直接指出的可检验问题）

本文定理 J1–J7 与 180 条轨迹模拟合在一起，把后续“拉通差异动力学”的任务从笼统的“寻找相变后外部驱动接口与正四单纯形的联系”收敛为三个**可以用严格数学判据检验**的子问题：

1. **内生反馈矩阵的来源问题**：能否从主模型定义 16–28 的边生灭与配对份额演化方程中，把十维配对权重 $w_{ab}(t)$ 对历史偏离 $u(\tau)$ 的线性化响应算子**显式算出来**（对生灭删点、分支比或泵浦系数作小参数展开），并计算其矩阵元是否自然地分解为 $c_0I+c_1A_1+c_2A_2$ 且满足 $c_1\ne c_2$？若算出的响应算子是对称完全图型（$c_1=c_2$）或纯标量型，则由定理 J5 第 3 条立即可判定内生线性反馈不能自发分裂 $\mathbf4/\mathbf5$，必须寻找非线性（二次及以上）或对称破缺输入项。
2. **聚合字典的正锥穿越条件问题**：既然单层秩 $\le1$（J3）而聚合 $\mathcal Q$ 需要落在正权拉普拉斯锥 $L_+$ 内（J2，即非对角元 $\le0$），需要研究定义 28 中 $\mathcal Q=XL_\mathrm{gr}X^{\mathsf T}$（或时间窗聚合 $\mathcal Q_\mathrm{win}$）的非对角元 $-\mathcal Q_{ab}$ 为正需要节点流量向量 $x$ 满足什么代数条件（例如由图割结构决定的非对角负相关性），并推导 $P(w_{ab}>0)$ 关于图稀疏度/窗口长度 $W$ 的解析估计（与模拟中 `frac_w_positive` $\approx0.51$–$0.59$、窗口 $W$ 增大仅微升的现象对接）。
3. **从外部驱动给定频谱到驱动向量 $a$ 的推导问题**：不再任意指定染色向量 $a$，而是把一个外部准周期源的给定频谱直接投影到十类配对 $\operatorname{Sym}^2H$ 的基上，检验其自然投影系数落在 $W_1\cong\mathbf4$ 还是 $W_2\cong\mathbf5$（或两者混合），并计算自然比值 $\lVert E_1f\rVert/\lVert E_2f\rVert$。若自然投影比值与本文演示实例的谱分裂判据相容，才能说 J7 的接口从“条件性存在定理”推进为“CQM 内禀候选机制”；在此之前，它严格只是数学上已经打通的条件性接口定理。
