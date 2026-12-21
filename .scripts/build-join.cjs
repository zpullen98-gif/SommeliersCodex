/* build-join: every producer name the Codex holds, mapped to one key, written once as a data file (codex67, 21 December 2026).

   node .scripts/build-join.cjs [--check] [--report] [Codex root]

   Reads the five places a producer is named and writes js/data-join.js, so the browser joins by id alone and never
   matches a name at draw time:
     lib    the library's producer pages, WINE_PRODUCERS in js/data-producers.js (its wine records, ids w-, left out);
     house  the house's wine producers as #/v/houseproducers draws them: a component of the pack whose kept producer
            mark reaches a wine of the house (codex38's v38Rows), by component id;
     wine   the house's wines, by wine id, each read by its own producer as the pack prints it;
     flag   the flagships, FLAGSHIPS in js/data-flagships.js, by record id;
     champ  the Champagne houses, CHAMPAGNE_HOUSES in js/data-champagne.js, by key;
     list   the printed wine list's producers, by the list's own key, with the bottles it prints now and on past lists.
   The pack and the list are read from the shared folder (OOT_SHARED, else ../WorldTable/static/shared beside the Codex).

   The join, in this order, all of it here and none of it in the browser:
     1. ids: a flagship's or a Champagne house's producerId is that library page; a house producer is the library page
        codex38 links it to (its names read whole, then bare);
     2. names: two names that fold to the same whole name, or to the same bare name (the estate word at the front taken
        off, as codex38's V38_ESTATE reads it), are one producer;
     3. ALIASES, the hand list: two names checked by hand to be one producer though the rule above keeps them apart;
     AMBIGUOUS, the hand list: names two producers could answer to (they share a word); an item printed under one of
     them is never joined by name or alias and keeps a key of its own, and the build refuses an alias that names one.
   A key's kind: f a flagship of the Codex; h a house (a Champagne house of the sheet bar a grower's mark, a name led by
   Maison, a négociant of the pack); g a grower (an estate word at the front of a name, a grower's mark, a domaine of
   the pack). Its country and region are the atlas's own names, read from the list, the flagship, the house and the
   library in that order through REGIONS.join.

   The file is generated and never edited by hand. --check regenerates it in memory and exits 1, naming the first line
   that differs, when the committed file is not the build's own. --report prints the near names the hand lists were
   checked against. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const args = process.argv.slice(2);
if (args.includes('--help')) { console.log('node .scripts/build-join.cjs [--check] [--report] [Codex root]\nOOT_SHARED names the shared folder (default ../WorldTable/static/shared).'); process.exit(0); }
const CHECK = args.includes('--check'), REPORT = args.includes('--report');
const root = path.resolve(args.find((a) => a.charAt(0) !== '-') || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || path.join(root, '..', 'WorldTable', 'static', 'shared'));
const PACK = 'brennans-new-orleans';
const OUT = path.join(root, 'js', 'data-join.js');

/* two names checked by hand to be one producer, the first as a source prints it, the second as the key's name */
const ALIASES = [
  ['Leflaive', 'Domaine Leflaive'],
  ['Maison Krug', 'Krug'],
  ['Agrapart', 'Agrapart & Fils'],
  ['Banfi', 'Castello Banfi'],
  ['Caymus', 'Caymus Vineyards'],
  ['Contino', 'Viñedos del Contino'],
  ['Cristom', 'Cristom Vineyards'],
  ['Diamond Creek', 'Diamond Creek Vineyards'],
  ['Domaine Maurice Charleux', 'Domaine Maurice Charleux et Fils'],
  ['Domaine Trapet', 'Domaine Trapet Père et Fils'],
  ['Duckhorn', 'Duckhorn Vineyards'],
  ['F.E. Trimbach', 'Trimbach'],
  ['Gaia', 'Gaia Wines'],
  ['Grgich Hills', 'Grgich Hills Estate'],
  ['Hanzell', 'Hanzell Vineyards'],
  ['Jordan', 'Jordan Vineyard & Winery'],
  ['Joseph Phelps', 'Joseph Phelps Vineyards'],
  ['Kistler', 'Kistler Vineyards'],
  ['López de Heredia', 'R. López de Heredia Viña Tondonia'],
  ['Peter Michael', 'Peter Michael Winery'],
  ['Remelluri', 'La Granja Nuestra Señora de Remelluri'],
  ['Mirabelle (Schramsberg)', 'Schramsberg Vineyards'],
  ['Royal Tokaji', 'The Royal Tokaji Wine Company'],
  ['Schramsberg', 'Schramsberg Vineyards'],
  ['Silver Oak', 'Silver Oak Cellars'],
  ['Spottswoode', 'Spottswoode Estate'],
  ['Stony Hill', 'Stony Hill Vineyard'],
  ['Te Mata', 'Te Mata Estate'],
  ['Thymiopoulos', 'Thymiopoulos Vineyards'],
  ['Torbreck', 'Torbreck Vintners']
];
/* names two producers could answer to: never joined by name or alias */
const AMBIGUOUS = ['Gouges', 'Michel', 'Drouhin', 'Drouhin-Vaudon', 'Coche', 'Colin', 'Colin-Morey', 'Heidsieck', 'Moreau', 'Boillot', 'Gros', 'Morey', 'Lafon', 'Fichet', 'Leroy', 'Liger-Belair'];

function fold(s) {
  let t = String(s == null ? '' : s).toLowerCase();
  try { t = t.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { }
  return t.replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
}
const ESTATE = /^(?:domaine|domaines|chateau|maison|weingut|bodega|bodegas|tenuta|cantina|quinta|champagne|famille|familia|familie) (?:(?:des|de la|de l|du|de|d) )?/;
function whole(s) { return (' ' + fold(s) + ' ').replace(/ et(?= )/g, ' and').trim(); }
function bare(s) { const f = whole(s); return f.replace(ESTATE, '').trim() || f; }
function short(who) { const w = String(who || '').trim(); return w.split(/\s*\(|,\s/)[0].trim() || w; }
const AMB = new Set(AMBIGUOUS.map(whole));
function amb(n) { return AMB.has(whole(n)) || AMB.has(bare(n)); }
function ambWhole(n) { return AMB.has(whole(n)); }
function slug(s) { return fold(s).replace(/ /g, '-').slice(0, 48) || 'producer'; }

function load(file, names) {
  const ctx = {}; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(root, 'js', file), 'utf8').replace(/^(const|let) /gm, 'var '), ctx);
  return names.map((n) => ctx[n]);
}
function kept(m) { return m && typeof m === 'object' && m.by === 'person' && m.value != null ? m.value : null; }
const isPast = (x) => !!x && /^\s*Past /.test(String(x.section || ''));

function build() {
  const [WP] = load('data-producers.js', ['WINE_PRODUCERS']);
  const [FL, FG] = load('data-flagships.js', ['FLAGSHIPS', 'FLAGSHIP_GROUPS']);
  const [CH] = load('data-champagne.js', ['CHAMPAGNE_HOUSES']);
  const [RG] = load('data-regions.js', ['REGIONS']);
  const pack = JSON.parse(fs.readFileSync(path.join(shared, 'packs', PACK + '.v1.oothouse.json'), 'utf8'));
  const list = JSON.parse(fs.readFileSync(path.join(shared, 'packs', PACK + '.winelist.v1.json'), 'utf8'));
  const h = pack.house || {};

  /* the items: one a source record, each with the names it answers to */
  const items = [];
  const add = (src, id, name, names, extra) => { const it = Object.assign({ src, id, name: String(name).trim(), names: names.filter((n, i, a) => n && a.indexOf(n) === i) }, extra || {}); items.push(it); return it; };
  const libById = {};
  WP.forEach((r) => {
    if (!r || !r.id || String(r.id).indexOf('w-') === 0 || typeof r.p !== 'string') return;
    libById[r.id] = add('lib', r.id, r.p, [r.p, short(r.p)].concat(Array.isArray(r.aka) ? r.aka : []), { texts: [r.r, r.country], libCountry: r.country });
  });
  const wines = {};
  (h.wines || []).forEach((w) => { if (w && w.id && w.name) wines[w.id] = w; });
  (h.components || []).forEach((c) => {
    const p = kept(c && c.producer);
    if (!p || typeof p !== 'object' || !String(p.who || '').trim()) return;
    const mine = (c.itemIds || []).map((id) => wines[id]).filter(Boolean);
    if (!mine.length) return;
    const who = String(p.who).trim();
    /* codex38 links the producer to its library page by every name it reads (the who, then its wines' producers);
       the join reads the wines' producer as a name of its own only when its wines print one producer, so a house
       whose wines carry two houses (Piper-Heidsieck's Rare) never draws the second in */
    const read = [who, short(who)].concat(mine.map((w) => w.producer), mine.map((w) => short(w.producer)));
    const one = new Set(mine.map((w) => bare(w.producer))).size === 1;
    const names = [who, short(who)].concat(one ? mine.map((w) => w.producer) : []);
    add('house', c.id, short(who), names, { read, texts: [p.where].concat(mine.map((w) => w.region)), type: String(p.type || ''), served: mine.some((w) => !isPast(w)) });
  });
  Object.values(wines).forEach((w) => { if (String(w.producer || '').trim()) add('wine', w.id, w.producer, [w.producer, short(w.producer)], { texts: [w.region], past: isPast(w) }); });
  const groupOf = {};
  (FG || []).forEach((g) => (g.ids || []).forEach((id) => { groupOf[id] = g; }));
  Object.keys(FL).forEach((id) => { const r = FL[id]; add('flag', id, r.producer, [r.producer, short(r.producer)], { pid: r.producerId || '', region: r.region || '', country: (groupOf[id] || {}).country || '', texts: [r.place] }); });
  (CH.houses || []).forEach((r) => add('champ', r.key, r.house, [r.house, short(r.house)], { pid: r.producerId || '', code: (r.kind && r.kind.code) || '', texts: ['Champagne'] }));
  const on = {}, past = {}, lastPrinted = {};
  (list.entries || []).forEach((e) => { if (Array.isArray(e) && e[7]) on[e[7]] = (on[e[7]] || 0) + 1; });
  (list.past || []).forEach((g) => (g.entries || []).forEach((e) => { if (Array.isArray(e) && e[7]) { past[e[7]] = (past[e[7]] || 0) + 1; if (!lastPrinted[e[7]] || g.lastPrinted > lastPrinted[e[7]]) lastPrinted[e[7]] = String(g.lastPrinted || ''); } }));
  Object.keys(list.producers || {}).forEach((k) => {
    const p = list.producers[k];
    if (!p || !p.name || !(on[k] || past[k])) return;
    add('list', k, p.name, [p.name, short(p.name)], { on: on[k] || 0, pastN: past[k] || 0, last: lastPrinted[k] || '', country: p.country || '', texts: [p.region] });
  });

  /* the union */
  const up = items.map((_, i) => i);
  const find = (i) => { while (up[i] !== i) { up[i] = up[up[i]]; i = up[i]; } return i; };
  const join = (a, b) => { a = find(a); b = find(b); if (a !== b) up[Math.max(a, b)] = Math.min(a, b); };
  const at = new Map(items.map((it, i) => [it, i]));
  const libIx = (id) => (libById[id] ? at.get(libById[id]) : -1);
  /* codex38's link of a house producer to its library page: whole names first, then a bare name one page holds */
  const libWhole = new Map(), libBare1 = new Map();
  items.forEach((it) => { if (it.src !== 'lib') return; it.names.forEach((n) => { if (!libWhole.has(whole(n))) libWhole.set(whole(n), it); const b = bare(n); libBare1.set(b, libBare1.has(b) && libBare1.get(b) !== it ? null : it); }); const s = short(it.name); if (s !== it.name) { const b = bare(s); libBare1.set(b, libBare1.has(b) && libBare1.get(b) !== it ? null : it); } });
  items.forEach((it) => {
    if (it.src !== 'house') return;
    let hit = null;
    it.read.some((n) => { hit = libWhole.get(whole(n)) || null; return !!hit; });
    if (!hit) it.read.some((n) => { hit = libBare1.get(bare(n)) || null; return !!hit; });
    if (hit) it.pid = hit.id;
  });
  items.forEach((it, i) => { if (it.pid && libIx(it.pid) >= 0) join(i, libIx(it.pid)); });
  /* names: whole first, then bare; a bare name two library pages share answers neither (codex38's rule) */
  const byWhole = new Map(), byBare = new Map(), libBare = new Map();
  items.forEach((it) => { if (it.src === 'lib') new Set(it.names.map(bare)).forEach((b) => libBare.set(b, libBare.has(b) && libBare.get(b) !== it ? null : it)); });
  /* an item printed under an ambiguous name is never joined; a name whose bare form is one joins only whole */
  items.forEach((it, i) => {
    if (it.names.some(ambWhole)) return;
    new Set(it.names.map(whole)).forEach((w) => { if (byWhole.has(w)) join(i, byWhole.get(w)); else byWhole.set(w, i); });
    new Set(it.names.filter((n) => !amb(n)).map(bare)).forEach((b) => { if (libBare.get(b) === null) return; if (byBare.has(b)) join(i, byBare.get(b)); else byBare.set(b, i); });
  });
  const refused = [];
  ALIASES.forEach(([a, b]) => {
    if (amb(a) || amb(b)) { refused.push(a + ' / ' + b); return; }
    const A = items.filter((it) => !it.names.some(ambWhole) && it.names.some((n) => whole(n) === whole(a)));
    const B = items.filter((it) => !it.names.some(ambWhole) && it.names.some((n) => whole(n) === whole(b)));
    if (A.length && B.length) A.forEach((x) => join(at.get(x), at.get(B[0])));
  });
  if (refused.length) throw new Error('an alias names an ambiguous name: ' + refused.join('; '));

  /* the keys */
  const groups = new Map();
  items.forEach((it, i) => { const r = find(i); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(it); });
  const PRI = { lib: 0, flag: 1, champ: 2, house: 3, list: 4, wine: 5 };
  const COUNTRY = { california: 'United States', oregon: 'United States', washington: 'United States', 'new-york': 'United States' };
  const countryName = (k) => COUNTRY[k] || (RG.countries[k] && RG.countries[k].name) || '';
  const regionBy = {};
  (RG.regions || []).forEach((r) => { regionBy[r.slug] = r; });
  const aliases = (RG.join && RG.join.aliases) || {};
  const placeOf = (text) => {
    const parts = String(text || '').split(/,|\(|\)/).map((x) => fold(x)).filter(Boolean);
    for (const p of parts) { const s = aliases[p]; if (s && regionBy[s]) return { region: regionBy[s].name, country: countryName(regionBy[s].sheet) }; }
    for (const p of parts) { const s = aliases[p]; if (s && countryName(s)) return { region: '', country: countryName(s) }; }
    return null;
  };
  const used = new Set();
  const keys = [];
  const maps = { lib: {}, house: {}, wine: {}, flag: {}, champ: {}, list: {} };
  [...groups.values()].forEach((g) => {
    g.sort((a, b) => PRI[a.src]-PRI[b.src] || (a.id < b.id ? -1 : 1));
    const name = g[0].name;
    let k = slug(bare(name)), n = 2;
    while (used.has(k)) k = slug(bare(name)) + '-' + (n++);
    used.add(k);
    /* the place: the list's country first, then the flagship's, then the atlas's reading of every text */
    let country = '', region = '';
    const L = g.find((x) => x.src === 'list' && x.country);
    const F = g.find((x) => x.src === 'flag');
    if (F && regionBy[F.region]) { region = regionBy[F.region].name; country = countryName(regionBy[F.region].sheet); }
    if (!region || !country) {
      for (const it of g) for (const t of (it.texts || [])) { const p = placeOf(t); if (p) { region = region || p.region; country = country || p.country; } if (region && country) break; }
    }
    if (L) country = L.country === 'United States' || !country ? L.country : country;
    if (!country) { const lb = g.find((x) => x.src === 'lib'); if (lb) country = String(lb.libCountry || '').split(',')[0].trim(); }
    /* the kind */
    const champ = g.find((x) => x.src === 'champ');
    const words = g.map((x) => whole(x.name));
    let kind = '';
    const house = (champ && champ.code !== 'RM') || words.some((w) => /^maison /.test(w)) || g.some((x) => x.src === 'house' && x.type === 'house');
    const grower = (champ && champ.code === 'RM') || words.some((w) => /^(domaine|domaines|weingut|quinta|tenuta|bodega|bodegas|chateau|azienda agricola|clos) /.test(w)) || g.some((x) => x.src === 'house' && x.type === 'farm');
    if (house) kind += 'h'; else if (grower) kind += 'g';
    if (F) kind += 'f';
    const served = g.some((x) => (x.src === 'wine' && !x.past) || (x.src === 'list' && x.on > 0));
    keys.push([k, name, country, region, kind, served ? 1 : 0]);
    g.forEach((it) => {
      if (it.src === 'list') maps.list[it.id] = [k, it.on, it.pastN, it.last];
      else maps[it.src][it.id] = k;
    });
  });
  keys.sort((a, b) => (bare(a[1]) < bare(b[1]) ? -1 : bare(a[1]) > bare(b[1]) ? 1 : a[0] < b[0] ? -1 : 1));
  const sortObj = (o) => { const out = {}; Object.keys(o).sort().forEach((k) => { out[k] = o[k]; }); return out; };
  const meta = { pack: PACK, edition: String(pack.exportedAt || ''), listReadOn: String(list.readOn || ''), keys: keys.length, items: items.length, aliases: ALIASES.length, ambiguous: AMBIGUOUS.length };
  const head = '/* Every producer the Codex names, joined to one key (codex67). Generated by .scripts/build-join.cjs from the library,\n'
    + '   the flagships, the Champagne houses, the pack of ' + meta.edition + ' and the list read on ' + meta.listReadOn + '; do not edit by hand.\n'
    + '   keys: [key, name, country, region, kind (g grower, h house, f flagship), on our list now (1 or 0)].\n'
    + '   lib, house, wine, flag, champ: a source id to its key. list: the list\'s key to [key, bottles now, bottles on past lists, last printed]. */\n';
  const body = 'var CODEX_JOIN = {\n  meta: ' + JSON.stringify(meta) + ',\n  aliases: ' + JSON.stringify(ALIASES) + ',\n  ambiguous: ' + JSON.stringify(AMBIGUOUS) + ',\n  keys: [\n'
    + keys.map((r) => '    ' + JSON.stringify(r)).join(',\n') + '\n  ],\n'
    + Object.keys(maps).map((m) => '  ' + m + ': ' + JSON.stringify(sortObj(maps[m]))).join(',\n') + '\n};\n';
  return { text: head + body, items, groups, find, at };
}

module.exports = { build, fold, whole, bare, amb, ambWhole, ALIASES, AMBIGUOUS };
if (require.main === module) {
  const out = build();
  if (REPORT) {
    /* near names: two keys whose bare names share their first word, to be checked by hand against the two lists */
    const seen = new Map();
    [...out.groups.values()].forEach((g) => { const b = bare(g[0].name).split(' ')[0]; if (b.length > 3) { if (!seen.has(b)) seen.set(b, []); seen.get(b).push(g.map((x) => x.src + ':' + x.name).filter((x, i, a) => a.indexOf(x) === i).join(' + ')); } });
    [...seen.entries()].filter(([, v]) => v.length > 1).forEach(([b, v]) => console.log(b + '\n  ' + v.join('\n  ')));
  }
  if (CHECK) {
    const had = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
    if (had === out.text) { console.log('build-join: js/data-join.js is the build\'s own'); process.exit(0); }
    const a = had.split('\n'), b = out.text.split('\n');
    let i = 0; while (i < a.length && a[i] === b[i]) i++;
    console.log('build-join: js/data-join.js is stale at line ' + (i + 1) + ': ' + String(a[i] || '').slice(0, 120));
    process.exit(1);
  }
  if (!REPORT) { fs.writeFileSync(OUT, out.text); console.log('build-join: wrote js/data-join.js (' + out.text.length + ' bytes)'); }
}
