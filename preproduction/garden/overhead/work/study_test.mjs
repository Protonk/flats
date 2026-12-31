import assert from "node:assert/strict";
import { cuts, crossing, hang, print, probe } from "./study.mjs";
import { orders } from "../../../sets/work/orders.mjs";
import lip from "./lip.matte" with { type: "text" };

const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-10, a + " vs " + b);

Deno.test("intersect the actual underside at the predicted point on all four returns", () => {
  const stages = Object.values(cuts).map((order) => hang(order));
  for (const dx of [-.41, 0, .41]) {
    for (const origin of [-4, 0, 4]) {
      const hits = stages.map((stage) => {
        const hit = crossing(stage, origin, .3, 16, dx, .14);
        const { vertices, gap, hinge } = stage.report.shop;
        // Independent interpolation along the transformed underside, in world mm.
        const [right, left] = vertices.lipWorld.slice(5, 7);
        const t = (hit.x - vertices.lipLocal[6][0]) / (2 * stage.k);
        close(left[0] + t * (right[0] - left[0]), origin + dx * (16 - hit.z));
        close(left[1] + t * (right[1] - left[1]), hit.z);
        close(hit.y, .3 + .14 * (16 - hit.z));
        close(gap.minimumMm, .55);
        close(hinge.worldMm[0], 59.85);
        return hit;
      });
      close(hits[1].x - hits[0].x, 2);
      close(hits[2].x - hits[0].x, 1.9);
      close(hits[3].x - hits[0].x, 2.5);
      for (const hit of hits) close(hit.z, hits[0].z);
    }
  }
});

Deno.test("the fixed pupil trades the apricot eye for the chalk stroke", () => {
  for (const [name, order] of Object.entries(cuts)) {
    const stage = hang(order);
    for (const count of [1, 64, 4096]) {
      const chalk = probe(stage, 0, 0, count);
      const apricot = probe(stage, -2.62, 0, count);
      assert.equal(chalk.centre.lastLower, "tick");
      assert.equal(apricot.centre.lastLower, "point");
      assert.equal(chalk.seen, name === "shelf" ? 0 : count);
      assert.equal(apricot.seen, name === "shelf" || name === "ink" ? count : 0);
      assert.equal(apricot.centre.toSand, name === "ink" ? 0 : 1);
      assert.equal(chalk.centre.toSand, 1);
    }
  }
});

Deno.test("a paint control and a cut control give different answers", () => {
  const before = hang(cuts.shelf), after = hang(cuts.returned);
  const options = { width: 128 };
  const bare = { ...options, bare: true };
  assert.notDeepEqual(print(before, options), print(after, options));
  assert.deepEqual(print(before, bare), print(after, bare));
  assert.equal(probe(before, 0, 0, 64, bare).seen, 64);
  const wider = hang(cuts.shelf.replace("WIDTH 24", "WIDTH 28"));
  assert.deepEqual(print(before, options), print(wider, options));
  assert.notEqual(wider.report.shop.request.lip.widthMm, before.report.shop.request.lip.widthMm);
  const repeat = hang(cuts.shelf.replace("dip 1", "dip 2\nADVANCE dip -1"));
  assert.deepEqual(print(before, options), print(repeat, options));
});

Deno.test("refused geometry, unsupported lock and bad paint stay off the gate", () => {
  assert.throws(() => hang(orders.rejected), /N020/);
  assert.throws(() => hang(cuts.shelf.replace("dip 1", "dip 91")), /unsupported/);
  assert.throws(() => hang(cuts.shelf.replace("WIDTH 24", "WIDTH 16")), /bevel/);
  assert.throws(() => hang(cuts.shelf, lip.replace("back", "front")), /underside/);
  assert.throws(() => hang(orders.rings), /Shelf/);
  assert.throws(() => print(hang(cuts.shelf), { width: 20 }), /dimensions/);
});
