/* check-codex90: the gate of codex90, Older rooms (the review's Wave 8, its content half).

   node .scripts/check-codex90.js [Codex root]
   OOT_SHARED names the shared folder (default C:/Users/zpull/WorldTable/static/shared); WORLDTABLE_SRC names the
   World Table checkout whose people list the voice check reads. PLAYWRIGHT_MODULE, or the playwright the machine
   resolves, drives a headless chromium at 390 by 844 with service workers blocked (.scripts/lib/device.cjs).
   CODEX_SHOTS, when set, names a folder for the walk's screenshots. The published layers as they stood are read
   from origin/master.

   One check per rule of the edition, each named, and one mutation or more per check caught by name: the layer and
   its data wired after codex89 and the worker moved; no dash in the layer, the gate, the scripts, the measure or
   the data; var and function only; the published layers untouched; the wrap map; the documentation; the folded
   rooms' data kept whole; the founding file the build's own, two publishers to a fact and no living person as a
   founder; every voice change keeping its facts; on the page, the Older rooms door in More and its page, every old
   address opening its room whole with its line, no folded door on a main menu, Find labelling the older rooms, the
   founding line drawn from the typed fields only, no room folded that holds a fact nowhere else (the measure), the
   stored level never moved and no page error. No dash of any spelling in this file. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), cp = require('node:child_process'), vm = require('node:vm'), os = require('node:os');
const D = require(path.join(__dirname, 'lib', 'device.cjs'));
const WRAPMAP = require(path.join(__dirname, 'wrap-map.cjs'));
const M = require(path.join(__dirname, 'older-rooms', 'measure.cjs'));
const VOICE = require(path.join(__dirname, 'older-rooms', 'voice.cjs'));
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
const wt = path.resolve(process.env.WORLDTABLE_SRC || path.join(root, '..', 'WorldTable'));
const ok = (o) => JSON.stringify(o).slice(0, 700);
let chromium = null;

const BASE = 'origin/master';
const PUBLISHED = ['js/core.js', 'js/codex2.js', 'js/codex5.js', 'js/codex7.js', 'js/codex16.js', 'js/codex25.js', 'js/codex28.js', 'js/codex31.js', 'js/codex32.js', 'js/codex38.js', 'js/codex39.js', 'js/codex55.js', 'js/codex58.js', 'js/codex66.js', 'js/codex67.js', 'js/codex69.js', 'js/codex89.js', 'js/data-maps.js', 'js/data-producers.js'];
const BF = '.scripts/founding/build-founding.cjs', L = 'js/codex90.js', G = '.scripts/check-codex90.js', F = 'js/data-founding.js';
const MINE = [L, G, BF, F, '.scripts/older-rooms/measure.cjs', '.scripts/older-rooms/voice.cjs', '.scripts/older-rooms/MEASURE.md'];
/* the folded rooms as measured on 28 December 2026: rows, groups and the length of every string they hold */
const FROZEN = { TERROIR: { rows: 61, groups: 9, chars: 6421 }, PRODUCERS: { rows: 75, groups: 10, chars: 8482 } };
/* the rooms the measure folds, and the rows it read by hand, with the words each misses (MEASURE.md) */
const FOLDS = ['terroir', 'oldproducers'];
const BY_HAND = { 'Vega Sicilia': 'tempranillo aged years eternal', 'Weingut Keller': 'myth level scarcity' };
/* three house producers and two flagships the walk opens, with what their print does */
const HOUSES = [['c-40qkllih', 'piper-heidsieck', 'same'], ['c-bcbhc198', 'taittinger', 'more'], ['c-fdwcmqke', 'weinbach', 'differ']];
const FLAGS = [['fl-4rgb90w0', 'same'], ['fl-cspzj407', 'differ']];
const git = (args) => { try { return cp.execFileSync('git', ['-C', root].concat(args), { encoding: 'utf8', maxBuffer: 1 << 28 }); } catch (e) { return null; } };
const atBase = (rel) => git(['show', BASE + ':' + rel]);
const own = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);
const box = (text, names) => { const c = {}; vm.createContext(c); vm.runInContext(String(text) + '\n;' + names.map((n) => 'this.' + n + ' = typeof ' + n + " !== 'undefined' ? " + n + ' : null;').join(''), c); return c; };

/* the build's own lists, read from its source rather than written here */
function buildLists(src) {
  const pick = (name) => { const m = new RegExp('const ' + name + ' = ([\\s\\S]*?);\\n').exec(src); return m ? vm.runInNewContext('(' + m[1] + ')') : null; };
  return { LONG_DEAD: pick('LONG_DEAD') || [], GROUP: pick('GROUP'), WORDS: pick('WORDS') };
}
function publisher(url) {
  if (url.indexOf('codex:') === 0) return 'codex';
  const host = url.replace(/^https?:\/\//, '').split(/[/?#]/)[0].toLowerCase().split(':')[0];
  const p = host.split('.');
  return p.slice(/^(co|com|org|net)$/.test(p.slice(-2, -1)[0]) ? -3 : -2).join('.');
}
/* the line codex90 should draw from a record: each empty part left out */
function expectLine(f, noYear) {
  const year = noYear ? '' : String(f.founded || '').trim(), by = String(f.foundedBy || '').trim(), place = String(f.place || '').trim();
  const head = (year || by) ? ['Founded', year, by ? 'by ' + by : ''].filter(Boolean).join(' ') : '';
  return [head, place].filter(Boolean).join(', ');
}
/* the words of four letters or more a change takes away, and why each may go */
function lost(was, now) {
  const have = new Set(M.words(now));
  return M.words(was).filter((w) => !have.has(w));
}
function britishOf(w, now) {
  const n = new Set(M.words(now));
  const cands = [w.replace(/iz/g, 'is'), w.replace(/or$/, 'our').replace(/ors$/, 'ours'), w.replace(/aging/, 'ageing'), w.replace(/ctice$/, 'ctise')];
  return cands.some((c) => c !== w && n.has(c));
}
function livingTokens() {
  const out = new Set();
  const add = (n) => M.words(n).forEach((w) => out.add(w));
  try { JSON.parse(fs.readFileSync(path.join(wt, 'tools', 'house', 'people.json'), 'utf8')).people.filter((p) => p.living).forEach((p) => add(p.name)); } catch (e) { }
  try { JSON.parse(fs.readFileSync(path.join(root, '.scripts', 'people-codex.json'), 'utf8')).people.forEach((p) => add(p.name)); } catch (e) { }
  try { JSON.parse(fs.readFileSync(path.join(root, '.scripts', 'flagships', 'people.json'), 'utf8')).names.forEach(add); } catch (e) { }
  return out;
}

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => own(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const want = (p) => !parts || parts.indexOf(p) >= 0;
  const src = read(L) || '';
  const lists = buildLists(read(BF) || '');
  let FD = {};
  try { FD = box(read(F), ['FOUNDING']).FOUNDING || {}; } catch (e) { FD = {}; }
  const sell = (w) => !!lists.WORDS && lists.WORDS.test(' ' + w + ' ');

  if (want('static')) {
    const index = read('index.html') || '', sw = read('sw.js') || '', doc = read('CLAUDE.md') || '';
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    const once = (s, t) => s.split(t).length === 2;
    check('index.html loads js/data-founding.js and js/codex90.js straight after codex89.js and before boot.js, once each with ?v=1',
      once(index, 'js/codex90.js?v=1"') && once(index, 'js/data-founding.js?v=1"') && at('data-founding.js') === at('codex89.js') + 1 && at('codex90.js') === at('data-founding.js') + 1 && at('codex91.js') === at('codex90.js') + 1 && at('codex92.js') === at('codex91.js') + 1 && at('codex93.js') === at('codex92.js') + 1 && at('codex94.js') === at('codex93.js') + 1 && at('codex95.js') === at('codex94.js') + 1 && at('codex96.js') === at('codex95.js') + 1 && at('codex97.js') === at('codex96.js') + 1 && at('boot.js') === at('codex97.js') + 1, ok(scripts.slice(-5)));
    const asset = (f) => sw.indexOf("'./js/" + f + "'");
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    check('the layer in sw.js and CACHE moved: data-founding.js and codex90.js after ./js/codex89.js and before ./js/boot.js, once each, CACHE codex-v157 or later',
      once(sw, "'./js/codex90.js'") && once(sw, "'./js/data-founding.js'") && asset('data-founding.js') > asset('codex89.js') && asset('codex90.js') > asset('data-founding.js') && asset('boot.js') > asset('codex90.js') && cache >= 157, 'codex-v' + cache);
    const dashes = MINE.map((f) => [f, read(f) === null ? ['missing'] : D.voiceProblems(String(read(f)))]).filter((x) => x[1].length);
    check('no dash: the layer, its gate, the founding build and data, the measure and the voice script carry none of any spelling', dashes.length === 0, ok(dashes));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''").replace(/\/(?:[^/\\\n]|\\.)+\/[gimsuy]*/g, '//');
    check('codex90.js declares with var and function only, no arrow', src.length > 0 && !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const changed = PUBLISHED.filter((f) => { const was = atBase(f); return was === null || was !== read(f); });
    check('the published layers untouched: every layer and data file codex90 wraps or reads, as master holds it', changed.length === 0, ok(changed));
    const mapFresh = WRAPMAP.build(root, (rel) => read(rel.split(path.sep).join('/'))), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
    check('the edition is documented: CLAUDE.md has the codex90 section and its gate', /## Older rooms: the old rows folded, the founding typed \(codex90/.test(doc) && /check-codex90/.test(doc));
  }

  if (want('data')) {
    /* the folded rooms' data, whole */
    let ref = null;
    try { ref = box(read('js/reference.js'), ['TERROIR', 'PRODUCERS']); } catch (e) { ref = null; }
    const meas = (list, key) => {
      const rows = [].concat(...(list || []).map((c) => c[key] || []));
      let chars = 0, empty = 0;
      rows.forEach((r) => Object.keys(r).forEach((k) => { const v = String(r[k] || ''); chars += v.length; if (!v.trim()) empty++; }));
      (list || []).forEach((c) => { chars += String(c.country || '').length; });
      return { rows: rows.length, groups: (list || []).length, chars, empty };
    };
    const T = meas(ref && ref.TERROIR, 'regions'), P = meas(ref && ref.PRODUCERS, 'rows');
    check('the folded rooms\' data kept whole: TERROIR 61 rows in 9 countries and PRODUCERS 75 rows in 10 groups, every field filled, every string its measured length',
      !!ref && T.rows === FROZEN.TERROIR.rows && T.groups === FROZEN.TERROIR.groups && T.chars === FROZEN.TERROIR.chars && !T.empty && P.rows === FROZEN.PRODUCERS.rows && P.groups === FROZEN.PRODUCERS.groups && P.chars === FROZEN.PRODUCERS.chars && !P.empty, ok({ T, P }));
    /* the founding file, the build's own: the build run on a scratch root that holds this file */
    let stale = 'the build did not run';
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'codex90-'));
    try {
      fs.mkdirSync(path.join(tmp, 'js'));
      fs.writeFileSync(path.join(tmp, 'js', 'data-founding.js'), String(read(F) || ''));
      fs.symlinkSync(path.join(root, '.scripts'), path.join(tmp, '.scripts'), process.platform === 'win32' ? 'junction' : 'dir');
      const r = cp.spawnSync(process.execPath, [path.join(root, BF), '--check', '--complete', tmp], { encoding: 'utf8' });
      stale = r.status === 0 && /pending 0/.test(r.stdout) ? '' : (r.stderr || r.stdout || '').trim().slice(0, 200);
    } catch (e) { stale = e.message; } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
    check('the founding file the build\'s own: build-founding --check --complete passes on it, 202 producers, none pending', !stale && Object.keys(FD).length === 202, stale || String(Object.keys(FD).length));
    const people = Object.keys(FD).filter((k) => { const b = String(FD[k].foundedBy || ''); return b && lists.LONG_DEAD.indexOf(b) < 0 && !(lists.GROUP && lists.GROUP.test(b)); });
    check('no living person in foundedBy: each founder a family, company or cooperative, or a person the build lists long dead', lists.LONG_DEAD.length > 5 && !!lists.GROUP && people.length === 0, ok(people.map((k) => k + ': ' + FD[k].foundedBy)));
    const thin = Object.keys(FD).filter((k) => { const f = FD[k]; const filled = ['founded', 'foundedBy', 'place', 'kind', 'note'].some((x) => String(f[x] || '') !== ''); return filled && new Set((f.sources || []).map((s) => publisher(String(s.url || '')))).size < 2; });
    check('every founding fact with two sources by different publishers', Object.keys(FD).length > 0 && thin.length === 0, ok(thin));
    /* the voice changes of the hand-held file: applied, and each one's lost words a selling word or a spelling */
    let vprob = [];
    try { vprob = VOICE.run(root, true); } catch (e) { vprob = [e.message]; }
    const refText = String(read('js/reference.js') || '');
    VOICE.CHANGES.forEach((c) => {
      if (refText.split(c.new).length !== 2 || refText.indexOf(c.old) >= 0) vprob.push('not applied: ' + c.new.slice(0, 40));
      lost(c.old, c.new).forEach((w) => { if (!sell(w) && !britishOf(w, c.new)) vprob.push(c.old.slice(0, 30) + ' loses ' + w); });
    });
    let VV = [];
    try { VV = box(src.split('/* =========== 1.')[0], ['V90_VOICE']).V90_VOICE || []; } catch (e) { VV = []; }
    VV.forEach((c) => lost(String(c[1]).replace('{who}', ''), c[2]).forEach((w) => { if (!sell(w) && !britishOf(w, c[2])) vprob.push(c[1].slice(0, 30) + ' loses ' + w); }));
    check('every voice change keeps its facts: reference.js swept by voice.cjs, and what each change takes away is a selling word, a spelling made British or a living person\'s name',
      VV.length >= 10 && !vprob.length, ok(vprob.slice(0, 5)));
  }

  if (!want('page') && !want('measure')) return results;
  if (!chromium) chromium = D.loadPlaywright().chromium;
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const wait = (page, ms) => page.waitForTimeout(ms);
  const go = async (page, route) => { await page.evaluate((r) => v32Go(r, 'push'), route); await wait(page, 350); };
  const hash = async (page, h) => { await page.evaluate((x) => { location.hash = x; }, h); await wait(page, 500); };
  const shot = async (page, name) => {
    if (!shots) return;
    fs.mkdirSync(shots, { recursive: true });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: path.join(shots, name + '.png'), fullPage: false });
  };
  const level = (page) => page.evaluate(() => ({ lv: activeLevel, stored: localStorage.getItem('codexLevel') }));
  const wide = (page) => page.evaluate(() => document.documentElement.scrollWidth);
  let before0 = null, after0 = null, beforeCold = null;
  try {
    const A = await D.device(browser, { root, shared, over, errors });
    const P = A.page;
    before0 = await level(P);

    if (want('page')) {
      /* More and the Older rooms page */
      await go(P, { view: 'more', arg: '' });
      const more = await P.evaluate(() => ({ row: document.querySelectorAll('#v90-more-row').length, text: ((document.getElementById('v90-more-row') || {}).textContent || '') }));
      await shot(P, 'more');
      await P.evaluate(() => { const b = document.getElementById('v90-more-row'); if (b) b.click(); });
      await wait(P, 400);
      const page = await P.evaluate((folds) => ({ view: S.view, hash: location.hash, rooms: folds.map((k) => !!document.getElementById('v90-room-' + k)), n: document.querySelectorAll('.v90-rooms li').length, wine: document.querySelectorAll('main [data-v28], main [data-type="wine"]').length }), FOLDS);
      const pw = await wide(P);
      await shot(P, 'older-rooms');
      const opens = [];
      for (const k of FOLDS) {
        await go(P, { view: 'olderrooms', arg: '' });
        await P.evaluate((x) => { const b = document.getElementById('v90-room-' + x); if (b) b.click(); }, k);
        await wait(P, 400);
        opens.push(await P.evaluate(() => S.view));
      }
      check('the Older rooms door in More: one row, opening #/v/olderrooms, every folded room listed with its newer home, each a door that opens the room, no wine drawn, within 390',
        more.row === 1 && /Older rooms/.test(more.text) && page.view === 'olderrooms' && page.hash === '#/v/olderrooms' && page.rooms.every(Boolean) && page.n === FOLDS.length && !page.wine && pw <= 390 && opens.join() === 'terroir,oldproducers', ok({ more, page, pw, opens }));

      /* every old address opens its room whole, with its line and a door to its newer home */
      const addr = {};
      for (const [h, key, rows] of [['#/v/terroir', 'terroir', 61], ['#/v/oldproducers', 'oldproducers', 75]]) {
        await go(P, { view: 'home', arg: '' });
        await hash(P, h);
        const r = await P.evaluate(() => ({ view: S.view, rows: document.querySelectorAll('main .refrow').length, line: ((document.getElementById('v90-older-line') || {}).textContent || ''), room: ((document.getElementById('v90-older-line') || { getAttribute: () => '' }).getAttribute('data-v90-room')) }));
        r.wide = await wide(P);
        await shot(P, 'old-address-' + key);
        await P.evaluate(() => { const b = document.getElementById('v90-home'); if (b) b.click(); });
        await wait(P, 400);
        r.home = await P.evaluate(() => S.view);
        addr[key] = r;
        if (r.view !== key || r.rows !== rows || r.room !== key || r.line.indexOf('An older room, kept whole. Its newer home: ') !== 0 || r.wide > 390) addr[key].bad = 1;
      }
      check('every old address opens its room whole: #/v/terroir with its 61 rows and #/v/oldproducers with its 75, each with "An older room, kept whole. Its newer home: ..." and a door that opens the newer home',
        !addr.terroir.bad && !addr.oldproducers.bad && addr.terroir.home === 'worldmap' && addr.oldproducers.home === 'producers', ok(addr));

      /* a reload or bookmark of the two new addresses opens them, not Home */
      const cold = {};
      /* the level is read before the reloads, so a boot that tidies the stored level cannot hide a move made on the walk so far */
      beforeCold = await level(P);
      const base = P.url().split('#')[0];
      for (const [h, key] of [['#/v/olderrooms', 'olderrooms'], ['#/v/oldproducers', 'oldproducers']]) {
        await P.goto(base + h);
        await P.reload();
        await wait(P, 2500);
        cold[key] = await P.evaluate(() => ({ view: S.view, hash: location.hash }));
      }
      check('a cold load of #/v/olderrooms and #/v/oldproducers opens each room, never Home',
        cold.olderrooms.view === 'olderrooms' && cold.oldproducers.view === 'oldproducers', ok(cold));

      /* a door to each folded room planted on the main menus: gone after the draw */
      /* the published draw wrapped in the page, under codex90's own render wrapper, so the planted doors stand
         on the page when codex90 looks */
      const planted = await P.evaluate(() => {
        window.__v90plant = {};
        if (typeof _v90Render !== 'function') return 0;
        window.__v90was = _v90Render;
        _v90Render = function () {
          const out = window.__v90was.apply(this, arguments);
          try {
            const main = document.querySelector('#app main') || document.getElementById('app');
            const ul = document.createElement('ul');
            ul.innerHTML = '<li><button type="button" data-go="terroir">Terroir Atlas</button></li><li><button type="button" data-go="oldproducers">Producer Codex</button></li>';
            main.appendChild(ul);
            window.__v90plant[S.view] = (window.__v90plant[S.view] || 0) + 1;
          } catch (e) { }
          return out;
        };
        return 4;
      });
      const left = {};
      for (const v of ['home', 'library', 'more', 'worldmap']) {
        await go(P, { view: v, arg: '' });
        left[v] = await P.evaluate(() => document.querySelectorAll('#app [data-go="terroir"], #app [data-go="oldproducers"], #app #m-terroir').length);
        if (v === 'library') await shot(P, 'library');
        if (v === 'worldmap') await shot(P, 'atlas-root');
      }
      const plantedN = await P.evaluate(() => window.__v90plant);
      const kept = await P.evaluate(() => { S.view = 'more'; render(); return document.querySelectorAll('#v90-more-row').length; });
      await P.evaluate(() => { if (window.__v90was) _v90Render = window.__v90was; });
      check('no folded door on a main menu: a door to each folded room planted on Home, the Library, More and the Atlas root is off the page after the draw, the More row kept',
        planted >= 4 && ['home', 'library', 'more', 'worldmap'].every((v) => plantedN[v] >= 1 && left[v] === 0) && kept === 1, ok({ plantedN, left, kept }));

      /* Find now lives in More */
      await go(P, { view: 'more', arg: '' });
      await P.fill('#v66-in', 'terroir'); await wait(P, 500);
      const find = await P.evaluate(() => [...document.querySelectorAll('.v90-hit')].map((n) => ({ room: n.getAttribute('data-room'), t: n.textContent })));
      await shot(P, 'find-terroir');
      await P.fill('#v66-in', 'producer codex'); await wait(P, 500);
      const find2 = await P.evaluate(() => [...document.querySelectorAll('.v90-hit')].map((n) => n.getAttribute('data-room')));
      await P.evaluate(() => { const b = document.querySelector('.v90-hit'); if (b) b.click(); });
      await wait(P, 400);
      const found = await P.evaluate(() => S.view);
      check('Find finds each folded room in an Older rooms group, labelled an older room with its newer home, and its hit opens the room',
        find.length === 1 && find[0].room === 'terroir' && /An older room: .*Its newer home: The Wine Atlas/.test(find[0].t) && find2.join() === 'oldproducers' && found === 'oldproducers', ok({ find, find2, found }));

      /* the founding line */
      const lineOk = (got, f, noYear) => got === expectLine(f, noYear);
      const house = [];
      for (const [cid, key, cls] of HOUSES) {
        await P.evaluate((c) => v38Open(c), cid);
        await wait(P, 350);
        const r = await P.evaluate(() => ({ line: ((document.querySelector('#v90-found-house .v90-found-line') || {}).textContent || ''), src: document.querySelectorAll('#v90-found-house .v90-src li').length, dl: ((document.querySelector('.v38-body .v28-dl') || {}).textContent || '') }));
        r.ok = lineOk(r.line, FD[key], cls === 'differ') && r.src === (FD[key].sources || []).length && (cls === 'same' ? r.dl.indexOf('Founded') < 0 : r.dl.indexOf('Founded') >= 0);
        house.push([key, r]);
        await shot(P, 'founding-house-' + key);
      }
      const flags = [];
      for (const [id, cls] of FLAGS) {
        const key = await P.evaluate((x) => v90JoinKey('flag', x), id);
        if (!own(FD, key)) { flags.push([id, { ok: false, key }]); continue; }
        await go(P, { view: 'flagship', arg: id });
        await wait(P, 900);
        const r = await P.evaluate(() => ({ line: ((document.querySelector('#v90-found-flag .v90-found-line') || {}).textContent || ''), facts: ((document.querySelector('.v58-facts') || {}).textContent || '') }));
        r.ok = lineOk(r.line, FD[key], cls === 'differ') && (cls === 'same' ? r.facts.indexOf('Founded') < 0 : r.facts.indexOf('Founded') >= 0);
        flags.push([key, r]);
        await shot(P, 'founding-flagship-' + key);
      }
      await P.evaluate(() => v67OpenIndex('piper-heidsieck'));
      await wait(P, 500);
      const ix = await P.evaluate(() => ((document.querySelector('#v90-found-ix-piper-heidsieck .v90-found-line') || {}).textContent || ''));
      await shot(P, 'founding-index-piper');
      const all = await P.evaluate((keys) => keys.map((k) => [k, v90FoundLine(FOUNDING[k], false), v90FoundHtml(k, 'x', false) === '']), Object.keys(FD));
      const badAll = all.filter(([k, line, none]) => line !== expectLine(FD[k], false) || /undefined|by ,|by $|,\s*$|^,|\s{2}/.test(line) || none !== !expectLine(FD[k], false));
      check('the founding line drawn from the typed fields only: each empty part left out, nothing drawn where every part is empty, on three house pages, two flagship pages and an index row, the print replaced only where it said the same year',
        !badAll.length && house.every((x) => x[1].ok) && flags.every((x) => x[1].ok) && ix === expectLine(FD['piper-heidsieck'], false) && all.some((x) => x[2]), ok({ badAll: badAll.slice(0, 3), house, flags, ix }));
      await go(P, { view: 'videos', arg: '' });
      await shot(P, 'videos');
      const voiced = await P.evaluate(() => ({ v: V90.voiced, n: V90_VOICE.length, missed: V90.missed }));
      const living = livingTokens();
      const gone = [];
      voiced.v.forEach((x) => lost(x.was, x.now).forEach((w) => { if (!sell(w) && !britishOf(w, x.now) && !living.has(w)) gone.push(w); }));
      check('the Library\'s voice in the page: every change of V90_VOICE applied once where its old string stands, and what it takes away a selling word, a spelling made British or a living person\'s name',
        voiced.v.length === voiced.n && !voiced.missed.length && !gone.length && living.size > 100, ok({ n: voiced.v.length, of: voiced.n, missed: voiced.missed, gone }));
    }

    if (want('measure')) {
      const m = await M.measure(P);
      const rooms = (() => { try { return box((read(L) || '').split('/* =========== 1.')[0], ['V90_ROOMS']).V90_ROOMS || []; } catch (e) { return []; } })();
      const bad = [];
      rooms.forEach((r) => {
        if (FOLDS.indexOf(r.key) < 0) { bad.push(r.key + ': not a room the measure folds' + (r.view === 'flashcards' ? ' (Practise holds ' + m.practise.only + ' doors nowhere else)' : '')); return; }
        const rows = r.key === 'terroir' ? m.terroir.map((x) => ({ k: x.r, cover: x.cover, region: x.region, missing: x.missing })) : m.producerRows.map((x) => ({ k: x.p, cover: x.cover, region: x.ids.length > 0, missing: x.missing }));
        rows.forEach((x) => {
          if (!x.region) bad.push(r.key + ' ' + x.k + ': no newer home');
          else if (x.cover < M.COVER && (!own(BY_HAND, x.k) || BY_HAND[x.k] !== x.missing.join(' '))) bad.push(r.key + ' ' + x.k + ': ' + x.cover + ' missing ' + x.missing.join(' '));
        });
      });
      check('no room folded that holds a fact nowhere else: every row of each folded room repeats a newer room by the measure, three quarters of its words, or is a row the measure read by hand with the same missing words',
        rooms.length === FOLDS.length && m.terroirRows === 61 && m.producerRows.length === 75 && !bad.length, ok(bad.slice(0, 5)));
    }
    await go(P, { view: 'home', arg: '' });
    after0 = await level(P);
    await A.context.close();
  } finally {
    await browser.close();
  }
  check('over the walk the stored level never moved', before0 && after0 && after0.stored === before0.stored && after0.lv === before0.lv && (!beforeCold || (beforeCold.stored === before0.stored && beforeCold.lv === before0.lv)), ok({ before0, beforeCold, after0 }));
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const MUTATIONS = [
  ['the layer left out of index.html', 'index.html', '<script src="js/codex90.js?v=1"></script>\n', '', 'index.html loads js/data-founding.js and js/codex90.js', ['static']],
  ['the founding data left out of index.html', 'index.html', '<script src="js/data-founding.js?v=1"></script>\n', '', 'index.html loads js/data-founding.js and js/codex90.js', ['static']],
  ['the layer not in sw.js', 'sw.js', "  './js/codex90.js',\n", '', 'the layer in sw.js and CACHE moved', ['static']],
  ['the CACHE not moved', 'sw.js', "const CACHE = 'codex-v167';", "const CACHE = 'codex-v156';", 'the layer in sw.js and CACHE moved', ['static']],
  ['a dash in the layer', L, "  olderH: 'Older rooms',", "  olderH: 'Older rooms " + String.fromCharCode(0x2014) + "',", 'no dash', ['static']],
  ['a dash in the gate', G, 'No dash of any spelling in this file.', 'No dash ' + String.fromCharCode(0x2013) + ' of any spelling in this file.', 'no dash', ['static']],
  ['a dash in the build', BF, '/* build-founding: the typed founding facts', '/* build-founding ' + String.fromCharCode(45, 45) + ' the typed founding facts', 'no dash', ['static']],
  ['a dash in the data', F, '"note":"The year of the first sale of wine."', '"note":"The year ' + String.fromCharCode(0x2014) + ' of the first sale of wine."', 'no dash', ['static']],
  ['a dash in the measure', '.scripts/older-rooms/MEASURE.md', '# Older rooms: the measure (codex90)', '# Older rooms ' + String.fromCharCode(45) + ' the measure (codex90)', 'no dash', ['static']],
  ['a let in the layer', L, 'var V90 = { voiced: [], missed: [] };', 'let V90 = { voiced: [], missed: [] };', 'codex90.js declares with var and function only', ['static']],
  ['codex38 edited', 'js/codex38.js', 'function v38ProfileHtml(h, r) {', 'function v38ProfileHtml(h, r) { ', 'the published layers untouched', ['static']],
  ['data-maps.js edited', 'js/data-maps.js', "var MAP_ORPHANS = ['Virginia', 'Texas'];", "var MAP_ORPHANS = ['Virginia'];", 'the published layers untouched', ['static']],
  ['a wrapper added without the map', L, '/* =========== 4. the founding facts =========== */', "if (typeof v58Rec === 'function') {\n  var _v90Rec = v58Rec;\n  v58Rec = function () { return _v90Rec.apply(this, arguments); };\n}\n/* =========== 4. the founding facts =========== */", 'the wrap map', ['static']],
  ['the edition left undocumented', 'CLAUDE.md', '## Older rooms: the old rows folded, the founding typed (codex90', '## The old rows folded (codex90', 'the edition is documented', ['static']],
  ['a folded room\'s row deleted', 'js/reference.js', ' {r:"Constantia",cl:"Cool maritime",so:"Granite & sandstone",note:"Historic sweet Muscat; ocean on two sides"}]}', ' ]}', 'the folded rooms\' data kept whole', ['data']],
  ['a folded room\'s row shortened', 'js/reference.js', 'Iron-fisted, dense, immortal: decades before it unclenches', 'Iron-fisted, dense', 'the folded rooms\' data kept whole', ['data']],
  ['the founding file stale', F, '"note":"The year of the first sale of wine."', '"note":"The year of the first sale."', 'the founding file the build', ['data']],
  ['a living person in foundedBy', F, '"foundedBy":"the Jadot family"', '"foundedBy":"Marc Exemple"', 'no living person in foundedBy', ['data']],
  ['a founding fact with one source', F, ',{"title":"Wikipedia: Louis Jadot","url":"https://en.wikipedia.org/wiki/Louis_Jadot"}', '', 'every founding fact with two sources', ['data']],
  ['a voice change that drops a fact', L, "'The rocks and everything that grows in them'", "'The rocks'", 'every voice change keeps its facts', ['data']],
  ['a voice change not applied to reference.js', 'js/reference.js', 'Sherry-kissed, vinous, polarising', 'Sherry-kissed, vinous, polarizing', 'every voice change keeps its facts', ['data']],
  ['the Older rooms door missing from More', L, "if (typeof v32MoreHtml === 'function') {", "if (false && typeof v32MoreHtml === 'function') {", 'the Older rooms door in More', ['page']],
  ['the cold address block dropped', L, "/* =========== the cold address =========== */", "/* =========== the cold address =========== */\nif (false)", 'a cold load of #/v/olderrooms', ['page']],
  ['an old address not opening', L, "V32_PARENT.olderrooms = 'more'; V32_PARENT.oldproducers = 'olderrooms';", "V32_PARENT.olderrooms = 'more';", 'every old address opens its room whole', ['page']],
  ['an older room without its line', L, "  refView = function () { return v90Mark(_v90RefView.apply(this, arguments), 'terroir'); };", '  refView = function () { return _v90RefView.apply(this, arguments); };', 'every old address opens its room whole', ['page']],
  ['a folded door still on a main menu', L, "var V90_DOORS = ['[data-go=\"terroir\"]', '[data-go=\"oldproducers\"]', '#m-terroir'];", "var V90_DOORS = ['#m-terroir'];", 'no folded door on a main menu', ['page']],
  ['Find not finding the older rooms', L, '      if (rows.length) groups = groups.concat(', '      if (false) groups = groups.concat(', 'Find finds each folded room', ['page']],
  ['a founding line drawn from an empty field', L, "  var head = (year || by) ? [v90W('founded'), year, by ? v90W('by') + ' ' + by : ''].filter(Boolean).join(' ') : '';", "  var head = [v90W('founded'), year, v90W('by') + ' ' + by].join(' ');", 'the founding line drawn from the typed fields only', ['page']],
  ['a print replaced where its year differs', L, "  if (!yr || y !== yr) return 'differ';", "  if (!yr) return 'differ';", 'the founding line drawn from the typed fields only', ['page']],
  ['a voice change missed in the page', L, "  ['VIDEOS', 'Judging color and rim', 'Judging colour and rim'],", "  ['VIDEOS', 'Judging color and rims', 'Judging colour and rim'],", 'the Library\'s voice in the page', ['page']],
  ['a room folded that holds a fact nowhere else', 'js/reference.js', 'note:"Historic sweet Muscat; ocean on two sides"}', 'note:"Historic sweet Muscat; ocean on two sides"},\n {r:"Quorvalia Highlands",cl:"Zyxwine continental",so:"Plovarite",note:"Marrowfield gusts and brindlecove haze"}', 'no room folded that holds a fact nowhere else', ['measure']],
  ['Practise folded although it holds doors nowhere else', L, "var V90_ROOMS = [\n", "var V90_ROOMS = [\n  { key: 'practise', view: 'flashcards', name: 'Practise', holds: 'the decks', home: 'Home', homeView: 'home', homeLine: 'the decks', words: 'practise' },\n", 'no room folded that holds a fact nowhere else', ['measure']],
  ['the stored level moved', L, 'function v90PageHtml() {\n', "function v90PageHtml() {\n  try { localStorage.setItem('codexLevel', 'planted'); } catch (e) { }\n", 'over the walk the stored level never moved', ['page']],
  ['a page error', L, 'function v90Strip() {', "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v90Strip() {", 'no page error on the walk', ['page']]
];

D.mutate('check-codex90', run, MUTATIONS, root, 'CODEX90_MUTATION').catch((e) => { console.error(e); process.exit(1); });
