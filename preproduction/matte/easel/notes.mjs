import { local, scale } from "./trace.mjs";
import { hang } from "../../sets/easel/easel.mjs";
import { boards } from "./studies.mjs";

function fields(record, names) {
  if (
    !record || typeof record !== "object" ||
    Object.keys(record).sort().join(" ") !== names ||
    names.split(" ").some((k) => !Object.hasOwn(record, k))
  ) {
    throw new Error("Expected only " + names.split(" ").join(", "));
  }
}

function checkNote(note) {
  fields(note, "on path radius title");
  const { title, on, radius, path } = note;
  if (
    typeof title !== "string" || !title.trim() || title.length > 100 ||
    !["near", "far"].includes(on) || !Number.isFinite(radius) || radius < 4 || radius > 80
  ) {
    throw new Error("Give the note a short title, near or far, and radius 4–80 px");
  }
  if (
    !Array.isArray(path) || !path.length || path.length > 64 ||
    !path.every((p) =>
      Array.isArray(p) && p.length === 2 && p.every(Number.isFinite) &&
      p[0] >= 0 && p[0] <= 960 && p[1] >= 0 && p[1] <= 540
    )
  ) {
    throw new Error("Give the stroke 1–64 points on the 960 × 540 board");
  }
}

// Notes are in drawing pixels. Only the ticket and the paintings can reach Sets.
export function openStudy(order) {
  fields(order, "board far near notes ticket");
  if (typeof order.board !== "string" || !Object.hasOwn(boards, order.board)) {
    throw new Error("Unknown drawing");
  }
  if (!Array.isArray(order.notes) || !order.notes.length || order.notes.length > 24) {
    throw new Error("Keep 1–24 notes with this drawing");
  }
  order.notes.forEach(checkNote);
  return hang(order.ticket, order.near, order.far);
}

// Fixed centres on a 4 px grid, once per cell in the union of round-ended strokes.
function footprint({ radius: r, path }) {
  const hits = new Set();
  for (let k = 0; k < path.length; k++) {
    const [a, b] = path[k], [x, y] = path[k - 1] ?? path[k];
    const dx = x - a, dy = y - b, d2 = dx * dx + dy * dy;
    const first = (p, q) => Math.max(0, Math.ceil((Math.min(p, q) - r - 2) / 4));
    const bottom = Math.min(540, Math.max(b, y) + r);
    const right = Math.min(960, Math.max(a, x) + r);
    for (let v = first(b, y) * 4 + 2; v <= bottom; v += 4) {
      for (let u = first(a, x) * 4 + 2; u <= right; u += 4) {
        const t = d2 ? Math.max(0, Math.min(1, ((u - a) * dx + (v - b) * dy) / d2)) : 0;
        if ((u - a - t * dx) ** 2 + (v - b - t * dy) ** 2 <= r * r) hits.add(v * 960 + u);
      }
    }
  }
  return hits;
}

export function readNote(pair, note) {
  checkNote(note);
  const { on, path, radius } = note, target = pair[on];
  const hits = footprint(note), marks = new Map();
  const nearTransmission = { clear: 0, mixed: 0, opaque: 0 };
  const farTransmission = { clear: 0, mixed: 0, opaque: 0 };
  function record(t, tally) {
    if (t.every((x) => x === 1)) tally.clear++;
    else if (t.every((x) => x === 0)) tally.opaque++;
    else tally.mixed++;
  }
  let outside = 0;
  for (const p of hits) {
    const u = p % 960, v = Math.floor(p / 960);
    const near = pair.near.sample(...local(pair.near, u, v));
    const far = pair.far.sample(...local(pair.far, u, v));
    record(near.transmit, nearTransmission);
    record(far.transmit, farTransmission);
    const face = on === "near" ? near : far;
    if (!face.inWindow) outside++;
    // Last brush contact on the requested face, even where obscured by the other.
    const last = face.history.findLast((m) => m.coverage > 0)?.lasso ?? "(bare)";
    marks.set(last, (marks.get(last) ?? 0) + 1);
  }
  return {
    title: note.title,
    on,
    samples: hits.size,
    outside,
    nearTransmission,
    farTransmission,
    last: Object.fromEntries([...marks.entries()].sort((p, q) => q[1] - p[1])),
    radiusMm: radius / scale(target),
    pathMm: path.map(([u, v]) => local(target, u, v)),
  };
}

export function palette(source, kind) {
  if (kind !== "edge" && kind !== "fill") throw new Error("Choose a fill or an edge");
  return source.split("\n").flatMap((row) => {
    const [name, id] = row.split("#")[0].trim().split(/\s+/);
    return name === kind ? [id] : [];
  });
}

// One optional carbon copy. Produce ordinary local Matte 1 marks; the board
// never follows them and no live constraint follows a changed ticket.
export function dab(order, note, side, fill, edge) {
  checkNote(note);
  const pair = openStudy(order);
  if (side !== "near" && side !== "far") throw new Error("Name a face");
  const face = pair[side], source = order[side];
  if (
    (fill !== "clear" && !palette(source, "fill").includes(fill)) ||
    !palette(source, "edge").includes(edge)
  ) throw new Error("Use a fill and edge from this painting");
  let i = 1;
  while (source.includes("dab" + i)) i++;
  const pen = "dab" + i, radius = note.radius / scale(face);
  const number = (x) => String(+x.toFixed(5));
  const rows = ["# From the drawing at this setting", "lasso " + pen + " disc " + number(radius)];
  if (fill === "clear") {
    fill = pen + "Lift";
    rows.push("fill " + fill + " solid clear");
  }
  let count = face.count;
  function add(u, v) {
    const [x, y] = local(face, u, v);
    if (Math.abs(x) + radius > face.width / 2 || Math.abs(y) + radius > face.height / 2) {
      throw new Error(
        "A dab would cross the paint window. Try a smaller brush or send the note back.",
      );
    }
    if (++count > 512) {
      throw new Error("This stroke exceeds 512 marks. Try fewer points or a wider brush.");
    }
    rows.push(["lay", pen, fill, edge, "at", number(x), number(y)].join(" "));
  }
  add(...note.path[0]);
  for (let k = 1; k < note.path.length; k++) {
    const [u, v] = note.path[k - 1], [x, y] = note.path[k];
    const n = Math.ceil(Math.hypot(x - u, y - v) / note.radius);
    for (let j = 1; j <= n; j++) add(u + (x - u) * j / n, v + (y - v) * j / n);
  }
  const next = { ...order, [side]: source.trimEnd() + "\n\n" + rows.join("\n") + "\n" };
  openStudy(next);
  return next;
}
