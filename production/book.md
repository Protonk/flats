# Production book

## Current call

**31 December 2026 · Still workshop 01 is on the wall.** Open the
[review wall](wall.html) locally or download the single file. The
[plan](PLAN.md) keeps Ink in the shop and Paint on storyboards.
All three production seats remain open.

> I'm prepared to tolerate a lot and a variable lot.

The director is happy to begin with dim, diffusely lit sets and a camera
with limited reach. Keep the differences visible. No single acceptable
loss applies to every picture.

| Owner | Delivered | Next |
| --- | --- | --- |
| Paint · Sol and Luna | [Garden 01](../preproduction/garden/seats/01.md), [The Cathedral 01](../preproduction/cathedral/seats/01.md), [A Precipice 01](../preproduction/precipice/seats/01.md) | Draw the low passage from two distances |
| Ink · Sol and Luna | [Two orders](../preproduction/machine-shop/trials/), [working reader](../preproduction/machine-shop/language.md), [bridge](../preproduction/machine-shop/inspection/bridge.svg) | Inspect the tightest edge and the paint allowance in that section |
| Sets with both crews | [Garden proof](../preproduction/garden/workshop/), [two other sections](../preproduction/sets/carrier/) | Rehang a fresh return by the same feature and inspect the whole blank |
| Director | The general allowance above | Which passage is worth another drawing, and what change would you like to see? |

No director's choice or specific revision is recorded. The crews can keep
making specimens. The previous call for a tank and a card screening has
been set aside. No first impression of the film has been collected.

## Still workshop 01 · 31 December 2026

**Storyboards.** Paint Sol drew the two editable sheets for each pair.
Paint Luna read the first prints. The first captions misread the parallax.
Raising the eye put *more* foreground over the opening in two views.
Keep [those layouts](../preproduction/failed-seats.md). Paint redrew
the edges. Ink Sol checked the [revised pairs](../preproduction/seats.md).
The sand and the blue come through. In A Precipice the shoulder takes
a considerable bite out of the open water. Camera dimensions are trials.

**Glass.** Ink Sol and Ink Luna tried the two orders by hand. A tip
turning at 0.6 mm failed a 1 mm limit. The [fused panel](../preproduction/machine-shop/joint.md)
keeps a 2 mm stroke continuous. Finishing the mating ends first would
lose 0.30 mm. The [paint registration](../preproduction/matte/language.md#registering-a-real-face)
caught a misplaced panel centre. The [numbered request](../preproduction/sets/measurement.md#glass-behind-the-paint)
now preserves a written width just shy of 4 mm that used to leave Sets
as exactly 4 mm. The cut stays under review.

**Setting.** Paint Sol took over the [travelling hinge](../preproduction/sets/carrier/).
The screw that turns with the hinge interferes with the fixed glass.
The packed, fixed screw clears by 2.85 and 3.80 mm in the two middle
sections. Neither reading certifies the sweep or the full width.

**Garden.** Codex painted and printed an overhead study of the bend in
Garden 01. Use [the lock and meter record](../preproduction/garden/workshop/plates/readings.json)
for dimensions, sources and sample counts. Each row changes one thing
from its parent. The paintings, pupil, light, exposure and hinge stay put.

| Cut | Parent | Print | Result |
| --- | --- | --- | --- |
| [120 mm](../preproduction/sets/trials/shelf.set) | Original shelf | [First](../preproduction/garden/workshop/plates/shelf.png) | Apricot eye clear, centre chalk hidden |
| [124 mm](../preproduction/garden/workshop/work/long.set) | First, length only | [Longer](../preproduction/garden/workshop/plates/long.png) | Chalk appears, eye hidden |
| [0.25 mm bevel](../preproduction/sets/trials/returned.set) | Longer, bevel only | [Wider bevel](../preproduction/garden/workshop/plates/returned.png) | Gives back 0.10 mm of travel, still no eye |
| [125 mm](../preproduction/garden/workshop/work/ink.set) | Longer, length only | [Ink Luna's return](../preproduction/garden/workshop/plates/ink.png) | Both points in view, direct light lost on the eye |

**Handoff.** The first wording mixed up recovery and revision. Ink Luna
changed the length first and got a different print. We retained it, then
separated the [two instructions](../preproduction/garden/workshop/#another-maker).
Ink Luna recovered the unchanged 124 mm PNG byte for byte in 11.8 seconds.
The order records matched too. The new 125 mm trial took about 11.3 seconds.
Sets independently reproduced its picture and record. Both used the same
Mac. This was a crew experiment. No private note from the director was involved.

**Review.** Paint Sol noticed the copper beads moving with the fork
before looking at the sand. Both cuts of the 124 mm lip cost us the
eye. At 125 mm the ring itself still touches the fork in projection.
The low seat, a visitor's reading and the cost of the shadow are open.

**Checks.** From the root, `sh production/check.sh` checks the boards,
126 Deno tests, seven departments, the Garden prints and the wall.
After changing a plate, rebuild the [wall](wall.mjs) with
`deno run -R=preproduction -W=production/wall.html production/wall.mjs`.
The seven Garden PNGs and meter record took about 70 seconds to write.
The earlier six-print check used 94,601,216 bytes peak resident memory.
Crew hours weren't measured. Run `sh production/check-lean.sh` with
`A_PULSO` pointing to the built [Lean project](../sources/mathematics.md#a-pulso).
The joint, carrier and ray proofs checked with Lean 4.33.1 at
`a645de0`. The imported APulso sources, toolchain and manifest matched
the existing pin. Numeric tolerances, rendering and viewer response
remain outside those proofs.

## Rings 01 · 31 December 2026

**Viewing copies delivered.** After [the invitation](invitation.md),
Opus returned two prints from the [review checkout](https://github.com/Protonk/flats/tree/d4b4c48de23a8bdd27a8aabfa52f6c5a2237ed65).
The [first print](screening/first.mp4) is the only one for the
unaided look. Keep the [comparison](screening/comparison.mp4) back
until the answer is in the book. Both play silently for 1.134 seconds
over 24 frames. We checked the encoded timing. Playback on the
director's display is still unobserved.

- **Parent.** Rings 00 below. Same card, sun, eye, exposure and saved
  passage of a prescribed wave. The comparison puts Rings on the left
  and Spoiled on the right. Only the setting of the upper sheet differs.
- **Check.** All 48 source frames and their readings matched independent
  prints from the two orders. The MP4s are compressed viewing copies.
  The two stills leave out an overlap when both marks catch light.
  No viewer's response follows from that observation.
- **Limit.** Both settings already had reference stills. Even an
  unchanged order under a new name stopped the review printer at frame
  6, looking for a reference that did not exist. The studio printer
  reproduced the known pictures. A second maker delivering an
  unexpected change in motion remains untried.
- **Decision at the time.** Close the card work after one look. Carry any note on
  the card to the first accepted set. Spend the overnight change on a
  drawing. The empty tank still has to make its own water.

## Rings 00 · 31 December 2026

**Incoming still studies.** Can we put the right ring back on its mark and give
the two rings separate turns in the light? We have four settings of
the [same stock](../preproduction/sets/plates/rings/ticket.txt) on the
[same bench](../preproduction/sets/). Prescribed long wave, fixed sun,
Garden fill, 720 × 480, 1/125 second. Each row is a separate setup.

| Order | First still | Later still | Inspection | Keep for |
| --- | --- | --- | --- | --- |
| [Home](../preproduction/sets/trials/home.set) | [Right](../preproduction/sets/plates/home/quarter.png) | [Left](../preproduction/sets/plates/home/three-quarter.png) | [Pass](../preproduction/sets/plates/home/inspection.json) | Where the marks started |
| [Depth](../preproduction/sets/trials/depth.set) | [Right](../preproduction/sets/plates/depth/quarter.png) | [Left](../preproduction/sets/plates/depth/three-quarter.png) | [Missed mark](../preproduction/sets/plates/depth/inspection.json) | Good shadow, wrong placement |
| [Spoiled](../preproduction/sets/trials/spoiled.set) | [Both](../preproduction/sets/plates/spoiled/quarter.png) | [Left](../preproduction/sets/plates/spoiled/three-quarter.png) | [Missed light](../preproduction/sets/plates/spoiled/inspection.json) | Good placement on the right, light leaking on the left |
| [Rings](../preproduction/sets/trials/rings.set) | [Right](../preproduction/sets/plates/rings/quarter.png) | [Left](../preproduction/sets/plates/rings/three-quarter.png) | [Pass](../preproduction/sets/plates/rings/inspection.json) | Change the upper sheet alone from Spoiled |

**Reading.** On the corrected first still almost the whole left ring
disappears into the black edge. In the second it comes clear against
the apricot. The left ring sits 21 pixels in from Home in *both*
final settings. That loss is between setups. Nobody has judged the
cost of it in motion.

**Disposition at the time.** Keep Spoiled beside Rings. Both went on
to the moving study above. The loss on the left remains open.

### Receipt

- [Incoming work](https://github.com/Protonk/flats/tree/18db2a9c51017061b67052fd7c183355c03a1a0a)
  on the arm64 Mac, Deno 2.9.10 and Python 3.15.3. From a clean checkout
  the serial checks took about 53 seconds altogether. Lint, 105 tests,
  three mood boards and all seven departments' print checks passed.
  Printing Rings and Spoiled individually twice each took 1.46–1.49
  seconds per pair of stills with paperwork. Both reprints matched.
  Spoiled correctly returned 1 for a missed light.
- [Cost check](https://github.com/Protonk/flats/tree/4427fc5b1b6e62ae81e14f1c2f2d6a7100d072f7)
  with the same inputs. The printer exposed and encoded 24 stills for
  one passage in 15.72 seconds. The whole process including inspections
  took 17.97 seconds with 147,292,160 bytes peak resident memory.
  A second run during other checks spent 22.57 seconds on the stills.
  The [independent checkout](https://github.com/Protonk/flats/tree/2e30f4c0fa1a9542a071bc123324580194b82925)
  took 25.70 seconds. All three runs produced 560,526 bytes of PNG data
  before disposal. Frames 6 and 18 matched the saved pair byte for byte,
  counting from zero.
  This checks two frames. Saving, playing, restarting a take and
  running a reef remain unpriced.

The old card cost check is now separate from the still workshop.
To time just the card prints on the Mac use
`/usr/bin/time -l deno run -R=preproduction/sets/plates production/estimate.mjs`.
The [estimate](estimate.mjs) writes no pictures. For the original
orders use the [Sets printer](../preproduction/sets/language.md#inspect-and-print).

## At the next call

Copy the applicable lines under the date, picture and take number.
Use the timing and restart fields when a take involves motion.
Fill the first two before spending the booking and the last two at
review. For paper, give the drawing ID, editable sheets, seat notes
and named mark. Link each revision to its parent and credit each maker.

1. **Call.** Owner, parent, one question, one permitted change, comparison,
   Mac allowance and review cutoff.
2. **Lock.** Revision, drawing, setting, ticket and return, paint, fill,
   water source and starting record, light, camera, print size and timing.
3. **Delivery.** Path to the print and comparison, repeat instructions,
   frame count and duration, machine time, peak memory, disk, crew time,
   restart result and anything lost or missing.
4. **Review.** First unaided observation, technical verdict, director's
   decision or pending, what to retain, next owner and what gives way.
