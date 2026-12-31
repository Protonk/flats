import assert from "node:assert/strict";
import { readTicket } from "../reader.mjs";
import { blanks } from "./gauges.mjs";
import { limits, stock } from "./trial.mjs";

import paper from "../trials/shelf.txt" with { type: "text" };

const shelf = paper.trim();

function refused(ticket, line, code) {
  assert.throws(
    () => readTicket(ticket),
    (e) => e.line === line && e.code === code && e.message.includes(line),
  );
}

Deno.test("read the loose order beside the centered trial without placing it", () => {
  const result = readTicket(shelf);
  const { BED, LIP } = result.parts;
  const { bed, lip, disc } = blanks(stock, limits);
  assert.equal(BED.radius, bed.radius);
  assert.equal(LIP.radius, lip.radius);
  assert.deepEqual(LIP.features.knee, [59.85, 0, -1]);
  assert.deepEqual(BED.faces.top, { z: 1, inset: 0.15 });
  assert.deepEqual(LIP.faces.underside, { z: -1, inset: 0.15 });
  assert.equal(result.joint, null);
  assert.equal(result.status, "inspected");
  assert.deepEqual(JSON.parse(JSON.stringify(result)), result);
  const round = readTicket(
    shelf.replace("ELLIPSE LIP X120 Y24", "DISC LIP D48"),
  );
  assert.equal(round.parts.LIP.radius, disc.radius);
  refused(shelf.replace("Y24", "Y12"), "N020", "cut-rejected");
  refused(shelf.replace("R8", "R41"), "N010", "cut-rejected");
  refused(shelf.replace("X120", "X12"), "N020", "cut-rejected");
  refused(shelf.replace("W0.15", "W1"), "N030", "cut-rejected");
});

Deno.test("preserve decimal and p/q spellings alongside approximate local readings", () => {
  const ticket = shelf.replace("X120", "X372/3").replace("W0.15", "W3/20")
    .replace("W0.15", "W0.250");
  const { BED, LIP } = readTicket(ticket).parts;
  assert.equal(BED.exact.w, "3/20");
  assert.equal(LIP.exact.x, "372/3");
  assert.equal(LIP.exact.w, "0.250");
  assert.deepEqual(LIP.features.knee, [61.75, 0, -1]);
  const edge = shelf.replace("X120 Y24", "X8 Y4");
  assert.equal(readTicket(edge).parts.LIP.radius, 1);
  refused(edge.replace("Y4", "Y3.999999999999999999"), "N020", "cut-review");
  refused(
    shelf.replace("W0.15", "W0.999999999999999999"),
    "N030",
    "cut-review",
  );
  refused(
    shelf.replace("W0.15", "W1/1000000000000000000000"),
    "N030",
    "cut-review",
  );
});

Deno.test("a ticket ends at inspection unless the shop signs the last line", () => {
  const signed = shelf + "\nN060 RELEASE";
  refused(signed, "N060", "release-refused");
  assert.equal(readTicket(signed, { shop: true }).status, "released");
  assert.throws(() => readTicket(signed + "\nN070 RELEASE", { shop: true }), {
    code: "release-refused",
  });
  assert.throws(
    () =>
      readTicket(signed.replace("N050 INSPECT", "N050 RELEASE"), {
        shop: true,
      }),
    { line: "N050", code: "release-refused" },
  );
  refused(shelf.replace("N050 INSPECT", ""), "EOF", "syntax");
  refused(shelf.replace("N040", "N030"), "N030", "syntax");
  refused(shelf.replace("LIP X", "BED X"), "N020", "syntax");
  refused(shelf.replace("N040 BEVEL LIP W0.15 A45\n", ""), "N050", "syntax");
  refused(shelf.replace("N030 BEVEL", "N030 FROST"), "N030", "unsupported");
  refused(shelf.replace("A45", "A30"), "N030", "syntax");
  refused(shelf.replace("UNITS MM", "UNITS INCH"), "UNITS", "syntax");
  refused(shelf.replace("PURE", "ICE"), "STOCK", "syntax");
  refused(shelf + "\nN060 PLACE BED", "N060", "syntax");
});

Deno.test("malformed numbers and oversized requests never reach inspection", () => {
  for (
    const width of [
      "NaN",
      "Infinity",
      "1e3",
      "24/0",
      "1".repeat(65),
      "3/5/2",
      "24x",
    ]
  ) {
    refused(shelf.replace("Y24", "Y" + width), "N020", "syntax");
  }
  refused(shelf.repeat(1000), "JOB", "syntax");
});
