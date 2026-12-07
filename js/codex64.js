/* ================== CODEX LXIV: AT THE TABLE ==================

   The review's wave 2. What a server needs with a guest waiting: the line
   to say, the pour, the dishes it goes with tonight, the bottle a step up
   or down, a dish's glass and bottles, and a bottle under a figure. Loaded
   after codex63.js and before boot.js. It edits no earlier layer and no
   data file; every wrapper is typeof guarded and outermost, and the layer
   declares with var and function only. Every string it shows lives in
   V64_WORDS (read by v64W); its CSS lives in its own v64-style element,
   every selector under .wrap, every colour one of the house's own tokens.
   Every spoken line is drawn as the pack holds it; what the layer computes
   (an age, a pour in millilitres, a temperature in Celsius, a count) is a
   label beside it, never a word inside it.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. THE CARD (#/v/cellar/<id>). Say it under the title; a computed age
      chip beside the price; a jump row to the card's blocks; then the
      strip above At the table: the ten in the large face with Longer (the
      twenty, then the forty five); Pour in both scales (the serving
      temperature in Fahrenheit and Celsius, a pour in ounces and
      millilitres); Tonight (only served dishes, only for a wine on the
      present list, each a door to its dish); They ask (the pack's first
      question and answer); Next to it (the bottle a step down and a step
      up in the wine's own section, by the printed price); On our list: n
      vintages (read from the whole list, filled when it is read). Without
      alcohol and the seven reading blocks below are folded. One helper,
      v64CodexDoors, names the In the Codex doors, with the flagship and
      the Champagne house; their pages already open the card, so the doors
      go both ways.
   2. THE DISHES ROOM (#/v/housedishes, #/v/housedish/<id>) takes the chip
      of Wine studies (whose door stands at the foot of the room). The
      served paired dishes by meal and course; one screen a dish with the
      glass, the second choice, the bottles in ladder order (value, sweet
      spot, splurge, half) and without alcohol; the tastings course by
      course; the Cellar Compass workshops on their dishes. Where the
      dessert menu prints a pair the pack's pairing does not name, both
      are shown, labelled, and the room lists the open point. A search of
      the Wine list that names a served dish shows its ladder first.
   3. THE LIST (#/v/brennans, #/v/fulllist). A price parsed from the
      printed string; a sort by it; ceiling chips (Up to $n) and finer
      bands; chips that wrap; 100 rows a page; the list's own sub section
      heads as a jump list; "n cards, m on the list" for the section; the
      search in two bands, whole cards first; "The same wine on our list"
      on an open row. By the glass stands open on the Wine list.
   4. GRAPE PAGES (#/v/grape/<slug>). By the glass tonight; On our list in
      order (still, sparkling, sweet; by the glass first; vintage and
      format on each row; eight, then all).
   5. THE FLOOR. Proved by .scripts/check-floor.js: a glass line in one
      tap, a dish's glass and bottles in two taps or a typed word, the
      next bottle up or down in no more, a bottle under a figure in two. */

var V64_WORDS = {
  sayIt: 'Say it',
  years: '{y}, {n} years old',
  oneYear: '{y}, one year old',
  newYear: '{y}, this year\'s vintage',
  jumpLabel: 'On this card',
  jTable: 'At the table',
  jWhere: 'Where we pour it',
  jWine: 'The wine',
  jCodex: 'In the Codex',
  jFloor: 'On the floor',
  jPractise: 'Practise',
  stripLabel: 'The strip',
  ten: 'In ten seconds',
  longer: 'Longer',
  twenty: 'In twenty seconds',
  fortyfive: 'In forty five seconds',
  pour: 'Pour',
  tempBoth: '{f}°F, {c}°C',
  ozBoth: '{oz} oz, {ml} ml',
  tonight: 'Tonight',
  tonightNone: 'No dish on tonight\'s menus names it.',
  first: 'First pick',
  second: 'Second choice',
  tierValue: 'Value bottle',
  tierClassic: 'Sweet spot bottle',
  tierSplurge: 'Splurge bottle',
  tierHalf: 'Half-bottle',
  course: '{tasting}, {course}',
  theyAsk: 'They ask',
  answer: 'Answer',
  nextTo: 'Next to it',
  stepDown: 'A step down',
  stepUp: 'A step up',
  onList: 'On our list',
  vintagesOne: 'On our list: one vintage',
  vintagesMany: 'On our list: {n} vintages',
  codexFlagship: 'The flagship: {name}',
  codexChamp: 'The Champagne house: {name}',
  foldAlcohol: 'Without alcohol',
  dishesTab: 'Dishes',
  dishesHead: 'Dishes',
  dishesSub: 'The served dishes with a pairing, by meal and course',
  dishesLede: 'Each dish opens on its glass and its bottles, in the ladder\'s order.',
  dishesCount: '{n} served dishes with a pairing',
  noHouse: 'The house collection is not loaded. Its dishes and their pairings will appear when it is available.',
  tastings: 'The tastings, course by course',
  workshopsHead: 'Workshops on these dishes',
  studiesDoor: 'Wine studies',
  studiesLine: 'The house\'s readings, drills and videos',
  openHead: 'Open points',
  openLine: 'The dessert menu prints a pair the pack\'s pairing does not name, for {names}.',
  dishGlass: 'The glass',
  dishSecond: 'Second choice',
  dishBottles: 'The bottles, in the ladder\'s order',
  dishZero: 'Without alcohol',
  dishWorkshop: 'Workshop on this dish',
  dishWorkshopDoor: 'Open the workshop: {title}',
  packPair: 'The pack\'s pairing',
  menuPair: 'The dessert menu prints',
  pairOpen: 'Open point: the two differ, so confirm at lineup which is poured.',
  packLine: 'The pack\'s line',
  dishAll: 'Every dish',
  ladderHead: '{dish}: the glass and the bottles',
  ladderLine: 'In the ladder\'s order, as the pack pairs them',
  sortLabel: 'Order',
  sortList: 'As the list runs',
  sortUp: 'Price, lowest first',
  sortDown: 'Price, highest first',
  ceilLabel: 'A ceiling',
  ceilAny: 'Any ceiling',
  ceil: 'Up to ${n}',
  bandAny: 'Any price',
  band0: 'Under $50',
  band1: '$50 to $99',
  band2: '$100 to $149',
  band3: '$150 to $249',
  band4: '$250 to $499',
  band5: '$500 to $999',
  band6: '$1,000 and over',
  more: 'Show 100 more',
  jumpList: 'The list\'s own heads in {sec}',
  everyPart: 'Every part ({n})',
  jumpFold: 'The list\'s own heads in {sec} ({n})',
  cardsOn: '{n} cards, {m} on the list',
  cardsOnSec: '{sec}: {n} cards, {m} on the list',
  oneCardOn: '{sec}: one card, {m} on the list',
  bandsLine: 'Whole cards {n} · On the whole list {m} more',
  bandCards: 'Whole cards',
  bandWhole: 'On the whole list',
  sameWine: 'The same wine on our list',
  sameRow: '{vintage}, {size}, {price}',
  glassTonight: 'By the glass tonight',
  inOrder: 'On our list in order',
  still: 'Still',
  sparkling: 'Sparkling',
  sweet: 'Sweet',
  byGlass: 'by the glass',
  bottle: 'bottle',
  nv: 'NV',
  allOf: 'All {n}'
};
function v64W(key, vars) {
  var s = V64_WORDS[key] || '';
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v64Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v64Str(s) { return typeof s === 'string' ? s.trim() : (typeof s === 'number' ? String(s) : ''); }
function v64Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v64Fold(s) { return String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
function v64Doc() { try { return (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') ? document : null; } catch (e) { return null; } }
function v64House() { try { return (typeof v28House === 'function') ? v28House() : null; } catch (e) { return null; } }
function v64KV(item, k) {
  if (!item) return null;
  try { if (typeof v28KV === 'function') { var v = v28KV(item, k); if (v != null) return v; } } catch (e) { }
  return null;
}
function v64Past(x) { try { return (typeof v60IsPast === 'function') ? !!v60IsPast(x) : /^\s*Past /.test(String(x && x.section || '')); } catch (e) { return false; } }
function v64Wines(h) { return (h && Array.isArray(h.wines) ? h.wines : []).filter(function (w) { return w && w.id && !v64Past(w); }); }
function v64Wine(h, id) { var out = null; v64Wines(h).forEach(function (w) { if (w.id === id) out = w; }); return out; }
function v64Dishes(h) { return (h && Array.isArray(h.dishes) ? h.dishes : []).filter(function (d) { return d && d.id && !v64Past(d); }); }
function v64Dish(h, id) { var out = null; v64Dishes(h).forEach(function (d) { if (d.id === id) out = d; }); return out; }
function v64Drink(h, id) {
  var out = null;
  (h && Array.isArray(h.cocktails) ? h.cocktails : []).forEach(function (c) { if (c && c.id === id && !v64Past(c)) out = c; });
  return out;
}

/* =========== the price, parsed from the printed string =========== */

/* The first figure the printed string carries, its thousands commas read: "$1,200" is 1200, "$14 glass" 14. */
function v64Money(s) {
  var m = /\$\s*([0-9][0-9,]*(?:\.[0-9]+)?)/.exec(String(s == null ? '' : s));
  if (!m) return 0;
  var n = Number(m[1].replace(/,/g, ''));
  return isFinite(n) ? n : 0;
}
/* A house wine's price, from what the list prints for it: the first printed string, else its price. */
function v64Price(w) {
  if (!w) return 0;
  var printed = (Array.isArray(w.prices) ? w.prices : []).map(function (p) { return p && v64Str(p.printed); }).filter(Boolean);
  return v64Money(printed.length ? printed[0] : w.price);
}
function v64Printed(w) {
  var printed = (Array.isArray(w && w.prices) ? w.prices : []).map(function (p) { return p && v64Str(p.printed); }).filter(Boolean);
  return printed.length ? printed[0] : v64Str(w && w.price);
}
function v64IsGlass(w) { return !!(w && v64Str(w.glass)); }

/* =========== the dishes and their pairings =========== */

var V64_TIERS = ['value', 'classic', 'splurge', 'half'];
var V64_TIER_WORD = { value: 'tierValue', classic: 'tierClassic', splurge: 'tierSplurge', half: 'tierHalf' };
function v64Pairing(d) { var p = v64KV(d, 'pairing'); return (p && typeof p === 'object' && !Array.isArray(p)) ? p : null; }
/* A dish's ladder as the pack holds it, each { tier, id }: the glass, the second choice, then the bottles in the
   ladder's order. Only wines on the present list. */
function v64Ladder(h, d) {
  var p = v64Pairing(d);
  var out = [];
  if (!p) return out;
  var add = function (tier, id, extra) { if (id && v64Wine(h, id)) out.push({ tier: tier, id: id, why: v64Str(extra && extra.why), say: v64Str(extra && extra.sayIt) }); };
  add('first', v64Str(p.wineId), { why: p.why, sayIt: p.sayIt });
  add('second', v64Str(p.secondId), { why: p.secondWhy });
  var b = (p.bottles && typeof p.bottles === 'object') ? p.bottles : {};
  V64_TIERS.forEach(function (t) { if (b[t] && typeof b[t] === 'object') add(t, v64Str(b[t].wineId), b[t]); });
  return out;
}
/* The served dishes the pack pairs, in the pack's order. */
function v64PairedDishes(h) { return v64Dishes(h).filter(function (d) { var p = v64Pairing(d); return !!(p && v64Str(p.wineId)); }); }
/* Tonight for a wine: every served dish whose ladder names it, and every tasting course that pours it. Nothing
   for a wine the present list does not hold. */
function v64Tonight(h, id) {
  var out = [];
  if (!h || !v64Wine(h, id)) return out;
  v64PairedDishes(h).forEach(function (d) {
    v64Ladder(h, d).forEach(function (x) { if (x.id === id) out.push({ dish: d, tier: x.tier }); });
  });
  (Array.isArray(h.tastings) ? h.tastings : []).forEach(function (t) {
    if (!t || v64Past(t)) return;
    (Array.isArray(t.courses) ? t.courses : []).forEach(function (c) {
      if (!c || c.pourId !== id) return;
      var dish = null;
      (Array.isArray(c.dishIds) ? c.dishIds : []).forEach(function (did) { if (!dish) dish = v64Dish(h, did); });
      out.push({ tasting: t, course: c, dish: dish });
    });
  });
  return out;
}
/* What the dessert menu prints as the pair, as the service note quotes it, and the house wine it names. */
function v64MenuPair(h, d) {
  var note = v64Str(d && d.serviceNote);
  var m = /The menu prints: (Pair, (.+?), \$([0-9]+(?:\.[0-9]+)?))\./.exec(note);
  if (!m) return null;
  var said = v64Fold(m[2]), price = Number(m[3]);
  var hit = null;
  v64Wines(h).forEach(function (w) {
    if (hit) return;
    var t = v64Fold(w.name).split(' ').filter(Boolean);
    if (t.length && t.every(function (x) { return (' ' + said + ' ').indexOf(' ' + x + ' ') >= 0; }) && v64Price(w) === price) hit = w;
  });
  return { text: m[1], wine: hit };
}
/* A served paired dish whose printed pair is not the pack's glass. */
function v64PairDiffers(h, d) {
  var mp = v64MenuPair(h, d), p = v64Pairing(d);
  if (!mp || !p) return false;
  return !mp.wine || mp.wine.id !== v64Str(p.wineId);
}
function v64OpenPoints(h) { return v64PairedDishes(h).filter(function (d) { return v64PairDiffers(h, d); }); }

/* The meals and the courses in the house's order. */
var V64_COURSES = ['Starters', 'Soups', 'Salads', 'Fall 2026', 'Entrées', 'Sides', 'Desserts', 'Christmas Eve', 'Tasting menus'];
function v64Meals(h) {
  var out = [];
  (h && Array.isArray(h.meals) ? h.meals : []).forEach(function (m) { if (m && m.name && out.indexOf(m.name) < 0) out.push(m.name); });
  v64PairedDishes(h).forEach(function (d) { (Array.isArray(d.meals) ? d.meals : []).forEach(function (m) { if (out.indexOf(m) < 0) out.push(m); }); });
  return out;
}
function v64CourseOrder(a, b) {
  var ia = V64_COURSES.indexOf(a), ib = V64_COURSES.indexOf(b);
  if (ia < 0) ia = 99; if (ib < 0) ib = 99;
  return ia-ib || (a < b ? -1 : a > b ? 1 : 0);
}

/* The Cellar Compass workshops on a dish, by the dish's name. */
function v64Workshops(d) {
  var list = [];
  try { list = (typeof v40Workshops === 'function') ? v40Workshops() : []; } catch (e) { list = []; }
  var name = v64Fold(d && d.name);
  if (!name) return [];
  return list.filter(function (w) {
    var a = v64Fold(w && w.dish);
    return !!a && (a === name || a.indexOf(name) >= 0 || name.indexOf(a) >= 0);
  });
}

/* =========== the In the Codex doors: one helper =========== */

var V64_DOORS = { key: '', fl: {}, ch: {} };
function v64DoorIndex() {
  var h = v64House();
  var key = h ? String(h.id || '') + ':' + String(h.lastWrite || '') + ':' + v64Wines(h).length : 'none';
  if (V64_DOORS.key === key) return V64_DOORS;
  var fl = {}, ch = {};
  try {
    var d = (typeof v58Data === 'function') ? v58Data() : {};
    Object.keys(d).forEach(function (k) {
      var r = d[k];
      if (!r || typeof v58HouseWines !== 'function') return;
      v58HouseWines(r).forEach(function (x) { if (x && x.id && !fl[x.id]) fl[x.id] = r; });
    });
  } catch (e) { }
  try {
    if (typeof v59Houses === 'function' && typeof v59HouseWines === 'function') {
      v59Houses().forEach(function (r) { v59HouseWines(r).forEach(function (x) { if (x && x.id && !ch[x.id]) ch[x.id] = r; }); });
    }
  } catch (e) { }
  V64_DOORS = { key: key, fl: fl, ch: ch };
  return V64_DOORS;
}
/* Every door the card's In the Codex adds for a wine, each { label, view, arg }. */
function v64CodexDoors(id) {
  var ix = v64DoorIndex(), out = [];
  var f = ix.fl[id], c = ix.ch[id];
  if (f) out.push({ label: v64W('codexFlagship', { name: v64Str(f.producer) || v64Str(f.name) }), view: 'flagship', arg: f.id });
  if (c) out.push({ label: v64W('codexChamp', { name: v64Str(c.house) || v64Str(c.name) }), view: 'champagne', arg: c.key });
  return out;
}

/* =========== the whole list, read once =========== */

function v64List() { try { return (typeof V29_LIST !== 'undefined' && V29_LIST && V29_LIST.status === 'ready') ? V29_LIST : null; } catch (e) { return null; } }
function v64LoadList() {
  try {
    if (v64List()) return Promise.resolve(true);
    if (typeof v29Load === 'function') return Promise.resolve(v29Load(v64House()));
  } catch (e) { }
  return Promise.resolve(false);
}
function v64SameName(a, b) { return v64Fold(a) === v64Fold(b); }
/* The whole list's rows of the same wine as a row: the same producer, the same name and the same place (the list
   names a Burgundy by its producer and files the vineyard as the place), every vintage and size. */
function v64SameRows(r) {
  var L = v64List();
  if (!L || !r) return [];
  return L.rows.filter(function (x) { return x !== r && x.pk === r.pk && x.place === r.place && v64SameName(x.name, r.name); });
}
/* The rows of a card on the whole list: the rows the list ties to the card, with every row of the same wine. */
function v64CardRows(id) {
  var L = v64List();
  if (!L) return null;
  var own = L.rows.filter(function (x) { return x.card === id; });
  var out = own.slice();
  own.forEach(function (r) { v64SameRows(r).forEach(function (x) { if (out.indexOf(x) < 0) out.push(x); }); });
  return out;
}
function v64Vintages(rows) {
  var seen = {};
  (rows || []).forEach(function (r) { seen[v64Str(r.vintage) || v64W('nv')] = 1; });
  return Object.keys(seen).length;
}
function v64VintageText(id) {
  var rows = v64CardRows(id);
  if (!rows || !rows.length) return '';
  var n = v64Vintages(rows);
  return n === 1 ? v64W('vintagesOne') : v64W('vintagesMany', { n: n });
}

/* =========== 1. the card =========== */

function v64Age(w) {
  var y = /^(1[89]|20)\d{2}$/.test(v64Str(w && w.vintage)) ? Number(w.vintage) : 0;
  if (!y) return '';
  var now = new Date().getFullYear();
  var n = now-y;
  if (n < 0) return '';
  if (n === 0) return v64W('newYear', { y: y });
  return n === 1 ? v64W('oneYear', { y: y }) : v64W('years', { y: y, n: n });
}
function v64FtoC(f) { return Math.round((f-32) * 5 / 9); }
/* The pour in both scales: the serving temperature the pack prints, read in Celsius beside it, and a pour in ounces
   read in millilitres. */
function v64PourBits(w) {
  var out = [];
  var serve = v64Str(v64KV(w, 'serve'));
  var m = /(\d{2})\s*(?:to|and)\s*(\d{2})\s*°\s*F/.exec(serve) || /(\d{2})\s*°\s*F/.exec(serve);
  if (m) {
    var f = m[2] ? m[1] + ' to ' + m[2] : m[1];
    var c = m[2] ? v64FtoC(Number(m[1])) + ' to ' + v64FtoC(Number(m[2])) : String(v64FtoC(Number(m[1])));
    out.push(v64W('tempBoth', { f: f, c: c }));
  }
  var pours = (Array.isArray(w && w.pours) ? w.pours : []).map(v64Str).filter(Boolean);
  pours.forEach(function (p) {
    var o = /^(\d+(?:\.\d+)?)\s*oz$/i.exec(p);
    if (o) out.push(v64W('ozBoth', { oz: o[1], ml: Math.round(Number(o[1]) * 29.5735) }));
  });
  return out;
}
/* The pack's first question a guest asks, and its answer, as the pack holds them. */
function v64TheyAsk(w) {
  var kept = Array.isArray(w && w.kept) ? w.kept : [];
  var hit = null;
  kept.forEach(function (k) { if (!hit && k && /guests ask/i.test(String(k.q || ''))) hit = k; });
  if (!hit) return null;
  var m = /Asked:\s*([\s\S]+?)\n\s*\nAnswer:\s*([\s\S]+?)(?:\n\s*\nAsked:|$)/.exec(String(hit.a || ''));
  return m ? { q: m[1].trim(), a: m[2].trim() } : null;
}
/* The bottles a step down and a step up: the wine's own section on the present list, by the printed price. */
function v64Neighbours(h, w) {
  var p = v64Price(w);
  if (!p) return { down: null, up: null };
  var same = v64Wines(h).filter(function (x) { return x.section === w.section && v64Price(x) > 0; });
  same.sort(function (a, b) { return v64Price(a)-v64Price(b) || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0); });
  var i = same.indexOf(w);
  if (i < 0) return { down: null, up: null };
  return { down: i > 0 ? same[i-1] : null, up: i < same.length-1 ? same[i + 1] : null };
}
function v64TierWord(t) { return t === 'first' ? v64W('first') : t === 'second' ? v64W('second') : v64W(V64_TIER_WORD[t] || 'tierValue'); }
function v64DoorBtn(attrs, label, cls) { return '<button type="button" class="' + (cls || 'v64-door') + '" ' + attrs + '>' + v64Esc(label) + '</button>'; }
function v64StripHtml(h, w) {
  var lines = {};
  try { lines = (typeof v28LinesShown === 'function') ? (v28LinesShown(w) || {}) : {}; } catch (e) { lines = {}; }
  var html = '<div class="v64-strip" id="v64-strip">';
  var s10 = v64Str(lines.s10), s20 = v64Str(lines.s20), s45 = v64Str(lines.s45);
  if (s10) {
    html += '<p class="v64-label">' + v64W('ten') + '</p><p class="v64-ten" id="v64-ten">' + v64Esc(s10) + '</p>';
    if (s20 || s45) {
      html += '<div class="v64-longer" id="v64-longer" hidden>'
        + (s20 ? '<p class="v64-label">' + v64W('twenty') + '</p><p class="v64-line" id="v64-twenty">' + v64Esc(s20) + '</p>' : '')
        + (s45 ? '<p class="v64-label">' + v64W('fortyfive') + '</p><p class="v64-line" id="v64-fortyfive">' + v64Esc(s45) + '</p>' : '')
        + '</div><button type="button" class="v64-chip" data-v64="longer" aria-expanded="false" aria-controls="v64-longer">' + v64W('longer') + '</button>';
    }
  }
  var pour = v64PourBits(w);
  if (pour.length) html += '<p class="v64-row"><span class="v64-label">' + v64W('pour') + '</span> <span class="v64-pour" id="v64-pour">' + v64Esc(pour.join(' · ')) + '</span></p>';
  var tn = v64Tonight(h, w.id);
  html += '<div class="v64-tonight" id="v64-tonight"><p class="v64-label">' + v64W('tonight') + '</p>';
  if (tn.length) {
    html += '<ul class="v64-list">' + tn.map(function (x) {
      if (x.tasting) {
        var cw = v64W('course', { tasting: v64Str(x.tasting.name), course: v64Str(x.course.label) });
        return '<li>' + (x.dish ? v64DoorBtn('data-v64="dish" data-id="' + v64Esc(x.dish.id) + '"', x.dish.name) + ' <span class="v64-soft">' + v64Esc(cw) + '</span>' : '<span>' + v64Esc(cw) + '</span>') + '</li>';
      }
      return '<li>' + v64DoorBtn('data-v64="dish" data-id="' + v64Esc(x.dish.id) + '"', x.dish.name) + ' <span class="v64-soft">' + v64Esc(v64TierWord(x.tier)) + '</span></li>';
    }).join('') + '</ul>';
  } else html += '<p class="v64-soft">' + v64W('tonightNone') + '</p>';
  html += '</div>';
  var ask = v64TheyAsk(w);
  if (ask) html += '<div class="v64-ask" id="v64-ask"><p class="v64-label">' + v64W('theyAsk') + '</p><p class="v64-q">' + v64Esc(ask.q) + '</p><p class="v64-a"><span class="v64-label">' + v64W('answer') + '</span> ' + v64Esc(ask.a) + '</p></div>';
  var nb = v64Neighbours(h, w);
  if (nb.down || nb.up) {
    html += '<div class="v64-next" id="v64-next"><p class="v64-label">' + v64W('nextTo') + '</p><ul class="v64-list">'
      + (nb.down ? '<li><span class="v64-soft">' + v64W('stepDown') + '</span> ' + v64DoorBtn('data-v64="wine" data-id="' + v64Esc(nb.down.id) + '" data-step="down"', nb.down.name + ', ' + v64Printed(nb.down)) + '</li>' : '')
      + (nb.up ? '<li><span class="v64-soft">' + v64W('stepUp') + '</span> ' + v64DoorBtn('data-v64="wine" data-id="' + v64Esc(nb.up.id) + '" data-step="up"', nb.up.name + ', ' + v64Printed(nb.up)) + '</li>' : '')
      + '</ul></div>';
  }
  var vt = v64VintageText(w.id);
  html += '<p class="v64-row v64-vintages"' + (vt ? '' : ' hidden') + '><button type="button" class="v64-door" data-v64="listwine" data-id="' + v64Esc(w.id) + '" id="v64-vintages">' + v64Esc(vt) + '</button></p>';
  html += '</div>';
  return html;
}
var V64_JUMPS = [['v54-table', 'jTable'], ['v54-where', 'jWhere'], ['v54-wine', 'jWine'], ['v54-codex', 'jCodex'], ['v54-floor', 'jFloor'], ['v54-practise', 'jPractise']];
var V64_FOLD = ['v54-wine', 'v54-who', 'v54-madeof', 'v54-parts', 'v54-floor', 'v54-note', 'v54-watch'];
function v64Fold7(card) {
  V64_FOLD.forEach(function (id) {
    var sec = card.querySelector('#' + id);
    if (!sec || sec.querySelector(':scope > details.v64-fold')) return;
    var head = sec.querySelector(':scope > h3');
    if (!head) return;
    var det = document.createElement('details');
    det.className = 'v64-fold';
    var sum = document.createElement('summary');
    sum.className = 'v64-foldsum';
    sum.appendChild(head);
    det.appendChild(sum);
    while (sec.firstChild) det.appendChild(sec.firstChild);
    sec.appendChild(det);
  });
}
function v64FoldAlcohol(card) {
  var where = card.querySelector('#v54-where');
  if (!where || where.querySelector('details.v64-alcohol')) return;
  var heads = where.querySelectorAll('h4');
  for (var i = 0; i < heads.length; i++) {
    if (v64Str(heads[i].textContent) !== v64W('foldAlcohol')) continue;
    var h4 = heads[i], list = h4.nextElementSibling;
    var det = document.createElement('details');
    det.className = 'v64-alcohol';
    var sum = document.createElement('summary');
    sum.textContent = v64W('foldAlcohol');
    det.appendChild(sum);
    h4.parentNode.insertBefore(det, h4);
    h4.parentNode.removeChild(h4);
    if (list && /^(UL|OL|P|DIV)$/.test(list.tagName)) det.appendChild(list);
  }
}
function v64CodexBlock(card, id) {
  var box = card.querySelector('#v54-codex');
  if (!box || box.querySelector('.v64-codexdoors')) return;
  var doors = v64CodexDoors(id);
  if (!doors.length) return;
  var p = document.createElement('div');
  p.className = 'v64-codexdoors';
  p.innerHTML = doors.map(function (d) { return v64DoorBtn('data-v64="go" data-view="' + v64Esc(d.view) + '" data-arg="' + v64Esc(d.arg) + '"', d.label, 'btn small ghost v64-codexdoor'); }).join('');
  var fold = box.querySelector(':scope > details.v64-fold');
  (fold || box).appendChild(p);
}
function v64Card(root) {
  var card = root.querySelector('#v28-card');
  if (!card || card.querySelector('#v64-strip')) return;
  var st = (typeof v28State === 'function') ? v28State() : {};
  var h = v64House();
  var w = h ? v64Wine(h, st.open) : null;
  if (!w) return;
  var title = card.querySelector('#v28-h');
  var say = v64Str(v64KV(w, 'say'));
  if (title && say) {
    var p = document.createElement('p');
    p.className = 'v64-say';
    p.id = 'v64-say';
    p.innerHTML = '<span class="v64-label">' + v64W('sayIt') + '</span> ' + v64Esc(say);
    title.parentNode.insertBefore(p, title.nextSibling);
  }
  var age = v64Age(w);
  var priceLine = card.querySelector('.v28-price-line') || (title ? title.nextSibling : null);
  if (age) {
    var chip = document.createElement('p');
    chip.className = 'v64-agerow';
    chip.innerHTML = '<span class="v64-age" id="v64-age">' + v64Esc(age) + '</span>';
    if (priceLine && priceLine.parentNode) priceLine.parentNode.insertBefore(chip, priceLine.nextSibling);
  }
  var table = card.querySelector('#v54-table');
  if (!table) return;
  var jump = document.createElement('nav');
  jump.className = 'v64-jumps';
  jump.id = 'v64-jumps';
  jump.setAttribute('aria-label', v64W('jumpLabel'));
  jump.innerHTML = V64_JUMPS.filter(function (j) { return !!card.querySelector('#' + j[0]); }).map(function (j) {
    return '<button type="button" class="v64-chip" data-v64="jump" data-to="' + j[0] + '">' + v64W(j[1]) + '</button>';
  }).join('');
  var strip = document.createElement('div');
  strip.innerHTML = v64StripHtml(h, w);
  table.parentNode.insertBefore(jump, table);
  table.parentNode.insertBefore(strip.firstChild, table);
  v64FoldAlcohol(card);
  v64Fold7(card);
  v64CodexBlock(card, w.id);
  if (!v64List()) {
    v64LoadList().then(function () { v64FillVintages(w.id); }, function () { });
  }
}
function v64FillVintages(id) {
  var doc = v64Doc();
  var b = doc ? doc.getElementById('v64-vintages') : null;
  if (!b || b.getAttribute('data-id') !== id) return;
  var t = v64VintageText(id);
  b.textContent = t;
  if (b.parentNode) b.parentNode.hidden = !t;
}

/* =========== 2. the Dishes room =========== */

var V64_VIEWS = {};
var V64_ARGS = {};
function v64View(name, def) {
  V64_VIEWS[name] = def;
  if (typeof V32_PARENT !== 'undefined' && V32_PARENT) V32_PARENT[name] = name === 'housedishes' ? 'brennans' : 'housedishes';
  if (typeof V32_OWNER !== 'undefined' && V32_OWNER) V32_OWNER[name] = 'brennans';
  if (typeof V25_UNDER !== 'undefined' && V25_UNDER) V25_UNDER[name] = 'brennans';
  if (typeof V25_HUB !== 'undefined' && V25_HUB) V25_HUB[name] = 'brennans';
  if (typeof V25_AREA !== 'undefined' && V25_AREA) V25_AREA[name] = 'brennans';
  if (typeof V41_REDRAW !== 'undefined' && V41_REDRAW) V41_REDRAW[name] = 1;
  if (typeof V25_VIEWS !== 'undefined' && V25_VIEWS) V25_VIEWS[name] = function () { return v64Build(name, def.draw(V64_ARGS[name] || '')); };
  if (typeof V25_GO !== 'undefined' && V25_GO) V25_GO[name] = function (arg) { v32Go({ view: name, arg: arg == null ? '' : String(arg) }, 'push'); };
}
function v64Build(view, html) {
  var h = v64House();
  var after = function (box) {
    if (typeof v48WireKeep === 'function') { try { v48WireKeep(box, 'housedishes', h); } catch (e) { } }
  };
  if (typeof v32Build === 'function') return v32Build(html, after);
  var box = document.createElement('div');
  box.innerHTML = html;
  after(box);
  return box;
}
function v64Head(title, sub) {
  if (typeof v32Head === 'function') return v32Head(title, sub);
  return '<div class="viewhead"><h2 tabindex="-1" class="v32-h">' + v64Esc(title) + '</h2>' + (sub ? '<div class="sub">' + v64Esc(sub) + '</div>' : '') + '</div>';
}
function v64Nav() { try { return (typeof v48NavHtml === 'function') ? v48NavHtml('housedishes') : ''; } catch (e) { return ''; } }
function v64DishRow(h, d) {
  var lad = v64Ladder(h, d);
  var g = lad.length && lad[0].tier === 'first' ? v64Wine(h, lad[0].id) : null;
  return '<li><button type="button" class="v25row v64-dishrow" data-v48-route="housedish" data-v48-arg="' + v64Esc(d.id) + '">'
    + '<span class="v25row-name">' + v64Esc(d.name) + '</span>'
    + (g ? '<span class="v25row-line">' + v64Esc(g.name) + '</span>' : '') + '</button></li>';
}
function v64RootHtml() {
  var h = v64House();
  var tab = v64W('dishesHead');
  try { if (typeof v41TabWord === 'function') tab = v64Str(v41TabWord()) || tab; } catch (e) { }
  var html = '<div class="v25page v32-root v48-flow v64-page v64-dishes">' + v64Head(tab, v64W('dishesHead')) + v64Nav();
  var dishes = h ? v64PairedDishes(h) : [];
  html += '<p class="v48-lead">' + v64Esc(v64W('dishesSub')) + '</p>';
  if (!h) html += '<p class="v48-note">' + v64W('noHouse') + '</p>';
  else html += '<p class="v48-intro">' + v64Esc(v64W('dishesLede')) + ' ' + v64Esc(v64W('dishesCount', { n: dishes.length })) + '</p>';
  v64Meals(h).forEach(function (meal) {
    var inMeal = dishes.filter(function (d) { return Array.isArray(d.meals) && d.meals.indexOf(meal) >= 0; });
    if (!inMeal.length) return;
    var courses = [];
    inMeal.forEach(function (d) { if (courses.indexOf(d.section) < 0) courses.push(d.section); });
    courses.sort(v64CourseOrder);
    html += '<section class="v64-meal"><h3 class="secgroup">' + v64Esc(meal) + '</h3>';
    courses.forEach(function (c) {
      html += '<h4 class="v28-eyebrow">' + v64Esc(c) + '</h4><ul class="v25rows v64-rows">'
        + inMeal.filter(function (d) { return d.section === c; }).map(function (d) { return v64DishRow(h, d); }).join('') + '</ul>';
    });
    html += '</section>';
  });
  var tastings = (h && Array.isArray(h.tastings) ? h.tastings : []).filter(function (t) { return t && !v64Past(t); });
  if (tastings.length) {
    html += '<section class="v64-tastings" id="v64-tastings"><h3 class="secgroup">' + v64W('tastings') + '</h3>';
    tastings.forEach(function (t) {
      html += '<h4 class="v28-eyebrow">' + v64Esc(t.name) + (t.price ? ' · ' + v64Esc(t.price) : '') + '</h4><ol class="v64-courses">';
      (Array.isArray(t.courses) ? t.courses : []).forEach(function (c) {
        var dishes = (Array.isArray(c.dishIds) ? c.dishIds : []).map(function (id) { return v64Dish(h, id); }).filter(Boolean);
        var pw = c.pourId ? v64Wine(h, c.pourId) : null;
        html += '<li><span class="v64-label">' + v64Esc(c.label) + '</span> '
          + dishes.map(function (d) { return v64Pairing(d) ? '<button type="button" class="v64-door" data-v48-route="housedish" data-v48-arg="' + v64Esc(d.id) + '">' + v64Esc(d.name) + '</button>' : '<span>' + v64Esc(d.name) + '</span>'; }).join(', ')
          + (c.pourText ? ' <span class="v64-soft">' + (pw ? v64DoorBtn('data-v64="wine" data-id="' + v64Esc(pw.id) + '"', c.pourText) : v64Esc(c.pourText)) + '</span>' : '')
          + '</li>';
      });
      html += '</ol>';
    });
    html += '</section>';
  }
  var ws = [];
  dishes.forEach(function (d) { v64Workshops(d).forEach(function (w) { ws.push({ d: d, w: w }); }); });
  if (ws.length) {
    html += '<section class="v64-workshops" id="v64-workshops"><h3 class="secgroup">' + v64W('workshopsHead') + '</h3><ul class="v25rows">'
      + ws.map(function (x) { return '<li><button type="button" class="v25row" data-v64="workshop" data-id="' + v64Esc(x.w.id) + '"><span class="v25row-name">' + v64Esc(x.d.name) + '</span><span class="v25row-line">' + v64Esc(x.w.title) + '</span></button></li>'; }).join('')
      + '</ul></section>';
  }
  var open = h ? v64OpenPoints(h) : [];
  if (open.length) {
    html += '<section class="v64-open" id="v64-open"><h3 class="secgroup">' + v64W('openHead') + '</h3><p>' + v64Esc(v64W('openLine', { names: open.map(function (d) { return d.name; }).join(', ') })) + '</p></section>';
  }
  html += '<ul class="v25rows v64-foot"><li><button type="button" class="v25row" data-v48-route="housestudies"><span class="v25row-name">' + v64W('studiesDoor') + '</span><span class="v25row-line">' + v64W('studiesLine') + '</span></button></li></ul>';
  return html + '</div>';
}
function v64WineLine(h, id, cls) {
  var w = v64Wine(h, id);
  if (!w) return '';
  var price = v64Printed(w);
  return v64DoorBtn('data-v64="wine" data-id="' + v64Esc(w.id) + '"', w.name + (price ? ', ' + price : ''), cls || 'v64-door v64-winedoor');
}
function v64DishHtml(id) {
  var h = v64House();
  var d = h ? v64Dish(h, id) : null;
  if (!d || !v64Pairing(d)) return v64RootHtml();
  var p = v64Pairing(d);
  var lad = v64Ladder(h, d);
  var html = '<div class="v25page v64-page v64-dish" data-dish="' + v64Esc(d.id) + '">' + v64Head(d.name, [d.section, (d.meals || []).join(', '), d.price].filter(Boolean).join(' · '));
  if (v64Str(d.description)) html += '<p class="v48-intro">' + v64Esc(d.description) + '</p>';
  var first = lad.filter(function (x) { return x.tier === 'first'; })[0];
  html += '<section class="v64-glass" id="v64-glass"><h3 class="secgroup">' + v64W('dishGlass') + '</h3>';
  if (first) {
    html += '<p class="v64-label">' + (v64PairDiffers(h, d) ? v64W('packPair') : v64W('first')) + '</p><p>' + v64WineLine(h, first.id) + '</p>';
    if (first.say) html += '<p class="v64-label">' + v64W('packLine') + '</p><p class="v64-line">' + v64Esc(first.say) + '</p>';
  }
  var mp = v64MenuPair(h, d);
  if (mp && v64PairDiffers(h, d)) {
    html += '<div class="v64-menupair" id="v64-menupair"><p class="v64-label">' + v64W('menuPair') + '</p><p>'
      + (mp.wine ? v64WineLine(h, mp.wine.id) : v64Esc(mp.text)) + '</p><p class="v64-soft">' + v64Esc(mp.text) + '</p><p class="v64-note">' + v64W('pairOpen') + '</p></div>';
  }
  var second = lad.filter(function (x) { return x.tier === 'second'; })[0];
  if (second) html += '<p class="v64-label">' + v64W('dishSecond') + '</p><p>' + v64WineLine(h, second.id) + '</p>';
  html += '</section>';
  var bottles = lad.filter(function (x) { return V64_TIERS.indexOf(x.tier) >= 0; });
  if (bottles.length) {
    html += '<section class="v64-bottles" id="v64-bottles"><h3 class="secgroup">' + v64W('dishBottles') + '</h3><ol class="v64-ladder">'
      + bottles.map(function (x) { return '<li data-tier="' + x.tier + '"><span class="v64-label">' + v64Esc(v64TierWord(x.tier)) + '</span> ' + v64WineLine(h, x.id) + '</li>'; }).join('') + '</ol></section>';
  }
  var zero = v64Str(p.zeroProofId) ? v64Drink(h, p.zeroProofId) : null;
  if (zero) html += '<section class="v64-zero"><h3 class="secgroup">' + v64W('dishZero') + '</h3><p>' + v64Esc(zero.name) + (zero.price ? ', ' + v64Esc(zero.price) : '') + '</p></section>';
  var ws = v64Workshops(d);
  if (ws.length) html += '<section class="v64-dishws"><h3 class="secgroup">' + v64W('dishWorkshop') + '</h3><div class="v28-btnrow">'
    + ws.map(function (w) { return '<button type="button" class="btn small ghost" data-v64="workshop" data-id="' + v64Esc(w.id) + '">' + v64Esc(v64W('dishWorkshopDoor', { title: w.title })) + '</button>'; }).join('') + '</div></section>';
  html += '<div class="v28-btnrow"><button type="button" class="btn ghost" data-v48-route="housedishes">' + v64W('dishAll') + '</button></div>';
  return html + '</div>';
}
v64View('housedishes', {
  draw: function () { return v64RootHtml(); },
  accept: function () { return ''; },
  parent: function () { return { view: 'brennans' }; }
});
v64View('housedish', {
  draw: function (arg) { return v64DishHtml(arg); },
  accept: function (arg) { var h = v64House(); var d = h ? v64Dish(h, arg) : null; return d && v64Pairing(d) ? d.id : ''; },
  parent: function () { return { view: 'housedishes' }; }
});
/* Dishes takes the chip of Wine studies, whose door stands at the foot of the room. */
(function () {
  try {
    if (typeof V48_ROOMS === 'undefined' || !Array.isArray(V48_ROOMS)) return;
    if (V48_ROOMS.some(function (r) { return r && r[0] === 'housedishes'; })) return;
    for (var i = 0; i < V48_ROOMS.length; i++) if (V48_ROOMS[i] && V48_ROOMS[i][0] === 'housestudies') { V48_ROOMS[i] = ['housedishes', v64W('dishesTab')]; return; }
    V48_ROOMS.splice(1, 0, ['housedishes', v64W('dishesTab')]);
  } catch (e) { }
})();
/* Wine studies, its chip now Dishes', lights Dishes in the rooms' row: its door stands at the foot of that room. */
if (typeof v48NavHtml === 'function') {
  var _v64NavHtml = v48NavHtml;
  v48NavHtml = function (active) {
    try { if (active === 'housestudies' && !V48_ROOMS.some(function (r) { return r && r[0] === 'housestudies'; })) active = 'housedishes'; } catch (e) { }
    return _v64NavHtml.call(this, active);
  };
}
(function () {
  try { if (typeof V63_TAB_ROOTS !== 'undefined' && Array.isArray(V63_TAB_ROOTS) && V63_TAB_ROOTS.indexOf('housedishes') < 0) V63_TAB_ROOTS.push('housedishes'); } catch (e) { }
})();

/* The Wine list's search: a served dish named shows its glass and bottles first, in the ladder's order. */
function v64DishFor(q) {
  var t = v64Fold(q);
  if (t.length < 3) return null;
  var h = v64House();
  var hit = null;
  (h ? v64PairedDishes(h) : []).forEach(function (d) { if (!hit && (' ' + v64Fold(d.name) + ' ').indexOf(' ' + t) >= 0) hit = d; });
  return hit;
}
function v64LadderHtml(q) {
  var d = v64DishFor(q);
  if (!d) return '';
  var h = v64House();
  var lad = v64Ladder(h, d);
  if (!lad.length) return '';
  return '<section class="v64-searchladder" id="v64-searchladder"><h3 class="secgroup">' + v64Esc(v64W('ladderHead', { dish: d.name })) + '</h3>'
    + '<p class="v64-soft">' + v64W('ladderLine') + '</p><ol class="v64-ladder">'
    + lad.map(function (x) { return '<li data-tier="' + x.tier + '"><span class="v64-label">' + v64Esc(v64TierWord(x.tier)) + '</span> ' + v64WineLine(h, x.id) + '</li>'; }).join('')
    + '</ol><div class="v28-btnrow">' + '<button type="button" class="btn small ghost" data-v48-route="housedish" data-v48-arg="' + v64Esc(d.id) + '">' + v64Esc(d.name) + '</button></div></section>';
}
if (typeof v28RowsHtml === 'function') {
  var _v64RowsHtml = v28RowsHtml;
  v28RowsHtml = function (all, st, prog, h) {
    var html = _v64RowsHtml.apply(this, arguments);
    try {
      if (typeof S === 'undefined' || !S || S.view !== 'brennans' || typeof html !== 'string') return html;
      if (st && st.v64ceil) html = html.replace(/<details class="(v48-wine-group|v48-wine-section)"([^>]*?)(?: open)?>/g, '<details class="$1"$2 open>');
      if (st && v64Str(st.q)) html = v64LadderHtml(st.q) + html;
    } catch (e) { }
    return html;
  };
}

/* =========== 3. the list =========== */

/* The Wine list: a ceiling and a sort by the parsed price. */
var V64_CEILS = [60, 80, 100, 150, 200, 300, 500];
if (typeof v28Shown === 'function') {
  var _v64Shown = v28Shown;
  v28Shown = function (all, st) {
    var rows = _v64Shown.apply(this, arguments);
    try {
      if (!st || !Array.isArray(rows)) return rows;
      var priceOf = function (r) { return v64Price(r && (r.item || r.row)); };
      if (st.v64ceil) rows = rows.filter(function (r) { var p = priceOf(r); return p > 0 && p <= st.v64ceil; });
      if (st.v64sort) {
        rows = rows.slice();
        var at = {}; rows.forEach(function (r, i) { at[r.id] = i; });
        rows.sort(function (a, b) {
          var pa = priceOf(a), pb = priceOf(b);
          if (!pa && pb) return 1; if (pa && !pb) return -1;
          return (st.v64sort === 'down' ? pb-pa : pa-pb) || at[a.id]-at[b.id];
        });
      }
    } catch (e) { }
    return rows;
  };
}
/* By the glass stands open on the Wine list, until it is closed. */
if (typeof v48ListState === 'function') {
  var _v64ListState = v48ListState;
  v48ListState = function () {
    var held = _v64ListState.apply(this, arguments);
    try { if (held && held.expanded && !v64Own(held.expanded, 'kind:glass')) held.expanded['kind:glass'] = true; } catch (e) { }
    return held;
  };
}
function v64ChipsHtml(group, items, on, label, cls) {
  return '<div class="' + (cls || 'v28-chips') + ' v64-wrap" role="group" aria-label="' + v64Esc(label) + '">' + items.map(function (x) {
    return '<button type="button" class="v28-chip" data-v64="' + group + '" data-v="' + v64Esc(x[0]) + '" aria-pressed="' + (String(on || '') === String(x[0]) ? 'true' : 'false') + '">' + v64Esc(x[1]) + '</button>';
  }).join('') + '</div>';
}
function v64SortItems() { return [['', v64W('sortList')], ['up', v64W('sortUp')], ['down', v64W('sortDown')]]; }
function v64CeilItems() { return [['', v64W('ceilAny')]].concat(V64_CEILS.map(function (n) { return [String(n), v64W('ceil', { n: n })]; })); }
function v64Brennans(root) {
  var bar = root.querySelector('#v41-list .v28-bar');
  if (!bar || bar.querySelector('.v64-listtools')) return;
  var st = v28State();
  var box = document.createElement('div');
  box.className = 'v64-listtools';
  box.innerHTML = v64ChipsHtml('wceil', v64CeilItems(), st.v64ceil ? String(st.v64ceil) : '', v64W('ceilLabel'), 'v64-chips')
    + v64ChipsHtml('wsort', v64SortItems(), st.v64sort || '', v64W('sortLabel'), 'v64-chips');
  bar.appendChild(box);
}

/* The whole list: 100 rows a page, finer bands, ceilings, a sort, the sub sections, two bands for a search. */
(function () { try { if (typeof V29_PAGE !== 'undefined') V29_PAGE = 100; } catch (e) { } })();
if (typeof v29W === 'function') {
  var _v64W29 = v29W;
  v29W = function (key) {
    if (key === 'more') return v64W('more');
    return _v64W29.apply(this, arguments);
  };
}
var V64_BANDS = [['f0', 0, 50, 'band0'], ['f50', 50, 100, 'band1'], ['f100', 100, 150, 'band2'], ['f150', 150, 250, 'band3'], ['f250', 250, 500, 'band4'], ['f500', 500, 1000, 'band5'], ['f1000', 1000, Infinity, 'band6']];
function v64Band(v) { var out = null; V64_BANDS.forEach(function (b) { if (b[0] === v) out = b; }); return out; }
function v64SubOf(r) { return r && r.section && r.place !== r.section ? r.place : ''; }
if (typeof v29Filtered === 'function') {
  var _v64Filtered = v29Filtered;
  v29Filtered = function (st) {
    var fine = st ? v64Band(st.band) : null;
    var rows;
    if (fine) { var had = st.band; st.band = ''; try { rows = _v64Filtered.apply(this, arguments); } finally { st.band = had; } }
    else rows = _v64Filtered.apply(this, arguments);
    try {
      if (!st || !Array.isArray(rows) || st.past) return rows;
      var price = function (r) { var n = Number(r.price); return isFinite(n) ? n : 0; };
      if (fine) rows = rows.filter(function (r) { return !r.glass && price(r) >= fine[1] && price(r) < fine[2]; });
      if (st.v64ceil) rows = rows.filter(function (r) { return !r.glass && price(r) > 0 && price(r) <= st.v64ceil; });
      if (st.v64sub) rows = rows.filter(function (r) { return r.place === st.v64sub; });
      if (st.v64sort) {
        var at = new Map(); rows.forEach(function (r, i) { at.set(r, i); });
        rows = rows.slice().sort(function (a, b) { return (st.v64sort === 'down' ? price(b)-price(a) : price(a)-price(b)) || at.get(a)-at.get(b); });
      }
    } catch (e) { }
    return rows;
  };
}
function v64HouseIds() { var h = v64House(), out = {}; v64Wines(h).forEach(function (w) { out[w.id] = 1; }); return out; }
function v64CardsOn(rows) {
  var ids = v64HouseIds(), seen = {};
  rows.forEach(function (r) { if (r.card && ids[r.card]) seen[r.card] = 1; });
  return Object.keys(seen).length;
}
if (typeof v29BarHtml === 'function') {
  var _v64BarHtml = v29BarHtml;
  v29BarHtml = function (st) {
    var html = _v64BarHtml.apply(this, arguments);
    try {
      if (!st || st.past || typeof html !== 'string') return html;
      /* the price row: the finer bands in place of the three */
      var bands = '<div class="v28-chips" role="group" aria-label="' + v64Esc(v29W('bands')) + '">'
        + v29ChipHtml('band', '', v64W('bandAny'), !st.band)
        + V64_BANDS.map(function (b) { return v29ChipHtml('band', b[0], v64W(b[3]), st.band === b[0]); }).join('') + '</div>';
      html = html.replace(/<div class="v28-chips" role="group" aria-label="[^"]*"><button type="button" class="v28-chip" data-v29="band"[\s\S]*?<\/div>/, bands);
      html = html.replace(/<\/div>$/, v64ChipsHtml('ceil', v64CeilItems(), st.v64ceil ? String(st.v64ceil) : '', v64W('ceilLabel'))
        + v64ChipsHtml('sort', v64SortItems(), st.v64sort || '', v64W('sortLabel')) + v64SecLineHtml(st) + '</div>');
    } catch (e) { }
    return html;
  };
}
/* The section's line and the list's own sub section heads as a jump list. */
function v64SecLineHtml(st) {
  var L = v64List();
  if (!L) return '';
  var sec = st.sec || '';
  var rows = L.rows.filter(function (r) { return !sec || r.section === sec; });
  var title = sec ? v29PlaceTitle(sec) : '';
  var n = v64CardsOn(rows), m = rows.length;
  var big = function (x) { try { return Number(x).toLocaleString('en-GB'); } catch (e) { return String(x); } };
  var line = sec ? (n === 1 ? v64W('oneCardOn', { sec: title, m: big(m) }) : v64W('cardsOnSec', { sec: title, n: n, m: big(m) })) : v64W('cardsOn', { n: n, m: big(m) });
  var html = '<p class="v64-secline" id="v64-secline">' + v64Esc(line) + '</p>';
  if (sec) {
    var subs = [], count = {};
    rows.forEach(function (r) { var s = v64SubOf(r); if (!s) return; if (!count[s]) { count[s] = 0; subs.push(s); } count[s]++; });
    if (subs.length > 1) {
      html += '<details class="v64-jumpfold"' + (st.v64sub ? ' open' : '') + '><summary>' + v64Esc(v64W('jumpFold', { sec: title, n: subs.length })) + '</summary>'
        + '<div class="v28-chips v64-wrap v64-jumplist" role="group" aria-label="' + v64Esc(v64W('jumpList', { sec: title })) + '" id="v64-jumplist">'
        + '<button type="button" class="v28-chip" data-v64="sub" data-v="" aria-pressed="' + (!st.v64sub ? 'true' : 'false') + '">' + v64Esc(v64W('everyPart', { n: big(m) })) + '</button>'
        + subs.map(function (s) { return '<button type="button" class="v28-chip" data-v64="sub" data-v="' + v64Esc(s) + '" aria-pressed="' + (st.v64sub === s ? 'true' : 'false') + '">' + v64Esc(v29PlaceTitle(s) + ' ' + count[s]) + '</button>'; }).join('')
        + '</div></details>';
    }
  }
  return html;
}
if (typeof v29ResultsHtml === 'function') {
  var _v64Results = v29ResultsHtml;
  v29ResultsHtml = function (st) {
    try {
      if (!st || st.past || typeof v29Filtered !== 'function' || typeof v29RowHtml !== 'function') return _v64Results.apply(this, arguments);
      var rows = v29Filtered(st);
      if (!rows.length) return _v64Results.apply(this, arguments);
      var html = '';
      if (v64Str(st.q)) {
        var cards = rows.filter(function (r) { return !!r.card; }), rest = rows.filter(function (r) { return !r.card; });
        rows = cards.concat(rest);
        var shown = rows.slice(0, st.shown);
        html += '<p class="v64-bands" id="v64-bands">' + v64Esc(v64W('bandsLine', { n: cards.length, m: rest.length })) + '</p>';
        var sc = shown.filter(function (r) { return !!r.card; }), sr = shown.filter(function (r) { return !r.card; });
        if (sc.length) html += '<h4 class="v28-eyebrow v64-bandh" id="v64-band-cards">' + v64W('bandCards') + '</h4>' + sc.map(function (r) { return v29RowHtml(r, st.open === r.n); }).join('');
        if (sr.length) html += '<h4 class="v28-eyebrow v64-bandh" id="v64-band-whole">' + v64W('bandWhole') + '</h4>' + sr.map(function (r) { return v29RowHtml(r, st.open === r.n); }).join('');
      } else {
        var shownA = rows.slice(0, st.shown), cur = null;
        shownA.forEach(function (r) {
          if (st.sec && !st.v64sort) {
            var s = v64SubOf(r);
            if (s && s !== cur) { cur = s; html += '<h4 class="v28-eyebrow v64-subh">' + v64Esc(v29PlaceTitle(s)) + '</h4>'; }
          }
          html += v29RowHtml(r, st.open === r.n);
        });
      }
      if (rows.length > st.shown) html += '<div class="v28-btnrow v29-morerow"><button type="button" class="btn ghost" data-v29="more">' + v29W('more') + '</button></div>';
      return html;
    } catch (e) { return _v64Results.apply(this, arguments); }
  };
}
/* An open row: the same wine on our list, every other vintage and size of it. */
if (typeof v29DetailHtml === 'function') {
  var _v64Detail = v29DetailHtml;
  v29DetailHtml = function (r) {
    var html = _v64Detail.apply(this, arguments);
    try {
      var same = v64SameRows(r);
      if (!same.length || typeof html !== 'string') return html;
      html += '<h4 class="v28-eyebrow">' + v64W('sameWine') + '</h4><ul class="v64-list v64-same">' + same.map(function (x) {
        var price = x.glass ? v29Price(x.price) + ' ' + v29W('glass') : v29Price(x.price);
        return '<li><button type="button" class="v64-door" data-v64="row" data-n="' + v64Esc(x.n) + '">' + v64Esc(v64W('sameRow', { vintage: x.vintage || v64W('nv'), size: x.size || v64W('bottle'), price: price })) + '</button></li>';
      }).join('') + '</ul>';
    } catch (e) { }
    return html;
  };
}

/* =========== 4. grape pages =========== */

function v64GrapeSlug(g) { try { return (typeof v53GrapeKey === 'function') ? v53GrapeKey(g) : v64Fold(g).replace(/ /g, '-'); } catch (e) { return ''; } }
function v64GrapeWines(h, slug) {
  return v64Wines(h).filter(function (w) {
    var gs = [];
    try { gs = (typeof v28Grapes === 'function') ? v28Grapes(w) : (w.grapes || []); } catch (e) { gs = []; }
    return gs.some(function (g) { return v64GrapeSlug(g) === slug; });
  });
}
function v64Kind(w) {
  var t = [w.style, w.section, w.name].join(' ');
  if (/\b(sweet|dessert|fortified|port|sauternes|auslese|vin doux|tokaji|banyuls|madeira|sherry)\b/i.test(t)) return 'sweet';
  if (/\b(sparkling|champagne|cr[eé]mant|brut|cava|prosecco|franciacorta|bubbles)\b/i.test(t)) return 'sparkling';
  return 'still';
}
function v64Format(w) {
  if (v64IsGlass(w)) return v64W('byGlass');
  var m = /\((\d+(?:\.\d+)?\s*(?:ml|l|L))\)/.exec(String(w.name || ''));
  if (m) return m[1];
  var z = /^(\d+(?:\.\d+)?)\s*(ml|l)$/i.exec(v64Str(w.size));
  return z ? z[1] + ' ' + z[2].toLowerCase() : (v64Str(w.size) || v64W('bottle'));
}
function v64GrapeRow(w) {
  var who = (typeof v57Field === 'function') ? v57Field(w, 'producer') : v64Str(w.producer);
  var what = (typeof v57Field === 'function') ? v57Field(w, 'wine') : v64Str(w.wine);
  return '<li><button type="button" class="v64-door v64-grow" data-v64="wine" data-id="' + v64Esc(w.id) + '"><span class="v64-gname">' + v64Esc([who, what].filter(Boolean).join(' ') || w.name) + '</span>'
    + '<span class="v64-soft">' + v64Esc([v64Str(w.vintage) || v64W('nv'), v64Format(w)].join(' · ')) + '</span></button></li>';
}
function v64GrapeHtml(slug) {
  var h = v64House();
  var wines = h ? v64GrapeWines(h, slug) : [];
  if (!wines.length) return '';
  var glass = wines.filter(v64IsGlass);
  var html = '<section class="v64-grape" id="v64-grape">';
  if (glass.length) html += '<h3 class="secgroup" id="v64-glasstonight">' + v64W('glassTonight') + '</h3><ul class="v64-list">' + glass.map(function (w) {
    return '<li>' + v64DoorBtn('data-v64="wine" data-id="' + v64Esc(w.id) + '"', w.name + ', ' + v64Printed(w)) + '</li>';
  }).join('') + '</ul>';
  var order = [];
  ['still', 'sparkling', 'sweet'].forEach(function (k) {
    var of = wines.filter(function (w) { return v64Kind(w) === k; });
    of.filter(v64IsGlass).concat(of.filter(function (w) { return !v64IsGlass(w); })).forEach(function (w) { order.push({ k: k, w: w }); });
  });
  html += '<h3 class="secgroup" id="v64-inorder">' + v64W('inOrder') + '</h3><div class="v64-order" id="v64-order">';
  var cur = null, i = 0;
  order.forEach(function (x) {
    if (x.k !== cur) { if (cur) html += '</ul>'; cur = x.k; html += '<h4 class="v28-eyebrow" data-kind="' + x.k + '">' + v64W(x.k) + '</h4><ul class="v64-list">'; }
    html += i >= 8 ? v64GrapeRow(x.w).replace('<li>', '<li class="v64-more" hidden>') : v64GrapeRow(x.w);
    i++;
  });
  if (cur) html += '</ul>';
  html += '</div>';
  if (order.length > 8) html += '<button type="button" class="v64-chip" data-v64="allgrape">' + v64W('allOf', { n: order.length }) + '</button>';
  return html + '</section>';
}
function v64Grape(root) {
  if (root.querySelector('#v64-grape')) return;
  var slug = '';
  try { slug = (typeof v32Arg === 'function') ? v32Arg('grape') : ''; } catch (e) { slug = ''; }
  if (!slug) return;
  var html = v64GrapeHtml(slug);
  if (!html) return;
  var at = root.querySelector('.v57-page section.v57-table') || root.querySelector('.v53-grape .viewhead');
  if (!at) return;
  var box = document.createElement('div');
  box.innerHTML = html;
  at.parentNode.insertBefore(box.firstChild, at.nextSibling);
}

/* =========== the taps =========== */

function v64Open(id) {
  if (!id) return;
  if (typeof v32OpenWine === 'function') { v32OpenWine(id); return; }
  if (typeof v28Open === 'function') { S.view = 'cellar'; v28Open(id, false); }
}
function v64Press(box, group, value) {
  try { Array.prototype.forEach.call(box.querySelectorAll('[data-v64="' + group + '"]'), function (b) { b.setAttribute('aria-pressed', (b.getAttribute('data-v') || '') === value ? 'true' : 'false'); }); } catch (e) { }
}
function v64Repaint29(doc) {
  if (typeof v29Repaint === 'function') v29Repaint(doc);
  var bar = doc.querySelector('#v29 .v29-bar');
  if (!bar || typeof v29BarHtml !== 'function') return;
  var tmp = document.createElement('div');
  tmp.innerHTML = v29BarHtml(v29State());
  var fresh = tmp.firstChild;
  var oldFind = bar.querySelector('.v28-find'), newFind = fresh ? fresh.querySelector('.v28-find') : null;
  if (!fresh || !oldFind || !newFind) return;
  fresh.replaceChild(oldFind, newFind);
  bar.parentNode.replaceChild(fresh, bar);
}
function v64Click(ev) {
  var node = ev && ev.target && ev.target.closest ? ev.target.closest('[data-v64]') : null;
  if (!node) return;
  var doc = v64Doc();
  var act = node.getAttribute('data-v64');
  var get = function (k) { return node.getAttribute(k) || ''; };
  if (act === 'longer') {
    var box = doc.getElementById('v64-longer');
    if (box) { box.hidden = !box.hidden; node.setAttribute('aria-expanded', box.hidden ? 'false' : 'true'); }
    return;
  }
  if (act === 'jump') {
    var sec = doc.getElementById(get('data-to'));
    if (!sec) return;
    var fold = sec.querySelector(':scope > details.v64-fold');
    if (fold) fold.open = true;
    try { sec.scrollIntoView({ block: 'start' }); } catch (e) { }
    return;
  }
  if (act === 'dish') { ev.preventDefault(); v32Go({ view: 'housedish', arg: get('data-id') }, 'push'); return; }
  if (act === 'wine') { ev.preventDefault(); v64Open(get('data-id')); return; }
  if (act === 'go') { ev.preventDefault(); v32Go({ view: get('data-view'), arg: get('data-arg') }, 'push'); return; }
  if (act === 'workshop') { ev.preventDefault(); if (typeof v40Go === 'function') v40Go('workshop/' + get('data-id')); return; }
  if (act === 'listwine') {
    ev.preventDefault();
    var rows = v64CardRows(get('data-id')) || [];
    if (!rows.length || typeof v29Open !== 'function') return;
    v29Open('cellar');
    var st = v29State(); st.q = rows[0].name; st.shown = V29_PAGE;
    if (typeof render === 'function') render();
    return;
  }
  if (act === 'allgrape') {
    Array.prototype.forEach.call(doc.querySelectorAll('#v64-order .v64-more'), function (li) { li.hidden = false; });
    node.parentNode.removeChild(node);
    return;
  }
  if (act === 'wceil' || act === 'wsort') {
    var w = v28State();
    if (act === 'wceil') w.v64ceil = Number(get('data-v')) || 0; else w.v64sort = get('data-v');
    v64Press(doc, act, get('data-v'));
    var page = doc.querySelector('.v48-flow') || doc;
    if (typeof v48RefreshList === 'function') v48RefreshList(page); else if (typeof render === 'function') render();
    return;
  }
  if (act === 'ceil' || act === 'sort' || act === 'sub' || act === 'row') {
    var s = v29State();
    if (act === 'ceil') { s.v64ceil = Number(get('data-v')) || 0; s.shown = V29_PAGE; s.open = null; }
    if (act === 'sort') { s.v64sort = get('data-v'); s.shown = V29_PAGE; s.open = null; }
    if (act === 'sub') { s.v64sub = get('data-v'); s.shown = V29_PAGE; s.open = null; }
    if (act === 'row') {
      var L = v64List(), n = Number(get('data-n')), r = null;
      (L ? L.rows : []).forEach(function (x) { if (x.n === n) r = x; });
      if (!r) return;
      s.q = r.name; s.sec = ''; s.band = ''; s.v64ceil = 0; s.v64sub = ''; s.open = r.n; s.shown = V29_PAGE;
      var q = doc.getElementById('v29-q'); if (q) q.value = s.q;
    }
    v64Repaint29(doc);
    if (act === 'row') { var at = doc.querySelector('[data-v29="row"][data-n="' + get('data-n') + '"]'); if (at) { try { at.scrollIntoView({ block: 'center' }); } catch (e) { } } }
    return;
  }
}
(function () {
  var doc = v64Doc();
  if (!doc || typeof doc.addEventListener !== 'function') return;
  try { doc.addEventListener('click', v64Click); } catch (e) { }
})();
/* A section chip of the whole list starts its sub sections afresh. */
if (typeof v29Act === 'function') {
  var _v64Act29 = v29Act;
  v29Act = function (act, node, box) {
    try { if (act === 'sec' || act === 'past') { var st = v29State(); st.v64sub = ''; } } catch (e) { }
    var out = _v64Act29.apply(this, arguments);
    try { if ((act === 'sec' || act === 'band' || act === 'past') && v64Doc() && typeof S !== 'undefined' && S && S.view === 'fulllist') v64Repaint29(v64Doc()); } catch (e) { }
    return out;
  };
}

/* =========== the router =========== */

if (typeof v32Arg === 'function') {
  var _v64Arg = v32Arg;
  v32Arg = function (v) {
    if (v64Own(V64_VIEWS, v)) return String(V64_ARGS[v] || '');
    return _v64Arg.apply(this, arguments);
  };
}
if (typeof v32Apply === 'function') {
  var _v64Apply = v32Apply;
  v32Apply = function (r) {
    if (r && v64Own(V64_VIEWS, r.view)) {
      var view = r.view, def = V64_VIEWS[view];
      var arg = String(r.arg || '');
      if (typeof def.accept === 'function') { try { arg = String(def.accept(arg) || ''); } catch (e) { arg = ''; } }
      if (view === 'housedish' && !arg) view = 'housedishes';
      V64_ARGS[view] = arg;
      S._v25area = 'brennans';
      S._v28edit = false;
      S.view = view;
      return arg ? { view: view, arg: arg } : { view: view };
    }
    return _v64Apply.apply(this, arguments);
  };
}
if (typeof v32ParentRoute === 'function') {
  var _v64ParentRoute = v32ParentRoute;
  v32ParentRoute = function () {
    try {
      if (typeof S !== 'undefined' && S && v64Own(V64_VIEWS, S.view)) {
        var def = V64_VIEWS[S.view];
        return typeof def.parent === 'function' ? def.parent(V64_ARGS[S.view] || '') : { view: 'brennans' };
      }
    } catch (e) { }
    return _v64ParentRoute.apply(this, arguments);
  };
}

/* =========== after every draw =========== */

function v64AfterDraw() {
  var doc = v64Doc();
  if (!doc || typeof S === 'undefined' || !S) return;
  var root = doc.getElementById('app') || doc.body;
  if (!root) return;
  var view = S.view;
  try { if (view === 'cellar') v64Card(root); } catch (e) { }
  try { if (view === 'brennans') v64Brennans(root); } catch (e) { }
  try { if (view === 'grape') v64Grape(root); } catch (e) { }
  try {
    var nav = root.querySelector('nav.v48-nav');
    var b = nav ? nav.querySelector('[data-v48-route="housedishes"]') : null;
    if (b) { b.textContent = v64W('dishesTab'); if (!b.getAttribute('aria-label')) b.setAttribute('aria-label', v64W('dishesTab')); }
  } catch (e) { }
}
if (typeof render === 'function') {
  var _v64Render = render;
  render = function () {
    var out = _v64Render.apply(this, arguments);
    try { v64AfterDraw(); } catch (e) { }
    return out;
  };
}

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v64-style'); if (had && had.id === 'v64-style') return; }
  var css = document.createElement('style');
  css.id = 'v64-style';
  css.textContent = [
    '.wrap .v64-say{margin:2px 0 6px;color:var(--parch2)}',
    '.wrap .v64-label{font-family:var(--house-display,\'Cinzel\',Georgia,serif);font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--gold-soft);margin:10px 0 2px}',
    '.wrap span.v64-label{margin:0}',
    '.wrap .v64-agerow{margin:2px 0 8px}',
    '.wrap .v64-age{display:inline-block;padding:2px 10px;border:1px solid var(--line);border-radius:999px;font-size:.85em;color:var(--parch2)}',
    '.wrap .v64-jumps{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 12px}',
    '.wrap .v64-chip{min-height:44px;padding:4px 12px;border:1px solid var(--line);border-radius:999px;background:transparent;color:inherit;font:inherit;font-size:.9em;cursor:pointer}',
    '.wrap .v64-strip{border-top:1px solid var(--line);border-bottom:1px solid var(--line);margin:6px 0 14px;padding:4px 0 12px}',
    '.wrap .v64-ten{font-size:1.25em;line-height:1.45;margin:2px 0 8px}',
    '.wrap .v64-line{margin:2px 0 8px}',
    '.wrap .v64-soft{color:var(--parch2);font-size:.9em}',
    '.wrap .v64-list{list-style:none;margin:2px 0 6px;padding:0}',
    '.wrap .v64-list li{padding:4px 0}',
    '.wrap .v64-door{min-height:44px;padding:6px 0;border:0;background:transparent;color:var(--gold-soft);font:inherit;text-align:left;text-decoration:underline;text-underline-offset:3px;cursor:pointer;overflow-wrap:anywhere}',
    '.wrap .v64-grow{display:flex;flex-direction:column;align-items:flex-start;text-decoration:none}',
    '.wrap .v64-q{font-style:italic;margin:2px 0}',
    '.wrap .v64-a{margin:2px 0 6px}',
    '.wrap details.v64-fold > summary,.wrap details.v64-alcohol > summary{cursor:pointer;min-height:44px;display:flex;align-items:center}',
    '.wrap details.v64-fold > summary > h3{margin:0}',
    '.wrap details.v64-alcohol > summary{font-family:var(--house-display,\'Cinzel\',Georgia,serif);font-size:13px;letter-spacing:.05em;color:var(--gold-soft)}',
    '.wrap .v64-wrap,.wrap #v29 .v28-chips{flex-wrap:wrap;overflow-x:visible}',
    '.wrap .v64-secline,.wrap .v64-bands{margin:8px 0;color:var(--parch2)}',
    '.wrap .v64-ladder{margin:4px 0 10px;padding-left:1.3em}',
    '.wrap .v64-ladder li{padding:4px 0}',
    '.wrap .v64-courses{margin:4px 0 10px;padding-left:1.3em}',
    '.wrap .v64-courses li{padding:4px 0}',
    '.wrap .v64-menupair{border-left:2px solid var(--line);padding-left:10px;margin:8px 0}',
    '.wrap .v64-note{font-style:italic;color:var(--parch2)}',
    '.wrap .v64-listtools{margin-top:8px}',
    '.wrap .v64-chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}',
    '.wrap details.v64-jumpfold > summary{cursor:pointer;min-height:44px;display:flex;align-items:center;color:var(--gold-soft)}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();

/* =========== the cold address =========== */

/* A reload on one of the layer's views: codex32 read the address before they were known, so it is read again here,
   once, and the first render replaces. This block stays last. */
(function () {
  try {
    if (typeof V32 === 'undefined' || !V32 || V32.moved || typeof v32Parse !== 'function' || typeof v32Apply !== 'function') return;
    var hash = typeof V32.initialHash === 'string' ? V32.initialHash : '';
    if (!hash && typeof location !== 'undefined' && location && typeof location.hash === 'string') hash = location.hash;
    var m = /^#\/v\/([a-z0-9]+)(\/|$)/.exec(hash);
    if (!m || !v64Own(V64_VIEWS, m[1])) return;
    var r = v32Parse(hash);
    if (!r) return;
    v32Apply(r, typeof v32CurState === 'function' ? v32CurState() : null);
    V32.pend = 'replace';
  } catch (e) { }
})();
