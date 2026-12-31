// Fractions stay exact until a locked construction asks for a length or angle.
export function ratio(p, q = 1n) {
  if (q <= 0n) throw new RangeError("The denominator must be positive");
  let a = p < 0n ? -p : p, b = q;
  while (b) [a, b] = [b, a % b];
  return { p: p / a, q: q / a };
}

export function read(token) {
  if (!/^[+-]?\d+(\/\d+)?$/.test(token)) throw new SyntaxError("Expected an integer or fraction");
  const [n, d = "1"] = token.split("/");
  return ratio(BigInt(n), BigInt(d));
}

export const show = ({ p, q }) => q === 1n ? String(p) : p + "/" + q;
export const times = (a, b) => ratio(a.p * b.p, a.q * b.q);
export const plus = (a, b) => ratio(a.p * b.q + b.p * a.q, a.q * b.q);
export function value({ p, q }) {
  const x = Number(p) / Number(q);
  if (!Number.isFinite(x) || (p !== 0n && x === 0)) {
    throw new RangeError("Wheel reading exceeds numerical precision");
  }
  return x;
}

// Signed numerator of (a − b). A batch of like steps replaces a neighbour
// by a+k*b, with the SAME operation on its denominator. This preserves
// determinant one and skips only candidates outside the open interval.
const cross = (a, b) => a.p * b.q - b.p * a.q;
const step = (a, b, k) => ({ p: a.p + k * b.p, q: a.q + k * b.q });

export function between(lower, upper) {
  const low = read(lower), high = read(upper);
  let left = ratio(0n), right = ratio(1n);
  if (low.p < 0n || high.p > high.q || cross(high, low) <= 0n) {
    throw new RangeError("Choose a nonempty interval of reductions between 0 and 1");
  }
  const path = [];
  while (true) {
    const middle = step(left, right, 1n);
    if (cross(middle, low) <= 0n) {
      const count = cross(low, left) / cross(right, low);
      left = step(left, right, count);
      path.push("R" + count);
    } else if (cross(middle, high) >= 0n) {
      const count = cross(right, high) / cross(high, left);
      right = step(right, left, count);
      path.push("L" + count);
    } else {
      // Setting.lean checks why no smaller denominator can fit this bracket.
      return {
        bounds: [show(low), show(high)],
        parents: [show(left), show(right)],
        path,
        pick: show(middle),
      };
    }
  }
}

// Keep the distinction between a measured interval and the exact interval
// on which we issue the certificate. Shrink each end inward on a 1e-9 grid.
// This convention alone gives no bound on optical error.
export function reduction([low, high]) {
  if (![low, high].every(Number.isFinite)) throw new RangeError("Expected finite measurements");
  const scale = 1_000_000_000;
  const l = Math.max(0, Math.floor(low * scale) + 1);
  const h = Math.min(scale, Math.ceil(high * scale) - 1);
  const result = { measured: [low, high] };
  if (l >= h) return { ...result, pick: null };
  return { ...result, ...between(l + "/" + scale, h + "/" + scale) };
}
