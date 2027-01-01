# The Cathedral · How high is the room?

[Look at the three oils](README.md) first. Where did your eye go?

Under the gallery, one green light hangs just out of reach of the
vermilion. Across the water the red comes to rest on the side of a pier.
Try coming back from there by way of the roof.

## Three things to borrow

**I · The missing span.** In Katsushika Hokusai’s
[*Mishima Pass in Kai Province*](../../../cathedral/mood/01.md), follow
the slope of Fuji into the trunk and pick it up again on the other side.
In [the first oil](prints/01-large.png), a great deal of the roof goes
into the same blue as the nearer wall. You can still follow a few small
ridges up from the green eye. The long brush gives the water room.
It leaves some of the growth on the left almost black.

**II · A borrowed shell.** In Samuel Palmer’s
[*La Vocatella*](../../../cathedral/mood/02.md), cover the open arch
beside the one full of branches. See how shallow the thicket can look.
In [the second oil](prints/02-large.png), start at the green pendant
and go a little way up and left. There’s a second arch in the lip of
the gallery, big enough to shelter a borrowed shell. We left it empty.
The rust and gold nearly close it up. The three pale tips on the
distant spire are harder to find here, too.

**III · One blue.** In Édouard Vuillard’s
[*Les deux écoliers*](../../../cathedral/mood/03.md), look at which
trunks cut through the blue above the red hat. In
[the third oil](prints/03-large.png), one strip of cold water passes
behind the whole reef. We lost the bottom of the hanging pier in the
first proofs. A little blue now turns under its point, just above the
green fronds. In the lower half of the picture a stroke in open water
can still look as solid as the wall.

## The bird

| I | With the rim covered |
| --- | --- |
| [![A green point above the red edge of the gallery](prints/01.png)](prints/01-large.png) | [![A forked stem crosses the green point](prints/covered.png)](prints/covered-large.png) |

A ring on the far wall and a red edge on the near one made a bird.
In the [other reading](prints/covered-large.png) a stem crosses the
ring and the painter breaks the red into short lengths. The
[alternate drawing](prints/covered.json) changes those two passages
together. The hand, sheet and light are the same as I.

I kept the longer stroke in all three. I like how the edge of a beak
can become a ledge again as soon as I look underneath it.

## One drawing

The [basic plate](../../../matte/easel/plates/cathedral-A.png) and
[notes](../../../cathedral/seats/A.notes.json) set the overlap and
the drop. All the light is drawn. The painter takes no colours or
outlines from an image.

Follow the [order of work](cathedral.mjs) through the [water](water.mjs),
[vault](vault.mjs), [right bank](bank.mjs) and [gallery](gallery.mjs).
The painter comes back for the cold strip, the little arch and a few
seams of the great one. The [two colonies](lamps.mjs) go down last.

All three hands get the same 10,357 movements, 960 × 540 frame,
indigo ground, 34 centres of interrupted rings and porous cloth.
The [wells and brushes](hands.mjs) vary the dip, relief, turn and timing.
I sets broad folds across the water. II works in short, crossing strokes.
III lays the biggest patches before the near pier. Each returns to the
drawing between runs. Compare `drawing` and `field` in the accounts.

| Account | Passes | Ticks | Loaded | In the weave | Shortened | Early lifts |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [I](prints/01.json) | 14,155 | 186,156 | 11,772,287 | 15,343 | 2,016 | 22 |
| [II](prints/02.json) | 30,228 | 309,310 | 11,713,468 | 12,918 | 12,939 | 214 |
| [III](prints/03.json) | 18,191 | 227,787 | 16,475,889 | 14,450 | 2,643 | 31 |

Each sitting can spend 340,000 ticks and 34 million units of paint.
Volumes above are rounded. The largest discrepancy in the three
paint accounts is under 0.016 units.

## What reached the cloth

| I | II | III |
| --- | --- | --- |
| [![Stain under the long strokes](prints/01-inside.png)](prints/01-inside.png) | [![Stain under the short strokes](prints/02-inside.png)](prints/02-inside.png) | [![Stain under the broad patches](prints/03-inside.png)](prints/03-inside.png) |
| [Colour](prints/01-colour.png) · [Cast](prints/01-cast.png) · [Opaque strips](prints/01-strips.png) | [Colour](prints/02-colour.png) · [Cast](prints/02-cast.png) · [Opaque strips](prints/02-strips.png) | [Colour](prints/03-colour.png) · [Cast](prints/03-cast.png) · [Opaque strips](prints/03-strips.png) |

Compare [I on sealed cloth](prints/01-sealed.png) with [I](prints/01.png).
Keep every dip, movement and lift. At viewing size the mean absolute
difference per channel is 0.233 on a scale of 255. The largest is seven.
The gaps can return wet paint until a ridge shuts them off.

## Print again

Use Deno 2.9.10 and the same [local studio as Garden](../../garden/v0/key.md#print-again).
Run from the flats root with the checkout beside flats, or set
`GRAINSTACKS` to its location.

```sh
sh preproduction/storyboards/cathedral/v0/print.sh --check
```

The [script](print.sh) extracts only [the pinned studio](https://github.com/Protonk/grainstacks/tree/d47b048dd3e0d6f979f5c383e96149a34ea661c8/studio/boards)
from local Git history. It remakes the three oils and both comparisons
offline in a temporary directory and compares every file. Omitting
`--check` replaces the saved prints. Fine uses 3840 × 2160 samples to
make the 960 × 540 and 1920 × 1080 oils. Changing scale changes contact.

For a working proof with the [printer](print.mjs), choose a fresh output
directory. This uses the studio in the working tree.

```sh
boards=../grainstacks/studio/boards
deno run --no-config --cached-only -R="$boards" -W=work \
  preproduction/storyboards/cathedral/v0/print.mjs "$boards" work/cathedral proof 01 covered
```

Choose `coarse`, `proof` or `fine`, followed by `01`, `02`, `03` or
`covered`. Leave off the names for the three oils.

[Brief](../brief.md) · [Storyboards](../../README.md) ·
[The crew’s readings](../../../../production/book.md#the-cathedral-and-the-bird--31-december-2026)
