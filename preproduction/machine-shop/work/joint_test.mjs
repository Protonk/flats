import { readTicket } from "../reader.mjs";

import ticket from "../trials/panel.txt" with { type: "text" };

Deno.test("shop reader returns the ideal fused panel geometry", () => {
  const report = readTicket(ticket, { shop: true });
  const { WEST, EAST } = report.parts;
  const { joint } = report;
  if (report.status !== "released") throw new Error("expected release");
  if (joint.contactArea !== WEST.y * WEST.t) throw new Error("patch area mismatch");
  if (joint.contactArea !== 48 || joint.x !== 80 || joint.y !== 24 || joint.t !== 2) {
    throw new Error("unexpected panel dimensions");
  }
  if (joint.flatSeamSpan !== 23.7) throw new Error("finished seam span mismatch");
  if (WEST.memberOf !== "PANEL" || EAST.memberOf !== "PANEL") {
    throw new Error("lost member identity");
  }
  if (WEST.faces.top.untrimmed !== "+X" || EAST.faces.top.untrimmed !== "-X") {
    throw new Error("buried face identity mismatch");
  }
  // Independent ideal section arithmetic: fused seam remains full thickness.
  const seamAtCenter = WEST.t;
  const outerWall = WEST.t - 2 * WEST.w;
  const bevelFirstSeam = WEST.t - 2 * WEST.w;
  const bevelFirstGroove = 2 * WEST.w;
  if (
    seamAtCenter !== 2 || outerWall !== 1.7 || bevelFirstSeam !== 1.7 || bevelFirstGroove !== 0.3
  ) {
    throw new Error("section arithmetic mismatch");
  }
});

Deno.test("reader rejects beveling a mating end before fusion", () => {
  const bad = ticket.replace("N040 FUSE", "N035 BEVEL WEST W0.15 A45\nN040 FUSE");
  try {
    readTicket(bad, { shop: true });
  } catch (error) {
    if (error.code !== "joint-rejected" || error.line !== "N035") throw error;
    return;
  }
  throw new Error("bevel-first order should be refused");
});

Deno.test("reader rejects a shifted registration and non-shop release", () => {
  const shifted = ticket.replace("X40 Y0 Z0", "X39.9 Y0 Z0");
  try {
    readTicket(shifted, { shop: true });
    throw new Error("shifted registration accepted");
  } catch (error) {
    if (error.code !== "joint-rejected") throw error;
  }
  try {
    readTicket(ticket, { shop: false });
    throw new Error("non-shop release accepted");
  } catch (error) {
    if (error.code !== "release-refused") throw error;
  }
});
