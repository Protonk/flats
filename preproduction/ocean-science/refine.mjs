import { launch } from "./work/launch.mjs";
import { studio } from "./work/studio.mjs";
import { meter, preview, print, take } from "./work/trial.mjs";

// One change at a time from the printed 8 ms short-wave exposure.
// The 1 mm patch keeps its physical size as the bins get narrower.
console.log("20 mm ripple · 550 nm · linear light · fixed card");
console.log("Trial           Minimum   Maximum   Mean      Centre    Arrived    Residual");
for (
  const [title, changes] of [
    ["Preview", preview],
    ["Print", {}],
    ["Entry cells", { cells: 10400 }],
    ["Solar disc", { disc: 129 }],
    ["Shutter", { samples: 16 }],
    ["Card bins", { bins: 1920 }],
  ]
) {
  const green = take(launch(1), studio.slit, { ...print, ...changes })[1];
  const { low, high, mean, centre } = meter(green);
  console.log(
    title.padEnd(15),
    ...[low, high, mean, centre, green.arrived].map((x) => x.toFixed(6)),
    green.residual.toExponential(2),
  );
}
