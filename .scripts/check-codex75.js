/* check-codex75: the gate of codex75, The lines he says.

   node .scripts/check-codex75.js [Codex root]
   OOT_SHARED names the shared folder (default C:/Users/zpull/WorldTable/static/shared), whose pack the checks read
   for the served wines; PLAYWRIGHT_MODULE, or the playwright the machine resolves, drives a headless chromium with
   service workers blocked at 390 by 844, the tree served from disk (.scripts/lib/device.cjs). CODEX_SHOTS, when set,
   names a folder for screenshots.

   One check per rule of the layer, each named, and one mutation per check caught by name: the layer wired after
   codex74 with its data file and the worker moved; the voice and the chain's rules; the Champagne closes, no shape
   more than twice in a row; the request roads, every one a served wine of the pack; the grape twenties, 40 to 55
   words; the appellation lines, no name their record or its reading file lacks (a spot test by tokens); every data
   file the build of its sources; the cuvee ladder on the card in the house's order, names only, the card's vintage
   under it, never on a past wine; the request workshops in the Cellar Compass and under The guest says, each road a
   door to its card, no road to a past wine; the appellation lines on the region page beside the chapter; the stored
   level never moved; no page error. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), cp = require('node:child_process');
const D = require(path.join(__dirname, 'lib', 'device.cjs'));
const WRAPMAP = require(path.join(__dirname, 'wrap-map.cjs'));
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
const ok = (o) => JSON.stringify(o).slice(0, 700);
let chromium = null;

const PACK = JSON.parse(fs.readFileSync(path.join(shared, 'packs', 'brennans-new-orleans.v1.oothouse.json'), 'utf8')).house;
const isPast = (x) => /^\s*Past /.test(String((x && x.section) || ''));
const SERVED = {}; PACK.wines.filter((w) => !isPast(w)).forEach((w) => { SERVED[w.id] = w; });
const words = (s) => String(s || '').split(/\s+/).filter(Boolean).length;
const fold = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const load = (text, name) => { const box = {}; new Function('box', text.replace(new RegExp('^var ' + name + ' =', 'm'), 'box.' + name + ' =') + '\n;return box;')(box); return box[name]; };
const REGION_FILES = fs.readdirSync(path.join(root, 'js', 'regions')).filter((f) => f.endsWith('.json')).map((f) => 'js/regions/' + f);
/* the order of a house's ladder, by this gate's own reading of the record */
const ladderOf = (r) => {
  const main = [r.cuvee.name].concat((r.cuvee.forms || []).map((f) => f.name)).filter(Boolean);
  const a = r.also && r.also.name;
  return !a ? main : (r.also.standing === 'before' ? [a].concat(main) : main.concat([a]));
};
/* the shape of a close, its last sentence: a choice of two, a question, or a statement (timing or a pour offer) */
const shapeOf = (sale) => {
  const s = ((String(sale).match(/[^.!?]+[.!?]+\s*$/) || [''])[0]).trim();
  if (/\?$/.test(s) && /, or\b/.test(s)) return 'choice';
  if (/\?$/.test(s)) return 'question';
  if (/\b(time|early|sooner|arrives|first course|with the)\b/i.test(s)) return 'timing';
  return 'offer';
};
/* a whole word of the folded text (its plural too), so a short name never passes inside a longer word */
const holds = (hay, t) => { const k = fold(t).replace(/[^a-z0-9' ]/g, ''); return !!k && new RegExp('(^|[^a-z0-9])' + k + '(e?s)?($|[^a-z0-9])').test(hay); };
const SKIP = new Set(['I', 'I\'d', 'I\'ll', 'I\'m', 'It', 'It\'s', 'Picture', 'Think', 'For', 'With', 'If', 'This', 'That', 'The', 'A', 'And', 'But', 'So', 'When', 'Here', 'Its', 'Your', 'You', 'Try', 'Look', 'Imagine', 'In', 'Since', 'On', 'At', 'Would', 'Shall', 'May', 'Let', 'From', 'To', 'Our', 'Or', 'As', 'Some', 'They', 'There', 'Then', 'Each', 'While', 'Lively', 'Please', 'Both']);
const BUILDS = [
  ['champagne', ['champagne/build-champagne.cjs'], ['js/data-champagne.js']],
  ['grapes', ['grapes/build-grapes.cjs'], ['js/data-grapes-table.js']],
  ['regions', ['regions/build-regions.cjs'], ['js/data-regions.js'].concat(REGION_FILES)],
  ['requests', ['requests/build-requests.cjs'], ['js/data-requests.js']]
];
const BUILT = {};
const built = (name, script) => {
  if (!Object.prototype.hasOwnProperty.call(BUILT, name)) {
    const r = cp.spawnSync(process.execPath, [path.join(root, '.scripts', script), '--check'], { cwd: root, encoding: 'utf8', env: Object.assign({}, process.env, { OOT_SHARED: shared }) });
    BUILT[name] = { pass: r.status === 0, out: ((r.stdout || '') + (r.stderr || '')).trim().split('\n').slice(-2).join(' ') };
  }
  return BUILT[name];
};

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const disk = (rel) => fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null;
  const want = (p) => !parts || parts.indexOf(p) >= 0;

  if (want('static')) {
    const index = read('index.html'), sw = read('sw.js'), src = read('js/codex75.js'), doc = read('CLAUDE.md') || '';
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    check('index.html loads js/data-requests.js then js/codex75.js straight after codex74.js and before boot.js, each once with ?v=',
      index.split('js/codex75.js?v=').length === 2 && index.split('js/data-requests.js?v=').length === 2 && at('data-requests.js') === at('codex74.js') + 1
      && at('codex75.js') === at('data-requests.js') + 1 && at('boot.js') > at('codex75.js'));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    check('sw.js is codex-v141 or later and lists ./js/data-requests.js and ./js/codex75.js after ./js/codex74.js, each once',
      cache >= 141 && sw.split("'./js/codex75.js'").length === 2 && sw.indexOf("'./js/codex75.js'") > sw.indexOf("'./js/codex74.js'") && sw.split("'./js/data-requests.js'").length === 2, 'codex-v' + cache);
    const mine = ['js/codex75.js', '.scripts/check-codex75.js', 'js/data-requests.js'];
    const dashes = mine.map((f) => [f, D.voiceProblems(read(f) || '')]).filter((x) => x[1].length);
    check('codex75.js, its data and its gate: no dash of any spelling', dashes.length === 0, ok(dashes));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''").replace(/\/(?:[^/\\\n]|\\.)+\/[gimsuy]*/g, '//');
    check('codex75.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var _v75\w+ = (\w+);/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      if (!new RegExp("^\\s*if \\(typeof " + m[1] + " === 'function'\\) \\{\\s*$").test(lines[i-1] || '')) unguarded.push(m[1]);
    });
    check('codex75.js edits no earlier layer: every wrapper (' + wraps.length + ') is typeof guarded, the guard on the line above it', wraps.length >= 2 && unguarded.length === 0, unguarded.join(', '));
    const w = (function () { const m = /var V75_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wp = w.split('\n').map(D.voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex75 shows is V75_WORDS\'s, in the voice of the house, with no judging superlative and nobody named',
      w.length > 0 && wp.length === 0 && !/\b(best|finest|greatest|perfect|ultimate|legendary|iconic|superb|noblest|most famous)\b/i.test(w) && !/sommelier/i.test(w), wp.join('; '));
    const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
    check('the edition is documented: CLAUDE.md has the codex75 section, its data file and its gate', /## The lines he says \(codex75/.test(doc) && /data-requests\.js/.test(doc) && /check-codex75/.test(doc));
  }

  if (want('data')) {
    /* the Champagne closes */
    const CH = load(read('js/data-champagne.js'), 'CHAMPAGNE_HOUSES');
    const shapes = CH.houses.map((h) => [h.key, shapeOf(h.table.sale)]);
    let run = 1, worst = 1, where = '';
    for (let i = 1; i < shapes.length; i++) { run = shapes[i][1] === shapes[i-1][1] ? run + 1 : 1; if (run > worst) { worst = run; where = shapes[i][0]; } }
    const shall = CH.houses.filter((h) => /\bShall I\b/.test(h.table.sale)).map((h) => h.key);
    /* 23 to 26 with the three houses codex87 adds after the sheet's (27 December 2026) */
    check('the Champagne closes: 26 houses, no close shape more than twice in a row, no "Shall I"',
      CH.houses.length === 26 && worst <= 2 && shall.length === 0, ok({ worst, where, shall, shapes }));
    /* the request roads */
    const RQ = load(read('js/data-requests.js'), 'CODEX_REQUESTS');
    const roadBad = [];
    (RQ.asks || []).forEach((a) => (a.roads || []).forEach((r) => { if (!SERVED[r.wineId]) roadBad.push(a.id + ' ' + r.wineId); }));
    check('the request roads: 20 asks, every road a served wine of the pack, never a past one', (RQ.asks || []).length === 20 && roadBad.length === 0, ok(roadBad));
    /* the grape twenties */
    const GT = load(read('js/data-grapes-table.js'), 'GRAPE_TABLE');
    const gBad = Object.keys(GT).filter((k) => { const n = words(GT[k].lines && GT[k].lines.s20); return n < 40 || n > 55; }).map((k) => k + ' ' + words(GT[k].lines.s20));
    check('the grape twenties: all 75 at 40 to 55 words', Object.keys(GT).length === 75 && gBad.length === 0, ok(gBad));
    /* the appellation lines, a spot test by tokens */
    let lineN = 0; const aBad = [];
    REGION_FILES.forEach((rel) => {
      const j = JSON.parse(read(rel)), hayFile = fold(JSON.stringify(Object.assign({}, j, { records: null })));
      Object.keys(j.records).forEach((slug) => {
        const a = j.records[slug];
        (a.wines || []).forEach((w) => {
          if (!w.ten && !w.twenty) return;
          lineN++;
          const rest = JSON.parse(JSON.stringify(j.records)); Object.values(rest).forEach((x) => (x.wines || []).forEach((y) => { delete y.ten; delete y.twenty; }));
          const hay = fold(JSON.stringify(rest[slug])), wide = fold(JSON.stringify(rest)) + hayFile;
          const toks = ((w.ten || '') + ' ' + (w.twenty || '')).match(/\b[A-Z][\p{L}'\u2019]+/gu) || [];
          const miss = [...new Set(toks.filter((t) => !SKIP.has(t)).map((t) => t.replace(/['\u2019]s$/, '')).filter((t) => !holds(hay, t) && !holds(wide, t)))];
          if (miss.length) aBad.push(slug + ' ' + w.style + ': ' + miss.join(','));
        });
      });
    });
    check('the appellation lines: 59 or more, each naming nothing its record or its reading file lacks (a spot test by tokens)', lineN >= 59 && aBad.length === 0, ok({ lineN, aBad }));
    /* the data files are the builds of their sources */
    const stale = [];
    BUILDS.forEach(([name, [script], files]) => {
      const b = built(name, script);
      if (!b.pass) stale.push(name + ': ' + b.out);
      files.forEach((f) => { if (read(f) !== disk(f)) stale.push(f + ' is not the build'); });
    });
    check('every data file is the build of its sources: champagne, grapes, regions and requests each --check sound, the served bytes the built ones', stale.length === 0, ok(stale));
  }

  if (parts && parts.every((p) => p === 'static' || p === 'data')) return results;
  if (!chromium) chromium = D.loadPlaywright().chromium;
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const go = async (page, route) => { await page.evaluate((r) => v32Go(r, 'push'), route); await page.waitForTimeout(350); };
  const shot = async (page, name, sel, lift) => {
    if (!shots) return;
    fs.mkdirSync(shots, { recursive: true });
    if (sel) await page.evaluate((s) => { const e = [document.querySelector(s[0]), s[1]]; if (e[0]) { e[0].scrollIntoView({ block: 'start' }); window.scrollBy(0, -e[1]); } }, [sel, lift || 60]);
    await page.screenshot({ path: path.join(shots, name + '.png'), fullPage: false });
  };
  const level = (page) => page.evaluate(() => ({ lv: activeLevel, stored: localStorage.getItem('codexLevel') }));
  const CH = load(read('js/data-champagne.js'), 'CHAMPAGNE_HOUSES');
  const RQ = load(read('js/data-requests.js'), 'CODEX_REQUESTS');
  let before0 = null, after0 = null;
  try {
    const A = await D.device(browser, { root, shared, over, errors });
    const P = A.page;
    before0 = await level(P);
    /* the cuvee ladder */
    const lad = await P.evaluate(() => v28House().wines.filter((w) => !v60IsPast(w)).map((w) => { const L = v75LadderFor(w.id); return L ? { id: w.id, name: w.name, key: L.r.key, at: L.at } : null; }).filter(Boolean));
    const marked = lad.filter((x) => x.at >= 0);
    const drawn = [];
    for (const x of lad) {
      await go(P, { view: 'cellar', arg: x.id });
      drawn.push(await P.evaluate((id) => {
        const s = document.getElementById('v75-ladder'), h = document.getElementById('v28-h');
        if (!s) return { id, none: true };
        let near = false, e = h; for (let i = 0; i < 3 && e; i++) { e = e.nextElementSibling; if (e === s) near = true; }
        return { id, near, house: s.getAttribute('data-house'), rungs: [...s.querySelectorAll('.v75-rung')].map((l) => l.textContent.trim()), names: [...s.querySelectorAll('.v75-rname')].map((l) => l.textContent), mark: [...s.querySelectorAll('.v75-rung')].findIndex((l) => l.classList.contains('v75-this')), open: !!(s.querySelector('details.v75-fold') || {}).open, vint: (document.getElementById('v75-vintage') || {}).textContent || '', text: s.textContent };
      }, x.id));
      if (x.key === 'moet-chandon' && x.at >= 0 && shots && !fs.existsSync(path.join(shots, 'champagne-ladder.png'))) await shot(P, 'champagne-ladder', '#v28-h');
    }
    const ladBad = [];
    drawn.forEach((d) => {
      const x = lad.find((y) => y.id === d.id), r = CH.houses.find((h) => h.key === x.key), w = SERVED[d.id];
      if (d.none) { ladBad.push(d.id + ' not drawn'); return; }
      if (!d.near) ladBad.push(d.id + ' not under the name');
      if (JSON.stringify(d.names) !== JSON.stringify(ladderOf(r))) ladBad.push(d.id + ' order ' + d.names.join(' > '));
      if (d.mark !== x.at) ladBad.push(d.id + ' mark');
      if (d.open !== (x.at >= 0)) ladBad.push(d.id + ' open ' + d.open);
      const rungText = d.rungs.join(' ');
      if (/[$\u00a3\u20ac]|\d/.test(rungText.replace(/\bP[23]\b/g, '').replace(/\b2\d{2}\b/g, ''))) ladBad.push(d.id + ' a figure on a rung: ' + rungText);
      const y = String(w.vintage || '');
      if (/^\d{4}$/.test(y) ? d.vint.indexOf(y) < 0 : !/non vintage/.test(d.vint)) ladBad.push(d.id + ' vintage ' + d.vint);
    });
    check('the cuvee ladder: on 8 or more served cards (the house\'s cuvee cards among them), under the name, in the house\'s order, names only and no price, this bottle marked and open, folded on the house\'s other cards, the card\'s vintage under it',
      lad.length >= 8 && marked.length >= 6 && ladBad.length === 0, ok({ n: lad.length, marked: marked.length, ladBad: ladBad.slice(0, 6) }));
    /* never on a past wine: every past wine, and a ladder wine planted past */
    const past = await P.evaluate((id) => {
      const h = v28House(), o = { past: h.wines.filter(v60IsPast).filter((w) => v28CardHtml(w.id).indexOf('v75-ladder') >= 0).map((w) => w.id) };
      const w = h.wines.find((x) => x.id === id), was = w.section;
      w.section = 'Past wines'; o.planted = v28CardHtml(id).indexOf('v75-ladder') >= 0; w.section = was;
      return o;
    }, (marked[0] || {}).id);
    check('the cuvee ladder is never drawn on a past wine, nor on a ladder wine once it is past', marked.length > 0 && past.past.length === 0 && !past.planted, ok(past));
    /* the request workshops in the Cellar Compass */
    await go(P, { view: 'cellarcompass', arg: 'workshops' });
    const cc = await P.evaluate(() => {
      const s = document.getElementById('v75-requests'), ov = document.querySelector('.v40-overview');
      return { has: !!s, after: !!(s && ov && ov.nextElementSibling === s), asks: s ? s.querySelectorAll('.v75-ask').length : 0, roads: s ? s.querySelectorAll('.v75-road').length : 0, doors: s ? [...s.querySelectorAll('[data-v75="wine"]')].map((b) => b.getAttribute('data-id')) : [] };
    });
    await P.evaluate(() => { const d = document.querySelector('#v75-requests .v75-ask'); if (d) d.open = true; });
    await shot(P, 'workshop', '#v75-requests');
    const roadN = (RQ.asks || []).reduce((s, a) => s + a.roads.length, 0);
    const door = await P.evaluate(async () => {
      const b = document.querySelector('#v75-requests [data-v75="wine"]'); if (!b) return null;
      const id = b.getAttribute('data-id'); b.click(); await new Promise((r) => setTimeout(r, 400));
      return { id, view: S.view, card: !!document.getElementById('v28-card'), arg: (S._v28 && S._v28.open) || '' };
    });
    check('the request workshops are drawn beside the dish workshops in the Cellar Compass, every ask and road, each road a door that opens its card',
      cc.has && cc.after && cc.asks === 20 && cc.roads === roadN && cc.doors.length === roadN && cc.doors.every((id) => SERVED[id]) && door && door.view === 'cellar' && door.card && String(door.arg) === door.id, ok({ cc: Object.assign({}, cc, { doors: cc.doors.length }), roadN, door }));
    /* under The guest says, and no road to a past wine */
    await go(P, { view: 'guestsays' });
    const gs = await P.evaluate(() => { const s = document.getElementById('v75-requests'); return { inside: !!(s && s.closest('#v74-guest')), asks: s ? s.querySelectorAll('.v75-ask').length : 0 }; });
    await shot(P, 'guest-says-requests', '#v75-requests');
    const road = RQ.asks[0].roads[0].wineId, three = RQ.asks.find((a) => a.roads.length === 3);
    const planted = await P.evaluate((ids) => {
      const h = v28House(), keep = {};
      ids.forEach((id) => { const w = h.wines.find((x) => x.id === id); keep[id] = w.section; w.section = 'Past wines'; });
      render();
      return new Promise((res) => setTimeout(() => {
        const s = document.getElementById('v75-requests');
        const o = { has: !!s, doors: s ? [...s.querySelectorAll('[data-v75="wine"]')].map((b) => b.getAttribute('data-id')) : [], asks: s ? s.querySelectorAll('.v75-ask').length : 0 };
        ids.forEach((id) => { h.wines.find((x) => x.id === id).section = keep[id]; });
        render();
        res(o);
      }, 400));
    }, [road, three.roads[0].wineId]);
    check('under The guest says the same workshops; a road to a wine gone past is left out, and an ask left with one road leaves whole',
      gs.inside && gs.asks === 20 && planted.has && planted.doors.indexOf(road) < 0 && planted.doors.indexOf(three.roads[0].wineId) < 0 && planted.asks === 19, ok({ gs, planted: { asks: planted.asks, n: planted.doors.length } }));
    /* the appellation lines on the region page */
    const slug = 'alsace';
    const want = JSON.parse(read('js/regions/france.json')).records[slug].wines.filter((w) => w.ten && w.twenty);
    await go(P, { view: 'region', arg: slug });
    await P.waitForFunction(() => !!document.getElementById('v75-lines'), null, { timeout: 15000 }).catch(() => 0);
    const rg = await P.evaluate(() => {
      const s = document.getElementById('v75-lines'), ch = document.getElementById('v69-chapter');
      return { has: !!s, beside: !!(s && ch && ch.nextElementSibling === s), tens: s ? [...s.querySelectorAll('.v75-ten')].map((p) => p.textContent) : [], twenties: s ? [...s.querySelectorAll('.v75-twenty p')].map((p) => p.textContent) : [], folded: s ? [...s.querySelectorAll('.v75-twenty')].every((d) => !d.open) : false };
    });
    await P.evaluate(() => { const d = document.querySelector('#v75-lines .v75-twenty'); if (d) d.open = true; });
    await shot(P, 'region-lines', '#v75-lines', 240);
    check('the appellation lines on the region page: beside codex69\'s chapter, each ten in view and its twenty folded, as the reading gives them',
      want.length > 0 && rg.has && rg.beside && rg.folded && JSON.stringify(rg.tens) === JSON.stringify(want.map((w) => w.ten)) && JSON.stringify(rg.twenties) === JSON.stringify(want.map((w) => w.twenty)), ok({ want: want.length, rg: { has: rg.has, beside: rg.beside, n: rg.tens.length, folded: rg.folded } }));
    /* a grape page, for the walk */
    if (shots) { await go(P, { view: 'grape', arg: 'albarino' }); await P.evaluate(() => { const t = document.querySelector('.v57-twenty'); if (t) { let d = t.closest('details'); while (d) { d.open = true; d = d.parentElement && d.parentElement.closest('details'); } } }); await shot(P, 'grape-page', '.v57-twenty', 200); }
    after0 = await level(P);
    await A.context.close();
    check('over the walk the stored level never moved', before0 && after0 && before0.stored === 'intro' && after0.lv === before0.lv && after0.stored === before0.stored, ok({ before0, after0 }));
  } finally {
    await browser.close();
  }
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const L = 'js/codex75.js';
const GT_TEXT = fs.readFileSync(path.join(root, 'js', 'data-grapes-table.js'), 'utf8');
const S20 = (GT_TEXT.match(/"s20":"((?:[^"\\]|\\.)*)"/) || [])[1] || 'no s20';
const MUTATIONS = [
  ['the tag left out of index.html', 'index.html', '<script src="js/codex75.js?v=1"></script>\n', '', 'index.html loads js/data-requests.js then js/codex75.js', ['static']],
  ['the data file left out of index.html', 'index.html', '<script src="js/data-requests.js?v=1"></script>\n', '', 'index.html loads js/data-requests.js then js/codex75.js', ['static']],
  ['the worker left at codex-v140', 'sw.js', "const CACHE = 'codex-v154';", "const CACHE = 'codex-v140';", 'sw.js is codex-v141 or later', ['static']],
  ['the data file left out of the worker', 'sw.js', "  './js/data-requests.js',\n", '', 'sw.js is codex-v141 or later', ['static']],
  ['a dash in the words', L, "  reqSay: 'Say it',", "  reqSay: 'Say " + String.fromCharCode(0x2014) + " it',", 'codex75.js, its data and its gate', ['static']],
  ['a let in the layer', L, "var V75 = { map: null, mapFor: null };", "let V75 = { map: null, mapFor: null };", 'codex75.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof render === 'function') {\n  var _v75Render", "if (true) {\n  var _v75Render", 'codex75.js edits no earlier layer', ['static']],
  ['a superlative in the words', L, "  linesH: 'Say it at the table',", "  linesH: 'The finest lines',", 'every word codex75 shows', ['static']],
  ['a wrapper added without the map', L, "if (typeof render === 'function') {\n  var _v75Render", "if (typeof v29Close === 'function') {\n  var _v75Close = v29Close;\n  v29Close = function () { return _v75Close.apply(this, arguments); };\n}\nif (typeof render === 'function') {\n  var _v75Render", 'the wrap map', ['static']],
  ['the edition left undocumented', 'CLAUDE.md', '## The lines he says (codex75', '## The lines (codex75', 'the edition is documented', ['static']],
  ['a close shape three times in a row', 'js/data-champagne.js', 'I can open a bottle and pour it round the table for you.', 'Would you like it now, or with your fish?', 'the Champagne closes', ['data']],
  ['a close that asks Shall I', 'js/data-champagne.js', 'What are you starting with today?', 'Shall I bring it now?', 'the Champagne closes', ['data']],
  ['a workshop road to a past wine', 'js/data-requests.js', '"wineId": "w-cw8fjt2q"', '"wineId": "' + ((PACK.wines.find(isPast) || {}).id || 'w-none') + '"', 'the request roads', ['data']],
  ['a grape twenty under 40 words', 'js/data-grapes-table.js', '"s20":"' + S20 + '"', '"s20":"Albarino is dry and salty, for your oysters."', 'the grape twenties', ['data']],
  ['an appellation line naming a place its record lacks', 'js/regions/france.json', 'foothills of the Vosges mountains', 'foothills of the Andes', 'the appellation lines', ['data']],
  ['a data file out of date with its build', 'js/data-requests.js', '"ask": "Something like Sancerre, but richer."', '"ask": "Something like Sancerre."', 'every data file is the build', ['data']],
  ['a ladder out of order', L, "  var out = (a && also.standing === 'before') ? [a].concat(main) : (a ? main.concat([a]) : main);", "  var out = (a && also.standing === 'before') ? main.concat([a]) : (a ? [a].concat(main) : main.slice().reverse());", 'the cuvee ladder: on 8', ['page']],
  ['a ladder with a price', L, "<span class=\"v75-rname\">' + v75Esc(n) + '</span>'", "<span class=\"v75-rname\">' + v75Esc(n) + ' $' + v75Esc(L.w.price || 100) + '</span>'", 'the cuvee ladder: on 8', ['page']],
  ['the ladder without the card\'s vintage', L, "    + '<p class=\"v75-vintage\" id=\"v75-vintage\">' + v75Esc(/^\\d{4}$/.test(y) ? v75W('ladderVintage', { y: y }) : v75W('ladderNV')) + '</p>'\n", '', 'the cuvee ladder: on 8', ['page']],
  ['a ladder on a past wine', L, "  if (!w || v75Past(w)) return null;\n  var hit", "  if (!w) return null;\n  var hit", 'the cuvee ladder is never drawn on a past wine', ['page']],
  ['the workshops left off the Cellar Compass', L, "  if (S.view === 'cellarcompass') { try { v75CompassWorkshops(root); } catch (e) { } }", '', 'the request workshops are drawn', ['page']],
  ['a road with no door', L, "    if (typeof v32Go === 'function') v32Go({ view: 'cellar', arg: id }, 'push');", '', 'the request workshops are drawn', ['page']],
  ['the workshops left off The guest says', L, "  if (S.view === 'guestsays') { try { v75GuestSays(root); } catch (e) { } }", '', 'under The guest says', ['page']],
  ['a road to a past wine drawn', L, "return r && v75Str(r.wineId) && v75Served(r.wineId);", "return r && v75Str(r.wineId);", 'under The guest says', ['page']],
  ['the appellation lines left off the region page', L, "    if (slug) { try { v75RegionPage(root, slug); } catch (e) { } }", '', 'the appellation lines on the region page', ['page']],
  ['the twenty shown open', L, "'<details class=\"v75-twenty\"><summary>'", "'<details open class=\"v75-twenty\"><summary>'", 'the appellation lines on the region page', ['page']],
  ['the stored level moved', L, "function v75Click(ev) {\n  var t = ev && ev.target;", "function v75Click(ev) {\n  if (typeof applyLevel === 'function') applyLevel('certified', true);\n  var t = ev && ev.target;", 'over the walk the stored level never moved', ['page']],
  ['a page error', L, "function v75Click(ev) {", "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v75Click(ev) {", 'no page error on the walk', ['page']]
];

D.mutate('check-codex75', run, MUTATIONS, root, 'CODEX75_MUTATION').catch((e) => { console.error(e); process.exit(1); });
