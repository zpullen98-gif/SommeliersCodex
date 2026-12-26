/* ================== CODEX LXXXII: THE MAPS ==================

   The review's wave 7e. Loaded after codex81.js and before boot.js. Its
   data is js/data-field-atlas.js as .scripts/atlas-regions/build.cjs now
   writes it (146 maps: every region with a map of its own, the fourteen
   that had none among them, and Burgundy drawn in three sheets beside its
   overview), from the must-show list of .scripts/atlas-regions/must-show.cjs.
   It edits no earlier layer and no data body; every wrapper is typeof
   guarded and outermost, and the layer declares with var and function only.
   Every string it shows lives in V82_WORDS (read by v82W); its CSS lives in
   its own v82-style element.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. THE SHEET CHOOSER on Burgundy's region page: Overview, Chablis, Cote
      d'Or, Chalonnaise and Maconnais, the overview first and pressed until
      another is chosen, each redrawn in place (codex55's chooser), with a
      door to the chosen sheet's field map. A district's mark always lands
      on the overview: choosing it again first. The same row of sheets
      stands on each sheet's field map screen.
   2. UNDER EACH MAP, on the region page, the country page and the field
      map screen: the areas named in italics without a number, and the
      folded Other towns, the map's context places, kept in the data and
      never drawn. Find reads both.
   3. THE MAP QUIZ (codex56, #/v/v56mapquiz) deals the numbered places,
      the must-show places, of every kind but the context towns; codex63's
      rule that a crowded dot (within 24 px of another at 390) is asked by
      name stays. A context place is never dealt.
   4. A sheet is named by its own title in the quiz and in its reading
      door, which opens Burgundy.

   THE STORE. Nothing is written: no address is minted beyond the new maps'
   own (#/v/fieldmap/<id>), the chosen sheet lives in codex55's in memory
   chooser, and the stored level is never moved. */

var V82_WORDS = {
  areasH: 'Areas',
  areasLine: 'Named in italics on the map, without a number.',
  otherH: 'Other towns',
  otherCount: '{n} towns',
  otherOne: '1 town',
  otherLine: 'Towns nearby that the lessons do not name, kept for orientation. They are not drawn on the map.',
  sheetsAria: 'The sheets of {name}',
  sheetsH: 'The sheets of {name}',
  overview: 'Overview',
  sheetDoor: 'Open the field map of {title}',
  'burgundy-chablis': 'Chablis',
  'burgundy-cote-d-or': 'C\u00f4te d\'Or',
  'burgundy-chalonnaise-maconnais': 'Chalonnaise and M\u00e2connais'
};
function v82W(key, vars) {
  var s = Object.prototype.hasOwnProperty.call(V82_WORDS, key) ? V82_WORDS[key] : '';
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v82Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v82List(a) { return Array.isArray(a) ? a : []; }
function v82Str(s) { return typeof s === 'string' ? s.trim() : ''; }
function v82Fold(s) { var x = String(s || '').toLowerCase(); try { x = x.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { } return x; }
function v82Doc() { try { return (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') ? document : null; } catch (e) { return null; } }
function v82Maps() { try { return (typeof v45Maps === 'function') ? v82List(v45Maps()) : []; } catch (e) { return []; } }
function v82Map(id) { var hit = null; v82Maps().some(function (m) { if (m && m.id === id) { hit = m; return true; } return false; }); return hit; }

/* A context place: a town kept for orientation, never a study place. */
var V82_CONTEXT_KIND = 'town / city context';
function v82IsContext(p) { return !!p && v82Str(p.kind) === V82_CONTEXT_KIND; }

/* ----- the sheets ----- */

/* A region drawn in sheets: its overview (the region's own map) first, then each sheet in the file's order. */
function v82Sheets(m) {
  if (!m || m.type !== 'region') return [];
  var home = m.part ? v82Map(m.slug) : m;
  if (!home || home.part) return [];
  var parts = v82Maps().filter(function (x) { return x && x.part && x.slug === home.id; });
  return parts.length ? [home].concat(parts) : [];
}
function v82SheetName(m) {
  if (!m) return '';
  if (!m.part) return v82W('overview');
  return v82W(m.id) || v82Str(m.title);
}
function v82RegionName(home) {
  var a = null;
  try { a = (typeof v39Find === 'function') ? v39Find(home.slug || home.id) : null; } catch (e) { a = null; }
  return v82Str(a && a.name) || v82Str(home.title);
}
function v82ChooseKey(home) { return 'region:' + home.id; }
function v82Chosen(home, sheets) {
  var id = '';
  try { id = (typeof V55_CHOSEN !== 'undefined' && V55_CHOSEN) ? V55_CHOSEN[v82ChooseKey(home)] : ''; } catch (e) { id = ''; }
  var hit = null;
  sheets.forEach(function (s) { if (s.id === id) hit = s; });
  return hit || sheets[0];
}
function v82ChipsHtml(home, sheets, chosen) {
  var name = v82RegionName(home);
  return '<nav class="v32chips v55-choose v82-sheets" aria-label="' + v82Esc(v82W('sheetsAria', { name: name })) + '" data-v82-home="' + v82Esc(home.id) + '">'
    + sheets.map(function (s) {
      return '<button type="button" class="v28-chip" data-v55="choose" data-key="' + v82Esc(v82ChooseKey(home)) + '" data-map="' + v82Esc(s.id) + '" aria-pressed="' + (s === chosen ? 'true' : 'false') + '">' + v82Esc(v82SheetName(s)) + '</button>';
    }).join('') + '</nav>';
}

/* ----- under each map: the areas and the folded Other towns ----- */

function v82Names(list) { return v82List(list).filter(function (p) { return p && v82Str(p.name); }).map(function (p) { return '<li>' + v82Esc(p.name) + '</li>'; }).join(''); }
function v82AreasHtml(m) {
  var areas = v82List(m && m.areas);
  if (!areas.length) return '';
  return '<div class="v82-areas"><h4>' + v82Esc(v82W('areasH')) + '</h4><p class="v45-small">' + v82Esc(v82W('areasLine')) + '</p><ul class="v82-names">' + v82Names(areas) + '</ul></div>';
}
function v82OthersHtml(m) {
  var ctx = v82List(m && m.context);
  if (!ctx.length) return '';
  var count = ctx.length === 1 ? v82W('otherOne') : v82W('otherCount', { n: ctx.length });
  return '<details class="v82-others" data-v82-others="' + v82Esc(m.id) + '"><summary>' + v82Esc(v82W('otherH')) + ' <span class="v82-count">' + v82Esc(count) + '</span></summary>'
    + '<p class="v45-small">' + v82Esc(v82W('otherLine')) + '</p><ul class="v82-names">' + v82Names(ctx) + '</ul></details>';
}
function v82UnderHtml(m, door) {
  var inner = v82AreasHtml(m) + v82OthersHtml(m);
  if (door && m && typeof v45Button === 'function') inner = '<div class="v45-actions v82-door">' + v45Button(v82W('sheetDoor', { title: v82Str(m.title) }), 'map', m.id) + '</div>' + inner;
  return '<div class="v82-under" data-v82-under="' + v82Esc(m ? m.id : '') + '">' + inner + '</div>';
}

/* ----- 1 and 2: the inline map of the region and country pages ----- */

if (typeof v55MapHtml === 'function') {
  var _v82MapHtml = v55MapHtml;
  v55MapHtml = function (m) {
    var sheets = [], chosen = m;
    try { sheets = v82Sheets(m); if (sheets.length && !m.part) chosen = v82Chosen(m, sheets); else sheets = []; } catch (e) { sheets = []; chosen = m; }
    var html = _v82MapHtml.call(this, chosen);
    try {
      if (!html) return html;
      var s = String(html);
      if (sheets.length) {
        var at = s.indexOf('<div class="v55-mapfig"');
        if (at >= 0) s = s.slice(0, at) + v82ChipsHtml(m, sheets, chosen) + s.slice(at);
      }
      var end = s.lastIndexOf('</section>');
      var under = v82UnderHtml(chosen, sheets.length > 0);
      return end >= 0 ? s.slice(0, end) + under + s.slice(end) : s + under;
    } catch (e) { return html; }
  };
}
/* A chip redraws the figure (codex55); the areas, the Other towns and the door follow the map chosen. */
if (typeof v55Choose === 'function') {
  var _v82Choose = v55Choose;
  v55Choose = function (btn) {
    var out = _v82Choose.apply(this, arguments);
    try {
      var page = btn && typeof btn.closest === 'function' ? (btn.closest('.v55-page') || btn.closest('.v55-map')) : null;
      var under = page ? page.querySelector('.v82-under') : null;
      var m = v82Map(btn.getAttribute('data-map') || '');
      if (under && m) {
        var nav = page.querySelector('.v82-sheets');
        var box = v82Doc().createElement('div');
        box.innerHTML = v82UnderHtml(m, !!nav);
        if (box.firstChild) under.parentNode.replaceChild(box.firstChild, under);
      }
    } catch (e) { }
    return out;
  };
}
/* A district's mark is the overview's: on another sheet the overview is chosen again first. */
if (typeof v55PinShow === 'function') {
  var _v82PinShow = v55PinShow;
  v55PinShow = function (btn) {
    try {
      var page = btn && typeof btn.closest === 'function' ? btn.closest('.v55-page') : null;
      var nav = page ? page.querySelector('.v82-sheets') : null;
      var holder = page ? page.querySelector('.v55-mapfig') : null;
      var home = nav ? nav.getAttribute('data-v82-home') : '';
      if (nav && holder && home && holder.getAttribute('data-v55-map') !== home) {
        var chip = nav.querySelector('[data-map="' + home + '"]');
        if (chip && typeof v55Choose === 'function') v55Choose(chip);
      }
    } catch (e) { }
    return _v82PinShow.apply(this, arguments);
  };
}

/* ----- 1 and 2: the field map screen (#/v/fieldmap/<id>) ----- */

function v82SheetRowHtml(m) {
  var sheets = v82Sheets(m);
  if (!sheets.length || typeof v45Button !== 'function') return '';
  var home = sheets[0], name = v82RegionName(home);
  return '<nav class="v82-sheetrow" aria-label="' + v82Esc(v82W('sheetsAria', { name: name })) + '"><h3>' + v82Esc(v82W('sheetsH', { name: name })) + '</h3><div class="v45-actions">'
    + sheets.map(function (s) {
      var b = v45Button(v82SheetName(s), 'map', s.id, s.id === m.id);
      return s.id === m.id ? b.replace('<button ', '<button aria-current="page" ') : b;
    }).join('') + '</div></nav>';
}
function v82DecorateField(view) {
  if (!view || typeof view.querySelector !== 'function') return;
  var m = null;
  try { m = (typeof S !== 'undefined' && S) ? v82Map(S._v45map) : null; } catch (e) { m = null; }
  if (!m || view.querySelector('.v82-under')) return;
  var doc = v82Doc();
  if (!doc) return;
  var key = view.querySelector('.v45-key');
  if (key) {
    var box = doc.createElement('div');
    box.innerHTML = v82UnderHtml(m, false);
    if (box.firstChild) key.appendChild(box.firstChild);
  }
  var row = v82SheetRowHtml(m);
  var head = view.querySelector('.viewhead') || view.querySelector('h2');
  if (row && head && head.parentNode) {
    var r = doc.createElement('div');
    r.innerHTML = row;
    if (r.firstChild) head.parentNode.insertBefore(r.firstChild, head.nextSibling);
  }
}
var _v82FieldView = (typeof V25_VIEWS !== 'undefined' && V25_VIEWS) ? V25_VIEWS.fieldmap : null;
if (typeof _v82FieldView === 'function') {
  V25_VIEWS.fieldmap = function () {
    var view = _v82FieldView.apply(this, arguments);
    try { v82DecorateField(view); } catch (e) { }
    return view;
  };
}
/* A sheet's reading door opens its region, named as the region. */
if (typeof v45ReadingActions === 'function') {
  var _v82ReadingActions = v45ReadingActions;
  v45ReadingActions = function (m) {
    try {
      if (m && m.part) {
        var home = v82Map(m.slug);
        if (home) { var c = Object.create(m); c.title = v82RegionName(home); return _v82ReadingActions.call(this, c); }
      }
    } catch (e) { }
    return _v82ReadingActions.apply(this, arguments);
  };
}
/* Find reads a map's areas and its Other towns as well as its numbered places. */
if (typeof v45SearchText === 'function') {
  var _v82SearchText = v45SearchText;
  v45SearchText = function (m) {
    var s = _v82SearchText.apply(this, arguments);
    try { return s + ' ' + v82Fold(v82List(m && m.areas).concat(v82List(m && m.context)).map(function (p) { return p && p.name; }).join(' ')); } catch (e) { return s; }
  };
}

/* ----- 3 and 4: the map quiz ----- */

/* Every numbered place but a context town and the map's own name, at its dot. */
if (typeof v56QPlaces === 'function') {
  var _v82QPlaces = v56QPlaces;
  v56QPlaces = function (m) {
    var prev = _v82QPlaces.apply(this, arguments);
    try {
      if (!m || !Array.isArray(m.places) || typeof v55Project !== 'function') return prev;
      var title = v82Fold(v82Str(m.title));
      var out = [];
      m.places.forEach(function (p, i) {
        if (!p || !v82Str(p.name) || v82IsContext(p) || v82Fold(v82Str(p.name)) === title) return;
        var at = v55Project(m, p);
        if (!at) return;
        out.push({ i: i, n: i + 1, name: v82Str(p.name), note: v82Str(p.note), x: at.x, y: at.y });
      });
      return out;
    } catch (e) { return prev; }
  };
}
if (typeof v56MapName === 'function') {
  var _v82MapName = v56MapName;
  v56MapName = function (m) {
    if (m && m.part && v82Str(m.title)) return v82Str(m.title);
    return _v82MapName.apply(this, arguments);
  };
}

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v82-style'); if (had && had.id === 'v82-style') return; }
  var css = document.createElement('style');
  css.id = 'v82-style';
  css.textContent = [
    '.wrap .v82-under,.wrap .v82-sheetrow{overflow-wrap:anywhere;max-width:100%}',
    '.wrap .v82-under{margin:10px 0}',
    '.wrap .v82-areas h4{margin:12px 0 4px}',
    '.wrap .v82-names{columns:2;column-gap:16px;margin:4px 0;padding-left:18px}',
    '.wrap .v82-names li{break-inside:avoid;margin:2px 0}',
    '.wrap .v82-areas .v82-names li{font-style:italic}',
    '.wrap .v82-others{border-top:1px solid var(--line,#5a4c38);margin:10px 0}',
    '.wrap .v82-others>summary{min-height:44px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;cursor:pointer;font-weight:600}',
    '.wrap .v82-count{font-weight:400;opacity:.85}',
    '.wrap .v82-door{margin:8px 0}',
    '.wrap .v82-door .btn,.wrap .v82-sheetrow .btn{max-width:100%;white-space:normal}',
    '.wrap .v82-sheetrow{margin:8px 0 12px}',
    '.wrap .v82-sheetrow h3{margin:4px 0}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
