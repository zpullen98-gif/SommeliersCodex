/* check-codex65: the gate of codex65, before service, aloud.

   node .scripts/check-codex65.js [Codex root]
   OOT_SHARED names the shared folder that holds the engine and the house pack
   (default C:/Users/zpull/WorldTable/static/shared); PLAYWRIGHT_MODULE, or the
   playwright the machine resolves, drives a headless chromium with service workers
   blocked at 390 by 844. The tree is served from disk through Playwright routes; no
   owner browser, mark or store is touched. CODEX_SHOTS, when set, names a folder
   for screenshots of Home's Before service, Rehearse, Say the pour and the ladder.

   One check per rule of the layer, each named, and one mutation per check: a scratch
   copy of one file, held in memory and served in place of the shipped one, that
   breaks the rule. Every value a check compares is read here from the pack, never
   from the layer. The schedule's own rules are check-house-schedule's. */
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

/* the pack, read here */
const HOUSE = JSON.parse(fs.readFileSync(path.join(shared, 'packs', 'brennans-new-orleans.v1.oothouse.json'), 'utf8')).house;
const past = (x) => /^\s*Past /.test((x && x.section) || '');
const kv = (x, k) => (x && x[k] && typeof x[k] === 'object' && x[k].by === 'person') ? x[k].value : null;
const LIVE = HOUSE.wines.filter((w) => !past(w));
const LIVE_ID = new Set(LIVE.map((w) => w.id));
const BY = Object.fromEntries(LIVE.map((w) => [w.id, w]));
const SERVED = HOUSE.dishes.filter((d) => !past(d));
const inMeal = (x, m) => Array.isArray(x.meals) && x.meals.indexOf(m) >= 0;
function mealDishes(m) {
  const t = new Set();
  (HOUSE.tastings || []).filter((x) => x.meal === m).forEach((x) => (x.courses || []).forEach((c) => (c.dishIds || []).forEach((id) => t.add(id))));
  return SERVED.filter((d) => inMeal(d, m) || t.has(d.id));
}
function mealPours(m) {
  const out = new Set();
  const add = (id) => { if (id && LIVE_ID.has(id)) out.add(id); };
  LIVE.forEach((w) => { if (String(w.glass || '').trim() && inMeal(w, m)) add(w.id); });
  mealDishes(m).forEach((d) => { const p = kv(d, 'pairing'); if (p) { add(p.wineId); add(p.secondId); } });
  (HOUSE.tastings || []).filter((x) => x.meal === m).forEach((x) => (x.courses || []).forEach((c) => add(c.pourId)));
  return out;
}
function touchOf(m) { const t = mealPours(m); mealDishes(m).forEach((d) => t.add(d.id)); return t; }
function checksOf(m) {
  const t = touchOf(m), mine = [], dir = [];
  (HOUSE.askAtLineup || []).forEach((a) => {
    if (!a || !a.id || a.answer || !String(a.question || '').trim()) return;
    const who = typeof a.askWhom === 'string' ? a.askWhom : (a.askWhom && a.askWhom.value);
    if (who !== 'sommelier' && who !== 'manager') return;
    if (!(a.itemIds || []).some((id) => t.has(id))) return;
    (who === 'sommelier' ? mine : dir).push(a.id);
  });
  return mine.concat(dir).slice(0, 12);
}
const GLASS = new Set(LIVE.filter((w) => String(w.glass || '').trim()).map((w) => w.id));
const TASTING = new Set(); (HOUSE.tastings || []).forEach((t) => (t.courses || []).forEach((c) => { if (c.pourId) TASTING.add(c.pourId); }));
const TIERS = ['value', 'classic', 'splurge', 'half'];
const LADDER = new Set();
SERVED.forEach((d) => { const p = kv(d, 'pairing'); if (!p || !p.wineId) return; LADDER.add(p.wineId); if (p.secondId) LADDER.add(p.secondId); const b = p.bottles || {}; TIERS.forEach((t) => { if (b[t] && b[t].wineId) LADDER.add(b[t].wineId); }); });
const FOUR = SERVED.filter((d) => { const p = kv(d, 'pairing'); const b = p && p.bottles; return b && TIERS.every((t) => b[t] && LIVE_ID.has(b[t].wineId)); });
const SCEN = Object.fromEntries((HOUSE.scenarios || []).map((s) => [s.id, s]));
const MIX = Object.fromEntries((HOUSE.mixUps || []).map((m) => [m.id, m]));
const itemsOf = (id) => SCEN[id] ? (SCEN[id].itemIds || []) : (MIX[id] ? [MIX[id].aId, MIX[id].bId] : []);
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const longDay = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s); return m ? Number(m[3]) + ' ' + MONTHS[Number(m[2])-1] + ' ' + m[1] : ''; };
const grapesOf = (w) => (Array.isArray(w.grapes) ? w.grapes : (w.grapes && w.grapes.value) || []).filter((g) => typeof g === 'string' && g.trim()).slice(0, 2).join(' and ');

function voiceProblems(s) {
  const out = [];
  if (s.indexOf(String.fromCharCode(0x2014)) >= 0) out.push('a long dash');
  if (s.indexOf(String.fromCharCode(0x2013)) >= 0) out.push('an en dash');
  if (/\x20-{1,2}\x20/.test(s)) out.push('a spaced hyphen');
  if (/[^-]-{2}[^-\w(]/.test(s.replace(/var\(-{2}[\w-]+\)/g, ''))) out.push('a double hyphen');
  for (const ch of s) { const c = ch.codePointAt(0); if (c >= 0x2190) { out.push('a mark at or above U+2190'); break; } }
  return out;
}

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const want = (p) => !parts || parts.indexOf(p) >= 0;

  if (want('static')) {
    const index = read('index.html'), sw = read('sw.js'), src = read('js/codex65.js');
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    check('index.html loads js/codex65.js once with ?v=, after codex64.js and before boot.js',
      index.split('js/codex65.js?v=').length === 2 && scripts.indexOf('codex65.js') === scripts.indexOf('codex64.js') + 1 && scripts.indexOf('boot.js') > scripts.indexOf('codex65.js'));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    check('sw.js is codex-v131 or later and lists ./js/codex65.js once, after ./js/codex64.js',
      cache >= 131 && sw.split("'./js/codex65.js'").length === 2 && sw.indexOf("'./js/codex65.js'") > sw.indexOf("'./js/codex64.js'"), 'codex-v' + cache);
    check('codex65.js: no dash of any spelling, nothing at or above U+2190', voiceProblems(src).length === 0, voiceProblems(src).join(', '));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''");
    check('codex65.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var _v65\w+ = (\w+);/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      if (!new RegExp("^\\s*if \\(typeof " + m[1] + " === 'function'\\) \\{\\s*$").test(lines[i-1] || '')) unguarded.push(m[1]);
    });
    check('codex65.js edits no earlier layer: every wrapper (' + wraps.length + ') is typeof guarded, the guard on the line above it', wraps.length >= 11 && unguarded.length === 0, unguarded.join(', '));
    const words = (function () { const m = /var V65_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wordProblems = words.split('\n').map(voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex65 shows is V65_WORDS\'s, in the voice of the house', words.length > 0 && wordProblems.length === 0 && !/\b(best|finest|greatest|perfect|ultimate|legendary)\b/i.test(words), wordProblems.join('; '));
    check('codex65.js names nobody', !/Lizzy/.test(src));
    const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
  }
  if (parts && parts.length === 1 && parts[0] === 'static') return results;

  const browser = await chromium.launch({ headless: true });
  const errors = [];
  try {
    async function device() {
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
      await page.goto('http://codex.test/codex/?nosw#/');
      await page.waitForFunction(() => typeof V32 !== 'undefined' && V32.booted && typeof v32HasHouse === 'function' && v32HasHouse(), null, { timeout: 45000 });
      await page.evaluate(() => Promise.resolve(typeof V27_BOOT_PACK !== 'undefined' ? V27_BOOT_PACK : null).then(() => 1, () => 1));
      await page.waitForTimeout(150);
      return { context, page };
    }
    const go = async (page, hash) => { await page.evaluate((h) => v32Go(v32Parse(h), 'push'), hash); await page.waitForTimeout(200); };
    const shot = async (page, name, full) => { if (shots) { fs.mkdirSync(shots, { recursive: true }); await page.screenshot({ path: path.join(shots, name + '.png'), fullPage: !!full }); } };
    const ok = (o) => JSON.stringify(o).slice(0, 400);
    const press = (page, sel) => page.evaluate((x) => { const e = document.querySelector(x); if (e) e.click(); return !!e; }, sel).then((r) => page.waitForTimeout(80).then(() => r));

    /* ================= 2. before service ================= */
    if (want('before')) {
      const A = await device(); const P = A.page;
      await go(P, '#/');
      await shot(P, 'home-before');
      const n0 = checksOf('Dinner').length;
      const home = await P.evaluate(() => ({ line: (document.querySelector('.v62-before #v65-home') || {}).textContent || '', door: !!document.querySelector('.v62-before [data-v65="open"]') }));
      await press(P, '.v62-before [data-v65="open"]');
      const opened = await P.evaluate(() => S.view);
      check('Home: Before service names the meal and its checks, with a door to the rehearsal (Dinner, ' + n0 + ' checks)',
        home.line === 'Dinner: ' + n0 + ' checks, five pours, one dish, one guest.' && home.door && opened === 'houserehearsal', ok({ home, opened }));
      await shot(P, 'rehearse', true);
      const MEAL = 'Breakfast & lunch';
      await P.evaluate((m) => { const b = [...document.querySelectorAll('#v65-before [data-v65="meal"]')].find((x) => x.getAttribute('data-v') === m); if (b) b.click(); }, MEAL);
      await P.waitForTimeout(150);
      const set = await P.evaluate(() => ({ store: localStorage.getItem('oot-study-meal-v1'), shown: (document.querySelector('#v65-meal') || {}).textContent || '', pressed: [...document.querySelectorAll('#v65-before [data-v65="meal"][aria-pressed="true"]')].map((b) => b.getAttribute('data-v')) }));
      check('Before service: the meal he sets is the list\'s own meal store', set.store === MEAL && set.shown === 'The meal you set: ' + MEAL && set.pressed.join() === MEAL, ok(set));
      const b = await P.evaluate(() => ({
        checks: [...document.querySelectorAll('#v65-checks > li')].map((li) => li.getAttribute('data-id')),
        pours: [...document.querySelectorAll('#v65-pours > li')].map((li) => li.getAttribute('data-id')),
        states: [...document.querySelectorAll('#v65-pours .v65-state')].map((s) => s.textContent),
        dish: (document.querySelector('#v65-dish') || { getAttribute: () => '' }).getAttribute('data-id'),
        guest: (document.querySelector('#v65-guest') || { getAttribute: () => '' }).getAttribute('data-id'),
        carry: [...document.querySelectorAll('#v65-carry li')].map((li) => li.textContent)
      }));
      const wantChecks = checksOf(MEAL);
      check('Before service: at most twelve checks, each an open lineup question that touches the meal, his own call first (' + wantChecks.length + ')',
        wantChecks.length > 0 && JSON.stringify(b.checks) === JSON.stringify(wantChecks), ok({ got: b.checks, want: wantChecks }));
      const pours = mealPours(MEAL);
      check('Before service: five pours aloud, every one a pour of the meal and of the present list, new ones marked New on the list',
        b.pours.length === 5 && new Set(b.pours).size === 5 && b.pours.every((id) => pours.has(id)) && b.states.every((s) => s === 'New on the list'), ok({ got: b.pours, states: b.states, n: pours.size }));
      const dishOk = mealDishes(MEAL).some((d) => d.id === b.dish && kv(d, 'pairing') && kv(d, 'pairing').wineId);
      const touch = touchOf(MEAL);
      const guestOk = !!SCEN[b.guest] && (SCEN[b.guest].itemIds || []).some((id) => touch.has(id));
      check('Before service: one dish of the meal with its glass, one guest of the meal', dishOk && guestOk, ok({ dish: b.dish, guest: b.guest }));
      const first = wantChecks[0];
      await P.evaluate((id) => { const f = document.getElementById('v65-n-' + id), b = document.querySelector('[data-v65="note"][data-id="' + id + '"]'); if (f && b) { f.value = 'Asked at lineup: yes.'; b.click(); } }, first);
      await P.waitForTimeout(150);
      const note = await P.evaluate((id) => ({ kept: ST.hnote[id], today: v65Today(), drawn: ((document.querySelector('#v65-checks li[data-id="' + id + '"] .v65-note') || {}).textContent || ''), carry: [...document.querySelectorAll('#v65-carry li')].map((li) => li.textContent) }), first);
      check('Before service: his note is kept with the day he wrote it, and drawn with that day', note.kept && note.kept.text === 'Asked at lineup: yes.' && note.kept.day === note.today && note.drawn === 'Noted ' + longDay(note.today) + ': Asked at lineup: yes.', ok(note));
      const open0 = wantChecks.length, open1 = wantChecks.length-1;
      const cw = (n) => n === 1 ? 'One check still to ask at lineup' : n + ' checks still to ask at lineup';
      check('Carry into service: the checks still without a note, the pours to say again and the dish\'s glass',
        b.carry[0] === cw(open0) && note.carry[0] === cw(open1) && /^Say again before the doors open: /.test(b.carry[1] || '') && b.carry.length === 3, ok({ before: b.carry, after: note.carry }));
      const pour = b.pours[0];
      await P.evaluate((id) => document.querySelector('#v65-pours [data-v65="say"][data-id="' + id + '"]').click(), pour);
      await P.waitForTimeout(250);
      const said = await P.evaluate(() => ({ view: S.view, id: S._v27say && S._v27say.id, pick: (document.querySelector('#hs-pick') || {}).value }));
      check('Before service: a pour\'s Say it opens Say the pour on that wine', said.view === 'housesay' && said.id === pour && said.pick === pour, ok(said));
      await A.context.close();
    }

    /* ================= 6. Rehearse ================= */
    if (want('rehearse')) {
      const A = await device(); const P = A.page;
      await go(P, '#/v/houserehearsal');
      const r = await P.evaluate(() => {
        const vis = (e) => { let x = e; while (x && x !== document.body) { if (x.tagName === 'DETAILS' && !x.open && !e.closest('summary')) return false; x = x.parentElement; } return !!(e.offsetWidth || e.offsetHeight); };
        const app = document.getElementById('app');
        const doors = [...document.querySelectorAll('#v65-doors > li')].map((li) => li.querySelector('summary > span, .v25row-name').textContent);
        const loose = [...app.querySelectorAll('button.v25row, summary')].filter((e) => vis(e) && !e.closest('#v65-doors') && !e.closest('#v65-before') && !e.closest('nav') && !e.closest('.v51-entry') && !e.closest('#v72-rdoor') && !e.closest('#v80-rehearse') && !e.closest('#v88-rehearse'));
        return { doors, loose: loose.map((e) => e.textContent.slice(0, 30)), daily: !!app.querySelector('#v48-heading-today') || [...app.querySelectorAll('[data-v53="housedue"], [data-deck="list"], [data-deck="cellar-compass"]')].some(vis) };
      });
      check('Rehearse: nine doors in view, the three daily decks one row, the daily doors gone',
        r.doors.length === 9 && r.doors[0] === 'Our wine cards' && r.loose.length === 0 && !r.daily, ok(r));
      const ids = LIVE.slice(5, 8).map((w) => w.id);
      const c = await P.evaluate((ids) => {
        ids.forEach((id) => { ST.hsrs[id] = { r: 1, due: v65Today(), day: v65Today() }; });
        v32Go(v32Parse('#/v/houserehearsal'), 'replace');
        const line = (document.querySelector('#v65-doors [data-v65="cards"] .v25row-line') || {}).textContent || '';
        document.querySelector('#v65-doors [data-v65="cards"]').click();
        const run = S._v32run;
        return { line, cards: run ? run.cards.map((x) => x.id || (x.c && x.c.id)) : [] };
      }, ids);
      check('Our wine cards: one row, dealt from the house schedule, the wines due first',
        c.line === '3 due today, ' + (LIVE.length-3) + ' new on the list' && JSON.stringify(c.cards.slice().sort()) === JSON.stringify(ids.slice().sort()), ok(c));
      await A.context.close();
    }

    /* ================= 3. Say the pour ================= */
    if (want('say')) {
      const A = await device(); const P = A.page;
      await go(P, '#/v/housesay');
      await shot(P, 'say', true);
      const s = await P.evaluate(() => ({
        items: (S._v65scope = '', v27SayItems().map((x) => x.id)),
        chips: Object.fromEntries([...document.querySelectorAll('#v65-scopes [data-v65="scope"]')].map((b) => [b.getAttribute('data-v'), b.textContent]))
      }));
      const n = (set) => s.items.filter((id) => set.has(id)).length;
      const wantChips = { '': 'Every pour (' + s.items.length + ')', glass: 'By the glass (' + n(GLASS) + ')', tastings: 'On the tastings (' + n(TASTING) + ')', ladder: 'Tonight\'s ladder (' + n(LADDER) + ')', notyet: 'Not yet said (' + s.items.length + ')', practice: 'Needs practice (0)' };
      check('Say the pour: the scopes counted from the pack (By the glass, On the tastings, Tonight\'s ladder, Not yet said, Needs practice)', JSON.stringify(s.chips) === JSON.stringify(wantChips), ok({ got: s.chips, want: wantChips }));
      await press(P, '#v65-scopes [data-v65="scope"][data-v="glass"]');
      const g = await P.evaluate(() => [...document.querySelectorAll('#hs-pick option')].map((o) => o.value));
      const SEC = 'Dessert wines';
      await P.selectOption('#v65-sec', SEC); await P.waitForTimeout(150);
      const sec = await P.evaluate(() => [...document.querySelectorAll('#hs-pick option')].map((o) => o.value));
      const secWant = s.items.filter((id) => BYSEC[id] === SEC);
      check('Say the pour: a scope deals only its pours (By the glass, then a section)', g.length === n(GLASS) && g.every((id) => GLASS.has(id)) && JSON.stringify(sec.slice().sort()) === JSON.stringify(secWant.slice().sort()) && sec.length > 0, ok({ g: g.length, sec: sec.length, secWant: secWant.length }));
      await press(P, '#v65-scopes [data-v65="scope"][data-v=""]');
      const qid = await P.evaluate(() => S._v27say.id);
      const before = await P.evaluate(() => JSON.stringify(ST.q));
      await press(P, '#v65-quick [data-v65="quick"][data-v="said"]');
      const qs = await P.evaluate((b) => ({ q: JSON.stringify(ST.q) === b, mark: ST.hmarks['say:' + S._v27say.id], hsrs: ST.hsrs[S._v27say.id] || null, out: (document.querySelector('#v65-quickout') || {}).textContent }), before);
      check('a quick mark is kept as practice, never a pass: the record and the schedule untouched by Said it', qs.q && qs.mark && qs.mark.said === 1 && !qs.hsrs && qs.out === 'Kept as practice: Said it', ok(qs));
      await press(P, '#v65-quick [data-v65="quick"][data-v="again"]');
      await P.evaluate(() => render()); await P.waitForTimeout(100);
      const marks = await P.evaluate(() => Object.fromEntries([...document.querySelectorAll('#v65-scopes [data-v65="scope"]')].map((b) => [b.getAttribute('data-v'), b.textContent])));
      check('Say the pour: Not yet said and Needs practice follow the marks', marks.notyet === 'Not yet said (' + (s.items.length-1) + ')' && marks.practice === 'Needs practice (1)', ok({ marks, qid }));
      await press(P, '#v65-clock [data-v65="clock"]');
      const t0 = await P.evaluate(() => ({ len: S._v27say.length, left: document.querySelector('#v65-left').textContent }));
      await P.waitForTimeout(2100);
      const t1 = await P.evaluate(() => document.querySelector('#v65-left').textContent);
      const secs = { s10: 10, s20: 20, s45: 45 }[t0.len];
      check('Say the pour: a countdown at the chosen length', t0.left === secs + ' seconds' && (t1 === (secs-2) + ' seconds' || t1 === (secs-3) + ' seconds'), ok({ t0, t1 }));
      await A.context.close();
    }

    /* ================= 4. Our list by heart ================= */
    if (want('recite')) {
      const A = await device(); const P = A.page;
      await go(P, '#/v/houserecite');
      const list = await P.evaluate(() => (S._v27hr ? S._v27hr.deck : []).map((c) => c.call));
      check('Our list by heart: the list\'s calls worded as a guest asks', list.length > 0 && list.every((c) => /\?$/.test(c) && !/the first pick$|pour$/.test(c)), ok(list.slice(0, 3)));
      await press(P, '[data-v65="mode"][data-v="ladder"]');
      await shot(P, 'ladder');
      const lad = await P.evaluate(() => S._v65lad ? S._v65lad.deck.map((c) => ({ dish: c.dish, tier: c.tier, wine: c.wineId, call: c.call })) : []);
      const wantN = FOUR.length * 4;
      const right = lad.every((c) => { const d = FOUR.find((x) => x.id === c.dish); return d && kv(d, 'pairing').bottles[c.tier].wineId === c.wine && c.call.indexOf(d.name) >= 0 && /\?$/.test(c.call); });
      check('the ladder: every served dish with all four bottles, called four ways as a guest asks (' + FOUR.length + ' dishes, ' + wantN + ' calls)', lad.length === wantN && right, ok({ n: lad.length, wantN, first: lad[0] }));
      await press(P, '[data-v65="ladturn"]');
      const back = await P.evaluate(() => (document.querySelector('#v65-back .mq') || {}).textContent);
      const key = await P.evaluate(() => (S._v65lad && S._v65lad.deck[0]) ? S._v65lad.deck[0].key : '');
      await press(P, '[data-v65="ladmark"][data-v="got"]');
      const kept = await P.evaluate((k) => ST.hmarks[k] || null, key);
      check('the ladder: the card turns to the tier\'s bottle, and the marks are kept', !!lad[0] && back === (BY[lad[0].wine] || {}).name && kept && kept.got === 1, ok({ back, kept }));
      await A.context.close();
    }

    /* ================= 5. the rounds ================= */
    if (want('rounds')) {
      const A = await device(); const P = A.page;
      await go(P, '#/v/houserehearsal');
      const round = async (v) => { await P.evaluate((v) => document.querySelector('#v65-doors [data-v65="pair"][data-v="' + v + '"]').click(), v); await P.waitForTimeout(150); const r = await P.evaluate(() => ({ view: S.view, ids: S.pool.map((q) => q.id), open: S.pool.every((q) => typeof q._v49reading !== 'string' || q._v49reading.indexOf('<details class="v49-learn" open>') >= 0) })); await go(P, '#/v/houserehearsal'); return r; };
      const w = await round('wine'), z = await round('zero'), b = await round('both');
      const zeroN = await P.evaluate(() => v27PairQuestions().filter((q) => /-zeroProofFor$/.test(q.id)).length);
      check('Pair the menu: Wine, Without alcohol or Both, ten a round', w.view === 'quiz' && w.ids.length === 10 && w.ids.every((id) => /-firstPickFor$/.test(id)) && z.ids.length === Math.min(10, zeroN) && z.ids.every((id) => /-zeroProofFor$/.test(id)) && b.ids.length === 10, ok({ w: w.ids.length, z: z.ids.length, b: b.ids.length }));
      check('Pair the menu: the why stands open', w.open && z.open && b.open, ok({ w: w.open, z: z.open }));
      const q = await P.evaluate(() => v28DrillQs('').map((x) => ({ id: x.id, ans: x.opts[x.a] })));
      const bad = q.filter((x) => {
        const m = /^h-(w-[a-z0-9]{8})-(grape|place|level|neighbour|ask)$/.exec(x.id);
        if (!m || !LIVE_ID.has(m[1])) return true;
        const wn = BY[m[1]];
        if (m[2] === 'grape') return x.ans !== grapesOf(wn);
        if (m[2] === 'place') return x.ans !== String(wn.region || '').trim();
        if (m[2] === 'ask') return x.ans !== wn.name;
        return false;
      });
      const kinds = new Set(q.map((x) => x.id.split('-').pop()));
      check('Quiz our wine list: the grape, the place, the level, the neighbour and the guest\'s ask, new ids, no filing question', q.length >= 10 && bad.length === 0 && kinds.size >= 3, ok({ n: q.length, bad: bad.slice(0, 3), kinds: [...kinds] }));
      await go(P, '#/v/houseguest');
      const chip = async (v) => { await press(P, '#v65-gchips [data-v65="gchip"][data-v="' + v + '"]'); return P.evaluate(() => ({ ids: S._v27guest.deck.map((c) => c.id), on: (document.querySelector('#v65-gchips [aria-pressed="true"]') || {}).textContent })); };
      const bar = await chip('bar'), food = await chip('food'), wine = await chip('wine');
      const has = (ids, p) => ids.length > 0 && ids.every((id) => itemsOf(id).some((x) => String(x).indexOf(p) === 0));
      check('Guest at the table: the chips Wine, Food and Bar deal only their guests', has(bar.ids, 'b-') && has(food.ids, 'd-') && has(wine.ids, 'w-') && bar.on === 'Bar' && wine.on === 'Wine', ok({ bar: bar.ids.length, food: food.ids.length, wine: wine.ids.length }));
      await A.context.close();
    }
  } finally {
    await browser.close();
  }
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}
const BYSEC = Object.fromEntries(LIVE.map((w) => [w.id, w.section]));

const L = 'js/codex65.js';
const MUTATIONS = [
  ['the tag left out of index.html', 'index.html', '<script src="js/codex65.js?v=1"></script>\n', '', 'index.html loads js/codex65.js once', ['static']],
  ['the worker left at codex-v130', 'sw.js', "const CACHE = 'codex-v158';", "const CACHE = 'codex-v130';", 'sw.js is codex-v131 or later', ['static']],
  ['a dash in the words', L, "  before: 'Before service',", "  before: 'Before service " + String.fromCharCode(0x2014) + " now',", 'codex65.js: no dash of any spelling', ['static']],
  ['a let in the layer', L, "var V65_SAYALL = null;", "let V65_SAYALL = null;", 'codex65.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof v27DealGuests === 'function') {\n  var _v65DealGuests", "if (true) {\n  var _v65DealGuests", 'codex65.js edits no earlier layer', ['static']],
  ['a judging word', L, "  pours: 'Five pours aloud',", "  pours: 'Five perfect pours aloud',", 'every word codex65 shows', ['static']],
  ['a name in the layer', L, "  sayIt: 'Say it',", "  sayIt: 'Say it, as Lizzy says',", 'codex65.js names nobody', ['static']],
  ['a wrapper added without the map', L, "if (typeof v27DealGuests === 'function') {", "if (typeof v29Close === 'function') {\n  var _v65Close = v29Close;\n  v29Close = function () { return _v65Close.apply(this, arguments); };\n}\nif (typeof v27DealGuests === 'function') {", 'the wrap map', ['static']],
  ['Home counting a check too many', L, "v65W('homeLine', { meal: meal, n: n })", "v65W('homeLine', { meal: meal, n: n + 1 })", 'Home: Before service names the meal', ['before']],
  ['a meal kept apart from the list\'s', L, "  if (act === 'meal') { if (typeof v28SetMeal === 'function') v28SetMeal(v); v65Redraw(); return; }", "  if (act === 'meal') { S._v65meal = v; v65Redraw(); return; }", 'Before service: the meal he sets', ['before']],
  ['the wine director\'s checks first', L, "  return mine.concat(dir).slice(0, 12);", "  return dir.concat(mine).slice(0, 12);", 'Before service: at most twelve checks', ['before']],
  ['Before service landing on a pour not in the meal', L, "  var pours = v65MealPours(h, meal);\n  var ids = v65Object(pours);", "  var ids = v65Wines(h).map(function (w) { return w.id; }).reverse();", 'Before service: five pours aloud', ['before']],
  ['a dish off the menus', L, "  return v65Pick(v65MealDishes(h, meal).filter(", "  return v65Pick((h.dishes || []).filter(v65Past).filter(", 'Before service: one dish of the meal', ['before']],
  ['a note with no day of its own', L, "    if (text) n[id] = { day: v65Today(), text: text }; else delete n[id];", "    if (text) n[id] = { day: '2026-01-01', text: text }; else delete n[id];", 'Before service: his note is kept', ['before']],
  ['a carry blind to the notes', L, "  var open = checks.filter(function (c) { return !(v65IsObj(notes[c.id]) && v65Str(notes[c.id].text)); }).length;", "  var open = checks.length;", 'Carry into service', ['before']],
  ['Say it on another wine', L, "if (typeof v27SayPick === 'function') v27SayPick(id);", "if (typeof v27SayPick === 'function') v27SayPick('');", 'Before service: a pour\'s Say it', ['before']],
  ['a tenth door in view', L, "  if (browse) rows += browse.outerHTML;", "  if (browse) rows += browse.outerHTML + browse.outerHTML;", 'Rehearse: nine doors in view', ['rehearse']],
  ['Our wine cards blind to the schedule', L, "  var ids = v65Due().slice(0, 20);", "  var ids = v65New().slice(0, 20);", 'Our wine cards: one row', ['rehearse']],
  ['a scope miscounted', L, "  if (scope === 'glass') return !!(w && v65Str(w.glass));", "  if (scope === 'glass') return !!w;", 'Say the pour: the scopes counted', ['say']],
  ['a scope that deals every pour', L, "        if (kept.length) return kept;\n      }\n    } catch (e) { }\n    return items;", "        if (kept.length) return items;\n      }\n    } catch (e) { }\n    return items;", 'Say the pour: a scope deals only its pours', ['say']],
  ['the scopes blind to the quick marks', L, "  if (v65IsObj(m)) { out.any = true; if (m.last === 'again') out.again = true; }", "", 'Say the pour: Not yet said and Needs practice', ['say']],
  ['a clock at the wrong length', L, "var V65_SECS = { s10: 10, s20: 20, s45: 45 };", "var V65_SECS = { s10: 15, s20: 30, s45: 60 };", 'Say the pour: a countdown', ['say']],
  ['a quick mark recorded as a pass', L, "  m[mark] = (Number(m[mark]) || 0) + 1; m.last = mark; m.day = v65Today();", "  m[mark] = (Number(m[mark]) || 0) + 1; m.last = mark; m.day = v65Today();\n  if (mark === 'said' && typeof v27RecordHouse === 'function') v27RecordHouse('h-' + id + '-say-s10', 'Say the pour', id, true);", 'a quick mark is kept as practice', ['say']],
  ['the list\'s calls left as they were', L, "        o.call = call;", "        o.call = c.call;", 'Our list by heart: the list\'s calls', ['recite']],
  ['a dish with three bottles on the ladder', L, "    if (!tiers.every(function (t) { return b[t] && live[b[t].wineId]; })) return;", "    if (!tiers.some(function (t) { return b[t] && live[b[t].wineId]; })) return;", 'the ladder: every served dish', ['recite']],
  ['the ladder\'s marks not kept', L, "  o[key] = m;\n  v65Save();\n  return m;\n}\nfunction v65ModeHtml", "  v65Save();\n  return m;\n}\nfunction v65ModeHtml", 'the ladder: the card turns', ['recite']],
  ['twelve a round', L, "  qs = qs.slice(0, 10).map(function (q) {", "  qs = qs.slice(0, 12).map(function (q) {", 'Pair the menu: Wine, Without alcohol or Both', ['rounds']],
  ['the why shut', L, "c._v49reading.replace('<details class=\"v49-learn\">', '<details class=\"v49-learn\" open>')", "c._v49reading", 'Pair the menu: the why stands open', ['rounds']],
  ['the filing questions back', L, "      var qs = v65QuizRound(String(section || ''));\n      if (qs.length) {", "      var qs = v65QuizRound(String(section || ''));\n      if (false) {", 'Quiz our wine list', ['rounds']],
  ['a chip that narrows nothing', L, "        var kept = deck.filter(function (c) { return v65GuestKinds(h, c)[want]; });", "        var kept = deck;", 'Guest at the table: the chips', ['rounds']],
  ['a page error', L, "  try { if (S.view === 'houseguest') v65GuestChips(root); } catch (e) { }", "  if (S.view === 'houseguest') setTimeout(function () { throw new Error('planted'); }, 0);", 'no page error on the walk', ['rounds']]
];

(async () => {
  const shipped = await run({}, null, SHOTS);
  let failed = 0;
  shipped.forEach((r) => { console.log((r.pass ? '  ok    ' : '  FAIL  ') + r.name + (r.pass ? '' : '  :: ' + r.detail)); if (!r.pass) failed++; });
  console.log('');
  console.log('the mutations (codex65)');
  let caught = 0;
  const only = process.env.CODEX65_MUTATION || '';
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
    if (hit.length) { caught++; covered.add(name); console.log('  ok    ' + what + ': caught by "' + hit[0].name + '"'); }
    else { failed++; console.log('  FAIL  ' + what + ': not caught by a check named "' + name + '"' + (res.length === 1 && res[0].name === 'the run' ? ' (' + res[0].detail.split('\n')[0] + ')' : '') + ' ' + res.filter((r) => !r.pass).map((r) => r.name.slice(0, 40)).join('; ')); }
  }
  if (!only) {
    const bare = [...names].filter((n) => ![...covered].some((c) => n.indexOf(c) === 0));
    if (bare.length) { failed++; console.log('  FAIL  a check no mutation catches: ' + bare.join(' | ')); }
  }
  console.log('');
  console.log('check-codex65: ' + shipped.filter((r) => r.pass).length + ' of ' + shipped.length + ' checks, ' + caught + ' of ' + MUTATIONS.length + ' mutations caught by name' + (failed ? ', ' + failed + ' FAILED' : ''));
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
