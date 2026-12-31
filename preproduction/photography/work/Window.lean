import APulso

/-! A visibility check for the two test sheets, in millimetres.
    The two positive slope ratios are common to both transverse axes.
    Bounds suffice here. The numerical trace uses Snell's law. -/
namespace Flats.Window

def hit (p u g w d : ℝ) := p + u * (10 + 3*g + d*w)

/-- One coordinate at a time. A pinhole ray reaching the 8 mm square
    lands inside the 1 mm painted square in front of it. -/
theorem hidden (u g w : ℝ) (hg : g ∈ Set.Icc (0 : ℝ) 1) (hw : 1/2 ≤ w)
    (back : |hit 0 u g w 1584| ≤ 4) : |hit 0 u g w 96| ≤ 1/2 := by
  have pos : 0 ≤ 10 + 3*g + 96*w := by linarith [hg.1]
  have bound : 8 * (10 + 3*g + 96*w) ≤ 10 + 3*g + 1584*w := by linarith [hg.2]
  have rear : 0 ≤ 10 + 3*g + 1584*w := by linarith
  simp only [hit, zero_add, abs_mul, abs_of_nonneg pos, abs_of_nonneg rear] at back ⊢
  linarith [mul_le_mul_of_nonneg_left bound (abs_nonneg u)]

/-- At the centre of the picture a ray through x = 1.2 on the pupil
    passes to the right of the lip and reaches the bright disc. y = 0. -/
theorem visible (g w : ℝ) (hg : g ∈ Set.Icc (0 : ℝ) 1) (hw : w ∈ Set.Icc (0 : ℝ) 1) :
    hit (6/5) (-1/1000) g w 96 ∈ Set.Ioo (1 : ℝ) (6/5) ∧
    |hit (6/5) (-1/1000) g w 1584| < 4 := by
  simp only [Set.mem_Ioo, abs_lt, hit]
  constructor <;> constructor <;> linarith [hg.1, hg.2, hw.1, hw.2]

end Flats.Window
