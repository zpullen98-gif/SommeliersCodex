/* check-codex64: the gate of codex64, at the table.

   node .scripts/check-codex64.js [Codex root]
   OOT_SHARED names the shared folder that holds the engine, the house pack and the
   whole list (default C:/Users/zpull/WorldTable/static/shared); PLAYWRIGHT_MODULE, or
   the playwright the machine resolves, drives a headless chromium with service
   workers blocked at 390 by 844. The tree is served from disk through Playwright
   routes; no owner browser, mark or store is touched. CODEX_SHOTS, when set, names a
   folder for screenshots of a card, the Dishes room, a dish, the list sorted and
   banded and a grape page.

   One check per rule of the layer, each named, and one mutation per check: a scratch
   copy of one file, held in memory and served in place of the shipped one, that
   breaks the rule. Every value a check compares is read here from the pack and the
   whole list, never from the layer. The gate passes when every check passes on the
   shipped tree and every mutation fails the check it names. */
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

/* ---------- the pack and the list, read here ---------- */
const HOUSE = JSON.parse(fs.readFileSync(path.join(shared, 'packs', 'brennans-new-orleans.v1.oothouse.json'), 'utf8')).house;
const LIST = JSON.parse(fs.readFileSync(path.join(shared, 'packs', 'brennans-new-orleans.winelist.v1.json'), 'utf8'));
const past = (x) => /^\s*Past /.test((x && x.section) || '');
const kv = (x, k) => (x && x[k] && typeof x[k] === 'object' && x[k].by === 'person') ? x[k].value : null;
const LIVE = HOUSE.wines.filter((w) => !past(w));
const LIVE_ID = new Set(LIVE.map((w) => w.id));
const SERVED = HOUSE.dishes.filter((d) => !past(d));
const money = (s) => { const m = /\$\s*([0-9][0-9,]*(?:\.[0-9]+)?)/.exec(String(s || '')); return m ? Number(m[1].replace(/,/g, '')) : 0; };
const printedOf = (w) => { const p = (w.prices || []).map((x) => x && String(x.printed || '').trim()).filter(Boolean); return p.length ? p[0] : String(w.price || '').trim(); };
const priceOf = (w) => money(printedOf(w));
const TIERS = ['value', 'classic', 'splurge', 'half'];
function ladderOf(d) {
  const p = kv(d, 'pairing'); const out = [];
  if (!p || !p.wineId) return out;
  const add = (t, id) => { if (id && LIVE_ID.has(id)) out.push(t + ':' + id); };
  add('first', p.wineId); add('second', p.secondId);
  const b = p.bottles || {}; TIERS.forEach((t) => { if (b[t]) add(t, b[t].wineId); });
  return out;
}
const PAIRED = SERVED.filter((d) => { const p = kv(d, 'pairing'); return p && p.wineId; });
function tonightOf(id) {
  if (!LIVE_ID.has(id)) return [];
  const out = new Set();
  PAIRED.forEach((d) => ladderOf(d).forEach((x) => { if (x.split(':')[1] === id) out.add(d.id); }));
  (HOUSE.tastings || []).forEach((t) => (t.courses || []).forEach((c) => { if (c.pourId === id) (c.dishIds || []).forEach((did) => { if (SERVED.some((d) => d.id === did)) out.add(did); }); }));
  return [...out].sort();
}
const PAST_PAIRED = new Set();
HOUSE.dishes.filter(past).forEach((d) => { const p = kv(d, 'pairing'); if (!p) return; [p.wineId, p.secondId].concat(TIERS.map((t) => p.bottles && p.bottles[t] && p.bottles[t].wineId)).forEach((id) => { if (id && LIVE_ID.has(id)) PAST_PAIRED.add(id); }); });
function theyAsk(w) {
  const k = (w.kept || []).find((x) => /guests ask/i.test(String(x.q || '')));
  const m = k ? /Asked:\s*([\s\S]+?)\n\s*\nAnswer:\s*([\s\S]+?)(?:\n\s*\nAsked:|$)/.exec(String(k.a || '')) : null;
  return m ? { q: m[1].trim(), a: m[2].trim() } : null;
}
function neighbours(w) {
  const p = priceOf(w); if (!p) return { down: '', up: '' };
  const same = LIVE.filter((x) => x.section === w.section && priceOf(x) > 0).sort((a, b) => priceOf(a) - priceOf(b) || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  const i = same.indexOf(w);
  return { down: i > 0 ? same[i - 1].id : '', up: i >= 0 && i < same.length - 1 ? same[i + 1].id : '' };
}
const fold = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const ROWS = LIST.entries.map((e) => ({ n: e[0], place: e[1], bin: e[2], name: e[3], vintage: String(e[4] || ''), price: e[5], size: e[6], pk: e[7], glass: String(e[8] || '').indexOf('g') >= 0, card: typeof LIST.cards[e[0]] === 'string' ? LIST.cards[e[0]] : '' }));
const sectionOf = (place) => { let best = ''; LIST.sections.forEach((s) => { if ((place === s || place.indexOf(s + ' ~ ') === 0) && s.length > best.length) best = s; }); return best; };
ROWS.forEach((r) => { r.section = sectionOf(r.place); });
const sameRows = (r) => ROWS.filter((x) => x !== r && x.pk === r.pk && x.place === r.place && fold(x.name) === fold(r.name));
function vintagesOf(id) {
  const own = ROWS.filter((r) => r.card === id); const all = own.slice();
  own.forEach((r) => sameRows(r).forEach((x) => { if (all.indexOf(x) < 0) all.push(x); }));
  return all.length ? new Set(all.map((r) => r.vintage || 'NV')).size : 0;
}
function menuPair(d) {
  const m = /The menu prints: (Pair, (.+?), \$([0-9]+(?:\.[0-9]+)?))\./.exec(String(d.serviceNote || ''));
  if (!m) return null;
  const said = fold(m[2]), price = Number(m[3]);
  const hit = LIVE.find((w) => { const t = fold(w.name).split(' ').filter(Boolean); return t.length && t.every((x) => (' ' + said + ' ').indexOf(' ' + x + ' ') >= 0) && priceOf(w) === price; });
  return { text: m[1], id: hit ? hit.id : '' };
}
const OPEN = PAIRED.filter((d) => { const mp = menuPair(d); return mp && mp.id !== kv(d, 'pairing').wineId; }).map((d) => d.id).sort();

function voiceProblems(s) {
  const out = [];
  if (s.indexOf(String.fromCharCode(0x2014)) >= 0) out.push('a long dash');
  if (s.indexOf(String.fromCharCode(0x2013)) >= 0) out.push('an en dash');
  if (/\x20-{1,2}\x20/.test(s)) out.push('a spaced hyphen');
  if (/[^-]--[^-\w(]/.test(s.replace(/var\(--[\w-]+\)/g, ''))) out.push('a double hyphen');
  for (const ch of s) { const c = ch.codePointAt(0); if (c >= 0x2190) { out.push('a mark at or above U+2190'); break; } }
  return out;
}

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const want = (p) => !parts || parts.indexOf(p) >= 0;

  /* --- the static rules --- */
  if (want('static')) {
    const index = read('index.html'), sw = read('sw.js'), src = read('js/codex64.js');
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    check('index.html loads js/codex64.js once with ?v=, after codex63.js and before boot.js',
      index.split('js/codex64.js?v=').length === 2 && scripts.indexOf('codex64.js') === scripts.indexOf('codex63.js') + 1 && scripts.indexOf('boot.js') > scripts.indexOf('codex64.js'));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    check('sw.js is codex-v130 or later and lists ./js/codex64.js once, after ./js/codex63.js',
      cache >= 130 && sw.split("'./js/codex64.js'").length === 2 && sw.indexOf("'./js/codex64.js'") > sw.indexOf("'./js/codex63.js'"), 'codex-v' + cache);
    check('codex64.js: no dash of any spelling, nothing at or above U+2190', voiceProblems(src).length === 0, voiceProblems(src).join(', '));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''");
    check('codex64.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var _v64\w+ = (\w+);/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      if (!new RegExp("^\\s*if \\(typeof " + m[1] + " === 'function'\\) \\{\\s*$").test(lines[i - 1] || '')) unguarded.push(m[1]);
    });
    check('codex64.js edits no earlier layer: every wrapper (' + wraps.length + ') is typeof guarded, the guard on the line above it', wraps.length >= 12 && unguarded.length === 0, unguarded.join(', '));
    const words = (function () { const m = /var V64_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wordProblems = words.split('\n').map(voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex64 shows is V64_WORDS\'s, in the voice of the house', words.length > 0 && wordProblems.length === 0 && !/\b(best|finest|greatest|perfect|ultimate)\b/i.test(words), wordProblems.join('; '));
    check('codex64.js names nobody', !/Lizzy/.test(src));
    const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
  }
  if (parts && parts.length === 1 && parts[0] === 'static') return results;

  /* --- the drawn rules, in a browser --- */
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
    const press = (page, sel) => page.evaluate((x) => { const e = document.querySelector(x); if (e) e.click(); return !!e; }, sel).then((r) => page.waitForTimeout(50).then(() => r));

    /* ================= 1. the card ================= */
    if (want('card')) {
      const A = await device(); const P = A.page;
      const BANYULS = 'w-69pqytkm', GRAHAM = 'w-9ihim5bg', ACE = 'w-cp0e7p4g';
      /* opened before the whole list is read: the count is filled when it is */
      await go(P, '#/v/cellar/' + GRAHAM);
      await P.waitForTimeout(1500);
      await shot(P, 'card');
      const g = await P.evaluate(() => {
        const t = (s) => { const e = document.querySelector(s); return e ? e.textContent.trim() : ''; };
        const title = document.querySelector('#v28-h'), say = document.querySelector('#v64-say');
        const strip = document.querySelector('#v64-strip'), table = document.querySelector('#v54-table');
        const vint = document.querySelector('#v64-vintages');
        return {
          sayNext: !!(title && say && title.nextElementSibling === say), say: t('#v64-say'),
          stripBefore: !!(strip && table && strip.nextElementSibling === table), jumpBefore: !!(strip && strip.previousElementSibling && strip.previousElementSibling.id === 'v64-jumps'),
          ten: t('#v64-ten'), twenty: t('#v64-twenty'), forty: t('#v64-fortyfive'), longerHidden: !!(document.querySelector('#v64-longer') || {}).hidden,
          pour: t('#v64-pour'), age: t('#v64-age'),
          tonight: [...document.querySelectorAll('#v64-tonight [data-v64="dish"]')].map((b) => b.getAttribute('data-id')).sort(),
          q: t('#v64-ask .v64-q'), a: (t('#v64-ask .v64-a') || '').replace(/^Answer\s*/, ''),
          down: (document.querySelector('#v64-next [data-step="down"]') || { getAttribute: () => '' }).getAttribute('data-id'),
          up: (document.querySelector('#v64-next [data-step="up"]') || { getAttribute: () => '' }).getAttribute('data-id'),
          vint: vint && !vint.parentNode.hidden ? vint.textContent.trim() : '',
          jumps: [...document.querySelectorAll('#v64-jumps [data-to]')].map((b) => b.getAttribute('data-to')).filter((id) => !document.getElementById(id)),
          njumps: document.querySelectorAll('#v64-jumps [data-to]').length,
          folds: [...document.querySelectorAll('#v28-card details.v64-fold')].map((d) => d.parentNode.id + (d.open ? ':open' : '')),
          codex: [...document.querySelectorAll('#v54-codex .v64-codexdoor')].map((b) => b.getAttribute('data-view') + '/' + b.getAttribute('data-arg')),
          helper: v64CodexDoors(v28State().open).map((d) => d.view + '/' + d.arg)
        };
      });
      const gw = HOUSE.wines.find((w) => w.id === GRAHAM), gl = kv(gw, 'lines') || {};
      check('Say it stands under the title, the pack\'s respelling as it holds it', g.sayNext && g.say === 'Say it ' + kv(gw, 'say'), ok(g));
      check('the strip stands above At the table, the jump row above it: the ten in the large face, Longer holding the twenty and the forty five as the pack holds them',
        g.stripBefore && g.jumpBefore && g.ten === gl.s10 && g.twenty === gl.s20 && g.forty === gl.s45 && g.longerHidden, ok(g));
      check('Pour in both scales: 60 to 64°F reads 16 to 18°C', g.pour === '60 to 64°F, 16 to 18°C', g.pour);
      const yrs = new Date().getFullYear() - 2000;
      check('the age chip is computed from the vintage and today (2000, ' + yrs + ' years old)', g.age === '2000, ' + yrs + ' years old', g.age);
      check('They ask: the pack\'s first question and answer, as it holds them', !!theyAsk(gw) && g.q === theyAsk(gw).q && g.a === theyAsk(gw).a, ok({ got: [g.q, g.a], want: theyAsk(gw) }));
      const nb = neighbours(gw);
      check('Next to it: the bottle a step down and a step up in the wine\'s own section, by the printed price', g.down === nb.down && g.up === nb.up && !!nb.down && !!nb.up, ok({ got: [g.down, g.up], want: nb }));
      const nv = vintagesOf(GRAHAM);
      check('On our list: n vintages, read from the whole list once it is read (' + nv + ')', nv > 1 && g.vint === 'On our list: ' + nv + ' vintages', g.vint);
      check('the jump row: every chip names a block the card holds', g.njumps >= 5 && g.jumps.length === 0, ok(g.jumps));
      /* Tonight: the wines past dishes paired, each card's Tonight only served dishes */
      const tw = [...PAST_PAIRED].slice(0, 6).concat([BANYULS, GRAHAM]);
      const tn = await P.evaluate((ids) => ids.map((id) => { v32OpenWine(id); return { id, got: [...document.querySelectorAll('#v64-tonight [data-v64="dish"]')].map((b) => b.getAttribute('data-id')) }; }), tw);
      const tBad = tn.filter((x) => { const want = tonightOf(x.id); const got = [...new Set(x.got)].sort(); return JSON.stringify(got) !== JSON.stringify(want); });
      check('Tonight names only served dishes, every one whose ladder or tasting pours the wine (' + tw.length + ' cards, ' + PAST_PAIRED.size + ' wines a past dish paired)', tBad.length === 0 && tn.some((x) => x.got.length), ok(tBad.slice(0, 2).map((x) => ({ id: x.id, got: x.got, want: tonightOf(x.id) }))));
      /* the folds and Without alcohol */
      await go(P, '#/v/cellar/' + BANYULS);
      const f = await P.evaluate(() => ({ alc: [...document.querySelectorAll('#v54-where details.v64-alcohol')].map((d) => d.open), alcH4: [...document.querySelectorAll('#v54-where h4')].filter((h) => h.textContent.trim() === 'Without alcohol').length, folds: ['v54-wine', 'v54-who', 'v54-madeof', 'v54-parts', 'v54-floor', 'v54-note', 'v54-watch'].map((id) => document.getElementById(id)).filter(Boolean).map((sec) => { const d = sec.querySelector(':scope > details'); return sec.id + (d ? (d.open ? ':open' : '') : ':bare'); }), present: ['v54-wine', 'v54-who', 'v54-madeof', 'v54-parts', 'v54-floor', 'v54-note', 'v54-watch'].filter((id) => document.getElementById(id)) }));
      check('Without alcohol is folded, and the seven reading blocks below are folded closed', f.alc.length === 1 && f.alc[0] === false && f.alcH4 === 0 && f.folds.length === f.present.length && f.present.length >= 5 && f.folds.every((x) => !/:(open|bare)$/.test(x)), ok(f));
      await P.click('#v64-jumps [data-to="v54-floor"]'); await P.waitForTimeout(200);
      const jumped = await P.evaluate(() => { const d = document.querySelector('#v54-floor details.v64-fold'); const r = document.getElementById('v54-floor').getBoundingClientRect(); return { open: !!(d && d.open), top: Math.round(r.top) }; });
      check('a jump chip opens its block and brings it up', jumped.open && jumped.top < 200, ok(jumped));
      /* the doors both ways */
      await go(P, '#/v/cellar/' + GRAHAM);
      const fl = await P.evaluate(() => [...document.querySelectorAll('#v54-codex .v64-codexdoor[data-view="flagship"]')].map((b) => b.getAttribute('data-arg')));
      let back = { flag: '', wine: '' };
      if (fl.length) {
        await P.click('#v54-codex .v64-codexdoor[data-view="flagship"]'); await P.waitForTimeout(300);
        back.flag = await P.evaluate(() => S.view + '/' + v32Arg('flagship'));
        const has = await P.evaluate((id) => !!document.querySelector('[data-v58="wine"][data-id="' + id + '"]'), GRAHAM);
        if (has) { await P.evaluate((id) => document.querySelector('[data-v58="wine"][data-id="' + id + '"]').click(), GRAHAM); await P.waitForTimeout(300); back.wine = await P.evaluate(() => S.view + '/' + v28State().open); }
      }
      await go(P, '#/v/cellar/' + ACE);
      let champ = { house: '', wine: '' };
      const ch = await P.evaluate(() => [...document.querySelectorAll('#v54-codex .v64-codexdoor[data-view="champagne"]')].map((b) => b.getAttribute('data-arg')));
      if (ch.length) {
        await P.click('#v54-codex .v64-codexdoor[data-view="champagne"]'); await P.waitForTimeout(300);
        champ.house = await P.evaluate(() => S.view + '/' + v32Arg('champagne'));
        const has = await P.evaluate((id) => !!document.querySelector('[data-id="' + id + '"]'), ACE);
        if (has) { await P.evaluate((id) => document.querySelector('#view [data-id="' + id + '"]').click(), ACE); await P.waitForTimeout(300); champ.wine = await P.evaluate(() => S.view + '/' + v28State().open); }
      }
      check('doors both ways: the card opens its flagship and its Champagne house, and each opens the card again',
        fl.length === 1 && back.flag === 'flagship/' + fl[0] && back.wine === 'cellar/' + GRAHAM && ch.length === 1 && champ.house === 'champagne/' + ch[0] && champ.wine === 'cellar/' + ACE, ok({ fl, back, ch, champ }));
      check('one helper names the In the Codex doors: the card draws exactly v64CodexDoors', JSON.stringify(g.codex) === JSON.stringify(g.helper) && g.helper.length === 1, ok(g));
      await A.context.close();
    }

    /* ================= 2. the Dishes room ================= */
    if (want('dishes')) {
      const A = await device(); const P = A.page;
      await go(P, '#/v/brennans');
      const chips = await P.evaluate(() => ({ routes: [...document.querySelectorAll('nav.v48-nav [data-v48-route]')].map((b) => b.getAttribute('data-v48-route') + ':' + b.textContent.trim()) }));
      await P.click('nav.v48-nav [data-v48-route="housedishes"]'); await P.waitForTimeout(300);
      await shot(P, 'dishes');
      const room = await P.evaluate(() => {
        const rows = []; let meal = '', course = '';
        document.querySelectorAll('.v64-dishes h3.secgroup, .v64-dishes h4.v28-eyebrow, .v64-dishes .v64-dishrow').forEach((n) => {
          if (n.closest('#v64-tastings') || n.closest('#v64-workshops') || n.closest('#v64-open')) return;
          if (n.tagName === 'H3') meal = n.textContent.trim(); else if (n.tagName === 'H4') course = n.textContent.trim(); else rows.push(meal + '|' + course + '|' + n.getAttribute('data-v48-arg'));
        });
        return { view: S.view, hash: location.hash, rows, studies: !!document.querySelector('.v64-foot [data-v48-route="housestudies"]'), back: !!document.querySelector('#v32-back'),
          tastings: [...document.querySelectorAll('#v64-tastings ol')].map((o) => o.children.length),
          ws: [...document.querySelectorAll('#v64-workshops [data-v64="workshop"]')].map((b) => b.querySelector('.v25row-name').textContent.trim() + '|' + b.getAttribute('data-id')),
          open: (document.querySelector('#v64-open p') || {}).textContent || '' };
      });
      check('Dishes takes the chip of Wine studies, whose door stands at the foot of the room; the room is a root with no Back',
        JSON.stringify(chips.routes.map((r) => r.split(':')[0])) === JSON.stringify(['brennans', 'housedishes', 'houserehearsal', 'housereference', 'champagne']) && chips.routes[1] === 'housedishes:Dishes' && room.view === 'housedishes' && room.hash === '#/v/housedishes' && room.studies && !room.back, ok({ chips, room: { view: room.view, studies: room.studies, back: room.back } }));
      const wantRows = []; PAIRED.forEach((d) => (d.meals || []).forEach((m) => wantRows.push(m + '|' + d.section + '|' + d.id)));
      check('the room lists every served paired dish under each of its meals and its course (' + PAIRED.length + ' dishes, ' + wantRows.length + ' rows), and no other',
        JSON.stringify(room.rows.slice().sort()) === JSON.stringify(wantRows.slice().sort()), ok({ extra: room.rows.filter((r) => wantRows.indexOf(r) < 0).slice(0, 3), missing: wantRows.filter((r) => room.rows.indexOf(r) < 0).slice(0, 3) }));
      const tWant = (HOUSE.tastings || []).map((t) => (t.courses || []).length);
      check('the tastings course by course: one numbered list a tasting, a line a course', JSON.stringify(room.tastings) === JSON.stringify(tWant), ok({ got: room.tastings, tWant }));
      const wsBad = room.ws.filter((x) => { const [name] = x.split('|'); return !PAIRED.some((d) => d.name === name); });
      check('the Cellar Compass workshops stand on their served dishes (' + room.ws.length + ')', room.ws.length >= 4 && wsBad.length === 0 && !room.ws.some((x) => /Steak Tartare/.test(x)), ok(room.ws));
      const openNames = OPEN.map((id) => HOUSE.dishes.find((d) => d.id === id).name);
      /* The pours edition (8 December) follows the owner's ruling: the dessert menu's printed pair is the first pick, so
         no served dessert is an open point and the room draws no open section; a pack that differs again names each. */
      check('the open points name every dish whose printed pair the pack\'s pairing does not name (' + (openNames.join(', ') || 'none, so no open section') + ')', (openNames.length ? openNames.every((n) => room.open.indexOf(n) >= 0) : room.open === '') && openNames.indexOf('The Snickers') < 0 && openNames.indexOf('Lemon Tart') < 0, room.open);
      /* a dish, two taps from the Wine list */
      await P.click('.v64-dishrow[data-v48-arg="d-8oncjhit"]'); await P.waitForTimeout(300);
      await shot(P, 'dish', true);
      const dish = await P.evaluate(() => ({ view: S.view, arg: v32Arg('housedish'), glass: [...document.querySelectorAll('#v64-glass [data-v64="wine"]')].map((b) => b.getAttribute('data-id')),
        ladder: [...document.querySelectorAll('#v64-bottles li')].map((l) => l.getAttribute('data-tier') + ':' + l.querySelector('[data-v64="wine"]').getAttribute('data-id')),
        labels: [...document.querySelectorAll('#v64-glass .v64-label')].map((x) => x.textContent.trim()), menu: (document.querySelector('#v64-menupair') || {}).textContent || '',
        parent: JSON.stringify(v32ParentRoute()) }));
      const sn = HOUSE.dishes.find((d) => d.id === 'd-8oncjhit');
      const lad = ladderOf(sn);
      check('a dish\'s screen: the glass, then the bottles in the ladder\'s order (value, sweet spot, splurge, half), as the pack pairs them', dish.view === 'housedish' && dish.arg === 'd-8oncjhit' && dish.glass[0] === kv(sn, 'pairing').wineId
        && JSON.stringify(dish.ladder) === JSON.stringify(lad.filter((x) => TIERS.indexOf(x.split(':')[0]) >= 0)) && dish.parent === '{"view":"housedishes"}', ok(dish));
      const mp = menuPair(sn);
      check('where the dessert menu prints another pair, both stand; where the pack follows it, as the Snickers does now, the printed pair stands once, labelled First pick', mp && mp.id && mp.id === kv(sn, 'pairing').wineId && dish.glass[0] === mp.id && dish.labels[0] === 'First pick' && dish.labels.indexOf('The pack\'s pairing') < 0 && dish.menu === '', ok(dish));
      /* Find a wine reads the pairing ids */
      await go(P, '#/v/brennans');
      await P.fill('#v28-q', 'snickers'); await P.waitForTimeout(300);
      const found = await P.evaluate(() => [...document.querySelectorAll('#v64-searchladder li')].map((l) => l.getAttribute('data-tier') + ':' + l.querySelector('[data-v64="wine"]').getAttribute('data-id')));
      check('a typed dish on the Wine list returns its ladder first, in the ladder\'s order, read from the pairing ids', JSON.stringify(found) === JSON.stringify(lad), ok({ found, lad }));
      await A.context.close();
    }

    /* ================= 3. the list ================= */
    if (want('list')) {
      const A = await device(); const P = A.page;
      await go(P, '#/v/brennans');
      const parsed = await P.evaluate(() => v28House().wines.filter((w) => !v60IsPast(w)).map((w) => w.id + ':' + v64Price(w)));
      const pBad = parsed.filter((x) => { const [id, n] = x.split(':'); const w = HOUSE_IDX[id]; return !w || priceOf(w) !== Number(n); });
      await press(P, '[data-v64="wceil"][data-v="100"]'); await P.waitForTimeout(300);
      const under = await P.evaluate(() => [...document.querySelectorAll('#v28-rows .v28-row[data-id]')].map((b) => b.getAttribute('data-id')));
      const uBad = under.filter((id) => { const w = HOUSE_IDX[id]; return !w || !priceOf(w) || priceOf(w) > 100; });
      const uWant = LIVE.filter((w) => priceOf(w) > 0 && priceOf(w) <= 100).length;
      check('a price the list prints: every wine\'s parsed price is the figure its printed string carries, and Up to $100 keeps only wines printed at or under it', pBad.length === 0 && under.length > 40 && uBad.length === 0 && under.length <= uWant, ok({ pBad: pBad.slice(0, 3), uBad: uBad.slice(0, 3), n: under.length, uWant }));
      await press(P, '[data-v64="wceil"][data-v=""]'); await press(P, '[data-v64="wsort"][data-v="up"]'); await P.waitForTimeout(300);
      const sorted = await P.evaluate(() => [...document.querySelectorAll('#v28-rows .v48-wines')].map((g) => [...g.querySelectorAll('.v28-row[data-id]')].map((b) => b.getAttribute('data-id'))));
      const sBad = []; sorted.forEach((ids) => { const by = {}; ids.forEach((id) => { const w = HOUSE_IDX[id] || {}; (by[w.section] = by[w.section] || []).push(priceOf(w)); }); Object.keys(by).forEach((k) => { const p = by[k].filter((n) => n > 0); if (p.some((n, i) => i && n < p[i - 1])) sBad.push(k + ': ' + p.join(',')); }); });
      check('the Wine list sorts by the parsed price, lowest first in every section', sorted.length >= 3 && sBad.length === 0, ok(sBad.slice(0, 1)));
      await press(P, '[data-v64="wsort"][data-v=""]');
      /* the whole list */
      await P.click('#view [data-v28="fulllist"]'); await P.waitForTimeout(1500);
      const page1 = await P.evaluate(() => ({ rows: document.querySelectorAll('#v29-rows [data-v29="row"]').length, more: (document.querySelector('[data-v29="more"]') || {}).textContent, wrap: [...document.querySelectorAll('#v29 .v28-chips')].every((c) => getComputedStyle(c).flexWrap === 'wrap'), over: document.documentElement.scrollWidth }));
      check('the whole list shows 100 rows a page, Show 100 more', page1.rows === 100 && page1.more === 'Show 100 more', ok(page1));
      check('the chips wrap: every chip row of the whole list wraps, and the page never scrolls sideways at 390', page1.wrap && page1.over <= 390, ok(page1));
      await press(P, '[data-v29="band"][data-v="f100"]'); await P.waitForTimeout(250);
      await press(P, '[data-v64="sort"][data-v="down"]'); await P.waitForTimeout(250);
      const band = await P.evaluate(() => ({ live: document.querySelector('#v29-live').textContent, n: v29Filtered(v29State()).length, first: v29Filtered(v29State()).slice(0, 200).map((r) => r.n) }));
      const bWant = ROWS.filter((r) => !r.glass && r.price >= 100 && r.price < 150);
      const fp = band.first.map((n) => ROWS.find((r) => r.n === n).price);
      check('the finer bands: $100 to $149 holds every bottle the list prints from $100 to $149, highest first', band.n === bWant.length && fp.every((p, i) => p >= 100 && p < 150 && (!i || p <= fp[i - 1])), ok({ n: band.n, want: bWant.length, fp: fp.slice(0, 5) }));
      await shot(P, 'list-banded');
      await press(P, '[data-v29="band"][data-v=""]'); await press(P, '[data-v64="sort"][data-v=""]');
      await press(P, '[data-v64="ceil"][data-v="60"]'); await P.waitForTimeout(250);
      const ceil = await P.evaluate(() => v29Filtered(v29State()).map((r) => r.n));
      const cWant = ROWS.filter((r) => !r.glass && r.price > 0 && r.price <= 60).length;
      check('a ceiling chip: Up to $60 holds every bottle printed at $60 or under', ceil.length === cWant && cWant > 10, ceil.length + ' of ' + cWant);
      await press(P, '[data-v64="ceil"][data-v=""]');
      await press(P, '[data-v29="sec"][data-v="France ~ Burgundy ~ Red"]'); await P.waitForTimeout(300);
      await shot(P, 'list-sections');
      const sec = await P.evaluate(() => ({ line: (document.querySelector('#v64-secline') || {}).textContent, subs: [...document.querySelectorAll('#v64-jumplist [data-v64="sub"]')].map((b) => b.getAttribute('data-v') + '|' + b.textContent), heads: document.querySelectorAll('#v29-rows .v64-subh').length }));
      const rb = ROWS.filter((r) => r.section === 'France ~ Burgundy ~ Red');
      const subWant = []; const subN = {}; rb.forEach((r) => { if (r.place === r.section) return; if (!subN[r.place]) { subN[r.place] = 0; subWant.push(r.place); } subN[r.place]++; });
      const cardsN = new Set(rb.filter((r) => r.card && LIVE_ID.has(r.card)).map((r) => r.card)).size;
      const subGot = sec.subs.slice(1);
      check('the list\'s own sub section heads as a jump list: ' + subWant.length + ' for red Burgundy, each with its count, heads among the rows', subGot.length === subWant.length && subWant.length === 57 && subGot.every((s, i) => s.split('|')[0] === subWant[i] && / (\d+)$/.exec(s)[1] === String(subN[subWant[i]])) && sec.heads > 3, ok({ n: subGot.length, first: subGot.slice(0, 2) }));
      check('n cards, m on the list for the section (' + cardsN + ' cards, ' + rb.length + ')', sec.line === 'Red Burgundy: ' + cardsN + ' cards, ' + rb.length + ' on the list', sec.line);
      await press(P, '[data-v64="sub"][data-v="France ~ Burgundy ~ Red ~ Marsannay"]'); await P.waitForTimeout(250);
      const sub = await P.evaluate(() => v29Filtered(v29State()).map((r) => r.place));
      check('a sub section chip narrows to its own rows', sub.length === subN['France ~ Burgundy ~ Red ~ Marsannay'] && sub.every((p) => p === 'France ~ Burgundy ~ Red ~ Marsannay'), ok(sub));
      await press(P, '[data-v29="sec"][data-v=""]'); await P.waitForTimeout(250);
      await P.fill('#v29-q', 'krug'); await P.waitForTimeout(300);
      const s2 = await P.evaluate(() => ({ line: (document.querySelector('#v64-bands') || {}).textContent, order: [...document.querySelectorAll('#v29-rows [data-v29="row"]')].map((b) => b.getAttribute('data-n')), all: v29Filtered(v29State()).map((r) => r.n) }));
      const hits = s2.all.map((n) => ROWS.find((r) => r.n === n));
      const nc = hits.filter((r) => r.card).length, nr = hits.length - nc;
      const firstPlain = s2.order.findIndex((n) => !ROWS.find((r) => String(r.n) === n).card), lastCard = s2.order.map((n) => !!ROWS.find((r) => String(r.n) === n).card).lastIndexOf(true);
      check('a search in two bands: Whole cards n · On the whole list m more, the whole cards first', nc > 0 && nr > 0 && s2.line === 'Whole cards ' + nc + ' · On the whole list ' + nr + ' more' && (firstPlain < 0 || lastCard < firstPlain), ok({ line: s2.line, nc, nr }));
      /* a row whose producer's name the list prints alone, the vineyard filed as the place: the place keeps it its own wine */
      const named = (r) => ROWS.filter((x) => x !== r && x.pk === r.pk && fold(x.name) === fold(r.name)).length;
      const pick = ROWS.filter((r) => r.bin && ROWS.filter((x) => x.bin === r.bin).length === 1 && sameRows(r).length >= 2 && named(r) > sameRows(r).length).sort((a, b) => sameRows(b).length - sameRows(a).length)[0];
      let same = { n: 0 };
      if (pick) {
        await P.evaluate((r) => { const st = v29State(); st.q = r.bin; st.open = r.n; v29Repaint(document); }, { bin: pick.bin, n: pick.n });
        await P.waitForTimeout(200);
        same = await P.evaluate((n) => { const d = document.getElementById('v29-d' + n); return { n: d ? d.querySelectorAll('.v64-same [data-v64="row"]').length : -1 }; }, pick.n);
      }
      check('an open row names the same wine on our list: every other vintage and size of it', !!pick && same.n === sameRows(pick).length, ok({ pick: pick && pick.name, same, want: pick && sameRows(pick).length }));
      await A.context.close();
    }

    /* ================= 4. a grape page ================= */
    if (want('grape')) {
      const A = await device(); const P = A.page;
      await go(P, '#/v/grape/riesling');
      await shot(P, 'grape');
      const gp = await P.evaluate(() => ({
        glass: [...document.querySelectorAll('#v64-grape > ul [data-v64="wine"]')].map((b) => b.getAttribute('data-id')),
        rows: [...document.querySelectorAll('#v64-order li')].map((li) => ({ id: li.querySelector('[data-v64]').getAttribute('data-id'), kind: li.parentNode.previousElementSibling.getAttribute('data-kind'), hidden: li.hidden, meta: li.querySelector('.v64-soft').textContent })),
        all: (document.querySelector('[data-v64="allgrape"]') || {}).textContent || '',
        keys: v28House().wines.filter((w) => v28Grapes(w).some((g) => v53GrapeKey(g) === 'riesling')).map((w) => w.id)
      }));
      const glassWant = gp.keys.filter((id) => { const w = HOUSE_IDX[id]; return w && String(w.glass || '').trim(); });
      check('By the glass tonight: the grape\'s wines poured by the glass on the present list', gp.glass.length > 0 && JSON.stringify(gp.glass) === JSON.stringify(glassWant), ok({ got: gp.glass, glassWant }));
      const kinds = gp.rows.map((r) => r.kind);
      const kOrder = ['still', 'sparkling', 'sweet'];
      const orderOk = kinds.every((k, i) => !i || kOrder.indexOf(k) >= kOrder.indexOf(kinds[i - 1]));
      const glassFirst = kOrder.every((k) => { const of = gp.rows.filter((r) => r.kind === k).map((r) => !!String((HOUSE_IDX[r.id] || {}).glass || '').trim()); return of.every((g, i) => !i || !g || of[i - 1]); });
      const metaOk = gp.rows.every((r) => { const w = HOUSE_IDX[r.id]; return r.meta.indexOf((w.vintage || 'NV') + ' · ') === 0 && r.meta.length > (w.vintage || 'NV').length + 3; });
      check('On our list in order: still, sparkling, sweet; by the glass first; vintage and format on every row; eight, then All n', gp.rows.length === gp.keys.length && orderOk && glassFirst && metaOk && gp.rows.filter((r) => !r.hidden).length === Math.min(8, gp.rows.length) && (gp.rows.length <= 8 || gp.all === 'All ' + gp.rows.length), ok({ n: gp.rows.length, kinds, metaOk, glassFirst, all: gp.all }));
      if (gp.all) { await press(P, '[data-v64="allgrape"]'); await P.waitForTimeout(150); }
      const shown = await P.evaluate(() => [...document.querySelectorAll('#v64-order li')].filter((li) => !li.hidden).length);
      check('All n shows every row', shown === gp.rows.length, shown + ' of ' + gp.rows.length);
      await A.context.close();
    }
    check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  } finally { await browser.close(); }
  return results;
}
const HOUSE_IDX = {}; LIVE.forEach((w) => { HOUSE_IDX[w.id] = w; });

/* ---------- the mutations: [what, file, from, to, the check's name, the parts to run] ---------- */
const L = 'js/codex64.js';
const MUTATIONS = [
  ['Say it under no title', L, "    title.parentNode.insertBefore(p, title.nextSibling);", "    title.parentNode.appendChild(p);", 'Say it stands under the title', ['card']],
  ['the strip below At the table', L, "  table.parentNode.insertBefore(strip.firstChild, table);", "  table.parentNode.insertBefore(strip.firstChild, table.nextSibling);", 'the strip stands above At the table', ['card']],
  ['Celsius not computed', L, "function v64FtoC(f) { return Math.round((f-32) * 5 / 9); }", "function v64FtoC(f) { return Math.round(f / 3); }", 'Pour in both scales', ['card']],
  ['an age a year out', L, "  var n = now-y;", "  var n = now-y-1;", 'the age chip is computed', ['card']],
  ['They ask a later question', L, "  kept.forEach(function (k) { if (!hit && k && /guests ask/i.test(String(k.q || ''))) hit = k; });", "  kept.forEach(function (k) { if (k && /guests ask/i.test(String(k.q || ''))) hit = k; });\n  if (hit) hit = { a: String(hit.a).split('\\n\\nAsked:').slice(1).map(function (x) { return 'Asked:' + x; }).join('\\n\\n') };", 'They ask: the pack', ['card']],
  ['Next to it across sections', L, "  var same = v64Wines(h).filter(function (x) { return x.section === w.section && v64Price(x) > 0; });", "  var same = v64Wines(h).filter(function (x) { return v64Price(x) > 0; });", 'Next to it: the bottle', ['card']],
  ['a stale vintage count', L, "  b.textContent = t;\n  if (b.parentNode) b.parentNode.hidden = !t;", "  return;", 'On our list: n vintages', ['card']],
  ['a jump chip to no block', L, "V64_JUMPS.filter(function (j) { return !!card.querySelector('#' + j[0]); })", "V64_JUMPS.concat([['v54-nowhere', 'jTable']])", 'the jump row: every chip', ['card']],
  ['a past dish under Tonight', L, "  v64PairedDishes(h).forEach(function (d) {\n    v64Ladder(h, d).forEach(function (x) { if (x.id === id) out.push({ dish: d, tier: x.tier }); });", "  (h.dishes || []).concat(typeof v27Current === 'function' ? v27Current().dishes : []).filter(function (d) { return !!v64Pairing(d); }).forEach(function (d) {\n    v64Ladder(h, d).forEach(function (x) { if (x.id === id) out.push({ dish: d, tier: x.tier }); });", 'Tonight names only served dishes', ['card']],
  ['Without alcohol left open', L, "  v64FoldAlcohol(card);\n", '', 'Without alcohol is folded', ['card']],
  ['a jump that leaves its block shut', L, "    if (fold) fold.open = true;", "", 'a jump chip opens its block', ['card']],
  ['the flagship door left off', L, "  if (f) out.push(", "  if (false) out.push(", 'doors both ways', ['card']],
  ['a second helper drawing the doors', L, "  var doors = v64CodexDoors(id);", "  var doors = v64CodexDoors(id).concat(v64CodexDoors(id));", 'one helper names the In the Codex doors', ['card']],
  ['Studies keeping its chip', L, "    for (var i = 0; i < V48_ROOMS.length; i++) if (V48_ROOMS[i] && V48_ROOMS[i][0] === 'housestudies') { V48_ROOMS[i] = ['housedishes', v64W('dishesTab')]; return; }", "    for (var i = 0; i < V48_ROOMS.length; i++) if (V48_ROOMS[i] && V48_ROOMS[i][0] === 'housestudies') { V48_ROOMS.splice(i + 1, 0, ['housedishes', v64W('dishesTab')]); return; }", 'Dishes takes the chip of Wine studies', ['dishes']],
  ['a dish listed under one meal only', L, "    var inMeal = dishes.filter(function (d) { return Array.isArray(d.meals) && d.meals.indexOf(meal) >= 0; });", "    var inMeal = dishes.filter(function (d) { return Array.isArray(d.meals) && d.meals[0] === meal; });", 'the room lists every served paired dish', ['dishes']],
  ['a course left out of a tasting', L, "      (Array.isArray(t.courses) ? t.courses : []).forEach(function (c) {\n        var dishes", "      (Array.isArray(t.courses) ? t.courses : []).slice(1).forEach(function (c) {\n        var dishes", 'the tastings course by course', ['dishes']],
  ['a workshop on a dish off the menus', L, "  dishes.forEach(function (d) { v64Workshops(d).forEach(function (w) { ws.push({ d: d, w: w }); }); });", "  dishes.forEach(function (d) { v64Workshops(d).forEach(function (w) { ws.push({ d: d, w: w }); }); });\n  try { ws.push({ d: { name: 'Steak Tartare with Rye' }, w: v40Workshops()[0] }); } catch (e) { }", 'the Cellar Compass workshops', ['dishes']],
  ['an open point drawn where the pack follows the menu', L, "function v64OpenPoints(h) { return v64PairedDishes(h).filter(function (d) { return v64PairDiffers(h, d); }); }", "function v64OpenPoints(h) { return v64PairedDishes(h); }", 'the open points name every dish', ['dishes']],
  ['the ladder out of order', L, "var V64_TIERS = ['value', 'classic', 'splurge', 'half'];", "var V64_TIERS = ['half', 'value', 'classic', 'splurge'];", 'a dish\'s screen: the glass, then the bottles', ['dishes']],
  ['the menu\'s pair drawn twice where the pack follows it', L, "  if (mp && v64PairDiffers(h, d)) {", "  if (mp) {", 'where the dessert menu prints another pair', ['dishes']],
  ['Find a wine blind to the pairing', L, "      if (st && v64Str(st.q)) html = v64LadderHtml(st.q) + html;", "", 'a typed dish on the Wine list', ['dishes']],
  ['a price the list does not print', L, "  var n = Number(m[1].replace(/,/g, ''));", "  var n = Math.round(Number(m[1].replace(/,/g, '')) / 10) * 10;", 'a price the list prints', ['list']],
  ['the Wine list left unsorted', L, "          return (st.v64sort === 'down' ? pb-pa : pa-pb) || at[a.id]-at[b.id];", "          return at[a.id]-at[b.id];", 'the Wine list sorts by the parsed price', ['list']],
  ['40 rows a page', L, "(function () { try { if (typeof V29_PAGE !== 'undefined') V29_PAGE = 100; } catch (e) { } })();", "", 'the whole list shows 100 rows a page', ['list']],
  ['chips that scroll sideways', L, "    '.wrap .v64-wrap,.wrap #v29 .v28-chips{flex-wrap:wrap;overflow-x:visible}',", "    '.wrap .v64-wrap,.wrap #v29 .v28-chips{flex-wrap:nowrap;overflow-x:auto}',", 'the chips wrap', ['list']],
  ['a band a step wide', L, "['f100', 100, 150, 'band2']", "['f100', 100, 151, 'band2']", 'the finer bands', ['list']],
  ['a ceiling letting a glass in', L, "      if (st.v64ceil) rows = rows.filter(function (r) { return !r.glass && price(r) > 0 && price(r) <= st.v64ceil; });", "      if (st.v64ceil) rows = rows.filter(function (r) { return price(r) > 0 && price(r) <= st.v64ceil; });", 'a ceiling chip', ['list']],
  ['the sub sections not listed', L, "    if (subs.length > 1) {", "    if (subs.length > 99) {", 'the list\'s own sub section heads', ['list']],
  ['a stale card count', L, "  rows.forEach(function (r) { if (r.card && ids[r.card]) seen[r.card] = 1; });", "  rows.forEach(function (r) { if (r.card) seen[r.n] = 1; });", 'n cards, m on the list', ['list']],
  ['a sub chip that narrows nothing', L, "      if (st.v64sub) rows = rows.filter(function (r) { return r.place === st.v64sub; });", "", 'a sub section chip narrows', ['list']],
  ['a search in one band', L, "v64W('bandsLine', { n: cards.length, m: rest.length })", "v64W('bandsLine', { n: rows.length, m: 0 })", 'a search in two bands', ['list']],
  ['the same wine read across vineyards', L, "x.pk === r.pk && x.place === r.place && v64SameName(x.name, r.name); });", "x.pk === r.pk && v64SameName(x.name, r.name); });", 'an open row names the same wine', ['list']],
  ['a bottle under By the glass tonight', L, "  var glass = wines.filter(v64IsGlass);", "  var glass = wines.slice(0, 3);", 'By the glass tonight', ['grape']],
  ['sweet before still', L, "  ['still', 'sparkling', 'sweet'].forEach(function (k) {", "  ['sweet', 'sparkling', 'still'].forEach(function (k) {", 'On our list in order', ['grape']],
  ['All n showing eight', L, "    Array.prototype.forEach.call(doc.querySelectorAll('#v64-order .v64-more'), function (li) { li.hidden = false; });", "", 'All n shows every row', ['grape']],
  ['the tag left out of index.html', 'index.html', '<script src="js/codex64.js?v=1"></script>\n', '', 'index.html loads js/codex64.js once', ['static']],
  ['the worker left at codex-v129', 'sw.js', "const CACHE = 'codex-v131';", "const CACHE = 'codex-v129';", 'sw.js is codex-v130 or later', ['static']],
  ['a dash in the words', L, "  sayIt: 'Say it',", "  sayIt: 'Say it " + String.fromCharCode(0x2014) + " aloud',", 'codex64.js: no dash of any spelling', ['static']],
  ['a let in the layer', L, "var V64_ARGS = {};", "let V64_ARGS = {};", 'codex64.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof v29BarHtml === 'function') {\n  var _v64BarHtml", "if (true) {\n  var _v64BarHtml", 'codex64.js edits no earlier layer', ['static']],
  ['a judging word', L, "  tonight: 'Tonight',", "  tonight: 'The best tonight',", 'every word codex64 shows', ['static']],
  ['a name in the layer', L, "  stepUp: 'A step up',", "  stepUp: 'A step up, as Lizzy says',", 'codex64.js names nobody', ['static']],
  ['a wrapper added without the map', L, "if (typeof v29Act === 'function') {", "if (typeof v29Close === 'function') {\n  var _v64Close = v29Close;\n  v29Close = function () { return _v64Close.apply(this, arguments); };\n}\nif (typeof v29Act === 'function') {", 'the wrap map', ['static']],
  ['a page error', L, "  try { if (view === 'grape') v64Grape(root); } catch (e) { }", "  if (view === 'grape') setTimeout(function () { throw new Error('planted'); }, 0);", 'no page error on the walk', ['grape']]
];

(async () => {
  const shipped = await run({}, null, SHOTS);
  let failed = 0;
  shipped.forEach((r) => { console.log((r.pass ? '  ok    ' : '  FAIL  ') + r.name + (r.pass ? '' : '  :: ' + r.detail)); if (!r.pass) failed++; });
  console.log('');
  console.log('--- the mutations (codex64) ---');
  let caught = 0;
  const only = process.env.CODEX64_MUTATION || '';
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
  console.log('check-codex64: ' + shipped.filter((r) => r.pass).length + ' of ' + shipped.length + ' checks, ' + caught + ' of ' + MUTATIONS.length + ' mutations caught by name' + (failed ? ', ' + failed + ' FAILED' : ''));
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
