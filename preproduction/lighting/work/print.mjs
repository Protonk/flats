import { png } from "../../tools/png.mjs";
import { film, treatment } from "./film.mjs";
import { fine, probe, study } from "./studies.mjs";

function frame(camera, light, mix) {
  const { w, h } = camera;
  const rgba = camera.render(light, mix);
  const rows = new Uint8Array((3 * w + 1) * h);
  let q = 0, src = 0;
  for (let j = 0; j < h; j++) {
    q++;
    for (let i = 0; i < w; i++) {
      rows[q++] = rgba[src++];
      rows[q++] = rgba[src++];
      rows[q++] = rgba[src++];
      src++;
    }
  }
  return png(w, h, rows);
}

// A variant changes just which paths reach the film. Exposures in
// each group share all geometry and the same linear light calculation.
const takes = [
  ["shadow", { opening: 176 }, [["narrow"]]],
  ["shadow", { turns: .25 }, [["east"]]],
  ["shadow", { turns: .75 }, [["west"]]],
  ["shadow", { opening: 224 }, [["wide"]]],
  ["sky", {}, [["sun", { sky: false }], ["sky", { sun: false }], ["day"]]],
  ["sky", { opening: 0 }, [["closed"]]],
  ["pink", {}, [["cut", { link: false }], ["pink"]]],
  ["reflector", { flat: true }, [["still"]]],
  ["reflector", { turns: .25 }, [["dark"], ["interrupted", { link: false }]]],
  ["reflector", { turns: .75 }, [["return"]]],
];

export function* pictures() {
  const readings = ["plate,x_mm,y_mm,nm,sun,sky,rose,linear,encoded"];
  const budgets = [];
  let camera = film(false, 720, 2);
  for (const [name, settings, variants] of takes) {
    if (name === "pink") camera = film(true, 720, 2);
    const light = study(name, settings, fine);
    const marks = light.card ? [[-97, -35], [97, 35], [0, 35], [0, -35]] : [[-8, 0]];
    budgets.push({
      study: name,
      plates: variants.map(([id]) => id),
      phase_degrees: name === "pink" || name === "sky" || settings.flat
        ? null
        : 360 * (settings.turns ?? .25),
      opening_mm: light.card ? settings.opening ?? 200 : name === "reflector" ? 12 : null,
      direct: light.primary.map((record) => {
        if (Math.abs(record.residual) > 1e-9) throw new Error("Unbalanced sunlight");
        return Object.fromEntries(Object.entries(record).filter(([, v]) => typeof v === "number"));
      }),
      [light.card ? "unitSky" : "roseToSand"]: light.extra?.budget,
    });
    for (const [id, control] of variants) {
      const mix = treatment(name, control);
      for (const [x, y] of marks) {
        const { direct, added, linear, pixel } = probe(light, x, y, mix);
        for (const [k, { nm }] of light.primary.entries()) {
          const channels = [direct[k], light.card ? added[k] : 0, light.card ? 0 : added[k], linear[k]];
          readings.push([id, x, y, nm, ...channels.map((x) => x.toFixed(8)), pixel[k]].join(","));
        }
      }
      yield [id + ".png", frame(camera, light, mix)];
    }
  }
  yield ["readings.csv", readings.join("\n") + "\n"];
  yield [
    "balance.json",
    JSON.stringify(budgets, (_, v) => typeof v === "number" ? Number(v.toPrecision(10)) : v, 2) + "\n",
  ];
}
