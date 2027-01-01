// A little weight braced against the last inch of rock. The outer
// tines take up the descent of the upper bank across the water.
import { mix } from "./brushes.mjs";

const ember = ["1a1c35", "882238", "ff5525", "ffbe53", "fff6b7"];
const rose = ["17213d", "513255", "c45d72", "ffb684", "fff4c7"];
const pearl = ["0c3347", "294d6a", "989b92", "f4d898", "fcffd6"];

// Turn the light along the upper side of each bend. Leave the very
// ends so fine that a single polyp can set one of them off balance.
function tine({ line }, [shade, bark, hue, rim], size, path) {
  const trace = (offset) =>
    path.map(([x, y, w]) => [x + offset * .23 * w, y + offset * w, w]);
  line(shade, size * 1.5, trace(size * .31), 1.05, 202);
  line(bark, size * 1.15, trace(size * .13), 1.02, 191);
  line(hue, size * .78, trace(-size * .14), 1.12, 184);
  line(rim, size * .28, trace(-size * .42), 1.06, 172);
}

function polyps(p, well, x, y, tilt, r, row) {
  const { touch, line } = p;
  const [shade, bark, hue, rim, light] = well;
  const u = Math.cos(tilt), v = Math.sin(tilt);
  const at = (a, b) => [x + u * a - v * b, y + v * a + u * b];
  for (const [i, c] of [...row].entries()) {
    if (c === " ") continue;
    const w = Number(c) * .12, s = i % 2 === 1 ? 1 : -1;
    const h = r * (.28 + .96 * w), d = r * (.49 * i + .34);
    const [a, b] = at(d - .8 * r, 0),
      [m, n] = at(d, .42 * s * h),
      [j, k] = at(d + .39 * h, s * h);
    line(shade, r * .48, [[a, b, .2], [m, n], [j, k, .5]], .87);
    line(mix(bark, hue, w), r * .31, [[a, b, .2], [m, n], [j, k, .5]]);
    touch(bark, j, k + .11 * r, .49 * h, .36 * h, tilt + .88 * s);
    touch(mix(hue, rim, w * .91), j, k, .41 * h, .32 * h, tilt + .83 * s, 1.19);
    touch(light, j - .06 * h, k - .19 * h, .3 * h, .12 * h, tilt - .28, 1.21);
    if (w > .73) {
      touch(hue, m, n, .24 * h, .15 * h, tilt + .93 * s);
      touch(rim, m - .1 * h, n - .13 * h, .13 * h, .08 * h, tilt - .14);
    }
  }
}

export function fork(p) {
  const { line, touch } = p;
  // Four whips. Closest and longest is the one with a long bare elbow.
  tine(p, rose, 2.6, [[561, 313, .6], [578, 323, 1], [590, 332, .81], [603, 353, .61], [
    609,
    362,
    .52,
  ], [628, 384, .14]]);
  tine(p, pearl, 1.6, [[589, 332, .9], [594, 346, 1], [602, 364, .68], [610, 375, .52], [
    615,
    389,
    .46,
  ], [625, 406, .1]]);
  tine(p, rose, 1.67, [[580, 323, 1], [592, 327, .94], [606, 338, .71], [630, 350, .58], [
    643,
    363,
    .45,
  ], [665, 379, .11]]);
  tine(p, ember, 2.47, [
    [563, 313, 1],
    [578, 321, .98],
    [597, 337, .8],
    [616, 347, .82],
    [635, 365, .65],
    [647, 382, .54],
    [656, 392, .34],
    [675, 399, .12],
  ]);

  // Light catches the underside on the way back.
  line("ffd080", 1.14, [[609, 346, .14], [623, 355, .85], [634, 366], [646, 381, .32], [
    654,
    386,
    .06,
  ]], 1.3);
  line(
    "ffd6a5",
    .99,
    [[642, 362, .16], [651, 370], [657, 375, .6], [664, 377, .17]],
    1.1,
  );
  line(
    "ffdd83",
    1.21,
    [[596, 343, .1], [605, 357], [611, 364, .67], [626, 382, .04]],
    1.02,
  );
  line("abd8bd", 1.12, [[611, 377, .09], [616, 390], [625, 406, .12]], 1.07);

  // The living knot. One crooked spur turns back over the shelf.
  tine(p, ember, 7.5, [
    [527, 342, .36],
    [535, 338, 1.21],
    [539, 331, 1],
    [538, 320, .91],
    [544, 311, .85],
    [554, 310, .73],
    [566, 316, .46],
    [579, 323, .1],
  ]);
  tine(p, rose, 3.2, [[543, 315, .83], [549, 306, 1], [557, 303, .83], [566, 305, .68], [
    577,
    315,
    .56,
  ], [593, 320, .08]]);
  tine(p, ember, 3.62, [
    [534, 338, 1],
    [543, 334, 1.14],
    [546, 324, .94],
    [542, 318, .83],
    [548, 313, .43],
    [560, 312, .13],
  ]);
  tine(p, ember, 2.35, [[538, 327, 1], [532, 322, 1.33], [532, 315, 1], [526, 308, .68], [
    518,
    308,
    .23,
  ]]);
  tine(p, rose, 2.16, [[539, 320, .86], [540, 312, 1], [536, 305, .62], [538, 297, .22]]);
  tine(p, pearl, 1.9, [[548, 309, .25], [545, 303, .94], [547, 298, 1], [553, 294, .54], [
    559,
    296,
    .11,
  ]]);
  tine(p, ember, 2.15, [
    [548, 311, .61],
    [552, 317, 1],
    [563, 323, .89],
    [570, 323, .64],
    [581, 333, .13],
  ]);
  tine(p, rose, 1.89, [
    [540, 338, .94],
    [548, 333, .88],
    [554, 323, .91],
    [560, 322, .46],
    [565, 326, .08],
  ]);
  tine(p, ember, 1.75, [[545, 309, .88], [551, 301, 1], [562, 299, .73], [572, 303, .2]]);
  tine(p, rose, 1.97, [[581, 323, .78], [591, 323, 1], [599, 326, .8], [610, 326, .09]]);
  tine(p, rose, 1.83, [[615, 347, .62], [623, 348, 1], [633, 353, .85], [645, 354, .08]]);
  tine(p, pearl, 1.43, [[634, 365, .62], [637, 377, 1], [646, 388, .74], [
    651,
    400,
    .11,
  ]]);
  tine(p, pearl, 1.27, [[599, 346, .7], [600, 357, .8], [606, 369, .61], [
    609,
    378,
    .13,
  ]]);

  for (
    const [well, x, y, tilt, r, row] of [
      [rose, 520, 307, .27, 2.74, "263 563171"],
      [ember, 537, 299, 1.3, 2.1, "611 536283"],
      [pearl, 546, 298, -.36, 2.6, "74588321713"],
      [ember, 554, 300, .13, 3.2, "55763717652"],
      [ember, 541, 313, -.73, 3.54, "515766772"],
      [rose, 563, 304, .59, 2.45, "32258669313"],
      [ember, 550, 313, .21, 3.74, "6427865736414"],
      [rose, 570, 320, .51, 2.48, "4 5  3643"],
      [rose, 559, 322, .22, 1.93, "54353231"],
      [ember, 539, 330, -1.38, 2.5, "341384"],
      [rose, 591, 324, .24, 2.04, "51 513 251"],
      [pearl, 622, 349, .45, 1.68, "15 266 323"],
      [ember, 612, 346, .57, 1.85, "25133"],
      [rose, 602, 352, 1.09, 1.69, "4  52 1"],
      [pearl, 643, 385, .84, 1.44, "25 561"],
      [pearl, 656, 392, .44, 1.27, " 3 2   4"],
    ]
  ) polyps(p, well, x, y, tilt, r, row);
  for (
    const [x, y, a] of [[533, 341, -.3], [537, 337, -.46], [537, 331, -.8], [
      544,
      334,
      -1.22,
    ], [529, 342, -.11]]
  ) {
    touch("123748", x, y, 5.73, 2.63, a);
    touch("6cac91", x, y - .82, 4.66, 1.79, a - .2);
    touch("f8dc82", x, y - 1.26, 2.03, .83, a);
  }
}
