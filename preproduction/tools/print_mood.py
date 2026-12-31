"""Print the selected references and their credits as GitHub Markdown."""

import argparse
import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SOURCES = ROOT / "sources"


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def figure(number, ref, observation):
    title = ref["title"]
    image = ref["image"]
    lines = []
    if ref["reuse"] in ("CC0", "Public domain", "CC BY-SA 4.0"):
        name = ref["file"]
        if Path(name).name != name or not (SOURCES / name).is_file():
            raise FileNotFoundError(name)
        lines.append(f'[![{ref["alt"]}](../../sources/{name})]({image})')
        label = ref.get("source_label", "Museum record")
        links = f'[{label}]({ref["source"]}) · [{ref["reuse"]}]({ref["terms"]})'
    elif ref["reuse"] == "link only":
        links = f"[Open image]({image})"
        if "source" in ref:
            links += f' · [Source]({ref["source"]})'
    else:
        raise ValueError(f"Unknown reuse terms for {title}")
    lines.extend([f"**Figure {number}.** *{title}* · {links}", observation,
                  f'{ref["credit"]}.'])
    return lines


def print_board(path, references):
    board = read(path)
    lines = [f'# {board["title"]}']
    for i, selection in enumerate(board["selections"], 1):
        ref = references[selection["reference"]]
        lines.extend(figure(i, ref, selection["look"]))
    lines.extend(["## A drawing to try", board["try"], "---",
                  f"[Selection](../work/{path.name}) · [Catalogue](../../sources/references.json)"])
    return ("\n\n".join(lines) + "\n").encode("utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="report stale plates without writing")
    args = parser.parse_args()
    references = read(SOURCES / "references.json")
    stale = []
    for path in sorted(ROOT.glob("*/work/mood-*.json")):
        number = path.stem.removeprefix("mood-")
        plate = path.parents[1] / "mood" / f"{number}.md"
        content = print_board(path, references)
        if plate.exists() and plate.read_bytes() == content:
            continue
        if args.check:
            stale.append(str(plate.relative_to(ROOT)))
        else:
            plate.parent.mkdir(exist_ok=True)
            plate.write_bytes(content)
            print(plate.relative_to(ROOT))
    if stale:
        raise SystemExit("Missing or changed plates: " + ", ".join(stale))


if __name__ == "__main__":
    main()
