# The cinematographer’s light meter · requirements

**Can I see a mark that the sun can no longer reach?** I want to put
the meter on the white point inside Garden’s apricot ring, keep it there
while the shelf changes, and read the chalk beside it for comparison.

| [120 mm](../../preproduction/garden/overhead/plates/shelf.png) | [124 mm](../../preproduction/garden/overhead/plates/long.png) | [125 mm](../../preproduction/garden/overhead/plates/ink.png) |
| --- | --- | --- |
| ![A dark fork crosses a bend in the sand](../../preproduction/garden/overhead/plates/shelf.png) | ![The fork covers the ring and leaves a chalk stroke in view](../../preproduction/garden/overhead/plates/long.png) | ![The fork touches the ring and casts a shadow across it](../../preproduction/garden/overhead/plates/ink.png) |

This is a proposed **local Deno library and shell command** for reading
existing studies. Use the [crew requirements](../#what-the-tools-owe-each-other).
The makers supply the paint, illumination and camera calculations.
Leave framing, relighting, camera design and the search for settings
outside the meter.

## Place the meter

1. **Take a small, editable request.** Name the question, versions,
   target, comparison marks, permitted differences and work allowance.
   Ask for one reading, a table of marks or the difference between two
   versions. List the available records, units, paths and sampling
   before doing more work. Use only the offered inputs. A request
   limited to saved evidence must work without rendering or invoking
   a solver. Allow a separate budget for repeating specific probes
   with the maker’s own code.
2. **Let me choose what stays put.** Follow a mark on a named face in
   local millimetres, or hold a point on the gate or print. Keep the
   source stroke and copy, registration, coordinate system, origin,
   axis directions, scale and crop needed to move between them.
   Give me the actual hits on both versions. A fixed pixel can acquire
   a different subject. A mark can leave the frame or hide behind
   another coat and still receive light.
3. **Keep the surroundings.** Accept a point, a patch or a short line
   across an edge. Record the footprint, sample positions, weights,
   covered area and misses. For a mixed pixel let me inspect each
   contributing sample. Carry the context in the full frame. If a
   version lacks the mark or its registration, say where the match
   failed. Never move to the nearest bright pixel.

## Tell me where the light went

4. **Read each stage independently.** For each available band retain
   the maker’s quantity, units, reference level and method. Distinguish
   a measured zero, a blocked path, a disabled source, an omitted
   effect and a missing record. A value can survive a gap in the
   explanation. A PNG alone supports readings of its encoded pixels.

   | Where | What I can ask for |
   | --- | --- |
   | At the paint | Incident light by route, including direct sun, sky, imposed fill and reflected light. Which opening, obstruction or donor supplied each contribution? |
   | Leaving the paint | Response of the named coat, what it reflected, transmitted or absorbed, and any emission with its history. Identify the receiver and which side was struck. |
   | On the way back | Order of hits, water distance and loss, port, foreground transmission, blockage and light added along the path where supplied. Separate the target’s share from the light returned by an obstruction. |
   | At the camera | Camera and lens version, focus, pupil, gate, gain, shutter interval and linear readings. Give the chief ray, sampled pupil and integrated pixel separate entries with their denominators. |
   | In the print | Linear values before clipping, output transform, clipped channels, bit depth and encoded values where available. Identify resizing and any measured display conditions separately. |

   Keep the dry easel’s flat light, Garden’s local fill and Lighting’s
   relative irradiances in their own conventions. The last study
   assigns 640, 550 and 440 nm to RGB. None supplies calibrated lux
   or measures the light from a visitor’s screen.

5. **Show the comparison I asked for.** Give the values and signed
   differences between target and neighbour within each picture, then
   the change between pictures. Name the band, stage and direction of
   subtraction. Permit a stop difference for positive, comparable linear
   readings. Return the original values and explain an undefined ratio.
   Keep the colour channels even when their differences have opposite
   signs. Leave judgements of visibility and attention to readers.
6. **Preserve the maker’s integration.** Keep point probes, area
   averages and shutter averages distinct. Record the exposure, phase,
   time samples, pupil rule, spatial grid and precision that apply.
   Combine weighted samples in linear light before encoding. For a
   prescribed ripple keep its phase separate from playback time.
   Report the change under finer sampling when the evidence exists.
   Flag a claimed difference that disappears under refinement.

## Let someone challenge the reading

7. **Check the control.** Compare actual inputs, including returned
   glass, paint, water state, illumination, camera, exposure, sampling
   and output treatment. Separate the intervention from its consequences.
   A source switch must leave the other source weights alone. Check
   that contributions at the same stage add to the stated total
   within the recorded precision. Report any unexplained remainder.
   Retain mixed comparisons for judgement and name the change that
   prevents attribution. Ask for the smallest missing control.
8. **Leave an inspectable result.** Return a short answer, a table
   and a machine-readable record. From any cell recover the request,
   version, source row or probe, coordinates, settings, calculation
   and precision. Distinguish saved, recomputed and derived values.
   Name missing, refused and skipped work. Preserve the original inputs
   and report cost separately. A repeated request with the same inputs
   and allowance must reproduce the readings.
9. **Hand it to the AD.** Use the [shared key](../#shared-key) to join
   measurements to the original print, including a crop’s position.
   Give the AD clean pictures for review. Keep the meter report,
   marked details, recommendation and dissent separate. A missing
   picture can leave a valid measurement. A missing measurement can
   leave a valid picture.

## Acceptance with existing work

### The Cathedral

Compare [First paint](../../preproduction/matte/easel/plates/cathedral-A.png)
and [Quieter ring](../../preproduction/matte/easel/plates/quieter.png).
Use the [saved sources](../../preproduction/matte/easel/returns.mjs)
and [dry probe](../../preproduction/matte/easel/trace.mjs). Count from
zero at top left on the 960 × 540 print. Sample at ¼ and ¾ on both
axes with equal weights. The table below gives eight-bit sRGB.

| Pixel | What lies behind clear NEAR | First | Quieter |
| --- | --- | --- | --- |
| (466, 182) | FAR ring | 240 77 56 | 173 109 165 |
| (463, 182) | FAR core | 38 30 79 | 38 30 79 |
| (455, 180) | FAR spark | 177 247 231 | 177 247 231 |

Subtract core from rim **before encoding**. Red falls from 0.856 to
0.401284. Blue changes sign from −0.038 to +0.300436. Swap target and
neighbour. Both signed differences and the change between versions
must reverse sign. Identify the changed fill and the unchanged spark.

At the [gallery edge](../../production/book.md#the-gallery-edge--31-december-2026)
recover full transmission through NEAR at three of the four drawing
samples in pixel (515, 195) in both prints. Leave cast shadow and pupil
readings unavailable. Measuring the whole opening requires a larger patch.

### Following a mark in Garden B

Give the [dry probe](../../preproduction/matte/easel/trace.mjs)
the [first order](../../preproduction/matte/easel/studies.mjs) and
[Longer](../../preproduction/matte/easel/returns.mjs). Start at
drawing point (565, 283). Ask for the same reading two ways.

- **Follow the paint.** The [canopy](../../preproduction/garden/work/near.matte#L42)
  at (8.5, −1.3) mm on NEAR moves to (525, 283) on the drawing.
  Its linear red stays about 0.00561.
- **Hold the point.** At (565, 283) the near coat now passes the
  sand on FAR. Linear red rises to about 0.82994. Both faces kept
  their unit illumination. The change comes from which paint we see.

Keep these two dry orders separate from the overhead study below.

### Garden from above

Read the [saved record](../../preproduction/garden/overhead/plates/readings.json)
with the [probe convention](../../preproduction/garden/overhead/work/study.mjs).
At gate points (−2.62, 0) and (0, 0) mm, `seen` counts pupil samples
with unit green transmission, out of 4,096. At the first point,
`centre.toSand` gives green transmission on the angled illumination
path to the chief ray’s landing. The 76% fill remains.

| Order | Clear at eye | Clear at chalk | Angled path at eye |
| --- | ---: | ---: | ---: |
| shelf · 120 mm | 4,096 | 0 | 1 |
| long · 124 mm | 0 | 4,096 | 1 |
| returned · 124 mm, wider bevel | 0 | 4,096 | 1 |
| ink · 125 mm | 4,096 | 4,096 | 0 |

- Compare **long → ink** for the extra millimetre at fixed bevel.
  The fork uncovers the white point and shades it. Reject **returned**
  as a length-only control. Even matching counts cannot settle what
  happened around the rim.
- Compare **shelf → ink** for two views of that point. Chief-ray
  linear red falls from 0.47 to 0.3572. The latter pupil mean is
  about 0.35524. A [print pixel](../../preproduction/garden/overhead/print.mjs)
  uses 4 × 4 film positions with two pupil rays each.
- Offer only the gate coordinates, `seen`, `count`, `mean` and
  `centre.linear` by order. Withhold `centre.shadow` and
  `centre.toSand` and allow no replay. Keep the sight comparison
  and the red readings. Leave the cause of the change open.

### Pink rock and Reflector

Use Lighting’s [readings](../../preproduction/lighting/plates/readings.csv)
and [source switches](../../preproduction/lighting/work/print.mjs).
Read **one point** on the sand at (−8, 0) mm. The CSV gives values
after source selection. The [power accounts](../../preproduction/lighting/measurement.md#repeating-the-trials)
precede the switches and cover larger surfaces.

- **cut → pink.** Restore only the rose’s return to the sand. Keep the
  panel’s shadow and its appearance to the camera fixed. At 640 nm
  the added incident light is 0.05060401 in the study’s units.
  Linear red rises from 0.26141521 to 0.27930123. The encoded point
  goes from 140 163 168 to 144 164 169. Leave spatial contrast open
  until there is a second mark in both versions.
- **dark → interrupted.** At the same quarter turn the sand loses
  the reflection and goes from 11 2 4 to 0 0 0. Direct light there
  is zero in both. The camera still sees the painted stripe on the
  rose. Substitute **still** (13 2 5) and flag the extra change to
  level water. It cannot isolate the reflected path. The change to
  zero supports subtraction. A finite stop difference is undefined.
- **sun, sky, day.** On the separate card at (0, 35) mm the green
  linear readings 0.29360291 and 0.06245151 sum to 0.35605442 at
  the recorded precision. The encoded readings are 147, 71 and 161.
  With the opening painted shut, **closed** still receives sky light.

### A second reader

Swap crews. Give the second maker the request, named checkout and
records without this conversation. Reverse the offered file order
and rename the review copies. Recover the same readings by identity.
Substitute the [sparse Garden print](../../preproduction/garden/overhead/plates/sparse.png)
for the fine one. Flag the changed sampling and keep the independent
gate probes. Ask the AD what a reader could still judge with only
the pictures.
