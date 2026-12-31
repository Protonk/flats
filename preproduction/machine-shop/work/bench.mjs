import { limits, rise, stock, tilts } from "./trial.mjs";
import { measure } from "./gauges.mjs";
import { clearance } from "./draw.mjs";

const get = (id) => document.getElementById(id);
const tilt = get("tilt"), height = get("rise"), lift = get("lift");
function refresh() {
  const angle = tilt.valueAsNumber, z = height.valueAsNumber;
  const angles = [...tilts];
  angles[2] = angle;
  const { state, gap, suggestedLift } = measure(stock, limits, z, angle);
  get("angle").textContent = angle.toFixed(2) + "°";
  get("height").textContent = z.toFixed(3) + " mm";
  get("reading").textContent = `Trial   ·   ${state.toUpperCase()}   ·   signed gap ${gap.toFixed(6)} mm`;
  lift.textContent = suggestedLift ? `Raise by ${suggestedLift.toFixed(3)} mm` : "Gap meets limit";
  lift.disabled = !suggestedLift;
  get("drawing").innerHTML = clearance(stock, limits, z, angles, true);
}
tilt.oninput = height.oninput = refresh;
lift.onclick = () => {
  const z = height.valueAsNumber;
  const { suggestedLift } = measure(stock, limits, z, tilt.valueAsNumber);
  height.value = (z + suggestedLift).toFixed(3);
  refresh();
};
get("reset").onclick = () => {
  tilt.value = tilts[2];
  height.value = rise;
  refresh();
};
get("reset").onclick();
