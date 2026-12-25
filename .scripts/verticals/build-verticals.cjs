/* build-verticals: the verticals of the printed wine list, written once as a data file (Wave 7b, 25 December 2026).

   node .scripts/verticals/build-verticals.cjs [--check | --years] [Codex root]
   OOT_SHARED names the shared folder (default ../WorldTable/static/shared beside the Codex).

   A vertical is a group of current list rows (never past rows) of one section, one producer key and one folded name,
   holding three or more distinct vintages. The fold drops accents, punctuation, case, the row's own vintage and the
   bottle size, and keeps every other word, so two cuvees, vineyards or crus never merge; the section keeps a white
   from a red and a magnum page from the bottle pages. A row with no four figure vintage is left out, since a non
   vintage wine can print under the same name as its vintage sibling. AMBIGUOUS, the hand list, names folds that
   could hide two wines: they are never merged.

   The twelve ("What guests order"): verticals ranked by the count of distinct vintages under $250 for 750 ml, then a
   producer with a wine card, then all distinct vintages, then name; one vertical a producer. The first two of each of
   Burgundy, Bordeaux, California and elsewhere are taken, then the rank fills the twelve.

   --check regenerates js/data-verticals.js in memory and exits 1, naming the first line that differs.
   --years also writes .scripts/vintages/research/verticals-years.json: the (place, year) pairs the twelve hold that
   codex78's own matcher gives no cell. It is a worklist, so --check does not read it: it shrinks as notes are written.
   js/data-verticals.js is generated and never edited by hand. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), crypto = require('node:crypto');
const args = process.argv.slice(2);
if (args.includes('--help')) { console.log('node .scripts/verticals/build-verticals.cjs [--check | --years] [Codex root]\nOOT_SHARED names the shared folder (default ../WorldTable/static/shared).'); process.exit(0); }
const CHECK = args.includes('--check'), YEARS = args.includes('--years');
const ROOT = path.resolve(args.find((a) => a.charAt(0) !== '-') || path.join(__dirname, '..', '..'));
const SHARED = path.resolve(process.env.OOT_SHARED || path.join(ROOT, '..', 'WorldTable', 'static', 'shared'));
const PACK = 'brennans-new-orleans';
const OUT_REL = 'js/data-verticals.js', YEARS_REL = '.scripts/vintages/research/verticals-years.json';

/* [section, producer key, folded name]: folds that could hide two wines. None on the list of 28 November 2026: no
   group prints one vintage twice in one size, and no group of three sits on a page that leaves its cru unnamed. */
const AMBIGUOUS = [];

const fold = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['\u2018\u2019`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
/* the printed name without its vintage and size; words inside a cuvee's quotes are the cuvee's and stay */
function bare(name, vintage) {
  return String(name).split(/(["\u201c{][^"\u201d}]*["\u201d}])/).map((part, i) => i % 2 ? part
    : part.replace(/\b\d+(?:[.,]\d+)?\s?(?:ml|cl|l)\b|\b(?:double magnum|magnum|jeroboam)\b/gi, '').replace(new RegExp('\\b' + vintage + '\\b', 'g'), '')).join('').replace(/\s+/g, ' ').trim();
}
const list = JSON.parse(fs.readFileSync(path.join(SHARED, 'packs', PACK + '.winelist.v1.json'), 'utf8'));
const producer = (pk) => list.producers[pk] || {};

function verticals() {
  const groups = new Map();
  for (const e of list.entries) {
    const [i, section, bin, name, vintage, price, size, pk] = e;
    if (!/^\d{4}$/.test(vintage) || !pk) continue;
    const f = fold(bare(name, vintage));
    if (AMBIGUOUS.some((a) => a[0] === section && a[1] === pk && a[2] === f)) continue;
    const key = JSON.stringify([section, pk, f]);
    if (!groups.has(key)) groups.set(key, { key, section, pk, fold: f, rows: [] });
    const row = { vintage, price, size, bin, i, name: bare(name, vintage) };
    if (list.cards[i]) row.card = list.cards[i];
    groups.get(key).rows.push(row);
  }
  const out = [...groups.values()].filter((g) => new Set(g.rows.map((r) => r.vintage)).size >= 3).map((g) => {
    g.rows.sort((a, b) => a.vintage.localeCompare(b.vintage) || a.size.localeCompare(b.size) || a.i - b.i);
    const name = g.rows[g.rows.length - 1].name;
    g.rows.forEach((r) => delete r.name);
    return { id: 'vt-' + crypto.createHash('sha1').update(g.key).digest('hex').slice(0, 10), section: g.section, pk: g.pk, producer: producer(g.pk).name || '', name, fold: g.fold, rows: g.rows };
  });
  if (new Set(out.map((v) => v.id)).size !== out.length) throw new Error('two verticals share an id');
  return out;
}

const REGIONS = ['Burgundy', 'Bordeaux', 'California', 'elsewhere'];
function regionOf(v) {
  if (/~ Burgundy ~/.test(v.section)) return 'Burgundy';
  if (/\bBordeaux\b/.test(v.section)) return 'Bordeaux';
  const p = producer(v.pk);
  if (p.country === 'United States' && !/Oregon|Willamette|Washington|Columbia Valley|Walla Walla/i.test(p.region)) return 'California';
  return 'elsewhere';
}
function twelve(all) {
  const carded = new Set(list.entries.filter((e) => list.cards[e[0]]).map((e) => e[7]));
  const ranked = all.map((v) => ({
    v, region: regionOf(v), card: carded.has(v.pk),
    under: new Set(v.rows.filter((r) => r.size === '750ml' && typeof r.price === 'number' && r.price < 250).map((r) => r.vintage)).size,
    years: new Set(v.rows.map((r) => r.vintage)).size
  })).filter((x) => x.under > 0)
    .sort((a, b) => b.under - a.under || b.card - a.card || b.years - a.years || a.v.name.localeCompare(b.v.name, 'en') || a.v.id.localeCompare(b.v.id));
  const picked = [], used = new Set();
  const take = (x, why) => { picked.push(Object.assign({ why }, x)); used.add(x.v.pk); };
  for (const region of REGIONS) {
    let n = 0;
    for (const x of ranked) if (n < 2 && x.region === region && !used.has(x.v.pk)) { take(x, 'one of the two for ' + region); n++; }
  }
  for (const x of ranked) if (picked.length < 12 && !used.has(x.v.pk)) take(x, 'next by rank');
  return picked.sort((a, b) => ranked.findIndex((r) => r.v === a.v) - ranked.findIndex((r) => r.v === b.v)).map((x) => ({
    id: x.v.id, name: x.v.name, region: x.region, under250: x.under, vintages: x.years, card: x.card,
    reason: x.under + ' of ' + x.years + ' vintages under $250 a 750 ml bottle; ' + (x.card ? 'a producer with a wine card' : 'no wine card') + '; ' + x.why
  }));
}

function render(all, top) {
  const meta = { list: list.readOn, verticals: all.length };
  return '/* The verticals of the wine list (Wave 7b). Generated by .scripts/verticals/build-verticals.cjs from the list read on\n'
    + '   ' + list.readOn + '; do not edit by hand. Rows run oldest first; i is the list entry index, card the served card. */\n'
    + 'var VERTICALS = {\n  meta: ' + JSON.stringify(meta) + ',\n  twelve: [\n' + top.map((t) => '    ' + JSON.stringify(t)).join(',\n')
    + '\n  ],\n  groups: [\n' + all.map((v) => '    ' + JSON.stringify(v)).join(',\n') + '\n  ]\n};\n';
}

/* codex78's own reading of a list row, so "covered" means what the page would show */
function matcher() {
  const box = { V29_LIST: { status: 'ready', producers: list.producers } };
  vm.createContext(box);
  for (const f of ['js/data-vintages.js', 'js/codex78.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), box, { filename: f });
  return (v, r) => {
    const section = list.sections.filter((s) => v.section === s || v.section.startsWith(s + ' ~ ')).sort((a, b) => b.length - a.length)[0] || v.section;
    return box.v78RowCell({ vintage: r.vintage, pk: v.pk, place: v.section, section, name: v.name });
  };
}
function placeOf(v) {
  const s = v.section, region = String(producer(v.pk).region || ''), both = s + ' | ' + region;
  if (/~ Burgundy ~/.test(s)) {
    if (/Beaujolais/.test(s)) return 'Beaujolais';
    if (/Mercurey|Chalonnaise/.test(s)) return 'Burgundy (Côte Chalonnaise)';
    if (/Mâconnais/.test(s)) return 'Burgundy (Mâconnais)';
    if (/Chablis/.test(s)) return 'Chablis';
    if (/~ Bourgogne$/.test(s)) return 'Burgundy (regional Bourgogne)';
    return "Burgundy (Côte d'Or)";
  }
  if (/\bBordeaux\b/.test(s)) return /Pomerol|Émilion|Castillon|Fronsac/.test(both) ? 'Bordeaux (right bank)' : 'Bordeaux (left bank)';
  if (/Rh[oô]ne/.test(s)) return /Northern|Cornas|Côte-Rôtie|Condrieu|Hermitage/.test(both) ? 'Rhône (north)' : 'Rhône (south)';
  if (/Loire/.test(s)) return /Bourgueil|Chinon|Saumur/.test(s) ? 'Loire (Touraine and Saumur, red)' : 'Loire';
  if (/Alsace/.test(s)) return 'Alsace';
  if (/Veneto/.test(s)) return 'Veneto';
  if (/Piedmont/.test(s)) return 'Piedmont';
  const known = /Napa Valley|Santa Barbara County|Sonoma|Santa Cruz Mountains|Willamette Valley/.exec(both);
  return known ? known[0] : region;
}
function years(all, top) {
  const cell = matcher(), want = new Map();
  for (const t of top) {
    const v = all.find((x) => x.id === t.id);
    for (const r of v.rows) {
      if (cell(v, r)) continue;
      const place = placeOf(v), key = place + '|' + r.vintage;
      if (!want.has(key)) want.set(key, { place, year: Number(r.vintage), rows: 0, verticals: [] });
      const w = want.get(key);
      w.rows++;
      if (!w.verticals.some((x) => x.id === v.id)) w.verticals.push({ id: v.id, name: v.name });
    }
  }
  const order = [...want.values()].sort((a, b) => b.rows - a.rows || b.verticals.length - a.verticals.length || b.year - a.year || a.place.localeCompare(b.place, 'en'));
  const cap = order.length > 45 ? 40 : order.length;
  const byPlace = (a, b) => a.place.localeCompare(b.place, 'en') || a.year - b.year;
  return { list: list.readOn, years: order.slice(0, cap).sort(byPlace), later: order.slice(cap).sort(byPlace) };
}

const all = verticals(), top = twelve(all), text = render(all, top), out = path.join(ROOT, OUT_REL);
if (CHECK) {
  const have = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '';
  if (have !== text) {
    const a = have.split('\n'), b = text.split('\n');
    let n = 0; while (a[n] === b[n]) n++;
    console.log(OUT_REL + ' is stale at line ' + (n + 1) + ': ' + String(b[n]).slice(0, 160));
    process.exit(1);
  }
  console.log(OUT_REL + ' is current: ' + all.length + ' verticals');
} else {
  fs.writeFileSync(out, text);
  console.log(OUT_REL + ': ' + all.length + ' verticals');
  top.forEach((t, k) => console.log((k + 1) + '. ' + t.name + ' [' + t.region + '] ' + t.reason));
  if (YEARS) {
    const y = years(all, top);
    fs.writeFileSync(path.join(ROOT, YEARS_REL), JSON.stringify(y, null, 1) + '\n');
    console.log(YEARS_REL + ': ' + y.years.length + ' years, ' + y.later.length + ' later');
    y.years.concat(y.later.map((x) => Object.assign({ late: true }, x))).forEach((x) => console.log((x.late ? 'later ' : '') + x.place + ' ' + x.year + ' (' + x.rows + ')'));
  }
}
