import APulso

/-! Direct monochromatic power through one uniform liquid, with an elastic
    reflection of unit gain. Lengths are in metres, coefficients in m⁻¹. -/
namespace Flats.OceanScience

noncomputable def beam (c d : ℝ) : ℝ := Real.exp (-c * d)

theorem two_legs (c x y : ℝ) : beam c x * beam c y = beam c (x + y) := by
  unfold beam
  rw [mul_add, Real.exp_add]

theorem passive (c d : ℝ) (hc : 0 ≤ c) (hd : 0 ≤ d) :
    0 < beam c d ∧ beam c d ≤ 1 := by
  refine ⟨Real.exp_pos _, Real.exp_le_one_iff.mpr ?_⟩
  exact mul_nonpos_of_nonpos_of_nonneg (neg_nonpos.mpr hc) hd

/-- At 440 nm the added absorption is A. At 550 nm it is q*A.
    b and g already include the losses of the clean seawater. -/
theorem green_wins (b g A q d : ℝ) (hd : 0 < d) (hq : q < 1) :
    beam (b + A) d < beam (g + q * A) d ↔ (g - b) / (1 - q) < A := by
  unfold beam
  rw [Real.exp_lt_exp, mul_lt_mul_iff_left₀ hd, div_lt_iff₀ (sub_pos.mpr hq)]
  constructor <;> intro h <;> linarith

/-- The two reference sea bands give a crossover between 0.060 and 0.061
    for the stated bracket on exp(-0.0135 * 110). -/
theorem trial (q : ℝ) (hq : q ∈ Set.Icc (226 / 1000 : ℝ) (227 / 1000)) :
    ((5845 / 100000 - 1142 / 100000) / (1 - q)) ∈
      Set.Ioo (60 / 1000 : ℝ) (61 / 1000) := by
  have h : 0 < 1 - q := by linarith [hq.2]
  rw [Set.mem_Ioo, lt_div_iff₀ h, div_lt_iff₀ h]
  constructor <;> linarith [hq.1, hq.2]

end Flats.OceanScience
