import { orders } from "./orders.mjs";
import { inspect } from "./book.mjs";
import { ticket } from "./stock.mjs";
import { photograph } from "./rings.mjs";
import { drawing } from "./drawing.mjs";
import { bracket } from "./bracket.mjs";

const el = (id) => document.getElementById(id);
const put = (id, text) => el(id).textContent = text;
const text = el("source");
const tabs = [...document.querySelectorAll("[data-name]")];
const dec = (x) => x === null ? "—" : x.toFixed(3);
const signed = (x) => (x > 0 ? "+" : "") + dec(x);
let trial, proposal, previous;

// Narrow screens use a separate view of each drawing.
function illustrate(id, markup, views) {
  const panel = el(id);
  panel.innerHTML = markup;
  const original = panel.firstElementChild;
  if (!original) return;
  for (const [i, view] of views.entries()) {
    const detail = original.cloneNode(true);
    detail.setAttribute("viewBox", view);
    detail.removeAttribute("height");
    detail.removeAttribute("width");
    detail.classList.add("compact");
    if (id === "plot") {
      for (const node of detail.querySelectorAll("text")) {
        const x = Number(node.getAttribute("x"));
        if (x < 260 || x > 880) node.remove();
      }
    }
    detail.querySelector("clipPath")?.setAttribute("id", "detail" + i);
    detail.querySelector("[clip-path]")?.setAttribute("clip-path", "url(#detail" + i + ")");
    panel.append(detail);
  }
}

function note(words, alert = false) {
  put("notice", words);
  el("notice").dataset.alert = alert ? "yes" : "no";
}
function show(id, on) {
  el(id).hidden = !on;
}
function readout(key, value) {
  const row = document.createElement("div");
  const k = document.createElement("small"), v = document.createElement("strong");
  k.textContent = key;
  v.textContent = value;
  row.append(k, v);
  el("meter").append(row);
}
function line(label) {
  const item = document.createElement("li");
  item.textContent = label;
  el("ledger").append(item);
}
function frame(id, take) {
  const { w, h, rgba } = photograph(take, 720, 1);
  el(id).getContext("2d", { alpha: false }).putImageData(new ImageData(rgba, w, h), 0, 0);
  put(id === "a" ? "first" : "last", "Left " + dec(take.left) + " · Right " + dec(take.right));
}
function rings({ miss, held, exchange, glass, fit, limits, travel, status }, takes) {
  put(
    "question",
    "Can we keep one ring on its mark and still pass the sunlight from one ring to the other?",
  );
  const title = status === "short-water"
    ? "Water gap too small"
    : !held
    ? "The right ring missed its mark"
    : !exchange
    ? "The mark holds · The light misses"
    : "The mark holds · The light changes sides";
  put("status", title);
  frame("a", takes[0]);
  frame("b", takes[1]);
  readout("Right ring", signed(miss.right) + " px");
  readout("Left ring", signed(miss.left) + " px");
  readout("Shutter travel", dec(travel.slide) + " mm");
  put(
    "finding",
    "The right ring may move " + travel.tolerance + " px. " +
      (travel.d === 0
        ? "Try Depth alone to move the painting back with both other guides parked."
        : "The shutter needs " + dec(limits[0]) + " to " + dec(limits[1]) +
          " mm of travel for this card setting.") +
      (takes[0].left > 0 ? " Look at the lower left end of the apricot in the first print." : ""),
  );
  put("heading", fit.order ? "Brocot’s two reductions" : "Two guides");
  put(
    "compare",
    fit.order
      ? "For each unit of depth, try " + fit.outward.pick +
        " outward along the line of the two rings. With that gear in place, try " + fit.shutter.pick +
        " along the shutter."
      : fit.reason,
  );
  illustrate("plot", bracket(fit) ?? "", ["213 0 714 239"]);
  put(
    "advice",
    fit.order
      ? "Green shows the measured range. The red tick is the first fraction inside it. Each row has its own scale. The second range assumes the proposed first gear."
      : "The wheel stays at the setting in the order.",
  );
  proposal = fit.order;
  line("Water between sheets ≥ " + dec(glass.bounds.betweenMm) + " mm");
  line("Below the lowest trough ≥ " + dec(glass.bounds.underTroughMm) + " mm");
  line("Above the floor ≥ " + dec(glass.bounds.aboveFloorMm) + " mm");
}
function shelf({ shop, travel }) {
  const { cut, gap, placement, naive, gauge } = shop;
  put("question", "What happens to the water gap when the shop sends back a longer piece of glass?");
  put(
    "status",
    shop.status === "pass"
      ? "The knee holds its mark"
      : !cut.accepted
      ? cut.reviewRequired ? "Cut held for review" : "Cut rejected"
      : "Clearance unresolved",
  );
  readout("Tip radius", dec(cut.radiusMm) + " mm");
  readout("Dip", dec(travel.degrees) + "°");
  readout("Measured gap", gap.minimumMm === null ? "Unresolved" : dec(gap.minimumMm) + " mm");
  put(
    "finding",
    gap.minimumMm === null
      ? "No clearance issued. The drawing records the inspection."
      : "The original centre pivot at this angle leaves " + dec(naive.gapMm) +
        " mm. The hinge carries the new blank by the same point on its bevel.",
  );
  put("heading", !cut.accepted ? "Before hanging the lip" : "Where the centre went");
  put(
    "compare",
    !cut.accepted
      ? (cut.reason === "bend"
        ? "This lip needs a width of at least " + cut.minimumWidthMm.toFixed(6) +
          "… mm. Try 16 mm in the order."
        : "Shop finding · " + cut.reason)
      : !gauge.supported
      ? "The gauge needs a tilt from 0° to 45° and a footprint inside the flat part of the bed."
      : "The knee stays over its registration. The centre is now " + signed(placement.centerXmm) +
        " mm from the bed centre horizontally and " + dec(placement.centerZmm) + " mm above it.",
  );
  put(
    "advice",
    cut.reviewRequired
      ? "The exact order and the numerical shop gauge disagree. Hold for a finer reading."
      : "The virtual pivot is at the junction of the underside and the right bevel. The bed and the lip are separate pieces. The water allowance applies to this trial only.",
  );
  line("Required water gap  " + gap.requiredMm + " mm");
  line("Additional reserve  " + travel.reserve + " mm");
  line("Shop limit on tip radius  " + cut.minimumRadiusMm + " mm");
  proposal = undefined;
}
function inspectOrder() {
  try {
    const { report, takes } = inspect(text.value);
    const { job } = report, isShelf = job.board === "shelf", wheel = job.wheel;
    for (const id of ["meter", "ledger", "shop", "plans", "plot"]) el(id).replaceChildren();
    show("stills", !isShelf);
    show("result", true);
    document.querySelector(".extras").hidden = false;
    const svg = drawing(report);
    illustrate(isShelf ? "shop" : "plans", svg, ["0 0 510 520", "511 0 569 520"]);
    put("ticket", ticket(report));
    el("status").dataset.pass = String(report.status === "pass");
    line(
      wheel.name + " · " + wheel.turns + " turns at " + wheel.pitch + " " + wheel.unit + " per turn",
    );
    for (const [guide, g] of Object.entries(job.guides)) {
      line(
        guide + " · " +
          (g.train.length
            ? g.train.join(" → ") + " × " + g.gain + " = " + g.travel + " " + wheel.unit
            : "parked"),
      );
    }
    if (isShelf) shelf(report);
    else rings(report, takes);
    put("fit", previous ? "Back to my order" : "Try the proposed gears");
    el("fit").disabled = !previous && (!proposal || proposal.trim() === text.value.trim());
    note("Edit the order and inspect again. Use whole numbers or fractions.");
    put("filename", text.value.trim() === orders[trial].trim() ? trial + ".set" : "Edited copy");
  } catch (error) {
    show("result", false);
    document.querySelector(".extras").hidden = true;
    note(error.message, true);
  }
}
function load(name) {
  previous = null;
  trial = name;
  for (const b of tabs) b.setAttribute("aria-pressed", String(b.dataset.name === name));
  text.value = orders[name].trimEnd();
  inspectOrder();
}
for (const b of tabs) b.onclick = () => load(b.dataset.name);
el("run").onclick = inspectOrder;
el("reset").onclick = () => load(trial);
el("fit").onclick = () => {
  if (previous) {
    text.value = previous;
    previous = null;
  } else {
    previous = text.value;
    text.value = proposal.trimEnd();
  }
  inspectOrder();
};
text.oninput = () => {
  previous = null;
  el("fit").disabled = true;
  put("filename", "Edited copy");
  note("Uninspected changes. Existing readings belong to the previous order.", true);
};
text.onkeydown = (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    e.preventDefault();
    inspectOrder();
  }
};
el("save").onclick = () => {
  const a = document.createElement("a");
  const url = URL.createObjectURL(new Blob([text.value.trimEnd() + "\n"], { type: "text/plain" }));
  a.href = url;
  a.download = trial + ".set";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
load("spoiled");
