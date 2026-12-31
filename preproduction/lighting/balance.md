# One diffuse bounce

Work one wavelength band at a time and measure power per patch. A painted patch receives direct power `D ≥ 0` and reflects a fraction `r` with `0 ≤ r ≤ 1`. It absorbs `D(1−r)`. The reflected power is `Dr`.

For each receiver cell `i`, let `fᵢ ≥ 0` be the share of reflected power directed toward that cell. The shares sum to at most one. The remaining share escapes toward other directions. Let `tᵢ` be water transmission along that link with `0 ≤ tᵢ ≤ 1`. Link `i` loses `Dr fᵢ(1−tᵢ)` in water and delivers `Dr fᵢtᵢ` to the cell.

Absorption, escape, water loss and arrivals sum to `D`. Every term is nonnegative. A receiver read measures the arriving light and does not add a second copy of its power. Contributions from separate patches add at a shared cell, and each patch keeps its own input ledger.

The shares and transmissions are inputs to this identity. This proof does not derive diffuse direction weights, ray visibility, water transmission or numerical quadrature.

## One masked sky point

At one point, normalize incident sky power to one. Let `R` be the surface-reflected fraction, `L` the water-loss fraction and `U` the unmasked arrival fraction, with `R + L + U = 1`. If the bars exclude `b` from that point, where `0 ≤ b ≤ U`, the visible sky power is `U−b`. The pointwise account is `R + L + b + (U−b) = 1`, and `0 ≤ U−b ≤ U ≤ 1`. This identity applies to that point only. It does not account for energy over the receiving sheet, projection, geometry or quadrature.

[Proofs in Lean](work/Bounce.lean) · [Patch tests](work/bounce_test.mjs) ·
[Sky tests](work/sky_test.mjs) · [Measurements](measurement.md)
