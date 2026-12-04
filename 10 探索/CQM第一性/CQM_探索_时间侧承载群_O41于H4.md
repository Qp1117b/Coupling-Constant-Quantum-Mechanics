# CQM 探索：时间侧承载群的落点——$O(4,1)$ 于 $\mathbb H^4$，与长度、质量两侧的排他性

> 本篇接《CQM_探索_自守形式具体选择_权与自守因子.md》§四留下的三条路，给出第四条路并算到底。**本篇仍属 `10 探索/`，不是权威源**，不动 `01`/`06`/Lean，不触发组织层全链。

---

## 一、先说结论

前篇 §四 列出时间侧三条路（① 另取 $SL(2,\mathbb C)$ 于 $\mathfrak H^3$；② 接受与长度侧共用 $PSL(2,\mathbb R)$；③ 维持 `01` 现行口径）。三条都没有落到底：① 缺接口，② 破排他性，③ 缺口原样留着。

本篇给出第四条路，它**同时**解决接口与排他性：

$$\boxed{\text{时间侧承载群 } G=O(4,1),\qquad \text{对称空间 }\mathbb H^4,\qquad \dim G=10}$$

它的来源是单纯形的**顶点空间**，而不是长度侧的边空间或质量侧的边长空间：

$$\mathbb R^5_{\rm vertex}=\mathbf 1\oplus\mathbf 4,\qquad Q=I_5-\frac{2}{5}J_5,\qquad \operatorname{sig}Q=(4,1).$$

三个承载群两两不同构，**排他性成立**：

| 量纲 | 承载群 | $\dim G$ | 对称空间 | 载体 |
|:---|:---|:---:|:---|:---|
| 时间 | $O(4,1)$ | **10** | $\mathbb H^4$ | 顶点空间 $5=\mathbf 1\oplus\mathbf 4$ |
| 长度 | $PSL(2,\mathbb R)$ | **3** | $\mathbb H^2$ | $A_4$ 根格 theta 级数 |
| 质量 | $O(9,1)$ | **45** | $\mathbb H^9$ | 边长空间 $10=\mathbf 1\oplus\mathbf 4\oplus\mathbf 5$ |

维数 $10/3/45$ 两两不同 ⇒ 李群不同构。

---

## 二、$Q$ 的来源：顶点 Gram 加一次翻负

### 2.1 顶点空间与它的自然二次型

5 个顶点中心化后 $v_a=e_a-\frac15\mathbf 1$，其欧氏 Gram 为

$$G_V=V V^{\mathsf T}=I_5-\frac15J_5,\qquad \operatorname{spec}(G_V)=\{0^{(1)},1^{(4)}\}.$$

$G_V$ 的 signature 是 $(4,0)$ 退化的——均匀方向是零方向（中心化的定义），不是负方向。

要得到号差 $(4,1)$，须把均匀方向从零翻到负：

$$Q=I_5-\frac25J_5,\qquad Q-G_V=-\frac15J_5.$$

$$q(\mathbf 1)=-1,\qquad Q\big|_{\mathbf 1^\perp}=I_4\ \text{（四个特征值全为 }1\text{）},\qquad \det Q=-1.$$

**这一步是构造，不是推导**（见 §六）。它的地位与质量侧不同：质量侧的 $M=\frac{8}{25}B$ 由诱导 DeWitt 度规算出，`00/02` §6.0 已有；本篇的 $Q$ 是按「均匀方向＝时钟＝唯一负方向」的口径人为翻负。翻负的理由与质量侧同源（`00/02` §7.1：共形模是唯一负方向），但**没有第二性原理支撑**。

### 2.2 整形式与不变量

$$B_5=5Q=5I_5-2J_5,\qquad \text{元}\in\{3,-2\},\qquad \operatorname{spec}=\{-5^{(1)},5^{(4)}\},\qquad \det B_5=-5^5=-3125.$$

$$\text{不变因子}(B_5)=(1,5,5,5,25),\qquad \operatorname{disc}(B_5)=\det(2B_5)=-2^5\cdot5^5=-100000.$$

$S_5$ 全部 120 个置换保 $B_5$（整数恒等，非近似）。

---

## 三、群论数据（全部算出）

### 3.1 Cartan 分解

$$\dim\mathfrak{so}(4,1)=10,\qquad \dim\mathfrak k=6,\qquad \dim\mathfrak p=4.$$

$$\dim Z_{\mathfrak k}(\mathfrak a)=3=\dim\mathfrak{so}(3),\qquad \dim\mathfrak n=\dim\mathfrak p-\dim\mathfrak a=3,$$

故限制根系 $A_1$，$m_\alpha=3$、$m_{2\alpha}=0$。核对 $6+1+3=10$。

### 3.2 非 Hermitian 判定

$$\dim Z(\mathfrak k)=0$$

（数值：交换子矩阵 $150\times6$ 的 6 个奇异值全为 $\sqrt2$，核维数 0；对照 $O(9,1)$ 的 $\mathfrak{so}(9)$ 核维数同为 0，最小奇异值 $2.6458$。）

$\mathfrak{so}(4)=\mathfrak{su}(2)\oplus\mathfrak{su}(2)$ 半单 ⇒ 中心为 0 ⇒ **$\mathbb H^4$ 非 Hermitian** ⇒ 时间侧同样**没有经典全纯模形式**，无 $j=(cz+d)^k$。这一条与质量侧同型，替换方式相同：$K$-型吸收经典自守因子。

### 3.3 $K$-型

$$S_5\subset K=O(4)\times O(1)\quad(120/120\ \text{保 }Q\ \text{且固定基点 }\mathbf 1/\sqrt5).$$

切空间 $T_Z\mathbb H^4=\mathbf 1^\perp$ 是 4 维，$Q$ 在其上为 $I_4$。$S_5$ 在其上的迹分布

$$\{-1:44,\ 0:45,\ 1:20,\ 2:10,\ 4:1\}$$

与 $S_5$ 标准表示 $\chi_4=\chi_{\rm perm}-1$ 的预测分布**逐项吻合**（$\sum\text{类大小}\cdot\chi_4^2=120$，不可约）。

$$\boxed{\sigma=\mathbf 4=\text{顶点中心化表示，与 `00/02` 的 4 块是同一个 }S_5\text{ 表示}}$$

这是本篇最漂亮的一点：时间侧的 $K$-型就是质量侧 $9=\mathbf 4\oplus\mathbf 5$ 里的那个 $\mathbf 4$。

### 3.4 谱参数

$\mathbb H^4$（$n=4$）上半空间模型 $\Delta=y^2(\partial_y^2+\Delta_x)-(n-2)y\partial_y$：

$$\Delta y^s=s(s-1)y^s-2s\,y^s=s(s-3)y^s.$$

$$\text{泛函方程 }s\leftrightarrow 3-s,\qquad \text{临界线 }\operatorname{Re}s=\frac32,\qquad \text{谱底 }\frac{(n-1)^2}{4}=\frac94.$$

对照：质量侧 $\mathbb H^9$ 是 $s(s-8)$、谱底 $16$、临界线 $\operatorname{Re}s=4$。

### 3.5 $L$-群

$${}^L SO(4,1)=O(5,\mathbb C)\rtimes\operatorname{Gal}(\mathbb C/\mathbb R)\quad(B_2/C_2).$$

$$SO(5)\supset SO(4)\cong SU(2)\times SU(2).$$

对照质量侧 ${}^L SO(9,1)=O(10,\mathbb C)\supset SU(5)\times U(1)$。

---

## 四、整零向量与非余紧性

$B_5$ 在 $\mathbb Q$ 上表 0：

$$x_0=(2,-3,-3,-3,-3)\quad(\text{及其 }S_5\text{ 轨道}),\qquad q_5(x_0)=5\cdot40-2\cdot(-10)^2=200-200=0.$$

| 项 | 值 |
|:---|:---|
| 极小零向量 $\lvert x\rvert^2$ | $40$ |
| 极小零向量个数（模 $\pm$） | **5**（＝顶点数） |
| $S_5$ 轨道 | **单轨道**，稳定子阶 24（$\cong S_4$），$\lvert\text{orbit}\rvert=120/24=5$ |
| 零向量张成的秩 | 5（满秩） |
| 极小零向量形状 | 一个分量 $2$、其余四个 $-3$；$\sum=-10$ |
| $\gcd(B_5x_0)$ | 5 |
| 配平 | $q_5(\mathbf 1)=-25$，$B_5(\mathbf 1,x_0)=50$，$q_5(x_0)=0$ |

由 Godement 判据（整二次型在 $\mathbb Q$ 上表 0 ⇔ 算术格非余紧），$\Gamma=O(B_5,\mathbb Z)$ 非余紧，$\Gamma\backslash\mathbb H^4$ 非紧。实秩 1、Witt 指数 1 ⇒ 只有 0 维尖点，与 $SL(2,\mathbb Z)\backslash\mathbb H^2$ 同型。

**这是时间侧「再生产周期」的载体**：前篇 §四 指出 $z\mapsto z+1$ 是 $\Gamma(5)$ 的幺幂元（长度侧）；本篇给出时间侧自己的幺幂结构——$O(B_5,\mathbb Z)$ 在各向同性直线上的抛物子群。

---

## 五、与单纯形几何的接口：$\mathbb H^4$ 中的正则 4-单纯形

前篇 §四 指出路① 的难点是「须说明 $SL(2,\mathbb C)$ 与单纯形几何的接口」。本篇的 $O(4,1)$ 有一个现成接口：**$\dim\mathbb H^4=4$ 正是单纯形的维数 $D=4$**，正则 4-单纯形可等距嵌入 $\mathbb H^4$。

Lorentz 模型（$\mathbb R^{4,1}$，顶点两两双曲距离 $a$，$c=\cosh a$）给出二面角

$$\cos\theta=\frac{\cosh a}{3\cosh a+1}.$$

| $a$ | $\cosh a$ | $\cos\theta$ | $\theta$ |
|:---:|:---:|:---:|:---:|
| $0$（欧氏极限） | $1$ | $1/4$ | $75.5225^\circ$ |
| $0.5$ | $1.12763$ | $0.25727980$ | $75.0913^\circ$ |
| $1.0$ | $1.54308$ | $0.27411873$ | $74.0905^\circ$ |
| $2.0$ | $3.76220$ | $0.30620348$ | $72.1694^\circ$ |
| $5.0$ | $74.20995$ | $0.33184277$ | $70.6193^\circ$ |
| $a\to\infty$ | $\infty$ | $1/3$ | $70.5288^\circ$ |

$$\theta\in\bigl(\arccos\tfrac13,\ \arccos\tfrac14\bigr)=(70.5288^\circ,\ 75.5225^\circ).$$

欧氏极限 $\theta=\arccos(1/4)$ 正是 `00/02` 用的 4-单纯形二面角。所以 $\mathbb H^4$ 的双曲正则单纯形**连续外延**了 `00` 层的欧氏单纯形，而不是替换它。

---

## 六、不能推出什么

| 本篇内容 | 不能推出什么 |
|:---|:---|
| $Q=I-\frac25J$、$\operatorname{sig}=(4,1)$ | **不能推出** $Q$ 是唯一选择。$G_V=I-\frac15J$（$\operatorname{sig}=(4,0)$ 退化）是更自然的对象；$Q$ 的负方向是**人为翻负**，理由只有「均匀方向＝时钟」这一条口径，没有第二性原理 |
| 三群维数 $10/3/45$ 不同 ⇒ 排他性成立 | 只在**李群不同构**意义下成立。$O(4,1)$ 与 $O(9,1)$ 同为 $O(p,1)$ 型、实秩 1、非 Hermitian、限制根系 $A_1$；「$f$ 实际生成的属性族能否被另一实现**同族重写**」（`01`/§6.5.3 定义 3 注 ① 的原话）本篇**未判** |
| $\mathbb H^4$ 非 Hermitian | **不能推出**时间侧无自守形式。只推出无全纯模形式；Maass／Eisenstein 形式存在 |
| $\sigma=\mathbf 4$ 与 `00/02` 的 4 块同一表示 | **不能推出**这是物理上唯一的选择。$\sigma=\mathbf 1$（标量 Maass）同样合法 |
| 极小零向量 5 个、$S_5$ 单轨道 | **不能推出** $\Gamma\backslash\mathbb H^4$ 只有 1 个尖点类。需 $O(B_5,\mathbb Z)$ 在极小各向同性直线上的完整轨道数，本篇未算 |
| 二面角 $\theta\in(70.53^\circ,75.52^\circ)$ | **不能推出** `00/02` 的 $\varepsilon$ 应改用双曲值。`00/02` §9.2 的 $v_\tau=\sqrt{1-\varepsilon/(2\pi)}$ 用的是欧氏 Regge 亏角；双曲外延只是**接口存在性**的证明，不是替换 |
| 时间侧有承载群 | **不能推出**时间量纲的**数值**（$K_T$）。承载群层有载体 ≠ 量纲来源独立 |
| $O(4,1)$ 于 $\mathbb H^4$ 优于前篇三条路 | 本篇**不代为裁定**。它只说明存在第四条路，且接口与排他性都不破 |

---

## 七、与既有文档的对账

| 本篇内容 | 关系 |
|:---|:---|
| 时间侧 $G=O(4,1)$、$\mathbb H^4$、$\dim G=10$ | **新**（前篇 §四 只列三条路） |
| 顶点空间 $5=\mathbf 1\oplus\mathbf 4$、$Q=I-\frac25J$、$B_5=5I-2J$ | **新** |
| $\dim Z(\mathfrak k)=0$、$\mathbb H^4$ 非 Hermitian | **新** |
| $\sigma=\mathbf 4=\chi_4$、$S_5\subset K$、迹分布吻合 | **新** |
| 谱参数 $s(s-3)$、谱底 $9/4$、临界线 $\operatorname{Re}s=3/2$ | **新** |
| 极小零向量 5 个、$S_5$ 单轨道、$\Gamma$ 非余紧 | **新** |
| $\mathbb H^4$ 中正则 4-单纯形二面角 $\cos\theta=\cosh a/(3\cosh a+1)$ | **新** |
| 长度侧 $PSL(2,\mathbb R)$、$k=2$、$\Gamma_0(5)$、$j=\chi_5(d)(cz+d)^2$ | 引自前篇 |
| 质量侧 $O(9,1)$、$\mathbb H^9$、$9=\mathbf 4\oplus\mathbf 5$、$s(s-8)$、尖点格 $62500\sqrt5$ | 引自前篇与《质量群论》篇 |
| 共形模＝时钟＝唯一负方向 | 引自 `00/02` §7.1 |
| 专属实现三条件、排他性定义 | 引自 `01`/§6.5.3 定义 3 注 |
| `01`/§7.7.5 时间侧缺口；§6.3 关于 $c$ 的口径；§6.5.13 质量分类 | **未改动**（待裁定） |

---

## 八、状态

| 项 | 状态 |
|:---|:---|
| $Q=I-\frac25J$ 的 $\operatorname{sig}=(4,1)$、$\det=-1$、$B_5$ 不变因子 $(1,5,5,5,25)$ | **推出**（精确） |
| $S_5$ 全部 120 元保 $B_5$ | **推出**（整数恒等） |
| Cartan 分解 $10=6+1+3$、$m_\alpha=3$、$m_{2\alpha}=0$ | **推出** |
| $\dim Z(\mathfrak k)=0$ ⇒ $\mathbb H^4$ 非 Hermitian | **推出**（$\mathfrak{so}(4)$ 半单） |
| $\sigma=\mathbf 4=\chi_4$（迹分布逐项吻合） | **推出** |
| 谱参数 $s(s-3)$、谱底 $9/4$ | **推出**（标准数学） |
| 极小零向量 $\lvert x\rvert^2=40$、5 个、$S_5$ 单轨道、秩 5 | **推出** |
| $\Gamma\backslash\mathbb H^4$ 非余紧、有 0 维尖点 | **推出**（Godement 判据） |
| $\cos\theta=\cosh a/(3\cosh a+1)$、欧氏极限 $\arccos(1/4)$ | **推出** |
| 三群维数 $10/3/45$ ⇒ 李群不同构 | **推出** |
| $Q$ 的负方向 | **构造**（人为翻负，无第二性原理） |
| 「同族重写」意义的排他性 | **未判** |
| $\Gamma\backslash\mathbb H^4$ 的尖点类数 | **未算** |
| $K_T$ 的数值 | **未定** |
| 时间侧取 $O(4,1)$ 于 $\mathbb H^4$ 还是前篇三条路 | **待用户** |
| `01` 的任何改动 | **未做** |

---

## 九、可复跑

全部用 `C:/Python314/python.exe`（numpy + sympy），标准数学，无外部数据。

| 断言 | 结果 |
|:---|:---|
| $Q=I-\frac25J$ 特征值 $\{-1^{(1)},1^{(4)}\}$、$\det Q=-1$ | 精确 |
| $B_5=5I-2J$ 特征值 $\{-5^{(1)},5^{(4)}\}$、$\det=-5^5$、不变因子 $(1,5,5,5,25)$ | 精确 |
| $S_5$ 120/120 保 $B_5$ | 整数恒等 |
| $G_V=I-\frac15J$ 特征值 $\{0^{(1)},1^{(4)}\}$；$Q-G_V=-\frac15J$ | 精确 |
| $\dim\mathfrak{so}(4,1)=10$、$\dim\mathfrak k=6$、$\dim\mathfrak p=4$ | 精确 |
| $\dim Z_{\mathfrak k}(\mathfrak a)=3$、$\dim\mathfrak n=3$ | 精确 |
| $\dim Z(\mathfrak k)=0$（6 个奇异值全 $\sqrt2$） | 精确 |
| 对照 $\dim Z(\mathfrak{so}(9))=0$（最小奇异值 $2.6458$） | 精确 |
| $S_5\subset K$（保 $Q$ 且固定基点） | 120/120 |
| 切空间 4 维、$Q$ 在其上为 $I_4$ | 精确 |
| 迹分布 $\{-1:44,0:45,1:20,2:10,4:1\}$ | 与 $\chi_4$ 逐项吻合 |
| $\sum\text{类大小}\cdot\chi_4^2=120$ | 精确（不可约） |
| $q_5(x_0)=0$、$\lvert x_0\rvert^2=40$、极小零向量模 $\pm$ 共 5 个 | 精确 |
| $S_5$ 轨道 5、稳定子阶 24、零向量秩 5 | 精确 |
| $q_5(\mathbf 1)=-25$、$B_5(\mathbf 1,x_0)=50$ | 精确 |
| $\cos\theta$ 欧氏极限 $1/4$、$a\to\infty$ 极限 $1/3$ | 精确 |
| 三群维数 $10/3/45$ | 精确 |
