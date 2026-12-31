# The dry drawing easel

Two parallel ledges hold the undersides, faces towards the maker.
Each right-hand stop touches the underside where it meets the bevel
on the centre line. A straight fence keeps the long edges parallel,
and each centre line sits on the same rule. Count right as positive X,
up as positive Y and towards the maker as positive Z. A 10 mm step
block separates the underside seats. FAR sits on the lower seat at
Z0. NEAR sits on the upper one at Z10. Clamp both before comparing.

## Try the returns by hand

The fixed stops are 53.85 and 203.85 mm right of the rule's zero.
Subtract the returned local knee from each stop to locate its blank.
The [first order](home.ticket) gives 108/2 − 0.15 = 53.85 and
408/2 − 0.15 = 203.85 mm. Both centres read zero along X.
The [recut](recut.ticket) gives 116/2 − 0.15 = 57.85 mm. NEAR
therefore shifts 4 mm left, taking all its marks along. FAR stays put.

Every point on the far blank, clear margin included, lies at or below
its top at Z2. Every point on the near blank lies at or above its
underside at Z10. Both broad faces include the rule's zero in these
two settings. The 8 mm separation is attained there. This argument
uses the whole thickness, including the clear interval between strokes.
It covers nominal stationary glass. Fixtures and tolerances remain open.

Use 100 × 58 and 400 × 232 mm centred windows on the two fronts.
For the [tight order](refused.ticket) FAR has half-spans 200.5 and
116.5 mm. Its window corners at (±200, ±116) clear the straight
edges by half a millimetre. The nearest corner arc has centre
(197.5, 113.5) in the positive quadrant. Even the original radius
of 3 falls short of √(2.5² + 2.5²). The cut passes inspection but
the drawing runs off the glass. Keep the clear margin in the test.

## Return a pair

Import `hang` and `tickets` from [the easel](easel.mjs). Pass
`hang(tickets.home, nearText, farText)` the two editable [Matte
sources](../../matte/language.md). Change only the order to
`tickets.recut` or `tickets.refused`. The third stops at registration.
The order texts travel with the module for offline use.

* `delivery` is the [shop reading](../../machine-shop/language.md).
  Its blanks carry the written dimensions. Placement uses binary64 mm.
* `near` and `far` each retain their local `origin`, `sample(x,y)` and
  `read(x,y,out)`. For a mark on the rule subtract the sheet's
  `centreX` and `centreY` once to obtain face coordinates. Compare
  the same local mark on both cuts.
* `stop` and the three centre readings on each sheet describe the
  clamped return. `gapMm` is the vertical separation of the bounding
  planes. A zero or negative gap stops registration.

No adjuster is fitted to these seats. A different bearing needs its
own reason and order. The registrations end before the drawing is
scaled or stacked.

From the checkout root run

```sh
deno test preproduction/sets/easel/easel_test.mjs
```

The [checks](easel_test.mjs) take the same dot through a recut and
back. Change just the near bevel to 0.25 mm and the dot moves right
by 0.10 mm. The test allows 10⁻¹² mm for that subtraction. Extra stock,
a pose correction, the wrong face and contact at the step all stop.
