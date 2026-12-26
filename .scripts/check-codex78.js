/* check-codex78: the gate of codex78, The vintage table.

   node .scripts/check-codex78.js [Codex root]
   OOT_SHARED names the shared folder (default C:/Users/zpull/WorldTable/static/shared), whose pack and list the checks
   read; WORLDTABLE_SRC names the WorldTable checkout whose word and people lists the build's lint reads.
   PLAYWRIGHT_MODULE, or the playwright the machine resolves, drives a headless chromium with service workers blocked
   at 390 by 844, the tree served from disk (.scripts/lib/device.cjs). CODEX_SHOTS, when set, names a folder for the
   walk's screenshots.

   One check per rule of the layer, each named, and one mutation or more per check caught by name: the layer wired
   after codex76 and the worker moved; the voice of its words and nothing said of the bottle; the data file the build's
   own and the build's lint, rule by rule (two sources, no score, no ranking word, no dash, no living person, houses on
   every declared year, every Burgundy note marked); the page and its doors; the notes on the list by the gate's own
   reading (the year exact, the place exact, every match drawn, a Port declaration only for a house that declared);
   the cards; never a past wine; the stored level never moved; no page error. No dash of any spelling in this file. */
'use strict';
const fs = require('node:fs'), path = require('node:path');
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
const KV = (x, k) => (x && x[k] && typeof x[k] === 'object' && !Array.isArray(x[k]) && 'value' in x[k]) ? x[k].value : (x ? x[k] : null);
const fold = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[\u2018\u2019'`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const load = (text, name) => { const box = {}; new Function('box', text.replace(new RegExp('^var ' + name + ' ?=', 'm'), 'box.' + name + ' =') + '\n;return box;')(box); return box[name]; };
/* What no line may say: that the bottle is this or that, ready or good. */
const BOTTLE = /\bthis (?:wine|bottle) (?:is|was|will|has|tastes|drinks|shows)\b|\b(?:it|this|the bottle) is ready\b|\bready (?:now|to drink)\b|\bdrinking (?:well|now)\b|\bat its peak\b|\bdrink now\b/i;

/* The gate's own reading of a list row: the cell it matches, or null. */
const NOT_COTE = /\b(?:bourgogne|chablis|chalonnaise?|maconnais|macon|mercurey|rully|givry|montagny|bouzeron|pouilly|fuisse|saint veran|beaujolais|fleurie|morgon|moulin a vent|brouilly|chenas|julienas|regnie|chiroubles|california|oregon)\b/;
const PORT_NOT = /\b(?:colheita|late bottled|lbv|garrafeira|tawny|quinta|crusted|ruby|white|reserve|vargellas|vesuvio|bomfim|roeda|seixo|guimaraens)\b/;
const CHAMP = /\b(?:champagne|cote des blancs|montagne de reims|vallee de la marne|cote des bar|aube)\b/;
const reading = (V) => {
  const port = {}, champ = {}, burg = {};
  V.port.years.forEach((y) => y.houses.forEach((h) => { port[fold(h)] = h; (V.alias[h] || []).forEach((a) => { port[fold(a)] = h; }); }));
  V.champagne.forEach((c) => { champ[fold(c.house)] = c; });
  V.burgundy.forEach((b) => { burg[String(b.year)] = b; });
  const portCell = (year, prod) => { const y = V.port.years.find((x) => String(x.year) === year), h = port[fold(prod)]; return y && h && y.houses.includes(h) ? { kind: 'port', id: y.id, year, line: y.houses.length === 1 ? 'A declared year (1 house)' : 'A declared year (' + y.houses.length + ' houses)' } : null; };
  const champCell = (year, prod) => { const c = champ[fold(prod)]; return c && c.years.some((y) => String(y.year) === year) ? { kind: 'champagne', id: c.id, year, line: c.house + ' made a vintage in ' + year } : null; };
  const burgCell = (year, colour) => { const b = burg[year], s = b && b[colour]; return s ? { kind: 'burgundy', id: s.id, year, line: 'The season, as judged in 2026, not this bottle: ' + s.style } : null; };
  const row = (e) => {
    const year = /^\d{4}$/.test(String(e[4])) ? String(e[4]) : '';
    if (!year) return null;
    const p = LIST.producers[e[7]] || {}, region = fold(p.region), place = String(e[1]);
    const m = /^France ~ Burgundy ~ (Red|White) ~ (.+)$/.exec(place);
    if (m) return NOT_COTE.test(fold(m[2])) || !region || NOT_COTE.test(region) ? null : burgCell(year, m[1].toLowerCase());
    if (/^Fortified Wines\b/.test(place) && fold(p.country) === 'portugal') return PORT_NOT.test(fold(e[3])) ? null : portCell(year, p.name);
    if ((/^Champagne\b/.test(place) || /^(?:Half-bottles|Large Formats) ~ Champagne\b/.test(place)) && CHAMP.test(region)) return champCell(year, p.name);
    return null;
  };
  const wine = (w) => {
    if (isPast(w)) return null;
    const year = /^\d{4}$/.test(String(KV(w, 'vintage'))) ? String(KV(w, 'vintage')) : '';
    if (!year) return null;
    const region = fold(KV(w, 'region')), name = fold(w.name), g = (KV(w, 'grapes') || []).map(fold);
    if (/\bburgundy\b/.test(region) && /\bcote de (?:beaune|nuits)\b/.test(region) && !NOT_COTE.test(region)) { const c = g.length === 1 && g[0] === 'pinot noir' ? 'red' : g.length === 1 && g[0] === 'chardonnay' ? 'white' : ''; return c ? burgCell(year, c) : null; }
    if (/\bdouro\b/.test(region) && /\bvintage port\b/.test(name) && !PORT_NOT.test(name)) return portCell(year, KV(w, 'producer'));
    if (/\bchampagne\b/.test(region)) return champCell(year, KV(w, 'producer'));
    return null;
  };
  return { row, wine, port };
};
/* The year a drawn note speaks of: its cell's own year, or the year its line names. */
const noteYear = (id, line) => { const m = /(\d{4})$/.exec(id || ''); if (m) return m[1]; const l = /(\d{4})\s*$/.exec(line || ''); return l ? l[1] : ''; };

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const want = (p) => !parts || parts.indexOf(p) >= 0;
  const V = load(read('js/data-vintages.js'), 'VINTAGES');

  if (want('static')) {
    const index = read('index.html'), sw = read('sw.js'), src = read('js/codex78.js'), doc = read('CLAUDE.md') || '';
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    check('index.html loads js/data-vintages.js and js/codex78.js straight after codex76.js and before boot.js, once each with ?v=1',
      index.split('js/data-vintages.js?v=1"').length === 2 && index.split('js/codex78.js?v=1"').length === 2 && at('data-vintages.js') === at('codex76.js') + 1 && at('codex78.js') === at('data-vintages.js') + 1 && at('boot.js') > at('codex78.js'), ok(scripts.slice(-5)));
    const asset = (f) => sw.indexOf("'./js/" + f + "'");
    check('sw.js lists ./js/data-vintages.js and ./js/codex78.js after ./js/codex76.js and before ./js/boot.js, once each',
      sw.split("'./js/data-vintages.js'").length === 2 && sw.split("'./js/codex78.js'").length === 2 && asset('data-vintages.js') > asset('codex76.js') && asset('codex78.js') > asset('data-vintages.js') && asset('boot.js') > asset('codex78.js'));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    check('sw.js CACHE moved with the layer: codex-v145 or later', cache >= 145, 'codex-v' + cache);
    const mine = ['js/codex78.js', '.scripts/check-codex78.js', '.scripts/vintages/build-vintages.cjs'];
    const dashes = mine.map((f) => [f, D.voiceProblems(read(f) || '')]).filter((x) => x[1].length);
    check('codex78.js, its gate and its build: no dash of any spelling', dashes.length === 0, ok(dashes));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''").replace(/\/(?:[^/\\\n]|\\.)+\/[gimsuy]*/g, '//');
    check('codex78.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var _v78\w+ = (\w+);/.exec(l) || /^\s*(v76\w+) = function/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      if (!new RegExp("^\\s*if \\(typeof " + m[1] + " === 'function'\\) \\{\\s*$").test(lines[i-1] || '') && !new RegExp("^\\s*if \\(typeof " + m[1] + " === 'function'\\) \\{\\s*$").test(lines[i-2] || '')) unguarded.push(m[1]);
    });
    check('codex78.js edits no earlier layer: every wrapper and the hook (' + wraps.length + ') typeof guarded, the guard just above', wraps.length >= 4 && wraps.indexOf('v76VintageNote') >= 0 && unguarded.length === 0, ok({ wraps, unguarded }));
    const w = (function () { const m = /var V78_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wp = w.split('\n').map(D.voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex78 shows is V78_WORDS\'s, with no ranking word, no score and no price',
      w.length > 0 && wp.length === 0 && !BV.RANK.test(w) && !BV.SCORE.test(w) && !/\$\d/.test(w), wp.join('; ') + ' ' + ((w.match(BV.RANK) || w.match(BV.SCORE) || [])[0] || ''));
    const said = [w].concat(V.burgundy.map((b) => [b.weather, b.red && b.red.style, b.white && b.white.style].join(' ')), V.port.years.map((y) => y.note), V.port.quintas.map((q) => q.note));
    const bot = said.filter((s) => BOTTLE.test(s || '')).map((s) => String(s).match(BOTTLE)[0]);
    check('nothing claims the bottle: no word or note says this wine is, or ready, or drinking well; the Burgundy line names the season, not this bottle',
      bot.length === 0 && /The season, as judged in 2026, not this bottle: \{style\}/.test(w), ok(bot));
    const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
    check('the edition is documented: CLAUDE.md has the codex78 section and its gate', /## The vintage table \(codex78/.test(doc) && /check-codex78/.test(doc));
  }

  if (want('data')) {
    let out = null, err = '';
    try { out = await BV.build(over); } catch (e) { err = e.message; }
    check('data-vintages.js is the build\'s own: build-vintages, run on the research, writes the served bytes', out && out.text === read('js/data-vintages.js'), err || 'stale');
    const rule = (r) => (out ? out.faults.filter((f) => f[0] === r) : [['', '', 'no build']]);
    check('the lint: every cell on two sources or more of two publishers, every house and cuvée on two of its own', out && !rule('sources').length, ok(rule('sources')));
    check('the lint: no score or points in a note', out && !rule('score').length, ok(rule('score')));
    check('the lint: no ranking word in a note', out && !rule('rank').length, ok(rule('rank')));
    check('the lint: no dash in a note or a source', out && !rule('dash').length, ok(rule('dash')));
    check('the lint: no living person in a note, read against WorldTable\'s people list', out && out.linted && !rule('living').length, ok(rule('living')) + (out && !out.linted ? ' not linted' : ''));
    check('the lint: every declared year names its houses', out && !rule('houses').length, ok(rule('houses')));
    check('the lint: every Burgundy note marked as judged in 2026, the season and not the bottle', out && !rule('judged').length, ok(rule('judged')));
  }

  if (parts && parts.every((p) => p === 'static' || p === 'data')) return results;
  if (!chromium) chromium = D.loadPlaywright().chromium;
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const G = reading(V);
  const go = async (page, route) => { await page.evaluate((r) => v32Go(r, 'push'), route); await page.waitForTimeout(400); };
  const shot = async (page, name, sel, lift) => {
    if (!shots) return;
    fs.mkdirSync(shots, { recursive: true });
    if (sel) await page.evaluate((s) => { const e = document.querySelector(s[0]); if (e) { e.scrollIntoView({ block: 'start' }); window.scrollBy(0, -s[1]); } }, [sel, lift || 60]);
    await page.screenshot({ path: path.join(shots, name + '.png'), fullPage: false });
  };
  const level = (page) => page.evaluate(() => ({ lv: activeLevel, stored: localStorage.getItem('codexLevel') }));
  let before0 = null, after0 = null;
  try {
    const A = await D.device(browser, { root, shared, over, errors });
    const P = A.page;
    before0 = await level(P);
    /* the page */
    await go(P, { view: 'vintages' });
    const pg = await P.evaluate(() => {
      const page = document.getElementById('v78-page'), secs = page ? [...page.querySelectorAll('details.v78-sec')] : [];
      const rows = (id, sel) => { const s = document.getElementById(id); return s ? [...s.querySelectorAll(sel)] : []; };
      const port = rows('v78-port', ':scope > ul.v78-rows > li.v78-row'), champ = rows('v78-champ', 'li.v78-row'), burg = rows('v78-burg', 'li.v78-row');
      return {
        view: S.view, secs: secs.length, open: secs.filter((d) => d.open).length, ids: secs.map((d) => d.id),
        port: port.map((li) => ({ id: li.getAttribute('data-cell'), houses: (li.querySelector('.v78-houses') || {}).textContent || '', src: li.querySelectorAll('.v78-src a').length })),
        champ: champ.map((li) => ({ id: li.getAttribute('data-cell'), text: li.textContent, src: li.querySelectorAll('.v78-src a').length })),
        burg: burg.map((li) => ({ year: li.getAttribute('data-year'), sides: li.querySelectorAll('.v78-side').length, judged: /as judged in 2026/i.test(li.textContent) && /not the bottle/.test(li.textContent), src: [...li.querySelectorAll('.v78-side')].map((s) => s.querySelectorAll('.v78-src a').length) })),
        wide: document.documentElement.scrollWidth
      };
    });
    const portBad = V.port.years.filter((y) => { const r = pg.port.find((x) => x.id === y.id); return !r || r.houses !== y.houses.join(', ') || r.src < 2; }).map((y) => y.id);
    const champBad = V.champagne.filter((c) => { const r = pg.champ.find((x) => x.id === c.id); return !r || c.years.some((y) => r.text.indexOf(String(y.year)) < 0 || y.cuvees.some((v) => r.text.indexOf(v) < 0)) || r.src < 2; }).map((c) => c.id);
    const burgBad = V.burgundy.filter((b) => { const r = pg.burg.find((x) => x.year === String(b.year)); return !r || r.sides !== 2 || !r.judged || r.src.some((n) => n < 2); }).map((b) => b.year);
    check('the Vintages page: three folded sections; Port each declared year with its houses, Champagne each house with its years and cuvées, Burgundy each year red and white as judged in 2026, every row its sources named; no sideways scroll at 390',
      pg.view === 'vintages' && pg.secs === 3 && pg.open === 0 && pg.port.length === V.port.years.length && V.port.years.length >= 15 && pg.champ.length === V.champagne.length && V.champagne.length >= 20 && pg.burg.length === V.burgundy.length && V.burgundy.length >= 15 && !portBad.length && !champBad.length && !burgBad.length && pg.wide <= 390,
      ok({ pg: { secs: pg.secs, open: pg.open, port: pg.port.length, champ: pg.champ.length, burg: pg.burg.length, wide: pg.wide }, portBad, champBad, burgBad }));
    if (shots) {
      await P.evaluate(() => { const d = document.getElementById('v78-burg'); if (d) d.open = true; });
      await shot(P, 'vintages-page', '#v78-page', 10);
      await shot(P, 'vintages-burgundy', '#v78-burg', 10);
      await P.evaluate(() => { const d = document.getElementById('v78-burg'); if (d) d.open = false; const p = document.getElementById('v78-port'); if (p) p.open = true; });
      await shot(P, 'vintages-port', '#v78-port', 10);
    }
    /* the doors */
    await go(P, { view: 'worldmap' });
    await P.waitForTimeout(300);
    const atlas = await P.evaluate(async () => { const b = document.querySelector('#v78-atlas-door [data-v78="vintages"]'); if (!b) return null; b.click(); await new Promise((r) => setTimeout(r, 400)); return S.view; });
    const find = await P.evaluate(async () => { const t = document.createElement('div'); t.innerHTML = v32SearchResults('vintage') || ''; const y = document.createElement('div'); y.innerHTML = v32SearchResults('2015') || ''; return { word: !!t.querySelector('[data-v78="vintages"]'), year: !!y.querySelector('[data-v78="vintages"]') }; });
    check('the doors: the Atlas root and Find (the word and a year the table holds) open the Vintages page', atlas === 'vintages' && find.word && find.year, ok({ atlas, find }));
    /* the notes on the list, every row, against the gate's own reading */
    await go(P, { view: 'fulllist' });
    await P.waitForFunction(() => typeof V29_LIST !== 'undefined' && V29_LIST.status === 'ready', null, { timeout: 30000 }).catch(() => 0);
    const drawn = await P.evaluate(() => {
      const out = {};
      V29_LIST.rows.forEach((r) => {
        const box = document.createElement('div'); box.innerHTML = v29DetailHtml(r);
        const n = box.querySelectorAll('.v78-note');
        if (!n.length && !v76VintageNote(r)) return;
        out[r.n] = { count: n.length, id: n[0] ? n[0].getAttribute('data-vintage-cell') : '', kind: n[0] ? n[0].getAttribute('data-vintage-kind') : '', line: n[0] ? ((n[0].querySelector('.v78-line') || {}).textContent || '').replace(/^The year\s*/, '') : '', hook: v76VintageNote(r), weather: !!(n[0] && n[0].querySelector('details.v78-weather:not([open])')), text: n[0] ? n[0].textContent : '' };
      });
      return out;
    });
    const wantR = {}; LIST.entries.forEach((e) => { const c = G.row(e); if (c) wantR[e[0]] = { c, e }; });
    const ent = {}; LIST.entries.forEach((e) => { ent[e[0]] = e; });
    const wrongYear = [], wrongPlace = [], missing = [], wordBad = [];
    /* codex79's seasons (kind season) are read by check-codex79 against its own reading; this gate keeps its three groups */
    Object.keys(drawn).forEach((n) => { if (drawn[n].kind === 'season') delete drawn[n]; });
    Object.keys(drawn).forEach((n) => {
      const d = drawn[n], e = ent[n];
      if (noteYear(d.id, d.line) !== String(e[4])) { wrongYear.push(n + ' ' + e[4] + ' ' + d.id); return; }
      if (!wantR[n] || wantR[n].c.kind !== d.kind) wrongPlace.push(n + ' ' + e[1] + ' ' + d.id);
      if (BOTTLE.test(d.text) || BV.RANK.test(d.text) || BV.SCORE.test(d.text)) wordBad.push(n + ' ' + d.text.slice(0, 80));
    });
    Object.keys(wantR).forEach((n) => {
      const d = drawn[n], c = wantR[n].c;
      if (!d || d.count !== 1 || d.id !== c.id || d.line !== c.line || d.hook !== c.line || (c.kind === 'burgundy' && !d.weather)) missing.push(n + ' ' + c.id + ' got ' + (d ? d.id + ' ' + d.line.slice(0, 40) : 'none'));
    });
    const kinds = {}; Object.keys(wantR).forEach((n) => { kinds[wantR[n].c.kind] = (kinds[wantR[n].c.kind] || 0) + 1; });
    check('no note for a wrong year: every note a list row draws speaks of the row\'s own year', Object.keys(drawn).length > 0 && wrongYear.length === 0, ok(wrongYear.slice(0, 4)));
    check('no note for a wrong place: every note a list row draws is on a row the gate places in that group (the Côte d\'Or, Vintage Port, Champagne)', wrongPlace.length === 0, ok(wrongPlace.slice(0, 4)));
    check('every list row whose place and year match a cell draws its one line, the hook saying the same, the Burgundy weather folded beneath; nothing said of the bottle',
      missing.length === 0 && wordBad.length === 0 && (kinds.burgundy || 0) >= 500 && (kinds.port || 0) >= 5 && (kinds.champagne || 0) >= 20, ok({ kinds, missing: missing.slice(0, 4), wordBad: wordBad.slice(0, 3) }));
    /* Port: a declaration only for a house that declared that year, every house against every year */
    const pr = await P.evaluate(() => {
      const bad = [], houses = {};
      VINTAGES.port.years.forEach((y) => y.houses.forEach((h) => { houses[h] = 1; }));
      VINTAGES.port.years.forEach((y) => Object.keys(houses).forEach((h) => { const c = v78PortCell(String(y.year), h), inIt = y.houses.indexOf(h) >= 0; if (!!c !== inIt) bad.push(y.year + ' ' + h + (c ? ' called declared' : ' left out')); }));
      return { bad, n: Object.keys(houses).length };
    });
    check('Port: a year is called declared only for a house that declared it, every house against every year', pr.n >= 10 && pr.bad.length === 0, ok(pr.bad.slice(0, 4)));
    /* the cards */
    const wantW = {}; PACK.wines.forEach((w) => { const c = G.wine(w); if (c) wantW[w.id] = c; });
    const cards = await P.evaluate(() => { const o = {}; v28House().wines.forEach((w) => { const c = v78WineCell(w); if (c && c.kind !== 'season') o[w.id] = { id: c.id, line: v78Line(c) }; }); return o; });
    const cardBad = Object.keys(wantW).concat(Object.keys(cards)).filter((id) => !wantW[id] || !cards[id] || wantW[id].id !== cards[id].id || wantW[id].line !== cards[id].line);
    const wid = Object.keys(wantW).find((id) => wantW[id].kind === 'burgundy');
    await go(P, { view: 'cellar', arg: wid });
    await P.waitForFunction(() => !!document.querySelector('#v28-card .v78-note'), null, { timeout: 8000 }).catch(() => 0);
    const cd = await P.evaluate(() => { const n = document.querySelector('#v28-card .v78-note'); return n ? { id: n.getAttribute('data-vintage-cell'), line: ((n.querySelector('.v78-line') || {}).textContent || '').replace(/^The year\s*/, '') } : null; });
    await shot(P, 'card-burgundy', '#v28-card .v78-note', 200);
    check('the cards: every served card whose place and year match a cell reads its line, by the gate\'s own reading, drawn on the open card',
      Object.keys(wantW).length >= 20 && cardBad.length === 0 && cd && cd.id === wantW[wid].id && cd.line === wantW[wid].line, ok({ n: Object.keys(wantW).length, cardBad: cardBad.slice(0, 4), cd }));
    /* a past wine, and a past row */
    const pastW = PACK.wines.filter(isPast).find((w) => !!G.wine(Object.assign({}, w, { section: '' })));
    const past = await P.evaluate((pid) => {
      const h = v28House(), all = h.wines.filter((w) => v60IsPast(w)).filter((w) => v78WineCell(w)).map((w) => w.id);
      const r = Object.assign({}, V29_LIST.rows.find((x) => v78RowCell(x)), { group: '2026-10-03' });
      const row = v29DetailHtml(r).indexOf('v78-note') >= 0 || !!v76VintageNote(r);
      return { all, row, pid };
    }, pastW ? pastW.id : '');
    let pastCard = null;
    if (pastW) {
      await go(P, { view: 'cellar', arg: pastW.id });
      await P.waitForTimeout(500);
      pastCard = await P.evaluate(() => ({ card: !!document.getElementById('v28-card'), note: !!document.querySelector('#v28-card .v78-note') }));
      await shot(P, 'card-past', '#v28-card', 80);
    }
    check('a past wine never shows a note: no past card (the Beaune of a past tasting among them), no past list row', !!pastW && past.all.length === 0 && !past.row && pastCard && !pastCard.note, ok({ past, pastCard, pastW: pastW && pastW.name }));
    if (shots) {
      const show = async (name, fn) => {
        await go(P, { view: 'fulllist' });
        await P.evaluate((src) => { const r = V29_LIST.rows.find(new Function('r', 'return ' + src)); const st = v29State(); st.q = r.name; st.open = r.n; render(); }, fn);
        await P.waitForTimeout(500);
        await P.evaluate(() => { const d = document.querySelector('.v29-detail:not([hidden]) details.v78-weather'); if (d) d.open = true; });
        await shot(P, name, '.v29-detail:not([hidden])', 160);
      };
      await show('row-burgundy', "!!v78RowCell(r) && v78RowCell(r).kind === 'burgundy' && !r.card");
      await show('row-port', "!!v78RowCell(r) && v78RowCell(r).kind === 'port'");
      await show('row-champagne', "!!v78RowCell(r) && v78RowCell(r).kind === 'champagne'");
      await show('row-nomatch', "!v78RowCell(r) && /Burgundy ~ White ~ Chablis/.test(r.place) && /^\\d{4}$/.test(r.vintage)");
      await P.evaluate(() => { const st = v29State(); st.q = ''; st.open = null; });
    }
    after0 = await level(P);
    await A.context.close();
    check('over the walk the stored level never moved', before0 && after0 && before0.stored === 'intro' && after0.lv === before0.lv && after0.stored === before0.stored, ok({ before0, after0 }));
  } finally {
    await browser.close();
  }
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const L = 'js/codex78.js', DV = 'js/data-vintages.js', BJ = '.scripts/vintages/research/burgundy.json', PJ = '.scripts/vintages/research/port.json';
const STYLE10 = '"style": "Balanced and fresh, with lively acidity under ripe fruit.",';
const MUTATIONS = [
  ['the tags left out of index.html', 'index.html', '<script src="js/codex78.js?v=1"></script>\n', '', 'index.html loads js/data-vintages.js', ['static']],
  ['the layer not listed in sw.js', 'sw.js', "  './js/codex78.js',\n", '', 'sw.js lists ./js/data-vintages.js', ['static']],
  ['the data not listed in sw.js', 'sw.js', "  './js/data-vintages.js',\n", '', 'sw.js lists ./js/data-vintages.js', ['static']],
  ['the CACHE not moved', 'sw.js', "const CACHE = 'codex-v149';", "const CACHE = 'codex-v144';", 'sw.js CACHE moved', ['static']],
  ['a dash in the words', L, "  sources: 'Sources',", "  sources: 'Sources " + String.fromCharCode(0x2014) + " read',", 'codex78.js, its gate and its build', ['static']],
  ['a let in the layer', L, "var V78 = { ix: null, ixFor: null };", "let V78 = { ix: null, ixFor: null };", 'codex78.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof render === 'function') {\n  var _v78Render", "if (true) {\n  var _v78Render", 'codex78.js edits no earlier layer', ['static']],
  ['the hook reassigned unguarded', L, "if (typeof v76VintageNote === 'function') {\n  V76_VINTAGE_HOOK", "if (true) {\n  V76_VINTAGE_HOOK", 'codex78.js edits no earlier layer', ['static']],
  ['a ranking word in the words', L, "  pageH: 'The vintage table',", "  pageH: 'The great vintages',", 'every word codex78 shows', ['static']],
  ['a score in the words', L, "  notePort1: 'A declared year (1 house)',", "  notePort1: 'A declared year, 96 points',", 'every word codex78 shows', ['static']],
  ['a note worded as the bottle\'s', L, "  noteBurg: 'The season, as judged in 2026, not this bottle: {style}',", "  noteBurg: 'This wine is {style}',", 'nothing claims the bottle', ['static']],
  ['a note saying the bottle is ready', L, "  noteChamp: '{house} made a vintage in {year}',", "  noteChamp: '{house} made a vintage in {year}, ready now',", 'nothing claims the bottle', ['static']],
  ['a wrapper added without the map', L, "if (typeof render === 'function') {\n  var _v78Render", "if (typeof v29Close === 'function') {\n  var _v78Close = v29Close;\n  v29Close = function () { return _v78Close.apply(this, arguments); };\n}\nif (typeof render === 'function') {\n  var _v78Render", 'the wrap map', ['static']],
  ['the edition left undocumented', 'CLAUDE.md', '## The vintage table (codex78', '## The vintages (codex78', 'the edition is documented', ['static']],
  ['data-vintages.js stale against its build', DV, '"style":"Ripe, rich and concentrated."', '"style":"Ripe and rich."', 'data-vintages.js is the build\'s own', ['data']],
  ['a note with one source', BJ, '     "read": "2026-12-25"\n    },\n    {\n     "title": "Vintage report Burgundy 2010: small is beautiful",\n     "publisher": "Justerini & Brooks",\n     "url": "https://www.justerinis.com/en-primeur/vintage-reports/vintage-report-burgundy-2010-small-is-beautiful",\n     "read": "2026-12-25"\n    }\n   ]', '     "read": "2026-12-25"\n    }\n   ]', 'the lint: every cell on two sources', ['data']],
  ['a note on two pages of one publisher', BJ, '"publisher": "Justerini & Brooks",\n     "url": "https://www.justerinis.com/en-primeur/vintage-reports/vintage-report-burgundy-2010', '"publisher": "Inside Burgundy",\n     "url": "https://www.justerinis.com/en-primeur/vintage-reports/vintage-report-burgundy-2010', 'the lint: every cell on two sources', ['data']],
  ['a score in a note', BJ, STYLE10, '"style": "Balanced and fresh, with lively acidity under ripe fruit, 95 points.",', 'the lint: no score', ['data']],
  ['a ranking word in a note', BJ, STYLE10, '"style": "Balanced and fresh, a classic year.",', 'the lint: no ranking word', ['data']],
  ['a judging word of WorldTable\'s list in a note', BJ, STYLE10, '"style": "Balanced and fresh, the most celebrated of the decade.",', 'the lint: no ranking word', ['data']],
  ['a dash in a note', BJ, STYLE10, '"style": "Balanced and fresh ' + String.fromCharCode(0x2014) + ' lively.",', 'the lint: no dash', ['data']],
  ['a living person in a note', BJ, STYLE10, '"style": "Balanced and fresh, as Jancis Robinson wrote.",', 'the lint: no living person', ['data']],
  ['a declared year without houses', PJ, '"houses": [\n    "Quinta do Noval"\n   ],', '"houses": [],', 'the lint: every declared year', ['data']],
  ['a Burgundy note without as judged in 2026', BJ, '"judged": "as judged in 2026",\n   "describes": "the season, not the bottle",\n   "sources": [\n    {\n     "title": "2010 Vintage Overview"', '"judged": "as judged",\n   "describes": "the season, not the bottle",\n   "sources": [\n    {\n     "title": "2010 Vintage Overview"', 'the lint: every Burgundy note marked', ['data']],
  ['a section drawn open', L, "return '<details class=\"v78-sec\" id=\"' + id + '\">", "return '<details open class=\"v78-sec\" id=\"' + id + '\">", 'the Vintages page', ['page']],
  ['a Burgundy row without its mark', L, "      + '<p class=\"v78-soft v78-judged\">' + v78Esc(v78W('burgJudged')) + '</p></li>';", "      + '</li>';", 'the Vintages page', ['page']],
  ['the Atlas door left off', L, "  if (S.view === 'worldmap') { try { v78AtlasDoor(root); } catch (e) { } }", '', 'the doors', ['page']],
  ['a note drawn for a wrong year', L, "  var ix = v78Index(), b = ix && year && v78Own(ix.burg, year) ? ix.burg[year] : null;", "  var ix = v78Index(), b = ix && year && v78Own(ix.burg, String(Number(year) + 1)) ? ix.burg[String(Number(year) + 1)] : null;", 'no note for a wrong year', ['page']],
  ['a note drawn for a wrong place', L, "    if (V78_NOT_COTE.test(v78Fold(m[2])) || !region || V78_NOT_COTE.test(region)) return null;", "    if (!region) return null;", 'no note for a wrong place', ['page']],
  ['a Burgundy row of another section given a note', L, "  if (m && (sec === 'France ~ Burgundy ~ Red' || sec === 'France ~ Burgundy ~ White')) {", "  if (!m && /Burgundy|France/.test(place) && /bourgogne|burgundy|beaune|nuits/.test(region)) return v78BurgCell(year, 'red');\n  if (m && (sec === 'France ~ Burgundy ~ Red' || sec === 'France ~ Burgundy ~ White')) {", 'no note for a wrong place', ['page']],
  ['the Champagne notes left off the list', L, "    return v78ChampCell(year, prod);\n  }\n  return null;\n}", "    return null;\n  }\n  return null;\n}", 'every list row whose place and year match', ['page']],
  ['the weather open', L, "'<details class=\"v78-weather\"><summary>'", "'<details open class=\"v78-weather\"><summary>'", 'every list row whose place and year match', ['page']],
  ['an undeclared Port year called declared', L, "  if (!y || !house || v78List(y.houses).indexOf(house) < 0) return null;", "  if (!y || !house) return null;", 'Port: a year is called declared only', ['page']],
  ['the card without its note', L, "  if (S.view === 'cellar') { try { v78CardNote(root); } catch (e) { } }", '', 'the cards', ['page']],
  ['a past wine given a note', L, "  if (!w || v78Past(w)) return null;", "  if (!w) return null;", 'a past wine never shows a note', ['page']],
  ['a past row given a note', L, "  if (!L || !r || r.group != null || v78Past(r)) return null;", "  if (!L || !r) return null;", 'a past wine never shows a note', ['page']],
  ['the stored level moved', L, "function v78Click(ev) {\n  var t = ev && ev.target;", "function v78Click(ev) {\n  if (typeof applyLevel === 'function') applyLevel('certified', true);\n  var t = ev && ev.target;", 'over the walk the stored level never moved', ['page']],
  ['a page error', L, "function v78Click(ev) {", "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v78Click(ev) {", 'no page error on the walk', ['page']]
];

D.mutate('check-codex78', run, MUTATIONS, root, 'CODEX78_MUTATION').catch((e) => { console.error(e); process.exit(1); });
