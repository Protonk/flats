# The matte department

**[Open the matte table](easel/plates/table.html)** from the checkout
or download the HTML file and open it locally. Draw a [brush note](../storyboards/drawings.md#brush-notes)
on either image, find a stroke or try another size of glass.
The [dry studies](easel/) pair each drawing with its paintings.
For the editable order and full-size prints, use the
[matte table instructions](easel/#give-the-saved-order-to-another-maker).
[The overhead Garden study](../garden/overhead/) puts other paint
on a tilted shelf and uses a wet window.

## Single faces and coloured shadows

What color is the shadow of an orange circle?

| Reflected | Transmitted | On sand |
| --- | --- | --- |
| [![Orange disc above two crossed bands](plates/tide-reflect.png)](plates/tide-reflect.png) | [![The disc turns yellow-green against the lamp](plates/tide-transmit.png)](plates/tide-transmit.png) | [![Olive disc above a narrow white opening](plates/tide-shadow.png)](plates/tide-shadow.png) |

**Plate 1 · [Two currents](trials/tide.matte).** Look at the disc in the
upper left. At its center (−29, 19) mm, the paint returns nearly three
times as much red as green. More green than red gets through. Even the
warm [lower painting](plates/sand.png) sends back a little more green
than red at (−23, 22) mm. The purple comb below turns pink. The little pale dots
across the right end of the green stroke go dark.

These are calculations under a steady white lamp. We invented the
pigments to try out the tools. Both trials leave out water, the lens and changes in the light.

## Try the proofing table

**[Open the proofing table](plates/bench.html)** in a browser. On GitHub download
that single file first. It works offline. Select a point in any view or
enter its coordinates. The detail is sampled again at the larger scale.
The numbers and the paint order always refer to the upper sheet. On
the sand the pin follows the light to its landing.

| Reflected | Transmitted | On sand |
| --- | --- | --- |
| [![Gold and red dial with twelve black slots](plates/iris-reflect.png)](plates/iris-reflect.png) | [![Twelve white slots surround a turquoise ring](plates/iris-transmit.png)](plates/iris-transmit.png) | [![The chevrons on the lower painting show through the slots](plates/iris-shadow.png)](plates/iris-shadow.png) |

**Plate 2 · [Solar dial](trials/iris.matte).** The dial opens at (22, 0).
Five marks cover that point. Choose the last one, `slit`, in the paint
order. Change `bare` to `enamel` on the selected line and apply the edit.

```text
lay slit enamel cut at 22 0 turn 30 orbit 12 30 0 0
```

All twelve slots fill with opal. Follow the first to (28, 3) on the
[sand](trials/sand.matte). The red return there drops from 0.9354 to
0.0178 of the incident red. The green drops from 0.8933 to 0.5449.
The work on the lower sheet hasn't changed. Restore the study and try
making the gold rim wider instead.

**Absorbed** shows where the light went missing in the
[dial](plates/iris-absorb.png) and the [currents](plates/tide-absorb.png).
White means all three bands were lost. Save a copy of the source before
closing the table. Paste it back over either study to resume. A bad
instruction leaves the previous proof in place.

## What belongs to the painter

One [Matte 1](language.md) file names a face and a window on it. Give
each mark a lasso, a fill and a rule for their join. Lay them down in
order. A clear mark can erase an entire passage. The [machine shop](../machine-shop/)
still owns every millimetre of solid glass. The rectangular paint window
in these trials is a drawing limit. It carries no assurance of fit.

The [sampler](work/paint.mjs) takes source text through `compile(text)`.
Use `sample(x, y)` on the result for the whole history, including the
line and copy numbers of marks that have since been covered. For many
points, `read(x, y, buffer)` writes three reflected then three transmitted
fractions to a reusable six-element `Float64Array`. Both use face
coordinates in millimetres and band order 640, 550, 440 nm.

## Make another print

The [language guide](language.md#first-print) starts with a square and
a slot. The [measurement record](measurement.md) gives the lamp geometry,
the argument for passive paint and the loss at fine edges. Run these
from the repository root with Deno, checked with 2.9.10.

```sh
deno test preproduction/matte/work
deno run preproduction/matte/measure.mjs
sh preproduction/matte/print.sh --check
```

The last command checks the proofing table and its nine PNGs byte for
byte. Omit `--check` to reprint them from the [trials](trials/),
[page](work/bench.html) and [controls](work/bench.mjs). Keep the original
source and print beside any deliberate change to a study.

[Plan for the department](PLAN.md) · [Three views](../)
