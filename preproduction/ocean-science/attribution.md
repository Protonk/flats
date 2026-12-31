# Did the water do it?

[Experiment I](crossing.md) tested the optical part with prescribed waves,
a switch to flat water and an opaque paint control. The paddle comparison
below awaits a [tank](PLAN.md#experiment-ii--release-a-wave).
[Production has deferred that work](../../production/PLAN.md#deferred-work).

Hold [the atmosphere](../../production/brief.md#what-moves)
fixed across every run, including pressure, refractive index and sky
illumination. The moving water supplies the changing surface normals.

Under a fixed sun put one inclined sheet above a second one carrying a pale mark. Leave a clear interval between two opaque strokes on the upper sheet. Put the camera underwater, looking at the mark past a fixed dark edge. Let a paddle outside the frame make a single measured stroke. Use fixed exposure and fixed sample locations. Leave out glow and visible beams. Keep the paddle out of the light paths too.

Begin with a vertical section. Out of the page it assumes a uniform span. It can test flow over and under a plate and focusing in one direction. It cannot predict sideways escape around a disc or the two-dimensional lace of caustics on sand. Keep all work and power per unit span in this comparison.

## Three readings of one crossing

1. **At the water**, record driver work, surface height and slope above the sheet, and flux through and around the solid. A traveling crest is a useful timing reference. Its speed needn't equal the speed of the light patch.
2. **On the lower sheet**, identify the incident surface intervals feeding a small fixed patch. Record directions, areas, spectral power, which strokes blocked the light and how much passed. Check both sides of the brightest line. Include the light that missed.
3. **At the seat**, keep the identity and coordinates of the mark hit, the linear light reaching the eye, the encoded pixel and the presented image. Read the patch beside its shadow. A moving center of brightness alone says little about whether an edge moved.

## Private copies

For an invited experiment, park the original with its partial frame,
boundary history, drive phase, material stores and pending inputs. Start
[two independent copies](../../sources/mathematics.md#where-the-browser-takes-over)
at the same tick. Record the shape, position and drive of the paddle,
when it enters and leaves, and the forces and work throughout, with units.
Removing the paddle leaves a wake. To resume the original, discard both
copies and restore the parked state.

## Change one cause

Use the same starting state, tick, grid, exposure and sampling positions in each pair. A deliberately substituted input tests a dependency. It may describe an impossible ocean.

| Intervention | Prediction or warning |
| --- | --- |
| Keep presenting the same complete instant while frame time advances | No movement. If pixels change, inspect history buffers, time uniforms, noise, exposure, canvas conversion and the display. |
| Run water, send a fixed flat surface and uniform medium to optics | Direct light stays put. A surviving ripple has found another route into the image. |
| Play the saved surfaces through the light calculation with the solver stopped | The crossing should return in step with the slopes. A failure suggests omitted state or a second clock. |
| Replace the basin by a deeper flat floor in optics alone, replaying the same water and initial light stores | No change in light at the paint or at the seat. A difference exposes a [direct contribution from the tank](../civil-engineering/). |
| Fill the clear interval with opaque paint | Its contribution disappears behind the paint. Hydraulic readings stay the same. |
| Keep the paint, let water pass through the support in a diagnostic copy | The optical reading at identical water state should agree. Let the two waters evolve. A difference now can come through flow. |
| Remove the driver from rest, then reverse the stroke in a separate run | Rest stays at rest. Follow the changed wave through both later readings. Reversing a drive needn't reverse a dissipative history. |
| Reuse identical light at the paint and change only the return absorption | At fixed index and geometry the same point stays under the same pixel. Measure the loss along that path. |
| Change the uniform refractive index at the window | Retrace the rays. Even two perfectly uniform fills can give different framing through a flat port. |

For a [change of water](README.md), first play the
same surface history through each optical calculation. Then drive each
fill from rest with the same prescribed paddle motion and measure its work
again. The second comparison lets changes in the flow reach the image.

Once storage is allowed, distinguish freezing the **whole instant** from holding the water still while charged paint fades. Repeat from two histories ending at identical illumination. Empty the stores in both copies. The difference attributed to afterglow should vanish.

## Look for other explanations

Take a few matched times through independent, densely sampled paths to the real planes. Check integrated power and the position and width of the bright patch. Vary one thing at a time.

- **Resolution.** Refine space, then time, then surface and solar samples. Move the sampling grid half a cell under fixed geometry. A line that follows the grid is suspect.
- **Arithmetic.** Compare 32-bit GPU arithmetic to the same update in 64-bit arithmetic on the CPU. Record changes of operation order. Account separately for storage rounding and filtering. Compare one step before comparing long histories.
- **Model.** With numerical error estimated, compare a reduced column to a depth-resolved section, then the section to a finite sheet. Check connectivity, pressure on each face, return waves and the light received. A finer wrong boundary stays wrong.

Keep the revision, input state, physical and optical scales, driver history, numerical choices and display conditions with any claim. Before comparing full flows, check one impulse and one isolated coast against [the corresponding Lean identities](../../sources/mathematics.md).

Direct observation comes first. Ask someone where their eye went and what they thought moved before showing a difference image. Preserve an unpersuasive picture if the readings explain why. If a detail takes time to notice, record when it first stood out.
