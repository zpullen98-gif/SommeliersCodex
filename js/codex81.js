/* ================== CODEX LXXXI: THE LADDERS ==================

   The review's wave 7d. Loaded after codex80.js and before boot.js, with
   its data file js/data-ladders.js (LADDERS, built by
   .scripts/ladders/build-ladders.cjs from INTRO_CLASS, the sources and the
   printed list) loaded just before it. It edits no earlier layer and no
   data body; every wrapper is typeof guarded and outermost, and the layer
   declares with var and function only. Every string it shows lives in
   V81_WORDS (read by v81W); its CSS lives in its own v81-style element.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. THE LADDERS PAGE (#/v/ladders): every ladder in the file's order, the
      1855 first, each with its country and the rows of the list on it; the
      trap questions no ladder holds, under their countries.
   2. ONE LADDER (#/v/ladder/<id>): its rungs top first, each with its line
      and where the line comes from; "n on our list" opens a rung's rows
      (the list line, price and bin, and doors to the served card and the
      vertical where they exist, never a past wine's). A rung with no row
      draws no count. A rung beside the ladder is marked so and never
      ordered. Its trap questions answered in place, its sources named.
   3. TWO DRILLS on codex32's card screen: Put it in order (lad:o:<id>) and
      Which rung is this row (lad:r:<id>), a round of ten. A row's front is
      its name, masked of the rung's own words, its vintage and its list
      page; a front that would carry two right answers is never dealt, and
      neither is a ladder whose rungs are not exclusive (the tawny styles,
      the Austrian categories).
   4. THE DOORS: the Atlas, each country's classification page (codex7),
      the syllabus thread Ladders and labels (codex70) and Find (the word
      ladder, 1855, Pradikat, a ladder's name). Back returns where it came
      from, a country's classification page to that country.

   THE STORE. A trap question is graded as the classification quiz grades
   it, statRecord and missAdd on the question as INTRO_CLASS_TRAPQ holds
   it, its key unchanged. A drill answer is recorded with statRecord under
   its lad- card id; codex27's house key test is widened to the lad-
   prefix, so no level, no Court bar and no sitting card counts it and no
   spaced review deals it. The stored level is never moved. */

var V81_WORDS = {
  pageH: 'The ladders',
  pageSub: '{n} ladders of classification, each read top rung first',
  pageLead: 'Each ladder is one way a country ranks or names its wines: its rungs top first, the line for each and where it comes from, and the rows of our list that stand on it. Each has its trap questions, a drill to put it in order and a drill to place a row of the list.',
  ladderLine: '{cty}. {n} rungs',
  onList: '{n} on our list',
  moreTrapsH: 'More trap questions, by country',
  moreTrapsLead: 'The trap questions no ladder holds, answered here and recorded as the classification quiz records them.',
  basis: 'Ranked by {basis}.',
  unordered: 'Listed, not ranked: there is no order to learn here.',
  rungsH: 'The rungs, top first',
  aside: 'Beside the ladder',
  fromCodex: 'From the Codex: {where}',
  fromSaid: 'From {src}',
  pyramid: 'the quality hierarchy',
  rowLine: '{name} {vintage}, {size}, {price}',
  bin: 'Bin {bin}',
  wineDoor: 'Open its wine card',
  waiting: 'The list is being read; the doors to the cards follow.',
  trapsH: 'Trap questions',
  trapsLead: 'Answered here and recorded as the classification quiz records them.',
  right: 'Right',
  wrong: 'Not this time',
  youSaid: 'You said {pick}.',
  itIs: 'It is {answer}.',
  sourcesH: 'Sources',
  drillsH: 'Drills',
  drillsLead: 'Practice: nothing here counts toward a level, a Court bar or the sitting.',
  orderDrill: 'Put it in order',
  orderLine: 'The rungs shuffled: tap them top first',
  rowDrill: 'Which rung is this row',
  rowDrillLine: 'A row of our list: its rung',
  classDoor: 'The classifications of {cty}',
  eyebrow: '{deck}, question {k} of {n}',
  orderQ: 'Put the rungs of {name} in order, the top first.',
  orderNext: 'Next: rung {n}',
  reset: 'Start again',
  rowQ: 'On which rung of {name} does it stand?',
  orderIs: 'The order, top first: {order}.',
  orderYours: 'Your order: {order}.',
  rungLine: 'The rung: {line}',
  next: 'Next',
  another: 'Another round',
  none: 'Nothing to drill here yet.',
  doorRow: 'The ladders',
  doorLine: 'Each country\'s classifications as ladders, with the rows of our list on each rung',
  classLine: '{n} rungs, top first',
  findH: 'Ladders',
  findOne: '{cty}, {n} rungs',
  notFound: 'No ladder by that name; every ladder follows.'
};
function v81W(key, vars) {
  var s = Object.prototype.hasOwnProperty.call(V81_WORDS, key) ? V81_WORDS[key] : '';
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v81Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v81Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v81List(a) { return Array.isArray(a) ? a : []; }
function v81Doc() { try { return (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') ? document : null; } catch (e) { return null; } }
function v81Data() { return (typeof LADDERS !== 'undefined' && LADDERS && typeof LADDERS === 'object' && Array.isArray(LADDERS.ladders)) ? LADDERS : null; }
function v81Fold(s) { var x = String(s || '').toLowerCase(); try { x = x.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { } return x.replace(/[\u2018\u2019'`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
function v81Price(n) { try { if (typeof v29Price === 'function') return v29Price(n); } catch (e) { } return typeof n === 'number' ? '$' + n : String(n == null ? '' : n); }
function v81Sec(s) { return String(s || '').split(/\s*~\s*/).join(', '); }
function v81Ladders() { var D = v81Data(); return D ? D.ladders : []; }
function v81Ladder(id) { var hit = null; v81Ladders().some(function (l) { if (l.id === id) { hit = l; return true; } return false; }); return hit; }
function v81Traps() { return (typeof INTRO_CLASS_TRAPQ !== 'undefined' && Array.isArray(INTRO_CLASS_TRAPQ)) ? INTRO_CLASS_TRAPQ : []; }
function v81Classes() { return (typeof INTRO_CLASS !== 'undefined' && Array.isArray(INTRO_CLASS)) ? INTRO_CLASS : []; }
function v81ClassIdx(cty) { var at = -1; v81Classes().some(function (x, i) { if (x && x.name === cty) { at = i; return true; } return false; }); return at; }

/* =========== the rows of the list on a rung =========== */

/* The current list rows by entry index, once the list is read (codex79's index); null before. */
function v81Rows() { try { return (typeof v79Rows === 'function') ? v79Rows() : null; } catch (e) { return null; } }
/* A row counts when it is a current row of the list, by its index, name and vintage; before the list is read, the
   data file (built from current rows only) stands. */
function v81RowOk(w) {
  if (!w || w.i == null) return false;
  var rows = v81Rows();
  if (!rows) return true;
  var r = v81Own(rows, String(w.i)) ? rows[String(w.i)] : null;
  return !!(r && !r.past && r.group == null && String(r.name) === String(w.name) && String(r.vintage) === String(w.vintage));
}
function v81RungRows(rung) { return v81List(rung && rung.rows).filter(v81RowOk); }
function v81Count(l) { return v81List(l && l.rungs).reduce(function (a, r) { return a + v81RungRows(r).length; }, 0); }
function v81Ensure() {
  try {
    if (typeof V29_LIST !== 'undefined' && V29_LIST && (V29_LIST.status === 'ready' || V29_LIST.status === 'loading' || V29_LIST.status === 'failed' || V29_LIST.status === 'none')) return;
    var h = (typeof v79House === 'function') ? v79House() : null;
    if (!h || typeof v29Load !== 'function') return;
    Promise.resolve(v29Load(h)).then(function () {
      try { if (S && (S.view === V81_VIEW || S.view === V81_ONE || (S.view === 'housedeck' && S._v32run && v81DeckOf(S._v32run.deckId))) && typeof render === 'function') render(); } catch (e) { }
    });
  } catch (e) { }
}
/* The doors of a row: its served card (never a past wine's) and its vertical, where the list has them. */
function v81DoorsHtml(w) {
  var html = '', rows = v81Rows(), r = rows && v81Own(rows, String(w.i)) ? rows[String(w.i)] : null, wine = null, v = null;
  if (r && !v81RowOk(w)) r = null;
  try { wine = (r && r.card && typeof v79Wine === 'function') ? v79Wine(r.card) : null; } catch (e) { wine = null; }
  try { if (wine && typeof v79Past === 'function' && v79Past(wine)) wine = null; } catch (e) { wine = null; }
  if (wine) html += '<button type="button" class="btn small ghost v81-door" data-v79="wine" data-id="' + v81Esc(wine.id) + '" data-door="wine">' + v81Esc(v81W('wineDoor')) + '</button>';
  try { v = (r && typeof v79RowVertical === 'function') ? v79RowVertical(r) : null; } catch (e) { v = null; }
  if (v && typeof v79W === 'function') html += '<button type="button" class="btn small ghost v81-door" data-v79="go" data-id="' + v81Esc(v.g.id) + '" data-door="vertical">' + v81Esc(v79W('door', { n: v.n })) + '</button>';
  return html ? '<p class="v81-doors">' + html + '</p>' : '';
}
function v81RowHtml(w) {
  return '<li class="v81-row" data-n="' + v81Esc(w.i) + '"><p class="v81-line">' + v81Esc(v81W('rowLine', { name: w.name, vintage: w.vintage, size: w.size, price: v81Price(w.price) }))
    + (w.bin ? ' \u00b7 ' + v81Esc(v81W('bin', { bin: w.bin })) : '') + '</p>' + v81DoorsHtml(w) + '</li>';
}
/* Where a rung's line comes from, in words: the Codex's own page, or the source named. */
function v81From(from) {
  var m = /^INTRO_CLASS ([^,]+), (\w+)(?: "([^"]*)")?$/.exec(String(from || ''));
  if (!m) return v81W('fromSaid', { src: from });
  return v81W('fromCodex', { where: m[1] + ', ' + (m[2] === 'pyramid' ? v81W('pyramid') : (m[3] || m[2])) });
}

/* =========== the trap questions, answered in place =========== */

/* S is the page's own: V81_TRAP holds the answer given on this visit, by key. */
var V81_TRAP = {};
var V81_TQ = {};
/* The question as the classification quiz deals it: the same fields, so the same record and the same key. */
function v81TrapQ(n) {
  var t = v81Traps()[n];
  if (!t) return null;
  if (V81_TQ[n] && V81_TQ[n].t === t) return V81_TQ[n].q;
  var q = { cat: 'Classifications', q: t.q, opts: t.opts.slice(), a: t.a, exp: t.exp };
  V81_TQ[n] = { t: t, q: q };
  return q;
}
function v81TrapEntry(key) {
  var D = v81Data(), hit = null;
  if (!D) return null;
  v81Ladders().some(function (l) { return v81List(l.traps).some(function (t) { if (t.key === key) { hit = t; return true; } return false; }); });
  if (!hit) Object.keys(D.unattached || {}).some(function (c) { return v81List(D.unattached[c]).some(function (t) { if (t.key === key) { hit = t; return true; } return false; }); });
  return hit;
}
function v81TrapHtml(entry) {
  var t = v81Traps()[entry.q], got = v81Own(V81_TRAP, entry.key) ? V81_TRAP[entry.key] : null;
  if (!t) return '';
  var html = '<div class="v81-trap" data-key="' + v81Esc(entry.key) + '" data-q="' + v81Esc(entry.q) + '"' + (got ? ' data-ok="' + (got.ok ? 1 : 0) + '"' : '') + '>'
    + '<p class="v81-tq" id="v81-tq-' + v81Esc(entry.key) + '">' + v81Esc(t.q) + '</p><div class="v81-opts" role="group" aria-labelledby="v81-tq-' + v81Esc(entry.key) + '">';
  v81List(t.opts).forEach(function (o, k) {
    var mark = got ? (k === t.a ? ' v81-isright' : (k === got.pick ? ' v81-iswrong' : '')) : '';
    html += '<button type="button" class="v81-opt' + mark + '" data-v81="trap" data-key="' + v81Esc(entry.key) + '" data-k="' + k + '"' + (got ? ' disabled' : '') + '>' + v81Esc(o) + '</button>';
  });
  html += '</div>';
  if (got) {
    html += '<p class="v81-verdict" tabindex="-1" id="v81-tv-' + v81Esc(entry.key) + '" data-ok="' + (got.ok ? 1 : 0) + '">' + v81Esc(v81W(got.ok ? 'right' : 'wrong')) + '</p>'
      + (got.ok ? '' : '<p class="v81-sub">' + v81Esc(v81W('youSaid', { pick: t.opts[got.pick] })) + ' ' + v81Esc(v81W('itIs', { answer: t.opts[t.a] })) + '</p>')
      + '<p class="v81-sub v81-exp">' + v81Esc(t.exp) + '</p>';
  }
  return html + '</div>';
}
function v81TrapAnswer(key, k) {
  var entry = v81TrapEntry(key), t = entry ? v81Traps()[entry.q] : null;
  if (!entry || !t || v81Own(V81_TRAP, key) || k < 0 || k >= t.opts.length) return false;
  var q = v81TrapQ(entry.q), ok = k === t.a;
  try { if (!ok && typeof missAdd === 'function') missAdd(q); } catch (e) { }
  try { if (typeof statRecord === 'function') statRecord(q, ok); } catch (e) { }
  V81_TRAP[key] = { pick: k, ok: ok };
  return true;
}

/* =========== 1. the ladders page =========== */

function v81Head(title, sub) {
  return (typeof v32Head === 'function') ? v32Head(title, sub) : '<div class="viewhead"><h2 tabindex="-1">' + v81Esc(title) + '</h2><div class="sub">' + v81Esc(sub) + '</div></div>';
}
function v81LadderRow(l, attr) {
  var n = v81Count(l);
  return '<li><button type="button" class="v25row" data-v81="ladder" data-id="' + v81Esc(l.id) + '"' + (attr || '') + '><span class="v25row-name">' + v81Esc(l.name) + '</span><span class="v25row-line">'
    + v81Esc(v81W('ladderLine', { cty: l.cty, n: v81List(l.rungs).length })) + (n ? ' \u00b7 <span class="v81-on" data-n="' + n + '">' + v81Esc(v81W('onList', { n: n })) + '</span>' : '') + '</span></button></li>';
}
function v81PageHtml() {
  var D = v81Data();
  v81Ensure();
  var html = '<div class="v25page v32-root v81-page" id="v81-page">' + v81Head(v81W('pageH'), v81W('pageSub', { n: v81Ladders().length })) + '<p class="v81-lead">' + v81Esc(v81W('pageLead')) + '</p>';
  if (!D) return html + '</div>';
  html += '<ul class="v25rows v32rows v81-ladders" id="v81-ladders">' + v81Ladders().map(function (l) { return v81LadderRow(l); }).join('') + '</ul>';
  var un = D.unattached || {}, ctys = Object.keys(un).filter(function (c) { return v81List(un[c]).length; });
  if (ctys.length) {
    html += '<section class="v81-more" id="v81-more" aria-labelledby="v81-more-h"><h3 class="v32-h2" id="v81-more-h">' + v81Esc(v81W('moreTrapsH')) + '</h3><p class="v81-sub">' + v81Esc(v81W('moreTrapsLead')) + '</p>';
    ctys.forEach(function (c) { html += '<h4 class="v81-cty" data-cty="' + v81Esc(c) + '">' + v81Esc(c) + '</h4>' + v81List(un[c]).map(v81TrapHtml).join(''); });
    html += '</section>';
  }
  return html + '</div>';
}

/* =========== 2. one ladder =========== */

function v81Ordered(l) { return !!(l && l.ordered !== false); }
function v81OrderCard(l) { var D = v81Data(), hit = null; v81List(D && D.cards && D.cards.order).some(function (c) { if (c.ladder === l.id) { hit = c; return true; } return false; }); return hit; }
function v81LadderHtml(id) {
  var l = v81Ladder(id);
  if (!l) return v81PageHtml();
  v81Ensure();
  var html = '<div class="v25page v32-root v81-page v81-one" id="v81-ladder" data-ladder="' + v81Esc(l.id) + '">' + v81Head(l.name, l.cty)
    + '<p class="v81-lead">' + v81Esc(v81W('basis', { basis: l.basis })) + '</p>'
    + (v81Ordered(l) ? '' : '<p class="v81-sub v81-unordered">' + v81Esc(v81W('unordered')) + '</p>')
    + (l.note ? '<p class="v81-sub v81-note">' + v81Esc(l.note) + '</p>' : '');
  if (v81ClassIdx(l.cty) >= 0) html += '<p class="v81-doors"><button type="button" class="btn small ghost v81-door" data-v81="class" data-cty="' + v81Esc(l.cty) + '" id="v81-classdoor">' + v81Esc(v81W('classDoor', { cty: l.cty })) + '</button></p>';
  var drills = '';
  if (v81Cards('lad:o:' + l.id).length) drills += '<li><button type="button" class="v25row" data-v81="deal" data-deck="lad:o:' + v81Esc(l.id) + '"><span class="v25row-name">' + v81Esc(v81W('orderDrill')) + '</span><span class="v25row-line">' + v81Esc(v81W('orderLine')) + '</span></button></li>';
  if (v81Cards('lad:r:' + l.id).length) drills += '<li><button type="button" class="v25row" data-v81="deal" data-deck="lad:r:' + v81Esc(l.id) + '"><span class="v25row-name">' + v81Esc(v81W('rowDrill')) + '</span><span class="v25row-line">' + v81Esc(v81W('rowDrillLine')) + '</span></button></li>';
  if (drills) html += '<section class="v81-drills" id="v81-drills" aria-labelledby="v81-drills-h"><h3 class="v32-h2" id="v81-drills-h">' + v81Esc(v81W('drillsH')) + '</h3><p class="v81-sub">' + v81Esc(v81W('drillsLead')) + '</p><ul class="v25rows v32rows">' + drills + '</ul></section>';
  html += '<h3 class="v32-h2">' + v81Esc(v81W('rungsH')) + '</h3><ol class="v81-rungs" id="v81-rungs">';
  v81List(l.rungs).forEach(function (r, n) {
    var rows = v81RungRows(r);
    html += '<li class="v81-rung' + (r.aside ? ' v81-asiderung' : '') + '" data-rung="' + n + '" data-label="' + v81Esc(r.label) + '"' + (r.aside ? ' data-aside="1"' : '') + '>'
      + '<p class="v81-label"><b>' + v81Esc(r.label) + '</b>' + (r.aside ? ' <span class="v81-mark">' + v81Esc(v81W('aside')) + '</span>' : '') + '</p>'
      + '<p class="v81-rline">' + v81Esc(r.line) + '</p><p class="v81-from">' + v81Esc(v81From(r.from)) + '</p>';
    if (rows.length) html += '<details class="v81-rows" data-n="' + rows.length + '"><summary>' + v81Esc(v81W('onList', { n: rows.length })) + '</summary><ul class="v81-rowlist">' + rows.map(v81RowHtml).join('') + '</ul></details>';
    html += '</li>';
  });
  html += '</ol>';
  if (rowsWaiting()) html += '<p class="v81-sub v81-wait">' + v81Esc(v81W('waiting')) + '</p>';
  if (v81List(l.traps).length) html += '<section class="v81-traps" id="v81-traps" aria-labelledby="v81-traps-h"><h3 class="v32-h2" id="v81-traps-h">' + v81Esc(v81W('trapsH')) + '</h3><p class="v81-sub">' + v81Esc(v81W('trapsLead')) + '</p>' + v81List(l.traps).map(v81TrapHtml).join('') + '</section>';
  if (v81List(l.sources).length) html += '<section class="v81-sources" id="v81-sources" aria-labelledby="v81-sources-h"><h3 class="v32-h2" id="v81-sources-h">' + v81Esc(v81W('sourcesH')) + '</h3><ul class="v81-src">'
    + v81List(l.sources).map(function (s) { return '<li>' + v81Esc(s.title) + (s.publisher ? ', ' + v81Esc(s.publisher) : '') + '</li>'; }).join('') + '</ul></section>';
  return html + '</div>';
  function rowsWaiting() { return !v81Rows() && v81Count(l) > 0; }
}

/* =========== the routes =========== */

var V81_VIEW = 'ladders', V81_ONE = 'ladder';
var V81_ARG = { ladders: '', ladder: '' };
/* Where each page was opened from, for Back: all (the ladders page), one (a ladder), and a classification page's
   country, which the compendium's route does not carry. */
var V81_FROM = { all: null, one: null, cidx: null };
(function () {
  var from = 'compendium';
  var copy = function (reg, name) { try { if (reg && v81Own(reg, from)) reg[name] = reg[from]; } catch (e) { } };
  [V81_VIEW, V81_ONE].forEach(function (name) {
    try { if (typeof V32_PARENT !== 'undefined' && V32_PARENT) V32_PARENT[name] = name === V81_ONE ? V81_VIEW : 'library'; } catch (e) { }
    try { if (typeof V32_OWNER !== 'undefined') copy(V32_OWNER, name); } catch (e) { }
    try { if (typeof V25_UNDER !== 'undefined') copy(V25_UNDER, name); } catch (e) { }
    try { if (typeof V25_HUB !== 'undefined') copy(V25_HUB, name); } catch (e) { }
    try { if (typeof V25_AREA !== 'undefined') copy(V25_AREA, name); } catch (e) { }
    try {
      if (typeof V25_VIEWS !== 'undefined' && V25_VIEWS) V25_VIEWS[name] = function (arg) {
        var a = (arg == null || arg === '') ? String(V81_ARG[name] || '') : String(arg);
        var html = name === V81_ONE ? v81LadderHtml(a) : v81PageHtml();
        if (typeof v32Build === 'function') return v32Build(html, function () { });
        var box = document.createElement('div');
        box.innerHTML = html;
        return box;
      };
    } catch (e) { }
    try { if (typeof V25_GO !== 'undefined' && V25_GO) V25_GO[name] = function (arg) { v81Open(name, arg == null ? '' : String(arg)); }; } catch (e) { }
  });
})();
if (typeof v32Apply === 'function') {
  var _v81Apply = v32Apply;
  v32Apply = function (r) {
    var prev = '';
    try { prev = S.view; if (r && (r.view === V81_VIEW || r.view === V81_ONE)) V81_ARG[r.view] = String(r.arg || ''); } catch (e) { }
    var out = _v81Apply.apply(this, arguments);
    try {
      if (r && r.view === 'compendium' && String(r.arg || '') === 'class' && (prev === V81_VIEW || prev === V81_ONE) && V81_FROM.cidx !== null && S.cmp) S.cmp.idx = V81_FROM.cidx;
    } catch (e) { }
    return out;
  };
}
if (typeof v32Arg === 'function') {
  var _v81Arg = v32Arg;
  v32Arg = function (v) {
    if (v === V81_ONE) return String(V81_ARG.ladder || '');
    return _v81Arg.apply(this, arguments);
  };
}
function v81Here() {
  var v = '', arg = '';
  try { v = S.view; arg = (typeof v32Arg === 'function') ? String(v32Arg(v) || '') : ''; } catch (e) { }
  return { view: v, arg: arg };
}
function v81Open(view, id) {
  var here = v81Here();
  var inside = here.view === V81_VIEW || here.view === V81_ONE || (here.view === 'housedeck' && S._v32run && v81DeckOf(S._v32run.deckId));
  if (!inside) {
    V81_FROM.cidx = (here.view === 'compendium' && S.cmp && S.cmp.idx != null) ? S.cmp.idx : null;
    if (view === V81_VIEW) { V81_FROM.all = here; V81_FROM.one = null; }
    else V81_FROM.one = here;
  } else if (view === V81_ONE && here.view === V81_VIEW) V81_FROM.one = null;
  V81_ARG[view] = id || '';
  if (typeof v32Go === 'function') v32Go({ view: view, arg: id || '' }, 'push');
}
/* Back: a ladder to the page it was opened from (the ladders page by default), the ladders page to its door, a drill
   to its ladder. */
if (typeof v32ParentRoute === 'function') {
  var _v81ParentRoute = v32ParentRoute;
  v32ParentRoute = function () {
    try {
      var run = S._v32run, d = null;
      if (S.view === 'housedeck' && run && run.v32) d = v81DeckOf(run.deckId);
      if (S.view === 'deck') d = v81DeckOf(S._v32deck);
      if (d) return { view: V81_ONE, arg: d.ladder };
      if (S.view === V81_ONE) return V81_FROM.one ? { view: V81_FROM.one.view, arg: V81_FROM.one.arg } : { view: V81_VIEW };
      if (S.view === V81_VIEW && V81_FROM.all) return { view: V81_FROM.all.view, arg: V81_FROM.all.arg };
    } catch (e) { }
    return _v81ParentRoute.apply(this, arguments);
  };
}
/* A country's classification page (codex7's compendium), at that country. */
function v81ClassPage(cty) {
  var i = v81ClassIdx(cty);
  if (i < 0 || typeof v32Go !== 'function') return false;
  v32Go({ view: 'compendium', arg: 'class' }, 'push');
  try { if (S.cmp) { S.cmp.idx = i; V32.pend = 'replace'; render(); } } catch (e) { }
  return true;
}

/* =========== 3. the drills =========== */

var V81_DECK_RE = /^lad:(o|r):([a-z0-9-]+)$/;
var V81_ROUND = 10;
/* Ladders whose rungs are not exclusive, so a row could stand on two: no row drill. */
var V81_NO_ROWS = { 'port-tawny': 1, austria: 1 };
function v81DeckOf(id) { var m = V81_DECK_RE.exec(String(id || '')); return m && v81Ladder(m[2]) ? { kind: m[1], ladder: m[2] } : null; }
function v81IsHouseId(k) {
  if (typeof k !== 'string') return false;
  var bare = k.indexOf('|') > -1 ? k.slice(k.indexOf('|') + 1) : k;
  return /^lad-(?:o-[a-z0-9-]+|r-[0-9a-f]{10})$/.test(bare);
}
/* The rungs a drill asks: the ladder's, the ones beside it left out. */
function v81Labels(l) { return v81List(l && l.rungs).filter(function (r) { return !r.aside; }).map(function (r) { return r.label; }); }
/* A row's name as the front shows it: the words that name a rung are masked. */
var V81_MASK_PHRASE = [/\bvin de france\b/gi, /\bgro(?:ss|\u00df)es\s+gew[\u00e4a]chs\b/gi, /\blate[\s-]+bottled(?:\s+vintage)?\b/gi, /\bgrosse\s+lage\b/gi, /\berste\s+lage\b/gi];
var V81_MASK_WORDS = {
  bordeaux: ['1er', '1st', '2nd', '3rd', '4th', '5th', '2eme', '3eme', '4eme', '5eme', 'premier', 'premiers', 'deuxieme', 'troisieme', 'quatrieme', 'cinquieme', 'grand', 'cru', 'crus', 'classe', 'classes', 'superieur'],
  cru: ['1er', 'premier', 'grand', 'cru'],
  praedikat: ['kabinett', 'spatlese', 'auslese', 'beerenauslese', 'trockenbeerenauslese', 'eiswein', 'gka', 'goldkapsel', 'gg'],
  italy: ['docg', 'doc', 'igt', 'igp', 'dop'],
  spain: ['doca', 'doq', 'do', 'dop'],
  ageing: ['gran', 'reserva', 'crianza', 'joven'],
  port: ['vintage', 'lbv', 'reserve', 'ruby', 'crusted', 'colheita', 'tawny'],
  dac: ['ried', 'riedenwein', 'ortswein', 'gebietswein'],
  wachau: ['smaragd', 'federspiel', 'steinfeder']
};
var V81_MASK_PARTS = { praedikat: 1, ageing: 1, port: 1, dac: 1, wachau: 1 };
var V81_MASK_OF = { '1855-medoc': 'bordeaux', '1855-sauternes': 'bordeaux', 'saint-emilion': 'bordeaux', burgundy: 'cru', 'champagne-echelle': 'cru', 'german-praedikat': 'praedikat', vdp: 'praedikat', italy: 'italy', spain: 'spain', 'spain-ageing': 'ageing', 'port-ruby': 'port', 'port-tawny': 'port', austria: 'praedikat', 'austria-dac': 'dac', wachau: 'wachau' };
function v81Masked(c) {
  var s = String(c && c.name || '');
  V81_MASK_PHRASE.forEach(function (re) { s = s.replace(re, '\u2026'); });
  var set = V81_MASK_WORDS[V81_MASK_OF[c && c.ladder] || ''] || [], prev = false;
  var parts = v81Own(V81_MASK_PARTS, V81_MASK_OF[c && c.ladder] || '');
  s = s.split(/\s+/).map(function (w) {
    var f = v81Fold(w);
    if (set.indexOf(f) >= 0 || (prev && /^[ab]$/.test(f))) { prev = true; return '\u2026'; }
    prev = false;
    /* a hyphened word (Spatlese-Feinherb) is masked part by part where the rung's words are never part of a name */
    if (parts && w.indexOf('-') > 0) return w.split('-').map(function (x) { return set.indexOf(v81Fold(x)) >= 0 ? '\u2026' : x; }).join('-');
    return w;
  }).join(' ');
  return s.replace(/(?:\u2026\s*){2,}/g, '\u2026 ').replace(/\s+/g, ' ').trim();
}
/* A front (its masked name, vintage and list page) shared by cards of two rungs is never dealt: one front, one right
   answer. Kept per ladder and per data file. */
var V81_SHARED = {};
function v81Front(c) { return v81Fold(v81Masked(c)) + '|' + String(c.vintage) + '|' + String(c.section); }
function v81Shared(ladder) {
  var D = v81Data(), list = v81List(D && D.cards && D.cards.row), memo = V81_SHARED[ladder];
  if (memo && memo.d === D && memo.n === list.length) return memo.ids;
  var by = {}, ids = {};
  list.forEach(function (c) { if (c.ladder !== ladder) return; var k = v81Front(c); (by[k] = by[k] || []).push(c); });
  Object.keys(by).forEach(function (k) {
    var g = by[k], rungs = {};
    g.forEach(function (c) { rungs[String(c.rung)] = 1; });
    if (Object.keys(rungs).length > 1) g.forEach(function (c) { ids[c.id] = 1; });
  });
  V81_SHARED[ladder] = { d: D, n: list.length, ids: ids };
  return ids;
}
function v81Cards(deckId) {
  var d = v81DeckOf(deckId), D = v81Data();
  if (!d || !D || !D.cards) return [];
  var l = v81Ladder(d.ladder), labels = v81Labels(l);
  if (d.kind === 'o') {
    var oc = v81OrderCard(l);
    if (!oc || !v81Ordered(l) || v81List(oc.rungs).length < 2) return [];
    return [{ kind: 'lad', mode: 'o', id: oc.id, deck: deckId, l: l, c: oc }];
  }
  if (v81Own(V81_NO_ROWS, l.id) || !v81Ordered(l) || labels.length < 2) return [];
  var shared = v81Shared(l.id);
  var rc = v81List(D.cards.row).filter(function (c) {
    if (c.ladder !== l.id || v81Own(shared, c.id) || !/^lad-r-[0-9a-f]{10}$/.test(String(c.id))) return false;
    var r = l.rungs[c.rung];
    return !!(r && !r.aside && labels.indexOf(r.label) >= 0 && v81RowOk(c));
  });
  /* A drill whose cards all stand on one rung teaches nothing: deal it only when they stand on two or more. */
  var on = {}; rc.forEach(function (c) { on[c.rung] = 1; });
  if (Object.keys(on).length < 2) return [];
  return rc.map(function (c) { return { kind: 'lad', mode: 'r', id: c.id, deck: deckId, l: l, c: c }; });
}
function v81Key(id) { var q = { id: id, cat: 'Ladders', q: id }; try { return (typeof qKey === 'function') ? qKey(q) : id; } catch (e) { return id; } }
function v81Rec(id) { try { var k = v81Key(id); return (typeof ST !== 'undefined' && ST && ST.q && v81Own(ST.q, k)) ? ST.q[k] : null; } catch (e) { return null; } }
/* A round: the cards never asked first, then the ones last missed, then the rest, ten at most, each band shuffled. */
function v81Round(deckId) {
  var bands = [[], [], []];
  v81Cards(deckId).forEach(function (card) {
    var r = v81Rec(card.id);
    bands[!r ? 0 : (Number(r.s) === 0 ? 1 : 2)].push(card);
  });
  var out = [];
  bands.forEach(function (b) { ((typeof shuffle === 'function') ? shuffle(b.slice()) : b.slice()).forEach(function (c) { if (out.length < V81_ROUND) out.push(c); }); });
  return out;
}
function v81Right(card) { return card.mode === 'o' ? v81List(card.c.rungs).slice() : [card.l.rungs[card.c.rung].label]; }
/* The choices: a row's, every rung of its ladder top first; an order's, the rungs shuffled, never already in order. */
function v81Choices(card) {
  var right = v81Right(card);
  if (card.mode === 'r') return v81Labels(card.l);
  var opts = right.slice();
  for (var k = 0; k < 8 && opts.join('|') === right.join('|'); k++) opts = (typeof shuffle === 'function') ? shuffle(right.slice()) : right.slice().reverse();
  if (opts.join('|') === right.join('|')) opts = right.slice().reverse();
  return opts;
}
function v81State(run, card) {
  var n = run.total-run.deck.length;
  if (!run._v81 || run._v81.id !== card.id || run._v81.n !== n) run._v81 = { id: card.id, n: n, opts: v81Choices(card), picks: [], ok: false };
  return run._v81;
}
function v81Record(card, ok) {
  try {
    if (typeof v27RecordHouse === 'function') return v27RecordHouse(card.id, 'Ladders', card.mode === 'o' ? card.l.name : card.c.name, !!ok);
    if (typeof statRecord === 'function') statRecord({ id: card.id, cat: 'Ladders', q: card.c.name || card.l.name }, !!ok);
  } catch (e) { }
  return card.id;
}
function v81RunCard() { var run = S._v32run; return run && run.v32 && run.deck.length && v81DeckOf(run.deckId) ? run.cards[run.deck[0]] : null; }
/* A choice picked: a row's turns the card; an order's is kept until every rung is placed, then the card turns. */
function v81Pick(k) {
  var run = S._v32run, card = v81RunCard();
  if (!card || card.kind !== 'lad' || run.flip) return;
  var st = v81State(run, card);
  if (k < 0 || k >= st.opts.length || st.picks.indexOf(k) >= 0) return;
  st.picks.push(k);
  var right = v81Right(card);
  if (card.mode === 'r') st.ok = right.indexOf(st.opts[k]) >= 0;
  else {
    if (st.picks.length < st.opts.length) return;
    st.ok = st.picks.map(function (i) { return st.opts[i]; }).join('|') === right.join('|');
  }
  v81Record(card, st.ok);
  run.flip = true;
}
function v81Reset() { var run = S._v32run, card = v81RunCard(); if (card && !run.flip && run._v81) run._v81.picks = []; }

/* =========== the card's faces =========== */

function v81DeckName(card) { return card.mode === 'o' ? v81W('orderDrill') : v81W('rowDrill'); }
function v81Eyebrow(card, run) { return v81W('eyebrow', { deck: v81DeckName(card), k: Math.min(run.total, run.total-run.deck.length + 1), n: run.total }); }
function v81FrontHtml(card, run) {
  var c = card.c, st = v81State(run, card);
  var html = '<div class="card v28-front v81-face" id="v32-face" data-lad="' + v81Esc(card.id) + '" data-mode="' + card.mode + '">'
    + '<p class="v28-eyebrow v28-ink">' + v81Esc(v81Eyebrow(card, run)) + '</p>';
  if (card.mode === 'r') {
    html += '<h3 class="v28-fname v81-name" tabindex="-1">' + v81Esc(v81Masked(c)) + '</h3>'
      + '<p class="v81-sub">' + v81Esc(c.vintage) + ' \u00b7 <span class="v81-sec">' + v81Esc(v81Sec(c.section)) + '</span></p>'
      + '<p class="v81-q" id="v81-q">' + v81Esc(v81W('rowQ', { name: card.l.name })) + '</p>';
  } else {
    html += '<h3 class="v28-fname v81-name" tabindex="-1">' + v81Esc(card.l.name) + '</h3><p class="v81-q" id="v81-q">' + v81Esc(v81W('orderQ', { name: card.l.name })) + '</p>';
    if (st.picks.length) html += '<ol class="v81-picked">' + st.picks.map(function (i) { return '<li>' + v81Esc(st.opts[i]) + '</li>'; }).join('') + '</ol>';
    html += '<p class="v81-sub">' + v81Esc(v81W('orderNext', { n: st.picks.length + 1 })) + '</p>';
  }
  html += '<div class="v81-opts" role="group" aria-labelledby="v81-q">';
  st.opts.forEach(function (o, k) {
    if (st.picks.indexOf(k) >= 0) return;
    html += '<button type="button" class="v81-opt" data-v81="pick" data-k="' + k + '" data-val="' + v81Esc(o) + '">' + v81Esc(o) + '</button>';
  });
  html += '</div>';
  if (card.mode === 'o' && st.picks.length) html += '<p><button type="button" class="btn small ghost" data-v81="reset" id="v81-reset">' + v81Esc(v81W('reset')) + '</button></p>';
  return html + '</div>';
}
function v81BackHtml(card, run) {
  var c = card.c, st = v81State(run, card), right = v81Right(card);
  var html = '<div class="card v28-back v81-face" id="v32-face" data-lad="' + v81Esc(card.id) + '" data-mode="' + card.mode + '" data-ok="' + (st.ok ? 1 : 0) + '">'
    + '<p class="v28-eyebrow v28-ink">' + v81Esc(v81Eyebrow(card, run)) + '</p>'
    + '<h3 class="v28-bname" tabindex="-1" id="v32-ans">' + v81Esc(card.mode === 'o' ? card.l.name : c.name) + '</h3>'
    + '<p class="v81-verdict" data-ok="' + (st.ok ? 1 : 0) + '">' + v81Esc(v81W(st.ok ? 'right' : 'wrong')) + '</p>';
  if (card.mode === 'r') {
    var rung = card.l.rungs[c.rung], w = null;
    v81List(rung.rows).some(function (x) { if (String(x.i) === String(c.i)) { w = x; return true; } return false; });
    if (!st.ok) html += '<p class="v81-sub">' + v81Esc(v81W('youSaid', { pick: st.opts[st.picks[0]] })) + '</p>';
    html += '<p class="v81-ans">' + v81Esc(v81W('itIs', { answer: right[0] })) + '</p><p class="v81-sub">' + v81Esc(v81W('rungLine', { line: rung.line })) + '</p>'
      + '<p class="v81-sub v81-sec">' + v81Esc(v81Sec(c.section)) + '</p>';
    if (w) html += '<ul class="v81-rowlist">' + v81RowHtml(w) + '</ul>';
  } else {
    html += '<p class="v81-ans">' + v81Esc(v81W('orderIs', { order: right.join(', ') })) + '</p>';
    if (!st.ok) html += '<p class="v81-sub">' + v81Esc(v81W('orderYours', { order: st.picks.map(function (i) { return st.opts[i]; }).join(', ') })) + '</p>';
    if (card.l.note) html += '<p class="v81-sub">' + v81Esc(card.l.note) + '</p>';
  }
  return html + '</div>';
}
if (typeof v32CardFace === 'function') {
  var _v81CardFace = v32CardFace;
  v32CardFace = function (c, run) {
    if (c && c.kind === 'lad') { try { return run && run.flip ? v81BackHtml(c, run) : v81FrontHtml(c, run); } catch (e) { return ''; } }
    return _v81CardFace.apply(this, arguments);
  };
}
/* The card screen: no Flip (the choices turn the card), one Next once it has turned, and at the end of a round
   Another round in place of the Library's door. */
if (typeof v32CardHtml === 'function') {
  var _v81CardHtml = v32CardHtml;
  v32CardHtml = function () {
    var html = String(_v81CardHtml.apply(this, arguments) || '');
    try {
      var run = S._v32run;
      if (!run || !run.v32 || !v81DeckOf(run.deckId)) return html;
      if (!run.deck.length) return html.replace(/<button type="button" class="btn ghost" data-v32="another">[^<]*<\/button>/, '<button type="button" class="btn ghost" data-v81="deal" data-deck="' + v81Esc(run.deckId) + '" id="v81-another">' + v81Esc(v81W('another')) + '</button>');
      var ok = run._v81 && run.flip ? !!run._v81.ok : false;
      html = html.replace(/<div class="v28-grade v32-ctrl"><button type="button" class="btn gold" data-v32="flip">[^<]*<\/button><\/div>/, '');
      html = html.replace(/<div class="v28-grade v32-ctrl"><button type="button" class="btn gold" data-v32="got">[^<]*<\/button><button type="button" class="btn ghost" data-v32="again">[^<]*<\/button><\/div>/,
        '<div class="v28-grade v32-ctrl"><button type="button" class="btn gold" data-v81="next" data-ok="' + (ok ? 1 : 0) + '" id="v81-next">' + v81Esc(v81W('next')) + '</button></div>');
    } catch (e) { }
    return html;
  };
}
if (typeof v32DeckDef === 'function') {
  var _v81DeckDef = v32DeckDef;
  v32DeckDef = function (id) {
    var d = v81DeckOf(id);
    if (!d) return _v81DeckDef.apply(this, arguments);
    var def = { id: String(id), name: (d.kind === 'o' ? v81W('orderDrill') : v81W('rowDrill')) + ': ' + v81Ladder(d.ladder).name, cards: [], kind: 'lad', learnt: 0 };
    try { def.cards = v81Cards(id); def.learnt = def.cards.filter(function (c) { var r = v81Rec(c.id); return !!(r && Number(r.s) >= 1); }).length; } catch (e) { def.cards = []; }
    return def;
  };
}
function v81Start(deckId) {
  if (!v81DeckOf(deckId) || typeof v32StartRun !== 'function') return false;
  v81Ensure();
  var cards = v81Round(deckId);
  if (!cards.length) { if (typeof toast === 'function') toast(v81W('none')); return false; }
  return v32StartRun(deckId, { cards: cards, push: true, keepOrder: true });
}

/* =========== the house drill rule, widened to the lad- keys =========== */

if (typeof v27IsHouseKey === 'function') {
  var _v81IsHouseKey = v27IsHouseKey;
  v27IsHouseKey = function (k) { return v81IsHouseId(k) || _v81IsHouseKey.apply(this, arguments); };
}
if (typeof v27IsHouseQ === 'function') {
  var _v81IsHouseQ = v27IsHouseQ;
  v27IsHouseQ = function (q) { return !!(q && v81IsHouseId(q.id)) || _v81IsHouseQ.apply(this, arguments); };
}

/* =========== 4. the doors =========== */

function v81Node(doc, html) { var t = doc.createElement('div'); t.innerHTML = html; return t.firstChild; }
function v81DoorRowHtml(id) {
  return '<ul class="v25rows v32rows v81-doorrow" id="' + id + '"><li><button type="button" class="v25row" data-v81="ladders"><span class="v25row-name">' + v81Esc(v81W('doorRow')) + '</span><span class="v25row-line">' + v81Esc(v81W('doorLine')) + '</span></button></li></ul>';
}
/* The Atlas: one row under the countries. */
function v81AtlasDoor(root) {
  var doc = v81Doc(), page = root.querySelector('#v55-hub');
  if (!doc || !page || page.querySelector('#v81-atlas')) return;
  var at = page.querySelector('#v78-atlas-door') || page.querySelector('#v69-rootmore') || page.querySelector('section.v56-countries');
  var node = v81Node(doc, v81DoorRowHtml('v81-atlas'));
  if (at && at.parentNode) at.parentNode.insertBefore(node, at.nextSibling); else page.appendChild(node);
}
/* The classification pages: the index a row to every ladder, a country's page its own ladders. */
function v81ClassDoor(root) {
  var doc = v81Doc(), c = S.cmp;
  if (!doc || !c || c.sec !== 'class' || root.querySelector('#v81-class')) return;
  var head = root.querySelector('.viewhead');
  if (!head) return;
  if (c.idx === null || c.idx === undefined) { head.parentNode.insertBefore(v81Node(doc, v81DoorRowHtml('v81-class')), head.nextSibling); return; }
  var x = v81Classes()[c.idx], mine = x ? v81Ladders().filter(function (l) { return l.cty === x.name; }) : [];
  if (!mine.length) return;
  var node = v81Node(doc, '<ul class="v25rows v32rows v81-classrows" id="v81-class" data-cty="' + v81Esc(x.name) + '">' + mine.map(function (l) { return v81LadderRow(l); }).join('') + '</ul>');
  var at = root.querySelector('.cls-framework') || head;
  at.parentNode.insertBefore(node, at.nextSibling);
}
/* The syllabus: a row under the thread Ladders and labels. */
function v81CmsDoor(root) {
  var doc = v81Doc(), b = root.querySelector('#v70-threads [data-thread="labels"]');
  if (!doc || !b || root.querySelector('#v81-cms')) return;
  var li = b.closest('li');
  if (!li || !li.parentNode) return;
  var node = v81Node(doc, '<ul><li id="v81-cms"><button type="button" class="v25row" data-v81="ladders"><span class="v25row-name">' + v81Esc(v81W('doorRow')) + '</span><span class="v25row-line">' + v81Esc(v81W('doorLine')) + '</span></button></li></ul>').firstChild;
  li.parentNode.insertBefore(node, li.nextSibling);
}
/* Find: the word ladder, 1855, Pradikat or a ladder's name. */
function v81FindHtml(q) {
  var f = v81Fold(q);
  if (f.length < 4 || !v81Data()) return '';
  var word = /\bladders?\b/.test(f) || /\b1855\b/.test(f) || /\bpradikat/.test(f);
  var hits = v81Ladders().filter(function (l) { var n = ' ' + v81Fold(l.name) + ' '; return n.indexOf(' ' + f) >= 0 || (/\b1855\b/.test(f) && /1855/.test(n)) || (/\bpradikat/.test(f) && /pradikat/.test(n)); });
  if (!word && !hits.length) return '';
  var rows = '<li><button type="button" class="secbtn" data-v81="ladders"><span>' + v81Esc(v81W('doorRow')) + '</span><span class="n">' + v81Esc(v81W('pageSub', { n: v81Ladders().length })) + '</span></button></li>'
    + hits.slice(0, 8).map(function (l) { return '<li><button type="button" class="secbtn" data-v81="ladder" data-id="' + v81Esc(l.id) + '"><span>' + v81Esc(l.name) + '</span><span class="n">' + v81Esc(v81W('findOne', { cty: l.cty, n: v81List(l.rungs).length })) + '</span></button></li>'; }).join('');
  return '<section class="v81-find" id="v81-find"><h3 class="secgroup">' + v81Esc(v81W('findH')) + '</h3><ul class="v32hits">' + rows + '</ul></section>';
}
if (typeof v32SearchResults === 'function') {
  var _v81SearchResults = v32SearchResults;
  v32SearchResults = function (q) {
    var html = _v81SearchResults.apply(this, arguments);
    try { var add = v81FindHtml(q); if (add) html = add + (html || ''); } catch (e) { }
    return html;
  };
}
function v81AfterDraw() {
  var doc = v81Doc();
  if (!doc || typeof S === 'undefined' || !S) return;
  var root = doc.getElementById('app') || doc.body;
  if (!root) return;
  if (S.view === 'worldmap' && !S.wmap) { try { v81AtlasDoor(root); } catch (e) { } }
  if (S.view === 'compendium') { try { v81ClassDoor(root); } catch (e) { } }
  if (S.view === 'cms') { try { v81CmsDoor(root); } catch (e) { } }
}
if (typeof v78AfterDraw === 'function') {
  var _v81AfterDraw = v78AfterDraw;
  v78AfterDraw = function () {
    var out = _v81AfterDraw.apply(this, arguments);
    try { v81AfterDraw(); } catch (e) { }
    return out;
  };
}

/* =========== the taps =========== */

function v81Focus(sel) { try { var f = v81Doc().querySelector(sel); if (f && typeof f.focus === 'function') f.focus(); } catch (e) { } }
function v81Click(ev) {
  var t = ev && ev.target;
  var node = t && t.closest ? t.closest('[data-v81]') : null;
  if (!node || node.disabled) return;
  var act = node.getAttribute('data-v81');
  if (['ladders', 'ladder', 'class', 'deal', 'pick', 'reset', 'next', 'trap'].indexOf(act) < 0) return;
  ev.preventDefault();
  if (typeof ev.stopPropagation === 'function') ev.stopPropagation();
  try { if (typeof v32Remember === 'function') v32Remember(node); } catch (e) { }
  if (act === 'ladders') { v81Open(V81_VIEW, ''); return; }
  if (act === 'ladder') { v81Open(V81_ONE, node.getAttribute('data-id') || ''); return; }
  if (act === 'class') { v81ClassPage(node.getAttribute('data-cty') || ''); return; }
  if (act === 'deal') { v81Start(node.getAttribute('data-deck') || ''); return; }
  if (act === 'trap') {
    var key = node.getAttribute('data-key') || '';
    if (v81TrapAnswer(key, Number(node.getAttribute('data-k')))) {
      var box = node.closest('.v81-trap'), doc = v81Doc(), entry = v81TrapEntry(key);
      if (box && doc && entry) { var fresh = v81Node(doc, v81TrapHtml(entry)); box.parentNode.replaceChild(fresh, box); }
      v81Focus('#v81-tv-' + key);
    }
    return;
  }
  var run = S._v32run;
  if (!run || !run.v32 || !v81DeckOf(run.deckId)) return;
  if (act === 'pick' || act === 'reset') {
    if (act === 'pick') v81Pick(Number(node.getAttribute('data-k'))); else v81Reset();
    if (typeof render === 'function') render();
    v81Focus(run.flip ? '#v32-ans' : '#v81-q');
    return;
  }
  if (act === 'next' && run.flip && run._v81) {
    if (typeof v32Grade === 'function') v32Grade(!!run._v81.ok);
    if (typeof render === 'function') render();
    if (typeof v32ShowCard === 'function') v32ShowCard();
  }
}
(function () {
  var doc = v81Doc();
  if (!doc || typeof doc.addEventListener !== 'function') return;
  try { doc.addEventListener('click', v81Click, true); } catch (e) { }
})();

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v81-style'); if (had && had.id === 'v81-style') return; }
  var css = document.createElement('style');
  css.id = 'v81-style';
  css.textContent = [
    '.wrap .v81-page,.wrap .v81-face{overflow-wrap:anywhere}',
    '.wrap .v81-face{text-align:left}',
    '.wrap .v81-lead,.wrap .v81-sub,.wrap .v81-from,.wrap .v81-rline,.wrap .v81-line,.wrap .v81-ans,.wrap .v81-label{margin:4px 0}',
    '.wrap .v81-sub,.wrap .v81-from{font-size:.95em;opacity:.9}',
    '.wrap .v81-rungs{list-style:none;margin:0;padding:0}',
    '.wrap .v81-rung{border-top:1px solid var(--line,#5a4c38);padding:8px 0}',
    '.wrap .v81-asiderung{border-left:3px solid var(--line,#5a4c38);padding-left:8px}',
    '.wrap .v81-mark{font-size:.85em;text-transform:uppercase;letter-spacing:.04em;color:var(--gold,#c9a45c)}',
    '.wrap .v81-rows>summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-weight:600}',
    '.wrap .v81-rowlist{list-style:none;margin:0;padding:0}',
    '.wrap .v81-row{border-top:1px dotted var(--line,#5a4c38);padding:4px 0}',
    '.wrap .v81-doors{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0}',
    '.wrap .v81-door{min-height:44px;max-width:100%;white-space:normal;text-align:left}',
    '.wrap .v81-trap{border-top:1px solid var(--line,#5a4c38);padding:8px 0}',
    '.wrap .v81-tq,.wrap .v81-q{margin:8px 0 6px;font-weight:600}',
    '.wrap .v81-opts{display:flex;flex-direction:column;gap:8px}',
    '.wrap .v81-opt{min-height:44px;padding:8px 12px;border:1px solid var(--ink-soft);border-radius:8px;background:transparent;color:var(--ink);font:inherit;text-align:left;cursor:pointer;max-width:100%}',
    '.wrap .v81-opt:disabled{cursor:default;opacity:.75}',
    '.wrap .v81-isright{border-width:2px;font-weight:600;opacity:1}',
    '.wrap .v81-iswrong{text-decoration:line-through}',
    '.wrap .v81-verdict{margin:6px 0;font-weight:600;color:var(--claret)}',
    '.wrap .v81-picked{margin:4px 0;padding-left:22px}',
    '.wrap .v81-cty{margin:12px 0 4px}',
    '.wrap .v81-src{margin:4px 0;padding-left:18px}',
    '.wrap .v81-doorrow,.wrap .v81-classrows{margin:10px 0}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
