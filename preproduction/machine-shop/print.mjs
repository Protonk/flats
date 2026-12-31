import { limits, rise, stock, tilts } from "./work/trial.mjs";
import { clearance, cuts } from "./work/draw.mjs";
import { bridge } from "./work/bridge.mjs";
import { readTicket } from "./reader.mjs";

if (Deno.args.length > 1 || (Deno.args.length && Deno.args[0] !== "--check")) {
  throw new Error("Expected print.sh [--check]");
}
// Inline the local modules so a visitor can open the inspection file directly.
const script = await new Response(Deno.stdin.readable).text();
const page = Deno.readTextFileSync("work/bench.html");
const entry = '<script type="module" src="bench.mjs"></script>';
if (!script.trim() || !page.includes(entry) || /<\/script/i.test(script)) {
  throw new Error("Could not embed the bench. Run sh print.sh from the shop.");
}
const pages = {
  "bridge.svg": bridge(readTicket(Deno.readTextFileSync("trials/panel.txt"), { shop: true })),
  "cuts.svg": cuts(stock, limits),
  "clearance.svg": clearance(stock, limits, rise, tilts),
  "bench.html": page.replace(entry, () => "<script>\n" + script + "</script>"),
};
for (const [name, drawing] of Object.entries(pages)) {
  const file = new URL(`./inspection/${name}`, import.meta.url);
  if (Deno.args.includes("--check")) {
    if (Deno.readTextFileSync(file) !== drawing) throw new Error("Stale drawing " + name);
    console.log("Checked", name);
  } else {
    Deno.writeTextFileSync(file, drawing);
    console.log("Printed", name);
  }
}
