import APulso

namespace Flats.Carrier

theorem carried (x z d : ℚ) :
    ((d - z) - (-z) = d) ∧ (x - (d+x) = -d) ∧
    ((d-z)-d)^2 + x^2 = x^2 + z^2 := by
  constructor
  · ring
  constructor <;> ring

theorem distinct (x z d : ℚ) (h : d ≠ 0) :
    (d-z, x) ≠ (-z, d+x) := by
  intro eq
  have first := congrArg Prod.fst eq
  dsimp at first
  apply h
  linarith

theorem first_stop (p q : ℤ) (hp : 0 < p) (hlt : 3*p < q) :
    4 ≤ q := by omega

example : (1:ℚ)/5 < 1/4 ∧ (1:ℚ)/4 < 1/3 ∧
    (6:ℚ) * (1/4) * 4 = 6 := by norm_num

end Flats.Carrier
