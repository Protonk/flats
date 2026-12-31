# The traveller · two loose studies

Can a point hanging from the ceiling of the Cathedral move down while
the distant edge stays up? Could a similar rig carry a wall out towards
open water in A Precipice? Try the same bench motion with different
stock. These exercises exaggerate the turn to make its order visible.
The glass dimensions are trials. See the [drawings](../../seats.md)
for the viewpoints used in the two scenes.

## Work it by hand

Take the centre of the fixed blank projected onto its underside as zero.
Sight along that face to its returned knee. Positive travel follows this
line. In this section positive height points out through the top.
Register the moving knee at zero. A jig holds this bearing externally.
At zero dip both undersides face down.

Let (x,z) be any point relative to that knee and d the screw travel.
A quarter turn towards positive height takes (x,z) to (−z,x).
Carry the pin along the fixed guide and turn about the carried pin.
This gives (d−z,x). Mount the screw on a rotating cradle instead and
the same point lands at (−z,d+x). Subtract to get (d,−d), even at
the pin. Squaring and adding the first pair relative to the pin
recovers x²+z².

The handle starts at zero. One positive turn advances the screw 6 mm
from the projected centre towards the fixed knee. Ask the dropping end to pass
a fifth turn and stop short of a third to keep the top facing partly
up at the first bound and avoid the steeper return at the second.
These are trial limits. A half turn exceeds the range and
one third lands on the stop. Try one quarter between one fifth and one third.
Every positive fraction with denominator at most three reaches the
upper stop or exceeds it. Two handle turns would invert the face.

## Hang the two studies

![A fixed guide drops both parts lower than the rotating guide](sections.svg)

The fixed blank is navy. Green shows the screw staying horizontal as
the hinge turns. Peach shows the screw turning with the hinge. The
latter drives straight into the fixed glass in both sections. Read
the numbers at the free ends as depth below the fixed underside.

[The shared fixture](carrier.mjs) follows the returned centre projected
onto the underside and the knee in that order. The guide extends in
both directions by the distance between the two marks. [Arch](arch.ticket)
and [wall](wall.ticket) supply the names. Both tickets stop at inspection.
The shop reader reconstructs the dimensions and bearings on each run.

Flush registration spoils even the green version. In the centre
section the knee is one bevel width short of the end. After tipping,
the side projects above the pin by that width. Place a packing gauge
as thick as the fixed blank between its underside and the guide before
turning the wheel. This gives the whole guide a physical bearing and
costs the same thickness in reach below the fixed sheet. Subtract
packing from both heights in the hand calculation.

| Section at one turn | Flush overlap | Packing | Remaining vertical gap | Free end below underside |
| --- | ---: | ---: | ---: | ---: |
| Cathedral | 0.15 mm | 3 mm | 2.85 mm | 74.85 mm |
| Precipice | 0.20 mm | 4 mm | 3.80 mm | 111.80 mm |

For the vault the extreme left point starts 72 − 0.15 mm left of the
pin. Add 3 mm to its drop. A second bevel of 0.25 mm on a fresh
replacement brings that reach back to 74.75 mm and reduces the gap
to 2.75 mm. The same pin setting loses a tenth at both ends.

These are nominal Y = 0 sections through all the glass in that plane.
No claim of clearance across the width or through the sweep. Fixtures,
registration error, water allowance, picture and light remain open.
Only the locked quarter-turn indices are drawn. The signed wheel count
keeps whole revolutions even when the orientation repeats. The ratio
stops apply at one handle turn. Other readings exercise the mechanism
outside that brief. Fractions stay exact until the section uses binary
millimetres. The tests compare the gaps to nine decimal places.

## Repeat

From the checkout root with `A_PULSO` pointing to a built [a-pulso](../../../sources/mathematics.md#a-pulso) tree, run

```sh
study=$(pwd)/preproduction/sets/carrier/Carrier.lean
(cd "$A_PULSO" && lake env lean "$study")
deno run --allow-write=preproduction/sets/carrier/sections.svg preproduction/sets/carrier/print.mjs
deno test preproduction/sets/carrier/carrier_test.mjs
```

[Carrier.lean](Carrier.lean) checks the displacement, distance identity
and denominator bound. The tests compare both fresh returns, swap the
drive order, rehang the recut, rewind, reject a broken guide and compare
the plate byte for byte.
