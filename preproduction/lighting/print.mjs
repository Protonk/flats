import { pictures } from "./work/print.mjs";
import { section } from "./work/section.mjs";

const check = Deno.args.includes("--check");
if (Deno.args.length !== Number(check)) throw new Error("Expected print.sh [--check]");
const js = await new Response(Deno.stdin.readable).text();
const template = Deno.readTextFileSync("work/bench.html");
const entry = '<script type="module" src="bench.mjs"></script>';
if (!js.trim() || !template.includes(entry) || /<\/script/i.test(js)) {
  throw new Error("Cannot embed the lighting bench. Run sh print.sh from Lighting.");
}

function plate(name, data) {
  const bytes = typeof data === "string" ? new TextEncoder().encode(data) : data;
  const file = new URL("./plates/" + name, import.meta.url);
  if (check) {
    const prev = Deno.readFileSync(file);
    if (prev.length !== bytes.length || !prev.every((b, i) => bytes[i] === b)) {
      throw new Error("Stale plate " + name);
    }
    console.log("Checked", name);
  } else {
    Deno.writeFileSync(file, bytes);
    console.log("Printed", name);
  }
}
plate("bench.html", template.replace(entry, () => "<script>\n" + js + "</script>"));
plate("section.svg", section());
for (const [name, data] of pictures()) plate(name, data);
