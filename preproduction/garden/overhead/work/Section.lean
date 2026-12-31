import APulso

/-! Fixed eye, fixed hinge. All coordinates use a common length unit. -/
namespace Flats.Garden.Section

noncomputable def crossing (k a b r p q c s : ℝ) :=
  k + (a - p + r * (b - q)) / (c - r*s)

theorem intersection_iff (k a b r p q c s u : ℝ) (h : c - r*s ≠ 0) :
    p + (u - k)*c = a + r*(b - (q - (u - k)*s)) ↔
      u = crossing k a b r p q c s := by
  unfold crossing
  have step : p + (u - k)*c = a + r*(b - (q - (u - k)*s)) ↔
      u - k = (a - p + r*(b-q)) / (c - r*s) := by
    rw [eq_div_iff h]
    constructor <;> intro he <;> linarith
  rw [step, sub_eq_iff_eq_add']

theorem recut (l₁ l₂ w₁ w₂ a b r p q c s : ℝ) :
    crossing (l₂/2-w₂) a b r p q c s - crossing (l₁/2-w₁) a b r p q c s =
      (l₂-l₁)/2 - (w₂-w₁) := by
  unfold crossing
  ring

theorem returned (a b r p q c s : ℝ) :
    crossing (124/2-1/4) a b r p q c s - crossing (120/2-3/20) a b r p q c s = 19/10 := by
  rw [recut]
  norm_num

end Flats.Garden.Section
