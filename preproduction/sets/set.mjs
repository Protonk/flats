import { print } from "../ocean-science/work/trial.mjs";
import { fit, inspect } from "./work/book.mjs";
import { plates } from "./work/print.mjs";
import { ticket } from "./work/stock.mjs";
import { between } from "./work/brocot.mjs";

const usage =
  "Expected inspect|fit|ticket ORDER.set, print ORDER.set NEW_DIRECTORY, or between LOWER UPPER";
const log = (data) => console.log(JSON.stringify(data, null, 2));
function run(action, path, output, ...other) {
  if (!path || other.length) throw new SyntaxError(usage);
  if (action === "between" && output) {
    log(between(path, output));
    return;
  }
  if (!["inspect", "fit", "ticket", "print"].includes(action) || (action === "print") !== !!output) {
    throw new SyntaxError(usage);
  }
  const source = Deno.readTextFileSync(path);
  if (action === "fit") {
    const result = fit(source, print);
    if (!result.order) {
      console.error(result.reason);
      Deno.exitCode = 1;
    } else console.log(result.order.trimEnd());
    return;
  }
  if (action === "print") {
    const { files, status } = plates(source);
    Deno.mkdirSync(output);
    for (const [name, data] of Object.entries(files)) {
      const file = output + "/" + name;
      if (typeof data === "string") Deno.writeTextFileSync(file, data, { createNew: true });
      else Deno.writeFileSync(file, data, { createNew: true });
    }
    console.log(status + " · " + output);
    if (status !== "pass") Deno.exitCode = 1;
    return;
  }
  const { report } = inspect(source, print);
  if (action === "ticket") console.log(ticket(report).trimEnd());
  else log(report);
  if (report.status !== "pass") Deno.exitCode = 1;
}
try {
  run(...Deno.args);
} catch (error) {
  console.error(error.message);
  Deno.exitCode = 2;
}
