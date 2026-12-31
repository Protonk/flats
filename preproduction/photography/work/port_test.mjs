import assert from "node:assert/strict";
import { focus, pupil, shot, trace } from "./camera.mjs";
import { sight } from "./port.mjs";

Deno.test("extend the wet ray to both original paintings and recover the camera trace", () => {
  for (const plane of [focus(shot.front), focus(shot.back)]) {
    for (const [px, py] of pupil(64)) {
      for (const [x, y] of [[0, 0], [-18, 12], [15, 9]]) {
        const eye = sight(x, y, px, py, plane);
        const check = trace(x, y, px, py, plane);
        for (const [axis, depth, value] of [
          ["x", shot.front, check.nearX], ["y", shot.front, check.nearY],
          ["x", shot.back, check.farX], ["y", shot.back, check.farY],
        ]) assert.ok(Math.abs(eye[axis] + eye["d" + axis] * depth - value) < 1e-10);
      }
    }
  }
});
