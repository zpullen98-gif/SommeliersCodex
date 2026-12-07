/* check-codex61: the gate of codex61, True tonight.

   node .scripts/check-codex61.js [Codex root]
   OOT_SHARED names the shared folder that holds the engine and the house pack
   (default C:/Users/zpull/WorldTable/static/shared); PLAYWRIGHT_MODULE, or the
   playwright the machine resolves, drives a headless chromium with service
   workers blocked at 390 by 844. The tree is served from disk through
   Playwright routes; no owner browser, mark or store is touched.

   One check per rule of the layer, each named, and one mutation per check:
   a scratch copy of one file, held in memory and served in place of the
   shipped one, that breaks the rule. The gate passes when every check passes
   on the shipped tree and every mutation fails the check it names. */
'use strict';
const fs = require('node:fs'), path = require('node:path');
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
function loadPlaywright() {
  const tries = [process.env.PLAYWRIGHT_MODULE, 'playwright', 'C:/Users/zpull/WorldTable/node_modules/playwright'].filter(Boolean);
  for (const t of tries) { try { return require(t); } catch (e) { } }
  throw new Error('no playwright: set PLAYWRIGHT_MODULE');
}
const { chromium } = loadPlaywright();
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
const PACK = JSON.parse(fs.readFileSync(path.join(shared, 'packs', 'brennans-new-orleans.v1.oothouse.json'), 'utf8')).house;
const LIST = (function () { try { return JSON.parse(fs.readFileSync(path.join(shared, 'packs', 'brennans-new-orleans.winelist.v1.json'), 'utf8')); } catch (e) { return null; } })();

/* the house's own rule for past, as codex60 reads it */
const isPast = (x) => !!x && typeof x.section === 'string' && x.section.trim().indexOf('Past ') === 0;
const day = (iso) => new Date(String(iso).slice(0, 10) + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/* the voice rule of the gates, for what the layer writes */
function voiceProblems(s) {
  const out = [];
  if (s.indexOf(String.fromCharCode(0x2014)) >= 0) out.push('a long dash');
  if (s.indexOf(String.fromCharCode(0x2013)) >= 0) out.push('an en dash');
  if (/\x20-{1,2}\x20/.test(s)) out.push('a spaced hyphen');
  if (/[^-]--[^-\w(]/.test(s.replace(/var\(--[\w-]+\)/g, ''))) out.push('a double hyphen');
  for (const ch of s) { const c = ch.codePointAt(0); if (c >= 0x2190) { out.push('a mark at or above U+2190'); break; } }
  return out;
}

/* ---------- one run of every check over the tree, with files overridden in memory ---------- */

async function run(over, onlyStatic) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : fs.readFileSync(path.join(root, rel), 'utf8');

  /* --- the static rules --- */
  const index = read('index.html'), sw = read('sw.js'), src = read('js/codex61.js');
  const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
  check('index.html loads js/codex61.js once with ?v=, after codex60.js and before boot.js',
    index.split('js/codex61.js?v=').length === 2 && scripts.indexOf('codex61.js') === scripts.indexOf('codex60.js') + 1 && scripts.indexOf('boot.js') > scripts.indexOf('codex61.js'));
  const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
  check('sw.js is codex-v126 or later and lists ./js/codex61.js once, after ./js/codex60.js',
    cache >= 126 && sw.split("'./js/codex61.js'").length === 2 && sw.indexOf("'./js/codex61.js'") > sw.indexOf("'./js/codex60.js'"), 'codex-v' + cache);
  const gates = fs.readdirSync(path.join(root, '.scripts')).filter((f) => /^check-[\w-]+\.c?js$/.test(f) && f !== 'check-codex61.js');
  const chainBad = gates.filter((f) => {
    /* check-winelist's own sandbox chain (codex28 to codex30 and codex60) is the one list that is not the page's */
    const t = read(path.join('.scripts', f)).replace(/^\s*'codex23\.js'.*'codex30\.js', 'codex60\.js', 'boot\.js'\];$/m, '');
    return /'codex60\.js'\s*\]?\s*(?::\s*\[\s*\]\s*)?,\s*\[?\s*'boot\.js'/.test(t);
  });
  check('the chain rule: every gate that lists codex60.js then boot.js lists codex61.js between', chainBad.length === 0, chainBad.join(', '));
  check('codex61.js: no dash of any spelling, nothing at or above U+2190', voiceProblems(src).length === 0, voiceProblems(src).join(', '));
  const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''");
  check('codex61.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
  const lines = src.split('\n');
  const wraps = [], unguarded = [];
  lines.forEach((l, i) => {
    const m = /^\s*var _v61\w+ = (\w+);/.exec(l);
    if (!m) return;
    wraps.push(m[1]);
    if (!new RegExp("^\\s*if \\(typeof " + m[1] + " === 'function'\\) \\{\\s*$").test(lines[i - 1] || '')) unguarded.push(m[1]);
  });
  check('codex61.js edits no earlier layer: every wrapper (' + wraps.length + ') is typeof guarded, the guard on the line above it', wraps.length >= 10 && unguarded.length === 0, unguarded.join(', '));
  const words = (function () { const m = /var V61_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
  const wordProblems = words.split('\n').map(voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
  check('every word codex61 shows is V61_WORDS\'s, in the voice of the house', words.length > 0 && wordProblems.length === 0, wordProblems.join('; '));
  check('codex61.js writes no date the pack holds', !/\b20\d\d-\d\d-\d\d\b|\b\d{1,2} (January|February|March|April|May|June|July|August|September|October|November|December) 20\d\d\b/.test(src.replace(/\/\*[\s\S]*?\*\//g, '')));
  check('codex61.js names nobody', !/Lizzy/.test(src));
  if (onlyStatic) return results;

  /* --- the drawn rules, in a browser --- */
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  try {
    async function device() {
      const gate = { hold: false };
      const context = await browser.newContext({ serviceWorkers: 'block', viewport: { width: 390, height: 844 }, timezoneId: 'America/New_York' });
      await context.route('**/*', async (route) => {
        const url = new URL(route.request().url());
        if (url.origin !== 'http://codex.test') return route.fulfill({ status: 404, body: '' });
        const isShared = url.pathname.startsWith('/shared/'), dir = isShared ? shared : root, prefix = isShared ? '/shared/' : '/codex/';
        if (!url.pathname.startsWith(prefix)) return route.fulfill({ status: 404, body: '' });
        const rel = decodeURIComponent(url.pathname.slice(prefix.length)) || 'index.html';
        const file = path.resolve(dir, rel);
        if (!file.startsWith(dir + path.sep)) return route.fulfill({ status: 404, body: '' });
        if (isShared && /^packs\//.test(rel)) while (gate.hold) await new Promise((r) => setTimeout(r, 50));
        let body;
        if (!isShared && Object.prototype.hasOwnProperty.call(over, rel)) body = Buffer.from(over[rel]);
        else if (fs.existsSync(file) && fs.statSync(file).isFile()) body = fs.readFileSync(file);
        else return route.fulfill({ status: 404, body: '' });
        if (!isShared && rel === 'index.html' && !body.toString().includes('../shared/oot-house.js')) body = Buffer.from(body.toString().replace('<script src="js/data-questions.js', '<script src="../shared/oot-house.js"></script><script src="../shared/oot-house-ui.js"></script>\n<script src="js/data-questions.js'));
        return route.fulfill({ contentType: mime[path.extname(file)] || 'application/octet-stream', body });
      });
      const page = await context.newPage();
      page.on('pageerror', (e) => errors.push(e.message));
      return { context, page, gate };
    }
    const text = (page) => page.evaluate(() => (document.getElementById('app') || document.body).innerText);
    const booted = (page) => page.waitForFunction(() => typeof V32 !== 'undefined' && V32.booted && typeof v32HasHouse === 'function' && v32HasHouse(), null, { timeout: 20000 });

    const { context, page, gate } = await device();
    await page.goto('http://codex.test/codex/?nosw#/v/brennans');
    await booted(page);
    await page.waitForTimeout(300);

    /* 1. second choices */
    /* every wine's drawn second choices against the pack's own pairings, read through codex28's v28KV */
    const block = await page.evaluate(() => {
      const h = v28House(), past = (x) => !!x && typeof x.section === 'string' && x.section.trim().indexOf('Past ') === 0;
      return h.wines.map((w) => {
        const html = v28WineBlock(h, w);
        const i = html.indexOf(v28W('secondFor'));
        const tail = i < 0 ? '' : html.slice(i, html.indexOf('</ul>', i));
        const named = (d) => tail.indexOf(v28Esc(d.name)) >= 0;
        const sec = (h.dishes || []).filter((d) => { const p = v28KV(d, 'pairing'); return p && p.secondId === w.id; });
        return { id: w.id, leak: sec.filter((d) => past(d) && named(d)).length, kept: sec.filter((d) => !past(d) && named(d)).length, past: sec.filter(past).length };
      });
    });
    const pastDishes = PACK.dishes.filter(isPast);
    const leaks = block.filter((b) => b.leak).map((b) => b.id);
    const kept = block.reduce((n, b) => n + b.kept, 0), asked = block.reduce((n, b) => n + b.past, 0);
    check('a card\'s second choices name served dishes only (' + pastDishes.length + ' past dishes in the pack)', pastDishes.length > 0 && asked > 0 && leaks.length === 0 && kept > 0, 'past dish drawn on ' + leaks.join(', ') + ' (' + asked + ' past seconds, ' + kept + ' served drawn)');

    /* 3. both dates in every head */
    const listDay = day((LIST && LIST.readOn) || PACK.sources.filter((s) => /^https:\/\/hub\.binwise\.com\//.test(s.url || '')).map((s) => s.readOn).sort().pop());
    const want = 'Wine list printed ' + listDay + ' \u00b7 Menus read ' + day(PACK.menusReadOn);
    const heads = [];
    for (const room of ['brennans', 'housestudies', 'houserehearsal', 'housereference', 'champagne']) {
      await page.evaluate((v) => v32Go({ view: v }, 'push'), room);
      await page.waitForTimeout(150);
      heads.push(room + ': ' + await page.evaluate(() => { const h = document.querySelector('#app .v48-flow > .viewhead'); return h ? h.innerText.replace(/\n/g, ' / ') : ''; }));
    }
    check('both dates in the head of every Brennan\'s room, read from the pack and the list', heads.every((h) => h.indexOf(want) >= 0 && !/menus read \d/.test(h)), heads.filter((h) => h.indexOf(want) < 0).join(' | '));

    /* 5. one price format in the Wine list's rows */
    await page.evaluate(() => v32Go({ view: 'brennans' }, 'push'));
    await page.waitForTimeout(200);
    const tags = await page.evaluate(() => Array.from(document.querySelectorAll('.v28-row .v28-price')).map((x) => x.textContent));
    const ONE = /^(was )?\$\d{1,3}(,\d{3})*(\.\d\d)?( a glass| a bottle| a half bottle)?( \u00b7 \$\d{1,3}(,\d{3})*(\.\d\d)?( a glass| a bottle| a half bottle)?)*$/;
    const odd = tags.filter((t) => !ONE.test(t) || /\.00\b/.test(t));
    const house = PACK.wines.find((w) => !isPast(w) && (w.prices || []).length === 1 && /^\$\d+\.00$/.test(w.prices[0].printed) && /^By the glass$/.test(w.prices[0].meal));
    const houseTag = house ? await page.evaluate((id) => { const r = document.querySelector('.v28-row[data-id="' + id + '"] .v28-price'); return r ? r.textContent : ''; }, house.id) : '';
    check('one price format in the rows ("$30 a glass", "$12,500")', tags.length > 40 && odd.length === 0 && (!house || houseTag === '$' + Number(house.prices[0].printed.slice(1)) + ' a glass') && tags.some((t) => /,\d{3}/.test(t)), odd.slice(0, 5).join(' | ') + ' ' + houseTag);

    /* 4. a past card as it was */
    const pastGlass = PACK.wines.find((w) => isPast(w) && (w.prices || []).length === 1 && /glass$/.test(w.prices[0].printed));
    await page.evaluate((id) => v32Go({ view: 'cellar', arg: id }, 'push'), pastGlass.id);
    await page.waitForTimeout(300);
    const past = await page.evaluate(() => {
      const c = document.querySelector('#v28-card');
      if (!c) return {};
      const chip = c.querySelector('.v28-price-line .lvltag');
      const dt = Array.from(c.querySelectorAll('dt')).find((d) => d.textContent === 'By the glass');
      return { chip: chip ? chip.textContent : '', fact: dt ? dt.nextElementSibling.textContent : '', heads: Array.from(c.querySelectorAll('h3')).map((x) => x.textContent) };
    });
    const wasLine = 'was $' + pastGlass.prices[0].printed.replace(/^\$(\d+).*$/, '$1') + ' a glass';
    check('a past card reads "As it was poured" and its price "was $40 a glass"', past.chip === wasLine && past.fact === wasLine && (past.heads || []).indexOf('As it was poured') >= 0 && (past.heads || []).indexOf('At the table') < 0, JSON.stringify(past));
    const servedCard = PACK.wines.find((w) => !isPast(w) && (w.prices || []).length);
    await page.evaluate((id) => v32Go({ view: 'cellar', arg: id }, 'push'), servedCard.id);
    await page.waitForTimeout(200);
    const served = await page.evaluate(() => Array.from(document.querySelectorAll('#v28-card h3')).map((x) => x.textContent));
    check('a served card keeps "At the table"', served.indexOf('At the table') >= 0 && served.indexOf('As it was poured') < 0, served.join(', '));

    /* 6. counts from the data */
    await page.evaluate(() => v32Go({ view: 'cellarcompass' }, 'push'));
    await page.waitForTimeout(300);
    const compass = await page.evaluate(() => Array.from(document.querySelectorAll('.v40-boundary')).map((x) => x.textContent).join(' '));
    check('the Compass note carries no written count of wine records and names the day of its review', compass.length > 0 && !/\d[\d,]*\s+developed wine records/.test(compass) && compass.indexOf(day('2026-10-15')) >= 0, compass);

    /* 2. cold addresses, on a fresh device whose pack read is held */
    async function cold(hash) {
      const d = await device();
      d.gate.hold = true;
      await d.page.goto('http://codex.test/codex/?nosw' + hash);
      await d.page.waitForTimeout(1200);
      const before = await text(d.page);
      d.gate.hold = false;
      await booted(d.page);
      await d.page.waitForTimeout(1500);
      const after = await text(d.page);
      await d.context.close();
      return { before, after };
    }
    const full = await cold('#/v/fulllist');
    check('a cold whole list says the list is being read, then draws it', /Reading the restaurant's list/.test(full.before) && !/no full list yet/.test(full.before) && /3,560/.test(full.after), full.before.slice(-200) + ' || ' + full.after.slice(-200));
    const walk = await cold('#/v/houserecite');
    check('a cold Our list by heart says the list is being read, then deals a walk, never "0 calls made"', /The walk opens once it is read/.test(walk.before) && !/0 calls made/.test(walk.before + walk.after) && /Call 1 of \d+/.test(walk.after), walk.before.slice(-200) + ' || ' + walk.after.slice(-200));

    /* the house quiz: started, then the page loaded again with the pack held */
    const q = await device();
    await q.page.goto('http://codex.test/codex/?nosw#/v/houserehearsal');
    await booted(q.page);
    await q.page.waitForTimeout(300);
    await q.page.click('[data-v32="drilllist"]');
    await q.page.waitForFunction(() => S.view === 'quiz');
    q.gate.hold = true;
    await q.page.reload();
    await q.page.waitForTimeout(1200);
    const qBefore = await q.page.evaluate(() => ({ view: S.view, text: (document.getElementById('app') || document.body).innerText }));
    q.gate.hold = false;
    await q.page.waitForFunction(() => S.view === 'quiz', null, { timeout: 15000 }).catch(() => null);
    await q.page.waitForTimeout(500);
    const qAfter = await q.page.evaluate(() => ({ view: S.view, section: S.section, hash: location.hash, bank: /question bank/.test((document.getElementById('app') || document.body).innerText) }));
    await q.context.close();
    check('a cold house quiz waits in Service rehearsal with the truth, then deals the same round, never the course bank',
      (qBefore.view === 'quiz' || (qBefore.view === 'houserehearsal' && /round you were in opens afresh/.test(qBefore.text))) && !/question bank/.test(qBefore.text)
      && qAfter.view === 'quiz' && qAfter.section === 'Our List' && qAfter.hash === '#/v/quiz' && !qAfter.bank, JSON.stringify({ before: qBefore.view, after: qAfter }));
    await context.close();
  } finally {
    await browser.close();
  }
  check('no page error', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

/* ---------- the mutations ---------- */

const L61 = 'js/codex61.js';
const MUTATIONS = [
  ['the wine block given the whole house', L61, 'args[0] = v61ServedDishes(h);', 'args[0] = h;', 'a card\'s second choices name served dishes only', false],
  ['the cold list left to say no list', L61, "if (typeof html !== 'string' || !v61Cold() || typeof v29W !== 'function') return html;", 'return html;', 'a cold whole list says the list is being read', false],
  ['the cold walk left to its end screen', L61, "if (typeof S !== 'undefined' && S && !S._v27hr) {", 'if (false) {', 'a cold Our list by heart says the list is being read', false],
  ['the house round left unmarked', L61, 'out.v61q = V61_Q.kind;', '', 'a cold house quiz waits in Service rehearsal', false],
  ['the list date left out of the head', L61, "if (list) parts.push(v61W('listPrinted', { date: v61Date(list) }));", '', 'both dates in the head of every Brennan\'s room', false],
  ['the past card drawn as a served one', L61, 'if (!past) return out;', 'return out;', 'a past card reads "As it was poured"', false],
  ['the past heading on a served card', L61, 'if (!past) return out;', 'past = true;', 'a served card keeps "At the table"', false],
  ['cents kept on a whole price', L61, 'var t = (Math.round(n * 100) % 100 === 0) ? String(Math.round(n)) : n.toFixed(2);', 'var t = n.toFixed(2);', 'one price format in the rows', false],
  ['the written count kept', L61, 'var V61_COUNT = /\\b\\d[\\d,]*\\s+developed wine records\\b/;', 'var V61_COUNT = /^$/;', 'the Compass note carries no written count', false],
  ['the tag left out of index.html', 'index.html', '<script src="js/codex61.js?v=1"></script>\n', '', 'index.html loads js/codex61.js once', true],
  ['the worker left at codex-v125', 'sw.js', "const CACHE = 'codex-v129';", "const CACHE = 'codex-v125';", 'sw.js is codex-v126 or later', true],
  ['the worker not listing codex61.js', 'sw.js', "  './js/codex61.js',\n", '', 'sw.js is codex-v126 or later', true],
  ['a gate list going from codex60.js to boot.js', '.scripts/check-nav.js', "const layers = require(path.join(__dirname, 'lib', 'chain.cjs')).after(JS, [", "const layers = ['codex60.js', '" + "boot.js'] || require(path.join(__dirname, 'lib', 'chain.cjs')).after(JS, [", 'the chain rule', true],
  ['a dash in the words', L61, "  asPoured: 'As it was poured',", "  asPoured: 'As it was poured " + String.fromCharCode(0x2014) + " then',", 'codex61.js: no dash of any spelling', true],
  ['a let in the layer', L61, "var V61_LIST_HOST = /^https:\\/\\/hub\\.binwise\\.com\\//;", "let V61_LIST_HOST = /^https:\\/\\/hub\\.binwise\\.com\\//;", 'codex61.js declares with var and function only', true],
  ['an unguarded wrapper', L61, "if (typeof v40Data === 'function') {", 'if (true) {', 'codex61.js edits no earlier layer', true],
  ['a spaced hyphen in a word', L61, "  reciteHead: 'Our list by heart',", "  reciteHead: 'Our list - by heart',", 'every word codex61 shows is V61_WORDS', true],
  ['a date written into the layer', L61, "  menusRead: 'Menus read {date}',", "  menusRead: 'Menus read 29 November 2026',", 'codex61.js writes no date the pack holds', true]
];

(async () => {
  const shipped = await run({}, false);
  let failed = 0;
  shipped.forEach((r) => { console.log((r.pass ? '  ok    ' : '  FAIL  ') + r.name + (r.pass ? '' : '  :: ' + r.detail)); if (!r.pass) failed++; });
  console.log('');
  console.log('--- the mutations (codex61) ---');
  let caught = 0;
  for (const [what, rel, from, to, name, onlyStatic] of MUTATIONS) {
    const orig = fs.readFileSync(path.join(root, rel), 'utf8');
    if (orig.indexOf(from) < 0) { console.log('  FAIL  ' + what + ': its text is not in ' + rel); failed++; continue; }
    const res = await run({ [rel]: orig.split(from).join(to) }, onlyStatic);
    const hit = res.filter((r) => !r.pass && r.name.indexOf(name) === 0);
    if (hit.length) { caught++; console.log('  ok    ' + what + ': caught by "' + hit[0].name + '"'); }
    else { failed++; console.log('  FAIL  ' + what + ': not caught by a check named "' + name + '"'); }
  }
  console.log('');
  console.log('check-codex61: ' + shipped.filter((r) => r.pass).length + ' of ' + shipped.length + ' checks, ' + caught + ' of ' + MUTATIONS.length + ' mutations caught by name' + (failed ? ', ' + failed + ' FAILED' : ''));
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
