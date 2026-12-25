/* ================== CODEX LXXIX: THE VERTICALS ==================

   The review's wave 7b. Loaded after codex78.js and before boot.js, with its
   data file js/data-verticals.js (VERTICALS, built by
   .scripts/verticals/build-verticals.cjs from the printed list) loaded just
   before it. It edits no earlier layer and no data body; every wrapper is
   typeof guarded and outermost, and the layer declares with var and function
   only. Every string it shows lives in V79_WORDS (read by v79W); its CSS
   lives in its own v79-style element.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. THE VERTICALS PAGE (#/v/verticals), under the full list and from Find
      (the word, or a producer that has one): the floor's twelve first, then
      every vertical grouped by section and then producer, each group folded,
      its vintages oldest first with price and size. A vertical is three or
      more vintages of one wine in one section; a past row is never counted.
   2. THE VERTICAL CARD (#/v/vertical/<id>) for each of the twelve: each
      vintage with its price and size, the vintage table's line where a cell
      matches (the season, as judged in 2026, not this bottle), and a door to
      its served wine card where the list links one.
   3. THE DOOR on a list row or a served card in a vertical: one line, "n
      vintages on the list", to the vertical.
   4. THE SEASONS. codex78 matched the Cote d'Or, Port and Champagne; here its
      matchers are wrapped to read the seasons the table now holds (left bank
      Bordeaux, the red Cote d'Or before 2010, red Touraine and Saumur, the
      Veneto, Napa Valley, Santa Barbara County, Alsace): the year exact, the
      place from the row's own section and its producer's region; a card is
      read by its own row on the list. When unsure, nothing is shown, and a
      past wine never shows a note.

   THE STORE. None: the layer adds no storage key and no record, and the
   stored level is never moved. */

var V79_WORDS = {
  pageH: 'The verticals',
  pageSub: '{n} wines on the list in three vintages or more',
  pageLead: 'A vertical is one wine the list holds in three vintages or more, from one section. The floor\'s twelve come first: the verticals with the most vintages under $250 a bottle, one a producer and spread across Burgundy, Bordeaux, California and the rest. Every vertical follows, by section and by producer, its vintages oldest first.',
  twelveH: 'The floor\'s twelve',
  twelveLead: 'The verticals guests order: the most vintages under $250 a 750 ml bottle, one a producer.',
  twelveMark: 'The floor\'s twelve',
  twelveLine: '{n} vintages, {u} under $250 a bottle',
  allH: 'Every vertical on the list',
  vtCount: '{n} vintages',
  openCard: 'Open the vertical',
  cardSub: '{producer}, {section}',
  cardMark: 'One of the floor\'s twelve: {u} of its {n} vintages under $250 a 750 ml bottle.',
  cardLead: 'Each vintage the list holds, oldest first, with its price and size. Where the vintage table holds the season, its line follows: the season as judged in 2026, not this bottle.',
  bin: 'Bin {bin}',
  wineDoor: 'Open its wine card',
  waiting: 'The list is being read; the season lines follow.',
  door: '{n} vintages on the list',
  findH: 'Verticals',
  findRow: 'The verticals',
  findLine: 'Wines the list holds in three vintages or more',
  findOne: '{n} vintages on the list',
  noteSeason: 'The season, as judged in 2026, not this bottle: {style}',
  noteWeather: 'The weather of {year}',
  noteH: 'The year'
};
function v79W(key, vars) {
  var s = Object.prototype.hasOwnProperty.call(V79_WORDS, key) ? V79_WORDS[key] : '';
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v79Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v79Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v79List(a) { return Array.isArray(a) ? a : []; }
function v79Doc() { try { return (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') ? document : null; } catch (e) { return null; } }
function v79Fold(s) { var x = String(s || '').toLowerCase(); try { x = x.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { } return x.replace(/[\u2018\u2019'`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
function v79Past(x) { try { return (typeof v60IsPast === 'function') ? !!v60IsPast(x) : /^\s*Past /.test(String(x && x.section || '')); } catch (e) { return false; } }
function v79Year(s) { var y = String(s == null ? '' : s).trim(); return /^\d{4}$/.test(y) ? y : ''; }
function v79ListReady() { return (typeof V29_LIST !== 'undefined' && V29_LIST && V29_LIST.status === 'ready') ? V29_LIST : null; }
function v79House() { try { return (typeof v32HasHouse === 'function' && v32HasHouse() && typeof v28House === 'function') ? v28House() : null; } catch (e) { return null; } }
function v79Wine(id) { var h = v79House(), hit = null; v79List(h && h.wines).some(function (w) { if (w && w.id === id) { hit = w; return true; } return false; }); return hit; }
function v79Price(n) { try { if (typeof v29Price === 'function') return v29Price(n); } catch (e) { } return typeof n === 'number' ? '$' + n : String(n == null ? '' : n); }
function v79SecTitle(s) { return String(s || '').split(/\s*~\s*/).join(', '); }

/* =========== the verticals, indexed once =========== */

var V79 = { ix: null, ixFor: null, rows: null, rowsFor: null, sx: null, sxFor: null, held: '' };
function v79Data() { return (typeof VERTICALS !== 'undefined' && VERTICALS && typeof VERTICALS === 'object') ? VERTICALS : null; }
function v79Index() {
  var V = v79Data();
  if (!V) return null;
  if (V79.ixFor === V && V79.ix) return V79.ix;
  var ix = { byId: {}, byN: {}, twelve: {}, order: [] };
  v79List(V.groups).forEach(function (g) {
    var years = {};
    v79List(g.rows).forEach(function (r) { years[r.vintage] = 1; ix.byN[String(r.i)] = g.id; });
    ix.byId[g.id] = { g: g, n: Object.keys(years).length };
    ix.order.push(g.id);
  });
  v79List(V.twelve).forEach(function (t, k) { if (v79Own(ix.byId, t.id)) ix.twelve[t.id] = { t: t, k: k }; });
  V79.ix = ix; V79.ixFor = V;
  return ix;
}
function v79Vertical(id) { var ix = v79Index(); return ix && v79Own(ix.byId, id) ? ix.byId[id] : null; }
function v79IsTwelve(id) { var ix = v79Index(); return !!(ix && v79Own(ix.twelve, id)); }
/* The vertical of a current list row: its entry, its producer and its vintage all the vertical's. */
function v79RowVertical(r) {
  if (!r || r.group != null || r.past || v79Past(r)) return null;
  var ix = v79Index(), id = ix && v79Own(ix.byN, String(r.n)) ? ix.byN[String(r.n)] : '';
  var v = id ? ix.byId[id] : null;
  if (!v || v.g.pk !== r.pk || v.g.section !== r.place) return null;
  var hit = v79List(v.g.rows).some(function (x) { return String(x.i) === String(r.n) && x.vintage === String(r.vintage); });
  return hit ? v : null;
}
/* The current list rows by entry index. */
function v79Rows() {
  var L = v79ListReady();
  if (!L) return null;
  if (V79.rowsFor === L.rows && V79.rows) return V79.rows;
  var o = {};
  v79List(L.rows).forEach(function (r) { if (r && r.group == null && !r.past) o[String(r.n)] = r; });
  V79.rows = o; V79.rowsFor = L.rows;
  return o;
}
/* A served card's own row on the list: the current row whose card it is. */
function v79CardRow(id) {
  var L = v79ListReady(), hit = null;
  if (!L || !id) return null;
  v79List(L.rows).some(function (r) { if (r && r.group == null && !r.past && r.card === id) { hit = r; return true; } return false; });
  return hit;
}

/* =========== the seasons: the place and year of a row =========== */

function v79Seasons() {
  var V = (typeof VINTAGES !== 'undefined' && VINTAGES) ? VINTAGES : null;
  if (!V) return null;
  if (V79.sxFor === V && V79.sx) return V79.sx;
  var sx = {};
  v79List(V.seasons).forEach(function (s) { sx[s.key + '|' + s.year] = s; });
  V79.sx = sx; V79.sxFor = V;
  return sx;
}
var V79_NOT_COTE = (typeof V78_NOT_COTE !== 'undefined' && V78_NOT_COTE) ? V78_NOT_COTE : /\b(?:bourgogne|chablis|beaujolais|california|oregon)\b/;
var V79_LEFT = /^(?:graves|margaux|pauillac|saint estephe|saint julien)$/;
var V79_LEFT_REGION = /\b(?:haut medoc|medoc|listrac medoc|moulis en medoc)\b/;
var V79_RIGHT = /\b(?:pomerol|emilion|castillon|fronsac|cotes|superieur|entre deux mers|blaye|bourg)\b/;
var V79_NAPA_NOT = /\b(?:sonoma|alexander|knights|russian river|paso|santa|central coast|mendocino|oregon|washington|carneros)\b/;
var V79_SB = /\b(?:santa barbara county|sta rita hills|santa maria valley|ballard canyon|santa ynez valley|happy canyon)\b/;
var V79_SB_NOT = /\b(?:arroyo grande|edna|san luis obispo|napa|sonoma|monterey|santa lucia|paso|mendocino|oregon|washington|santa cruz)\b/;
/* The season's key of a place as the list prints it, with its producer's region and the row's name; '' when unsure. */
function v79PlaceKey(place, region, name) {
  var m = /^France ~ Burgundy ~ Red ~ (.+)$/.exec(place);
  if (m) return (V79_NOT_COTE.test(v79Fold(m[1])) || !region || V79_NOT_COTE.test(region)) ? '' : 'burgundy-red';
  m = /^France ~ Bordeaux ~ Red ~ (.+)$/.exec(place);
  if (m) {
    var sub = v79Fold(m[1]);
    if (V79_RIGHT.test(region) || V79_RIGHT.test(name)) return '';
    if (V79_LEFT.test(sub)) return 'bordeaux-left';
    return sub === 'other bordeaux' && V79_LEFT_REGION.test(region) ? 'bordeaux-left' : '';
  }
  if (/^France ~ Loire ~ Red ~ (?:Bourgueil|Chinon|Saumur-Champigny)$/.test(place) && /\bloire\b/.test(region)) return 'loire-red';
  if (place === 'Italy ~ Red ~ Veneto' && /\b(?:veneto|valpolicella|verona)\b/.test(region)) return 'veneto';
  if (/^France ~ Alsace ~ White ~ /.test(place) && /\balsace\b/.test(region)) return 'alsace';
  if (/^United States ~ (?:Cabernet Sauvignon|Pinot Noir|Other ~ Red)\b/.test(place)) {
    if (/(?:^| )napa valley$/.test(region) && !V79_NAPA_NOT.test(region) && !V79_NAPA_NOT.test(name)) return 'napa';
    if (V79_SB.test(region) && !V79_SB_NOT.test(region) && !V79_SB_NOT.test(name)) return 'santa-barbara';
  }
  return '';
}
function v79SeasonCell(key, year) {
  var sx = v79Seasons(), s = sx && key && year && v79Own(sx, key + '|' + year) ? sx[key + '|' + year] : null;
  if (!s) return null;
  return { kind: 'season', id: s.id, key: s.key, place: s.place, year: year, style: s.style, weather: s.weather };
}
function v79RowSeason(r) {
  var L = v79ListReady();
  if (!L || !r || r.group != null || r.past || v79Past(r)) return null;
  var year = v79Year(r.vintage);
  if (!year) return null;
  var p = L.producers && v79Own(L.producers, r.pk) ? L.producers[r.pk] : null;
  if (!p) return null;
  return v79SeasonCell(v79PlaceKey(String(r.place || ''), v79Fold(p.region), v79Fold(r.name)), year);
}
/* A served card: read by its own row on the list, the card's vintage the row's. */
function v79WineSeason(w) {
  if (!w || v79Past(w)) return null;
  var r = v79CardRow(w.id), vin = null;
  try { vin = (typeof v78KV === 'function') ? v78KV(w, 'vintage') : w.vintage; } catch (e) { vin = null; }
  var year = v79Year(vin && typeof vin === 'object' && v79Own(vin, 'value') ? vin.value : vin);
  if (!r || !year || v79Year(r.vintage) !== year) return null;
  return v79RowSeason(r);
}

if (typeof v78RowCell === 'function') {
  var _v79RowCell = v78RowCell;
  v78RowCell = function (r) {
    var c = _v79RowCell.apply(this, arguments);
    if (c) return c;
    try { return v79RowSeason(r); } catch (e) { return null; }
  };
}
if (typeof v78WineCell === 'function') {
  var _v79WineCell = v78WineCell;
  v78WineCell = function (w) {
    var c = _v79WineCell.apply(this, arguments);
    if (c) return c;
    try { return v79WineSeason(w); } catch (e) { return null; }
  };
}
if (typeof v78Line === 'function') {
  var _v79Line = v78Line;
  v78Line = function (c) {
    if (c && c.kind === 'season') return v79W('noteSeason', { style: c.style });
    return _v79Line.apply(this, arguments);
  };
}
if (typeof v78NoteHtml === 'function') {
  var _v79NoteHtml = v78NoteHtml;
  v78NoteHtml = function (c) {
    if (!c || c.kind !== 'season') return _v79NoteHtml.apply(this, arguments);
    return '<div class="v78-note" data-vintage-cell="' + v79Esc(c.id) + '" data-vintage-year="' + v79Esc(c.year) + '" data-vintage-kind="season">'
      + '<p class="v78-line"><span class="v78-label">' + v79Esc(v79W('noteH')) + '</span> ' + v79Esc(v79W('noteSeason', { style: c.style })) + '</p>'
      + (c.weather ? '<details class="v78-weather"><summary>' + v79Esc(v79W('noteWeather', { year: c.year })) + '</summary><p class="v78-soft">' + v79Esc(c.weather) + '</p></details>' : '')
      + '</div>';
  };
}

/* =========== 1. the Verticals page =========== */

function v79Head(title, sub) {
  return (typeof v32Head === 'function') ? v32Head(title, sub) : '<div class="viewhead"><h2 tabindex="-1">' + v79Esc(title) + '</h2><div class="sub">' + v79Esc(sub) + '</div></div>';
}
function v79Under(g) { var u = {}; v79List(g.rows).forEach(function (r) { if (r.size === '750ml' && typeof r.price === 'number' && r.price < 250) u[r.vintage] = 1; }); return Object.keys(u).length; }
function v79YearsHtml(g) {
  return '<ul class="v79-yrs">' + v79List(g.rows).map(function (r) {
    return '<li class="v79-yr" data-n="' + v79Esc(r.i) + '"><b>' + v79Esc(r.vintage) + '</b> <span class="v79-size">' + v79Esc(r.size) + '</span> <span class="v79-price">' + v79Esc(v79Price(r.price)) + '</span></li>';
  }).join('') + '</ul>';
}
function v79PageHtml(open) {
  var V = v79Data(), ix = v79Index();
  var html = '<div class="v25page v32-root v79-page" id="v79-page">' + v79Head(v79W('pageH'), v79W('pageSub', { n: V ? v79List(V.groups).length : 0 })) + '<p class="v79-lead">' + v79Esc(v79W('pageLead')) + '</p>';
  if (!V || !ix) return html + '</div>';
  html += '<section class="v79-twelve" id="v79-twelve" aria-labelledby="v79-twelve-h"><h3 class="v32-h2" id="v79-twelve-h">' + v79Esc(v79W('twelveH')) + '</h3><p class="v79-soft">' + v79Esc(v79W('twelveLead')) + '</p><ul class="v25rows v32rows v79-tw">'
    + v79List(V.twelve).map(function (t) {
      var v = ix.byId[t.id];
      if (!v) return '';
      return '<li><button type="button" class="v25row" data-v79="card" data-id="' + v79Esc(t.id) + '"><span class="v25row-name">' + v79Esc(v.g.name) + '</span><span class="v25row-line">' + v79Esc(v79SecTitle(v.g.section)) + '. ' + v79Esc(v79W('twelveLine', { n: v.n, u: v79Under(v.g) })) + '</span></button></li>';
    }).join('') + '</ul></section>';
  var secs = [], bySec = {};
  ix.order.forEach(function (id) {
    var g = ix.byId[id].g;
    if (!v79Own(bySec, g.section)) { bySec[g.section] = { name: g.section, prods: [], byP: {} }; secs.push(bySec[g.section]); }
    var s = bySec[g.section];
    if (!v79Own(s.byP, g.pk)) { s.byP[g.pk] = { pk: g.pk, name: g.producer || g.pk, ids: [] }; s.prods.push(s.byP[g.pk]); }
    s.byP[g.pk].ids.push(id);
  });
  var openG = open && v79Own(ix.byId, open) ? ix.byId[open].g : null;
  html += '<section class="v79-all" id="v79-all" aria-labelledby="v79-all-h"><h3 class="v32-h2" id="v79-all-h">' + v79Esc(v79W('allH')) + '</h3>';
  secs.forEach(function (s, k) {
    var n = s.prods.reduce(function (a, p) { return a + p.ids.length; }, 0);
    var so = openG && openG.section === s.name;
    html += '<details class="v79-sec" id="v79-sec-' + k + '" data-section="' + v79Esc(s.name) + '"' + (so ? ' open' : '') + '><summary><span class="v79-sum">' + v79Esc(v79SecTitle(s.name)) + '</span><span class="v79-n">' + n + '</span></summary>';
    s.prods.forEach(function (p) {
      var po = so && openG.pk === p.pk;
      html += '<details class="v79-prod" data-pk="' + v79Esc(p.pk) + '"' + (po ? ' open' : '') + '><summary><span class="v79-sum">' + v79Esc(p.name) + '</span><span class="v79-n">' + p.ids.length + '</span></summary>';
      p.ids.forEach(function (id) {
        var v = ix.byId[id], tw = v79IsTwelve(id);
        html += '<div class="v79-vt" id="v79-vt-' + v79Esc(id) + '" data-vertical="' + v79Esc(id) + '"><p class="v79-vtname">' + v79Esc(v.g.name) + ' <span class="v79-soft">' + v79Esc(v79W('vtCount', { n: v.n })) + '</span>'
          + (tw ? ' <span class="v79-mark">' + v79Esc(v79W('twelveMark')) + '</span>' : '') + '</p>' + v79YearsHtml(v.g)
          + (tw ? '<p><button type="button" class="v79-btn" data-v79="card" data-id="' + v79Esc(id) + '">' + v79Esc(v79W('openCard')) + '</button></p>' : '') + '</div>';
      });
      html += '</details>';
    });
    html += '</details>';
  });
  return html + '</section></div>';
}

/* =========== 2. the vertical card =========== */

function v79Ensure() {
  if (v79ListReady()) return true;
  var h = v79House();
  if (!h || typeof v29Load !== 'function') return false;
  if (typeof V29_LIST !== 'undefined' && V29_LIST && (V29_LIST.status === 'loading' || V29_LIST.status === 'failed' || V29_LIST.status === 'none')) return false;
  try { Promise.resolve(v29Load(h)).then(function () { try { if (S && (S.view === V79_VIEW || S.view === V79_CARD) && typeof render === 'function') render(); } catch (e) { } }); } catch (e) { }
  return false;
}
function v79CardHtml(id) {
  var v = v79Vertical(id);
  if (!v || !v79IsTwelve(id)) return v79PageHtml(id);
  var g = v.g, ready = v79Ensure(), rows = ready ? v79Rows() : null;
  var html = '<div class="v25page v32-root v79-card" id="v79-card" data-vertical="' + v79Esc(id) + '">' + v79Head(g.name, v79W('cardSub', { producer: g.producer || g.pk, section: v79SecTitle(g.section) }))
    + '<p class="v79-mark v79-cardmark">' + v79Esc(v79W('cardMark', { u: v79Under(g), n: v.n })) + '</p>'
    + '<p class="v79-soft">' + v79Esc(v79W('cardLead')) + '</p>'
    + (ready ? '' : '<p class="v79-soft v79-wait">' + v79Esc(v79W('waiting')) + '</p>') + '<ul class="v79-cardyrs">';
  v79List(g.rows).forEach(function (r) {
    var row = rows && v79Own(rows, String(r.i)) ? rows[String(r.i)] : null, note = '';
    if (row && typeof v78RowCell === 'function' && typeof v78NoteHtml === 'function') { try { note = v78NoteHtml(v78RowCell(row)); } catch (e) { note = ''; } }
    var card = r.card && v79Wine(r.card) && !v79Past(v79Wine(r.card)) ? r.card : '';
    html += '<li class="v79-cardyr" data-n="' + v79Esc(r.i) + '" data-vintage="' + v79Esc(r.vintage) + '"><p class="v79-yrtop"><b>' + v79Esc(r.vintage) + '</b> <span class="v79-size">' + v79Esc(r.size) + '</span> <span class="v79-price">' + v79Esc(v79Price(r.price)) + '</span>'
      + (r.bin ? ' <span class="v79-soft">' + v79Esc(v79W('bin', { bin: r.bin })) + '</span>' : '') + '</p>' + (note || '')
      + (card ? '<p><button type="button" class="v79-btn" data-v79="wine" data-id="' + v79Esc(card) + '">' + v79Esc(v79W('wineDoor')) + '</button></p>' : '') + '</li>';
  });
  return html + '</ul></div>';
}

/* =========== the routes =========== */

var V79_VIEW = 'verticals', V79_CARD = 'vertical';
var V79_ARG = { verticals: '', vertical: '' };
(function () {
  var from = 'fulllist';
  var copy = function (reg, name) { try { if (reg && v79Own(reg, from)) reg[name] = reg[from]; } catch (e) { } };
  [V79_VIEW, V79_CARD].forEach(function (name) {
    try { if (typeof V32_PARENT !== 'undefined' && V32_PARENT) V32_PARENT[name] = name === V79_CARD ? V79_VIEW : from; } catch (e) { }
    try { if (typeof V32_OWNER !== 'undefined') copy(V32_OWNER, name); } catch (e) { }
    try { if (typeof V25_UNDER !== 'undefined') copy(V25_UNDER, name); } catch (e) { }
    try { if (typeof V25_HUB !== 'undefined') copy(V25_HUB, name); } catch (e) { }
    try { if (typeof V25_AREA !== 'undefined') copy(V25_AREA, name); } catch (e) { }
    try {
      if (typeof V25_VIEWS !== 'undefined' && V25_VIEWS) V25_VIEWS[name] = function (arg) {
        var a = (arg == null || arg === '') ? String(V79_ARG[name] || '') : String(arg);
        var html = name === V79_CARD ? v79CardHtml(a) : v79PageHtml(a);
        if (typeof v32Build === 'function') return v32Build(html, function () { });
        var box = document.createElement('div');
        box.innerHTML = html;
        return box;
      };
    } catch (e) { }
    try { if (typeof V25_GO !== 'undefined' && V25_GO) V25_GO[name] = function (arg) { v79Open(name, arg == null ? '' : String(arg)); }; } catch (e) { }
  });
})();
if (typeof v32Apply === 'function') {
  var _v79Apply = v32Apply;
  v32Apply = function (r) {
    try { if (r && (r.view === V79_VIEW || r.view === V79_CARD)) V79_ARG[r.view] = String(r.arg || ''); } catch (e) { }
    return _v79Apply.apply(this, arguments);
  };
}
if (typeof v32Arg === 'function') {
  var _v79Arg = v32Arg;
  v32Arg = function (v) {
    if (v === V79_CARD) return String(V79_ARG.vertical || '');
    return _v79Arg.apply(this, arguments);
  };
}
function v79Open(view, id) {
  V79_ARG[view] = id || '';
  if (typeof v32Go === 'function') v32Go({ view: view, arg: id || '' }, 'push');
  if (view === V79_VIEW && id) setTimeout(function () { v79Jump(id); }, 0);
}
function v79Jump(id) {
  var doc = v79Doc(), node = doc ? doc.getElementById('v79-vt-' + id) : null;
  if (node && typeof node.scrollIntoView === 'function') { try { node.scrollIntoView({ block: 'start' }); } catch (e) { } }
}
/* A vertical's door: its card for one of the twelve, else the page open at it. */
function v79Go(id) { if (v79IsTwelve(id)) v79Open(V79_CARD, id); else v79Open(V79_VIEW, id); }

/* =========== 3. the door on a row and a card =========== */

function v79DoorHtml(v, where) {
  return '<p class="v79-door" data-door="' + v79Esc(where) + '" data-vertical="' + v79Esc(v.g.id) + '"><button type="button" class="v79-btn" data-v79="go" data-id="' + v79Esc(v.g.id) + '">' + v79Esc(v79W('door', { n: v.n })) + '</button></p>';
}
if (typeof v29DetailHtml === 'function') {
  var _v79DetailHtml = v29DetailHtml;
  v29DetailHtml = function (r) {
    var html = _v79DetailHtml.apply(this, arguments);
    try {
      var v = v79RowVertical(r);
      if (v && typeof html === 'string' && html.indexOf('v79-door') < 0) html = v79DoorHtml(v, 'row') + html;
    } catch (e) { }
    return html;
  };
}
function v79CardDoor(root) {
  var doc = v79Doc(), card = root.querySelector('#v28-card');
  if (!doc || !card || card.querySelector('.v79-door')) return;
  var id = ''; try { id = String((S._v28 && S._v28.open) || ''); } catch (e) { id = ''; }
  var w = id ? v79Wine(id) : null;
  if (!w || v79Past(w)) return;
  var r = v79CardRow(id), v = r ? v79RowVertical(r) : null;
  if (!v) return;
  var t = doc.createElement('div'); t.innerHTML = v79DoorHtml(v, 'card');
  var node = t.firstChild;
  node.className += ' v28-block';
  var at = card.querySelector('.v78-note') || card.querySelector('#v76-cardplace') || card.querySelector('#v74-yours');
  if (at && at.parentNode) at.parentNode.insertBefore(node, at.id === 'v74-yours' ? at : at.nextSibling); else card.appendChild(node);
}
/* The full list: a door to the page at its head. */
function v79ListDoor(root) {
  var doc = v79Doc(), head = root.querySelector('.viewhead');
  if (!doc || !head || root.querySelector('#v79-list-door') || !v79Data()) return;
  var t = doc.createElement('div');
  t.innerHTML = '<ul class="v25rows v32rows v79-listdoor" id="v79-list-door"><li><button type="button" class="v25row" data-v79="verticals"><span class="v25row-name">' + v79Esc(v79W('findRow')) + '</span><span class="v25row-line">' + v79Esc(v79W('findLine')) + '</span></button></li></ul>';
  head.parentNode.insertBefore(t.firstChild, head.nextSibling);
}

/* =========== Find: the word, or a producer with a vertical =========== */

function v79FindHtml(q) {
  var f = v79Fold(q), ix = v79Index();
  if (f.length < 4 || !ix) return '';
  var word = /\bverticals?\b/.test(f);
  var hits = [];
  if (!word && f.length >= 4) {
    ix.order.forEach(function (id) {
      var g = ix.byId[id].g, p = v79Fold(g.producer);
      if (hits.length < 8 && p && (p.indexOf(f) >= 0 || (p.length >= 5 && f.indexOf(p) >= 0))) hits.push(id);
    });
  }
  if (!word && !hits.length) return '';
  var rows = '<li><button type="button" class="secbtn" data-v79="verticals"><span>' + v79Esc(v79W('findRow')) + '</span><span class="n">' + v79Esc(v79W('findLine')) + '</span></button></li>'
    + hits.map(function (id) { var v = ix.byId[id]; return '<li><button type="button" class="secbtn" data-v79="go" data-id="' + v79Esc(id) + '"><span>' + v79Esc(v.g.name) + '</span><span class="n">' + v79Esc(v79W('findOne', { n: v.n })) + '</span></button></li>'; }).join('');
  return '<section class="v79-find" id="v79-find"><h3 class="secgroup">' + v79Esc(v79W('findH')) + '</h3><ul class="v32hits">' + rows + '</ul></section>';
}
if (typeof v32SearchResults === 'function') {
  var _v79SearchResults = v32SearchResults;
  v32SearchResults = function (q) {
    var html = _v79SearchResults.apply(this, arguments);
    try { var add = v79FindHtml(q); if (add) html = add + (html || ''); } catch (e) { }
    return html;
  };
}

/* =========== after each draw: codex78's own pass, then this layer's =========== */

function v79AfterDraw() {
  var doc = v79Doc();
  if (!doc || typeof S === 'undefined' || !S) return;
  var root = doc.getElementById('app') || doc.body;
  if (!root) return;
  if (S.view === 'cellar') { try { v79CardDoor(root); } catch (e) { } }
  if (S.view === 'fulllist') { try { v79ListDoor(root); } catch (e) { } }
}
if (typeof v78AfterDraw === 'function') {
  var _v79AfterDraw = v78AfterDraw;
  v78AfterDraw = function () {
    var out = _v79AfterDraw.apply(this, arguments);
    try { v79AfterDraw(); } catch (e) { }
    return out;
  };
}

/* =========== the taps =========== */

function v79Click(ev) {
  var t = ev && ev.target;
  var node = t && t.closest ? t.closest('[data-v79]') : null;
  if (!node || node.disabled) return;
  var act = node.getAttribute('data-v79'), id = node.getAttribute('data-id') || '';
  if (act !== 'verticals' && act !== 'card' && act !== 'go' && act !== 'wine') return;
  ev.preventDefault();
  if (typeof ev.stopPropagation === 'function') ev.stopPropagation();
  try { if (typeof v32Remember === 'function') v32Remember(node); } catch (e) { }
  if (act === 'verticals') v79Open(V79_VIEW, '');
  else if (act === 'card') v79Open(V79_CARD, id);
  else if (act === 'go') v79Go(id);
  else if (act === 'wine' && typeof v32Go === 'function') v32Go({ view: 'cellar', arg: id }, 'push');
}
(function () {
  var doc = v79Doc();
  if (!doc || typeof doc.addEventListener !== 'function') return;
  try { doc.addEventListener('click', v79Click, true); } catch (e) { }
})();

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v79-style'); if (had && had.id === 'v79-style') return; }
  var css = document.createElement('style');
  css.id = 'v79-style';
  css.textContent = [
    '.wrap .v79-page,.wrap .v79-card{overflow-wrap:anywhere}',
    '.wrap .v79-lead,.wrap .v79-soft{margin:4px 0;font-size:.95em}',
    '.wrap .v79-soft{opacity:.9}',
    '.wrap .v79-sec,.wrap .v79-prod{border-top:1px solid var(--line,#5a4c38);margin:6px 0}',
    '.wrap .v79-prod{margin-left:8px}',
    '.wrap .v79-sec>summary,.wrap .v79-prod>summary{min-height:44px;display:flex;align-items:center;gap:8px;cursor:pointer}',
    '.wrap .v79-sec>summary{font-weight:600}',
    '.wrap .v79-n{margin-left:auto;font-size:.9em;opacity:.85}',
    '.wrap .v79-vt{padding:6px 0 6px 8px}',
    '.wrap .v79-vtname,.wrap .v79-yrtop{margin:4px 0}',
    '.wrap .v79-yrs,.wrap .v79-cardyrs{list-style:none;margin:0;padding:0}',
    '.wrap .v79-yr{display:flex;flex-wrap:wrap;gap:4px 10px;padding:4px 0}',
    '.wrap .v79-cardyr{border-top:1px solid var(--line,#5a4c38);padding:8px 0}',
    '.wrap .v79-price{margin-left:auto}',
    '.wrap .v79-mark{font-size:.85em;text-transform:uppercase;letter-spacing:.04em;color:var(--gold,#c9a45c)}',
    '.wrap .v79-cardmark{text-transform:none;letter-spacing:0;font-size:.95em}',
    '.wrap .v79-btn{min-height:44px;padding:6px 12px;border:1px solid var(--line,#5a4c38);border-radius:8px;background:transparent;color:inherit;font:inherit;cursor:pointer;text-align:left;max-width:100%}',
    '.wrap .v79-door{margin:6px 0 10px}',
    '.wrap .v79-listdoor,.wrap .v79-tw{margin:10px 0}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
