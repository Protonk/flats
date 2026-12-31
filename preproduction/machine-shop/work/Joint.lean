import APulso

namespace Flats.MachineShop.Joint

/-- At a middle section the two square ends leave no interval unfilled. -/
theorem registered_length (a b : ℝ) (ha : 0 < a) (hb : 0 < b) :
    Set.Icc (-a) a ∪ Set.Icc (a+b-b) (a+b+b) = Set.Icc (-a) (a+2*b) := by
  ext x
  simp only [Set.mem_union, Set.mem_Icc]
  constructor
  · rintro (⟨h, h'⟩ | ⟨h, h'⟩) <;> constructor <;> linarith
  · rintro ⟨h, h'⟩
    rcases le_total x a with hx | hx
    · exact Or.inl ⟨h, hx⟩
    · exact Or.inr ⟨by linarith, by linarith⟩

theorem registered_contact (a b : ℝ) (ha : 0 < a) (hb : 0 < b) :
    Set.Icc (-a) a ∩ Set.Icc (a+b-b) (a+b+b) = {a} := by
  ext x
  simp only [Set.mem_inter_iff, Set.mem_Icc, Set.mem_singleton_iff]
  constructor
  · rintro ⟨⟨_, hx⟩, hy, _⟩
    linarith
  · intro he
    exact ⟨⟨by linarith, by linarith⟩, by linarith, by linarith⟩

theorem positive_patch_area (span thickness : ℝ)
    (hs : 0 < span) (ht : 0 < thickness) :
    0 < span * thickness := mul_pos hs ht

def remainingThickness (thickness bevel : ℝ) : ℝ := thickness - 2 * bevel

theorem outer_wall_thickness :
    remainingThickness 2 (3 / 20 : ℝ) = 17 / 10 := by
  norm_num [remainingThickness]

theorem bevel_first_loss :
    2 - remainingThickness 2 (3 / 20 : ℝ) = 3 / 10 := by
  norm_num [remainingThickness]

theorem remaining_positive (thickness bevel : ℝ)
    (h : 2 * bevel < thickness) : 0 < remainingThickness thickness bevel := by
  unfold remainingThickness
  linarith

end Flats.MachineShop.Joint
