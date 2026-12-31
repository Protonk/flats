// A silent still review. Embed only the saved plates. No run-time script or network.
import { Buffer } from "node:buffer";

function image(file, alt) {
  const mime = file.endsWith(".svg") ? "svg+xml" : "png";
  const data = Deno.readFileSync(new URL("../preproduction/" + file, import.meta.url));
  const src = Buffer.from(data).toString("base64");
  return `<img src="data:image/${mime};base64,${src}" alt="${alt}">`;
}

function pair(id, title) {
  const view = (label) =>
    `<figure>${image(id + "/seats/" + label + ".svg", title + " " + label)}<figcaption>${label}</figcaption></figure>`;
  return `<section><h2>${title}</h2>${view("A")}${view("B")}</section>`;
}

const proofs = [
  ["shelf", "First shelf", "Shelf with the apricot eye in view"],
  ["long", "Longer", "The chalk stroke beside the fork"],
  ["returned", "Wider bevel", "Replacement with a wider bevel"],
  ["ink", "Ink’s return", "The eye in shadow, the chalk clear"],
  ["lip", "Underside", "The underside over black"],
  ["bare", "Sand", "The sand seen through clear stock"],
];

const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>flats · Drawing comparisons and Garden study</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#f5f1e3;color:#10323a;font:17px/1.5 Georgia,serif}
main,header,footer{width:min(92%,1440px);margin:auto}
header,footer,.row{display:flex;align-items:baseline;justify-content:space-between;gap:1rem}
header,footer{padding-block:1rem}
header{border-bottom:1px solid #a8b2a7}
b{font:italic 34px/1 Georgia,serif;letter-spacing:-.05em}
small,label,figcaption,summary{font:14px/1.5 ui-monospace,Menlo,monospace}
small{letter-spacing:.05em}
h1,h2,p{margin:0;font-weight:400}
h1{font-size:clamp(27px,3.4vw,50px);line-height:1.1}
h2{font-size:clamp(22px,2vw,32px);margin-bottom:.5rem}
.row{margin:1.5rem 0 1rem}
.seats{display:grid;grid-template-columns:repeat(3,1fr);gap:1.4vw;margin-bottom:2.5rem}
img{display:block;width:100%;height:auto}
figure{position:relative;margin:0 0 .65rem}
figcaption{position:absolute;top:10px;left:10px;color:#062c36;background:#fffbe8;padding:.05rem .5rem}
.overhead{background:#09282d;color:#fff4df;padding:1.6rem max(4%,(100% - 1160px)/2) 2.3rem}
.overhead>.row{margin:0 0 1.3rem}
fieldset{border:none;padding:0;margin:0;min-width:0;display:flex;gap:.4rem;flex-wrap:wrap}
input{position:absolute;opacity:0;width:1px;height:1px}
label,summary{cursor:pointer}
label{padding:.45rem .8rem;border:1px solid #668182;border-radius:2px}
input:checked+label{color:#09282d;background:#ffd19c;border-color:#ffd19c}
input:focus-visible+label,summary:focus-visible{outline:3px solid #70c6c6;outline-offset:3px}
.take{display:none;order:1;flex:0 0 100%;margin-top:.6rem}
input:checked+label+.take{display:block}
details{margin-top:1rem}
summary{color:#ffd19c;padding:.5rem 0}
p{max-width:68ch;margin:.7rem 0}
details img{max-width:1000px;margin:1.2rem auto}
@media(max-width:720px){
  .seats{grid-template-columns:1fr;gap:.5rem}
  .row{display:block}small{font-size:12px}
  label{padding:.4rem .6rem}
}
</style>
<header><b>flats</b><small>Drawing studies &nbsp; / &nbsp; 31 Dec 2026</small></header>
<main>
<div class="row"><h1>Framing comparisons</h1><small>Two sheets per view</small></div>
<div class="seats">
${pair("garden", "Garden")}${pair("cathedral", "The Cathedral")}${pair("precipice", "A Precipice")}
</div>
</main>
<div class="overhead">
<div class="row"><h1>The bend in the sand</h1><small>Garden · Overhead view</small></div>
<fieldset aria-label="Compare stills">
${proofs.map(([key, title, alt], i) =>
  `<input type="radio" name="proof" id="${key}"${i === 0 ? " checked" : ""}><label for="${key}">${title}</label><div class="take">${image("garden/overhead/plates/" + key + ".png", alt)}</div>`
).join("\n")}
</fieldset>
<details><summary>Open the inspection drawings</summary>
<p>Follow the little apricot eye and the chalk stroke beside it. The same hinge holds all four cuts 0.55 mm above the sand. The fork belongs to the underside and travels with its centre.</p>
${image("garden/overhead/plates/lines.svg", "Plan and sight lines of the first and third shelves")}
<p>Compare Longer with Ink’s return. Increasing the length from 124 to 125 mm at the same bevel reveals the eye beside the chalk. The eye is now in shadow.</p>
<p>At the shop a painted line has to cross a join. How much of it survives if we ease the edges first?</p>
${image("machine-shop/inspection/bridge.svg", "Finish the outer rim after fusion to keep the whole stroke")}
<p>Try the carrier in two other sections. Green and peach differ in the order of a turn and a feed. These are centre sections only.</p>
${image("sets/carrier/sections.svg", "The same hinge and guide tried against the arch and the wall")}
</details>
</div>
<footer><small>Ink &amp; Paint</small><small>Overhead study · Fixed light and focus</small></footer>
</html>
`;
const target = new URL("wall.html", import.meta.url);
if (Deno.args.length === 0) Deno.writeTextFileSync(target, html);
else if (Deno.args.length !== 1 || Deno.args[0] !== "--check" || Deno.readTextFileSync(target) !== html) {
  throw new Error("Check the still wall");
}
