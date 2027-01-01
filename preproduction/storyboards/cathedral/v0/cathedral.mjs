// The Cathedral, seat A. Propose all the movements in drawing units.
// The light in the three openings is paint, with no optical calculation.
import { brushes } from "./brushes.mjs";
import { blue, channel, depth, spire, water } from "./water.mjs";
import { ribs, seams, vault } from "./vault.mjs";
import { bank, lace } from "./bank.mjs";
import { gallery, pier, shell } from "./gallery.mjs";
import { lamps } from "./lamps.mjs";

export function cathedral(put, covered = false) {
  const hand = (name) => brushes(put, name);
  water(hand("water"));
  spire(hand("spire"));
  vault(hand("vault"));
  bank(hand("bank"));
  pier(hand("pier"));
  gallery(hand("gallery"));
  ribs(hand("ribs"), covered);
  depth(hand("depth"));
  channel(hand("channel"));
  lace(hand("lace"));
  blue(hand("blue"));
  shell(hand("shell"), covered);
  seams(hand("seams"));
  lamps(hand("lamps"));
}
