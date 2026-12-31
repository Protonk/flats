# The AD’s matte bench · requirements

**Can I quiet the five lights on the end of Garden’s tooth and still
feel the turn of the sand?** I want to spend an afternoon trying
answers, pick one to work from and leave enough behind for someone
else to disagree tomorrow.

| [Longer glass](../../preproduction/matte/easel/plates/longer.png) | [Rubbing](../../preproduction/matte/easel/plates/rubbed.png) | [Painted spur](../../preproduction/matte/easel/plates/tooth.png) |
| --- | --- | --- |
| ![The retreating tooth](../../preproduction/matte/easel/plates/longer.png) | ![Round dabs along the guide](../../preproduction/matte/easel/plates/rubbed.png) | ![The spur and its row of lights](../../preproduction/matte/easel/plates/tooth.png) |

These requirements apply to a **local Deno library with a command-line
runner**. My working document is a short, editable study beside the
painting. My views are files I can inspect. The director keeps the
[matte table](../../preproduction/matte/easel/plates/table.html).
The [common requirements](README.md) apply throughout.

These are acceptance requirements for a tool we want. The linked prints
and point readings are controls available today.

## Draw

1. **Open a painting or start on a blank face.** Read the
   [six Matte 1 sources](../../preproduction/matte/easel/#the-originals)
   and saved table orders. Let me compose, inspect and print from the
   shell. List versions, marks and proofs as structured records. Let me
   request a single mark’s history or one PNG by name. Reproduce all
   [eight fine prints](../../preproduction/matte/easel/plates.mjs)
   byte for byte from source on the reference checkout. A new order
   needs no saved image to be printable.
2. **Shape a stroke.** Describe a bend with a few points,
   vary width and coverage along its length, lift, resume, taper and
   finish the ends. Let me change one bend while keeping the palette,
   other strokes and face fixed. A continuous wash must survive an
   extra point on a straight reach without a dark knot at the join.
   Compare all six reflected and transmitted fractions at and around
   the join. A deliberate second pass with partial coverage must
   still overpaint the first.
3. **Vary a family of marks.** Make a coral branch once, place smaller
   branches along it and vary spacing, tip weight, angle and colour by
   an explicit rule or a written sequence. A single off-beat tip can
   depart from the family. Changing the family carries its children
   and retains the named exception. Support a shared wash across
   several shapes as well as one wash reset on each. No random draws.
4. **Keep the paint physical.** Preserve the [ordered coat rules](../../preproduction/matte/language.md),
   including clear, rims, feathering, reflection, transmission and
   absorption at 640, 550 and 440 nm. Reject excess power in any band.
   Every new brush must answer the same [face-local sampling questions](../../preproduction/matte/work/paint.mjs)
   as an old one. Report clipping, numerical approximations and visible
   losses. A limit on vertices, marks or precision must never silently
   shorten a stroke.
5. **Keep the drawing, ticket and paint independent.** A [brush note](../../preproduction/storyboards.md#brush-notes)
   can cover a patch of the frame without making a stroke. Copy it
   once onto either registered face, redraw freely, leave it unanswered
   or send back another note. A request on FAR can be answered by
   lifting NEAR. Paint lives in local millimetres. [Sets](../../preproduction/sets/easel/)
   alone seats the glass. A changed ticket first shows the old paint
   on the new return, with the margins exposed.

## Ask what a stroke does

6. **Read in both directions.** From a point on the board, return
   local coordinates on both faces and all contacts in paint order,
   including erased and buried marks. Give the source, placement,
   copy, fill, edge, coverage and band readings. From a source mark or
   family, find every use and its bounds on the face and board, before
   and after clipping. A region search must include even a hairline
   between samples. Label conservative bounds and sampled hits separately.
7. **Change one occurrence.** Select a family, a placement or one
   generated copy. Anchor a selection to its source version, generating
   operation and copy within that operation. Show the resolved target
   before editing. Extra comments or a second use of the same pigment
   must not redirect the edit. A changed series that makes the target
   ambiguous stops for a fresh selection. Rehanging alone retains the
   local mark.
8. **Show the consequence.** Put the mark alone, the finished face,
   the pair, the same pair with the mark omitted and the signed
   difference in linear light within reach of one question. Omission
   replays every other stroke in order. A clear stroke replaces what
   it covers. A lift of the brush deposits nothing. Distinguish a
   contact from a change in the sampled image. Report the area and
   sampling actually checked. An empty difference can merit a closer
   look.
9. **Audit the edit.** Compare the resolved marks on both faces
   against the parent, including order and uses of shared pigments.
   List every affected occurrence even under other paint. If I ask
   to quiet one pip and my edit changes all five, flag the extra four
   even when no preview pixel changed there. Let me keep that wider
   trial under its own description.

## Look and choose

10. **Make an ordered contact sheet from one study.** Fill twelve
    slots with an untouched control and eleven deliberate variations
    without twelve separate paintings to maintain. Let me remove the
    beads, move their colour to FAR, quiet the pigment, break the
    rhythm or subdue the sand. Retain the declared change and actual
    changed inputs for each. Flag a move across two faces as such.
    A failed variant keeps its place and reason.
11. **Spend detail where I ask.** Print matching thumbnails, selected
    full frames, either face in reflection or transmission and aligned
    details. Take a crop from the source at a named position, size,
    scale and sample grid. Distinguish a new close reading from a crop
    of the saved pixels. Keep exposure, encoding and sample positions
    matched for a paint comparison. Keep a change of sampling visible
    as a separate experiment.
12. **Make a working choice.** Give another reader the unmarked sheet
    before revealing the key. Let me carry one version forward, keep
    a dissenter’s alternative, return a note or leave a tie. A new
    study must be able to start from that choice with every mark still
    editable. Recover the parent independently. A crew choice confers
    no director approval.
13. **Hand back editable work.** Carry the study, original sources,
    brush recipes, resolved marks, mapping back to operations and
    copies, and proof settings. A new brush can remain a crew study.
    To offer a [table order](../../preproduction/matte/easel/#give-the-saved-order-to-another-maker),
    supply both actual Matte 1 faces, ticket, drawing ID and notes.
    Reopen it with the current reader. Compare the full print and a
    fine detail with the original under matched settings. Keep a
    lossy conversion as a distinct version with its losses. Claim a
    match only for the samples checked. If export fails, keep the
    editable study and report why.

**Cost of looking.** On the shared Mac the eight existing pairs took
about 0.18 s at 240 × 135 with one sample per pixel and 9.83 s at
960 × 540 with four. One serial run of [registration](../../preproduction/matte/easel/notes.mjs)
and [PNG printing](../../preproduction/matte/easel/plate.mjs) in memory,
Deno 2.9.10, checkout `96e1534`. These are measurements of the old
printer. For a twelve-slot study, request two fine frames and one
fine detail. Changing the selection by one frame must require at
most one new full exposure. State which results were reused.

## Acceptance at the table

- **A brush.** Draw a tapered amber branch along the spur, leave a
  break over the sand and resume as a hairline. Glaze the broad end.
  Move one bend. Inspect the break, edge and any join in a fine crop.
  Change the rhythm of its children while keeping one heavy tip.
  Compare both the isolated face and the silhouette against the sand.
  Reopen the family and change its spacing. The heavy tip must follow
  its intended branch or the ambiguous edit must stop. Offer the
  study to the current table. If the hairline survives only as a row
  of dabs, exhibit the difference at the joins or decline the export.
  The crew must still be able to edit the curve.
- **One of five.** In [the painted spur](../../preproduction/matte/easel/returns.mjs)
  omit only the third `pip` in the last row of five, copy 2 counting
  from zero. The `seed` above it and four other pips stay. At drawing
  point (538.6, 283.7) the seed still covers the centre. At (539.6, 284)
  the near coat opens to the sand. A test of the centre alone misses
  the edit. Repeat on a clean checkout. The same copy must resolve
  without a line-number guess or a string replacement.
- **Omission and erasure.** At (466, 182) in [Cathedral A](../../preproduction/cathedral/work/far.matte)
  omit only the upper ring. The vault returns. Replace that ring with
  clear instead and all three far bands transmit fully there. Neither
  change should touch the bright centre at (452.5, 182.5) or the other
  hot rim at (936, 345).
- **A missing wire.** Find the 0.07 mm Cathedral wire by name after
  the one-point preview misses it. At row 290 the two centres 404.5
  and 405.5 miss. The finer positions 404.75 and 405.25 hit. Require
  the [sampling loss](../../preproduction/matte/easel/#the-cathedral--whose-ring)
  to be discoverable by selecting the stroke from the source alone.
- **A change of stock.** Put Garden’s near painting on the 116 mm
  blank in place of 108. The whole near painting moves 40 drawing
  pixels left. Its window ends 20 pixels short on the right. A
  repaint of the tip leaves that loss and the 8 mm gap intact. A
  [tight corner](../../preproduction/sets/easel/refused.ticket) stops
  the print. Preserve the failed ticket.
- **A painted distance.** Bring [both Precipices](../../preproduction/matte/easel/#a-precipice--one-brush-apart)
  through the bench. Recover A by omitting only B’s shoulder. The
  near cliff and the two registrations agree. Across the third guide
  the last far contact changes at 1,319 samples. This establishes
  neither a distance through water nor a preference for the wall.
- **A choice.** Give the reader the [rubbing and spur](../../preproduction/matte/easel/#garden--which-turn-do-we-follow)
  as siblings of Longer. The rubbing covers 186 of 190 tooth samples,
  the spur 139. Either may be chosen. Reopen the selected version on
  a clean checkout, verify the fine print, then alter just one tip.
  The earlier decision, its cost and the other version remain recoverable.
