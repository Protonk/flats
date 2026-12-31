# Two marks under the shelf

Keep the [shelf hinge](../../sets/setting.md#hinge-setting) above the same point on the bed.
Use millimetres. The right end of the underside is at the knee, a distance
$k = L/2 - w$ along the local X axis from its centre. Call the world coordinates of
the knee $(p,q)$. Take $c = \cos\theta$ and $s = \sin\theta$ for the locked dip.
The underside point with local coordinate $u$ is at

$$x = p + (u-k)c, \qquad z = q - (u-k)s.$$

A ray that leaves the outer window at $(a,b)$ with horizontal travel $r$ per
millimetre down satisfies $x=a+r(b-z)$. Thus if $c-rs$ is nonzero,

$$u = k + \frac{a-p + r(b-q)}{c-rs}.$$

The Y crossing follows from the same vertical travel. This is the intersection
with a plane. Check the order of the intersections, available painted area
and direction of travel separately. The same formula works for a light ray
traced back up from the bed by extending its line.

**A change of stock.** The second term has no stock dimensions. Keep the
hinge, turns and sightline fixed. Adding 4 mm to the full length adds 2 mm to
the local reading. Increasing the bevel leg from 0.15 to 0.25 mm gives back
0.10 mm. Widening the blank has no effect on that reading wherever both faces
cover the ray. This last condition matters near the tips.

**A whole paint window.** For an ellipse with semiaxes $A,B$, expand both
half-spans of a centred rectangular paint window by the bevel leg. If the
expanded corner $(X,Y)$ satisfies $(X/A)^2+(Y/B)^2 < 1$, the entire expanded
rectangle is inside the ellipse. Every disc of the bevel radius about a point
of the original window lies in that rectangle. This sufficient test leaves a
margin to the true parallel inset. A failure means we haven't certified the fit.

[Section.lean](work/Section.lean) checks the crossing and the change in reading
over the reals. The window test, optical model and numerical readings are
separate checks. The physical resolution of the water gap remains open.
