// Build the drawing room stills from editable inputs only.
import { boards, study } from "./studies.mjs";
import { longer, quieter, rubbed, tooth } from "./returns.mjs";
import { openStudy, readNote } from "./notes.mjs";
import { plate } from "./plate.mjs";
import { tickets } from "../../sets/easel/easel.mjs";
import { bleed } from "./trace.mjs";

const [command, file, directory] = Deno.args;
const check = command === "--check", trial = command === "--trial";
if (
  !(Deno.args.length === 0 || (check && Deno.args.length === 1) ||
    (trial && Deno.args.length === 3))
) {
  throw new Error("Use plates.mjs [--check | --trial ORDER.json NEW_DIRECTORY]");
}
const output = new URL("./plates/", import.meta.url);
function emit(name, value) {
  const path = trial ? directory + "/" + name : new URL(name, output);
  const bytes = typeof value === "string" ? new TextEncoder().encode(value) : value;
  if (check) {
    const old = Deno.readFileSync(path);
    if (old.length !== bytes.length || !old.every((v, i) => bytes[i] === v)) {
      throw new Error("Stale easel print " + name);
    }
  } else Deno.writeFileSync(path, bytes, { createNew: trial });
  console.log(check ? "Checked" : "Printed", name);
}

const orders = trial ? { trial: JSON.parse(Deno.readTextFileSync(file)) } : {
  ...Object.fromEntries(Object.keys(boards).map((id) => [id, study(id)])),
  longer: longer(),
  rubbed: rubbed(),
  tooth: tooth(),
  quieter: quieter(),
};
const book = {
  drawing: "960 × 540, 10 and 2.5 drawing pixels/mm on near and far",
  sampling: "2 × 2 cell centres per pixel. Notes sampled once per 4 × 4 drawing pixels.",
  readings: {},
};
for (const [name, order] of Object.entries(orders)) {
  const pair = openStudy(order);
  const placement = (face) => ({
    stop: face.stop,
    centreMm: [face.centreX, face.centreY, face.centreZ],
    marks: face.count,
    windowMm: [face.width, face.height],
    bleedPixels: bleed(face),
  });
  book.readings[name] = {
    board: order.board,
    ticket: order.ticket,
    gapMm: pair.gapMm,
    near: placement(pair.near),
    far: placement(pair.far),
    notes: order.notes.map((note) => readNote(pair, note)),
  };
  const image = plate(pair);
  if (trial) Deno.mkdirSync(directory);
  emit(name + ".png", image);
}
if (!trial) {
  const tight = { ...study("garden-B"), ticket: tickets.refused };
  try {
    openStudy(tight);
  } catch (error) {
    if (!(error instanceof RangeError) || !error.message.includes("bevel on FAR")) throw error;
    book.refusal = { ticket: tight.ticket, reason: error.message };
  }
  if (!book.refusal) throw new Error("Check the rounded corner again");
}
emit("readings.json", JSON.stringify(book, null, 2) + "\n");
