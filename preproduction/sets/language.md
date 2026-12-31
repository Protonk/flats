# Set 1

A file gives one wheel and the train it drives on one blocking board.
The board supplies a physical registration for each guide. A wheel
reading is enough to put everything back. The inspection measures what
happened at the seat.

## First order

Save the [original](trials/shelf.set) or type it into the
[blocking book](plates/bench.html).

```text
SET 1
BOARD shelf
ORDER lip LENGTH 120mm WIDTH 24mm BEVEL 3/20mm
RESERVE 1/20mm

WHEEL dip PITCH 1/720turn
DRIVE lip.hinge FROM dip
ADVANCE dip 1
LOCK
```

One wheel revolution gives half a degree of tilt. Try two revolutions.
Put `ADVANCE dip -1` before `LOCK` to come back one. Try a width of
12 mm and inspect the order again. Read the refusal on the cut before
changing the hinge.

## Reading the construction

One instruction per line. Use whitespace between words. Blank lines
and text from `#` to the end of a line are ignored. Names begin
with a lower-case ASCII letter and may continue with lower-case letters,
digits, hyphens or underscores. Keywords are upper-case. Use integers
or fractions with a positive integer denominator. Write the unit next
to the number. For example `3/20mm` is exactly 0.15 mm in the order.

1. Begin with `SET 1` and `BOARD rings` or `BOARD shelf`. Give the
   instructions for that board below.
2. Declare one `WHEEL name PITCH amount`. The pitch is the positive
   travel for one turn at unit gain. The wheel starts at zero.
3. Optionally couple another shaft with `GEAR name FROM shaft RATIO p/q`.
   The driving shaft must already exist. Give each a new name. Use a
   nonzero signed ratio. A minus sign reverses the sense. Idlers and
   compound trains can share a driver.
4. Give each guide exactly one instruction. Use `DRIVE guide FROM shaft`,
   append `RATIO p/q` to change the gain, or `PARK guide` to leave
   it at registration. Every shaft must drive something.
5. Give one or more `ADVANCE wheel turns` instructions. Use the name
   of the input wheel. Sign and whole turns matter. Finish with
   `LOCK`. No instructions can follow.

[The reader](work/train.mjs) adds the advances and multiplies the
ratios using reduced fractions of arbitrary-size integers. Each guide
travels the pitch times the total turns times its signed gain. All
parts resolve from the same zero. There is no stepwise accumulation of
floating-point rotations or history of old placements. The gauges
use floating point after this calculation. Locking asks for the final
placement only. It says nothing about a continuous path of assembly.

For instance, these two lines can replace the single outward drive
in [rings.set](trials/rings.set) without changing its travel.

```text
GEAR idler FROM retreat RATIO -3/2
DRIVE card.outward FROM idler RATIO -2/13
```

### Rings

After the board declaration give `HOLD right WITHIN 1/4px`, or choose
another nonnegative radial tolerance on the 720 × 480 gate. Both limits
must stay on the gate. Zero asks for exact agreement in the numerical
reading. The fitter needs an open interval to select a gear.

Use a pitch in `mm`. Home is [the original lighting study](../lighting/#1--shadow).
Keep the same wet window, paintings and incoming light. The board
asks that the two ring centres exchange full light and shadow across
the two test exposures.

| Guide | Registration and positive sense | Working range |
| --- | --- | --- |
| `card.depth` | Carry the lower painting down from a depth of 900 mm | 0 to 60 mm |
| `card.outward` | On that carriage follow the line through the ring centres toward the brass dot | −25 to 25 mm |
| `shutter.along` | Carry the upper sheet up its incline to the right | −60 to 60 mm |

The outward bearing is a feature of the painting. The two dots on the
card define it even if we remove the camera. The gate supplies a test.

### Shelf

After the board declaration give `ORDER lip LENGTH Lmm WIDTH Wmm BEVEL Bmm`
with positive full dimensions and bevel leg, followed by `RESERVE Gmm`.
This nonnegative allowance is in addition to the job's 0.5 mm minimum.
Stock, thickness, bevel angle and the bed come from the [shop
trial](../machine-shop/work/trial.mjs).

The pitch is in `turn`. Drive `lip.hinge` about the line through the
right underside knee parallel to the short axis. Positive tilt lowers
the right end relative to the centre. The gauge covers 0° through 45°
and requires the whole projected piece to fit over a conservative flat
region of the bed. The [new order](trials/returned.set) changes the
part. Its hinge registration still comes from the original trial.
If the written fractions disagree with the shop's numerical decision,
`cut-review` stops the order before placement. [The boundary
checks](measurement.md#glass-behind-the-paint) keep both readings.

## Fit an order

Run these from `preproduction/sets` with Deno. The first command
returns a fraction and the two neighbours certifying its denominator.
The second prints a complete proposal to standard output.

```sh
deno run set.mjs between 2/9 1/4
deno run -R=trials set.mjs fit trials/depth.set
```

`between` takes an open interval in the unit interval. The fitter uses
the same calculation twice. First fit the card to the gate. Then fit
the shutter to the bundles for that proposed card. Both reductions are
relative to the depth travel. The proposal preserves the input wheel,
pitch, depth gain and net turns. It writes a fresh train of direct drives.
The source file is untouched. See [how the intervals are measured](measurement.md).

The fitter proposes positive reductions below unity. Authored ratios
also admit reversal and multiplication. No proposal at zero depth, for
an empty interval or for a failed second fit. Failure of this particular
sequence leaves other gear combinations open.

## Inspect and print

```sh
deno run -R=trials set.mjs inspect trials/rings.set
deno run -R=trials set.mjs ticket trials/returned.set
deno run -R=trials -W=proof set.mjs print trials/spoiled.set proof
```

Use a fresh directory name for a print. The last command intentionally
prints a failed setting and returns 1. Keep the order, inspection JSON,
plan and elevation, and numbered ticket together. The optical job adds
two PNGs and, when a fit exists, a proposed order and bracket diagram.
A [ticket](plates/shelf/ticket.txt) asks the shop for an inspection in
its [local language](../machine-shop/language.md). Sets sends the text
through the shop reader at every inspection. Find the stock return under
`shop.delivery` on Shelf or `glass.delivery` on Rings. A refusal names the
numbered line. A passed shelf hangs by the returned knee. Neither board can
issue RELEASE. The JSON and SVG are records of this run. Rebuild from the
order to make another run.

Keep the setting with the ticket. [Spoiled](trials/spoiled.set) and
[corrected](trials/rings.set) ask for identical stock. In a private
print `order.set` is what we inspected and `proposed.set` is a suggestion.
In the checked-in book the orders live in [trials](trials/), and these
proposals share [one copy](trials/rings.set). Substituting the proposal
for the original would lose the failed exposure.

A passing inspection or successful fit returns 0. A valid trial that
misses a demand, a refused cut, an unsupported inspection or a failed
fit returns 1. A bad instruction, invalid travel, wrong command or file
error returns 2. The text bench works on a private copy. **Save .set**
downloads the text. Reopening a preset loads the original.

[The blocking book](README.md) · [Working rules](AGENTS.md)
