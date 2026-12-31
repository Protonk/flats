import { launch, surface, waves } from "./launch.mjs";
import { bands, bottom, ray, readStop, stop, sun, tilt } from "./sun.mjs";
import { studio } from "./studio.mjs";

// A crop of the vertical section. Widen x relative to depth, preserving
// the intersections. Sample the centre of the solar disc at shutter open.
export function section() {
  const top = 113, origin = 86, w = 288, h = 324;
  const y = (depth) => (top + h * depth / bottom).toFixed(3);
  const x = (location) => (w * (.5 + location / .02)).toFixed(3);
  const paint = new Float64Array(6);
  const overhead = sun(1)[0];
  const parts = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="1068" height="536" viewBox="0 0 1068 536" role="img" aria-labelledby="title desc">
<title id="title">Where the ray five millimetres right of the crest lands</title>
<desc id="desc">Three calculated paths through the central twenty millimetres of the slot. On the short wave the orange ray crosses the centre before it reaches the target. On both longer waves it stays to the right.</desc>
<rect width="1068" height="536" fill="#f2f0e5"/>
<g fill="#123338" font-family="system-ui,sans-serif" font-size="16" text-anchor="middle">
<text x="44" y="52">Depth</text><text x="44" y="74">mm</text>`,
  ];
  for (let d = 0; d <= 900; d += 150) {
    parts.push(`<text x="66" y="${Number(y(d / 1000)) + 6}" text-anchor="end">${d}</text>`);
  }
  for (let i = 1; i <= 3; i++) {
    const at = surface(launch(i));
    const wave = waves[i];
    parts.push(`<g transform="translate(${origin + (i - 1) * 326} 0)">
<text x="144" y="43" font-size="24" font-family="Georgia,serif">${wave.length * 1000} mm wave</text>
<text x="0" y="83" text-anchor="start">−10</text><text x="144" y="83">0</text>
<text x="288" y="83" text-anchor="end">+10 mm</text>
<rect y="96" width="${w}" height="${top + h - 96}" fill="#e1e9df"/>`);
    for (let d = 0; d <= 900; d += 150) {
      parts.push(`<path d="M0 ${y(d / 1000)}h${w}" stroke="#bdccc2"/>`);
    }
    parts.push(
      `<path d="M0 ${y(stop + .01 * tilt)} L${w} ${
        y(stop - .01 * tilt)
      }" stroke="#123338" stroke-dasharray="6 5"/>
<path d="M0 ${y(bottom)}h${w}" stroke="#123338" stroke-width="3"/>`,
    );
    let track = "", accent = "", end;
    for (let j = -20; j <= 20; j++) {
      const entry = j * .0005, p = at(entry);
      const r = ray(entry, p, overhead, bands[1].n);
      readStop(studio.slit, r.upper, paint);
      if (paint[4] !== 1) throw new Error("The section must lie in the clear part of the upper matte");
      const line = `M${x(entry)} ${y(-p.height)}L${x(r.land)} ${y(bottom)}`;
      if (j === 10) {
        accent = line;
        end = r.land;
      } else track += line;
    }
    parts.push(`<path d="${track}" stroke="#408079" stroke-width="1.2"/>
<path d="${accent}" stroke="#c64c1c" stroke-width="3.5"/>
<circle cx="${x(.005)}" cy="${y(-at(.005).height)}" r="5" fill="#c64c1c"/>
<circle cx="${x(end)}" cy="${y(bottom)}" r="5" fill="#c64c1c"/>
<text x="144" y="490" font-weight="600" font-size="19" fill="#993e1e">+5 mm → ${end < 0 ? "−" : "+"}${
      Math.abs(1000 * end).toFixed(2)
    } mm</text>
</g>`);
  }
  return parts.join("\n") + "\n</g>\n</svg>\n";
}
