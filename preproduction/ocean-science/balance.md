# Follow a strip of sunlight

Work at one wavelength per metre of crest. At the surface put the
reflected power to one side. Call the remaining power in one bundle
$w ≥ 0$. Let $u$, $p$ and $v$ be the direct transmissions down to the
first matte, through its paint and down to the second matte. Each
fraction lies between zero and one.

The first stretch of water takes $w(1-u)$ out of the beam. The paint
stops $wu(1-p)$, including any power it reflects. The second stretch
of water takes $wup(1-v)$. The bundle arrives with power $wupv$.
Add in reverse order, cancelling first $v$, then $p$, then $u$.

$$
w(1-u) + wu(1-p) + wup(1-v) + wupv = w.
$$

All four terms are nonnegative. No single term can exceed $w$.
Order the two ends of the landing interval, even if the rays crossed.
Divide its overlap with each bin by its length. The shares plus the
fraction outside the card sum to one because the bins are disjoint
up to endpoints. Give a collapsed interval to one half-open bin or to
the miss. Multiplying the shares by the arriving power preserves it.
Add contributions from **every** interval covering a bin. Local power
per unit area can rise even though the total cannot.

Sum the balances over bundles and over the instants sampled by the
shutter. Divide both sides by the same positive number of instants.
The average balances even when the incident power changes.

The [Lean proof](work/Crossing.lean) checks the identity, signs, bound,
split given a partition, addition and finite sum over exposure samples.
[The calculation](work/sun.mjs) also tracks reflection and measures the
sum of bins independently. The [numerical tests](work/sun_test.mjs)
exercise actual clipping and overlap, recover the projected slit width
and check the balance at three wavelengths. The choice of rays, accuracy
of the partition, sampling, floating point, camera and display remain
outside the proof.
