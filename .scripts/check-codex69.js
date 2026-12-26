/* check-codex69: the gate of codex69, one region page.

   node .scripts/check-codex69.js [Codex root]
   OOT_SHARED names the shared folder that holds the engine, the house pack and the printed
   list (default C:/Users/zpull/WorldTable/static/shared); PLAYWRIGHT_MODULE, or the
   playwright the machine resolves, drives a headless chromium with service workers blocked
   at 390 by 844. The tree is served from disk through Playwright routes; no owner browser,
   mark or store is touched. CODEX_SHOTS, when set, names a folder for screenshots.

   One check per rule of the layer, each named, and one mutation per check: a scratch copy
   of one file, held in memory and served in place of the shipped one, that breaks the rule.
   The rules: the layer wired after codex68, the worker moved; the voice and the chain's
   rules; the chapter at the reader's level, the others folded, the level never changed;
   the Court's names beside the level names; the Court's rows in one card, said as words;
   producers once, by the join's key, an ambiguous name never joined; "n on our list" and
   On our list by district, the present list alone; Read all; the offline boxes off the
   Atlas and in More; chips to filled sections alone, every chip on screen at 390 px under
   Back; the Atlas root naming each country once; "learn Burgundy" as one page with one
   Study button; a region page drawn cold keeping its list; over every region page, no
   producer twice by folded name and no dash left in the Court's rows; More's offline
   box naming no control the app does not have. */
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
const WALK = ['burgundy', 'champagne', 'napa-sonoma', 'savoie'];
const COURT = { intro: 'Introductory (R\u00e9gionale)', certified: 'Certified (Village)', advanced: 'Advanced (Premier Cru)', master: 'Master (Grand Cru)' };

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
    const index = read('index.html'), sw = read('sw.js'), src = read('js/codex69.js');
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    check('index.html loads js/codex69.js once with ?v=, straight after codex68.js and before boot.js',
      index.split('js/codex69.js?v=').length === 2 && at('codex69.js') === at('codex68.js') + 1 && at('boot.js') > at('codex69.js'));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    const swAt = (f) => sw.indexOf("'./js/" + f + "'");
    check('sw.js is codex-v135 or later and lists ./js/codex69.js once, after ./js/codex68.js',
      cache >= 135 && sw.split("'./js/codex69.js'").length === 2 && swAt('codex69.js') > swAt('codex68.js'), 'codex-v' + cache);
    check('codex69.js and this gate: no dash of any spelling', voiceProblems(src).length === 0 && voiceProblems(read('.scripts/check-codex69.js')).length === 0, voiceProblems(src).join(', '));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''");
    check('codex69.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var _v69\w+ = (\w+);/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      if (!new RegExp("^\\s*if \\(typeof " + m[1] + " === 'function'\\) \\{\\s*$").test(lines[i-1] || '')) unguarded.push(m[1]);
    });
    check('codex69.js edits no earlier layer: every wrapper (' + wraps.length + ') is typeof guarded, the guard on the line above it', wraps.length >= 1 && unguarded.length === 0, unguarded.join(', '));
    const words = (function () { const m = /var V69_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wordProblems = words.split('\n').map(voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex69 shows is V69_WORDS\'s, in the voice of the house', words.length > 0 && wordProblems.length === 0 && !/\b(best|finest|greatest|perfect|ultimate|legendary|iconic)\b/i.test(words) && !/Medium \+/.test(words), wordProblems.join('; '));
    const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
  }
  if (parts && parts.length === 1 && parts[0] === 'static') return results;

  const browser = await chromium.launch({ headless: true });
  const errors = [];
  try {
    async function device(hash, origin) {
      const context = await browser.newContext({ serviceWorkers: 'block', viewport: { width: 390, height: 844 }, timezoneId: 'America/New_York' });
      await context.route('**/*', async (route) => {
        const url = new URL(route.request().url());
        if (url.origin !== (origin || 'http://codex.test')) return route.fulfill({ status: 404, body: '' });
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
      await page.goto((origin || 'http://codex.test') + '/codex/?nosw' + (hash || '#/'));
      await page.waitForFunction(() => typeof V32 !== 'undefined' && V32.booted && typeof v32HasHouse === 'function' && v32HasHouse(), null, { timeout: 60000 });
      await page.evaluate(() => Promise.resolve(typeof V27_BOOT_PACK !== 'undefined' ? V27_BOOT_PACK : null).then(() => 1, () => 1));
      await page.waitForTimeout(250);
      return { context, page };
    }

    const go = async (page, hash) => { await page.evaluate((h) => v32Go(v32Parse(h), 'push'), hash); await page.waitForTimeout(250); };
    const shot = async (page, name) => { if (shots) { fs.mkdirSync(shots, { recursive: true }); await page.screenshot({ path: path.join(shots, name + '.png'), fullPage: false }); } };
    const ok = (o) => JSON.stringify(o).slice(0, 700);

    if (want('page')) {
      const A = await device(); const P = A.page;
      /* the chapter at each level in turn, the level left as it was */
      const levels = [];
      for (const lv of ['intro', 'certified', 'advanced', 'master']) {
        await P.evaluate((l) => applyLevel(l, true), lv);
        await go(P, '#/v/region/burgundy');
        levels.push(await P.evaluate((l) => {
          const d = [...document.querySelectorAll('#view #v69-chapter details.v69-lv')];
          if (d[1]) d[1].open = true;
          return { l, lv: activeLevel, n: document.querySelectorAll('#view #v69-chapter').length, first: d[0] ? d[0].getAttribute('data-lv') : '', open: d.filter((x, i) => i > 0 && x.open && x !== d[1]).length, firstOpen: !!(d[0] && d[0].open), all: d.map((x) => x.getAttribute('data-lv')).sort().join(), sums: d.map((x) => x.querySelector('summary').textContent), sub: (document.querySelector('#view .viewhead .sub') || {}).textContent || '', lvAfter: activeLevel };
        }, lv));
      }
      await P.evaluate(() => applyLevel('intro', true));
      check('the chapter at the reader\'s level: on Burgundy at each of the four levels its own chapter first and open, the other three folded, read in place and the level never changed',
        levels.every((x) => x.n === 1 && x.first === x.l && x.firstOpen && x.open === 0 && x.all === 'advanced,certified,intro,master' && x.lv === x.l && x.lvAfter === x.l), ok(levels));
      /* the Court's names */
      await go(P, '#/v/region/champagne');
      const names = await P.evaluate(() => ({ depth: [...document.querySelectorAll('#view span.v39-depth')].map((s) => s.textContent), key: (document.querySelector('#view p.v39-placeskey') || {}).textContent || '', sub: (document.querySelector('#view .viewhead .sub') || {}).textContent || '', cols: [...document.querySelectorAll('#view #v69-court .v69-col')].map((b) => b.textContent) }));
      const bare = /(from|or) (R\u00e9gionale|Village|Premier Cru|Grand Cru)(?! \()/;
      check('the Court\'s names beside the level names: Certified (Village) and the rest on the chapters, the head, the depth words, the places key and the Court\'s columns',
        levels.every((x) => x.sums.every((s) => Object.keys(COURT).some((k) => s.indexOf(COURT[k] + ':') === 0)) && x.sub.indexOf('Asked from ' + COURT.intro) >= 0)
        && names.depth.length > 0 && names.depth.every((d) => /^asked from (Advanced \(Premier Cru\)|Master \(Grand Cru\))$/.test(d)) && !bare.test(names.key) && names.key.indexOf(COURT.advanced) >= 0
        && names.cols.length > 0 && names.cols.every((c) => c === COURT.intro || c === COURT.certified), ok({ sums: levels.map((x) => x.sums), names }));
      /* the Court's rows */
      const rows = [];
      for (const slug of ['burgundy', 'champagne', 'bordeaux']) {
        await go(P, '#/v/region/' + slug);
        rows.push(await P.evaluate((s) => {
          const sub = v54SubjectFor({ region: v39Find(s).name });
          const card = document.querySelectorAll('#view #v69-court');
          const fold = document.getElementById('v69-rows');
          const items = [...document.querySelectorAll('#v69-court dt, #v69-court dd, #v69-court li')].map((n) => n.textContent);
          const shut = fold ? !fold.open : false;
          const still = sub.rows.filter((r) => r.intro && !r.certified).length;
          return { s, n: card.length, dts: document.querySelectorAll('#v69-court dt').length, want: sub.rows.filter((r) => r.topic).length, shut, bad: items.filter((t) => /\s-\s|^\s*-\s|Medium \+|\+/.test(t) || /-{2}/.test(t)).slice(0, 3), still, said: document.querySelectorAll('#v69-court .v69-blank').length };
        }, slug));
      }
      check('the Court\'s rows: one card a region, every row of its subject, folded, said as words (no spaced or leading hyphen, "Medium plus" never "Medium +"), a blank Certified cell still examined',
        rows.every((r) => r.n === 1 && r.dts === r.want && r.shut && r.bad.length === 0 && r.said >= r.still), ok(rows));
      /* producers once */
      const prods = [];
      for (const slug of WALK) {
        await go(P, '#/v/region/' + slug);
        if (shots && slug !== 'savoie') await shot(P, 'region-' + slug);
        prods.push(await P.evaluate((s) => {
          const a = v39Find(s), J = CODEX_JOIN;
          const key = (src, id) => { const v = (J[src] || {})[id]; return v == null ? '' : (Array.isArray(v) ? String(v[0]) : String(v)); };
          const src = [], loose = [];
          const fold = (n) => n.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim().replace(/^((domaine|bodegas|weingut)\s+)+/, '').replace(/(\s+(& winery|winery|estate|vineyards?))+$/, '');
          (a.producers || []).forEach((p) => { if (p.id) src.push(['lib', p.id, p.name]); else loose.push(p.name); });
          v58GroupsOf(s).forEach((g) => g.ids.forEach((id) => src.push(['flag', id, FLAGSHIPS[id].producer])));
          v60Whole(() => v39OnList(s)).filter((w) => !v60IsPast(w)).forEach((w) => src.push(['wine', w.id, w.producer || w.name]));
          const flagged = {};
          src.forEach((x) => { if (x[0] === 'flag' && key(x[0], x[1]) && FLAGSHIPS[x[1]].producerId) flagged[FLAGSHIPS[x[1]].producerId] = key(x[0], x[1]); });
          const keyOf = (s0, id) => key(s0, id) || (s0 === 'lib' && flagged[id]) || '';
          const at = (x) => { const k = keyOf(x[0], x[1]); return k ? 'k:' + k : 's:' + x[0] + ':' + x[1]; };
          const named = {};
          const name = (n, to) => { (named[fold(n)] = named[fold(n)] || new Set()).add(to); };
          src.forEach((x) => { name(x[2], at(x)); const k = keyOf(x[0], x[1]); const row = k && J.keys.find((r) => r[0] === k); if (row) name(row[1], at(x)); });
          const amb = J.ambiguous.map(fold);
          const want = [...new Set(src.map(at).concat(loose.map((n) => (amb.indexOf(fold(n)) < 0 && named[fold(n)] && named[fold(n)].size === 1) ? [...named[fold(n)]][0] : 'n:' + n)))].sort();
          const rows = [...document.querySelectorAll('#view #v69-producers [data-v69key]')];
          const got = rows.map((b) => b.getAttribute('data-v69key'));
          const mixed = rows.filter((b) => { const at = b.getAttribute('data-v69key'); return b.getAttribute('data-v69ids').split('|').some((x) => { if (x.indexOf('name:') === 0) return false; const i = x.indexOf(':'); const k = keyOf(x.slice(0, i), x.slice(i + 1)); return (k ? 'k:' + k : 's:' + x) !== at; }); }).map((b) => b.textContent);
          const fiveIn = !document.querySelector('#view section.v58-five') || !!document.querySelector('#v69-producers details#v69-five section.v58-five');
          return { s, n: rows.length, unique: new Set(got).size, same: want.join() === got.slice().sort().join(), mixed: mixed.slice(0, 3), fiveIn,
            apart: [['Domaine des Comtes Lafon', 'Les H\u00e9ritiers du Comte Lafon'], ['Domaine Fichet', 'Jean-Philippe Fichet']].map((pair) => { const hit = pair.map((n) => rows.findIndex((b) => b.querySelector('.v25row-name').textContent === n)); return hit[0] >= 0 && hit[1] >= 0 && hit[0] !== hit[1]; }) };
        }, slug));
      }
      check('producers once: every producer the page names (the reading\'s, the flagships\', the list\'s), each once by its join key, Five producers folded under them',
        prods.every((p) => p.unique === p.n && p.same && p.fiveIn) && prods[0].n > 20, ok(prods));
      check('an ambiguous name never joined: every producer row holds one join key',
        prods.every((p) => p.mixed.length === 0), ok(prods.map((p) => ({ s: p.s, mixed: p.mixed }))));
      check('the Lafons apart: on Burgundy Domaine des Comtes Lafon and Les H\u00e9ritiers du Comte Lafon are two rows', prods[0].apart[0], ok(prods[0]));
      check('the Fichets apart: on Burgundy Domaine Fichet and Jean-Philippe Fichet are two rows', prods[0].apart[1], ok(prods[0]));
      /* on our list, by district */
      const lists = [];
      for (const slug of WALK) {
        await go(P, '#/v/region/' + slug);
        lists.push(await P.evaluate((s) => {
          const a = v39Find(s);
          const whole = v60Whole(() => v39OnList(s));
          const now = whole.filter((w) => !v60IsPast(w));
          const drawn = [...document.querySelectorAll('#view #v69-list [data-v69wine]')];
          const ids = drawn.map((b) => b.getAttribute('data-v69wine'));
          const past = ids.filter((id) => { const w = whole.find((x) => x.id === id); return !w || v60IsPast(w); });
          const badGroup = drawn.filter((b) => { const w = whole.find((x) => x.id === b.getAttribute('data-v69wine')); let h = b.closest('ul').previousElementSibling; const parts = String(w.region).split(',').map((x) => x.trim()); const d = (parts.length <= 2 || parts[0].toLowerCase() === a.name.toLowerCase()) ? '' : parts[0]; return !h || h.getAttribute('data-district') !== d; }).length;
          const n = document.getElementById('v69-n');
          const doors = drawn.every((b) => b.getAttribute('data-v39') === 'wine' && b.getAttribute('data-id') === b.getAttribute('data-v69wine'));
          return { s, whole: whole.length, now: now.length, drawn: ids.length, unique: new Set(ids).size, past, badGroup, n: n ? n.textContent : '', doors, oldHidden: !document.querySelector('#view #v39-sec-list') || document.querySelector('#view #v39-sec-list').hidden };
        }, slug));
      }
      await go(P, '#/v/region/burgundy');
      await P.evaluate(() => document.querySelector('#v69-list [data-v69wine]').click()); await P.waitForTimeout(300);
      const card = await P.evaluate(() => ({ view: S.view, hash: location.hash }));
      const word = (n) => n === 1 ? 'One on our list' : n + ' on our list';
      check('"n on our list" and On our list by district: the present list\'s wines alone, a past wine never, each under its district or village, each a door to its card, codex39\'s list hidden',
        lists.every((l) => l.drawn === l.now && l.unique === l.drawn && l.past.length === 0 && l.badGroup === 0 && l.doors && l.oldHidden && (l.now ? l.n === word(l.now) : l.n === ''))
        && lists[0].whole > lists[0].now && lists[3].now === 0 && card.view !== 'region', ok({ lists, card }));
      /* Read all */
      await go(P, '#/v/region/burgundy');
      const all = await P.evaluate(() => {
        const page = document.querySelector('#view .v39-article');
        const shut0 = page.querySelectorAll('details:not([open])').length;
        document.getElementById('v69-all').click();
        const shut1 = page.querySelectorAll('details:not([open])').length;
        const label1 = document.getElementById('v69-all').textContent;
        document.getElementById('v69-all').click();
        const open2 = page.querySelectorAll('details[open]').length;
        return { buttons: page.querySelectorAll('[data-v69="all"]').length, shut0, shut1, label1, open2, label2: document.getElementById('v69-all').textContent };
      });
      check('Read all: one button opens every folded part of the page, and the same button folds them again',
        all.buttons === 1 && all.shut0 >= 10 && all.shut1 === 0 && all.label1 === 'Fold all' && all.open2 === 0 && all.label2 === 'Read all', ok(all));
      /* chips */
      const chips = [];
      for (const slug of WALK) {
        await go(P, '#/v/region/' + slug);
        chips.push(await P.evaluate((s) => {
          const nav = document.getElementById('v69-chips');
          const list = nav ? [...nav.querySelectorAll('[data-v69="jump"]')].map((b) => b.getAttribute('data-to')) : [];
          const filled = (id) => { const n = document.getElementById(id); if (!n || n.hidden) return false; const box = /^H[1-6]$/.test(n.tagName) ? n.parentNode : n; const hd = box.querySelector('h2, h3'); return box.textContent.trim().length > (hd ? hd.textContent.trim().length : 0); };
          const all = ['v56-minute-h', 'v69-list', 'v69-chapter', 'v69-court', 'v55-map-h', 'v55-districts-h', 'v69-reading', 'v69-producers'];
          const off = nav ? [...nav.children].filter((b) => { const r = b.getBoundingClientRect(); return r.left < 0 || r.right > window.innerWidth || r.width === 0; }).map((b) => b.textContent) : ['no row'];
          return { s, list, bad: list.filter((id) => !filled(id)), missing: all.filter((id) => filled(id) && list.indexOf(id) < 0), sticky: nav ? getComputedStyle(nav).position : '', off, wide: document.documentElement.scrollWidth <= window.innerWidth, oldFolded: !document.querySelector('#view nav.v56-srow') || !!document.querySelector('#v69-studymore nav.v56-srow') };
        }, slug));
      }
      check('chips: each lands on a section drawn and filled, every filled section has its chip, a chip to an empty section not drawn',
        chips.every((c) => c.bad.length === 0 && c.missing.length === 0 && c.list.length >= 3 && c.oldFolded) && chips[3].list.indexOf('v69-list') < 0 && chips[0].list.length === 8, ok(chips));
      await go(P, '#/v/region/burgundy');
      await P.evaluate(() => document.querySelector('#v69-chips [data-to="v69-producers"]').click()); await P.waitForTimeout(300);
      await shot(P, 'region-burgundy-producers');
      const landed = await P.evaluate(() => { const b = document.querySelector('.v32back').getBoundingClientRect(), c = document.getElementById('v69-chips').getBoundingClientRect(), t = document.getElementById('v69-producers').getBoundingClientRect(); return { back: Math.round(b.bottom), chips: [Math.round(c.top), Math.round(c.bottom)], target: Math.round(t.top) }; });
      check('the chips stay in sight: at 390 px every chip on screen and no page scrolling sideways, sticky under Back, a jump landing its section under them',
        chips.every((c) => c.off.length === 0 && c.wide && c.sticky === 'sticky') && landed.chips[0] >= landed.back-1 && landed.target >= landed.chips[1]-1 && landed.target < 500, ok({ chips: chips.map((c) => ({ s: c.s, off: c.off, wide: c.wide })), landed }));
      /* "learn Burgundy" */
      await go(P, '#/v/region/burgundy');
      const learn = await P.evaluate(() => {
        const page = document.querySelector('#view .v39-article');
        const seen = (n) => n.getClientRects().length > 0 && !n.closest('details:not([open]) > :not(summary)');
        const study = [...page.querySelectorAll('[data-v39="drill"], [data-v39="flash"], [data-go="v56mapquiz"]')].filter(seen);
        return { hash: location.hash, lv: activeLevel, chapters: page.querySelectorAll('#v69-chapter details.v69-lv').length, court: !!page.querySelector('#v69-court'), list: !!page.querySelector('#v69-list'), prods: !!page.querySelector('#v69-producers'), districts: !!page.querySelector('.v55-districts'), reading: !!page.querySelector('#v69-reading'), study: study.map((b) => b.id || b.textContent), more: !!page.querySelector('#v69-studymore #v56-s-drill') };
      });
      await P.evaluate(() => document.getElementById('v69-study').click()); await P.waitForTimeout(400);
      const after = await P.evaluate(() => ({ view: S.view, lv: activeLevel }));
      check('"learn Burgundy" is one page with one Study button: four chapters, the Court\'s rows, the districts, the reading, the producers and the list on #/v/region/burgundy, one study door in sight, and it starts the region\'s drill at the same level',
        learn.hash === '#/v/region/burgundy' && learn.chapters === 4 && learn.court && learn.list && learn.prods && learn.districts && learn.reading && learn.study.length === 1 && learn.study[0] === 'v69-study' && learn.more && after.view !== 'region' && after.lv === learn.lv, ok({ learn, after }));
      await A.context.close();
    }

    /* every region page of the atlas, drawn in turn */
    /* the pairs the second recheck found printed twice, each [region, one name, the other] as the page draws them */
    const PAIRS = [['paarl', 'Perdeberg', 'Perdeberg Wines'], ['robertson', 'Rietvallei', 'Rietvallei Wine Estate'], ['puglia', 'Taurino', 'Cosimo Taurino'],
      ['liguria-valle-d-aosta', 'Lunae', 'Lunae Bosoni'], ['penedes', 'Torres', 'Familia Torres'], ['ribeiro-ribeira-sacra', 'Algueira', 'Adega Algueira'],
      ['tejo', 'Casal Branco', 'Quinta do Casal Branco'], ['pfalz', 'Bassermann-Jordan', 'Geheimer Rat Dr. von Bassermann-Jordan'], ['yarra-valley', 'Domaine Chandon', 'Chandon Australia'],
      ['villany', 'Malatinszky', 'Malatinszky Kúria'], ['goumenissa', 'Boutari', 'Boutari Goumenissa Winery'], ['nemea', 'Papaioannou', 'Ktima Papaioannou'],
      ['samos', 'Union of Winemaking Cooperatives of Samos (Samos Wines)', 'Union of Winemaking Cooperatives of Samos']];
    if (want('every')) {
      const A = await device(); const P = A.page;
      const slugs = await P.evaluate(() => v39Regions().map((a) => a.slug));
      const twice = [], dashes = [], both = [];
      let pages = 0, rows = 0, courts = 0;
      for (const slug of slugs) {
        await P.evaluate((s) => v32Go(v32Parse('#/v/region/' + s), 'push'), slug);
        await P.waitForFunction((s) => !!document.getElementById('v69-chips') && v32Arg('region') === s, slug, { timeout: 20000 });
        const seen = await P.evaluate((PAIRS) => {
          const fold = (n) => n.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim().replace(/^((domaine|bodegas|weingut)\s+)+/, '').replace(/(\s+(& winery|winery|estate|vineyards?))+$/, '');
          const names = [...document.querySelectorAll('#view #v69-producers [data-v69key] .v25row-name')].map((n) => n.textContent);
          const folded = names.map(fold);
          const court = [...document.querySelectorAll('#view #v69-court dt, #view #v69-court dd, #view #v69-court li')];
          const leaf = court.filter((n) => !n.querySelector('ul')).map((n) => n.textContent);
          const two = PAIRS.filter((pr) => pr[0] === v32Arg('region') && names.includes(pr[1]) && names.includes(pr[2])).map((pr) => pr[1] + ' / ' + pr[2]);
          return { two, n: names.length, twice: names.filter((x, i) => folded.indexOf(folded[i]) !== i || folded.lastIndexOf(folded[i]) !== i), court: leaf.length, dash: leaf.filter((t) => /[\p{L}\p{N}_)"]-\s/u.test(t)) };
        }, PAIRS);
        pages++; rows += seen.n; courts += seen.court;
        if (seen.twice.length) twice.push({ slug, names: seen.twice });
        if (seen.two.length) both.push({ slug, names: seen.two });
        if (seen.dash.length) dashes.push({ slug, text: seen.dash[0].slice(0, 90) });
      }
      check('no producer twice: over every region page no two producer rows share a folded name', pages > 100 && rows > 500 && twice.length === 0, ok({ pages, rows, twice }));
      check('one producer printed two ways is one row: the thirteen hand checked pairs never both drawn', pages > 100 && both.length === 0, ok({ both }));
      check('no half spaced hyphen: over every region page the Court\'s rows hold no hyphen with a space after it', pages > 100 && courts > 500 && dashes.length === 0, ok({ pages, courts, n: dashes.length, dashes: dashes.slice(0, 5) }));
      await A.context.close();
    }

    /* More's offline box on a secure origin, where codex45 draws its Keep buttons */
    if (want('offline')) {
      const A = await device('#/', 'https://codex.test'); const P = A.page;
      await go(P, '#/more');
      const box = await P.evaluate(() => { const sec = document.getElementById('v69-offline'); return { keep: !!(sec && sec.querySelector('.v45-storage button')), said: sec ? sec.innerText : '' }; });
      check('More, Offline: the maps box names no separate control in The regions, and still says it saves the artwork only',
        box.keep && !/separate control|The regions/i.test(box.said) && /saves the artwork only\. External sources still need a connection/.test(box.said), ok(box));
      await A.context.close();
    }

    if (want('root')) {
      const A = await device(); const P = A.page;
      const off = [];
      for (const h of ['#/v/worldmap', '#/v/region/burgundy', '#/v/country/france']) {
        await go(P, h);
        off.push(await P.evaluate((hh) => ({ h: hh, view: S.view, shown: [...document.querySelectorAll('#view .v45-storage, #view .v31-storage, #view .v31-storage-unavailable, #view p.v45-small')].filter((n) => n.getClientRects().length > 0 && !n.closest('details:not([open]) > :not(summary)') && /Optional map downloads|offline|Keep|saved|Take/i.test(n.textContent)).length }), h));
      }
      await go(P, '#/v/worldmap');
      await shot(P, 'root');
      const rootOne = await P.evaluate(() => {
        const hub = document.querySelector('#view #v55-hub');
        const seen = (n) => n.getClientRects().length > 0 && !n.closest('details:not([open]) > :not(summary)');
        const names = [...document.querySelectorAll('.v56-countryrows [data-key] .v25row-name')].map((n) => n.textContent);
        const nodes = [...hub.querySelectorAll('.v25row-name, h2, h3')].filter(seen).map((n) => n.textContent.trim());
        const twice = names.filter((c) => nodes.filter((t) => t === c).length !== 1);
        const counts = {};
        v28Wines(v28House()).filter((w) => !v60IsPast(w)).forEach((w) => { const s = v39SlugFor(w.region); if (!s) return; const a = v39Find(s); const k = a ? a.sheet : s; counts[k] = (counts[k] || 0) + 1; });
        const badN = [...document.querySelectorAll('.v56-countryrows [data-key]')].filter((b) => { const t = b.querySelector('.v69-on'); const n = counts[b.getAttribute('data-key')] || 0; return n ? !t || Number(t.getAttribute('data-v69n')) !== n : !!t; }).map((b) => b.getAttribute('data-key'));
        const door = document.getElementById('v69-rootmore');
        return { n: names.length, twice, badN, door: !!door && !door.open, inside: door ? ['.v56-studydoors', '.v55-sheets', '.v55-regions'].every((q) => door.querySelector(q)) : false };
      });
      await P.evaluate(() => [...document.querySelectorAll('.v55-chips button')].find((b) => b.textContent === 'Every region').click()); await P.waitForTimeout(250);
      const chipOpen = await P.evaluate(() => document.getElementById('v69-rootmore').open);
      await go(P, '#/v/worldmap');
      await P.fill('#v55-find', 'Meursault'); await P.waitForTimeout(250);
      const findOpen = await P.evaluate(() => ({ open: document.getElementById('v69-rootmore').open, hits: [...document.querySelectorAll('#v55-hub .v55-regions li')].filter((n) => n.getClientRects().length > 0).length }));
      check('the Atlas root: one country list, each country once in sight with "n on our list", the study decks, the sheets and every region under one folded door that a chip or a search opens',
        rootOne.n === 24 && rootOne.twice.length === 0 && rootOne.badN.length === 0 && rootOne.door && rootOne.inside && chipOpen && findOpen.open && findOpen.hits > 0, ok({ rootOne, chipOpen, findOpen }));
      await go(P, '#/more');
      const more = await P.evaluate(() => { const sec = document.getElementById('v69-offline'); return { n: document.querySelectorAll('#view #v69-offline').length, text: sec ? sec.textContent : '', seen: sec ? sec.getClientRects().length > 0 : false }; });
      if (shots) { await P.evaluate(() => document.getElementById('v69-offline').scrollIntoView()); await shot(P, 'more-offline'); }
      check('the offline box moved: hidden on the Atlas root, a region page and a country page, drawn once in More under Offline',
        off.every((o) => o.shown === 0) && more.n === 1 && more.seen && /Optional map downloads|Keep all field maps/.test(more.text) && /reading guides work offline|Take the atlas with you/.test(more.text), ok({ off, more }));
      await A.context.close();
    }

    if (want('cold')) {
      const cold = [];
      for (const h of ['#/v/region/burgundy', '#/v/worldmap']) {
        const B = await device(h);
        await B.page.waitForTimeout(500);
        cold.push(await B.page.evaluate(() => ({ view: S.view, hash: location.hash, list: !!document.getElementById('v69-list'), chips: document.querySelectorAll('#v69-chips').length, door: !!document.getElementById('v69-rootmore'), on: document.querySelectorAll('.v69-on').length })));
        await B.context.close();
      }
      check('a region page drawn cold keeps its list, and the old addresses keep opening cold: #/v/region/burgundy, #/v/worldmap',
        cold[0].view === 'region' && cold[0].hash === '#/v/region/burgundy' && cold[0].list && cold[0].chips === 1 && cold[1].view === 'worldmap' && cold[1].door && cold[1].on > 0, ok(cold));
    }
  } finally {
    await browser.close();
  }
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const L = 'js/codex69.js';
const MUTATIONS = [
  ['the tag left out of index.html', 'index.html', '<script src="js/codex69.js?v=1"></script>\n', '', 'index.html loads js/codex69.js', ['static']],
  ['the worker left at codex-v134', 'sw.js', "const CACHE = 'codex-v149';", "const CACHE = 'codex-v134';", 'sw.js is codex-v135 or later', ['static']],
  ['a dash in the words', L, "  cMap: 'Map',", "  cMap: 'Map " + String.fromCharCode(0x2014) + " all',", 'codex69.js and this gate: no dash', ['static']],
  ['a let in the layer', L, "var V69_KEYS = null;", "let V69_KEYS = null;", 'codex69.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof render === 'function') {\n  var _v69Render", "if (true) {\n  var _v69Render", 'codex69.js edits no earlier layer', ['static']],
  ['a judging word', L, "  prodH: 'Producers',", "  prodH: 'The finest producers',", 'every word codex69 shows', ['static']],
  ['a wrapper added without the map', L, "if (typeof render === 'function') {\n  var _v69Render", "if (typeof v29Close === 'function') {\n  var _v69Close = v29Close;\n  v29Close = function () { return _v69Close.apply(this, arguments); };\n}\nif (typeof render === 'function') {\n  var _v69Render", 'the wrap map', ['static']],
  ['the level not the reader\'s', L, "  var mine = v69Level();", "  var mine = 'certified';", 'the chapter at the reader\'s level', ['page']],
  ['a Court name missing', L, "  cCertified: 'Certified',", "  cCertified: '',", 'the Court\'s names beside the level names', ['page']],
  ['the Court\'s rows drawn raw', L, "  var items = t.split(/;\\s*/).map(v69Clean).filter(Boolean);", "  var items = t.split(/;\\s*/).filter(Boolean);", 'the Court\'s rows', ['page']],
  ['a producer drawn twice', L, "    if (v69Own(seen, at)) { seen[at].ids.push(x.src + ':' + x.id); seen[at].names.push(x.name); return; }", "    if (v69Own(seen, at)) { seen[at].ids.push(x.src + ':' + x.id); seen[at].names.push(x.name); }", 'producers once', ['page']],
  ['an ambiguous name joined', L, "  var J = v69J();\n  if (!J || !J[src] || !v69Own(J[src], id)) return '';", "  var J = v69J();\n  if (name) return String(name).toLowerCase().split(' ').pop();\n  if (!J || !J[src] || !v69Own(J[src], id)) return '';", 'an ambiguous name never joined', ['page']],
  ['a flagship drawn beside its library record', L, "    if (!key && x.src === 'lib' && v69Own(flagKeys, x.id)) key = flagKeys[x.id];\n", "", 'no producer twice', ['every']],
  ['the hand checked pairs left out', L, "  penedes: [['Torres', 'Familia Torres']],\n", '', 'one producer printed two ways is one row', ['every']],
  ['a name with no id drawn beside its keyed row', L, "return canon(n) === want;", "return n === x.name;", 'no producer twice', ['every']],
  ['the Lafons joined by a name', L, "  var J = v69J();\n  if (!J || !J[src] || !v69Own(J[src], id)) return '';", "  var J = v69J();\n  if (/Lafon/.test(name)) return 'comtes-lafon';\n  if (!J || !J[src] || !v69Own(J[src], id)) return '';", 'the Lafons apart', ['page']],
  ['the Fichets joined by a name', L, "  var J = v69J();\n  if (!J || !J[src] || !v69Own(J[src], id)) return '';", "  var J = v69J();\n  if (/Fichet/.test(name)) return 'fichet';\n  if (!J || !J[src] || !v69Own(J[src], id)) return '';", 'the Fichets apart', ['page']],
  ['a half spaced hyphen left in the rows', L, "  t = t.replace(/([^\\s\\-])-\\s+(?=\\p{Ll})/gu, '$1, ').replace(/([^\\s\\-])-\\s+(?=\\p{Lu})/gu, '$1-');\n", "", 'no half spaced hyphen', ['every']],
  ['the separate control still named in More', L, "    p.hidden = true;\n    v69After(p,", "    v69After(p,", 'More, Offline', ['offline']],
  ['a past wine counted in "n on our list"', L, "  return v69List(all).filter(v69Present);", "  return v69List(all);", '"n on our list" and On our list by district', ['page']],
  ['Read all opening nothing', L, "  Array.prototype.forEach.call(page.querySelectorAll('details'), function (d) { d.open = !!open; });", "  void page;", 'Read all', ['page']],
  ['a chip to no section', L, "  var chips = V69_CHIPS.filter(function (c) { return v69Filled(doc, c[0]); });", "  var chips = V69_CHIPS.slice();", 'chips: each lands', ['page']],
  ['a chip off screen', L, "display:flex;flex-wrap:wrap;gap:6px;max-width:100%}", "display:flex;flex-wrap:nowrap;gap:6px}", 'the chips stay in sight', ['page']],
  ['"learn Burgundy" with two study doors', L, "  if (srow || sgroup) {", "  if (false) {", '"learn Burgundy" is one page with one Study button', ['page']],
  ['a country twice on the root', L, "  parts.forEach(function (p) { door.appendChild(p); });", "  void parts;", 'the Atlas root', ['root']],
  ['the offline box left on the Atlas', L, "  if (v69Own(V69_ATLAS, view)) { try { v69OfflineOff(root); } catch (e) { } }", "", 'the offline box moved', ['root']],
  ['a cold region page left without its list', L, "V61_BOOT.drew[view] = true;", "V61_BOOT.drew[view] = false;", 'a region page drawn cold', ['cold']],
  ['a page error', L, "function v69Input(ev) {", "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v69Input(ev) {", 'no page error on the walk', ['root']]
];

(async () => {
  const shipped = await run({}, null, SHOTS);
  let failed = 0;
  shipped.forEach((r) => { console.log((r.pass ? '  ok    ' : '  FAIL  ') + r.name + (r.pass ? '' : '  :: ' + r.detail)); if (!r.pass) failed++; });
  console.log('');
  console.log('the mutations (codex69)');
  let caught = 0;
  const only = process.env.CODEX69_MUTATION || '';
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
  console.log('check-codex69: ' + shipped.filter((r) => r.pass).length + ' of ' + shipped.length + ' checks, ' + caught + ' of ' + MUTATIONS.length + ' mutations caught by name' + (failed ? ', ' + failed + ' FAILED' : ''));
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
