import { png } from "../../tools/png.mjs";
import { print } from "../../ocean-science/work/trial.mjs";
import { photograph } from "./rings.mjs";
import { inspect } from "./book.mjs";
import { drawing } from "./drawing.mjs";
import { bracket } from "./bracket.mjs";
import { ticket } from "./stock.mjs";

export function photo(take) {
  const { w, h, rgba } = photograph(take);
  const pixels = new Uint8Array((1 + w * 3) * h);
  let j = 0;
  for (let i = 0; i < rgba.length; i += 4) {
    if (i % (w * 4) === 0) j++;
    pixels[j++] = rgba[i];
    pixels[j++] = rgba[i + 1];
    pixels[j++] = rgba[i + 2];
  }
  return png(w, h, pixels);
}

export function plates(source) {
  const { report, takes } = inspect(source, print);
  const files = {
    "order.set": source,
    "inspection.json":
      JSON.stringify(report, (_, v) => typeof v === "number" ? Number(v.toPrecision(12)) : v, 2) + "\n",
    "inspection.svg": drawing(report),
    "ticket.txt": ticket(report),
  };
  if (takes) {
    files["quarter.png"] = photo(takes[0]);
    files["three-quarter.png"] = photo(takes[1]);
    if (report.fit.order) {
      files["gears.svg"] = bracket(report.fit);
      files["proposed.set"] = report.fit.order;
    }
  }
  return { files, status: report.status };
}
