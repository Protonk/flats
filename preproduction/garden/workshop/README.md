# A good cut costs an eye

| The shelf | The replacement |
| --- | --- |
| [![The painted prop leaves a little apricot eye on the sand](plates/shelf.png)](plates/shelf.png) | [![The same prop covers the eye and releases a stroke of chalk](plates/returned.png)](plates/returned.png) |

Look at the bend in the sand at the tip of the fork. Both prints use
the same paintings. The sand hasn't moved. Both pieces of glass passed
inspection, and the same hinge holds the same water gap.

**Workshop 01 · Garden.** We borrowed the problem of the
[pinched path](../seats/01.md) for a small piece of scenery. Here
we look straight down through the wet window at the shop's shelf.
This overhead seat lets us see a displacement of two millimetres.
The low view in the drawing is still to be built.

## Set the two paintings down separately

| [Underside of LIP](work/lip.matte) over black | [Top of BED](work/sand.matte) under bare glass |
| --- | --- |
| ![Dark fork with small copper beads](plates/lip.png) | ![The apricot eye and both white strokes in the clear](plates/bare.png) |

The eye and the short chalk stroke next to it belong to the sand. The
other white stroke further right stays in both pictures. The upper
coat is on the underside. For this optical trial the same coat reads
from either direction and clear PURE glass transmits unchanged. Bare
glass still excludes water. Each painting uses the centre and axes of
the actual face. [Matte](../../matte/language.md#registering-a-real-face)
checks that its whole window fits inside the bevel.

## Ask for another blank

| Order | Tip or face | Where the centre ray meets the underside, local X | What came back |
| --- | --- | ---: | --- |
| [120 × 12](../../sets/trials/rejected.set) | 0.6 mm tip radius | — | [N020 refused](../../sets/plates/rejected/inspection.json), 1 mm required |
| 120 × 16 | Cut passes | — | The 18 mm high painting won't fit |
| [120 × 24](../../sets/trials/shelf.set) | 0.15 mm bevel | −0.002 mm | [Eye](plates/shelf.png) |
| [124 × 24](work/long.set) | 0.15 mm bevel | 1.998 mm | [Chalk](plates/long.png) |
| [124 × 24](../../sets/trials/returned.set) | 0.25 mm bevel | 1.898 mm | [Chalk](plates/returned.png) |

The [middle print](plates/long.png) separates the effects. The length
alone already cost us the eye. Increasing the bevel leg gives back
one tenth of a millimetre. Widening the original to 28 mm instead
leaves the painting in place. A smaller check print on that wider
glass matched the original byte for byte. No picture was inferred
from the rejected cut.

![Plan of both paint windows and two enlarged sections of the chief rays](plates/lines.svg)

The [hand calculation](section.md) follows one ray back to the
hinge. The right underside knee of the returned blank registers
at the fixed pin. It stays 0.55 mm above the bed top with 0.05 mm
in reserve on this job. The [section gauge](../../sets/setting.md#hinge-setting)
covers this lock. Its reading does not establish a flow rate.
One turn of the dip wheel means half a degree in every print.

## Another millimetre

[![The apricot eye just appears beside the fork, under its shadow. The chalk remains visible.](plates/ink.png)](plates/ink.png)

**Ink Luna's return.** An ambiguity in our first instructions sent
the second maker straight to a new order. They added one millimetre
to [the middle print](work/long.set), keeping the 0.15 mm bevel.
We kept [their order](work/ink.set). A different half millimetre
of paint now crosses each ray.

All 4,096 samples at each of the two gate points get through. Look
at the left edge of the apricot ring, still caught by the fork.
The angled light can no longer reach the white point directly.
Only the broad fill remains there. The red reading on its chief ray
falls from 0.47 on the first shelf to 0.3572. We recovered sight of
the point and lost light on it. The water gap still holds.

## Put the eye to the glass

Read two points on the horizontal centre line of the gate, X−2.62 mm
and X0. The first chief ray finds the white point inside the apricot.
The second finds the chalk. With the original shelf, all 4,096 sampled
pupil rays at the first point get past the fork and none at the second.
The replacement reverses those counts. Both chief-ray landings still
receive the angled light in both settings. The fork has blocked the
view. Read the directions separately in the [record](plates/readings.json).
A pupil fraction is a measurement at one gate point. We haven't asked
a viewer what they noticed.

- **Eye.** [Photography's 32 mm ideal lens and flat port](../../photography/window.md),
  f/10, 36 mm wide gate cropped to 16:9. Wet face at Z16 mm,
  focus on sand at Z1 mm. The close focus is a bench assumption.
  Use the same uniform 4/3 index throughout.
- **Light.** Dim proof under a broad fill. Give the sand 76% uniform
  illumination and 24% through the upper paint from a single direction
  travelling (+0.55, −0.25) mm per millimetre down. Take the upper
  paint under unit illumination. Sum its reflection with its transmission
  times the lit sand response in each Matte band. Multiply by 0.47
  before sRGB encoding. These are local lighting allowances. We have
  left out sky occlusion, glass glare, interreflection, absorption in
  water and the path from the sun in air.
- **Print.** At 960 × 540, share 32 fixed pupil points over 4 × 4
  film samples per pixel. The [first print with eight points](plates/sparse.png)
  shows rough steps at the copper beads and the outer tips. More
  samples soften the steps. The short reach and soft tips remain.
  The proof makes no claim about what light will do in a moving sea.

## Another maker

From this directory, reprint the comparison to check it. Leave off
`--check` and change `-R` to `-W` to replace the checked prints.

```sh
deno test work
deno run -R=plates drawing.mjs --check
deno run -R=plates print.mjs --check
```

**First recover the middle print unchanged.** Leave [the 124 mm
order](work/long.set) alone. Choose a fresh directory. Both comparisons
below must exit zero. The private record calls the single job
`trial`. In the full book the same job is called `long`.

```sh
deno run -R=work -W=proof print.mjs --trial work/long.set proof
cmp proof/trial.png plates/long.png
deno eval 'import assert from "node:assert/strict"; const cuts = dir => JSON.parse(Deno.readTextFileSync(dir + "/readings.json")).cuts; assert.deepEqual(cuts("proof").trial, cuts("plates").long)'
```

**Then make one change.** Copy the original to `work/revision.set`,
alter one dimension and print to another new directory with
`--trial work/revision.set revision`. The changed picture can differ
from the middle print. Read the new ticket, return, hinge, light and
eye measurements. A failed cut, unsupported placement or painting
too large for the glass stops before printing. Keep the failed order.
Bring both versions back to [the book](../../../production/book.md#current-call).
