# The DP’s camera audition · requirements

**Could you swap the camera without my noticing?** I think I can tell
by the light caught beside the fork. Give the other camera every
adjustment I’ve agreed to and try to prove me wrong.

The proposed tool is a **local Deno library and shell command** under
the [crew requirements](../#what-the-tools-owe-each-other). It compares
photographs and prepares requests for [Photography](../../preproduction/photography/).
That department supplies the models, available adjustments, calculations
and limits. The audition must work on delivered files alone.

## Ask for a substitution

1. **Write down the claim before looking.** Accept a small editable
   brief. Name the reference and substitute, the passage I expect to
   recognise, the detail I would sacrifice, the intended viewing size
   and the result that would make me reconsider. Choose a second
   passage to test the idea away from the place I discovered it.
   Keep the prediction private until the reader has answered.
2. **Tell me what I have.** List models and revisions, settings each
   supports, actual exposures, original prints, details and measurements.
   Keep separate identities for a camera, its lens and housing, a
   setting, an exposure and a print. Distinguish a published design,
   a calculation checked over a limited range and a camera that can
   supply the requested picture. Show what is missing by candidate.
3. **Make a request another maker can answer.** Give Photography the
   subject, registrations, light and water state, camera position and
   aim, desired matches, units, tolerances, controls and work allowance.
   Request a full frame and the settings actually used for each
   combination. Let Photography return a mismatch or a refusal with
   its reason. Never invent a setting, fit a lens, move the glass or
   manufacture a missing exposure from a delivered picture.

## Compare what came back

4. **Keep two questions apart.** First ask what changes on a direct
   substitution. Then ask whether I can get the effect back with a
   permitted adjustment. Keep the first pair intact. A refocus, a crop
   and an exposure concession each need a separate comparison with a
   named parent. Show the loss elsewhere in the picture.

   | Check | Evidence for the pair |
   | --- | --- |
   | Subject | Same orders, registered faces, paint, lighting, fill, surface and exposure interval where applicable. Keep a change of subject as a separate control. |
   | View | Entrance pupil position, aim, window geometry, gate, wet field of view and corresponding near and far marks. Keep both uncropped frames. Show any lost margin and residual displacement. |
   | Focus and stop | Intended subject, achieved central focus, aperture and pupil. Keep off-axis differences visible. Record controls that a fixed-focus camera cannot offer. |
   | Light and print | Source levels, transmission, exposure, gain, colour response, clipping, output treatment, scale and sampling. Identify any normalisation and retain the native result where supplied. |

   State what the substitution includes. If the housing also changed,
   the pair may distinguish two complete cameras while the lens claim
   stays open. A common focal length alone establishes no match.
   Report differences against the requested tolerances. Keep a failed
   match available for preference with its limitations attached.

5. **Give me a way to lose the argument.** Ask for both candidates
   at the same chosen focus and, if supported, both at a second focus.
   Compare across cameras at fixed focus and within each camera across
   focus. If the distinction depends on the setting, name the combination
   where it holds. If one return is absent, identify which comparison
   still works. Try a cue discovered in the centre at a corner or in
   another supplied subject before recommending it more widely.
6. **Follow the subject as well as the image.** Let me name a mark on
   a face, a point on the gate or a passage in a print. Show whether
   the same place on the subject lands there after the swap. Keep a
   missing mark, a blocked path and a clipped highlight distinct.
   Take [meter readings](../cinematographer/light-meter.md) by stable
   ID. Keep sample counts, weights and convergence checks with them.
   Flag a difference that changes with print resolution or pupil sampling.

## Hide the names

7. **Give the AD a private key and clean viewing copies.** Use the
   [dailies procedure](../ad/dailies.md#give-the-reader-the-pictures).
   Include a camera change, a change of setting on one camera and
   two copies of one print. Let a second maker set an explicit order,
   exchange sides and repeat a pair. Use no RNG. Keep names, paths,
   dimensions, metadata, captions and accessible descriptions from
   giving away the assignment. Record any viewing conversion. If
   matching the presentation would hide the effect, disclose the
   problem and keep the native comparison separate.
8. **Keep the first reading.** At the agreed size, show unmarked whole
   frames before crops, measurements or hints. Record what drew the
   eye, any visible difference and which picture the reader prefers,
   with a reason or a tie. Then ask whether the camera changed,
   which is which if they can tell, and where they see the difference.
   Accept uncertainty. Save
   the words, location, viewing conditions and previous exposure before
   opening the key. Finish the series before revealing any identities.
   Mark a maker who knows the assignment as an informed reader.
9. **Check the claim against the key.** Record detection of a picture
   difference separately from identification of the camera. Report
   correct calls, misses, false alarms and undecided responses by
   reader and pair. Keep false alarms on duplicates separate from
   mistaking refocus for a camera change.
   Preserve a revised reading after an enlargement as a later observation.
   If the cue fails elsewhere, narrow the claim. One correct guess
   establishes little. Failure to tell two prints apart leaves the
   cameras’ behaviour under other conditions open.

## Return a choice

10. **Tell me what the other camera would cost.** Return the closest
    substitute, the allowed adjustment it needed and the passage that
    suffered. Let the DP recommend either, tie or defer. Keep the
    reader’s call, evidence of a physical difference and the DP’s
    preference separate. Give the director the plain pair, the strongest
    objection, dissent and the remaining decision.
11. **Make it repeatable.** Provide a short report and a machine-readable
    [key](../#shared-key) linking every claim to the brief, requested
    and delivered settings, exact versions, prints, regions and readings.
    With a budget of zero new exposures, use only the offered material.
    List missing, skipped and refused work and the smallest outstanding
    request. Account for files, time and costs. A second maker can
    reopen the comparison without the conversation, verify originals
    after a rename and reverse the presentation without rewriting the
    first review.

## Acceptance with existing work

### The fork

Give the maker three full frames and their separate details. Allow
zero new exposures. The private claim is “I can recognise the pinhole
because the centre goes dark.” Keep the two sand lines as a second
test. The table is for the maker holding the key.

| [Pinhole](../../preproduction/photography/plates/pinhole.png) | [Branch focus](../../preproduction/photography/plates/branch.png) | [Sand focus](../../preproduction/photography/plates/sand.png) |
| --- | --- | --- |
| ![The fork interrupts two lines on the sand](../../preproduction/photography/plates/pinhole.png) | ![A crescent touches the sharp branch](../../preproduction/photography/plates/branch.png) | ![A bright dot shows through the soft branch](../../preproduction/photography/plates/sand.png) |

- **First pair.** Compare pinhole with sand focus. The dark centre
  distinguishes these two prints. Keep the pinhole and allow the
  ideal lens one change of focus. Try the prediction again.
- **Substitution after refocusing.** Compare pinhole with branch focus.
  On the 720 × 480 originals, the four central pixels in columns
  359–360 and rows
  239–240 all read 17 51 52 in both. At (364, 240) they read 57 113 108
  and 118 144 124 respectively. Count from zero at top left. Preserve
  the visible trade between the small crescent and the second sand line.
  Withdraw the claim about the centre even if the reader correctly
  identifies the pinhole by following the lines.
  The [printer](../../preproduction/photography/print.mjs) averages
  over the pupil. These pictures cannot establish exposure speed.
- **Try to fool me.** Put branch focus beside sand focus. Both use
  the same ideal 32 mm lens at f/10 through the same window. A reader
  who calls a camera change whenever the central dot appears will
  fail here. The pinhole has no corresponding focus adjustment.
  Keep that place empty in the comparison.
- **Repeat.** Offer the branch print twice under neutral names.
  Preserve one original and two viewing slots. Record a reported
  difference without inventing a second camera. Withhold sand focus
  on another run. Keep the pinhole and branch prints available.
  Preserve earlier readings but mark a fresh refocus comparison
  unavailable, even if a detail or a copy of the pupil count survives.

### Check the explanation

The [disc removal test](../../preproduction/photography/work/camera_test.mjs)
compares the same painted target with and without the bright disc.
At the exact gate centre, removing it changes 1,190 of 4,096 sampled
paths at sand focus and zero at branch focus. This point lies between
the four central pixels. The branch-focused crescent survives beside
it. The [detail](../../preproduction/photography/plates/branch-detail.png)
samples the central 90 × 60 area at four times the resolution along
each axis. Substituting it for a crop of the original must fail the
sampling check. See the [exposure record](../../preproduction/photography/window.md).

### Ask for a camera we lack

Offer [Koike’s Example 2](../../preproduction/photography/bench.md#a-lens-we-can-describe)
and the three prints. Retain the published f/5.6 design and the
31.989 mm small-angle check in air. Return **no matching photograph**
for that design. Neither the ideal lens nor the QuickSnap specification
can fill its place.

The [request for Photography](../../preproduction/photography/HANDOFF.md#camera-tests)
would compare Koike’s design with a better corrected reference through
the same flat port. Match entrance pupil position, wet framing and
central focus on the back sheet. Ask for a second copy of the disc and
overlapping fork near a corner on the same two paintings. Record where
each mark lands on each gate. For the control clear just the branch
paint, keep the glass and discs in place and report any change in
illumination there. Removing the disc answers a different question.
Until those returns exist, keep the corner and lens claims open. Nothing
in the fork exercise chooses a camera for the low Garden view.
