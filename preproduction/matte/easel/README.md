# The matte table · 02

**[Open the table](plates/table.html)** from the checkout or download
the single HTML file. Everything works offline. For a first look, leave
the notes hidden.

| Storyboard | Two coats on the easel |
| --- | --- |
| [![Garden B drawing](../../garden/seats/B.svg)](../../garden/seats/01.md) | [![A warm path under the tooth](plates/garden-B.png)](plates/garden-B.png) |
| [![The Cathedral A drawing](../../cathedral/seats/A.svg)](../../cathedral/seats/01.md) | [![A hanging lamp below the gallery](plates/cathedral-A.png)](plates/cathedral-A.png) |
| [![A Precipice A drawing](../../precipice/seats/A.svg)](../../precipice/seats/01.md) | [![Steps into open water](plates/precipice-A.png)](plates/precipice-A.png) |
| [![A Precipice B drawing](../../precipice/seats/B.svg)](../../precipice/seats/01.md) | [![A channel tapering below a bright wall](plates/precipice-B.png)](plates/precipice-B.png) |

The director liked these overall shapes for the field of view. Paint Sol
wrote the six face paintings. Paint Luna read the broad masses. The
[notes](../../storyboards.md#brush-notes) are the crew's proposals.
We can keep two different ideas about the blue at the right edge.

## Where a note goes

1. **Draw a note** on either picture. Drag a broad stroke or tap a spot,
   name the gesture and pick the sheet you have in mind. **Keep note**
   puts it on the drawing. Try **Show on both** and **Overlay**. Leave
   that pencil stroke where it is while you try another piece of stock.
2. **Ask Sets.** Try **116 mm** under *At the desks*. Ink reads the
   [ticket](../../sets/easel/recut.ticket) and seats both returned knees
   at their [fixed stops](../../sets/easel/). The whole near painting
   goes with its glass. Try **tight corners**. All four straight edges
   fit, yet the rounded corners run into the far window. The last good
   proof stays up.
3. **Ask Matte.** Pick a point in the drawing or the print. Both paint
   histories appear, last stroke first. Pick a line to edit it and
   **Apply edit**. Alternatively choose a face, fill and edge, then
   **Rub in** the note as round dabs of [ordinary Matte 1](../language.md).
   You can ask for more of the far sand and answer by lifting near
   paint with `clear`. A rubbing is a one-time copy. Change the drawing
   again and the painting stays put.
4. **Send it back.** The painter can ignore the rough edge, offer a
   different silhouette or send a new note to Storyboards. Save an
   order before and after. **Open order** recovers either on this
   edition of the table. A drawing keeps its own undo history until
   you close the file. Save source downloads the current file in the editor.
   Save picture leaves off the pencil marks.

## Garden · which turn do we follow?

| [Longer glass](plates/longer.png) | [Rubbing](plates/rubbed.png) | [Painted spur](plates/tooth.png) |
| --- | --- | --- |
| ![The tooth retreats](plates/longer.png) | ![The line ends in a blunt round stroke](plates/rubbed.png) | ![Beads on the end of a painted spur](plates/tooth.png) |

Start on **First paint**. Select *Let the point interrupt the sand*.
The first change adds 8 mm to the near blank. The right stop carries
its centre 4 mm left, 40 drawing pixels. On all three long versions the near
paint window ends 20 pixels short of the right edge. Look low on
the right. The 8 mm separation between the blanks holds.

| Order | Near paint opaque over the tooth, of 190 | Near paint clear over the path, of 526 |
| --- | ---: | ---: |
| First paint | 190 | 417 |
| Longer glass | 108 | 464 |
| Longer with a rubbing | 186 | 439 |
| Longer with a spur | 139 | 445 |

The last two are **siblings**. From Longer, choose Near, `ink`, `cut`
and Rub in to get the first. Its eleven overlapping discs follow the
pencil closely and give us a blunt stripe. The [other reply](returns.mjs)
adds a narrow cut and a little row of lights. The tip sharpens and
the lights compete with the sand. Both leave the canopy displaced.
These counts describe two particular strokes. They have no passing grade.

## The Cathedral · whose ring?

Ink Sol saw the bright ring above the gallery before looking down the
drop. Pick **466, 182** on First paint. The rim belongs to
[FAR line 50](../../cathedral/work/far.matte#L50). Its bright centre
belongs to another mark. Paint Luna tried a wash of flare and iris
on that rim alone. Switch to [Quieter ring](plates/quieter.png).
The centre survives and the rim loses some of its pull. The shape of
the opening is unchanged. Look at the lamps again.

A wire just 0.07 mm wide runs down to the green lamp. A quick print
can leave it hanging in midair. At row 290, sampling at 404.5 and 405.5
misses the wire. The fine print catches it at 404.75 and 405.25.
The fast preview uses one point per pixel. Fine and the eight saved
prints use four, averaged before display.

## A Precipice · one brush apart

A and B share the near cliff, both registrations and the distant
steps. Only B lays the [pale shoulder](../../precipice/work/far.matte)
behind the steps. Choose the third note in each. The same 1,319
samples on FAR change from `sea` to `shoulder`. The lower channel
still has open blue. Both values are painted. Neither tells us how
far the camera can reach in water.

## The originals

| Drawing | Brush notes | Near | Far |
| --- | --- | --- | --- |
| Garden B | [B](../../garden/seats/B.notes.json) | [Canopy](../../garden/work/near.matte) | [Sand](../../garden/work/far.matte) |
| The Cathedral A | [A](../../cathedral/seats/A.notes.json) | [Gallery](../../cathedral/work/near.matte) | [Vault](../../cathedral/work/far.matte) |
| A Precipice | [A](../../precipice/seats/A.notes.json) · [B](../../precipice/seats/B.notes.json) | [Cliff](../../precipice/work/near.matte) | [Water and shoulder](../../precipice/work/far.matte) |

[Studies](studies.mjs) joins each drawing to the initial sources.
[Returns](returns.mjs) keeps the changes. Sets sees just one ticket
and two paint sources. The [hand calculation](tracing.md) explains
the two scales, the lamp and what the Lean proofs cover. This is a
dry comparison under flat white light. It has no cast shadows or wet
optics. Keep the [overhead proof](../../garden/workshop/) separate.

## Read a stroke

The [reader](notes.mjs) checks centres on a 4 × 4 drawing pixel grid.
A centre within the radius of any segment or either round end counts
once. A crossing adds no extra weight. The board clips the stroke.
For **each face separately** clear means full transmission in all
three bands, opaque means zero in all three and mixed covers the rest.
The requested face's last brush contact can be an eraser or a partial
feather. It can be hidden. The table lists up to four common contacts.
[The sheet readings](plates/readings.json) keep all of them.

For a rubbing, convert to local mm at this setting and space the dab
centres at most one radius apart. Round to five decimal places. The
scallops leave little gaps along the pencil edge. Overlapping feathers
and washes can change the colour. Refuse a dab beyond the available
window or a painting over 512 marks. A freehand note keeps up to 64
points, thinning the path on long strokes. Keep 1–24 notes per order.

## Give the saved order to another maker

With the same checkout, place a saved order here as `drawing.json`.
Use a fresh destination. The trial rebuilds the glass and both coats.
It needs no reference PNG or generated placement.

```sh
deno run -R=drawing.json -W=reply plates.mjs --trial drawing.json reply
deno test .
sh print.sh --check
```

The first command writes `reply/trial.png` and `reply/readings.json`.
Compare the PNG with a saved print of the same inputs. The table's
browser encoder may pack a fresh custom image differently. Use the
CLI on both orders for a byte comparison. Run `sh print.sh` without
the flag to rebuild the eight stills, readings and offline table after
editing the originals. Reprint a changed storyboard with
[the seat printer](../../seats.md) first.
