/* The big tree's page: a zoomable drawing, a search box, and a panel for the clade picked.
 *
 * The view is a window onto tree space: u (across the tips) and d (levels above the tips),
 * each with its own scale. Every frame places everything in screen pixels, so text never
 * shrinks; node names that would overlap wait until you zoom in, the biggest clades first.
 */
(function () {
  'use strict';
  const C = window.TreeCore, NS = 'http://www.w3.org/2000/svg';
  const $ = (s) => document.querySelector(s);
  const svg = $('#cv'), stage = $('#stage'), info = $('#info');
  const full = C.parse(window.TREE_DATA);
  const index = C.index(full);
  const group = new Map(window.TREE_COLORS);
  const colorOf = (n) => { for (let x = n; x; x = x.up) if (group.has(x.name)) return group.get(x.name); return 'base'; };
  C.walk(full, (n) => { n.color = colorOf(n); });
  const byName = (name) => { let f = null; C.walk(full, (n) => { if (n.name === name) f = n; }); return f; };
  C.layout(full);

  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private window */ } } };
  let up = (store.get('b365-tree-turn') || (innerWidth > innerHeight * 0.95 ? 'up' : 'side')) === 'up';
  let L, view = null, focus = null, picks = [], only = false;   // focus: a node of the full tree; picks: [{node, text}]
  const src = (n) => n.src || n;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- geometry ---------- */
  const narrow = () => innerWidth <= 900;
  function pads() {
    const W = stage.clientWidth, H = stage.clientHeight, phone = narrow();
    const panel = !info.hidden;
    const bar = picks.length ? 52 : 0;
    const r = panel && !phone ? 350 : 0, b = panel && phone ? Math.round(H * 0.46) + 12 : 0;
    return up
      ? { W, H, l: phone ? 24 : 66, r: r + (phone ? 40 : 74), t: bar + Math.min(215, H * 0.32), b: b + 34 }
      : { W, H, l: phone ? 20 : 70, r: r + (phone ? 185 : 270), t: bar + 18, b: b + 22 };
  }
  const limits = () => up ? { u: 190, d: 125 } : { u: 92, d: 190 };
  /* widen a window that would stretch the tree too far, keeping its middle (u) or its tips (d) */
  function tame(v) {
    const p = pads(), lim = limits();
    const uPx = up ? p.W - p.l - p.r : p.H - p.t - p.b, dPx = up ? p.H - p.t - p.b : p.W - p.l - p.r;
    const uMin = uPx / lim.u, dMin = dPx / lim.d;
    const w = { u0: v.u0, u1: v.u1, d0: v.d0, d1: v.d1 };
    if (w.u1 - w.u0 < uMin) { const m = (w.u0 + w.u1) / 2; w.u0 = m - uMin / 2; w.u1 = m + uMin / 2; }
    if (w.d1 - w.d0 < dMin) w.d1 = w.d0 + dMin;
    return w;
  }
  const whole = () => tame({ u0: -0.5, u1: L.tips.length - 0.5, d0: 0, d1: L.root.h + 0.4 });
  function around(n) {
    if (!n.kids.length) { const p = n.up; return tame({ u0: n.u - 2.5, u1: n.u + 2.5, d0: 0, d1: p ? p.h + 0.6 : 2 }); }
    return tame({ u0: n.u0 - 0.6, u1: n.u1 + 0.6, d0: 0, d1: n.h + 0.7 });
  }
  /* keep some tree on the screen */
  function clamp(v) {
    const us = v.u1 - v.u0, ds = v.d1 - v.d0, n = L.tips.length, h = L.root.h;
    const cu = Math.max(0, Math.min(n - 1, (v.u0 + v.u1) / 2)), cd = Math.max(0, Math.min(h, (v.d0 + v.d1) / 2));
    return { u0: cu - us / 2, u1: cu + us / 2, d0: cd - ds / 2, d1: cd + ds / 2 };
  }

  let anim = 0;
  function go(to) {
    cancelAnimationFrame(anim);
    if (!view || still) { view = to; draw(); return; }
    const from = view, t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / 480), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(2 - 2 * k, 3) / 2;
      view = {}; for (const key of ['u0', 'u1', 'd0', 'd1']) view[key] = from[key] + (to[key] - from[key]) * e;
      draw();
      if (k < 1) anim = requestAnimationFrame(step);
    };
    anim = requestAnimationFrame(step);
  }

  /* ---------- the drawing's parts, made once per tree ---------- */
  function el(tag, attrs, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
  const meas = document.createElement('canvas').getContext('2d');
  const width = (s, font) => { meas.font = font + ' "Source Sans 3", "Segoe UI", system-ui, sans-serif'; return meas.measureText(s).width; };
  const tipName = (n) => n.label || n.name;
  const tipSub = (n) => n.label ? n.name : (n.common.toLowerCase() === n.name.toLowerCase() ? '' : n.common);

  function build() {
    L = C.layout(only && picks.length > 1 ? C.prune(full, picks) : full);
    svg.textContent = '';
    const gB = el('g', {}, svg), gT = el('g', {}, svg), gN = el('g', {}, svg), defs = el('defs', {}, svg);
    L.all.forEach((n, i) => {
      const col = `--c:var(--g-${n.color})`;
      n.gb = el('g', { style: col }, gB); n.path = el('path', {}, n.gb);
      if (n.kids.length) {
        n.g = el('g', { class: 'n ' + n.kind, style: col, tabindex: 0, role: 'button', 'aria-label': n.name + (n.common ? ', ' + n.common : '') }, gN);
        el('title', {}, n.g).textContent = n.name;
        n.hit = el('circle', { class: 'hit', r: 13 }, n.g);
        n.dot = el('circle', { r: 4.5 }, n.g);
        n.lab = el('g', {}, n.g);
        n.lines = n.kind === 'none' && n.name.includes(' + ') ? [n.name.split(' + ')[0] + ' +', n.name.split(' + ')[1]] : [n.name];
        const font = n.kind === 'taught' ? '700 13.5px' : n.kind === 'extra' ? 'italic 400 13.5px' : '400 13.5px';
        n.lw = Math.ceil(Math.max(...n.lines.map((s) => width(s, font)))) + 16; n.lh = n.lines.length * 16 + 5;
        el('rect', { x: -n.lw / 2, y: -n.lh / 2, width: n.lw, height: n.lh, rx: 6 }, n.lab);
        n.lines.forEach((s, k) => { el('text', { y: (k - (n.lines.length - 1) / 2) * 16 + 4.7 }, n.lab).textContent = s; });
      } else {
        n.g = el('g', { class: 't', style: col, tabindex: 0, role: 'button', 'aria-label': tipName(n) + (tipSub(n) ? ', ' + tipSub(n) : '') }, gT);
        const ph = window.TREE_PHOTOS[n.name];
        n.pic = null;
        if (ph && !n.label) {
          const id = 'cp' + i; n.clip = el('circle', {}, el('clipPath', { id }, defs));
          n.pic = el('image', { 'clip-path': `url(#${id})`, preserveAspectRatio: 'xMidYMid slice' }, n.g);
          n.ring = el('circle', { class: 'ph' }, n.g); n.href = ph[0];
        }
        n.txt = el('text', {}, n.g);
        n.s1 = el('tspan', {}, n.txt); n.s1.textContent = tipName(n);
        n.s2 = el('tspan', { class: 'cm' }, n.txt); n.s2.textContent = tipSub(n);
      }
      n.g.addEventListener('click', () => { if (!moved) select(src(n)); });
      n.g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(src(n)); } });
      n.g.addEventListener('focus', () => { if (n.g.matches(':focus-visible') && !onScreen(n)) go(around(n)); });
    });
  }
  let P = null, X, Y, uPx, dPx;
  function scales() {
    P = pads();
    const v = view;
    if (up) {
      uPx = (P.W - P.l - P.r) / (v.u1 - v.u0); dPx = (P.H - P.t - P.b) / (v.d1 - v.d0);
      X = (u) => P.l + (u - v.u0) * uPx; Y = (d) => P.t + (d - v.d0) * dPx;
    } else {
      uPx = (P.H - P.t - P.b) / (v.u1 - v.u0); dPx = (P.W - P.l - P.r) / (v.d1 - v.d0);
      X = (d) => P.W - P.r - (d - v.d0) * dPx; Y = (u) => P.t + (u - v.u0) * uPx;
    }
  }
  const at = (n) => up ? [X(n.u), Y(n.h)] : [X(n.h), Y(n.u)];
  function onScreen(n) { const [x, y] = at(n); return x > 0 && x < P.W - (P.r > 300 ? 350 : 0) && y > 0 && y < P.H; }

  function draw() {
    scales();
    const lit = new Set();
    const picked = new Set(picks.map((p) => p.node));
    const marks = picks.length ? [...picked] : focus && !focus.kids.length ? [focus] : [];
    marks.forEach((m) => C.lineage(m).forEach((n) => lit.add(n)));
    const any = lit.size > 0 && !(only && picks.length > 1);
    const r1 = (v) => Math.round(v * 10) / 10;
    const rects = [];
    const hits = (a) => rects.some((b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1]);

    L.all.forEach((n) => {
      const [x, y] = at(n);
      n.x = x; n.y = y;
      const on = !any || lit.has(src(n));
      n.gb.setAttribute('class', any ? (on ? 'hot' : 'dim') : '');
      if (n.up) { const [px, py] = at(n.up); n.path.setAttribute('d', up ? `M${r1(x)} ${r1(y)}V${r1(py)}H${r1(px)}` : `M${r1(x)} ${r1(y)}H${r1(px)}V${r1(py)}`); }
      else n.path.setAttribute('d', up ? `M${r1(x)} ${r1(y)}v26` : `M${r1(x)} ${r1(y)}h-26`);
      n.g.classList.toggle('dim', any && !on);
      n.g.classList.toggle('sel', src(n) === focus);
    });

    /* node names: the one picked, then the lit line, then big clades before small */
    const W = P.W, H = P.H;
    const score = (n) => (src(n) === focus ? 1e6 : 0) + (any && lit.has(src(n)) ? 1e4 : 0) + n.size * 10 + (n.kind === 'taught' ? 5 : 0) + (window.TREE_JUMPS.includes(n.name) ? 300 : 0);
    L.all.filter((n) => n.kids.length).sort((a, b) => score(b) - score(a)).forEach((n) => {
      const on = n.x > -120 && n.x < W + 120 && n.y > -40 && n.y < H + 40;
      n.g.style.display = on ? '' : 'none';
      if (!on) return;
      n.g.setAttribute('transform', `translate(${r1(n.x)} ${r1(n.y)})`);
      /* a name near the edge slides in so it can be read */
      let dx = 0;
      if (n.x > -10 && n.x < W + 10) dx = Math.max(6 + n.lw / 2 - n.x, 0) || Math.min(W - 6 - n.lw / 2 - n.x, 0);
      if (!up) dx = Math.min(dx, X(0) - 4 - n.lw / 2 - n.x);   // clear of the tip names
      const box = [n.x + dx - n.lw / 2 - 1, n.y - n.lh / 2, n.x + dx + n.lw / 2 + 1, n.y + n.lh / 2];
      const show = !hits(box) && !(up && n.y < P.t * 0.6);
      n.lab.style.display = show ? '' : 'none';
      n.dot.style.display = show ? 'none' : '';
      if (show) { n.lab.setAttribute('transform', `translate(${r1(dx)} 0)`); rects.push(box); }
    });

    /* tips */
    const every = Math.max(1, Math.ceil(11.5 / uPx));
    const px = Math.max(12, Math.min(up ? 15 : 16, 9 + uPx * 0.18));
    const flat = up && uPx >= 150;
    const pic = up ? (uPx >= 46 ? Math.min(flat ? 104 : 62, uPx - 8, P.t * 0.5) : 0) : (uPx >= 28 ? Math.min(uPx - 4, narrow() ? 46 : 74) : 0);
    L.tips.forEach((n, i) => {
      const show = n.x > -200 && n.x < W + 200 && n.y > -60 && n.y < H + 60 && (i % every === 0 || src(n) === focus || lit.has(src(n)));
      n.g.style.display = show ? '' : 'none';
      if (!show) return;
      n.g.setAttribute('transform', `translate(${r1(n.x)} ${r1(n.y)})`);
      const s = n.pic ? pic : 0;
      if (n.pic) {
        n.pic.style.display = n.ring.style.display = s ? '' : 'none';
        if (s) {
          if (n.href) { n.pic.setAttribute('href', n.href); n.href = null; }
          const cx = up ? 0 : 6 + s / 2, cy = up ? -5 - s / 2 : 0;
          const A = { cx, cy, r: s / 2 };
          for (const k in A) { n.clip.setAttribute(k, A[k]); n.ring.setAttribute(k, A[k]); }
          n.pic.setAttribute('x', cx - s / 2); n.pic.setAttribute('y', cy - s / 2); n.pic.setAttribute('width', s); n.pic.setAttribute('height', s);
        }
      }
      n.txt.style.fontSize = px + 'px';
      const two = up ? flat : uPx >= 34;        // the common name on a second line
      const sub = tipSub(n);
      /* rotated names must clear the top of the drawing: the common name goes first */
      const room = !up || flat || width(n.name + '  ' + sub, '700 ' + px + 'px') * 0.88 + (s || 0) + 10 < P.t - (picks.length ? 52 : 0);
      n.s2.style.display = sub && room && (two || !narrow()) ? '' : 'none';
      n.s2.setAttribute('dx', two ? 0 : 7);
      ['x', 'y'].forEach((k) => { n.s1.removeAttribute(k); n.s2.removeAttribute(k); });
      if (flat) {
        n.txt.removeAttribute('transform'); n.txt.setAttribute('text-anchor', 'middle');
        const y0 = -s - 14 - (sub ? 18 : 0);
        n.s1.setAttribute('x', 0); n.s1.setAttribute('y', y0); n.s2.setAttribute('x', 0); n.s2.setAttribute('y', y0 + 18);
      } else if (up) {
        n.txt.setAttribute('text-anchor', 'start'); n.txt.setAttribute('transform', `translate(${px * 0.3} ${-(s ? s + 12 : 8)}) rotate(-62)`);
      } else {
        n.txt.setAttribute('text-anchor', 'start'); n.txt.removeAttribute('transform');
        const x0 = s ? s + 14 : 8;
        n.s1.setAttribute('x', x0); n.s1.setAttribute('y', two && sub ? -1 : px * 0.35);
        if (two) { n.s2.setAttribute('x', x0); n.s2.setAttribute('y', px + 1); }
      }
    });
  }

  /* ---------- pan and zoom ---------- */
  function zoomAt(sx, sy, k) {
    scales();
    const uS = up ? sx : sy, dS = up ? sy : sx;
    const uL = up ? P.l : P.t, uN = up ? P.W - P.l - P.r : P.H - P.t - P.b;
    const u = view.u0 + (uS - uL) / uPx;
    const d = up ? view.d0 + (dS - P.t) / dPx : view.d0 + (P.W - P.r - dS) / dPx;
    const max = whole(), lim = limits();
    let us = (view.u1 - view.u0) / k, ds = (view.d1 - view.d0) / k;
    us = Math.max(uN / lim.u, Math.min(us, (max.u1 - max.u0) * 1.1));
    const dN = up ? P.H - P.t - P.b : P.W - P.l - P.r;
    ds = Math.max(dN / lim.d, Math.min(ds, (max.d1 - max.d0) * 1.1));
    const fu = (u - view.u0) / (view.u1 - view.u0), fd = (d - view.d0) / (view.d1 - view.d0);
    return clamp({ u0: u - fu * us, u1: u + (1 - fu) * us, d0: d - fd * ds, d1: d + (1 - fd) * ds });
  }
  function panBy(dx, dy) {
    scales();
    const du = -(up ? dx : dy) / uPx, dd = (up ? -dy : dx) / dPx;
    view = clamp({ u0: view.u0 + du, u1: view.u1 + du, d0: view.d0 + dd, d1: view.d1 + dd });
  }
  svg.addEventListener('wheel', (e) => {
    e.preventDefault(); cancelAnimationFrame(anim);
    const b = svg.getBoundingClientRect();
    const unit = e.deltaMode === 1 ? 18 : 1;
    if (e.shiftKey || (!e.ctrlKey && Math.abs(e.deltaX) > Math.abs(e.deltaY))) panBy(-(e.deltaX || e.deltaY) * unit, 0);
    else view = zoomAt(e.clientX - b.left, e.clientY - b.top, Math.exp(-e.deltaY * unit * (e.ctrlKey ? 0.012 : 0.0022)));
    draw();
  }, { passive: false });
  const ptr = new Map(); let moved = false, travel = 0;
  svg.addEventListener('pointerdown', (e) => { if (e.button) return; cancelAnimationFrame(anim); ptr.set(e.pointerId, [e.clientX, e.clientY]); if (ptr.size === 1) { travel = 0; moved = false; } });
  window.addEventListener('pointermove', (e) => {
    const p = ptr.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p[0], dy = e.clientY - p[1];
    const b = svg.getBoundingClientRect();
    if (ptr.size === 2) {
      const o = [...ptr].find(([id]) => id !== e.pointerId)[1];
      const d0 = Math.hypot(p[0] - o[0], p[1] - o[1]), d1 = Math.hypot(e.clientX - o[0], e.clientY - o[1]);
      moved = true;
      view = zoomAt((e.clientX + o[0]) / 2 - b.left, (e.clientY + o[1]) / 2 - b.top, d0 ? d1 / d0 : 1);
      panBy(dx / 2, dy / 2); draw();
    } else {
      travel += Math.abs(dx) + Math.abs(dy);
      if (travel > 6) { moved = true; svg.classList.add('drag'); panBy(dx, dy); draw(); }
    }
    ptr.set(e.pointerId, [e.clientX, e.clientY]);
  });
  const lift = (e) => { if (ptr.delete(e.pointerId) && !ptr.size) { svg.classList.remove('drag'); } };
  window.addEventListener('pointerup', lift); window.addEventListener('pointercancel', lift);
  svg.addEventListener('dblclick', (e) => { if (e.target.closest('.n, .t')) return; const b = svg.getBoundingClientRect(); go(zoomAt(e.clientX - b.left, e.clientY - b.top, 2)); });

  /* ---------- picking a clade ---------- */
  const drawn = (n) => L.all.find((x) => src(x) === n);
  function select(n, opt) {
    focus = n;
    panel(); crumbs();
    const d = n && drawn(n);
    if (!(opt && opt.stay)) go(d ? around(d) : whole()); else draw();
    const hash = n && n !== full ? '#' + encodeURIComponent(n.name) : '';
    history.replaceState(null, '', location.pathname + location.search + hash);
  }
  const btn = (text, cls, fn, parent) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls || ''; b.textContent = text; b.addEventListener('click', fn); parent.appendChild(b); return b; };
  const add = (tag, text, cls, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; parent.appendChild(e); return e; };

  function panel() {
    const n = focus;
    info.hidden = !n; info.textContent = '';
    if (!n) return;
    const x = btn('', 'ic close', () => select(null, { stay: true }), info);
    x.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>'; x.setAttribute('aria-label', 'Close');
    add('h2', n.name, '', info);
    if (n.common && n.common.toLowerCase() !== n.name.toLowerCase()) add('div', n.common, 'common', info);
    if (n.kind === 'extra') add('p', 'This name was not used in lecture.', 'small', info);
    if (n.kind === 'none') add('p', 'This node has no standard name.', 'small', info);
    if (n.also.length) add('p', 'Also called ' + n.also.join(', '), 'small', info);
    if (n.inside.length) add('p', 'Includes ' + n.inside.join(', '), 'small', info);
    const ph = window.TREE_PHOTOS[n.name];
    if (ph && !n.kids.length) {
      const im = add('img', '', '', info); im.src = ph[0]; im.alt = n.name; im.style.objectPosition = '50% 40%';
      add('div', ph[1], 'credit', info);
    }
    if (n.traits.length) { add('h3', 'Features', '', info); const ul = add('ul', '', '', info); n.traits.forEach((t) => add('li', t, '', ul)); }
    const chips = (title, nodes) => { add('h3', title, '', info); const c = add('div', '', 'chips', info); nodes.forEach((k) => btn(k.name, '', () => select(k), c)); };
    if (n.kids.length) chips('Splits into', n.kids);
    if (n.up) chips(n.up.poly ? 'Same split' : 'Sister group', n.up.kids.filter((k) => k !== n));
    if (n.animals.length) {
      add('h3', 'Animals', '', info); const c = add('div', '', 'chips', info);
      n.animals.forEach((a) => { const b = btn(a, '', () => togglePick(n, a), c); b.setAttribute('aria-pressed', String(has(n, a))); });
    }
  }
  function crumbs() {
    const box = $('#crumbs'); box.textContent = '';
    const line = C.lineage(focus || full);
    line.forEach((n, i) => {
      if (i) add('span', '›', '', box);
      const b = btn(n.name, n.kind, () => select(n), box);
      if (n === focus) b.setAttribute('aria-current', 'true');
    });
    box.scrollLeft = box.scrollWidth;
  }

  /* ---------- a list of animals ---------- */
  const has = (n, a) => picks.some((p) => p.node === n && p.text === a);
  function togglePick(n, a) {
    picks = has(n, a) ? picks.filter((p) => !(p.node === n && p.text === a)) : picks.concat({ node: n, text: a });
    if (picks.length < 2) only = false;
    changed();
  }
  function changed(refit) {
    if (only || refit) { build(); info.hidden = true; focus = null; }
    list(); panel(); crumbs();
    if (only || refit) go(whole()); else draw();
  }
  function list() {
    const box = $('#picks'); box.hidden = !picks.length; box.textContent = '';
    picks.forEach((p) => { const b = btn(p.text, '', () => togglePick(p.node, p.text), box); add('span', '×', 'x', b); b.setAttribute('aria-label', 'Remove ' + p.text); });
    if (picks.length > 1) {
      const b = btn('Only these', '', () => { only = !only; changed(true); }, box); b.setAttribute('aria-pressed', String(only));
    }
    if (picks.length) btn('Clear', '', () => { const was = only; picks = []; only = false; changed(was); }, box);
  }

  /* ---------- search ---------- */
  const q = $('#q'), ul = $('#hits'); let found = [], sel = 0;
  function showHits() {
    found = C.search(index, q.value).slice(0, 9); sel = 0;
    ul.hidden = !found.length; q.setAttribute('aria-expanded', String(!!found.length)); ul.textContent = '';
    found.forEach((h, i) => {
      const li = add('li', '', '', ul); li.setAttribute('role', 'option'); li.setAttribute('aria-selected', String(i === sel));
      add('b', h.text, '', li); add('span', h.hint, '', li);
      li.addEventListener('pointerdown', (e) => { e.preventDefault(); take(h); });
    });
  }
  function take(h) {
    q.value = ''; showHits();
    if (h.animal) {
      if (!has(h.node, h.animal)) picks = picks.concat({ node: h.node, text: h.animal });
      if (picks.length > 1 || only) { focus = null; changed(); if (!only) go(whole()); } else { list(); select(h.node); }
    } else { if (only) { only = false; build(); list(); } q.blur(); select(h.node); }
  }
  q.addEventListener('input', showHits);
  q.addEventListener('blur', () => { ul.hidden = true; q.setAttribute('aria-expanded', 'false'); });
  q.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : found.length - 1)) % Math.max(1, found.length); [...ul.children].forEach((li, i) => li.setAttribute('aria-selected', String(i === sel))); }
    else if (e.key === 'Enter' && found[sel]) { e.preventDefault(); take(found[sel]); }
    else if (e.key === 'Escape') { q.value = ''; showHits(); q.blur(); }
    e.stopPropagation();
  });

  /* ---------- buttons and keys ---------- */
  const jumps = $('#jumps');
  const home = () => { focus = null; if (only) { only = false; build(); list(); } select(null); };
  window.TREE_JUMPS.forEach((name) => {
    const n = byName(name), b = btn('', '', () => { if (only) { only = false; build(); list(); } select(n); }, jumps);
    const i = add('i', '', '', b); i.style.setProperty('--c', `var(--g-${n.color})`); b.appendChild(document.createTextNode(name));
  });
  const mid = () => { scales(); return [P.l + (P.W - P.l - P.r) / 2, P.t + (P.H - P.t - P.b) / 2]; };
  const zin = () => { const [x, y] = mid(); go(zoomAt(x, y, 1.6)); }, zout = () => { const [x, y] = mid(); go(zoomAt(x, y, 1 / 1.6)); };
  const turn = () => { up = !up; store.set('b365-tree-turn', up ? 'up' : 'side'); view = null; go(focus && drawn(focus) ? around(drawn(focus)) : whole()); };
  const dark = () => { const t = document.documentElement.getAttribute('data-theme'); return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; };
  const theme = () => { const t = dark() ? 'light' : 'dark'; document.documentElement.setAttribute('data-theme', t); store.set('b365-theme', t); };
  $('#zin').onclick = zin; $('#zout').onclick = zout; $('#fit').onclick = home; $('#turn').onclick = turn; $('#theme').onclick = theme;
  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    if (k === '+' || k === '=') zin(); else if (k === '-') zout(); else if (k === '0' || k === 'Home') home();
    else if (k === 'Escape') { if (focus && focus.up) select(focus.up); else home(); }
    else if (k === 'r' || k === 'R') turn(); else if (k === 't' || k === 'T') theme();
    else if (k === '/') q.focus();
    else if (k.startsWith('Arrow')) { const s = 70; panBy(k === 'ArrowLeft' ? s : k === 'ArrowRight' ? -s : 0, k === 'ArrowUp' ? s : k === 'ArrowDown' ? -s : 0); draw(); }
    else return;
    e.preventDefault();
  });
  let rz = 0;
  window.addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { view = focus && drawn(focus) ? around(drawn(focus)) : whole(); draw(); }); });

  function fromHash() {
    let name = ''; try { name = decodeURIComponent(location.hash.slice(1)); } catch (e) { /* a broken link */ }
    const n = name && byName(name);
    if (n) { focus = n; panel(); }
    crumbs(); view = n ? around(drawn(n)) : whole(); draw();
  }
  window.addEventListener('hashchange', fromHash);
  build(); fromHash();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { build(); draw(); });
})();
