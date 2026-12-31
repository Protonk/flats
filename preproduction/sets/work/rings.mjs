import { line } from "../../lighting/work/film.mjs";
import { shot } from "../../photography/work/camera.mjs";
import { distance, encode, gain, illumination, throughPort } from "../../ocean-science/work/seat.mjs";
import { bands, bottom, expose, ray, span, sun, tilt } from "../../ocean-science/work/sun.mjs";
import { studio } from "../../ocean-science/work/studio.mjs";
import { launch, shutter, surface } from "../../ocean-science/work/launch.mjs";
import { preview, print } from "../../ocean-science/work/trial.mjs";

const radius = Math.hypot(97, 35), ux = 97 / radius, uy = 35 / radius;
const edge = Math.min(shot.gate[0] / ux, shot.gate[1] / uy) / 2;
const along = Math.hypot(1, tilt);
function travel(d, side = 0, slide = 0) {
  if (
    !(Number.isFinite(d) && d >= 0 && d <= 60 && Number.isFinite(side) &&
      Math.abs(side) <= 25 &&
      Number.isFinite(slide) && Math.abs(slide) <= 60)
  ) throw new RangeError("Travel outside the two-ring bench");
}

function check(quality) {
  if (
    ![preview, print].some((q) => Object.keys(q).every((key) => q[key] === quality?.[key]))
  ) {
    throw new RangeError("Choose preview or print sampling");
  }
}

// Radial image coordinate in the original 720 px gate, through the wet port.
function project(d, r) {
  let lo = 0, hi = edge;
  if (r < 0 || r > throughPort(hi, 0, distance + d).x) throw new RangeError("Off the gate");
  for (let i = 0; i < 54; i++) {
    const mid = (lo + hi) / 2;
    if (throughPort(mid, 0, distance + d).x < r) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2 * 720 / shot.gate[0];
}

const reference = project(0, radius);
export { reference, ux, uy };
export function gate(d, side) {
  travel(d, side);
  return {
    left: project(d, radius - side) - reference,
    right: project(d, radius + side) - reference,
  };
}

// Gear the right ring. The left is free to move.
export function gateRange(d, tolerancePx) {
  travel(d);
  if (
    !(d > 0 && Number.isFinite(tolerancePx) && tolerancePx >= 0 &&
      tolerancePx <= reference && reference + tolerancePx <= edge * 720 / shot.gate[0])
  ) {
    throw new RangeError(
      "Use positive depth travel and keep the tolerance on the gate",
    );
  }
  return [-1, 1].map((sign) => {
    const film = (reference + sign * tolerancePx) * shot.gate[0] / 720;
    return (throughPort(film, 0, distance + d).x - radius) / d;
  });
}

function surfaces(turns, quality) {
  check(quality);
  return shutter(launch(3, turns), 1 / 125, quality.samples).map(surface);
}

// Back out the local coordinates of the bundles reaching the two bins.
// Each lit bundle must fit strictly inside the slit. Each dark bundle
// must lie on the bar on its own side, including the outer edge.
export function shutterRange(d, side, quality = preview) {
  travel(d, side);
  let low = -60, high = 60;
  const extra = bottom + d / 1000 - bottom;
  const sources = sun(quality.disc);
  for (const sign of [1, -1]) {
    const centre = sign * 97 + side * ux;
    for (const at of surfaces(sign === 1 ? 0.25 : 0.75, quality)) {
      const dx = span / quality.cells;
      const points = Array.from(
        { length: quality.cells + 1 },
        (_, i) => at(i * dx - span / 2),
      );
      for (const source of sources) {
        for (const { n } of bands) {
          let last;
          for (let i = 0; i <= quality.cells; i++) {
            const next = ray(i * dx - span / 2, points[i], source, n);
            const land = (next.land + extra * next.q) * 1000;
            const upper = next.upper * along * 1000;
            if (last) {
              if (land <= last.land) {
                throw new RangeError("Expected ordered long-wave landings");
              }
              for (const lit of [true, false]) {
                const mark = lit ? centre : centre - sign * 194;
                const a = Math.max(last.land, mark - 0.5),
                  b = Math.min(land, mark + 0.5);
                if (a >= b) continue;
                const slope = (upper - last.upper) / (land - last.land);
                const x = last.upper + (a - last.land) * slope;
                const y = last.upper + (b - last.land) * slope;
                const min = lit ? -100 : sign === 1 ? -400 : 100;
                const max = lit ? 100 : sign === 1 ? -100 : 400;
                low = Math.max(low, Math.max(x, y) - max);
                high = Math.min(high, Math.min(x, y) - min);
              }
            }
            last = { land, upper };
          }
        }
      }
    }
  }
  return [low, high];
}

export function exposeRings(d, side, slide, turns, quality = preview) {
  travel(d, side, slide);
  const mask = { read: (x, y, out) => studio.slit.read(x - slide, y, out) };
  const records = expose(surfaces(turns, quality), mask, {
    ...quality,
    depthOfCard: bottom + d / 1000,
    centre: side * ux / 1000,
  });
  const green = records[1].bins;
  return {
    d,
    side,
    slide,
    turns,
    records,
    left: illumination(green, -97),
    right: illumination(green, 97),
  };
}

// Same subpixel sampling as Lighting. Measure the return in world
// coordinates before registering the paint on the moved sheet.
export function photograph({ d, side, records }, w = 720, grid = 2) {
  travel(d, side);
  if (!Number.isSafeInteger(w) || w < 3 || w % 3 || ![1, 2].includes(grid)) {
    throw new RangeError("Choose a 3:2 gate and one or two samples per axis");
  }
  const h = w / 3 * 2, n = grid * grid;
  const rgba = new Uint8ClampedArray(4 * w * h);
  const pitch = shot.gate[0] / w, depth = distance + d;
  const paint = new Float64Array(6), rgb = new Float64Array(3);
  let p = 0;
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      rgb.fill(0);
      for (let b = 0; b < grid; b++) {
        for (let a = 0; a < grid; a++) {
          const fx = (i + (a + 0.5) / grid - w / 2) * pitch;
          const fy = (h / 2 - j - (b + 0.5) / grid) * pitch;
          const hit = throughPort(fx, fy, depth);
          const x = hit.x / 1000 - side * ux / 1000;
          const y = hit.y / 1000 - side * uy / 1000;
          studio.receiver.read(x * 1000, y * 1000, paint);
          for (let k = 0; k < 3; k++) {
            const response = gain * paint[k] * Math.exp(-bands[k].extinction * hit.path) / n;
            rgb[k] += response * line(records[k].bins, x);
          }
        }
      }
      for (let k = 0; k < 3; k++) rgba[p++] = encode(rgb[k]);
      rgba[p++] = 255;
    }
  }
  return { w, h, rgba };
}
