// Uniform cells on the sand or registration card. Coordinates in metres.
// Cell values are linear irradiance sampled at centres. Clamp to the first
// and last centres within the half-cell strip along the outer boundary.
export const height = .32;
export function grid(width, step) {
  const nx = Math.round(width / step), ny = Math.round(height / step);
  if (
    !(Number.isFinite(step) && step > 0 && nx >= 2 && ny >= 2 &&
      Math.abs(nx * step - width) < 1e-12 && Math.abs(ny * step - height) < 1e-12)
  ) {
    throw new RangeError("Use equal cells tiling the painted face");
  }
  const data = Array.from({ length: 3 }, () => new Float64Array(nx * ny));
  function at(band, x, y) {
    const a = Math.max(0, Math.min(nx - 1, x / step + (nx - 1) / 2));
    const b = Math.max(0, Math.min(ny - 1, y / step + (ny - 1) / 2));
    const i = Math.min(nx - 2, Math.floor(a)), j = Math.min(ny - 2, Math.floor(b));
    const u = a - i, v = b - j, p = j * nx + i;
    const m = data[band];
    return (1 - v) * ((1 - u) * m[p] + u * m[p + 1]) + v * ((1 - u) * m[p + nx] + u * m[p + nx + 1]);
  }
  return { data, nx, ny, step, at };
}
