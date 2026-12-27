#!/usr/bin/env python3
"""Builds the Shukla Honda Prayagraj logo assets as font-independent SVG."""
import math, os, urllib.parse

RED = "#e4002b"
OUT = os.path.join(os.path.dirname(__file__), "..", "src", "assets")

# ---------------------------------------------------------------- letterforms
# Upright, cap-height 100, baseline y=100. Italic is applied as a group skew.
G = {
    "S": (62, "M62 0V25H25V38H62V100H0V75H37V62H0V0Z"),
    "H": (66, "M0 0H25V37H41V0H66V100H41V62H25V100H0Z"),
    "U": (66, "M0 0H25V75H41V0H66V100H0Z"),
    "K": (72, "M0 0H25V38L44 0H70L45 48L72 100H44L25 62V100H0Z"),
    "L": (56, "M0 0H25V75H56V100H0Z"),
    "A": (74, "M24 0H48L74 100H49L44 76H30L25 100H0Z M36 24L46 58H26Z"),
    "O": (72, "M36 0C56 0 72 16 72 50C72 84 56 100 36 100C16 100 0 84 0 50C0 16 16 0 36 0Z "
              "M36 25C28 25 25 33 25 50C25 67 28 75 36 75C44 75 47 67 47 50C47 33 44 25 36 25Z"),
    "N": (70, "M0 0H26L45 44V0H70V100H44L25 56V100H0Z"),
    "D": (70, "M0 0H38C58 0 70 18 70 50C70 82 58 100 38 100H0Z "
              "M25 25V75H36C43 75 45 66 45 50C45 34 43 25 36 25Z"),
    "P": (64, "M0 0H38C56 0 64 12 64 32C64 52 56 64 38 64H25V100H0Z "
              "M25 24V40H34C38 40 39 37 39 32C39 27 38 24 34 24Z"),
    "R": (68, "M0 0H38C56 0 64 12 64 32C64 46 59 56 49 61L68 100H40L25 66V100H0Z "
              "M25 24V42H34C38 42 39 38 39 32C39 26 38 24 34 24Z"),
    "Y": (68, "M0 0H27L34 34L41 0H68L47 58V100H21V58Z"),
    "G": (72, "M36 0C16 0 0 16 0 50C0 84 16 100 36 100C56 100 72 86 72 58V46H38V66H47"
              "C46 72 42 75 36 75C28 75 25 67 25 50C25 33 28 25 36 25C42 25 45 28 46 34H71C69 12 55 0 36 0Z"),
    "J": (58, "M33 0H58V68C58 90 46 100 28 100C10 100 0 90 0 70V62H24V68C24 74 26 76 29 76"
              "C32 76 33 74 33 68Z"),
    " ": (30, ""),
}
SKEW = 12.0
SHIFT = 100 * math.tan(math.radians(SKEW))


def metrics(text, tracking):
    adv = sum(G[c][0] for c in text) + tracking * (len(text) - 1)
    return adv, adv + SHIFT


def word(text, x, y, cap, tracking, fill, width=None, rule="evenodd"):
    """Place a word: top-left of its ink box at (x, y), given cap height."""
    adv, bbox = metrics(text, tracking)
    sx = (width / bbox) if width else cap / 100.0
    sy = cap / 100.0
    parts = [f'<g fill="{fill}" fill-rule="{rule}" transform="translate({x:.2f} {y:.2f}) '
             f'scale({sx:.5f} {sy:.5f}) skewX(-{SKEW}) translate({SHIFT:.2f} 0)">']
    cx = 0.0
    for ch in text:
        w, d = G[ch]
        if d:
            parts.append(f'<path transform="translate({cx:.2f} 0)" d="{d}"/>')
        cx += w + tracking
    parts.append("</g>")
    return "".join(parts), bbox * sx


# ---------------------------------------------------------------------- wing
# Honda-style wing: four separated feathers + a curl, built by offsetting
# sampled centrelines so the negative-space gaps stay clean at any size.
def _poly(pts):
    return "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in pts) + "Z"


def _blade(bx, by, tx, ty, t, bow, n=13, taper=2.4):
    dx, dy = tx - bx, ty - by
    L = math.hypot(dx, dy)
    cx, cy = (bx + tx) / 2 + (dy / L) * bow, (by + ty) / 2 - (dx / L) * bow
    up, lo = [], []
    for i in range(n + 1):
        s = i / n
        u = 1 - s
        x = u * u * bx + 2 * u * s * cx + s * s * tx
        y = u * u * by + 2 * u * s * cy + s * s * ty
        ddx = 2 * u * (cx - bx) + 2 * s * (tx - cx)
        ddy = 2 * u * (cy - by) + 2 * s * (ty - cy)
        dl = math.hypot(ddx, ddy) or 1
        nx, ny = ddy / dl, -ddx / dl
        h = (t / 2) * (1 - s ** taper)
        up.append((x + nx * h, y + ny * h))
        lo.append((x - nx * h, y - ny * h))
    return _poly(up + lo[::-1])


def _curl(cx, cy, r, t, a0, a1, n=17):
    out, back = [], []
    for i in range(n + 1):
        s = i / n
        a = math.radians(a0 + (a1 - a0) * s)
        h = (t / 2) * (math.sin(math.pi * s) ** 0.42)
        co, si = math.cos(a), math.sin(a)
        out.append((cx + (r + h) * co, cy + (r + h) * si))
        back.append((cx + (r - h) * co, cy + (r - h) * si))
    return _poly(out + back[::-1])


WING = [
    _blade(27, 33, 128, 1, 11.5, 5.0),      # top feather, longest
    _blade(19, 51, 112, 22, 11.0, 4.4),
    _blade(13, 69, 94, 43, 10.5, 3.8),
    _blade(12, 86, 74, 64, 9.5, 3.0),
    _curl(41, 62, 30, 12.0, -96, -266),     # left hook wrapping the bases
    _blade(30, 95, 96, 79, 10.0, 2.2),      # lower blade
]


def wing(x, y, w, fill=RED):
    s = w / 128.0
    d = " ".join(WING)
    return f'<path fill="{fill}" transform="translate({x:.2f} {y:.2f}) scale({s:.5f})" d="{d}"/>'


# ------------------------------------------------------- horizontal wordmark
def horizontal():
    VB_W, VB_H = 508.0, 102.0
    TEXT_X, TEXT_W = 133.0, 375.0
    p = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {VB_W} {VB_H}" '
         f'width="{VB_W}" height="{VB_H}" role="img" aria-label="Shukla Honda Prayagraj">']
    p.append(wing(0, 0, 127))
    main, _ = word("SHUKLA HONDA", TEXT_X, 30.0, 38.0, 5, "#ffffff", width=TEXT_W)
    p.append(main)
    # PRAYAGRAJ flanked by rules, optically centred under the wordmark
    sub_cap = 15.4
    _, sub_w = metrics("PRAYAGRAJ", 100)
    sub_w *= sub_cap / 100.0
    cx = TEXT_X + TEXT_W / 2
    sub_x = cx - sub_w / 2
    sub, _ = word("PRAYAGRAJ", sub_x, 78.0, sub_cap, 100, RED)
    p.append(sub)
    ry = 85.4
    p.append(f'<g fill="{RED}"><rect x="{TEXT_X}" y="{ry-1.6:.2f}" width="{sub_x-11-TEXT_X:.2f}" height="3.2" rx="1.6"/>'
             f'<rect x="{sub_x+sub_w+11:.2f}" y="{ry-1.6:.2f}" width="{VB_W-(sub_x+sub_w+11):.2f}" height="3.2" rx="1.6"/></g>')
    p.append("</svg>")
    return "".join(p)


# ------------------------------------------------------------- circular badge
def badge(transparent=False):
    S = 200.0
    p = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {S} {S}" width="{S}" height="{S}" '
         f'role="img" aria-label="Shukla Honda Prayagraj">']
    if not transparent:
        p.append(f'<rect width="{S}" height="{S}" fill="#000000"/>')
    p.append(f'<circle cx="100" cy="100" r="90" fill="{RED}"/>')
    p.append('<circle cx="100" cy="100" r="81.5" fill="#ffffff"/>')
    # wing, centred in the upper half
    p.append(wing(63, 37, 74))
    # red banner behind SHUKLA
    p.append(f'<path fill="{RED}" d="M40 98H165L157 126H32Z"/>')
    sh, _ = word("SHUKLA", 48, 103.5, 17.0, 5, "#ffffff", width=104)
    p.append(sh)
    # HONDA
    hn, _ = word("HONDA", 100 - 106 / 2, 129.5, 19.0, 6, RED, width=106)
    p.append(hn)
    # — PRAYAGRAJ — sized to stay inside the white disc at this height
    pw = 74.0
    pc = pw / (metrics("PRAYAGRAJ", 105)[1] / 100.0)
    px = 100 - pw / 2
    pr, _ = word("PRAYAGRAJ", px, 152.0, pc, 105, RED)
    p.append(pr)
    ry = 152.0 + pc / 2
    p.append(f'<g fill="{RED}"><rect x="{px-16:.2f}" y="{ry-1.1:.2f}" width="11.5" height="2.2" rx="1.1"/>'
             f'<rect x="{px+pw+4.5:.2f}" y="{ry-1.1:.2f}" width="11.5" height="2.2" rx="1.1"/></g>')
    p.append("</svg>")
    return "".join(p)


def write(name, svg):
    path = os.path.join(OUT, name)
    with open(path, "w") as f:
        f.write(svg)
    print(f"{name}: {len(svg)} bytes")
    return svg


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    write("logo-horizontal.svg", horizontal())
    b = write("logo-mark.svg", badge())
    # SVG favicon payload inlined into index.html
    print("favicon data uri bytes:", len(urllib.parse.quote(b, safe="")))
