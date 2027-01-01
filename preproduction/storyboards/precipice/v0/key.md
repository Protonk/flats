# A Precipice · The last few inches

[Look at the three oils](README.md) first. Where did your eye go?

Follow the red shelf all the way out. Six beads of light, a tangle of
arms and then a long way down. Try coming back to the wall a little
lower than you left it.

## Three things to borrow

**I · Past the edge.** In Katsushika Hokusai’s
[*Kajikazawa in Kai Province*](../../../precipice/mood/01.md), the
fisherman has his weight well forward. His lines take up the slope of
the mountain. In [the first oil](prints/01-large.png), start at the
top left and follow the upper bank down to its tip. A long way across
the water, the fork takes up that descent. Down and left of the
palest tine are three little blue mouths. I can see farthest down
in I. Some of the life under the overhang has gone into the dark.

**II · A little distance.** Cover the sail in Samuel Palmer’s
[*A Bay Scene*](../../../precipice/mood/02.md). Now try covering the
little curl of light well beyond the red fan in
[the second oil](prints/02-large.png). The yellow line leading up to
it could almost be another arm of the fork. Uncover the curl and
the line becomes the edge of a very distant shelf. The lower step
is getting hard to find among the flecks.

**III · Whose flowers?** In Édouard Vuillard’s
[*La musique*](../../../precipice/mood/03.md), follow the pale stem
up from the piano into the flowers on the wall. In
[the third oil](prints/03-large.png), a small colony grows on the
middle step. A spray from the near fan opens directly in front of
it. The violet patches pass from rock to water so easily that I
sometimes lose the edge of that step.

## One stem

| III | Without the stem |
| --- | --- |
| [![A gold stem runs from the red fan towards the cream tips](prints/03.png)](prints/03-large.png) | [![The high spray sits on a small ledge beyond the red fan](prints/stemless.png)](prints/stemless-large.png) |

Open [III](prints/03-large.png) and [the alternate](prints/stemless-large.png)
at the same size. Watch the high spray as you go back and forth. I
like how far it travels while standing still.

In the [alternate](prints/stemless.json) we lift one stroke of the
[near fan](fans.mjs), from (339, 318) to (391, 260). The
[test](precipice_test.mjs) checks the order, shape, colour and load of
every other proposed movement. We paint the whole picture again.
The cloth and the rings are the same as in III. The alternate
finishes 25 ticks earlier.

## One drawing

The [basic plate](../../../matte/easel/plates/precipice-A.png) and
[brush notes](../../../precipice/seats/A.notes.json) give us the
footing, the receding steps and the open right edge. Both fans grow
on the same wall. The light, depth and growth are drawn by eye.
No colours or outlines come from sampling an image.

In the [drawing](precipice.mjs), the [water](sea.mjs) goes under the
[steps](steps.mjs), the [overhang](overhang.mjs) and the [near shelf](ledge.mjs).
It comes back twice. The last eight strokes of blue open a little
water under the far light and out beyond the [fork](fork.mjs).
The painter saves the light and the fork for last.

The [three hands](hands.mjs) share 12,061 movements, a 960 × 540
frame, a blue ground, 34 centres of interrupted rings and the same
porous weave. Compare `drawing` and `field` in the accounts. Each hand
chooses its colours, brushes, relief, turn and when to leave the
drawing for the rings. I trails fine marks behind broad arcs.
II puts short strokes between the shelves and the growth on them.
In III the two broadest brushes go across the blue before any reef
is in place. The last run crosses the far fan before we draw the
near one.

| Account | Passes | Ticks | Loaded | In the weave | Shortened | Early lifts |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [I](prints/01.json) | 16,163 | 198,277 | 13,587,820 | 16,385 | 2,234 | 9 |
| [II](prints/02.json) | 31,796 | 313,883 | 13,202,359 | 14,485 | 12,749 | 77 |
| [III](prints/03.json) | 20,131 | 236,551 | 17,734,557 | 16,168 | 2,632 | 13 |

Each sitting has 340,000 ticks and 34 million units of paint available.
The table rounds volumes to the nearest unit. The largest discrepancy
in the three paint accounts is under 0.017 units.

## What reached the cloth

| I | II | III |
| --- | --- | --- |
| [![Stain under the long arcs](prints/01-inside.png)](prints/01-inside.png) | [![Stain under the short strokes](prints/02-inside.png)](prints/02-inside.png) | [![Stain under the violet patches](prints/03-inside.png)](prints/03-inside.png) |
| [Colour](prints/01-colour.png) · [Cast](prints/01-cast.png) · [Opaque strips](prints/01-strips.png) | [Colour](prints/02-colour.png) · [Cast](prints/02-cast.png) · [Opaque strips](prints/02-strips.png) | [Colour](prints/03-colour.png) · [Cast](prints/03-cast.png) · [Opaque strips](prints/03-strips.png) |

The 384 × 216 openings in the weave can take and return wet paint.
A ridge can close an opening. Compare [I](prints/01.png) with
[I on sealed cloth](prints/01-sealed.png), keeping every dip, movement
and lift. At viewing size the mean absolute difference per channel
is 0.271 on a scale of 255. The largest difference is four.

## Print again

Use Deno 2.9.10 and the [local studio used for Garden](../../garden/v0/key.md#print-again).
From the flats root, with the checkout beside flats or `GRAINSTACKS`
set to its location, run

```sh
sh preproduction/storyboards/precipice/v0/print.sh --check
```

The [script](print.sh) extracts [the pinned studio](https://github.com/Protonk/grainstacks/tree/d47b048dd3e0d6f979f5c383e96149a34ea661c8/studio/boards)
from local Git history. It remakes the oils and both comparisons
offline in a temporary directory and compares every file. Omit
`--check` to replace the saved prints. Fine uses 3840 × 2160 samples
for the 960 × 540 and 1920 × 1080 oils. Scale affects brush contact.

For a working proof with the [printer](print.mjs), choose a fresh
output directory. This uses the studio in the working tree.

```sh
boards=../grainstacks/studio/boards
deno run --no-config --cached-only -R="$boards" -W=work \
  preproduction/storyboards/precipice/v0/print.mjs "$boards" work/precipice proof 03 stemless
```

Choose `coarse`, `proof` or `fine`, followed by `01`, `02`, `03` or
`stemless`. Leave off the names for the three oils.

[Brief](../brief.md) · [Storyboards](../../README.md) ·
[The crew’s readings](../../../../production/book.md#the-last-few-inches--31-december-2026)
