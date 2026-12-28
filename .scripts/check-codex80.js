/* check-codex80: the gate of codex80, the list drills.

   node .scripts/check-codex80.js [Codex root]
   OOT_SHARED names the shared folder (default C:/Users/zpull/WorldTable/static/shared), whose pack and list the checks
   read. PLAYWRIGHT_MODULE, or the playwright the machine resolves, drives a headless chromium with service workers
   blocked at 390 by 844, the tree served from disk (.scripts/lib/device.cjs). CODEX_SHOTS, when set, names a folder
   for the walk's screenshots.

   One check per rule of the layer, each named, and one mutation or more per check caught by name: the layer wired
   after codex79 and the worker moved; its voice; the answer file its build's own, every spelling in the hand map;
   by the gate's own reading, never a past row, every level the name supports, every growth the roster's, every
   Pradikat in its order, every card id its row's own and no existing id moved; on the page, the three drills from
   their doors, the choices the deck's own answers, a right and a wrong answer, the answer's line, reference and
   doors; never a past row dealt; no grade counted toward a Court bar, a level or the sitting card; the stored level
   never moved; no page error. No dash of any spelling in this file. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), os = require('node:os'), cp = require('node:child_process'), crypto = require('node:crypto');
const D = require(path.join(__dirname, 'lib', 'device.cjs'));
const WRAPMAP = require(path.join(__dirname, 'wrap-map.cjs'));
const BV = require(path.join(__dirname, 'vintages', 'build-vintages.cjs'));
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
const ok = (o) => JSON.stringify(o).slice(0, 700);
let chromium = null;

const PACK = JSON.parse(fs.readFileSync(path.join(shared, 'packs', 'brennans-new-orleans.v1.oothouse.json'), 'utf8')).house;
const LIST = JSON.parse(fs.readFileSync(path.join(shared, 'packs', 'brennans-new-orleans.winelist.v1.json'), 'utf8'));
const isPast = (x) => /^\s*Past /.test(String((x && x.section) || ''));
const fold = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[\u2018\u2019'`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const has = (hay, w) => (' ' + fold(hay) + ' ').indexOf(' ' + fold(w) + ' ') >= 0;
const load = (text, name) => { const box = {}; new Function('box', text.replace(new RegExp('^var ' + name + ' ?=', 'm'), 'box.' + name + ' =') + '\n;return box;')(box); return box[name]; };
const ENT = {}; LIST.entries.forEach((e) => { ENT[e[0]] = e; });
const money = (n) => '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
/* The order of the Pradikat by the ripeness of the must, the gate's own. */
const ORDER = ['Kabinett', 'Sp\u00e4tlese', 'Auslese', 'Beerenauslese', 'Trockenbeerenauslese', 'Eiswein'];
/* The three keys files of earlier layers, pinned as they stood at codex79. */
const KEYS = {
  /* moved by codex87 (27 December 2026): the three new houses' ids added after the 23, none of the 23's moved (check-codex87 holds them to master) */
  '.scripts/champagne/keys.v1.json': 'e49056c0156e510209d6f3192adfa6a314180537f6a392817d62355969e80b2c',
  '.scripts/flagships/keys.v1.json': 'c36a7eaee4dbc4e3aa79ecfebf1a8a3b5720856328607f1913895a8d291c330b',
  '.scripts/grapes/keys.v1.json': '843ba1d4c17aa5b817b97b807fd6f0b3884d38bc6ca2e313305f57f32976232b'
};
const PREMIER = /\b(?:1er|premier cru|1er cru)\b/, GRAND = /\bgrand cru\b/;

/* The build, run on a scratch root holding the gate's copies of the script, the hand map and the rosters. */
function buildDrills(read) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'v80-'));
  try {
    fs.mkdirSync(path.join(dir, 'js')); fs.mkdirSync(path.join(dir, '.scripts', 'drills'), { recursive: true });
    for (const f of ['build-list-drills.cjs', 'corrections.json', 'reference.json']) fs.writeFileSync(path.join(dir, '.scripts', 'drills', f), read('.scripts/drills/' + f));
    const res = cp.spawnSync(process.execPath, [path.join(dir, '.scripts', 'drills', 'build-list-drills.cjs'), dir], { env: Object.assign({}, process.env, { OOT_SHARED: shared }), encoding: 'utf8' });
    const out = path.join(dir, 'js', 'data-list-drills.js');
    return { text: fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '', status: res.status, said: (res.stdout || '') + (res.stderr || '') };
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

/* The gate's own reading of the cards of one answer file. */
function readCards(X, ref, map, label, check) {
  const decks = ['burgundy', 'bordeaux', 'germany'];
  const past = [], level = [], growth = [], order = [], ids = [];
  const seen = new Set();
  const segOf = (e) => map.segments[String(e[1]).split(' ~ ').pop()] || null;
  decks.forEach((d) => (X[d] || []).forEach((c) => {
    const e = ENT[c.i];
    if (!e || e[3] !== c.name || String(e[4]) !== c.vintage || e[5] !== c.price || e[6] !== c.size || String(e[2]) !== c.bin) { past.push(d + ' ' + c.id + ' ' + c.i); return; }
    const base = 'ld-' + crypto.createHash('sha1').update(JSON.stringify([e[1], e[2], e[3], e[4]])).digest('hex').slice(0, 10);
    if (!(c.id === base || c.id.indexOf(base + '-') === 0) || seen.has(c.id)) ids.push(c.id + ' ' + base);
    seen.add(c.id);
    if (d === 'burgundy') {
      const n = fold(c.name), seg = segOf(e), lastSeg = fold(String(e[1]).split(' ~ ').pop());
      let why = '';
      if (c.level === 'premier cru') { if (!PREMIER.test(n) || GRAND.test(n)) why = 'premier cru not printed'; else if (!seg || c.villages.length !== 1 || c.villages[0] !== seg.village) why = 'village'; }
      else if (c.level === 'grand cru') { const cruPage = Object.keys(ref['burgundy-grand-cru'].crus || {}).some((k) => fold(k) === lastSeg); if (PREMIER.test(n) || !(GRAND.test(lastSeg) || GRAND.test(n) || cruPage) || !seg || seg.grandCru !== c.grandCru) why = 'grand cru not the page nor the name'; else if (JSON.stringify(c.villages) !== JSON.stringify((ref['burgundy-grand-cru'].crus || {})[c.grandCru] || null)) why = 'villages'; }
      else if (c.level === 'village') { if (PREMIER.test(n) || GRAND.test(n) || GRAND.test(lastSeg) || /premier/.test(lastSeg)) why = 'a rank printed'; else if (!seg || seg.level || seg.grandCru || seg.region || c.villages.length !== 1 || c.villages[0] !== seg.village) why = 'not a village page'; }
      else if (c.level === 'regional') { if (PREMIER.test(n) || GRAND.test(n) || !seg || !seg.region || c.villages.length) why = 'not the Bourgogne page'; }
      else why = 'no level';
      if (why) level.push(c.id + ' ' + c.level + ': ' + why + ' (' + c.name + ')');
    }
    if (d === 'bordeaux') {
      const r = ref[c.classification] || {};
      let g = '';
      if (c.classification === 'bordeaux-1855-red') Object.keys(r.growths || {}).forEach((k) => { if ((r.growths[k] || []).indexOf(c.chateau) >= 0) g = ['', 'first growth', 'second growth', 'third growth', 'fourth growth', 'fifth growth'][Number(k)]; });
      else if (c.classification === 'bordeaux-1855-sweet') Object.keys(r.classes || {}).forEach((k) => { if ((r.classes[k] || []).indexOf(c.chateau) >= 0) g = k; });
      else if (c.classification === 'saint-emilion-2022') Object.keys(r.ranks || {}).forEach((k) => { if ((r.ranks[k] || []).indexOf(c.chateau) >= 0) g = k; });
      else if (c.classification === 'graves-1959') { if ((r[c.colour] || []).indexOf(c.chateau) >= 0) g = 'Graves Cru Class\u00e9'; }
      const alias = Object.keys(map.chateauAliases || {}).filter((a) => map.chateauAliases[a] === c.chateau);
      const named = [c.chateau].concat(alias).some((x) => has(c.name, x));
      /* a rank the row prints must be the roster's (a bare Cru Classe agrees with any; a Sauternes first growth is its Premier Cru) */
      const printed = Object.keys(map.forms).filter((f) => /growth$|^Premier Grand Cru/.test(map.forms[f]) && map.forms[f] !== 'classed growth' && has(c.name, f)).map((f) => map.forms[f]);
      const clash = printed.filter((p) => p !== c.growth && !(p === 'first growth' && c.growth === 'Premier Cru'));
      if (!g || g !== c.growth || c.ref !== c.classification || !named || clash.length) growth.push(c.id + ' ' + c.chateau + ' ' + c.growth + ' roster ' + (g || 'none') + (clash.length ? ' prints ' + clash[0] : ''));
    }
    if (d === 'germany') {
      const n = fold(c.name);
      const printed = c.praedikat ? (has(c.name, c.praedikat) || (c.praedikat === 'Auslese' && /\bgka\b/.test(n))) : true;
      if ((c.praedikat && (ORDER.indexOf(c.praedikat) < 0 || c.place !== ORDER.indexOf(c.praedikat) + 1)) || (!c.praedikat && (c.place !== null || !c.dry)) || !printed) order.push(c.id + ' ' + c.praedikat + ' ' + c.place);
    }
  }));
  const meta = X.meta || {};
  if (JSON.stringify(meta.order) !== JSON.stringify(ORDER)) order.push('meta order ' + JSON.stringify(meta.order));
  check('no past row dealt (' + label + '): every card is a current row of the list, its name, vintage, price, size and bin the row\'s', past.length === 0 && seen.size > 800, ok({ past: past.slice(0, 4), n: seen.size }));
  check('every level the name supports (' + label + '): premier cru only where the name prints it, grand cru by its page or name, village and regional by their pages with no rank printed', level.length === 0, ok(level.slice(0, 4)));
  check('every growth the roster\'s (' + label + '): each chateau named in the row, its growth the cited roster\'s and any rank it prints the same', growth.length === 0, ok(growth.slice(0, 4)));
  check('every Pr\u00e4dikat in its order (' + label + '): printed in the row, its place the order of the must, the order the gate\'s own', order.length === 0, ok(order.slice(0, 4)));
  check('every drill card id its row\'s own (' + label + '): ld- and the row\'s own hash, once each, never re-minted', ids.length === 0, ok(ids.slice(0, 4)));
}

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const want = (p) => !parts || parts.indexOf(p) >= 0;
  const LD = load(read('js/data-list-drills.js'), 'LIST_DRILLS');
  const VT = load(read('js/data-verticals.js'), 'VERTICALS');

  if (want('static')) {
    const index = read('index.html'), sw = read('sw.js'), src = read('js/codex80.js'), doc = read('CLAUDE.md') || '';
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    check('index.html loads js/data-list-drills.js and js/codex80.js straight after codex79.js and before boot.js, once each with ?v=1',
      index.split('js/data-list-drills.js?v=1"').length === 2 && index.split('js/codex80.js?v=1"').length === 2 && at('data-list-drills.js') === at('codex79.js') + 1 && at('codex80.js') === at('data-list-drills.js') + 1 && at('boot.js') > at('codex80.js'), ok(scripts.slice(-5)));
    const asset = (f) => sw.indexOf("'./js/" + f + "'");
    check('sw.js lists ./js/data-list-drills.js and ./js/codex80.js after ./js/codex79.js and before ./js/boot.js, once each',
      sw.split("'./js/data-list-drills.js'").length === 2 && sw.split("'./js/codex80.js'").length === 2 && asset('data-list-drills.js') > asset('codex79.js') && asset('codex80.js') > asset('data-list-drills.js') && asset('boot.js') > asset('codex80.js'));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    check('sw.js CACHE moved with the layer: codex-v147 or later', cache >= 147, 'codex-v' + cache);
    const mine = ['js/codex80.js', '.scripts/check-codex80.js', '.scripts/drills/build-list-drills.cjs'];
    const dashes = mine.map((f) => [f, D.voiceProblems(read(f) || '')]).filter((x) => x[1].length);
    check('codex80.js, its gate and its build: no dash of any spelling', dashes.length === 0, ok(dashes));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''").replace(/\/(?:[^/\\\n]|\\.)+\/[gimsuy]*/g, '//');
    check('codex80.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var _v80\w+ = (\w+);/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      if (!new RegExp("^\\s*if \\(typeof " + m[1] + " === 'function'\\) \\{\\s*$").test(lines[i-1] || '')) unguarded.push(m[1]);
    });
    check('codex80.js edits no earlier layer: every wrapper (' + wraps.length + ') typeof guarded, the guard just above', wraps.length >= 7 && unguarded.length === 0, ok({ wraps, unguarded }));
    const w = (function () { const m = /var V80_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wp = w.split('\n').map(D.voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex80 shows is V80_WORDS\'s, with no ranking word and no score',
      w.length > 0 && wp.length === 0 && !BV.RANK.test(w) && !BV.SCORE.test(w), wp.join('; ') + ' ' + ((w.match(BV.RANK) || w.match(BV.SCORE) || [])[0] || ''));
    const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
    check('the edition is documented: CLAUDE.md has the codex80 section and its gate', /## The list drills \(codex80/.test(doc) && /check-codex80/.test(doc));
    const moved = Object.keys(KEYS).filter((f) => { const t = read(f); return !t || crypto.createHash('sha256').update(t).digest('hex') !== KEYS[f] || /"ld-/.test(t); });
    check('no existing id moved: the three keys files as they stood, no ld- id among them', moved.length === 0, ok(moved));
  }

  if (want('data')) {
    const ref = JSON.parse(read('.scripts/drills/reference.json')), map = JSON.parse(read('.scripts/drills/corrections.json'));
    const b = buildDrills(read);
    check('every rank and style spelling on a drilled row is in the hand map: the build names none it does not know, on any Burgundy, Bordeaux or German row', b.status === 0 && !/unknown forms used/.test(b.said) && /\nUNKNOWN\n*$/.test('\n' + b.said.replace(/\s+$/, '')), b.said.split('\n').filter((l) => /unknown|"/i.test(l)).slice(0, 3).join(' | '));
    check('the answer file is the build\'s own: build-list-drills, run on the list, writes the served bytes', b.text && b.text === read('js/data-list-drills.js'), b.status ? 'build failed' : 'stale');
    readCards(LD, ref, map, 'served', check);
    let LB = null; try { LB = b.text ? load(b.text, 'LIST_DRILLS') : null; } catch (e) { LB = null; }
    if (LB) readCards(LB, ref, map, 'built', check);
    else ['no past row dealt', 'every level the name supports', 'every growth the roster\'s', 'every Pr\u00e4dikat in its order', 'every drill card id its row\'s own'].forEach((n) => check(n + ' (built): the build wrote nothing', false, 'no build'));
  }

  if (parts && parts.every((p) => p === 'static' || p === 'data')) return results;
  if (!chromium) chromium = D.loadPlaywright().chromium;
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const go = async (page, route) => { await page.evaluate((r) => v32Go(r, 'push'), route); await page.waitForTimeout(400); };
  const shot = async (page, name, sel, lift) => {
    if (!shots) return;
    fs.mkdirSync(shots, { recursive: true });
    if (sel) await page.evaluate((s) => { const e = document.querySelector(s[0]); if (e) { e.scrollIntoView({ block: 'start' }); window.scrollBy(0, -s[1]); } else window.scrollTo(0, 0); }, [sel, lift || 60]);
    await page.screenshot({ path: path.join(shots, name + '.png'), fullPage: false });
  };
  const level = (page) => page.evaluate(() => ({ lv: activeLevel, stored: localStorage.getItem('codexLevel') }));
  /* What counts toward the Court and the levels, read whole. */
  const tally = (page) => page.evaluate(() => JSON.stringify({ bars: v70Bars(), sit: ST.sit, lv: Object.keys(LEVELS).map((l) => lvlAgg(l)), srs: Object.keys(ST.srs).filter((k) => /ld-/.test(k)), theory: v70TheoryIds().filter((id) => /ld-/.test(id)).length, owned: Object.keys(ST.q).filter((k) => /ld-/.test(k) && Object.keys(LEVELS).some((l) => keyOwned(k, l))) }));
  /* The gate's own answers, by the layer's words: a card's right labels for a question, and its questions. */
  const ANSWERS = "(function (deck, c, step) { var W = V80_WORDS, O = " + JSON.stringify(ORDER) + ";"
    + " var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };"
    + " if (step === 'village') return c.level === 'regional' ? [W.regional] : c.villages.slice();"
    + " if (step === 'level') return [W[{ regional: 'lvRegional', village: 'lvVillage', 'premier cru': 'lvPremier', 'grand cru': 'lvGrand' }[c.level]]];"
    + " if (step === 'growth') return [W[{ 'bordeaux-1855-red': 'cl1855', 'bordeaux-1855-sweet': 'clSweet', 'saint-emilion-2022': 'clStEm', 'graves-1959': 'clGraves' }[c.classification]].split('{g}').join(cap(c.growth))];"
    + " if (step === 'praedikat') return [c.praedikat || W.dryOnly.split('{term}').join(c.dry)];"
    + " if (step === 'place') return c.praedikat ? [W['place' + (O.indexOf(c.praedikat) + 1)]] : [];"
    + " return []; })";
  const STEPS = { burgundy: ['village', 'level'], bordeaux: ['growth'], germany: ['praedikat', 'place'] };
  /* One round from a door: n cards, the plan's picks right (1) or wrong (0), each face and answer read. */
  const drill = (page, plan) => page.evaluate(async (a) => {
    const ANS = eval(a.ANSWERS), wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const run = S._v32run, deck = run && /^ld:(\w+)$/.exec(run.deckId) ? run.deckId.slice(3) : '';
    const out = { view: S.view, deck, total: run ? run.total : 0, cards: [], wide: 0 };
    if (!deck) return out;
    const all = LIST_DRILLS[deck], byId = {}; all.forEach((c) => { byId[c.id] = c; });
    const pool = {}; a.STEPS[deck].forEach((s) => { pool[s] = new Set([].concat.apply([], all.map((c) => ANS(deck, c, s)))); });
    out.inDeck = run.cards.every((c) => !!byId[c.id]);
    for (let k = 0; k < a.plan.length && S._v32run.deck.length; k++) {
      const face = document.getElementById('v32-face'), id = face && face.getAttribute('data-ld'), c = byId[id];
      const nm = face && face.querySelector('.v80-name');
      const rec = { id, steps: [], ok: null, want: a.plan[k], front: nm ? nm.textContent : '' };
      if (!c) { out.cards.push(rec); break; }
      const steps = a.STEPS[deck].filter((s) => ANS(deck, c, s).length);
      const before = steps.map((s) => JSON.stringify(ST.q[qKey({ id: id + '-' + s })] || null));
      for (const s of steps) {
        const f = document.getElementById('v32-face');
        if (!f) break;
        const opts = [...f.querySelectorAll('[data-v80="pick"]')].map((b) => b.getAttribute('data-val'));
        const right = ANS(deck, c, s);
        out.wide = Math.max(out.wide, document.documentElement.scrollWidth);
        const st = { step: s, shown: f.getAttribute('data-step'), opts, own: opts.every((o) => pool[s].has(o)), distinct: new Set(opts).size === opts.length, rights: opts.filter((o) => right.indexOf(o) >= 0).length, flip: !!document.querySelector('[data-v32="flip"]') };
        rec.steps.push(st);
        const pick = opts.findIndex((o) => (right.indexOf(o) >= 0) === !!a.plan[k]);
        const b = f.querySelectorAll('[data-v80="pick"]')[pick < 0 ? 0 : pick];
        b.click(); await wait(60);
      }
      const back = document.getElementById('v32-face');
      if (!back) { out.cards.push(rec); break; }
      out.wide = Math.max(out.wide, document.documentElement.scrollWidth);
      const line = back.querySelector('.v80-line'), refs = back.querySelector('.v80-refs');
      rec.ok = back.getAttribute('data-ok');
      rec.line = line ? line.textContent : '';
      rec.ref = refs ? refs.getAttribute('data-ref') : '';
      rec.refs = refs ? [...refs.querySelectorAll('li')].map((li) => li.textContent) : [];
      rec.answers = [...back.querySelectorAll('.v80-step')].map((x) => x.getAttribute('data-ok'));
      rec.recs = steps.map((s, i) => { const r = ST.q[qKey({ id: id + '-' + s })] || null; const b0 = JSON.parse(before[i]) || { c: 0, w: 0 }; return r ? (r.c-b0.c) + ':' + (r.w-b0.w) : 'none'; });
      rec.next = !!document.getElementById('v80-next');
      rec.c = c;
      out.cards.push(rec);
      if (a.keep && k === a.plan.length-1) break;
      const nx = document.getElementById('v80-next'); if (!nx) break;
      nx.click(); await wait(80);
    }
    out.left = S._v32run ? S._v32run.deck.length : -1;
    return out;
  }, { ANSWERS, STEPS, plan: plan.picks, keep: !!plan.keep });
  const cardOk = (r, want) => r && r.c && r.ok === String(want) && r.answers.every((x) => x === String(want)) && r.recs.every((x) => x === (want ? '1:0' : '0:1')) && r.steps.every((s) => s.own && s.distinct && s.rights === 1 && s.opts.length >= 2 && !s.flip && s.shown === s.step);
  const lineOk = (r) => { const c = r.c; return r.line === c.name + ' ' + c.vintage + ', ' + c.size + ', ' + money(c.price) + (c.bin ? ' \u00b7 Bin ' + c.bin : '') && r.ref === c.ref && r.refs.length === (LD.refs[c.ref] || []).length && r.refs.every((t, i) => t.indexOf(LD.refs[c.ref][i].title) === 0); };
  const inV = {}; VT.groups.forEach((g) => g.rows.forEach((x) => { inV[x.i] = g.id; }));
  const house = new Set(PACK.wines.filter((w) => !isPast(w)).map((w) => w.id));
  let before0 = null, after0 = null;
  try {
    const A = await D.device(browser, { root, shared, over, errors });
    const P = A.page;
    before0 = await level(P);
    const t0 = await tally(P);
    /* the doors: the full list, Rehearse and the region pages */
    await go(P, { view: 'fulllist' });
    await P.waitForFunction(() => typeof V29_LIST !== 'undefined' && V29_LIST.status === 'ready', null, { timeout: 30000 }).catch(() => 0);
    await P.evaluate(() => render()); await P.waitForTimeout(300);
    const doors = {};
    const tryDoor = async (name, route, sel) => {
      await go(P, route);
      await P.evaluate(() => render()); await P.waitForTimeout(250);
      doors[name] = await P.evaluate(async (s) => {
        const btns = [...document.querySelectorAll(s)];
        if (!btns.length) return null;
        const decks = btns.map((b) => b.getAttribute('data-deck')), from = S.view;
        btns[0].click(); await new Promise((r) => setTimeout(r, 400));
        const back = v32ParentRoute();
        return { decks, from, view: S.view, deck: S._v32run && S._v32run.deckId, total: S._v32run && S._v32run.total, back: back && back.view, wide: document.documentElement.scrollWidth };
      }, sel);
    };
    await tryDoor('list', { view: 'fulllist' }, '#v80-list [data-v80="deal"]');
    if (shots) { await go(P, { view: 'fulllist' }); await P.evaluate(() => render()); await P.waitForTimeout(250); await shot(P, 'door-list', '#v80-list', 120); }
    await tryDoor('rehearse', { view: 'houserehearsal' }, '#v80-rehearse [data-v80="deal"]');
    if (shots) { await go(P, { view: 'houserehearsal' }); await P.evaluate(() => render()); await P.waitForTimeout(250); await shot(P, 'door-rehearse', '#v80-rehearse', 120); }
    await tryDoor('burgundy', { view: 'region', arg: 'burgundy' }, '#v80-region [data-v80="deal"]');
    if (shots) { await go(P, { view: 'region', arg: 'burgundy' }); await P.evaluate(() => render()); await P.waitForTimeout(250); await shot(P, 'door-region-burgundy', '#v80-region', 200); }
    await tryDoor('bordeaux', { view: 'region', arg: 'bordeaux' }, '#v80-region [data-v80="deal"]');
    await tryDoor('mosel', { view: 'region', arg: 'mosel' }, '#v80-region [data-v80="deal"]');
    const three = ['ld:burgundy', 'ld:bordeaux', 'ld:germany'];
    const dOk = (d, deck, from) => d && d.view === 'housedeck' && d.deck === deck && d.total === 10 && d.back === from && d.wide <= 390;
    check('the doors: Rehearse and the full list open all three drills, the Burgundy, Bordeaux and German region pages their own, and Back returns to the door\'s page',
      doors.list && doors.list.decks.join() === three.join() && dOk(doors.list, 'ld:burgundy', 'fulllist') && doors.rehearse && doors.rehearse.decks.join() === three.join() && dOk(doors.rehearse, 'ld:burgundy', 'houserehearsal')
      && dOk(doors.burgundy, 'ld:burgundy', 'region') && dOk(doors.bordeaux, 'ld:bordeaux', 'region') && dOk(doors.mosel, 'ld:germany', 'region'), ok(doors));
    /* each drill: a right, a wrong and a right answer */
    const rounds = {};
    for (const [deck, route, sel] of [['burgundy', { view: 'fulllist' }, '#v80-list [data-deck="ld:burgundy"]'], ['bordeaux', { view: 'houserehearsal' }, '#v80-rehearse [data-deck="ld:bordeaux"]'], ['germany', { view: 'region', arg: 'mosel' }, '#v80-region [data-deck="ld:germany"]']]) {
      await go(P, route); await P.evaluate(() => render()); await P.waitForTimeout(250);
      await P.evaluate((s) => { const b = document.querySelector(s); if (b) b.click(); }, sel); await P.waitForTimeout(400);
      if (shots) await shot(P, 'drill-' + deck + '-front', '#v32-face', 80);
      rounds[deck] = await drill(P, { picks: [1, 0, 1], keep: true });
      if (shots) await shot(P, 'drill-' + deck + '-answer', '#v32-face', 80);
    }
    const choiceBad = [], gradeBad = [], lineBad = [];
    Object.keys(rounds).forEach((d) => {
      const r = rounds[d];
      if (r.deck !== d || !r.inDeck || r.cards.length !== 3) { choiceBad.push(d + ' round ' + ok({ deck: r.deck, n: r.cards.length })); return; }
      r.cards.forEach((x, k) => {
        if (!x.steps.every((s) => s.own && s.distinct && s.rights === 1 && s.opts.length >= 2 && !s.flip && s.shown === s.step)) choiceBad.push(d + ' ' + x.id + ' ' + ok(x.steps));
        if (!cardOk(x, x.want)) gradeBad.push(d + ' ' + k + ' ' + ok({ want: x.want, ok: x.ok, answers: x.answers, recs: x.recs }));
        const gives = [].concat(x.c.praedikat || [], x.c.dry || [], x.c.villages || [], d === 'germany' ? [] : ['cru classe', 'premier cru', 'grand cru', '1er']).filter((t) => has(x.front, t));
        if (!x.front || gives.length) choiceBad.push(d + ' ' + x.id + ' the name gives ' + gives.join(', ') + ': ' + x.front);
        if (!lineOk(x)) lineBad.push(d + ' ' + x.id + ' ' + x.line + ' ' + x.ref);
      });
    });
    check('the choices are the deck\'s own answers: distinct, the answer file\'s right one among them, no Flip, the name shown masked of its answer, on each drill', choiceBad.length === 0, ok(choiceBad.slice(0, 3)));
    check('a right and a wrong answer: each drill marks a right pick right and a wrong one wrong, and records each question once under its ld- key', gradeBad.length === 0, ok(gradeBad.slice(0, 3)));
    check('the answer shows the row\'s own list line and price, and the reference it rests on', lineBad.length === 0, ok(lineBad.slice(0, 3)));
    const wide = Object.keys(rounds).map((d) => rounds[d].wide).concat(Object.keys(doors).map((k) => doors[k] ? doors[k].wide : 999));
    check('no sideways scroll at 390 on the doors, the questions and the answers', wide.every((x) => x <= 390), ok(wide));
    /* the answer's doors, on every card, against the gate's own reading */
    const drawn = await P.evaluate(() => { const o = {}; ['burgundy', 'bordeaux', 'germany'].forEach((d) => LIST_DRILLS[d].forEach((c) => { const t = document.createElement('div'); t.innerHTML = v80DoorsHtml(c); o[c.id] = { v: (t.querySelector('[data-door="vertical"]') || { getAttribute: () => '' }).getAttribute('data-id'), w: (t.querySelector('[data-door="wine"]') || { getAttribute: () => '' }).getAttribute('data-id') }; })); return o; });
    const doorBad = []; let nv = 0, nw = 0;
    ['burgundy', 'bordeaux', 'germany'].forEach((d) => LD[d].forEach((c) => {
      const wv = inV[c.i] || '', ww = LIST.cards[c.i] && house.has(LIST.cards[c.i]) ? LIST.cards[c.i] : '', x = drawn[c.id] || {};
      if (wv) nv++; if (ww) nw++;
      if ((x.v || '') !== wv || (x.w || '') !== ww) doorBad.push(c.id + ' ' + ok({ x, wv, ww }));
    }));
    const doorGo = await P.evaluate(async () => {
      const b = document.querySelector('#v32-face [data-door="vertical"], #v32-face [data-door="wine"]');
      const sel = '[data-door="vertical"]', c = ['burgundy', 'bordeaux', 'germany'].map((d) => LIST_DRILLS[d]).reduce((a, x) => a.concat(x), []).find((x) => { const t = document.createElement('div'); t.innerHTML = v80DoorsHtml(x); return !!t.querySelector(sel); });
      const t = document.createElement('div'); t.innerHTML = v80DoorsHtml(c); document.body.appendChild(t);
      t.querySelector(sel).click(); await new Promise((r) => setTimeout(r, 400)); t.remove();
      const v = S.view;
      const w = ['burgundy', 'bordeaux', 'germany'].map((d) => LIST_DRILLS[d]).reduce((a, x) => a.concat(x), []).find((x) => { const u = document.createElement('div'); u.innerHTML = v80DoorsHtml(x); return !!u.querySelector('[data-door="wine"]'); });
      const u = document.createElement('div'); u.innerHTML = v80DoorsHtml(w); document.body.appendChild(u);
      u.querySelector('[data-door="wine"]').click(); await new Promise((r) => setTimeout(r, 400)); u.remove();
      const pw = v28House().wines.find((x) => v79Past(x)), rows = v79Rows(), r = rows[String(w.i)], had = r.card;
      r.card = pw ? pw.id : had;
      const y = document.createElement('div'); y.innerHTML = v80DoorsHtml(w);
      r.card = had;
      return { vertical: v, wine: S.view, had: !!b, past: pw ? !!y.querySelector('[data-door="wine"]') : null };
    }).catch((e) => ({ err: e.message }));
    check('the answer\'s doors: its served card and its vertical where the list has one, none where it has not, each opening its page, never a past wine\'s card',
      doorBad.length === 0 && nv >= 20 && nw >= 5 && doorGo.vertical && /^verticals?$/.test(doorGo.vertical) && doorGo.wine === 'cellar' && doorGo.past === false, ok({ doorBad: doorBad.slice(0, 3), nv, nw, doorGo }));
    /* a past row never dealt: a card planted with a past row's line */
    const pastRow = LIST.past.map((p) => p.entries).reduce((a, x) => a.concat(x), []).find((e) => /Burgundy/.test(e[1]) && !(ENT[e[0]] && ENT[e[0]][3] === e[3] && String(ENT[e[0]][4]) === String(e[4])));
    const pastDeal = await P.evaluate((e) => {
      const fake = { id: 'ld-00000000ff', i: e[0], name: e[3], vintage: String(e[4]), price: e[5], size: e[6], bin: String(e[2]), level: 'regional', villages: [], region: 'Bourgogne', ref: 'burgundy-grand-cru' };
      LIST_DRILLS.burgundy.push(fake);
      const keep = window.v80Shared; window.v80Shared = () => ({});
      let dealt = v80Cards('burgundy').some((c) => c.id === fake.id) ? 1 : 0;
      for (let k = 0; k < 40; k++) if (v80Round('burgundy').some((c) => c.id === fake.id)) dealt++;
      window.v80Shared = keep;
      LIST_DRILLS.burgundy.pop();
      return { dealt, n: v80Cards('burgundy').length, all: LIST_DRILLS.burgundy.length, shared: Object.keys(v80Shared('burgundy')).length };
    }, pastRow);
    check('a past row is never dealt: a card bearing a past row\'s line is never in a deck nor a round, and every current card with a front of its own is', pastRow && pastDeal.dealt === 0 && pastDeal.n === pastDeal.all-pastDeal.shared, ok({ pastDeal, pastRow }));
    /* one front, one answer: no two dealt cards show the same masked name and vintage with different answers */
    const fronts = await P.evaluate(() => ['burgundy', 'bordeaux', 'germany'].map((d) => {
      const by = {}; let clash = 0;
      v80Cards(d).forEach((x) => { const k = v80Masked(x).toLowerCase() + '|' + x.c.vintage; const s = v80Sig(x.c); if (by[k] && by[k] !== s) clash++; by[k] = by[k] || s; });
      return { d, n: v80Cards(d).length, clash, faiveley: v80Cards(d).filter((x) => /^Domaine Faiveley$/.test(v80Masked(x)) && x.c.vintage === '2022').length };
    })).catch((e) => [{ err: e.message }]);
    check('one front, one answer: no dealt card shares its masked name and vintage with a card of another answer (Domaine Faiveley 2022 not dealt)', fronts.every((f) => f.n > 0 && f.clash === 0) && fronts[0].faiveley === 0, ok({ fronts }));
    const t1 = await tally(P);
    /* a device with study records: the bars, the levels and the sitting card unchanged after a drill */
    await P.evaluate(() => {
      v70TheoryIds().slice(0, 6).forEach((id) => { ST.q[id] = { c: 2, w: 0, s: 2 }; });
      v70Push('glasses', { d: '2026-12-20', ok: 1, all: 1, colour: 'red' }); v70Push('service', { d: '2026-12-20', h: [1, 1, 0, 1] }); v70Push('mocks', { d: '2026-12-20', n: 10, c: 7 });
      stSave();
    });
    const t2 = await tally(P);
    await go(P, { view: 'fulllist' }); await P.evaluate(() => render()); await P.waitForTimeout(250);
    await P.evaluate(() => { const b = document.querySelector('#v80-list [data-deck="ld:germany"]'); if (b) b.click(); }); await P.waitForTimeout(400);
    const seeded = await drill(P, { picks: [1, 0] });
    const t3 = await tally(P);
    const fresh = JSON.parse(t0), after = JSON.parse(t1);
    check('a drill grade counts toward no Court bar, no level and no sitting card: on a fresh device and one with study records the bars, the levels\' tallies and the sitting record are unchanged, no ld- key owned or in review',
      t0 === t1 && t2 === t3 && fresh.srs.length === 0 && after.owned.length === 0 && JSON.parse(t3).owned.length === 0 && seeded.cards.length === 2 && JSON.parse(t2).bars[0].m >= 6, ok({ fresh: t0.slice(0, 200), after: t1.slice(0, 200), seeded: t2 === t3, t3: t3.slice(0, 300) }));
    if (shots) { await go(P, { view: 'region', arg: 'bordeaux' }); await P.evaluate(() => render()); await P.waitForTimeout(250); await shot(P, 'door-region-bordeaux', '#v80-region', 200); }
    after0 = await level(P);
    await A.context.close();
    check('over the walk the stored level never moved', before0 && after0 && before0.stored === 'intro' && after0.lv === before0.lv && after0.stored === before0.stored, ok({ before0, after0 }));
  } finally {
    await browser.close();
  }
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const L = 'js/codex80.js', DT = 'js/data-list-drills.js', BT = '.scripts/drills/build-list-drills.cjs', CR = '.scripts/drills/corrections.json';
const MUTATIONS = [
  ['the tags left out of index.html', 'index.html', '<script src="js/codex80.js?v=1"></script>\n', '', 'index.html loads js/data-list-drills.js', ['static']],
  ['the layer not listed in sw.js', 'sw.js', "  './js/codex80.js',\n", '', 'sw.js lists ./js/data-list-drills.js', ['static']],
  ['the data not listed in sw.js', 'sw.js', "  './js/data-list-drills.js',\n", '', 'sw.js lists ./js/data-list-drills.js', ['static']],
  ['cards sharing a front with another answer dealt', 'js/codex80.js', "    if (Object.keys(sigs).length > 1) g.forEach(function (c) { ids[c.id] = 1; });", "    if (false) g.forEach(function (c) { ids[c.id] = 1; });", 'one front, one answer', ['page']],
  ['the CACHE not moved', 'sw.js', "const CACHE = 'codex-v157';", "const CACHE = 'codex-v146';", 'sw.js CACHE moved', ['static']],
  ['a dash in the words', L, "  next: 'Next',", "  next: 'Next " + String.fromCharCode(0x2014) + " on',", 'codex80.js, its gate and its build', ['static']],
  ['a let in the layer', L, "var V80_ROUND = 10;", "let V80_ROUND = 10;", 'codex80.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof v32DeckDef === 'function') {\n  var _v80DeckDef", "if (true) {\n  var _v80DeckDef", 'codex80.js edits no earlier layer', ['static']],
  ['a ranking word in the words', L, "  doorsH: 'List drills',", "  doorsH: 'The finest list drills',", 'every word codex80 shows', ['static']],
  ['a score in the words', L, "  right: 'Right',", "  right: 'Right, ten points',", 'every word codex80 shows', ['static']],
  ['a wrapper added without the map', L, "if (typeof v32DeckDef === 'function') {\n  var _v80DeckDef", "if (typeof v29Close === 'function') {\n  var _v80Close = v29Close;\n  v29Close = function () { return _v80Close.apply(this, arguments); };\n}\nif (typeof v32DeckDef === 'function') {\n  var _v80DeckDef", 'the wrap map', ['static']],
  ['the edition left undocumented', 'CLAUDE.md', '## The list drills (codex80', '## List drills (codex80', 'the edition is documented', ['static']],
  ['an existing id moved', '.scripts/flagships/keys.v1.json', '"about": "Every id', '"about": "Every  id', 'no existing id moved', ['static']],
  ['an unknown spelling used without a map entry', CR, '  "GKA": "Auslese, Goldkapsel",\n', '', 'every rank and style spelling on a drilled row is in the hand map', ['data']],
  ['the answer file stale against its build', DT, '"price":90,"size":"750ml","bin":"34522"', '"price":95,"size":"750ml","bin":"34522"', 'the answer file is the build\'s own', ['data']],
  ['a past row dealt', DT, '  burgundy: [\n', '  burgundy: [\n    {"id":"ld-0000000000","i":707,"name":"Sylvaine & Alain Normand","vintage":"2022","price":60,"size":"750ml","bin":"22221","level":"regional","villages":[],"region":"Bourgogne","ref":"burgundy-grand-cru"},\n', 'no past row dealt (served)', ['data']],
  ['the build dealing past rows', BT, '\nfor (const e of list.entries) {', '\nfor (const e of list.entries.concat([].concat.apply([], list.past.map((p) => p.entries.map((x) => [x[0] + 100000].concat(x.slice(1))))))) {', 'no past row dealt (built)', ['data']],
  ['a premier cru called grand cru', DT, '"bin":"21652","level":"premier cru","villages":["Fixin"]', '"bin":"21652","level":"grand cru","villages":["Fixin"]', 'every level the name supports (served)', ['data']],
  ['a village called premier cru', DT, '"bin":"221312","level":"village"', '"bin":"221312","level":"premier cru"', 'every level the name supports (served)', ['data']],
  ['the build counting a premier cru page heading', BT, 'const PAGE_PRINTS_PREMIER = false;', 'const PAGE_PRINTS_PREMIER = true;', 'every level the name supports (built)', ['data']],
  ['a growth disagreeing with the roster', DT, '"chateau":"Talbot","growth":"fourth growth"', '"chateau":"Talbot","growth":"third growth"', 'every growth the roster\'s (served)', ['data']],
  ['the build trusting a printed rank', BT, "  if (bad) { report.mismatches.push(", "  if (bad && false) { report.mismatches.push(", 'every growth the roster\'s (built)', ['data']],
  ['a Pr\u00e4dikat out of order', DT, '"praedikat":"Kabinett","place":1', '"praedikat":"Kabinett","place":2', 'every Pr\u00e4dikat in its order (served)', ['data']],
  ['the order itself swapped', DT, '"order":["Kabinett","Sp\u00e4tlese"', '"order":["Sp\u00e4tlese","Kabinett"', 'every Pr\u00e4dikat in its order (served)', ['data']],
  ['the build placing a Pr\u00e4dikat out of order', BT, 'place: level ? ORDER.indexOf(level) + 1 : null', 'place: level ? ORDER.indexOf(level) + 2 : null', 'every Pr\u00e4dikat in its order (built)', ['data']],
  ['a drill card id re-minted', DT, '"id":"ld-5eced7c554"', '"id":"ld-5eced7c555"', 'every drill card id its row\'s own (served)', ['data']],
  ['the build minting ids from the price', BT, "update(JSON.stringify([section, bin, name, vintage]))", "update(JSON.stringify([section, bin, name, vintage, price]))", 'every drill card id its row\'s own (built)', ['data']],
  ['a door left off the full list', L, "  if (S.view === 'fulllist') { try { v80PageDoors(root, 'v80-list', '#v79-list-door'); } catch (e) { } }", '', 'the doors', ['page']],
  ['the German regions without their door', L, "mosel: 'germany',", "moselx: 'germany',", 'the doors', ['page']],
  ['Back leaving for the full list', L, "return V80_FROM ? { view: V80_FROM.view, arg: V80_FROM.arg } : { view: 'fulllist' };", "return { view: 'fulllist' };", 'the doors', ['page']],
  ['a choice from outside the deck', L, "  var pool = v80Pool(card.deck, step).filter(", "  var pool = ['Pauillac', 'Kabinett', 'Margaux'].concat(v80Pool(card.deck, step)).filter(", 'the choices are the deck\'s own answers', ['page']],
  ['the name shown whole', L, "v80Esc(v80Masked(card))", "v80Esc(c.name)", 'the choices are the deck\'s own answers', ['page']],
  ['the Flip button left on', L, "      html = html.replace(/<div class=\"v28-grade v32-ctrl\"><button type=\"button\" class=\"btn gold\" data-v32=\"flip\">[^<]*<\\/button><\\/div>/, '');\n", '', 'the choices are the deck\'s own answers', ['page']],
  ['a wrong pick marked right', L, "    var ok = st.choices[i].right.indexOf(st.picks[i]) >= 0;", "    var ok = true;", 'a right and a wrong answer', ['page']],
  ['the answer recorded twice', L, "    if (typeof v27RecordHouse === 'function') return v27RecordHouse(id, 'Our List', card.c.name, !!ok);", "    if (typeof v27RecordHouse === 'function') { v27RecordHouse(id, 'Our List', card.c.name, !!ok); return v27RecordHouse(id, 'Our List', card.c.name, !!ok); }", 'a right and a wrong answer', ['page']],
  ['the price left off the line', L, "price: v80Price(c.price) }))", "price: '' }))", 'the answer shows the row\'s own list line', ['page']],
  ['the reference left off', L, "    + v80RefsHtml(c) + v80DoorsHtml(c);", "    + v80DoorsHtml(c);", 'the answer shows the row\'s own list line', ['page']],
  ['a wide choice', L, "text-align:left;cursor:pointer;max-width:100%}", "text-align:left;cursor:pointer;min-width:520px}", 'no sideways scroll at 390', ['page']],
  ['the vertical door left off', L, "  if (v && typeof v79W === 'function') html +=", "  if (false) html +=", 'the answer\'s doors', ['page']],
  ['a past wine given a door', L, "  try { if (wine && typeof v79Past === 'function' && v79Past(wine)) wine = null; } catch (e) { wine = null; }\n", '', 'the answer\'s doors', ['page']],
  ['a past row dealt by the layer', L, "  var rows = v80Rows();\n  if (!rows) return true;", "  var rows = null;\n  if (!rows) return true;", 'a past row is never dealt', ['page']],
  ['a drill grade counted toward a Court bar', L, "  var id = card.id + '-' + step;\n", "  var id = card.id + '-' + step;\n  if (typeof v70Push === 'function') v70Push('glasses', { d: '2026-12-26', ok: ok ? 1 : 0, all: 1, colour: 'red' });\n", 'a drill grade counts toward no Court bar', ['page']],
  ['the house drill rule not widened', L, "  v27IsHouseKey = function (k) { return v80IsHouseId(k) || _v80IsHouseKey.apply(this, arguments); };", "  v27IsHouseKey = function (k) { return _v80IsHouseKey.apply(this, arguments); };", 'a drill grade counts toward no Court bar', ['page']],
  ['the stored level moved', L, "  var cards = v80Round(deck);", "  if (typeof applyLevel === 'function') applyLevel('certified', true);\n  var cards = v80Round(deck);", 'over the walk the stored level never moved', ['page']],
  ['a page error', L, "function v80Click(ev) {", "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v80Click(ev) {", 'no page error on the walk', ['page']]
];

D.mutate('check-codex80', run, MUTATIONS, root, 'CODEX80_MUTATION').catch((e) => { console.error(e); process.exit(1); });
