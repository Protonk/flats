import { ripple, seats, wavelength } from "./fills.mjs";

// 100 mm of open water in each strip. 0.1 mm starting amplitude, shown 80×
// taller than the horizontal scale. Plot the leading linear approximation.
export function profile(celsius, seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) throw new RangeError("Expected elapsed seconds");
  const { phaseSpeed, halfLife } = ripple(celsius);
  const fraction = 2 ** (-seconds / halfLife);
  const phase = phaseSpeed * seconds / wavelength;
  const heights = Array.from(
    { length: 361 },
    (_, i) => 0.1 * fraction * Math.cos(2 * Math.PI * (i / 360 * 0.1 / wavelength - phase)),
  );
  return { fraction, heights, halfLife };
}

export function waves(seconds) {
  const strips = seats.map(({ name, celsius }, i) => {
    const { heights, fraction, halfLife } = profile(celsius, seconds);
    const line = heights.map((h, x) => x + "," + (42 - 3.6 * 80 * h).toFixed(2)).join(" ");
    return `<g transform="translate(${24 + i * 376} 0)">
      <text font-size="22" y="38">${name}</text>
      <text font-size="18" x="360" y="38" text-anchor="end">${celsius} °C</text>
      <g transform="translate(0 58)">
        <rect fill="#e1e6dc" width="360" height="84"/>
        <path d="M0 84 L${line} L360 84 Z" fill="#19505c"/>
        <path d="M0 42 H360" stroke="#79b6ae" stroke-dasharray="4 4"/>
        <polyline fill="none" stroke="#066957" stroke-width="2" points="${line}"/>
      </g>
      <text y="171" font-size="17">${(fraction * 100).toFixed(1)}% left</text>
      <text y="171" x="360" font-size="17" text-anchor="end">Half in ${halfLife.toFixed(2)} s</text>
    </g>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1160" height="246" viewBox="0 0 1160 246">
    <title>Amplitude of the same 20 mm wave after ${seconds.toFixed(2)} seconds</title>
    <rect fill="#f2f0e5" width="1160" height="246"/>
    <g font-family="sans-serif" fill="#14363a">
      ${strips.join("\n")}
      <path d="M24 193 H1136" stroke="#91a39b"/>
      <text x="24" y="225" font-size="17">After ${
    seconds.toFixed(2)
  } s · fraction of initial amplitude</text>
      <text x="1136" y="225" font-size="17" text-anchor="end">20 mm wavelength · 0.1 mm starting amplitude · height exaggerated 80×</text>
    </g>
  </svg>\n`;
}
