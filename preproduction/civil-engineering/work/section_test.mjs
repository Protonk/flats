import assert from "node:assert/strict";
import { focus, pupilRadius, shot, trace } from "../../photography/work/camera.mjs";
import { bank, control, inspect, reserve, section } from "./section.mjs";
import { bedRatio, range, room, settings, wavelengths } from "./trial.mjs";

function close(a, b) {
  assert.ok(Math.abs(a - b) < 1e-10, a + " differs from " + b);
}

Deno.test("segment_gap_positive_iff · split at the hidden crest, include both ends and vertical rays", () => {
  const bed = section([{ x: -2, d: 8 }, { x: 0, d: 2 }, { x: 4, d: 6 }]);
  const a = { x: -1, d: 3 }, b = { x: 3, d: 3 };
  const hit = bed.gap(a, b);
  assert.deepEqual(hit, { gap: -1, x: 0, d: 3, floor: 2 });
  assert.deepEqual(bed.gap(b, a), hit);
  assert.equal(bed.gap({ x: 0, d: 2 }, b).gap, 0);
  assert.equal(bed.gap({ x: 1, d: 1 }, b).gap, 2);
  assert.equal(bed.gap({ x: 1, d: 3 }, { x: 1, d: 0 }).gap, 0);
  assert.equal(bed.gap({ x: 4, d: 4 }, { x: 4, d: 4 }).gap, 2);
});

Deno.test("camera_reserve and direct_ray_reserve · trace gate corners, edges and pupil rim", () => {
  close(reserve.w, 678.2);
  close(reserve.top, 146.8);
  close(reserve.bottom, 1053.2);
  const F = focus(shot.back);
  for (let i = 0; i < 64; i++) {
    const a = 2 * Math.PI * i / 64;
    const px = pupilRadius * Math.cos(a), py = pupilRadius * Math.sin(a);
    for (const u of [-18, 0, 18]) {
      for (const v of [-12, 0, 12]) {
        const p = trace(u, v, px, py, F);
        for (const [x, y] of [[p.nearX, p.nearY], [p.farX, p.farY]]) {
          assert.ok(Math.abs(x) <= reserve.w);
          const depth = room.axis - y;
          assert.ok(reserve.top <= depth && depth <= reserve.bottom);
          for (const f of [0, 0.3, 1]) {
            for (const s of [0, 0.4, room.lateral]) {
              const d = f * depth;
              assert.ok(x + s * (depth - d) <= reserve.w + room.lateral * (reserve.bottom - d));
            }
          }
        }
      }
    }
  }
});

Deno.test("the eye is clear in all four alternatives, including two blocked lighting cases", () => {
  const jobs = settings.map(({ x, depth }) => inspect(x, depth));
  assert.deepEqual(jobs.map((j) => j.state), ["clear", "review", "blocked", "blocked"]);
  assert.deepEqual(jobs.map((j) => j.grid.blocked.length), [0, 0, 0, 30]);
  for (const r of jobs) close(r.eye.gap, 296.8);
  close(jobs[0].light.gap, 188.6111111111111);
  close(jobs[1].light.gap, -57.4666666666667);
  assert.ok(jobs[1].corner.gap > 66 && jobs[2].corner.gap < -13);
  close(jobs[3].corner.gap, -133.3361436815809);
  const contact = inspect(1393.1, 100);
  close(contact.light.gap, 0);
  assert.equal(contact.state, "review");
  assert.equal(inspect(1393.11, 100).state, "clear");
  assert.equal(inspect(1393.09, 100).state, "review");
});

Deno.test("cross-check the grid against the horizontal reach at crest depth", () => {
  // The left ramp rises faster than the ray. Reaching its lip at or
  // below the crest is necessary and sufficient on this specimen.
  assert.ok((room.floor - range.depth[1]) / room.ramp > 1 / room.lateral);
  for (const x of [...range.x, 1200, 1300]) {
    for (const depth of [...range.depth, 100]) {
      const { grid, state } = inspect(x, depth);
      const lost = [];
      for (let j = 0; j < 48; j++) {
        for (let i = 0; i < 72; i++) {
          const p = trace(-17.75 + 0.5 * i, 11.75 - 0.5 * j, 0, 0, 1200);
          if (p.farX + 0.75 * (600 - p.farY - depth) > x) lost.push(j * 72 + i);
        }
      }
      assert.deepEqual(grid.blocked, lost);
      if (state === "clear") assert.equal(lost.length, 0);
    }
  }
});

Deno.test("flat_bed_ratio · compare the two amplitudes directly and keep length units consistent", () => {
  for (const length of wavelengths) {
    const k = 2 * Math.PI / length;
    const amp = (z) => 3.25 * Math.cosh(k * (z + 100)) / Math.cosh(k * 100);
    const ratio = bedRatio(100, length);
    assert.ok(ratio > 0 && ratio <= 1);
    close(ratio / (amp(-100) / amp(0)), 1);
    close(ratio / bedRatio(0.1, length / 1000), 1);
  }
  close(bedRatio(100, 20) * 1e14, 4.542202136648193);
  close(bedRatio(100, 200), 0.08626673833405443);
  close(bedRatio(100, 1000), 0.8305840383307086);
});

Deno.test("refuse holes in the bed, invalid drives of the gauge and paths beyond the section", () => {
  const a = { x: 0, d: 1 }, b = { x: 1, d: 2 };
  for (
    const stations of [[], [a], [a, a], [b, a], [a, { x: 1, d: 0 }], [a, { x: 1, d: Infinity }], [{
      x: -1e308,
      d: 1,
    }, { x: 1e308, d: 3 }]]
  ) {
    assert.throws(() => section(stations), RangeError);
  }
  const bed = section([a, b]);
  assert.throws(() => bed.gap(a, { x: NaN, d: 3 }), RangeError);
  assert.throws(() => bed.gap({ x: -1, d: 0 }, b), RangeError);
  for (const bad of [-1, 0, NaN, Infinity, "100"]) {
    assert.throws(() => bank(bad, 100), RangeError);
    assert.throws(() => bank(1500, bad), RangeError);
    assert.throws(() => bedRatio(bad, 20), RangeError);
    assert.throws(() => bedRatio(20, bad), RangeError);
  }
  assert.throws(() => bank(1100, 100));
  assert.throws(() => bank(1500, 401));
});

Deno.test("remove the bank while holding the port and illumination fixed", () => {
  const original = inspect(1200, 100), empty = control();
  assert.equal(empty.state, "clear");
  assert.equal(empty.grid.blocked.length, 0);
  assert.deepEqual(original.eye, empty.eye);
  assert.deepEqual(original.corner.card, empty.corner.card);
  assert.deepEqual(original.corner.sky, empty.corner.sky);
  assert.ok(empty.corner.gap > 0 && original.corner.gap < 0);
});
