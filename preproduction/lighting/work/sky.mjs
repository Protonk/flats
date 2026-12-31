import { bands, bottom, stop, tilt, width } from "../../ocean-science/work/sun.mjs";
import { grid } from "./grid.mjs";

const separation = bottom - stop;
const half = .4, toWorld = 1 / Math.hypot(1, tilt);

// The calm-water sky has constant radiance 1/π in air. Each band
// supplies one unit of horizontal irradiance before the interface.
function transmit(ci, ct, n) {
  const s = (ci - n * ct) / (ci + n * ct), p = (n * ci - ct) / (n * ci + ct);
  return 1 - (s * s + p * p) / 2;
}

export function unobstructed({ n, extinction }, count = 256) {
  let reflected = 0, lost = 0, arrives = 0;
  for (let i = 0; i < count; i++) {
    const ci = (i + .5) / count, ct = Math.sqrt(1 - (1 - ci * ci) / (n * n));
    const input = 2 * ci / count, wet = input * transmit(ci, ct, n);
    const direct = wet * Math.exp(-bottom * extinction / ct);
    reflected += input - wet;
    lost += wet - direct;
    arrives += direct;
  }
  return { reflected, lost, arrives };
}

// Integrate the sky directions obscured by the two actual black
// rectangles. Each node is a point (X,Y) on the projected shutter.
// Work in the slopes q of the underwater ray. On a flat interface
// the projected air direction is n*q / sqrt(1+|q|²). Its area measure
// over the projected hemisphere is n² / (1+|q|²)² times d²q.
function bars(mm, order) {
  if (![0, 176, 200, 224, 800].includes(mm)) throw new RangeError("Unknown stop");
  if (!Number.isSafeInteger(order) || order < 1) throw new RangeError("Use positive quadrature order");
  const out = [];
  if (mm === 800) return out;
  const inside = mm / 2000, dx = toWorld * (half - inside) / order, dy = 2 * half / (2 * order);
  for (const side of [-1, 1]) {
    for (let i = 0; i < order; i++) {
      const X = side * (toWorld * inside + dx * (i + .5)), d = separation + tilt * X;
      // |∂(qx,qy)/∂(X,Y)| = (separation+tilt*x)/d³
      for (let j = 0; j < 2 * order; j++) {
        const Y = -half + dy * (j + .5);
        out.push({ X, Y, d, area: dx * dy / (Math.PI * d ** 3) });
      }
    }
  }
  return out;
}

function footprint(x, y, nodes, { n, extinction }) {
  let blocked = 0;
  for (const { X, Y, d, area } of nodes) {
    const q2 = ((x - X) ** 2 + (y - Y) ** 2) / (d * d);
    const ct2 = 1 / (1 + q2), ci2 = 1 - n * n * q2 * ct2;
    if (ci2 <= 0) continue; // No incident sky beyond the refracted horizon.
    const ct = Math.sqrt(ct2);
    blocked += area * n * n * ct2 * ct2 * transmit(Math.sqrt(ci2), ct, n) *
      Math.exp(-bottom * extinction / ct);
  }
  return blocked * (separation + tilt * x);
}

// The light that would have reached a given point with the flag removed,
// less the directions it occludes. Wide rays can go around its edges.
// Only a level sea is admitted by this calculation.
export function skylight(mm = 200, { step = .008, order = 12 } = {}) {
  const field = grid(width, step), nodes = bars(mm, order);
  const { nx, ny, data } = field;
  const budget = bands.map((band, k) => {
    const free = unobstructed(band);
    let arrived = 0;
    for (let j = 0; j < ny; j++) {
      const y = (j - (ny - 1) / 2) * step;
      for (let i = 0; i < nx; i++) {
        const x = (i - (nx - 1) / 2) * step;
        const value = free.arrives - footprint(x, y, nodes, band);
        if (!(value >= 0 && value <= free.arrives)) throw new Error("Invalid sky integral");
        data[k][j * nx + i] = value;
        arrived += value / (nx * ny);
      }
    }
    return {
      nm: band.nm,
      reflected: free.reflected,
      water: free.lost,
      excluded: free.arrives - arrived,
      arrived,
    };
  });
  return { ...field, budget };
}
