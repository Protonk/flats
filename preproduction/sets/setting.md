# Setting a rigid turn

[Lean proofs](work/Setting.lean) · [The search](work/brocot.mjs) ·
[Independent denominator checks](work/train_test.mjs)

## Brocot selection

Let integer neighbours `a/q < c/s` have positive denominators and determinant `cq−as=1`. For any integer pair `p/r` strictly between them with `r>0`, cross multiplication gives `pq−ar>0` and `cr−ps>0`. Both are positive integers. Put `n=pq−ar` and `m=cr−ps`. The determinant identity gives `p=ma+nc` and `r=mq+ns`, so `r≥q+s`. The mediant `(a+c)/(q+s)` is strictly interior because both cross-product differences equal `cq−as=1`. Its displayed denominator is `q+s`, which is therefore the least possible denominator of any interior integer pair. This certifies the first available rational turn in that interval.

For the interval from `2/9` to `1/4`, the determinant is `1·9−2·4=1`. The mediant is `3/13`, and no interior integer pair has denominator below 13.

Begin with `0/1` and `1/1`. Each time the mediant falls short of the
open interval, replace the left neighbour. When it overshoots, replace
the right. Each replacement preserves the determinant and keeps the
whole interval between the neighbours. Integer division batches runs
of identical choices. Once the mediant fits, the denominator bound
applies to every alternative inside the requested interval.

We borrowed the use of signed remainders from Achille Brocot's
[first problem, pages 4–6, translated by John G. Kirk](https://www.hsn161.com/HSN/BrocotByKirk.pdf#page=3).
His 23-minute arbor needs to drive a wheel once in 191 minutes. At
each insertion the two errors add with their signs. Here a cross
product tells us how far to advance before changing sides.

## Hinge setting

Use one rigid lip with half-length `a`, bevel `w`, half-thickness `hLip`, and bed half-thickness `hBed`. Let the underside knee have local coordinates `(a−w,−hLip)`. If the hinge pin stays at height `g` above the bed top and horizontal coordinate `xPin`, a turn with sine `s` and cosine `c` places the lip centre at

`centerZ = hBed + g + (a−w)s + hLip c`

and

`centerX = xPin − (a−w)c + hLip s`.

Rigid rotation then leaves the knee exactly at `(xPin,hBed+g)`. Its vertical gap from the bed top remains `g` for every turn. This is an exact hinge invariant for the ideal rigid geometry.

It is a global minimum only when the body and support satisfy the [shop proof’s half-space and footprint assumptions](../machine-shop/measurement.md#the-placement). That proof establishes a conditional lower bound from the knee. It does not certify a new stock outline, a finite bed edge, joints, tolerances or a fabrication fixture. Positive `g` avoids contact in the ideal model. A separate margin must cover the actual hinge, stock and placement uncertainty.

The fraction certificate chooses rational settings and the hinge equations place the body. Neither proves that a machine realizes the requested ratio or that a fabricated lip is exact.
