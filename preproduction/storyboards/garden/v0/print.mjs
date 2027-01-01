import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { garden } from "./garden.mjs";
import { dishes, studies } from "./hands.mjs";

const [studio, dir, size = "fine", ...ids] = Deno.args;
if (!dir) {
  throw Error("Pass the studio/boards directory and an output directory");
}
const { paint, hang } = await import(
  pathToFileURL(resolve(studio, "painting.js")).href
);
const { linen } = await import(
  pathToFileURL(resolve(studio, "membrane.js")).href
);
const factor = { fine: 4, proof: 2, coarse: 1 }[size];
if (!Number.isInteger(factor)) throw Error("Choose fine, proof or coarse");
let drawing, field;
for (const id of ids.length ? ids : Object.keys(studies)) {
  const trial = id === "thin";
  const hand = trial ? "props" : id;
  if (!Object.hasOwn(studies, hand)) {
    throw Error("Choose props, hedge, paving or thin");
  }
  const study = structuredClone(studies[hand]);
  if (trial) {
    // Put only the original fine brush back in the completed drawing.
    Object.assign(
      study.layers.find((layer) => layer.name === "fine supports"),
      {
        pitch: 12,
        length: 57,
        width: 2.4,
        body: .75,
        tint: 1,
        minWeight: .16,
        resist: .38,
        blend: .22,
      },
    );
  }
  const painting = paint(
    { ...study, linen },
    garden,
    factor,
    { mixDip: dishes(hand), compare: id === "props" },
  );
  const record = hang(dir, id, painting, factor, !trial);
  drawing ??= record.drawing;
  field ??= record.field;
  if (field !== record.field) throw Error("The sheet moved between sittings");
  if (drawing !== record.drawing) {
    throw Error("The drawing changed between sittings");
  }
}
