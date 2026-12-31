# Straight-side joint hand check

## Construction

The worked order in `trials/panel.txt` uses two 40 × 24 × 2 mm PURE
rectangles with R2 outer corners. WEST is centered at the origin. EAST is
registered at `(40,0,0)` in WEST coordinates. Their square ends meet along
`x=20` from `y=−12` to `12` and from `z=−1` to `1`. The shared rectangular
patch is 24 × 2 mm, so its area is 48 mm². The panel's ideal outer envelope
is 80 × 24 × 2 mm. The extremes are X−20 and X60. Their midpoint
is X20 in WEST coordinates. The first return gave the offset from
the seam instead. Registering the painter's 2 mm stroke exposed
the mistake. On a 36 mm WEST with the same EAST the centre is
still X20, but the buried joint is at X18.

The specified order fuses the square ends before beveling the exposed outer
rims. At the middle of the seam the section is still the full 2 mm through
thickness. The outer wall at `y=12` loses 0.15 mm on each broad face, leaving
`2−2×0.15 = 1.70 mm` of flat edge. Each outer broad-face end loses 0.15 mm,
so its flat span is `24−2×0.15 = 23.70 mm`.

The rejected counterexample bevels both mating ends first. Each bevel
retreats 0.15 mm from the interface, leaving only `2−2×0.15 = 1.70 mm`
contact through thickness and a 0.30 mm V channel at each broad face. This
is why the ticket requires square ends, registration, fuse, then assembly
bevel.

Along a line parallel to X through the middle of the panel, take
half-lengths $a,b > 0$. Place EAST at $a+b$ relative to WEST. Its
left end is $(a+b)-b=a$, exactly the end of WEST. The two closed
intervals cover $[-a,a+2b]$ and meet only at $a$. This check assumes
both ends are square here. A bevel on a mating end breaks the
hypothesis near the broad faces.

## Scope

The hand calculation and Lean theorem cover ideal local sections and the
positive rectangular patch. The reader output independently supplies the
panel envelope, section values and retained member identities. These facts
do not prove a watertight or optically invisible full 3D union. That needs
construction inspection. The 23.70 mm flat span records the lost edge area
for Paint to consider. Manufacturing uncertainty and water resolution are
not measured by this check.

## Checks

`work/Joint.lean` proves that the registered spans cover the length
and meet only at the shared end, and proves positive patch area
from positive span and thickness. `work/joint_test.mjs` reads the actual
worked ticket, compares its output with independent section arithmetic,
and exercises bevel-first, shifted-registration and unauthorized-release
refusals. It uses no random inputs.
