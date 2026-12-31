import APulso

/-! Conservative cross-section bounds for camera paths and direct illumination. -/
namespace Flats.CivilEngineering

/-- Every finite-pupil ray reaches the back plane inside the transverse reserve. -/
theorem camera_reserve (p v r u F L : ℝ)
    (hp : |p| ≤ r) (hv : |v| ≤ u)
    (hF : 0 < F) (hL0 : 0 ≤ L) (hLF : L ≤ F) :
    |p + (v - p / F) * L| ≤ r + (u + r / F) * F := by
  have hr : 0 ≤ r := le_trans (abs_nonneg p) hp
  have hu : 0 ≤ u := le_trans (abs_nonneg v) hv
  have hF0 : 0 ≤ F := le_of_lt hF
  have hratio : |p / F| ≤ r / F := by
    rw [abs_div, abs_of_pos hF]
    exact div_le_div_of_nonneg_right hp hF0
  have hslope : |v - p / F| ≤ u + r / F := by
    calc
      |v - p / F| ≤ |v| + |p / F| := abs_sub _ _
      _ ≤ u + r / F := add_le_add hv hratio
  have hright : 0 ≤ u + r / F := by positivity
  have hpath : |(v - p / F) * L| ≤ (u + r / F) * F := by
    rw [abs_mul, abs_of_nonneg hL0]
    exact mul_le_mul hslope hLF hL0 hright
  calc
    |p + (v - p / F) * L| ≤ |p| + |(v - p / F) * L| := abs_add_le _ _
    _ ≤ r + (u + r / F) * F := add_le_add hp hpath

/-- A right-side direct ray's horizontal position is bounded by its descent. -/
theorem direct_ray_reserve (x₀ d₀ W H s d x : ℝ)
    (hx₀ : x₀ ≤ W) (hd₀ : d₀ ≤ H)
    (hs1 : s ≤ 3 / 4) (hd : d ≤ d₀)
    (hx : x = x₀ + s * (d₀ - d)) :
    x ≤ W + (3 / 4) * (H - d) := by
  have hdepth : 0 ≤ d₀ - d := sub_nonneg.mpr hd
  have hdescent : s * (d₀ - d) ≤ (3 / 4) * (d₀ - d) :=
    mul_le_mul_of_nonneg_right hs1 hdepth
  rw [hx]
  nlinarith

end Flats.CivilEngineering
