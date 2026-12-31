import { film, treatment } from "./film.mjs";
import { rings } from "./shadow.mjs";
import { probe, studies, study } from "./studies.mjs";

const el = (id) => document.getElementById(id);
const tabs = [...el("tabs").children], slots = [...el("slots").children];
const context = el("print").getContext("2d", { alpha: false });
const frame = context.createImageData(720, 480);
const cards = [["Right ring", 97, 35], ["Left ring", -97, -35], ["Chalk", 0, 35], ["Apricot", 0, -35]];
const sand = [["Near sand", -8, 0], ["Middle sand", -70, 0], ["Far sand", -140, 0]];
const notes = {
  shadow: [
    "Two metres between crests",
    "Which ring gets the light?",
    "Try a half turn. Then move each painted edge by twelve millimetres and repeat.",
    "The sun crosses a clear strip in a tilted painting. Only the water surface changes during a take. The left and right rings are fixed at −97 and +97 mm on the lower painting.",
  ],
  sky: [
    "Calm water",
    "How dark is the shadow?",
    "Cover the slot. Switch off the sun, then the sky. Where could the surviving light have come from?",
    "The bars are only 800 mm tall and wide together. Some directions reach the mark around the outside of the glass. The sky is uniform above a level sea. The two source weights add to one unit before any losses.",
  ],
  pink: [
    "Calm water",
    "Would you miss the pink?",
    "Cut the reflected path and restore it. Look at the pale sand just to the left of the rose.",
    "The sun lights both paintings. The tilted rose can return part of its share to the sand. Cutting that one path absorbs its share in a diagnostic copy. The rose keeps its appearance to the camera.",
  ],
  reflector: [
    "20 mm between crests",
    "How much survives the turn?",
    "A 12 mm slot admits sunlight to the rose. Look for the painted stones in the dark. Cut the reflection and compare.",
    "Only the inclined rose receives direct sun here. Follow the light from a patch of the rose across water to the sand, then through the port. The camera gain is the same as in daylight.",
  ],
};
const films = [];
const steps = Number(el("turn").max);
let name, opening, light, options, playing = false, request;
const value = (x) => x.toFixed(4);

function read() {
  const [label, x, y] = (light.card ? cards : sand)[el("marks").selectedIndex];
  const mark = probe(light, x, y, options);
  const rows = light.primary.map(({ nm }, k) => {
    const extra = mark.added[k];
    const readings = [mark.direct[k], light.card ? extra : 0, light.card ? 0 : extra, mark.linear[k]];
    return '<tr><th scope="row">' + nm + " nm</th>" +
      readings.map((v) => '<td class="' + (v === 0 ? "zero" : "") + '">' + value(v) + "</td>").join(
        "",
      ) +
      "<td>" + mark.pixel[k] + "</td></tr>";
  });
  el("numbers").innerHTML = rows.join("");
  el("caption").textContent = label + " · (" + x + ", " + y + ") mm · " +
    (mark.path * 1000).toFixed(1) + " mm of water back to the port.";
  el("cross").hidden = !el("pin").checked;
  el("cross").style.left = (50 + mark.fx * 100 / 36) + "%";
  el("cross").style.top = (50 - mark.fy * 100 / 24) + "%";
}

function draw() {
  options = treatment(name, {
    sun: el("sun").checked,
    sky: el("sky").checked,
    link: el("link").checked,
  });
  const i = Number(!light.card);
  films[i] ??= film(!light.card);
  films[i].render(light, options, frame.data);
  context.putImageData(frame, 0, 0);
  const green = light.primary[1];
  el("phase").value = el("flat").checked
    ? "Still"
    : (360 * Number(el("turn").value) / steps).toFixed(2) + "°";
  if (name === "shadow") {
    const { left, right } = rings(light.primary);
    el("status").textContent = "Green at left " + value(left) + " · Right " + value(right);
  } else if (name === "sky") {
    el("status").textContent = "Incident sun " + options.sun.toFixed(2) + " · Sky " +
      options.other.toFixed(2);
  } else {
    const { pixel } = probe(light, -8, 0, options);
    el("status").textContent = "Near sand · RGB " + pixel.join(" / ");
  }
  const share = (n) => (100 * n).toFixed(2) + "%";
  if (light.card) {
    el("account").textContent = "At 550 nm the opening lets " + share(green.arrived / green.incident) +
      " of the full sun input reach the card after losses." +
      (light.extra
        ? " With the sky on, the bars exclude " + share(light.extra.budget[1].excluded) +
          " of its original input on average at the card. These fractions are per source, before switching."
        : "");
  } else {
    const b = light.extra.budget[1];
    el("account").textContent = "Of the 550 nm power received by the rose, " +
      share(b.absorbed / b.incident) +
      " is absorbed by paint and " + share(b.escape / b.incident) + " leaves in other directions. " +
      (options.other
        ? share(b.water / b.incident) + " is lost along the path and " + share(b.arrived / b.incident) +
          " reaches the sand."
        : "The cut absorbs the remaining " + share((b.arrived + b.water) / b.incident) +
          " before it can travel to the sand.");
  }
  read();
}
function expose() {
  light = study(name, {
    opening: el("sealed").checked ? 0 : opening,
    flat: el("flat").checked,
    turns: Number(el("turn").value) / steps,
  });
  draw();
}
function step(by) {
  el("turn").value = (Number(el("turn").value) + by) % steps;
  expose();
}
function next() {
  if (playing) {
    step(1);
    request = requestAnimationFrame(next);
  }
}
function play(on) {
  playing = on;
  cancelAnimationFrame(request);
  el("play").textContent = on ? "Pause" : "Play";
  if (on) request = requestAnimationFrame(next);
}
function chooseSlot(i) {
  opening = [176, 200, 224][i];
  slots.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
  expose();
}
function lock() {
  play(false);
  for (const id of ["turn", "step", "half", "play"]) el(id).disabled = el("flat").checked;
}
function choose(i) {
  name = studies[i];
  tabs.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
  ["tag", "title", "hint", "path"].forEach((id, j) => el(id).textContent = notes[name][j]);
  el("aperture").hidden = i !== 0;
  el("flag").hidden = i === 0;
  el("daylight").hidden = i !== 1;
  el("bounce").hidden = i < 2;
  el("motion").hidden = i === 1 || i === 2;
  el("flat").checked = el("sealed").checked = el("pin").checked = false;
  for (const id of ["sun", "sky", "link"]) el(id).checked = true;
  el("turn").value = 24;
  el("marks").replaceChildren(...(i < 2 ? cards : sand).map(([title]) => new Option(title)));
  el("marks").selectedIndex = i === 1 ? 2 : 0;
  el("legend").textContent = i < 2
    ? "Chalk and apricot · Five millimetres between ticks"
    : "Sand at left · Rose inclined at 55° on the right";
  el("print").setAttribute("aria-label", el("legend").textContent);
  lock();
  chooseSlot(1);
}
tabs.forEach((b, i) => b.onclick = () => choose(i));
slots.forEach((b, i) => b.onclick = () => chooseSlot(i));
el("turn").oninput = () => {
  play(false);
  expose();
};
el("step").onclick = () => {
  play(false);
  step(1);
};
el("half").onclick = () => {
  play(false);
  step(steps / 2);
};
el("play").onclick = () => play(!playing);
el("flat").onchange = () => {
  lock();
  expose();
};
el("sealed").onchange = expose;
for (const id of ["sun", "sky", "link"]) el(id).onchange = draw;
el("pin").onchange = el("marks").onchange = read;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) play(false);
});
choose(0);
