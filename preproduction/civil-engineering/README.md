# Civil Engineering

**Terrain may change a pixel only by first changing the water.**

An offscreen bank can give us trouble even in perfectly still water.
It can steal the sun from the bottom corner of a painting.

**[Open the inspection bench](plates/bench.html)** from the checkout.
On GitHub download that single file and open it in a browser. It works
offline. Try **Flat**, then bring the bank in from **1500** to **1200**.
Keep an eye on the little rectangle at the bottom left of the print.

![A bank clear of the camera box intercepts the red path to the lower right corner of a card. A triangular group of thirty lost light paths appears in the inset.](plates/section.svg)

**Plate 1 · A rejected bank.** Look straight down the camera axis into
the tank. The bank runs away from us, parallel to the axis. The white
box reserves the view through the whole pupil. Gold reserves room for
light from above and to the right. The red line shows the path a ray
would take to the card if the ground let it through. The inset plots
the lost paths on the gate. This is a calculated section at equal scales.
The water surface is a straightedge.

| Start of crest | Gap under the light reserve | Lost samples | Lower right corner | Decision |
| ---: | ---: | ---: | --- | --- |
| 1,500 mm | +188.61 mm | 0 | Open | Clear |
| 1,350 mm | −57.47 mm | 0 | Open | Review |
| 1,290 mm | −137.47 mm | 0 | Blocked | Reject |
| 1,200 mm | −257.47 mm | 30 | Blocked | Reject |

The water over the crest is 100 mm deep in all four trials. The eye
has 296.8 mm to spare below its reserve every time. At 1,350 the
conservative drawing costs us a possible placement. At 1,290 all
3,456 samples would let a bad placement through. The separate
[corner reading](measurement.md#one-reading-beyond-the-grid) catches it.
Only **Clear** passes this test. It covers one camera, focus, level
surface and family of direct rays.

## Who owns the ground?

The [painters](../matte/) own the sand we see. Every shelf, recess
and distant wall in the picture belongs to painted glass. The [shop](../machine-shop/)
owns the entire solid support, including the water it excludes under
clear paint. The set department keeps the pieces apart.

Civil Engineering shapes the vessel holding the water. Describe its
floor by one depth at each horizontal position. It can have banks,
slopes, channels and depressions. Fill everything underneath with solid
material. No undercuts, hollow hills, little stones or surface decoration.
Keep water between the floor and the flats. A narrow gap under a sheet
still counts, however thoroughly the painter has hidden it.

Give the basin no scenic privileges. Check the view through the port,
the illumination of the set and every return path the shot admits.
If the ground supplies a silhouette, shadow or bounce, change the
basin or the blocking. Keep real obstructions in the calculation.
The [commission](../../workshop/commission.md#the-basin) applies to
the sides of the tank and its machinery too.

## Three ways to build the tank

![Three proposals seen from above. Garden has a broad bank, The Cathedral has a narrowing channel, A Precipice has a shelf with a short steep descent.](work/basins.svg)

**Plate 2 · Unscaled plans.** The dashed outlines reserve space for
camera, light and scenery. They are the starting brief for each survey.
In Garden try bringing the water over the shoulder of a broad bank.
In The Cathedral see what arrives between two converging banks. In
A Precipice let a shelf drop steeply to a finite floor. The apparent
abyss still has to come from the paintings and the light. None of
these drawings predicts a wave or clears a shot.

The useful detail in [Battjes and Beji, *Spectral evolution in waves
traveling over a shoal*, figure 1 and §3.1](https://repository.tudelft.nl/file/File_c5fc483c-b112-4bed-a9dd-887a602c163c#page=2)
is the succession of gauges on both sides of one simple obstruction.
Their flume had 0.40 m of water over the original floor and 0.10 m
over the crest. They could follow smaller waves emerging behind it.
We borrowed the idea of a single bank. Our steep specimen tests
optical clearance and has different dimensions.

## How much detail?

At a **uniform** depth of 100 mm, [linear wave theory](argument.md#flat-bed-wave-ratio)
gives a bed-to-surface horizontal velocity amplitude ratio of about
4.54 × 10⁻¹⁴ for a 20 mm ripple, 0.086 for a 200 mm wave and 0.831
for a metre wave. The bench repeats that comparison at the selected
depth on a separate flat floor. It gives us a reason to test different
scales. It cannot settle a current, a wake or a wave crossing the bank.

## Repeat the survey

The [dimensions](work/trial.mjs), [section gauge](work/section.mjs),
[drawing](work/draw.mjs), [page](work/bench.html) and [controls](work/bench.mjs)
are editable. The three plans share one [original SVG](work/basins.svg).
From the repository root with Deno, checked with 2.9.10, run each line
separately.

```sh
deno run preproduction/civil-engineering/inspect.mjs
deno run preproduction/civil-engineering/inspect.mjs 1290 100
deno test preproduction/civil-engineering/work
sh preproduction/civil-engineering/print.sh --check
```

The first prints the comparison. The second tests one crest position
and depth in millimetres. A single trial exits with 0 for clear, 1 for
review or blocked, 2 for invalid input. Omit `--check` to reprint the
section and offline bench. Keep the original alongside any new study.

[Measurements and Lean checks](measurement.md) · [Department plan](PLAN.md) · [Three seats](../)
