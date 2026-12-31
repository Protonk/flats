import { inspect } from "./work/section.mjs";
import { bedRatio, settings, wavelengths } from "./work/trial.mjs";

function run(args) {
  if (args.length !== 0 && args.length !== 2) {
    throw new Error("Usage: deno run preproduction/civil-engineering/inspect.mjs [X_MM DEPTH_MM]");
  }
  const examples = args.length === 0;
  let result = 0;
  const jobs = examples ? settings : [{ x: Number(args[0]), depth: Number(args[1]) }];
  for (const { x, depth } of jobs) {
    const { state, eye, light, corner, grid } = inspect(x, depth);
    console.log("Crest at", x, "mm · depth", depth, "mm ·", state);
    for (const [name, reading] of [["Eye", eye], ["Light reserve", light], ["Corner ray", corner]]) {
      console.log(" ", name, "· vertical gap", reading.gap.toFixed(5), "mm at X", reading.x.toFixed(3));
    }
    console.log(
      " ",
      grid.blocked.length,
      "of",
      grid.cols * grid.rows,
      "sampled routes lost ·",
      grid.uncertain,
      "near contact",
    );
    if (!examples && state !== "clear") result = 1;
  }
  const h = jobs[0].depth;
  console.log("Separate flat bed at", h, "mm · horizontal velocity amplitude at bed / surface");
  for (const length of wavelengths) {
    console.log(" ", length, "mm wave ·", bedRatio(h, length).toPrecision(5));
  }
  return result;
}

try {
  Deno.exitCode = run(Deno.args);
} catch (error) {
  console.error(error.message);
  Deno.exitCode = 2;
}
