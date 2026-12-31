# From the sky to one grain of sand

All [four studies](README.md) use the sun and the wet window from
[Ocean Science I](../ocean-science/crossing.md#construction). Garden
has one metre of clean solution at 27.3 °C and 35 g/kg. Give each
of the three bands one unit of irradiance on a horizontal plane in air.
Report relative power and camera readings. There is no calibration in
lux or to a particular film stock.

## What the gaffer can ask for

Set the direction **in air**. In [our water](../ocean-science/work/sun.mjs)
at 550 nm the index is 1.33996. With a level surface, even the limiting
ray from the horizon makes only $\arcsin(1/1.33996)=48.27°$ with the
downward vertical. Transmission falls to zero at grazing incidence.
The local normal matters when a wave passes. A painted surface can
turn some light again. Each of those routes costs something.
See [Pharr, Jakob and Humphreys, *Physically Based Rendering*, fourth
edition, §§9.3.4–5](https://pbr-book.org/4ed/Reflection_Models/Specular_Reflection_and_Transmission).

Here we leave the disc overhead. There is no light added at the
receiver. A [source switch](work/film.mjs) removes a contribution
without changing the others. The sky trial splits one unit into 0.75
sun and 0.25 sky at every wavelength. All other trials spend the unit
on the sun alone. This deliberately isolates paths. We have no
measurement of the sky over Garden.

## What gets through

The [upper painting](../ocean-science/trials/shutter.matte) is 800 mm
square, tilted 10° and centred 100 mm down. Measure the width of the
clear paint along the face. [Move both painted edges](work/shadow.mjs)
symmetrically to change the opening. The lower card is 480 × 320 mm
at 900 mm. The carrier glass passes every ray unchanged.

The [descent](../ocean-science/work/sun.mjs) follows a section across
straight crests. Use the projected chords of a uniform disc, refract
at the local normal, subtract Fresnel reflection and pay extinction
on each segment. Keep the full power of crossing bundles in the
[direct account](../ocean-science/balance.md). The section repeats
along the crest. The sun has no transverse travel in this approximation.

These are ranges of **direct 550 nm irradiance** over 96 exposures
of the two-metre wave at bench resolution. Read the centres of the
painted rings at $(−97,−35)$ and $(97,35)$ mm. The third reading is
on the vertical centreline.

| Clear width | Left | Centre | Right |
| --- | ---: | ---: | ---: |
| 176 mm | 0 | 0.909–0.950 | 0 |
| 200 mm | 0–0.949 | 0.909–0.950 | 0–0.949 |
| 224 mm | 0.909–0.950 | 0.909–0.950 | 0.909–0.950 |

## Counting the sky

For [the sky](work/sky.mjs) use both horizontal directions and level
water. First find the unobstructed light at the bed. For uniform
radiance $1/\pi$ in air, integrate $2\mu\,d\mu$ in 256 equal midpoints
of $\mu$, the cosine of the angle to the normal. Multiply each term by
Fresnel transmission and $\exp(-0.9 e/\mu_w)$, with $e$ extinction per
metre and $\mu_w$ the refracted cosine.

Subtract just those directions that cross black paint. In metres, from
a point $(X,Y)$ on the horizontal projection of a bar to the receiving
point $(x,y)$, the descent is $d=0.8+mX$ with $m=\tan(10°)$. The
horizontal slope vector is $q=(x-X,y-Y)/d$. The projected air direction
is $nq/\sqrt{1+|q|^2}$. Skip directions outside the unit disc. Use
midpoints across each projected bar with the following weight before
transmission and extinction.

$$
\frac{n^2}{\pi(1+|q|^2)^2}
\frac{0.8+mx}{d^3}\,dX\,dY
$$

The first factor changes slope area to the projected air disc with
its radiance. The second changes the area on the projected bar to
slope area. The finite ends count. An [independent check](work/sky_test.mjs)
sends 160,000 directions from an off-centre mark, testing the slit and
the outside separately. At 48 × 96 nodes per bar the 550 nm values
agree within 0.0003 of a unit sky.

## Turning the light

Replace the card with [painted sand](trials/sand.matte). Put the foot
of the [rose](trials/rose.matte) 22 mm right of centre and 14 mm
above it. Rise to the right at 55° for 260 mm. Both panels span 320 mm
along the crest. Pink rock has no black bars. Reflector uses
[a clear strip](trials/blind.matte) from 34 to 46 mm along the upper
face, to the right of centre.

For the [first hit](work/direct.mjs) prolong the ray to the bed at
$x_b$. With horizontal travel $q$ per metre down, distance up the rose
in metres is

$$
u=\frac{x_b-0.022-0.014q}{\cos(55°)+q\sin(55°)}.
$$

Split the mapped bundle at the edges of the opening and at $u=0$
and $u=0.260$. Power that hits the rose first is unavailable as
direct sunlight on the sand. The incident footprint already accounts
for the tilt. Average the arriving light over the shutter, then group
whole 0.5 mm strips into square patches. Read the pigment at each
patch centre.

For [one diffuse reflection](work/bounce.mjs) send a fraction

$$
f=\frac{A\cos\theta_{\rm rose}\cos\theta_{\rm sand}}{\pi r^2}
$$

of the reflected patch power toward a facing sand cell of area $A$
at distance $r$. Each angle is to the local normal. Both cosines must
be positive. This is a midpoint approximation using
[Lambertian reflection](https://pbr-book.org/4ed/Reflection_Models/Diffuse_Reflection)
and the [surface area form of the transport equation](https://pbr-book.org/4ed/Light_Transport_I_Surface_Reflection/The_Light_Transport_Equation).
Check that the shares from each patch sum to at most one. Reduce
each share by transmission $\exp(-er)$ along that link, sum arrivals
and divide by cell area. The two panels have clear sight of one
another on their facing sides. No further exchange between panels
is included.

When the reflected path is cut, charge its entire outgoing share to
absorption before travel. This is an artificial comparison. The direct
lighting and the eye's view of the donor stay fixed. The
[hand argument](balance.md) and [Lean proof](work/Bounce.lean)
cover the patch balance, positivity under the stated bounds and the
pointwise subtraction of blocked sky. Geometry, quadrature, material
values and observability remain outside the proof.

## Where the camera loses it

Look straight down through [the wet window](../photography/window.md)
435 mm above the bed. Keep the 36 × 24 mm gate, 32 mm pinhole view,
8 ms exposure, gain 0.46 and 720 × 480 print. [Follow the chief ray](work/film.mjs)
at 550 nm to the first painted face. Sample direct lighting between
strip centres and interpolate the sky or reflection between cell
centres. Multiply by the receiving paint's reflectance, the return
transmission in that band and the gain. This is the same relative
brightness convention as Experiment I. Average subpixels in linear
light, clamp and encode to eight-bit sRGB. Treat 640, 550 and 440 nm
as red, green and blue. Omit focus blur, port reflections, camera
shadow, lens falloff and light scattered into the view.

At $(−8,0)$ mm on the sand the paint reflects 0.88 in every band.
The extra red in Pink rock is 0.050604 at the paint. After reflection,
the journey home and gain, that adds 0.017886 to a linear reading of
0.261415. The display gains four counts. In Reflector the same point
gets just 0.009217 of red at 90° and starts from black.

| Sample | Bench | Print |
| --- | ---: | ---: |
| Intervals on 520 mm of sea | 1,560 | 5,200 |
| Solar directions | 11 | 65 |
| Instants per moving exposure | 4 | 8 |
| Strip width | 0.5 mm | 0.5 mm |
| Sky grid spacing | 8 mm | 4 mm |
| Midpoints per black bar | 12 × 24 | 24 × 48 |
| Diffuse cell edge | 5 mm | 2.5 mm |
| Samples per pixel | 1 | 2 × 2 |
| Green sky at chalk with opening shut | 0.120296 | 0.120318 |
| Reflected red at near sand in Pink rock | 0.050577 | 0.050604 |
| Reflected red at near sand in Reflector · 90° | 0.009222 | 0.009217 |
| Reflected red at near sand in Reflector · 270° | 0.013758 | 0.013756 |

The displayed triplets at these marks agree across both resolutions.
This is a check at a few points. [A separate sum](work/bounce_test.mjs)
over all donor patches checks one sand cell against the faster sum
that reuses weights along the crest. [The camera tests](work/studies_test.mjs)
cover a projected footprint in calm water, source addition before
encoding, the unchanged rose in the cut and a dark floor with both
routes cut.

## Repeating the trials

- [Readings](plates/readings.csv) give one row per mark and wavelength
  **after** source selection. The first three light columns are
  irradiances at the paint. The last two are camera readings at a point,
  which can differ from the surrounding pixel average.
- [Accounts](plates/balance.json) group prints made from the same
  calculation **before** switches and weighting. Direct power on the
  card uses one metre along the crest. For the two paintings use the
  actual 320 mm span. The second account starts with power received
  by the rose. A residual uses unrounded values. For a unit sky the
  entries are averages over the card. `excluded` counts light denied
  at the bed after the whole path through water. Measuring power
  absorbed at the bars would require stopping those paths earlier.
- [One cycle](measure.mjs) uses the bench settings. In Reflector the
  near sand gets 0.009216–0.013800 units of reflected red. The largest
  absolute residual in either power account over 96 exposures is
  $2.21 \times 10^{-14}$ or less. That checks addition, even when the
  approximation of a path is poor.

From the root with Deno. Omit `--check` to remake the prints, diagram,
meter readings and [offline bench](plates/bench.html) from
[the controls](work/bench.html) and [their wiring](work/bench.mjs).

```sh
deno test preproduction/lighting/work
deno run preproduction/lighting/measure.mjs
sh preproduction/lighting/print.sh --check
```

Set `A_PULSO` to a built checkout as in
[Ocean Science](../ocean-science/measurement.md#repeat-the-measurements).
The check here used Lean 4.33.1 at `867d659`. The imported `APulso.lean`,
`APulso/`, toolchain and manifest matched [the existing pin](../../sources/mathematics.md#a-pulso).

```sh
proof="$PWD/preproduction/lighting/work/Bounce.lean"
(cd "$A_PULSO" && lake env lean "$proof")
```

[Lighting](README.md) · [Plan](PLAN.md)
