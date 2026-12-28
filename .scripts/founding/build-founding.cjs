/* build-founding: the typed founding facts of the house's producers, written once as js/data-founding.js.

   node .scripts/founding/build-founding.cjs [--check] [--complete] [Codex root]

   Reads .scripts/founding/roster.json (the producers of #/v/houseproducers in the pack's order) and every
   .scripts/founding/research/*.json, lints them and writes FOUNDING = {key: record}. A producer with no research
   yet is written empty and counted as pending; --complete makes a pending producer a failure. --check writes
   nothing and exits 1 when js/data-founding.js is not the build's own.

   A research entry: {key, founded, foundedBy, place, kind, note, sources: [{title, url}]}. A url is http(s), or
   codex:<file or pack>#<id> for a record of the Codex, which counts as one publisher. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');

const args = process.argv.slice(2);
if (args.includes('--help')) { console.log('node .scripts/founding/build-founding.cjs [--check] [--complete] [Codex root]'); process.exit(0); }
const CHECK = args.includes('--check'), COMPLETE = args.includes('--complete');
const root = path.resolve(args.find((a) => a.charAt(0) !== '-') || path.join(__dirname, '..', '..'));
const dir = path.join(root, '.scripts', 'founding');
const OUT = path.join(root, 'js', 'data-founding.js');

const FIELDS = ['key', 'founded', 'foundedBy', 'place', 'kind', 'note', 'sources'];
const KINDS = ['estate', 'house', 'grower', 'cooperative', 'négociant', 'company'];
/* the persons long dead a record may name; anyone else is told by family, company or cooperative */
const LONG_DEAD = ['Florens-Louis Heidsieck', 'Claude Moët', 'Pol Roger', 'Jacob Schram', 'Jean-Jacques Koch',
  'Gaston Hochar', 'Alfred Tubbs', 'Charles-Camille Heidsieck', 'Philippe Clicquot', 'Christopher Rawson Penfold and Mary Penfold',
  'Eugène-Aimé Salon', 'Joseph Krug', 'Giulio Ferrari', 'George Sandeman', 'Gustave Niebaum'];
const GROUP = /^(the .*(family|families|brothers|cooperative|growers)|a (family|company|cooperative|group of .*)|[^,]* (family|families|cooperative))$/i;
const DASH = /[\u2012-\u2015\u2212]|&[mn]dash;|(^|\s)-(\s|$)|-{2}/;
const WORDS = /(^|[^\p{L}])(best|finest|great|legendary|iconic|classic|outstanding|exceptional|superb|benchmark|cult|elegant|renowned|famous|lovely)(?![\p{L}])/iu;
const PRICE = /[$€£]|\bdollars?\b|\beuros?\b/i;

const errors = [];
const fail = (m) => errors.push(m);
function publisher(url) {
  if (url.indexOf('codex:') === 0) return 'codex';
  const host = url.replace(/^https?:\/\//, '').split(/[/?#]/)[0].toLowerCase().split(':')[0];
  const p = host.split('.');
  return p.slice(/^(co|com|org|net)$/.test(p.slice(-2, -1)[0]) ? -3 : -2).join('.');
}
function prose(where, text) {
  if (DASH.test(text)) fail(where + ': a dash');
  if (WORDS.test(text)) fail(where + ': a superlative or selling word');
  if (PRICE.test(text)) fail(where + ': a price');
  (text.match(/\b\d{4}\b/g) || []).forEach((y) => { if (+y > 2026) fail(where + ': a year after 2026'); });
}

const roster = JSON.parse(fs.readFileSync(path.join(dir, 'roster.json'), 'utf8'));
const inRoster = new Set(roster.map((r) => r.key));
if (inRoster.size !== roster.length) fail('roster.json: a key twice');
const found = new Map();
const files = fs.readdirSync(path.join(dir, 'research')).filter((f) => f.endsWith('.json')).sort();
files.forEach((f) => {
  JSON.parse(fs.readFileSync(path.join(dir, 'research', f), 'utf8')).forEach((e) => {
    const at = f + ' ' + e.key;
    if (Object.keys(e).join() !== FIELDS.join()) return fail(at + ': the fields are not ' + FIELDS.join(', '));
    if (!inRoster.has(e.key)) fail(at + ': not on the roster');
    if (found.has(e.key)) fail(at + ': present twice');
    found.set(e.key, e);
    if (e.founded !== '' && !(/^\d{4}$/.test(e.founded) && +e.founded <= 2026)) fail(at + ': founded is not a year up to 2026');
    if (e.foundedBy !== '' && !LONG_DEAD.includes(e.foundedBy) && !GROUP.test(e.foundedBy)) fail(at + ': foundedBy is neither a family, a company, a cooperative nor a listed person long dead');
    if (e.kind !== '' && !KINDS.includes(e.kind)) fail(at + ': kind ' + e.kind);
    ['foundedBy', 'place', 'note'].forEach((k) => prose(at + ' ' + k, e[k]));
    e.sources.forEach((s) => {
      if (!s || !s.title || !/^(https?:\/\/|codex:)\S+$/.test(s.url || '')) return fail(at + ': a source without a title and a url');
      if (DASH.test(s.title) || PRICE.test(s.title)) fail(at + ': a dash or a price in a source title');
    });
    const filled = ['founded', 'foundedBy', 'place', 'kind', 'note'].some((k) => e[k] !== '');
    if (filled && new Set(e.sources.map((s) => publisher(s.url || ''))).size < 2) fail(at + ': a filled fact without two publishers');
  });
});
const pending = roster.filter((r) => !found.has(r.key));
if (COMPLETE && pending.length) fail(pending.length + ' roster producers have no research, the first ' + pending[0].key);
if (errors.length) { console.error('build-founding: ' + errors.length + ' faults\n' + errors.join('\n')); process.exit(1); }

const rows = roster.map((r) => {
  const e = found.get(r.key) || { founded: '', foundedBy: '', place: '', kind: '', note: '', sources: [] };
  return JSON.stringify(r.key) + ': ' + JSON.stringify({ founded: e.founded, foundedBy: e.foundedBy, place: e.place, kind: e.kind, note: e.note, sources: e.sources.map((s) => ({ title: s.title, url: s.url })) });
});
const text = '/* The founding facts of the house\'s producers, by join key (js/data-join.js). Generated by\n'
  + '   .scripts/founding/build-founding.cjs from .scripts/founding/research; do not edit by hand. */\n'
  + 'var FOUNDING = {\n' + rows.join(',\n') + '\n};\n';
const count = 'producers ' + roster.length + ', researched ' + found.size + ', with a year ' + [...found.values()].filter((e) => e.founded).length + ', pending ' + pending.length;
if (CHECK) {
  const have = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  if (have !== text) { console.error('build-founding: js/data-founding.js is stale'); process.exit(1); }
  console.log('build-founding: current; ' + count);
} else {
  fs.writeFileSync(OUT, text);
  console.log('build-founding: written; ' + count);
}
