import { sheet } from "./work/card.mjs";
import { contact } from "./work/contact.mjs";
import { waves } from "./work/ripples.mjs";
import { section } from "./work/section.mjs";

const [page, flag] = Deno.args;
const check = flag === "--check";
if (!["bench", "crossing"].includes(page) || Deno.args.length !== 1 + Number(check)) {
  throw new Error("Expected print.sh [--check]");
}
const js = await new Response(Deno.stdin.readable).text();
const template = Deno.readTextFileSync("work/" + page + ".html");
const entry = '<script type="module" src="' + page + '.mjs"></script>';
if (!js.trim() || !template.includes(entry) || /<\/script/i.test(js)) {
  throw new Error("Cannot embed the bench. Run sh print.sh from ocean science.");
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
plate(page + ".html", template.replace(entry, () => "<script>\n" + js + "</script>"));
if (page === "bench") {
  plate("card.svg", sheet());
  plate("ripples.svg", waves(3));
} else {
  plate("section.svg", section());
  for (const [name, bytes] of contact()) plate(name, bytes);
}
