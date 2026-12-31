import { tickets } from "../../sets/easel/easel.mjs";
import { study } from "./studies.mjs";
import { dab } from "./notes.mjs";

// The return from Sets carries both faces unchanged.
export function longer() {
  return { ...study("garden-B"), ticket: tickets.recut };
}

// First try the entire rough pencil line, as it stands.
export function rubbed() {
  const order = longer();
  return dab(order, order.notes[2], "near", "ink", "cut");
}

// A painter's alternative to the rubbing on the same long blank.
export function tooth() {
  const order = longer();
  order.near += `
# Re-cut the painted silhouette alone. Leave the lower edge scalloped.
lasso spur polygon -1 -3.7 4 -3.1 7.6 -2 9.8 -1.6 11.3 -.9 12.7 -1.7 11 -2.5 9.9 -2.5 8.7 -3.3 6.9 -3.1 3 -4.2 .5 -4.1
lay spur body cut at 0 0
lay pad pool cut at 9.5 -2 turn 17
lay pip melon soft at 8.6 -1.75 row 5 .63 .19
lay seed sun cut at 8.56 -1.68 row 5 .63 .19
`;
  return order;
}

// Ink's note concerned just the hot rim below the organ pipes.
// Paint Luna left the pupil and the second hot ring alone.
export function quieter() {
  const order = study("cathedral-A");
  const rim = "lay ring hot cut at -11 35";
  if (order.far.split(rim).length !== 2) throw new Error("Find the upper ring again");
  order.far = order.far.replace(
    rim,
    "fill ringsoft wash flare iris 50 0\nlay ring ringsoft cut at -11 35",
  );
  return order;
}
