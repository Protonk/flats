import { liquid, seats } from "./fills.mjs";

const depth = 1;
const gravity = 9.81;
const { density, tension } = liquid(seats[0].celsius);

export const waves = [
  { name: "Flat", length: 0, amplitude: 0, omega: 0 },
  { name: "Short", length: 0.02, amplitude: 0.0001 },
  { name: "Medium", length: 0.6, amplitude: 0.003 },
  { name: "Long", length: 2, amplitude: 0.01 },
].map((wave) => {
  if (wave.length === 0) return { ...wave, omega: 0 };
  const k = 2 * Math.PI / wave.length;
  // Linear finite-depth dispersion gives ω²=(gk+σk³/ρ)tanh(kh).
  // With phase φ, η=A cos(kx−φ), so ηₓ=−Ak sin(kx−φ) and its
  // maximum magnitude is Ak, independent of φ. Advancing φ by ωΔt
  // translates every crest by cΔt where c=ω/k, in the +x direction.
  const omega = Math.sqrt((gravity * k + tension * k ** 3 / density) * Math.tanh(k * depth));
  return { ...wave, omega };
});

const tau = 2 * Math.PI;

function index(which) {
  if (!Number.isInteger(which) || which < 0 || which >= waves.length) {
    throw new RangeError("Choose a wave index from 0 to 3");
  }
  return which;
}

function phase(c, s) {
  if (!Number.isFinite(c) || !Number.isFinite(s)) {
    throw new RangeError("Phase components must be finite");
  }
  const norm = Math.hypot(c, s);
  if (!(norm > 0)) throw new RangeError("Phase must be nonzero");
  return [c / norm, s / norm];
}

function checkedState(state) {
  if (!state || typeof state !== "object") throw new TypeError("Expected a launch state");
  const which = index(state.which);
  const [c, s] = phase(state.c, state.s);
  return { which, c, s };
}

export function launch(which, turns = 0) {
  index(which);
  if (!Number.isFinite(turns)) throw new RangeError("Cycle offset must be finite");
  const reduced = ((turns % 1) + 1) % 1;
  const angle = tau * reduced;
  return { which, c: Math.cos(angle), s: Math.sin(angle) };
}

export function advance(state, seconds) {
  const current = checkedState(state);
  if (!Number.isFinite(seconds) || seconds < 0) {
    throw new RangeError("Duration must be finite and nonnegative");
  }
  const angle = (waves[current.which].omega * seconds) % tau;
  if (!Number.isFinite(angle)) throw new RangeError("Phase advance is too large");
  const dc = Math.cos(angle), ds = Math.sin(angle);
  const [c, s] = phase(current.c * dc - current.s * ds, current.s * dc + current.c * ds);
  return { which: current.which, c, s };
}

export function surface(state) {
  const current = checkedState(state);
  const wave = waves[current.which];
  if (wave.length === 0) {
    return (x) => {
      if (!Number.isFinite(x)) throw new RangeError("Position must be finite");
      return { height: 0, slope: 0 };
    };
  }
  const k = tau / wave.length;
  return (x) => {
    if (!Number.isFinite(x)) throw new RangeError("Position must be finite");
    const kx = k * x;
    const cosine = Math.cos(kx) * current.c + Math.sin(kx) * current.s;
    const sine = Math.sin(kx) * current.c - Math.cos(kx) * current.s;
    return { height: wave.amplitude * cosine, slope: -k * wave.amplitude * sine };
  };
}

export function shutter(state, duration, samples) {
  const current = checkedState(state);
  if (!Number.isFinite(duration) || duration < 0) {
    throw new RangeError("Exposure duration must be finite and nonnegative");
  }
  if (!Number.isSafeInteger(samples) || samples < 1) {
    throw new RangeError("Sample count must be a positive safe integer");
  }
  if (duration === 0) return [current];
  const step = duration / samples;
  return Array.from({ length: samples }, (_, i) => advance(current, (i + 0.5) * step));
}
