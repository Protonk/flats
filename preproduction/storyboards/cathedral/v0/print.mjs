// The printer and the sealed comparison use the same studio as Garden.
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { cathedral } from "./cathedral.mjs";
import { dishes, studies } from "./hands.mjs";

const [studio, dir, size = "fine", ...ids] = Deno.args;
if (!dir) throw Error("Pass the studio/boards directory and an output directory");
const factor = { fine: 4, proof: 2, coarse: 1 }[size];
if (!Number.isInteger(factor)) throw Error("Choose fine, proof or coarse");
const fromStudio = (file) => import(pathToFileURL(resolve(studio, file)).href);
const { paint, hang } = await fromStudio("painting.js");
const { linen } = await fromStudio("membrane.js");
let drawing, field;
for (const id of ids.length ? ids : Object.keys(studies)) {
  const trial = id === "covered";
  const hand = trial ? "01" : id;
  if (!Object.hasOwn(studies, hand)) throw Error("Choose 01, 02, 03 or covered");
  const painting = paint(
    { ...studies[hand], linen },
    (put) => cathedral(put, trial),
    factor,
    { mixDip: dishes(hand), compare: id === "01" },
  );
  const record = hang(dir, id, painting, factor, !trial);
  field ??= record.field;
  if (field !== record.field) throw Error("The sheet moved between sittings");
  // A second version of the gallery is kept behind the key.
  if (trial) continue;
  drawing ??= record.drawing;
  if (drawing !== record.drawing) throw Error("The drawing changed between sittings");
}
