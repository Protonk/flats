import assert from "node:assert/strict";
import { shot, trace } from "../../photography/work/camera.mjs";
import upper from "../trials/shutter.matte" with { type: "text" };
import lower from "../trials/receiver.matte" with { type: "text" };
import { advance, launch, shutter, surface } from "./launch.mjs";
import { encode, illumination, reading, seat, throughPort } from "./seat.mjs";
import { expose, span } from "./sun.mjs";
import { meter, preview, rig, take } from "./trial.mjs";

const { slit, shut, bare, receiver } = rig(upper, lower);
const camera = seat(receiver, 180, 2);
const start = launch(1);

Deno.test("same chief ray as photography, with the Garden card filling the new frame", () => {
  for (const [u, v] of [[0, 0], [18, 12], [-17, -3.25], [.5, 2.3]]) {
    const { farX, farY } = trace(u, v, 0, 0, 1);
    const { x, y } = throughPort(u, v, shot.back, shot.waterIndex);
    assert.equal(x, farX);
    assert.equal(y, farY);
    const hit = throughPort(u, v);
    assert.ok(receiver.sample(hit.x, hit.y).inWindow && hit.path >= .435);
  }
});

Deno.test("studio controls read real paint and separate direct light from steady fill", () => {
  assert.deepEqual(receiver.sample(0, 35).reflect, [.94, .94, .94]);
  assert.deepEqual(receiver.sample(0, -35).reflect, [.97, .352, .133]);
  for (const [x, expected] of [[0, 1], [99.99, 1], [100, 0], [-100, 0], [-102, 0]]) {
    assert.equal(slit.sample(x, 0).transmit[0], expected);
    assert.equal(shut.sample(x, 0).transmit[0], 0);
    assert.equal(bare.sample(x, 0).transmit[0], 1);
  }
  const sealed = take(start, shut, preview);
  assert.ok(camera.photograph(sealed, 0).every((x, i) => x === (i % 4 === 3 ? 255 : 0)));
  assert.deepEqual(camera.photograph(sealed), camera.photograph(take(launch(0), shut, preview)));
  assert.ok(take(start, bare, preview).every((r) => r.miss > 0 && r.blocked === 0));
});

Deno.test("a flat substitution freezes the picture while the launch continues", () => {
  const next = advance(start, .021);
  const frame = (state, level) => camera.photograph(take(state, slit, preview, { level }));
  const flat = frame(launch(0), false);
  assert.deepEqual(frame(start, true), flat);
  assert.deepEqual(frame(next, true), flat);
  assert.notDeepEqual(frame(start, false), frame(next, false));
});

Deno.test("restart a saved state, reorder unrelated takes, then reproduce the exposure byte for byte", () => {
  const saved = JSON.stringify(advance(start, .003));
  const run = () => {
    const state = JSON.parse(saved);
    const instants = [];
    let current = state;
    for (const dt of [.005, .011, .007]) {
      current = advance(current, dt);
      instants.push(camera.photograph(take(current, slit, preview)));
    }
    return instants;
  };
  const first = run();
  camera.photograph(take(launch(3), bare, preview));
  assert.deepEqual(run(), first);
});

Deno.test("replay sampled geometry alone, with no phase, launch state or date", () => {
  const { cells, samples } = preview;
  const dx = span / cells;
  const record = shutter(start, 1 / 125, samples).map((state) => {
    const at = surface(state);
    return Array.from({ length: cells + 1 }, (_, i) => at(i * dx - span / 2));
  });
  const replay = JSON.parse(JSON.stringify(record)).map((row) => (x) =>
    row[Math.round((x + span / 2) / dx)]
  );
  const fromWater = expose(replay, slit, preview);
  const original = take(start, slit, preview);
  assert.deepEqual(fromWater, original);
  assert.deepEqual(camera.photograph(fromWater), camera.photograph(original));
});

Deno.test("the 2 m wave takes light from one fixed ring to the other", () => {
  for (const direction of [1, -1]) {
    const green = take(launch(3, direction / 4), slit, preview)[1];
    assert.equal(illumination(green.bins, -97 * direction), 0);
    assert.ok(illumination(green.bins, 97 * direction) > .92);
  }
});

Deno.test("registered marks share illumination through a symmetric port", () => {
  const flat = take(launch(0), slit, preview);
  const chalk = reading(receiver, flat, 35), apricot = reading(receiver, flat, -35);
  assert.deepEqual(chalk.pixel, [151, 174, 179]);
  assert.deepEqual(apricot.pixel, [153, 111, 71]);
  assert.equal(chalk.path, apricot.path);
  for (let k = 0; k < 3; k++) {
    assert.ok(
      Math.abs(chalk.linear[k] / chalk.reflect[k] - apricot.linear[k] / apricot.reflect[k]) < 1e-12,
    );
  }
  const shot = take(start, slit, preview);
  assert.ok(meter(shot[1]).high > 2 && meter(shot[1]).low < .3);
  assert.ok(meter(shot[1]).centre > 1.9);
  assert.equal(encode(1.1), 255);
  assert.equal(encode(.5), 188);
  assert.equal(encode(-.1), 0);
});
