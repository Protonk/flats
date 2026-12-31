import { readTicket } from "../../machine-shop/reader.mjs";
import { blanks } from "../../machine-shop/work/gauges.mjs";
import { limits, stock } from "../../machine-shop/work/trial.mjs";
import { studio } from "../../ocean-science/work/studio.mjs";
import { bottom, stop, tilt } from "../../ocean-science/work/sun.mjs";
import { waves } from "../../ocean-science/work/launch.mjs";

// Leave one corner radius around the paint window. Every painted corner
// fits on the flat face inside the bevel.
function support(face) {
  const { corner, thickness, bevel } = stock;
  const lengthMm = face.width + 2 * corner, widthMm = face.height + 2 * corner;
  const check = blanks({ ...stock, bedLength: lengthMm, bedWidth: widthMm }, limits).bed;
  if (check.reason !== "pass" || !(corner > bevel)) throw new Error("Check the paint window");
  return {
    shape: "RECT",
    lengthMm,
    widthMm,
    cornerMm: corner,
    thicknessMm: thickness,
    bevelMm: bevel,
    paintLengthMm: face.width,
    paintWidthMm: face.height,
  };
}

export function supports({ d, slide }) {
  const card = support(studio.receiver), shutter = support(studio.slit);
  const delivery = readTicket(ticket({ glass: { card, shutter } }));
  const { SHUTTER, CARD } = delivery.parts;
  const cos = 1 / Math.hypot(1, tilt), sin = tilt * cos;
  const shallow = stop * 1000 - (SHUTTER.x / 2 + slide) * sin;
  const deep = shallow + SHUTTER.x * sin + SHUTTER.t * cos;
  // The paint lies on each upper face. Opposing horizontal planes bound
  // the gap. They need not touch the glass at nearest points.
  const front = bottom * 1000 + d;
  const bounds = {
    betweenMm: front - deep,
    underTroughMm: shallow - waves[3].amplitude * 1000,
    aboveFloorMm: 1000 - front - CARD.t,
  };
  const requiredMm = limits.clearance;
  const accepted = Object.values(bounds).every((v) => v >= requiredMm);
  return { card, shutter, delivery, bounds, requiredMm, accepted };
}

// Keep the old short decimals only when they spell the exact written fraction.
// In particular, a dimension a hair below 4 mm must not leave Sets as "4".
function dimension(order, number) {
  if (order === undefined) return String(number);
  const parts = /^(\d+)(?:\.(\d+))?$/.exec(String(number));
  if (parts) {
    const [p, q = "1"] = order.split("/");
    const tail = parts[2] ?? "";
    if (BigInt(parts[1] + tail) * BigInt(q) === BigInt(p) * 10n ** BigInt(tail.length)) {
      return String(number);
    }
  }
  return order;
}

// The order stops at INSPECT. Only the shop can issue RELEASE.
export function ticket({ job, shop, glass }) {
  const pair = shop
    ? { bed: shop.request.bed, lip: shop.request.lip }
    : { card: glass.card, shutter: glass.shutter };
  const rows = ["JOB " + (shop ? "SHELF" : "RINGS"), "UNITS MM", "STOCK PURE"];
  function add(words) {
    rows.push("N0" + (rows.length - 2) + "0 " + words);
  }
  for (const [name, part] of Object.entries(pair)) {
    const radius = part.shape === "RECT" ? " R" + part.cornerMm : "";
    const cut = name === "lip" ? job?.order : undefined;
    const x = dimension(cut?.length, part.lengthMm);
    const y = dimension(cut?.width, part.widthMm);
    add(part.shape + " " + name.toUpperCase() + " X" + x + " Y" + y + radius + " T" + part.thicknessMm);
  }
  for (const [name, part] of Object.entries(pair)) {
    const bevel = dimension(name === "lip" ? job?.order?.bevel : undefined, part.bevelMm);
    add("BEVEL " + name.toUpperCase() + " W" + bevel + " A45");
  }
  add("INSPECT");
  return rows.join("\n") + "\n";
}
