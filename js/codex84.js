/* ================== CODEX LXXXIV: THE REGION QUESTIONS ==================

   The review's wave 7g. Loaded after codex83.js and before boot.js, with
   its data file js/data-guest-court.js (GUEST_COURT, built by
   .scripts/guest-court/build-guest-court.cjs from
   .scripts/guest-court/questions.json) loaded just before it. It edits no
   earlier layer and no data body; every wrapper is typeof guarded and
   outermost, and the layer declares with var and function only. Every
   string it shows lives in V84_WORDS (read by v84W); its CSS lives in its
   own v84-style element.

   The edition's other half needs no code: the twelve regions' new questions
   (built into js/data-regions.js from their fragments) reach the region
   drill, the quick quiz and the session's Wine Atlas questions through
   REGIONS, as every region question always has.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. THE GUEST'S QUESTIONS, a fact of the Certified bank asked as a guest
      would ask it at the table, each under one syllabus subject:
      a. a deck on each syllabus subject page (#v84-deck), after the step,
         dealt on codex73's sheet;
      b. under The guest says (#v84-guest), every subject's in one round;
      c. in the chained session's question pool (codex73's The questions
         due): every one asked and not yet held, the ones last missed first,
         each once; one never asked is not due, so a fresh device's pool
         stays empty.
   2. ONE FRONT, ONE ANSWER: a question whose stem another question (a guest
      question, a Certified one or a region one) shares with a different
      right answer is never dealt.

   THE STORE. An answer is recorded with statRecord under the question's gq-
   id; codex27's house key test is widened to the gq- prefix, so no level,
   no Theory bar, no sitting card and no spaced review counts it (codex70's
   house drill rule), and a miss goes to no miss list. The stored level is
   never moved. */

var V84_WORDS = {
  deckH: 'Asked as a guest would',
  deckLine: 'Questions here: {n}, each a fact of this subject asked as a guest asks it at the table.',
  deckLead: 'Practice: nothing here counts toward a level, the Theory bar or the sitting.',
  deckGo: 'Ask me',
  deckGoLine: 'A round of up to ten, the ones never asked first',
  deckHeld: '{m} of {n} answered right twice running',
  guestH: 'The Court\'s facts, as a guest asks',
  guestLine: '{n} questions over {s} subjects of the syllabus, each a fact of the Certified bank put the way a guest would put it.',
  guestGo: 'A round of guest questions',
  guestGoLine: 'Up to ten, from every subject',
  sheetH: 'Asked as a guest would',
  sheetLead: '{name}: answer as you would at the table.',
  sheetAll: 'Every subject: answer as you would at the table.',
  src: 'Asked as a guest would',
  none: 'No guest question to ask here yet.'
};
function v84W(key, vars) {
  var s = Object.prototype.hasOwnProperty.call(V84_WORDS, key) ? V84_WORDS[key] : '';
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v84Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v84Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v84List(a) { return Array.isArray(a) ? a : []; }
function v84Str(s) { return typeof s === 'string' ? s.trim() : ''; }
function v84Doc() { try { return (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') ? document : null; } catch (e) { return null; } }
function v84Try(fn, dflt) { try { var v = fn(); return v == null ? dflt : v; } catch (e) { return dflt; } }
function v84Fold(s) { var x = String(s || '').toLowerCase(); try { x = x.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { } return x.replace(/[\u2018\u2019'`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
function v84Shuffle(a) { return (typeof shuffle === 'function') ? shuffle(a.slice()) : a.slice(); }
var V84_CAT = 'Asked as a guest would';
var V84_ROUND = 10;
var V84_ID = /^gq-[a-z0-9]{8}$/;

/* =========== the data =========== */

function v84Subjects() {
  var out = {};
  v84Try(function () { return CODEX_SYLLABUS.subjects; }, []).forEach(function (s) { if (s && s.id) out[s.id] = s; });
  return out;
}
function v84Raw() { return (typeof GUEST_COURT !== 'undefined' && Array.isArray(GUEST_COURT)) ? GUEST_COURT : []; }
/* one question object per entry, kept, so its key stays its own */
var V84_QS = { src: null, sig: '', list: [] };
function v84Sig(raw) { return raw.length + '|' + raw.map(function (x) { return x ? String(x.id) + ':' + x.a + ':' + String(x.q || '').length : ''; }).join(','); }
function v84All() {
  var raw = v84Raw(), sig = v84Sig(raw);
  if (V84_QS.src === raw && V84_QS.sig === sig) return V84_QS.list;
  var subs = v84Subjects(), list = [];
  raw.forEach(function (x) {
    if (!x || !V84_ID.test(String(x.id)) || !v84Str(x.q) || !v84Own(subs, x.subject)) return;
    var opts = v84List(x.opts).map(v84Str);
    if (opts.length !== 4 || opts.some(function (o) { return !o; }) || !(x.a >= 0 && x.a < 4) || Math.floor(x.a) !== x.a) return;
    list.push({ id: x.id, cat: V84_CAT, q: v84Str(x.q), opts: opts, a: x.a, exp: v84Str(x.exp), subject: x.subject, guest: 1 });
  });
  V84_QS = { src: raw, sig: sig, list: list, shared: null };
  return list;
}
/* A stem shared with a different right answer, by any question the reader can meet, is never dealt. */
function v84Right(q) { return v84Fold(Array.isArray(q.opts) && q.opts.length ? q.opts[q.a] : (q.ans || '')); }
function v84Shared() {
  var all = v84All();
  if (V84_QS.shared) return V84_QS.shared;
  var mine = {}, ids = {};
  all.forEach(function (q) { var k = v84Fold(q.q); (mine[k] = mine[k] || []).push(q); });
  var others = v84Try(function () { return LEVELS.certified.bank; }, []).slice();
  v84Try(function () { return v39Regions(); }, []).forEach(function (r) { v84List(r && r.questions).forEach(function (q) { others.push(q); }); });
  var ans = {};
  Object.keys(mine).forEach(function (k) { ans[k] = {}; mine[k].forEach(function (q) { ans[k][v84Right(q)] = 1; }); });
  others.forEach(function (q) { if (!q || !q.q) return; var k = v84Fold(q.q); if (v84Own(ans, k)) ans[k][v84Right(q)] = 1; });
  Object.keys(ans).forEach(function (k) { if (Object.keys(ans[k]).length > 1) mine[k].forEach(function (q) { ids[q.id] = 1; }); });
  V84_QS.shared = ids;
  return ids;
}
function v84Dealable(sid) {
  var shared = v84Shared();
  return v84All().filter(function (q) { return !v84Own(shared, q.id) && (!sid || q.subject === sid); });
}
function v84Key(q) { return v84Try(function () { return (typeof qKey === 'function') ? qKey(q) : q.id; }, q.id); }
function v84Rec(q) { var k = v84Key(q); return (typeof ST !== 'undefined' && ST && ST.q && v84Own(ST.q, k)) ? ST.q[k] : null; }
function v84Held(q) { var r = v84Rec(q); return !!(r && Number(r.s) >= 2); }
function v84Missed(q) { var r = v84Rec(q); return !!(r && Number(r.s) === 0 && Number(r.w) > 0); }
/* A round: the questions never asked first, then the ones last missed, then the rest, ten at most, each band shuffled. */
function v84Round(sid) {
  var bands = [[], [], []];
  v84Dealable(sid).forEach(function (q) { var r = v84Rec(q); bands[!r ? 0 : (Number(r.s) === 0 ? 1 : 2)].push(q); });
  var out = [];
  bands.forEach(function (b) { v84Shuffle(b).forEach(function (q) { if (out.length < V84_ROUND) out.push(q); }); });
  return out;
}
/* Due in the session: every one in play and not yet held, the ones last missed first. One never asked is met on a
   subject page or under The guest says, never here, so a fresh device's questions due stay empty (codex73's rule). */
function v84Due() {
  var missed = [], once = [];
  v84Dealable('').forEach(function (q) { var r = v84Rec(q); if (!r || Number(r.s) >= 2) return; (v84Missed(q) ? missed : once).push(q); });
  return v84Shuffle(missed).concat(v84Shuffle(once));
}

/* =========== the house drill rule, widened to the gq- keys =========== */

function v84IsHouseId(k) {
  if (typeof k !== 'string') return false;
  var bare = k.indexOf('|') > -1 ? k.slice(k.lastIndexOf('|') + 1) : k;
  return V84_ID.test(bare);
}
if (typeof v27IsHouseKey === 'function') {
  var _v84IsHouseKey = v27IsHouseKey;
  v27IsHouseKey = function (k) { return v84IsHouseId(k) || _v84IsHouseKey.apply(this, arguments); };
}
if (typeof v27IsHouseQ === 'function') {
  var _v84IsHouseQ = v27IsHouseQ;
  v27IsHouseQ = function (q) { return !!(q && v84IsHouseId(q.id)) || _v84IsHouseQ.apply(this, arguments); };
}
/* a guest question is graded as a house drill: statRecord alone, no miss list */
if (typeof v73GradeQ === 'function') {
  var _v84GradeQ = v73GradeQ;
  v73GradeQ = function (q, ok) {
    if (q && v84IsHouseId(q.id) && q.guest) {
      try { if (typeof statRecord === 'function') statRecord(q, !!ok); } catch (e) { }
      return true;
    }
    return _v84GradeQ.apply(this, arguments);
  };
}
if (typeof v73SrcName === 'function') {
  var _v84SrcName = v73SrcName;
  v73SrcName = function (src) { return src === 'guest' ? v84W('src') : _v84SrcName.apply(this, arguments); };
}

/* =========== 1c. the session's question pool =========== */

if (typeof v73QuestionItems === 'function') {
  var _v84QuestionItems = v73QuestionItems;
  v73QuestionItems = function (seen) {
    var out = _v84QuestionItems.apply(this, arguments);
    try {
      var s = seen || {};
      v84Due().forEach(function (q) {
        var k = v84Key(q);
        if (s[q.id] || (k && s['k:' + k])) return;
        s[q.id] = 1;
        if (k) s['k:' + k] = 1;
        out.push({ t: 'q', q: q, src: 'guest' });
      });
    } catch (e) { }
    return out;
  };
}

/* =========== 1a and 1b. the decks =========== */

function v84Node(doc, html) { var t = doc.createElement('div'); t.innerHTML = html; return t.firstChild; }
function v84Row(sid, name, line) {
  return '<ul class="v25rows v32rows v84-go"><li><button type="button" class="v25row" data-v84="deal" data-subject="' + v84Esc(sid) + '"><span class="v25row-name">' + v84Esc(v84W(name)) + '</span><span class="v25row-line">' + v84Esc(v84W(line)) + '</span></button></li></ul>';
}
function v84DeckHtml(sid) {
  var list = v84Dealable(sid);
  if (!list.length) return '';
  var held = list.filter(v84Held).length;
  return '<section class="card v84-deck" id="v84-deck" data-subject="' + v84Esc(sid) + '" data-n="' + list.length + '"><h3 class="secgroup">' + v84Esc(v84W('deckH')) + '</h3>'
    + '<p class="v84-line">' + v84Esc(v84W('deckLine', { n: list.length })) + '</p>'
    + '<p class="v84-sub" id="v84-held">' + v84Esc(v84W('deckHeld', { m: held, n: list.length })) + '</p>'
    + v84Row(sid, 'deckGo', 'deckGoLine')
    + '<p class="v84-sub">' + v84Esc(v84W('deckLead')) + '</p></section>';
}
function v84SubjectPage(root, sid) {
  var doc = v84Doc();
  var page = root && root.querySelector ? root.querySelector('.v53-subject') : null;
  if (!doc || !page || !sid || page.querySelector('#v84-deck')) return;
  var html = v84DeckHtml(sid);
  if (!html) return;
  var at = page.querySelector('#v70-more') || page.querySelector('#v70-step');
  var n = v84Node(doc, html);
  if (at && at.parentNode) at.parentNode.insertBefore(n, at.nextSibling); else page.appendChild(n);
}
if (typeof v70SubjectPage === 'function') {
  var _v84SubjectPage = v70SubjectPage;
  v70SubjectPage = function (root, sid) {
    var out = _v84SubjectPage.apply(this, arguments);
    try { v84SubjectPage(root, sid); } catch (e) { }
    return out;
  };
}
function v84GuestPart() {
  var list = v84Dealable('');
  if (!list.length) return '';
  var subs = {};
  list.forEach(function (q) { subs[q.subject] = 1; });
  return '<section class="card v84-deck" id="v84-guest" data-n="' + list.length + '"><h3 class="secgroup">' + v84Esc(v84W('guestH')) + '</h3>'
    + '<p class="v84-line">' + v84Esc(v84W('guestLine', { n: list.length, s: Object.keys(subs).length })) + '</p>'
    + v84Row('', 'guestGo', 'guestGoLine')
    + '<p class="v84-sub">' + v84Esc(v84W('deckLead')) + '</p></section>';
}
if (typeof v74GuestHtml === 'function') {
  var _v84GuestHtml = v74GuestHtml;
  v74GuestHtml = function () {
    var html = String(_v84GuestHtml.apply(this, arguments) || '');
    try {
      var add = v84GuestPart();
      var at = html.lastIndexOf('</div>');
      if (add && at >= 0) html = html.slice(0, at) + add + html.slice(at);
    } catch (e) { }
    return html;
  };
}
function v84Start(sid) {
  var qs = v84Round(sid || '');
  if (!qs.length || typeof v73Quick !== 'function') { if (typeof toast === 'function') toast(v84W('none')); return null; }
  var s = sid ? v84Subjects()[sid] : null;
  return v73Quick(v84W('sheetH'), s ? v84W('sheetLead', { name: s.name }) : v84W('sheetAll'), qs, 'guest');
}

/* =========== the taps =========== */

function v84Click(ev) {
  var t = ev && ev.target;
  var node = t && t.closest ? t.closest('[data-v84]') : null;
  if (!node || node.disabled || node.getAttribute('data-v84') !== 'deal') return;
  ev.preventDefault();
  if (typeof ev.stopPropagation === 'function') ev.stopPropagation();
  v84Start(node.getAttribute('data-subject') || '');
}
(function () {
  var doc = v84Doc();
  if (!doc || typeof doc.addEventListener !== 'function') return;
  try { doc.addEventListener('click', v84Click, true); } catch (e) { }
})();

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v84-style'); if (had && had.id === 'v84-style') return; }
  var css = document.createElement('style');
  css.id = 'v84-style';
  css.textContent = [
    '.wrap .v84-deck{overflow-wrap:anywhere;max-width:100%}',
    '.wrap .v84-line,.wrap .v84-sub{margin:4px 0}',
    '.wrap .v84-sub{font-size:.95em;opacity:.9}',
    '.wrap .v84-go{margin:10px 0}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
