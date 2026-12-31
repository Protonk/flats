# Ocean science

## Experiment I · Photograph a wave

[![Light through a painted slot falls in stripes across two fixed marks and the scale between them.](plates/short.png)](crossing.md)

**[Open the moving experiment](plates/crossing.html)** from the
checkout, or download that file alone and open it offline. Press
**Play**. Change the distance between crests from 20 mm to 2 m.
Watch the little dark rings at opposite ends of the marks.

[Light through a slot](crossing.md) follows a prescribed surface
through two painted sheets to one fixed underwater camera. Compare
the six prints, trace the ray that crosses the centre and
[account for the light](balance.md). The [plan for Experiments I–V](PLAN.md)
keeps the work on the fills and the first tank together.

## Three waters

What can we change in the picture by filling the tank once, before the
camera rolls?

Ocean science chooses the solution. We owe the people moving the water
a density, a viscosity and a surface tension. We owe photography a
refractive index and an account of which light travels the whole way.
We owe the painters a way to try a mark at a known distance before they
spend a week on it.

**[Open the three waters bench](plates/bench.html)** from the checkout, or download
just that file and open it offline. Leave the labels hidden for a first
look. Try the ten-metre path. Which pair belongs together? Reveal the
readings and swap the two legs. Check what survives each trip, then both.
The six arrangements repeat in a fixed order.

### An apricot table

![One card under three fills, at 2.5 and 10 metres. On the longer path the table goes from apricot to green.](plates/card.svg)

**Plate 1 · The marks stay put.** Each number is the percentage of
direct power left at one wavelength after both journeys, before we
account for the pigment. Count the blue, green and red samples in that
order. For the two rows we lengthened the return alone. Everything
you see here, including the distant blue, is on one flat test card.

At 2.5 m, eight of the twelve inks print exactly alike in fresh and
clean salt water. The other four change by one step in one channel
on an eight-bit display. On the ten-metre path look at the chalk dots
in the reef trial. We lose blue there. We also lose the distinction
between the apricot rim of the table and much of the green behind it.
Only about 4% of the 640 nm light survives in any of the three fills.

The reef trial adds colored dissolved organic matter. Try 0.080 m⁻¹
instead of 0.050 at 440 nm, then try zero. The order of the blue and
green readings [changes between them](measurement.md#how-far-to-green).
Choosing the length of the path alone cannot do that.

The [card](work/card.mjs) assigns each ink three linear reflectances.
Give each band unit incident power, multiply by its direct transmission
on both legs and by the reflectance. Display 640, 550 and 440 nm as
red, green and blue with the sRGB transfer function and rounding.
This deliberate shortcut gives up the spectral response of a camera.
There is no focus, reframing, moving light, bounce or light scattered
into the view. The [meter](measurement.md) isolates the water loss.

### The first fills

| Seat | Water temperature | Place to start looking |
| --- | ---: | --- |
| [Garden](../garden/) | 27.3 °C | The warm surface of a deep lagoon at Heron Reef |
| [The Cathedral](../cathedral/) | 0 °C | Open water near Rothera, Antarctic Peninsula |
| [A Precipice](../precipice/) | 12.5 °C | Ten metres down in northern Monterey Bay |

Start all three at **[35 g of sea salts per kg of solution](measurement.md#one-kilogram)**, at one
atmosphere for the material properties. Hold the temperature uniform.
Use clean seawater as the common starting point. Keep a freshwater control
and a second saltwater trial based on measured dissolved absorption for Garden.
The amount of that absorption in the pictures is open.

These are choices for a production. The places lend us temperatures.
They have different tides, mixtures and ways of letting the light in.
We have taken liberties even with the [air above the water](../../workshop/commission.md#what-moves).

### A short wave

![After three seconds Garden retains 58.9 percent of the initial amplitude, The Cathedral 33.4 and A Precipice 46.8.](plates/ripples.svg)

**Plate 2 · Three seconds after the push.** Each strip is ten centimetres
wide. Begin with the same five crests, 0.1 mm above the mean. The
[profiles](work/ripples.mjs) exaggerate the vertical scale 80 times.
Use the time slider below the cards to compare the three waters. This
second calculation is independent of the first.

In the [wave calculation](measurement.md#a-crest-and-a-sight-line), a
20 mm ripple goes almost as fast in Garden as in The Cathedral. Left
alone it takes twice as long to lose half its height in Garden. Watch
the last fine lines of light after a push. Whether the difference
survives the trip to the paint and the exposure is still a question.

Run `deno run preproduction/ocean-science/measure.mjs` from the root
for the three fills, the view through the port and a count of the
light reaching the camera. [Change the path lengths](measurement.md#repeat-the-measurements)
without moving the drawings.

## Where the numbers came from

**Garden.** At Heron Reef in the Great Barrier Reef, a float in the deep
lagoon sampled 0.6 m below the surface. [The observational heat budget,
§2, paragraph 9](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1002/jgrd.50270)
reports an average of 27.3 °C in February and 21.5 °C in June. Borrow
February. Keep the height of our table and the length of the light path
independent of the depth of the thermometer.

**The Cathedral.** The [British Antarctic Survey at Rothera Point,
PDF p. 59](https://www.bas.ac.uk/wp-content/uploads/2024/11/Initial-Environmental-Evaluation-for-AIMP-2024-2025-and-2025-2026-projects-appendices-1.pdf#page=59)
describes water from −1.8 °C in winter to +0.5 °C in summer and great
variation in ice cover. Choose 0 °C inside that range, at the cold end of
the [MIT property tables](https://web.mit.edu/seawater/). Salt water at
this concentration is still liquid there. Seawater typically freezes
[near −1.9 °C](https://oceanservice.noaa.gov/facts/oceanfreeze.html).
The [freezing point](https://www.teos-10.org/gsw/html/gsw_t_freezing_poly.html)
depends on salinity, pressure and dissolved air. Leave the sea open.
An ice ceiling would change both the incoming light and the free surface
that divides it between the two landings.

**A Precipice.** On 7 July 2010 a [dye experiment on the northern shelf
of Monterey Bay](https://doi.org/10.1175/JPO-D-12-0229.1) placed a source
10 m below the surface. Interpolating the S2 mooring temperatures to the
source gave 12.4–12.75 °C during the release window sampled downstream.
Pick 12.5 °C from that interval. This takes one reading from a stratified
place and fills the whole set with it. We give up the layers, the dye and
any refraction between layers. The face can still be as long as we like.

## Printing

The [experiment](work/crossing.mjs) and [three waters bench](work/bench.mjs)
use the same calculations as their prints. From the root with Deno
(checked with 2.9.10), print both benches and all plates, check without
writing or run the tests. See the separate Lean checks for
[path transmission](measurement.md#repeat-the-measurements) and
[direct power](crossing.md#repeat-the-exposure).

```sh
sh preproduction/ocean-science/print.sh
sh preproduction/ocean-science/print.sh --check
deno test preproduction/ocean-science/work
```

[Ocean science plan](PLAN.md) · [Three seats](../) · [Commission](../../workshop/commission.md#what-fills-the-set)
