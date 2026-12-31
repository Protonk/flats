# From a mark to a gear

The [orders](trials/) keep their counts. The following measurements
choose and test two couplings for one seat. No other camera fit or
ocean follows from this one.

## The sight line

Take [the two centres](../ocean-science/trials/receiver.matte) on the
lower painting. They lie 97 mm either side of centre and 35 mm above
and below it. Use the line from the left ring to the right as the
outward bearing. Let the right mark start at radius
$R=\sqrt{97^2+35^2}$ mm from the optical axis.

Keep the [wet window](../ocean-science/work/seat.mjs) fixed at 465 mm
below still water. The card starts 435 mm beyond the window. For a
given radial film position the point at which the chief ray enters
the water and its slope there stay fixed. The landing radius is
therefore affine in the water distance along the camera axis.

In the [calculation](work/rings.mjs) let $P(f,z)$ be the radius
at that distance $z$ for film radius $f$. Invert the monotone map
$P(f,435)=R$ through the port at 550 nm. The answer is about 10.00653 mm.
There are 20 pixels to a millimetre on this gate. For recession $d>0$
and tolerance $t$ in pixels, the two limiting ratios of outward travel
to recession are

$$
\frac{P(f\pm t/20,435+d)-R}{d}.
$$

At 24 mm and a quarter pixel they are 0.22304672 and 0.23389574.
Holding the mark exactly in this model would take about 0.22847164.
Try [Brocot's neighbours](setting.md) at that recession.

| Reduction | Displacement on film · px |
| --- | ---: |
| 2/9 | −0.288 |
| 1/4 | +0.992 |
| 3/13 | +0.106 |

Recompute the projections of **both** physical marks. The other one
moves 21.035 pixels inwards. The quarter-pixel allowance is a trial
choice. It says nothing about blur, paint registration or a viewer's
threshold.

## The light paths

In [the intermediate exposure](plates/spoiled/quarter.png), the first
gear alone sends the left ring into the light. We can find the travel
of the second guide from the paths already available to Lighting.

Keep the upper face in the same plane. Let $u$ be a crossing along its
incline measured from the original registration. Translating the sheet
by $s$ along that plane makes the local reading $u-s$. A ray required
to fall between two paint edges $a$ and $b$ therefore asks for
$s$ between $u-b$ and $u-a$. A dark mark must use the black bar on
its own side. A lit mark needs the clear strip. Use the interior of
the intersection of all these intervals.

1. Use [Ocean Science's two-metre wave](../ocean-science/crossing.md)
   and the 90° and 270° exposures. Include both halves of the 1 mm
   strip around **each** centre, the same two bins the meter reads.
2. Trace the sampled sun in each of the three bands. Extend each
   landing by its wet slope times the extra depth. Express it on the
   translated card. Intersect the linear bundle with each strip.
3. Carry both ends of each contributing piece back to the inclined
   shutter. The long-wave gauge requires ordered landings and stops
   on a fold. Intersect the requested travels, including the outer
   edges of the finite bars. The 800 mm paint height covers the two
   receiving marks throughout this test.
4. For the 3/13 setting this gives **4.028625 to 6.719763 mm**.
   Divide by the 24 mm retreat. A quarter lies inside. Return the
   explicit 6 mm travel to the ordinary forward sunlight calculation.
   [Check](work/rings_test.mjs) the dark side, the surviving light
   and the first leaks outside the sampled bounds.

The [fitter](work/book.mjs) shrinks the measured reduction intervals
on a grid of one part in a billion before searching. It takes the
next strictly interior grid point at each end and restricts the search
to reductions between zero and one. This keeps a floating-point
endpoint out of the integer certificate. It provides no physical
safety margin. The [proof](work/Setting.lean) concerns exact fractions
inside the resulting bracket. Brocot's answer depends on the job.
Changing the permitted travel or what must stay visible can change it.

| Reading at 24 mm | Bench | Print |
| --- | ---: | ---: |
| Surface intervals | 1,560 | 5,200 |
| Solar directions in section | 11 | 65 |
| Instants in 8 ms | 4 | 8 |
| Samples per pixel | 1 | 4 |
| Low shutter limit · mm | 3.930 | 4.029 |
| High shutter limit · mm | 6.823 | 6.720 |
| Green leak with one gear | 0.593 | 0.588 |

The print's narrower interval still admits both selected gears.
The exposures share the same gain, return attenuation, gate and
[other approximations](../lighting/measurement.md#where-the-camera-loses-it).
At home the two PNGs agree byte for byte with Lighting. Green readings
are direct irradiance at the paint. The [inspection record](plates/rings/inspection.json)
includes the incoming and outgoing power per metre of crest.
The water has a prescribed surface. We have measured two exposures,
with no guarantee about intervening phases or an actual tank.

## Glass behind the paint

[The requisition](work/stock.mjs) registers each window on the
upper broad face of 2 mm PURE glass. Add the shop's 8 mm corner
radius on each side. The 0.15 mm bevel stays outside the rectangular
paint window. Take back a 496 × 336 mm lower piece and an 816 mm
square shutter. The paint stops at the window. The entire piece
excludes water in the construction. Optically, clear glass passes
light unchanged.

The inclined shutter's shallow edge, deepest back corner and the two
horizontal faces of the card give conservative depth bounds. The
[final order](plates/rings/inspection.json) leaves at least 752.22 mm
between pieces, 18.10 mm under the lowest prescribed surface and
74 mm above the nominal one-metre floor. This checks the glass pair
and those two boundaries. It omits the solid camera housing and tank sides.

The shelf instead has [a witness on its bevel](setting.md#hinge-setting).
The [inspection](work/shelf.mjs) uses the returned dimensions,
checks the bend and keeps the world pin over the original bed. Use
the central flat region after deducting the corner radius and bevel
from both half-spans. Include the centre's lateral shift and allow
half the stock thickness in horizontal reach. This test can decline
a sound placement. It makes no global clearance claim if that
rectangle or the angle range is exceeded.

The [first cut](plates/rejected/inspection.json) has tip radius
$12^2/(2\cdot120)=0.6$ mm. Solve the shop's 1 mm turn limit for a
width of at least $\sqrt{240}$ mm. Radii within $10^{-12}$ mm of
the threshold carry a borderline flag. The order reader also compares
the squared width with twice the length times the radius limit using
integer cross products. It checks the bevel and axis order the same
way. A disagreement with the floating-point shop gauge holds the
cut for review in either direction. The [boundary tests](work/book_test.mjs)
include a width just shy of 4 mm that rounds to 4 mm and an exact
1 mm radius that the gauge reads just below 1 mm.

The first ticket writer printed both that narrow width and exactly
4 mm as `Y4`. The shop could not recover which job needed review.
The [writer](work/stock.mjs) now checks the decimal spelling against
the original fraction by integer cross multiplication. It prints the
fraction when the decimal would change the order, even on a refused
job. Keep the short decimal when it is exact, as in `W0.15`.

The gap check uses $10^{-10}$ mm
for numerical comparison. The separate 0.05 mm allowance is an
example. We have no measurement of fabrication errors or backlash.

## Check the work

From the repository root with Deno. Drop `--check` to regenerate
the seven packets and the self-contained [bench](plates/bench.html).

```sh
deno test preproduction/sets/work
sh preproduction/sets/print.sh --check
cmp preproduction/sets/plates/home/quarter.png preproduction/lighting/plates/east.png
cmp preproduction/sets/plates/home/three-quarter.png preproduction/lighting/plates/west.png
```

Use a built [a-pulso](../../sources/mathematics.md#a-pulso) checkout.
We checked with Lean 4.33.1 at `61ae631`. The imported `APulso.lean`,
`APulso/`, toolchain and manifest matched the existing pin.

```sh
proof="$PWD/preproduction/sets/work/Setting.lean"
(cd "$A_PULSO" && lake env lean "$proof")
```

[Sets](README.md) · [Set 1](language.md) · [Plan](PLAN.md)
