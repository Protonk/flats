import { tickets } from "../../sets/easel/easel.mjs";
import gardenB from "../../garden/seats/B.svg" with { type: "text" };
import cathedralA from "../../cathedral/seats/A.svg" with { type: "text" };
import precipiceA from "../../precipice/seats/A.svg" with { type: "text" };
import precipiceB from "../../precipice/seats/B.svg" with { type: "text" };
import garden from "../../garden/seats/B.notes.json" with { type: "json" };
import cathedral from "../../cathedral/seats/A.notes.json" with { type: "json" };
import left from "../../precipice/seats/A.notes.json" with { type: "json" };
import right from "../../precipice/seats/B.notes.json" with { type: "json" };
import canopy from "../../garden/work/near.matte" with { type: "text" };
import sand from "../../garden/work/far.matte" with { type: "text" };
import gallery from "../../cathedral/work/near.matte" with { type: "text" };
import vault from "../../cathedral/work/far.matte" with { type: "text" };
import cliff from "../../precipice/work/near.matte" with { type: "text" };
import depth from "../../precipice/work/far.matte" with { type: "text" };

const shoulder = /^lay shoulder .+$/gm;
if (depth.match(shoulder)?.length !== 1) throw new Error("Expected one optional shoulder");
const open = depth.replace(shoulder, "# $&");

export const boards = {
  "garden-B": { title: "Garden B", drawing: gardenB, near: canopy, far: sand, notes: garden },
  "cathedral-A": {
    title: "Cathedral A",
    drawing: cathedralA,
    near: gallery,
    far: vault,
    notes: cathedral,
  },
  "precipice-A": { title: "Precipice A", drawing: precipiceA, near: cliff, far: open, notes: left },
  "precipice-B": {
    title: "Precipice B",
    drawing: precipiceB,
    near: cliff,
    far: depth,
    notes: right,
  },
};

// An editable copy. Keep the reference itself and all calculated poses out of the order.
export function study(board) {
  if (!Object.hasOwn(boards, board)) throw new Error("Choose a drawing");
  const { near, far, notes } = boards[board];
  return { board, ticket: tickets.home, near, far, notes: structuredClone(notes) };
}
