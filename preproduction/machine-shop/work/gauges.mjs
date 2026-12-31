// Analytical gauges for the small, centered trial in trial.mjs.
function positive(name, value) {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError(name + " must be finite and positive");
}

export function blanks(stock, limits) {
  const { thickness, bevel, discDiameter, bedLength, bedWidth, corner, lipLength, firstWidth, lipWidth } =
    stock;
  const dimensions = {
    thickness,
    bevel,
    discDiameter,
    bedLength,
    bedWidth,
    corner,
    lipLength,
    firstWidth,
    lipWidth,
  };
  for (const [name, value] of Object.entries(dimensions)) positive(name, value);
  positive("Bend limit", limits.radiusPerThickness);
  if (2 * bevel >= thickness) throw new RangeError("The bevels consume the entire side");
  if (2 * corner > Math.min(bedLength, bedWidth)) throw new RangeError("Corners do not fit the bed");
  if (Math.max(firstWidth, lipWidth) > lipLength) throw new RangeError("The long axis must run along X");

  function read(radius) {
    const minimum = thickness * limits.radiusPerThickness;
    // An inward offset reaching the local radius can pinch off the flat face.
    const reason = radius <= bevel ? "bevel" : radius < minimum ? "bend" : "pass";
    return { radius, minimum, reason };
  }
  // b²/a, using full widths rather than semiaxes.
  const tip = (width) => read(width / lipLength * width / 2);
  return {
    disc: read(discDiameter / 2),
    bed: read(corner),
    first: tip(firstWidth),
    lip: tip(lipWidth),
  };
}

export function measure(stock, limits, rise, degrees) {
  const { thickness, bevel, bedLength, bedWidth, corner, lipLength, lipWidth } = stock;
  const { bed, lip } = blanks(stock, limits);
  if (bed.reason !== "pass" || lip.reason !== "pass") {
    throw new RangeError("Inspect the bed and lip blanks before setting them up");
  }
  positive("Water gap", limits.clearance);
  positive("Center height", rise);
  if (!Number.isFinite(degrees) || degrees < 0 || degrees > 45) {
    throw new RangeError("The tilt gauge covers 0 through 45 degrees");
  }
  const a = lipLength / 2, h = thickness / 2;
  // This conservative footprint stays on the planar top, clear of the bed's
  // rounded corners and both bevels. Refuse other setups rather than extrapolate.
  if (a + h > bedLength / 2 - corner || lipWidth / 2 > bedWidth / 2 - bevel) {
    throw new RangeError("The lip may extend beyond the flat part of the bed");
  }
  const angle = degrees * Math.PI / 180;
  const s = Math.sin(angle), c = Math.cos(angle);
  // Lower right bevel meets the underside at (a - bevel, 0, -h) in lip coordinates.
  const x = (a - bevel) * c - h * s;
  const gapAt = (height) => (height - h) - (a - bevel) * s - h * c;
  const gap = gapAt(rise);
  const state = gap < 0 ? "overlap" : gap === 0 ? "touch" : gap < limits.clearance ? "short" : "pass";
  const lift = Math.max(0, limits.clearance - gap);
  // A decimal lift of three microns can subtract as 3.00000000000011.
  // Try the lower whole micron at its actual new height before rounding up.
  let microns = Math.floor(lift * 1000);
  if (gapAt(rise + microns / 1000) < limits.clearance) microns++;
  return { degrees, rise, x, gap, state, lift, suggestedLift: microns / 1000 };
}

// Eight vertices of the central section through either beveled blank, in X, Z.
export function section(length, stock, rise, degrees) {
  const a = length / 2, h = stock.thickness / 2, w = stock.bevel;
  const angle = degrees * Math.PI / 180;
  const s = Math.sin(angle), c = Math.cos(angle);
  return [
    [-a, h - w],
    [-a + w, h],
    [a - w, h],
    [a, h - w],
    [a, -h + w],
    [a - w, -h],
    [-a + w, -h],
    [-a, -h + w],
  ].map(([x, z]) => [x * c + z * s, rise - x * s + z * c]);
}
