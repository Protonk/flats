import { ratio, shot } from "./camera.mjs";

// A sightline just outside the flat port. X and Y in mm, slopes per mm deeper.
// The wet path can now hit a tilted painting as well as the two test distances.
export function sight(x, y, px, py, focusDistance) {
  const u = x / shot.focal - px / focusDistance;
  const v = y / shot.focal - py / focusDistance;
  const square = u * u + v * v;
  const window = shot.airGap + shot.glass * ratio(shot.glassIndex, square);
  const wet = ratio(shot.waterIndex, square);
  return { x: px + u * window, y: py + v * window, dx: u * wet, dy: v * wet };
}
