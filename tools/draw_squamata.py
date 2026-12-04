#!/usr/bin/env python3
"""Draw the mechanism stills for the Squamata deck: one schematic per mechanism, in the
states the slide steps through (a panel `swap`s from one to the next at each build).

usage: python3 tools/draw_squamata.py      writes squamata/img/{fang,tongue,posture,elbow,walk}-*.svg

  fang-*     viper skull, side view, snout left: rest, open, erect, bite, fold.
             After Kardong 1974 and Cundall 2009 (bones and muscles schematic).
  tongue-*   chameleon hyolingual apparatus, side view, head left: rest, load, launch,
             retract. After Herrel et al. 2001 and de Groot & van Leeuwen 2004.
  posture-*  one hind limb seen from in front: sprawl, upright, big monitor.
             After Dick & Clemente 2016.
  elbow-*    one forelimb, side view: rest, triceps shortening, biceps shortening.
  walk-*     snake head from above: the palatine-pterygoid bars stepping over the prey,
             one side at a time (protractor and retractor pterygoidei). After Cundall 2009.

In every state only the muscles that are working are red and named in bold; the others
are pale. Arrows show which way bones move.
"""
import math, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'squamata', 'img')
RED, PALE, INK, MUTED = '#c62828', '#efcaca', '#3b3226', '#8a8174'
BONE, BONE_E, SKIN, SKIN_E = '#efe4c9', '#6b5a3e', '#f6ecdc', '#b49a74'
BLUE, VENOM, GOLD = '#1f5fbf', '#e0b528', '#d98e04'
FONT = 'font-family="Helvetica, Arial, sans-serif"'


def rot(v, deg):
    a = math.radians(deg); c, s = math.cos(a), math.sin(a)
    return (v[0] * c - v[1] * s, v[0] * s + v[1] * c)


def add(p, q, k=1.0):
    return (p[0] + q[0] * k, p[1] + q[1] * k)


def pts(ps):
    return ' '.join(f'{x:.1f},{y:.1f}' for x, y in ps)


def poly(ps, fill=BONE, stroke=BONE_E, sw=2.5, extra=''):
    return f'<polygon points="{pts(ps)}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round" {extra}/>'


def bar(p, q, w, fill=BONE, stroke=BONE_E):
    return (f'<line x1="{p[0]:.1f}" y1="{p[1]:.1f}" x2="{q[0]:.1f}" y2="{q[1]:.1f}" stroke="{stroke}" stroke-width="{w + 5}" stroke-linecap="round"/>'
            f'<line x1="{p[0]:.1f}" y1="{p[1]:.1f}" x2="{q[0]:.1f}" y2="{q[1]:.1f}" stroke="{fill}" stroke-width="{w}" stroke-linecap="round"/>')


def spindle(p, q, w, on):
    """A muscle belly from p to q, w thick at the middle."""
    (x1, y1), (x2, y2) = p, q
    mx, my = (x1 + x2) / 2, (y1 + y2) / 2
    dx, dy = x2 - x1, y2 - y1
    n = math.hypot(dx, dy) or 1
    ox, oy = -dy / n * w / 2, dx / n * w / 2
    col = RED if on else PALE
    return (f'<path d="M{x1:.1f},{y1:.1f} Q{mx + ox * 2:.1f},{my + oy * 2:.1f} {x2:.1f},{y2:.1f} '
            f'Q{mx - ox * 2:.1f},{my - oy * 2:.1f} {x1:.1f},{y1:.1f}Z" fill="{col}" stroke="{"#8e1b1b" if on else "#d9a9a9"}" stroke-width="1.5" opacity="0.95"/>')


def label(at, to, text, on, anchor='start', size=26):
    col = RED if on else MUTED
    wt = 700 if on else 400
    dx = 6 if anchor == 'start' else -6
    return (f'<line x1="{at[0]:.0f}" y1="{at[1]:.0f}" x2="{to[0]:.0f}" y2="{to[1]:.0f}" stroke="{col}" stroke-width="1.5"/>'
            f'<circle cx="{at[0]:.0f}" cy="{at[1]:.0f}" r="3.5" fill="{col}"/>'
            f'<text x="{to[0] + dx:.0f}" y="{to[1] + 8:.0f}" text-anchor="{anchor}" font-size="{size}" font-weight="{wt}" fill="{col}">{text}</text>')


def tag(x, y, text, col=BONE_E, size=21, anchor='middle', wt=400):
    return f'<text x="{x:.0f}" y="{y:.0f}" text-anchor="{anchor}" font-size="{size}" font-weight="{wt}" fill="{col}">{text}</text>'


def arrow(p, q, col=BLUE, w=6, mid='a'):
    return (f'<defs><marker id="{mid}" markerWidth="8" markerHeight="8" refX="4.5" refY="4" orient="auto" markerUnits="strokeWidth">'
            f'<path d="M0,0 L8,4 L0,8 z" fill="{col}"/></marker></defs>'
            f'<line x1="{p[0]:.1f}" y1="{p[1]:.1f}" x2="{q[0]:.1f}" y2="{q[1]:.1f}" stroke="{col}" stroke-width="{w}" marker-end="url(#{mid})"/>')


def svg(W, H, title, body, foot):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" {FONT}>'
            f'<rect width="{W}" height="{H}" fill="#fff"/>'
            f'<text x="28" y="50" font-size="38" font-weight="700" fill="{INK}">{title}</text>'
            + body +
            f'<text x="28" y="{H - 18}" font-size="22" fill="{MUTED}">{foot}</text></svg>')


# ------------------------------------------------------------------ viper fang
# Side view, snout left. The maxilla turns on the prefrontal (P). The ectopterygoid joins the
# back of the maxilla (E) to the pterygoid (J); the pterygoid runs back toward the jaw joint.
# Slide the pterygoid forward and the ectopterygoid pushes the back of the maxilla: the maxilla
# turns and the fang on it swings from lying back along the jaw to pointing down.
FANG = {
    'rest':  dict(gape=0,  erect=0, on=[],                  title='At rest: fang folded back against the roof of the mouth'),
    'open':  dict(gape=14, erect=0, on=['dm'],              title='Open: the jaw drops'),
    'erect': dict(gape=14, erect=1, on=['pp'],              title='Fang up: the pterygoid slides forward'),
    'bite':  dict(gape=5, erect=1, on=['ae', 'cg'],        title='Bite: the jaw closes and the venom gland is squeezed'),
    'fold':  dict(gape=0,  erect=0, on=['pt'],              title='Fang down: the pterygoid is pulled back'),
}
FANG_NAMES = {'dm': 'depressor mandibulae (VII)', 'pp': 'protractor pterygoidei (V)', 'ae': 'adductor externus (V)',
              'cg': 'compressor glandulae (V)', 'pt': 'pterygoideus (V)'}


def fang(k):
    s = FANG[k]
    on = lambda m: m in s['on']
    W, H = 1420, 760
    o = []
    # the head's outline, faint, so the skull reads as a viper's
    o.append(f'<path d="M150,250 C150,200 205,165 300,155 L760,135 C880,130 1010,150 1080,190 L1130,230 L1130,440 '
             f'C1060,460 900,465 760,458 L300,430 C200,420 150,320 150,250Z" fill="{SKIN}" stroke="{SKIN_E}" stroke-width="2" stroke-dasharray="8 6" opacity="0.5"/>')
    # snout and braincase
    o.append(poly([(190, 240), (230, 195), (330, 180), (350, 220), (330, 252), (210, 262)]))
    o.append(tag(270, 232, 'snout'))
    o.append(poly([(470, 190), (560, 152), (900, 152), (960, 185), (970, 255), (900, 275), (560, 272), (470, 262)]))
    o.append(tag(735, 222, 'braincase'))
    o.append(f'<circle cx="420" cy="222" r="34" fill="#fff" stroke="{MUTED}" stroke-width="1.5" stroke-dasharray="4 4"/>')
    o.append(tag(420, 229, 'eye', MUTED, 20))
    # prefrontal: the maxilla's hinge P
    P = (366, 300)
    o.append(poly([(350, 190), (386, 195), (384, 292), (352, 300)]))
    o.append(tag(335, 176, 'prefrontal', BONE_E, 20))
    # supratemporal and quadrate; jaw joint Q
    Q = (990, 430)
    o.append(bar((905, 168), (1012, 160), 16))
    o.append(tag(1000, 138, 'supratemporal', BONE_E, 20))

    # maxilla turns about P; drawn fang-down (erect), folded = turned -80 deg (fang lies back)
    ang = -80 * (1 - s['erect'])
    Ms = [add(P, rot(v, ang)) for v in [(-16, -4), (24, -4), (30, 30), (-18, 34)]]
    E = add(P, rot((30, 22), ang))
    base_a, base_b = add(P, rot((-12, 32), ang)), add(P, rot((10, 33), ang))
    tip = add(P, rot((-26, 118), ang))
    # ectopterygoid E -> J (rigid); J rides on the pterygoid's line
    L, Jy = 150, 330
    J = (E[0] + math.sqrt(max(L * L - (Jy - E[1]) ** 2, 1)), Jy)
    PT = (J[0] + 330, 352)
    # lower jaw turns about Q; retroarticular process sticks out behind the joint
    g = -s['gape']
    Js = [add(Q, rot(v, g)) for v in [(-790, -8), (-60, -20), (0, -13), (56, -8), (56, 10), (0, 14), (-790, 4)]]
    retro = add(Q, rot((54, 0), g))
    coronoid = add(Q, rot((-190, -14), g))

    # deep (medial) layer: pterygoid, ectopterygoid, pterygoideus, protractor
    o.append(spindle(add(E, (10, 16)), add(retro, (-6, 4)), 9, on('pt')))          # pterygoideus: ectopterygoid -> back of lower jaw
    o.append(bar(J, PT, 14))
    o.append(bar(E, J, 9))
    o.append(spindle((730, 272), (PT[0] - 20, PT[1] - 10), 10, on('pp')))         # protractor pterygoidei: braincase floor -> back of pterygoid
    o.append(tag(625, 318, 'pterygoid', BONE_E, 20))
    o.append(tag((E[0] + J[0]) / 2 + 10, min(E[1], J[1]) - 12, 'ectopterygoid', BONE_E, 20))
    # maxilla and fang
    duct_end = add(P, rot((0, 30), ang))
    o.append(poly(Ms))
    o.append(poly([base_a, tip, base_b], fill='#fff', stroke='#555', sw=2))
    o.append(tag(tip[0] + (-34 if s['erect'] else 0), tip[1] + 34, 'fang', INK, 24, 'middle', 700))
    o.append(tag(P[0] - 70, P[1] + 8, 'maxilla', BONE_E, 20))
    # venom gland (lateral) and its duct to the fang
    o.append(f'<path d="M520,392 Q440,372 {duct_end[0]:.0f},{duct_end[1]:.0f}" fill="none" stroke="#9c7a12" stroke-width="5"/>')
    o.append(f'<ellipse cx="610" cy="398" rx="92" ry="26" fill="{VENOM if on("cg") else "#f4e3a6"}" stroke="#9c7a12" stroke-width="2"/>')
    o.append(tag(610, 405, 'venom gland', '#7a5c00', 20))
    # lower jaw and quadrate
    o.append(poly(Js))
    o.append(tag(*add(Q, rot((-470, 42), g)), 'lower jaw', BONE_E, 20))
    o.append(bar((1008, 166), Q, 18))
    o.append(tag(985, 330, 'quadrate', BONE_E, 20, 'end'))
    # superficial (lateral) layer
    o.append(spindle((880, 196), coronoid, 26, on('ae')))                             # adductor externus: side of braincase -> lower jaw
    cj = add(Q, rot((-300, -14), g))
    o.append(f'<path d="M520,392 C560,362 690,362 712,392 L{cj[0]:.0f},{cj[1]:.0f}" fill="none" '
             f'stroke="{RED if on("cg") else PALE}" stroke-width="{12 if on("cg") else 9}" stroke-linecap="round" stroke-linejoin="round"/>')   # compressor: over the gland -> lower jaw
    o.append(spindle((1075, 150), retro, 18, on('dm')))                                # depressor: back of skull -> retroarticular

    # labels: depressor beside it; the rest in a column below and right of the skull
    o.append(label(add(retro, (14, -150)), (1110, 250), FANG_NAMES['dm'], on('dm'), 'start', 24))
    pa, pb = add(E, (10, 16)), add(retro, (-6, 4))
    col = [('ae', add((880, 196), coronoid, 0) if False else ((880 + coronoid[0]) / 2 + 10, (196 + coronoid[1]) / 2)),
           ('pp', (790, 304)), ('pt', add(pa, (pb[0] - pa[0], pb[1] - pa[1]), 0.7)), ('cg', (650, 368))]
    for i, (m, at) in enumerate(col):
        o.append(label(at, (880, 530 + 46 * i), FANG_NAMES[m], on(m), 'start', 24))

    if k == 'open':
        o.append(arrow(add(retro, (24, 14)), add(retro, (24, -56)), RED, 5, 'r1'))
        o.append(arrow(add(Q, rot((-640, 34), g)), add(Q, rot((-640, 110), g)), BLUE, 6, 'b1'))
    if k == 'erect':
        o.append(arrow((PT[0] - 30, 300), (PT[0] - 140, 300), BLUE, 6, 'b2'))
    if k == 'bite':
        o.append(arrow((470, 378), (tip[0] + 14, tip[1] - 30), GOLD, 6, 'v1'))
        o.append(tag(470, 440, 'venom', GOLD, 24, 'middle', 700))
    if k == 'fold':
        o.append(arrow((PT[0] - 140, 300), (PT[0] - 30, 300), BLUE, 6, 'b3'))
    return svg(W, H, s['title'], ''.join(o), 'schematic · side view, snout left · red = working')


# ------------------------------------------------------------------ chameleon tongue
# Side view, head left, tongue shoots right. The tongue is a tube (the accelerator, a ring
# muscle) on a tapered rod (the entoglossal process of the hyoid). Between the two lie nested
# collagen sheaths. Squeezing the ring makes it longer and stretches the sheaths: energy stored
# like a stretched spring. Pushed over the tapered tip, the sheaths recoil and the tongue flies
# off the rod. The hyoglossus, folded up like an accordion behind the tongue, pulls it back.
TONGUE = {
    'rest':    dict(title='At rest: the tongue sits on a rod of the hyoid'),
    'load':    dict(title='Load: the ring muscle squeezes the tongue onto the tip of the rod'),
    'launch':  dict(title='Launch: the sheaths recoil and the tongue slides off the tip'),
    'retract': dict(title='Retract: the hyoglossus pulls the tongue back'),
}


def zigzag(x0, x1, y, amp, n):
    step = (x1 - x0) / n
    p = [(x0, y)] + [(x0 + step * (i + 0.5), y + (amp if i % 2 else -amp)) for i in range(n)] + [(x1, y)]
    return 'M' + ' L'.join(f'{a:.1f},{b:.1f}' for a, b in p)


def tongue(k):
    W, H = 1500, 600
    y = 330                               # the rod's axis
    o = []
    # the head, cut away: upper and lower jaw outlines only, so the rod and tongue can be big
    o.append(f'<path d="M30,{y - 70} C40,120 200,95 300,120 L420,{y - 66} L60,{y - 50}Z" fill="{SKIN}" stroke="{SKIN_E}" stroke-width="2.5"/>')
    o.append(f'<circle cx="250" cy="{y - 150}" r="24" fill="#fff" stroke="{SKIN_E}" stroke-width="2"/><circle cx="255" cy="{y - 150}" r="8" fill="{INK}"/>')
    o.append(f'<path d="M30,{y + 80} C90,{y + 120} 300,{y + 110} 420,{y + 72} L60,{y + 62}Z" fill="{SKIN}" stroke="{SKIN_E}" stroke-width="2.5"/>')
    o.append(tag(120, y - 110, 'head', SKIN_E, 22))

    # entoglossal process: a rod that tapers to a point at the mouth
    x0, x1 = 80, 640
    o.append(poly([(x0, y - 22), (x1 - 120, y - 12), (x1, y), (x1 - 120, y + 12), (x0, y + 22)], sw=2.5))

    def tube(xa, xb, thick, stretch, on):
        """the accelerator (ring muscle) from xa to xb, with the collagen sheaths inside it;
        stretch: 0 slack, 1 stretched"""
        r = thick / 2
        s = (f'<rect x="{xa:.0f}" y="{y - r:.0f}" width="{xb - xa:.0f}" height="{thick:.0f}" rx="{min(r, 40):.0f}" '
             f'fill="{RED if on else PALE}" fill-opacity="0.72" stroke="#8e1b1b" stroke-width="2"/>')
        n = max(4, int((xb - xa) / (22 + 22 * stretch)))
        amp = 8 - 5 * stretch
        for dy in (-r * 0.45, r * 0.45):
            s += (f'<path d="{zigzag(xa + 10, xb - 10, y + dy, amp, n)}" fill="none" '
                  f'stroke="{GOLD if stretch else "#c9a94e"}" stroke-width="{4 + 3 * stretch:.0f}" stroke-linejoin="round"/>')
        return s

    def pad(x, prey=False):
        s = f'<ellipse cx="{x + 30:.0f}" cy="{y}" rx="34" ry="52" fill="#e78fa0" stroke="#8e1b1b" stroke-width="2"/>'
        if prey:
            s += f'<ellipse cx="{x + 86:.0f}" cy="{y}" rx="36" ry="22" fill="#556b2f" stroke="#333" stroke-width="2"/>'
        return s

    insect = lambda x: f'<ellipse cx="{x}" cy="{y}" rx="36" ry="22" fill="#556b2f" stroke="#333" stroke-width="2"/>' + tag(x, y - 38, 'insect', MUTED, 21)
    if k == 'rest':
        o.append(f'<path d="{zigzag(120, 430, y + 40, 16, 14)}" fill="none" stroke="{PALE}" stroke-width="9"/>')
        o.append(tube(430, 640, 110, 0, False))
        o.append(pad(640))
        o.append(label((230, y + 50), (120, 520), 'hyoglossus, pleated', False))
        o.append(label((520, y - 55), (560, 150), 'accelerator: a ring muscle', False))
        o.append(label((470, y - 25), (700, 210), 'collagen sheaths, slack', False))
        o.append(label((300, y - 18), (330, 470), 'entoglossal process (hyoid), tapering', False))
        o.append(insect(1420))
    if k == 'load':
        o.append(f'<path d="{zigzag(120, 470, y + 40, 16, 14)}" fill="none" stroke="{PALE}" stroke-width="9"/>')
        o.append(tube(470, 760, 70, 1, True))
        o.append(pad(760))
        for xx in (520, 590, 660, 730):                 # the squeeze, all round the rod
            o.append(arrow((xx, y - 115), (xx, y - 48), RED, 4, f'qa{xx}'))
            o.append(arrow((xx, y + 115), (xx, y + 48), RED, 4, f'qb{xx}'))
        o.append(label((620, y - 36), (560, 150), 'accelerator squeezes: thinner and longer', True))
        o.append(f'<text x="706" y="218" font-size="26" font-weight="700" fill="{GOLD}">sheaths stretched: energy stored</text>')
        o.append(f'<line x1="700" y1="210" x2="690" y2="{y - 16}" stroke="{GOLD}" stroke-width="1.5"/>')
        o.append(label((300, y - 18), (330, 520), 'squeezed onto the narrow tip', False))
        o.append(arrow((850, y - 70), (990, y - 70), BLUE, 7, 'go'))
        o.append(insect(1420))
    if k == 'launch':
        o.append(f'<path d="M420,{y + 30} L1150,{y + 8}" fill="none" stroke="{PALE}" stroke-width="9"/>')
        o.append(tube(1150, 1300, 100, 0, False))
        o.append(pad(1300))
        o.append(insect(1400))
        for yy in (-36, 0, 36):
            o.append(f'<line x1="980" y1="{y + yy}" x2="1130" y2="{y + yy}" stroke="{MUTED}" stroke-width="3" stroke-dasharray="16 9"/>')
        o.append(arrow((700, y - 120), (900, y - 120), BLUE, 7, 'fw'))
        o.append(f'<text x="1110" y="170" text-anchor="end" font-size="26" font-weight="700" fill="{GOLD}">sheaths spring back: tongue flies off the tip</text>')
        o.append(f'<line x1="1180" y1="180" x2="1200" y2="{y - 30}" stroke="{GOLD}" stroke-width="1.5"/>')
        o.append(label((800, y + 20), (700, 470), 'hyoglossus pulled out straight', False))
        o.append(label((560, y + 6), (300, 540), 'bare rod', False))
    if k == 'retract':
        o.append(f'<path d="{zigzag(420, 800, y + 14, 18, 16)}" fill="none" stroke="{RED}" stroke-width="10"/>')
        o.append(tube(800, 950, 100, 0, False))
        o.append(pad(950, prey=True))
        o.append(arrow((1100, y - 120), (880, y - 120), BLUE, 7, 'bk'))
        o.append(label((610, y + 26), (560, 480), 'hyoglossus shortens: tongue and prey back in', True))
    return svg(W, H, TONGUE[k]['title'], ''.join(o), 'schematic · side view, head left · red = working · gold = collagen sheaths')


# ------------------------------------------------------------------ posture
# One hind limb from in front. The ground pushes straight up on the foot. The hip has to resist
# that push times its distance from the hip (the moment arm). Sprawled, the foot is far out to
# the side: a long moment arm, so the adductors under the thigh must pull hard. Upright, the foot
# is under the hip: almost no moment arm. Big monitors stay sprawled and grow bigger adductors.
POSTURE = {
    'sprawl':  dict(up=0, big=False, title='Sprawling: the foot is far out to the side', who='lizard'),
    'upright': dict(up=1, big=False, title='Upright: the foot is under the hip', who='mammal, bird'),
    'monitor': dict(up=0, big=True,  title='Big monitor: still sprawled, so bigger adductors', who='big monitor'),
}


def posture(k):
    s = POSTURE[k]
    W, H = 1240, 680
    ground = 600
    o = []
    o.append(f'<line x1="40" y1="{ground}" x2="{W - 40}" y2="{ground}" stroke="{MUTED}" stroke-width="4"/>')
    up = s['up']
    # body: cross-section, seen from in front
    thigh = 200 if not s['big'] else 200
    hipy = ground - (190 if up == 0 else 380)
    body_c = (330, hipy - 40)
    o.append(f'<ellipse cx="{body_c[0]}" cy="{body_c[1]}" rx="200" ry="110" fill="{SKIN}" stroke="{SKIN_E}" stroke-width="3"/>')
    o.append(tag(body_c[0] - 40, body_c[1] - 10, 'body', SKIN_E, 24))
    o.append(tag(body_c[0] - 40, body_c[1] + 20, '(from in front)', MUTED, 20))
    hip = (480, hipy)
    if up == 0:
        knee = (hip[0] + thigh, hip[1] - 20)
    else:
        knee = (hip[0] + 10, hip[1] + thigh)
    foot = (knee[0], ground - 8)
    # pelvis (where the adductors start)
    o.append(poly([(400, hipy - 60), (470, hipy - 30), (470, hipy + 40), (410, hipy + 50)], sw=2))
    o.append(tag(372, hipy + 76, 'pelvis', BONE_E, 20))
    # adductors: pelvis underside to the femur
    w = 34 if not s['big'] else 62
    on = up == 0
    ins = (hip[0] + 0.6 * (knee[0] - hip[0]), hip[1] + 0.6 * (knee[1] - hip[1]) + 8)
    o.append(spindle((430, hipy + 46), ins, w, on))
    o.append(bar(hip, knee, 18))
    o.append(bar(knee, foot, 15))
    o.append(f'<path d="M{foot[0] - 28},{ground - 4} L{foot[0] + 42},{ground - 4} L{foot[0] + 10},{ground - 20}Z" fill="{BONE}" stroke="{BONE_E}" stroke-width="2"/>')
    o.append(f'<circle cx="{hip[0]}" cy="{hip[1]}" r="12" fill="#2a8c4a"/>')
    o.append(tag(hip[0] - 22, hip[1] + 8, 'hip', '#2a8c4a', 22, 'end', 700))
    o.append(tag((hip[0] + knee[0]) / 2 + (40 if up == 0 else 40), (hip[1] + knee[1]) / 2 + (34 if up == 0 else 0), 'femur', BONE_E, 20, 'middle' if up == 0 else 'start'))
    # ground reaction force at the foot, and its line of action up past the hip
    fx = foot[0] + 10
    o.append(f'<line x1="{fx}" y1="{ground - 150}" x2="{fx}" y2="{hip[1] - 50}" stroke="{BLUE}" stroke-width="2.5" stroke-dasharray="10 7"/>')
    o.append(arrow((fx, ground + 2), (fx, ground - 160), BLUE, 7, 'grf'))
    o.append(tag(fx + 24, ground - 70, 'ground pushes up on the foot', BLUE, 24, 'start', 700))
    arm = fx - hip[0]
    o.append(f'<line x1="{hip[0]}" y1="{hip[1] - 34}" x2="{fx}" y2="{hip[1] - 34}" stroke="{BLUE}" stroke-width="5"/>')
    o.append(f'<line x1="{hip[0]}" y1="{hip[1] - 46}" x2="{hip[0]}" y2="{hip[1] - 22}" stroke="{BLUE}" stroke-width="3"/>')
    o.append(f'<line x1="{fx}" y1="{hip[1] - 46}" x2="{fx}" y2="{hip[1] - 22}" stroke="{BLUE}" stroke-width="3"/>')
    o.append(tag(hip[0] + max(arm, 0) / 2 + (0 if up == 0 else 30), hip[1] - 56, 'moment arm' if up == 0 else 'almost no moment arm',
                 BLUE, 24, 'middle' if up == 0 else 'start', 700))
    o.append(label(ins if on else (ins[0] - 20, ins[1] - 20), (150, ground - 40) if up == 0 else (150, 470),
                   'adductors' + (': pull hard' if on else ': little load'), on, 'start'))
    # gauge: how hard the adductors must pull (moment arm x force; bigger muscle in the monitor)
    need = 1.0 if s['big'] else 0.8 if up == 0 else 0.1
    gx, gy, gh = 1100, 130, 380
    o.append(f'<rect x="{gx}" y="{gy}" width="56" height="{gh}" fill="#f2f2f2" stroke="#999" stroke-width="2"/>')
    o.append(f'<rect x="{gx}" y="{gy + gh * (1 - need):.0f}" width="56" height="{gh * need:.0f}" fill="{RED}"/>')
    o.append(tag(gx + 28, gy - 46, 'adductor', INK, 22))
    o.append(tag(gx + 28, gy - 20, 'force needed', INK, 22))
    o.append(tag(gx + 28, gy + gh + 34, s['who'], INK, 24, 'middle', 700))
    return svg(W, H, s['title'], ''.join(o), 'schematic · one hind limb seen from in front · red = working')


# ------------------------------------------------------------------ elbow
# One left forelimb, side view, head to the left, girdle drawn in. The upper arm is level;
# the forearm turns at the elbow. Triceps runs over the top of the elbow to the olecranon
# (the knob of the ulna behind the joint); biceps runs under the arm from the coracoid to the
# radius just past the joint. Shorten the triceps: the olecranon is pulled up and the forearm
# swings up and out (extension). Shorten the biceps: the forearm swings down and in (flexion).
ELBOW = {
    'rest':   dict(a=62,  on=None, title='Elbow: one joint, a muscle on each side'),
    'extend': dict(a=18,  on='tri', title='Triceps shortens: the elbow straightens'),
    'flex':   dict(a=112, on='bi', title='Biceps shortens: the elbow bends'),
}


def elbow(k):
    s = ELBOW[k]
    W, H = 1240, 680
    X = 130                                  # the arm is drawn from x=330 and shifted right; labels sit at the left
    sh, el = (330 + X, 290), (690 + X, 290)
    a = math.radians(s['a'])
    d = (math.cos(a), math.sin(a))          # forearm direction
    n = (d[1], -d[0])                        # its top (extensor) side
    wrist = add(el, d, 250)
    hand_end = add(wrist, d, 90)
    olec = add(add(el, d, -46), n, 16)       # olecranon: past the joint, on the extensor side
    bi_ins = add(add(el, d, 70), n, -14)     # biceps tendon on the radius, flexor side
    tri, bi = s['on'] == 'tri', s['on'] == 'bi'
    o = []
    # girdle: scapula up and back from the shoulder, coracoid down and forward
    o.append(poly([(300 + X, 270), (350 + X, 275), (300 + X, 110), (220 + X, 95), (230 + X, 130)], sw=2.5))
    o.append(poly([(300 + X, 308), (352 + X, 302), (420 + X, 440), (300 + X, 460), (285 + X, 430)], sw=2.5))
    o.append(tag(215 + X, 84, 'scapula', BONE_E, 22, 'start'))
    o.append(tag(300 + X, 492, 'coracoid', BONE_E, 22, 'start'))
    # bones
    o.append(bar(sh, el, 30))
    o.append(bar(add(el, d, -40), wrist, 22))
    o.append(poly([add(wrist, n, 18), add(hand_end, n, 6), add(hand_end, n, -6), add(wrist, n, -18)], sw=2))
    o.append(f'<circle cx="{olec[0]:.1f}" cy="{olec[1]:.1f}" r="17" fill="{BONE}" stroke="{BONE_E}" stroke-width="2.5"/>')
    # muscles over the bones, translucent so the bones show through
    tri_o, bi_o = (262 + X, 140), (345 + X, 410)
    o.append('<g opacity="0.88">')
    o.append(spindle(tri_o, olec, 34, tri))                       # long head, from the scapula
    o.append(spindle((440 + X, 276), add(olec, n, -6), 24, tri))  # humeral head
    o.append(spindle(bi_o, bi_ins, 30, bi))
    o.append('</g>')
    # joints
    for j in (sh, el):
        o.append(f'<circle cx="{j[0]}" cy="{j[1]}" r="11" fill="#2a8c4a" stroke="#fff" stroke-width="3"/>')
    o.append(tag(sh[0] - 70, sh[1] + 8, 'shoulder', '#2a8c4a', 22, 'end', 700))
    ex = (el[0] + 150, el[1] - 120) if s['a'] > 40 else (el[0] + 60, el[1] + 150)
    o.append(f'<line x1="{el[0]}" y1="{el[1]}" x2="{ex[0] - 6}" y2="{ex[1] - 8}" stroke="#2a8c4a" stroke-width="1.5"/>')
    o.append(tag(ex[0], ex[1], 'elbow joint', '#2a8c4a', 26, 'start', 700))
    o.append(f'<line x1="{olec[0]:.0f}" y1="{olec[1] - 16:.0f}" x2="{olec[0] - 30:.0f}" y2="120" stroke="{MUTED}" stroke-width="1.5"/>')
    o.append(tag(olec[0] - 30, 112, 'olecranon (ulna)', MUTED, 22))
    o.append(tag((sh[0] + el[0]) / 2 + 40, sh[1] + 50, 'humerus', BONE_E, 22))
    mid = add(add(el, d, 150), n, -40 if d[0] > 0.3 else 40)
    o.append(tag(mid[0], mid[1] + 8, 'radius + ulna', BONE_E, 22, 'start'))
    # muscle names at the left, origin → insertion in words, a leader to the belly
    for (name, path, y, on, at) in (('triceps', 'scapula, humerus → olecranon', 170, tri, add(tri_o, (olec[0] - tri_o[0], olec[1] - tri_o[1]), 0.3)),
                                    ('biceps', 'coracoid → radius', 560, bi, add(bi_o, (bi_ins[0] - bi_o[0], bi_ins[1] - bi_o[1]), 0.3))):
        col = RED if on else MUTED
        o.append(f'<line x1="{at[0]:.0f}" y1="{at[1]:.0f}" x2="324" y2="{y - 8}" stroke="{col}" stroke-width="1.5"/>')
        o.append(f'<circle cx="{at[0]:.0f}" cy="{at[1]:.0f}" r="3.5" fill="{col}"/>')
        o.append(tag(316, y, name, col, 28, 'end', 700 if on else 400))
        o.append(tag(316, y + 30, path, col, 20, 'end'))
    # which way the forearm swings
    if s['on']:
        sign = 1 if tri else -1
        p = add(hand_end, n, 30 * sign)
        o.append(arrow(p, add(p, n, 80 * sign), BLUE, 7, 'sw'))
    return svg(W, H, s['title'], ''.join(o), 'schematic · left forelimb, side view, head to the left · red = shortening')


# ------------------------------------------------------------------ pterygoid walk
# Head from above, snout to the left, prey in the mouth. Each side has a palatine + pterygoid
# bar with recurved teeth. Protractor pterygoidei (braincase, in front, to the back end of the
# bar) slides the bar forward with its teeth lifted off the prey; retractor pterygoidei
# (braincase, behind, to the front of the bar) pulls it back with the teeth hooked in, so the
# head moves forward over the prey. Then the other side. The top of the drawing is the right side.
WALK = {
    'rest':  dict(bars=(0, 0),   up=(False, False), prey=0,   on=None, title='Swallowing: a toothed bar on each side of the palate'),
    'r-fwd': dict(bars=(-80, 0), up=(True, False),  prey=0,   on=('R', 'pro'), title='Right protractor: right bar slides forward, teeth lifted'),
    'r-back': dict(bars=(0, 0),  up=(False, False), prey=80,  on=('R', 'ret'), title='Right retractor: teeth hooked in, bar pulls the prey back'),
    'l-fwd': dict(bars=(0, -80), up=(False, True),  prey=80,  on=('L', 'pro'), title='Left protractor: left bar slides forward, teeth lifted'),
    'l-back': dict(bars=(0, 0),  up=(False, False), prey=160, on=('L', 'ret'), title='Left retractor: teeth hooked in, bar pulls the prey back'),
}


def walk(k):
    s = WALK[k]
    W, H = 1240, 640
    mid_y, half = 330, 145
    o = []
    # head outline, snout left
    o.append(poly([(130, mid_y), (300, 150), (860, 140), (900, 200), (900, 460), (860, 520), (300, 510)], fill=SKIN, stroke=SKIN_E, sw=3))
    # prey: a long body with rings, entering at the snout; it moves right (back) as it is swallowed
    px = 40 + s['prey']
    # its far end sits outside the snout; the near end runs on down the throat (cut off at the back of the head)
    o.append(f'<path d="M880,{mid_y - 75} L{px + 60},{mid_y - 75} A60,75 0 0 0 {px + 60},{mid_y + 75} L880,{mid_y + 75}" fill="#c9a77a" stroke="#7a5a32" stroke-width="2.5" opacity="0.9"/>')
    o.append(tag(890, mid_y - 88, 'to the throat', '#7a5a32', 20, 'end'))
    for i in range(1, 14):
        x = px + 70 * i
        if x < 870:
            o.append(f'<line x1="{x}" y1="{mid_y - 70}" x2="{x}" y2="{mid_y + 70}" stroke="#7a5a32" stroke-width="2" opacity="0.6"/>')
    o.append(tag(px + 20, mid_y + 8, 'prey', '#5a3e1e', 26, 'start', 700))
    # braincase: on top of the prey (it is dorsal to the mouth)
    o.append(f'<rect x="470" y="{mid_y - 22}" width="380" height="44" rx="20" fill="{BONE}" stroke="{BONE_E}" stroke-width="2.5"/>')
    o.append(tag(660, mid_y + 8, 'braincase', BONE_E, 22))
    sides = (('R', -1, 0), ('L', 1, 1))
    for side, sg, idx in sides:
        dx, up = s['bars'][idx], s['up'][idx]
        y = mid_y + sg * (half + (22 if up else 0))
        x0, x1 = 330 + dx, 690 + dx
        on = s['on'] and s['on'][0] == side
        pro, ret = on and s['on'][1] == 'pro', on and s['on'][1] == 'ret'
        # muscles under the bar: protractor from the braincase in front to the back of the bar;
        # retractor from the braincase behind to the front of the bar
        yb = mid_y + sg * 22
        o.append('<g opacity="0.9">')
        o.append(spindle((560, yb), (x1 - 10, y - sg * 6), 26, pro))
        o.append(spindle((640, yb), (x0 + 60, y - sg * 6), 26, ret))
        o.append('</g>')
        o.append(bar((x0, y), (x1, y), 16))
        # recurved teeth, pointing in toward the prey and back
        for i in range(8):
            tx = x0 + 30 + i * 42
            ty = y - sg * 8
            reach = 14 if up else 44
            o.append(f'<path d="M{tx},{ty} L{tx + 4},{ty - sg * reach} L{tx + 16},{ty - sg * reach * 0.8} Z" fill="#fff" stroke="{BONE_E}" stroke-width="1.5"/>')
        o.append(tag(x0 - 10, y + 8, ('right' if side == 'R' else 'left'), BONE_E, 22, 'end', 700))
        if up:
            o.append(tag(x0 + 40, y + sg * 40, 'teeth lifted off', MUTED, 20, 'start'))
        if pro or ret:
            a0 = (x1 + 60, y + sg * 36)
            o.append(arrow((a0[0] + (50 if pro else -50), a0[1]), (a0[0] + (-50 if pro else 50), a0[1]), BLUE, 6, 'bw'))
        if ret:
            o.append(arrow((px + 120, mid_y + 45), (px + 230, mid_y + 45), '#5a3e1e', 7, 'pw'))
    # labels in a column at the right
    lab_side = 'R' if not s['on'] else s['on'][0]
    sg = -1 if lab_side == 'R' else 1
    y = mid_y + sg * half
    on = bool(s['on'])
    pro, ret = on and s['on'][1] == 'pro', on and s['on'][1] == 'ret'
    xb0 = 330 + s['bars'][0 if lab_side == 'R' else 1]
    pa = add((560, mid_y + sg * 22), (xb0 + 350 - 560, y - mid_y - sg * 22), 0.5)
    ra = add((640, mid_y + sg * 22), (xb0 + 60 - 640, y - mid_y - sg * 22), 0.5)
    o.append(label(pa, (930, 250 if sg < 0 else 430), 'protractor pterygoidei', pro))
    o.append(label(ra, (930, 300 if sg < 0 else 480), 'retractor pterygoidei', ret))
    o.append(label((xb0 + 200, y), (930, 180 if sg < 0 else 560), 'palatine + pterygoid', False))
    return svg(W, H, s['title'], ''.join(o), 'schematic · head from above, snout to the left · red = shortening')


def main():
    for k in FANG:
        write(f'fang-{k}.svg', fang(k))
    for k in TONGUE:
        write(f'tongue-{k}.svg', tongue(k))
    for k in POSTURE:
        write(f'posture-{k}.svg', posture(k))
    for k in ELBOW:
        write(f'elbow-{k}.svg', elbow(k))
    for k in WALK:
        write(f'walk-{k}.svg', walk(k))


def write(name, text):
    out = os.path.join(OUT, name)
    open(out, 'w', encoding='utf-8').write(text)
    print('  ', out)


if __name__ == '__main__':
    main()
