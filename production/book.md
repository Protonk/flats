# Production book

Use one entry per take. Number the retake and name its parent. Keep the
earlier entry, even for a refusal at the shop. A good inspection can
still make a poor picture. The [production plan](PLAN.md) proposes
the next bookings.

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

**Disposition.** Keep Spoiled beside Rings. Offer Rings for a single
rehearsal. No motion print, screening or director's approval yet.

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
by the cost check. To time just the booking on the Mac use
`/usr/bin/time -l deno run -R=preproduction/sets/plates production/estimate.mjs`.
The [estimate](estimate.mjs) writes no pictures. For the original
orders use the [Sets printer](../preproduction/sets/language.md#inspect-and-print).

## At the next call

Copy these lines under the date, picture and take number. Fill the first
two before spending the booking and the last two at review.

1. **Call.** Owner, parent, one question, one permitted change, comparison,
   Mac allowance and review cutoff.
2. **Lock.** Revision, drawing, setting, ticket and return, paint, fill,
   water source and starting record, light, camera, print size and timing.
3. **Delivery.** Path to the print and comparison, repeat instructions,
   frame count and duration, machine time, peak memory, disk, crew time,
   restart result and anything lost or missing.
4. **Review.** First unaided observation, technical verdict, director's
   decision or pending, what to retain, next owner and what gives way.
