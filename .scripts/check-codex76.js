/* check-codex76: the gate of codex76, The list and the rows.

   node .scripts/check-codex76.js [Codex root]
   OOT_SHARED names the shared folder (default C:/Users/zpull/WorldTable/static/shared), whose pack and list the checks
   read; the say dictionary is WorldTable's tools/house/say.json (WORLDTABLE_SRC, else two folders up from the shared
   folder), and the staged grapes of Wave 6c are read beside it where that checkout holds them. PLAYWRIGHT_MODULE, or
   the playwright the machine resolves, drives a headless chromium with service workers blocked at 390 by 844, the
   tree served from disk (.scripts/lib/device.cjs). CODEX_SHOTS, when set, names a folder for screenshots.

   One check per rule of the layer, each named, and one mutation per check caught by name: the layer wired after
   codex75 and the worker moved; the voice and the chain's rules; the retired stem kept and never dealt; the say
   respellings of the Codex's fragments the dictionary's (the Court's own grid respelling standing where it differs);
   the grape alias and the newly graped wines; every data file the build of its sources; the guest's sentence in view
   and the note folded on every place of the list and on the card; the assembled line on every row with no card,
   never a card and never a verdict, never on a row with a card or a past row; the flagships poured tonight by the
   exact join, an ambiguous name never joined, a past wine or dish never drawn; the stored level never moved; no page
   error. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), cp = require('node:child_process');
const D = require(path.join(__dirname, 'lib', 'device.cjs'));
const WRAPMAP = require(path.join(__dirname, 'wrap-map.cjs'));
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
const wt = path.resolve(process.env.WORLDTABLE_SRC || path.join(shared, '..', '..'));
const ok = (o) => JSON.stringify(o).slice(0, 700);
let chromium = null;

const PACK = JSON.parse(fs.readFileSync(path.join(shared, 'packs', 'brennans-new-orleans.v1.oothouse.json'), 'utf8')).house;
const LIST = JSON.parse(fs.readFileSync(path.join(shared, 'packs', 'brennans-new-orleans.winelist.v1.json'), 'utf8'));
const DICT = JSON.parse(fs.readFileSync(path.join(wt, 'tools', 'house', 'say.json'), 'utf8'));
const STAGED = (() => { const f = path.join(wt, 'tools', 'house', 'brennans', '_staging', 'wave6c-grapes.overrides.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')).entries : null; })();
const isPast = (x) => /^\s*Past /.test(String((x && x.section) || ''));
const SERVED = {}; PACK.wines.filter((w) => !isPast(w)).forEach((w) => { SERVED[w.id] = w; });
const KV = (x, k) => (x && x[k] && typeof x[k] === 'object' && !Array.isArray(x[k]) && 'value' in x[k]) ? x[k].value : (x ? x[k] : null);
const fold = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[\u2018\u2019'`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const RJ = require(path.join(__dirname, 'flagships', 'rejoin.cjs'));
const load = (text, name) => { const box = {}; new Function('box', text.replace(new RegExp('^var ' + name + ' ?=', 'm'), 'box.' + name + ' =') + '\n;return box;')(box); return box[name]; };
const OLD = 'm-web6mt5j';
const BUILDS = [
  ['champagne', 'champagne/build-champagne.cjs', ['js/data-champagne.js']],
  ['grapes', 'grapes/build-grapes.cjs', ['js/data-grapes-table.js']],
  /* codex89: the flagships are a boot file and one file a group, every one of them served */
  ['flagships', 'flagships/build-flagships.cjs', ['js/data-flagships.js'].concat(fs.existsSync(path.join(root, 'js', 'flagships')) ? fs.readdirSync(path.join(root, 'js', 'flagships')).filter((x) => /\.js$/.test(x)).sort().map((x) => 'js/flagships/' + x) : [])],
  ['join', 'build-join.cjs', ['js/data-join.js']]
];
const BUILT = {};
const built = (name, script) => {
  if (!Object.prototype.hasOwnProperty.call(BUILT, name)) {
    const r = cp.spawnSync(process.execPath, [path.join(root, '.scripts', script), '--check'], { cwd: root, encoding: 'utf8', env: Object.assign({}, process.env, { OOT_SHARED: shared }), maxBuffer: 1 << 26 });
    BUILT[name] = { pass: r.status === 0, out: ((r.stdout || '') + (r.stderr || '')).trim().split('\n').slice(-2).join(' ') };
  }
  return BUILT[name];
};
/* The say rule: in a record's first form, a word of its name the dictionary holds is respelled as the dictionary
   says, where the name and the form have as many words; the Court's own grid respelling of a grape stands. */
const sayProblems = (CH, GT, FL, GS) => {
  const recs = [];
  CH.houses.forEach((h) => recs.push(['champagne', h.house, h.say, '']));
  Object.keys(GT).forEach((k) => recs.push(['grapes', GT[k].name, GT[k].say, GS[k] || '']));
  Object.keys(FL).forEach((k) => recs.push(['flagships', FL[k].producer, FL[k].say, '']));
  const out = [];
  let read = 0;
  recs.forEach(([src, name, say, court]) => {
    if (!say) return;
    if (court && say.indexOf(court) === 0) return;
    const form = say.split(',')[0].trim().replace(/^or /, '');
    const nw = String(name).split(/\s+/).filter((w) => w !== '&'), sw = form.split(/\s+/);
    if (nw.length !== sw.length) return;
    nw.forEach((w, i) => {
      const k = w.toLowerCase().replace(/[\u2019'\u2018]s$/, '');
      if (!Object.prototype.hasOwnProperty.call(DICT, k)) return;
      read++;
      if (sw[i] !== DICT[k]) out.push(src + ' ' + name + ': ' + sw[i] + ' not ' + DICT[k]);
    });
  });
  return { out, read };
};
/* The gate's own reading of the assembled line, from the list, the join and the pack. */
const asmOf = (J, r) => {
  const keys = {}; J.keys.forEach((x) => { keys[x[0]] = x; });
  const hit = J.list[r[7]], rec = hit ? keys[hit[0]] : null;
  const p = rec && rec[1] ? { name: rec[1], region: rec[3] || rec[2] } : null;
  const y = /^\d{4}$/.test(String(r[4])) ? String(r[4]) : '';
  const sec = LIST.sections.filter((s) => r[1] === s || r[1].indexOf(s + ' ~ ') === 0).sort((a, b) => b.length < a.length ? -1 : 1)[0] || '';
  const pl = (LIST.places[r[1]] && LIST.places[r[1]].guest) ? LIST.places[r[1]] : (sec && LIST.places[sec] && LIST.places[sec].guest ? LIST.places[sec] : null);
  const head = p ? 'From ' + p.name + (p.region && fold(p.region) !== fold(p.name) ? ' in ' + p.region : '') + (y ? ', the ' + y + '.' : ', non vintage.') : (y ? 'The ' + y + '.' : 'Non vintage.');
  return head + (pl ? ' ' + pl.guest : '');
};

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const disk = (rel) => fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null;
  const want = (p) => !parts || parts.indexOf(p) >= 0;
  const J = load(read('js/data-join.js'), 'CODEX_JOIN');

  if (want('static')) {
    const index = read('index.html'), sw = read('sw.js'), src = read('js/codex76.js'), doc = read('CLAUDE.md') || '';
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    check('index.html loads js/codex76.js straight after codex75.js and before boot.js, once with ?v=',
      index.split('js/codex76.js?v=').length === 2 && at('codex76.js') === at('codex75.js') + 1 && at('boot.js') > at('codex76.js'));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    check('sw.js is codex-v142 or later and lists ./js/codex76.js after ./js/codex75.js, once',
      cache >= 142 && sw.split("'./js/codex76.js'").length === 2 && sw.indexOf("'./js/codex76.js'") > sw.indexOf("'./js/codex75.js'"), 'codex-v' + cache);
    const mine = ['js/codex76.js', '.scripts/check-codex76.js'];
    const dashes = mine.map((f) => [f, D.voiceProblems(read(f) || '')]).filter((x) => x[1].length);
    check('codex76.js and its gate: no dash of any spelling', dashes.length === 0, ok(dashes));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''").replace(/\/(?:[^/\\\n]|\\.)+\/[gimsuy]*/g, '//');
    check('codex76.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var _v76\w+ = (\w+);/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      if (!new RegExp("^\\s*if \\(typeof " + m[1] + " === 'function'\\) \\{\\s*$").test(lines[i-1] || '')) unguarded.push(m[1]);
    });
    check('codex76.js edits no earlier layer: every wrapper (' + wraps.length + ') is typeof guarded, the guard on the line above it', wraps.length >= 2 && unguarded.length === 0, unguarded.join(', '));
    const w = (function () { const m = /var V76_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wp = w.split('\n').map(D.voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex76 shows is V76_WORDS\'s, in the voice of the house, with no judging superlative, no price and nobody named',
      w.length > 0 && wp.length === 0 && !/\b(best|finest|greatest|perfect|ultimate|legendary|iconic|superb|noblest|most famous|cult)\b/i.test(w) && !/sommelier|\$\d/i.test(w), wp.join('; '));
    const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
    check('the edition is documented: CLAUDE.md has the codex76 section and its gate', /## The list and the rows \(codex76/.test(doc) && /check-codex76/.test(doc));
  }

  if (want('data')) {
    /* the retired stem */
    const mt = read('js/data-master.js'), box = {};
    new Function('box', mt + '\n;box.Q = MASTER_QUESTIONS; box.R = typeof MASTER_RETIRED !== "undefined" ? MASTER_RETIRED : null;')(box);
    const repl = box.Q.find((q) => /Waikari/.test(q.q) && /Pyramid Valley/.test(q.ans));
    check('the retired stem: ' + OLD + ' kept whole in MASTER_RETIRED and never in MASTER_QUESTIONS, its replacement a new id with one answer, 576 questions',
      box.Q.length === 576 && !box.Q.some((q) => q.id === OLD) && Array.isArray(box.R) && box.R.some((q) => q.id === OLD && q.retired) && !!repl && repl.id !== OLD && !/ and /.test(repl.ans) && !/\bcult\b/i.test(repl.q),
      ok({ n: box.Q.length, inBank: box.Q.some((q) => q.id === OLD), kept: !!box.R, repl: repl && repl.id }));
    /* the say dictionary */
    const CH = load(read('js/data-champagne.js'), 'CHAMPAGNE_HOUSES'), GT = load(read('js/data-grapes-table.js'), 'GRAPE_TABLE'), FL = RJ.load(path.join(root, 'js'), (rel) => read(rel)).FLAGSHIPS, GS = load(read('js/data-grid.js'), 'GRID_SAY');
    const sp = sayProblems(CH, GT, FL, GS);
    check('the say respellings: every word of a Champagne house, a grape or a flagship the dictionary holds is respelled as it says (the Court\'s grid standing)', sp.read >= 10 && sp.out.length === 0, ok(sp));
    /* the grape alias */
    const lam = GT.lambrusco && GT.lambrusco.aliases || [];
    check('the grape alias: Lambrusco Marani is an alias of the Lambrusco grape, in the table and its alias map', lam.indexOf('Lambrusco Marani') >= 0 && /"lambrusco marani":"lambrusco"/.test(read('js/data-grapes-table.js')), ok(lam));
    /* the builds */
    const stale = [];
    BUILDS.forEach(([name, script, files]) => {
      const b = built(name, script);
      if (!b.pass) stale.push(name + ': ' + b.out);
      files.forEach((f) => { if (read(f) !== disk(f)) stale.push(f + ' is not the build'); });
    });
    check('every data file is the build of its sources: champagne, grapes, flagships and the join each --check sound, the served bytes the built ones', stale.length === 0, ok(stale));
  }

  if (parts && parts.every((p) => p === 'static' || p === 'data')) return results;
  if (!chromium) chromium = D.loadPlaywright().chromium;
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const go = async (page, route) => { await page.evaluate((r) => v32Go(r, 'push'), route); await page.waitForTimeout(350); };
  const shot = async (page, name, sel, lift) => {
    if (!shots) return;
    fs.mkdirSync(shots, { recursive: true });
    if (sel) await page.evaluate((s) => { const e = [document.querySelector(s[0]), s[1]]; if (e[0]) { e[0].scrollIntoView({ block: 'start' }); window.scrollBy(0, -e[1]); } }, [sel, lift || 60]);
    await page.screenshot({ path: path.join(shots, name + '.png'), fullPage: false });
  };
  const level = (page) => page.evaluate(() => ({ lv: activeLevel, stored: localStorage.getItem('codexLevel') }));
  let before0 = null, after0 = null;
  try {
    const A = await D.device(browser, { root, shared, over, errors });
    const P = A.page;
    before0 = await level(P);
    await go(P, { view: 'fulllist' });
    await P.waitForFunction(() => typeof V29_LIST !== 'undefined' && V29_LIST.status === 'ready', null, { timeout: 30000 }).catch(() => 0);
    /* the guest's sentence and the note, one row of every place */
    const pl = await P.evaluate(() => {
      const seen = {}, out = [];
      V29_LIST.rows.forEach((r) => {
        if (seen[r.place]) return; seen[r.place] = 1;
        const box = document.createElement('div'); box.innerHTML = v29DetailHtml(r);
        const s = box.querySelector('.v76-place:not(.v76-top)');
        const g = s && s.querySelector('.v76-guest'), n = s && s.querySelector('details.v76-note');
        out.push({ place: r.place, has: !!s, guest: g ? g.textContent.replace(/^Say it\s*/, '') : '', note: n ? (n.querySelector('.v76-notetext') || {}).textContent : '', folded: n ? !n.open : null, inview: (() => { const c = box.cloneNode(true); c.querySelectorAll('details').forEach((d) => d.remove()); return c.textContent.indexOf(((V29_LIST.places[r.place] || {}).line || 'none')) >= 0; })() });
      });
      return out;
    });
    const plBad = pl.filter((x) => { const P0 = LIST.places[x.place]; if (!P0 || !P0.guest) return x.has; return !x.has || x.guest !== P0.guest || x.note !== P0.note || x.folded !== true || x.inview; }).map((x) => x.place);
    check('the guest\'s sentence on the list: every place a row opens on reads its guest sentence in view and its note folded under it, never the note as the sentence',
      pl.length >= 250 && plBad.length === 0, ok({ n: pl.length, plBad: plBad.slice(0, 5) }));
    /* the assembled line, every row */
    const asm = await P.evaluate(() => {
      const out = { n: 0, cards: 0, asmOnCard: [], card: [], verdict: [], lines: {}, hook: [], past: 0 };
      V29_LIST.rows.forEach((r) => {
        const box = document.createElement('div'); box.innerHTML = v29DetailHtml(r);
        const a = box.querySelectorAll('[data-assembled]');
        const has = !!(r.card && v28House().wines.some((w) => w.id === r.card));
        if (has) { out.cards++; if (a.length) out.asmOnCard.push(r.n); return; }
        out.n++;
        if (a.length !== 1) { out.card.push(r.n + ' count ' + a.length); return; }
        const s = a[0];
        if (box.querySelector('[data-v29="card"], #v28-card, .v28-card') || /card/.test(s.className)) out.card.push(r.n);
        if (s.querySelector('.v76-verdict')) out.verdict.push(r.n);
        /* codex78 gives the hook its reading (moved in codex78): the hook says only what the vintage table holds, and never inside the assembled section */
        if (typeof v78RowCell === 'function' ? v76VintageNote(r) !== v78Line(v78RowCell(r)) : !!v76VintageNote(r)) out.hook.push(r.n);
        out.lines[r.n] = (s.querySelector('.v76-asmline') || {}).textContent || '';
      });
      return out;
    });
    const asmBad = [];
    LIST.entries.forEach((e) => { if (Object.prototype.hasOwnProperty.call(asm.lines, e[0]) && asm.lines[e[0]] !== asmOf(J, e)) asmBad.push(e[0] + ': ' + asm.lines[e[0]].slice(0, 90)); });
    check('the assembled line: on every row with no card (3,000 or more), one line marked assembled, the place\'s guest sentence, the producer by the join and the year, never drawn as a card and never with a vintage verdict; none on a row with a card',
      asm.n >= 3000 && asm.cards >= 200 && Object.keys(asm.lines).length === asm.n && asm.card.length === 0 && asm.verdict.length === 0 && asm.hook.length === 0 && asm.asmOnCard.length === 0 && asmBad.length === 0,
      ok({ n: asm.n, cards: asm.cards, card: asm.card.slice(0, 3), verdict: asm.verdict.slice(0, 3), hook: asm.hook.slice(0, 3), onCard: asm.asmOnCard.slice(0, 3), bad: asmBad.slice(0, 3) }));
    const pastRow = await P.evaluate(() => { const r = Object.assign({}, V29_LIST.rows.find((x) => !x.card), { group: '2026-10-03' }); return v29DetailHtml(r).indexOf('data-assembled') >= 0; });
    check('the assembled line is never drawn on a past row', !pastRow, 'drawn');
    /* walk: a list row with its note, an assembled row */
    if (shots) {
      const n = await P.evaluate(() => { const r = V29_LIST.rows.find((x) => !x.card && /Burgundy ~ Red ~ /.test(x.place)); const st = v29State(); st.q = r.name; st.open = r.n; render(); return r.n; });
      await P.waitForTimeout(500);
      await P.evaluate(() => { const d = document.querySelector('.v29-detail:not([hidden]) details.v76-note'); if (d) d.open = true; });
      await shot(P, 'list-row-note', '.v29-detail:not([hidden]) .v76-place', 220);
      await shot(P, 'assembled-row', '.v29-detail:not([hidden]) .v76-asm', 120);
      await P.evaluate(() => { const st = v29State(); st.q = ''; st.open = null; });
      void n;
    }
    /* the card */
    const cardId = (() => { const ids = Object.keys(LIST.cards).map((n) => LIST.cards[n]).filter((id) => SERVED[id]); return ids[0]; })();
    await go(P, { view: 'cellar', arg: cardId });
    await P.waitForFunction(() => !!document.getElementById('v76-cardplace'), null, { timeout: 8000 }).catch(() => 0);
    const cd = await P.evaluate(() => {
      const s = document.getElementById('v76-cardplace'), ten = document.getElementById('v28-s10');
      const n = s && s.querySelector('details.v76-note');
      return { has: !!s, guest: s ? (s.querySelector('.v76-guest') || {}).textContent.replace(/^Say it\s*/, '') : '', note: n ? (n.querySelector('.v76-notetext') || {}).textContent : '', folded: n ? !n.open : null, tenFirst: !!(s && ten && (ten.compareDocumentPosition(s) & 4)) };
    });
    const cardRow = LIST.entries.find((e) => LIST.cards[e[0]] === cardId), cp0 = cardRow && LIST.places[cardRow[1]];
    const pastCard = await P.evaluate(() => { const h = v28House(); const w = h.wines.find((x) => v60IsPast(x) && V29_LIST.rows.some((r) => r.card === x.id)) || h.wines.find((x) => v60IsPast(x)); return w ? v76CardPlaceHtml(w.id) : ''; });
    check('the card: a served card the list prints reads its place\'s guest sentence and the note folded, under the card\'s ten; never on a past card',
      cd.has && cp0 && cd.guest === cp0.guest && cd.note === cp0.note && cd.folded === true && cd.tenFirst && pastCard === '', ok({ cd, pastCard: !!pastCard }));
    /* poured tonight: every flagship by the gate's own join */
    const AMB = new Set((J.ambiguous || []).map(fold));
    const FLR = load(read('js/data-flagships.js'), 'FLAGSHIPS');
    const wantP = {};
    Object.keys(FLR).forEach((fid) => {
      const k = J.flag[fid]; if (!k || AMB.has(fold(FLR[fid].producer))) return;
      const ids = PACK.wines.filter((w) => !isPast(w) && J.wine[w.id] === k && !AMB.has(fold(KV(w, 'producer')))).map((w) => w.id);
      if (ids.length) wantP[fid] = ids;
    });
    const gotP = await P.evaluate(() => { const o = {}; Object.keys(FLAGSHIPS).forEach((id) => { const L = v76Poured(id); if (L.length) o[id] = L.map((x) => ({ id: x.id, ten: x.ten, dish: x.dish })); }); return o; });
    const pBad = [];
    Object.keys(wantP).concat(Object.keys(gotP)).forEach((fid) => {
      const a = (wantP[fid] || []).join(','), b = (gotP[fid] || []).map((x) => x.id).join(',');
      if (a !== b) pBad.push(fid + ' want ' + a + ' got ' + b);
    });
    const tenBad = [], dishBad = [];
    Object.keys(gotP).forEach((fid) => gotP[fid].forEach((x) => {
      const w = SERVED[x.id], s10 = (KV(w, 'lines') || {}).s10 || '', fs10 = ' ' + fold(s10) + ' ';
      const namesPast = PACK.dishes.some((d) => isPast(d) && fs10.indexOf(' ' + fold(d.name) + ' ') >= 0);
      if ((namesPast ? '' : s10) !== x.ten) tenBad.push(x.id);
      if (x.dish) { const d = PACK.dishes.find((y) => y.name === x.dish); if (!d || isPast(d)) dishBad.push(x.id + ' ' + x.dish); }
    }));
    const fid0 = Object.keys(wantP).find((f) => (gotP[f] || []).some((x) => x.dish)) || Object.keys(wantP)[0];
    await go(P, { view: 'flagship', arg: fid0 });
    const pg = await P.evaluate(() => { const s = document.getElementById('v76-tonight'); return { has: !!s, beside: !!(s && s.previousElementSibling && s.previousElementSibling.matches('section.v58-table')), ids: s ? [...s.querySelectorAll('.v76-poured')].map((x) => x.getAttribute('data-id')) : [] }; });
    await shot(P, 'flagship-tonight', '#v58-table-h', 40);
    const door = await P.evaluate(async () => { const b = document.querySelector('#v76-tonight [data-v76="wine"]'); if (!b) return null; const id = b.getAttribute('data-id'); b.click(); await new Promise((r) => setTimeout(r, 400)); return { id, view: S.view, card: !!document.getElementById('v28-card'), open: String((S._v28 && S._v28.open) || '') }; });
    check('poured tonight: every flagship whose house is poured tonight (60 or more), by the exact join, each card\'s ten and a served first dish beside the flagship\'s line, a door to the card',
      Object.keys(wantP).length >= 60 && pBad.length === 0 && tenBad.length === 0 && dishBad.length === 0 && pg.has && pg.beside && pg.ids.join(',') === wantP[fid0].join(',') && door && door.view === 'cellar' && door.card && door.open === door.id,
      ok({ n: Object.keys(wantP).length, pBad: pBad.slice(0, 3), tenBad: tenBad.slice(0, 3), dishBad: dishBad.slice(0, 3), pg, door }));
    /* an ambiguous name, planted */
    const amb = await P.evaluate((fid) => {
      const h = v28House(), key = CODEX_JOIN.flag[fid], w = h.wines.find((x) => !v60IsPast(x) && CODEX_JOIN.wine[x.id] !== key);
      const was = CODEX_JOIN.wine[w.id], wasP = w.producer;
      CODEX_JOIN.wine[w.id] = key; w.producer = { value: CODEX_JOIN.ambiguous[0], by: 'person', ts: 1 };
      const hit = v76Poured(fid).some((x) => x.id === w.id);
      CODEX_JOIN.wine[w.id] = was; w.producer = wasP;
      return { id: w.id, hit };
    }, fid0);
    check('an ambiguous name is never joined: a served wine under a name the join holds ambiguous is not poured under a flagship, its key planted', !amb.hit, ok(amb));
    /* a past wine and a past dish, planted */
    const past = await P.evaluate((fid) => {
      const h = v28House(), L = v76Poured(fid), x = L.find((y) => y.dish) || L[0], w = h.wines.find((y) => y.id === x.id), was = w.section;
      w.section = 'Past wines'; const wine = v76Poured(fid).some((y) => y.id === x.id); w.section = was;
      let dish = false;
      if (x.dish) { const d = h.dishes.find((y) => y.name === x.dish), dw = d.section; d.section = 'Past dishes'; dish = v76Poured(fid).some((y) => y.dish === x.dish); d.section = dw; }
      const pd = h.dishes.find(v60IsPast), lv = w.lines.value, s10 = lv.s10;
      lv.s10 = 'With your ' + pd.name + ', this one.'; const tenPast = v76Poured(fid).some((y) => y.id === x.id && y.ten); lv.s10 = s10;
      const pastAll = h.wines.filter(v60IsPast).some((pw) => Object.keys(FLAGSHIPS).some((f) => v76Poured(f).some((y) => y.id === pw.id)));
      return { id: x.id, wine, dish, tenPast, pastAll };
    }, fid0);
    check('a past wine is never drawn poured tonight, nor a past dish as its first dish or in its ten, the wine or the dish planted past', !past.wine && !past.dish && !past.tenPast && !past.pastAll, ok(past));
    /* the retired stem, never dealt */
    const dealt = await P.evaluate((old) => ({ bank: LEVELS.master.bank.some((q) => q.id === old), n: LEVELS.master.bank.length }), OLD);
    check('the retired stem is never dealt: the Grand Cru bank on the device holds no ' + OLD, !dealt.bank && dealt.n === 576, ok(dealt));
    /* the grape pages: the alias and the newly graped wines */
    const stagedIds = (STAGED || []).map((e) => String(e.target || '').replace(/^wine:/, '')).map((n) => (PACK.wines.find((w) => w.name === n && !isPast(w)) || {}).id).filter(Boolean);
    const gp = await P.evaluate((ids) => {
      const h = v28House(), out = { miss: [], placed: 0 };
      ids.concat(h.wines.filter((w) => !v60IsPast(w) && (v28Grapes(w) || []).some((g) => /Marani/.test(g))).map((w) => w.id)).forEach((id) => {
        const w = h.wines.find((x) => x.id === id);
        (v28Grapes(w) || []).forEach((g) => { const s = v53GrapeKey(g); if (!s) return; out.placed++; if (!v64GrapeWines(h, s).some((x) => x.id === id)) out.miss.push(id + ' ' + g); });
      });
      out.marani = v53GrapeKey('Lambrusco Marani');
      return out;
    }, stagedIds);
    check('the grape pages: Lambrusco Marani resolves to Lambrusco, and every newly graped wine of Wave 6c stands on the page of each grape the Codex profiles',
      gp.marani === 'lambrusco' && gp.placed >= 20 && gp.miss.length === 0 && (STAGED === null || stagedIds.length >= 12), ok({ gp, staged: stagedIds.length }));
    if (shots) {
      await go(P, { view: 'grape', arg: 'lambrusco' });
      await P.waitForTimeout(400);
      await shot(P, 'grape-filled', '#v64-grape', 80);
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

const L = 'js/codex76.js';
const MUTATIONS = [
  ['the tag left out of index.html', 'index.html', '<script src="js/codex76.js?v=1"></script>\n', '', 'index.html loads js/codex76.js', ['static']],
  ['the worker left at codex-v141', 'sw.js', "const CACHE = 'codex-v156';", "const CACHE = 'codex-v141';", 'sw.js is codex-v142 or later', ['static']],
  ['a dash in the words', L, "  guestH: 'Say it',", "  guestH: 'Say " + String.fromCharCode(0x2014) + " it',", 'codex76.js and its gate', ['static']],
  ['a let in the layer', L, "var V76 = { keys: null,", "let V76 = { keys: null,", 'codex76.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof render === 'function') {\n  var _v76Render", "if (true) {\n  var _v76Render", 'codex76.js edits no earlier layer', ['static']],
  ['a superlative in the words', L, "  tonightH: 'Poured tonight',", "  tonightH: 'The finest tonight',", 'every word codex76 shows', ['static']],
  ['a wrapper added without the map', L, "if (typeof render === 'function') {\n  var _v76Render", "if (typeof v29Close === 'function') {\n  var _v76Close = v29Close;\n  v29Close = function () { return _v76Close.apply(this, arguments); };\n}\nif (typeof render === 'function') {\n  var _v76Render", 'the wrap map', ['static']],
  ['the edition left undocumented', 'CLAUDE.md', '## The list and the rows (codex76', '## The rows (codex76', 'the edition is documented', ['static']],
  ['the retired stem back in the bank', 'js/data-master.js', '{"id":"m-gkcp2l0s",', '{"id":"' + OLD + '","cat":"New Zealand","q":"North Canterbury\'s limestone hotspot and its cult biodynamic estate:","sa":1,"accept":["x"],"ans":"Bell Hill and Pyramid Valley","exp":"x"},\n{"id":"m-gkcp2l0s",', 'the retired stem: ', ['data']],
  ['the retired record dropped', 'js/data-master.js', 'var MASTER_RETIRED=[\n{"id":"' + OLD + '"', 'var MASTER_RETIRED=[\n{"id":"m-other"', 'the retired stem: ', ['data']],
  ['a say respelling against the dictionary', 'js/data-champagne.js', '"say":"sah-LOHN"', '"say":"sa-LON"', 'the say respellings', ['data']],
  ['the alias left out', 'js/data-grapes-table.js', '"lambrusco marani":"lambrusco",', '', 'the grape alias', ['data']],
  ['a data file out of date with its build', 'js/flagships/mosel.js', '"say":"AY-gon MEW-ler, SHARTS-hof-bair-ger"', '"say":"AY-gon MUL-er, SHARTS-hof-bair-ger"', 'every data file is the build', ['data']],
  ['the note shown as the guest\'s sentence', L, "  return '<p class=\"v76-guest\"><span class=\"v76-label\">' + v76Esc(v76W('guestH')) + '</span> ' + v76Esc(pl.guest) + '</p>'", "  return '<p class=\"v76-guest\"><span class=\"v76-label\">' + v76Esc(v76W('guestH')) + '</span> ' + v76Esc(pl.note) + '</p>'", 'the guest\'s sentence on the list', ['page']],
  ['the note open', L, "'<details class=\"v76-note\"><summary>'", "'<details open class=\"v76-note\"><summary>'", 'the guest\'s sentence on the list', ['page']],
  ['the assembled row drawn as a card', L, "    + '<p class=\"v76-asmline\">' + v76Esc(a.line) + '</p></section>';", "    + '<p class=\"v76-asmline\">' + v76Esc(a.line) + '</p><button type=\"button\" class=\"btn small gold\" data-v29=\"card\">Open the full card</button></section>';", 'the assembled line: on every row', ['page']],
  ['the assembled row with a vintage verdict', L, "    + '<p class=\"v76-asmline\">' + v76Esc(a.line) + '</p></section>';", "    + '<p class=\"v76-asmline\">' + v76Esc(a.line) + '</p>' + (a.year ? '<p class=\"v76-verdict\">A fine year, drinking well now.</p>' : '') + '</section>';", 'the assembled line: on every row', ['page']],
  ['the assembled line on a row with a card', L, "  if (!L || !r || v76HasCard(r) || r.group != null) return null;", "  if (!L || !r || r.group != null) return null;", 'the assembled line: on every row', ['page']],
  ['the assembled line on a past row', L, "  if (!L || !r || v76HasCard(r) || r.group != null) return null;", "  if (!L || !r || v76HasCard(r)) return null;", 'the assembled line is never drawn on a past row', ['page']],
  ['the card without its place', L, "  if (S.view === 'cellar') { try { v76CardPlace(root); } catch (e) { } }", '', 'the card: ', ['page']],
  ['a join by name, not by key', L, "    if (!v76Own(J.wine, w.id) || J.wine[w.id] !== key) return;", "    if (!v76Own(J.wine, w.id) || (J.wine[w.id] !== key && v76Fold(v76KV(w, 'producer')).indexOf(v76Fold(r.producer).split(' ').pop()) < 0)) return;", 'poured tonight: ', ['page']],
  ['the poured cards left off the flagship', L, "  if (S.view === 'flagship') { try { v76FlagshipPage(root); } catch (e) { } }", '', 'poured tonight: ', ['page']],
  ['an ambiguous flagship joined', L, "    if (prod && v76IsAmb(prod)) return;\n", '', 'an ambiguous name is never joined', ['page']],
  ['a past wine drawn', L, "    if (!w || !w.id || !w.name || v76Past(w)) return;", "    if (!w || !w.id || !w.name) return;", 'a past wine is never drawn', ['page']],
  ['a past dish drawn', L, "  var ok = function (x) { return !!(x && x.name && !v76Past(x)); };", "  var ok = function (x) { return !!(x && x.name); };", 'a past wine is never drawn', ['page']],
  ['a ten naming a past dish drawn', L, "    if (ten && v76NamesPast(h, ten)) ten = '';\n", '', 'a past wine is never drawn', ['page']],
  ['the retired stem dealt', L, "var V76_VINTAGE_HOOK = null;", "var V76_VINTAGE_HOOK = null;\nif (typeof LEVELS !== 'undefined' && LEVELS.master && typeof MASTER_RETIRED !== 'undefined') LEVELS.master.bank.push(MASTER_RETIRED[0]);", 'the retired stem is never dealt', ['page']],
  ['the alias lost on the device', 'js/data-grapes-table.js', 'arani', 'aranx', 'the grape pages', ['page']],
  ['the stored level moved', L, "function v76Click(ev) {\n  var t = ev && ev.target;", "function v76Click(ev) {\n  if (typeof applyLevel === 'function') applyLevel('certified', true);\n  var t = ev && ev.target;", 'over the walk the stored level never moved', ['page']],
  ['a page error', L, "function v76Click(ev) {", "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v76Click(ev) {", 'no page error on the walk', ['page']]
];

D.mutate('check-codex76', run, MUTATIONS, root, 'CODEX76_MUTATION').catch((e) => { console.error(e); process.exit(1); });
