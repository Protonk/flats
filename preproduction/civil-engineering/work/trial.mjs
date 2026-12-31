// Section perpendicular to the optical axis. All lengths in mm.
export const room = {
  left: -1450,
  right: 2600,
  floor: 1350,
  axis: 600,
  ramp: 450,
  width: 300,
  lateral: 0.75,
  forward: 0.25,
};

// Keep the foot of even the nearest trial bank outside the camera reserve.
export const range = {
  x: [1150, 1750],
  depth: [50, 400],
};
export const settings = [
  { x: 1500, depth: 100 },
  { x: 1350, depth: 100 },
  { x: 1290, depth: 100 },
  { x: 1200, depth: 100 },
];
export const wavelengths = [20, 200, 1000];

// A scale comparison on a uniform flat bed. No time or evolving surface.
export function bedRatio(depth, wavelength) {
  if (![depth, wavelength].every((v) => Number.isFinite(v) && v > 0)) {
    throw new RangeError("Use positive finite depth and wavelength in the same units");
  }
  return 1 / Math.cosh(2 * Math.PI * (depth / wavelength));
}
