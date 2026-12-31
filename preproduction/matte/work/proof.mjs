// The lamp sends one unit per band. Its ray from the upper sheet to the
// receiver travels +6, +3 in face coordinates over a 20 mm gap.
export const shift = { x: 6, y: 3 };
export const views = ["reflect", "transmit", "absorb", "shadow"];

export function encode(x) {
  const linear = Math.max(0, Math.min(x, 1));
  return Math.round(255 * (linear <= 0.0031308 ? 12.92 * linear : 1.055 * linear ** (1 / 2.4) - 0.055));
}

// The editor can yield to input between scanlines. The printer runs to the end.
export function* scan(matte, view, { receiver, size = 720, grid = 3, detail } = {}) {
  if (!views.includes(view)) throw new RangeError("Unknown proof view");
  if (
    !Number.isInteger(size) || size < 1 || size > 1600 || !Number.isInteger(grid) || grid < 1 ||
    grid > 4
  ) {
    throw new RangeError("Use 1–1600 pixels on the long edge and 1–4 samples per axis");
  }
  if (view === "shadow" && !receiver) throw new Error("The shadow needs a receiving matte");
  const { x: cx = 0, y: cy = 0, span } = detail ?? {};
  if (detail && (!(span > 0) || ![cx, cy, span].every(Number.isFinite))) {
    throw new RangeError("Use a finite detail center and positive span in mm");
  }
  const w = span ?? matte.width, h = span ?? matte.height;
  const scale = size / Math.max(w, h);
  const width = Math.max(1, Math.round(w * scale));
  const height = Math.max(1, Math.round(h * scale));
  const pixels = new Uint8ClampedArray(width * height * 4);
  const color = new Float64Array(3), upper = new Float64Array(6), lower = new Float64Array(6);
  let pixel = 0;
  for (let j = 0; j < height; j++) {
    for (let i = 0; i < width; i++) {
      color.fill(0);
      for (let a = 0; a < grid; a++) {
        const y = cy + (0.5 - (j + (a + 0.5) / grid) / height) * h;
        for (let b = 0; b < grid; b++) {
          const x = cx + ((i + (b + 0.5) / grid) / width - 0.5) * w;
          if (view === "shadow") {
            matte.read(x - shift.x, y - shift.y, upper);
            receiver.read(x, y, lower);
          } else {
            matte.read(x, y, upper);
          }
          for (let k = 0; k < 3; k++) {
            const r = upper[k], t = upper[k + 3];
            if (view === "reflect") color[k] += r;
            if (view === "transmit") color[k] += t;
            if (view === "absorb") color[k] += 1 - (r + t);
            if (view === "shadow") color[k] += t * lower[k];
          }
        }
      }
      for (const v of color) pixels[pixel++] = encode(v / (grid * grid));
      pixels[pixel++] = 255;
    }
    yield (j + 1) / height;
  }
  return { width, height, pixels };
}

export function raster(matte, view, settings) {
  const rows = scan(matte, view, settings);
  let step;
  do step = rows.next(); while (!step.done);
  return step.value;
}
