import { blanks, measure, section } from "./gauges.mjs";

const pale = "#f2f4e7", faint = "#a8c9c4", sea = "#82e0c4", rust = "#ffae7d";
const fmt = (n) => Number(n.toFixed(4));
const rule = (x1, y1, x2, y2, color = "#406064", dash = "") =>
  `<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" stroke="${color}" stroke-dasharray="${dash || "none"}"/>`;
const text = (x, y, str, size = 18, color = faint, anchor = "start") =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${color}">${str}</text>`;
const spot = (x, y, r, color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
const cross = (x, y) => rule(x - 8, y, x + 8, y, pale) + rule(x, y - 8, x, y + 8, pale);

export function sheet(number, title, note, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="760" viewBox="0 0 1200 760">
<title>${title}</title>
<defs>
  <linearGradient id="glass" x2="0.35" y2="1">
    <stop stop-color="#a1ece0" stop-opacity=".39"/>
    <stop offset=".56" stop-color="#529f9a" stop-opacity=".16"/>
    <stop offset="1" stop-color="#8dd0bf" stop-opacity=".32"/>
  </linearGradient>
  <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
    <path d="M0 24 V0 H24" stroke="#305357" stroke-width="1" fill="none"/>
  </pattern>
  <style>
    text { font-family: Menlo, "DejaVu Sans Mono", monospace }
    .glass { fill: url(#glass); stroke: #b9e8dc; stroke-width: 1.6 }
    .title { font-family: Georgia, "DejaVu Serif", serif; font-size: 46px; fill: ${pale} }
  </style>
</defs>
<rect width="1200" height="760" fill="#0d282e"/>
${text(48, 46, "FLATS   /   MACHINE SHOP     " + number, 17, sea)}
${text(1152, 46, "PURE     /     MILLIMETRES", 17, faint, "end")}
<text class="title" x="46" y="108">${title}</text>
${text(1152, 105, note, 20, pale, "end")}
${rule(48, 142, 1152, 142)}
${body}
</svg>
`;
}

export function windowAt(id, x, y, width, height, contents) {
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${width}" height="${height}"/></clipPath>
<g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${width}" height="${height}" fill="url(#grid)"/>
${contents}
</g><rect x="${x}" y="${y}" width="${width}" height="${height}" fill="none" stroke="#507479"/>`;
}

function profile(length, stock, rise, degrees, x0, z0, scale) {
  const points = section(length, stock, rise, degrees)
    .map(([x, z]) => fmt(x0 + x * scale) + "," + fmt(z0 - z * scale)).join(" ");
  return `<polygon class="glass" points="${points}"/>`;
}

export function cuts(stock, limits) {
  const { bedLength, bedWidth, corner, discDiameter, lipLength, thickness, bevel } = stock;
  const { bed, disc, first, lip } = blanks(stock, limits);
  const k = Math.min(356 / bedLength, 182 / bedWidth, 142 / discDiameter);
  const verdict = (cut) => cut.reason === "pass" ? "PASS" : "REJECT";
  const color = (cut) => cut.reason === "pass" ? sea : rust;
  const scale = Math.min(354 / lipLength, 125 / Math.max(stock.firstWidth, stock.lipWidth));
  const zoom = Math.min(6 * scale, 48 / Math.max(lip.radius, first.radius));
  function end(width, cut, id, y) {
    const r = cut.radius * zoom;
    const plan = (x, f) =>
      `<ellipse class="glass" cx="${x}" cy="${y}" rx="${lipLength * f / 2}" ry="${width * f / 2}"/>`;
    return `${text(514, y - 99, id + "   " + lipLength + " × " + width, 20, pale)}
${text(1152, y - 99, verdict(cut), 18, color(cut), "end")}
${plan(695, scale)}
${rule(507, y, 883, y, faint, "7 7")}
${cross(695, y)}
${
      windowAt(
        id,
        931,
        y - 75,
        221,
        150,
        plan(1128 - lipLength * zoom / 2, zoom) +
          `<circle cx="${1128 - r}" cy="${y}" r="${r}" fill="none" stroke="${
            color(cut)
          }" stroke-width="2"/>` +
          rule(1128 - r, y, 1128, y, color(cut)) + spot(1128 - r, y, 3, color(cut)),
      )
    }
${text(514, y + 110, "Tip radius  " + fmt(cut.radius), 19, color(cut))}
${text(1152, y + 110, "×" + fmt(zoom / scale), 16, faint, "end")}`;
  }
  const size = 118 / thickness;
  return sheet(
    "01",
    "The turn at the tip",
    "Minimum outline radius  " + fmt(bed.minimum),
    `${rule(470, 170, 470, 701)}
${rule(48, 427, 435, 427)}
${rule(514, 427, 1152, 427)}
${text(48, 188, "BED   " + bedLength + " × " + bedWidth, 20, pale)}
${text(435, 188, "R" + corner + "  " + verdict(bed), 18, color(bed), "end")}
<rect class="glass" x="${241 - k * bedLength / 2}" y="${309 - k * bedWidth / 2}" width="${
      k * bedLength
    }" height="${k * bedWidth}" rx="${k * corner}"/>
${rule(52, 309, 430, 309, faint, "7 7")}
${cross(241, 309)}
${text(48, 476, "DISC  Ø" + discDiameter, 19, pale)}
${text(261, 476, "EDGE   45°", 19, pale)}
<circle class="glass" cx="132" cy="579" r="${k * discDiameter / 2}"/>
${cross(132, 579)}
${windowAt("rim", 260, 497, 175, 164, profile(bedLength, stock, 0, 0, 397 - bedLength * size / 2, 579, size))}
${text(48, 692, "R" + disc.radius + "  " + verdict(disc), 18, color(disc))}
${text(261, 692, "Leg  " + bevel, 18)}
${end(stock.firstWidth, first, "FIRST", 287)}
${end(stock.lipWidth, lip, "LIP", 578)}
${rule(48, 714, 1152, 714)}
${text(48, 743, "Stock  " + thickness + " mm", 16)}
${text(1152, 743, "Circles at right show local curvature.", 16, faint, "end")}`,
  );
}

export function clearance(stock, limits, rise, tilts, live = false) {
  const { bedLength, lipLength, thickness, bevel } = stock;
  const trials = tilts.map((degrees) => measure(stock, limits, rise, degrees));
  const lead = trials[2];
  const k = 996 / bedLength;
  const z0 = 236 + rise * k / 2;
  const color = (r) => r.state === "pass" ? sea : rust;
  // Fixed magnification throughout the slider travel, including the correction.
  const scale = live ? 16 * k : Math.min(
    24 * k,
    158 / Math.max(limits.clearance, ...trials.map((r) => r.gap)),
    32 / Math.max(0, ...trials.map((r) => -r.gap)),
  );
  function detail(reading, i) {
    const { x, gap, degrees, state } = reading, ink = color(reading);
    const center = 177 + i * 282;
    // All four crops have the same fixed origin relative to the level tip.
    const origin = center - (lipLength / 2 - bevel) * scale;
    const zero = 545 + thickness * scale / 2;
    const point = fmt(origin + x * scale), level = fmt(545 - gap * scale);
    const dash = 545 - limits.clearance * scale;
    const left = center - 129;
    return `${text(left, 345, degrees.toFixed(2) + "°", 24, pale)}
${live && i === 2 ? rule(left, 355, left + 258, 355, sea) : ""}
${text(left + 258, 345, state.toUpperCase(), 17, ink, "end")}
${
      windowAt(
        "tip" + i,
        left,
        367,
        258,
        219,
        profile(bedLength, stock, 0, 0, origin, zero, scale) +
          profile(lipLength, stock, rise, degrees, origin, zero, scale) +
          rule(left, dash, left + 258, dash, "#f8db83", "6 5") +
          `<path d="M${point} 545 V${level}" stroke="${ink}" stroke-width="3"/>` +
          spot(point, level, 4.5, ink) + spot(point, 545, 4.5, ink),
      )
    }
${text(left, 634, gap.toFixed(4) + " mm", 27, ink)}
${text(left, 671, "X  " + x.toFixed(4), 18)}`;
  }
  return sheet(
    "02",
    "Water under the lip",
    "Required gap  " + limits.clearance,
    `${text(102, 188, "LIP   /   " + lead.degrees.toFixed(2) + "°", 18, pale)}
${text(1098, 188, "Centers  " + rise + " apart", 18, pale, "end")}
${profile(bedLength, stock, 0, 0, 600, z0, k)}
${profile(lipLength, stock, rise, lead.degrees, 600, z0, k)}
${rule(600, 175, 600, 285, faint, "7 7")}
<circle cx="${600 + lead.x * k}" cy="${z0 - (thickness / 2 + lead.gap) * k}" r="22" fill="none" stroke="${
      color(lead)
    }" stroke-width="2"/>
${text(102, 291, "BED", 17)}
${text(1098, 291, "Section through Y = 0", 17, faint, "end")}
${trials.map(detail).join("\n")}
${rule(48, 705, 1152, 705)}
${rule(48, 733, 89, 733, "#f8db83", "6 5")}
${text(103, 739, "Minimum gap above bed", 17)}
${text(1152, 739, "Fixed detail scale    ×" + (scale / k).toFixed(1), 17, faint, "end")}`,
  );
}
