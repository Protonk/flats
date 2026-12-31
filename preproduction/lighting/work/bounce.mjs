import { bands, width } from "../../ocean-science/work/sun.mjs";
import { c, foot, length, rise, rose, s, strip } from "./direct.mjs";
import { grid, height } from "./grid.mjs";

// Beam powers already include the projected incidence on the donor.
// Sum whole 0.5 mm strips into a patch before reading its pigment.
function reflect(direct, step) {
  const panel = grid(length, step), { nx, ny, data } = panel;
  const count = step / strip, area = step * step;
  if (!Number.isInteger(count)) throw new RangeError("Use whole strips per donor");
  const mark = new Float64Array(6);
  for (let i = 0; i < nx; i++) {
    const exposure = direct.map(({ rose }) =>
      rose.subarray(i * count, (i + 1) * count).reduce((a, b) => a + b) / count
    );
    for (let j = 0; j < ny; j++) {
      rose.read(1000 * ((i + .5) * step - length / 2), 1000 * ((j + .5) * step - height / 2), mark);
      for (let k = 0; k < 3; k++) data[k][i * ny + j] = mark[k] * exposure[k] * area;
    }
  }
  // Patch powers stored by column so the inner sum runs along y.
  return { nx, ny, data };
}

// Two parallel y axes. The diffuse share into a target cell of area A
// is A*cos(incidence)*cos(exit)/(π*r²). At fixed column pair this only
// depends on |Δy|. Reuse that row, without assuming uniform paint.
export function bounce(direct, step = .005) {
  const field = grid(width, step), { nx, ny, data } = field;
  const donor = reflect(direct, step), area = step * step;
  const budget = bands.map(({ nm }, k) => ({
    nm,
    incident: direct[k].rosePower,
    absorbed: 0,
    escape: 0,
    water: 0,
    arrived: 0,
  }));
  const t = bands.map(() => new Float64Array(ny));
  const losses = bands.map(() => new Float64Array(ny));
  const shares = new Float64Array(ny);
  let maxShare = 0;
  for (let i = 0; i < donor.nx; i++) {
    const u = (i + .5) * step, dx = foot + c * u, z = rise + s * u;
    const col = i * ny;
    shares.fill(0);
    for (const row of losses) row.fill(0);
    for (let p = 0; p < nx; p++) {
      const x = (p + .5) * step - width / 2;
      const facing = s * (foot - x) - c * rise;
      if (facing <= 0) break;
      const base = (x - dx) ** 2 + z * z;
      // Prefix sums give the whole visible fraction per donor patch,
      // including foreshortening at the two finite y edges.
      let sum = 0;
      const sums = [0, 0, 0];
      for (let d = 0; d < ny; d++) {
        const r2 = base + (d * step) ** 2, r = Math.sqrt(r2);
        const f = area * facing * z / (Math.PI * r2 * r2);
        sum += f;
        shares[d] += sum;
        for (let k = 0; k < 3; k++) {
          const transmitted = f * Math.exp(-bands[k].extinction * r);
          t[k][d] = transmitted;
          sums[k] += f - transmitted;
          losses[k][d] += sums[k];
        }
      }
      for (let j = 0; j < ny; j++) {
        const red = donor.data[0][col + j],
          green = donor.data[1][col + j],
          blue = donor.data[2][col + j];
        if (red + green + blue === 0) continue;
        for (let l = 0; l < ny; l++) {
          const dy = Math.abs(j - l), idx = l * nx + p;
          data[0][idx] += red * t[0][dy];
          data[1][idx] += green * t[1][dy];
          data[2][idx] += blue * t[2][dy];
        }
      }
    }
    for (let j = 0; j < ny; j++) {
      const share = shares[j] + shares[ny - 1 - j] - shares[0];
      if (!(share >= 0 && share <= 1)) throw new Error("A donor sent more light than it reflected");
      maxShare = Math.max(maxShare, share);
      for (let k = 0; k < 3; k++) {
        const out = donor.data[k][col + j], row = losses[k];
        budget[k].escape += out * (1 - share);
        budget[k].water += out * (row[j] + row[ny - 1 - j] - row[0]);
      }
    }
  }
  budget.forEach((b, k) => {
    b.absorbed = b.incident - donor.data[k].reduce((a, b) => a + b);
    b.arrived = data[k].reduce((a, b) => a + b);
    b.residual = b.incident - (b.absorbed + b.escape + b.water + b.arrived);
    for (let i = 0; i < data[k].length; i++) data[k][i] /= area;
  });
  return { ...field, budget, maxShare };
}
