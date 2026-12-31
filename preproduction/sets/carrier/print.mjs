import { drawings, fixture, hang } from "./carrier.mjs";

function polygon(points, fill) {
  return '<polygon points="' +
    points.map(([x, z]) => x + "," + (-z)).join(" ") + '" fill="' + fill +
    '"/>';
}

function panel(drawing, left, title) {
  const run = hang(drawing);
  const flush = hang(drawing, { ...fixture, packing: "flush" });
  const [x, z] = run.pivot;
  const [u, v] = run.other;
  return `<g transform="translate(${left} 0)">
 <text y="44" font-size="24" font-family="Georgia,serif">${title}</text>
 <text y="72">${drawing.fixed}  /  ${drawing.moving}</text>
 <g transform="translate(190 134) scale(3.4)">
 ${polygon(run.base, "#194655")}
 ${polygon(run.alternate, "#edb893")}
 ${polygon(run.blank, "#00857d")}
 <path d="M0 ${run.packing}H${
    run.guide[1]
  }" stroke="#194655" stroke-width=".4"/>
 <circle cx="${x}" cy="${-z}" r="1.25" fill="#ffda65"/>
 <circle cx="${u}" cy="${-v}" r="1.25" fill="#ac4824"/>
 </g>
 <path d="M215 ${134 - run.toe[1] * 3.4}h31" stroke="#00857d"/>
 <text x="251" y="${139 - run.toe[1] * 3.4}">${-run.toe[1]} mm</text>
 <text y="575" fill="#ac4824">Flush intrusion  ·  ${
    (-flush.gap).toFixed(2)
  } mm</text>
 <text y="600">Packed section gap  ·  ${run.gap.toFixed(2)} mm</text>
 </g>`;
}

export function print() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 674" font-family="monospace" font-size="15" fill="#153847">
 <rect width="840" height="674" fill="#faf4e6"/>
 <path d="M420 26V608M28 620H812" stroke="#c6c3b6"/>
 ${panel(drawings.arch, 28, "The Cathedral")}
 ${panel(drawings.wall, 448, "A Precipice")}
 <text x="28" y="652" fill="#00857d">● Fixed screw</text>
 <text x="250" y="652" fill="#ac4824">● Turning screw</text>
 <text x="536" y="652">One turn · shared scale</text>
</svg>\n`;
}
if (import.meta.main) {
  Deno.writeTextFileSync(new URL("sections.svg", import.meta.url), print());
}
