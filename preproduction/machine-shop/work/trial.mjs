// One batch of PURE stock, in millimetres. These are workshop specimens.
// Full widths on the broad face. A 45° bevel takes equal legs on each rim.
export const stock = {
  thickness: 2,
  bevel: 0.15,
  discDiameter: 48,
  bedLength: 160,
  bedWidth: 80,
  corner: 8,
  lipLength: 120,
  firstWidth: 12,
  lipWidth: 24,
};

// Trial policy only. Scale clearance with the job when changing units or size.
export const limits = { radiusPerThickness: 0.5, clearance: 0.5 };

// Bed centered on the origin. Lip centered above it. Positive tilt lowers +X.
export const rise = 3;
export const tilts = [0, 0.45, 0.50, 1];
