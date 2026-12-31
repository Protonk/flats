import assert from "node:assert/strict";
import { compile } from "./paint.mjs";
import { raster } from "./proof.mjs";

const prefix = `matte 1
face test back
window 24 16
pigment red reflect 1 0 0 transmit 0 .2 .3
pigment blue reflect 0 0 1 transmit .4 .5 0
lasso tile box 24 16 0
lasso spot disc 4
fill bare solid clear
fill hot solid red
fill cold solid blue
edge hard sharp
edge soft feather 2
edge line rim 1 blue
`;
const trial = (source) => compile(prefix + source);
function close(x, y) {
  assert.ok(Math.abs(x - y) < 1e-12, x + " differs from " + y);
}

Deno.test("clipped window, clear replacement, exact rim convention and ordered trace", () => {
  const m = trial(`lay tile cold hard at 3 0
lay spot hot line at 0 0
lay spot bare hard at 1 -4`);
  assert.equal(m.face.side, "back");
  assert.equal(m.sample(13, 0).inWindow, false);
  assert.deepEqual(m.sample(13, 0).transmit, [1, 1, 1]);
  assert.deepEqual(m.sample(12, 0).reflect, [0, 0, 1]);
  assert.equal(m.sample(-4, 0).history.at(-1).rim, true);
  assert.deepEqual(m.sample(-3, 0).reflect, [1, 0, 0]);
  const cut = m.sample(1, -2);
  assert.deepEqual(cut.history.map((m) => m.fill), ["cold", "hot", "bare"]);
  assert.deepEqual(cut.transmit, [1, 1, 1]);
  assert.deepEqual(cut.reflect, [0, 0, 0]);
  assert.deepEqual(cut.absorb, [0, 0, 0]);
});

Deno.test("rounded corner and concave lasso in both windings, including closing side", () => {
  const rounded = trial("lasso round box 8 6 2\nlay round hot hard at 0 0");
  assert.equal(rounded.sample(4, 3).history.length, 0);
  close(rounded.sample(3, 2).history[0].inset, 2 - Math.SQRT2);
  for (const polygon of ["0 0 5 0 5 1 2 1 2 4 0 4", "0 4 2 4 2 1 5 1 5 0 0 0"]) {
    const m = trial("lasso elbow polygon " + polygon + "\nlay elbow hot line at 0 0");
    assert.equal(m.sample(3, 3).history.length, 0);
    assert.equal(m.sample(0, 2).history[0].inset === 0, true);
    close(m.sample(1.5, 1.5).history[0].inset, 0.5);
    assert.deepEqual(m.sample(1, 2).reflect, [1, 0, 0]);
  }
});

Deno.test("local stripe period handles negative positions, row translations and orbit turns", () => {
  const m = trial(`lasso strip box 4 1 0
fill pair bands red blue 2 .25 0
lay strip pair hard at 0 0 turn 90 row 2 4 0
lay strip pair hard at 8 0 orbit 2 90 2 0`);
  for (const [x, y] of [[0, 0], [4, 0], [2, 6]]) {
    assert.deepEqual(m.sample(x, y + 0.49).reflect, [1, 0, 0]);
    assert.deepEqual(m.sample(x, y + 0.5).reflect, [0, 0, 1]);
    assert.deepEqual(m.sample(x, y - 0.01).reflect, [0, 0, 1]);
    assert.deepEqual(m.sample(x, y - 1.9).reflect, [1, 0, 0]);
  }
  assert.equal(m.sample(2, 6).history[0].copy, 1);
});

Deno.test("Coat.replace_zero, replace_full, wash and feather mix separate shares", () => {
  const m = trial(`fill sky wash red blue 4 90
lay tile hot hard at 0 0
lay spot sky soft at 0 0`);
  assert.deepEqual(m.sample(0, 4).reflect, [1, 0, 0]);
  assert.deepEqual(m.sample(0, 2).reflect, [0, 0, 1]);
  assert.deepEqual(m.sample(0, 3).reflect, [0.5, 0, 0.5]);
  const probe = m.sample(3, 0);
  assert.deepEqual(probe.reflect, [0.75, 0, 0.25]);
  close(probe.transmit[1], 0.275);
  close(probe.absorb[2], 0.525);
});

Deno.test("Coat.applyLayers_passive and second_reflection_bounded · compare fast reads with all layers", () => {
  const m = trial(`fill sea wash blue red 4 32
lay tile sea hard at 0 0
lay spot cold soft at -9 -4 turn 20 row 10 2 1
lay spot bare soft at 5 0 orbit 13 27 0 0`);
  const v = new Float64Array(6);
  for (let j = -33; j <= 33; ++j) {
    for (let i = -49; i <= 49; ++i) {
      const x = i / 4, y = j / 4;
      const { reflect, transmit, absorb } = m.sample(x, y);
      m.read(x, y, v);
      for (let k = 0; k < 3; k++) {
        assert.equal(v[k], reflect[k]);
        assert.equal(v[k + 3], transmit[k]);
        assert.ok(reflect[k] >= 0 && transmit[k] >= 0 && absorb[k] >= 0);
        close(reflect[k] + transmit[k] + absorb[k], 1);
        for (const s of [0, 0.23, 1]) assert.ok(reflect[k] + s * transmit[k] <= 1 + 1e-12);
      }
    }
  }
});

Deno.test("unit lamp and displaced shadow · sample both sheets before averaging linear power", () => {
  const top = trial("lasso mask box 12 16 0\nlay mask hot hard at -6 0");
  const ground = trial("lay tile cold hard at 0 0");
  const pixel = (view) => [...raster(top, view, { receiver: ground, size: 1, grid: 2 }).pixels];
  assert.deepEqual(pixel("reflect"), [188, 0, 0, 255]);
  // The two columns at x = -6 and 6 see the upper mask at x = -12 and 0.
  // At y=-4 the sample falls at -7, and y=4 lands at 1.
  assert.deepEqual(pixel("shadow"), [0, 0, 149, 255]);
  const white = trial("fill empty solid clear\nlay tile empty hard at 0 0");
  const pixels = raster(white, "shadow", { receiver: ground, size: 12, grid: 1 }).pixels;
  assert.deepEqual(pixels, raster(ground, "reflect", { size: 12, grid: 1 }).pixels);
});

Deno.test("reject bad sampler calls, unknown proof views and unsafe allocations", () => {
  const m = trial("lay tile hot hard at 0 0");
  assert.throws(() => m.read(NaN, 0, new Float64Array(6)), RangeError);
  assert.throws(() => m.read(0, 0, new Float64Array(1)), TypeError);
  assert.throws(() => m.sample(0, Infinity), RangeError);
  assert.throws(() => raster(m, "light"), RangeError);
  assert.throws(() => raster(m, "shadow"), /receiving/);
  for (const size of [-1, 0, 0.1, NaN, 20000]) {
    assert.throws(() => raster(m, "reflect", { size }), RangeError);
  }
  assert.throws(() => raster(m, "reflect", { grid: 5 }), RangeError);
});
