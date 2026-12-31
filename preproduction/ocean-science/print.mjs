import { sheet } from "./work/card.mjs";
import { waves } from "./work/ripples.mjs";

if (Deno.args.length > 1 || (Deno.args.length && Deno.args[0] !== "--check")) {
  throw new Error("Expected print.sh [--check]");
}
const js = await new Response(Deno.stdin.readable).text();
const template = Deno.readTextFileSync("work/bench.html");
const entry = '<script type="module" src="bench.mjs"></script>';
if (!js.trim() || !template.includes(entry) || /<\/script/i.test(js)) {
  throw new Error("Cannot embed the bench. Run sh print.sh from ocean science.");
}
const plates = {
  "card.svg": sheet(),
  "ripples.svg": waves(3),
  "bench.html": template.replace(entry, () => "<script>\n" + js + "</script>"),
};
for (const [name, contents] of Object.entries(plates)) {
  const file = new URL("./plates/" + name, import.meta.url);
  if (Deno.args.includes("--check")) {
    if (Deno.readTextFileSync(file) !== contents) throw new Error("Stale plate " + name);
    console.log("Checked", name);
  } else {
    Deno.writeTextFileSync(file, contents);
    console.log("Printed", name);
  }
}
