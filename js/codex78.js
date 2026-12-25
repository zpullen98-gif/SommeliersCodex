/* ================== CODEX LXXVIII: THE VINTAGE TABLE ==================

   The review's wave 7. Loaded after codex76.js and before boot.js, with its
   data file js/data-vintages.js (VINTAGES, built by
   .scripts/vintages/build-vintages.cjs from the checked research) loaded just
   before it. It edits no earlier layer and no data body; every wrapper is
   typeof guarded and outermost, and the layer declares with var and function
   only. Every string it shows lives in V78_WORDS (read by v78W); its CSS
   lives in its own v78-style element.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. THE VINTAGES PAGE (#/v/vintages), with a door from the Atlas root and
      from Find: three folded sections. Port, each declared year a row with
      the houses that declared it, and each house's single quinta years;
      Champagne, each house a row with its vintage years and the cuvees;
      Burgundy, each year a row with the weather of the season and the red
      and the white style, marked as judged in 2026, the sources named.
      Declared years are facts; the Burgundy lines describe the season, never
      a bottle, and carry no score.
   2. THE HOOK. codex76 left v76VintageNote saying nothing; here it reads the
      table. A list row (with a card or assembled) or a served wine card
      whose place and year match a cell exactly shows one line: for the Cote
      d'Or, the season's style with its weather folded beneath; for a Port
      house in a year it declared, the declaration and the count of houses;
      for a Champagne house in a year it made a vintage, that fact. The place
      is read from what the Codex already holds on the row (the list's place
      and the producer's region) or the card (its region, grapes and name);
      when unsure, nothing is shown. A past wine never shows a note, and no
      line says the bottle is ready or good.

   THE STORE. None: the layer adds no storage key and no record, and the
   stored level is never moved. */

var V78_WORDS = {
  pageH: 'The vintage table',
  pageSub: 'Port declarations, Champagne vintages and the Burgundy seasons, each on two sources',
  pageLead: 'Facts first: the years the Port houses declared and the years the Champagne houses made a vintage. The Burgundy lines describe the weather and the style of each season as judged in 2026. They describe the season, not any bottle.',
  portH: 'Port: the declared years',
  portLead: 'Each year a house declared a Vintage Port, and the houses that declared it.',
  portGeneral: 'A general declaration',
  portSplit: 'Not a general declaration',
  portHouses: '{n} houses',
  portHouse: '1 house',
  quintaH: 'Single quinta and second label years, by house',
  champH: 'Champagne: the vintage years',
  champLead: 'Each house, the years it made a vintage and the cuvées released in them.',
  burgH: 'Burgundy: the seasons of the Côte d\'Or',
  burgLead: 'Each year, the weather and the style of the red and the white, as judged in 2026. They describe the season, not the bottle.',
  burgWeather: 'The weather',
  burgRed: 'Red',
  burgWhite: 'White',
  burgJudged: 'As judged in 2026: the season, not the bottle.',
  sources: 'Sources',
  atlasDoor: 'The vintage table',
  atlasDoorLine: 'Port declarations, Champagne vintages and the Burgundy seasons',
  findH: 'Vintages',
  findRow: 'The vintage table',
  findLine: 'Port, Champagne and Burgundy by year',
  noteBurg: 'The season, as judged in 2026, not this bottle: {style}',
  noteWeather: 'The weather of {year}',
  notePort: 'A declared year ({n} houses)',
  notePort1: 'A declared year (1 house)',
  noteChamp: '{house} made a vintage in {year}',
  noteH: 'The year'
};
function v78W(key, vars) {
  var s = Object.prototype.hasOwnProperty.call(V78_WORDS, key) ? V78_WORDS[key] : '';
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v78Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v78Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v78List(a) { return Array.isArray(a) ? a : []; }
function v78Str(s) { return typeof s === 'string' ? s.trim() : (typeof s === 'number' ? String(s) : ''); }
function v78Doc() { try { return (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') ? document : null; } catch (e) { return null; } }
function v78Fold(s) { var x = String(s || '').toLowerCase(); try { x = x.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { } return x.replace(/[\u2018\u2019'`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
function v78Data() { return (typeof VINTAGES !== 'undefined' && VINTAGES && typeof VINTAGES === 'object') ? VINTAGES : null; }
function v78Past(x) { try { return (typeof v60IsPast === 'function') ? !!v60IsPast(x) : /^\s*Past /.test(String(x && x.section || '')); } catch (e) { return false; } }
function v78KV(item, k) {
  if (!item) return null;
  try { if (typeof v28KV === 'function') { var v = v28KV(item, k); if (v != null) return v; } } catch (e) { }
  var f = item[k];
  return (f && typeof f === 'object' && !Array.isArray(f) && v78Own(f, 'value')) ? f.value : (f == null ? null : f);
}
function v78House() { try { return (typeof v32HasHouse === 'function' && v32HasHouse() && typeof v28House === 'function') ? v28House() : null; } catch (e) { return null; } }
function v78Wine(id) { var h = v78House(), hit = null; v78List(h && h.wines).some(function (w) { if (w && w.id === id) { hit = w; return true; } return false; }); return hit; }
function v78ListReady() { return (typeof V29_LIST !== 'undefined' && V29_LIST && V29_LIST.status === 'ready') ? V29_LIST : null; }

/* =========== the table, indexed once =========== */

var V78 = { ix: null, ixFor: null };
function v78Index() {
  var V = v78Data();
  if (!V) return null;
  if (V78.ixFor === V && V78.ix) return V78.ix;
  var ix = { port: {}, portYear: {}, champ: {}, burg: {} };
  var name = function (n) { return v78Fold(n); };
  v78List(V.port && V.port.years).forEach(function (y) {
    ix.portYear[String(y.year)] = y;
    v78List(y.houses).forEach(function (h) { ix.port[name(h)] = h; v78List(V.alias && V.alias[h]).forEach(function (a) { ix.port[name(a)] = h; }); });
  });
  v78List(V.champagne).forEach(function (c) { ix.champ[name(c.house)] = c; });
  v78List(V.burgundy).forEach(function (b) { ix.burg[String(b.year)] = b; });
  V78.ix = ix; V78.ixFor = V;
  return ix;
}
function v78Year(s) { var y = v78Str(s); return /^\d{4}$/.test(y) ? y : ''; }

/* =========== the readings: the place and year of a row or a card =========== */

/* Outside the Cote d'Or, or where the place cannot say: Chablis, the Chalonnais, the Maconnais, Beaujolais, and the
   regional Bourgogne (which may come from anywhere in the region). */
var V78_NOT_COTE = /\b(?:bourgogne|chablis|chalonnaise?|maconnais|macon|mercurey|rully|givry|montagny|bouzeron|pouilly|fuisse|saint veran|beaujolais|fleurie|morgon|moulin a vent|brouilly|chenas|julienas|regnie|chiroubles|california|oregon)\b/;
var V78_PORT_NOT = /\b(?:colheita|late bottled|lbv|garrafeira|tawny|quinta|crusted|ruby|white|reserve|vargellas|vesuvio|bomfim|roeda|seixo|guimaraens)\b/;
var V78_CHAMP_PLACE = /\b(?:champagne|cote des blancs|montagne de reims|vallee de la marne|cote des bar|aube)\b/;

function v78BurgCell(year, colour) {
  var ix = v78Index(), b = ix && year && v78Own(ix.burg, year) ? ix.burg[year] : null;
  var side = b && colour ? b[colour] : null;
  if (!side) return null;
  return { kind: 'burgundy', id: side.id, year: year, colour: colour, style: side.style, weather: colour === 'white' && b.weatherWhite ? b.weatherWhite : b.weather };
}
function v78PortCell(year, producer) {
  var ix = v78Index(), y = ix && year && v78Own(ix.portYear, year) ? ix.portYear[year] : null;
  var house = ix && v78Own(ix.port, v78Fold(producer)) ? ix.port[v78Fold(producer)] : '';
  if (!y || !house || v78List(y.houses).indexOf(house) < 0) return null;
  return { kind: 'port', id: y.id, year: year, house: house, n: v78List(y.houses).length };
}
function v78ChampCell(year, producer) {
  var ix = v78Index(), c = ix && v78Own(ix.champ, v78Fold(producer)) ? ix.champ[v78Fold(producer)] : null;
  if (!c || !year) return null;
  var hit = null;
  v78List(c.years).some(function (y) { if (String(y.year) === year) { hit = y; return true; } return false; });
  if (!hit) return null;
  return { kind: 'champagne', id: c.id, year: year, house: c.house, cuvees: v78List(hit.cuvees) };
}

/* A list row: its place as the list prints it, its producer as the list keys it. */
function v78RowCell(r) {
  var L = v78ListReady();
  if (!L || !r || r.group != null || v78Past(r)) return null;
  var year = v78Year(r.vintage);
  if (!year) return null;
  var p = L.producers && v78Own(L.producers, r.pk) ? L.producers[r.pk] : null;
  var prod = p ? v78Str(p.name) : '', region = p ? v78Fold(p.region) : '', country = p ? v78Fold(p.country) : '';
  var place = String(r.place || ''), sec = String(r.section || '');
  var m = /^France ~ Burgundy ~ (Red|White) ~ (.+)$/.exec(place);
  if (m && (sec === 'France ~ Burgundy ~ Red' || sec === 'France ~ Burgundy ~ White')) {
    if (V78_NOT_COTE.test(v78Fold(m[2])) || !region || V78_NOT_COTE.test(region)) return null;
    return v78BurgCell(year, m[1] === 'Red' ? 'red' : 'white');
  }
  if (/^Fortified Wines\b/.test(place) && country === 'portugal') {
    if (V78_PORT_NOT.test(v78Fold(r.name))) return null;
    return v78PortCell(year, prod);
  }
  if ((/^Champagne\b/.test(place) || /^(?:Half-bottles|Large Formats) ~ Champagne\b/.test(place)) && V78_CHAMP_PLACE.test(region)) {
    return v78ChampCell(year, prod);
  }
  return null;
}
/* A served card: its region, its grapes and its name, as the pack prints them. */
function v78WineCell(w) {
  if (!w || v78Past(w)) return null;
  var year = v78Year(v78KV(w, 'vintage'));
  if (!year) return null;
  var region = v78Fold(v78KV(w, 'region')), prod = v78Str(v78KV(w, 'producer')), name = v78Fold(w.name);
  if (/\bburgundy\b/.test(region) && /\bcote de (?:beaune|nuits)\b/.test(region) && !V78_NOT_COTE.test(region)) {
    var g = v78List(v78KV(w, 'grapes')).map(v78Fold);
    var colour = g.length === 1 && g[0] === 'pinot noir' ? 'red' : g.length === 1 && g[0] === 'chardonnay' ? 'white' : '';
    return colour ? v78BurgCell(year, colour) : null;
  }
  if (/\bdouro\b/.test(region) && /\bvintage port\b/.test(name) && !V78_PORT_NOT.test(name)) return v78PortCell(year, prod);
  if (/\bchampagne\b/.test(region)) return v78ChampCell(year, prod);
  return null;
}

/* The one line a cell says, and its block. */
function v78Line(c) {
  if (!c) return '';
  if (c.kind === 'burgundy') return v78W('noteBurg', { style: c.style });
  if (c.kind === 'port') return c.n === 1 ? v78W('notePort1') : v78W('notePort', { n: c.n });
  if (c.kind === 'champagne') return v78W('noteChamp', { house: c.house, year: c.year });
  return '';
}
function v78NoteHtml(c) {
  if (!c) return '';
  var html = '<div class="v78-note" data-vintage-cell="' + v78Esc(c.id) + '" data-vintage-year="' + v78Esc(c.year) + '" data-vintage-kind="' + v78Esc(c.kind) + '">'
    + '<p class="v78-line"><span class="v78-label">' + v78Esc(v78W('noteH')) + '</span> ' + v78Esc(v78Line(c)) + '</p>';
  if (c.kind === 'burgundy' && c.weather) html += '<details class="v78-weather"><summary>' + v78Esc(v78W('noteWeather', { year: c.year })) + '</summary><p class="v78-soft">' + v78Esc(c.weather) + '</p></details>';
  return html + '</div>';
}

/* The hook codex76 left: the line of a row, or '' where no cell matches. */
if (typeof v76VintageNote === 'function') {
  V76_VINTAGE_HOOK = 'codex78';
  v76VintageNote = function (r) { try { return v78Line(v78RowCell(r)); } catch (e) { return ''; } };
}

if (typeof v29DetailHtml === 'function') {
  var _v78DetailHtml = v29DetailHtml;
  v29DetailHtml = function (r) {
    var html = _v78DetailHtml.apply(this, arguments);
    try {
      var c = v78RowCell(r);
      if (c && typeof html === 'string' && html.indexOf('v78-note') < 0) {
        var note = v78NoteHtml(c), end = html.indexOf('</section>', html.indexOf('data-assembled="1"'));
        html = (html.indexOf('data-assembled="1"') >= 0 && end >= 0) ? html.slice(0, end + 10) + note + html.slice(end + 10) : note + html;
      }
    } catch (e) { }
    return html;
  };
}
function v78CardNote(root) {
  var doc = v78Doc(), card = root.querySelector('#v28-card');
  if (!doc || !card || card.querySelector('.v78-note')) return;
  var id = ''; try { id = String((S._v28 && S._v28.open) || ''); } catch (e) { id = ''; }
  var c = id ? v78WineCell(v78Wine(id)) : null;
  if (!c) return;
  var t = doc.createElement('div'); t.innerHTML = v78NoteHtml(c);
  var node = t.firstChild;
  node.className += ' v28-block';
  var at = card.querySelector('#v76-cardplace') || card.querySelector('#v74-yours');
  if (at && at.parentNode) at.parentNode.insertBefore(node, at.id === 'v76-cardplace' ? at.nextSibling : at); else card.appendChild(node);
}

/* =========== 1. the Vintages page =========== */

function v78Sources(list) {
  var seen = {};
  var out = v78List(list).filter(function (s) { var k = v78Fold(s.publisher); if (!k || seen[k]) return false; seen[k] = 1; return true; });
  return '<p class="v78-src"><span class="v78-label">' + v78Esc(v78W('sources')) + '</span> '
    + out.map(function (s) { return '<a href="' + v78Esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + v78Esc(s.publisher) + '</a>'; }).join(', ') + '</p>';
}
function v78PageHtml() {
  var V = v78Data();
  var head = (typeof v32Head === 'function') ? v32Head(v78W('pageH'), v78W('pageSub')) : '<div class="viewhead"><h2 tabindex="-1">' + v78Esc(v78W('pageH')) + '</h2><div class="sub">' + v78Esc(v78W('pageSub')) + '</div></div>';
  var html = '<div class="v25page v32-root v78-page" id="v78-page">' + head + '<p class="v78-lead">' + v78Esc(v78W('pageLead')) + '</p>';
  if (!V) return html + '</div>';
  var sec = function (id, title, lead, n, body) {
    return '<details class="v78-sec" id="' + id + '"><summary><span class="v78-sum">' + v78Esc(title) + '</span><span class="v78-n">' + n + '</span></summary>'
      + '<p class="v78-soft">' + v78Esc(lead) + '</p>' + body + '</details>';
  };
  var port = '<ul class="v78-rows">' + v78List(V.port.years).map(function (y) {
    var n = v78List(y.houses).length;
    return '<li class="v78-row" data-cell="' + v78Esc(y.id) + '"><p class="v78-y"><b>' + y.year + '</b> <span class="v78-soft">' + v78Esc(y.general ? v78W('portGeneral') : v78W('portSplit')) + ', ' + v78Esc(n === 1 ? v78W('portHouse') : v78W('portHouses', { n: n })) + '</span></p>'
      + '<p class="v78-houses">' + v78Esc(v78List(y.houses).join(', ')) + '</p>'
      + (y.note ? '<p class="v78-soft">' + v78Esc(y.note) + '</p>' : '') + v78Sources(y.sources) + '</li>';
  }).join('') + '</ul>';
  port += '<details class="v78-quintas" id="v78-quintas"><summary>' + v78Esc(v78W('quintaH')) + '</summary><ul class="v78-rows">' + v78List(V.port.quintas).map(function (q) {
    return '<li class="v78-row" data-cell="' + v78Esc(q.id) + '"><p class="v78-y"><b>' + v78Esc(q.house) + '</b></p>'
      + v78List(q.wines).map(function (w) { return '<p class="v78-houses">' + v78Esc(w.wine) + ': ' + v78Esc(v78List(w.years).join(', ')) + '</p>'; }).join('')
      + (q.note ? '<p class="v78-soft">' + v78Esc(q.note) + '</p>' : '') + v78Sources(q.sources) + '</li>';
  }).join('') + '</ul></details>';
  var champ = '<ul class="v78-rows">' + v78List(V.champagne).map(function (c) {
    return '<li class="v78-row" data-cell="' + v78Esc(c.id) + '"><p class="v78-y"><b>' + v78Esc(c.house) + '</b> <span class="v78-soft">' + v78Esc(v78List(c.years).map(function (y) { return y.year; }).join(', ')) + '</span></p>'
      + v78List(c.years).map(function (y) { return '<p class="v78-houses">' + y.year + ': ' + v78Esc(v78List(y.cuvees).join(', ')) + '</p>'; }).join('')
      + v78Sources(c.sources) + '</li>';
  }).join('') + '</ul>';
  var burg = '<ul class="v78-rows">' + v78List(V.burgundy).map(function (b) {
    var side = function (key, word) {
      var s = b[key];
      if (!s) return '';
      return '<div class="v78-side" data-cell="' + v78Esc(s.id) + '"><p class="v78-houses"><span class="v78-label">' + v78Esc(v78W(word)) + '</span> ' + v78Esc(s.style) + '</p>' + v78Sources(s.sources) + '</div>';
    };
    return '<li class="v78-row" data-year="' + b.year + '"><p class="v78-y"><b>' + b.year + '</b></p>'
      + '<p class="v78-houses"><span class="v78-label">' + v78Esc(v78W('burgWeather')) + '</span> ' + v78Esc(b.weather) + '</p>'
      + side('red', 'burgRed') + side('white', 'burgWhite')
      + '<p class="v78-soft v78-judged">' + v78Esc(v78W('burgJudged')) + '</p></li>';
  }).join('') + '</ul>';
  html += sec('v78-port', v78W('portH'), v78W('portLead'), v78List(V.port.years).length, port)
    + sec('v78-champ', v78W('champH'), v78W('champLead'), v78List(V.champagne).length, champ)
    + sec('v78-burg', v78W('burgH'), v78W('burgLead'), v78List(V.burgundy).length, burg);
  return html + '</div>';
}
var V78_VIEW = 'vintages';
(function () {
  var name = V78_VIEW, from = 'worldmap';
  var copy = function (reg) { try { if (reg && v78Own(reg, from)) reg[name] = reg[from]; } catch (e) { } };
  try { if (typeof V32_PARENT !== 'undefined' && V32_PARENT) V32_PARENT[name] = from; } catch (e) { }
  try { if (typeof V32_OWNER !== 'undefined') copy(V32_OWNER); } catch (e) { }
  try { if (typeof V25_UNDER !== 'undefined') copy(V25_UNDER); } catch (e) { }
  try { if (typeof V25_HUB !== 'undefined') copy(V25_HUB); } catch (e) { }
  try { if (typeof V25_AREA !== 'undefined') copy(V25_AREA); } catch (e) { }
  try {
    if (typeof V25_VIEWS !== 'undefined' && V25_VIEWS) V25_VIEWS[name] = function () {
      var html = v78PageHtml();
      if (typeof v32Build === 'function') return v32Build(html, function () { });
      var box = document.createElement('div');
      box.innerHTML = html;
      return box;
    };
  } catch (e) { }
  try { if (typeof V25_GO !== 'undefined' && V25_GO) V25_GO[name] = function () { v78Open(); }; } catch (e) { }
})();
function v78Open() { if (typeof v32Go === 'function') v32Go({ view: V78_VIEW, arg: '' }, 'push'); }

function v78DoorHtml(id) {
  return '<ul class="v25rows v32rows v78-door" id="' + id + '"><li><button type="button" class="v25row" data-v78="vintages"><span class="v25row-name">' + v78Esc(v78W('atlasDoor')) + '</span><span class="v25row-line">' + v78Esc(v78W('atlasDoorLine')) + '</span></button></li></ul>';
}
function v78AtlasDoor(root) {
  var doc = v78Doc(), page = root.querySelector('#v55-hub');
  if (!doc || !page || page.querySelector('#v78-atlas-door')) return;
  var t = doc.createElement('div'); t.innerHTML = v78DoorHtml('v78-atlas-door');
  var at = page.querySelector('#v69-rootmore') || page.querySelector('section.v56-countries');
  if (at && at.parentNode) at.parentNode.insertBefore(t.firstChild, at.nextSibling); else page.appendChild(t.firstChild);
}
/* Find: the table's own name, a group's name, or a year the table holds. */
function v78FindHtml(q) {
  var f = v78Fold(q), ix = v78Index();
  if (f.length < 3 || !ix) return '';
  var hit = /^(?:the )?(?:vintag|declar|millesim)/.test(f) || /\b(?:vintage|vintages|declared|declaration)\b/.test(f);
  if (!hit && /^\d{4}$/.test(f)) hit = v78Own(ix.portYear, f) || v78Own(ix.burg, f) || Object.keys(ix.champ).some(function (k) { return ix.champ[k].years.some(function (y) { return String(y.year) === f; }); });
  if (!hit) return '';
  return '<section class="v78-find" id="v78-find"><h3 class="secgroup">' + v78Esc(v78W('findH')) + '</h3><ul class="v32hits"><li><button type="button" class="secbtn" data-v78="vintages"><span>' + v78Esc(v78W('findRow')) + '</span><span class="n">' + v78Esc(v78W('findLine')) + '</span></button></li></ul></section>';
}
if (typeof v32SearchResults === 'function') {
  var _v78SearchResults = v32SearchResults;
  v32SearchResults = function (q) {
    var html = _v78SearchResults.apply(this, arguments);
    try { var add = v78FindHtml(q); if (add) html = add + (html || ''); } catch (e) { }
    return html;
  };
}

/* =========== after each draw =========== */

function v78AfterDraw() {
  var doc = v78Doc();
  if (!doc || typeof S === 'undefined' || !S) return;
  var root = doc.getElementById('app') || doc.body;
  if (!root) return;
  if (S.view === 'cellar') { try { v78CardNote(root); } catch (e) { } }
  if (S.view === 'worldmap') { try { v78AtlasDoor(root); } catch (e) { } }
}
if (typeof render === 'function') {
  var _v78Render = render;
  render = function () {
    var out = _v78Render.apply(this, arguments);
    try { v78AfterDraw(); } catch (e) { }
    try { setTimeout(function () { try { v78AfterDraw(); } catch (e) { } }, 0); } catch (e) { }
    return out;
  };
}

/* =========== the taps =========== */

function v78Click(ev) {
  var t = ev && ev.target;
  var node = t && t.closest ? t.closest('[data-v78]') : null;
  if (!node || node.disabled) return;
  if (node.getAttribute('data-v78') === 'vintages') {
    ev.preventDefault();
    try { if (typeof v32Remember === 'function') v32Remember(node); } catch (e) { }
    v78Open();
  }
}
(function () {
  var doc = v78Doc();
  if (!doc || typeof doc.addEventListener !== 'function') return;
  try { doc.addEventListener('click', v78Click, true); } catch (e) { }
})();

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v78-style'); if (had && had.id === 'v78-style') return; }
  var css = document.createElement('style');
  css.id = 'v78-style';
  css.textContent = [
    '.wrap .v78-page{overflow-wrap:anywhere}',
    '.wrap .v78-lead,.wrap .v78-soft{margin:4px 0;font-size:.95em}',
    '.wrap .v78-soft{opacity:.9}',
    '.wrap .v78-sec{border-top:1px solid var(--line,#5a4c38);margin:8px 0}',
    '.wrap .v78-sec>summary,.wrap .v78-quintas>summary,.wrap .v78-weather>summary{min-height:44px;display:flex;align-items:center;gap:8px;cursor:pointer}',
    '.wrap .v78-sec>summary{font-weight:600}',
    '.wrap .v78-n{margin-left:auto;font-size:.9em;opacity:.85}',
    '.wrap .v78-rows{list-style:none;margin:0;padding:0}',
    '.wrap .v78-row{border-top:1px solid var(--line,#5a4c38);padding:8px 0}',
    '.wrap .v78-y,.wrap .v78-houses,.wrap .v78-src{margin:4px 0}',
    '.wrap .v78-src{font-size:.9em}',
    '.wrap .v78-src a{color:inherit}',
    '.wrap .v78-side{margin:4px 0 4px 8px}',
    '.wrap .v78-label{font-size:.85em;text-transform:uppercase;letter-spacing:.04em}',
    '.wrap .v78-note{margin:6px 0 10px;border-left:3px solid var(--gold,#c9a45c);padding-left:8px}',
    '.wrap .v78-line{margin:4px 0}',
    '.wrap .v78-door{margin:10px 0}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
