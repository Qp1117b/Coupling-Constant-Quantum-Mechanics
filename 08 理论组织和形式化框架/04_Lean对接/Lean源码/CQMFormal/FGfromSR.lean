import Mathlib.Analysis.SpecialFunctions.Pow.Real
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Basic
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.NormNum

/-!
# FG 关系：候选分叉与一阶响应筛选

对应 `02 量子引力/CQM_引力_SR机制与FG链路.md` §2.3。

令 `x = ε/(2π) ∈ [0,1]`。三个候选把 `v_τ = sqrt(1-β²)` 接到亏角上：

* `vA x = sqrt(1-x)`      —— `β² = x`
* `vB x = 1/cosh(2πx)`    —— `β = tanh(2πx)`，`v = sech`
* `vC x = sqrt(1-x²)`     —— `β² = x²`

判定的链条：

1. `vA 1 = 0`、`vC 1 = 0`：端点条件 C2 同时留下 A 与 C。
2. `0 < vB x` 对所有实数 `x`：`sech ε → 0` 需 `ε → ∞`，与亏角有界 `[0,2π)` 不相容，
   故 C2 排除 B。
3. `vA` 的差商在 `(0,1)` 上 `< -1/4`（一阶响应有非零下界）；`vC` 的差商 `≤ h`（一阶响应
   被压制）。C4 排除 C，只留 A。

不使用 `axiom`、`sorry`、`admit`、`native_decide` 或 `unsafe`。
-/

namespace CQM.FGfromSR

noncomputable section

/-- 候选 A：`β² = x`，`v = sqrt(1-x)`。 -/
def vA (x : ℝ) : ℝ := Real.sqrt (1 - x)

/-- 候选 B：`β = tanh(2πx)`，于是 `v = sech(2πx)`。 -/
def vB (x : ℝ) : ℝ := (Real.cosh (2 * Real.pi * x))⁻¹

/-- 候选 C：`β² = x²`，`v = sqrt(1-x²)`。 -/
def vC (x : ℝ) : ℝ := Real.sqrt (1 - x ^ 2)

theorem vA_one : vA 1 = 0 := by
  unfold vA
  norm_num

theorem vB_one_pos : 0 < vB 1 := by
  unfold vB
  have h : 0 < Real.cosh (2 * Real.pi * 1) := Real.cosh_pos _
  simpa using inv_pos.mpr h

/-- `sech` 恒正：B 在整个定义域都到不了零流速。 -/
theorem vB_pos (x : ℝ) : 0 < vB x := by
  unfold vB
  exact inv_pos.mpr (Real.cosh_pos _)

theorem vB_fails_endpoint : vA 1 ≠ vB 1 := by
  rw [vA_one]
  exact ne_of_lt vB_one_pos

theorem vC_one : vC 1 = 0 := by
  unfold vC
  norm_num

theorem vA_antitone : AntitoneOn vA (Set.Icc 0 1) := by
  intro x _ y _ hxy
  unfold vA
  apply Real.sqrt_le_sqrt
  linarith

/-- A 的一阶响应有非零下界。 -/
theorem vA_slope_lt (h : ℝ) (h0 : 0 < h) (h1 : h < 1) :
    (vA h - 1) / h < -1 / 4 := by
  have hpos : 0 < 1 - h := by linarith
  have hsq : (Real.sqrt (1 - h)) ^ 2 = 1 - h := Real.sq_sqrt (le_of_lt hpos)
  have hnn : 0 ≤ Real.sqrt (1 - h) := Real.sqrt_nonneg _
  rw [div_lt_iff₀ h0]
  unfold vA
  nlinarith [hsq, hnn]

/-- C 的一阶响应被 `h` 压制。 -/
theorem vC_slope_bound (h : ℝ) (h0 : 0 < h) (h1 : h < 1) :
    |(vC h - 1) / h| ≤ h := by
  have h2 : 0 < 1 - h ^ 2 := by nlinarith
  have hu : 0 ≤ 1 - h ^ 2 := le_of_lt h2
  have hu1 : 1 - h ^ 2 ≤ 1 := by nlinarith
  have hsq : (Real.sqrt (1 - h ^ 2)) ^ 2 = 1 - h ^ 2 := Real.sq_sqrt hu
  have hnn : 0 ≤ Real.sqrt (1 - h ^ 2) := Real.sqrt_nonneg _
  have hge : 1 - h ^ 2 ≤ Real.sqrt (1 - h ^ 2) := by
    have hsq' : (1 - h ^ 2) ^ 2 ≤ 1 - h ^ 2 := by
      rw [pow_two]
      simpa using mul_le_mul_of_nonneg_left hu1 hu
    calc 1 - h ^ 2 = Real.sqrt ((1 - h ^ 2) ^ 2) := by rw [Real.sqrt_sq hu]
      _ ≤ Real.sqrt (1 - h ^ 2) := Real.sqrt_le_sqrt hsq'
  have hle1 : Real.sqrt (1 - h ^ 2) ≤ 1 := by nlinarith [hsq, hnn, hu1]
  have hnum : vC h - 1 ≤ 0 := by
    unfold vC
    linarith
  have hdiv : (vC h - 1) / h ≤ 0 := div_nonpos_of_nonpos_of_nonneg hnum (le_of_lt h0)
  have hkey : (1 - vC h) / h ≤ h := by
    rw [div_le_iff₀ h0]
    unfold vC
    have h1' : 1 - Real.sqrt (1 - h ^ 2) ≤ h ^ 2 := by linarith [hge]
    nlinarith [h1']
  calc
    |(vC h - 1) / h| = -((vC h - 1) / h) := abs_of_nonpos hdiv
    _ = (1 - vC h) / h := by ring_nf
    _ ≤ h := hkey

/-- 端点条件 C2 的筛选：保留 A、C，排除 B。 -/
theorem C2_filter : vA 1 = 0 ∧ vC 1 = 0 ∧ vB 1 ≠ 0 :=
  ⟨vA_one, vC_one, ne_of_gt vB_one_pos⟩

/-- 两步筛选：C2 排除 B，C4 排除 C，只留 A。限于这三个候选。 -/
theorem selection_chain :
    vA 1 = 0 ∧ vC 1 = 0 ∧ vB 1 ≠ 0 ∧
    (∀ h ∈ Set.Ioo (0 : ℝ) 1, (vA h - 1) / h < -1 / 4) ∧
    (∀ h ∈ Set.Ioo (0 : ℝ) 1, |(vC h - 1) / h| ≤ h) := by
  refine ⟨vA_one, vC_one, ne_of_gt vB_one_pos, ?_, ?_⟩
  · intro h hh
    exact vA_slope_lt h hh.1 hh.2
  · intro h hh
    exact vC_slope_bound h hh.1 hh.2

end

end CQM.FGfromSR
