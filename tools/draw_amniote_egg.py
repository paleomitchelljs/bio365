#!/usr/bin/env python3
"""Draw the amniote-egg stills for the Diapsida deck.

usage: python3 tools/draw_amniote_egg.py      writes diapsida/img/amniote-egg-*.svg

One schematic egg, cut open, in four states that the slide steps through: the embryo
and its yolk sac (shared with fish and amphibian eggs), then the amnion, the allantois and the chorion,
each added in red as it is named and grey once it has been named. Words are the
membrane's name and its job in two or three words; the rest is said.
"""
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 1240, 700
RED, INK, MUTED = '#c62828', '#3b3226', '#8a8174'
SHELL, SHELL_EDGE, ALBUMEN = '#f3ead8', '#8a7a5c', '#fdfaf2'
YOLK, YOLK_EDGE, EMB, EMB_EDGE = '#f6d36b', '#a8861f', '#e9b9a4', '#9a5a44'
AMN, ALL, CHOR = '#cfe3f5', '#f6d9b8', 'none'

ORDER = ['yolk', 'amnion', 'allantois', 'chorion']
TITLES = {'yolk': 'Embryo and yolk sac: shared by all vertebrate eggs',
          'amnion': 'Amnion: a fluid-filled sac around the embryo',
          'allantois': 'Allantois: waste storage and gas exchange',
          'chorion': 'Chorion: the outermost membrane, under the shell'}


def label(x, y, tx, ty, name, job, state, anchor='start'):
    col = RED if state == 'new' else INK
    sub = RED if state == 'new' else MUTED
    dx = 8 if anchor == 'start' else -8
    return (f'<line x1="{x}" y1="{y}" x2="{tx}" y2="{ty}" stroke="{col}" stroke-width="2"/>'
            f'<circle cx="{x}" cy="{y}" r="5" fill="{col}"/>'
            f'<text x="{tx + dx}" y="{ty + 4}" text-anchor="{anchor}" font-size="36" font-weight="700" fill="{col}">{name}</text>'
            f'<text x="{tx + dx}" y="{ty + 40}" text-anchor="{anchor}" font-size="26" fill="{sub}">{job}</text>')


def draw(k):
    n = ORDER.index(k)
    st = lambda m: None if ORDER.index(m) > n else ('new' if m == k else 'old')
    edge = lambda m, base: RED if st(m) == 'new' else base
    o = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="Helvetica, Arial, sans-serif">',
         f'<rect width="{W}" height="{H}" fill="#fff"/>',
         f'<text x="28" y="52" font-size="40" font-weight="700" fill="{INK}">{TITLES[k]}</text>']
    cx, cy = 620, 385
    # shell (always there: the amniote egg's shell is laid down by the oviduct, not by the embryo)
    o.append(f'<ellipse cx="{cx}" cy="{cy}" rx="300" ry="228" fill="{SHELL}" stroke="{SHELL_EDGE}" stroke-width="6"/>')
    o.append(f'<ellipse cx="{cx}" cy="{cy}" rx="288" ry="216" fill="{ALBUMEN}"/>')
    # chorion: just inside the shell
    if st('chorion'):
        o.append(f'<ellipse cx="{cx}" cy="{cy}" rx="272" ry="200" fill="none" stroke="{edge("chorion", "#7a5c9c")}" stroke-width="{7 if st("chorion") == "new" else 5}"/>')
    # yolk sac, below the embryo
    o.append(f'<circle cx="{cx - 40}" cy="{cy + 105}" r="88" fill="{YOLK}" stroke="{YOLK_EDGE}" stroke-width="3"/>')
    # allantois: a sac off the hindgut, to the right
    if st('allantois'):
        o.append(f'<path d="M{cx + 70},{cy - 10} C{cx + 100},{cy + 5} {cx + 120},{cy + 15} {cx + 140},{cy + 25}" stroke="{edge("allantois", "#b07a3c")}" stroke-width="14" fill="none"/>')
        o.append(f'<ellipse cx="{cx + 190}" cy="{cy + 55}" rx="72" ry="62" fill="{ALL}" stroke="{edge("allantois", "#b07a3c")}" stroke-width="{6 if st("allantois") == "new" else 3}"/>')
    # amnion around the embryo
    if st('amnion'):
        o.append(f'<ellipse cx="{cx}" cy="{cy - 70}" rx="140" ry="95" fill="{AMN}" stroke="{edge("amnion", "#4f7ea8")}" stroke-width="{6 if st("amnion") == "new" else 3}"/>')
    # embryo: a curled body with a head, and its stalk to the yolk
    o.append(f'<path d="M{cx - 40},{cy + 8} L{cx - 40},{cy + 30}" stroke="{EMB_EDGE}" stroke-width="10"/>')
    o.append(f'<path d="M{cx - 95},{cy - 60} C{cx - 100},{cy - 130} {cx + 10},{cy - 150} {cx + 60},{cy - 105} '
             f'C{cx + 100},{cy - 70} {cx + 85},{cy - 15} {cx + 40},{cy - 5} C{cx},{cy + 5} {cx - 30},{cy - 20} {cx - 20},{cy - 45} '
             f'C{cx + 20},{cy - 40} {cx + 40},{cy - 65} {cx + 25},{cy - 90} C{cx},{cy - 115} {cx - 60},{cy - 100} {cx - 60},{cy - 60} Z" '
             f'fill="{EMB}" stroke="{EMB_EDGE}" stroke-width="3"/>')
    o.append(f'<circle cx="{cx - 60}" cy="{cy - 105}" r="34" fill="{EMB}" stroke="{EMB_EDGE}" stroke-width="3"/>')
    o.append(f'<circle cx="{cx - 70}" cy="{cy - 110}" r="7" fill="{INK}"/>')
    # labels
    o.append(label(cx + 220, cy + 160, 960, 610, 'shell', '', 'old', 'start'))
    o.append(label(cx + 30, cy - 20, 270, 330, 'embryo', '', 'old', 'end'))
    o.append(label(cx - 100, cy + 140, 270, 560, 'yolk sac', 'food', 'new' if k == 'yolk' else 'old', 'end'))
    if st('amnion'):
        o.append(label(cx + 110, cy - 130, 960, 150, 'amnion', 'fluid around the embryo', st('amnion'), 'start'))
    if st('allantois'):
        o.append(label(cx + 230, cy + 80, 960, 470, 'allantois', 'waste · gas exchange', st('allantois'), 'start'))
    if st('chorion'):
        o.append(label(cx - 230, cy - 110, 270, 150, 'chorion', 'gas exchange', st('chorion'), 'end'))
    o.append('</svg>')
    return ''.join(o)


def main():
    for k in ORDER:
        out = os.path.join(ROOT, 'diapsida', 'img', f'amniote-egg-{k}.svg')
        open(out, 'w', encoding='utf-8').write(draw(k))
        print('  ', out)


if __name__ == '__main__':
    main()
