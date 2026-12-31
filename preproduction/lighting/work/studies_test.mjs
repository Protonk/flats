import assert from "node:assert/strict";
import { launch, surface } from "../../ocean-science/work/launch.mjs";
import { bands, bottom, span, width } from "../../ocean-science/work/sun.mjs";
import { seat } from "../../ocean-science/work/seat.mjs";
import { studio } from "../../ocean-science/work/studio.mjs";
import { height } from "./grid.mjs";
import { blind, c, descent, length, rise, rose, s, sand } from "./direct.mjs";
import { film, hit, treatment } from "./film.mjs";
import { probe, quick, study } from "./studies.mjs";

function close(a, b, tol = 1e-11) {
  assert.ok(Math.abs(a - b) <= tol, `${a} differs from ${b}`);
}

Deno.test("point sun on calm water pays for the panel footprint exactly once", () => {
  const direct = descent([surface(launch(0))], false, { cells: 5200, disc: 1 });
  for (const [k, r] of direct.entries()) {
    const { n, extinction: e } = bands[k];
    const top = 1 - ((1 - n) / (1 + n)) ** 2;
    const floor = top * Math.exp(-bottom * e);
    const panel = top * height * c * Math.exp(-e * (bottom - rise)) * Math.expm1(e * length * s) /
      (s * e);
    close(r.input, span * height);
    close(r.rosePower, panel, 1e-8);
    close(r.sandPower, (width - length * c) * height * floor, 1e-11);
    close(r.miss, (span - width) * height * floor);
    close(r.residual, 0);
  }
  for (const [x, v] of [[33, 0], [34, 0], [35, 1], [45, 1], [46, 0], [47, 0]]) {
    assert.equal(blind.sample(x, 0).transmit[1], v);
  }
  assert.throws(() => descent([() => ({ height: 0, slope: .05 })], false, quick), RangeError);
});

Deno.test("card prints agree with Ocean Science at zero fill through the same pinhole", () => {
  const light = study("shadow");
  const ref = seat(studio.receiver, 180, 1);
  assert.deepEqual(film(false, 180).render(light), ref.photograph(light.primary, 0));
});

Deno.test("source isolation adds in linear light with fixed gain", () => {
  const sky = study("sky");
  const read = (options) => probe(sky, -97, -35, treatment("sky", options));
  const all = read({}), sun = read({ sky: false }), diffuse = read({ sun: false });
  for (let i = 0; i < 3; i++) close(all.linear[i], sun.linear[i] + diffuse.linear[i]);
  assert.deepEqual(read({ sun: false, sky: false }).pixel, [0, 0, 0]);
  assert.ok(read({ sun: false }).added.every((v) => v > 0));
  assert.ok(study("sky", { opening: 0 }).primary.every((r) => r.arrived === 0));
});

Deno.test("remove only the rose-to-sand path, leaving the camera view of the rose unchanged", () => {
  const light = study("pink");
  const camera = film(true, 180);
  const full = camera.render(light);
  const cut = treatment("pink", { link: false });
  const partial = camera.render(light, cut);
  assert.equal(hit(0, 0, true).face, sand);
  assert.equal(hit(12, 0, true).face, rose);
  assert.ok(hit(12, 0, true).path < hit(12, 0, false).path);
  let count = 0;
  for (let j = 0; j < camera.h; j++) {
    for (let i = 0; i < camera.w; i++) {
      const k = 4 * (j * camera.w + i);
      const target = hit((i + .5 - 90) * .2, (60 - j - .5) * .2, true);
      if (target.face === rose) {
        count++;
        assert.deepEqual(full.subarray(k, k + 4), partial.subarray(k, k + 4));
      }
    }
  }
  assert.ok(count > 5000);
  assert.deepEqual(probe(light, -8, 0, cut).pixel, [140, 163, 168]);
  assert.deepEqual(probe(light, -8, 0).pixel, [144, 164, 169]);
  assert.throws(() => probe(light, 90, 0), RangeError);
});

Deno.test("only the reflector can reach the sand at four sampled phases", () => {
  const values = [];
  for (const turns of [0, .25, .5, .75]) {
    const light = study("reflector", { turns });
    for (const r of light.primary) {
      close(r.residual, 0);
      assert.ok(r.rosePower > 0 && r.blocked > 0);
      assert.equal(r.sandPower, 0);
    }
    values.push(probe(light, -8, 0).added[0]);
    assert.deepEqual(probe(light, -8, 0, { sun: 1, other: 0 }).pixel, [0, 0, 0]);
  }
  assert.ok(values[3] > values[1] && values[1] > 0);
});
