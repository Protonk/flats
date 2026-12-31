import { settings } from "./work/trial.mjs";
import { inspect } from "./work/section.mjs";
import { plate } from "./work/draw.mjs";

const check = Deno.args.includes("--check");
if (Deno.args.length !== Number(check)) throw new Error("Use sh print.sh [--check]");
const page = Deno.readTextFileSync("work/bench.html");
const script = await new Response(Deno.stdin.readable).text();
const entry = '<script type="module" src="bench.mjs"></script>';
if (!script.trim() || !page.includes(entry) || /<\/script/i.test(script)) {
  throw new Error("Cannot embed the bench. Run the Civil Engineering print.sh.");
}
const { x, depth } = settings.at(-1);
const pages = {
  "section.svg": plate(inspect(x, depth)),
  "bench.html": page.replace(entry, () => "<script>\n" + script + "</script>"),
};
for (const [name, drawing] of Object.entries(pages)) {
  const path = new URL("plates/" + name, import.meta.url);
  if (check) {
    if (Deno.readTextFileSync(path) !== drawing) throw new Error("Stale drawing " + name);
  } else Deno.writeTextFileSync(path, drawing);
  console.log(check ? "Checked" : "Printed", name);
}
