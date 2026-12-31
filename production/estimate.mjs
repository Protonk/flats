// Time the original card study. This check saves no frames and plays no film.
import assert from "node:assert/strict";
import { print } from "../preproduction/ocean-science/work/trial.mjs";
import { orders } from "../preproduction/sets/work/orders.mjs";
import { inspect } from "../preproduction/sets/work/book.mjs";
import { exposeRings } from "../preproduction/sets/work/rings.mjs";
import { photo } from "../preproduction/sets/work/print.mjs";
import { ticket } from "../preproduction/sets/work/stock.mjs";
import { lock, resolve } from "../preproduction/sets/work/train.mjs";

const plates = new URL("../preproduction/sets/plates/", import.meta.url);

// A shop ticket alone would label the spoiled and corrected settings alike.
function check(name, expected) {
  const { report } = inspect(orders[name], print);
  const saved = JSON.parse(Deno.readTextFileSync(new URL(name + "/inspection.json", plates)));
  assert.equal(report.status, expected, name);
  assert.equal(saved.status, expected, name);
  const slip = ticket(report);
  assert.equal(slip, Deno.readTextFileSync(new URL(name + "/ticket.txt", plates)));
  return slip;
}
assert.equal(check("spoiled", "missed-light"), check("rings", "pass"));

// Rebuild from the order. Compare two frames to the departmental prints.
const { d, side, slide } = resolve(lock(orders.rings));
const reference = new Map([[6, "quarter"], [18, "three-quarter"]]);
let bytes = 0;
const start = performance.now();
for (let frame = 0; frame < 24; frame++) {
  const image = photo(exposeRings(d, side, slide, frame / 24, print));
  bytes += image.byteLength;
  if (reference.has(frame)) {
    const path = new URL("rings/" + reference.get(frame) + ".png", plates);
    assert.deepEqual(new Uint8Array(image), Deno.readFileSync(path), "Check frame " + frame);
  }
}
const elapsed = (performance.now() - start) / 1000;
console.log("Rings · 24 stills · frames 6 and 18 match · no footage saved");
console.log(`${elapsed.toFixed(2)} s to expose and encode · ${bytes} PNG bytes`);
