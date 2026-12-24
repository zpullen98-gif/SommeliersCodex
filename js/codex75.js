/* ================== CODEX LXXV: THE LINES HE SAYS ==================

   The review's wave 6b. Loaded after codex74.js and before boot.js, with its
   data file js/data-requests.js (CODEX_REQUESTS, built by
   .scripts/requests/build-requests.cjs) loaded with the other data. It edits
   no earlier layer and no data body; every wrapper is typeof guarded and
   outermost, and the layer declares with var and function only. Every string
   it shows lives in V75_WORDS (read by v75W); its CSS lives in its own
   v75-style element.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. THE CUVEE LADDER. On a served card of a Champagne house whose record
      (CHAMPAGNE_HOUSES, by codex59's own match of a house to its wines)
      names two cuvees or more, the house's prestige cuvees drawn under the
      wine's name in the house's order: the record's second cuvee first where
      it stands before the cuvee, then the cuvee and its forms in the record's
      order, then a second cuvee that stands beside or after it. Names only,
      never a price; the rung that is this bottle is marked, and the card's
      own vintage is said under the ladder. Open on a card that is a rung,
      folded on the house's other cards, so the card's ten keeps its place on
      the first screen. Never on a past wine.
   2. THE GUEST ASKS FOR A WINE. The twenty request workshops of
      CODEX_REQUESTS (the ask, the one question that splits it, two or three
      roads, each with its reason and the line to say) drawn beside the dish
      workshops in the Cellar Compass (its Fall pairings) and under The guest
      says, each road a door to its card. A road to a wine not served tonight
      (a past wine, or one the house no longer holds) is left out, and an ask
      with fewer than two roads left is left out whole.
   3. THE APPELLATION LINES. On a region page, the ten and the twenty the
      reading gives an appellation (its wines[] entry's ten and twenty),
      beside codex69's chapter: the ten in view, the twenty folded.

   THE STORE. None: the layer adds no storage key and no record, and the
   stored level is never moved. */

var V75_WORDS = {
  ladderH: 'The house\'s prestige cuvées',
  ladderLine: '{house}, in the house\'s order',
  ladderThis: 'This bottle',
  ladderVintage: 'This bottle is the {y} vintage.',
  ladderNV: 'This bottle is non vintage.',
  reqH: 'The guest asks for a wine',
  reqLead: 'Twenty asks heard at the table. Ask the one question first, then follow the road the guest takes.',
  reqCount: '{n} asks, {r} roads to wines on the list',
  reqQ: 'Ask first',
  reqWhy: 'Why this wine',
  reqSay: 'Say it',
  reqOpen: 'Open the card: {wine}',
  reqNone: 'No house on this device.',
  linesH: 'Say it at the table',
  linesLead: 'The appellations of this page in a sentence, and in twenty seconds.',
  linesTwenty: 'In twenty seconds',
  colour_red: 'red',
  colour_white: 'white',
  colour_rose: 'rosé',
  colour_sparkling: 'sparkling',
  colour_sweet: 'sweet',
  colour_fortified: 'fortified',
  colour_orange: 'orange'
};
function v75W(key, vars) {
  var s = Object.prototype.hasOwnProperty.call(V75_WORDS, key) ? V75_WORDS[key] : '';
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v75Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v75Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v75Obj(o) { return o && typeof o === 'object' && !Array.isArray(o) ? o : null; }
function v75List(a) { return Array.isArray(a) ? a : []; }
function v75Str(s) { return typeof s === 'string' ? s.trim() : (typeof s === 'number' ? String(s) : ''); }
function v75Doc() { try { return (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') ? document : null; } catch (e) { return null; } }
function v75Try(fn, dflt) { try { var v = fn(); return v == null ? dflt : v; } catch (e) { return dflt; } }
function v75House() { return v75Try(function () { return (typeof v32HasHouse === 'function' && v32HasHouse() && typeof v28House === 'function') ? v28House() : null; }, null); }
function v75Past(x) { try { return (typeof v60IsPast === 'function') ? !!v60IsPast(x) : /^\s*Past /.test(String(x && x.section || '')); } catch (e) { return false; } }
function v75Wine(id) { var h = v75House(), hit = null; v75List(h && h.wines).some(function (w) { if (w && w.id === id) { hit = w; return true; } return false; }); return hit; }
function v75Served(id) { var w = v75Wine(id); return !!(w && w.name && !v75Past(w)); }
function v75Fold(s) { var x = String(s || '').toLowerCase(); try { x = x.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { } return x.replace(/[\u2018\u2019'`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
function v75Node(doc, html) { var t = doc.createElement('div'); t.innerHTML = html; return t.firstChild; }
function v75After(ref, node) { if (ref && ref.parentNode && node) ref.parentNode.insertBefore(node, ref.nextSibling); }

/* =========== 1. the cuvee ladder =========== */

/* The rungs of a house record, in the house's order, names only. */
function v75Ladder(r) {
  if (!r) return [];
  var cv = v75Obj(r.cuvee) || {}, also = v75Obj(r.also);
  var main = [];
  if (v75Str(cv.name)) main.push(v75Str(cv.name));
  v75List(cv.forms).forEach(function (f) { var n = v75Str(f && f.name); if (n) main.push(n); });
  var a = also ? v75Str(also.name) : '';
  var out = (a && also.standing === 'before') ? [a].concat(main) : (a ? main.concat([a]) : main);
  var seen = {};
  return out.filter(function (n) { var k = v75Fold(n); if (!k || seen[k]) return false; seen[k] = 1; return true; });
}
/* The house of a served wine, by codex59's match; the cuvee's own library producer marks its line. */
var V75 = { map: null, mapFor: null };
function v75HouseMap() {
  var h = v75House();
  if (V75.map && V75.mapFor === h) return V75.map;
  var map = {};
  try {
    if (h && typeof v59Houses === 'function' && typeof v59HouseWines === 'function') {
      v59Houses().forEach(function (r) {
        var own = (typeof v59Library === 'function') ? v75Try(function () { return v59Library(r.cuveeId); }, null) : null;
        var line = own && v75Str(own.p) ? v75Fold(own.p) : '';
        v59HouseWines(r).forEach(function (x) {
          if (!x || !x.id || map[x.id]) return;
          map[x.id] = { r: r, line: !!(line && v75Fold(x.producer) === line) };
        });
      });
    }
  } catch (e) { map = {}; }
  V75.map = map; V75.mapFor = h;
  return map;
}
/* Which rung this bottle is: the longest rung name its name holds (with or without the house's name), else the
   cuvee where the library files the wine under the cuvee's own producer; -1 where it is none of them. */
function v75RungOf(rungs, w, r, line) {
  var name = ' ' + v75Fold(w && w.name) + ' ', house = v75Fold(r && r.house), at = -1, len = 0;
  rungs.forEach(function (n, i) {
    var k = v75Fold(n), bare = (house && k.indexOf(house + ' ') === 0) ? k.slice(house.length + 1) : k;
    [k, bare].forEach(function (x) { if (x && name.indexOf(' ' + x + ' ') >= 0 && x.length > len) { at = i; len = x.length; } });
  });
  if (at < 0 && line && rungs.length) {
    var cv = v75Str(v75Obj(r.cuvee) && r.cuvee.name);
    rungs.forEach(function (n, i) { if (at < 0 && n === cv) at = i; });
  }
  return at;
}
function v75LadderFor(id) {
  var w = v75Wine(String(id || ''));
  if (!w || v75Past(w)) return null;
  var hit = v75HouseMap()[w.id];
  if (!hit) return null;
  var rungs = v75Ladder(hit.r);
  if (rungs.length < 2) return null;
  return { r: hit.r, w: w, rungs: rungs, at: v75RungOf(rungs, w, hit.r, hit.line) };
}
function v75LadderHtml(L) {
  if (!L) return '';
  var y = v75Str(L.w.vintage);
  return '<section class="v75-ladder" id="v75-ladder" aria-labelledby="v75-ladder-h" data-house="' + v75Esc(L.r.key) + '">'
    + '<details class="v75-fold"' + (L.at >= 0 ? ' open' : '') + '><summary><span class="v75-sum" id="v75-ladder-h">' + v75Esc(v75W('ladderH')) + '</span></summary>'
    + '<p class="v75-soft">' + v75Esc(v75W('ladderLine', { house: v75Str(L.r.house) })) + '</p>'
    + '<ol class="v75-rungs">' + L.rungs.map(function (n, i) {
      var me = i === L.at;
      return '<li class="v75-rung' + (me ? ' v75-this' : '') + '" data-rung="' + i + '"' + (me ? ' aria-current="true"' : '') + '><span class="v75-rname">' + v75Esc(n) + '</span>'
        + (me ? ' <span class="v75-mark">' + v75Esc(v75W('ladderThis')) + '</span>' : '') + '</li>';
    }).join('') + '</ol>'
    + '<p class="v75-vintage" id="v75-vintage">' + v75Esc(/^\d{4}$/.test(y) ? v75W('ladderVintage', { y: y }) : v75W('ladderNV')) + '</p>'
    + '</details></section>';
}
function v75CardAdd(html, id) {
  if (typeof html !== 'string' || html.indexOf('id="v28-card"') < 0 || html.indexOf('id="v75-ladder"') >= 0) return html;
  var L = v75LadderFor(id);
  if (!L) return html;
  var keys = html.indexOf('id="v74-keys"'), end = -1;
  if (keys >= 0) { end = html.indexOf('</ul>', keys); if (end >= 0) end += 5; }
  if (end < 0) { var at = html.indexOf('id="v28-h"'); end = at >= 0 ? html.indexOf('</h2>', at) : -1; if (end >= 0) end += 5; }
  if (end < 0) return html;
  return html.slice(0, end) + v75LadderHtml(L) + html.slice(end);
}
if (typeof v28CardHtml === 'function') {
  var _v75CardHtml = v28CardHtml;
  v28CardHtml = function (id) {
    var html = _v75CardHtml.apply(this, arguments);
    try { html = v75CardAdd(html, id); } catch (e) { }
    return html;
  };
}

/* =========== 2. the guest asks for a wine =========== */

function v75Asks() {
  var d = (typeof CODEX_REQUESTS !== 'undefined') ? v75Obj(CODEX_REQUESTS) : null;
  if (!d || !v75House()) return [];
  var out = [];
  v75List(d.asks).forEach(function (a) {
    if (!a || !v75Str(a.id) || !v75Str(a.ask)) return;
    var roads = v75List(a.roads).filter(function (r) { return r && v75Str(r.wineId) && v75Served(r.wineId); });
    if (roads.length >= 2) out.push({ id: a.id, ask: a.ask, question: v75Str(a.question), roads: roads });
  });
  return out;
}
function v75RequestsHtml(where) {
  var asks = v75Asks();
  var html = '<section class="card v75-requests" id="v75-requests" data-where="' + v75Esc(where) + '" aria-labelledby="v75-req-h">'
    + '<h3 class="secgroup" id="v75-req-h">' + v75Esc(v75W('reqH')) + '</h3>'
    + '<p class="v75-soft">' + v75Esc(v75W('reqLead')) + '</p>';
  if (!asks.length) return html + '<p class="v75-soft">' + v75Esc(v75W('reqNone')) + '</p></section>';
  var n = asks.reduce(function (s, a) { return s + a.roads.length; }, 0);
  html += '<p class="v75-soft" id="v75-req-count">' + v75Esc(v75W('reqCount', { n: asks.length, r: n })) + '</p>';
  return html + asks.map(function (a) {
    return '<details class="v75-ask" id="v75-r-' + v75Esc(a.id) + '"><summary>' + v75Esc(a.ask) + '</summary>'
      + (a.question ? '<p class="v75-q"><span class="v75-label">' + v75Esc(v75W('reqQ')) + '</span> ' + v75Esc(a.question) + '</p>' : '')
      + '<ol class="v75-roads">' + a.roads.map(function (r) {
        var w = v75Wine(r.wineId), name = v75Str(w && w.name) || v75Str(r.wine);
        return '<li class="v75-road" data-id="' + v75Esc(r.wineId) + '"><p class="v75-rtitle">' + v75Esc(r.title) + '</p>'
          + '<p class="v75-why"><span class="v75-label">' + v75Esc(v75W('reqWhy')) + '</span> ' + v75Esc(r.reason) + '</p>'
          + '<p class="v75-say"><span class="v75-label">' + v75Esc(v75W('reqSay')) + '</span> ' + v75Esc(r.line) + '</p>'
          + '<button type="button" class="btn small ghost v75-door" data-v75="wine" data-id="' + v75Esc(r.wineId) + '">' + v75Esc(v75W('reqOpen', { wine: name })) + '</button></li>';
      }).join('') + '</ol></details>';
  }).join('') + '</section>';
}
function v75CompassWorkshops(root) {
  var doc = v75Doc();
  if (!doc || root.querySelector('#v75-requests')) return;
  var st = v75Try(function () { return (typeof v40State === 'function') ? v40State() : null; }, null);
  if (!st || st.kind !== 'workshops') return;
  var ov = root.querySelector('.v40-overview');
  if (ov) v75After(ov, v75Node(doc, v75RequestsHtml('compass')));
}
function v75GuestSays(root) {
  var doc = v75Doc();
  if (!doc || root.querySelector('#v75-requests')) return;
  var page = root.querySelector('#v74-guest');
  if (page) page.appendChild(v75Node(doc, v75RequestsHtml('guestsays')));
}

/* =========== 3. the appellation lines =========== */

function v75Region(slug) { return v75Try(function () { return (typeof v69Find === 'function') ? v69Find(slug) : ((typeof v39Find === 'function') ? v39Find(slug) : null); }, null); }
function v75Apps(a) { return v75List(a && a.wines).filter(function (w) { return w && v75Str(w.style) && v75Str(w.ten) && v75Str(w.twenty); }); }
function v75ColourWord(c) { var k = 'colour_' + v75Fold(c).replace(/ /g, '_'); return v75Own(V75_WORDS, k) ? v75W(k) : v75Str(c); }
function v75LinesHtml(a) {
  var list = v75Apps(a);
  if (!list.length) return '';
  return '<section class="card v75-lines" id="v75-lines" aria-labelledby="v75-lines-h"><h3 class="secgroup" id="v75-lines-h">' + v75Esc(v75W('linesH')) + '</h3>'
    + '<p class="v75-soft">' + v75Esc(v75W('linesLead')) + '</p>'
    + list.map(function (w, i) {
      return '<div class="v75-app" data-i="' + i + '"><p class="v75-aname"><b>' + v75Esc(w.style) + '</b>' + (v75Str(w.colour) ? ' <span class="v75-colour">' + v75Esc(v75ColourWord(w.colour)) + '</span>' : '') + '</p>'
        + '<p class="v75-ten">' + v75Esc(w.ten) + '</p>'
        + '<details class="v75-twenty"><summary>' + v75Esc(v75W('linesTwenty')) + '</summary><p>' + v75Esc(w.twenty) + '</p></details></div>';
    }).join('') + '</section>';
}
function v75RegionPage(root, slug) {
  var doc = v75Doc(), page = root.querySelector('.v39-article');
  if (!doc || !page || page.querySelector('#v75-lines')) return;
  var html = v75LinesHtml(v75Region(slug));
  if (!html) return;
  var ref = page.querySelector('#v69-chapter') || page.querySelector('#v69-list') || page.querySelector('section.v56-minute') || page.querySelector('.viewhead');
  if (ref) v75After(ref, v75Node(doc, html));
}

/* =========== after each draw =========== */

function v75AfterDraw() {
  var doc = v75Doc();
  if (!doc || typeof S === 'undefined' || !S) return;
  var root = doc.getElementById('app') || doc.body;
  if (!root) return;
  if (S.view === 'cellarcompass') { try { v75CompassWorkshops(root); } catch (e) { } }
  if (S.view === 'guestsays') { try { v75GuestSays(root); } catch (e) { } }
  if (S.view === 'region') {
    var slug = '';
    try { slug = (typeof v32Arg === 'function') ? v32Arg('region') : ''; } catch (e) { slug = ''; }
    if (slug) { try { v75RegionPage(root, slug); } catch (e) { } }
  }
}
if (typeof render === 'function') {
  var _v75Render = render;
  render = function () {
    var out = _v75Render.apply(this, arguments);
    try { v75AfterDraw(); } catch (e) { }
    try { setTimeout(function () { try { v75AfterDraw(); } catch (e) { } }, 0); } catch (e) { }
    return out;
  };
}

/* =========== the taps =========== */

function v75Click(ev) {
  var t = ev && ev.target;
  var node = t && t.closest ? t.closest('[data-v75]') : null;
  if (!node || node.disabled) return;
  var act = node.getAttribute('data-v75'), id = node.getAttribute('data-id') || '';
  if (act === 'wine' && id) {
    ev.preventDefault();
    try { if (typeof v32Remember === 'function') v32Remember(node); } catch (e) { }
    if (typeof v32Go === 'function') v32Go({ view: 'cellar', arg: id }, 'push');
  }
}
(function () {
  var doc = v75Doc();
  if (!doc || typeof doc.addEventListener !== 'function') return;
  try { doc.addEventListener('click', v75Click, true); } catch (e) { }
})();

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v75-style'); if (had && had.id === 'v75-style') return; }
  var css = document.createElement('style');
  css.id = 'v75-style';
  css.textContent = [
    '.wrap .v75-ladder{margin:6px 0 12px}',
    '.wrap .v75-fold summary{min-height:44px;display:flex;align-items:center;cursor:pointer}',
    '.wrap .v75-sum{font-variant:small-caps;letter-spacing:.04em;font-weight:600}',
    '.wrap .v75-fold summary::after{content:"\\203A";margin-left:auto;padding-left:10px;font-size:1.2em;transition:transform .15s}',
    '.wrap .v75-fold[open] summary::after{transform:rotate(90deg)}',
    '.wrap .v75-rungs{margin:4px 0;padding-left:22px}',
    '.wrap .v75-rung{margin:3px 0}',
    '.wrap .v75-this .v75-rname{font-weight:600}',
    '.wrap .v75-mark{border:1px solid var(--gold,#c9a45c);border-radius:999px;padding:0 8px;font-size:.85em;margin-left:4px}',
    '.wrap .v75-soft{margin:4px 0;opacity:.9;font-size:.95em}',
    '.wrap .v75-vintage{margin:4px 0;font-size:.95em}',
    '.wrap .v75-requests,.wrap .v75-lines{margin:14px 0}',
    '.wrap .v75-ask{border-top:1px solid var(--line,#5a4c38);padding:8px 0}',
    '.wrap .v75-ask summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-weight:600}',
    '.wrap .v75-roads{padding-left:20px;margin:6px 0}',
    '.wrap .v75-road{margin:10px 0}',
    '.wrap .v75-rtitle{font-weight:600;margin:2px 0}',
    '.wrap .v75-why,.wrap .v75-say,.wrap .v75-q{margin:4px 0}',
    '.wrap .v75-say{border-left:3px solid var(--gold,#c9a45c);padding-left:8px}',
    '.wrap .v75-label{font-size:.85em;text-transform:uppercase;letter-spacing:.04em}',
    '.wrap .v75-door{min-height:44px;max-width:100%;white-space:normal;text-align:left}',
    '.wrap .v75-app{border-top:1px solid var(--line,#5a4c38);padding:8px 0}',
    '.wrap .v75-aname,.wrap .v75-ten{margin:4px 0}',
    '.wrap .v75-twenty summary{min-height:44px;display:flex;align-items:center;cursor:pointer}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
