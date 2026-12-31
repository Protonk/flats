import APulso

/-! Stern–Brocot selection for integer pairs and exact coordinates for a
    rigid lip held at an underside knee. -/
namespace Flats.Sets.Setting

/-- For determinant-one ordered neighbours, every strict interior pair has
    denominator at least the sum of the neighbour denominators. -/
theorem interior_pair_denominator_ge_sum
    (a c p : ℤ) (q s r : ℤ)
    (hq : 0 < q) (hs : 0 < s) (hr : 0 < r)
    (hdet : c * q - a * s = 1)
    (hleft : a * r < p * q)
    (hright : p * s < c * r) :
    q + s ≤ r := by
  let m := c * r - p * s
  let n := p * q - a * r
  have hm : 0 < m := by dsimp [m]; linarith
  have hn : 0 < n := by dsimp [n]; linarith
  have hrep : r = m * q + n * s := by
    dsimp [m, n]
    nlinarith [hdet]
  nlinarith [hrep]

/-- The mediant is strictly interior and its displayed denominator is positive. -/
theorem mediant_is_interior
    (a c : ℤ) (q s : ℤ)
    (hq : 0 < q) (hs : 0 < s)
    (hdet : c * q - a * s = 1) :
    0 < q + s ∧
      a * (q + s) < (a + c) * q ∧
      (a + c) * s < c * (q + s) := by
  refine ⟨by linarith, ?_, ?_⟩ <;> nlinarith [hdet]

/-- The interval from two ninths to one quarter first admits three thirteenths. -/
theorem example_mediant_certificate :
    1 * 9 - 2 * 4 = (1 : ℤ) ∧
      2 * (9 + 4) < (2 + 1) * 9 ∧
      (2 + 1) * 4 < 1 * (9 + 4) ∧
      9 + 4 = (13 : ℤ) := by
  norm_num

/-- No integer pair strictly between two ninths and one quarter has smaller
    positive denominator than the mediant. -/
theorem example_interior_denominator
    (p r : ℤ) (hr : 0 < r)
    (hleft : 2 * r < p * 9)
    (hright : p * 4 < r) :
    13 ≤ r := by
  have h := interior_pair_denominator_ge_sum 2 1 p 9 4 r
    (by norm_num) (by norm_num) hr (by norm_num) hleft (by simpa using hright)
  norm_num at h ⊢
  exact h

def centerHeight (hBed g a w hLip s c : ℝ) : ℝ :=
  hBed + g + (a - w) * s + hLip * c

def kneeHeight (hCenter a w hLip s c : ℝ) : ℝ :=
  hCenter - (a - w) * s - hLip * c

def centerHorizontal (xPin a w hLip s c : ℝ) : ℝ :=
  xPin - (a - w) * c + hLip * s

def kneeHorizontal (xCenter a w hLip s c : ℝ) : ℝ :=
  xCenter + (a - w) * c - hLip * s

/-- The hinge knee stays exactly g above the bed top under a rigid turn. -/
theorem hinge_vertical_invariant
    (hBed g a w hLip s c : ℝ) :
    kneeHeight (centerHeight hBed g a w hLip s c) a w hLip s c = hBed + g := by
  unfold kneeHeight centerHeight
  ring

/-- The matching horizontal centre setting keeps the knee above the pin. -/
theorem hinge_horizontal_invariant
    (xPin a w hLip s c : ℝ) :
    kneeHorizontal (centerHorizontal xPin a w hLip s c) a w hLip s c = xPin := by
  unfold kneeHorizontal centerHorizontal
  ring

/-- The hinge placement leaves the witness gap equal to its chosen value. -/
theorem hinge_gap
    (hBed g a w hLip s c : ℝ) :
    centerHeight hBed g a w hLip s c - hBed - (a - w) * s - hLip * c = g := by
  unfold centerHeight
  ring

end Flats.Sets.Setting
