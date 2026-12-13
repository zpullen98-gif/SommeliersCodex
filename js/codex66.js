/* ================== CODEX LXVI: FIND ==================

   The review's wave 4, its first row and its last. One index with two
   doors, Home and the Library, and More drawn once. Loaded after codex65.js
   and before boot.js; its data file, js/data-find-facets.js, is loaded
   with the other data files. It edits no earlier layer and no data file;
   every wrapper is typeof guarded and outermost, and the layer declares
   with var and function only. Every string it shows lives in V66_WORDS
   (read by v66W); its CSS lives in its own v66-style element, every
   selector under .wrap, every colour one of the house's own tokens.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. ONE INDEX. codex44's search (v44Results) is the one index: this layer
      puts two groups before its own, the house's facts and the wine list's
      section paths, so the Library's box and Home's box answer from the
      same rows, drawn by the same hand (v44ResultHtml).
      THE HOUSE'S FACTS: every dish (served or past, each said so), every
        wine (on the list, by the glass, or a past list), every drink of
        the bar, every word of the lexicon, every must know, every guest at
        the table, every mix up, every tasting and the house's own details
        (the address, the hours, the dress code). A fact opens in place, its
        service note and its answer drawn under its name, so the house
        reference's notes page is never scrolled to find one; a served dish
        with its pairing and a wine of the present list keep a door to their
        own page.
      THE LIST'S SECTION PATHS (FIND_FACETS, generated from the printed
        list by .scripts/build-find-facets.cjs): a path is one tap to the
        whole list, its section chosen and its words typed in.
      WORD STARTS: the layer's rows match a word at its start, never in
        its middle. TRADE SHORT FORMS: a short hand list (V66_SHORT) reads
        CdP, SB, Sauv Blanc and the like as the words they stand for, in
        every group.
   2. A SEARCH HIT NEVER CHANGES THE LEVEL. A chapter of another level is
      read in place, under its hit; codex44's door that would change the
      level opens nothing.
   3. HOME'S DOOR: Find, above Today, the same results as the Library's.
   4. MORE: Practise drawn once (its own page, #/practise, its groups
      folded); the Library keeps its search and its reading rooms; More's
      first group names each view by the name its page wears. */

var V66_WORDS = {
  find: 'Find',
  findLabel: 'Find a wine, a dish, a grape, a place or a house note',
  placeholder: 'A wine, a dish, a grape, a place or a house note',
  help: 'Finds the house\'s dishes, wines and notes, the whole list\'s sections, the chapters, the grapes, the places and the producers.',
  clear: 'Clear',
  houseGroup: 'At {house}',
  houseGroupPlain: 'At the house',
  listGroup: 'On the whole list',
  dishServed: 'A dish we serve: {meals}',
  dishServedPlain: 'A dish we serve',
  dishPast: 'A past dish: {section}. No longer served',
  wineList: 'On our list: {section}',
  wineGlass: 'By the glass: {section}',
  winePast: 'A past wine: {section}. No longer on the list',
  drink: 'From the bar: {section}',
  drinkPast: 'A past drink: {section}. No longer served',
  term: 'A house word',
  must: 'A must know',
  guest: 'A guest at the table',
  mixup: 'Two not to confuse',
  tasting: 'A tasting: {meal}',
  info: 'The house',
  infoAddress: 'The address and the telephone',
  infoHours: 'The meals and the hours',
  infoDress: 'The dress code',
  served: 'Served at {meals}.',
  pastNote: 'Past: {section}. No longer served; never offer it.',
  pastWine: 'Past: {section}. No longer on the list; never offer it.',
  price: 'Price: {price}.',
  glass: 'By the glass.',
  firstPick: 'First pick: {wine}.',
  say: 'Say it: {say}.',
  ask: 'The guest asks: {ask}',
  answer: 'You answer: {you}',
  why: 'The rule: {why}',
  course: '{n}. {label}: {dishes}; the pour: {pour}',
  noPour: 'no pour printed',
  noDish: 'no dish',
  openDish: 'Open the dish',
  openWine: 'Open the wine card',
  facetOne: 'One bottle on the whole list',
  facetMany: '{n} bottles on the whole list',
  otherLevel: 'A chapter at {level}. Read it here; your level stays {current}.',
  readHere: 'Read it here',
  libLine: 'For {level}: find anything, then read in the reading rooms.',
  moreGroup: 'Practise and the Library',
  practise: 'Practise',
  bank: 'The {level} question bank',
  library: 'Library',
  libraryLine: 'Find, then the reading rooms: the chapters, the producers, the references and the Wine Workshop',
  folded: '{n} decks',
  foldedOne: 'One deck'
};
function v66W(key, vars) {
  var s = Object.prototype.hasOwnProperty.call(V66_WORDS, key) ? V66_WORDS[key] : key;
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v66Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v66Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v66IsObj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
function v66Str(s) { return typeof s === 'string' ? s.trim() : ''; }
function v66Doc() { try { return (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') ? document : null; } catch (e) { return null; } }
/* a field the house holds: a plain string, or a value a person set */
function v66Val(x) {
  if (typeof x === 'string') return x.trim();
  if (v66IsObj(x) && x.by === 'person' && typeof x.value === 'string') return x.value.trim();
  return '';
}
function v66Fold(s) {
  if (typeof v44Fold === 'function') { try { return v44Fold(s); } catch (e) { } }
  var t = String(s == null ? '' : s);
  try { t = t.normalize('NFD').replace(/[̀-ͯ]/g, ''); } catch (e) { }
  return t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}
function v66Level() { return (typeof activeLevel !== 'undefined' && activeLevel) ? activeLevel : ''; }
function v66LvName(key) {
  try { if (typeof v53cLvName === 'function') return v53cLvName(key); } catch (e) { }
  try { if (typeof LEVELS !== 'undefined' && LEVELS[key] && LEVELS[key].name) return LEVELS[key].name; } catch (e) { }
  return String(key || '');
}
function v66Past(x) {
  try { if (typeof v60IsPast === 'function') return !!v60IsPast(x); } catch (e) { }
  return !!x && /^\s*Past /.test(String(x.section || ''));
}
/* the whole house, past items and all (codex60 serves the live house unless asked for the whole) */
function v66House() {
  var read = function () { try { return (typeof v28House === 'function') ? v28House() : null; } catch (e) { return null; } };
  try { if (typeof v60Whole === 'function') return v60Whole(read); } catch (e) { }
  return read();
}

/* =========== 1. word starts and the trade's short forms =========== */

/* folded short form, folded words it stands for; a phrase is read before its words */
var V66_SHORT = [
  ['cdp', 'chateauneuf du pape'],
  ['cnp', 'chateauneuf du pape'],
  ['sauv blanc', 'sauvignon blanc'],
  ['sb', 'sauvignon blanc'],
  ['cab sauv', 'cabernet sauvignon'],
  ['cab franc', 'cabernet franc'],
  ['cs', 'cabernet sauvignon'],
  ['cab', 'cabernet'],
  ['pn', 'pinot noir'],
  ['pg', 'pinot gris'],
  ['chard', 'chardonnay'],
  ['gewurz', 'gewurztraminer'],
  ['zin', 'zinfandel'],
  ['bdx', 'bordeaux'],
  ['burg', 'burgundy'],
  ['btg', 'by the glass'],
  ['bdb', 'blanc de blancs'],
  ['bdn', 'blanc de noirs'],
  ['1er cru', 'premier cru'],
  ['1er', 'premier cru'],
  ['gc', 'grand cru'],
  ['tba', 'trockenbeerenauslese'],
  ['sgn', 'selection de grains nobles'],
  ['vt', 'vendanges tardives'],
  ['lbv', 'late bottled vintage'],
  ['cdr', 'cotes du rhone'],
  ['nz', 'new zealand']
];
function v66Expand(query) {
  var f = ' ' + v66Fold(query) + ' ';
  V66_SHORT.forEach(function (p) { f = f.split(' ' + p[0] + ' ').join(' ' + p[1] + ' '); });
  return f.trim();
}
function v66Tokens(query) { return v66Expand(query).split(' ').filter(Boolean); }
/* a row's hay is its words folded, with a space before each, so a token is read at a word's start */
function v66Hay(parts) { return ' ' + v66Fold(parts.join(' ')) + ' '; }
function v66Starts(hay, tokens) {
  for (var i = 0; i < tokens.length; i++) if (hay.indexOf(' ' + tokens[i]) < 0) return false;
  return tokens.length > 0;
}

/* =========== 2. the index: the house's facts and the list's paths =========== */

/* every string a record holds, its ids and stamps left out */
function v66Text(x, depth) {
  if (depth > 4 || x == null) return '';
  if (typeof x === 'string') return /^[a-z]-[a-z0-9]{8}$/.test(x) ? '' : x;
  if (typeof x === 'number') return '';
  if (Array.isArray(x)) return x.map(function (y) { return v66Text(y, depth + 1); }).join(' ');
  if (typeof x !== 'object') return '';
  return Object.keys(x).filter(function (k) {
    return !/^(id|house|ts|by|itemIds|dishIds|wineIds|aId|bId|wineId|secondId|pourId|url|sources|history|createdAt|lastWrite)$/.test(k);
  }).map(function (k) { return v66Text(x[k], depth + 1); }).join(' ');
}
function v66Meals(x) { return (Array.isArray(x && x.meals) ? x.meals : []).filter(function (m) { return typeof m === 'string' && m; }); }
function v66Row(type, id, title, line, hay, past) {
  return { title: title, line: line, hay: hay, name: v66Fold(title), kind: 'v66', arg: id, extra: type, v66: { type: type, id: id, past: !!past } };
}
var V66_IX = { h: null, w: '', rows: null };
function v66HouseRows() {
  var h = v66House();
  if (!h || typeof h !== 'object') return [];
  var w = String(h.lastWrite || '') + '|' + String(h.id || '');
  if (V66_IX.h === h && V66_IX.w === w && V66_IX.rows) return V66_IX.rows;
  var rows = [];
  (Array.isArray(h.dishes) ? h.dishes : []).forEach(function (d) {
    if (!d || !d.id || !v66Str(d.name)) return;
    var past = v66Past(d), meals = v66Meals(d);
    var line = past ? v66W('dishPast', { section: v66Str(d.section) }) : (meals.length ? v66W('dishServed', { meals: meals.join(', ') }) : v66W('dishServedPlain'));
    rows.push(v66Row('dish', d.id, d.name, line, v66Hay([d.name, v66Text(d, 0)]), past));
  });
  (Array.isArray(h.wines) ? h.wines : []).forEach(function (x) {
    if (!x || !x.id || !v66Str(x.name)) return;
    var past = v66Past(x), sec = v66Str(x.section);
    var line = past ? v66W('winePast', { section: sec }) : (v66Str(x.glass) ? v66W('wineGlass', { section: sec }) : v66W('wineList', { section: sec }));
    rows.push(v66Row('wine', x.id, x.name, line, v66Hay([x.name, v66Text(x, 0), v66Str(x.glass) ? 'by the glass glass' : '']), past));
  });
  (Array.isArray(h.cocktails) ? h.cocktails : []).forEach(function (x) {
    if (!x || !x.id || !v66Str(x.name)) return;
    var past = v66Past(x);
    rows.push(v66Row('drink', x.id, x.name, v66W(past ? 'drinkPast' : 'drink', { section: v66Str(x.section) }), v66Hay([x.name, v66Text(x, 0)]), past));
  });
  (Array.isArray(h.lexicon) ? h.lexicon : []).forEach(function (x) {
    if (!x || !x.id || !v66Str(x.term)) return;
    rows.push(v66Row('term', x.id, x.term, v66W('term'), v66Hay([x.term, v66Text(x, 0)])));
  });
  (Array.isArray(h.mustKnows) ? h.mustKnows : []).forEach(function (x) {
    if (!x || !x.id || !v66Str(x.title)) return;
    rows.push(v66Row('must', x.id, x.title, v66W('must'), v66Hay([x.title, v66Text(x, 0)])));
  });
  (Array.isArray(h.scenarios) ? h.scenarios : []).forEach(function (x) {
    if (!x || !x.id || !v66Str(x.title)) return;
    rows.push(v66Row('guest', x.id, x.title, v66W('guest'), v66Hay([x.title, v66Text(x, 0)])));
  });
  var names = {};
  ['dishes', 'wines', 'cocktails'].forEach(function (k) { (Array.isArray(h[k]) ? h[k] : []).forEach(function (x) { if (x && x.id) names[x.id] = v66Str(x.name); }); });
  (Array.isArray(h.mixUps) ? h.mixUps : []).forEach(function (x) {
    if (!x || !x.id || !names[x.aId] || !names[x.bId]) return;
    var title = names[x.aId] + ' or ' + names[x.bId];
    rows.push(v66Row('mixup', x.id, title, v66W('mixup'), v66Hay([title, v66Text(x, 0)])));
  });
  (Array.isArray(h.tastings) ? h.tastings : []).forEach(function (x) {
    if (!x || !x.id || !v66Str(x.name)) return;
    rows.push(v66Row('tasting', x.id, x.name, v66W('tasting', { meal: v66Str(x.meal) }), v66Hay([x.name, v66Text(x, 0)])));
  });
  if (v66Str(h.address) || v66Str(h.phone)) rows.push(v66Row('info', 'address', v66W('infoAddress'), v66W('info'), v66Hay([v66W('infoAddress'), 'address telephone phone site', h.address, h.phone, h.site])));
  if (Array.isArray(h.meals) && h.meals.length) rows.push(v66Row('info', 'hours', v66W('infoHours'), v66W('info'), v66Hay([v66W('infoHours'), 'hours open opening times', v66Text(h.meals, 0)])));
  if (v66Str(h.dressCode)) rows.push(v66Row('info', 'dress', v66W('infoDress'), v66W('info'), v66Hay([v66W('infoDress'), 'dress code jacket', h.dressCode])));
  V66_IX.h = h; V66_IX.w = w; V66_IX.rows = rows;
  return rows;
}
var V66_FACET_ROWS = null;
function v66FacetRows() {
  if (V66_FACET_ROWS) return V66_FACET_ROWS;
  var out = [];
  try {
    if (typeof FIND_FACETS !== 'undefined' && FIND_FACETS && Array.isArray(FIND_FACETS.paths)) {
      FIND_FACETS.paths.forEach(function (p, i) {
        if (!Array.isArray(p) || p.length < 5) return;
        var n = Number(p[2]) || 0;
        var r = v66Row('facet', String(i), String(p[0]), n === 1 ? v66W('facetOne') : v66W('facetMany', { n: n }), v66Hay([p[0], p[4]]));
        out.push(r);
      });
    }
  } catch (e) { }
  V66_FACET_ROWS = out;
  return out;
}
/* the facet file is the list of the house it was built for */
function v66FacetsHere() {
  try {
    var h = v66House();
    return !!h && !!h.pack && typeof FIND_FACETS !== 'undefined' && FIND_FACETS && h.pack.id === FIND_FACETS.pack && typeof v29ListUrl === 'function' && !!v29ListUrl(h);
  } catch (e) { return false; }
}
var V66_RANK = { dish: 0, wine: 1, drink: 2, tasting: 3, must: 4, term: 5, guest: 6, mixup: 7, info: 8, facet: 0 };
function v66Match(rows, query) {
  var tokens = v66Tokens(query), whole = tokens.join(' ');
  if (!tokens.length) return [];
  return rows.filter(function (r) { return v66Starts(r.hay, tokens); }).map(function (r, i) {
    var nm = ' ' + r.name + ' ';
    var score = r.name === whole ? 100 : r.name.indexOf(whole) === 0 ? 70 : nm.indexOf(' ' + whole) >= 0 ? 50 : 0;
    tokens.forEach(function (t) { if (nm.indexOf(' ' + t) >= 0) score += 5; });
    if (tokens.length > 1 && v66Starts(v66Hay([r.title, r.line]), tokens)) score += 30;
    if (r.v66.past) score -= 20;
    return { r: r, s: score, k: V66_RANK[r.v66.type] || 0, i: i };
  }).sort(function (a, b) { return (b.s-a.s) || (a.k-b.k) || (a.i-b.i); }).map(function (x) { return x.r; });
}
function v66Groups(query) {
  var out = [];
  if (v66Fold(query).length < 2) return out;
  var h = v66House();
  var house = v66Match(v66HouseRows(), query);
  if (house.length) out.push({ key: 'v66house', title: h && v66Str(h.name) ? v66W('houseGroup', { house: v66Str(h.name) }) : v66W('houseGroupPlain'), rows: house, limit: 8 });
  if (v66FacetsHere()) {
    var facets = v66Match(v66FacetRows(), query);
    if (facets.length) out.push({ key: 'v66list', title: v66W('listGroup'), rows: facets, limit: 6 });
  }
  return out;
}
/* codex44's groups read again with the short forms written out, each row once */
function v66Merge(a, b) {
  var by = {};
  a.forEach(function (g) { if (g && g.key) by[g.key] = g; });
  b.forEach(function (g) {
    if (!g || !g.key) return;
    if (!by[g.key]) { a.push(g); by[g.key] = g; return; }
    var have = {};
    by[g.key].rows.forEach(function (r) { have[r.kind + '|' + r.arg + '|' + r.extra + '|' + r.title] = 1; });
    g.rows.forEach(function (r) { var k = r.kind + '|' + r.arg + '|' + r.extra + '|' + r.title; if (!have[k]) { have[k] = 1; by[g.key].rows.push(r); } });
  });
  return a;
}
if (typeof v44Results === 'function') {
  var _v66Results = v44Results;
  v44Results = function (query) {
    var groups = _v66Results.apply(this, arguments) || [];
    try {
      var wide = v66Expand(query);
      if (wide && wide !== v66Fold(query)) groups = v66Merge(groups.slice(), _v66Results.call(this, wide) || []);
    } catch (e) { }
    try { groups = v66Groups(query).concat(groups); } catch (e) { }
    return groups;
  };
}

/* =========== 3. a fact in place =========== */

function v66Find(h, list, id) {
  var hit = null;
  (h && Array.isArray(h[list]) ? h[list] : []).some(function (x) { if (x && x.id === id) { hit = x; return true; } return false; });
  return hit;
}
function v66P(text, cls) { return text ? '<p' + (cls ? ' class="' + cls + '"' : '') + '>' + v66Esc(text) + '</p>' : ''; }
function v66Door(view, arg, word) {
  return '<button type="button" class="btn small ghost v66-door" data-v66="open" data-view="' + v66Esc(view) + '" data-arg="' + v66Esc(arg) + '">' + v66Esc(v66W(word)) + '</button>';
}
function v66LiveWine(id) {
  try { if (typeof v28Rows === 'function' && typeof v28Find === 'function') return !!v28Find(v28Rows(), id); } catch (e) { }
  return false;
}
function v66Names(h) {
  var o = {};
  ['dishes', 'wines', 'cocktails'].forEach(function (k) { (Array.isArray(h[k]) ? h[k] : []).forEach(function (x) { if (x && x.id) o[x.id] = v66Str(x.name); }); });
  return o;
}
function v66Body(t) {
  var h = v66House();
  if (!h) return '';
  var x, html = '';
  if (t.type === 'dish') {
    x = v66Find(h, 'dishes', t.id);
    if (!x) return '';
    var meals = v66Meals(x);
    html += t.past ? v66P(v66W('pastNote', { section: v66Str(x.section) }), 'v66-past') : (meals.length ? v66P(v66W('served', { meals: meals.join(', ') })) : '');
    if (v66Str(x.price)) html += v66P(v66W('price', { price: v66Str(x.price) }));
    html += v66P(v66Val(x.serviceNote));
    var p = v66IsObj(x.pairing) && x.pairing.by === 'person' && v66IsObj(x.pairing.value) ? x.pairing.value : null;
    var nm = v66Names(h);
    if (p && nm[p.wineId]) html += v66P(v66W('firstPick', { wine: nm[p.wineId] }));
    if (!t.past && p && p.wineId) html += v66Door('housedish', x.id, 'openDish');
    return html;
  }
  if (t.type === 'wine') {
    x = v66Find(h, 'wines', t.id);
    if (!x) return '';
    if (t.past) html += v66P(v66W('pastWine', { section: v66Str(x.section) }), 'v66-past');
    if (v66Str(x.price)) html += v66P(v66W('price', { price: v66Str(x.price) }));
    if (v66Str(x.glass)) html += v66P(v66W('glass'));
    html += v66P(v66Val(x.serviceNote));
    if (!t.past && v66LiveWine(x.id)) html += v66Door('cellar', x.id, 'openWine');
    return html;
  }
  if (t.type === 'drink') {
    x = v66Find(h, 'cocktails', t.id);
    if (!x) return '';
    if (t.past) html += v66P(v66W('pastNote', { section: v66Str(x.section) }), 'v66-past');
    if (v66Str(x.price)) html += v66P(v66W('price', { price: v66Str(x.price) }));
    return html + v66P(v66Val(x.serviceNote));
  }
  if (t.type === 'term') {
    x = v66Find(h, 'lexicon', t.id);
    if (!x) return '';
    if (v66Val(x.say)) html += v66P(v66W('say', { say: v66Val(x.say) }));
    return html + v66P(v66Val(x.toGuest)) + v66P(v66Val(x.note));
  }
  if (t.type === 'must') {
    x = v66Find(h, 'mustKnows', t.id);
    return x ? v66P(v66Val(x.body)) : '';
  }
  if (t.type === 'guest') {
    x = v66Find(h, 'scenarios', t.id);
    if (!x) return '';
    return (v66Val(x.guest) ? v66P(v66W('ask', { ask: v66Val(x.guest) })) : '') + (v66Val(x.you) ? v66P(v66W('answer', { you: v66Val(x.you) })) : '') + (v66Val(x.principle) ? v66P(v66W('why', { why: v66Val(x.principle) })) : '');
  }
  if (t.type === 'mixup') {
    x = v66Find(h, 'mixUps', t.id);
    return x ? v66P(v66Val(x.difference)) : '';
  }
  if (t.type === 'tasting') {
    x = v66Find(h, 'tastings', t.id);
    if (!x) return '';
    var names = v66Names(h);
    if (v66Str(x.price)) html += v66P(v66W('price', { price: v66Str(x.price) }));
    var lis = (Array.isArray(x.courses) ? x.courses : []).map(function (c) {
      var dishes = (Array.isArray(c.dishIds) ? c.dishIds : []).map(function (id) { return names[id]; }).filter(Boolean).join(', ');
      return '<li>' + v66Esc(v66W('course', { n: c.n, label: v66Str(c.label), dishes: dishes || v66W('noDish'), pour: v66Str(c.pourText) || names[c.pourId] || v66W('noPour') })) + '</li>';
    }).join('');
    if (lis) html += '<ol class="v66-list">' + lis + '</ol>';
    return html + v66P(v66Val(x.note));
  }
  if (t.type === 'info') {
    if (t.id === 'address') return v66P(v66Str(h.address)) + v66P(v66Str(h.phone)) + v66P(v66Str(h.site));
    if (t.id === 'dress') return v66P(v66Str(h.dressCode));
    if (t.id === 'hours') return '<ul class="v66-list">' + (Array.isArray(h.meals) ? h.meals : []).map(function (m) {
      return '<li>' + v66Esc([v66Str(m.name), v66Str(m.days), v66Str(m.hours)].filter(Boolean).join(', ')) + '</li>';
    }).join('') + '</ul>';
  }
  return '';
}
function v66FactHtml(row, key) {
  var t = row.v66;
  if (t.type === 'facet') {
    return '<li><button type="button" class="secbtn v44-hit v66-facet" data-v66="facet" data-i="' + v66Esc(t.id) + '" id="' + v66Esc(key) + '"><span>'
      + v66Esc(row.title) + '</span><span class="n">' + v66Esc(row.line) + '</span></button></li>';
  }
  return '<li><details class="v66-fact" data-type="' + v66Esc(t.type) + '" data-id="' + v66Esc(t.id) + '"' + (t.past ? ' data-past="1"' : '') + ' id="' + v66Esc(key) + '">'
    + '<summary class="secbtn v44-hit"><span>' + v66Esc(row.title) + '</span><span class="n">' + v66Esc(row.line) + '</span></summary>'
    + '<div class="v66-body">' + v66Body(t) + '</div></details></li>';
}

/* =========== 4. a chapter of another level, read in place =========== */

function v66Chapter(lv, kind, arg) {
  try {
    var L = (typeof LEVELS !== 'undefined') ? LEVELS[lv] : null, list = L && Array.isArray(L.primers) ? L.primers : [];
    if (kind === 'primer') return list[Number(arg)] || null;
    var hit = null;
    list.some(function (c) { if (c && c.cat === arg) { hit = c; return true; } return false; });
    if (!hit && lv === 'intro' && typeof V25_INTRO_CHAPTERS !== 'undefined' && V25_INTRO_CHAPTERS[arg]) {
      list.some(function (c) { if (c && c.id === V25_INTRO_CHAPTERS[arg]) { hit = c; return true; } return false; });
    }
    return hit;
  } catch (e) { return null; }
}
function v66Part(v) {
  if (typeof v === 'string') return v66P(v.trim());
  if (!Array.isArray(v)) return '';
  return '<ul class="v66-list">' + v.map(function (x) {
    if (Array.isArray(x)) return '<li><b>' + v66Esc(x[0]) + '</b> ' + v66Esc(x.slice(1).join(' ')) + '</li>';
    if (typeof x === 'string') return '<li>' + v66Esc(x) + '</li>';
    if (v66IsObj(x)) return '<li>' + v66Esc([x.h, x.t, x.q, x.a, x.text].filter(function (y) { return typeof y === 'string'; }).join(' ')) + '</li>';
    return '';
  }).join('') + '</ul>';
}
function v66ChapterBody(c) {
  if (!c) return '';
  /* the Régionale chapters are the bundle's own markup, drawn as their reader draws them */
  var html = typeof c.body === 'string' ? '<div class="v66-read">' + c.body + '</div>' : '';
  ['lead', 'exam', 'facts', 'traps'].forEach(function (k) { if (v66Own(c, k)) html += v66Part(c[k]); });
  return html;
}
function v66OtherHtml(row, key) {
  var cur = v66LvName(v66Level()), at = v66LvName(row.extra);
  return '<li><details class="v66-fact v66-other" data-lv="' + v66Esc(row.extra) + '" id="' + v66Esc(key) + '">'
    + '<summary class="secbtn v44-hit"><span>' + v66Esc(row.title) + '</span><span class="n">' + v66Esc(v66W('otherLevel', { level: at, current: cur })) + '</span></summary>'
    + '<div class="v66-body">' + v66ChapterBody(v66Chapter(row.extra, row.kind, row.arg)) + '</div></details></li>';
}
function v66IsOther(row) { return !!row && (row.kind === 'chapter' || row.kind === 'primer') && !!row.extra && row.extra !== v66Level(); }
if (typeof v44ResultHtml === 'function') {
  var _v66ResultHtml = v44ResultHtml;
  v44ResultHtml = function (row, key) {
    try {
      if (row && row.v66) return v66FactHtml(row, key);
      if (v66IsOther(row)) return v66OtherHtml(row, key);
    } catch (e) { }
    return _v66ResultHtml.apply(this, arguments);
  };
}
/* codex44's door for a chapter of another level changed the level: it opens nothing now, the chapter reads in place */
if (typeof v44Open === 'function') {
  var _v66Open = v44Open;
  v44Open = function (node) {
    try {
      var kind = node && node.getAttribute('data-v44-kind'), extra = node && node.getAttribute('data-v44-extra');
      if (v66IsOther({ kind: kind, extra: extra })) return;
    } catch (e) { }
    return _v66Open.apply(this, arguments);
  };
}

/* =========== 5. Home's door =========== */

var V66_Q = 'v66-in';
function v66Query(v) {
  if (typeof v32Query === 'function') return v32Query(V66_Q, v);
  if (typeof v === 'string') S._v66q = v;
  return S._v66q || '';
}
function v66Results(q) {
  if (!v66Str(q)) return '';
  try { if (typeof v32SearchResults === 'function') return v32SearchResults(q); } catch (e) { }
  return '';
}
function v66HomeFindHtml() {
  var q = v66Query();
  return '<section class="v66-find" aria-labelledby="v66-find-h"><h2 id="v66-find-h">' + v66Esc(v66W('find')) + '</h2>'
    + '<div class="codexfind v66-box"><label class="v66-label" for="' + V66_Q + '">' + v66Esc(v66W('findLabel')) + '</label>'
    + '<div class="v66-line"><input type="search" class="sainput" id="' + V66_Q + '" maxlength="160" autocomplete="off" placeholder="' + v66Esc(v66W('placeholder')) + '" value="' + v66Esc(q) + '">'
    + '<button type="button" class="btn ghost small" data-v66="clear"' + (q ? '' : ' hidden') + '>' + v66Esc(v66W('clear')) + '</button></div>'
    + '<div id="' + V66_Q + '-out" aria-live="polite">' + v66Results(q) + '</div></div></section>';
}
if (typeof v25HomeHtml === 'function') {
  var _v66HomeHtml = v25HomeHtml;
  v25HomeHtml = function () {
    var html = _v66HomeHtml.apply(this, arguments);
    try { return v66HomeFindHtml() + html; } catch (e) { return html; }
  };
}
function v66Set(value) {
  var doc = v66Doc();
  var input = doc ? doc.getElementById(V66_Q) : null, out = doc ? doc.getElementById(V66_Q + '-out') : null;
  v66Query(String(value || ''));
  if (input && input.value !== value) input.value = value;
  if (out) out.innerHTML = v66Results(value);
  var box = input ? input.closest('.v66-box') : null, clear = box ? box.querySelector('[data-v66="clear"]') : null;
  if (clear) clear.hidden = !value;
}

/* =========== 6. More, the Library and Practise =========== */

function v66LibraryShape(view) {
  if (!view || typeof view.querySelector !== 'function') return view;
  var jumps = view.querySelector('nav.v53-jumps');
  if (jumps && jumps.parentNode) jumps.parentNode.removeChild(jumps);
  var prac = view.querySelector('section.v53-practise');
  if (prac && prac.parentNode) prac.parentNode.removeChild(prac);
  var line = view.querySelector('p.v32-line');
  if (line) line.textContent = v66W('libLine', { level: v66LvName(v66Level()) });
  var input = view.querySelector('#cf-in');
  if (input) { input.placeholder = v66W('placeholder'); input.setAttribute('aria-label', v66W('findLabel')); }
  var help = view.querySelector('#cf-in-help');
  if (help) help.textContent = v66W('help');
  return view;
}
function v66Fold1(section) {
  var ul = section.querySelector(':scope > ul.v25rows'), head = section.querySelector(':scope > h3');
  if (!ul || !head || section.querySelector('details.v66-fold')) return;
  var n = ul.querySelectorAll(':scope > li').length;
  if (n < 2) return;
  var doc = section.ownerDocument;
  var det = doc.createElement('details'), sum = doc.createElement('summary'), count = doc.createElement('span');
  det.className = 'v66-fold';
  count.className = 'v66-n';
  count.textContent = v66W('folded', { n: n });
  section.insertBefore(det, head);
  sum.appendChild(head);
  sum.appendChild(count);
  det.appendChild(sum);
  det.appendChild(ul);
}
function v66PractiseShape(view) {
  if (!view || typeof view.querySelectorAll !== 'function') return view;
  Array.prototype.forEach.call(view.querySelectorAll('section.v32-group'), v66Fold1);
  if (v66Str(S && S._v42practiceQuery)) Array.prototype.forEach.call(view.querySelectorAll('details.v66-fold'), function (d) { d.open = true; });
  return view;
}
(function () {
  if (typeof V25_VIEWS === 'undefined' || !V25_VIEWS) return;
  var lib = V25_VIEWS.library, prac = V25_VIEWS.flashcards;
  if (typeof lib === 'function') V25_VIEWS.library = function () { var v = lib.apply(this, arguments); try { return v66LibraryShape(v); } catch (e) { return v; } };
  if (typeof prac === 'function') V25_VIEWS.flashcards = function () { var v = prac.apply(this, arguments); try { return v66PractiseShape(v); } catch (e) { return v; } };
})();
/* More's first group: each row named as the page it opens names itself */
var V66_MORE = [['v53-practise-h', 'practise', 'flashcards'], ['v53-bank-h', 'bank', 'bank'], ['v53-reading-h', 'library', 'library']];
function v66MoreGroupHtml() {
  var lv = v66LvName(v66Level());
  var line = function (k) {
    try {
      if (k === 'practise' && typeof v55LibLine === 'function') return v55LibLine('libPractise');
      if (k === 'bank' && typeof v55LibLine === 'function') return v55LibLine('libBank');
    } catch (e) { }
    return k === 'library' ? v66W('libraryLine') : '';
  };
  var rows = V66_MORE.map(function (r) {
    return '<li><button class="v25row" type="button" data-go="v55lib" data-arg="' + r[0] + '" id="v55-lib-' + r[0].replace(/^v53-|-h$/g, '') + '">'
      + '<span class="v25row-name">' + v66Esc(v66W(r[1], { level: lv })) + '</span><span class="v25row-line">' + v66Esc(line(r[1])) + '</span></button></li>';
  }).join('');
  return '<section class="v32-group v55-libgroup" aria-labelledby="v55-more-lib"><h3 class="secgroup v32-gh" id="v55-more-lib">' + v66Esc(v66W('moreGroup')) + '</h3>'
    + '<ul class="v25rows v32rows">' + rows + '</ul></section>';
}
if (typeof v32MoreHtml === 'function') {
  var _v66MoreHtml = v32MoreHtml;
  v32MoreHtml = function () {
    var html = _v66MoreHtml.apply(this, arguments);
    try {
      var s = String(html || ''), a = s.indexOf('<section class="v32-group v55-libgroup"');
      if (a < 0) return html;
      var b = s.indexOf('</section>', a);
      return b < 0 ? html : s.slice(0, a) + v66MoreGroupHtml() + s.slice(b + 10);
    } catch (e) { return html; }
  };
}
/* the rows' door: Practise, the bank and the Library each open their own page, at its top */
(function () {
  if (typeof V25_GO === 'undefined' || !V25_GO) return;
  V25_GO.v55lib = function (to) {
    if (typeof v32Go !== 'function') return;
    var view = 'library';
    V66_MORE.forEach(function (r) { if (r[0] === String(to || '')) view = r[2]; });
    v32Go({ view: view }, 'push');
  };
})();

/* =========== 7. the clicks =========== */

function v66OpenFacet(i) {
  var p = (typeof FIND_FACETS !== 'undefined' && FIND_FACETS && Array.isArray(FIND_FACETS.paths)) ? FIND_FACETS.paths[Number(i)] : null;
  if (!p || typeof v29Open !== 'function' || typeof v29State !== 'function') return;
  var h = v66House();
  var apply = function () {
    v29Open('level');
    var st = v29State();
    st.sec = (typeof V29_LIST !== 'undefined' && V29_LIST && V29_LIST.sections && V29_LIST.sections[p[1]]) || '';
    st.q = String(p[3] || '');
    st.band = ''; st.size = ''; st.open = null;
    if (typeof V29_PAGE !== 'undefined') st.shown = V29_PAGE;
    if (typeof render === 'function') render();
  };
  var load = (typeof v29Load === 'function') ? v29Load(h) : null;
  if (load && typeof load.then === 'function') load.then(apply, apply); else apply();
}
function v66Click(ev) {
  var node = ev && ev.target && ev.target.closest ? ev.target.closest('[data-v66], .v66-box [data-v44="more"]') : null;
  if (!node || node.disabled) return;
  var act = node.getAttribute('data-v66');
  if (!act && node.getAttribute('data-v44') === 'more') {
    var group = node.getAttribute('data-v44-group'), n = Number(node.getAttribute('data-v44-count')) || 0;
    var q = v66Query();
    try { if (typeof v44Limits === 'function') v44Limits(q)[group] = n + 12; } catch (e) { }
    v66Set(q);
    return;
  }
  if (act === 'clear') { ev.preventDefault(); v66Set(''); var doc = v66Doc(), f = doc ? doc.getElementById(V66_Q) : null; if (f) f.focus(); return; }
  if (act === 'open') {
    ev.preventDefault();
    try { if (typeof v32Remember === 'function') v32Remember(node); } catch (e) { }
    var view = node.getAttribute('data-view') || '', arg = node.getAttribute('data-arg') || '';
    if (view && typeof v32Go === 'function') v32Go({ view: view, arg: arg }, 'push');
    return;
  }
  if (act === 'facet') { ev.preventDefault(); v66OpenFacet(node.getAttribute('data-i')); return; }
}
function v66Input(ev) {
  var node = ev && ev.target;
  if (!node || !node.id) return;
  if (node.id === V66_Q) { v66Set(String(node.value || '')); return; }
  if (node.id === 'v42-practice-search') {
    var doc = v66Doc(), open = !!v66Str(node.value);
    if (doc) Array.prototype.forEach.call(doc.querySelectorAll('#view details.v66-fold'), function (d) { d.open = open; });
  }
}
/* a collection jumped to opens its fold */
function v66Focus(ev) {
  var node = ev && ev.target;
  var det = node && node.closest ? node.closest('details.v66-fold') : null;
  if (det && !det.open) det.open = true;
}
(function () {
  var doc = v66Doc();
  if (!doc || typeof doc.addEventListener !== 'function') return;
  try { doc.addEventListener('click', v66Click); doc.addEventListener('input', v66Input); doc.addEventListener('focusin', v66Focus); } catch (e) { }
})();

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v66-style'); if (had && had.id === 'v66-style') return; }
  var css = document.createElement('style');
  css.id = 'v66-style';
  css.textContent = [
    '.wrap .v66-find{margin:0 0 14px}',
    '.wrap .v66-find h2{margin:0 0 4px}',
    '.wrap .v66-label{display:block;font-size:.9em;color:var(--parch2);margin:0 0 4px}',
    '.wrap .v66-line{display:flex;gap:6px;align-items:center}',
    '.wrap .v66-line input{flex:1 1 auto;min-width:0;min-height:44px}',
    '.wrap .v66-line .btn{min-height:44px}',
    '.wrap details.v66-fact{border-bottom:1px solid var(--line)}',
    '.wrap details.v66-fact > summary{cursor:pointer;list-style:none;min-height:44px}',
    '.wrap details.v66-fact > summary::-webkit-details-marker{display:none}',
    '.wrap .v66-body{padding:4px 2px 10px}',
    '.wrap .v66-body p{margin:4px 0}',
    '.wrap .v66-past{color:var(--gold-soft);font-weight:600}',
    '.wrap .v66-list{margin:4px 0;padding-left:1.2em}',
    '.wrap .v66-door{min-height:44px;margin:4px 0}',
    '.wrap details.v66-fold > summary{cursor:pointer;display:flex;align-items:baseline;gap:8px;min-height:44px}',
    '.wrap details.v66-fold > summary h3{display:inline;margin:0}',
    '.wrap .v66-n{font-size:.85em;color:var(--parch2)}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
