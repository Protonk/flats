// The same line, broad stroke and short touch as Garden v0.
export function mix(a, b, t) {
  const x = parseInt(a, 16), y = parseInt(b, 16);
  let c = 0;
  for (const k of [16, 8, 0]) {
    const p = (x >> k) & 255, q = (y >> k) & 255;
    c = 256 * c + Math.round(p + Math.max(0, Math.min(1, t)) * (q - p));
  }
  return c.toString(16).padStart(6, "0");
}

// Interpolate the turn and the opening of the hairs together.
function curve(knots) {
  const path = [];
  for (let i = 0; i + 1 < knots.length; i++) {
    const b = knots[i], c = knots[i + 1];
    const a = knots[i - 1] || b, d = knots[i + 2] || c;
    for (let j = 0; j < 6; j++) {
      const point = [], t = j / 6;
      for (let k = 0; k < 3; k++) {
        const x = b[k] ?? 1, y = c[k] ?? 1;
        const u = (y - (a[k] ?? 1)) / 2, v = ((d[k] ?? 1) - x) / 2;
        const z = x +
          t * (u + t * (3 * (y - x) - 2 * u - v + t * (u + v - 2 * (y - x))));
        point.push(k === 2 ? Math.max(0, z) : z);
      }
      path.push(point);
    }
  }
  const [x, y, w = 1] = knots.at(-1);
  return [...path, [x, y, w]];
}

export function brushes(put, group) {
  function line(hex, w, points, body = 1, load = 95, pressure = .92) {
    put(curve(points), hex, w, { group, body, load, pressure });
  }

  // On the broad brushes write the actual width at each knot.
  function lay(hex, points, body = 1, load = 410) {
    const width = Math.max(...points.map((p) => p[2]));
    line(hex, width, points.map(([x, y, w]) => [x, y, w / width]), body, load);
  }

  // A short pull, tapering into the next one. r and h are half lengths.
  function touch(hex, x, y, r, h, tilt = 0, body = 1) {
    const X = r * Math.cos(tilt), Y = r * Math.sin(tilt);
    line(
      hex,
      h * 2,
      [
        [x - X, y - Y, .2],
        [x - .6 * X, y - .6 * Y, .9],
        [x + .18 * X, y + .18 * Y, 1],
        [x + X, y + Y, .14],
      ],
      body,
      r > 20 ? 98 : 36,
    );
  }
  return { lay, line, touch };
}
