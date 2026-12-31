import APulso

/-! Direct power accounting for one wavelength in a vertical section,
    measured per metre of crest. The bundle starts just after the surface. -/
namespace Flats.OceanScience.Crossing

def firstWaterLoss (w u : ℝ) : ℝ := w * (1 - u)
def paintStop (w u p : ℝ) : ℝ := w * u * (1 - p)
def secondWaterLoss (w u p v : ℝ) : ℝ := w * u * p * (1 - v)
def arrival (w u p v : ℝ) : ℝ := w * u * p * v

/-- The first leg, paint, second leg and arrival account for the full bundle. -/
theorem one_bundle_balance
    (w u p v : ℝ) :
    firstWaterLoss w u + paintStop w u p + secondWaterLoss w u p v +
        arrival w u p v = w := by
  unfold firstWaterLoss paintStop secondWaterLoss arrival
  ring

/-- Every stop, loss and arrival is nonnegative for passive fractions. -/
theorem one_bundle_nonnegative
    (w u p v : ℝ)
    (hw : 0 ≤ w)
    (hu₀ : 0 ≤ u) (hu₁ : u ≤ 1)
    (hp₀ : 0 ≤ p) (hp₁ : p ≤ 1)
    (hv₀ : 0 ≤ v) (hv₁ : v ≤ 1) :
    0 ≤ firstWaterLoss w u ∧
      0 ≤ paintStop w u p ∧
      0 ≤ secondWaterLoss w u p v ∧
      0 ≤ arrival w u p v := by
  unfold firstWaterLoss paintStop secondWaterLoss arrival
  refine ⟨mul_nonneg hw (sub_nonneg.mpr hu₁), ?_, ?_, ?_⟩
  · exact mul_nonneg (mul_nonneg hw hu₀) (sub_nonneg.mpr hp₁)
  · exact mul_nonneg (mul_nonneg (mul_nonneg hw hu₀) hp₀) (sub_nonneg.mpr hv₁)
  · exact mul_nonneg (mul_nonneg (mul_nonneg hw hu₀) hp₀) hv₀

/-- Direct power arriving at the receiver cannot exceed the input bundle. -/
theorem arrival_le_input
    (w u p v : ℝ)
    (hw : 0 ≤ w)
    (hu₀ : 0 ≤ u) (hu₁ : u ≤ 1)
    (hp₀ : 0 ≤ p) (hp₁ : p ≤ 1)
    (hv₀ : 0 ≤ v) (hv₁ : v ≤ 1) :
    arrival w u p v ≤ w := by
  have hbalance := one_bundle_balance w u p v
  obtain ⟨hwater, hpaint, hsecond, _⟩ :=
    one_bundle_nonnegative w u p v hw hu₀ hu₁ hp₀ hp₁ hv₀ hv₁
  linarith

/-- A finite receiving-bin partition and its miss share preserve arriving power. -/
theorem bins_plus_miss
    {ι : Type} [DecidableEq ι]
    (bins : Finset ι) (a miss : ℝ) (share : ι → ℝ)
    (hpartition : miss + ∑ i ∈ bins, share i = 1) :
    a * miss + ∑ i ∈ bins, a * share i = a := by
  calc
    a * miss + ∑ i ∈ bins, a * share i = a * (miss + ∑ i ∈ bins, share i) := by
      rw [mul_add, ← Finset.mul_sum]
    _ = a := by rw [hpartition, mul_one]

/-- Adding overlapping ray bundles preserves the sum of their input budgets. -/
theorem sum_arrivals_le_inputs
    {ι : Type} [DecidableEq ι]
    (lines : Finset ι) (w u p v : ι → ℝ)
    (hw : ∀ i ∈ lines, 0 ≤ w i)
    (hu₀ : ∀ i ∈ lines, 0 ≤ u i) (hu₁ : ∀ i ∈ lines, u i ≤ 1)
    (hp₀ : ∀ i ∈ lines, 0 ≤ p i) (hp₁ : ∀ i ∈ lines, p i ≤ 1)
    (hv₀ : ∀ i ∈ lines, 0 ≤ v i) (hv₁ : ∀ i ∈ lines, v i ≤ 1) :
    (∑ i ∈ lines, arrival (w i) (u i) (p i) (v i)) ≤ ∑ i ∈ lines, w i := by
  apply Finset.sum_le_sum
  intro i hi
  exact arrival_le_input (w i) (u i) (p i) (v i)
    (hw i hi) (hu₀ i hi) (hu₁ i hi) (hp₀ i hi) (hp₁ i hi) (hv₀ i hi) (hv₁ i hi)

/-- Exposure samples may have different inputs. Summing keeps their separate
    budgets, so division by the positive sample count gives an average balance. -/
theorem sum_bundle_balances
    (n : ℕ) (w u p v : Fin n → ℝ) :
    (∑ i : Fin n,
      (firstWaterLoss (w i) (u i) + paintStop (w i) (u i) (p i) +
        secondWaterLoss (w i) (u i) (p i) (v i) + arrival (w i) (u i) (p i) (v i))) =
      ∑ i : Fin n, w i := by
  apply Finset.sum_congr rfl
  intro i hi
  exact one_bundle_balance (w i) (u i) (p i) (v i)

end Flats.OceanScience.Crossing
