import assert from "node:assert/strict";
import { register } from "./register.mjs";
import { readTicket } from "../../machine-shop/reader.mjs";
import panel from "../../machine-shop/trials/panel.txt" with { type: "text" };
import shelf from "../../machine-shop/trials/shelf.txt" with { type: "text" };

function coat(name, side = "front", size = "4 4") {
  return `matte 1
face ${name} ${side}
window ${size}
pigment copper reflect .8 .3 .1 transmit 0 0 0
fill warm solid copper
lasso stroke box 2 1 0
edge plain sharp
lay stroke warm plain at .25 0`;
}

Deno.test("both faces share X and Y, with opposite Z and an intact clear margin", () => {
  const delivery = readTicket(shelf);
  const before = JSON.stringify(delivery);
  for (const side of ["front", "back"]) {
    const sheet = register(coat("LIP", side), delivery);
    assert.deepEqual(sheet.origin, [0, 0, side === "front" ? 1 : -1]);
    assert.equal(sheet.sample(1, 0).reflect[0], .8);
    assert.equal(sheet.sample(-1, 0).transmit[0], 1);
  }
  assert.equal(JSON.stringify(delivery), before);
  assert.throws(() => register(coat("BED"), { status: "cut-rejected" }), /Inspect/);
  assert.throws(() => register(coat("LIP", "front", "110 18"), delivery), /bevel/);
  assert.throws(() => register(coat("BED", "front", "159 79"), delivery), /bevel/);
  assert.throws(() => register(coat("LOST"), delivery), /blank/);
  const disc = readTicket(shelf.replace("ELLIPSE LIP X120 Y24", "DISC LIP D20"));
  assert.throws(() => register(coat("LIP", "front", "15 15"), disc), /bevel/);
});

Deno.test("bridge carries one stroke through the buried joint in WEST coordinates", () => {
  const delivery = readTicket(panel, { shop: true });
  const ink = register(coat("PANEL").replace("at .25", "at 0"), delivery);
  assert.deepEqual(ink.origin, [delivery.joint.seamX, 0, 1]);
  for (const x of [-1, -.15, 0, .15, 1]) assert.equal(ink.sample(x, 0).reflect[0], .8);
  assert.throws(() => register(coat("WEST"), delivery), /completed panel/);
});
