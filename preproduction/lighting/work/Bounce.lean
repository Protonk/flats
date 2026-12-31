import APulso

/-! One diffuse outgoing patch, one wavelength band, and a finite set of
    receiver links. The fractions are inputs to an energy identity. -/
namespace Flats.Lighting.Bounce

def absorption (D r : ℝ) : ℝ := D * (1 - r)
def escape (D r F : ℝ) : ℝ := D * r * (1 - F)
def waterLoss (D r f t : ℝ) : ℝ := D * r * f * (1 - t)
def arrival (D r f t : ℝ) : ℝ := D * r * f * t

/-- Absorption, angular escape, water loss and arrivals equal incident power. -/
theorem patch_balance
    {ι : Type} [DecidableEq ι]
    (cells : Finset ι) (D r : ℝ) (f t : ι → ℝ) :
    absorption D r + escape D r (∑ i ∈ cells, f i) +
      (∑ i ∈ cells, waterLoss D r (f i) (t i)) +
      (∑ i ∈ cells, arrival D r (f i) (t i)) = D := by
  have hlinks :
      (∑ i ∈ cells, waterLoss D r (f i) (t i)) +
        (∑ i ∈ cells, arrival D r (f i) (t i)) = D * r * (∑ i ∈ cells, f i) := by
    rw [← Finset.sum_add_distrib]
    calc
      ∑ i ∈ cells, (waterLoss D r (f i) (t i) + arrival D r (f i) (t i)) =
          ∑ i ∈ cells, D * r * f i := by
            apply Finset.sum_congr rfl
            intro i hi
            unfold waterLoss arrival
            ring
      _ = D * r * (∑ i ∈ cells, f i) := by rw [← Finset.mul_sum]
  calc
    absorption D r + escape D r (∑ i ∈ cells, f i) +
        (∑ i ∈ cells, waterLoss D r (f i) (t i)) +
        (∑ i ∈ cells, arrival D r (f i) (t i)) =
      absorption D r + escape D r (∑ i ∈ cells, f i) +
        ((∑ i ∈ cells, waterLoss D r (f i) (t i)) +
          (∑ i ∈ cells, arrival D r (f i) (t i)) ) := by ring
    _ = D := by
      unfold absorption escape
      rw [hlinks]
      ring

/-- Every account in a passive patch is nonnegative. -/
theorem patch_nonnegative
    {ι : Type} [DecidableEq ι]
    (cells : Finset ι) (D r : ℝ) (f t : ι → ℝ)
    (hD : 0 ≤ D) (hr₀ : 0 ≤ r) (hr₁ : r ≤ 1)
    (hf : ∀ i ∈ cells, 0 ≤ f i)
    (hf_sum : ∑ i ∈ cells, f i ≤ 1)
    (ht₀ : ∀ i ∈ cells, 0 ≤ t i)
    (ht₁ : ∀ i ∈ cells, t i ≤ 1) :
    0 ≤ absorption D r ∧
      0 ≤ escape D r (∑ i ∈ cells, f i) ∧
      0 ≤ ∑ i ∈ cells, waterLoss D r (f i) (t i) ∧
      0 ≤ ∑ i ∈ cells, arrival D r (f i) (t i) := by
  refine ⟨?_, ?_, ?_, ?_⟩
  · unfold absorption
    exact mul_nonneg hD (sub_nonneg.mpr hr₁)
  · unfold escape
    exact mul_nonneg (mul_nonneg hD hr₀) (sub_nonneg.mpr hf_sum)
  · apply Finset.sum_nonneg
    intro i hi
    unfold waterLoss
    exact mul_nonneg (mul_nonneg (mul_nonneg hD hr₀) (hf i hi))
      (sub_nonneg.mpr (ht₁ i hi))
  · apply Finset.sum_nonneg
    intro i hi
    unfold arrival
    exact mul_nonneg (mul_nonneg (mul_nonneg hD hr₀) (hf i hi)) (ht₀ i hi)

/-- Summing independently balanced patches preserves the sum of their inputs. -/
theorem sum_patch_balances
    {ι : Type} [DecidableEq ι]
    (patches : Finset ι) (spent input : ι → ℝ)
    (h : ∀ i ∈ patches, spent i = input i) :
    (∑ i ∈ patches, spent i) = ∑ i ∈ patches, input i := by
  apply Finset.sum_congr rfl
  intro i hi
  exact h i hi

def visibleSky (U b : ℝ) : ℝ := U - b

/-- At one point, masking reroutes excluded unmasked arrival into the blocked
    account and leaves the visible share between zero and its unmasked value. -/
theorem point_sky_mask_balance
    (R L U b : ℝ)
    (hR : 0 ≤ R) (hL : 0 ≤ L) (hU : 0 ≤ U)
    (hbudget : R + L + U = 1)
    (hb : 0 ≤ b) (hbU : b ≤ U) :
    R + L + b + visibleSky U b = 1 ∧
      0 ≤ visibleSky U b ∧ visibleSky U b ≤ U ∧ 0 ≤ U ∧ U ≤ 1 := by
  have hU₁ : U ≤ 1 := by linarith
  refine ⟨?_, ?_, ?_, hU, hU₁⟩
  · unfold visibleSky
    linarith
  · unfold visibleSky
    linarith
  · unfold visibleSky
    linarith

end Flats.Lighting.Bounce
