import { reserve, tolerance } from "./section.mjs";
import { room } from "./trial.mjs";

// A front elevation. Project along the camera axis with equal scales in X and D.
const ink = "#123e41", amber = "#9c5913", red = "#b13922";
const color = { clear: ink, review: amber, blocked: red };
const scale = 972 / (room.right - room.left);
const x = (u) => +(44 + (u - room.left) * scale).toFixed(3);
const y = (v) => +(66 + v * scale).toFixed(3);
const xy = (p) => x(p.x) + "," + y(p.d);
const tick = (u) =>
  `<path d="M${x(u)} 390v7" stroke="${ink}"/>
  <text text-anchor="middle" x="${x(u)}" y="418">${u}</text>`;

export function signed(mm) {
  if (Math.abs(mm) <= tolerance) return "contact";
  return (mm > 0 ? "+" : "−") + Math.abs(mm).toFixed(2) + " mm";
}

export function plate(r) {
  const { state, stations, grid, corner, depth } = r;
  const W = reserve.w, H = reserve.bottom;
  const path = stations.map(xy).join(" L");
  const title = r.x === null ? "Flat floor" : `Crest at X ${r.x} · depth ${depth} mm`;
  const marks = grid.blocked.map((i) =>
    `M${2 * (i % grid.cols)} ${2 * Math.floor(i / grid.cols)}h2v2h-2Z`
  ).join("");
  const foot = x(W + H * room.lateral);
  const lip = r.x === null ? "" : `<circle cx="${x(r.x)}" cy="${y(depth)}" r="5" fill="${ink}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1060" height="562" viewBox="0 0 1060 562" role="img">
    <title>${title} · ${state}</title>
    <desc>Section looking along the lens axis. Eye reserve gap ${
    signed(r.eye.gap)
  }. Light reserve gap ${signed(r.light.gap)}. ${grid.blocked.length} of ${
    grid.cols * grid.rows
  } sampled lamp paths blocked.</desc>
    <rect width="1060" height="562" fill="#f6f1e6"/>
    <g fill="${ink}" font-family="sans-serif" font-size="17">
      <text x="44" y="37" font-size="24" font-weight="bold">${title}</text>
      <text x="1016" y="37" font-size="20" text-anchor="end" font-weight="bold" fill="${
    color[state]
  }">${state.toUpperCase()}</text>
      <rect x="44" y="66" width="972" height="324" fill="#d2e7df"/>
      <path d="M${x(-W)} 66 H${foot} L${x(W)} ${y(H)} H${x(-W)}Z" fill="#ffdf99"/>
      <rect x="${x(-W)}" y="${y(reserve.top)}" width="${2 * W * scale}" height="${
    (H - reserve.top) * scale
  }" fill="#fbf7ed" stroke="${ink}" stroke-width="2" stroke-dasharray="7 5"/>
      <text text-anchor="middle" x="${x(0)}" y="${
    y(room.axis) - 13
  }" class="eye" font-size="25" font-family="Georgia,serif">Eye reserve</text>
      <text text-anchor="middle" x="${x(0)}" y="${y(room.axis) + 17}">All pupil positions</text>
      <path d="M${path}V390H44Z" fill="#45897b"/>
      <path d="M${path}" fill="none" stroke="${ink}" stroke-width="3"/>
      <path d="M44 66H1016 M44 390H1016" stroke="${ink}" stroke-width="2"/>
      <path d="M${foot} 66 L${x(W)} ${
    y(H)
  }" stroke="${amber}" stroke-width="2.5" stroke-dasharray="5 4"/>
      <path d="M${xy(corner.sky)} L${xy(corner.card)}" stroke="${red}" stroke-width="3"/>
      <circle cx="${x(corner.card.x)}" cy="${y(corner.card.d)}" r="5" fill="${red}"/>
      ${lip}
      <text x="58" y="92">Level surface</text>
      <text x="1004" y="378" text-anchor="end">1,350 deep</text>
      ${[-1000, -500, 0, 500, 1000, 1500, 2000, 2500].map(tick).join("")}
      <text x="44" y="418">X · mm</text>
      <g transform="translate(44 444)">
        <rect width="144" height="96" fill="#fffaf0" stroke="#78978b"/>
        <path fill="${red}" d="${marks}"/>
        <text x="166" y="27" font-size="23">${grid.blocked.length} / ${grid.cols * grid.rows}</text>
        <text x="166" y="54">Light paths lost</text>
        <text x="166" y="80">Center of pupil</text>
      </g>
      <g transform="translate(434 469)">
        <path d="M0 -6 h45" stroke="${ink}" stroke-width="2" stroke-dasharray="7 5"/>
        <path d="M0 24 h45" stroke="${amber}" stroke-width="2.5" stroke-dasharray="5 4"/>
        <path d="M0 54 h45" stroke="${red}" stroke-width="3"/>
        <text x="60">Eye reserve</text>
        <text x="60" y="30">Light reserve</text>
        <text x="60" y="60">Lower right corner ray</text>
        <g text-anchor="end" font-size="20">
          ${
    [r.eye, r.light, corner].map((p, i) =>
      `<text x="582" y="${i * 30}" fill="${p.gap <= tolerance ? red : ink}">${signed(p.gap)}</text>`
    ).join("")
  }
        </g>
      </g>
    </g>
  </svg>\n`;
}
