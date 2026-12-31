import { compile } from "../../matte/work/paint.mjs";
import {
  bands,
  bottom,
  ray,
  readStop,
  span,
  spread,
  stop,
  sun,
  tilt,
  width,
} from "../../ocean-science/work/sun.mjs";
import { height } from "./grid.mjs";
import slit from "../trials/blind.matte" with { type: "text" };
import pink from "../trials/rose.matte" with { type: "text" };
import pale from "../trials/sand.matte" with { type: "text" };

export const blind = compile(slit), rose = compile(pink), sand = compile(pale);
const angle = 55 * Math.PI / 180;
export const c = Math.cos(angle), s = Math.sin(angle);
export const foot = .022, rise = .014, length = .26;
export const strip = .0005;

// The foot of the rose panel is 14 mm above the bed at x=22 mm.
// u runs up the face from its foot. q is dx per metre of descent.
// Both the camera and the sunlight use this same intersection.
export function panel(xAtBed, q) {
  return (xAtBed - foot - q * rise) / (c + q * s);
}

function account({ nm }) {
  return {
    nm,
    input: 0,
    reflected: 0,
    first: 0,
    blocked: 0,
    second: 0,
    miss: 0,
    rose: new Float64Array(length / strip),
    sand: new Float64Array(width / strip),
  };
}

function cast(points, source, masked, k, record, count) {
  const { extinction, n } = bands[k];
  const dx = span / (points.length - 1), weight = source.weight * height / count;
  const paint = new Float64Array(6);
  function clear(x) {
    if (!masked) return true;
    readStop(blind, x, paint);
    return paint[k + 3] === 1;
  }
  let a = ray(-span / 2, points[0], source, n);
  let before = clear(a.upper), u0 = panel(a.land, a.q);
  // The section repeats over the 320 mm painted height. For these launches
  // the widest input cell at the stop is much narrower than the opening.
  for (let i = 1; i < points.length; i++) {
    const b = ray(i * dx - span / 2, points[i], source, n);
    const h0 = points[i - 1].height, dh = points[i].height - h0;
    const incident = weight * (dx + dh * source.sin / source.cos);
    const reflection = incident * (a.reflected + b.reflected) / 2;
    record.input += incident;
    record.reflected += reflection;
    const u1 = panel(b.land, b.q), after = clear(b.upper);
    // Split the linearly mapped bundle when its first hit changes.
    const cuts = [0, 1];
    if (before !== after) {
      let lo = 0, hi = 1;
      for (let j = 0; j < 30; j++) {
        const f = (lo + hi) / 2;
        if (clear(a.upper + f * (b.upper - a.upper)) === before) lo = f;
        else hi = f;
      }
      cuts.push((lo + hi) / 2);
    }
    if (u1 !== u0) {
      const lower = -u0 / (u1 - u0), upper = (length - u0) / (u1 - u0);
      if (lower > 0 && lower < 1) cuts.push(lower);
      if (upper > 0 && upper < 1) cuts.push(upper);
    }
    if (cuts.length > 2) cuts.sort((x, y) => x - y);
    for (let j = 1; j < cuts.length; j++) {
      const l = cuts[j - 1], r = cuts[j], m = (l + r) / 2;
      const x = a.upper + m * (b.upper - a.upper);
      const d = stop - tilt * x;
      const q = a.q + m * (b.q - a.q);
      const loss = extinction * Math.sqrt(1 + q * q);
      const w = (incident - reflection) * (r - l);
      const atStop = w * Math.exp(-loss * (h0 + m * dh + d));
      record.first += w - atStop;
      if (!(before === after ? before : clear(x))) {
        record.blocked += atStop;
        continue;
      }
      const u = u0 + m * (u1 - u0);
      const hit = u >= 0 && u <= length;
      const depth = hit ? bottom - rise - u * s : bottom;
      const received = atStop * Math.exp(-loss * (depth - d));
      record.second += atStop - received;
      const base = hit ? u0 : a.land + width / 2;
      const change = hit ? u1 - u0 : b.land - a.land;
      record.miss += spread(
        hit ? record.rose : record.sand,
        (base + l * change) / strip,
        (base + r * change) / strip,
        received,
      );
    }
    a = b;
    u0 = u1;
    before = after;
  }
}

// The sun is overhead. The incident strip includes room for misses.
// This rig accepts only Ocean Science's small prescribed slopes.
export function descent(surfaces, masked, { cells, disc }) {
  if (!Number.isSafeInteger(cells) || cells < 520 || !surfaces.length) {
    throw new RangeError("Resolve the slit and supply a surface");
  }
  const records = bands.map(account);
  const sources = sun(disc);
  for (const at of surfaces) {
    const points = Array.from({ length: cells + 1 }, (_, i) => at(i * (span / cells) - span / 2));
    if (points.some((p) => Math.abs(p.slope) > .032 || Math.abs(p.height) > .0101)) {
      throw new RangeError("Outside the calibration waves");
    }
    for (const source of sources) {
      records.forEach((r, k) => cast(points, source, masked, k, r, surfaces.length));
    }
  }
  for (const r of records) {
    r.rosePower = r.rose.reduce((a, b) => a + b);
    r.sandPower = r.sand.reduce((a, b) => a + b);
    r.residual = r.input -
      (r.reflected + r.first + r.blocked + r.second + r.rosePower + r.sandPower + r.miss);
    for (const field of [r.rose, r.sand]) {
      for (let i = 0; i < field.length; i++) field[i] /= strip * height;
    }
  }
  return records;
}
