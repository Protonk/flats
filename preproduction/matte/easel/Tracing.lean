import APulso

namespace Flats.Matte.Easel

noncomputable def localX (u s c : ℝ) : ℝ := (u - 480) / s - c
noncomputable def localY (v s : ℝ) : ℝ := (270 - v) / s
def pixelX (x s c : ℝ) : ℝ := 480 + (x + c) * s
def pixelY (y s : ℝ) : ℝ := 270 - y * s

theorem x_roundtrip (x s c : ℝ) (hs : s ≠ 0) :
    localX (pixelX x s c) s c = x := by
  unfold localX pixelX
  field_simp
  ring

theorem y_roundtrip (y s : ℝ) (hs : s ≠ 0) :
    localY (pixelY y s) s = y := by
  unfold localY pixelY
  field_simp
  ring

theorem back_to_paper (u v s c : ℝ) (hs : s ≠ 0) :
    pixelX (localX u s c) s c = u ∧ pixelY (localY v s) s = v := by
  unfold pixelX pixelY localX localY
  constructor <;> field_simp <;> ring

theorem unchanged_face_mark_shift (x c s : ℝ) :
    pixelX x s (c - 4) - pixelX x s c = -4 * s := by
  unfold pixelX
  ring

theorem near_shift : -4 * (10 : ℝ) = -40 := by norm_num
theorem far_if_moved_shift : -4 * (5 / 2 : ℝ) = -10 := by norm_num

theorem repaint_recovers_one_mark (x c s : ℝ) :
    pixelX (x + 4) s (c - 4) = pixelX x s c := by
  unfold pixelX
  ring

end Flats.Matte.Easel
