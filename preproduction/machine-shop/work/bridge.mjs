import { sheet, windowAt } from "./draw.mjs";

const ink = "#ffaf7b", sea = "#82e0c4", white = "#f2f4e7", grey = "#a8c9c4";
const mm = (n) => n.toFixed(2);
const label = (x, y, message, color = grey, size = 18) =>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${size}">${message}</text>`;

// Top views, all at 3.6 px/mm. The moving end is always on the left of EAST.
function plan(x, state, joint) {
  const { y, r, x: length, w } = joint;
  const k = 3.6;
  const gap = state === "loose" ? 8 : 0;
  const span = length / 2 + gap / 2;
  const end = y / 2;
  const member = `M${-gap / 2} ${-end} H${-span + r} a${r} ${r} 0 0 0 ${-r} ${r}
    V${end - r} a${r} ${r} 0 0 0 ${r} ${r} H${-gap / 2} Z`;
  const square = `<path d="${member}" class="glass" style="stroke-width:.45"/>
    <path d="${member}" transform="scale(-1 1)" class="glass" style="stroke-width:.45"/>`;
  const closed =
    `<rect x="${-span}" y="${-end}" width="${length}" height="${y}" rx="${r}" class="glass" style="stroke-width:.45"/>
    <rect x="${-span + w}" y="${-end + w}" width="${length - 2 * w}" height="${y - 2 * w}" rx="${
      r - w
    }" stroke="${white}" stroke-width=".18" fill="none"/>`;
  const witness = state === "loose"
    ? `<path d="M-4 -12 V12 M4 -12 V12" stroke="${sea}" stroke-width=".9"/>`
    : state === "registered"
    ? `<path d="M0 ${-end} V${end}" stroke="${sea}" stroke-width="1.5"/>`
    : `<path d="M-1 0 H1" stroke="${ink}" stroke-width="1"/>`;
  return windowAt(
    state,
    x,
    220,
    340,
    152,
    `<g transform="translate(${x + 170} 296) scale(${k})">${
      state === "finished" ? closed : square
    }${witness}</g>` +
      label(x + 65, 302, "WEST", white, 16) + label(x + 232, 302, "EAST", white, 16),
  );
}

// The two millimetre test stripe runs across the joint. Only horizontal
// portions resting on the top face count. Section uses equal X and Z scales.
function section(x, first, { t, w }) {
  const k = 180;
  const d = first ? w * k : 0;
  const h = t * k;
  const half = k;
  const side = `M-270 0 H${-d} L0 ${d} V${h - d} L${-d} ${h} H-270 Z`;
  const profile = first
    ? `<path d="${side}" class="glass"/><path d="${side}" transform="scale(-1 1)" class="glass"/>`
    : `<rect x="-270" y="0" width="540" height="${h}" class="glass"/>`;
  const stroke = `<path d="M${-half} 0 H${-d} M${d} 0 H${half}" stroke="${ink}" stroke-width="8"/>`;
  const measure = first
    ? `<path d="M${-d} -14 V-38 M${d} -14 V-38 M${-d} -27 H${d}" stroke="${ink}"/>` +
      label(-96, -43, mm(2 * w) + " mm lost", ink)
    : label(-105, -43, "2.00 mm retained", ink);
  const count = (2 - (first ? 2 * w : 0)) / 2;
  return windowAt(
    first ? "before" : "after",
    x,
    493,
    534,
    172,
    `<g transform="translate(${x + 267} 574)">${profile}${stroke}${measure}</g>`,
  ) +
    label(
      x,
      709,
      Math.round(count * 100) + "% of the stroke    /    contact " + mm(t - (first ? 2 * w : 0)) + " mm",
      first ? ink : sea,
    );
}

export function bridge({ joint }) {
  const { x, y, t, contactArea, paintArea, flatSeamSpan } = joint;
  return sheet(
    "03",
    "A stroke across the join",
    "BRIDGE   /   at the middle of the patch",
    label(48, 194, "01   Square ends", white, 21) +
      label(430, 194, "02   Register", white, 21) +
      label(812, 194, "03   Fuse and ease", white, 21) +
      plan(48, "loose", joint) + plan(430, "registered", joint) + plan(812, "finished", joint) +
      label(48, 404, `Two ${x / 2} × ${y} pieces`) +
      label(430, 404, `${y} × ${t} patch   /   ${contactArea} mm²`, sea) +
      label(812, 404, mm(paintArea) + " mm² flat per face") +
      label(48, 471, "Refused   /   bevel the ends first", ink, 21) +
      label(618, 471, "Released   /   fuse first", sea, 21) +
      section(48, true, joint) + section(618, false, joint) +
      label(
        48,
        742,
        `Enlarged X–Z section at Y0. The flat crosses the join for ${mm(flatSeamSpan)} mm along Y.`,
        grey,
        16,
      ),
  );
}
