import assert from "node:assert/strict";
import { orders } from "./orders.mjs";
import { fit, inspect } from "./book.mjs";
import { supports, ticket } from "./stock.mjs";
import { gateRange } from "./rings.mjs";

Deno.test("measure the loss before and after fitting, without quietly fitting the order", () => {
  const spare = inspect(orders.depth).report, bad = inspect(orders.spoiled).report;
  assert.equal(spare.status, "missed-mark");
  assert.equal(bad.status, "missed-light");
  assert.ok(bad.readings[0].left > .5);
  assert.equal(bad.travel.slide, 0);
  assert.deepEqual(bad.fit.outward.parents, ["2/9", "1/4"]);
  assert.deepEqual(bad.fit.shutter.parents, ["0", "1/3"]);
  assert.equal(bad.fit.order, orders.rings);
  assert.equal(spare.fit.order, orders.rings);
  const fitted = inspect(bad.fit.order).report;
  assert.equal(fitted.status, "pass");
  assert.equal(fitted.readings[0].left, 0);
  assert.equal(fitted.readings[1].right, 0);
  assert.ok(fitted.miss.left < -21);
  assert.equal(ticket(fitted), ticket(bad));
  assert.equal(ticket(fitted), ticket(inspect(orders.home).report));
});

Deno.test("respect non-unit depth gearing and refuse an empty request", () => {
  const nested = orders.depth.replace(
    "DRIVE card.depth FROM retreat",
    "GEAR transfer FROM retreat RATIO -1/2\nDRIVE card.depth FROM transfer",
  ).replace("retreat 3", "retreat -6");
  const proposal = fit(nested);
  assert.deepEqual(inspect(proposal.order).report.travel, inspect(orders.rings).report.travel);
  assert.equal(fit(orders.home).order, undefined);
  assert.equal(fit(orders.depth.replace("1/4px", "0px")).order, undefined);
  assert.throws(() => gateRange(24, 200));
  assert.throws(() => fit(orders.shelf));
});

Deno.test("all three glass allowances stay positive at the extreme guides", () => {
  for (const d of [0, 60]) {
    for (const slide of [-60, 60]) {
      const { card, shutter, accepted, bounds } = supports({ d, slide });
      assert.equal(card.lengthMm, 496);
      assert.equal(shutter.lengthMm, 816);
      assert.ok(accepted && Math.min(...Object.values(bounds)) > 8);
    }
  }
});

Deno.test("reorder the stock and hang it again by the same knee", () => {
  const first = inspect(orders.shelf).report, other = inspect(orders.returned).report;
  const bad = inspect(orders.rejected).report;
  assert.equal(bad.status, "cut-rejected");
  assert.equal(bad.shop.placement, null);
  assert.equal(first.status, "pass");
  assert.equal(other.status, "pass");
  assert.ok(other.shop.placement.shiftXmm < -1.88);
  assert.ok(Math.abs(first.shop.gap.minimumMm - other.shop.gap.minimumMm) < 1e-12);
  assert.notEqual(ticket(first), ticket(other));
  assert.ok(ticket(other).includes("W0.25 A45"));
  assert.doesNotMatch(ticket(other), /WHEEL|RELEASE|DRIVE/);
  assert.equal(ticket(first), ticket(inspect(orders.shelf.replace("dip 1", "dip 2")).report));
});

Deno.test("a rounded shop reading cannot grant clearance on a disagreed cut", () => {
  const cut = (l, w) =>
    inspect(orders.shelf.replace("120mm", l + "mm").replace("24mm", w + "mm")).report;
  const exact = cut("8", "4");
  assert.equal(exact.status, "pass");
  assert.equal(exact.shop.cut.reviewRequired, false);
  const below = cut("8", "399999999999999999/100000000000000000");
  assert.notEqual(ticket(exact), ticket(below));
  assert.match(ticket(below), /LIP X8 Y399999999999999999\/100000000000000000 T2/);
  assert.equal(below.shop.cut.radiusMm, exact.shop.cut.radiusMm);
  assert.equal(below.shop.cut.orderPasses, false);
  const roundedDown = cut("2601/200", "51/10");
  assert.equal(roundedDown.shop.cut.orderPasses, true);
  for (const r of [below, roundedDown]) {
    assert.equal(r.status, "cut-review");
    assert.equal(r.shop.cut.reviewRequired, true);
    assert.equal(r.shop.gap.minimumMm, null);
    assert.equal(r.shop.placement, null);
  }
});

Deno.test("tickets retain nonterminating lengths and bevels beside the original decimal forms", () => {
  const order = orders.shelf.replace("120mm", "361/3mm").replace("3/20mm", "1/7mm");
  const paper = ticket(inspect(order).report);
  assert.match(paper, /N020 ELLIPSE LIP X361\/3 Y24 T2/);
  assert.match(paper, /N030 BEVEL BED W0.15 A45\nN040 BEVEL LIP W1\/7 A45/);
});

Deno.test("send the literal request out and hang the returned knee, including a refusal", () => {
  const { shop } = inspect(orders.returned).report;
  const { BED, LIP } = shop.delivery.parts;
  assert.equal(shop.delivery.status, "inspected");
  assert.equal(BED.faces.top.z, 1);
  assert.equal(LIP.faces.underside.inset, 0.25);
  assert.deepEqual(shop.hinge.localKneeMm, [LIP.features.knee[0], LIP.features.knee[2]]);
  assert.equal(LIP.features.knee[0], 61.75);
  const reject = inspect(orders.rejected).report.shop;
  assert.equal(reject.delivery.line, "N020");
  assert.equal(reject.delivery.status, "cut-rejected");
  assert.equal(reject.delivery.parts, undefined);
  assert.equal(reject.placement, null);
  const bad = inspect(orders.spoiled).report;
  const corrected = inspect(orders.rings).report;
  assert.deepEqual(bad.glass.delivery, corrected.glass.delivery);
  assert.equal(bad.glass.delivery.parts.CARD.x, 496);
  assert.notEqual(bad.status, corrected.status);
});
