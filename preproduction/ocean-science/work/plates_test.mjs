import assert from "node:assert/strict";
import { card, palette } from "./card.mjs";
import { ripple, seats, wavelength } from "./fills.mjs";
import { samples, transmit } from "./light.mjs";
import { profile } from "./ripples.mjs";

Deno.test("one dry card and one drawing under every optical substitution", () => {
  const reference = card(transmit(samples()[0], 0, 0));
  const marks = (svg) => svg.replaceAll(/#[0-9a-f]{6}/g, "");
  for (const fill of samples()) {
    assert.equal(card(transmit(fill, 0, 0)), reference);
    const near = card(transmit(fill, 0.9, 1.6));
    assert.equal(near, card(transmit(fill, 1.6, 0.9)));
    assert.notEqual(near, reference);
    assert.equal(marks(near), marks(reference));
    assert.equal(marks(card(transmit(fill, 0.9, 9.1))), marks(reference));
  }
});

Deno.test("linear power before sRGB · count the inks lost to rounding on the short path", () => {
  const [fresh, sea, reef] = samples().map((f) => palette(transmit(f, 0.9, 1.6)));
  assert.equal(palette(transmit(samples()[0], 0, 0)).chalk, "#f8f8f8");
  assert.equal(fresh.chalk, "#afe9f5");
  assert.equal(reef.chalk, "#afe6e8");
  assert.equal(reef.apricot, "#b1945f");
  assert.equal(palette(transmit(samples()[2], 0.9, 9.1)).apricot, "#39744c");
  const channels = (hex) => hex.slice(1).match(/../g).map((v) => parseInt(v, 16));
  const deltas = Object.keys(fresh).map((key) => {
    const ref = channels(fresh[key]);
    return channels(sea[key]).reduce((sum, x, i) => sum + Math.abs(x - ref[i]), 0);
  });
  assert.equal(deltas.length, 12);
  assert.equal(deltas.filter((x) => x === 0).length, 8);
  assert.equal(Math.max(...deltas), 1);
});

Deno.test("all three waves begin together and travel one wavelength per period", () => {
  const initial = profile(0, 0).heights;
  assert.equal(initial[0], 0.1);
  assert.equal(initial[36], -0.1);
  const percentages = seats.map(({ celsius }) => {
    assert.deepEqual(profile(celsius, 0).heights, initial);
    const period = wavelength / ripple(celsius).phaseSpeed;
    const { fraction, heights } = profile(celsius, period);
    for (const [x, z] of heights.entries()) {
      assert.ok(Math.abs(z - initial[x] * fraction) < 1e-12);
    }
    return (100 * profile(celsius, 3).fraction).toFixed(1);
  });
  assert.deepEqual(percentages, ["58.9", "33.4", "46.8"]);
  assert.throws(() => profile(0, -1), RangeError);
});
