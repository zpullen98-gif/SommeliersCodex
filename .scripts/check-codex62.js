/* check-codex62: the gate of codex62, Today.

   node .scripts/check-codex62.js [Codex root]
   OOT_SHARED names the shared folder that holds the engine and the house pack
   (default C:/Users/zpull/WorldTable/static/shared); PLAYWRIGHT_MODULE, or the
   playwright the machine resolves, drives a headless chromium with service
   workers blocked at 390 by 844. The tree is served from disk through
   Playwright routes; no owner browser, mark or store is touched. CODEX_SHOTS,
   when set, names a folder for Home's screenshots on a fresh device and after
   a round.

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
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
const PACK_REL = 'packs/brennans-new-orleans.v1.oothouse.json';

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

async function run(over, onlyStatic, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : fs.readFileSync(path.join(root, rel), 'utf8');

  /* --- the static rules --- */
  const index = read('index.html'), sw = read('sw.js'), src = read('js/codex62.js');
  const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
  check('index.html loads js/codex62.js once with ?v=, after codex61.js and before boot.js',
    index.split('js/codex62.js?v=').length === 2 && scripts.indexOf('codex62.js') === scripts.indexOf('codex61.js') + 1 && scripts.indexOf('boot.js') > scripts.indexOf('codex62.js'));
  const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
  check('sw.js is codex-v127 or later and lists ./js/codex62.js once, after ./js/codex61.js',
    cache >= 127 && sw.split("'./js/codex62.js'").length === 2 && sw.indexOf("'./js/codex62.js'") > sw.indexOf("'./js/codex61.js'"), 'codex-v' + cache);
  const gates = fs.readdirSync(path.join(root, '.scripts')).filter((f) => /^check-[\w-]+\.c?js$/.test(f) && f !== 'check-codex62.js');
  const chainBad = gates.filter((f) => {
    const t = read(path.join('.scripts', f)).replace(/^\s*'codex23\.js'.*'codex30\.js', 'codex60\.js', 'boot\.js'\];$/m, '');
    return /'codex61\.js'\s*\]?\s*(?::\s*\[\s*\]\s*)?,\s*\[?\s*'boot\.js'/.test(t);
  });
  check('the chain rule: every gate that lists codex61.js then boot.js lists codex62.js between', chainBad.length === 0, chainBad.join(', '));
  check('codex62.js: no dash of any spelling, nothing at or above U+2190', voiceProblems(src).length === 0, voiceProblems(src).join(', '));
  const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''");
  check('codex62.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
  const lines = src.split('\n');
  const wraps = [], unguarded = [];
  lines.forEach((l, i) => {
    const m = /^\s*var _v62\w+ = (\w+);/.exec(l);
    if (!m) return;
    wraps.push(m[1]);
    if (!new RegExp("^\\s*if \\(typeof " + m[1] + " === 'function'\\) \\{\\s*$").test(lines[i - 1] || '')) unguarded.push(m[1]);
  });
  check('codex62.js edits no earlier layer: every wrapper (' + wraps.length + ') is typeof guarded, the guard on the line above it', wraps.length >= 15 && unguarded.length === 0, unguarded.join(', '));
  const words = (function () { const m = /var V62_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
  const wordProblems = words.split('\n').map(voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
  check('every word codex62 shows is V62_WORDS\'s, in the voice of the house', words.length > 0 && wordProblems.length === 0, wordProblems.join('; '));
  check('codex62.js names nobody', !/Lizzy/.test(src));
  if (onlyStatic) return results;

  /* --- the drawn rules, in a browser --- */
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  try {
    async function device() {
      const dev = { packText: null };
      const context = await browser.newContext({ serviceWorkers: 'block', viewport: { width: 390, height: 844 }, timezoneId: 'America/New_York' });
      /* every parse of the shipped pack's text, counted before any script runs */
      await context.addInitScript(() => {
        const parse = JSON.parse;
        window.__packParses = 0;
        JSON.parse = function (t) { if (typeof t === 'string' && t.length > 1e6 && /"format"\s*:\s*"oot-house-pack"/.test(t.slice(0, 200))) window.__packParses++; return parse.apply(this, arguments); };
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
        if (isShared && rel === PACK_REL && dev.packText) body = Buffer.from(dev.packText);
        else if (!isShared && Object.prototype.hasOwnProperty.call(over, rel)) body = Buffer.from(over[rel]);
        else if (fs.existsSync(file) && fs.statSync(file).isFile()) body = fs.readFileSync(file);
        else return route.fulfill({ status: 404, body: '' });
        if (!isShared && rel === 'index.html' && !body.toString().includes('../shared/oot-house.js')) body = Buffer.from(body.toString().replace('<script src="js/data-questions.js', '<script src="../shared/oot-house.js"></script><script src="../shared/oot-house-ui.js"></script>\n<script src="js/data-questions.js'));
        return route.fulfill({ contentType: mime[path.extname(file)] || 'application/octet-stream', body });
      });
      const page = await context.newPage();
      page.on('pageerror', (e) => errors.push(e.message));
      dev.context = context; dev.page = page;
      return dev;
    }
    const booted = (page) => page.waitForFunction(() => typeof V32 !== 'undefined' && V32.booted && typeof v32HasHouse === 'function' && v32HasHouse(), null, { timeout: 30000 });
    const settled = async (page) => { await page.evaluate(() => Promise.resolve(typeof V27_BOOT_PACK !== 'undefined' ? V27_BOOT_PACK : null).then(() => 1, () => 1)); await page.waitForTimeout(150); };
    const home = async (page) => { await page.evaluate(() => { v32Go({ view: 'home' }, 'push'); }); await page.waitForTimeout(80); };
    /* Home's card read against the functions each source keeps */
    const card = (page) => page.evaluate(() => {
      const sec = document.querySelector('#view .v62-today');
      const welcome = document.querySelector('#view .v42-welcome');
      const pill = document.querySelector('nav.v32nav .v32pill');
      const rows = sec ? [...sec.querySelectorAll('.v62-lines [data-v62]')].map((b) => ({ act: b.getAttribute('data-v62'), n: Number(b.getAttribute('data-v62n')) })) : [];
      const want = {
        list: v53HouseDue().weak, theory: dueList().length, atlas: v56Due().total, grapes: v57DueCards().length,
        producers: v58DueCards().length, champagne: v59DueCards().length
      };
      return {
        has: !!sec, above: !!(sec && welcome && (sec.compareDocumentPosition(welcome) & 4)),
        first: sec ? (sec.querySelector('.v62-before') ? sec.querySelector('.v62-before').compareDocumentPosition(sec.querySelector('.v62-lines')) & 4 : 0) : 0,
        doors: sec ? [...sec.querySelectorAll('.v62-before [data-v62]')].map((b) => b.getAttribute('data-v62')).join(',') : '',
        rows, want, sum: sec ? sec.querySelector('.v62-sum').textContent : '', pill: pill ? Number.parseInt(pill.textContent, 10) : 0,
        total: v32DueToday().total, cont: sec ? [...sec.querySelectorAll('.v62-cont [data-v62]')].map((b) => b.getAttribute('data-v62') + ':' + b.textContent).join('|') : ''
      };
    });
    const agree = (c) => c.rows.length === 6 && c.rows.every((r) => r.n === c.want[r.act]);

    /* ---------- a fresh device ---------- */
    const A = await device();
    await A.page.goto('http://codex.test/codex/?nosw#/');
    await booted(A.page); await settled(A.page);
    await home(A.page);
    const fresh = await card(A.page);
    if (shots) { fs.mkdirSync(shots, { recursive: true }); await A.page.screenshot({ path: path.join(shots, 'home-fresh-device.png'), fullPage: true }); }
    check('the Today card stands above the present Home, Before service its first line with the three doors of the rehearsal',
      fresh.has && fresh.above && !!fresh.first && fresh.doors === 'recall,say,guest', JSON.stringify(fresh));
    check('one line per source, in order, each figure the source\'s own function\'s',
      fresh.rows.map((r) => r.act).join(',') === 'list,theory,atlas,grapes,producers,champagne' && agree(fresh), JSON.stringify(fresh.rows) + ' ' + JSON.stringify(fresh.want));
    check('the pill is absent on a fresh device, and the day\'s ten new are a second figure',
      fresh.pill === 0 && fresh.total === 0 && /^Nothing due · 10 new left today$/.test(fresh.sum), JSON.stringify(fresh));
    const doors = {};
    for (const [act, ok] of [['say', 'housesay'], ['guest', 'houseguest'], ['recall', 'deck'], ['theory', 'quiz']]) {
      await home(A.page);
      const sel = '#view .v62-today [data-v62="' + act + '"]';
      if (!(await A.page.locator(sel).count())) { doors[act] = false; continue; }
      await A.page.click(sel);
      await A.page.waitForTimeout(150);
      doors[act] = await A.page.evaluate(() => S.view);
      doors[act] = doors[act] === ok;
      await A.page.evaluate(() => { if (S.view === 'quiz') { S.mode = null; S.pool = []; } });
    }
    check('each door opens its own round: recall, say the pour, guest, the level\'s daily round', Object.values(doors).every(Boolean), JSON.stringify(doors));

    /* ---------- reviews seeded: three of the level's questions and two grape cards due yesterday ---------- */
    await A.page.evaluate(() => {
      QUESTIONS.slice(0, 3).forEach((q) => { ST.srs[qKey(q)] = { ef: 2.5, iv: 1, n: 1, due: '2000-01-01' }; });
      stSave();
      const o = v57Rec(); v57CardBook().list.slice(0, 2).forEach((c) => { o.c[c.id] = { ef: 2.5, iv: 1, n: 1, due: '2000-01-01' }; }); v57Put(o);
    });
    await home(A.page);
    const seeded = await card(A.page);
    check('the pill counts reviews across every schedule, never new: 3 questions and 2 grape cards read 5',
      seeded.pill === 5 && seeded.total === 5 && /^5 due · 10 new left today$/.test(seeded.sum), JSON.stringify(seeded));
    check('a stale count: after answers every figure moves with them', agree(seeded), JSON.stringify(seeded.rows));

    /* the round: the three missed (a miss is due today by codex3's rule), the two grape cards graded Again */
    await A.page.evaluate(() => {
      QUESTIONS.slice(0, 3).forEach((q) => statRecord(q, false));
      v57CardBook().list.slice(0, 2).forEach((c) => v57Sched('c', c.id, false));
    });
    await home(A.page);
    const after = await card(A.page);
    const dealt = await A.page.evaluate(() => {
      startDaily();
      const met = QUESTIONS.slice(0, 3).map(v62QId);
      const ids = (S.pool || []).map(v62QId);
      const out = { view: S.view, again: ids.filter((id) => met.indexOf(id) >= 0).length, n: ids.length };
      S.mode = null; S.pool = []; v32Go({ view: 'home' }, 'push');
      return out;
    });
    check('a stale count: after a round the card agrees with every source', agree(after), JSON.stringify(after.rows) + ' ' + JSON.stringify(after.want));
    check('after a round the pill does not refill: what was met today is not due today',
      after.pill === 0 && after.total === 0 && after.want.theory === 0 && after.want.grapes === 0, JSON.stringify(after));
    check('a question answered today is not dealt again today', dealt.view === 'quiz' && dealt.again === 0 && dealt.n === 10, JSON.stringify(dealt));
    if (shots) await A.page.screenshot({ path: path.join(shots, 'home-after-round.png'), fullPage: true });

    /* the day's ten new met (the seeded questions and cards had schedules, so none of them was new) */
    const done = await A.page.evaluate(() => {
      const srs = ST.srs;
      QUESTIONS.filter((q) => !srs[qKey(q)]).slice(0, 10).forEach((q) => statRecord(q, true));
      v32Go({ view: 'home' }, 'push');
      const sum = document.querySelector('#view .v62-sum').textContent;
      const view0 = S.view; startDaily(); const view1 = S.view;
      return { sum, left: v62NewLeft(), dealt: view1 !== view0 };
    });
    check('the new allowance is ten a day: with ten met and nothing due, Done for today, and nothing dealt',
      done.left === 0 && done.sum === 'Done for today' && !done.dealt, JSON.stringify(done));

    /* ---------- continue: the last page and its scroll ---------- */
    await A.page.evaluate(() => v32Go(v32Parse('#/v/grape/chardonnay'), 'push'));
    await A.page.waitForTimeout(200);
    await A.page.evaluate(() => window.scrollTo(0, 700));
    await A.page.waitForTimeout(500);
    await A.page.evaluate(() => { window.scrollTo(0, 701); window.dispatchEvent(new Event('scroll')); });
    await A.page.waitForTimeout(100);
    await home(A.page);
    const cont = await card(A.page);
    if (await A.page.locator('#view .v62-today [data-v62="cont"]').count()) await A.page.click('#view .v62-today [data-v62="cont"]');
    await A.page.waitForTimeout(400);
    const back = await A.page.evaluate(() => ({ hash: location.hash, y: Math.round(window.scrollY), view: S.view }));
    check('Continue: Home offers the last page, and opens it at its scroll',
      /^cont:Continue/.test(cont.cont) && back.hash === '#/v/grape/chardonnay' && Math.abs(back.y - 700) <= 2, JSON.stringify({ cont: cont.cont, back }));

    /* ---------- Back from a round asks first, and the round is kept ---------- */
    let answer = false, asked = 0;
    A.page.on('dialog', (d) => { asked++; return answer ? d.accept() : d.dismiss(); });
    await A.page.evaluate(() => {
      const srs = ST.srs;
      S.pool = QUESTIONS.filter((q) => !srs[qKey(q)]).slice(20, 26); S.mode = 'daily'; S.idx = 2; S.correct = 1; S.results = [{ ok: true }, { ok: false }];
      resetQ(); S.view = 'quiz'; V32.pend = 'push'; render();
    });
    await A.page.evaluate(() => v32Back());
    await A.page.waitForTimeout(150);
    const stayed = await A.page.evaluate(() => S.view);
    answer = true;
    await A.page.evaluate(() => v32Back());
    await A.page.waitForTimeout(300);
    await home(A.page);
    const kept = await card(A.page);
    let resumed = null;
    if (/^resume:/.test(kept.cont)) {
      await A.page.click('#view .v62-today [data-v62="resume"]');
      await A.page.waitForTimeout(200);
      resumed = await A.page.evaluate(() => ({ view: S.view, idx: S.idx, n: S.pool.length, results: S.results.length }));
    }
    check('Back from a round asks first: refused, the round stays', asked >= 1 && stayed === 'quiz', JSON.stringify({ asked, stayed }));
    check('the round left is kept: Home offers it, and it resumes where it stood',
      !!resumed && resumed.view === 'quiz' && resumed.idx === 2 && resumed.n === 6 && resumed.results === 2, JSON.stringify({ cont: kept.cont, resumed }));
    await A.page.evaluate(() => { S.mode = null; S.pool = []; S.view = 'home'; render(); });

    /* ---------- speed: a save inside an answer serialises no house row ---------- */
    const speed = await A.page.evaluate(() => {
      if (!Array.isArray(ST.cellar) || !ST.cellar.length) ST.cellar = [{ id: 'cl-v62test', name: 'A test bottle' }];
      stSave();
      const str = JSON.stringify;
      let rows = 0, whole = 0;
      JSON.stringify = function (v) { if (v === ST.cellar) rows++; if (v === ST) whole++; return str.apply(this, arguments); };
      const qs = QUESTIONS.slice(40, 43);
      try { statRecord(qs[0], true); const r1 = rows; statRecord(qs[1], true); statRecord(qs[2], false); var second = rows - r1; } finally { JSON.stringify = str; }
      const saved = localStorage.getItem('codexStats');
      return { rows, whole, second, same: saved === str(ST) };
    });
    check('a save inside an answer does not write the house\'s rows again when the house did not change',
      speed.whole === 0 && speed.rows <= 1 && speed.second === 0 && speed.same, JSON.stringify(speed));
    const changed = await A.page.evaluate(() => {
      ST.cellar[0].v62mark = 'kept'; stSave();
      ST.cellar[0].v62mark = 'moved'; stSave();
      statRecord(QUESTIONS[50], true);
      const o = JSON.parse(localStorage.getItem('codexStats'));
      return o.cellar[0].v62mark;
    });
    check('a house change is saved whole, and an answer after it keeps the change', changed === 'moved', changed);

    /* ---------- the pack: not parsed again when its edition is unchanged ---------- */
    const p1 = await A.page.evaluate(() => ({ parses: window.__packParses, skipped: V62_PACK.skipped }));
    await A.page.goto('http://codex.test/codex/?nosw&again=1#/');
    await booted(A.page); await settled(A.page);
    const p2 = await A.page.evaluate(() => ({ parses: window.__packParses, skipped: V62_PACK.skipped, applied: V62_PACK.applied, why: V62_PACK.why, house: v32HasHouse(), seen: localStorage.getItem('oot-codex-pack-seen-v1'), list: v27List().map((h) => h.id) }));
    check('the shipped pack is not parsed again when its edition is unchanged', p1.parses > 0 && p2.parses === 0 && p2.skipped === 1 && p2.house, JSON.stringify({ p1, p2 }));
    A.packText = fs.readFileSync(path.join(shared, PACK_REL), 'utf8').replace(/"exportedAt"\s*:\s*"[^"]+"/, '"exportedAt": "2099-01-01T00:00:00.000Z"');
    await A.page.goto('http://codex.test/codex/?nosw&again=2#/');
    await booted(A.page); await settled(A.page);
    const p3 = await A.page.evaluate(() => ({ parses: window.__packParses, skipped: V62_PACK.skipped }));
    check('a new edition of the pack is read', p3.parses > 0 && p3.skipped === 0, JSON.stringify(p3));
    await A.context.close();
    check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  } finally { await browser.close(); }
  return results;
}

/* ---------- the mutations ---------- */

const L62 = 'js/codex62.js';
const MUTATIONS = [
  ['the card drawn below Home', L62, 'try { return v62TodayHtml() + html; }', 'try { return html + v62TodayHtml(); }', 'the Today card stands above the present Home', false],
  ['Before service left out', L62, "  if (house) {\n    html += '<div class=\"v62-before\">", "  if (false) {\n    html += '<div class=\"v62-before\">", 'the Today card stands above the present Home', false],
  ['a line read from the wrong source', L62, "var prods = (typeof v58DueCards === 'function') ? v62N(function () { return v58DueCards().length; }) : 0;", "var prods = (typeof v58DueCards === 'function') ? v62N(function () { return v57DueCards().length + 1; }) : 0;", 'one line per source', false],
  ['a door to the wrong round', L62, "say: function () { return v62Go('housesay'); },", "say: function () { return v62Go('houseguest'); },", 'each door opens its own round', false],
  ['a stale count', L62, 'function v62Sources() {', 'var V62_S0 = null; function v62Sources() { if (V62_S0) return V62_S0; V62_S0 = v62Sources0(); return V62_S0; }\nfunction v62Sources0() {', 'a stale count', false],
  ['new counted as due', L62, 'var reviews = bank + atlas + grapes + prods + champ;', 'var reviews = bank + atlas + grapes + prods + champ + Math.min(left, v62Unseen());', 'the pill counts reviews across every schedule, never new', false],
  ['the pill on a fresh device', L62, 'out.d = s.reviews; out.k = s.bankNew; out.total = s.reviews;', 'out.d = s.reviews; out.k = s.bankNew; out.total = s.reviews || s.newLeft;', 'the pill is absent on a fresh device', false],
  ['what was met still due', L62, "    try { return Array.isArray(out) ? out.filter(function (q) { return !v62Met(v62QId(q)); }) : out; } catch (e) { return out; }", '    return out;', 'after a round the pill does not refill', false],
  ['a repeat deal the same day', L62, '      pool = dueList();', '      pool = _v62DueList();', 'a question answered today is not dealt again today', false],
  ['the allowance not kept', L62, 'function v62NewLeft() { return Math.max(0, V62_NEW_A_DAY-Object.keys(v62Ledger().fresh).length); }', 'function v62NewLeft() { return V62_NEW_A_DAY; }', 'the new allowance is ten a day', false],
  ['the scroll not kept', L62, 'o.y = Math.round(window.scrollY || window.pageYOffset || 0);', 'o.y = 0;', 'Continue: Home offers the last page', false],
  ['Back from a round without asking', L62, '    if (v62RoundOpen()) {\n      var ok = true;', '    if (false) {\n      var ok = true;', 'Back from a round asks first', false],
  ['the round left not kept', L62, 'try { v62Keep(); } catch (e) { V62_ROUND = null; }', 'V62_ROUND = null;', 'the round left is kept', false],
  ['a save writing house rows when the house did not change', L62, 'if (!V62_SAVE.quiet || typeof ST', 'if (true || typeof ST', 'a save inside an answer does not write the house', false],
  ['the kept rows outliving a house change', L62, "      V62_SAVE.cellar = null; V62_SAVE.json = null; V62_SAVE.len = -1;\n", '', 'a house change is saved whole', false],
  ['a re-read of an unchanged pack', L62, 'if (!st || !seen || seen.stamp !== st.stamp ||', 'if (true ||', 'the shipped pack is not parsed again', false],
  ['a new edition taken for the old', L62, "return { stamp: at[1] + '|' + text.length + '|' + id[1], id: id[1] };", "return { stamp: id[1], id: id[1] };", 'a new edition of the pack is read', false],
  ['the tag left out of index.html', 'index.html', '<script src="js/codex62.js?v=1"></script>\n', '', 'index.html loads js/codex62.js once', true],
  ['the worker left at codex-v126', 'sw.js', "const CACHE = 'codex-v128';", "const CACHE = 'codex-v126';", 'sw.js is codex-v127 or later', true],
  ['the worker not listing codex62.js', 'sw.js', "  './js/codex62.js',\n", '', 'sw.js is codex-v127 or later', true],
  ['a gate list going from codex61.js to boot.js', '.scripts/check-nav.js', "const layers = require(path.join(__dirname, 'lib', 'chain.cjs')).after(JS, [", "const layers = ['codex61.js', '" + "boot.js'] || require(path.join(__dirname, 'lib', 'chain.cjs')).after(JS, [", 'the chain rule', true],
  ['a dash in the words', L62, "  before: 'Before service',", "  before: 'Before service " + String.fromCharCode(0x2014) + " now',", 'codex62.js: no dash of any spelling', true],
  ['a let in the layer', L62, "var V62_NEW_A_DAY = 10;", "let V62_NEW_A_DAY = 10;", 'codex62.js declares with var and function only', true],
  ['an unguarded wrapper', L62, "if (typeof v59DueCards === 'function') {\n  var _v62Due59", "if (true) {\n  var _v62Due59", 'codex62.js edits no earlier layer', true],
  ['a spaced hyphen in a word', L62, "  resume: 'Resume the round',", "  resume: 'Resume - the round',", 'every word codex62 shows is V62_WORDS', true]
];

(async () => {
  const shipped = await run({}, false, SHOTS);
  let failed = 0;
  shipped.forEach((r) => { console.log((r.pass ? '  ok    ' : '  FAIL  ') + r.name + (r.pass ? '' : '  :: ' + r.detail)); if (!r.pass) failed++; });
  console.log('');
  console.log('--- the mutations (codex62) ---');
  let caught = 0;
  for (const [what, rel, from, to, name, onlyStatic] of MUTATIONS) {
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
  console.log('check-codex62: ' + shipped.filter((r) => r.pass).length + ' of ' + shipped.length + ' checks, ' + caught + ' of ' + MUTATIONS.length + ' mutations caught by name' + (failed ? ', ' + failed + ' FAILED' : ''));
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
