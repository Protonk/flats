// Fixed comparisons for the department's plates. All coordinates are in mm.
import iris from "./trials/iris.matte" with { type: "text" };
import sand from "./trials/sand.matte" with { type: "text" };
import tide from "./trials/tide.matte" with { type: "text" };
import { compile } from "./work/paint.mjs";
import { raster, shift } from "./work/proof.mjs";

const dial = compile(iris), receiver = compile(sand);
function trace(label, upper, x, y) {
  const p = upper.sample(x, y);
  const q = receiver.sample(x + shift.x, y + shift.y);
  const returned = p.transmit.map((t, i) => t * q.reflect[i]);
  const format = (v) => v.map((n) => n.toFixed(4)).join(" ");
  console.log(label, "·", p.history.map((m) => m.lasso).join(" → "));
  console.log(`  (${x}, ${y}) reflects ${format(p.reflect)} and transmits ${format(p.transmit)}`);
  console.log(`  (${q.x}, ${q.y}) on sand returns ${format(returned)}`);
}
console.log("Unit lamp · 640, 550, 440 nm");
trace("Open slot", dial, 22, 0);
trace("Enamel slot", compile(iris.replace("lay slit bare", "lay slit enamel")), 22, 0);
trace("Moon", compile(tide), -29, 19);

// Compare encoded RGB at the same pixel addresses, ignoring the opaque alpha.
const { width, height, pixels } = raster(dial, "reflect", { grid: 4 });
console.log(`Dial · ${width} × ${height} · difference from 4 × 4 in display levels`);
for (const grid of [1, 2, 3]) {
  const other = raster(dial, "reflect", { grid }).pixels;
  let count = 0, peak = 0, where = 0;
  for (let i = 0; i < pixels.length; i += 4) {
    let d = 0;
    for (let k = i; k < i + 3; k++) d = Math.max(d, Math.abs(pixels[k] - other[k]));
    if (d >= 16) count++;
    if (d > peak) {
      peak = d;
      where = i / 4;
    }
  }
  const x = where % width, y = Math.floor(where / width);
  console.log(
    `${grid} × ${grid} · ${count} pixels differ by at least 16 · peak ${peak} at (${x}, ${y})`,
  );
}
