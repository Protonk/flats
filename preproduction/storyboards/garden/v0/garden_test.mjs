import { deepEqual, equal, ok } from "node:assert/strict";
import { garden } from "./garden.mjs";
import { dishes, studies } from "./hands.mjs";

Deno.test("one drawing reaches all three sets of wells before any ring turns it", () => {
  const visits = Object.keys(studies).map(dishes);
  const groups = [];
  let count = 0;
  const colours = new Set();
  garden((points, c, w, opts) => {
    if (opts.group !== groups.at(-1)) groups.push(opts.group);
    ok(points.length >= 2 && points.every((p) => p.every(Number.isFinite)));
    const mixtures = visits.map((dip) => {
      const [colour, width, o] = dip(c, w, opts);
      ok(/^[a-f0-9]{6}$/.test(colour) && width > 0 && o.body > 0);
      equal(o.group, opts.group);
      return colour;
    });
    if (new Set(mixtures).size === 3) colours.add(c);
    count++;
  });
  equal(count, 7862);
  ok(colours.size > 100);
  for (const study of Object.values(studies)) {
    deepEqual(study.size, [960, 540]);
    let next = 0;
    for (const group of groups) {
      while (study.layers[next]?.before === group) next++;
    }
    equal(next, study.layers.length);
  }
});
