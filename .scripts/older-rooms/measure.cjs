/* measure: which older rooms only repeat a newer one (codex90, Older rooms). Read only.

   node .scripts/older-rooms/measure.cjs [Codex root]
   OOT_SHARED names the shared folder; PLAYWRIGHT_MODULE or the playwright the machine resolves drives a headless
   chromium at 390 by 844 with service workers blocked (.scripts/lib/device.cjs). Prints the measure as JSON; the
   numbers in MEASURE.md are this script's. check-codex90 reads measure(page) from here and holds a folded room to it.

   THE RULE. A row's facts are the words of four letters or more in its fields (a stop list aside). A row repeats a
   newer room when the newer room's drawn text, or the newer record, holds at least COVER of those words. A room
   folds only when every row repeats; a room with one row under COVER holds a fact nowhere else and stays. */
'use strict';
const path = require('node:path');

const COVER = 0.75;
const STOP = ['with', 'from', 'that', 'this', 'then', 'into', 'over', 'each', 'only', 'more', 'most', 'their', 'both', 'when', 'than', 'they', 'what', 'where', 'which', 'once', 'here', 'there', 'just', 'also', 'very', 'some', 'many', 'much', 'such', 'other', 'every', 'have', 'been', 'were', 'will', 'would', 'before', 'after', 'under', 'above', 'ready'];

/* the words of a text, folded */
function words(s) {
  let t = String(s || '').toLowerCase();
  try { t = t.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { }
  return (t.match(/[a-z]{4,}/g) || []).filter((w) => STOP.indexOf(w) < 0);
}
function fold(s) { return words(s).join(' '); }
function cover(fields, hay) {
  const ws = [];
  fields.forEach((f) => words(f).forEach((w) => ws.push(w)));
  const h = ' ' + fold(hay) + ' ';
  const found = (w) => h.indexOf(' ' + w) >= 0;
  const missing = ws.filter((w) => !found(w)), held = ws.filter(found);
  return { n: ws.length, missing, cover: ws.length ? held.length / ws.length : 1 };
}

async function measure(page) {
  const wait = (ms) => page.waitForTimeout(ms);
  const text = () => page.evaluate(() => { const m = document.querySelector('main') || document.body; m.querySelectorAll('details').forEach((d) => { d.open = true; }); return m.innerText; });
  const out = { cover: COVER };

  /* the Terroir Atlas: its region pages (codex39) and the map sheets' guides (codex31) are the newer rooms */
  const rows = await page.evaluate(() => {
    const ix = typeof v39Index === 'function' ? v39Index() : null, o = [];
    (typeof TERROIR !== 'undefined' ? TERROIR : []).forEach((c) => (c.regions || []).forEach((r) => o.push({ country: c.country, r: r.r, cl: r.cl, so: r.so, note: r.note, slug: ix && ix.terroir ? (ix.terroir[v39Fold(r.r)] || '') : '' })));
    return o;
  });
  const regionText = {};
  for (const slug of [...new Set(rows.map((r) => r.slug).filter(Boolean))]) {
    await page.evaluate((s) => v32Go({ view: 'region', arg: s }, 'push'), slug);
    await wait(150);
    regionText[slug] = await page.evaluate(() => (typeof S !== 'undefined' && S.view === 'region')) ? await text() : '';
  }
  const sheets = await page.evaluate(() => (typeof MAP_SHEETS !== 'undefined' ? MAP_SHEETS : []).map((s) => s.id));
  let sheetText = '';
  for (const id of sheets) {
    await page.evaluate(() => v32Go({ view: 'worldmap', arg: '' }, 'push'));
    await wait(120);
    const opened = await page.evaluate((s) => { const b = document.getElementById('v55-sheet-' + s); if (!b) return false; b.click(); return true; }, id);
    await wait(200);
    if (opened) sheetText += '\n' + await text();
  }
  out.terroir = rows.map((r) => {
    const c = cover([r.cl, r.so, r.note], (regionText[r.slug] || '') + '\n' + sheetText);
    return { r: r.r, country: r.country, slug: r.slug, region: !!regionText[r.slug], n: c.n, cover: Math.round(c.cover * 100) / 100, missing: c.missing, verbatim: { cl: sheetText.indexOf(r.cl) >= 0, note: sheetText.indexOf(r.note) >= 0 } };
  });
  out.terroirRows = rows.length;
  out.terroirCountries = new Set(rows.map((r) => r.country)).size;
  out.terroirRepeats = out.terroir.filter((x) => x.region && x.cover >= COVER).length;

  /* the old Producer Codex: the Producers room's own record (WINE_PRODUCERS through codex16's corpus) is the newer home */
  out.producers = await page.evaluate(() => {
    const o = [];
    const corpus = typeof prodCorpus === 'function' ? prodCorpus() : [];
    const by = {};
    corpus.forEach((r) => { [prodSlug(r.p), prodSlugBare(r.p)].forEach((k) => { (by[k] = by[k] || []).push(r); }); });
    (typeof PRODUCERS !== 'undefined' ? PRODUCERS : []).forEach((c) => (c.rows || []).forEach((row) => {
      let hit = by[prodSlug(row.p)] || by[prodSlugBare(row.p)] || [];
      const alias = (typeof PROD_LEGACY_ALIASES !== 'undefined' && PROD_LEGACY_ALIASES) ? PROD_LEGACY_ALIASES[prodSlug(row.p)] : '';
      if (!hit.length && alias) hit = corpus.filter((r) => r.id === alias);
      if (!hit.length) { const w = prodWords(row.p); if (w.length > 3) hit = corpus.filter((r) => prodWords(r.p).indexOf(w) >= 0); }
      o.push({ p: row.p, group: c.country, r: row.r, w: row.w, t: row.t, legacy: hit.some((r) => String(r.id || '').indexOf('legacy') >= 0 || r.legacy), ids: hit.map((r) => r.id), hay: hit.map((r) => JSON.stringify(r)).join('\n') });
    }));
    return { rows: o, corpus: corpus.length, legacy: corpus.filter((r) => !(WINE_PRODUCERS || []).some((w) => w.id === r.id)).length };
  });
  out.producerRows = out.producers.rows.map((x) => {
    const c = cover([x.r, x.w, x.t], x.hay);
    return { p: x.p, group: x.group, ids: x.ids, n: c.n, cover: Math.round(c.cover * 100) / 100, missing: c.missing };
  });
  out.producerGroups = new Set(out.producers.rows.map((x) => x.group)).size;
  out.producerMatched = out.producerRows.filter((x) => x.ids.length).length;
  out.producerRepeats = out.producerRows.filter((x) => x.ids.length && x.cover >= COVER).length;
  out.producerLegacy = out.producers.legacy;
  out.producerCorpus = out.producers.corpus;
  delete out.producers;

  /* the map tables: each one's live readers and its rows against the field atlas and the region pages */
  out.maps = await page.evaluate(() => {
    const own = typeof MAP_OWN_REGIONS !== 'undefined' ? MAP_OWN_REGIONS : {};
    const regs = (typeof v39Regions === 'function' ? v39Regions() : []).map((a) => v39Fold(a.name));
    const fa = ((typeof FIELD_ATLAS !== 'undefined' && FIELD_ATLAS.maps) || []).map((m) => v39Fold(m.title));
    const inAny = (n) => { const f = v39Fold(n).replace(/ \(.*$/, ''); return regs.some((x) => x.indexOf(f) >= 0 || f.indexOf(x) >= 0) && fa.some((x) => x.indexOf(f) >= 0 || f.indexOf(x) >= 0); };
    const ownRows = [].concat(...Object.keys(own).map((k) => own[k]));
    return {
      MAP_OWN_REGIONS: { rows: ownRows.length, inAtlas: ownRows.filter((r) => inAny(r.n)).length },
      MAP_REGION_TERROIR: { rows: Object.keys(typeof MAP_REGION_TERROIR !== 'undefined' ? MAP_REGION_TERROIR : {}).length },
      MAP_REGION_SEC: { rows: Object.keys(typeof MAP_REGION_SEC !== 'undefined' ? MAP_REGION_SEC : {}).length },
      MAP_ORPHANS: { rows: (typeof MAP_ORPHANS !== 'undefined' ? MAP_ORPHANS : []).length },
      MAP_SHEETS: { rows: (typeof MAP_SHEETS !== 'undefined' ? MAP_SHEETS : []).length },
      MAP_GROUPS: { rows: (typeof MAP_GROUPS !== 'undefined' ? MAP_GROUPS : []).length },
      fieldMaps: fa.length,
      sheetGuide: typeof mapRegions === 'function' ? (MAP_SHEETS || []).reduce((t, s) => t + mapRegions(s.id).length, 0) : 0
    };
  });

  /* #/practise: the address and the doors of the room it opens, against the doors of the other main rooms */
  const rooms = ['worldmap', 'grapes', 'brennans', 'cms', 'library', 'home', 'more', 'quizzes'];
  const doorsOf = () => page.evaluate(() => [...document.querySelectorAll('main [data-deck],main [data-go],main [data-v32]')].map((n) => (n.getAttribute('data-deck') ? 'deck:' + n.getAttribute('data-deck') : n.getAttribute('data-go') ? 'go:' + n.getAttribute('data-go') : 'v32:' + n.getAttribute('data-v32'))));
  await page.evaluate(() => { location.hash = '#/practise'; });
  await wait(400);
  const at = await page.evaluate(() => ({ view: S.view, title: ((document.querySelector('main h2') || {}).textContent || '').trim() }));
  const mine = [...new Set(await doorsOf())];
  const others = new Set();
  for (const v of rooms) { await page.evaluate((x) => v32Go({ view: x, arg: '' }, 'push'), v); await wait(200); (await doorsOf()).forEach((d) => others.add(d)); }
  out.practise = { opens: at.view, title: at.title, doors: mine.length, elsewhere: mine.filter((d) => others.has(d)).length, only: mine.filter((d) => !others.has(d)).length };
  await page.evaluate(() => v32Go({ view: 'home', arg: '' }, 'push'));
  return out;
}

module.exports = { measure, cover, words, COVER };

if (require.main === module) {
  (async () => {
    const D = require(path.join(__dirname, '..', 'lib', 'device.cjs'));
    const root = path.resolve(process.argv[2] || path.join(__dirname, '..', '..'));
    const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
    const browser = await D.loadPlaywright().chromium.launch({ headless: true });
    const errors = [];
    try {
      const A = await D.device(browser, { root, shared, errors });
      const m = await measure(A.page);
      m.errors = errors;
      console.log(JSON.stringify(m, null, 1));
    } finally { await browser.close(); }
  })().catch((e) => { console.error(e); process.exit(1); });
}
