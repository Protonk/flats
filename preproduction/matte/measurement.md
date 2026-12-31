# What reaches the next painting?

## Sampling a point

Read a position in the glass face's X and Y coordinates. Subtract
each placement's origin and undo its turn. The resulting point belongs
to the same lasso, fill and edge in every copy. The [sampler](work/paint.mjs)
measures signed distance, positive inside.

- A disc gives radius minus distance to its center.
- For a rounded box subtract the half sizes of the inner square-cornered
  box from the absolute coordinates. Beyond both sides, take the distance
  to the corner. Otherwise take the larger signed excess. Subtract that
  reading from the corner radius.
- Project onto each polygon segment, clamping to its endpoints, and take
  the shortest distance. Count intersections to the right, including the
  lower endpoint and excluding the upper. Odd means inside. A point
  exactly on a side belongs to the lasso.

A point probe reads every mark in order. The printer puts the bounding
square of each mark into a 32 × 32 grid, preserving order within each
cell. Both paths then use the same distance, fill and edge operations.
A probe reports the history at a point. A printed pixel covers an area.

## One band, one incident unit

Write a coat as two nonnegative fractions $R,T$ with $R+T≤1$.
Set $A=1-R-T$. Start from clear glass $(0,1)$. For a coverage $u$
between zero and one, replace a fraction of the old coat by the new.

$$
C'=(1-u)C_0+u C_1
$$

Both weights are nonnegative. Adding the reflected and transmitted
parts gives at most $(1-u)+u=1$, so absorption remains nonnegative.
At zero the old coat survives. At one only the new remains. The same
argument covers a wash between two pigments. Starting with clear glass
and applying the argument once per mark proves the bound for any finite
ordered drawing. Overlap describes the painter changing their mind.
The resulting coat is the only material the light meets on this face.

On a second face of reflectance $s$ between zero and one, the direct
return is $sT$. It lies between zero and $T$, so $R+sT≤1$ for the
**same incoming ray**. Compare the corresponding points on the two
sheets. The light is displaced between them.

[Coat.lean](work/Coat.lean) proves these statements over real numbers,
given the fractions and coverages. It makes no claims about geometry,
the parser or rounding. The [tests](work/paint_test.mjs) compare the
two sampling paths at 6,633 points, check the bounds to a tolerance
of 10⁻¹² and exercise replacement, pattern direction and edge cases.
The point probe reports a tiny negative residual from roundoff as zero.
It does not change reflectance or transmission.

## The four prints

The [proof lamp](work/proof.mjs) supplies one incident unit per band
per unit area of the upper face. Reflection and transmission show their
respective shares. Absorption displays the missing share as a diagnostic.
White in that picture means that all three samples were absorbed.

In the fourth print put a [second painted sheet](trials/sand.matte)
20 mm behind the first, parallel and on the same axes. The collimated
lamp sends light from $(x,y)$ to $(x+6,y+3)$ in mm. A translation
preserves the footprint. At every sample on the receiver look back
6 mm to the left and 3 mm down to measure $T$. Multiply by the
receiver's local $s$ before averaging. The result shows light returned
at the receiver, with the upper painting out of the observer's way.
The ruler, white line and three broken ochre bands are paint down there.

All prints use the upper window as their frame. Clear parts pass light
unchanged. Hold the water loss, port, lens, finite solar disc, angular
response, secondary bounces and any wavelength conversion out of this
comparison. There is no light source in the paint. Keep the
[energy accounts](../../sources/light.md#two-accounts-for-the-painters)
separate if a later paint can give light back.

At 720 pixels along the long edge the printer averages 3 × 3 fixed
subpixel centers per pixel in linear power. It displays the 640, 550 and
440 nm bands as red, green and blue, with the sRGB transfer function
and rounding to eight bits. These are invented pigments. A narrow
stripe can disappear between samples. A difference in the three
stored fractions can also disappear at display precision.

## What we lost at the edge

The table uses 660 pixels along the long edge and 2 × 2 samples to
make edits quick. Its detail samples a new square one eighth of the
shorter window dimension across. Keep the paper print separate.

Hold the dial at 720 × 480 in reflection and compare three prints to
a fourth with 4 × 4 samples per pixel. Count a pixel once if any of its
three displayed values changes by at least 16 steps out of 255. Read
pixel addresses from zero at the upper left.

| Samples | Pixels changing by 16 or more | Largest change | First pixel at that change |
| --- | ---: | ---: | --- |
| 1 × 1 | 14,715 | 185 | (263, 70) |
| 2 × 2 | 4,818 | 126 | (341, 30) |
| 3 × 3 | 3,105 | 101 | (348, 81) |

The denser print keeps more of the fine gold and ivory edges together.
At the top of the dial a single pixel still changes by 101 levels.
Treat the last grid as another approximation. Neither a true pixel
integral nor a visibility threshold follows from this comparison.
The [measurement script](measure.mjs) also traces the clear and enamel
slots and the orange disc through to their landing points.

## Check the argument

From the repository root, with `A_PULSO` pointing to an existing
[a-pulso build](../../sources/mathematics.md#a-pulso) on Lean 4.33.1,

```sh
proof="$PWD/preproduction/matte/work/Coat.lean"
(cd "$A_PULSO" && lake env lean "$proof")
deno test preproduction/matte/work
deno run preproduction/matte/measure.mjs
```

[Language](language.md)
