/* build-vintages: the vintage table of codex78, written once as a data file (Wave 7, 25 December 2026).

   node .scripts/vintages/build-vintages.cjs [--check] [Codex root]
   WORLDTABLE_SRC names the WorldTable checkout (default ../WorldTable beside the Codex root), whose
   tools/house/praise-lint.mjs is the word list and tools/house/people.json the people list; the build keeps no copy of
   either. A checkout that is absent is a note and the lint is skipped; an override that names no checkout fails.

   Reads the research files under .scripts/vintages/research (port.json, champagne.json, burgundy.json, and for codex79
   the seasons: bordeaux, burgundy-early, loire, napa, santa-barbara, veneto and alsace) and
   writes js/data-vintages.js, var VINTAGES:
     port       each declared year: the year, whether it was a general declaration, the houses that declared, the
                research's note and the sources; and each house's single quinta and second label years;
     champagne  each house: its vintage years, each with the cuvees released, and the sources;
     burgundy   each year: the weather of the season, and the red and the white each with its style and its sources,
                every one marked as judged in 2026 and as the season, not the bottle;
     seasons    (codex79) each place and year the verticals hold: its key, place, year, weather and style and sources,
                linted as a Burgundy note is, the id its place's key and its year;
     alias      the names a Port house is printed under on a list (Taylor Fladgate for Taylor's).
   Declared years are facts; the Burgundy lines describe the weather and the style and carry no score.

   The lint refuses the whole build, naming the cell and the rule: a cell with fewer than two sources, or two from one
   publisher only; a house of a declared year or a cuvee with fewer than two of its own; a score or points; a ranking
   word (WorldTable's word list, and the plain words great, finest, best, legendary, classic, outstanding, exceptional,
   superb, iconic, benchmark and cult); a dash of any spelling; a living person; a declared year without houses; a
   Burgundy note without "as judged in 2026" or without its two lines. Source titles and addresses are read for the
   dash alone.

   The file is generated and never edited by hand. --check regenerates it in memory and exits 1, naming the first line
   that differs, when the committed file is not the build's own (or when the lint fails). No dash of any spelling in
   this file. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), url = require('node:url');
const args = process.argv.slice(2);
if (args.includes('--help')) { console.log('node .scripts/vintages/build-vintages.cjs [--check] [Codex root]\nWORLDTABLE_SRC names the WorldTable checkout (default ../WorldTable).'); process.exit(0); }
const CHECK = args.includes('--check');
const ROOT = path.resolve(args.find((a) => a.charAt(0) !== '-') || path.join(__dirname, '..', '..'));
const OUT_REL = 'js/data-vintages.js';
const GROUPS = ['port', 'champagne', 'burgundy'];
/* codex79: the seasons of the places the verticals hold, each a note of one place and one year */
const SEASONS = ['bordeaux', 'burgundy-early', 'loire', 'napa', 'santa-barbara', 'veneto', 'alsace'];
const PLACES = { 'bordeaux-left': 'Bordeaux (left bank)', 'burgundy-red': "Burgundy (C\u00f4te d'Or)", 'loire-red': 'Loire (Touraine and Saumur, red)', napa: 'Napa Valley', 'santa-barbara': 'Santa Barbara County', veneto: 'Veneto', alsace: 'Alsace' };
const RES = (g) => '.scripts/vintages/research/' + g + '.json';
const JUDGED = 'as judged in 2026';
const ALIAS = { "Taylor's": ['Taylor Fladgate'], 'Smith Woodhouse': ['Smith-Woodhouse'] };
const RANK = /\b(?:great|greater|greatest|finest|best|legendary|classic|outstanding|exceptional(?:ly)?|superb|iconic|benchmark|cult)\b/i;
const SCORE = /\b\d{2,3}\s*(?:points?|pts|\/\s*100|out of \d+)\b|\bscor(?:e|es|ed|ing)\b|\bpoints?\b|\b\d+\s*stars?\b|\brated\b|\bratings?\b/i;
const DASH = (s) => { const t = String(s); return t.indexOf(String.fromCharCode(0x2014)) >= 0 || /&(?:mdash|#8212|#x2014);/i.test(t) || /\x20-{2}\x20/.test(t) || /\w-{2}\w/.test(t); };
const fold = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u2018\u2019]/g, "'");
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/* The word list and the people list, from WorldTable; null when the checkout is absent and no override names one. */
async function lists(read) {
  const set = process.env.WORLDTABLE_SRC;
  const wt = path.resolve(set || path.join(ROOT, '..', 'WorldTable'));
  const lintFile = path.join(wt, 'tools', 'house', 'praise-lint.mjs'), peopleFile = path.join(wt, 'tools', 'house', 'people.json');
  if (!fs.existsSync(lintFile) || !fs.existsSync(peopleFile)) {
    if (set) throw new Error('WORLDTABLE_SRC names no checkout with tools/house: ' + wt);
    return null;
  }
  const lint = await import(url.pathToFileURL(lintFile).href);
  const wtPeople = JSON.parse(fs.readFileSync(peopleFile, 'utf8')).people;
  let codex = { people: [], dead: [] };
  try { codex = JSON.parse(read('.scripts/people-codex.json')); } catch (e) { }
  const dead = new Set((codex.dead || []).map((p) => fold(p.name)));
  const names = [...new Set([].concat(wtPeople.filter((p) => p.living && !p.houseName).map((p) => p.name), (codex.people || []).map((p) => p.name)).map(fold))].filter((n) => n && !dead.has(n));
  return { praiseFaults: lint.praiseFaults, names };
}

function readJson(read, rel) { return JSON.parse(read(rel)); }
function src(s) { return { title: String(s.title || ''), publisher: String(s.publisher || ''), url: String(s.url || '') }; }
function pubs(list) { return new Set((list || []).map((s) => String(s.publisher || '').toLowerCase().trim()).filter(Boolean)); }

/* The table, and every fault the lint finds, each [rule, cell id, detail]. */
async function build(over) {
  over = over || {};
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : fs.readFileSync(path.join(ROOT, rel), 'utf8');
  const R = {}; GROUPS.concat(SEASONS).forEach((g) => { R[g] = readJson(read, RES(g)); });
  const L = await lists(read);
  const faults = [];
  const fault = (rule, id, detail) => faults.push([rule, id, detail || '']);
  const houseNames = [];
  R.port.cells.forEach((c) => { (c.houses || []).forEach((h) => houseNames.push(h)); if (c.house) houseNames.push(c.house); (c.wines || []).forEach((w) => houseNames.push(w.wine)); });
  R.champagne.cells.forEach((c) => { houseNames.push(c.house); (c.years || []).forEach((y) => (y.cuvees || []).forEach((v) => houseNames.push(v))); });
  const houseFold = houseNames.map(fold);
  const living = L ? L.names.filter((n) => !houseFold.some((h) => new RegExp('(?<![\\p{L}])' + esc(n) + '(?![\\p{L}])', 'u').test(h))) : [];
  const livingRe = living.length ? new RegExp('(?<![\\p{L}])(?:' + living.sort((a, b) => b.length-a.length).map(esc).join('|') + ')(?![\\p{L}])', 'u') : null;
  /* the prose a cell shows: every rule; a source: the dash alone */
  const prose = (id, field, t) => {
    if (t == null || t === '') return;
    const s = String(t);
    if (DASH(s)) fault('dash', id, field);
    if (SCORE.test(s)) fault('score', id, field + ': ' + s.match(SCORE)[0]);
    if (RANK.test(s)) fault('rank', id, field + ': ' + s.match(RANK)[0]);
    if (L && L.praiseFaults(s).length) fault('rank', id, field + ': ' + L.praiseFaults(s)[0]);
    if (livingRe && livingRe.test(fold(s))) fault('living', id, field + ': ' + fold(s).match(livingRe)[0]);
  };
  const sources = (c) => {
    (c.sources || []).forEach((s, i) => { if (DASH(s.title) || DASH(s.publisher)) fault('dash', c.id, 'sources.' + i); });
    if (!Array.isArray(c.sources) || c.sources.length < 2 || pubs(c.sources).size < 2) fault('sources', c.id, (c.sources || []).length + ' sources, ' + pubs(c.sources).size + ' publishers');
  };
  /* support: each named thing on two sources of two publishers */
  const support = (c, sup, names) => {
    names.forEach((n) => {
      const ix = sup && Array.isArray(sup[n]) ? sup[n] : null;
      if (!ix) return;
      const list = ix.map((i) => c.sources[i]).filter(Boolean);
      if (list.length < 2 || pubs(list).size < 2) fault('sources', c.id, n + ' rests on ' + list.length + ' source(s)');
    });
  };
  const V = { meta: { read: '', cells: 0, open: 0 }, port: { years: [], quintas: [] }, champagne: [], burgundy: [], seasons: [], alias: ALIAS };
  V.meta.read = [...new Set(GROUPS.concat(SEASONS).map((g) => String(R[g].read || '')))].join(', ');

  R.port.cells.forEach((c) => {
    sources(c); prose(c.id, 'note', c.note);
    if (c.wines) {
      (c.wines || []).forEach((w, i) => { prose(c.id, 'wines.' + i, w.wine); if (!Array.isArray(w.years) || !w.years.length) fault('houses', c.id, w.wine + ' has no years'); });
      V.port.quintas.push({ id: c.id, house: c.house, wines: c.wines.map((w) => ({ wine: w.wine, years: w.years.slice().sort((a, b) => a-b) })), note: c.note || '', sources: c.sources.map(src) });
      return;
    }
    if (!Array.isArray(c.houses) || !c.houses.length) { fault('houses', c.id, 'a declared year without houses'); return; }
    if (!/^\d{4}$/.test(String(c.year))) fault('houses', c.id, 'no year');
    c.houses.forEach((h) => prose(c.id, 'houses', h));
    support(c, c.support, c.houses);
    V.port.years.push({ id: c.id, year: Number(c.year), general: !!c.general, houses: c.houses.slice(), note: c.note || '', sources: c.sources.map(src) });
  });
  V.port.years.sort((a, b) => a.year-b.year);

  R.champagne.cells.forEach((c) => {
    sources(c); prose(c.id, 'house', c.house); prose(c.id, 'note', c.note);
    if (!Array.isArray(c.years) || !c.years.length) { fault('houses', c.id, 'a house without years'); return; }
    c.years.forEach((y) => { (y.cuvees || []).forEach((v) => prose(c.id, 'cuvee', v)); if (!(y.cuvees || []).length) fault('houses', c.id, y.year + ' without a cuvee'); support(c, y.support, y.cuvees || []); });
    V.champagne.push({ id: c.id, house: c.house, years: c.years.map((y) => ({ year: Number(y.year), cuvees: y.cuvees.slice() })).sort((a, b) => a.year-b.year), sources: c.sources.map(src) });
  });
  V.champagne.sort((a, b) => (fold(a.house).toLowerCase() < fold(b.house).toLowerCase() ? -1 : 1));

  const byYear = {};
  R.burgundy.cells.forEach((c) => {
    sources(c); prose(c.id, 'weather', c.weather); prose(c.id, 'style', c.style);
    if (c.judged !== JUDGED) fault('judged', c.id, 'not marked ' + JUDGED);
    if (!c.weather || !c.style) fault('judged', c.id, 'a note without its weather and its style');
    if (c.describes !== 'the season, not the bottle') fault('judged', c.id, 'not marked as the season, not the bottle');
    const m = /^burgundy-(red|white)-(\d{4})$/.exec(c.id);
    if (!m || Number(m[2]) !== Number(c.year)) { fault('judged', c.id, 'id and year disagree'); return; }
    const y = byYear[c.year] = byYear[c.year] || { year: Number(c.year), place: c.place, weather: c.weather, judged: JUDGED, describes: c.describes };
    if (y.weather !== c.weather) y.weatherWhite = c.weather;
    y[m[1]] = { id: c.id, style: c.style, sources: c.sources.map(src) };
  });
  V.burgundy = Object.keys(byYear).map((k) => byYear[k]).sort((a, b) => a.year-b.year);

  /* the seasons (codex79): the same rules as a Burgundy note, the place one the table knows, the id its key and year */
  SEASONS.forEach((g) => R[g].cells.forEach((c) => {
    sources(c); prose(c.id, 'weather', c.weather); prose(c.id, 'style', c.style);
    if (c.judged !== JUDGED) fault('judged', c.id, 'not marked ' + JUDGED);
    if (!c.weather || !c.style) fault('judged', c.id, 'a note without its weather and its style');
    if (c.describes !== 'the season, not the bottle') fault('judged', c.id, 'not marked as the season, not the bottle');
    const m = /^([a-z-]+)-(\d{4})$/.exec(c.id);
    if (!m || Number(m[2]) !== Number(c.year) || !Object.prototype.hasOwnProperty.call(PLACES, m[1]) || PLACES[m[1]] !== c.place) { fault('judged', c.id, 'id, place and year disagree'); return; }
    if (V.seasons.some((x) => x.id === c.id) || V.burgundy.some((b) => m[1] === 'burgundy-red' && b.year === Number(c.year) && b.red)) { fault('judged', c.id, 'a cell written twice'); return; }
    V.seasons.push({ id: c.id, key: m[1], place: c.place, year: Number(c.year), weather: c.weather, style: c.style, judged: JUDGED, describes: c.describes, sources: c.sources.map(src) });
  }));
  V.seasons.sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : a.year - b.year));

  V.meta.cells = GROUPS.concat(SEASONS).reduce((n, g) => n + R[g].cells.length, 0);
  V.meta.open = GROUPS.concat(SEASONS).reduce((n, g) => n + (R[g].open || []).length, 0);
  const head = '/* The vintage table (codex78). Generated by .scripts/vintages/build-vintages.cjs from the research files under\n'
    + '   .scripts/vintages/research, read on ' + V.meta.read + '; do not edit by hand. Declared years are facts, each on two\n'
    + '   sources; the Burgundy lines and the seasons (codex79) are the weather and the style of the season, as judged in 2026,\n'
    + '   not the bottle. */\n';
  const body = 'var VINTAGES = {\n  meta: ' + JSON.stringify(V.meta) + ',\n  alias: ' + JSON.stringify(V.alias) + ',\n'
    + '  port: {\n    years: [\n' + V.port.years.map((x) => '      ' + JSON.stringify(x)).join(',\n') + '\n    ],\n'
    + '    quintas: [\n' + V.port.quintas.map((x) => '      ' + JSON.stringify(x)).join(',\n') + '\n    ]\n  },\n'
    + '  champagne: [\n' + V.champagne.map((x) => '    ' + JSON.stringify(x)).join(',\n') + '\n  ],\n'
    + '  burgundy: [\n' + V.burgundy.map((x) => '    ' + JSON.stringify(x)).join(',\n') + '\n  ],\n'
    + '  seasons: [\n' + V.seasons.map((x) => '    ' + JSON.stringify(x)).join(',\n') + '\n  ]\n};\n';
  return { text: head + body, faults, linted: !!L, table: V };
}

module.exports = { build, OUT_REL, JUDGED, RANK, SCORE };
if (require.main === module) {
  build().then((out) => {
    if (!out.linted) console.log('build-vintages: note, no WorldTable checkout beside the Codex: the word and people lint skipped');
    if (out.faults.length) {
      out.faults.slice(0, 20).forEach((f) => console.log('build-vintages: ' + f[1] + ': ' + f[0] + ': ' + f[2]));
      console.log('build-vintages: the lint refuses ' + out.faults.length + ' fault(s); nothing written');
      process.exit(1);
    }
    const file = path.join(ROOT, OUT_REL);
    if (CHECK) {
      const had = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
      if (had === out.text) { console.log('build-vintages: ' + OUT_REL + ' is the build\'s own'); process.exit(0); }
      const a = had.split('\n'), b = out.text.split('\n');
      let i = 0; while (i < a.length && a[i] === b[i]) i++;
      console.log('build-vintages: ' + OUT_REL + ' is stale at line ' + (i + 1) + ': ' + String(a[i] || '').slice(0, 120));
      process.exit(1);
    }
    fs.writeFileSync(file, out.text);
    console.log('build-vintages: wrote ' + OUT_REL + ' (' + out.text.length + ' bytes)');
  }).catch((e) => { console.error('build-vintages: ' + e.message); process.exit(1); });
}
