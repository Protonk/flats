import assert from "node:assert/strict";
import { rings, shadow } from "../../lighting/work/shadow.mjs";
import { film } from "../../lighting/work/film.mjs";
import { preview, print } from "../../ocean-science/work/trial.mjs";
import { exposeRings, gate, gateRange, photograph, shutterRange } from "./rings.mjs";

const side = 24 * 3 / 13;

function close(a, b, tolerance = 1e-8) {
  assert.ok(Math.abs(a - b) <= tolerance, `${a} differs from ${b}`);
}

Deno.test("fixed wet gate holds the right ring while the left moves in", () => {
  assert.deepEqual(gate(0, 0), { left: 0, right: 0 });
  const { left, right } = gate(24, side);
  close(left, -21.03509813);
  close(right, 0.10589266);
  const [lo, hi] = gateRange(24, 0.25);
  close(gate(24, lo * 24).right, -0.25);
  close(gate(24, hi * 24).right, 0.25);
  assert.ok(lo < side / 24 && side / 24 < hi);
});

Deno.test("the unmoved card matches Lighting at the meter and on film, without fill", () => {
  for (const [grid, quality, turns] of [[1, preview, 0.25], [2, print, 0.25], [2, print, 0.75]]) {
    const original = shadow(200, turns, quality);
    const result = exposeRings(0, 0, 0, turns, quality);
    assert.equal(result.left, rings(original).left);
    assert.equal(result.right, rings(original).right);
    const { w, h, rgba } = photograph(result, 720, grid);
    assert.equal(h, 480);
    const light = { name: "shadow", primary: original.map(({ bins }) => ({ sand: bins })) };
    assert.deepEqual(rgba, film(false, w, grid).render(light));
  }
});

Deno.test("the two outside red bundles leak past opposite bars beyond the preview limits", () => {
  const [lo, hi] = shutterRange(24, side, preview);
  for (
    const [limit, sign, turns, bin] of [[lo, -1, 0.25, 286], [hi, 1, 0.75, 673]]
  ) {
    const inside = exposeRings(24, side, limit - sign * 0.01, turns);
    const outside = exposeRings(24, side, limit + sign * 0.01, turns);
    assert.equal(inside.records[0].bins[bin], 0);
    assert.ok(outside.records[0].bins[bin] > 0);
  }
});

Deno.test("all print bands exchange sunlight across the two half-mm readings at each ring", () => {
  const [lo, hi] = shutterRange(24, side, print);
  close(lo, 4.02862532);
  close(hi, 6.71976301);
  assert.ok(lo < 6 && 6 < hi);
  const initial = exposeRings(0, 0, 0, 0.25, print);
  assert.equal(initial.left, 0);
  close(initial.right, 0.93380794);
  const missed = exposeRings(24, side, 0, 0.25, print);
  close(missed.left, 0.58802268);
  close(missed.right, 0.91394807);
  for (
    const [turns, lit, dark, green] of [[0.25, 674, 286, 0.93297191], [
      0.75,
      286,
      674,
      0.93321214,
    ]]
  ) {
    const result = exposeRings(24, side, 6, turns, print);
    close(turns === 0.25 ? result.right : result.left, green);
    for (const { bins, residual } of result.records) {
      close(residual, 0, 1e-10);
      for (const j of [-1, 0]) {
        assert.equal(bins[dark + j], 0);
        assert.ok(bins[lit + j] > 0);
      }
    }
  }
});

Deno.test("reject unsupported moves, a stationary ratio denominator and changed strip pitch", () => {
  assert.throws(() => gate(-1, 0), RangeError);
  assert.throws(() => gateRange(0, 0.25), RangeError);
  assert.throws(() => shutterRange(24, Infinity), RangeError);
  assert.throws(() => exposeRings(24, side, 400, 0.25), RangeError);
  assert.throws(
    () => shutterRange(24, side, { ...preview, bins: 480 }),
    RangeError,
  );
});
