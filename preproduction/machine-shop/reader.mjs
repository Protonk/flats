// Local millimetres only. Keep the written dimensions with the numerical readings.
import { plus, ratio, read, times, value } from "../sets/work/brocot.mjs";
import { limits } from "./work/trial.mjs";

function refuse(line, code, reason) {
  const error = new Error(line + " · " + reason);
  error.line = line;
  error.code = code;
  throw error;
}

function expect(ok, line, message, code = "syntax") {
  if (!ok) refuse(line, code, message);
}

const name = /^[A-Z][A-Z0-9_-]{0,39}$/;
const half = ratio(1n, 2n);
const compare = (a, b) => a.p * b.q - b.p * a.q;

function parse(raw) {
  const [whole, decimals] = raw.split(".");
  return decimals ? ratio(BigInt(whole + decimals), 10n ** BigInt(decimals.length)) : read(raw);
}

function number(line, token, letter, signed = false) {
  expect(token?.startsWith(letter), line, "Expected " + letter);
  const raw = token.slice(1);
  expect(
    raw.length <= 64 && /^[+-]?\d+(?:\.\d+|\/\d+)?$/.test(raw),
    line,
    "Invalid " + letter,
  );
  let q;
  try {
    q = parse(raw);
  } catch {
    refuse(line, "syntax", "Invalid denominator for " + letter);
  }
  expect(
    signed || q.p > 0n,
    line,
    letter + " must be positive",
    "cut-rejected",
  );
  return raw;
}

// Exact and binary measurements must put the cut on the same side of the limit.
function check(line, exactPass, pass, reason, code = "cut-rejected") {
  if (exactPass !== pass) {
    refuse(line, "cut-review", "Gauge disagreement for " + reason);
  }
  if (!pass) refuse(line, code, reason);
}

function cut(line, shape, fields) {
  const [id, ...args] = fields;
  expect(id && name.test(id), line, "Expected a blank name");
  const axes = { DISC: "DT", RECT: "XYRT", ELLIPSE: "XYT" }[shape];
  const join = shape === "RECT" && args.length === 5 ? args.pop() : null;
  expect(
    !join || ["JOIN+X", "JOIN-X"].includes(join),
    line,
    "Unknown mating end",
  );
  expect(args.length === axes.length, line, "Expected " + axes);
  const exact = { r: null };
  for (const [i, letter] of [...axes].entries()) {
    exact[letter.toLowerCase()] = number(line, args[i], letter);
  }
  if (shape === "DISC") exact.x = exact.y = exact.d;
  const x = value(parse(exact.x)),
    y = value(parse(exact.y)),
    t = value(parse(exact.t));
  const r = exact.r && value(parse(exact.r));
  const X = parse(exact.x), Y = parse(exact.y), T = parse(exact.t);
  let radius = times(X, half), reading = x / 2;
  if (shape === "RECT") {
    radius = parse(exact.r);
    reading = r;
    check(
      line,
      compare(radius, times(X, half)) <= 0n &&
        compare(radius, times(Y, half)) <= 0n,
      2 * r <= Math.min(x, y),
      "Corners do not fit " + id,
    );
  }
  if (shape === "ELLIPSE") {
    check(line, compare(X, Y) >= 0n, x >= y, "Long axis must run along X");
    radius = ratio(Y.p * Y.p * X.q, 2n * Y.q * Y.q * X.p);
    reading = y / x * y / 2;
  }
  const minimum = t * limits.radiusPerThickness;
  check(
    line,
    compare(radius, times(T, half)) >= 0n,
    reading >= minimum,
    id + " radius " + reading + " mm below " + minimum + " mm",
  );
  return {
    id,
    shape,
    x,
    y,
    t,
    r,
    exact,
    join,
    radius: reading,
    minimum,
    features: { centre: [0, 0, 0] },
  };
}

function finish(line, part, width) {
  const { x, y, t, exact } = part;
  const w = value(parse(width));
  check(
    line,
    compare(parse(width), times(parse(exact.t), half)) < 0n,
    2 * w < t,
    "Bevels consume the entire side of " + part.id,
  );
  // A passed cut has radius ≥ T/2. Check the numerical inset as well.
  expect(
    w < part.radius && x / 2 - w < x / 2 && y / 2 - w < y / 2 &&
      t / 2 - w < t / 2,
    line,
    "Cannot resolve the inset on " + part.id,
    "cut-review",
  );
  part.w = w;
  exact.w = width;
  part.features.knee = [x / 2 - w, 0, -t / 2];
  part.faces = {
    top: { z: t / 2, inset: w },
    underside: { z: -t / 2, inset: w },
  };
}

function register(line, fields, pieces) {
  const [east, to, west, dx, dy, dz] = fields;
  expect(
    fields.length === 6 && to === "TO",
    line,
    "Expected REGISTER moving TO fixed X Y Z",
  );
  const a = pieces.get(west), b = pieces.get(east);
  expect(
    pieces.size === 2 && a?.join === "JOIN+X" && b?.join === "JOIN-X",
    line,
    "Need two opposing square ends",
    "joint-rejected",
  );
  for (const key of ["y", "r", "t"]) {
    check(
      line,
      compare(parse(a.exact[key]), parse(b.exact[key])) === 0n,
      a[key] === b[key],
      "Mismatch in " + key.toUpperCase(),
      "joint-rejected",
    );
  }
  const offset = [dx, dy, dz].map((word, i) => parse(number(line, word, "XYZ"[i], true)));
  const required = times(plus(parse(a.exact.x), parse(b.exact.x)), half);
  const [x, y, z] = offset.map(value);
  check(
    line,
    compare(offset[0], required) === 0n && offset[1].p === 0n &&
      offset[2].p === 0n,
    x === (a.x + b.x) / 2 && y === 0 && z === 0,
    "Require a full side at X" + value(required) + " Y0 Z0",
    "joint-rejected",
  );
  return {
    members: [west, east],
    offset: [x, y, z],
    exactOffset: [dx, dy, dz].map((word) => word.slice(1)),
  };
}

function fuse(line, fields, pieces, registration) {
  const [west, east, as, id] = fields;
  expect(
    registration && registration.members[0] === west &&
      registration.members[1] === east,
    line,
    "Register the named pair first",
    "joint-rejected",
  );
  expect(
    fields.length === 4 && as === "AS" && name.test(id) && !pieces.has(id),
    line,
    "Name a new assembly with AS",
  );
  const a = pieces.get(west), b = pieces.get(east);
  // WEST stays at zero. The envelope runs from −a.x/2 to a.x/2 + b.x.
  const centre = [b.x / 2, 0, 0];
  return {
    ...registration,
    id,
    centre,
    contactArea: a.y * a.t,
    seamX: a.x / 2,
    x: a.x + b.x,
    y: a.y,
    t: a.t,
    r: a.r,
    exposed: ["top", "underside", "outer rim"],
  };
}

function finishJoint(line, joint, pieces, width) {
  const [west, east] = joint.members.map((id) => pieces.get(id));
  finish(line, west, width);
  finish(line, east, width);
  // Each member retains a full painted edge at the buried interface.
  for (const piece of [west, east]) {
    for (const face of Object.values(piece.faces)) {
      face.untrimmed = piece.join.slice(4);
    }
    if (piece === west) delete piece.features.knee;
    piece.memberOf = joint.id;
  }
  const { x, y, r } = joint;
  const w = west.w;
  joint.w = w;
  joint.paintArea = (x - 2 * w) * (y - 2 * w) - (4 - Math.PI) * (r - w) ** 2;
  joint.flatSeamSpan = y - 2 * w;
  joint.faces = {
    top: { z: joint.t / 2, inset: w },
    underside: { z: -joint.t / 2, inset: w },
  };
}

export function readTicket(text, { shop = false } = {}) {
  expect(
    typeof text === "string" && text.length <= 65536,
    "JOB",
    "Expected up to 65536 characters",
  );
  const rows = text.trim().split(/\r?\n/).map((row) => row.trim().split(/\s+/));
  const [header, units, stock, ...body] = rows;
  expect(
    header.length === 2 && header[0] === "JOB" && name.test(header[1]),
    "JOB",
    "Expected JOB name",
  );
  expect(units?.join(" ") === "UNITS MM", "UNITS", "Expected UNITS MM");
  expect(stock?.join(" ") === "STOCK PURE", "STOCK", "Expected STOCK PURE");
  const pieces = new Map();
  let registration = null, joint = null, status = null, previous = -1;
  for (const [line, op, ...fields] of body) {
    expect(
      /^N\d{1,9}$/.test(line) && +line.slice(1) > previous,
      line,
      "Expected increasing N numbers",
    );
    previous = +line.slice(1);
    if (op === "RELEASE") {
      expect(
        !fields.length && status === "inspected" && shop === true,
        line,
        "Only the shop may release an inspected order",
        "release-refused",
      );
      status = "released";
      continue;
    }
    expect(!status, line, "Order closed after inspection");
    if (["DISC", "RECT", "ELLIPSE"].includes(op)) {
      expect(
        !registration && !pieces.has(fields[0]),
        line,
        "Duplicate name or cut after registration",
      );
      const part = cut(line, op, fields);
      pieces.set(part.id, part);
    } else if (op === "REGISTER") {
      expect(!registration, line, "Only one registration", "joint-rejected");
      registration = register(line, fields, pieces);
    } else if (op === "FUSE") {
      expect(!joint, line, "Already fused", "joint-rejected");
      joint = fuse(line, fields, pieces, registration);
    } else if (op === "BEVEL") {
      const [id, width, angle] = fields;
      expect(
        fields.length === 3 && angle === "A45",
        line,
        "Expected BEVEL name W width A45",
      );
      const w = number(line, width, "W");
      if (joint && id === joint.id) {
        expect(!joint.w, line, "Already beveled");
        finishJoint(line, joint, pieces, w);
      } else {
        const part = pieces.get(id);
        expect(part && !part.w, line, "Unknown or finished blank " + id);
        expect(
          !part.join,
          line,
          "Fuse the square ends before beveling",
          "joint-rejected",
        );
        finish(line, part, w);
      }
    } else if (op === "INSPECT") {
      expect(
        !fields.length && pieces.size,
        line,
        "Expected INSPECT after cuts",
      );
      for (const part of pieces.values()) {
        expect(
          !part.join || joint,
          line,
          "Exposed square end on " + part.id,
          "joint-rejected",
        );
        expect(part.w, line, "Missing bevel on " + (joint?.id ?? part.id));
      }
      status = "inspected";
    } else refuse(line, "unsupported", "Unknown operation " + op);
  }
  expect(status, "EOF", "Missing INSPECT");
  return {
    job: header[1],
    status,
    stock: "PURE",
    units: "MM",
    parts: Object.fromEntries(pieces),
    joint,
  };
}
