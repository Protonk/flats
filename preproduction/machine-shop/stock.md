# What the shop can make

Start with the glass on its own. A painter can put an entire reef on one
face. A machinist looking at the unpainted blank should have a very short
description of it.

## Stock

A disc, an ellipse or a generously rounded rectangle. The two broad faces
are flat and parallel. Give the glass thickness. Ease the exposed edges
with a small bevel. A bend radius describes the outline *in the plane*
of the sheet. A bevel describes the edge *through* its thickness. No bent
sheets, relief, holes or cutting around painted branches. The sand is made
the same way.

**PURE** is the first stock. For the early pictures the clear glass can
pass light unchanged. Its edge profile still belongs to the solid. A bevel
changes the direction of a reflection and can catch the light itself.
[PBRT, §9.3, reflection and transmission](https://www.pbr-book.org/4ed/Reflection_Models/Specular_Reflection_and_Transmission)
explains the role of the surface normal. A quiet edge is an artistic aim.
Our drawings make no measurement of glare. Side frosting and glass with
optical properties of its own are outside this trial.

The glass is absolutely rigid, stationary and impervious. No amount of
pressure bends it, shifts it or wears it away. The water must go around
the whole solid, including every clear interval between strokes of paint.
The [commission](../../workshop/commission.md#what-stays-put) applies
equally to all three scenes.

## Joining

Two separate pieces must have a positive water gap. A mounting that
requires contact belongs to an explicitly fused assembly. We take the
assembly's fixed position as given. There are no fasteners to simulate.

For the first joint we propose a flat patch of contact with positive area.
Mere tangency, a common line or an accidental overlap fails that test.
[Open CASCADE, Boolean operations, cases 20–22](https://dev.opencascade.org/doc/overview/html/specification__boolean_operations.html)
illustrates the difference between joining at a face, an edge and a vertex.

Consider two 2 mm thick blanks meeting along straight sides. Beveling
each first with 0.15 mm legs leaves 1.70 mm of contact through the
thickness and a 0.30 mm wide groove at each face. Our proposed order is
to fuse the square edges first, then finish the exposed rims. For identical
glass the buried faces disappear from the optics and from the water.
Keep the identities of both pieces and their remaining paintable faces.
The no-holes rule still applies to the finished work.
The [first working order](trials/panel.txt) uses only two rectangles
with square mating ends. The [section calculation](joint.md) compares
the two finishing orders. It assumes ideal fusion of the same stock.

## Ownership

The shop owns the shape in local coordinates. The set department owns
placement, the number of pieces and the cost of the assembled scene.
It can bring an arrangement back for a clearance reading. The painter
owns the marks on the face. Repainting can change every pixel without
changing the solid at all.

There is no fixed minimum blank size. Each trial records the stock,
its bend limit and the minimum water gap. A camera may constrain the
eventual scale. Whether a water calculation can resolve a particular
gap is a separate question from whether the gap exists.
