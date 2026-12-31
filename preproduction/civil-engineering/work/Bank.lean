import APulso

/-! For one linear bed segment and one affine ray segment, the depth gap
    interpolates from its endpoint gaps. All lengths use a common unit. -/
namespace Flats.CivilEngineering.Bank

def segmentGap (bed₀ bed₁ ray₀ ray₁ t : ℝ) : ℝ :=
  (1 - t) * (bed₀ - ray₀) + t * (bed₁ - ray₁)

/-- Strict clearance over the whole closed segment is equivalent to strict
    clearance at both stations. -/
theorem segment_gap_positive_iff
    (bed₀ bed₁ ray₀ ray₁ : ℝ) :
    (∀ t ∈ Set.Icc (0 : ℝ) 1, 0 < segmentGap bed₀ bed₁ ray₀ ray₁ t) ↔
      0 < bed₀ - ray₀ ∧ 0 < bed₁ - ray₁ := by
  constructor
  · intro h
    constructor
    · simpa [segmentGap] using h 0 (by norm_num)
    · simpa [segmentGap] using h 1 (by norm_num)
  · rintro ⟨h₀, h₁⟩ t ht
    have ht₀ : 0 ≤ t := ht.1
    have ht₁ : t ≤ 1 := ht.2
    let m := min (bed₀ - ray₀) (bed₁ - ray₁)
    have hm : 0 < m := lt_min h₀ h₁
    have hm₀ : 0 ≤ bed₀ - ray₀ - m := sub_nonneg.mpr (min_le_left _ _)
    have hm₁ : 0 ≤ bed₁ - ray₁ - m := sub_nonneg.mpr (min_le_right _ _)
    have hleft : 0 ≤ (1 - t) * (bed₀ - ray₀ - m) :=
      mul_nonneg (by linarith) hm₀
    have hright : 0 ≤ t * (bed₁ - ray₁ - m) := mul_nonneg ht₀ hm₁
    have hbound : m ≤ segmentGap bed₀ bed₁ ray₀ ray₁ t := by
      unfold segmentGap
      dsimp [m]
      nlinarith [hleft, hright]
    exact lt_of_lt_of_le hm hbound

/-- Contact at the first station is not strict clearance over the segment. -/
theorem touching_at_start_fails
    (bed₁ ray₁ : ℝ) :
    ¬ ∀ t ∈ Set.Icc (0 : ℝ) 1, 0 < segmentGap 0 bed₁ 0 ray₁ t := by
  intro h
  have hstart := h 0 (by norm_num)
  simp [segmentGap] at hstart

/-- The flat-bed profile from Akylas and Mei, equation 1.24, written as a
    normalized amplitude. -/
noncomputable def flatBedAmplitude (C k h z : ℝ) : ℝ :=
  C * Real.cosh (k * (z + h)) / Real.cosh (k * h)

private theorem one_le_cosh_local (x : ℝ) : 1 ≤ Real.cosh x := by
  have ha : 0 < Real.exp x := Real.exp_pos _
  have hab : Real.exp x * Real.exp (-x) = 1 := by
    rw [← Real.exp_add]
    simp
  have hsq : 0 ≤ (Real.exp x - 1) ^ 2 := sq_nonneg _
  have hsum : 2 ≤ Real.exp x + Real.exp (-x) := by
    by_contra hnot
    have hlt : Real.exp x + Real.exp (-x) < 2 := lt_of_not_ge hnot
    have hmul : Real.exp x * (Real.exp x + Real.exp (-x)) < Real.exp x * 2 :=
      mul_lt_mul_of_pos_left hlt ha
    nlinarith
  rw [Real.cosh_eq]
  linarith

/-- The bed-to-surface amplitude ratio is `1 / cosh (k*h)`, in `(0, 1]` for
    positive amplitude, wavenumber, and depth. -/
theorem flat_bed_ratio
    (C k h : ℝ) (hC : 0 < C) (_hk : 0 < k) (_hh : 0 < h) :
    flatBedAmplitude C k h (-h) / flatBedAmplitude C k h 0 =
        1 / Real.cosh (k * h) ∧
      0 < 1 / Real.cosh (k * h) ∧ 1 / Real.cosh (k * h) ≤ 1 := by
  have hc : 0 < Real.cosh (k * h) := Real.cosh_pos _
  have hnum : flatBedAmplitude C k h (-h) = C / Real.cosh (k * h) := by
    unfold flatBedAmplitude
    rw [show -h + h = 0 by ring, mul_zero, Real.cosh_zero]
    ring
  have hden : flatBedAmplitude C k h 0 = C := by
    unfold flatBedAmplitude
    rw [zero_add]
    field_simp [hc.ne']
  have hratio :
      flatBedAmplitude C k h (-h) / flatBedAmplitude C k h 0 =
        1 / Real.cosh (k * h) := by
    rw [hnum, hden]
    field_simp [hC.ne', hc.ne']
  refine ⟨hratio, div_pos zero_lt_one hc, ?_⟩
  simpa using one_div_le_one_div_of_le zero_lt_one (one_le_cosh_local (k * h))

end Flats.CivilEngineering.Bank
