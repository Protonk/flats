import { ratio, shot } from "../../photography/work/camera.mjs";
import { distance, encode, gain, throughPort } from "../../ocean-science/work/seat.mjs";
import { studio } from "../../ocean-science/work/studio.mjs";
import { bands, width } from "../../ocean-science/work/sun.mjs";
import { length, panel, rise, rose, s, sand } from "./direct.mjs";
import { height } from "./grid.mjs";

// The sky study divides a unit horizontal input between the two sources.
// Turn one off without renormalising the other. The other studies use
// one unit of sun and may cut the single panel-to-sand path.
export function treatment(name, { sun = true, sky = true, link = true } = {}) {
  if (name === "sky") return { sun: sun ? .75 : 0, other: sky ? .25 : 0 };
  return { sun: 1, other: name !== "shadow" && link ? 1 : 0 };
}

// Reuse the same passive down-looking eye as Experiment I. A return ray
// meets either the rose or the bed first. It never traverses the air above.
export function hit(fx, fy, hasRose) {
  const bed = throughPort(fx, fy), x = bed.x / 1000, y = bed.y / 1000;
  if (hasRose) {
    const u = fx / shot.focal, v = fy / shot.focal;
    const wet = ratio(bands[1].n, u * u + v * v);
    const local = panel(x, u * wet);
    const z = rise + s * local;
    const across = y - z * v * wet;
    if (local >= 0 && local <= length && Math.abs(across) <= height / 2) {
      return {
        face: rose,
        x: local - length / 2,
        y: across,
        path: bed.path * (1 - 1000 * z / distance),
      };
    }
  }
  return { face: hasRose ? sand : studio.receiver, x, y, path: bed.path };
}

export function line(bins, x, span = width) {
  const p = Math.max(0, Math.min(bins.length - 1, (x / span + .5) * bins.length - .5));
  const i = Math.min(bins.length - 2, Math.floor(p));
  return bins[i] + (p - i) * (bins[i + 1] - bins[i]);
}

// Camera and paint stay fixed. Cache each subpixel's first hit, pigment
// response and actual return path before comparing lighting treatments.
export function film(hasRose, w = 720, grid = 1) {
  if (!Number.isSafeInteger(w) || w < 3 || w % 3 || ![1, 2].includes(grid)) {
    throw new RangeError("Choose a 3:2 gate and one or two samples per axis");
  }
  const h = w / 3 * 2, n = grid * grid, count = w * h * n;
  const col = new Float64Array(count), row = new Float64Array(count);
  const weights = new Float64Array(count * 3), near = new Uint8Array(count);
  const paint = new Float64Array(6);
  const pitch = shot.gate[0] / w;
  let p = 0;
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      for (let b = 0; b < grid; b++) {
        for (let a = 0; a < grid; a++, p++) {
          const fx = (i + (a + .5) / grid - w / 2) * pitch;
          const fy = (h / 2 - j - (b + .5) / grid) * pitch;
          const { face, x, y, path } = hit(fx, fy, hasRose);
          face.read(x * 1000, y * 1000, paint);
          near[p] = Number(face === rose);
          col[p] = x;
          row[p] = y;
          for (let k = 0; k < 3; k++) {
            weights[p * 3 + k] = gain * paint[k] * Math.exp(-bands[k].extinction * path) / n;
          }
        }
      }
    }
  }

  // The cut control removes only the transfer from the rose to the sand.
  // Changing the sky and sun parts is allowed only in the card study.
  function render(
    light,
    { sun, other } = treatment(light.name),
    out = new Uint8ClampedArray(4 * w * h),
  ) {
    const { primary, extra } = light;
    const rgb = new Float64Array(3);
    let p = 0;
    for (let px = 0; px < w * h; px++) {
      rgb.fill(0);
      for (let sample = 0; sample < n; sample++, p++) {
        const x = col[p], y = row[p];
        for (let k = 0; k < 3; k++) {
          const direct = near[p] ? line(primary[k].rose, x, length) : line(primary[k].sand, x);
          const added = near[p] || !extra || other === 0 ? 0 : extra.at(k, x, y);
          rgb[k] += weights[3 * p + k] * (sun * direct + other * added);
        }
      }
      for (let k = 0; k < 3; k++) out[4 * px + k] = encode(rgb[k]);
      out[4 * px + 3] = 255;
    }
    return out;
  }
  return { w, h, render };
}
