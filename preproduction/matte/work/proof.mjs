// The lamp sends one unit per band. Its ray from the upper sheet to the
// receiver travels +6, +3 in face coordinates over a 20 mm gap.
export const shift = { x: 6, y: 3 };
export const views = ["reflect", "transmit", "absorb", "shadow"];

function encode(x) {
  const linear = Math.max(0, Math.min(x, 1));
  return Math.round(255 * (linear <= 0.0031308 ? 12.92 * linear : 1.055 * linear ** (1 / 2.4) - 0.055));
}

export function raster(matte, view, { receiver, size = 720, grid = 3 } = {}) {
  if (!views.includes(view)) throw new RangeError("Unknown proof view");
  if (
    !Number.isInteger(size) || size < 1 || size > 1600 || !Number.isInteger(grid) || grid < 1 ||
    grid > 4
  ) {
    throw new RangeError("Use 1–1600 pixels on the long edge and 1–4 samples per axis");
  }
  if (view === "shadow" && !receiver) throw new Error("The shadow needs a receiving matte");
  const scale = size / Math.max(matte.width, matte.height);
  const width = Math.max(1, Math.round(matte.width * scale));
  const height = Math.max(1, Math.round(matte.height * scale));
  const pixels = new Uint8ClampedArray(width * height * 4);
  const color = new Float64Array(3), upper = new Float64Array(6), lower = new Float64Array(6);
  let pixel = 0;
  for (let j = 0; j < height; j++) {
    for (let i = 0; i < width; i++) {
      color.fill(0);
      for (let a = 0; a < grid; a++) {
        const y = (0.5 - (j + (a + 0.5) / grid) / height) * matte.height;
        for (let b = 0; b < grid; b++) {
          const x = ((i + (b + 0.5) / grid) / width - 0.5) * matte.width;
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
  }
  return { width, height, pixels };
}
