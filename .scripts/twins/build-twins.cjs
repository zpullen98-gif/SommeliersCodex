/* build-twins: the twin facts, questions across the banks that ask one and the same thing, confirmed by hand.

   node .scripts/twins/build-twins.cjs           writes js/data-twins.js
   node .scripts/twins/build-twins.cjs --check   exits 1 when that file is stale
   --against <file> with --check compares that file instead (a gate's scratch copy)

   Reads .scripts/twins/facts.json, lints every fact (a tw- id, one line under the house rules, at least two member ids
   that exist in a bank, no question in two facts) and writes var TWINS in a fixed order: facts by id, members by id.
   No dash of any spelling in this file. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const root = path.resolve(__dirname, '..', '..');
const OUT = path.join(root, 'js', 'data-twins.js');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const ids = new Set(require('./bank.cjs')().map((q) => q.id));
const box = {};
vm.createContext(box);
vm.runInContext(read('js/data-syllabus.js'), box);
const producers = box.CODEX_SYLLABUS.subjects.flatMap((s) => s.producers.map((p) => p[0]));
const fold = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const DASH = /[\u2012-\u2015\u2212]|(^|\s)-|-(\s|$)|-{2}|&[mn]dash;/;
const BARRED = /\b(best|finest|greatest|great|legendary|iconic|classic|outstanding|exceptional|superb|benchmark|cult|elegant|elegance|renowned)\b/i;
const SIGNS = /[\u00b0%\u00a3\u20ac]|\$\s?\d/;

const facts = JSON.parse(read('.scripts/twins/facts.json')).facts;
const faults = [], used = new Map(), names = new Set();
for (const f of facts) {
  const bad = (m) => faults.push(f.id + ': ' + m);
  if (!/^tw-[a-z0-9]+(-[a-z0-9]+)*$/.test(f.id)) bad('bad id');
  if (names.has(f.id)) bad('id used twice');
  names.add(f.id);
  if (!f.fact || /\n/.test(f.fact)) bad('the fact is not one line');
  if (DASH.test(f.fact)) bad('a dash');
  if (BARRED.test(f.fact)) bad('a barred word');
  if (SIGNS.test(f.fact)) bad('a degree, per cent or price sign');
  producers.filter((p) => (' ' + fold(f.fact) + ' ').includes(' ' + fold(p) + ' ')).forEach((p) => bad('names a producer, ' + p));
  if (!Array.isArray(f.members) || f.members.length < 2) bad('fewer than two members');
  for (const m of f.members || []) {
    if (!ids.has(m)) bad('unknown question ' + m);
    if (used.has(m)) bad(m + ' is already in ' + used.get(m));
    used.set(m, f.id);
  }
}
if (faults.length) { console.error(faults.join('\n')); process.exit(1); }

const out = facts.map((f) => ({ id: f.id, fact: f.fact, members: [...f.members].sort() })).sort((a, b) => (a.id < b.id ? -1 : 1));
const text = '/* The twin facts: built by .scripts/twins/build-twins.cjs from .scripts/twins/facts.json, never edited by hand.\n' +
  '   Each entry is one fact asked by more than one question across the banks: id, fact (one line) and members (question\n' +
  '   ids). Once one member is answered the others are held back until tomorrow. */\n' +
  'var TWINS = [\n' + out.map((f) => ' ' + JSON.stringify(f)).join(',\n') + '\n];\n';
const AGAINST = process.argv.indexOf('--against') > 0 ? path.resolve(process.argv[process.argv.indexOf('--against') + 1] || '') : OUT;
if (process.argv.includes('--check')) {
  if ((fs.existsSync(AGAINST) ? fs.readFileSync(AGAINST, 'utf8') : '') !== text) { console.error('js/data-twins.js is stale'); process.exit(1); }
  console.log('js/data-twins.js is current: ' + out.length + ' facts, ' + used.size + ' questions');
} else {
  fs.writeFileSync(OUT, text);
  console.log('wrote js/data-twins.js: ' + out.length + ' facts, ' + used.size + ' questions');
}
