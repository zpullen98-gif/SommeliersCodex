/* check-house-schedule: the gate of codex65's house schedule, ST.hsrs.

   node .scripts/check-house-schedule.js [Codex root]
   OOT_SHARED names the shared folder that holds the engine and the house pack
   (default C:/Users/zpull/WorldTable/static/shared); PLAYWRIGHT_MODULE, or the
   playwright the machine resolves, drives a headless chromium with service workers
   blocked at 390 by 844. The tree is served from disk through Playwright routes; no
   owner browser, mark or store is touched.

   One check per rule of the schedule, each named, and one mutation per check: a
   scratch copy of js/codex65.js, held in memory and served in place of the shipped
   one, that breaks the rule. The wines a check seeds are read here from the pack;
   the gate passes when every check passes on the shipped tree and every mutation
   fails the check it names. */
'use strict';
const fs = require('node:fs'), path = require('node:path');
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
function loadPlaywright() {
  const tries = [process.env.PLAYWRIGHT_MODULE, 'playwright', 'C:/Users/zpull/WorldTable/node_modules/playwright'].filter(Boolean);
  for (const t of tries) { try { return require(t); } catch (e) { } }
  throw new Error('no playwright: set PLAYWRIGHT_MODULE');
}
const { chromium } = loadPlaywright();
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };

const HOUSE = JSON.parse(fs.readFileSync(path.join(shared, 'packs', 'brennans-new-orleans.v1.oothouse.json'), 'utf8')).house;
const past = (x) => /^\s*Past /.test((x && x.section) || '');
const LIVE = HOUSE.wines.filter((w) => !past(w));
const PAST = HOUSE.wines.filter(past);
const RUNGS = [1, 3, 7, 14];
/* The seeded device: 70 wines of the present list with streaks 0 to 5, and every past wine with a record. */
const SEEDED = LIVE.slice(0, 70).map((w, i) => ({ id: w.id, s: i % 6 }));
function seedQ() {
  const q = {};
  SEEDED.forEach((x) => { q['h-' + x.id + '-card'] = { c: x.s + 1, w: x.s ? 0 : 1, s: x.s }; });
  PAST.forEach((w) => { q['h-' + w.id + '-card'] = { c: 0, w: 2, s: 0 }; });
  return q;
}
const L = 'js/codex65.js';

async function run(over, parts) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const want = (p) => !parts || parts.indexOf(p) >= 0;
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  try {
    async function device(stats) {
      const context = await browser.newContext({ serviceWorkers: 'block', viewport: { width: 390, height: 844 }, timezoneId: 'America/New_York' });
      if (stats) await context.addInitScript((s) => { try { if (!sessionStorage.getItem('seeded')) { localStorage.setItem('codexStats', s); sessionStorage.setItem('seeded', '1'); } } catch (e) { } }, JSON.stringify(stats));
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
    let base = '';
    const plus = (n) => { const m = /^(\d+)-(\d+)-(\d+)$/.exec(base); const d = new Date(Date.UTC(+m[1], +m[2]-1, +m[3] + n)); return d.toISOString().slice(0, 10); };
    const ok = (o) => JSON.stringify(o).slice(0, 400);

    if (want('seed')) {
      const A = await device({ q: seedQ(), days: {} });
      base = await A.page.evaluate(() => v65Today());
      const got = await A.page.evaluate(() => { const n = Object.keys(ST.q).length; v32Go(v32Parse('#/v/houserehearsal'), 'push'); return { n, kept: Object.keys(ST.hsrs || {}).length, hsrs: JSON.parse(JSON.stringify(v65Plan())), due: v65Due() }; });
      const by = {}; Object.keys(got.hsrs).forEach((id) => { by[got.hsrs[id].due] = (by[got.hsrs[id].due] || 0) + 1; });
      const days = Object.keys(by).sort();
      const cap = Math.ceil(SEEDED.length / 14);
      const allIn = SEEDED.every((x) => got.hsrs[x.id]);
      const span = days.length && days[0] === plus(0) && days[days.length-1] <= plus(13);
      check('a seeded device: every wine with records is scheduled, its backlog spread over a fortnight (' + SEEDED.length + ' wines, at most ' + cap + ' a day, today to the thirteenth day)',
        got.n > 0 && allIn && span && Math.max(...Object.values(by)) <= cap && days.length === 14, ok({ n: got.n, days: by }));
      check('a screen reads the seed and writes nothing: Rehearse and the due list leave ST.hsrs as it stood', got.kept === 0, ok({ kept: got.kept }));
      const rungs = SEEDED.every((x) => got.hsrs[x.id] && got.hsrs[x.id].r === Math.min(3, x.s));
      const order = SEEDED.slice().sort((a, b) => a.s-b.s || (a.id < b.id ? -1 : 1));
      const weakFirst = order.every((x, i) => i === 0 || got.hsrs[x.id].due >= got.hsrs[order[i-1].id].due);
      check('the seed reads the streak: the rung is the longest streak, at most the fourth, and the weakest are due first', rungs && weakFirst, ok(SEEDED.slice(0, 6).map((x) => [x.s, got.hsrs[x.id]])));
      const pastIn = PAST.filter((w) => got.hsrs[w.id] || got.due.indexOf(w.id) >= 0).map((w) => w.id);
      const run = await A.page.evaluate(() => { v65StartCards(); const r = S._v32run; return r ? r.cards.map((c) => c.id || (c.c && c.c.id) || '') : []; });
      const pastRun = run.filter((id) => PAST.some((w) => w.id === id));
      check('a past wine is never dealt: the seed, the due list and Our wine cards leave every wine of a past list out (' + PAST.length + ' past wines with records)', pastIn.length === 0 && pastRun.length === 0 && run.length > 0, ok({ pastIn, pastRun, run: run.slice(0, 3) }));
      await A.context.close();
    }
    if (want('step')) {
      const B = await device();
      base = await B.page.evaluate(() => v65Today());
      const court0 = await B.page.evaluate(() => v53SubjectList().reduce((t, s) => t + v53Readiness(s.id).met, 0));
      const w = LIVE[3].id, x = LIVE[4].id;
      const s = await B.page.evaluate(([w, x]) => {
        const out = { before: v65State(w).kind, word: v65StateWord(w) };
        const steps = [];
        for (let i = 0; i < 5; i++) { v27RecordHouse('h-' + w + '-card', 'Our List', 'x', true); steps.push(JSON.parse(JSON.stringify(ST.hsrs[w]))); }
        v27RecordHouse('h-' + w + '-say-s10', 'Say the pour', 'x', false); out.miss = JSON.parse(JSON.stringify(ST.hsrs[w]));
        statRecord({ id: 'h-' + x + '-grape', cat: 'Our List', q: 'x' }, true); out.quiz = JSON.parse(JSON.stringify(ST.hsrs[x] || null));
        out.steps = steps;
        return out;
      }, [w, x]);
      check('a wine with no record is New on the list', s.before === 'new' && s.word === 'New on the list', ok(s));
      const want4 = [1, 2, 3, 3, 3];
      check('four rungs: a pass climbs one, due after 3, 7 and 14 days, the top rung holds; a miss goes back to the first, due tomorrow',
        s.steps.every((r, i) => r.r === want4[i] && r.due === plus(RUNGS[want4[i]])) && s.miss.r === 0 && s.miss.due === plus(1), ok(s));
      check('the wrapper on the house recorder writes it: a house question the quiz engine records steps its wine', !!s.quiz && s.quiz.r === 1 && s.quiz.due === plus(3), ok(s.quiz));
      const court = await B.page.evaluate((c0) => {
        const sum = () => v53SubjectList().reduce((t, s) => t + v53Readiness(s.id).met, 0);
        const a = c0; const id = v65Wines(v65House())[7].id;
        v27RecordHouse('h-' + id + '-say-s20', 'Say the pour', 'x', true); v65Quick(id, 'said');
        return { a, b: sum(), hsrs: !!ST.hsrs[id] };
      }, court0);
      check('house practice never counts toward the Court\'s Service bar: the passes, a miss, a quiz answer and a quick mark leave every subject\'s readiness as it was', court.hsrs && court.a === court.b, ok(court));
      const back = await B.page.evaluate(() => {
        const file = JSON.parse(exportPayload());
        const id = v65Wines(v65House())[20].id;
        const inc = JSON.parse(JSON.stringify(file));
        inc.stats.hsrs = Object.assign({}, inc.stats.hsrs, { [id]: { r: 2, due: '2099-01-01', day: '2026-01-01' } });
        inc.exportedAt = new Date(Date.now() + 1000).toISOString();
        try { mergeStats(inc); } catch (e) { }
        return { carried: !!(file.stats && file.stats.hsrs && Object.keys(file.stats.hsrs).length), joined: !!(ST.hsrs[id] && ST.hsrs[id].due === '2099-01-01') };
      });
      check('the backup carries ST.hsrs with the record and an import joins it', back.carried && back.joined, ok(back));
      await B.context.close();
    }
  } finally {
    await browser.close();
  }
  check('no page error', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const MUTATIONS = [
  ['a backlog on one day', L, "    var off = Math.floor(i * V65_SPREAD / fresh.length);", "    var off = 0;", 'a seeded device', ['seed']],
  ['the seed blind to the streak', L, "    o[id] = { r: Math.min(V65_RUNGS.length-1, rec[id].s), due: v65Plus(off), day: t, seed: 1 };", "    o[id] = { r: 0, due: v65Plus(off), day: t, seed: 1 };", 'the seed reads the streak', ['seed']],
  ['a screen writing the seed', L, "  v65SeedInto(o);\n  return o;\n}", "  v65Seed();\n  v65SeedInto(o);\n  return o;\n}", 'a screen reads the seed and writes nothing', ['seed']],
  ['a past wine dealt', L, "function v65LiveIds() { var o = {}; v65Wines(v65House()).forEach(function (w) { o[w.id] = 1; }); return o; }", "function v65LiveIds() { var o = {}; (v65House().wines || []).forEach(function (w) { o[w.id] = 1; }); return o; }", 'a past wine is never dealt', ['seed']],
  ['a new wine called due', L, "  if (!v65IsObj(r)) return v65Records()[id] ? { kind: 'due', due: v65Today() } : { kind: 'new' };", "  if (!v65IsObj(r)) return { kind: 'due', due: v65Today() };", 'a wine with no record is New on the list', ['step']],
  ['a rung skipped', L, "  rung = ok ? Math.min(V65_RUNGS.length-1, rung + 1) : 0;", "  rung = ok ? Math.min(V65_RUNGS.length-1, rung + 2) : 0;", 'four rungs', ['step']],
  ['the quiz engine\'s records left out', L, "    try { if (!V65_IN && q && typeof q.id === 'string' && q.id.indexOf('h-') === 0) v65Record(q.id, ok); } catch (e) { }", "", 'the wrapper on the house recorder writes it', ['step']],
  ['house practice in the Court\'s count', L, "  v65Step(id, !!ok);\n  v65Save();", "  try { var q0 = v53CmsRaw(v53SubjectList()[0])[0]; ST.q[q0.id] = { c: 1, w: 0, s: 1 }; } catch (e) { }\n  v65Step(id, !!ok);\n  v65Save();", 'house practice never counts', ['step']],
  ['the import blind to the schedule', L, "        ['hsrs', 'hmarks', 'hnote'].forEach(function (k) {\n          if (!v65IsObj(inc.stats[k])) return;", "        [].forEach(function (k) {\n          if (!v65IsObj(inc.stats[k])) return;", 'the backup carries ST.hsrs', ['step']],
  ['a page error', L, "  try { if (S.view === 'houseguest') v65GuestChips(root); } catch (e) { }", "  try { if (S.view === 'houserehearsal') setTimeout(function () { throw new Error('planted'); }, 0); } catch (e) { }", 'no page error', ['seed']]
];

(async () => {
  const shipped = await run({}, null);
  let failed = 0;
  shipped.forEach((r) => { console.log((r.pass ? '  ok    ' : '  FAIL  ') + r.name + (r.pass ? '' : '  :: ' + r.detail)); if (!r.pass) failed++; });
  console.log('');
  console.log('the mutations (house schedule)');
  let caught = 0;
  const names = new Set(shipped.map((r) => r.name)), covered = new Set();
  for (const [what, rel, from, to, name, parts] of MUTATIONS) {
    const orig = fs.readFileSync(path.join(root, rel), 'utf8');
    if (orig.indexOf(from) < 0) { console.log('  FAIL  ' + what + ': its text is not in ' + rel); failed++; continue; }
    let res;
    try { res = await run({ [rel]: orig.split(from).join(to) }, parts); }
    catch (e) { res = [{ name: 'the run', pass: false, detail: e.message }]; }
    const hit = res.filter((r) => !r.pass && r.name.indexOf(name) === 0);
    if (hit.length) { caught++; covered.add(name); console.log('  ok    ' + what + ': caught by "' + hit[0].name + '"'); }
    else { failed++; console.log('  FAIL  ' + what + ': not caught by a check named "' + name + '" ' + res.filter((r) => !r.pass).map((r) => r.name.slice(0, 40)).join('; ')); }
  }
  const bare = [...names].filter((n) => ![...covered].some((c) => n.indexOf(c) === 0));
  if (bare.length) { failed++; console.log('  FAIL  a check no mutation catches: ' + bare.join(' | ')); }
  console.log('');
  console.log('check-house-schedule: ' + shipped.filter((r) => r.pass).length + ' of ' + shipped.length + ' checks, ' + caught + ' of ' + MUTATIONS.length + ' mutations caught by name' + (failed ? ', ' + failed + ' FAILED' : ''));
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
