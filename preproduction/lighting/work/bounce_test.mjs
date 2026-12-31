import assert from "node:assert/strict";
import { bounce } from "./bounce.mjs";
import { c, descent, foot, length, rise, rose, s, sand, strip } from "./direct.mjs";
import { height } from "./grid.mjs";
import { bands } from "../../ocean-science/work/sun.mjs";
import { launch, surface } from "../../ocean-science/work/launch.mjs";
import { preview } from "../../ocean-science/work/trial.mjs";

const step = 0.01;
const area = step * step;
const pi = Math.PI;
const direct = descent([surface(launch(0))], false, preview);
const bounced = bounce(direct, step);

function close(a, b, tolerance = 1e-12) {
  assert.ok(Math.abs(a - b) <= tolerance, `${a} differs from ${b}`);
}

function bruteCell(band, targetX, targetY, attenuate) {
  const directBand = direct[band];
  const count = step / strip;
  const nx = Math.round(length / step), ny = Math.round(height / step);
  let irradiance = 0;
  for (let i = 0; i < nx; i++) {
    const donorX = (i + 0.5) * step - length / 2;
    const incident = directBand.rose.subarray(i * count, (i + 1) * count)
      .reduce((sum, value) => sum + value, 0) / count;
    for (let j = 0; j < ny; j++) {
      const donorY = (j + 0.5) * step - height / 2;
      const { reflect } = rose.sample(1000 * donorX, 1000 * donorY);
      const donorPower = incident * reflect[band] * area;
      if (donorPower === 0) continue;

      const u = (i + 0.5) * step;
      const px = foot + c * u;
      const pz = rise + s * u;
      const dx = targetX - px, dy = targetY - donorY;
      const r2 = dx * dx + dy * dy + pz * pz;
      const r = Math.sqrt(r2);
      const normalX = -s, normalZ = c;
      const facing = normalX * (targetX - px) + normalZ * -pz;
      if (facing <= 0) continue;
      const cosineDonor = facing / r;
      const cosineReceiver = pz / r;
      const path = attenuate ? Math.exp(-bands[band].extinction * r) : 1;
      irradiance += donorPower * cosineDonor * cosineReceiver / (pi * r2) * path;
    }
  }
  return irradiance;
}

Deno.test("optimized cell matches a brute-force finite painted panel calculation", () => {
  const i = 24, j = 11;
  const x = (i + 0.5) * step - 0.48 / 2;
  const y = (j + 0.5) * step - height / 2;
  const index = j * bounced.nx + i;
  const { reflect: targetReflect } = sand.sample(1000 * x, 1000 * y);
  assert.ok(targetReflect.some((value) => value > 0));

  for (let band = 0; band < 3; band++) {
    const measured = bounced.data[band][index];
    const expected = bruteCell(band, x, y, true);
    close(measured, expected, Math.max(1e-12, expected * 1e-11));
    close(measured * targetReflect[band], expected * targetReflect[band], 1e-12);
  }
});

Deno.test("attenuation and the bounce account remain passive", () => {
  for (let band = 0; band < 3; band++) {
    const b = bounced.budget[band];
    const noWater = bruteCell(band, 0.005, -0.045, false);
    const withWater = bruteCell(band, 0.005, -0.045, true);
    assert.ok(withWater > 0 && withWater < noWater);
    for (const amount of [b.incident, b.absorbed, b.escape, b.water, b.arrived]) {
      assert.ok(amount >= 0);
    }
    close(b.incident, b.absorbed + b.escape + b.water + b.arrived, 1e-12);
    assert.ok(Math.abs(b.residual) < 1e-12);
  }
});

Deno.test("the blind stop diverts the direct beam into the blocked account", () => {
  const masked = descent([surface(launch(0))], true, preview);
  for (const record of masked) {
    assert.ok(record.blocked > 0);
    assert.ok(record.rosePower < direct[masked.indexOf(record)].rosePower);
    assert.ok(Math.abs(record.residual) < 1e-12);
  }
});
