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
  const cos = 1 / Math.hypot(1, tilt), sin = tilt * cos;
  const shallow = stop * 1000 - (shutter.lengthMm / 2 + slide) * sin;
  const deep = shallow + shutter.lengthMm * sin + shutter.thicknessMm * cos;
  // The paint lies on each upper face. Opposing horizontal planes bound
  // the gap. They need not touch the glass at nearest points.
  const front = bottom * 1000 + d;
  const bounds = {
    betweenMm: front - deep,
    underTroughMm: shallow - waves[3].amplitude * 1000,
    aboveFloorMm: 1000 - front - card.thicknessMm,
  };
  const requiredMm = limits.clearance;
  const accepted = Object.values(bounds).every((v) => v >= requiredMm);
  return { card, shutter, bounds, requiredMm, accepted };
}

// The order stops at INSPECT. Only the shop can issue RELEASE.
export function ticket({ shop, glass }) {
  const pair = shop
    ? { bed: shop.request.bed, lip: shop.request.lip }
    : { card: glass.card, shutter: glass.shutter };
  const rows = ["JOB " + (shop ? "SHELF" : "RINGS"), "UNITS MM", "STOCK PURE"];
  function add(words) {
    rows.push("N0" + (rows.length - 2) + "0 " + words);
  }
  for (const [name, part] of Object.entries(pair)) {
    const radius = part.shape === "RECT" ? " R" + part.cornerMm : "";
    add(
      part.shape + " " + name.toUpperCase() + " X" + part.lengthMm + " Y" + part.widthMm +
        radius + " T" + part.thicknessMm,
    );
  }
  for (const [name, part] of Object.entries(pair)) {
    add("BEVEL " + name.toUpperCase() + " W" + part.bevelMm + " A45");
  }
  add("INSPECT");
  return rows.join("\n") + "\n";
}
