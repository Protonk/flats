import { advance, launch, waves } from "./launch.mjs";
import { reading, seat, sky } from "./seat.mjs";
import { studio } from "./studio.mjs";
import { meter, preview, take } from "./trial.mjs";

const el = (id) => document.getElementById(id);
const choices = [...el("choices").querySelectorAll("button")];
const camera = seat(studio.receiver);
const view = el("picture").getContext("2d", { alpha: false });
const frame = view.createImageData(camera.w, camera.h);
const plot = el("profile").getContext("2d");
const steps = Number(el("turn").max);
const fixed = (x) => x.toFixed(3);
let state = launch(1), playing = false, callback;

function profile({ bins }) {
  const { width: w, height: h } = plot.canvas;
  const row = (v) => h - v * h / 6;
  plot.clearRect(0, 0, w, h);
  plot.beginPath();
  plot.moveTo(0, h);
  for (let i = 0; i < bins.length / 2; i++) {
    plot.lineTo((i + .5) * 2 * w / bins.length, row(bins[bins.length / 4 + i]));
  }
  plot.lineTo(w, h);
  plot.fillStyle = "#206564";
  plot.fill();
  plot.beginPath();
  plot.moveTo(w / 2, 0);
  plot.lineTo(w / 2, h);
  plot.strokeStyle = "#bc542a";
  plot.lineWidth = 2;
  plot.stroke();
  plot.setLineDash([7, 5]);
  plot.beginPath();
  plot.moveTo(0, row(1));
  plot.lineTo(w, row(1));
  plot.strokeStyle = "#d99352";
  plot.stroke();
  plot.setLineDash([]);
}

function draw() {
  const records = take(state, studio[el("mask").value], preview, {
    duration: Number(el("duration").value),
    level: el("level").checked,
    point: el("point").checked,
  });
  const fill = el("fill").checked ? sky : 0;
  camera.photograph(records, fill, frame.data);
  view.putImageData(frame, 0, 0);
  const green = records[1], light = meter(green);
  profile(green);
  el("range").textContent = fixed(light.low) + " – " + fixed(light.high);
  el("centre").textContent = fixed(light.centre);
  for (const [id, y] of [["chalk", 35], ["fruit", -35]]) {
    const mark = reading(studio.receiver, records, y, fill);
    el(id).textContent = mark.pixel.join(" · ");
  }
  el("phase").value = state.which ? (el("turn").value * 360 / steps).toFixed(2) + "°" : "Still";
  const share = (power) => (100 * power / green.incident).toFixed(2) + "%";
  el("account").textContent = "At 550 nm the surface reflects " + share(green.reflected) +
    " of incident power. Water takes " + share(green.first + green.second) + ", paint stops " +
    share(green.blocked) + ", " + share(green.miss) + " misses the card and " + share(green.arrived) +
    " arrives. The balance differs from the input by " + Math.abs(green.residual).toExponential(1) +
    " units per metre of crest.";
}

function step() {
  const seconds = 2 * Math.PI / waves[state.which].omega / steps;
  state = advance(state, seconds);
  el("turn").value = (Number(el("turn").value) + 1) % steps;
  draw();
}
function play(on) {
  playing = on;
  cancelAnimationFrame(callback);
  el("play").textContent = on ? "Pause" : "Play";
  if (on) callback = requestAnimationFrame(next);
}
function next() {
  if (!playing) return;
  step();
  callback = requestAnimationFrame(next);
}

function choose(i) {
  play(false);
  state = launch(i);
  el("turn").value = 0;
  choices.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
  for (const id of ["play", "step", "turn", "level"]) el(id).disabled = !i;
  if (!i) el("level").checked = false;
  const { omega, amplitude } = waves[i];
  const period = omega ? 2000 * Math.PI / omega : 0;
  el("details").textContent = i
    ? "Amplitude " + amplitude * 1000 + " mm · Period " + period.toFixed(1) + " ms"
    : "Level surface · No slope";
  el("stepSize").textContent = i
    ? "Slow motion · One step advances " + (period / steps).toFixed(2) + " ms"
    : "Stationary control";
  draw();
}

choices.forEach((b, i) => b.onclick = () => choose(i));
el("play").onclick = () => play(!playing);
el("step").onclick = () => {
  play(false);
  step();
};
el("turn").oninput = () => {
  play(false);
  state = launch(state.which, Number(el("turn").value) / steps);
  draw();
};
for (const id of ["mask", "duration", "point", "fill", "level"]) el(id).onchange = draw;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) play(false);
});

function reset() {
  el("mask").value = "slit";
  el("duration").value = "0.008";
  el("fill").checked = true;
  el("level").checked = el("point").checked = false;
  choose(1);
}
el("reset").onclick = reset;
reset();
