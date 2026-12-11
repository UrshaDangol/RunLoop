"""Build Runloop wordmark and lockups.

- Converts "Runloop" set in Barlow Semi Condensed Bold to outline paths
  (so it renders the same everywhere, no font needed).
- For every icon in brand/logo-*/ (concept-N-icon.svg / -icon-dark.svg) it writes
  a transparent lockup: concept-N-lockup.svg (ink text) and
  concept-N-lockup-dark.svg (off-white text, for dark backgrounds).

Usage: python build.py path/to/BarlowSemiCondensed-Bold.ttf
Needs: fonttools.
"""
import re, sys, pathlib
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

INK, PAPER = "#1D1D1D", "#F3F4EF"
HERE = pathlib.Path(__file__).parent
WORD = "Runloop"
TRACK = 10  # extra letter spacing, font units
DESC = 186  # depth of the "p" below the baseline, font units


def wordmark_path(font_file):
    font = TTFont(font_file)
    gs, cmap, hmtx = font.getGlyphSet(), font.getBestCmap(), font["hmtx"]
    cap = font["OS/2"].sCapHeight
    pen = SVGPathPen(gs)
    x = 0
    for ch in WORD:
        name = cmap[ord(ch)]
        # flip y: font y-up -> svg y-down, baseline at y=cap
        gs[name].draw(TransformPen(pen, (1, 0, 0, -1, x, cap)))
        x += hmtx[name][0] + TRACK
    return pen.getCommands(), x - TRACK, cap


def inner(svg_text):
    m = re.search(r"<svg[^>]*>(.*)</svg>", svg_text, re.S)
    return m.group(1).strip()


def main(font_file):
    d, width, cap = wordmark_path(font_file)
    (HERE / "wordmark").mkdir(exist_ok=True)
    for name, fill in (("runloop-wordmark.svg", INK), ("runloop-wordmark-light.svg", PAPER)):
        (HERE / "wordmark" / name).write_text(
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -20 {width} {cap + DESC + 40}">'
            f'<path fill="{fill}" d="{d}"/></svg>\n')

    # Lockup: 512 icon, wordmark cap height = 46% of icon, centred vertically.
    s = 512 * 0.46 / cap
    gap = 120
    W = 512 + gap + width * s
    ty = (512 - cap * s) / 2
    n = 0
    for icon in sorted(HERE.glob("logo-*/concept-*-icon.svg")):
        for dark in (False, True):
            src = icon.with_name(icon.stem + ("-dark" if dark else "") + ".svg")
            if not src.exists():
                continue
            fill = PAPER if dark else INK
            out = icon.with_name(icon.stem.replace("-icon", "-lockup") + ("-dark" if dark else "") + ".svg")
            out.write_text(
                f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W:.0f} 512">'
                f'<svg width="512" height="512" viewBox="0 0 512 512">{inner(src.read_text())}</svg>'
                f'<path fill="{fill}" transform="translate({512 + gap} {ty:.1f}) scale({s:.4f})" d="{d}"/>'
                f'</svg>\n')
            n += 1
    print(f"wordmark {width}x{cap} units; {n} lockups written")


if __name__ == "__main__":
    main(sys.argv[1])
