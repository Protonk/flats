// The program paints one registered face in its local mm. Nothing here knows
// where a camera, sun, solid edge or pixel is. Band order is 640, 550, 440 nm.
import { parse, rotation } from "./parse.mjs";

const clamp = (x) => Math.max(0, Math.min(1, x));

// Distance to the closest segment. A horizontal ray with half-open crossings
// supplies the sign. The closing side is a real side for both purposes.
function polygon(points) {
  const sides = points.map(([x, y], i) => {
    const [u, v] = points[(i + 1) % points.length];
    const dx = u - x, dy = v - y;
    return { x, y, dx, dy, v, length2: dx * dx + dy * dy };
  });
  return (x, y) => {
    let d2 = Infinity, inside = false;
    for (const e of sides) {
      const a = x - e.x, b = y - e.y;
      const t = clamp((a * e.dx + b * e.dy) / e.length2);
      d2 = Math.min(d2, (a - t * e.dx) ** 2 + (b - t * e.dy) ** 2);
      if ((e.y > y) !== (e.v > y) && a < b * e.dx / e.dy) inside = !inside;
    }
    return inside ? Math.sqrt(d2) : -Math.sqrt(d2);
  };
}

// Positive inward distance. The bounding circle is only a rejection test.
function shape(lasso) {
  const { radius, width, height, points } = lasso;
  switch (lasso.kind) {
    case "disc":
      return { reach: radius, inset: (x, y) => radius - Math.sqrt(x * x + y * y) };
    case "box":
      return {
        reach: Math.hypot(width, height) / 2,
        inset(x, y) {
          const u = Math.abs(x) - width / 2 + radius;
          const v = Math.abs(y) - height / 2 + radius;
          return radius - (u > 0 && v > 0 ? Math.sqrt(u * u + v * v) : Math.max(u, v));
        },
      };
    case "polygon":
      return { reach: Math.max(...points.map(([x, y]) => Math.hypot(x, y))), inset: polygon(points) };
    default:
      throw new Error("Unknown lasso");
  }
}

function prepare(mark) {
  const [c, s] = rotation(mark.angle);
  const [fx, fy] = rotation(mark.fill.angle ?? 0);
  return { ...mark, c, s, fx, fy, ...shape(mark.lasso) };
}

// A wash mixes pigments. An edge mixes the result with the existing marks.
// These are area shares. Even a fully transmitting mark replaces what it covers.
function lay(mark, x, y, out, history) {
  const dx = x - mark.x, dy = y - mark.y;
  if (Math.abs(dx) > mark.reach || Math.abs(dy) > mark.reach) return;
  const u = mark.c * dx + mark.s * dy;
  const v = mark.c * dy - mark.s * dx;
  const d = mark.inset(u, v);
  if (d < 0) return;
  const { fill, edge } = mark;
  const coverage = edge.kind === "feather" ? clamp(d / edge.width) : 1;
  const rim = edge.kind === "rim" && d < edge.width;
  const p = rim ? edge.p : fill.p;
  let mix = 0;
  if (!rim && fill.q) {
    const z = mark.fx * u + mark.fy * v;
    if (fill.kind === "bands") {
      const t = z / fill.period;
      mix = t - Math.floor(t) < fill.duty ? 0 : 1;
    } else {
      mix = clamp(0.5 + z / fill.span);
    }
  }
  const q = fill.q ?? p;
  for (let i = 0; i < 3; i++) {
    const r = (1 - mix) * p.reflect[i] + mix * q.reflect[i];
    const t = (1 - mix) * p.transmit[i] + mix * q.transmit[i];
    out[i] = (1 - coverage) * out[i] + coverage * r;
    out[i + 3] = (1 - coverage) * out[i + 3] + coverage * t;
  }
  if (history) {
    history.push({
      line: mark.line,
      copy: mark.copy,
      lasso: mark.lasso.name,
      fill: fill.name,
      edge: edge.name,
      inset: d,
      rim,
      coverage,
      first: p.name,
      second: mix > 0 ? q.name : null,
      mix,
    });
  }
}

export function compile(source) {
  const { version, face, width, height, marks } = parse(source);
  const layers = marks.map(prepare);
  const halfW = width / 2, halfH = height / 2;
  // Keep mark order in each bin. Probes bypass the index for a reference
  // reading at the same point, including the marks that were painted over.
  const n = 32;
  const cells = Array.from({ length: n * n }, () => []);
  const cell = (x, span) => Math.min(n - 1, Math.max(0, Math.floor((x / span + 0.5) * n)));
  for (const m of layers) {
    const left = cell(m.x - m.reach, width), right = cell(m.x + m.reach, width);
    const low = cell(m.y - m.reach, height), high = cell(m.y + m.reach, height);
    for (let j = low; j <= high; j++) {
      for (let i = left; i <= right; i++) cells[n * j + i].push(m);
    }
  }
  // A local drawing window. Keep paint clipped here even on the shadow pass.
  // The consumer still has to intersect the actual support first.
  function read(x, y, out, history) {
    if (!Number.isFinite(x) || !Number.isFinite(y)) throw new RangeError("Expected finite x, y in mm");
    if (!(out instanceof Float64Array) || out.length < 6) {
      throw new TypeError("Use a Float64Array of at least six values");
    }
    out[0] = out[1] = out[2] = 0;
    out[3] = out[4] = out[5] = 1;
    if (Math.abs(x) > halfW || Math.abs(y) > halfH) return;
    const candidates = history ? layers : cells[n * cell(y, height) + cell(x, width)];
    for (const mark of candidates) lay(mark, x, y, out, history);
  }

  function sample(x, y) {
    const history = [], out = new Float64Array(6);
    read(x, y, out, history);
    const reflect = Array.from(out.subarray(0, 3));
    const transmit = Array.from(out.subarray(3));
    const absorb = reflect.map((r, i) => Math.max(0, 1 - (r + transmit[i])));
    return {
      x,
      y,
      inWindow: Math.abs(x) <= halfW && Math.abs(y) <= halfH,
      reflect,
      transmit,
      absorb,
      history,
    };
  }
  return { version, face, width, height, count: marks.length, sample, read };
}
