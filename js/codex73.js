/* ================== CODEX LXXIII: THE CHAINED SESSION ==================

   The review's wave 5, the 5c row. Loaded after codex72.js and before
   boot.js. It edits no earlier layer and no data body; its one wrapper
   (render) is typeof guarded and outermost, and the layer declares with var
   and function only. Every string it shows lives in V73_WORDS (read by
   v73W); its CSS lives in its own v73-style element. It draws one sheet of
   its own (#v73-sheet), outside the view, so no address is minted and no
   render empties it.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. THE CHAINED SESSION behind Start on Home's Today card: one sitting, in
      order. The floor (Before service's pours aloud, when the meal has a pour
      not yet said today); the cards due across every schedule as one deck
      (the house's, the Wine Atlas's, the Grapes', the producers', the
      Champagne houses' and the Court's own); the questions due as one pool
      (the level's, the Wine Atlas's and the Court's), each question once;
      something new from the step in hand (codex70's syllabus subject); a line
      said aloud (a served dish and its glass). Every grade is written through
      the grading function its store already has (v32Grade for a card,
      statRecord for a question, v65Quick for a pour said aloud) at the tap,
      before the session moves on; End stops at any point and keeps what was
      done; a part with nothing due is skipped and said so; a fresh device is
      offered something new, never an empty session.
   2. TEST ME on a syllabus subject page (its own questions), and before a
      chapter whose questions he has never met, an offer of three of them,
      drawn in the page and skippable, never on a page opened from the floor
      or from a door inside a run.
   3. PROGRESS under More: by the Court's subject with a house column, by
      Brennan's section, and the week (answers and runs by day), read only
      from the stores that exist. It carries no readiness figure of its own:
      the sitting card stays the one.
   A house drill counts toward no bar; a past wine or a past dish is never
   dealt; the stored level is never moved; nothing here claims the Court's
   clocks or says the reader is fit to sit. */

var V73_WORDS = {
  start: 'Start',
  startLine: 'One sitting: the floor, the cards due, the questions due, something new, a line aloud.',
  sheetH: 'Today\'s session',
  testH: 'Test me',
  offerH: 'Three questions first',
  progressH: 'Progress',
  close: 'Close',
  end: 'End here',
  p_floor: 'The floor',
  p_cards: 'The cards due',
  p_questions: 'The questions due',
  p_new: 'Something new',
  p_aloud: 'A line aloud',
  pNow: 'Now',
  pAhead: 'Ahead',
  pDone: 'Done: {n}',
  pSkip: 'Nothing due, skipped',
  pSkipFloor: 'Every pour of the meal said today, skipped',
  pSkipHouse: 'No house on this device, skipped',
  pSkipNew: 'Nothing new left on this step, skipped',
  pLeft: 'Left for another sitting',
  partOf: '{name}: {i} of {n}',
  floorLine: 'Before service, {meal}: say each pour aloud as you would at the table, then check it against the card.',
  floorAsk: 'Say the {wine} aloud.',
  cardsLine: 'Every card due today, from every schedule, in one deck.',
  cardsMore: 'The first {n} of {m} due; the rest stay due for another sitting.',
  questionsLine: 'Every question due today, each once.',
  questionsMore: 'The first {n} of {m} due; the rest stay due for another sitting.',
  newLine: 'From the step in hand: {name}.',
  aloudLine: 'One last line, aloud.',
  aloudAsk: 'The table orders the {dish}. Say the glass you would pour, aloud.',
  show: 'Show',
  theTen: 'The card says:',
  said: 'Said it',
  again: 'Needs practice',
  got: 'Got it',
  miss: 'Again',
  check: 'Check',
  yours: 'Your answer',
  right: 'Right.',
  wrong: 'Not this time. The answer: {a}',
  hadIt: 'I had it',
  next: 'Next',
  src_house: 'Our list',
  src_region: 'Wine Atlas',
  src_gtable: 'Grapes',
  src_flag: 'Producers',
  src_champ: 'Champagne houses',
  src_service: 'The Court\'s service cards',
  src_court: 'The Court\'s rows',
  src_level: 'Questions at {level}',
  src_atlasq: 'Wine Atlas',
  src_courtq: 'The Court\'s questions',
  src_village: 'Village',
  doneH: 'The session is over',
  endedH: 'Ended here',
  kept: 'Kept: {n} graded, each in its own record as you went.',
  keptNone: 'Nothing graded this time.',
  doneParts: 'What was done',
  again2: 'Close',
  testLine: 'Ten of {name}\'s own questions, Village and the Court\'s, each kept where the subject keeps it.',
  testNone: 'This subject holds no questions.',
  testBtn: 'Test me',
  offerLine: 'You have not met this chapter\'s questions yet. Three of them before you read?',
  offerGo: 'Three questions',
  offerSkip: 'Skip',
  offerDone: 'Three of the chapter\'s questions, before you read.',
  progRow: 'Progress',
  progRowLine: 'By the Court\'s subject, by Brennan\'s section, and the week',
  progLine: 'Counts from the records this device already keeps. The sitting card on CMS stays the one reading of the sitting.',
  bySubject: 'By the Court\'s subject',
  bySection: 'By Brennan\'s section',
  week: 'The week',
  cSubject: 'Subject',
  cHeld: 'Questions held',
  cCards: 'Cards learnt',
  cHouse: 'Brennan\'s wines, right last time',
  cSection: 'Section',
  cWines: 'Wines',
  cRight: 'Right last time',
  cDue: 'Due today',
  cNew: 'Not yet asked',
  cDay: 'Day',
  cAnswers: 'Answers',
  cRuns: 'Runs',
  mOfN: '{m} of {n}',
  none: 'None',
  houseNote: 'Brennan\'s wines are counted apart: house practice counts toward no bar.',
  heldNote: 'Held: right twice running at Village.',
  weekNote: 'Answers are every question graded that day; runs are the rounds the record keeps.',
  noHouse: 'No house on this device.'
};
function v73W(key, vars) {
  var s = Object.prototype.hasOwnProperty.call(V73_WORDS, key) ? V73_WORDS[key] : key;
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v73Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v73Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v73List(a) { return Array.isArray(a) ? a : []; }
function v73Obj(o) { return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; }
function v73Doc() { try { return (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') ? document : null; } catch (e) { return null; } }
function v73Try(fn, dflt) { try { var v = fn(); return v == null ? dflt : v; } catch (e) { return dflt; } }
function v73Save() { try { if (typeof stSave === 'function') stSave(); } catch (e) { } }
function v73House() { return v73Try(function () { return (typeof v32HasHouse === 'function' && v32HasHouse() && typeof v28House === 'function') ? v28House() : null; }, null); }
function v73Past(x) { try { return (typeof v60IsPast === 'function') ? !!v60IsPast(x) : /^\s*Past /.test(String(x && x.section || '')); } catch (e) { return false; } }
function v73KV(x, k) { var f = x ? x[k] : null; return (f && typeof f === 'object' && f.by === 'person') ? f.value : null; }
function v73Wines(h) { return v73List(h && h.wines).filter(function (w) { return w && w.id && w.name && !v73Past(w); }); }
function v73Dishes(h) { return v73List(h && h.dishes).filter(function (d) { return d && d.id && d.name && !v73Past(d); }); }
function v73Day() { return v73Try(function () { return (typeof today === 'function') ? today() : new Date().toISOString().slice(0, 10); }, ''); }
var V73_CAP = 30, V73_NEW = 5, V73_TEST = 10, V73_OFFER = 3;
var V73 = { run: null, panel: '', last: '', tap: null, page: null, skipped: {} };

/* =========== the grading doors: each store's own =========== */

/* a card through codex32's one grading function, so every layer's wrapper writes the store its kind belongs to */
function v73GradeCard(c, got) {
  if (!c || typeof v32Grade !== 'function') return false;
  var had = S._v32run, fc = S.fc;
  S._v32run = { v32: 1, deckId: 'v73', kind: c.kind, label: '', cards: [c], deck: [0], flip: true, done: 0, again: 0, total: 1, missed: [], dir: 'n2p', filter: 'all', after: null };
  try { v32Grade(!!got); } finally { S._v32run = had; S.fc = fc; }
  v73Save();
  return true;
}
/* a question as core's own answer does it: the miss list, then statRecord */
function v73GradeQ(q, ok) {
  if (!q) return false;
  try { if (ok) { if (typeof missRemove === 'function' && S.mode === 'review') missRemove(q); } else if (typeof missAdd === 'function') missAdd(q); } catch (e) { }
  statRecord(q, !!ok);
  return true;
}
/* a pour said aloud: codex65's practice mark, never a pass */
function v73GradePour(id, said) {
  if (!id || typeof v65Quick !== 'function') return false;
  v65Quick(id, said ? 'said' : 'again');
  v73Save();
  return true;
}
function v73Key(q) { return v73Try(function () { return (typeof V51_KEYS !== 'undefined' && V51_KEYS && V51_KEYS.has(q)) ? V51_KEYS.get(q) : qKey(q); }, ''); }
function v73Village(list) { try { if (typeof v63ExplicitKeys === 'function') v63ExplicitKeys(list); } catch (e) { } return list; }

/* =========== the parts =========== */

function v73Meal(h) { return v73Try(function () { return v65Meal(h); }, ''); }
function v73FloorItems() {
  var h = v73House();
  if (!h || typeof v65Pours !== 'function') return { items: [], why: 'pSkipHouse' };
  var meal = v73Meal(h), live = {};
  v73Wines(h).forEach(function (w) { live[w.id] = w; });
  var ids = v73Try(function () { return v65Pours(h, meal); }, []).filter(function (id) { return live[id] && !v73Try(function () { return v65Said(id); }, false); });
  return { items: ids.map(function (id) { var l = v73KV(live[id], 'lines') || {}; return { t: 'pour', id: id, name: live[id].name, line: String(l.s10 || '') }; }), why: 'pSkipFloor', meal: meal };
}
function v73CourtCard(key) {
  var m = /^([sr]):(.+)$/.exec(String(key || ''));
  if (!m) return null;
  if (m[1] === 's') {
    var sv = v73Try(function () { return v39ServiceCards(); }, []);
    for (var i = 0; i < sv.length; i++) if (sv[i] && sv[i].id === m[2]) return sv[i];
    return null;
  }
  var r = /^cms:([^/]+)\//.exec(m[2]);
  var d = r ? v73Try(function () { return v70SubjectData(r[1]); }, null) : null;
  var found = null;
  v73List(d && d.cards).some(function (c) { if (c[0] === m[2]) { found = { id: c[0], kind: 'region', front: c[1], back: c[2], label: d.name }; return true; } return false; });
  return found;
}
function v73CardItems() {
  var out = [], seen = {};
  var add = function (c, src) {
    if (!c || !c.id || !c.kind) return;
    var k = c.kind + '|' + c.id;
    if (seen[k]) return;
    seen[k] = 1;
    out.push({ t: 'card', c: c, src: src });
  };
  var h = v73House();
  if (h && typeof v65Due === 'function' && typeof v32HouseCards === 'function') {
    var live = {};
    v73Wines(h).forEach(function (w) { live[w.id] = 1; });
    v73Try(function () { return v32HouseCards(v65Due().filter(function (id) { return live[id]; })); }, []).forEach(function (c) { add(c, 'house'); });
  }
  if (typeof v56Due === 'function') v73Try(function () { return v56Due().cards; }, []).forEach(function (c) { add(c, 'region'); });
  if (typeof v57DueCards === 'function') v73Try(function () { return v57DueCards(); }, []).forEach(function (c) { add(c, 'gtable'); });
  if (typeof v58DueCards === 'function') v73Try(function () { return v58DueCards(); }, []).forEach(function (c) { add(c, 'flag'); });
  if (h && typeof v59DueCards === 'function') v73Try(function () { return v59DueCards(); }, []).forEach(function (c) { add(c, 'champ'); });
  if (typeof v63CourtDue === 'function') v73Try(function () { return v63CourtDue(); }, []).forEach(function (k) { if (/^[sr]:/.test(k)) add(v73CourtCard(k), k.charAt(0) === 's' ? 'service' : 'court'); });
  return out;
}
function v73QuestionItems(seen) {
  var out = [];
  var add = function (q, src) {
    if (!q || !q.id || !q.q) return;
    var k = v73Key(q);
    if (seen[q.id] || (k && seen['k:' + k])) return;
    seen[q.id] = 1;
    if (k) seen['k:' + k] = 1;
    out.push({ t: 'q', q: q, src: src });
  };
  if (typeof dueList === 'function') v73Try(function () { return dueList(); }, []).forEach(function (q) { add(q, 'level'); });
  if (typeof v56Due === 'function') v73Try(function () { return v56Due().qs; }, []).forEach(function (q) { add(q, 'atlasq'); });
  if (typeof v63CourtDue === 'function' && typeof v63CourtQs === 'function') {
    var by = v73Try(function () { return v63CourtQs(); }, {});
    var cq = v73Try(function () { return v63CourtDue(); }, []).filter(function (k) { return k.indexOf('q:') === 0 && v73Own(by, k.slice(2)); }).map(function (k) { return by[k.slice(2)]; });
    v73Village(cq).forEach(function (q) { add(q, 'courtq'); });
  }
  return out;
}
/* the step in hand: the subject last opened here, else the last one marked read, else the first not done */
function v73Subjects() { return v73Try(function () { return CODEX_SYLLABUS.subjects; }, []).filter(function (s) { return s && s.id; }); }
function v73StepSubject() {
  var subs = v73Subjects();
  var has = function (id) { return subs.some(function (s) { return s.id === id; }); };
  if (V73.last && has(V73.last)) return V73.last;
  var read = v73Obj(v73Try(function () { return v70Sit().read; }, {})), best = '', bd = '';
  ['chapter', 'producers'].forEach(function (k) { var o = v73Obj(read[k]); Object.keys(o).forEach(function (id) { if (has(id) && String(o[id]) > bd) { bd = String(o[id]); best = id; } }); });
  if (best) return best;
  var first = '';
  subs.some(function (s) { var p = v73Try(function () { return v70Parts(s.id); }, []); if (p.some(function (x) { return !x.done; })) { first = s.id; return true; } return false; });
  return first || (subs[0] ? subs[0].id : '');
}
function v73VillageQs(ids) {
  var want = {};
  v73List(ids).forEach(function (id) { want[id] = 1; });
  var bank = v73Try(function () { return LEVELS.certified.bank; }, []);
  var court = v73Try(function () { return v63CourtQs(); }, {});
  var out = bank.filter(function (q) { return q && v73Own(want, q.id); });
  Object.keys(want).forEach(function (id) { if (v73Own(court, id)) out.push(court[id]); });
  return v73Village(out);
}
function v73Unseen(q) { var k = v73Key(q); return !(k && typeof ST !== 'undefined' && ST && ST.q && ST.q[k]); }
function v73NewFrom(sid, seen) {
  var d = v73Try(function () { return v70SubjectData(sid); }, null);
  if (!d) return [];
  var parts = v73Try(function () { return v70Parts(sid); }, []);
  var next = '';
  parts.some(function (p) { if (!p.done) { next = p.key; return true; } return false; });
  var cards = v73List(d.cards).map(function (c) { return { id: c[0], kind: 'region', front: c[1], back: c[2], label: d.name }; })
    .filter(function (c) { return c.front && c.back && !seen['c|' + c.id] && !v73Try(function () { return v32Latest(c.id); }, null); });
  var qs = v73VillageQs(v73List(d.questions).concat(v73List(d.court))).filter(function (q) { return v73Unseen(q) && !seen[q.id] && !seen['k:' + v73Key(q)]; });
  var ci = cards.map(function (c) { return { t: 'card', c: c, src: 'court' }; });
  var qi = qs.map(function (q) { return { t: 'q', q: q, src: 'village' }; });
  var order = (next === 'village' || next === 'court') ? qi.concat(ci) : ci.concat(qi);
  return order.slice(0, V73_NEW);
}
function v73NewItems(seen) {
  var subs = v73Subjects(), first = v73StepSubject();
  var ids = [first].concat(subs.map(function (s) { return s.id; }).filter(function (id) { return id !== first; }));
  for (var i = 0; i < ids.length; i++) {
    var items = v73NewFrom(ids[i], seen);
    if (items.length) {
      items.forEach(function (it) { if (it.t === 'q') { seen[it.q.id] = 1; seen['k:' + v73Key(it.q)] = 1; } });
      return { items: items, sid: ids[i] };
    }
  }
  return { items: [], sid: first };
}
function v73AloudItems() {
  var h = v73House();
  if (!h) return { items: [], why: 'pSkipHouse' };
  var live = {};
  v73Wines(h).forEach(function (w) { live[w.id] = w; });
  var list = v73Dishes(h).filter(function (d) { var p = v73KV(d, 'pairing'); return !!(p && p.wineId && live[p.wineId] && String(p.sayIt || '').trim()); });
  if (!list.length) return { items: [], why: 'pSkip' };
  var d = list[Math.floor(Math.random() * list.length)], p = v73KV(d, 'pairing');
  return { items: [{ t: 'aloud', dish: d.id, name: d.name, wine: p.wineId, line: String(p.sayIt) }], why: 'pSkip' };
}

/* =========== the run =========== */

function v73Part(key, items, why, extra) {
  var p = { key: key, items: items || [], why: why || 'pSkip', done: 0 };
  if (extra) Object.keys(extra).forEach(function (k) { p[k] = extra[k]; });
  return p;
}
function v73Deal() {
  var seen = {};
  var floor = v73FloorItems();
  var cards = v73CardItems();
  cards.forEach(function (it) { seen['c|' + it.c.id] = 1; });
  var qs = v73QuestionItems(seen);
  var fresh = v73NewItems(seen);
  var aloud = v73AloudItems();
  var parts = [
    v73Part('floor', floor.items, floor.why, { meal: floor.meal || '' }),
    v73Part('cards', cards.slice(0, V73_CAP), 'pSkip', { all: cards.length }),
    v73Part('questions', qs.slice(0, V73_CAP), 'pSkip', { all: qs.length }),
    v73Part('new', fresh.items, 'pSkipNew', { sid: fresh.sid }),
    v73Part('aloud', aloud.items, aloud.why)
  ];
  var run = { mode: 'session', parts: parts, pi: 0, ii: 0, st: {}, log: [], ended: 0 };
  v73Skip(run);
  return run;
}
function v73Skip(run) {
  while (run.pi < run.parts.length && run.ii >= run.parts[run.pi].items.length) { run.pi++; run.ii = 0; }
  run.st = {};
}
function v73Item(run) { var p = run && run.parts[run.pi]; return p ? p.items[run.ii] || null : null; }
function v73Over(run) { return !run || run.ended || run.pi >= run.parts.length; }
function v73Move(run) {
  if (v73Over(run)) return;
  run.parts[run.pi].done++;
  run.ii++;
  v73Skip(run);
}
function v73Log(run, it, ok, key) { run.log.push({ part: run.parts[run.pi] ? run.parts[run.pi].key : '', t: it.t, id: it.t === 'q' ? it.q.id : (it.t === 'card' ? it.c.id : (it.id || it.wine)), key: key || '', ok: ok ? 1 : 0 }); }
/* every grade at the tap, in its own store, and only then the run moves */
function v73Act(act, node) {
  var run = V73.run, it = v73Item(run);
  if (!run || !it || v73Over(run)) return;
  var st = run.st;
  if (act === 'show') { st.shown = 1; return; }
  if (it.t === 'pour' && (act === 'said' || act === 'again') && st.shown) { v73GradePour(it.id, act === 'said'); v73Log(run, it, act === 'said'); v73Move(run); return; }
  if (it.t === 'aloud' && (act === 'said' || act === 'again') && st.shown) { v73GradePour(it.wine, act === 'said'); v73Log(run, it, act === 'said'); v73Move(run); return; }
  if (it.t === 'card' && (act === 'got' || act === 'miss') && st.shown) { v73GradeCard(it.c, act === 'got'); v73Log(run, it, act === 'got'); v73Move(run); return; }
  if (it.t === 'q') {
    var q = it.q;
    if (act === 'opt' && st.ok == null) { st.pick = Number(node.getAttribute('data-i')); st.ok = st.pick === q.a ? 1 : 0; v73GradeQ(q, st.ok); v73Log(run, it, st.ok, v73Key(q)); return; }
    if (act === 'sa' && st.ok == null) {
      var inp = v73Doc() && v73Doc().getElementById('v73-sa');
      st.text = inp ? inp.value : '';
      st.ok = v73Try(function () { return matchSA(q, st.text); }, false) ? 1 : 0;
      v73GradeQ(q, st.ok); v73Log(run, it, st.ok, v73Key(q));
      return;
    }
    if (act === 'hadit' && st.ok === 0 && !st.over) { st.over = 1; st.ok = 1; try { if (typeof missRemove === 'function') missRemove(q); statOverride(q, true); } catch (e) { } run.log[run.log.length-1].ok = 1; return; }
    if (act === 'next' && st.ok != null) { v73Move(run); return; }
  }
}
function v73End() {
  var run = V73.run;
  if (!run) return;
  run.ended = 1;
  v73Save();
}

/* =========== the sheet =========== */

function v73Face(c, flip) {
  var html = v73Try(function () { return v32CardFace(c, { flip: !!flip, dir: 'n2p', deck: [0], cards: [c] }); }, '');
  if (!html) html = '<div class="card">' + v73Esc(flip ? c.back : c.front) + '</div>';
  return html.replace(/\sdata-v32="[^"]*"/g, '').replace(/\sid="v32-[^"]*"/g, '').replace(/<button type="button" class="card/g, '<div class="card').replace(/<\/button>$/, '</div>');
}
function v73SrcName(src) {
  if (src === 'level') return v73W('src_level', { level: v73Try(function () { return v53Lv().name; }, '') || v73Try(function () { return LEVELS[activeLevel].label; }, '') });
  return v73W('src_' + src);
}
function v73ItemHtml(run) {
  var it = v73Item(run), st = run.st, html = '';
  if (!it) return '';
  var src = it.src ? '<p class="v73-src">' + v73Esc(v73SrcName(it.src)) + '</p>' : '';
  html += '<div class="v73-item" id="v73-item" data-t="' + it.t + '" data-id="' + v73Esc(it.t === 'q' ? it.q.id : (it.t === 'card' ? it.c.id : (it.id || it.dish))) + '">' + src;
  if (it.t === 'pour' || it.t === 'aloud') {
    html += '<p class="v73-ask">' + v73Esc(it.t === 'pour' ? v73W('floorAsk', { wine: it.name }) : v73W('aloudAsk', { dish: it.name })) + '</p>';
    if (!st.shown) html += '<button type="button" class="btn gold" data-v73="show" id="v73-show">' + v73Esc(v73W('show')) + '</button>';
    else html += (it.line ? '<p class="v73-lead">' + v73Esc(v73W('theTen')) + '</p><p class="v73-said" id="v73-line">' + v73Esc(it.line) + '</p>' : '')
      + '<div class="v73-btns"><button type="button" class="btn gold" data-v73="said" id="v73-said">' + v73Esc(v73W('said')) + '</button><button type="button" class="btn ghost" data-v73="again" id="v73-again">' + v73Esc(v73W('again')) + '</button></div>';
  }
  if (it.t === 'card') {
    html += v73Face(it.c, !!st.shown);
    if (!st.shown) html += '<button type="button" class="btn gold" data-v73="show" id="v73-show">' + v73Esc(v73W('show')) + '</button>';
    else html += '<div class="v73-btns"><button type="button" class="btn gold" data-v73="got" id="v73-got">' + v73Esc(v73W('got')) + '</button><button type="button" class="btn ghost" data-v73="miss" id="v73-miss">' + v73Esc(v73W('miss')) + '</button></div>';
  }
  if (it.t === 'q') {
    var q = it.q;
    html += '<p class="v73-ask">' + v73Esc(q.q) + '</p>';
    if (Array.isArray(q.opts) && q.opts.length) {
      html += '<div class="v73-opts">' + q.opts.map(function (o, i) {
        var cls = st.ok == null ? '' : (i === q.a ? ' v73-best' : (i === st.pick ? ' v73-miss' : ''));
        return '<button type="button" class="btn ghost v73-opt' + cls + '" data-v73="opt" data-i="' + i + '"' + (st.ok != null ? ' disabled' : '') + ' aria-pressed="' + (st.pick === i ? 'true' : 'false') + '">' + v73Esc(o) + '</button>';
      }).join('') + '</div>';
    } else {
      html += '<label class="v73-lead" for="v73-sa">' + v73Esc(v73W('yours')) + '</label><input class="sainput v73-sa" id="v73-sa" type="text" autocomplete="off"' + (st.ok != null ? ' disabled value="' + v73Esc(st.text || '') + '"' : '') + '>';
      if (st.ok == null) html += '<button type="button" class="btn gold" data-v73="sa" id="v73-check">' + v73Esc(v73W('check')) + '</button>';
    }
    if (st.ok != null) {
      var ans = Array.isArray(q.opts) && q.opts.length ? q.opts[q.a] : (q.ans || '');
      html += '<p class="v73-mark" id="v73-mark" data-ok="' + st.ok + '">' + v73Esc(st.ok ? v73W('right') : v73W('wrong', { a: ans })) + '</p>'
        + (q.exp ? '<p class="v73-exp">' + v73Esc(q.exp) + '</p>' : '')
        + '<div class="v73-btns"><button type="button" class="btn gold" data-v73="next" id="v73-next">' + v73Esc(v73W('next')) + '</button>'
        + (!st.ok && !(Array.isArray(q.opts) && q.opts.length) && !st.over ? '<button type="button" class="btn ghost" data-v73="hadit" id="v73-hadit">' + v73Esc(v73W('hadIt')) + '</button>' : '') + '</div>';
    }
  }
  return html + '</div>';
}
function v73PartWord(run, p, i) {
  if (!p.items.length) {
    if (run.mode !== 'session') return '';
    return v73W(p.why || 'pSkip');
  }
  if (i < run.pi || (run.pi >= run.parts.length)) return v73W('pDone', { n: p.done });
  if (i === run.pi) return run.ended ? (p.done ? v73W('pDone', { n: p.done }) + ', ' + v73W('pLeft').toLowerCase() : v73W('pLeft')) : v73W('pNow');
  return run.ended ? v73W('pLeft') : v73W('pAhead');
}
function v73PartsHtml(run) {
  if (run.mode !== 'session') return '';
  return '<ol class="v73-parts" id="v73-parts">' + run.parts.map(function (p, i) {
    var state = !p.items.length ? 'skip' : (i < run.pi || run.pi >= run.parts.length ? 'done' : (i === run.pi ? (run.ended ? 'left' : 'now') : (run.ended ? 'left' : 'ahead')));
    return '<li data-part="' + p.key + '" data-state="' + state + '" data-n="' + p.items.length + '"><span class="v73-pname">' + v73Esc(v73W('p_' + p.key)) + '</span><span class="v73-pword">' + v73Esc(v73PartWord(run, p, i)) + '</span></li>';
  }).join('') + '</ol>';
}
function v73PartLead(run) {
  var p = run.parts[run.pi];
  if (!p) return '';
  var line = '';
  if (run.mode !== 'session') line = run.lead || '';
  else if (p.key === 'floor') line = v73W('floorLine', { meal: p.meal || '' });
  else if (p.key === 'cards') line = p.all > p.items.length ? v73W('cardsMore', { n: p.items.length, m: p.all }) : v73W('cardsLine');
  else if (p.key === 'questions') line = p.all > p.items.length ? v73W('questionsMore', { n: p.items.length, m: p.all }) : v73W('questionsLine');
  else if (p.key === 'new') line = v73W('newLine', { name: v73Try(function () { return v70SubjectData(p.sid).name; }, '') });
  else if (p.key === 'aloud') line = v73W('aloudLine');
  return '<h4 class="v73-h4" id="v73-part" data-part="' + p.key + '">' + v73Esc(run.mode === 'session' ? v73W('partOf', { name: v73W('p_' + p.key), i: run.ii + 1, n: p.items.length }) : v73W('partOf', { name: run.title || '', i: run.ii + 1, n: p.items.length })) + '</h4>'
    + (line ? '<p class="v73-lead">' + v73Esc(line) + '</p>' : '');
}
function v73RunHtml(run) {
  if (!run) return '';
  var html = v73PartsHtml(run);
  if (v73Over(run)) {
    var n = run.log.length;
    return html + '<section class="v73-done" id="v73-done" data-ended="' + (run.ended ? 1 : 0) + '"><h4 class="v73-h4">' + v73Esc(v73W(run.ended ? 'endedH' : 'doneH')) + '</h4>'
      + '<p class="v73-lead" id="v73-kept">' + v73Esc(n ? v73W('kept', { n: n }) : v73W('keptNone')) + '</p>'
      + '<button type="button" class="btn gold" data-v73="close">' + v73Esc(v73W('again2')) + '</button></section>';
  }
  return html + v73PartLead(run) + v73ItemHtml(run);
}
function v73ProgressHtml() { return v73ProgHtml(); }
function v73Draw() {
  var doc = v73Doc();
  if (!doc) return;
  var sh = doc.getElementById('v73-sheet');
  if (!V73.panel) { if (sh && sh.parentNode) sh.parentNode.removeChild(sh); return; }
  if (!sh) {
    sh = doc.createElement('div');
    sh.id = 'v73-sheet';
    sh.className = 'v73-sheet';
    sh.setAttribute('role', 'dialog');
    sh.setAttribute('aria-modal', 'true');
    sh.setAttribute('aria-labelledby', 'v73-sheet-h');
    doc.body.appendChild(sh);
  }
  var title = V73.panel === 'progress' ? v73W('progressH') : (V73.run && V73.run.mode !== 'session' ? V73.run.title : v73W('sheetH'));
  var live = V73.panel !== 'progress' && V73.run && !v73Over(V73.run);
  var head = '<div class="v73-top"><h3 class="secgroup" id="v73-sheet-h" tabindex="-1">' + v73Esc(title) + '</h3><span class="v73-topbtns">'
    + (live ? '<button type="button" class="btn small ghost" data-v73="end" id="v73-end">' + v73Esc(v73W('end')) + '</button>' : '')
    + '<button type="button" class="btn small ghost" data-v73="close" id="v73-close">' + v73Esc(v73W('close')) + '</button></span></div>';
  sh.innerHTML = '<div class="v73-inner wrap">' + head + '<div class="v73-body" id="v73-body" data-panel="' + v73Esc(V73.panel) + '">' + (V73.panel === 'progress' ? v73ProgressHtml() : v73RunHtml(V73.run)) + '</div></div>';
}
function v73Open(panel) {
  V73.panel = panel;
  v73Draw();
  try { var hh = v73Doc().getElementById('v73-sheet-h'); if (hh) hh.focus({ preventScroll: true }); var sh = v73Doc().getElementById('v73-sheet'); if (sh) sh.scrollTop = 0; } catch (e) { }
}
function v73Close() {
  if (V73.run && !v73Over(V73.run)) v73End();
  V73.panel = '';
  v73Draw();
  try { if (typeof render === 'function' && typeof S !== 'undefined' && S && (S.view === 'home' || S.view === 'cmssubject' || S.view === 'primer')) render(); } catch (e) { }
}
function v73Start() { V73.run = v73Deal(); v73Open('run'); return V73.run; }

/* =========== 2. Test me, and three questions before a chapter =========== */

function v73Shuffle(a) { return (typeof shuffle === 'function') ? shuffle(a.slice()) : a.slice(); }
function v73Quick(title, lead, qs, kind) {
  var items = qs.map(function (q) { return { t: 'q', q: q, src: kind }; });
  V73.run = { mode: 'test', title: title, lead: lead, parts: [v73Part('test', items, 'pSkip')], pi: 0, ii: 0, st: {}, log: [], ended: 0 };
  v73Skip(V73.run);
  v73Open('run');
  return V73.run;
}
function v73TestQs(sid) {
  var d = v73Try(function () { return v70SubjectData(sid); }, null);
  if (!d) return [];
  var qs = v73VillageQs(v73List(d.questions).concat(v73List(d.court)));
  var seen = {};
  qs = qs.filter(function (q) { var k = q.id; if (seen[k]) return false; seen[k] = 1; return true; });
  return v73Shuffle(qs).slice(0, V73_TEST);
}
function v73TestMe(sid) {
  var d = v73Try(function () { return v70SubjectData(sid); }, null);
  var qs = v73TestQs(sid);
  if (!qs.length) { if (typeof toast === 'function') toast(v73W('testNone')); return null; }
  return v73Quick(v73W('testH'), v73W('testLine', { name: d ? d.name : '' }), qs, 'village');
}
/* a chapter's own questions at the level it is read at */
function v73Primer() {
  return v73Try(function () { return PRIMERS.find(function (p) { return p.cat === S.primerKey; }) || PRIMERS[S.primerKey]; }, null);
}
function v73ChapterQs(p) {
  if (!p) return [];
  var lv = typeof activeLevel === 'string' ? activeLevel : '';
  return v73List(typeof QUESTIONS !== 'undefined' ? QUESTIONS : []).filter(function (q) {
    if (!q || !q.cat) return false;
    if (lv === 'intro' && typeof V25_INTRO_CHAPTERS !== 'undefined') return V25_INTRO_CHAPTERS[q.cat] === p.id;
    return q.cat === p.cat;
  });
}
function v73PrimerKey() { return String(typeof S !== 'undefined' && S ? S.primerKey : '') + '|' + (typeof activeLevel === 'string' ? activeLevel : ''); }
/* where the page was opened from: a tap on the floor (the floor's views, the house's rehearsal, Before service) or a door inside a run is never covered */
var V73_FLOOR = { floor: 1, floortally: 1, houserehearsal: 1, housesay: 1, houseguest: 1, houserecite: 1, cellarrecite: 1, housedeck: 1 };
function v73FromWhere(t) {
  var v = (typeof S !== 'undefined' && S) ? S.view : '';
  try {
    if (t && t.closest && (t.closest('#v73-sheet') || t.closest('#v72-sheet'))) return 'run';
    if (t && t.closest && (t.closest('.v62-before') || t.closest('#v65-before'))) return 'floor';
  } catch (e) { }
  if (v73Own(V73_FLOOR, v)) return 'floor';
  if (typeof V32_RUN !== 'undefined' && V32_RUN && v73Own(V32_RUN, v)) return 'run';
  return '';
}
function v73OfferFor() {
  var key = v73PrimerKey();
  if (V73.page && V73.page.key === key) return V73.page.offer;
  var from = (V73.tap && Date.now()-V73.tap.t < 3000) ? V73.tap.from : '';
  var p = v73Primer(), qs = v73ChapterQs(p);
  var offer = !from && !V73.skipped[key] && qs.length >= V73_OFFER && qs.every(v73Unseen);
  V73.page = { key: key, offer: offer, from: from };
  return offer;
}
function v73OfferHtml() {
  return '<section class="card v73-offer" id="v73-offer"><p class="v73-lead">' + v73Esc(v73W('offerLine')) + '</p><div class="v73-btns">'
    + '<button type="button" class="btn gold" data-v73="offer" id="v73-offer-go">' + v73Esc(v73W('offerGo')) + '</button>'
    + '<button type="button" class="btn ghost" data-v73="skip" id="v73-offer-skip">' + v73Esc(v73W('offerSkip')) + '</button></div></section>';
}
function v73Offer() {
  var qs = v73Shuffle(v73ChapterQs(v73Primer())).slice(0, V73_OFFER);
  V73.skipped[v73PrimerKey()] = 1;
  if (V73.page) V73.page.offer = false;
  return v73Quick(v73W('offerH'), v73W('offerDone'), qs, 'level');
}

/* =========== 3. Progress =========== */

function v73HouseRight(id) { var o = v73Obj(typeof ST !== 'undefined' && ST ? ST.hsrs : null); return !!(o[id] && Number(o[id].r) >= 1); }
function v73ProgSubjects() {
  var h = v73House(), wines = v73Wines(h), bySub = {};
  wines.forEach(function (w) { var s = v73Try(function () { return v54SubjectFor(w); }, null); if (s && s.id) (bySub[s.id] = bySub[s.id] || []).push(w.id); });
  return v73Subjects().map(function (s) {
    var ids = v73List(s.questions).concat(v73List(s.court));
    var held = 0;
    ids.forEach(function (id) { if (v73Try(function () { return v70Held(id); }, false)) held++; });
    var cards = v73List(s.cards).map(function (c) { return c[0]; });
    var got = cards.length ? v73Try(function () { return v32Prog(cards).got; }, 0) : 0;
    var hw = bySub[s.id] || [];
    return { id: s.id, name: s.name, held: held, qn: ids.length, got: got, cn: cards.length, hm: hw.filter(v73HouseRight).length, hn: hw.length };
  });
}
function v73ProgSections() {
  var h = v73House();
  if (!h) return [];
  var due = {};
  v73Try(function () { return v65Due(); }, []).forEach(function (id) { due[id] = 1; });
  var plan = v73Obj(v73Try(function () { return v65Plan(); }, {}));
  var order = [], by = {};
  v73Wines(h).forEach(function (w) { var s = String(w.section || ''); if (!by[s]) { by[s] = []; order.push(s); } by[s].push(w.id); });
  return order.map(function (s) {
    var ids = by[s];
    return { name: s, n: ids.length, right: ids.filter(v73HouseRight).length, due: ids.filter(function (id) { return due[id]; }).length, fresh: ids.filter(function (id) { return !v73Own(plan, id); }).length };
  });
}
function v73ProgWeek() {
  var days = v73Obj(typeof ST !== 'undefined' && ST ? ST.days : null), hist = v73List(typeof ST !== 'undefined' && ST ? ST.hist : null);
  var out = [], t = Date.now();
  for (var i = 6; i >= 0; i -= 1) {
    var d = new Date(t-i * 864e5).toISOString().slice(0, 10);
    out.push({ d: d, answers: Number(days[d]) || 0, runs: hist.filter(function (x) { return x && x.d === d; }).length });
  }
  return out;
}
var V73_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
var V73_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function v73DayName(iso) { var d = new Date(iso + 'T12:00:00Z'); return V73_DAYS[d.getUTCDay()] + ' ' + d.getUTCDate() + ' ' + V73_MONTHS[d.getUTCMonth()]; }
function v73MN(m, n) { return n ? v73W('mOfN', { m: m, n: n }) : v73W('none'); }
function v73ProgHtml() {
  var th = function (cells) { return '<tr>' + cells.map(function (c) { return '<th scope="col">' + v73Esc(c) + '</th>'; }).join('') + '</tr>'; };
  var td = function (cells, attrs) { return '<tr' + (attrs || '') + '>' + cells.map(function (c, i) { return i ? '<td>' + v73Esc(c) + '</td>' : '<th scope="row">' + v73Esc(c) + '</th>'; }).join('') + '</tr>'; };
  var html = '<p class="v73-lead">' + v73Esc(v73W('progLine')) + '</p>';
  html += '<h4 class="v73-h4">' + v73Esc(v73W('bySubject')) + '</h4><p class="v73-note">' + v73Esc(v73W('heldNote')) + ' ' + v73Esc(v73W('houseNote')) + '</p>'
    + '<div class="v73-scroll"><table class="v73-table" id="v73-subjects"><thead>' + th([v73W('cSubject'), v73W('cHeld'), v73W('cCards'), v73W('cHouse')]) + '</thead><tbody>'
    + v73ProgSubjects().map(function (r) { return td([r.name, v73MN(r.held, r.qn), v73MN(r.got, r.cn), r.hn ? v73MN(r.hm, r.hn) : v73W('none')], ' data-subject="' + v73Esc(r.id) + '"'); }).join('') + '</tbody></table></div>';
  var secs = v73ProgSections();
  html += '<h4 class="v73-h4">' + v73Esc(v73W('bySection')) + '</h4>';
  if (!secs.length) html += '<p class="v73-note">' + v73Esc(v73W('noHouse')) + '</p>';
  else html += '<div class="v73-scroll"><table class="v73-table" id="v73-sections"><thead>' + th([v73W('cSection'), v73W('cWines'), v73W('cRight'), v73W('cDue'), v73W('cNew')]) + '</thead><tbody>'
    + secs.map(function (r) { return td([r.name, String(r.n), String(r.right), String(r.due), String(r.fresh)], ' data-section="' + v73Esc(r.name) + '"'); }).join('') + '</tbody></table></div>';
  html += '<h4 class="v73-h4">' + v73Esc(v73W('week')) + '</h4><p class="v73-note">' + v73Esc(v73W('weekNote')) + '</p>'
    + '<div class="v73-scroll"><table class="v73-table" id="v73-week"><thead>' + th([v73W('cDay'), v73W('cAnswers'), v73W('cRuns')]) + '</thead><tbody>'
    + v73ProgWeek().map(function (r) { return td([v73DayName(r.d), String(r.answers), String(r.runs)], ' data-day="' + r.d + '"'); }).join('') + '</tbody></table></div>';
  return html;
}

/* =========== the doors =========== */

function v73Frag(html) {
  var doc = v73Doc(), t = doc.createElement('div');
  t.innerHTML = html;
  return t.firstChild;
}
function v73HomeDoor(root) {
  if (root.querySelector('#v73-start-row')) return;
  var today = root.querySelector('.v62-today');
  if (!today) return;
  var sum = today.querySelector('.v62-sum');
  var row = v73Frag('<div class="v73-startrow" id="v73-start-row"><button type="button" class="btn gold" data-v73="start" id="v73-start">' + v73Esc(v73W('start')) + '</button><p class="v73-lead">' + v73Esc(v73W('startLine')) + '</p></div>');
  if (sum && sum.parentNode) sum.parentNode.insertBefore(row, sum.nextSibling); else today.appendChild(row);
}
function v73SubjectDoor(root) {
  var sid = (typeof S !== 'undefined' && S && S._v53subject) || '';
  if (sid) V73.last = sid;
  if (root.querySelector('#v73-test')) return;
  var study = root.querySelector('#v70-study');
  var d = v73Try(function () { return v70SubjectData(sid); }, null);
  /* counted, not dealt: the Village keys are passed only when Test me deals */
  if (!study || !study.parentNode || !d || !(v73List(d.questions).length + v73List(d.court).length)) return;
  study.parentNode.appendChild(v73Frag('<button type="button" class="btn ghost" data-v73="test" id="v73-test" data-subject="' + v73Esc(sid) + '">' + v73Esc(v73W('testBtn')) + '</button>'));
}
function v73PrimerOffer(root) {
  if (root.querySelector('#v73-offer')) return;
  if (!v73OfferFor()) return;
  var page = root.querySelector('.primerpage') || root.querySelector('.chapterbody');
  if (!page || !page.parentNode) return;
  page.parentNode.insertBefore(v73Frag(v73OfferHtml()), page);
}
function v73MoreDoor(root) {
  if (root.querySelector('#v73-prog-door')) return;
  var head = root.querySelector('.viewhead');
  if (!head || !head.parentNode) return;
  head.parentNode.insertBefore(v73Frag('<ul class="v25rows v32rows v73-door" id="v73-prog-door"><li><button type="button" class="v25row" data-v73="progress"><span class="v25row-name">' + v73Esc(v73W('progRow')) + '</span><span class="v25row-line">' + v73Esc(v73W('progRowLine')) + '</span></button></li></ul>'), head.nextSibling);
}
function v73AfterDraw() {
  var doc = v73Doc();
  var root = doc ? doc.getElementById('view') : null;
  if (!root || typeof S === 'undefined' || !S) return;
  if (S.view !== 'primer') V73.page = null;
  if (S.view === 'home') { try { v73HomeDoor(root); } catch (e) { } }
  if (S.view === 'cmssubject') { try { v73SubjectDoor(root); } catch (e) { } }
  if (S.view === 'primer') { try { v73PrimerOffer(root); } catch (e) { } }
  if (S.view === 'more') { try { v73MoreDoor(root); } catch (e) { } }
}
if (typeof render === 'function') {
  var _v73Render = render;
  render = function () {
    var out = _v73Render.apply(this, arguments);
    try { v73AfterDraw(); } catch (e) { }
    try { setTimeout(function () { try { v73AfterDraw(); } catch (e) { } }, 0); } catch (e) { }
    return out;
  };
}

/* =========== the taps =========== */

function v73Note(ev) {
  try { var t = ev && ev.target; V73.tap = { from: v73FromWhere(t), t: Date.now() }; } catch (e) { }
}
function v73Click(ev) {
  var t = ev && ev.target;
  var node = t && t.closest ? t.closest('[data-v73]') : null;
  if (!node || node.disabled) return;
  var act = node.getAttribute('data-v73');
  ev.preventDefault();
  if (act === 'start') { v73Start(); return; }
  if (act === 'close') { v73Close(); return; }
  if (act === 'end') { v73End(); v73Draw(); return; }
  if (act === 'progress') { v73Open('progress'); return; }
  if (act === 'test') { v73TestMe(node.getAttribute('data-subject') || ''); return; }
  if (act === 'offer') { v73Offer(); return; }
  if (act === 'skip') { V73.skipped[v73PrimerKey()] = 1; if (V73.page) V73.page.offer = false; var o = v73Doc().getElementById('v73-offer'); if (o && o.parentNode) o.parentNode.removeChild(o); return; }
  v73Act(act, node);
  v73Draw();
}
(function () {
  var doc = v73Doc();
  if (!doc || typeof doc.addEventListener !== 'function') return;
  try { doc.addEventListener('click', v73Note, true); doc.addEventListener('click', v73Click, true); } catch (e) { }
})();

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v73-style'); if (had && had.id === 'v73-style') return; }
  var css = document.createElement('style');
  css.id = 'v73-style';
  css.textContent = [
    '.v73-sheet{position:fixed;inset:0;z-index:61;overflow-y:auto;background:var(--bg,#14110e);color:var(--parch,#efe6d6)}',
    '.v73-sheet .v73-inner{max-width:720px;margin:0 auto;padding:12px 16px 48px}',
    '.v73-sheet .v73-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}',
    '.v73-sheet .v73-topbtns,.wrap .v73-btns,.v73-sheet .v73-btns{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}',
    '.v73-sheet .btn,.wrap .v73-startrow .btn,.wrap .v73-offer .btn,.wrap #v73-test{min-height:44px}',
    '.v73-sheet .v73-h4{margin:12px 0 4px}',
    '.v73-sheet .v73-lead,.wrap .v73-lead{color:var(--parch2,#cfc3ad);margin:4px 0}',
    '.v73-sheet .v73-src{font-size:.85em;color:var(--parch2,#cfc3ad);margin:8px 0 2px;text-transform:uppercase;letter-spacing:.04em}',
    '.v73-sheet .v73-ask{font-weight:600}',
    '.v73-sheet .v73-said{border-left:3px solid var(--line,#5a4c38);padding-left:10px}',
    '.v73-sheet .v73-opts{display:grid;gap:6px;margin:8px 0}',
    '.v73-sheet .v73-opt{text-align:left;white-space:normal}',
    '.v73-sheet .v73-best{border-color:var(--gold,#c9a45c);outline:2px solid var(--gold,#c9a45c)}',
    '.v73-sheet .v73-miss{opacity:.75;text-decoration:line-through}',
    '.v73-sheet .v73-sa{min-height:44px;width:100%;font-size:1em;margin:4px 0 8px}',
    '.v73-sheet .v73-parts{list-style:none;padding:0;margin:8px 0 12px}',
    '.v73-sheet .v73-parts li{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:6px 0;border-top:1px solid var(--line,#5a4c38)}',
    '.v73-sheet .v73-parts li[data-state="now"] .v73-pname{font-weight:700}',
    '.v73-sheet .v73-pword{font-size:.9em;color:var(--parch2,#cfc3ad)}',
    '.v73-sheet .v73-note{font-size:.9em;color:var(--parch2,#cfc3ad)}',
    '.v73-sheet .v73-scroll{overflow-x:auto;max-width:100%}',
    '.v73-sheet .v73-table{border-collapse:collapse;width:100%;font-size:.92em}',
    '.v73-sheet .v73-table th,.v73-sheet .v73-table td{text-align:left;padding:6px 6px;border-top:1px solid var(--line,#5a4c38);vertical-align:top}',
    '.v73-sheet .v73-table thead th{font-weight:600}',
    '.v73-sheet .v73-table tbody th{font-weight:400}',
    '.wrap .v73-startrow{margin:8px 0 12px}',
    '.wrap .v73-offer{margin:0 0 14px}',
    '.wrap .v73-door{margin:0 0 14px}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
