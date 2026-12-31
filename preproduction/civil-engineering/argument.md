# Segment clearance

Use one length unit for horizontal position and depth. Let $x_0$ and
$x_1$ be two consecutive cuts in the [drawing](measurement.md). Use the
fraction $t$ along the interval, with $0 ≤ t ≤ 1$. The straight floor
and the ray both interpolate their endpoint depths with the same
weights. Their gap therefore interpolates too.

$$
g(t) = D_{\rm floor}(t) - D_{\rm ray}(t) = (1-t)g_0 + t g_1
$$

Both weights are nonnegative and they sum to one. The gap stays at
least as large as the smaller endpoint gap. Conversely, strict clearance
everywhere implies positive gaps at both ends. Contact fails the check.
Repeat on each piece after splitting at every change of slope. For a
vertical ray at a single X use the deeper endpoint.

This says nothing about unsurveyed features or other light paths.

## Flat-bed wave ratio

For a small progressive wave over a **uniform flat bed**, take $z$
positive up from rest level. At the bed $z=-h$ and at the surface $z=0$.
For wavelength $λ$, wavenumber $k=2π/λ$ and positive horizontal surface
velocity amplitude $C$, [Akylas and Mei, equation 1.24](https://web.mit.edu/fluids-modules/waves/www/material/chap-3.pdf#page=5)
give the following depth dependence.

$$
u(z) = C \frac{\cosh(k(z+h))}{\cosh(kh)}
$$

At the bed the numerator inside the fraction becomes one. At the
surface the fraction becomes one. Cancel $C$ to obtain the ratio
$1/\cosh(kh)$. It lies in $(0,1]$ since $\cosh(kh) ≥ 1$.
This is the horizontal velocity amplitude in linear potential flow.
In particular, it doesn't resolve the viscous layer beside a real bed.

[Bank.lean](work/Bank.lean) checks the interpolation argument and the
ratio given that profile. The [numerical tests](work/section_test.mjs)
cross-check both in JavaScript.
