import { bottom, stop, tilt, width } from "../../ocean-science/work/sun.mjs";
import { distance, throughPort } from "../../ocean-science/work/seat.mjs";
import { blind, c, foot, length, panel, rise, s } from "./direct.mjs";

// Calm water. The central solar direction passes vertically through the
// middle of the clear paint. One of many diffuse paths then reaches the
// meter. Both panels use the same scale horizontally and vertically.
export function section() {
  const x = (mm) => mm * .001 / Math.hypot(1, tilt);
  const a = x(34), b = x(46), central = x(40), grain = -.008;
  if (![33, 40, 47].every((u, i) => blind.sample(u, 0).transmit[0] === Number(i === 1))) {
    throw new Error("Check the section against the painted opening");
  }
  const donor = (u) => bottom - rise - s * panel(u, 0);
  const low = bottom - rise, high = low - s * length;
  const eye = bottom - .001 * distance;
  let l = -18, r = 0;
  for (let j = 0; j < 48; j++) {
    const m = (l + r) / 2;
    if (throughPort(m, 0).x * .001 < grain) l = m;
    else r = m;
  }
  const port = throughPort(l, 0, 0).x * .001;
  const closeView = .72;
  const towards = grain + (port - grain) * (bottom - closeView) / (bottom - eye);

  const parts = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="1110" height="580" viewBox="0 0 1110 580" role="img" aria-labelledby="t d">
<title id="t">From the sun to the rose, the sand and the eye</title>
<desc id="d">A calm-water section of the reflector. A narrow vertical bundle strikes the inclined rose panel. The right drawing enlarges the last reflection toward the sand and the return to the window.</desc>
<rect width="1110" height="580" fill="#f4f1e7"/>
<g fill="#12383a" font-family="system-ui,sans-serif" font-size="17">
<path stroke="#b0c2b9" d="M530 28 V550"/>
<g font-family="Georgia,serif" font-size="28"><text x="44" y="46">Where the sun lands</text><text x="574" y="46">One way back to the eye</text></g>`,
  ];
  const ink = "#133c3d", yellow = "#ba721f", pink = "#ae3f55", sea = "#1a7e80";
  const fix = (v) => v.toFixed(2);
  function plot(origin, scale) {
    const X = (u) => fix(origin + scale * u), Y = (z) => fix(514 + scale * (z - bottom));
    const line = (x0, y0, x1, y1, color, w = 2, dash = "") =>
      parts.push(
        `<path d="M${X(x0)} ${Y(y0)}L${X(x1)} ${Y(y1)}" stroke="${color}" stroke-width="${w}"${
          dash ? ' stroke-dasharray="6 4"' : ""
        }/>`,
      );
    const dot = (u, z, color) =>
      parts.push(`<circle cx="${X(u)}" cy="${Y(z)}" r="5" fill="${color}"/>`);
    const light = (from) => {
      parts.push(
        `<path d="M${X(a)} ${Y(from)} H${X(b)} V${Y(donor(b))} L${X(a)} ${
          Y(donor(a))
        } Z" fill="#efd79b"/>`,
      );
      line(central, from, central, donor(central), yellow, 2);
    };
    return { line, dot, light };
  }
  const full = plot(255, 470);
  full.light(-.04);
  full.line(-.44, 0, .44, 0, sea);
  full.line(x(-400), stop - tilt * x(-400), a, stop - tilt * a, ink, 5);
  full.line(b, stop - tilt * b, x(400), stop - tilt * x(400), ink, 5);
  full.line(-width / 2, bottom, width / 2, bottom, ink, 5);
  full.line(foot, low, foot + c * length, high, pink, 5);
  full.line(grain, bottom, central, donor(central), pink, 2);
  full.line(grain, bottom, port, eye, sea, 2, true);
  full.line(-.022, eye, .022, eye, ink, 5);
  full.dot(grain, bottom, ink);
  const detail = plot(767, 2200);
  detail.light(closeView);
  detail.line(-.085, bottom, .138, bottom, ink, 5);
  detail.line(foot, low, foot + (low - closeView) * c / s, closeView, pink, 6);
  detail.line(central, donor(central), grain, bottom, pink, 3);
  detail.line(grain, bottom, towards, closeView, sea, 2, true);
  detail.dot(central, donor(central), pink);
  detail.dot(grain, bottom, ink);
  parts.push(`<text x="48" y="81">Level sea</text><text x="288" y="80" fill="#8b550e">Sun</text>
<text x="48" y="212">Black paint</text><text x="300" y="156">12 mm slot</text>
<text x="91" y="314">Wet window</text><path d="M207 309 H241" stroke="#12383a"/>
<text x="330" y="444" fill="#a3364d">Rose</text><text x="142" y="545">Sand at 900 mm</text>
<text x="584" y="114" fill="#156668">To the window</text>
<text x="874" y="150" fill="#8b550e">Direct sun</text>
<text x="935" y="373" fill="#a3364d">Pink paint</text>
<text x="760" y="413" font-size="15" fill="#a3364d">Reflection</text>
<text x="580" y="545">Meter at −8 mm</text><text x="840" y="545">14 mm gap at the foot</text>
<path d="M815 485 V511 M808 485 H822 M808 511 H822" stroke="#12383a" fill="none"/>
</g></svg>`);
  return parts.join("\n") + "\n";
}
