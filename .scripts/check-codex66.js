/* check-codex66: the gate of codex66, the layer (Find's own rules are check-find's).

   node .scripts/check-codex66.js [Codex root]
   OOT_SHARED names the shared folder that holds the engine, the house pack and the printed
   list (default C:/Users/zpull/WorldTable/static/shared); PLAYWRIGHT_MODULE, or the
   playwright the machine resolves, drives a headless chromium with service workers blocked
   at 390 by 844. The tree is served from disk through Playwright routes; no owner browser,
   mark or store is touched. CODEX_SHOTS, when set, names a folder for screenshots of More,
   the Library and Practise.

   One check per rule of the layer, each named, and one mutation per check: a scratch copy
   of one file, held in memory and served in place of the shipped one, that breaks the
   rule. The rules: the layer wired after codex65 with its data file, the worker moved; the
   house's voice and the chain's rules; More's first group named as each page names itself;
   the Library keeps its search and reading rooms and draws Practise nowhere; Practise
   drawn once, its groups folded. */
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
  for (const ch of s) { const c = ch.codePointAt(0); if (c >= 0x2190) { out.push('a mark at or above U+2190'); break; } }
  return out;
}

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const want = (p) => !parts || parts.indexOf(p) >= 0;

  if (want('static')) {
    const index = read('index.html'), sw = read('sw.js'), src = read('js/codex66.js');
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    check('index.html loads js/data-find-facets.js and js/codex66.js once each with ?v=, after codex65.js and before boot.js',
      index.split('js/codex66.js?v=').length === 2 && index.split('js/data-find-facets.js?v=').length === 2 && at('data-find-facets.js') === at('codex65.js') + 1 && at('codex66.js') === at('codex65.js') + 2 && at('boot.js') > at('codex66.js'));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    const swAt = (f) => sw.indexOf("'./js/" + f + "'");
    check('sw.js is codex-v132 or later and lists ./js/data-find-facets.js and ./js/codex66.js once each, after ./js/codex65.js',
      cache >= 132 && sw.split("'./js/codex66.js'").length === 2 && sw.split("'./js/data-find-facets.js'").length === 2 && swAt('data-find-facets.js') > swAt('codex65.js') && swAt('codex66.js') > swAt('codex65.js'), 'codex-v' + cache);
    check('codex66.js: no dash of any spelling, nothing at or above U+2190', voiceProblems(src).length === 0, voiceProblems(src).join(', '));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''");
    check('codex66.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var _v66\w+ = (\w+);/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      if (!new RegExp("^\\s*if \\(typeof " + m[1] + " === 'function'\\) \\{\\s*$").test(lines[i-1] || '')) unguarded.push(m[1]);
    });
    check('codex66.js edits no earlier layer: every wrapper (' + wraps.length + ') is typeof guarded, the guard on the line above it', wraps.length >= 5 && unguarded.length === 0, unguarded.join(', '));
    const words = (function () { const m = /var V66_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wordProblems = words.split('\n').map(voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex66 shows is V66_WORDS\'s, in the voice of the house', words.length > 0 && wordProblems.length === 0 && !/\b(best|finest|greatest|perfect|ultimate|legendary)\b/i.test(words), wordProblems.join('; '));
    check('codex66.js names nobody', !/Lizzy/.test(src));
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
    const shot = async (page, name) => { if (shots) { fs.mkdirSync(shots, { recursive: true }); await page.screenshot({ path: path.join(shots, name + '.png') }); } };
    const ok = (o) => JSON.stringify(o).slice(0, 400);
    /* types into a box as a person does, and reads every row Find drew */
    const ask = async (page, sel, q) => {
      await page.fill(sel, q); await page.waitForTimeout(150);
      return page.evaluate((s) => {
        const box = document.querySelector(s).closest('.codexfind') || document;
        return [...box.querySelectorAll('details.v66-fact, .v66-facet, .v44-hit')].filter((e) => !e.closest('details.v66-fact') || e.matches('details.v66-fact')).map((e) => ({
          type: e.getAttribute('data-type') || (e.classList.contains('v66-facet') ? 'facet' : ''), id: e.getAttribute('data-id') || e.getAttribute('data-v44-arg') || '',
          past: e.getAttribute('data-past') === '1', lv: e.getAttribute('data-lv') || '', title: (e.querySelector('summary > span, :scope > span') || e).textContent,
          line: (e.querySelector('.n') || {}).textContent || '', key: e.id
        }));
      }, sel);
    };
    const openRow = (page, key) => page.evaluate((k) => {
      const d = document.getElementById(k); if (!d) return null;
      const lv = activeLevel, view = S.view;
      (d.querySelector('summary') || d).click();
      return { open: !!d.open, body: ((d.querySelector('.v66-body') || {}).textContent || '').trim(), levelKept: activeLevel === lv, viewKept: S.view === view };
    }, key);

    if (want('more')) {
      const A = await device(); const P = A.page;
      await go(P, '#/v/more');
      await shot(P, 'more');
      const rows = await P.evaluate(() => [...document.querySelectorAll('#view .v55-libgroup button.v25row')].map((b) => [b.getAttribute('data-arg'), b.querySelector('.v25row-name').textContent]));
      const named = [];
      for (const [arg, name] of rows) {
        await go(P, '#/v/more');
        await P.evaluate((a) => document.querySelector('#view .v55-libgroup button[data-arg="' + a + '"]').click(), arg);
        await P.waitForTimeout(200);
        named.push(await P.evaluate((n) => ({ n, view: S.view, h1: ((document.querySelector('#view h1, #view h2') || {}).textContent || '').trim() }), name));
      }
      check('More: Practise, the question bank and the Library, one row each, each named as the page it opens names itself',
        named.length === 3 && named.every((x) => x.h1 === x.n) && named.map((x) => x.view).join() === 'flashcards,bank,library', ok(named));

      await go(P, '#/v/library');
      await shot(P, 'library');
      const lib = await P.evaluate(() => ({ box: document.querySelectorAll('#view #cf-in').length, rooms: [...document.querySelectorAll('#view h2')].some((h) => /reading rooms/.test(h.textContent)), practise: !!document.querySelector('#view section.v53-practise'), jumps: !!document.querySelector('#view nav.v53-jumps'), decks: document.querySelectorAll('#view [data-deck]').length }));
      check('the Library keeps its search and its reading rooms, and draws Practise nowhere',
        lib.box === 1 && lib.rooms && !lib.practise && !lib.jumps && lib.decks === 0, ok(lib));

      await go(P, '#/v/flashcards');
      await shot(P, 'practise');
      const pr = await P.evaluate(() => {
        const folds = [...document.querySelectorAll('#view details.v66-fold')];
        return { n: folds.length, shut: folds.every((d) => !d.open), counts: folds.every((d) => { const n = d.querySelectorAll(':scope > ul.v25rows > li').length; return d.querySelector('.v66-n').textContent === n + ' decks'; }), h1: [...document.querySelectorAll('#view h1, #view h2')].filter((h) => h.textContent.trim() === 'Practise').length };
      });
      const s = await P.evaluate(() => !!document.getElementById('v42-practice-search'));
      if (s) { await P.fill('#v42-practice-search', 'burg'); await P.waitForTimeout(250); }
      const after = await P.evaluate(() => [...document.querySelectorAll('#view details.v66-fold')].every((d) => d.open));
      check('Practise: drawn once under one name, its groups folded and shut, each with its count, a search opening every fold',
        pr.n >= 2 && pr.shut && pr.counts && pr.h1 === 1 && s && after, ok({ pr, s, after }));
      await A.context.close();
    }
  } finally {
    await browser.close();
  }
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const L = 'js/codex66.js';
const MUTATIONS = [
  ['the tag left out of index.html', 'index.html', '<script src="js/codex66.js?v=1"></script>\n', '', 'index.html loads js/data-find-facets.js', ['static']],
  ['the worker left at codex-v131', 'sw.js', "const CACHE = 'codex-v149';", "const CACHE = 'codex-v131';", 'sw.js is codex-v132 or later', ['static']],
  ['a dash in the words', L, "  find: 'Find',", "  find: 'Find " + String.fromCharCode(0x2014) + " now',", 'codex66.js: no dash of any spelling', ['static']],
  ['a let in the layer', L, "var V66_FACET_ROWS = null;", "let V66_FACET_ROWS = null;", 'codex66.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof v32MoreHtml === 'function') {\n  var _v66MoreHtml", "if (true) {\n  var _v66MoreHtml", 'codex66.js edits no earlier layer', ['static']],
  ['a judging word', L, "  listGroup: 'On the whole list',", "  listGroup: 'On the finest list',", 'every word codex66 shows', ['static']],
  ['a name in the layer', L, "  clear: 'Clear',", "  clear: 'Clear, as Lizzy says',", 'codex66.js names nobody', ['static']],
  ['a wrapper added without the map', L, "if (typeof v32MoreHtml === 'function') {", "if (typeof v29Close === 'function') {\n  var _v66Close = v29Close;\n  v29Close = function () { return _v66Close.apply(this, arguments); };\n}\nif (typeof v32MoreHtml === 'function') {", 'the wrap map', ['static']],
  ['a row named apart from its page', L, "  bank: 'The {level} question bank',", "  bank: 'Question bank',", 'More: Practise, the question bank and the Library', ['more']],
  ['Practise drawn again in the Library', L, "  if (prac && prac.parentNode) prac.parentNode.removeChild(prac);", "", 'the Library keeps its search', ['more']],
  ['the groups left unfolded', L, "  if (n < 2) return;\n  var doc = section.ownerDocument;", "  if (n < 2000) return;\n  var doc = section.ownerDocument;", 'Practise: drawn once', ['more']],
  ['a page error', L, "  var jumps = view.querySelector('nav.v53-jumps');", "  setTimeout(function () { throw new Error('planted'); }, 0);\n  var jumps = view.querySelector('nav.v53-jumps');", 'no page error on the walk', ['more']]
];

(async () => {
  const shipped = await run({}, null, SHOTS);
  let failed = 0;
  shipped.forEach((r) => { console.log((r.pass ? '  ok    ' : '  FAIL  ') + r.name + (r.pass ? '' : '  :: ' + r.detail)); if (!r.pass) failed++; });
  console.log('');
  console.log('the mutations (codex66)');
  let caught = 0;
  const only = process.env.CODEX66_MUTATION || '';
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
  const own = fs.readFileSync(__filename, 'utf8');
  if (voiceProblems(own).length) { failed++; console.log('  FAIL  check-codex66 carries ' + voiceProblems(own).join(', ')); }
  console.log('');
  console.log('check-codex66: ' + shipped.filter((r) => r.pass).length + ' of ' + shipped.length + ' checks, ' + caught + ' of ' + MUTATIONS.length + ' mutations caught by name' + (failed ? ', ' + failed + ' FAILED' : ''));
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
