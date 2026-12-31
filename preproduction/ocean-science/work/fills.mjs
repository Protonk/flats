// The choices and field references live in README.md. Units here are SI except
// temperature (°C), salt mass (g/kg of solution) and vacuum wavelength (nm).
export const seats = [
  { name: "Garden", celsius: 27.3 },
  { name: "The Cathedral", celsius: 0 },
  { name: "A Precipice", celsius: 12.5 },
];

export const salt = 35;

// Inventory of one kg of clean reference solution. TEOS-10 table D.3 gives
// mass fractions of the solute, so scale by the salt mass, not the total mass.
export function inventory() {
  const chloride = salt * 0.5503396;
  const sodium = salt * 0.3065958;
  const sulfate = salt * 0.0771319;
  const magnesium = salt * 0.0365055;
  const other = salt - (chloride + sodium + sulfate + magnesium);
  return { water: 1000 - salt, chloride, sodium, sulfate, magnesium, other };
}

// MIT 2017 tables at 1 atm, pp. 21, 3 and 8 (printed numbers).
// Rows: °C, density in kg/m³, kinematic viscosity in 10⁻⁷ m²/s.
// Only the two actual columns used in the comparison.
const fresh = [
  [0, 999.9, 17.92],
  [10, 999.5, 13.07],
  [20, 998, 10.04],
  [25, 996.9, 8.93],
  [30, 995.6, 8.01],
];
const sea = [
  [0, 1028, 18.54],
  [10, 1027, 13.60],
  [20, 1024.9, 10.50],
  [25, 1023.6, 9.37],
  [30, 1022, 8.42],
];
// °C and surface tension in mN/m at 0, 30 and 40 g/kg. Take the midpoint for 35.
const tension = [
  [0, 75.65, 76.50, 76.79],
  [10, 74.22, 75.11, 75.41],
  [20, 72.74, 73.66, 73.97],
  [30, 71.19, 72.15, 72.47],
];

function interpolate(rows, t) {
  const i = rows.findIndex(([end], j) => j > 0 && t <= end);
  const [start, ...a] = rows[i - 1];
  const [end, ...b] = rows[i];
  return a.map((v, j) => v + (b[j] - v) * (t - start) / (end - start));
}

function check(t, s) {
  if (!Number.isFinite(t) || t < 0 || t > 30) throw new RangeError("Use 0 to 30 °C");
  if (s !== 0 && s !== salt) throw new RangeError("Use 0 or 35 g/kg");
}

export function liquid(t, s = salt) {
  check(t, s);
  const [density, nu] = interpolate(s === 0 ? fresh : sea, t);
  const [zero, low, high] = interpolate(tension, t);
  return { density, viscosity: nu * 1e-7, tension: (s === 0 ? zero : (low + high) / 2) * 1e-3 };
}

// Quan & Fry (1995), equation 3. Boundary estimates at 0 °C and 35 per mille.
export function index(t, s, nm) {
  check(t, s);
  if (!Number.isFinite(nm) || nm < 400 || nm > 700) throw new RangeError("Use 400 to 700 nm");
  return 1.31405 + (1.779e-4 - 1.05e-6 * t + 1.6e-8 * t * t) * s - 2.02e-6 * t * t +
    (15.868 + 0.01155 * s - 0.00423 * t) / nm - 4382 / nm ** 2 + 1.1455e6 / nm ** 3;
}

// An isolated, small, 20 mm traveling wave in deep water. Speed in m/s.
// Amplitude half-life in seconds with weak viscosity and a clean interface.
export const wavelength = 0.02;
export function ripple(t, s = salt) {
  const { density, viscosity, tension } = liquid(t, s);
  const k = 2 * Math.PI / wavelength;
  return {
    phaseSpeed: Math.sqrt(9.81 / k + tension * k / density),
    halfLife: Math.LN2 / (2 * viscosity * k * k),
  };
}
