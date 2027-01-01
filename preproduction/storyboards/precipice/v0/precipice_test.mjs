import { deepEqual, equal, ok } from "node:assert/strict";
import { precipice } from "./precipice.mjs";
import { dishes, studies } from "./hands.mjs";

Deno.test("one Precipice drawing reaches every return in the three sittings", () => {
  const ids = Object.keys(studies);
  deepEqual(ids, ["01", "02", "03"]);
  const groups = [];
  const dips = ids.map(dishes);
  const colours = new Set();
  let count = 0;
  precipice((path, c, width, options) => {
    if (groups.at(-1) !== options.group) groups.push(options.group);
    ok(
      path.length > 1 &&
        path.every(([x, y, w]) =>
          Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(w) && w >= 0
        ),
    );
    ok(Number.isFinite(width) && width > 0 && options.load > 0);
    ok(/^[0-9a-f]{6}$/.test(c));
    const palette = dips.map((dip) => {
      const [colour, w, o] = dip(c, width, options);
      equal(o.group, options.group);
      ok(/^[0-9a-f]{6}$/.test(colour) && w > 0 && o.body > 0);
      return colour;
    });
    if (new Set(palette).size === 3) colours.add(c);
    count++;
  });
  equal(count, 12061);
  ok(colours.size > 2000);
  deepEqual(groups.slice(-4), ["near fans", "ebb", "glint", "fork"]);
  for (const hand of Object.values(studies)) {
    deepEqual(hand.size, [960, 540]);
    equal(hand.ground, studies["01"].ground);
    equal(hand.ticks, 340000);
    equal(hand.charge, 34000000);
    let next = 0;
    for (const group of groups) {
      while (hand.layers[next]?.before === group) next++;
    }
    equal(next, hand.layers.length);
  }
});

Deno.test("the alternate omits only the one stem crossing to the high spray", () => {
  const full = [];
  precipice((...mark) => full.push(mark));
  const stem = full.findIndex(([path, , , o]) =>
    o.group === "near fans" && path[0][0] === 339 && path[0][1] === 318
  );
  ok(stem >= 0);
  const [[path, , width]] = full.splice(stem, 1);
  deepEqual(path.at(-1).slice(0, 2), [391, 260]);
  equal(width, 2.8);
  let i = 0;
  precipice((...mark) => deepEqual(mark, full[i++]), true);
  equal(i, full.length);
});
