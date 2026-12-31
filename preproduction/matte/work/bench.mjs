import { compile } from "./paint.mjs";
import { scan, shift } from "./proof.mjs";

const get = (id) => document.getElementById(id);
const source = get("source"), trial = get("trial"), canvas = get("main");
const examples = JSON.parse(get("sources").textContent);
const sand = compile(examples.sand);
const drafts = { ...examples };
const labels = {
  reflect: "Returned by the paint. Clear glass returns nothing against the black surround.",
  transmit: "Through the upper sheet. White in an opening is the unobstructed lamp.",
  absorb: "Missing power. A white mark absorbs everything. This is a diagnostic view.",
  shadow:
    "Return from the sand. The upper sheet casts light 6 mm right and 3 mm up. The ruler and chevrons belong to the receiver.",
};
let job, savedSource, view = "reflect", requested = view;
let revision = 0, selection = 0;
const buttons = document.querySelectorAll("[data-view]");

function status(text, error = false) {
  get("status").textContent = text;
  get("status").classList.toggle("error", error);
}

function lines() {
  drafts[trial.value] = source.value;
  get("numbers").textContent = source.value.split("\n").map((_, i) => i + 1).join("\n");
  get("numbers").scrollTop = source.scrollTop;
}

function find(line, column = 1) {
  const rows = source.value.split("\n");
  const start = rows.slice(0, line - 1).reduce((n, row) => n + row.length + 1, 0);
  source.focus();
  source.setSelectionRange(start + column - 1, start + (rows[line - 1]?.length ?? 0));
  source.scrollTop = Math.max(0, 21 * (line - 4));
}

function put(target, { width, height, pixels }) {
  target.width = width;
  target.height = height;
  target.getContext("2d").putImageData(new ImageData(pixels, width, height), 0, 0);
}

// Yield to input between batches of rows, without waiting on a background tab's timer.
function pause() {
  return new Promise((resolve) => {
    const { port1, port2 } = new MessageChannel();
    port1.onmessage = () => {
      port1.close();
      port2.close();
      resolve();
    };
    port2.postMessage(null);
  });
}

// Let a new proof or a new detail cancel its predecessor. Publish only completed images.
async function develop(rows, current) {
  let start = performance.now();
  for (let step = rows.next();; step = rows.next()) {
    if (step.done) return step.value;
    if (performance.now() - start > 22) {
      await pause();
      if (!current()) return null;
      start = performance.now();
    }
  }
}

function pointText(layer) {
  const mix = layer.mix === 0
    ? layer.first
    : layer.mix === 1
    ? layer.second
    : layer.first + " → " + layer.second + " " + (100 * layer.mix).toFixed(1) + "%";
  const coverage = layer.coverage < 1 ? " · cover " + (100 * layer.coverage).toFixed(1) + "%" : "";
  return `L${layer.line} [${layer.copy}]  ${layer.lasso} · ${layer.fill} · ${layer.edge} / ${mix}${coverage}`;
}

async function probe() {
  if (!job) return;
  const x = get("x").valueAsNumber, y = get("y").valueAsNumber;
  if (!Number.isFinite(x) || !Number.isFinite(y)) return;
  const token = ++selection;
  const point = job.sample(x, y);
  const cast = view === "shadow";
  const cx = x + (cast ? shift.x : 0), cy = y + (cast ? shift.y : 0);
  const left = cx / job.width + 0.5, top = 0.5 - cy / job.height;
  const pin = get("pin");
  pin.hidden = left < 0 || left > 1 || top < 0 || top > 1;
  pin.style.left = (100 * left) + "%";
  pin.style.top = (100 * top) + "%";
  const span = Math.min(job.width, job.height) / 8;
  const location = cast
    ? `Upper paint · hits sand at (${+cx.toFixed(3)}, ${+cy.toFixed(3)}) mm.`
    : "Select a point on the proof. Coordinates refer to the upper paint.";
  get("where").textContent = location + " Detail spans " + (+span.toPrecision(4)) + " mm.";
  const bands = get("bands");
  bands.replaceChildren();
  for (const [i, nm] of [640, 550, 440].entries()) {
    const row = bands.insertRow();
    const heading = document.createElement("th");
    heading.textContent = nm + " nm";
    row.append(heading);
    for (const f of [point.reflect, point.transmit, point.absorb]) {
      row.insertCell().textContent = f[i].toFixed(3);
    }
  }
  const list = get("marks");
  list.replaceChildren();
  if (!point.history.length) {
    list.textContent = point.inWindow ? "Bare glass" : "Outside the paint window";
  }
  for (const layer of point.history) {
    const button = document.createElement("button");
    button.textContent = pointText(layer);
    button.disabled = source.value !== savedSource;
    button.onclick = () => find(layer.line);
    list.append(button);
  }
  const zoom = get("zoom");
  zoom.getContext("2d").clearRect(0, 0, zoom.width, zoom.height);
  const rows = scan(job, view, { size: 180, grid: 2, receiver: sand, detail: { x: cx, y: cy, span } });
  const image = await develop(rows, () => token === selection);
  if (image && token === selection) put(zoom, image);
}

async function apply(mode = requested) {
  const token = ++revision;
  const text = source.value;
  requested = mode;
  try {
    const next = compile(text);
    status("Printing…");
    const rows = scan(next, mode, { size: 660, grid: 2, receiver: sand });
    const image = await develop(rows, () => token === revision);
    if (!image || token !== revision) return;
    get("frame").style.maxWidth = (image.width / image.height * 72) + "vh";
    put(canvas, image);
    savedSource = text;
    job = next;
    view = mode;
    for (const b of buttons) b.setAttribute("aria-pressed", String(b.dataset.view === view));
    get("caption").textContent = labels[view];
    status(
      `${job.face.name} · ${job.face.side} · ${job.width} × ${job.height} mm · ${job.count} marks`,
    );
    await probe();
  } catch (error) {
    if (token !== revision) return;
    requested = view;
    status(error.message + (job ? " · Previous proof retained." : ""), true);
    if (error.line) find(error.line, error.column);
  }
}

function openTrial() {
  source.value = drafts[trial.value];
  source.scrollTop = 0;
  lines();
  for (const b of get("marks").querySelectorAll("button")) b.disabled = true;
  get("x").value = trial.value === "iris" ? 22 : 13;
  get("y").value = trial.value === "iris" ? 0 : 1;
  apply();
}

canvas.onclick = (event) => {
  if (!job) return;
  const rect = canvas.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width - 0.5) * job.width;
  const y = (0.5 - (event.clientY - rect.top) / rect.height) * job.height;
  get("x").value = (x - (view === "shadow" ? shift.x : 0)).toFixed(4);
  get("y").value = (y - (view === "shadow" ? shift.y : 0)).toFixed(4);
  probe();
};
get("probe").onsubmit = (event) => {
  event.preventDefault();
  probe();
};
for (const b of buttons) b.onclick = () => apply(b.dataset.view);
get("run").onclick = () => apply();
get("restore").onclick = () => {
  drafts[trial.value] = examples[trial.value];
  openTrial();
};
trial.onchange = openTrial;
source.oninput = () => {
  revision++;
  requested = view;
  lines();
  for (const b of get("marks").querySelectorAll("button")) b.disabled = true;
  status("Draft changed · Apply edits to update the proof.");
};
source.onscroll = () => get("numbers").scrollTop = source.scrollTop;
source.onkeydown = (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
    event.preventDefault();
    apply();
  }
};
get("save").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([source.value], { type: "text/plain;charset=utf-8" }));
  a.download = trial.value + ".matte";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
openTrial();
