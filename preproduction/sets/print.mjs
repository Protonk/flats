import { orders } from "./work/orders.mjs";
import { plates } from "./work/print.mjs";

const check = Deno.args.includes("--check");
if (Deno.args.length !== Number(check)) throw new Error("Use sh print.sh [--check]");

function emit(path, data) {
  const file = new URL("./plates/" + path, import.meta.url);
  const bytes = typeof data === "string" ? new TextEncoder().encode(data) : data;
  if (check) {
    const old = Deno.readFileSync(file);
    if (old.length !== bytes.length || !old.every((b, i) => b === bytes[i])) {
      throw new Error("Stale print " + path);
    }
  } else Deno.writeFileSync(file, bytes);
}

const template = Deno.readTextFileSync("work/bench.html");
const js = await new Response(Deno.stdin.readable).text();
const entry = '<script type="module" src="bench.mjs"></script>';
if (!js.trim() || !template.includes(entry) || /<\/script/i.test(js)) {
  throw new Error("Check the bundle");
}
emit("bench.html", template.replace(entry, () => "<script>\n" + js + "</script>"));

for (const [name, source] of Object.entries(orders)) {
  const { files, status } = plates(source);
  if (!check) Deno.mkdirSync(new URL("./plates/" + name + "/", import.meta.url), { recursive: true });
  for (const [path, data] of Object.entries(files)) {
    // Keep orders in trials/. All three ring fits yield that same order.
    if (path === "order.set") continue;
    if (path === "proposed.set") {
      if (data !== orders.rings) throw new Error("The reference fit changed");
      continue;
    }
    if (path === "gears.svg" && name !== "rings") continue;
    emit(name + "/" + path, data);
  }
  console.log((check ? "Checked " : "Printed ") + name + " · " + status);
}
