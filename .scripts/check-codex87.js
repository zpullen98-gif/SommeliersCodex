/* check-codex87: the gate of codex87, the Champagne houses and districts.

   node .scripts/check-codex87.js [Codex root]
   OOT_SHARED names the shared folder (default C:/Users/zpull/WorldTable/static/shared). PLAYWRIGHT_MODULE, or the
   playwright the machine resolves, drives a headless chromium with service workers blocked at 390 by 844, the tree
   served from disk (.scripts/lib/device.cjs). CODEX_SHOTS, when set, names a folder for the walk's screenshots. The
   published layers and the sheet's 23 as they stood are read from master at b3a8998 (git).

   One check per rule of the edition, each named, and one mutation or more per check caught by name: the layer wired
   after codex86 and the worker moved; its voice; the published layers untouched; every fact on a record or two
   sources; the sheet's 23 as master holds them, in order, with their ids; every village under its own district; no
   past row counted; Rare's rows joined; both built files their builds' own; on the page, the houses room, a house
   page's count and district door, each district page, the doors, the drill, no front with two answers dealt, no
   drill counted toward a bar; no sideways scroll; the stored level never moved and no page error. No dash of any
   spelling in this file. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), os = require('node:os'), cp = require('node:child_process'), vm = require('node:vm');
const D = require(path.join(__dirname, 'lib', 'device.cjs'));
const WRAPMAP = require(path.join(__dirname, 'wrap-map.cjs'));
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
const ok = (o) => JSON.stringify(o).slice(0, 700);
const RANK = /\b(best|finest|greatest|great|legendary|iconic|classic|outstanding|exceptional|superb|benchmark|cult|elegant|elegance|renowned|prestigious|world class|unrivalled|unmatched)\b/i;
const SIGNS = /[\u00b0%$\u00a3\u20ac]/;
let chromium = null;

const BASE = 'b3a8998';
const PUBLISHED = ['js/core.js', 'js/codex25.js', 'js/codex27.js', 'js/codex32.js', 'js/codex39.js', 'js/codex59.js', 'js/codex67.js', 'js/codex69.js', 'js/codex78.js', 'js/codex86.js'];
const CD = '.scripts/champagne-districts', CHS = '.scripts/champagne';
const MORE = ['charles-heidsieck', 'rare', 'benoit-lahaye'];
const git = (args) => { try { return cp.execFileSync('git', ['-C', root].concat(args), { encoding: 'utf8', maxBuffer: 1 << 28 }); } catch (e) { return null; } };
const atBase = (rel) => git(['show', BASE + ':' + rel]);
const load = (text, name) => { const c = { window: {} }; vm.createContext(c); vm.runInContext(String(text) + '\n;this.__v = ' + name + ';', c); return c.__v; };
const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const fold = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
const PACK = JSON.parse(fs.readFileSync(path.join(shared, 'packs', 'brennans-new-orleans.winelist.v1.json'), 'utf8'));
/* the pack's current rows a list key holds: its entries, never its past */
const NOW = {};
PACK.entries.forEach((e) => { if (e[7]) NOW[e[7]] = (NOW[e[7]] || 0) + 1; });
const PAST = {};
(PACK.past || []).forEach((p) => (p.entries || []).forEach((e) => { if (e[7]) PAST[e[7]] = (PAST[e[7]] || 0) + 1; }));

function spawn(args) {
  const r = cp.spawnSync(process.execPath, args, { encoding: 'utf8', env: Object.assign({}, process.env, { OOT_SHARED: shared }) });
  return { status: r.status, said: ((r.stdout || '') + (r.stderr || '')).trim().split('\n').slice(-2).join(' / ') };
}
/* both builds' checks run against the gate's copies */
function builtCheck(read) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'v87-'));
  try {
    fs.mkdirSync(path.join(dir, 'js', 'regions'), { recursive: true });
    fs.mkdirSync(path.join(dir, '.scripts', 'champagne'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'js', 'data-champagne.js'), read('js/data-champagne.js') || '');
    fs.writeFileSync(path.join(dir, 'js', 'data-champagne-districts.js'), read('js/data-champagne-districts.js') || '');
    fs.writeFileSync(path.join(dir, 'js', 'regions', 'france.json'), read('js/regions/france.json') || '');
    fs.writeFileSync(path.join(dir, '.scripts', 'champagne', 'plan.json'), read(CHS + '/plan.json') || '');
    const ch = spawn([path.join(root, CHS, 'build-champagne.cjs'), '--check', '--out', path.join(dir, 'js', 'data-champagne.js')]);
    const cd = spawn([path.join(root, CD, 'build-districts.cjs'), '--check', dir]);
    return { ch, cd };
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => own(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const want = (p) => !parts || parts.indexOf(p) >= 0;
  const src = read('js/codex87.js') || '';
  let DIST = { districts: [] }, HOUSES = { houses: [] }, J = { champ: {}, list: {} };
  try { DIST = load(read('js/data-champagne-districts.js'), 'CHAMPAGNE_DISTRICTS') || DIST; } catch (e) { DIST = { districts: [] }; }
  try { HOUSES = load(read('js/data-champagne.js'), 'CHAMPAGNE_HOUSES') || HOUSES; } catch (e) { HOUSES = { houses: [] }; }
  try { J = load(read('js/data-join.js'), 'CODEX_JOIN') || J; } catch (e) { J = { champ: {}, list: {} }; }
  /* a house's current rows, as the gate counts them from the pack through the join */
  const houseNow = (key) => { const jk = J.champ[key]; if (!jk) return null; return Object.keys(J.list).filter((k) => J.list[k][0] === jk).reduce((n, k) => n + (NOW[k] || 0), 0); };

  if (want('static')) {
    const index = read('index.html'), sw = read('sw.js'), doc = read('CLAUDE.md') || '';
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    const once = (s, t) => s.split(t).length === 2;
    check('index.html loads js/data-champagne-districts.js and js/codex87.js straight after codex86.js and before boot.js, once each with ?v=1',
      once(index, 'js/data-champagne-districts.js?v=1"') && once(index, 'js/codex87.js?v=1"') && at('data-champagne-districts.js') === at('codex86.js') + 1 && at('codex87.js') === at('codex86.js') + 2 && at('boot.js') > at('codex87.js'), ok(scripts.slice(-5)));
    const asset = (f) => sw.indexOf("'./js/" + f + "'");
    check('sw.js lists the layer and its data after ./js/codex86.js and before ./js/boot.js, once each',
      ['data-champagne-districts.js', 'codex87.js'].every((f) => once(sw, "'./js/" + f + "'") && asset(f) > asset('codex86.js') && asset('boot.js') > asset(f)));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    check('sw.js CACHE moved with the layer: codex-v154 or later', cache >= 154, 'codex-v' + cache);
    const mine = ['js/codex87.js', 'js/data-champagne-districts.js', 'js/data-champagne.js', '.scripts/check-codex87.js', CD + '/build-districts.cjs', CD + '/districts.json', CHS + '/build-champagne.cjs', CHS + '/plan.json'].concat(MORE.map((k) => CHS + '/fragments/' + k + '.json'));
    const dashes = mine.map((f) => [f, D.voiceProblems(String(read(f) || '').replace(/(\w)-{2}(?=[);,\s])/g, '$1'))]).filter((x) => x[1].length);
    check('no dash: codex87.js, its gate, the builds and the data carry none of any spelling', dashes.length === 0 && mine.every((f) => read(f) !== null), ok(dashes));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''").replace(/\/(?:[^/\\\n]|\\.)+\/[gimsuy]*/g, '//');
    check('codex87.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var (_v87\w+) = (\w+);\s*$/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      if (!new RegExp("^\\s*if \\(typeof " + m[2] + " === 'function'\\) \\{\\s*$").test(lines[i + (-1)] || '')) unguarded.push(m[1]);
    });
    const viewGuard = /if \(typeof V59_VIEWS !== 'undefined' && V59_VIEWS && V59_VIEWS\.champagne && typeof V59_VIEWS\.champagne\.draw === 'function'\) \{\n\s*var champ = V59_VIEWS\.champagne\.draw;/.test(src);
    check('codex87.js edits no earlier layer: every wrapper (' + wraps.length + ') typeof guarded, the guard just above, and the room\'s draw wrapped under its own guard', wraps.length >= 11 && unguarded.length === 0 && viewGuard, ok({ wraps, unguarded, viewGuard }));
    const changed = PUBLISHED.filter((f) => { const was = atBase(f); return was === null || was !== read(f); });
    check('the published layers untouched: the core and the layers codex87 wraps or reads as master holds them', changed.length === 0, ok(changed));
    const w = (function () { const m = /var V87_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wp = w.split('\n').map(D.voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex87 shows is V87_WORDS\'s, with no ranking word, no sign and never the retired word for study',
      w.length > 0 && wp.length === 0 && !RANK.test(w) && !SIGNS.test(w) && !/practi[cs]e/i.test(w), wp.join('; ') + ' ' + ((w.match(RANK) || w.match(SIGNS) || w.match(/practi[cs]e/i) || [])[0] || ''));
    const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
    check('the edition is documented: CLAUDE.md has the codex87 section and its gate', /## The Champagne houses and districts \(codex87/.test(doc) && /check-codex87/.test(doc));
  }

  if (want('data')) {
    /* every fact on a record or two sources by different publishers */
    const weak = [];
    MORE.forEach((k) => {
      const r = HOUSES.houses.find((h) => h.key === k);
      if (!r) { weak.push(k + ' not built'); return; }
      const hosts = new Set((r.sources || []).filter((s) => s && s.title && /^https:\/\//.test(s.url || '')).map((s) => host(s.url)));
      if (hosts.size < 2) weak.push(k + ' ' + hosts.size + ' publisher');
      let frag = null;
      try { frag = JSON.parse(read(CHS + '/fragments/' + k + '.json')); } catch (e) { frag = null; }
      if (!frag || !frag.checked || frag.checked.by !== 'refuter') weak.push(k + ' not refuted');
    });
    let dj = { districts: [] };
    try { dj = JSON.parse(read(CD + '/districts.json')); } catch (e) { weak.push('districts.json unread'); }
    (dj.districts || []).forEach((d) => ['soils', 'slope', 'grape', 'style'].forEach((f) => {
      const refs = (d[f] && d[f].refs) || [];
      const rec = refs.some((x) => x === 'record:champagne' || (typeof x === 'string' && /^record:house:/.test(x)));
      const pubs = new Set(refs.filter((x) => x && x.url && x.publisher).map((x) => x.publisher));
      if (!rec && pubs.size < 2) weak.push(d.key + '.' + f);
    }));
    check('every fact on a record or two sources: each new house refuted with sources by two publishers or more, each district fact on the region record or two publishers', weak.length === 0, ok(weak));
    /* the sheet's 23 as master holds them */
    let was = [];
    try { was = load(atBase('js/data-champagne.js'), 'CHAMPAGNE_HOUSES').houses; } catch (e) { was = []; }
    const now23 = HOUSES.houses.slice(0, 23), tail = HOUSES.houses.slice(23).map((h) => h.key);
    const moved = now23.map((h, i) => (was[i] && JSON.stringify(was[i]) === JSON.stringify(h)) ? '' : (h.key + ' ' + h.id)).filter(Boolean);
    check('the sheet\'s 23 as master holds them: the same records in the sheet\'s order with their ids, then the three new houses, each with no sheet entry',
      was.length === 23 && moved.length === 0 && JSON.stringify(tail) === JSON.stringify(MORE) && HOUSES.houses.slice(23).every((h) => !h.sheet), ok({ moved, tail }));
    /* every village under its own district */
    const region = (JSON.parse(read('js/regions/france.json') || '{"records":{}}').records || {}).champagne || { places: [] };
    const placeOf = {};
    (region.places || []).forEach((p) => (p.places || []).forEach((v) => v.name.split(/, | and /).forEach((n) => { placeOf[n] = p.name; })));
    const wrong = [], seen = {};
    DIST.districts.forEach((d) => (d.villages || []).forEach((v) => {
      if (placeOf[v.name] !== d.name) wrong.push(v.name + ' under ' + d.name + ', the record ' + placeOf[v.name]);
      if (seen[v.name]) wrong.push(v.name + ' twice'); seen[v.name] = 1;
    }));
    const houseWrong = [];
    DIST.districts.forEach((d) => (d.houses || []).forEach((h) => { const r = HOUSES.houses.find((x) => x.key === h.key); if (!r || placeOf[h.village] !== d.name || r.place.indexOf(h.village) < 0) houseWrong.push(h.key + ' ' + h.village); }));
    check('every village under its own district: the four districts\' villages each the region record\'s for that district and once, each house at a village of its district its record names',
      DIST.districts.length === 4 && Object.keys(seen).length === 34 /* 34: Tauxieres left out, its district unsettled between sources */ && wrong.length === 0 && houseWrong.length === 0 && DIST.districts.reduce((n, d) => n + d.houses.length, 0) === 26, ok({ wrong, houseWrong, n: Object.keys(seen).length }));
    /* no past row counted in the districts file */
    const badRows = [];
    DIST.districts.forEach((d) => {
      const ps = d.rows.reduce((a, g) => a.concat(g.producers), []).concat(d.elsewhere);
      ps.forEach((p) => { if (p.rows !== NOW[p.key]) badRows.push(d.key + ' ' + p.key + ' ' + p.rows + '/' + NOW[p.key] + (PAST[p.key] ? ' past ' + PAST[p.key] : '')); });
      if (d.total !== ps.reduce((n, p) => n + p.rows, 0)) badRows.push(d.key + ' total');
    });
    const champNow = PACK.entries.filter((e) => e[1] === 'Champagne' || /^Champagne /.test(e[1])).length;
    check('no past row counted in the districts file: every producer\'s rows the pack\'s current entries for its key, each district\'s total their sum',
      badRows.length === 0 && DIST.districts.length === 4 && champNow > 0, ok(badRows));
    /* Rare's rows joined */
    const rare = DIST.districts.find((d) => d.key === 'montagne-de-reims') || { rows: [] };
    const reims = (rare.rows.find((g) => g.village === 'Reims') || { producers: [] }).producers.find((p) => p.key === 'rare-champagne');
    check('Rare\'s rows joined: the house key rare joined to the list key rare-champagne, its current rows counted under Reims',
      J.champ.rare === 'rare-champagne' && houseNow('rare') === NOW['rare-champagne'] && !!reims && reims.rows === NOW['rare-champagne'], ok({ join: J.champ.rare, now: houseNow('rare'), reims }));
    const bc = builtCheck(read);
    check('both built files their builds\' own: build-champagne.cjs finds js/data-champagne.js the build of the fragments and build-districts.cjs finds js/data-champagne-districts.js fresh',
      bc.ch.status === 0 && bc.cd.status === 0 && /fresh: 4 districts/.test(bc.cd.said), ok(bc));
  }

  if (parts && parts.every((p) => p === 'static' || p === 'data')) return results;
  if (!chromium) chromium = D.loadPlaywright().chromium;
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const wait = (page, ms) => page.waitForTimeout(ms);
  const go = async (page, route) => { await page.evaluate((r) => v32Go(r, 'push'), route); await wait(page, 500); };
  const shot = async (page, name, sel, lift) => {
    if (!shots) return;
    fs.mkdirSync(shots, { recursive: true });
    await page.evaluate((s) => { const e = s[0] ? document.querySelector(s[0]) : null; if (e) { e.scrollIntoView({ block: 'start' }); window.scrollBy(0, -s[1]); } else window.scrollTo(0, 0); }, [sel || '', lift || 60]);
    await wait(page, 200);
    await page.screenshot({ path: path.join(shots, name + '.png'), fullPage: false });
  };
  const level = (page) => page.evaluate(() => ({ lv: activeLevel, stored: localStorage.getItem('codexLevel') }));
  const tally = (page) => page.evaluate(() => JSON.stringify({ bars: v70Bars(), sit: ST.sit, lv: Object.keys(LEVELS).map((l) => lvlAgg(l)), srs: Object.keys(ST.srs || {}).filter((k) => /chd-/.test(k)), owned: Object.keys(ST.q).filter((k) => /chd-/.test(k) && Object.keys(LEVELS).some((l) => keyOwned(k, l))) }));
  const wideMax = [];
  const wide = async (page) => { const w = await page.evaluate(() => document.documentElement.scrollWidth); wideMax.push(w); return w; };
  const readyPage = (page, sel) => page.waitForFunction((s) => !!document.querySelector(s), sel, { timeout: 30000 }).catch(() => 0);
  const plan = JSON.parse(read(CHS + '/plan.json') || '{"houses":[]}');
  let before0 = null, after0 = null;
  try {
    const A = await D.device(browser, { root, shared, over, errors });
    const P = A.page;
    before0 = await level(P);

    /* the houses room */
    await go(P, { view: 'champagne', arg: '' });
    await readyPage(P, '#v87-room');
    const room = await P.evaluate(() => ({
      sheet: [...document.querySelectorAll('.v59-houses:not(.v87-morehouses) [data-v59-row]')].map((li) => li.getAttribute('data-v59-row')),
      more: [...document.querySelectorAll('#v87-more [data-v59-row]')].map((li) => li.getAttribute('data-v59-row')),
      moreH: (document.querySelector('#v87-more-h') || {}).textContent || '',
      doors: [...document.querySelectorAll('#v87-room [data-v87="open"]')].map((b) => b.getAttribute('data-id'))
    }));
    await shot(P, 'v87-room-more', '#v87-more', 80);
    await wide(P);
    await shot(P, 'v87-room-districts', '#v87-room', 80);
    check('the houses room: the sheet\'s 23 in the sheet\'s order, then the three under "On our list, not on the class sheet", then a door to each district',
      JSON.stringify(room.sheet) === JSON.stringify(plan.houses.map((h) => h.key)) && JSON.stringify(room.more) === JSON.stringify(MORE) && room.moreH === 'On our list, not on the class sheet'
      && JSON.stringify(room.doors) === JSON.stringify(DIST.districts.map((d) => d.id)), ok(room));

    /* every house page: its count and its district door */
    const pages = await P.evaluate(() => v59Houses().map((r) => { const h = String(V59_VIEWS.champagne.draw(r.key)); const n = /data-v87-rows="(\d+)"/.exec(h); const d = /data-v87="open" data-id="([^"]*)" id="v87-housedoor"/.exec(h); return { key: r.key, n: n ? Number(n[1]) : null, door: d ? d[1] : '', facts: h.indexOf('v87-onlist') > h.indexOf('<dl class="v59-facts">') && h.indexOf('v87-onlist') < h.indexOf('</dl>', h.indexOf('<dl class="v59-facts">')) }; }));
    const districtOf = (k) => (DIST.districts.find((d) => d.houses.some((h) => h.key === k)) || {}).id || '';
    const countBad = pages.filter((p) => p.n !== houseNow(p.key) || !p.facts).map((p) => p.key + ' ' + p.n + '/' + houseNow(p.key));
    for (const k of MORE) {
      await go(P, { view: 'champagne', arg: k });
      await readyPage(P, '.v87-onlist');
      await shot(P, 'v87-house-' + k, '', 0);
      await wide(P);
      await shot(P, 'v87-house-' + k + '-door', '#v87-housedoor', 300);
    }
    check('no past row counted on a house page: each of the 26 says "n on our list" in its facts, the pack\'s current rows of the keys the join ties to it',
      pages.length === 26 && countBad.length === 0, ok(countBad));
    const rarePage = pages.find((p) => p.key === 'rare') || {};
    check('Rare\'s rows on its page: the page of rare says the current rows of rare-champagne', rarePage.n === NOW['rare-champagne'] && NOW['rare-champagne'] > 0, ok(rarePage));

    /* each district page */
    const distBad = [];
    for (const d of DIST.districts) {
      await go(P, { view: 'champdistrict', arg: d.id });
      await P.waitForFunction(() => document.querySelectorAll('[data-v87row]').length > 0, null, { timeout: 30000 }).catch(() => 0);
      await wait(P, 300);
      const g = await P.evaluate(() => ({
        id: (document.querySelector('#v87-page') || { getAttribute: () => '' }).getAttribute('data-v87-district'),
        villages: [...document.querySelectorAll('[data-v87-village]')].map((li) => [li.getAttribute('data-v87-village'), !!li.querySelector('.v87-gc')]),
        soils: (document.querySelector('#v87-soils p') || {}).textContent || '', slope: (document.querySelector('#v87-slope p') || {}).textContent || '',
        grape: (document.querySelector('#v87-grape .v87-grapename') || {}).textContent || '', style: (document.querySelector('#v87-style p') || {}).textContent || '',
        houses: [...document.querySelectorAll('[data-v87-house]')].map((b) => [b.getAttribute('data-v87-house'), b.getAttribute('data-go'), b.getAttribute('data-arg')]),
        groups: [...document.querySelectorAll('[data-v87-listvillage]')].map((v) => [v.getAttribute('data-v87-listvillage'), [...v.querySelectorAll('.v87-prod')].map((p) => [p.getAttribute('data-v87-pk'), Number(p.getAttribute('data-v87-n')), p.querySelectorAll('[data-v87row]').length])]),
        cards: [...document.querySelectorAll('[data-v87row][data-v39="wine"]')].map((b) => b.getAttribute('data-id')),
        past: [...document.querySelectorAll('[data-v87row][data-v39="wine"]')].filter((b) => { const h = v28House(); const w = v28Wines(h).find((x) => x.id === b.getAttribute('data-id')); return !w || v60IsPast(w); }).length,
        drill: !!document.querySelector('#v87-drill')
      }));
      const wantGroups = d.rows.map((x) => [x.village, x.producers.map((p) => [p.key, p.rows, NOW[p.key]])]).concat(d.elsewhere.length ? [['', d.elsewhere.map((p) => [p.key, p.rows, NOW[p.key]])]] : []);
      if (g.id !== d.id) distBad.push(d.key + ' not drawn');
      if (JSON.stringify(g.villages) !== JSON.stringify(d.villages.map((v) => [v.name, !!v.grandCru]))) distBad.push(d.key + ' villages');
      if (g.soils !== d.soils || g.slope !== d.slope || g.grape !== d.grape.name || g.style !== d.style) distBad.push(d.key + ' facts');
      if (JSON.stringify(g.houses) !== JSON.stringify(d.houses.map((h) => [h.key, 'champagne', h.key]))) distBad.push(d.key + ' houses');
      if (JSON.stringify(g.groups) !== JSON.stringify(wantGroups)) distBad.push(d.key + ' rows ' + ok(g.groups).slice(0, 160));
      if (g.past || !g.drill) distBad.push(d.key + ' past cards ' + g.past);
      if (d.key === 'montagne-de-reims') { await shot(P, 'v87-district-' + d.key, '', 0); await shot(P, 'v87-district-' + d.key + '-list', '#v87-list', 80); }
      else await shot(P, 'v87-district-' + d.key, '', 0);
      await wide(P);
    }
    /* a past wine planted on the floor and given as a current row's card is never drawn as a door */
    const planted = await P.evaluate(() => {
      const h = v28House(), row = V29_LIST.rows.find((r) => r.pk === 'krug');
      const w = { id: 'w-v87past', name: 'Planted past wine', section: (typeof V60_PREFIX === 'string' ? V60_PREFIX : 'Past ') + ' Champagne', list: 'bottle' };
      if (!h || !row) return { ok: false };
      const was = row.card;
      /* codex60 keeps a past wine off the floor's list; the plant puts one back, so the layer's own guard is what holds */
      const floor = v28Wines;
      v28Wines = function () { return floor.apply(this, arguments).concat([w]); };
      row.card = w.id;
      const past = v60IsPast(w);
      const html = String(v87PageHtml('chd-montagne-de-reims'));
      const drawn = html.indexOf('data-v39="wine" data-id="w-v87past"') >= 0 || html.indexOf('data-v87row') < 0;
      v28Wines = floor; row.card = was;
      return { ok: true, past, drawn };
    });
    if (!planted.ok || !planted.past || planted.drawn) distBad.push('a past wine drawn ' + ok(planted));
    check('each district page: its villages with their Grand Cru marks, soils, the lie of the land, its grape, style, its houses as doors, and On our list by village, each producer\'s current rows drawn as the build counted them, a card door only to a current wine',
      distBad.length === 0, ok(distBad));

    /* the doors */
    await go(P, { view: 'region', arg: 'champagne' });
    await readyPage(P, '#v87-region');
    await wait(P, 300);
    const region = await P.evaluate(() => { const r = document.querySelector('#v87-region'); return r ? { after: (r.previousElementSibling || {}).id || '', ids: [...r.querySelectorAll('[data-v87="open"]')].map((b) => b.getAttribute('data-id')) } : null; });
    await shot(P, 'v87-region-door', '#v87-region', 120);
    await wide(P);
    await P.evaluate(() => { const b = document.querySelector('#v87-region [data-v87="open"]'); if (b) b.click(); });
    await wait(P, 500);
    const fromRegion = await P.evaluate(() => ({ view: S.view, id: (document.querySelector('#v87-page') || { getAttribute: () => '' }).getAttribute('data-v87-district'), parent: v32ParentRoute() }));
    await go(P, { view: 'champagne', arg: '' });
    await P.evaluate(() => { const b = document.querySelectorAll('#v87-room [data-v87="open"]')[2]; if (b) b.click(); });
    await wait(P, 500);
    const fromRoom = await P.evaluate(() => (document.querySelector('#v87-page') || { getAttribute: () => '' }).getAttribute('data-v87-district'));
    await go(P, { view: 'champagne', arg: 'benoit-lahaye' });
    await P.evaluate(() => { const b = document.querySelector('#v87-housedoor'); if (b) b.click(); });
    await wait(P, 500);
    const fromHouse = await P.evaluate(() => (document.querySelector('#v87-page') || { getAttribute: () => '' }).getAttribute('data-v87-district'));
    const find = await P.evaluate(() => { const ids = (q) => [...String(v32SearchResults(q) || '').matchAll(/data-v87="open" data-id="([^"]*)"/g)].map((m) => m[1]); return { blancs: ids('Côte des Blancs'), montagne: ids('montagne de reims'), marne: ids('Vallee de la Marne'), bar: ids('cote des bar'), district: ids('district'), plain: ids('burgundy') }; });
    const houseDoors = pages.filter((p) => p.door !== districtOf(p.key)).map((p) => p.key);
    check('the district doors: the Champagne region page after codex69\'s chapter, the houses room, each house page to its own district, and Find (each district\'s name, "district")',
      !!region && region.after === 'v69-chapter' && JSON.stringify(region.ids) === JSON.stringify(DIST.districts.map((d) => d.id)) && fromRegion.view === 'champdistrict' && fromRegion.id === 'chd-montagne-de-reims' && fromRegion.parent && fromRegion.parent.view === 'region' && fromRegion.parent.arg === 'champagne'
      && fromRoom === 'chd-cote-des-blancs' && fromHouse === 'chd-montagne-de-reims' && houseDoors.length === 0
      && find.blancs[0] === 'chd-cote-des-blancs' && find.montagne[0] === 'chd-montagne-de-reims' && find.marne[0] === 'chd-vallee-de-la-marne' && find.bar[0] === 'chd-cote-des-bar' && find.district.length === 4 && find.plain.length === 0,
      ok({ region, fromRegion, fromRoom, fromHouse, houseDoors, find }));

    /* the drill */
    const t0 = await tally(P);
    await go(P, { view: 'champdistrict', arg: 'chd-montagne-de-reims' });
    await P.evaluate(() => { const b = document.querySelector('#v87-drillall'); if (b) b.click(); });
    await wait(P, 500);
    const front = await P.evaluate(() => { const run = S._v32run, c = run && run.cards[run.deck[0]]; return { view: S.view, total: run && run.total, id: c && c.id, way: c && c.way, f: c && c.front, a: c && c.answer, text: (document.querySelector('#v32-face') || {}).textContent || '' }; });
    await shot(P, 'v87-drill-front', '', 0);
    await wide(P);
    await P.evaluate(() => { const b = document.querySelector('[data-v32="flip"]'); if (b) b.click(); });
    await wait(P, 250);
    const back = await P.evaluate(() => (document.querySelector('#v32-ans') || {}).textContent || '');
    await shot(P, 'v87-drill-back', '', 0);
    await P.evaluate(() => { const b = document.querySelector('[data-v32="got"]'); if (b) b.click(); });
    await wait(P, 250);
    const rec1 = await P.evaluate((id) => { const k = Object.keys(ST.q).find((x) => x.slice(x.lastIndexOf('|') + 1) === id); return k ? { k, c: ST.q[k].c } : null; }, front.id);
    const parent = await P.evaluate(() => v32ParentRoute());
    const cardOf = (id) => { for (const d of DIST.districts) { if (id === d.id + '-grape') return { f: d.name, a: d.grape.name }; const v = d.villages.find((x) => id === d.id + '-v-' + fold(x.name).replace(/ /g, '-')); if (v) return { f: v.name, a: d.name }; } return null; };
    const want1 = cardOf(front.id) || {};
    check('the drill: a round of ten, a village to its district or a district to its grape, the back the answer, each answer recorded under its chd id, Back to the district',
      front.view === 'housedeck' && front.total === 10 && front.f === want1.f && front.a === want1.a && front.text.indexOf(want1.f) >= 0 && front.text.indexOf(want1.a) < 0 && back === want1.a && !!rec1 && rec1.c === 1 && parent && parent.view === 'champdistrict', ok({ front, back, rec1, parent }));
    await P.evaluate(() => { for (let i = 0; i < 12 && S._v32run && S._v32run.deck.length; i++) { S._v32run.flip = true; v32Grade(false); } render(); });
    await wait(P, 250);
    await wide(P);
    const t1 = await tally(P);
    const house = await P.evaluate(() => { const ks = Object.keys(ST.q).filter((k) => /chd-/.test(k)); return { n: ks.length, all: ks.every((k) => v27IsHouseKey(k)), q: v27IsHouseQ({ id: 'chd-x' }) }; });
    check('a drill counts toward no Court bar, no level and no sitting card: the bars, the levels\' tallies and the sitting record unchanged by a round, every chd key a house key, none owned or in review',
      t0 === t1 && house.n === 10 && house.all && house.q && JSON.parse(t1).srs.length === 0 && JSON.parse(t1).owned.length === 0, ok({ t0: t0.slice(0, 200), t1: t1.slice(0, 200), house }));
    /* one front, one answer */
    const fronts = await P.evaluate(() => {
      const ship = v87Cards('chd:all').map((c) => c.id);
      const D0 = CHAMPAGNE_DISTRICTS.districts;
      D0[3].villages.push({ name: D0[0].villages[1].name, grandCru: false });
      V87.shared = null;
      const planted = v87Cards('chd:all').map((c) => c.id);
      D0[3].villages.pop(); V87.shared = null;
      const twin = D0[0].id + '-v-' + D0[0].villages[1].name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-');
      return { ship: ship.length, planted: planted.length, held: planted.indexOf(twin) >= 0, back: v87Cards('chd:all').length };
    });
    check('a front with two right answers never dealt: every shipped card is dealt, and a village planted under a second district holds both back',
      fronts.ship === 38 && fronts.planted === 37 && !fronts.held && fronts.back === 38 /* 38: Tauxieres left out */, ok(fronts));
    await go(P, { view: 'home', arg: '' });
    after0 = await level(P);
    await A.context.close();
    check('no sideways scroll at 390 on the room, the house pages, the district pages, the region door and the drill', wideMax.length >= 10 && wideMax.every((x) => x <= 390), ok(wideMax));
  } finally {
    await browser.close();
  }
  check('over the walk the stored level never moved', before0 && after0 && after0.stored === before0.stored && after0.lv === before0.lv, ok({ before0, after0 }));
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const L = 'js/codex87.js', DD = 'js/data-champagne-districts.js', DC = 'js/data-champagne.js', G = '.scripts/check-codex87.js', BD = CD + '/build-districts.cjs';
const fileOf = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const DCT = fileOf(DC), DDT = fileOf(DD);
const rareSrc = (/"sources":\[\{"title":"Rare: technical sheet[^\]]*\]/.exec(DCT) || [''])[0];
const rareOne = rareSrc ? rareSrc.slice(0, rareSrc.indexOf('},{') + 1) + ']' : '';
const firstId = (/"id":"(hc-[0-9a-z]{8})","key":"armand-de-brignac"/.exec(DCT) || ['', ''])[1];
const DCL = DCT.split('\n'), h1 = DCL.findIndex((l) => l.indexOf('"key":"armand-de-brignac"') >= 0), h2 = DCL.findIndex((l) => l.indexOf('"key":"ayala"') >= 0);
const swap = h1 >= 0 && h2 >= 0 ? DCL[h1] + '\n' + DCL[h2] : '\u0000';
const swapped = h1 >= 0 && h2 >= 0 ? DCL[h2].replace(/,?\s*$/, '') + ',\n' + DCL[h1].replace(/,?\s*$/, '') + (DCL[h2].trim().slice(-1) === ',' ? ',' : '') : '';
const billRows = (/"key": "billecart-salmon",\n\s*"name": "Billecart-Salmon",\n\s*"rows": \d+/.exec(DDT) || [''])[0];
const MUTATIONS = [
  ['the layer left out of index.html', 'index.html', '<script src="js/codex87.js?v=1"></script>\n', '', 'index.html loads js/data-champagne-districts.js', ['static']],
  ['the districts left out of index.html', 'index.html', '<script src="js/data-champagne-districts.js?v=1"></script>\n', '', 'index.html loads js/data-champagne-districts.js', ['static']],
  ['the layer not listed in sw.js', 'sw.js', "  './js/codex87.js',\n", '', 'sw.js lists the layer', ['static']],
  ['the districts not listed in sw.js', 'sw.js', "  './js/data-champagne-districts.js',\n", '', 'sw.js lists the layer', ['static']],
  ['the CACHE not moved', 'sw.js', "const CACHE = 'codex-v158';", "const CACHE = 'codex-v153';", 'sw.js CACHE moved', ['static']],
  ['a dash in the words', L, "  districtsH: 'The districts',", "  districtsH: 'The " + String.fromCharCode(0x2014) + " districts',", 'no dash', ['static']],
  ['a dash in the gate', G, 'No dash of any\n   spelling in this file.', 'No dash ' + String.fromCharCode(0x2013) + ' of any\n   spelling in this file.', 'no dash', ['static']],
  ['a dash in the build', BD, '/* build-districts: the four', '/* build-districts ' + String.fromCharCode(45, 45) + ' the four', 'no dash', ['static']],
  ['a dash in the districts data', DD, '"name": "Montagne de Reims"', '"name": "Montagne ' + String.fromCharCode(45) + ' de Reims"', 'no dash', ['static']],
  ['a dash in the houses data', DC, '"house":"Rare"', '"house":"Rare ' + String.fromCharCode(0x2014) + ' Champagne"', 'no dash', ['static']],
  ['a let in the layer', L, 'var V87_ROUND = 10;', 'let V87_ROUND = 10;', 'codex87.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof v32CardFace === 'function') {\n  var _v87CardFace", "if (true) {\n  var _v87CardFace", 'codex87.js edits no earlier layer', ['static']],
  ['codex59 edited', 'js/codex59.js', 'function v59Houses() {', 'function v59Houses() { ', 'the published layers untouched', ['static']],
  ['codex69 edited', 'js/codex69.js', 'var V69_WORDS = {', 'var V69_WORDS = { ', 'the published layers untouched', ['static']],
  ['a selling word in the words', L, "  districtsH: 'The districts',", "  districtsH: 'The renowned districts',", 'every word codex87 shows', ['static']],
  ['a wrapper added without the map', L, "if (typeof v32CardFace === 'function') {\n  var _v87CardFace", "if (typeof v29Close === 'function') {\n  var _v87Close = v29Close;\n  v29Close = function () { return _v87Close.apply(this, arguments); };\n}\nif (typeof v32CardFace === 'function') {\n  var _v87CardFace", 'the wrap map', ['static']],
  ['the edition left undocumented', 'CLAUDE.md', '## The Champagne houses and districts (codex87', '## The districts (codex87', 'the edition is documented', ['static']],
  ['a house fact with one source', DC, rareSrc, rareOne, 'every fact on a record or two sources', ['data']],
  ['a house unrefuted', CHS + '/fragments/benoit-lahaye.json', '"by": "refuter"', '"by": "author"', 'every fact on a record or two sources', ['data']],
  ['a district fact with one source', CD + '/districts.json', '"style": {\n    "text": "Pinot Noir here brings body, red fruit and structure to the glass.",\n    "refs": [\n     "record:champagne"\n    ]', '"style": {\n    "text": "Pinot Noir here brings body, red fruit and structure to the glass.",\n    "refs": [\n     {"title": "One page", "publisher": "One Press", "url": "https://one.example/a"}\n    ]', 'every fact on a record or two sources', ['data']],
  ['the sheet\'s 23 reordered', DC, swap, swapped, 'the sheet\'s 23 as master holds them', ['data']],
  ['a house of the sheet re-ided', DC, '"id":"' + firstId + '"', '"id":"hc-00000000"', 'the sheet\'s 23 as master holds them', ['data']],
  ['a village under the wrong district', DD, '"name": "Avize",', '"name": "Verzenay",', 'every village under its own district', ['data']],
  ['a past row counted in the districts file', DD, billRows, billRows.replace(/\d+$/, (n) => String(Number(n) + 1)), 'no past row counted in the districts file', ['data']],
  ['Rare\'s rows unjoined', 'js/data-join.js', '"rare":"rare-champagne",', '', 'Rare\'s rows joined', ['data']],
  ['the districts data edited by hand', DD, '"soils": "Chalk matters here as across much of Champagne', '"soils": "Chalk counts here as across much of Champagne', 'both built files their builds', ['data']],
  ['the houses data edited by hand', DC, '"house":"Rare"', '"house":"Rare Champagne"', 'both built files their builds', ['data']],
  ['the new houses folded into the sheet\'s list', L, "  if (more.length && more.length < list.length && out.indexOf('id=\"v87-more\"') < 0) {", "  if (false) {", 'the houses room', ['page']],
  ['no district door in the room', L, "  if (v87Districts().length && out.indexOf('id=\"v87-room\"') < 0) {", "  if (false) {", 'the houses room', ['page']],
  ['a past row counted on a house page', L, "    if (Array.isArray(x) && x[0] === jk) { any = true; n += Number(x[1]) || 0; }", "    if (Array.isArray(x) && x[0] === jk) { any = true; n += (Number(x[1]) || 0) + (Number(x[2]) || 0); }", 'no past row counted on a house page', ['page']],
  ['Rare unjoined on its page', L, "  var jk = J.champ[key], n = 0, any = false;", "  var jk = key, n = 0, any = false;", 'Rare\'s rows on its page', ['page']],
  ['a district page missing its villages', L, "  html += v87Sec('v87-villages',", "  if (false) html += v87Sec('v87-villages',", 'each district page', ['page']],
  ['a past wine drawn as a card', L, "  return past ? null : hit;", "  return hit;", 'each district page', ['page']],
  ['the rows not drawn by village', L, "  v87List(d.rows).forEach(function (g) {", "  [].forEach(function (g) {", 'each district page', ['page']],
  ['no door on the region page', L, "  if (S.view === 'region') { try { v87RegionDoor(root); } catch (e) { } }", '', 'the district doors', ['page']],
  ['no door on a house page', L, "  if (d && out.indexOf('id=\"v87-housedoor\"') < 0) {", "  if (false) {", 'the district doors', ['page']],
  ['Find deaf to district', L, 'var V87_FIND = /(^| )districts?( |$)/;', 'var V87_FIND = /(^| )nothing( |$)/;', 'the district doors', ['page']],
  ['the back showing the front', L, "'<h3 class=\"v28-bname\" tabindex=\"-1\" id=\"v32-ans\">' + v87Esc(card.answer) + '</h3>'", "'<h3 class=\"v28-bname\" tabindex=\"-1\" id=\"v32-ans\">' + v87Esc(card.front) + '</h3>'", 'the drill: a round of ten', ['page']],
  ['the drill not recorded', L, "    try { if (card && card.kind === 'chd') v87Record(card, !!got); } catch (e) { }", "    try { } catch (e) { }", 'the drill: a round of ten', ['page']],
  ['a drill counted toward a bar', L, "  v27IsHouseKey = function (k) { return v87IsHouseId(k) || _v87IsHouseKey.apply(this, arguments); };", "  v27IsHouseKey = function (k) { return _v87IsHouseKey.apply(this, arguments); };", 'a drill counts toward no Court bar', ['page']],
  ['a two answer front dealt', L, "    if (Object.keys(ans).length > 1) by[k].forEach(function (c) { ids[c.id] = 1; });", "", 'a front with two right answers never dealt', ['page']],
  ['a wide district page', L, "'.wrap .v87-page,.wrap .v87-face,.wrap .v87-find,.wrap .v87-regiondoor,.wrap .v87-room,.wrap .v87-more{overflow-wrap:anywhere;max-width:100%}',", "'.wrap .v87-page,.wrap .v87-face,.wrap .v87-find,.wrap .v87-regiondoor,.wrap .v87-room,.wrap .v87-more{overflow-wrap:anywhere;min-width:640px}',", 'no sideways scroll at 390', ['page']],
  ['the stored level moved', L, "function v87Start(deckId) {\n", "function v87Start(deckId) {\n  try { localStorage.setItem('codexLevel', localStorage.getItem('codexLevel') === 'master' ? 'intro' : 'master'); } catch (e) { }\n", 'over the walk the stored level never moved', ['page']],
  ['a page error', L, "function v87PageHtml(arg) {", "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v87PageHtml(arg) {", 'no page error on the walk', ['page']]
];

D.mutate('check-codex87', run, MUTATIONS, root, 'CODEX87_MUTATION').catch((e) => { console.error(e); process.exit(1); });
