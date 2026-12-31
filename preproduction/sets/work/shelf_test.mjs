import assert from "node:assert/strict";
import { shelf } from "./shelf.mjs";
import { measure } from "../../machine-shop/work/gauges.mjs";
import { limits, rise, stock } from "../../machine-shop/work/trial.mjs";

function close(actual, expected, tolerance = 1e-10) {
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} differs from ${expected}`);
}

Deno.test("the right bevel knee stays pinned above the bed at the requested reserve", () => {
  const result = shelf({ degrees: 0.5 });
  const fixedX = stock.lipLength / 2 - stock.bevel;
  close(result.hinge.fixedXmm, fixedX);
  close(result.hinge.worldMm[0], fixedX);
  close(result.hinge.worldMm[1] - stock.thickness / 2, limits.clearance + 0.05);
  close(result.gap.minimumMm, limits.clearance + 0.05);
  close(result.gap.reserveMarginMm, 0.05);
  close(result.placement.shiftZmm, result.placement.centerZmm - rise);
  assert.equal(result.status, "pass");
});

Deno.test("compare the hinged run with the original centered-rise gauge", () => {
  for (const degrees of [0, 0.45, 0.5, 1]) {
    const result = shelf({ degrees });
    const naive = measure(stock, limits, rise, degrees);
    close(result.naive.gapMm, naive.gap);
    assert.equal(result.naive.state, naive.state);
    assert.equal(result.naive.stock, "original machine-shop trial lip");
    close(result.gap.minimumMm, limits.clearance + 0.05);
  }
  assert.equal(shelf({ degrees: 0.5 }).naive.state, "short");
  close(shelf({ degrees: 0.5 }).naive.gapMm, 0.47775492736);
});

Deno.test("stock-section vertices preserve the exact right and left knees", () => {
  const zero = shelf({ degrees: 0 });
  const a = stock.lipLength / 2 - stock.bevel;
  const h = stock.thickness / 2;
  assert.ok(zero.vertices.lipLocal.some(([x, z]) => x === a && z === -h));
  assert.ok(zero.vertices.lipLocal.some(([x, z]) => x === -a && z === -h));
  assert.ok(
    zero.vertices.lipWorld.some(([x, z]) => Math.abs(x - a) < 1e-12 && Math.abs(z - h - 0.55) < 1e-12),
  );
  assert.equal(zero.vertices.bedWorld.length, 8);
  const tilted = shelf({ degrees: 0.5 });
  const [worldX, worldZ] = tilted.hinge.worldMm;
  assert.ok(
    tilted.vertices.lipWorld.some(([x, z]) =>
      Math.abs(x - worldX) < 1e-12 && Math.abs(z - worldZ) < 1e-12
    ),
  );
});

Deno.test("the rejected 12 mm cut reports bend radius and minimum width", () => {
  const result = shelf({ degrees: 0.5, width: 12 });
  assert.equal(result.status, "cut-rejected");
  assert.equal(result.cut.accepted, false);
  assert.equal(result.cut.reason, "bend");
  close(result.cut.radiusMm, 0.6);
  close(result.cut.minimumRadiusMm, 1);
  close(result.cut.minimumWidthMm, Math.sqrt(240));
  assert.equal(result.cut.minimumWidthInclusive, true);
  assert.equal(result.gap.minimumMm, null);
  assert.equal(result.placement, null);
  assert.equal(result.vertices, null);
  assert.equal(result.hinge.worldMm, null);
});

Deno.test("returned lip cut and bevel vary independently of bed stock", () => {
  const result = shelf({ degrees: 0.5, length: 120, width: 16, bevel: 0.2 });
  assert.equal(result.cut.accepted, true);
  assert.equal(result.request.bed.bevelMm, stock.bevel);
  assert.equal(result.request.lip.bevelMm, 0.2);
  close(result.gap.minimumMm, limits.clearance + 0.05);
});

Deno.test("the returned width replaces the irrelevant first-cut width", () => {
  const result = shelf({ degrees: 0, length: 10, width: 6 });
  assert.equal(result.cut.accepted, true);
  close(result.cut.radiusMm, 1.8);
});

Deno.test("a floating-point bend threshold stays rejected and requests review", () => {
  const result = shelf({ degrees: 0, length: 13.005, width: 5.1 });
  assert.equal(result.cut.accepted, false);
  assert.equal(result.cut.reason, "bend");
  assert.equal(result.cut.borderline, true);
  assert.equal(result.cut.reviewRequired, true);
  assert.equal(result.placement, null);
});

Deno.test("unsupported angle and conservative footprint suppress the gap claim", () => {
  const angle = shelf({ degrees: 45.01 });
  assert.equal(angle.status, "unsupported");
  assert.equal(angle.gauge.domain.inRange, false);
  assert.equal(angle.gap.minimumMm, null);
  assert.equal(angle.naive.state, "unsupported");

  const footprint = shelf({ degrees: 0, length: 140 });
  assert.equal(footprint.status, "unsupported");
  assert.equal(footprint.gauge.footprint.supported, false);
  assert.equal(footprint.gap.minimumMm, null);
});

Deno.test("numerical tolerance is reported separately from reserve margin", () => {
  const result = shelf({ degrees: 0.5, reserve: 0.000001 });
  close(result.gap.reserveMarginMm, 0.000001);
  assert.equal(result.gap.toleranceMm, 1e-10);
  assert.ok(result.gap.reserveMarginMm > 1000 * result.gap.toleranceMm);
});

Deno.test("invalid inputs are refused", () => {
  assert.throws(() => shelf({ degrees: NaN }), RangeError);
  assert.throws(() => shelf({ degrees: 0, width: 0 }), RangeError);
  assert.throws(() => shelf({ degrees: 0, reserve: -0.1 }), RangeError);
});
