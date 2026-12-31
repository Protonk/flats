import { plus, ratio, read, show, times, value } from "./brocot.mjs";

// Two physical jigs. Each guide has a registration, bearing and job in
// its board. The order has no operation for supplying a pose.
const jigs = new Map([
  ["rings", { unit: "mm", guides: ["card.depth", "card.outward", "shutter.along"] }],
  ["shelf", { unit: "turn", guides: ["lip.hinge"] }],
]);

function amount(token, unit, zero = false) {
  if (!token.endsWith(unit)) throw new SyntaxError("Expected a measurement in " + unit);
  const x = read(token.slice(0, -unit.length));
  if (x.p < 0n || (!zero && !x.p)) {
    throw new RangeError("Expected a " + (zero ? "nonnegative" : "positive") + " measurement");
  }
  return x;
}

export function lock(source) {
  const lines = [];
  source.split(/\r?\n/).forEach((raw, i) => {
    const words = raw.split("#")[0].trim();
    if (words) lines.push({ n: i + 1, words: words.split(/\s+/) });
  });
  let at = 0;
  function is(word) {
    return lines[at]?.words[0] === word;
  }
  function take(form) {
    const parts = form.split(" "), tokens = lines[at]?.words;
    if (
      tokens?.length !== parts.length || parts.some((s, i) => !s.startsWith("<") && tokens[i] !== s)
    ) {
      throw new SyntaxError("Expected " + form);
    }
    return tokens;
  }

  try {
    take("SET 1");
    at++;
    const board = take("BOARD <name>")[1], jig = jigs.get(board);
    if (!jig) throw new SyntaxError("Choose the rings or shelf board");
    at++;
    const job = { board };
    if (board === "rings") {
      const tolerance = amount(take("HOLD right WITHIN <error>")[3], "px", true);
      job.tolerance = show(tolerance);
    } else {
      const order = take("ORDER lip LENGTH <length> WIDTH <width> BEVEL <bevel>");
      job.order = {
        length: show(amount(order[3], "mm")),
        width: show(amount(order[5], "mm")),
        bevel: show(amount(order[7], "mm")),
      };
      at++;
      job.reserve = show(amount(take("RESERVE <water>")[1], "mm", true));
    }
    at++;

    const shafts = new Map(), outputs = new Map(), used = new Set();
    const shaft = (name, train, gain) => {
      if (!/^[a-z][a-z0-9_-]*$/.test(name) || shafts.has(name)) {
        throw new SyntaxError("Expected a new lower-case shaft name");
      }
      shafts.set(name, { train: [...train, name], gain });
    };
    const coupling = (tokens) => {
      const from = shafts.get(tokens[3]);
      if (!from) throw new SyntaxError("Unknown driving shaft " + tokens[3]);
      const r = read(tokens[5] ?? "1");
      if (!r.p) throw new SyntaxError("Use PARK to disconnect a guide");
      return { train: from.train, gain: times(from.gain, r) };
    };
    const [, wheel, , size] = take("WHEEL <name> PITCH <travel>");
    const pitch = amount(size, jig.unit);
    shaft(wheel, [], ratio(1n));
    at++;

    while (is("GEAR") || is("DRIVE") || is("PARK")) {
      if (is("GEAR")) {
        const tokens = take("GEAR <name> FROM <shaft> RATIO <ratio>");
        const { train, gain } = coupling(tokens);
        shaft(tokens[1], train, gain);
      } else {
        const tokens = is("PARK") ? take("PARK <guide>") : take(
          "DRIVE <guide> FROM <shaft>" + (lines[at].words.length === 4 ? "" : " RATIO <ratio>"),
        );
        const name = tokens[1];
        if (!jig.guides.includes(name)) throw new SyntaxError("Unknown guide " + name);
        if (outputs.has(name)) throw new SyntaxError("Guide already assigned " + name);
        const link = is("PARK") ? { train: [], gain: ratio(0n) } : coupling(tokens);
        outputs.set(name, link);
        for (const driver of link.train) used.add(driver);
      }
      at++;
    }
    for (const guide of jig.guides) {
      if (!outputs.has(guide)) throw new SyntaxError("Drive or park " + guide);
    }
    for (const name of shafts.keys()) {
      if (!used.has(name)) throw new SyntaxError("Unconnected shaft " + name);
    }

    let turns = ratio(0n);
    do {
      const step = take("ADVANCE " + wheel + " <turns>");
      turns = plus(turns, read(step[2]));
      at++;
    } while (is("ADVANCE"));
    take("LOCK");
    if (++at < lines.length) throw new SyntaxError("Nothing may follow LOCK");
    job.wheel = { name: wheel, turns: show(turns), unit: jig.unit, pitch: show(pitch) };
    job.guides = {};
    for (const [guide, { train, gain }] of outputs) {
      const travel = times(times(turns, gain), pitch);
      job.guides[guide] = { train, gain: show(gain), travel: show(travel) };
    }
    return job;
  } catch (error) {
    const where = lines[at] ? "line " + lines[at].n : "end of order";
    throw new SyntaxError(where + " · " + error.message);
  }
}

// The only transition from the language to lengths, angles and readings.
export function resolve(job) {
  const mm = (name) => value(read(job.guides[name].travel));
  if (job.board === "rings") {
    return {
      d: mm("card.depth"),
      side: mm("card.outward"),
      slide: mm("shutter.along"),
      tolerance: value(read(job.tolerance)),
    };
  }
  const order = Object.entries(job.order).map(([k, v]) => [k, value(read(v))]);
  return {
    ...Object.fromEntries(order),
    reserve: value(read(job.reserve)),
    degrees: value(times(read(job.guides["lip.hinge"].travel), ratio(360n))),
  };
}
