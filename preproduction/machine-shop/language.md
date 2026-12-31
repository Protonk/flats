# A ticket for two pieces of glass

The [reader](reader.mjs) inspects local solids on paper. Start with
[the two worked orders](trials/). Run these from the repository root.

```sh
deno run -R preproduction/machine-shop/ticket.mjs preproduction/machine-shop/trials/shelf.txt
deno run -R preproduction/machine-shop/ticket.mjs --shop preproduction/machine-shop/trials/panel.txt
```

The first order ends at inspection. The second includes a shop signature.
Reading it without `--shop` refuses N070. The shop operator reviews the
return before authorizing that line. The switch selects a role in the
exercise. It provides no authentication or authority over real equipment.
The CLI writes a JSON return, exits 1 on refusal and 2 on usage or file errors.

## Order two loose blanks

```text
JOB SHELF
UNITS MM
STOCK PURE
N010 RECT BED X160 Y80 R8 T2
N020 ELLIPSE LIP X120 Y24 T2
N030 BEVEL BED W0.15 A45
N040 BEVEL LIP W0.15 A45
N050 INSPECT
```

Each blank has its own origin at the center of the stock. X and Y span the face. Read them as full dimensions in millimetres. T measures thickness along Z. BED has corners of radius 8 mm. W measures the inset on the broad face. At 45 degrees the bevel takes 0.15 mm from each adjoining surface.

Write the three headers once, then one operation per line in increasing
N order (one to nine digits). Use uppercase names starting with a letter,
then letters, digits, hyphens or underscores, up to 40 characters overall.
Dimensions are positive integers, decimals with digits on both sides of
the point or p/q fractions. Give each number at most 64 characters and
the whole request at most 65,536. Only registration accepts zero or
negative coordinates. The position of every field matters.

* `DISC COIN D48 T2` takes the full diameter.
* `RECT BED X160 Y80 R8 T2` takes an outline radius fitting both spans.
* `ELLIPSE LIP X120 Y24 T2` puts its longer axis along X. The minimum
  radius is Y²/(2X).
* `BEVEL LIP W0.15 A45` eases both exposed rims once. The radius must
  be at least T/2 in this trial and 2W must be strictly less than T.
  Those two checks also put the inset strictly inside the bend limit.
* `INSPECT` closes the cuts. Only the shop can follow with `RELEASE`.

Here INSPECT and RELEASE concern loose blanks. Their arrangement on
the set belongs to the [clearance exercise](measurement.md). A passing
cut gives no assurance of a gap, a view or a fit in the tank.

## Bury a side

The [panel](trials/panel.txt) uses exactly two RECTs. Give the first
a square right end with `JOIN+X` and the second a square left end with
`JOIN-X`. Keep R on the two outer corners of each. Both ends must be
buried. Match Y, R and T, then proceed in this order.

1. `REGISTER EAST TO WEST X40 Y0 Z0` puts the second centre in the first
   part's frame. X must equal half the sum of the lengths. A shift along
   Y or Z, a gap or an overlap fails the full-side gauge.
2. `FUSE WEST EAST AS PANEL` buries the two matching ends. The local
   union is a rounded rectangle with the combined length. Each
   horizontal section after finishing is an inward offset of that same
   convex outline. This construction leaves no interior opening.
3. `BEVEL PANEL W0.15 A45` eases just the exposed rims.
   [Compare the lost stroke](inspection/bridge.svg) if the two ends are eased first.

Unsupported cuts, general rotations, extra joints, world placement and
paint have no operations here.

## Read the return

`readTicket(text)` returns a job, status, units, stock, parts indexed by
ID and an optional joint. Use `readTicket(text, {shop:true})` at the
release bench. Part coordinates are local. Read `features.centre` and
the lower positive-X face/bevel junction `features.knee` where exposed.
`faces.top` and `faces.underside` give Z and a normal inset from the
original outline. The mating side of each member is marked `untrimmed`.
Joint coordinates use the fixed member's frame. Read `contactArea`
before finishing and `paintArea` for one finished broad face in mm².

The written dimensions stay in `exact` and the translation in
`exactOffset`. Numbers elsewhere are binary approximations without a
manufacturing tolerance. For each decision compare rational arithmetic
with the numerical gauge. A disagreement or numerically invisible bevel
holds the work for `cut-review`. A failed radius gives `cut-rejected`.
Catch the error's `line` and `code` with its message. Correct the
order and read again from the beginning. No partial return escapes.

The numbered lines come from [LinuxCNC](https://linuxcnc.org/docs/stable/html/gcode/overview.html). The idea of naming the feature we want the machinist to make comes from [STEP-NC](https://www.steptools.com/stds/stepnc/faq/faq_01.html).
