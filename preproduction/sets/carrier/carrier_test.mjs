import { drawings, fixture, hang } from "./carrier.mjs";
import plate from "./sections.svg" with { type: "text" };
import { print } from "./print.mjs";

function same(actual, expected) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error("Mismatch " + JSON.stringify(actual));
  }
}

function refuse(run, pattern) {
  try {
    run();
  } catch (error) {
    if (pattern.test(error.message)) return;
    throw error;
  }
  throw new Error("Expected refusal");
}

Deno.test("Both centre sections return the hand calculation and the spoiled lock", () => {
  for (
    const [drawing, t, w, reach] of [[drawings.arch, 3, 0.15, 71.85], [
      drawings.wall,
      4,
      0.2,
      107.8,
    ]]
  ) {
    const run = hang(drawing);
    same(run.train.pick, "1/4");
    same(run.pivot, [6, -t]);
    same(run.other, [0, 6 - t]);
    same(run.toe[1], -reach - t);
    same(run.gap.toFixed(9), (t - w).toFixed(9));
    same(
      hang(drawing, { ...fixture, packing: "flush" }).gap.toFixed(9),
      (-w).toFixed(9),
    );
    same(run.clearance, "unresolved");
    for (const [i, [x, z]] of run.blank.entries()) {
      const [u, v] = run.alternate[i];
      if (Math.abs(x - u - 6) > 1e-12 || Math.abs(z - v + 6) > 1e-12) {
        throw new Error("Swap drift");
      }
    }
    same(hang(drawing, { ...fixture, advance: ["2", "-1"] }), run);
  }
  same(print(), plate);
});

Deno.test("A return trip winds back the screw and restores the part", () => {
  const set = (...advance) => hang(drawings.arch, { ...fixture, advance });
  same(set("1", "-1"), set("0"));
  same(set("-1").pivot, [-6, -3]);
  same(set("4").dip, "1");
  same(set("4").pivot, [24, -3]);
  same(set("4").toe[0] - set("0").toe[0], 24);
  same(set("1/2", "1/2"), set("1"));
});

Deno.test("Reject pose shortcuts, damaged stock and impossible orders", () => {
  for (
    const extra of [
      { camera: 0 },
      { matrix: [] },
      { gate: 4 },
      { packing: 3 },
      { pivot: "pixel" },
      { pivot: "constructor" },
      { guide: ["centre", "centre"] },
      { face: "top" },
      { advance: ["1/2"] },
      { advance: ["8"] },
      { stops: ["1/3", "1/5"] },
    ]
  ) {
    refuse(
      () => hang(drawings.arch, { ...fixture, ...extra }),
      /fields|packing|bearing|Collapsed|detents|guide|interval/,
    );
  }
  refuse(() => hang({ ...drawings.arch, moving: "RECESS" }), /distinct/);
  refuse(
    () =>
      hang({
        ...drawings.arch,
        ticket: drawings.arch.ticket.replace("Y26", "Y2"),
      }),
    /radius/,
  );
  const recut = hang({
    ...drawings.arch,
    ticket: drawings.arch.ticket.replace("W3/20", "W1/4"),
  });
  same(recut.gap, 2.75);
  same(recut.toe, [5, -74.75]);
});
