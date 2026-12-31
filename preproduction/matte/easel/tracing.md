# From the board to either face

An [easel](../../sets/easel/) holds two plates. Its stops give us the
registered centre `c` in mm along the rule. Take each drawing separately,
at 10 pixels/mm for NEAR and 2.5 for FAR. The fourfold difference
borrows the relative scale in [the seats](../../seats.md). The absolute
scale suits this table. We make no prediction of perspective from the
10 mm step between seats.

Measure right and down on the 960 × 540 board. For positive scale `s`
the pencil point `(u,v)` falls at `x=(u−480)/s−c`, `y=(270−v)/s` on the
face, right and **up** in mm. To bring it back to the drawing take
`u=480+(x+c)s`, `v=270−ys`. Substitution cancels the origin and scale
in either direction. The calculation extends beyond the paint window.
There the reader returns clear and the inspection still counts the glass.

An 8 mm longer near plate moves its centre 4 mm left. Every mark
left alone on that face travels −4s = −40 pixels. A shift of the same
size on FAR would be −10 pixels. Here FAR stays put. Repainting one
near mark at `x+4` cancels the displacement for that mark alone.
The rightmost 20 pixels have now exceeded the 2 mm bleed on NEAR.

Under an even unit lamp collect `Rnear + Tnear × Rfar` in each band.
We give each face its own flat illumination and see the far return
through the near coat once. The sum lies between zero and
`Rnear + Tnear ≤ 1` for passive paint. The [coat proof](../work/Coat.lean)
checks the bound. Average the samples before sRGB encoding. There is
no cast shadow, lens, water path or reflection from clear glass in this
proof. An exposed area of dark or absorbing paint can look like a hole.
Read transmission separately.

[Tracing.lean](Tracing.lean) checks the scale and displacement over
the reals. The [tests](tracing_test.mjs) compare the arithmetic with
the [reader](trace.mjs), including the change of sign and sampling.
From the root, set `A_PULSO` to the built [Lean project](../../../sources/mathematics.md#a-pulso)
and run `sh production/check-lean.sh`.
