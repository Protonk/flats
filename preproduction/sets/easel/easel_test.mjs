import assert from "node:assert/strict";
import { hang, tickets } from "./easel.mjs";

const near = `matte 1
face NEAR front
window 100 58
pigment white reflect 1 1 1 transmit 0 0 0
lasso dot disc 0.2
fill chalk solid white
edge crisp sharp
lay dot chalk crisp at 1 2`;
const far = near.replace("NEAR", "FAR").replace("100 58", "400 232");

Deno.test("one pair of stops, two cuts, one wandering dot", () => {
  assert.equal(tickets.home.replace("X108", "X116"), tickets.recut);
  assert.equal(tickets.home.replace("X408 Y240", "X401 Y233"), tickets.refused);
  const first = hang(tickets.home, near, far);
  const next = hang(tickets.recut, near, far);
  assert.deepEqual([first.near.centreX, next.near.centreX], [0, -4]);
  for (const run of [first, next]) {
    assert.equal(run.far.centreX, 0);
    assert.equal(run.gapMm, 8);
    for (const face of [run.near, run.far]) {
      const blank = run.delivery.parts[face.face.name];
      const centre = [face.centreX, face.centreY, face.centreZ];
      assert.deepEqual(blank.features.knee.map((v, i) => v + centre[i]), face.stop);
      assert.deepEqual(face.origin, [0, 0, 1]);
      assert.deepEqual(face.sample(1, 2).reflect, [1, 1, 1]);
      const ink = new Float64Array(6);
      face.read(1, 2, ink);
      assert.deepEqual([...ink], [1, 1, 1, 0, 0, 0]);
    }
  }
  // The same point on the rule now falls on clear stock.
  assert.deepEqual(next.near.sample(1 - next.near.centreX, 2).transmit, [1, 1, 1]);
  const restored = hang(tickets.home, near, far);
  assert.deepEqual(restored.delivery, first.delivery);
  assert.equal(restored.near.centreX, 0);
});

Deno.test("changing just the bevel moves the bearing, even with the old span", () => {
  const order = tickets.home.replace("NEAR W0.15", "NEAR W1/4");
  const run = hang(order, near, far);
  assert.ok(Math.abs(run.near.centreX - 0.10) < 1e-12);
  assert.equal(run.near.inset, 0.25);
  assert.equal(run.far.centreX, 0);
});

Deno.test("reject the tight corner even with the only ink near the centre of the sheet", () => {
  assert.throws(() => hang(tickets.refused, near, far), /full paint window.*FAR/);
  const spoiled = tickets.home.replace("R3", "R0.5");
  assert.throws(() => hang(spoiled, near, far), { line: "N010", code: "cut-rejected" });
});

Deno.test("separate the full stock even in clear margins", () => {
  const recut = (t) => tickets.home.replace("R3 T2\nN030", "R6 T" + t + "\nN030");
  assert.equal(hang(recut(9), near, far).gapMm, 1);
  assert.throws(() => hang(recut(10), near, far), /step/);
  assert.throws(() => hang(recut(11), near, far), /step/);
});

Deno.test("refuse swapped plates, wrong side or window, extra stock and pose corrections", () => {
  assert.throws(() => hang(tickets.home, far, near), /NEAR front/);
  assert.throws(() => hang(tickets.home, near.replace("front", "back"), far), /NEAR front/);
  assert.throws(() => hang(tickets.home, near, far.replace("232", "231")), /400 232/);
  assert.throws(
    () => hang(tickets.home.replace("RECT NEAR X108 Y66 R3", "ELLIPSE NEAR X108 Y66"), near, far),
    /loose RECT NEAR/,
  );
  const extra = tickets.home.replace("N050", "N045 DISC DOT D48 T2\nN046 BEVEL DOT W0.15 A45\nN050");
  assert.throws(() => hang(extra, near, far), /two loose blanks/);
  assert.throws(() => hang(tickets.home, near, far, { centreX: 0 }), /only the ticket/);
});
