import { mix } from "./brushes.mjs";

// The same little mouths grow down from the gallery and sideways from
// the far pier. Bring the warmest light to the near folds of the lip.
const poppy = ["421038", "b61731", "fe4829", "ffad34", "fff1ae"];
const claret = ["250e33", "891634", "e82629", "ff7a27", "ffbf63"];
const coral = ["301536", "99203c", "f64032", "ff9037", "ffd58a"];
const green = ["102342", "025052", "0abb7a", "31f798", "cbffe1"];

// The digits give the reach of the curled fingers round one crown.
// The fold on the near side partly hides the base of each finger.
function crown({ line, touch }, colours, x, y, r, tilt, fingers) {
  const [dark, root, face, lip, spark] = colours;
  const c = Math.cos(tilt), s = Math.sin(tilt);
  const at = (
    u,
    v,
    w = 1,
  ) => [x + r * (c * u - s * v), y + r * (s * u + c * v), w];
  function pull(hue, width, ...path) {
    line(hue, width * r, path.map((p) => at(...p)), 1.4, 27);
  }
  function tip(hue, u, v, a, b, angle) {
    const [i, j] = at(u, v);
    touch(hue, i, j, a * r, b * r, tilt + angle, 1.3);
  }
  pull(dark, 1.54, [0, -2, .22], [-.04, -1, .63], [.05, -.3, 1.3], [
    -.09,
    .36,
    .37,
  ]);
  pull(root, 1.16, [0, -1.44, .26], [-.05, -.73, .67], [-.17, -.26, 1.32], [
    .09,
    .4,
    .38,
  ]);
  pull(face, .47, [-.1, -1.23, .31], [.26, -.78, .76], [.65, -.44, 1.3], [
    .92,
    .03,
    .13,
  ]);
  pull(lip, .22, [.02, -1.08, .2], [.37, -.72], [.55, -.57, .21]);
  tip(face, -.07, -.24, 1.06, .75, -.15);
  tip(dark, .02, .14, .58, .29, -.18);
  pull(root, .35, [-.74, .21, .4], [-.32, -.16], [.54, -.28, .8], [
    .79,
    -.07,
    .31,
  ]);
  for (let i = 0; i < fingers.length; i++) {
    const u = 2 * i / (fingers.length - 1) - 1, v = Number(fingers[i]) * .145;
    const a = 1.26 * u + .17 * v, b = v - .4 * u * u;
    const bend = .25 * (i % 2 ? 1 : -1);
    pull(face, .39, [u * .55, -.12, .83], [u * .93, b * .54, 1.1], [
      a + bend,
      b,
      .57,
    ], [a, b + .16, .14]);
    pull(lip, .20, [u * .5, .02, .24], [u * .95, b * .49, .99], [
      a + bend,
      b,
      .34,
    ]);
    tip(mix(face, lip, v), a + bend, b, .22, .16, bend * 3);
    if (v > .64) tip(spark, a + bend + .04, b + .05, .2, .13, bend * 4);
  }
  pull(
    face,
    .42,
    [-1.05, -.14, .22],
    [-.72, .23],
    [-.26, .46],
    [.43, .34, .87],
    [1, -.28, .24],
  );
  pull(lip, .24, [-.62, .18, .14], [-.18, .41], [.41, .25, 1.1], [
    .93,
    -.16,
    .3,
  ]);
  tip(spark, .27, .31, .47, .16, -.32);
  tip(spark, -.36, .21, .23, .127, .3);
}

// Fine side shoots, each ending in a pair of unequal buds.
function shoots({ line, touch }, colours, paths) {
  const [shadow, root, face, lip] = colours;
  for (const [x, y, u, v, a, b, w] of paths) {
    const angle = Math.atan2(b - v, a - u),
      l = Math.cos(angle),
      m = Math.sin(angle);
    const branch = [[x, y, 1], [u, v, .54], [a, b, .33]];
    line(shadow, w * .95, branch, 1, 36);
    line(root, w * .91, branch, .88, 31);
    line(face, w * .6, [[u, v, .22], [a, b, .78]], .97, 21);
    touch(root, a, b, 1.48 * w, w, angle);
    touch(face, a + .26 * w * l, b + .26 * w * m, 1.1 * w, .8 * w, angle, 1.2);
    touch(lip, a + .8 * w * l, b + .8 * w * m, .64 * w, .33 * w, angle, 1.2);
    touch(
      root,
      u + 1.35 * l - m,
      v + 1.35 * m + l,
      1.87 * w,
      .62 * w,
      angle + .63,
    );
    touch(face, u + 1.75 * l - m, v + 1.75 * m + l, w, .38 * w, angle + .63);
  }
}

function gallery(p) {
  const { line, touch } = p;
  // Short branching roots hold in the lip. Leave blue slits in the
  // hanging cords and let one stray well to the right of its neighbours.
  const cords = [
    [[419, 263], [418, 273], [416, 288], [418, 301], [417, 310]],
    [[425, 262], [423, 272], [421, 286], [424, 297], [423, 307]],
    [[429, 257], [429, 268], [431, 281], [428, 297], [430, 311]],
    [[434, 258], [432, 270], [436, 284], [435, 294], [436, 303]],
    [[438, 256], [440, 266], [440, 278], [439, 291], [443, 304]],
    [[446, 252], [444, 267], [447, 277], [445, 289], [450, 298]],
  ];
  for (const [i, path] of cords.entries()) {
    const [x, y] = path[0], [u, v] = path[3];
    const width = [2.1, 1.25, 2.7, 1.66, 2.05, 1.05][i];
    line("100d2b", width * 1.31, path, 1, 79);
    line(i % 2 ? "3a204f" : "541434", width * .74, path, 1, 65);
    line("e02a30", width * .46, path.slice(2), .82, 39);
    line(
      "37749c",
      .63,
      [[x + .5, y, .2], path[1], [path[2][0] + .5, path[2][1], .36]],
      .89,
      38,
    );
    touch("8d2033", u, v, 3.6, 1.14, 1.29);
    touch("fe4829", u + .49, v + .62, 1.9, .64, 1.43);
    for (
      const [du, dv, k] of [[-3, 2, .8], [.4, -3, 1.15], [2, 1, .5], [
        -1,
        4,
        .67,
      ]]
    ) {
      const a = x + du, b = y + dv;
      line("110d2d", 2 * k, [[a, b, .12], [x, y + 5], [x, y + 9, .23]], 1, 35);
      touch("422050", a, b, 2.3 * k, 1.22 * k, 1.12 + du * .24);
      touch(i === 4 ? "ae2239" : "703156", a + .31, b + 1.2, k, .54 * k, -.23);
      touch("3d698f", a - .54, b + .3, .59 * k, .33 * k, -.42);
    }
  }
  shoots(p, claret, [
    [422, 274, 415, 278, 412, 279, 1.1],
    [416, 283, 417, 293, 412, 298, 1.17],
    [423, 274, 420, 277, 420, 281, .87],
    [424, 297, 427, 292, 425, 287, 1.3],
    [429, 270, 433, 275, 434, 279, .79],
    [430, 285, 432, 294, 431, 299, 1.25],
    [434, 294, 437, 287, 439, 285, .73],
    [441, 279, 444, 285, 442, 291, 1.21],
    [446, 272, 450, 274, 453, 280, .88],
    [446, 290, 449, 289, 453, 293, 1.29],
    [447, 294, 452, 291, 457, 290, .74],
    [416, 291, 413, 295, 414, 302, .94],
    [421, 292, 419, 297, 421, 301, .78],
    [442, 301, 447, 304, 449, 309, .62],
    [430, 297, 425, 302, 423, 307, 1.18],
    [435, 300, 432, 307, 433, 312, .89],
  ]);
  crown(p, claret, 412, 301, 2.45, .53, "4526");
  crown(p, claret, 452, 293, 2.4, -.75, "6438");
  crown(p, claret, 425, 293, 1.96, -.13, "4284");
  crown(p, coral, 444, 292, 2.11, .24, "4835");
  crown(p, coral, 449, 299, 3.63, -.78, "548624");
  crown(p, claret, 422, 307, 3.6, -.16, "73592");
  crown(p, poppy, 417, 311, 4.3, .46, "4865972");
  crown(p, coral, 435, 304, 4.73, -.02, "7136545");
  crown(p, poppy, 443, 303, 3.88, -.55, "436842");
  crown(p, poppy, 429, 312, 4.65, .24, "65947382");

  // One thin green drop hangs clear of the reds.
  const long = [[405, 249, .21], [404, 269], [405, 287, .42], [403, 305, .6], [
    405,
    316,
  ]];
  line("102140", 1.43, long, 1, 95);
  line("1aaf91", .67, long, .74, 75);
  shoots(p, green, [[404, 303, 401, 305, 400, 309, .84], [
    404,
    311,
    407,
    309,
    408,
    306,
    .58,
  ]]);
  crown(p, green, 405, 317, 2.69, .12, "29563");
}

function pier(p) {
  const { line, touch } = p;
  // A partly buried stem. Turn the mouths out to the water and
  // leave a rest halfway down, before the fullest of the six.
  const seam = [[725, 229, .18], [727, 245], [724, 261, .54], [728, 278], [
    725,
    306,
    .28,
  ]];
  line("110d30", 1.68, seam, 1.15);
  line("4b183c", 1.2, seam, .89);
  line("7c2039", .92, seam, .94);
  const buds = [
    [730, 247, 3.94, -1.71, "43638"],
    [732, 257, 3.04, -.96, "4628"],
    [729, 264, 2.55, -1.37, "7358"],
    [732, 278, 4.23, -1.42, "748625"],
    [730, 291, 3.47, -.79, "72458"],
    [732, 303, 3.79, -1.12, "86247"],
  ];
  for (const [x, y, r] of buds) {
    const stem = [[722, y - 8, .26], [724, y - 3], [x, y, .78]];
    line("140b26", r * 1.4, stem, 1, 39);
    line("67213f", r * .86, stem, 1, 37);
    line("9f1738", r * .38, stem, 1.12, 32);
    for (const [u, v] of [[-3, -2], [-1, 2], [-2, 1], [1, 3]]) {
      touch("1c1132", 724 + u, y + v, 2.17, 1.67, .94);
      touch("691640", 724 + u, y + v, 1.77, 1.02, .77);
      touch(
        u === -2 ? "874062" : "ac2137",
        724 + u + .47,
        y + v,
        1.26,
        .47,
        -.26,
      );
    }
  }
  shoots(p, claret, [
    [726, 244, 724, 237, 725, 234, .84],
    [725, 244, 729, 243, 730, 239, 1],
    [724, 245, 721, 249, 719, 250, 1.18],
    [729, 254, 733, 251, 735, 252, .81],
    [726, 260, 722, 258, 720, 255, .82],
    [725, 265, 728, 269, 731, 269, .9],
    [728, 276, 730, 273, 734, 272, .87],
    [728, 280, 731, 284, 736, 284, 1.21],
    [726, 285, 723, 281, 720, 281, 1.05],
    [725, 286, 721, 288, 720, 293, .68],
    [726, 291, 727, 294, 733, 297, .98],
    [725, 298, 722, 299, 723, 303, .88],
    [726, 302, 727, 308, 726, 312, .96],
  ]);
  for (const [i, bud] of buds.entries()) {
    crown(p, [coral, claret, coral, poppy, claret, coral][i], ...bud);
  }
}

export function lamps(p) {
  gallery(p);
  pier(p);
}
