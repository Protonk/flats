# Six seats · 01

**Framing references.** Take Garden B, The Cathedral A and both versions
of A Precipice to [Matte](matte/easel/). The remaining two views
keep the change of eye height visible. These are drawing dimensions.

| A | B |
| --- | --- |
| **Garden** | **Garden** |
| ![Garden A](garden/seats/A.svg) | ![Garden B](garden/seats/B.svg) |
| **The Cathedral** | **The Cathedral** |
| ![Cathedral A](cathedral/seats/A.svg) | ![Cathedral B](cathedral/seats/B.svg) |
| **A Precipice** | **A Precipice** |
| ![Precipice A](precipice/seats/A.svg) | ![Precipice B](precipice/seats/B.svg) |

[Garden](garden/seats/01.md) · [The Cathedral](cathedral/seats/01.md) · [A Precipice](precipice/seats/01.md)

Paint Sol drew these silhouettes by hand in SVG. The colors distinguish
cut edges and water. All measurements are proposals. Take a level eye
looking straight along +Z, Y up, X right, parallel sheets normal to Z,
960 × 540 gate and a 60° horizontal field in water. Assume a point eye
and straight rays. With focal length 480√3 in gate pixels, raise the eye
by √3/13 m (about 0.133 m) to shift the near drawing down 64 pixels
at 90/52 m and the far drawing down 16 pixels at four times that distance.
Garden and Cathedral use this lift. A Precipice holds the eye fixed.

Edit the two local sheets at A. Run `python3 preproduction/tools/seats.py`
from the checkout to print both composites per view. The upper margin
supplies the extra drawing for the raised eye. Add `--check` to compare
the saved prints. Keep the director's choice and note in [the book](../production/book.md#current-call).

[Failed layouts · first contact](failed-seats.md)
