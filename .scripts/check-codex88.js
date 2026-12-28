/* check-codex88: the gate of codex88, the Wine class.

   node .scripts/check-codex88.js [Codex root]
   OOT_SHARED names the shared folder (default C:/Users/zpull/WorldTable/static/shared), whose house pack holds the
   38 Wine class notes. PLAYWRIGHT_MODULE, or the playwright the machine resolves, drives a headless chromium with
   service workers blocked at 390 by 844, the tree served from disk (.scripts/lib/device.cjs). CODEX_SHOTS, when set,
   names a folder for the walk's screenshots. The published layers as they stood are read from master at f3e7cb2.

   One check per rule of the edition, each named, and one mutation or more per check caught by name: the layer wired
   after codex87 and the worker moved; its voice; the published layers untouched; every note in its course; every
   question said by its note; the built file its build's own; on the page, the three courses, a note read and its
   questions, a note ticked only when read and both answered, Continue after a reload, the store in the backup, the
   doors, no answer counted toward a bar, no front with two answers dealt, no sideways scroll; the stored level never
   moved and no page error. No dash of any spelling in this file. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), os = require('node:os'), cp = require('node:child_process'), vm = require('node:vm');
const D = require(path.join(__dirname, 'lib', 'device.cjs'));
const WRAPMAP = require(path.join(__dirname, 'wrap-map.cjs'));
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
const ok = (o) => JSON.stringify(o).slice(0, 700);
const RANK = /\b(best|finest|greatest|great|legendary|iconic|classic|outstanding|exceptional|superb|benchmark|cult|elegant|elegance|renowned|famous|lovely|prestigious|world class|unrivalled|unmatched)\b/i;
const SIGNS = /[\u00b0%$\u00a3\u20ac]/;
let chromium = null;

const BASE = 'f3e7cb2';
const PUBLISHED = ['js/core.js', 'js/codex25.js', 'js/codex27.js', 'js/codex32.js', 'js/codex63.js', 'js/codex69.js', 'js/codex71.js', 'js/codex72.js', 'js/codex78.js', 'js/codex82.js', 'js/codex87.js'];
const CC = '.scripts/class-courses';
const SLOT = 'oot-codex-wineclass-v1';
const WANT = [['wine-class-aroma-wheel', 'the aroma wheel', 15], ['wine-class-burgundy', 'Burgundy', 12], ['wine-class-vocabulary', 'vocabulary', 11]];
const git = (args) => { try { return cp.execFileSync('git', ['-C', root].concat(args), { encoding: 'utf8', maxBuffer: 1 << 28 }); } catch (e) { return null; } };
const atBase = (rel) => git(['show', BASE + ':' + rel]);
const load = (text, name) => { const c = { window: {} }; vm.createContext(c); vm.runInContext(String(text) + '\n;this.__v = ' + name + ';', c); return c.__v; };
const fold = (s) => ' ' + String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
const PACKFILE = path.join(shared, 'packs', 'brennans-new-orleans.v1.oothouse.json');
const HOUSE = JSON.parse(fs.readFileSync(PACKFILE, 'utf8')).house;
const val = (x) => typeof x === 'string' ? x : (x && typeof x.value === 'string' ? x.value : '');
const MUST = HOUSE.mustKnows.filter((m) => /^Wine class/.test(m.title)).map((m) => ({ id: m.id, title: m.title, body: val(m.body) }));
const groupOf = (t) => (WANT.find((w) => t.indexOf('Wine class, ' + w[1] + ':') === 0) || [''])[0];

/* the build's check, run on the gate's copies */
function builtCheck(read) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'v88-'));
  try {
    fs.mkdirSync(path.join(dir, 'js'), { recursive: true });
    fs.mkdirSync(path.join(dir, CC), { recursive: true });
    fs.writeFileSync(path.join(dir, 'js', 'data-class-courses.js'), read('js/data-class-courses.js') || '');
    fs.writeFileSync(path.join(dir, CC, 'courses.json'), read(CC + '/courses.json') || '');
    fs.writeFileSync(path.join(dir, CC, 'build-class-courses.cjs'), read(CC + '/build-class-courses.cjs') || '');
    const r = cp.spawnSync(process.execPath, [path.join(dir, CC, 'build-class-courses.cjs'), '--check', '--pack', PACKFILE], { encoding: 'utf8', env: Object.assign({}, process.env, { OOT_SHARED: shared }) });
    return { status: r.status, said: ((r.stdout || '') + (r.stderr || '')).trim().split('\n').slice(0, 2).join(' / ') };
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const want = (p) => !parts || parts.indexOf(p) >= 0;
  const src = read('js/codex88.js') || '';
  let CL = { courses: [] };
  try { CL = load(read('js/data-class-courses.js'), 'CLASS_COURSES') || CL; } catch (e) { CL = { courses: [] }; }

  if (want('static')) {
    const index = read('index.html'), sw = read('sw.js'), doc = read('CLAUDE.md') || '';
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    const once = (s, t) => s.split(t).length === 2;
    check('index.html loads js/data-class-courses.js and js/codex88.js straight after codex87.js and before boot.js, once each with ?v=1',
      once(index, 'js/data-class-courses.js?v=1"') && once(index, 'js/codex88.js?v=1"') && at('data-class-courses.js') === at('codex87.js') + 1 && at('codex88.js') === at('codex87.js') + 2 && at('boot.js') > at('codex88.js'), ok(scripts.slice(-5)));
    const asset = (f) => sw.indexOf("'./js/" + f + "'");
    check('sw.js lists the layer and its data after ./js/codex87.js and before ./js/boot.js, once each',
      ['data-class-courses.js', 'codex88.js'].every((f) => once(sw, "'./js/" + f + "'") && asset(f) > asset('codex87.js') && asset('boot.js') > asset(f)));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    check('sw.js CACHE moved with the layer: codex-v155 or later', cache >= 155, 'codex-v' + cache);
    const mine = ['js/codex88.js', 'js/data-class-courses.js', '.scripts/check-codex88.js', CC + '/build-class-courses.cjs', CC + '/courses.json'];
    const dashes = mine.map((f) => [f, D.voiceProblems(String(read(f) || ''))]).filter((x) => x[1].length);
    check('no dash: codex88.js, its gate, the build and the data carry none of any spelling', dashes.length === 0 && mine.every((f) => read(f) !== null), ok(dashes));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''").replace(/\/(?:[^/\\\n]|\\.)+\/[gimsuy]*/g, '//');
    check('codex88.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var (_v88\w+) = (\w+);\s*$/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      if (!new RegExp("^\\s*if \\(typeof " + m[2] + " === 'function'\\) \\{\\s*$").test(lines[i + (-1)] || '')) unguarded.push(m[1]);
    });
    check('codex88.js edits no earlier layer: every wrapper (' + wraps.length + ') typeof guarded, the guard just above', wraps.length >= 8 && unguarded.length === 0, ok({ wraps, unguarded }));
    const changed = PUBLISHED.filter((f) => { const was = atBase(f); return was === null || was !== read(f); });
    check('the published layers untouched: the core and the layers codex88 wraps or reads as master holds them', changed.length === 0, ok(changed));
    const w = (function () { const m = /var V88_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wp = w.split('\n').map(D.voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex88 shows is V88_WORDS\'s, with no ranking word, no sign and never the retired word for study',
      w.length > 0 && wp.length === 0 && !RANK.test(w) && !SIGNS.test(w) && !/practi[cs]e/i.test(w), wp.join('; ') + ' ' + ((w.match(RANK) || w.match(SIGNS) || w.match(/practi[cs]e/i) || [])[0] || ''));
    const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
    check('the edition is documented: CLAUDE.md has the codex88 section and its gate', /## The Wine class \(codex88/.test(doc) && /check-codex88/.test(doc));
  }

  if (want('data')) {
    /* every note in its course: the pack's Wine class notes of each group, in the sheets' order, each once */
    const bad = [];
    const seen = {};
    WANT.forEach((wt, i) => {
      const c = (CL.courses || [])[i];
      const wantIds = MUST.filter((m) => groupOf(m.title) === wt[0]).map((m) => m.id);
      if (!c || c.id !== wt[0]) { bad.push(wt[0] + ' not the course ' + (i + 1)); return; }
      const ids = (c.notes || []).map((n) => n.id);
      if (wantIds.length !== wt[2]) bad.push(wt[0] + ' the pack holds ' + wantIds.length);
      if (JSON.stringify(ids) !== JSON.stringify(wantIds)) bad.push(wt[0] + ' ' + wantIds.filter((x) => ids.indexOf(x) < 0).join(',') + ' missing ' + ids.filter((x) => wantIds.indexOf(x) < 0).join(',') + ' foreign');
      (c.notes || []).forEach((n) => { const m = MUST.find((x) => x.id === n.id); if (m && m.title !== n.title) bad.push(n.id + ' titled ' + n.title); if (seen[n.id]) bad.push(n.id + ' twice'); seen[n.id] = 1; });
    });
    check('every note in its course: the three courses hold the pack\'s 15, 12 and 11 Wine class notes of their groups, in the sheets\' order, each once with the pack\'s title',
      (CL.courses || []).length === 3 && Object.keys(seen).length === 38 && MUST.length === 38 && bad.length === 0, ok(bad));
    /* every question said by its note */
    const qbad = [], qids = {};
    let nq = 0;
    (CL.courses || []).forEach((c) => (c.notes || []).forEach((n) => {
      const m = MUST.find((x) => x.id === n.id), body = fold(m ? m.body : '');
      if ((n.questions || []).length !== 2) qbad.push(n.id + ' ' + (n.questions || []).length + ' questions');
      (n.questions || []).forEach((q) => {
        nq++;
        const o = q.o || [], a = o[q.a];
        if (!/^wcq-[0-9a-f]{10}$/.test(q.id) || qids[q.id]) qbad.push(q.id + ' id'); qids[q.id] = 1;
        if (o.length !== 4 || new Set(o.map(fold)).size !== 4 || typeof a !== 'string') qbad.push(q.id + ' options');
        else if (body.indexOf(fold(a)) < 0) qbad.push(q.id + ' answer not in the note: ' + a);
        else if (fold(q.q).indexOf(fold(a)) >= 0) qbad.push(q.id + ' the stem gives it');
        if (D.voiceProblems([q.q].concat(o).join(' | ')).length || RANK.test([q.q].concat(o).join(' ')) || SIGNS.test(q.q)) qbad.push(q.id + ' voice');
      });
    }));
    check('every question said by its note: two a note, 76 in all, four different options, the answer said in the pack\'s body of its note and not in its stem, no dash and no ranking word',
      nq === 76 && qbad.length === 0, ok(qbad));
    const bc = builtCheck(read);
    check('the built file its build\'s own: build-class-courses.cjs finds js/data-class-courses.js current against courses.json and the pack',
      bc.status === 0 && /is current \(76 questions on 38 notes\)/.test(bc.said), ok(bc));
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
  const tally = (page) => page.evaluate(() => JSON.stringify({ bars: v70Bars(), sit: ST.sit, lv: Object.keys(LEVELS).map((l) => lvlAgg(l)), srs: Object.keys(ST.srs || {}).filter((k) => /wcq-/.test(k)), owned: Object.keys(ST.q).filter((k) => /wcq-/.test(k) && Object.keys(LEVELS).some((l) => keyOwned(k, l))) }));
  const wideMax = [];
  const wide = async (page) => { const w = await page.evaluate(() => document.documentElement.scrollWidth); wideMax.push(w); return w; };
  const readyPage = (page, sel) => page.waitForFunction((s) => !!document.querySelector(s), sel, { timeout: 30000 }).catch(() => 0);
  const pageOf = (page) => page.evaluate(() => { const p = document.querySelector('#v88-page'); return p ? { kind: p.getAttribute('data-v88-page'), course: p.getAttribute('data-v88-course') || '', note: p.getAttribute('data-v88-note') || '' } : null; });
  const pick = (page, qi, right) => page.evaluate((x) => {
    const q = document.querySelectorAll('#v88-qs .v88-q')[x[0]];
    if (!q) return null;
    const id = q.getAttribute('data-v88-q'), item = v88Question(id);
    if (!item) return id;
    const k = x[1] ? item.q.a : (item.q.a + 1) % 4;
    const b = q.querySelector('[data-i="' + k + '"]');
    if (b) b.click();
    return id;
  }, [qi, right]);
  let before0 = null, after0 = null;
  try {
    const A = await D.device(browser, { root, shared, over, errors });
    const P = A.page;
    before0 = await level(P);
    const t0 = await tally(P);

    /* the Wine class page and a course */
    await go(P, { view: 'wineclass', arg: '' });
    await readyPage(P, '#v88-page');
    const index = await P.evaluate(() => [...document.querySelectorAll('#v88-page [data-v88-course]')].map((b) => [b.getAttribute('data-v88-course'), (b.querySelector('.v25row-line') || {}).textContent || '']));
    await shot(P, 'v88-index', '', 0);
    await wide(P);
    const courses = [];
    for (const c of CL.courses || []) {
      await go(P, { view: 'wineclass', arg: c.id });
      courses.push(await P.evaluate(() => ({ p: (document.querySelector('#v88-page') || { getAttribute: () => '' }).getAttribute('data-v88-course'), count: (document.querySelector('#v88-count') || {}).textContent || '', notes: [...document.querySelectorAll('[data-v88-note]')].map((b) => [b.getAttribute('data-v88-note'), (b.querySelector('.v25row-name') || {}).textContent]), cont: (document.querySelector('#v88-continue') || { getAttribute: () => '' }).getAttribute('data-arg') })));
      await wide(P);
    }
    await shot(P, 'v88-course-vocabulary', '', 0);
    const cbad = [];
    WANT.forEach((wt, i) => {
      const got = courses[i] || {}, ids = MUST.filter((m) => groupOf(m.title) === wt[0]);
      if (got.p !== wt[0] || got.count !== '0 of ' + wt[2] + ' done' || JSON.stringify(got.notes) !== JSON.stringify(ids.map((m) => [m.id, m.title])) || got.cont !== wt[0] + '~' + (ids[0] || {}).id) cbad.push(wt[0] + ' ' + ok(got).slice(0, 200));
    });
    check('a note missing from its course never: the Wine class page names the three courses, each "0 of m done", and each course page lists every note of its group in order with the pack\'s title, Continue to the first',
      JSON.stringify(index) === JSON.stringify(WANT.map((w) => [w[0], '0 of ' + w[2] + ' done'])) && cbad.length === 0, ok({ index, cbad }));

    /* a note read: the pack's title and body, its two questions */
    const burg = CL.courses[1], n0 = burg.notes[0], n1 = burg.notes[1];
    await go(P, { view: 'wineclass', arg: burg.id });
    await P.evaluate(() => { const b = document.querySelector('#v88-continue'); if (b) b.click(); });
    await wait(P, 500);
    const m0 = MUST.find((m) => m.id === n0.id);
    const note = await P.evaluate(() => ({ at: (document.querySelector('#v88-page') || { getAttribute: () => '' }).getAttribute('data-v88-note'), title: (document.querySelector('.viewhead h2') || {}).textContent || '', body: (document.querySelector('#v88-body') || {}).textContent || '', qs: [...document.querySelectorAll('#v88-qs .v88-q')].map((q) => [q.getAttribute('data-v88-q'), (q.querySelector('.v88-stem') || {}).textContent, [...q.querySelectorAll('.v88-opt')].map((b) => b.textContent)]), doors: document.querySelectorAll('#v88-page [data-v39]').length }));
    await shot(P, 'v88-note-burgundy', '', 0);
    await wide(P);
    await shot(P, 'v88-note-questions', '#v88-qs', 20);
    check('a note read as the pack holds it: Continue opens the first note, its title and body the pack\'s, then its two questions with their four options, and no wine or dish drawn',
      note.at === n0.id && note.title === m0.title && note.body === m0.body && JSON.stringify(note.qs) === JSON.stringify(n0.questions.map((q) => [q.id, q.q, q.o])) && note.doors === 0, ok({ note, want: m0.title }));

    /* ticked only when read and both answered */
    const s0 = await P.evaluate(() => (document.querySelector('#v88-tick') || { getAttribute: () => '' }).getAttribute('data-v88-tick'));
    const qa = await pick(P, 0, true);
    await wait(P, 200);
    const s1 = await P.evaluate(() => ({ tick: (document.querySelector('#v88-tick') || { getAttribute: () => '' }).getAttribute('data-v88-tick'), said: (document.querySelector('.v88-said') || {}).textContent || '', locked: [...(document.querySelectorAll('#v88-qs .v88-q')[0] || document.createElement('i')).querySelectorAll('.v88-opt')].every((b) => b.disabled) }));
    const half = await P.evaluate((id) => { const n = v88Parse(id).n; return n ? v88Ticked(n) : null; }, burg.id + '~' + n0.id);
    const qb = await pick(P, 1, false);
    await wait(P, 200);
    await shot(P, 'v88-note-ticked', '#v88-tick', 300);
    const s2 = await P.evaluate(() => ({ tick: (document.querySelector('#v88-tick') || { getAttribute: () => '' }).getAttribute('data-v88-tick'), said: [...document.querySelectorAll('.v88-said')].map((x) => x.textContent) }));
    const rec = await P.evaluate((ids) => ids.map((id) => { const k = Object.keys(ST.q).find((x) => x.slice(x.lastIndexOf('|') + 1) === id); return k ? [ST.q[k].c, ST.q[k].w] : null; }), [qa, qb]);
    /* a note read with no answer is not ticked */
    await go(P, { view: 'wineclass', arg: burg.id + '~' + n1.id });
    const unread = await P.evaluate((id) => { if (!document.querySelector('#v88-page')) return {}; const st = v88Read(); return { read: !!(st.notes[id] && st.notes[id].read === 1), ticked: (function () { const n = v88Parse(document.querySelector('#v88-page').getAttribute('data-v88-course') + '~' + id).n; return n ? v88Ticked(n) : null; })() }; }, n1.id);
    check('a note ticked only when read and both answered: read alone not ticked, one answer not ticked, both answered ticked, each answer recorded right or wrong',
      s0 === '0' && s1.tick === '0' && half === false && s1.locked && s1.said === 'Right.' && s2.tick === '1' && /^Not this one\. The note says: /.test(s2.said[1] || '') && JSON.stringify(rec) === JSON.stringify([[1, 0], [0, 1]]) && unread.read && unread.ticked === false, ok({ s0, s1, half, s2, rec, unread }));

    /* Continue after a reload */
    await P.reload();
    await P.waitForFunction(() => typeof V32 !== 'undefined' && V32.booted && typeof v32HasHouse === 'function' && v32HasHouse(), null, { timeout: 60000 });
    await wait(P, 400);
    await go(P, { view: 'wineclass', arg: burg.id });
    const after = await P.evaluate(() => ({ count: (document.querySelector('#v88-count') || {}).textContent || '', cont: (document.querySelector('#v88-continue') || { getAttribute: () => '' }).getAttribute('data-arg'), ticks: [...document.querySelectorAll('[data-v88-note]')].map((b) => b.getAttribute('data-v88-tick')).join('') }));
    await shot(P, 'v88-course-after-reload', '', 0);
    await P.evaluate(() => { const b = document.querySelector('#v88-continue'); if (b) b.click(); });
    await wait(P, 400);
    const at2 = await pageOf(P);
    const idx2 = await P.evaluate(() => { v32Go({ view: 'wineclass', arg: '' }, 'push'); return 1; }).then(() => wait(P, 400)).then(() => P.evaluate(() => [...document.querySelectorAll('#v88-page [data-v88-course]')].map((b) => (b.querySelector('.v25row-line') || {}).textContent)));
    check('Continue after a reload: the course says 1 of 12 done, the first note ticked, and Continue opens the second note',
      after.count === '1 of 12 done' && after.ticks === '1' + '0'.repeat(11) && after.cont === burg.id + '~' + n1.id && at2 && at2.note === n1.id && idx2[1] === '1 of 12 done', ok({ after, at2, idx2 }));

    /* the store in the backup */
    const bk = await P.evaluate((s) => { const o = JSON.parse(exportPayload()); const v = o.slots && o.slots[s]; return { has: !!v, read: !!(v && v.notes && Object.keys(v.notes).length), keys: v ? Object.keys(v.notes || {}) : [], carried: !!V63_STORE.carried[s] }; }, SLOT);
    check('the store in the backup: oot-codex-wineclass-v1 a carried slot, and the backup file holds the ticked note and its answers',
      bk.has && bk.carried && bk.keys.indexOf(n0.id) >= 0, ok(bk));

    /* the doors */
    const doors = {};
    await go(P, { view: 'region', arg: 'burgundy' });
    await readyPage(P, '#v88-region');
    await wait(P, 300);
    doors.region = await P.evaluate(() => { const r = document.querySelector('#v88-region'); return r ? { after: (r.previousElementSibling || {}).id || '', ids: [...r.querySelectorAll('[data-v88="open"]')].map((b) => b.getAttribute('data-arg')) } : null; });
    await shot(P, 'v88-door-burgundy', '#v88-region', 120);
    await wide(P);
    await P.evaluate(() => { const b = document.querySelector('#v88-region [data-v88="open"]'); if (b) b.click(); });
    await wait(P, 400);
    doors.fromRegion = await pageOf(P);
    await P.evaluate(() => { location.hash = '#/v/fieldmap/burgundy-chablis'; });
    await wait(P, 900);
    doors.sheet = await P.evaluate(() => ({ view: S.view, door: !!document.querySelector('#v88-region [data-v88="open"][data-arg="wine-class-burgundy"]') }));
    await go(P, { view: 'grapes', arg: '' });
    await readyPage(P, '#v88-hub');
    doors.hub = await P.evaluate(() => { const r = document.querySelector('#v88-hub'); return r ? { after: (r.previousElementSibling || {}).id || '', arg: (r.querySelector('[data-v88="open"]') || { getAttribute: () => '' }).getAttribute('data-arg') } : null; });
    await shot(P, 'v88-door-hub', '#v88-hub', 200);
    await wide(P);
    await P.evaluate(() => { const b = document.querySelector('#v88-hub [data-v88="open"]'); if (b) b.click(); });
    await wait(P, 400);
    doors.fromHub = await pageOf(P);
    await P.evaluate(() => v72Open('menu'));
    await wait(P, 300);
    doors.service = await P.evaluate(() => { const b = document.querySelector('#v72-sheet #v88-sheet [data-v88="open"]'); return b ? b.getAttribute('data-arg') : ''; });
    await shot(P, 'v88-door-service', '', 0);
    await P.evaluate(() => { const b = document.querySelector('#v72-sheet #v88-sheet [data-v88="open"]'); if (b) b.click(); });
    await wait(P, 400);
    doors.fromService = await pageOf(P);
    doors.sheetGone = await P.evaluate(() => !document.querySelector('#v72-sheet'));
    await go(P, { view: 'houserehearsal', arg: '' });
    await readyPage(P, '#v88-rehearse');
    doors.rehearse = await P.evaluate(() => [...document.querySelectorAll('#v88-rehearse [data-v88="open"]')].map((b) => b.getAttribute('data-arg')));
    await shot(P, 'v88-door-rehearse', '#v88-rehearse', 120);
    await wide(P);
    doors.find = await P.evaluate(() => { const ids = (q) => [...String(v32SearchResults(q) || '').matchAll(/data-v88="open" data-arg="([^"]*)"/g)].map((m) => m[1]); return { cls: ids('wine class'), notes: ids('class notes'), wheel: ids('Aroma wheel'), plain: ids('burgundy') }; });
    await P.evaluate(() => v32Go({ view: 'wineclass', arg: '' }, 'push'));
    await wait(P, 300);
    doors.parent = await P.evaluate(() => v32ParentRoute());
    const three = WANT.map((w) => w[0]);
    check('the doors: Burgundy from the Burgundy region page after codex69\'s chapter and its sheets, the aroma wheel from the tasting hub, the vocabulary from the service practical, all three from Rehearse and Find ("wine class", "class notes", "aroma wheel")',
      !!doors.region && doors.region.after === 'v69-chapter' && JSON.stringify(doors.region.ids) === JSON.stringify(['wine-class-burgundy']) && doors.fromRegion && doors.fromRegion.course === 'wine-class-burgundy'
      && doors.sheet.view === 'region' && doors.sheet.door
      && !!doors.hub && doors.hub.after === 'v71-hub' && doors.hub.arg === 'wine-class-aroma-wheel' && doors.fromHub && doors.fromHub.course === 'wine-class-aroma-wheel'
      && doors.service === 'wine-class-vocabulary' && doors.fromService && doors.fromService.course === 'wine-class-vocabulary' && doors.sheetGone
      && JSON.stringify(doors.rehearse) === JSON.stringify(three)
      && JSON.stringify(doors.find.cls.slice(0, 3)) === JSON.stringify(three) && JSON.stringify(doors.find.notes.slice(0, 3)) === JSON.stringify(three) && doors.find.wheel[0] === 'wine-class-aroma-wheel' && doors.find.wheel.length === 4 && doors.find.plain.length === 0
      && doors.parent && doors.parent.view === 'houserehearsal', ok(doors));

    /* no answer counted toward a bar */
    const voc = CL.courses[2];
    for (const n of voc.notes.slice(0, 3)) {
      await go(P, { view: 'wineclass', arg: voc.id + '~' + n.id });
      await pick(P, 0, true); await pick(P, 1, false);
      await wait(P, 150);
    }
    await wide(P);
    const t1 = await tally(P);
    const house = await P.evaluate(() => { const ks = Object.keys(ST.q).filter((k) => /wcq-/.test(k)); return { n: ks.length, all: ks.every((k) => v27IsHouseKey(k)), q: v27IsHouseQ({ id: 'wcq-0123456789' }) }; });
    check('a question counted toward no Court bar, level or sitting card: the bars, the levels\' tallies and the sitting record unchanged by eight answers, every wcq key a house key, none owned or in review',
      t0 === t1 && house.n === 8 && house.all && house.q && JSON.parse(t1).srs.length === 0 && JSON.parse(t1).owned.length === 0, ok({ t0: t0.slice(0, 200), t1: t1.slice(0, 200), house }));

    /* one front, one answer */
    const fronts = await P.evaluate(() => {
      const count = () => CLASS_COURSES.courses.reduce((n, c) => n + c.notes.reduce((m, x) => m + v88Dealt(x).length, 0), 0);
      const ship = count();
      const A0 = CLASS_COURSES.courses[0].notes[0], B0 = CLASS_COURSES.courses[2].notes[0];
      const q = A0.questions[0];
      const twin = { id: 'wcq-ffffffffff', q: q.q, o: q.o.slice(), a: (q.a + 1) % 4 };
      B0.questions.push(twin); V88.shared = null;
      const planted = count(), heldA = v88Dealt(A0).indexOf(q) < 0, heldB = v88Dealt(B0).indexOf(twin) < 0;
      B0.questions.pop();
      const r = B0.questions[0], was = r.o.slice();
      r.o[(r.a + 1) % 4] = r.o[r.a]; V88.shared = null;
      const twice = v88Dealt(B0).indexOf(r) < 0;
      r.o = was; V88.shared = null;
      return { ship, planted, heldA, heldB, twice, back: count() };
    });
    check('a two answer front never dealt: every shipped question dealt, a second question with the same front and another answer holds both back, and an answer said twice among the options is held',
      fronts.ship === 76 && fronts.planted === 75 && fronts.heldA && fronts.heldB && fronts.twice && fronts.back === 76, ok(fronts));
    await go(P, { view: 'home', arg: '' });
    after0 = await level(P);
    await A.context.close();
    check('no sideways scroll at 390 on the Wine class page, the courses, a note, the doors and the answers', wideMax.length >= 9 && wideMax.every((x) => x <= 390), ok(wideMax));
  } finally {
    await browser.close();
  }
  check('over the walk the stored level never moved', before0 && after0 && after0.stored === before0.stored && after0.lv === before0.lv, ok({ before0, after0 }));
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const L = 'js/codex88.js', DC = 'js/data-class-courses.js', G = '.scripts/check-codex88.js', BC = CC + '/build-class-courses.cjs', CJ = CC + '/courses.json';
const MUTATIONS = [
  ['the layer left out of index.html', 'index.html', '<script src="js/codex88.js?v=1"></script>\n', '', 'index.html loads js/data-class-courses.js', ['static']],
  ['the courses left out of index.html', 'index.html', '<script src="js/data-class-courses.js?v=1"></script>\n', '', 'index.html loads js/data-class-courses.js', ['static']],
  ['the layer not in sw.js', 'sw.js', "  './js/codex88.js',\n", '', 'sw.js lists the layer', ['static']],
  ['the courses not in sw.js', 'sw.js', "  './js/data-class-courses.js',\n", '', 'sw.js lists the layer', ['static']],
  ['the CACHE not moved', 'sw.js', "const CACHE = 'codex-v157';", "const CACHE = 'codex-v154';", 'sw.js CACHE moved', ['static']],
  ['a dash in the layer', L, "  pageH: 'The Wine class',", "  pageH: 'The " + String.fromCharCode(0x2014) + " Wine class',", 'no dash', ['static']],
  ['a dash in the gate', G, 'No dash of any spelling in this file.', 'No dash ' + String.fromCharCode(0x2013) + ' of any spelling in this file.', 'no dash', ['static']],
  ['a dash in the build', BC, '/* build-class-courses: the three', '/* build-class-courses ' + String.fromCharCode(45, 45) + ' the three', 'no dash', ['static']],
  ['a dash in the data', DC, '"title": "The aroma wheel"', '"title": "The aroma ' + String.fromCharCode(45) + ' wheel"', 'no dash', ['static']],
  ['a dash in the courses source', CJ, '"title": "The aroma wheel"', '"title": "The aroma ' + String.fromCharCode(0x2014) + ' wheel"', 'no dash', ['static']],
  ['a let in the layer', L, "var V88_VIEW = 'wineclass';", "let V88_VIEW = 'wineclass';", 'codex88.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof v72MenuHtml === 'function') {\n  var _v88MenuHtml", "if (true) {\n  var _v88MenuHtml", 'codex88.js edits no earlier layer', ['static']],
  ['codex72 edited', 'js/codex72.js', 'function v72MenuHtml() {', 'function v72MenuHtml() { ', 'the published layers untouched', ['static']],
  ['codex87 edited', 'js/codex87.js', 'var V87_WORDS = {', 'var V87_WORDS = { ', 'the published layers untouched', ['static']],
  ['a selling word in the words', L, "  pageH: 'The Wine class',", "  pageH: 'The renowned Wine class',", 'every word codex88 shows', ['static']],
  ['a wrapper added without the map', L, "if (typeof v72MenuHtml === 'function') {\n  var _v88MenuHtml", "if (typeof v29Close === 'function') {\n  var _v88Close = v29Close;\n  v29Close = function () { return _v88Close.apply(this, arguments); };\n}\nif (typeof v72MenuHtml === 'function') {\n  var _v88MenuHtml", 'the wrap map', ['static']],
  ['the edition left undocumented', 'CLAUDE.md', '## The Wine class (codex88', '## The class (codex88', 'the edition is documented', ['static']],
  ['a note missing from its course', DC, '"id": "k-dm0l86hl"', '"id": "k-00000000"', 'every note in its course', ['data']],
  ['a question naming a fact its note lacks', DC, '"Nebbiolo"', '"Barbera"', 'every question said by its note', ['data']],
  ['the built file stale', DC, '"title": "The aroma wheel"', '"title": "The aroma wheel course"', 'the built file its build', ['data']],
  ['a note dropped from the page', L, "function v88Notes(c) { return v88List(c && c.notes).filter(function (n) { return n && /^k-[a-z0-9]+$/.test(String(n.id || '')); }); }", "function v88Notes(c) { return v88List(c && c.notes).filter(function (n, i) { return i > 0 && n && /^k-[a-z0-9]+$/.test(String(n.id || '')); }); }", 'a note missing from its course never', ['page']],
  ['a note body not the pack\'s', L, "  return body ? { id: hit.id, title: v88Str(hit.title), body: body } : null;", "  return body ? { id: hit.id, title: v88Str(hit.title), body: body.slice(0, 120) } : null;", 'a note read as the pack holds it', ['page']],
  ['a note ticked without both answers', L, "  return v88Dealt(n).every(function (q) { return a[q.id] === 1; });", "  return v88Dealt(n).some(function (q) { return a[q.id] === 1; }) || true;", 'a note ticked only when read and both answered', ['page']],
  ['an answer not recorded', L, "  v88Record(x.q, k === x.q.a);", "", 'a note ticked only when read and both answered', ['page']],
  ['the ticks not kept over a reload', L, "    if (typeof v63Write === 'function') { v63Write(V88_SLOT, v); return; }\n    localStorage.setItem(V88_SLOT, JSON.stringify(v));", "    V88.mem = v;", 'Continue after a reload', ['page']],
  ['the store missing from the backup', L, "if (typeof V63_STORE !== 'undefined' && V63_STORE && V63_STORE.carried && typeof V63_STORE.carried === 'object') V63_STORE.carried[V88_SLOT] = 'the Wine class notes ticked';", '', 'the store in the backup', ['page']],
  ['no door on the Burgundy page', L, "  if (S.view === 'region') { try { v88RegionDoor(root); } catch (e) { } }", '', 'the doors', ['page']],
  ['no door on the tasting hub', L, "  if (S.view === 'grapes') { try { v88HubDoor(root); } catch (e) { } }", '', 'the doors', ['page']],
  ['no door in the service practical', L, "    try { if (html.indexOf('id=\"v88-sheet\"') < 0) html += v88DoorHtml('v88-sheet', V88_DOORS.sheet, v88W('sheetDoorLine')); } catch (e) { }", '', 'the doors', ['page']],
  ['no door on Rehearse', L, "  if (S.view === 'houserehearsal') { try { v88RehearseDoor(root); } catch (e) { } }", '', 'the doors', ['page']],
  ['Find deaf to class notes', L, 'var V88_FIND = /(^| )(wine class|class notes?|aroma wheel)( |$)/;', 'var V88_FIND = /(^| )(wine class|aroma wheel)( |$)/;', 'the doors', ['page']],
  ['a question counted toward a bar', L, "  v27IsHouseKey = function (k) { return v88IsHouseId(k) || _v88IsHouseKey.apply(this, arguments); };", "  v27IsHouseKey = function (k) { return _v88IsHouseKey.apply(this, arguments); };", 'a question counted toward no Court bar', ['page']],
  ['a two answer front dealt', L, "    if (Object.keys(a).length > 1) by[k].forEach(function (x) { ids[x.id] = 1; });", '', 'a two answer front never dealt', ['page']],
  ['a wide page', L, "'.wrap .v88-page,.wrap .v88-find,.wrap .v88-regiondoor,.wrap .v88-door,.wrap .v88-rehearse{overflow-wrap:anywhere;max-width:100%}',", "'.wrap .v88-page,.wrap .v88-find,.wrap .v88-regiondoor,.wrap .v88-door,.wrap .v88-rehearse{overflow-wrap:anywhere;min-width:640px}',", 'no sideways scroll at 390', ['page']],
  ['the stored level moved', L, "function v88Open(arg) {\n", "function v88Open(arg) {\n  try { localStorage.setItem('codexLevel', localStorage.getItem('codexLevel') === 'master' ? 'intro' : 'master'); } catch (e) { }\n", 'over the walk the stored level never moved', ['page']],
  ['a page error', L, "function v88PageHtml(arg) {", "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v88PageHtml(arg) {", 'no page error on the walk', ['page']]
];

D.mutate('check-codex88', run, MUTATIONS, root, 'CODEX88_MUTATION').catch((e) => { console.error(e); process.exit(1); });
