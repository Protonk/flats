import { field } from "../photography/work/camera.mjs";
import { index, inventory, liquid, ripple, salt, seats } from "./work/fills.mjs";
import { crossover, median, samples, transmit } from "./work/light.mjs";

function measure(args) {
  if (![0, 2, 3].includes(args.length) || args.some((x) => !x.trim())) {
    throw new Error("Usage: measure.mjs [to-paint-m to-camera-m [dissolved-at-440-per-m]]");
  }
  const [down = 0.9, back = 1.6, a440 = median] = args.map(Number);
  const readings = samples(a440).map((f) => ({ ...f, rays: transmit(f, down, back) }));

  console.log("Clean reference solution · grams in one kilogram");
  console.log(Object.entries(inventory()).map(([k, g]) => k + " " + g.toFixed(3)).join(" · "));
  console.log("\nSea salts", salt, "g/kg · 1 atm · linear interpolation · 0 °C at the cold limit");
  for (const { name, celsius: t } of seats) {
    const { density, viscosity, tension } = liquid(t);
    const { phaseSpeed, halfLife } = ripple(t);
    const n = index(t, salt, 546.1);
    console.log(name, "·", t, "°C");
    console.log(
      "  ρ",
      density.toFixed(1),
      "kg/m³ · ν",
      (viscosity * 1e6).toFixed(3),
      "mm²/s · σ",
      (tension * 1e3).toFixed(2),
      "mN/m",
    );
    console.log("  At 546.1 nm · n", n.toFixed(5), "· field", field(n).toFixed(3) + "°");
    console.log(
      "  Free 20 mm ripple · phase",
      phaseSpeed.toFixed(4),
      "m/s · amplitude halves in",
      halfLife.toFixed(2),
      "s",
    );
  }

  console.log("\nDirect light ·", down, "m to paint ·", back, "m to camera · temperature held out");
  console.log("The paths stay fixed. All readings are percentages of power on the given leg.");
  for (const { name, salts, a440, rays } of readings) {
    console.log(name, "·", salts, "g/kg · added absorption at 440 nm", a440, "m⁻¹");
    for (const { nm, incident, returning, direct } of rays) {
      console.log(" ", nm, "nm · down", pct(incident), "· back", pct(returning), "· both", pct(direct));
    }
  }
  console.log(
    "Equal 440 and 550 nm transmission at positive distance · added absorption",
    crossover().toFixed(6),
    "m⁻¹ at 440 nm",
  );
}
const pct = (x) => (x * 100).toFixed(3) + "%";

try {
  measure(Deno.args);
} catch (error) {
  console.error(error.message);
  Deno.exitCode = 2;
}
