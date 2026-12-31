import { cuts, hang, probe } from "./work/study.mjs";

const page = "#faf5e8", rule = "#b9c7c2", green = "#007568", ink = "#0e343c", clay = "#b94926";
const n = (x) => Number(x.toFixed(3));
const label = (x, y, text, size = 16, color = ink, font = "monospace") =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-family="${font}">${text}</text>`;
const line = (a, b, color, weight = 1) =>
  `<line x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(b[0])}" y2="${n(b[1])}" stroke="${color}" stroke-width="${weight}"/>`;
const dot = ([x, y], color) => `<circle cx="${n(x)}" cy="${n(y)}" r="6" fill="${color}"/>`;

function plan(stage) {
  const { report, near, far, p, c, s } = stage;
  const { shop } = report;
  const { LIP, BED } = shop.delivery.parts;
  const cx = shop.placement.centerXmm;
  const u = cx - s * LIP.t / 2;
  return `
  ${label(36, 107, "01   The two paint windows", 22, ink, "Georgia, serif")}
  ${label(36, 141, "Plan  /  120 × 24 on the hinge", 15)}
  <g transform="translate(291 308) scale(3.18)">
    <rect x="${-BED.x / 2}" y="${-BED.y / 2}" width="${BED.x}" height="${BED.y}" rx="${BED.r}" fill="#e0e8d6" stroke="${green}" stroke-width=".45"/>
    <ellipse cx="${n(cx)}" cy="0" rx="${n(c * LIP.x / 2)}" ry="${LIP.y / 2}" fill="#bedcd2" stroke="${ink}" stroke-width=".5"/>
    <rect x="${-far.width / 2}" y="${-far.height / 2}" width="${far.width}" height="${far.height}" fill="#f2c783" stroke="${clay}" stroke-width=".45"/>
    <rect x="${n(u - near.width / 2 * c)}" y="${-near.height / 2}" width="${n(c * near.width)}" height="${near.height}" fill="${ink}"/>
    <path d="M-80 0H80" stroke="${page}" stroke-width=".45" stroke-dasharray="1.5 1.5"/>
    <circle cx="${p}" cy="0" r="1.5" fill="${clay}"/>
  </g>
  ${label(56, 218, "BED   160 × 80")}
  ${label(57, 341, "LIP", 14)}
  ${label(386, 390, "Knee", 15, clay)}
  ${line([432, 386], [291 + 3.18 * p, 315], clay)}
  ${label(36, 480, "BED   40 × 24    Top", 16, clay)}
  ${label(36, 509, "LIP   36 × 18    Underside")}
  ${label(36, 553, "The knee holds at X 59.85. The centre moves.", 15)}`;
}

function section(stage, y, text, caption) {
  const bed = stage.far.origin[2];
  const plot = (x, z) => [912 + x * 94, y - (z - bed) * 94];
  const height = (x) => stage.q - (x - stage.p) * stage.s / stage.c;
  const rows = [
    label(607, y - 153, text, 21, ink, "Georgia, serif"),
    label(607, y + 37, caption, 15),
    line(plot(-3.2, bed), plot(1.8, bed), "#d7bd8a", 7),
    line(plot(-3.2, height(-3.2)), plot(1.8, height(1.8)), green, 2),
  ];
  // Ink sampled directly down the centre section of the same matte.
  let start;
  for (let i = -320; i <= 180; i++) {
    const u = stage.k + (i / 100 - stage.p) / stage.c;
    if (i < 180 && !stage.near.sample(u, 0).transmit[1]) {
      start ??= i / 100;
    } else if (start !== undefined) {
      rows.push(line(plot(start, height(start)), plot(i / 100, height(i / 100)), ink, 10));
      start = undefined;
    }
  }
  for (const [film, color] of [[-2.62, clay], [0, green]]) {
    const { centre: read } = probe(stage, film, 0, 1);
    const foot = plot(read.bed[0], bed);
    const cross = plot(stage.p + (read.cap.x - stage.k) * stage.c, read.cap.z);
    const top = [cross[0] + (cross[0] - foot[0]) * .3, cross[1] - (foot[1] - cross[1]) * .3];
    rows.push(line(top, cross, color, 3), dot(foot, color));
    if (read.through) rows.push(line(cross, foot, color, 3));
    else rows.push(dot(cross, ink));
  }
  return rows.join("\n");
}

const plate = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 620" role="img">
  <title>Garden · Two views of the sand at a single setting</title>
  <rect width="1120" height="620" fill="${page}"/>
  ${label(36, 46, "Where the two rays go", 30, ink, "Georgia, serif")}
  ${label(744, 44, "GARDEN   /   WORKSHOP 01    ·    mm", 16, green)}
  ${line([36, 66], [1084, 66], rule)}
  ${line([568, 85], [568, 564], rule)}
  ${plan(hang(cuts.shelf)).trim()}
  ${section(hang(cuts.shelf), 261, "02   Original shelf  /  L120", "The apricot eye is clear. The chalk is covered.")}
  ${section(hang(cuts.returned), 516, "03   Replacement  /  L124", "The chalk comes through. We lose the eye.")}
  ${line([36, 579], [1084, 579], rule)}
  ${label(36, 604, "Centre sections at right  ·  enlarged equally on both axes  ·  only the painted faces and chief rays shown", 14)}
</svg>\n`;
const file = new URL("plates/lines.svg", import.meta.url);
if (Deno.args.length === 0) Deno.writeTextFileSync(file, plate);
else if (Deno.args.length !== 1 || Deno.args[0] !== "--check" || Deno.readTextFileSync(file) !== plate) {
  throw new Error("Check the Garden sections");
}
