import arch from "./arch.ticket" with { type: "text" };
import wall from "./wall.ticket" with { type: "text" };
import { readTicket } from "../../machine-shop/reader.mjs";
import {
  between,
  plus,
  ratio,
  read,
  show,
  times,
  value,
} from "../work/brocot.mjs";

export const drawings = {
  arch: { ticket: arch, fixed: "RECESS", moving: "VAULT" },
  wall: { ticket: wall, fixed: "LEDGE", moving: "SHOULDER" },
};

export const fixture = {
  face: "underside",
  packing: "fixed-thickness",
  guide: ["centre", "knee"],
  pivot: "knee",
  feed: "6",
  stops: ["1/5", "1/3"],
  advance: ["1"],
};

function keys(object, fields) {
  if (
    Object.keys(object).sort().join(" ") !== fields.split(" ").sort().join(" ")
  ) throw new Error("Unexpected construction fields");
}

function bearing(part, face, name) {
  const point = part.features[name];
  if (
    !Object.hasOwn(part.features, name) || !Object.hasOwn(part.faces, face) ||
    (name !== "centre" && point[2] !== part.faces[face].z)
  ) throw new Error("Missing face bearing");
  return [point[0], part.faces[face].z];
}

// Continuous screw travel, indexed quarter-turn detents only.
export function hang(drawing, order = fixture) {
  keys(drawing, "ticket fixed moving");
  keys(order, "face guide pivot feed stops advance packing");
  const job = readTicket(drawing.ticket);
  const fixed = job.parts[drawing.fixed], moving = job.parts[drawing.moving];
  if (
    !Object.hasOwn(job.parts, drawing.fixed) ||
    !Object.hasOwn(job.parts, drawing.moving) || fixed === moving ||
    Object.keys(job.parts).length !== 2 || job.joint
  ) throw new Error("Need two distinct loose blanks");
  if (
    order.guide.length !== 2 || order.stops.length !== 2 ||
    !order.advance.length
  ) throw new Error("Incomplete order");
  const [origin, end] = order.guide.map((name) =>
    bearing(fixed, order.face, name)
  );
  const direction = Math.sign(end[0] - origin[0]);
  if (!direction) throw new Error("Collapsed guide");
  if (!["flush", "fixed-thickness"].includes(order.packing)) {
    throw new Error("Unknown packing");
  }
  const packing = order.packing === "flush" ? 0 : fixed.t;
  const pin = bearing(moving, order.face, order.pivot);
  const pitch = read(order.feed);
  if (pitch.p <= 0n) throw new Error("Positive screw pitch required");
  const train = between(...order.stops);
  const handle = order.advance.map((token) => read(token)).reduce(
    plus,
    ratio(0n),
  );
  const travel = times(handle, pitch);
  const dip = times(handle, read(train.pick));
  const index = times(dip, ratio(4n));
  if (index.q !== 1n) throw new Error("Between detents");
  const d = direction * value(travel);
  if (Math.abs(d) > Math.abs(end[0] - origin[0])) {
    throw new Error("Beyond the guide");
  }
  const [c, s] =
    [[1, 0], [0, 1], [-1, 0], [0, -1]][Number((index.p % 4n + 4n) % 4n)];
  function point(x, z) {
    const dx = x - pin[0], dz = z - pin[1];
    return [c * dx - s * dz, s * dx + c * dz];
  }
  function place(x, z) {
    const [u, v] = point(x, z);
    return [u + d, v - packing];
  }
  function swapped(x, z) {
    const [u, v] = point(x, z);
    return [u + c * d, v + s * d - packing];
  }
  function outline(part, project) {
    const a = part.x / 2, b = part.t / 2, w = part.w;
    return [
      [-a + w, -b],
      [a - w, -b],
      [a, -b + w],
      [a, b - w],
      [a - w, b],
      [-a + w, b],
      [-a, b - w],
      [-a, -b + w],
    ].map(([x, z]) => project(x, z));
  }
  const base = outline(fixed, (x, z) => [x - origin[0], z - origin[1]]);
  const blank = outline(moving, place);
  const gap = -Math.max(...blank.map((point) => point[1]));
  return {
    packing,
    gap,
    job: job.job,
    train,
    handle: show(handle),
    dip: show(dip),
    travel: show(travel),
    guide: [0, end[0] - origin[0]],
    base,
    blank,
    alternate: outline(moving, swapped),
    pivot: place(...pin),
    other: swapped(...pin),
    toe: place(-moving.x / 2, 0),
    clearance: "unresolved",
  };
}
