const MAX_SOURCE = 64 * 1024;
const MAX_POLYGON_VERTICES = 64;
const MAX_MARKS = 512;

class ParseError extends Error {
  constructor(line, column, reason) {
    super(`line ${line}, column ${column}: ${reason}`);
    this.name = "ParseError";
    this.line = line;
    this.column = column;
    this.reason = reason;
  }
}

function fail(line, column, reason) {
  throw new ParseError(line, column, reason);
}

function lexLine(text, lineNumber) {
  const tokens = [];
  const content = text.split("#", 1)[0];
  const pattern = /\S+/g;
  for (const match of content.matchAll(pattern)) {
    tokens.push({ text: match[0], column: match.index + 1 });
  }
  return { tokens, line: lineNumber };
}

const ID = /^[A-Za-z][A-Za-z0-9_-]*$/;
const NUMBER = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/;

function readName(t, line, what = "identifier") {
  if (!t || !ID.test(t.text)) fail(line, t?.column ?? 1, `expected ${what}`);
  return t.text;
}

function readNumber(t, line, what = "number") {
  if (!t || !NUMBER.test(t.text)) fail(line, t?.column ?? 1, `expected ${what}`);
  const value = Number(t.text);
  if (!Number.isFinite(value)) fail(line, t.column, `${what} must be finite`);
  if (value === 0 && /[1-9]/.test(t.text)) {
    fail(line, t.column, `${what} underflows to zero`);
  }
  if (Math.abs(value) > 1e6) fail(line, t.column, `${what} magnitude must be at most 1000000`);
  if (value !== 0 && Math.abs(value) < 1e-9) {
    fail(line, t.column, `${what} magnitude must be at least 0.000000001 or zero`);
  }
  return value;
}

export function rotation(degrees) {
  const normalized = ((degrees % 360) + 360) % 360;
  if (normalized % 90 === 0) {
    const quarter = normalized / 90;
    return [
      [1, 0],
      [0, 1],
      [-1, 0],
      [0, -1],
    ][quarter];
  }
  const radians = normalized * Math.PI / 180;
  return [Math.cos(radians), Math.sin(radians)];
}

function exactCount(tokens, count, line, description) {
  if (tokens.length < count) {
    fail(line, tokens.at(-1)?.column + tokens.at(-1)?.text.length || 1, `incomplete ${description}`);
  }
  if (tokens.length > count) fail(line, tokens[count].column, `unexpected token ${tokens[count].text}`);
}

function pointOnSegment(p, a, b) {
  const cross = (p[0] - a[0]) * (b[1] - a[1]) - (p[1] - a[1]) * (b[0] - a[0]);
  return cross === 0 && p[0] >= Math.min(a[0], b[0]) && p[0] <= Math.max(a[0], b[0]) &&
    p[1] >= Math.min(a[1], b[1]) && p[1] <= Math.max(a[1], b[1]);
}

function orientation(a, b, c) {
  const value = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  return Math.sign(value);
}

function segmentsIntersect(a, b, c, d) {
  const o1 = orientation(a, b, c);
  const o2 = orientation(a, b, d);
  const o3 = orientation(c, d, a);
  const o4 = orientation(c, d, b);
  return (o1 * o2 < 0 && o3 * o4 < 0) ||
    (o1 === 0 && pointOnSegment(c, a, b)) ||
    (o2 === 0 && pointOnSegment(d, a, b)) ||
    (o3 === 0 && pointOnSegment(a, c, d)) ||
    (o4 === 0 && pointOnSegment(b, c, d));
}

function validatePolygon(points, line, column) {
  let twiceArea = 0;
  for (let i = 0; i < points.length; i++) {
    const a = points[i];
    const b = points[(i + 1) % points.length];
    if (a[0] === b[0] && a[1] === b[1]) {
      fail(line, column, "polygon has a repeated adjacent vertex");
    }
    twiceArea += a[0] * b[1] - b[0] * a[1];
  }
  if (!Number.isFinite(twiceArea) || twiceArea === 0) {
    fail(line, column, "polygon must have nonzero finite area");
  }
  for (let i = 0; i < points.length; i++) {
    const a = points[i];
    const b = points[(i + 1) % points.length];
    for (let j = i + 1; j < points.length; j++) {
      const c = points[j];
      const d = points[(j + 1) % points.length];
      if (j === i + 1 || (i === 0 && j === points.length - 1)) continue;
      if (segmentsIntersect(a, b, c, d)) {
        fail(line, column, "polygon must be simple without crossing or touching edges");
      }
    }
  }
}

export function parse(source) {
  if (typeof source !== "string") throw new TypeError("source must be a string");
  if (source.length > MAX_SOURCE) {
    const start = source.slice(0, MAX_SOURCE).split("\n");
    fail(start.length, start.at(-1).length + 1, `source exceeds ${MAX_SOURCE} characters`);
  }

  const lines = source.split(/\r?\n/).map((raw, index) => lexLine(raw, index + 1))
    .filter(({ tokens }) => tokens.length > 0);
  let cursor = 0;
  function header(keyword, count) {
    const entry = lines[cursor++];
    if (!entry) fail(source.split(/\r?\n/).length, 1, `expected ${keyword} header`);
    const { tokens, line } = entry;
    if (tokens[0].text !== keyword) fail(line, tokens[0].column, `expected ${keyword} header`);
    exactCount(tokens, count, line, `${keyword} header`);
    return { tokens, line };
  }

  const versionLine = header("matte", 2);
  if (versionLine.tokens[1].text !== "1") {
    fail(versionLine.line, versionLine.tokens[1].column, "only matte version 1 is supported");
  }
  const faceLine = header("face", 3);
  const faceName = readName(faceLine.tokens[1], faceLine.line, "face name");
  const side = faceLine.tokens[2].text;
  if (side !== "front" && side !== "back") {
    fail(faceLine.line, faceLine.tokens[2].column, "face side must be front or back");
  }
  const windowLine = header("window", 3);
  const width = readNumber(windowLine.tokens[1], windowLine.line, "window width");
  const height = readNumber(windowLine.tokens[2], windowLine.line, "window height");
  if (!(width > 0)) fail(windowLine.line, windowLine.tokens[1].column, "window width must be positive");
  if (!(height > 0)) {
    fail(windowLine.line, windowLine.tokens[2].column, "window height must be positive");
  }

  const pigments = new Map([["clear", { name: "clear", reflect: [0, 0, 0], transmit: [1, 1, 1] }]]);
  const lassos = new Map();
  const fills = new Map();
  const edges = new Map();
  const marks = [];

  function unique(name, line, column) {
    if ([pigments, lassos, fills, edges].some((group) => group.has(name))) {
      fail(line, column, `name ${name} is already declared or reserved`);
    }
  }
  function pigment(name, line, column) {
    const value = pigments.get(name);
    if (!value) fail(line, column, `unknown earlier pigment ${name}`);
    return value;
  }
  function take(lineEntry, n, description) {
    const { tokens, line } = lineEntry;
    exactCount(tokens, n, line, description);
    return tokens;
  }

  for (; cursor < lines.length; cursor++) {
    const entry = lines[cursor];
    const { tokens, line } = entry;
    const command = tokens[0].text;
    if (command === "pigment") {
      take(entry, 10, "pigment declaration");
      const name = readName(tokens[1], line, "pigment name");
      unique(name, line, tokens[1].column);
      if (tokens[2].text !== "reflect") fail(line, tokens[2].column, "expected reflect");
      if (tokens[6].text !== "transmit") fail(line, tokens[6].column, "expected transmit");
      const reflect = tokens.slice(3, 6).map((t) => readNumber(t, line, "reflectance fraction"));
      const transmit = tokens.slice(7, 10).map((t) => readNumber(t, line, "transmittance fraction"));
      for (
        const [label, values, start] of [["reflectance", reflect, 3], ["transmittance", transmit, 7]]
      ) {
        for (let i = 0; i < 3; i++) {
          if (values[i] < 0 || values[i] > 1) {
            fail(line, tokens[start + i].column, `${label} fraction must be between 0 and 1`);
          }
        }
      }
      for (let i = 0; i < 3; i++) {
        if (reflect[i] + transmit[i] > 1) {
          fail(line, tokens[7 + i].column, "reflectance plus transmittance must be at most 1 per band");
        }
      }
      pigments.set(name, { name, reflect, transmit });
      continue;
    }

    if (command === "lasso") {
      if (tokens.length < 4) {
        fail(line, tokens.at(-1).column + tokens.at(-1).text.length, "incomplete lasso declaration");
      }
      const name = readName(tokens[1], line, "lasso name");
      unique(name, line, tokens[1].column);
      const shape = tokens[2].text;
      if (shape === "disc") {
        take(entry, 4, "disc lasso");
        const radius = readNumber(tokens[3], line, "radius");
        if (!(radius > 0)) fail(line, tokens[3].column, "disc radius must be positive");
        lassos.set(name, { name, kind: "disc", radius });
      } else if (shape === "box") {
        take(entry, 6, "box lasso");
        const boxWidth = readNumber(tokens[3], line, "box width");
        const boxHeight = readNumber(tokens[4], line, "box height");
        const radius = readNumber(tokens[5], line, "corner radius");
        if (!(boxWidth > 0)) fail(line, tokens[3].column, "box width must be positive");
        if (!(boxHeight > 0)) fail(line, tokens[4].column, "box height must be positive");
        if (radius < 0 || radius > Math.min(boxWidth, boxHeight) / 2) {
          fail(line, tokens[5].column, "corner radius must be between 0 and half the shorter side");
        }
        lassos.set(name, { name, kind: "box", width: boxWidth, height: boxHeight, radius });
      } else if (shape === "polygon") {
        const coordinates = tokens.slice(3);
        if (coordinates.length % 2 !== 0) {
          fail(line, coordinates.at(-1).column, "polygon needs x/y pairs");
        }
        const count = coordinates.length / 2;
        if (count < 3) fail(line, tokens[2].column, "polygon needs at least 3 vertices");
        if (count > MAX_POLYGON_VERTICES) {
          fail(
            line,
            coordinates[MAX_POLYGON_VERTICES * 2].column,
            `polygon exceeds ${MAX_POLYGON_VERTICES} vertices`,
          );
        }
        const points = [];
        for (let i = 0; i < coordinates.length; i += 2) {
          points.push([
            readNumber(coordinates[i], line, "polygon x coordinate"),
            readNumber(coordinates[i + 1], line, "polygon y coordinate"),
          ]);
        }
        validatePolygon(points, line, tokens[2].column);
        lassos.set(name, { name, kind: "polygon", points });
      } else {
        fail(line, tokens[2].column, "lasso shape must be disc, box, or polygon");
      }
      continue;
    }

    if (command === "fill") {
      if (tokens.length < 4) {
        fail(line, tokens.at(-1).column + tokens.at(-1).text.length, "incomplete fill declaration");
      }
      const name = readName(tokens[1], line, "fill name");
      unique(name, line, tokens[1].column);
      const type = tokens[2].text;
      if (type === "solid") {
        take(entry, 4, "solid fill");
        fills.set(name, {
          name,
          kind: "solid",
          p: pigment(readName(tokens[3], line, "pigment name"), line, tokens[3].column),
        });
      } else if (type === "bands") {
        take(entry, 8, "bands fill");
        const p = pigment(readName(tokens[3], line, "pigment name"), line, tokens[3].column);
        const q = pigment(readName(tokens[4], line, "pigment name"), line, tokens[4].column);
        const period = readNumber(tokens[5], line, "band period");
        const duty = readNumber(tokens[6], line, "band duty");
        const angle = readNumber(tokens[7], line, "band angle");
        if (!(period > 0)) fail(line, tokens[5].column, "band period must be positive");
        if (!(duty > 0 && duty < 1)) fail(line, tokens[6].column, "band duty must be between 0 and 1");
        fills.set(name, { name, kind: "bands", p, q, period, duty, angle });
      } else if (type === "wash") {
        take(entry, 7, "wash fill");
        const p = pigment(readName(tokens[3], line, "pigment name"), line, tokens[3].column);
        const q = pigment(readName(tokens[4], line, "pigment name"), line, tokens[4].column);
        const span = readNumber(tokens[5], line, "wash span");
        const angle = readNumber(tokens[6], line, "wash angle");
        if (!(span > 0)) fail(line, tokens[5].column, "wash span must be positive");
        fills.set(name, { name, kind: "wash", p, q, span, angle });
      } else {
        fail(line, tokens[2].column, "fill type must be solid, bands, or wash");
      }
      continue;
    }

    if (command === "edge") {
      if (tokens.length < 3) {
        fail(line, tokens.at(-1).column + tokens.at(-1).text.length, "incomplete edge declaration");
      }
      const name = readName(tokens[1], line, "edge name");
      unique(name, line, tokens[1].column);
      const type = tokens[2].text;
      if (type === "sharp") {
        take(entry, 3, "sharp edge");
        edges.set(name, { name, kind: "sharp" });
      } else if (type === "feather") {
        take(entry, 4, "feather edge");
        const edgeWidth = readNumber(tokens[3], line, "feather width");
        if (!(edgeWidth > 0)) fail(line, tokens[3].column, "feather width must be positive");
        edges.set(name, { name, kind: "feather", width: edgeWidth });
      } else if (type === "rim") {
        take(entry, 5, "rim edge");
        const edgeWidth = readNumber(tokens[3], line, "rim width");
        const p = pigment(readName(tokens[4], line, "pigment name"), line, tokens[4].column);
        if (!(edgeWidth > 0)) fail(line, tokens[3].column, "rim width must be positive");
        edges.set(name, { name, kind: "rim", width: edgeWidth, p });
      } else {
        fail(line, tokens[2].column, "edge type must be sharp, rim, or feather");
      }
      continue;
    }

    if (command === "lay") {
      if (tokens.length < 7) {
        fail(line, tokens.at(-1).column + tokens.at(-1).text.length, "incomplete lay placement");
      }
      const lassoName = readName(tokens[1], line, "lasso name");
      const fillName = readName(tokens[2], line, "fill name");
      const edgeName = readName(tokens[3], line, "edge name");
      const lasso = lassos.get(lassoName);
      const fill = fills.get(fillName);
      const edge = edges.get(edgeName);
      if (!lasso) fail(line, tokens[1].column, `unknown earlier lasso ${lassoName}`);
      if (!fill) fail(line, tokens[2].column, `unknown earlier fill ${fillName}`);
      if (!edge) fail(line, tokens[3].column, `unknown earlier edge ${edgeName}`);
      if (tokens[4].text !== "at") fail(line, tokens[4].column, "expected at");
      const x = readNumber(tokens[5], line, "placement x");
      const y = readNumber(tokens[6], line, "placement y");
      let angle = 0;
      let mode = null;
      let pos = 7;
      if (tokens[pos]?.text === "turn") {
        if (!tokens[pos + 1]) fail(line, tokens[pos].column + 4, "expected placement angle");
        angle = readNumber(tokens[pos + 1], line, "placement angle");
        pos += 2;
      }
      if (tokens[pos]) {
        const kind = tokens[pos++].text;
        if (kind === "row") {
          if (tokens.length !== pos + 3) {
            fail(line, tokens[pos]?.column ?? tokens.at(-1).column, "row needs count, dx, and dy");
          }
          const count = readNumber(tokens[pos], line, "row count");
          const dx = readNumber(tokens[pos + 1], line, "row dx");
          const dy = readNumber(tokens[pos + 2], line, "row dy");
          if (!Number.isSafeInteger(count) || count < 1) {
            fail(line, tokens[pos].column, "row count must be a positive integer");
          }
          mode = { type: "row", count, dx, dy };
        } else if (kind === "orbit") {
          if (tokens.length !== pos + 4) {
            fail(
              line,
              tokens[pos]?.column ?? tokens.at(-1).column,
              "orbit needs count, stepDegrees, cx, and cy",
            );
          }
          const count = readNumber(tokens[pos], line, "orbit count");
          const step = readNumber(tokens[pos + 1], line, "orbit step angle");
          const cx = readNumber(tokens[pos + 2], line, "orbit center x");
          const cy = readNumber(tokens[pos + 3], line, "orbit center y");
          if (!Number.isSafeInteger(count) || count < 1) {
            fail(line, tokens[pos].column, "orbit count must be a positive integer");
          }
          mode = { type: "orbit", count, step, cx, cy };
        } else {
          fail(line, tokens[pos - 1].column, "expected row or orbit");
        }
      }
      const count = mode?.count ?? 1;
      if (marks.length + count > MAX_MARKS) {
        fail(line, tokens[0].column, `expanded placements exceed ${MAX_MARKS} marks`);
      }
      for (let copy = 0; copy < count; copy++) {
        let markX = x;
        let markY = y;
        let markAngle = angle;
        if (mode?.type === "row") {
          markX += copy * mode.dx;
          markY += copy * mode.dy;
        } else if (copy > 0 && mode?.type === "orbit") {
          const turn = copy * mode.step;
          const [cosine, sine] = rotation(turn);
          const dx = x - mode.cx;
          const dy = y - mode.cy;
          markX = mode.cx + dx * cosine - dy * sine;
          markY = mode.cy + dx * sine + dy * cosine;
          markAngle += turn;
        }
        if (!Number.isFinite(markX) || !Number.isFinite(markY) || !Number.isFinite(markAngle)) {
          fail(line, tokens[5].column, "placement expansion produced a nonfinite coordinate or angle");
        }
        marks.push({ lasso, fill, edge, x: markX, y: markY, angle: markAngle, line, copy });
      }
      continue;
    }

    fail(line, tokens[0].column, `unsupported statement ${command}`);
  }

  if (marks.length === 0) fail(lines.at(-1)?.line ?? 1, 1, "at least one lay placement is required");
  return { version: 1, face: { name: faceName, side }, width, height, marks };
}
