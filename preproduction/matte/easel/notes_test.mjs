import assert from "node:assert/strict";
import { tickets } from "../../sets/easel/easel.mjs";
import { boards, study } from "./studies.mjs";
import { longer, quieter, rubbed, tooth } from "./returns.mjs";
import { dab, openStudy, readNote } from "./notes.mjs";
import { bleed, probe } from "./trace.mjs";
import { plate } from "./plate.mjs";

Deno.test("independent notes can disagree with a painting without moving or repainting it", () => {
  for (const id of Object.keys(boards)) {
    const original = study(id), first = openStudy(original);
    const changed = structuredClone(original);
    changed.notes[0].path = [[480, 270]];
    const other = openStudy(changed);
    assert.deepEqual(other.delivery, first.delivery);
    assert.deepEqual(plate(other, "pair", 80, 1), plate(first, "pair", 80, 1));
    assert.deepEqual(study(id), original);
    for (const note of original.notes) {
      const { samples, nearTransmission, farTransmission, last } = readNote(first, note);
      assert(samples > 0);
      for (const coat of [nearTransmission, farTransmission]) {
        assert.equal(samples, coat.opaque + coat.clear + coat.mixed);
      }
      assert.equal(samples, Object.values(last).reduce((a, b) => a + b, 0));
    }
  }
});

Deno.test("count a round band once, including repeated points, ends and the outer gate", () => {
  const p = openStudy(study("garden-B"));
  const strip = { title: "Sliver", on: "near", radius: 4, path: [[2, 2], [10, 2], [2, 2], [2, 2]] };
  // y=2 has 2,6,10,14 and y=6 has 2,6,10. No centres beyond the board.
  assert.equal(readNote(p, strip).samples, 7);
  const dot = { ...strip, path: [[960, 540]] };
  assert.equal(readNote(p, dot).samples, 1);
  assert.equal(readNote(openStudy(longer()), dot).outside, 1);
  assert.throws(() => dab(longer(), dot, "near", "ink", "cut"), /paint window/);
});

Deno.test("the longer blank moves every near mark, the rough and redrawn replies leave the ticket alone", () => {
  const rows = [study("garden-B"), longer(), rubbed(), tooth()];
  const pairs = rows.map(openStudy);
  const screens = rows.map((order, i) =>
    order.notes.map((n) => readNote(pairs[i], n).nearTransmission)
  );
  assert.deepEqual(bleed(pairs[1].near), { left: 60, right: -20, top: 20, bottom: 20 });
  assert.deepEqual(bleed(pairs[1].far), { left: 20, right: 20, top: 20, bottom: 20 });
  assert.equal(rows[0].near, rows[1].near);
  for (const r of rows) {
    assert.equal(r.far, rows[0].far);
    assert.deepEqual(r.notes, rows[0].notes);
  }
  for (const p of pairs.slice(1)) assert.deepEqual(p.delivery, pairs[1].delivery);
  assert.deepEqual(screens.map((s) => s[2].opaque), [190, 108, 186, 139]);
  assert.deepEqual(screens.map((s) => s[0].clear), [417, 464, 439, 445]);
  const handoff = JSON.parse(JSON.stringify(rows[2]));
  const putBack = openStudy({ ...handoff, ticket: tickets.home });
  assert.equal(probe(pairs[2], 550, 287).near.history.at(-1).lasso, "dab1");
  assert.equal(probe(putBack, 590, 287).near.history.at(-1).lasso, "dab1");
  assert.deepEqual(plate(openStudy(handoff), "pair", 160), plate(pairs[2], "pair", 160));
});

Deno.test("lift a near patch over a FAR request, paint then lift again", () => {
  const o = study("garden-B");
  const note = { title: "Find the far sheet", on: "far", path: [[550, 287]], radius: 9 };
  const t = (order) => probe(openStudy(order), 550, 287).near.transmit;
  assert.deepEqual(t(o), [0, 0, 0]);
  const erased = dab(o, note, "near", "clear", "cut");
  assert.deepEqual(t(erased), [1, 1, 1]);
  assert.equal(erased.far, o.far);
  const tinted = dab(erased, note, "near", "gauze", "cut");
  assert(readNote(openStudy(tinted), note).nearTransmission.mixed > 0);
  assert.deepEqual(t(dab(tinted, note, "near", "clear", "cut")), [1, 1, 1]);
  assert(dab(o, note, "far", "red", "cut").far.includes("disc 3.6"));
});

Deno.test("only the far shoulder distinguishes the two painted Precipices", () => {
  const a = study("precipice-A"), b = study("precipice-B");
  assert.equal(a.near, b.near);
  assert.equal(a.ticket, b.ticket);
  assert.equal(a.far.replace("# lay shoulder", "lay shoulder"), b.far);
  const band = a.notes[2];
  assert.deepEqual(readNote(openStudy(a), band).last, { sea: 1319 });
  assert.deepEqual(readNote(openStudy(b), band).last, { shoulder: 1319 });
  assert.deepEqual(readNote(openStudy(a), a.notes[3]), readNote(openStudy(b), b.notes[3]));
});

Deno.test("WebKit handoff · a request on FAR answered by lifting paint on NEAR", () => {
  const turn = {
    title: "A different turn",
    on: "far",
    radius: 14,
    path: [[307.2, 291.6], [393.6, 243], [499.2, 226.8]],
  };
  const page = rubbed();
  page.notes.push(turn);
  const pair = openStudy(JSON.parse(JSON.stringify(dab(page, turn, "near", "clear", "cut"))));
  const r = readNote(pair, turn);
  assert.equal(r.samples, 400);
  assert.equal(r.nearTransmission.clear, 397);
  assert.equal(r.farTransmission.opaque, 400);
  const end = probe(pair, ...turn.path.at(-1));
  assert.equal(end.near.history.at(-1).first, "clear");
  assert.deepEqual(end.near.transmit, [1, 1, 1]);
  assert.deepEqual(end.linear, end.far.reflect);
});

Deno.test("a rim belongs to a different instruction from its bright pupil", () => {
  const a = openStudy(study("cathedral-A")), b = openStudy(quieter());
  const ring = probe(a, 466, 182).far.history.at(-1);
  assert.equal(ring.line, 50);
  assert.equal(ring.lasso, "ring");
  assert.equal(probe(b, 466, 182).far.history.at(-1).fill, "ringsoft");
  assert.notDeepEqual(probe(a, 466, 182).linear, probe(b, 466, 182).linear);
  for (const u of [452.5, 936]) {
    assert.deepEqual(
      probe(a, u, u > 500 ? 345 : 182.5).linear,
      probe(b, u, u > 500 ? 345 : 182.5).linear,
    );
  }
  for (const u of [404.5, 405.5]) assert.equal(probe(a, u, 290).near.history.length, 0);
  assert.equal(probe(a, 405.25, 290).near.history.at(-1).lasso, "wire");
});

Deno.test("a handoff admits no extra corrections or uninspected placement", () => {
  const o = study("garden-B"), n = o.notes[0];
  for (
    const edit of [
      { board: "toString" },
      { pose: 2 },
      { ticket: tickets.refused },
      { notes: [] },
      { notes: [{ ...n, sky: true }] },
      { notes: [{ ...n, path: [[9, -7]] }] },
      { notes: [{ ...n, radius: Infinity }] },
    ]
  ) {
    assert.throws(() => openStudy({ ...o, ...edit }));
  }
  assert.throws(() => dab(o, n, "near", "missing", "cut"), /fill/);
  assert.throws(
    () => dab(o, { ...n, radius: 4, path: [[25, 25], [935, 25], [25, 25]] }, "near", "ink", "cut"),
    /512/,
  );
});
