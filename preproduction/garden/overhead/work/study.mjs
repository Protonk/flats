import { inspect } from "../../../sets/work/book.mjs";
import { orders } from "../../../sets/work/orders.mjs";
import { register } from "../../../matte/work/register.mjs";
import { focus, pupil, shot } from "../../../photography/work/camera.mjs";
import { sight } from "../../../photography/work/port.mjs";
import { encode } from "../../../ocean-science/work/seat.mjs";
import { png } from "../../../tools/png.mjs";
import lip from "./lip.matte" with { type: "text" };
import sand from "./sand.matte" with { type: "text" };
import long from "./long.set" with { type: "text" };

import ink from "./ink.set" with { type: "text" };

export const cuts = { shelf: orders.shelf, long, returned: orders.returned, ink };
export const rig = {
  portZ: 16, filmWidth: shot.gate[0], sunX: .55, sunY: -.25, diffuse: .76, gain: .47,
};

// Travel in mm down from the point (x,y,z). A vertical ray has dx = dy = 0.
// Section.lean fixes the signs. The two directions share one rigid construction.
export function crossing(stage, x, y, z, dx, dy) {
  const { c, s, k, p, q } = stage;
  const denominator = c - dx * s;
  if (denominator <= 0) throw new RangeError("Grazing or reversed reading");
  const along = (x - p + dx * (z - q)) / denominator;
  const height = q - along * s;
  return { x: k + along, y: y + dy * (z - height), z: height };
}

export function hang(order, upper = lip, lower = sand) {
  const { report } = inspect(order);
  if (!report.shop) throw new Error("Supply a Shelf order");
  if (report.status !== "pass") {
    throw new Error(report.shop.delivery.reason ?? report.status);
  }
  const { delivery, hinge } = report.shop;
  const near = register(upper, delivery), far = register(lower, delivery);
  if (near.face.name !== "LIP" || near.face.side !== "back" ||
      far.face.name !== "BED" || far.face.side !== "front") {
    throw new Error("Paint the lip underside over the bed top");
  }
  const angle = report.travel.degrees * Math.PI / 180;
  const [p, q] = hinge.worldMm, k = delivery.parts.LIP.features.knee[0];
  const plane = focus(rig.portZ - far.origin[2]);
  return { report, near, far, plane, p, q, k, c: Math.cos(angle), s: Math.sin(angle) };
}

// Fixed broad fill plus a single angled ray in water. One matte response
// in each direction. Clear PURE stock is optically neutral in this study.
export function meter(stage, { bare = false, lipOnly = false } = {}) {
  const { portZ, sunX, sunY, diffuse, gain } = rig;
  const { near, far, plane } = stage, bed = far.origin[2];
  const upper = new Float64Array(6), lower = new Float64Array(6), shade = new Float64Array(6);
  return (x, y, px, py, out, details) => {
    const ray = sight(x, y, px, py, plane);
    const u = ray.x + (portZ - bed) * ray.dx, v = ray.y + (portZ - bed) * ray.dy;
    const cap = crossing(stage, ray.x, ray.y, portZ, ray.dx, ray.dy);
    const shadow = crossing(stage, u, v, bed, sunX, sunY);
    if (!(bed < cap.z && cap.z < portZ && bed < shadow.z)) {
      throw new RangeError("The specimen is outside the ordered section");
    }
    near.read(cap.x, cap.y, upper);
    far.read(u, v, lower);
    near.read(shadow.x, shadow.y, shade);
    for (let i = 0; i < 3; i++) {
      const screen = bare ? 1 : upper[i + 3];
      const lamp = bare ? 1 : diffuse + (1 - diffuse) * shade[i + 3];
      const foreground = bare ? 0 : upper[i];
      out[i] = gain * (foreground + screen * lamp * (lipOnly ? 0 : lower[i]));
    }
    if (details) {
      const top = near.sample(cap.x, cap.y);
      const bottom = far.sample(u, v);
      Object.assign(details, {
        cap, bed: [u, v], shadow, lastUpper: top.history.at(-1)?.lasso ?? "clear",
        lastLower: bottom.history.at(-1)?.lasso ?? "clear",
        through: bare ? 1 : upper[4], toSand: bare ? 1 : shade[4],
        linear: [...out],
      });
    }
  };
}

export function probe(stage, x = 0, y = 0, count = 256, controls) {
  const read = meter(stage, controls);
  const centre = {}, rgb = new Float64Array(3);
  read(x, y, 0, 0, rgb, centre);
  const sum = [0, 0, 0], record = {};
  let seen = 0;
  for (const [px, py] of pupil(count)) {
    read(x, y, px, py, rgb, record);
    for (let i = 0; i < 3; i++) sum[i] += rgb[i];
    if (record.through === 1) seen++;
  }
  return { centre, count, seen, mean: sum.map((v) => v / count) };
}

// A fixed 16:9 crop of the bench gate, with paired pupil samples.
// Share the pupil across film subsamples as in the camera's wide pass.
export function print(stage, options = {}) {
  const { width = 960, grid = 2, perPoint = 2, pinhole = false } = options;
  if (!Number.isInteger(width) || width < 16 || width > 1920 || width % 16 ||
      ![1, 2, 4].includes(grid) || ![1, 2, 4].includes(perPoint)) {
    throw new RangeError("Check the print dimensions and sampling");
  }
  const height = width * 9 / 16;
  const pitch = rig.filmWidth / width;
  const count = perPoint * grid * grid;
  const aperture = pupil(pinhole ? 1 : count);
  const read = meter(stage, options);
  const rgb = new Float64Array(3), sum = new Float64Array(3);
  const rows = new Uint8Array((width * 3 + 1) * height);
  let at = 0;
  for (let j = 0; j < height; j++) {
    at++;
    for (let i = 0; i < width; i++) {
      sum.fill(0);
      for (let a = 0; a < count; a++) {
        const cell = Math.floor(a / perPoint);
        const x = (i + (cell % grid + .5) / grid - width / 2) * pitch;
        const y = (height / 2 - j - (Math.floor(cell / grid) + .5) / grid) * pitch;
        const [px, py] = aperture[pinhole ? 0 : a];
        read(x, y, px, py, rgb);
        for (let k = 0; k < 3; k++) sum[k] += rgb[k];
      }
      for (const v of sum) rows[at++] = encode(v / count);
    }
  }
  return png(width, height, rows);
}
