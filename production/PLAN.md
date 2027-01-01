# Reviewing the paintings

Start with [current work](book.md#current-work). Either team can
propose a variation. Keep the original available.
A dim result, a short reach or a lost detail can be acceptable in
one picture and worth revisiting in another.

## Storyboard review

**A Precipice.** Show [the three oils](../preproduction/storyboards/precipice/v0/README.md)
at the same size, in order. Ask where the eye went first and how
far down the director could see. The AD records that reading before
opening [the key](../preproduction/storyboards/precipice/v0/key.md).
Then compare III with [the alternate](../preproduction/storyboards/precipice/v0/key.md#one-stem).
The director can leave all three standing or name a passage to revisit.
Keep the [other framing](../preproduction/precipice/seats/01.md) at the matte table.
Leave the lighting sequence and painting on glass for separate work.

**The Cathedral.** Keep [version 0](../preproduction/storyboards/cathedral/v0/README.md)
as seen. The [director had no notes](book.md#the-last-few-inches--31-december-2026).

**Garden.** Hold [version 0](../preproduction/storyboards/garden/v0/README.md) as it stands.
When the director returns to it, show the oils before
[the key](../preproduction/storyboards/garden/v0/key.md). The director chooses
what to take toward one house painting. Keep the
[optional comparisons](../preproduction/storyboards/PLAN.md) for later.

## The next exchange

Keep the reef comparison on the [drawings and dry paintings](../preproduction/matte/easel/).

**Director.** Open the [matte table](../preproduction/matte/easel/plates/table.html)
locally. Look at the unmarked version first. To point out a passage,
choose **Draw a note**, drag on either image, name the change and choose
**Keep note**. You can also describe the passage and leave the drawing
to Paint. Keeping both versions is an option.

Use **Save order** for the editable sources and notes. Restore them
with **Open order**. For a single unmarked image of both faces, choose
**Together**, **Fine print**, then **Save picture**. Save before closing
the file. Each drawing’s undo history lasts only for this session.

**Assistant director (AD).** Choose one question for the comparison.
Identify the starting version, the proposed change and what must stay
fixed. For example, can we follow the sand past Garden’s spur if we
quiet the five lights at its tip? Use the [existing prints](../preproduction/matte/easel/plates/)
where they answer the question. The [AD guide](../crew/ad/) covers
manual review and requirements for future tools.

**Cinematographer.** Name a passage to bring out or hold back and a
neighbouring detail you would protect. Compare the unmarked pictures
before reading the paint. Use the [guide](../crew/cinematographer/)
to check a point against its surroundings. Give the AD your preference,
the loss you would accept and the evidence separately from the prints.
The [light meter](../crew/cinematographer/light-meter.md) is a proposal.

**Director of photography (DP).** Use [Photography’s existing prints](../preproduction/photography/)
to challenge a preference for a camera. Ask the AD to keep the names
hidden. Record the detail that would justify a substitution and what
else it would cost. The [DP guide](../crew/dp/) explains the exercise.
The dry paintings alone cannot settle a camera choice.

**Paint.** Keep a [brush note](../preproduction/storyboards/drawings.md#brush-notes)
on the drawing and [paint](../preproduction/matte/language.md) on the
chosen face in local millimetres. A request for more sand on the far
sheet can be answered by lifting paint on the near one. If the shape
needs redrawing, send the note back with the unmarked comparison.

**Ink.** Check the [order and registration](../preproduction/sets/easel/).
For a change of glass, use the [shop’s return](../preproduction/machine-shop/language.md)
at the fixed stops. Inspect the corners, both margins and the gap.
Show the unchanged paint on the new glass before any repaint. Keep a
refused order with its reason. Report any exposed strip to Sets.

## Review

1. Save each order and its unmarked picture separately. Have the other
   team [reproduce the order](../preproduction/matte/easel/#give-the-saved-order-to-another-maker).
   Bring the drawing, original, variation and both paint sources.
2. Ask where the reader looked first. Record the response and anything
   they had already seen. Then show guides, close details and readings.
   Separate what the reader noticed from what the samples establish.
3. Record the comparison in the [production book](book.md). Include
   the parent, revision, makers, changed inputs, settings, files,
   checks and costs. State what improved, what was lost, what remains
   uncertain and who owns the next decision. Keep team preferences
   separate from the director’s words. Update the summary at the top.

## Checks

From the repository root, run `sh production/check.sh` with Python 3
and Deno. It compares generated files with their sources, runs lint
and tests, and checks the offline pages. It leaves saved work intact.
Edit the sources and regenerate affected outputs before checking again.

| If you change | Rebuild with |
| --- | --- |
| Reference selections | `python3 preproduction/tools/print_mood.py` |
| Drawing sheets | `python3 preproduction/tools/seats.py`, then rebuild the table and review page |
| Dry paintings, notes, glass tickets or the matte table | `sh preproduction/matte/easel/print.sh` |
| Images embedded in the review page or its template | `deno run -R=preproduction -W=production/wall.html production/wall.mjs` |

For a painted storyboard, also replay the affected view with the
[pinned studio in local Git history](../preproduction/storyboards/garden/v0/key.md#print-again).
Each script remakes the oils and comparisons in a temporary directory.

| View | Check |
| --- | --- |
| [Garden](../preproduction/storyboards/garden/v0/key.md#print-again) | `sh preproduction/storyboards/garden/v0/print.sh --check` |
| [The Cathedral](../preproduction/storyboards/cathedral/v0/key.md#print-again) | `sh preproduction/storyboards/cathedral/v0/print.sh --check` |
| [A Precipice](../preproduction/storyboards/precipice/v0/key.md#print-again) | `sh preproduction/storyboards/precipice/v0/print.sh --check` |

For proof work set `A_PULSO` to the built [a-pulso checkout](../sources/mathematics.md#a-pulso)
and run `sh production/check-lean.sh`. Keep the proof and numerical
checks distinct.

## Deferred work

The viewfinder, low Garden view, lens comparisons, tank and screenings
are on hold.
The [overhead study](../preproduction/garden/overhead/) and the
[earlier motion test](book.md#rings-01--31-december-2026) are references.
Neither establishes how water will move in a reef.

- For a physical section, consult [Sets](../preproduction/sets/PLAN.md),
  [the machine shop](../preproduction/machine-shop/HANDOFF.md) and
  [Photography](../preproduction/photography/HANDOFF.md) about distances,
  clearance and focus. Use [Matte](../preproduction/matte/PLAN.md) and
  [Lighting](../preproduction/lighting/PLAN.md) for the paint and shadow tests.
- For the [tank](../preproduction/ocean-science/PLAN.md#experiment-ii--release-a-wave),
  start with still water over a level bed. Record a quiet run or its
  first failure. Have someone else restart it before introducing a wave.
  Keep the restart state separate from viewing samples. Compare the
  same water over [two hidden floors](../preproduction/civil-engineering/PLAN.md)
  in the optical calculation. Terrain can change a pixel only through
  the water.
- For a motion comparison, keep the initial state, exposure and timing,
  restart result, frame count, duration and costs with the files.
  The [earlier proposal](https://github.com/Protonk/flats/blob/30c2745388da9eea2bc8c109b18feb20c74a2fac/production/PLAN.md)
  describes an unaided viewing and a separate test of reproduction costs.
