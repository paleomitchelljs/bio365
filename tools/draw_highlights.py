#!/usr/bin/env python3
"""Draw the animated SVG diagrams of the highlights deck.

usage: python3 tools/draw_highlights.py      writes highlights/img/cat-jaw.svg, heart-bird.svg, heart-mammal.svg

The animation is SMIL, inside each file, so it runs in a plain <img>.
"""
import math, os
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'highlights', 'img')
INK, BONE, SHADE, DENT = '#4a4034', '#f1e8d4', '#ddcfae', '#a9cbe6'
PINK, RED = '#eeb4ab', '#c8372d'
HALO = ' stroke="#5c1611" stroke-width="3" paint-order="stroke"'
F = 'font-family="Helvetica, Arial, sans-serif"'


def write(name, w, h, body):
    s = f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" {F}><rect width="{w}" height="{h}" fill="#fff"/>{body}</svg>'
    open(os.path.join(OUT, name), 'w', encoding='utf-8').write(s)
    if name == 'cat-jaw.svg':  # the Mammalia deck shows it too
        open(os.path.join(os.path.dirname(os.path.dirname(OUT)), 'mammalia', 'img', name), 'w', encoding='utf-8').write(s)


def path(d, fill='none', stroke=INK, sw=4, extra=''):
    return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="round" {extra}/>'


# ------------------------------------------------------------------ cat jaw
J = (548, 472)      # jaw joint
OPEN, N, DUR = 32, 24, 3.6


def gape(t):        # 0 closed, 1 open; held a moment at each end
    c = (1 - math.cos(2 * math.pi * t)) / 2
    return min(1, max(0, (c - 0.06) / 0.88))


G = [gape(i / N) for i in range(N + 1)]


def turn(p, g):
    a = math.radians(OPEN * g)
    x, y = p[0] - J[0], p[1] - J[1]
    return (J[0] + x * math.cos(a) - y * math.sin(a), J[1] + x * math.sin(a) + y * math.cos(a))


def mix(a, b, t):
    v = [round(int(a[i:i + 2], 16) * (1 - t) + int(b[i:i + 2], 16) * t) for i in (1, 3, 5)]
    return '#%02x%02x%02x' % tuple(v)


def anim(attr, vals):
    return f'<animate attributeName="{attr}" dur="{DUR}s" repeatCount="indefinite" values="{";".join(vals)}"/>'


def muscle(shape, closer=True, sw=3):
    """shape(g) gives the outline and the fibres at gape g"""
    ds, fs = zip(*[shape(g) for g in G])
    col = [mix(PINK, RED, (1 - g) if closer else g) for g in G]
    return (f'<path d="{ds[0]}" fill="{col[0]}" fill-opacity=".93" stroke="#8e2f28" stroke-width="3" stroke-linejoin="round">{anim("d", ds)}{anim("fill", col)}</path>'
            f'<path d="{fs[0]}" fill="none" stroke="#8e2f28" stroke-opacity=".55" stroke-width="{sw}">{anim("d", fs)}</path>')


P = lambda p: f'{p[0]:.1f},{p[1]:.1f}'


def fan(ori, ins):
    """a sheet from fixed points ori to points ins on the dentary"""
    def shape(g):
        m = [turn(p, g) for p in ins]
        d = 'M' + P(ori[0]) + 'C' + ' '.join(P(p) for p in ori[1:]) + 'L' + ' L'.join(P(p) for p in reversed(m)) + 'Z'
        n = 8
        f = ''
        for k in range(1, n):
            t = k / n
            b = [(1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t * t * (1 - t), t ** 3]
            o = tuple(sum(b[i] * ori[i][c] for i in range(4)) for c in (0, 1))
            e = tuple(m[0][c] * (1 - t) + m[-1][c] * t for c in (0, 1))
            f += f'M{P(o)}L{P(e)}'
        return d, f
    return shape


def digastric(g):
    a = (392, 545)
    b, c = turn((830, 702), g), turn((930, 712), g)
    k, k2 = (560, 690 + 60 * g), (560, 755 + 60 * g)
    return (f'M{P(a)}Q{P(k)} {P(b)}L{P(c)}Q{P(k2)} {P(a)}Z', f'M{P(a)}Q{P((560, 722 + 60 * g))} {P(((b[0] + c[0]) / 2, (b[1] + c[1]) / 2))}')


def label(x, y, t, to=None, anchor='start', col=INK, size=38):
    s = ''
    if to:
        s = f'<path d="M{to[0]},{to[1]}L{to[2]},{to[3]}" stroke="{col}" stroke-width="3"/><circle cx="{to[2]}" cy="{to[3]}" r="6" fill="{col}"/>'
    return s + f'<text x="{x}" y="{y}" font-size="{size}" font-weight="700" fill="{col}" text-anchor="{anchor}"{HALO if col == "#fff" else ""}>{t}</text>'


def tooth(pts):
    return path('M' + ' L'.join(f'{x},{y}' for x, y in pts) + 'Z', '#fffdf5', INK, 3)


def cat():
    b = ''
    # braincase, occiput, orbit wall
    b += path('M1080,300 C1010,215 900,150 760,128 C600,104 420,130 300,205 C240,243 206,290 206,330 C214,372 236,400 250,428 C226,452 228,496 262,502 C290,508 306,490 318,478 L560,470 L900,500 Z', BONE)
    b += path('M318,478 C306,540 350,574 408,568 C462,562 482,520 474,478 Z', SHADE)          # bulla
    b += path('M706,520 C640,470 610,430 620,360 C640,270 720,215 800,262 C860,300 905,420 900,515 Z', SHADE, 'none', 0)   # temporal fossa in shadow
    b += f'<ellipse cx="437" cy="488" rx="21" ry="25" fill="#6b5d48" stroke="{INK}" stroke-width="3"/>'   # ear opening
    # temporalis, deep to the arch
    b += muscle(fan([(300, 322), (330, 160), (640, 130), (745, 262)], [(604, 318), (640, 296), (690, 350)]))
    # dentary
    d = ('M530,470 C530,456 566,456 570,474 C590,440 594,400 590,350 C588,310 616,282 648,296 C700,330 742,440 800,548 '
         'L1150,566 C1180,566 1226,566 1234,580 C1240,630 1226,680 1180,700 C1100,726 900,722 760,690 C700,676 640,652 600,640 C560,632 540,616 548,596 C566,590 570,560 552,500 Z')
    jaw = tooth([(1172, 566), (1196, 470), (1212, 436), (1222, 480), (1226, 568)])
    jaw += tooth([(830, 552), (848, 505), (874, 524), (900, 500), (930, 556)]) + tooth([(940, 556), (962, 515), (990, 558)]) + tooth([(1000, 558), (1020, 522), (1046, 560)])
    jaw += path(d, DENT)
    jaw += '<text x="985" y="654" font-size="42" font-weight="700" fill="#1d4f7a">dentary</text>'
    rot = ';'.join(f'{OPEN * g:.2f} {J[0]} {J[1]}' for g in G)
    b += f'<g>{jaw}<animateTransform attributeName="transform" type="rotate" dur="{DUR}s" repeatCount="indefinite" values="{rot}"/></g>'
    # digastric
    b += muscle(digastric, closer=False)
    # upper teeth, then face and zygomatic arch, over the dentary
    b += tooth([(1128, 520), (1140, 610), (1166, 694), (1184, 610), (1190, 520)])
    b += tooth([(1208, 520), (1214, 570), (1226, 578), (1236, 522)])
    b += tooth([(862, 515), (876, 572), (900, 560), (930, 606), (962, 566), (990, 574), (1000, 515)]) + tooth([(1006, 515), (1026, 570), (1038, 576), (1074, 515)])
    face = ('M900,170 C990,205 1060,260 1090,300 C1130,330 1180,350 1196,372 C1222,400 1236,450 1244,490 C1248,512 1244,530 1234,532 L860,528 '
            'C780,506 700,470 640,462 C610,458 590,456 572,456 C566,474 536,480 520,462 C510,440 520,412 545,404 C600,396 690,404 770,424 C776,404 782,386 796,374 C808,392 816,410 830,428 '
            'C850,444 880,452 910,450 C986,446 1030,396 1020,330 C1010,268 950,224 880,232 C858,238 846,262 838,300 C822,276 818,236 828,204 C850,184 876,172 900,170 Z')
    b += path(face, BONE)
    b += path('M1196,372 C1170,400 1168,450 1200,480 C1216,470 1232,470 1240,474 C1232,430 1216,395 1196,372 Z', '#6b5d48', INK, 3)   # nasal opening
    b += f'<ellipse cx="1062" cy="430" rx="10" ry="15" fill="#6b5d48"/>'
    # masseter, over the arch and the dentary
    b += muscle(fan([(610, 452), (700, 450), (780, 490), (880, 520)], [(570, 612), (640, 648), (745, 672)]))
    # jaw joint
    b += f'<circle cx="{J[0]}" cy="{J[1]}" r="17" fill="none" stroke="#1b7a4b" stroke-width="7"/>'
    # ear bones
    b += f'<circle cx="431" cy="484" r="7" fill="#f3c622" stroke="{INK}" stroke-width="2"/><circle cx="443" cy="495" r="6" fill="#f58a1f" stroke="{INK}" stroke-width="2"/>'
    # labels
    b += label(490, 250, 'temporalis', anchor='middle', col='#fff', size=36)
    b += label(672, 590, 'masseter', anchor='middle', col='#fff', size=36)
    b += label(330, 850, 'digastric', (400, 812, 452, 612), 'middle', '#8e2f28')
    b += label(250, 690, 'squamosal–', anchor='middle', col='#1b7a4b') + label(250, 734, 'dentary joint', (300, 654, 534, 484), 'middle', '#1b7a4b')
    b += label(140, 560, 'malleus', anchor='middle') + label(140, 602, '+ incus', (214, 546, 430, 490), 'middle')
    b += f'<text x="1400" y="60" font-size="38" font-weight="700" fill="{RED}" text-anchor="end">red = shortening</text>'
    write('cat-jaw.svg', 1430, 1010, b)


# ------------------------------------------------------------------ hearts
BLUE, HOT = '#3f6fb5', '#d2402f'


def heart(kind):
    bird = kind == 'bird'
    b = ''
    def vessel(d, col, w=44):
        return path(d, 'none', '#fff', w + 16) + path(d, 'none', '#3a332a', w + 6) + path(d, 'none', col, w)
    vena = 'M150,800 L150,420 Q150,385 190,385 L275,385'
    pulA = 'M345,505 L362,330 Q362,170 300,150'
    pulV = 'M590,150 Q610,390 540,390 L500,390'
    aorta = ('M445,505 L432,320 Q426,236 340,236 L130,236 Q62,236 62,310 L62,800' if bird else
             'M445,505 L432,320 Q440,236 530,236 L640,236 Q712,236 712,310 L712,800')
    # lungs and body
    b += f'<rect x="170" y="56" width="450" height="120" rx="58" fill="#f3d4d4" stroke="{INK}" stroke-width="4"/>'
    b += f'<rect x="30" y="772" width="720" height="96" rx="30" fill="#efe6d2" stroke="{INK}" stroke-width="4"/>'
    b += vessel(vena, BLUE) + vessel(pulV, HOT)
    # heart wall
    b += path('M260,330 C200,350 200,440 235,500 C250,600 330,690 415,728 C520,690 590,600 575,480 C590,400 570,340 520,330 C460,318 330,315 260,330 Z', '#e8b7a5', INK, 5)
    # chambers: right on the viewer's left
    b += path('M262,352 C226,368 226,430 256,456 L368,456 L372,356 Z', BLUE, INK, 3)
    b += path('M258,478 C268,570 330,645 385,680 C372,610 368,540 368,478 Z', BLUE, INK, 3)
    b += path('M412,356 L414,456 L534,456 C556,430 554,362 520,352 Z', HOT, INK, 3)
    b += path('M416,478 L524,478 C534,540 490,610 436,650 C418,600 416,540 416,478 Z', HOT, INK, 3)
    # doors between atrium and ventricle
    b += f'<rect x="286" y="450" width="56" height="34" fill="{BLUE}"/><rect x="446" y="450" width="56" height="34" fill="{HOT}"/>'
    b += vessel(pulA, BLUE, 38) + vessel(aorta, HOT, 38)
    # moving blood
    r_path = 'M150,800 L150,420 Q150,385 190,385 L290,390 Q314,395 314,450 L316,540 Q330,600 345,505 L362,330 Q362,170 300,150'
    tail = aorta.split('L', 1)[1]
    l_path = 'M590,150 Q610,390 540,390 L490,395 Q474,400 474,450 L474,560 Q460,600 445,505 L' + tail
    for p, c, n, dur in ((r_path, '#d5e3f7', 9, 7), (l_path, '#ffdad2', 11, 7)):
        for k in range(n):
            b += (f'<circle r="9" fill="{c}" stroke="#333" stroke-width="1.5"><animateMotion path="{p}" dur="{dur}s" begin="{-dur * k / n:.2f}s" repeatCount="indefinite"/></circle>')
    # labels
    t = lambda x, y, s, col='#fff', size=32, a='middle': f'<text x="{x}" y="{y}" font-size="{size}" font-weight="700" fill="{col}" text-anchor="{a}">{s}</text>'
    b += t(395, 130, 'lungs', INK, 40) + t(395, 834, 'body', INK, 40)
    b += t(290, 440, 'RA', size=28) + t(505, 440, 'LA', size=28) + t(326, 575, 'RV') + t(470, 590, 'LV')
    write(f'heart-{kind}.svg', 780, 890, b)


if __name__ == '__main__':
    cat(); heart('bird'); heart('mammal')
