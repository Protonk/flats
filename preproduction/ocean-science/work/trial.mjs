import { compile } from "../../matte/work/paint.mjs";
import { launch, shutter, surface } from "./launch.mjs";
import { expose, width } from "./sun.mjs";

export const print = { cells: 5200, disc: 65, bins: 960, samples: 8 };
export const preview = { cells: 1560, disc: 11, bins: 960, samples: 4 };

export function rig(upper, lower) {
  const slit = compile(upper), receiver = compile(lower);
  const shut = compile(upper + "\nlay stop ink hard at 0 0\n");
  // Same supports. The added stroke covers the gap. In the last
  // comparison give the two bars unit transmission.
  const bare = compile(upper.replace("transmit 0 0 0", "transmit 1 1 1"));
  return { slit, shut, bare, receiver };
}

// The lab alone operates the shutter. The eye sees the averaged linear
// light. Replacing the surfaces by flat water also works mid-take.
export function take(start, mask, quality, { duration = 1 / 125, point = false, level = false } = {}) {
  const states = shutter(level ? launch(0) : start, duration, quality.samples);
  return expose(states.map(surface), mask, { ...quality, disc: point ? 1 : quality.disc });
}

// Exclude the penumbra and compare the same 160 mm under every sun.
// Average a one-millimetre patch about the middle ruling separately.
export function meter({ bins }) {
  const perMM = bins.length / (width * 1000);
  const centre = bins.length / 2;
  function region(mm) {
    const half = .5 * mm * perMM;
    if (!Number.isInteger(half)) throw new RangeError("The patch must end on a bin boundary");
    return bins.subarray(centre - half, centre + half);
  }
  const middle = region(1);
  const field = region(160);
  return {
    low: Math.min(...field),
    high: Math.max(...field),
    centre: middle.reduce((a, b) => a + b) / middle.length,
    mean: field.reduce((a, b) => a + b) / field.length,
  };
}
