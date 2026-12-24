/* ================== CODEX LXXVI: THE LIST AND THE ROWS ==================

   The review's wave 6c. Loaded after codex75.js and before boot.js. It edits
   no earlier layer and no data body; every wrapper is typeof guarded and
   outermost, and the layer declares with var and function only. Every string
   it shows lives in V76_WORDS (read by v76W); its CSS lives in its own
   v76-style element.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. THE GUEST'S SENTENCE AND THE NOTE. The list file of Wave 6c splits every
      place line in two: guest, the sentence said to the guest, and note, the
      note to him. On an open list row the place reads the guest's sentence in
      view (the line a "Say it" reads) and the note folded under it; the
      section's own line the same. On a served card that the list prints, the
      same block for the card's place on the list. The old line stays in the
      file, unread here, and a place with no guest sentence draws as before.
   2. THE ASSEMBLED LINE. A list row with no card (the list prints about
      3,273) gets one line put together from what the Codex holds: the
      producer and its region by the join (CODEX_JOIN, js/data-join.js), the
      year the list prints, and the place's guest sentence. It is marked
      assembled, it is never drawn as a card and it carries no vintage
      verdict: the vintage table of Wave 7 has its hook (v76VintageNote),
      which says nothing in this layer. Never on a past row.
   3. POURED TONIGHT. On a flagship's page (codex58), where the house is
      poured tonight, each served card of the house beside the flagship's
      line: the card's ten and its first dish, and a door to the card. The
      house is joined by its key alone (the flagship's key and the wine's key
      in CODEX_JOIN, equal); a name the join holds ambiguous is never joined,
      and a past wine or a past dish is never drawn.

   THE STORE. None: the layer adds no storage key and no record, and the
   stored level is never moved. */

var V76_WORDS = {
  guestH: 'Say it',
  noteSum: 'The note for you',
  cardPlaceH: 'Where the list prints it',
  asmH: 'Assembled',
  asmLead: 'Put together from the place, the producer and the year. No card is written for this bottle.',
  asmFrom: 'From {producer}',
  asmIn: ' in {region}',
  asmYear: ', the {year}.',
  asmNV: ', non vintage.',
  asmBare: 'The {year}.',
  asmBareNV: 'Non vintage.',
  tonightH: 'Poured tonight',
  tonightLead: 'The house is on tonight\'s list: each card in ten seconds, with its first dish.',
  tonightTen: 'In ten seconds',
  tonightDish: 'First dish',
  tonightOpen: 'Open the card: {wine}'
};
function v76W(key, vars) {
  var s = Object.prototype.hasOwnProperty.call(V76_WORDS, key) ? V76_WORDS[key] : '';
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v76Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v76Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v76Obj(o) { return o && typeof o === 'object' && !Array.isArray(o) ? o : null; }
function v76List(a) { return Array.isArray(a) ? a : []; }
function v76Str(s) { return typeof s === 'string' ? s.trim() : (typeof s === 'number' ? String(s) : ''); }
function v76Doc() { try { return (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') ? document : null; } catch (e) { return null; } }
function v76Try(fn, dflt) { try { var v = fn(); return v == null ? dflt : v; } catch (e) { return dflt; } }
function v76House() { return v76Try(function () { return (typeof v32HasHouse === 'function' && v32HasHouse() && typeof v28House === 'function') ? v28House() : null; }, null); }
function v76Past(x) { try { return (typeof v60IsPast === 'function') ? !!v60IsPast(x) : /^\s*Past /.test(String(x && x.section || '')); } catch (e) { return false; } }
function v76Fold(s) { var x = String(s || '').toLowerCase(); try { x = x.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { } return x.replace(/[\u2018\u2019'`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
function v76Node(doc, html) { var t = doc.createElement('div'); t.innerHTML = html; return t.firstChild; }
function v76KV(item, k) {
  if (!item) return null;
  try { if (typeof v28KV === 'function') { var v = v28KV(item, k); if (v != null) return v; } } catch (e) { }
  var f = item[k];
  return (f && typeof f === 'object' && !Array.isArray(f) && v76Own(f, 'value')) ? f.value : (f == null ? null : f);
}
function v76Wine(id) { var h = v76House(), hit = null; v76List(h && h.wines).some(function (w) { if (w && w.id === id) { hit = w; return true; } return false; }); return hit; }
function v76List29() { return (typeof V29_LIST !== 'undefined' && V29_LIST && V29_LIST.status === 'ready') ? V29_LIST : null; }

/* =========== 1. the guest's sentence and the note =========== */

/* A place of the list read for its two fields; null when the place has no guest sentence. */
function v76Place(L, key) {
  var p = L && L.places && v76Own(L.places, key) ? v76Obj(L.places[key]) : null;
  if (!p || !v76Str(p.guest)) return null;
  return { title: v76Str(p.title) || key, guest: v76Str(p.guest), note: v76Str(p.note), line: v76Str(p.line) };
}
function v76SayHtml(pl) {
  return '<p class="v76-guest"><span class="v76-label">' + v76Esc(v76W('guestH')) + '</span> ' + v76Esc(pl.guest) + '</p>'
    + (pl.note ? '<details class="v76-note"><summary>' + v76Esc(v76W('noteSum')) + '</summary><p class="v76-notetext">' + v76Esc(pl.note) + '</p></details>' : '');
}
/* The open row: the place's line, and the section's, each read as the guest's sentence with the note folded. */
function v76RowPlaces(html, r) {
  var L = v76List29();
  if (!L || typeof html !== 'string' || !r) return html;
  var esc = (typeof v29Esc === 'function') ? v29Esc : v76Esc;
  var raw = L.places && L.places[r.place], pl = v76Place(L, r.place);
  if (pl && raw && v76Str(raw.line)) {
    var at = html.indexOf('<p>' + esc(raw.line) + '</p>');
    if (at >= 0) html = html.slice(0, at) + '<div class="v76-place" data-place="' + v76Esc(r.place) + '">' + v76SayHtml(pl) + '</div>' + html.slice(at + ('<p>' + esc(raw.line) + '</p>').length);
  }
  if (r.section && r.place !== r.section) {
    var top = L.places && L.places[r.section], tp = v76Place(L, r.section);
    if (tp && top && v76Str(top.line)) {
      var old = '<p class="v28-soft">' + esc(v76Str(top.title) || r.section) + ': ' + esc(top.line) + '</p>';
      var j = html.indexOf(old);
      if (j >= 0) html = html.slice(0, j) + '<div class="v76-place v76-top" data-place="' + v76Esc(r.section) + '"><p class="v28-soft v76-toph">' + v76Esc(tp.title) + '</p>' + v76SayHtml(tp) + '</div>' + html.slice(j + old.length);
    }
  }
  return html;
}

/* =========== 2. the assembled line =========== */

var V76 = { keys: null, keysFor: null, amb: null, ambFor: null };
function v76Join() { return (typeof CODEX_JOIN !== 'undefined') ? v76Obj(CODEX_JOIN) : null; }
function v76Key(k) {
  var J = v76Join();
  if (!J) return null;
  if (V76.keysFor !== J) {
    var ix = {};
    v76List(J.keys).forEach(function (x) { if (Array.isArray(x) && x[0]) ix[x[0]] = x; });
    V76.keys = ix; V76.keysFor = J;
  }
  return v76Own(V76.keys, k) ? V76.keys[k] : null;
}
/* The producer of a list row by the join: the list's key to its key, its name and region as the join holds them. */
function v76RowProducer(r) {
  var J = v76Join();
  var hit = J && v76Obj(J.list) && v76Own(J.list, r.pk) ? J.list[r.pk] : null;
  var k = Array.isArray(hit) ? v76Str(hit[0]) : '';
  var rec = k ? v76Key(k) : null;
  if (!rec || !v76Str(rec[1])) return null;
  return { key: k, name: v76Str(rec[1]), region: v76Str(rec[3]) || v76Str(rec[2]) };
}
/* Wave 7's vintage table speaks here; until it is written the hook says nothing, so no row carries a verdict. */
var V76_VINTAGE_HOOK = null;
function v76VintageNote(r) { return ''; }
/* Whether the row has a card: the list's own card id, a wine of the house. */
function v76HasCard(r) { return !!(r && r.card && v76Wine(r.card)); }
function v76Assembled(r) {
  var L = v76List29();
  if (!L || !r || v76HasCard(r) || r.group != null) return null;
  var p = v76RowProducer(r), y = v76Str(r.vintage), year = /^\d{4}$/.test(y) ? y : '';
  var pl = v76Place(L, r.place) || (r.section ? v76Place(L, r.section) : null);
  var head = p ? v76W('asmFrom', { producer: p.name }) + (p.region && v76Fold(p.region) !== v76Fold(p.name) ? v76W('asmIn', { region: p.region }) : '') + (year ? v76W('asmYear', { year: year }) : v76W('asmNV'))
    : (year ? v76W('asmBare', { year: year }) : v76W('asmBareNV'));
  var line = head + (pl ? ' ' + pl.guest : '');
  return { line: line, producer: p, year: year, place: pl ? r.place : '', verdict: v76VintageNote(r) };
}
function v76AssembledHtml(a) {
  if (!a) return '';
  return '<section class="v76-asm" data-assembled="1" aria-labelledby="v76-asm-h"><h4 class="v28-eyebrow" id="v76-asm-h">' + v76Esc(v76W('asmH')) + '</h4>'
    + '<p class="v76-soft">' + v76Esc(v76W('asmLead')) + '</p>'
    + '<p class="v76-asmline">' + v76Esc(a.line) + '</p></section>';
}
if (typeof v29DetailHtml === 'function') {
  var _v76DetailHtml = v29DetailHtml;
  v29DetailHtml = function (r) {
    var html = _v76DetailHtml.apply(this, arguments);
    try {
      html = v76RowPlaces(html, r);
      var a = v76Assembled(r);
      if (a && typeof html === 'string') html = v76AssembledHtml(a) + html;
    } catch (e) { }
    return html;
  };
}

/* The card's place on the list: the first row of the list whose card is this wine. */
function v76CardRow(id) {
  var L = v76List29();
  if (!L || !id) return null;
  var hit = null;
  v76List(L.rows).some(function (r) { if (r && r.card === id) { hit = r; return true; } return false; });
  return hit;
}
function v76CardPlaceHtml(id) {
  var w = v76Wine(id);
  if (!w || v76Past(w)) return '';
  var r = v76CardRow(id), L = v76List29();
  if (!r) return '';
  var pl = v76Place(L, r.place) || (r.section ? v76Place(L, r.section) : null);
  if (!pl) return '';
  return '<section class="v28-block v76-cardplace" id="v76-cardplace" aria-labelledby="v76-cp-h"><h3 class="v28-eyebrow" id="v76-cp-h">' + v76Esc(v76W('cardPlaceH')) + '</h3>'
    + '<p class="v28-refname">' + v76Esc(pl.title) + '</p>' + v76SayHtml(pl) + '</section>';
}
function v76CardPlace(root) {
  var doc = v76Doc(), card = root.querySelector('#v28-card');
  if (!doc || !card || card.querySelector('#v76-cardplace')) return;
  var id = v76Try(function () { return S._v28 && S._v28.open; }, '');
  if (!id) return;
  if (!v76List29()) {
    var h = v76House();
    if (h && typeof v29Load === 'function' && !(typeof V29_LIST !== 'undefined' && V29_LIST && (V29_LIST.status === 'loading' || V29_LIST.status === 'failed' || V29_LIST.status === 'none'))) {
      try { Promise.resolve(v29Load(h)).then(function () { try { v76AfterDraw(); } catch (e) { } }); } catch (e) { }
    }
    return;
  }
  var html = v76CardPlaceHtml(String(id));
  if (!html) return;
  var node = v76Node(doc, html), before = card.querySelector('#v74-yours');
  if (before && before.parentNode) before.parentNode.insertBefore(node, before); else card.appendChild(node);
}

/* =========== 3. poured tonight =========== */

function v76Amb() {
  var J = v76Join();
  if (V76.ambFor !== J) {
    var m = {};
    v76List(J && J.ambiguous).forEach(function (n) { var k = v76Fold(n); if (k) m[k] = 1; });
    V76.amb = m; V76.ambFor = J;
  }
  return V76.amb || {};
}
/* A name the join holds ambiguous: the name itself, or the name read bare (codex58's reading). */
function v76IsAmb(name) {
  var A = v76Amb(), f = v76Fold(name);
  if (!f) return false;
  if (A[f]) return true;
  var b = v76Try(function () { return (typeof v58HouseName === 'function') ? v76Fold(v58HouseName(name)) : ''; }, '');
  return !!(b && A[b]);
}
function v76Dish(h, id) { var hit = null; v76List(h && h.dishes).some(function (d) { if (d && d.id === id) { hit = d; return true; } return false; }); return hit; }
/* The card's first dish, a served one: its own first pick, else the first dish of the menu that names it as its
   pick, else the first that offers it among its bottles (codex29's reading); never a past dish. */
function v76FirstDish(h, w) {
  var ok = function (x) { return !!(x && x.name && !v76Past(x)); };
  var dish = null;
  v76List(v76KV(w, 'firstPickIds')).some(function (d) { var x = v76Dish(h, d); if (ok(x)) { dish = x; return true; } return false; });
  if (!dish) v76List(h && h.dishes).some(function (d) { var p = v76Obj(v76KV(d, 'pairing')); if (ok(d) && p && p.wineId === w.id) { dish = d; return true; } return false; });
  if (!dish && typeof v29OfferedWith === 'function') v76Try(function () { return v29OfferedWith(h, w.id); }, []).some(function (o) { if (o && ok(o.dish)) { dish = o.dish; return true; } return false; });
  return dish;
}
/* Whether a line names a past dish whole (its folded name inside the folded line): such a ten is left out. */
function v76NamesPast(h, s) {
  var x = ' ' + v76Fold(s) + ' ';
  return v76List(h && h.dishes).some(function (d) { var n = d && v76Past(d) ? v76Fold(d.name) : ''; return !!n && x.indexOf(' ' + n + ' ') >= 0; });
}
/* The served cards of a flagship's house: the wine's key in the join equal to the flagship's, never an ambiguous name, never a past wine. */
function v76Poured(fid) {
  var J = v76Join(), h = v76House();
  var r = v76Try(function () { return (typeof v58Rec === 'function') ? v58Rec(fid) : null; }, null);
  if (!J || !h || !r || !v76Obj(J.flag) || !v76Obj(J.wine)) return [];
  var key = v76Own(J.flag, r.id) ? v76Str(J.flag[r.id]) : '';
  if (!key || v76IsAmb(r.producer)) return [];
  var out = [];
  v76List(h.wines).forEach(function (w) {
    if (!w || !w.id || !w.name || v76Past(w)) return;
    if (!v76Own(J.wine, w.id) || J.wine[w.id] !== key) return;
    var prod = v76Str(v76KV(w, 'producer'));
    if (prod && v76IsAmb(prod)) return;
    var lines = v76Obj(v76KV(w, 'lines')) || {};
    var dish = v76FirstDish(h, w);
    var ten = v76Str(lines.s10);
    if (ten && v76NamesPast(h, ten)) ten = '';
    out.push({ id: w.id, name: w.name, ten: ten, dish: dish ? dish.name : '' });
  });
  return out;
}
function v76TonightHtml(fid) {
  var list = v76Poured(fid);
  if (!list.length) return '';
  return '<section class="v76-tonight" id="v76-tonight" aria-labelledby="v76-tonight-h" data-flagship="' + v76Esc(fid) + '"><h3 class="secgroup" id="v76-tonight-h">' + v76Esc(v76W('tonightH')) + '</h3>'
    + '<p class="v76-soft">' + v76Esc(v76W('tonightLead')) + '</p>'
    + list.map(function (x) {
      return '<div class="v76-poured" data-id="' + v76Esc(x.id) + '"><p class="v76-pname"><b>' + v76Esc(x.name) + '</b></p>'
        + (x.ten ? '<p class="v76-ten"><span class="v76-label">' + v76Esc(v76W('tonightTen')) + '</span> ' + v76Esc(x.ten) + '</p>' : '')
        + (x.dish ? '<p class="v76-dish"><span class="v76-label">' + v76Esc(v76W('tonightDish')) + '</span> ' + v76Esc(x.dish) + '</p>' : '')
        + '<button type="button" class="btn small ghost v76-door" data-v76="wine" data-id="' + v76Esc(x.id) + '">' + v76Esc(v76W('tonightOpen', { wine: x.name })) + '</button></div>';
    }).join('') + '</section>';
}
function v76FlagshipPage(root) {
  var doc = v76Doc(), page = root.querySelector('.v58-page[data-v58-flagship]');
  if (!doc || !page || page.querySelector('#v76-tonight')) return;
  var html = v76TonightHtml(page.getAttribute('data-v58-flagship') || '');
  if (!html) return;
  var ref = page.querySelector('section.v58-table');
  if (ref && ref.parentNode) ref.parentNode.insertBefore(v76Node(doc, html), ref.nextSibling);
}

/* =========== after each draw =========== */

function v76AfterDraw() {
  var doc = v76Doc();
  if (!doc || typeof S === 'undefined' || !S) return;
  var root = doc.getElementById('app') || doc.body;
  if (!root) return;
  if (S.view === 'cellar') { try { v76CardPlace(root); } catch (e) { } }
  if (S.view === 'flagship') { try { v76FlagshipPage(root); } catch (e) { } }
}
if (typeof render === 'function') {
  var _v76Render = render;
  render = function () {
    var out = _v76Render.apply(this, arguments);
    try { v76AfterDraw(); } catch (e) { }
    try { setTimeout(function () { try { v76AfterDraw(); } catch (e) { } }, 0); } catch (e) { }
    return out;
  };
}

/* =========== the taps =========== */

function v76Click(ev) {
  var t = ev && ev.target;
  var node = t && t.closest ? t.closest('[data-v76]') : null;
  if (!node || node.disabled) return;
  var act = node.getAttribute('data-v76'), id = node.getAttribute('data-id') || '';
  if (act === 'wine' && id) {
    ev.preventDefault();
    try { if (typeof v32Remember === 'function') v32Remember(node); } catch (e) { }
    if (typeof v32Go === 'function') v32Go({ view: 'cellar', arg: id }, 'push');
  }
}
(function () {
  var doc = v76Doc();
  if (!doc || typeof doc.addEventListener !== 'function') return;
  try { doc.addEventListener('click', v76Click, true); } catch (e) { }
})();

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v76-style'); if (had && had.id === 'v76-style') return; }
  var css = document.createElement('style');
  css.id = 'v76-style';
  css.textContent = [
    '.wrap .v76-place,.wrap .v76-cardplace{margin:4px 0 8px}',
    '.wrap .v76-guest{margin:4px 0;border-left:3px solid var(--gold,#c9a45c);padding-left:8px}',
    '.wrap .v76-label{font-size:.85em;text-transform:uppercase;letter-spacing:.04em}',
    '.wrap .v76-note summary{min-height:44px;display:flex;align-items:center;cursor:pointer}',
    '.wrap .v76-note summary::after{content:"\\203A";margin-left:auto;padding-left:10px;font-size:1.2em;transition:transform .15s}',
    '.wrap .v76-note[open] summary::after{transform:rotate(90deg)}',
    '.wrap .v76-notetext{margin:4px 0;font-size:.95em}',
    '.wrap .v76-asm{border:1px dashed var(--line,#5a4c38);border-radius:8px;padding:6px 10px;margin:6px 0 10px}',
    '.wrap .v76-asmline{margin:4px 0}',
    '.wrap .v76-soft{margin:4px 0;opacity:.9;font-size:.95em}',
    '.wrap .v76-tonight{margin:12px 0}',
    '.wrap .v76-poured{border-top:1px solid var(--line,#5a4c38);padding:8px 0}',
    '.wrap .v76-pname,.wrap .v76-ten,.wrap .v76-dish{margin:4px 0}',
    '.wrap .v76-door{min-height:44px;max-width:100%;white-space:normal;text-align:left}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
