import { supports } from "./stock.mjs";
import { lock, resolve } from "./train.mjs";
import { read, reduction, show, times, value } from "./brocot.mjs";
import { exposeRings, gate, gateRange, shutterRange } from "./rings.mjs";
import { shelf } from "./shelf.mjs";
import { preview } from "../../ocean-science/work/trial.mjs";

function suggest(job, { d, tolerance }, quality) {
  if (d === 0) return { reason: "Advance the depth screw to measure a reduction." };
  const outward = reduction(gateRange(d, tolerance));
  if (!outward.pick) return { outward, reason: "No usable outward reduction." };
  const side = value(read(outward.pick)) * d;
  if (side > 25) return { outward, reason: "The proposed travel exceeds the outward guide." };
  const limits = shutterRange(d, side, quality);
  const shutter = reduction(limits.map((x) => x / d));
  const result = { outward, shutter, limits };
  if (!shutter.pick) return { ...result, reason: "No usable shutter reduction with this first gear." };

  // Spell a new order. Keep the original screw, depth gain and turn count.
  // Both reductions are relative to the depth travel, even on a nested train.
  const { name, turns, pitch } = job.wheel;
  const depth = job.guides["card.depth"].gain;
  const drive = (guide, gear) => {
    const gain = show(times(read(depth), read(gear)));
    return "DRIVE " + guide + " FROM " + name + (gain === "1" ? "" : " RATIO " + gain);
  };
  const order = [
    "SET 1",
    "BOARD rings",
    "HOLD right WITHIN " + job.tolerance + "px",
    "",
    "WHEEL " + name + " PITCH " + pitch + "mm",
    drive("card.depth", "1"),
    drive("card.outward", outward.pick),
    drive("shutter.along", shutter.pick),
    "ADVANCE " + name + " " + turns,
    "LOCK",
    "",
  ].join("\n");
  const test = resolve(lock(order));
  if (
    Math.abs(gate(test.d, test.side).right) > tolerance ||
    !(limits[0] < test.slide && test.slide < limits[1])
  ) {
    return { ...result, reason: "The proposed order did not survive conversion to the bench." };
  }
  return { ...result, order };
}

export function fit(source, quality = preview) {
  const job = lock(source);
  if (job.board !== "rings") throw new Error("Fit uses the two-ring board");
  const moves = resolve(job);
  gate(moves.d, moves.side);
  return suggest(job, moves, quality);
}

export function inspect(source, quality = preview) {
  const job = lock(source);
  const travel = resolve(job);
  if (job.board === "shelf") {
    const shop = shelf(travel, job.order);
    return { report: { job, status: shop.status, travel, shop } };
  }
  const { d, side, slide, tolerance } = travel;
  const miss = gate(d, side);
  const takes = [.25, .75].map((phase) => exposeRings(d, side, slide, phase, quality));
  const fit = suggest(job, travel, quality);
  const limits = fit.limits && value(read(fit.outward.pick)) * d === side
    ? fit.limits
    : shutterRange(d, side, quality);
  const held = Math.abs(miss.right) <= tolerance;
  const exchange = limits[0] < slide && slide < limits[1];
  const readings = takes.map(({ turns, left, right, records }) => {
    if (records.some((r) => !(Math.abs(r.residual) < 1e-9))) throw new Error("Unbalanced light");
    return {
      degrees: turns * 360,
      left,
      right,
      power: records.map(({ bins: _bins, ...record }) => record),
    };
  });
  const glass = supports(travel);
  const status = !glass.accepted
    ? "short-water"
    : !held
    ? "missed-mark"
    : !exchange
    ? "missed-light"
    : "pass";
  const report = { job, glass, status, travel, miss, held, exchange, limits, readings, fit, quality };
  return { report, takes };
}
