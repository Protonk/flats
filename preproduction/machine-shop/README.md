# The machine shop

How close can we bring a shelf down to the sand and still leave room
for water? Take the paint off both pieces and look along the glass.

**[Open the inspection bench](inspection/bench.html)** from the checkout.
On GitHub, download that one file and open it locally in a browser.
It works offline. Try 0.45° and 0.50° at the same height. Watch the
lower end of the bevel in the third window. Try the suggested lift,
then reset. The blanks stay fixed throughout each exposure.

![An elevation and four enlarged sections of a tilted ellipse over a bed. Two pass, one is short of clearance and the last overlaps.](inspection/clearance.svg)

**Plate 2 · Four placements of the same two pieces.** The dashed line
marks the trial limit, half a millimetre above the bed. The first
arrangement gives us twice that. By the third we still have water between
the pieces, but too little for this job. At the fourth the solids overlap.
The colored dots mark the two points we measured. The elevation and each
detail use equal scales in both directions.

## What we ordered

![A disc and rounded rectangle beside two equally long ellipses. A circle fitted to each tip shows the change in curvature.](inspection/cuts.svg)

**Plate 1 · Three profiles and a rejected cut.** Keep the ellipse 120 mm
long. The turn at the end of the 12 mm wide blank is too tight. At
24 mm the tip clears the trial radius limit, but the shelf now presents
twice the area in plan. Does the set have room for it?

These are calculated inspection drawings. The green is drafting ink.
The shop has made no prediction about the visibility of a glass edge,
flow through the gap or the effect on a picture. The disc is a check
on the radius gauge. The other two shapes make up the clearance test.

## Keep a stroke across the join

![Three plans of the bridge and enlarged sections. A stroke breaks above two mating bevels and stays whole on the fused panel.](inspection/bridge.svg)

**Plate 3 · The same 2 mm stroke in two orders.** The [shop order](trials/panel.txt)
buries the square ends before beveling. Ink lands only on the flat face.
Bevel the ends first and the stroke loses 0.30 mm in the middle. Fuse
first and all 2 mm fit. In both cases the outer edges cost paint.
The [section](joint.md) assumes the two members become one piece of
identical glass. The colored plan labels and registration line are
inspection marks. The plate measures room to paint, with transmission
and the lighting of the finished edge still to be tried.

## Try another cut or placement

The inputs to [the gauge](inspect.mjs) are tilt in degrees, center height
in millimetres and the full width of the ellipse in millimetres. Omit
the last two for the standard 3 mm height and 24 mm width. With no
arguments it prints the whole exercise, including both kinds of rejection.

Run each line separately from the repository root with Deno.

```sh
deno run preproduction/machine-shop/inspect.mjs
deno run preproduction/machine-shop/inspect.mjs 0.50 3 12
deno run preproduction/machine-shop/inspect.mjs 0.50 3 24
deno run preproduction/machine-shop/inspect.mjs 0.50 3.023 24
```

The second order fails on the cut. The third clears the cut and fails
on placement. The last passes by about 0.000755 mm. That surplus is a
numerical result for the trial geometry. It gives us no assurance that
a water solver can resolve this channel. A single trial exits with 0 on
a pass, 1 on rejection or 2 for an invalid or unsupported setup.

## What to keep

[Stock and joining](stock.md) sets out the manufacturing limits.
[Read a ticket](language.md) for loose pieces or one joined panel.
Compare the [two hand orders](trials/) with the shop's local returns.
The clearance bench still measures just this centered pair and uses
[plain dimensions](work/trial.mjs).
The [measurement record](measurement.md) explains why the lowest point
is where we put the gauge and how to check the argument with Lean.

The editable [drawings](work/draw.mjs), [controls](work/bench.mjs) and
[page](work/bench.html) live in `work/`. Keep the original readings beside
a deliberate revision. Reprint all four files in `inspection/` with the
first command. The second checks them without writing. The third runs
the numerical tests. The printer uses Deno's bundler, checked with 2.9.10.

```sh
sh preproduction/machine-shop/print.sh
sh preproduction/machine-shop/print.sh --check
deno test preproduction/machine-shop/work
```

[Machine shop handoff](HANDOFF.md) · [Three views](../)
