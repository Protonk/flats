import { shot } from "../../photography/work/camera.mjs";
import { launch, shutter, surface } from "../../ocean-science/work/launch.mjs";
import { preview, print } from "../../ocean-science/work/trial.mjs";
import { studio } from "../../ocean-science/work/studio.mjs";
import { bands } from "../../ocean-science/work/sun.mjs";
import { encode, gain, throughPort } from "../../ocean-science/work/seat.mjs";
import { shadow } from "./shadow.mjs";
import { skylight } from "./sky.mjs";
import { descent, sand } from "./direct.mjs";
import { bounce } from "./bounce.mjs";
import { hit, line, treatment } from "./film.mjs";

export const quick = { ...preview, sky: { step: .008, order: 12 }, step: .005 };
export const fine = { ...print, sky: { step: .004, order: 24 }, step: .0025 };
export const studies = ["shadow", "sky", "pink", "reflector"];

// Laboratory only. Reuse a frozen reading for a calm exposure. All
// moving exposures use the same midpoint rule for 8 ms as Ocean Science.
export function study(name, { opening = 200, turns = .25, flat = false } = {}, quality = quick) {
  if (!studies.includes(name)) throw new RangeError("Unknown study");
  const card = name === "shadow" || name === "sky";
  const still = flat || name === "sky" || name === "pink";
  const rule = still ? { ...quality, samples: 1 } : quality;
  if (card) {
    const primary = shadow(opening, turns, rule, still).map((r) => ({ ...r, sand: r.bins }));
    return { name, card, primary, extra: name === "sky" ? skylight(opening, quality.sky) : null };
  }
  const start = launch(still ? 0 : 1, turns);
  const surfaces = shutter(start, 1 / 125, rule.samples).map(surface);
  const primary = descent(surfaces, name === "reflector", rule);
  return { name, card, primary, extra: bounce(primary, quality.step) };
}

// Direct and additional irradiance, plus linear and encoded camera
// readings at one named mark. These four points lie on the bed.
export function probe(light, x, y, mix = treatment(light.name)) {
  const { primary, extra, card } = light, { sun, other } = mix;
  const { reflect } = (card ? studio.receiver : sand).sample(x, y);
  const radial = Math.hypot(x, y);
  let lo = 0, hi = shotRadius;
  for (let i = 0; i < 48; i++) {
    const r = (lo + hi) / 2;
    if (throughPort(r, 0).x < radial) lo = r;
    else hi = r;
  }
  const r = (lo + hi) / 2, fx = radial ? x * r / radial : 0, fy = radial ? y * r / radial : 0;
  const { path, face } = hit(fx, fy, !card);
  if (
    ![x, y].every(Number.isFinite) || Math.abs(fx) > shot.gate[0] / 2 ||
    Math.abs(fy) > shot.gate[1] / 2 ||
    radial > throughPort(shotRadius, 0).x || face !== (card ? studio.receiver : sand)
  ) {
    throw new RangeError("Choose a visible point on the receiving face");
  }
  const direct = primary.map((r) => sun * line(r.sand, x / 1000));
  const added = bands.map((_, k) => extra ? other * extra.at(k, x / 1000, y / 1000) : 0);
  const linear = bands.map(({ extinction }, k) =>
    (direct[k] + added[k]) * reflect[k] * gain * Math.exp(-path * extinction)
  );
  return { direct, added, path, fx, fy, linear, pixel: linear.map(encode) };
}
const shotRadius = Math.hypot(...shot.gate) / 2;
