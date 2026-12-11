/* The big tree against the course tree, no browser needed:  node tests/tree.test.js */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const window = { Deck: { parts: {} } };
const ctx = vm.createContext({ window, console });
for (const f of ['shared/js/coursetree.js', 'shared/js/parts/tree.js', 'tree/js/data.js', 'tree/js/core.js', 'tree/js/photos.js'])
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
const C = window.TreeCore, T = window.Deck.tree;
let checks = 0, fails = 0;
const check = (name, ok, d) => { checks++; if (!ok) { fails++; console.log('FAIL  ' + name + (d ? '  ' + d : '')); } };

const root = C.parse(window.TREE_DATA), { tips, all } = C.layout(root);
const nodes = all.filter((n) => n.kids.length);
all.forEach((n) => check('name on every node', !!n.name));
check('unique names', new Set(all.map((n) => n.name)).size === all.length);
nodes.forEach((n) => check(n.name + ': two branches unless unsettled', n.poly ? n.kids.length > 2 : n.kids.length === 2, String(n.kids.length)));
tips.forEach((t) => {
  check(t.name + ': has animals', t.animals.length > 0);
  const p = window.TREE_PHOTOS[t.name];
  check(t.name + ': photo', !!p && fs.existsSync(path.join(ROOT, 'tree', p[0])));
});
window.TREE_JUMPS.concat(window.TREE_COLORS.map((c) => c[0])).forEach((j) => check('jump or colour ' + j, all.some((n) => n.name === j)));

/* Where each of our tips is in the course tree: itself, or the animals it lists there. */
const course = T.course();
const cAll = []; (function w(n, up) { n.cup = up; cAll.push(n); n.kids.forEach((k) => w(k, n)); })(course, null);
const cFind = (t) => cAll.find((n) => [t.name, ...t.also].some((x) => T.matches(n, x)));
const OWN = { Galliformes: 1, Anseriformes: 1 };
const where = new Map();
tips.forEach((t) => { const c = cFind(t); if (c) where.set(t, c); else console.log('not in the course tree by name: ' + t.name); });
check('almost every tip found in the course tree', where.size >= tips.length - 1, where.size + ' of ' + tips.length);
/* Same topology: for every three tips, the pair our tree joins first is not split by the course tree. */
const line = (n, k) => { const o = []; for (let x = n; x; x = x[k]) o.push(x); return o; };
const mrca = (a, b, k) => { const s = new Set(line(a, k)); return line(b, k).find((x) => s.has(x)); };
const depth = (n, k) => line(n, k).length;
const L = [...where.keys()];
let triples = 0, bad = [];
for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) for (let m = j + 1; m < L.length; m++) {
  const q = [[i, j], [i, m], [j, m]];
  const ours = q.map(([a, b]) => depth(mrca(L[a], L[b], 'up'), 'up'));
  const theirs = q.map(([a, b]) => depth(mrca(where.get(L[a]), where.get(L[b]), 'cup'), 'cup'));
  const best = ours.indexOf(Math.max(...ours)), tb = theirs.indexOf(Math.max(...theirs));
  const solved = (v) => new Set(v).size > 1;
  triples++;
  if (solved(ours) && solved(theirs) && best !== tb) bad.push([L[i].name, L[j].name, L[m].name].join('/'));
}
check('same branching order as the course tree', bad.length === 0, bad.slice(0, 4).join('; '));
/* Pruning keeps n tips and n - 1 nodes. */
const idx = C.index(root);
const pick = (w) => { const e = idx.find((x) => x.animal === w); return { node: e.node, text: w }; };
const pr = C.layout(C.prune(root, ['sea lamprey', 'skate', 'catfish', 'gray tree frog', 'midwife toad', 'tailed frog', 'platypus', 'kangaroo', 'mouse', 'ostrich', 'duck'].map(pick)));
check('11 animals: 11 tips, 10 nodes', pr.tips.length === 11 && pr.all.length === 21, pr.tips.length + '/' + pr.all.length);
check('search finds an animal', C.search(idx, 'catfish')[0].node.name === 'Ostariophysi');
console.log(`${tips.length} tips, ${nodes.length} nodes (${nodes.filter((n) => n.kind === 'taught').length} named in lecture); ${triples} triples compared`);
console.log(`${checks - fails}/${checks} checks passed`);
process.exit(fails ? 1 : 0);
