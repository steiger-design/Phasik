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


def in_out(name, pal, boxfg=None):
    W, H = 760, 120
    body = f'<path d="{chamfer(1, 20, 250, 80, 10)}" fill="none" stroke="{pal["muted"]}" stroke-width="1.5" stroke-dasharray="5 5"/>'
    for i, t in enumerate(["SVG", "SHAPE", "TYPE"]):
        d, tw = text_path(PX, t, 13, 0, 0, 1.6)
        d, _ = text_path(PX, t, 13, 126 - tw / 2, 44 + i * 22, 1.6)
        body += f'<path d="{d}" fill="{boxfg or pal["chipfg"]}"/>'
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



# --- Landing page v2 (28.11.): centered pixel titles, hero frame, feature grid, pixel icons ---

PANEL = {"light": "#F6F8FA", "dark": "#151B23"}
INK = {"light": "#1F2328", "dark": "#F0F6FC"}
SOFT = {"light": "#59636E", "dark": "#9198A1"}


def title(name, lines, color, size=26, track=5.5, lead=1.55):
    """Centered Silkscreen title in one color that reads on light and dark GitHub."""
    widths = [text_path(PX, t, size, 0, 0, track)[1] for t in lines]
    W = round(max(widths)) + 4
    H = round(size * 0.9 + (len(lines) - 1) * size * lead) + 4
    body = ""
    for i, t in enumerate(lines):
        d, _ = text_path(PX, t, size, (W - widths[i]) / 2, size * 0.8 + 2 + i * size * lead, track)
        body += f'<path d="{d}" fill="{color}"/>'
    save(name, W, H, body, " ".join(lines).title())
    return W


def frame(name, top):
    """Phasik's output-frame corners, as a strip above or below the hero text."""
    W, H, L, t = 900, 40, 54, 4
    y = 0 if top else H - t
    body = ""
    for x0, sx in ((0, 1), (W, -1)):
        hx = x0 if sx == 1 else x0 - L
        vx = x0 if sx == 1 else x0 - t
        body += f'<rect x="{hx}" y="{y}" width="{L}" height="{t}" fill="{SIGNAL}"/>'
        body += f'<rect x="{vx}" y="{0}" width="{t}" height="{H}" fill="{SIGNAL}"/>'
    save(name, W, H, body, "")


# 16×16 pixel icons, drawn in code so they share one hand. '#' = signal, '+' = dimmed signal.
def grid():
    return [[" "] * 16 for _ in range(16)]


def put(g, x, y, c="#"):
    if 0 <= x < 16 and 0 <= y < 16:
        g[y][x] = c


def rect(g, x, y, w, h, c="#", fill=False):
    for yy in range(y, y + h):
        for xx in range(x, x + w):
            if fill or yy in (y, y + h - 1) or xx in (x, x + w - 1):
                put(g, xx, yy, c)


def disc(g, cx, cy, r, c="#"):
    for y in range(16):
        for x in range(16):
            if (x + .5 - cx) ** 2 + (y + .5 - cy) ** 2 <= r * r:
                put(g, x, y, c)


def line(g, x0, y0, x1, y1, c="#"):
    n = max(abs(x1 - x0), abs(y1 - y0), 1)
    for i in range(n + 1):
        put(g, round(x0 + (x1 - x0) * i / n), round(y0 + (y1 - y0) * i / n), c)


def icon_sources():
    g = grid()
    rect(g, 0, 1, 7, 7, "+", fill=True); rect(g, 0, 1, 7, 7)
    disc(g, 12.5, 4.5, 3.4)
    for i in range(6):
        line(g, 8 - i, 10 + i, 8 + i, 10 + i)
    return g


def icon_look():
    import random
    rnd, g = random.Random(7), grid()
    for y in range(16):
        for x in range(16):
            r = ((x + .5 - 8) ** 2 + (y + .5 - 8) ** 2) ** .5 / 7.5
            if r <= 1:
                p = 0.95 - 0.75 * r
                v = rnd.random()
                if v < p * 0.75:
                    put(g, x, y, "#")
                elif v < p:
                    put(g, x, y, "+")
    return g


def icon_motion():
    g = grid()
    disc(g, 11, 8, 4.2)
    for y, x0, x1 in ((5, 0, 5), (8, 2, 6), (11, 0, 5)):
        line(g, x0, y, x1, y, "+")
    put(g, 0, 8, "+")
    return g


def icon_randomize():
    g = grid()
    rect(g, 1, 1, 14, 14)
    put(g, 1, 1, " "); put(g, 14, 14, " "); put(g, 2, 2); put(g, 13, 13)
    for cx, cy in ((4, 4), (10, 4), (7, 7), (4, 10), (10, 10)):
        rect(g, cx, cy, 2, 2, fill=True)
    return g


def icon_stage():
    g = grid()
    for x, y, dx, dy in ((0, 0, 1, 1), (15, 0, -1, 1), (0, 15, 1, -1), (15, 15, -1, -1)):
        for i in range(4):
            put(g, x + dx * i, y); put(g, x, y + dy * i)
    rect(g, 5, 4, 6, 6, fill=True)
    line(g, 4, 12, 11, 12, "+"); line(g, 6, 13, 9, 13, "+")
    return g


def icon_export():
    g = grid()
    line(g, 1, 5, 1, 14); line(g, 1, 14, 10, 14); line(g, 10, 10, 10, 14); line(g, 1, 5, 5, 5)
    rect(g, 2, 6, 8, 8, "+", fill=True)
    line(g, 5, 10, 14, 1); line(g, 6, 10, 14, 2)
    line(g, 9, 1, 14, 1); line(g, 14, 1, 14, 6)
    line(g, 9, 2, 13, 2); line(g, 13, 2, 13, 6)
    return g


def icon_states():
    g = grid()
    rect(g, 1, 3, 6, 6, fill=True)
    disc(g, 11.5, 6, 3.2, "+")
    disc(g, 9, 11.5, 2.4, "+")
    for x, y in ((3, 12), (5, 14), (2, 15), (14, 12), (13, 15)):
        put(g, x, y)
    return g


def icon_photo():
    g = grid()
    rect(g, 0, 2, 16, 12)
    disc(g, 11.5, 5.5, 1.6)
    for i in range(5):
        line(g, 2 + i, 12 - i, 11 - i, 12 - i + i)
    line(g, 7, 8, 13, 12, "+"); line(g, 8, 8, 14, 12, "+")
    return g


def icon_loop():
    g = grid()
    for cx in (4.5, 11.5):
        for y in range(16):
            for x in range(16):
                d = ((x + .5 - cx) ** 2 + (y + .5 - 8) ** 2) ** .5
                if 2.2 <= d <= 3.9:
                    put(g, x, y)
    return g


def icon_component():
    g = grid()
    line(g, 5, 3, 1, 8); line(g, 1, 8, 5, 13)
    line(g, 10, 3, 14, 8); line(g, 14, 8, 10, 13)
    line(g, 9, 2, 6, 14, "+")
    return g


def icon_fonts():
    g = grid()
    line(g, 0, 14, 4, 2); line(g, 4, 2, 8, 14); line(g, 2, 9, 6, 9)
    line(g, 10, 7, 14, 7); line(g, 14, 7, 14, 14); line(g, 10, 14, 14, 14)
    line(g, 10, 10, 13, 10); line(g, 10, 10, 10, 14)
    return g


def icon_help():
    g = grid()
    rect(g, 1, 1, 14, 14)
    line(g, 5, 4, 10, 4); line(g, 11, 5, 11, 7); line(g, 8, 8, 10, 8); line(g, 8, 9, 8, 10)
    put(g, 8, 12); put(g, 4, 5)
    return g


def icon_blur():
    g = grid()
    for y in range(16):
        for x in range(16):
            d = ((x + .5 - 8) ** 2 + (y + .5 - 8) ** 2) ** .5
            if d < 3.5:
                put(g, x, y)
            elif d < 7.5 and (x + y) % 2 == 0:
                put(g, x, y, "+")
    return g


def pixels(g, x0, y0, px):
    out = ""
    for y, row in enumerate(g):
        for x, c in enumerate(row):
            if c != " ":
                op = "" if c == "#" else ' fill-opacity="0.42"'
                out += f'<rect x="{x0 + x * px}" y="{y0 + y * px}" width="{px}" height="{px}" fill="{SIGNAL}"{op}/>'
    return out


def small_icon(name, g):
    save(name, 32, 32, pixels(g, 0, 0, 2), "")


def card_shape(x, y, w, h, c, r):
    """Fase + Rundung: top-left and bottom-right cut, the other two rounded."""
    return (f"M{x + c},{y} H{x + w - r} Q{x + w},{y} {x + w},{y + r} V{y + h - c} L{x + w - c},{y + h}"
            f" H{x + r} Q{x},{y + h} {x},{y + h - r} V{y + c} Z")


FEATURES = [
    ("SOURCES", icon_sources, ["Your SVG, type or", "a basic shape."]),
    ("LOOK", icon_look, ["Dots, grain, brush,", "glow and fur."]),
    ("MOTION", icon_motion, ["Wind, force points", "and touch."]),
    ("RANDOMIZE", icon_randomize, ["New look, same shape.", "Roll again."]),
    ("STAGE", icon_stage, ["Formats, backgrounds,", "room and shadow."]),
    ("EXPORT", icon_export, ["PNG, SVG, video,", "Framer, preset."]),
]


def feature_grid(name, mode):
    W, cw, ch, gap, pad = 900, 236, 236, 46, 50
    rows, tline = 2, 64
    H = pad * 2 + rows * (ch + tline) + (rows - 1) * 34
    body = f'<rect width="{W}" height="{H}" fill="{PANEL[mode]}"/>'
    for i, (t, ico, txt) in enumerate(FEATURES):
        cx = pad + (i % 3) * (cw + gap)
        cy = pad + (i // 3) * (ch + tline + 34)
        body += f'<path d="{card_shape(cx, cy, cw, ch, 34, 12)}" fill="none" stroke="{SIGNAL}" stroke-width="1.5"/>'
        d, tw = text_path(PX, t, 17, 0, 0, 2.6)
        d, _ = text_path(PX, t, 17, cx + (cw - tw) / 2, cy + 50, 2.6)
        body += f'<path d="{d}" fill="{SIGNAL}"/>'
        body += pixels(ico(), cx + (cw - 112) / 2, cy + 82, 7)
        for k, ln in enumerate(txt):
            d, _ = text_path(MONO, ln, 14, cx + 2, cy + ch + 30 + k * 21, 0.2)
            body += f'<path d="{d}" fill="{SOFT[mode]}"/>'
    save(name, W, H, body, "Sources · Look · Motion · Randomize · Stage · Export")


button("btn-try.svg", "Try it live", SIGNAL, SIGNAL_TEXT, arrow="right")
TITLES = {
    "t-hero": ["A PARTICLE INSTRUMENT", "FOR DESIGNERS"],
    "t-move": ["SEE IT MOVE"],
    "t-made": ["MADE IN PHASIK"],
    "t-inout": ["SHAPE IN · ANYTHING OUT"],
    "t-can": ["EVERYTHING IT CAN DO"],
    "t-start": ["GET STARTED"],
    "t-next": ["PLANNED NEXT"],
    "t-build": ["BUILD FROM SOURCE"],
    "t-credits": ["CREDITS AND LICENSE"],
}
# One file per graphic: GitHub picks <picture> sources by the OS setting, not by the GitHub theme,
# so theme-switched images break when the two differ. Everything below reads on white and on dark.
widths = {}
button("btn-download.svg", "Download", "none", SIGNAL, stroke=SIGNAL, arrow="down")
badges("badges.svg", ["v0.1 beta", "MIT", "no account", "works offline", "DE · EN"], DARK)
in_out("in-out.svg", DARK, boxfg=SIGNAL)
feature_grid("features.svg", "dark")
for k, lines in TITLES.items():
    widths[k] = title(f"{k}.svg", lines, SIGNAL, size=34 if k == "t-hero" else 26)
frame("frame-top.svg", True)
frame("frame-bottom.svg", False)
for k, f in {"states": icon_states, "photo": icon_photo, "loop": icon_loop, "component": icon_component,
             "fonts": icon_fonts, "help": icon_help, "blur": icon_blur}.items():
    small_icon(f"i-{k}.svg", f())
for k, t in {"fur": "FUR", "growth": "GROWTH", "wind": "WIND", "combine": "ADD · SUBTRACT", "scan": "SCAN", "touch": "TYPE · TOUCH"}.items():
    label(f"l-{k}.svg", t)
print("title widths:", widths)
print("ok:", sorted(p.name for p in OUT.iterdir()))
