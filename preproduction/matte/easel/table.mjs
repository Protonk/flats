import { boards, study } from "./studies.mjs";
import { tickets } from "../../sets/easel/easel.mjs";
import { dab, openStudy, palette, readNote } from "./notes.mjs";
import { longer, quieter, rubbed, tooth } from "./returns.mjs";
import { bleed, probe, raster } from "./trace.mjs";

const el = (id) => document.getElementById(id);
const traces = [...document.querySelectorAll(".trace")];
const images = JSON.parse(el("images").textContent);
const names = {
  "garden-B": "The last bend",
  "cathedral-A": "The broken vault",
  "precipice-A": "The last ledge",
  "precipice-B": "The last ledge",
};
const versions = {
  longer: ["Longer glass", longer()],
  rubbed: ["Rubbing", rubbed()],
  tooth: ["Painted spur", tooth()],
  quieter: ["Quieter ring", quieter()],
};
for (const id of Object.keys(boards)) versions[id] = ["First paint", study(id)];
function buttons(group, entries, current, action) {
  el(group).replaceChildren(...entries.map(([id, title]) => {
    const b = document.createElement("button");
    b.textContent = title;
    b.setAttribute("aria-pressed", String(current === id));
    b.onclick = () => action(id);
    return b;
  }));
}
const num = (v) => +v.toFixed(4);
const list = (seq) => seq.map(num).join(", ");
const editor = el("source");
let order, pair, key, index = 0, pin, file = "near", dirty = false, draft, activePointer;
const histories = new Map();
const history = () => histories.get(order.board);
const note = () => order.notes[index];
const board = () => boards[order.board];
function info() {
  const lines = [el("quality").textContent, num(pair.gapMm) + " mm gap"];
  for (const f of [pair.near, pair.far]) {
    lines.push(f.face.name + " centre " + num(f.centreX) + " mm");
    for (const [side, margin] of Object.entries(bleed(f))) {
      if (margin < 0) lines.push("Window falls " + num(-margin) + " px short at " + side);
    }
  }
  return lines.join("   ·   ");
}
function status(text = info(), error = false) {
  el("status").textContent = text;
  el("status").classList.toggle("error", error);
}
function attempt(job) {
  try {
    job();
  } catch (error) {
    status(error.message + "   ·   Previous proof kept.", true);
  }
}
function ready() {
  if (dirty || draft) {
    status(
      dirty ? "Apply or discard the source edit first." : "Keep or cancel your brush note first.",
      true,
    );
    return false;
  }
  return true;
}

function draw(fine = false) {
  const photo = el("print"), canvas = el("custom");
  const saved = key && el("view").value === "pair";
  if (saved) {
    photo.alt = board().title + " · " + versions[key][0];
    photo.src = "data:image/png;base64," + images[key];
  } else {
    const { pixels, width, height } = raster(pair, el("view").value, 960, fine ? 2 : 1);
    canvas.width = width;
    canvas.height = height;
    canvas.getContext("2d").putImageData(new ImageData(pixels, width, height), 0, 0);
  }
  canvas.hidden = !!saved;
  photo.hidden = !saved;
  el("quality").textContent = saved || fine ? "Fine · 2 × 2" : "Fast · 1 × 1";
  el("fine").disabled = !!saved || fine;
  status();
}
function overlay() {
  for (const canvas of traces) {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, 960, 540);
    if (draft || el("show").checked) {
      const { path, radius } = draft ?? note();
      if (path.length) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(...path[0]);
        for (const p of path) ctx.lineTo(...p);
        ctx.strokeStyle = "#fff19e";
        ctx.lineWidth = 2 * radius;
        ctx.globalAlpha = .54;
        ctx.lineJoin = ctx.lineCap = "round";
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.setLineDash([4, 6]);
        ctx.strokeStyle = "#773b30";
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.restore();
      }
    }
    if (pin && !draft) {
      ctx.beginPath();
      ctx.arc(...pin, 10, 0, Math.PI * 2);
      ctx.strokeStyle = "#082f34";
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.strokeStyle = "#fffbe2";
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
  }
}

function inspectPoint() {
  el("layers").replaceChildren();
  const uv = pin ?? note().path[0];
  el("x").value = uv[0];
  el("y").value = uv[1];
  const p = probe(pair, ...uv);
  el("pick").textContent = "Pick a mark to edit its line. Linear return " + list(p.linear);
  for (const side of ["near", "far"]) {
    const { x, y, history: layers, inWindow, transmit } = p[side];
    const group = document.createElement("div");
    group.className = "stack";
    const line = document.createElement("div");
    line.className = "reading";
    line.textContent = side.toUpperCase() + " (" + list([x, y]) + ") mm" +
      (inWindow ? "   ·   Through " + list(transmit) : "   ·   Outside window");
    group.append(line);
    for (const m of layers.slice().reverse()) {
      const b = document.createElement("button");
      b.textContent = "L" + m.line + " " + m.lasso + " / " + m.fill +
        (m.copy ? " [" + m.copy + "]" : "");
      b.title = m.edge + " · " + Math.round(m.coverage * 100) + "% coverage";
      b.onclick = () => {
        if (ready()) edit(side, m.line);
      };
      group.append(b);
    }
    if (!layers.length) group.append("No paint here");
    el("layers").append(group);
  }
  overlay();
}
function pick(point) {
  if (
    !point.every(Number.isFinite) || point[0] < 0 || point[0] > 960 || point[1] < 0 ||
    point[1] > 540
  ) {
    status("Keep the point on the 960 × 540 drawing.", true);
    return;
  }
  pin = point;
  inspectPoint();
}
function supplies() {
  for (const kind of ["fill", "edge"]) {
    const current = el(kind).value;
    const entries = palette(order[el("side").value], kind);
    if (kind === "fill") entries.push("clear");
    el(kind).replaceChildren(...entries.map((s) => new Option(s, s)));
    if (entries.includes(current)) el(kind).value = current;
  }
}
function read() {
  const data = readNote(pair, note());
  const counts = (t) => t.clear + " clear, " + t.mixed + " mixed, " + t.opaque + " opaque";
  el("notes").value = index;
  const lines = [
    data.on.toUpperCase() + "   ·   " + data.samples + " samples   ·   " + data.outside +
    " off this window",
    "NEAR coat   ·   " + counts(data.nearTransmission),
    "FAR coat   ·   " + counts(data.farTransmission),
    "Last on " + data.on.toUpperCase() + "   ·   " +
    Object.entries(data.last).slice(0, 4).map(([k, v]) => k + " " + v).join(", "),
    "Start (" + list(data.pathMm[0]) + ") mm   ·   Brush radius " + num(data.radiusMm) + " mm",
  ];
  el("reading").replaceChildren(...lines.map((s, i) => {
    const p = document.createElement("div");
    p.textContent = s;
    if (i === 1) p.className = "mark";
    return p;
  }));
  supplies();
  inspectPoint();
}
function edit(which, line = 0) {
  file = which;
  dirty = false;
  const entries = [["near", "Near"], ["far", "Far"], ["ticket", "Ticket"], ["notes", "Notes"]];
  buttons("files", entries, file, (id) => {
    if (ready()) edit(id);
  });
  editor.value = file === "notes" ? JSON.stringify(order.notes, null, 2) : order[file];
  editor.scrollTop = editor.scrollLeft = 0;
  if (line) {
    const rows = editor.value.split("\n");
    const start = rows.slice(0, line - 1).reduce((s, row) => s + row.length + 1, 0);
    editor.focus();
    editor.setSelectionRange(start, start + rows[line - 1].length);
    editor.scrollTop = 21 * Math.max(0, line - 4);
  }
  el("apply").disabled = el("discard").disabled = true;
}
function show(next, settled) {
  const changed = order?.board !== next.board;
  order = next;
  pair = settled;
  key = Object.keys(versions).find((id) => {
    const orig = versions[id][1];
    return orig.board === order.board && orig.near === order.near && orig.far === order.far &&
      orig.ticket === order.ticket;
  });
  if (changed) {
    index = 0;
    pin = null;
    file = "near";
    el("view").value = "pair";
    el("side").value = note().on;
    el("blend").value = 0;
    el("onion").style.opacity = 0;
  }
  index = Math.min(index, order.notes.length - 1);
  el("seat").textContent = board().title + "   ·   960 × 540";
  el("name").textContent = names[order.board];
  el("board").src = el("onion").src = "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(board().drawing);
  el("board").alt = board().title;
  buttons("boards", Object.entries(boards).map(([id, b]) => [id, b.title]), order.board, select);
  const variants = [[order.board, "First paint"]];
  for (const [id, [title, base]] of Object.entries(versions)) {
    if (id !== order.board && base.board === order.board) variants.push([id, title]);
  }
  buttons("takes", variants, key, (id) => {
    if (ready()) {
      el("view").value = "pair";
      if (id === key) draw();
      else commit({ ...versions[id][1], notes: order.notes });
    }
  });
  el("undo").disabled = history().cursor === 0;
  el("redo").disabled = history().cursor === history().states.length - 1;
  el("notes").replaceChildren(...order.notes.map((n, i) => new Option(n.title, i)));
  el("where").textContent = "Fixed stops. " + ["near", "far"].map((side) => {
    const f = pair[side], blank = pair.delivery.parts[f.face.name];
    return f.face.name + " " + blank.x + " × " + blank.y + " mm · " + f.count + " marks";
  }).join("   /   ");
  edit(file);
  draw();
  read();
}
function commit(next) {
  const settled = openStudy(next);
  if (!histories.has(next.board)) histories.set(next.board, { cursor: -1, states: [] });
  const h = histories.get(next.board);
  if (next !== h.states[h.cursor]) {
    h.states.splice(++h.cursor);
    h.states.push(next);
  }
  show(next, settled);
}
function select(id) {
  if (!ready()) return;
  const h = histories.get(id);
  if (!h) commit(study(id));
  else show(h.states[h.cursor], openStudy(h.states[h.cursor]));
}
function step(d) {
  if (!ready()) return;
  const h = history(), next = h.states[h.cursor + d];
  if (next) {
    h.cursor += d;
    show(next, openStudy(next));
  }
}
el("undo").onclick = () => step(-1);
el("redo").onclick = () => step(1);
el("view").onchange = () => {
  draw();
  overlay();
};
el("blend").oninput = () => {
  el("onion").style.opacity = el("blend").value / 100;
};
el("fine").onclick = () => draw(true);
el("show").onchange = overlay;
el("side").onchange = supplies;
el("notes").onchange = () => {
  index = Number(el("notes").value);
  el("show").checked = true;
  el("side").value = note().on;
  pin = null;
  read();
};
el("hide").onclick = () => {
  el("show").checked = false;
  pin = null;
  inspectPoint();
};
el("locate").onclick = () => pick([el("x").valueAsNumber, el("y").valueAsNumber]);
el("rub").onclick = () => {
  if (ready()) {
    attempt(() => {
      const changed = dab(order, note(), el("side").value, el("fill").value, el("edge").value);
      file = el("side").value;
      commit(changed);
      el("show").checked = false;
      overlay();
      editor.scrollTop = editor.scrollHeight;
    });
  }
};
for (const id of Object.keys(tickets)) {
  el(id).onclick = () => {
    if (ready()) attempt(() => commit({ ...order, ticket: tickets[id] }));
  };
}
function endNote() {
  draft = null;
  activePointer = null;
  el("write").hidden = true;
  document.body.classList.remove("drawing");
  editor.readOnly = false;
  el("notes").disabled = false;
  overlay();
}
el("new").onclick = () => {
  if (!ready()) return;
  el("write").hidden = false;
  el("notes").disabled = editor.readOnly = true;
  document.body.classList.add("drawing");
  el("title").value = "";
  el("on").value = note().on;
  draft = { path: [], radius: +el("radius").value || 14 };
  overlay();
  status("Draw across either image. Nothing is painted until you ask.");
};
el("cancel").onclick = () => {
  endNote();
  status();
};
el("radius").oninput = () => {
  draft.radius = Math.max(4, Math.min(80, +el("radius").value));
  overlay();
};
el("keep").onclick = () =>
  attempt(() => {
    const n = {
      ...draft,
      on: el("on").value,
      radius: el("radius").valueAsNumber,
      title: el("title").value.trim(),
    };
    const next = { ...order, notes: [...order.notes, n] };
    openStudy(next);
    endNote();
    el("show").checked = true;
    el("side").value = n.on;
    index = next.notes.length - 1;
    pin = null;
    commit(next);
  });
function position(canvas, e) {
  const r = canvas.getBoundingClientRect();
  const frac = (v, max) => Math.round(Math.max(0, Math.min(1, v)) * max * 10) / 10;
  return [frac((e.clientX - r.left) / r.width, 960), frac((e.clientY - r.top) / r.height, 540)];
}
for (const canvas of traces) {
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary) return;
    const p = position(canvas, e);
    if (!draft) {
      pick(p);
      return;
    }
    canvas.setPointerCapture(e.pointerId);
    activePointer = e.pointerId;
    draft.path = [p];
    overlay();
  };
  const move = (e) => {
    if (!draft || e.pointerId !== activePointer) return;
    const p = position(canvas, e);
    const [a, b] = draft.path.at(-1);
    const dist = Math.hypot(p[0] - a, p[1] - b);
    if (dist > Math.max(3, draft.radius / 3) || (e.type === "pointerup" && dist > 0)) {
      if (draft.path.length >= 64) draft.path = draft.path.filter((_, i) => i % 2 === 0);
      draft.path.push(p);
      overlay();
    }
  };
  canvas.onpointermove = move;
  canvas.onpointerup = (e) => {
    move(e);
    activePointer = null;
  };
  canvas.onpointercancel = () => {
    activePointer = null;
  };
}
editor.oninput = () => {
  dirty = true;
  el("apply").disabled = el("discard").disabled = false;
  status("Draft changed. Apply the edit to see the result.");
};
el("apply").onclick = () =>
  attempt(() => {
    const value = file === "notes" ? JSON.parse(editor.value) : editor.value;
    commit({ ...order, [file]: value });
  });
editor.onkeydown = (e) => {
  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    el("apply").click();
  }
};
el("discard").onclick = () => {
  edit(file);
  status();
};

function save(name, data) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    data instanceof Blob ? data : new Blob([data], { type: "text/plain;charset=utf-8" }),
  );
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 2000);
}
el("save").onclick = () => {
  if (ready()) save(order.board + ".json", JSON.stringify(order, null, 2) + "\n");
};
el("download").onclick = () => {
  const suffix =
    { notes: "notes.json", near: "near.matte", far: "far.matte", ticket: "ticket" }[file];
  save(order.board + "." + suffix, editor.value);
};
el("png").onclick = () => {
  const name = order.board + "-" + el("view").value + ".png";
  if (el("print").hidden) el("custom").toBlob((blob) => save(name, blob));
  else {
    const link = document.createElement("a");
    link.download = name;
    link.href = el("print").src;
    link.click();
  }
};
el("load").onchange = async () => {
  const file = el("load").files[0];
  el("load").value = "";
  if (!file || !ready()) return;
  if (file.size > 1000000) {
    status("Use a saved order under 1 MB.", true);
    return;
  }
  const text = await file.text();
  if (ready()) attempt(() => commit(JSON.parse(text)));
};
select("garden-B");
