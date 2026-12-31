# Matte 1

A file paints one named face. It can make a round opening along the
side of a black square by putting clear paint down last. Pick up the
glass. It is still all there.

## First print

Save this as `slot.matte`. The left end of the slot lies over clear
glass. On the right, the very same mark takes a bite out of the blue.

```text
matte 1
face proof front
window 120 80

pigment indigo reflect .03 .08 .32 transmit .02 .05 .23
pigment chalk reflect .9 .85 .75 transmit .04 .04 .04
lasso square box 50 50 1
lasso slot box 32 6 3
fill blue solid indigo
fill bare solid clear
edge key rim .8 chalk
edge plain sharp

lay square blue key at 0 0
lay slot bare plain at -20 0
```

With Deno from this directory, put the file beside [matte.mjs](matte.mjs).
The probe prints JSON. At (−20, 0) both marks cover the point and the
result transmits everything. At (0, 0) only the square covers it.

```sh
deno run -R=. matte.mjs check slot.matte
deno run -R=. matte.mjs probe slot.matte -20 0
deno run -R=. -W=. matte.mjs print slot.matte reflect slot.png
deno run -R=. -W=. matte.mjs print slot.matte shadow cast.png trials/sand.matte
```

For a single sheet the print choices are `reflect`, `transmit` and
`absorb`. The `shadow` print also needs a receiver. Supply a fresh PNG
path. A bad command, invalid source or failed print exits with status 2.

## Reading the ticket

One instruction per line. Separate words with whitespace. A `#` starts
a comment through the end of the line. Blank lines are fine. Names are
case-sensitive. Begin with an ASCII letter, continue with letters,
digits, underscore or hyphen. All declarations share a namespace. Define
each name once, before using it. The face name is a reference to the
shop's work and has its own scope.

Numbers are signed or unsigned decimals, including `.5`. No exponents,
arithmetic or variables. Write lengths in millimetres and angles in
degrees. The first three instructions in order are

```text
matte 1
face NAME front|back
window WIDTH HEIGHT
```

The origin is the center of the work. X increases right, Y up. Both
sides use the stock's same X and Y axes. No automatic mirroring. The
window is a centered rectangular **paint limit** with positive full
dimensions. Include its boundary. Paint beyond it is discarded. A
point outside reads clear with `inWindow` false. No instruction can
cut glass, set a bevel or move the support. The shop and set still
have to supply a real face with room for that window. These prints use
an ideal clear support. They cannot certify a fit.

## Pigment

```text
pigment NAME reflect R G B transmit R G B
```

Give fractions of linear incident power in the order **640, 550, 440 nm**.
Each number is in [0, 1]. At each wavelength the sum of reflected and
transmitted fractions may be at most one. The rest is absorbed. These
three narrow samples are in reverse order from the [ocean meter](../ocean-science/measurement.md#counting-direct-light).
The reserved pigment `clear` reflects nothing and transmits everything.
Give it a fill name like any other pigment. Pigments have no clock.

## Lasso

```text
lasso NAME disc RADIUS
lasso NAME box WIDTH HEIGHT CORNER
lasso NAME polygon X1 Y1 X2 Y2 X3 Y3 ...
```

Discs and boxes are centered at their local origin. Radius and full
dimensions are positive. A corner radius may run from zero to half the
shorter side. A polygon uses local coordinates as written. Keep the
origin where you want the pivot. Use 3–64 vertices, either winding.
The last connects to the first. Leave off the repeated closing vertex.
The perimeter must be simple with nonzero area. Concavities are welcome.
The nearest point on the entire perimeter determines edge distance.

## Fill

```text
fill NAME solid P
fill NAME bands P Q PERIOD DUTY ANGLE
fill NAME wash P Q SPAN ANGLE
```

P and Q name pigments. A solid uses P everywhere. Project the point
in lasso coordinates onto the axis at ANGLE, giving $z=x\cos θ+y\sin θ$.
Zero degrees measures along X, so the stripes stand upright.

- **Bands.** Take the fractional part of $z/\mathrm{PERIOD}$ by
  subtracting its floor, even on the negative side of zero. Use P below
  DUTY and Q for the rest. The period is positive, duty strictly between
  zero and one.
- **Wash.** Begin with P at minus half the span, end with Q at plus
  half. Mix linearly along that interval. Keep the end colors beyond it.
  The span is positive.

## Edge

```text
edge NAME sharp
edge NAME rim WIDTH P
edge NAME feather WIDTH
```

The lasso includes its boundary. A sharp edge applies the fill throughout.
A rim substitutes pigment P inside the outline at distances strictly
less than its width. A feather starts at zero coverage on the boundary
and rises linearly to full coverage one width inside. Both widths must
be positive. A thin passage may be all rim or never reach full coverage.

## Composition

```text
lay LASSO FILL EDGE at X Y [turn ANGLE] [row COUNT DX DY]
lay LASSO FILL EDGE at X Y [turn ANGLE] orbit COUNT STEP CX CY
```

Brackets mark optional words. Use at least one placement. Turn the
lasso, fill and edge together counterclockwise about their local origin,
then take that origin to (X, Y). Omit the turn for zero rotation.
The positive integer COUNT includes the original. Copy zero goes down
first. Copy $i$ in a row adds $i(DX,DY)$ along **face** axes. In an
orbit it rotates the entire first placement through $i×STEP$ about
(CX, CY). The copies finish before the next line begins.

Each new mark replaces the area it covers. Full coverage of an earlier
color by `clear` erases that color. Partial coverage leaves the remaining
area alone. Transmission describes the resulting coat's response to
light. It has no say in whether an artist may cover an earlier mark.

## Limits of the first reader

A file has at most 65,536 UTF-16 code units and expands to at most 512
marks. The reader accepts zero or numeric magnitudes from 0.000000001
to 1000000 inclusive, subject to the rules above. These are limits of
the tool. The shop sets its own tolerances. Calculations use binary64.
Keep a margin around nearly touching vertices and marks close to a
sample point. A legal feature can be too small to survive printing.

[Reader](work/parse.mjs) · [Sampler](work/paint.mjs) · [Trial dial](trials/iris.matte)

## Registering a real face

The [matte table](easel/) handles two paintings at once. A board note
stays outside the language. The painter can take it onto either face
once, as a disc lasso and a series of local `lay` lines. Try a clear
stroke over the near shape to expose far paint. Rehang the same file
on new stock to see the stroke travel with its face.

For a shop proof, [register](work/register.mjs) a program against the
freshly inspected [ticket](../machine-shop/language.md). Use the exact
upper-case ID. Front means the top broad face, back the underside. Both
use the same axes. Give the joined panel one centred window spanning the
buried seam. Its origin is the panel centre in the first member's frame.
The original member faces remain available for inspection.

The entire window must fit. Add the bevel to both half-spans before
testing the corner against the original outline. That expanded rectangle
contains a bevel-radius disc around every point of the window. This
conservative test can turn down a usable painting. A refusal leaves
the source intact. Repainting a clear interval leaves all the stock
underneath. The [tests](work/register_test.mjs) take a stroke over
the join and an asymmetric mark around to the back.
