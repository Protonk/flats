import { compile } from "../../matte/work/paint.mjs";
import upper from "../../ocean-science/trials/shutter.matte" with { type: "text" };
import { launch } from "../../ocean-science/work/launch.mjs";
import { studio } from "../../ocean-science/work/studio.mjs";
import { preview, take } from "../../ocean-science/work/trial.mjs";
import { illumination } from "../../ocean-science/work/seat.mjs";

const gaps = new Set([176, 200, 224]);

export function stopFor(mm) {
  if (mm === 0) return studio.shut;
  if (!gaps.has(mm)) throw new RangeError("Choose a 176, 200, or 224 mm opening, or 0 for shut");
  const bar = 400 - mm / 2;
  const center = 200 + mm / 4;
  if (mm === 200) return studio.slit;
  const adjusted = upper
    .replace("lasso stop box 300 800 0", `lasso stop box ${bar} 800 0`)
    .replace("lay stop ink hard at -250 0", `lay stop ink hard at -${center} 0`)
    .replace("lay stop ink hard at 250 0", `lay stop ink hard at ${center} 0`);
  if (adjusted === upper) throw new Error("Could not derive shutter openings from the source matte");
  return compile(adjusted);
}

export function shadow(mm, turns, quality = preview, flat = false) {
  if (typeof flat !== "boolean") throw new TypeError("flat must be boolean");
  return take(launch(3, turns), stopFor(mm), quality, { duration: 0.008, level: flat });
}

export function rings(records) {
  if (!Array.isArray(records) || records.length !== 3 || records[1]?.nm !== 550) {
    throw new TypeError("Expected 640, 550, and 440 nm records from take");
  }
  return {
    left: illumination(records[1].bins, -97),
    centre: illumination(records[1].bins, 0),
    right: illumination(records[1].bins, 97),
  };
}
