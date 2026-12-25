/* check-codex74: the gate of codex74, At the card.

   node .scripts/check-codex74.js [Codex root]
   OOT_SHARED names the shared folder (default C:/Users/zpull/WorldTable/static/shared), whose pack the checks read
   for the truth of the keys and the asks; PLAYWRIGHT_MODULE, or the playwright the machine resolves, drives a
   headless chromium with service workers blocked at 390 by 844, the tree served from disk (.scripts/lib/device.cjs).
   CODEX_SHOTS, when set, names a folder for screenshots.

   One check per rule of the layer, each named, and one mutation per check caught by name: the layer wired after
   codex73 and the worker moved; the voice and the chain's rules; the store documented; the keys on the card, only
   those the pack holds and none on a past wine; the List's filter row and Find's, counting no past wine; Find's
   search answering the key words; The guest says, served cards only, grouped from the data, its door under Dishes
   and in Find, no lineup check shown as a guest's answer; Yours to answer with the card's facts, his words kept as
   typed with their date through a reload; the backup carrying the slot (version 6), an older backup still
   restoring, a repeat import adding nothing; House notes' export carrying his words beside a pack the engine still
   reads; tonight's note on the card and under Before service today, out of both views tomorrow and still on the
   card's earlier notes, never deleted; a fresh device; the stored level never moved. */
'use strict';
const fs = require('node:fs'), path = require('node:path');
const D = require(path.join(__dirname, 'lib', 'device.cjs'));
const WRAPMAP = require(path.join(__dirname, 'wrap-map.cjs'));
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
const ok = (o) => JSON.stringify(o).slice(0, 700);
let chromium = null;

/* the truth, read from the pack in node: the served wines' keys and the served cards' asks */
const PACK = JSON.parse(fs.readFileSync(path.join(shared, 'packs', 'brennans-new-orleans.v1.oothouse.json'), 'utf8')).house;
const isPast = (x) => /^\s*Past /.test(String((x && x.section) || ''));
const SCALE = { sweet: ['dry', 'off dry', 'sweet'], body: ['light', 'medium', 'full'], oak: ['none', 'some', 'marked'], fizz: ['still', 'sparkling'] };
const served = PACK.wines.filter((w) => !isPast(w));
const keysOf = (w) => { const o = {}; Object.keys(SCALE).forEach((k) => { const v = w.keys && w.keys[k]; if (typeof v === 'string' && SCALE[k].indexOf(v) >= 0) o[k] = v; }); return o; };
const TRUTH = {}; served.forEach((w) => { TRUTH[w.id] = keysOf(w); });
const COUNT = {
  dry: served.filter((w) => TRUTH[w.id].sweet === 'dry').length,
  full: served.filter((w) => TRUTH[w.id].body === 'full').length,
  oaky: served.filter((w) => /^(some|marked)$/.test(TRUTH[w.id].oak || '')).length,
  sparkling: served.filter((w) => TRUTH[w.id].fizz === 'sparkling').length
};
const SERVED_IDS = {}; served.forEach((w) => { SERVED_IDS[w.id] = 1; }); PACK.dishes.filter((d) => !isPast(d)).forEach((d) => { SERVED_IDS[d.id] = 1; });
/* a lineup check, by this gate's own reading: stock, the vintage in tonight, the house's policy */
const LINEUP = /check the cellar|before I promise|availability|in tonight|open tonight|manager|wine director|price all night|be rung|take (the|a|it) (bottle )?home|number on our bottle/i;
const rawLineup = []; [PACK.wines, PACK.dishes].forEach((list) => list.filter((x) => !isPast(x)).forEach((x) => (x.kept || []).forEach((k) => {
  if (k.q !== 'What do guests ask?') return;
  const re = /Asked:\s*([^\n]+)\n+\s*Answer:\s*([^\n]+)/g; let m;
  while ((m = re.exec(k.a))) if (LINEUP.test(m[1] + ' ' + m[2])) rawLineup.push(x.id + ' ' + m[1]);
})));
const four = served.find((w) => Object.keys(TRUTH[w.id]).length === 4);
const two = served.find((w) => Object.keys(TRUTH[w.id]).length === 2);
const one = served.find((w) => Object.keys(TRUTH[w.id]).length === 1);
const still = served.find((w) => /^\d{4}$/.test(String(w.vintage)) && TRUTH[w.id].fizz === 'still' && TRUTH[w.id].oak);
const nv = served.find((w) => TRUTH[w.id].fizz === 'sparkling' && !/^\d{4}$/.test(String(w.vintage)));
const cardText = (w) => { const t = []; const add = (v) => { if (typeof v === 'string') t.push(v); else if (v && typeof v === 'object' && typeof v.value === 'string') t.push(v.value); }; ['profile', 'style', 'serve', 'why'].forEach((k) => add(w[k])); (w.kept || []).forEach((k) => t.push(k.a)); return t.join('\n').replace(/\s+/g, ' '); };
const TYPED = 'Ready now, I\'d say; give it 20 minutes in the decanter!  ';
const NOTE = 'Two bottles left: open one at six, keep one for table 12.';
const NOTE2 = 'Bin 41 is the backup tonight.';

async function booted(page) {
  await page.waitForFunction(() => typeof V32 !== 'undefined' && V32.booted && typeof v32HasHouse === 'function' && v32HasHouse(), null, { timeout: 60000 });
  await page.evaluate(() => Promise.resolve(typeof V27_BOOT_PACK !== 'undefined' ? V27_BOOT_PACK : null).then(() => 1, () => 1));
  await page.waitForTimeout(250);
}

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const want = (p) => !parts || parts.indexOf(p) >= 0;

  if (want('static')) {
    const index = read('index.html'), sw = read('sw.js'), src = read('js/codex74.js'), doc = read('CLAUDE.md') || '';
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    check('index.html loads js/codex74.js once with ?v=, after codex73.js and before boot.js',
      index.split('js/codex74.js?v=').length === 2 && at('codex74.js') === at('codex73.js') + 1 && at('boot.js') > at('codex74.js'));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    check('sw.js is codex-v140 or later and lists ./js/codex74.js once, after ./js/codex73.js',
      cache >= 140 && sw.split("'./js/codex74.js'").length === 2 && sw.indexOf("'./js/codex74.js'") > sw.indexOf("'./js/codex73.js'"), 'codex-v' + cache);
    const mine = ['js/codex74.js', '.scripts/check-codex74.js'];
    const dashes = mine.map((f) => [f, D.voiceProblems(read(f) || '')]).filter((x) => x[1].length);
    check('codex74.js and its gate: no dash of any spelling', dashes.length === 0, ok(dashes));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''").replace(/\/(?:[^/\\\n]|\\.)+\/[gimsuy]*/g, '//');
    check('codex74.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var _v74\w+ = (\w+);/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      if (!new RegExp("^\\s*if \\(typeof " + m[1] + " === 'function'\\) \\{\\s*$").test(lines[i-1] || '')) unguarded.push(m[1]);
    });
    check('codex74.js edits no earlier layer: every wrapper (' + wraps.length + ') is typeof guarded, the guard on the line above it', wraps.length >= 8 && unguarded.length === 0, unguarded.join(', '));
    const w = (function () { const m = /var V74_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wp = w.split('\n').map(D.voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex74 shows is V74_WORDS\'s, in the voice of the house, with no judging superlative and nobody named',
      w.length > 0 && wp.length === 0 && !/\b(best|finest|greatest|perfect|ultimate|legendary|iconic|superb|noblest|most famous)\b/i.test(w) && !/sommelier/i.test(w), wp.join('; '));
    const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
    check('the store is one named slot, documented: V74_SLOT is v74own in the layer, and CLAUDE.md names ST.v74own with the backup and the export',
      /var V74_SLOT = 'v74own';/.test(src) && /ST\.v74own/.test(doc) && /codexOwn/.test(doc) && /version 6/.test(doc));
  }

  if (parts && parts.every((p) => p === 'static')) return results;
  if (!chromium) chromium = D.loadPlaywright().chromium;
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const go = async (page, route) => { await page.evaluate((r) => v32Go(r, 'push'), route); await page.waitForTimeout(300); };
  const shot = async (page, name, sel) => {
    if (!shots) return;
    fs.mkdirSync(shots, { recursive: true });
    if (sel) await page.evaluate((s) => { const e = document.querySelector(s); if (e) { e.scrollIntoView({ block: 'start' }); window.scrollBy(0, -60); } }, sel);
    await page.screenshot({ path: path.join(shots, name + '.png'), fullPage: false });
  };
  const plantPast = (page) => page.evaluate(() => {
    const h = v28House(), p = h.wines.filter(v60IsPast);
    p.forEach((w) => { w.keys = { sweet: 'dry', body: 'full', oak: 'marked', fizz: 'sparkling' }; });
    return p.map((w) => w.id);
  });
  const level = (page) => page.evaluate(() => ({ lv: activeLevel, stored: localStorage.getItem('codexLevel') }));
  let carried = null, before0 = null, after0 = null, mid0 = null;
  try {
    if (want('page')) {
      const A = await D.device(browser, { root, shared, over, errors });
      const P = A.page;
      before0 = await level(P);
      const pastIds = await plantPast(P);
      /* the keys on the card */
      const cards = [];
      for (const w of [four, two, one].filter(Boolean)) {
        await go(P, { view: 'cellar', arg: w.id });
        cards.push(await P.evaluate((id) => {
          const h = document.getElementById('v28-h'), k = document.getElementById('v74-keys');
          const chips = [...document.querySelectorAll('#v74-keys li')].map((l) => [l.getAttribute('data-key'), l.getAttribute('data-v')]);
          let near = false, e = h; for (let i = 0; i < 3 && e; i++) { e = e.nextElementSibling; if (e === k) near = true; }
          return { id, chips, near };
        }, w.id));
        if (w === four) await shot(P, 'card-keys');
      }
      const all = await P.evaluate((ids) => { const h = v28House(), o = {}; h.wines.forEach((w) => { o[w.id] = v74Keys(w); }); return { o, past: ids.map((id) => [id, v28CardHtml(id).indexOf('v74-keys') >= 0, Object.keys(v74Keys(h.wines.find((w) => w.id === id))).length]) }; }, pastIds);
      const wrongCards = cards.filter((c) => JSON.stringify(Object.fromEntries(c.chips)) !== JSON.stringify(TRUTH[c.id]) || !c.near);
      const wrongAll = Object.keys(TRUTH).filter((id) => JSON.stringify(all.o[id]) !== JSON.stringify(TRUTH[id]));
      const pastBad = all.past.filter((p) => p[1] || p[2]);
      check('the keys on the card: chips under the name, only the keys the pack holds (four, two or one), none on a past wine even when one carries keys',
        cards.length === 3 && wrongCards.length === 0 && wrongAll.length === 0 && pastIds.length > 0 && pastBad.length === 0, ok({ wrongCards, wrongAll: wrongAll.slice(0, 5), pastBad, cards }));
      /* the List's filter row */
      await go(P, { view: 'brennans' });
      const list = await P.evaluate(async (past) => {
        const wait = () => new Promise((r) => setTimeout(r, 300));
        const o = { chips: [...document.querySelectorAll('#v74-filters button')].map((b) => [b.getAttribute('data-f'), Number(b.getAttribute('data-n')), b.textContent]) };
        o.under = !!document.querySelector('#v28 .v28-bar + #v74-filters');
        o.shown = {};
        for (const f of ['dry', 'full', 'oaky', 'sparkling']) {
          document.querySelector('#v74-filters [data-f="' + f + '"]').click(); await wait();
          o.shown[f] = [...new Set([...document.querySelectorAll('#v28-rows [data-v28="open"][data-id]')].map((b) => b.getAttribute('data-id')))];
          o.pressed = (document.querySelector('#v74-filters [aria-pressed="true"]') || {}).getAttribute ? document.querySelector('#v74-filters [aria-pressed="true"]').getAttribute('data-f') : '';
          if (f === 'oaky') document.getElementById('v74-filters').scrollIntoView();
          document.querySelector('#v74-filters [data-f="' + f + '"]').click(); await wait();
        }
        o.passPast = past.filter((id) => ['dry', 'full', 'oaky', 'sparkling'].some((f) => v74Passes(v28House().wines.find((w) => w.id === id), f)));
        o.back = document.querySelectorAll('#v28-rows [data-v28="open"][data-id]').length;
        return o;
      }, pastIds);
      const listBad = [];
      ['dry', 'full', 'oaky', 'sparkling'].forEach((f) => {
        const c = (list.chips.find((x) => x[0] === f) || []);
        if (c[1] !== COUNT[f]) listBad.push(f + ' count ' + c[1] + ' not ' + COUNT[f]);
        const ids = list.shown[f] || [];
        if (ids.length !== COUNT[f]) listBad.push(f + ' shows ' + ids.length);
        ids.forEach((id) => { const k = TRUTH[id]; if (!k) listBad.push('past or unknown ' + id); else if (f === 'dry' ? k.sweet !== 'dry' : f === 'full' ? k.body !== 'full' : f === 'oaky' ? !/^(some|marked)$/.test(k.oak || '') : k.fizz !== 'sparkling') listBad.push(f + ' ' + id); });
      });
      await P.evaluate(() => { v28State().v74f = 'oaky'; render(); });
      await P.waitForTimeout(300);
      await shot(P, 'list-filter', '#v74-filters');
      await P.evaluate(() => { v28State().v74f = ''; render(); });
      check('the List\'s filter row: Dry, Full, Oaky and Sparkling under the search, each counting the served wines the card calls so and showing those alone, never a past wine',
        list.under && list.chips.map((c) => c[0]).join() === 'dry,full,oaky,sparkling' && /^Dry \d/.test(list.chips[0][2]) && listBad.length === 0 && list.passPast.length === 0 && list.back > COUNT.sparkling, ok({ listBad: listBad.slice(0, 6), chips: list.chips, passPast: list.passPast }));
      /* Find */
      await go(P, { view: 'home' });
      const find = await P.evaluate(async () => {
        const wait = () => new Promise((r) => setTimeout(r, 400));
        const o = { row: !!document.getElementById('v74-findkeys-v66-in') };
        const b = document.querySelector('#v74-findkeys-v66-in [data-f="sparkling"]'); if (b) b.click(); await wait();
        const hit = () => { const s = document.getElementById('v74-findhits'); return s ? { n: Number(s.getAttribute('data-n')), ids: [...s.querySelectorAll('[data-v74="wine"]')].map((x) => x.getAttribute('data-id')) } : { n: -1, ids: [] }; };
        o.typed = document.getElementById('v66-in').value; o.sparkling = hit();
        const type = async (q) => { const i = document.getElementById('v66-in'); i.value = q; i.dispatchEvent(new Event('input', { bubbles: true })); await wait(); return hit(); };
        o.full = await type('full'); o.oaky = await type('oaky'); o.dryr = await type('dry riesling');
        o.dryrNames = o.dryr.ids.map((id) => v28House().wines.find((w) => w.id === id)).map((w) => [w.id, /riesling/i.test([w.name, w.producer, w.wine, w.region, JSON.stringify(w.grapes || ''), JSON.stringify(w.style || '')].join(' '))]);
        return o;
      });
      await shot(P, 'find-keys', '#v66-find-h');
      const findBad = [];
      [['sparkling', 'sparkling'], ['full', 'full'], ['oaky', 'oaky']].forEach(([k, f]) => { if (find[k].n !== COUNT[f]) findBad.push(k + ' ' + find[k].n + ' not ' + COUNT[f]); find[k].ids.forEach((id) => { if (!TRUTH[id]) findBad.push('past ' + id); }); });
      find.dryr.ids.forEach((id) => { if (!TRUTH[id] || TRUTH[id].sweet !== 'dry') findBad.push('not dry ' + id); });
      check('Find: a filter row under its box that types the key word, and its search answering dry, full, oaky and sparkling with the served wines the card calls so, a word beside them narrowing it',
        find.row && find.typed === 'sparkling' && findBad.length === 0 && find.dryr.n > 0 && find.dryrNames.every((x) => x[1]), ok({ findBad, find }));
      /* The guest says */
      await go(P, { view: 'housedishes' });
      const gs = await P.evaluate(async () => {
        const wait = () => new Promise((r) => setTimeout(r, 300));
        const o = { door: !!document.getElementById('v74-guest-door') };
        const d = document.querySelector('#v74-guest-door button'); if (d) d.click(); else v74OpenGuest('');
        await wait();
        o.hash = location.hash; o.view = S.view;
        o.groups = [...document.querySelectorAll('.v74-group')].map((g) => g.getAttribute('data-g'));
        o.entries = [...document.querySelectorAll('.v74-asks li')].map((li) => [li.getAttribute('data-id'), li.querySelector('.v74-ask').textContent.replace(/^Asked: /, ''), li.querySelector('.v74-ans').textContent]);
        const first = document.querySelector('.v74-asks [data-v74="wine"]'); o.firstId = first ? first.getAttribute('data-id') : '';
        return o;
      });
      await shot(P, 'guest-says', '#v74-guest');
      await P.evaluate(() => { const g = document.getElementById('v74-g-g-dry'); if (g) { g.open = true; g.scrollIntoView(); } });
      await shot(P, 'guest-says-group');
      const door = await P.evaluate(async (id) => { document.querySelector('.v74-asks [data-v74="wine"][data-id="' + id + '"]').click(); await new Promise((r) => setTimeout(r, 300)); return { view: S.view, card: !!document.getElementById('v28-card'), hash: location.hash }; }, gs.firstId);
      await go(P, { view: 'home' });
      const gfind = await P.evaluate(async () => {
        const i = document.getElementById('v66-in'); i.value = 'oaky'; i.dispatchEvent(new Event('input', { bubbles: true }));
        await new Promise((r) => setTimeout(r, 400));
        const b = document.querySelector('#v74-findguest [data-v74="guestsays"][data-g="g_oak"]');
        if (b) b.click(); await new Promise((r) => setTimeout(r, 400));
        const g = document.getElementById('v74-g-g-oak');
        return { row: !!b, view: S.view, open: !!(g && g.open) };
      });
      mid0 = await level(P);
      const gPast = gs.entries.filter((e) => !SERVED_IDS[e[0]]).map((e) => e[0]);
      check('The guest says: its door under Dishes and in Find, served wines\' and dishes\' asks alone, grouped by what the guest says (something dry, not too oaky, nothing too heavy, like another wine), each a door to its card',
        gs.door && gs.view === 'guestsays' && /guestsays/.test(gs.hash) && gs.entries.length > 500 && gPast.length === 0 && ['g_dry', 'g_oak', 'g_light'].every((g) => gs.groups.indexOf(g) >= 0) && gs.groups.some((g) => g.indexOf('like:') === 0) && gs.groups.some((g) => g.indexOf('d_') === 0)
        && door.view === 'cellar' && door.card && gfind.row && gfind.view === 'guestsays' && gfind.open, ok({ door, gfind, gPast: gPast.slice(0, 5), n: gs.entries.length, groups: gs.groups.slice(0, 8) }));
      const shownLineup = gs.entries.filter((e) => LINEUP.test(e[1] + ' ' + e[2]));
      check('a lineup check (stock, the vintage in tonight, the house\'s policy) is never shown as a guest\'s answer in The guest says, though the served cards hold them',
        rawLineup.length >= 10 && shownLineup.length === 0, ok({ raw: rawLineup.length, shown: shownLineup.slice(0, 4) }));
      /* Yours to answer */
      await go(P, { view: 'cellar', arg: still.id });
      const yours = await P.evaluate(async (a) => {
        const o = { asks: [...document.querySelectorAll('#v74-yours .v74-ask-row')].map((r) => r.getAttribute('data-ask')) };
        o.facts = [...document.querySelectorAll('#v74-yours .v74-facts li')].map((l) => l.textContent);
        document.getElementById('v74-yt-ready').value = a.typed;
        document.querySelector('[data-v74="yours"][data-ask="ready"]').click();
        o.shown = (document.querySelector('#v74-y-ready .v74-words') || {}).textContent;
        o.when = (document.querySelector('#v74-y-ready .v74-when') || {}).textContent;
        const st = JSON.parse(localStorage.getItem('codexStats'));
        o.stored = st.v74own && st.v74own.yours[a.id] && st.v74own.yours[a.id].ready;
        o.day = v74Day();
        document.getElementById('v74-yt-ready').value = 'Second thought: open it at the table.';
        document.querySelector('[data-v74="yours"][data-ask="ready"]').click();
        o.after = ((((JSON.parse(localStorage.getItem('codexStats')).v74own || {}).yours || {})[a.id] || {}).ready || []).map((e) => e.t);
        document.getElementById('v74-yt-oak').value = 'Some oak, well hidden.';
        document.querySelector('[data-v74="yours"][data-ask="oak"]').click();
        return o;
      }, { typed: TYPED, id: still.id });
      await shot(P, 'yours-saved', '#v74-yours');
      await P.reload();
      await booted(P);
      await go(P, { view: 'cellar', arg: still.id });
      const reloaded = await P.evaluate(() => ({ old: [...document.querySelectorAll('#v74-y-ready .v74-yours-old .v74-words')].map((x) => x.textContent), last: (document.querySelector('#v74-y-ready > .v74-his .v74-words') || {}).textContent }));
      await shot(P, 'yours-reloaded', '#v74-yours');
      await go(P, { view: 'cellar', arg: nv.id });
      const nvAsks = await P.evaluate(() => [...document.querySelectorAll('#v74-yours .v74-ask-row')].map((r) => r.getAttribute('data-ask')));
      const text = cardText(still);
      const strange = yours.facts.filter((f) => !/^The \d{4} vintage|^The card's key: /.test(f) && text.indexOf(f.replace(/\s+/g, ' ')) < 0);
      check('Yours to answer on a served card: is it ready, should it be decanted, how sweet, how oaky (a sparkling wine with no vintage is asked neither of the first two), each with the card\'s own facts and a place for his sentence',
        yours.asks.join() === 'ready,decant,sweet,oak' && nvAsks.join() === 'sweet,oak' && yours.facts.length >= 3 && strange.length === 0, ok({ asks: yours.asks, nvAsks, strange }));
      check('his words are kept exactly as typed, with their date, through a reload, and a second answer keeps the first under it, never rewritten',
        yours.shown === TYPED && Array.isArray(yours.stored) && yours.stored.length === 1 && yours.stored[0].t === TYPED && yours.stored[0].d === yours.day && /^Yours, \d+ \w+ \d{4}:$/.test(yours.when)
        && yours.after.length === 2 && yours.after[0] === TYPED && reloaded.old.length === 1 && reloaded.old[0] === TYPED && reloaded.last === 'Second thought: open it at the table.', ok({ yours, reloaded }));
      /* tonight's note, today */
      await go(P, { view: 'cellar', arg: still.id });
      const note = await P.evaluate((n) => { document.getElementById('v74-nt').value = n; document.querySelector('[data-v74="note"]').click(); return { card: (document.getElementById('v74-tonight-card') || {}).textContent || '' }; }, NOTE);
      await shot(P, 'note-today', '#v74-note');
      await go(P, { view: 'houserehearsal' });
      const beforeToday = await P.evaluate(() => { const b = document.getElementById('v65-before'), t = document.getElementById('v74-tonight'); return { inBefore: !!(b && t && b.contains(t)), text: t ? t.textContent : '' }; });
      await shot(P, 'before-today', '#v74-before-h');
      /* the backup and the export */
      const bk = await P.evaluate(() => {
        const f = JSON.parse(exportPayload());
        const built = v27Export(), pack = built ? JSON.parse(built.text) : null;
        const read = pack ? OOT.house.readPack(built.text) : null;
        return { v: f.v, slot: JSON.stringify(f.stats.v74own) === JSON.stringify(ST.v74own), file: JSON.stringify(f), own: pack && pack.codexOwn ? JSON.stringify({ y: pack.codexOwn.yours, n: pack.codexOwn.notes }) === JSON.stringify({ y: ST.v74own.yours, n: ST.v74own.notes }) : false, store: pack && pack.codexOwn && pack.codexOwn.store, reads: !!(read && read.ok), restored: OOT.house.buildPack.toString().indexOf('v74PackWith') < 0, all: JSON.stringify(localStorage) };
      });
      carried = bk;
      after0 = await level(P);
      check('tonight\'s note on the card and under Before service on its day', note.card.indexOf(NOTE) >= 0 && /^Tonight, /.test(note.card) && beforeToday.inBefore && beforeToday.text.indexOf(NOTE) >= 0 && beforeToday.text.indexOf(still.name) >= 0, ok({ note, beforeToday }));
      check('House notes\' export carries his words beside the pack as codexOwn, the pack still read by the engine and its builder put back after',
        bk.own && bk.store === 'ST.v74own' && bk.reads && bk.restored, ok({ own: bk.own, store: bk.store, reads: bk.reads, restored: bk.restored }));
      await A.context.close();
    }
    if (want('page') && carried) {
      /* a second device: the backup restores his words, a repeat import adds nothing, an older backup still restores */
      const B = await D.device(browser, { root, shared, over, errors });
      const P = B.page;
      const imp = await P.evaluate((file) => {
        const f = JSON.parse(file);
        const fresh = !ST.v74own;
        const e1 = mergeStats(JSON.parse(file));
        const n1 = JSON.stringify(ST.v74own);
        const again = JSON.parse(file); again.exportId = 'again-' + Date.now();
        const e2 = mergeStats(again);
        const n2 = JSON.stringify(ST.v74own);
        const old = JSON.parse(file); old.v = 5; delete old.stats.v74own; old.exportId = 'old-' + Date.now(); old.stats.days = { '2001-02-03': 4 };
        const e3 = mergeStats(old);
        return { fresh, e1: e1 || '', e2: e2 || '', e3: e3 || '', same: n1 === n2, has: n1 === JSON.stringify(f.stats.v74own), oldDays: ST.days['2001-02-03'] === 4, kept: JSON.stringify(ST.v74own) === n1, stored: JSON.parse(localStorage.getItem('codexStats')).v74own ? 1 : 0 };
      }, carried.file);
      const id = still.id;
      await go(P, { view: 'cellar', arg: id });
      const shown = await P.evaluate(() => ({ last: (document.querySelector('#v74-y-ready > .v74-his .v74-words') || {}).textContent, oak: (document.querySelector('#v74-y-oak > .v74-his .v74-words') || {}).textContent }));
      check('the backup is version 6 and carries the slot: on a second device it restores his words, and a repeat import adds nothing',
        carried.v === 6 && carried.slot && imp.fresh && !imp.e1 && imp.has && imp.same && imp.stored && shown.last === 'Second thought: open it at the table.' && shown.oak === 'Some oak, well hidden.', ok({ v: carried.v, slot: carried.slot, imp, shown }));
      check('an older backup (version 5, no slot) still restores, and leaves his words as they were', !imp.e3 && imp.oldDays && imp.kept, ok(imp));
      await B.context.close();
      /* tomorrow: the clock a day on, the same device's record */
      const all = JSON.parse(carried.all), seed = {};
      ['codexStats', 'codexLevel', 'codexLevelChosen'].forEach((k) => { if (typeof all[k] === 'string') seed[k] = all[k]; });
      const init = '(function(){var O=Date,off=864e5;function X(){if(!(this instanceof X))return new O(O.now()+off).toString();var a=[].slice.call(arguments);return a.length?new (Function.prototype.bind.apply(O,[null].concat(a)))():new O(O.now()+off);}X.prototype=O.prototype;X.now=function(){return O.now()+off;};X.parse=O.parse;X.UTC=O.UTC;Object.setPrototypeOf(X,O);window.Date=X;'
        + 'try{if(!sessionStorage.getItem("v74seed")){var s=' + JSON.stringify(seed) + ';Object.keys(s).forEach(function(k){localStorage.setItem(k,s[k]);});sessionStorage.setItem("v74seed","1");}}catch(e){}})();';
      const C = await D.device(browser, { root, shared, over, errors, init });
      const Q = C.page;
      await go(Q, { view: 'houserehearsal' });
      const beforeTomorrow = await Q.evaluate(() => ({ day: v74Day(), list: !!document.getElementById('v74-tonight'), none: !!document.getElementById('v74-tonight-none'), text: (document.getElementById('v65-before') || {}).textContent || '' }));
      await shot(Q, 'before-tomorrow', '#v74-before-h');
      await go(Q, { view: 'cellar', arg: still.id });
      const tomorrow = await Q.evaluate((n) => {
        const o = { tonight: (document.getElementById('v74-tonight-card') || {}).textContent || '', history: (document.getElementById('v74-history') || {}).textContent || '' };
        document.getElementById('v74-nt').value = n; document.querySelector('[data-v74="note"]').click();
        o.notes = (JSON.parse(localStorage.getItem('codexStats')).v74own || {}).notes || {};
        o.history2 = (document.getElementById('v74-history') || {}).textContent || '';
        o.tonight2 = (document.getElementById('v74-tonight-card') || {}).textContent || '';
        return o;
      }, NOTE2);
      await Q.evaluate(() => { const d = document.getElementById('v74-history'); if (d) d.open = true; });
      await shot(Q, 'note-tomorrow', '#v74-note');
      const kept = (tomorrow.notes[still.id] || []).map((e) => e.t);
      check('after its day a note leaves the card\'s tonight and Before service, stays readable under the card\'s earlier notes, and is never deleted, a new note beside it',
        beforeTomorrow.none && !beforeTomorrow.list && beforeTomorrow.text.indexOf(NOTE) < 0 && tomorrow.tonight.indexOf(NOTE) < 0 && tomorrow.history.indexOf(NOTE) >= 0
        && kept.indexOf(NOTE) >= 0 && kept.indexOf(NOTE2) >= 0 && tomorrow.history2.indexOf(NOTE) >= 0 && tomorrow.tonight2.indexOf(NOTE2) >= 0, ok({ beforeTomorrow: { day: beforeTomorrow.day, none: beforeTomorrow.none }, tomorrow, kept }));
      await C.context.close();
      /* a fresh device */
      const F = await D.device(browser, { root, shared, over, errors });
      const R = F.page;
      await go(R, { view: 'cellar', arg: still.id });
      const fr = await R.evaluate(() => ({ slot: !!ST.v74own, unanswered: document.querySelectorAll('#v74-yours .v74-unanswered').length, rows: document.querySelectorAll('#v74-yours .v74-ask-row').length, none: /No note for tonight/.test((document.getElementById('v74-tonight-card') || {}).textContent || ''), keys: !!document.getElementById('v74-keys') }));
      await shot(R, 'fresh-card', '#v74-yours');
      await go(R, { view: 'houserehearsal' });
      fr.before = await R.evaluate(() => !!document.getElementById('v74-tonight-none'));
      await go(R, { view: 'guestsays' });
      fr.guest = await R.evaluate(() => document.querySelectorAll('.v74-group').length);
      await shot(R, 'fresh-guest-says');
      check('a fresh device: the card\'s keys and its four asks unanswered, no note for tonight, Before service saying so, The guest says whole, and no slot written until he saves',
        !fr.slot && fr.rows === 4 && fr.unanswered === 4 && fr.none && fr.keys && fr.before && fr.guest > 10, ok(fr));
      await F.context.close();
    }
    if (want('page')) check('over the walk the stored level never moved', before0 && after0 && mid0 && before0.stored === 'intro' && [mid0, after0].every((x) => x.lv === before0.lv && x.stored === before0.stored), ok({ before0, mid0, after0 }));
  } finally {
    await browser.close();
  }
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const L = 'js/codex74.js';
const MUTATIONS = [
  ['the tag left out of index.html', 'index.html', '<script src="js/codex74.js?v=1"></script>\n', '', 'index.html loads js/codex74.js', ['static']],
  ['the worker left at codex-v139', 'sw.js', "const CACHE = 'codex-v143';", "const CACHE = 'codex-v139';", 'sw.js is codex-v140 or later', ['static']],
  ['a dash in the words', L, "  yoursH: 'Yours to answer',", "  yoursH: 'Yours " + String.fromCharCode(0x2014) + " to answer',", 'codex74.js and its gate', ['static']],
  ['a let in the layer', L, "var V74_SLOT = 'v74own';", "let V74_SLOT = 'v74own';", 'codex74.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof render === 'function') {\n  var _v74Render", "if (true) {\n  var _v74Render", 'codex74.js edits no earlier layer', ['static']],
  ['a superlative in the words', L, "  g_dry: 'Something dry',", "  g_dry: 'The finest dry',", 'every word codex74 shows', ['static']],
  ['a wrapper added without the map', L, "if (typeof render === 'function') {\n  var _v74Render", "if (typeof v29Close === 'function') {\n  var _v74Close = v29Close;\n  v29Close = function () { return _v74Close.apply(this, arguments); };\n}\nif (typeof render === 'function') {\n  var _v74Render", 'the wrap map', ['static']],
  ['the store left undocumented', 'CLAUDE.md', 'ST.v74own', 'ST.own', 'the store is one named slot', ['static']],
  ['a key drawn the pack does not hold', L, "    if (v && V74_SCALE[key].indexOf(v) >= 0) out[key] = v;", "    out[key] = (v && V74_SCALE[key].indexOf(v) >= 0) ? v : V74_SCALE[key][0];", 'the keys on the card', ['page']],
  ['a past wine given its keys', L, "  if (!w || v74Past(w)) return out;", "  if (!w) return out;", 'the keys on the card', ['page']],
  ['a past wine in the filter', L, "function v74Passes(w, id) { var f = v74Filter(id); return !!(f && w && f.test(v74Keys(w))); }", "function v74Passes(w, id) { var f = v74Filter(id); var k = v74Keys(w); if (w && v74Past(w)) k = v74Obj(w.keys) || {}; return !!(f && w && f.test(k)); }", 'the List\'s filter row', ['page']],
  ['the filter not applied to the List', L, "      if (f && v74Filter(f) && Array.isArray(rows)) rows", "      if (false) rows", 'the List\'s filter row', ['page']],
  ['Find not answering a key word', L, "[['sparkling'], 'fizz', ['sparkling']], ", '', 'Find: a filter row', ['page']],
  ['Find counting a past wine', L, "  var hits = v74Wines(h).filter(function (w) {\n    var k = v74Keys(w);", "  var hits = v74List(h.wines).filter(function (w) {\n    var k = v74Past(w) ? (v74Obj(w.keys) || {}) : v74Keys(w);", 'Find: a filter row', ['page']],
  ['a past wine in The guest says', L, "  v74Wines(h).forEach(function (x) { add('w', x); });\n  v74Dishes(h).forEach(function (x) { add('d', x); });", "  v74List(h.wines).forEach(function (x) { add('w', x); });\n  v74List(h.dishes).forEach(function (x) { add('d', x); });", 'The guest says', ['page']],
  ['The guest says left off Dishes', L, "  if (S.view === 'housedishes') { try { v74DishesDoor(root); } catch (e) { } }", '', 'The guest says', ['page']],
  ['a lineup check shown as a guest answer', L, "  return V74_LINEUP.stock.test(s) || V74_LINEUP.vintage.test(s) || V74_LINEUP.policy.test(s) || V74_LINEUP.ask.test(String(q || '').trim());", "  return false;", 'a lineup check', ['page']],
  ['a decanting ask on a sparkling wine', L, "    if (a === 'decant') return k.fizz !== 'sparkling';", "    if (a === 'decant') return true;", 'Yours to answer on a served card', ['page']],
  ['a fact the card does not hold', L, "  if (ask === 'oak' && k.oak) push(v74W('keyFact', { word: v74KeyWord('oak', k.oak) }));", "  if (ask === 'oak' && k.oak) push(v74W('keyFact', { word: v74KeyWord('oak', k.oak) }));\n  push('Ask the cellar before you say.');", 'Yours to answer on a served card', ['page']],
  ['his words reworded', L, "function v74Entry(text) { return { t: String(text), d: v74Day(), ts: Date.now() }; }", "function v74Entry(text) { var s = String(text).trim(); return { t: s.charAt(0).toUpperCase() + s.slice(1), d: v74Day(), ts: Date.now() }; }", 'his words are kept exactly', ['page']],
  ['an earlier answer overwritten', L, "  s.yours[id][ask].push(e);", "  s.yours[id][ask] = [e];", 'his words are kept exactly', ['page']],
  ['a note lost on reload', L, "  s.notes[id].push(e);\n  v74Save();", "  s.notes[id].push(e);", 'after its day a note', ['page']],
  ['an answer lost on reload', L, "  s.yours[id][ask].push(e);\n  v74Save();", "  s.yours[id][ask].push(e);", 'his words are kept exactly', ['page']],
  ['tonight\'s notes left off Before service', L, "        if (add) html = at >= 0", "        if (false) html = at >= 0", 'tonight\'s note on the card and under Before service', ['page']],
  ['the slot missing from the backup', L, "      if (p) o.stats[V74_SLOT] = p;", "      delete o.stats[V74_SLOT];", 'the backup is version 6', ['page']],
  ['the backup\'s version left at 5', L, "      o.v = Math.max(6, Number(o.v) || 0);", "      o.v = Number(o.v) || 0;", 'the backup is version 6', ['page']],
  ['a repeat import adding again', L, "  v74Clean(b).forEach(function (e) { var k = e.ts + '|' + e.t; if (!seen[k]) { seen[k] = 1; out.push(e); } });", "  v74Clean(b).forEach(function (e) { out.push(e); });", 'the backup is version 6', ['page']],
  ['an old backup failing to restore', L, "    try { if (inc && v74Obj(inc.stats) && v74Obj(inc.stats[V74_SLOT])) {", "    if (!(inc && inc.stats && inc.stats[V74_SLOT])) return 'That file carries none of his words.';\n    try { if (inc && v74Obj(inc.stats) && v74Obj(inc.stats[V74_SLOT])) {", 'an older backup', ['page']],
  ['House notes\' export without his words', L, "  pack.codexOwn = own;\n", '', 'House notes\' export', ['page']],
  ['a note deleted after its day', L, "  if (!s.v) s.v = 1;\n  return s;", "  if (!s.v) s.v = 1;\n  Object.keys(s.notes).forEach(function (k) { s.notes[k] = v74List(s.notes[k]).filter(function (e) { return e.d === v74Day(); }); });\n  return s;", 'after its day a note', ['page']],
  ['yesterday\'s note shown tonight', L, "function v74Tonight(id) { var t = v74Day(); return v74Notes(id).filter(function (e) { return e.d === t; }); }", "function v74Tonight(id) { return v74Notes(id); }", 'after its day a note', ['page']],
  ['a slot written on a fresh device', L, "function v74Peek() { return (typeof ST !== 'undefined' && ST && v74Obj(ST[V74_SLOT])) ? ST[V74_SLOT] : null; }", "function v74Peek() { return (typeof ST !== 'undefined' && ST) ? v74Store() : null; }", 'a fresh device', ['page']],
  ['the stored level moved', L, "function v74OpenGuest(g) {\n  V74_ARG.v = g || '';", "function v74OpenGuest(g) {\n  if (typeof applyLevel === 'function') applyLevel('certified', true);\n  V74_ARG.v = g || '';", 'over the walk the stored level never moved', ['page']],
  ['a page error', L, "function v74Click(ev) {", "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v74Click(ev) {", 'no page error on the walk', ['page']]
];

D.mutate('check-codex74', run, MUTATIONS, root, 'CODEX74_MUTATION').catch((e) => { console.error(e); process.exit(1); });
