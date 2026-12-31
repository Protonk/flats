import assert from "node:assert/strict";
import { rings, shadow, stopFor } from "./shadow.mjs";
import { studio } from "../../ocean-science/work/studio.mjs";

function close(a, b, tolerance = 1e-12) {
  assert.ok(Math.abs(a - b) <= tolerance, `${a} differs from ${b}`);
}

Deno.test("the 200 mm stop is the original and openings keep outside edges fixed", () => {
  const base = stopFor(200);
  for (const x of [-399, -250, -99, 0, 99, 250, 399]) {
    const a = new Float64Array(6), b = new Float64Array(6);
    base.read(x, 0, a);
    studio.slit.read(x, 0, b);
    assert.deepEqual(Array.from(a), Array.from(b));
  }
  for (const width of [176, 200, 224]) assert.ok(stopFor(width));
  assert.throws(() => stopFor(180), RangeError);
});

Deno.test("the original long-wave quarter-turn readings and direction return", () => {
  const quarter = rings(shadow(200, 0.25));
  assert.equal(quarter.left, 0);
  close(quarter.right, 0.934, 0.002);
  const threeQuarter = rings(shadow(200, 0.75));
  close(threeQuarter.left, 0.935, 0.002);
  assert.equal(threeQuarter.right, 0);
});

Deno.test("closed and narrowed alternatives go dark while the wider slot stays lit", () => {
  assert.deepEqual(rings(shadow(0, 0.25)), { left: 0, centre: 0, right: 0 });
  const narrow = rings(shadow(176, 0.25));
  assert.equal(narrow.left, 0);
  assert.equal(narrow.right, 0);
  const wide = rings(shadow(224, 0.25));
  assert.ok(wide.left > 0.9 && wide.right > 0.9);
});

Deno.test("flat control ignores phase and no wall-clock input is used", () => {
  const a = rings(shadow(200, 0.125, undefined, true));
  const b = rings(shadow(200, 0.875, undefined, true));
  close(a.left, b.left);
  close(a.centre, b.centre);
  close(a.right, b.right);
  assert.ok(shadow(200, 0.25)[1].residual < 1e-10);
});
