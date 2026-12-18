import Mathlib.Data.Matrix.Basic
import Mathlib.Data.Real.Basic
import Mathlib.Data.Fintype.Basic
import Mathlib.Algebra.BigOperators.Fin
import Mathlib.Algebra.BigOperators.Group.Finset.Basic
import Mathlib.LinearAlgebra.Matrix.Notation
import Mathlib.LinearAlgebra.Matrix.Trace
import Mathlib.LinearAlgebra.Matrix.Determinant.Basic
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.NormNum
import Mathlib.Tactic.FinCases
import Mathlib.Tactic.Ring

/-!
# 因果弦：五通道账目、能量代价、三原子事件与 A4 静态结构

本文件形式化节点弦的静态骨架：

- 通道顺序固定为 `产、持、收、支、余`（`produce, hold, receive, spend, remain`），
  单层账目满足平衡 `产 + 收 = 持 + 支 + 余`，带符号坐标落于零和超平面；
- 频率本征值决定固有时 `τ = 1/F`；代价是能量 `E = h F`；
  产出值 `P` 取能量算符的本征值，长度像 `L = h c / P` 是固定系数倒数像；
  长度与固有时不独立成谱；
- 一步内三种原子事件（产出、增殖、连接）互斥且穷尽，概率非负且和为 1；
  无论走哪一通道，每步必付一份维持代价 `E`；
- 增殖支付门槛 `E + h k ≤ R`（先扣本步维持代价，不留欠账）与历史前缀剩余；
- 通道空间的四条简单根坐标、Dynkin 标签、A4 嘉当矩阵 `C4`；
- 节点中心张量、全局事件张量、四维活性张量与 4+1 分解。

本文件只形式化静态代数与账目关系，不把动力学概率核的具体形式、
两对共轭算符的算符实现、相变—对称性约化或 SU(5) 物理紧化写成已证结论。
-/

namespace CQM.CausalString

open scoped BigOperators

noncomputable section

/-! ## 五通道与层账目 -/

/-- 节点弦的五条因果供需通道，枚举次序固定为：产、持、收、支、余。 -/
inductive Channel : Type
  | produce
  | hold
  | receive
  | spend
  | remain
  deriving DecidableEq, Repr

instance : Fintype Channel where
  elems := {Channel.produce, Channel.hold, Channel.receive, Channel.spend, Channel.remain}
  complete := by
    intro x
    cases x <;> simp

abbrev Vec5 := Fin 5 → ℝ

abbrev Vec4 := Fin 4 → ℝ

/-- `k` 阶、每腿五维的张量分量表示：`(Fin k → Channel) → ℝ`。 -/
abbrev Tensor (k : ℕ) := (Fin k → Channel) → ℝ

/-- 单层五通道账目；全部通道非负，且 `产 + 收 = 持 + 支 + 余`。 -/
structure LayerLedger where
  produce : ℝ
  hold : ℝ
  receive : ℝ
  spend : ℝ
  remain : ℝ
  nonneg_produce : 0 ≤ produce
  nonneg_hold : 0 ≤ hold
  nonneg_receive : 0 ≤ receive
  nonneg_spend : 0 ≤ spend
  nonneg_remain : 0 ≤ remain
  balance : produce + receive = hold + spend + remain

namespace LayerLedger

/-- 按固定通道读取对应分量。 -/
def value (x : LayerLedger) : Channel → ℝ
  | Channel.produce => x.produce
  | Channel.hold => x.hold
  | Channel.receive => x.receive
  | Channel.spend => x.spend
  | Channel.remain => x.remain

/-- 带符号五通道坐标：`(产, -持, 收, -支, -余)`。 -/
def signedCoord (x : LayerLedger) : Vec5 :=
  ![x.produce, -x.hold, x.receive, -x.spend, -x.remain]

/-- 带符号五通道坐标逐层零和。 -/
theorem signedCoord_sum_zero (x : LayerLedger) :
    ∑ i : Fin 5, x.signedCoord i = 0 := by
  rw [Fin.sum_univ_five]
  simp [signedCoord]
  linarith [x.balance]

/-- 余量由平衡式直接读出。 -/
theorem remain_eq (x : LayerLedger) :
    x.remain = x.produce + x.receive - x.hold - x.spend := by
  linarith [x.balance]

end LayerLedger

/-! ## 固有频率、固有时、能量代价与长度像 -/

/-- 固有时读数 `τ = 1/F`，由固有频率倒数给出，不独立成谱。 -/
def properTime (F : ℝ) : ℝ := 1 / F

/-- 代价能量 `E = h F`。 -/
def costEnergy (h F : ℝ) : ℝ := h * F

/-- 长度像 `L = h c / P`，由产出 `P` 经固定系数倒数给出，不独立成谱。 -/
def lengthImage (h c P : ℝ) : ℝ := h * c / P

theorem properTime_pos {F : ℝ} (hF : 0 < F) : 0 < properTime F := by
  simpa [properTime] using inv_pos.mpr hF

theorem costEnergy_pos {h F : ℝ} (hh : 0 < h) (hF : 0 < F) :
    0 < costEnergy h F := by
  exact mul_pos hh hF

theorem lengthImage_pos {h c P : ℝ} (hh : 0 < h) (hc : 0 < c) (hP : 0 < P) :
    0 < lengthImage h c P := by
  exact div_pos (mul_pos hh hc) hP

theorem lengthImage_eq_mul_inv (h c P : ℝ) :
    lengthImage h c P = h * c * P⁻¹ := by
  simp [lengthImage, div_eq_mul_inv]

/-- 节点静态参数：固有频率 `F`、能量代价 `E = h F`、产出值 `P`、长度像 `L = h c / P`。 -/
structure NodeParams where
  h : ℝ
  c : ℝ
  F : ℝ
  P : ℝ
  h_pos : 0 < h
  c_pos : 0 < c
  F_pos : 0 < F
  P_pos : 0 < P

namespace NodeParams

/-- 代价能量 `E = h F`。 -/
def cost (x : NodeParams) : ℝ := costEnergy x.h x.F

/-- 固有时 `τ = 1/F`。 -/
def tau (x : NodeParams) : ℝ := properTime x.F

/-- 长度像 `L = h c / P`。 -/
def ell (x : NodeParams) : ℝ := lengthImage x.h x.c x.P

theorem cost_pos (x : NodeParams) : 0 < x.cost :=
  costEnergy_pos x.h_pos x.F_pos

theorem tau_pos (x : NodeParams) : 0 < x.tau :=
  properTime_pos x.F_pos

theorem ell_pos (x : NodeParams) : 0 < x.ell :=
  lengthImage_pos x.h_pos x.c_pos x.P_pos

theorem cost_eq (x : NodeParams) : x.cost = x.h * x.F := rfl

theorem tau_eq_inv (x : NodeParams) : x.tau = 1 / x.F := rfl

theorem ell_eq (x : NodeParams) : x.ell = x.h * x.c / x.P := rfl

end NodeParams

/-! ## 三原子事件：产出、增殖、连接 -/

/-- 一步内三种互斥且穷尽的原子事件。 -/
inductive AtomicEvent : Type
  | produce
  | proliferate
  | connect
  deriving DecidableEq, Repr

/-- 三种原子事件两两不同。 -/
theorem atomicEvent_produce_ne_proliferate :
    AtomicEvent.produce ≠ AtomicEvent.proliferate := by decide

theorem atomicEvent_produce_ne_connect :
    AtomicEvent.produce ≠ AtomicEvent.connect := by decide

theorem atomicEvent_proliferate_ne_connect :
    AtomicEvent.proliferate ≠ AtomicEvent.connect := by decide

/-- 单步三原子事件的概率分布：三项非负且总和为 1。 -/
structure StepProbability where
  pProduce : ℝ
  pProliferate : ℝ
  pConnect : ℝ
  nonneg_produce : 0 ≤ pProduce
  nonneg_proliferate : 0 ≤ pProliferate
  nonneg_connect : 0 ≤ pConnect
  total_one : pProduce + pProliferate + pConnect = 1

namespace StepProbability

theorem produce_le_one (p : StepProbability) : p.pProduce ≤ 1 := by
  linarith [p.nonneg_proliferate, p.nonneg_connect, p.total_one]

theorem proliferate_le_one (p : StepProbability) : p.pProliferate ≤ 1 := by
  linarith [p.nonneg_produce, p.nonneg_connect, p.total_one]

theorem connect_le_one (p : StepProbability) : p.pConnect ≤ 1 := by
  linarith [p.nonneg_produce, p.nonneg_proliferate, p.total_one]

/-- 产出与增殖的互斥：二者概率之和不超过 1。 -/
theorem produce_add_proliferate_le_one (p : StepProbability) :
    p.pProduce + p.pProliferate ≤ 1 := by
  linarith [p.nonneg_connect, p.total_one]

/-- 产出与连接的互斥：二者概率之和不超过 1。 -/
theorem produce_add_connect_le_one (p : StepProbability) :
    p.pProduce + p.pConnect ≤ 1 := by
  linarith [p.nonneg_proliferate, p.total_one]

/-- 增殖与连接的互斥：二者概率之和不超过 1。 -/
theorem proliferate_add_connect_le_one (p : StepProbability) :
    p.pProliferate + p.pConnect ≤ 1 := by
  linarith [p.nonneg_produce, p.total_one]

/-- 任一通道的概率等于 1 减去其余两者的概率。 -/
theorem produce_eq_one_sub (p : StepProbability) :
    p.pProduce = 1 - p.pProliferate - p.pConnect := by
  linarith [p.total_one]

end StepProbability

/-- 单步事件后的剩余：先扣本步维持代价 `E`。 -/
def afterCost (R E : ℝ) : ℝ := R - E

theorem afterCost_le {R E : ℝ} (hE : 0 ≤ E) : afterCost R E ≤ R := by
  unfold afterCost
  linarith

theorem afterCost_nonneg_iff (R E : ℝ) : 0 ≤ afterCost R E ↔ E ≤ R := by
  unfold afterCost
  constructor <;> intro h <;> linarith

/-! ## 支付门槛、增殖上界与历史前缀 -/

/-- 前向边支付谓词：可用余额覆盖代价。 -/
def Payable (available cost : ℝ) : Prop := cost ≤ available

theorem payable_mono {r₁ r₂ cost : ℝ} (hr : r₁ ≤ r₂) (hp : Payable r₁ cost) :
    Payable r₂ cost := le_trans hp hr

/-- 增殖可行：先付本步维持代价 `E`，再付新节点代价 `h k`，合计不超过事件前剩余 `R`。 -/
def ProliferationAffordable (R E h : ℝ) (k : ℕ) : Prop :=
  E + h * (k : ℝ) ≤ R

theorem proliferationAffordable_imp_cost_payable {R E h : ℝ} {k : ℕ}
    (hk : 0 ≤ (k : ℝ)) (hh : 0 ≤ h)
    (hp : ProliferationAffordable R E h k) : Payable R E := by
  unfold ProliferationAffordable at hp
  unfold Payable
  linarith [mul_nonneg hh hk]

theorem proliferationAffordable_imp_new_cost_payable {R E h : ℝ} {k : ℕ}
    (hE : 0 ≤ E)
    (hp : ProliferationAffordable R E h k) : Payable R (h * (k : ℝ)) := by
  unfold ProliferationAffordable at hp
  unfold Payable
  linarith

theorem proliferationAffordable_mono_k {R E h : ℝ} {k k' : ℕ}
    (hh : 0 ≤ h) (hkk : k' ≤ k)
    (hp : ProliferationAffordable R E h k) :
    ProliferationAffordable R E h k' := by
  unfold ProliferationAffordable at hp ⊢
  have hk : (k' : ℝ) ≤ (k : ℝ) := Nat.cast_le.mpr hkk
  have hm : h * (k' : ℝ) ≤ h * (k : ℝ) := mul_le_mul_of_nonneg_left hk hh
  linarith

/-- 节点各历史层的账目族。 -/
structure HistoryState where
  layers : ℕ → LayerLedger

namespace HistoryState

/-- 截至层 `n`（不含 `n`）的累计余量。 -/
def prefixRemain (h : HistoryState) (n : ℕ) : ℝ :=
  (Finset.range n).sum (fun τ => (h.layers τ).remain)

theorem prefixRemain_zero (h : HistoryState) : h.prefixRemain 0 = 0 := by
  simp [prefixRemain]

theorem prefixRemain_succ (h : HistoryState) (n : ℕ) :
    h.prefixRemain (n + 1) = h.prefixRemain n + (h.layers n).remain := by
  simp [prefixRemain, Finset.sum_range_succ]

theorem prefixRemain_nonneg (h : HistoryState) (n : ℕ) :
    0 ≤ h.prefixRemain n := by
  induction n with
  | zero => simp [prefixRemain]
  | succ n ih =>
      rw [prefixRemain_succ]
      exact add_nonneg ih (h.layers n).nonneg_remain

theorem prefixRemain_mono (h : HistoryState) (n : ℕ) :
    h.prefixRemain n ≤ h.prefixRemain (n + 1) := by
  rw [prefixRemain_succ]
  exact le_add_of_nonneg_right (h.layers n).nonneg_remain

end HistoryState

/-- 支付门槛 `E ≤ B` 时，支付后余额 `B - E` 非负。 -/
theorem payable_buffer_nonneg {B E : ℝ} (hp : Payable B E) :
    0 ≤ B - E := by
  unfold Payable at hp
  linarith

/-! ## A4 嘉当矩阵与通道根坐标 -/

/-- `A4` 的嘉当矩阵 `C4`。 -/
def C4 : Matrix (Fin 4) (Fin 4) ℝ :=
  !![2, -1, 0, 0;
     -1, 2, -1, 0;
     0, -1, 2, -1;
     0, 0, -1, 2]

/-- 简易矩阵乘向量实现，用于逐分量证明。 -/
def mulC4 (v : Vec4) : Vec4 :=
  ![2 * v 0 - v 1,
    -v 0 + 2 * v 1 - v 2,
    -v 1 + 2 * v 2 - v 3,
    -v 2 + 2 * v 3]

theorem C4_mulVec_eq (v : Vec4) : C4.mulVec v = mulC4 v := by
  funext i
  fin_cases i <;> simp [C4, mulC4, Matrix.mulVec, dotProduct, Fin.sum_univ_four] <;> ring

/-- 简单根坐标：`(产, 产-持, 产-持+收, 余)`。 -/
def simpleRootCoord (x : LayerLedger) : Vec4 :=
  ![x.produce,
    x.produce - x.hold,
    x.produce - x.hold + x.receive,
    x.remain]

/-- Dynkin 标签：`(产+持, -(收+持), 收+支, 余-支)`。 -/
def dynkinLabel (x : LayerLedger) : Vec4 :=
  ![x.produce + x.hold,
    -(x.receive + x.hold),
    x.receive + x.spend,
    x.remain - x.spend]

theorem mulC4_simpleRootCoord (x : LayerLedger) :
    mulC4 (simpleRootCoord x) = dynkinLabel x := by
  funext i
  fin_cases i <;> simp [mulC4, simpleRootCoord, dynkinLabel] <;> linarith [x.balance]

/-- 同一账目状态的简单根坐标经 `C4` 读出 Dynkin 标签。 -/
theorem C4_mulVec_simpleRootCoord (x : LayerLedger) :
    C4.mulVec (simpleRootCoord x) = dynkinLabel x := by
  rw [C4_mulVec_eq]
  exact mulC4_simpleRootCoord x

theorem C4_trace : C4.trace = 8 := by
  unfold Matrix.trace
  rw [Fin.sum_univ_four]
  simp [C4]
  norm_num

theorem C4_det : C4.det = 5 := by
  rw [Matrix.det_succ_row_zero]
  rw [Fin.sum_univ_four]
  have h : (Fin.succAbove (1 : Fin 4) (2 : Fin 3) : Fin 4) = 3 := by decide
  simp [C4, Matrix.det_fin_three, h]
  norm_num

/-! ## 高阶张量与全局—节点分解 -/

/-- 全局 `k` 阶事件张量：同时带物理节点槽与五通道腿。 -/
abbrev GlobalEventTensor (Node : Type) (k : ℕ) :=
  (Fin k → Node) → Tensor k

/-- 固定中心节点后的节点中心 `k` 阶张量。 -/
abbrev NodeTensor (k : ℕ) := Tensor k

/-- 固定中心节点并取其余参与者的全局事件切片。 -/
def nodeSlice {Node : Type} {k : ℕ}
    (E : GlobalEventTensor Node (k + 1)) (center : Node) :
    (Fin k → Node) → Tensor (k + 1) :=
  fun rest => E (Fin.cons center rest)

/-- 固定前 `k` 条腿后，对最后一条腿作带符号零和读取。 -/
def legBalance {k : ℕ} (T : Tensor (k + 1)) (τ : Fin k → Channel) : ℝ :=
  T (Fin.cons Channel.produce τ) -
    T (Fin.cons Channel.hold τ) +
    T (Fin.cons Channel.receive τ) -
    T (Fin.cons Channel.spend τ) -
    T (Fin.cons Channel.remain τ)

/-- 每条激活腿均满足带符号零和的张量。 -/
def BalancedTensor (k : ℕ) : Type :=
  { T : Tensor (k + 1) // ∀ τ : Fin k → Channel, legBalance T τ = 0 }

def zeroTensor (k : ℕ) : Tensor k := fun _ => 0

theorem zeroTensor_legBalance (k : ℕ) (τ : Fin k → Channel) :
    legBalance (zeroTensor (k + 1)) τ = 0 := by
  simp [legBalance, zeroTensor]

def zeroBalanced (k : ℕ) : BalancedTensor k :=
  ⟨zeroTensor (k + 1), zeroTensor_legBalance k⟩

/-- 带符号零和约束对张量逐点加法保持。 -/
theorem legBalance_add {k : ℕ} (T U : Tensor (k + 1)) (τ : Fin k → Channel) :
    legBalance (fun σ => T σ + U σ) τ = legBalance T τ + legBalance U τ := by
  simp [legBalance]
  ring

/-! ## 4+1 分解：四维活性张量与余/历史独立承载 -/

/-- 四维活性通道的坐标空间。 -/
abbrev VecActive := Fin 4 → ℝ

/-- `k` 阶、每腿四维的活性张量。 -/
abbrev Tensor4 (k : ℕ) := (Fin k → Fin 4) → ℝ

/-- 二阶四维张量的矩阵实现（能动张量原型的候选载体）。 -/
abbrev SecondOrder4 := Matrix (Fin 4) (Fin 4) ℝ

namespace LayerLedger

/-- 完整五通道带符号向量的四维活性部分：产、-持、收、-支。 -/
def activeSignedCoord (x : LayerLedger) : VecActive :=
  ![x.produce, -x.hold, x.receive, -x.spend]

/-- 四维活性坐标的带符号和等于余量。 -/
theorem activeSignedCoord_sum_eq_remain (x : LayerLedger) :
    ∑ i : Fin 4, x.activeSignedCoord i = x.remain := by
  rw [Fin.sum_univ_four]
  simp [activeSignedCoord]
  linarith [x.balance]

end LayerLedger

/-- 将四维活性坐标嵌入五维零和超平面；第五分量由余量承担。 -/
def embedActiveToFive (u : VecActive) : Vec5 :=
  ![u 0, u 1, u 2, u 3, -(u 0 + u 1 + u 2 + u 3)]

theorem embedActiveToFive_sum_zero (u : VecActive) :
    ∑ i : Fin 5, embedActiveToFive u i = 0 := by
  rw [Fin.sum_univ_five]
  simp [embedActiveToFive]

/-- 五维带符号坐标等于活性四维坐标的零和嵌入。 -/
theorem signedCoord_eq_embed_active (x : LayerLedger) :
    x.signedCoord = embedActiveToFive x.activeSignedCoord := by
  funext i
  fin_cases i <;> simp [LayerLedger.signedCoord, LayerLedger.activeSignedCoord, embedActiveToFive]
  all_goals linarith [x.balance]

/-- 从五维零和嵌入投影回四维活性部分。 -/
def projectActiveFromFive (v : Vec5) : VecActive :=
  fun i => v (Fin.castSucc i)

theorem projectActive_embedActiveToFive (u : VecActive) :
    projectActiveFromFive (embedActiveToFive u) = u := by
  funext i
  fin_cases i <;> simp [projectActiveFromFive, embedActiveToFive]

theorem embedActiveToFive_projectActive (v : Vec5)
    (hv : ∑ i : Fin 5, v i = 0) :
    embedActiveToFive (projectActiveFromFive v) = v := by
  funext i
  fin_cases i <;> simp [embedActiveToFive, projectActiveFromFive]
  rw [Fin.sum_univ_five] at hv
  linarith

/-- 五维零和超平面与四维活性空间之间的 4+1 分解等价。 -/
def zeroSumEquivActive : {v : Vec5 // ∑ i : Fin 5, v i = 0} ≃ VecActive where
  toFun v := projectActiveFromFive v.1
  invFun u := ⟨embedActiveToFive u, embedActiveToFive_sum_zero u⟩
  left_inv v := by
    apply Subtype.ext
    exact embedActiveToFive_projectActive v.1 v.2
  right_inv u := projectActive_embedActiveToFive u

/-- 余量由四维活性部分直接读出：余 = 产 - 持 + 收 - 支。 -/
theorem remain_eq_active (x : LayerLedger) :
    x.remain = x.produce - x.hold + x.receive - x.spend := by
  linarith [x.balance]

/-- 活性四维坐标的前缀和变换，将其送入简单根坐标。 -/
def prefixCoord (u : VecActive) : Vec4 :=
  ![u 0, u 0 + u 1, u 0 + u 1 + u 2, u 0 + u 1 + u 2 + u 3]

/-- 简单根坐标等于活性四维坐标的前缀和变换。 -/
theorem simpleRootCoord_eq_prefix_active (x : LayerLedger) :
    simpleRootCoord x = prefixCoord x.activeSignedCoord := by
  funext i
  fin_cases i <;> simp [simpleRootCoord, prefixCoord, LayerLedger.activeSignedCoord]
  all_goals linarith [x.balance]

/-- N 阶四维张量在 N=2 时与 4×4 矩阵（二阶四维张量）对应。 -/
def pairTensorToMatrix (T : Tensor4 2) : SecondOrder4 :=
  fun i j => T (fun r => if r = 0 then i else j)

def matrixToPairTensor (M : SecondOrder4) : Tensor4 2 :=
  fun σ => M (σ 0) (σ 1)

theorem pairTensorToMatrix_matrixToPairTensor (M : SecondOrder4) :
    pairTensorToMatrix (matrixToPairTensor M) = M := by
  ext i j
  simp [pairTensorToMatrix, matrixToPairTensor]

theorem matrixToPairTensor_pairTensorToMatrix (T : Tensor4 2) :
    matrixToPairTensor (pairTensorToMatrix T) = T := by
  funext σ
  simp only [matrixToPairTensor, pairTensorToMatrix]
  congr 1
  funext r
  fin_cases r <;> simp

/-- 二元通道转移张量：仅“支→收”分量非零。 -/
def pairTransfer (q : ℝ) : Tensor4 2 :=
  fun σ => if σ 0 = 3 ∧ σ 1 = 2 then q else 0

/-- 二元转移张量的“支→收”矩阵元等于转移量。 -/
theorem pairTransfer_spend_receive (q : ℝ) :
    pairTensorToMatrix (pairTransfer q) 3 2 = q := by
  simp [pairTransfer, pairTensorToMatrix]

/-! ## 带符号层流量、存活条件与多步历史 -/

/-- 一般层流量：产、持、收、支四活性通道非负，余量由平衡式读出并可为负。 -/
structure LayerFlow where
  produce : ℝ
  hold : ℝ
  receive : ℝ
  spend : ℝ
  nonneg_produce : 0 ≤ produce
  nonneg_hold : 0 ≤ hold
  nonneg_receive : 0 ≤ receive
  nonneg_spend : 0 ≤ spend

namespace LayerFlow

/-- 单层平衡余量：产 - 持 + 收 - 支（允许为负，表示由历史前缀覆盖的赤字）。 -/
def remain (x : LayerFlow) : ℝ :=
  x.produce - x.hold + x.receive - x.spend

/-- 活性四维坐标：产、-持、收、-支。 -/
def activeSignedCoord (x : LayerFlow) : VecActive :=
  ![x.produce, -x.hold, x.receive, -x.spend]

theorem activeSignedCoord_sum_eq_remain (x : LayerFlow) :
    ∑ i : Fin 4, x.activeSignedCoord i = x.remain := by
  rw [Fin.sum_univ_four]
  simp [activeSignedCoord, remain]
  ring

/-- 五通道带符号坐标由四维活性部分零和嵌入得到。 -/
def signedCoord (x : LayerFlow) : Vec5 :=
  embedActiveToFive x.activeSignedCoord

theorem signedCoord_sum_zero (x : LayerFlow) :
    ∑ i : Fin 5, x.signedCoord i = 0 := by
  exact embedActiveToFive_sum_zero x.activeSignedCoord

/-- 带历史余额 `B` 的存活条件：`B + 本层余量 ≥ 0`。 -/
def survivesWith (x : LayerFlow) (B : ℝ) : Prop :=
  0 ≤ B + x.remain

theorem survivesWith_iff (x : LayerFlow) (B : ℝ) :
    x.survivesWith B ↔
      x.produce + x.receive + B ≥ x.hold + x.spend := by
  unfold survivesWith remain
  constructor <;> intro h <;> linarith

end LayerFlow

/-- 在活性四维坐标上沿第 `a` 个通道坐标平移 `s`。 -/
def activeTranslate (u : VecActive) (a : Fin 4) (s : ℝ) : VecActive :=
  fun i => u i + if i = a then s else 0

theorem activeTranslate_sum (u : VecActive) (a : Fin 4) (s : ℝ) :
    ∑ i : Fin 4, activeTranslate u a s i = (∑ i : Fin 4, u i) + s := by
  fin_cases a <;> simp [activeTranslate, Fin.sum_univ_four] <;> ring

/-- 零向量出发的单步通道偏移向量。 -/
def activeStepVector (a : Fin 4) (s : ℝ) : VecActive :=
  activeTranslate (fun _ => 0) a s

def productionOffset (Δ : ℝ) : VecActive := activeStepVector 0 Δ
def holdOffset (Δ : ℝ) : VecActive := activeStepVector 1 (-Δ)
def receiveOffset (Δ : ℝ) : VecActive := activeStepVector 2 Δ
def spendOffset (Δ : ℝ) : VecActive := activeStepVector 3 (-Δ)

theorem productionOffset_sum (Δ : ℝ) :
    ∑ i : Fin 4, productionOffset Δ i = Δ := by
  have h := activeTranslate_sum (fun _ : Fin 4 => 0) 0 Δ
  simpa [productionOffset, activeStepVector] using h

theorem holdOffset_sum (Δ : ℝ) :
    ∑ i : Fin 4, holdOffset Δ i = -Δ := by
  have h := activeTranslate_sum (fun _ : Fin 4 => 0) 1 (-Δ)
  simpa [holdOffset, activeStepVector] using h

theorem receiveOffset_sum (Δ : ℝ) :
    ∑ i : Fin 4, receiveOffset Δ i = Δ := by
  have h := activeTranslate_sum (fun _ : Fin 4 => 0) 2 Δ
  simpa [receiveOffset, activeStepVector] using h

theorem spendOffset_sum (Δ : ℝ) :
    ∑ i : Fin 4, spendOffset Δ i = -Δ := by
  have h := activeTranslate_sum (fun _ : Fin 4 => 0) 3 (-Δ)
  simpa [spendOffset, activeStepVector] using h

/-- 生产事件在五通道零和坐标中的根步为 `Δ(产 - 余)`。 -/
theorem embed_productionOffset (Δ : ℝ) :
    embedActiveToFive (productionOffset Δ) = ![Δ, 0, 0, 0, -Δ] := by
  funext i
  fin_cases i <;> simp [embedActiveToFive, productionOffset, activeStepVector, activeTranslate]

/-- 自持事件在五通道零和坐标中的根步为 `Δ(余 - 持)`。 -/
theorem embed_holdOffset (Δ : ℝ) :
    embedActiveToFive (holdOffset Δ) = ![0, -Δ, 0, 0, Δ] := by
  funext i
  fin_cases i <;> simp [embedActiveToFive, holdOffset, activeStepVector, activeTranslate]

/-- 收入事件在五通道零和坐标中的根步为 `Δ(收 - 余)`。 -/
theorem embed_receiveOffset (Δ : ℝ) :
    embedActiveToFive (receiveOffset Δ) = ![0, 0, Δ, 0, -Δ] := by
  funext i
  fin_cases i <;> simp [embedActiveToFive, receiveOffset, activeStepVector, activeTranslate]

/-- 支出事件在五通道零和坐标中的根步为 `Δ(余 - 支)`。 -/
theorem embed_spendOffset (Δ : ℝ) :
    embedActiveToFive (spendOffset Δ) = ![0, 0, 0, -Δ, Δ] := by
  funext i
  fin_cases i <;> simp [embedActiveToFive, spendOffset, activeStepVector, activeTranslate]

/-- 带符号层历史：允许单层赤字，由累计前缀余额判断存活。 -/
structure FlowHistory where
  layers : ℕ → LayerFlow

namespace FlowHistory

/-- 截至层 `n`（不含 `n`）的累计剩余。 -/
def prefixRemain (h : FlowHistory) (n : ℕ) : ℝ :=
  (Finset.range n).sum (fun τ => (h.layers τ).remain)

theorem prefixRemain_zero (h : FlowHistory) : h.prefixRemain 0 = 0 := by
  simp [prefixRemain]

theorem prefixRemain_succ (h : FlowHistory) (n : ℕ) :
    h.prefixRemain (n + 1) = h.prefixRemain n + (h.layers n).remain := by
  simp [prefixRemain, Finset.sum_range_succ]

/-- 层 `n` 后的存活判定等价于 `B_n + 产 + 收 ≥ 持 + 支`。 -/
def SurvivesAt (h : FlowHistory) (n : ℕ) : Prop :=
  0 ≤ h.prefixRemain (n + 1)

theorem survivesAt_iff (h : FlowHistory) (n : ℕ) :
    h.SurvivesAt n ↔
      0 ≤ h.prefixRemain n + (h.layers n).remain := by
  unfold SurvivesAt
  rw [prefixRemain_succ]

end FlowHistory

/-- 多步历史场：按层索引的完整层流量序列，承载跨层剩余前缀与历史路径。 -/
abbrev HistoryField := FlowHistory

/-- 节点 N 阶张量的 4+1 分解：活性四维张量 + 独立多步历史场（不占标准张量腿）。 -/
structure NodeTensor41 (k : ℕ) where
  active : Tensor4 k
  history : HistoryField

end

end CQM.CausalString