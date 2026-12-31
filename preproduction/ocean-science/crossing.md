# Experiment I · Photograph a wave

Can a ripple only a tenth of a millimetre high pick out two unrelated
marks at once? Put the marks on one card, separated by a little comb.
Give them a window of sunlight through a second painting.

**[Open the experiment](plates/crossing.html)** from the checkout or
download that single file and open it offline. Press **Play**. Watch
where the bright lines go at the tips of the two marks. Switch to
**60 cm**, then **2 m**. Look at the dark ring at the right end of
the chalk.

| Flat water | 20 mm between crests |
| --- | --- |
| ![A band of steady light across the chalk, the comb and the apricot.](plates/flat.png) | ![A row of soft bright lines runs through all three.](plates/short.png) |
| **600 mm** | **2,000 mm** |
| ![A slightly narrower pool of light, brightest in the middle.](plates/medium.png) | ![Almost the same print as the still control.](plates/long.png) |

**One seat, one fill, 1/125 s.** In each moving trial the wave starts
with a crest above the middle tooth. The short wave puts a conspicuous
set of bars across the scale. The other two mostly move the edges of
the lit patch. The long one is hard to pick out in this print. Advance
a quarter turn on the bench and watch the light catch one ring and
leave the other. At 90° on the 2 m wave, the right ring's centre gets
0.934 units of direct green light and the left gets zero. At 270°
the left ring gets the light.

The water here is a **prescribed surface**. We can test the trip from
a slope to a photograph. Whether the machinery can make that slope,
and whether a sheet of glass can disturb it enough to see, are open
[experiments](PLAN.md).

## One ray to keep an eye on

![Three ray sections. Under the 20 mm crest the highlighted ray crosses the centre. Under the other two it stays to the right.](plates/section.svg)

A [calculated section](work/section.mjs) at the opening instant, using
only the centre of the sun and 550 nm light. Each panel covers the same
20 mm. We have widened it **40 times** relative to depth to see the
crossings. The dashes are clear glass. The card is at 900 mm.

Follow the orange ray from 5 mm right of centre. In the first section
it lands 2.17 mm to the left. Its neighbours cross too. Several parts
of the surface feed the same strip of paint. In the next two sections
the ray lands 4.62 and 4.89 mm to the right. The waves have the same
maximum slope. What changes is how quickly the slope turns from one
ray to the next.

## How much light moved?

Read the direct green light on the paint before adding any fill or
touching the display. One unit falls on a horizontal surface in air.
Take the low and high over the middle 160 mm of the card, excluding
the shadow edges. Average the central millimetre separately.

| Printed exposure | Low | High | Mean | Centre | Chalk RGB | Apricot RGB |
| --- | ---: | ---: | ---: | ---: | --- | --- |
| Flat | 0.929 | 0.929 | 0.929 | 0.929 | 151 174 179 | 153 111 71 |
| 20 mm | 0.288 | 2.036 | 0.929 | 1.935 | 206 237 242 | 209 153 99 |
| 600 mm | 0.972 | 1.004 | 0.994 | 1.004 | 156 180 185 | 158 115 74 |
| 2,000 mm | 0.949 | 0.950 | 0.950 | 0.950 | 152 176 181 | 154 112 72 |

The short wave puts **2.19 times** the flat-water light on the
brightest half millimetre. Across eight full wavelengths the mean is
within 0.000001 of the flat reading. The chalk and apricot readings
come from the camera at the two swatch centres. They include the
fixed fill and the return journey. The mark positions stay put.

| Point sun, opening instant | Full sun, opening instant |
| --- | --- |
| ![Narrow pairs of sharp edges, clipping to white on the chalk.](plates/point.png) | ![The pairs have merged and the brightest spots have softened.](plates/instant.png) |

Give the short wave a point sun and the direct green peak rises to
4.507. We lose detail in the clipped white lines. Spread the same power
over the disc and it falls to 2.091. Opening the shutter for 8 ms
takes it to 2.036. **The size of the sun cost us much more contrast
here than the shutter did.** Keep the disc. The point reading depends
strongly on bin size near a fold.

## Take it apart

1. Play the short wave and tick **Send flat water to the light**.
   Phase continues. The picture freezes at the flat control. Clear
   the box and the picture picks up the present phase.
2. Choose **Painted shut**. Direct light disappears. Turn off the
   steady fill and the frame goes black. **Bare glass** restores
   sunlight outside the slot, including some that misses the card.
3. Reset, step once and come back to zero. The [tests](work/seat_test.mjs)
   repeat three unequal advances after an unrelated take. They also
   replay just the sampled heights and slopes, without the launch
   state or a date. Every bin and every pixel agrees.

The [bench](work/crossing.mjs) advances one ninety-sixth of a turn per
picture. This is slow observation. The three waves have different
physical periods. Display speed says nothing about their relative
speeds. Every exposure starts at the indicated phase and uses a copy.
Only the laboratory operates the shutter.

## Construction

- **Water.** One metre deep. Use [Garden's clean solution](measurement.md)
  at 27.3 °C and 35 g/kg for both light paths and the
  [linear dispersion relation](../../sources/water.md#making-garden-smaller).
  The amplitudes are 0.1, 3 and 10 mm. The periods are 86.42, 619.67
  and 1,133.88 ms. The [launch](work/launch.mjs) keeps a cosine and
  sine of phase. Advance by rotating through $ω Δt$. Evaluate height
  $η=A\cos(kx-φ)$ and slope $-Ak\sin(kx-φ)$ with $k=2π/λ$.
  The wave travels right at constant amplitude. We deliberately leave
  out the earlier [decay trial](README.md#a-short-wave).
- **Set.** All elevations start at still water, positive up. In metres
  the [upper paint](trials/shutter.matte) sits at $z=-0.1+x\tan(10°)$.
  Its 200 mm clear strip measures 196.96 mm in horizontal projection.
  The [480 × 320 mm card](trials/receiver.matte) lies at $z=-0.9$.
  We use [Matte 1](../matte/language.md) on both faces. Glass passes
  light unchanged. The optical section repeats along the crest. Only
  the receiving paint varies in that direction. As in
  [Hieronymi and Macke's 2012 study](https://os.copernicus.org/articles/8/455/2012/),
  a section favours focusing. The bars say little about the lace a
  real sea might throw on sand.
- **Sun.** Centre it overhead. Give a uniform disc the
  [NASA apparent diameter at 1 AU, p. 2](https://radiojove.gsfc.nasa.gov/education/educationalcd/Posters%26Fliers/FactSheets/SunFactSheet.pdf#page=2)
  of 1,919 arcseconds. Project its chords into this section. For
  $j=1,…,N$ use $θ=jπ/(N+1)$, angle $β$ equal to the angular radius
  times $\cos θ$, and weight $2\sin^2 θ/(N+1)$. This small-angle
  approximation drops transverse travel and limb darkening.
- **Descent.** At 640, 550 and 440 nm [refract](work/sun.mjs) from
  air of index one using [Snell and unpolarized Fresnel reflection,
  PBRT §§9.3.4–5](https://pbr-book.org/4ed/Reflection_Models/Specular_Reflection_and_Transmission).
  For each incident strip use its width projected back onto a level
  plane, $Δx+\tan(β)Δη$. Split at a paint edge by bisection on the
  linear bundle. Attenuate both legs through water using midpoint
  estimates. Spread the surviving power by overlap, keeping the
  [balance](balance.md) through crossings. Average the light over
  shutter midpoints before encoding. These gentle surfaces have no
  self-shadow or overturning.
- **Seat.** Look straight down from a wet face at 465 mm depth.
  Use [photography's window](../photography/window.md) and 36 × 24 mm
  gate at 32 mm. Trace the chief ray at 550 nm for all three return
  paths. Omit focus blur, window reflection, camera shadow and lens
  falloff. At each of 720 × 480 pixels, average paint reflectance
  times return transmission over four subpixels. Interpolate light at
  the pixel centre. The [camera](work/seat.mjs) adds a constant 0.08
  of neutral fill **at the card**, outside the sunlight balance. That
  shortcut keeps the ends of both marks visible in shadow. Use gain
  0.46 throughout, clamp and encode to eight-bit sRGB. The three
  samples stand in for display channels.

## Repeat the exposure

The [printed readings](plates/readings.csv) give one row per wavelength.
From incident through arrived, entries are integrated power per metre
of crest with unit horizontal incident irradiance in each band. Feed
520 mm of surface to the 480 mm card so the calculation includes
misses. Reversed power tags arrivals whose endpoints exchanged order.
It is already in the balance. The residual uses unrounded inputs.
The last columns give irradiance, linear camera readings after gain
and encoded channel values at the two mark centres.

| Division | Bench | Print |
| --- | ---: | ---: |
| Surface intervals | 1,560 | 5,200 |
| Solar directions | 11 | 65 |
| Instants in 8 ms | 4 | 8 |
| Card bins | 960 | 960 |

In the short-wave exposure the bench puts the peak at 2.050 and
the print at 2.036. [Refine](refine.mjs) one print setting at a time.
Doubling the surface intervals gives 2.036. Raising solar directions
to 129 gives 2.036. Doubling the shutter samples gives 2.033. Halving
bin width gives 2.040, measuring a narrower patch. Those are checks
of this one measurement. The peak at a point source is less stable.

From the root with Deno, then with `A_PULSO` set to a built checkout
as in [the earlier proof](measurement.md#repeat-the-measurements).

```sh
sh preproduction/ocean-science/print.sh --check
deno run preproduction/ocean-science/refine.mjs
deno test preproduction/ocean-science/work
proof="$PWD/preproduction/ocean-science/work/Crossing.lean"
(cd "$A_PULSO" && lake env lean "$proof")
```

For this run we used Lean 4.33.1 in a built a-pulso checkout at
`f3168d3`. Its imported `APulso.lean`, `APulso/`, toolchain and
manifest matched the [pin](../../sources/mathematics.md#a-pulso).
The extra Lake roots are separate Water examples. No Waterworks
implementation enters this trial.

[Ocean science](README.md) · [Plan](PLAN.md) · [The coupled comparison](../../experiments/attribution.md)
