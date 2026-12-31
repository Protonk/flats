// Two opaque paintings. A clear part of the front sheet returns null.
// The swatches are chosen in sRGB and mixed in linear light.
function paint(hex) {
  return hex.match(/../g).map((pair) => {
    const c = parseInt(pair, 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
}

const [ink, stem, jade, rim, copper, sea, shelf, sand, wake, pink] = [
  "0b2325",
  "113334",
  "1c4742",
  "386155",
  "997055",
  "39716c",
  "588a79",
  "91a986",
  "ccce94",
  "d38968",
].map(paint);
const glint = [4, 3.4, 1.6];

// Smooth a hand-drawn height profile with cubic Hermite segments.
function contour(points) {
  const slope = points.map(([x, y], i) => {
    const [a, b] = points[i - 1] ?? [x, y];
    const [c, d] = points[i + 1] ?? [x, y];
    return (d - b) / (c - a);
  });
  return (x) => {
    let i = 0;
    while (i < points.length - 2 && x > points[i + 1][0]) i++;
    const [a, b] = points[i], [c, d] = points[i + 1];
    const t = Math.max(0, Math.min(1, (x - a) / (c - a)));
    return b + (d - b) * t * t * (3 - 2 * t) +
      (c - a) * t * (1 - t) * ((1 - t) * slope[i] - t * slope[i + 1]);
  };
}

const roof = contour([
  [-50, -11],
  [-34, -5],
  [-25, 4],
  [-16, 5],
  [-12, 8],
  [-4, 9],
  [5, 16],
  [15, 18],
  [19, 16],
  [28, 14],
  [32, 9],
  [34, 1],
  [48, -3],
]);
const floor = contour([
  [-50, -2],
  [-36, -6],
  [-29, -6],
  [-19, -12],
  [-10, -13],
  [-6, -16],
  [2, -14],
  [13, -8],
  [19, -8],
  [24, -3],
  [32, 0],
  [44, 6],
]);

export function foreground(x, y) {
  const top = y - roof(x), foot = floor(x) - y;
  if (top >= 0) {
    if (top < 0.28 && x > -17) return rim;
    if (top > 4 && top < 6 - x * 0.04) return stem;
    return top < 1.9 ? stem : ink;
  }
  if (foot >= 0) {
    if (foot < 0.32) return x > 8 ? copper : rim;
    if (foot < 1.3) return jade;
    if (foot < 3.6 || (foot > 8 && foot < 8.3)) return stem;
    return ink;
  }

  // One side of the rising branch is straight across the optical axis.
  // In the central millimetre its right edge is exactly x = 0.5.
  const bend = Math.max(0, Math.abs(y) - 1);
  const right = 0.5 + (y > 0 ? 0.065 : -0.031) * bend * bend;
  const width = 3.7 - 0.26 * y;
  if (y < 12 && x <= right && x >= right - width) {
    if (x > right - 0.18) return y > 4 ? copper : rim;
    return x < right - width + 0.6 ? jade : stem;
  }
  const fork = -2.8 - 0.8 * (y + 1) - 0.046 * (y + 1) ** 2;
  if (y > -4 && y < 6 && x < fork && x > fork - 0.26 * (6 - y)) return stem;
  return null;
}

const bank = contour([
  [-750, -25],
  [-460, -50],
  [-300, -32],
  [-200, -110],
  [50, -87],
  [145, -46],
  [230, -33],
  [395, 99],
  [590, 66],
  [750, 98],
]);

export function background(x, y, lit = true) {
  // A bright painted disc stands in for a reflection.
  if (lit && x * x + y * y <= 16) return glint;
  const beach = bank(x) - y;
  if (beach > 0) {
    if (beach < 9 || (beach > 36 && beach < 40 && x < 105)) return wake;
    if ((x - 61) ** 2 + 5 * (y + 131) ** 2 < 18 ** 2) return pink;
    return sand;
  }
  if ((x + 217) ** 2 + 25 * (y + 4) ** 2 < 82 ** 2) return pink;
  if ((x + 197) ** 2 + 8 * (y - 18) ** 2 < 28 ** 2) return copper;
  if (Math.abs(x + 217 + 0.25 * y) < 11 && y < -5) return jade;
  return beach > -39 ? shelf : sea;
}

export function sample({ nearX, nearY, farX, farY }, lit = true) {
  return foreground(nearX, nearY) ?? background(farX, farY, lit);
}
