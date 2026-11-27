#!/usr/bin/env python3
"""Generates the README graphics in .github/readme/ (buttons, headings, badges, In·Out strip).

Text is converted to outlines (Silkscreen + IBM Plex Mono from vendor/fonts), because GitHub
renders README images without web fonts. Needs: pip install fonttools brotli
Run from the repo root:  python3 tools/readme-assets.py
"""
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

OUT = Path(".github/readme")
OUT.mkdir(parents=True, exist_ok=True)
PX = TTFont("vendor/fonts/silkscreen-latin-400-normal.woff2")
MONO = TTFont("vendor/fonts/ibm-plex-mono-latin-500-normal.woff2")

SIGNAL, SIGNAL_TEXT = "#E8461E", "#FFF4EE"
LIGHT = {"bg": "#1A1816", "fg": "#ECE6DB", "line": "#1A1816", "muted": "#77716A", "chip": "#E6E1D8", "chipfg": "#1A1816"}
DARK = {"bg": "#ECE6DB", "fg": "#1A1816", "line": "#ECE6DB", "muted": "#8C857A", "chip": "#2A2724", "chipfg": "#ECE6DB"}


def text_path(font, s, size, x=0, y=0, track=0):
    """Returns (svg path d, advance width) for a string at a font size, baseline at y."""
    cmap, gs = font.getBestCmap(), font.getGlyphSet()
    upm = font["head"].unitsPerEm
    k = size / upm
    pen = SVGPathPen(gs)
    cx = 0.0
    for ch in s:
        g = cmap.get(ord(ch)) or cmap.get(ord("?"))
        tp = TransformPen(pen, (k, 0, 0, -k, x + cx, y))
        gs[g].draw(tp)
        cx += gs[g].width * k + track
    return pen.getCommands(), cx - track


def chamfer(x, y, w, h, c):
    """Phasik's cut-corner shape (top-right and bottom-left cut)."""
    return f"M{x},{y} H{x + w - c} L{x + w},{y + c} V{y + h} H{x + c} L{x},{y + h - c} Z"


def save(name, w, h, body, title):
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n'
    (OUT / name).write_text(svg)


def button(name, label, fill, fg, stroke=None, arrow=None):
    size, padx, h = 15, 26, 48
    _, tw = text_path(MONO, label, size, 0, 0, 0.4)
    aw = 26 if arrow else 0
    w = round(tw + aw + 2 * padx)
    d, _ = text_path(MONO, label, size, padx, h / 2 + size * 0.36, 0.4)
    shape = f'<path d="{chamfer(1, 1, w - 2, h - 2, 9)}" fill="{fill}"' + (f' stroke="{stroke}" stroke-width="1.5"' if stroke else "") + "/>"
    ax, ay = padx + tw + 12, h / 2
    arr = ""
    if arrow == "right":
        arr = f'<path d="M{ax},{ay} H{ax + 13} M{ax + 8},{ay - 5} L{ax + 13},{ay} L{ax + 8},{ay + 5}" fill="none" stroke="{fg}" stroke-width="1.8"/>'
    elif arrow == "down":
        arr = f'<path d="M{ax + 6},{ay - 7} V{ay + 6} M{ax + 1},{ay + 1} L{ax + 6},{ay + 6} L{ax + 11},{ay + 1}" fill="none" stroke="{fg}" stroke-width="1.8"/>'
    save(name, w, h, shape + f'<path d="{d}" fill="{fg}"/>' + arr, label)


def heading(name, label):
    size, h = 18, 34
    d, tw = text_path(PX, label, size, 44, 24, 2.2)
    w = round(44 + tw + 2)
    save(name, w, h, f'<rect x="0" y="16" width="30" height="2" fill="{SIGNAL}"/><path d="{d}" fill="{SIGNAL}"/>', label.title())


def label(name, text):
    size, h = 14, 22
    d, tw = text_path(PX, text, size, 0, 17, 1.6)
    save(name, round(tw + 1), h, f'<path d="{d}" fill="{SIGNAL}"/>', text.title())


def badges(name, items, pal):
    size, padx, h, gap = 12, 12, 26, 8
    x, body = 0, ""
    for t in items:
        _, tw = text_path(MONO, t, size, 0, 0, 0.3)
        w = tw + 2 * padx
        d, _ = text_path(MONO, t, size, x + padx, h / 2 + size * 0.36, 0.3)
        body += f'<path d="{chamfer(x, 0, w, h, 6)}" fill="{pal["chip"]}"/><path d="{d}" fill="{pal["chipfg"]}"/>'
        x += w + gap
    save(name, round(x - gap), h, body, " · ".join(items))


def in_out(name, pal):
    W, H = 760, 120
    body = f'<path d="{chamfer(1, 20, 250, 80, 10)}" fill="none" stroke="{pal["muted"]}" stroke-width="1.5" stroke-dasharray="5 5"/>'
    for i, t in enumerate(["SVG", "SHAPE", "TYPE"]):
        d, tw = text_path(PX, t, 13, 0, 0, 1.6)
        d, _ = text_path(PX, t, 13, 126 - tw / 2, 44 + i * 22, 1.6)
        body += f'<path d="{d}" fill="{pal["chipfg"]}"/>'
    body += f'<path d="M278,60 H330" stroke="{SIGNAL}" stroke-width="2.5"/><path d="M322,52 L332,60 L322,68" fill="none" stroke="{SIGNAL}" stroke-width="2.5"/>'
    x, y = 360, 22
    for t in ["PNG", "SVG", "MP4", "WEBM", "FRAMER", "PRESET"]:
        _, tw = text_path(PX, t, 12, 0, 0, 1.4)
        w = tw + 26
        if x + w > W:
            x, y = 360, y + 42
        d, _ = text_path(PX, t, 12, x + 13, y + 22, 1.4)
        body += f'<path d="{chamfer(x, y, w, 34, 7)}" fill="{pal["chip"]}"/><path d="{d}" fill="{pal["chipfg"]}"/>'
        x += w + 8
    d, tw = text_path(MONO, "in", 11, 0, 0)
    body += f'<path d="{text_path(MONO, "in", 11, 1, 12)[0]}" fill="{pal["muted"]}"/><path d="{text_path(MONO, "out", 11, 360, 12)[0]}" fill="{pal["muted"]}"/>'
    save(name, W, H, body, "In: SVG, shape, type. Out: PNG, SVG, MP4, WebM, Framer, preset")


button("btn-try.svg", "Try it live", SIGNAL, SIGNAL_TEXT, arrow="right")
for mode, pal in (("light", LIGHT), ("dark", DARK)):
    button(f"btn-download-{mode}.svg", "Download", "none", pal["line"], stroke=pal["line"], arrow="down")
    badges(f"badges-{mode}.svg", ["v0.1 beta", "MIT", "no account", "works offline", "DE · EN"], pal)
    in_out(f"in-out-{mode}.svg", pal)
heading("h-states.svg", "ONE SHAPE, MANY STATES")
heading("h-inout.svg", "IN · OUT")
heading("h-start.svg", "GET STARTED")
for k, t in {"fur": "FUR", "growth": "GROWTH", "wind": "WIND", "glow": "GLOW", "glitch": "GLITCH", "touch": "TOUCH", "randomize": "RANDOMIZE"}.items():
    label(f"l-{k}.svg", t)
print("ok:", sorted(p.name for p in OUT.iterdir()))
