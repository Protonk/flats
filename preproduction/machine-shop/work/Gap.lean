import APulso

/-! A lower bound for the clearance beneath a tilted, chamfered ellipse.
    Lengths are in one common unit. The angle data are represented by
    `s = sin θ` and `c = cos θ`; the example theorems state rational
    enclosures for those values as explicit hypotheses. -/
namespace Flats.MachineShop.Gap

def pointHeight (h₀ x z s c : ℝ) : ℝ := h₀ - x * s + z * c

def witnessHeight (h₀ a w h s c : ℝ) : ℝ :=
  h₀ - (a - w) * s - h * c

def clearance (h₀ a w h s c : ℝ) : ℝ := witnessHeight h₀ a w h s c

/-- Every point satisfying the lower chamfer half-space conditions lies
    at least as high as the lower-right chamfer witness after rotation. -/
theorem point_ge_witness
    (h₀ a w h x z s c : ℝ)
    (hZ : 0 ≤ z + h)
    (hXZ : 0 ≤ (a - w - x) + (z + h))
    (hs : 0 ≤ s)
    (hsc : s ≤ c) :
    witnessHeight h₀ a w h s c ≤ pointHeight h₀ x z s c := by
  unfold witnessHeight pointHeight
  have hsum : 0 ≤ s * ((a - w - x) + (z + h)) := mul_nonneg hs hXZ
  have hrest : 0 ≤ (c - s) * (z + h) := mul_nonneg (sub_nonneg.mpr hsc) hZ
  nlinarith

/-- The selected lower-right chamfer point has the stated height. -/
theorem witness_attains
    (h₀ a w h s c : ℝ) :
    pointHeight h₀ (a - w) (-h) s c = witnessHeight h₀ a w h s c := by
  unfold pointHeight witnessHeight
  ring

/-- If the body lies in the two half-spaces and the witness is an
    admissible point over the bed, the witness is the global minimum. -/
theorem global_minimum
    (Body : ℝ → ℝ → Prop)
    (h₀ a w h s c bedHalfWidth : ℝ)
    (hs : 0 ≤ s) (hsc : s ≤ c)
    (hbody : ∀ x z, Body x z →
      0 ≤ z + h ∧ 0 ≤ (a - w - x) + (z + h))
    (hwitness : Body (a - w) (-h))
    (hbed : |(a - w) * c - h * s| ≤ bedHalfWidth) :
    Body (a - w) (-h) ∧
    |(a - w) * c - h * s| ≤ bedHalfWidth ∧
    pointHeight h₀ (a - w) (-h) s c = witnessHeight h₀ a w h s c ∧
    ∀ x z, Body x z →
      witnessHeight h₀ a w h s c ≤ pointHeight h₀ x z s c := by
  refine ⟨hwitness, hbed, witness_attains h₀ a w h s c, ?_⟩
  intro x z hx
  obtain ⟨hz, hXZ⟩ := hbody x z hx
  exact point_ge_witness h₀ a w h x z s c hz hXZ hs hsc

/-- Uniform scaling of all lengths scales clearance by the same factor. -/
theorem clearance_scale
    (k h₀ a w h s c : ℝ) :
    clearance (k * h₀) (k * a) (k * w) (k * h) s c =
      k * clearance h₀ a w h s c := by
  unfold clearance witnessHeight
  ring

/-- A scale-matched clearance pass threshold is preserved by any
    positive uniform scale. -/
theorem clearance_scale_limit
    (k h₀ a w h s c limit : ℝ) (hk : 0 < k) :
    k * limit ≤ clearance (k * h₀) (k * a) (k * w) (k * h) s c ↔
      limit ≤ clearance h₀ a w h s c := by
  rw [clearance_scale]
  constructor <;> intro hbound <;> nlinarith

/-! Example dimensions use h₀ = 2, a = 60, w = 0.15, h = 1,
    and a provisional clearance limit of 0.5. The following rational
    brackets enclose sine and cosine at 0.45° and 0.5° respectively. -/
theorem example_045_pass
    (s c : ℝ)
    (hs : s ∈ Set.Icc ((7853 : ℝ) / 1000000) ((7854 : ℝ) / 1000000))
    (hc : c ∈ Set.Icc ((999969 : ℝ) / 1000000) ((999970 : ℝ) / 1000000)) :
    (1 / 2 : ℝ) < clearance 2 60 (3 / 20) 1 s c := by
  unfold clearance witnessHeight
  nlinarith [hs.2, hc.2]

theorem example_050_short
    (s c : ℝ)
    (hs : s ∈ Set.Icc ((8726 : ℝ) / 1000000) ((8727 : ℝ) / 1000000))
    (hc : c ∈ Set.Icc ((999961 : ℝ) / 1000000) ((999962 : ℝ) / 1000000)) :
    clearance 2 60 (3 / 20) 1 s c < (1 / 2 : ℝ) := by
  unfold clearance witnessHeight
  nlinarith [hs.1, hc.1]

end Flats.MachineShop.Gap
