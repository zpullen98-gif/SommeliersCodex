/* check-codex84: the gate of codex84, the region questions.

   node .scripts/check-codex84.js [Codex root]
   OOT_SHARED names the shared folder (default C:/Users/zpull/WorldTable/static/shared). PLAYWRIGHT_MODULE, or the
   playwright the machine resolves, drives a headless chromium with service workers blocked at 390 by 844, the tree
   served from disk (.scripts/lib/device.cjs). CODEX_SHOTS, when set, names a folder for the walk's screenshots. The
   published layers and the regions as they stood are read from master at d288ba4 (git).

   One check per rule of the edition, each named, and one mutation or more per check caught by name: the layer wired
   after codex83 and the worker moved; its voice; the published layers untouched; REGIONS the build of its fragments;
   one right answer to every question; the old ids kept; the twelve at 15 to 25; the guest file its build's own; a
   subject to every guest question; the house rules in the new words; on the page, the region drills and the Atlas
   pool dealing the new questions, the subject page's deck, The guest says, the session's pool, no guest question
   toward the Theory bar, one front one answer, no sideways scroll, the stored level never moved and no page error.
   No dash of any spelling in this file. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), os = require('node:os'), cp = require('node:child_process'), vm = require('node:vm');
const D = require(path.join(__dirname, 'lib', 'device.cjs'));
const WRAPMAP = require(path.join(__dirname, 'wrap-map.cjs'));
const BR = require(path.join(__dirname, 'regions', 'build-regions.cjs'));
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
const ok = (o) => JSON.stringify(o).slice(0, 700);
const RANK = /\b(best|finest|greatest|great|legendary|iconic|classic|outstanding|exceptional|superb|benchmark|cult|elegant|elegance|renowned|world class|unrivalled|unmatched)\b/i;
const SIGNS = /[\u00b0%$\u00a3\u20ac]/;
let chromium = null;

const BASE = 'd288ba4';
const PUBLISHED = ['js/codex27.js', 'js/codex39.js', 'js/codex56.js', 'js/codex70.js', 'js/codex73.js', 'js/codex74.js', 'js/codex83.js', 'js/data-cms.js', 'js/data-syllabus.js'];
const GC = '.scripts/guest-court';
const fold = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const git = (rel) => { try { return cp.execFileSync('git', ['-C', root, 'show', BASE + ':' + rel], { encoding: 'utf8', maxBuffer: 1 << 28 }); } catch (e) { return null; } };
const gitChanged = (dir) => { try { return cp.execFileSync('git', ['-C', root, 'diff', '--name-only', BASE, dir], { encoding: 'utf8' }).split('\n').filter(Boolean); } catch (e) { return []; } };
const load = (text, name) => { const c = {}; vm.createContext(c); vm.runInContext(String(text) + '\n;this.__v = ' + name + ';', c); return c.__v; };

/* The guest build, run on a scratch root holding the gate's copies of the files it reads. */
function guestBuild(read) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'v84-'));
  const put = (rel) => { fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true }); fs.writeFileSync(path.join(dir, rel), read(rel) || ''); };
  try {
    [GC + '/build-guest-court.cjs', GC + '/questions.json', 'js/data-cms.js', 'js/data-syllabus.js', 'js/data-guest-court.js'].forEach(put);
    const r = cp.spawnSync(process.execPath, [path.join(dir, GC, 'build-guest-court.cjs'), '--check'], { encoding: 'utf8' });
    return { status: r.status, said: ((r.stdout || '') + (r.stderr || '')).trim().split('\n').slice(-3).join(' / ') };
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}
/* one right answer: four options, none twice, the answer one of them, an explanation that teaches; a short answer
   question its answer among those it accepts */
function oneRight(q) {
  if (q.sa) return !!String(q.ans || '').trim() && (q.accept || []).map(fold).indexOf(fold(q.ans)) >= 0 && String(q.exp || '').length > 40 && !q.opts;
  const o = Array.isArray(q.opts) ? q.opts.map(fold) : [];
  return o.length === 4 && new Set(o).size === 4 && o.every(Boolean) && Number.isInteger(q.a) && q.a >= 0 && q.a < 4 && String(q.exp || '').length > 40;
}

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const want = (p) => !parts || parts.indexOf(p) >= 0;
  const src = read('js/codex84.js') || '';
  let GQ = [], RG = { regions: [] }, OLD = { regions: [] };
  try { GQ = load(read('js/data-guest-court.js'), 'GUEST_COURT') || []; } catch (e) { GQ = []; }
  try { RG = load(read('js/data-regions.js'), 'REGIONS'); } catch (e) { RG = { regions: [] }; }
  try { OLD = load(git('js/data-regions.js'), 'REGIONS'); } catch (e) { OLD = { regions: [] }; }
  const TWELVE = (JSON.parse(read('.scripts/regions/twelve-7g.json') || '{}').twelve) || [];

  if (want('static')) {
    const index = read('index.html'), sw = read('sw.js'), doc = read('CLAUDE.md') || '';
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    check('index.html loads js/data-guest-court.js and js/codex84.js straight after codex83.js and before boot.js, once each with ?v=1',
      index.split('js/data-guest-court.js?v=1"').length === 2 && index.split('js/codex84.js?v=1"').length === 2 && at('data-guest-court.js') === at('codex83.js') + 1 && at('codex84.js') === at('data-guest-court.js') + 1 && at('boot.js') > at('codex84.js'), ok(scripts.slice(-5)));
    const asset = (f) => sw.indexOf("'./js/" + f + "'");
    check('sw.js lists ./js/data-guest-court.js and ./js/codex84.js after ./js/codex83.js and before ./js/boot.js, once each',
      sw.split("'./js/data-guest-court.js'").length === 2 && sw.split("'./js/codex84.js'").length === 2 && asset('data-guest-court.js') > asset('codex83.js') && asset('codex84.js') > asset('data-guest-court.js') && asset('boot.js') > asset('codex84.js'));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    check('sw.js CACHE moved with the layer: codex-v151 or later', cache >= 151, 'codex-v' + cache);
    const mine = ['js/codex84.js', 'js/data-guest-court.js', 'js/data-regions.js', '.scripts/check-codex84.js', GC + '/build-guest-court.cjs', GC + '/questions.json', '.scripts/regions/measure-7g.cjs', '.scripts/regions/twelve-7g.json']
      .concat(gitChanged('.scripts/regions/fragments'));
    const dashes = mine.map((f) => [f, D.voiceProblems(String(read(f) || '').replace(/(\w)-{2}(?=[);,\s])/g, '$1'))]).filter((x) => x[1].length);
    check('no dash: codex84.js, its gate, the builds, the guest data, the regions and the changed fragments carry none of any spelling', dashes.length === 0 && mine.length > 10, ok(dashes));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''").replace(/\/(?:[^/\\\n]|\\.)+\/[gimsuy]*/g, '//');
    check('codex84.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var (_v84\w+) = (\w+);\s*$/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      if (!new RegExp("^\\s*if \\(typeof " + m[2] + " === 'function'\\) \\{\\s*$").test(lines[i-1] || '')) unguarded.push(m[1]);
    });
    check('codex84.js edits no earlier layer: every wrapper (' + wraps.length + ') typeof guarded, the guard just above', wraps.length >= 7 && unguarded.length === 0, ok({ wraps, unguarded }));
    const changed = PUBLISHED.filter((f) => { const was = git(f); return was === null || was !== read(f); });
    check('the published layers untouched: codex27, codex39, codex56, codex70, codex73, codex74, codex83, the CMS bank and the syllabus as master holds them', changed.length === 0, ok(changed));
    const w = (function () { const m = /var V84_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wp = w.split('\n').map(D.voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex84 shows is V84_WORDS\'s, with no ranking word and no sign',
      w.length > 0 && wp.length === 0 && !RANK.test(w) && !SIGNS.test(w), wp.join('; ') + ' ' + ((w.match(RANK) || w.match(SIGNS) || [])[0] || ''));
    const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
    check('the edition is documented: CLAUDE.md has the codex84 section and its gate', /## The region questions \(codex84/.test(doc) && /check-codex84/.test(doc));
  }

  if (want('data')) {
    let b = null;
    try { b = BR.build({ fragments: path.join(root, '.scripts', 'regions', 'fragments'), jsDir: path.join(root, 'js'), out: path.join(root, 'js', 'data-regions.js') }); } catch (e) { b = { problems: [e.message], text: '' }; }
    check('REGIONS the build of its fragments: build-regions.cjs makes js/data-regions.js byte for byte from the fragments', b.problems.length === 0 && b.text === read('js/data-regions.js'), ok(b.problems.slice(0, 3)));
    const bySlug = {}; RG.regions.forEach((r) => { bySlug[r.slug] = r; });
    const bad = [];
    TWELVE.forEach((s) => ((bySlug[s] || {}).questions || []).forEach((q) => { if (!oneRight(q)) bad.push(s + ' ' + q.id); }));
    GQ.forEach((q) => { if (!oneRight(q)) bad.push('guest ' + q.id); });
    check('one right answer: every question of the twelve and every guest question has four options, none twice, the answer among them (or a short answer it accepts) and an explanation', bad.length === 0 && GQ.length >= 40, ok(bad.slice(0, 6)));
    const lost = [];
    OLD.regions.forEach((r) => (r.questions || []).forEach((q) => {
      const n = ((bySlug[r.slug] || {}).questions || []).find((x) => x.id === q.id);
      if (!n || fold(n.q) !== fold(q.q)) lost.push(r.slug + ' ' + q.id);
    }));
    check('the old ids kept: every question master\'s REGIONS holds keeps its id and its stem on its own region', lost.length === 0 && OLD.regions.length === 129, ok(lost.slice(0, 6)));
    const counts = TWELVE.map((s) => [s, ((bySlug[s] || {}).questions || []).length]);
    check('the twelve at 15 to 25: each of twelve-7g.json\'s twelve holds 15 to 25 questions', TWELVE.length === 12 && counts.every((c) => c[1] >= 15 && c[1] <= 25), ok(counts));
    const g = guestBuild(read);
    check('the guest file its build\'s own: build-guest-court.cjs lints questions.json and finds js/data-guest-court.js current', g.status === 0 && /current/.test(g.said), ok(g));
    const Y = load(read('js/data-syllabus.js'), 'CODEX_SYLLABUS'), C = load(read('js/data-cms.js'), 'CMS');
    const subs = new Set(Y.subjects.map((s) => s.id)), cms = new Set(); C.subjects.forEach((s) => s.questions.forEach((q) => cms.add(q.id)));
    const orphan = GQ.filter((q) => !subs.has(q.subject) || !(q.src || []).length || !(q.src || []).every((id) => cms.has(id)) || !/^gq-[a-z0-9]{8}$/.test(q.id)).map((q) => q.id);
    const covered = new Set(GQ.map((q) => q.subject));
    check('a subject to every guest question: each names a syllabus subject and the CMS questions it rests on, and every subject is asked', orphan.length === 0 && covered.size === subs.size, ok({ orphan, covered: covered.size, subjects: subs.size }));
    const oldIds = new Set(); OLD.regions.forEach((r) => (r.questions || []).forEach((q) => oldIds.add(q.id)));
    const fresh = [];
    TWELVE.forEach((s) => ((bySlug[s] || {}).questions || []).forEach((q) => { if (!oldIds.has(q.id)) fresh.push(q); }));
    const rule = [];
    fresh.concat(GQ).forEach((q) => {
      const t = [q.q, ...(q.opts || []), q.exp].join(' | ');
      if (RANK.test(t)) rule.push(q.id + ': ' + t.match(RANK)[0]);
      if (SIGNS.test(t)) rule.push(q.id + ': ' + t.match(SIGNS)[0]);
      const ans = fold((q.opts || [])[q.a]);
      if (ans.length > 3 && (' ' + fold(q.q) + ' ').indexOf(' ' + ans + ' ') >= 0) rule.push(q.id + ': the stem holds the answer');
    });
    check('the house rules in the new words: no ranking word, no price, degree or per cent sign, and no stem that holds its answer, over ' + fresh.length + ' new region questions and the guest questions', rule.length === 0 && fresh.length >= 120, ok(rule.slice(0, 6)));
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
  const tally = (page) => page.evaluate(() => JSON.stringify({ theory: v70Theory(), ids: v70TheoryIds().filter((id) => /gq-/.test(id)).length, lv: Object.keys(LEVELS).map((l) => lvlAgg(l)), srs: Object.keys(ST.srs || {}).filter((k) => /gq-/.test(k)), owned: Object.keys(ST.q).filter((k) => /gq-/.test(k) && Object.keys(LEVELS).some((l) => keyOwned(k, l))), miss: (typeof MISS !== 'undefined' ? MISS.filter((m) => m && /gq-/.test(m.id)).length : 0) }));
  const wideMax = [];
  const wide = async (page) => { const w = await page.evaluate(() => Math.max(document.documentElement.scrollWidth, (document.querySelector('#v73-sheet') || { scrollWidth: 0 }).scrollWidth)); wideMax.push(w); return w; };
  /* answer the sheet's run through: the first option, then Next */
  const answerAll = async (page, max) => {
    for (let i = 0; i < max; i++) {
      const more = await page.evaluate(() => { const b = document.querySelector('#v73-sheet .v73-opt:not([disabled])'); if (!b) return false; b.click(); return true; });
      if (!more) break;
      await wait(page, 120);
      await page.evaluate(() => { const n = document.querySelector('#v73-next'); if (n) n.click(); });
      await wait(page, 120);
    }
  };
  let before0 = null, after0 = null, b0 = null, b1 = null;
  try {
    const A = await D.device(browser, { root, shared, over, errors });
    const P = A.page;
    before0 = await level(P);

    /* the region drills and the Atlas pool */
    const drills = {};
    for (const slug of ['burgundy', 'rioja']) {
      await P.evaluate((s) => v39StartDrill([s]), slug);
      await wait(P, 400);
      drills[slug] = await P.evaluate((s) => {
        const rec = v39Record(s), all = (rec.questions || []).filter((q) => v39Valid(q)).map((q) => q.id).sort();
        return { view: S.view, pool: S.pool.map((q) => q.id).sort(), all, n: (rec.questions || []).length, shown: !!document.querySelector('#view .opt, #view .opts button, #view button.opt') };
      }, slug);
      await shot(P, 'v84-quiz-' + slug, '');
      await wide(P);
    }
    const atlas = await P.evaluate((tw) => { const ids = v56AtlasQs(); let n = 0, all = 0; tw.forEach((s) => (v39Record(s).questions || []).forEach((q) => { all++; if (Object.prototype.hasOwnProperty.call(ids, q.id)) n++; })); return { n, all }; }, TWELVE);
    check('the region drills and the Atlas pool deal the new questions: Burgundy\'s and Rioja\'s drills deal every question of the region, 15 or more, and the session\'s Atlas pool holds every question of the twelve',
      Object.values(drills).every((d) => d.view === 'quiz' && d.n >= 15 && JSON.stringify(d.pool) === JSON.stringify(d.all) && d.pool.length === d.n) && atlas.n === atlas.all && atlas.all >= 180, ok({ drills: Object.keys(drills).map((k) => [k, drills[k].n, drills[k].pool.length, drills[k].view]), atlas }));
    await go(P, { view: 'home', arg: '' });

    /* the subject page's deck */
    const sid = await P.evaluate(() => { const by = {}; v84Dealable('').forEach((q) => { by[q.subject] = (by[q.subject] || 0) + 1; }); return Object.keys(by).sort((a, b) => by[b]-by[a] || (a < b ? -1 : 1))[0]; });
    const t0 = await tally(P);
    await go(P, { view: 'cmssubject', arg: sid });
    await P.waitForFunction(() => document.querySelector('#v70-step'), null, { timeout: 15000 }).catch(() => 0);
    await wait(P, 300);
    const deck = await P.evaluate((s) => {
      const d = document.querySelector('#v84-deck'), prev = d ? d.previousElementSibling : null;
      const n = v84Dealable(s).length;
      return { view: S.view, has: !!d, prev: prev ? prev.id : '', n, dn: d ? Number(d.getAttribute('data-n')) : 0, sub: d ? d.getAttribute('data-subject') : '', go: !!(d && d.querySelector('[data-v84="deal"]')) };
    }, sid);
    await shot(P, 'v84-subject-deck', '#v84-deck', 120);
    await wide(P);
    await P.evaluate(() => { const b = document.querySelector('#v84-deck [data-v84="deal"]'); if (b) b.click(); });
    await wait(P, 400);
    const sheet = await P.evaluate((s) => {
      const r = V73.run, items = r && r.parts[0] ? r.parts[0].items : [];
      return { mode: r && r.mode, n: items.length, guest: items.every((i) => i.src === 'guest' && i.q.subject === s && /^gq-/.test(i.q.id)), srcWord: (document.querySelector('#v73-sheet .v73-src') || {}).textContent || '', ask: (document.querySelector('#v73-sheet .v73-ask') || {}).textContent || '', opts: document.querySelectorAll('#v73-sheet .v73-opt').length };
    }, sid);
    await shot(P, 'v84-subject-sheet', '#v73-sheet');
    await wide(P);
    check('the subject page\'s deck: ' + sid + ' draws #v84-deck after the step with its count, and Ask me deals its guest questions alone on codex73\'s sheet, said as Asked as a guest would',
      deck.view === 'cmssubject' && deck.has && /^v70-(more|step)$/.test(deck.prev) && deck.n >= 2 && deck.dn === deck.n && deck.sub === sid && deck.go
      && sheet.mode === 'test' && sheet.n === Math.min(10, deck.n) && sheet.guest && sheet.srcWord === 'Asked as a guest would' && sheet.ask.length > 20 && sheet.opts === 4, ok({ deck, sheet }));
    await answerAll(P, 12);
    const t1 = await tally(P);
    const recorded = await P.evaluate(() => Object.keys(ST.q).filter((k) => /gq-/.test(k)).length);
    const a0 = JSON.parse(t0), a1 = JSON.parse(t1);
    check('a guest question counts toward no Theory bar: answered, each is recorded under its gq- id, and the Theory bar, every level\'s figures, the spaced review and the miss list are as they were',
      recorded >= 2 && a1.ids === 0 && a1.theory.seen === a0.theory.seen && a1.theory.m === a0.theory.m && a1.theory.n === a0.theory.n && JSON.stringify(a1.lv) === JSON.stringify(a0.lv) && a1.srs.length === 0 && a1.owned.length === 0 && a1.miss === 0, ok({ recorded, a0: { t: a0.theory.seen, lv: a0.lv }, a1: { t: a1.theory.seen, ids: a1.ids, lv: a1.lv, srs: a1.srs, owned: a1.owned, miss: a1.miss } }));
    await P.evaluate(() => { try { v73Close(); } catch (e) { } });

    /* The guest says */
    await go(P, { view: 'guestsays', arg: '' });
    const gs = await P.evaluate(() => { const d = document.querySelector('#v84-guest'); return { view: S.view, has: !!d, n: d ? Number(d.getAttribute('data-n')) : 0, all: v84Dealable('').length, line: d ? d.textContent : '', inPage: !!(d && d.closest('#v74-guest')) }; });
    await shot(P, 'v84-guest-says', '#v84-guest', 120);
    await wide(P);
    await P.evaluate(() => { const b = document.querySelector('#v84-guest [data-v84="deal"]'); if (b) b.click(); });
    await wait(P, 400);
    const gr = await P.evaluate(() => { const r = V73.run, items = r && r.parts[0] ? r.parts[0].items : []; return { n: items.length, guest: items.every((i) => i.src === 'guest'), ids: new Set(items.map((i) => i.q.id)).size }; });
    await shot(P, 'v84-guest-says-sheet', '#v73-sheet');
    await wide(P);
    await P.evaluate(() => { try { v73Close(); } catch (e) { } });
    check('The guest says: #v84-guest draws inside the page with every dealable guest question over its subjects, and its round deals ten guest questions, each once',
      gs.view === 'guestsays' && gs.has && gs.inPage && gs.n === gs.all && gs.n >= 40 && /44 subjects/.test(gs.line) && gr.n === 10 && gr.guest && gr.ids === 10, ok({ gs: Object.assign({}, gs, { line: gs.line.slice(0, 120) }), gr }));

    /* one front, one answer */
    const front = await P.evaluate(() => {
      const out = {};
      const base = GUEST_COURT[0], ids = () => v84Dealable('').map((q) => q.id);
      out.base = ids().indexOf(base.id) >= 0;
      GUEST_COURT.push(Object.assign({}, base, { id: 'gq-zzzzzzz1' }));
      out.same = ids().indexOf(base.id) >= 0 && ids().indexOf('gq-zzzzzzz1') >= 0;
      GUEST_COURT.pop();
      GUEST_COURT.push(Object.assign({}, base, { id: 'gq-zzzzzzz2', a: (base.a + 1) % 4 }));
      out.other = ids().indexOf(base.id) < 0 && ids().indexOf('gq-zzzzzzz2') < 0;
      out.due = v84Due().concat(v84Round('')).every((q) => q.id !== base.id && q.id !== 'gq-zzzzzzz2');
      GUEST_COURT.pop();
      const bq = LEVELS.certified.bank.find((q) => Array.isArray(q.opts) && q.opts.length === 4);
      GUEST_COURT.push({ id: 'gq-zzzzzzz3', subject: base.subject, q: bq.q, opts: bq.opts.slice(), a: (bq.a + 1) % 4, exp: base.exp, src: base.src, twins: [] });
      out.bank = ids().indexOf('gq-zzzzzzz3') < 0;
      GUEST_COURT.pop();
      out.back = ids().length === GUEST_COURT.length && ids().indexOf(base.id) >= 0;
      return out;
    }).catch((e) => ({ err: e.message }));
    check('one front, one answer: a planted twin with the same answer is dealt with its fellow, one with another answer keeps both from every deal, and a stem the Certified bank asks with another answer is never dealt',
      front.base && front.same && front.other && front.due && front.bank && front.back, ok(front));
    after0 = await level(P);
    await A.context.close();

    /* a seeded device with its own level: the session */
    const B = await D.device(browser, { root, shared, over, errors });
    const Q = B.page;
    await Q.evaluate(() => {
      applyLevel('certified', true);
      ST.q = ST.q || {};
      ['q-a', 'q-b', 'q-c'].forEach((k, i) => { ST.q[k] = { c: i + 1, w: 1, s: 1 }; });
      ST.q[GUEST_COURT[0].id] = { c: 0, w: 1, s: 0 };
      ST.q[GUEST_COURT[1].id] = { c: 2, w: 0, s: 2 };
      ST.q[GUEST_COURT[2].id] = { c: 1, w: 0, s: 1 };
      stSave();
    });
    await Q.reload();
    await Q.waitForFunction(() => typeof V32 !== 'undefined' && V32.booted, null, { timeout: 60000 });
    await wait(Q, 300);
    b0 = await level(Q);
    await Q.evaluate(() => v73Start());
    await wait(Q, 300);
    const ses = await Q.evaluate(() => {
      const r = V73.run, pi = r.parts.findIndex((p) => p.key === 'questions'), p = r.parts[pi] || { items: [] };
      const g = p.items.filter((i) => i.src === 'guest');
      const all = [].concat(...r.parts.map((x) => x.items)).filter((i) => i.t === 'q').map((i) => i.q.id);
      return { pi, n: p.items.length, guest: g.map((i) => i.q.id), missed: g.length > 0 && g[0].q.id === GUEST_COURT[0].id, once: g.some((i) => i.q.id === GUEST_COURT[2].id), held: g.some((i) => i.q.id === GUEST_COURT[1].id), unique: new Set(all).size === all.length, fresh: g.filter((i) => !ST.q[i.q.id]).length };
    });
    await Q.evaluate((pi) => { const r = V73.run; if (pi < 0) return; r.pi = pi; r.ii = r.parts[pi].items.findIndex((i) => i.src === 'guest'); r.st = {}; v73Draw(); }, ses.pi);
    await wait(Q, 250);
    await shot(Q, 'v84-session-guest', '#v73-sheet');
    await wide(Q);
    await Q.evaluate(() => { const b = document.querySelector('#v73-sheet .v73-opt'); if (b) b.click(); });
    await wait(Q, 200);
    await shot(Q, 'v84-session-answered', '#v73-sheet');
    await wide(Q);
    check('the session\'s question pool: on a seeded device the questions due hold the guest question last missed first and the one right once, not one held and none never asked, each question once',
      ses.pi >= 0 && ses.missed && ses.once && !ses.held && ses.fresh === 0 && ses.guest.length === 2 && ses.unique, ok(ses));
    b1 = await level(Q);
    await B.context.close();
    check('no sideways scroll at 390 on the quizzes, the subject page, The guest says and the sheet', wideMax.length >= 8 && wideMax.every((x) => x <= 390), ok(wideMax));
  } finally {
    await browser.close();
  }
  check('over the walk the stored level never moved, on a fresh device and one with study records',
    before0 && after0 && b0 && b1 && before0.stored === 'intro' && after0.stored === before0.stored && after0.lv === before0.lv && b0.stored === 'certified' && b1.stored === b0.stored && b1.lv === b0.lv, ok({ before0, after0, b0, b1 }));
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const L = 'js/codex84.js', DG = 'js/data-guest-court.js', DR = 'js/data-regions.js', G = '.scripts/check-codex84.js', BG = GC + '/build-guest-court.cjs';
const MUTATIONS = [
  ['the layer left out of index.html', 'index.html', '<script src="js/codex84.js?v=1"></script>\n', '', 'index.html loads js/data-guest-court.js', ['static']],
  ['the data left out of index.html', 'index.html', '<script src="js/data-guest-court.js?v=1"></script>\n', '', 'index.html loads js/data-guest-court.js', ['static']],
  ['the layer not listed in sw.js', 'sw.js', "  './js/codex84.js',\n", '', 'sw.js lists ./js/data-guest-court.js', ['static']],
  ['the data not listed in sw.js', 'sw.js', "  './js/data-guest-court.js',\n", '', 'sw.js lists ./js/data-guest-court.js', ['static']],
  ['the CACHE not moved', 'sw.js', "const CACHE = 'codex-v152';", "const CACHE = 'codex-v150';", 'sw.js CACHE moved', ['static']],
  ['a dash in the words', L, "  deckGo: 'Ask me',", "  deckGo: 'Ask me " + String.fromCharCode(0x2014) + " now',", 'no dash', ['static']],
  ['a dash in the gate', G, 'No dash of any spelling in this file.', 'No dash ' + String.fromCharCode(0x2013) + ' of any spelling in this file.', 'no dash', ['static']],
  ['a dash in the build', BG, '/* build-guest-court: the guest framed Court questions.', '/* build-guest-court ' + String.fromCharCode(45, 45) + ' the guest framed Court questions.', 'no dash', ['static']],
  ['a dash in the guest data', DG, '"Fog rolling in from the Pacific"', '"Fog ' + String.fromCharCode(0x2013) + ' rolling in from the Pacific"', 'no dash', ['static']],
  ['a dash in the regions', DR, '"Régionale","Premier cru","Village","Grand cru"', '"Régionale ' + String.fromCharCode(45) + ' bourgogne","Premier cru","Village","Grand cru"', 'no dash', ['static']],
  ['a let in the layer', L, 'var V84_ROUND = 10;', 'let V84_ROUND = 10;', 'codex84.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof v74GuestHtml === 'function') {\n  var _v84GuestHtml", "if (true) {\n  var _v84GuestHtml", 'codex84.js edits no earlier layer', ['static']],
  ['codex73 edited', 'js/codex73.js', 'var V73_CAP = 30, V73_NEW = 5,', 'var V73_CAP = 40, V73_NEW = 5,', 'the published layers untouched', ['static']],
  ['the CMS bank edited', 'js/data-cms.js', 'e-ynpvoouj', 'e-ynpvoouk', 'the published layers untouched', ['static']],
  ['a ranking word in the words', L, "  deckH: 'Asked as a guest would',", "  deckH: 'The finest questions, asked as a guest would',", 'every word codex84 shows', ['static']],
  ['a wrapper added without the map', L, "if (typeof v74GuestHtml === 'function') {\n  var _v84GuestHtml", "if (typeof v29Close === 'function') {\n  var _v84Close = v29Close;\n  v29Close = function () { return _v84Close.apply(this, arguments); };\n}\nif (typeof v74GuestHtml === 'function') {\n  var _v84GuestHtml", 'the wrap map', ['static']],
  ['the edition left undocumented', 'CLAUDE.md', '## The region questions (codex84', '## Region questions (codex84', 'the edition is documented', ['static']],
  ['REGIONS stale against its fragments', DR, '"exp":"Chambertin, Musigny and Montrachet need no village name.', '"exp":"Chambertin, Musigny and Montrachet carry no village name.', 'REGIONS the build of its fragments', ['data']],
  ['a region question with two right answers', DR, '"opts":["Régionale","Premier cru","Village","Grand cru"]', '"opts":["Grand cru","Premier cru","Village","Grand cru"]', 'one right answer', ['data']],
  ['a guest question with two right answers', DG, '"Fog rolling in from the Pacific"', '"The height of the vineyards"', 'one right answer', ['data']],
  ['an old question\'s id changed', DR, '"id":"r-xvjs1lqo"', '"id":"r-xvjs1lqq"', 'the old ids kept', ['data']],
  ['one of the twelve under 15', '.scripts/regions/twelve-7g.json', '"twelve": [\n  "burgundy",', '"twelve": [\n  "mosel",', 'the twelve at 15 to 25', ['data']],
  ['the guest file stale', GC + '/questions.json', 'Fog rolling in from the Pacific', 'Sea fog rolling in from the Pacific', 'the guest file its build', ['data']],
  ['the guest data edited by hand', DG, '"Fog rolling in from the Pacific"', '"Fog rolling in off the Pacific"', 'the guest file its build', ['data']],
  ['a guest question with no subject', DG, '"subject":"viticulture"', '"subject":""', 'a subject to every guest question', ['data']],
  ['a ranking word in a guest explanation', DG, 'Height brings cold nights', 'Height, the classic answer, brings cold nights', 'the house rules in the new words', ['data']],
  ['a region question held back from the drill', L, "if (typeof v73GradeQ === 'function') {", "if (typeof v39Questions === 'function') {\n  var _v84Q39 = v39Questions;\n  v39Questions = function () { return _v84Q39.apply(this, arguments).slice(0, 8); };\n}\nif (typeof v73GradeQ === 'function') {", 'the region drills and the Atlas pool', ['page']],
  ['the deck not drawn', L, "  var html = v84DeckHtml(sid);\n  if (!html) return;", "  var html = v84DeckHtml(sid);\n  return;", 'the subject page\'s deck', ['page']],
  ['the deck dealing every subject', L, "  v84Start(node.getAttribute('data-subject') || '');", "  v84Start('');", 'the subject page\'s deck', ['page']],
  ['the guest says part not drawn', L, "      if (add && at >= 0) html = html.slice(0, at) + add + html.slice(at);", "      if (false) html = html.slice(0, at) + add + html.slice(at);", 'The guest says', ['page']],
  ['the session without the guest', L, "      v84Due().forEach(function (q) {", "      [].forEach(function (q) {", 'the session\'s question pool', ['page']],
  ['the session dealing a held one', L, "if (!r || Number(r.s) >= 2) return;", "if (!r) return;", 'the session\'s question pool', ['page']],
  ['the session dealing one never asked', L, "if (!r || Number(r.s) >= 2) return;", "if (r && Number(r.s) >= 2) return;", 'the session\'s question pool', ['page']],
  ['the missed ones not first', L, "  return v84Shuffle(missed).concat(v84Shuffle(once));", "  return v84Shuffle(once).concat(v84Shuffle(missed));", 'the session\'s question pool', ['page']],
  ['a guest question counted toward the Theory bar', L, "if (typeof v73SrcName === 'function') {", "if (typeof v70TheoryIds === 'function') {\n  var _v84TheoryIds = v70TheoryIds;\n  v70TheoryIds = function () { return _v84TheoryIds.apply(this, arguments).concat(v84All().map(function (q) { return q.id; })); };\n}\nif (typeof v73SrcName === 'function') {", 'a guest question counts toward no Theory bar', ['page']],
  ['the house drill rule not widened', L, "  v27IsHouseKey = function (k) { return v84IsHouseId(k) || _v84IsHouseKey.apply(this, arguments); };", "  v27IsHouseKey = function (k) { return _v84IsHouseKey.apply(this, arguments); };", 'a guest question counts toward no Theory bar', ['page']],
  ['a guest miss on the miss list', L, "      try { if (typeof statRecord === 'function') statRecord(q, !!ok); } catch (e) { }\n      return true;", "      return _v84GradeQ.apply(this, arguments);", 'a guest question counts toward no Theory bar', ['page']],
  ['a front shared with another answer dealt', L, "  Object.keys(ans).forEach(function (k) { if (Object.keys(ans[k]).length > 1)", "  Object.keys(ans).forEach(function (k) { if (false)", 'one front, one answer', ['page']],
  ['the bank not read for shared fronts', L, "  var others = v84Try(function () { return LEVELS.certified.bank; }, []).slice();", "  var others = [];", 'one front, one answer', ['page']],
  ['a wide deck', L, "'.wrap .v84-deck{overflow-wrap:anywhere;max-width:100%}',", "'.wrap .v84-deck{overflow-wrap:anywhere;min-width:640px}',", 'no sideways scroll at 390', ['page']],
  ['the stored level moved', L, "function v84DeckHtml(sid) {\n", "function v84DeckHtml(sid) {\n  if (typeof applyLevel === 'function') applyLevel('advanced', true);\n", 'over the walk the stored level never moved', ['page']],
  ['a page error', L, "function v84GuestPart() {", "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v84GuestPart() {", 'no page error on the walk', ['page']]
];

D.mutate('check-codex84', run, MUTATIONS, root, 'CODEX84_MUTATION').catch((e) => { console.error(e); process.exit(1); });
