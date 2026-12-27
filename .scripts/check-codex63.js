/* check-codex63: the gate of codex63, the rest of true tonight, the memo, the backup, the Court's schedule.

   node .scripts/check-codex63.js [Codex root]
   OOT_SHARED names the shared folder that holds the engine and the house pack
   (default C:/Users/zpull/WorldTable/static/shared); PLAYWRIGHT_MODULE, or the
   playwright the machine resolves, drives a headless chromium with service
   workers blocked at 390 by 844. The tree is served from disk through
   Playwright routes; no owner browser, mark or store is touched. CODEX_SHOTS,
   when set, names a folder for screenshots of the rooms, the Library, the CMS
   tab and the backup page.

   One check per rule of the layer, each named, and one mutation per check:
   a scratch copy of one file, held in memory and served in place of the
   shipped one, that breaks the rule. The gate passes when every check passes
   on the shipped tree and every mutation fails the check it names. */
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
const PACK_REL = 'packs/brennans-new-orleans.v1.oothouse.json';

function voiceProblems(s) {
  const out = [];
  if (s.indexOf(String.fromCharCode(0x2014)) >= 0) out.push('a long dash');
  if (s.indexOf(String.fromCharCode(0x2013)) >= 0) out.push('an en dash');
  if (/\x20-{1,2}\x20/.test(s)) out.push('a spaced hyphen');
  if (/[^-]--[^-\w(]/.test(s.replace(/var\(--[\w-]+\)/g, ''))) out.push('a double hyphen');
  for (const ch of s) { const c = ch.codePointAt(0); if (c >= 0x2190) { out.push('a mark at or above U+2190'); break; } }
  return out;
}

async function run(over, onlyStatic, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);

  /* --- the static rules --- */
  const index = read('index.html'), sw = read('sw.js'), src = read('js/codex63.js');
  const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
  check('index.html loads js/codex63.js once with ?v=, after codex62.js and before boot.js',
    index.split('js/codex63.js?v=').length === 2 && scripts.indexOf('codex63.js') === scripts.indexOf('codex62.js') + 1 && scripts.indexOf('boot.js') > scripts.indexOf('codex63.js'));
  const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
  check('sw.js is codex-v128 or later and lists ./js/codex63.js once, after ./js/codex62.js',
    cache >= 128 && sw.split("'./js/codex63.js'").length === 2 && sw.indexOf("'./js/codex63.js'") > sw.indexOf("'./js/codex62.js'"), 'codex-v' + cache);
  const gates = fs.readdirSync(path.join(root, '.scripts')).filter((f) => /^check-[\w-]+\.c?js$/.test(f) && f !== 'check-codex63.js');
  const chainBad = gates.filter((f) => /'codex62\.js'\s*\]?\s*(?::\s*\[\s*\]\s*)?,\s*\[?\s*'boot\.js'/.test(read(path.join('.scripts', f))));
  const lib = read('.scripts/lib/chain.cjs') || '';
  check('the chain rule: lib/chain.cjs reads the chain from index.html, and no gate lists codex62.js then boot.js', /module\.exports = \{ files, after, tail \}/.test(lib) && chainBad.length === 0, chainBad.join(', '));
  check('codex63.js: no dash of any spelling, nothing at or above U+2190', voiceProblems(src).length === 0, voiceProblems(src).join(', '));
  const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''");
  check('codex63.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
  const lines = src.split('\n');
  const wraps = [], unguarded = [];
  lines.forEach((l, i) => {
    const m = /^\s*var _v63\w+ = (\w+);/.exec(l);
    if (!m) return;
    wraps.push(m[1]);
    if (!new RegExp("^\\s*if \\(typeof " + m[1] + " === 'function'\\) \\{\\s*$").test(lines[i - 1] || '')) unguarded.push(m[1]);
  });
  check('codex63.js edits no earlier layer: every wrapper (' + wraps.length + ') is typeof guarded, the guard on the line above it', wraps.length >= 30 && unguarded.length === 0, unguarded.join(', '));
  const words = (function () { const m = /var V63_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
  const wordProblems = words.split('\n').map(voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
  check('every word codex63 shows is V63_WORDS\'s, in the voice of the house', words.length > 0 && wordProblems.length === 0, wordProblems.join('; '));
  check('codex63.js names nobody', !/Lizzy/.test(src));
  const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
  check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
  /* every key a layer declares or writes by name, in V63_STORE */
  const store = (function () { const m = /var V63_STORE = (\{[\s\S]*?\n\});/.exec(src); try { return m ? Function('return ' + m[1])() : null; } catch (e) { return null; } })();
  const known = store ? Object.assign({}, store.stats, store.carried, store.device, store.house, store.session) : {};
  const declared = {};
  const chainFiles = (function () { try { return require(path.join(__dirname, 'lib', 'chain.cjs')).files(root); } catch (e) { return []; } })();
  chainFiles.forEach((f) => {
    const t = read(path.join('js', f));
    if (t == null || f === 'codex63.js') return;
    t.split('\n').forEach((l) => {
      if (!/setItem\(|^\s*var [A-Z0-9_]+(_KEY|_BASE|_SLOT)\s*=/.test(l)) return;
      for (const m of l.matchAll(/'((?:oot[-.]|codex)[\w.-]*)'/g)) declared[m[1]] = f;
    });
  });
  /* a later layer that carries its own slot names it into V63_STORE.carried by its declared constant (codex85, 27 December 2026) */
  chainFiles.forEach((f) => {
    const t = read(path.join('js', f));
    if (t == null || f === 'codex63.js') return;
    for (const m of t.matchAll(/^\s*var ([A-Z0-9_]+_SLOT) = '((?:oot[-.]|codex)[\w.-]*)';/gm)) if (t.indexOf('V63_STORE.carried[' + m[1] + '] = ') >= 0) known[m[2]] = 'carried by ' + f;
  });
  const unknown = Object.keys(declared).filter((k) => !Object.prototype.hasOwnProperty.call(known, k));
  check('every storage key the Codex declares or writes by name (' + Object.keys(declared).length + ') is in V63_STORE, carried, device, house, session or the stats', !!store && Object.keys(declared).length >= 15 && unknown.length === 0, unknown.join(', '));
  if (onlyStatic) return results;

  /* --- the drawn rules, in a browser --- */
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  try {
    async function device() {
      const context = await browser.newContext({ serviceWorkers: 'block', viewport: { width: 390, height: 844 }, timezoneId: 'America/New_York' });
      await context.addInitScript(() => {
        window.__keys = {};
        try {
          const set = Storage.prototype.setItem;
          Storage.prototype.setItem = function (k, v) { try { window.__keys[(this === window.sessionStorage ? 's:' : 'l:') + k] = 1; } catch (e) { } return set.apply(this, arguments); };
        } catch (e) { }
      });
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
      return { context, page };
    }
    const booted = (page) => page.waitForFunction(() => typeof V32 !== 'undefined' && V32.booted && typeof v32HasHouse === 'function' && v32HasHouse(), null, { timeout: 45000 });
    const settled = async (page) => { await page.evaluate(() => Promise.resolve(typeof V27_BOOT_PACK !== 'undefined' ? V27_BOOT_PACK : null).then(() => 1, () => 1)); await page.waitForTimeout(150); };
    const go = async (page, hash) => { await page.evaluate((h) => v32Go(v32Parse(h), 'push'), hash); await page.waitForTimeout(150); };
    const shot = async (page, name, full) => { if (shots) { fs.mkdirSync(shots, { recursive: true }); await page.screenshot({ path: path.join(shots, name + '.png'), fullPage: !!full }); } };

    const A = await device();
    const P = A.page;
    await P.goto('http://codex.test/codex/?nosw#/');
    await booted(P); await settled(P);
    await go(P, '#/');
    await shot(P, 'home');

    /* ---------- A1. the whole list ---------- */
    await go(P, '#/v/brennans');
    await shot(P, 'brennans-wine-list');
    const door = await P.evaluate(() => (document.querySelector('#view [data-v28="fulllist"] .v60-wholename') || {}).textContent || '');
    await P.click('#view [data-v28="fulllist"]'); await P.waitForTimeout(200);
    const head = await P.evaluate(() => (document.querySelector('#view h2') || {}).textContent || '');
    await P.fill('#v29-q', 'berres'); await P.waitForTimeout(200);
    const parent = await P.evaluate(() => JSON.stringify(v32ParentRoute()));
    await P.evaluate(() => v32Back()); await P.waitForTimeout(200);
    await P.click('#view [data-v28="fulllist"]'); await P.waitForTimeout(200);
    const again = await P.evaluate(() => ({ q: document.querySelector('#v29-q').value, st: v29State().q }));
    await go(P, '#/v/housereference');
    const refRow = await P.evaluate(() => { const b = document.querySelector('#view [data-v32="fullwine"] .v25row-name'); return b ? b.textContent : ''; });
    check('the whole list has one name: its door, its head and the House reference row read The whole list',
      /^The whole list/.test(door) && head === 'The whole list' && refRow === door, JSON.stringify({ door, head, refRow }));
    check('a door opens the whole list afresh, with no leftover search', again.q === '' && again.st === '', JSON.stringify(again));
    check('the whole list\'s parent is the Wine list', parent === JSON.stringify({ view: 'brennans' }), parent);

    /* ---------- A2. a line naming a dish off the menu ---------- */
    const off = await P.evaluate(() => {
      const H = v28House();
      const names = v63OffNames(H);
      let flagged = 0, cards = 0, unflagged = [];
      H.wines.filter((w) => !v60IsPast(w)).forEach((w) => {
        const d = document.createElement('div'); d.innerHTML = v28CardHtml(w.id);
        const fl = d.querySelectorAll('.v63-off').length;
        if (fl) { cards++; flagged += fl; }
        d.querySelectorAll('p, li').forEach((b) => { if (b.querySelector('p, li') || b.querySelector('.v63-off')) return; const t = b.textContent.toLowerCase(); if (names.some((n) => t.indexOf(n) >= 0)) unflagged.push(w.name + ': ' + t.slice(0, 60)); });
      });
      /* no served wine's line names a past dish in this edition, so one is made to, in memory, and Say the pour must drop that length alone */
      const C = v27Current(); const live = C.wines.find((w) => !v60IsPast(w) && w.lines && w.lines.value && w.lines.value.s10);
      const pastName = C.dishes.find((d) => v60IsPast(d) && names.indexOf(v63Plain(d.name)) >= 0).name;
      const kept10 = live.lines.value.s10; live.lines.value.s10 = kept10 + ' Lovely with the ' + pastName + '.';
      const items = v27SayItems(); const byId = {}; C.wines.forEach((w) => { byId[w.id] = w; });
      const planted = items.filter((it) => it.id === live.id).map((it) => it.lengths.join(','))[0] || '';
      const dealt = []; items.forEach((it) => (it.lengths || []).forEach((len) => { const t = v63LineText(byId[it.id], len).toLowerCase(); if (names.some((n) => t.indexOf(n) >= 0)) dealt.push(it.id + ' ' + len); }));
      live.lines.value.s10 = kept10;
      return { names: names.length, cards, flagged, unflagged: unflagged.slice(0, 3), dealt: dealt.slice(0, 3), items: items.length, planted };
    });
    check('a served card flags every line that names a dish off the menus (' + off.flagged + ' lines on ' + off.cards + ' cards)', off.names > 0 && off.cards > 0 && off.unflagged.length === 0, JSON.stringify(off));
    check('Say the pour deals no line that names a dish off the menus', off.items > 0 && off.dealt.length === 0 && off.planted.length > 0 && off.planted.split(',').indexOf('s10') < 0, JSON.stringify(off));

    /* ---------- A3, A5. the section heads; the search ---------- */
    await go(P, '#/v/brennans');
    const heads = await P.evaluate(() => {
      const sums = [...document.querySelectorAll('#view summary')].map((s) => s.textContent.trim());
      const b = document.querySelector('#view .v63-beyond');
      const det = b ? b.closest('details') : null;
      const rows = det ? [...det.querySelectorAll('.v28-row[data-id]')] : [];
      const H = v28House(); const byId = {}; H.wines.forEach((w) => { byId[w.id] = w; });
      /* the wines beyond Champagne: their region names no Champagne, read here from the house's own fields */
      const isCh = (w) => !!w && /\bchampagne\b/i.test(String(w.region || '')) && !/cr[eé]mant|franciacorta|cava|trento|prosecco/i.test(String(w.region || '') + ' ' + String(w.name || ''));
      const after = rows.filter((r) => !isCh(byId[r.getAttribute('data-id')])).length;
      const tagged = rows.filter((r) => r.querySelector('.v63-beyondtag')).length;
      return { champ: sums.some((s) => s.indexOf('Champagne and sparkling bottles') === 0), other: sums.some((s) => s.indexOf('Other whites and rosé') === 0), old: sums.some((s) => /^Champagne bottles\d|^Other whites\d/.test(s)), beyond: b ? b.textContent : '', after, tagged, ph: (document.querySelector('#v28-q') || {}).placeholder };
    });
    check('the bottle heads read Champagne and sparkling bottles, Beyond Champagne (n) for the n wines marked so, and Other whites and rosé',
      heads.champ && heads.other && !heads.old && heads.beyond === 'Beyond Champagne (' + heads.after + ')' && heads.after > 0 && heads.tagged === heads.after, JSON.stringify(heads));
    const wholeLine = await P.evaluate(() => [v60W('wholeLine'), v29W('findLabel'), v29W('fullListMine')].join(' | '));
    check('the Wine list\'s search reads A wine, a grape, a dish or a style, and no placeholder promises a facet the list lacks (the whole list holds no grape)',
      heads.ph === 'A wine, a grape, a dish or a style' && !/grape/i.test(wholeLine), JSON.stringify({ ph: heads.ph, wholeLine }));

    /* ---------- A4. by the glass only ---------- */
    const glass = await P.evaluate(() => {
      const H = v28House();
      const w = H.wines.find((x) => !v60IsPast(x) && !x.bottle && x.list !== 'bottle' && x.glass);
      const d = document.createElement('div'); d.innerHTML = v28CardHtml(w.id);
      const t = d.textContent;
      return { name: w.name, glassOnly: /By the glass only on the list of 28 November/.test(t), old: /restaurant.s own page/.test(t) };
    });
    check('a wine by the glass only reads By the glass only on the list of 28 November', glass.glassOnly && !glass.old, JSON.stringify(glass));

    /* ---------- A6. the CMS wording ---------- */
    await go(P, '#/v/cmssubject/bordeaux');
    const cms = await P.evaluate(() => {
      const s = v53Subject('bordeaux');
      const want = s.rows.filter((r) => (r.intro || '').trim() && !(r.certified || '').trim()).length;
      return { want, still: document.querySelectorAll('#view .v63-still').length, bad: [...document.querySelectorAll('#view td[data-col="Certified"]')].filter((td) => td.textContent.trim() === 'not essential at this level' && !td.parentNode.querySelector('td[data-col="Introductory"] .v53-blank')).length };
    });
    await go(P, '#/v/cmssubject/business-of-the-sommelier');
    const profit = await P.evaluate(() => [...document.querySelectorAll('#view .v63-printed')].map((e) => e.textContent).join(' | '));
    await go(P, '#/v/cmsgrid');
    const asp = await P.evaluate(() => [...document.querySelectorAll('#view .v63-printed')].length);
    await go(P, '#/v/hall');
    const hall = await P.evaluate(() => document.querySelector('#view').innerText);
    await go(P, '#/v/cms');
    await shot(P, 'cms-tab');
    const cmsRoot = await P.evaluate(() => document.querySelector('#view').innerText);
    check('the CMS rows the guide gives to the Introductory course read From the Introductory course, still examined (' + cms.still + ' of ' + cms.want + ' on Bordeaux)', cms.want > 0 && cms.still === cms.want && cms.bad === 0, JSON.stringify(cms));
    check('the guide\'s misprints carry a note, the Hall\'s honours are spelt so, and no line says timed as the Court times it',
      /gross profit is the list price less the bottle cost/.test(profit) && asp > 0 && /honours/.test(hall) && !/\bhonors\b/.test(hall) && !/timed as the Court times it/.test(cmsRoot), JSON.stringify({ profit, asp }));

    /* ---------- A7. the map quiz ---------- */
    const quiz = await P.evaluate(() => {
      const kinds = {}, crowdedFind = [];
      let maps = 0;
      v56QMaps().forEach((m) => {
        maps++;
        const all = v56QPlaces(m);
        all.forEach((p) => { kinds[m.places[p.i].kind] = 1; });
        v56QNew(m.id);
        V56_Q.items.forEach((it) => { if (it.mode === 'find' && v63Crowded(it.p, all)) crowdedFind.push(m.id + ' ' + it.p.name); });
      });
      const b = v56QPlaces(v45Map('burgundy'));
      return { maps, kinds: Object.keys(kinds), crowdedFind: crowdedFind.slice(0, 3), anyCrowded: b.some((p) => v63Crowded(p, b)) };
    });
    /* codex82 (wave 7e) widened the quiz from lesson towns, communes and towns to every numbered place, the
       must-show places, but a context town; the pin moved with it. */
    check('the map quiz asks every numbered place but a context town (' + quiz.maps + ' maps)', quiz.maps > 0 && quiz.kinds.indexOf('town / city context') < 0 && ['lesson town', 'commune', 'town'].every((k) => quiz.kinds.indexOf(k) >= 0), JSON.stringify(quiz.kinds));
    check('a place whose dot sits within 24 px of another\'s is asked by name, never to be found', quiz.anyCrowded && quiz.crowdedFind.length === 0, JSON.stringify(quiz));

    /* ---------- A8. the course ---------- */
    const course = await P.evaluate(() => {
      const list = v56Course();
      const countryOf = {};
      v56Countries().forEach((row) => { if (row.sheet) v39SheetRegions(row.sheet).forEach((a) => { if (!countryOf[a.slug]) countryOf[a.slug] = row.key; }); });
      const at = (k) => list.findIndex((x) => x.kind + ':' + x.key === k);
      const late = list.filter((x, i) => x.kind === 'region' && countryOf[x.key] && at('country:' + countryOf[x.key]) > i).map((x) => x.key);
      return { first: list.slice(0, 3).map((x) => x.kind + ':' + x.key).join(' '), theory: list.filter((x) => x.subject === 'viticulture' || x.subject === 'vinification').length, late: late.slice(0, 4), n: list.length };
    });
    check('the course follows the Court\'s order: no theory subject claims a step, each country before its first region (' + course.n + ' steps, from ' + course.first + ')',
      course.first === 'country:france region:bordeaux region:burgundy' && course.theory === 0 && course.late.length === 0 && course.n === 153, JSON.stringify(course));

    /* ---------- A9. the Court's rows on the Grapes pages ---------- */
    await go(P, '#/v/grape/chardonnay');
    const gr = await P.evaluate(() => {
      const t = [...document.querySelectorAll('#view .v53-exline, #view .v53-reads, #view .v25row-line')].map((e) => e.textContent).join(' | ');
      return { hyph: / - /.test(t), plus: /Medium \+/.test(t), plusWord: /Medium plus/.test(t), note: !!document.querySelector('#view .v63-gridnote') };
    });
    await go(P, '#/v/grapes');
    const gr2 = await P.evaluate(() => / - /.test([...document.querySelectorAll('#view .v25row-line')].map((e) => e.textContent).join(' | ')));
    check('the Court\'s rows on Grapes carry no spaced hyphen, read Medium plus, under a note that the grid\'s read is the examined one', !gr.hyph && !gr2 && !gr.plus && gr.plusWord && gr.note, JSON.stringify({ gr, gr2 }));

    /* ---------- A10. the rooms ---------- */
    await go(P, '#/v/brennans');
    const rooms = await P.evaluate(() => {
      const b = [...document.querySelectorAll('#view nav.v48-nav [data-v48-route]')].map((x) => x.getBoundingClientRect());
      return { n: b.length, tops: [...new Set(b.map((r) => Math.round(r.top)))].length, right: Math.round(Math.max(...b.map((r) => r.right))), back: !!document.querySelector('#v32-back') };
    });
    await go(P, '#/v/houserehearsal');
    await shot(P, 'brennans-rehearsal');
    const revisit = await P.evaluate(() => ({ panel: !!document.querySelector('#view section.v51-entry'), n: v51Entries().length }));
    await go(P, '#/v/housestudies'); await shot(P, 'brennans-studies');
    await go(P, '#/v/housereference'); await shot(P, 'brennans-reference');
    await go(P, '#/v/champagne'); await shot(P, 'brennans-champagne');
    check('the five rooms are one chip row ending by 340 px (' + rooms.right + ')', rooms.n === 5 && rooms.tops === 1 && rooms.right <= 340, JSON.stringify(rooms));
    check('no tab root carries Back', !rooms.back, JSON.stringify(rooms));
    check('the Revisit exact skills panel is hidden while it holds nothing', revisit.n === 0 && !revisit.panel, JSON.stringify(revisit));

    /* ---------- A11 and B2. the Library ---------- */
    await go(P, '#/library');
    const empty = await P.evaluate(() => (document.querySelector('#cf-in-out') || {}).innerHTML || '');
    await P.fill('#cf-in', 'riesling'); await P.waitForTimeout(250);
    await shot(P, 'library-typing');
    const lib = await P.evaluate(() => {
      const g = document.querySelector('#v44-group-wines');
      const sec = g ? g.closest('section') : null;
      return { rows: sec ? sec.querySelectorAll('.v44-hit').length : 0, text: sec ? sec.querySelector('.v44-hit').textContent : '', hits: v63WineHits('riesling') };
    });
    await go(P, '#/');
    await go(P, '#/library');
    const leftover = await P.evaluate(() => ({ q: (document.querySelector('#cf-in') || {}).value, out: (document.querySelector('#cf-in-out') || {}).innerHTML || '' }));
    check('the Library shows results only while a search is typed: empty at first, and a door to it opens it afresh', empty === '' && leftover.q === '' && leftover.out === '', JSON.stringify({ empty: empty.slice(0, 80), leftover }));
    const built = await P.evaluate(() => { V63_GEN++; v63Memo(); const b0 = V63_MEMO.builds; v44Results('pinot noir'); return V63_MEMO.builds - b0; });
    /* the decision of 29 October keeps the house's wines out of the Library: the search shows none, and builds none */
    check('the Library search builds no wine row, and keeps the house\'s wines out as decided on 29 October', built === 0 && lib.rows === 0, JSON.stringify({ built, lib }));
    /* where a layer below still lists the house's wines, they are one pointer row: a layer that does is stood in here */
    await P.evaluate(() => { window.__keep44 = _v63Results44; _v63Results44 = function () { var r = v40Rows(); return r.length ? [{ key: 'wines', title: 'Restaurant study wines', rows: r, limit: 6 }] : []; }; });
    await P.fill('#cf-in', ''); await P.fill('#cf-in', 'riesling'); await P.waitForTimeout(250);
    const lib2 = await P.evaluate(() => {
      const g = document.querySelector('#v44-group-wines');
      const sec = g ? g.closest('section') : null;
      return { rows: sec ? sec.querySelectorAll('.v44-hit').length : 0, text: sec && sec.querySelector('.v44-hit') ? sec.querySelector('.v44-hit').textContent : '', hits: v63WineHits('riesling') };
    });
    let ptr = { view: '', q: '' };
    if (lib2.rows) { await P.click('#v44-hit-wines-0'); await P.waitForTimeout(250); ptr = await P.evaluate(() => ({ view: S.view, q: (document.querySelector('#v28-q') || {}).value })); }
    await P.evaluate(() => { _v63Results44 = window.__keep44; });
    check('where a layer lists the house\'s wines, they are one pointer row, On Brennan\'s list: n wines (' + lib2.hits + '), opening the Wine list with the search typed in',
      lib2.rows === 1 && lib2.text.indexOf('On Brennan\'s list: ' + lib2.hits + ' wines') === 0 && ptr.view === 'brennans' && ptr.q === 'riesling', JSON.stringify({ lib2, ptr }));

    /* ---------- B1. the memo ---------- */
    const memo = await P.evaluate(() => {
      const h = v32House(); const w = v28Wines(h)[0];
      const c1 = v28CardOf(w, h), c2 = v28CardOf(w, h);
      const name = w.name;
      w.name = name + ' (test)'; h.lastWrite = (Number(h.lastWrite) || 0) + 1;
      const c3 = v28CardOf(w, h);
      const afterWrite = c3 !== c1 && JSON.stringify(c3).indexOf(name + ' (test)') >= 0;
      w.name = name; h.lastWrite = (Number(h.lastWrite) || 0) + 1;
      const k1 = v63MemoKey(); const c4 = v28CardOf(w, h);
      statRecord(QUESTIONS[7], true);
      const k2 = v63MemoKey(); const c5 = v28CardOf(w, h);
      return { kept: c1 === c2, afterWrite, afterGrade: k1 !== k2 && c5 !== c4, rows: v40Rows() === v40Rows() };
    });
    check('the memo keeps a card until the house is written', memo.kept && memo.rows && memo.afterWrite, JSON.stringify(memo));
    check('the memo is read again after a grade', memo.afterGrade, JSON.stringify(memo));

    /* ---------- C1. the backup ---------- */
    await go(P, '#/v/sync');
    await shot(P, 'backup-page', true);
    const syncNote = await P.evaluate(() => (document.querySelector('#view .v63-carries') || {}).textContent || '');
    const bk = await P.evaluate(() => {
      const bases = v63SlotBases();
      bases.forEach((b, i) => { if (v63Read(b) === undefined) v63Write(b, b === 'codexLevel' || b === 'codexLevelChosen' ? (b === 'codexLevel' ? 'intro' : '1') : { t: { ['k' + i]: { ef: 2.5, iv: 1, n: 1, due: '2026-12-10' } }, n: 3, seen: ['a', 'b'] }); });
      const text = exportPayload();
      const f = JSON.parse(text);
      const missing = bases.filter((b) => !Object.prototype.hasOwnProperty.call(f.slots || {}, b));
      const houseRows = (f.stats.cellar || []).filter(v63HouseRow).length;
      /* a second device: every slot cleared, the file imported, then imported again */
      const keep = {}; bases.forEach((b) => { keep[b] = localStorage.getItem(v63Key(b)); localStorage.removeItem(v63Key(b)); });
      const snap = () => JSON.stringify(Object.keys(localStorage).sort().filter((k) => k !== 'codexStats').map((k) => [k, localStorage.getItem(k)])) + JSON.stringify(ST.xsrs);
      const e1 = mergeStats(JSON.parse(text));
      const back = bases.filter((b) => localStorage.getItem(v63Key(b)) !== keep[b] && JSON.stringify(JSON.parse(localStorage.getItem(v63Key(b)) || 'null')) !== JSON.stringify(JSON.parse(keep[b] || 'null')));
      const s1 = snap();
      const g = JSON.parse(text); delete g.exportId;
      const e2 = mergeStats(g);
      const s2 = snap();
      const v4 = JSON.parse(text); v4.v = 4; delete v4.slots; v4.exportId = 'v4-test';
      const e3 = mergeStats(v4);
      return { v: f.v, size: text.length, missing, houseRows, e1, back, same: s1 === s2, e2, e3 };
    });
    check('the backup is version 5 and carries every study slot', bk.v >= 5 && bk.missing.length === 0, JSON.stringify(bk));
    check('the backup carries none of the restaurant\'s rows', bk.houseRows === 0 && bk.size < 200000, JSON.stringify({ houseRows: bk.houseRows, size: bk.size }));
    check('a version 5 file restores every slot on a second device, and a repeat import changes nothing', !bk.e1 && bk.back.length === 0 && bk.same, JSON.stringify(bk));
    check('a version 4 file still imports', !bk.e3, JSON.stringify(bk.e3));
    check('the backup page says what the file carries and what it leaves to the house', /every study slot/.test(syncNote) && /leaves out the restaurant/.test(syncNote), syncNote);
    const keys = await P.evaluate(() => Object.keys(window.__keys));
    const store = await P.evaluate(() => Object.assign({}, V63_STORE.stats, V63_STORE.carried, V63_STORE.device, V63_STORE.house, V63_STORE.session));
    const strip = (k) => k.replace(/^[ls]:/, '').replace(/^p:[^:]+:/, '');
    const stray = keys.filter((k) => !Object.prototype.hasOwnProperty.call(store, strip(k)) && !/^l:oot[-.]house|^l:__/.test(k));
    check('every key the walk wrote (' + keys.length + ') is in V63_STORE', keys.length > 3 && stray.length === 0, stray.join(', '));

    /* ---------- C2. the Court's schedule ---------- */
    const court = await P.evaluate(() => {
      const qs = v53CmsAll();
      const a = qs[0], b = qs[1];
      ST.xsrs = ST.xsrs || {};
      ST.xsrs['q:' + a.id] = { ef: 2.5, iv: 1, n: 1, due: '2000-01-01' };
      ST.xsrs['q:' + b.id] = { ef: 2.5, iv: 1, n: 1, due: '2000-01-01' };
      const due0 = v63CourtDue().length;
      statRecord(a, false);
      const rec = ST.xsrs['q:' + a.id];
      const due1 = v63CourtDue();
      v63StartCourtDue();
      const dealt = S.pool.map((q) => q.id);
      const out = { due0, recDue: rec.due, today: v63Today(), due1, dealt, againA: dealt.indexOf(a.id) >= 0, hasB: dealt.indexOf(b.id) >= 0 };
      S.mode = null; S.pool = []; v32Go({ view: 'home' }, 'push');
      const line = document.querySelector('#view [data-v63="court"]');
      out.line = line ? line.textContent : ''; out.n = line ? Number(line.getAttribute('data-v63n')) : -1; out.want = v63CourtDue().length;
      v39SvcMark(v39ServiceCards()[0].id, true);
      out.svc = !!ST.xsrs['s:' + v39ServiceCards()[0].id];
      return out;
    });
    await shot(P, 'home-certified-line');
    check('the Court\'s questions and service cards are on a schedule, ST.xsrs, with a Certified line in Today', court.due0 === 2 && court.recDue === court.today && court.svc && /^Certified/.test(court.line) && court.n === court.want, JSON.stringify(court));
    check('a Court question is never dealt twice in a day', !court.againA && court.hasB && court.due1.length === 1, JSON.stringify(court));

    /* ---------- C3. the CMS tab at Village ---------- */
    const lvl = await P.evaluate(() => {
      const at = activeLevel;
      v53StartDrill('bordeaux');
      const bank = S.pool.filter((q) => !v63Own(v63CourtQs(), q.id));
      const keys = bank.slice(0, 5).map((q) => qKey(q));
      S.mode = null; S.pool = []; v32Go({ view: 'cms' }, 'push');
      const line = v53SubjectLine(v53Subject('bordeaux'));
      const all = v53AllReady();
      let sum = 0; v53SubjectList().forEach((s) => { sum += v53Readiness(s.id).total; });
      return { at, keys, line, total: all.total, sum };
    });
    check('the CMS tab deals at Village, passed explicitly, whatever the device\'s level (' + lvl.at + ')', lvl.at === 'intro' && lvl.keys.length > 0 && lvl.keys.every((k) => k.indexOf('|') < 0) && / at Village /.test(lvl.line), JSON.stringify(lvl));
    check('the CMS headline counts each question once (' + lvl.total + ' of the ' + lvl.sum + ' the subjects sum)', lvl.total > 0 && lvl.total < lvl.sum, JSON.stringify(lvl));
    const taste = await P.evaluate(() => {
      localStorage.setItem(v53CourtGridKey(), JSON.stringify({ chardonnay: { n: 12, c: 9, lines: {} } }));
      const r = tastingReadiness('certified');
      return { calls: r.calls, grid: r.grid };
    });
    check('the Study Plan\'s tasting line reads the Court\'s grid record', taste.grid === 12 && taste.calls >= 12, JSON.stringify(taste));

    /* ---------- C4. a change of level asks first ---------- */
    let answer = false, asked = 0;
    P.on('dialog', (d) => { asked++; return answer ? d.accept() : d.dismiss(); });
    await P.evaluate(() => { statRecord(QUESTIONS[9], true); v25ChooseLevel('certified'); });
    const lv1 = await P.evaluate(() => activeLevel);
    answer = true;
    await P.evaluate(() => v25ChooseLevel('certified'));
    const lv2 = await P.evaluate(() => activeLevel);
    check('a change of level asks first: refused, the level stays; accepted, it moves', asked === 2 && lv1 === 'intro' && lv2 === 'certified', JSON.stringify({ asked, lv1, lv2 }));
    answer = true;
    await P.evaluate(() => v25ChooseLevel('intro'));

    /* ---------- C5. the tab a run lights ---------- */
    await go(P, '#/v/cms');
    await P.evaluate(() => v53StartDrill('bordeaux')); await P.waitForTimeout(200);
    const lit = await P.evaluate(() => ({ view: S.view, tab: (document.querySelector('nav.v32nav [aria-current]') || {}).id }));
    await P.evaluate(() => { S.mode = null; S.pool = []; S.results = []; v32Go({ view: 'home' }, 'push'); });
    /* the quick quiz has no tab of its own: started from Grapes, Grapes is lit */
    await go(P, '#/v/grapes');
    await P.evaluate(() => v32StartQuick()); await P.waitForTimeout(200);
    const lit2 = await P.evaluate(() => ({ view: S.view, tab: (document.querySelector('nav.v32nav [aria-current]') || {}).id }));
    check('a run screen lights the tab that started it: a CMS drill CMS, the quick quiz from Grapes Grapes', lit.view === 'quiz' && lit.tab === 'nav-cms' && lit2.view === 'quiz' && lit2.tab === 'nav-grapes', JSON.stringify({ lit, lit2 }));
    await P.evaluate(() => { S.mode = null; S.pool = []; S.results = []; v32Go({ view: 'home' }, 'push'); });

    /* ---------- C6. the route registry ---------- */
    const reg = await P.evaluate(() => {
      v63Route('v63probe', { draw: function () { return '<div class="v25page"><h2>Registered</h2></div>'; }, parent: 'more', tab: 'more' });
      V32_PARENT.v63probe = 'more';
      v32Go({ view: 'v63probe' }, 'push');
      return { view: S.view, text: (document.querySelector('#view h2') || {}).textContent, tab: v25NavWord() };
    });
    check('a view registered through v63Route is drawn, parented and lit without a new render wrapper', reg.view === 'v63probe' && reg.text === 'Registered' && reg.tab === 'more', JSON.stringify(reg));

    await A.context.close();
    check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  } finally { await browser.close(); }
  return results;
}

/* ---------- the mutations ---------- */

const L63 = 'js/codex63.js';
const MUTATIONS = [
  ['the old name left on the list', L63, "    if (key === 'fullList') return v63W('whole');\n", '', 'the whole list has one name', false],
  ['a leftover search kept', L63, "    st.q = ''; st.sec = ''; st.band = ''; st.size = ''; st.open = null; st.y = 0;", "    st.open = null; st.y = 0;", 'a door opens the whole list afresh', false],
  ['the list\'s parent left to House reference', L63, "    try { if (typeof S !== 'undefined' && S && S.view === 'fulllist') return { view: 'brennans' }; } catch (e) { }\n", '', 'the whole list\'s parent is the Wine list', false],
  ['a past dish left unflagged', L63, "  if (typeof html !== 'string' || !h || !v63OffNames(h).length) return html;", "  return html;", 'a served card flags every line', false],
  ['a past dish dealt in Say the pour', L63, "    try { return v63SayFilter(items); } catch (e) { return items; }", "    return items;", 'Say the pour deals no line', false],
  ['the old Champagne head', L63, "    champ.textContent = v63W('champHead');\n", '', 'the bottle heads read', false],
  ['a placeholder promising a facet', L63, "  wholeLine: 'Every bottle the list prints, searchable by name, producer, region or bin.',", "  wholeLine: 'Every bottle the list prints, searchable by name, producer, grape, region or bin.',", 'the Wine list\'s search reads', false],
  ['the restaurant\'s own page again', L63, "    if (key === 'bottleNone') {", "    if (key === 'bottleNoneX') {", 'a wine by the glass only reads', false],
  ['the Introductory rows left as not essential', L63, "      blank.textContent = v63W('introStill');", "      blank.textContent = blank.textContent;", 'the CMS rows the guide gives', false],
  ['honors left', L63, "    if (/\\bhonors\\b/.test(t)) t = t.replace(/\\bhonors\\b/g, 'honours');\n", '', 'the guide\'s misprints carry a note', false],
  ['a context town asked', 'js/codex82.js', "|| v82IsContext(p) || ", "|| ", 'the map quiz asks every numbered place', false],
  ['a crowded dot asked to be found', L63, "        if (!it || it.mode !== 'find' || !v63Crowded(it.p, all)) return;", "        if (true) return;", 'a place whose dot sits within 24 px', false],
  ['the theory subjects claiming places', L63, "var V63_THEORY = ['viticulture', 'vinification'];", "var V63_THEORY = [];", 'the course follows the Court\'s order', false],
  ['a spaced hyphen left in the Court\'s rows', L63, "  t = t.replace(/\\s+-\\s+/g, ', ');\n", '', 'the Court\'s rows on Grapes', false],
  ['the rooms under their long names', L63, "      b[i].textContent = v63W(key);\n", '', 'the five rooms are one chip row', false],
  ['Back on a tab root', L63, "  if (V63_TAB_ROOTS.indexOf(view) < 0) return;", "  return;", 'no tab root carries Back', false],
  ['the empty panel drawn', L63, "      if (typeof html === 'string' && html.indexOf('<section class=\"v51-entry\">') === 0 && v63RevisitCount() === 0) {", "      if (false) {", 'the Revisit exact skills panel', false],
  ['results drawn with nothing typed', L63, "    if (String(folded).trim().length < 2) return '';", "    if (false) return '';", 'the Library shows results only while', false],
  ['the wine rows built for a search', L63, "    v40Rows = function () { return []; };\n", '', 'the Library search builds no wine row', false],
  ['the house\'s wines let into the Library', L63, "      if (!shows) return groups;\n", '', 'the Library search builds no wine row', false],
  ['the pointer opening an empty list', L63, "        if (typeof v48ListState === 'function') { var held = v48ListState(); held.q = q; held.sec = ''; }", "", 'where a layer lists the house', false],
  ['a stale memo after a house write', L63, "  var lw = h ? String(h.lastWrite || '') + ':' + String(h.id || '') : 'none';", "  var lw = h ? String(h.id || '') : 'none';", 'the memo keeps a card until the house is written', false],
  ['a stale memo after a grade', L63, "    V63_GEN++;\n    return _v63StSave.apply(this, arguments);", "    return _v63StSave.apply(this, arguments);", 'the memo is read again after a grade', false],
  ['a slot left out of the export', L63, "      v63SlotBases().forEach(function (b) { var v = v63Read(b); if (v !== undefined) slots[b] = v; });", "      v63SlotBases().slice(1).forEach(function (b) { var v = v63Read(b); if (v !== undefined) slots[b] = v; });", 'the backup is version 5', false],
  ['a house row in the export', L63, "      if (Array.isArray(stats.cellar)) stats.cellar = stats.cellar.filter(function (r) { return !v63HouseRow(r); });\n", '', 'the backup carries none of the restaurant', false],
  ['a repeat import adding again', L63, "  if (typeof a === 'number' && typeof b === 'number') return Math.max(a, b);", "  if (typeof a === 'number' && typeof b === 'number') return a + b;", 'a version 5 file restores every slot', false],
  ['a version 4 file refused', L63, "    var err = _v63Merge.apply(this, arguments);", "    var err = Number(inc && inc.v) < 5 ? 'old' : _v63Merge.apply(this, arguments);", 'a version 4 file still imports', false],
  ['the backup page silent', L63, "  if (view === 'sync') v63SyncNote(root);", "", 'the backup page says what the file carries', false],
  ['a key the walk writes left out of the store', L63, "    'oot-codex-continue-v1': 'the page to continue',\n", '', 'every key the walk wrote', false],
  ['a declared key left out of the store', L63, "    'oot-codex-champrs-v1': 'the Champagne houses\\' schedule',\n", '', 'every storage key the Codex declares', true],
  ['the Court\'s questions off the schedule', L63, "    try { if (q && typeof q.id === 'string' && v63Own(v63CourtQs(), q.id)) { v63XStep('q:' + q.id, !!ok); stSave(); } } catch (e) { }", "", 'the Court\'s questions and service cards are on a schedule', false],
  ['a Court question dealt twice in a day', L63, "    if (!r || typeof r.due !== 'string' || r.due > t || v63XMet(k)) return;", "    if (!r || typeof r.due !== 'string' || r.due > t) return;", 'a Court question is never dealt twice in a day', false],
  ['the CMS tab dealing at the device\'s level', L63, "    try { if (out && S && S.view === 'quiz') v63ExplicitKeys(S.pool); } catch (e) { }", "", 'the CMS tab deals at Village', false],
  ['the headline counting a question twice', L63, "    try { return v63ReadyDistinct(); } catch (e) { return _v63AllReady.apply(this, arguments); }", "    return _v63AllReady.apply(this, arguments);", 'the CMS headline counts each question once', false],
  ['the plan blind to the grid', L63, "      if (!g.n) return base;", "      return base;", 'the Study Plan\'s tasting line', false],
  ['a level changed without asking', L63, "    return !!window.confirm(v63W('askLevel', { to: name, from: from }));", "    return true;", 'a change of level asks first', false],
  ['a run lighting no tab', L63, "      if (typeof S !== 'undefined' && S && v63RunView(S.view)) return (w === 'more' && V63_TAB.from) ? V63_TAB.from : w;", "", 'a run screen lights the tab', false],
  ['the registry drawing nothing', L63, "        var out = spec.draw(arg);", "        var out = '<div></div>';", 'a view registered through v63Route', false],
  ['the tag left out of index.html', 'index.html', '<script src="js/codex63.js?v=1"></script>\n', '', 'index.html loads js/codex63.js once', true],
  ['the worker left at codex-v127', 'sw.js', "const CACHE = 'codex-v153';", "const CACHE = 'codex-v127';", 'sw.js is codex-v128 or later', true],
  ['the worker not listing codex63.js', 'sw.js', "  './js/codex63.js',\n", '', 'sw.js is codex-v128 or later', true],
  ['a gate list going from codex62.js to boot.js', '.scripts/check-nav.js', "const layers = require(path.join(__dirname, 'lib', 'chain.cjs')).after(JS, [", "const layers = ['codex62.js', '" + "boot.js'] || require(path.join(__dirname, 'lib', 'chain.cjs')).after(JS, [", 'the chain rule', true],
  ['a dash in the words', L63, "  whole: 'The whole list',", "  whole: 'The whole list " + String.fromCharCode(0x2014) + " all',", 'codex63.js: no dash of any spelling', true],
  ['a let in the layer', L63, "var V63_GEN = 0;", "let V63_GEN = 0;", 'codex63.js declares with var and function only', true],
  ['an unguarded wrapper', L63, "if (typeof v39CardMark === 'function') {\n  var _v63CardMark", "if (true) {\n  var _v63CardMark", 'codex63.js edits no earlier layer', true],
  ['a spaced hyphen in a word', L63, "  court: 'Certified',", "  court: 'Certified - due',", 'every word codex63 shows is V63_WORDS', true],
  ['a wrapper added without the map', L63, "if (typeof v27SayLine === 'function') {", "if (typeof v27GuestLine === 'function') {\n  var _v63GuestLine = v27GuestLine;\n  v27GuestLine = function () { return _v63GuestLine.apply(this, arguments); };\n}\nif (typeof v27SayLine === 'function') {", 'the wrap map', true]
];

(async () => {
  const shipped = await run({}, false, SHOTS);
  let failed = 0;
  shipped.forEach((r) => { console.log((r.pass ? '  ok    ' : '  FAIL  ') + r.name + (r.pass ? '' : '  :: ' + r.detail)); if (!r.pass) failed++; });
  console.log('');
  console.log('--- the mutations (codex63) ---');
  let caught = 0;
  const only = process.env.CODEX63_MUTATION || '';
  for (const [what, rel, from, to, name, onlyStatic] of MUTATIONS) {
    if (only && !only.split('|').some((w) => what.indexOf(w) >= 0)) continue;
    const orig = fs.readFileSync(path.join(root, rel), 'utf8');
    if (orig.indexOf(from) < 0) { console.log('  FAIL  ' + what + ': its text is not in ' + rel); failed++; continue; }
    let res;
    try { res = await run({ [rel]: orig.split(from).join(to) }, onlyStatic, ''); }
    catch (e) { res = [{ name: 'the run', pass: false, detail: e.message }]; }
    const hit = res.filter((r) => !r.pass && r.name.indexOf(name) === 0);
    if (hit.length) { caught++; console.log('  ok    ' + what + ': caught by "' + hit[0].name + '"'); }
    else { failed++; console.log('  FAIL  ' + what + ': not caught by a check named "' + name + '"' + (res.length === 1 && res[0].name === 'the run' ? ' (' + res[0].detail.split('\n')[0] + ')' : '')); }
  }
  console.log('');
  console.log('check-codex63: ' + shipped.filter((r) => r.pass).length + ' of ' + shipped.length + ' checks, ' + caught + ' of ' + MUTATIONS.length + ' mutations caught by name' + (failed ? ', ' + failed + ' FAILED' : ''));
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
