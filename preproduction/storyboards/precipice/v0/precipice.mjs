// A Precipice, looking along the wall from seat A. One drawing.
// Light, distance and shadow are inventions in a 960 by 540 frame.
import { brushes } from "./brushes.mjs";
import { deep, ebb, slack, swell } from "./sea.mjs";
import { glint, points, terraces } from "./steps.mjs";
import { ledges, mouths, overhang } from "./overhang.mjs";
import { colonies, ledge, rim } from "./ledge.mjs";
import { farFans, nearFans } from "./fans.mjs";
import { fork } from "./fork.mjs";

export function precipice(put, omitStem = false) {
  const hand = (name) => brushes(put, name);
  deep(hand("sea"));
  swell(hand("swell"));
  terraces(hand("terraces"));
  overhang(hand("overhang"));
  ledge(hand("ledge"));
  ledges(hand("shelves"));
  colonies(hand("colonies"));
  slack(hand("slack"));
  points(hand("points"));
  farFans(hand("far fans"));
  mouths(hand("mouths"));
  rim(hand("rim"));
  nearFans(hand("near fans"), omitStem);
  ebb(hand("ebb"));
  glint(hand("glint"));
  fork(hand("fork"));
}
