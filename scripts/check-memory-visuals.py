#!/usr/bin/env python3
"""Check the bilingual memory-article palette and cache-safe assets."""
import hashlib
import struct
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "public/articles/agent-memory-current-decisions"
SVG = "{http://www.w3.org/2000/svg}"
PAPER, PANEL = "#E8EDF3", "#F7F9FC"


def luminance(color):
    rgb = [int(color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    linear = [v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in rgb]
    return sum(v * weight for v, weight in zip(linear, (0.2126, 0.7152, 0.0722)))


def contrast(a, b):
    light, dark = sorted((luminance(a), luminance(b)), reverse=True)
    return (light + 0.05) / (dark + 0.05)


assert contrast("#000000", "#FFFFFF") == 21
assert contrast(PAPER, PAPER) == 1
assert contrast(PAPER, "#0A0A0A") >= 3, "Canvas must separate from the site's dark background"
ratios = []
for lang in ("es", "en"):
    for name in (f"cover-{lang}.svg", f"nota-obsoleta-{lang}.svg", f"contrastar-antes-de-actuar-{lang}.svg"):
        tree = ET.parse(ASSETS / name).getroot()
        assert tree.get("role") == "img" and (tree.get("aria-label") or tree.get("aria-labelledby")), name
        assert tree.find(SVG + "rect").get("fill") == PAPER, name
        for node in tree.iter(SVG + "text"):
            color = node.get("fill")
            assert color and len(color) == 7 and color.startswith("#"), f"Explicit text color: {name}"
            ratio = min(contrast(color, PAPER), contrast(color, PANEL))
            assert ratio >= 4.5, f"Low text contrast: {name}: {node.text}: {ratio:.2f}"
            ratios.append(ratio)

    flow = ET.parse(ASSETS / f"contrastar-antes-de-actuar-{lang}.svg").getroot()
    assert {n.get("cy"): n.get("fill") for n in flow.iter(SVG + "circle")} == {
        "332": "#006B64", "484": "#C41E3A", "636": "#805500"
    }, "Keep evidence, conflict, and unknown outcomes distinct; labels also remain required"

    png = (ASSETS / f"cover-{lang}.png").read_bytes()
    assert png[:8] == b"\x89PNG\r\n\x1a\n" and struct.unpack(">II", png[16:24]) == (1200, 630)
    article = (ROOT / f"src/content/articles/agent-memory-current-decisions-{lang}.md").read_text()
    for name in (f"cover-{lang}.png", f"nota-obsoleta-{lang}.svg", f"contrastar-antes-de-actuar-{lang}.svg"):
        source = ASSETS / name
        digest = hashlib.sha256(source.read_bytes()).hexdigest()[:12]
        versioned = f"{source.stem}-{digest}{source.suffix}"
        assert (ASSETS / versioned).read_bytes() == source.read_bytes(), versioned
        assert f"/articles/agent-memory-current-decisions/{versioned}" in article, versioned
print(f"PASS: 6 bilingual SVGs, two 1200x630 PNGs, versioned media; minimum text contrast {min(ratios):.2f}:1")
