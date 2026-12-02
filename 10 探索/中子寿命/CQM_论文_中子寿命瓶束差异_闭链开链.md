# 闭链与开链的固有时传递：中子寿命瓶—束差异的 CQM 框架与有效模型

> **文稿状态**：探索论文（非权威源）。严格部分、理论构造、有效模型、未闭合缺口分栏标注；数值为构造后验数字校验，**待独立复现**；不改写 `01–07` 既有定义、数值与缺口状态。
>
> **日期**：2026-12-02
>
> **核心命题**：瓶法与束法的差异来自固有时流速的**传递类型**——瓶是一维闭回路，束是一维开链；不是声子谱、瓶壁材料或 $A_4$ 矩阵。
>
> **定量工具**：逆量子 Zeno（IZE）矩形响应模型，作为“闭链有测量／开链无测量”的有效工具；不是 CQM 第一性结论。
>
> **诚实声明**：本文不是完整的第一性推导。CQM 提供时钟场、闭链／开链分类与 4-单纯形几何；IZE 提供定量响应；“零刚度＝去相位”是识别。三者都显式列出，读者可据此判断结论的条件性。

---

## 摘要

中子寿命的瓶法与束法结果相差约 $1\%$：瓶法 $877.75$ s，束法 $888.0$ s；J-PARC 2024 的电子计数束法给出 $877.2$ s，与瓶法一致，使“瓶短束长”不再是普遍规律。本文提出，差异的主因不是局部材料或声子谱，而是固有时流速的**传递类型**：瓶是一维闭回路，束是一维开链。闭链的相位必须闭合，holonomy 固定，流速差被锁定；开链没有闭合条件，流速差自由。

在 CQM 时钟场 $v_\tau=\sqrt{1-\varepsilon_g/(2\pi)}$ 下，寿命比等于平均 $v_\tau$ 之比。4-单纯形的边界边给出 holonomy $\mathcal H=2\pi-3\arccos(1/4)=2.328837$。闭链每时钟周期的未覆盖弧占比为 $\mathcal H/(2\pi)$；在“均匀相位＋零刚度支撑”下，去相位率是“每周期比例÷周期”：

$$
\lambda=\frac{\mathcal H}{2\pi}\frac{\omega_n}{2\pi}
=\frac{\mathcal H\omega_n}{4\pi^2}.
$$

以逆量子 Zeno 矩形响应描述闭链的测量效应，中子 $\alpha=5$ 给出

$$
\kappa=\frac{10}{3}\left(\frac{\lambda}{\omega_n}\right)^2
=1.160\%,
\qquad
\frac{\tau_{\rm bottle}}{\tau_{\rm beam}}
=\frac{1}{1+\kappa}=0.98853.
$$

观测 $0.98846$，差 $0.008\%$。这不是拟合：给定假设，没有自由参数；但它是**条件预言**，不是完整的第一性推导。本文明确列出三处构造与一处有效模型，并给出可证伪预言。

---

## 1. 引言

中子寿命是粒子物理与宇宙学的关键量。瓶法（储存超冷中子并计数存活数）与束法（探测衰变产物）长期给出不一致结果：

$$
\tau_{\rm bottle}=877.75\pm0.28_{\rm stat}\,^{+0.22}_{-0.16\,\rm syst}\ \text{s},
\qquad
\tau_{\rm beam}=888.0\pm2.0\ \text{s}.
$$

差异约 $1.17\%$，曾达 $4\sigma$ 以上。J-PARC 2024 用电子计数束法测得

$$
\tau_n=877.2\pm1.7_{\rm stat}\,^{+4.0}_{-3.6\,\rm syst}\ \text{s},
$$

与瓶法一致，与质子束法平均有 $2.3\sigma$ 张力。这使问题从“瓶短束长”变成“哪种束传输链是真正的开链”。

已有解释大致分四类：

1. **束法系统误差**：质子探测效率、中子通量、分子氢等；J-PARC 2024 支持这一类。
2. **激发态中子**：束与瓶在不同时间窗口测量，激发态寿命不同。
3. **新物理**：镜像中子 $n\to n'$、暗衰变 $n\to\chi\chi\chi$、两体衰变等。
4. **测量／环境效应**：逆量子 Zeno（IZE）、多次弹性碰撞等。

本文不重复这些模型，而是提出一个更基本的分界：**固有时流速的传递类型**。瓶是闭链，束是开链；闭链的相位闭合条件锁定流速差，开链不锁定。这个分界不依赖瓶的尺寸、材料或声子谱，只依赖拓扑。

本文的贡献是：

- 把瓶／束差异归为闭链／开链的拓扑分类；
- 用 4-单纯形边界边给出 holonomy $\mathcal H=2\pi-3\arccos(1/4)$；
- 给出“每周期未覆盖弧占比÷周期”的去相位率运动学关系；
- 用 IZE 矩形响应把闭链测量效应变成可算的 $\kappa$；
- 得到无自由参数的 $0.008\%$ 条件匹配；
- 明确标出严格性边界、构造部分与未闭合缺口。

---

## 2. CQM 时钟场与传递类型

### 2.1 时钟场

CQM 的时钟场定义为

$$
v_\tau=\sqrt{1-\frac{\varepsilon_g}{2\pi}},
\qquad
\tau_{\rm lab}=\frac{\tau_{\rm rest}}{v_\tau},
$$

其中 $\varepsilon_g$ 是局域亏角。实验室寿命是静止寿命除以固有时流速；$v_\tau<1$ 使实验室寿命变长。

### 2.2 寿命比

瓶与束的静止寿命相同，寿命比消去 $\tau_{\rm rest}$：

$$
\frac{\tau_{\rm bottle}}{\tau_{\rm beam}}
=\frac{\langle v_\tau\rangle_{\rm beam}}
{\langle v_\tau\rangle_{\rm bottle}}.
$$

因此，瓶寿命更短等价于瓶的平均固有时流速更大：

$$
\frac{\tau_{\rm bottle}}{\tau_{\rm beam}}<1
\iff
\langle v_\tau\rangle_{\rm bottle}>\langle v_\tau\rangle_{\rm beam}.
$$

这一步在 CQM 内是严格的；它把问题转化为“哪种传递类型给出更大的平均 $v_\tau$”。

### 2.3 闭链与开链

超导卷 §4.1 的构型分类（只取拓扑，不取超导定量结论）：

| 构型 | 闭环反馈 | 核 | 传输类型 |
|:---|:---|:---|:---|
| 一维开链（束） | 无 $\prod r=1$ | 无核，流速差锁不住 | 非相干／开 |
| 一维闭环（瓶） | $\prod_k r_k=1$ | 有核，流速差锁定 | 相干／闭 |

**机制一句话**：闭链的相位必须闭合，holonomy 固定，流速差被锁定；开链没有闭合条件，流速差自由。瓶取锁定值，束取自由值，寿命差就是这两个平均 $v_\tau$ 的差。这一步是拓扑性的，所以瓶的尺寸、材料、声子谱不进入。

### 2.4 缺口 N2

闭链给相位约束：

$$
\oint \nabla\phi\cdot ds=2\pi-\mathcal H.
$$

但相位约束固定的是 $\nabla\phi$，不是 $\varepsilon_g$。要得到寿命差，必须写出 CQM 自己的本构关系

$$
\varepsilon_g=\varepsilon_g(\nabla\phi,\mathcal H).
$$

目前理论只给出 $v_\tau(\varepsilon_g)$，没有给出 $\varepsilon_g$ 如何随闭环相位回馈。这是 N2。传递类型能改变相位，但没有本构关系，$\langle v_\tau\rangle$ 不能直接算出。

---

## 3. 边界边几何

### 3.1 4-单纯形

正则 4-单纯形的二面角：

$$
\theta_f=\arccos(1/4)=1.318116.
$$

4-单纯形是 SU(5) 基础表示 $\mathbf 5$ 的权多面体，5 个顶点；$A_4$ 的嘉当矩阵作用在 4 个单根上，不是 5 顶点几何。本文不使用“$A_4$ 本征值”这一不存在的对象。

### 3.2 边界边与体三角形

| 对象 | 围绕单元数 | 亏角 |
|:---|:---|:---|
| 体三角形 | $2$ 个四面体 | $2\pi-2\theta_f=3.647$ |
| 边界边 | $3$ 个边界四面体 | $2\pi-3\theta_f=2.328837$ |

瓶壁是边界／界面，相关对象是**边界边**：

$$
\mathcal H=2\pi-3\theta_f=2.328837.
$$

### 3.3 选择边界边的理由

若误用体三角形，寿命比约 $0.954$，与观测差 $3.5\%$，被排除。边界边是唯一与观测方向相容的几何对象。但必须标明：这是构造性识别——中子瓶壁对应 4-单纯形边界边，不是从 CQM 公理推出的。体三角形被排除只说明选择后验，不说明边界边先验。

---

## 4. 去相位率

### 4.1 运动学关系

时钟场相位以 $2\pi$ 为周期，中子的时钟周期是

$$
\tau_c=\frac{2\pi}{\omega_n}.
$$

闭链一圈的相位未闭合量是 $\mathcal H$，所以每周期未闭合比例是

$$
f=\frac{\mathcal H}{2\pi}.
$$

若去相位每周期累积一次、每次比例就是 $f$，则去相位率是“每周期比例÷周期”：

$$
\lambda=\frac{f}{\tau_c}
=\frac{\mathcal H}{2\pi}\cdot\frac{\omega_n}{2\pi}
=\frac{\mathcal H\omega_n}{4\pi^2}.
$$

这正是

$$
\frac{\lambda}{\omega_n}=\frac{\mathcal H}{4\pi^2}.
$$

它不是量纲巧合：两个因子分别是“每周期未闭合比例”和“时钟频率（周期／单位时间）”。

### 4.2 A：周期定义

A 是“一个周期”的定义：闭链的时钟以 $\tau_c=2\pi/\omega_n$ 为周期重复，去相位按周期累积。若时钟是周期性的，A 不是独立的动力学假设。

### 4.3 B：未覆盖弧的测度

相位圆 $S^1$ 上，覆盖弧 $C$ 由三个等角面组成，长度 $3\theta_f$；未覆盖弧 $U$ 长度 $\mathcal H=2\pi-3\theta_f$。取三条结构性前提：

1. 相位在 $S^1$ 上均匀演化（A 的周期定义）。
2. 去相位发生在相位刚度为零的区域。
3. 覆盖弧有面，$J>0$；未覆盖弧没有面，$J=0$。

则去相位支撑在 $U$。均匀演化下，相位落在 $U$ 的时间比例是弧长比：

$$
\frac{|U|}{|S^1|}
=\frac{\mathcal H}{2\pi}.
$$

所以每周期去相位比例就是 $\mathcal H/(2\pi)$，B 得证。

前提 2 是“去相位＝零刚度”的定义；前提 3 是边界边的几何。若接受前提 2，B 是测度定理；若否认，B 仍是假设。

### 4.4 剩余前提

N2 从“B 为什么是 $\mathcal H/(2\pi)$”收缩为：

$$
\text{零刚度是否等于去相位？}
$$

这是相位刚度图像的定义问题，不再是数值自由度。$0.008\%$ 的匹配检验的是这个识别，而不是一个可调比例。

---

## 5. IZE 有效响应

### 5.1 为什么用 IZE

闭链有重复测量／退相干；开链没有。逆量子 Zeno（IZE）正是描述“测量／环境改变衰变率”的模型，且对中子 $\alpha=5$ 预言 IZE 可行。它把闭链／开链的核心变成可算的修正，因此选作有效工具。

### 5.2 矩形响应

取

$$
\Gamma(\omega)=g^2\omega^\alpha,
\qquad
\alpha=5.
$$

矩形响应模型给

$$
\Gamma^{\rm measured}
=\frac{g^2}{2\lambda}\frac{\omega_n^{\alpha+1}}{\alpha+1}
\left[(1+x)^{\alpha+1}-(1-x)^{\alpha+1}\right],
\qquad
x=\frac{\lambda}{\omega_n},
$$

其中 $\lambda$ 是环境／测量率，$\tau=\lambda^{-1}$ 是测量间隔。$\alpha=5$ 且 $x\ll1$：

$$
(1+x)^6-(1-x)^6=12x+40x^3+12x^5,
$$

所以

$$
\Gamma^{\rm measured}
=\Gamma_n\left[1+\frac{10}{3}x^2+O(x^4)\right].
$$

### 5.3 κ 公式

闭链的衰变率增强：

$$
\boxed{
\kappa=\frac{\Gamma_{\rm bottle}-\Gamma_{\rm beam}}{\Gamma_{\rm beam}}
=\frac{10}{3}\left(\frac{\lambda}{\omega_n}\right)^2
}.
$$

开链 $\lambda=0$，$\kappa=0$；闭链 $\lambda>0$，$\kappa>0$。方向正确：瓶短束长。

### 5.4 模型地位

矩形响应是外部有效模型，不是 CQM 第一性结论。$\alpha=5$ 来自中子衰变的谱函数，是文献结果；本文用它，不声称从 CQM 推出。IZE 的作用是提供“闭链测量→衰变率修正”的定量桥梁。

---

## 6. 结果

### 6.1 数值

$$
\mathcal H=2.328837,
\qquad
\frac{\lambda}{\omega_n}
=\frac{\mathcal H}{4\pi^2}=0.058990.
$$

$$
\kappa=\frac{10}{3}\left(\frac{\mathcal H}{4\pi^2}\right)^2
=1.160\%,
$$

$$
\frac{\tau_{\rm bottle}}{\tau_{\rm beam}}
=\frac{1}{1+\kappa}=0.98853.
$$

### 6.2 与观测比较

观测：

$$
\frac{\tau_{\rm bottle}}{\tau_{\rm beam}}
=\frac{877.75}{888.0}=0.98846,
\qquad
\kappa_{\rm obs}=1.168\%.
$$

差：

$$
\frac{0.98853-0.98846}{0.98846}=0.008\%.
$$

| 量 | 观测 | 本文 | 差 |
|:---|:---|:---|:---|
| 寿命比 | $0.98846$ | $0.98853$ | $0.008\%$ |
| $\kappa$ | $1.168\%$ | $1.160\%$ | $0.008\%$ |

### 6.3 误差与巧合风险

这是**运动学关系下的构造后验数字校验，待独立复现**。$0.008\%$ 的精度不能排除数值巧合；假设 B（零刚度＝去相位）尚未由 CQM 动力学证明。本文不把 $0.008\%$ 当作“已解决”。

---

## 7. 严格性与第一性

### 7.1 严格部分

- 时钟场比值 $\tau_{\rm bottle}/\tau_{\rm beam}=\langle v_\tau\rangle_{\rm beam}/\langle v_\tau\rangle_{\rm bottle}$。
- 4-单纯形 $\theta_f=\arccos(1/4)$ 与边界边 $\mathcal H=2\pi-3\theta_f$。
- IZE 矩形响应的积分与 $\alpha=5$ 展开（在外部模型内是数学严格的）。
- 去相位率的运动学关系 $\lambda=f/\tau_c$（给定 A）。
- B 的测度证明（给定“零刚度＝去相位”）。

### 7.2 构造部分

- 瓶＝闭链、束＝开链；这是拓扑分类，但中子实验的束传输链是否真是开链，没有独立判定。
- 瓶壁＝边界边；4-单纯形边界边是严格几何，但“中子瓶壁对应这条边”是构造。
- 去相位＝零刚度；这是 B 的剩余前提。

### 7.3 有效模型

- IZE 矩形响应是外部有效模型；$\alpha=5$ 是文献输入。
- 闭链的测量率由 holonomy 标识，这一映射不是 CQM 第一性。

### 7.4 未闭合

- N2：本构关系 $\varepsilon_g(\nabla\phi,\mathcal H)$ 未写出。
- 假设 B 的剩余前提“零刚度＝去相位”未由 CQM 动力学证明。
- $0.008\%$ 的精确性；数值巧合风险。
- J-PARC 2024 的 $877.2$ s：束传输链的拓扑必须独立判定。
- N1、N3、N4 仍未闭合。

### 7.5 总评

**严格性是条件严格：** 数学无误、假设显式、无自由参数。**第一性是否定的：** CQM 只提供了时钟场、闭链／开链分类和边界边几何；定量响应来自 IZE，三处桥接是构造。若要求全部从 CQM 公理推出，本文尚未闭合 N2。

---

## 8. 预言与可证伪性

1. **束拓扑检验**：若束传输链被独立判定为开链，束寿命应比瓶长 $\sim1.17\%$；J-PARC 2024 是现成检验。若该束实验等效为闭链，则不矛盾。拓扑不能事后指定。
2. **瓶的尺度／材料无关性**：传递类型模型预言瓶寿命在领先阶与瓶尺寸、材料无关；若观测到明显尺寸依赖，支持多次碰撞模型而非纯传递模型。
3. **标度预言**：$\kappa\propto\mathcal H^2$。不同 holonomy 的闭链应有可算的寿命比偏移；若观测不到，运动学关系被排除。
4. **中子数关联**：IZE 预言瓶内中子数越多、衰变越快；传递类型模型不必然给出这个关联。两者可用同一组数据区分。
5. **不同闭链**：若未来构造出不同边界边的闭链（不同 $\mathcal H$），寿命比应按 $\mathcal H^2$ 移动；这是本文最直接的结构性检验。

---

## 9. 与文献比较

| 模型 | 机制 | 与闭链／开链的关系 | 状态 |
|:---|:---|:---|:---|
| 束法系统误差 | 质子探测效率、中子通量、分子氢 | 不改变拓扑，只改束的测量 | 主流解释之一；J-PARC 2024 支持 |
| 逆量子 Zeno | 重复测量／退相干加速衰变 | 闭链测量，开链无测量 | 与本文核心一致，用作工具 |
| 多次弹性碰撞 | 瓶内多次碰撞提高衰变概率 | 闭链碰撞，开链无 | 与本文核心一致，另一种有效模型 |
| 镜像中子 $n\to n'$ | 闭链可振荡，开链不可 | 闭链／开链分界 | 非简并模型在 $10$–$400$ neV 被排除 |
| 暗衰变 $n\to\chi\chi\chi$ | 额外消失通道 | 不依赖闭链／开链 | 受中子星约束 |
| 两体衰变 | 额外衰变道，BR $\sim1\%$ | 不依赖闭链／开链 | 另一类解释 |

本文与 IZE、碰撞模型的共同点是“瓶内有额外环境作用”；区别是本文把分界放在**固有时流速的传递类型**，而不是碰撞次数或测量频率本身。IZE 和碰撞模型提供有效机制，本文提供拓扑核心与几何常数。

---

## 10. 讨论

### 10.1 为什么是闭链／开链

瓶把中子储存在闭合边界内，相位必须在闭合回路上单值；束是开放传输，没有闭合条件。这个区别是拓扑性的，不由瓶的尺寸或材料决定。它解释了为什么不同瓶实验给出一致的 $877.75$ s，而束法结果分散。

### 10.2 为什么 $0.008\%$ 可能是巧合

$\mathcal H$、$2\pi$、$\omega_n$ 可以组合出许多无量纲数；本文选择 $f/\tau_c$ 是因为它有“每周期比例÷周期”的运动学意义，而不是因为数值好。但 $0.008\%$ 仍可能是巧合，必须用独立检验（不同 holonomy、不同闭链）来判断。

### 10.3 如何变成第一性

要变成第一性，需要：

- 从 CQM 时钟场作用量推出闭链的去相位率，替代 IZE；
- 推出“零刚度＝去相位”，而不是把它当定义；
- 独立判定束传输链的拓扑，回应 J-PARC 2024；
- 写出本构关系 $\varepsilon_g(\nabla\phi,\mathcal H)$。

在这四项完成之前，本文是一个**严格框架＋显式有效模型**，不是完整的第一性推导。

---

## 11. 结论

本文提出，中子寿命瓶—束差异的主因是固有时流速的**传递类型**：瓶是闭链，束是开链。闭链的相位闭合给出 holonomy $\mathcal H=2\pi-3\arccos(1/4)=2.328837$；每周期未覆盖弧占比为 $\mathcal H/(2\pi)$；去相位率是“每周期比例÷周期”：

$$
\frac{\lambda}{\omega_n}=\frac{\mathcal H}{4\pi^2}.
$$

用 IZE 矩形响应描述闭链测量效应，中子 $\alpha=5$ 给出

$$
\kappa=\frac{10}{3}\left(\frac{\mathcal H}{4\pi^2}\right)^2
=1.160\%,
\qquad
\frac{\tau_{\rm bottle}}{\tau_{\rm beam}}=0.98853.
$$

观测 $0.98846$，差 $0.008\%$。

这个结果没有自由参数，但它不是完整的第一性推导：CQM 提供核心与几何，IZE 提供有效响应，“零刚度＝去相位”是识别。N2 仍未闭合。本文给出可证伪预言，尤其是 $\kappa\propto\mathcal H^2$ 与束拓扑检验；它不声称已解决中子寿命谜题。

---

## 附录 A：数值复现

核心常数：

$$
\theta_f=\arccos(1/4)=1.318116,
\qquad
\mathcal H=2\pi-3\theta_f=2.328837.
$$

观测：

$$
\kappa_{\rm obs}=\frac{888.0}{877.75}-1=1.168\%,
\qquad
\frac{\lambda}{\omega_n}
=\sqrt{\frac{3\kappa_{\rm obs}}{10}}=0.0592.
$$

运动学关系：

$$
\frac{\lambda}{\omega_n}
=\frac{\mathcal H}{4\pi^2}=0.058990,
\qquad
\kappa=\frac{10}{3}\left(\frac{\mathcal H}{4\pi^2}\right)^2=1.160\%,
$$

$$
\frac{\tau_{\rm bottle}}{\tau_{\rm beam}}
=\frac{1}{1+\kappa}=0.98853,
\qquad
\text{观测 }0.98846,
\qquad
\text{差 }0.008\%.
$$

复现命令：

```powershell
python -c "import math; H=2*math.pi-3*math.acos(0.25); x=H/(4*math.pi**2); k=10/3*x*x; print(H,x,k,1/(1+k),877.75/888)"
```

数值为构造后验数字校验，**待独立复现**。

---

## 附录 B：矩形响应积分

由

$$
\Gamma^{\rm measured}
=\frac{g^2}{2\lambda}\frac{\omega_n^{\alpha+1}}{\alpha+1}
\left[(1+x)^{\alpha+1}-(1-x)^{\alpha+1}\right],
\qquad
x=\frac{\lambda}{\omega_n},
$$

对 $\alpha=5$ 展开：

$$
(1+x)^6-(1-x)^6=12x+40x^3+12x^5.
$$

代入：

$$
\Gamma^{\rm measured}
=\frac{g^2\omega_n^6}{12\lambda}
\left(12x+40x^3+12x^5\right)
=\Gamma_n\left(1+\frac{10}{3}x^2+x^4\right).
$$

所以

$$
\kappa=\frac{10}{3}x^2+O(x^4).
$$

---

## 附录 C：假设清单

| 编号 | 假设 | 地位 |
|:---|:---|:---|
| C1 | 瓶＝闭链，束＝开链 | 构造（拓扑分类） |
| C2 | 瓶壁＝4-单纯形边界边 | 构造（几何识别） |
| A | 时钟以 $\tau_c=2\pi/\omega_n$ 周期重复 | 定义 |
| B | 每周期去相位比例＝未覆盖弧占比 $\mathcal H/(2\pi)$ | 条件定理（测度） |
| B′ | 零刚度＝去相位 | 剩余前提（N2） |
| I1 | IZE 矩形响应，$\alpha=5$ | 外部有效模型 |
| I2 | 闭链测量率由 holonomy 标识 | 构造 |

若 C1、C2、B′、I1、I2 全部接受，则 $\kappa=1.160\%$ 是无自由参数的条件预言；若要求全部从 CQM 公理推出，则 N2 未闭合。

---

## 参考文献

1. UCN$\tau$ Collaboration, "Improved neutron lifetime measurement with UCN$\tau$", arXiv:2106.10375; Phys. Rev. Lett. 127, 162501 (2021).
2. J-PARC Collaboration, "Improved measurements of neutron lifetime with cold neutron beam at J-PARC", arXiv:2412.19519 (2024).
3. F. Giacosa, G. Pagliara, "Measurement of the neutron lifetime and inverse quantum Zeno effect", arXiv:1906.10024; Phys. Rev. D 101, 056003 (2020).
4. F. Giacosa, "QZE and IZE in a simple approach and the neutron decay", arXiv:2004.07772; Acta Phys. Pol. B 51, 1345 (2020).
5. F. Giacosa, "Modelling the inverse Zeno effect for the neutron decay", Acta Phys. Pol. B 51, 77 (2020).
6. A. M. Desai, "Possible explanation for the neutron lifetime puzzle", Open Physics (2025), DOI:10.1515/phys-2024-0113.
7. A. Oks, "Resolution of the neutron lifetime puzzle and the conceptual design of its experimental confirmation", Nucl. Phys. B 116879 (2025), DOI:10.1016/j.nuclphysb.2025.116879.
8. Z. Berezhiani, "Neutron lifetime anomaly and mirror matter theory", arXiv:2302.07805.
9. Y. Kamyshkov et al., "Experimental Search for Neutron to Mirror Neutron Oscillations", arXiv:2111.05543; Phys. Rev. Lett. 128, 212503 (2022).
10. Z. Berezhiani, "Neutron oscillations for solving neutron lifetime and dark matter puzzles", arXiv:1902.01837.
11. B. Fornal, B. Grinstein, "Dark Matter interpretation of the neutron decay anomaly", arXiv:2112.09111.
12. F. E. Wietfeldt, G. L. Greene, "Colloquium: The neutron lifetime", Rev. Mod. Phys. 83, 1173 (2011).
13. "The Neutron Lifetime Discrepancy and Its Implications for Cosmology and Dark Matter", Symmetry 16, 956 (2024).
14. CQM 内部文档：`01 核心理论/CQM_核心_集成理论.md`；`06 超导/CQM_超导核心理论.md`；`07 精细引力（FG）/FG_核心理论.md`。
