/* ================== CODEX LXXXVIII: THE WINE CLASS ==================

   The review's wave 7k. Loaded after codex87.js and before boot.js, with its
   data file js/data-class-courses.js (CLASS_COURSES, built by
   .scripts/class-courses/build-class-courses.cjs from courses.json) loaded
   just before it. The data holds the courses, the note ids and titles and
   the questions; a note's body is never copied into it and is read from the
   house pack's must knows, as the pack holds it. It edits no earlier layer
   and no data body; every wrapper is typeof guarded and outermost, and the
   layer declares with var and function only. Every string it shows lives in
   V88_WORDS (read by v88W); its CSS lives in its own v88-style element.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. THE WINE CLASS PAGE (#/v/wineclass): the three courses of the class
      sheets of 15 November, the aroma wheel, Burgundy and the vocabulary,
      each with "n of m done" and a Continue to its first note not ticked.
   2. A COURSE (#/v/wineclass/<course>): its notes in the sheets' order,
      each ticked or not yet.
   3. A NOTE (#/v/wineclass/<course>~<note>): the pack's note, its title and
      body, then its two questions, four options each, written only from the
      note. A note is read when it is drawn, and ticked when it is read and
      both its questions are answered. A question whose front another
      question shares with a different answer, or whose options say its
      answer twice, is never dealt: one front, one right answer.
   4. THE DOORS: Burgundy from the Burgundy region page (its sheets fold into
      it); the aroma wheel from the tasting hub; the vocabulary from the
      service practical's sheet; all three from Brennan's Rehearse and from
      Find ("wine class", "aroma wheel", "class notes").

   THE STORE. The ticks live in a small named store, oot-codex-wineclass-v1,
   one of codex63's carried slots, so the backup holds it. An answer is
   recorded with statRecord under its wcq- id as a house question; codex27's
   house key test is widened to the wcq- prefix, so no level, no Court bar
   and no sitting card counts it and no spaced review deals it. The stored
   level is never moved, and no wine or dish is drawn. */

var V88_WORDS = {
  pageH: 'The Wine class',
  indexSub: 'Three short courses from the class notes',
  indexLead: 'The notes of the three class sheets of 15 November, read one by one, with two short questions after each. A note is ticked when it is read and both its questions are answered.',
  courseSub: 'A course of the Wine class',
  courseRow: '{n} of {m} done',
  continueGo: 'Continue',
  startAgain: 'Read again from the first note',
  allDone: 'Every note of this course is ticked.',
  noteOf: 'Note {i} of {m} \u00b7 {course}',
  ticked: 'Ticked',
  notYet: 'Not yet',
  qH: 'Two questions on this note',
  qLine: 'Answer from the note above.',
  qNum: 'Question {i}',
  right: 'Right.',
  wrong: 'Not this one. The note says: {a}.',
  tickedLine: 'Read and both answered: this note is ticked.',
  waitLine: 'Answer both questions to tick this note.',
  nextNote: 'Next note',
  toCourse: 'The course',
  toIndex: 'The Wine class',
  lastNote: 'That was the last note of the course.',
  study: 'House questions: nothing here counts toward a level, a Court bar or the sitting.',
  missing: 'This note is not in the house on this device, so it cannot be read here.',
  noHouse: 'The house is not on this device yet, so the notes cannot be read.',
  regionDoorH: 'The Wine class',
  regionDoorLine: 'The class notes on Burgundy, read one by one with two questions each.',
  hubDoorLine: 'The class notes on the aroma wheel, read one by one with two questions each.',
  sheetDoorLine: 'The class notes on wine words, read one by one with two questions each.',
  rehearseLine: 'Three short courses from the class notes.',
  findH: 'The Wine class',
  findAll: 'Every course of the Wine class'
};
function v88W(key, vars) {
  var s = Object.prototype.hasOwnProperty.call(V88_WORDS, key) ? V88_WORDS[key] : '';
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v88Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v88Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v88List(a) { return Array.isArray(a) ? a : []; }
function v88Str(s) { return typeof s === 'string' ? s.trim() : ''; }
function v88Doc() { try { return (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') ? document : null; } catch (e) { return null; } }
function v88Try(fn, dflt) { try { var v = fn(); return v == null ? dflt : v; } catch (e) { return dflt; } }
function v88Fold(s) { var x = String(s || '').toLowerCase(); try { x = x.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { } return x.replace(/[\u2018\u2019'`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
var V88 = { arg: '', shared: null, ans: {} };
var V88_VIEW = 'wineclass';
var V88_SLOT = 'oot-codex-wineclass-v1';
var V88_CAT = 'Wine class';
var V88_DOORS = { region: 'wine-class-burgundy', hub: 'wine-class-aroma-wheel', sheet: 'wine-class-vocabulary' };
if (typeof V63_STORE !== 'undefined' && V63_STORE && V63_STORE.carried && typeof V63_STORE.carried === 'object') V63_STORE.carried[V88_SLOT] = 'the Wine class notes ticked';

/* =========== 1. the data as read =========== */

function v88Data() { return (typeof CLASS_COURSES !== 'undefined' && CLASS_COURSES && Array.isArray(CLASS_COURSES.courses)) ? CLASS_COURSES : null; }
function v88Courses() { var d = v88Data(); return d ? d.courses.filter(function (c) { return c && /^wine-class-[a-z-]+$/.test(String(c.id || '')) && v88Str(c.title); }) : []; }
function v88Course(id) { var hit = null; v88Courses().some(function (c) { if (c.id === id) { hit = c; return true; } return false; }); return hit; }
function v88Notes(c) { return v88List(c && c.notes).filter(function (n) { return n && /^k-[a-z0-9]+$/.test(String(n.id || '')); }); }
function v88House() { return v88Try(function () { return (typeof v27Current === 'function') ? v27Current() : null; }, null); }
/* the pack's must know of an id: its title and body as the house holds them, a kept mark's value or a plain string */
function v88Val(x) {
  if (typeof x === 'string') return x.trim();
  if (x && typeof x === 'object' && x.by === 'person' && typeof x.value === 'string') return x.value.trim();
  return '';
}
function v88Must(id) {
  var h = v88House(), hit = null;
  v88List(h && h.mustKnows).some(function (m) { if (m && m.id === id) { hit = m; return true; } return false; });
  if (!hit) return null;
  var body = v88Val(hit.body);
  return body ? { id: hit.id, title: v88Str(hit.title), body: body } : null;
}
/* A question held back: its front shared by another question with a different answer, or its answer said twice
   among its options. One front, one right answer. */
function v88Shared() {
  var D = v88Data();
  if (V88.shared && V88.shared.d === D) return V88.shared.ids;
  var by = {}, ids = {};
  v88Courses().forEach(function (c) {
    v88Notes(c).forEach(function (n) {
      v88List(n.questions).forEach(function (q) {
        if (!q || !q.id) return;
        var o = v88List(q.o), ans = v88Fold(o[q.a]);
        if (!ans || o.filter(function (x) { return v88Fold(x) === ans; }).length !== 1) ids[q.id] = 1;
        var k = v88Fold(q.q);
        (by[k] = by[k] || []).push({ id: q.id, a: ans });
      });
    });
  });
  Object.keys(by).forEach(function (k) {
    var a = {};
    by[k].forEach(function (x) { a[x.a] = 1; });
    if (Object.keys(a).length > 1) by[k].forEach(function (x) { ids[x.id] = 1; });
  });
  V88.shared = { d: D, ids: ids };
  return ids;
}
function v88Dealt(n) {
  var held = v88Shared();
  return v88List(n && n.questions).filter(function (q) { return q && q.id && Array.isArray(q.o) && q.o.length === 4 && typeof q.a === 'number' && q.o[q.a] != null && !v88Own(held, q.id); });
}

/* =========== 2. the store =========== */

function v88Read() {
  var v = v88Try(function () {
    if (typeof v63Read === 'function') return v63Read(V88_SLOT);
    var raw = localStorage.getItem(V88_SLOT);
    return raw == null ? null : JSON.parse(raw);
  }, null);
  if (!v || typeof v !== 'object' || Array.isArray(v)) v = {};
  if (!v.notes || typeof v.notes !== 'object' || Array.isArray(v.notes)) v.notes = {};
  return v;
}
function v88Write(v) {
  try {
    if (typeof v63Write === 'function') { v63Write(V88_SLOT, v); return; }
    localStorage.setItem(V88_SLOT, JSON.stringify(v));
  } catch (e) { }
}
function v88NoteRec(st, id) { var r = st.notes[id]; return r && typeof r === 'object' && !Array.isArray(r) ? r : null; }
function v88MarkRead(id) {
  var st = v88Read(), r = v88NoteRec(st, id) || {};
  if (r.read === 1) return;
  r.read = 1;
  st.notes[id] = r;
  v88Write(st);
}
function v88MarkAnswer(noteId, qid) {
  var st = v88Read(), r = v88NoteRec(st, noteId) || {};
  if (!r.a || typeof r.a !== 'object' || Array.isArray(r.a)) r.a = {};
  r.a[qid] = 1;
  st.notes[noteId] = r;
  v88Write(st);
}
/* ticked: read, and every question dealt on it answered */
function v88Ticked(n, st) {
  var r = v88NoteRec(st || v88Read(), n.id);
  if (!r || r.read !== 1) return false;
  var a = r.a && typeof r.a === 'object' ? r.a : {};
  return v88Dealt(n).every(function (q) { return a[q.id] === 1; });
}
function v88Done(c) { var st = v88Read(); return v88Notes(c).filter(function (n) { return v88Ticked(n, st); }).length; }
function v88Next(c) {
  var st = v88Read(), ns = v88Notes(c), hit = null;
  ns.some(function (n) { if (!v88Ticked(n, st)) { hit = n; return true; } return false; });
  return hit;
}

/* =========== 3. the pages =========== */

function v88Head(title, sub) {
  return (typeof v32Head === 'function') ? v32Head(title, sub) : '<div class="viewhead"><h2 tabindex="-1">' + v88Esc(title) + '</h2><div class="sub">' + v88Esc(sub) + '</div></div>';
}
function v88Arg(c, n) { return c.id + (n ? '~' + n.id : ''); }
function v88CourseRows(cls, list) {
  return '<ul class="v25rows v32rows v88-courses ' + (cls || '') + '">' + (list || v88Courses()).map(function (c) {
    return '<li><button type="button" class="v25row" data-v88="open" data-arg="' + v88Esc(c.id) + '" data-v88-course="' + v88Esc(c.id) + '"><span class="v25row-name">' + v88Esc(c.title) + '</span><span class="v25row-line">' + v88Esc(v88W('courseRow', { n: v88Done(c), m: v88Notes(c).length })) + '</span></button></li>';
  }).join('') + '</ul>';
}
function v88IndexHtml() {
  return '<div class="v25page v32-root v88-page" id="v88-page" data-v88-page="index">' + v88Head(v88W('pageH'), v88W('indexSub'))
    + '<p class="v88-lead">' + v88Esc(v88W('indexLead')) + '</p>' + v88CourseRows('v88-index') + '<p class="v88-study">' + v88Esc(v88W('study')) + '</p></div>';
}
function v88ContinueHtml(c) {
  var next = v88Next(c), first = v88Notes(c)[0];
  if (!first) return '';
  var to = next || first;
  return '<div class="v28-btnrow v88-acts"><button type="button" class="btn gold" data-v88="open" data-arg="' + v88Esc(v88Arg(c, to)) + '" id="v88-continue">' + v88Esc(next ? v88W('continueGo') : v88W('startAgain')) + '</button></div>'
    + (next ? '' : '<p class="v88-line" id="v88-alldone">' + v88Esc(v88W('allDone')) + '</p>');
}
function v88CourseHtml(c) {
  var st = v88Read(), ns = v88Notes(c);
  var html = '<div class="v25page v32-root v88-page" id="v88-page" data-v88-page="course" data-v88-course="' + v88Esc(c.id) + '">' + v88Head(c.title, v88W('courseSub'));
  html += '<p class="v88-count" id="v88-count" data-n="' + v88Done(c) + '" data-m="' + ns.length + '">' + v88Esc(v88W('courseRow', { n: v88Done(c), m: ns.length })) + '</p>';
  html += v88ContinueHtml(c);
  html += '<ol class="v25rows v32rows v88-notes">' + ns.map(function (n) {
    var t = v88Ticked(n, st), m = v88Must(n.id);
    return '<li><button type="button" class="v25row" data-v88="open" data-arg="' + v88Esc(v88Arg(c, n)) + '" data-v88-note="' + v88Esc(n.id) + '" data-v88-tick="' + (t ? 1 : 0) + '"><span class="v25row-name">' + v88Esc(m ? m.title : n.title) + '</span><span class="v25row-line">' + v88Esc(t ? v88W('ticked') : v88W('notYet')) + '</span></button></li>';
  }).join('') + '</ol>';
  return html + '<p class="v88-study">' + v88Esc(v88W('study')) + '</p><p class="v88-up"><button type="button" class="btn small ghost" data-v88="open" data-arg="" id="v88-up-index">' + v88Esc(v88W('toIndex')) + '</button></p></div>';
}
function v88QuestionsHtml(c, n) {
  var qs = v88Dealt(n), st = v88Read(), ticked = v88Ticked(n, st);
  var html = '<section class="card v88-qs" id="v88-qs" aria-labelledby="v88-qs-h" data-v88-note="' + v88Esc(n.id) + '"><h3 class="secgroup" id="v88-qs-h">' + v88Esc(v88W('qH')) + '</h3><p class="v88-line">' + v88Esc(v88W('qLine')) + '</p>';
  qs.forEach(function (q, i) {
    var got = v88Own(V88.ans, q.id) ? V88.ans[q.id] : null;
    html += '<div class="v88-q" id="v88-q-' + v88Esc(q.id) + '" data-v88-q="' + v88Esc(q.id) + '"' + (got === null ? '' : ' data-v88-got="' + got + '"') + '><p class="v88-qnum">' + v88Esc(v88W('qNum', { i: i + 1 })) + '</p><p class="v88-stem">' + v88Esc(q.q) + '</p><div class="v88-opts">';
    q.o.forEach(function (o, k) {
      var cls = got === null ? '' : (k === q.a ? ' v88-right' : (k === got ? ' v88-wrongpick' : ''));
      html += '<button type="button" class="btn ghost v88-opt' + cls + '" data-v88="pick" data-q="' + v88Esc(q.id) + '" data-i="' + k + '"' + (got === null ? '' : ' disabled') + '>' + v88Esc(o) + '</button>';
    });
    html += '</div>';
    if (got !== null) html += '<p class="v88-said" aria-live="polite">' + v88Esc(got === q.a ? v88W('right') : v88W('wrong', { a: q.o[q.a] })) + '</p>';
    html += '</div>';
  });
  html += '<p class="v88-tick" id="v88-tick" data-v88-tick="' + (ticked ? 1 : 0) + '">' + v88Esc(ticked ? v88W('tickedLine') : v88W('waitLine')) + '</p>';
  var ns = v88Notes(c), at = ns.indexOf(n), next = ns[at + 1];
  html += '<div class="v28-btnrow v88-acts">' + (next ? '<button type="button" class="btn gold" data-v88="open" data-arg="' + v88Esc(v88Arg(c, next)) + '" id="v88-next">' + v88Esc(v88W('nextNote')) + '</button>' : '')
    + '<button type="button" class="btn ghost" data-v88="open" data-arg="' + v88Esc(c.id) + '" id="v88-tocourse">' + v88Esc(v88W('toCourse')) + '</button></div>';
  if (!next) html += '<p class="v88-line">' + v88Esc(v88W('lastNote')) + '</p>';
  return html + '</section>';
}
function v88NoteHtml(c, n) {
  var ns = v88Notes(c), m = v88Must(n.id);
  var html = '<div class="v25page v32-root v88-page" id="v88-page" data-v88-page="note" data-v88-course="' + v88Esc(c.id) + '" data-v88-note="' + v88Esc(n.id) + '">';
  if (!m) {
    html += v88Head(n.title, v88W('noteOf', { i: ns.indexOf(n) + 1, m: ns.length, course: c.title }));
    return html + '<p class="v88-line" id="v88-missing">' + v88Esc(v88House() ? v88W('missing') : v88W('noHouse')) + '</p><p class="v88-up"><button type="button" class="btn small ghost" data-v88="open" data-arg="' + v88Esc(c.id) + '">' + v88Esc(v88W('toCourse')) + '</button></p></div>';
  }
  v88MarkRead(n.id);
  html += v88Head(m.title, v88W('noteOf', { i: ns.indexOf(n) + 1, m: ns.length, course: c.title }));
  html += '<section class="card v88-note" id="v88-note"><p class="v88-body" id="v88-body">' + v88Esc(m.body) + '</p></section>';
  html += v88QuestionsHtml(c, n);
  return html + '<p class="v88-study">' + v88Esc(v88W('study')) + '</p></div>';
}
function v88Parse(arg) {
  var s = String(arg || ''), i = s.indexOf('~');
  var c = v88Course(i < 0 ? s : s.slice(0, i));
  if (!c) return { c: null, n: null };
  var nid = i < 0 ? '' : s.slice(i + 1), n = null;
  if (nid) v88Notes(c).some(function (x) { if (x.id === nid) { n = x; return true; } return false; });
  return { c: c, n: n };
}
function v88PageHtml(arg) {
  var p = v88Parse(arg);
  if (!p.c) return v88IndexHtml();
  if (!p.n) return v88CourseHtml(p.c);
  return v88NoteHtml(p.c, p.n);
}
(function () {
  try {
    if (typeof V32_PARENT !== 'undefined' && V32_PARENT) V32_PARENT[V88_VIEW] = 'houserehearsal';
    if (typeof V32_OWNER !== 'undefined' && V32_OWNER && v88Own(V32_OWNER, 'houserecite')) V32_OWNER[V88_VIEW] = V32_OWNER.houserecite;
  } catch (e) { }
  try {
    if (typeof V25_VIEWS !== 'undefined' && V25_VIEWS) V25_VIEWS[V88_VIEW] = function () {
      var html = v88PageHtml(V88.arg);
      if (typeof v32Build === 'function') return v32Build(html);
      var box = document.createElement('div');
      box.innerHTML = html;
      return box;
    };
    if (typeof V25_GO !== 'undefined' && V25_GO) V25_GO[V88_VIEW] = function (arg) { v88Open(arg == null ? '' : String(arg)); };
  } catch (e) { }
})();
if (typeof v32Apply === 'function') {
  var _v88Apply = v32Apply;
  v32Apply = function (r) {
    try { if (r && r.view === V88_VIEW) V88.arg = String(r.arg || ''); } catch (e) { }
    return _v88Apply.apply(this, arguments);
  };
}
if (typeof v32Arg === 'function') {
  var _v88Arg = v32Arg;
  v32Arg = function (v) {
    if (v === V88_VIEW) return String(V88.arg || '');
    return _v88Arg.apply(this, arguments);
  };
}
/* Back: a note to its course, a course to the Wine class, the Wine class to Rehearse. */
if (typeof v32ParentRoute === 'function') {
  var _v88ParentRoute = v32ParentRoute;
  v32ParentRoute = function () {
    try {
      if (S.view === V88_VIEW) {
        var p = v88Parse(V88.arg);
        if (p.c && p.n) return { view: V88_VIEW, arg: p.c.id };
        if (p.c) return { view: V88_VIEW, arg: '' };
        return { view: 'houserehearsal' };
      }
    } catch (e) { }
    return _v88ParentRoute.apply(this, arguments);
  };
}
function v88Open(arg) {
  V88.arg = arg || '';
  var p = v88Parse(V88.arg);
  if (p.n) v88Notes(p.c).forEach(function (n) { if (n === p.n) v88Dealt(n).forEach(function (q) { delete V88.ans[q.id]; }); });
  if (typeof v32Go === 'function') v32Go({ view: V88_VIEW, arg: V88.arg }, 'push');
}

/* =========== 4. the answers, as house questions =========== */

function v88IsHouseId(k) {
  if (typeof k !== 'string') return false;
  var bare = k.indexOf('|') > -1 ? k.slice(k.lastIndexOf('|') + 1) : k;
  return /^wcq-[0-9a-f]{10}$/.test(bare);
}
function v88Question(qid) {
  var hit = null;
  v88Courses().some(function (c) {
    return v88Notes(c).some(function (n) { return v88Dealt(n).some(function (q) { if (q.id === qid) { hit = { c: c, n: n, q: q }; return true; } return false; }); });
  });
  return hit;
}
function v88Record(q, ok) {
  try {
    if (typeof v27RecordHouse === 'function') return v27RecordHouse(q.id, V88_CAT, q.q, !!ok);
    if (typeof statRecord === 'function') statRecord({ id: q.id, cat: V88_CAT, q: q.q }, !!ok);
  } catch (e) { }
  return q.id;
}
function v88Pick(qid, i) {
  var x = v88Question(qid);
  if (!x || v88Own(V88.ans, qid)) return false;
  var k = Number(i);
  if (!(k >= 0 && k < 4)) return false;
  V88.ans[qid] = k;
  v88Record(x.q, k === x.q.a);
  v88MarkAnswer(x.n.id, qid);
  var doc = v88Doc(), sec = doc ? doc.getElementById('v88-qs') : null;
  if (sec) {
    var t = doc.createElement('div');
    t.innerHTML = v88QuestionsHtml(x.c, x.n);
    if (t.firstChild) sec.parentNode.replaceChild(t.firstChild, sec);
    try { var said = doc.querySelector('#v88-q-' + qid + ' .v88-said'); if (said && typeof said.focus === 'function') { said.setAttribute('tabindex', '-1'); said.focus({ preventScroll: true }); } } catch (e) { }
  }
  return true;
}
if (typeof v27IsHouseKey === 'function') {
  var _v88IsHouseKey = v27IsHouseKey;
  v27IsHouseKey = function (k) { return v88IsHouseId(k) || _v88IsHouseKey.apply(this, arguments); };
}
if (typeof v27IsHouseQ === 'function') {
  var _v88IsHouseQ = v27IsHouseQ;
  v27IsHouseQ = function (q) { return !!(q && v88IsHouseId(q.id)) || _v88IsHouseQ.apply(this, arguments); };
}

/* =========== 5. the doors =========== */

function v88Node(doc, html) { var t = doc.createElement('div'); t.innerHTML = html; return t.firstChild; }
function v88DoorHtml(id, cid, line) {
  var c = v88Course(cid);
  if (!c) return '';
  return '<ul class="v25rows v32rows v88-door" id="' + id + '"><li><button type="button" class="v25row" data-v88="open" data-arg="' + v88Esc(c.id) + '" data-v88-course="' + v88Esc(c.id) + '"><span class="v25row-name">' + v88Esc(v88W('pageH') + ': ' + c.title) + '</span><span class="v25row-line">' + v88Esc(line + ' ' + v88W('courseRow', { n: v88Done(c), m: v88Notes(c).length })) + '</span></button></li></ul>';
}
/* the Burgundy region page, whichever sheet is chosen: after codex69's chapter */
function v88RegionDoor(root) {
  var doc = v88Doc(), key = '';
  try { key = (typeof v32Arg === 'function') ? String(v32Arg('region') || '') : ''; } catch (e) { key = ''; }
  if (!doc || key !== 'burgundy' || root.querySelector('#v88-region')) return;
  var html = v88DoorHtml('v88-regionrows', V88_DOORS.region, v88W('regionDoorLine'));
  if (!html) return;
  var node = v88Node(doc, '<section class="card v88-regiondoor" id="v88-region" aria-labelledby="v88-region-h"><h3 class="secgroup" id="v88-region-h">' + v88Esc(v88W('regionDoorH')) + '</h3>' + html + '</section>');
  var at = root.querySelector('#v69-chapter');
  if (at && at.parentNode) { at.parentNode.insertBefore(node, at.nextSibling); return; }
  var page = root.querySelector('.v39-article') || root, head = page.querySelector('.viewhead');
  if (head && head.parentNode) head.parentNode.insertBefore(node, head.nextSibling); else page.appendChild(node);
}
/* the tasting hub: after codex71's hub, inside Grapes' Tasting */
function v88HubDoor(root) {
  var doc = v88Doc(), hub = root.querySelector('#v71-hub');
  if (!doc || !hub || !hub.parentNode || root.querySelector('#v88-hub')) return;
  var html = v88DoorHtml('v88-hub', V88_DOORS.hub, v88W('hubDoorLine'));
  if (html) hub.parentNode.insertBefore(v88Node(doc, html), hub.nextSibling);
}
/* Brennan's Rehearse: all three, after the service practical's door or the rehearsal doors */
function v88RehearseDoor(root) {
  var doc = v88Doc();
  if (!doc || root.querySelector('#v88-rehearse')) return;
  var at = root.querySelector('#v72-rdoor') || root.querySelector('#v65-doors');
  if (!at || !at.parentNode || !v88Courses().length) return;
  var node = v88Node(doc, '<section class="v88-rehearse" id="v88-rehearse" aria-labelledby="v88-rehearse-h"><h3 class="secgroup" id="v88-rehearse-h">' + v88Esc(v88W('pageH')) + '</h3><p class="v88-line">' + v88Esc(v88W('rehearseLine')) + '</p>' + v88CourseRows('v88-rehearserows') + '</section>');
  at.parentNode.insertBefore(node, at.nextSibling);
}
function v88AfterDraw() {
  var doc = v88Doc();
  if (!doc || typeof S === 'undefined' || !S) return;
  var root = doc.getElementById('view') || doc.getElementById('app') || doc.body;
  if (!root) return;
  if (S.view === 'region') { try { v88RegionDoor(root); } catch (e) { } }
  if (S.view === 'grapes') { try { v88HubDoor(root); } catch (e) { } }
  if (S.view === 'houserehearsal') { try { v88RehearseDoor(root); } catch (e) { } }
}
if (typeof v78AfterDraw === 'function') {
  var _v88AfterDraw = v78AfterDraw;
  v78AfterDraw = function () {
    var out = _v88AfterDraw.apply(this, arguments);
    try { v88AfterDraw(); } catch (e) { }
    return out;
  };
}
/* the service practical's sheet: the vocabulary under its menu */
if (typeof v72MenuHtml === 'function') {
  var _v88MenuHtml = v72MenuHtml;
  v72MenuHtml = function () {
    var html = String(_v88MenuHtml.apply(this, arguments) || '');
    try { if (html.indexOf('id="v88-sheet"') < 0) html += v88DoorHtml('v88-sheet', V88_DOORS.sheet, v88W('sheetDoorLine')); } catch (e) { }
    return html;
  };
}
/* Find: "wine class", "class notes" or "aroma wheel" lists the three, a course the words name first. */
var V88_FIND = /(^| )(wine class|class notes?|aroma wheel)( |$)/;
function v88FindHtml(q) {
  var f = v88Fold(q);
  if (!f || !V88_FIND.test(f) || !v88Courses().length) return '';
  var list = v88Courses().slice();
  if (/(^| )aroma wheel( |$)/.test(f)) list = list.filter(function (c) { return c.id === V88_DOORS.hub; }).concat(list.filter(function (c) { return c.id !== V88_DOORS.hub; }));
  var rows = list.map(function (c) {
    return '<li><button type="button" class="secbtn" data-v88="open" data-arg="' + v88Esc(c.id) + '"><span>' + v88Esc(v88W('pageH') + ': ' + c.title) + '</span><span class="n">' + v88Esc(v88W('courseRow', { n: v88Done(c), m: v88Notes(c).length })) + '</span></button></li>';
  }).join('') + '<li><button type="button" class="secbtn" data-v88="open" data-arg=""><span>' + v88Esc(v88W('findAll')) + '</span></button></li>';
  return '<section class="v88-find" id="v88-find"><h3 class="secgroup">' + v88Esc(v88W('findH')) + '</h3><ul class="v32hits">' + rows + '</ul></section>';
}
if (typeof v32SearchResults === 'function') {
  var _v88SearchResults = v32SearchResults;
  v32SearchResults = function (q) {
    var html = _v88SearchResults.apply(this, arguments);
    try { var add = v88FindHtml(q); if (add) html = add + (html || ''); } catch (e) { }
    return html;
  };
}

/* =========== the taps =========== */

function v88Click(ev) {
  var t = ev && ev.target;
  var node = t && t.closest ? t.closest('[data-v88]') : null;
  if (!node || node.disabled) return;
  var act = node.getAttribute('data-v88');
  if (['open', 'pick'].indexOf(act) < 0) return;
  ev.preventDefault();
  if (typeof ev.stopPropagation === 'function') ev.stopPropagation();
  if (act === 'pick') { v88Pick(node.getAttribute('data-q') || '', node.getAttribute('data-i')); return; }
  try { if (node.closest('#v72-sheet') && typeof v72Close === 'function') v72Close(); } catch (e) { }
  try { if (typeof v32Remember === 'function') v32Remember(node); } catch (e) { }
  v88Open(node.getAttribute('data-arg') || '');
}
(function () {
  var doc = v88Doc();
  if (!doc || typeof doc.addEventListener !== 'function') return;
  try { doc.addEventListener('click', v88Click, true); } catch (e) { }
})();

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v88-style'); if (had && had.id === 'v88-style') return; }
  var css = document.createElement('style');
  css.id = 'v88-style';
  css.textContent = [
    '.wrap .v88-page,.wrap .v88-find,.wrap .v88-regiondoor,.wrap .v88-door,.wrap .v88-rehearse{overflow-wrap:anywhere;max-width:100%}',
    '.wrap .v88-note,.wrap .v88-qs,.wrap .v88-regiondoor{margin:12px 0;text-align:left}',
    '.wrap .v88-body{margin:6px 0;line-height:1.55}',
    '.wrap .v88-q{margin:14px 0 6px}',
    '.wrap .v88-qnum{margin:0;font-size:.85em;opacity:.85}',
    '.wrap .v88-stem{margin:4px 0 8px;font-weight:600}',
    '.wrap .v88-opts{display:flex;flex-direction:column;gap:8px}',
    '.wrap .v88-opt{min-height:44px;width:100%;max-width:100%;white-space:normal;text-align:left}',
    '.wrap .v88-opt[disabled]{opacity:.75;cursor:default}',
    '.wrap .v88-opt.v88-right{opacity:1;border-color:var(--gold,#b8954a);font-weight:600}',
    '.wrap .v88-opt.v88-wrongpick{opacity:1;text-decoration:line-through}',
    '.wrap .v88-said,.wrap .v88-tick{margin:8px 0}',
    '.wrap .v88-tick{font-weight:600}',
    '.wrap .v88-up{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}',
    '.wrap .v88-up .btn,.wrap .v88-acts .btn{min-height:44px;max-width:100%;white-space:normal}',
    '.wrap .v88-study,.wrap .v88-lead,.wrap .v88-line,.wrap .v88-count{margin:6px 0;font-size:.95em;opacity:.9}',
    '.wrap .v88-rehearse{margin:12px 0}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();

/* =========== the cold address =========== */

/* A reload on a Wine class address: codex32 read the address before this
   layer registered its view, so it is read again here, once, and the first
   render replaces (codex56's way). This block stays last. */
(function () {
  try {
    if (typeof V32 === 'undefined' || !V32 || V32.moved || typeof v32Parse !== 'function' || typeof v32Apply !== 'function') return;
    var hash = typeof V32.initialHash === 'string' ? V32.initialHash : '';
    if (!hash && typeof location !== 'undefined' && location && typeof location.hash === 'string') hash = location.hash;
    var m = /^#\/v\/([a-z0-9]+)(\/|$)/.exec(hash);
    if (!m || m[1] !== V88_VIEW) return;
    var r = v32Parse(hash);
    if (!r) return;
    v32Apply(r, typeof v32CurState === 'function' ? v32CurState() : null);
    V32.pend = 'replace';
  } catch (e) { }
})();
