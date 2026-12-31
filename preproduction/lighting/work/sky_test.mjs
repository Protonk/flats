import assert from "node:assert/strict";
import { bands, bottom, stop, tilt } from "../../ocean-science/work/sun.mjs";
import { skylight, unobstructed } from "./sky.mjs";

function close(a, b, tolerance = 1e-12) {
  assert.ok(Math.abs(a - b) <= tolerance, `${a} differs from ${b}`);
}

// Walk equal areas of the projected air disc in a golden spiral. Trace
// backwards from the card to the inclined rectangle, including its ends.
// Use the angle form of the Fresnel equations for this independent check.
function probe(x, y, { n, extinction }, count) {
  let open = 0, closed = 0, slit = 0;
  const step = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const r = Math.sqrt((i + 0.5) / count);
    const a = Math.asin(r), b = Math.asin(r / n);
    const s = Math.sin(a - b) / Math.sin(a + b);
    const p = Math.tan(a - b) / Math.tan(a + b);
    const power = (1 - (s * s + p * p) / 2) * Math.exp(-bottom * extinction / Math.cos(b)) / count;
    open += power;
    const dx = Math.sin(b) * Math.cos(step * i);
    const dy = Math.sin(b) * Math.sin(step * i);
    const distance = (bottom - stop + tilt * x) / (Math.cos(b) - tilt * dx);
    const u = Math.abs(x + dx * distance) * Math.hypot(1, tilt);
    const v = Math.abs(y + dy * distance);
    if (u > 0.4 || v > 0.4) closed += power;
    else if (u < 0.1) slit += power;
  }
  return { open, closed, slit };
}

Deno.test("each calm sky supplies one unit and a finite closed stop leaves sky around its edges", () => {
  const widths = [0, 176, 200, 224, 800];
  const fields = widths.map((mm) => skylight(mm, { step: 0.04 }));
  for (const [k, band] of bands.entries()) {
    const free = unobstructed(band);
    close(free.reflected + free.lost + free.arrives, 1);
    let previous = 0;
    for (const field of fields) {
      const { reflected, water, excluded, arrived } = field.budget[k];
      close(reflected + water + excluded + arrived, 1);
      close(reflected, free.reflected);
      close(water, free.lost);
      assert.ok(excluded >= -1e-12 && arrived > previous);
      previous = arrived;
    }
    for (const value of fields.at(-1).data[k]) close(value, free.arrives);
  }
});

Deno.test("the off-centre reading agrees with rays around the flag and through its slit", () => {
  // This point is a cell centre at both orders.
  const x = -0.18, y = 0.1;
  const read = (mm, order) => skylight(mm, { step: 0.04, order }).at(1, x, y);
  const { open, closed, slit } = probe(x, y, bands[1], 160000);
  close(read(800, 12), open, 0.00001);
  close(read(0, 48), closed, 0.0003);
  const fine = read(200, 48);
  close(fine - read(0, 48), slit, 0.0003);
  close(fine, closed + slit, 0.0003);
  assert.ok(Math.abs(fine - closed - slit) < Math.abs(read(200, 4) - closed - slit));
});
