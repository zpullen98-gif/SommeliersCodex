/* check-session: the chained session of codex73, walked on a seeded device.

   node .scripts/check-session.js [Codex root]
   OOT_SHARED names the shared folder (default C:/Users/zpull/WorldTable/static/shared); PLAYWRIGHT_MODULE, or the
   playwright the machine resolves, drives a headless chromium with service workers blocked at 390 by 844, the tree
   served from disk (.scripts/lib/device.cjs). CODEX_SHOTS, when set, names a folder for screenshots.

   A device at Village is seeded with an item due in every schedule the session reads (.scripts/lib/session-seed.cjs),
   and the session behind Home's Start is walked through the sheet's own buttons: ended halfway, then started again
   and walked to its end. One check per rule, one mutation per check caught by name: every part dealt, the deck from
   every schedule; every grade in its own store at the moment the session moves on (a spy on the one move reads the
   store then); each question once; End keeps what was done and leaves the rest due; the whole session ends with
   every grade counted; no page error. */
'use strict';
const fs = require('node:fs'), path = require('node:path');
const D = require(path.join(__dirname, 'lib', 'device.cjs'));
const SS = require(path.join(__dirname, 'lib', 'session-seed.cjs'));
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
const ok = (o) => JSON.stringify(o).slice(0, 700);
let chromium = null;

/* walks n items (all when n is null): the entry before the tap, after it, and for a question before Next */
async function walk(page, n) {
  const out = [];
  for (let i = 0; n == null || i < n; i++) {
    const it = await SS.showing(page);
    if (!it) break;
    const before = await SS.entry(page, it);
    await SS.grade(page, it, i % 3 !== 2);
    const mid = await SS.entry(page, it);
    await SS.next(page, it);
    out.push({ it, before, mid, after: await SS.entry(page, it) });
    if (out.length > 120) break;
  }
  return out;
}

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  if (!chromium) chromium = D.loadPlaywright().chromium;
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const shot = async (page, name) => { if (!shots) return; fs.mkdirSync(shots, { recursive: true }); await page.screenshot({ path: path.join(shots, name + '.png'), fullPage: false }); };
  const go = async (page, hash) => { await page.evaluate((h) => v32Go(v32Parse(h), 'push'), hash); await page.waitForTimeout(200); };
  try {
    const init = () => { try { localStorage.setItem('codexLevel', 'certified'); localStorage.setItem('codexLevelChosen', '1'); } catch (e) { } };
    const A = await D.device(browser, { root, shared, over, errors, init });
    const P = A.page;
    const seeded = await SS.seed(P);
    await SS.arm(P);
    await go(P, '#/v/cmssubject/cocktails');
    await go(P, '#/');
    await P.evaluate(() => document.getElementById('v73-start').click());
    const deal = await P.evaluate(() => V73.run.parts.map((p) => ({ key: p.key, n: p.items.length, kinds: [...new Set(p.items.map((x) => x.t === 'card' ? x.c.kind + (x.c.id.indexOf('cms:') === 0 ? ':cms' : '') : (x.t === 'q' ? x.src : x.t)))].sort().join() })));
    await shot(P, 'session-seeded');
    const ids = await P.evaluate(() => { const o = []; V73.run.parts.forEach((p) => p.items.forEach((x) => { if (x.t === 'q') o.push(x.q.id); })); return o; });
    check('a seeded session deals every part in order (the floor, the cards due, the questions due, something new, a line aloud), the deck from every schedule and the pool from every source',
      deal.map((p) => p.key).join() === 'floor,cards,questions,new,aloud' && deal.every((p) => p.n > 0)
        && ['champ', 'flag', 'gtable', 'house', 'region:cms', 'service'].every((k) => deal[1].kinds.split(',').indexOf(k) >= 0)
        && ['courtq', 'level'].every((k) => deal[2].kinds.split(',').indexOf(k) >= 0), ok({ deal, seeded }));
    /* End halfway */
    const half = await walk(P, 9);
    await P.evaluate(() => document.getElementById('v73-end').click());
    await shot(P, 'session-ended');
    const ended = await P.evaluate(() => ({ ended: (document.getElementById('v73-done') || { getAttribute: () => '' }).getAttribute('data-ended'), kept: (document.getElementById('v73-kept') || { textContent: '' }).textContent, log: V73.run.log.length, left: [...document.querySelectorAll('#v73-parts li[data-state="left"]')].length }));
    await SS.reload(P);
    await SS.arm(P);
    const keptAfter = [];
    for (const h of half) keptAfter.push((await SS.entry(P, h.it)) === h.after);
    await go(P, '#/');
    await P.evaluate(() => document.getElementById('v73-start').click());
    const again = await P.evaluate(() => { const o = []; V73.run.parts.forEach((p) => p.items.forEach((x) => { if (x.t !== 'aloud') o.push(x.t === 'q' ? x.q.id : (x.t === 'card' ? x.c.id : (x.id || x.wine))); })); return o; });
    const graded = half.filter((h) => h.it.t !== 'aloud').map((h) => h.it.id);
    const redealt = graded.filter((id) => again.indexOf(id) >= 0);
    check('End stops cleanly halfway and keeps what was done: every grade still in its store after a reload, the summary counts them, and the next session deals none of them again and the rest still due',
      ended.ended === '1' && /Kept: 9 graded/.test(ended.kept) && ended.log === 9 && ended.left > 0 && keptAfter.every(Boolean) && redealt.length === 0 && again.length > 0, ok({ ended, keptAfter, redealt, again: again.length }));
    /* the rest of the session, to its end */
    const rest = await walk(P, null);
    await shot(P, 'session-done');
    const done = await P.evaluate(() => ({ over: v73Over(V73.run), ended: (document.getElementById('v73-done') || { getAttribute: () => '' }).getAttribute('data-ended'), kept: (document.getElementById('v73-kept') || { textContent: '' }).textContent, log: V73.run.log.length, moves: window.__v73moves.slice() }));
    const all = half.concat(rest);
    const unstored = all.filter((h) => h.before === h.mid || h.before === h.after).map((h) => h.it.t + ' ' + h.it.id);
    const late = done.moves.filter((m) => m.it && rest.some((h) => h.it.id === m.it.id && h.it.t === m.it.t && h.before === m.at)).map((m) => m.it.t + ' ' + m.it.id);
    check('every grade is written to its own store at the tap, before the session moves on (the store read at the moment of each move)',
      all.length > 15 && unstored.length === 0 && late.length === 0 && done.moves.length >= rest.length, ok({ unstored, late, n: all.length, moves: done.moves.length }));
    const qids = all.filter((h) => h.it.t === 'q').map((h) => h.it.id).concat(ids);
    const twice = ids.filter((id, i) => ids.indexOf(id) !== i);
    check('each question once in a session: the seeded Cocktails question due and never answered is dealt once, among the questions due, never again as something new',
      twice.length === 0 && ids.filter((id) => id === seeded.dup).length === 1 && qids.length > 0, ok({ twice, dup: seeded.dup }));
    check('the whole session ends cleanly: every part done or skipped, and the summary counts every grade of the sitting',
      done.over && done.ended === '0' && done.log === rest.length && new RegExp('Kept: ' + rest.length + ' graded').test(done.kept), ok({ done: { over: done.over, ended: done.ended, kept: done.kept, log: done.log }, rest: rest.length }));
    await A.context.close();
  } finally {
    await browser.close();
  }
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const L = 'js/codex73.js';
const MUTATIONS = [
  ['the Champagne houses left out of the deck', L, "  if (h && typeof v59DueCards === 'function') v73Try(function () { return v59DueCards(); }, []).forEach(function (c) { add(c, 'champ'); });\n", '', 'a seeded session deals every part', null],
  ['a card graded after the session moves', L, "{ v73GradeCard(it.c, act === 'got'); v73Log(run, it, act === 'got'); v73Move(run); return; }", "{ v73Move(run); v73GradeCard(it.c, act === 'got'); v73Log(run, it, act === 'got'); return; }", 'every grade is written to its own store', null],
  ['a question as something new dealt again', L, "return v73Unseen(q) && !seen[q.id] && !seen['k:' + v73Key(q)]; });", "return v73Unseen(q); });", 'each question once', null],
  ['End losing the questions answered', L, "  run.ended = 1;\n  v73Save();", "  run.ended = 1;\n  run.log.forEach(function (x) { if (x.key && ST.q) delete ST.q[x.key]; if (x.t === 'pour' && ST.hmarks) delete ST.hmarks['say:' + x.id]; });\n  v73Save();", 'End stops cleanly halfway', null],
  ['the summary missing a grade', L, "    var n = run.log.length;", "    var n = Math.max(0, run.log.length-1);", 'the whole session ends cleanly', null],
  ['a page error', L, "function v73Click(ev) {", "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v73Click(ev) {", 'no page error on the walk', null]
];

D.mutate('check-session', run, MUTATIONS, root, 'SESSION_MUTATION').catch((e) => { console.error(e); process.exit(1); });
