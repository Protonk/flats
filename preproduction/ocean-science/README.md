# Three waters

What can we change in the picture by filling the tank once, before the
camera rolls?

Ocean science chooses the solution. We owe the people moving the water
a density, a viscosity and a surface tension. We owe photography a
refractive index and an account of which light travels the whole way.
We owe the painters a way to try a mark at a known distance before they
spend a week on it.

## The first fills

| Seat | Water temperature | Place to start looking |
| --- | ---: | --- |
| [Garden](../garden/) | 27.3 °C | The warm surface of a deep lagoon at Heron Reef |
| [The Cathedral](../cathedral/) | 0 °C | Open water near Rothera, Antarctic Peninsula |
| [A Precipice](../precipice/) | 12.5 °C | Ten metres down in northern Monterey Bay |

Start all three at **35 g of sea salts per kg of solution**, at one
atmosphere for the material properties. Hold the temperature uniform.
Use clean seawater as the common starting point. Keep a freshwater control
and a second saltwater trial with measured dissolved absorption for Garden.
The amount of that absorption in the pictures is open.

These are choices for a production. The places lend us temperatures.
They have different tides, mixtures and ways of letting the light in.
We have taken liberties even with the [air above the water](../../workshop/commission.md#what-moves).

## A short wave

In the [first calculation](measurement.md#a-crest-and-a-sight-line), a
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
this concentration is still liquid there. Its [freezing point](https://www.teos-10.org/gsw/html/gsw_t_freezing_poly.html)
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

[Three seats](../) · [Commission](../../workshop/commission.md#what-fills-the-set)
