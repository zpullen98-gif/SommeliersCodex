/* check-codex89: the gate of codex89, Weight (the review's Wave 8, its engineering half).

   node .scripts/check-codex89.js [Codex root]
   OOT_SHARED names the shared folder (default C:/Users/zpull/WorldTable/static/shared). PLAYWRIGHT_MODULE, or the
   playwright the machine resolves, drives a headless chromium at 390 by 844: once with service workers blocked, the
   tree served from disk (.scripts/lib/device.cjs), and once with them on, the tree served by a small server here,
   the worker installed, the network then cut. CODEX_SHOTS, when set, names a folder for the walk's screenshots. The
   published layers as they stood are read from master at 223bd40.

   One check per rule of the edition, each named, and one mutation or more per check caught by name: the layer wired
   after codex88 and the worker moved; every group file in the worker's list; its voice; the published layers
   untouched; the rejoined whole the frozen whole of master; no long field at boot and every boot field a reader
   needs; the boot file within its budget; the built files the build's own; the worker's install in batches of six
   with no-cache, keeping nothing of a failed install, the old cache reaped only after a whole one; on the page, a
   house page and a group page waiting for their group, a failed load said with a retry, the decks, drills, lists,
   region page, Champagne room and Find drawn from boot; offline after the install, a flagship page and its deck;
   the stored level never moved and no page error. No dash of any spelling in this file. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), cp = require('node:child_process'), vm = require('node:vm'), http = require('node:http');
const D = require(path.join(__dirname, 'lib', 'device.cjs'));
const WRAPMAP = require(path.join(__dirname, 'wrap-map.cjs'));
const RJ = require(path.join(__dirname, 'flagships', 'rejoin.cjs'));
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
const ok = (o) => JSON.stringify(o).slice(0, 700);
let chromium = null;

const BASE = '223bd40';
const PUBLISHED = ['js/core.js', 'js/codex32.js', 'js/codex58.js', 'js/codex59.js', 'js/codex62.js', 'js/codex64.js', 'js/codex67.js', 'js/codex69.js', 'js/codex73.js', 'js/codex76.js', 'js/codex85.js', 'js/codex88.js'];
/* the measure of .scripts/flagships/SPLIT.md: what a published reader draws with no flagship page open */
const NEED = ['id', 'key', 'group', 'region', 'producer', 'producerId', 'place', 'wine', 'cards', 'questions'];
const NEED_WINE = ['name', 'appellation'];
/* the boot file measured at 1122118 bytes on 28 December 2026, held within about five per cent */
const BOOT_MAX = 1180000;
const KRUG = 'fl-4rgb90w0';
const BF_FILE = '.scripts/flagships/build-flagships.cjs';
const git = (args) => { try { return cp.execFileSync('git', ['-C', root].concat(args), { encoding: 'utf8', maxBuffer: 1 << 28 }); } catch (e) { return null; } };
const atBase = (rel) => git(['show', BASE + ':' + rel]);
const own = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);

/* the worker in a sandbox: its install and activate with a counted fetch and an in-memory Cache Storage */
async function workerRun(swText, opts) {
  const o = opts || {};
  const names = new Map();
  (o.before || []).forEach((n) => names.set(n, new Map([['http://codex.test/codex/old', 1]])));
  const handlers = {};
  const seen = { inflight: 0, max: 0, modes: {}, asked: 0 };
  const store = (name) => {
    if (!names.has(name)) names.set(name, new Map());
    const m = names.get(name);
    return { put: (req, res) => { m.set(req.url, res); return Promise.resolve(); }, delete: (req) => Promise.resolve(m.delete(req.url || String(req))), keys: () => Promise.resolve([...m.keys()].map((url) => ({ url }))), match: () => Promise.resolve(undefined) };
  };
  class Req { constructor(u, init) { this.url = new URL(u, 'http://codex.test/codex/sw.js').href; this.cache = (init && init.cache) || 'default'; this.method = 'GET'; } }
  const ctx = {
    URL, Promise, Error, setTimeout, console: { log() { }, warn() { }, error() { } },
    Request: Req,
    importScripts: () => { },
    CodexTeachingCache: { owns: () => false },
    location: { origin: 'http://codex.test', href: 'http://codex.test/codex/sw.js' },
    caches: { open: (n) => Promise.resolve(store(n)), keys: () => Promise.resolve([...names.keys()]), delete: (n) => Promise.resolve(names.delete(n)), match: () => Promise.resolve(undefined) },
    Response: function (body, init) { this.body = body; this.status = init && init.status; this.ok = !!(init && init.status >= 200 && init.status < 300); },
    fetch: (req) => {
      seen.asked++; seen.inflight++; seen.max = Math.max(seen.max, seen.inflight);
      seen.unreadMax = Math.max(seen.unreadMax || 0, seen.unread || 0);
      seen.modes[req.cache] = (seen.modes[req.cache] || 0) + 1;
      const bad = o.fail && req.url.indexOf(o.fail) >= 0;
      return new Promise((resolve) => setTimeout(() => { seen.inflight -= 1; seen.unread = (seen.unread || 0) + 1; let read = false; resolve({ ok: !bad, status: bad ? 500 : 200, statusText: '', headers: {}, url: req.url, blob() { if (!read) { read = true; seen.unread -= 1; } return Promise.resolve('body of ' + req.url); } }); }, 1));
    }
  };
  ctx.self = { location: ctx.location, addEventListener: (t, f) => { handlers[t] = f; }, skipWaiting() { }, clients: { claim: () => Promise.resolve() } };
  vm.createContext(ctx);
  vm.runInContext(swText, ctx, { filename: 'sw.js' });
  const ASSETS = vm.runInContext('ASSETS', ctx), CACHE = vm.runInContext('CACHE', ctx);
  const ev = { p: null, waitUntil(p) { this.p = p; } };
  handlers.install(ev);
  let installed = true, why = '';
  try { await ev.p; } catch (e) { installed = false; why = e.message; }
  let after = null;
  if (installed && o.activate) { const ev2 = { p: null, waitUntil(p) { this.p = p; } }; handlers.activate(ev2); await ev2.p; after = [...names.keys()]; }
  return { ASSETS, CACHE, installed, why, seen, kept: names.has(CACHE) ? names.get(CACHE).size : 0, names: [...names.keys()], after };
}

/* a small server for the run with the worker on: the Codex at /codex/ (a scratch copy in place of a file) and the
   shared folder at /shared/, as device.cjs serves them; a group file may be made to fail */
function serve(over, failGroup) {
  const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
  const srv = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://127.0.0.1');
    const isShared = url.pathname.startsWith('/shared/'), dir = isShared ? shared : root, prefix = isShared ? '/shared/' : '/codex/';
    if (!url.pathname.startsWith(prefix)) { res.writeHead(404); res.end(); return; }
    const rel = decodeURIComponent(url.pathname.slice(prefix.length)) || 'index.html';
    const file = path.resolve(dir, rel);
    if (!file.startsWith(dir + path.sep)) { res.writeHead(404); res.end(); return; }
    if (failGroup && rel === 'js/flagships/' + failGroup + '.js') { res.writeHead(500); res.end(); return; }
    let body;
    if (!isShared && own(over, rel)) body = Buffer.from(over[rel]);
    else if (fs.existsSync(file) && fs.statSync(file).isFile()) body = fs.readFileSync(file);
    else { res.writeHead(404); res.end(); return; }
    if (!isShared && rel === 'index.html' && !body.toString().includes('../shared/oot-house.js')) body = Buffer.from(body.toString().replace('<script src="js/data-questions.js', '<script src="../shared/oot-house.js"></script><script src="../shared/oot-house-ui.js"></script>\n<script src="js/data-questions.js'));
    res.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(body);
  });
  return new Promise((resolve) => srv.listen(0, '127.0.0.1', () => resolve({ srv, port: srv.address().port })));
}

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => own(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const want = (p) => !parts || parts.indexOf(p) >= 0;
  const src = read('js/codex89.js') || '';
  let R = null;
  try { R = RJ.load(path.join(root, 'js'), (rel) => read(rel)); } catch (e) { R = null; }
  const SPLIT = (R && R.SPLIT) || { files: {}, order: [], wine: [] };
  const groupFiles = Object.keys(SPLIT.files || {}).map((g) => 'js/flagships/' + g + '.js');

  if (want('static')) {
    const index = read('index.html') || '', sw = read('sw.js') || '', doc = read('CLAUDE.md') || '';
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    const once = (s, t) => s.split(t).length === 2;
    check('index.html loads js/codex89.js straight after codex88.js and before boot.js, once with ?v=1',
      once(index, 'js/codex89.js?v=1"') && at('codex89.js') === at('codex88.js') + 1 && at('boot.js') > at('codex89.js'), ok(scripts.slice(-4)));
    const asset = (f) => sw.indexOf("'./js/" + f + "'");
    check('sw.js lists the layer after ./js/codex88.js and before ./js/boot.js, once', once(sw, "'./js/codex89.js'") && asset('codex89.js') > asset('codex88.js') && asset('boot.js') > asset('codex89.js'));
    const lost = groupFiles.filter((f) => !once(sw, "'./" + f + "'"));
    const stray = [...sw.matchAll(/'\.\/(js\/flagships\/[a-z0-9-]+\.js)'/g)].map((m) => m[1]).filter((f) => groupFiles.indexOf(f) < 0);
    check('every group file in sw.js ASSETS: the ' + groupFiles.length + ' files FLAGSHIP_SPLIT names, once each, and no other', groupFiles.length === 137 && !lost.length && !stray.length, ok({ lost: lost.slice(0, 4), stray }));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    check('sw.js CACHE moved with the layer: codex-v156 or later', cache >= 156, 'codex-v' + cache);
    const mine = ['js/codex89.js', '.scripts/check-codex89.js', BF_FILE, '.scripts/flagships/rejoin.cjs', '.scripts/flagships/SPLIT.md', 'js/data-flagships.js'].concat(groupFiles);
    const dashes = mine.map((f) => [f, D.voiceProblems(String(read(f) || ''))]).filter((x) => x[1].length);
    check('no dash: codex89.js, its gate, the build, the rejoin, the measure and the data carry none of any spelling', dashes.length === 0 && mine.every((f) => read(f) !== null), ok(dashes));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''").replace(/\/(?:[^/\\\n]|\\.)+\/[gimsuy]*/g, '//');
    check('codex89.js declares with var and function only, no arrow', src.length > 0 && !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    check('codex89.js edits no earlier layer: each view it wraps typeof guarded, the published draw called unchanged',
      src.indexOf("if (typeof V58_VIEWS === 'undefined' || !V58_VIEWS || !V58_VIEWS[view] || typeof V58_VIEWS[view].draw !== 'function') return;") > 0 && src.indexOf('return drawn.apply(this, arguments);') > 0);
    const changed = PUBLISHED.filter((f) => { const was = atBase(f); return was === null || was !== read(f); });
    check('the published layers untouched: the core and the layers that read FLAGSHIPS as master holds them', changed.length === 0, ok(changed));
    const w = (function () { const m = /var V89_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const rest = src.replace(/var V89_WORDS = \{[\s\S]*?\n\};/, '').replace(/\/\*[\s\S]*?\*\//g, '');
    check('every word codex89 shows is V89_WORDS\'s: Loading, the failure and Try again, written nowhere else in the code',
      /loading: 'Loading'/.test(w) && /failed: 'Could not load; try again'/.test(w) && /retry: 'Try again'/.test(w) && !/'Loading'|Could not load|'Try again'/.test(rest));
    const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
    check('the edition is documented: CLAUDE.md has the codex89 section and its gate', /## Weight: the flagships split \(codex89/.test(doc) && /check-codex89/.test(doc));
  }

  if (want('data')) {
    check('the rejoined whole is the frozen whole of master: the boot file and every group file joined, sha256 ' + RJ.WHOLE_SHA.slice(0, 12),
      !!R && !R.missing.length && Object.keys(R.FLAGSHIPS).length === 685 && RJ.sha(R.FLAGSHIPS) === RJ.WHOLE_SHA, R ? ok({ missing: R.missing, n: Object.keys(R.FLAGSHIPS).length, sha: RJ.sha(R.FLAGSHIPS).slice(0, 12) }) : 'no rejoin');
    const extra = [], short = [];
    Object.keys((R && R.BOOT) || {}).forEach((id) => {
      const b = R.BOOT[id];
      Object.keys(b).forEach((k) => { if (NEED.indexOf(k) < 0) extra.push(id + '.' + k); });
      Object.keys(b.wine || {}).forEach((k) => { if (NEED_WINE.indexOf(k) < 0) extra.push(id + '.wine.' + k); });
      NEED.forEach((k) => { if (!own(b, k)) short.push(id + '.' + k); });
      NEED_WINE.forEach((k) => { if (!own(b.wine, k)) short.push(id + '.wine.' + k); });
    });
    check('no long field left in the boot file: a boot record holds only the fields SPLIT.md measures (' + NEED.join(', ') + '; of the wine ' + NEED_WINE.join(', ') + ')',
      !!R && Object.keys(R.BOOT || {}).length === 685 && !extra.length && JSON.stringify(SPLIT.boot) === JSON.stringify(NEED) && JSON.stringify(SPLIT.wineBoot) === JSON.stringify(NEED_WINE), ok(extra.slice(0, 6)));
    check('every boot field a published reader needs stands in every boot record', !!R && !short.length, ok(short.slice(0, 6)));
    const bytes = Buffer.byteLength(String(read('js/data-flagships.js') || ''), 'utf8');
    check('the boot file within its budget: ' + bytes + ' bytes, at most ' + BOOT_MAX + ' (measured 1122118)', bytes > 0 && bytes <= BOOT_MAX, String(bytes));
    /* the build in memory, against the files as shipped (or their scratch copies) */
    let stale = ['the build did not run'];
    try {
      delete require.cache[require.resolve(path.join(root, BF_FILE))];
      const BF = require(path.join(root, BF_FILE));
      const S = require(path.join(root, '.scripts', 'flagships', 'schema.cjs'));
      const out = path.join(root, 'js', 'data-flagships.js');
      const b = BF.build({ jsDir: path.join(root, 'js'), out, fragments: path.join(S.DIR, 'fragments'), keys: path.join(S.DIR, 'keys.v1.json'), partial: false }, BF.readKeys(path.join(S.DIR, 'keys.v1.json')));
      stale = b.problems.slice(0, 3);
      if (b.text !== read('js/data-flagships.js')) stale.push('js/data-flagships.js');
      (b.files || []).forEach((f) => { const rel = 'js/flagships/' + path.basename(f.file); if (f.text !== read(rel)) stale.push(rel); });
      if ((b.files || []).length !== 137) stale.push((b.files || []).length + ' group files built');
    } catch (e) { stale = ['the build threw: ' + e.message]; }
    check('the built files the build\'s own: the boot file and the 137 group files, byte for byte (build-flagships --check)', !stale.length, ok(stale.slice(0, 5)));
  }

  if (want('worker')) {
    const sw = read('sw.js') || '';
    let w = null, f = null, a = null;
    try { w = await workerRun(sw, {}); } catch (e) { w = { why: e.message }; }
    check('the install fetches ASSETS in batches of six or fewer, each with cache no-cache, and stores every one in the new CACHE',
      !!w && w.installed && w.seen.max <= 6 && w.seen.max >= 2 && w.seen.asked === w.ASSETS.length && w.seen.modes['no-cache'] === w.ASSETS.length && w.kept === w.ASSETS.length, ok(w && { installed: w.installed, why: w.why, seen: w.seen, kept: w.kept, n: w.ASSETS && w.ASSETS.length }));
    check('the install reads every answer inside its batch: no body is left unread when the next batch is asked for',
      !!w && w.installed && (w.seen.unreadMax || 0) === 0, ok(w && { unreadMax: w.seen.unreadMax }));
    try { f = await workerRun(sw, { fail: '/js/flagships/champagne.js', before: ['codex-v155'] }); } catch (e) { f = { why: e.message }; }
    check('an install with one asset failing keeps no half cache: waitUntil rejects, the new CACHE holds nothing, the old cache stays',
      !!f && f.installed === false && f.kept === 0 && f.names.indexOf('codex-v155') >= 0, ok(f && { installed: f.installed, kept: f.kept, names: f.names }));
    try { a = await workerRun(sw, { before: ['codex-v155', 'codexmaps-v3-x', 'oot-ledger-v9'], activate: true }); } catch (e) { a = { why: e.message }; }
    check('the old CACHE reaped only on activate after a whole install, every other cache kept',
      !!a && a.installed && !!a.after && a.after.indexOf('codex-v155') < 0 && a.after.indexOf(a.CACHE) >= 0 && a.after.indexOf('codexmaps-v3-x') >= 0 && a.after.indexOf('oot-ledger-v9') >= 0, ok(a && a.after));
  }

  if (!want('page') && !want('offline')) return results;
  if (!chromium) chromium = D.loadPlaywright().chromium;
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const wait = (page, ms) => page.waitForTimeout(ms);
  const go = async (page, route) => { await page.evaluate((r) => v32Go(r, 'push'), route); await wait(page, 400); };
  const shot = async (page, name) => {
    if (!shots) return;
    fs.mkdirSync(shots, { recursive: true });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: path.join(shots, name + '.png'), fullPage: false });
  };
  const level = (page) => page.evaluate(() => ({ lv: activeLevel, stored: localStorage.getItem('codexLevel') }));
  const krug = R && R.FLAGSHIPS[KRUG];
  const pageText = (page) => page.evaluate(() => { const m = document.querySelector('main') || document.body; return m.innerText; });
  const whole = (t) => !!krug && t.indexOf(krug.story.slice(0, 60)) >= 0 && t.indexOf(krug.table.slice(0, 40)) >= 0 && t.indexOf(krug.traps[0].slice(0, 40)) >= 0 && t.indexOf(krug.wine.making.slice(0, 40)) >= 0;
  let before0 = null, after0 = null;
  try {
    if (want('page')) {
      const A = await D.device(browser, { root, shared, over, errors });
      const P = A.page;
      before0 = await level(P);
      const gate = { hold: null, release: null, fail: {}, asked: [] };
      await A.context.route(/\/codex\/js\/flagships\/[a-z0-9-]+\.js/, async (route) => {
        const g = path.basename(new URL(route.request().url()).pathname, '.js');
        gate.asked.push(g);
        if (gate.fail[g]) return route.fulfill({ status: 404, body: '' });
        if (gate.hold) await gate.hold;
        return route.fallback();
      });
      const boot = await P.evaluate(() => ({ asked: performance.getEntriesByType('resource').filter((e) => /\/js\/flagships\//.test(e.name)).length }));

      /* the lists, the region page, the Champagne room and Find, with every group file refused */
      ['champagne', 'burgundy-nuits', 'burgundy-beaune'].forEach((g) => { gate.fail[g] = 1; });
      const asked0 = gate.asked.length;
      await go(P, { view: 'flagships', arg: '' });
      const rootRow = await P.evaluate((id) => { const b = document.getElementById('v58-h-' + id); return b ? b.textContent : ''; }, KRUG);
      await shot(P, 'flagships-root');
      await go(P, { view: 'region', arg: 'burgundy' });
      const region = await P.evaluate(() => ({ five: !!document.getElementById('v58-five-h'), rows: document.querySelectorAll('.v58-five .v25row').length, text: (document.querySelector('.v58-five') || {}).textContent || '' }));
      await shot(P, 'region-burgundy');
      await go(P, { view: 'champagne', arg: '' });
      const champ = await P.evaluate(() => ({ view: S.view, n: (document.querySelector('main') || document.body).innerText.length }));
      await shot(P, 'champagne-room');
      await go(P, { view: 'home', arg: '' });
      await P.fill('#v66-in', 'Krug'); await wait(P, 400);
      const find = await P.evaluate(() => { const b = document.getElementById('v44-hit-v67prod-0'); return b ? b.textContent : ''; });
      await shot(P, 'find-krug');
      check('the lists, the region page, the Champagne room and Find draw from boot, no group file asked: Krug\'s row with its wine, Burgundy\'s five, the room, Find naming Krug a flagship',
        gate.asked.length === asked0 && boot.asked === 0 && /Krug Grande Cuv/.test(rootRow) && region.five && region.rows >= 2 && /Rousseau|Leroy|Roumier|Romanée|Romanee/.test(region.text) && champ.view === 'champagne' && champ.n > 200 && /Krug/.test(find) && /Flagship/.test(find),
        ok({ asked: gate.asked.slice(asked0), boot, rootRow, region: { five: region.five, rows: region.rows }, champ, find }));

      /* the decks and the drills from boot, the group still refused */
      const asked1 = gate.asked.length;
      await go(P, { view: 'flaggroup', arg: 'champagne' });
      await P.evaluate(() => { if (typeof v58StartCards === 'function') v58StartCards('flagcards:champagne'); });
      await wait(P, 500);
      const deck = await P.evaluate((fronts) => { const t = (document.querySelector('main') || document.body).innerText; return { view: S.view, front: fronts.some((f) => t.indexOf(f.slice(0, 30)) >= 0) }; }, krug ? R.GROUPS.find((g) => g.key === 'champagne').ids.map((id) => (R.FLAGSHIPS[id].cards || []).map((c) => c.front)).flat() : []);
      await shot(P, 'deck-champagne');
      await P.evaluate(() => { if (typeof v58StartQuiz === 'function') v58StartQuiz('champagne'); });
      await wait(P, 500);
      const drill = await P.evaluate((stems) => { const t = (document.querySelector('main') || document.body).innerText; return { view: S.view, stem: stems.some((s) => t.indexOf(s.slice(0, 30)) >= 0) }; }, krug ? R.GROUPS.find((g) => g.key === 'champagne').ids.map((id) => (R.FLAGSHIPS[id].questions || []).map((q) => q.q)).flat() : []);
      await shot(P, 'drill-champagne');
      const decks = await P.evaluate(() => ({ cards: typeof v58CardsOfGroup === 'function' ? v58CardsOfGroup('champagne').length : 0, qs: typeof v58QsOfGroup === 'function' ? v58QsOfGroup('champagne').length : 0, all: typeof v58CardBook === 'function' ? v58CardBook().list.length : 0 }));
      check('the decks and the drills draw from boot: Champagne\'s ten cards and ten questions, every flagship card in the book, a card and a question shown with the group file refused',
        deck.front && drill.stem && decks.cards === 10 && decks.qs === 10 && decks.all === 1370, ok({ deck, drill, decks, asked: gate.asked.slice(asked1) }));
      await go(P, { view: 'home', arg: '' });

      /* a failed load said plainly with a retry; Try again once the file answers */
      await go(P, { view: 'flagship', arg: KRUG });
      await wait(P, 400);
      const failed = await P.evaluate(() => ({ alert: (document.getElementById('v89-failed') || {}).textContent || '', retry: !!document.getElementById('v89-retry'), story: !!document.querySelector('.v58-story'), n: (document.querySelector('main') || document.body).innerText.length }));
      await shot(P, 'failed-krug');
      gate.fail = {};
      await P.click('#v89-retry').catch(() => 0);
      await wait(P, 800);
      const retried = whole(await pageText(P));
      check('a failed load says "Could not load; try again" with a retry, never a blank page, and Try again draws the page whole',
        failed.alert === 'Could not load; try again' && failed.retry && !failed.story && failed.n > 20 && retried, ok({ failed, retried }));

      /* a house page waits for its group: Loading first, then the published page whole */
      let release = null;
      gate.hold = new Promise((r) => { release = r; });
      const nuitsId = (R.GROUPS.find((g) => g.key === 'burgundy-nuits') || { ids: [''] }).ids[0];
      await go(P, { view: 'flagship', arg: nuitsId });
      const held = await P.evaluate(() => ({ loading: (document.getElementById('v89-loading') || {}).textContent || '', story: !!document.querySelector('.v58-story'), busy: (document.getElementById('v89-wait') || { getAttribute: () => '' }).getAttribute('aria-busy') }));
      await shot(P, 'loading-house');
      release(); gate.hold = null;
      await wait(P, 800);
      const nuits = R.FLAGSHIPS[nuitsId];
      const after = await P.evaluate(() => ({ wait: !!document.getElementById('v89-wait'), story: (document.querySelector('.v58-story') || {}).textContent || '' }));
      check('a page drawn only after its group loads: a house page shows Loading and no story while its group is held, then the story as the record holds it',
        held.loading === 'Loading' && !held.story && held.busy === 'true' && !after.wait && !!nuits && after.story.indexOf(nuits.story.slice(0, 60)) >= 0, ok({ held, after: { wait: after.wait, story: after.story.slice(0, 60) } }));

      /* a group page waits too, then its five table lines */
      gate.hold = new Promise((r) => { release = r; });
      await go(P, { view: 'flaggroup', arg: 'burgundy-beaune' });
      const gheld = await P.evaluate(() => ({ loading: !!document.getElementById('v89-loading'), cards: document.querySelectorAll('.v58-card-table').length }));
      release(); gate.hold = null;
      await wait(P, 800);
      const gafter = await P.evaluate(() => ({ wait: !!document.getElementById('v89-wait'), cards: document.querySelectorAll('.v58-card-table').length }));
      check('a group page drawn only after its group loads: Loading first, then the five cards with the line for the table', gheld.loading && gheld.cards === 0 && !gafter.wait && gafter.cards === 5, ok({ gheld, gafter }));

      /* Krug's page, whole, and the record the page holds the rejoined record */
      await go(P, { view: 'flagship', arg: KRUG });
      await wait(P, 600);
      const kt = await pageText(P);
      const same = await P.evaluate((id) => JSON.stringify(FLAGSHIPS[id]), KRUG);
      const vw = await P.evaluate((id) => JSON.stringify(v89Whole(id)), KRUG);
      await shot(P, 'krug');
      const wide = await P.evaluate(() => document.documentElement.scrollWidth);
      check('Krug\'s page whole after its group: the table, the wine in full, the story and the traps, the record in FLAGSHIPS and v89Whole the rejoined one, no sideways scroll',
        whole(kt) && same === JSON.stringify(krug) && vw === JSON.stringify(krug) && wide <= 390, ok({ whole: whole(kt), same: same === JSON.stringify(krug), wide }));
      await go(P, { view: 'home', arg: '' });
      after0 = await level(P);
      await A.context.close();
    }

    if (want('offline')) {
      const S0 = await serve(over, '');
      try {
        const ctx = await browser.newContext({ serviceWorkers: 'allow', viewport: { width: 390, height: 844 }, timezoneId: 'America/New_York' });
        const page = await ctx.newPage();
        page.on('pageerror', (e) => errors.push('offline: ' + e.message));
        const base = 'http://127.0.0.1:' + S0.port + '/codex/';
        await page.goto(base + '#/');
        await page.waitForFunction(() => typeof V32 !== 'undefined' && V32.booted, null, { timeout: 60000 });
        /* a second visit online, the page now the worker's, so the shared layer and the house pack are kept too */
        await page.evaluate(() => navigator.serviceWorker.ready.then(() => new Promise((r) => { if (navigator.serviceWorker.controller) r(); else navigator.serviceWorker.addEventListener('controllerchange', () => r()); setTimeout(r, 15000); })));
        await page.reload();
        await page.waitForFunction(() => typeof V32 !== 'undefined' && V32.booted, null, { timeout: 60000 });
        await page.evaluate(() => Promise.resolve(typeof V27_BOOT_PACK !== 'undefined' ? V27_BOOT_PACK : null).then(() => 1, () => 1));
        await wait(page, 1500);
        const swInfo = await page.evaluate(() => navigator.serviceWorker.ready.then(() => caches.keys()).then((k) => Promise.all(k.map((n) => caches.open(n).then((c) => c.keys()).then((r) => [n, r.length])))), null).catch((e) => [['error', e.message]]);
        await ctx.setOffline(true);
        await page.reload();
        await page.waitForFunction(() => typeof V32 !== 'undefined' && V32.booted, null, { timeout: 60000 });
        await page.evaluate(() => Promise.resolve(typeof V27_BOOT_PACK !== 'undefined' ? V27_BOOT_PACK : null).then(() => 1, () => 1));
        await wait(page, 300);
        const ctrl = await page.evaluate(() => !!navigator.serviceWorker.controller);
        await go(page, { view: 'flagship', arg: KRUG });
        await wait(page, 800);
        const t = await pageText(page);
        await shot(page, 'offline-krug');
        await page.evaluate(() => { if (typeof v58StartCards === 'function') v58StartCards('flagcards:champagne'); });
        await wait(page, 500);
        const deck = await page.evaluate(() => ({ view: S.view, n: (document.querySelector('main') || document.body).innerText.length }));
        await shot(page, 'offline-deck');
        await page.evaluate(() => { if (typeof v58StartQuiz === 'function') v58StartQuiz('champagne'); });
        await wait(page, 500);
        await shot(page, 'offline-drill');
        await go(page, { view: 'champagne', arg: '' }); await shot(page, 'offline-champagne');
        await go(page, { view: 'region', arg: 'burgundy' }); await shot(page, 'offline-burgundy');
        await go(page, { view: 'home', arg: '' });
        await page.fill('#v66-in', 'Krug').catch(() => 0); await wait(page, 400); await shot(page, 'offline-find-krug');
        const cacheRow = (swInfo || []).find((x) => x[0] === 'codex-v156' || /^codex-v\d+$/.test(x[0]));
        check('offline after the install: the worker\'s cache whole, the network cut, a reload, then Krug\'s flagship page whole and its group\'s deck',
          ctrl && !!cacheRow && cacheRow[1] >= 320 && whole(t) && deck.n > 100, ok({ swInfo: (swInfo || []).slice(0, 6), ctrl, whole: whole(t), deck }));
        await ctx.close();
      } finally { S0.srv.close(); }
    }
  } finally {
    await browser.close();
  }
  if (want('page')) {
    check('over the walk the stored level never moved', before0 && after0 && after0.stored === before0.stored && after0.lv === before0.lv, ok({ before0, after0 }));
    check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  }
  return results;
}

const L = 'js/codex89.js', BOOT = 'js/data-flagships.js', G = '.scripts/check-codex89.js', CH = 'js/flagships/champagne.js';
const MUTATIONS = [
  ['the layer left out of index.html', 'index.html', '<script src="js/codex89.js?v=1"></script>\n', '', 'index.html loads js/codex89.js', ['static']],
  ['the layer not in sw.js', 'sw.js', "  './js/codex89.js',\n", '', 'sw.js lists the layer', ['static']],
  ['a group file missing from sw.js ASSETS', 'sw.js', "  './js/flagships/champagne.js',\n", '', 'every group file in sw.js ASSETS', ['static']],
  ['the CACHE not moved', 'sw.js', "const CACHE = 'codex-v158';", "const CACHE = 'codex-v155';", 'sw.js CACHE moved', ['static']],
  ['a dash in the layer', L, "  loading: 'Loading',", "  loading: 'Loading " + String.fromCharCode(0x2014) + "',", 'no dash', ['static']],
  ['a dash in the gate', G, 'No dash of any spelling in this file.', 'No dash ' + String.fromCharCode(0x2013) + ' of any spelling in this file.', 'no dash', ['static']],
  ['a dash in the build', BF_FILE, '/* The split (codex89, Weight).', '/* The split ' + String.fromCharCode(45, 45) + ' codex89, Weight.', 'no dash', ['static']],
  ['a dash in the rejoin', '.scripts/flagships/rejoin.cjs', '/* rejoin: the flagships whole again', '/* rejoin ' + String.fromCharCode(45) + ' the flagships whole again', 'no dash', ['static']],
  ['a dash in the boot data', BOOT, '"producer":"Krug"', '"producer":"Krug ' + String.fromCharCode(0x2014) + ' Reims"', 'no dash', ['static']],
  ['a dash in a group file', CH, '"say":"KROOG"', '"say":"KROOG ' + String.fromCharCode(0x2013) + ' Krug"', 'no dash', ['static']],
  ['a let in the layer', L, 'var V89 = { asked: {}, done: {}, failed: {}, waits: {} };', 'let V89 = { asked: {}, done: {}, failed: {}, waits: {} };', 'codex89.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "  if (typeof V58_VIEWS === 'undefined' || !V58_VIEWS || !V58_VIEWS[view] || typeof V58_VIEWS[view].draw !== 'function') return;\n", '', 'codex89.js edits no earlier layer', ['static']],
  ['codex58 edited', 'js/codex58.js', 'function v58PageHtml(id) {', 'function v58PageHtml(id) { ', 'the published layers untouched', ['static']],
  ['codex67 edited', 'js/codex67.js', 'function v67Flag(id) {', 'function v67Flag(id) { ', 'the published layers untouched', ['static']],
  ['a shown word outside the words', L, "'<p class=\"v32-line\" role=\"status\" id=\"v89-loading\">' + v89Esc(v89W('loading'))", "'<p class=\"v32-line\" role=\"status\" id=\"v89-loading\">' + v89Esc('Loading')", 'every word codex89 shows', ['static']],
  ['a wrapper added without the map', L, "/* =========== 2. the loader =========== */", "if (typeof v58Rec === 'function') {\n  var _v89Rec = v58Rec;\n  v58Rec = function () { return _v89Rec.apply(this, arguments); };\n}\n/* =========== 2. the loader =========== */", 'the wrap map', ['static']],
  ['the edition left undocumented', 'CLAUDE.md', '## Weight: the flagships split (codex89', '## The flagships split (codex89', 'the edition is documented', ['static']],
  ['the rejoined whole differs from the frozen old whole', CH, '"say":"KROOG"', '"say":"KRUG"', 'the rejoined whole is the frozen whole', ['data']],
  ['a long field left in the boot file', BOOT, '"producerId":"p-krug",', '"producerId":"p-krug","say":"KROOG",', 'no long field left in the boot file', ['data']],
  ['a boot field missing that a published reader needs', BOOT, '"place":"Reims, Champagne",', '', 'every boot field a published reader needs', ['data']],
  ['the boot file over its size budget', BOOT, 'var FLAGSHIP_GROUPS = [', '/* ' + 'x'.repeat(70000) + ' */\nvar FLAGSHIP_GROUPS = [', 'the boot file within its budget', ['data']],
  ['a built file stale', CH, '   never edited by hand. FLAGSHIP_LONG[group] holds', '   never edited by hand, once. FLAGSHIP_LONG[group] holds', 'the built files the build', ['data']],
  ['a batch larger than six', 'sw.js', 'const BATCH = 6;', 'const BATCH = 7;', 'the install fetches ASSETS in batches of six', ['worker']],
  ['a body left unread until the last batch', 'sw.js', "        return res.blob().then(body => { got.push([req, new Response(body, { status: res.status, statusText: res.statusText, headers: res.headers })]); });\n", "        got.push([req, res]);\n", 'the install reads every answer inside its batch', ['worker']],
  ['the install asking the HTTP cache', 'sw.js', "const req = new Request(u, { cache: 'no-cache' });", "const req = new Request(u, { cache: 'default' });", 'the install fetches ASSETS in batches of six', ['worker']],
  ['an install that keeps a half cache', 'sw.js', "        if (!res || !res.ok) throw new Error('install: ' + u + ' answered ' + (res ? res.status : 'nothing'));\n", '', 'an install with one asset failing keeps no half cache', ['worker']],
  ['the old CACHE reaped before the install is whole', 'sw.js', "keys.filter(k => k.startsWith('codex-') && k !== CACHE)", "keys.filter(k => k.startsWith('codex') && k !== CACHE)", 'the old CACHE reaped only on activate', ['worker']],
  ['a page drawn before its group loads', L, '    if (!g || v89Ready(g)) return drawn.apply(this, arguments);', '    if (true) return drawn.apply(this, arguments);', 'a page drawn only after its group loads', ['page']],
  ['a group page drawn before its group loads', L, "v89Gate('flaggroup', function (a) {", "v89Gate('flaggroupx', function (a) {", 'a group page drawn only after its group loads', ['page']],
  ['a blank page on a failed load', L, "    ? '<p class=\"v32-line\" role=\"alert\" id=\"v89-failed\">'", "    ? '<p class=\"v32-line\" role=\"alert\" hidden>'", 'a failed load says', ['page']],
  ['a list needing a group file', BOOT, '"wine":{"name":"Krug Grande Cuvée"', '"wine":{"nom":"Krug Grande Cuvée"', 'the lists, the region page', ['page']],
  ['cards left out of the boot records', BOOT, '"cards":[', '"cardz":[', 'the decks and the drills draw from boot', ['page']],
  ['the page record not rejoined in order', L, '    if (v89Own(b, k)) out[k] = b[k];\n    else if (v89Own(l, k)) out[k] = l[k];', '    if (v89Own(l, k)) out[k] = l[k];\n    else if (v89Own(b, k)) out[k] = b[k];\n    if (k === \'sources\') out.extra = 1;', 'Krug\'s page whole after its group', ['page']],
  ['offline failing to open a flagship page', 'sw.js', "  './js/flagships/champagne.js',\n", '', 'offline after the install', ['offline']],
  ['the stored level moved', L, 'function v89Long(group) {\n', "function v89Long(group) {\n  try { localStorage.setItem('codexLevel', 'planted'); } catch (e) { }\n", 'over the walk the stored level never moved', ['page']],
  ['a page error', L, 'function v89Redraw() {', "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v89Redraw() {", 'no page error on the walk', ['page']]
];

D.mutate('check-codex89', run, MUTATIONS, root, 'CODEX89_MUTATION').catch((e) => { console.error(e); process.exit(1); });
