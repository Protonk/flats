import { salt } from "./fills.mjs";

// Narrow samples in order from blue to red. Coefficients in m⁻¹.
// Pope & Fry (1997), table 3. Morel & Prieur (1977), table 1.
const water = [
  { nm: 440, absorption: 0.00635, scattering: 0.0039 },
  { nm: 550, absorption: 0.0565, scattering: 0.0015 },
  { nm: 640, absorption: 0.3108, scattering: 0.00076 },
];

// Russell et al. (2019). Two separate Pacific sample medians.
export const median = 0.05;
const relative = (nm) => Math.exp(0.0135 * (440 - nm));

function sample(name, salts, a440) {
  const bands = water.map(({ nm, absorption, scattering }) => {
    const out = scattering * (salts === 0 ? 1 : 1.3);
    const dissolved = a440 * relative(nm);
    return { nm, absorption, out, dissolved, extinction: absorption + out + dissolved };
  });
  return { name, salts, a440, bands };
}

// A separate fill (uniform along both legs) per exposure.
export function samples(a440 = median) {
  if (!Number.isFinite(a440) || a440 < 0 || a440 > 0.1) {
    throw new RangeError("Use dissolved absorption at 440 nm from 0 to 0.1 per metre");
  }
  return [
    sample("Fresh water", 0, 0),
    sample("Clean seawater", salt, 0),
    sample("Reef trial", salt, a440),
  ];
}

export function crossover() {
  const [blue, green] = samples()[1].bands;
  return (green.extinction - blue.extinction) / (1 - relative(green.nm));
}

export function transmit(fill, down, back) {
  if (
    !Number.isFinite(down) || !Number.isFinite(back) || !Number.isFinite(down + back) ||
    down < 0 || back < 0
  ) {
    throw new RangeError("Use finite nonnegative light paths in metres");
  }
  return fill.bands.map(({ nm, extinction }) => {
    const incident = Math.exp(-extinction * down);
    const returning = Math.exp(-extinction * back);
    return { nm, incident, returning, direct: incident * returning };
  });
}
