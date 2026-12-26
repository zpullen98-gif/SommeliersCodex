/* check-codex68: the gate of codex68, one grape page.

   node .scripts/check-codex68.js [Codex root]
   OOT_SHARED names the shared folder that holds the engine, the house pack and the printed
   list (default C:/Users/zpull/WorldTable/static/shared); PLAYWRIGHT_MODULE, or the
   playwright the machine resolves, drives a headless chromium with service workers blocked
   at 390 by 844. The tree is served from disk through Playwright routes; no owner browser,
   mark or store is touched. CODEX_SHOTS, when set, names a folder for screenshots.

   One check per rule of the layer, each named, and one mutation per check: a scratch copy
   of one file, held in memory and served in place of the shipped one, that breaks the rule.
   The rules: the layer wired after codex67, the worker moved; the voice and the chain's
   rules; one structure card with two labelled lines, "Medium plus" and never "Medium +";
   one region section by country, each region once; At our tables, served dishes only; five
   sticky chips, none to an empty section, in sight under Back; Present it at ten seconds; the root's find box
   (accents optional, word starts, the level never changed, "sangiovese" in one tap) and its
   one Grape cards door; a grape page drawn cold keeping its house sections. */
'use strict';
const fs = require('node:fs'), path = require('node:path');
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
const SHOTS = process.env.CODEX_SHOTS || '';
function loadPlaywright() {
  const tries = [process.env.PLAYWRIGHT_MODULE, 'playwright', 'C:/Users/zpull/WorldTable/node_modules/playwright'].filter(Boolean);
  for (const t of tries) { try { return require(t); } catch (e) { } }
  throw new Error('no playwright: set PLAYWRIGHT_MODULE');
}
const { chromium } = loadPlaywright();
const WRAPMAP = require(path.join(__dirname, 'wrap-map.cjs'));
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
const WALK = ['sangiovese', 'chardonnay', 'pinot-noir', 'malbec', 'aligote'];

function voiceProblems(s) {
  const out = [];
  if (s.indexOf(String.fromCharCode(0x2014)) >= 0) out.push('a long dash');
  if (s.indexOf(String.fromCharCode(0x2013)) >= 0) out.push('an en dash');
  if (/\x20-{1,2}\x20/.test(s)) out.push('a spaced hyphen');
  if (/[^-]-{2}[^-\w(]/.test(s.replace(/var\(-{2}[\w-]+\)/g, ''))) out.push('a double hyphen');
  return out;
}

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const want = (p) => !parts || parts.indexOf(p) >= 0;

  if (want('static')) {
    const index = read('index.html'), sw = read('sw.js'), src = read('js/codex68.js');
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    check('index.html loads js/codex68.js once with ?v=, straight after codex67.js and before boot.js',
      index.split('js/codex68.js?v=').length === 2 && at('codex68.js') === at('codex67.js') + 1 && at('boot.js') > at('codex68.js'));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    const swAt = (f) => sw.indexOf("'./js/" + f + "'");
    check('sw.js is codex-v134 or later and lists ./js/codex68.js once, after ./js/codex67.js',
      cache >= 134 && sw.split("'./js/codex68.js'").length === 2 && swAt('codex68.js') > swAt('codex67.js'), 'codex-v' + cache);
    check('codex68.js and this gate: no dash of any spelling', voiceProblems(src).length === 0 && voiceProblems(read('.scripts/check-codex68.js')).length === 0, voiceProblems(src).join(', '));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''");
    check('codex68.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var _v68\w+ = (\w+);/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      if (!new RegExp("^\\s*if \\(typeof " + m[1] + " === 'function'\\) \\{\\s*$").test(lines[i-1] || '')) unguarded.push(m[1]);
    });
    check('codex68.js edits no earlier layer: every wrapper (' + wraps.length + ') is typeof guarded, the guard on the line above it', wraps.length >= 1 && unguarded.length === 0, unguarded.join(', '));
    const words = (function () { const m = /var V68_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wordProblems = words.split('\n').map(voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex68 shows is V68_WORDS\'s, in the voice of the house', words.length > 0 && wordProblems.length === 0 && !/\b(best|finest|greatest|perfect|ultimate|legendary|iconic)\b/i.test(words) && !/Medium \+/.test(words), wordProblems.join('; '));
    const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
  }
  if (parts && parts.length === 1 && parts[0] === 'static') return results;

  const browser = await chromium.launch({ headless: true });
  const errors = [];
  try {
    async function device(hash) {
      const context = await browser.newContext({ serviceWorkers: 'block', viewport: { width: 390, height: 844 }, timezoneId: 'America/New_York' });
      await context.route('**/*', async (route) => {
        const url = new URL(route.request().url());
        if (url.origin !== 'http://codex.test') return route.fulfill({ status: 404, body: '' });
        const isShared = url.pathname.startsWith('/shared/'), dir = isShared ? shared : root, prefix = isShared ? '/shared/' : '/codex/';
        if (!url.pathname.startsWith(prefix)) return route.fulfill({ status: 404, body: '' });
        const rel = decodeURIComponent(url.pathname.slice(prefix.length)) || 'index.html';
        const file = path.resolve(dir, rel);
        if (!file.startsWith(dir + path.sep)) return route.fulfill({ status: 404, body: '' });
        let body;
        if (!isShared && Object.prototype.hasOwnProperty.call(over, rel)) body = Buffer.from(over[rel]);
        else if (fs.existsSync(file) && fs.statSync(file).isFile()) body = fs.readFileSync(file);
        else return route.fulfill({ status: 404, body: '' });
        if (!isShared && rel === 'index.html' && !body.toString().includes('../shared/oot-house.js')) body = Buffer.from(body.toString().replace('<script src="js/data-questions.js', '<script src="../shared/oot-house.js"></script><script src="../shared/oot-house-ui.js"></script>\n<script src="js/data-questions.js'));
        return route.fulfill({ contentType: mime[path.extname(file)] || 'application/octet-stream', body });
      });
      const page = await context.newPage();
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto('http://codex.test/codex/?nosw' + (hash || '#/'));
      await page.waitForFunction(() => typeof V32 !== 'undefined' && V32.booted && typeof v32HasHouse === 'function' && v32HasHouse(), null, { timeout: 60000 });
      await page.evaluate(() => Promise.resolve(typeof V27_BOOT_PACK !== 'undefined' ? V27_BOOT_PACK : null).then(() => 1, () => 1));
      await page.waitForTimeout(250);
      return { context, page };
    }
    const go = async (page, hash) => { await page.evaluate((h) => v32Go(v32Parse(h), 'push'), hash); await page.waitForTimeout(250); };
    const shot = async (page, name) => { if (shots) { fs.mkdirSync(shots, { recursive: true }); await page.screenshot({ path: path.join(shots, name + '.png'), fullPage: false }); } };
    const ok = (o) => JSON.stringify(o).slice(0, 600);

    if (want('page')) {
      const A = await device(); const P = A.page;
      const cards = [], regions = [], chips = [], tables = [];
      for (const slug of WALK) {
        await go(P, '#/v/grape/' + slug);
        await P.waitForTimeout(150);
        if (slug !== 'aligote') await shot(P, 'grape-' + slug);
        cards.push(await P.evaluate((s) => {
          const c = document.querySelectorAll('#view #v68-structure');
          const one = c[0];
          const text = one ? one.textContent : '';
          return { s, n: c.length, dt: one ? [...one.querySelectorAll('dt')].map((x) => x.textContent) : [], own: ((document.getElementById('v68-own') || {}).textContent || '').length, court: (document.getElementById('v68-court') || {}).textContent || '',
            plus: /Medium\s*\+|\+/.test(text), spaced: /\s-\s/.test(text), reads: v53ReadsOf(s).length, profileOpen: !!(document.getElementById('v53-gs-profile') || {}).open };
        }, slug));
        regions.push(await P.evaluate((s) => {
          const sec = document.querySelectorAll('#view #v68-regions');
          const places = [...document.querySelectorAll('#v68-regions [data-v68place]')].map((b) => b.getAttribute('data-v68place'));
          const countries = [...document.querySelectorAll('#v68-regions h4.v68-country')].map((h) => h.textContent);
          const ix = v39Index();
          const want = v53GrapeFind(s).targets.filter((t) => v39Find(t) || v39Country(t)).map((t) => (v39Find(t) ? 'region:' : 'country:') + t);
          const oldShown = [...document.querySelectorAll('#v53-gs-regions .v39-body > h4')].filter((h) => (h.textContent === 'Region articles' || h.textContent === 'Countries') && !h.hidden).length;
          return { s, n: sec.length, places: places.length, unique: new Set(places).size, countries, sorted: countries.every((c, i) => i === 0 || countries[i-1].localeCompare(c) < 0), all: want.every((w) => places.indexOf(w) >= 0) && places.length === want.length, oldShown };
        }, slug));
        tables.push(await P.evaluate((s) => {
          const W = v60Whole(function () { return v28House(); });
          const h = v28House();
          const ids = {};
          v64GrapeWines(h, s).forEach((w) => { ids[w.id] = 1; });
          const want = W.dishes.filter((d) => !v60IsPast(d)).filter((d) => { const p = v64Pairing(d); if (!p) return false; const all = [p.wineId, p.secondId].concat(Object.keys(p.bottles || {}).map((k) => p.bottles[k] && p.bottles[k].wineId)); return all.some((id) => id && ids[id] && v64Wine(h, id)); }).map((d) => d.id);
          const drawn = [...document.querySelectorAll('#v68-tables [data-v64="dish"]')].map((b) => b.getAttribute('data-id'));
          const past = drawn.filter((id) => { const d = W.dishes.find((x) => x.id === id); return !d || v60IsPast(d); });
          const sec = document.getElementById('v68-tables');
          return { s, want: want.length, drawn: drawn.length, same: want.slice().sort().join() === drawn.slice().sort().join(), past, beside: !sec || (sec.previousElementSibling && sec.previousElementSibling.id === 'v64-grape') };
        }, slug));
        chips.push(await P.evaluate(() => {
          const nav = document.getElementById('v68-chips');
          const list = nav ? [...nav.querySelectorAll('[data-v68="jump"]')].map((b) => b.getAttribute('data-to')) : [];
          const filled = (id) => { const n = document.getElementById(id); if (!n) return false; const box = n.tagName === 'H3' ? n.parentNode : n; const hd = box.querySelector('h3'); return box.textContent.trim().length > (hd ? hd.textContent.trim().length : 0); };
          const all = ['v68-structure', 'v57-table-h', 'v64-grape', 'v68-tables', 'v68-regions'];
          return { list, bad: list.filter((id) => !filled(id)), missing: all.filter((id) => filled(id) && list.indexOf(id) < 0), sticky: nav ? getComputedStyle(nav).position : '', oldHidden: !!(document.querySelector('#view nav.v53-steps') || {}).hidden };
        }));
      }
      /* every grape of the 75: At our tables holds served dishes alone */
      const every = await P.evaluate(() => { const W = v60Whole(function () { return v28House(); }); const bad = []; let n = 0; v53GrapeOrder().all.forEach((r) => { v68TablesFor(r.slug).forEach((x) => { n++; const d = W.dishes.find((y) => y.id === x.dish.id); if (!d || v60IsPast(d)) bad.push(r.slug + ':' + x.dish.name); }); }); const names = {}; v53GrapeOrder().all.forEach((r) => v68TablesFor(r.slug).forEach((x) => { names[x.dish.name] = 1; })); return { n, bad: bad.slice(0, 5), served: ['Agnolotti del Plin', 'Lamb Shank en Cro\u00fbte', 'Cherries Jubilee', 'The Snickers'].filter((x) => names[x]) }; });
      const sg = cards.find((c) => c.s === 'sangiovese'), al = cards.find((c) => c.s === 'aligote');
      check('the structure card: one a page, two labelled lines, the grape\'s own and the Court\'s grid as examined, "Medium plus" and never "Medium +", the old section folded',
        cards.every((c) => c.n === 1 && c.dt.join('|') === 'The grape|The Court\'s grid, as examined' && c.own > 20 && !c.plus && !c.spaced && !c.profileOpen) && /Medium plus/.test(sg.court) && al.reads === 0 && /Not one of the Court/.test(al.court), ok(cards));
      check('the regions: one section a page, by country in order, every region and country the join names, each once, the old lists hidden',
        regions.every((r) => r.n === 1 && r.places > 0 && r.unique === r.places && r.sorted && r.all && r.oldShown === 0), ok(regions));
      check('At our tables: every served dish whose pairing names one of the grape\'s wines on our list, beside On our list, and a past dish never (Agnolotti del Plin, Lamb Shank en Cro\u00fbte, Cherries Jubilee and The Snickers served)',
        tables.every((t) => t.same && t.past.length === 0 && t.beside) && tables.find((t) => t.s === 'chardonnay').drawn > 0 && every.n > 0 && every.bad.length === 0 && every.served.length === 4, ok({ tables, every }));
      /* codex68's own five: codex83 adds a chip after Structure for each grape tier section it draws (codex83, 26 December 2026) */
      const own = (c) => c.list.filter((id) => !/^v83-/.test(id));
      check('five sticky chips: each lands on a section drawn and filled, every filled section has its chip, and a chip whose section is empty is not drawn',
        chips.every((c) => c.bad.length === 0 && c.missing.length === 0 && c.sticky === 'sticky' && c.oldHidden && c.list.length >= 3) && own(chips[1]).length === 5 && own(chips[3]).length < 5, ok(chips));
      /* the chip lands under the sticky row */
      await go(P, '#/v/grape/chardonnay');
      await P.evaluate(() => document.querySelector('#v68-chips [data-to="v68-regions"]').click()); await P.waitForTimeout(250);
      await shot(P, 'chardonnay-regions');
      const landed = await P.evaluate(() => { const b = document.querySelector('.v32back').getBoundingClientRect(), c = document.getElementById('v68-chips').getBoundingClientRect(), t = document.getElementById('v68-regions').getBoundingClientRect(); return { back: Math.round(b.bottom), chips: [Math.round(c.top), Math.round(c.bottom)], target: Math.round(t.top) }; });
      check('the chips stay in sight: a jump lands its section under the sticky chips, the chips under Back', landed.chips[0] >= landed.back-1 && landed.target >= landed.chips[1]-1 && landed.target < 400, ok(landed));
      await A.context.close();
    }

    if (want('present')) {
      const A = await device(); const P = A.page;
      await go(P, '#/v/grape/sangiovese');
      await P.evaluate(() => document.getElementById('v68-present').click()); await P.waitForTimeout(300);
      const v = await P.evaluate(() => ({ view: S.view, arg: v32Arg('grapepresent') }));
      const card0 = await P.evaluate(() => (document.querySelector('.v57-pcard') || {}).innerText || '');
      await P.evaluate(() => document.getElementById('v68-clockgo').click());
      const start = await P.evaluate(() => (document.getElementById('v65-left') || {}).textContent || '');
      await shot(P, 'present-clock');
      await P.waitForTimeout(1100);
      const later = await P.evaluate(() => (document.getElementById('v65-left') || {}).textContent || '');
      await P.evaluate(() => document.getElementById('v57-reveal').click()); await P.waitForTimeout(300);
      const shown = await P.evaluate(() => ({ ten: ((document.querySelector('#v68-ten .v68-ten') || {}).textContent || ''), want: v57T('sangiovese').lines.s10, fold: !!document.querySelector('details.v68-longer:not([open]) section.v57-ptable'), mark: !!document.getElementById('v57-mark-yes') }));
      await shot(P, 'present-shown');
      const card1 = await P.evaluate(() => (document.querySelector('.v57-pcard') || {}).innerText || '');
      const noLong = card0.length > 0 && !/forty.five/i.test(card0) && !/forty.five/i.test(card1);
      check('Present it at ten seconds: the grape page\'s door, a countdown from ten, the ten second line shown and the longer lines folded',
        v.view === 'grapepresent' && v.arg === 'sangiovese' && start === '10 seconds' && later === '9 seconds' && shown.ten === shown.want && shown.fold && shown.mark && noLong, ok({ v, start, later, shown, noLong }));
      await A.context.close();
    }

    if (want('root')) {
      const A = await device(); const P = A.page;
      await go(P, '#/v/grapes');
      const hits = async (q) => { await P.fill('#v68-q', q); await P.waitForTimeout(120); return P.evaluate(() => [...document.querySelectorAll('#v68-hits [data-v68="grape"]')].map((b) => b.getAttribute('data-slug'))); };
      const finds = {};
      for (const q of ['albarino', 'gruner', 'GRÜNER', 'vese', 'cab sauv', 'pinot']) finds[q] = await hits(q);
      const rows = await P.evaluate(() => document.querySelectorAll('#view button[data-go="grape"]').length);
      check('the root\'s find box: accents optional, words read at their start, the short forms read, the list of 75 kept below',
        finds.albarino.join() === 'albarino' && finds.gruner.join() === 'gruner-veltliner' && finds['GRÜNER'].join() === 'gruner-veltliner' && finds.vese.length === 0 && finds['cab sauv'].join() === 'cabernet-sauvignon' && finds.pinot.length >= 3 && rows === 75, ok({ finds, rows }));
      const door = await P.evaluate(() => { const d = document.querySelectorAll('#view details#v68-cards'); const one = d[0]; const decks = [...document.querySelectorAll('#view [data-deck^="grapes"], #view #v57-door-cards')]; return { n: d.length, open: one ? one.open : null, inside: decks.filter((b) => one && one.contains(b)).length, all: decks.length, line: one ? one.querySelector('summary').textContent : '' }; });
      check('one Grape cards door on the root: every deck folded under it, none left outside',
        door.n === 1 && door.open === false && door.all >= 5 && door.inside === door.all && /^Grape cards/.test(door.line), ok(door));
      await shot(P, 'root-cards');
      /* the level, before and after a find and a tap */
      const lv = await P.evaluate(() => activeLevel);
      await hits('nebb');
      await P.evaluate(() => document.querySelector('#v68-hits [data-v68="grape"]').click()); await P.waitForTimeout(300);
      const lv2 = await P.evaluate(() => ({ lv: activeLevel, view: S.view, arg: v32Arg('grape') }));
      check('a hit never changes the level: a find and a tap open the grape and leave the level as it was',
        lv2.lv === lv && lv2.view === 'grape' && lv2.arg === 'nebbiolo', ok({ lv, lv2 }));
      await go(P, '#/v/grapes');
      const one = await hits('sangiovese');
      await shot(P, 'root-find-sangiovese');
      if (one.length) { await P.evaluate(() => document.querySelector('#v68-hits [data-v68="grape"]').click()); await P.waitForTimeout(300); }
      const at = await P.evaluate(() => ({ view: S.view, arg: v32Arg(S.view), hash: location.hash }));
      check('"sangiovese" from the root\'s find box in one tap: one hit, and the tap opens its page at its own address',
        one.join() === 'sangiovese' && at.view === 'grape' && at.arg === 'sangiovese' && at.hash === '#/v/grape/sangiovese', ok({ one, at }));
      await A.context.close();
    }

    if (want('cold')) {
      const cold = [];
      for (const h of ['#/v/grape/chardonnay', '#/v/grapes', '#/v/grapepresent/sangiovese']) {
        const B = await device(h);
        await B.page.waitForTimeout(400);
        cold.push(await B.page.evaluate(() => ({ view: S.view, hash: location.hash, list: !!document.getElementById('v64-grape'), tables: !!document.getElementById('v68-tables'), card: !!document.getElementById('v68-structure'), find: !!document.getElementById('v68-find'), clock: !!document.getElementById('v68-clock') })));
        if (h === '#/v/grape/chardonnay') await shot(B.page, 'cold-chardonnay');
        await B.context.close();
      }
      check('a grape page drawn cold keeps its house sections, and the old addresses keep opening cold: #/v/grape/chardonnay, #/v/grapes, #/v/grapepresent/sangiovese',
        cold[0].view === 'grape' && cold[0].hash === '#/v/grape/chardonnay' && cold[0].list && cold[0].tables && cold[0].card && cold[1].view === 'grapes' && cold[1].find && cold[2].view === 'grapepresent' && cold[2].clock, ok(cold));
    }
  } finally {
    await browser.close();
  }
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const L = 'js/codex68.js';
const MUTATIONS = [
  ['the tag left out of index.html', 'index.html', '<script src="js/codex68.js?v=1"></script>\n', '', 'index.html loads js/codex68.js', ['static']],
  ['the worker left at codex-v133', 'sw.js', "const CACHE = 'codex-v150';", "const CACHE = 'codex-v133';", 'sw.js is codex-v134 or later', ['static']],
  ['a dash in the words', L, "  cRegions: 'Regions',", "  cRegions: 'Regions " + String.fromCharCode(0x2014) + " all',", 'codex68.js and this gate: no dash', ['static']],
  ['a let in the layer', L, "var V68_HITS = 8;", "let V68_HITS = 8;", 'codex68.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof render === 'function') {\n  var _v68Render", "if (true) {\n  var _v68Render", 'codex68.js edits no earlier layer', ['static']],
  ['a judging word', L, "  regionsH: 'Where it grows',", "  regionsH: 'Where it grows finest',", 'every word codex68 shows', ['static']],
  ['a wrapper added without the map', L, "if (typeof render === 'function') {\n  var _v68Render", "if (typeof v29Close === 'function') {\n  var _v68Close = v29Close;\n  v29Close = function () { return _v68Close.apply(this, arguments); };\n}\nif (typeof render === 'function') {\n  var _v68Render", 'the wrap map', ['static']],
  ['"Medium +" drawn', L, "  t = t.replace(/\\b(Medium|Med)\\s*\\+(?=\\s|$|[,.;)])/g, 'Medium plus')", "  t = t.replace(/\\b(Medium|Med)\\s*\\+(?=\\s|$|[,.;)])/g, 'Medium +')", 'the structure card', ['page']],
  ['a region drawn twice', L, "    if (a) by[gname].places.push({ arg: 'region:' + t, name: v68Str(a.name) || t, c: 1 });", "    if (a) { by[gname].places.push({ arg: 'region:' + t, name: v68Str(a.name) || t, c: 1 }); by[gname].places.push({ arg: 'region:' + t, name: v68Str(a.name) || t, c: 1 }); }", 'the regions', ['page']],
  ['a past dish under At our tables', L, "  (Array.isArray(h.dishes) ? h.dishes : []).filter(v68Served).forEach(", "  (Array.isArray(h.dishes) ? h.dishes : []).forEach(", 'At our tables', ['page']],
  ['a chip to no section', L, "  var chips = V68_CHIPS.filter(function (c) { return v68Filled(doc, c[0]); });", "  var chips = V68_CHIPS.slice();", 'five sticky chips', ['page']],
  ['the chips behind Back', L, "    if (top > 0) nav.style.top = top + 'px';", "    void top;", 'the chips stay in sight', ['page']],
  ['the countdown not ten', L, "var V68_SECS = 10;", "var V68_SECS = 20;", 'Present it at ten seconds', ['present']],
  ['the forty five second ask left showing', L, "  if (ask) ask.hidden = true;\n", '', 'Present it at ten seconds', ['present']],
  ['accents required by the find box', L, "  return ' ' + v68Fold(names.join(' ')) + ' ';", "  return ' ' + names.join(' ').toLowerCase().replace(/[^a-z0-9\\u00c0-\\u024f]+/g, ' ') + ' ';", 'the root\'s find box', ['root']],
  ['the cards door not drawn', L, "  v68After(find, door);", "  void door;", 'one Grape cards door', ['root']],
  ['a level changed by the find box', L, "    if (slug && typeof v32Go === 'function') v32Go({ view: 'grape', arg: slug }, 'push');", "    if (typeof applyLevel === 'function') applyLevel(activeLevel === 'master' ? 'intro' : 'master', true);\n    if (slug && typeof v32Go === 'function') v32Go({ view: 'grape', arg: slug }, 'push');", 'a hit never changes the level', ['root']],
  ['"sangiovese" not reached in one tap', L, "    if (slug && typeof v32Go === 'function') v32Go({ view: 'grape', arg: slug }, 'push');", "    if (slug && typeof v32Go === 'function') v32Go({ view: 'grapes' }, 'push');", '"sangiovese" from the root\'s find box in one tap', ['root']],
  ['a cold grape page left without the house', L, "V61_BOOT.drew.grape = true;", "V61_BOOT.drew.grape = false;", 'a grape page drawn cold', ['cold']],
  ['a page error', L, "function v68Input(ev) {", "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v68Input(ev) {", 'no page error on the walk', ['root']]
];

(async () => {
  const shipped = await run({}, null, SHOTS);
  let failed = 0;
  shipped.forEach((r) => { console.log((r.pass ? '  ok    ' : '  FAIL  ') + r.name + (r.pass ? '' : '  :: ' + r.detail)); if (!r.pass) failed++; });
  console.log('');
  console.log('the mutations (codex68)');
  let caught = 0;
  const only = process.env.CODEX68_MUTATION || '';
  const names = new Set(shipped.map((r) => r.name));
  const covered = new Set();
  for (const [what, rel, from, to, name, parts] of MUTATIONS) {
    if (only && !only.split('|').some((w) => what.indexOf(w) >= 0)) continue;
    const orig = fs.readFileSync(path.join(root, rel), 'utf8');
    if (orig.indexOf(from) < 0) { console.log('  FAIL  ' + what + ': its text is not in ' + rel); failed++; continue; }
    let res;
    try { res = await run({ [rel]: orig.split(from).join(to) }, parts, ''); }
    catch (e) { res = [{ name: 'the run', pass: false, detail: e.message }]; }
    const hit = res.filter((r) => !r.pass && r.name.indexOf(name) === 0);
    if (hit.length) { caught++; covered.add(name); console.log('  ok    ' + what + ': caught by "' + hit[0].name.slice(0, 90) + '"'); }
    else { failed++; console.log('  FAIL  ' + what + ': not caught by a check named "' + name + '"' + (res.length === 1 && res[0].name === 'the run' ? ' (' + res[0].detail.split('\n')[0] + ')' : '') + ' ' + res.filter((r) => !r.pass).map((r) => r.name.slice(0, 40)).join('; ')); }
  }
  if (!only) {
    const bare = [...names].filter((n) => ![...covered].some((c) => n.indexOf(c) === 0));
    if (bare.length) { failed++; console.log('  FAIL  a check no mutation catches: ' + bare.join(' | ')); }
  }
  console.log('');
  console.log('check-codex68: ' + shipped.filter((r) => r.pass).length + ' of ' + shipped.length + ' checks, ' + caught + ' of ' + MUTATIONS.length + ' mutations caught by name' + (failed ? ', ' + failed + ' FAILED' : ''));
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
