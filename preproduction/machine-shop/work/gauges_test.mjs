import assert from "node:assert/strict";
import { blanks, measure, section } from "./gauges.mjs";
import { limits, rise, stock, tilts } from "./trial.mjs";

function close(a, b) {
  assert.ok(Math.abs(a - b) < 1e-10, a + " differs from " + b);
}

Deno.test("three profiles and a rejected first cut", () => {
  const { disc, bed, lip, first } = blanks(stock, limits);
  close(disc.radius, 24);
  close(bed.radius, 8);
  close(lip.radius, 2.4);
  close(first.radius, 0.6);
  assert.deepEqual([disc.reason, bed.reason, lip.reason, first.reason], ["pass", "pass", "pass", "bend"]);
  assert.equal(blanks({ ...stock, firstWidth: 4 }, limits).first.reason, "bevel");
  assert.throws(() => measure({ ...stock, lipWidth: stock.firstWidth }, limits, rise, 0), /Inspect/);
});

Deno.test("match the sine and cosine hypotheses in Gap.lean, then test both placements", () => {
  for (const [degrees, loS, loC, result] of [[0.45, 7853, 999969, "pass"], [0.5, 8726, 999961, "short"]]) {
    const angle = degrees * Math.PI / 180;
    const s = Math.sin(angle) * 1e6, c = Math.cos(angle) * 1e6;
    assert.ok(s >= loS && s <= loS + 1 && c >= loC && c <= loC + 1);
    assert.equal(measure(stock, limits, rise, degrees).state, result);
  }
});

Deno.test("compare section vertices against the lower bound across the tilt range", () => {
  for (let i = 0; i <= 450; i++) {
    const tilt = i / 10;
    const vertices = section(stock.lipLength, stock, rise, tilt);
    const sample = measure(stock, limits, rise, tilt);
    close(Math.min(...vertices.map(([, z]) => z)) - stock.thickness / 2, sample.gap);
    assert.ok(vertices.some(([x, z]) =>
      Math.abs(x - sample.x) < 1e-10 &&
      Math.abs(z - stock.thickness / 2 - sample.gap) < 1e-10
    ));
    assert.ok(Math.abs(sample.x) <= stock.bedLength / 2 - stock.corner);
  }
});

Deno.test("distinguish short water gaps, contact and overlap before rounding", () => {
  assert.equal(measure(stock, limits, 2.5, 0).state, "pass");
  assert.equal(measure(stock, limits, 2.49999, 0).state, "short");
  assert.equal(measure(stock, limits, 2.497, 0).suggestedLift, 0.003);
  assert.equal(measure(stock, limits, 2, 0).state, "touch");
  assert.equal(measure(stock, limits, 1.99999, 0).state, "overlap");
  const results = tilts.map((degrees) => measure(stock, limits, rise, degrees));
  assert.deepEqual(results.map((r) => r.state), ["pass", "pass", "short", "overlap"]);
  close(results[2].x, 59.83899455989);
  close(results[2].lift, 0.02224507264);
  assert.equal(results[2].suggestedLift, 0.023);
  close(results[3].gap, -0.04437422043);
  assert.equal(measure(stock, limits, rise + 0.023, 0.5).state, "pass");
});

Deno.test("uniform scaling preserves the cut and placement verdicts", () => {
  for (const factor of [0.01, 10, 100]) {
    const scaled = Object.fromEntries(Object.entries(stock).map(([k, v]) => [k, v * factor]));
    const rules = { ...limits, clearance: limits.clearance * factor };
    const cuts = blanks(scaled, rules);
    for (const [name, original] of Object.entries(blanks(stock, limits))) {
      assert.equal(cuts[name].reason, original.reason);
      close(cuts[name].radius / factor, original.radius);
    }
    for (const angle of tilts) {
      const a = measure(stock, limits, rise, angle);
      const b = measure(scaled, rules, rise * factor, angle);
      assert.equal(a.state, b.state);
      close(b.x / factor, a.x);
      close(b.gap / factor, a.gap);
      close(b.lift / factor, a.lift);
    }
  }
});

Deno.test("the live bench can reach every recommended lift in one adjustment", () => {
  for (let i = 0; i <= 100; i++) {
    for (let z = 2800; z <= 3600; z++) {
      const angle = i / 100;
      const reading = measure(stock, limits, z / 1000, angle);
      if (reading.state === "pass") {
        assert.equal(reading.suggestedLift, 0);
        continue;
      }
      const height = Number((z / 1000 + reading.suggestedLift).toFixed(3));
      assert.ok(height <= 3.6);
      assert.equal(measure(stock, limits, height, angle).state, "pass");
    }
  }
});

Deno.test("refuse impossible blanks and setups beyond this gauge", () => {
  for (
    const edit of [
      { bevel: 1 },
      { corner: 41 },
      { thickness: 0 },
      { lipWidth: 121 },
      { lipLength: NaN },
      { lipLength: undefined },
      { bedWidth: 22 },
      { bedLength: 132 },
    ]
  ) {
    assert.throws(() => measure({ ...stock, ...edit }, limits, rise, 0), RangeError);
  }
  for (const angle of [-0.01, 45.1, Infinity, NaN]) {
    assert.throws(() => measure(stock, limits, rise, angle), RangeError);
  }
  assert.throws(() => measure(stock, { ...limits, clearance: 0 }, rise, 0), RangeError);
});
