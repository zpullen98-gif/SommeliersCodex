/* check-codex86: the gate of codex86, the sources' dates and Rules that moved.

   node .scripts/check-codex86.js [Codex root]
   OOT_SHARED names the shared folder (default C:/Users/zpull/WorldTable/static/shared). PLAYWRIGHT_MODULE, or the
   playwright the machine resolves, drives a headless chromium with service workers blocked at 390 by 844, the tree
   served from disk (.scripts/lib/device.cjs). CODEX_SHOTS, when set, names a folder for the walk's screenshots. The
   published layers and the reading files as they stood are read from master at e21d126 (git); the read dates are
   held to the fragments' own history, so the whole history is needed.

   One check per rule of the edition, each named, and one mutation or more per check caught by name: the layer wired
   after codex85 and the worker moved; its voice; the published layers untouched; asOf kept on every source; every
   read date the method's own and never later than its commit; no published date invented; every recheck a year
   after read; every rule change on its record or two sources; both built files their builds' own; on the page, the
   sources' two dates in codex39, codex45 and codex46, Recheck by and Due a recheck by the device's date and never
   worded as wrong, Rules that moved newest first, its doors, its drill, no front with two answers dealt, no drill
   counted toward a bar; no sideways scroll; the stored level never moved and no page error. No dash of any spelling
   in this file. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), os = require('node:os'), cp = require('node:child_process'), vm = require('node:vm');
const D = require(path.join(__dirname, 'lib', 'device.cjs'));
const WRAPMAP = require(path.join(__dirname, 'wrap-map.cjs'));
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
const SD = require(path.join(root, '.scripts', 'regions', 'source-dates.cjs'));
const LAW = require(path.join(root, '.scripts', 'regions', 'law-sections.cjs'));
const ok = (o) => JSON.stringify(o).slice(0, 700);
const RANK = /\b(best|finest|greatest|great|legendary|iconic|classic|outstanding|exceptional|superb|benchmark|cult|elegant|elegance|renowned|world class|unrivalled|unmatched)\b/i;
const SIGNS = /[\u00b0%$\u00a3\u20ac]/;
const WRONG = /\b(wrong|incorrect|error|erroneous|false|invalid|out of date|outdated|obsolete|stale)\b/i;
let chromium = null;

const BASE = 'e21d126';
const PUBLISHED = ['js/core.js', 'js/codex25.js', 'js/codex27.js', 'js/codex32.js', 'js/codex39.js', 'js/codex45.js', 'js/codex46.js', 'js/codex63.js', 'js/codex78.js', 'js/codex81.js', 'js/codex85.js'];
const RM = '.scripts/rules-moved', RG = '.scripts/regions';
const FULL = /^\d{4}-\d\d-\d\d$/;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const say = (s) => { const v = String(s || ''); let m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(v); if (m) return Number(m[3]) + ' ' + MONTHS[Number(m[2]) + (-1)] + ' ' + m[1]; m = /^(\d{4})-(\d\d)$/.exec(v); if (m) return MONTHS[Number(m[2]) + (-1)] + ' ' + m[1]; return v; };
const dates = (s, cap) => (s.published ? (cap ? 'Published ' : 'published ') + say(s.published) + ' \u00b7 read ' + say(s.read) : (cap ? 'Read ' : 'read ') + say(s.read));
const git = (args) => { try { return cp.execFileSync('git', ['-C', root].concat(args), { encoding: 'utf8', maxBuffer: 1 << 28 }); } catch (e) { return null; } };
const atBase = (rel) => git(['show', BASE + ':' + rel]);
const load = (text, name) => { const c = { window: {} }; vm.createContext(c); vm.runInContext(String(text) + '\n;this.__v = ' + name + ';', c); return c.__v; };
const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const PARTS = fs.readdirSync(path.join(root, 'js', 'regions')).filter((f) => f.endsWith('.json')).sort();

/* what the method gives each source of each fragment, by record and index (t: for a technique) */
let EXPECT = null;
function expected() {
  if (EXPECT) return EXPECT;
  const hand = new Map(JSON.parse(fs.readFileSync(SD.HAND, 'utf8')).map((h) => [h.title, h]));
  const out = {};
  const dir = path.join(root, RG, 'fragments');
  fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort().forEach((f) => {
    const rel = RG + '/fragments/' + f, frag = JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8')), added = SD.firstAdded(rel);
    const recs = [];
    (frag.regions || []).forEach((r) => recs.push([r.slug, r]));
    (frag.countries || []).forEach((c) => recs.push([c.key, c]));
    if (frag.country) recs.push([frag.country.key, frag.country]);
    (frag.techniques || []).forEach((t) => recs.push(['t:' + t.slug, t]));
    recs.forEach(([k, r]) => (r.sources || []).forEach((s, i) => { out[k + '#' + i] = Object.assign({ asOf: s.asOf, commit: added.get(s.title) || '' }, SD.compute(s, hand, added)); }));
  });
  EXPECT = out;
  return out;
}
/* every record of the reading files, keyed as expected() keys them */
function readings(read) {
  const out = {};
  PARTS.forEach((f) => { const d = JSON.parse(read('js/regions/' + f) || '{"records":{}}'); Object.keys(d.records || {}).forEach((k) => { out[(f === 'techniques.json' ? 't:' : '') + k] = d.records[k]; }); });
  return out;
}
function baseReadings() {
  const out = {};
  PARTS.forEach((f) => { const t = atBase('js/regions/' + f); const d = t ? JSON.parse(t) : { records: {} }; Object.keys(d.records || {}).forEach((k) => { out[(f === 'techniques.json' ? 't:' : '') + k] = d.records[k]; }); });
  return out;
}
/* a build's check run against the gate's copy */
function spawn(args) {
  const r = cp.spawnSync(process.execPath, args, { encoding: 'utf8', env: Object.assign({}, process.env, { OOT_SHARED: shared }) });
  return { status: r.status, said: ((r.stdout || '') + (r.stderr || '')).trim().split('\n').slice(-2).join(' / ') };
}
function builtCheck(read) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'v86-'));
  try {
    fs.writeFileSync(path.join(dir, 'data-rules-moved.js'), read('js/data-rules-moved.js') || '');
    const rm = spawn([path.join(root, RM, 'build-rules-moved.cjs'), '--check', '--against', path.join(dir, 'data-rules-moved.js')]);
    fs.writeFileSync(path.join(dir, 'data-regions.js'), read('js/data-regions.js') || '');
    fs.mkdirSync(path.join(dir, 'regions'));
    PARTS.forEach((f) => fs.writeFileSync(path.join(dir, 'regions', f), read('js/regions/' + f) || ''));
    const rg = spawn([path.join(root, RG, 'build-regions.cjs'), '--check', '--out', path.join(dir, 'data-regions.js')]);
    return { rm, rg };
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}
/* the page's Date set to noon of a day: the clock moved */
const CLOCK = (iso) => '(function () { var R = window.__v86R || Date; window.__v86R = R; var off = new R(' + JSON.stringify(iso + 'T12:00:00') + ').getTime() + (-R.now()); function F() { var a = Array.prototype.slice.call(arguments); if (!(this instanceof F)) return new R(R.now() + off).toString(); return a.length ? new (Function.prototype.bind.apply(R, [null].concat(a)))() : new R(R.now() + off); } F.now = function () { return R.now() + off; }; F.UTC = R.UTC; F.parse = R.parse; F.prototype = R.prototype; window.Date = F; })();';
const UNCLOCK = '(function () { if (window.__v86R) window.Date = window.__v86R; })();';
const dayAfter = (iso) => { const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + 1); return d.toISOString().slice(0, 10); };

async function run(over, parts, shots) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const read = (rel) => own(over, rel) ? over[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const want = (p) => !parts || parts.indexOf(p) >= 0;
  const src = read('js/codex86.js') || '';
  let RULES = [];
  try { RULES = load(read('js/data-rules-moved.js'), 'RULES_MOVED') || []; } catch (e) { RULES = []; }
  const REC = readings(read);

  if (want('static')) {
    const index = read('index.html'), sw = read('sw.js'), doc = read('CLAUDE.md') || '';
    const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    const at = (f) => scripts.indexOf(f);
    const once = (s, t) => s.split(t).length === 2;
    check('index.html loads js/data-rules-moved.js and js/codex86.js straight after codex85.js and before boot.js, once each with ?v=1',
      once(index, 'js/data-rules-moved.js?v=1"') && once(index, 'js/codex86.js?v=1"') && at('data-rules-moved.js') === at('codex85.js') + 1 && at('codex86.js') === at('codex85.js') + 2 && at('boot.js') > at('codex86.js'), ok(scripts.slice(-5)));
    const asset = (f) => sw.indexOf("'./js/" + f + "'");
    check('sw.js lists the layer and its data after ./js/codex85.js and before ./js/boot.js, once each',
      ['data-rules-moved.js', 'codex86.js'].every((f) => once(sw, "'./js/" + f + "'") && asset(f) > asset('codex85.js') && asset('boot.js') > asset(f)));
    const cache = Number((sw.match(/const CACHE = '(?:oot-)?codex-v(\d+)';/) || [])[1] || 0);
    check('sw.js CACHE moved with the layer: codex-v153 or later', cache >= 153, 'codex-v' + cache);
    const mine = ['js/codex86.js', 'js/data-rules-moved.js', '.scripts/check-codex86.js', RM + '/build-rules-moved.cjs', RM + '/rules.json', RG + '/source-dates.cjs', RG + '/source-dates-hand.json', RG + '/law-sections.cjs', RG + '/law-sections.json'].concat(PARTS.map((f) => 'js/regions/' + f));
    const dashes = mine.map((f) => [f, D.voiceProblems(String(read(f) || '').replace(/(\w)-{2}(?=[);,\s])/g, '$1'))]).filter((x) => x[1].length);
    check('no dash: codex86.js, its gate, the builds and the data carry none of any spelling', dashes.length === 0 && mine.every((f) => read(f) !== null), ok(dashes));
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''").replace(/\/(?:[^/\\\n]|\\.)+\/[gimsuy]*/g, '//');
    check('codex86.js declares with var and function only, no arrow', !/(^|[^\w.'"])(let|const|class)\s/.test(code) && code.indexOf('=>') < 0);
    const lines = src.split('\n'); const wraps = [], unguarded = [];
    lines.forEach((l, i) => {
      const m = /^\s*var (_v86\w+) = (\w+);\s*$/.exec(l);
      if (!m) return;
      wraps.push(m[1]);
      if (!new RegExp("^\\s*if \\(typeof " + m[2] + " === 'function'\\) \\{\\s*$").test(lines[i + (-1)] || '')) unguarded.push(m[1]);
    });
    check('codex86.js edits no earlier layer: every wrapper (' + wraps.length + ') typeof guarded, the guard just above', wraps.length >= 15 && unguarded.length === 0, ok({ wraps, unguarded }));
    const changed = PUBLISHED.filter((f) => { const was = atBase(f); return was === null || was !== read(f); });
    check('the published layers untouched: the core and the layers codex86 wraps or reads as master holds them', changed.length === 0, ok(changed));
    const w = (function () { const m = /var V86_WORDS = \{([\s\S]*?)\n\};/.exec(src); return m ? m[1] : ''; })();
    const wp = w.split('\n').map(D.voiceProblems).filter((p) => p.length).map((p) => p.join(', '));
    check('every word codex86 shows is V86_WORDS\'s, with no ranking word, no sign and nothing worded as wrong',
      w.length > 0 && wp.length === 0 && !RANK.test(w) && !SIGNS.test(w) && !WRONG.test(w), wp.join('; ') + ' ' + ((w.match(RANK) || w.match(SIGNS) || w.match(WRONG) || [])[0] || ''));
    const mapFresh = WRAPMAP.build(root, read), mapHad = read('docs/wrap-map.json') || '';
    check('the wrap map: docs/wrap-map.json is the chain\'s own (node .scripts/wrap-map.cjs)', mapFresh === mapHad, 'stale');
    check('the edition is documented: CLAUDE.md has the codex86 section and its gate', /## The sources' dates and Rules that moved \(codex86/.test(doc) && /check-codex86/.test(doc));
  }

  if (want('data')) {
    const E = expected(), B = baseReadings();
    const keys = [], lostAsOf = [], badRead = [], badPub = [];
    Object.keys(REC).forEach((k) => (REC[k].sources || []).forEach((s, i) => {
      const id = k + '#' + i, e = E[id], b = B[k] && (B[k].sources || [])[i];
      keys.push(id);
      if (!b || !own(s, 'asOf') || s.asOf !== b.asOf || !e || s.asOf !== e.asOf) lostAsOf.push(id);
      if (!e || !FULL.test(String(s.read || '')) || s.read !== e.read || (e.commit && s.read > e.commit)) badRead.push(id + ' ' + s.read + '/' + (e && e.read) + ' commit ' + (e && e.commit));
      if (!e || s.published !== e.published) badPub.push(id + ' ' + JSON.stringify(s.published) + '/' + JSON.stringify(e && e.published));
    }));
    const baseN = Object.keys(B).reduce((n, k) => n + (B[k].sources || []).length, 0);
    check('asOf kept on every source: the 941 sources hold asOf as master holds it',
      keys.length === 941 && baseN === 941 && lostAsOf.length === 0, ok({ n: keys.length, baseN, lost: lostAsOf.slice(0, 6) }));
    check('every read date the method\'s own: a full asOf from October 2026, else the first commit holding the title, never guessed and never later than its commit',
      keys.length === 941 && badRead.length === 0, ok(badRead.slice(0, 6)));
    const known = keys.filter((id) => { const [k, i] = [id.slice(0, id.lastIndexOf('#')), Number(id.slice(id.lastIndexOf('#') + 1))]; return !!REC[k].sources[i].published; }).length;
    check('no published date invented: each is the asOf edition, a dated document or settled by hand with its reason, else empty',
      badPub.length === 0 && known === 635, ok({ known, bad: badPub.slice(0, 6) }));
    const named = JSON.parse(read(RG + '/law-sections.json') || '{}'), badRe = [];
    let sections = 0;
    Object.keys(named).forEach((k) => {
      const rk = k.indexOf('technique:') === 0 ? 't:' + k.slice(10) : k, rec = REC[rk];
      if (!rec) { badRe.push(k + ' no record'); return; }
      let want0 = {};
      try { want0 = LAW.recheckOf(rec, named[k]); } catch (e) { badRe.push(k + ' ' + e.message); return; }
      sections += Object.keys(named[k]).length;
      const canon = (o) => JSON.stringify(Object.keys(o || {}).sort().map((x) => [x, o[x]]));
      if (canon(rec.recheck) !== canon(want0) || Object.keys(want0).length !== Object.keys(named[k]).length) badRe.push(k + ' ' + JSON.stringify(rec.recheck) + ' / ' + JSON.stringify(want0));
    });
    const extra = Object.keys(REC).filter((k) => REC[k].recheck && !own(named, k.indexOf('t:') === 0 ? 'technique:' + k.slice(2) : k));
    check('every recheck a year after read: each of the 237 law sections falls due a year after the latest read date of its sources',
      sections === 237 && badRe.length === 0 && extra.length === 0, ok({ sections, bad: badRe.slice(0, 6), extra }));
    const text = {};
    Object.keys(REC).forEach((k) => { if (k.indexOf('t:') === 0) return; const b = Object.assign({}, REC[k]); delete b.sources; text[k] = JSON.stringify(b); });
    const weak = RULES.filter((r) => {
      if (r.record) return !(own(text, r.record) && text[r.record].indexOf(String(r.year)) >= 0);
      const pubs = new Set((r.sources || []).filter((s) => s && s.title && s.publisher && /^https:\/\//.test(s.url || '')).map((s) => String(s.publisher).toLowerCase()));
      return pubs.size < 2;
    }).map((r) => r.id);
    check('every rule change on its record or two sources: each of the forty rests on a record whose text carries its year or on two sources by different publishers',
      RULES.length === 40 && weak.length === 0, ok(weak));
    const bc = builtCheck(read);
    check('both built files their builds\' own: build-rules-moved.cjs finds js/data-rules-moved.js up to date and build-regions.cjs finds the index and the reading files the build of the fragments',
      bc.rm.status === 0 && /up to date, 40 changes/.test(bc.rm.said) && bc.rg.status === 0, ok(bc));
  }

  if (parts && parts.every((p) => p === 'static' || p === 'data')) return results;
  if (!chromium) chromium = D.loadPlaywright().chromium;
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const wait = (page, ms) => page.waitForTimeout(ms);
  const go = async (page, route) => { await page.evaluate((r) => v32Go(r, 'push'), route); await wait(page, 400); };
  const shot = async (page, name, sel, lift) => {
    if (!shots) return;
    fs.mkdirSync(shots, { recursive: true });
    await page.evaluate((s) => { const e = s[0] ? document.querySelector(s[0]) : null; if (e) { e.scrollIntoView({ block: 'start' }); window.scrollBy(0, -s[1]); } else window.scrollTo(0, 0); }, [sel || '', lift || 60]);
    await wait(page, 200);
    await page.screenshot({ path: path.join(shots, name + '.png'), fullPage: false });
  };
  const level = (page) => page.evaluate(() => ({ lv: activeLevel, stored: localStorage.getItem('codexLevel') }));
  const tally = (page) => page.evaluate(() => JSON.stringify({ bars: v70Bars(), sit: ST.sit, lv: Object.keys(LEVELS).map((l) => lvlAgg(l)), srs: Object.keys(ST.srs || {}).filter((k) => /rm-/.test(k)), owned: Object.keys(ST.q).filter((k) => /rm-/.test(k) && Object.keys(LEVELS).some((l) => keyOwned(k, l))) }));
  const wideMax = [];
  const wide = async (page) => { const w = await page.evaluate(() => document.documentElement.scrollWidth); wideMax.push(w); return w; };
  const readyPage = (page, sel) => page.waitForFunction((s) => !!document.querySelector(s), sel, { timeout: 30000 }).catch(() => 0);
  /* a region with a change, a source with an empty published and one law section */
  const region = 'tuscany', tus = REC[region] || { sources: [] };
  const plain = Object.keys(REC).find((k) => k.indexOf('t:') !== 0 && REC[k].recheck && REC[k].law && (REC[k].sources || []).some((s) => !s.published && s.read) && (REC[k].sources || []).some((s) => s.published)) || '';
  const tech = 'ageing-terms', T = REC['t:' + tech] || { sources: [] };
  const recheckOf = (rec) => Object.values(rec.recheck || {}).sort()[0] || '';
  let before0 = null, after0 = null;
  try {
    const A = await D.device(browser, { root, shared, over, errors });
    const P = A.page;
    before0 = await level(P);

    /* the two dates */
    const srcOf = async (key) => {
      await go(P, { view: 'region', arg: key });
      await readyPage(P, '#v39-sec-sources li');
      await wait(P, 300);
      return P.evaluate(() => [...document.querySelectorAll('#v39-sec-sources li')].map((li) => li.textContent));
    };
    const tusSrc = await srcOf(region);
    await P.evaluate(() => { const d = document.querySelector('#v39-sec-sources'); if (d) d.open = true; });
    await shot(P, 'v86-region-sources', '#v39-sec-sources', 240);
    await wide(P);
    const plainSrc = plain ? await srcOf(plain) : [];
    const wantList = (rec) => (rec.sources || []).filter((s) => s && s.title).map((s) => s.title + ', ' + dates(s, false));
    const holds = (got, rec) => { const w = wantList(rec); return got.length === w.length && got.length > 0 && got.every((t, i) => t.indexOf(w[i]) === 0) && got.every((t) => !/\bas of\b/.test(t)); };
    check('a region\'s sources say published and read: each source of Tuscany and of a region with an undated source says "published {date} \u00b7 read {date}" in place of the asOf wording, an empty published left out',
      holds(tusSrc, tus) && !!plain && holds(plainSrc, REC[plain]) && plainSrc.some((t) => / read \d/.test(t) && !/published/.test(t)), ok({ tus: tusSrc.slice(0, 2), want: wantList(tus).slice(0, 2), plain, plainSrc: plainSrc.slice(0, 3) }));
    /* codex46's technique sources and codex45's references */
    await go(P, { view: 'technique', arg: tech });
    await readyPage(P, '[data-v46-section="sources"] li');
    await wait(P, 300);
    const techSrc = await P.evaluate(() => [...document.querySelectorAll('[data-v46-section="sources"] li')].map((li) => li.textContent));
    await P.evaluate(() => { const d = document.querySelector('[data-v46-section="sources"]'); if (d) d.open = true; });
    await shot(P, 'v86-technique-sources', '[data-v46-section="sources"]', 80);
    await wide(P);
    const course = await P.evaluate(() => new Promise((done) => {
      const m = v45Maps().find((x) => { const r = v45CourseRecord(x); return r && !v45OwnNotes(x) && (r.sources || []).some((s) => v45Https(s.url)); });
      if (!m) { done(null); return; }
      const rec = v45CourseRecord(m);
      const fin = () => { const box = document.createElement('div'); box.innerHTML = v45CourseSources(m); done({ id: m.id, spans: [...box.querySelectorAll('li')].map((li) => li.textContent), rows: (v45CourseRecord(m).sources || []).filter((s) => v45Https(s.url)).map((s) => ({ title: s.title, published: s.published || '', read: s.read || '' })) }); };
      if (v39RecReady(rec)) fin(); else v39LoadPart(v39PartName(rec), fin);
    }));
    const techWant = (T.sources || []).map((s, i) => (i + 1) + '. ' + s.title + ' \u00b7 ' + dates(s, false));
    const courseOk = !!course && course.spans.length === course.rows.length && course.rows.length > 0 && course.spans.every((t, i) => t.indexOf(dates(course.rows[i], true)) > 0 && t.indexOf('Source date recorded') < 0);
    check('codex46\'s technique sources and codex45\'s references from the regional reading say the two dates in place of the asOf wording',
      techSrc.length === techWant.length && techSrc.length > 0 && techSrc.every((t, i) => t.indexOf(techWant[i]) === 0) && courseOk, ok({ techSrc: techSrc.slice(0, 2), techWant: techWant.slice(0, 2), course: course && { id: course.id, spans: course.spans.slice(0, 2) } }));

    /* the recheck, before and after its date */
    const lawLine = async (route, sel) => {
      await go(P, route);
      await readyPage(P, sel + ' .v86-recheck');
      await wait(P, 200);
      return P.evaluate((s) => { const p = document.querySelector(s + ' .v86-recheck'); return p ? { text: p.textContent, due: p.getAttribute('data-due'), date: p.getAttribute('data-v86-recheck') } : null; }, sel);
    };
    const tusDate = recheckOf(tus), itDate = recheckOf(REC.italy || {}), techDate = recheckOf(T);
    const now0 = await lawLine({ view: 'region', arg: region }, '#v39-sec-law');
    await P.evaluate(() => { const d = document.querySelector('#v39-sec-law'); if (d) d.open = true; });
    await shot(P, 'v86-law-recheck-by', '#v39-sec-law', 240);
    await wide(P);
    const it0 = await lawLine({ view: 'country', arg: 'italy' }, '#v39-sec-law');
    const tech0 = await lawLine({ view: 'technique', arg: tech }, '[data-v46-section="law"]');
    const isBy = (x, d) => !!x && x.due === '0' && x.date === d && x.text.indexOf('Recheck by ' + say(d)) === 0;
    check('a law section says Recheck by its date: Tuscany\'s law, Italy\'s ladder and labels and a technique\'s law each say "Recheck by" the earliest of its dates',
      !!tusDate && isBy(now0, tusDate) && isBy(it0, itDate) && isBy(tech0, techDate), ok({ now0, it0, tech0, tusDate, itDate, techDate }));
    await P.evaluate(CLOCK(tusDate));
    const onDay = await lawLine({ view: 'region', arg: region }, '#v39-sec-law');
    await P.evaluate(CLOCK(dayAfter(tusDate)));
    const past = await lawLine({ view: 'region', arg: region }, '#v39-sec-law');
    await P.evaluate(() => { const d = document.querySelector('#v39-sec-law'); if (d) d.open = true; });
    await shot(P, 'v86-law-due', '#v39-sec-law', 240);
    await wide(P);
    await P.evaluate(UNCLOCK);
    check('Due a recheck once the device\'s date is past it: on the recheck date the section still says Recheck by, the day after it says Due a recheck, never worded as wrong',
      isBy(onDay, tusDate) && !!past && past.due === '1' && /^Due a recheck/.test(past.text) && !WRONG.test(past.text) && past.text.indexOf(say(tusDate)) > 0, ok({ onDay, past }));

    /* Rules that moved */
    await go(P, { view: 'rulesmoved', arg: '' });
    await readyPage(P, '#v86-page');
    const page = await P.evaluate(() => ({ view: S.view, ids: [...document.querySelectorAll('#v86-rules .v86-rule')].map((a) => a.id), cards: [...document.querySelectorAll('#v86-rules .v86-rule')].map((a) => ({ year: Number(a.getAttribute('data-year')), was: (a.querySelector('.v86-was') || {}).textContent || '', now: (a.querySelector('.v86-now') || {}).textContent || '', door: !!a.querySelector('[data-v86="place"]') })) }));
    await shot(P, 'v86-rules-page', '', 0);
    await wide(P);
    await go(P, { view: 'rulesmoved', arg: 'alsace' });
    const one = await P.evaluate(() => ({ region: (document.querySelector('#v86-page') || { getAttribute: () => '' }).getAttribute('data-region'), regions: [...document.querySelectorAll('#v86-rules .v86-rule')].map((a) => a.getAttribute('data-region')) }));
    const years = page.cards.map((c) => c.year);
    check('Rules that moved: every change newest first, each a card with what it was, what it is now and a door to its region, and a region\'s page its changes alone',
      page.view === 'rulesmoved' && JSON.stringify(page.ids) === JSON.stringify(RULES.map((r) => r.id)) && years.every((y, i) => i === 0 || y <= years[i + (-1)]) && page.cards.every((c, i) => c.was.indexOf(RULES[i].was) > 0 && c.now.indexOf(RULES[i].now) > 0 && c.door)
      && one.region === 'alsace' && one.regions.length === RULES.filter((r) => r.region === 'alsace').length && one.regions.every((x) => x === 'alsace'), ok({ n: page.ids.length, first: page.ids.slice(0, 3), one }));

    /* the doors */
    await go(P, { view: 'worldmap', arg: '' });
    await readyPage(P, '#v86-atlas');
    const atlas = await P.evaluate(() => !!document.querySelector('#v86-atlas'));
    await P.evaluate(() => { const b = document.querySelector('#v86-atlas [data-v86="open"]'); if (b) b.click(); });
    await wait(P, 400);
    const fromAtlas = await P.evaluate(() => ({ view: S.view, n: document.querySelectorAll('#v86-rules .v86-rule').length }));
    const find = await P.evaluate(() => { const has = (q) => /id="v86-find"/.test(String(v32SearchResults(q) || '')); const first = (q) => ((String(v32SearchResults(q) || '').match(/data-v86="open" data-key="([^"]*)"/) || [])[1]); return { rules: has('rules'), changed: has('what changed'), moved: has('moved'), plain: has('burgundy'), alsace: first('rules that moved in alsace') }; });
    await go(P, { view: 'region', arg: region });
    await readyPage(P, '#v86-door');
    const door = await P.evaluate(() => (document.querySelector('#v86-door') || {}).textContent || '');
    await shot(P, 'v86-region-door', '#v86-door', 200);
    await wide(P);
    await P.evaluate(() => { const b = document.querySelector('#v86-door button'); if (b) b.click(); });
    await wait(P, 400);
    const fromRegion = await P.evaluate(() => ({ view: S.view, region: (document.querySelector('#v86-page') || { getAttribute: () => '' }).getAttribute('data-region') }));
    await go(P, { view: 'country', arg: 'italy' });
    await wait(P, 300);
    const noDoor = await P.evaluate(() => !document.querySelector('#v86-door'));
    const nTus = RULES.filter((r) => r.region === region).length;
    check('the doors: the Atlas, Find ("rules", "changed", "moved") and a region page with a change open Rules that moved; a plain search and a page with no change draw none',
      atlas && fromAtlas.view === 'rulesmoved' && fromAtlas.n === 40 && find.rules && find.changed && find.moved && !find.plain && find.alsace === 'alsace'
      && door === 'Rules that moved here: ' + nTus && fromRegion.view === 'rulesmoved' && fromRegion.region === region && noDoor, ok({ atlas, fromAtlas, find, door, fromRegion, noDoor }));

    /* the drill */
    const t0 = await tally(P);
    await go(P, { view: 'rulesmoved', arg: '' });
    await P.evaluate(() => { const b = document.querySelector('#v86-drill'); if (b) b.click(); });
    await wait(P, 400);
    const front = await P.evaluate(() => { const run = S._v32run, c = run && run.cards[run.deck[0]]; return { view: S.view, total: run && run.total, id: c && c.id, text: (document.querySelector('#v32-face') || {}).textContent || '' }; });
    await shot(P, 'v86-drill-front', '', 0);
    await wide(P);
    await P.evaluate(() => { const b = document.querySelector('[data-v32="flip"]'); if (b) b.click(); });
    await wait(P, 250);
    const back = await P.evaluate(() => (document.querySelector('#v32-ans') || {}).textContent || '');
    await shot(P, 'v86-drill-back', '', 0);
    await P.evaluate(() => { const b = document.querySelector('[data-v32="got"]'); if (b) b.click(); });
    await wait(P, 250);
    const rec1 = await P.evaluate((id) => { const k = Object.keys(ST.q).find((x) => x.slice(x.lastIndexOf('|') + 1) === id); return k ? { k, c: ST.q[k].c, w: ST.q[k].w } : null; }, front.id);
    const parent = await P.evaluate(() => v32ParentRoute());
    const card = RULES.find((r) => r.id === front.id) || {};
    check('the drill: a round of ten, the front its region, its year and what it was, the back what it is now, each answer recorded under its rm id, Back to Rules that moved',
      front.view === 'housedeck' && front.total === 10 && front.text.indexOf(', ' + card.year) > 0 && front.text.indexOf('It was: ' + card.was) >= 0 && front.text.indexOf(card.now) < 0 && back === card.now && !!rec1 && rec1.c === 1 && parent && parent.view === 'rulesmoved', ok({ front, back, rec1, parent }));
    /* the rest of the round, Again on each */
    await P.evaluate(() => { for (let i = 0; i < 12 && S._v32run && S._v32run.deck.length; i++) { S._v32run.flip = true; v32Grade(false); } render(); });
    await wait(P, 250);
    await wide(P);
    const t1 = await tally(P);
    const house = await P.evaluate(() => { const ks = Object.keys(ST.q).filter((k) => /rm-/.test(k)); return { n: ks.length, all: ks.every((k) => v27IsHouseKey(k)), q: v27IsHouseQ({ id: 'rm-x' }) }; });
    check('a drill counts toward no Court bar, no level and no sitting card: the bars, the levels\' tallies and the sitting record unchanged by a round, every rm key a house key, none owned or in review',
      t0 === t1 && house.n === 10 && house.all && house.q && JSON.parse(t1).srs.length === 0 && JSON.parse(t1).owned.length === 0, ok({ t0: t0.slice(0, 200), t1: t1.slice(0, 200), house }));
    /* one front, one answer */
    const fronts = await P.evaluate(() => {
      const ship = v86Cards('rm:all').map((c) => c.id);
      const r0 = RULES_MOVED[0];
      RULES_MOVED.push({ id: 'rm-planted-twin', year: r0.year, region: r0.region, was: r0.was, now: 'A planted rule that differs.' });
      V86.shared = null;
      const planted = v86Cards('rm:all').map((c) => c.id);
      RULES_MOVED.pop(); V86.shared = null;
      return { ship: ship.length, planted: planted.length, held: [r0.id, 'rm-planted-twin'].filter((id) => planted.indexOf(id) >= 0), back: v86Cards('rm:all').length };
    });
    check('a front with two right answers never dealt: every shipped change is dealt, and a planted change with the same front and another answer holds both back',
      fronts.ship === 40 && fronts.planted === 39 && fronts.held.length === 0 && fronts.back === 40, ok(fronts));
    await go(P, { view: 'home', arg: '' });
    after0 = await level(P);
    await A.context.close();
    check('no sideways scroll at 390 on the sources, the law sections, Rules that moved, its doors and its drill', wideMax.length >= 8 && wideMax.every((x) => x <= 390), ok(wideMax));
  } finally {
    await browser.close();
  }
  check('over the walk the stored level never moved', before0 && after0 && after0.stored === before0.stored && after0.lv === before0.lv, ok({ before0, after0 }));
  check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  return results;
}

const L = 'js/codex86.js', DR = 'js/data-rules-moved.js', G = '.scripts/check-codex86.js', BR = RM + '/build-rules-moved.cjs';
const IT = 'js/regions/italy.json', TQ = 'js/regions/techniques.json';
const CHIANTI = '{"asOf":"2023","published":"2023","read":"2026-10-11","title":"Consorzio Vino Chianti Classico';
const MUTATIONS = [
  ['the layer left out of index.html', 'index.html', '<script src="js/codex86.js?v=1"></script>\n', '', 'index.html loads js/data-rules-moved.js', ['static']],
  ['the rules left out of index.html', 'index.html', '<script src="js/data-rules-moved.js?v=1"></script>\n', '', 'index.html loads js/data-rules-moved.js', ['static']],
  ['the layer not listed in sw.js', 'sw.js', "  './js/codex86.js',\n", '', 'sw.js lists the layer', ['static']],
  ['the rules not listed in sw.js', 'sw.js', "  './js/data-rules-moved.js',\n", '', 'sw.js lists the layer', ['static']],
  ['the CACHE not moved', 'sw.js', "const CACHE = 'codex-v155';", "const CACHE = 'codex-v152';", 'sw.js CACHE moved', ['static']],
  ['a dash in the words', L, "  pageH: 'Rules that moved',", "  pageH: 'Rules " + String.fromCharCode(0x2014) + " moved',", 'no dash', ['static']],
  ['a dash in the gate', G, 'No dash of any spelling\n   in this file.', 'No dash ' + String.fromCharCode(0x2013) + ' of any spelling\n   in this file.', 'no dash', ['static']],
  ['a dash in the build', BR, '/* build-rules-moved: reads', '/* build-rules-moved ' + String.fromCharCode(45, 45) + ' reads', 'no dash', ['static']],
  ['a dash in the rules data', DR, 'A Grosslage must carry the word Region.', 'A Grosslage ' + String.fromCharCode(45) + ' must carry the word Region.', 'no dash', ['static']],
  ['a dash in a reading file', IT, 'the 2021 Gran Selezione vote and the eleven UGAs', 'the 2021 Gran Selezione vote ' + String.fromCharCode(0x2014) + ' and the eleven UGAs', 'no dash', ['static']],
  ['a let in the layer', L, 'var V86_ROUND = 10;', 'let V86_ROUND = 10;', 'codex86.js declares with var and function only', ['static']],
  ['an unguarded wrapper', L, "if (typeof v46Sources === 'function') {\n  var _v86TechSources", "if (true) {\n  var _v86TechSources", 'codex86.js edits no earlier layer', ['static']],
  ['codex39 edited', 'js/codex39.js', "function v39Sources(list) {", "function v39Sources(list) { ", 'the published layers untouched', ['static']],
  ['the core edited', 'js/core.js', 'function startReview(){', 'function startReview(){ ', 'the published layers untouched', ['static']],
  ['a selling word in the words', L, "  pageH: 'Rules that moved',", "  pageH: 'The great rules that moved',", 'every word codex86 shows', ['static']],
  ['the due line worded as wrong in the words', L, "  due: 'Due a recheck.',", "  due: 'Due a recheck: this may be wrong',", 'every word codex86 shows', ['static']],
  ['a wrapper added without the map', L, "if (typeof v46Sources === 'function') {\n  var _v86TechSources", "if (typeof v29Close === 'function') {\n  var _v86Close = v29Close;\n  v29Close = function () { return _v86Close.apply(this, arguments); };\n}\nif (typeof v46Sources === 'function') {\n  var _v86TechSources", 'the wrap map', ['static']],
  ['the edition left undocumented', 'CLAUDE.md', "## The sources' dates and Rules that moved (codex86", "## The dates (codex86", 'the edition is documented', ['static']],
  ['asOf lost from a source', IT, CHIANTI, '{"published":"2023","read":"2026-10-11","title":"Consorzio Vino Chianti Classico', 'asOf kept on every source', ['data']],
  ['asOf moved on a source', IT, CHIANTI, '{"asOf":"2024","published":"2023","read":"2026-10-11","title":"Consorzio Vino Chianti Classico', 'asOf kept on every source', ['data']],
  ['a read date guessed', IT, CHIANTI, '{"asOf":"2023","published":"2023","read":"2026-10-09","title":"Consorzio Vino Chianti Classico', 'every read date the method', ['data']],
  ['a read date later than its commit', IT, CHIANTI, '{"asOf":"2023","published":"2023","read":"2026-12-30","title":"Consorzio Vino Chianti Classico', 'every read date the method', ['data']],
  ['a published date invented', TQ, '{"asOf":"2026-10-23","primary":1,"published":"","read":"2026-10-23","title":"Consejo Regulador DOCa Rioja: classification"', '{"asOf":"2026-10-23","primary":1,"published":"2025","read":"2026-10-23","title":"Consejo Regulador DOCa Rioja: classification"', 'no published date invented', ['data']],
  ['a recheck not a year after read', IT, '"recheck":{"law":"2027-11-11"}', '"recheck":{"law":"2028-11-11"}', 'every recheck a year after read', ['data']],
  ['a rule change with one source', DR, '"record":"mosel"}', '"sources":[{"title":"A note on labels","publisher":"One Press","url":"https://one.example/labels"}]}', 'every rule change on its record or two sources', ['data']],
  ['a rule change on a record without its year', DR, '"year":2026,"region":"mosel"', '"year":1931,"region":"mosel"', 'every rule change on its record or two sources', ['data']],
  ['the rules data edited by hand', DR, 'A Grosslage must carry the word Region.', 'A Grosslage must print the word Region.', 'both built files their builds', ['data']],
  ['a reading file edited by hand', IT, 'the 2021 Gran Selezione vote and the eleven UGAs', 'the 2021 Gran Selezione vote and eleven UGAs', 'both built files their builds', ['data']],
  ['the asOf wording kept in the region sources', L, "      return v86Items(html, rows, function (part, s, d) {\n        var title = v86OldEsc(s.title);\n        if (v86Str(s.asOf) && typeof v39W === 'function') {", "      return html; v86Items(html, rows, function (part, s, d) {\n        var title = v86OldEsc(s.title);\n        if (v86Str(s.asOf) && typeof v39W === 'function') {", 'a region\'s sources say published and read', ['page']],
  ['an empty published drawn', L, "  return p ? v86W(cap ? 'srcBothCap'", "  return true ? v86W(cap ? 'srcBothCap'", 'a region\'s sources say published and read', ['page']],
  ['the technique sources left as they were', L, "      var rows = chosen.filter(function (i) { return sources[i]; }).map(function (i) { return sources[i]; });", "      var rows = [];", 'codex46\'s technique sources', ['page']],
  ['the course references left as they were', L, "        return head + ' <span class=\"v45-small v86-dates\">'", "        return part; return head + ' <span class=\"v45-small v86-dates\">'", 'codex46\'s technique sources', ['page']],
  ['no recheck on a law section', L, "        if (line) args[2] = line + body;", "        if (false) args[2] = line + body;", 'a law section says Recheck by', ['page']],
  ['the recheck date a day out', L, "  if ((m = V86_FULL.exec(v))) return Number(m[3]) + ' '", "  if ((m = V86_FULL.exec(v))) return (Number(m[3]) + 1) + ' '", 'a law section says Recheck by', ['page']],
  ['Due a recheck shown on the day', L, "function v86Due(date) { return !!date && v86Today() > date; }", "function v86Due(date) { return !!date && v86Today() >= date; }", 'Due a recheck once the device', ['page']],
  ['never due', L, "function v86Due(date) { return !!date && v86Today() > date; }", "function v86Due(date) { return false; }", 'Due a recheck once the device', ['page']],
  ['Due a recheck worded as wrong on the page', L, "<b>' + v86Esc(v86W('due')) + '</b> '", "<b>' + v86Esc(v86W('due')) + '</b> This rule is out of date. '", 'Due a recheck once the device', ['page']],
  ['the changes oldest first', L, "  html += '<div class=\"v86-rules\" id=\"v86-rules\">' + list.map(v86RuleHtml).join('') + '</div>';", "  html += '<div class=\"v86-rules\" id=\"v86-rules\">' + list.slice().reverse().map(v86RuleHtml).join('') + '</div>';", 'Rules that moved: every change newest first', ['page']],
  ['a region page showing every change', L, "  if (!mine.length) key = '';\n  var list = key ? mine : v86Rules();", "  if (!mine.length) key = '';\n  var list = v86Rules();", 'Rules that moved: every change newest first', ['page']],
  ['no Atlas door', L, "  if (S.view === 'worldmap' && !S.wmap) { try { v86AtlasDoor(root); } catch (e) { } }", '', 'the doors', ['page']],
  ['Find deaf to moved', L, 'var V86_FIND = /(^| )(rules|changed|moved)( |$)/;', 'var V86_FIND = /(^| )(rules|changed)( |$)/;', 'the doors', ['page']],
  ['no door on the region page', L, "  if (S.view === 'region' || S.view === 'country') { try { v86PlaceDoor(root); } catch (e) { } }", '', 'the doors', ['page']],
  ['the back showing what it was', L, "'<h3 class=\"v28-bname\" tabindex=\"-1\" id=\"v32-ans\">' + v86Esc(r.now) + '</h3>'", "'<h3 class=\"v28-bname\" tabindex=\"-1\" id=\"v32-ans\">' + v86Esc(r.was) + '</h3>'", 'the drill: a round of ten', ['page']],
  ['the drill not recorded', L, "    try { if (card && card.kind === 'rm') v86Record(card, !!got); } catch (e) { }", "    try { } catch (e) { }", 'the drill: a round of ten', ['page']],
  ['a drill counted toward a bar', L, "  v27IsHouseKey = function (k) { return v86IsHouseId(k) || _v86IsHouseKey.apply(this, arguments); };", "  v27IsHouseKey = function (k) { return _v86IsHouseKey.apply(this, arguments); };", 'a drill counts toward no Court bar', ['page']],
  ['a two answer front dealt', L, "    if (Object.keys(nows).length > 1) by[k].forEach(function (r) { ids[r.id] = 1; });", "", 'a front with two right answers never dealt', ['page']],
  ['a wide rules page', L, "'.wrap .v86-page,.wrap .v86-face,.wrap .v86-recheck,.wrap .v86-find,.wrap .v86-placedoor{overflow-wrap:anywhere;max-width:100%}',", "'.wrap .v86-page,.wrap .v86-face,.wrap .v86-recheck,.wrap .v86-find,.wrap .v86-placedoor{overflow-wrap:anywhere;min-width:640px}',", 'no sideways scroll at 390', ['page']],
  ['the stored level moved', L, "  head.appendChild(node);\n}\nfunction v86AfterDraw() {", "  head.appendChild(node);\n  try { localStorage.setItem('codexLevel', 'advanced'); } catch (e) { }\n}\nfunction v86AfterDraw() {", 'over the walk the stored level never moved', ['page']],
  ['a page error', L, "function v86PageHtml(arg) {", "setTimeout(function () { throw new Error('planted'); }, 0);\nfunction v86PageHtml(arg) {", 'no page error on the walk', ['page']]
];

D.mutate('check-codex86', run, MUTATIONS, root, 'CODEX86_MUTATION').catch((e) => { console.error(e); process.exit(1); });
