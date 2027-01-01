import { deepEqual, equal, ok } from "node:assert/strict";
import { cathedral } from "./cathedral.mjs";
import { dishes, studies } from "./hands.mjs";

Deno.test("one Cathedral drawing visits three sets of wells and all their returns", () => {
  deepEqual(Object.keys(studies), ["01", "02", "03"]);
  const dips = Object.keys(studies).map(dishes);
  const groups = [];
  const colours = new Set();
  let count = 0;
  cathedral((points, c, w, opts) => {
    if (groups.at(-1) !== opts.group) groups.push(opts.group);
    ok(
      points.length >= 2 &&
        points.every(([x, y, r]) =>
          Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(r) && r >= 0
        ),
    );
    ok(w > 0 && Number.isFinite(w) && opts.load > 0);
    const results = dips.map((dip) => {
      const [colour, width, o] = dip(c, w, opts);
      ok(/^[0-9a-f]{6}$/.test(colour) && width > 0 && o.body > 0);
      equal(o.group, opts.group);
      return colour;
    });
    if (new Set(results).size === 3) colours.add(c);
    count++;
  });
  equal(count, 10357);
  ok(colours.size > 800);
  for (const study of Object.values(studies)) {
    deepEqual(study.size, [960, 540]);
    equal(study.ground, studies["01"].ground);
    equal(study.ticks, 340000);
    equal(study.charge, 34000000);
    let next = 0;
    for (const group of groups) {
      while (study.layers[next]?.before === group) next++;
    }
    equal(next, study.layers.length);
  }
});

Deno.test("only the ring and the lip change in the covered drawing", () => {
  function segments(covered) {
    const result = new Map();
    cathedral((points, c, w, options) => {
      if (!result.has(options.group)) result.set(options.group, []);
      result.get(options.group).push([points, c, w, options]);
    }, covered);
    return result;
  }
  const full = segments(false), alternate = segments(true);
  deepEqual([...full.keys()], [...alternate.keys()]);
  for (const [name, marks] of full) {
    const other = alternate.get(name);
    if (name === "ribs") equal(other.length, marks.length + 57);
    else if (name === "shell") equal(other.length, marks.length + 5);
    else deepEqual(other, marks);
  }
});
