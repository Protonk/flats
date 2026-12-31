import { blanks, measure } from "./work/gauges.mjs";
import { limits, rise, stock, tilts } from "./work/trial.mjs";

// With no arguments, show the whole exercise including intentional rejects.
// A single trial returns 0 for a pass, 1 for a reject, 2 for an invalid setup.
function inspect(args) {
  if (args.length > 3 || args.some((v) => !v.trim() || !Number.isFinite(Number(v)))) {
    throw new Error("Expected tilt in degrees, optional center height and optional lip width in mm");
  }
  const [tilt, height = rise, lipWidth = stock.lipWidth] = args.map(Number);
  const batch = { ...stock, lipWidth };
  const cuts = blanks(batch, limits);
  const examples = tilt === undefined;
  for (const [name, cut] of Object.entries(cuts)) {
    if (!examples && (name === "disc" || name === "first")) continue;
    console.log(name, "· minimum radius", cut.radius.toFixed(4), "mm ·", cut.reason);
  }
  if (cuts.lip.reason !== "pass" || cuts.bed.reason !== "pass") {
    console.log("Require radius ≥", cuts.lip.minimum, "mm and greater than bevel", stock.bevel, "mm");
    return 1;
  }
  console.log("Center height", height, "mm · required water gap", limits.clearance, "mm");
  for (const degrees of examples ? tilts : [tilt]) {
    const reading = measure(batch, limits, height, degrees);
    const { state, x, gap, lift } = reading;
    console.log(degrees + "° ·", state, "· signed gap", gap.toFixed(6), "mm at X", x.toFixed(5), "Y 0");
    if (lift > 0) {
      console.log("  Raise lip by", reading.suggestedLift, "mm at 0.001 mm precision.");
      if (!examples) return 1;
    }
  }
  return 0;
}

try {
  Deno.exitCode = inspect(Deno.args);
} catch (error) {
  console.error(error.message);
  Deno.exitCode = 2;
}
