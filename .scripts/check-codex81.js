/* check-codex81: the gate of codex81, the ladders.

   node .scripts/check-codex81.js [Codex root]
   OOT_SHARED names the shared folder (default C:/Users/zpull/WorldTable/static/shared), whose pack and list the checks
   read. PLAYWRIGHT_MODULE, or the playwright the machine resolves, drives a headless chromium with service workers
   blocked at 390 by 844, the tree served from disk (.scripts/lib/device.cjs). CODEX_SHOTS, when set, names a folder
   for the walk's screenshots.

   One check per rule of the layer, each named, and one mutation or more per check caught by name: the layer wired
   after codex80 and the worker moved; its voice; the ladder file its build's own; by the gate's own reading, every
   rung in its order, never a past row counted, every row on a rung its name settles, every trap kept with its key and
   every card id its own; on the page, the doors and Back, the ladders page and each ladder, a past row never counted,
   the rows' doors, the traps answered in place, the order drill and the row drill right and wrong, one front one
   answer, no drill counted toward a Court bar, a level or the sitting card, the stored level never moved, no page
   error. No dash of any spelling in this file. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), os = require('node:os'), cp = require('node:child_process'), crypto = require('node:crypto');
const D = require(path.join(__dirname, 'lib', 'device.cjs'));
const WRAPMAP = require(path.join(__dirname, 'wrap-map.cjs'));
const BV = require(path.join(__dirname, 'vintages', 'build-vintages.cjs'));
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
const ok = (o) => JSON.stringify(o).slice(0, 700);
let chromium = null;

const PACK = JSON.parse(fs.readFileSync(path.join(shared, 'packs', 'brennans-new-orleans.v1.oothouse.json'), 'utf8')).house;
const LIST = JSON.parse(fs.readFileSync(path.join(shared, 'packs', 'brennans-new-orleans.winelist.v1.json'), 'utf8'));
const isPast = (x) => /^\s*Past /.test(String((x && x.section) || ''));
const fold = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[\u2018\u2019'`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const has = (hay, w) => (' ' + fold(hay) + ' ').indexOf(' ' + fold(w) + ' ') >= 0;
const load = (text, name) => { const box = {}; new Function('box', text.replace(new RegExp('^var ' + name + ' ?=', 'm'), 'box.' + name + ' =') + '\n;return box;')(box); return box[name]; };
const sha = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 10);
const ENT = {}; LIST.entries.forEach((e) => { ENT[e[0]] = e; });
const money = (n) => '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

/* The gate's own order of every ladder, top rung first, the rungs beside a ladder apart (the sources of REPORT.md). */
const ORDER = {
  '1855-medoc': ['Premier Cru (first growth)', 'Deuxi\u00e8me Cru (second growth)', 'Troisi\u00e8me Cru (third growth)', 'Quatri\u00e8me Cru (fourth growth)', 'Cinqui\u00e8me Cru (fifth growth)'],
  '1855-sauternes': ['Premier Cru Sup\u00e9rieur', 'Premier Cru', 'Deuxi\u00e8me Cru'],
  'saint-emilion': ['Premier Grand Cru Class\u00e9 A', 'Premier Grand Cru Class\u00e9', 'Grand Cru Class\u00e9', 'Grand Cru'],
  burgundy: ['Grand Cru', 'Premier Cru', 'Village', 'Regional'],
  'champagne-echelle': ['Grand Cru', 'Premier Cru'],
  'france-origin': ['AOC / AOP', 'IGP (Vin de Pays)', 'Vin de France'],
  'german-praedikat': ['Trockenbeerenauslese', 'Beerenauslese', 'Auslese', 'Sp\u00e4tlese', 'Kabinett'],
  vdp: ['Grosse Lage', 'Erste Lage', 'Ortswein', 'Gutswein'],
  italy: ['DOCG', 'DOC', 'IGT', 'Vino (da Tavola)'],
  spain: ['DOCa / DOQ', 'DO', 'Vino de Calidad (VC)', 'Vino de la Tierra', 'Vino'],
  'spain-ageing': ['Gran Reserva', 'Reserva', 'Crianza', 'Joven'],
  'port-ruby': ['Vintage', 'LBV (Late Bottled Vintage)', 'Reserve', 'Ruby'],
  'port-tawny': ['Colheita', 'Aged Tawny (10 / 20 / 30 / 40 Year)', 'Reserve Tawny', 'Tawny'],
  austria: ['Pr\u00e4dikatswein (sweet)', 'Qualit\u00e4tswein', 'Landwein', 'Wein'],
  'austria-dac': ['Riedenwein', 'Ortswein', 'Gebietswein'],
  wachau: ['Smaragd', 'Federspiel', 'Steinfeder'],
  us: ['AVA', 'County / State', 'American (the whole country)'],
  australia: ['Region', 'Zone', 'State / South Eastern Australia'],
  'south-africa': ['Ward', 'District', 'Region', 'Geographical Unit'],
  argentina: ['DOC', 'IG (Indicaci\u00f3n Geogr\u00e1fica)', 'IP (Indicaci\u00f3n de Procedencia)'],
  chile: ['Valley (sub-region or zone)', 'Region', 'Without DO']
};
const ASIDE = { 'german-praedikat': ['Eiswein'], 'port-ruby': ['Crusted'] };
const UNORDERED = ['port-tawny'];
/* Ladders whose rungs are not exclusive: no row drill (a row could stand on two). */
const NO_ROWS = ['port-tawny', 'austria'];
/* trap-keys.json as it stood at codex81 */
const TRAP_KEYS_SHA = '7c1c5fb4f95879bf23e7791519e63154c111c910e7006cf7860462ff70891502';

/* The gate's own reading: does a row's name (or its list page) settle the rung it stands on? */
const ITALY_DOCG = ['Barolo', 'Barbaresco', 'Brunello di Montalcino', 'Chianti', 'Taurasi', 'Gattinara', 'Valtellina Superiore', 'Amarone'];
const SPAIN_DO = ['Ribera del Duero', 'Bierzo', 'Ribeira Sacra', 'Valdeorras', 'Ribeiro', 'R\u00edas Baixas', 'Pened\u00e8s', 'Ycoden-Daute-Isora', 'Valle de la Orotava', 'Tacoronte-Acentejo', 'Vinos de Madrid', 'Almansa'];
const GROWTH = ['first growth', 'second growth', 'third growth', 'fourth growth', 'fifth growth'];
function settles(lid, label, n, e, LD, ref) {
  const name = e[3], s = e[1], f = fold(name);
  const bdx = (cls) => (LD.bordeaux || []).find((c) => c.i === e[0] && c.classification === cls);
  if (lid === '1855-medoc') { const c = bdx('bordeaux-1855-red'); return !!c && c.growth === GROWTH[n] && has(name, c.chateau.split(' ').pop()); }
  if (lid === '1855-sauternes') { const c = bdx('bordeaux-1855-sweet'); return !!c && c.growth === label; }
  if (lid === 'saint-emilion') {
    if (n <= 1) { const c = bdx('saint-emilion-2022'); return !!c && c.growth === label; }
    const ch = f.replace(/^chateau /, '').replace(/ (1er )?grand cru( classe)?( [ab])?$/, ''), on = (ref.saintEmilionGrandCruClasse2022 || []).map(fold).indexOf(ch) >= 0;
    return n === 2 ? on && !/\b1er\b/.test(f) : !on && /\bgrand cru$/.test(f);
  }
  if (lid === 'burgundy') { const c = (LD.burgundy || []).find((x) => x.i === e[0]); return !!c && fold(c.level) === fold(label); }
  if (lid === 'champagne-echelle') return /Champagne/.test(s) && (label === 'Grand Cru' ? /\bgrand cru\b/.test(f) : /\b(premier|1er) cru\b/.test(f));
  if (lid === 'france-origin') return label === 'Vin de France' && has(name, 'Vin de France');
  if (lid === 'german-praedikat') { const c = (LD.germany || []).find((x) => x.i === e[0]); return !!c && c.praedikat === label && (has(name, label) || (label === 'Auslese' && /\bgka\b/.test(f))); }
  if (lid === 'vdp') return label === 'Grosse Lage' && (/\bgg\b/.test(f) || /\bgro(ss|\u00df)es gewachs\b/.test(f));
  if (lid === 'italy') {
    if (label === 'DOCG') return ITALY_DOCG.some((w) => has(name, w) || has(String(s).split(' ~ ').pop(), w));
    if (label === 'DOC') return /rosso di montalcino|rosso di valtellina|maremma toscana|vin santo del chianti|\bdoc$/.test(f);
    if (label === 'IGT') return /\btoscana\b/.test(f);
    return false;
  }
  if (lid === 'spain') return label === 'DOCa / DOQ' ? /\b(rioja|priorat)\b/.test(fold(s) + ' ' + f) : label === 'DO' ? SPAIN_DO.some((w) => has(name, w)) : false;
  if (lid === 'spain-ageing') return label === 'Gran Reserva' ? /\bgran reserva\b/.test(f) : label === 'Reserva' ? /\breserva\b/.test(f) && !/\bgran reserva\b/.test(f) : label === 'Crianza' ? /\bcrianza\b/.test(f) : false;
  if (lid === 'port-ruby') return label === 'Vintage' ? /\bvintage$/.test(f) && !/late bottled|\blbv\b/.test(f) : label === 'LBV (Late Bottled Vintage)' ? /late bottled|\blbv\b/.test(f) : label === 'Crusted' ? /\bcrusted\b/.test(f) : false;
  if (lid === 'port-tawny') return label === 'Colheita' ? /\bcolheita\b/.test(f) : /^Aged Tawny/.test(label) ? /\b[1-4]0 year/.test(f) : label === 'Reserve Tawny' ? /reserve tawny|tawny reserve/.test(f) : false;
  if (lid === 'austria') return /^Pr\u00e4dikatswein/.test(label) && /Austria/.test(s) && /\b(spatlese|auslese|beerenauslese|trockenbeerenauslese|eiswein)\b/.test(f);
  if (lid === 'austria-dac') return label === 'Riedenwein' && /Austria/.test(s) && /\bried\b/.test(f);
  if (lid === 'wachau') return /Austria/.test(s) && has(name, label);
  if (lid === 'us') return label === 'AVA' && /United States/.test(s) && /Napa Valley/.test(s);
  return false;
}

/* The build, run on a scratch root holding the gate's copies of every file it reads, with --check. */
function buildCheck(read) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'v81-'));
  try {
    const files = ['js/data-intro.js', 'js/data-list-drills.js', 'js/data-ladders.js', '.scripts/drills/corrections.json', '.scripts/drills/reference.json', '.scripts/ladders/build-ladders.cjs', '.scripts/ladders/reference.json', '.scripts/ladders/trap-keys.json'];
    for (const f of files) { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); const t = read(f); if (t != null) fs.writeFileSync(path.join(dir, f), t); }
    const res = cp.spawnSync(process.execPath, [path.join(dir, '.scripts', 'ladders', 'build-ladders.cjs'), '--check', dir], { env: Object.assign({}, process.env, { OOT_SHARED: shared }), encoding: 'utf8' });
    return { status: res.status, said: (res.stdout || '') + (res.stderr || '') };
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const want = (p) => !parts || parts.indexOf(p) >= 0;
  const LA = load(read('js/data-ladders.js'), 'LADDERS');
  const LD = load(read('js/data-list-drills.js'), 'LIST_DRILLS');
  const VT = load(read('js/data-verticals.js'), 'VERTICALS');
  const TQ = load(read('js/data-intro.js'), 'INTRO_CLASS_TRAPQ');

  if (want('static')) {
    const index = read('index.html'), sw = read('sw.js'), src = read('js/codex81.js'), doc = read('CLAUDE.md') || '';
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    check('index.html loads js/data-ladders.js and js/codex81.js straight after codex80.js and before boot.js, once each with ?v=1',
      index.split('js/data-ladders.js?v=1"').length === 2 && index.split('js/codex81.js?v=1"').length === 2 && at('data-ladders.js') === at('codex80.js') + 1 && at('codex81.js') === at('data-ladders.js') + 1 && at('boot.js') > at('codex81.js'), ok(scripts.slice(-5)));
    const asset = (f) => sw.indexOf("'./js/" + f + "'");
    check('sw.js lists ./js/data-ladders.js and ./js/codex81.js after ./js/codex80.js and before ./js/boot.js, once each',
      sw.split("'./js/data-ladders.js'").length === 2 && sw.split("'./js/codex81.js'").length === 2 && asset('data-ladders.js') > asset('codex80.js') && asset('codex81.js') > asset('data-ladders.js') && asset('boot.js') > asset('codex81.js'));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    check('sw.js CACHE moved with the layer: codex-v148 or later', cache >= 148, 'codex-v' + cache);
    const mine = ['js/codex81.js', '.scripts/check-codex81.js', '.scripts/ladders/build-ladders.cjs', '.scripts/ladders/REPORT.md'];
    const dashes = mine.map((f) => [f, D.voiceProblems(read(f) || '')]).filter((x) => x[1].length);
    check('codex81.js, its gate and its build: no dash of any spelling', dashes.length === 0, ok(dashes));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''").replace(/\/(?:[^/\\\n]|\\.)+\/[gimsuy]*/g, '//');
    check('codex81.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var _v81\w+ = (\w+);/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      if (!new RegExp("^\\s*if \\(typeof " + m[1] + " === 'function'\\) \\{\\s*$").test(lines[i-1] || '')) unguarded.push(m[1]);
    });
    check('codex81.js edits no earlier layer: every wrapper (' + wraps.length + ') typeof guarded, the guard just above', wraps.length >= 10 && unguarded.length === 0, ok({ wraps, unguarded }));
    const w = (function () { const m = /var V81_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wp = w.split('\n').map(D.voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex81 shows is V81_WORDS\'s, with no ranking word and no score',
      w.length > 0 && wp.length === 0 && !BV.RANK.test(w) && !BV.SCORE.test(w), wp.join('; ') + ' ' + ((w.match(BV.RANK) || w.match(BV.SCORE) || [])[0] || ''));
    const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
    check('the edition is documented: CLAUDE.md has the codex81 section and its gate', /## The ladders \(codex81/.test(doc) && /check-codex81/.test(doc));
  }

  if (want('data')) {
    const b = buildCheck(read);
    check('the ladder file is the build\'s own: build-ladders --check, run on the list, passes on the served bytes', b.status === 0 && /is current/.test(b.said), b.said.split('\n').slice(0, 2).join(' | '));
    const ref = JSON.parse(read('.scripts/ladders/reference.json'));
    const ids = LA.ladders.map((l) => l.id);
    const orderBad = [];
    if (JSON.stringify(ids) !== JSON.stringify(Object.keys(ORDER)) || ids[0] !== '1855-medoc') orderBad.push('ladders ' + ids.join(','));
    LA.ladders.forEach((l) => {
      const main = l.rungs.filter((r) => !r.aside).map((r) => r.label), aside = l.rungs.filter((r) => r.aside).map((r) => r.label);
      if (JSON.stringify(main) !== JSON.stringify(ORDER[l.id] || null)) orderBad.push(l.id + ' rungs ' + main.join(' > '));
      if (JSON.stringify(aside) !== JSON.stringify(ASIDE[l.id] || [])) orderBad.push(l.id + ' aside ' + aside.join(','));
      if ((l.ordered === false) !== (UNORDERED.indexOf(l.id) >= 0)) orderBad.push(l.id + ' ordered');
      const oc = LA.cards.order.filter((c) => c.ladder === l.id);
      if (UNORDERED.indexOf(l.id) >= 0 ? oc.length : (oc.length !== 1 || JSON.stringify(oc[0].rungs) !== JSON.stringify(ORDER[l.id]))) orderBad.push(l.id + ' order card ' + ok(oc));
    });
    check('every rung in its order: each ladder\'s rungs top first and its order card the gate\'s own order, the rungs beside a ladder apart, the 1855 first', orderBad.length === 0, ok(orderBad.slice(0, 4)));
    const pastBad = [], settleBad = [];
    let nrows = 0;
    LA.ladders.forEach((l) => l.rungs.forEach((r, n) => (r.rows || []).forEach((w) => {
      nrows++;
      const e = ENT[w.i];
      if (!e || isPast({ section: e[1] }) || e[3] !== w.name || String(e[4]) !== String(w.vintage) || e[5] !== w.price || e[6] !== w.size || String(e[2]) !== String(w.bin)) { pastBad.push(l.id + ' ' + w.i + ' ' + w.name); return; }
      if (!settles(l.id, r.label, n, e, LD, ref)) settleBad.push(l.id + ' ' + r.label + ': ' + w.name + ' (' + e[1] + ')');
    })));
    check('no past row counted: every row on a rung a current row of the list, its name, vintage, price, size and bin the row\'s', pastBad.length === 0 && nrows > 1000, ok({ pastBad: pastBad.slice(0, 4), nrows }));
    const cardBad = [];
    const byL = {}; LA.ladders.forEach((l) => { byL[l.id] = l; });
    LA.cards.row.forEach((c) => {
      const l = byL[c.ladder], r = l && l.rungs[c.rung], e = ENT[c.i];
      if (!l || !r || r.aside || !e || !(r.rows || []).some((w) => w.i === c.i) || e[1] !== c.section || e[3] !== c.name || String(e[4]) !== c.vintage) { cardBad.push(c.id + ' not a row of its rung'); return; }
      if (!settles(l.id, r.label, c.rung, e, LD, ref)) cardBad.push(c.id + ' ' + r.label + ': ' + c.name);
    });
    check('every row on a rung its name settles: each row and each row card on the rung the gate\'s own reading of its name and list page gives', settleBad.length === 0 && cardBad.length === 0 && LA.cards.row.length > 1000, ok({ settleBad: settleBad.slice(0, 3), cardBad: cardBad.slice(0, 3) }));
    const idBad = [];
    LA.cards.order.forEach((c) => { if (c.id !== 'lad-o-' + c.ladder) idBad.push(c.id); });
    LA.cards.row.forEach((c) => { if (c.id !== 'lad-r-' + sha(JSON.stringify([c.ladder, c.section, c.name, c.vintage]))) idBad.push(c.id); });
    const allIds = LA.cards.order.concat(LA.cards.row).map((c) => c.id);
    if (new Set(allIds).size !== allIds.length) idBad.push('repeated');
    check('every card id its own: lad-o- and the ladder, lad-r- and the hash of its ladder, list page, name and vintage, once each', idBad.length === 0, ok(idBad.slice(0, 4)));
    const trapBad = [], seen = {};
    const keyOf = (n) => 'tq-' + sha(TQ[n].q);
    const note = (t, cty, where) => {
      if (!TQ[t.q]) { trapBad.push(where + ' no question ' + t.q); return; }
      seen[t.q] = (seen[t.q] || 0) + 1;
      if (t.key !== keyOf(t.q)) trapBad.push(where + ' ' + t.q + ' key ' + t.key + ' is not its text\'s ' + keyOf(t.q));
      if (TQ[t.q].cty !== cty) trapBad.push(where + ' ' + t.q + ' is ' + TQ[t.q].cty);
    };
    LA.ladders.forEach((l) => (l.traps || []).forEach((t) => note(t, l.cty, l.id)));
    Object.keys(LA.unattached || {}).forEach((c) => (LA.unattached[c] || []).forEach((t) => note(t, c, 'unattached ' + c)));
    TQ.forEach((t, n) => { if (seen[n] !== 1) trapBad.push('question ' + n + ' held ' + (seen[n] || 0) + ' times'); });
    const tk = read('.scripts/ladders/trap-keys.json') || '';
    if (crypto.createHash('sha256').update(tk).digest('hex') !== TRAP_KEYS_SHA) trapBad.push('trap-keys.json moved');
    else if (JSON.stringify(JSON.parse(tk)) !== JSON.stringify(TQ.map((t, n) => keyOf(n)))) trapBad.push('a question\'s text is not its key\'s');
    check('every trap kept: the 34 questions once each, on a ladder of their country or under it, each key its text\'s own, trap-keys.json as it stood', trapBad.length === 0 && TQ.length === 34, ok(trapBad.slice(0, 4)));
  }

  if (parts && parts.every((p) => p === 'static' || p === 'data')) return results;
  if (!chromium) chromium = D.loadPlaywright().chromium;
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const go = async (page, route) => { await page.evaluate((r) => v32Go(r, 'push'), route); await page.waitForTimeout(300); };
  const shot = async (page, name, sel, lift) => {
    if (!shots) return;
    fs.mkdirSync(shots, { recursive: true });
    await page.evaluate((s) => { const e = s[0] ? document.querySelector(s[0]) : null; if (e) { e.scrollIntoView({ block: 'start' }); window.scrollBy(0, -s[1]); } else window.scrollTo(0, 0); }, [sel || '', lift || 60]);
    await page.screenshot({ path: path.join(shots, name + '.png'), fullPage: false });
  };
  const level = (page) => page.evaluate(() => ({ lv: activeLevel, stored: localStorage.getItem('codexLevel') }));
  const tally = (page) => page.evaluate(() => JSON.stringify({ bars: v70Bars(), sit: ST.sit, lv: Object.keys(LEVELS).map((l) => lvlAgg(l)), srs: Object.keys(ST.srs).filter((k) => /lad-/.test(k)), theory: v70TheoryIds().filter((id) => /lad-/.test(id)).length, owned: Object.keys(ST.q).filter((k) => /lad-/.test(k) && Object.keys(LEVELS).some((l) => keyOwned(k, l))) }));
  const wideMax = [];
  const wide = async (page) => { const w = await page.evaluate(() => document.documentElement.scrollWidth); wideMax.push(w); return w; };
  const inV = {}; VT.groups.forEach((g) => g.rows.forEach((x) => { inV[x.i] = g.id; }));
  const house = new Set(PACK.wines.filter((w) => !isPast(w)).map((w) => w.id));
  let before0 = null, after0 = null;
  try {
    const A = await D.device(browser, { root, shared, over, errors });
    const P = A.page;
    before0 = await level(P);
    const t0 = await tally(P);
    await go(P, { view: 'fulllist' });
    await P.waitForFunction(() => typeof V29_LIST !== 'undefined' && V29_LIST.status === 'ready', null, { timeout: 30000 }).catch(() => 0);

    /* the doors, each opening the Ladders page (or a ladder) and Back returning */
    const doors = {};
    const door = async (name, route, sel, prep) => {
      await go(P, route);
      if (prep) { await P.evaluate(prep); await P.waitForTimeout(250); }
      await P.evaluate(() => render()); await P.waitForTimeout(250);
      if (shots) await shot(P, 'door-' + name, sel, 160);
      doors[name] = await P.evaluate(async (s) => {
        const b = document.querySelector(s);
        if (!b) return null;
        const from = S.view, cidx = S.cmp ? S.cmp.idx : null;
        b.click(); await new Promise((r) => setTimeout(r, 400));
        const at = { view: S.view, arg: v32Arg(S.view), hash: location.hash, wide: document.documentElement.scrollWidth };
        const parent = v32ParentRoute();
        v32Back(); await new Promise((r) => setTimeout(r, 500));
        return { from, cidx, at, parent: parent && parent.view, back: S.view, backIdx: S.cmp ? S.cmp.idx : null };
      }, sel);
    };
    const france = await P.evaluate(() => INTRO_CLASS.findIndex((x) => x.name === 'France'));
    await door('atlas', { view: 'worldmap' }, '#v81-atlas [data-v81="ladders"]');
    await door('class', { view: 'compendium', arg: 'class' }, '#v81-class [data-v81="ladders"]');
    await door('country', { view: 'compendium', arg: 'class' }, '#v81-class [data-v81="ladder"][data-id="1855-medoc"]', '(function () { S.cmp.idx = ' + france + '; render(); })()');
    await door('cms', { view: 'cms' }, '#v81-cms [data-v81="ladders"]');
    const countryRows = await P.evaluate((i) => { S.view = 'compendium'; S.cmp = { sec: 'class', idx: i, reg: null }; render(); return [...document.querySelectorAll('#v81-class [data-v81="ladder"]')].map((b) => b.getAttribute('data-id')); }, france);
    const find = await P.evaluate(() => {
      const q = (s) => { const t = document.createElement('div'); t.innerHTML = v32SearchResults(s) || ''; return { all: !!t.querySelector('#v81-find [data-v81="ladders"]'), ids: [...t.querySelectorAll('#v81-find [data-v81="ladder"]')].map((b) => b.getAttribute('data-id')) }; };
      return { ladder: q('ladder'), y1855: q('1855'), praedikat: q('Pr\u00e4dikat'), burgundy: q('Burgundy'), none: q('Zinfandel') };
    });
    /* Find from its own box: the Library's search, typed, and the result tapped */
    await go(P, { view: 'library' });
    const findGo = await P.evaluate(async () => {
      const inp = document.querySelector('input[type="search"]');
      if (!inp) return null;
      inp.value = 'ladder'; inp.dispatchEvent(new Event('input', { bubbles: true }));
      await new Promise((r) => setTimeout(r, 200));
      const b = document.querySelector('#v81-find [data-v81="ladders"]');
      if (!b) return { from: S.view, found: false };
      const from = S.view;
      b.click(); await new Promise((r) => setTimeout(r, 400));
      const at = S.view, parent = v32ParentRoute();
      v32Back(); await new Promise((r) => setTimeout(r, 500));
      return { from, found: true, at, parent: parent && parent.view, back: S.view };
    });
    const franceIds = LA.ladders.filter((l) => l.cty === 'France').map((l) => l.id);
    const dOk = (d, from, at) => d && d.at.view === at && d.parent === from && d.back === from && d.at.wide <= 390;
    check('the doors: the Atlas, the classification pages (the index and a country\'s own ladders), the thread Ladders and labels and Find open the Ladders page, and Back returns where it came from',
      dOk(doors.atlas, 'worldmap', 'ladders') && dOk(doors.class, 'compendium', 'ladders') && dOk(doors.country, 'compendium', 'ladder') && doors.country.at.arg === '1855-medoc' && doors.country.backIdx === france
      && dOk(doors.cms, 'cms', 'ladders') && JSON.stringify(countryRows) === JSON.stringify(franceIds)
      && find.ladder.all && find.y1855.ids.join() === '1855-medoc,1855-sauternes' && find.praedikat.ids.indexOf('german-praedikat') >= 0 && find.burgundy.ids.indexOf('burgundy') >= 0 && !find.none.all
      && findGo && findGo.found && findGo.at === 'ladders' && findGo.parent === findGo.from && findGo.back === findGo.from,
      ok({ doors, countryRows, find, findGo }));

    /* the ladders page */
    await go(P, { view: 'ladders' });
    await wide(P);
    if (shots) await shot(P, 'ladders-page', '', 0);
    const idx = await P.evaluate(() => ({ hash: location.hash, ids: [...document.querySelectorAll('#v81-ladders [data-v81="ladder"]')].map((b) => b.getAttribute('data-id')), ns: [...document.querySelectorAll('#v81-ladders [data-v81="ladder"]')].map((b) => { const o = b.querySelector('.v81-on'); return o ? Number(o.getAttribute('data-n')) : 0; }), more: [...document.querySelectorAll('#v81-more .v81-trap')].map((t) => t.getAttribute('data-key')) }));
    const wantN = LA.ladders.map((l) => l.rungs.reduce((a, r) => a + (r.rows || []).length, 0));
    const wantMore = [].concat.apply([], Object.keys(LA.unattached).map((c) => LA.unattached[c].map((t) => t.key)));
    check('the ladders page (#/v/ladders): every ladder in the file\'s order, the 1855 first, each with its rows on the list, and the traps no ladder holds under their countries',
      idx.hash === '#/v/ladders' && JSON.stringify(idx.ids) === JSON.stringify(LA.ladders.map((l) => l.id)) && JSON.stringify(idx.ns) === JSON.stringify(wantN) && JSON.stringify(idx.more) === JSON.stringify(wantMore), ok({ idx, wantN }));

    /* each ladder */
    const pageBad = [];
    for (const l of LA.ladders) {
      await go(P, { view: 'ladder', arg: l.id });
      const w = await wide(P);
      const d = await P.evaluate(() => ({
        hash: location.hash,
        rungs: [...document.querySelectorAll('#v81-rungs .v81-rung')].map((r) => ({ label: r.getAttribute('data-label'), aside: r.getAttribute('data-aside') === '1', mark: !!r.querySelector('.v81-mark'), line: (r.querySelector('.v81-rline') || {}).textContent, from: (r.querySelector('.v81-from') || {}).textContent, n: r.querySelector('details.v81-rows') ? Number(r.querySelector('details.v81-rows').getAttribute('data-n')) : 0, det: !!r.querySelector('details.v81-rows'), sum: r.querySelector('details.v81-rows summary') ? r.querySelector('details.v81-rows summary').textContent : '', rows: [...r.querySelectorAll('.v81-row')].map((x) => Number(x.getAttribute('data-n'))) })),
        sources: [...document.querySelectorAll('#v81-sources li')].map((x) => x.textContent),
        traps: [...document.querySelectorAll('#v81-traps .v81-trap')].map((x) => x.getAttribute('data-key')),
        drills: [...document.querySelectorAll('#v81-drills [data-v81="deal"]')].map((x) => x.getAttribute('data-deck'))
      }));
      const bad = [];
      if (d.hash !== '#/v/ladder/' + l.id) bad.push('hash ' + d.hash);
      if (JSON.stringify(d.rungs.map((r) => r.label)) !== JSON.stringify(l.rungs.map((r) => r.label)) || JSON.stringify(d.rungs.filter((r) => !r.aside).map((r) => r.label)) !== JSON.stringify(ORDER[l.id])) bad.push('rungs ' + d.rungs.map((r) => r.label).join(' > '));
      d.rungs.forEach((r, n) => {
        const R = l.rungs[n] || {}, rows = (R.rows || []).map((x) => x.i);
        if (!R.label) return;
        if (r.line !== R.line || !r.from || r.aside !== !!R.aside || r.mark !== !!R.aside) bad.push(R.label + ' line, from or aside');
        if (r.n !== rows.length || r.det !== rows.length > 0 || JSON.stringify(r.rows) !== JSON.stringify(rows) || (rows.length && r.sum !== rows.length + ' on our list')) bad.push(R.label + ' rows ' + r.n + ' of ' + rows.length);
      });
      if (JSON.stringify(d.sources) !== JSON.stringify(l.sources.map((s) => s.title + (s.publisher ? ', ' + s.publisher : '')))) bad.push('sources');
      if (JSON.stringify(d.traps) !== JSON.stringify((l.traps || []).map((t) => t.key))) bad.push('traps');
      const wantDrills = [].concat(UNORDERED.indexOf(l.id) < 0 ? ['lad:o:' + l.id] : [], new Set(LA.cards.row.filter((c) => c.ladder === l.id).map((c) => c.rung)).size > 1 && NO_ROWS.indexOf(l.id) < 0 ? ['lad:r:' + l.id] : []);
      if (JSON.stringify(d.drills) !== JSON.stringify(wantDrills)) bad.push('drills ' + d.drills.join(','));
      if (w > 390) bad.push('wide ' + w);
      if (bad.length) pageBad.push(l.id + ': ' + bad.join('; '));
    }
    check('each ladder (#/v/ladder/<id>): its rungs top first, each with its line and where it comes from, "n on our list" opening its rows and no count for a rung without, a rung beside the ladder marked, its traps, drills and sources',
      pageBad.length === 0, ok(pageBad.slice(0, 3)));
    if (shots) {
      for (const [id, sel] of [['1855-medoc', '#v81-rungs'], ['burgundy', '#v81-rungs'], ['german-praedikat', '#v81-rungs']]) {
        await go(P, { view: 'ladder', arg: id });
        await shot(P, 'ladder-' + id, '', 0);
        await P.evaluate(() => { const d = document.querySelector('details.v81-rows'); if (d) d.open = true; });
        await shot(P, 'ladder-' + id + '-rows', 'details.v81-rows', 80);
      }
    }

    /* a past row never counted: one planted on a rung with a past row's line */
    const pastRow = LIST.past.map((p) => p.entries).reduce((a, x) => a.concat(x), []).find((e) => /Burgundy/.test(e[1]) && !(ENT[e[0]] && ENT[e[0]][3] === e[3] && String(ENT[e[0]][4]) === String(e[4])));
    const pastPlant = await P.evaluate((e) => {
      const l = LADDERS.ladders.find((x) => x.id === 'burgundy'), r = l.rungs[3], had = r.rows.length;
      const w = { i: e[0], name: e[3], vintage: String(e[4]), price: e[5], size: e[6], bin: String(e[2]) };
      const c = { id: 'lad-r-00000000ff', ladder: 'burgundy', rung: 3, i: e[0], name: e[3], vintage: String(e[4]), section: e[1] };
      const t0 = document.createElement('div'); t0.innerHTML = v81LadderHtml('burgundy');
      const there = t0.querySelectorAll('.v81-row[data-n="' + e[0] + '"]').length;
      r.rows.push(w); LADDERS.cards.row.push(c);
      const t = document.createElement('div'); t.innerHTML = v81LadderHtml('burgundy');
      const det = t.querySelectorAll('.v81-rung')[3].querySelector('details.v81-rows');
      const out = { had, drawn: det ? Number(det.getAttribute('data-n')) : 0, shown: t.querySelectorAll('.v81-row[data-n="' + e[0] + '"]').length !== there, dealt: v81Cards('lad:r:burgundy').some((x) => x.id === c.id) ? 1 : 0, count: v81Count(l) };
      for (let k = 0; k < 30; k++) if (v81Round('lad:r:burgundy').some((x) => x.id === c.id)) out.dealt++;
      r.rows.pop(); LADDERS.cards.row.pop();
      out.after = v81Count(l);
      return out;
    }, pastRow);
    check('a past row is never counted: a row bearing a past row\'s line is not drawn, not counted and never dealt', pastRow && pastPlant.drawn === pastPlant.had && !pastPlant.shown && pastPlant.dealt === 0 && pastPlant.count === pastPlant.after, ok({ pastPlant, pastRow }));

    /* the rows' doors, on every row, against the gate's own reading */
    const drawn = await P.evaluate(() => { const o = {}; LADDERS.ladders.forEach((l) => l.rungs.forEach((r) => (r.rows || []).forEach((w) => { const t = document.createElement('div'); t.innerHTML = v81DoorsHtml(w); o[l.id + '|' + w.i] = { v: (t.querySelector('[data-door="vertical"]') || { getAttribute: () => '' }).getAttribute('data-id'), w: (t.querySelector('[data-door="wine"]') || { getAttribute: () => '' }).getAttribute('data-id') }; }))); return o; });
    const doorBad = []; let nv = 0, nw = 0;
    LA.ladders.forEach((l) => l.rungs.forEach((r) => (r.rows || []).forEach((w) => {
      const wv = inV[w.i] || '', ww = LIST.cards[w.i] && house.has(LIST.cards[w.i]) ? LIST.cards[w.i] : '', x = drawn[l.id + '|' + w.i] || {};
      if (wv) nv++; if (ww) nw++;
      if ((x.v || '') !== wv || (x.w || '') !== ww) doorBad.push(l.id + ' ' + w.i + ' ' + ok({ x, wv, ww }));
    })));
    const doorGo = await P.evaluate(async () => {
      const all = []; LADDERS.ladders.forEach((l) => l.rungs.forEach((r) => (r.rows || []).forEach((w) => all.push(w))));
      const pick = (sel) => all.find((x) => { const t = document.createElement('div'); t.innerHTML = v81DoorsHtml(x); return !!t.querySelector(sel); });
      const open = async (w, sel) => { const t = document.createElement('div'); t.innerHTML = v81DoorsHtml(w); document.body.appendChild(t); t.querySelector(sel).click(); await new Promise((r) => setTimeout(r, 400)); t.remove(); return S.view; };
      const vw = pick('[data-door="vertical"]'), ww = pick('[data-door="wine"]');
      const vertical = await open(vw, '[data-door="vertical"]'), wine = await open(ww, '[data-door="wine"]');
      const pw = v28House().wines.find((x) => v79Past(x)), rows = v79Rows(), r = rows[String(ww.i)], had = r.card;
      r.card = pw ? pw.id : had;
      const y = document.createElement('div'); y.innerHTML = v81DoorsHtml(ww);
      r.card = had;
      return { vertical, wine, past: pw ? !!y.querySelector('[data-door="wine"]') : null };
    }).catch((e) => ({ err: e.message }));
    check('the rows\' doors: its served card and its vertical where the list has one, none where it has not, each opening its page, never a past wine\'s card',
      doorBad.length === 0 && nv >= 50 && nw >= 10 && /^verticals?$/.test(doorGo.vertical || '') && doorGo.wine === 'cellar' && doorGo.past === false, ok({ doorBad: doorBad.slice(0, 3), nv, nw, doorGo }));

    /* the traps, answered in place: the 1855's right, Burgundy's wrong */
    const trap = async (lid, right) => {
      await go(P, { view: 'ladder', arg: lid });
      if (shots) await shot(P, 'trap-' + lid + '-before', '#v81-traps', 80);
      const out = await P.evaluate(async (a) => {
        const box = document.querySelector('#v81-traps .v81-trap'), key = box.getAttribute('data-key'), n = Number(box.getAttribute('data-q')), t = INTRO_CLASS_TRAPQ[n];
        const quizQ = { cat: 'Classifications', q: t.q, opts: t.opts.slice(), a: t.a, exp: t.exp }, k = qKey(quizQ);
        const before = JSON.stringify(ST.q[k] || { c: 0, w: 0 });
        const shown = { q: box.querySelector('.v81-tq').textContent, opts: [...box.querySelectorAll('[data-v81="trap"]')].map((b) => b.textContent) };
        const pick = a.right ? t.a : (t.a + 1) % t.opts.length;
        box.querySelectorAll('[data-v81="trap"]')[pick].click(); await new Promise((r) => setTimeout(r, 150));
        const nb = document.querySelector('#v81-traps .v81-trap[data-key="' + key + '"]');
        const r = ST.q[k] || { c: 0, w: 0 }, b0 = JSON.parse(before);
        nb.querySelectorAll('[data-v81="trap"]')[t.a].click(); v81TrapAnswer(key, t.a); await new Promise((r2) => setTimeout(r2, 100));
        const r2 = ST.q[k] || { c: 0, w: 0 };
        return { n, key, text: shown.q === t.q && JSON.stringify(shown.opts) === JSON.stringify(t.opts), ok: nb.getAttribute('data-ok'), verdict: !!nb.querySelector('.v81-verdict'), exp: (nb.querySelector('.v81-exp') || {}).textContent === t.exp, rec: (r.c-b0.c) + ':' + (r.w-b0.w), once: r2.c === r.c && r2.w === r.w, miss: MISS.some((m) => missKey(m) === missKey(quizQ)), keyIs: k, house: Object.keys(ST.q).some((x) => /tq-/.test(x)) };
      }, { right });
      if (shots) await shot(P, 'trap-' + lid + (right ? '-right' : '-wrong'), '#v81-traps', 80);
      return out;
    };
    const tr = await trap('1855-medoc', true), tw = await trap('burgundy', false);
    const tGood = (t, right, lid) => t && t.text && t.ok === (right ? '1' : '0') && t.verdict && t.exp && t.rec === (right ? '1:0' : '0:1') && t.once && (right || t.miss) && !t.house && LA.ladders.find((l) => l.id === lid).traps[0].key === t.key && t.key === 'tq-' + sha(TQ[t.n].q);
    check('the traps answered in place: the question and its options INTRO_CLASS_TRAPQ\'s, a right and a wrong answer graded once, under the key the classification quiz writes, a miss kept as the quiz keeps it',
      tGood(tr, true, '1855-medoc') && tGood(tw, false, 'burgundy'), ok({ tr, tw }));

    /* the order drill, right then wrong */
    const order = async (lid, right) => {
      await go(P, { view: 'ladder', arg: lid });
      await P.evaluate((d) => { const b = document.querySelector('[data-deck="' + d + '"]'); if (b) b.click(); }, 'lad:o:' + lid); await P.waitForTimeout(400);
      if (shots && right) await shot(P, 'order-' + lid + '-front', '#v32-face', 80);
      const out = await P.evaluate(async (a) => {
        const run = S._v32run, want = a.want;
        if (!run || run.deckId !== 'lad:o:' + a.lid) return { deck: run && run.deckId };
        const k = qKey({ id: 'lad-o-' + a.lid }), b0 = ST.q[k] || { c: 0, w: 0 };
        const face0 = document.getElementById('v32-face'), first = [...face0.querySelectorAll('[data-v81="pick"]')].map((b) => b.getAttribute('data-val'));
        const plan = a.right ? want.slice() : want.slice(1).concat(want.slice(0, 1));
        const flip = !!document.querySelector('[data-v32="flip"]');
        for (const lab of plan) { const b = [...document.querySelectorAll('#v32-face [data-v81="pick"]')].find((x) => x.getAttribute('data-val') === lab); if (!b) return { missing: lab }; b.click(); await new Promise((r) => setTimeout(r, 60)); }
        const back = document.getElementById('v32-face'), r = ST.q[k] || { c: 0, w: 0 };
        return { first, inOrder: first.join('|') === want.join('|'), all: first.slice().sort().join('|') === want.slice().sort().join('|'), flip, ok: back.getAttribute('data-ok'), mode: back.getAttribute('data-mode'), rec: (r.c-b0.c) + ':' + (r.w-b0.w), next: !!document.getElementById('v81-next'), ans: (back.querySelector('.v81-ans') || {}).textContent, back: v32ParentRoute() };
      }, { lid, right, want: ORDER[lid] });
      if (shots) await shot(P, 'order-' + lid + (right ? '-right' : '-wrong'), '#v32-face', 80);
      await P.evaluate(async () => { const n = document.getElementById('v81-next'); if (n) n.click(); await new Promise((r) => setTimeout(r, 200)); });
      return out;
    };
    const oR = await order('1855-medoc', true), oW = await order('german-praedikat', false);
    const oGood = (o, right, lid) => o && o.all && !o.inOrder && !o.flip && o.mode === 'o' && o.ok === (right ? '1' : '0') && o.rec === (right ? '1:0' : '0:1') && o.next && o.ans === 'The order, top first: ' + ORDER[lid].join(', ') + '.' && o.back && o.back.view === 'ladder' && o.back.arg === lid;
    check('the order drill: the rungs shuffled, never already in order, placed top first, a right and a wrong order graded once under lad-o-, Back to its ladder', oGood(oR, true, '1855-medoc') && oGood(oW, false, 'german-praedikat'), ok({ oR, oW }));

    /* the row drill: a right, a wrong and a right answer */
    const rows = async (lid, picks) => {
      await go(P, { view: 'ladder', arg: lid });
      await P.evaluate((d) => { const b = document.querySelector('[data-deck="' + d + '"]'); if (b) b.click(); }, 'lad:r:' + lid); await P.waitForTimeout(400);
      if (shots) await shot(P, 'rows-' + lid + '-front', '#v32-face', 80);
      return P.evaluate(async (a) => {
        const run = S._v32run, out = { deck: run && run.deckId, total: run ? run.total : 0, cards: [] };
        if (!run || run.deckId !== 'lad:r:' + a.lid) return out;
        const l = LADDERS.ladders.find((x) => x.id === a.lid), labels = a.labels;
        for (let k = 0; k < a.picks.length; k++) {
          const f = document.getElementById('v32-face'), id = f.getAttribute('data-lad'), c = LADDERS.cards.row.find((x) => x.id === id);
          if (!c) { out.cards.push({ id }); break; }
          const right = l.rungs[c.rung].label, key = qKey({ id }), b0 = ST.q[key] || { c: 0, w: 0 };
          const opts = [...f.querySelectorAll('[data-v81="pick"]')].map((b) => b.getAttribute('data-val'));
          const front = (f.querySelector('.v81-name') || {}).textContent || '', sec = (f.querySelector('.v81-sec') || {}).textContent || '';
          const want = a.picks[k], i = opts.findIndex((o) => (o === right) === !!want);
          f.querySelectorAll('[data-v81="pick"]')[i < 0 ? 0 : i].click(); await new Promise((r) => setTimeout(r, 60));
          const back = document.getElementById('v32-face'), r = ST.q[key] || { c: 0, w: 0 };
          out.cards.push({ id, want, right, opts, own: JSON.stringify(opts) === JSON.stringify(labels), rights: opts.filter((o) => o === right).length, front, sec, wantSec: c.section.split(/\s*~\s*/).join(', '), vintage: f.textContent.indexOf(c.vintage) >= 0, ok: back.getAttribute('data-ok'), rec: (r.c-b0.c) + ':' + (r.w-b0.w), line: (back.querySelector('.v81-line') || {}).textContent, c, ans: (back.querySelector('.v81-ans') || {}).textContent, flip: !!document.querySelector('[data-v32="flip"]'), wide: document.documentElement.scrollWidth });
          if (k === a.picks.length-1) break;
          const nx = document.getElementById('v81-next'); if (!nx) break;
          nx.click(); await new Promise((r) => setTimeout(r, 80));
        }
        return out;
      }, { lid, picks, labels: ORDER[lid] });
    };
    const rB = await rows('burgundy', [1, 0, 1]);
    if (shots) await shot(P, 'rows-burgundy-answer', '#v32-face', 80);
    const rC = await rows('champagne-echelle', [0, 1]);
    const rowBad = [];
    [rB, rC].forEach((r) => {
      if (!r.cards.length || r.total < 2) { rowBad.push(r.deck + ' no round'); return; }
      r.cards.forEach((x) => {
        const w = LA.ladders.find((l) => l.id === x.c.ladder).rungs[x.c.rung].rows.find((y) => y.i === x.c.i);
        const core = x.right.replace(/\s*\(.*\)$/, '');
        if (!x.own || x.rights !== 1 || x.flip) rowBad.push(x.id + ' choices ' + ok(x.opts));
        if (has(x.front, core) || !x.front || x.sec !== x.wantSec || !x.vintage) rowBad.push(x.id + ' front ' + x.front + ' / ' + x.sec);
        if (x.ok !== String(x.want) || x.rec !== (x.want ? '1:0' : '0:1') || x.ans !== 'It is ' + x.right + '.') rowBad.push(x.id + ' graded ' + ok({ ok: x.ok, rec: x.rec, want: x.want }));
        if (!w || x.line !== w.name + ' ' + w.vintage + ', ' + w.size + ', ' + money(w.price) + (w.bin ? ' \u00b7 Bin ' + w.bin : '')) rowBad.push(x.id + ' line ' + x.line);
        if (x.wide > 390) rowBad.push(x.id + ' wide ' + x.wide);
      });
    });
    check('the row drill: a row\'s front its name masked of the rung\'s words, its vintage and list page; the choices its ladder\'s rungs, one right; a right and a wrong answer graded once under lad-r-, the answer with the row\'s list line', rowBad.length === 0, ok(rowBad.slice(0, 3)));

    /* one front, one answer: every dealt front, and a planted pair on two rungs never dealt */
    const fronts = await P.evaluate((a) => {
      const out = { clash: [], gives: [], noRows: {}, n: 0, planted: null, one: [] };
      LADDERS.ladders.forEach((l) => {
        const cards = v81Cards('lad:r:' + l.id), by = {};
        if (a.noRows.indexOf(l.id) >= 0) out.noRows[l.id] = cards.length;
        if (cards.length && new Set(cards.map((x) => x.c.rung)).size < 2) out.one.push(l.id);
        cards.forEach((card) => {
          out.n++;
          const run = { total: 1, deck: [0], flip: false }, t = document.createElement('div');
          t.innerHTML = v32CardFace(card, run);
          const front = (t.querySelector('.v81-name') || {}).textContent || '', sec = (t.querySelector('.v81-sec') || {}).textContent || '';
          const k = front.toLowerCase() + '|' + card.c.vintage + '|' + sec;
          if (by[k] !== undefined && by[k] !== card.c.rung) out.clash.push(card.id);
          by[k] = card.c.rung;
          const core = l.rungs[card.c.rung].label.replace(/\s*\(.*\)$/, '');
          const f = ' ' + front.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ') + ' ', c0 = ' ' + core.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
          if (f.indexOf(c0) >= 0) out.gives.push(card.id + ' ' + front);
        });
      });
      const real = LADDERS.cards.row.find((c) => c.ladder === 'burgundy' && v81Cards('lad:r:burgundy').some((x) => x.id === c.id));
      const p1 = Object.assign({}, real, { id: 'lad-r-ffffffff01', rung: real.rung }), p2 = Object.assign({}, real, { id: 'lad-r-ffffffff02', rung: (real.rung + 1) % 4 });
      LADDERS.ladders.find((l) => l.id === 'burgundy').rungs[p2.rung].rows.push(LADDERS.ladders.find((l) => l.id === 'burgundy').rungs[real.rung].rows.find((w) => w.i === real.i));
      LADDERS.cards.row.push(p1, p2);
      const dealt = v81Cards('lad:r:burgundy').filter((x) => /^lad-r-ffffffff0/.test(x.id) || x.id === real.id).map((x) => x.id);
      LADDERS.cards.row.splice(LADDERS.cards.row.length-2, 2); LADDERS.ladders.find((l) => l.id === 'burgundy').rungs[p2.rung].rows.pop();
      out.planted = { dealt, back: v81Cards('lad:r:burgundy').some((x) => x.id === real.id) };
      out.held = a.noRows.filter((id) => !(typeof V81_NO_ROWS === 'object' && V81_NO_ROWS[id]));
      return out;
    }, { noRows: NO_ROWS }).catch((e) => ({ err: e.message }));
    check('one front, one answer: no dealt row shares its front with a row of another rung, no front names its own rung, a planted pair on two rungs never dealt, and no row drill where the rungs are not exclusive',
      fronts && !fronts.err && fronts.n > 1000 && fronts.clash.length === 0 && fronts.gives.length === 0 && fronts.planted && fronts.planted.dealt.length === 0 && fronts.planted.back && fronts.held.length === 0 && NO_ROWS.every((id) => fronts.noRows[id] === 0), ok(fronts && { clash: fronts.clash.slice(0, 3), gives: fronts.gives.slice(0, 3), n: fronts.n, planted: fronts.planted, noRows: fronts.noRows, err: fronts.err }));

    check('a row drill is dealt only where its cards stand on two rungs or more (none with one answer for every card: the US AVA, the VDP, Vin de France, the DAC)',
      fronts && !fronts.err && fronts.one.length === 0 && ['us', 'vdp', 'france-origin', 'austria-dac'].every((id) => fronts.noRows[id] === undefined || fronts.noRows[id] === 0), ok(fronts && { one: fronts.one }));

    /* no grade counted toward a Court bar, a level or the sitting card */
    const t1 = await tally(P);
    await P.evaluate(() => {
      v70TheoryIds().slice(0, 6).forEach((id) => { ST.q[id] = { c: 2, w: 0, s: 2 }; });
      v70Push('glasses', { d: '2026-12-20', ok: 1, all: 1, colour: 'red' }); v70Push('service', { d: '2026-12-20', h: [1, 1, 0, 1] }); v70Push('mocks', { d: '2026-12-20', n: 10, c: 7 });
      stSave();
    });
    const t2 = await tally(P);
    const seeded = await rows('italy', [1, 0]);
    await order('spain-ageing', true);
    const t3 = await tally(P);
    const fresh = JSON.parse(t0), after = JSON.parse(t1);
    const trapsMoved = JSON.stringify(fresh.lv) !== JSON.stringify(after.lv);
    check('a ladder drill counts toward no Court bar, no level and no sitting card: on a fresh device and one with study records the bars, the levels\' tallies and the sitting record are unchanged by a drill, no lad- key owned or in review',
      JSON.stringify(fresh.bars) === JSON.stringify(after.bars) && JSON.stringify(fresh.sit) === JSON.stringify(after.sit) && t2 === t3 && fresh.srs.length === 0 && after.srs.length === 0 && after.owned.length === 0 && JSON.parse(t3).owned.length === 0 && seeded.cards.length === 2 && JSON.parse(t2).bars[0].m >= 6 && trapsMoved,
      ok({ fresh: t0.slice(0, 200), after: t1.slice(0, 200), seeded: t2 === t3, t3: t3.slice(0, 300) }));
    check('no sideways scroll at 390 on the doors, the pages, the traps and the drills', wideMax.length > 20 && wideMax.every((x) => x <= 390), ok(wideMax.filter((x) => x > 390)));
    after0 = await level(P);
    await A.context.close();
    check('over the walk the stored level never moved', before0 && after0 && before0.stored === 'intro' && after0.lv === before0.lv && after0.stored === before0.stored, ok({ before0, after0 }));
  } finally {
    await browser.close();
  }
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const L = 'js/codex81.js', DT = 'js/data-ladders.js', BT = '.scripts/ladders/build-ladders.cjs', G = '.scripts/check-codex81.js';
const MUTATIONS = [
  ['a row drill with one answer dealt', 'js/codex81.js', "  if (Object.keys(on).length < 2) return [];", "  if (false) return [];", 'a row drill is dealt only where its cards stand on two rungs', ['page']],
  ['the tags left out of index.html', 'index.html', '<script src="js/codex81.js?v=1"></script>\n', '', 'index.html loads js/data-ladders.js', ['static']],
  ['the layer not listed in sw.js', 'sw.js', "  './js/codex81.js',\n", '', 'sw.js lists ./js/data-ladders.js', ['static']],
  ['the data not listed in sw.js', 'sw.js', "  './js/data-ladders.js',\n", '', 'sw.js lists ./js/data-ladders.js', ['static']],
  ['the CACHE not moved', 'sw.js', "const CACHE = 'codex-v150';", "const CACHE = 'codex-v147';", 'sw.js CACHE moved', ['static']],
  ['a dash in the words', L, "  next: 'Next',", "  next: 'Next " + String.fromCharCode(0x2014) + " on',", 'codex81.js, its gate and its build', ['static']],
  ['a dash in the gate', G, 'No dash of any spelling in this file.', 'No dash ' + String.fromCharCode(0x2013) + ' of any spelling in this file.', 'codex81.js, its gate and its build', ['static']],
  ['a dash in the build', BT, '/* build-ladders: the classification ladders', '/* build-ladders ' + String.fromCharCode(45, 45) + ' the classification ladders', 'codex81.js, its gate and its build', ['static']],
  ['a let in the layer', L, "var V81_ROUND = 10;", "let V81_ROUND = 10;", 'codex81.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof v32DeckDef === 'function') {\n  var _v81DeckDef", "if (true) {\n  var _v81DeckDef", 'codex81.js edits no earlier layer', ['static']],
  ['a ranking word in the words', L, "  pageH: 'The ladders',", "  pageH: 'The classic ladders',", 'every word codex81 shows', ['static']],
  ['a score in the words', L, "  right: 'Right',", "  right: 'Right, ten points',", 'every word codex81 shows', ['static']],
  ['a wrapper added without the map', L, "if (typeof v32DeckDef === 'function') {\n  var _v81DeckDef", "if (typeof v29Close === 'function') {\n  var _v81Close = v29Close;\n  v29Close = function () { return _v81Close.apply(this, arguments); };\n}\nif (typeof v32DeckDef === 'function') {\n  var _v81DeckDef", 'the wrap map', ['static']],
  ['the edition left undocumented', 'CLAUDE.md', '## The ladders (codex81', '## Ladders (codex81', 'the edition is documented', ['static']],
  ['the ladder file stale against its build', DT, '"price":995,"size":"375ml","bin":"31111"},{"i":200', '"price":996,"size":"375ml","bin":"31111"},{"i":200', 'the ladder file is the build\'s own', ['data']],
  ['the build changed and not run', BT, "const NO_ORDER = new Set(['port-tawny']);", "const NO_ORDER = new Set(['port-tawny', 'chile']);", 'the ladder file is the build\'s own', ['data']],
  ['a rung out of order in the order card', DT, '"rungs":["Premier Cru (first growth)","Deuxi\u00e8me Cru (second growth)"', '"rungs":["Deuxi\u00e8me Cru (second growth)","Premier Cru (first growth)"', 'every rung in its order', ['data']],
  ['the rung beside the ladder ordered', DT, '"aside":true', '"asideNot":true', 'every rung in its order', ['data']],
  ['the rungs drawn out of order', L, "  v81List(l.rungs).forEach(function (r, n) {\n    var rows = v81RungRows(r);", "  v81List(l.rungs).slice().reverse().forEach(function (r, n) {\n    var rows = v81RungRows(r);", 'each ladder (#/v/ladder/<id>)', ['page']],
  ['a past row counted in the file', DT, '"rows":[{"i":76,', '"rows":[{"i":707,"name":"Sylvaine & Alain Normand","vintage":"2022","price":60,"size":"750ml","bin":"22221"},{"i":76,', 'no past row counted', ['data']],
  ['a past row counted by the layer', L, "  var rows = v81Rows();\n  if (!rows) return true;", "  var rows = null;\n  if (!rows) return true;", 'a past row is never counted', ['page']],
  ['a row card on a rung its name does not settle', DT, '"ladder":"1855-medoc","rung":0,"i":76,', '"ladder":"1855-medoc","rung":1,"i":76,', 'every row on a rung its name settles', ['data']],
  ['a card id re-minted', DT, '"id":"lad-r-694d660b1c"', '"id":"lad-r-694d660b1d"', 'every card id its own', ['data']],
  ['a trap re-ided', DT, '{"q":4,"key":"tq-8cdcbbc0a5"}', '{"q":4,"key":"tq-8cdcbbc0a6"}', 'every trap kept', ['data']],
  ['a trap lost', DT, '{"q":2,"key":"tq-bc9ec508f3"},', '', 'every trap kept', ['data']],
  ['a trap edited', 'js/data-intro.js', 'since 1855 was the 1973 promotion of:', 'since 1855 was the 1973 elevation of:', 'every trap kept', ['data']],
  ['a trap shown cut short', L, "'<p class=\"v81-tq\" id=\"v81-tq-' + v81Esc(entry.key) + '\">' + v81Esc(t.q) + '</p>", "'<p class=\"v81-tq\" id=\"v81-tq-' + v81Esc(entry.key) + '\">' + v81Esc(t.q.slice(0, 30)) + '</p>", 'the traps answered in place', ['page']],
  ['a trap graded under a new key', L, "  var q = { cat: 'Classifications', q: t.q,", "  var q = { id: 'tq-' + n, cat: 'Classifications', q: t.q,", 'the traps answered in place', ['page']],
  ['a trap graded twice', L, "  if (!entry || !t || v81Own(V81_TRAP, key) || k < 0", "  if (!entry || !t || k < 0", 'the traps answered in place', ['page']],
  ['a door left off the Atlas', L, "  if (S.view === 'worldmap' && !S.wmap) { try { v81AtlasDoor(root); } catch (e) { } }", '', 'the doors', ['page']],
  ['a door left off the syllabus', L, "  if (S.view === 'cms') { try { v81CmsDoor(root); } catch (e) { } }", '', 'the doors', ['page']],
  ['a door left off the classification pages', L, "  if (S.view === 'compendium') { try { v81ClassDoor(root); } catch (e) { } }", '', 'the doors', ['page']],
  ['Find deaf to the word ladder', L, "  var word = /\\bladders?\\b/.test(f) || ", "  var word = ", 'the doors', ['page']],
  ['Back leaving a country page for the index', L, "&& V81_FROM.cidx !== null && S.cmp) S.cmp.idx = V81_FROM.cidx;", "&& false) S.cmp.idx = V81_FROM.cidx;", 'the doors', ['page']],
  ['Back from a ladder always to the ladders page', L, "      if (S.view === V81_ONE) return V81_FROM.one ?", "      if (S.view === V81_ONE) return false ?", 'the doors', ['page']],
  ['the ladders page out of the file\'s order', L, "v81Ladders().map(function (l) { return v81LadderRow(l); }).join('')", "v81Ladders().slice().reverse().map(function (l) { return v81LadderRow(l); }).join('')", 'the ladders page', ['page']],
  ['a count for a rung with none', L, "    if (rows.length) html += '<details class=\"v81-rows\"", "    if (true) html += '<details class=\"v81-rows\"", 'each ladder (#/v/ladder/<id>)', ['page']],
  ['the sources left off', L, "  if (v81List(l.sources).length) html +=", "  if (false) html +=", 'each ladder (#/v/ladder/<id>)', ['page']],
  ['the vertical door left off', L, "  if (v && typeof v79W === 'function') html +=", "  if (false) html +=", 'the rows\' doors', ['page']],
  ['a past wine given a door', L, "  try { if (wine && typeof v79Past === 'function' && v79Past(wine)) wine = null; } catch (e) { wine = null; }\n", '', 'the rows\' doors', ['page']],
  ['the order dealt already in order', L, "  var opts = right.slice();\n  for (var k = 0;", "  return right.slice();\n  var opts = right.slice();\n  for (var k = 0;", 'the order drill', ['page']],
  ['a wrong order marked right', L, "    st.ok = st.picks.map(function (i) { return st.opts[i]; }).join('|') === right.join('|');", "    st.ok = true;", 'the order drill', ['page']],
  ['the name shown whole', L, "v81Esc(v81Masked(c))", "v81Esc(c.name)", 'the row drill', ['page']],
  ['a choice from outside the ladder', L, "  if (card.mode === 'r') return v81Labels(card.l);", "  if (card.mode === 'r') return ['Kabinett'].concat(v81Labels(card.l));", 'the row drill', ['page']],
  ['a wrong row marked right', L, "  if (card.mode === 'r') st.ok = right.indexOf(st.opts[k]) >= 0;", "  if (card.mode === 'r') st.ok = true;", 'the row drill', ['page']],
  ['the answer recorded twice', L, "    if (typeof v27RecordHouse === 'function') return v27RecordHouse(card.id, 'Ladders',", "    if (typeof v27RecordHouse === 'function') v27RecordHouse(card.id, 'Ladders', card.l.name, !!ok);\n    if (typeof v27RecordHouse === 'function') return v27RecordHouse(card.id, 'Ladders',", 'the row drill', ['page']],
  ['cards sharing a front with another rung dealt', L, "    if (Object.keys(rungs).length > 1) g.forEach(function (c) { ids[c.id] = 1; });", "    if (false) g.forEach(function (c) { ids[c.id] = 1; });", 'one front, one answer', ['page']],
  ['a row drill where the rungs are not exclusive', L, "var V81_NO_ROWS = { 'port-tawny': 1, austria: 1 };", "var V81_NO_ROWS = { 'port-tawny': 1 };", 'one front, one answer', ['page']],
  ['a drill grade counted toward a Court bar', L, "function v81Record(card, ok) {\n", "function v81Record(card, ok) {\n  if (typeof v70Push === 'function') v70Push('glasses', { d: '2026-12-26', ok: ok ? 1 : 0, all: 1, colour: 'red' });\n", 'a ladder drill counts toward no Court bar', ['page']],
  ['the house drill rule not widened', L, "  v27IsHouseKey = function (k) { return v81IsHouseId(k) || _v81IsHouseKey.apply(this, arguments); };", "  v27IsHouseKey = function (k) { return _v81IsHouseKey.apply(this, arguments); };", 'a ladder drill counts toward no Court bar', ['page']],
  ['a wide choice', L, "text-align:left;cursor:pointer;max-width:100%}", "text-align:left;cursor:pointer;min-width:520px}", 'no sideways scroll at 390', ['page']],
  ['the stored level moved', L, "  var cards = v81Round(deckId);", "  if (typeof applyLevel === 'function') applyLevel('certified', true);\n  var cards = v81Round(deckId);", 'over the walk the stored level never moved', ['page']],
  ['a page error', L, "function v81Click(ev) {", "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v81Click(ev) {", 'no page error on the walk', ['page']]
];

D.mutate('check-codex81', run, MUTATIONS, root, 'CODEX81_MUTATION').catch((e) => { console.error(e); process.exit(1); });
