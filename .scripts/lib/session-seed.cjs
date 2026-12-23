/* A seeded device for the chained session (codex73, 23 December 2026), read by check-session and check-codex73.

   seed(page) writes, through the stores' own functions where they have one, an item due in every schedule the
   session reads (three questions of the level at Village, a Court question, a Court row card and a service card,
   two wines of the house, a card of the Grapes, the producers and the Champagne houses), and one Village question of
   the Cocktails subject due but never answered (so the session's new part, from that subject, would deal it a
   second time were the pool not one); it drops the day's ledger and reloads, so nothing seeded reads as met today.
   entry(page, item) the store entry an item of the session is graded into, as text, read from localStorage where the
   store lives there and from the main record (codexStats) otherwise, so a grade that is only in memory reads as
   nothing written. */
'use strict';

async function reload(page) {
  await page.reload();
  await page.waitForFunction(() => typeof V32 !== 'undefined' && V32.booted && typeof v32HasHouse === 'function' && v32HasHouse(), null, { timeout: 60000 });
  await page.evaluate(() => Promise.resolve(typeof V27_BOOT_PACK !== 'undefined' ? V27_BOOT_PACK : null).then(() => 1, () => 1));
  await page.waitForTimeout(250);
}

async function seed(page) {
  const out = await page.evaluate(() => {
    const past = '2001-01-01', o = { level: [], court: '', dup: '', row: '', svc: '', house: [], cards: [] };
    const bank = QUESTIONS.filter((q) => q.cat && !/cocktail/i.test(q.cat));
    bank.slice(0, 3).forEach((q) => { const k = qKey(q); ST.srs[k] = { ef: 2.5, iv: 1, n: 1, due: past }; ST.q[k] = { c: 1, w: 0, s: 1 }; o.level.push(q.id); });
    const ck = CODEX_SYLLABUS.subjects.find((s) => s.id === 'cocktails');
    const dq = LEVELS.certified.bank.find((q) => ck.questions.indexOf(q.id) >= 0);
    v63ExplicitKeys([dq]);
    ST.srs[qKey(dq)] = { ef: 2.5, iv: 1, n: 1, due: past }; delete ST.q[qKey(dq)]; o.dup = dq.id;
    const by = v63CourtQs(), cid = Object.keys(by).find((id) => ck.court.indexOf(id) < 0);
    ST.xsrs = ST.xsrs || {};
    ST.xsrs['q:' + cid] = { n: 1, iv: 1, ef: 2.5, due: past }; o.court = cid;
    const row = CODEX_SYLLABUS.subjects.find((s) => s.id === 'viticulture').cards[0][0];
    ST.xsrs['r:' + row] = { n: 1, iv: 1, ef: 2.5, due: past }; o.row = row;
    const svc = v39ServiceCards()[0].id;
    ST.xsrs['s:' + svc] = { n: 1, iv: 1, ef: 2.5, due: past }; o.svc = svc;
    ST.hsrs = ST.hsrs || {};
    v65Wines(v28House()).slice(0, 2).forEach((w) => { ST.hsrs[w.id] = { r: 1, due: past, day: past }; o.house.push(w.id); });
    stSave();
    [['v57', v57CardBook, v57Sched, v57Key], ['v58', v58CardBook, v58Sched, v58Key], ['v59', v59CardBook, v59Sched, v59Key]].forEach(([n, book, sched, key]) => {
      const c = book().list[0];
      sched('c', c.id, true);
      const rec = JSON.parse(localStorage.getItem(key()));
      rec.c[c.id].due = past;
      localStorage.setItem(key(), JSON.stringify(rec));
      o.cards.push(c.kind + ':' + c.id);
    });
    localStorage.removeItem('oot-codex-today-v1');
    return o;
  });
  await reload(page);
  return out;
}

/* the store an item is graded into, read where it lives; defined in the page once (window.__v73entry) */
const ENTRY = function (it) {
  const st = JSON.parse(localStorage.getItem('codexStats') || '{}');
  const j = (x) => (x == null ? '' : JSON.stringify(x));
  const ls = (key, id) => { try { return j((JSON.parse(localStorage.getItem(key)) || {}).c[id]); } catch (e) { return ''; } };
  if (it.t === 'q') return j((st.q || {})[it.key]);
  if (it.t === 'pour' || it.t === 'aloud') return j((st.hmarks || {})['say:' + it.id]);
  const c = it.c;
  if (c.kind === 'house') return j((st.hsrs || {})[c.id]);
  if (c.kind === 'service') return j((st.xsrs || {})['s:' + c.id]);
  if (c.kind === 'region' && c.id.indexOf('cms:') === 0) return j((st.xsrs || {})['r:' + c.id]);
  if (c.kind === 'region') return ls(v56Key(), c.id);
  if (c.kind === 'gtable') return ls(v57Key(), c.id);
  if (c.kind === 'flag') return ls(v58Key(), c.id);
  if (c.kind === 'champ') return ls(v59Key(), c.id);
  return '';
};
/* the item showing, in the shape ENTRY reads */
const SHAPE = function () {
  const it = v73Item(V73.run);
  if (!it) return null;
  const part = V73.run.parts[V73.run.pi].key;
  if (it.t === 'q') return { t: 'q', id: it.q.id, key: v73Key(it.q), sa: !(Array.isArray(it.q.opts) && it.q.opts.length), part };
  if (it.t === 'card') return { t: 'card', c: { kind: it.c.kind, id: it.c.id }, id: it.c.id, part };
  return { t: it.t, id: it.t === 'aloud' ? it.wine : it.id, part };
};
/* defines the readers in the page and spies on the session's one move: each move notes the entry of the item it
   leaves, read from the store at that moment */
async function arm(page) {
  await page.evaluate(([e, s]) => {
    window.__v73entry = Function('return (' + e + ')')();
    window.__v73shape = Function('return (' + s + ')')();
    window.__v73moves = [];
    if (!v73Move.__spy) { const g = v73Move; v73Move = function (run) { try { const sh = window.__v73shape(); window.__v73moves.push({ it: sh, at: sh ? window.__v73entry(sh) : '' }); } catch (x) { } return g.apply(this, arguments); }; v73Move.__spy = 1; }
  }, [ENTRY.toString(), SHAPE.toString()]);
}
function entry(page, item) { return page.evaluate((it) => window.__v73entry(it), item); }

function showing(page) { return page.evaluate(() => window.__v73shape()); }

/* one tap that grades the item showing, through the sheet's own buttons; the next tap moves on where it is a separate one */
async function grade(page, it, good) {
  await page.evaluate(([t, good]) => {
    const b = (id) => { const e = document.getElementById(id); if (e) e.click(); return !!e; };
    if (t.t === 'q') {
      if (t.sa) { const i = document.getElementById('v73-sa'); i.value = good ? String(v73Item(V73.run).q.ans || '') : 'no idea'; b('v73-check'); }
      else { const q = v73Item(V73.run).q; document.querySelector('#v73-item [data-v73="opt"][data-i="' + (good ? q.a : (q.a + 1) % q.opts.length) + '"]').click(); }
      return;
    }
    b('v73-show');
    if (t.t === 'card') b(good ? 'v73-got' : 'v73-miss'); else b(good ? 'v73-said' : 'v73-again');
  }, [it, good]);
}
async function next(page, it) { if (it.t === 'q') await page.evaluate(() => { const e = document.getElementById('v73-next'); if (e) e.click(); }); }

module.exports = { seed, reload, arm, entry, showing, grade, next };
