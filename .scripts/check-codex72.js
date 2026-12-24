/* check-codex72: the gate of codex72, the service practical.

   node .scripts/check-codex72.js [Codex root]
   OOT_SHARED names the shared folder (default C:/Users/zpull/WorldTable/static/shared); PLAYWRIGHT_MODULE, or the
   playwright the machine resolves, drives a headless chromium with service workers blocked at 390 by 844, the tree
   served from disk (.scripts/lib/device.cjs). CODEX_SHOTS, when set, names a folder for screenshots.

   One check per rule of the layer, each named, and one mutation per check: the layer and its data file wired after
   codex71, the worker moved; the voice and the chain's rules; the Court's cocktails measured and the nine it lacked
   each from two sources; the doors on CMS and Rehearse with no address minted; a full run dealt from the data held;
   the rite timed and said aloud; the four heads his own; the run written through v70ServiceRun and only whole; a
   house drill counting for nothing; a past wine never sold and a past dish never paired; the Service bar after five
   runs; the deck of the Court's 33; the four service calls from the cards' own words; the arithmetic against the
   list's prices; a mock day; the stored level never moved; a fresh device and a seeded one. */
'use strict';
const fs = require('node:fs'), path = require('node:path');
const D = require(path.join(__dirname, 'lib', 'device.cjs'));
const WRAPMAP = require(path.join(__dirname, 'wrap-map.cjs'));
const CC = require(path.join(__dirname, 'build-court-cocktails.cjs'));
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
    const index = read('index.html'), sw = read('sw.js'), src = read('js/codex72.js');
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    check('index.html loads js/data-court-cocktails.js then js/codex72.js once each with ?v=, after codex71.js and before boot.js',
      index.split('js/codex72.js?v=').length === 2 && index.split('js/data-court-cocktails.js?v=').length === 2 && at('data-court-cocktails.js') === at('codex71.js') + 1 && at('codex72.js') === at('codex71.js') + 2 && at('boot.js') > at('codex72.js'));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    check('sw.js is codex-v138 or later and lists ./js/data-court-cocktails.js and ./js/codex72.js once each, after ./js/codex71.js',
      cache >= 138 && sw.split("'./js/codex72.js'").length === 2 && sw.split("'./js/data-court-cocktails.js'").length === 2 && sw.indexOf("'./js/data-court-cocktails.js'") > sw.indexOf("'./js/codex71.js'") && sw.indexOf("'./js/codex72.js'") > sw.indexOf("'./js/data-court-cocktails.js'"), 'codex-v' + cache);
    const mine = ['js/codex72.js', 'js/data-court-cocktails.js', '.scripts/check-codex72.js', '.scripts/build-court-cocktails.cjs', '.scripts/cms/court-cocktails.json'];
    const dashes = mine.map((f) => [f, D.voiceProblems(read(f) || '')]).filter((x) => x[1].length);
    check('codex72.js, its data file, its gate, its build and the cocktail sources: no dash of any spelling', dashes.length === 0, ok(dashes));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''").replace(/\/(?:[^/\\\n]|\\.)+\/[gimsuy]*/g, '//');
    check('codex72.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var _v72\w+ = (\w+);/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      if (!new RegExp("^\\s*if \\(typeof " + m[1] + " === 'function'\\) \\{\\s*$").test(lines[i-1] || '')) unguarded.push(m[1]);
    });
    check('codex72.js edits no earlier layer: every wrapper (' + wraps.length + ') is typeof guarded, the guard on the line above it', wraps.length >= 1 && unguarded.length === 0, unguarded.join(', '));
    const w = (function () { const m = /var V72_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wp = w.split('\n').map(D.voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex72 shows is V72_WORDS\'s, in the voice of the house, with no clock of the Court\'s, no date and nothing that says ready',
      w.length > 0 && wp.length === 0 && !/\b(best|finest|greatest|perfect|ultimate|legendary|iconic|superb|noblest)\b/i.test(w) && !/\bclock|\bready\b|countdown|\bminutes\b|exam date|\b20\d\d\b/i.test(w), wp.join('; '));
    const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
  }

  if (want('data')) {
    let b = null, err = '';
    try { b = CC.build(root, (rel) => { const t = read(rel); if (t == null) throw new Error('no ' + rel); return t; }); } catch (e) { err = e.message; }
    const text = read('js/data-court-cocktails.js') || '';
    check('the Court\'s cocktails: 33 names, the service references hold 24, the nine they lacked each from two published sources or more, and data-court-cocktails.js its build\'s own (node .scripts/build-court-cocktails.cjs --check)',
      b && !b.problems.length && b.names.length === 33 && b.held === 24 && b.missing.length === 9 && text === b.text, ok(err || (b && { problems: b.problems, missing: b.missing, stale: text !== b.text })));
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
  /* a whole run through the sheet: every station reached, then the heads given as asked */
  const fullRun = (page, heads, stop) => page.evaluate(([heads, stop]) => {
    const out = { st: [], early: null, timer: null };
    v72Open('menu');
    document.querySelector('#v72-menu [data-v72="run"]').click();
    const run = V72.run;
    out.deal = run.st.map((s) => Object.assign({}, s));
    for (let k = 0; k < run.st.length; k++) {
      const st = document.getElementById('v72-station');
      out.st.push(st.getAttribute('data-kind'));
      if (st.getAttribute('data-kind') === 'rite') {
        out.timer = { before: !!document.querySelector('#v72-station .v72-steps'), go: !!document.getElementById('v72-tgo') };
        document.getElementById('v72-tgo').click();
        out.timer.during = !!document.querySelector('#v72-station .v72-steps');
        run.st[k].t0 -= 65000;
        document.getElementById('v72-tstop').click();
        out.timer.after = !!document.querySelector('#v72-station .v72-steps');
        out.timer.said = (document.getElementById('v72-time') || { textContent: '' }).textContent;
        out.timer.ms = run.st[k].ms;
      }
      const o = document.querySelector('#v72-station [data-v72="opt"]'); if (o) o.click();
      const sh = document.getElementById('v72-show'); if (sh) sh.click();
      if (stop === k) { out.early = { keep: !!document.getElementById('v72-keep') }; run.i = run.st.length; break; }
      document.getElementById('v72-next').click();
    }
    const hs = document.getElementById('v72-heads');
    out.heads0 = hs ? [...hs.querySelectorAll('[data-v72="head"]')].filter((b) => b.getAttribute('aria-pressed') === 'true').length : -1;
    out.keep0 = document.getElementById('v72-keep') ? document.getElementById('v72-keep').disabled : null;
    const n0 = v70Sit().service.length, calls0 = window.__v70calls || 0;
    if (stop != null) { v72KeepRun(run); out.partial = { added: v70Sit().service.length-n0 }; return out; }
    heads.forEach((v, i) => document.querySelector('[data-v72="head"][data-i="' + i + '"][data-v="' + v + '"]').click());
    out.keep1 = document.getElementById('v72-keep').disabled;
    document.getElementById('v72-keep').click();
    out.rec = v70Sit().service.slice(-1)[0];
    out.added = v70Sit().service.length-n0;
    out.calls = (window.__v70calls || 0)-calls0;
    out.kept = !!document.getElementById('v72-kept');
    return out;
  }, [heads, stop]);
  try {
    if (want('page')) {
      const A = await D.device(browser, { root, shared, over, errors });
      const P = A.page;
      await P.evaluate(() => { if (!v70ServiceRun.__spy) { const g = v70ServiceRun; v70ServiceRun = function () { window.__v70calls = (window.__v70calls || 0) + 1; return g.apply(this, arguments); }; v70ServiceRun.__spy = 1; } });
      const before = await P.evaluate(() => ({ lv: activeLevel, stored: localStorage.getItem('codexLevel') }));
      /* the doors */
      await go(P, '#/v/cms');
      const cmsDoor = await P.evaluate(() => { const d = document.getElementById('v72-door'), a = document.getElementById('v71-door'), sit = document.getElementById('v70-sit'); return { door: !!d, under: !!(d && a && a.nextElementSibling === d), sit: !!sit && !!d && !!(sit.compareDocumentPosition(d) & 4), hash: location.hash }; });
      await shot(P, 'cms-door', '#v72-door');
      await P.evaluate(() => document.querySelector('#v72-door button').click());
      const sheet = await P.evaluate(() => ({ open: !!document.getElementById('v72-sheet'), outside: !document.getElementById('view').contains(document.getElementById('v72-sheet')), hash: location.hash, rows: [...document.querySelectorAll('#v72-menu [data-v72]')].map((b) => b.getAttribute('data-v72')).join() }));
      await shot(P, 'sheet-menu');
      await P.evaluate(() => v72Close());
      await go(P, '#/v/houserehearsal');
      const reh = await P.evaluate(() => { const d = document.getElementById('v72-rdoor'), doors = document.getElementById('v65-doors'); return { door: !!d, after: !!(d && doors && doors.nextElementSibling === d) }; });
      check('the doors: on CMS under the sitting card and the tasting hub\'s door, and on Rehearse after its doors, each opening the sheet outside the view with no address minted',
        cmsDoor.door && cmsDoor.under && cmsDoor.sit && sheet.open && sheet.outside && sheet.hash === cmsDoor.hash && sheet.rows === 'run,calls,deck,arith,day' && reh.door && reh.after, ok({ cmsDoor, sheet, reh }));
      /* a full run */
      const r1 = await fullRun(P, [1, 0, 1, 1]);
      await shot(P, 'run-kept', '#v72-heads');
      const dealt = await P.evaluate((deal) => {
        const h = v28House(), bad = [];
        const thread = CODEX_SYLLABUS.threads.find((t) => t.key === 'producers').questions;
        deal.forEach((s) => {
          if (s.kind === 'rite' && !(s.ri >= 0 && s.ri < SERVICE.length)) bad.push('rite');
          if (s.kind === 'floor' && !FLOOR[s.fi]) bad.push('floor');
          if (s.kind === 'pair' && !PAIRS[s.pi]) bad.push('pair');
          if (s.kind === 'cocktail' && (!v72CourtNames().includes(s.name) || !v72Spec(s.name))) bad.push('cocktail ' + s.name);
          if (s.kind === 'question' && (!/^c-/.test(s.qid) || thread.indexOf(s.qid) < 0 || !LEVELS.certified.bank.some((q) => q.id === s.qid))) bad.push('question ' + s.qid);
          if (s.kind === 'sale') { const w = h.wines.find((x) => x.id === s.wid); if (!w || v60IsPast(w)) bad.push('sale ' + s.wid); }
        });
        return { bad, n: [SERVICE.length, FLOOR.length, PAIRS.length], floors: deal.filter((s) => s.kind === 'floor').map((s) => s.fi) };
      }, r1.deal);
      check('a full run: seven stations dealt from the data held, one of the 7 rites, two of the 28 floor situations, one of the 26 pairings, a cocktail of the Court\'s with its spec, a Village question of Producers and vintages, a sale from the present list',
        r1.st.join() === 'rite,floor,floor,pair,cocktail,question,sale' && dealt.bad.length === 0 && dealt.n.join() === '7,28,26' && dealt.floors[0] !== dealt.floors[1], ok({ st: r1.st, dealt }));
      check('the rite timed and said aloud: the steps hidden until he stops the timer, then the time he took',
        r1.timer && r1.timer.go && !r1.timer.before && !r1.timer.during && r1.timer.after && r1.timer.ms >= 64000 && /\b1:0[5-9]\b/.test(r1.timer.said), ok(r1.timer));
      check('four heads he marks himself: none marked when the heads open, Keep held until all four are, the record his own marks',
        r1.heads0 === 0 && r1.keep0 === true && r1.keep1 === false && r1.rec && r1.rec.h.join() === '1,0,1,1', ok({ heads0: r1.heads0, keep0: r1.keep0, keep1: r1.keep1, rec: r1.rec }));
      /* a run stopped short is never written */
      const r2 = await fullRun(P, [1, 1, 1, 1], 3);
      check('the run is written through v70ServiceRun, once, and only when every station is reached',
        r1.added === 1 && r1.calls === 1 && r1.kept && r2.partial && r2.partial.added === 0, ok({ added: r1.added, calls: r1.calls, partial: r2.partial }));
      /* a house drill */
      const house = await P.evaluate(() => {
        const n0 = v70Sit().service.length, h = v28House(), w = v64Wines(h)[0];
        v27RecordHouse(w.id, 'Our Wine List', w.name, true);
        v27RecordHouse(w.id, 'Our Wine List', w.name, false);
        try { if (typeof v65Mark === 'function') v65Mark('say:' + w.id, 1); } catch (e) { }
        return { n0, n1: v70Sit().service.length, bar: v70Service().n };
      });
      check('a house drill counts for nothing toward the Service bar', house.n1 === house.n0, ok(house));
      /* past wines and past dishes */
      const past = await P.evaluate(() => {
        const h = v28House(), bad = [];
        const pastW = h.wines.filter(v60IsPast).map((w) => w.id), pastD = h.dishes.filter(v60IsPast).map((d) => d.id);
        for (let i = 0; i < 400; i++) {
          const r = v72Deal(); const s = r.st.find((x) => x.kind === 'sale');
          if (pastW.indexOf(s.wid) >= 0) bad.push('wine ' + s.wid);
          if (!v72Price(h.wines.find((x) => x.id === s.wid))) bad.push('no price ' + s.wid);
          if (s.dish && pastD.indexOf(s.dish) >= 0) bad.push('dish ' + s.dish);
        }
        const ws = v72Wines(h).map((w) => w.id), ds = v72Dishes(h).map((d) => d.name);
        pastW.forEach((id) => { if (ws.indexOf(id) >= 0) bad.push('listed ' + id); });
        h.dishes.filter(v60IsPast).forEach((d) => { if (ds.indexOf(d.name) >= 0 && !h.dishes.some((x) => x.name === d.name && !v60IsPast(x))) bad.push('dish listed ' + d.name); });
        const served = ['Agnolotti del Plin', 'Lamb Shank en Croûte', 'Cherries Jubilee', 'The Snickers'].filter((n) => ds.indexOf(n) < 0);
        return { bad, served, pastW: pastW.length, pastD: pastD.length };
      });
      check('a past wine is never sold and a past dish never paired: the sale and its dish from the present list and the served dishes, Agnolotti del Plin, Lamb Shank en Croûte, Cherries Jubilee and The Snickers among them',
        past.bad.length === 0 && past.served.length === 0 && past.pastW > 0 && past.pastD > 0, ok(past));
      /* five runs, the Service bar */
      await P.evaluate(() => { v70Sit().service = []; stSave(); });
      for (let i = 0; i < 5; i++) await fullRun(P, [1, i === 0 ? 0 : 1, 1, 1]);
      await P.evaluate(() => v72Close());
      await go(P, '#/v/cms');
      const bar = await P.evaluate(() => { const s = v70Service(); const b = document.querySelector('#v70-sit [data-bar="service"]'); return { n: s.n, p: s.p, state: b ? b.getAttribute('data-state') : '' }; });
      await shot(P, 'service-bar-five', '#v70-sit');
      check('the Service bar after five runs reads the five, on four heads each', bar.n === 5 && bar.p === 95 && bar.state === 'at', ok(bar));
      /* the deck */
      const deck = await P.evaluate(() => {
        v72Open('deck');
        const li = [...document.querySelectorAll('#v72-deck li[data-cocktail]')];
        const added = li.filter((l) => l.getAttribute('data-held') === 'added');
        return { n: li.length, none: li.filter((l) => l.getAttribute('data-held') === 'none').map((l) => l.getAttribute('data-cocktail')), added: added.map((l) => l.getAttribute('data-cocktail')), srcs: added.map((l) => l.querySelectorAll('.v72-sources a').length), names: li.map((l) => l.getAttribute('data-cocktail')).join('|') === v72CourtNames().join('|') };
      });
      await P.evaluate(() => { const d = document.querySelector('#v72-deck li[data-cocktail="Aviation"] details'); if (d) d.open = true; });
      await shot(P, 'deck', '#v72-deck li[data-cocktail="Aviation"]');
      check('the deck of the Court\'s 33: each with the spec the Codex holds, the nine added shown with two sources or more',
        deck.n === 33 && deck.names && deck.none.length === 0 && deck.added.length === 9 && deck.srcs.every((n) => n >= 2), ok(deck));
      /* the service calls */
      const calls = await P.evaluate(() => {
        const h = v28House(), bad = [], counts = {}, branches = {};
        const text = (w) => v72PourText(w) + '\n' + v72Kept(w, 'How do I sell it?');
        V72_CALLS.forEach((k) => {
          counts[k] = 0;
          h.wines.forEach((w) => {
            const c = v72Call(k, w);
            if (!c) return;
            counts[k]++;
            if (v60IsPast(w)) bad.push(k + ' past ' + w.id);
            const lines = k === 'refused' ? c.branches.reduce((a, b) => { branches[b.key] = (branches[b.key] || 0) + 1; if (!b.lines.length) bad.push(k + ' empty branch ' + w.id); return a.concat(b.lines); }, []) : c.lines;
            if (!lines.length) bad.push(k + ' nothing ' + w.id);
            lines.forEach((l) => { if (text(w).indexOf(l) < 0) bad.push(k + ' not the card ' + w.id + ': ' + l.slice(0, 40)); });
            if (k === 'large' && v72Ml(w) < 1500) bad.push('large ' + w.id);
            if (k === 'coravin' && !/coravin/i.test(w.name)) bad.push('coravin ' + w.id);
            if (k === 'sediment' && !/sediment|crust/i.test(v72PourText(w).replace(/\bno sediment\b/gi, ''))) bad.push('sediment ' + w.id);
            if (k === 'refused') c.branches.forEach((b) => b.lines.forEach((l) => { if (b.key === 'taste' && /\bit is the step up\b/i.test(l)) bad.push('taste self ' + w.id); if (b.key === 'open' && !/recork|reseal|return the bottle/i.test(l)) bad.push('open storage ' + w.id); }));
          });
        });
        v72Open('calls');
        document.querySelector('#v72-calls [data-v72="call"][data-kind="refused"]').click();
        document.getElementById('v72-cshow').click();
        const shown = [...document.querySelectorAll('#v72-call .v72-branch')].map((b) => b.getAttribute('data-branch'));
        return { bad: bad.slice(0, 6), counts, branches, shown };
      });
      await shot(P, 'call-refused', '#v72-call');
      check('four service calls from the cards\' own pour notes: each drawn only from a present card that speaks to it, every line the card\'s own words, the refused bottle in its three branches',
        calls.bad.length === 0 && Object.keys(calls.counts).every((k) => calls.counts[k] > 0) && ['fault', 'taste'].every((k) => calls.branches[k] > 0) && calls.shown.length >= 2, ok(calls));
      /* the arithmetic */
      const ar = await P.evaluate(() => {
        const h = v28House(), bad = [];
        const money = (s) => { const m = /\$\s*([0-9][0-9,]*(?:\.[0-9]+)?)/.exec(String(s || '')); return m ? Number(m[1].replace(/,/g, '')) : 0; };
        const ml = (w) => { const t = String(w.size || '') || (/\(([^)]*\b(?:ml|L)\b[^)]*)\)/.exec(w.name) || [])[1] || (w.prices || []).map((p) => p.meal).join(' '); const m = /(\d+(?:\.\d+)?)\s*(ml|l)\b/i.exec(t); return m ? Math.round(Number(m[1]) * (/^l$/i.test(m[2]) ? 1000 : 1)) : 0; };
        const kinds = {};
        for (let i = 0; i < 25; i++) {
          v72Arith().forEach((q) => {
            kinds[q.kind] = 1;
            const w = h.wines.find((x) => x.id === q.wid);
            if (!w || v60IsPast(w)) { bad.push('wine ' + q.wid); return; }
            let want = null;
            if (q.kind === 'pours') want = Math.floor(ml(w) / 150);
            if (q.kind === 'glass') want = Math.round(money(w.bottle) / 5 * 100) / 100;
            if (q.kind === 'coravin') want = Math.floor((ml(w) || 750) / 150) * money(w.glass);
            if (q.kind === 'split') want = Math.round(money(w.bottle) / q.k * 100) / 100;
            if (Math.abs(want-q.ans) > 0.005) bad.push(q.kind + ' ' + w.name.slice(0, 30) + ' ' + q.ans + ' not ' + want);
          });
        }
        V72.arith = v72Arith(); v72Open('arith');
        document.querySelectorAll('.v72-ain').forEach((x, n) => { x.value = String(V72.arith[n].ans); x.dispatchEvent(new Event('input', { bubbles: true })); });
        document.getElementById('v72-amark').click();
        const oks = [...document.querySelectorAll('#v72-arith [data-ok]')].map((x) => x.getAttribute('data-ok'));
        return { bad: bad.slice(0, 5), kinds: Object.keys(kinds).sort().join(), oks, pour: v72Pour() };
      });
      await shot(P, 'arithmetic', '#v72-arith');
      check('the arithmetic: pours per bottle, the glass at the bottle\'s price, a Coravin glass and a split bill, each right against the list\'s own price and format',
        ar.bad.length === 0 && ar.kinds === 'coravin,glass,pours,split' && ar.oks.length === 4 && ar.oks.every((x) => x === '1') && ar.pour === 150, ok(ar));
      await P.evaluate(() => v72Close());
      const after = await P.evaluate(() => ({ lv: activeLevel, stored: localStorage.getItem('codexLevel') }));
      check('over every run, call and round the stored level never moved', before.stored === 'intro' && after.lv === before.lv && after.stored === before.stored, ok({ before, after }));
      await A.context.close();
    }
    if (want('day')) {
      /* a seeded device at Village: the stored level set before load, never by the layer */
      const seed = () => { try { localStorage.setItem('codexLevel', 'certified'); localStorage.setItem('codexLevelChosen', '1'); } catch (e) { } };
      const B = await D.device(browser, { root, shared, over, errors, init: seed });
      const P = B.page;
      const day = await P.evaluate(() => {
        const o = {};
        v72Open('day');
        document.getElementById('v72-dstart').click();
        o.s0 = v72DaySteps().map((x) => x.done ? 1 : 0).join();
        o.lv = activeLevel;
        document.querySelector('[data-v72="dstep"][data-step="theory"]').click();
        o.theoryView = S.view; o.mode = S.mode;
        S.results = []; for (let i = 0; i < 10; i++) S.results.push({ q: S.pool[i], ok: i % 2 === 0, user: '' });
        S.correct = 5;
        finish();
        o.s1 = v72DaySteps().map((x) => x.done ? 1 : 0).join();
        v72Open('day');
        const tb = document.querySelector('[data-v72="dstep"][data-step="tasting"]'); if (tb) tb.click(); else v72DayStep('tasting');
        const tg = S._v53tg; o.tasting = tg && tg.v71;
        for (let i = 0; i < 4; i++) { const gl = tg.deck[tg.idx]; gl.answers.grape = gl.grape; document.getElementById('v53-gmark').click(); const nx = document.getElementById('v53-gnext'); if (nx) nx.click(); }
        o.s2 = v72DaySteps().map((x) => x.done ? 1 : 0).join();
        v32Go(v32Parse('#/v/cms'), 'push');
        o.line = !!document.getElementById('v72-dayline');
        return o;
      });
      await P.waitForTimeout(150);
      await shot(P, 'mock-day-line', '#v72-dayline');
      await P.evaluate(() => { v72Open('day'); document.querySelector('[data-v72="dstep"][data-step="service"]').click(); });
      const r = await fullRun(P, [1, 1, 1, 1]);
      const end = await P.evaluate(() => { const o = { s3: v72DaySteps().map((x) => x.done ? 1 : 0).join() }; v72Open('day'); o.done = !!document.getElementById('v72-ddone'); v72Close(); v32Go(v32Parse('#/v/cms'), 'push'); o.line = !!document.getElementById('v72-dayline'); o.stored = localStorage.getItem('codexLevel'); o.lv = activeLevel; return o; });
      await P.evaluate(() => v72Open('day'));
      await shot(P, 'mock-day-done', '#v72-day');
      check('a mock day: the theory mock, the tasting run on the Court\'s grid and one service run in a row, each read from the record it already writes, the line on CMS while it is open',
        day.s0 === '0,0,0' && day.theoryView === 'quiz' && day.mode === 'mock' && day.s1 === '1,0,0' && day.tasting === 'mock' && day.s2 === '1,1,0' && day.line && r.added === 1 && end.s3 === '1,1,1' && end.done && !end.line && end.stored === 'certified' && end.lv === 'certified', ok({ day, end, added: r.added }));
      await B.context.close();
    }
    if (want('cold')) {
      const C = await D.device(browser, { root, shared, over, errors, hash: '#/v/cms' });
      await C.page.waitForTimeout(300);
      const fresh = await C.page.evaluate(() => ({ view: S.view, doors: document.querySelectorAll('#view #v72-door').length, line: document.querySelectorAll('#view #v72-dayline').length, state: (document.querySelector('#v70-sit [data-bar="service"]') || { getAttribute: () => '' }).getAttribute('data-state'), day: ST.v72day == null }));
      await shot(C.page, 'fresh-cms', '#v70-sit');
      await C.context.close();
      const seeded = () => { try { const st = JSON.parse(localStorage.getItem('codexStats') || '{}'); st.sit = { service: [1, 2, 3, 4, 5].map((i) => ({ d: '2026-12-0' + i, h: [1, 1, 1, i % 2] })) }; localStorage.setItem('codexStats', JSON.stringify(st)); } catch (e) { } };
      const E = await D.device(browser, { root, shared, over, errors, hash: '#/v/cms', init: seeded });
      await E.page.waitForTimeout(300);
      const seed = await E.page.evaluate(() => ({ doors: document.querySelectorAll('#view #v72-door').length, state: (document.querySelector('#v70-sit [data-bar="service"]') || { getAttribute: () => '' }).getAttribute('data-state'), n: v70Service().n }));
      await shot(E.page, 'seeded-cms', '#v70-sit');
      await E.context.close();
      check('a fresh device draws one door on CMS, no day line and the Service bar Not begun; a seeded device keeps its five runs',
        fresh.view === 'cms' && fresh.doors === 1 && fresh.line === 0 && fresh.state === 'none' && fresh.day && seed.doors === 1 && seed.n === 5 && seed.state === 'at', ok({ fresh, seed }));
    }
  } finally {
    await browser.close();
  }
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const L = 'js/codex72.js', J = '.scripts/cms/court-cocktails.json';
const MUTATIONS = [
  ['a Coravin glass drawn from a card that only mentions Coravin', L, "  var coravin = /coravin/i.test(String(w.name || ''));", "  var coravin = /coravin/i.test(String(w.name || '')) || v72Says(w, /coravin/i).length > 0;", 'four service calls', ['page']],
  ['an old bottle off a sediment its card says it has not', L, ".filter(function (x) { return !/\\bno sediment\\b/i.test(x); }).length) return null;", ".length) return null;", 'four service calls', ['page']],
  ['the refused wine sold as its own step up', L, " && !/\\bit is the step up\\b/i.test(x); });", "; });", 'four service calls', ['page']],
  ['storage told as the opened bottle', L, "  open: /recork|reseal|return the bottle/i,", "  open: /recork|reseal|\\bkeep it (cold|cool)|return the bottle/i,", 'four service calls', ['page']],
  ['a sale with no price', L, " && !!v72Price(w); });", "; });", 'a past wine is never sold', ['page']],
  ['the tag left out of index.html', 'index.html', '<script src="js/codex72.js?v=1"></script>\n', '', 'index.html loads js/data-court-cocktails.js then js/codex72.js', ['static']],
  ['the worker left at codex-v137', 'sw.js', "const CACHE = 'codex-v140';", "const CACHE = 'codex-v137';", 'sw.js is codex-v138 or later', ['static']],
  ['a dash in the words', L, "  doorName: 'The service practical',", "  doorName: 'The service practical " + String.fromCharCode(0x2014) + " seven stations',", 'codex72.js, its data file, its gate', ['static']],
  ['a let in the layer', L, "var V72_HEADS = [", "let V72_HEADS = [", 'codex72.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof render === 'function') {\n  var _v72Render", "if (true) {\n  var _v72Render", 'codex72.js edits no earlier layer', ['static']],
  ['a Court clock claimed', L, "  timeGo: 'Start the timer',", "  timeGo: 'Start the Court\\'s clock',", 'every word codex72 shows', ['static']],
  ['a wrapper added without the map', L, "if (typeof render === 'function') {\n  var _v72Render", "if (typeof v29Close === 'function') {\n  var _v72Close = v29Close;\n  v29Close = function () { return _v72Close.apply(this, arguments); };\n}\nif (typeof render === 'function') {\n  var _v72Render", 'the wrap map', ['static']],
  ['a cocktail spec with fewer than two sources', J, ',\n        { "name": "Difford\'s Guide: Rusty Nail"', '\n      ],\n      "x": [\n        { "name": "Difford\'s Guide: Rusty Nail"', 'the Court\'s cocktails', ['data']],
  ['data-court-cocktails.js out of date with its build', 'js/data-court-cocktails.js', '"spec": "45 ml Scotch whisky, 25 ml Drambuie"', '"spec": "50 ml Scotch whisky, 25 ml Drambuie"', 'the Court\'s cocktails', ['data']],
  ['the door left off Rehearse', L, "  if (S.view === 'houserehearsal') { try { v72Rehearse(root); } catch (e) { } }", '', 'the doors', ['page']],
  ['a Régionale question in the knowledge station', L, "  return v72Bank().filter(function (q) { return q && v72Own(want, q.id) && /^c-/.test(q.id); });", "  var intro = []; try { intro = v72List(LEVELS.intro.bank); } catch (e) { }\n  return intro.slice(0, 40);", 'a full run', ['page']],
  ['the rite\'s steps shown before he speaks', L, "    if (!s.shown && !s.t0) html +=", "    html += '<ol class=\"v72-steps\"></ol>';\n    if (!s.shown && !s.t0) html +=", 'the rite timed and said aloud', ['page']],
  ['a head marked for him', L, "  return { st: st, i: 0, heads: [null, null, null, null], kept: 0 };", "  return { st: st, i: 0, heads: [1, 1, 1, 1], kept: 0 };", 'four heads he marks himself', ['page']],
  ['a run that never reaches v70ServiceRun', L, "  if (!v70ServiceRun(run.heads.slice())) return false;", "  try { v70Sit().service.push({ d: today(), h: run.heads.slice() }); stSave(); } catch (e) { }", 'the run is written through v70ServiceRun', ['page']],
  ['a run kept short of every station', L, "  if (!v72Reached(run) || run.kept) return false;", "  if (run.kept) return false;\n  if (run.heads.some(function (x) { return x == null; })) run.heads = [1, 1, 1, 1];", 'the run is written through v70ServiceRun', ['page']],
  ['a house drill counted toward the bar', L, "if (typeof render === 'function') {\n  var _v72Render", "if (typeof v27RecordHouse === 'function') {\n  var _v72RecordHouse = v27RecordHouse;\n  v27RecordHouse = function () { var o = _v72RecordHouse.apply(this, arguments); try { v70ServiceRun([1, 1, 1, 1]); } catch (e) { } return o; };\n}\nif (typeof render === 'function') {\n  var _v72Render", 'a house drill counts for nothing', ['page']],
  ['a past wine sold', L, "function v72Wines(h) { return v72List(h && h.wines).filter(function (w) { return w && w.id && w.name && !v72Past(w); }); }", "function v72Wines(h) { return v72List(h && h.wines).filter(function (w) { return w && w.id && w.name; }); }", 'a past wine is never sold', ['page']],
  ['a past dish paired', L, "function v72Dishes(h) { return v72List(h && h.dishes).filter(function (d) { return d && d.id && !v72Past(d); }); }", "function v72Dishes(h) { return v72List(h && h.dishes).filter(function (d) { return d && d.id; }); }", 'a past wine is never sold', ['page']],
  ['the bar reading a run twice', L, "  if (!v70ServiceRun(run.heads.slice())) return false;", "  if (!v70ServiceRun(run.heads.slice())) return false;\n  v70ServiceRun(run.heads.slice());", 'the Service bar after five runs', ['page']],
  ['an added cocktail shown from one source', L, "  if (a && v72List(a.sources).length >= 2) return", "  if (a) a = { name: a.name, spec: a.spec, method: a.method, garnish: a.garnish, sources: a.sources.slice(0, 1) };\n  if (a) return", 'the deck of the Court\'s 33', ['page']],
  ['a service call drawn from a card that says nothing', L, "Number(w.vintage) > v72Year()-V72_OLD || !v72Says(w, V72_RE.sediment).filter(function (x) { return !/\\bno sediment\\b/i.test(x); }).length) return null;", "Number(w.vintage) > v72Year()-V72_OLD) return null;", 'four service calls', ['page']],
  ['arithmetic wrong against the list\'s price', L, "ans: v72Cents(p / n) });", "ans: v72Cents(p / (n + 1)) });", 'the arithmetic', ['page']],
  ['the stored level moved', L, "function v72Deal() {\n  var h = v72House();", "function v72Deal() {\n  if (typeof applyLevel === 'function') applyLevel('certified', true);\n  var h = v72House();", 'over every run, call and round the stored level never moved', ['page']],
  ['the tasting part ticked before the glasses', L, "    { key: 'tasting', done: v72Since(s.glasses, d.glasses) >= 4 },", "    { key: 'tasting', done: v72Since(s.mocks, d.mocks) >= 1 },", 'a mock day', ['day']],
  ['a door drawn on a fresh device with the day line', L, "  if (!d || !steps || d.d !== t || steps.every(function (x) { return x.done; })) return '';", "  if (!d || !steps) return '<ul id=\"v72-dayline\"></ul>';\n  if (d.d !== t || steps.every(function (x) { return x.done; })) return '';", 'a fresh device draws one door', ['cold']],
  ['a page error', L, "function v72Click(ev) {", "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v72Click(ev) {", 'no page error on the walk', ['cold']]
];

D.mutate('check-codex72', run, MUTATIONS, root, 'CODEX72_MUTATION').catch((e) => { console.error(e); process.exit(1); });
