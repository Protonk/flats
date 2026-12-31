import assert from "node:assert/strict";
import { between, read, reduction, show } from "./brocot.mjs";
import { lock, resolve } from "./train.mjs";
import rings from "../trials/rings.set" with { type: "text" };
import shelf from "../trials/shelf.set" with { type: "text" };

Deno.test("the first interior mediant fits and certifies the least denominator", () => {
  const result = between("2231/10000", "2338/10000");
  assert.deepEqual(result.parents, ["2/9", "1/4"]);
  assert.equal(result.pick, "3/13");
  assert.equal(between("2/9", "1/4").pick, "3/13");
  assert.equal(between("0", "1/10000000000").pick, "1/10000000001");
  assert.equal(reduction([.30, .29]).pick, null);
  assert.equal(reduction([.3, .3000000001]).pick, null);
  assert.throws(() => between("2/4", "1/2"));
  assert.throws(() => between("0", "1/0"));
});

Deno.test("check both neighbours and search every smaller denominator independently", () => {
  for (let m = 2; m <= 32; m++) {
    for (let i = 0; i < m; i++) {
      for (let j = i + 1; j <= m; j++) {
        const { pick, parents } = between(i + "/" + m, j + "/" + m);
        const [a, b] = parents.map(read), f = read(pick);
        assert.equal(b.p * a.q - a.p * b.q, 1n);
        assert.equal(f.p, a.p + b.p);
        assert.equal(f.q, a.q + b.q);
        assert.ok(a.p * BigInt(m) <= BigInt(i) * a.q);
        assert.ok(b.p * BigInt(m) >= BigInt(j) * b.q);
        const p = Number(f.p), q = Number(f.q);
        assert.ok(i * q < p * m && p * m < j * q);
        for (let t = 1; t < q; t++) assert.ok((Math.floor(i * t / m) + 1) * m >= j * t);
      }
    }
  }
});

Deno.test("full and fractional revolutions survive reduction, reversal and nested gears", () => {
  const setting = lock(rings);
  assert.equal(setting.guides["card.outward"].travel, "72/13");
  assert.deepEqual(resolve(setting), { d: 24, side: 72 / 13, slide: 6, tolerance: .25 });
  const train = rings.replace(
    "DRIVE card.outward FROM retreat RATIO 3/13",
    "GEAR idler FROM retreat RATIO -3/2\nDRIVE card.outward FROM idler RATIO -2/13",
  );
  const steps = train.replace(
    "ADVANCE retreat 3",
    [
      "ADVANCE retreat 9007199254740995",
      "ADVANCE retreat -27021597764222975/3",
      "ADVANCE retreat -1/3   # whole turns still count",
    ].join("\n"),
  );
  assert.deepEqual(resolve(lock(steps)), resolve(setting));
  assert.deepEqual(lock(steps).guides["card.outward"].train, ["retreat", "idler"]);
  assert.equal(show(read("-6/9")), "-2/3");
  assert.equal(resolve(lock(shelf)).degrees, .5);
  assert.equal(resolve(lock(shelf.replace("dip 1", "dip 721"))).degrees, 360.5);
});

Deno.test("the language refuses coordinate repairs and ambiguous construction", () => {
  for (
    const [old, next] of [
      ["1/4px", "1/4mm"],
      ["8mm", "8turn"],
      ["BOARD rings", "BOARD matrix"],
      ["3/13", "0/13"],
      ["3/13", "3/0"],
      ["3/13", "0.231"],
      ["card.depth", "card.x"],
      ["card.outward", "card.depth"],
      ["shutter.along", "camera.gate"],
      ["DRIVE card.depth FROM retreat", "DRIVE card.depth FROM extra"],
      ["DRIVE card.depth FROM retreat", "GEAR a FROM a RATIO 1/2"],
      ["ADVANCE", "OFFSET view 1 2 3\nADVANCE"],
      ["ADVANCE", "GEAR spare FROM retreat RATIO 1/2\nADVANCE"],
      ["LOCK", "LOCK\nADVANCE retreat -1"],
      ["LOCK", ""],
    ]
  ) assert.throws(() => lock(rings.replace(old, next)), SyntaxError);
  assert.throws(() => lock(rings.replace("card.outward", "gate.x")), /line 7.*gate.x/);
  assert.throws(() => lock(shelf.replace("lip.hinge", "lip.center")), /Unknown guide/);
});
