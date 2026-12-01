/* ================== CODEX LXI: TRUE TONIGHT ==================

   The review of November 2026 read every Brennan's room as a guest of the
   floor would, and found pages that said untrue things: a cold address that
   claimed there was no list, a walk that ended before it began, a quiz that
   fell to the course bank, a card that named a dish no longer served, a
   count written into prose. Loaded after codex60.js and before boot.js. It
   edits no earlier layer and no data file; every wrapper is typeof guarded
   and outermost, and the layer declares with var and function only. Every
   string it shows lives in V61_WORDS (read by v61W); its CSS lives in its
   own v61-style element, every selector under .wrap, every colour one of
   the house's own tokens.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. A CARD'S SECOND CHOICES ARE SERVED DISHES. codex28's v28WineBlock
      drew "Also the second choice for" from every dish whose pairing names
      the wine second, past dishes too. The block now reads the dishes the
      house serves (codex60's v60Live), so a past dish is no first pick, no
      second choice and no dish of a tasting pour on any card. The rest of
      the house is the very object the block was given.

   2. A COLD ADDRESS SAYS WHAT IS TRUE. While the device has no house and
      the shipped pack is still being read at load, the whole list
      (#/v/fulllist), Our list by heart (#/v/houserecite) and a room that
      would say "No restaurant on this device yet" say the list is being
      read; once the read settles each draws again, as it is. Our list by
      heart opened with no walk in memory deals a fresh walk when the house
      has one, and says why when it has none, never "0 calls made". A
      house quiz (Quiz our wine list, Pair the menu) leaves its kind in its
      history entry; opened cold at #/v/quiz with that mark, the Service
      rehearsal room is drawn with a line that the round opens afresh once
      the list is read, and the same round is dealt again then, in place of
      the course bank.

   3. BOTH DATES IN THE HEAD. Every Brennan's room (each page that carries
      the room bar) names under its title the date the wine list was
      printed and the date the menus were read: the list's own readOn once
      the list file is read, else the newest read of the list's page the
      pack's sources record; the menus' date is the pack's menusReadOn.
      Neither date is written here.

   4. A PAST CARD READS AS IT WAS. A past wine's card heads its table
      block "As it was poured", and its price chip and its price facts read
      "was $40 a glass".

   5. ONE PRICE FORMAT. A row's price tag and a card's price chip read as
      the full list's rows do: whole dollars without cents, thousands with
      a comma, a glass price "a glass" ("$30 a glass", "$12,500"). A pour
      on the tastings (a sentence) is left as it is.

   6. COUNTS FROM THE DATA. The Cellar Compass's scope note no longer
      carries a written count of wine records: it names the day of its
      review, read from the data's own reviewedOn.

   House rules observed: a new layer, no edits to earlier files; top-level
   declarations are var and function only; no pictorial glyph and no mark
   at or above U+2190 in anything this file writes; no dash of any
   spelling; British spelling; nobody named. */

/* =========== the words =========== */

var V61_WORDS = {
  reading: 'Reading the restaurant\'s list on this device. This page draws again once it is read.',
  readingWalk: 'Reading the restaurant\'s list on this device. The walk opens once it is read.',
  readingRound: 'Reading the restaurant\'s list on this device. The round you were in opens afresh once it is read.',
  reciteHead: 'Our list by heart',
  listPrinted: 'Wine list printed {date}',
  menusRead: 'Menus read {date}',
  joiner: ' · ',
  asPoured: 'As it was poured',
  was: 'was {price}',
  aGlass: 'a glass',
  aBottle: 'a bottle',
  aHalf: 'a half bottle',
  reviewed: 'the developed wine records of {date}'
};

function v61W(key, vars) {
  var s = V61_WORDS[key] || '';
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v61Esc(s) { return (typeof v28Esc === 'function') ? v28Esc(s) : String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v61Unesc(s) { return String(s == null ? '' : s).replace(/&quot;/g, '"').replace(/&#39;/g, '\'').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'); }
function v61Str(s) { return typeof s === 'string' ? s.trim() : ''; }
function v61Date(iso) { try { return (typeof v28Date === 'function') ? v28Date(iso) : String(iso || ''); } catch (e) { return ''; } }
function v61House() { try { return (typeof v28House === 'function') ? v28House() : null; } catch (e) { return null; } }
function v61IsPast(item) { try { return (typeof v60IsPast === 'function') ? v60IsPast(item) : false; } catch (e) { return false; } }

/* =========== 1. a card's second choices are served dishes =========== */

/* The house as given, its dishes the served dishes; one copy kept per house object. */
var V61_DISHES = { h: null, out: null };
function v61ServedDishes(h) {
  if (!h || typeof h !== 'object' || !Array.isArray(h.dishes) || typeof v60Live !== 'function') return h;
  if (V61_DISHES.h === h) return V61_DISHES.out;
  var out = h;
  try {
    var live = v60Live(h);
    if (live && live !== h && Array.isArray(live.dishes) && live.dishes.length !== h.dishes.length) {
      out = {};
      Object.keys(h).forEach(function (k) { out[k] = h[k]; });
      out.dishes = live.dishes;
    }
  } catch (e) { out = h; }
  V61_DISHES.h = h; V61_DISHES.out = out;
  return out;
}
if (typeof v28WineBlock === 'function') {
  var _v61WineBlock = v28WineBlock;
  v28WineBlock = function (h, item, row) {
    var args = Array.prototype.slice.call(arguments);
    args[0] = v61ServedDishes(h);
    return _v61WineBlock.apply(this, args);
  };
}

/* =========== 2. a cold address says what is true =========== */

/* Pending while the boot's sync and the shipped pack are being read. */
var V61_BOOT = { pending: false, drew: {} };
function v61HasHouse() {
  try { if (typeof v32HasHouse === 'function') return !!v32HasHouse(); } catch (e) { }
  var h = v61House();
  return !!(h && Array.isArray(h.wines) && h.wines.length);
}
function v61Cold() { return V61_BOOT.pending && !v61HasHouse(); }

/* A house round's kind, kept in its history entry. */
var V61_Q = null;
var V61_RESUME = null;
function v61Stamp(state) {
  if (!V61_Q || typeof S === 'undefined' || !S || S.view !== 'quiz') return state;
  if (V61_Q.pool === null) V61_Q.pool = S.pool;
  if (S.pool !== V61_Q.pool) return state;
  var out = {};
  if (state && typeof state === 'object') Object.keys(state).forEach(function (k) { out[k] = state[k]; });
  out.v61q = V61_Q.kind;
  return out;
}
if (typeof v32Hist === 'function') {
  var _v61Hist = v32Hist;
  v32Hist = function (kind, state, url) {
    var args = Array.prototype.slice.call(arguments);
    try { args[1] = v61Stamp(state); } catch (e) { }
    return _v61Hist.apply(this, args);
  };
}
function v61Starting(kind, fn, self, args) {
  V61_Q = { kind: kind, pool: null };
  var ok;
  try { ok = fn.apply(self, args); } finally {
    if (typeof S !== 'undefined' && S && S.view === 'quiz' && S.pool) V61_Q.pool = S.pool; else V61_Q = null;
  }
  return ok;
}
if (typeof startHouseSectionDrill === 'function') {
  var _v61SectionDrill = startHouseSectionDrill;
  startHouseSectionDrill = function (section) {
    return v61Starting('list:' + (typeof section === 'string' ? section : ''), _v61SectionDrill, this, arguments);
  };
}
if (typeof startHousePairDrill === 'function') {
  var _v61PairDrill = startHousePairDrill;
  startHousePairDrill = function () {
    return v61Starting('pair', _v61PairDrill, this, arguments);
  };
}
function v61Deal(kind) {
  if (kind === 'pair') return typeof startHousePairDrill === 'function' ? startHousePairDrill() : false;
  if (typeof kind === 'string' && kind.indexOf('list:') === 0) return typeof startHouseSectionDrill === 'function' ? startHouseSectionDrill(kind.slice(5)) : false;
  return false;
}

/* The house round opened cold: the rehearsal room while the list is read, the round once it is. */
(function () {
  try {
    if (typeof V32 === 'undefined' || !V32 || V32.moved || typeof V32.initialHash !== 'string') return;
    if (!/^#\/v\/quiz\/?$/.test(V32.initialHash)) return;
    var st = (typeof v32CurState === 'function') ? v32CurState() : null;
    var kind = st && typeof st.v61q === 'string' ? st.v61q : '';
    if (!kind || (kind !== 'pair' && kind.indexOf('list:') !== 0)) return;
    if (typeof v32Running === 'function' && v32Running()) return;
    V61_RESUME = { kind: kind, view: 'houserehearsal' };
    S.view = 'houserehearsal';
  } catch (e) { }
})();

function v61Resume() {
  var r = V61_RESUME;
  if (!r || !v61HasHouse()) return false;
  V61_RESUME = null;
  if (typeof S === 'undefined' || !S || S.view !== r.view) return false;
  if (typeof V32 !== 'undefined' && V32) V32.pend = 'replace';
  var ok = false;
  try { ok = v61Deal(r.kind); } catch (e) { ok = false; }
  if (!ok) { try { render(); } catch (e) { } }
  return ok;
}

/* Once the read settles, or the house arrives: each page drawn cold draws again. */
function v61Wake() {
  if (v61Resume()) return;
  if (typeof S === 'undefined' || !S) return;
  var drew = V61_BOOT.drew;
  if (drew[S.view] && (!V61_BOOT.pending || v61HasHouse())) {
    V61_BOOT.drew = {};
    try { render(); } catch (e) { }
  }
}
(function () {
  try {
    var waits = [];
    if (typeof V27_LAST !== 'undefined' && V27_LAST && typeof V27_LAST.then === 'function') waits.push(V27_LAST);
    if (typeof V27_BOOT_PACK !== 'undefined' && V27_BOOT_PACK && typeof V27_BOOT_PACK.then === 'function') waits.push(V27_BOOT_PACK);
    if (!waits.length || typeof Promise === 'undefined') return;
    /* a house already on the device is read by the sync alone: a cold round need not wait for the pack */
    if (waits[0] === V27_LAST) Promise.resolve(V27_LAST).catch(function () { return null; }).then(function () { setTimeout(v61Resume, 0); });
    V61_BOOT.pending = true;
    Promise.all(waits.map(function (p) { return Promise.resolve(p).catch(function () { return null; }); })).then(function () {
      V61_BOOT.pending = false;
      setTimeout(v61Wake, 0);
    });
  } catch (e) { V61_BOOT.pending = false; }
})();
if (typeof v27Redraw === 'function') {
  var _v61Redraw = v27Redraw;
  v27Redraw = function () {
    var out = _v61Redraw.apply(this, arguments);
    try { v61Wake(); } catch (e) { }
    return out;
  };
}

/* The whole list, cold: the list is being read, not absent. */
if (typeof v29ViewHtml === 'function') {
  var _v61ListHtml = v29ViewHtml;
  v29ViewHtml = function () {
    var html = _v61ListHtml.apply(this, arguments);
    try {
      if (typeof html !== 'string' || !v61Cold() || typeof v29W !== 'function') return html;
      var said = '<p class="v28-soft" role="status">' + v29W('noList') + '</p>';
      if (html.indexOf(said) < 0) return html;
      V61_BOOT.drew.fulllist = true;
      return html.split(said).join('<p class="v28-soft v61-reading" role="status">' + v61Esc(v61W('reading')) + '</p>');
    } catch (e) { return html; }
  };
}

/* Our list by heart with no walk in memory: a fresh walk, the read, or the reason. */
if (typeof v27ReciteHtml === 'function') {
  var _v61ReciteHtml = v27ReciteHtml;
  v27ReciteHtml = function () {
    try {
      if (typeof S !== 'undefined' && S && !S._v27hr) {
        var head = '<div class="v25page"><div class="viewhead"><h2>' + v61Esc(v61W('reciteHead')) + '</h2>';
        if (v61Cold()) {
          V61_BOOT.drew.houserecite = true;
          return head + '<div class="sub v61-reading" role="status">' + v61Esc(v61W('readingWalk')) + '</div></div></div>';
        }
        var deck = [];
        try { deck = (typeof v27ReciteDeck === 'function' && typeof v27Current === 'function') ? v27ReciteDeck(v27Current()) : []; } catch (e) { deck = []; }
        if (deck && deck.length) {
          S._v27hr = { deck: (typeof shuffle === 'function') ? shuffle(deck) : deck.slice(), idx: 0, revealed: false };
        } else {
          var why = '';
          try { why = (typeof v27ReciteLine === 'function') ? v27ReciteLine() : ''; } catch (e) { why = ''; }
          if (why) return head + '<div class="sub" role="status">' + v61Esc(why) + '</div></div></div>';
        }
      }
    } catch (e) { }
    return _v61ReciteHtml.apply(this, arguments);
  };
}

/* =========== 3. both dates in the head =========== */

var V61_LIST_HOST = /^https:\/\/hub\.binwise\.com\//;
function v61ListDate(h) {
  try {
    if (typeof V29_LIST !== 'undefined' && V29_LIST && V29_LIST.status === 'ready' && V29_LIST.data && v61Str(V29_LIST.data.readOn)) return v61Str(V29_LIST.data.readOn);
  } catch (e) { }
  var best = '';
  (h && Array.isArray(h.sources) ? h.sources : []).forEach(function (s) {
    if (!s || typeof s.url !== 'string' || !V61_LIST_HOST.test(s.url)) return;
    var d = v61Str(s.readOn);
    if (/^\d{4}-\d{2}-\d{2}/.test(d) && d > best) best = d;
  });
  return best;
}
function v61DatesLine(h) {
  if (!h) return '';
  var parts = [];
  var list = v61ListDate(h);
  if (list) parts.push(v61W('listPrinted', { date: v61Date(list) }));
  if (v61Str(h.menusReadOn)) parts.push(v61W('menusRead', { date: v61Date(h.menusReadOn) }));
  return parts.join(v61W('joiner'));
}
/* The head of the room drawn: the menus line codex41 and codex48 drew becomes both dates; any other room gains them. */
function v61Head(root) {
  if (!root || typeof root.querySelector !== 'function') return;
  var page = root.querySelector('.v48-flow');
  if (!page) return;
  var head = null;
  for (var i = 0; i < page.children.length; i++) { if (page.children[i].classList && page.children[i].classList.contains('viewhead')) { head = page.children[i]; break; } }
  if (!head) return;
  var h = v61House();
  if (!v61HasHouse()) return;
  var line = v61DatesLine(h);
  if (!line) return;
  var had = head.querySelector('.v61-dates');
  if (had) { had.textContent = line; return; }
  var menus = (typeof v41W === 'function' && h && h.menusReadOn) ? v41W('sub', { date: v61Date(h.menusReadOn) }) : null;
  var subs = head.querySelectorAll('.sub');
  for (var j = 0; j < subs.length; j++) {
    if (menus && subs[j].textContent === menus) { subs[j].textContent = line; subs[j].classList.add('v61-dates'); return; }
  }
  var div = document.createElement('div');
  div.className = 'sub v61-dates';
  div.textContent = line;
  head.appendChild(div);
}

/* While the list is read, a room's "No restaurant on this device yet" says the list is being read. */
function v61ColdLines(root) {
  if (!root || typeof root.querySelectorAll !== 'function' || typeof S === 'undefined' || !S) return;
  if (V61_RESUME && S.view === V61_RESUME.view) {
    var page = root.querySelector('.v48-flow');
    if (page && !page.querySelector('.v61-reading')) {
      var p = document.createElement('p');
      p.className = 'v32-line v61-reading';
      p.setAttribute('role', 'status');
      p.textContent = v61W('readingRound');
      var nav = page.querySelector('.v48-nav, nav[data-v48-nav]');
      if (nav && nav.parentNode === page) page.insertBefore(p, nav.nextSibling); else page.appendChild(p);
    }
  }
  if (!v61Cold() || typeof v32W !== 'function') return;
  var none = v32W('noHouse');
  var lines = root.querySelectorAll('.v32-line');
  for (var i = 0; i < lines.length; i++) {
    if (lines[i].textContent === none) {
      lines[i].textContent = v61W('reading');
      lines[i].classList.add('v61-reading');
      lines[i].setAttribute('role', 'status');
      V61_BOOT.drew[S.view] = true;
    }
  }
}
if (typeof render === 'function') {
  var _v61Render = render;
  render = function () {
    var out = _v61Render.apply(this, arguments);
    try {
      var app = (typeof document !== 'undefined' && document && typeof document.getElementById === 'function') ? document.getElementById('app') : null;
      if (app) { v61ColdLines(app); v61Head(app); }
    } catch (e) { }
    return out;
  };
}

/* =========== 4 and 5. one price format; a past card as it was =========== */

function v61Amount(s) {
  var n = Number(String(s).replace(/,/g, ''));
  if (!isFinite(n)) return '';
  var t = (Math.round(n * 100) % 100 === 0) ? String(Math.round(n)) : n.toFixed(2);
  var parts = t.split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return '$' + parts.join('.');
}
var V61_PRICE = /^\$([\d,]+(?:\.\d+)?)(?:\s+(glass|bottle|half-bottle|half bottle))?$/i;
/* Every printed price of the item is a glass price. */
function v61AllGlass(item) {
  var p = (item && Array.isArray(item.prices) ? item.prices : []).filter(function (x) { return x && v61Str(x.printed); });
  return p.length > 0 && p.every(function (x) { return /^by the glass$/i.test(v61Str(x.meal)) || /\sglass$/i.test(v61Str(x.printed)); });
}
/* A price string in the one format; anything that is not a price (a pour on the tastings) as it was. */
function v61Price(str, item, was) {
  if (typeof str !== 'string' || !str) return str;
  var glass = v61AllGlass(item);
  var parts = str.split(/\s+·\s+/);
  var out = [];
  for (var i = 0; i < parts.length; i++) {
    var m = V61_PRICE.exec(parts[i].trim());
    if (!m) return str;
    var amount = v61Amount(m[1]);
    if (!amount) return str;
    var unit = (m[2] || '').toLowerCase();
    var measure = unit === 'glass' ? v61W('aGlass') : unit === 'bottle' ? v61W('aBottle') : unit ? v61W('aHalf') : (glass ? v61W('aGlass') : '');
    out.push(measure ? amount + ' ' + measure : amount);
  }
  var s = out.join(v61W('joiner'));
  return was ? v61W('was', { price: s }) : s;
}
function v61Item(id) {
  var h = v61House();
  var hit = null;
  (h && Array.isArray(h.wines) ? h.wines : []).some(function (w) { if (w && w.id === id) { hit = w; return true; } return false; });
  return hit;
}

/* A row's price tag. */
if (typeof v28RowHtml === 'function') {
  var _v61RowHtml = v28RowHtml;
  v28RowHtml = function (r, againIds) {
    var args = Array.prototype.slice.call(arguments);
    try {
      if (r && typeof r === 'object' && typeof r.price === 'string' && r.price) {
        var p = v61Price(r.price, r.item, !!(r.item && v61IsPast(r.item)));
        if (p !== r.price) {
          var copy = {};
          Object.keys(r).forEach(function (k) { copy[k] = r[k]; });
          copy.price = p;
          args[0] = copy;
        }
      }
    } catch (e) { }
    return _v61RowHtml.apply(this, args);
  };
}

/* A card's price chip; on a past card its price facts and its table block's head too. */
var V61_CHIP = /(<p class="v28-price-line"><span class="lvltag">)([^<]*)(<\/span>)/;
var V61_FACT = /(<dt>(?:By the glass|Bottle)<\/dt><dd>)(\$[^<]*)(<\/dd>)/g;
function v61CardDraw(html, item) {
  if (typeof html !== 'string' || !item) return html;
  var past = v61IsPast(item);
  var out = html.replace(V61_CHIP, function (all, a, text, b) {
    var p = v61Price(v61Unesc(text), item, past);
    return p === v61Unesc(text) ? all : a + v61Esc(p) + b;
  });
  if (!past) return out;
  out = out.replace(V61_FACT, function (all, a, text, b) {
    var p = v61Price(v61Unesc(text), item, true);
    return p === v61Unesc(text) ? all : a + v61Esc(p) + b;
  });
  var at = (typeof v28W === 'function') ? v28W('atTable') : 'At the table';
  var heads = ['id="v54-table-h">' + at + '</h3>', '<h3 class="secgroup">' + at + '</h3>'];
  for (var i = 0; i < heads.length; i++) {
    var k = out.indexOf(heads[i]);
    if (k >= 0) { out = out.slice(0, k) + heads[i].replace('>' + at + '<', '>' + v61Esc(v61W('asPoured')) + '<') + out.slice(k + heads[i].length); break; }
  }
  return out;
}
if (typeof v28CardHtml === 'function') {
  var _v61CardHtml = v28CardHtml;
  v28CardHtml = function (id) {
    var html = _v61CardHtml.apply(this, arguments);
    try { return v61CardDraw(html, v61Item(id)); } catch (e) { return html; }
  };
}

/* =========== 6. counts from the data =========== */

var V61_COUNT = /\b\d[\d,]*\s+developed wine records\b/;
var V61_COMPASS = { src: null, out: null };
if (typeof v40Data === 'function') {
  var _v61Data40 = v40Data;
  v40Data = function () {
    var d = _v61Data40.apply(this, arguments);
    try {
      if (!d || typeof d !== 'object' || !d.scope || typeof d.scope.note !== 'string' || !V61_COUNT.test(d.scope.note)) return d;
      if (V61_COMPASS.src === d) return V61_COMPASS.out;
      var day = v61Date(d.scope.reviewedOn);
      if (!day) return d;
      var out = {}, scope = {};
      Object.keys(d).forEach(function (k) { out[k] = d[k]; });
      Object.keys(d.scope).forEach(function (k) { scope[k] = d.scope[k]; });
      scope.note = d.scope.note.replace(V61_COUNT, v61W('reviewed', { date: day }));
      out.scope = scope;
      V61_COMPASS.src = d; V61_COMPASS.out = out;
      return out;
    } catch (e) { return d; }
  };
}

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v61-style'); if (had && had.id === 'v61-style') return; }
  var css = document.createElement('style');
  css.id = 'v61-style';
  css.textContent = [
    '.wrap .v61-dates{margin-top:2px}',
    '.wrap .v61-reading{font-style:italic;color:var(--parch2)}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
