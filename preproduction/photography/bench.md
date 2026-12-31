# A camera for the shallows

How much of Garden will fit through the window of a waterproof camera?

## A camera we could buy at the beach

Fujifilm's [QuickSnap Waterproof specifications](https://www.fujifilm.com/us/en/consumer/films/quicksnap-waterproof/specification)
and the [QuickSnap Marine bulletin, page 2](https://asset.fujifilm.com/www/sg/files/2020-06/e56b1ed738a960d15c52ea3473a6b3e9/quicksnap_marine.pdf#page=2)
give us an unusually spare set of controls.

| Reading | Manufacturer's specification |
| --- | --- |
| Film | ISO 800, 135, 27 exposures |
| Lens | Fixed focus, 32 mm, f/10 |
| Shutter | 1/125 s |
| Submerged subject distance | 1–3 m in clear water and bright daylight |

The last line measures distance **to the subject**. It tells us neither
where the lens is focused nor how far the reef lies below the surface.
We can put a painted branch much closer and see what becomes of it.
Our first use of this camera is for the size of its pupil. Film response
and the duration of a flash of light are separate questions.

## A lens we can describe

[Kazumi Koike, *Photographic lens*, Fuji Photo Film, US 7,031,080 B2](https://patents.google.com/patent/US7031080B2/en),
18 April 2006. Follow Example 2 from [figure 5](https://patentimages.storage.googleapis.com/30/d9/d0/fa230de79b3f4b/US7031080.pdf#page=6)
to [tables 3 and 4, columns 5–6](https://patentimages.storage.googleapis.com/30/d9/d0/fa230de79b3f4b/US7031080.pdf#page=14).
The stop sits between two elements. Both rear faces are aspherical. Even
the film has a radius. Figures 6 and 7 give aberration plots for this design.

The [editable prescription](work/koike-2.json) records the published
32 mm, **f/5.6** example with a 34.8° half angle. We have no evidence that
this is the lens inside the QuickSnap. Closing it to f/10 would be our choice.

Read the rows from the subject toward the film. Each spacing follows its
surface. We use millimetres, fill the air gaps with index 1 and use
`null` for the infinite stop radius. The stop keeps its own row without
renumbering the four faces. The patent defines the sag just above
Example 1's tables. With height $h$ and curvature $c = 1/R$, it is

$$
z(h) = \frac{ch^2}{1 + \sqrt{1-(1+K)c^2h^2}}
+ A h^4 + B h^6 + C h^8 + D h^{10}.
$$

The last spacing from surface 4 is 25.4 mm. We preserve the film row's
signed $-149.33$ and $-0.54$ separately, without interpreting the latter
as an extra air gap. The d-line index and Abbe number constrain dispersion.
They leave the full spectral curve undetermined. The tables also leave
clear diameters and housing geometry unspecified.

As a transcription check, [a parallel ray through the four faces](work/camera_test.mjs)
gives an effective focal length of 31.989 mm in the small-angle limit.
That agrees with the nominal 32 mm. This check is insensitive to the
aspherical corrections and says nothing about sharpness near the corners.

## A window in front of the lens

In [Nikon's account of the W Nikkor 35 mm f/2.5](https://imaging.nikon.com/imaging/information/story/0008/),
look at figure 1 and the discussion of the thick parallel plate. The
surprise is the color at the edge of the frame. The housing can contribute
some of the character we might have credited to the lens.

In [Menna et al., 2016, §2.2, figures 2–4](https://www.mdpi.com/1424-8220/16/1/48),
follow the outer ray into the water. A flat port narrows the view.
The angle beyond the window and the point where the ray leaves it both
matter to a branch almost touching the camera. This window belongs to the
camera. The glass that carries the paint is out in the water.

## On the bench

| Instrument | What to look at |
| --- | --- |
| [Optiland](https://github.com/optiland/optiland) · MIT | An offline optical bench in Python. Its [Double Gauss example](https://optiland.readthedocs.io/en/latest/gallery/specialized_lenses/double_Gauss.html) shows the surface order, stop and three wavelengths. A more elaborate lens for comparison, with its own focal length and coverage. |
| [OpticalDesign-Toolbox](https://github.com/heterophyllus/OpticalDesign-Toolbox) · MIT | A MATLAB/Octave alternative for geometrical ray tracing. The examples use a glass catalogue. |
| [*Physically Based Rendering*, third edition, §6.4](https://pbr-book.org/3ed-2018/Camera_Models/Realistic_Cameras) | Figure 6.15 and table 6.1 pair a drawing with a prescription. Follow a ray from film through the pupil. The simple spherical file format loses Koike's aspheres. |
| [Goossens et al., 2022](https://web.stanford.edu/~wandell/data/papers/2022-RTF-Goossens-OE.pdf) · [Schrade, Hanika and Dachsbacher's research code](https://github.com/hanatos/lensoptics) | Two approaches to fitting a function that transports rays. A change of exit position as small as the width of a painted twig can change which sheet we see. |

The common currency is a point on the film, a sample across the pupil and
a wavelength. Looking out into the water we want a position, a direction,
a weight and an indication of blockage. For a fixed camera in uniform water
we can also [save the order of the surfaces](../../sources/graphics.md#from-the-paint-back).
The light reaching those surfaces can change at every exposure.
