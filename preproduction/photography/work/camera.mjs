// Millimetres. Positive x to the right, y up. Both depths start at the wet face.
export const shot = {
  gate: [36, 24],
  focal: 32,
  fNumber: 10,
  airGap: 10,
  glass: 3,
  glassIndex: 1.5,
  waterIndex: 4 / 3,
  front: 96,
  back: 1584,
};

const { gate, focal, fNumber, airGap, glass, glassIndex, waterIndex, front, back } = shot;
export const pupilRadius = focal / (2 * fNumber);
export const focus = (depth) => airGap + glass / glassIndex + depth / waterIndex;

// Snell at parallel faces. Convert a transverse air slope to slope in medium n.
export function ratio(n, slopeSquared) {
  return 1 / Math.sqrt(n * n + (n * n - 1) * slopeSquared);
}

export function field(n) {
  const u = gate[0] / (2 * focal);
  return 2 * Math.atan(u * ratio(n, u * u)) * 180 / Math.PI;
}

// Keep the chief ray fixed when comparing focus settings. Aim the other rays
// at its point on the apparent focus plane in air, then trace the window.
export function trace(x, y, px, py, plane) {
  const u = x / focal - px / plane;
  const v = y / focal - py / plane;
  const r2 = u * u + v * v;
  const window = airGap + glass * ratio(glassIndex, r2);
  const water = ratio(waterIndex, r2);
  const a = window + front * water;
  const b = window + back * water;
  return { nearX: px + u * a, nearY: py + v * a, farX: px + u * b, farY: py + v * b };
}

// Equal areas on a disc. Each point has a partner directly across the pupil.
export function pupil(count) {
  if (count === 1) return [[0, 0]];
  if (!Number.isInteger(count) || count < 2 || count % 2) {
    throw new RangeError("Choose one pinhole or an even number of pupil samples");
  }
  const samples = [];
  for (let i = 0; i < count / 2; i++) {
    const radius = pupilRadius * Math.sqrt((2 * i + 1) / count);
    const angle = i * Math.PI * (Math.sqrt(5) - 1) / 2;
    const x = radius * Math.cos(angle), y = radius * Math.sin(angle);
    samples.push([x, y], [-x, -y]);
  }
  return samples;
}
