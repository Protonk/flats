# Two journeys through the same water

First change the properties of the liquid. Then keep the paths fixed
and count what comes back by the direct route.

## One kilogram

Use the relative proportions of [Reference-Composition seawater, TEOS-10
table D.3, p. 144](https://teos-10.org/pubs/gsw/pdf/TEOS-10_Manual.pdf#page=154).
Choose 965 g of water and 35 g of dissolved material. Apply column $W_j$
to those 35 g. That gives about 19.262 g chloride, 10.731 g sodium,
2.700 g sulfate, 1.278 g magnesium and 1.030 g of the remaining solutes.
Those are shares of the dissolved mass at the reference convention
(25 °C and 101325 Pa). Use the bulk properties below at each temperature.
We do not follow individual ions, chemical equilibria or gases.

Keep the salinity scale on a field record. [Practical Salinity 35
corresponds to Reference Salinity 35.16504 g/kg](https://www.teos-10.org/pubs/gsw/pdf/SR_from_SP.pdf).
Our working 35 g/kg is a round mass choice. The reef trial adds an
optical coefficient. It supplies no measurement of organic mass.

## A crest and a sight line

| At 35 g/kg | Density, kg/m³ | Kinematic viscosity, mm²/s | Surface tension, mN/m | Index at 546.1 nm | Horizontal field |
| --- | ---: | ---: | ---: | ---: | ---: |
| Garden | 1022.9 | 0.893 | 72.72 | 1.34011 | 42.918° |
| The Cathedral | 1028.0 | 1.854 | 76.65 | 1.34241 | 42.841° |
| A Precipice | 1026.5 | 1.283 | 74.90 | 1.34163 | 42.867° |

The [material calculation](work/fills.mjs) interpolates linearly in °C
between rows of the [MIT seawater tables, printed pp. 3, 8 and 21](https://web.mit.edu/seawater/2017_MIT_Seawater_Property_Tables_r2b_2023c.pdf).
Surface tension at 35 g/kg is halfway between the 30 and 40 columns.
Allow for rounding and coarse temperature spacing, especially for
viscosity. The code returns kg/m³, m²/s and N/m.

Try a small traveling wave in deep water, 20 mm from crest to crest.
Write $k=2π/0.020$ in inverse metres. With density $ρ$, surface tension
$σ$, kinematic viscosity $ν$ and gravity 9.81 m/s², use the
[linear phase speed](../../sources/water.md#making-garden-smaller)
$\sqrt{9.81/k+σ k/ρ}$ and the
[weak viscous decay of amplitude](https://cns.gatech.edu/~predrag/courses/PHYS-4421-04/lautrup/7.7/waves.pdf#page=28)
$\exp(-2ν k^2 t)$. Lautrup's equation 22-78 gives the corresponding
loss per distance traveled by the group. Half the amplitude survives
at $t=\log(2)/(2ν k^2)$. Assume a clean surface with no bed, glass,
driver, surface film or spreading. The estimate says nothing about a
paddle keeping a wave alive or how much of it will register as a flash.

| 20 mm wave | Phase speed | Time to half amplitude |
| --- | ---: | ---: |
| Garden | 0.231 m/s | 3.93 s |
| The Cathedral | 0.234 m/s | 1.89 s |
| A Precipice | 0.233 m/s | 2.74 s |

Give [photography's flat port](../photography/window.md#through-the-window)
the index from [Quan and Fry, equation 3](https://wm.umg.edu.pl/sites/default/files/zalaczniki/refr-sal-temper.pdf#page=3).
We enter the nominal mass fraction in parts per thousand, an approximate
identification with the paper's salinity scale. The atmospheric fit gives
open ranges of 0–30 °C, 0–35‰ and 400–700 nm. We evaluate the endpoints
as boundary estimates. Their table 1 starts at 1 °C. We check the fit
against that and 20 °C, approximating 34.998‰ by 35. We make no subzero
extrapolation. The angular field uses the gate and focal length of the
[original stills](../photography/), which keep their original 4/3.

## Counting direct light

Use three narrow samples and follow a ray from surface to paint, then
from paint to the wet face of the window. Measure water only. Hold ray
geometry and the water absorption spectrum fixed. The three temperatures
do **not** generate three tints. Omit pressure changes with depth,
temperature corrections to the optical losses, surface reflection and
light scattered into the path.

| Wavelength | Pure water absorption $a$ | Fresh molecular scattering $b$ | Trial sea scattering $1.3b$ |
| --- | ---: | ---: | ---: |
| 440 nm | 0.00635 | 0.0039 | 0.00507 |
| 550 nm | 0.0565 | 0.0015 | 0.00195 |
| 640 nm | 0.3108 | 0.00076 | 0.000988 |

All in m⁻¹. Read absorption from [Pope and Fry, table 3](https://indico.nikhef.nl/event/5120/contributions/20059/attachments/7839/10911/PopeFry_AppOpt_1997.pdf#page=9).
Take **only** the scattering column from [Morel and Prieur, table 1 and
text below](https://www.ldeo.columbia.edu/~ajit/Papers/Morel%26Prieur1977LO.pdf#page=5).
Their roughly 30% increase in molecular scattering is a first approximation
for clean seawater. [Zhang, Hu and He](https://pubmed.ncbi.nlm.nih.gov/19333338/)
find a more complicated salinity dependence. [Pegau, Gray and Zaneveld](https://pubmed.ncbi.nlm.nih.gov/18259448/)
found little salinity effect on visible absorption after index correction.
Their 15–30 °C measurements give us no cold-water calibration.

The third fill keeps the salts. It adds absorption by colored dissolved
organic matter (CDOM). [Russell and colleagues](https://www.mdpi.com/2072-4292/11/15/1757)
examined 172 stations on shallow Pacific reefs. Use their equation 1
at our three samples, with wavelength in nm,

$$
a_g(λ)=A\exp[0.0135(440-λ)].
$$

The spectral slope 0.0135 nm⁻¹ and $A=0.05$ m⁻¹ are separate medians
reported with figure 9 and in the discussion of CDOM. Combining them
makes a trial spectrum. No claim that a single bottle matched both.
Exclude particulate absorption, plankton, sediment and suspended scatterers.
For this comparison the dissolved material contributes absorption alone.

## How far to green?

At one wavelength set $c=a+b+a_g$, choosing the scattering for the
fill just once. In uniform water the [direct fraction](../../sources/light.md#through-the-opening)
is $T(c,d)=\exp(-cd)$. Because the exponent is nonpositive for
nonnegative loss and distance, $0<T≤1$. Multiply for two legs of
lengths $x,y$ and the exponents add to $-c(x+y)$. Exchanging those
distances preserves the reading for a unit elastic reflector. This
fails in general for blue excitation followed by orange emission.

For clean seawater take $B=0.01142$ and $G=0.05845$ m⁻¹, the 440 and
550 nm extinction coefficients. The added losses are $A$ and $qA$
respectively, with $q=\exp(-0.0135×110)$. On any positive total path,
green has greater transmission exactly when

$$
G+qA < B+A \quad\Longleftrightarrow\quad A > (G-B)/(1-q).
$$

The exponential preserves order, multiplying by negative distance
reverses it and $1-q$ is positive. Taking $0.226≤q≤0.227$ puts the
crossing between 0.060 and 0.061 m⁻¹. Our calculation gives about
**0.0608 m⁻¹**. A longer path makes both marks darker. It can never
flip their order in this test. At the Pacific median the blue sample
still has a small lead. At 0.08 the green leads. The apparent color of
a painted patch also depends on the source, the paint and the camera.
A black opening stays black without a source along the sight line.

## Repeat the measurements

From the repository root with Deno. Give the [meter](measure.mjs) two
distances in metres and optionally $A$ in m⁻¹. Its default is 0.9 m
to the paint and 1.6 m back. Only the third fill changes when $A$
changes. The range 0–0.1 brackets the crossing for this study.
Invalid trials exit with status 2.

```sh
deno run preproduction/ocean-science/measure.mjs
deno run preproduction/ocean-science/measure.mjs 1.6 0.9
deno run preproduction/ocean-science/measure.mjs 0.9 1.6 0.08
deno test preproduction/ocean-science/work
```

[Path.lean](work/Path.lean) checks the product, bound and threshold
over real numbers. The bracket on $q$ is a hypothesis. The
[numerical tests](work/water_test.mjs) check it, sample both sides of
the crossing and change the split on a ten-metre path. Measurements,
the wave approximation, floating point and display remain outside
the proof. A sufficiently long numerical path can round to zero.

With `A_PULSO` set to a built [a-pulso checkout](../../sources/mathematics.md#a-pulso)
on Lean 4.33.1, check from the flats root.

```sh
proof="$PWD/preproduction/ocean-science/work/Path.lean"
(cd "$A_PULSO" && lake env lean "$proof")
```

[Ocean science](README.md)
