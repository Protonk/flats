import { compile } from "./work/paint.mjs";
import { print } from "./work/print.mjs";
import { views } from "./work/proof.mjs";

const usage = `Usage:
  matte.mjs check FILE
  matte.mjs probe FILE X Y
  matte.mjs print FILE reflect|transmit|absorb OUT.png
  matte.mjs print FILE shadow OUT.png RECEIVER`;

function load(file) {
  try {
    return compile(Deno.readTextFileSync(file));
  } catch (error) {
    throw new Error(file + ": " + error.message);
  }
}

function run([action, file, ...args]) {
  if (action === "--help") return console.log(usage);
  if (!file) throw new Error(usage);
  if (action === "check" && !args.length) {
    const { face, width, height, count } = load(file);
    console.log(file, "·", face.name, face.side, "·", width, "×", height, "mm ·", count, "marks");
  } else if (action === "probe" && args.length === 2 && args.every((s) => s.trim())) {
    const point = load(file).sample(Number(args[0]), Number(args[1]));
    console.log(JSON.stringify(point, null, 2));
  } else if (action === "print") {
    const [view, output, second] = args;
    if (
      !views.includes(view) || args.length !== (view === "shadow" ? 3 : 2) || !output.endsWith(".png")
    ) {
      throw new Error(usage);
    }
    const receiver = second ? load(second) : undefined;
    const bytes = print(load(file), view, { receiver });
    Deno.writeFileSync(output, bytes, { createNew: true });
    console.log("Printed", view, "·", output);
  } else {
    throw new Error(usage);
  }
}

try {
  run(Deno.args);
} catch (error) {
  console.error(error.message);
  Deno.exitCode = 2;
}
