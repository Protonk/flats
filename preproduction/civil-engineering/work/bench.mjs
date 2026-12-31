import { bedRatio, range, settings, wavelengths } from "./trial.mjs";
import { control, inspect, tolerance } from "./section.mjs";
import { plate, signed } from "./draw.mjs";

const get = (id) => document.getElementById(id);
const narrow = matchMedia("(max-width:720px)");
narrow.onchange = () => show(buttons.at(-1).getAttribute("aria-pressed") === "true");
const positions = [...settings, null];
const buttons = positions.map((p) => {
  const b = document.createElement("button");
  b.textContent = p ? String(p.x) : "Flat";
  b.onclick = () => {
    if (p) {
      get("x").value = p.x;
      get("depth").value = p.depth;
    }
    show(!p);
  };
  get("presets").append(b);
  return b;
});
for (const [id, [lo, hi]] of Object.entries(range)) {
  const input = get(id);
  input.min = lo;
  input.max = hi;
  input.step = 1;
  input.oninput = () => show(false);
}

const reasons = {
  clear:
    "Both reserves are clear for this camera and these directions of light. The moving surface and reflected light are outside this test.",
  review:
    "The bank reaches the space reserved for sunlight. The tested paths show no definite loss. Keep this placement open for a closer look.",
  blocked:
    "The view of the card stays clear. The bank cuts off some of the light that reached the card with the flat floor.",
};

function show(flat) {
  const r = flat ? control() : inspect(get("x").valueAsNumber, get("depth").valueAsNumber);
  get("start").value = flat ? "—" : r.x + " mm";
  get("reading").value = flat ? "—" : r.depth + " mm";
  positions.forEach((p, i) => {
    const active = p ? r.x === p.x && r.depth === p.depth : flat;
    buttons[i].setAttribute("aria-pressed", String(active));
  });
  get("drawing").innerHTML = plate(r);
  if (narrow.matches) {
    const svg = get("drawing").firstElementChild;
    svg.setAttribute("viewBox", "0 54 1060 350");
    svg.setAttribute("height", "350");
    for (const id of ["eye", "light", "corner"]) get(id).textContent = signed(r[id].gap);
    get("lost").textContent = r.grid.blocked.length + " / " + r.grid.rows * r.grid.cols;
  }
  get("status").dataset.state = r.state;
  get("verdict").textContent = flat ? "Flat floor · reference" : r.state + " · direct light";
  get("reason").textContent = flat
    ? "Every sample sees the lamp. Choose a position or move a slider to put back the bank."
    : reasons[r.state];
  get("witness").textContent =
    (r.corner.gap < -tolerance && !r.grid.blocked.length
      ? "All 3,456 grid samples miss the obstruction. The exact corner ray catches it."
      : "The grid compares 72 × 48 places on the frame, all through the center of the pupil.") +
    (r.grid.uncertain ? " Near contact on " + r.grid.uncertain + " samples." : "");
  get("comparison").textContent = "Horizontal wave velocity amplitudes at a uniform depth of " +
    r.depth + " mm. No bank or flow simulation.";
  get("ratios").replaceChildren();
  for (const length of wavelengths) {
    const ratio = bedRatio(r.depth, length);
    const row = get("ratios").insertRow();
    row.insertCell().textContent = length + " mm";
    row.insertCell().textContent =
      (ratio < 0.0001 ? (100 * ratio).toExponential(2) : (100 * ratio).toFixed(2)) + "%";
  }
}
buttons.at(-2).click();
