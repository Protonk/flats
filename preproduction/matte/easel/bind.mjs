import { Buffer } from "node:buffer";
import { boards } from "./studies.mjs";

const check = Deno.args[0] === "--check";
const source = await new Response(Deno.stdin.readable).text();
const paper = Deno.readTextFileSync("table.html");
const entry = '<script type="module" src="table.mjs"></script>';
if (!source.trim() || !paper.includes(entry) || /<\/script/i.test(source)) {
  throw new Error("Use sh print.sh from the easel");
}
const pictures = {};
for (const id of [...Object.keys(boards), "longer", "rubbed", "tooth", "quieter"]) {
  pictures[id] = Buffer.from(Deno.readFileSync("plates/" + id + ".png")).toString("base64");
}
const table = paper.replace(
  entry,
  () =>
    '<script type="application/json" id="images">' + JSON.stringify(pictures) +
    "</script>\n<script>\n" + source + "</script>",
);
const path = "plates/table.html";
if (check) {
  if (Deno.readTextFileSync(path) !== table) throw new Error("Stale matte table");
} else Deno.writeTextFileSync(path, table);
console.log(check ? "Checked" : "Printed", path);
