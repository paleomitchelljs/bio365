/* Parts written for the BIO 365 decks.
 *
 *   cover   (replaces intro.js's) title, a picture, an optional small sub line and credit.
 *   clues   "Key traits for identification": rows of clue chips, every row on screen at once,
 *           one answer revealed per build. A row with more: true continues the one above.
 *   grid    A small table of key terms. reveal: 'col' or 'row' brings in one column or
 *           row per build after the first (the header row and first column stay up).
 *
 *   models  Every 3D model in the deck, a tile each, showing its turning GIF. Click a tile and
 *           the live Sketchfab viewer replaces the GIF there, to turn and zoom; leaving the
 *           slide drops the viewers. For students going through the deck on their own.
 *   tips    Short lines (one per build if reveal) and an optional link card.
 *   sort    Pictures that move between three layouts, one per build: mixed up; sorted
 *           into labeled boxes (def.groups) by def.items[i].group; then lined up along the
 *           top of a tree (def.tree), each still edged in its box's color.
 *
 * Plates (plate.js) also take def.mini, a wordless tree in the header with one clade lit,
 * and def.legend, a short key under the pictures. GIF panels restart when their slide
 * comes up, so the animation starts from the beginning each time.
 */
(function () {
  'use strict';
  const D = window.Deck;

  D.parts.cover = function (def, host) {
    const d = (window.DIMS || {})[String(def.pic).replace(/^img\//, '')];
    host.innerHTML = '<div class="cover">' +
      `<div class="cv-title">${D.fmt(def.title)}</div>` +
      (def.sub ? `<div class="cv-sub">${D.fmt(def.sub)}</div>` : '') +
      `<figure class="cv-fig"><img src="${D.esc(def.pic)}" alt="" draggable="false">` +
      (def.cap ? `<figcaption>${D.fmt(def.cap)}</figcaption>` : '') + '</figure></div>';
    if (d) { const im = host.querySelector('.cv-fig img'); im.style.maxWidth = Math.round(d[0] * 2) + 'px'; im.style.maxHeight = Math.round(d[1] * 2) + 'px'; }
    return {};
  };

  /* Words-only slides set their type as large as the slide allows (up to 1.6 times the base),
   * so a table does not float small in an empty slide. Measured on first show, when laid out. */
  function grow(el, base, fits, most) {
    for (let px = Math.round(base * (most || 1.6)); px > base; px -= 1) {
      el.style.fontSize = px + 'px';
      if (fits()) return;
    }
    el.style.fontSize = base + 'px';
  }

  D.parts.clues = function (def, host) {
    const root = D.el('div', 'cl', host);
    if (def.px) root.style.fontSize = def.px + 'px';
    const rows = def.rows.map((r) => {
      const e = D.el('div', 'cl-row' + (r.more ? ' more' : ''), root);
      const c = D.el('div', 'cl-clues', e);
      if (r.more) D.el('span', 'cl-plus', c, '+');
      r.c.forEach((t) => D.el('span', 'cl-chip', c, D.fmt(t)));
      D.el('div', 'cl-arrow', e, '<svg viewBox="0 0 24 24"><path d="M4 12h15M14 6l6 6-6 6"/></svg>');
      const a = D.el('div', 'cl-ans', e, `<span>${D.fmt(r.a)}</span>`);
      return a;
    });
    let grown = false;
    return {
      show(b, how) {
        if (!grown && root.offsetHeight) {
          grown = true;
          const H = root.clientHeight - 20, W = root.clientWidth;
          grow(root, def.px || 25, () => {
            const rs = root.querySelectorAll('.cl-row');
            const top = rs[0].offsetTop, end = rs[rs.length - 1].offsetTop + rs[rs.length - 1].offsetHeight;
            return end - top <= H && Array.from(rs).every((r) => r.scrollWidth <= W);
          });
        }
        rows.forEach((a, i) => {
          const on = b >= i + 1, was = a.classList.contains('on');
          a.classList.toggle('on', on);
          if (on && !was && how === 'step') D.replay(a, 'play');
        });
      }
    };
  };

  D.parts.grid = function (def, host) {
    const t = D.el('table', 'gd' + (def.cls ? ' ' + def.cls : ''), host);
    if (def.px) t.style.fontSize = def.px + 'px';
    const cells = [];
    const all = [def.head].concat(def.rows);
    all.forEach((row, r) => {
      const tr = D.el('tr', r === 0 ? 'gd-h' : '', t);
      row.forEach((txt, c) => {
        const td = D.el(r === 0 || c === 0 ? 'th' : 'td', '', tr, D.fmt(txt == null ? '' : txt));
        cells.push({ e: td, r, c });
      });
    });
    let grown = false;
    return {
      show(b) {
        if (!grown && t.offsetHeight) {
          grown = true;
          const W = def.box[2] - 60, H = def.box[3] - 40;
          grow(t, def.px || 27, () => t.offsetWidth <= W && t.offsetHeight <= H, 2);
        }
        cells.forEach(({ e, r, c }) => {
          let on = true;
          if (def.reveal === 'col' && c > 0) on = b >= c;
          if (def.reveal === 'row' && r > 0) on = b >= r;
          e.classList.toggle('gd-off', !on);
        });
      }
    };
  };

  D.parts.models = function (def, host) {
    const root = D.el('div', 'md', host);
    const n = def.list.length;
    const cols = n <= 2 ? n : n <= 4 ? 2 : n <= 9 ? 3 : 4;
    root.style.setProperty('--cols', cols);
    const q = 'autostart=1&preload=1&ui_theme=dark&ui_infos=0&ui_controls=1&ui_stop=0&ui_inspector=0&ui_settings=0&ui_help=0&ui_vr=0&ui_ar=0&ui_annotations=0&ui_hint=2&dnt=1';
    const tiles = def.list.map((m) => {
      const t = D.el('button', 'md-tile', root);
      t.type = 'button';
      t.title = 'Load the live model: drag to turn, scroll to zoom';
      const fr = D.el('div', 'md-pic', t);
      const im = D.el('img', '', fr); im.src = m.src; im.alt = ''; im.draggable = false;
      D.el('div', 'md-go', fr, 'manipulate');
      D.el('div', 'md-name', t, D.fmt(m.name || ''));
      D.el('div', 'md-cap', t, D.fmt(m.cap));
      t.addEventListener('click', () => {
        if (fr.querySelector('iframe')) return;
        const f = D.el('iframe', '', fr);
        f.title = '3D model'; f.allow = 'autoplay; fullscreen; xr-spatial-tracking';
        f.setAttribute('allowfullscreen', ''); f.src = `https://sketchfab.com/models/${m.uid}/embed?${q}`;
        t.classList.add('live');
      });
      return t;
    });
    return {
      show() {},
      hide() { tiles.forEach((t) => { const f = t.querySelector('iframe'); if (f) f.remove(); t.classList.remove('live'); }); }
    };
  };

  D.parts.sort = function (def, host) {
    const W = def.box[2], H = def.box[3], items = def.items, groups = def.groups;
    const root = D.el('div', 'so', host);
    const color = (g) => groups.find((x) => x.key === g).color;
    const svgNS = 'http://www.w3.org/2000/svg';

    /* boxes, drawn under the pictures */
    const bw = (W - 20 * (groups.length + 1)) / groups.length;
    const boxes = groups.map((g, k) => {
      const e = D.el('div', 'so-box', root, `<div class="so-box-h">${D.fmt(g.label)}</div>`);
      e.style.cssText = `left:${20 + k * (bw + 20)}px;top:0;width:${bw}px;height:${H - 6}px;--c:${g.color};`;
      return e;
    });

    /* the tree, from the tips (in items order) down to the root */
    const n = items.length, slot = W / n, tipH = 150, top = tipH + 18, legendH = def.legend === false ? 0 : 56;
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'so-tree'); svg.setAttribute('width', W); svg.setAttribute('height', H);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); root.appendChild(svg);
    const height = (t) => typeof t === 'number' ? 0 : 1 + Math.max(...t.c.map(height));
    const rootH = height(def.tree), step = (H - legendH - top - 20) / rootH;
    const line = (x1, y1, x2, y2) => { const l = document.createElementNS(svgNS, 'line'); [['x1', x1], ['y1', y1], ['x2', x2], ['y2', y2]].forEach(([k, v]) => l.setAttribute(k, v)); svg.appendChild(l); };
    const draw = (t) => {
      if (typeof t === 'number') return { x: slot * (t + 0.5), y: top };
      const kids = t.c.map(draw), y = top + height(t) * step;
      const x = (kids[0].x + kids[kids.length - 1].x) / 2;
      kids.forEach((k) => line(k.x, k.y, k.x, y));
      line(kids[0].x, y, kids[kids.length - 1].x, y);
      if (t.n) {
        const tx = document.createElementNS(svgNS, 'text');
        tx.setAttribute('x', x); tx.setAttribute('y', y + 30); tx.setAttribute('text-anchor', 'middle');
        tx.textContent = t.n; svg.appendChild(tx);
      }
      return { x, y };
    };
    const r = draw(def.tree);
    line(r.x, r.y, r.x, r.y + 14);
    if (legendH) {
      const lg = D.el('div', 'so-legend', root);
      lg.style.cssText = `top:${H - legendH + 8}px;`;
      groups.forEach((g) => D.el('span', '', lg, D.fmt(g.short || g.label)).style.setProperty('--c', g.color));
    }

    /* the pictures and where each sits in each layout */
    const tiles = items.map((it) => {
      const e = D.el('div', 'so-tile', root);
      e.style.setProperty('--c', color(it.group));
      const pic = D.el('div', 'so-pic', e);
      const im = D.el('img', '', pic); im.src = it.src; im.alt = ''; im.draggable = false;
      D.el('div', 'so-name', e, `<span class="so-g">${D.fmt(it.name)}</span>` + (it.gloss ? `<span class="so-gl"> ${D.fmt(it.gloss)}</span>` : ''));
      return e;
    });
    const mix = def.mix || items.map((_, i) => i), cols = Math.ceil(n / 2);
    const place = { 0: [], 1: [], 2: [] };
    mix.forEach((i, k) => {
      const cw = W / cols, ch = H / 2;
      place[0][i] = { x: (k % cols) * cw + 14, y: Math.floor(k / cols) * ch + 10, w: cw - 28, h: ch - 26, f: 26 };
    });
    groups.forEach((g, k) => {
      const mine = items.map((it, i) => it.group === g.key ? i : -1).filter((i) => i >= 0);
      const ih = (H - 6 - 64 - 14 * (mine.length + 1)) / mine.length;
      mine.forEach((i, j) => { place[1][i] = { x: 20 + k * (bw + 20) + 14, y: 64 + 14 + j * (ih + 14), w: bw - 28, h: ih, f: 24 }; });
    });
    items.forEach((_, i) => { place[2][i] = { x: slot * i + 6, y: 4, w: slot - 12, h: tipH, f: 21 }; });

    return {
      show(b) {
        const st = Math.min(b, 2);
        tiles.forEach((e, i) => {
          const p = place[st][i];
          e.style.cssText += `;left:${p.x}px;top:${p.y}px;width:${p.w}px;height:${p.h}px;font-size:${p.f}px;`;
        });
        root.classList.toggle('so-sorted', st >= 1);
        root.classList.toggle('so-treed', st >= 2);
        boxes.forEach((x) => x.classList.toggle('on', st === 1));
      }
    };
  };

  D.parts.tips = function (def, host) {
    const root = D.el('div', 'tp', host);
    const ol = D.el('ol', 'tp-list', root);
    const lines = def.lines.map((l) => D.el('li', '', ol, D.fmt(l)));
    if (def.link) {
      const a = D.el('a', 'tp-link', root, `<span>${D.fmt(def.link.text)}</span><b>${D.esc(def.link.href.replace(/^https?:\/\//, ''))}</b>`);
      a.href = def.link.href; a.target = '_blank'; a.rel = 'noopener';
    }
    return {
      show(b) { lines.forEach((e, i) => e.classList.toggle('tp-off', !!def.reveal && b < i)); }
    };
  };

  /* ---------- plate additions: mini tree, legend, GIF restart ---------- */
  const plate = D.parts.plate;
  D.parts.plate = function (def, host, seg) {
    const api = plate(def, host, seg);
    const root = host.firstChild;
    if (!def.panels.length) root.classList.add('pl2-nopic');
    if (def.mini) {
      const head = root.querySelector('.pl2-head') || D.el('div', 'pl2-head', root);
      const m = D.el('div', 'pl2-mini');
      head.insertBefore(m, head.firstChild);
      D.tree.mini(m, Object.assign({ w: 150, h: 72 }, def.mini));
    }
    if (def.legend) D.el('div', 'pl2-legend', root, D.fmt(def.legend));
    const gifs = Array.from(root.querySelectorAll('img')).filter((im) => /\.(gif|webp)$/i.test(im.getAttribute('src')));
    let was = false;
    return {
      show(b, how) {
        if (!was && gifs.length) gifs.forEach((im) => { const s = im.getAttribute('src'); im.src = ''; im.src = s; });
        was = true;
        api.show(b, how);
      },
      hide() { was = false; }
    };
  };
})();
