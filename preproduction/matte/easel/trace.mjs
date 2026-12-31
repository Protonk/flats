import { encode } from "../work/proof.mjs";

// A drawing on two different scales. Neither mapping enters the shop or Sets.
export function scale(face) {
  if (face.face.name === "NEAR") return 10;
  if (face.face.name === "FAR") return 2.5;
  throw new Error("Use a registered drawing face");
}

export function local(face, u, v) {
  const s = scale(face);
  return [(u - 480) / s - face.centreX, (270 - v) / s];
}

export function gate(face, x, y) {
  const s = scale(face);
  return [480 + (x + face.centreX) * s, 270 - y * s];
}

// Negative allowance exposes the edge of a paint window in the drawing.
export function bleed(face) {
  const [l, t] = gate(face, -face.width / 2, face.height / 2);
  const [r, b] = gate(face, face.width / 2, -face.height / 2);
  return { left: -l, right: r - 960, top: -t, bottom: b - 540 };
}

export function probe({ near, far }, u, v) {
  const front = near.sample(...local(near, u, v));
  const back = far.sample(...local(far, u, v));
  const linear = front.reflect.map((r, i) => r + front.transmit[i] * back.reflect[i]);
  return { near: front, far: back, linear };
}

// Flat white light. Compare overlapping paint, either return alone, or
// what passes through the foreground. Integrate in linear bands before encoding.
export function raster({ near, far }, view = "pair", width = 960, grid = 2) {
  if (!["pair", "near", "far", "through"].includes(view)) throw new Error("Unknown proof");
  if (
    !Number.isInteger(width) || width < 16 || width > 960 || width % 16 ||
    ![1, 2, 4].includes(grid)
  ) throw new RangeError("Check the drawing size and sample grid");
  const height = width * 9 / 16, pitch = 960 / width;
  const pixels = new Uint8ClampedArray(width * height * 4);
  const a = new Float64Array(6), b = new Float64Array(6), rgb = new Float64Array(3);
  const ns = scale(near), fs = scale(far);
  let index = 0;
  for (let j = 0; j < height; j++) {
    for (let i = 0; i < width; i++) {
      rgb.fill(0);
      for (let y = 0; y < grid; y++) {
        const dv = 270 - pitch * (j + (y + .5) / grid);
        for (let x = 0; x < grid; x++) {
          const du = pitch * (i + (x + .5) / grid) - 480;
          if (view !== "far") near.read(du / ns - near.centreX, dv / ns, a);
          if (view === "pair" || view === "far") far.read(du / fs - far.centreX, dv / fs, b);
          for (let k = 0; k < 3; k++) {
            if (view === "pair") rgb[k] += a[k] + a[k + 3] * b[k];
            if (view === "near") rgb[k] += a[k];
            if (view === "far") rgb[k] += b[k];
            if (view === "through") rgb[k] += a[k + 3];
          }
        }
      }
      for (const band of rgb) pixels[index++] = encode(band / (grid * grid));
      pixels[index++] = 255;
    }
  }
  return { pixels, width, height };
}
