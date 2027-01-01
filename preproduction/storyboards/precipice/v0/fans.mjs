import { mix } from "./brushes.mjs";

// Shadow, bark, rib, open polyp, point of light. A few of the same
// pale mouths on the two shelves make it easy to lose their stems.
const lilac = ["153448", "495174", "956da6", "d3aad5", "e6e9bb"];
const copper = ["112f3b", "55375d", "b65044", "ed9463", "ffe6ab"];
const flax = ["163a46", "664a76", "b999b2", "fee9bd", "fff3bb"];
const mint = ["0a2636", "15495b", "3a888a", "88ceb4", "f3e5ae"];

const to = ([x, y], [u, v], t) => [x + (u - x) * t, y + (v - y) * t];

function fan({ line, touch }, colours, size, root, ribs) {
  const [shadow, bark, face, flower, light] = colours;
  // A low ridge of paint behind each hair. Pull out at the end.
  function vein(a, b, c, width, hue) {
    const path = [[...a, .85], [...b, 1], [...c, .32]];
    line(bark, size * width * 1.7, path, .93, 26);
    line(hue, size * width, path, 1.05, 21);
  }
  function bud([x, y], r, tilt, hue) {
    r *= size;
    touch(bark, x, y + .23 * r, r * 1.18, r * .91, tilt);
    touch(hue, x - .12 * r, y - .14 * r, r, r * .76, tilt, 1.22);
    touch(light, x + .23 * r, y - .38 * r, r * .52, r * .27, tilt - .42, 1.16);
  }
  // A branch tips towards its neighbour. Let a smaller fork grow out
  // from the bend. Some forks meet, some leave a nick in the edge.
  function join(left, right, j, digit) {
    const a = left[j - 1], b = left[j], c = right[j - 1], d = right[j];
    const t = digit / 10;
    const start = to(a, b, .18 + .43 * t), end = to(c, d, .96 - .35 * t);
    const elbow = to(to(start, end, t * .4 + .21), to(a, c, .68), .32);
    const fork = to(to(b, d, .24 + .45 * t), elbow, .16);
    const tip = to(b, d, .46 + .15 * t);
    const hue = mix(face, flower, t * .76);
    if (digit > 1) vein(start, elbow, end, .58 + t * .36, hue);
    vein(to(a, b, .68), fork, tip, .53, hue);
    if (digit > 3) {
      vein(elbow, to(end, fork, .76), tip, .51, face);
      bud(to(elbow, fork, .87), .83, -t, face);
    }
    if (j === left.length - 1) {
      const high = to(elbow, tip, 1.42 + .32 * t);
      const low = to(high, d, .63);
      vein(fork, to(b, high, .63), high, .78, flower);
      vein(tip, to(d, high, .58), low, .61, hue);
      if (digit === 3) tuft(tip, high, digit, .97);
      bud(high, 1.16, .4 - t, flower);
      bud(low, .85, .7, flower);
    }
  }
  // Three short fingers diverge just inside the edge. A few of the
  // pale ends on the far ledge still show above the nearer spray.
  function tuft(a, b, n, r) {
    const axis = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const open = to(a, b, .78);
    for (const k of [-1, 0, 1]) {
      const t = axis + k * .96 + .095 * (n - 4);
      const s = r * size *
        (k === 0 ? 4.27 : k === 1 ? 2 + n * .27 : 4.52 - n * .22);
      const c = Math.cos(t) * s, d = Math.sin(t) * s;
      const [x, y] = open;
      const fork = [x + .59 * c - .21 * d, y + .59 * d + .21 * c],
        tip = [x + c, y + d];
      vein(open, fork, tip, .69 * r, mix(face, flower, .52));
      bud(tip, (k === 1 ? .94 : .76) * r, t, k === 1 ? flower : light);
    }
  }
  // Each row gives the gaps to keep along one arm and the path out
  // from the shared root. A zero leaves the opening entirely clear.
  let previous;
  for (const [gaps, ...arm] of ribs) {
    const path = [root, ...arm].map((
      [x, y],
      j,
    ) => [x, y, 1.15 - .91 * j / arm.length]);
    line(shadow, 3.53 * size, path, .9, 96);
    line(bark, 2.66 * size, path, 1.14, 77);
    line(face, 1.38 * size, path, .95, 66);
    for (let j = 1; j < arm.length; j++) {
      const n = Number(gaps[j - 1]);
      if (previous && n) join(previous, arm, j, n);
      if (n > 5) bud(arm[j - 1], .94, n * .23, face);
    }
    const a = arm.at(-2),
      b = arm.at(-1),
      tilt = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const tip = to(a, b, 1.29);
    const shine = mix(flower, light, .31);
    line(
      shine,
      .76 * size,
      [[...a, .13], [...b, .94], [...tip, .56]],
      1.05,
      22,
    );
    if (Number(gaps.at(-1)) >= 6) tuft(a, tip, Number(gaps.at(-1)), 1.19);
    bud(tip, 1.34, tilt, flower);
    bud(to(a, b, .83), .89, tilt + .6, face);
    previous = arm;
  }
}

export function farFans(p) {
  // The middle crown comes forward through its neighbours.
  const { line, touch } = p;
  line("123145", 5.4, [[352, 279, .14], [366, 274], [376, 274], [
    392,
    269,
    .22,
  ]], .75);
  line("113649", 6.5, [[386, 273, .08], [403, 268], [418, 268], [
    442,
    261,
    .24,
  ]], .84);
  fan(p, mint, .73, [371, 274], [
    ["064", [366, 272], [359, 270], [355, 265], [349, 263]],
    ["682", [367, 268], [361, 265], [361, 260], [355, 257]],
    ["075", [369, 267], [364, 262], [366, 257], [364, 252]],
    ["348", [371, 266], [373, 262], [369, 255], [371, 247]],
    ["504", [372, 268], [377, 260], [377, 255], [383, 250]],
    ["276", [376, 269], [382, 267], [385, 263], [391, 260]],
  ]);
  fan(p, copper, .61, [431, 263], [
    ["037", [428, 259], [424, 255], [422, 247], [416, 244]],
    ["483", [431, 258], [428, 252], [430, 245], [426, 240]],
    ["157", [432, 256], [436, 252], [434, 243], [439, 237]],
    ["620", [434, 259], [440, 253], [442, 247], [447, 241]],
    ["275", [438, 259], [442, 256], [451, 252], [454, 249]],
  ]);
  fan(p, lilac, .83, [403, 270], [
    ["045", [393, 266], [387, 261], [380, 259], [374, 254]],
    ["570", [397, 263], [390, 259], [388, 253], [368, 243]],
    ["824", [397, 260], [394, 254], [395, 242], [387, 222]],
    ["385", [401, 262], [403, 251], [408, 243], [407, 221]],
    ["058", [402, 260], [408, 251], [421, 235], [424, 224]],
    ["716", [407, 261], [416, 256], [426, 241], [438, 230]],
    ["023", [408, 264], [419, 263], [441, 253], [446, 244]],
  ]);
  for (
    const [x, y, r] of [
      [363, 275, 2],
      [369, 274, 3.1],
      [374, 273, 1.7],
      [394, 270, 1.4],
      [399, 269, 3.4],
      [403, 268, 2.9],
      [412, 267, 1.3],
      [431, 263, 2.5],
      [435, 262, 1.6],
    ]
  ) {
    touch("163e4b", x, y, r * 1.51, r, -.25);
    touch("517c80", x - .37, y - .63, r, r * .68, -.42);
    touch("b2c7a8", x + .42, y - r * .56, .65 * r, .16 * r, -.18);
  }
}

export function nearFans(p, omitStem = false) {
  // The fan folded back towards us, with a triangular space low on
  // the right. Stop short of the dark ledge hanging over it.
  const { line, lay, touch } = p;
  lay(
    "081b28",
    [[308, 343, 1], [319, 341, 5], [332, 337, 12], [352, 336, 3], [
      362,
      332,
      .3,
    ]],
    .88,
    87,
  );
  lay(
    "103446",
    [[329, 338, 10], [334, 329, 9], [330, 321, 5], [334, 309, 1]],
    1.12,
    69,
  );
  fan(p, copper, 1.15, [332, 332], [
    ["6734", [319, 322], [310, 317], [295, 318], [287, 312], [270, 310]],
    ["0567", [321, 319], [305, 312], [299, 305], [286, 305], [277, 297]],
    ["7308", [321, 316], [310, 311], [305, 295], [291, 289], [289, 279]],
    ["2085", [328, 316], [319, 304], [318, 294], [302, 286], [295, 273]],
    ["0452", [329, 314], [322, 298], [319, 281], [310, 273], [304, 260]],
    ["6578", [331, 315], [328, 297], [323, 276], [324, 264], [314, 255]],
    ["1806", [331, 316], [334, 298], [333, 283], [334, 266], [339, 250]],
    ["3728", [336, 315], [342, 297], [338, 289], [344, 266], [349, 251]],
    ["0265", [340, 318], [349, 303], [348, 293], [355, 283], [361, 267]],
    ["5804", [340, 321], [347, 306], [354, 300], [359, 287], [372, 281]],
    ["0723", [344, 324], [351, 315], [365, 311], [374, 308], [383, 300]],
  ]);
  // Little curls growing back into some of the taller windows.
  for (
    const [x, y, u, v, a, b] of [
      [297, 293, 302, 293, 304, 288],
      [321, 300, 327, 291, 326, 286],
      [331, 277, 334, 271, 339, 267],
      [334, 284, 338, 279, 340, 275],
      [287, 305, 280, 309, 276, 306],
      [344, 272, 347, 277, 352, 273],
      [304, 311, 309, 308, 308, 304],
      [353, 313, 360, 306, 364, 307],
    ]
  ) {
    const curl = [[x, y, 1.21], [u, v, .83], [a, b, .44]];
    line("423853", 1.15, curl, 1, 27);
    line("ce6449", .68, curl, .91, 21);
    touch("df7648", a, b, 1.22, .84, -.74);
    touch("ffcb86", a - .24, b - .49, .74, .37, -.38);
    touch("d19677", u + .67, v - .4, .86, .48, .89);
  }
  // This single pale rib crosses the water. Lift it, and the spray
  // above it can be read as another part of the distant pink colony.
  if (!omitStem) {
    lay(
      "eab17f",
      [
        [339, 318, .4],
        [348, 304, 2.8],
        [357, 294, 1.7],
        [376, 281, 2.1],
        [381, 271, 1.3],
        [388, 264, 2.2],
        [391, 260, .72],
      ],
      1.32,
      89,
    );
  }
  fan(p, flax, .94, [388, 263], [
    ["0468", [381, 259], [377, 253], [366, 250], [362, 244], [353, 239]],
    ["3508", [382, 258], [381, 251], [374, 244], [374, 240], [363, 232]],
    ["1786", [386, 254], [381, 246], [383, 240], [378, 232], [382, 224]],
    ["0623", [391, 253], [390, 246], [397, 238], [394, 232], [398, 223]],
    ["7465", [395, 257], [401, 249], [399, 243], [409, 229], [417, 226]],
    ["0278", [395, 257], [405, 254], [414, 241], [424, 240], [433, 230]],
    ["0856", [399, 262], [411, 254], [425, 248], [433, 238], [447, 234]],
    ["7562", [402, 262], [410, 261], [426, 253], [438, 254], [445, 248]],
  ]);
  for (
    const [x, y, r] of [
      [316, 339, 2.8],
      [321, 337, 3.7],
      [327, 335, 2.2],
      [331, 332, 1.9],
      [333, 338, 4.7],
      [339, 334, 3.1],
      [341, 335, 2.8],
      [346, 338, 2.2],
    ]
  ) {
    touch("0c2437", x, y, r * 1.55, r * 1.22, -.32);
    touch("324862", x + .4, y - .65, r * 1.22, r, .47);
    touch("9b7270", x - .35, y - .63 * r, r * .89, r * .46, -.35);
    touch("f7c270", x - .41, y - .74 * r, r * .31, r * .2, -.44);
  }
}
