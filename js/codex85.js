/* ================== CODEX LXXXV: COMPARE PAIRS AND TWINS ==================

   The review's wave 7h. Loaded after codex84.js and before boot.js, with its
   two data files loaded just before it: js/data-compare-pairs.js
   (COMPARE_PAIRS, built by .scripts/compare-pairs/build-compare-pairs.cjs
   from .scripts/compare-pairs/pairs.json and the wine list) and
   js/data-twins.js (TWINS, built by .scripts/twins/build-twins.cjs from
   .scripts/twins/facts.json). It edits no earlier layer and no data body;
   every wrapper is typeof guarded and outermost, and the layer declares with
   var and function only. Every string it shows lives in V85_WORDS (read by
   v85W); its CSS lives in its own v85-style element.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. COMPARE PAIRS. On codex56's Compare (#/v/v56compare, arg "a~b"):
      a. a Pairs list of the thirty (#v85-pairs), the pairs a guest at the
         restaurant is likeliest to ask about, busiest first, each a door to
         its compare, beside the free chooser, which stays;
      b. a curated pair (either way round) draws, above codex56's side by
         side, which stays: its lines on what separates the two, its guest
         line, and each side's "n on our list" (#v85-pair): the wine list's
         current rows alone (the list file's entries, never its past), the
         count a door that opens the rows, a row with a floor card a door to
         that card, as codex69's list does;
      c. a Compare with door on each region page (#v85-with): its pairs, and
         the free chooser from that region;
      d. Find answers "compare" and "versus" with the pairs (#v85-find), the
         ones naming the regions asked for first.
   2. THE BURY. A TWINS fact is one fact asked by more than one question
      across the banks. Answering any member (statRecord, wherever it is
      answered) writes the fact's day (the device's local date) and the
      member answered in a small named store, carried in the backup. For the
      rest of that day the fact's other members are held back from every deal
      that draws from a pool larger than it deals: the chained session (the
      questions due and something new), the quick quiz, Review, the daily
      round, endless and the other core rounds, The guest says and the subject
      deck (codex84's), Test me and the three before a chapter (codex73's),
      the Atlas and Court rounds due, the thread drill and a drill of several
      regions. A deal that is a fixed whole set (a region drill of one region,
      a mock, an exam, every other drill of a whole section) keeps its size:
      the held twin is moved to the end and marked Asked today. No grade
      changes, nothing is lost, and the next day the twin is dealt as before.

   THE STORE. localStorage V85_SLOT (oot-codex-twins-v1, through the profile's
   key): { <fact id>: { day: 'YYYY-MM-DD', by: [<member id answered>] } }, only
   today's facts kept. It is one of codex63's carried slots, so the backup
   carries it and an import joins it (a later day wins; the same day's members
   are joined). The stored level is never moved; a past wine is never drawn. */

var V85_WORDS = {
  pairsH: 'Pairs',
  pairsLine: 'Thirty pairs a guest is likely to ask about, from the busiest sections of our list, each with what separates them.',
  pairRow: '{a} and {b}',
  pairRowLine: '{m} and {n} on our list',
  pairH: 'What separates them',
  about_grape: 'Grape',
  about_climate: 'Climate',
  about_soil: 'Soil',
  about_law: 'Law',
  about_style: 'Style',
  'about_guest hears': 'What the guest hears',
  guestH: 'At the table',
  sidesH: 'On our list',
  sideN: '{name}: {n} on our list',
  sideN1: '{name}: 1 on our list',
  sideWait: '{name}: reading the list',
  sideNone: '{name}: the list could not be read here',
  rowCard: 'Open the card',
  more: 'Show {n} more',
  withH: 'Compare with',
  withFree: 'Another region',
  findH: 'Compare',
  findLine: 'What separates them',
  findAll: 'Every pair',
  asked: 'Asked today: a question on the same fact was answered earlier today, so this one comes last.'
};
function v85W(key, vars) {
  var s = Object.prototype.hasOwnProperty.call(V85_WORDS, key) ? V85_WORDS[key] : '';
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v85Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v85Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v85List(a) { return Array.isArray(a) ? a : []; }
function v85Str(s) { return typeof s === 'string' ? s.trim() : ''; }
function v85Doc() { try { return (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') ? document : null; } catch (e) { return null; } }
function v85Try(fn, dflt) { try { var v = fn(); return v == null ? dflt : v; } catch (e) { return dflt; } }
function v85Fold(s) { var x = String(s || '').toLowerCase(); try { x = x.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { } return x.replace(/[\u2018\u2019'`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
var V85_ROWS = 40;
var V85 = { next: '', dealing: 0, shown: {}, idx: null, idxOf: null, cards: null };

/* =========== 1. the pairs =========== */

function v85Data() { return (typeof COMPARE_PAIRS !== 'undefined' && COMPARE_PAIRS && Array.isArray(COMPARE_PAIRS.pairs)) ? COMPARE_PAIRS : null; }
function v85Region(slug) { return v85Try(function () { return (typeof v39Find === 'function') ? v39Find(slug) : null; }, null); }
function v85Name(slug) { var r = v85Region(slug); return r && v85Str(r.name) ? v85Str(r.name) : String(slug || ''); }
function v85Pairs() {
  var d = v85Data();
  if (!d) return [];
  return d.pairs.filter(function (p) { return p && p.a && p.b && p.a !== p.b && v85List(p.lines).length && v85Region(p.a) && v85Region(p.b); });
}
function v85PairFor(arg) {
  var parts = String(arg || '').split('~');
  if (parts.length !== 2) return null;
  var a = v85Region(parts[0]), b = v85Region(parts[1]);
  if (!a || !b) return null;
  var hit = null;
  v85Pairs().forEach(function (p) { if (!hit && ((p.a === a.slug && p.b === b.slug) || (p.a === b.slug && p.b === a.slug))) hit = p; });
  return hit;
}
function v85Numbers(slug) { var d = v85Data(); return d && d.rows && v85Own(d.rows, slug) ? v85List(d.rows[slug]) : []; }

/* the list's current rows: codex29's read of the list file, entries alone */
function v85ListState() { return (typeof V29_LIST !== 'undefined' && V29_LIST) ? V29_LIST : null; }
function v85ListRead() {
  var L = v85ListState();
  if (!L || typeof v29Load !== 'function' || typeof v28House !== 'function') return;
  var h = v85Try(function () { return v28House(); }, null);
  var url = v85Try(function () { return v29ListUrl(h); }, '');
  if (!h || !url) return;
  if (L.url === url && (L.status === 'ready' || L.status === 'loading' || L.status === 'none' || L.status === 'failed')) return;
  v85Try(function () {
    return v29Load(h).then(function () {
      try { if (typeof S !== 'undefined' && S && S.view === 'v56compare') { if (typeof V32 !== 'undefined' && V32) V32.pend = 'replace'; render(); } } catch (e) { }
    });
  }, null);
}
function v85Rows(slug) {
  var L = v85ListState();
  if (!L || L.status !== 'ready') return null;
  var want = {};
  v85Numbers(slug).forEach(function (n) { want[n] = 1; });
  return v85List(L.rows).filter(function (r) { return r && v85Own(want, r.n); });
}
/* the floor's current wines by id, read once per house */
function v85Wine(id) {
  if (!id) return null;
  var h = v85Try(function () { return v28House(); }, null);
  var ws = v85Try(function () { return v28Wines(h); }, []);
  if (!V85.cards || V85.cards.h !== h || V85.cards.n !== ws.length) {
    var map = {};
    ws.forEach(function (w) {
      if (!w || !w.id) return;
      var past = v85Try(function () { return (typeof v60IsPast === 'function') ? !!v60IsPast(w) : /^\s*Past /.test(String(w.section || '')); }, false);
      if (!past) map[w.id] = w;
    });
    V85.cards = { h: h, n: ws.length, map: map };
  }
  return v85Own(V85.cards.map, id) ? V85.cards.map[id] : null;
}
function v85RowHtml(r) {
  var name = v85Str(r.name) + (v85Str(r.vintage) ? ' ' + v85Str(r.vintage) : '');
  var line = v85Str(r.place);
  var w = v85Wine(r.card);
  if (w) return '<li><button class="v25row" type="button" data-v39="wine" data-id="' + v85Esc(w.id) + '" data-v85row="' + v85Esc(r.n) + '"><span class="v25row-name">' + v85Esc(name) + '</span><span class="v25row-line">' + v85Esc(line + ' · ' + v85W('rowCard')) + '</span></button></li>';
  return '<li class="v85-row" data-v85row="' + v85Esc(r.n) + '"><span class="v25row-name">' + v85Esc(name) + '</span><span class="v25row-line">' + v85Esc(line) + '</span></li>';
}
function v85RowsHtml(slug, rows) {
  var shown = Math.max(V85_ROWS, Number(V85.shown[slug]) || 0);
  var html = '<ul class="v25rows v32rows v85-rows">' + rows.slice(0, shown).map(v85RowHtml).join('') + '</ul>';
  if (rows.length > shown) html += '<div class="v28-btnrow"><button type="button" class="btn ghost" data-v85="more" data-slug="' + v85Esc(slug) + '">' + v85Esc(v85W('more', { n: Math.min(V85_ROWS, rows.length-shown) })) + '</button></div>';
  return html;
}
function v85SideHtml(slug, side) {
  var name = v85Name(slug), rows = v85Rows(slug), L = v85ListState();
  if (!rows) {
    var key = (L && (L.status === 'failed' || L.status === 'none')) ? 'sideNone' : 'sideWait';
    return '<p class="v85-side v85-wait" id="v85-side-' + side + '" data-slug="' + v85Esc(slug) + '">' + v85Esc(v85W(key, { name: name })) + '</p>';
  }
  var n = rows.length;
  /* the rows with a floor card first, each a door to it; then the rest in the list's order */
  rows = rows.filter(function (r) { return !!v85Wine(r.card); }).concat(rows.filter(function (r) { return !v85Wine(r.card); }));
  return '<details class="v28-q v85-side" id="v85-side-' + side + '" data-slug="' + v85Esc(slug) + '" data-n="' + n + '"' + (V85.shown[slug] ? ' open' : '') + '><summary>' + v85Esc(n === 1 ? v85W('sideN1', { name: name }) : v85W('sideN', { name: name, n: n })) + '</summary>'
    + v85RowsHtml(slug, rows) + '</details>';
}
function v85PairHtml(p) {
  var html = '<section class="card v85-pair" id="v85-pair" data-key="' + v85Esc(p.key || (p.a + '~' + p.b)) + '"><h3 class="secgroup">' + v85Esc(v85W('pairH')) + '</h3><ul class="v85-lines">';
  v85List(p.lines).forEach(function (l) {
    if (!l || !v85Str(l.text)) return;
    html += '<li data-about="' + v85Esc(l.about) + '"><b>' + v85Esc(v85W('about_' + l.about) || l.about) + '</b> ' + v85Esc(v85Str(l.text)) + '</li>';
  });
  html += '</ul>';
  var g = p.guest || {};
  if (v85Str(g.ask) && v85Str(g.answer)) html += '<div class="v85-guest" id="v85-guest"><h4>' + v85Esc(v85W('guestH')) + '</h4><p class="v85-ask">' + v85Esc(v85Str(g.ask)) + '</p><p class="v85-answer">' + v85Esc(v85Str(g.answer)) + '</p></div>';
  html += '<div class="v85-sides"><h4>' + v85Esc(v85W('sidesH')) + '</h4>' + v85SideHtml(p.a, 'a') + v85SideHtml(p.b, 'b') + '</div>';
  return html + '</section>';
}
function v85PairsHtml(open) {
  var list = v85Pairs();
  if (!list.length) return '';
  var rows = list.map(function (p) {
    return '<li><button type="button" class="v25row" data-v85="pair" data-key="' + v85Esc(p.a + '~' + p.b) + '"><span class="v25row-name">' + v85Esc(v85W('pairRow', { a: v85Name(p.a), b: v85Name(p.b) })) + '</span><span class="v25row-line">'
      + v85Esc(v85W('pairRowLine', { m: v85Numbers(p.a).length, n: v85Numbers(p.b).length })) + '</span></button></li>';
  }).join('');
  return '<details class="v28-q v85-pairs" id="v85-pairs" data-n="' + list.length + '"' + (open ? ' open' : '') + '><summary>' + v85Esc(v85W('pairsH')) + '</summary><p class="v32-line">' + v85Esc(v85W('pairsLine')) + '</p><ul class="v25rows v32rows">' + rows + '</ul></details>';
}
if (typeof v56CmpHtml === 'function') {
  var _v85CmpHtml = v56CmpHtml;
  v56CmpHtml = function (arg) {
    var html = String(_v85CmpHtml.apply(this, arguments) || '');
    try {
      var p = v85PairFor(arg);
      if (p) v85ListRead();
      var add = v85PairsHtml(!p) + (p ? v85PairHtml(p) : '');
      var go = html.indexOf('id="v56-cmpgo"');
      var end = go < 0 ? -1 : html.indexOf('</button></div></div>', go);
      if (add && end >= 0) { end += '</button></div></div>'.length; html = html.slice(0, end) + add + html.slice(end); }
    } catch (e) { }
    return html;
  };
}

/* the region page's Compare with */
function v85WithHtml(slug) {
  var mine = v85Pairs().filter(function (p) { return p.a === slug || p.b === slug; });
  var btn = function (key, label) { return '<button type="button" class="btn ghost v85-door" data-v85="pair" data-key="' + v85Esc(key) + '">' + v85Esc(label) + '</button>'; };
  var html = mine.map(function (p) { var o = p.a === slug ? p.b : p.a; return btn(slug + '~' + o, v85Name(o)); }).join('');
  /* the free chooser from this region: its first pair's partner, else codex56's own default (the region last open) */
  var free = mine.length ? slug + '~' + (mine[0].a === slug ? mine[0].b : mine[0].a) : '';
  html += '<button type="button" class="btn ghost v85-door" data-v85="free" data-key="' + v85Esc(free) + '">' + v85Esc(v85W('withFree')) + '</button>';
  return '<nav class="v85-with" id="v85-with" aria-label="' + v85Esc(v85W('withH')) + '"><span class="v85-withh">' + v85Esc(v85W('withH')) + '</span>' + html + '</nav>';
}
function v85RegionPage(root) {
  var doc = v85Doc();
  var page = root ? root.querySelector('.v39-article') : null;
  if (!doc || !page || page.querySelector('#v85-with')) return;
  var slug = v85Try(function () { return v32Arg('region'); }, '');
  if (!slug || !v85Region(slug)) return;
  var head = page.querySelector('.viewhead');
  if (!head) return;
  var box = doc.createElement('div');
  box.innerHTML = v85WithHtml(slug);
  var nav = box.firstChild;
  /* in the head, under codex69's "n on our list", so codex69's sticky chips never cover it */
  head.appendChild(nav);
}

/* Find: "compare" and "versus" */
var V85_FIND = /(^| )(compare|compared|comparing|comparison|versus|vs)( |$)/;
function v85FindHtml(q) {
  var f = v85Fold(q);
  if (!V85_FIND.test(f)) return '';
  var padded = ' ' + f + ' ';
  var named = function (slug) {
    var r = v85Region(slug);
    return [r ? r.name : '', slug.replace(/-/g, ' ')].concat(r ? String(r.name || '').split(/[&,\/]| and /) : []).some(function (x) { var n = v85Fold(x); return n.length >= 4 && padded.indexOf(' ' + n + ' ') >= 0; });
  };
  var scored = v85Pairs().map(function (p, i) { return { p: p, i: i, s: (named(p.a) ? 1 : 0) + (named(p.b) ? 1 : 0) }; });
  var top = scored.reduce(function (m, x) { return Math.max(m, x.s); }, 0);
  var list = scored.filter(function (x) { return x.s === top || (top === 2 && x.s === 1); }).sort(function (x, y) { return y.s-x.s || x.i-y.i; });
  if (!list.length) return '';
  var hits = list.map(function (x) {
    return '<li><button type="button" class="secbtn" data-v85="pair" data-key="' + v85Esc(x.p.a + '~' + x.p.b) + '"><span>' + v85Esc(v85W('pairRow', { a: v85Name(x.p.a), b: v85Name(x.p.b) })) + '</span><span class="n">' + v85Esc(v85W('findLine')) + '</span></button></li>';
  }).join('');
  if (top) hits += '<li><button type="button" class="secbtn" data-v85="all"><span>' + v85Esc(v85W('findAll')) + '</span><span class="n">' + v85Esc(v85W('findH')) + '</span></button></li>';
  return '<section class="v85-find" id="v85-find"><h3 class="secgroup">' + v85Esc(v85W('findH')) + '</h3><ul class="v32hits">' + hits + '</ul></section>';
}
if (typeof v32SearchResults === 'function') {
  var _v85SearchResults = v32SearchResults;
  v32SearchResults = function (q) {
    var html = _v85SearchResults.apply(this, arguments);
    try { var add = v85FindHtml(q); if (add) html = add + (html || ''); } catch (e) { }
    return html;
  };
}

/* =========== 2. the bury =========== */

var V85_SLOT = 'oot-codex-twins-v1';
if (typeof V63_STORE !== 'undefined' && V63_STORE && V63_STORE.carried && typeof V63_STORE.carried === 'object') V63_STORE.carried[V85_SLOT] = 'the twin facts answered today';
function v85Day() { var d = new Date(); var p = function (n) { return (n < 10 ? '0' : '') + n; }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
function v85Twins() { return (typeof TWINS !== 'undefined' && Array.isArray(TWINS)) ? TWINS : []; }
function v85Bare(id) { var k = String(id || ''); return k.indexOf('|') > -1 ? k.slice(k.lastIndexOf('|') + 1) : k; }
/* question id to its facts, built once per TWINS */
function v85Index() {
  var t = v85Twins();
  if (V85.idxOf === t && V85.idx && V85.idx.n === t.length) return V85.idx.by;
  var by = {};
  t.forEach(function (f) { if (f && f.id) v85List(f.members).forEach(function (m) { (by[m] = by[m] || []).push(f.id); }); });
  V85.idxOf = t; V85.idx = { n: t.length, by: by };
  return by;
}
function v85Read() {
  var v = v85Try(function () {
    if (typeof v63Read === 'function') return v63Read(V85_SLOT);
    var raw = localStorage.getItem(V85_SLOT);
    return raw == null ? null : JSON.parse(raw);
  }, null);
  return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
}
function v85Write(o) {
  try {
    if (typeof v63Write === 'function') v63Write(V85_SLOT, o);
    else localStorage.setItem(V85_SLOT, JSON.stringify(o));
  } catch (e) { }
}
/* held back today: one of its facts answered today by another member */
function v85Buried(q) {
  var id = v85Bare(q && q.id);
  var idx = v85Index();
  if (!id || !v85Own(idx, id)) return false;
  var st = v85Read(), day = v85Day();
  return idx[id].some(function (f) { var r = st[f]; return !!(r && r.day === day && v85List(r.by).indexOf(id) < 0); });
}
function v85Note(q) {
  var id = v85Bare(q && q.id);
  var idx = v85Index();
  if (!id || !v85Own(idx, id)) return false;
  var st = v85Read(), day = v85Day(), out = {};
  Object.keys(st).forEach(function (f) { if (st[f] && st[f].day === day) out[f] = st[f]; });
  idx[id].forEach(function (f) {
    var r = out[f] && out[f].day === day ? out[f] : { day: day, by: [] };
    var by = v85List(r.by).slice();
    if (by.indexOf(id) < 0) by.push(id);
    out[f] = { day: day, by: by };
  });
  v85Write(out);
  return true;
}

/* A core round (S.pool) is held or fixed by how it was dealt. */
var V85_HOLD = { review: 1, endless: 1, daily: 1, lightning: 1, weak: 1, sudden: 1, flagged: 1 };
function v85Kind() {
  if (V85.next) return V85.next;
  var mode = String(S.mode || '');
  if (v85Own(V85_HOLD, mode)) return 'hold';
  if (mode === 'drill' && typeof V32_QUICK !== 'undefined' && S.section === V32_QUICK) return 'hold';
  return 'fixed';
}
/* From position from on: a held twin taken out of a held deal, moved to the end of a fixed one and marked. */
function v85Deal(pool, from, kind) {
  if (!Array.isArray(pool)) return;
  var keep = [], held = [];
  for (var i = from; i < pool.length; i++) {
    var q = pool[i];
    if (q && v85Buried(q) && !(pool.v85m && pool.v85m[v85Bare(q.id)])) held.push(q); else keep.push(q);
  }
  if (!held.length) return;
  if (kind === 'hold' && keep.length) { pool.splice.apply(pool, [from, pool.length-from].concat(keep)); return; }
  pool.v85m = pool.v85m || {};
  held.forEach(function (q) { pool.v85m[v85Bare(q.id)] = 1; });
  var marked = keep.filter(function (q) { return q && pool.v85m[v85Bare(q.id)]; });
  keep = keep.filter(function (q) { return !(q && pool.v85m[v85Bare(q.id)]); });
  pool.splice.apply(pool, [from, pool.length-from].concat(keep, marked, held));
}
function v85Fresh() {
  if (typeof S === 'undefined' || !S || S.view !== 'quiz' || !Array.isArray(S.pool) || S.pool.v85k) return;
  S.pool.v85k = v85Kind();
  v85Deal(S.pool, (Number(S.idx) || 0) + (S.answered ? 1 : 0), S.pool.v85k);
}
function v85Mark() {
  var doc = v85Doc();
  if (!doc || typeof S === 'undefined' || !S || S.view !== 'quiz' || !Array.isArray(S.pool)) return;
  var q = S.pool[S.idx], card = doc.getElementById('card');
  if (!q || !card || card.querySelector('#v85-asked') || !(S.pool.v85m && S.pool.v85m[v85Bare(q.id)])) return;
  var p = doc.createElement('p');
  p.className = 'v85-asked';
  p.id = 'v85-asked';
  p.textContent = v85W('asked');
  card.insertBefore(p, card.firstChild);
}
if (typeof render === 'function') {
  var _v85Render = render;
  render = function () {
    try { v85Fresh(); } catch (e) { }
    var out = _v85Render.apply(this, arguments);
    try { if (S.view === 'quiz') v85Mark(); } catch (e) { }
    try { if (S.view === 'region') { var d = v85Doc(); v85RegionPage(d ? (d.getElementById('app') || d.body) : null); } } catch (e) { }
    return out;
  };
}
/* every answer: the grade first, as it was; then the day written, and the round in hand dealt again from the next */
if (typeof statRecord === 'function') {
  var _v85StatRecord = statRecord;
  statRecord = function (q) {
    var out = _v85StatRecord.apply(this, arguments);
    try {
      if (v85Note(q) && typeof S !== 'undefined' && S && S.view === 'quiz' && Array.isArray(S.pool) && S.pool.v85k) v85Deal(S.pool, (Number(S.idx) || 0) + 1, S.pool.v85k);
    } catch (e) { }
    return out;
  };
}
/* the deals that name their kind */
function v85As(kind, fn, self, args) {
  var had = V85.next;
  V85.next = kind;
  try { return fn.apply(self, args); } finally { V85.next = had; }
}
if (typeof v39StartDrill === 'function') {
  var _v85StartRegionDrill = v39StartDrill;
  v39StartDrill = function (slugs) {
    var n = Array.isArray(slugs) ? slugs.length : 1;
    return v85As(n === 1 ? 'fixed' : 'hold', _v85StartRegionDrill, this, arguments);
  };
}
if (typeof v70StartThread === 'function') {
  var _v85StartThread = v70StartThread;
  v70StartThread = function () { return v85As('hold', _v85StartThread, this, arguments); };
}
if (typeof v56StartDueDrill === 'function') {
  var _v85StartDueDrill = v56StartDueDrill;
  v56StartDueDrill = function () { return v85As('hold', _v85StartDueDrill, this, arguments); };
}
if (typeof v63StartCourtDue === 'function') {
  var _v85StartCourtDue = v63StartCourtDue;
  v63StartCourtDue = function () { return v85As('hold', _v85StartCourtDue, this, arguments); };
}
if (typeof v58StartQuiz === 'function') {
  var _v85StartFlagQuiz = v58StartQuiz;
  v58StartQuiz = function () { return v85As('hold', _v85StartFlagQuiz, this, arguments); };
}
if (typeof v25FirstTen === 'function') {
  var _v85FirstTen = v25FirstTen;
  v25FirstTen = function () { return v85As('hold', _v85FirstTen, this, arguments); };
}
if (typeof v53StartDrill === 'function') {
  var _v85StartCmsDrill = v53StartDrill;
  v53StartDrill = function (id) { var one = !!id && String(id) !== 'all'; return v85As(one ? 'fixed' : 'hold', _v85StartCmsDrill, this, arguments); };
}
/* the chained session and codex73's sheet */
function v85Clean(list, pick) { return v85List(list).filter(function (x) { var q = pick ? pick(x) : x; return !(q && v85Buried(q)); }); }
if (typeof v73QuestionItems === 'function') {
  var _v85QuestionItems = v73QuestionItems;
  v73QuestionItems = function () {
    var out = _v85QuestionItems.apply(this, arguments);
    try { return v85Clean(out, function (it) { return it && it.t === 'q' ? it.q : null; }); } catch (e) { return out; }
  };
}
if (typeof v73VillageQs === 'function') {
  var _v85VillageQs = v73VillageQs;
  v73VillageQs = function () {
    var out = _v85VillageQs.apply(this, arguments);
    try { return v85Clean(out); } catch (e) { return out; }
  };
}
if (typeof v73Quick === 'function') {
  var _v85Quick = v73Quick;
  v73Quick = function (title, lead, qs) {
    var args = Array.prototype.slice.call(arguments);
    try { var kept = v85Clean(qs); if (kept.length) args[2] = kept; } catch (e) { }
    return _v85Quick.apply(this, args);
  };
}
/* in the run: a question held since the deal is taken out as the run reaches it */
if (typeof v73Skip === 'function') {
  var _v85Skip = v73Skip;
  v73Skip = function (run) {
    var out = _v85Skip.apply(this, arguments);
    try {
      for (var guard = 0; guard < 500 && run && !run.ended && run.pi < run.parts.length; guard++) {
        var part = run.parts[run.pi], it = part.items[run.ii];
        if (!it || it.t !== 'q' || !v85Buried(it.q)) break;
        part.items.splice(run.ii, 1);
        _v85Skip.call(this, run);
      }
    } catch (e) { }
    return out;
  };
}
/* codex84's rounds: the guest questions dealt with the held ones out */
if (typeof v84Dealable === 'function') {
  var _v85Dealable = v84Dealable;
  v84Dealable = function () {
    var out = _v85Dealable.apply(this, arguments);
    if (!V85.dealing) return out;
    try { return v85Clean(out); } catch (e) { return out; }
  };
}
if (typeof v84Round === 'function') {
  var _v85GuestRound = v84Round;
  v84Round = function () {
    V85.dealing++;
    try { return _v85GuestRound.apply(this, arguments); } finally { V85.dealing--; }
  };
}

/* =========== the taps =========== */

function v85Click(ev) {
  var t = ev && ev.target;
  var node = t && t.closest ? t.closest('[data-v85]') : null;
  if (!node || node.disabled) return;
  var act = node.getAttribute('data-v85');
  if (act === 'pair' || act === 'free' || act === 'all') {
    ev.preventDefault();
    if (typeof ev.stopPropagation === 'function') ev.stopPropagation();
    if (typeof v56Go === 'function') v56Go('v56compare', act === 'all' ? '' : (node.getAttribute('data-key') || ''), 'push');
    if (act === 'all') { var d = v85Doc(), l = d ? d.getElementById('v85-pairs') : null; if (l) l.open = true; }
    return;
  }
  if (act === 'more') {
    ev.preventDefault();
    var slug = node.getAttribute('data-slug') || '';
    var side = node.closest('.v85-side');
    var rows = v85Rows(slug);
    if (!side || !rows) return;
    V85.shown[slug] = Math.max(V85_ROWS, Number(V85.shown[slug]) || 0) + V85_ROWS;
    var box = v85Doc().createElement('div');
    box.innerHTML = v85SideHtml(slug, side.id.slice(-1));
    var fresh = box.firstChild;
    if (fresh) { fresh.open = true; side.parentNode.replaceChild(fresh, side); }
  }
}
(function () {
  var doc = v85Doc();
  if (!doc || typeof doc.addEventListener !== 'function') return;
  try { doc.addEventListener('click', v85Click, true); } catch (e) { }
})();

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v85-style'); if (had && had.id === 'v85-style') return; }
  var css = document.createElement('style');
  css.id = 'v85-style';
  css.textContent = [
    '.wrap .v85-pair,.wrap .v85-pairs,.wrap .v85-with,.wrap .v85-find{overflow-wrap:anywhere;max-width:100%}',
    '.wrap .v85-pairs{margin:10px 0}',
    '.wrap .v85-lines{margin:6px 0;padding-left:18px}',
    '.wrap .v85-lines li{margin:6px 0}',
    '.wrap .v85-guest{margin:10px 0}',
    '.wrap .v85-guest p{margin:4px 0}',
    '.wrap .v85-ask{font-style:italic}',
    '.wrap .v85-side{margin:6px 0}',
    '.wrap .v85-row{display:flex;flex-direction:column;padding:8px 0}',
    '.wrap .v85-with{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0}',
    '.wrap .v85-withh{font-weight:600;margin-right:4px}',
    '.wrap .v85-asked{margin:0 0 8px;font-size:.95em;opacity:.9}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
