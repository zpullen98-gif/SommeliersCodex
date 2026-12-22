/* check-sitting: the gate of the sitting card (codex70, 22 December 2026).

   node .scripts/check-sitting.js [Codex root]
   OOT_SHARED names the shared folder (default C:/Users/zpull/WorldTable/static/shared); PLAYWRIGHT_MODULE, or the
   playwright the machine resolves, drives a headless chromium with service workers blocked at 390 by 844, the tree
   served from disk (.scripts/lib/device.cjs). CODEX_SHOTS, when set, names a folder for screenshots.

   The sitting card on CMS and its one line on Home: three bars against 60 per cent, four named states, the weakest
   named, and nothing else. One check per rule, each named, and one mutation per check caught by name: Theory counts
   each distinct Certified question once (1,660), Beyond the guide left out; one readiness figure a page (the card
   once on CMS with the old figure folded beneath it, Home's one line, none on a subject page); no date, no countdown
   and nothing that says ready; a Régionale answer, a house drill and a six choice glass never count toward a bar; the
   four states and the weakest named; a Village mock kept beside Theory and a mock at another level not; the backup
   carrying the sitting's record. */
'use strict';
const fs = require('node:fs'), path = require('node:path');
const D = require(path.join(__dirname, 'lib', 'device.cjs'));
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
const { chromium } = D.loadPlaywright();
const ok = (o) => JSON.stringify(o).slice(0, 700);

/* the seeded device: three questions held at Village, one seen once, Régionale answers, a house schedule, twelve six
   choice glasses and three on the whole list, five service runs and two Village mocks */
function seed() {
  const Y = CODEX_SYLLABUS, bur = Y.subjects.find((s) => s.id === 'burgundy');
  const svc = Y.threads.find((t) => t.key === 'service'), beyond = Y.threads.find((t) => t.apart);
  ST.q[bur.questions[0]] = { c: 2, w: 0, s: 2 };
  ST.q[bur.questions[1]] = { c: 1, w: 0, s: 1 };
  ST.q[bur.court[0]] = { c: 3, w: 0, s: 3 };
  ST.q[svc.questions[0]] = { c: 2, w: 1, s: 2 };
  ST.q[beyond.questions[0]] = { c: 4, w: 0, s: 4 };
  bur.questions.slice(2, 7).forEach((id) => { ST.q['intro|' + id] = { c: 3, w: 0, s: 3 }; });
  ST.q['intro|' + bur.court[1]] = { c: 3, w: 0, s: 3 };
  ST.hsrs = { 'w-seed0001': { r: 3, due: '2026-12-30' }, 'w-seed0002': { r: 4, due: '2026-12-30' }, 'w-seed0003': { r: 2, due: '2026-12-30' } };
  const glasses = [];
  for (let i = 0; i < 12; i++) glasses.push({ d: '2026-12-1' + (i % 10), ok: 1, all: 0, colour: 'white' });
  glasses.push({ d: '2026-12-20', ok: 1, all: 1, colour: 'white' }, { d: '2026-12-21', ok: 1, all: 1, colour: 'red' }, { d: '2026-12-21', ok: 0, all: 1, colour: 'red' });
  const service = [];
  for (let i = 0; i < 5; i++) service.push({ d: '2026-12-1' + i, h: [1, 1, 1, 0] });
  ST.sit = { mocks: [{ d: '2026-12-20', n: 45, c: 30 }, { d: '2026-12-21', n: 45, c: 33 }], glasses: glasses, service: service, read: { chapter: {}, producers: {} } };
  stSave();
}

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const want = (p) => !parts || parts.indexOf(p) >= 0;
  const errors = [];
  const browser = await chromium.launch({ headless: true });
  const go = async (page, hash) => { await page.evaluate((h) => v32Go(v32Parse(h), 'push'), hash); await page.waitForTimeout(250); };
  const shot = async (page, name, sel) => {
    if (!shots) return;
    fs.mkdirSync(shots, { recursive: true });
    if (sel) await page.evaluate((s) => { const e = document.querySelector(s); if (e) { e.scrollIntoView({ block: 'start' }); window.scrollBy(0, -60); } }, sel);
    await page.screenshot({ path: path.join(shots, name + '.png'), fullPage: false });
  };
  const bars = (page) => page.evaluate(() => [...document.querySelectorAll('#view #v70-sit .v70-bar')].map((b) => ({ bar: b.getAttribute('data-bar'), state: b.getAttribute('data-state'), fig: b.querySelector('.v70-fig').textContent, state2: b.querySelector('.v70-state').textContent })));
  try {
    if (want('fresh')) {
      const A = await D.device(browser, { root, shared, over, errors });
      const P = A.page;
      const theory = await P.evaluate(() => { const ids = v70TheoryIds(); const beyond = CODEX_SYLLABUS.threads.filter((t) => t.apart)[0]; return { n: ids.length, distinct: new Set(ids).size, beyond: beyond.questions.filter((id) => ids.indexOf(id) >= 0).length, meta: CODEX_SYLLABUS.meta.theory }; });
      await go(P, '#/v/cms');
      const fig = await P.evaluate(() => (document.querySelector('#view #v70-sit [data-bar="theory"] .v70-fig') || {}).textContent || '');
      check('Theory: each distinct Certified question once, 1,660 of them, Beyond the guide left out',
        theory.n === 1660 && theory.distinct === 1660 && theory.beyond === 0 && theory.meta === 1660 && /of 1,660 distinct/.test(fig), ok({ theory, fig }));
      const vis = 'const vis = (n) => n.checkVisibility ? n.checkVisibility() : n.getClientRects().length > 0; const figs = () => [...document.querySelectorAll("#view *")].filter((n) => n.childElementCount === 0 && vis(n) && /answered right at least once|of [0-9,]+ distinct Certified/.test(n.textContent)).length;';
      const cms = await P.evaluate(vis + 'const old = document.getElementById("v70-old"); return { sit: document.querySelectorAll("#view #v70-sit").length, sitSeen: [...document.querySelectorAll("#view #v70-sit")].filter(vis).length, old: !!old, closed: old ? !old.open : false, inOld: old ? !!old.querySelector("button[data-go=\\"cmsready\\"]") : false, rows: document.querySelectorAll("#view button[data-go=\\"cmsready\\"]").length, figs: figs() };'.replace(/^/, '(() => {') + '})()');
      await shot(P, 'cms-sitting-fresh', '#v70-sit');
      await go(P, '#/v/cmssubject/burgundy');
      const subj = await P.evaluate('(() => {' + vis + 'return { sit: document.querySelectorAll("#view #v70-sit").length, figs: figs() }; })()');
      await go(P, '#/');
      const home = await P.evaluate('(() => {' + vis + 'return { sit: document.querySelectorAll("#view #v70-sit").length, line: [...document.querySelectorAll("#view #v70-home")].filter(vis).length, figs: figs() }; })()');
      await shot(P, 'home-sitting-fresh', '#v70-home');
      check('one readiness figure a page: the sitting card once on CMS with the old figure folded beneath it, one line on Home, none on a subject page',
        cms.sit === 1 && cms.sitSeen === 1 && cms.old && cms.closed && cms.inOld && cms.rows === 1 && cms.figs === 1 && subj.sit === 0 && subj.figs === 0 && home.sit === 0 && home.line === 1 && home.figs === 0, ok({ cms, subj, home }));
      await go(P, '#/v/cms');
      const text = await P.evaluate(() => [(document.getElementById('v70-sit') || {}).textContent || '']);
      await go(P, '#/');
      text.push(await P.evaluate(() => (document.getElementById('v70-home') || {}).textContent || ''));
      const months = /\b(?:January|February|March|April|May|June|July|August|September|October|November|December|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/;
      const bad = text.filter((t) => !t || /\b\d{4}-\d{2}-\d{2}\b|\b\d{1,2}\/\d{1,2}\b/.test(t) || months.test(t) || /\b(?:days?|weeks?|months?|countdown|ready|readiness|to go|left until)\b/i.test(t));
      check('no date, no countdown and nothing that says ready, on the card or Home\'s line', bad.length === 0, ok(text));
      const fresh = await P.evaluate(() => v70Bars().map((b) => b.state).join());
      await go(P, '#/v/cms');
      const fb = await bars(P), weakF = await P.evaluate(() => (document.getElementById('v70-weak') || {}).textContent || '');
      /* a mock at Village is kept; at Régionale it is not */
      const mocks = await P.evaluate(() => {
        const lv = activeLevel, out = [];
        ['intro', 'certified'].forEach((l) => {
          activeLevel = l;
          const qs = LEVELS.certified.bank.slice(0, 6);
          S.mode = 'mock'; S.pool = qs; S.idx = 6; S.correct = 4; S.results = qs.map((q, i) => ({ q: q, ok: i < 4, correct: i < 4, pick: 0 }));
          finish();
          out.push(v70Sit().mocks.length);
        });
        activeLevel = lv;
        return { out, last: v70Sit().mocks.slice(-1)[0], lv: activeLevel };
      });
      await go(P, '#/v/cms');
      const side = await P.evaluate(() => (document.querySelector('#view #v70-sit .v70-side') || {}).textContent || '');
      check('a Village mock is kept beside Theory, a mock at another level is not',
        mocks.out[0] === 0 && mocks.out[1] === 1 && mocks.last && mocks.last.n === 6 && mocks.last.c === 4 && /4 of 6/.test(side), ok({ mocks, side }));
      /* the backup */
      const merged = await P.evaluate(() => {
        const r = mergeStats({ stats: { q: {}, sit: { mocks: [{ d: '2026-11-01', n: 45, c: 40 }], glasses: [{ d: '2026-11-02', ok: 1, all: 1, colour: 'red' }], service: [{ d: '2026-11-03', h: [1, 0, 1, 0] }], read: { chapter: { rioja: '2026-11-04' } } } } });
        const s = v70Sit();
        return { r, mocks: s.mocks.length, glasses: s.glasses.length, service: s.service.length, chapter: s.read.chapter.rioja || '' };
      });
      check('the backup carries the sitting\'s record: an import adds the mocks, glasses, runs and marks this device lacks',
        merged.r == null && merged.mocks === 2 && merged.glasses === 1 && merged.service === 1 && merged.chapter === '2026-11-04', ok(merged));
      await A.context.close();

      const B = await D.device(browser, { root, shared, over, errors });
      const Q = B.page;
      await Q.evaluate(seed);
      await go(Q, '#/v/cms');
      const sb = await bars(Q);
      const counts = await Q.evaluate(() => ({ t: v70Theory(), g: v70Tasting(), s: v70Service(), weak: (document.getElementById('v70-weak') || {}).textContent || '' }));
      await shot(Q, 'cms-sitting-seeded', '#v70-sit');
      await go(Q, '#/');
      const homeLine = await Q.evaluate(() => (document.getElementById('v70-home') || {}).textContent || '');
      await shot(Q, 'home-sitting-seeded', '#v70-home');
      check('a Régionale answer never counts toward a bar: Theory holds the three questions held at Village and none of the six held at Régionale',
        counts.t.m === 3 && counts.t.seen === 4 && /^3 of 1,660/.test(sb[0] ? sb[0].fig : ''), ok(counts.t));
      check('a house drill never counts toward a bar: Service reads its five marked runs alone, the house schedule never',
        counts.s.n === 5 && counts.s.p === 75 && counts.s.state === 'at', ok(counts.s));
      check('a six choice glass never counts toward Tasting: the three glasses with the whole list offered alone',
        counts.g.n === 3 && counts.g.m === 2 && counts.g.state === 'thin', ok(counts.g));
      check('the four named states and the weakest named: Not begun three times on a fresh device, then Too little to read, Too little to read and At 60 per cent or over, the weakest Theory',
        fresh === 'none,none,none' && fb.every((b) => b.state2 === 'Not begun') && /The weakest: Theory, not begun\./.test(weakF)
        && sb.map((b) => b.state2).join() === 'Too little to read,Too little to read,At 60 per cent or over' && /The weakest: Theory, too little to read\./.test(counts.weak)
        && /Theory too little to read, Tasting too little to read, Service at 60 per cent or over\. The weakest: Theory\./.test(homeLine), ok({ fresh, fb, weakF, sb, weak: counts.weak, homeLine }));
      await B.context.close();
    }
  } finally {
    await browser.close();
  }
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const L = 'js/codex70.js';
const MUTATIONS = [
  ['a question counted twice in Theory', L, "if (v70Own(seen, id)) return; seen[id] = 1; out.push(id);", "seen[id] = 1; out.push(id);", 'Theory: each distinct Certified question once', ['fresh']],
  ['a second readiness figure on CMS', L, "  if (li) {\n    var d = v70Frag(", "  if (false) {\n    var d = v70Frag(", 'one readiness figure a page', ['fresh']],
  ['a countdown drawn', L, "  sitLine: 'The Certified examination: three sections, each against 60 per cent.',", "  sitLine: 'The Certified examination: three sections, each against 60 per cent. 40 days to go.',", 'no date, no countdown', ['fresh']],
  ['a Régionale answer counted toward Theory', L, "ST.q) ? ST.q[id] : null; return !!(r && Number(r.s) >= 2);", "ST.q) ? (ST.q[id] || ST.q['intro|' + id]) : null; return !!(r && Number(r.s) >= 2);", 'a Régionale answer never counts', ['fresh']],
  ['a house drill counted toward Service', L, "  var runs = v70List(v70Sit().service);", "  var runs = v70List(v70Sit().service).concat(Object.keys(ST.hsrs || {}).map(function () { return { h: [1, 1, 1, 1] }; }));", 'a house drill never counts', ['fresh']],
  ['a six choice glass counted toward Tasting', L, "return g && g.all === 1; }).slice(-12);", "return !!g; }).slice(-12);", 'a six choice glass never counts', ['fresh']],
  ['the weakest misnamed', L, "    if (a < c || (a === c && b.p < w.p)) w = b;", "    if (a > c) w = b;", 'the four named states and the weakest named', ['fresh']],
  ['a Régionale mock kept beside Theory', L, "S.mode === 'mock' && typeof activeLevel !== 'undefined' && activeLevel === 'certified' && n >= 5", "S.mode === 'mock' && n >= 5", 'a Village mock is kept beside Theory', ['fresh']],
  ['the backup leaving the sitting behind', L, "      if (out == null && Object.keys(b).length) {", "      if (false) {", 'the backup carries the sitting\'s record', ['fresh']],
  ['a page error', L, "function v70Click(ev) {", "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v70Click(ev) {", 'no page error on the walk', ['fresh']]
];

D.mutate('check-sitting', run, MUTATIONS, root, 'SITTING_MUTATION').catch((e) => { console.error(e); process.exit(1); });
