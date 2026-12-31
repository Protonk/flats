# Production book

## Current call

**31 December 2026 · Call 1 is open.** [The plan](PLAN.md) sets the work.
Paint keeps this entry current. File the completed call below it when
the booking changes. Keep the old drawings, refusals and decisions.

| Owner | Due | Last recorded result |
| --- | --- | --- |
| Producer | Name the makers, set a time to return the Mac and reserve ten minutes for review | Names and times open until the call starts |
| Ink | Empty tank at rest, with a record a second operator can read | No tank yet |
| Paint | Garden A/B, Cathedral A/B, Precipice A/B | Three [mood boards](../preproduction/), no seat drawings yet |
| Paint at wrap | One unaided observation, then all six drawings together | [First print](screening/first.mp4) ready. No first impression recorded |
| Director | Name the drawing, a mark to protect, what can give and one change overnight | Open. No seat or shop order approved |

At wrap link the tank record and all three pairs. Keep the first
observation in the viewer's words. Quote the director's note separately
and name the second maker. If the decision is pending, say so and
leave the revision open. Use [the entry below](#at-the-next-call)
for the details.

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
- **Decision.** Close the card work after one look. Carry any note on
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

Run `sh production/check.sh` from the root for the departments followed
by the cost check. It leaves the viewing copies alone. To time just
the card prints on the Mac use
`/usr/bin/time -l deno run -R=preproduction/sets/plates production/estimate.mjs`.
The [estimate](estimate.mjs) writes no pictures. For the original
orders use the [Sets printer](../preproduction/sets/language.md#inspect-and-print).

## At the next call

Copy the applicable lines under the date, picture and take number.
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
