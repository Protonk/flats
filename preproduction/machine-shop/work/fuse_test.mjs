import assert from "node:assert/strict";
import { readTicket } from "../reader.mjs";

import paper from "../trials/panel.txt" with { type: "text" };

const panel = paper.trim().replace("\nN070 RELEASE", "");

Deno.test("only the outer perimeter is eased after fusion", () => {
  const { parts: { WEST, EAST }, joint } = readTicket(panel);
  assert.deepEqual(joint.members, ["WEST", "EAST"]);
  assert.equal(joint.id, "PANEL");
  assert.deepEqual(joint.offset, [40, 0, 0]);
  assert.equal(joint.contactArea, 48);
  assert.equal(joint.seamX, 20);
  assert.equal(joint.flatSeamSpan, 23.7);
  assert.equal(WEST.memberOf, "PANEL");
  assert.equal(WEST.faces.top.untrimmed, "+X");
  assert.equal(EAST.faces.top.untrimmed, "-X");
  assert.equal(WEST.features.knee, undefined);
  assert.equal(EAST.features.knee[0], 19.85);
  assert.ok(Math.abs(joint.paintArea - (79.7 * 23.7 - (4 - Math.PI) * 1.85 ** 2)) < 1e-10);
  const unequal = panel.replace("WEST X40", "WEST X36").replace("WEST X40", "WEST X76/2");
  const shifted = readTicket(unequal).joint;
  assert.deepEqual(shifted.centre, [20, 0, 0]);
  assert.equal(shifted.centre[0] - shifted.x / 2, -18);
  assert.equal(shifted.centre[0] + shifted.x / 2, 58);
  assert.deepEqual(shifted.offset, [38, 0, 0]);
  assert.equal(shifted.exactOffset[0], "76/2");
  assert.equal(shifted.seamX, 18);
});

Deno.test("refuse gaps, excess contact, unburied ends, and a second operation at the join", () => {
  // One point, one line, partial patches, overlap and a gap.
  for (const where of ["X40 Y24 Z2", "X40 Y24 Z0", "X40 Y1 Z0", "X40 Y0 Z2", "X40 Y0 Z1", "X39 Y0 Z0", "X41 Y0 Z0"]) {
    assert.throws(() => readTicket(panel.replace("X40 Y0 Z0", where)), {
      line: "N030",
      code: "joint-rejected",
    });
  }
  assert.throws(() => readTicket(panel.replace("X40 Y0", "X39.9999999999999999999 Y0")), {
    line: "N030",
    code: "cut-review",
  });
  assert.throws(() => readTicket(panel.replace("JOIN+X", "JOIN-X")), {
    line: "N030",
    code: "joint-rejected",
  });
  assert.throws(() => readTicket(panel.replace("R2 T2", "R2 T3")), {
    line: "N030",
    code: "joint-rejected",
  });
  assert.throws(() => readTicket(panel.replace("N030 REGISTER EAST TO WEST X40 Y0 Z0\n", "")), {
    line: "N040",
    code: "joint-rejected",
  });
  assert.throws(
    () => readTicket(panel.replace("N030 REGISTER", "N025 BEVEL WEST W0.15 A45\nN030 REGISTER")),
    { line: "N025", code: "joint-rejected" },
  );
  assert.throws(() => readTicket(panel.replace(/N030[^]+/, "N030 INSPECT")), {
    line: "N030",
    code: "joint-rejected",
  });
  assert.throws(() => readTicket(panel.replace("AS PANEL", "AS EAST")), { line: "N040", code: "syntax" });
  assert.throws(() => readTicket(panel.replace("N060", "N055 FUSE WEST EAST AS EXTRA\nN060")), {
    line: "N055",
    code: "joint-rejected",
  });
});
