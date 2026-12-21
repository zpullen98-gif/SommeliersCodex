/* check-join: the gate of the join file, js/data-join.js (codex67, 21 December 2026).

   node .scripts/check-join.js [Codex root]
   OOT_SHARED names the shared folder that holds the house pack and the printed list (default
   ../WorldTable/static/shared beside the Codex). No browser: the file is read in a sandbox and
   held against the sources and the build.

   One check per rule, each named, and one mutation per check: a scratch copy of one file, held
   in memory, that breaks the rule and must be caught by the check that names it. The rules: the
   file is the build's own; every source id holds one key; the ids join; no ambiguous name is
   joined; the hand list of aliases names no ambiguous name and joins what it names; Leflaive,
   Krug and Gouges each one key holding every page that names them and no other producer; a key
   is on our list only by a served wine or a bottle the list prints now; the kinds; the voice. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const root = path.resolve(process.argv.slice(2).find((a) => a.charAt(0) !== '-') || path.join(__dirname, '..'));
if (process.argv.includes('--help')) { console.log('node .scripts/check-join.js [Codex root]\nOOT_SHARED names the shared folder.'); process.exit(0); }
const shared = path.resolve(process.env.OOT_SHARED || path.join(root, '..', 'WorldTable', 'static', 'shared'));
process.env.OOT_SHARED = shared;
const B = require(path.join(__dirname, 'build-join.cjs'));
const FILE = 'js/data-join.js', BUILD = '.scripts/build-join.cjs';

function voiceProblems(s) {
  const out = [];
  if (s.indexOf(String.fromCharCode(0x2014)) >= 0) out.push('a long dash');
  if (s.indexOf(String.fromCharCode(0x2013)) >= 0) out.push('an en dash');
  if (/\x20-{1,2}\x20/.test(s)) out.push('a spaced hyphen');
  if (/[^-]-{2}[^-\w(]/.test(s)) out.push('a double hyphen');
  return out;
}
const built = B.build();
const ITEMS = built.items;

function run(over) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : String(detail || '') });
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : fs.readFileSync(path.join(root, rel), 'utf8');
  const text = read(FILE);
  check('the join file is the build\'s own (node .scripts/build-join.cjs --check)', text === built.text, 'stale: rebuild it');
  let J = null;
  try { const ctx = {}; vm.createContext(ctx); vm.runInContext(text.replace(/^var CODEX_JOIN/m, 'this.CODEX_JOIN'), ctx); J = ctx.CODEX_JOIN; } catch (e) { J = null; }
  if (!J) { check('the join file reads', false, 'it does not parse'); return results; }
  const keyOf = (src, id) => { const v = (J[src] || {})[id]; return Array.isArray(v) ? v[0] : v; };
  const keys = new Map(J.keys.map((r) => [r[0], r]));
  const members = new Map();
  ITEMS.forEach((it) => { const k = keyOf(it.src, it.id); if (!members.has(k)) members.set(k, []); members.get(k).push(it); });

  const lost = ITEMS.filter((it) => !keys.has(keyOf(it.src, it.id))).map((it) => it.src + ':' + it.id);
  const count = { lib: 0, house: 0, wine: 0, flag: 0, champ: 0, list: 0 };
  ITEMS.forEach((it) => { count[it.src]++; });
  const sizes = Object.keys(count).map((s) => s + ' ' + Object.keys(J[s] || {}).length + '/' + count[s]);
  check('every source id holds one key (' + sizes.join(', ') + ')', lost.length === 0 && Object.keys(count).every((s) => Object.keys(J[s] || {}).length === count[s]) && keys.size === J.keys.length, lost.slice(0, 4).join(' ') + ' ' + sizes.join(', '));

  const apart = ITEMS.filter((it) => (it.src === 'flag' || it.src === 'champ') && it.pid && (J.lib || {})[it.pid] && keyOf(it.src, it.id) !== keyOf('lib', it.pid)).map((it) => it.src + ':' + it.id);
  check('the ids join: every flagship and Champagne house with a producerId stands with its library page', apart.length === 0, apart.slice(0, 4).join(' '));

  const ambSet = new Set((J.ambiguous || []).map(B.whole));
  const ambBad = [];
  members.forEach((its, k) => {
    its.forEach((it) => { if (it.names.some((n) => ambSet.has(B.whole(n))) && its.length > 1) ambBad.push(k + ' joins ' + it.name); });
    /* two sources that name a shared word stand together only by a name they print alike, an id or an alias */
    (J.ambiguous || []).forEach((a) => {
      const w = B.fold(a);
      const named = its.filter((it) => !it.pid && it.names.some((n) => (' ' + B.bare(n) + ' ').indexOf(' ' + w + ' ') >= 0));
      const alias = (x, y) => (J.aliases || []).some(([p, q]) => [p, q].every((n) => x.names.concat(y.names).some((m) => B.whole(m) === B.whole(n))));
      named.forEach((x, i) => named.slice(i + 1).forEach((y) => {
        const bx = new Set(x.names.map(B.bare));
        if (!y.names.some((n) => bx.has(B.bare(n))) && !alias(x, y)) ambBad.push(k + ' joins ' + x.name + ' and ' + y.name);
      }));
    });
  });
  check('no ambiguous name is joined: a source printed under one stands alone, and no key draws together two names that share ' + (J.ambiguous || []).slice(0, 5).join(', '), ambBad.length === 0 && ['Gouges', 'Michel', 'Drouhin', 'Coche', 'Colin'].every((x) => (J.ambiguous || []).indexOf(x) >= 0), ambBad.slice(0, 4).join('; '));

  const alBad = [];
  (J.aliases || []).forEach(([a, b]) => {
    if (B.amb(a) || B.amb(b) || ambSet.has(B.whole(a)) || ambSet.has(B.whole(b))) { alBad.push('names an ambiguous name: ' + a + ' / ' + b); return; }
    const A = ITEMS.filter((it) => it.names.some((n) => B.whole(n) === B.whole(a))), C = ITEMS.filter((it) => it.names.some((n) => B.whole(n) === B.whole(b)));
    if (A.length && C.length && A.some((x) => keyOf(x.src, x.id) !== keyOf(C[0].src, C[0].id))) alBad.push('keeps apart ' + a + ' / ' + b);
  });
  check('the hand list of aliases (' + (J.aliases || []).length + ') names no ambiguous name and joins what it names', alBad.length === 0 && (J.aliases || []).some((x) => x[0] === 'Leflaive') && (J.aliases || []).some((x) => x[0] === 'Maison Krug'), alBad.slice(0, 4).join('; '));

  const holds = (src, id, k) => keyOf(src, id) === k;
  const lef = keyOf('lib', 'p-dom-leflaive'), krug = keyOf('lib', 'p-krug'), gou = keyOf('lib', 'p-dom-henri-gouges');
  const three = [
    lef && holds('flag', 'fl-i679e293', lef) && holds('house', 'c-g2w2fpac', lef) && holds('wine', 'w-rxpw0uhb', lef) && holds('wine', 'w-iuzjmgz4', lef) && holds('list', 'domaine-leflaive', lef) && !holds('list', 'leflaive-associes', lef) && !holds('lib', 'p-olivier-leflaive', lef),
    krug && holds('flag', 'fl-4rgb90w0', krug) && holds('champ', 'krug', krug) && holds('house', 'c-3v9yv0cu', krug) && holds('list', 'krug', krug) && !holds('lib', 'p-charles-krug', krug) && !holds('list', 'kruger-rumpf', krug),
    gou && holds('house', 'c-h101betq', gou) && holds('list', 'henri-gouges', gou) && holds('wine', 'w-64x4h6hs', gou)
  ];
  check('Leflaive, Krug and Gouges: each one key holding every page that names it, and no other producer', three.every(Boolean), JSON.stringify(three));

  const onBad = [];
  J.keys.forEach((r) => {
    const its = members.get(r[0]) || [];
    const want = its.some((it) => (it.src === 'wine' && !it.past) || (it.src === 'list' && it.on > 0)) ? 1 : 0;
    if (r[5] !== want) onBad.push(r[0] + ' ' + r[5] + ' for ' + want);
  });
  check('a past wine is never on our list: a key is on our list only by a served wine or a bottle the list prints now', onBad.length === 0, onBad.slice(0, 4).join('; '));

  const kindBad = J.keys.filter((r) => !/^(g|h)?f?$/.test(r[4]) || (r[4].indexOf('f') >= 0) !== (members.get(r[0]) || []).some((it) => it.src === 'flag')).map((r) => r[0] + ' ' + r[4]);
  check('the kinds: grower or house at most, and flagship exactly where the key holds a flagship', kindBad.length === 0, kindBad.slice(0, 4).join('; '));

  const voice = voiceProblems(read(BUILD)).concat(voiceProblems(text)).concat(voiceProblems(read('.scripts/check-join.js')));
  check('the build, the file and this gate carry no dash of any spelling', voice.length === 0, voice.join(', '));
  return results;
}

const swap = (rel, fn) => { const t = fs.readFileSync(path.join(root, rel), 'utf8'); return { [rel]: fn(t) }; };
const LINE = (src) => new RegExp('^  ' + src + ': (\\{.*\\})(,?)$', 'm');
const keyIn = (t, src, id) => { const o = JSON.parse(LINE(src).exec(t)[1]); const v = o[id]; return Array.isArray(v) ? v[0] : v; };
const setIn = (t, src, id, key) => t.replace(LINE(src), (line, js, comma) => { const o = JSON.parse(js); if (Array.isArray(o[id])) o[id][0] = key; else o[id] = key; return '  ' + src + ': ' + JSON.stringify(o) + comma; });
const MUTATIONS = [
  ['the join file stale', () => swap(FILE, (t) => t.replace('"keys":', '"keys":1+')), 'the join file is the build\'s own'],
  ['a library page with no key', () => swap(FILE, (t) => t.replace('"p-dom-leflaive":"leflaive",', '')), 'every source id holds one key'],
  ['a flagship parted from its library page', () => swap(FILE, (t) => setIn(t, 'flag', 'fl-4rgb90w0', keyIn(t, 'lib', 'p-charles-krug'))), 'the ids join'],
  ['an ambiguous name joined', () => swap(FILE, (t) => setIn(t, 'list', 'bruno-colin', keyIn(t, 'list', 'marc-colin'))), 'no ambiguous name is joined'],
  ['an alias that names an ambiguous name', () => swap(FILE, (t) => t.replace('aliases: [["Leflaive","Domaine Leflaive"],', 'aliases: [["Leflaive","Domaine Leflaive"],["Colin","Domaine Marc Colin et Fils"],')), 'the hand list of aliases'],
  ['Olivier Leflaive joined to Domaine Leflaive', () => swap(FILE, (t) => setIn(t, 'lib', 'p-olivier-leflaive', 'leflaive')), 'Leflaive, Krug and Gouges'],
  ['a past wine offered as on our list', () => swap(FILE, (t) => {
    const ctx = {}; vm.createContext(ctx); vm.runInContext(t.replace(/^var CODEX_JOIN/m, 'this.CODEX_JOIN'), ctx);
    const J = ctx.CODEX_JOIN, gone = new Set(), live = new Set();
    Object.keys(J.list).forEach((id) => { const v = J.list[id]; if (v[1] > 0) live.add(v[0]); else if (v[2] > 0) gone.add(v[0]); });
    ITEMS.forEach((it) => { if (it.src === 'wine' && !it.past) live.add(J.wine[it.id]); });
    const k = [...gone].find((x) => !live.has(x));
    return t.replace(JSON.stringify(J.keys.find((r) => r[0] === k)), JSON.stringify(J.keys.find((r) => r[0] === k).slice(0, 5).concat([1])));
  }), 'a past wine is never on our list'],
  ['a flagship drawn as no flagship', () => swap(FILE, (t) => t.replace('["leflaive","Domaine Leflaive","France","Burgundy","gf",1]', '["leflaive","Domaine Leflaive","France","Burgundy","g",1]')), 'the kinds'],
  ['a dash in the build', () => swap(BUILD, (t) => t.replace('The join, in this order', 'The join ' + String.fromCharCode(0x2014) + ' in this order')), 'the build, the file and this gate']
];

const shipped = run({});
let failed = 0;
shipped.forEach((r) => { console.log((r.pass ? '  ok    ' : '  FAIL  ') + r.name + (r.pass ? '' : '  :: ' + r.detail)); if (!r.pass) failed++; });
console.log('');
console.log('the mutations (check-join)');
let caught = 0;
const only = process.env.JOIN_MUTATION || '';
const covered = new Set();
for (const [what, make, name] of MUTATIONS) {
  if (only && !only.split('|').some((w) => what.indexOf(w) >= 0)) continue;
  let res;
  try { res = run(make()); } catch (e) { res = [{ name: 'the run', pass: false, detail: e.message }]; }
  const hit = res.filter((r) => !r.pass && r.name.indexOf(name) === 0);
  if (hit.length) { caught++; covered.add(name); console.log('  ok    ' + what + ': caught by "' + hit[0].name.slice(0, 90) + '"'); }
  else { failed++; console.log('  FAIL  ' + what + ': not caught by a check named "' + name + '" ' + res.filter((r) => !r.pass).map((r) => r.name.slice(0, 40)).join('; ')); }
}
if (!only) {
  const bare = shipped.map((r) => r.name).filter((n) => ![...covered].some((c) => n.indexOf(c) === 0));
  if (bare.length) { failed++; console.log('  FAIL  a check no mutation catches: ' + bare.join(' | ')); }
}
console.log('');
console.log('check-join: ' + shipped.filter((r) => r.pass).length + ' of ' + shipped.length + ' checks, ' + caught + ' of ' + MUTATIONS.length + ' mutations caught by name' + (failed ? ', ' + failed + ' FAILED' : ''));
process.exit(failed ? 1 : 0);
