# Can the bank cast a shadow?

## The drawing

Take a vertical section across the tank. The label X runs right, depth
D runs down from a level surface, Z goes away from the camera. Use
millimetres throughout. Extend the section unchanged in Z from the wet
window to a blank receiving card on the far plane. The room is 1,350
deep. Start the crest at X, give it a width of 300 and allow 450 for
each ramp. The two controls are the start of the crest and its depth.
The solid fills everything below the profile.

Borrow the [photography setup](../photography/window.md#through-the-window)
with focus on the back plane. Lower its axis to 600. Remove the near
painting and use a plain card. The port, focal length, gate, pupil,
water index and distance to the card stay fixed. This drawing checks
optical paths. The physical size, edges and mounting of a real sheet
would need their own clearance check.

## Reserve the view

Let $a$ be half of either gate dimension, $r$ the pupil radius and
$F$ the apparent focus distance in air. The magnitude of a transverse
slope in air is at most $a/f + r/F$ by the triangle inequality. In
photography's parallel port, the multiplier in a medium of index
$n ≥ 1$ is at most $1/n$ since its denominator is at least $n$.
Every crossing from pupil to back plane therefore lies within

$$
B(a) = r + (a/f + r/F)(10 + 3/1.5 + 1584/(4/3)).
$$

For the one focus here, $F=1200$, $r=1.6$, $f=32$. Reserve the rectangle
with half width 678.2 and half height 453.2. Its bottom is at depth
1,053.2. This costs room. The window bends oblique rays more than this
bound assumes, and a round pupil cannot attain both coordinate extremes
at once.

## Reserve the light

Take straight underwater rays from the right. For one millimetre down
the trial ray travels 0.75 to the left and 0.25 away from the camera,
so the light strikes the face of the card. There is no calculation of
the surface refraction here. The drawing also protects directions
between vertical in this section and the stated lateral slope, with
the same forward component. The section covers the full Z range of
these paths since 0.25 times the maximum depth is less than 1,584.

Call the right edge of the rectangle $W$ and its bottom depth $H$.
Beneath the rectangle the deepest protected depth is $H$. To its right,
a ray that still has $x-W$ left to travel needs at least $(x-W)/0.75$
of descent. The deepest possible route there is the line from $(W,H)$
to $(W+0.75H, 0)$. Check the floor against both segments separately.
Split at every floor vertex they span. [Linear interpolation](argument.md)
gives the smallest signed vertical gap at one of these cuts or segment
ends. Touching counts as an intrusion. Neither distance is the shortest
distance to the solid in space.

## What a failure means

A clear reserve covers every declared route. A breach asks us to look
closer. Take a second reading on actual camera paths. Use a uniform
72 × 48 array of gate cell centers and the center of the pupil. Trace
through the port to the card. From each arrival trace the one slant
ray back to the level surface. Compare openness point for point with
a flat bottom at full depth. Read the exact lower right gate corner
separately. It falls between samples.

A blocked path is evidence. A count of zero by itself is inconclusive.
No count predicts the brightness of a pixel. The test covers one focus,
one static surface, direct incidence and an uninterrupted return to the
port. It leaves out reflections, later bounces, scattering, emission,
other illumination and changes of direction from moving water.

## One reading beyond the grid

At 100 mm depth the rightmost reach of the protected light is
$678.2 + 0.75(1053.2 - 100) = 1393.1$ mm. Place the left edge of
the crest there and it just touches the reserve. The ramp rises
1,250 in a run of 450, faster than the bounding ray rises. Checking
both ends of the ramp and its intersections with the limits of the
drawing is sufficient.

At X = 1,290 the 3,456 samples all miss the bank. The lower right corner
of the gate, (18, −12), sends its central pupil ray to X = 616.668,
depth 1,011.112 on the card. At the lip its path back to the lamp is
still 113.336 mm deep. That's 13.336 mm **inside** the solid. The
obstruction falls between the last row of samples and the frame edge.
At X = 1,200 the obstruction has grown to cover 30 sample centers.
Removing the bank restores those 30 routes while the eye paths stay
fixed.

The [gauge](work/section.mjs) treats signed gaps within 0.00000001 mm
of zero as uncertain for the decision. This is a numerical precaution
for the example at hand. It supplies no manufacturing allowance.
The [tests](work/section_test.mjs) also check the grid by a different
calculation. Extend each path up to the depth of the crest. If it has
already reached the near edge of the crest by then, it ran into the
bank. This shortcut depends on the relative slopes in this trial.

## Check the argument

[View.lean](work/View.lean) bounds the transverse displacement given
a positive focus distance and a nonnegative effective path no longer
than that distance. It also bounds the horizontal reach of a direct
ray. [Bank.lean](work/Bank.lean) checks the segment criterion and
[flat-bed ratio](argument.md#flat-bed-wave-ratio) in real arithmetic.
Camera sampling, choice of light paths and numerical error remain
outside these proofs.

From the repository root with `A_PULSO` pointing to a built copy of
[a-pulso](../../sources/mathematics.md#a-pulso) on Lean 4.33.1,

```sh
civil="$PWD/preproduction/civil-engineering/work"
(cd "$A_PULSO" && lake env lean "$civil/View.lean" && lake env lean "$civil/Bank.lean")
deno test preproduction/civil-engineering/work
deno run preproduction/civil-engineering/inspect.mjs
```
