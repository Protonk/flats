// From the root, run deno run -W=preproduction/photography/plates preproduction/photography/print.mjs
import { Buffer } from "node:buffer";
import { crc32, deflateSync } from "node:zlib";
import { focus, pupil, shot, trace } from "./work/camera.mjs";
import { background, foreground, sample } from "./work/paint.mjs";

// RGB8 PNG with unfiltered rows, one IDAT and no timestamps.
function png(width, height, rows) {
  function word(n) {
    const bytes = Buffer.alloc(4);
    bytes.writeUInt32BE(n);
    return bytes;
  }
  function chunk(tag, data) {
    const payload = Buffer.concat([Buffer.from(tag), data]);
    return Buffer.concat([word(data.length), payload, word(crc32(payload))]);
  }
  const header = Buffer.concat([word(width), word(height), Buffer.from([8, 2, 0, 0, 0])]);
  return Buffer.concat([
    Buffer.from("89504e470d0a1a0a", "hex"),
    chunk("IHDR", header),
    chunk("IDAT", deflateSync(rows)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

function display(c) {
  return Math.round(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.min(1, c) ** (1 / 2.4) - 0.055));
}

function render(width, height, pitch, plane, read) {
  const rows = Buffer.alloc(height * (1 + width * 3));
  const rays = pupil(plane === Infinity ? 1 : 256);
  const centre = plane === Infinity ? rays : pupil(1024);
  const offset = [0.125, 0.375, 0.625, 0.875];
  let k = 0;
  for (let j = 0; j < height; j++) {
    k++; // PNG filter byte
    for (let i = 0; i < width; i++) {
      // Trace every pupil point at every subpixel over the mark and its soft edge.
      // Elsewhere share 256 points among the 16 subpixels. A pinhole always has one.
      const inCentre = pitch * Math.max(Math.abs(i + 0.5 - width / 2), Math.abs(j + 0.5 - height / 2)) < 0.8;
      const points = inCentre ? centre : rays;
      const stride = inCentre || points.length === 1 ? 1 : 16;
      let r = 0, g = 0, b = 0;
      for (let s = 0; s < 16; s++) {
        const x = (i + offset[s % 4] - width / 2) * pitch;
        const y = (height / 2 - j - offset[Math.floor(s / 4)]) * pitch;
        for (let t = s % stride; t < points.length; t += stride) {
          const rgb = read(trace(x, y, points[t][0], points[t][1], plane));
          r += rgb[0];
          g += rgb[1];
          b += rgb[2];
        }
      }
      const n = 16 * points.length / stride;
      rows[k++] = display(r / n);
      rows[k++] = display(g / n);
      rows[k++] = display(b / n);
    }
  }
  return png(width, height, rows);
}

if (Deno.args.length > 1 || (Deno.args.length && Deno.args[0] !== "--check")) {
  throw new Error("Expected print.mjs [--check]");
}
const check = Deno.args.includes("--check");
function print(name, plate) {
  const path = new URL("./plates/" + name + ".png", import.meta.url);
  if (check) {
    if (!plate.equals(Deno.readFileSync(path))) throw new Error("Stale plate " + name);
  } else {
    Deno.writeFileSync(path, plate);
  }
  console.log(check ? "Checked" : "Printed", name);
}

const [width, height] = shot.gate.map((mm) => mm * 20);
const paper = [1, 1, 1];
print("front", render(width, height, 1 / 20, Infinity, (p) => foreground(p.nearX, p.nearY) ?? paper));
print("back", render(width, height, 1 / 20, Infinity, (p) => background(p.farX, p.farY)));
for (
  const [name, plane] of [
    ["pinhole", Infinity],
    ["sand", focus(shot.back)],
    ["branch", focus(shot.front)],
  ]
) {
  print(name, render(width, height, 1 / 20, plane, sample));
  print(name + "-detail", render(360, 240, 1 / 80, plane, sample));
}
