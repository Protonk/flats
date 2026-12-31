# Which motion reaches the eye?

## A clear day with the camera underwater

Under [the commission](../workshop/commission.md#what-moves) we solve for
the water and its free surface. Air supplies constant external pressure,
zero wind stress and a fixed refractive index at each wavelength. Sun and
sky are steady. The normal to the interface changes as the water moves.
No atmospheric flow field is required.

Think first of a narrow band of sunlight on two steps of a stair. Change the slope of the sea above it. Neighboring rays turn through different angles at the air–water boundary, crowd onto one step and leave the other in shade. The bright band may travel across a stationary edge. The edge itself need never shift a pixel.

[Hieronymi and Macke’s open-ocean measurements, 2010](https://doi.org/10.2971/jeos.2010.10019s) give a physical precedent. Compare [Hieronymi and Macke, 2012](https://os.copernicus.org/articles/8/455/2012/os-8-455-2012.html). Their two-dimensional simulation deliberately favors focusing. Short waves strongly affect the shallow flashes and longer waves can focus much deeper. Treat their peaks as an upper-limit study. We can use deterministic quadrature over the solar disc here.

On the way **back**, the direct path from a mark to the camera can lie entirely underwater. In ordinary geometrical optics with fixed material properties and no motion-dependent terms, a spectacular vortex in the middle of that path is invisible. The surface could still appear in a reflection. Inspect the actual path before adding any distortion.

[The three production waters](../preproduction/ocean-science/) are uniform.
Changing the fill between exposures can change refraction at the port.
Within an exposure there is no salt or temperature gradient to transport.
The gradient and acoustic examples below describe departures from that model.

- **Refraction** changes direction at an interface or along a gradient in refractive index. [The Ocean Optics Web Book](https://www.oceanopticsbook.info/view/optical-constituents-of-the-ocean/water) gives the dependence on wavelength and water properties. A transported salt gradient could bend a sight line. Give it a source, mixing, diffusion and realistic strength, then estimate the displacement in pixels. A passive scalar assumes negligible feedback on the flow. Stratification with appreciable buoyancy needs that feedback. [Xu et al., 2012](https://dspace.mit.edu/entities/publication/768a6009-9686-4797-9328-e350679dafca) show why fluctuations in the medium deserve their own account.
- **Rarefaction** in a sound wave is a local reduction of density and pressure. [Smits, §11.4](https://courses.washington.edu/me431/handouts/Smits_text_part1.pdf#page=233) relates acoustic speed to compressibility. Constant-density incompressible flow allows pressure differences, accelerating currents and a moving boundary. It has no acoustic compression cycle. To claim a visible acoustic effect we would need compressible dynamics or a justified acoustic perturbation, a density-to-index relation and a signal that survives exposure. A pressure map alone supplies none of that.
- **A shaft** requires light scattered toward the eye or another specified source along the path. Keep it invisible in versions 0 and 1. In uniform water, looking at nothing, extinction alone cannot supply blue radiance. Try a distant matte and an explicitly prescribed distant radiance separately. If the only result in empty blue is stillness, keep that result.

## Making Garden smaller

[MIT’s water-wave notes, equations 1.6 and 1.24–25](https://web.mit.edu/fluids-modules/waves/www/material/chap-3.pdf) give a comparison for small waves on still water of constant depth $h$. With wavenumber $k$, angular frequency $\omega$, surface tension $\sigma$ and density $\rho$,

$$
\omega^2 = (gk + \sigma k^3/\rho)\tanh(kh).
$$

The horizontal and vertical velocity profiles involve $\cosh k(z+h)$ and $\sinh k(z+h)$ respectively, with $z=0$ at rest level. The vertical component vanishes at the bed. Short waves can have very little orbital motion at the depth of a colony and still send it a moving pattern of light.

Shrink *all* lengths to a quarter. In the gravity-dominated limit at fixed gravity, [Froude similarity](https://www.usbr.gov/tsc/techreferences/hydraulics_lab/pubs/HL/HL-2009-05.pdf#page=33) gives half the velocity and half the crossing time. The driver period must halve too. At unchanged optical coefficients the direct transmittance becomes the fourth root of its former value. With the same water, the Reynolds number $UL/\nu$ falls to an eighth and the Weber number $\rho U^2 L/\sigma$ to a sixteenth. Viscous and capillary effects gain ground. If we shrink only the optical paths to save the apricots, write down both scales.

## A choice of oceans

[Wavefront tracking by Jeschke and Wojtan](https://visualcomputing.ist.ac.at/publications/2015/WWAvWPI/) offers a way to carry many interfering surface waves. Test dispersion and travel time against the flat-bed example. A surface description alone cannot tell us how much flow separated behind an inclined plate.

For the expensive comparison, favor incompressible flow resolved through depth with an evolving free surface. Impose zero normal flux on both faces of each stationary sheet. Compare free slip and viscous no-slip conditions before interpreting a wake. [Azevedo, Batty and Oliveira, 2016](https://uwspace.uwaterloo.ca/items/339d8054-56bf-4ed3-8b6c-b44997ee82f3) cut grid cells along thin solids so that fluid either side stays separate while narrow gaps stay open. This costs more than marking whole cells solid. A rounded outline in the plane does not specify a bevel through the thickness.

Put a driven wheel beyond the view. A difference between two nearby frequencies can produce a slow envelope. Check that envelope against reflections from the far wall and beats with the display clock. Try a reflecting tank and a long absorbing strip. [Perić and Abdel-Maksoud, 2018](https://tore.tuhh.de/entities/publication/3fdc3a93-92b3-4e15-93e0-c6e752617fa7) treat the reflection caused by the strip itself. Vary its length and damping. Track incident and returning amplitudes, mean level, volume, boundary flux, drive work and losses. A periodic box will send outgoing waves back into the picture.
