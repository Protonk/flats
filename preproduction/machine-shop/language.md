# A ticket for two pieces of glass

This is a sketch of a future shop language. We have no parser. Keep it away from a CNC machine.

```text
JOB GARDEN-004
UNITS MM
STOCK PURE
N010 RECT BED X160 Y80 R8 T2
N020 ELLIPSE LIP X120 Y24 T2
N030 BEVEL BED W0.15 A45
N040 BEVEL LIP W0.15 A45
N050 INSPECT
N060 RELEASE
```

Each blank has its own origin at the center of the stock. X and Y span the face. Read them as full dimensions in millimetres. T measures thickness along Z. BED has corners of radius 8 mm. Both pieces get a bevel 0.15 mm wide at 45 degrees.

Order a DISC, an ELLIPSE or a RECT with rounded corners. BEVEL eases both rims. The glass stays rigid and impermeable. A named rigid registration can bring pieces together within one assembly. FUSE requires an explicit request and a shared patch of positive area under our proposed joining rule. Separate pieces need positive clearance.

INSPECT checks the work before RELEASE. The trial tools have their own settings for clearance and curvature. Those numbers belong to the trial. We reserve FROST for a later choice of sides.

That is the entire proposed vocabulary. Every operation names its work. No inherited coordinates, holes, cutouts, relief, arbitrary paths, meshes, Boolean subtraction, loops or macros. World placement, paint and budget belong elsewhere.

The numbered lines come from [LinuxCNC](https://linuxcnc.org/docs/stable/html/gcode/overview.html). The idea of naming the feature we want the machinist to make comes from [STEP-NC](https://www.steptools.com/stds/stepnc/faq/faq_01.html).
