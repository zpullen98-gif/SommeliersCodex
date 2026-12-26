/* check-codex79: the gate of codex79, The verticals.

   node .scripts/check-codex79.js [Codex root]
   OOT_SHARED names the shared folder (default C:/Users/zpull/WorldTable/static/shared), whose pack and list the checks
   read; WORLDTABLE_SRC names the WorldTable checkout whose word and people lists the vintage build's lint reads.
   PLAYWRIGHT_MODULE, or the playwright the machine resolves, drives a headless chromium with service workers blocked
   at 390 by 844, the tree served from disk (.scripts/lib/device.cjs). CODEX_SHOTS, when set, names a folder for the
   walk's screenshots.

   One check per rule of the layer, each named, and one mutation or more per check caught by name: the layer wired
   after codex78 and the worker moved; the voice of its words and nothing said of the bottle; the two data files their
   builds' own; the verticals by the gate's own grouping of the list (never a past row, never two producers or two
   cuvees in one, three vintages or more, the twelve by their rule); the page, its doors and the twelve's cards; the
   seasons on the list and the cards by the gate's own reading (the year exact, the place by the row's section and
   its producer's region); never a past wine; the "n vintages" door and its count; the stored level never moved; no
   page error. No dash of any spelling in this file. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), os = require('node:os'), cp = require('node:child_process');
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
const KV = (x, k) => (x && x[k] && typeof x[k] === 'object' && !Array.isArray(x[k]) && 'value' in x[k]) ? x[k].value : (x ? x[k] : null);
const fold = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[\u2018\u2019'`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const load = (text, name) => { const box = {}; new Function('box', text.replace(new RegExp('^var ' + name + ' ?=', 'm'), 'box.' + name + ' =') + '\n;return box;')(box); return box[name]; };
const BOTTLE = /\bthis (?:wine|bottle) (?:is|was|will|has|tastes|drinks|shows)\b|\b(?:it|this|the bottle) is ready\b|\bready (?:now|to drink)\b|\bdrinking (?:well|now)\b|\bat its peak\b|\bdrink now\b/i;
const SEASON_LINE = 'The season, as judged in 2026, not this bottle: ';

/* The gate's own grouping of the list: one section, one producer key and the name without its vintage and size, the
   words inside a cuvee's quotes kept; a row with no four figure vintage left out. */
const ENT = {}; LIST.entries.forEach((e) => { ENT[e[0]] = e; });
const money = (n) => '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const bareName = (name, v) => String(name).split(/(["\u201c{][^"\u201d}]*["\u201d}])/).map((p, i) => i % 2 ? p : p.replace(/\b\d+(?:[.,]\d+)?\s?(?:ml|cl|l)\b|\b(?:double magnum|magnum|jeroboam)\b/gi, '').split(v).join('')).join('');
const gateFold = (e) => fold(bareName(e[3], e[4]));
const quoted = (name) => (String(name).match(/["\u201c][^"\u201d]*["\u201d]/g) || []).map(fold).filter(Boolean);
const gateGroups = () => {
  const m = new Map();
  LIST.entries.forEach((e) => { if (!/^\d{4}$/.test(e[4]) || !e[7]) return; const k = e[1] + '|' + e[7] + '|' + gateFold(e); if (!m.has(k)) m.set(k, []); m.get(k).push(e); });
  return [...m.values()].filter((g) => new Set(g.map((e) => e[4])).size >= 3);
};

/* The gate's own reading of a season: the place by the row's section and its producer's region, the year exact. */
const NOT_COTE = /\b(?:bourgogne|chablis|chalonnaise?|maconnais|macon|mercurey|rully|givry|montagny|bouzeron|pouilly|fuisse|saint veran|beaujolais|fleurie|morgon|moulin a vent|brouilly|chenas|julienas|regnie|chiroubles|california|oregon)\b/;
const RIGHT = /\b(?:pomerol|emilion|castillon|fronsac|cotes|superieur|entre deux mers|blaye|bourg)\b/;
const placeKey = (place, region, name) => {
  let m = /^France ~ Burgundy ~ Red ~ (.+)$/.exec(place);
  if (m) return NOT_COTE.test(fold(m[1])) || !region || NOT_COTE.test(region) ? '' : 'burgundy-red';
  m = /^France ~ Bordeaux ~ Red ~ (.+)$/.exec(place);
  if (m) {
    if (RIGHT.test(region) || RIGHT.test(name)) return '';
    const sub = fold(m[1]);
    if (['graves', 'margaux', 'pauillac', 'saint estephe', 'saint julien'].includes(sub)) return 'bordeaux-left';
    return sub === 'other bordeaux' && /\b(?:haut medoc|medoc|listrac medoc|moulis en medoc)\b/.test(region) ? 'bordeaux-left' : '';
  }
  if (/^France ~ Loire ~ Red ~ (?:Bourgueil|Chinon|Saumur-Champigny)$/.test(place) && /\bloire\b/.test(region)) return 'loire-red';
  if (place === 'Italy ~ Red ~ Veneto' && /\b(?:veneto|valpolicella|verona)\b/.test(region)) return 'veneto';
  if (/^France ~ Alsace ~ White ~ /.test(place) && /\balsace\b/.test(region)) return 'alsace';
  if (/^United States ~ (?:Cabernet Sauvignon|Pinot Noir|Other ~ Red)\b/.test(place)) {
    const napaNot = /\b(?:sonoma|alexander|knights|russian river|paso|santa|central coast|mendocino|oregon|washington|carneros)\b/;
    if (/(?:^| )napa valley$/.test(region) && !napaNot.test(region) && !napaNot.test(name)) return 'napa';
    const sbNot = /\b(?:arroyo grande|edna|san luis obispo|napa|sonoma|monterey|santa lucia|paso|mendocino|oregon|washington|santa cruz)\b/;
    if (/\b(?:santa barbara county|sta rita hills|santa maria valley|ballard canyon|santa ynez valley|happy canyon)\b/.test(region) && !sbNot.test(region) && !sbNot.test(name)) return 'santa-barbara';
  }
  return '';
};
const seasonOf = (V, e) => {
  if (!/^\d{4}$/.test(String(e[4]))) return null;
  const p = LIST.producers[e[7]];
  if (!p) return null;
  const key = placeKey(String(e[1]), fold(p.region), fold(e[3]));
  const s = key ? (V.seasons || []).find((x) => x.key === key && String(x.year) === String(e[4])) : null;
  return s ? { id: s.id, year: String(s.year), line: SEASON_LINE + s.style } : null;
};

/* The verticals build, run on a scratch root holding the gate's copy of the script, and its text. */
function buildVerticals(read) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'v79-'));
  try {
    fs.mkdirSync(path.join(dir, 'js')); fs.mkdirSync(path.join(dir, '.scripts', 'verticals'), { recursive: true });
    const script = path.join(dir, '.scripts', 'verticals', 'build-verticals.cjs');
    fs.writeFileSync(script, read('.scripts/verticals/build-verticals.cjs'));
    const res = cp.spawnSync(process.execPath, [script, dir], { env: Object.assign({}, process.env, { OOT_SHARED: shared }), encoding: 'utf8' });
    const out = path.join(dir, 'js', 'data-verticals.js');
    return { text: fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '', err: res.status ? (res.stderr || res.stdout || '').split('\n')[0] : '' };
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const want = (p) => !parts || parts.indexOf(p) >= 0;
  const V = load(read('js/data-vintages.js'), 'VINTAGES');
  const VT = load(read('js/data-verticals.js'), 'VERTICALS');

  if (want('static')) {
    const index = read('index.html'), sw = read('sw.js'), src = read('js/codex79.js'), doc = read('CLAUDE.md') || '';
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    check('index.html loads js/data-verticals.js and js/codex79.js straight after codex78.js and before boot.js, once each with ?v=1',
      index.split('js/data-verticals.js?v=1"').length === 2 && index.split('js/codex79.js?v=1"').length === 2 && at('data-verticals.js') === at('codex78.js') + 1 && at('codex79.js') === at('data-verticals.js') + 1 && at('boot.js') > at('codex79.js'), ok(scripts.slice(-5)));
    const asset = (f) => sw.indexOf("'./js/" + f + "'");
    check('sw.js lists ./js/data-verticals.js and ./js/codex79.js after ./js/codex78.js and before ./js/boot.js, once each',
      sw.split("'./js/data-verticals.js'").length === 2 && sw.split("'./js/codex79.js'").length === 2 && asset('data-verticals.js') > asset('codex78.js') && asset('codex79.js') > asset('data-verticals.js') && asset('boot.js') > asset('codex79.js'));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    check('sw.js CACHE moved with the layer: codex-v146 or later', cache >= 146, 'codex-v' + cache);
    const mine = ['js/codex79.js', '.scripts/check-codex79.js', '.scripts/verticals/build-verticals.cjs', '.scripts/vintages/build-vintages.cjs'];
    const dashes = mine.map((f) => [f, D.voiceProblems(read(f) || '')]).filter((x) => x[1].length);
    check('codex79.js, its gate and the two builds: no dash of any spelling', dashes.length === 0, ok(dashes));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''").replace(/\/(?:[^/\\\n]|\\.)+\/[gimsuy]*/g, '//');
    check('codex79.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var _v79\w+ = (\w+);/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      if (!new RegExp("^\\s*if \\(typeof " + m[1] + " === 'function'\\) \\{\\s*$").test(lines[i-1] || '')) unguarded.push(m[1]);
    });
    check('codex79.js edits no earlier layer: every wrapper (' + wraps.length + ') typeof guarded, the guard just above', wraps.length >= 8 && unguarded.length === 0, ok({ wraps, unguarded }));
    const w = (function () { const m = /var V79_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wp = w.split('\n').map(D.voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex79 shows is V79_WORDS\'s, with no ranking word and no score',
      w.length > 0 && wp.length === 0 && !BV.RANK.test(w) && !BV.SCORE.test(w), wp.join('; ') + ' ' + ((w.match(BV.RANK) || w.match(BV.SCORE) || [])[0] || ''));
    const said = [w].concat((V.seasons || []).map((s) => s.weather + ' ' + s.style));
    const bot = said.filter((s) => BOTTLE.test(s || '')).map((s) => String(s).match(BOTTLE)[0]);
    check('nothing claims the bottle: no word or season says this wine is, or ready; the season line names the season, not this bottle',
      bot.length === 0 && /noteSeason: 'The season, as judged in 2026, not this bottle: \{style\}'/.test(w), ok(bot));
    const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
    check('the edition is documented: CLAUDE.md has the codex79 section and its gate', /## The verticals \(codex79/.test(doc) && /check-codex79/.test(doc));
  }

  let VB = VT;
  if (want('data')) {
    const vb = buildVerticals(read);
    check('data-verticals.js is the build\'s own: build-verticals, run on the list, writes the served bytes', vb.text && vb.text === read('js/data-verticals.js'), vb.err || 'stale');
    try { VB = load(vb.text, 'VERTICALS'); } catch (e) { VB = VT; }
    let out = null, err = '';
    try { out = await BV.build(over); } catch (e) { err = e.message; }
    check('data-vintages.js is the build\'s own, its lint clean on every season (two sources, no score, no ranking word, no dash, no living person, marked as judged in 2026)',
      out && out.text === read('js/data-vintages.js') && out.faults.length === 0 && out.linted && (out.table.seasons || []).length >= 39, err || (out ? ok(out.faults.slice(0, 3)) + (out.text === read('js/data-vintages.js') ? '' : ' stale') : ''));
    /* the verticals by the gate's own grouping, on the served file and on the build's own output */
    for (const [label, X] of [['served', VT], ['built', VB]]) {
      const groups = (X && X.groups) || [];
      const past = [], merged = [], thin = [];
      groups.forEach((g) => {
        g.rows.forEach((r) => {
          const e = ENT[r.i];
          if (!e || e[1] !== g.section || e[7] !== g.pk || String(e[4]) !== r.vintage || e[5] !== r.price || e[6] !== r.size || String(e[2]) !== r.bin) past.push(g.id + ' ' + r.i);
        });
        const es = g.rows.map((r) => ENT[r.i]).filter(Boolean);
        const folds = new Set(es.map(gateFold)), pks = new Set(es.map((e) => e[7])), secs = new Set(es.map((e) => e[1]));
        const q = new Set(es.map((e) => quoted(e[3]).join('|')));
        if (folds.size > 1 || pks.size > 1 || secs.size > 1 || q.size > 1) merged.push(g.id + ' ' + [...folds].slice(0, 2).join(' / '));
        if (new Set(g.rows.map((r) => r.vintage)).size < 3) thin.push(g.id);
      });
      const want3 = gateGroups();
      const mine = new Set(groups.map((g) => g.rows.map((r) => r.i).sort((a, b) => a-b).join(',')));
      const lost = want3.filter((g) => !mine.has(g.map((e) => e[0]).sort((a, b) => a-b).join(','))).map((g) => g[0][3]);
      check('no past row counted in a vertical (' + label + '): every row a current entry of its section and producer, at its vintage, price and size', groups.length > 150 && past.length === 0, ok(past.slice(0, 4)));
      check('no fold merges two producers or two cuvées (' + label + '): each vertical one section, one producer key, one name and one cuvée', merged.length === 0, ok(merged.slice(0, 4)));
      check('every vertical holds three vintages or more (' + label + '), and every three on the list is one', thin.length === 0 && lost.length === 0 && groups.length === want3.length, ok({ thin: thin.slice(0, 4), lost: lost.slice(0, 4), n: groups.length, want: want3.length }));
      const tw = (X && X.twelve) || [], byId = {}; groups.forEach((g) => { byId[g.id] = g; });
      const under = (g) => new Set(g.rows.filter((r) => r.size === '750ml' && typeof r.price === 'number' && r.price < 250).map((r) => r.vintage)).size;
      const twBad = tw.filter((t) => !byId[t.id] || under(byId[t.id]) !== t.under250 || t.under250 < 1 || new Set(byId[t.id].rows.map((r) => r.vintage)).size !== t.vintages).map((t) => t.id + ' ' + t.under250);
      const pk = new Set(tw.map((t) => byId[t.id] && byId[t.id].pk));
      check('the twelve keep their rule (' + label + '): twelve, one a producer, each counted by its vintages under $250 for 750 ml',
        tw.length === 12 && pk.size === 12 && twBad.length === 0, ok({ n: tw.length, producers: pk.size, twBad }));
    }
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
  const count = {}; VT.groups.forEach((g) => { count[g.id] = new Set(g.rows.map((r) => r.vintage)).size; });
  const inV = {}; VT.groups.forEach((g) => g.rows.forEach((r) => { inV[r.i] = g.id; }));
  const twelve = new Set(VT.twelve.map((t) => t.id));
  let before0 = null, after0 = null;
  try {
    const A = await D.device(browser, { root, shared, over, errors });
    const P = A.page;
    before0 = await level(P);
    /* the page */
    await go(P, { view: 'verticals' });
    const pg = await P.evaluate(() => {
      const page = document.getElementById('v79-page'), tw = document.getElementById('v79-twelve'), all = document.getElementById('v79-all');
      const vts = [...document.querySelectorAll('#v79-all .v79-vt')].map((d) => ({ id: d.getAttribute('data-vertical'), sec: d.closest('.v79-sec').getAttribute('data-section'), pk: d.closest('.v79-prod').getAttribute('data-pk'), mark: !!d.querySelector('.v79-mark'), yrs: [...d.querySelectorAll('.v79-yr')].map((li) => li.textContent.replace(/\s+/g, ' ').trim()) }));
      return {
        view: S.view, twFirst: !!(page && tw && all && (tw.compareDocumentPosition(all) & 4)), tw: tw ? [...tw.querySelectorAll('[data-v79="card"]')].map((b) => b.getAttribute('data-id')) : [],
        twH: tw ? tw.querySelector('h3').textContent : '', open: document.querySelectorAll('#v79-all details[open]').length, secs: document.querySelectorAll('#v79-all details.v79-sec').length, vts, wide: document.documentElement.scrollWidth
      };
    });
    const fmt = (r) => (r.vintage + ' ' + r.size + ' ' + money(r.price)).replace(/\s+/g, ' ');
    const pageBad = VT.groups.filter((g) => { const d = pg.vts.find((x) => x.id === g.id); return !d || d.sec !== g.section || d.pk !== g.pk || d.mark !== twelve.has(g.id) || d.yrs.join('|') !== g.rows.map(fmt).join('|'); }).map((g) => g.id);
    const older = VT.groups.filter((g) => g.rows.some((r, k) => k && g.rows[k-1].vintage > r.vintage)).map((g) => g.id);
    check('the Verticals page: the floor\'s twelve first and marked, then every vertical grouped by section and producer, each group folded, its vintages oldest first with price and size; no sideways scroll at 390',
      pg.view === 'verticals' && pg.twFirst && /twelve/i.test(pg.twH) && pg.tw.join() === VT.twelve.map((t) => t.id).join() && pg.open === 0 && pg.vts.length === VT.groups.length && pageBad.length === 0 && older.length === 0 && pg.wide <= 390,
      ok({ view: pg.view, twFirst: pg.twFirst, tw: pg.tw.length, open: pg.open, vts: pg.vts.length, wide: pg.wide, pageBad: pageBad.slice(0, 3), sample: pg.vts[0], older }));
    if (shots) {
      await shot(P, 'verticals-page', '#v79-page', 10);
      await P.evaluate(() => { const d = document.querySelector('#v79-all details.v79-sec'); if (d) { d.open = true; const p = d.querySelector('details.v79-prod'); if (p) p.open = true; } });
      await shot(P, 'verticals-groups', '#v79-all', 10);
    }
    /* the doors: the full list and Find */
    await go(P, { view: 'fulllist' });
    await P.waitForFunction(() => typeof V29_LIST !== 'undefined' && V29_LIST.status === 'ready', null, { timeout: 30000 }).catch(() => 0);
    await P.evaluate(() => render()); await P.waitForTimeout(300);
    const listDoor = await P.evaluate(async () => { const b = document.querySelector('#v79-list-door [data-v79="verticals"]'); if (!b) return null; b.click(); await new Promise((r) => setTimeout(r, 400)); return S.view; });
    const find = await P.evaluate(() => { const t = document.createElement('div'); t.innerHTML = v32SearchResults('vertical') || ''; const y = document.createElement('div'); y.innerHTML = v32SearchResults('grivot') || ''; return { word: !!t.querySelector('[data-v79="verticals"]'), producer: [...y.querySelectorAll('[data-v79="go"]')].map((b) => b.getAttribute('data-id')) }; });
    const grivot = VT.groups.filter((g) => /grivot/.test(fold(g.producer))).map((g) => g.id);
    check('the doors: the full list and Find (the word, and a producer with a vertical) open the Verticals page', listDoor === 'verticals' && find.word && find.producer.length === grivot.length && grivot.length > 0, ok({ listDoor, find, grivot }));
    /* the twelve's cards */
    await go(P, { view: 'fulllist' });
    const cards = [];
    for (const t of VT.twelve) {
      await go(P, { view: 'vertical', arg: t.id });
      cards.push(await P.evaluate(() => {
        const c = document.getElementById('v79-card');
        return c ? { id: c.getAttribute('data-vertical'), hash: location.hash, wait: !!c.querySelector('.v79-wait'), wide: document.documentElement.scrollWidth, rows: [...c.querySelectorAll('.v79-cardyr')].map((li) => { const n = li.querySelector('.v78-note'); return { n: Number(li.getAttribute('data-n')), top: li.querySelector('.v79-yrtop').textContent.replace(/\s+/g, ' ').trim(), note: n ? n.getAttribute('data-vintage-cell') : '', line: n ? ((n.querySelector('.v78-line') || {}).textContent || '').replace(/^The year\s*/, '') : '', wine: (li.querySelector('[data-v79="wine"]') || { getAttribute: () => '' }).getAttribute('data-id') }; }) } : null;
      }));
    }
    const houseIds = new Set(PACK.wines.filter((w) => !isPast(w)).map((w) => w.id));
    const cardBad = [];
    VT.twelve.forEach((t, k) => {
      const c = cards[k], g = VT.groups.find((x) => x.id === t.id);
      if (!c || c.id !== t.id || c.wait || c.wide > 390 || c.hash !== '#/v/vertical/' + t.id || c.rows.length !== g.rows.length) { cardBad.push(t.id + ' card'); return; }
      g.rows.forEach((r, j) => {
        const d = c.rows[j], s = seasonOf(V, ENT[r.i]);
        if (d.n !== r.i || d.top.indexOf(r.vintage + ' ' + r.size) !== 0 || d.top.indexOf(money(r.price)) < 0) cardBad.push(t.id + ' row ' + r.i);
        if (s && (d.note !== s.id || d.line !== s.line)) cardBad.push(t.id + ' season ' + r.i + ' ' + d.note);
        if ((r.card && houseIds.has(r.card) ? r.card : '') !== d.wine) cardBad.push(t.id + ' wine ' + r.i);
      });
    });
    const seasonsOnCards = cards.reduce((n, c) => n + (c ? c.rows.filter((r) => /^[a-z-]+-\d{4}$/.test(r.note) && !/^burgundy-(?:red|white)-20(?:1|2)/.test(r.note)).length : 0), 0);
    const wineDoors = cards.reduce((n, c) => n + (c ? c.rows.filter((r) => r.wine).length : 0), 0);
    check('the vertical cards: each of the twelve, each vintage with its price and size, the season line where a cell matches, a door to its served wine card where one exists; no sideways scroll at 390',
      cardBad.length === 0 && seasonsOnCards >= 30 && wineDoors >= 3, ok({ cardBad: cardBad.slice(0, 5), seasonsOnCards, wineDoors }));
    const pickCard = async (re, name) => {
      const t = VT.twelve.find((x) => re.test(x.region + ' ' + x.name));
      if (!t || !shots) return;
      await go(P, { view: 'vertical', arg: t.id });
      await P.evaluate(() => { const d = document.querySelector('#v79-card details.v78-weather'); if (d) d.open = true; });
      await shot(P, name, '#v79-card', 10);
    };
    await pickCard(/Grivot/, 'card-burgundy');
    await pickCard(/Sociando/, 'card-bordeaux');
    await pickCard(/Shafer/, 'card-napa');
    /* the seasons on every list row, against the gate's own reading */
    await go(P, { view: 'fulllist' });
    const drawn = await P.evaluate(() => {
      const out = {};
      V29_LIST.rows.forEach((r) => {
        if (r.group != null) return;
        const box = document.createElement('div'); box.innerHTML = v29DetailHtml(r);
        const n = [...box.querySelectorAll('.v78-note')].filter((x) => x.getAttribute('data-vintage-kind') === 'season');
        const doors = [...box.querySelectorAll('.v79-door')];
        const hook = v76VintageNote(r);
        if (!n.length && !doors.length && !/^The season, as judged in 2026, not this bottle: /.test(hook)) return;
        out[r.n] = { count: n.length, id: n[0] ? n[0].getAttribute('data-vintage-cell') : '', line: n[0] ? ((n[0].querySelector('.v78-line') || {}).textContent || '').replace(/^The year\s*/, '') : '', hook, weather: !!(n[0] && n[0].querySelector('details.v78-weather:not([open])')), text: n[0] ? n[0].textContent : '', doors: doors.map((d) => ({ id: d.getAttribute('data-vertical'), text: d.textContent })) };
      });
      return out;
    });
    const wrongYear = [], wrongPlace = [], missing = [], wordBad = [];
    Object.keys(drawn).forEach((n) => {
      const d = drawn[n], e = ENT[n], s = e ? seasonOf(V, e) : null;
      if (!d.count) return;
      const y = (/(\d{4})$/.exec(d.id) || [])[1];
      if (!e || y !== String(e[4])) { wrongYear.push(n + ' ' + (e && e[4]) + ' ' + d.id); return; }
      if (!s || s.id !== d.id) wrongPlace.push(n + ' ' + e[1] + ' ' + d.id);
      if (BOTTLE.test(d.text.replace('not this bottle', '')) || BV.RANK.test(d.text) || BV.SCORE.test(d.text) || d.line.indexOf(SEASON_LINE) !== 0) wordBad.push(n + ' ' + d.text.slice(0, 80));
    });
    const keys = {};
    LIST.entries.forEach((e) => {
      const s = seasonOf(V, e);
      if (!s) return;
      keys[s.id.replace(/-\d{4}$/, '')] = (keys[s.id.replace(/-\d{4}$/, '')] || 0) + 1;
      const d = drawn[e[0]];
      if (!d || d.count !== 1 || d.id !== s.id || d.line !== s.line || d.hook !== s.line || !d.weather) missing.push(e[0] + ' ' + s.id + ' got ' + (d ? d.id + ' ' + d.line.slice(0, 40) : 'none'));
    });
    check('no note for a wrong year: every season a list row draws speaks of the row\'s own year', wrongYear.length === 0, ok(wrongYear.slice(0, 4)));
    check('no note for a wrong place: every season a list row draws is the one the gate reads from its section and its producer\'s region', wrongPlace.length === 0, ok(wrongPlace.slice(0, 4)));
    const rim = LIST.entries.find((e) => /Piedrasassi "Rim Rock" Arroyo Grande/.test(String(e[3])));
    check('a wine named for another area draws no season of its producer\'s region (Piedrasassi Rim Rock, Arroyo Grande Valley)', rim && !(drawn[rim[0]] && drawn[rim[0]].count), rim ? JSON.stringify(drawn[rim[0]] || null).slice(0, 200) : 'row not found');
    check('every list row whose place and year match a season draws its one line, the hook saying the same, the weather folded beneath; worded as the season, not this bottle',
      missing.length === 0 && wordBad.length === 0 && Object.keys(keys).length === 7, ok({ keys, missing: missing.slice(0, 4), wordBad: wordBad.slice(0, 3) }));
    /* the n vintages door on every row */
    const doorBad = [];
    LIST.entries.forEach((e) => {
      const id = inV[e[0]], d = drawn[e[0]], doors = d ? d.doors : [];
      if (!id) { if (doors.length) doorBad.push(e[0] + ' a door on a row in no vertical'); return; }
      if (doors.length !== 1 || doors[0].id !== id || doors[0].text !== count[id] + ' vintages on the list') doorBad.push(e[0] + ' ' + id + ' ' + ok(doors));
    });
    const doorGo = await P.evaluate(async (id) => {
      const r = V29_LIST.rows.find((x) => x.group == null && x.n === id);
      const box = document.createElement('div'); box.innerHTML = v29DetailHtml(r); document.body.appendChild(box);
      const b = box.querySelector('[data-v79="go"]');
      if (!b) { box.remove(); return null; }
      b.click(); await new Promise((res) => setTimeout(res, 400)); box.remove();
      return { view: S.view, hash: location.hash };
    }, VT.groups.find((g) => g.id === VT.twelve[2].id).rows[0].i);
    check('the "n vintages on the list" door: on every list row in a vertical, its count the vertical\'s vintages, none on a row in no vertical; it opens the vertical',
      doorBad.length === 0 && doorGo && doorGo.view === 'vertical' && doorGo.hash === '#/v/vertical/' + VT.twelve[2].id, ok({ doorBad: doorBad.slice(0, 4), doorGo }));
    /* the cards: a served card read by its own row, and its door */
    const curRow = {}; LIST.entries.forEach((e) => { if (LIST.cards[e[0]] && !curRow[LIST.cards[e[0]]]) curRow[LIST.cards[e[0]]] = e; });
    const wantW = {}; PACK.wines.filter((w) => !isPast(w)).forEach((w) => { const e = curRow[w.id]; const s = e && String(KV(w, 'vintage')) === String(e[4]) ? seasonOf(V, e) : null; if (s) wantW[w.id] = s; });
    const cardCells = await P.evaluate(() => { const o = {}; v28House().wines.forEach((w) => { const c = v78WineCell(w); if (c && c.kind === 'season') o[w.id] = { id: c.id, line: v78Line(c) }; }); return o; });
    const wBad = Object.keys(wantW).concat(Object.keys(cardCells)).filter((id) => !wantW[id] || !cardCells[id] || wantW[id].id !== cardCells[id].id || wantW[id].line !== cardCells[id].line);
    const wid = Object.keys(wantW).find((id) => inV[curRow[id][0]]) || Object.keys(wantW)[0];
    await go(P, { view: 'cellar', arg: wid });
    await P.waitForFunction(() => !!document.querySelector('#v28-card .v79-door'), null, { timeout: 8000 }).catch(() => 0);
    const cd = await P.evaluate(() => { const n = document.querySelector('#v28-card .v78-note'), d = document.querySelector('#v28-card .v79-door'); return { note: n ? n.getAttribute('data-vintage-cell') : '', door: d ? { id: d.getAttribute('data-vertical'), text: d.textContent } : null }; });
    await shot(P, 'card-served-season', '#v28-card .v78-note', 200);
    const wv = wid ? inV[curRow[wid][0]] : '';
    check('the served cards: each card whose own row matches a season reads its line, drawn on the open card with its "n vintages" door',
      Object.keys(wantW).length >= 3 && wBad.length === 0 && wid && cd.note === wantW[wid].id && (!wv || (cd.door && cd.door.id === wv && cd.door.text === count[wv] + ' vintages on the list')), ok({ n: Object.keys(wantW).length, wBad: wBad.slice(0, 4), cd, wid }));
    /* a past wine, and a past row */
    const past = await P.evaluate((wantIds) => {
      const h = v28House(), all = h.wines.filter((w) => v60IsPast(w)).filter((w) => { const c = v78WineCell(w); return c && c.kind === 'season'; }).map((w) => w.id);
      const copies = wantIds.map((id) => Object.assign({}, h.wines.find((w) => w.id === id), { section: 'Past wines ~ 2026-10-03' })).filter((w) => !!v79WineSeason(w) || !!v78WineCell(w)).map((w) => w.id);
      const r = Object.assign({}, V29_LIST.rows.find((x) => x.group == null && !!v79RowSeason(x)), { group: '2026-10-03' });
      const row = v29DetailHtml(r).indexOf('data-vintage-kind="season"') >= 0 || /^The season/.test(v76VintageNote(r)) || v29DetailHtml(r).indexOf('v79-door') >= 0;
      const rows = V29_LIST.rows.filter((x) => x.group != null).filter((x) => { const t = v29DetailHtml(x); return t.indexOf('data-vintage-kind="season"') >= 0 || t.indexOf('v79-door') >= 0; }).map((x) => x.n);
      return { all, copies, row, rows };
    }, Object.keys(wantW));
    const pastW = PACK.wines.find((w) => isPast(w) && /napa/i.test(String(KV(w, 'region'))));
    let pastCard = null;
    if (pastW) {
      await go(P, { view: 'cellar', arg: pastW.id });
      await P.waitForTimeout(500);
      pastCard = await P.evaluate(() => ({ card: !!document.getElementById('v28-card'), note: !!document.querySelector('#v28-card .v78-note'), door: !!document.querySelector('#v28-card .v79-door') }));
      await shot(P, 'card-past', '#v28-card', 80);
    }
    check('a past wine never shows a note: no past card (nor a past copy of a matched card), no past list row, and no "n vintages" door on either',
      past.all.length === 0 && past.copies.length === 0 && !past.row && past.rows.length === 0 && (!pastCard || (!pastCard.note && !pastCard.door)), ok({ past, pastCard }));
    if (shots) {
      const show = async (name, fn) => {
        await go(P, { view: 'fulllist' });
        await P.evaluate((src) => { const r = V29_LIST.rows.find(new Function('r', 'return ' + src)); const st = v29State(); st.q = r.name; st.open = r.n; render(); }, fn);
        await P.waitForTimeout(500);
        await P.evaluate(() => { const d = document.querySelector('.v29-detail:not([hidden]) details.v78-weather'); if (d) d.open = true; });
        await shot(P, name, '.v29-detail:not([hidden])', 160);
      };
      await show('row-door', "r.group == null && !!v79RowVertical(r) && /Bourgueil/.test(r.place)");
      await show('row-season', "r.group == null && !!v79RowSeason(r) && v79RowSeason(r).key === 'bordeaux-left' && !r.card");
      await show('row-nomatch', "r.group == null && !v78RowCell(r) && /Pomerol/.test(r.place) && /^\\d{4}$/.test(r.vintage)");
      await P.evaluate(() => { const st = v29State(); st.q = ''; st.open = null; });
    }
    after0 = await level(P);
    await A.context.close();
    check('over the walk the stored level never moved', before0 && after0 && before0.stored === 'intro' && after0.lv === before0.lv && after0.stored === before0.stored, ok({ before0, after0 }));
  } finally {
    await browser.close();
  }
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const L = 'js/codex79.js', DT = 'js/data-verticals.js', DV = 'js/data-vintages.js', BT = '.scripts/verticals/build-verticals.cjs', BR = '.scripts/vintages/research/bordeaux.json';
const MUTATIONS = [
  ['the tags left out of index.html', 'index.html', '<script src="js/codex79.js?v=1"></script>\n', '', 'index.html loads js/data-verticals.js', ['static']],
  ['the layer not listed in sw.js', 'sw.js', "  './js/codex79.js',\n", '', 'sw.js lists ./js/data-verticals.js', ['static']],
  ['the data not listed in sw.js', 'sw.js', "  './js/data-verticals.js',\n", '', 'sw.js lists ./js/data-verticals.js', ['static']],
  ['the CACHE not moved', 'sw.js', "const CACHE = 'codex-v148';", "const CACHE = 'codex-v145';", 'sw.js CACHE moved', ['static']],
  ['a dash in the words', L, "  bin: 'Bin {bin}',", "  bin: 'Bin " + String.fromCharCode(0x2014) + " {bin}',", 'codex79.js, its gate and the two builds', ['static']],
  ['a let in the layer', L, "var V79_VIEW = 'verticals', V79_CARD = 'vertical';", "let V79_VIEW = 'verticals', V79_CARD = 'vertical';", 'codex79.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof v78RowCell === 'function') {\n  var _v79RowCell", "if (true) {\n  var _v79RowCell", 'codex79.js edits no earlier layer', ['static']],
  ['a ranking word in the words', L, "  pageH: 'The verticals',", "  pageH: 'The great verticals',", 'every word codex79 shows', ['static']],
  ['a score in the words', L, "  vtCount: '{n} vintages',", "  vtCount: '{n} vintages, 95 points',", 'every word codex79 shows', ['static']],
  ['a note worded as the bottle\'s', L, "  noteSeason: 'The season, as judged in 2026, not this bottle: {style}',", "  noteSeason: 'This wine is {style}',", 'nothing claims the bottle', ['static']],
  ['a wrapper added without the map', L, "if (typeof v32SearchResults === 'function') {\n  var _v79SearchResults", "if (typeof v29Close === 'function') {\n  var _v79Close = v29Close;\n  v29Close = function () { return _v79Close.apply(this, arguments); };\n}\nif (typeof v32SearchResults === 'function') {\n  var _v79SearchResults", 'the wrap map', ['static']],
  ['the edition left undocumented', 'CLAUDE.md', '## The verticals (codex79', '## Verticals (codex79', 'the edition is documented', ['static']],
  ['data-verticals.js stale against its build', DT, '"verticals":218', '"verticals":217', 'data-verticals.js is the build\'s own', ['data']],
  ['data-vintages.js stale against its build', DV, '"style":"Fresh and tannic."', '"style":"Fresh."', 'data-vintages.js is the build\'s own', ['data']],
  ['a season with a ranking word', BR, '"style": "Fresh and tannic."', '"style": "Fresh and tannic, a classic year."', 'data-vintages.js is the build\'s own', ['data']],
  ['a past row counted in a vertical', DT, '"rows":[{"vintage":"2011","price":270,"size":"375ml","bin":"17641","i":104}', '"rows":[{"vintage":"2010","price":70,"size":"750ml","bin":"18231","i":14},{"vintage":"2011","price":270,"size":"375ml","bin":"17641","i":104}', 'no past row counted in a vertical (served)', ['data']],
  ['two producers merged in the served file', DT, '{"vintage":"2014","price":305,"size":"375ml","bin":"17532","i":105}', '{"vintage":"2009","price":100,"size":"375ml","bin":"14871","i":90}', 'no fold merges two producers or two cuvées (served)', ['data']],
  ['a served vertical under three vintages', DT, ',{"vintage":"2013","price":4500,"size":"1.5L","bin":"31501","i":153}', '', 'every vertical holds three vintages or more (served)', ['data']],
  ['a served twelve miscounted', DT, '"under250":5', '"under250":6', 'the twelve keep their rule (served)', ['data']],
  ['the build counting past rows', BT, '  for (const e of list.entries) {', '  for (const e of list.entries.concat([].concat.apply([], list.past.map((p) => p.entries.map((x) => [x[0] + 100000].concat(x.slice(1))))))) {', 'no past row counted in a vertical (built)', ['data']],
  ['two cuvées merged by the fold', BT, "  return String(name).split(", "  name = String(name).replace(/[\"\\u201c][^\"\\u201d]*[\"\\u201d]/g, '');\n  return String(name).split(", 'no fold merges two producers or two cuvées (built)', ['data']],
  ['two producers merged by the fold', BT, "    const key = JSON.stringify([section, pk, f]);", "    const key = JSON.stringify([section, f.split(' ').slice(-2).join(' ')]);", 'no fold merges two producers or two cuvées (built)', ['data']],
  ['a vertical under three vintages', BT, '.size >= 3).map((g) => {', '.size >= 2).map((g) => {', 'every vertical holds three vintages or more (built)', ['data']],
  ['the twelve counting a price over $250', BT, "typeof r.price === 'number' && r.price < 250", "typeof r.price === 'number' && r.price <= 400", 'the twelve keep their rule (built)', ['data']],
  ['the twelve taking two from one producer', BT, "used.add(x.v.pk); };", "used.add(x.v.id); };", 'the twelve keep their rule (built)', ['data']],
  ['a group drawn open', L, "html += '<details class=\"v79-prod\" data-pk=\"' + v79Esc(p.pk) + '\"' + (po ? ' open' : '')", "html += '<details class=\"v79-prod\" data-pk=\"' + v79Esc(p.pk) + '\" open'", 'the Verticals page', ['page']],
  ['the vintages newest first', L, "  return '<ul class=\"v79-yrs\">' + v79List(g.rows).map(", "  return '<ul class=\"v79-yrs\">' + v79List(g.rows).slice().reverse().map(", 'the Verticals page', ['page']],
  ['the twelve unmarked', L, "          + (tw ? ' <span class=\"v79-mark\">' + v79Esc(v79W('twelveMark')) + '</span>' : '') + '</p>'", "          + '</p>'", 'the Verticals page', ['page']],
  ['the list door left off', L, "  if (S.view === 'fulllist') { try { v79ListDoor(root); } catch (e) { } }", '', 'the doors', ['page']],
  ['Find blind to a producer', L, "      if (hits.length < 8 && p && (p.indexOf(f) >= 0 || (p.length >= 5 && f.indexOf(p) >= 0))) hits.push(id);", '', 'the doors', ['page']],
  ['the wine card door left off', L, "      + (card ? '<p><button type=\"button\" class=\"v79-btn\" data-v79=\"wine\"", "      + (false ? '<p><button type=\"button\" class=\"v79-btn\" data-v79=\"wine\"", 'the vertical cards', ['page']],
  ['the card without its seasons', L, "    if (row && typeof v78RowCell === 'function' && typeof v78NoteHtml === 'function') {", "    if (false) {", 'the vertical cards', ['page']],
  ['a note drawn for a wrong year', L, "  var sx = v79Seasons(), s = sx && key && year && v79Own(sx, key + '|' + year) ? sx[key + '|' + year] : null;", "  var y1 = String(Number(year) + 1), sx = v79Seasons(), s = sx && key && year && v79Own(sx, key + '|' + y1) ? sx[key + '|' + y1] : null;", 'no note for a wrong year', ['page']],
  ['a note drawn for a wrong place', L, "  if (/^France ~ Loire ~ Red ~ (?:Bourgueil|Chinon|Saumur-Champigny)$/.test(place)", "  if (/^France ~ Loire ~ /.test(place)", 'no note for a wrong place', ['page']],
  ['an Arroyo Grande wine given its producer\'s Santa Barbara season', L, "var V79_SB_NOT = /\\b(?:arroyo grande|edna|san luis obispo|napa|", "var V79_SB_NOT = /\\b(?:napa|", 'a wine named for another area draws no season', ['page']],
  ['a white Burgundy given the red season', L, "  var m = /^France ~ Burgundy ~ Red ~ (.+)$/.exec(place);", "  var m = /^France ~ Burgundy ~ (?:Red|White) ~ (.+)$/.exec(place);", 'no note for a wrong place', ['page']],
  ['the seasons left off the list', L, "    try { return v79RowSeason(r); } catch (e) { return null; }", "    return null;", 'every list row whose place and year match a season', ['page']],
  ['the weather open', L, "(c.weather ? '<details class=\"v78-weather\"><summary>'", "(c.weather ? '<details open class=\"v78-weather\"><summary>'", 'every list row whose place and year match a season', ['page']],
  ['a "n vintages" line with a wrong count', L, "    ix.byId[g.id] = { g: g, n: Object.keys(years).length };", "    ix.byId[g.id] = { g: g, n: v79List(g.rows).length };", 'the "n vintages on the list" door', ['page']],
  ['the row door left off', L, "      if (v && typeof html === 'string' && html.indexOf('v79-door') < 0) html = v79DoorHtml(v, 'row') + html;", '', 'the "n vintages on the list" door', ['page']],
  ['the served card without its door', L, "  if (S.view === 'cellar') { try { v79CardDoor(root); } catch (e) { } }", '', 'the served cards', ['page']],
  ['a past wine given a note', L, "  if (!w || v79Past(w)) return null;\n  var r = v79CardRow(w.id)", "  if (!w) return null;\n  var r = v79CardRow(w.id)", 'a past wine never shows a note', ['page']],
  ['a past row given a note', L, "  if (!L || !r || r.group != null || r.past || v79Past(r)) return null;\n  var year", "  if (!L || !r) return null;\n  var year", 'a past wine never shows a note', ['page']],
  ['the stored level moved', L, "function v79Click(ev) {\n  var t = ev && ev.target;", "function v79Click(ev) {\n  if (typeof applyLevel === 'function') applyLevel('certified', true);\n  var t = ev && ev.target;", 'over the walk the stored level never moved', ['page']],
  ['a page error', L, "function v79Click(ev) {", "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v79Click(ev) {", 'no page error on the walk', ['page']]
];

D.mutate('check-codex79', run, MUTATIONS, root, 'CODEX79_MUTATION').catch((e) => { console.error(e); process.exit(1); });
