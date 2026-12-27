/* build-districts: the four Champagne district records, written once as a data file (codex87).

   node .scripts/champagne-districts/build-districts.cjs [--check] [Codex root]

   Reads districts.json, lints it and writes js/data-champagne-districts.js (CHAMPAGNE_DISTRICTS). The wine list
   pack is read from OOT_SHARED, else ../WorldTable/static/shared beside the Codex, and rows are counted from its
   current entries alone. A house of the roster that data-champagne.js does not hold yet is left out of the file
   and named; once the houses are built, --check finds the file stale. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const args = process.argv.slice(2);
const CHECK = args.includes('--check');
const root = path.resolve(args.find((a) => a.charAt(0) !== '-') || path.join(__dirname, '..', '..'));
const shared = path.resolve(process.env.OOT_SHARED || path.join(root, '..', 'WorldTable', 'static', 'shared'));
const OUT = path.join(root, 'js', 'data-champagne-districts.js');
const json = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const global1 = (rel, name) => { const box = { window: {} }; vm.createContext(box); vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8') + '\n;this.__v = ' + name + ';', box); return box.__v; };

const src = json(path.join(__dirname, 'districts.json'));
const list = json(path.join(shared, 'packs', 'brennans-new-orleans.winelist.v1.json'));
const built = {};
global1('js/data-champagne.js', 'CHAMPAGNE_HOUSES').houses.forEach((r) => { built[r.key] = r; });
const plan = json(path.join(root, '.scripts', 'champagne', 'plan.json'));
const roster = plan.houses.concat(plan.more || []).map((h) => h.key);
const houseRecord = (k) => built[k] || (roster.includes(k) ? json(path.join(root, '.scripts', 'champagne', 'fragments', k + '.json')) : null);

const region = json(path.join(root, 'js', 'regions', 'france.json')).records.champagne;
if (!region || !region.places) { console.error('no Champagne record in js/regions/france.json'); process.exit(1); }

const problems = [], pending = [];
const bad = (at, what) => problems.push(at + ': ' + what);
const DASH = /[\u2012\u2013\u2014\u2015\u2212]| -{1,2} |-{2}|&[mn]dash;/;
const SELL = /\b(best|finest|great|greatest|legendary|iconic|classic|outstanding|exceptional|superb|benchmark|cult|elegant|renowned|prestigious)\b/i;
const PRICE = /[$£€]|\b(dollars?|euros?|pounds? sterling)\b/i;
(function strings(o, at) {
  if (typeof o === 'string') {
    if (DASH.test(o)) bad(at, 'a dash');
    if (SELL.test(o)) bad(at, 'a selling word');
    if (PRICE.test(o)) bad(at, 'a price');
  } else if (o && typeof o === 'object') Object.keys(o).forEach((k) => strings(o[k], at + '.' + k));
})(src, 'districts.json');

/* a fact: the region record, a house record, or two sources by different publishers */
function sourced(refs, at) {
  const list_ = refs || [];
  const record = list_.some((r) => r === 'record:champagne' || (typeof r === 'string' && /^record:house:/.test(r) && houseRecord(r.slice(13))));
  const publishers = new Set(list_.filter((r) => r && r.publisher && r.url).map((r) => r.publisher));
  if (!record && publishers.size < 2) bad(at, 'needs a record reference or two sources by different publishers');
}

const current = {};
list.entries.forEach((e) => { if (e[7]) current[e[7]] = (current[e[7]] || 0) + 1; });
const placed = new Set((src.noPage || []).concat(src.noDistrict || []));

const out = src.districts.map((d) => {
  const at = d.key;
  const place = region.places.find((p) => p.name === d.name);
  if (!place || !place.places) { bad(at, 'not a district with villages in the region record'); return null; }
  const known = new Set();
  place.places.forEach((p) => p.name.split(/, | and /).forEach((n) => known.add(n)));
  const villages = d.villages.map((v) => v.name);
  villages.forEach((v) => { if (!known.has(v)) bad(at, 'village not in the region record: ' + v); });
  ['soils', 'slope', 'grape', 'style'].forEach((k) => { if (!d[k] || !d[k].text) bad(at, 'no ' + k); else sourced(d[k].refs, at + '.' + k); });

  const houses = [];
  d.houses.forEach((h) => {
    const r = houseRecord(h.key);
    if (!r) { bad(at, 'not a house of the houses room: ' + h.key); return; }
    if (!villages.includes(h.village) || !r.place.includes(h.village)) bad(at, h.key + ' is not placed at ' + h.village + ' by its record');
    if (built[h.key]) houses.push({ key: h.key, house: r.house, village: h.village });
    else pending.push(h.key);
  });

  const producer = (key, village) => {
    const p = list.producers[key];
    if (!p || !current[key]) { bad(at, 'no current row on the list: ' + key); return null; }
    if (placed.has(key)) bad(at, 'placed twice: ' + key);
    placed.add(key);
    const house = houseRecord(key) || houseRecord(key.replace(/-champagne$/, ''));
    const says = p.region + ' | ' + (house ? house.place : '');
    if (village && !says.includes(village)) bad(at, key + ' is not placed at ' + village + ' by the pack or a house record');
    if (!village && !says.includes(d.name) && !villages.some((v) => says.includes(v))) bad(at, key + ' is not placed in the district by the pack');
    return { key: key, name: p.name, rows: current[key] };
  };
  const order = (a, b) => (b.rows > a.rows ? 1 : b.rows < a.rows ? -1 : 0) || a.name.localeCompare(b.name, 'en');
  Object.keys(d.list.byVillage).forEach((v) => { if (!villages.includes(v)) bad(at, 'rows under an unlisted village: ' + v); });
  const rows = villages.filter((v) => d.list.byVillage[v]).map((v) => ({ village: v, producers: d.list.byVillage[v].map((k) => producer(k, v)).filter(Boolean).sort(order) }));
  const elsewhere = d.list.elsewhere.map((k) => producer(k, '')).filter(Boolean).sort(order);
  const total = rows.reduce((a, g) => a.concat(g.producers), []).concat(elsewhere).reduce((n, p) => n + p.rows, 0);
  const text = (k) => d[k].text;
  return { id: 'chd-' + d.key, key: d.key, name: d.name, villages: d.villages, soils: text('soils'), slope: text('slope'), grape: { name: d.grape.name, text: d.grape.text }, style: text('style'), houses: houses, rows: rows, elsewhere: elsewhere, total: total };
});

/* every producer of the list's Champagne is on a page or named as left off */
list.entries.forEach((e) => {
  if (e[1] === 'Champagne' && e[7] && !placed.has(e[7])) { bad('list', 'a Champagne producer is on no page and not left off: ' + e[7]); placed.add(e[7]); }
});

if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
const text = '/* The four Champagne districts (codex87): built by .scripts/champagne-districts/build-districts.cjs from districts.json, never edited by hand.\n'
  + '   houses are keys of CHAMPAGNE_HOUSES; rows and elsewhere count the current rows of the wine list read on ' + list.readOn + ',\n'
  + '   by village where it is settled, else under elsewhere. */\n'
  + 'var CHAMPAGNE_DISTRICTS = ' + JSON.stringify({ readOn: list.readOn, districts: out }, null, 1) + ';\n';
if (pending.length) console.log('left out until data-champagne.js holds them: ' + pending.join(', '));
if (CHECK) {
  if (!fs.existsSync(OUT) || fs.readFileSync(OUT, 'utf8') !== text) { console.error('stale: js/data-champagne-districts.js; run the build'); process.exit(1); }
  console.log('fresh: ' + out.length + ' districts');
} else {
  fs.writeFileSync(OUT, text);
  console.log('wrote js/data-champagne-districts.js: ' + out.map((d) => d.key + ' ' + d.houses.length + ' houses, ' + d.total + ' rows').join('; '));
}
