/* check-codex83: the gate of codex83, the grape tiers.

   node .scripts/check-codex83.js [Codex root]
   OOT_SHARED names the shared folder (default C:/Users/zpull/WorldTable/static/shared). PLAYWRIGHT_MODULE, or the
   playwright the machine resolves, drives a headless chromium with service workers blocked at 390 by 844, the tree
   served from disk (.scripts/lib/device.cjs). CODEX_SHOTS, when set, names a folder for the walk's screenshots. The
   published layers, fragments and data are read from master as it stood at f3a85dc (git).

   One check per rule of the layer and of the data it draws, each named, and one mutation or more per check caught by
   name: the layer wired after codex82 and the worker moved; its voice; the published layers and fragments untouched;
   the data its build's own; every tier sourced twice; every rung in the law's order; the ladder's count read from
   codex81; every blind tell agreeing with the grid; no ready claim; the twelve and the common faults; on the page,
   the four sections after the structure card with a chip each, the ladder door, a grape with less drawing less, one
   front one answer, the drills, no drill counted toward a bar, Find, no wine drawn, no sideways scroll, the stored
   level never moved and no page error. No dash of any spelling in this file. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), os = require('node:os'), cp = require('node:child_process'), vm = require('node:vm');
const D = require(path.join(__dirname, 'lib', 'device.cjs'));
const WRAPMAP = require(path.join(__dirname, 'wrap-map.cjs'));
const BV = require(path.join(__dirname, 'vintages', 'build-vintages.cjs'));
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
const ok = (o) => JSON.stringify(o).slice(0, 700);
const RANK = new RegExp(BV.RANK.source.replace('cult)', 'cult|elegant|elegance|renowned)'), 'i');
const READY = /\bready\b|\bat (?:its|their) peak\b|\bdrink(?:ing)? (?:it )?now\b|\bdrinking well\b/i;
let chromium = null;

const BASE = 'f3a85dc';
const PUBLISHED = ['js/codex68.js', 'js/codex70.js', 'js/codex80.js', 'js/codex81.js', 'js/codex82.js', 'js/data-ladders.js', 'js/data-grid.js', 'js/data-grapes-table.js', '.scripts/grapes/plan.json', '.scripts/grapes/keys.v1.json'];
const TW = '.scripts/grape-tiers';
/* The rungs as the checked research holds them, low rung first in the law's own order. */
const ORDERS = {
  'pinot-noir': ['Regional', 'Village', 'Premier Cru', 'Grand Cru'],
  'cabernet-sauvignon': ['Cinqui\u00e8me Cru', 'Quatri\u00e8me Cru', 'Troisi\u00e8me Cru', 'Deuxi\u00e8me Cru', 'Premier Cru'],
  chardonnay: ['Regional', 'Village', 'Premier Cru', 'Grand Cru'],
  riesling: ['Kabinett', 'Sp\u00e4tlese', 'Auslese', 'Beerenauslese', 'Trockenbeerenauslese'],
  syrah: [],
  nebbiolo: ['Langhe Nebbiolo', 'Barbaresco or Barolo', 'Riserva'],
  merlot: ['Saint-\u00c9milion AOC', 'Grand Cru', 'Grand Cru Class\u00e9', 'Premier Grand Cru Class\u00e9', 'Premier Grand Cru Class\u00e9 A'],
  grenache: ['C\u00f4tes du Rh\u00f4ne', 'C\u00f4tes du Rh\u00f4ne Villages', 'Villages with a village name', 'A cru in its own name'],
  sangiovese: ['Chianti Classico Annata', 'Riserva', 'Gran Selezione'],
  'cabernet-franc': [],
  'sauvignon-blanc': [],
  gamay: ['Beaujolais', 'Beaujolais-Villages', 'Cru Beaujolais']
};
const TWENTY = ['albarino', 'chardonnay', 'chenin-blanc', 'gewurztraminer', 'pinot-grigio', 'riesling', 'sauvignon-blanc', 'torrontes', 'cabernet-franc', 'cabernet-sauvignon', 'gamay', 'grenache', 'malbec', 'merlot', 'nebbiolo', 'pinot-noir', 'sangiovese', 'syrah', 'tempranillo', 'zinfandel'];
const COMMON = /cork taint|\btca\b|failed closure/i;

const fold = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\u00df/g, 'ss').toLowerCase();
const git = (rel) => { try { return cp.execFileSync('git', ['-C', root, 'show', BASE + ':' + rel], { encoding: 'utf8', maxBuffer: 1 << 28 }); } catch (e) { return null; } };
const gitList = (dir) => { try { return cp.execFileSync('git', ['-C', root, 'ls-tree', '--name-only', BASE, dir + '/'], { encoding: 'utf8' }).split('\n').filter(Boolean); } catch (e) { return []; } };
const load = (text, name) => { const c = {}; vm.createContext(c); vm.runInContext(String(text) + '\n;this.__v = ' + name + ';', c); return c.__v; };

/* the grid's steps, and the steps each of the tell's words may mean */
const STEP = { 'Low': [1], 'Low to Medium -': [1, 2], 'Medium -': [2], 'Medium': [3], 'Medium +': [4], 'High': [5] };
const SAY = [
  [/\bmedium plus to high\b|\bmedium or a little more\b|\bmedium to high\b|\bfrom medium to high\b/, [3, 4, 5]],
  [/\blow to medium minus\b/, [1, 2]],
  [/\bmedium plus\b|\ba little more\b|\ba step above\b/, [4]],
  [/\bhigh(?:er)?\b|\bpiercing\b|\bsharp\b|\bfirm\b|\bgenerous\b|\bfull of\b/, [4, 5]],
  [/\bfresh\b/, [3, 4, 5]],
  [/\blow\b|\bmodest\b|\bsoft\b|\bbarely there\b|\blight\b|\bsilky\b/, [1, 2, 3]],
  [/\bmedium\b|\bmoderate\b|\bround\b/, [2, 3, 4]]
];
function tellProblems(slug, b, R) {
  const out = [], g = R[slug];
  if (!g) return [slug + ': no GRID_READS'];
  const hay = fold(JSON.stringify(g)).replace(/-/g, ' ');
  (b.grid || []).forEach((line) => {
    fold(line).replace(/-/g, ' ').replace(/[()]/g, ' ').replace(/\b(why|acidity|tannin|alcohol|bitterness|sweetness)\b/g, '|').split(/[,;:|]|\s+to\s+|\s+in\s+|\band\b/).map((s) => s.trim()).filter(Boolean)
      .forEach((t) => { if (hay.indexOf(t) < 0) out.push(slug + ': grid line "' + line + '" reads "' + t + '", not in GRID_READS'); });
  });
  if (!(b.grid || []).length) out.push(slug + ': no grid line');
  const tell = fold(b.tell);
  ['acidity', 'tannin', 'alcohol'].forEach((dim) => {
    const range = new Set();
    g.reads.forEach((r) => [].concat((r.structure || {})[dim] || []).forEach((x) => (STEP[x] || []).forEach((n) => range.add(n))));
    tell.split(/[.;]|,\s*|\band\b|\bwhile\b|\byet\b|\bover\b/).filter((c) => c.indexOf(dim) >= 0).forEach((c) => {
      const said = SAY.find((x) => x[0].test(c));
      if (said && range.size && !said[1].some((n) => range.has(n))) out.push(slug + ': "' + c.trim() + '" says ' + dim + ' outside the grid (' + [...range].join(',') + ')');
    });
  });
  return out;
}

/* The build, run on a scratch root holding the gate's copies of the files it reads. */
function build(read) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'v83-'));
  const put = (rel, text) => { fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true }); fs.writeFileSync(path.join(dir, rel), text); };
  const link = (rel) => { fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true }); fs.symlinkSync(path.join(root, rel), path.join(dir, rel)); };
  try {
    fs.readdirSync(path.join(root, 'js')).forEach((f) => { if (fs.statSync(path.join(root, 'js', f)).isFile()) { if (/^data-(grape-tiers|ladders)\.js$/.test(f)) put('js/' + f, read('js/' + f)); else link('js/' + f); } });
    ['regions', 'cms'].forEach((d) => link('.scripts/' + d));
    fs.readdirSync(path.join(root, '.scripts', 'grapes')).forEach((f) => { const rel = '.scripts/grapes/' + f; if (f === 'schema.cjs' || f === 'plan.json') put(rel, read(rel)); else link(rel); });
    [TW + '/build-grape-tiers.cjs', TW + '/twelve.json'].concat(fs.readdirSync(path.join(root, TW, 'research')).map((f) => TW + '/research/' + f)).forEach((rel) => put(rel, read(rel)));
    const r = cp.spawnSync(process.execPath, [path.join(dir, TW, 'build-grape-tiers.cjs'), '--check'], { encoding: 'utf8' });
    return { status: r.status, said: ((r.stdout || '') + (r.stderr || '')).trim().split('\n').slice(-3).join(' / ') };
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const want = (p) => !parts || parts.indexOf(p) >= 0;
  const src = read('js/codex83.js') || '';
  let GT = null;
  try { GT = load(read('js/data-grape-tiers.js'), 'GRAPE_TIERS'); } catch (e) { GT = { order: [], grapes: {}, blind: {}, common: null }; }
  const R = load(read('js/data-grid.js'), 'GRID_READS');
  const LA = load(read('js/data-ladders.js'), 'LADDERS');

  if (want('static')) {
    const index = read('index.html'), sw = read('sw.js'), doc = read('CLAUDE.md') || '';
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    check('index.html loads js/data-grape-tiers.js and js/codex83.js straight after codex82.js and before boot.js, once each with ?v=1',
      index.split('js/data-grape-tiers.js?v=1"').length === 2 && index.split('js/codex83.js?v=1"').length === 2 && at('data-grape-tiers.js') === at('codex82.js') + 1 && at('codex83.js') === at('data-grape-tiers.js') + 1 && at('boot.js') > at('codex83.js'), ok(scripts.slice(-5)));
    const asset = (f) => sw.indexOf("'./js/" + f + "'");
    check('sw.js lists ./js/data-grape-tiers.js and ./js/codex83.js after ./js/codex82.js and before ./js/boot.js, once each',
      sw.split("'./js/data-grape-tiers.js'").length === 2 && sw.split("'./js/codex83.js'").length === 2 && asset('data-grape-tiers.js') > asset('codex82.js') && asset('codex83.js') > asset('data-grape-tiers.js') && asset('boot.js') > asset('codex83.js'));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    check('sw.js CACHE moved with the layer: codex-v150 or later', cache >= 150, 'codex-v' + cache);
    const mine = ['js/codex83.js', 'js/data-grape-tiers.js', '.scripts/check-codex83.js', TW + '/build-grape-tiers.cjs', TW + '/count-list.cjs', TW + '/twelve.json']
      .concat(fs.readdirSync(path.join(root, TW, 'research')).map((f) => TW + '/research/' + f));
    const dashes = mine.map((f) => [f, D.voiceProblems(String(read(f) || '').replace(/(\w)-{2}(?=[);,\s])/g, '$1'))]).filter((x) => x[1].length);
    check('no dash: codex83.js, its gate, the build, the research and the data carry none of any spelling', dashes.length === 0, ok(dashes));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''").replace(/\/(?:[^/\\\n]|\\.)+\/[gimsuy]*/g, '//');
    check('codex83.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var (_v83\w+) = (\w+);\s*$/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      if (!new RegExp("^\\s*if \\(typeof " + m[2] + " === 'function'\\) \\{\\s*$").test(lines[i-1] || '')) unguarded.push(m[1]);
    });
    check('codex83.js edits no earlier layer: every wrapper (' + wraps.length + ') typeof guarded, the guard just above', wraps.length >= 7 && unguarded.length === 0, ok({ wraps, unguarded }));
    const frags = gitList('.scripts/grapes/fragments');
    const changed = PUBLISHED.concat(frags).filter((f) => { const was = git(f); return was === null || was !== read(f); });
    check('the published layers and fragments untouched: codex68, codex70, codex80 to codex82, the ladders, the grid, the grape table, plan.json, keys.v1.json and the ' + frags.length + ' fragments as master holds them',
      frags.length === 75 && changed.length === 0, ok(changed));
    const w = (function () { const m = /var V83_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wp = w.split('\n').map(D.voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex83 shows is V83_WORDS\'s, with no ranking word and no score',
      w.length > 0 && wp.length === 0 && !RANK.test(w) && !BV.SCORE.test(w), wp.join('; ') + ' ' + ((w.match(RANK) || w.match(BV.SCORE) || [])[0] || ''));
    check('gt- stays the grape table\'s: the drills mint gtr- ids and the layer names no gt- id or prefix (check-grapes-table\'s rule)',
      !/\bgt-[0-9a-z]{8}\b|["'`]gt-|\^gt-/.test(src) && /'gtr-t-'/.test(src) && /'gtr-b-'/.test(src), (src.match(/["'`]gt-|\^gt-/) || [''])[0]);
    const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
    check('the edition is documented: CLAUDE.md has the codex83 section and its gate', /## The grape tiers \(codex83/.test(doc) && /check-codex83/.test(doc));
    check('the ladder\'s count read from codex81: the door says v81Count of the ladder in codex81\'s own words, and the layer reads no row of the list',
      /return \(l && typeof v81Count === 'function'\) \? v81Count\(l\) : 0;/.test(src) && /v81W\('onList'/.test(src) && !/\.rows\b|v79Rows|V29_LIST|v28Rows/.test(code), 'a count of its own');
  }

  if (want('data')) {
    const b = build(read);
    check('the data its build\'s own: build-grape-tiers.cjs lints every research file and finds js/data-grape-tiers.js current', b.status === 0 && /current/.test(b.said), ok(b));
    const thin = [];
    const two = (list, where) => {
      const pubs = new Set((list || []).map((s) => fold(s && s.publisher))), hosts = new Set((list || []).map((s) => { try { return new URL(s.url).hostname.replace(/^www\./, ''); } catch (e) { return ''; } }));
      if (!Array.isArray(list) || list.length < 2 || pubs.size < 2 || hosts.size < 2 || hosts.has('')) thin.push(where);
    };
    GT.order.forEach((s) => {
      const g = GT.grapes[s] || {}, t = g.tiers || {};
      if (t.none !== undefined) two(t.sources, s + ' none');
      (t.rungs || []).forEach((r) => two(r.sources, s + ' ' + r.term));
      (g.arc || []).forEach((a) => two(a.sources, s + ' ' + a.stage));
      ['glass', 'service'].forEach((k) => ((g.wrong || {})[k] || []).forEach((x) => two(x.sources, s + ' ' + x.what)));
    });
    ((GT.common || {}).faults || []).forEach((x) => two(x.sources, 'common ' + x.what));
    check('every tier sourced twice: each rung, each reason for none, each stage and each slip names two sources from two publishers on two sites', thin.length === 0 && GT.order.length === 12, ok(thin.slice(0, 6)));
    const order = [];
    const lad = {}; LA.ladders.forEach((l) => { lad[l.id] = l; });
    const bare = (s) => fold(String(s).replace(/\s*\([^)]*\)/g, '')).trim();
    GT.order.forEach((s) => {
      const t = (GT.grapes[s] || {}).tiers || {}, terms = (t.rungs || []).map((r) => r.term);
      if (JSON.stringify(terms) !== JSON.stringify(ORDERS[s] || null)) order.push(s + ': ' + terms.join(', '));
      if (t.ladder) {
        const low = lad[t.ladder] ? lad[t.ladder].rungs.map((r) => bare(r.label)).reverse() : [];
        const hit = terms.map((x) => low.indexOf(bare(x))).filter((i) => i >= 0);
        if (hit.length < 2 || hit.some((v, i) => i && v <= hit[i-1])) order.push(s + ': not in the order of ' + t.ladder);
      }
      if (!t.none && terms.length < 2) order.push(s + ': no rungs and no reason');
    });
    check('every rung in the law\'s order: low rung first, a ladder\'s rungs in the order of LADDERS, the rest as the checked research holds them', order.length === 0, ok(order));
    const tells = [];
    TWENTY.forEach((s) => { const b0 = (GT.blind || {})[s]; if (!b0) tells.push(s + ': no tell'); else tells.push(...tellProblems(s, b0, R)); });
    Object.keys(GT.blind || {}).forEach((s) => { if (TWENTY.indexOf(s) < 0) tells.push(s + ': not of the twenty'); });
    Object.keys(GT.blind || {}).forEach((s) => { const n = fold(R[s] && R[s].name).split(/\s*\/\s*/); if (n.some((x) => x.length > 3 && fold(GT.blind[s].tell).indexOf(x) >= 0)) tells.push(s + ': the tell names its grape'); });
    check('every blind tell agrees with the grid: the twenty, each grid line read in that grape\'s GRID_READS, every acidity, tannin and alcohol claim inside its range, none naming its grape', tells.length === 0, ok(tells.slice(0, 5)));
    const ready = [];
    const walk = (v, where) => { if (typeof v === 'string') { if (READY.test(v)) ready.push(where + ': ' + v.match(READY)[0]); } else if (v && typeof v === 'object') Object.keys(v).forEach((k) => { if (k !== 'sources' && k !== 'url') walk(v[k], where + '.' + k); }); };
    walk(GT, 'data');
    const wv = (/var V83_WORDS = \{([\s\S]*?)\n\};/.exec(src) || [])[1] || '';
    if (READY.test(wv)) ready.push('V83_WORDS: ' + wv.match(READY)[0]);
    check('no ready claim: nothing in the data or the layer\'s words says a wine is ready, at its peak or to drink now', ready.length === 0, ok(ready.slice(0, 4)));
    const tw = JSON.parse(read(TW + '/twelve.json')).twelve;
    const per = [];
    GT.order.forEach((s) => ['glass', 'service'].forEach((k) => (((GT.grapes[s] || {}).wrong || {})[k] || []).forEach((x) => { if (COMMON.test(x.what + ' ' + x.why)) per.push(s + ': ' + x.what); })));
    check('the twelve and the common faults: the data\'s grapes are twelve.json\'s twelve in its order, all of the Court\'s twenty, and a fault common to all wine is named once, in common.json, never per grape',
      JSON.stringify(GT.order) === JSON.stringify(tw) && tw.every((s) => TWENTY.indexOf(s) >= 0) && per.length === 0 && ((GT.common || {}).faults || []).length >= 2, ok({ order: GT.order, per }));
  }

  if (parts && parts.every((p) => p === 'static' || p === 'data')) return results;
  if (!chromium) chromium = D.loadPlaywright().chromium;
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const wait = (page, ms) => page.waitForTimeout(ms);
  const go = async (page, route) => { await page.evaluate((r) => v32Go(r, 'push'), route); await wait(page, 350); };
  const shot = async (page, name, sel, lift) => {
    if (!shots) return;
    fs.mkdirSync(shots, { recursive: true });
    await page.evaluate((s) => { const e = s[0] ? document.querySelector(s[0]) : null; if (e) { e.scrollIntoView({ block: 'start' }); window.scrollBy(0, -s[1]); } else window.scrollTo(0, 0); }, [sel || '', lift || 60]);
    await wait(page, 200);
    await page.screenshot({ path: path.join(shots, name + '.png'), fullPage: false });
  };
  const level = (page) => page.evaluate(() => ({ lv: activeLevel, stored: localStorage.getItem('codexLevel') }));
  const tally = (page) => page.evaluate(() => JSON.stringify({ bars: v70Bars(), sit: ST.sit, lv: Object.keys(LEVELS).map((l) => lvlAgg(l)), srs: Object.keys(ST.srs).filter((k) => /gtr-/.test(k)), theory: v70TheoryIds().filter((id) => /gtr-/.test(id)).length, owned: Object.keys(ST.q).filter((k) => /gtr-/.test(k) && Object.keys(LEVELS).some((l) => keyOwned(k, l))) }));
  const wideMax = [];
  const wide = async (page) => { const w = await page.evaluate(() => document.documentElement.scrollWidth); wideMax.push(w); return w; };
  const grape = async (page, slug) => { await go(page, { view: 'grape', arg: slug }); await page.waitForFunction(() => document.querySelector('#v68-structure'), null, { timeout: 15000 }).catch(() => 0); await wait(page, 200); await wide(page); };
  const pageRead = (page) => page.evaluate(() => {
    const card = document.querySelector('#v68-structure');
    const secs = [...document.querySelectorAll('.v83-sec')];
    let n = card ? card.nextElementSibling : null; const after = [];
    while (n && n.classList && n.classList.contains('v83-sec')) { after.push(n.id); n = n.nextElementSibling; }
    return {
      secs: secs.map((s) => s.id), after, open: secs.filter((s) => s.open).map((s) => s.id),
      heads: secs.map((s) => { const h = s.querySelector('summary h3'); return h ? h.textContent : ''; }),
      chips: [...document.querySelectorAll('#v68-chips button')].map((b) => b.getAttribute('data-to')),
      rungs: [...document.querySelectorAll('#v83-tiers .v83-rung')].map((r) => r.getAttribute('data-term')),
      laws: document.querySelectorAll('#v83-tiers .v83-law').length,
      stages: [...document.querySelectorAll('#v83-arc .v83-stage')].map((r) => r.getAttribute('data-stage')),
      arcLine: (document.querySelector('#v83-arc .v83-sub') || {}).textContent || '',
      parts: [...document.querySelectorAll('#v83-wrong .v83-h4')].map((h) => h.getAttribute('data-part')),
      tell: (document.querySelector('#v83-blind .v83-tell') || {}).textContent || '',
      wines: document.querySelectorAll('.v83-sec .v81-row, .v83-sec [data-v32="wine"], .v83-sec .v81-rowlist').length,
      door: (function () { const b = document.querySelector('#v83-ladderdoor'); if (!b) return null; const on = b.querySelector('.v83-on'); return { id: b.getAttribute('data-id'), n: on ? Number(on.getAttribute('data-n')) : 0, text: on ? on.textContent : '', own: typeof v81Count === 'function' ? v81Count(v81Ladder(b.getAttribute('data-id'))) : -1, said: typeof v81W === 'function' ? v81W('onList', { n: on ? on.getAttribute('data-n') : 0 }) : '' }; })()
    };
  });
  let before0 = null, after0 = null, b0 = null, b1 = null;
  try {
    const A = await D.device(browser, { root, shared, over, errors });
    const P = A.page;
    before0 = await level(P);

    /* the grape page */
    await grape(P, 'pinot-noir');
    const pn = await pageRead(P);
    await shot(P, 'v83-pinot-noir', '#v83-tiers');
    await P.evaluate(() => { const c = document.querySelector('#v68-chips [data-to="v83-arc"]'); if (c) c.click(); });
    await wait(P, 250);
    const jumped = await P.evaluate(() => { const d = document.querySelector('#v83-arc'); return !!(d && d.open); });
    await shot(P, 'v83-pinot-noir-arc', '#v83-arc');
    await P.evaluate(() => { const d = document.querySelector('#v83-wrong'); if (d) d.open = true; });
    await shot(P, 'v83-pinot-noir-wrong', '#v83-wrong');
    const FOUR = ['v83-tiers', 'v83-arc', 'v83-wrong', 'v83-blind'];
    check('the grape page: Pinot Noir draws Tiers, The ageing arc, What can go wrong and The blind tell straight after the structure card, in that order, each folded beneath its heading, a chip each straight after Structure',
      JSON.stringify(pn.after) === JSON.stringify(FOUR) && pn.open.length === 0 && pn.heads.join('|') === 'Tiers|The ageing arc|What can go wrong|The blind tell' && JSON.stringify(pn.chips.slice(0, 5)) === JSON.stringify(['v68-structure'].concat(FOUR)) && jumped
      && JSON.stringify(pn.rungs) === JSON.stringify(ORDERS['pinot-noir']) && pn.laws === 2 && pn.stages.join() === 'young,developing,mature' && /the grape, not the bottle/i.test(pn.arcLine) && pn.parts.join() === 'glass,service' && pn.tell.length > 40, ok(pn));
    check('the ladder door: where the grape has a ladder, a door to #/v/ladder/<id> carrying that ladder\'s own "n on our list" from codex81, opened by codex81',
      pn.door && pn.door.id === 'burgundy' && pn.door.n > 0 && pn.door.n === pn.door.own && pn.door.text === pn.door.said && await (async () => {
        await P.evaluate(() => document.querySelector('#v83-ladderdoor').click()); await wait(P, 400);
        const r = await P.evaluate(() => ({ v: S.view, id: (document.querySelector('#v81-ladder') || { getAttribute: () => '' }).getAttribute('data-ladder') }));
        return r.v === 'ladder' && r.id === 'burgundy';
      })(), ok(pn.door));

    /* the others of the walk */
    await grape(P, 'riesling');
    const ri = await pageRead(P);
    await shot(P, 'v83-riesling', '#v83-tiers');
    await grape(P, 'gamay');
    const ga = await pageRead(P);
    await P.evaluate(() => { const d = document.querySelector('#v83-blind'); if (d) d.open = true; });
    await shot(P, 'v83-gamay-blind', '#v83-blind');
    await grape(P, 'syrah');
    const sy = await pageRead(P);
    await grape(P, 'tempranillo');
    const te = await pageRead(P);
    await P.evaluate(() => { const d = document.querySelector('#v83-blind'); if (d) d.open = true; });
    await shot(P, 'v83-tempranillo', '#v83-blind');
    await grape(P, 'viognier');
    const vi = await pageRead(P);
    await shot(P, 'v83-viognier', '');
    check('a grape with less draws less: Riesling and Gamay their tiers with no ladder door for Gamay, Syrah its reason for none, Tempranillo the blind tell alone, a grape outside the twenty nothing, and no chip for a section not drawn',
      JSON.stringify(ri.rungs) === JSON.stringify(ORDERS.riesling) && ri.door && ri.door.id === 'german-praedikat' && JSON.stringify(ga.rungs) === JSON.stringify(ORDERS.gamay) && !ga.door && ga.after.length === 4
      && sy.rungs.length === 0 && sy.after.length === 4 && !sy.door
      && JSON.stringify(te.secs) === JSON.stringify(['v83-blind']) && te.chips.filter((c) => /^v83/.test(c)).join() === 'v83-blind'
      && vi.secs.length === 0 && vi.chips.filter((c) => /^v83/.test(c)).length === 0 && vi.chips.length > 0, ok({ ri: ri.rungs, ga: ga.secs, sy: sy.secs, te: te.secs, tc: te.chips, vi: vi.secs, vc: vi.chips }));

    /* one front, one answer */
    const fronts = await P.evaluate(() => {
      const out = { t: v83Cards('gtr:t').length, b: v83Cards('gtr:b').length, clash: [], pc: 0, planted: null };
      ['gtr:t', 'gtr:b'].forEach((d) => {
        const by = {};
        v83AllCards(d.slice(4)).forEach((c) => { const k = v83Fold(c.front); (by[k] = by[k] || new Set()).add(v83Fold(c.answer)); });
        v83Cards(d).forEach((c) => { if (by[v83Fold(c.front)].size > 1) out.clash.push(c.id); if (/premier cru|grand cru|riserva/i.test(c.front) && !/class/i.test(c.front)) out.pc++; });
      });
      GRAPE_TIERS.grapes['zz-plant'] = { tiers: { rungs: [{ term: 'Kabinett', means: 'A planted meaning of another grape.' }, { term: 'Planted rung', means: 'Another planted meaning.' }] } };
      GRAPE_TIERS.order.push('zz-plant');
      const dealt = v83Cards('gtr:t').map((c) => c.id);
      out.planted = { kab: dealt.indexOf('gtr-t-riesling-0') >= 0, plant: dealt.indexOf('gtr-t-zz-plant-0') >= 0, own: dealt.indexOf('gtr-t-zz-plant-1') >= 0 };
      GRAPE_TIERS.order.pop(); delete GRAPE_TIERS.grapes['zz-plant'];
      out.back = v83Cards('gtr:t').some((c) => c.id === 'gtr-t-riesling-0');
      return out;
    }).catch((e) => ({ err: e.message }));
    check('one front, one answer: no dealt card shares its front with another answer (Premier Cru, Grand Cru and Riserva held back), and a planted second Kabinett keeps both from the deal',
      fronts && !fronts.err && fronts.t >= 15 && fronts.b === 20 && fronts.clash.length === 0 && fronts.pc === 0 && fronts.planted && !fronts.planted.kab && !fronts.planted.plant && fronts.planted.own && fronts.back, ok(fronts));

    /* the drills, and no grade counted toward a bar */
    const t0 = await tally(P);
    const play = async (deck, right) => {
      await P.evaluate((d) => v83Start(d), deck); await wait(P, 300);
      const out = { view: await P.evaluate(() => S.view), cards: [], flip: true };
      for (let i = 0; i < 3; i++) {
        const f = await P.evaluate((r) => {
          const run = S._v32run, card = run && run.cards[run.deck[0]];
          if (!card) return null;
          const opts = [...document.querySelectorAll('.v83-opt')].map((b) => b.textContent);
          const flip = !!document.querySelector('[data-v32="flip"]');
          let k = opts.findIndex((o) => v83Fold(o) === v83Fold(card.answer));
          const has = k >= 0;
          if (k < 0) k = 0;
          if (!r) k = (k + 1) % opts.length;
          return { id: card.id, has, k, flip, n: opts.length, front: (document.querySelector('.v83-name') || {}).textContent };
        }, right);
        if (!f) break;
        await P.evaluate((k) => document.querySelectorAll('.v83-opt')[k].click(), f.k); await wait(P, 200);
        f.back = await P.evaluate(() => ({ ok: (document.querySelector('.v83-verdict') || { getAttribute: () => '' }).getAttribute('data-ok'), next: !!document.querySelector('#v83-next') }));
        if (i === 0) await shot(P, 'v83-drill-' + deck.slice(4) + '-back', '');
        await P.evaluate(() => document.querySelector('#v83-next').click()); await wait(P, 250);
        out.cards.push(f);
      }
      return out;
    };
    await P.evaluate(() => v83Start('gtr:t')); await wait(P, 300);
    await shot(P, 'v83-drill-t-front', '');
    await P.evaluate(() => v83Start('gtr:b')); await wait(P, 300);
    await shot(P, 'v83-drill-b-front', '');
    await wide(P);
    const dt = await play('gtr:t', true), db = await play('gtr:b', false);
    const t1 = await tally(P);
    const okDrill = (d, okv) => d.view === 'housedeck' && d.cards.length === 3 && d.cards.every((c) => c.has && !c.flip && c.n >= 2 && c.back.ok === okv && c.back.next) && new Set(d.cards.map((c) => c.id)).size === 3;
    check('the drills: Which tier does this term name and Which grape does this blind tell describe, each card\'s choices holding its answer, no Flip, a pick turning the card and Next moving on',
      okDrill(dt, '1') && okDrill(db, '0') && dt.cards.every((c) => /^gtr-t-/.test(c.id)) && db.cards.every((c) => /^gtr-b-/.test(c.id) && c.n === 4), ok({ dt, db }));
    await P.evaluate(() => {
      v70TheoryIds().slice(0, 6).forEach((id) => { ST.q[id] = { c: 2, w: 0, s: 2 }; });
      v70Push('glasses', { d: '2026-12-20', ok: 1, all: 1, colour: 'red' }); v70Push('service', { d: '2026-12-20', h: [1, 1, 0, 1] }); v70Push('mocks', { d: '2026-12-20', n: 10, c: 7 });
      stSave();
    });
    const t2 = await tally(P);
    await play('gtr:t', false);
    const t3 = await tally(P);
    const recs = await P.evaluate(() => Object.keys(ST.q).filter((k) => /gtr-/.test(k)).length);
    const fr = JSON.parse(t0), af = JSON.parse(t1);
    check('a grape tier drill counts toward no Court bar, no level and no sitting card: the bars, the levels\' tallies and the sitting record unchanged by a drill on a fresh device and one with study records, no gtr- key owned or in review',
      JSON.stringify(fr.bars) === JSON.stringify(af.bars) && JSON.stringify(fr.sit) === JSON.stringify(af.sit) && JSON.stringify(fr.lv) === JSON.stringify(af.lv) && t2 === t3 && af.srs.length === 0 && af.owned.length === 0 && JSON.parse(t3).owned.length === 0 && recs >= 6 && JSON.parse(t2).bars[0].m >= 6,
      ok({ t0: t0.slice(0, 200), t1: t1.slice(0, 200), same: t2 === t3, recs }));

    /* Find */
    const find = await P.evaluate(() => {
      const q = (s) => { const t = document.createElement('div'); t.innerHTML = v32SearchResults(s) || ''; return [...t.querySelectorAll('#v83-find [data-v83="open"]')].map((b) => b.getAttribute('data-slug') + ':' + b.getAttribute('data-sec')); };
      return { tier: q('tier'), spat: q('Spatlese'), gs: q('Gran Selezione'), blind: q('blind tell'), bg: q('blind tell gamay'), ts: q('tiers syrah'), none: q('Zinfandel tiers xyz') };
    });
    await go(P, { view: 'library' });
    const findGo = await P.evaluate(async () => {
      const inp = document.querySelector('input[type="search"]');
      if (!inp) return null;
      inp.value = 'Sp\u00e4tlese'; inp.dispatchEvent(new Event('input', { bubbles: true }));
      await new Promise((r) => setTimeout(r, 250));
      const b = document.querySelector('#v83-find [data-v83="open"]');
      if (!b) return { found: false };
      b.scrollIntoView({ block: 'center' });
      return { found: true };
    });
    await shot(P, 'v83-find', '#v83-find', 120);
    const opened = await P.evaluate(async () => {
      const b = document.querySelector('#v83-find [data-v83="open"]');
      if (!b) return null;
      b.click(); await new Promise((r) => setTimeout(r, 500));
      const d = document.querySelector('#v83-tiers');
      return { view: S.view, arg: v32Arg('grape'), open: !!(d && d.open) };
    });
    await shot(P, 'v83-find-opened', '#v83-tiers');
    await wide(P);
    check('Find: tier, a rung\'s term (Spatlese, Gran Selezione) and blind tell reach the right grape\'s section, a grape\'s name narrowing them, and a hit opens that section',
      find.tier.length === 12 && find.tier.every((x) => /:v83-tiers$/.test(x)) && find.spat.join() === 'riesling:v83-tiers' && find.gs.join() === 'sangiovese:v83-tiers' && find.blind.length === 20 && find.blind.every((x) => /:v83-blind$/.test(x))
      && find.bg.join() === 'gamay:v83-blind' && find.ts.join() === 'syrah:v83-tiers' && findGo && findGo.found && opened && opened.view === 'grape' && opened.arg === 'riesling' && opened.open, ok({ find, findGo, opened }));
    check('no wine drawn: no row of the list in any grape tier section, past or present, the ladder\'s count the only list figure',
      [pn, ri, ga, sy, te, vi].every((x) => x.wines === 0), ok([pn, ri, ga, sy, te, vi].map((x) => x.wines)));
    after0 = await level(P);
    await A.context.close();

    /* a device with study records and its own level */
    const B = await D.device(browser, { root, shared, over, errors });
    const Q = B.page;
    await Q.evaluate(() => { applyLevel('certified', true); ST.q = ST.q || {}; ['q-a', 'q-b', 'q-c'].forEach((k, i) => { ST.q[k] = { c: i + 1, w: 1, s: 1 }; }); stSave(); });
    await Q.reload();
    await Q.waitForFunction(() => typeof V32 !== 'undefined' && V32.booted, null, { timeout: 60000 });
    await wait(Q, 300);
    b0 = await level(Q);
    await grape(Q, 'nebbiolo');
    await Q.evaluate(() => { document.querySelectorAll('.v83-sec').forEach((d) => { d.open = true; }); });
    await wide(Q);
    await Q.evaluate(() => v83Start('gtr:b')); await wait(Q, 300);
    await Q.evaluate(() => { const b = document.querySelector('.v83-opt'); if (b) b.click(); }); await wait(Q, 200);
    await wide(Q);
    b1 = await level(Q);
    await B.context.close();
    check('no sideways scroll at 390 on the grape pages, the sections open, Find and the drills', wideMax.length > 8 && wideMax.every((x) => x <= 390), ok(wideMax.filter((x) => x > 390)));
  } finally {
    await browser.close();
  }
  check('over the walk the stored level never moved, on a fresh device and one with study records',
    before0 && after0 && b0 && b1 && before0.stored === 'intro' && after0.stored === before0.stored && after0.lv === before0.lv && b0.stored === 'certified' && b1.stored === b0.stored && b1.lv === b0.lv, ok({ before0, after0, b0, b1 }));
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const L = 'js/codex83.js', DT = 'js/data-grape-tiers.js', G = '.scripts/check-codex83.js', BT = TW + '/build-grape-tiers.cjs';
const MUTATIONS = [
  ['the tags left out of index.html', 'index.html', '<script src="js/codex83.js?v=1"></script>\n', '', 'index.html loads js/data-grape-tiers.js', ['static']],
  ['the data left out of index.html', 'index.html', '<script src="js/data-grape-tiers.js?v=1"></script>\n', '', 'index.html loads js/data-grape-tiers.js', ['static']],
  ['the layer not listed in sw.js', 'sw.js', "  './js/codex83.js',\n", '', 'sw.js lists ./js/data-grape-tiers.js', ['static']],
  ['the data not listed in sw.js', 'sw.js', "  './js/data-grape-tiers.js',\n", '', 'sw.js lists ./js/data-grape-tiers.js', ['static']],
  ['the CACHE not moved', 'sw.js', "const CACHE = 'codex-v150';", "const CACHE = 'codex-v149';", 'sw.js CACHE moved', ['static']],
  ['a dash in the words', L, "  next: 'Next',", "  next: 'Next " + String.fromCharCode(0x2014) + " on',", 'no dash', ['static']],
  ['a dash in the gate', G, 'No dash of any spelling in this file.', 'No dash ' + String.fromCharCode(0x2013) + ' of any spelling in this file.', 'no dash', ['static']],
  ['a dash in the build', BT, '/* build-grape-tiers: js/data-grape-tiers.js', '/* build-grape-tiers ' + String.fromCharCode(45, 45) + ' js/data-grape-tiers.js', 'no dash', ['static']],
  ['a dash in the data', DT, '"term":"Kabinett"', '"term":"Kabinett ' + String.fromCharCode(0x2013) + ' light"', 'no dash', ['static']],
  ['a dash in the research', TW + '/research/gamay.json', '"slug": "gamay"', '"slug": "gamay", "x": "a ' + String.fromCharCode(45) + ' b"', 'no dash', ['static']],
  ['the grape table\'s prefix taken', L, "id: 'gtr-b-' + s,", "id: 'gt-b-' + s,", 'gt- stays the grape table', ['static']],
  ['a let in the layer', L, 'var V83_ROUND = 10;', 'let V83_ROUND = 10;', 'codex83.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof v32DeckDef === 'function') {\n  var _v83DeckDef", "if (true) {\n  var _v83DeckDef", 'codex83.js edits no earlier layer', ['static']],
  ['an earlier layer edited', 'js/codex68.js', 'function v68Node(doc, html) {', 'function v68Node(doc, html) { /* moved */', 'the published layers and fragments untouched', ['static']],
  ['codex81 edited', 'js/codex81.js', "  onList: '{n} on our list',", "  onList: '{n} on the list',", 'the published layers and fragments untouched', ['static']],
  ['a published fragment edited', '.scripts/grapes/fragments/gamay.json', '"slug"', '"slug" ', 'the published layers and fragments untouched', ['static']],
  ['the keys edited', '.scripts/grapes/keys.v1.json', '{', '{ ', 'the published layers and fragments untouched', ['static']],
  ['a ranking word in the words', L, "  arcH: 'The ageing arc',", "  arcH: 'The elegant ageing arc',", 'every word codex83 shows', ['static']],
  ['a score in the words', L, "  findDrill: 'A drill'", "  findDrill: 'A drill, rated'", 'every word codex83 shows', ['static']],
  ['a wrapper added without the map', L, "if (typeof v32DeckDef === 'function') {\n  var _v83DeckDef", "if (typeof v29Close === 'function') {\n  var _v83Close = v29Close;\n  v29Close = function () { return _v83Close.apply(this, arguments); };\n}\nif (typeof v32DeckDef === 'function') {\n  var _v83DeckDef", 'the wrap map', ['static']],
  ['the edition left undocumented', 'CLAUDE.md', '## The grape tiers (codex83', '## Grape tiers (codex83', 'the edition is documented', ['static']],
  ['n on our list counted beside the ladder', L, "return (l && typeof v81Count === 'function') ? v81Count(l) : 0;", "return v83List(l && l.rungs).reduce(function (a, r) { return a + v83List(r.rows).length; }, 0);", 'the ladder\'s count read from codex81', ['static']],
  ['the count said in words of its own', L, "if (typeof v81W === 'function') return v81W('onList', { n: n });", "return n + ' rows';", 'the ladder\'s count read from codex81', ['static']],
  ['the count one more than the ladder\'s', L, "return (l && typeof v81Count === 'function') ? v81Count(l) : 0;", "return (l && typeof v81Count === 'function') ? v81Count(l) + 1 : 0;", 'the ladder door', ['page']],
  ['the data stale against its build', DT, '"term":"Kabinett"', '"term":"Kabinet"', 'the data its build', ['data']],
  ['a research file changed and not built', TW + '/research/gamay.json', '"term": "Beaujolais-Villages"', '"term": "Beaujolais Villages"', 'the data its build', ['data']],
  ['a tier with one source', DT, '"read":"2026-12-26"},{"title":"Pradikat categories","publisher":"Wines of Germany","url":"https://www.winesofgermany.com/our-wine/wine-and-food/wine-and-food/449/pr%C3%A4dikat-categories","read":"2026-12-26"}]},{"term":"Sp\u00e4tlese"', '"read":"2026-12-26"}]},{"term":"Sp\u00e4tlese"', 'every tier sourced twice', ['data']],
  ['a stage with two sources of one publisher', DT, '"publisher":"Jeroboams"', '"publisher":"Berry Bros and Rudd"', 'every tier sourced twice', ['data']],
  ['a rung out of the law\'s order', DT, '"term":"Kabinett"', '"term":"Auslese"', 'every rung in the law', ['data']],
  ['a blind tell contradicting the grid', DT, 'with low alcohol and often some sweetness', 'with high alcohol and often some sweetness', 'every blind tell agrees with the grid', ['data']],
  ['a grid line the grid does not hold', DT, '"Rioja: red cherry, strawberry, red plum; dried herbs, meat, earth, new oak"', '"Rioja: red cherry, strawberry, red plum; dried herbs, meat, earth, new oak, chocolate"', 'every blind tell agrees with the grid', ['data']],
  ['a tell naming its grape', DT, 'Briary, jammy blackberry', 'Zinfandel: briary, jammy blackberry', 'every blind tell agrees with the grid', ['data']],
  ['a ready claim on a list wine', DT, '"when":"The first year or two', '"when":"Ready now on our list; the first year or two', 'no ready claim', ['data']],
  ['a ready claim in the words', L, "  when: 'When: {when}',", "  when: 'When: {when}. Ready to pour.',", 'no ready claim', ['data']],
  ['a common fault named per grape', DT, '"what":"Reduction in a closed wine"', '"what":"Cork taint in a closed wine"', 'the twelve and the common faults', ['data']],
  ['the sections out of order', L, "var V83_SECS = [['v83-tiers', 'cTiers', v83TiersHtml], ['v83-arc', 'cArc', v83ArcHtml],", "var V83_SECS = [['v83-arc', 'cArc', v83ArcHtml], ['v83-tiers', 'cTiers', v83TiersHtml],", 'the grape page', ['page']],
  ['a section drawn open', L, "'<details class=\"card v83-sec\" id=\"'", "'<details open class=\"card v83-sec\" id=\"'", 'the grape page', ['page']],
  ['the chips at the end', L, "      if (after && after.parentNode === nav) nav.insertBefore(b, after.nextSibling); else nav.appendChild(b);", "      nav.appendChild(b);", 'the grape page', ['page']],
  ['the arc not said of the grape', L, "  arcLine: 'The grape, not the bottle: how {name} tends to change with time in general terms.',", "  arcLine: 'How {name} tends to change with time.',", 'the grape page', ['page']],
  ['the law left off', L, "        + (v83Str(r.law) ? '<p class=\"v83-law\">' + v83Esc(v83W('law', { law: r.law })) + '</p>' : '')", "        + ''", 'the grape page', ['page']],
  ['the ladder door lost', L, "    var l = v83Ladder(t.ladder);\n", "    var l = null;\n", 'the ladder door', ['page']],
  ['a chip for every section, drawn or not', L, "    drawn.forEach(function (s) {\n      var b = v83Node", "    V83_SECS.forEach(function (s) {\n      var b = v83Node", 'a grape with less draws less', ['page']],
  ['the tell drawn for a grape outside the twenty', L, "  var b = v83Blind(slug);\n  if (!b || !v83Str(b.tell)) return '';", "  var b = v83Blind(slug) || v83Blind('tempranillo');\n  if (!b || !v83Str(b.tell)) return '';", 'a grape with less draws less', ['page']],
  ['a two answer drill front dealt', L, "    if (Object.keys(ans).length > 1) by[k].forEach(function (c) { ids[c.id] = 1; });", "    if (false) by[k].forEach(function (c) { ids[c.id] = 1; });", 'one front, one answer', ['page']],
  ['the front read with its grape', L, "  list.forEach(function (c) { var k = v83Fold(c.front); (by[k] = by[k] || []).push(c); });", "  list.forEach(function (c) { var k = v83Fold(c.front + ' ' + c.slug); (by[k] = by[k] || []).push(c); });", 'one front, one answer', ['page']],
  ['the choices without the answer', L, "  if (card.mode === 't') return v83Shuffle(card.choices);", "  if (card.mode === 't') return v83Shuffle(card.choices).filter(function (x) { return x !== card.answer; }).concat(['None of these']);", 'the drills', ['page']],
  ['the Flip kept', L, "      html = html.replace(/<div class=\"v28-grade v32-ctrl\"><button type=\"button\" class=\"btn gold\" data-v32=\"flip\">[^<]*<\\/button><\\/div>/, '');\n", '', 'the drills', ['page']],
  ['a drill counted toward a bar', L, "function v83Record(card, ok) {\n", "function v83Record(card, ok) {\n  if (typeof v70Push === 'function') v70Push('glasses', { d: '2026-12-26', ok: ok ? 1 : 0, all: 1, colour: 'red' });\n", 'a grape tier drill counts toward no Court bar', ['page']],
  ['the house drill rule not widened', L, "  v27IsHouseKey = function (k) { return v83IsHouseId(k) || _v83IsHouseKey.apply(this, arguments); };", "  v27IsHouseKey = function (k) { return _v83IsHouseKey.apply(this, arguments); };", 'a grape tier drill counts toward no Court bar', ['page']],
  ['Find deaf to the rung terms', L, "        if (t.length >= 4 && (t === f || t.indexOf(f) === 0 || padded.indexOf(' ' + t + ' ') >= 0)) hits.push(", "        if (false) hits.push(", 'Find', ['page']],
  ['Find opening the page shut', L, "  n.open = true;\n", '', 'Find', ['page']],
  ['Find deaf to the second name', L, "    return [name].concat(name.split('/')).some(", "    return [name].some(", 'Find', ['page']],
  ['a wine drawn in the tiers', L, "      var n = v83LadderCount(l);\n", "      var n = v83LadderCount(l);\n      body += '<ul class=\"v81-rowlist\"></ul>';\n", 'no wine drawn', ['page']],
  ['a wide section', L, "'.wrap .v83-sec,.wrap .v83-face{overflow-wrap:anywhere;max-width:100%}',", "'.wrap .v83-sec,.wrap .v83-face{overflow-wrap:anywhere;min-width:640px}',", 'no sideways scroll at 390', ['page']],
  ['the stored level moved', L, "function v83ArcHtml(slug) {\n", "function v83ArcHtml(slug) {\n  if (typeof applyLevel === 'function') applyLevel('advanced', true);\n", 'over the walk the stored level never moved', ['page']],
  ['a page error', L, "function v83WrongHtml(slug) {", "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v83WrongHtml(slug) {", 'no page error on the walk', ['page']]
];

D.mutate('check-codex83', run, MUTATIONS, root, 'CODEX83_MUTATION').catch((e) => { console.error(e); process.exit(1); });
