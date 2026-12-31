import { read, value } from "./brocot.mjs";

// Each row is its own scale, bracketed by the last two rejected neighbours.
// Keep the label on a separate line even when the mediant is near an end.
export function bracket({ outward, shutter, order }) {
  if (!order) return null;
  const rows = [outward, shutter].map(({ pick, parents, bounds }, i) => {
    const [left, right, lo, hi, selected] = [...parents, ...bounds, pick].map((s) => value(read(s)));
    const pos = (v) => +(260 + 620 * (v - left) / (right - left)).toFixed(3);
    const x = pos(selected);
    return '<g transform="translate(0 ' + (67 + i * 113) + ')">' +
      '<text x="26" y="-9" font-size="23" font-family="Georgia,serif">' +
      (i ? "Shutter along" : "Card outward") + "</text>" +
      '<text x="27" y="18" font-size="15">' + lo.toFixed(5) + " – " + hi.toFixed(5) + "</text>" +
      '<path d="M260 0H880M260 -9V9M880 -9V9" stroke="#527573" stroke-width="2"/>' +
      '<path d="M' + pos(lo) + " 0H" + pos(hi) + '" stroke="#2d8577" stroke-width="14"/>' +
      '<path d="M' + x + ' -19V16" stroke="#923b19" stroke-width="3"/>' +
      '<circle cx="' + x + '" r="5" fill="#923b19" stroke="#fff" stroke-width="2"/>' +
      '<g text-anchor="middle"><text x="260" y="34">' + parents[0] + "</text>" +
      '<text x="880" y="34">' + parents[1] + "</text>" +
      '<text x="' + x + '" y="-29" fill="#923b19" font-weight="bold">' + pick + "</text></g>" +
      '<text x="933" y="6" font-size="16">' + (i ? "in light" : "on film") + "</text></g>";
  });
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 239" width="1040" height="239" role="img">' +
    "<title>Two reductions per unit of depth travel</title>" +
    "<desc>Green bars show acceptable reductions. The mediants in rust are the proposed ratios.</desc>" +
    '<rect width="1040" height="239" fill="#f8f5eb"/>' +
    '<g fill="#153e40" font-family="system-ui,sans-serif" font-size="18">' + rows.join("") +
    "</g></svg>\n";
}
