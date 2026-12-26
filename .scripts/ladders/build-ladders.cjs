/* build-ladders: the classification ladders (26 December 2026).

   node .scripts/ladders/build-ladders.cjs [--check] [Codex root]
   OOT_SHARED names the shared folder (default ../WorldTable/static/shared beside the Codex).

   Each rung's line is a quotation from INTRO_CLASS (js/data-intro.js): the build stops if the words are no longer
   there; where INTRO_CLASS is wrong or silent on a rung, the line says what a source says and names it ("said"),
   and REPORT.md lists it. "On our list" takes current rows only (never past rows), and only where the section and the printed name
   settle the rung; LIST_DRILLS (js/data-list-drills.js) and the drills' corrections.json are reused. A rung marked
   aside is shown but never ordered. A card whose front would carry two answers is not dealt. --check exits 1 when
   js/data-ladders.js is stale. js/data-ladders.js is generated and never edited by hand. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const args = process.argv.slice(2);
if (args.includes('--help')) { console.log('node .scripts/ladders/build-ladders.cjs [--check] [Codex root]\nOOT_SHARED names the shared folder (default ../WorldTable/static/shared).'); process.exit(0); }
const CHECK = args.includes('--check');
const ROOT = path.resolve(args.find((a) => a.charAt(0) !== '-') || path.join(__dirname, '..', '..'));
const SHARED = path.resolve(process.env.OOT_SHARED || path.join(ROOT, '..', 'WorldTable', 'static', 'shared'));
const OUT_REL = 'js/data-ladders.js';
const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const src = (rel, ret) => new Function(fs.readFileSync(path.join(ROOT, rel), 'utf8') + '\n;return ' + ret)();
const list = read(path.join(SHARED, 'packs', 'brennans-new-orleans.winelist.v1.json'));
const map = read(path.join(__dirname, '..', 'drills', 'corrections.json'));
const drillRef = read(path.join(__dirname, '..', 'drills', 'reference.json'));
const ref = read(path.join(__dirname, 'reference.json'));
const intro = src('js/data-intro.js', '{ cls: INTRO_CLASS, traps: INTRO_CLASS_TRAPQ }');
const drills = src('js/data-list-drills.js', 'LIST_DRILLS');
const fail = (m) => { console.log(m); process.exit(1); };
const sha = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 10);
const fold = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['\u2018\u2019`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const has = (hay, needle) => (' ' + fold(hay) + ' ').includes(' ' + fold(needle) + ' ');

/* ---- the list ---- */
const E = list.entries, byIndex = new Map(E.map((e) => [e[0], e]));
const rows = (test) => E.filter((e) => test(e[1], e[3], e[4], e)).map((e) => e[0]);
const year = (v) => (/^\d{4}$/.test(v) ? Number(v) : null);
const since = (v, y) => year(v) === null || year(v) >= y;
const bdx = (cls, growth) => drills.bordeaux.filter((c) => c.classification === cls && c.growth === growth).map((c) => c.i);
const bur = (level) => drills.burgundy.filter((c) => c.level === level).map((c) => c.i);
const ger = (test) => drills.germany.filter(test).map((c) => c.i);
/* a GG from an estate not found on the VDP's member list does not settle the VDP rung */
const NOT_VDP = /Max Ferdinand Richter/;
const pra = (p) => ger((c) => c.praedikat === p);

/* Saint-Émilion below the premiers: the whole name on the 2022 Grand Cru Classé roster */
const GCC = new Set(ref.saintEmilionGrandCruClasse2022.map(fold));
const stem = (s) => /~ Saint-Émilion$/.test(s);
const chateau = (n) => fold(n).replace(/^chateau /, '').replace(/ (1er )?grand cru( classe)?( [ab])?$/, '');
const gcc = rows((s, n) => stem(s) && !/\b1er\b/i.test(n) && GCC.has(chateau(n)));
const plainGrandCru = rows((s, n) => stem(s) && /\bGrand Cru$/.test(n) && !GCC.has(chateau(n)));

const champ = (s) => /Champagne/.test(s);
const italy = (s) => /Italy/.test(s) && !/Dessert/.test(s);
const tuscan = (n) => /\bToscana( Rosso)?$/.test(n) && !/Maremma|San Gimignano|Vin Santo/.test(n);
const spain = (s) => /(^|~ )Spain( ~|$)/.test(s) && !/Fortified|Dessert/.test(s);
const spainRed = (s) => spain(s) && /Red/.test(s);
const DO_NAMES = ['Ribera del Duero', 'Bierzo', 'Ribeira Sacra', 'Valdeorras', 'Ribeiro', 'Rías Baixas', 'Penedès', 'Ycoden-Daute-Isora', 'Valle de la Orotava', 'Tacoronte-Acentejo', 'Vinos de Madrid', 'Almansa'];
const rioja = (s, n, v) => spain(s) && since(v, 1991) && (/Red ~ Rioja$/.test(s) || has(n, 'Rioja'));
const priorat = (s, n, v) => /Spain ~ Priorat$|Red ~ Priorat$/.test(s) && since(v, 2009);
const tier = (n) => /Reserva Especial/i.test(n) ? null : /Gran Reserva/i.test(n) ? 'Gran Reserva' : /\bReserva\b/i.test(n) ? 'Reserva' : /\bCrianza\b/i.test(n) ? 'Crianza' : null;
const port = (s) => /Fortified Wines ~ Portugal/.test(s);
const lbv = (n) => /Late[- ]Bottled|\bLBV\b/i.test(n.replace(/"/g, ''));
const austria = (s) => /Austria/.test(s);

/* ---- INTRO_CLASS quotation ---- */
const country = (c) => intro.cls.find((x) => x.name === c) || fail('no country ' + c);
function quote(cty, spec) {
  const [kind, key, words] = spec;
  if (kind === 'said') return { line: key, from: words };
  const c = country(cty);
  if (kind === 'pyramid') { const r = c.pyramid.find((x) => x.t === key) || fail(cty + ' pyramid: no ' + key); return { line: r.d, from: 'INTRO_CLASS ' + cty + ', pyramid "' + key + '"' }; }
  const box = kind === 'systems' ? c.systems.find((x) => x.n === key) : kind === 'aging' ? c.aging.find((x) => x.t === key) : { d: c[kind] };
  if (!box || !box.d || !box.d.includes(words)) fail(cty + ' ' + kind + ' ' + key + ': the words are gone: ' + words);
  return { line: words, from: 'INTRO_CLASS ' + cty + ', ' + kind + (key ? ' "' + key + '"' : '') };
}
const SAID = (line, from) => ['said', line, from];
const R = (label, q, ids, extra) => Object.assign({ label, q, ids: ids || [] }, extra);
const P = (label, t, ids, extra) => R(label, ['pyramid', t], ids, extra);
const L = (id, name, cty, basis, sources, rungs, note) => ({ id, name, cty, basis, sources, rungs, note });
const S = (k) => (ref.sources[k] || (drillRef[k] && drillRef[k].sources) || fail('no source ' + k));

/* ---- the ladders, rungs top first ---- */
const B1855 = 'Bordeaux: 1855 Classification', SE = 'Bordeaux: St-Émilion', AGE = 'Ageing tiers (red: legally defined)';
const PORTR = 'Port: Ruby family (fresh, fruity)', PORTT = 'Port: Tawny family (oxidative, wood-aged)';
const growth = (label, key, words) => R(label, ['systems', B1855, words], bdx('bordeaux-1855-red', key));
const LADDERS = [
  L('1855-medoc', '1855: the Médoc reds', 'France', 'the growths of 1855', S('bordeaux-1855-red'), [
    growth('Premier Cru (first growth)', 'first growth', 'Médoc reds (plus Haut-Brion) ranked into FIVE growths, Premier to Cinquième Cru, on 1855 market prices.'),
    growth('Deuxième Cru (second growth)', 'second growth', 'ranked into FIVE growths, Premier to Cinquième Cru'),
    growth('Troisième Cru (third growth)', 'third growth', 'ranked into FIVE growths, Premier to Cinquième Cru'),
    growth('Quatrième Cru (fourth growth)', 'fourth growth', 'ranked into FIVE growths, Premier to Cinquième Cru'),
    growth('Cinquième Cru (fifth growth)', 'fifth growth', 'ranked into FIVE growths, Premier to Cinquième Cru')]),
  L('1855-sauternes', '1855: Sauternes and Barsac', 'France', 'the classes of 1855', S('bordeaux-1855-sweet'),
    [['Premier Cru Supérieur', "Premier Cru Supérieur (d'Yquem)"], ['Premier Cru', 'Premiers and Deuxièmes Crus'], ['Deuxième Cru', 'Premiers and Deuxièmes Crus']]
      .map(([k, words]) => R(k, ['systems', B1855, words], bdx('bordeaux-1855-sweet', k)))),
  L('saint-emilion', 'Saint-Émilion', 'France', 'the ranks of the classification, 2022 edition', S('saint-emilion-2022').concat(S('saint-emilion-gcc')), [
    R('Premier Grand Cru Classé A', ['systems', SE, 'Premier Grand Cru Classé A'], bdx('saint-emilion-2022', 'Premier Grand Cru Classé A')),
    R('Premier Grand Cru Classé', SAID('The second rank, called Premier Grand Cru Classé; the 2022 edition adds no B.', 'the 2022 classification (Conseil des Vins de Saint-Émilion)'), bdx('saint-emilion-2022', 'Premier Grand Cru Classé')),
    R('Grand Cru Classé', ['systems', SE, 'then Grand Cru Classé'], gcc),
    R('Grand Cru', ['systems', SE, "plain 'Grand Cru' (the broad entry tier)"], plainGrandCru)]),
  L('burgundy', 'Burgundy', 'France', 'the rank of the vineyard or place', S('burgundy-grand-cru'), [
    R('Grand Cru', ['systems', 'Burgundy', 'Grand Cru (about 2%, the named vineyard only)'], bur('grand cru')),
    R('Premier Cru', ['systems', 'Burgundy', "Premier Cru (village + '1er Cru' + vineyard)"], bur('premier cru')),
    R('Village', ['systems', 'Burgundy', 'Village (commune name)'], bur('village')),
    R('Regional', ['systems', 'Burgundy', 'Regional (Bourgogne)'], bur('regional'))]),
  L('champagne-echelle', 'Champagne: the Échelle des Crus', 'France', 'the rank of the village', S('champagne'),
    ['Grand Cru', 'Premier Cru'].map((k) => R(k, ['systems', 'Champagne: Échelle des Crus', 'Grand Cru and Premier Cru rank whole VILLAGES (communes)'],
      rows((s, n) => champ(s) && (k === 'Grand Cru' ? /\bGrand Cru\b/i : /\b(Premier|1er) Cru\b/i).test(n)))),
    'The percentage scale behind these ranks no longer sets grape prices; the Grand Cru and Premier Cru village titles remain.'),
  L('france-origin', 'France: the origin tiers', 'France', 'the strictness of the origin rule', S('france'), [
    P('AOC / AOP', 'AOC / AOP'), P('IGP (Vin de Pays)', 'IGP (Vin de Pays)'), P('Vin de France', 'Vin de France', rows((s, n) => has(n, 'Vin de France')))]),
  L('german-praedikat', 'Germany: the Prädikat', 'Germany', 'must weight at harvest, not sweetness', S('german-praedikat').concat(S('eiswein')),
    [['Trockenbeerenauslese', 'Trockenbeerenauslese (TBA)'], ['Beerenauslese', 'Beerenauslese (BA)'], ['Auslese', 'Auslese'], ['Spätlese', 'Spätlese'], ['Kabinett', 'Kabinett']]
      .map(([k, words]) => R(k, ['pyramid', 'Prädikatswein (by ripeness)'], pra(k), { words }))
      .concat([R('Eiswein', ['systems', 'Prädikat ladder (ripeness)', 'BA, Eiswein and TBA are always sweet, nobly-concentrated dessert wines'], pra('Eiswein'), { aside: true })]),
    'Eiswein stands beside the ladder: it must reach at least the must weight of Beerenauslese, so it is not a step between it and Trockenbeerenauslese.'),
  L('vdp', 'Germany: the VDP pyramid', 'Germany', 'the rank of the vineyard or place, VDP members', [S('german-praedikat')[0]].concat(S('vdp')),
    [['Grosse Lage', 'Grosse Lage (top vineyard)', ger((c) => c.dry === 'Grosses Gewächs').filter((i) => !NOT_VDP.test(byIndex.get(i)[3]))], ['Erste Lage', 'Erste Lage (premier vineyard)'], ['Ortswein', 'Ortswein (village)'], ['Gutswein', 'Gutswein (estate)']]
      .map(([k, words, ids]) => R(k, ['systems', 'VDP pyramid (top growers)', words], ids))),
  L('italy', 'Italy: the legal tiers', 'Italy', 'the legal tier, which is not a verdict on the bottle', S('italy'), [
    P('DOCG', 'DOCG', rows((s, n, v) => italy(s) && since(v, 1981) && (/Piedmont ~ (Barolo|Barbaresco)$/.test(s) || /\b(Brunello di Montalcino|Chianti|Taurasi|Gattinara|Valtellina Superiore)\b/.test(n) || (/\bAmarone\b/.test(n) && since(v, 2010))))),
    P('DOC', 'DOC', rows((s, n) => /Italy/.test(s) && /Rosso di Montalcino|Rosso di Valtellina|Maremma Toscana|Vin Santo del Chianti|\bDOC$/.test(n))),
    P('IGT', 'IGT', rows((s, n) => italy(s) && tuscan(n))),
    P('Vino (da Tavola)', 'Vino (da Tavola)')]),
  L('spain', 'Spain: the tiers of origin', 'Spain', 'the legal tier of origin', S('spain'), [
    P('DOCa / DOQ', 'DOCa / DOQ', rows((s, n, v) => rioja(s, n, v) || priorat(s, n, v))),
    P('DO', 'DO', rows((s, n) => spain(s) && !/Rioja|Priorat/.test(s) && DO_NAMES.some((d) => has(n, d)))),
    P('Vino de Calidad (VC)', 'Vino de Calidad (VC)'), P('Vino de la Tierra', 'Vino de la Tierra'), P('Vino', 'Vino')],
    'Vino de Pago, a single-estate category, stands apart and is not a rung here.'),
  L('spain-ageing', 'Spain: the red ageing tiers', 'Spain', 'minimum time ageing before sale', S('spain-ageing'),
    [['Gran Reserva', 'Gran Reserva (at least 5 years, 18 months of them in oak; in Rioja 60 months with at least 24 in cask and 24 in bottle)'], ['Reserva', 'Reserva (at least 3 years, 1 of them in oak)'], ['Crianza', 'Crianza (at least 2 years, 6 months of them in oak, 12 in Rioja)'], ['Joven', 'Joven (young, little/no oak)']]
      .map(([k, words]) => R(k, ['systems', AGE, words], rows((s, n) => spainRed(s) && tier(n) === k)))),
  L('port-ruby', 'Port: the ruby family', 'Portugal', 'the ascending order the IVDP gives', S('port'), [
    R('Vintage', ['systems', PORTR, 'ages in bottle, and throws a sediment'], rows((s, n) => port(s) && /\bVintage$/.test(n) && !lbv(n))),
    R('LBV (Late Bottled Vintage)', ['systems', PORTR, 'LBV (Late Bottled Vintage)'], rows((s, n) => port(s) && lbv(n))),
    R('Reserve', ['systems', PORTR, 'Reserve'], []),
    R('Ruby', ['systems', PORTR, 'Ruby'], []),
    R('Crusted', ['systems', PORTR, 'Crusted'], rows((s, n) => port(s) && /\bCrusted\b/.test(n)), { aside: true })],
    'Crusted stands beside the ladder: the IVDP ascending list does not place it.'),
  L('port-tawny', 'Port: the tawny family', 'Portugal', 'the styles as the IVDP lists them, which is not a ranking', S('port'), [
    R('Colheita', ['systems', PORTT, 'Colheita (a single-vintage tawny aged in wood)'], rows((s, n) => port(s) && /\bColheita\b/.test(n))),
    R('Aged Tawny (10 / 20 / 30 / 40 Year)', ['systems', PORTT, 'Aged Tawny with an indication of age (10 / 20 / 30 / 40 Year)'], rows((s, n) => port(s) && /\b[1-4]0 Year/i.test(n))),
    R('Reserve Tawny', ['systems', PORTT, 'Reserve Tawny'], rows((s, n) => port(s) && /Reserve Tawny|Tawny Reserve/i.test(n))),
    R('Tawny', ['systems', PORTT, 'Tawny'], [])],
    'No order card: the IVDP does not call this list an order of rank, and a Colheita is a single year rather than a step above an aged tawny.'),
  L('austria', 'Austria: the pyramid', 'Austria', 'the legal quality categories', S('austria'), [
    R('Prädikatswein (sweet)', ['pyramid', 'Prädikatswein (sweet)'], rows((s, n) => austria(s) && /\b(Spätlese|Auslese|Beerenauslese|Trockenbeerenauslese|Eiswein)\b/.test(n)), { words: 'Ripeness ladder like Germany' }),
    P('Qualitätswein', 'Qualitätswein'), P('Landwein', 'Landwein'), P('Wein', 'Wein')]),
  L('austria-dac', 'Austria: the DAC tiers', 'Austria', 'how narrow the origin is', S('dac'),
    [['Riedenwein', "Riedenwein (single vineyard / 'Ried')", rows((s, n) => austria(s) && /\bRied\b/.test(n))], ['Ortswein', 'Ortswein (village)'], ['Gebietswein', 'Gebietswein (region)']]
      .map(([k, words, ids]) => R(k, ['systems', 'DAC (Districtus Austriae Controllatus)', words], ids))),
  L('wachau', 'Austria: the Wachau tiers', 'Austria', 'ripeness and alcohol', S('wachau'),
    [['Smaragd', 'Smaragd (ripest, fullest)'], ['Federspiel', 'Federspiel (medium)'], ['Steinfeder', 'Steinfeder (lightest)']]
      .map(([k, words]) => R(k, ['systems', 'Wachau: Vinea Wachau tiers', words], rows((s, n) => austria(s) && has(n, k))))),
  L('us', 'United States: the appellations', 'United States', 'how narrow the origin is, not quality', S('us'), [
    P('AVA', 'AVA (American Viticultural Area)', rows((s) => /United States .*Napa Valley/.test(s)), { noCards: true }),
    P('County / State', 'County / State appellation'),
    R('American (the whole country)', SAID("'American' names the whole country, the broadest appellation.", 'TTB, appellations of origin, and 27 CFR 4.25'))],
    'A multi-state appellation (two or three contiguous states) is narrower than American and is named for its states.'),
  L('australia', 'Australia: the GIs', 'Australia', 'how narrow the origin is, not quality', S('australia'),
    [['Region', 'GI: Region'], ['Zone', 'GI: Zone'], ['State / South Eastern Australia', "GI: State / 'South Eastern Australia'"]].map(([k, t]) => P(k, t))),
  L('south-africa', 'South Africa: Wine of Origin', 'South Africa', 'how narrow the origin is, smallest first', S('south-africa'),
    ['Ward', 'District', 'Region', 'Geographical Unit'].map((k) => P(k, k))),
  L('argentina', 'Argentina: the origin tiers', 'Argentina', 'the legal categories of origin', S('argentina'),
    ['DOC', 'IG (Indicación Geográfica)'].map((k) => P(k, k)).concat([R('IP (Indicación de Procedencia)',
      SAID('Reserved for table wines and regional wines.', 'Ley 25.163, articles 2 and 3'))])),
  L('chile', 'Chile: the DO', 'Chile', 'how narrow the origin is', S('chile'),
    [['Valley (sub-region or zone)', 'DO: Valley/Sub-region'], ['Region', 'DO: Region'], ['Without DO', 'Without DO']].map(([k, t]) => P(k, t)))
];

/* ---- the trap questions, attached by hand: index, the question's opening, ladder (null: under its country) ---- */
const TRAPS = { 0: 'champagne-echelle', 1: 'saint-emilion', 3: 'burgundy', 4: '1855-medoc', 10: 'italy', 11: 'spain-ageing', 12: 'spain', 13: 'spain-ageing',
  15: 'port-tawny', 17: 'port-ruby', 19: 'german-praedikat', 20: 'vdp', 21: 'austria', 22: 'wachau', 26: 'us', 30: 'south-africa' };
/* a stable key per question text, so a reordering in data-intro.js stops the build */
const KEYS_FILE = path.join(__dirname, 'trap-keys.json');
const keys = intro.traps.map((t) => 'tq-' + sha(t.q));
if (!fs.existsSync(KEYS_FILE)) fs.writeFileSync(KEYS_FILE, JSON.stringify(keys) + '\n');
if (JSON.stringify(read(KEYS_FILE)) !== JSON.stringify(keys)) fail('the trap questions have changed: check the hand map TRAPS, then delete trap-keys.json');

/* ---- assemble ---- */
const NO_ORDER = new Set(['port-tawny']);
const out = { meta: { list: list.readOn }, ladders: [], unattached: {}, cards: { order: [], row: [] } };
const dropped = [];
for (const l of LADDERS) {
  const rungs = l.rungs.map((r) => {
    let q;
    if (r.words) { const all = quote(l.cty, r.q); if (!all.line.includes(r.words)) fail(r.label + ': words gone'); q = { line: r.words, from: all.from }; }
    else q = quote(l.cty, r.q);
    const rung = { label: r.label, line: q.line, from: q.from };
    if (r.aside) rung.aside = true;
    rung.rows = r.ids.map((i) => { const e = byIndex.get(i); if (!e) fail('no entry ' + i); return { i, name: e[3], vintage: e[4], price: e[5], size: e[6], bin: e[2] }; });
    return rung;
  });
  const traps = Object.entries(TRAPS).filter(([, id]) => id === l.id).map(([n]) => ({ q: Number(n), key: keys[n] }));
  traps.forEach((t) => { if (intro.traps[t.q].cty !== l.cty) fail('trap ' + t.q + ' is not ' + l.cty); });
  const sources = l.sources.filter((x, n) => l.sources.findIndex((y) => y.url === x.url) === n);
  const o = { id: l.id, name: l.name, cty: l.cty, basis: l.basis, sources, rungs, traps };
  if (NO_ORDER.has(l.id)) o.ordered = false;
  if (l.note) o.note = l.note;
  out.ladders.push(o);
  if (!NO_ORDER.has(l.id)) out.cards.order.push({ id: 'lad-o-' + l.id, ladder: l.id, rungs: rungs.filter((r) => !r.aside).map((r) => r.label) });
  const front = (w) => fold(w.name) + '|' + w.vintage + '|' + byIndex.get(w.i)[1];
  /* one front (name, vintage and list page) with two rungs, or one row on two rungs: never dealt */
  const fronts = new Map(), seenRow = new Map();
  rungs.forEach((r, n) => r.rows.forEach((w) => {
    const k = front(w);
    (fronts.get(k) || fronts.set(k, new Set()).get(k)).add(n);
    (seenRow.get(w.i) || seenRow.set(w.i, new Set()).get(w.i)).add(n);
  }));
  const done = new Set();
  rungs.forEach((r, n) => {
    if (r.aside || l.rungs[n].noCards) return;
    r.rows.forEach((w) => {
      const section = byIndex.get(w.i)[1], k = front(w);
      if (fronts.get(k).size > 1 || seenRow.get(w.i).size > 1) { dropped.push(l.id + ': ' + w.name + ' ' + w.vintage); return; }
      if (done.has(k)) return;
      done.add(k);
      out.cards.row.push({ id: 'lad-r-' + sha(JSON.stringify([l.id, section, w.name, w.vintage])), ladder: l.id, rung: n, i: w.i, name: w.name, vintage: w.vintage, section });
    });
  });
}
intro.traps.forEach((t, n) => { if (!TRAPS[n]) (out.unattached[t.cty] = out.unattached[t.cty] || []).push({ q: n, key: keys[n] }); });
const ids = out.cards.order.concat(out.cards.row).map((c) => c.id);
if (new Set(ids).size !== ids.length) fail('card ids repeat');

const lines = (a, pad) => '[\n' + a.map((x) => pad + '  ' + JSON.stringify(x)).join(',\n') + '\n' + pad + ']';
const text = '/* The classification ladders. Generated by .scripts/ladders/build-ladders.cjs from INTRO_CLASS and the list read on\n   ' + list.readOn
  + '; do not edit by hand. rungs run top first; i is the list entry index; traps name INTRO_CLASS_TRAPQ by index. */\nvar LADDERS = {\n  meta: ' + JSON.stringify(out.meta)
  + ',\n  ladders: ' + lines(out.ladders, '  ') + ',\n  unattached: ' + JSON.stringify(out.unattached)
  + ',\n  cards: {\n    order: ' + lines(out.cards.order, '    ') + ',\n    row: ' + lines(out.cards.row, '    ') + '\n  }\n};\n';
const file = path.join(ROOT, OUT_REL);
const summary = out.ladders.length + ' ladders, ' + out.cards.order.length + ' order cards, ' + out.cards.row.length + ' row cards';
if (CHECK) {
  if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== text) fail(OUT_REL + ' is stale');
  console.log(OUT_REL + ' is current: ' + summary);
} else {
  fs.writeFileSync(file, text);
  console.log(OUT_REL + ': ' + summary);
  for (const l of out.ladders) console.log(l.id + ' | ' + l.rungs.map((r) => r.label + ' ' + r.rows.length).join(' | '));
  console.log('dropped\n' + dropped.join('\n'));
}
