#!/usr/bin/env python3
"""Draw the neck-retraction stills for the Diapsida deck.

usage: python3 tools/draw_turtle_necks.py      writes diapsida/img/turtle-neck-*.svg

Two turtles side by side: a cryptodire seen from the side and a pleurodire seen from above,
in three states the slide steps through: both necks out, the cryptodire pulled in, both pulled
in. The neck is drawn as a chain of eight cervical vertebrae laid evenly along one curve, so
it keeps its length and bends smoothly: a vertical S in the cryptodire, with the head ending up
facing forward in the front opening of the shell; a sideways bend in the pleurodire, with the
head tucked along the front edge of the shell. Schematic, not a trace of any one specimen.
"""
import math, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 1240, 600
INK, MUTED, RED = '#3b3226', '#8a8174', '#c62828'
SHELL, SHELL_EDGE, SKIN, SKIN_EDGE, BONE, BONE_EDGE = '#d9c49b', '#6b5a3e', '#cdb889', '#6b5a3e', '#f6efe0', '#8a7a5c'


def catmull(pts, n=200):
    """Points along a smooth curve through pts (Catmull-Rom), then resampled by arc length."""
    p = [pts[0]] + pts + [pts[-1]]
    out = []
    for i in range(1, len(p) - 2):
        p0, p1, p2, p3 = p[i - 1], p[i], p[i + 1], p[i + 2]
        for k in range(40):
            t = k / 40
            t2, t3 = t * t, t * t * t
            out.append(tuple(0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2
                                    + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3) for j in (0, 1)))
    out.append(pts[-1])
    d = [0.0]
    for a, b in zip(out, out[1:]):
        d.append(d[-1] + math.dist(a, b))
    L = d[-1]
    res, j = [], 0
    for k in range(n + 1):
        s = L * k / n
        while j < len(d) - 2 and d[j + 1] < s:
            j += 1
        f = 0 if d[j + 1] == d[j] else (s - d[j]) / (d[j + 1] - d[j])
        res.append((out[j][0] + f * (out[j + 1][0] - out[j][0]), out[j][1] + f * (out[j + 1][1] - out[j][1])))
    return res, L


def neck(knots, scale=1.0):
    """A neck along the curve through knots: skin, eight vertebrae, and a head at the far end."""
    pts, L = catmull(knots)
    path = 'M' + ' L'.join(f'{x:.1f},{y:.1f}' for x, y in pts)
    o = [f'<path d="{path}" fill="none" stroke="{SKIN_EDGE}" stroke-width="{30 * scale + 4:.0f}" stroke-linecap="round" stroke-linejoin="round"/>',
         f'<path d="{path}" fill="none" stroke="{SKIN}" stroke-width="{30 * scale:.0f}" stroke-linecap="round" stroke-linejoin="round"/>']
    for v in range(8):
        i = int((v + 0.5) / 8 * (len(pts) - 1))
        (x0, y0), (x1, y1) = pts[max(0, i - 3)], pts[min(len(pts) - 1, i + 3)]
        ang = math.degrees(math.atan2(y1 - y0, x1 - x0))
        o.append(f'<rect x="{-9 * scale:.1f}" y="{-6 * scale:.1f}" width="{18 * scale:.1f}" height="{12 * scale:.1f}" rx="4" fill="{BONE}" stroke="{BONE_EDGE}" stroke-width="1.5" '
                 f'transform="translate({pts[i][0]:.1f},{pts[i][1]:.1f}) rotate({ang:.1f})"/>')
    (xa, ya), (xb, yb) = pts[-6], pts[-1]
    ang = math.degrees(math.atan2(yb - ya, xb - xa))
    o.append(f'<g transform="translate({xb:.1f},{yb:.1f}) rotate({ang:.1f}) scale({scale})">'
             f'<ellipse cx="26" cy="0" rx="36" ry="22" fill="{SKIN}" stroke="{SKIN_EDGE}" stroke-width="2.5"/>'
             f'<path d="M50,-8 L66,2 L50,10" fill="none" stroke="{SKIN_EDGE}" stroke-width="3" stroke-linejoin="round"/>'
             f'<circle cx="36" cy="-7" r="4.5" fill="{INK}"/></g>')
    return ''.join(o)


# cryptodire, side view: head to the left. Neck base is inside the shell, under the front of the carapace.
C_BASE = (300, 320)
C_OUT = [C_BASE, (250, 318), (200, 300), (160, 272), (128, 246)]
C_IN = [C_BASE, (330, 345), (322, 380), (292, 390), (272, 372), (258, 364)]
# pleurodire, from above: head to the left. Neck base is inside the shell at the front midline.
P_BASE = (900, 282)
P_OUT = [P_BASE, (850, 286), (790, 290), (730, 292), (680, 292)]
P_IN = [P_BASE, (860, 282), (838, 300), (848, 325), (880, 336), (896, 352), (876, 368), (846, 370)]


def cryptodire(retracted):
    o = [f'<text x="40" y="110" font-size="30" font-weight="700" fill="{INK}">Cryptodira</text>',
         f'<text x="40" y="142" font-size="24" fill="{MUTED}">side view · neck pulls straight back</text>']
    # legs and tail, then the neck (under the shell edge), then the shell over it
    o.append(f'<path d="M250,405 l-26,62 l38,0 z" fill="{SKIN}" stroke="{SKIN_EDGE}" stroke-width="2"/>')
    o.append(f'<path d="M500,405 l18,60 l36,-6 z" fill="{SKIN}" stroke="{SKIN_EDGE}" stroke-width="2"/>')
    o.append(f'<path d="M560,392 q34,6 46,24" fill="none" stroke="{SKIN_EDGE}" stroke-width="12" stroke-linecap="round"/>')
    o.append(neck(C_IN if retracted else C_OUT))
    o.append(f'<path d="M222,402 C232,190 548,170 580,402 Z" fill="{SHELL}" fill-opacity="{0.55 if retracted else 1}" stroke="{SHELL_EDGE}" stroke-width="3"/>')
    o.append(f'<rect x="230" y="402" width="344" height="18" rx="4" fill="{SHELL}" stroke="{SHELL_EDGE}" stroke-width="2.5"/>')
    if retracted:
        o.append(f'<text x="400" y="230" text-anchor="middle" font-size="22" fill="{SHELL_EDGE}">shell see-through</text>')
        o.append(f'<text x="420" y="520" text-anchor="middle" font-size="26" font-weight="700" fill="{RED}">a vertical S; head still faces forward</text>')
    return ''.join(o)


def pleurodire(retracted):
    o = [f'<text x="650" y="110" font-size="30" font-weight="700" fill="{INK}">Pleurodira</text>',
         f'<text x="650" y="142" font-size="24" fill="{MUTED}">from above · neck bends sideways</text>']
    for (x, y, dx, dy) in [(860, 205, -30, -40), (860, 395, -30, 40), (1065, 210, 30, -38), (1065, 390, 30, 38)]:
        o.append(f'<ellipse cx="{x + dx / 2}" cy="{y + dy / 2}" rx="26" ry="16" transform="rotate({math.degrees(math.atan2(dy, dx)):.0f} {x + dx / 2} {y + dy / 2})" fill="{SKIN}" stroke="{SKIN_EDGE}" stroke-width="2"/>')
    o.append(f'<path d="M1140,300 l40,0" stroke="{SKIN_EDGE}" stroke-width="12" stroke-linecap="round"/>')
    o.append(neck(P_IN if retracted else P_OUT))
    o.append(f'<ellipse cx="965" cy="300" rx="180" ry="128" fill="{SHELL}" fill-opacity="{0.55 if retracted else 1}" stroke="{SHELL_EDGE}" stroke-width="3"/>')
    if retracted:
        o.append(f'<text x="965" y="520" text-anchor="middle" font-size="26" font-weight="700" fill="{RED}">head tucked under the front edge</text>')
    return ''.join(o)


STATES = {'out': (False, False), 'crypto': (True, False), 'both': (True, True)}
TITLES = {'out': 'Necks out', 'crypto': 'Cryptodira: pull it straight back', 'both': 'Pleurodira: bend it to the side'}


def draw(k):
    c, p = STATES[k]
    return ''.join([f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="Helvetica, Arial, sans-serif">',
                    f'<rect width="{W}" height="{H}" fill="#fff"/>',
                    f'<text x="40" y="56" font-size="38" font-weight="700" fill="{INK}">{TITLES[k]}</text>',
                    f'<line x1="620" y1="90" x2="620" y2="560" stroke="#e2dccf" stroke-width="2"/>',
                    cryptodire(c), pleurodire(p), '</svg>'])


def main():
    for k in STATES:
        out = os.path.join(ROOT, 'diapsida', 'img', f'turtle-neck-{k}.svg')
        open(out, 'w', encoding='utf-8').write(draw(k))
        print('  ', out)


if __name__ == '__main__':
    main()
