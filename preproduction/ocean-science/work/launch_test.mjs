import assert from "node:assert/strict";
import { advance, launch, shutter, surface, waves } from "./launch.mjs";
import { liquid, ripple } from "./fills.mjs";

function close(a, b, tol = 1e-12) {
  assert.ok(Math.abs(a - b) <= tol, `${a} differs from ${b}`);
}

function samePhase(a, b, tol = 1e-12) {
  close(a.c, b.c, tol);
  close(a.s, b.s, tol);
}

Deno.test("the flat launch is still and has no slope", () => {
  const state = launch(0);
  assert.deepEqual(state, { which: 0, c: 1, s: 0 });
  assert.deepEqual(surface(state)(123), { height: 0, slope: 0 });
  samePhase(advance(state, 1e9), state);
});

Deno.test("launch cycles relabel and restart the same sinusoid", () => {
  for (let which = 0; which < waves.length; which++) {
    samePhase(launch(which, 1), launch(which, 0));
    samePhase(launch(which, -2.25), launch(which, 0.75));
    const a = surface(launch(which, -0.25));
    const b = surface(launch(which, 0.75));
    close(a(0.037).height, b(0.037).height);
    close(a(0.037).slope, b(0.037).slope);
  }
});

Deno.test("split stepping equals one step to floating-point tolerance", () => {
  for (let which = 0; which < waves.length; which++) {
    const initial = launch(which, 0.125);
    const whole = advance(initial, 7.25);
    const split = advance(advance(initial, 2.5), 4.75);
    samePhase(whole, split, 2e-12);
  }
});

Deno.test("crest advances in +x and slope extrema have opposite signs", () => {
  const w = waves[1];
  const start = surface(launch(1));
  const quarter = surface(advance(launch(1), Math.PI / (2 * w.omega)));
  close(start(0).height, w.amplitude);
  close(quarter(w.length / 4).height, w.amplitude);
  close(start(0).slope, 0);
  close(start(w.length / 4).slope, -2 * Math.PI / w.length * w.amplitude);
  close(quarter(0).slope, 2 * Math.PI / w.length * w.amplitude);
});

Deno.test("finite-depth short-wave frequency matches the deep-water calibration", () => {
  const { density, tension } = liquid(27.3);
  const k = 2 * Math.PI / waves[1].length;
  const deepOmega = k * ripple(27.3).phaseSpeed;
  close(waves[1].omega, Math.sqrt((9.81 * k + tension * k ** 3 / density) * Math.tanh(k)), 1e-11);
  close(waves[1].omega, deepOmega, 1e-11);
});

Deno.test("shutter returns midpoint states and one state for zero duration", () => {
  const start = launch(1, 0.125);
  samePhase(shutter(start, 0, 9)[0], start);
  const got = shutter(start, 2, 4);
  assert.equal(got.length, 4);
  for (let i = 0; i < got.length; i++) {
    samePhase(got[i], advance(start, (i + 0.5) * 0.5));
  }
  assert.throws(() => shutter(start, 1, 0), RangeError);
  assert.throws(() => shutter(start, -1, 2), RangeError);
});

Deno.test("reject invalid indices, durations and surface positions", () => {
  assert.throws(() => launch(-1), RangeError);
  assert.throws(() => launch(4), RangeError);
  assert.throws(() => launch(1.5), RangeError);
  assert.throws(() => advance(launch(1), -1), RangeError);
  assert.throws(() => advance(launch(1), Infinity), RangeError);
  assert.throws(() => surface(launch(1))(NaN), RangeError);
});
