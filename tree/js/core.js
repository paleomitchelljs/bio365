/* The big tree's data and arithmetic, with no page: parse, search index, pruning, layout. */
(function () {
  'use strict';
  const C = window.TreeCore = {};
  const list = (s) => (s || '').split(',').map((x) => x.trim()).filter(Boolean);
  const semi = (s) => (s || '').split(';').map((x) => x.trim()).filter(Boolean);

  C.parse = function (src) {
    const stack = [];
    let root = null;
    src.split('\n').forEach((raw) => {
      if (!raw.trim()) return;
      const depth = raw.match(/^ */)[0].length / 2;
      const f = raw.trim().split('|').map((s) => s.trim());
      let name = f[0], poly = false, kind = 'taught';
      if (name[0] === '~') { poly = true; name = name.slice(1); }
      if (name[0] === '?') { kind = 'extra'; name = name.slice(1); }
      else if (name[0] === '+') { kind = 'none'; name = name.slice(1); }
      const other = list(f[2]);
      const n = {
        name, kind, poly, common: f[1] || '',
        also: other.filter((x) => x[0] === '=').map((x) => x.slice(1)), inside: other.filter((x) => x[0] !== '='),
        traits: semi(f[3]), animals: list(f[4]), kids: [], up: null
      };
      stack.length = depth;
      if (depth) { n.up = stack[depth - 1]; n.up.kids.push(n); } else root = n;
      stack[depth] = n;
    });
    return root;
  };

  C.walk = function (n, fn) { fn(n); n.kids.forEach((k) => C.walk(k, fn)); };
  C.lineage = (n) => { const out = []; for (let x = n; x; x = x.up) out.unshift(x); return out; };
  C.inside = (n, c) => { for (let x = n; x; x = x.up) if (x === c) return true; return false; };

  /* Everything that can be typed: clades, their other names, animals. */
  C.index = function (root) {
    const out = [];
    C.walk(root, (n) => {
      if (n.kind !== 'none') out.push({ text: n.name, node: n, hint: n.common });
      n.also.forEach((t) => out.push({ text: t, node: n, hint: n.name }));
      n.inside.forEach((t) => out.push({ text: t, node: n, hint: 'in ' + n.name }));
      n.animals.forEach((t) => out.push({ text: t, node: n, hint: n.name, animal: t }));
      if (n.common && !n.animals.includes(n.common)) out.push({ text: n.common, node: n, hint: n.name, common: true });
    });
    return out;
  };
  C.search = function (index, q) {
    q = q.trim().toLowerCase();
    if (!q) return [];
    const rank = (t) => { t = t.toLowerCase(); return t === q ? 0 : t.startsWith(q) ? 1 : t.split(/[\s-]/).some((w) => w.startsWith(q)) ? 2 : t.includes(q) ? 3 : 9; };
    return index.map((e, i) => ({ e, i, r: rank(e.text) + (e.common ? 0.5 : 0) })).filter((x) => x.r < 9).sort((a, b) => a.r - b.r || a.i - b.i).map((x) => x.e);
  };

  /* The tree cut down to some animals: picks = [{node: tip, text}]. A tip with two animals becomes
   * a node holding both; nodes left with one branch are dropped. Copies carry src, the node in the full tree. */
  C.prune = function (root, picks) {
    function build(n) {
      const copy = Object.assign({}, n, { src: n, kids: [], up: null });
      if (!n.kids.length) {
        const mine = picks.filter((p) => p.node === n);
        if (!mine.length) return null;
        const leaves = mine.map((p) => Object.assign({}, copy, { label: p.text, kids: [] }));
        if (leaves.length === 1) return leaves[0];
        copy.kids = leaves;
      } else {
        copy.kids = n.kids.map(build).filter(Boolean);
        if (!copy.kids.length) return null;
        if (copy.kids.length === 1) return copy.kids[0];
      }
      copy.kids.forEach((k) => { k.up = copy; });
      return copy;
    }
    return build(root);
  };

  /* u: place among the tips; h: levels above the tips. */
  C.layout = function (root) {
    const tips = [], all = [];
    (function go(n) {
      all.push(n);
      if (!n.kids.length) { n.u = tips.length; n.h = 0; n.u0 = n.u1 = n.u; tips.push(n); n.size = 1; return; }
      n.kids.forEach(go);
      const a = n.kids[0], z = n.kids[n.kids.length - 1];
      n.u = (a.u + z.u) / 2; n.u0 = a.u0; n.u1 = z.u1;
      n.h = 1 + Math.max(...n.kids.map((k) => k.h));
      n.size = n.kids.reduce((s, k) => s + k.size, 0);
    })(root);
    return { root, tips, all };
  };
})();
