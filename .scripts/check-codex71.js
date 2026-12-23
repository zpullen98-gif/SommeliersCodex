/* check-codex71: the gate of codex71, the tasting hub.

   node .scripts/check-codex71.js [Codex root]
   OOT_SHARED names the shared folder (default C:/Users/zpull/WorldTable/static/shared); PLAYWRIGHT_MODULE, or the
   playwright the machine resolves, drives a headless chromium with service workers blocked at 390 by 844, the tree
   served from disk (.scripts/lib/device.cjs). CODEX_SHOTS, when set, names a folder for screenshots.

   One check per rule of the layer, each named, and one mutation per check: the layer wired after codex70, the worker
   moved; the voice and the chain's rules; the grid's sale lines at thirty words or fewer and data-grid.js its build's
   own; the hub's five rounds with the old Tasting rows folded under it and its door on CMS; a blind glass offering
   all 8 whites or all 12 reds, kept with all = 1; a six choice glass counting for nothing; What separates them naming
   only the lines the reads part on; Deduce's short list; the real glass claiming no grape; the level test and the
   mock dealt on the Court's grid; At Brennan's naming a served dish only; the stored level never moved. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const D = require(path.join(__dirname, 'lib', 'device.cjs'));
const WRAPMAP = require(path.join(__dirname, 'wrap-map.cjs'));
const CMSB = require(path.join(__dirname, 'cms', 'build-cms.cjs'));
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
const ok = (o) => JSON.stringify(o).slice(0, 700);
let chromium = null;

function evalVar(text, name) {
  const ctx = {}; vm.createContext(ctx);
  try { vm.runInContext(String(text || '').replace(/^(const|let) /gm, 'var ') + '\n;this.__out = ' + name + ';', ctx); } catch (e) { return null; }
  return ctx.__out;
}
const words = (s) => String(s || '').trim().split(/\s+/).filter(Boolean).length;

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const want = (p) => !parts || parts.indexOf(p) >= 0;

  if (want('static')) {
    const index = read('index.html'), sw = read('sw.js'), src = read('js/codex71.js');
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    check('index.html loads js/codex71.js once with ?v=, straight after codex70.js and before boot.js',
      index.split('js/codex71.js?v=').length === 2 && at('codex71.js') === at('codex70.js') + 1 && at('boot.js') > at('codex71.js'));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    check('sw.js is codex-v137 or later and lists ./js/codex71.js once, after ./js/codex70.js',
      cache >= 137 && sw.split("'./js/codex71.js'").length === 2 && sw.indexOf("'./js/codex71.js'") > sw.indexOf("'./js/codex70.js'"), 'codex-v' + cache);
    const mine = ['js/codex71.js', '.scripts/check-codex71.js'].concat(fs.readdirSync(path.join(root, '.scripts', 'cms', 'grid')).map((f) => '.scripts/cms/grid/' + f));
    const dashes = mine.map((f) => [f, D.voiceProblems(read(f) || '')]).filter((x) => x[1].length);
    check('codex71.js, its gate and the grid fragments: no dash of any spelling', dashes.length === 0, ok(dashes));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''");
    check('codex71.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var _v71\w+ = (\w+);/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      if (!new RegExp("^\\s*if \\(typeof " + m[1] + " === 'function'\\) \\{\\s*$").test(lines[i-1] || '')) unguarded.push(m[1]);
    });
    check('codex71.js edits no earlier layer: every wrapper (' + wraps.length + ') is typeof guarded, the guard on the line above it', wraps.length >= 1 && unguarded.length === 0, unguarded.join(', '));
    const w = (function () { const m = /var V71_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wp = w.split('\n').map(D.voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex71 shows is V71_WORDS\'s, in the voice of the house, with no clock of the Court\'s, no date and nothing that says ready',
      w.length > 0 && wp.length === 0 && !/\b(best|finest|greatest|perfect|ultimate|legendary|iconic|superb|noblest)\b/i.test(w) && !/\bready\b|countdown|\bminutes\b|exam date|\b20\d\d\b/i.test(w), wp.join('; '));
    const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
  }

  if (want('data')) {
    const text = read('js/data-grid.js') || '';
    const R = evalVar(text, 'GRID_READS') || {};
    const long = [];
    let n = 0;
    Object.keys(R).forEach((k) => (R[k].reads || []).forEach((r, i) => { n++; if (words(r.sell) > 30) long.push(k + '#' + i + ':' + words(r.sell)); }));
    let fresh = '';
    try { const b = CMSB.build({ fragments: path.join(root, '.scripts', 'cms'), jsDir: path.join(root, 'js') }); fresh = b.problems.length ? 'refused: ' + b.problems[0] : b.grid; } catch (e) { fresh = 'the build failed: ' + e.message; }
    check('the grid\'s 29 sale lines: each thirty words or fewer, and data-grid.js its build\'s own (node .scripts/cms/build-cms.cjs --check)',
      n === 29 && long.length === 0 && text === fresh, ok({ n, long, stale: text !== fresh }));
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
  /* a blind glass poured from the hub, a grape called, the sheet marked */
  const pourMark = async (page, colour, right) => {
    await page.evaluate((c) => { document.getElementById('v71-blind-' + c).click(); }, colour);
    await page.waitForTimeout(150);
    return page.evaluate((r) => {
      const gl = S._v53grid;
      const called = r ? gl.grape : gl.choices.find((c) => c !== gl.grape);
      gl.answers.grape = called;
      document.getElementById('v53-gmark').click();
      return { grape: gl.grape, read: gl.read, colour: gl.colour, called, n: gl.choices.length, choices: gl.choices.slice().sort(), whole: v53PourList(gl.colour).map((x) => x.slug).sort() };
    }, right);
  };
  try {
    if (want('page')) {
      const A = await D.device(browser, { root, shared, over, errors });
      const P = A.page;
      const before = await P.evaluate(() => ({ lv: activeLevel, stored: localStorage.getItem('codexLevel') }));
      /* the hub, and the door on CMS */
      await go(P, '#/v/cms');
      const door = await P.evaluate(() => { const d = document.getElementById('v71-door'); const sit = document.getElementById('v70-sit'); return { door: !!d, beside: !!(d && sit && (sit.nextElementSibling === d || (sit.nextElementSibling && sit.nextElementSibling.nextElementSibling === d))) }; });
      await P.evaluate(() => document.querySelector('#v71-door button').click());
      await P.waitForTimeout(300);
      const hub = await P.evaluate(() => {
        const sec = document.querySelector('#v53-g-tasting') ? document.querySelector('#v53-g-tasting').closest('section') : null;
        const h = document.getElementById('v71-hub');
        return { view: S.view, inTasting: !!(sec && h && sec.contains(h)), rounds: h ? [...h.querySelectorAll('.v71-round')].map((r) => r.getAttribute('data-round') + ':' + r.querySelector('.v71-rname').textContent) : [],
          older: [...document.querySelectorAll('#v71-older button[data-go]')].map((b) => b.getAttribute('data-go')), olderNames: [...document.querySelectorAll('#v71-older .v25row-name')].map((b) => b.textContent) };
      });
      await shot(P, 'hub', '#v71-hub');
      check('the hub on Grapes\' Tasting: five rounds in the Court\'s words (Warm up, Recall, Deduce, Blind glass, Real glass), its door on CMS beside the sitting card, and codex54\'s four Tasting rows folded under it, never taken off',
        door.door && door.beside && hub.view === 'grapes' && hub.inTasting && hub.rounds.join() === 'warm:Warm up,recall:Recall,deduce:Deduce,blind:Blind glass,real:Real glass'
        && hub.older.join() === 'griddrill,courttasting,grid,cmsgrid' && hub.olderNames.indexOf('Warm up: call the structure') >= 0, ok({ door, hub }));
      /* a blind white and a blind red, each wrong then right */
      const glasses = [];
      const seps = [];
      for (const colour of ['white', 'red']) {
        await go(P, '#/v/grapes');
        const g1 = await pourMark(P, colour, false);
        await P.waitForTimeout(250);
        seps.push(await P.evaluate((g) => {
          const s = document.getElementById('v71-sep');
          return { g, has: !!s, called: s ? s.getAttribute('data-called') : '', read: s ? Number(s.getAttribute('data-read')) : -1, lines: s ? [...s.querySelectorAll('li[data-line]')].map((l) => l.getAttribute('data-line')) : [], lead: s && s.querySelector('p.v32-line') ? s.querySelector('p.v32-line').textContent : '', rec: v70Sit().glasses.slice(-1)[0] };
        }, g1));
        await shot(P, 'blind-' + colour + '-wrong', '#v53-verdict');
        if (colour === 'white') await shot(P, 'at-brennans', '#v71-brennans');
        await go(P, '#/v/grapes');
        const g2 = await pourMark(P, colour, true);
        await P.waitForTimeout(250);
        const right = await P.evaluate(() => ({ sep: !!document.getElementById('v71-sep'), rec: v70Sit().glasses.slice(-1)[0] }));
        await shot(P, 'blind-' + colour + '-right', '#v53-verdict');
        glasses.push(g1, g2);
        seps.push({ right });
      }
      check('a blind glass offers every grape of its colour, all 8 whites or all 12 reds, through codex53\'s grid glass, and codex70 keeps it with all = 1',
        glasses.length === 4 && glasses.every((g) => g.choices.join() === g.whole.join() && g.n === (g.colour === 'red' ? 12 : 8)) && seps.filter((s) => s.rec).every((s) => s.rec.all === 1) && seps.filter((s) => s.right).every((s) => s.right.rec.all === 1 && s.right.rec.ok === 1),
        ok({ glasses: glasses.map((g) => g.colour + ':' + g.n), seps }));
      /* What separates them: every line listed parts the two reads, every line that parts them listed, none after a right grape */
      const sepOk = await P.evaluate((list) => {
        const val = (rd, l) => {
          const w = (v) => Array.isArray(v) ? v.filter(Boolean).map(String) : (v ? [String(v)] : []);
          if (l.key === 'colour') return w(rd.colour);
          if (l.kind === 'yesno' && l.fk) return [(rd.fruit && rd.fruit[l.fk] && rd.fruit[l.fk].length) ? 'Yes' : 'No'];
          if (l.kind === 'yesno' && l.nk) return [(rd.nonFruit || []).indexOf(l.nk) >= 0 ? 'Yes' : 'No'];
          if (l.kind === 'pick2') return w((rd.condition || {})[l.key]);
          if (l.sk) return w((rd.structure || {})[l.sk]);
          if (l.key === 'climate' || l.key === 'age') return w(rd[l.key]);
          return null;
        };
        return list.filter((s) => s.g).map((s) => {
          const a = GRID_READS[s.g.grape].reads[s.g.read], b = (GRID_READS[s.called] || { reads: [] }).reads[s.read];
          if (!b) return { bad: 'no read', s };
          const want = [];
          v53SheetLines(s.g.colour).forEach((p) => p.lines.forEach((l) => { const x = val(a, l), y = val(b, l); if (x && y && x.length && y.length && !x.some((v) => y.indexOf(v) >= 0)) want.push(l.key); }));
          const where = String(b.region || '');
          return { ok: s.has && s.called === s.g.called && want.join() === s.lines.join() && !!where && s.lead.indexOf(' from ' + where) >= 0, want, got: s.lines, lead: s.lead, where };
        });
      }, seps);
      check('What separates them, after a wrong grape, naming the read compared: the grid lines on which the called grape\'s read parts from the poured one, from GRID_READS only, and nothing after a right grape',
        sepOk.length === 2 && sepOk.every((x) => x.ok) && seps.filter((s) => s.right).every((s) => !s.right.sep), ok(sepOk));
      /* a six choice glass, from the old drill, counts for nothing */
      const six = await P.evaluate(() => {
        const t0 = v70Tasting().n;
        S._v53grid = null;
        v32Go({ view: 'griddrill', arg: '' }, 'push');
        document.getElementById('v53-pour-white').click();
        const gl = S._v53grid;
        gl.answers.grape = gl.grape;
        document.getElementById('v53-gmark').click();
        return { n: gl.choices.length, rec: v70Sit().glasses.slice(-1)[0], t0, t1: v70Tasting().n };
      });
      check('a six choice glass still counts for nothing toward the Tasting bar',
        six.n === 6 && six.rec && six.rec.all === 0 && six.t1 === six.t0, ok(six));
      /* Deduce and the real glass */
      await go(P, '#/v/grapes');
      const ded = await P.evaluate(() => {
        const out = [];
        for (let i = 0; i < 12; i++) {
          document.querySelector('#v71-hub button[data-v71="deduce"]').click();
          const d = V71.deduce;
          const rd = GRID_READS[d.grape].reads[d.read];
          document.getElementById('v71-dmark').click();
          const short = document.getElementById('v71-dverdict').getAttribute('data-short').split(',').filter(Boolean);
          const st = (r) => r.structure || {};
          const w = (v) => Array.isArray(v) ? v : [v];
          const fits = (s) => GRID_READS[s].reads.some((o) => Object.keys(st(rd)).every((k) => st(o)[k] == null || w(st(rd)[k]).some((v) => w(st(o)[k]).indexOf(v) >= 0)));
          const all = v53PourList(d.colour).map((x) => x.slug);
          out.push({ has: short.indexOf(d.grape) >= 0, right: all.filter(fits).sort().join() === short.slice().sort().join(), short: short.length });
        }
        return out;
      });
      check('Deduce: the structure given, the short list every grape of the colour whose read the structure allows, the poured grape on it',
        ded.every((x) => x.has && x.right), ok(ded));
      await shot(P, 'deduce', '#v71-deduce');
      const real = await P.evaluate(() => {
        const was = v71RealRec().length;
        document.querySelector('#v71-hub button[data-v71="real"][data-colour="red"]').click();
        const r = document.getElementById('v71-real');
        const radio = r.querySelector('input[type="radio"]'); radio.checked = true; radio.dispatchEvent(new Event('change', { bubbles: true }));
        document.getElementById('v71-rkeep').click();
        const text = document.getElementById('v71-real').textContent;
        const names = Object.keys(GRID_READS).map((k) => GRID_READS[k].name).filter((n) => text.indexOf(n) >= 0);
        const last = v71RealRec().slice(-1)[0];
        return { kept: v71RealRec().length === was + 1, names, marks: document.querySelectorAll('#v71-real .v53-mark').length, grape: last ? (last.answers.grape || '') : 'x', any: last ? Object.keys(last.answers).length : 0 };
      });
      await shot(P, 'real-glass', '#v71-real');
      check('the real glass: his own sheet on the Court\'s lines, kept on the device, nothing marked and no grape claimed',
        real.kept && real.names.length === 0 && real.marks === 0 && real.grape === '' && real.any >= 1, ok(real));
      await go(P, '#/v/grapes');
      const rc = await P.evaluate(() => { document.querySelector('#v71-hub button[data-v71="recall"]').click(); return { view: S.view, named: !!(S._v53grid && S._v53grid.named) }; });
      await P.waitForTimeout(200);
      /* the level test and the mock on the Court's grid */
      const deal = await P.evaluate(() => {
        const out = {};
        V25_GO.villagetasting();
        const tg = S._v53tg;
        out.mock = { view: S.view, kind: tg && tg.v71, whole: tg ? tg.deck.every((g) => g.choices.length === v53PourList(g.colour).length) : false };
        S._fin = { phase: 'grid', theory: { c: 30, n: 40 }, grid: null, floor: null };
        S._v25lt = { lv: activeLevel, theory: [], grid: [], floor: [], gridSat: false, floorSat: false };
        gridStart(4);
        const t = S._v53tg;
        out.test = { view: S.view, kind: t && t.v71, whole: t ? t.deck.every((g) => g.choices.length === v53PourList(g.colour).length) : false, clock: !!document.querySelector('#view #v53-clock:not([hidden])'), head: (document.querySelector('#view .viewhead') || { textContent: '' }).textContent };
        t.deck.forEach((g) => { g.answers.grape = g.grape; g.marked = v53GlassGrade(g); });
        t.idx = t.deck.length;
        render();
        const b = document.getElementById('v71-ltnext');
        out.next = !!b;
        if (b) b.click();
        out.after = { view: S.view, grid: S._fin && S._fin.grid, sat: S._v25lt.gridSat };
        S._fin = null; S._v25lt = null;
        gridStart(6);
        out.warm = S.view;
        return out;
      });
      check('the level test and the mock deal the Court\'s grid: four glasses on its lines, every grape of the colour offered, the level test with no clock going on to the floor; Warm up keeps codex20\'s grid',
        deal.mock.view === 'courttasting' && deal.mock.kind === 'mock' && deal.mock.whole && deal.test.view === 'courttasting' && deal.test.kind === 'test' && deal.test.whole && !deal.test.clock && deal.test.head.indexOf('level test') >= 0 && !/minute/i.test(deal.test.head)
        && deal.next && deal.after.grid && deal.after.grid.n > 0 && deal.after.sat && deal.after.view !== 'courttasting' && deal.warm === 'grid', ok(deal));
      /* Warm up after a level test left mid flight */
      await P.evaluate(() => {
        S._fin = { phase: 'grid', theory: { c: 30, n: 40 }, grid: null, floor: null };
        S._v25lt = { lv: activeLevel, theory: [], grid: [], floor: [], gridSat: false, floorSat: false };
        gridStart(4);
      });
      await go(P, '#/v/grapes');
      const warm2 = await P.evaluate(() => { document.querySelector('#v71-hub button[data-v71="warm"]').click(); return { view: S.view, fin: S._fin, lt: S._v25lt }; });
      check('Warm up after a level test left mid flight deals codex20\'s grid, not the level test again',
        warm2.view === 'grid' && !warm2.fin && !warm2.lt, ok(warm2));
      /* At Brennan's */
      const br = await P.evaluate(() => {
        const out = { bad: [], none: [], plin: false };
        v53PourList('').forEach((x) => {
          const list = v71DishesFor(x.slug);
          list.forEach((d) => { if (v60IsPast(d.dish)) out.bad.push(x.slug + ':' + d.dish.name); if (v64GrapeSlug(v28Grapes(d.wine)[0]) !== x.slug || v64Kind(d.wine) === 'sparkling') out.bad.push(x.slug + ': not its glass, ' + d.wine.name); if (d.dish.name === 'Agnolotti del Plin') out.plin = true; });
          if (!list.length) { out.none.push(x.slug); if (v71BrennansHtml(x.slug) !== '') out.bad.push(x.slug + ': drawn with none'); }
        });
        return out;
      });
      const drawn = await P.evaluate(() => { const s = document.getElementById('v71-brennans'); return s ? s.getAttribute('data-dish') : null; });
      check('At Brennan\'s, sell it for this dish: one served dish whose pairing names a still wine the grape leads, a past dish never, nothing drawn when none',
        br.bad.length === 0 && br.plin && br.none.length >= 1 && glasses.length === 4, ok({ br, drawn }));
      /* twelve whole list glasses, then the sitting card */
      await P.evaluate(() => { v70Sit().glasses = []; stSave(); });
      for (let i = 0; i < 12; i++) { await go(P, '#/v/grapes'); await pourMark(P, i % 2 ? 'red' : 'white', i % 3 !== 0); }
      await go(P, '#/v/cms');
      const bar = await P.evaluate(() => { const t = v70Tasting(); const b = document.querySelector('#v70-sit [data-bar="tasting"]'); return { n: t.n, m: t.m, state: b ? b.getAttribute('data-state') : '' }; });
      await shot(P, 'cms-tasting-bar', '#v70-sit');
      const after = await P.evaluate(() => ({ lv: activeLevel, stored: localStorage.getItem('codexLevel') }));
      check('the Tasting bar counts twelve whole list glasses, and over every round the stored level never moved',
        rc.view === 'griddrill' && rc.named && bar.n === 12 && bar.m === 8 && (bar.state === 'at' || bar.state === 'below') && before.stored === 'intro' && after.lv === before.lv && after.stored === before.stored, ok({ rc, bar, before, after }));
      await A.context.close();
    }
    if (want('cold')) {
      const C = await D.device(browser, { root, shared, over, errors, hash: '#/v/grapes' });
      await C.page.waitForTimeout(400);
      const cold = await C.page.evaluate(() => ({ view: S.view, hub: document.querySelectorAll('#view #v71-hub').length, older: document.querySelectorAll('#view #v71-older').length }));
      await C.context.close();
      check('Grapes drawn cold keeps one hub and one fold', cold.view === 'grapes' && cold.hub === 1 && cold.older === 1, ok(cold));
    }
  } finally {
    await browser.close();
  }
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const L = 'js/codex71.js', G = 'js/data-grid.js';
const MUTATIONS = [
  ['the tag left out of index.html', 'index.html', '<script src="js/codex71.js?v=1"></script>\n', '', 'index.html loads js/codex71.js', ['static']],
  ['the worker left at codex-v136', 'sw.js', "const CACHE = 'codex-v138';", "const CACHE = 'codex-v136';", 'sw.js is codex-v137 or later', ['static']],
  ['a dash in the words', L, "  hubH: 'The tasting hub',", "  hubH: 'The tasting hub " + String.fromCharCode(0x2014) + " five rounds',", 'codex71.js, its gate and the grid fragments: no dash', ['static']],
  ['a let in the layer', L, "var V71_TIER = {", "let V71_TIER = {", 'codex71.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof render === 'function') {\n  var _v71Render", "if (true) {\n  var _v71Render", 'codex71.js edits no earlier layer', ['static']],
  ['a word that says ready', L, "  recall: 'Recall',", "  recall: 'Recall: ready for the sitting',", 'every word codex71 shows', ['static']],
  ['a wrapper added without the map', L, "if (typeof render === 'function') {\n  var _v71Render", "if (typeof v29Close === 'function') {\n  var _v71Close = v29Close;\n  v29Close = function () { return _v71Close.apply(this, arguments); };\n}\nif (typeof render === 'function') {\n  var _v71Render", 'the wrap map', ['static']],
  ['a sale line over thirty words', G, 'Think oysters, grilled prawns or octopus."', 'Think oysters, grilled prawns or octopus, or a plate of clams, a crab salad or a whole grilled fish."', 'the grid\'s 29 sale lines', ['data']],
  ['data-grid.js out of date with its build', G, 'Think oysters, grilled prawns or octopus."', 'Think oysters, grilled shrimp or octopus."', 'the grid\'s 29 sale lines', ['data']],
  ['an old tasting row deleted instead of folded', L, "  Array.prototype.slice.call(sec.childNodes).forEach(function (n) { if (n !== h2) older.appendChild(n); });", "  Array.prototype.slice.call(sec.childNodes).forEach(function (n) { if (n !== h2) n.parentNode.removeChild(n); });", 'the hub on Grapes\' Tasting', ['page']],
  ['a blind glass offering fewer than the whole list', L, "  gl.choices = v71Shuffle(all);", "  gl.choices = v71Shuffle(all.filter(function (s) { return s !== gl.grape; })).slice(0, 5).concat([gl.grape]);", 'a blind glass offers every grape of its colour', ['page']],
  ['a six choice glass counted toward the bar', 'js/codex70.js', "var all = want > 0 && v70List(gl.choices).length >= want;", "var all = want > 0;", 'a six choice glass still counts for nothing', ['page']],
  ['What separates them naming a line the reads do not part on', L, "      if (!shared) out.push(", "      if (shared || !shared) out.push(", 'What separates them', ['page']],
  ['the short list ignoring the structure', L, "  return v71Whole(colour).filter(function (s) {\n    return v71ReadsOf(s).some(", "  return v71Whole(colour).filter(function (s) {\n    return true || v71ReadsOf(s).some(", 'Deduce', ['page']],
  ['the real glass claiming a grape', L, "  html += '</form>';\n  if (r.kept)", "  html += '</form><p>' + v71Esc(v71Name(v71Whole(r.colour)[0])) + '</p>';\n  if (r.kept)", 'the real glass', ['page']],
  ['the level test left on codex20\'s grid', L, "      if (S._fin && S._fin.phase === 'grid' && v71CourtOk()) { if (v71CourtRun('test')) return; }", "", 'the level test and the mock deal the Court\'s grid', ['page']],
  ['a past dish under At Brennan\'s', L, "  v71List(h.dishes).filter(v71Served).forEach(", "  v71List(h.dishes).forEach(", 'At Brennan\'s', ['page']],
  ['At Brennan\'s offering a blend the grape does not lead', L, ".filter(function (w) { return v71OwnGrape(w, slug); }).forEach(", ".forEach(", 'At Brennan\'s', ['page']],
  ['Warm up dealing the level test again', L, "S._fin = null; S._v25lt = null; if (typeof V25_GO", "if (typeof V25_GO", 'Warm up after a level test left mid flight', ['page']],
  ['the level test headed with the Village tasting\'s minutes', L, "  if (hd) hd.textContent = v71W('ltH');\n  if (sub) sub.textContent = v71W('ltSub');\n", "", 'the level test and the mock deal the Court\'s grid', ['page']],
  ['What separates them not naming the read', L, "  sepLine: 'Where {called} from {where} parts from {poured} on the grid:',", "  sepLine: 'Where {called} parts from {poured} on the grid:',", 'What separates them', ['page']],
  ['the stored level moved', L, "  if (!s || typeof v53DealGlass !== 'function') return false;", "  if (!s || typeof v53DealGlass !== 'function') return false;\n  if (typeof applyLevel === 'function') applyLevel('certified', true);", 'the Tasting bar counts twelve whole list glasses', ['page']],
  ['Grapes drawn without the hub', L, "  if (view === 'grapes') { try { v71Grapes(root); } catch (e) { } }", "", 'Grapes drawn cold keeps one hub', ['cold']],
  ['a page error', L, "function v71Click(ev) {", "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v71Click(ev) {", 'no page error on the walk', ['cold']]
];

D.mutate('check-codex71', run, MUTATIONS, root, 'CODEX71_MUTATION').catch((e) => { console.error(e); process.exit(1); });
