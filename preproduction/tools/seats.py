"""Print the two registered sheets at each seat. Run with --check to compare."""
import argparse
from pathlib import Path
import xml.etree.ElementTree as xml

ROOT = Path(__file__).resolve().parents[1]
SVG = "http://www.w3.org/2000/svg"
FRAME = "0 0 960 540"
xml.register_namespace("", SVG)


def composite(scene, variant):
    plate = xml.Element(f"{{{SVG}}}svg", viewBox=FRAME)
    for side, lift in (("far", 16), ("near", 64)):
        source = ROOT / scene / "work" / f"{side}.svg"
        sheet = xml.parse(source).getroot()
        if sheet.tag != f"{{{SVG}}}svg" or sheet.get("viewBox") != FRAME:
            raise ValueError(f"Check the drawing rectangle in {source}")
        if scene == "precipice" and side == "far":
            shoulder, = sheet.findall(".//*[@id='shoulder']")
            if shoulder.get("display") != "none":
                raise ValueError("The shoulder must start hidden")
            if variant == "B":
                del shoulder.attrib["display"]
        shift = lift if variant == "B" and scene != "precipice" else 0
        layer = xml.SubElement(plate, "g", id=side, transform=f"translate(0 {shift})")
        layer.extend(sheet)
    xml.indent(plate)
    return xml.tostring(plate, encoding="unicode") + "\n"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    check = parser.parse_args().check
    for scene in ("garden", "cathedral", "precipice"):
        pair = [composite(scene, variant) for variant in "AB"]
        if pair[0] == pair[1]:
            raise ValueError(f"No change in {scene}")
        for variant, drawing in zip("AB", pair):
            target = ROOT / scene / "seats" / f"{variant}.svg"
            if check:
                if target.read_text() != drawing:
                    raise SystemExit(f"Stale drawing {target}")
            else:
                target.write_text(drawing)
        print(f"{'Checked' if check else 'Printed'} {scene} A/B")


if __name__ == "__main__":
    main()
