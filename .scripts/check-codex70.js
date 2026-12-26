/* check-codex70: the gate of codex70, the syllabus and the subject as a step.

   node .scripts/check-codex70.js [Codex root]
   OOT_SHARED names the shared folder (default C:/Users/zpull/WorldTable/static/shared); PLAYWRIGHT_MODULE, or the
   playwright the machine resolves, drives a headless chromium with service workers blocked at 390 by 844, the tree
   served from disk (.scripts/lib/device.cjs). CODEX_SHOTS, when set, names a folder for screenshots. The sitting card
   has its own gate, .scripts/check-sitting.js.

   One check per rule of the layer, each named, and one mutation per check: the layer and its data wired after
   codex69, the worker moved; the voice and the chain's rules; the syllabus file the build's own; the measured counts;
   the cards (every old id kept, a split card's first half keeping its id, the Introductory rows under new ids); the
   hand checked producers; each of the 44 subject pages a step with one Study button; the ticks read from the records;
   Study dealing the first part not done with the stored level never moved; the subject's deck; Home's line and the
   pages drawn cold; the threads on CMS, Beyond the guide apart. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const D = require(path.join(__dirname, 'lib', 'device.cjs'));
const WRAPMAP = require(path.join(__dirname, 'wrap-map.cjs'));
const BUILD = require(path.join(__dirname, 'build-syllabus.cjs'));
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
const ok = (o) => JSON.stringify(o).slice(0, 700);
let chromium = null;

function evalVar(text, name) {
  const ctx = {}; vm.createContext(ctx);
  try { vm.runInContext(String(text || '').replace(/^(const|let) /gm, 'var ') + '\n;this.__out = ' + name + ';', ctx); } catch (e) { return null; }
  return ctx.__out;
}

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const want = (p) => !parts || parts.indexOf(p) >= 0;

  if (want('static')) {
    const index = read('index.html'), sw = read('sw.js'), src = read('js/codex70.js');
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    check('index.html loads js/data-syllabus.js and js/codex70.js once with ?v=, straight after codex69.js and before boot.js',
      index.split('js/codex70.js?v=').length === 2 && index.split('js/data-syllabus.js?v=').length === 2 && at('data-syllabus.js') === at('codex69.js') + 1 && at('codex70.js') === at('codex69.js') + 2 && at('boot.js') > at('codex70.js'));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    const swAt = (f) => sw.indexOf("'./js/" + f + "'");
    check('sw.js is codex-v136 or later and lists ./js/data-syllabus.js and ./js/codex70.js once, after ./js/codex69.js',
      cache >= 136 && sw.split("'./js/codex70.js'").length === 2 && sw.split("'./js/data-syllabus.js'").length === 2 && swAt('data-syllabus.js') > swAt('codex69.js') && swAt('codex70.js') > swAt('data-syllabus.js'), 'codex-v' + cache);
    const mine = ['js/codex70.js', 'js/data-syllabus.js', '.scripts/build-syllabus.cjs', '.scripts/check-codex70.js', '.scripts/check-sitting.js', '.scripts/lib/device.cjs'];
    const dashes = mine.map((f) => [f, D.voiceProblems(read(f) || '')]).filter((x) => x[1].length);
    check('codex70.js, its build, its data and its gates: no dash of any spelling', dashes.length === 0, ok(dashes));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''");
    check('codex70.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var _v70\w+ = (\w+);/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      if (!new RegExp("^\\s*if \\(typeof " + m[1] + " === 'function'\\) \\{\\s*$").test(lines[i-1] || '')) unguarded.push(m[1]);
    });
    check('codex70.js edits no earlier layer: every wrapper (' + wraps.length + ') is typeof guarded, the guard on the line above it', wraps.length >= 1 && unguarded.length === 0, unguarded.join(', '));
    const words = (function () { const m = /var V70_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wordProblems = words.split('\n').map(D.voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex70 shows is V70_WORDS\'s, in the voice of the house', words.length > 0 && wordProblems.length === 0 && !/\b(best|finest|greatest|perfect|ultimate|legendary|iconic)\b/i.test(words) && !/\bready\b|countdown/i.test(words), wordProblems.join('; '));
    const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
  }

  if (want('data')) {
    const text = read('js/data-syllabus.js') || '';
    let fresh = '';
    try { fresh = BUILD.build().text; } catch (e) { fresh = 'the build failed: ' + e.message; }
    check('the syllabus file is its build\'s own (node .scripts/build-syllabus.cjs --check)', text === fresh, 'stale');
    const Y = evalVar(text, 'CODEX_SYLLABUS') || { subjects: [], threads: [], meta: {} };
    const CMS = evalVar(read('js/data-cms.js'), 'CMS') || { subjects: [] };
    const J = evalVar(read('js/data-join.js'), 'CODEX_JOIN') || { keys: [], ambiguous: [] };
    const theory = new Set();
    Y.subjects.forEach((s) => { s.questions.forEach((id) => theory.add(id)); s.court.forEach((id) => theory.add(id)); });
    Y.threads.forEach((t) => { if (!t.apart) t.questions.forEach((id) => theory.add(id)); });
    const intro = [].concat(...Y.subjects.map((s) => s.cards.filter((c) => /\/i\d+$/.test(c[0]))));
    const counts = { subjects: Y.subjects.length, threads: Y.threads.map((t) => t.name + ':' + t.questions.length + (t.apart ? ':apart' : '')), theory: theory.size, intro: intro.length };
    check('the measured counts: 44 subjects, 4 threads of 129, 68, 51 and 24 questions with Beyond the guide apart, 1,660 distinct Certified questions, 202 Introductory rows as cards',
      counts.subjects === 44 && counts.threads.join() === 'Service and the sale:129,Producers and vintages:68,Ladders and labels:51,Beyond the guide:24:apart' && counts.theory === 1660 && counts.intro === 202, ok(counts));
    /* every card codex53 drew keeps its id; a split card keeps its id on the first half */
    const lost = [], badSplit = [];
    let splits = 0;
    CMS.subjects.forEach((s) => {
      const y = Y.subjects.find((x) => x.id === s.id);
      const ids = new Map((y ? y.cards : []).map((c) => [c[0], c]));
      s.rows.forEach((r, i) => {
        if (!String(r.topic || '').trim() || !String(r.certified || '').trim()) return;
        const id = 'cms:' + s.id + '/' + i;
        if (!ids.has(id)) lost.push(id);
      });
      (y ? y.cards : []).forEach((c) => {
        if (!/d$/.test(c[0])) return;
        splits++;
        const base = ids.get(c[0].slice(0, -1));
        if (!base || !base[2] || !c[2] || base[1] !== c[1]) badSplit.push(c[0]);
      });
    });
    const wrongSplit = [];
    Y.subjects.forEach((y) => y.cards.forEach((c) => { if (/d$/.test(c[0])) return; const twin = y.cards.find((x) => x[0] === c[0] + 'd'); const raw = CMS.subjects.find((s) => s.id === y.id); if (!raw) return; const i = Number((/\/i?(\d+)$/.exec(c[0]) || [])[1]); const row = raw.rows[i]; if (!row) { wrongSplit.push(c[0]); return; } const cell = /\/i\d+$/.test(c[0]) ? row.intro : row.certified; if (BUILD.split(cell).length === 2 && !twin) wrongSplit.push(c[0]); }));
    check('the cards: every card codex53 gave an id keeps it, a split card keeps its id on the first half and its directive takes the id with d, the Introductory rows under new ids',
      lost.length === 0 && badSplit.length === 0 && wrongSplit.length === 0 && splits === 17 && intro.every((c) => c[3] === 'i'), ok({ lost: lost.slice(0, 5), badSplit, wrongSplit: wrongSplit.slice(0, 5), splits }));
    const keys = new Set(J.keys.map((k) => k[0]));
    const fold = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
    const amb = new Set((J.ambiguous || []).map(fold));
    const badProd = [];
    let nProd = 0;
    Y.subjects.forEach((s) => { const seen = new Set(); s.producers.forEach((p) => { nProd++; if (!keys.has(p[1]) || seen.has(p[1]) || (amb.has(fold(p[0])) && !['Drouhin'].includes(p[0]))) badProd.push(s.id + ':' + p.join('=')); seen.add(p[1]); }); });
    check('hand checked producers: every producer a subject names is a key of the join, once a subject, never an ambiguous word unchecked',
      badProd.length === 0 && nProd === 153, ok({ badProd, nProd }));
  }

  if (parts && parts.every((p) => p === 'static' || p === 'data')) return results;
  if (!chromium) chromium = D.loadPlaywright().chromium;
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const go = async (page, hash) => { await page.evaluate((h) => v32Go(v32Parse(h), 'push'), hash); await page.waitForTimeout(200); };
  const shot = async (page, name, sel) => {
    if (!shots) return;
    fs.mkdirSync(shots, { recursive: true });
    if (sel) await page.evaluate((s) => { const e = document.querySelector(s); if (e) { e.scrollIntoView({ block: 'start' }); window.scrollBy(0, -60); } }, sel);
    await page.screenshot({ path: path.join(shots, name + '.png'), fullPage: false });
  };
  try {
    if (want('page')) {
      const A = await D.device(browser, { root, shared, over, errors });
      const P = A.page;
      const ids = await P.evaluate(() => CODEX_SYLLABUS.subjects.map((s) => s.id));
      const pages = [];
      for (const id of ids) {
        await go(P, '#/v/cmssubject/' + id);
        pages.push(await P.evaluate((sid) => {
          const vis = (n) => n.checkVisibility ? n.checkVisibility() : n.getClientRects().length > 0;
          const step = document.getElementById('v70-step');
          const studies = [...document.querySelectorAll('#view #v70-study')].filter(vis).length;
          const drills = [...document.querySelectorAll('#view button')].filter((b) => vis(b) && /^Drill this subject/.test(b.textContent.trim())).length;
          const nav = document.querySelector('#view .v53-steps');
          return { sid, step: !!step && step.getAttribute('data-subject') === sid, parts: step ? step.querySelectorAll('.v70-part').length : 0, studies, drills, nav: nav ? vis(nav) : false, more: !!document.querySelector('#view #v70-more #v53-sec-drill') };
        }, id));
      }
      await go(P, '#/v/cmssubject/burgundy');
      await shot(P, 'subject-burgundy-fresh', '#v70-step');
      const badPages = pages.filter((p) => !p.step || p.parts < 1 || p.parts > 6 || p.studies !== 1 || p.drills !== 0 || p.nav || !p.more);
      check('each of the 44 subject pages is a step: up to six parts, exactly one Study button in sight, codex53\'s chips hidden and its drill folded under More ways to study',
        pages.length === 44 && badPages.length === 0, ok(badPages.slice(0, 4)));
      /* Study, then a thread: the level never moves */
      const before = await P.evaluate(() => ({ lv: activeLevel, stored: localStorage.getItem('codexLevel') }));
      const first = await P.evaluate(() => { const b = document.getElementById('v70-study'); const part = b.getAttribute('data-part'); b.click(); return { part, deck: S._v32run ? S._v32run.deckId : '', view: S.view }; });
      await P.waitForTimeout(250);
      await go(P, '#/v/cms');
      await shot(P, 'cms-threads', '#v70-threads');
      const threads = await P.evaluate(() => ({ counted: [...document.querySelectorAll('#view #v70-threads button[data-thread]')].map((b) => b.getAttribute('data-thread')), apart: [...document.querySelectorAll('#view #v70-apart button[data-thread]')].map((b) => b.getAttribute('data-thread')) }));
      check('the threads on CMS: three counted after the subjects, Beyond the guide shown apart',
        threads.counted.join() === 'service,producers,labels' && threads.apart.join() === 'beyond', ok(threads));
      const thread = await P.evaluate(() => {
        const b = document.querySelector('#view #v70-threads button[data-thread="service"]');
        if (b) b.click();
        const pool = S.pool || [];
        const want = new Set(CODEX_SYLLABUS.threads.find((t) => t.key === 'service').questions);
        return { view: S.view, n: pool.length, all: pool.every((q) => want.has(q.id)), bare: pool.every((q) => typeof V51_KEYS !== 'undefined' && V51_KEYS.get(q) === q.id), lv: activeLevel, stored: localStorage.getItem('codexLevel') };
      });
      check('Study deals the first part not done and a thread deals at Village keyed bare, the stored level never moved',
        first.part === 'cards' && first.deck === 'cms:burgundy' && thread.view === 'quiz' && thread.n === 20 && thread.all && thread.bare && thread.lv === before.lv && thread.stored === before.stored && before.stored === 'intro', ok({ before, first, thread }));
      const deck = await P.evaluate(() => { const d = v32DeckDef('cms:burgundy'); const y = CODEX_SYLLABUS.subjects.find((s) => s.id === 'burgundy'); return { n: d.cards.length, want: y.cards.length, i3: d.cards.filter((c) => c.id === 'cms:burgundy/i3' || c.id === 'cms:burgundy/i3d').map((c) => c.label), ids: d.cards.every((c, i) => c.id === y.cards[i][0]) }; });
      check('the subject\'s deck holds the syllabus file\'s cards, an Introductory row labelled with the course',
        deck.n === deck.want && deck.n === 22 && deck.ids && deck.i3.length === 2 && deck.i3.every((l) => /Introductory course/.test(l)), ok(deck));
      /* the chapter and the producers through Study, at stored level intro: the level held, nothing ticked unseen */
      await go(P, '#/v/cmssubject/burgundy');
      const note = await P.evaluate(() => {
        const vis = (n) => n.checkVisibility ? n.checkVisibility() : n.getClientRects().length > 0;
        const more = document.querySelector('#view #v70-more');
        if (more) { more.open = true; more.querySelectorAll('details').forEach((x) => { x.open = true; }); more.querySelectorAll('[hidden]').forEach((x) => { if (!x.matches('p')) x.hidden = false; }); }
        const ps = more ? [...more.querySelectorAll('p')].filter(vis).map((x) => x.textContent) : [];
        return { stale: ps.filter((t) => /Certified cells|R\u00e9gionale/.test(t)), line: ps.some((t) => /Introductory rows/.test(t)) };
      });
      check('More ways to study says only what is true: codex53\'s Certified cells note and its level line hidden, one true line drawn',
        note.stale.length === 0 && note.line, ok(note));
      await go(P, '#/v/cmssubject/burgundy');
      const chap = await P.evaluate(() => {
        v70Study('burgundy', 'producers');
        const prod = !!v70Sit().read.producers.burgundy;
        v70Study('burgundy', 'chapter');
        return { lv: activeLevel, stored: localStorage.getItem('codexLevel'), prod };
      });
      await P.waitForTimeout(250);
      check('Study on the chapter and the producers at stored level intro: the level never moved, the producers not ticked unopened',
        chap.lv === 'intro' && chap.stored === 'intro' && !chap.prod, ok(chap));
      await A.context.close();

      /* the ticks, on a seeded device */
      const B = await D.device(browser, { root, shared, over, errors });
      const Q = B.page;
      await Q.evaluate(() => {
        const y = CODEX_SYLLABUS.subjects.find((s) => s.id === 'burgundy');
        y.questions.forEach((id) => { ST.q[id] = { c: 2, w: 0, s: 2 }; });
        v70Sit().read.chapter.burgundy = '2026-12-21';
        stSave();
        v39MarkRead('burgundy'); v39MarkRead('beaujolais');
      });
      await go(Q, '#/v/cmssubject/burgundy');
      const ticks = await Q.evaluate(() => ({ parts: [...document.querySelectorAll('#view .v70-part')].map((p) => p.getAttribute('data-part') + ':' + p.getAttribute('data-done')), study: document.getElementById('v70-study').getAttribute('data-part'), line: (document.querySelector('#view #v70-step .v32-line') || {}).textContent }));
      await shot(Q, 'subject-burgundy-seeded', '#v70-step');
      check('the ticks read the records: on a seeded device Burgundy\'s chapter, regions and Village questions ticked, the rest not, and Study names the cards',
        ticks.parts.join() === 'cards:0,chapter:1,regions:1,village:1,court:0,producers:0' && ticks.study === 'cards' && ticks.line === '3 of 6 parts done.', ok(ticks));
      await B.context.close();
    }
    if (want('cold')) {
      const cold = [];
      for (const h of ['#/v/cms', '#/v/cmssubject/rioja', '#/']) {
        const C = await D.device(browser, { root, shared, over, errors, hash: h });
        await C.page.waitForTimeout(400);
        cold.push(await C.page.evaluate(() => ({ view: S.view, sit: document.querySelectorAll('#view #v70-sit').length, step: document.querySelectorAll('#view #v70-step').length, home: document.querySelectorAll('#view #v70-home').length })));
        if (S_isHome(h)) {
          await C.page.evaluate(() => { const b = document.querySelector('#view #v70-home button'); if (b) b.click(); });
          await C.page.waitForTimeout(250);
          cold.push(await C.page.evaluate(() => ({ view: S.view, sit: document.querySelectorAll('#view #v70-sit').length })));
        }
        await C.context.close();
      }
      check('Home\'s line opens CMS, and CMS, a subject page and Home drawn cold keep the card, the step and the line',
        cold[0].view === 'cms' && cold[0].sit === 1 && cold[1].view === 'cmssubject' && cold[1].step === 1 && cold[2].view === 'home' && cold[2].home === 1 && cold[3] && cold[3].view === 'cms' && cold[3].sit === 1, ok(cold));
    }
  } finally {
    await browser.close();
  }
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}
function S_isHome(h) { return h === '#/'; }

const L = 'js/codex70.js', Y = 'js/data-syllabus.js';
const MUTATIONS = [
  ['the tag left out of index.html', 'index.html', '<script src="js/codex70.js?v=1"></script>\n', '', 'index.html loads js/data-syllabus.js and js/codex70.js', ['static']],
  ['the worker left at codex-v135', 'sw.js', "const CACHE = 'codex-v150';", "const CACHE = 'codex-v135';", 'sw.js is codex-v136 or later', ['static']],
  ['a dash in the words', L, "  sitH: 'The sitting',", "  sitH: 'The sitting " + String.fromCharCode(0x2014) + " now',", 'codex70.js, its build, its data and its gates: no dash', ['static']],
  ['a let in the layer', L, "var V70_STATES = ['none', 'thin', 'below', 'at'];", "let V70_STATES = ['none', 'thin', 'below', 'at'];", 'codex70.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof render === 'function') {\n  var _v70Render", "if (true) {\n  var _v70Render", 'codex70.js edits no earlier layer', ['static']],
  ['a judging word', L, "  study: 'Study',", "  study: 'The ultimate study',", 'every word codex70 shows', ['static']],
  ['a wrapper added without the map', L, "if (typeof render === 'function') {\n  var _v70Render", "if (typeof v29Close === 'function') {\n  var _v70Close = v29Close;\n  v29Close = function () { return _v70Close.apply(this, arguments); };\n}\nif (typeof render === 'function') {\n  var _v70Render", 'the wrap map', ['static']],
  ['the syllabus file out of date with its build', Y, '"Factor 2: Climate, Terms"', '"Factor 2: Climate and its terms"', 'the syllabus file is its build\'s own', ['data']],
  ['a question gone from a thread', Y, '"cats":["Service & Hospitality","Food & Pairing"],"apart":false,"questions":["', '"cats":["Service & Hospitality","Food & Pairing"],"apart":false,"questions":["x",', 'the measured counts', ['data']],
  ['a split card losing its id', Y, '"cms:bordeaux/5",', '"cms:bordeaux/5a",', 'the cards: every card codex53 gave an id keeps it', ['data']],
  ['a producer to no key', Y, '["Domaine Leflaive","leflaive"]', '["Domaine Leflaive","leflaive-no-such-key"]', 'hand checked producers', ['data']],
  ['a subject with no Study button', L, 'class="btn gold" id="v70-study"', 'class="btn gold" hidden id="v70-study"', 'each of the 44 subject pages is a step', ['page']],
  ['the stored level moved', L, "  if (!pool.length) { if (typeof toast === 'function') toast(v70W('noThread')); return false; }", "  if (!pool.length) { if (typeof toast === 'function') toast(v70W('noThread')); return false; }\n  if (typeof applyLevel === 'function') applyLevel('certified', true);", 'Study deals the first part not done', ['page']],
  ['the deck left as codex53 drew it', L, "    if (!d || !v70List(d.cards).length) return _v70RowCards.apply(this, arguments);", "    return _v70RowCards.apply(this, arguments);", 'the subject\'s deck holds the syllabus file\'s cards', ['page']],
  ['Beyond the guide counted with the threads', L, "filter(function (t) { return !t.apart; }), apart =", "filter(function (t) { return true; }), apart =", 'the threads on CMS', ['page']],
  ['the chapter opened at another level', L, "if (lv && btns[i].getAttribute('data-lv') === lv) return btns[i];", "if (/the Village chapter/.test(btns[i].textContent)) return btns[i];", 'Study on the chapter and the producers', ['page']],
  ['the producers ticked by Study', L, "  if (part === 'producers') {\n    var fold", "  if (part === 'producers') {\n    v70MarkRead('producers', sid);\n    var fold", 'Study on the chapter and the producers', ['page']],
  ['codex53\'s drill note left showing', L, "    Array.prototype.forEach.call(drill.querySelectorAll('p'), function (x) { x.hidden = true; x.style.display = 'none'; });\n", '', 'More ways to study says only what is true', ['page']],
  ['a tick not read from the records', L, "done: !!sit.read.chapter[sid] });", "done: false });", 'the ticks read the records', ['page']],
  ['Home without its line', L, "  if (view === 'home') { try { v70Home(root); } catch (e) { } }", "", 'Home\'s line opens CMS', ['cold']],
  ['a page error', L, "function v70Click(ev) {", "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v70Click(ev) {", 'no page error on the walk', ['cold']]
];

D.mutate('check-codex70', run, MUTATIONS, root, 'CODEX70_MUTATION').catch((e) => { console.error(e); process.exit(1); });
