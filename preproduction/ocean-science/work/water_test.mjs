import assert from "node:assert/strict";
import { field } from "../../photography/work/camera.mjs";
import { index, inventory, liquid, ripple, seats } from "./fills.mjs";
import { crossover, median, samples, transmit } from "./light.mjs";

function close(x, y, tolerance = 1e-12) {
  assert.ok(Math.abs(x - y) < tolerance, x + " differs from " + y);
}

Deno.test("reference composition · solute shares scaled to a kilogram of solution", () => {
  const { water, chloride, sodium, sulfate, magnesium, other } = inventory();
  assert.equal(water, 965);
  close(chloride, 19.261886);
  close(sodium, 10.730853);
  close(sulfate, 2.6996165);
  close(magnesium, 1.2776925);
  close(other, 1.029952);
  close(water + chloride + sodium + sulfate + magnesium + other, 1000);
});

Deno.test("MIT table entries, midpoint in salinity and interpolation in temperature", () => {
  close(liquid(0).density, 1028);
  close(liquid(30).viscosity, 8.42e-7);
  close(liquid(20, 0).viscosity, 1.004e-6);
  close(liquid(20).tension, 0.073815);
  close(liquid(25, 0).tension, 0.071965);
  close(liquid(12.5).density, 1026.475);
  close(liquid(27.3).viscosity, 8.933e-7);
});

Deno.test("Quan and Fry table 1, both salinities at 1 and 20 °C, then check the flat port", () => {
  for (
    const [nm, cold, warm, brine, sea] of [
      [435.8, 1.34121, 1.34021, 1.34831, 1.34688],
      [546.1, 1.33544, 1.33447, 1.34235, 1.34092],
      [643.8, 1.33241, 1.33146, 1.33924, 1.33781],
    ]
  ) {
    close(index(1, 0, nm), cold, 3e-5);
    close(index(20, 0, nm), warm, 3e-5);
    close(index(1, 35, nm), brine, 3e-5);
    close(index(20, 35, nm), sea, 3e-5);
  }
  const spans = seats.map(({ celsius }) => field(index(celsius, 35, 546.1)));
  assert.deepEqual(spans.map((f) => f.toFixed(3)), ["42.918", "42.841", "42.867"]);
});

Deno.test("free 20 mm ripple, amplitude and phase over one period", () => {
  for (const { celsius } of seats) {
    const { halfLife, phaseSpeed } = ripple(celsius);
    const { density, tension, viscosity } = liquid(celsius);
    const k = 100 * Math.PI;
    const omega = Math.sqrt(9.81 * k + tension * k ** 3 / density);
    close(phaseSpeed * 2 * Math.PI / omega, 0.02);
    close(Math.exp(-2 * viscosity * k * k * halfLife), 0.5);
    assert.ok(viscosity * k * k / omega < 0.003);
  }
  assert.ok(ripple(27.3).halfLife > 2 * ripple(0).halfLife);
});

Deno.test("Path.two_legs and passive · one distance, all splits, all three fills", () => {
  for (const fill of samples()) {
    assert.ok(transmit(fill, 0, 0).every((r) => r.direct === 1));
    for (let n = 0; n <= 100; ++n) {
      const rays = transmit(fill, n / 10, (100 - n) / 10);
      rays.forEach(({ incident, returning, direct }, i) => {
        assert.ok(direct > 0 && direct <= Math.min(incident, returning));
        close(direct, Math.exp(-10 * fill.bands[i].extinction));
      });
    }
  }
});

Deno.test("absorption and scattering stay separate, the third fill only adds dissolved loss", () => {
  const [fresh, sea, reef] = samples();
  const [blue, green, red] = reef.bands;
  close(blue.dissolved, 0.05);
  close(green.dissolved, median * Math.exp(-1.485));
  close(red.dissolved, median * Math.exp(-2.7));
  assert.deepEqual(samples(0)[2].bands, sea.bands);
  for (let i = 0; i < 3; i++) {
    close(sea.bands[i].out, 1.3 * fresh.bands[i].out);
    close(sea.bands[i].absorption, fresh.bands[i].absorption);
    close(reef.bands[i].out, sea.bands[i].out);
  }
  for (const [i, ref] of [0.974700534, 0.971853700, 0.857657880].entries()) {
    close(transmit(samples()[i], 0.9, 1.6)[0].direct, ref, 1e-9);
  }
});

Deno.test("Path.trial and green_wins · both sides of the crossover", () => {
  const [blue, green] = samples()[1].bands;
  close(blue.extinction, 0.01142);
  close(green.extinction, 0.05845);
  const q = samples()[2].bands[1].dissolved / median;
  assert.ok(q >= 0.226 && q <= 0.227);
  const a = crossover();
  assert.ok(a > 0.060 && a < 0.061);
  for (const length of [0.01, 2.5, 10, 20]) {
    const [b, g] = transmit(samples(a)[2], 0, length);
    close(b.direct, g.direct);
    for (const value of [0, median, a - 1e-5, a + 1e-5, 0.08, 0.1]) {
      const [b, g] = transmit(samples(value)[2], length, 0);
      assert.equal(b.direct < g.direct, value > a);
    }
  }
});

Deno.test("refuse unsupported samples, non-finite values and negative distances", () => {
  for (const x of [NaN, Infinity, -1, "0", null]) {
    for (
      const trial of [
        () => transmit(samples()[0], x, 1),
        () => transmit(samples()[0], 1, x),
        () => samples(x),
        () => liquid(x),
        () => index(20, 35, x),
      ]
    ) assert.throws(trial, RangeError);
  }
  assert.throws(() => index(-1.8, 35, 440), RangeError);
  assert.throws(() => index(20, 35, 701), RangeError);
  assert.throws(() => liquid(30.01), RangeError);
  assert.throws(() => liquid(25, 30), RangeError);
  assert.throws(() => samples(0.101), RangeError);
});
