import { png } from "../../tools/png.mjs";
import { raster } from "./proof.mjs";

export function print(matte, view, settings) {
  const { width, height, pixels } = raster(matte, view, settings);
  const rows = new Uint8Array(height * (1 + width * 3));
  let n = 0, from = 0;
  for (let y = 0; y < height; y++) {
    n++; // PNG row filter 0
    for (let x = 0; x < width; x++) {
      rows[n++] = pixels[from++];
      rows[n++] = pixels[from++];
      rows[n++] = pixels[from++];
      from++; // All proofs are opaque.
    }
  }
  return png(width, height, rows);
}
