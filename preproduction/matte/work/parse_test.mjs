import { parse } from "./parse.mjs";

function assert(condition, message = "assertion failed") {
  if (!condition) throw new Error(message);
}

function equal(actual, expected, message = "values differ") {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(
      `${message}\nexpected ${JSON.stringify(expected)}\nactual   ${JSON.stringify(actual)}`,
    );
  }
}

function rejects(source, fragment) {
  let error;
  try {
    parse(source);
  } catch (caught) {
    error = caught;
  }
  assert(error instanceof Error, "expected parser to reject source");
  assert(
    error.message.includes(fragment),
    `expected ${JSON.stringify(error.message)} to include ${fragment}`,
  );
}

const prefix = `matte 1
face iris front
window 120 80
pigment ink reflect .2 0.3 0.4 transmit .1 .2 .3
pigment pale reflect 0.1 0.1 0.1 transmit .8 .8 .8
lasso dot disc 3
lasso tile box 20 10 0
lasso shape polygon 0 0 10 0 10 10 0 10
fill solid solid ink
fill stripe bands ink pale 4 .25 45
fill fade wash ink pale 12 -30
edge cut sharp
edge line rim 0.5 ink
edge soft feather 2
`;

Deno.test("parses declarations and expands placements in order", () => {
  const result = parse(
    `${prefix}lay dot solid cut at 0 0\nlay tile stripe line at 2 -3 turn 15 row 3 1.5 -2`,
  );
  equal([result.version, result.face, result.width, result.height], [
    1,
    { name: "iris", side: "front" },
    120,
    80,
  ]);
  equal(result.marks.map(({ x, y, angle, line, copy }) => [x, y, angle, line, copy]), [
    [0, 0, 0, 15, 0],
    [2, -3, 15, 16, 0],
    [3.5, -5, 15, 16, 1],
    [5, -7, 15, 16, 2],
  ]);
  equal(result.marks[0].lasso, { name: "dot", kind: "disc", radius: 3 });
  equal(result.marks[1].fill, {
    name: "stripe",
    kind: "bands",
    p: { name: "ink", reflect: [0.2, 0.3, 0.4], transmit: [0.1, 0.2, 0.3] },
    q: { name: "pale", reflect: [0.1, 0.1, 0.1], transmit: [0.8, 0.8, 0.8] },
    period: 4,
    duty: 0.25,
    angle: 45,
  });
  equal(result.marks[1].edge, { name: "line", kind: "rim", width: 0.5, p: result.marks[1].fill.p });
});

Deno.test("allows comments, blank lines, signed decimals, and reserved clear", () => {
  const result = parse(
    `# setup\nmatte 1 # version\n\nface backface back\nwindow 1. 2\npigment gray reflect +.5 -.0 0 transmit .5 1 1\nlasso d disc .5\nfill f solid clear\nedge e sharp\nlay d f e at -.5 +.25 turn -90 # placed`,
  );
  equal(result.marks[0].angle, -90);
  equal(result.marks[0].fill.p, { name: "clear", reflect: [0, 0, 0], transmit: [1, 1, 1] });
});

Deno.test("rotates orbit placements exactly for signed cardinal steps", () => {
  const result = parse(
    `matte 1\nface f front\nwindow 10 10\nlasso d disc 1\nfill c solid clear\nedge e sharp\nlay d c e at 3 4 orbit 4 -90 0 0`,
  );
  equal(result.marks.map(({ x, y, angle, copy }) => [x, y, angle, copy]), [
    [3, 4, 0, 0],
    [4, -3, -90, 1],
    [-3, -4, -180, 2],
    [-4, 3, -270, 3],
  ]);
});

Deno.test("rejects malformed order, names, channels, references, and geometry", () => {
  rejects("face f front\nmatte 1\nwindow 1 1", "expected matte header");
  rejects("matte 2\nface f front\nwindow 1 1", "only matte version 1");
  rejects("matte 1\nface f front\nwindow 1 1\npigment clear reflect 0 0 0 transmit 1 1 1", "reserved");
  rejects(
    `${prefix.replace("transmit .1 .2 .3", "transmit .9 .2 .3")}lay dot solid cut at 0 0`,
    "at most 1 per band",
  );
  rejects(
    "matte 1\nface f front\nwindow 1 1\nlasso d disc 1\nfill a solid later\npigment later reflect 0 0 0 transmit 0 0 0\nedge e sharp\nlay d a e at 0 0",
    "unknown earlier pigment later",
  );
  rejects(
    "matte 1\nface f front\nwindow 1 1\nlasso d polygon 0 0 4 0 0 3 3 3\nfill c solid clear\nedge e sharp\nlay d c e at 0 0",
    "must be simple",
  );
  rejects(
    "matte 1\nface f front\nwindow 1 1\nlasso d disc 0\nfill c solid clear\nedge e sharp\nlay d c e at 0 0",
    "radius must be positive",
  );
});

Deno.test("enforces source and mark expansion limits", () => {
  rejects("#" + "x".repeat(65_536), "source exceeds 65536 characters");
  rejects(
    "matte 1\nface f front\nwindow 1 1\nlasso d disc 1\nfill c solid clear\nedge e sharp\nlay d c e at 0 0 row 513 0 0",
    "expanded placements exceed 512 marks",
  );
  rejects(
    "matte 1\nface f front\nwindow 1 1\nlasso d polygon " + Array(65).fill("1 1").join(" "),
    "exceeds 64 vertices",
  );
});

Deno.test("reports line and column with each parse error", () => {
  let error;
  try {
    parse(
      "matte 1\nface f front\nwindow 1 1\nlasso d disc 1\nfill c solid clear\nedge e sharp\nlay d c missing at 0 0",
    );
  } catch (caught) {
    error = caught;
  }
  assert(error?.line === 7 && error?.column === 9, "error must identify line 7, column 9");
  assert(error.message.includes("unknown earlier edge missing"));
});

Deno.test("fail before sampling an ambiguous or numerically unstable job", () => {
  const tail = "lay tile solid cut at 0 0";
  for (
    const [line, reason] of [
      ["edge a feather 0", "positive"],
      ["edge a rim 0 ink", "positive"],
      ["lasso b box 1 2 .6", "corner"],
      ["fill dot solid clear", "already declared"],
      ["fill b bands pale ink 1 1 0", "duty"],
      ["fill b solid shape", "pigment"],
      ["lasso b disc 0." + "0".repeat(400) + "1", "underflows"],
      ["lay dot solid cut at 0 0 turn", "angle"],
      ["lay dot solid cut at 1e3 0", "placement x"],
      ["lay dot solid cut at 0 0 row 1.5 1 2", "integer"],
      ["lay dot solid cut at 0 0 row 512 0 0", "512 marks"],
      ["lay dot solid cut at 0 0 orbit 2 90 0 0 extra", "orbit"],
      ["BEVEL dot W0.15 A45", "unsupported"],
    ]
  ) rejects(prefix + line + "\n" + tail, reason);
  equal(parse(prefix + tail + " row 512 0 0").marks.length, 512);
});
