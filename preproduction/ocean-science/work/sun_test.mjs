import assert from "node:assert/strict";
import stopSource from "../trials/shutter.matte" with { type: "text" };
import { compile } from "../../matte/work/paint.mjs";
import { launch, shutter, surface } from "./launch.mjs";
import { bands, bottom, expose, ray, span, spread, stop, sun, tilt, width } from "./sun.mjs";

const mask = compile(stopSource);
const flat = surface(launch(0));
const control = { cells: 1040, bins: 480, disc: 1 };
function near(a, b, tol = 1e-11) {
  assert.ok(Math.abs(a - b) <= tol, `${a} differs from ${b}`);
}

Deno.test("one overhead sun or a symmetric projected disc", () => {
  for (const disc of [1, 6, 17]) {
    const sky = sun(disc);
    near(sky.reduce((s, d) => s + d.weight, 0), 1);
    near(sky.reduce((s, d) => s + d.weight * d.sin, 0), 0);
    for (const { sin, cos } of sky) near(sin ** 2 + cos ** 2, 1);
  }
  assert.throws(() => sun(0), RangeError);
});

Deno.test("trace a sloping facet against a signed angle construction on both sides", () => {
  const n = bands[1].n;
  for (const slope of [-.03, .07]) {
    for (const { sin, cos } of sun(7)) {
      const x = -.05, height = .006;
      const got = ray(x, { height, slope }, { sin, cos }, n);
      const a = Math.atan(slope), i = Math.asin(sin) - a;
      const q = Math.tan(a + Math.asin(Math.sin(i) / n));
      near(got.land, x + q * (height + bottom));
      near(got.upper, x + q * (height + stop - tilt * got.upper));
      assert.ok(got.reflected > 0 && got.reflected < 1);
    }
  }
  assert.throws(() => ray(0, { height: -.12, slope: 0 }, sun(1)[0], n), RangeError);
});

Deno.test("a point sun on flat water measures the actual projected width through the matte", () => {
  const records = expose([flat], mask, control);
  const slit = .2 * Math.cos(Math.PI / 18);
  for (const [k, r] of records.entries()) {
    const { n, extinction } = bands[k];
    const fresnel = ((n - 1) / (n + 1)) ** 2;
    near(r.reflected, span * fresnel);
    const full = (1 - fresnel) * Math.exp(-bottom * extinction);
    near(r.arrived, slit * full);
    near(r.bins[240], full);
    near(r.bins[338], full * (slit * 500 - 98), 2e-10);
    near(r.bins[339], 0);
    near(r.miss, 0);
    near(r.reversed, 0);
  }
});

Deno.test("ordered, reversed, focused and missed arrivals partition each bundle", () => {
  const bins = new Float64Array(3);
  near(spread(bins, -1, 1.5, 5), 2);
  near(spread(bins, 3.5, .5, 6), 1);
  near(spread(bins, 1, 1, 2), 0);
  near(spread(bins, 3, 3, 1), 1);
  assert.deepEqual([...bins], [3, 5, 2]);
});

Deno.test("balance after the interface, both legs, overlapping folds and misses", () => {
  const open = compile(stopSource.replaceAll("transmit 0 0 0", "transmit 1 1 1"));
  const closed = compile(stopSource + "\nlay stop ink hard at 0 0\n");
  for (let which = 0; which < 4; which++) {
    const stills = shutter(launch(which, .13), 1 / 125, 3).map(surface);
    for (const sheet of [mask, open, closed]) {
      for (const r of expose(stills, sheet, { ...control, disc: 7 })) {
        const { incident, reflected, first, blocked, second, miss, arrived, bins } = r;
        near(incident, span);
        assert.ok([reflected, first, blocked, second, miss, arrived, ...bins].every((x) => x >= 0));
        near(r.residual, 0);
        near(
          bins.reduce((a, b) => a + b) * width / bins.length,
          incident - reflected - first - blocked - second - miss,
        );
        if (sheet === open) {
          near(blocked, 0);
          assert.ok(miss > 0);
        } else near(miss, 0);
        if (sheet === closed) {
          near(arrived, 0);
          near(second, 0);
        } else assert.equal(r.reversed > 0, which === 1);
      }
    }
  }
});

Deno.test("exposure is linear before display and the integration accepts arbitrary stills", () => {
  const a = flat, b = (x) => ({ height: .01 * x, slope: .01 });
  const [A, B, both] = [[a], [b], [a, b]].map((frames) => expose(frames, mask, control));
  for (const [k, r] of both.entries()) {
    near(r.arrived, (A[k].arrived + B[k].arrived) / 2);
    for (const [i, v] of r.bins.entries()) near(v, (A[k].bins[i] + B[k].bins[i]) / 2);
  }
  assert.throws(() => expose([], mask), RangeError);
});

Deno.test("a finite sun still leaves a concentration on the card at finer sampling", () => {
  const stills = [surface(launch(1))];
  const peak = (cells, disc) =>
    Math.max(...expose(stills, mask, { cells, disc })[1].bins.slice(320, 640));
  const wide = peak(2600, 33), finer = peak(5200, 65);
  assert.ok(peak(2600, 1) > wide && finer > 2 && finer < 2.2);
  near(wide, finer, .05);
});
