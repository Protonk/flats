import APulso

/-! A passive matte in one spectral band, represented by reflectance and
    transmittance. Coverage replaces the underlying matte by a convex mix. -/
namespace Flats.Matte

structure Coat where
  reflectance : ℝ
  transmittance : ℝ

def Passive (c : Coat) : Prop :=
  0 ≤ c.reflectance ∧ 0 ≤ c.transmittance ∧
    c.reflectance + c.transmittance ≤ 1

def absorption (c : Coat) : ℝ :=
  1 - c.reflectance - c.transmittance

def clear : Coat := ⟨0, 1⟩

/-- `under` remains with weight `1-u`; `over` replaces it with weight `u`. -/
def replace (under above : Coat) (u : ℝ) : Coat :=
  ⟨(1 - u) * under.reflectance + u * above.reflectance,
    (1 - u) * under.transmittance + u * above.transmittance⟩

theorem absorption_nonneg (c : Coat) (hc : Passive c) :
    0 ≤ absorption c := by
  unfold absorption
  linarith [hc.2.2]

theorem absorption_accounting (c : Coat) :
    c.reflectance + c.transmittance + absorption c = 1 := by
  unfold absorption
  ring

theorem replace_passive (under above : Coat) (u : ℝ)
    (hu0 : 0 ≤ u) (hu1 : u ≤ 1)
    (hunder : Passive under) (habove : Passive above) :
    Passive (replace under above u) := by
  unfold Passive replace
  constructor
  · exact add_nonneg
      (mul_nonneg (sub_nonneg.mpr hu1) hunder.1)
      (mul_nonneg hu0 habove.1)
  constructor
  · exact add_nonneg
      (mul_nonneg (sub_nonneg.mpr hu1) hunder.2.1)
      (mul_nonneg hu0 habove.2.1)
  · have hu : 0 ≤ 1 - u := sub_nonneg.mpr hu1
    have hsum := add_le_add
      (mul_le_mul_of_nonneg_left hunder.2.2 hu)
      (mul_le_mul_of_nonneg_left habove.2.2 hu0)
    dsimp at hsum ⊢
    nlinarith

theorem replace_zero (under above : Coat) : replace under above 0 = under := by
  cases under
  cases above
  simp [replace]

theorem replace_full (under above : Coat) : replace under above 1 = above := by
  cases under
  cases above
  simp [replace]

def applyLayers (under : Coat) (layers : List (Coat × ℝ)) : Coat :=
  layers.foldl (fun current layer => replace current layer.1 layer.2) under

theorem applyLayers_passive (under : Coat) (layers : List (Coat × ℝ))
    (hunder : Passive under)
    (hlayers : ∀ layer ∈ layers,
      Passive layer.1 ∧ 0 ≤ layer.2 ∧ layer.2 ≤ 1) :
    Passive (applyLayers under layers) := by
  induction layers generalizing under with
  | nil => exact hunder
  | cons layer rest ih =>
      change Passive (applyLayers (replace under layer.1 layer.2) rest)
      apply ih
      · have hlayer := hlayers layer (by simp)
        exact replace_passive under layer.1 layer.2
          hlayer.2.1 hlayer.2.2 hunder hlayer.1
      · intro next hnext
        exact hlayers next (by simp [hnext])

theorem clear_passive : Passive clear := by
  norm_num [Passive, clear]

/-- A second passive surface with reflectance `s` receives the first coat's
    transmitted unit power and returns `s*T`; total returned power is bounded. -/
theorem second_reflection_bounded (c : Coat) (s : ℝ)
    (hc : Passive c) (hs0 : 0 ≤ s) (hs1 : s ≤ 1) :
    0 ≤ s * c.transmittance ∧
      c.reflectance + s * c.transmittance ≤ 1 := by
  constructor
  · exact mul_nonneg hs0 hc.2.1
  · have hst : s * c.transmittance ≤ c.transmittance := by
      nlinarith [mul_le_mul_of_nonneg_right hs1 hc.2.1]
    linarith [hc.2.2]

end Flats.Matte
