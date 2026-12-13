/* check-find: the gate of Find (codex66), one index with two doors.

   node .scripts/check-find.js [Codex root]
   OOT_SHARED names the shared folder that holds the engine, the house pack and the printed
   list (default C:/Users/zpull/WorldTable/static/shared); PLAYWRIGHT_MODULE, or the
   playwright the machine resolves, drives a headless chromium with service workers blocked
   at 390 by 844. The tree is served from disk through Playwright routes; no owner browser,
   mark or store is touched. CODEX_SHOTS, when set, names a folder for screenshots of the
   four tasks from Home and of Leflaive in the Library.

   One check per rule of Find, each named, and one mutation per check: a scratch copy of one
   file, held in memory and served in place of the shipped one (the facet file is written to
   a scratch root for its builder's --check), that breaks the rule. Every value a check
   compares is read here from the pack, never from the layer. The tasks: corkage, Krug,
   sangiovese and Bananas Foster each answered from Home; Leflaive from Home and the Library
   in one tap; a search hit never changes the level; a past dish returned as past. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const { spawnSync } = require('node:child_process');
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
const SHOTS = process.env.CODEX_SHOTS || '';
function loadPlaywright() {
  const tries = [process.env.PLAYWRIGHT_MODULE, 'playwright', 'C:/Users/zpull/WorldTable/node_modules/playwright'].filter(Boolean);
  for (const t of tries) { try { return require(t); } catch (e) { } }
  throw new Error('no playwright: set PLAYWRIGHT_MODULE');
}
const { chromium } = loadPlaywright();
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };

/* the pack, read here */
const HOUSE = JSON.parse(fs.readFileSync(path.join(shared, 'packs', 'brennans-new-orleans.v1.oothouse.json'), 'utf8')).house;
const past = (x) => /^\s*Past /.test((x && x.section) || '');
const val = (x) => typeof x === 'string' ? x.trim() : (x && x.by === 'person' && typeof x.value === 'string' ? x.value.trim() : '');
const fold = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const LIVE = HOUSE.wines.filter((w) => !past(w));
const NAME = {}; ['dishes', 'wines', 'cocktails'].forEach((k) => (HOUSE[k] || []).forEach((x) => { NAME[x.id] = x.name; }));
const grapes = (w) => (Array.isArray(w.grapes) ? w.grapes : (w.grapes && w.grapes.value) || []).map(fold);
const KRUG = LIVE.filter((w) => (' ' + fold(w.name) + ' ').indexOf(' krug ') >= 0).map((w) => w.id);
const KRUG_TERM = (HOUSE.lexicon || []).find((t) => fold(t.term) === 'krug');
const SANGIO = LIVE.filter((w) => grapes(w).indexOf('sangiovese') >= 0).map((w) => w.id);
const CORKAGE = (HOUSE.scenarios || []).find((s) => /corkage/i.test(val(s.principle)));
const FOSTER = HOUSE.dishes.find((d) => d.name === 'World Famous Bananas Foster');
const FOSTER_PICK = FOSTER && FOSTER.pairing && FOSTER.pairing.value ? NAME[FOSTER.pairing.value.wineId] : '';
const SERVED4 = ['Agnolotti del Plin', 'Lamb Shank en Croûte', 'Cherries Jubilee', 'The Snickers'];
const LEFLAIVE = LIVE.filter((w) => /Leflaive/.test(w.name)).map((w) => w.id);
const CDP = LIVE.filter((w) => /Châteauneuf-du-Pape/.test(w.name)).map((w) => w.id);
const SB = LIVE.filter((w) => /Sauvignon Blanc/.test(w.name)).map((w) => w.id);

function voiceProblems(s) {
  const out = [];
  if (s.indexOf(String.fromCharCode(0x2014)) >= 0) out.push('a long dash');
  if (s.indexOf(String.fromCharCode(0x2013)) >= 0) out.push('an en dash');
  if (/\x20-{1,2}\x20/.test(s)) out.push('a spaced hyphen');
  return out;
}

function facetCheck(over) {
  let dir = root;
  if (Object.prototype.hasOwnProperty.call(over, 'js/data-find-facets.js')) {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'find-facets-'));
    fs.mkdirSync(path.join(dir, 'js'));
    fs.writeFileSync(path.join(dir, 'js', 'data-find-facets.js'), over['js/data-find-facets.js']);
  }
  const r = spawnSync(process.execPath, [path.join(__dirname, 'build-find-facets.cjs'), '--check', dir], { env: Object.assign({}, process.env, { OOT_SHARED: shared }), encoding: 'utf8' });
  if (dir !== root) fs.rmSync(dir, { recursive: true, force: true });
  return { pass: r.status === 0, detail: ((r.stdout || '') + (r.stderr || '')).trim().split('\n').slice(-1)[0] };
}

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const want = (p) => !parts || parts.indexOf(p) >= 0;

  if (want('static')) {
    const f = facetCheck(over);
    check('the facet file is the printed list\'s own (build-find-facets --check)', f.pass, f.detail);
  }
  if (parts && parts.length === 1 && parts[0] === 'static') return results;

  const browser = await chromium.launch({ headless: true });
  const errors = [];
  try {
    async function device() {
      const context = await browser.newContext({ serviceWorkers: 'block', viewport: { width: 390, height: 844 }, timezoneId: 'America/New_York' });
      await context.route('**/*', async (route) => {
        const url = new URL(route.request().url());
        if (url.origin !== 'http://codex.test') return route.fulfill({ status: 404, body: '' });
        const isShared = url.pathname.startsWith('/shared/'), dir = isShared ? shared : root, prefix = isShared ? '/shared/' : '/codex/';
        if (!url.pathname.startsWith(prefix)) return route.fulfill({ status: 404, body: '' });
        const rel = decodeURIComponent(url.pathname.slice(prefix.length)) || 'index.html';
        const file = path.resolve(dir, rel);
        if (!file.startsWith(dir + path.sep)) return route.fulfill({ status: 404, body: '' });
        let body;
        if (!isShared && Object.prototype.hasOwnProperty.call(over, rel)) body = Buffer.from(over[rel]);
        else if (fs.existsSync(file) && fs.statSync(file).isFile()) body = fs.readFileSync(file);
        else return route.fulfill({ status: 404, body: '' });
        if (!isShared && rel === 'index.html' && !body.toString().includes('../shared/oot-house.js')) body = Buffer.from(body.toString().replace('<script src="js/data-questions.js', '<script src="../shared/oot-house.js"></script><script src="../shared/oot-house-ui.js"></script>\n<script src="js/data-questions.js'));
        return route.fulfill({ contentType: mime[path.extname(file)] || 'application/octet-stream', body });
      });
      const page = await context.newPage();
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto('http://codex.test/codex/?nosw#/');
      await page.waitForFunction(() => typeof V32 !== 'undefined' && V32.booted && typeof v32HasHouse === 'function' && v32HasHouse(), null, { timeout: 45000 });
      await page.evaluate(() => Promise.resolve(typeof V27_BOOT_PACK !== 'undefined' ? V27_BOOT_PACK : null).then(() => 1, () => 1));
      await page.waitForTimeout(150);
      return { context, page };
    }
    const go = async (page, hash) => { await page.evaluate((h) => v32Go(v32Parse(h), 'push'), hash); await page.waitForTimeout(200); };
    const shot = async (page, name) => { if (shots) { fs.mkdirSync(shots, { recursive: true }); await page.screenshot({ path: path.join(shots, name + '.png') }); } };
    const ok = (o) => JSON.stringify(o).slice(0, 400);
    /* types into a box as a person does, and reads every row Find drew */
    const ask = async (page, sel, q) => {
      await page.fill(sel, q); await page.waitForTimeout(150);
      return page.evaluate((s) => {
        const box = document.querySelector(s).closest('.codexfind') || document;
        return [...box.querySelectorAll('details.v66-fact, .v66-facet, .v44-hit')].filter((e) => !e.closest('details.v66-fact') || e.matches('details.v66-fact')).map((e) => ({
          type: e.getAttribute('data-type') || (e.classList.contains('v66-facet') ? 'facet' : ''), id: e.getAttribute('data-id') || e.getAttribute('data-v44-arg') || '',
          past: e.getAttribute('data-past') === '1', lv: e.getAttribute('data-lv') || '', title: (e.querySelector('summary > span, :scope > span') || e).textContent,
          line: (e.querySelector('.n') || {}).textContent || '', key: e.id
        }));
      }, sel);
    };
    const openRow = (page, key) => page.evaluate((k) => {
      const d = document.getElementById(k); if (!d) return null;
      const lv = activeLevel, view = S.view;
      (d.querySelector('summary') || d).click();
      return { open: !!d.open, body: ((d.querySelector('.v66-body') || {}).textContent || '').trim(), levelKept: activeLevel === lv, viewKept: S.view === view };
    }, key);

    if (want('home')) {
      const A = await device(); const P = A.page;
      await go(P, '#/');
      const first = await P.evaluate(() => { const h = [...document.querySelectorAll('#view h2')]; return { first: h[0] && h[0].id, n: h.length, box: document.querySelectorAll('#v66-in').length }; });
      check('Home: Find stands first, one box above Today', first.first === 'v66-find-h' && first.n > 1 && first.box === 1, ok(first));

      const ck = await ask(P, '#v66-in', 'corkage');
      const ckRow = CORKAGE && ck.find((r) => r.type === 'guest' && r.id === CORKAGE.id);
      const ckOpen = ckRow ? await openRow(P, ckRow.key) : null;
      await shot(P, 'home-corkage');
      check('corkage from Home: the guest who asks, answered with the house\'s rule, read in place',
        !!ckOpen && ckOpen.open && ckOpen.body.indexOf(val(CORKAGE.principle)) >= 0 && ckOpen.viewKept, ok({ ckRow, ckOpen }));

      const kr = await ask(P, '#v66-in', 'Krug');
      const krWines = kr.filter((r) => r.type === 'wine').map((r) => r.id);
      const krTerm = kr.find((r) => r.type === 'term' && KRUG_TERM && r.id === KRUG_TERM.id);
      const krOpen = krTerm ? await openRow(P, krTerm.key) : null;
      await shot(P, 'home-krug');
      check('Krug from Home: every Krug on the present list and the house word, said aloud (' + KRUG.length + ' bottles)',
        KRUG.length > 0 && KRUG.every((id) => krWines.indexOf(id) >= 0) && !!krOpen && krOpen.body.indexOf('Say it: ' + val(KRUG_TERM.say)) >= 0, ok({ krWines, KRUG, krOpen }));

      const sg = await ask(P, '#v66-in', 'sangiovese');
      const sgWines = sg.filter((r) => r.type === 'wine').map((r) => r.id);
      const sgGrape = sg.some((r) => r.title === 'Sangiovese');
      await shot(P, 'home-sangiovese');
      check('sangiovese from Home: the list\'s wines of the grape and the grape itself (' + SANGIO.length + ' bottles)',
        SANGIO.length > 0 && SANGIO.every((id) => sgWines.indexOf(id) >= 0) && sgGrape, ok({ sgWines, SANGIO, sgGrape }));

      const bf = await ask(P, '#v66-in', 'Bananas Foster');
      const bfRow = bf.find((r) => r.type === 'dish' && FOSTER && r.id === FOSTER.id);
      const bfOpen = bfRow ? await openRow(P, bfRow.key) : null;
      const bfDoor = bfRow ? await P.evaluate((k) => !!document.querySelector('#' + k + ' [data-v66="open"][data-view="housedish"]'), bfRow.key) : false;
      await shot(P, 'home-bananas-foster');
      check('Bananas Foster from Home: the dish we serve, its first pick and a door to its page',
        !!bfRow && /^A dish we serve/.test(bfRow.line) && !bfRow.past && !!FOSTER_PICK && bfOpen.body.indexOf('First pick: ' + FOSTER_PICK + '.') >= 0 && bfDoor, ok({ bfRow, bfOpen, FOSTER_PICK }));

      const dishes = await P.evaluate((list) => list.map((d) => {
        const rows = v44Results(d.name).filter((g) => g.key === 'v66house').map((g) => g.rows)[0] || [];
        const r = rows.find((x) => x.v66 && x.v66.type === 'dish' && x.v66.id === d.id);
        return { id: d.id, name: d.name, found: !!r, past: !!(r && r.v66.past), line: r ? r.line : '' };
      }), HOUSE.dishes.map((d) => ({ id: d.id, name: d.name })));
      const wrong = dishes.filter((d) => { const p = past(HOUSE.dishes.find((x) => x.id === d.id)); return !d.found || d.past !== p || (p ? !/^A past dish: .*No longer served$/.test(d.line) : !/^A dish we serve/.test(d.line)); });
      const four = SERVED4.every((n) => dishes.some((d) => d.name === n && d.found && !d.past));
      const pf = await ask(P, '#v66-in', 'Sweet Potato Agnolotti');
      const pRow = pf.find((r) => r.type === 'dish' && r.past);
      const pOpen = pRow ? await openRow(P, pRow.key) : null;
      check('a dish is said served or past as the pack has it: the four served, every past dish past, never to be offered (' + dishes.length + ' dishes)',
        wrong.length === 0 && four && !!pOpen && pOpen.body.indexOf('never offer it.') >= 0, ok({ wrong: wrong.slice(0, 3), four, pOpen }));

      const lh = await ask(P, '#v66-in', 'Leflaive');
      const lhOpen = lh.length ? await openRow(P, lh[0].key) : null;
      await shot(P, 'home-leflaive');
      await go(P, '#/v/library');
      const ll = await ask(P, '#cf-in', 'Leflaive');
      const llOpen = ll.length ? await openRow(P, ll[0].key) : null;
      await shot(P, 'library-leflaive');
      const titles = (rows) => rows.map((r) => r.type + ':' + r.title).join('|');
      check('Leflaive from Home and the Library in one tap: the same rows, the first read in place, every Leflaive on the list found',
        lh.length > 0 && titles(lh) === titles(ll) && lhOpen.open && lhOpen.body.length > 0 && llOpen.open && llOpen.body.length > 0 && lhOpen.viewKept && llOpen.viewKept
        && LEFLAIVE.length > 0 && LEFLAIVE.every((id) => lh.some((r) => r.type === 'wine' && r.id === id)), ok({ home: titles(lh).slice(0, 200), lib: titles(ll).slice(0, 200), lhOpen, llOpen }));

      const bg = await ask(P, '#cf-in', 'burgundy');
      const lv0 = await P.evaluate(() => activeLevel);
      const others = bg.filter((r) => r.lv && r.lv !== lv0);
      const opened = [];
      for (const r of others) opened.push(await openRow(P, r.key));
      const doors = await P.evaluate(() => { const lv = activeLevel; const ds = [...document.querySelectorAll('#view [data-v44="open"][data-v44-kind="chapter"], #view [data-v44="open"][data-v44-kind="primer"]')].filter((b) => b.getAttribute('data-v44-extra') !== lv); ds.forEach((b) => { if (document.contains(b)) b.click(); }); return { n: ds.length, kept: activeLevel === lv, warn: /changes your level/.test(document.getElementById('view').textContent) }; });
      check('a search hit never changes the level: a chapter of another level reads in place under its hit (' + others.length + ' chapters)',
        others.length > 0 && opened.every((o) => o && o.open && o.levelKept && o.body.length > 40) && doors.kept && !doors.warn && (await P.evaluate((l) => activeLevel === l, lv0)), ok({ n: others.length, opened: opened.map((o) => o && [o.open, o.levelKept, o.body.length]), doors }));
      await A.context.close();
    }

    if (want('words')) {
      const A = await device(); const P = A.page;
      const r = await P.evaluate(() => {
        const ids = (q) => { const g = v44Results(q).find((x) => x.key === 'v66house'); return g ? g.rows.filter((x) => x.v66.type === 'wine').map((x) => x.v66.id) : []; };
        const list = (q) => { const g = v44Results(q).find((x) => x.key === 'v66list'); return g ? g.rows.map((x) => x.title) : []; };
        return { cdp: ids('CdP'), chat: ids('Châteauneuf'), sb: ids('SB'), sauv: ids('Sauv Blanc'), sbList: list('SB'), mid: ids('laive'), lef: ids('Leflaive') };
      });
      const has = (got, want) => want.length > 0 && want.every((id) => got.indexOf(id) >= 0);
      check('trade short forms: CdP, Châteauneuf, SB and Sauv Blanc find the list\'s wines of that name, and the list\'s sections',
        has(r.cdp, CDP) && has(r.chat, CDP) && has(r.sb, SB) && has(r.sauv, SB) && r.sbList.some((t) => /Sauvignon Blanc/.test(t)), ok({ cdp: r.cdp.length, CDP: CDP.length, sb: r.sb.length, SB: SB.length, sbList: r.sbList }));
      check('word starts: a word is found at its start, never in its middle (laive finds no Leflaive)',
        r.lef.length > 0 && r.mid.filter((id) => r.lef.indexOf(id) >= 0).length === 0, ok({ mid: r.mid.length, lef: r.lef.length }));

      await go(P, '#/');
      const fc = await ask(P, '#v66-in', 'Chablis grand cru');
      const fRow = fc.find((x) => x.type === 'facet');
      const want = fRow ? await P.evaluate((k) => { const i = Number(document.getElementById(k).getAttribute('data-i')); return FIND_FACETS.paths[i]; }, fRow.key) : null;
      if (fRow) { await P.evaluate((k) => document.getElementById(k).click(), fRow.key); await P.waitForTimeout(600); }
      const st = await P.evaluate(() => { const s = typeof v29State === 'function' ? v29State() : {}; return { sec: s.sec, q: s.q, lists: (typeof V29_LIST !== 'undefined' && V29_LIST && V29_LIST.sections) || [] }; });
      await shot(P, 'home-facet');
      const LIST = JSON.parse(fs.readFileSync(path.join(shared, 'packs', 'brennans-new-orleans.winelist.v1.json'), 'utf8'));
      check('a section path of the list opens the whole list at its section, its words typed in',
        !!want && st.sec === LIST.sections[want[1]] && st.q === want[3] && want[3].length > 0, ok({ fRow, want, st: { sec: st.sec, q: st.q } }));

      await go(P, '#/');
      const dc = await ask(P, '#v66-in', 'dress code');
      const dRow = dc.find((x) => x.type === 'info' && x.id === 'dress');
      const dOpen = dRow ? await openRow(P, dRow.key) : null;
      const hr = await ask(P, '#v66-in', 'hours');
      const hRow = hr.find((x) => x.type === 'info' && x.id === 'hours');
      const hOpen = hRow ? await openRow(P, hRow.key) : null;
      const m0 = HOUSE.meals[0];
      check('the house\'s own details: the dress code and the hours read in place',
        !!dOpen && dOpen.body === HOUSE.dressCode.trim() && !!hOpen && hOpen.body.indexOf([m0.name, m0.days, m0.hours].join(', ')) >= 0, ok({ dOpen, hOpen }));
      await A.context.close();
    }
  } finally {
    await browser.close();
  }
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const L = 'js/codex66.js', F = 'js/data-find-facets.js';
const MUTATIONS = [
  ['a facet row edited by hand', F, '["Sparkling by the glass",0,4,', '["Sparkling by the glass",0,5,', 'the facet file is the printed list\'s own', ['static']],
  ['Find drawn below Home', L, "    try { return v66HomeFindHtml() + html; } catch (e) { return html; }", "    try { return html + v66HomeFindHtml(); } catch (e) { return html; }", 'Home: Find stands first', ['home']],
  ['the guest\'s rule left unsaid', L, " + (v66Val(x.principle) ? v66P(v66W('why', { why: v66Val(x.principle) })) : '');", ";", 'corkage from Home', ['home']],
  ['the lexicon left out of the index', L, "    rows.push(v66Row('term', x.id, x.term,", "    if (0) rows.push(v66Row('term', x.id, x.term,", 'Krug from Home', ['home']],
  ['the wines left out of the index', L, "    rows.push(v66Row('wine', x.id, x.name,", "    if (0) rows.push(v66Row('wine', x.id, x.name,", 'sangiovese from Home', ['home']],
  ['the first pick left out', L, "    if (p && nm[p.wineId]) html += v66P(v66W('firstPick', { wine: nm[p.wineId] }));", "", 'Bananas Foster from Home', ['home']],
  ['a past dish returned as served', L, "  try { if (typeof v60IsPast === 'function') return !!v60IsPast(x); } catch (e) { }\n  return !!x && /^\\s*Past /.test(String(x.section || ''));", "  return false;", 'a dish is said served or past', ['home']],
  ['Home\'s door on another index', L, "  try { if (typeof v32SearchResults === 'function') return v32SearchResults(q); } catch (e) { }", "  try { if (typeof v32SearchResults === 'function') return v32SearchResults(q + ' blanc'); } catch (e) { }", 'Leflaive from Home and the Library', ['home']],
  ['a level changed by a search hit', L, "function v66IsOther(row) { return !!row && (row.kind === 'chapter' || row.kind === 'primer') && !!row.extra && row.extra !== v66Level(); }", "function v66IsOther(row) { return false; }", 'a search hit never changes the level', ['home']],
  ['the short forms not read', L, "  V66_SHORT.forEach(function (p) { f = f.split(' ' + p[0] + ' ').join(' ' + p[1] + ' '); });", "", 'trade short forms', ['words']],
  ['a word found in its middle', L, "  for (var i = 0; i < tokens.length; i++) if (hay.indexOf(' ' + tokens[i]) < 0) return false;", "  for (var i = 0; i < tokens.length; i++) if (hay.indexOf(tokens[i]) < 0) return false;", 'word starts', ['words']],
  ['a path that types nothing', L, "    st.q = String(p[3] || '');", "    st.q = '';", 'a section path of the list', ['words']],
  ['the dress code left unsaid', L, "    if (t.id === 'dress') return v66P(v66Str(h.dressCode));", "    if (t.id === 'dress') return '';", 'the house\'s own details', ['words']],
  ['a page error', L, "  v66Query(String(value || ''));", "  v66Query(String(value || ''));\n  setTimeout(function () { throw new Error('planted'); }, 0);", 'no page error on the walk', ['home']]
];

(async () => {
  const shipped = await run({}, null, SHOTS);
  let failed = 0;
  shipped.forEach((r) => { console.log((r.pass ? '  ok    ' : '  FAIL  ') + r.name + (r.pass ? '' : '  :: ' + r.detail)); if (!r.pass) failed++; });
  console.log('');
  console.log('the mutations (Find)');
  let caught = 0;
  const only = process.env.FIND_MUTATION || '';
  const names = new Set(shipped.map((r) => r.name));
  const covered = new Set();
  for (const [what, rel, from, to, name, parts] of MUTATIONS) {
    if (only && !only.split('|').some((w) => what.indexOf(w) >= 0)) continue;
    const orig = fs.readFileSync(path.join(root, rel), 'utf8');
    if (orig.indexOf(from) < 0) { console.log('  FAIL  ' + what + ': its text is not in ' + rel); failed++; continue; }
    let res;
    try { res = await run({ [rel]: orig.split(from).join(to) }, parts, ''); }
    catch (e) { res = [{ name: 'the run', pass: false, detail: e.message }]; }
    const hit = res.filter((r) => !r.pass && r.name.indexOf(name) === 0);
    if (hit.length) { caught++; covered.add(name); console.log('  ok    ' + what + ': caught by "' + hit[0].name + '"'); }
    else { failed++; console.log('  FAIL  ' + what + ': not caught by a check named "' + name + '"' + (res.length === 1 && res[0].name === 'the run' ? ' (' + res[0].detail.split('\n')[0] + ')' : '') + ' ' + res.filter((r) => !r.pass).map((r) => r.name.slice(0, 40)).join('; ')); }
  }
  if (!only) {
    const bare = [...names].filter((n) => ![...covered].some((c) => n.indexOf(c) === 0));
    if (bare.length) { failed++; console.log('  FAIL  a check no mutation catches: ' + bare.join(' | ')); }
  }
  const own = fs.readFileSync(__filename, 'utf8');
  if (voiceProblems(own).length) { failed++; console.log('  FAIL  check-find carries ' + voiceProblems(own).join(', ')); }
  console.log('');
  console.log('check-find: ' + shipped.filter((r) => r.pass).length + ' of ' + shipped.length + ' checks, ' + caught + ' of ' + MUTATIONS.length + ' mutations caught by name' + (failed ? ', ' + failed + ' FAILED' : ''));
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
