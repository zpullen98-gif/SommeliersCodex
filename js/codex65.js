/* ================== CODEX LXV: BEFORE SERVICE, ALOUD ==================

   The review's wave 3. What he rehearses before a shift: the meal he sets,
   the checks for lineup with his own dated note, five pours said aloud,
   one dish, one guest, then what he carries into service. Loaded after
   codex64.js and before boot.js. It edits no earlier layer and no data
   file; every wrapper is typeof guarded and outermost, and the layer
   declares with var and function only. Every string it shows lives in
   V65_WORDS (read by v65W); its CSS lives in its own v65-style element,
   every selector under .wrap, every colour one of the house's own tokens.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. THE HOUSE SCHEDULE (ST.hsrs, in the main record). One entry a wine
      of the present list: { r: rung 0 to 3, due: day, day: last day }.
      Four rungs, due after 1, 3, 7 and 14 days. Written by a wrapper on
      the house recorder (v27RecordHouse, and statRecord for a house
      question the quiz engine records itself): a pass climbs a rung, a
      miss goes back to the first and is due tomorrow. A wine with records
      and no entry is seeded once from its streak (the longest streak of
      its h-<id>- keys, at most the top rung) and the backlog is spread
      over a fortnight, the weakest first, so no day carries more than its
      share. A wine of a past list is never dealt; a wine with no record is
      "New on the list". The backup carries ST.hsrs with the record and an
      import joins it (codex63's v63Join).
   2. BEFORE SERVICE (Home and #/v/houserehearsal). The meal he sets (the
      list's own meal store, oot-study-meal-v1); at most twelve checks for
      lineup that touch the meal, his own call first, each with his note
      and the day he wrote it (ST.hnote); five pours aloud, dealt from the
      schedule and only from the meal's pours (its glasses, the first pick
      and second choice of its served dishes, its tasting's pours); one
      dish; one guest; Carry into service. On Rehearse it replaces the
      daily doors; on Home it stands inside the Today card's Before service.
   3. SAY THE POUR (#/v/housesay). Scopes counted from the pack: By the
      glass, On the tastings, Tonight's ladder, a section, Not yet said,
      Needs practice. A countdown at the chosen length. A quick mode beside
      the four criteria: two self marks, Said it and Needs practice, kept
      as practice (ST.hmarks), never a pass.
   4. OUR LIST BY HEART (#/v/houserecite). The ladder as a second mode:
      each served dish with all four bottles, called by four cues worded as
      a guest asks; the list's calls worded as a guest asks too. Got it and
      Missed are kept (ST.hmarks).
   5. PAIR THE MENU: Wine, Without alcohol or Both, ten a round, the why
      open. QUIZ OUR WINE LIST: the grape, the place, the level on our
      list, the neighbour a step up, the guest's ask, in place of the
      filing questions (new ids, h-<wine>-grape and the rest). GUEST AT THE
      TABLE: chips Wine, Food, Bar.
   6. REHEARSE: nine doors in view; the three daily decks one row, Our wine
      cards, dealt from the schedule. House practice never counts toward
      the Court's Service bar: no house key is a Court question. */

var V65_WORDS = {
  before: 'Before service',
  beforeLead: 'Set the meal, ask the checks, say five pours aloud, then carry it in.',
  homeLine: '{meal}: {n} checks, five pours, one dish, one guest.',
  homeLineOne: '{meal}: one check, five pours, one dish, one guest.',
  homeLineNone: '{meal}: five pours, one dish, one guest.',
  homeOpen: 'Rehearse before service',
  mealLabel: 'The meal',
  mealSet: 'The meal you set: {meal}',
  checks: 'Checks for lineup',
  checksNone: 'No open check touches this meal.',
  yours: 'Yours to answer',
  director: 'The wine director\'s',
  noteLabel: 'Your note',
  noteSave: 'Keep the note',
  noted: 'Noted {day}: {text}',
  pours: 'Five pours aloud',
  poursNone: 'No pour of this meal is on the present list.',
  stDue: 'Due today',
  stNew: 'New on the list',
  stLater: 'Due {day}',
  sayIt: 'Say it',
  theTen: 'The ten',
  dish: 'One dish',
  dishGlass: 'The glass: {wine}',
  dishOpen: 'Open the dish',
  guest: 'One guest',
  guestOpen: 'Answer the guest',
  carry: 'Carry into service',
  carryChecks: '{n} checks still to ask at lineup',
  carryOne: 'One check still to ask at lineup',
  carryAsked: 'Every check of this meal carries your note',
  carryPours: 'Say again before the doors open: {names}',
  carryPoursNone: 'Every pour said today',
  carryGlass: 'With the {dish}, the {wine}',
  cards: 'Our wine cards',
  cardsLine: '{due} due today, {fresh} new on the list',
  cardsNone: 'Nothing due today; {fresh} new on the list',
  cardsRest: 'Nothing due today; open the whole deck',
  focused: 'Choose a focused round',
  focusedLine: 'A section, floor bottles, producers, what our wines are made of',
  pairWine: 'Wine',
  pairZero: 'Without alcohol',
  pairBoth: 'Both',
  pairLabel: 'Pair the menu, ten a round',
  scopeLabel: 'Which pours',
  scopeAll: 'Every pour ({n})',
  scopeGlass: 'By the glass ({n})',
  scopeTastings: 'On the tastings ({n})',
  scopeLadder: 'Tonight\'s ladder ({n})',
  scopeSection: 'A section',
  scopeNotYet: 'Not yet said ({n})',
  scopePractice: 'Needs practice ({n})',
  sectionPick: 'The section',
  clock: 'Start the clock',
  clockLeft: '{n} seconds',
  clockDone: 'Time',
  quick: 'Quick mode',
  quickLead: 'Said it aloud and no time to type? Mark it here. A quick mark is kept as practice, never a pass.',
  quickSaid: 'Said it',
  quickAgain: 'Needs practice',
  quickKept: 'Kept as practice: {mark}',
  modeLabel: 'Walk',
  modeList: 'The list',
  modeLadder: 'The ladder',
  ladderHead: 'Our list by heart: the ladder',
  ladderLead: 'Call {i} of {n}. A guest asks; name the bottle before you turn the card.',
  ladderEnd: '{n} calls made: {got} got, {missed} missed. Your marks are kept.',
  ladderNone: 'No served dish carries all four bottles yet.',
  turn: 'Turn the card',
  got: 'Got it',
  missed: 'Missed',
  again: 'Walk it again',
  kept: 'Kept: {got} got, {missed} missed',
  tierValue: 'Value bottle',
  tierClassic: 'Sweet spot bottle',
  tierSplurge: 'Splurge bottle',
  tierHalf: 'Half-bottle',
  askValue: 'Something easy on the check with the {dish}?',
  askClassic: 'What bottle would you open with the {dish}?',
  askSplurge: 'We\'re celebrating. What bottle should we have with the {dish}?',
  askHalf: 'Just a half bottle with the {dish}?',
  askFirst: 'What would you pour with the {dish}?',
  askRegion: 'What do you pour from {region}?',
  qGrape: 'Which grape makes this wine?<br>{wine}',
  qPlace: 'Where is this wine from?<br>{wine}',
  qLevel: 'Where does this wine sit on our list?<br>{wine}',
  qNeighbour: 'In its section, which bottle is a step up from this one?<br>{wine}',
  qAsk: 'A guest asks this. Which wine is it about?<br>{ask}',
  expGrape: '{wine}: {ans}.',
  expPlace: '{wine}: {ans}.',
  expLevel: '{wine}: {ans}.',
  expNeighbour: 'A step up from the {wine}: {ans}.',
  expAsk: 'The question is about the {ans}.',
  lvGlass: 'By the glass',
  lvUnder: 'A bottle under $100',
  lvMid: 'A bottle from $100 to $200',
  lvOver: 'A bottle over $200',
  guestLabel: 'Which guests',
  guestAll: 'Every guest',
  guestWine: 'Wine',
  guestFood: 'Food',
  guestBar: 'Bar'
};
function v65W(key, vars) {
  var s = Object.prototype.hasOwnProperty.call(V65_WORDS, key) ? V65_WORDS[key] : key;
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v65Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v65Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v65IsObj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
function v65Str(s) { return typeof s === 'string' ? s.trim() : ''; }
function v65Doc() { try { return (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') ? document : null; } catch (e) { return null; } }
function v65House() { try { return (typeof v28House === 'function') ? v28House() : null; } catch (e) { return null; } }
function v65KV(x, k) { var f = x ? x[k] : null; return (f && typeof f === 'object' && f.by === 'person') ? f.value : null; }
function v65Past(x) { try { return (typeof v60IsPast === 'function') ? !!v60IsPast(x) : /^\s*Past /.test(String(x && x.section || '')); } catch (e) { return false; } }
function v65Wines(h) { return (h && Array.isArray(h.wines) ? h.wines : []).filter(function (w) { return w && w.id && !v65Past(w); }); }
function v65Dishes(h) { return (h && Array.isArray(h.dishes) ? h.dishes : []).filter(function (d) { return d && d.id && !v65Past(d); }); }
function v65ById(list) { var o = {}; list.forEach(function (x) { o[x.id] = x; }); return o; }
function v65Today() { try { return (typeof v62Day === 'function') ? v62Day() : new Date().toISOString().slice(0, 10); } catch (e) { return ''; } }
function v65Plus(days) {
  var d = new Date();
  d.setDate(d.getDate() + days);
  var p = function (n) { return (n < 10 ? '0' : '') + n; };
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
}
var V65_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function v65Day(s) {
  var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || ''));
  return m ? Number(m[3]) + ' ' + V65_MONTHS[Number(m[2])-1] + ' ' + m[1] : '';
}
function v65Save() { try { if (typeof stSave === 'function') stSave(); } catch (e) { } }
function v65Store(k) {
  if (typeof ST === 'undefined' || !ST) return {};
  if (!v65IsObj(ST[k])) ST[k] = {};
  return ST[k];
}
(function () {
  try { if (typeof ST_DEFAULTS !== 'undefined' && ST_DEFAULTS) ['hsrs', 'hmarks', 'hnote'].forEach(function (k) { if (!v65Own(ST_DEFAULTS, k)) ST_DEFAULTS[k] = {}; }); } catch (e) { }
  try { if (typeof ST !== 'undefined' && ST) ['hsrs', 'hmarks', 'hnote'].forEach(function (k) { if (!v65IsObj(ST[k])) ST[k] = {}; }); } catch (e) { }
})();

/* =========== 1. the house schedule =========== */

var V65_RUNGS = [1, 3, 7, 14];
var V65_SPREAD = 14;
var V65_IN = 0;
function v65LiveIds() { var o = {}; v65Wines(v65House()).forEach(function (w) { o[w.id] = 1; }); return o; }
/* The wine a house key names: h-<wine id>-..., under any rank prefix. */
function v65WineOfKey(k) {
  var bare = String(k || '');
  if (bare.indexOf('|') > -1) bare = bare.slice(bare.indexOf('|') + 1);
  var m = /^h-(w-[a-z0-9]{8})-/.exec(bare);
  return m ? m[1] : '';
}
/* Every wine's records: the longest streak of its keys, and whether it has any. */
function v65Records() {
  var q = (typeof ST !== 'undefined' && ST && v65IsObj(ST.q)) ? ST.q : {};
  var out = {};
  Object.keys(q).forEach(function (k) {
    var id = v65WineOfKey(k);
    if (!id) return;
    var r = q[k] || {};
    if ((Number(r.c) || 0) + (Number(r.w) || 0) <= 0) return;
    var o = out[id] || (out[id] = { s: 0 });
    o.s = Math.max(o.s, Number(r.s) || 0);
  });
  return out;
}
/* The seed: every live wine with records and no entry, the weakest first, spread over a fortnight. A screen reads
   the seed through v65Plan and writes nothing; only a record, or a mark he gives, keeps it in ST.hsrs. */
function v65SeedInto(o) {
  var live = v65LiveIds(), rec = v65Records();
  var fresh = Object.keys(rec).filter(function (id) { return live[id] && !v65Own(o, id); });
  if (!fresh.length) return 0;
  fresh.sort(function (a, b) { return rec[a].s-rec[b].s || (a < b ? -1 : a > b ? 1 : 0); });
  var t = v65Today();
  fresh.forEach(function (id, i) {
    var off = Math.floor(i * V65_SPREAD / fresh.length);
    o[id] = { r: Math.min(V65_RUNGS.length-1, rec[id].s), due: v65Plus(off), day: t, seed: 1 };
  });
  return fresh.length;
}
function v65Seed() {
  if (typeof ST === 'undefined' || !ST) return 0;
  var n = v65SeedInto(v65Store('hsrs'));
  if (n) v65Save();
  return n;
}
function v65Plan() {
  var src = (typeof ST !== 'undefined' && ST && v65IsObj(ST.hsrs)) ? ST.hsrs : {}, o = {};
  Object.keys(src).forEach(function (k) { o[k] = src[k]; });
  v65SeedInto(o);
  return o;
}
function v65Step(id, ok) {
  if (typeof ST === 'undefined' || !ST || !id) return null;
  var o = v65Store('hsrs');
  var r = v65IsObj(o[id]) ? o[id] : { r: 0 };
  var rung = Number(r.r);
  if (!(rung >= 0)) rung = 0;
  rung = ok ? Math.min(V65_RUNGS.length-1, rung + 1) : 0;
  o[id] = { r: rung, due: v65Plus(ok ? V65_RUNGS[rung] : 1), day: v65Today() };
  return o[id];
}
/* The seed runs before a record is written, so the record steps its wine once, from where it stood. */
function v65Record(key, ok) {
  var id = v65WineOfKey(key);
  if (!id || !v65LiveIds()[id]) return;
  v65Step(id, !!ok);
  v65Save();
}
if (typeof v27RecordHouse === 'function') {
  var _v65RecordHouse = v27RecordHouse;
  v27RecordHouse = function (id, cat, name, ok) {
    try { v65Seed(); } catch (e) { }
    V65_IN++;
    var out;
    try { out = _v65RecordHouse.apply(this, arguments); } finally { V65_IN -= 1; }
    try { if (out) v65Record(out, ok); } catch (e) { }
    return out;
  };
}
if (typeof statRecord === 'function') {
  var _v65StatRecord = statRecord;
  statRecord = function (q, ok) {
    try { if (!V65_IN && q && typeof q.id === 'string' && q.id.indexOf('h-') === 0) v65Seed(); } catch (e) { }
    var out = _v65StatRecord.apply(this, arguments);
    try { if (!V65_IN && q && typeof q.id === 'string' && q.id.indexOf('h-') === 0) v65Record(q.id, ok); } catch (e) { }
    return out;
  };
}
/* The day's state of a wine: due, new on the list, or due later. */
function v65State(id, plan) {
  var o = plan || ((typeof ST !== 'undefined' && ST && v65IsObj(ST.hsrs)) ? ST.hsrs : {});
  var r = o[id];
  if (!v65IsObj(r)) return v65Records()[id] ? { kind: 'due', due: v65Today() } : { kind: 'new' };
  return String(r.due || '') <= v65Today() ? { kind: 'due', due: r.due } : { kind: 'later', due: r.due };
}
/* The wines due today, of the present list only, the earliest and the lowest rung first. */
function v65Due() {
  var o = v65Plan(), live = v65LiveIds(), t = v65Today();
  return Object.keys(o).filter(function (id) { return live[id] && v65IsObj(o[id]) && String(o[id].due || '') <= t; })
    .sort(function (a, b) { return String(o[a].due) < String(o[b].due) ? -1 : String(o[a].due) > String(o[b].due) ? 1 : (Number(o[a].r)-Number(o[b].r)) || (a < b ? -1 : 1); });
}
function v65New() {
  var o = v65Store('hsrs'), rec = v65Records();
  return v65Wines(v65House()).filter(function (w) { return !v65Own(o, w.id) && !rec[w.id]; }).map(function (w) { return w.id; });
}
/* The backup's import joins the schedule, the marks and the notes, as codex63 joins ST.xsrs. */
if (typeof mergeStats === 'function') {
  var _v65Merge = mergeStats;
  mergeStats = function (inc) {
    var err = _v65Merge.apply(this, arguments);
    try {
      if (inc && v65IsObj(inc.stats) && typeof v63Join === 'function') {
        var any = false;
        ['hsrs', 'hmarks', 'hnote'].forEach(function (k) {
          if (!v65IsObj(inc.stats[k])) return;
          ST[k] = v63Join(v65IsObj(ST[k]) ? ST[k] : {}, inc.stats[k]);
          any = true;
        });
        if (any) v65Save();
      }
    } catch (e) { }
    return err;
  };
}

/* =========== 2. before service =========== */

function v65MealNames(h) {
  var names = [];
  (h && Array.isArray(h.meals) ? h.meals : []).forEach(function (m) {
    var n = typeof m === 'string' ? m : (m && m.name);
    if (typeof n === 'string' && n && names.indexOf(n) < 0) names.push(n);
  });
  return names.filter(function (n) { return v65Object(v65MealPours(h, n)).length > 0; });
}
function v65Object(o) { return Object.keys(o || {}); }
function v65Meal(h) {
  var names = v65MealNames(h);
  var m = '';
  try { m = (typeof v28Meal === 'function') ? v28Meal(names) : ''; } catch (e) { m = ''; }
  if (m) return m;
  return names.indexOf('Dinner') >= 0 ? 'Dinner' : (names[0] || '');
}
function v65InMeal(x, meal) { return !!x && Array.isArray(x.meals) && x.meals.indexOf(meal) >= 0; }
function v65MealDishes(h, meal) {
  var tasting = {};
  (h && Array.isArray(h.tastings) ? h.tastings : []).forEach(function (t) {
    if (!t || t.meal !== meal) return;
    (Array.isArray(t.courses) ? t.courses : []).forEach(function (c) { (c && Array.isArray(c.dishIds) ? c.dishIds : []).forEach(function (id) { tasting[id] = 1; }); });
  });
  return v65Dishes(h).filter(function (d) { return v65InMeal(d, meal) || tasting[d.id]; });
}
/* The meal's pours: its glasses, the first pick and second choice of its served dishes, its tasting's pours; the present list only. */
function v65MealPours(h, meal) {
  var live = v65ById(v65Wines(h)), out = {};
  var add = function (id) { if (id && live[id]) out[id] = 1; };
  v65Wines(h).forEach(function (w) { if (v65Str(w.glass) && v65InMeal(w, meal)) add(w.id); });
  v65MealDishes(h, meal).forEach(function (d) { var p = v65KV(d, 'pairing'); if (p) { add(p.wineId); add(p.secondId); } });
  (h && Array.isArray(h.tastings) ? h.tastings : []).forEach(function (t) {
    if (t && t.meal === meal) (Array.isArray(t.courses) ? t.courses : []).forEach(function (c) { if (c) add(c.pourId); });
  });
  return out;
}
/* Five pours aloud: the meal's pours due today, then new on the list, then the rest by their day. */
function v65Pours(h, meal) {
  var pours = v65MealPours(h, meal);
  var ids = v65Object(pours);
  var o = v65Plan();
  var rank = function (id) { var s = v65State(id, o); return s.kind === 'due' ? 0 : s.kind === 'new' ? 1 : 2; };
  var day = function (id) { return v65IsObj(o[id]) ? String(o[id].due || '') : ''; };
  var seed = v65Today();
  var mix = function (id) { var n = 0, s = id + seed; for (var i = 0; i < s.length; i++) n = (n * 31 + s.charCodeAt(i)) % 9973; return n; };
  ids.sort(function (a, b) { return rank(a)-rank(b) || (day(a) < day(b) ? -1 : day(a) > day(b) ? 1 : 0) || mix(a)-mix(b); });
  return ids.slice(0, 5);
}
/* The checks: open lineup questions that touch the meal, his own call first, then the wine director's; twelve at most. */
function v65Checks(h, meal) {
  var touch = v65MealPours(h, meal);
  v65MealDishes(h, meal).forEach(function (d) { touch[d.id] = 1; });
  var mine = [], dir = [];
  (h && Array.isArray(h.askAtLineup) ? h.askAtLineup : []).forEach(function (a) {
    if (!a || !a.id || a.answer || !v65Str(a.question)) return;
    var who = v65Str(typeof a.askWhom === 'string' ? a.askWhom : (a.askWhom && a.askWhom.value));
    if (who !== 'sommelier' && who !== 'manager') return;
    if (!(Array.isArray(a.itemIds) ? a.itemIds : []).some(function (id) { return touch[id]; })) return;
    (who === 'sommelier' ? mine : dir).push({ id: a.id, q: a.question, who: who });
  });
  return mine.concat(dir).slice(0, 12);
}
function v65Pick(list, salt) {
  if (!list.length) return null;
  var s = v65Today() + salt, n = 0;
  for (var i = 0; i < s.length; i++) n = (n * 31 + s.charCodeAt(i)) % 9973;
  return list[n % list.length];
}
function v65Dish(h, meal) {
  return v65Pick(v65MealDishes(h, meal).filter(function (d) { var p = v65KV(d, 'pairing'); return !!(p && p.wineId); }), 'dish');
}
function v65Guest(h, meal) {
  var touch = v65MealPours(h, meal);
  v65MealDishes(h, meal).forEach(function (d) { touch[d.id] = 1; });
  var deck = [];
  try { deck = (typeof v27GuestDeck === 'function') ? v27GuestDeck(h) : []; } catch (e) { deck = []; }
  var full = v65ById((h && Array.isArray(h.scenarios) ? h.scenarios : []).filter(function (s) { return s && s.id; }));
  return v65Pick(deck.filter(function (c) { var s = full[c.id]; return !c.mix && s && (s.itemIds || []).some(function (id) { return touch[id]; }); }), 'guest');
}
function v65Notes() { return v65Store('hnote'); }
function v65Said(id) {
  var m = v65Store('hmarks')['say:' + id], t = v65Today();
  if (v65IsObj(m) && m.day === t) return true;
  var q = (typeof ST !== 'undefined' && ST && v65IsObj(ST.q)) ? ST.q : {};
  var o = (typeof ST !== 'undefined' && ST && v65IsObj(ST.hsrs)) ? ST.hsrs[id] : null;
  return !!(v65IsObj(o) && o.day === t && Object.keys(q).some(function (k) { return k.indexOf('h-' + id + '-say-') >= 0; }));
}
function v65StateWord(id) {
  var s = v65State(id);
  return s.kind === 'due' ? v65W('stDue') : s.kind === 'new' ? v65W('stNew') : v65W('stLater', { day: v65Day(s.due) });
}
function v65BeforeHtml() {
  var h = v65House();
  if (!h) return '';
  var meal = v65Meal(h), byId = v65ById(v65Wines(h));
  var html = '<section class="v65-before" id="v65-before" aria-labelledby="v65-before-h"><h3 id="v65-before-h">' + v65Esc(v65W('before')) + '</h3>'
    + '<p class="v65-soft">' + v65Esc(v65W('beforeLead')) + '</p>';
  html += '<div class="v65-chips" role="group" aria-label="' + v65Esc(v65W('mealLabel')) + '">' + v65MealNames(h).map(function (n) {
    return '<button type="button" class="v65-chip" data-v65="meal" data-v="' + v65Esc(n) + '" aria-pressed="' + (n === meal ? 'true' : 'false') + '">' + v65Esc(n) + '</button>';
  }).join('') + '</div><p class="v65-meal" id="v65-meal">' + v65Esc(v65W('mealSet', { meal: meal })) + '</p>';
  var checks = v65Checks(h, meal), notes = v65Notes();
  html += '<h4 class="v65-label">' + v65Esc(v65W('checks')) + '</h4>';
  if (!checks.length) html += '<p class="v65-soft">' + v65Esc(v65W('checksNone')) + '</p>';
  else html += '<ol class="v65-checks" id="v65-checks">' + checks.map(function (c) {
    var n = notes[c.id];
    return '<li data-id="' + v65Esc(c.id) + '"><p class="v65-who">' + v65Esc(v65W(c.who === 'sommelier' ? 'yours' : 'director')) + '</p><p class="v65-q">' + v65Esc(c.q) + '</p>'
      + (v65IsObj(n) && v65Str(n.text) ? '<p class="v65-note">' + v65Esc(v65W('noted', { day: v65Day(n.day), text: n.text })) + '</p>' : '')
      + '<label class="v65-soft" for="v65-n-' + v65Esc(c.id) + '">' + v65Esc(v65W('noteLabel')) + '</label>'
      + '<div class="v65-noterow"><input class="sainput" id="v65-n-' + v65Esc(c.id) + '" type="text" value="' + v65Esc(v65IsObj(n) ? n.text : '') + '">'
      + '<button type="button" class="btn small ghost" data-v65="note" data-id="' + v65Esc(c.id) + '">' + v65Esc(v65W('noteSave')) + '</button></div></li>';
  }).join('') + '</ol>';
  var pours = v65Pours(h, meal);
  html += '<h4 class="v65-label">' + v65Esc(v65W('pours')) + '</h4>';
  if (!pours.length) html += '<p class="v65-soft">' + v65Esc(v65W('poursNone')) + '</p>';
  else html += '<ol class="v65-pours" id="v65-pours">' + pours.map(function (id) {
    var w = byId[id], l = v65KV(w, 'lines') || {};
    return '<li data-id="' + v65Esc(id) + '"><span class="v65-name">' + v65Esc(w.name) + '</span> <span class="v65-state">' + v65Esc(v65StateWord(id)) + '</span>'
      + (v65Str(l.s10) ? '<details class="v65-ten"><summary>' + v65Esc(v65W('theTen')) + '</summary><p>' + v65Esc(l.s10) + '</p></details>' : '')
      + '<button type="button" class="btn small ghost" data-v65="say" data-id="' + v65Esc(id) + '">' + v65Esc(v65W('sayIt')) + '</button></li>';
  }).join('') + '</ol>';
  var d = v65Dish(h, meal), dp = d ? v65KV(d, 'pairing') : null, dw = dp ? byId[dp.wineId] : null;
  if (d) {
    html += '<h4 class="v65-label">' + v65Esc(v65W('dish')) + '</h4><p id="v65-dish" data-id="' + v65Esc(d.id) + '"><span class="v65-name">' + v65Esc(d.name) + '</span>'
      + (dw ? '<br><span class="v65-soft">' + v65Esc(v65W('dishGlass', { wine: dw.name })) + '</span>' : '') + '</p>'
      + '<button type="button" class="btn small ghost" data-v65="dish" data-id="' + v65Esc(d.id) + '">' + v65Esc(v65W('dishOpen')) + '</button>';
  }
  var g = v65Guest(h, meal);
  if (g) {
    html += '<h4 class="v65-label">' + v65Esc(v65W('guest')) + '</h4><p id="v65-guest" data-id="' + v65Esc(g.id) + '" class="v65-q">' + v65Esc(g.guest) + '</p>'
      + '<button type="button" class="btn small ghost" data-v65="guest" data-id="' + v65Esc(g.id) + '">' + v65Esc(v65W('guestOpen')) + '</button>';
  }
  var open = checks.filter(function (c) { return !(v65IsObj(notes[c.id]) && v65Str(notes[c.id].text)); }).length;
  var again = pours.filter(function (id) { return !v65Said(id); }).map(function (id) { return byId[id].name; });
  html += '<h4 class="v65-label">' + v65Esc(v65W('carry')) + '</h4><ul class="v65-carry" id="v65-carry">'
    + (checks.length ? '<li>' + v65Esc(open ? (open === 1 ? v65W('carryOne') : v65W('carryChecks', { n: open })) : v65W('carryAsked')) + '</li>' : '')
    + '<li>' + v65Esc(again.length ? v65W('carryPours', { names: again.join('; ') }) : v65W('carryPoursNone')) + '</li>'
    + (d && dw ? '<li>' + v65Esc(v65W('carryGlass', { dish: d.name, wine: dw.name })) + '</li>' : '') + '</ul></section>';
  return html;
}
function v65HomeHtml() {
  var h = v65House();
  if (!h) return '';
  var meal = v65Meal(h), n = v65Checks(h, meal).length;
  var line = n ? (n === 1 ? v65W('homeLineOne', { meal: meal }) : v65W('homeLine', { meal: meal, n: n })) : v65W('homeLineNone', { meal: meal });
  return '<p class="v62-before-line v65-home" id="v65-home">' + v65Esc(line) + '</p>'
    + '<button type="button" class="btn small gold v65-homeopen" data-v65="open">' + v65Esc(v65W('homeOpen')) + '</button>';
}
if (typeof v62TodayHtml === 'function') {
  var _v65TodayHtml = v62TodayHtml;
  v62TodayHtml = function () {
    var html = _v65TodayHtml.apply(this, arguments);
    try {
      if (typeof html === 'string' && html.indexOf('<div class="v62-doors">') > 0) {
        var add = v65HomeHtml();
        if (add) html = html.replace('<div class="v62-doors">', add + '<div class="v62-doors">');
      }
    } catch (e) { }
    return html;
  };
}

/* =========== 6. Rehearse: nine doors in view =========== */

function v65CardsLine() {
  var due = v65Due().length, fresh = v65New().length;
  if (due) return v65W('cardsLine', { due: due, fresh: fresh });
  return fresh ? v65W('cardsNone', { fresh: fresh }) : v65W('cardsRest');
}
function v65Row(act, name, line, extra) {
  return '<li><button type="button" class="v25row" data-v65="' + act + '"><span class="v25row-name">' + v65Esc(name) + '</span>'
    + (line ? '<span class="v25row-line">' + v65Esc(line) + '</span>' : '') + '</button>' + (extra || '') + '</li>';
}
function v65PairChips() {
  return '<div class="v65-chips" role="group" aria-label="' + v65Esc(v65W('pairLabel')) + '">'
    + [['wine', 'pairWine'], ['zero', 'pairZero'], ['both', 'pairBoth']].map(function (x) {
      return '<button type="button" class="v65-chip" data-v65="pair" data-v="' + x[0] + '">' + v65Esc(v65W(x[1])) + '</button>';
    }).join('') + '</div>';
}
function v65Rehearse(html) {
  var doc = v65Doc();
  if (!doc || !v65House()) return html;
  var box = doc.createElement('div');
  box.innerHTML = html;
  var li = function (sel) { var b = box.querySelector(sel); return b ? b.closest('li') : null; };
  var take = function (sel) { var x = li(sel); if (x && x.parentNode) x.parentNode.removeChild(x); return x; };
  var keep = function (key) { return box.querySelector('details[data-v48-keep="' + key + '"]'); };
  var entry = box.querySelector('section.v51-entry');
  var quiz = take('[data-v32="drilllist"]'), say = take('[data-go="housesay"]'), recite = take('[data-go="houserecite"]');
  var guest = take('[data-go="houseguest"]'), pair = take('[data-go="housepair"]');
  var list = take('[data-deck="list"]'), daily = take('[data-deck="cellar-compass"]');
  var browse = take('[data-v48-route="brennans"]');
  var focused = keep('focused-rounds'), hands = keep('hands-on');
  var out = '';
  if (entry) out += entry.outerHTML;
  out += v65BeforeHtml();
  var rows = v65Row('cards', v65W('cards'), v65CardsLine());
  [quiz, say, recite, guest].forEach(function (x) { if (x) rows += x.outerHTML; });
  if (pair) { pair.insertAdjacentHTML('beforeend', v65PairChips()); rows += pair.outerHTML; }
  if (focused) {
    var body = focused.querySelector('.v48-disclosure-body');
    var extra = [list, daily].filter(Boolean).map(function (x) { return x.outerHTML; }).join('');
    if (body && extra) body.insertAdjacentHTML('afterbegin', '<ul class="v25rows v32rows">' + extra + '</ul>');
    ['v54-own', 'v53-producers', 'v53-components'].forEach(function (k) {
      var d = keep(k), b2 = d ? d.querySelector('.v48-disclosure-body') : null;
      if (!d || !b2 || !body) return;
      var s = d.querySelector('summary > span');
      body.insertAdjacentHTML('beforeend', '<h4 class="v65-label">' + v65Esc(s ? s.textContent : '') + '</h4>' + b2.innerHTML);
    });
    var sum = focused.querySelector('summary');
    if (sum) sum.innerHTML = '<span>' + v65Esc(v65W('focused')) + '</span><span class="v48-summary-line">' + v65Esc(v65W('focusedLine')) + '</span>';
    rows += '<li class="v65-fold">' + focused.outerHTML + '</li>';
  }
  if (hands) rows += '<li class="v65-fold">' + hands.outerHTML + '</li>';
  if (browse) rows += browse.outerHTML;
  return out + '<ul class="v25rows v32rows v65-doors" id="v65-doors">' + rows + '</ul>';
}
if (typeof v48RehearsalHtml === 'function') {
  var _v65RehearsalHtml = v48RehearsalHtml;
  v48RehearsalHtml = function () {
    var html = _v65RehearsalHtml.apply(this, arguments);
    try { if (typeof html === 'string') return v65Rehearse(html); } catch (e) { }
    return html;
  };
}
function v65StartCards() {
  var ids = v65Due().slice(0, 20);
  if (!ids.length) ids = v65New().slice(0, 10);
  if (ids.length && typeof v32HouseCards === 'function' && typeof v32StartRun === 'function') {
    var cards = v32HouseCards(ids);
    if (cards.length) return v32StartRun('due', { cards: cards, keepOrder: true, push: true });
  }
  if (typeof v32OpenDeck === 'function') { v32OpenDeck('list'); return true; }
  return false;
}

/* =========== 5. Pair the menu, Quiz our wine list, Guest at the table =========== */

function v65StartPair(mode) {
  var qs = [];
  try { qs = (typeof v27PairQuestions === 'function') ? v27PairQuestions() : []; } catch (e) { qs = []; }
  qs = qs.filter(function (q) {
    var zero = /-zeroProofFor$/.test(q.id || '');
    return mode === 'both' ? true : (mode === 'zero' ? zero : !zero);
  });
  if (!qs.length) return false;
  qs = (typeof shuffle === 'function') ? shuffle(qs.slice()) : qs.slice();
  qs = qs.slice(0, 10).map(function (q) {
    var c = {};
    Object.keys(q).forEach(function (k) { c[k] = q[k]; });
    if (typeof c._v49reading === 'string') c._v49reading = c._v49reading.replace('<details class="v49-learn">', '<details class="v49-learn" open>');
    return c;
  });
  if (typeof stopTimer === 'function') stopTimer();
  S.mode = 'drill'; S.section = (typeof V27_PAIR_SECTION !== 'undefined') ? V27_PAIR_SECTION : 'Pair the menu';
  S.pool = qs; S.idx = 0; S.correct = 0; S.results = [];
  if (typeof resetQ === 'function') resetQ();
  S.view = 'quiz';
  if (typeof v32Push === 'function') v32Push(function () { render(); }); else render();
  return true;
}
function v65Money(s) { var m = /\$\s*([0-9][0-9,]*(?:\.[0-9]+)?)/.exec(String(s || '')); return m ? Number(m[1].replace(/,/g, '')) : 0; }
function v65Level(w) {
  if (v65Str(w.glass)) return 'lvGlass';
  var p = (Array.isArray(w.prices) ? w.prices : []).map(function (x) { return x && v65Str(x.printed); }).filter(Boolean);
  var n = v65Money(p.length ? p[0] : w.price);
  if (!n) return '';
  return n < 100 ? 'lvUnder' : (n <= 200 ? 'lvMid' : 'lvOver');
}
function v65Grapes(w) {
  var g = Array.isArray(w.grapes) ? w.grapes : (w.grapes && Array.isArray(w.grapes.value) ? w.grapes.value : []);
  return g.filter(function (x) { return typeof x === 'string' && x.trim(); }).slice(0, 2).join(' and ');
}
function v65Opts(ans, pool, n) {
  var seen = {}, out = [];
  seen[ans] = 1;
  var p = (typeof shuffle === 'function') ? shuffle(pool.slice()) : pool.slice();
  p.forEach(function (x) { if (x && !seen[x] && out.length < n) { seen[x] = 1; out.push(x); } });
  if (out.length < n) return null;
  var opts = out.concat([ans]);
  opts = (typeof shuffle === 'function') ? shuffle(opts) : opts;
  return { opts: opts, a: opts.indexOf(ans) };
}
/* The quiz's own questions, one wine of the present list at a time. */
function v65QuizQs(section) {
  var h = v65House();
  var wines = v65Wines(h);
  var cat = (typeof V27_CELLAR_SECTION !== 'undefined') ? V27_CELLAR_SECTION : 'Our List';
  var grapes = wines.map(v65Grapes).filter(Boolean), places = wines.map(function (w) { return v65Str(w.region); }).filter(Boolean);
  var levels = ['lvGlass', 'lvUnder', 'lvMid', 'lvOver'].map(function (k) { return v65W(k); });
  var out = [];
  var push = function (w, kind, q, ans, pool, exp) {
    var o = v65Opts(ans, pool, 3);
    if (!o) return;
    out.push({ id: 'h-' + w.id + '-' + kind, cat: cat, q: q, opts: o.opts, a: o.a, exp: v65Esc(exp) });
  };
  wines.forEach(function (w) {
    if (section && v65Str(w.section) !== section) return;
    var name = v65Esc(w.name), g = v65Grapes(w), pl = v65Str(w.region), lv = v65Level(w);
    if (g) push(w, 'grape', v65W('qGrape', { wine: name }), g, grapes, v65W('expGrape', { wine: w.name, ans: g }));
    if (pl) push(w, 'place', v65W('qPlace', { wine: name }), pl, places, v65W('expPlace', { wine: w.name, ans: pl }));
    if (lv) push(w, 'level', v65W('qLevel', { wine: name }), v65W(lv), levels, v65W('expLevel', { wine: w.name, ans: v65W(lv) }));
    var same = wines.filter(function (x) { return x.section === w.section && x.id !== w.id; }).map(function (x) { return x.name; });
    try {
      var nb = (typeof v64Neighbours === 'function') ? v64Neighbours(h, w) : null;
      var up = nb && nb.up ? (typeof nb.up === 'string' ? nb.up : nb.up.id) : '';
      var upw = null;
      wines.forEach(function (x) { if (x.id === up) upw = x; });
      if (upw) push(w, 'neighbour', v65W('qNeighbour', { wine: name }), upw.name, same.filter(function (n) { return n !== upw.name; }), v65W('expNeighbour', { wine: w.name, ans: upw.name }));
    } catch (e) { }
    try {
      var ask = (typeof v64TheyAsk === 'function') ? v64TheyAsk(w) : null;
      var said = (typeof v64Fold === 'function') ? v64Fold(ask && ask.q) : '';
      var prod = (typeof v64Fold === 'function') ? v64Fold(w.producer || '') : '';
      if (ask && ask.q && !(prod && said.indexOf(prod) >= 0)) push(w, 'ask', v65W('qAsk', { ask: v65Esc(ask.q) }), w.name, same.length >= 3 ? same : wines.map(function (x) { return x.name; }), v65W('expAsk', { ans: w.name }));
    } catch (e) { }
  });
  return out;
}
/* The round: the schedule's wines first, then the rest, at the drill's length. */
function v65QuizRound(section) {
  var qs = v65QuizQs(section);
  if (!qs.length) return qs;
  var due = {};
  v65Due().forEach(function (id) { due[id] = 1; });
  var a = [], b = [];
  qs.forEach(function (q) { (due[v65WineOfKey(q.id)] ? a : b).push(q); });
  var mix = function (x) { return (typeof shuffle === 'function') ? shuffle(x) : x; };
  return mix(a).concat(mix(b));
}
if (typeof v28DrillQs === 'function') {
  var _v65DrillQs = v28DrillQs;
  v28DrillQs = function (section) {
    try {
      var qs = v65QuizRound(String(section || ''));
      if (qs.length) {
        var cut = (typeof cellarDrillLen === 'function') ? cellarDrillLen() : 15;
        return section ? qs : qs.slice(0, cut || 15);
      }
    } catch (e) { }
    return _v65DrillQs.apply(this, arguments);
  };
}
/* Guest at the table: the chips. */
function v65GuestKinds(h, card) {
  var ids = [];
  if (card.mix) {
    (h && Array.isArray(h.mixUps) ? h.mixUps : []).forEach(function (m) { if (m && m.id === card.id) ids = [m.aId, m.bId]; });
  } else {
    (h && Array.isArray(h.scenarios) ? h.scenarios : []).forEach(function (s) { if (s && s.id === card.id) ids = s.itemIds || []; });
  }
  var k = { wine: false, food: false, bar: false };
  ids.forEach(function (id) { id = String(id || ''); if (id.indexOf('w-') === 0) k.wine = true; if (id.indexOf('d-') === 0) k.food = true; if (id.indexOf('b-') === 0) k.bar = true; });
  return k;
}
if (typeof v27DealGuests === 'function') {
  var _v65DealGuests = v27DealGuests;
  v27DealGuests = function (h) {
    var deck = _v65DealGuests.apply(this, arguments);
    try {
      var want = (typeof S !== 'undefined' && S) ? S._v65guest : '';
      if (want && Array.isArray(deck)) {
        var kept = deck.filter(function (c) { return v65GuestKinds(h, c)[want]; });
        if (kept.length) return kept;
      }
    } catch (e) { }
    return deck;
  };
}

/* =========== 3. Say the pour =========== */

var V65_SCOPES = ['', 'glass', 'tastings', 'ladder', 'section', 'notyet', 'practice'];
function v65TastingIds(h) {
  var o = {};
  (h && Array.isArray(h.tastings) ? h.tastings : []).forEach(function (t) { (t && Array.isArray(t.courses) ? t.courses : []).forEach(function (c) { if (c && c.pourId) o[c.pourId] = 1; }); });
  return o;
}
function v65LadderIds(h) {
  var o = {};
  v65Dishes(h).forEach(function (d) {
    var p = v65KV(d, 'pairing');
    if (!p || !p.wineId) return;
    o[p.wineId] = 1;
    if (p.secondId) o[p.secondId] = 1;
    var b = p.bottles || {};
    ['value', 'classic', 'splurge', 'half'].forEach(function (t) { if (b[t] && b[t].wineId) o[b[t].wineId] = 1; });
  });
  return o;
}
function v65SayRec(id) {
  var q = (typeof ST !== 'undefined' && ST && v65IsObj(ST.q)) ? ST.q : {};
  var out = { any: false, again: false };
  Object.keys(q).forEach(function (k) {
    var bare = k.indexOf('|') > -1 ? k.slice(k.indexOf('|') + 1) : k;
    if (bare.indexOf('h-' + id + '-say-') !== 0) return;
    var r = q[k] || {};
    if ((Number(r.c) || 0) + (Number(r.w) || 0) > 0) out.any = true;
    if ((Number(r.w) || 0) > 0 && !(Number(r.s) || 0)) out.again = true;
  });
  var m = v65Store('hmarks')['say:' + id];
  if (v65IsObj(m)) { out.any = true; if (m.last === 'again') out.again = true; }
  return out;
}
function v65InScope(scope, x, h, sets) {
  var w = sets.byId[x.id];
  if (scope === 'glass') return !!(w && v65Str(w.glass));
  if (scope === 'tastings') return !!sets.tastings[x.id];
  if (scope === 'ladder') return !!sets.ladder[x.id];
  if (scope === 'section') return !!(S._v65sec && (x.section || (w && w.section)) === S._v65sec);
  if (scope === 'notyet') return !v65SayRec(x.id).any;
  if (scope === 'practice') return v65SayRec(x.id).again;
  return true;
}
function v65Sets(h) { return { byId: v65ById(v65Wines(h)), tastings: v65TastingIds(h), ladder: v65LadderIds(h) }; }
var V65_SAYALL = null;
if (typeof v27SayItems === 'function') {
  var _v65SayItems = v27SayItems;
  v27SayItems = function () {
    var items = _v65SayItems.apply(this, arguments);
    try {
      V65_SAYALL = items;
      var scope = (typeof S !== 'undefined' && S) ? (S._v65scope || '') : '';
      if (scope && Array.isArray(items)) {
        var h = v65House(), sets = v65Sets(h);
        var kept = items.filter(function (x) { return x && v65InScope(scope, x, h, sets); });
        if (kept.length) return kept;
      }
    } catch (e) { }
    return items;
  };
}
function v65ScopeCounts() {
  var h = v65House(), sets = v65Sets(h);
  var all = [];
  var was = S._v65scope;
  S._v65scope = '';
  try { all = v27SayItems() || []; } catch (e) { all = []; }
  S._v65scope = was;
  var n = {};
  V65_SCOPES.forEach(function (s) { n[s] = all.filter(function (x) { return v65InScope(s, x, h, sets); }).length; });
  var secs = [];
  all.forEach(function (x) { var s = x.section || (sets.byId[x.id] ? sets.byId[x.id].section : ''); if (s && secs.indexOf(s) < 0) secs.push(s); });
  return { n: n, sections: secs };
}
var V65_SCOPE_WORD = { '': 'scopeAll', glass: 'scopeGlass', tastings: 'scopeTastings', ladder: 'scopeLadder', notyet: 'scopeNotYet', practice: 'scopePractice' };
function v65ScopeHtml() {
  var c = v65ScopeCounts(), on = S._v65scope || '';
  var html = '<div class="v65-scopes" id="v65-scopes"><p class="v65-label">' + v65Esc(v65W('scopeLabel')) + '</p><div class="v65-chips">';
  V65_SCOPES.forEach(function (s) {
    if (s === 'section') return;
    html += '<button type="button" class="v65-chip" data-v65="scope" data-v="' + s + '" aria-pressed="' + (on === s ? 'true' : 'false') + '"' + (c.n[s] ? '' : ' disabled') + '>' + v65Esc(v65W(V65_SCOPE_WORD[s], { n: c.n[s] })) + '</button>';
  });
  html += '</div><label class="v65-soft" for="v65-sec">' + v65Esc(v65W('sectionPick')) + '</label><select class="sainput" id="v65-sec" data-v65sel="sec"><option value="">' + v65Esc(v65W('scopeSection')) + '</option>'
    + c.sections.map(function (s) { return '<option value="' + v65Esc(s) + '"' + (on === 'section' && S._v65sec === s ? ' selected' : '') + '>' + v65Esc(s) + '</option>'; }).join('') + '</select></div>';
  return html;
}
var V65_SECS = { s10: 10, s20: 20, s45: 45 };
var V65_CLOCK = { t: null, left: 0 };
function v65ClockHtml() {
  return '<div class="v65-clock" id="v65-clock"><button type="button" class="btn small ghost" data-v65="clock">' + v65Esc(v65W('clock')) + '</button> <span id="v65-left" aria-live="polite"></span></div>';
}
function v65QuickHtml() {
  return '<section class="v65-quick" id="v65-quick" aria-labelledby="v65-quick-h"><h3 id="v65-quick-h">' + v65Esc(v65W('quick')) + '</h3><p class="v65-soft">' + v65Esc(v65W('quickLead')) + '</p>'
    + '<div class="v65-chips"><button type="button" class="btn small ghost" data-v65="quick" data-v="said">' + v65Esc(v65W('quickSaid')) + '</button>'
    + '<button type="button" class="btn small ghost" data-v65="quick" data-v="again">' + v65Esc(v65W('quickAgain')) + '</button></div><p class="v65-soft" id="v65-quickout" role="status"></p></section>';
}
/* A quick mark: kept as practice in ST.hmarks, never a pass; Needs practice puts the wine back on the first rung. */
function v65Quick(id, mark) {
  if (!id || (mark !== 'said' && mark !== 'again')) return null;
  var o = v65Store('hmarks'), k = 'say:' + id;
  var m = v65IsObj(o[k]) ? o[k] : { said: 0, again: 0 };
  m[mark] = (Number(m[mark]) || 0) + 1; m.last = mark; m.day = v65Today();
  o[k] = m;
  if (mark === 'again' && v65LiveIds()[id]) { v65Seed(); v65Step(id, false); }
  v65Save();
  return m;
}
function v65Say(root) {
  if (!root || root.querySelector('#v65-scopes')) return;
  var pick = root.querySelector('#hs-pick'), row = pick ? pick.closest('.sarow') : null;
  if (!row) return;
  row.insertAdjacentHTML('beforebegin', v65ScopeHtml());
  var check = root.querySelector('#hs-check'), crow = check ? check.closest('.sarow') : null;
  if (crow) crow.insertAdjacentHTML('afterend', v65ClockHtml() + v65QuickHtml());
}

/* =========== 4. Our list by heart =========== */

var V65_TIER_ASK = { value: 'askValue', classic: 'askClassic', splurge: 'askSplurge', half: 'askHalf' };
var V65_TIER_WORD = { value: 'tierValue', classic: 'tierClassic', splurge: 'tierSplurge', half: 'tierHalf' };
function v65LadderDeck(h) {
  var live = v65ById(v65Wines(h)), out = [];
  v65Dishes(h).forEach(function (d) {
    var p = v65KV(d, 'pairing'), b = p && p.bottles ? p.bottles : null;
    if (!b) return;
    var tiers = ['value', 'classic', 'splurge', 'half'];
    if (!tiers.every(function (t) { return b[t] && live[b[t].wineId]; })) return;
    tiers.forEach(function (t) { out.push({ key: 'l:' + d.id + ':' + t, dish: d.id, tier: t, wineId: b[t].wineId, call: v65W(V65_TIER_ASK[t], { dish: d.name }) }); });
  });
  return out;
}
/* The list's calls, worded as a guest asks. */
if (typeof v27ReciteDeck === 'function') {
  var _v65ReciteDeck = v27ReciteDeck;
  v27ReciteDeck = function () {
    var deck = _v65ReciteDeck.apply(this, arguments);
    try {
      return (Array.isArray(deck) ? deck : []).map(function (c) {
        var m = /^With the (.+), the first pick$/.exec(c.call || ''), r = /^The (.+) pour$/.exec(c.call || '');
        var call = m ? v65W('askFirst', { dish: m[1] }) : (r ? v65W('askRegion', { region: r[1] }) : c.call);
        var o = {};
        Object.keys(c).forEach(function (k) { o[k] = c[k]; });
        o.call = call; o.key = 'c:' + c.wineId + ':' + (m ? 'dish' : r ? 'region' : 'call') + ':' + String(m ? m[1] : r ? r[1] : c.call).toLowerCase();
        return o;
      });
    } catch (e) { return deck; }
  };
}
function v65Mark(key, got) {
  if (!key) return null;
  var o = v65Store('hmarks');
  var m = v65IsObj(o[key]) ? o[key] : { got: 0, missed: 0 };
  if (got) m.got = (Number(m.got) || 0) + 1; else m.missed = (Number(m.missed) || 0) + 1;
  m.last = got ? 'got' : 'missed'; m.day = v65Today();
  o[key] = m;
  v65Save();
  return m;
}
function v65ModeHtml() {
  var on = S._v65mode === 'ladder' ? 'ladder' : 'list';
  return '<div class="v65-chips" id="v65-modes" role="group" aria-label="' + v65Esc(v65W('modeLabel')) + '">'
    + [['list', 'modeList'], ['ladder', 'modeLadder']].map(function (x) {
      return '<button type="button" class="v65-chip" data-v65="mode" data-v="' + x[0] + '" aria-pressed="' + (on === x[0] ? 'true' : 'false') + '">' + v65Esc(v65W(x[1])) + '</button>';
    }).join('') + '</div>';
}
function v65LadderHtml() {
  var h = v65House();
  var r = S._v65lad;
  if (!r) {
    var deck = v65LadderDeck(h);
    r = S._v65lad = { deck: (typeof shuffle === 'function') ? shuffle(deck) : deck, idx: 0, revealed: false, got: 0, missed: 0 };
  }
  var head = '<div class="v25page v65-ladder"><div class="viewhead"><h2>' + v65Esc(v65W('ladderHead')) + '</h2>' + v65ModeHtml();
  if (!r.deck.length) return head + '<div class="sub">' + v65Esc(v65W('ladderNone')) + '</div></div></div>';
  if (r.idx >= r.deck.length) {
    return head + '<div class="sub" id="v65-ladend">' + v65Esc(v65W('ladderEnd', { n: r.deck.length, got: r.got, missed: r.missed })) + '</div></div>'
      + '<div class="sarow"><button class="btn gold" type="button" data-v65="ladagain">' + v65Esc(v65W('again')) + '</button></div></div>';
  }
  var c = r.deck[r.idx], w = v65ById(v65Wines(h))[c.wineId];
  var html = head + '<div class="sub">' + v65Esc(v65W('ladderLead', { i: r.idx + 1, n: r.deck.length })) + '</div></div>'
    + '<div class="secgroup" id="v65-call" data-key="' + v65Esc(c.key) + '">' + v65Esc(c.call) + '</div>';
  if (r.revealed && w) {
    html += '<div class="dispute" role="status" id="v65-back"><div class="mq">' + v65Esc(w.name) + '</div><div class="mu">' + v65Esc(v65W(V65_TIER_WORD[c.tier])) + '</div></div>'
      + '<div class="sarow"><button class="btn gold" type="button" data-v65="ladmark" data-v="got">' + v65Esc(v65W('got')) + '</button>'
      + '<button class="btn ghost" type="button" data-v65="ladmark" data-v="missed">' + v65Esc(v65W('missed')) + '</button></div>';
  } else {
    html += '<div class="sarow"><button class="btn gold" type="button" data-v65="ladturn">' + v65Esc(v65W('turn')) + '</button></div>';
  }
  return html + '</div>';
}
if (typeof v27ReciteHtml === 'function') {
  var _v65ReciteHtml = v27ReciteHtml;
  v27ReciteHtml = function () {
    try { if (typeof S !== 'undefined' && S && S._v65mode === 'ladder') return v65LadderHtml(); } catch (e) { }
    var html = _v65ReciteHtml.apply(this, arguments);
    try {
      if (typeof html === 'string' && html.indexOf('</h2>') > 0) {
        html = html.replace('</h2>', '</h2>' + v65ModeHtml());
        var r = S._v27hr, c = r && r.deck ? r.deck[r.idx] : null;
        if (c && r.revealed && c.key) {
          var m = v65Store('hmarks')[c.key];
          html = html.replace(/(<button class="btn gold" type="button" id="hr-next">)/, '<button class="btn ghost" type="button" data-v65="listmark" data-v="got" data-key="' + v65Esc(c.key) + '">' + v65Esc(v65W('got')) + '</button>'
            + '<button class="btn ghost" type="button" data-v65="listmark" data-v="missed" data-key="' + v65Esc(c.key) + '">' + v65Esc(v65W('missed')) + '</button>$1');
          if (v65IsObj(m)) html = html.replace('<div class="dispute" role="status">', '<div class="dispute" role="status"><p class="v65-soft" id="v65-kept">' + v65Esc(v65W('kept', { got: m.got || 0, missed: m.missed || 0 })) + '</p>');
        }
      }
    } catch (e) { }
    return html;
  };
}

/* =========== the clicks =========== */

function v65Go(view, arg) { if (typeof v32Go === 'function') v32Go(arg ? { view: view, arg: arg } : { view: view }, 'push'); }
function v65Redraw() { if (typeof render === 'function') render(); }
function v65Tick() {
  var doc = v65Doc(), out = doc ? doc.getElementById('v65-left') : null;
  if (V65_CLOCK.left <= 0) { if (V65_CLOCK.t) clearInterval(V65_CLOCK.t); V65_CLOCK.t = null; if (out) out.textContent = v65W('clockDone'); return; }
  if (out) out.textContent = v65W('clockLeft', { n: V65_CLOCK.left });
  V65_CLOCK.left -= 1;
}
function v65Click(ev) {
  var node = ev && ev.target && ev.target.closest ? ev.target.closest('[data-v65]') : null;
  if (!node || node.disabled) return;
  var act = node.getAttribute('data-v65'), v = node.getAttribute('data-v') || '', id = node.getAttribute('data-id') || '';
  var doc = v65Doc();
  if (act === 'open') { ev.preventDefault(); v65Go('houserehearsal'); return; }
  if (act === 'meal') { if (typeof v28SetMeal === 'function') v28SetMeal(v); v65Redraw(); return; }
  if (act === 'note') {
    var f = doc ? doc.getElementById('v65-n-' + id) : null, text = f ? String(f.value || '').trim() : '';
    var n = v65Notes();
    if (text) n[id] = { day: v65Today(), text: text }; else delete n[id];
    v65Save(); v65Redraw(); return;
  }
  if (act === 'say') {
    ev.preventDefault();
    S._v65scope = '';
    if (typeof v27OpenSay === 'function') { v27OpenSay(); if (typeof v27SayPick === 'function') v27SayPick(id); if (typeof v27SayLength === 'function') v27SayLength('s10'); }
    if (typeof v32Go === 'function') v32Go({ view: 'housesay' }, 'push'); else v65Redraw();
    return;
  }
  if (act === 'dish') { ev.preventDefault(); v65Go('housedish', id); return; }
  if (act === 'guest') {
    ev.preventDefault();
    S._v65guest = '';
    if (typeof v27OpenGuest === 'function') v27OpenGuest();
    if (typeof v27GuestPick === 'function') v27GuestPick(id);
    if (typeof v32Go === 'function') v32Go({ view: 'houseguest' }, 'push'); else v65Redraw();
    return;
  }
  if (act === 'cards') { ev.preventDefault(); v65StartCards(); return; }
  if (act === 'pair') { ev.preventDefault(); ev.stopPropagation(); v65StartPair(v); return; }
  if (act === 'scope') {
    S._v65scope = v;
    var st = (typeof v27SayState === 'function') ? v27SayState() : null;
    var items = (typeof v27SayItems === 'function') ? v27SayItems() : [];
    if (st && !items.some(function (x) { return x.id === st.id; }) && typeof v27SayPick === 'function') v27SayPick(items.length ? items[0].id : '');
    v65Redraw(); return;
  }
  if (act === 'clock') {
    var len = (S._v27say && S._v27say.length) || 's20';
    if (V65_CLOCK.t) clearInterval(V65_CLOCK.t);
    V65_CLOCK.left = V65_SECS[len] || 20;
    v65Tick();
    V65_CLOCK.t = setInterval(v65Tick, 1000);
    return;
  }
  if (act === 'quick') {
    var sid = S._v27say ? S._v27say.id : '';
    var m = v65Quick(sid, v);
    var out = doc ? doc.getElementById('v65-quickout') : null;
    if (m && out) out.textContent = v65W('quickKept', { mark: v65W(v === 'said' ? 'quickSaid' : 'quickAgain') });
    return;
  }
  if (act === 'mode') { S._v65mode = v === 'ladder' ? 'ladder' : ''; S._v65lad = null; if (!S._v65mode && typeof startHouseRecite === 'function') { startHouseRecite(); return; } v65Redraw(); return; }
  if (act === 'ladturn') { if (S._v65lad) S._v65lad.revealed = true; v65Redraw(); return; }
  if (act === 'ladmark') {
    var r = S._v65lad, c = r ? r.deck[r.idx] : null;
    if (c) { v65Mark(c.key, v === 'got'); if (v === 'got') r.got++; else r.missed++; r.idx++; r.revealed = false; }
    v65Redraw(); return;
  }
  if (act === 'ladagain') { S._v65lad = null; v65Redraw(); return; }
  if (act === 'listmark') {
    v65Mark(node.getAttribute('data-key') || '', v === 'got');
    var hr = S._v27hr;
    if (hr) { hr.idx++; hr.revealed = false; }
    v65Redraw(); return;
  }
  if (act === 'gchip') { S._v65guest = v; S._v27guest = null; v65Redraw(); return; }
}
function v65Change(ev) {
  var node = ev && ev.target;
  if (!node || !node.getAttribute || node.getAttribute('data-v65sel') !== 'sec') return;
  S._v65sec = node.value || '';
  S._v65scope = S._v65sec ? 'section' : '';
  var items = (typeof v27SayItems === 'function') ? v27SayItems() : [];
  if (items.length && typeof v27SayPick === 'function') v27SayPick(items[0].id);
  v65Redraw();
}
(function () {
  var doc = v65Doc();
  if (!doc || typeof doc.addEventListener !== 'function') return;
  try { doc.addEventListener('click', v65Click); doc.addEventListener('change', v65Change); } catch (e) { }
})();

/* =========== after every draw =========== */

function v65GuestChips(root) {
  if (!root || root.querySelector('#v65-gchips')) return;
  var pick = root.querySelector('#hg-pick'), row = pick ? pick.closest('.sarow') : null;
  if (!row) return;
  var on = S._v65guest || '';
  row.insertAdjacentHTML('beforebegin', '<div class="v65-chips" id="v65-gchips" role="group" aria-label="' + v65Esc(v65W('guestLabel')) + '">'
    + [['', 'guestAll'], ['wine', 'guestWine'], ['food', 'guestFood'], ['bar', 'guestBar']].map(function (x) {
      return '<button type="button" class="v65-chip" data-v65="gchip" data-v="' + x[0] + '" aria-pressed="' + (on === x[0] ? 'true' : 'false') + '">' + v65Esc(v65W(x[1])) + '</button>';
    }).join('') + '</div>');
}
function v65AfterDraw() {
  var doc = v65Doc();
  if (!doc || typeof S === 'undefined' || !S) return;
  var root = doc.getElementById('app') || doc.body;
  if (!root) return;
  try { if (S.view === 'housesay') v65Say(root); } catch (e) { }
  try { if (S.view === 'houseguest') v65GuestChips(root); } catch (e) { }
  try { if (S.view !== 'housesay' && V65_CLOCK.t) { clearInterval(V65_CLOCK.t); V65_CLOCK.t = null; } } catch (e) { }
}
if (typeof render === 'function') {
  var _v65Render = render;
  render = function () {
    var out = _v65Render.apply(this, arguments);
    try { v65AfterDraw(); } catch (e) { }
    return out;
  };
}

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v65-style'); if (had && had.id === 'v65-style') return; }
  var css = document.createElement('style');
  css.id = 'v65-style';
  css.textContent = [
    '.wrap .v65-before{border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin:0 0 14px}',
    '.wrap .v65-before h3{margin:0 0 4px}',
    '.wrap .v65-label{font-family:var(--house-display,\'Cinzel\',Georgia,serif);font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--gold-soft);margin:12px 0 4px}',
    '.wrap .v65-soft{color:var(--parch2);font-size:.9em;margin:2px 0}',
    '.wrap .v65-chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}',
    '.wrap .v65-chip{min-height:44px;padding:4px 12px;border:1px solid var(--line);border-radius:999px;background:transparent;color:inherit;font:inherit;font-size:.9em;cursor:pointer}',
    '.wrap .v65-chip[aria-pressed="true"]{border-color:var(--gold-soft);color:var(--gold-soft)}',
    '.wrap .v65-chip[disabled]{opacity:.5;cursor:default}',
    '.wrap .v65-checks,.wrap .v65-pours{margin:4px 0 8px;padding-left:1.3em}',
    '.wrap .v65-checks li,.wrap .v65-pours li{padding:6px 0;border-bottom:1px solid var(--line)}',
    '.wrap .v65-who{margin:0;font-size:.8em;letter-spacing:.04em;text-transform:uppercase;color:var(--gold-soft)}',
    '.wrap .v65-q{margin:2px 0}',
    '.wrap .v65-note{margin:2px 0;font-style:italic;color:var(--parch2)}',
    '.wrap .v65-noterow{display:flex;gap:6px;align-items:center;flex-wrap:wrap}',
    '.wrap .v65-noterow input{flex:1 1 160px;min-width:0}',
    '.wrap .v65-name{font-weight:600}',
    '.wrap .v65-state{font-size:.85em;color:var(--parch2)}',
    '.wrap details.v65-ten > summary{cursor:pointer;min-height:44px;display:flex;align-items:center;color:var(--gold-soft)}',
    '.wrap .v65-carry{margin:4px 0;padding-left:1.2em}',
    '.wrap .v65-doors > li.v65-fold{list-style:none}',
    '.wrap .v65-quick{border-top:1px solid var(--line);margin:10px 0;padding-top:8px}',
    '.wrap .v65-quick h3{margin:0 0 4px;font-size:1em}',
    '.wrap .v65-clock{margin:6px 0}',
    '.wrap .v65-scopes{margin:4px 0 10px}',
    '.wrap .v65-home{margin:2px 0 6px}',
    '.wrap .v65-homeopen{margin:0 0 8px}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
