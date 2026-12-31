import { png } from "../../tools/png.mjs";
import { launch, waves } from "./launch.mjs";
import { reading, seat } from "./seat.mjs";
import { studio } from "./studio.mjs";
import { meter, print, take } from "./trial.mjs";

function frame({ w, h, photograph }, records) {
  const rgba = photograph(records);
  const rows = new Uint8Array((3 * w + 1) * h);
  let q = 0, src = 0;
  for (let j = 0; j < h; j++) {
    q++; // No PNG filter on this row.
    for (let i = 0; i < w; i++) {
      rows[q++] = rgba[src++];
      rows[q++] = rgba[src++];
      rows[q++] = rgba[src++];
      src++;
    }
  }
  return png(w, h, rows);
}

const figures = [
  ["flat", 0],
  ["short", 1],
  ["medium", 2],
  ["long", 3],
  ["instant", 1, { duration: 0 }],
  ["point", 1, { duration: 0, point: true }],
];

export function* contact() {
  const camera = seat(studio.receiver);
  const table = [[
    "plate",
    "length_mm",
    "amplitude_mm",
    "period_ms",
    "exposure_ms",
    "solar_nodes",
    "nm",
    "incident",
    "reflected",
    "first_water",
    "stopped",
    "second_water",
    "miss",
    "arrived",
    "reversed",
    "residual",
    "min_160mm",
    "max_160mm",
    "mean_160mm",
    "centre_1mm",
    "chalk_linear",
    "apricot_linear",
    "chalk_8bit",
    "apricot_8bit",
  ]];
  for (const [name, which, options] of figures) {
    const wave = waves[which];
    const records = take(launch(which), studio.slit, print, options);
    const chalk = reading(studio.receiver, records, 35), fruit = reading(studio.receiver, records, -35);
    for (const [k, r] of records.entries()) {
      if (Math.abs(r.residual) > 1e-9) throw new Error("Unbalanced exposure " + name);
      const { low, high, mean, centre } = meter(r);
      table.push([
        name,
        wave.length * 1000,
        wave.amplitude * 1000,
        wave.omega ? 2000 * Math.PI / wave.omega : "",
        (options?.duration ?? 1 / 125) * 1000,
        options?.point ? 1 : print.disc,
        r.nm,
        r.incident,
        r.reflected,
        r.first,
        r.blocked,
        r.second,
        r.miss,
        r.arrived,
        r.reversed,
        r.residual.toExponential(2),
        low,
        high,
        mean,
        centre,
        chalk.linear[k],
        fruit.linear[k],
        chalk.pixel[k],
        fruit.pixel[k],
      ]);
    }
    yield [name + ".png", frame(camera, records)];
  }
  const csv =
    table.map((row) => row.map((v) => typeof v === "number" ? Number(v.toFixed(9)) : v).join(",")).join(
      "\n",
    ) + "\n";
  yield ["readings.csv", new TextEncoder().encode(csv)];
}
