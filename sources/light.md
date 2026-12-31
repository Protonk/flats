# Light that travels, light that stays

## Through the opening

First suppose a clear part of the support matches the water perfectly at every wavelength, with no extra loss. This is an artistic choice. The water still has to go around the sheet. With a different index, [Fresnel reflection and Snell refraction](https://www.pbr-book.org/4ed/Reflection_Models/Specular_Reflection_and_Transmission) come together. For parallel faces in the same water on either side the transmitted beam emerges parallel, displaced by an amount that depends on thickness. At grazing angles the reflection could give away the outline. A [thin dielectric approximation](https://pbr-book.org/4ed/Reflection_Models/Dielectric_BSDF) can retain multiple internal reflections while neglecting offset. Give any support absorption a specified path length or measured sheet transmission. The painting has zero relief under every choice.

For a direct beam, [transmittance](https://www.pbr-book.org/4ed/Volume_Scattering/Transmittance) at wavelength $\lambda$ is

$$
T_\lambda=\exp\left[-\int (a_\lambda+b_\lambda)\,ds\right].
$$

Here $a$ is absorption and $b$ scattering out of the beam, both per unit length. [Compare the spectra of water](https://www.oceanopticsbook.info/view/optical-constituents-of-the-ocean/water). Long red paths through clear water are expensive. [Light scattered into a view](https://www.pbr-book.org/4ed/Light_Transport_II_Volume_Rendering/The_Equation_of_Transfer) is a separate addition. State any approximation to that addition. A blue wash applied to the finished picture could grant blue equally to an empty gap and a black wall right in front of us.

Record the path from the surface to the paint and the path from there to the eye separately. With constant properties, equal total length and elastic reflection, moving length from one leg to the other leaves the product of the two transmissions unchanged at a given wavelength. Hold angles and illumination fixed for this comparison. Wavelength conversion breaks that symmetry. A blue photon can travel a long way, excite an orange mark close to the eye and leave only a short trip for the orange light. For the same colony near the surface but far from the camera, much more of that orange may be absorbed on the return.

## What a coral can do

[Smith et al., 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC5524488/) describe photoconvertible red fluorescent proteins in symbiotic corals. Blue excitation can produce orange-red emission that penetrates the tissue. In [Bollati et al., 2022, figures 1–3](https://pmc.ncbi.nlm.nih.gov/articles/PMC9342951/) compare the light at the surface of *Montastraea cavernosa* with readings close to its skeleton. In the most converted sample the orange-red fluorescent photon signal was about 5% of incident blue at the surface and 1% near the skeleton. Those local readings include transport. They are unsuitable as universal paint yields.

[Scattering by pigments](https://pmc.ncbi.nlm.nih.gov/articles/PMC4880895/) and [skeletal scattering](https://pmc.ncbi.nlm.nih.gov/articles/PMC5413914/) also change the opportunities for absorption and escape. A bright local measurement needn't imply creation of energy. Our flat equivalent could redistribute some incident light in direction or across a small area within a painted outline. Record the redistribution and its losses. Keep the shape of the solid unchanged.

## Two accounts for the painters

Measure energy per painted patch over a fluid step. Divide the arriving light by wavelength among reflection, transmission and absorption. Include diffuse scattering in the outgoing shares. From the absorbed share, allocate energy once among prompt emission, a store and irreversible losses.

- **[Fluorescence](https://goldbook.iupac.org/terms/view/F02453)** responds within the exposure in our approximation. Give each exciting band an emission spectrum and [photon yield](https://goldbook.iupac.org/terms/view/Q04991). For ordinary one-photon downconversion from 450 to 600 nm, even a photon yield of one returns only $450/600$ of the absorbed energy as light. Put the remainder in losses. Use a deterministic sum over bands.
- **[Phosphorescence](https://goldbook.iupac.org/terms/view/P04569)** has a specific transition mechanism. We can invent a persistent paint with a finite store without claiming the chemistry of a coral. [Long afterglows in phosphors](https://pmc.ncbi.nlm.nih.gov/articles/PMC6642144/) are a precedent for the timescale. Propose a limited painted area and capacity per area for neon blue, yellow, green, orange, red and purple. Choose excitation and emission spectra individually. Purple may need more than one emission band. Short-wave output needs an appropriate energy source.

For each store, opening energy plus charge equals closing energy plus delayed light plus storage losses. Limit charge by available absorption and space left. Account for saturation, initialize empty or preserve a recorded prehistory, and advance decay on fluid time. In darkness the integral of all future releases can be at most what was stored at blackout. Let both emissions travel through the water again and illuminate their neighbors. Charge them to the emitting patch only once.
