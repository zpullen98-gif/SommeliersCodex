/* check-codex85: the gate of codex85, compare pairs and twins.

   node .scripts/check-codex85.js [Codex root]
   OOT_SHARED names the shared folder (default C:/Users/zpull/WorldTable/static/shared), which holds the wine list
   pack. PLAYWRIGHT_MODULE, or the playwright the machine resolves, drives a headless chromium with service workers
   blocked at 390 by 844, the tree served from disk (.scripts/lib/device.cjs). CODEX_SHOTS, when set, names a folder
   for the walk's screenshots. The published layers as they stood are read from master at ec31dda (git).

   One check per rule of the edition, each named, and one mutation or more per check caught by name: the layer wired
   after codex84 and the worker moved; its voice; the published layers untouched; both data files their builds' own;
   every pair line on the records or two sources; both sides of every pair on the list now; every twin member a real
   question; on the page, the Pairs list, a curated pair with its lines, its guest line and each side's current rows
   above the side by side, the region page's Compare with, Find's compare and versus; the bury holding a twin back
   for the day in the session, the quick quiz, Review and the guest round; a fixed drill kept whole with the twin
   last and marked; no grade changed; the bury lifted the next day; the store carried in the backup; no sideways
   scroll; the stored level never moved and no page error. No dash of any spelling in this file. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), os = require('node:os'), cp = require('node:child_process'), vm = require('node:vm');
const D = require(path.join(__dirname, 'lib', 'device.cjs'));
const WRAPMAP = require(path.join(__dirname, 'wrap-map.cjs'));
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
const ok = (o) => JSON.stringify(o).slice(0, 700);
const RANK = /\b(best|finest|greatest|great|legendary|iconic|classic|outstanding|exceptional|superb|benchmark|cult|elegant|elegance|renowned|world class|unrivalled|unmatched)\b/i;
const SIGNS = /[\u00b0%$\u00a3\u20ac]/;
let chromium = null;

const BASE = 'ec31dda';
const PUBLISHED = ['js/core.js', 'js/codex2.js', 'js/codex3.js', 'js/codex25.js', 'js/codex29.js', 'js/codex32.js', 'js/codex39.js', 'js/codex53.js', 'js/codex56.js', 'js/codex58.js', 'js/codex63.js', 'js/codex69.js', 'js/codex70.js', 'js/codex73.js', 'js/codex84.js', 'js/data-regions.js', 'js/data-cms.js', 'js/data-guest-court.js'];
const CP = '.scripts/compare-pairs', TW = '.scripts/twins';
const LIST = path.join(shared, 'packs', 'brennans-new-orleans.winelist.v1.json');
const git = (rel) => { try { return cp.execFileSync('git', ['-C', root, 'show', BASE + ':' + rel], { encoding: 'utf8', maxBuffer: 1 << 28 }); } catch (e) { return null; } };
const load = (text, name) => { const c = { window: {} }; vm.createContext(c); vm.runInContext(String(text) + '\n;this.__v = ' + name + ';', c); return c.__v; };
const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

/* a build's --check run against the gate's copy of its output */
function buildCheck(script, out, read) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'v85-'));
  try {
    const f = path.join(dir, path.basename(out));
    fs.writeFileSync(f, read(out) || '');
    const r = cp.spawnSync(process.execPath, [path.join(root, script), '--check', '--against', f], { encoding: 'utf8', env: Object.assign({}, process.env, { OOT_SHARED: shared }) });
    return { status: r.status, said: ((r.stdout || '') + (r.stderr || '')).trim().split('\n').slice(-2).join(' / ') };
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}
/* every region record the pair lines may cite, as the build reads them */
function records() {
  const out = {};
  const dir = path.join(root, 'js', 'regions');
  fs.readdirSync(dir).forEach((f) => { const d = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); if (d.records && !Array.isArray(d.records)) Object.assign(out, d.records); });
  return out;
}
/* every question id of the banks, read from the gate's copies */
function bankIds(read) {
  const box = { window: {} };
  vm.createContext(box);
  ['data-regions', 'data-cms', 'data-intro', 'data-advanced', 'data-master', 'data-guest-court', 'data-questions'].forEach((f) => vm.runInContext(read('js/' + f + '.js') || '', box));
  const ids = new Set();
  const add = (list) => (list || []).forEach((q) => { if (q && q.id) ids.add(q.id); });
  Object.values(box.REGIONS.countries).forEach((c) => add(c.questions));
  (box.REGIONS.regions || []).forEach((r) => add(r.questions));
  box.CMS.subjects.forEach((s) => add(s.questions));
  [box.INTRO_QUESTIONS, box.ADV_QUESTIONS, box.MASTER_QUESTIONS, box.GUEST_COURT, box.QUESTIONS].forEach(add);
  return ids;
}
/* the list's current rows per region, by the build's own join */
let MEASURED = null;
function measured() {
  if (MEASURED) return MEASURED;
  const M = require(path.join(root, CP, 'measure.cjs'));
  MEASURED = fs.existsSync(LIST) ? M.measure(LIST) : { rows: {}, counts: {}, list: { entries: [] } };
  return MEASURED;
}
/* the page's Date a day on: the clock moved */
const TOMORROW = '(function () { var R = Date, off = 86400000; function F() { var a = Array.prototype.slice.call(arguments); if (!(this instanceof F)) return new R(R.now() + off).toString(); return a.length ? new (Function.prototype.bind.apply(R, [null].concat(a)))() : new R(R.now() + off); } F.now = function () { return R.now() + off; }; F.UTC = R.UTC; F.parse = R.parse; F.prototype = R.prototype; window.Date = F; })();';

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => own(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const want = (p) => !parts || parts.indexOf(p) >= 0;
  const src = read('js/codex85.js') || '';
  let PAIRS = { pairs: [], rows: {} }, TWINS = [];
  try { PAIRS = load(read('js/data-compare-pairs.js'), 'COMPARE_PAIRS') || PAIRS; } catch (e) { }
  try { TWINS = load(read('js/data-twins.js'), 'TWINS') || []; } catch (e) { }

  if (want('static')) {
    const index = read('index.html'), sw = read('sw.js'), doc = read('CLAUDE.md') || '';
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    const once = (s, t) => s.split(t).length === 2;
    check('index.html loads js/data-compare-pairs.js, js/data-twins.js and js/codex85.js straight after codex84.js and before boot.js, once each with ?v=1',
      once(index, 'js/data-compare-pairs.js?v=1"') && once(index, 'js/data-twins.js?v=1"') && once(index, 'js/codex85.js?v=1"') && at('data-compare-pairs.js') === at('codex84.js') + 1 && at('data-twins.js') === at('codex84.js') + 2 && at('codex85.js') === at('codex84.js') + 3 && at('boot.js') > at('codex85.js'), ok(scripts.slice(-6)));
    const asset = (f) => sw.indexOf("'./js/" + f + "'");
    check('sw.js lists the layer and both data files after ./js/codex84.js and before ./js/boot.js, once each',
      ['data-compare-pairs.js', 'data-twins.js', 'codex85.js'].every((f) => once(sw, "'./js/" + f + "'") && asset(f) > asset('codex84.js') && asset('boot.js') > asset(f)));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    check('sw.js CACHE moved with the layer: codex-v152 or later', cache >= 152, 'codex-v' + cache);
    const mine = ['js/codex85.js', 'js/data-compare-pairs.js', 'js/data-twins.js', '.scripts/check-codex85.js', CP + '/build-compare-pairs.cjs', CP + '/measure.cjs', CP + '/pairs.json', CP + '/chosen.json', TW + '/build-twins.cjs', TW + '/bank.cjs', TW + '/candidates.cjs', TW + '/facts.json'];
    const dashes = mine.map((f) => [f, D.voiceProblems(String(read(f) || '').replace(/(\w)-{2}(?=[);,\s])/g, '$1'))]).filter((x) => x[1].length);
    check('no dash: codex85.js, its gate, the builds and the data carry none of any spelling', dashes.length === 0 && mine.every((f) => read(f) !== null), ok(dashes));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''").replace(/\/(?:[^/\\\n]|\\.)+\/[gimsuy]*/g, '//');
    check('codex85.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var (_v85\w+) = (\w+);\s*$/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      if (!new RegExp("^\\s*if \\(typeof " + m[2] + " === 'function'\\) \\{\\s*$").test(lines[i-1] || '')) unguarded.push(m[1]);
    });
    check('codex85.js edits no earlier layer: every wrapper (' + wraps.length + ') typeof guarded, the guard just above', wraps.length >= 15 && unguarded.length === 0, ok({ wraps, unguarded }));
    /* the index's parts line, the reading files' stamps, moves with any reading file (codex86's two dates and recheck dates), so it is left out */
    const unstamped = (f, t) => (f === 'js/data-regions.js' && typeof t === 'string') ? t.replace(/^"parts": \{[^\n]*\},?$/m, '') : t;
    const changed = PUBLISHED.filter((f) => { const was = git(f); return was === null || unstamped(f, was) !== unstamped(f, read(f)); });
    check('the published layers untouched: the core, the layers codex85 wraps or reads and the banks as master holds them', changed.length === 0, ok(changed));
    const w = (function () { const m = /var V85_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wp = w.split('\n').map(D.voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex85 shows is V85_WORDS\'s, with no ranking word and no sign',
      w.length > 0 && wp.length === 0 && !RANK.test(w) && !SIGNS.test(w), wp.join('; ') + ' ' + ((w.match(RANK) || w.match(SIGNS) || [])[0] || ''));
    const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
    check('the edition is documented: CLAUDE.md has the codex85 section and its gate', /## Compare pairs and twins \(codex85/.test(doc) && /check-codex85/.test(doc));
  }

  if (want('data')) {
    const bp = buildCheck(CP + '/build-compare-pairs.cjs', 'js/data-compare-pairs.js', read);
    const bt = buildCheck(TW + '/build-twins.cjs', 'js/data-twins.js', read);
    check('both data files their builds\' own: build-compare-pairs.cjs finds js/data-compare-pairs.js fresh and build-twins.cjs finds js/data-twins.js current',
      bp.status === 0 && /fresh: 30 pairs/.test(bp.said) && bt.status === 0 && /current/.test(bt.said), ok({ bp, bt }));
    const R = records();
    const refOk = (ref, p) => { const parts = String(ref).split('.'); if (parts[0] !== p.a && parts[0] !== p.b) return /^[re]-[a-z0-9]{8}$/.test(ref); let v = R[parts[0]]; parts.slice(1).forEach((k) => { v = v && v[k]; }); return parts.length > 1 && !!v; };
    const proven = (x, p) => {
      const refs = x.refs || [];
      if (refs.length) return refs.every((r) => refOk(r, p));
      const pubs = new Set((x.sources || []).filter((s) => s && s.title && s.publisher && /^https?:\/\//.test(s.url || '')).map((s) => String(s.publisher).toLowerCase()));
      return pubs.size >= 2;
    };
    const weak = [];
    PAIRS.pairs.forEach((p) => {
      (p.lines || []).forEach((l, i) => { if (!proven(l, p)) weak.push(p.key + ' line ' + (i + 1)); });
      if (!proven(p.guest || {}, p)) weak.push(p.key + ' guest');
      if ((p.lines || []).length < 3 || (p.lines || []).length > 5) weak.push(p.key + ' has ' + (p.lines || []).length + ' lines');
    });
    check('every pair line on the records or two sources: each of the thirty pairs has 3 to 5 lines and a guest line, each citing records that exist or two sources by different publishers',
      weak.length === 0 && PAIRS.pairs.length === 30, ok(weak.slice(0, 6)));
    const M = measured();
    const sides = [];
    PAIRS.pairs.forEach((p) => [p.a, p.b].forEach((s) => {
      const had = (PAIRS.rows || {})[s] || [], now = M.rows[s] || [];
      if (!had.length || !now.length || JSON.stringify(had) !== JSON.stringify(now)) sides.push(p.key + ' ' + s + ' ' + had.length + '/' + now.length);
    }));
    check('both sides of every pair on the list now: each side has current rows on the wine list, and the rows the data carries are the list\'s own current rows for it',
      sides.length === 0 && M.list.entries.length > 3000 && PAIRS.readOn === M.list.readOn, ok({ sides: sides.slice(0, 6), readOn: [PAIRS.readOn, M.list.readOn] }));
    const ids = bankIds(read), lost = [], twice = {};
    TWINS.forEach((t) => { if ((t.members || []).length < 2) lost.push(t.id + ' under two'); (t.members || []).forEach((m) => { if (!ids.has(m)) lost.push(t.id + ' ' + m); twice[m] = (twice[m] || 0) + 1; }); });
    const dup = Object.keys(twice).filter((k) => twice[k] > 1);
    check('every twin member a real question: each of the ' + TWINS.length + ' facts names two or more questions that exist in the banks, none in two facts', lost.length === 0 && dup.length === 0 && TWINS.length >= 40, ok({ lost: lost.slice(0, 6), dup }));
  }

  if (parts && parts.every((p) => p === 'static' || p === 'data')) return results;
  if (!chromium) chromium = D.loadPlaywright().chromium;
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const wait = (page, ms) => page.waitForTimeout(ms);
  const go = async (page, route) => { await page.evaluate((r) => v32Go(r, 'push'), route); await wait(page, 400); };
  const shot = async (page, name, sel, lift) => {
    if (!shots) return;
    fs.mkdirSync(shots, { recursive: true });
    await page.evaluate((s) => { const e = s[0] ? document.querySelector(s[0]) : null; if (e) { e.scrollIntoView({ block: 'start' }); window.scrollBy(0, -s[1]); } else window.scrollTo(0, 0); }, [sel || '', lift || 60]);
    await wait(page, 200);
    await page.screenshot({ path: path.join(shots, name + '.png'), fullPage: false });
  };
  const level = (page) => page.evaluate(() => ({ lv: activeLevel, stored: localStorage.getItem('codexLevel') }));
  const wideMax = [];
  const wide = async (page) => { const w = await page.evaluate(() => Math.max(document.documentElement.scrollWidth, (document.querySelector('#v73-sheet') || { scrollWidth: 0 }).scrollWidth)); wideMax.push(w); return w; };
  const M = measured();
  let before0 = null, after0 = null, b0 = null, b1 = null;
  try {
    const A = await D.device(browser, { root, shared, over, errors });
    const P = A.page;
    before0 = await level(P);

    /* the Pairs list and a curated pair */
    await go(P, { view: 'v56compare', arg: 'burgundy~napa-sonoma' });
    await P.waitForFunction(() => document.querySelector('#v85-side-a[data-n]') && document.querySelector('.v56-cmpsec'), null, { timeout: 30000 }).catch(() => 0);
    const cmp = await P.evaluate(() => {
      const page = document.querySelector('#v56-cmp'), kids = page ? [...page.children] : [];
      const ix = (sel) => kids.findIndex((k) => k.matches(sel));
      const list = document.querySelector('#v85-pairs'), pair = document.querySelector('#v85-pair');
      const side = (s) => { const d = document.querySelector('#v85-side-' + s); return d ? { slug: d.getAttribute('data-slug'), n: Number(d.getAttribute('data-n')), sum: d.querySelector('summary').textContent, rows: d.querySelectorAll('[data-v85row]').length, cards: d.querySelectorAll('[data-v39="wine"]').length } : null; };
      return { view: S.view, keys: list ? [...list.querySelectorAll('[data-v85="pair"]')].map((b) => b.getAttribute('data-key')) : [], open: !!(list && list.open), lines: pair ? pair.querySelectorAll('.v85-lines li').length : 0,
        ask: (document.querySelector('#v85-pair .v85-ask') || {}).textContent || '', answer: (document.querySelector('#v85-pair .v85-answer') || {}).textContent || '',
        a: side('a'), b: side('b'), order: [ix('.v56-cmpform'), ix('#v85-pairs'), ix('#v85-pair'), ix('.v56-cmpsec')], secs: document.querySelectorAll('.v56-cmpsec').length };
    });
    await shot(P, 'v85-pairs-list', '#v85-pairs', 120);
    await P.evaluate(() => { const l = document.querySelector('#v85-pairs'); if (l) l.open = true; });
    await shot(P, 'v85-pairs-open', '#v85-pairs', 80);
    await wide(P);
    await shot(P, 'v85-pair-burgundy-napa', '#v85-pair', 80);
    await P.evaluate(() => { const d = document.querySelector('#v85-side-a'); if (d) d.open = true; });
    await shot(P, 'v85-pair-rows', '#v85-side-a', 80);
    await wide(P);
    check('the Pairs list beside the free chooser: #v85-pairs after the form holds the thirty, busiest first, each a door to its compare',
      cmp.view === 'v56compare' && JSON.stringify(cmp.keys) === JSON.stringify(PAIRS.pairs.map((p) => p.a + '~' + p.b)) && cmp.order[0] >= 0 && cmp.order[1] === cmp.order[0] + 1, ok({ n: cmp.keys.length, order: cmp.order }));
    const want0 = PAIRS.pairs[0];
    check('a curated pair draws its lines, its guest line and each side\'s rows on our list above codex56\'s side by side, which stays',
      cmp.lines === want0.lines.length && cmp.ask === want0.guest.ask && cmp.answer === want0.guest.answer && cmp.order[2] === cmp.order[1] + 1 && cmp.order[3] === cmp.order[2] + 1 && cmp.secs === 6 && cmp.a && cmp.b && cmp.a.rows >= 40 && cmp.a.cards >= 1, ok(cmp));
    check('each side counts the list\'s current rows alone: Burgundy and Napa and Sonoma show the list\'s current rows for each, and no row of its past',
      cmp.a && cmp.b && cmp.a.n === (M.rows.burgundy || []).length && cmp.b.n === (M.rows['napa-sonoma'] || []).length && cmp.a.n > 100 && new RegExp('^Burgundy: ' + cmp.a.n + ' on our list$').test(cmp.a.sum), ok({ a: cmp.a, b: cmp.b, want: [(M.rows.burgundy || []).length, (M.rows['napa-sonoma'] || []).length] }));
    /* a second pair from the list's door */
    await P.evaluate(() => { const b = document.querySelectorAll('#v85-pairs [data-v85="pair"]')[5]; if (b) b.click(); });
    await P.waitForFunction(() => document.querySelector('#v85-side-b[data-n]'), null, { timeout: 30000 }).catch(() => 0);
    const second = await P.evaluate(() => ({ arg: V56_ARGS.v56compare, key: (document.querySelector('#v85-pair') || { getAttribute: () => '' }).getAttribute('data-key') }));
    await shot(P, 'v85-pair-second', '#v85-pair', 80);
    await wide(P);
    /* a pair not curated: no lines, the list open */
    await go(P, { view: 'v56compare', arg: 'mosel~rioja' });
    const free = await P.evaluate(() => ({ pair: !!document.querySelector('#v85-pair'), open: !!(document.querySelector('#v85-pairs') || {}).open }));
    check('the list\'s doors open their pair, and a pair not curated draws no lines with the list open',
      second.arg === PAIRS.pairs[5].key && second.key === PAIRS.pairs[5].key && !free.pair && free.open, ok({ second, free }));
    /* the region page's Compare with */
    await go(P, { view: 'region', arg: 'piedmont' });
    await wait(P, 400);
    const withs = await P.evaluate(() => { const n = document.querySelector('#v85-with'); return n ? [...n.querySelectorAll('[data-v85]')].map((b) => b.getAttribute('data-v85') + ':' + b.getAttribute('data-key')) : []; });
    await shot(P, 'v85-region-compare-with', '#v85-with', 160);
    await wide(P);
    const wantWith = PAIRS.pairs.filter((p) => p.a === 'piedmont' || p.b === 'piedmont').map((p) => 'pair:piedmont~' + (p.a === 'piedmont' ? p.b : p.a));
    await P.evaluate(() => { const b = document.querySelector('#v85-with [data-v85="pair"]'); if (b) b.click(); });
    await wait(P, 500);
    const went = await P.evaluate(() => ({ view: S.view, arg: V56_ARGS.v56compare, pair: !!document.querySelector('#v85-pair') }));
    check('the region page\'s Compare with: Piedmont\'s page names each of its pairs and the free chooser, and a door opens the pair',
      wantWith.length >= 1 && JSON.stringify(withs.filter((x) => x.indexOf('pair:') === 0)) === JSON.stringify(wantWith) && withs.some((x) => x.indexOf('free:') === 0) && went.view === 'v56compare' && went.pair, ok({ withs, wantWith, went }));
    /* Find */
    const find = await P.evaluate(() => {
      const keys = (h) => [...String(h || '').matchAll(/data-v85="pair" data-key="([^"]+)"/g)].map((m) => m[1]);
      return { cmp: keys(v32SearchResults('compare burgundy')), vs: keys(v32SearchResults('rhone versus bordeaux')), plain: keys(v32SearchResults('burgundy')).length };
    });
    check('Find answers compare and versus: "compare burgundy" leads with Burgundy\'s pairs, "rhone versus bordeaux" with that pair, and a plain search draws none',
      find.cmp.length >= 3 && find.cmp.every((k) => /burgundy/.test(k)) && find.vs[0] === 'bordeaux~rhone' && find.plain === 0, ok(find));
    await go(P, { view: 'home', arg: '' });
    after0 = await level(P);
    await A.context.close();

    /* the bury, on a device whose guest question is due */
    const B = await D.device(browser, { root, shared, over, errors });
    const Q = B.page;
    const TW_G = 'gq-j675l9pb', TW_I = 'i-i1aqn0al', TW_R = 'r-ao3n1upg', TW_RI = 'i-24387aep', TW_E = 'e-zwt2copl', TW_EG = 'gq-kygxnetr', TW_C = 'e-tywacntm', TW_CG = 'gq-n33gjsjg';
    await Q.evaluate((g) => { applyLevel('certified', true); ST.q = ST.q || {}; g.forEach((id) => { ST.q[id] = { c: 0, w: 1, s: 0 }; }); stSave(); }, [TW_G, TW_CG]);
    await Q.reload();
    await Q.waitForFunction(() => typeof V32 !== 'undefined' && V32.booted, null, { timeout: 60000 });
    await wait(Q, 400);
    await Q.evaluate(() => { window.__q = function (id) { var hit = null; Object.keys(LEVELS).forEach(function (l) { (LEVELS[l].bank || []).forEach(function (q) { if (!hit && q && q.id === id) hit = q; }); }); return hit; }; });
    b0 = await level(Q);
    const deal = (page) => page.evaluate(() => { const r = v73Deal(); return [].concat(...r.parts.map((p) => p.items)).filter((i) => i.t === 'q').map((i) => i.q.id); });
    const s0 = await deal(Q);
    /* the twin answered in the session */
    await Q.evaluate(() => v73Start());
    await wait(Q, 300);
    await Q.evaluate((g) => { const r = V73.run; r.parts.some((p, pi) => { const ii = p.items.findIndex((i) => i.t === 'q' && i.q.id === g); if (ii < 0) return false; r.pi = pi; r.ii = ii; r.st = {}; return true; }); v73Draw(); }, TW_G);
    await wait(Q, 250);
    await shot(Q, 'v85-session-twin', '#v73-sheet');
    await Q.evaluate((g) => { const q = V73.run.parts[V73.run.pi].items[V73.run.ii].q; const b = document.querySelector('#v73-sheet .v73-opt[data-i="' + q.a + '"]') || document.querySelector('#v73-sheet .v73-opt'); if (b) b.click(); }, TW_G);
    await wait(Q, 250);
    await shot(Q, 'v85-session-answered', '#v73-sheet');
    await wide(Q);
    await Q.evaluate(() => { try { v73Close(); } catch (e) { } });
    const store = await Q.evaluate(() => JSON.parse(localStorage.getItem(v63Key('oot-codex-twins-v1')) || '{}'));
    /* held in the quick quiz, Review, the session and the guest round */
    const held = await Q.evaluate((t) => {
      const out = {};
      const byId = (id) => window.__q(id);
      const tw = byId(t.i);
      const others = QUESTIONS.filter((q) => q.id !== t.i && q.opts && !q.sa && !q.mt && !q.sel).slice(0, 3);
      const had = QUESTIONS;
      QUESTIONS = [tw].concat(others);
      try { v32StartQuick(); out.quick = S.pool.map((q) => q.id); } finally { QUESTIONS = had; }
      MISS.length = 0; MISS.push(tw, others[0], others[1]);
      startReview(); out.review = S.pool.map((q) => q.id); out.miss = MISS.length;
      home();
      return out;
    }, { i: TW_I });
    await Q.evaluate((i) => { const tw = window.__q(i); const others = QUESTIONS.filter((q) => q.id !== i && q.opts && !q.sa && !q.mt).slice(0, 3); window.__had = QUESTIONS; QUESTIONS = [tw].concat(others); v32StartQuick(); QUESTIONS = window.__had; }, TW_I);
    await wait(Q, 300);
    await shot(Q, 'v85-quick-held', '');
    await wide(Q);
    await Q.evaluate(() => home());
    const rounds = (g) => Q.evaluate((g) => { let n = 0; for (let i = 0; i < 40; i++) if (v84Round('').some((q) => q.id === g)) n++; return n; }, g);
    const guest0 = await rounds(TW_EG);
    await Q.evaluate((e) => { statRecord(v53CmsById(e), true); }, TW_E);
    const guest = await rounds(TW_EG);
    check('the bury holds a twin back for the day: once its fellow is answered in the session it is dealt in no quick quiz and no Review, and the guest round deals no held twin',
      s0.indexOf(TW_G) >= 0 && store['tw-eszencia'] && store['tw-eszencia'].by.indexOf(TW_G) >= 0 && held.quick.length >= 4 && held.quick.indexOf(TW_I) < 0 && held.review.length === 2 && held.review.indexOf(TW_I) < 0 && held.miss === 3 && guest0 > 0 && guest === 0,
      ok({ s0: s0.indexOf(TW_G), store, held, guest0, guest }));
    /* the random CMS drill draws ten from a larger pool, so it holds a twin back */
    const cms = await Q.evaluate(() => {
      const f = TWINS.find((t) => t.members.some((m) => v53CmsById(m)) && t.members.some((m) => !v53CmsById(m) && window.__q(m)));
      if (!f) return { none: true };
      const held = f.members.filter((m) => v53CmsById(m));
      statRecord(window.__q(f.members.find((m) => !v53CmsById(m) && window.__q(m))), true);
      let dealt = 0, kinds = 0;
      for (let i = 0; i < 200; i++) { V25_GO.cmsdrill('all'); if (S.pool.some((q) => held.indexOf(q.id) >= 0)) dealt++; if (S.pool.length + held.length >= 10) kinds++; }
      home();
      return { fact: f.id, held, dealt, kinds };
    });
    check('the random CMS drill holds a twin back: ten drawn from every Court question deal no held twin',
      !cms.none && cms.dealt === 0 && cms.kinds === 200, ok(cms));
    /* the session holds a twin answered elsewhere */
    const s1 = await deal(Q);
    await Q.evaluate((e) => { statRecord(v53CmsById(e), true); }, TW_C);
    const s2 = await deal(Q);
    check('the session holds a twin answered elsewhere: a guest question due is in the session until its fellow is answered on the Court\'s round, then left out for the day',
      s0.indexOf(TW_CG) >= 0 && s1.indexOf(TW_CG) >= 0 && s2.indexOf(TW_CG) < 0 && s2.indexOf(TW_G) >= 0, ok({ s0: s0.indexOf(TW_CG), s1: s1.indexOf(TW_CG), s2: s2.indexOf(TW_CG) }));
    /* a fixed drill kept whole, the twin last and marked; no grade changed */
    const rec0 = await Q.evaluate((r) => JSON.stringify([ST.q[r] || null, ST.q['intro|' + r] || null]), TW_R);
    await Q.evaluate((i) => statRecord(window.__q(i), true), TW_RI);
    const twinRec = await Q.evaluate((i) => JSON.stringify(ST.q[qKey(window.__q(i))]), TW_RI);
    await Q.evaluate(() => v39StartDrill(['spain']));
    await wait(Q, 400);
    const fx = await Q.evaluate((r) => ({ view: S.view, n: S.pool.length, all: v39Questions(['spain']).length, last: S.pool[S.pool.length-1].id, at: S.pool.findIndex((q) => q.id === r) }), TW_R);
    await Q.evaluate(() => { S.idx = S.pool.length-1; resetQ(); render(); });
    await wait(Q, 300);
    const mark = await Q.evaluate(() => (document.querySelector('#v85-asked') || {}).textContent || '');
    await shot(Q, 'v85-drill-twin-last', '');
    await wide(Q);
    check('a fixed drill kept whole: the region drill of Spain deals every question, the held twin last and marked Asked today',
      fx.view === 'quiz' && fx.n === fx.all && fx.n >= 5 && fx.last === TW_R && /^Asked today/.test(mark), ok({ fx, mark }));
    const graded = await Q.evaluate((r) => {
      const q = S.pool[S.idx];
      const k = qKey(q), was = JSON.stringify(ST.q[k] || null);
      if (Array.isArray(q.opts)) pickMC(q.a); else statRecord(q, true);
      return { id: q.id, was, now: JSON.stringify(ST.q[k] || null), c: (ST.q[k] || {}).c };
    }, TW_R);
    const twinAfter = await Q.evaluate((i) => JSON.stringify(ST.q[qKey(window.__q(i))]), TW_RI);
    check('no grade changed by a bury: the held twin answered at the end is graded as any answer is, and its fellow\'s record is as it was',
      graded.id === TW_R && graded.c === 1 && graded.was !== graded.now && JSON.parse(rec0)[0] === null && twinAfter === twinRec, ok({ graded, rec0, twinRec, twinAfter }));
    await Q.evaluate(() => home());
    /* the store in the backup */
    const bk = await Q.evaluate(() => {
      const raw = exportPayload(), o = JSON.parse(raw), slot = (o.slots || {})['oot-codex-twins-v1'];
      localStorage.removeItem(v63Key('oot-codex-twins-v1'));
      const gone = localStorage.getItem(v63Key('oot-codex-twins-v1'));
      mergeStats(JSON.parse(raw));
      return { slot: !!(slot && slot['tw-airen']), gone, back: !!(JSON.parse(localStorage.getItem(v63Key('oot-codex-twins-v1')) || '{}')['tw-airen']) };
    });
    check('the bury\'s store carried in the backup: the export holds the day\'s facts under slots, and an import brings them back', bk.slot && bk.gone === null && bk.back, ok(bk));
    /* the next day */
    await Q.evaluate(TOMORROW);
    const next = await Q.evaluate((t) => {
      const s = v73Deal(), ids = [].concat(...s.parts.map((p) => p.items)).filter((i) => i.t === 'q').map((i) => i.q.id);
      v39StartDrill(['spain']);
      const drill = { last: S.pool[S.pool.length-1].id, marked: Object.keys(S.pool.v85m || {}).length };
      const tw = window.__q(t.i), others = QUESTIONS.filter((q) => q.id !== t.i && q.opts && !q.sa && !q.mt && !q.sel).slice(0, 3), had = QUESTIONS;
      QUESTIONS = [tw].concat(others);
      let quick = [];
      try { v32StartQuick(); quick = S.pool.map((q) => q.id); } finally { QUESTIONS = had; }
      return { session: ids.indexOf(t.g) >= 0 && ids.indexOf(t.cg) >= 0, drill, quick: quick.indexOf(t.i) >= 0 };
    }, { g: TW_G, i: TW_I, cg: TW_CG });
    await wait(Q, 300);
    await shot(Q, 'v85-next-day-quick', '');
    await Q.evaluate(() => home());
    check('the bury lifted the next day: with the clock a day on, the session deals the guest twin again, the quick quiz deals its fellow and the drill marks nothing',
      next.session && next.quick && next.drill.marked === 0, ok(next));
    b1 = await level(Q);
    await B.context.close();
    check('no sideways scroll at 390 on Compare, the region page, the sheet and the quizzes', wideMax.length >= 7 && wideMax.every((x) => x <= 390), ok(wideMax));
  } finally {
    await browser.close();
  }
  check('over the walk the stored level never moved, on a fresh device and one with study records',
    before0 && after0 && b0 && b1 && after0.stored === before0.stored && after0.lv === before0.lv && b1.stored === b0.stored && b1.lv === b0.lv, ok({ before0, after0, b0, b1 }));
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const L = 'js/codex85.js', DP = 'js/data-compare-pairs.js', DT = 'js/data-twins.js', G = '.scripts/check-codex85.js', BP = CP + '/build-compare-pairs.cjs';
const MUTATIONS = [
  ['the layer left out of index.html', 'index.html', '<script src="js/codex85.js?v=1"></script>\n', '', 'index.html loads js/data-compare-pairs.js', ['static']],
  ['the twins left out of index.html', 'index.html', '<script src="js/data-twins.js?v=1"></script>\n', '', 'index.html loads js/data-compare-pairs.js', ['static']],
  ['the layer not listed in sw.js', 'sw.js', "  './js/codex85.js',\n", '', 'sw.js lists the layer', ['static']],
  ['the pairs not listed in sw.js', 'sw.js', "  './js/data-compare-pairs.js',\n", '', 'sw.js lists the layer', ['static']],
  ['the CACHE not moved', 'sw.js', "const CACHE = 'codex-v154';", "const CACHE = 'codex-v151';", 'sw.js CACHE moved', ['static']],
  ['a dash in the words', L, "  pairsH: 'Pairs',", "  pairsH: 'Pairs " + String.fromCharCode(0x2014) + " thirty',", 'no dash', ['static']],
  ['a dash in the gate', G, 'No dash of any spelling in this file.', 'No dash ' + String.fromCharCode(0x2013) + ' of any spelling in this file.', 'no dash', ['static']],
  ['a dash in the build', BP, '/* build-compare-pairs: js/data-compare-pairs.js', '/* build-compare-pairs ' + String.fromCharCode(45, 45) + ' js/data-compare-pairs.js', 'no dash', ['static']],
  ['a dash in the pairs data', DP, 'Burgundy is continental, with spring frost', 'Burgundy is continental ' + String.fromCharCode(0x2013) + ' with spring frost', 'no dash', ['static']],
  ['a dash in the twins data', DT, 'Airén is Spain\'s most widely planted white grape.', 'Airén ' + String.fromCharCode(45) + ' Spain\'s most widely planted white grape.', 'no dash', ['static']],
  ['a let in the layer', L, 'var V85_ROWS = 40;', 'let V85_ROWS = 40;', 'codex85.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof v73Skip === 'function') {\n  var _v85Skip", "if (true) {\n  var _v85Skip", 'codex85.js edits no earlier layer', ['static']],
  ['codex56 edited', 'js/codex56.js', "function v56CmpHtml(arg) {\n  var P = v56CmpPair(arg);", "function v56CmpHtml(arg) {\n  var P = v56CmpPair(arg || '');", 'the published layers untouched', ['static']],
  ['the core edited', 'js/core.js', 'function startReview(){', 'function startReview(){ ', 'the published layers untouched', ['static']],
  ['a selling word in the words', L, "  pairH: 'What separates them',", "  pairH: 'What separates two great regions',", 'every word codex85 shows', ['static']],
  ['a wrapper added without the map', L, "if (typeof v73Skip === 'function') {\n  var _v85Skip", "if (typeof v29Close === 'function') {\n  var _v85Close = v29Close;\n  v29Close = function () { return _v85Close.apply(this, arguments); };\n}\nif (typeof v73Skip === 'function') {\n  var _v85Skip", 'the wrap map', ['static']],
  ['the edition left undocumented', 'CLAUDE.md', '## Compare pairs and twins (codex85', '## Pairs and twins (codex85', 'the edition is documented', ['static']],
  ['the pairs data edited by hand', DP, 'Burgundy is continental, with spring frost', 'Burgundy is continental, with late spring frost', 'both data files their builds', ['data']],
  ['the twins data edited by hand', DT, 'Airén is Spain\'s most widely planted white grape.', 'Airén is the white grape planted most in Spain.', 'both data files their builds', ['data']],
  ['a pair line with one source', DP, '"refs":["burgundy.terroir.climate","napa-sonoma.terroir.climate"]', '"sources":[{"title":"A climate note","publisher":"One Press","url":"https://one.example/climate"}]', 'every pair line on the records or two sources', ['data']],
  ['a pair line citing a record that does not exist', DP, '"refs":["burgundy.terroir.climate","napa-sonoma.terroir.climate"]', '"refs":["burgundy.terroir.weather","napa-sonoma.terroir.climate"]', 'every pair line on the records or two sources', ['data']],
  ['a pair side with no current wine', DP, '\n"piedmont":[', '\n"piedmont":[],"was":[', 'both sides of every pair on the list now', ['data']],
  ['a twin member id that does not exist', DT, '"members":["i-24387aep","r-ao3n1upg"]', '"members":["i-24387aep","r-ao3n1upq"]', 'every twin member a real question', ['data']],
  ['a twin member in two facts', DT, '"members":["c-jj8hsh1r","i-rw5381bx"]', '"members":["c-jj8hsh1r","i-24387aep"]', 'every twin member a real question', ['data']],
  ['the Pairs list not drawn', L, "      var add = v85PairsHtml(!p) + (p ? v85PairHtml(p) : '');", "      var add = (p ? v85PairHtml(p) : '');", 'the Pairs list beside the free chooser', ['page']],
  ['the pair drawn under the side by side', L, "      if (add && end >= 0) { end += '</button></div></div>'.length; html = html.slice(0, end) + add + html.slice(end); }", "      if (add && end >= 0) { html = html.replace('<div class=\"v28-btnrow v56-qacts\">', add + '<div class=\"v28-btnrow v56-qacts\">'); }", 'the Pairs list beside the free chooser', ['page']],
  ['the guest line not drawn', L, "  if (v85Str(g.ask) && v85Str(g.answer)) html +=", "  if (false) html +=", 'a curated pair draws its lines', ['page']],
  ['a past row counted', L, "  return v85List(L.rows).filter(function (r) { return r && v85Own(want, r.n); });", "  var past = []; v85List(L.data && L.data.past).forEach(function (p) { v85List(p.entries).forEach(function (e) { past.push({ n: e[0], name: e[3], place: e[1], vintage: e[4] }); }); });\n  return v85List(L.rows).concat(past).filter(function (r) { return r && v85Own(want, r.n); });", 'each side counts the list\'s current rows alone', ['page']],
  ['a pair door to the wrong pair', L, "    if (typeof v56Go === 'function') v56Go('v56compare', act === 'all' ? '' : (node.getAttribute('data-key') || ''), 'push');", "    if (typeof v56Go === 'function') v56Go('v56compare', 'burgundy~napa-sonoma', 'push');", 'the list\'s doors open their pair', ['page']],
  ['no Compare with on the region page', L, "    try { if (S.view === 'region') { var d = v85Doc();", "    try { if (false) { var d = v85Doc();", 'the region page\'s Compare with', ['page']],
  ['Find deaf to versus', L, "var V85_FIND = /(^| )(compare|compared|comparing|comparison|versus|vs)( |$)/;", "var V85_FIND = /(^| )(compare|compared|comparing|comparison)( |$)/;", 'Find answers compare and versus', ['page']],
  ['the quick quiz and Review dealing a twin', L, "  if (v85Own(V85_HOLD, mode)) return 'hold';\n  if (mode === 'drill' && typeof V32_QUICK !== 'undefined' && S.section === V32_QUICK) return 'hold';", "", 'the bury holds a twin back for the day', ['page']],
  ['the bury not written', L, "  v85Write(out);\n  return true;", "  return true;", 'the bury holds a twin back for the day', ['page']],
  ['the guest round dealing a twin', L, "    if (!V85.dealing) return out;", "    return out;", 'the bury holds a twin back for the day', ['page']],
  ['the session dealing a twin the same day', L, "    try { return v85Clean(out, function (it) { return it && it.t === 'q' ? it.q : null; }); } catch (e) { return out; }", "    return out;", 'the session holds a twin answered elsewhere', ['page']],
  ['the random CMS drill taken as a fixed set', L, "var one = !!id && String(id) !== 'all';", "var one = !!id;", 'the random CMS drill holds a twin back', ['page']],
  ['a fixed drill shortened by a bury', L, "  if (kind === 'hold' && keep.length) {", "  if (keep.length) {", 'a fixed drill kept whole', ['page']],
  ['a fixed drill with no mark', L, "  p.textContent = v85W('asked');", "  p.textContent = '';", 'a fixed drill kept whole', ['page']],
  ['a grade changed by a bury', L, "    var out = _v85StatRecord.apply(this, arguments);", "    var out = v85Buried(q) ? undefined : _v85StatRecord.apply(this, arguments);", 'no grade changed by a bury', ['page']],
  ['a bury not lifted the next day', L, "  return idx[id].some(function (f) { var r = st[f]; return !!(r && r.day === day &&", "  return idx[id].some(function (f) { var r = st[f]; return !!(r &&", 'the bury lifted the next day', ['page']],
  ['the bury store missing from the backup', L, "if (typeof V63_STORE !== 'undefined' && V63_STORE && V63_STORE.carried && typeof V63_STORE.carried === 'object') V63_STORE.carried[V85_SLOT] = 'the twin facts answered today';", '', 'the bury\'s store carried in the backup', ['page']],
  ['a wide pair', L, "'.wrap .v85-pair,.wrap .v85-pairs,.wrap .v85-with,.wrap .v85-find{overflow-wrap:anywhere;max-width:100%}',", "'.wrap .v85-pair,.wrap .v85-pairs,.wrap .v85-with,.wrap .v85-find{overflow-wrap:anywhere;min-width:640px}',", 'no sideways scroll at 390', ['page']],
  ['the stored level moved', L, "  head.appendChild(nav);", "  head.appendChild(nav);\n  try { localStorage.setItem('codexLevel', 'advanced'); } catch (e) { }", 'over the walk the stored level never moved', ['page']],
  ['a page error', L, "function v85WithHtml(slug) {", "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v85WithHtml(slug) {", 'no page error on the walk', ['page']]
];

D.mutate('check-codex85', run, MUTATIONS, root, 'CODEX85_MUTATION').catch((e) => { console.error(e); process.exit(1); });
