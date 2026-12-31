import { ratio, shot } from "../../photography/work/camera.mjs";
import { bands, width } from "./sun.mjs";

// A passive eye under the transmitting sheet. Everything along the
// return is fixed. Port geometry in mm at 550 nm, water path in m.
export const distance = 435;
export function throughPort(x, y, depth = distance, index = bands[1].n) {
  const u = x / shot.focal, v = y / shot.focal;
  const r2 = u * u + v * v;
  const wet = ratio(index, r2);
  const reach = shot.airGap + shot.glass * ratio(shot.glassIndex, r2) + depth * wet;
  return { x: u * reach, y: v * reach, path: depth * Math.sqrt(1 + r2 * wet * wet) / 1000 };
}

export const gain = 0.46;
export const sky = 0.08; // Optional steady fill at the card, outside the direct sun account.
export function encode(linear) {
  const l = Math.min(1, Math.max(0, linear));
  return Math.round(255 * (l <= 0.0031308 ? 12.92 * l : 1.055 * l ** (1 / 2.4) - 0.055));
}

// Linearly interpolate between adjacent strip centres, x in mm.
export function illumination(bins, x) {
  const p = (x / (1000 * width) + .5) * bins.length - .5;
  const i = Math.floor(p);
  if (i < 0 || i + 1 >= bins.length) throw new RangeError("Reading outside the card");
  return bins[i] + (p - i) * (bins[i + 1] - bins[i]);
}

// Named patches on the optical axis in x. Aim the chief ray at a point
// of given height on the card, along the same curved projection as the print.
export function reading(receiver, records, y, fill = sky) {
  let lo = -shot.gate[1] / 2, hi = -lo;
  if (Math.abs(y) > throughPort(0, hi).y) throw new RangeError("Reading outside the picture");
  for (let i = 0; i < 48; i++) {
    const mid = (lo + hi) / 2;
    if (throughPort(0, mid).y < y) lo = mid;
    else hi = mid;
  }
  const film = (lo + hi) / 2;
  const { path } = throughPort(0, film);
  const { reflect } = receiver.sample(0, y);
  const linear = records.map(({ bins }, k) =>
    (illumination(bins, 0) + fill) *
    reflect[k] * Math.exp(-bands[k].extinction * path) * gain
  );
  return { film, path, reflect, linear, pixel: linear.map(encode) };
}

// Cache the return to this seat once. Average paint and return attenuation
// across each pixel, and sample the much wider light strips at its centre.
export function seat(receiver, w = 720, grid = 2) {
  if (!Number.isSafeInteger(w) || w < 3 || w % 3 || ![1, 2, 3, 4].includes(grid)) {
    throw new RangeError("Choose a width divisible by three and 1–4 samples per axis");
  }
  const h = w / 3 * 2;
  const xs = new Float64Array(w * h);
  const response = new Float64Array(3 * w * h);
  const paint = new Float64Array(6);
  const pitch = shot.gate[0] / w;
  let p = 0;
  for (let j = 0; j < h; j++) {
    const y = (h / 2 - j - .5) * pitch;
    for (let i = 0; i < w; i++, p++) {
      const x = (i + .5 - w / 2) * pitch;
      xs[p] = throughPort(x, y).x;
      for (let a = 0; a < grid; a++) {
        for (let b = 0; b < grid; b++) {
          const hit = throughPort(
            x + ((a + .5) / grid - .5) * pitch,
            y + ((b + .5) / grid - .5) * pitch,
          );
          receiver.read(hit.x, hit.y, paint);
          for (let k = 0; k < 3; k++) {
            response[3 * p + k] += gain * paint[k] * Math.exp(-bands[k].extinction * hit.path) /
              (grid * grid);
          }
        }
      }
    }
  }
  function photograph(records, fill = sky, pixels = new Uint8ClampedArray(4 * w * h)) {
    for (let p = 0; p < xs.length; p++) {
      for (let k = 0; k < 3; k++) {
        const direct = illumination(records[k].bins, xs[p]);
        pixels[p * 4 + k] = encode(response[3 * p + k] * (direct + fill));
      }
      pixels[p * 4 + 3] = 255;
    }
    return pixels;
  }
  return { w, h, photograph };
}
