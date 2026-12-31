// All paths passed by the operator are relative to the working directory.
import { cuts, hang, print, probe, rig } from "./work/study.mjs";
import { ticket } from "../../sets/work/stock.mjs";

const [command, source, output] = Deno.args;
const check = command === "--check", trial = command === "--trial";
if (!(Deno.args.length === 0 || (check && Deno.args.length === 1) ||
    (trial && Deno.args.length === 3))) {
  throw new Error("Use print.mjs [--check | --trial ORDER.set NEW_DIRECTORY]");
}
const root = new URL("./plates/", import.meta.url);
function emit(name, value) {
  const path = trial ? output + "/" + name : new URL(name, root);
  const data = typeof value === "string" ? new TextEncoder().encode(value) : value;
  if (check) {
    const old = Deno.readFileSync(path);
    if (old.length !== data.length || !old.every((b, i) => b === data[i])) {
      throw new Error("Stale Garden plate " + name);
    }
  } else Deno.writeFileSync(path, data, { createNew: trial });
  console.log(check ? "Checked" : "Printed", name);
}
const jobs = trial ? { trial: Deno.readTextFileSync(source) } : cuts;
const book = { units: "mm", rig, sampling: "960 × 540, 4 × 4 film points, two pupil rays each. Sparse control 2 × 2.", cuts: {} };
for (const [name, order] of Object.entries(jobs)) {
  const stage = hang(order);
  if (trial) Deno.mkdirSync(output);
  const { report } = stage;
  const { delivery, gap, hinge } = report.shop;
  const readings = (x) => probe(stage, x, 0, 4096);
  book.cuts[name] = {
    order, request: ticket(report), delivery, gap, hinge,
    eyeFilmX: -2.62, apricot: readings(-2.62), chalkFilmX: 0, chalk: readings(0),
  };
  emit(name + ".png", print(stage, { grid: 4 }));
  if (name === "shelf") {
    emit("sparse.png", print(stage));
    emit("bare.png", print(stage, { bare: true, grid: 4 }));
    emit("lip.png", print(stage, { lipOnly: true, grid: 4 }));
  }
}
emit("readings.json", JSON.stringify(book, null, 2) + "\n");
