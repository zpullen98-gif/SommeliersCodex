/* check-codex82: the gate of codex82, the maps.

   node .scripts/check-codex82.js [Codex root]
   OOT_SHARED names the shared folder (default C:/Users/zpull/WorldTable/static/shared). PLAYWRIGHT_MODULE, or the
   playwright the machine resolves, drives a headless chromium with service workers blocked at 390 by 844, the tree
   served from disk (.scripts/lib/device.cjs). CODEX_SHOTS, when set, names a folder for the walk's screenshots. The
   published layers and the overview of Burgundy are read from master as it stood at 3b08216 (git).

   One check per rule of the layer and of the maps it draws, each named, and one mutation or more per check caught by
   name: the layer wired after codex81 and the worker moved; its voice; the published layers untouched; the data and
   the must-show list their builds' own; every must-show place on its map; no filler drawn; every filler kept and
   nothing deleted; every new map with sources; every dot inside its window; Burgundy's overview kept; every SVG held
   as the worker holds the maps; the new maps' words; on the page, each new map drawn, Burgundy's sheet chooser, the
   Other towns folded under each map, a sheet's own address, the map quiz on the must-show places and never
   a context place, no sideways scroll, the stored level never moved on a fresh device and one with study records, no
   page error. No dash of any spelling in this file. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), os = require('node:os'), cp = require('node:child_process'), crypto = require('node:crypto');
const D = require(path.join(__dirname, 'lib', 'device.cjs'));
const WRAPMAP = require(path.join(__dirname, 'wrap-map.cjs'));
const BV = require(path.join(__dirname, 'vintages', 'build-vintages.cjs'));
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
const ok = (o) => JSON.stringify(o).slice(0, 700);
const RANK = new RegExp(BV.RANK.source.replace('cult)', 'cult|elegant)'), 'i');
let chromium = null;

const BASE = '3b08216';
const NEW_REGIONS = ['jura', 'savoie', 'south-west-france', 'corsica', 'emilia-romagna', 'marche', 'liguria-valle-d-aosta', 'lazio', 'calabria-basilicata', 'canary-islands', 'txakoli', 'ribeiro-ribeira-sacra', 'mittelrhein', 'virginia'];
const SHEETS = ['burgundy-chablis', 'burgundy-cote-d-or', 'burgundy-chalonnaise-maconnais'];
const NEW_MAPS = NEW_REGIONS.concat(SHEETS);
const CHIPS = ['Overview', 'Chablis', 'C\u00f4te d\'Or', 'Chalonnaise and M\u00e2connais'];
/* The overview as master holds it: its record's JSON and its SVG */
const OVERVIEW_JSON = 'de6e247e7f19b4fffe9916cfb27ffafd8a331f15fff16c7a8e4ecf5057a966ab';
const OVERVIEW_SVG = '70515d59a4f68a78823488faba6c46cd8ef71d331b1fbbd8f5c83e318e71fc6c';
/* The overview's four context towns stay drawn by design (it gets no new places and keeps its fillers). */
const OVERVIEW_FILLERS = ['Aine', 'Broin', 'Dijon', 'Troyes'];
const CONTEXT = 'town / city context';
const PUBLISHED = ['js/codex45.js', 'js/codex55.js', 'js/codex56.js', 'js/codex63.js', 'js/codex69.js', 'js/data-regions.js'];
const BUILDS = ['.scripts/atlas-regions/build.cjs', '.scripts/atlas-regions/must-show.cjs', '.scripts/atlas-regions/must-show-curation.cjs', '.scripts/atlas-regions/burgundy.cjs', '.scripts/atlas-regions/windows.cjs', '.scripts/atlas-regions/REPORT-7e.md'];

const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');
const fold = (s) => String(s || '').normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/\u00df/g, 'ss').toLowerCase();
const loadAtlas = (text) => { const box = {}; new Function('box', String(text).replace(/^var FIELD_ATLAS ?=/m, 'box.FA =') + '\n;return box;')(box); return box.FA; };
const git = (rel) => { try { return cp.execFileSync('git', ['-C', root, 'show', BASE + ':' + rel], { encoding: 'utf8', maxBuffer: 1 << 28 }); } catch (e) { return null; } };
const inside = (p, b) => Number.isFinite(p.lon) && Number.isFinite(p.lat) && p.lon >= b[0] && p.lon <= b[2] && p.lat >= b[1] && p.lat <= b[3];
/* check-field-atlas's own reading of "on the map": the name within a drawn name, or the dot within 0.02 degrees */
const onMap = (e, list) => list.some((p) => (' ' + fold(p.name) + ' ').includes(' ' + fold(e.name) + ' ') || (' ' + fold(e.name) + ' ').includes(' ' + fold(p.name) + ' ') || Math.hypot(p.lon-e.lon, p.lat-e.lat) < 0.02);

/* The two builds, run on a scratch root holding the gate's copies of every file they read. */
function builds(read) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'v82-'));
  const put = (rel, text) => { fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true }); fs.writeFileSync(path.join(dir, rel), text); };
  const link = (rel) => { fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true }); fs.symlinkSync(path.join(root, rel), path.join(dir, rel)); };
  const out = { build: '', check: null, differ: [] };
  try {
    for (const f of fs.readdirSync(path.join(root, '.scripts', 'atlas-regions'))) {
      const rel = '.scripts/atlas-regions/' + f;
      if (f === 'geography.json') link(rel); else put(rel, read(rel));
    }
    link('assets/codex-atlas-frame-v3.webp');
    put('.scripts/atlas-v3/catalog.cjs', read('.scripts/atlas-v3/catalog.cjs'));
    for (const f of ['js/data-regions.js', 'js/data-cms.js']) put(f, read(f));
    for (const f of fs.readdirSync(path.join(root, 'js', 'regions')).filter((x) => x.endsWith('.json'))) put('js/regions/' + f, read('js/regions/' + f));
    fs.mkdirSync(path.join(dir, 'maps', 'regions-v1'), { recursive: true });
    const chk = cp.spawnSync(process.execPath, [path.join(dir, '.scripts', 'atlas-regions', 'must-show.cjs'), '--check'], { encoding: 'utf8' });
    out.check = { status: chk.status, said: ((chk.stdout || '') + (chk.stderr || '')).trim().split('\n')[0] };
    const b = cp.spawnSync(process.execPath, [path.join(dir, '.scripts', 'atlas-regions', 'build.cjs')], { encoding: 'utf8', maxBuffer: 1 << 26 });
    out.build = b.status === 0 ? 'ran' : ((b.stderr || '').split('\n').find((l) => /Error/.test(l)) || 'failed');
    if (b.status === 0) {
      const data = fs.readFileSync(path.join(dir, 'js', 'data-field-atlas.js'), 'utf8');
      if (data !== read('js/data-field-atlas.js')) out.differ.push('js/data-field-atlas.js');
      const made = fs.readdirSync(path.join(dir, 'maps', 'regions-v1'));
      for (const f of made) if (fs.readFileSync(path.join(dir, 'maps', 'regions-v1', f), 'utf8') !== read('maps/regions-v1/' + f)) out.differ.push('maps/regions-v1/' + f);
    }
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  return out;
}

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const want = (p) => !parts || parts.indexOf(p) >= 0;
  const FA = loadAtlas(read('js/data-field-atlas.js'));
  const maps = FA.maps, byId = {};
  maps.forEach((m) => { byId[m.id] = m; });
  const MS = JSON.parse(read('.scripts/atlas-regions/must-show.json'));

  if (want('static')) {
    const index = read('index.html'), sw = read('sw.js'), src = read('js/codex82.js'), doc = read('CLAUDE.md') || '';
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    check('index.html loads js/codex82.js straight after codex81.js and before boot.js, once with ?v=1',
      index.split('js/codex82.js?v=1"').length === 2 && at('codex82.js') === at('codex81.js') + 1 && at('boot.js') > at('codex82.js') && at('data-field-atlas.js') >= 0 && at('data-field-atlas.js') < at('codex82.js'), ok(scripts.slice(-4)));
    const asset = (f) => sw.indexOf("'./js/" + f + "'");
    check('sw.js lists ./js/codex82.js after ./js/codex81.js and before ./js/boot.js, once',
      sw.split("'./js/codex82.js'").length === 2 && asset('codex82.js') > asset('codex81.js') && asset('boot.js') > asset('codex82.js'));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    check('sw.js CACHE moved with the layer: codex-v149 or later', cache >= 149, 'codex-v' + cache);
    const mine = ['js/codex82.js', '.scripts/check-codex82.js'].concat(BUILDS);
    /* an operator is not a dash: a decrement (j--) in a build's code is read as code */
    const dashes = mine.map((f) => [f, D.voiceProblems(String(read(f) || '').replace(/(\w)-{2}(?=[);,\s])/g, '$1'))]).filter((x) => x[1].length);
    check('no dash: codex82.js, its gate and the map builds carry none of any spelling', dashes.length === 0, ok(dashes));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''").replace(/\/(?:[^/\\\n]|\\.)+\/[gimsuy]*/g, '//');
    check('codex82.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var (_v82\w+) = (.+);\s*$/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      const id = /^\w+$/.test(m[2]) ? m[2] : null;
      if (id && !new RegExp("^\\s*if \\(typeof " + id + " === 'function'\\) \\{\\s*$").test(lines[i-1] || '')) unguarded.push(m[1]);
      if (!id && !new RegExp("^\\s*if \\(typeof " + m[1] + " === 'function'\\) \\{\\s*$").test(lines[i+1] || '')) unguarded.push(m[1]);
    });
    check('codex82.js edits no earlier layer: every wrapper (' + wraps.length + ') typeof guarded', wraps.length >= 7 && unguarded.length === 0, ok({ wraps, unguarded }));
    /* codex84 rebuilt the regions index with the twelve regions' new questions, and the build deals answer positions
       across records, so an old question's options may stand in another order: the index is held whole but for its
       questions, and every old question to its id, stem, answer and options (codex84, 27 December 2026) */
    const regionsOf = (text) => { const box = {}; new Function('box', String(text).replace(/^var REGIONS ?=/m, 'box.R =') + '\n;return box;')(box); return box.R; };
    const sameIndex = (was, now) => {
      try {
        const a = regionsOf(was), b = regionsOf(now), qs = {};
        a.regions.forEach((r) => (r.questions || []).forEach((q) => { qs[q.id] = q; }));
        const kept = Object.keys(qs).every((id) => b.regions.some((r) => (r.questions || []).some((q) => q.id === id && q.q === qs[id].q && (q.ans || '') === (qs[id].ans || '')
          && (!q.opts || (q.opts[q.a] === qs[id].opts[qs[id].a] && q.opts.slice().sort().join('|') === qs[id].opts.slice().sort().join('|'))))));
        /* REGIONS.parts, the reading files' stamps, moves with any reading file (codex86's two dates and recheck dates), so it is left out */
        const bare = (R) => JSON.stringify(Object.assign({}, R, { parts: null, regions: R.regions.map((r) => Object.assign({}, r, { questions: null })) }));
        return kept && bare(a) === bare(b);
      } catch (e) { return false; }
    };
    const changed = PUBLISHED.filter((f) => { const was = git(f); if (was !== null && f === 'js/data-regions.js') return !sameIndex(was, read(f)); return was === null || was !== read(f); });
    check('the published layers untouched: codex45, codex55, codex56, codex63, codex69 and the regions index as master holds them (its old questions kept, codex84\'s added)', changed.length === 0, ok(changed));
    const w = (function () { const m = /var V82_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wp = w.split('\n').map(D.voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex82 shows is V82_WORDS\'s, with no ranking word and no score',
      w.length > 0 && wp.length === 0 && !RANK.test(w) && !BV.SCORE.test(w), wp.join('; ') + ' ' + ((w.match(RANK) || w.match(BV.SCORE) || [])[0] || ''));
    const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
    check('the edition is documented: CLAUDE.md has the codex82 section and its gate', /## The maps \(codex82/.test(doc) && /check-codex82/.test(doc));
  }

  if (want('data')) {
    const b = builds(read);
    check('the data and the must-show list are their builds\' own: build.cjs remakes the field atlas and every SVG byte for byte, must-show --check passes',
      b.build === 'ran' && b.differ.length === 0 && b.check && b.check.status === 0, ok({ build: b.build, differ: b.differ.slice(0, 4), check: b.check }));
    const missing = [];
    MS.regions.forEach((r) => {
      const own = r.slug === 'burgundy' ? maps.filter((m) => m.id === 'burgundy' || (m.part && m.slug === 'burgundy')) : [byId[r.slug]].filter(Boolean);
      if (!own.length) { missing.push(r.slug + ': no map'); return; }
      /* a sheet's own subject is its title, drawn with no label (the Cote d'Or, the Maconnais) */
      const on = [].concat(...own.map((m) => m.places.concat(m.areas || [], m.part ? [{ name: m.title, lon: NaN, lat: NaN }] : [])));
      r.places.forEach((e) => { if (!onMap(e, on)) missing.push(r.slug + ': ' + e.name); });
    });
    check('every must-show place on its map: each entry of must-show.json drawn or labelled on its region\'s map (Burgundy\'s on its overview or a sheet)', missing.length === 0 && MS.regions.length === 129, ok({ missing: missing.slice(0, 6), regions: MS.regions.length }));
    const drawn = [];
    Object.keys(MS.fillers).forEach((id) => {
      const m = byId[id];
      if (!m) return;
      MS.fillers[id].forEach((n) => { if (m.places.some((p) => p.name === n) && !(id === 'burgundy' && OVERVIEW_FILLERS.indexOf(n) >= 0)) drawn.push(id + ': ' + n); });
    });
    check('no filler drawn: no filler town among a map\'s numbered places (Burgundy\'s overview keeps its four by design)', drawn.length === 0, ok(drawn.slice(0, 6)));
    const lost = [];
    Object.keys(MS.fillers).forEach((id) => {
      const m = byId[id];
      if (!m) { lost.push(id + ': no map'); return; }
      MS.fillers[id].forEach((n) => { if (!(m.context || []).some((p) => p.name === n) && !(id === 'burgundy' && OVERVIEW_FILLERS.indexOf(n) >= 0)) lost.push(id + ': ' + n); });
    });
    const old = loadAtlas(git('js/data-field-atlas.js') || 'var FIELD_ATLAS = {"maps":[]};');
    old.maps.forEach((om) => {
      const m = byId[om.id];
      if (!m) { lost.push(om.id + ': map gone'); return; }
      const all = m.places.concat(m.areas || [], m.context || []);
      om.places.forEach((p) => { if (!all.some((q) => q.name === p.name && q.lon === p.lon && q.lat === p.lat)) lost.push(om.id + ': ' + p.name + ' gone or moved'); });
    });
    const ctxKind = [];
    maps.forEach((m) => (m.context || []).forEach((p) => { if (p.kind !== CONTEXT) ctxKind.push(m.id + ': ' + p.name); }));
    check('every filler kept, nothing deleted: each filler in its map\'s context, and every place master drew kept on its map where it stood',
      lost.length === 0 && ctxKind.length === 0 && old.maps.length === 129 && maps.reduce((a, m) => a + (m.context || []).length, 0) >= 330, ok({ lost: lost.slice(0, 6), ctxKind: ctxKind.slice(0, 3), old: old.maps.length }));
    /* a source of the map's content: not the outlines (Natural Earth) or the gazetteers that place its dots */
    const own = (u) => /^https:\/\//.test(u || '') && !/naturalearthdata\.com|geonames\.org|geo\.api\.gouv\.fr/.test(u);
    const unsourced = NEW_MAPS.filter((id) => !byId[id] || !(byId[id].sources || []).some((s) => own(s.url)) || byId[id].places.some((p) => p.sourceUrl && !/^https:\/\//.test(p.sourceUrl)));
    check('every new map has sources: the 17 new maps each name a source of their content by https beyond the outlines and gazetteers, and every place reference is https', unsourced.length === 0 && NEW_MAPS.every((id) => byId[id]), ok(unsourced));
    const outside = [];
    maps.forEach((m) => m.places.concat(m.areas || [], m.context || []).forEach((p) => { if (!inside(p, m.bounds)) outside.push(m.id + ': ' + p.name); }));
    check('every dot inside its window: each place, area and context town within its map\'s bounds', outside.length === 0, ok(outside.slice(0, 6)));
    const ov = byId.burgundy;
    /* the overview's sources carry codex86's two dates, which the build copies from the reading; the record is held without them */
    const undated = (m) => m && Object.assign({}, m, { sources: (m.sources || []).map((x) => { const y = Object.assign({}, x); delete y.published; delete y.read; return y; }) });
    const ovOk = !!ov && sha256(JSON.stringify(undated(ov))) === OVERVIEW_JSON && sha256(read('maps/regions-v1/burgundy.svg') || '') === OVERVIEW_SVG && maps.findIndex((m) => m.id === 'burgundy') < Math.min(...SHEETS.map((id) => maps.findIndex((m) => m.id === id)));
    check('Burgundy\'s overview kept: its record and its SVG as master holds them, ahead of its three sheets', ovOk && SHEETS.every((id) => byId[id] && byId[id].part === true && byId[id].slug === 'burgundy'), ok({ json: ov && sha256(JSON.stringify(undated(ov))).slice(0, 12) }));
    const sw = read('sw.js') || '';
    const held = [];
    if (!/const FIELD_ROOT = new URL\('\.\/maps\/regions-v1\/', self\.location\.href\);/.test(sw)) held.push('FIELD_ROOT');
    const fieldAt = sw.indexOf('url.pathname.startsWith(FIELD_ROOT.pathname)'), mapAt = sw.indexOf('url.pathname.startsWith(MAP_ROOT.pathname)');
    if (fieldAt < 0 || mapAt < 0 || fieldAt > mapAt || !/startsWith\(FIELD_ROOT\.pathname\)\) \{\s*e\.respondWith\(caches\.open\(FIELD_CACHE\)/.test(sw)) held.push('the field route');
    if (sw.slice(sw.indexOf('const ASSETS'), sw.indexOf("self.addEventListener('install'")).includes('maps/regions-v1')) held.push('a map in ASSETS');
    maps.forEach((m) => {
      const svg = read(m.file);
      if (!/^maps\/regions-v1\/[a-z0-9-]+\.svg$/.test(m.file) || svg === null) { held.push(m.id + ' no file'); return; }
      if (Buffer.byteLength(svg) !== m.bytes || sha256(svg) !== m.sha256) held.push(m.id + ' not its edition');
    });
    check('every SVG held: each map\'s file under maps/regions-v1/, its bytes and hash its record\'s (so codex45 keeps it), served from the worker\'s field map cache',
      held.length === 0 && maps.length === 146, ok(held.slice(0, 6)));
    const words = [];
    NEW_MAPS.forEach((id) => {
      const m = byId[id];
      if (!m) return;
      const s = [m.title, m.summary, m.scope, m.water, JSON.stringify(m.grapes || ''), JSON.stringify(m.notes || '')].concat(m.places.concat(m.areas || [], m.context || []).map((p) => p.name + ' ' + (p.note || '')));
      s.forEach((t) => { const v = D.voiceProblems(String(t || '')); if (v.length || RANK.test(t) || BV.SCORE.test(t)) words.push(id + ': ' + (v.join(',') || (String(t).match(RANK) || String(t).match(BV.SCORE))[0])); });
    });
    check('the new maps\' words: no dash, no ranking word and no score in the 17 new maps\' titles, summaries, notes and places', words.length === 0, ok(words.slice(0, 4)));
  }

  if (parts && parts.every((p) => p === 'static' || p === 'data')) return results;
  if (!chromium) chromium = D.loadPlaywright().chromium;
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const wait = (page, ms) => page.waitForTimeout(ms);
  const go = async (page, route) => { await page.evaluate((r) => v32Go(r, 'push'), route); await wait(page, 300); };
  const shot = async (page, name, sel, lift) => {
    if (!shots) return;
    fs.mkdirSync(shots, { recursive: true });
    await page.evaluate((s) => { const e = s[0] ? document.querySelector(s[0]) : null; if (e) { e.scrollIntoView({ block: 'start' }); window.scrollBy(0, -s[1]); } else window.scrollTo(0, 0); }, [sel || '', lift || 60]);
    await wait(page, 200);
    await page.screenshot({ path: path.join(shots, name + '.png'), fullPage: false });
  };
  const level = (page) => page.evaluate(() => ({ lv: activeLevel, stored: localStorage.getItem('codexLevel') }));
  const wideMax = [];
  const wide = async (page) => { const w = await page.evaluate(() => document.documentElement.scrollWidth); wideMax.push(w); return w; };
  const region = async (page, slug) => {
    await go(page, { view: 'region', arg: slug });
    await page.waitForFunction(() => document.querySelector('.v55-page .v55-mapfig'), null, { timeout: 15000 }).catch(() => 0);
    await wait(page, 200);
    await wide(page);
  };
  const levels = [];
  try {
    /* a fresh device */
    const A = await D.device(browser, { root, shared, over, errors });
    const P = A.page;
    const before = await level(P);

    /* each new map drawn on its region page */
    const drawnBad = [];
    for (const slug of NEW_REGIONS) {
      await region(P, slug);
      const got = await P.evaluate(() => { const h = document.querySelector('.v55-page .v55-mapfig'), img = h && h.querySelector('img'); return { map: h && h.getAttribute('data-v55-map'), src: img && (img.getAttribute('data-v56-src') || img.getAttribute('src')) }; });
      const m = byId[slug];
      if (!m || got.map !== slug || !got.src || got.src.indexOf(m.file) !== 0) drawnBad.push(slug + ' ' + ok(got));
      if (slug === 'jura' || slug === 'canary-islands') await shot(P, 'v82-' + slug, '.v55-map');
    }
    check('each new map drawn: the fourteen regions\' pages draw their own field map', drawnBad.length === 0, ok(drawnBad.slice(0, 4)));

    /* Burgundy's sheet chooser */
    await region(P, 'burgundy');
    const ch = await P.evaluate(() => {
      const chips = () => Array.from(document.querySelectorAll('.v82-sheets [data-v55="choose"]'));
      const st = () => { const h = document.querySelector('.v55-page .v55-mapfig'), u = document.querySelector('.v55-page .v82-under'); const img = h && h.querySelector('img'); return { map: h && h.getAttribute('data-v55-map'), src: img ? (img.getAttribute('data-v56-src') || img.getAttribute('src') || '') : '', under: u && u.getAttribute('data-v82-under'), pressed: chips().map((c) => c.getAttribute('aria-pressed')).join(',') }; };
      const out = { names: chips().map((c) => c.textContent), ids: chips().map((c) => c.getAttribute('data-map')), first: st(), each: [] };
      chips().forEach((c, i) => { chips()[i].click(); out.each.push(st()); });
      chips()[2].click();
      const pin = document.querySelector('.v55-page [data-v55="pin"]');
      if (pin) pin.click();
      out.pin = st();
      out.pinned = !!pin;
      chips()[0].click();
      return out;
    });
    const chOk = ch && JSON.stringify(ch.names) === JSON.stringify(CHIPS) && JSON.stringify(ch.ids) === JSON.stringify(['burgundy'].concat(SHEETS))
      && ch.first.map === 'burgundy' && ch.first.pressed === 'true,false,false,false'
      && ch.each.every((s, i) => s.map === ch.ids[i] && s.under === ch.ids[i] && s.src.indexOf(byId[ch.ids[i]].file) === 0 && s.pressed.split(',')[i] === 'true')
      && ch.pinned && ch.pin.map === 'burgundy';
    check('Burgundy\'s sheet chooser: Overview, Chablis, C\u00f4te d\'Or, Chalonnaise and M\u00e2connais, the overview first and pressed, each sheet drawn in place with its own Other towns, a district\'s mark back on the overview', chOk, ok(ch));
    for (let i = 0; i < 4; i++) {
      await P.evaluate((k) => { const c = document.querySelectorAll('.v82-sheets [data-v55="choose"]')[k]; if (c) c.click(); }, i);
      await wait(P, 400);
      await shot(P, 'v82-burgundy-' + ['overview', 'chablis', 'cote-d-or', 'chalonnaise-maconnais'][i], '.v82-sheets', 230);
      await wide(P);
    }
    await P.evaluate(() => { const c = document.querySelector('.v82-sheets [data-v55="choose"]'); if (c) c.click(); });

    /* the Other towns, folded under each map, on the region and country pages; the atlas filter reads them */
    const withCtx = maps.filter((m) => (m.context || []).length && m.type === 'region' && !m.part);
    const sample = ['rioja'].concat(withCtx.filter((m) => m.id !== 'rioja').filter((m, i) => i % 9 === 0).map((m) => m.id)).slice(0, 10);
    const othersBad = [];
    for (const id of sample) {
      await region(P, id);
      const got = await P.evaluate(() => { const d = document.querySelector('.v55-page .v55-map details.v82-others'); return d ? { open: d.open, names: Array.from(d.querySelectorAll('li')).map((l) => l.textContent) } : null; });
      const want = byId[id].context.map((p) => p.name);
      if (!got || got.open || JSON.stringify(got.names) !== JSON.stringify(want)) othersBad.push(id + ' region ' + ok(got).slice(0, 120));
      if (id === 'rioja') { await P.evaluate(() => { const d = document.querySelector('.v82-others'); if (d) d.open = true; }); await shot(P, 'v82-rioja-other-towns', '.v82-under', 120); await wide(P); }
      await wide(P);
    }
    await go(P, { view: 'country', arg: 'canada' });
    await P.waitForFunction(() => document.querySelector('.v55-page .v55-mapfig'), null, { timeout: 15000 }).catch(() => 0);
    const cty = await P.evaluate(() => { const d = document.querySelector('.v55-page .v55-map details.v82-others'), h = document.querySelector('.v55-page .v55-mapfig'); return d ? { map: h && h.getAttribute('data-v55-map'), open: d.open, names: Array.from(d.querySelectorAll('li')).map((l) => l.textContent) } : null; });
    if (!cty || cty.open || !byId[cty.map] || JSON.stringify(cty.names) !== JSON.stringify(byId[cty.map].context.map((p) => p.name))) othersBad.push('canada country ' + ok(cty).slice(0, 120));
    await wide(P);
    const numbered = maps.filter((m) => (m.context || []).some((c) => m.places.some((p) => p.name === c.name && p.lon === c.lon && p.lat === c.lat)));
    if (numbered.length) othersBad.push('numbered and context: ' + numbered.map((m) => m.id).slice(0, 3).join(','));
    const found = await P.evaluate(() => v45SearchText(v45Map('rioja')).indexOf('cihuri') >= 0);
    if (!found) othersBad.push('Find does not read Cihuri');
    check('the Other towns folded under each map: on the region and country pages, closed, every context place once in the file\'s order, never numbered, and the atlas filter reads them', othersBad.length === 0 && sample.length >= 5, ok(othersBad.slice(0, 4)));

    /* a sheet's own address */
    const addr = [];
    for (const id of SHEETS.concat(['burgundy'])) {
      await go(P, { view: 'fieldmap', arg: id });
      await P.waitForFunction(() => document.querySelector('.v55-page .v55-mapfig'), null, { timeout: 15000 }).catch(() => 0);
      await wait(P, 200);
      addr.push(await P.evaluate(() => { const h = document.querySelector('.v55-page .v55-mapfig'); return { view: S.view, arg: v32Arg(S.view), map: h && h.getAttribute('data-v55-map'), pressed: Array.from(document.querySelectorAll('.v82-sheets [aria-pressed="true"]')).map((b) => b.getAttribute('data-map')).join(',') }; }));
      await wide(P);
    }
    check('a sheet\'s own address: #/v/fieldmap/<sheet> opens Burgundy\'s page with that sheet drawn and pressed, the overview\'s address the overview',
      addr.length === 4 && addr.every((x, i) => x.view === 'region' && x.arg === 'burgundy' && x.map === SHEETS.concat(['burgundy'])[i] && x.pressed === x.map), ok(addr));

    /* the map quiz: the must-show places, never a context place, a crowded dot by name */
    const qz = await P.evaluate((a) => {
      const out = { bad: [], uncovered: [], maps: 0, items: 0, crowdedFind: 0, sheetsNamed: [] };
      const fold = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[\u2018\u2019'`]/g, '');
      v45Maps().forEach((m) => {
        const pool = v56QPlaces(m), ctx = (m.context || []).map((p) => p.name);
        pool.forEach((q) => { const src = m.places[q.i]; if (!src || q.n !== q.i + 1 || src.name !== q.name || src.kind === a.ctx || ctx.indexOf(q.name) >= 0 || fold(q.name) === fold(m.title)) out.bad.push(m.id + ': ' + q.name); });
        m.places.forEach((p, i) => { if (p.kind !== a.ctx && fold(p.name) !== fold(m.title) && !pool.some((q) => q.i === i)) out.uncovered.push(m.id + ': ' + p.name); });
      });
      const qm = v56QMaps();
      out.maps = qm.length;
      out.virginia = qm.some((m) => m.id === 'virginia');
      a.sheets.forEach((id) => { const m = v45Map(id); out.sheetsNamed.push(v56MapName(m) === m.title); });
      qm.forEach((m) => {
        for (let r = 0; r < 2; r++) {
          v56QNew(m.id);
          const all = v56QPlaces(m), ctx = (m.context || []).map((p) => p.name);
          V56_Q.items.forEach((it) => {
            out.items++;
            if (!it.p || ctx.indexOf(it.p.name) >= 0 || (m.places[it.p.i] || {}).kind === a.ctx) out.bad.push(m.id + ' dealt ' + (it.p && it.p.name));
            (it.opts || []).forEach((o) => { if (ctx.indexOf(o.name) >= 0 || (m.places[o.i] || {}).kind === a.ctx) out.bad.push(m.id + ' offered ' + o.name); });
            if (it.mode === 'find' && typeof v63Crowded === 'function' && v63Crowded(it.p, all)) out.crowdedFind++;
          });
        }
      });
      return out;
    }, { ctx: CONTEXT, sheets: SHEETS });
    await go(P, { view: 'v56mapquiz', arg: 'jura' });
    await wait(P, 400);
    await wide(P);
    await shot(P, 'v82-mapquiz-jura', '');
    check('the map quiz deals the must-show places and never a context place: every numbered place but a context town and the map\'s own name, at its number, a crowded dot asked by name, a sheet named by its title, Virginia with three places left out',
      qz && qz.bad.length === 0 && qz.uncovered.length === 0 && qz.items > 500 && qz.crowdedFind === 0 && qz.maps >= 130 && !qz.virginia && qz.sheetsNamed.every(Boolean), ok(qz && { bad: qz.bad.slice(0, 4), uncovered: qz.uncovered.slice(0, 4), maps: qz.maps, items: qz.items, crowdedFind: qz.crowdedFind, virginia: qz.virginia, sheetsNamed: qz.sheetsNamed }));
    await shot(P, 'v82-fresh-device-atlas', '');
    levels.push([before, await level(P), 'intro']);
    await A.context.close();

    /* a device with study records and its own level */
    const B = await D.device(browser, { root, shared, over, errors });
    const Q = B.page;
    await Q.evaluate(() => { applyLevel('certified', true); ST.q = ST.q || {}; ['q-a', 'q-b', 'q-c'].forEach((k, i) => { ST.q[k] = { c: i + 1, w: 1, s: 1 }; }); stSave(); });
    await Q.reload();
    await Q.waitForFunction(() => typeof V32 !== 'undefined' && V32.booted, null, { timeout: 60000 });
    await wait(Q, 300);
    const b0 = await level(Q);
    await region(Q, 'burgundy');
    await Q.evaluate(() => { const c = document.querySelectorAll('.v82-sheets [data-v55="choose"]')[1]; if (c) c.click(); });
    await wait(Q, 300);
    await shot(Q, 'v82-records-device-burgundy-chablis', '.v55-map');
    await region(Q, 'savoie');
    await Q.evaluate(() => { v56QNew('savoie'); });
    const b1 = await level(Q);
    levels.push([b0, b1, 'certified']);
    await B.context.close();
    check('no sideways scroll at 390 on the region and country pages, the sheets, the Other towns and the quiz', wideMax.length > 30 && wideMax.every((x) => x <= 390), ok(wideMax.filter((x) => x > 390)));
    check('over the walk the stored level never moved, on a fresh device and one with study records',
      levels.length === 2 && levels.every((l) => l[0] && l[1] && l[0].stored === l[2] && l[1].stored === l[0].stored && l[1].lv === l[0].lv), ok(levels));
  } finally {
    await browser.close();
  }
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const L = 'js/codex82.js', DT = 'js/data-field-atlas.js', G = '.scripts/check-codex82.js', BT = '.scripts/atlas-regions/build.cjs';
const MUTATIONS = [
  ['the tag left out of index.html', 'index.html', '<script src="js/codex82.js?v=1"></script>\n', '', 'index.html loads js/codex82.js', ['static']],
  ['the layer not listed in sw.js', 'sw.js', "  './js/codex82.js',\n", '', 'sw.js lists ./js/codex82.js', ['static']],
  ['the CACHE not moved', 'sw.js', "const CACHE = 'codex-v154';", "const CACHE = 'codex-v148';", 'sw.js CACHE moved', ['static']],
  ['a dash in the words', L, "  overview: 'Overview',", "  overview: 'Overview " + String.fromCharCode(0x2014) + " all',", 'no dash', ['static']],
  ['a dash in the gate', G, 'No dash of any spelling in this file.', 'No dash ' + String.fromCharCode(0x2013) + ' of any spelling in this file.', 'no dash', ['static']],
  ['a dash in the build', BT, '/* Deterministic supplemental maps.', '/* Deterministic supplemental maps ' + String.fromCharCode(45, 45) + ' ', 'no dash', ['static']],
  ['a dash in the must-show build', '.scripts/atlas-regions/must-show.cjs', '/* The must-show list: the places', '/* The must-show list ' + String.fromCharCode(45) + ' the places', 'no dash', ['static']],
  ['a let in the layer', L, "var V82_CONTEXT_KIND = 'town / city context';", "let V82_CONTEXT_KIND = 'town / city context';", 'codex82.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof v56MapName === 'function') {\n  var _v82MapName", "if (true) {\n  var _v82MapName", 'codex82.js edits no earlier layer', ['static']],
  ['an earlier layer edited', 'js/codex45.js', "function v45Images(view) {", "function v45Images(view) { /* moved */", 'the published layers untouched', ['static']],
  ['an old region question lost from the index', 'js/data-regions.js', '"id":"r-xvjs1lqo"', '"id":"r-xvjs1lqq"', 'the published layers untouched', ['static']],
  ['an earlier layer edited in place', 'js/codex56.js', "  if (m.type === 'region') { var a = v39Find(m.slug || m.id); if (a) return v56Str(a.name); }", "  if (m.type === 'region' && !m.part) { var a = v39Find(m.slug || m.id); if (a) return v56Str(a.name); }", 'the published layers untouched', ['static']],
  ['a ranking word in the words', L, "  otherH: 'Other towns',", "  otherH: 'Other elegant towns',", 'every word codex82 shows', ['static']],
  ['a score in the words', L, "  areasH: 'Areas',", "  areasH: 'Areas, rated',", 'every word codex82 shows', ['static']],
  ['a wrapper added without the map', L, "if (typeof v56MapName === 'function') {\n  var _v82MapName", "if (typeof v29Close === 'function') {\n  var _v82Close = v29Close;\n  v29Close = function () { return _v82Close.apply(this, arguments); };\n}\nif (typeof v56MapName === 'function') {\n  var _v82MapName", 'the wrap map', ['static']],
  ['the edition left undocumented', 'CLAUDE.md', '## The maps (codex82', '## Maps (codex82', 'the edition is documented', ['static']],
  ['the data stale against its build', DT, '"lon": 5.7508,', '"lon": 5.7509,', 'the data and the must-show list are their builds', ['data']],
  ['the build changed and not run', BT, "const scope='Orientation map", "const scope='An orientation map", 'the data and the must-show list are their builds', ['data']],
  ['the must-show list stale against its inputs', '.scripts/atlas-regions/windows.cjs', 'module.exports', '/* moved */ module.exports', 'the data and the must-show list are their builds', ['data']],
  ['a must-show place missing from its map', DT, '"name": "Pupillin",\n          "lon": 5.7508,\n          "lat": 46.8749,', '"name": "Elsewhere",\n          "lon": 5.85,\n          "lat": 46.95,', 'every must-show place on its map', ['data']],
  ['a filler drawn', DT, '"name": "Briones",', '"name": "Cihuri",', 'no filler drawn', ['data']],
  ['a title asked under another apostrophe', L, "return x.replace(/[\\u2018\\u2019'`]/g, ''); }", "return x; }", 'the map quiz deals the must-show places', ['page']],
  ['a filler deleted rather than kept', DT, '"name": "Cihuri",', '"name": "Cihuri gone",', 'every filler kept', ['data']],
  ['a place master drew moved', DT, '"name": "Troyes",\n          "lon": 4.083358,', '"name": "Troyes",\n          "lon": 4.083359,', 'every filler kept', ['data']],
  ['a new map with no sources', DT, '"url": "https://www.jura-vins.com/"\n        },\n        {\n          "title": "Atout France \u00b7 Destination Vignobles",\n          "url": "https://www.atout', '"url": "http://www.jura-vins.com/"\n        },\n        {\n          "title": "Atout France \u00b7 Destination Vignobles",\n          "url": "http://www.atout', 'every new map has sources', ['data']],
  ['a dot outside its window', DT, '"lon": 5.7508,\n          "lat": 46.8749,', '"lon": 5.7508,\n          "lat": 49.8749,', 'every dot inside its window', ['data']],
  ['Burgundy\'s overview changed', DT, '"name": "Troyes",\n          "lon": 4.083358,', '"name": "Troyes",\n          "lon": 4.08336,', 'Burgundy\'s overview kept', ['data']],
  ['an SVG not its edition', 'maps/regions-v1/jura.svg', '</svg>', '<desc>x</desc></svg>', 'every SVG held', ['data']],
  ['the field maps not held by the worker', 'sw.js', "const FIELD_ROOT = new URL('./maps/regions-v1/', self.location.href);", "const FIELD_ROOT = new URL('./maps/regions-v2/', self.location.href);", 'every SVG held', ['data']],
  ['a ranking word on a new map', DT, 'The Jura is a narrow band of vineyards', 'The Jura is a legendary band of vineyards', 'the new maps\' words', ['data']],
  ['a new map lost to its region page', DT, '"id": "jura",', '"id": "jura-x",', 'each new map drawn', ['page']],
  ['the sheets out of order', L, "  return parts.length ? [home].concat(parts) : [];", "  return parts.length ? parts.concat([home]) : [];", 'Burgundy\'s sheet chooser', ['page']],
  ['a district\'s mark left on a sheet', L, "        if (chip && typeof v55Choose === 'function') v55Choose(chip);\n", '', 'Burgundy\'s sheet chooser', ['page']],
  ['the Other towns left behind on a new sheet', L, "        if (box.firstChild) under.parentNode.replaceChild(box.firstChild, under);\n", '', 'Burgundy\'s sheet chooser', ['page']],
  ['the Other towns open', L, "'<details class=\"v82-others\" data-v82-others=\"'", "'<details open class=\"v82-others\" data-v82-others=\"'", 'the Other towns folded under each map', ['page']],
  ['the Other towns cut short', L, "<ul class=\"v82-names\">' + v82Names(ctx) + '</ul></details>'", "<ul class=\"v82-names\">' + v82Names(ctx.slice(1)) + '</ul></details>'", 'the Other towns folded under each map', ['page']],
  ['Find deaf to the Other towns', L, "    try { return s + ' ' + v82Fold(", "    try { return s; v82Fold(", 'the Other towns folded under each map', ['page']],
  ['a sheet\'s address losing its sheet', L, "      if (sheets.length && typeof V55_CHOSEN !== 'undefined' && V55_CHOSEN) V55_CHOSEN[v82ChooseKey(sheets[0])] = m.id;\n", '', 'a sheet\'s own address', ['page']],
  ['the Other towns off the country page', L, "      var under = v82UnderHtml(chosen);", "      var under = sheets.length || !m.part ? (m.type === 'country' ? '' : v82UnderHtml(chosen)) : '';", 'the Other towns folded under each map', ['page']],
  ['the quiz dealing a context place', L, "        if (!p || !v82Str(p.name) || v82IsContext(p) || v82Fold(v82Str(p.name)) === title) return;", "        if (!p || !v82Str(p.name) || v82Fold(v82Str(p.name)) === title) return;", 'the map quiz deals the must-show places', ['page']],
  ['the quiz dealing the Other towns', L, "      m.places.forEach(function (p, i) {\n        if (!p || !v82Str(p.name) || v82IsContext(p) || ", "      m.places.concat(v82List(m.context)).forEach(function (p, i) {\n        if (!p || !v82Str(p.name) || ", 'the map quiz deals the must-show places', ['page']],
  ['the quiz on the lesson towns alone', L, "  var _v82QPlaces = v56QPlaces;\n  v56QPlaces = function (m) {\n    var prev = _v82QPlaces.apply(this, arguments);\n    try {", "  var _v82QPlaces = v56QPlaces;\n  v56QPlaces = function (m) {\n    var prev = _v82QPlaces.apply(this, arguments);\n    return prev;\n    try {", 'the map quiz deals the must-show places', ['page']],
  ['a sheet named as its region in the quiz', L, "    if (m && m.part && v82Str(m.title)) return v82Str(m.title);\n", '', 'the map quiz deals the must-show places', ['page']],
  ['a wide list', L, "'.wrap .v82-names{columns:2;column-gap:16px;", "'.wrap .v82-names{columns:2;min-width:620px;column-gap:16px;", 'no sideways scroll at 390', ['page']],
  ['the stored level moved', L, "function v82OthersHtml(m) {\n", "function v82OthersHtml(m) {\n  if (typeof applyLevel === 'function') applyLevel('advanced', true);\n", 'over the walk the stored level never moved', ['page']],
  ['a page error', L, "function v82AreasHtml(m) {", "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v82AreasHtml(m) {", 'no page error on the walk', ['page']]
];

D.mutate('check-codex82', run, MUTATIONS, root, 'CODEX82_MUTATION').catch((e) => { console.error(e); process.exit(1); });
