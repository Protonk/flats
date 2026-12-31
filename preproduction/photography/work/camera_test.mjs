import assert from "node:assert/strict";
import { field, focus, pupil, pupilRadius, shot, trace } from "./camera.mjs";
import { foreground, sample } from "./paint.mjs";

Deno.test("Koike, example 2 · paraxial power of the four faces in air", () => {
  const lens = JSON.parse(Deno.readTextFileSync(new URL("koike-2.json", import.meta.url)));
  // Parallel incident ray of unit height. Carry index times angle between faces.
  let h = 1, n = 1, angle = 0;
  for (const face of lens.surfacesFromSubject) {
    if (face.id !== "stop") angle -= (face.nd - n) * h / face.radiusMm;
    n = face.nd;
    h += face.spaceMm * angle / n;
  }
  assert.equal(lens.focalLengthMm, 32);
  assert.ok(Math.abs(-1 / angle - lens.focalLengthMm) < 0.02);
  assert.ok(Math.abs(h / angle) < 0.02); // residual after final vertex spacing
  assert.deepEqual(lens.surfacesFromSubject.filter((s) => s.asphere).map((s) => s.id), [2, 4]);
});

Deno.test("the test gate and parallel port agree with angular Snell refraction", () => {
  assert.equal(pupilRadius, 1.6);
  assert.equal(focus(shot.front), 84);
  assert.equal(focus(shot.back), 1200);
  const angle = Math.atan(18 / 32);
  const glass = Math.asin(Math.sin(angle) / 1.5);
  const water = Math.asin(Math.sin(angle) / (4 / 3));
  assert.ok(Math.abs(field(shot.waterIndex) - 360 * water / Math.PI) < 1e-10);
  const edge = trace(18, 0, 0, 0, Infinity);
  const port = 10 * Math.tan(angle) + 3 * Math.tan(glass);
  assert.ok(Math.abs(edge.nearX - port - 96 * Math.tan(water)) < 1e-10);
  assert.ok(Math.abs(edge.farX - port - 1584 * Math.tan(water)) < 1e-10);
});

Deno.test("Window.hidden and Window.visible · check the paint and the two ray bounds", () => {
  for (let i = -16; i <= 16; i++) {
    for (let j = -16; j <= 16; j++) {
      assert.ok(foreground(i / 32, j / 32));
      const ray = trace(i / 128, j / 128, 0, 0, Infinity);
      if (Math.max(Math.abs(ray.farX), Math.abs(ray.farY)) <= 4) {
        assert.ok(Math.max(Math.abs(ray.nearX), Math.abs(ray.nearY)) <= 0.5);
        assert.deepEqual(sample(ray), sample(ray, false));
      }
    }
  }
  const ray = trace(0, 0, 1.2, 0, focus(shot.back));
  assert.ok(1 < ray.nearX && ray.nearX < 1.2 && Math.abs(ray.farX) < 4);
  assert.equal(foreground(ray.nearX, ray.nearY), null);
  assert.ok(sample(ray)[0] > sample(ray, false)[0]);
});

Deno.test("uncover the mark with the pupil, then change only the focus", () => {
  function hits(count, depth) {
    let visible = 0;
    for (const [x, y] of pupil(count)) {
      const ray = trace(0, 0, x, y, focus(depth));
      if (sample(ray)[0] > sample(ray, false)[0]) visible++;
    }
    return visible;
  }
  assert.equal(hits(1, shot.back), 0);
  assert.equal(hits(4096, shot.front), 0);
  const counts = [256, 4096, 65536].map((n) => hits(n, shot.back));
  assert.deepEqual(counts, [74, 1190, 19006]);
});
