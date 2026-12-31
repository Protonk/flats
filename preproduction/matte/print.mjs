import { compile } from "./work/paint.mjs";
import { print } from "./work/print.mjs";
import { views } from "./work/proof.mjs";

const check = Deno.args.includes("--check");
if (Deno.args.length !== Number(check)) throw new Error("Expected print.sh [--check]");
const js = await new Response(Deno.stdin.readable).text();
const page = Deno.readTextFileSync("work/bench.html");
const entry = '<script type="module" src="bench.mjs"></script>';
if (!js.trim() || !page.includes(entry) || /<\/script/i.test(js)) {
  throw new Error("Cannot embed the bench. Run sh print.sh from the matte department.");
}

function plate(name, bytes) {
  const file = new URL("./plates/" + name, import.meta.url);
  if (check) {
    const previous = Deno.readFileSync(file);
    if (previous.length !== bytes.length || !previous.every((v, i) => bytes[i] === v)) {
      throw new Error("Stale plate " + name);
    }
  } else Deno.writeFileSync(file, bytes);
  console.log(check ? "Checked" : "Printed", name);
}

const sources = {}, mattes = {};
for (const id of ["iris", "tide", "sand"]) {
  sources[id] = Deno.readTextFileSync("trials/" + id + ".matte");
  mattes[id] = compile(sources[id]);
}
const data = JSON.stringify(sources).replaceAll("<", "\\u003c");
const html = page.replace(
  entry,
  () =>
    '<script type="application/json" id="sources">' + data + "</script>\n<script>\n" + js + "</script>",
);
plate("bench.html", new TextEncoder().encode(html));
plate("sand.png", print(mattes.sand, "reflect"));
for (const id of ["iris", "tide"]) {
  for (const view of views) {
    plate(id + "-" + view + ".png", print(mattes[id], view, { receiver: mattes.sand }));
  }
}
