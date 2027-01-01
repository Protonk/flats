# Garden · The bend in the sand

[Look at the three oils](README.md) before opening the references.

The view is [Garden](../../../garden/seats/B.svg). The
[note about the sand](../../../garden/seats/B.notes.json) asks us to leave a way
around the spur. Start under the overhang and follow the pale strip toward the
lower edge. How much of it did you supply yourself?

## Three things to borrow

**I · Props.** In Katsushika Hokusai’s
[_Cushion Pine at Aoyama_](../../../garden/mood/01.md), look at the little uprights at
the lower left. Much of the pine rests on them. In
[this sitting](prints/props-large.png) a few green threads under the far tables
have to hold up a great deal of blue. The dark point reaches clearly over the
sand. The smallest pale fan keeps its forked tips. Some fine lines in open water
still look scratched.

**II · Hedge.** In Samuel Palmer’s [_The Lane Side_](../../../garden/mood/02.md),
start above the girl and follow the rail to the left through the roses. It goes
missing in short lengths. In [this sitting](prints/hedge-large.png) small warm
touches spill from the canopy into the water and catch the sand. The strand
below the orange fan disappears at both ends. Its dip still gives us the turn.
It costs a good deal of the far shelf.

**III · Paving.** In Édouard Vuillard’s [_The Chestnuts_](../../../garden/mood/03.md),
find the little head with the yellow collar just left of centre. One leaflet
could hide it. In [this sitting](prints/paving-large.png) a dark seam can divide
the coral and two pieces of sand. A patch in open water rivals the fan in size.
The pale fan almost goes and the blue notch breaks into pieces. The pattern can
come forward like a curtain.

These are three separate questions for one house style. The linked local
reference boards identify the works and passages. The painter receives
instructions in the [drawing](garden.mjs) and [mixtures](hands.mjs). All of the
light on the sand is drawn.

## When the hand changes direction

The same 7,862 movements propose the water, tables, sand, overhang and colonies.
The wells choose colour at the dip. Each hand has its own freedom to turn,
amount of relief, tools and timing. All three share the same 960 × 540 frame,
ground, ring centres and porous support. The frame takes the middle 675 units of
the
[1200 × 900 sheet](https://github.com/Protonk/grainstacks/blob/3a3b422ebcb53bd263fa0c7bdb27d5546f0f0206/trio/sheet/flow.png).
Compare the matching `drawing` and `field` in all three accounts below.

The hand can follow the contour under the brush even while drawing the coral.
Other strokes travel in broken arcs over the whole picture. They take colour
from the exposed paint and shorten at a strong change. We let the painter come
back to the drawing in between. In III, for example, the painter lays down the
biggest tiles before returning to the shelves. The smaller lobes go down before
the fans.

| Account                   | Passes |   Ticks |     Loaded | In the weave | Shortened | Early lifts |
| ------------------------- | -----: | ------: | ---------: | -----------: | --------: | ----------: |
| [I](prints/props.json)    | 10,398 | 143,034 | 11,219,275 |       13,238 |     1,558 |          13 |
| [II](prints/hedge.json)   | 30,450 | 305,476 | 12,145,740 |       13,327 |    15,535 |         212 |
| [III](prints/paving.json) | 12,335 | 166,009 | 14,855,049 |       13,692 |     1,982 |           3 |

All three can spend 340,000 ticks and 34 million units of paint. The columns
give actual spending and rounded volumes. The accounts include pickup, waste,
paint in the hairs, surface height and the amounts entering and leaving the
weave. The largest discrepancy in the paint account is under 0.005 units here.

## What reached the cloth

| I                                                                                                            | II                                                                                                           | III                                                                                                             |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| [![Blue and pale gold under the overhang](prints/props-inside.png)](prints/props-inside.png)                 | [![Ochre and green at the turn](prints/hedge-inside.png)](prints/hedge-inside.png)                           | [![Rose and violet under the tiles](prints/paving-inside.png)](prints/paving-inside.png)                        |
| [Colour](prints/props-colour.png) · [Cast](prints/props-cast.png) · [Opaque strips](prints/props-strips.png) | [Colour](prints/hedge-colour.png) · [Cast](prints/hedge-cast.png) · [Opaque strips](prints/hedge-strips.png) | [Colour](prints/paving-colour.png) · [Cast](prints/paving-cast.png) · [Opaque strips](prints/paving-strips.png) |

A gap can give colour back while damp. A ridge of paint closes it locally. The
small views show the stain in each gap against warm paper. The later branches
and rims scarcely reach the cloth. Compare
[I on sealed cloth](prints/props-sealed.png) with [I](prints/props.png). The
sealed brush borrows every movement, dip and lift from I. At viewing size the
mean absolute difference per channel is 0.266 on a scale of 255. The largest
difference is nine. For a second test we put the
[old fine brush](prints/thin.png) back into the completed drawing. Everything
else stayed at I. Those long lines cut right across the open water. The mean
difference rose to 4.79 levels and the largest to 182. The change of tool does
most of the visible work here. See the [earlier settings](prints/thin.json) and
the [large return](prints/thin-large.png).

## Print again

With Deno 2.9.10 and a local copy of
[Grainstacks](https://github.com/Protonk/grainstacks) beside
flats, run from the flats root

```sh
sh preproduction/storyboards/garden/v0/print.sh --check
```

The [script](print.sh) takes just the
[pinned studio](https://github.com/Protonk/grainstacks/tree/d47b048dd3e0d6f979f5c383e96149a34ea661c8/studio/boards)
from local Git history. Set `GRAINSTACKS` to a different checkout if needed. It
works offline and leaves both checkouts in place. The check remakes the three
sittings and the fine brush trial in a fresh directory and compares every file.
Omit `--check` to replace the saved prints. The fine sitting uses 3840 × 2160
samples, with 960 × 540 and 1920 × 1080 oils. A different scale changes contact.

To try one hand in a working copy of the storyboard studio, set `boards` to its
`studio/boards` directory and choose a fresh output directory.

```sh
boards=../grainstacks/studio/boards
deno run --no-config --cached-only -R="$boards" -W=work \
  preproduction/storyboards/garden/v0/print.mjs "$boards" work/garden proof hedge
```

Use `coarse`, `proof` or `fine` followed by any of `props`, `hedge` and
`paving`. Leave the names off for all three. Use `thin` for the old brush alone.
In a new version, try changing one `before` in [hands.mjs](hands.mjs).
Which little things survive another crossing?

[Storyboards](../../README.md) ·
[Optional comparisons](../../PLAN.md#one-house-style) ·
[The crew’s readings](../../../../production/book.md#garden-and-the-field--31-december-2026) ·
[The same studio at Grainstacks](https://github.com/Protonk/grainstacks/blob/3a3b422ebcb53bd263fa0c7bdb27d5546f0f0206/trio/README.md)
