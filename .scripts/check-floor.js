/* check-floor: the two tap contract of the floor, walked (codex64, 7 December 2026).

   node .scripts/check-floor.js [Codex root]
   OOT_SHARED names the shared folder that holds the engine, the house pack and the
   whole list (default C:/Users/zpull/WorldTable/static/shared); PLAYWRIGHT_MODULE, or
   the playwright the machine resolves, drives a headless chromium with service
   workers blocked at 390 by 844, a phone in a hand. Every tap is a real click on a
   control a person can see; a control that is not on the screen is not tapped, and
   the walk says so. Scrolling is not a tap; typing a word is not a tap.

   The contract, from a fresh device on the Wine list (#/v/brennans):
   1. a glass line in one tap: a wine by the glass, tapped, shows its ten second line
      on the first screen;
   2. a dish's glass and bottles in two taps (Dishes, the dish) or a typed word (the
      dish's name in the Wine list's search), in the ladder's order;
   3. the next bottle up or down in no more taps: the card already shows both;
   4. a bottle under a figure in two taps (a ceiling, a bottle).

   One mutation per check, each a scratch copy of one file served in place of the
   shipped one, caught by name. */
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
const kv = (x, k) => (x && x[k] && typeof x[k] === 'object' && x[k].by === 'person') ? x[k].value : null;
const past = (x) => /^\s*Past /.test((x && x.section) || '');
const BY = {}; HOUSE.wines.forEach((w) => { BY[w.id] = w; });
const money = (s) => { const m = /\$\s*([0-9][0-9,]*(?:\.[0-9]+)?)/.exec(String(s || '')); return m ? Number(m[1].replace(/,/g, '')) : 0; };
const priceOf = (w) => { const p = (w.prices || []).map((x) => x && String(x.printed || '').trim()).filter(Boolean); return money(p.length ? p[0] : w.price); };
const SNICKERS = HOUSE.dishes.find((d) => d.name === 'The Snickers' && !past(d));
function ladderOf(d) {
  const p = kv(d, 'pairing'); const out = [];
  const add = (t, id) => { if (id && BY[id] && !past(BY[id])) out.push(t + ':' + id); };
  add('first', p.wineId); add('second', p.secondId);
  ['value', 'classic', 'splurge', 'half'].forEach((t) => { if (p.bottles && p.bottles[t]) add(t, p.bottles[t].wineId); });
  return out;
}

async function run(over) {
  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass: !!pass, detail: pass ? '' : (detail || '') });
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  try {
    async function device() {
      const context = await browser.newContext({ serviceWorkers: 'block', viewport: { width: 390, height: 844 }, timezoneId: 'America/New_York', hasTouch: true });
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
      await page.goto('http://codex.test/codex/?nosw#/v/brennans');
      await page.waitForFunction(() => typeof V32 !== 'undefined' && V32.booted && typeof v32HasHouse === 'function' && v32HasHouse(), null, { timeout: 45000 });
      await page.evaluate(() => Promise.resolve(typeof V27_BOOT_PACK !== 'undefined' ? V27_BOOT_PACK : null).then(() => 1, () => 1));
      await page.evaluate(() => { if (S.view !== 'brennans') v32Go({ view: 'brennans' }, 'replace'); });
      await page.waitForTimeout(300);
      let taps = 0;
      /* a tap: only a control on the screen (scrolled to, never opened for it) */
      const tap = async (sel) => {
        const loc = page.locator(sel).first();
        if (!(await loc.count()) || !(await loc.isVisible())) return false;
        await loc.scrollIntoViewIfNeeded();
        await loc.click();
        taps++;
        await page.waitForTimeout(250);
        return true;
      };
      const onScreen = (sel) => page.evaluate((s) => { const e = document.querySelector(s); if (!e || !e.offsetParent) return false; const r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight && r.height > 0; }, sel);
      return { context, page, tap, onScreen, taps: () => taps };
    }

    /* 1. a glass line in one tap */
    {
      const D = await device();
      const row = await D.page.evaluate(() => { const b = document.querySelector('details.v48-wine-group[data-v48-kind="glass"] .v28-row[data-id]'); return b ? b.getAttribute('data-id') : ''; });
      const tapped = row && await D.tap('details.v48-wine-group[data-v48-kind="glass"] .v28-row[data-id="' + row + '"]');
      const got = tapped ? await D.page.evaluate(() => ({ view: S.view, open: v28State().open, ten: (document.querySelector('#v64-ten') || {}).textContent || '' })) : {};
      const seen = tapped ? await D.onScreen('#v64-ten') : false;
      const want = row ? (kv(BY[row], 'lines') || {}).s10 : '';
      check('a glass line in one tap: a wine by the glass, tapped on the Wine list, shows its ten on the first screen', tapped && D.taps() === 1 && got.view === 'cellar' && got.open === row && got.ten === want && !!want && seen, JSON.stringify({ row, tapped, taps: D.taps(), got, seen }));
      await D.context.close();
    }
    /* 2. a dish's glass and bottles in two taps or a typed word */
    {
      const D = await device();
      const lad = ladderOf(SNICKERS);
      const a = await D.tap('nav.v48-nav [data-v48-route="housedishes"]');
      const b = a && await D.tap('[data-v48-route="housedish"][data-v48-arg="' + SNICKERS.id + '"]');
      const got = b ? await D.page.evaluate(() => ({ glass: [...document.querySelectorAll('#v64-glass > p [data-v64="wine"]')].map((x) => x.getAttribute('data-id')), bottles: [...document.querySelectorAll('#v64-bottles li')].map((l) => l.getAttribute('data-tier') + ':' + l.querySelector('[data-v64="wine"]').getAttribute('data-id')) })) : {};
      const seen = b ? await D.onScreen('#v64-glass [data-v64="wine"]') : false;
      check('a dish\'s glass and bottles in two taps: Dishes, then the dish, its glass on the first screen and its bottles in the ladder\'s order',
        b && D.taps() === 2 && got.glass[0] === lad[0].split(':')[1] && JSON.stringify(got.bottles) === JSON.stringify(lad.filter((x) => !/^(first|second):/.test(x))) && seen, JSON.stringify({ a, b, taps: D.taps(), got, seen }));
      await D.context.close();
      const E = await device();
      await E.page.fill('#v28-q', 'snickers'); await E.page.waitForTimeout(300);
      const typed = await E.page.evaluate(() => [...document.querySelectorAll('#v64-searchladder li')].map((l) => l.getAttribute('data-tier') + ':' + l.querySelector('[data-v64="wine"]').getAttribute('data-id')));
      const first = await E.page.evaluate(() => { const r = document.querySelector('#v28-rows'); return !!(r && r.firstElementChild && r.firstElementChild.id === 'v64-searchladder'); });
      check('or a typed word: the dish\'s name in the Wine list\'s search shows its glass and bottles, in the ladder\'s order, first in the results, with no tap', E.taps() === 0 && JSON.stringify(typed) === JSON.stringify(lad) && first, JSON.stringify({ typed, lad, first }));
      await E.context.close();
    }
    /* 4. a bottle under a figure in two taps; 3. the next bottle up or down, no more */
    {
      const D = await device();
      const a = await D.tap('[data-v64="wceil"][data-v="100"]');
      const id = a ? await D.page.evaluate(() => { const b = document.querySelector('details.v48-wine-group[data-v48-kind="floor"] .v28-row[data-id]'); return b ? b.getAttribute('data-id') : ''; }) : '';
      const b = id && await D.tap('details.v48-wine-group[data-v48-kind="floor"] .v28-row[data-id="' + id + '"]');
      const got = b ? await D.page.evaluate(() => ({ view: S.view, open: v28State().open })) : {};
      check('a bottle under a figure in two taps: Up to $100, then a bottle, its card open and its printed price at or under $100',
        b && D.taps() === 2 && got.view === 'cellar' && got.open === id && priceOf(BY[id]) > 0 && priceOf(BY[id]) <= 100 && /\$/.test(BY[id].price), JSON.stringify({ a, id, b, taps: D.taps(), got }));
      const before = D.taps();
      const next = b ? await D.page.evaluate(() => { const vis = (s) => { const e = document.querySelector(s); return e && e.offsetParent ? e.getAttribute('data-id') : ''; }; return { down: vis('#v64-next [data-step="down"]'), up: vis('#v64-next [data-step="up"]'), inStrip: !!document.querySelector('#v64-strip #v64-next') }; }) : {};
      const w = BY[id];
      const same = w ? HOUSE.wines.filter((x) => !past(x) && x.section === w.section && priceOf(x) > 0).sort((p, q) => priceOf(p) - priceOf(q) || (p.name < q.name ? -1 : p.name > q.name ? 1 : 0)) : [];
      const i = same.indexOf(w);
      const wantDown = i > 0 ? same[i - 1].id : '', wantUp = i >= 0 && i < same.length - 1 ? same[i + 1].id : '';
      check('the next bottle up or down in no more taps: the card already shows both, in the strip, with no fold to open', b && D.taps() === before && next.inStrip && next.down === wantDown && next.up === wantUp && !!(wantDown || wantUp), JSON.stringify({ next, wantDown, wantUp }));
      await D.context.close();
    }
    check('no page error on the walk', errors.length === 0, errors.slice(0, 3).join(' | '));
  } finally { await browser.close(); }
  return results;
}

const L = 'js/codex64.js';
const MUTATIONS = [
  ['By the glass left closed', L, "    try { if (held && held.expanded && !v64Own(held.expanded, 'kind:glass')) held.expanded['kind:glass'] = true; } catch (e) { }", "", 'a glass line in one tap'],
  ['the ten left below the fold', L, "  table.parentNode.insertBefore(strip.firstChild, table);", "  card.appendChild(strip.firstChild);", 'a glass line in one tap'],
  ['no Dishes chip', L, "    for (var i = 0; i < V48_ROOMS.length; i++) if (V48_ROOMS[i] && V48_ROOMS[i][0] === 'housestudies') { V48_ROOMS[i] = ['housedishes', v64W('dishesTab')]; return; }\n    V48_ROOMS.splice(1, 0, ['housedishes', v64W('dishesTab')]);", "    return;", 'a dish\'s glass and bottles in two taps'],
  ['the search blind to dishes', L, "      if (st && v64Str(st.q)) html = v64LadderHtml(st.q) + html;", "", 'or a typed word'],
  ['a ceiling that leaves the bottles shut', L, "      if (st && st.v64ceil) html = html.replace(", "      if (false) html = html.replace(", 'a bottle under a figure in two taps'],
  ['Next to it behind a fold', L, "  if (nb.down || nb.up) {", "  if (false) {", 'the next bottle up or down'],
  ['a page error', L, "  try { if (view === 'brennans') v64Brennans(root); } catch (e) { }", "  if (view === 'brennans') setTimeout(function () { throw new Error('planted'); }, 0);", 'no page error on the walk']
];

(async () => {
  const shipped = await run({});
  let failed = 0;
  shipped.forEach((r) => { console.log((r.pass ? '  ok    ' : '  FAIL  ') + r.name + (r.pass ? '' : '  :: ' + r.detail)); if (!r.pass) failed++; });
  console.log('');
  console.log('--- the mutations (the floor) ---');
  let caught = 0;
  const covered = new Set();
  for (const [what, rel, from, to, name] of MUTATIONS) {
    const orig = fs.readFileSync(path.join(root, rel), 'utf8');
    if (orig.indexOf(from) < 0) { console.log('  FAIL  ' + what + ': its text is not in ' + rel); failed++; continue; }
    let res;
    try { res = await run({ [rel]: orig.split(from).join(to) }); }
    catch (e) { res = [{ name: 'the run', pass: false, detail: e.message }]; }
    const hit = res.filter((r) => !r.pass && r.name.indexOf(name) === 0);
    if (hit.length) { caught++; covered.add(name); console.log('  ok    ' + what + ': caught by "' + hit[0].name + '"'); }
    else { failed++; console.log('  FAIL  ' + what + ': not caught by a check named "' + name + '"'); }
  }
  const bare = shipped.map((r) => r.name).filter((n) => ![...covered].some((c) => n.indexOf(c) === 0));
  if (bare.length) { failed++; console.log('  FAIL  a check no mutation catches: ' + bare.join(' | ')); }
  console.log('');
  console.log('check-floor: ' + shipped.filter((r) => r.pass).length + ' of ' + shipped.length + ' checks, ' + caught + ' of ' + MUTATIONS.length + ' mutations caught by name' + (failed ? ', ' + failed + ' FAILED' : ''));
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
