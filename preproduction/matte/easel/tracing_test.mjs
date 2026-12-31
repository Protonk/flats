import assert from "node:assert/strict";
import { hang, tickets } from "../../sets/easel/easel.mjs";
import { encode } from "../work/proof.mjs";
import { gate, local, probe, raster } from "./trace.mjs";

const blue = `matte 1
face FAR front
window 400 232
pigment blue reflect 0 .5 1 transmit 0 0 0
fill sky solid blue
lasso sea box 400 232 0
edge cut sharp
lay sea sky cut at 0 0`;
const strokes = `matte 1
face NEAR front
window 100 58
pigment rose reflect .5 .1 0 transmit .5 .25 .75
fill pink solid rose
lasso dot disc 1
edge cut sharp
lay dot pink cut at 3 2
lay dot pink cut at -7 2`;

Deno.test("the same point in two scales with Y up on both faces", () => {
  const first = hang(tickets.home, strokes, blue);
  assert.deepEqual(local(first.near, 500, 255), [2, 1.5]);
  assert.deepEqual(local(first.far, 500, 255), [8, 6]);
  for (const face of [first.near, first.far, hang(tickets.recut, strokes, blue).near]) {
    for (const [u, v] of [[0, 0], [480, 270], [960, 540], [137.25, 419.5]]) {
      const [x, y] = gate(face, ...local(face, u, v));
      assert(Math.abs(x - u) < 1e-10 && Math.abs(y - v) < 1e-10);
    }
  }
});

Deno.test("the recut carries two dabs left, only the repainted dab returns", () => {
  const moved = hang(tickets.recut, strokes, blue);
  const reply = hang(tickets.recut, strokes.replace("at 3", "at 7"), blue);
  assert.deepEqual(moved.delivery, reply.delivery);
  assert.deepEqual(gate(moved.near, 3, 2), [470, 250]);
  assert.deepEqual(gate(reply.near, 7, 2), [510, 250]);
  assert.deepEqual(gate(reply.far, 12, 8), [510, 250]);
  assert.deepEqual(probe(moved, 510, 250).linear, [0, .5, 1]);
  assert.deepEqual(probe(reply, 510, 250).linear, [.5, .225, .75]);
  assert.deepEqual(probe(reply, 370, 250).linear, [.5, .225, .75]);
  assert.deepEqual(probe(reply, 410, 250).linear, [0, .5, 1]);
  assert.equal(probe(reply, 941, 250).near.inWindow, false);
});

Deno.test("flat pair through a coloured coat, integrate before encoding", () => {
  const pair = hang(tickets.home, strokes.replace("disc 1", "disc 19"), blue);
  const { pixels } = raster(pair, "pair", 80, 2);
  for (const [i, j] of [[0, 0], [40, 20], [55, 18], [30, 35], [79, 44]]) {
    const point = (dx, dy) => probe(pair, 12 * i + dx, 12 * j + dy).linear;
    const sum = [point(3, 3), point(3, 9), point(9, 3), point(9, 9)];
    for (let k = 0; k < 3; k++) {
      assert.equal(pixels[4 * (80 * j + i) + k], encode(sum.reduce((a, p) => a + p[k], 0) / 4));
    }
  }
  for (
    const [view, bands] of [
      ["near", [.5, .1, 0]],
      ["far", [0, .5, 1]],
      ["through", [.5, .25, .75]],
    ]
  ) {
    const a = raster(pair, view, 80, 1).pixels;
    const start = 4 * (22 * 80 + 40);
    assert.deepEqual([...a.slice(start, start + 4)], [...bands.map(encode), 255]);
  }
});
