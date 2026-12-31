import { card } from "./card.mjs";
import { crossover, median, samples, transmit } from "./light.mjs";
import { waves } from "./ripples.mjs";

const get = (id) => document.getElementById(id);
const down = get("down"), back = get("back"), dye = get("dye"), time = get("seconds");
// Fixed permutations allow the same pair of eyes to come back to a comparison.
const orders = [[1, 2, 0], [2, 0, 1], [0, 1, 2], [2, 1, 0], [1, 0, 2], [0, 2, 1]];
let order = 0, revealed = false;
const pct = (v) => (v * 100).toFixed(2) + "%";

function meter(rays) {
  const rows = rays.map(({ nm, incident, returning, direct }) =>
    `<tr><th scope="row">${nm} nm</th><td>${pct(incident)}</td>
       <td>${pct(returning)}</td><td>${pct(direct)}</td></tr>`
  );
  return `<table aria-label="Direct transmission">
    <thead><tr><th>Band</th><th>Down</th><th>Back</th><th>Both</th></tr></thead>
    <tbody>${rows.join("")}</tbody></table>`;
}

function refresh() {
  const x = down.valueAsNumber, y = back.valueAsNumber, a = dye.valueAsNumber;
  get("d").textContent = x.toFixed(1) + " m";
  get("b").textContent = y.toFixed(1) + " m";
  get("a").textContent = a.toFixed(3) + " m⁻¹";
  get("reveal").textContent = revealed ? "Hide readings" : "Reveal readings";
  get("reveal").setAttribute("aria-expanded", String(revealed));
  const fills = samples(a);
  get("cards").innerHTML = orders[order].map((n, i) => {
    const rays = transmit(fills[n], x, y);
    const label = "ABC"[i] + (revealed ? " · " + fills[n].name : "");
    return `<article><h3>${label}</h3><div role="img" aria-label="Table coral and a trail of chalk marks on sand">
      ${card(rays)}</div>${revealed ? meter(rays) : ""}</article>`;
  }).join("");
  const path = (x + y).toFixed(1) + " m through water";
  const threshold = crossover();
  const lead = a > threshold ? "more green than blue" : "more blue than green";
  const report = x + y === 0
    ? "All bands pass unchanged."
    : `The reef trial passes ${lead}. The 440 and 550 nm readings meet at ${threshold.toFixed(4)} m⁻¹.`;
  get("result").textContent = revealed
    ? path + ". " + report
    : path + " · arrangement " + (order + 1) + " of " + orders.length + " · labels hidden";
}

function profiles() {
  get("s").textContent = time.valueAsNumber.toFixed(2) + " s";
  get("strip").innerHTML = waves(time.valueAsNumber);
}

function setPaths(x, y) {
  down.value = x;
  back.value = y;
  refresh();
}
down.oninput = back.oninput = dye.oninput = refresh;
time.oninput = profiles;
get("reveal").onclick = () => {
  revealed = !revealed;
  refresh();
};
get("order").onclick = () => {
  order = (order + 1) % orders.length;
  revealed = false;
  refresh();
};
get("short").onclick = () => setPaths(0.9, 1.6);
get("long").onclick = () => setPaths(0.9, 9.1);
get("swap").onclick = () => setPaths(back.value, down.value);
get("reset").onclick = () => {
  order = 0;
  revealed = false;
  dye.value = median;
  time.value = 3;
  profiles();
  setPaths(0.9, 1.6);
};
get("reset").onclick();
