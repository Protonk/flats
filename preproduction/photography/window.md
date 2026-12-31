# Exposure record · A photograph of a hole

The [plates](README.md) compare visibility. The aperture changes the
paths of sight. We average over its area so an exposure change cannot
give away which photograph we are looking at.

## Set and camera

| From the camera out | Test setting |
| --- | --- |
| Frame | 36 × 24 mm virtual gate, 720 × 480 pixels, center on the optical axis |
| Ideal lens in air | 32 mm, round entrance pupil 3.2 mm across at f/10 |
| Window | 10 mm air from pupil to glass, then 3 mm glass of index 1.5 |
| Water | Uniform index 4/3, distances measured from the outer glass face |
| Near sheet | 96 mm, opaque paint around clear glass, right lip at x = 0.5 mm on the centerline |
| Far sheet | 1,584 mm, opaque paint everywhere, disc of radius 4 mm at (0, 0) |

Everything faces the camera squarely. Coordinates are in millimetres,
right and up positive. Only the focal length and f-number come from
[the beach camera](bench.md). The gate, port, depths and focus settings
are trial choices. The near sheet is deliberately much closer than
Fujifilm's recommended range. The close focus is a liberty we take with
the ideal lens.

## Through the window

The [camera](work/camera.mjs) uses the [thin lens construction in
PBRT §5.2.3](https://www.pbr-book.org/4ed/Cameras_and_Film/Projective_Camera_Models).
Each gate point $X$ names a viewing direction. We keep the central ray
for that point fixed across focus changes, ignoring focus breathing.
A sample $P$ in the pupil leaves with transverse slope $U=X/32-P/F$.
The pinhole uses $P=0$. For a subject at water distance $d$, the apparent
distance in air near the axis is $F=10+3/1.5+d/(4/3)$. That gives 84 mm
for the branch and 1,200 mm for the sand. Focus away from the axis can
drift because the window bends oblique rays differently.

By [Snell's law](https://www.pbr-book.org/4ed/Reflection_Models/Specular_Reflection_and_Transmission)
the slope multiplier in a parallel layer of index $n$ is

$$
q(n) = 1 / \sqrt{n^2 + (n^2-1)|U|^2}.
$$

Write $g=q(1.5)$ and $w=q(4/3)$. The ray lands at
$P+U(10+3g+dw)$. At the horizontal edges the central rays span **58.72°**
in air and **43.15°** in water. These are angular spans. A foreground
crossing still depends on the spacing and thickness of the window.

## Why the dot comes back

The pinhole slopes across this gate have squared length below one. Thus
$0 ≤ g ≤ 1$ and $1/2 ≤ w ≤ 1$. With those bounds,

$$
8(10+3g+96w) ≤ 10+3g+1584w.
$$

For a pinhole ray, each coordinate on the near sheet is at most one
eighth as large in magnitude as on the far sheet. The whole bright disc
fits in a square of side 8 mm. Every ray to that square meets the painted
central millimetre of the branch. Even with the disc erased the pinhole
image would be identical. Blurring that image alone cannot recover the
difference.

Now focus on the sand. From the center of the picture take the pupil
point $(1.2,0)$. The horizontal slope is $-1/1000$. The same bounds put
the near crossing between 1 and 1.2 mm, clear of the lip, and the far
crossing inside the disc. The numerical trace gives 1.116 mm at the branch
and less than a millionth of a millimetre from the center at the back.

[Window.lean](work/Window.lean) proves the two bounds given the slope
multipliers' ranges. [The tests](work/camera_test.mjs) check the JavaScript
trace, sample the [actual paint](work/paint.mjs) and switch off the disc.
The proof covers the crossing inequalities. The colors, mask evaluation,
floating point and pupil fractions are numerical work.

| Samples at the exact center, sand focus | Paths changed by erasing the disc | Fraction |
| ---: | ---: | ---: |
| 1 pinhole | 0 | 0% |
| 256 | 74 | 28.91% |
| 4,096 | 1,190 | 29.05% |
| 65,536 | 19,006 | 29.00% |

With branch focus the count at the center is zero in 4,096 samples.
The faint patch beside the branch comes from neighboring points on the
gate. The table probes a point between the four central pixels.

## Printing and checking

Run from the repository root with Deno (checked with 2.9.10). The first
command runs the small tests. The second renders all eight PNGs and
compares them byte for byte. The last command replaces the plates.

```sh
deno test -R=preproduction/photography/work preproduction/photography/work/camera_test.mjs
deno run -R=preproduction/photography/plates preproduction/photography/print.mjs --check
deno run -W=preproduction/photography/plates preproduction/photography/print.mjs
```

The [printer](print.mjs) divides each pixel into 4 × 4 samples. Outside
the central 1.6 mm square, the open lens shares 256 fixed pupil points
among them. Inside, each subpixel gets all 1,024 points. The finer pass
reduced mottling in the faint crescent at the cost of a longer render.
The pinhole always takes one path per subpixel. Colors mix in linear RGB.
The printer clips highlights at display white and encodes sRGB. The
count above is measured before that loss. All rays have equal weight.
There is no diffraction, falloff, absorption, spectral transport or
reflection from the port. The clear parts of the painted glass transmit
unchanged.

The separate Lean check uses an existing build of
[a-pulso](../../sources/mathematics.md#a-pulso) with Lean 4.33.1.
With `A_PULSO` pointing at that checkout, run from the flats root.

```sh
proof="$PWD/preproduction/photography/work/Window.lean"
(cd "$A_PULSO" && lake env lean "$proof")
```

## A ray for Sets

The [port](work/port.mjs) hands the next department the point on the
outer window and two slopes in water, per millimetre of depth. That
lets a sloping face supply its own crossing. [Extend those rays](work/port_test.mjs)
to the two original distances to check the convention against this camera.
Both focus settings, three gate positions and 64 pupil points agree
within 0.0000000001 mm in each transverse coordinate.
