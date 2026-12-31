# Positioning the glass

Keep the small brass dot at the right of the picture where it is.
Move the painting away from the camera. Can sunlight still pick out
one dot and leave the other in the dark?

**[Open the placement test](plates/bench.html)** from the checkout or
download that one file and open it offline. The first setting fails.
Watch the left end of the apricot in the first exposure. Press
**Try the proposed gears**, then **Back to my order**.

## One wheel

| One gear · 90° | Same set · 270° |
| --- | --- |
| ![Light still reaches the left ring when the right one is lit.](plates/spoiled/quarter.png) | ![Half a turn of the wave later the left ring is lit.](plates/spoiled/three-quarter.png) |
| **Two gears · 90°** | **Same set · 270°** |
| ![The ring in the chalk at right is alone in the light.](plates/rings/quarter.png) | ![The little ring at left gets its turn.](plates/rings/three-quarter.png) |

We have [Lighting's two rings](../lighting/#1--shadow), its fixed
sun and its prescribed wave. The two angles are readings of the
water in the laboratory. Set the wheel **between exposures** and
lock it before each exposure.

The [order for the lower pair](trials/rings.set) reads

```text
SET 1
BOARD rings
HOLD right WITHIN 1/4px

WHEEL retreat PITCH 8mm
DRIVE card.depth FROM retreat
DRIVE card.outward FROM retreat RATIO 3/13
DRIVE shutter.along FROM retreat RATIO 1/4
ADVANCE retreat 3
LOCK
```

Three turns give us 24 mm of recession. One follower sends the
painting 72/13 mm along the line of the two rings. The other sends the
upper sheet 6 mm along its incline. We can take the apparatus apart
and get back here with those instructions.

![The plan shows the two marks in relation to the slot. In elevation the eye sits between the sheets.](plates/rings/inspection.svg)

**Figure 1.** The [shop ticket](plates/rings/ticket.txt) is identical
in all four trials below. The grey bars are paint on a continuous
blank. The rust lines in elevation project the two sight lines onto
the drawing. They have no part in the photographs.

| Order | Right ring · px | Left ring · px | Green at 90° · left / right | Green at 270° · left / right |
| --- | ---: | ---: | ---: | ---: |
| [Home](trials/home.set) | 0 | 0 | 0 / 0.934 | 0.935 / 0 |
| [Depth alone](trials/depth.set) | −10.497 | −10.497 | 0 / 0.933 | 0.934 / 0 |
| [One gear](trials/spoiled.set) | +0.106 | −21.035 | 0.588 / 0.914 | 0.933 / 0 |
| [Both gears](trials/rings.set) | +0.106 | −21.035 | 0 / 0.933 | 0.933 / 0 |

Compare [home](plates/home/quarter.png) and [depth alone](plates/depth/quarter.png).
The minus sign means inwards on the gate. The first gear holds
the brass dot to a quarter pixel. **We gave up 21 pixels on the other
side.** The second gear recovers the exchange of light. We still have
to decide whether we can spare those pixels.

### Why those gears?

![Two intervals. Three thirteenths fits between two ninths and one quarter. One quarter fits between zero and one third.](plates/rings/gears.svg)

**Figure 2.** Read each row in millimetres per millimetre of depth travel.
The green bar is what the measurement permits. The ends of the rule
are the last two rejected neighbours in [Brocot's calculation](setting.md).
Add their numerators, add their denominators. The rust tick is the
first fraction that fits. The second row uses the first gear.

Give **Depth alone** to the [fitter](language.md#fit-an-order).
It writes the lower order above. Inspection always tests the order
as written. You get to see the consequences before adopting a change.

## Hang it by the bevel

[The shop](../machine-shop/) tried turning a shelf about its centre.
At half a degree that left 0.47775 mm below the lip. This batch
calls for half a millimetre. We allowed a further 0.05 mm in the
[hinge order](trials/shelf.set).

![The elliptical blank, the shelf on the bed and an enlarged view of the hinge at the end of the underside.](plates/shelf/inspection.svg)

**Figure 3.** Put a virtual hinge at the junction of the underside
and the lower right bevel. The nearest point is the registration.
Turn the wheel. The centre must rise as we tilt the blank. No hole,
pin or metalwork enters the water.

1. **[First cut](plates/rejected/inspection.svg).** The 120 × 12 mm
   ellipse turns too tightly at its tips. There is no placement to
   inspect. The shop can tell us the minimum width for this length
   before we try another cut.
2. **[On the hinge](plates/shelf/inspection.json).** A 24 mm width
   passes. The lip centre ends up 3.07225 mm above the bed centre.
   The water gap is 0.55000 mm.
3. **[New blank](plates/returned/inspection.svg).** Try a 124 mm
   length and a 0.25 mm bevel. Keep the hinge and turns. The centre
   moves about 1.900 mm left and 0.017 mm up. The gap holds. Any
   painting registered to the centre moves with it. See
   [the painted return](../garden/overhead/) and the mark we lost.

The knee gives the actual minimum within the [shop's assumptions](setting.md#hinge-setting).
We can only give a conservative lower bound on the water between
the two large sheets in Figure 1. Neither result measures flow.

## Which screw travels with the hinge?

[One carrier, two pairs of glass](carrier/) borrows the vault from The
Cathedral and the shoulder from A Precipice. Put a pivot on a guide.
With the screw fixed, the new setting leaves water in the middle section.
Let the screw turn with the hinge and we drive straight into the glass.
Keep both sections. Neither trial establishes clearance across the width.

## At the matte table

The [two fixed stops](easel/) hold a pair of parallel blanks for
[Matte](../matte/easel/). Try the longer near plate. The painted
point travels left with the rest of the face. The opening at the
right grows even when the painter brings the point back.

## Working here

[Set 1 language and tools](language.md) · [Measurements](measurement.md) ·
[Plan for Sets](PLAN.md) · [Notes on a production loop](../../Notes%20on%20a%20production%20loop.md)

The Set 1 boards, carrier and easel use trial dimensions. See the
[framing decisions](../../production/book.md#current-work) before
choosing dimensions for a scene.
