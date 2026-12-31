import { probe, study } from "./work/studies.mjs";
import { rings, shadow } from "./work/shadow.mjs";

const range = (values) =>
  [Math.min(...values), Math.max(...values)].map((x) => x.toFixed(6)).join(" – ");
const phases = Array.from({ length: 96 }, (_, i) => i / 96);
console.log("One cycle in 96 exposures at bench resolution");
console.log("Shadow · 550 nm direct irradiance · left, centre, right");
for (const mm of [176, 200, 224]) {
  const tracks = phases.map((phase) => rings(shadow(mm, phase)));
  console.log(
    mm + " mm",
    ...["left", "centre", "right"].map((mark) => range(tracks.map((r) => r[mark]))),
  );
}

const lift = [], sun = [], code = [], error = [];
for (const turns of phases) {
  const shot = study("reflector", { turns });
  const { added, pixel } = probe(shot, -8, 0);
  lift.push(added[0]);
  code.push(pixel[0]);
  for (const r of shot.primary) {
    sun.push(r.sandPower);
    error.push(Math.abs(r.residual));
  }
  for (const b of shot.extra.budget) error.push(Math.abs(b.residual));
}
console.log("Reflector · all bands · direct power on the sand", range(sun));
console.log("Reflector · near sand · 640 nm reflected irradiance", range(lift));
console.log("Reflector · near sand · red display counts", Math.min(...code), Math.max(...code));
console.log("Largest absolute power residual in either stage", Math.max(...error).toExponential(3));
if (Math.max(...error) > 1e-9 || sun.some((x) => x !== 0)) {
  throw new Error("Check balance and light leakage");
}
