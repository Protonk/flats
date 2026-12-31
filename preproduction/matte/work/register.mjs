import { compile } from "./paint.mjs";

// An acceptance check for a whole centred window, including all clear pixels.
// The half-spans grow by the bevel before testing the *original* outline.
// The expanded box contains every bevel-radius disc centred on the window.
export function register(source, delivery) {
  if (!["inspected", "released"].includes(delivery?.status)) {
    throw new Error("Inspect the glass before registering a face");
  }
  const program = compile(source);
  const { name, side } = program.face;
  const panel = delivery.joint;
  const part = panel?.id === name ? panel : delivery.parts[name];
  if (!part?.faces || part.memberOf) throw new Error("Name the loose blank or completed panel");
  const face = part.faces[side === "front" ? "top" : "underside"];
  const x = program.width / 2 + face.inset, y = program.height / 2 + face.inset;
  const a = part.x / 2, b = part.y / 2;
  let inside;
  if (part.shape === "RECT" || part === panel) {
    const dx = Math.max(0, x - (a - part.r)), dy = Math.max(0, y - (b - part.r));
    inside = Math.hypot(dx, dy) < part.r;
  } else if (part.shape === "DISC" || part.shape === "ELLIPSE") {
    inside = Math.hypot(x / a, y / b) < 1;
  } else throw new Error("Unknown outline");
  if (!inside) throw new RangeError("Cannot certify the full paint window inside the bevel on " + name);
  // The member frames of a fused pair remain available for inspection.
  // A single painting on the panel uses its own centre and common X,Y axes.
  const centre = part === panel ? part.centre : part.features.centre;
  return { ...program, origin: [centre[0], centre[1], face.z], inset: face.inset };
}
