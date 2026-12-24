/* check-codex73: the gate of codex73, the chained session, Test me and Progress.

   node .scripts/check-codex73.js [Codex root]
   OOT_SHARED names the shared folder (default C:/Users/zpull/WorldTable/static/shared); PLAYWRIGHT_MODULE, or the
   playwright the machine resolves, drives a headless chromium with service workers blocked at 390 by 844, the tree
   served from disk (.scripts/lib/device.cjs). CODEX_SHOTS, when set, names a folder for screenshots.

   One check per rule of the layer, each named, and one mutation per check caught by name: the layer wired after
   codex72, the worker moved; the voice and the chain's rules; Start on Home's Today card opening the sheet with no
   address minted; a fresh device offered something new, never an empty session, a part with nothing due skipped and
   said so; a seeded session (.scripts/lib/session-seed.cjs) with each question once, every grade in its own store
   before the session moves on, and End keeping what was done; a house drill counting toward no bar; a past dish
   never dealt; Test me on a subject page; three questions offered before a chapter never met, skippable, and never
   a cover on a page opened from the floor or from a door inside a run; Progress under More; no second readiness
   figure on any page; the stored level never moved. check-session.js walks the whole session. */
'use strict';
const fs = require('node:fs'), path = require('node:path');
const D = require(path.join(__dirname, 'lib', 'device.cjs'));
const SS = require(path.join(__dirname, 'lib', 'session-seed.cjs'));
const WRAPMAP = require(path.join(__dirname, 'wrap-map.cjs'));
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
const ok = (o) => JSON.stringify(o).slice(0, 700);
let chromium = null;

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const want = (p) => !parts || parts.indexOf(p) >= 0;

  if (want('static')) {
    const index = read('index.html'), sw = read('sw.js'), src = read('js/codex73.js');
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    check('index.html loads js/codex73.js once with ?v=, after codex72.js and before boot.js',
      index.split('js/codex73.js?v=').length === 2 && at('codex73.js') === at('codex72.js') + 1 && at('boot.js') > at('codex73.js'));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    check('sw.js is codex-v139 or later and lists ./js/codex73.js once, after ./js/codex72.js',
      cache >= 139 && sw.split("'./js/codex73.js'").length === 2 && sw.indexOf("'./js/codex73.js'") > sw.indexOf("'./js/codex72.js'"), 'codex-v' + cache);
    const mine = ['js/codex73.js', '.scripts/check-codex73.js', '.scripts/check-session.js', '.scripts/lib/session-seed.cjs'];
    const dashes = mine.map((f) => [f, D.voiceProblems(read(f) || '')]).filter((x) => x[1].length);
    check('codex73.js, its gates and its seed: no dash of any spelling', dashes.length === 0, ok(dashes));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''").replace(/\/(?:[^/\\\n]|\\.)+\/[gimsuy]*/g, '//');
    check('codex73.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var _v73\w+ = (\w+);/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      if (!new RegExp("^\\s*if \\(typeof " + m[1] + " === 'function'\\) \\{\\s*$").test(lines[i-1] || '')) unguarded.push(m[1]);
    });
    check('codex73.js edits no earlier layer: every wrapper (' + wraps.length + ') is typeof guarded, the guard on the line above it', wraps.length >= 1 && unguarded.length === 0, unguarded.join(', '));
    const w = (function () { const m = /var V73_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wp = w.split('\n').map(D.voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex73 shows is V73_WORDS\'s, in the voice of the house, with no clock of the Court\'s, no date or countdown, no share and nothing that says ready',
      w.length > 0 && wp.length === 0 && !/\b(best|finest|greatest|perfect|ultimate|legendary|iconic|superb|noblest)\b/i.test(w) && !/\bclock|\bready\b|countdown|\bminutes\b|exam date|\b20\d\d\b|per cent|%/i.test(w), wp.join('; '));
    const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
  }

  if (parts && parts.every((p) => p === 'static')) return results;
  if (!chromium) chromium = D.loadPlaywright().chromium;
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const go = async (page, hash) => { await page.evaluate((h) => { if (typeof V73 !== 'undefined') V73.tap = null; v32Go(v32Parse(h), 'push'); }, hash); await page.waitForTimeout(250); };
  const shot = async (page, name, sel) => {
    if (!shots) return;
    fs.mkdirSync(shots, { recursive: true });
    if (sel) await page.evaluate((s) => { const e = document.querySelector(s); if (e) { e.scrollIntoView({ block: 'start' }); window.scrollBy(0, -60); } }, sel);
    await page.screenshot({ path: path.join(shots, name + '.png'), fullPage: false });
  };
  /* the readiness figures a page draws: codex70's sitting card and its one line on Home, and anything like them */
  const figures = (page, sheet) => page.evaluate((sheet) => {
    const scope = (sheet ? [document.getElementById('v73-sheet')] : [document.getElementById('view'), document.getElementById('v73-sheet')]).filter(Boolean);
    let n = 0; const what = [];
    scope.forEach((s) => {
      const f = s.querySelectorAll('#v70-sit, #v70-home, [data-bar], .v70-meter');
      f.forEach((x) => { if (x.id === 'v70-sit' || x.id === 'v70-home') { n++; what.push(x.id); } else if (!x.closest('#v70-sit')) { n++; what.push(x.className || x.getAttribute('data-bar')); } });
      if (s.id === 'v73-sheet' && /per cent|%|\bready\b|Not begun|Too little to read|Below 60|At 60/i.test(s.textContent)) { n++; what.push('words in the sheet'); }
    });
    return { n, what, scope: scope.length };
  }, !!sheet);
  try {
    if (want('page')) {
      const A = await D.device(browser, { root, shared, over, errors });
      const P = A.page;
      const before = await P.evaluate(() => ({ lv: activeLevel, stored: localStorage.getItem('codexLevel') }));
      const pages = {};
      pages.home = await figures(P);
      /* Start */
      const door = await P.evaluate(() => { const b = document.getElementById('v73-start'), t = document.querySelector('.v62-today'), sum = t && t.querySelector('.v62-sum'); return { door: !!b, inToday: !!(b && t && t.contains(b)), afterSum: !!(sum && sum.nextElementSibling && sum.nextElementSibling.id === 'v73-start-row'), hash: location.hash }; });
      await shot(P, 'home-start', '.v62-today');
      const bars0 = await P.evaluate(() => JSON.stringify(v70Bars().map((b) => [b.n, b.p, b.state])));
      await P.evaluate(() => { const b = document.getElementById('v73-start'); if (b) b.click(); else v73Start(); });
      const sheet = await P.evaluate(() => ({ open: !!document.getElementById('v73-sheet'), outside: !document.getElementById('view').contains(document.getElementById('v73-sheet')), hash: location.hash }));
      check('Start on Home\'s Today card, under its summary, opens the session in a sheet outside the view with no address minted',
        door.door && door.inToday && door.afterSum && sheet.open && sheet.outside && sheet.hash === door.hash, ok({ door, sheet }));
      const fresh = await P.evaluate(() => ({ parts: [...document.querySelectorAll('#v73-parts li')].map((l) => [l.getAttribute('data-part'), l.getAttribute('data-state'), l.getAttribute('data-n'), l.querySelector('.v73-pword').textContent]), any: V73.run.parts.reduce((a, p) => a + p.items.length, 0), newN: V73.run.parts[3].items.length }));
      await shot(P, 'fresh-session');
      pages.session = await figures(P, 1);
      check('a fresh device is offered something new, never an empty session: the cards and the questions due skipped and said so, something new from the step in hand',
        fresh.parts.length === 5 && fresh.parts[1][1] === 'skip' && fresh.parts[2][1] === 'skip' && /Nothing due, skipped/.test(fresh.parts[1][3]) && fresh.newN > 0 && fresh.any > 0, ok(fresh));
      /* the floor and the line aloud are house practice: no bar moves */
      const house = await P.evaluate(() => {
        let n = 0;
        while (V73.run && !v73Over(V73.run) && n < 40) {
          const it = v73Item(V73.run); n++;
          if (it.t === 'pour' || it.t === 'aloud') { document.getElementById('v73-show').click(); document.getElementById('v73-said').click(); }
          else { V73.run.parts[V73.run.pi].items.length = V73.run.ii; v73Skip(V73.run); v73Draw(); }
        }
        return { n, marks: Object.keys(ST.hmarks || {}).length };
      });
      const bars1 = await P.evaluate(() => JSON.stringify(v70Bars().map((b) => [b.n, b.p, b.state])));
      check('a house drill counts toward no bar: the floor\'s pours and the line aloud said, kept as practice, and the sitting\'s three bars as they were', house.marks >= 2 && bars0 === bars1, ok({ house, bars0, bars1 }));
      /* past dishes */
      const past = await P.evaluate(() => {
        const h = v28House(), bad = [], names = {};
        const pastD = h.dishes.filter(v60IsPast).map((d) => d.id), pastW = h.wines.filter(v60IsPast).map((w) => w.id);
        for (let i = 0; i < 400; i++) { const a = v73AloudItems().items[0]; if (!a) { bad.push('none'); break; } names[a.name] = 1; if (pastD.indexOf(a.dish) >= 0) bad.push('dish ' + a.name); if (pastW.indexOf(a.wine) >= 0) bad.push('wine ' + a.wine); }
        v73FloorItems().items.forEach((x) => { if (pastW.indexOf(x.id) >= 0) bad.push('pour ' + x.id); });
        const pool = v73Dishes(h).map((d) => d.name);
        const served = ['Agnolotti del Plin', 'Lamb Shank en Croûte', 'Cherries Jubilee', 'The Snickers'].filter((n) => pool.indexOf(n) < 0);
        return { bad: bad.slice(0, 5), served, pastD: pastD.length, seen: Object.keys(names).length };
      });
      check('a past dish or a past wine is never dealt: the line aloud from the served dishes (Agnolotti del Plin, Lamb Shank en Croûte, Cherries Jubilee and The Snickers among them), the floor from the present list',
        past.bad.length === 0 && past.served.length === 0 && past.pastD > 0 && past.seen > 5, ok(past));
      await P.evaluate(() => v73Close());
      /* Test me */
      await go(P, '#/v/cmssubject/bordeaux');
      pages.subject = await figures(P);
      const test = await P.evaluate(() => {
        const b = document.getElementById('v73-test'), st = document.getElementById('v70-study');
        const o = { btn: !!b, beside: !!(b && st && b.parentNode === st.parentNode) };
        if (b) b.click(); else v73TestMe('bordeaux');
        const d = v70SubjectData('bordeaux'), own = d.questions.concat(d.court);
        const items = V73.run.parts[0].items;
        o.n = items.length; o.foreign = items.filter((x) => own.indexOf(x.q.id) < 0).map((x) => x.q.id);
        const q = items[0].q, k = v73Key(q);
        const sa = !(Array.isArray(q.opts) && q.opts.length);
        if (sa) { document.getElementById('v73-sa').value = String(q.ans || ''); document.getElementById('v73-check').click(); }
        else document.querySelector('#v73-item [data-v73="opt"][data-i="' + q.a + '"]').click();
        o.key = k; o.village = k === missKey(q); o.stored = !!(JSON.parse(localStorage.getItem('codexStats')).q || {})[k];
        o.hash = location.hash;
        return o;
      });
      await shot(P, 'test-me');
      pages.test = await figures(P, 1);
      await P.evaluate(() => v73Close());
      check('Test me on a syllabus subject page, beside Study: ten of the subject\'s own questions, each graded into its Village record',
        test.btn && test.beside && test.n === 10 && test.foreign.length === 0 && test.village && test.stored && test.hash === '#/v/cmssubject/bordeaux', ok(test));
      /* three questions before a chapter never met */
      await go(P, '#/v/primer/4');
      const offer = await P.evaluate(() => {
        const o = {}, f = document.getElementById('v73-offer'), page = document.querySelector('.primerpage');
        o.offer = !!f; o.inline = !!(f && page && f.nextElementSibling === page && getComputedStyle(f).position === 'static');
        const sk = document.getElementById('v73-offer-skip'); if (sk) sk.click();
        o.skipped = !document.getElementById('v73-offer'); o.reads = !!document.querySelector('.primerpage');
        render(); o.stays = !document.getElementById('v73-offer');
        return o;
      });
      await go(P, '#/v/primer/5');
      await shot(P, 'three-questions-offer', '#v73-offer');
      const take = await P.evaluate(() => {
        const o = { offer: !!document.getElementById('v73-offer') };
        const want = v73ChapterQs(v73Primer()).map((q) => q.id);
        const og = document.getElementById('v73-offer-go'); if (og) og.click(); else v73Offer();
        const items = V73.run.parts[0].items;
        o.n = items.length; o.own = items.every((x) => want.indexOf(x.q.id) >= 0);
        items.forEach(() => { const q = v73Item(V73.run).q; const o = document.querySelector('#v73-item [data-v73="opt"][data-i="' + q.a + '"]'); if (o) o.click(); else { document.getElementById('v73-sa').value = String(q.ans || ''); document.getElementById('v73-check').click(); } document.getElementById('v73-next').click(); });
        o.over = v73Over(V73.run);
        v73Close();
        V73.page = null; V73.skipped = {}; V73.tap = null; render();
        o.again = !!document.getElementById('v73-offer');
        return o;
      });
      check('three questions offered in the page before a chapter whose questions he has never met: skippable, three of its own, and not offered again once met',
        offer.offer && offer.inline && offer.skipped && offer.reads && offer.stays && take.offer && take.n === 3 && take.own && take.over && !take.again, ok({ offer, take }));
      /* never a cover from the floor or from a door inside a run */
      const from = await P.evaluate(async () => {
        const wait = () => new Promise((r) => setTimeout(r, 250));
        const openFrom = async (view, idx) => {
          V73.page = null; V73.skipped = {};
          S.view = view; render();
          const b = document.createElement('button'); b.type = 'button'; b.textContent = 'x';
          b.onclick = () => v32Go(v32Parse('#/v/primer/' + idx), 'push');
          document.getElementById('view').appendChild(b); b.click();
          await wait();
          return { view: S.view, offer: !!document.getElementById('v73-offer') };
        };
        const o = {};
        o.library = await openFrom('primers', 6);
        o.floor = await openFrom('houserehearsal', 7);
        o.run = await openFrom('flash', 8);
        V73.page = null; V73.skipped = {};
        v73Start(); const b = document.createElement('button'); b.type = 'button'; b.onclick = () => { v73Close(); v32Go(v32Parse('#/v/primer/9'), 'push'); };
        document.getElementById('v73-body').appendChild(b); b.click();
        await wait();
        o.session = { view: S.view, offer: !!document.getElementById('v73-offer') };
        return o;
      });
      check('never a cover on a page opened from the floor or from a door inside a run (a run of cards, the session), while the same chapter opened from the Library is offered',
        from.library.offer && from.floor.view === 'primer' && !from.floor.offer && from.run.view === 'primer' && !from.run.offer && from.session.view === 'primer' && !from.session.offer, ok(from));
      pages.primer = await figures(P);
      /* Progress */
      await P.evaluate(() => { const t = new Date().toISOString().slice(0, 10), y = new Date(Date.now()-864e5).toISOString().slice(0, 10); ST.days[y] = 7; ST.hist = (ST.hist || []).concat([{ d: y, m: 'drill', n: 10, c: 8 }, { d: y, m: 'daily', n: 5, c: 5 }]); stSave(); });
      await go(P, '#/more');
      pages.more = await figures(P);
      const prog = await P.evaluate(() => {
        const o = { door: !!document.getElementById('v73-prog-door'), hash: location.hash };
        const pd = document.querySelector('#v73-prog-door button'); if (pd) pd.click(); else v73Open('progress');
        const h = v28House(), secs = [...new Set(h.wines.filter((w) => !v60IsPast(w)).map((w) => w.section))];
        o.subjects = document.querySelectorAll('#v73-subjects tbody tr').length;
        o.cols = [...document.querySelectorAll('#v73-subjects thead th')].length;
        o.sections = [...document.querySelectorAll('#v73-sections tbody tr')].map((r) => r.getAttribute('data-section'));
        o.secsOk = o.sections.join('|') === secs.join('|') && !o.sections.some((s) => /^Past /.test(s));
        const week = [...document.querySelectorAll('#v73-week tbody tr')].map((r) => [r.getAttribute('data-day'), r.children[1].textContent, r.children[2].textContent]);
        const t = new Date().toISOString().slice(0, 10), y = new Date(Date.now()-864e5).toISOString().slice(0, 10);
        o.week = week.length; o.today = (week.find((r) => r[0] === t) || [])[1] === String(ST.days[t] || 0);
        o.yest = week.find((r) => r[0] === y) || [];
        o.bord = (document.querySelector('#v73-subjects tr[data-subject="bordeaux"]') || { textContent: '' }).textContent;
        o.hash2 = location.hash;
        return o;
      });
      await shot(P, 'progress');
      await P.evaluate(() => { const e = document.getElementById('v73-week'); if (e) e.scrollIntoView(); });
      await shot(P, 'progress-week');
      pages.progress = await figures(P, 1);
      await P.evaluate(() => v73Close());
      check('Progress under More: by the Court\'s subject (44) with a house column, by Brennan\'s section (the present sections only), and the week (answers and runs by day from the records that exist)',
        prog.door && prog.hash === prog.hash2 && prog.subjects === 44 && prog.cols === 4 && prog.secsOk && prog.week === 7 && prog.today && prog.yest[1] === '7' && prog.yest[2] === '2' && /of 36/.test(prog.bord), ok(prog));
      await go(P, '#/v/cms');
      pages.cms = await figures(P);
      const extra = Object.keys(pages).filter((k) => pages[k].n > ((k === 'home' || k === 'cms') ? 1 : 0) || !pages[k].scope).map((k) => k + ':' + pages[k].what.join('+'));
      check('no second readiness figure on any page: the sitting card on CMS and its line on Home the only ones, none in the session, Test me, the chapter, More or Progress',
        extra.length === 0 && pages.cms.n === 1 && pages.home.n === 1, ok({ extra, pages }));
      const after = await P.evaluate(() => ({ lv: activeLevel, stored: localStorage.getItem('codexLevel') }));
      check('over the session, Test me, the offer and Progress the stored level never moved', before.stored === 'intro' && after.lv === before.lv && after.stored === before.stored, ok({ before, after }));
      await A.context.close();
    }
    if (want('seeded')) {
      const init = () => { try { localStorage.setItem('codexLevel', 'certified'); localStorage.setItem('codexLevelChosen', '1'); } catch (e) { } };
      const B = await D.device(browser, { root, shared, over, errors, init });
      const P = B.page;
      const seeded = await SS.seed(P);
      await SS.arm(P);
      await go(P, '#/v/cmssubject/cocktails');
      await go(P, '#/');
      await P.evaluate(() => document.getElementById('v73-start').click());
      const ids = await P.evaluate(() => { const o = []; V73.run.parts.forEach((p) => p.items.forEach((x) => { if (x.t === 'q') o.push(x.q.id); })); return o; });
      check('a question is dealt once in a session: the seeded one due and never answered among the questions due, not again as something new',
        ids.length > 3 && ids.filter((id, i) => ids.indexOf(id) !== i).length === 0 && ids.filter((id) => id === seeded.dup).length === 1, ok({ ids, dup: seeded.dup }));
      await shot(P, 'seeded-session');
      const walked = [];
      for (let i = 0; i < 10; i++) {
        const it = await SS.showing(P);
        if (!it) break;
        const b0 = await SS.entry(P, it);
        await SS.grade(P, it, i % 4 !== 3);
        await SS.next(P, it);
        walked.push({ it, b0 });
      }
      const moves = await P.evaluate(() => window.__v73moves.slice());
      const late = moves.filter((m) => walked.some((w) => w.it.t === m.it.t && w.it.id === m.it.id && w.b0 === m.at)).map((m) => m.it.t + ' ' + m.it.id);
      check('every grade is in its own store before the session moves on: the store read at the moment of each move holds it',
        walked.length === 10 && moves.length >= 10 && late.length === 0, ok({ late, n: moves.length }));
      await P.evaluate(() => document.getElementById('v73-end').click());
      await shot(P, 'session-ended-halfway');
      const kept = [];
      for (const w of walked) kept.push(await SS.entry(P, w.it));
      await SS.reload(P);
      await SS.arm(P);
      const still = [];
      for (let i = 0; i < walked.length; i++) still.push((await SS.entry(P, walked[i].it)) === kept[i] && kept[i] !== walked[i].b0);
      check('End stops cleanly halfway and keeps what was done: each grade still in its store after a reload',
        still.length === 10 && still.every(Boolean), ok({ still }));
      await B.context.close();
    }
  } finally {
    await browser.close();
  }
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const L = 'js/codex73.js';
const MUTATIONS = [
  ['the tag left out of index.html', 'index.html', '<script src="js/codex73.js?v=1"></script>\n', '', 'index.html loads js/codex73.js', ['static']],
  ['the worker left at codex-v138', 'sw.js', "const CACHE = 'codex-v142';", "const CACHE = 'codex-v138';", 'sw.js is codex-v139 or later', ['static']],
  ['a dash in the words', L, "  start: 'Start',", "  start: 'Start " + String.fromCharCode(0x2014) + " now',", 'codex73.js, its gates and its seed', ['static']],
  ['a let in the layer', L, "var V73_CAP = 30,", "let V73_CAP = 30,", 'codex73.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof render === 'function') {\n  var _v73Render", "if (true) {\n  var _v73Render", 'codex73.js edits no earlier layer', ['static']],
  ['the session saying ready', L, "  doneH: 'The session is over',", "  doneH: 'You are ready to sit',", 'every word codex73 shows', ['static']],
  ['a wrapper added without the map', L, "if (typeof render === 'function') {\n  var _v73Render", "if (typeof v29Close === 'function') {\n  var _v73Close = v29Close;\n  v29Close = function () { return _v73Close.apply(this, arguments); };\n}\nif (typeof render === 'function') {\n  var _v73Render", 'the wrap map', ['static']],
  ['Start left off Home', L, "  if (S.view === 'home') { try { v73HomeDoor(root); } catch (e) { } }", '', 'Start on Home', ['page']],
  ['an empty session on a fresh device', L, "    v73Part('new', fresh.items, 'pSkipNew', { sid: fresh.sid }),", "    v73Part('new', [], 'pSkipNew', { sid: fresh.sid }),", 'a fresh device is offered something new', ['page']],
  ['a house drill counted toward a bar', L, "  v65Quick(id, said ? 'said' : 'again');", "  v65Quick(id, said ? 'said' : 'again');\n  try { v70ServiceRun([1, 1, 1, 1]); } catch (e) { }", 'a house drill counts toward no bar', ['page']],
  ['a past dish dealt', L, "function v73Dishes(h) { return v73List(h && h.dishes).filter(function (d) { return d && d.id && d.name && !v73Past(d); }); }", "function v73Dishes(h) { return v73List(h && h.dishes).filter(function (d) { return d && d.id && d.name; }); }", 'a past dish or a past wine is never dealt', ['page']],
  ['Test me dealing the level\'s bank', L, "  var qs = v73VillageQs(v73List(d.questions).concat(v73List(d.court)));\n  var seen = {};", "  var qs = v73List(QUESTIONS).slice(0, 40);\n  var seen = {};", 'Test me on a syllabus subject page', ['page']],
  ['the offer drawn on a chapter already met', L, "qs.length >= V73_OFFER && qs.every(v73Unseen);", "qs.length >= V73_OFFER;", 'three questions offered in the page', ['page']],
  ['a cover on a page opened from the floor', L, "  if (v73Own(V73_FLOOR, v)) return 'floor';\n", '', 'never a cover on a page opened from the floor', ['page']],
  ['a cover on a page opened from a door inside a run', L, "  if (typeof V32_RUN !== 'undefined' && V32_RUN && v73Own(V32_RUN, v)) return 'run';\n", '', 'never a cover on a page opened from the floor', ['page']],
  ['the week read from no store', L, "answers: Number(days[d]) || 0,", "answers: 0,", 'Progress under More', ['page']],
  ['a second readiness figure on Progress', L, "function v73ProgressHtml() { return v73ProgHtml(); }", "function v73ProgressHtml() { return (typeof v70SitHtml === 'function' ? v70SitHtml() : '') + v73ProgHtml(); }", 'no second readiness figure on any page', ['page']],
  ['the stored level moved', L, "function v73Start() { V73.run = v73Deal();", "function v73Start() { if (typeof applyLevel === 'function') applyLevel('certified', true); V73.run = v73Deal();", 'over the session, Test me, the offer and Progress the stored level never moved', ['page']],
  ['a question dealt twice in one session', L, "return v73Unseen(q) && !seen[q.id] && !seen['k:' + v73Key(q)]; });", "return v73Unseen(q); });", 'a question is dealt once', ['seeded']],
  ['a grade not stored before the session moves', L, "{ v73GradeCard(it.c, act === 'got'); v73Log(run, it, act === 'got'); v73Move(run); return; }", "{ var c0 = it.c, g0 = act === 'got'; v73Log(run, it, g0); v73Move(run); setTimeout(function () { v73GradeCard(c0, g0); }, 0); return; }", 'every grade is in its own store before the session moves on', ['seeded']],
  ['End losing work', L, "  run.ended = 1;\n  v73Save();", "  run.ended = 1;\n  run.log.forEach(function (x) { if (x.key && ST.q) delete ST.q[x.key]; if (ST.hmarks) delete ST.hmarks['say:' + x.id]; if (x.t === 'card' && ST.hsrs) delete ST.hsrs[x.id]; });\n  v73Save();", 'End stops cleanly halfway', ['seeded']],
  ['a page error', L, "function v73Click(ev) {", "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v73Click(ev) {", 'no page error on the walk', ['page']]
];

D.mutate('check-codex73', run, MUTATIONS, root, 'CODEX73_MUTATION').catch((e) => { console.error(e); process.exit(1); });
