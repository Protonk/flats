# Where to put the feeler gauge

## The cut

In the [first batch](work/trial.mjs) every blank is 2 mm thick.
We try a minimum outline radius of half the thickness and a 45° bevel
with 0.15 mm legs. The two bevels must leave a strip along the side.
The inset must be smaller than the tightest radius, so the bevel can
follow the outline without pinching the face.

For a disc use its radius. For a rounded rectangle use the corner radius.
For an ellipse of semiaxes $a ≥ b$, the tightest turn is at a major-axis
tip. Its radius is $b^2/a$ by [equation 3, *Ellipse Tangent*, MathWorld](https://mathworld.wolfram.com/EllipseTangent.html).
The 120 × 12 mm first cut has a radius of 0.6 mm. Widening it to 24 mm
quadruples that radius. We gain room to turn at the expense of doubling
the area presented to the water in plan.

## The placement

Lay the 160 × 80 mm bed flat at the origin. Center the ellipse above it,
long axis along X. Raise its center 3 mm above the bed's center. The
initial water gap is 1 mm. The trial limit is 0.5 mm. Rotate the ellipse
about its own Y axis, lowering the positive X end.

Let $h$ be half the stock thickness, $w$ the bevel width, and $H$ the
height of the ellipse center above the **top face** of the bed. Here
$h=1$, $w=0.15$, $a=60$ and $H=2$, all in mm. Write $s=\sin θ$ and
$c=\cos θ$. A point with local coordinates $(x,y,z)$ has height
$H-xs+zc$ above the bed.

The underside meets the bevel at $(a-w,0,-h)$. Put the gauge here.
The signed reading and the horizontal position on the bed are

$$
G = H - (a-w)s - hc, \qquad X = (a-w)c - hs.
$$

**Why this point?** Every point on or inside the upper piece lies above
the underside and behind the inclined plane of the bevel at this tip.
So $Z=z+h ≥ 0$ and $Q=a-w-x+Z ≥ 0$. Subtract the gauge reading from
the height of any such point. The difference is

$$
sQ + (c-s)Z ≥ 0
$$

for tilts from 0° to 45°. The chosen point attains equality. At zero
tilt there are many equally good points. The gauge uses the right one
throughout.

The bed is wide enough that the entire projected ellipse stays over the
flat part. A conservative check keeps $|X|$ within the half-length less
the corner radius by bounding the horizontal reach by $a+h$. In Y the
half-width must fit inside the upper face, clear of the bevel. Outside
those bounds the [tool](work/gauges.mjs) declines to measure.

While separated, this vertical reading is the shortest distance between
the two solids. A negative reading measures how far the low point has
gone below the bed top. Zero means contact, forbidden in this setup.
The comparison uses the unrounded reading. A recommended lift rounds
up to the next 0.001 mm for this particular batch. The tool leaves the
placement alone.

## What is checked

[Gap.lean](work/Gap.lean) proves the lower bound, its attainment under
the stated geometric assumptions and invariance of the verdict when
lengths and clearance scale together. Its two example bounds take
intervals for sine and cosine as hypotheses. [The numerical tests](work/gauges_test.mjs)
check that the JavaScript values at 0.45° and 0.50° lie inside those
intervals. They also rotate the eight vertices of the central section
at 451 angles, compare the lowest with the formula and exercise bad cuts,
contact, overlap and changes of scale. Floating point, the outline model
and the drawings remain outside the proof.

From the root, with `A_PULSO` pointing to an existing
[a-pulso build](../../sources/mathematics.md#a-pulso) on Lean 4.33.1,
the checks are

```sh
deno test preproduction/machine-shop/work
proof="$PWD/preproduction/machine-shop/work/Gap.lean"
(cd "$A_PULSO" && lake env lean "$proof")
```
