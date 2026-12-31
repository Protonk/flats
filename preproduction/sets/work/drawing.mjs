import { bottom, stop, tilt } from "../../ocean-science/work/sun.mjs";
import { distance, throughPort } from "../../ocean-science/work/seat.mjs";
import { shot } from "../../photography/work/camera.mjs";
import { reference, ux, uy } from "./rings.mjs";

const paper = "#f8f5eb",
  ink = "#153e40",
  green = "#006d69",
  pale = "#cee1d7",
  old = "#899f94",
  orange = "#b14022";
const n = (x) => Number(x.toFixed(3));
const P = (x, y) => n(x) + "," + n(y);
const line = (p, q, color = ink, w = 1.5, extra = "") =>
  '<path d="M' + p + "L" + q + '" stroke="' + color + '" stroke-width="' + w + '" ' + extra + "/>";
const dash = (p, q, c = old) => line(p, q, c, 1.5, 'stroke-dasharray="5 5"');
const mark = (p, r, fill) => {
  const [x, y] = p.split(",");
  return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"/>';
};
const label = (x, y, words, size = 16, color = ink, extra = "") =>
  '<text x="' + n(x) + '" y="' + n(y) + '" fill="' + color + '" font-size="' + size + '" ' + extra +
  ">" + words + "</text>";
const title = (x, text) => label(x, 39, text, 26, ink, 'font-family="Georgia,serif"');
const poly = (pts, fill = pale) =>
  '<polygon points="' + pts.join(" ") + '" stroke="' + green + '" stroke-width="1.6" fill="' + fill +
  '"/>';
const box = (x, y, w, h, fill, stroke = ink, r = 0) =>
  '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" rx="' + n(r) +
  '" fill="' + fill + '" stroke="' + stroke + '"/>';
function sheet(name, desc, parts) {
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="520" viewBox="0 0 1080 520" role="img">',
    "<title>" + name + "</title><desc>" + desc + "</desc>",
    box(0, 0, 1080, 520, paper, "none"),
    '<g font-family="system-ui,sans-serif">',
    line("510,22", "510,498", "#c5d1c7", 1),
    ...parts,
    "</g></svg>",
    "",
  ].join("\n");
}

function paired({ glass, travel, miss }) {
  const { card, shutter } = glass, { d, side, slide } = travel;
  const cos = 1 / Math.hypot(1, tilt), sin = tilt * cos;
  const s = .458, cx = 252, cy = 265, scale = .402;
  const tx = side * ux, ty = side * uy;
  const plan = (x, y) => P(cx + s * x, cy - s * y);
  const elev = (x, z) => P(742 + x * scale, 70 + z * scale);
  const upper = (u) => elev((slide + u) * cos, stop * 1000 - (slide + u) * sin);
  const front = bottom * 1000 + d;
  const ring = (sign) => plan(tx + sign * 97, ty + sign * 35);
  const parts = [
    title(28, "Plan"),
    title(539, "Elevation"),
    label(295, 38, "Looking down · mm", 15),
    label(866, 38, "Centre section · mm", 15),
    box(
      cx + s * (slide - shutter.lengthMm / 2) * cos,
      cy - s * shutter.widthMm / 2,
      s * shutter.lengthMm * cos,
      s * shutter.widthMm,
      "none",
      old,
      3,
    ),
    box(
      cx + s * (tx - card.lengthMm / 2),
      cy - s * (ty + card.widthMm / 2),
      s * card.lengthMm,
      s * card.widthMm,
      pale,
      green,
      3,
    ),
    box(cx + s * (tx - 240), cy - s * (ty + 160), s * 480, s * 320, "none", green),
    line(elev(-480, 0), elev(480, 0), green, 2),
    line(elev(-480, 1000), elev(480, 1000), ink, 2),
    label(956, 75, "Sea", 16, green),
    label(956, 477, "Floor"),
    dash(elev(0, 0), elev(0, 1000)),
    line(upper(-shutter.lengthMm / 2), upper(shutter.lengthMm / 2), old, 2),
    line(elev(tx - card.lengthMm / 2, front), elev(tx + card.lengthMm / 2, front), green, 4),
    line(elev(-16, front - distance - d), elev(16, front - distance - d), ink, 6),
    label(775, 260, "Wet window"),
    label(546, 186, "Tilted glass"),
    line("603,168", upper(-300), old),
    label(880, 420, "Card"),
    label(880, 442, n(front) + " mm down", 15, green),
    label(cx + s * slide * cos, 110, "200 mm", 16, ink, 'text-anchor="middle"'),
    label(cx + s * slide * cos, 131, "slot", 14, ink, 'text-anchor="middle"'),
  ];
  for (const sign of [-1, 1]) {
    const left = sign < 0 ? -400 : 100;
    parts.push(
      box(cx + s * (slide + left) * cos, cy - s * 400, 300 * s * cos, 800 * s, ink, "none")
        .replace("<rect", '<rect opacity=".15"'),
      line(upper(sign * 100), upper(sign * 400), ink, 6),
    );
  }
  const gateHome = reference * shot.gate[0] / 720;
  for (const sign of [-1, 1]) {
    const r = gateHome + (sign > 0 ? miss.right : miss.left) * shot.gate[0] / 720;
    const port = throughPort(sign * ux * r, sign * uy * r, 0);
    const edge = elev(tx + sign * 97, front);
    parts.push(line(elev(port.x, bottom * 1000 - distance), edge, orange, 1.5), mark(edge, 4, orange));
  }
  parts.push(
    dash(plan(-168 * ux, -168 * uy), plan(168 * ux, 168 * uy), green),
    mark(plan(0, 0), 3, ink),
    mark(ring(-1), 5, orange),
    mark(ring(1), 5, orange),
    label(153, 327, "Card", 16, green),
    label(42, 491, "Outward   " + side.toFixed(3) + " mm", 16, green),
    label(268, 491, "Shutter   " + slide.toFixed(3) + " mm", 16),
    label(552, 503, "Sight lines to the two rings projected into the section", 15, orange),
  );
  return sheet(
    "How the two marks are hung",
    "Plan of two painted sheets and elevation of the wet window. The shaded bars leave a clear slot. Rust dots mark the ends of the sight lines.",
    parts,
  );
}

function hinged({ shop, travel }) {
  const { cut, request, hinge, vertices, gap, gauge, naive } = shop;
  const { bed, lip } = request;
  const parts = [
    title(30, "Shop plan"),
    title(541, "At the bevel"),
    label(32, 72, "Ellipse  ·  " + n(lip.lengthMm) + " × " + n(lip.widthMm) + " mm"),
    label(
      32,
      225,
      "Tip radius   " + (cut.radiusMm === null ? "—" : n(cut.radiusMm) + " mm"),
      17,
      cut.accepted ? green : orange,
    ),
    label(277, 225, "Limit   " + n(cut.minimumRadiusMm) + " mm", 17),
    line("32,248", "477,248", old, 1),
  ];
  const s = Math.min(408 / lip.lengthMm, 112 / lip.widthMm);
  parts.push(
    '<ellipse cx="254" cy="145" rx="' + n(s * lip.lengthMm / 2) + '" ry="' + n(s * lip.widthMm / 2) +
      '" fill="' + pale + '" stroke="' + (cut.accepted ? green : orange) + '" stroke-width="2"/>',
    dash("37,145", "471,145"),
    mark(P(254 + s * lip.lengthMm / 2, 145), 4, orange),
  );
  if (gap.minimumMm === null) {
    const reason = !cut.accepted ? "Cut held for inspection" : "Beyond the gauge";
    parts.push(
      label(32, 292, reason, 21, orange),
      label(32, 323, "No clearance reading."),
      label(
        542,
        90,
        !cut.accepted
          ? "Check the radius, thickness and bevel."
          : gauge.domain.inRange
          ? "Check the footprint over the bed."
          : "The hinge test covers 0° to 45°.",
        18,
      ),
      label(542, 124, "The shop must clear the part before we hang it."),
    );
    if (cut.reason === "bend") {
      parts.push(
        label(32, 372, "Required width    √(2 × length × radius)", 16),
        label(32, 413, cut.minimumWidthMm.toFixed(6) + "… mm", 25, green),
      );
    }
    return sheet("Shelf inspection", reason, parts);
  }
  // Left elevation and right enlargement each keep equal scales on both axes.
  const all = [...vertices.bedWorld, ...vertices.lipWorld], top = Math.max(...all.map((pt) => pt[1]));
  const small = Math.min(430 / bed.lengthMm, 123 / (top + 1));
  const elev = ([x, z]) => P(255 + x * small, 374 + small * (top / 2 - z));
  const [hx, hz] = hinge.worldMm;
  const zbed = bed.thicknessMm / 2;
  const zoom = Math.min(140, 180 / (hz - zbed));
  const detail = ([x, z]) => P(839 + zoom * (x - hx), 353 - zoom * (z - zbed));
  const bedPin = detail([hx, zbed]), knee = detail([hx, hz]);
  parts.push(
    label(32, 290, "Elevation", 23, ink, 'font-family="Georgia,serif"'),
    label(300, 290, n(travel.degrees) + "°  ·  locked", 16, green),
    poly(vertices.bedWorld.map(elev)),
    poly(vertices.lipWorld.map(elev)),
    mark(elev(hinge.worldMm), 4, orange),
    label(
      32,
      466,
      "Original centre pivot    " + naive.gapMm.toFixed(5) + " mm",
      16,
      naive.state === "pass" ? green : orange,
    ),
    label(32, 493, "Knee pivot    " + gap.minimumMm.toFixed(5) + " mm", 16, green),
    label(542, 72, "Enlarged section   ·   " + n(lip.bevelMm) + " mm bevel", 16),
    '<defs><clipPath id="detail"><rect x="543" y="96" width="505" height="320"/></clipPath></defs>',
    '<g clip-path="url(#detail)">',
    poly(vertices.lipWorld.map(detail)),
    poly(vertices.bedWorld.map(detail)),
    dash(detail([hx, hz + 5]), detail([hx, zbed - 5])),
    line(knee, bedPin, orange, 2.5),
    mark(knee, 5.5, orange),
    mark(bedPin, 4, orange),
    line(knee, "940,210", orange, 1.2),
    label(940, 200, "Hinge", 17, orange),
    label(565, 337, n(gap.minimumMm) + " mm of water", 17, ink),
    label(565, 390, "Bed", 16, ink),
    "</g>",
    label(542, 458, "The pin stays over the same point on the bed.", 17),
    label(542, 488, "Allowance above the minimum   " + n(gap.reserveMarginMm) + " mm", 16, green),
  );
  return sheet(
    "A hinge on the bevel",
    "The point where the underside meets the right bevel remains above the bed as the lip turns.",
    parts,
  );
}
export const drawing = (report) => report.shop ? hinged(report) : paired(report);
