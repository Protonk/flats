import { focus, pupilRadius, shot, trace } from "../../photography/work/camera.mjs";
import { range, room } from "./trial.mjs";

// Minimize the vertical gap by splitting a line at the bed vertices.
// X goes right. Depth increases down from the level surface. All lengths in mm.
function at(a, b, x) {
  if (x === a.x) return a.d;
  if (x === b.x) return b.d;
  return a.d + (b.d - a.d) * ((x - a.x) / (b.x - a.x));
}

function point(p) {
  return Number.isFinite(p?.x) && Number.isFinite(p?.d) && p.d >= 0;
}

export function section(stations) {
  if (!Array.isArray(stations) || stations.length < 2) {
    throw new RangeError("Use at least two stations");
  }
  const bed = [];
  for (const p of stations) {
    if (!point(p) || p.d <= 0 || (bed.length && p.x <= bed.at(-1).x)) {
      throw new RangeError("Bed stations need increasing X and positive depth");
    }
    bed.push({ x: p.x, d: p.d });
  }
  if (!Number.isFinite(bed.at(-1).x - bed[0].x)) throw new RangeError("Cannot represent section span");
  function gap(a, b) {
    if (!point(a) || !point(b)) throw new RangeError("Use finite X and nonnegative depth");
    if (a.x > b.x) [a, b] = [b, a];
    if (a.x < bed[0].x || b.x > bed.at(-1).x) throw new RangeError("Path leaves the tank section");
    let result;
    function check(x, left, right) {
      const d = a.x === b.x ? Math.max(a.d, b.d) : at(a, b, x);
      const floor = at(left, right, x);
      const gap = floor - d;
      if (!Number.isFinite(gap)) throw new RangeError("Cannot represent gap");
      if (!result || gap < result.gap) result = { x, d, floor, gap };
    }
    for (let i = 1; i < bed.length; i++) {
      const left = bed[i - 1], right = bed[i];
      if (left.x > b.x) break;
      if (right.x < a.x) continue;
      check(Math.max(a.x, left.x), left, right);
      check(Math.min(b.x, right.x), left, right);
    }
    return result;
  }
  return { gap, stations: Object.freeze(bed.map(Object.freeze)) };
}

const { left, right, axis, floor, ramp, width, lateral, forward } = room;
const plane = focus(shot.back);
const [w, h] = shot.gate.map((a) => pupilRadius + (a / (2 * shot.focal) + pupilRadius / plane) * plane);
export const reserve = Object.freeze({ w, top: axis - h, bottom: axis + h });
const bottomLeft = { x: -w, d: reserve.bottom };
const bottomRight = { x: w, d: reserve.bottom };
const source = ({ x, d }) => ({ x: x + lateral * d, d: 0 });
const edges = [{ x: left, d: floor }, { x: right, d: floor }];
const flat = section(edges);

function checkReserve(bed) {
  const eye = bed.gap(bottomLeft, bottomRight);
  const light = bed.gap(bottomRight, source(bottomRight));
  return { eye, light };
}

// Roundoff near contact must not turn a refusal into permission.
// This band is for the numerical decision, not a construction tolerance.
export const tolerance = 1e-8;
const reference = checkReserve(flat);
if (
  reserve.top <= 0 || forward * reserve.bottom > shot.back || range.x[0] - ramp <= w ||
  Math.min(reference.eye.gap, reference.light.gap) <= tolerance
) throw new Error("The bare stage or the bank range no longer fits this camera");

export function bank(x, depth) {
  for (const [value, key] of [[x, "x"], [depth, "depth"]]) {
    const [lo, hi] = range[key];
    if (!Number.isFinite(value) || value < lo || value > hi) {
      throw new RangeError("Use " + key + " in " + lo + "–" + hi + " mm");
    }
  }
  return section([
    edges[0],
    { x: x - ramp, d: floor },
    { x, d: depth },
    { x: x + width, d: depth },
    { x: x + width + ramp, d: floor },
    edges[1],
  ]);
}

// Gate sample → finite port → card → source. No paint or fluid state here.
function path(u, v) {
  const { farX, farY } = trace(u, v, 0, 0, plane);
  const card = { x: farX, d: axis - farY };
  return { card, sky: source(card) };
}
const [gx, gy] = shot.gate;
const corner = path(gx / 2, -gy / 2);
const cols = 72, rows = 48;
const grid = Array.from({ length: cols * rows }, (_, i) => {
  const p = path(
    gx * ((i % cols + 0.5) / cols - 0.5),
    gy * (0.5 - (Math.floor(i / cols) + 0.5) / rows),
  );
  if (flat.gap(p.card, p.sky).gap <= tolerance) throw new Error("Flat control blocks the lamp");
  return p;
});

export function inspect(x, depth) {
  return measure(bank(x, depth), x, depth);
}

export function control() {
  return measure(flat, null, floor);
}

function measure(bed, x, depth) {
  const { eye, light } = checkReserve(bed);
  if (eye.gap <= tolerance) throw new Error("Trial requires an unobstructed view of the whole card");
  const ray = bed.gap(corner.card, corner.sky);
  const blocked = [];
  let uncertain = 0;
  for (const [i, p] of grid.entries()) {
    const { gap } = bed.gap(p.card, p.sky);
    if (gap < -tolerance) blocked.push(i);
    else if (gap <= tolerance) uncertain++;
  }
  const hit = ray.gap < -tolerance || blocked.length > 0;
  const state = hit
    ? "blocked"
    : light.gap <= tolerance || uncertain || ray.gap <= tolerance
    ? "review"
    : "clear";
  return {
    state,
    x,
    depth,
    stations: bed.stations,
    eye,
    light,
    corner: { card: { ...corner.card }, sky: { ...corner.sky }, ...ray },
    grid: { cols, rows, blocked, uncertain },
  };
}
