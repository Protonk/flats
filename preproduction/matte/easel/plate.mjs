import { png } from "../../tools/png.mjs";
import { raster } from "./trace.mjs";

export function plate(...args) {
  const { width, height, pixels } = raster(...args);
  const rows = new Uint8Array((width * 3 + 1) * height);
  let src = 0, dst = 0;
  for (let j = 0; j < height; j++) {
    dst++;
    for (let i = 0; i < width; i++) {
      rows[dst++] = pixels[src++];
      rows[dst++] = pixels[src++];
      rows[dst++] = pixels[src++];
      src++;
    }
  }
  return png(width, height, rows);
}
