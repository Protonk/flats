import { samples, transmit } from "./light.mjs";

// A flat test painting. Linear three-band reflectances in order 640, 550, 440 nm.
// Every mark sees the same unit lamp and two specified lengths of water.
const inks = {
  deep: [0.018, 0.089, 0.130],
  bank: [0.020, 0.138, 0.151],
  jade: [0.060, 0.265, 0.235],
  surf: [0.285, 0.575, 0.515],
  sand: [0.76, 0.66, 0.45],
  chalk: [0.94, 0.94, 0.94],
  apricot: [0.97, 0.352, 0.133],
  rose: [0.74, 0.146, 0.116],
  root: [0.33, 0.059, 0.081],
  plum: [0.086, 0.031, 0.062],
  kelp: [0.013, 0.050, 0.061],
  ink: [0.005, 0.012, 0.017],
};

function encode(x) {
  const s = x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055;
  return Math.round(255 * s).toString(16).padStart(2, "0");
}

export function palette(rays) {
  const gain = rays.map((r) => r.direct).reverse();
  const mix = (color) => "#" + color.map((x, i) => encode(x * gain[i])).join("");
  return Object.fromEntries(Object.entries(inks).map(([name, color]) => [name, mix(color)]));
}

// Branches grow from a curved table. One pair of forks under each bright tip.
// Keep their positions independent of every optical control.
function crown() {
  let forks = "", tips = "";
  for (let i = 0; i < 19; i++) {
    const t = i - 9;
    const x = 126 + 8 * t;
    const y = 82 + 0.12 * t * t + 3 * Math.sin(i * 1.3);
    const h = 11 + 4 * Math.cos(i * 1.7);
    const u = (x + t * 1.8).toFixed(1);
    const v = (y - h).toFixed(1);
    forks += `M${x} ${Math.round(89 + 0.06 * t * t)} L${u} ${v} m-1 6 l-5 -6 m6 7 l4 -5`;
    tips += `M${u} ${v} l0 -3 m-6 3 l-1 -2 m11 3 l1 -1`;
  }
  return { forks, tips };
}

const { forks, tips } = crown();

export function card(rays) {
  const p = palette(rays);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 216" overflow="hidden">
  <rect width="360" height="216" fill="${p.deep}"/>
  <path fill="${p.bank}" d="M0 48 Q42 58 88 90 T193 85 T302 62 Q328 70 360 45 V216 H0Z"/>
  <path fill="${p.jade}" d="M0 154 C76 159 108 116 199 140 S295 102 360 93 V216 H0Z"/>
  <path fill="${p.surf}" d="M0 180 Q85 144 164 152 T278 141 Q338 110 360 120 V216 H0Z"/>
  <path fill="${p.sand}" d="M0 182 Q64 164 127 167 C255 175 254 136 360 136 V216 H0Z"/>
  <path fill="${p.chalk}" d="M73 184 Q191 151 263 171 Q214 166 107 185Z M154 203 Q268 169 347 186 Q241 183 203 200Z"/>
  <path fill="${p.jade}" d="M360 77 Q300 77 272 91 L273 97 Q307 89 312 106 L317 146 L360 151Z"/>
  <path fill="${p.surf}" d="M360 77 Q304 73 270 94 Q263 96 259 90 Q289 70 322 71 Q334 66 360 68Z"/>
  <path fill="${p.plum}" d="M0 121 Q51 153 105 145 Q126 119 73 92 Q147 82 193 97 Q132 110 139 147 L179 158 Q155 180 120 195 L0 216Z"/>
  <path fill="${p.root}" d="M123 155 Q136 116 101 109 L62 106 L27 94 Q87 82 103 84 Q169 79 221 99 Q184 113 150 111 Q132 123 123 155Z"/>
  <path fill="${p.rose}" d="M25 98 Q91 60 163 77 Q195 79 225 97 Q195 104 126 99 Q53 107 25 98Z"/>
  <g fill="none" stroke-linecap="round">
    <path stroke="${p.apricot}" stroke-width="4.5" d="${forks}"/>
    <path stroke="${p.chalk}" stroke-width="2.5" d="${tips}"/>
    <path stroke="${p.apricot}" stroke-width="6" d="M28 98 Q118 81 160 89 T224 97"/>
    <path stroke="${p.sand}" stroke-width="2.4" d="M30 95 Q117 77 167 87 T220 95"/>
  </g>
  <path fill="${p.kelp}" d="M0 96 Q35 100 49 119 L63 142 L92 138 L129 158 L113 196 L0 216Z"/>
  <path fill="${p.ink}" d="M0 103 L30 125 L39 149 L94 163 L139 153 L161 163 L174 174 L125 184 L119 196 L95 216 H0Z"/>
  <path fill="${p.rose}" d="M91 162 Q103 135 158 152 Q175 160 154 166 Q135 161 91 162Z"/>
  <path fill="${p.apricot}" d="M90 159 Q102 138 151 148 L163 154 Q117 147 90 159Z"/>
  <path fill="${p.ink}" d="M360 102 L332 130 L325 159 L291 170 L284 193 L241 199 L211 216 H360Z"/>
  <path fill="${p.kelp}" d="M360 96 L326 119 L299 127 Q253 135 237 153 L271 162 L311 159 L333 147 L360 147Z"/>
  <path fill="${p.jade}" d="M360 104 Q320 114 307 124 L299 129 L249 138 L227 151 Q264 148 303 135 L360 120Z"/>
  <path fill="${p.apricot}" d="M360 103 Q321 110 302 122 Q278 127 251 135 L225 146 L228 152 L264 138 L311 127Z"/>
  <g fill="${p.chalk}">
    <circle cx="182" cy="185" r="7"/><circle cx="201" cy="182" r="3"/><circle cx="213" cy="180" r="1.5"/>
  </g>
  <g transform="translate(268 19)">
    ${
    ["chalk", "sand", "apricot", "rose", "jade", "plum"].map((key, i) =>
      `<rect x="${i * 12}" width="10" height="10" fill="${p[key]}"/>`
    ).join("")
  }
  </g>
</svg>`;
}

// One printable sheet, identical inks and geometry, two optical distances.
export function sheet() {
  let art = "";
  for (const [i, fill] of samples().entries()) {
    const x = 24 + i * 376;
    art += `<text x="${x}" y="37" font-size="22">${fill.name}</text>`;
    for (const [row, back] of [1.6, 9.1].entries()) {
      const y = 56 + row * 268;
      const rays = transmit(fill, 0.9, back);
      const values = rays.map((r) => (100 * r.direct).toFixed(1)).join("   /   ");
      art += `<g transform="translate(${x} ${y})">
      ${card(rays).replace("<svg ", '<svg width="360" height="216" ')}
      <text font-size="16" y="244">${(0.9 + back).toFixed(1)} m</text>
      <text font-family="monospace" font-size="15" text-anchor="end" x="360" y="244">${values} %</text>
      </g>\n`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1160" height="646" viewBox="0 0 1160 646">
  <title>Apricot table · direct power at 440, 550 and 640 nm</title>
  <rect fill="#f2f0e5" width="1160" height="646"/>
  <g font-family="sans-serif" fill="#14363a">${art}
    <path d="M24 594 H1136" stroke="#91a39b"/>
    <text x="24" y="626" font-size="17">Total path through water · 0.9 m to paint, then 1.6 or 9.1 m back</text>
    <text x="1136" y="626" font-size="17" text-anchor="end">Direct transmission at 440 / 550 / 640 nm</text>
  </g>
</svg>\n`;
}
