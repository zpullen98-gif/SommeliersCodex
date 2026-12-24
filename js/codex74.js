/* ================== CODEX LXXIV: AT THE CARD ==================

   The review's wave 6, its small layer. Loaded after codex73.js and before
   boot.js. It edits no earlier layer and no data body; every wrapper is
   typeof guarded and outermost, and the layer declares with var and function
   only. Every string it shows lives in V74_WORDS (read by v74W); its CSS
   lives in its own v74-style element.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. THE KEYS ON THE CARD. The pack's four keys of a served wine (sweet,
      body, oak, fizz, each from its fixed scale) drawn as chips under the
      wine's name, only the keys the pack holds; none where it holds none, and
      none on a past wine. A filter row on the List (Dry, Full, Oaky,
      Sparkling) and in Find reads them, never counting a past wine, and
      Find's search answers those words with the wines the card calls so.
   2. THE GUEST SAYS (#/v/guestsays), one index of the guests' asks the
      served wines' and dishes' cards already answer (their kept "What do
      guests ask?"), grouped by what the guest says, each a door to its card.
      A lineup check (stock, the vintage in tonight, the house's policy: the
      wine director's) is never shown as a guest's answer. Its doors: under
      Dishes, and in Find.
   3. YOURS TO ANSWER. On a served card, the asks that are his own call (is it
      ready, should it be decanted, how sweet, how oaky): the card's facts,
      and a place for his own sentence, saved with its date.
   4. TONIGHT'S BOTTLE NOTES. His dated note on a bottle for tonight, shown on
      the card and under Before service on that day; after the day it leaves
      both views and stays readable in the card's earlier notes. Never deleted.

   THE STORE. One named slot of the main record, ST.v74own (V74_SLOT), in
   codexStats: { v: 1, yours: { <wine id>: { ready|decant|sweet|oak: [entry] } },
   notes: { <wine id>: [entry] } }, an entry { t, d, ts }: his words exactly as
   typed, the day (YYYY-MM-DD) and the moment. A save adds an entry and
   rewrites none; the newest is shown, the rest kept under it. It is not one
   of ST_DEFAULTS, so a reset of progress leaves his words. The backup
   (exportPayload) carries it inside stats and reads version 6; an import
   joins it entry by entry (a repeat import adds nothing) and a file of
   version 5 or older, which has no slot, restores as before. House notes'
   export (v27Export) carries it beside the pack as codexOwn, the pipeline's
   road back to his words; the engine's reader passes over the key. The
   stored level is never moved. */

var V74_WORDS = {
  keysLabel: 'The card\'s four keys',
  k_sweet_dry: 'Dry',
  'k_sweet_off dry': 'Off dry',
  k_sweet_sweet: 'Sweet',
  k_body_light: 'Light bodied',
  k_body_medium: 'Medium bodied',
  k_body_full: 'Full bodied',
  k_oak_none: 'No oak',
  k_oak_some: 'Some oak',
  k_oak_marked: 'Marked oak',
  k_fizz_still: 'Still',
  k_fizz_sparkling: 'Sparkling',
  filterLabel: 'By the card\'s keys',
  f_dry: 'Dry',
  f_full: 'Full',
  f_oaky: 'Oaky',
  f_sparkling: 'Sparkling',
  filterN: '{word} {n}',
  findKeysLabel: 'The card says',
  findGroup: 'The card calls it {words}: {n} on the list',
  findMore: 'All {n} on the List',
  findGuest: 'The guest says',
  findGuestRow: 'The guest says: {group}',
  findGuestLine: '{n} asks the cards answer',
  guestH: 'The guest says',
  guestSub: 'The asks the cards answer',
  guestLead: 'What guests ask about the served wines and dishes, grouped by what they say, each with the card\'s own answer. A lineup check (stock, the vintage in tonight, the house\'s policy) is the wine director\'s and is left out.',
  guestDoor: 'The guest says',
  guestDoorLine: 'What guests ask, with the card\'s answer',
  guestCount: '{n} asks from {w} wines and {d} dishes',
  guestNone: 'No house on this device.',
  ofWine: 'Of a wine',
  ofDish: 'Of a dish',
  asked: 'Asked: {q}',
  openCard: 'Open the card',
  openDish: 'Open the dish',
  g_dry: 'Something dry',
  g_oak: 'Not too oaky',
  g_light: 'Nothing too heavy',
  g_like: 'Like {x}',
  g_ready: 'Is it ready?',
  g_air: 'Does it need air?',
  g_food: 'What goes with it?',
  g_taste: 'What does it taste like?',
  g_grape: 'What grape is it?',
  g_where: 'Where is it from?',
  g_maker: 'Who makes it?',
  g_words: 'What does it mean?',
  g_other: 'Something else',
  d_spice: 'Is it spicy?',
  d_diet: 'Can I have it without something?',
  d_sweet: 'Is it sweet?',
  d_rich: 'Is it rich?',
  d_made: 'How is it made?',
  d_drink: 'What do I drink with it?',
  d_words: 'What is it?',
  d_other: 'Something else',
  yoursH: 'Yours to answer',
  yoursLead: 'Your own call at the table. The card\'s facts first; your sentence is kept as you write it, with its date.',
  a_ready: 'Is it ready to drink?',
  a_decant: 'Should it be decanted?',
  a_sweet: 'How sweet is it?',
  a_oak: 'How oaky is it?',
  cardSays: 'The card says',
  cardSilent: 'The card says nothing on this.',
  vintageFact: 'The {y} vintage: {n} years from its vintage tonight.',
  vintageFactOne: 'The {y} vintage: a year from its vintage tonight.',
  vintageYoung: 'The {y} vintage, this year\'s.',
  keyFact: 'The card\'s key: {word}.',
  yoursSaid: 'Yours, {day}:',
  yoursNone: 'Not answered yet.',
  yoursLabel: 'Your sentence',
  save: 'Save',
  saved: 'Saved, {day}.',
  empty: 'Nothing to save: write a sentence first.',
  earlier: 'Earlier ({n})',
  noteH: 'Tonight\'s note',
  noteLead: 'A note on this bottle for tonight. It stands on the card and under Before service today, and after today it is kept under Earlier notes.',
  noteLabel: 'Your note for tonight',
  noteToday: 'Tonight, {day}:',
  noteNone: 'No note for tonight.',
  notesEarlier: 'Earlier notes ({n})',
  beforeH: 'Tonight\'s bottle notes',
  beforeNone: 'No bottle note for tonight. Write one on a card under Tonight\'s note.',
  beforeOpen: 'Open the card'
};
function v74W(key, vars) {
  var s = Object.prototype.hasOwnProperty.call(V74_WORDS, key) ? V74_WORDS[key] : key;
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v74Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v74Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v74Obj(o) { return o && typeof o === 'object' && !Array.isArray(o) ? o : null; }
function v74List(a) { return Array.isArray(a) ? a : []; }
function v74Str(s) { return typeof s === 'string' ? s.trim() : ''; }
function v74Doc() { try { return (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') ? document : null; } catch (e) { return null; } }
function v74Try(fn, dflt) { try { var v = fn(); return v == null ? dflt : v; } catch (e) { return dflt; } }
function v74Save() { try { if (typeof stSave === 'function') stSave(); } catch (e) { } }
function v74House() { return v74Try(function () { return (typeof v32HasHouse === 'function' && v32HasHouse() && typeof v28House === 'function') ? v28House() : null; }, null); }
function v74Past(x) { try { return (typeof v60IsPast === 'function') ? !!v60IsPast(x) : /^\s*Past /.test(String(x && x.section || '')); } catch (e) { return false; } }
function v74KV(x, k) { var f = x ? x[k] : null; return (f && typeof f === 'object' && v74Own(f, 'value') && f.by === 'person') ? f.value : null; }
function v74Text(x, k) { var f = x ? x[k] : null; if (typeof f === 'string') return f; var v = v74KV(x, k); return typeof v === 'string' ? v : ''; }
function v74Wines(h) { return v74List(h && h.wines).filter(function (w) { return w && w.id && w.name && !v74Past(w); }); }
function v74Dishes(h) { return v74List(h && h.dishes).filter(function (d) { return d && d.id && d.name && !v74Past(d); }); }
function v74Wine(id) { var h = v74House(), hit = null; v74List(h && h.wines).some(function (w) { if (w && w.id === id) { hit = w; return true; } return false; }); return hit; }
function v74Day() { return v74Try(function () { return (typeof v63Today === 'function') ? v63Today() : today(); }, ''); }
var V74_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function v74DayName(iso) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '')); return m ? (Number(m[3]) + ' ' + V74_MONTHS[Number(m[2])-1] + ' ' + m[1]) : String(iso || ''); }
function v74Fold(s) { var x = String(s || '').toLowerCase(); try { x = x.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { } return x.replace(/[\u2018\u2019]/g, '\'').replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
var V74 = { gix: null, gw: '' };

/* =========== 1. the keys =========== */

var V74_KEYS = ['sweet', 'body', 'oak', 'fizz'];
var V74_SCALE = { sweet: ['dry', 'off dry', 'sweet'], body: ['light', 'medium', 'full'], oak: ['none', 'some', 'marked'], fizz: ['still', 'sparkling'] };
/* The keys the pack holds for a served wine, each on its scale; nothing for a past wine or a key the pack leaves out. */
function v74Keys(w) {
  var out = {};
  if (!w || v74Past(w)) return out;
  var k = v74Obj(w.keys);
  if (k && v74Own(k, 'value') && v74Obj(k.value)) k = k.value;
  if (!k) return out;
  V74_KEYS.forEach(function (key) {
    var v = typeof k[key] === 'string' ? k[key].trim() : '';
    if (v && V74_SCALE[key].indexOf(v) >= 0) out[key] = v;
  });
  return out;
}
function v74KeyWord(key, v) { return v74W('k_' + key + '_' + v); }
function v74ChipsHtml(w) {
  var k = v74Keys(w), names = V74_KEYS.filter(function (key) { return v74Own(k, key); });
  if (!names.length) return '';
  return '<ul class="v74-keys" id="v74-keys" aria-label="' + v74Esc(v74W('keysLabel')) + '">' + names.map(function (key) {
    return '<li class="v74-key" data-key="' + key + '" data-v="' + v74Esc(k[key]) + '">' + v74Esc(v74KeyWord(key, k[key])) + '</li>';
  }).join('') + '</ul>';
}
/* The filters, each read from the keys alone. Oaky is a stated oak, some or marked. */
var V74_FILTERS = [
  { id: 'dry', test: function (k) { return k.sweet === 'dry'; } },
  { id: 'full', test: function (k) { return k.body === 'full'; } },
  { id: 'oaky', test: function (k) { return k.oak === 'some' || k.oak === 'marked'; } },
  { id: 'sparkling', test: function (k) { return k.fizz === 'sparkling'; } }
];
function v74Filter(id) { var hit = null; V74_FILTERS.some(function (f) { if (f.id === id) { hit = f; return true; } return false; }); return hit; }
function v74Passes(w, id) { var f = v74Filter(id); return !!(f && w && f.test(v74Keys(w))); }
/* The List: its rows under the chosen filter, a past wine never among them. */
if (typeof v28Shown === 'function') {
  var _v74Shown = v28Shown;
  v28Shown = function (all, st) {
    var rows = _v74Shown.apply(this, arguments);
    try {
      var f = st && st.v74f ? String(st.v74f) : '';
      if (f && v74Filter(f) && Array.isArray(rows)) rows = rows.filter(function (r) { return !!(r && r.item) && v74Passes(r.item, f); });
    } catch (e) { }
    return rows;
  };
}
/* The List's rows for the meal shown, before any chip: the counts are of these. */
function v74ListRows() {
  return v74Try(function () {
    var h = v28House(), rows = v28Rows();
    return v28MealRows(rows, v28Meal(v28MealNames(h, rows)));
  }, []);
}
function v74FilterRowHtml(cls, act, on, rows) {
  return '<div class="' + cls + '" id="' + (act === 'filter' ? 'v74-filters' : 'v74-findkeys') + '" role="group" aria-label="' + v74Esc(v74W(act === 'filter' ? 'filterLabel' : 'findKeysLabel')) + '">' + V74_FILTERS.map(function (f) {
    var n = rows.filter(function (r) { return !!(r && r.item) && v74Passes(r.item, f.id); }).length;
    return '<button type="button" class="v28-chip v74-chip" data-v74="' + act + '" data-f="' + f.id + '" data-n="' + n + '" aria-pressed="' + (on === f.id ? 'true' : 'false') + '">' + v74Esc(v74W('filterN', { word: v74W('f_' + f.id), n: n })) + '</button>';
  }).join('') + '</div>';
}
function v74ListFilters(root) {
  if (root.querySelector('#v74-filters')) return;
  var bar = root.querySelector('#v28 .v28-bar');
  if (!bar || !bar.parentNode || root.querySelector('#v28-card')) return;
  var st = v74Try(function () { return v28State(); }, {});
  var t = root.ownerDocument.createElement('div');
  t.innerHTML = v74FilterRowHtml('v74-filters', 'filter', st.v74f || '', v74ListRows());
  bar.parentNode.insertBefore(t.firstChild, bar.nextSibling);
}
/* Find: the words a guest uses for the keys, read off a query, and the served wines the card calls so. */
var V74_WORDMAP = [
  [['off', 'dry'], 'sweet', ['off dry']], [['offdry'], 'sweet', ['off dry']], [['dry'], 'sweet', ['dry']], [['sweet'], 'sweet', ['sweet']],
  [['light'], 'body', ['light']], [['medium'], 'body', ['medium']], [['full'], 'body', ['full']],
  [['oaky'], 'oak', ['some', 'marked']], [['oaked'], 'oak', ['some', 'marked']], [['unoaked'], 'oak', ['none']],
  [['sparkling'], 'fizz', ['sparkling']], [['bubbles'], 'fizz', ['sparkling']], [['fizz'], 'fizz', ['sparkling']], [['still'], 'fizz', ['still']]
];
function v74QueryKeys(q) {
  var t = v74Fold(q).split(' ').filter(Boolean), want = [], rest = [], words = [];
  for (var i = 0; i < t.length; i++) {
    var hit = null;
    V74_WORDMAP.some(function (m) { var ok = m[0].every(function (w, j) { return t[i + j] === w; }); if (ok) hit = m; return ok; });
    if (hit) { want.push({ key: hit[1], vals: hit[2] }); words.push(hit[0].join(' ')); i += hit[0].length-1; } else rest.push(t[i]);
  }
  return { want: want, rest: rest, words: words };
}
function v74KeyHits(q) {
  var r = v74QueryKeys(q);
  if (!r.want.length) return null;
  var h = v74House();
  if (!h) return null;
  var hits = v74Wines(h).filter(function (w) {
    var k = v74Keys(w);
    if (!r.want.every(function (x) { return v74Own(k, x.key) && x.vals.indexOf(k[x.key]) >= 0; })) return false;
    if (!r.rest.length) return true;
    var hay = ' ' + v74Fold([w.name, w.producer, w.wine, w.region, v74List(w.grapes).join(' '), v74Text(w, 'style')].join(' ')) + ' ';
    return r.rest.every(function (t) { return hay.indexOf(' ' + t) >= 0; });
  });
  return { words: r.words, hits: hits, filter: (r.want.length === 1 && !r.rest.length) ? v74FilterFor(r.want[0]) : '' };
}
function v74FilterFor(w) {
  if (w.key === 'sweet' && w.vals.join() === 'dry') return 'dry';
  if (w.key === 'body' && w.vals.join() === 'full') return 'full';
  if (w.key === 'oak' && w.vals.join() === 'some,marked') return 'oaky';
  if (w.key === 'fizz' && w.vals.join() === 'sparkling') return 'sparkling';
  return '';
}
function v74FindKeysHtml(q) {
  var r = v74KeyHits(q);
  if (!r) return '';
  var html = '<section class="v74-findhits" id="v74-findhits" data-n="' + r.hits.length + '"><h3 class="secgroup">' + v74Esc(v74W('findGroup', { words: r.words.join(' and '), n: r.hits.length })) + '</h3>';
  if (r.hits.length) html += '<ul class="v32hits">' + r.hits.slice(0, 8).map(function (w) {
    return '<li><button type="button" class="secbtn" data-v74="wine" data-id="' + v74Esc(w.id) + '"><span>' + v74Esc(w.name) + '</span><span class="n">' + v74Esc(v74Str(w.section)) + '</span></button></li>';
  }).join('') + '</ul>';
  if (r.hits.length > 8 && r.filter) html += '<button type="button" class="btn small ghost" data-v74="listf" data-f="' + r.filter + '">' + v74Esc(v74W('findMore', { n: r.hits.length })) + '</button>';
  return html + '</section>';
}

/* =========== 2. the guest says =========== */

/* A lineup check: stock, the vintage in tonight or the house's policy. It is the wine director's, never a guest's answer. */
var V74_LINEUP = {
  stock: /\b(check the cellar|before i promise|availability|in tonight|open tonight|on hand|in stock|sold out|confirm tonight|how long we keep (it|a bottle|the bottle|an open bottle) open)\b/i,
  vintage: /\b(which|what) (vintage|edition|harvest) is (open|in|poured)|\bnumber on our bottle\b|\bconfirm which\b/i,
  policy: /\b(manager|wine director|policy|corkage|take (the|a|it) (bottle )?home|price all night|be rung|a la carte|à la carte)\b/i,
  ask: /^(can|may) (i|we) (order|have|take|get|buy)\b|^do you have\b|^is (it|that) (that |the )?price\b|^is that the price\b|^which (vintage|edition)\b/i
};
function v74Lineup(q, a) {
  var s = String(q || '') + ' ' + String(a || '');
  return V74_LINEUP.stock.test(s) || V74_LINEUP.vintage.test(s) || V74_LINEUP.policy.test(s) || V74_LINEUP.ask.test(String(q || '').trim());
}
var V74_WINE_GROUPS = [
  ['dry', /\b(sweet|sweeter|sweetness|dry|drier|sugar|dosage)\b/i],
  ['oak', /\boak/i],
  ['light', /\b(heavy|light|lighter|strong|big|bold|full|rich|body|weight|alcohol)\b/i],
  ['like', null],
  ['ready', /\b(ready|past its best|still fresh|too old|too young|age|aged|ageing|aging|drinking|good year|keep)\b/i],
  ['air', /\b(decant|decanting|breathe|air)\b/i],
  ['food', /\b(go(es)? with|pair|pairs|pairing|why (this |it )?with|red with|white with|with (the|my|our|your|a|spicy|fish|eggs|duck|steak|dessert|food))\b/i],
  ['taste', /\b(taste|tastes|flavou?rs?|smell)\b/i],
  ['grape', /\b(grape|grapes|blend|variety|cabernet or|merlot or)\b/i],
  ['where', /\b(where|from)\b/i],
  ['maker', /\b(who|producer|family|made|makes)\b/i],
  ['words', /\b(mean|means|what is|what's|what are)\b/i],
  ['other', /./]
];
var V74_DISH_GROUPS = [
  ['spice', /\b(spicy|spice|heat|hot)\b/i],
  ['diet', /\b(gluten|nut|nuts|allerg\w*|dairy|vegetarian|vegan|shellfish|without|raw|pork)\b/i],
  ['sweet', /\b(sweet|sugar)\b/i],
  ['rich', /\b(rich|heavy|filling|big|light|share|portion)\b/i],
  ['drink', /\b(wine|drink|pour|glass|cocktail)\b/i],
  ['made', /\b(made|make|cooked|how is|how are|recipe|built)\b/i],
  ['words', /\b(mean|means|what is|what's|what are|who is)\b/i],
  ['other', /./]
];
/* "like Sancerre": the wine the guest compares it with, as the guest names it (its capitalised words) */
function v74LikeOf(q) {
  var m = /\blike (?:some |a |an |the )?([A-Z\u00c0-\u00de][\w\u00c0-\u00ff'\u2019]*(?: (?:[A-Z\u00c0-\u00de][\w\u00c0-\u00ff'\u2019]+|de|du|di|del|la|le))*)/.exec(String(q || ''));
  return m && m[1].length > 2 ? m[1] : '';
}
function v74Pairs(x) {
  var out = [];
  v74List(x && x.kept).forEach(function (k) {
    if (!k || k.q !== 'What do guests ask?' || typeof k.a !== 'string') return;
    var re = /Asked:\s*([^\n]+)\n+\s*Answer:\s*([^\n]+)/g, m;
    while ((m = re.exec(k.a))) out.push({ q: m[1].trim(), a: m[2].trim() });
  });
  return out;
}
function v74GroupOf(kind, q) {
  var list = kind === 'w' ? V74_WINE_GROUPS : V74_DISH_GROUPS;
  for (var i = 0; i < list.length; i++) {
    if (list[i][0] === 'like') { var x = v74LikeOf(q); if (x) return { key: 'like:' + v74Fold(x), word: v74W('g_like', { x: x }) }; continue; }
    if (list[i][1].test(q)) return { key: (kind === 'w' ? 'g_' : 'd_') + list[i][0], word: v74W((kind === 'w' ? 'g_' : 'd_') + list[i][0]) };
  }
  return { key: kind === 'w' ? 'g_other' : 'd_other', word: v74W(kind === 'w' ? 'g_other' : 'd_other') };
}
/* The index, built once a house: served wines and dishes only, lineup checks left out. */
function v74GuestIndex() {
  var h = v74House();
  if (!h) return null;
  var w = String(h.lastWrite || '') + '|' + String(h.id || '');
  if (V74.gix && V74.gw === w && V74.gh === h) return V74.gix;
  var lineup = {};
  v74List(h.askAtLineup).forEach(function (a) { if (a && typeof a.question === 'string') lineup[v74Fold(a.question)] = 1; });
  var parts = { w: { order: [], by: {} }, d: { order: [], by: {} } }, n = 0, wn = {}, dn = {};
  var add = function (kind, x) {
    v74Pairs(x).forEach(function (p) {
      if (v74Lineup(p.q, p.a) || v74Own(lineup, v74Fold(p.q))) return;
      var g = v74GroupOf(kind, p.q), part = parts[kind];
      if (!part.by[g.key]) { part.by[g.key] = { key: g.key, word: g.word, kind: kind, rows: [] }; part.order.push(g.key); }
      part.by[g.key].rows.push({ id: x.id, name: x.name, q: p.q, a: p.a, kind: kind });
      n++;
      (kind === 'w' ? wn : dn)[x.id] = 1;
    });
  };
  v74Wines(h).forEach(function (x) { add('w', x); });
  v74Dishes(h).forEach(function (x) { add('d', x); });
  var order = function (part, list) {
    var fixed = list.map(function (g) { return (part === parts.w ? 'g_' : 'd_') + g[0]; });
    var likes = part.order.filter(function (k) { return k.indexOf('like:') === 0; }).sort(function (a, b) { return part.by[b].rows.length-part.by[a].rows.length || (a < b ? -1 : 1); });
    var out = [];
    fixed.forEach(function (k) { if (k === 'g_like') likes.forEach(function (l) { out.push(part.by[l]); }); else if (part.by[k]) out.push(part.by[k]); });
    return out;
  };
  var ix = { n: n, wines: Object.keys(wn).length, dishes: Object.keys(dn).length, w: order(parts.w, V74_WINE_GROUPS), d: order(parts.d, V74_DISH_GROUPS) };
  V74.gix = ix; V74.gw = w; V74.gh = h;
  return ix;
}
function v74GuestGroups() { var ix = v74GuestIndex(); return ix ? ix.w.concat(ix.d) : []; }
function v74GroupId(key) { return 'v74-g-' + String(key).replace(/[^a-z0-9]+/gi, '-'); }
function v74GuestHtml(arg) {
  var ix = v74GuestIndex();
  var head = (typeof v32Head === 'function') ? v32Head(v74W('guestH'), v74W('guestSub')) : '<div class="viewhead"><h2 tabindex="-1">' + v74Esc(v74W('guestH')) + '</h2><div class="sub">' + v74Esc(v74W('guestSub')) + '</div></div>';
  var html = '<div class="v25page v32-root v74-page" id="v74-guest">' + head + '<p class="v74-lead">' + v74Esc(v74W('guestLead')) + '</p>';
  if (!ix) return html + '<p class="v74-lead">' + v74Esc(v74W('guestNone')) + '</p></div>';
  html += '<p class="v74-soft" id="v74-gcount">' + v74Esc(v74W('guestCount', { n: ix.n, w: ix.wines, d: ix.dishes })) + '</p>';
  var part = function (title, groups, pid) {
    if (!groups.length) return '';
    var s = '<section class="v74-part" id="' + pid + '"><h3 class="secgroup">' + v74Esc(v74W(title)) + '</h3>'
      + '<div class="v74-jumps">' + groups.map(function (g) { return '<button type="button" class="v28-chip v74-chip" data-v74="gjump" data-g="' + v74Esc(g.key) + '">' + v74Esc(g.word) + ' ' + g.rows.length + '</button>'; }).join('') + '</div>';
    groups.forEach(function (g) {
      s += '<details class="v28-q v74-group" id="' + v74GroupId(g.key) + '" data-g="' + v74Esc(g.key) + '"' + (arg === g.key ? ' open' : '') + '><summary>' + v74Esc(g.word) + ' <span class="v74-n">' + g.rows.length + '</span></summary><ul class="v74-asks">'
        + g.rows.map(function (r) {
          return '<li data-id="' + v74Esc(r.id) + '" data-kind="' + r.kind + '"><p class="v74-ask">' + v74Esc(v74W('asked', { q: r.q })) + '</p><p class="v74-name">' + v74Esc(r.name) + '</p><p class="v74-ans">' + v74Esc(r.a) + '</p>'
            + '<button type="button" class="btn small ghost" data-v74="' + (r.kind === 'w' ? 'wine' : 'dish') + '" data-id="' + v74Esc(r.id) + '">' + v74Esc(v74W(r.kind === 'w' ? 'openCard' : 'openDish')) + '</button></li>';
        }).join('') + '</ul></details>';
    });
    return s + '</section>';
  };
  html += part('ofWine', ix.w, 'v74-wines') + part('ofDish', ix.d, 'v74-dishes');
  return html + '</div>';
}
var V74_VIEW = 'guestsays';
var V74_ARG = { v: '' };
(function () {
  var name = V74_VIEW;
  try { if (typeof V32_PARENT !== 'undefined' && V32_PARENT) V32_PARENT[name] = 'housedishes'; } catch (e) { }
  try { if (typeof V32_OWNER !== 'undefined' && V32_OWNER) V32_OWNER[name] = 'brennans'; } catch (e) { }
  try { if (typeof V25_UNDER !== 'undefined' && V25_UNDER) V25_UNDER[name] = 'brennans'; } catch (e) { }
  try { if (typeof V25_HUB !== 'undefined' && V25_HUB) V25_HUB[name] = 'brennans'; } catch (e) { }
  try { if (typeof V25_AREA !== 'undefined' && V25_AREA) V25_AREA[name] = 'brennans'; } catch (e) { }
  try { if (typeof V41_REDRAW !== 'undefined' && V41_REDRAW) V41_REDRAW[name] = 1; } catch (e) { }
  try {
    if (typeof V25_VIEWS !== 'undefined' && V25_VIEWS) V25_VIEWS[name] = function (arg) {
      var a = (arg == null || arg === '') ? String((typeof S !== 'undefined' && S && S._v32arg) || V74_ARG.v || '') : String(arg);
      var html = v74GuestHtml(a);
      if (typeof v32Build === 'function') return v32Build(html, function () { });
      var box = document.createElement('div');
      box.innerHTML = html;
      return box;
    };
  } catch (e) { }
  try { if (typeof V25_GO !== 'undefined' && V25_GO) V25_GO[name] = function (arg) { v74OpenGuest(arg == null ? '' : String(arg)); }; } catch (e) { }
})();
function v74OpenGuest(g) {
  V74_ARG.v = g || '';
  if (typeof v32Go === 'function') v32Go({ view: V74_VIEW, arg: g || '' }, 'push');
  setTimeout(function () { v74Jump(g); }, 0);
}
function v74Jump(g) {
  var doc = v74Doc();
  if (!doc || !g) return;
  var d = doc.getElementById(v74GroupId(g));
  if (!d) return;
  d.open = true;
  try { d.scrollIntoView({ block: 'start' }); } catch (e) { }
}
function v74DishesDoor(root) {
  if (root.querySelector('#v74-guest-door')) return;
  var page = root.querySelector('.v64-dishes');
  if (!page) return;
  var at = page.querySelector('.v48-intro') || page.querySelector('.v48-lead') || page.querySelector('.viewhead');
  if (!at || !at.parentNode) return;
  var t = root.ownerDocument.createElement('div');
  t.innerHTML = '<ul class="v25rows v32rows v74-door" id="v74-guest-door"><li><button type="button" class="v25row" data-v74="guestsays" data-g=""><span class="v25row-name">' + v74Esc(v74W('guestDoor')) + '</span><span class="v25row-line">' + v74Esc(v74W('guestDoorLine')) + '</span></button></li></ul>';
  at.parentNode.insertBefore(t.firstChild, at.nextSibling);
}
/* Find: the groups whose asks begin with the words typed, and the index's own name. */
function v74FindGuestHtml(q) {
  var f = v74Fold(q);
  if (f.length < 2) return '';
  var tokens = f.split(' ');
  var starts = function (hay) { var s = ' ' + hay + ' '; return tokens.every(function (t) { return s.indexOf(' ' + t) >= 0; }); };
  var rows = [];
  var name = /^(the )?guests?( says?| asks?)?$/.test(f) || /^(the )?guest says/.test(f);
  v74GuestGroups().forEach(function (g) {
    var n = g.rows.filter(function (r) { return starts(v74Fold(r.q)); }).length;
    if (name || n || starts(v74Fold(g.word))) rows.push({ g: g, n: n || g.rows.length });
  });
  if (!rows.length) return '';
  rows.sort(function (a, b) { return b.n-a.n; });
  return '<section class="v74-findguest" id="v74-findguest"><h3 class="secgroup">' + v74Esc(v74W('findGuest')) + '</h3><ul class="v32hits">' + rows.slice(0, 6).map(function (r) {
    return '<li><button type="button" class="secbtn" data-v74="guestsays" data-g="' + v74Esc(r.g.key) + '"><span>' + v74Esc(v74W('findGuestRow', { group: r.g.word })) + '</span><span class="n">' + v74Esc(v74W('findGuestLine', { n: r.n })) + '</span></button></li>';
  }).join('') + '</ul></section>';
}
if (typeof v32SearchResults === 'function') {
  var _v74SearchResults = v32SearchResults;
  v32SearchResults = function (q) {
    var html = _v74SearchResults.apply(this, arguments);
    try {
      var add = v74FindKeysHtml(q) + v74FindGuestHtml(q);
      if (add) html = add + (html || '');
    } catch (e) { }
    return html;
  };
}
function v74FindChips(root) {
  ['v66-in', 'cf-in'].forEach(function (id) {
    var input = root.querySelector('#' + id);
    if (!input) return;
    var box = input.closest('.v66-box') || input.closest('.codexfind');
    if (!box || box.querySelector('.v74-findkeys')) return;
    var line = input.closest('.v66-line') || input;
    var t = root.ownerDocument.createElement('div');
    t.innerHTML = v74FilterRowHtml('v74-findkeys', 'findkey', '', v74ListRows());
    var row = t.firstChild;
    row.id = 'v74-findkeys-' + id;
    row.setAttribute('data-for', id);
    if (line.parentNode) line.parentNode.insertBefore(row, line.nextSibling);
  });
}

/* =========== 3 and 4. his own words: the store =========== */

var V74_SLOT = 'v74own';
var V74_ASKS = ['ready', 'decant', 'sweet', 'oak'];
function v74Store() {
  if (typeof ST === 'undefined' || !ST) return { v: 1, yours: {}, notes: {} };
  var s = v74Obj(ST[V74_SLOT]);
  if (!s) { s = { v: 1, yours: {}, notes: {} }; ST[V74_SLOT] = s; }
  if (!v74Obj(s.yours)) s.yours = {};
  if (!v74Obj(s.notes)) s.notes = {};
  if (!s.v) s.v = 1;
  return s;
}
function v74Peek() { return (typeof ST !== 'undefined' && ST && v74Obj(ST[V74_SLOT])) ? ST[V74_SLOT] : null; }
function v74Entry(text) { return { t: String(text), d: v74Day(), ts: Date.now() }; }
function v74Entries(list) { return v74List(list).filter(function (e) { return e && typeof e.t === 'string' && typeof e.d === 'string'; }); }
function v74Newest(list) { var a = v74Entries(list).slice().sort(function (x, y) { return (Number(x.ts) || 0)-(Number(y.ts) || 0); }); return a; }
function v74Yours(id, ask) { var p = v74Peek(), y = p && v74Obj(p.yours) ? v74Obj(p.yours[id]) : null; return v74Newest(y ? y[ask] : null); }
function v74Notes(id) { var p = v74Peek(); return v74Newest(p && v74Obj(p.notes) ? p.notes[id] : null); }
/* A save adds his words exactly as typed; nothing of his is rewritten. */
function v74SaveYours(id, ask, text) {
  if (!id || V74_ASKS.indexOf(ask) < 0 || !v74Str(text)) return null;
  var s = v74Store();
  if (!v74Obj(s.yours[id])) s.yours[id] = {};
  if (!Array.isArray(s.yours[id][ask])) s.yours[id][ask] = [];
  var e = v74Entry(text);
  s.yours[id][ask].push(e);
  v74Save();
  return e;
}
function v74SaveNote(id, text) {
  if (!id || !v74Str(text)) return null;
  var s = v74Store();
  if (!Array.isArray(s.notes[id])) s.notes[id] = [];
  var e = v74Entry(text);
  s.notes[id].push(e);
  v74Save();
  return e;
}
/* Tonight's notes: the day's, newest last; an older note stays in the store and on the card's earlier notes. */
function v74Tonight(id) { var t = v74Day(); return v74Notes(id).filter(function (e) { return e.d === t; }); }
function v74Earlier(id) { var t = v74Day(); return v74Notes(id).filter(function (e) { return e.d !== t; }); }

/* =========== 3. yours to answer, on the card =========== */

var V74_ASK_RE = {
  ready: /\b(ready|drink(s|ing)? (well|now)|past its best|still fresh|age|aged|ageing|aging|young|youthful|mature|maturity)\b/i,
  decant: /\b(decant\w*|breathe|air|aerat\w*|sediment)\b/i,
  sweet: /\b(sweet(?!\s+spice)\w*|dry|drier|off dry|off-dry|sugar|residual|dosage|brut|demi)\b/i,
  oak: /\b(oak\w*|barrels?|barriques?|casks?|foudres?|steel|tank)\b/i
};
function v74Sentences(s) { return String(s || '').split(/\n+/).join(' ').match(/[^.!?]+[.!?]+["\u201d]?|[^.!?]+$/g) || []; }
function v74Facts(w, ask) {
  var out = [], seen = {};
  var push = function (s) { var t = v74Str(s); var k = v74Fold(t); if (t && !seen[k] && out.length < 3) { seen[k] = 1; out.push(t); } };
  var k = v74Keys(w);
  if (ask === 'ready') {
    var y = /^(\d{4})$/.exec(v74Str(String(w.vintage || '')));
    if (y) { var n = Number(v74Day().slice(0, 4))-Number(y[1]); push(n > 1 ? v74W('vintageFact', { y: y[1], n: n }) : n === 1 ? v74W('vintageFactOne', { y: y[1] }) : v74W('vintageYoung', { y: y[1] })); }
  }
  if (ask === 'sweet' && k.sweet) push(v74W('keyFact', { word: v74KeyWord('sweet', k.sweet) }));
  if (ask === 'oak' && k.oak) push(v74W('keyFact', { word: v74KeyWord('oak', k.oak) }));
  var re = V74_ASK_RE[ask];
  v74Pairs(w).forEach(function (p) { if (re.test(p.q) && !v74Lineup(p.q, p.a)) push(p.a); });
  var src = ask === 'decant' ? [v74Text(w, 'serve')] : [v74Text(w, 'profile'), v74Text(w, 'style'), v74Text(w, 'serve')];
  src.forEach(function (s) { v74Sentences(s).forEach(function (x) { if (re.test(x)) push(x); }); });
  return out;
}
function v74AsksFor(w) {
  var k = v74Keys(w);
  return V74_ASKS.filter(function (a) {
    if (a === 'ready') return /^\d{4}$/.test(v74Str(String(w.vintage || '')));
    if (a === 'decant') return k.fizz !== 'sparkling';
    return true;
  });
}
function v74EntryHtml(e, word) { return '<p class="v74-his" data-ts="' + v74Esc(e.ts) + '"><span class="v74-when">' + v74Esc(v74W(word, { day: v74DayName(e.d) })) + '</span> <span class="v74-words">' + v74Esc(e.t) + '</span></p>'; }
function v74EarlierHtml(list, cls, word) {
  if (!list.length) return '';
  return '<details class="v74-earlier ' + cls + '"><summary>' + v74Esc(v74W(word, { n: list.length })) + '</summary>' + list.slice().reverse().map(function (e) { return v74EntryHtml(e, 'yoursSaid'); }).join('') + '</details>';
}
function v74YoursHtml(w) {
  var asks = v74AsksFor(w);
  var html = '<section class="v28-block v74-yours" id="v74-yours" data-id="' + v74Esc(w.id) + '"><h3 class="secgroup">' + v74Esc(v74W('yoursH')) + '</h3><p class="v74-soft">' + v74Esc(v74W('yoursLead')) + '</p>';
  asks.forEach(function (a) {
    var facts = v74Facts(w, a), his = v74Yours(w.id, a), last = his[his.length-1];
    html += '<div class="v74-ask-row" id="v74-y-' + a + '" data-ask="' + a + '"><h4 class="v74-q">' + v74Esc(v74W('a_' + a)) + '</h4>'
      + '<p class="v74-label">' + v74Esc(v74W('cardSays')) + '</p>'
      + (facts.length ? '<ul class="v74-facts">' + facts.map(function (f) { return '<li>' + v74Esc(f) + '</li>'; }).join('') + '</ul>' : '<p class="v74-soft">' + v74Esc(v74W('cardSilent')) + '</p>')
      + (last ? v74EntryHtml(last, 'yoursSaid') : '<p class="v74-soft v74-unanswered">' + v74Esc(v74W('yoursNone')) + '</p>')
      + v74EarlierHtml(his.slice(0, -1), 'v74-yours-old', 'earlier')
      + '<label class="v74-label" for="v74-yt-' + a + '">' + v74Esc(v74W('yoursLabel')) + '</label>'
      + '<textarea class="sainput v74-text" id="v74-yt-' + a + '" rows="2" maxlength="2000"></textarea>'
      + '<div class="v74-btns"><button type="button" class="btn small ghost" data-v74="yours" data-ask="' + a + '" data-id="' + v74Esc(w.id) + '">' + v74Esc(v74W('save')) + '</button><span class="v74-said" role="status"></span></div></div>';
  });
  return html + '</section>';
}
function v74NoteHtml(w) {
  var tonight = v74Tonight(w.id), earlier = v74Earlier(w.id), last = tonight[tonight.length-1];
  return '<section class="v28-block v74-note" id="v74-note" data-id="' + v74Esc(w.id) + '"><h3 class="secgroup">' + v74Esc(v74W('noteH')) + '</h3><p class="v74-soft">' + v74Esc(v74W('noteLead')) + '</p>'
    + (last ? '<div id="v74-tonight-card">' + tonight.slice().reverse().map(function (e) { return v74EntryHtml(e, 'noteToday'); }).join('') + '</div>' : '<p class="v74-soft" id="v74-tonight-card">' + v74Esc(v74W('noteNone')) + '</p>')
    + '<label class="v74-label" for="v74-nt">' + v74Esc(v74W('noteLabel')) + '</label><textarea class="sainput v74-text" id="v74-nt" rows="2" maxlength="2000"></textarea>'
    + '<div class="v74-btns"><button type="button" class="btn small ghost" data-v74="note" data-id="' + v74Esc(w.id) + '">' + v74Esc(v74W('save')) + '</button><span class="v74-said" role="status"></span></div>'
    + (earlier.length ? '<details class="v74-earlier" id="v74-history"><summary>' + v74Esc(v74W('notesEarlier', { n: earlier.length })) + '</summary>' + earlier.slice().reverse().map(function (e) { return v74EntryHtml(e, 'yoursSaid'); }).join('') + '</details>' : '')
    + '</section>';
}
function v74CardAdd(html, id) {
  var w = v74Wine(String(id || ''));
  if (!w || v74Past(w) || typeof html !== 'string' || html.indexOf('id="v28-card"') < 0) return html;
  var chips = v74ChipsHtml(w);
  if (chips && html.indexOf('id="v74-keys"') < 0) {
    var at = html.indexOf('id="v28-h"');
    var end = at >= 0 ? html.indexOf('</h2>', at) : -1;
    if (end >= 0) html = html.slice(0, end + 5) + chips + html.slice(end + 5);
  }
  if (html.indexOf('id="v74-yours"') < 0) {
    var own = v74YoursHtml(w) + v74NoteHtml(w);
    var foot = html.indexOf('<div class="v28-btnrow v28-foot">');
    if (foot >= 0) html = html.slice(0, foot) + own + html.slice(foot);
    else { var last = html.lastIndexOf('</div>'); html = last >= 0 ? html.slice(0, last) + own + html.slice(last) : html + own; }
  }
  return html;
}
if (typeof v28CardHtml === 'function') {
  var _v74CardHtml = v28CardHtml;
  v28CardHtml = function (id) {
    var html = _v74CardHtml.apply(this, arguments);
    try { html = v74CardAdd(html, id); } catch (e) { }
    return html;
  };
}
/* a section redrawn in place after a save, so the card keeps its place */
function v74Redraw(which, id, said) {
  var doc = v74Doc(), w = v74Wine(id);
  if (!doc || !w) return;
  var el = doc.getElementById(which === 'note' ? 'v74-note' : 'v74-yours');
  if (!el) return;
  var t = doc.createElement('div');
  t.innerHTML = which === 'note' ? v74NoteHtml(w) : v74YoursHtml(w);
  var fresh = t.firstChild;
  el.parentNode.replaceChild(fresh, el);
  if (said) { var s = fresh.querySelector(said.sel + ' .v74-said'); if (s) s.textContent = said.text; }
}

/* =========== 4. tonight's notes under Before service =========== */

function v74BeforeHtml() {
  var h = v74House();
  if (!h) return '';
  var t = v74Day(), rows = [];
  v74Wines(h).forEach(function (w) { v74Tonight(w.id).forEach(function (e) { if (e.d === t) rows.push({ w: w, e: e }); }); });
  var html = '<h4 class="v65-label" id="v74-before-h">' + v74Esc(v74W('beforeH')) + '</h4>';
  if (!rows.length) return html + '<p class="v65-soft" id="v74-tonight-none">' + v74Esc(v74W('beforeNone')) + '</p>';
  return html + '<ul class="v74-tonight" id="v74-tonight">' + rows.map(function (r) {
    return '<li data-id="' + v74Esc(r.w.id) + '" data-ts="' + v74Esc(r.e.ts) + '"><span class="v65-name">' + v74Esc(r.w.name) + '</span> <span class="v74-words">' + v74Esc(r.e.t) + '</span> '
      + '<button type="button" class="btn small ghost" data-v74="wine" data-id="' + v74Esc(r.w.id) + '">' + v74Esc(v74W('beforeOpen')) + '</button></li>';
  }).join('') + '</ul>';
}
if (typeof v65BeforeHtml === 'function') {
  var _v74BeforeHtml = v65BeforeHtml;
  v65BeforeHtml = function () {
    var html = _v74BeforeHtml.apply(this, arguments);
    try {
      if (typeof html === 'string' && html.indexOf('id="v65-before"') >= 0 && html.indexOf('id="v74-before-h"') < 0) {
        var add = v74BeforeHtml(), at = html.lastIndexOf('<h4 class="v65-label">');
        if (add) html = at >= 0 ? html.slice(0, at) + add + html.slice(at) : html.replace(/<\/section>\s*$/, add + '</section>');
      }
    } catch (e) { }
    return html;
  };
}

/* =========== the backup and House notes' export =========== */

var V74_DAY = /^\d{4}-\d{2}-\d{2}$/;
if (typeof exportPayload === 'function') {
  var _v74Export = exportPayload;
  exportPayload = function () {
    var raw = _v74Export.apply(this, arguments);
    try {
      var o = JSON.parse(raw);
      if (!o || typeof o !== 'object' || !v74Obj(o.stats)) return raw;
      var p = v74Peek();
      if (p) o.stats[V74_SLOT] = p;
      o.v = Math.max(6, Number(o.v) || 0);
      return JSON.stringify(o);
    } catch (e) { return raw; }
  };
}
/* the join: each of his entries once, by its moment and its words; a tampered entry is dropped, never rewritten */
function v74Clean(list) { return v74List(list).filter(function (e) { return !!e && typeof e.t === 'string' && e.t.length <= 4000 && typeof e.d === 'string' && V74_DAY.test(e.d) && typeof e.ts === 'number' && isFinite(e.ts); }).map(function (e) { return { t: e.t, d: e.d, ts: e.ts }; }); }
function v74JoinList(a, b) {
  var out = v74List(a).slice(), seen = {};
  out.forEach(function (e) { if (e) seen[e.ts + '|' + e.t] = 1; });
  v74Clean(b).forEach(function (e) { var k = e.ts + '|' + e.t; if (!seen[k]) { seen[k] = 1; out.push(e); } });
  return out;
}
function v74Join(inc) {
  var b = v74Obj(inc);
  if (!b) return false;
  var s = v74Store(), moved = false;
  var by = v74Obj(b.yours) || {};
  Object.keys(by).forEach(function (id) {
    var asks = v74Obj(by[id]);
    if (!asks || !/^[\w-]{1,40}$/.test(id)) return;
    V74_ASKS.forEach(function (a) {
      if (!Array.isArray(asks[a])) return;
      if (!v74Obj(s.yours[id])) s.yours[id] = {};
      var next = v74JoinList(s.yours[id][a], asks[a]);
      if (next.length !== v74List(s.yours[id][a]).length) moved = true;
      s.yours[id][a] = next;
    });
  });
  var bn = v74Obj(b.notes) || {};
  Object.keys(bn).forEach(function (id) {
    if (!Array.isArray(bn[id]) || !/^[\w-]{1,40}$/.test(id)) return;
    var next = v74JoinList(s.notes[id], bn[id]);
    if (next.length !== v74List(s.notes[id]).length) moved = true;
    s.notes[id] = next;
  });
  return moved;
}
if (typeof mergeStats === 'function') {
  var _v74Merge = mergeStats;
  mergeStats = function (inc) {
    var err = _v74Merge.apply(this, arguments);
    if (err && !(typeof v15AlreadyMerged === 'function' && v15AlreadyMerged(inc))) return err;
    try { if (inc && v74Obj(inc.stats) && v74Obj(inc.stats[V74_SLOT])) { v74Join(inc.stats[V74_SLOT]); v74Save(); } } catch (e) { }
    return err;
  };
}
/* House notes' export: the pack the engine builds, with his words beside it as codexOwn (the engine's reader passes over the key). */
function v74OwnExport() {
  var p = v74Peek();
  if (!p) return null;
  var h = v74House(), names = {};
  v74List(h && h.wines).forEach(function (w) { if (w && w.id) names[w.id] = w.name; });
  var ids = {};
  Object.keys(v74Obj(p.yours) || {}).forEach(function (id) { ids[id] = 1; });
  Object.keys(v74Obj(p.notes) || {}).forEach(function (id) { ids[id] = 1; });
  var wines = {};
  Object.keys(ids).forEach(function (id) { if (names[id]) wines[id] = names[id]; });
  return { from: 'codex', store: 'ST.' + V74_SLOT, v: 1, exported: new Date().toISOString(), wines: wines, yours: p.yours || {}, notes: p.notes || {} };
}
function v74PackWith(built) {
  if (!built || typeof built.text !== 'string') return built;
  var own = v74OwnExport();
  if (!own) return built;
  var pack = JSON.parse(built.text);
  pack.codexOwn = own;
  return { pack: built.pack, filename: built.filename, text: JSON.stringify(pack, null, '\t') };
}
if (typeof v27Export === 'function') {
  var _v74HouseExport = v27Export;
  v27Export = function () {
    var api = v74Try(function () { return OOT.house; }, null), had = api ? api.buildPack : null, patched = false;
    if (api && typeof had === 'function') {
      try { api.buildPack = function () { var b = had.apply(this, arguments); try { return v74PackWith(b); } catch (e) { return b; } }; patched = api.buildPack !== had; } catch (e) { patched = false; }
    }
    try { return _v74HouseExport.apply(this, arguments); }
    finally { if (patched) { try { api.buildPack = had; } catch (e) { } } }
  };
}

/* =========== after every draw =========== */

function v74AfterDraw() {
  var doc = v74Doc();
  var root = doc ? doc.getElementById('view') : null;
  if (!root || typeof S === 'undefined' || !S) return;
  try { v74ListFilters(root); } catch (e) { }
  if (S.view === 'housedishes') { try { v74DishesDoor(root); } catch (e) { } }
  try { v74FindChips(root); } catch (e) { }
}
if (typeof render === 'function') {
  var _v74Render = render;
  render = function () {
    var out = _v74Render.apply(this, arguments);
    try { v74AfterDraw(); } catch (e) { }
    try { setTimeout(function () { try { v74AfterDraw(); } catch (e) { } }, 0); } catch (e) { }
    return out;
  };
}

/* =========== the taps =========== */

function v74Click(ev) {
  var t = ev && ev.target;
  var node = t && t.closest ? t.closest('[data-v74]') : null;
  if (!node || node.disabled) return;
  var act = node.getAttribute('data-v74'), id = node.getAttribute('data-id') || '', f = node.getAttribute('data-f') || '';
  var doc = v74Doc();
  if (act === 'filter') {
    ev.preventDefault();
    var st = v28State();
    st.v74f = st.v74f === f ? '' : f;
    render();
    return;
  }
  if (act === 'findkey') {
    ev.preventDefault();
    var row = node.closest('.v74-findkeys'), input = row ? doc.getElementById(row.getAttribute('data-for') || '') : null;
    if (!input) return;
    input.value = v74W('f_' + f).toLowerCase();
    try { input.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) { }
    return;
  }
  if (act === 'listf') { ev.preventDefault(); var s2 = v28State(); s2.v74f = f; s2.q = ''; s2.sec = ''; s2.open = null; v32Go({ view: 'cellar' }, 'push'); return; }
  if (act === 'wine') { ev.preventDefault(); try { if (typeof v32Remember === 'function') v32Remember(node); } catch (e) { } v32Go({ view: 'cellar', arg: id }, 'push'); return; }
  if (act === 'dish') { ev.preventDefault(); try { if (typeof v32Remember === 'function') v32Remember(node); } catch (e) { } v32Go({ view: 'housedish', arg: id }, 'push'); return; }
  if (act === 'guestsays') { ev.preventDefault(); v74OpenGuest(node.getAttribute('data-g') || ''); return; }
  if (act === 'gjump') { ev.preventDefault(); v74Jump(node.getAttribute('data-g') || ''); return; }
  if (act === 'yours') {
    ev.preventDefault();
    var ask = node.getAttribute('data-ask') || '', ta = doc.getElementById('v74-yt-' + ask);
    var e1 = ta ? v74SaveYours(id, ask, ta.value) : null;
    v74Redraw('yours', id, { sel: '#v74-y-' + ask, text: e1 ? v74W('saved', { day: v74DayName(e1.d) }) : v74W('empty') });
    return;
  }
  if (act === 'note') {
    ev.preventDefault();
    var tn = doc.getElementById('v74-nt');
    var e2 = tn ? v74SaveNote(id, tn.value) : null;
    v74Redraw('note', id, { sel: '#v74-note', text: e2 ? v74W('saved', { day: v74DayName(e2.d) }) : v74W('empty') });
    return;
  }
}
(function () {
  var doc = v74Doc();
  if (!doc || typeof doc.addEventListener !== 'function') return;
  try { doc.addEventListener('click', v74Click, true); } catch (e) { }
})();

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v74-style'); if (had && had.id === 'v74-style') return; }
  var css = document.createElement('style');
  css.id = 'v74-style';
  css.textContent = [
    '.wrap .v74-keys{list-style:none;display:flex;flex-wrap:wrap;gap:6px;padding:0;margin:4px 0 10px}',
    '.wrap .v74-key{border:1px solid var(--line,#5a4c38);border-radius:999px;padding:2px 10px;font-size:.88em;line-height:1.6}',
    '.wrap .v74-filters,.wrap .v74-findkeys{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}',
    '.wrap .v74-chip{min-height:44px}',
    '.wrap .v74-lead,.wrap .v74-soft{margin:4px 0;opacity:.9}',
    '.wrap .v74-soft{font-size:.92em}',
    '.wrap .v74-yours,.wrap .v74-note{margin:14px 0}',
    '.wrap .v74-ask-row{border-top:1px solid var(--line,#5a4c38);padding:8px 0}',
    '.wrap .v74-q{margin:4px 0}',
    '.wrap .v74-label{font-size:.85em;text-transform:uppercase;letter-spacing:.04em;margin:6px 0 2px;display:block}',
    '.wrap .v74-facts{margin:2px 0 6px;padding-left:18px}',
    '.wrap .v74-his{border-left:3px solid var(--gold,#c9a45c);padding-left:8px;margin:6px 0}',
    '.wrap .v74-when{font-weight:600}',
    '.wrap .v74-text{width:100%;box-sizing:border-box;min-height:44px;font-size:1em}',
    '.wrap .v74-btns{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:6px 0}',
    '.wrap .v74-btns .btn{min-height:44px}',
    '.wrap .v74-door{margin:0 0 14px}',
    '.wrap .v74-jumps{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}',
    '.wrap .v74-group{margin:6px 0}',
    '.wrap .v74-asks{list-style:none;padding:0;margin:6px 0}',
    '.wrap .v74-asks li{border-top:1px solid var(--line,#5a4c38);padding:8px 0}',
    '.wrap .v74-ask{font-weight:600;margin:0}',
    '.wrap .v74-name{margin:2px 0;font-size:.9em;opacity:.85}',
    '.wrap .v74-ans{margin:4px 0}',
    '.wrap .v74-asks .btn,.wrap .v74-tonight .btn{min-height:44px}',
    '.wrap .v74-tonight{padding-left:18px}',
    '.wrap .v74-tonight li{margin:6px 0}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
