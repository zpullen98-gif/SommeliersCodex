/* check-codex67: the gate of codex67, one producer (the join file's own rules are check-join's).

   node .scripts/check-codex67.js [Codex root]
   OOT_SHARED names the shared folder that holds the engine, the house pack and the printed
   list (default C:/Users/zpull/WorldTable/static/shared); PLAYWRIGHT_MODULE, or the
   playwright the machine resolves, drives a headless chromium with service workers blocked
   at 390 by 844. The tree is served from disk through Playwright routes; no owner browser,
   mark or store is touched. CODEX_SHOTS, when set, names a folder for screenshots.

   One check per rule of the layer, each named, and one mutation per check: a scratch copy
   of one file, held in memory and served in place of the shipped one, that breaks the rule.
   The rules: the layer wired after codex66 with its data file, the worker moved; the voice
   and the chain's rules; the join read by id, never a name matched at draw time; Also in the
   Codex on the five producer pages and the wine card; Leflaive from five pages in one tap; a
   past wine said past and never offered; Krug and Gouges from Home and the Library; the
   Producers index at the flagships' address with its three filters; More's row; the old
   addresses still opening. */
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
    const index = read('index.html'), sw = read('sw.js'), src = read('js/codex67.js');
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    check('index.html loads js/data-join.js and js/codex67.js once each with ?v=, after codex66.js and before boot.js',
      index.split('js/codex67.js?v=').length === 2 && index.split('js/data-join.js?v=').length === 2 && at('data-join.js') === at('codex66.js') + 1 && at('codex67.js') === at('codex66.js') + 2 && at('boot.js') > at('codex67.js'));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    const swAt = (f) => sw.indexOf("'./js/" + f + "'");
    check('sw.js is codex-v133 or later and lists ./js/data-join.js and ./js/codex67.js once each, after ./js/codex66.js',
      cache >= 133 && sw.split("'./js/codex67.js'").length === 2 && sw.split("'./js/data-join.js'").length === 2 && swAt('data-join.js') > swAt('codex66.js') && swAt('codex67.js') > swAt('data-join.js'), 'codex-v' + cache);
    check('codex67.js and this gate: no dash of any spelling', voiceProblems(src).length === 0 && voiceProblems(read('.scripts/check-codex67.js')).length === 0, voiceProblems(src).join(', '));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''");
    check('codex67.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var _v67\w+ = (\w+);/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      if (!new RegExp("^\\s*if \\(typeof " + m[1] + " === 'function'\\) \\{\\s*$").test(lines[i-1] || '')) unguarded.push(m[1]);
    });
    check('codex67.js edits no earlier layer: every wrapper (' + wraps.length + ') is typeof guarded, the guard on the line above it', wraps.length >= 6 && unguarded.length === 0, unguarded.join(', '));
    const words = (function () { const m = /var V67_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wordProblems = words.split('\n').map(voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex67 shows is V67_WORDS\'s, in the voice of the house', words.length > 0 && wordProblems.length === 0 && !/\b(best|finest|greatest|perfect|ultimate|legendary|iconic)\b/i.test(words) && !/Lizzy/.test(src), wordProblems.join('; '));
    check('codex67.js joins by id alone: no name is matched to a producer at draw time', !/\b(v38Bare|v38Whole|v38Library|v38RowByName|v38LibIndex|v58Library|v58Match\w*|v59Library|v38ByLabel|v38ByListKey)\s*\(/.test(code) && /CODEX_JOIN/.test(src));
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
    const ok = (o) => JSON.stringify(o).slice(0, 500);
    const also = (page) => page.evaluate(() => [...document.querySelectorAll('#view .v67-also button[data-v67="go"]')].map((b) => ({ src: b.getAttribute('data-src'), id: b.getAttribute('data-id'), past: b.getAttribute('data-past') === '1', text: b.textContent })));
    const view = (page) => page.evaluate(() => ({ view: S.view, arg: (typeof v32Arg === 'function' ? v32Arg(S.view) : ''), h: ((document.querySelector('#view h1, #view h2') || {}).textContent || '').trim() }));

    if (want('pages')) {
      const A = await device(); const P = A.page;
      /* Krug holds all five kinds of page */
      const pages = [['lib', '#/v/producers/p-krug'], ['flag', '#/v/flagship/fl-4rgb90w0'], ['champ', '#/v/champagne/krug'], ['house', '#/v/houseproducers/c-3v9yv0cu'], ['wine', '#/v/cellar/w-sven7j3q']];
      const seen = [];
      for (const [src, h] of pages) { await go(P, h); const a = await also(P); seen.push({ src, n: a.length, srcs: [...new Set(a.map((x) => x.src))].sort().join(',') }); }
      check('Also in the Codex on the library page, the flagship, the Champagne house, the house producer and the wine card, one line a page, a door each',
        seen.every((x) => x.n >= 4 && x.srcs.indexOf(x.src) < 0 || (x.src === 'wine' && x.n >= 4)), ok(seen));

      /* Leflaive: five pages, each a door to the other four kinds, and each door opens its page in one tap */
      const five = [['lib', '#/v/producers/p-dom-leflaive', 'producers'], ['flag', '#/v/flagship/fl-i679e293', 'flagship'], ['house', '#/v/houseproducers/c-g2w2fpac', 'houseproducers'], ['wine', '#/v/cellar/w-rxpw0uhb', 'cellar'], ['index', '#/v/flagships', 'flagships']];
      const kinds = ['lib', 'flag', 'house', 'wine', 'list'];
      const bad = [];
      for (const [src, h] of five) {
        if (src === 'index') {
          await go(P, h);
          await P.fill('#v67-q', 'Leflaive'); await P.waitForTimeout(200);
          await P.evaluate(() => { const d = document.querySelector('#v67-out details.v67-row[data-key="leflaive"]'); if (d) d.open = true; });
          await shot(P, 'index-leflaive');
        } else await go(P, h);
        const a = src === 'index' ? await P.evaluate(() => [...document.querySelectorAll('#v67-out details.v67-row[data-key="leflaive"] button[data-v67="go"]')].map((b) => ({ src: b.getAttribute('data-src'), id: b.getAttribute('data-id') }))) : await also(P);
        const need = kinds.filter((k) => k !== src && !(src === 'wine' && k === 'wine'));
        need.forEach((k) => { if (!a.some((x) => x.src === k)) bad.push(src + ' has no door to ' + k); });
        if (src === 'lib') await shot(P, 'leflaive-library');
        const door = a.find((x) => x.src === (src === 'lib' ? 'flag' : 'lib'));
        if (door) {
          await P.evaluate((d) => document.querySelector('#view button[data-v67="go"][data-src="' + d.src + '"][data-id="' + d.id + '"]').click(), door);
          await P.waitForTimeout(300);
          const v = await view(P);
          if (v.view !== (door.src === 'lib' ? 'producers' : 'flagship')) bad.push(src + ': the door to ' + door.src + ' opened ' + v.view);
        }
      }
      check('"Leflaive" from five pages in one tap: the library page, the flagship, the house producer, a wine card and the Producers index each hold a door to the others, and a tap opens it', bad.length === 0, bad.join('; '));

      await go(P, '#/v/producers/p-dom-leflaive');
      const a = await also(P);
      const past = a.filter((x) => x.id === 'w-iuzjmgz4');
      const live = a.filter((x) => x.src === 'wine' && !x.past);
      const liveOk = await P.evaluate((ids) => ids.every((id) => { const h = (typeof v60Whole === 'function' ? v60Whole(function () { return v28House(); }) : v28House()); const w = (h.wines || []).find((x) => x.id === id); return w && !/^\s*Past /.test(w.section || ''); }), live.map((x) => x.id));
      await go(P, '#/v/flagships');
      await P.evaluate(() => { S._v67.q = ''; S._v67.on = true; S._v67.place = ''; S._v67.kind = ''; v67Redraw(); });
      const onRows = await P.evaluate(() => [...document.querySelectorAll('#v67-out details.v67-row')].map((d) => d.getAttribute('data-key')));
      const onOk = await P.evaluate((keys) => keys.every((k) => { const r = CODEX_JOIN.keys.find((x) => x[0] === k); return r && r[5] === 1; }), onRows);
      check('a past wine is said past and never offered as on our list: its line says past and never offer it, every wine offered is served, the On our list filter draws none but the served',
        past.length === 1 && past[0].past && /^A past wine/.test(past[0].text) && /never offer it/.test(past[0].text) && live.length >= 3 && liveOk && onRows.length > 0 && onOk, ok({ past, live: live.length, liveOk, on: onRows.length, onOk }));
      await A.context.close();
    }

    if (want('find')) {
      const A = await device(); const P = A.page;
      const res = [];
      for (const [box, q, key, page] of [['#v66-in', 'Krug', 'krug', 'producers'], ['#v66-in', 'Gouges', 'henri-gouges', 'producers'], ['#cf-in', 'Leflaive', 'leflaive', 'producers']]) {
        await go(P, box === '#v66-in' ? '#/' : '#/v/library');
        await P.fill(box, q); await P.waitForTimeout(250);
        if (box === '#v66-in' && q === 'Krug') await shot(P, 'home-krug');
        if (box === '#cf-in') await shot(P, 'library-leflaive');
        const hit = await P.evaluate((k) => !!document.querySelector('#view button.v67-hit[data-key="' + k + '"]'), key);
        if (hit) { await P.evaluate((k) => document.querySelector('#view button.v67-hit[data-key="' + k + '"]').click(), key); await P.waitForTimeout(300); }
        const v = await view(P), n = (await also(P)).length;
        if (q === 'Gouges') await shot(P, 'gouges-page');
        res.push({ q, hit, view: v.view, n });
      }
      check('"Krug" and "Gouges" from Home, "Leflaive" from the Library: Find\'s Producers group offers each, and one tap opens its page with Also in the Codex',
        res.every((r) => r.hit && r.view === 'producers' && r.n >= 2), ok(res));
      await A.context.close();
    }

    if (want('index')) {
      const A = await device('#/v/flagships'); const P = A.page;
      const first = await P.evaluate(() => ({ view: S.view, index: !!document.getElementById('v67-index'), study: !!document.querySelector('#view .v58-study'), countries: document.querySelectorAll('#view .v58-country').length, all: Number((document.querySelector('.v67-count') || {}).getAttribute && document.querySelector('.v67-count').getAttribute('data-n')) }));
      await shot(P, 'index');
      const count = () => P.evaluate(() => Number(document.querySelector('.v67-count').getAttribute('data-n')));
      const rows = () => P.evaluate(() => [...document.querySelectorAll('#v67-out details.v67-row')].map((d) => CODEX_JOIN.keys.find((x) => x[0] === d.getAttribute('data-key'))));
      await P.evaluate(() => document.querySelector('#v67-index [data-v67="on"]').click()); await P.waitForTimeout(150);
      const on = await count(), onRows = await rows();
      await shot(P, 'index-on-list');
      await P.evaluate(() => document.querySelector('#v67-index [data-v67="on"]').click());
      await P.selectOption('#v67-place', 'c:Italy'); await P.waitForTimeout(150);
      const it = await count(), itRows = await rows();
      await shot(P, 'index-italy');
      await P.selectOption('#v67-place', 'r:France|Burgundy'); await P.waitForTimeout(150);
      const bu = await count(), buRows = await rows();
      await P.selectOption('#v67-place', '');
      const kinds = {};
      for (const k of ['g', 'h', 'f']) {
        await P.evaluate((v) => document.querySelector('#v67-index [data-v67="kind"][data-val="' + v + '"]').click(), k); await P.waitForTimeout(150);
        kinds[k] = { n: await count(), ok: (await rows()).every((r) => r[4].indexOf(k) >= 0) };
        await shot(P, 'index-kind-' + k);
      }
      await P.evaluate(() => document.querySelector('#v67-index [data-v67="kind"][data-val=""]').click());
      await P.fill('#v67-q', 'krug'); await P.waitForTimeout(150);
      const q = await rows();
      check('the Producers index at #/v/flagships: a search and three filters, on our list, a country or region and a kind, each narrowing the rows to what it names, above the flagships\' own study and groups',
        first.view === 'flagships' && first.index && first.study && first.countries > 3 && first.all > 1000 && on > 0 && on < first.all && onRows.every((r) => r[5] === 1) && it > 0 && it < first.all && itRows.every((r) => r[2] === 'Italy') && bu > 0 && buRows.every((r) => r[3] === 'Burgundy' && r[2] === 'France')
        && ['g', 'h', 'f'].every((k) => kinds[k].n > 0 && kinds[k].n < first.all && kinds[k].ok) && q.some((r) => r[0] === 'krug'), ok({ first, on, it, bu, kinds, q: q.length }));

      await go(P, '#/v/more');
      const more = await P.evaluate(() => { const b = document.querySelector('#view #v67-more-row'); return b ? b.querySelector('.v25row-name').textContent : ''; });
      if (more) { await P.evaluate(() => document.querySelector('#view #v67-more-row').click()); await P.waitForTimeout(250); }
      const after = await view(P);
      check('More: a row named Producers and flagships, opening the index', more === 'Producers and flagships' && after.view === 'flagships' && after.h === 'Producers and flagships', ok({ more, after }));
      await A.context.close();

      const old = [];
      for (const h of ['#/v/flagships', '#/v/flaggroup/champagne', '#/v/houseproducers', '#/v/champagne']) {
        const B = await device(h);
        old.push(await B.page.evaluate(() => ({ view: S.view, body: (document.getElementById('view') || {}).textContent.length })));
        if (h === '#/v/flagships') { await B.page.waitForTimeout(100); old[old.length-1].index = await B.page.evaluate(() => !!document.querySelector('#view #v67-index') && !!document.querySelector('#view .v58-root')); }
        await B.context.close();
      }
      check('the old addresses keep opening cold: #/v/flagships (the index and the flagships by region), a flagship group, the house producers and the Champagne houses',
        old.map((x) => x.view).join() === 'flagships,flaggroup,houseproducers,champagne' && old.every((x) => x.body > 200) && old[0].index === true, ok(old));
    }
  } finally {
    await browser.close();
  }
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const L = 'js/codex67.js';
const MUTATIONS = [
  ['the tag left out of index.html', 'index.html', '<script src="js/codex67.js?v=1"></script>\n', '', 'index.html loads js/data-join.js', ['static']],
  ['the worker left at codex-v132', 'sw.js', "const CACHE = 'codex-v145';", "const CACHE = 'codex-v132';", 'sw.js is codex-v133 or later', ['static']],
  ['a dash in the words', L, "  alsoH: 'Also in the Codex',", "  alsoH: 'Also in the Codex " + String.fromCharCode(0x2014) + " now',", 'codex67.js and this gate: no dash', ['static']],
  ['a let in the layer', L, "var V67_PAGE = 40;", "let V67_PAGE = 40;", 'codex67.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof v32MoreHtml === 'function') {\n  var _v67MoreHtml", "if (true) {\n  var _v67MoreHtml", 'codex67.js edits no earlier layer', ['static']],
  ['a judging word', L, "  indexH: 'Every producer',", "  indexH: 'Every legendary producer',", 'every word codex67 shows', ['static']],
  ['a name matched at draw time', L, "function v67Rec(key) {", "function v67ByName(n) { return typeof v38RowByName === 'function' ? v38RowByName(v67House(), n) : null; }\nfunction v67Rec(key) {", 'codex67.js joins by id alone', ['static']],
  ['a wrapper added without the map', L, "if (typeof v32MoreHtml === 'function') {", "if (typeof v29Close === 'function') {\n  var _v67Close = v29Close;\n  v29Close = function () { return _v67Close.apply(this, arguments); };\n}\nif (typeof v32MoreHtml === 'function') {", 'the wrap map', ['static']],
  ['a producer page missing its Also in line', L, "      if (html && v && typeof v.querySelector === 'function') {", "      if (false) {", 'Also in the Codex on the library page', ['pages']],
  ['the flagship left out of Also in', L, "  k.flag.forEach(function (id) { var r = v67Flag(id);", "  [].forEach(function (id) { var r = v67Flag(id);", '"Leflaive" from five pages in one tap', ['pages']],
  ['a past wine offered as on our list', L, "    if (v67Past(w)) gone.push(", "    if (false) gone.push(", 'a past wine is said past', ['pages']],
  ['no Producers group in Find', L, "      if (rows.length) {\n        var at = 0;", "      if (false) {\n        var at = 0;", '"Krug" and "Gouges" from Home', ['find']],
  ['the kind filter ignored', L, "function v67Kind(k, kind) { return !kind || k.kind.indexOf(kind) >= 0; }", "function v67Kind(k, kind) { return true; }", 'the Producers index at #/v/flagships', ['index']],
  ['More without its row', L, "      return b < 0 ? html : s.slice(0, b + 10) + v67MoreHtml() + s.slice(b + 10);", "      return html;", 'More: a row named Producers and flagships', ['index']],
  ['the flagships address drawing nothing', L, "      try { if (v67Ix()) html = v67Put(html, v67IndexHtml(),", "      try { if (v67Ix()) html = '<div></div>' + v67Put('', v67IndexHtml(),", 'the old addresses keep opening cold', ['index']],
  ['a page error', L, "function v67Redraw() {", "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v67Redraw() {", 'no page error on the walk', ['pages']]
];

(async () => {
  const shipped = await run({}, null, SHOTS);
  let failed = 0;
  shipped.forEach((r) => { console.log((r.pass ? '  ok    ' : '  FAIL  ') + r.name + (r.pass ? '' : '  :: ' + r.detail)); if (!r.pass) failed++; });
  console.log('');
  console.log('the mutations (codex67)');
  let caught = 0;
  const only = process.env.CODEX67_MUTATION || '';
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
  console.log('check-codex67: ' + shipped.filter((r) => r.pass).length + ' of ' + shipped.length + ' checks, ' + caught + ' of ' + MUTATIONS.length + ' mutations caught by name' + (failed ? ', ' + failed + ' FAILED' : ''));
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
