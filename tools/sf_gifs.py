#!/usr/bin/env python3
"""Turn each Sketchfab model a deck uses into a slowly rotating animated WebP, <deck>/img/3d_<uid>.webp.

usage: python3 tools/sf_gifs.py [--force] [--only UID] [deck ...]

In lecture the live viewers are slow to load and need someone at the computer to turn
them, so each model's plate shows an animation of it turning instead: a full turn in yaw
(about the screen's vertical), then pitch (about the screen's horizontal), then roll
(about the line of sight). The live viewers are kept for students on the deck's
"3D models" slide.

The model is loaded with the Sketchfab Viewer API in headless Chromium and turned by
rewriting its root node's matrix about the camera's target, so the camera never moves
and each axis is the screen's own. Before recording, the model is turned through a few poses
and the camera moved so that everything it sweeps fills the frame (FILL); the frames are then
cropped to what the model covered, so the slide shows the model, not a box of background. Needs the network, ffmpeg, img2webp (brew install webp), and Playwright:
  python3 -m venv .venv && .venv/bin/pip install playwright && .venv/bin/playwright install chromium
  .venv/bin/python tools/sf_gifs.py
The recording frame's shape comes from the call's aspect (default 4/3), as in K.sf; the
file's own shape is whatever the model sweeps.
"""
import json, math, os, re, shutil, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DECKS = ['cyclostomata', 'chondrichthyes', 'actinopterygii', 'actinistia', 'dipnoi', 'caudata', 'diapsida', 'squamata', 'aves', 'mammalia', 'highlights']
CALL = re.compile(r"\b(?:SF|M|K\.sf)\('([0-9a-f]{32})'(.*)")
W = 900            # frame width while recording, px; the file is then cropped to the model
FILL = 0.94        # the camera is moved so the model, turning, reaches this share of the frame
FPS = 10
QUALITY = 75       # WebP quality
TRIM = 0.004       # share of the model's covered pixels ignored at each edge of its box (stray specks)
SECS = 6           # per axis
FAR = 1.25        # first guess: camera pulled back this much past the model's own framing (then fitted)
BG = [0.976, 0.984, 0.98]  # the slide's --board, so the frame melts into the plate

PAGE = """<!doctype html><html><head><meta charset="utf-8">
<style>html,body{margin:0;overflow:hidden;background:#f9fbfa}
#v{border:0;display:block;width:%(w)dpx;height:%(h)dpx}
/* the viewer's logo, bottom left, which ui_watermark cannot remove on a free embed */
#mask{position:absolute;left:0;bottom:0;width:52px;height:52px;background:#f9fbfa}</style>
<script src="https://static.sketchfab.com/api/sketchfab-viewer-1.12.1.js"></script></head>
<body><iframe id="v" allow="autoplay; fullscreen"></iframe><div id="mask"></div>
<script>
window.S = {ready: false, err: null};
const client = new Sketchfab(document.getElementById('v'));
client.init('%(uid)s', {
  autostart: 1, preload: 1, camera: 0, ui_stop: 0, ui_infos: 0, ui_controls: 0, ui_watermark: 0,
  ui_watermark_link: 0, ui_hint: 0, ui_loading: 0, ui_help: 0, ui_settings: 0, ui_inspector: 0,
  ui_annotations: 0, ui_vr: 0, ui_ar: 0, ui_fullscreen: 0, ui_start: 0, annotations_visible: 0,
  scrollwheel: 0, dnt: 1,
  success(api) {
    api.start();
    api.addEventListener('viewerready', () => {
      api.setBackground({color: %(bg)s}, () => {});
      api.setPostProcessing({vignetteEnable: false, grainEnable: false, chromaticAberrationEnable: false}, () => {});
      /* no ground shadow: as the model turns, a shadow on the (invisible) floor swings about
       * the frame. Off in the environment, and on each of the scene's three lights. */
      api.setEnvironment({shadowEnabled: false}, () => {});
      [0, 1, 2].forEach((i) => api.getLight(i, (e, l) => { if (!e && l && l.shadowEnabled) api.setLight(i, {shadowEnabled: false}, () => {}); }));
      api.getCameraLookAt((e, cam) => {
        /* pull the camera back along its own line so the model stays in frame as it turns */
        const c = cam.target, p = cam.position.map((x, i) => c[i] + (x - c[i]) * %(far)f);
        api.setCameraLookAt(p, c, 0, () => api.getRootMatrixNode((e2, id, m) => {
          if (e2 || id == null) { S.err = 'no root matrix node'; return; }
          api.getMatrix(id, (e3, mm) => {
            const arr = (x) => Array.from({length: 16}, (_, i) => x[i]);
            S.m0 = arr(mm.local);
            /* whatever sits above the node (a Y-up to Z-up turn, say): P = world · local^-1 */
            S.P = mul(arr(mm.world), inv(S.m0)); S.Pi = inv(S.P);
            S.api = api; S.cam = {position: p, target: c}; S.id = id; S.ready = true;
          });
        }));
      });
    });
  },
  error(e) { S.err = String(e || 'init failed'); }
});
/* The model turns about the camera's target, about the screen's own axes: yaw about its
 * vertical, pitch about its horizontal, roll about the line of sight. The camera stays put.
 * Matrices are column-major 4x4, as the API uses. */
const mul = (a, b) => { const o = new Array(16).fill(0);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c*4+r] += a[k*4+r] * b[c*4+k]; return o; };
const tr = (v) => [1,0,0,0, 0,1,0,0, 0,0,1,0, v[0],v[1],v[2],1];
const rot = (u, t) => { const [x,y,z] = u, c = Math.cos(t), s = Math.sin(t), C = 1 - c;
  return [c+x*x*C, y*x*C+z*s, z*x*C-y*s, 0,  x*y*C-z*s, c+y*y*C, z*y*C+x*s, 0,  x*z*C+y*s, y*z*C-x*s, c+z*z*C, 0,  0,0,0,1]; };
const inv = (m) => { const a = m.slice(), o = [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1];   // Gauss-Jordan
  const g = (M, r, c) => M[c*4+r], st = (M, r, c, v) => { M[c*4+r] = v; };
  for (let c = 0; c < 4; c++) {
    let pr = c; for (let r = c+1; r < 4; r++) if (Math.abs(g(a, r, c)) > Math.abs(g(a, pr, c))) pr = r;
    for (let k = 0; k < 4; k++) { let t = g(a, c, k); st(a, c, k, g(a, pr, k)); st(a, pr, k, t); t = g(o, c, k); st(o, c, k, g(o, pr, k)); st(o, pr, k, t); }
    const d = g(a, c, c); for (let k = 0; k < 4; k++) { st(a, c, k, g(a, c, k) / d); st(o, c, k, g(o, c, k) / d); }
    for (let r = 0; r < 4; r++) if (r !== c) { const f = g(a, r, c); for (let k = 0; k < 4; k++) { st(a, r, k, g(a, r, k) - f * g(a, c, k)); st(o, r, k, g(o, r, k) - f * g(o, c, k)); } }
  }
  return o; };
const norm = (v) => { const l = Math.hypot(...v); return v.map((x) => x / l); };
const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
/* move the camera along its own line: k times the distance it has now */
window.dolly = (k) => new Promise((done) => {
  const c = S.cam.target, p = S.cam.position.map((x, i) => c[i] + (x - c[i]) * k);
  S.cam = {position: p, target: c};
  S.api.setCameraLookAt(p, c, 0, () => setTimeout(done, 300));
});
window.pose = (axis, t) => new Promise((done) => {
  const p = S.cam.position, c = S.cam.target;
  const f = norm([c[0]-p[0], c[1]-p[1], c[2]-p[2]]);
  let r = cross(f, [0, 0, 1]); if (Math.hypot(...r) < 1e-3) r = cross(f, [0, 1, 0]); r = norm(r);
  const u = cross(r, f);
  const k = {yaw: u, pitch: r, roll: f}[axis];
  const W = mul(tr(c), mul(rot(k, t), tr([-c[0], -c[1], -c[2]])));   // the turn, in world space
  const M = mul(S.Pi, mul(W, mul(S.P, S.m0)));
  S.api.setMatrix(S.id, M, () => setTimeout(done, 100));
});
</script></body></html>"""


def models(deck):
    out = {}
    for line in open(os.path.join(ROOT, deck, 'js', 'content.js'), encoding='utf-8'):
        for uid, rest in CALL.findall(line):
            m = re.search(r'aspect:\s*([\d.]+)\s*(?:/\s*([\d.]+))?', rest)
            a = (float(m.group(1)) / float(m.group(2) or 1)) if m else 4 / 3
            out.setdefault(uid, a)
    return out


def sweep(page, tmp, pre, n):
    """n poses per axis, yaw then pitch then roll, one screenshot each"""
    k = 0
    for axis in ('yaw', 'pitch', 'roll'):
        for i in range(n):
            page.evaluate('([a, t]) => pose(a, t)', [axis, 2 * math.pi * i / n])
            page.screenshot(path=os.path.join(tmp, f'{pre}{k:04d}.png'))
            k += 1


def corner(png, w):
    """the background's colour, read near the top right corner"""
    return subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', png, '-vf', f'crop=1:1:{w - 2}:2',
                           '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], check=True, capture_output=True).stdout


def union(pattern, w, h):
    """the box [x0, y0, x1, y1] that holds everything off the background in any frame"""
    px = corner(pattern % 0, w)
    # anything more than a little off the background's colour is model: white on black
    e = f'255*gt(abs(r(X,Y)-{px[0]})+abs(g(X,Y)-{px[1]})+abs(b(X,Y)-{px[2]}),30)'
    # lagfun with no decay keeps, for each pixel, the most it has been in any frame so far;
    # the last frame out is then every pixel the model has covered
    m = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', pattern, '-vf',
                        f"format=gbrp,geq=r='{e}':g='{e}':b='{e}',format=gray,lagfun=decay=1",
                        '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], check=True, capture_output=True).stdout[-w * h:]
    # Count covered pixels per row and per column, then trim TRIM of the covered pixels off
    # each side: a stray speck far from the model (a loose fragment in the scan) then cannot
    # stretch the box, while the model's own thin ends are a negligible share.
    rows = [sum(1 for v in m[y * w:(y + 1) * w] if v > 127) for y in range(h)]
    cols = [sum(1 for v in m[x::w] if v > 127) for x in range(w)]
    tot = sum(rows)
    if not tot:
        c = (w // 2 - 1, h // 2 - 1, w // 2 + 1, h // 2 + 1)
        return [*c, False, c]

    def span(c, trim=TRIM):
        cut, a, acc = trim * tot, 0, 0
        while acc + c[a] <= cut: acc += c[a]; a += 1
        b, acc = len(c) - 1, 0
        while acc + c[b] <= cut: acc += c[b]; b -= 1
        return a, b + 1
    y0, y1 = span(rows)
    x0, x1 = span(cols)
    # the model ran out of frame if even a lightly trimmed box reaches the edge: a thin tail or
    # bone tip is a tiny share of the pixels, so it counts here, while single specks do not
    ey0, ey1 = span(rows, TRIM / 20)
    ex0, ex1 = span(cols, TRIM / 20)
    edge = ex0 <= 2 or ey0 <= 2 or ex1 >= w - 2 or ey1 >= h - 2
    # framing uses the trimmed box; the final crop uses the lightly trimmed one, so thin ends stay in
    return [x0, y0, x1, y1, edge, (ex0, ey0, ex1, ey1)]


def capture(pw, uid, aspect, out):
    w, h = W, int(round(W / aspect / 2) * 2)
    tmp = tempfile.mkdtemp()
    try:
        html = PAGE % dict(w=w, h=h, uid=uid, bg=json.dumps(BG), far=FAR)
        browser = pw.chromium.launch(channel='chromium', args=['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'])
        page = browser.new_page(viewport={'width': w, 'height': h})
        # served from a made-up https origin: the viewer refuses file:// and about:blank parents
        page.route('https://bio365.invalid/**', lambda r: r.fulfill(status=200, content_type='text/html', body=html))
        page.goto('https://bio365.invalid/v.html')
        page.wait_for_function('S.ready || S.err', timeout=180000)
        if page.evaluate('S.err'):
            raise RuntimeError(page.evaluate('S.err'))
        # the "click & hold to rotate" hint stays until someone clicks the viewer: click once
        # (no drag, so the camera does not move) and let the hint fade
        page.mouse.click(12, h // 2)
        page.mouse.move(10, h - 10)  # then rest the pointer on the mask, off the viewer, so its toolbar hides
        page.wait_for_timeout(8000)  # textures, and the hint and toolbar fading
        # Frame the model: turn it through a few poses on each axis, find the box it sweeps,
        # and move the camera so that box fills FILL of the frame. A model clipped at the
        # edge is pulled back first and measured again.
        last = None  # the camera move made from the last framing that fitted
        for _ in range(8):
            sweep(page, tmp, 's', 24)
            x0, y0, x1, y1, clipped, _ = union(os.path.join(tmp, 's%04d.png'), w, h)
            ex = 2 * max(w / 2 - x0, x1 - w / 2) / w
            ey = 2 * max(h / 2 - y0, y1 - h / 2) / h
            if clipped and last is not None:
                # moving in from a framing that fitted clipped it: go back to that one and stop
                print(f'      framing: clipped after moving in; back x{1 / last:.2f}', flush=True)
                page.evaluate('(k) => dolly(k)', 1 / last)
                break
            # in steps of at most 20%: up close, perspective swells the near parts more than the estimate
            k = 1.5 if clipped else max(0.8, max(ex, ey) / FILL)
            print(f'      framing: box {x1 - x0}x{y1 - y0}, {"clipped" if clipped else "fits"}, camera x{k:.2f}', flush=True)
            if not clipped and 0.95 < k < 1.05:
                break
            last = None if clipped else k
            page.evaluate('(k) => dolly(k)', k)
        n = FPS * SECS
        # the full turn passes poses the framing sweep skipped: if one of those runs out of
        # frame, pull back and record again
        for _ in range(4):
            sweep(page, tmp, 'f', n)
            *_, clipped, box = union(os.path.join(tmp, 'f%04d.png'), w, h)
            if not clipped:
                break
            print('      full turn clipped: camera x1.12', flush=True)
            page.evaluate('(k) => dolly(k)', 1.12)
        browser.close()
        x0, y0, x1, y1 = box
        m = int(0.02 * w)
        x0, y0 = max(0, x0 - m) // 2 * 2, max(0, y0 - m) // 2 * 2
        x1, y1 = min(w, x1 + m), min(h, y1 + m)
        cw, ch = (x1 - x0) // 2 * 2, (y1 - y0) // 2 * 2
        # Some models ignore setBackground and keep a flat background of their own (grey, say).
        # Key it out onto the slide's colour.
        px = corner(os.path.join(tmp, 'f0000.png'), w)
        board = '%02x%02x%02x' % tuple(round(c * 255) for c in BG)
        key = ''
        if max(abs(a - round(b * 255)) for a, b in zip(px, BG)) > 6:
            key = f'[0]colorkey=0x{px.hex()}:0.03:0.02[k];color=c=0x{board}:s={w}x{h}[bd];[bd][k]overlay=shortest=1,'
        # cropped (and keyed) frames, then an animated WebP: a sixth the size of a GIF, and
        # no 256-colour banding
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', os.path.join(tmp, 'f%04d.png'),
                        '-filter_complex', key + f'crop={cw}:{ch}:{x0}:{y0}', os.path.join(tmp, 'o%04d.png')], check=True)
        frames = sorted(f for f in os.listdir(tmp) if f.startswith('o'))
        subprocess.run(['img2webp', '-loop', '0', '-lossy', '-q', str(QUALITY), '-m', '4', '-d', str(1000 // FPS)]
                       + [os.path.join(tmp, f) for f in frames] + ['-o', out], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def main(argv):
    from playwright.sync_api import sync_playwright
    force, only, decks = False, None, []
    it = iter(argv)
    for a in it:
        if a == '--force': force = True
        elif a == '--only': only = next(it)
        else: decks.append(a)
    failed = []
    with sync_playwright() as pw:
        for deck in decks or DECKS:
            for uid, aspect in models(deck).items():
                if only and uid != only:
                    continue
                out = os.path.join(ROOT, deck, 'img', f'3d_{uid}.webp')
                if os.path.exists(out) and not force:
                    continue
                print('  ', deck, uid, flush=True)
                try:
                    capture(pw, uid, aspect, out)
                except Exception as e:  # keep going; report at the end
                    failed.append(f'{deck} {uid}: {e}')
    if failed:
        print('failed:\n  ' + '\n  '.join(failed))
        sys.exit(1)


if __name__ == '__main__':
    main(sys.argv[1:])
