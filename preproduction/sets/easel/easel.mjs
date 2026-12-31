import { readTicket } from "../../machine-shop/reader.mjs";
import { register } from "../../matte/work/register.mjs";
import home from "./home.ticket" with { type: "text" };
import recut from "./recut.ticket" with { type: "text" };
import refused from "./refused.ticket" with { type: "text" };

export const tickets = Object.freeze({ home, recut, refused });

// Fixed seat dimensions in mm. The step is measured between undersides.
const stepMm = 10;

function seat(delivery, source, name, width, height, stop) {
  const part = delivery.parts[name];
  if (part?.shape !== "RECT" || !part.features.knee) {
    throw new Error("Need the right underside knee of a loose RECT " + name);
  }
  const paint = register(source, delivery);
  if (paint.face.name !== name || paint.face.side !== "front") {
    throw new Error("Expected face " + name + " front");
  }
  if (paint.width !== width || paint.height !== height) {
    throw new Error(name + " requires window " + width + " " + height);
  }
  const [x, y, z] = part.features.knee;
  return {
    ...paint,
    stop,
    centreX: stop[0] - x,
    centreY: stop[1] - y,
    centreZ: stop[2] - z,
  };
}

export function hang(ticketText, nearText, farText) {
  if (arguments.length !== 3) throw new Error("Supply only the ticket and two paintings");
  const delivery = readTicket(ticketText);
  if (delivery.joint || Object.keys(delivery.parts).length !== 2) {
    throw new Error("The easel seats two loose blanks");
  }
  const near = seat(delivery, nearText, "NEAR", 100, 58, [53.85, 0, stepMm]);
  const far = seat(delivery, farText, "FAR", 400, 232, [203.85, 0, 0]);
  // The whole of FAR lies below its top. All of NEAR lies above its underside.
  const gapMm = near.centreZ + delivery.parts.NEAR.faces.underside.z - (far.centreZ + far.origin[2]);
  if (!(gapMm > 0)) throw new RangeError("The step cannot separate the two full blanks");
  return { near, far, gapMm, delivery };
}
