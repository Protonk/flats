import assert from "node:assert/strict";
import iris from "../trials/iris.matte" with { type: "text" };
import sand from "../trials/sand.matte" with { type: "text" };
import tide from "../trials/tide.matte" with { type: "text" };
import { compile } from "./paint.mjs";
import { raster, scan } from "./proof.mjs";

const dial = compile(iris), currents = compile(tide), receiver = compile(sand);
const names = (point) => point.history.map((m) => m.lasso);

Deno.test("the dial editor's first edit changes transmission without moving any mark", () => {
  const enamel = compile(iris.replace("lay slit bare", "lay slit enamel"));
  const a = dial.sample(22, 0), b = enamel.sample(22, 0);
  assert.equal(dial.count, 79);
  assert.equal(enamel.count, dial.count);
  assert.deepEqual(names(a), ["drum", "track", "field", "vane", "slit"]);
  assert.deepEqual(names(a), names(b));
  assert.ok(iris.split("\n")[a.history.at(-1).line - 1].startsWith("lay slit bare"));
  assert.deepEqual(a.transmit, [1, 1, 1]);
  assert.deepEqual(b.transmit, [0.019, 0.61, 0.52]);
  assert.deepEqual(b.reflect, [0.041, 0.24, 0.23]);
  const detail = { x: 28, y: 3, span: 0.5 };
  const options = { size: 8, grid: 2, detail, receiver };
  const paper = raster(receiver, "reflect", options).pixels;
  assert.deepEqual(raster(dial, "shadow", options).pixels, paper);
  const stained = raster(enamel, "shadow", options).pixels;
  for (let i = 0; i < stained.length; i++) {
    if (i % 4 !== 3) assert.ok(stained[i] < paper[i]);
  }
});

Deno.test("two currents preserves the history even where the last coat covers it", () => {
  assert.equal(currents.count, 25);
  const cut = currents.sample(13, 1);
  assert.deepEqual(names(cut), ["swell", "ribbon", "fall", "eddy", "ribbon", "vein"]);
  assert.deepEqual(cut.transmit, [1, 1, 1]);
  const moon = currents.sample(-29, 19);
  assert.deepEqual(names(moon), ["eddy", "moon"]);
  assert.deepEqual(moon.reflect, [0.73, 0.24, 0.0495]);
});

Deno.test("a detail can stop between scanlines, or finish exactly as a printed proof", () => {
  const options = { size: 6, detail: { x: 13, y: 1, span: 8 }, receiver };
  const interrupted = scan(currents, "shadow", options);
  assert.equal(interrupted.next().value, 1 / 6);
  assert.equal(interrupted.return().done, true);
  assert.equal(interrupted.next().value, undefined);
  const rows = scan(currents, "shadow", options);
  for (let i = 1; i <= 6; i++) assert.equal(rows.next().value, i / 6);
  assert.deepEqual(rows.next().value, raster(currents, "shadow", options));
  for (const detail of [{ x: NaN, span: 2 }, { y: Infinity, span: 1 }, { span: 0 }, {}]) {
    assert.throws(() => raster(currents, "reflect", { detail }), RangeError);
  }
});
