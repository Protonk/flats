import { index, seats } from "./fills.mjs";
import { samples } from "./light.mjs";

// One metre along a straight crest. x right, z up from rest, distances in m.
// The two painted faces are z = -stop + tilt*x and z = -bottom.
export const span = 0.52, width = 0.48, stop = 0.1, bottom = 0.9;
export const tilt = Math.tan(Math.PI / 18);
const along = Math.hypot(1, tilt);
const sea = samples()[1];
export const bands = sea.bands.toReversed().map(({ nm, extinction }) => ({
  nm,
  extinction,
  n: index(seats[0].celsius, sea.salts, nm),
}));

// Uniform disc projected into this section. The chord measure becomes
// (2/π) sin² θ dθ. The one-node rule is the point-source control.
export function sun(count) {
  if (!Number.isSafeInteger(count) || count < 1) throw new RangeError("Choose positive solar samples");
  const radius = 1919 / 2 * Math.PI / (180 * 3600);
  return Array.from({ length: count }, (_, i) => {
    const theta = Math.PI * (i + 1) / (count + 1);
    const beta = count === 1 ? 0 : radius * Math.cos(theta);
    return { sin: Math.sin(beta), cos: Math.cos(beta), weight: 2 * Math.sin(theta) ** 2 / (count + 1) };
  });
}

// Snell and unpolarized power reflectance. Angles measured towards +x
// from downward vertical. The inward normal has angle atan(slope).
export function ray(x, { height, slope }, { sin, cos }, n) {
  const normal = Math.sqrt(1 + slope * slope);
  const ci = (cos + slope * sin) / normal;
  const st = (sin - slope * cos) / (normal * n);
  const ct = Math.sqrt(1 - st * st);
  const q = (slope * ct + st) / (ct - slope * st);
  const upper = (x + q * (height + stop)) / (1 + tilt * q);
  if (!(ci > 0 && ct > slope * st && bottom > stop - tilt * upper && stop - tilt * upper > -height)) {
    throw new RangeError("Expected a lit surface and two ordered downward crossings");
  }
  const rs = (ci - n * ct) / (ci + n * ct), rp = (n * ci - ct) / (n * ci + ct);
  return { upper, land: x + q * (height + bottom), q, reflected: (rs * rs + rp * rp) / 2 };
}

export function readStop(mask, upper, out) {
  mask.read(upper * along * 1000, 0, out);
}

// Endpoints in bin units. An inverted image still contributes positive
// power. A collapsed interval belongs to one half-open bin, or misses.
export function spread(bins, left, right, power) {
  const a = Math.min(left, right), b = Math.max(left, right);
  if (a >= bins.length || b < 0) return power;
  if (a === b) {
    bins[Math.floor(a)] += power;
    return 0;
  }
  const lo = Math.max(0, a), hi = Math.min(bins.length, b);
  for (let j = Math.floor(lo); j < hi; j++) {
    bins[j] += power * ((Math.min(hi, j + 1) - Math.max(lo, j)) / (b - a));
  }
  return power * (((lo - a) + (b - hi)) / (b - a));
}

function cast(points, source, mask, band, account, count, depthOfCard, centre) {
  const { n, extinction } = bands[band];
  const { bins } = account;
  const dx = span / (points.length - 1), scale = bins.length / width;
  const weight = source.weight / count, tangent = source.sin / source.cos;
  const paint = new Float64Array(6);
  // The calibration stop is binary with at most one edge per input cell.
  function clear(x) {
    readStop(mask, x, paint);
    const p = paint[3 + band];
    if (p !== 0 && p !== 1) throw new RangeError("Use a binary calibration stop");
    return p;
  }
  let left = ray(-span / 2, points[0], source, n);
  let before = clear(left.upper);
  for (let i = 1; i < points.length; i++) {
    const right = ray(i * dx - span / 2, points[i], source, n);
    const dz = points[i].height - points[i - 1].height;
    const incoming = weight * (dx + dz * tangent);
    if (!(incoming > 0)) throw new RangeError("Folded or shadowed air-side interval");
    const bounced = incoming * (left.reflected + right.reflected) / 2;
    const w = incoming - bounced;
    const upper = (left.upper + right.upper) / 2;
    const depth = stop - tilt * upper;
    const height = (points[i].height + points[i - 1].height) / 2;
    const q = (left.q + right.q) / 2;
    const loss = extinction * Math.sqrt(1 + q * q);
    const u = Math.exp(-loss * (height + depth));
    const after = clear(right.upper);
    let p = before, a = left.land + (depthOfCard - bottom) * left.q - centre,
      b = right.land + (depthOfCard - bottom) * right.q - centre;
    // Split the linear bundle at a painted edge. The clipped light
    // occupies only the corresponding part of the landing interval.
    if (before !== after) {
      let lo = 0, hi = 1;
      for (let j = 0; j < 32; j++) {
        const mid = (lo + hi) / 2;
        if (clear(left.upper + mid * (right.upper - left.upper)) === before) lo = mid;
        else hi = mid;
      }
      const f = (lo + hi) / 2;
      if (before) {
        p = f;
        b = a + f * (b - a);
      } else {
        p = 1 - f;
        a += f * (b - a);
      }
    }
    const v = Math.exp(-loss * (depthOfCard - depth));
    // Crossing.lean, one_bundle_balance. Keep the lost terms independent
    // of both the measured sum of bins and the clipped tail.
    account.incident += incoming;
    account.reflected += bounced;
    account.first += w * (1 - u);
    account.blocked += w * u * (1 - p);
    account.second += w * u * p * (1 - v);
    if (p > 0) {
      if (right.land < left.land) account.reversed += w * u * p * v;
      account.miss += spread(
        bins,
        (a + width / 2) * scale,
        (b + width / 2) * scale,
        w * u * p * v,
      );
    }
    before = after;
    left = right;
  }
}

// Equal-weight snapshots. No wave formula, date, driver or camera here.
export function expose(surfaces, mask, { cells = 2600, disc = 17, bins = 960, depthOfCard = bottom, centre = 0 } = {}) {
  if (!Number.isFinite(depthOfCard) || depthOfCard < bottom || !Number.isFinite(centre)) {
    throw new RangeError("Use a finite card centre and the original depth or deeper, in metres");
  }
  if (
    !Array.isArray(surfaces) || !surfaces.length ||
    !Number.isSafeInteger(cells) || cells < 4 || !Number.isSafeInteger(bins) || bins < 1
  ) {
    throw new RangeError("Use at least one surface, four input cells and one output bin");
  }
  const sources = sun(disc);
  const records = bands.map(({ nm }) => ({
    nm,
    incident: 0,
    reflected: 0,
    first: 0,
    blocked: 0,
    second: 0,
    reversed: 0,
    miss: 0,
    bins: new Float64Array(bins),
  }));
  for (const at of surfaces) {
    const points = Array.from({ length: cells + 1 }, (_, i) => at(i * (span / cells) - span / 2));
    for (const source of sources) {
      records.forEach((record, k) => cast(points, source, mask, k, record, surfaces.length, depthOfCard, centre));
    }
  }
  for (const r of records) {
    r.arrived = r.bins.reduce((a, b) => a + b, 0);
    r.residual = r.incident - (r.reflected + r.first + r.blocked + r.second + r.miss + r.arrived);
    // Convert integrated bin powers to irradiance only after accounting.
    for (let j = 0; j < bins; j++) r.bins[j] *= bins / width;
  }
  return records;
}
