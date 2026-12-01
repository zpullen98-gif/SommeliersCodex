/* ================== CODEX LXII: TODAY ==================

   The review of November 2026 found no one answer to "what is due": five
   spaced schedules each counting in their own room, a pill that counted new
   questions as due (20 on a fresh device, 20 after a full round), a miss
   dealt again the same minute, no way back to the page or the round left,
   and a save that wrote the restaurant's whole list on every answer.
   Loaded after codex61.js and before boot.js. It edits no earlier layer
   and no data file; every wrapper is typeof guarded and outermost, and the
   layer declares with var and function only. Every string it shows lives in
   V62_WORDS (read by v62W); its CSS lives in its own v62-style element,
   every selector under .wrap, every colour one of the house's own tokens.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. THE TODAY CARD ON HOME. Above the present Home, one line per source,
      each read from the due function that source already keeps and each a
      door to that source's own round: Our list (codex53's v53HouseDue),
      the level's questions (codex3's dueList), the Wine Atlas (codex56's
      v56Due), Grapes (codex57's v57DueCards), Producers (codex58's
      v58DueCards) and the Champagne houses (codex59's v59DueCards). Its
      first line is Before service, made of the three doors the Service
      rehearsal room already holds (recall the wine, say the pour, guide
      the guest). The house's lines are drawn only on a device that holds
      the house. Nothing else on Home changes.

   2. ONE DUE COUNT. A day's ledger (oot-codex-today-v1, by the device's
      own date) keeps every id met today and the new ones among them.
      Reviews due are the records due on or before today that were not met
      today, across the five schedules; a question or card answered today
      is not dealt again today, whatever its schedule says. New is a second
      figure: an allowance of ten a day, across every source, less the new
      met today. The pill (v32DueToday().total, as every gate reads it)
      counts reviews alone, so it is absent on a fresh device and does not
      refill after a round. "Done for today" when nothing is due and the
      day's ten are met.

   3. CONTINUE. The last page opened (its address, its heading and its
      scroll) is kept in oot-codex-continue-v1, and Home offers it. Back,
      a word of the bar or the browser's own Back from a question round
      with answers given asks first; the round left is kept in memory, and
      Home offers to resume it where it stood.

   4. SPEED. A save made while an answer or a grade is recorded no longer
      serialises the house's rows (ST.cellar): their text is kept from the
      first such save and spliced in, and any other save (the only kind
      that changes the house) drops the kept text. The shipped pack is not
      parsed again when its edition stamp (its exportedAt, its length and
      its house id, read from the text's head without parsing) is the one
      last applied and the house is on the device (oot-codex-pack-seen-v1).

   House rules observed: a new layer, no edits to earlier files; top-level
   declarations are var and function only; no pictorial glyph and no mark
   at or above U+2190 in anything this file writes; no dash of any
   spelling; British spelling; nobody named. */

/* =========== the words =========== */

var V62_WORDS = {
  today: 'Today',
  sumBoth: '{r} due · {n} new left today',
  sumDue: '{r} due · the day\'s new are met',
  sumNew: 'Nothing due · {n} new left today',
  done: 'Done for today',
  doneToast: 'Done for today. Nothing is due, and the day\'s ten new are met.',
  before: 'Before service',
  beforeLine: 'Recall the wine, say the pour, guide the guest.',
  recall: 'Recall',
  say: 'Say the pour',
  guest: 'Guest at the table',
  list: 'Our list',
  theory: 'Questions at {level}',
  atlas: 'Wine Atlas',
  grapes: 'Grapes',
  producers: 'Producers',
  champagne: 'Champagne houses',
  dueN: '{n} due',
  dueNew: '{n} due · {k} new',
  newOnly: '{k} new',
  againN: '{n} to look at again',
  freshN: '{n} not yet studied',
  nothing: 'Nothing due',
  cont: 'Continue',
  contLine: '{name}, where you left it',
  resume: 'Resume the round',
  resumeLine: '{name}, question {i} of {n}',
  leaveAsk: 'Leave this round? It is kept, and Home offers it to resume.'
};

function v62W(key, vars) {
  var s = V62_WORDS[key] || '';
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v62Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v62Get(key) {
  try { var s = localStorage.getItem(key); var o = s ? JSON.parse(s) : null; return (o && typeof o === 'object' && !Array.isArray(o)) ? o : null; } catch (e) { return null; }
}
function v62Set(key, o) { try { localStorage.setItem(key, JSON.stringify(o)); } catch (e) { } }

/* =========== 2. the day's ledger =========== */

var V62_NEW_A_DAY = 10;
var V62_LEDGER_KEY = 'oot-codex-today-v1';
var V62_LEDGER = null;

/* The device's own date, so the day turns at its midnight. */
function v62Day() {
  var d = new Date();
  var p = function (n) { return (n < 10 ? '0' : '') + n; };
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
}
function v62Ledger() {
  var day = v62Day();
  if (!V62_LEDGER || V62_LEDGER.day !== day) {
    var o = v62Get(V62_LEDGER_KEY);
    if (!o || o.day !== day) o = { day: day, met: {}, fresh: {} };
    if (!o.met || typeof o.met !== 'object') o.met = {};
    if (!o.fresh || typeof o.fresh !== 'object') o.fresh = {};
    V62_LEDGER = o;
  }
  return V62_LEDGER;
}
function v62Met(id) { return !!id && Object.prototype.hasOwnProperty.call(v62Ledger().met, String(id)); }
function v62Mark(id, isNew) {
  if (!id) return;
  var L = v62Ledger(), k = String(id);
  L.met[k] = 1;
  if (isNew) L.fresh[k] = 1;
  v62Set(V62_LEDGER_KEY, L);
}
function v62NewLeft() { return Math.max(0, V62_NEW_A_DAY-Object.keys(v62Ledger().fresh).length); }
function v62QId(q) {
  if (!q) return '';
  if (typeof q.id === 'string' && q.id) return q.id;
  try { return (typeof qKey === 'function') ? qKey(q) : ''; } catch (e) { return ''; }
}

/* A question answered: met today, and new when the answer made its first schedule. */
if (typeof srsRecord === 'function') {
  var _v62SrsRecord = srsRecord;
  srsRecord = function (q, ok) {
    var k = '', had = true;
    try { k = (typeof qKey === 'function') ? qKey(q) : ''; had = !k || !ST.srs || !!ST.srs[k]; } catch (e) { had = true; }
    var out = _v62SrsRecord.apply(this, arguments);
    try { v62Mark(v62QId(q), !had && !!(k && ST.srs && ST.srs[k])); } catch (e) { }
    return out;
  };
}

/* A card or a question graded into a schedule of its own: met, and new when it had no record. */
function v62Sched(store, fn, self, args, kindOf) {
  var kind = args[0], id = args[1], had = true, k = kindOf(kind);
  try { var o = store(); had = !!(o && o[k] && o[k][id]); } catch (e) { had = true; }
  var out = fn.apply(self, args);
  try { v62Mark(id, !had); } catch (e) { }
  return out;
}
function v62KindQ(kind) { return (kind === 'q' || kind === 'p') ? kind : 'c'; }
function v62KindP(kind) { return kind === 'p' ? 'p' : 'c'; }
if (typeof v56Sched === 'function') {
  var _v62Sched56 = v56Sched;
  v56Sched = function () { return v62Sched(function () { return (typeof v56Rec === 'function') ? v56Rec() : null; }, _v62Sched56, this, arguments, v62KindQ); };
}
if (typeof v57Sched === 'function') {
  var _v62Sched57 = v57Sched;
  v57Sched = function () { return v62Sched(function () { return (typeof v57Rec === 'function') ? v57Rec() : null; }, _v62Sched57, this, arguments, v62KindP); };
}
if (typeof v58Sched === 'function') {
  var _v62Sched58 = v58Sched;
  v58Sched = function () { return v62Sched(function () { return (typeof v58Kept === 'function') ? v58Kept() : null; }, _v62Sched58, this, arguments, v62KindQ); };
}
if (typeof v59Sched === 'function') {
  var _v62Sched59 = v59Sched;
  v59Sched = function () { return v62Sched(function () { return (typeof v59Kept === 'function') ? v59Kept() : null; }, _v62Sched59, this, arguments, v62KindQ); };
}

/* A card graded on the one card screen: a house wine is met (and new on its first grade). */
var V62_SAVE = { quiet: 0, cellar: null, len: -1, json: null, full: 0, fast: 0 };
if (typeof v32Grade === 'function') {
  var _v62Grade = v32Grade;
  v32Grade = function (got) {
    var id = '', fresh = false;
    try {
      var r = S._v32run;
      var c = r && r.flip && r.deck && r.deck.length ? r.cards[r.deck[0]] : null;
      if (c && typeof c.id === 'string' && /^w-[a-z0-9]{8}$/.test(c.id)) {
        id = c.id;
        fresh = (typeof v32Latest === 'function') ? !v32Latest(c.id) : false;
      }
    } catch (e) { id = ''; }
    V62_SAVE.quiet++;
    var out;
    try { out = _v62Grade.apply(this, arguments); } finally { V62_SAVE.quiet -= 1; }
    try { if (id) v62Mark(id, fresh); } catch (e) { }
    return out;
  };
}

/* What is due, less what was met today. */
if (typeof dueList === 'function') {
  var _v62DueList = dueList;
  dueList = function () {
    var out = _v62DueList.apply(this, arguments);
    try { return Array.isArray(out) ? out.filter(function (q) { return !v62Met(v62QId(q)); }) : out; } catch (e) { return out; }
  };
}
if (typeof v56Due === 'function') {
  var _v62Due56 = v56Due;
  v56Due = function () {
    var d = _v62Due56.apply(this, arguments);
    try {
      if (!d || !Array.isArray(d.cards) || !Array.isArray(d.qs)) return d;
      var cards = d.cards.filter(function (c) { return !(c && v62Met(c.id)); });
      var qs = d.qs.filter(function (q) { return !v62Met(v62QId(q)); });
      return { cards: cards, qs: qs, total: cards.length + qs.length };
    } catch (e) { return d; }
  };
}
function v62Unmet(list) { return Array.isArray(list) ? list.filter(function (c) { return !(c && v62Met(c.id)); }) : list; }
if (typeof v57DueCards === 'function') {
  var _v62Due57 = v57DueCards;
  v57DueCards = function () { return v62Unmet(_v62Due57.apply(this, arguments)); };
}
if (typeof v58DueCards === 'function') {
  var _v62Due58 = v58DueCards;
  v58DueCards = function () { return v62Unmet(_v62Due58.apply(this, arguments)); };
}
if (typeof v59DueCards === 'function') {
  var _v62Due59 = v59DueCards;
  v59DueCards = function () { return v62Unmet(_v62Due59.apply(this, arguments)); };
}
/* Our list: the wines answered Again and not met today; or, with none, the wines never graded, within the day's new. */
if (typeof v53HouseDue === 'function') {
  var _v62HouseDue = v53HouseDue;
  v53HouseDue = function () {
    var t = _v62HouseDue.apply(this, arguments);
    try {
      if (!t || !Array.isArray(t.houseIds)) return t;
      var ids = t.houseIds.filter(function (id) { return !v62Met(id); });
      var weak = t.weak ? ids.length : 0;
      if (!t.weak) ids = ids.slice(0, v62NewLeft());
      return { houseIds: ids, a: ids.length, weak: weak, fresh: t.weak ? 0 : ids.length };
    } catch (e) { return t; }
  };
}

/* Every source's figures, each read through the function that source keeps. */
function v62N(fn) { try { return fn(); } catch (e) { return 0; } }
function v62Unseen() {
  return v62N(function () {
    var srs = (ST && ST.srs) || {};
    return QUESTIONS.filter(function (q) { return !srs[qKey(q)] && !v62Met(v62QId(q)); }).length;
  });
}
function v62Sources() {
  var left = v62NewLeft();
  var bank = v62N(function () { return dueList().length; });
  var atlas = (typeof v56Due === 'function') ? v62N(function () { return v56Due().total; }) : 0;
  var grapes = (typeof v57DueCards === 'function') ? v62N(function () { return v57DueCards().length; }) : 0;
  var prods = (typeof v58DueCards === 'function') ? v62N(function () { return v58DueCards().length; }) : 0;
  var champ = (typeof v59DueCards === 'function') ? v62N(function () { return v59DueCards().length; }) : 0;
  var house = null;
  try { if (typeof v53HouseDue === 'function' && v62HasHouse()) house = v53HouseDue(); } catch (e) { house = null; }
  var reviews = bank + atlas + grapes + prods + champ;
  return {
    bank: bank, bankNew: Math.min(left, v62Unseen()), atlas: atlas, grapes: grapes, producers: prods, champagne: champ,
    house: house, reviews: reviews, newLeft: left
  };
}
function v62HasHouse() {
  try { if (typeof v32HasHouse === 'function') return !!v32HasHouse(); } catch (e) { }
  return false;
}

/* The one count: the pill, the row and the root read it through v32DueToday. */
if (typeof v32DueToday === 'function') {
  var _v62DueToday = v32DueToday;
  v32DueToday = function () {
    var t = _v62DueToday.apply(this, arguments);
    try {
      var s = v62Sources();
      var out = {};
      if (t && typeof t === 'object') Object.keys(t).forEach(function (k) { out[k] = t[k]; });
      out.houseIds = []; out.a = 0;
      out.b = Math.min(s.bank, 30) + Math.min(s.bankNew, Math.max(0, 20-s.bank));
      out.d = s.reviews; out.k = s.bankNew; out.total = s.reviews; out.v62 = s;
      return out;
    } catch (e) { return t; }
  };
}
function v62Summary(s) {
  if (s.reviews && s.newLeft) return v62W('sumBoth', { r: s.reviews, n: s.newLeft });
  if (s.reviews) return v62W('sumDue', { r: s.reviews });
  if (s.newLeft) return v62W('sumNew', { n: s.newLeft });
  return v62W('done');
}
if (typeof v32DueLine === 'function') {
  var _v62DueLine = v32DueLine;
  v32DueLine = function (t) {
    try {
      var s = (t && t.v62) ? t.v62 : v62Sources();
      if (!s.reviews && !s.newLeft) return v62W('done');
      return v62Summary(s);
    } catch (e) { return _v62DueLine.apply(this, arguments); }
  };
}

/* Practise's Due today keeps its start while the level's round has new questions to deal and no review is due. */
if (typeof v32FlashcardsHtml === 'function') {
  var _v62FlashcardsHtml = v32FlashcardsHtml;
  v32FlashcardsHtml = function () {
    var html = _v62FlashcardsHtml.apply(this, arguments);
    try {
      if (typeof html !== 'string' || html.indexOf('id="v32-due-go"') >= 0 || !(v32DueToday().b > 0)) return html;
      var go = '<button type="button" class="btn gold v32-go" data-v32="due" id="v32-due-go">' + v32W('startToday') + '</button>';
      return html.replace(/(<section class="v32-due"[\s\S]*?)(<\/section>)/, function (m, a, b) { return a + go + b; });
    } catch (e) { return html; }
  };
}

/* The level's daily round: the reviews not met today, topped up with new
   questions within the day's allowance; nothing to deal says Done for today. */
if (typeof startDaily === 'function') {
  var _v62StartDaily = startDaily;
  startDaily = function () {
    var pool;
    try {
      pool = dueList();
      var room = Math.min(Math.max(0, 20-pool.length), v62NewLeft());
      if (room > 0) {
        var srs = (ST && ST.srs) || {};
        var unseen = QUESTIONS.filter(function (q) { return !srs[qKey(q)] && !v62Met(v62QId(q)); });
        pool = pool.concat(shuffle(unseen).slice(0, room));
      }
    } catch (e) { return _v62StartDaily.apply(this, arguments); }
    if (!pool.length) { if (typeof toast === 'function') toast(v62W('doneToast')); return; }
    if (typeof stopTimer === 'function') stopTimer();
    S.pool = shuffle(pool).slice(0, 30);
    S.mode = 'daily'; S.idx = 0; S.correct = 0; S.results = [];
    if (typeof resetQ === 'function') resetQ();
    S.view = 'quiz';
    render();
  };
}

/* =========== 1. the Today card =========== */

function v62Row(act, name, line, extra) {
  return '<li><button class="v25row" type="button" data-v62="' + act + '"' + (extra || '') + '><span class="v25row-name">' + v62Esc(name) + '</span>'
    + (line ? '<span class="v25row-line">' + v62Esc(line) + '</span>' : '') + '</button></li>';
}
function v62Count(n, k) {
  if (n && k) return v62W('dueNew', { n: n, k: k });
  if (n) return v62W('dueN', { n: n });
  if (k) return v62W('newOnly', { k: k });
  return v62W('nothing');
}
function v62LevelName() {
  try { if (typeof v53Lv === 'function') return v53Lv().name; } catch (e) { }
  try { if (typeof v32Lv === 'function') return v32Lv().name; } catch (e) { }
  return '';
}
function v62TodayHtml() {
  var s = v62Sources(), house = v62HasHouse();
  var html = '<section class="v62-today" aria-labelledby="v62-today-h"><h2 id="v62-today-h">' + v62Esc(v62W('today')) + '</h2>'
    + '<p class="v62-sum" data-v62sum="1">' + v62Esc(v62Summary(s)) + '</p>';
  if (house) {
    html += '<div class="v62-before"><p class="v62-before-name">' + v62Esc(v62W('before')) + '</p><p class="v62-before-line">' + v62Esc(v62W('beforeLine')) + '</p>'
      + '<div class="v62-doors">'
      + '<button type="button" class="btn small ghost" data-v62="recall">' + v62Esc(v62W('recall')) + '</button>'
      + '<button type="button" class="btn small ghost" data-v62="say">' + v62Esc(v62W('say')) + '</button>'
      + '<button type="button" class="btn small ghost" data-v62="guest">' + v62Esc(v62W('guest')) + '</button>'
      + '</div></div>';
  }
  html += '<ul class="v25rows v62-lines">';
  if (house && s.house) {
    var h = s.house;
    html += v62Row('list', v62W('list'), h.weak ? v62W('againN', { n: h.weak }) : (h.a ? v62W('freshN', { n: h.a }) : v62W('nothing')), ' data-v62n="' + (h.weak || 0) + '"');
  }
  html += v62Row('theory', v62W('theory', { level: v62LevelName() }), v62Count(s.bank, s.bankNew), ' data-v62n="' + s.bank + '"');
  if (typeof v56Due === 'function') html += v62Row('atlas', v62W('atlas'), v62Count(s.atlas, 0), ' data-v62n="' + s.atlas + '"');
  if (typeof v57DueCards === 'function') html += v62Row('grapes', v62W('grapes'), v62Count(s.grapes, 0), ' data-v62n="' + s.grapes + '"');
  if (typeof v58DueCards === 'function') html += v62Row('producers', v62W('producers'), v62Count(s.producers, 0), ' data-v62n="' + s.producers + '"');
  if (house && typeof v59DueCards === 'function') html += v62Row('champagne', v62W('champagne'), v62Count(s.champagne, 0), ' data-v62n="' + s.champagne + '"');
  var c = v62ContinueRow();
  html += '</ul>' + (c ? '<ul class="v25rows v62-cont">' + c + '</ul>' : '') + '</section>';
  return html;
}
if (typeof v25HomeHtml === 'function') {
  var _v62HomeHtml = v25HomeHtml;
  v25HomeHtml = function () {
    var html = _v62HomeHtml.apply(this, arguments);
    try { return v62TodayHtml() + html; } catch (e) { return html; }
  };
}

/* Each line a door to its source's own round. */
function v62Go(key) {
  if (typeof V25_GO !== 'undefined' && V25_GO && typeof V25_GO[key] === 'function' && typeof v25Go === 'function') {
    v32Push(function () { v25Go(key); });
    return true;
  }
  v32Go({ view: key }, 'push');
  return true;
}
var V62_ACTS = {
  recall: function () { return (typeof v32OpenDeck === 'function') ? (v32OpenDeck('list'), true) : false; },
  say: function () { return v62Go('housesay'); },
  guest: function () { return v62Go('houseguest'); },
  list: function () {
    if (typeof v53StartHouseDue === 'function' && v53StartHouseDue()) return true;
    return v62Go('houserehearsal');
  },
  theory: function () {
    if (typeof startDaily !== 'function') return false;
    v32Push(function () { startDaily(); });
    return true;
  },
  atlas: function () {
    var d = v56Due();
    if (d.cards.length && typeof v32StartRun === 'function') return v32StartRun('regionsdue', { push: true });
    if (d.qs.length && typeof v56StartDueDrill === 'function') return v56StartDueDrill();
    v32Go({ view: 'worldmap' }, 'push');
    return true;
  },
  grapes: function () { return (typeof v57StartCards === 'function') ? v57StartCards('') : false; },
  producers: function () { return (typeof v58StartCards === 'function') ? v58StartCards('') : false; },
  champagne: function () { return (typeof v59StartCards === 'function') ? v59StartCards('') : false; },
  resume: function () { return v62Resume(); },
  cont: function () { return v62Continue(); }
};
function v62Click(e) {
  try {
    var t = e && e.target;
    var b = t && typeof t.closest === 'function' ? t.closest('[data-v62]') : null;
    if (!b) return;
    var fn = V62_ACTS[b.getAttribute('data-v62')];
    if (typeof fn !== 'function') return;
    e.preventDefault();
    fn();
  } catch (err) { }
}
try { if (typeof document !== 'undefined' && document && typeof document.addEventListener === 'function') document.addEventListener('click', v62Click); } catch (e) { }

/* =========== 3. continue =========== */

var V62_CONT_KEY = 'oot-codex-continue-v1';
var V62_ROUND = null;
var V62_SCROLL = { t: 0 };
function v62Runs() { return (typeof V32_RUN !== 'undefined' && V32_RUN) ? V32_RUN : {}; }
function v62Heading() {
  try {
    var n = document.querySelector('#view h1') || document.querySelector('#view h2');
    var t = n ? String(n.textContent || '').replace(/\s+/g, ' ').trim() : '';
    if (t) return t.slice(0, 80);
  } catch (e) { }
  try { if (typeof v25MainName === 'function') return String(v25MainName() || ''); } catch (e) { }
  return '';
}
function v62Note() {
  try {
    if (typeof S === 'undefined' || !S || !S.view || S.view === 'home') return;
    if (v62Runs()[S.view]) return;
    var hash = String(location.hash || '');
    if (!/^#\//.test(hash) || hash === '#/') return;
    var old = v62Get(V62_CONT_KEY);
    var y = (old && old.hash === hash) ? Number(old.y) || 0 : 0;
    v62Set(V62_CONT_KEY, { hash: hash, name: v62Heading(), y: y, day: v62Day() });
  } catch (e) { }
}
function v62OnScroll() {
  var now = Date.now();
  if (now-V62_SCROLL.t < 400) return;
  V62_SCROLL.t = now;
  try {
    var o = v62Get(V62_CONT_KEY);
    if (!o || o.hash !== String(location.hash || '') || typeof S === 'undefined' || !S || S.view === 'home') return;
    o.y = Math.round(window.scrollY || window.pageYOffset || 0);
    v62Set(V62_CONT_KEY, o);
  } catch (e) { }
}
try { if (typeof window !== 'undefined' && window && typeof window.addEventListener === 'function') window.addEventListener('scroll', v62OnScroll, { passive: true }); } catch (e) { }
if (typeof render === 'function') {
  var _v62Render = render;
  render = function () {
    var out = _v62Render.apply(this, arguments);
    try { v62Note(); } catch (e) { }
    return out;
  };
}
function v62ContinueRow() {
  if (V62_ROUND && V62_ROUND.pool && V62_ROUND.pool.length) {
    return v62Row('resume', v62W('resume'), v62W('resumeLine', { name: V62_ROUND.name, i: Math.min(V62_ROUND.idx + 1, V62_ROUND.pool.length), n: V62_ROUND.pool.length }));
  }
  var o = v62Get(V62_CONT_KEY);
  if (!o || typeof o.hash !== 'string' || !o.name) return '';
  return v62Row('cont', v62W('cont'), v62W('contLine', { name: o.name }));
}
function v62Continue() {
  var o = v62Get(V62_CONT_KEY);
  if (!o || typeof o.hash !== 'string' || typeof v32Parse !== 'function') return false;
  var route = null;
  try { route = v32Parse(o.hash); } catch (e) { route = null; }
  if (!route) return false;
  var y = Number(o.y) || 0;
  v32Go(route, 'push');
  var put = function () { try { window.scrollTo(0, y); } catch (e) { } };
  put();
  setTimeout(put, 60);
  setTimeout(put, 250);
  return true;
}

/* A question round with answers given, left before its end, asks first and is kept. */
function v62RoundOpen() {
  try {
    return typeof v32Running === 'function' && v32Running() && Array.isArray(S.results) && S.results.length > 0 && S.idx < S.pool.length;
  } catch (e) { return false; }
}
function v62Keep() {
  V62_ROUND = {
    pool: S.pool.slice(), idx: S.idx, correct: S.correct, results: S.results.slice(), mode: S.mode, section: S.section,
    again: S._again || null, name: S.section || ((typeof MODE_LABEL !== 'undefined' && MODE_LABEL && MODE_LABEL[S.mode]) || v62W('resume'))
  };
}
if (typeof v25Leave === 'function') {
  var _v62Leave = v25Leave;
  v25Leave = function () {
    if (v62RoundOpen()) {
      var ok = true;
      try { if (typeof window !== 'undefined' && typeof window.confirm === 'function') ok = !!window.confirm(v62W('leaveAsk')); } catch (e) { ok = true; }
      if (!ok) return false;
      try { v62Keep(); } catch (e) { V62_ROUND = null; }
    }
    return _v62Leave.apply(this, arguments);
  };
}
function v62Resume() {
  var r = V62_ROUND;
  if (!r) return false;
  V62_ROUND = null;
  if (typeof stopTimer === 'function') stopTimer();
  S.pool = r.pool; S.idx = r.idx; S.correct = r.correct; S.results = r.results; S.mode = r.mode; S.section = r.section;
  if (r.again) S._again = r.again;
  if (typeof resetQ === 'function') resetQ();
  S.view = 'quiz';
  try { if (typeof V32 !== 'undefined' && V32) V32.pend = 'push'; } catch (e) { }
  render();
  return true;
}

/* =========== 4. speed =========== */

/* A save inside an answer: the house's rows spliced in from their kept text. */
var V62_TOKEN = 'v62:cellar:' + Math.random().toString(36).slice(2);
var V62_HOLE = '"' + V62_TOKEN + '"';
function v62FastJson() {
  if (!V62_SAVE.quiet || typeof ST === 'undefined' || !ST || !Array.isArray(ST.cellar)) return null;
  if (V62_SAVE.cellar !== ST.cellar || V62_SAVE.len !== ST.cellar.length || typeof V62_SAVE.json !== 'string') {
    V62_SAVE.json = JSON.stringify(ST.cellar);
    V62_SAVE.cellar = ST.cellar; V62_SAVE.len = ST.cellar.length;
  }
  var o = {};
  Object.keys(ST).forEach(function (k) { o[k] = k === 'cellar' ? V62_TOKEN : ST[k]; });
  var s = JSON.stringify(o);
  var at = s.indexOf(V62_HOLE);
  return at < 0 ? null : s.slice(0, at) + V62_SAVE.json + s.slice(at + V62_HOLE.length);
}
if (typeof stSave === 'function') {
  var _v62StSave = stSave;
  stSave = function () {
    var json = null;
    try { json = v62FastJson(); } catch (e) { json = null; }
    if (json === null) {
      V62_SAVE.cellar = null; V62_SAVE.json = null; V62_SAVE.len = -1;
      V62_SAVE.full++;
      return _v62StSave.apply(this, arguments);
    }
    try {
      localStorage.setItem(typeof stKey === 'function' ? stKey() : 'codexStats', json);
      V62_SAVE.fast++;
      if (typeof ST_SAVE_BROKEN !== 'undefined' && ST_SAVE_BROKEN) { ST_SAVE_BROKEN = null; if (typeof v15Banner === 'function') v15Banner(); }
    } catch (e) { return _v62StSave.apply(this, arguments); }
  };
}
function v62Quiet(fn, self, args) {
  V62_SAVE.quiet++;
  try { return fn.apply(self, args); } finally { V62_SAVE.quiet -= 1; }
}
if (typeof statRecord === 'function') {
  var _v62StatRecord = statRecord;
  statRecord = function () { return v62Quiet(_v62StatRecord, this, arguments); };
}
if (typeof statOverride === 'function') {
  var _v62StatOverride = statOverride;
  statOverride = function () { return v62Quiet(_v62StatOverride, this, arguments); };
}

/* The shipped pack: its edition stamp read from the text's head, never parsed when it is the one last applied. */
var V62_PACK_KEY = 'oot-codex-pack-seen-v1';
var V62_PACK = { skipped: 0, applied: 0, why: '' };
function v62PackStamp(text) {
  if (typeof text !== 'string' || !text) return null;
  var head = text.slice(0, 4000);
  var at = /"exportedAt"\s*:\s*"([^"]+)"/.exec(head), id = /"id"\s*:\s*"(h-[a-z0-9]{8})"/.exec(head);
  if (!at || !id) return null;
  return { stamp: at[1] + '|' + text.length + '|' + id[1], id: id[1] };
}
if (typeof v27AutoApply === 'function') {
  var _v62AutoApply = v27AutoApply;
  v27AutoApply = function (text) {
    var self = this, args = arguments;
    var st = null;
    try { st = v62PackStamp(text); } catch (e) { st = null; }
    var apply = function () {
      V62_PACK.applied++;
      return Promise.resolve(_v62AutoApply.apply(self, args)).then(function (r) {
        try { if (st && r && r.action && r.action !== 'refused') v62Set(V62_PACK_KEY, { stamp: st.stamp }); } catch (e) { }
        return r;
      });
    };
    var seen = v62Get(V62_PACK_KEY);
    if (!st || !seen || seen.stamp !== st.stamp || typeof v27Api !== 'function' || !v27Api()) { V62_PACK.why = !st ? 'no stamp' : (!seen || seen.stamp !== st.stamp ? 'a new edition' : 'no engine'); return apply(); }
    var api = v27Api();
    var ready = (typeof api.ready === 'function' && typeof v27Write === 'function') ? v27Write(function () { return api.ready(); }) : Promise.resolve(null);
    var synced = (typeof V27_LAST !== 'undefined' && V27_LAST && typeof V27_LAST.then === 'function') ? Promise.resolve(V27_LAST).catch(function () { return null; }) : null;
    return Promise.all([ready, synced]).then(function () {
      var on = false;
      try { on = (typeof v27List === 'function') && v27List().some(function (h) { return h && h.id === st.id; }); } catch (e) { on = false; }
      if (!on) { V62_PACK.why = 'not on the device'; return apply(); }
      V62_PACK.skipped++;
      return { action: 'current', id: st.id, skipped: true };
    }, function () { V62_PACK.why = 'the engine not ready'; return apply(); });
  };
}

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v62-style'); if (had && had.id === 'v62-style') return; }
  var css = document.createElement('style');
  css.id = 'v62-style';
  css.textContent = [
    '.wrap .v62-today{margin:0 0 18px}',
    '.wrap .v62-today h2{margin:0 0 2px}',
    '.wrap .v62-today .v62-sum{margin:0 0 10px;color:var(--parch2)}',
    '.wrap .v62-today .v62-before{margin:0 0 8px;padding:10px 12px;border:1px solid var(--line);border-radius:10px}',
    '.wrap .v62-today .v62-before-name{margin:0;font-weight:600}',
    '.wrap .v62-today .v62-before-line{margin:2px 0 8px;color:var(--parch2)}',
    '.wrap .v62-today .v62-doors{display:flex;flex-wrap:wrap;gap:8px}',
    '.wrap .v62-today .v62-doors .btn{min-height:44px}',
    '.wrap .v62-today .v62-cont{margin-top:8px}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
