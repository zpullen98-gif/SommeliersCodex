/* ================== CODEX LXXX: LIST DRILLS ==================

   The review's wave 7c. Loaded after codex79.js and before boot.js, with
   its answer file js/data-list-drills.js (LIST_DRILLS, built by
   .scripts/drills/build-list-drills.cjs from the printed list) loaded just
   before it. It edits no earlier layer and no data body; every wrapper is
   typeof guarded and outermost, and the layer declares with var and
   function only. Every string it shows lives in V80_WORDS (read by v80W);
   its CSS lives in its own v80-style element.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. THREE DRILLS on codex32's one card screen, under their own deck ids
      (ld:burgundy, ld:bordeaux, ld:germany), a round of ten at a time.
      Burgundy: a row's name and bin; its village, then its level.
      Bordeaux: a chateau; its growth on the roster the answer file names.
      Germany: a row; its Pradikat (or the dry term it prints instead),
      then where the Pradikat sits in the order. Every choice is one of the
      deck's own answers, and the right one is the answer file's.
   2. THE ANSWER: each question with the pick and the answer, the row's own
      list line and price, the reference it rests on, and a door to its
      served card or its vertical (codex79) where one exists.
   3. THE DOORS: on Brennan's Rehearse and the full list, all three; on the
      Burgundy and Bordeaux region pages and the German regions', its own.

   THE STORE. Each answer goes to the existing record (statRecord, ST.q)
   under an ld- key, one a question: ld-<card>-village, -level, -growth,
   -praedikat, -place. The house drill rule holds them: codex27's house key
   test is widened to the ld- prefix, so no level, no Court bar and no
   sitting card counts them, and no spaced review deals them. A past row is
   never dealt, and the stored level is never moved. */

var V80_WORDS = {
  burgundy: 'Burgundy on the list',
  bordeaux: 'Bordeaux on the list',
  germany: 'Germany on the list',
  burgundyLine: 'A wine from the list: its village, then its level',
  bordeauxLine: 'A chateau from the list: its growth',
  germanyLine: 'A wine from the list: its Pr\u00e4dikat, then its place in the order',
  doorsH: 'List drills',
  doorsLead: 'Rows of the list, asked with choices drawn from the list itself. Practice: nothing here counts toward the sitting.',
  regionDoor: 'Drill the list: {deck}',
  eyebrow: '{deck}, question {k} of {n}',
  bin: 'Bin {bin}',
  qVillage: 'Which village is it from?',
  qLevel: 'At which level is it labelled?',
  qGrowth: 'What is its growth?',
  qPraedikat: 'Which Pr\u00e4dikat does it print?',
  qPlace: 'Where does {p} sit in the order?',
  regional: 'Regional, no single village',
  lvRegional: 'Regional',
  lvVillage: 'Village',
  lvPremier: 'Premier cru',
  lvGrand: 'Grand cru',
  place1: 'First in the order',
  place2: 'Second in the order',
  place3: 'Third in the order',
  place4: 'Fourth in the order',
  place5: 'Fifth in the order',
  place6: 'Sixth in the order',
  dryOnly: 'No Pr\u00e4dikat: {term}',
  cl1855: '{g} (1855)',
  clSweet: '{g} (1855, Sauternes and Barsac)',
  clStEm: '{g} (Saint-\u00c9milion, 2022)',
  clGraves: 'Cru Class\u00e9 (Graves, 1959)',
  answerH: 'The answer',
  right: 'Right',
  wrong: 'Not this time',
  youSaid: 'You said {pick}.',
  itIs: 'It is {answer}.',
  villages: 'The grand cru {cru} lies in {list}.',
  orderLine: 'The order the reference gives: {order}.',
  stEm: 'The rank of the 2022 edition, whatever the vintage.',
  listH: 'On the list',
  listLine: '{name} {vintage}, {size}, {price}',
  restsH: 'It rests on',
  wineDoor: 'Open its wine card',
  next: 'Next',
  another: 'Another round',
  none: 'Nothing to drill here yet.',
  waiting: 'The list is being read; the doors to the cards follow.'
};
function v80W(key, vars) {
  var s = Object.prototype.hasOwnProperty.call(V80_WORDS, key) ? V80_WORDS[key] : '';
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v80Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v80Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v80List(a) { return Array.isArray(a) ? a : []; }
function v80Doc() { try { return (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') ? document : null; } catch (e) { return null; } }
function v80Data() { return (typeof LIST_DRILLS !== 'undefined' && LIST_DRILLS && typeof LIST_DRILLS === 'object') ? LIST_DRILLS : null; }
function v80Price(n) { try { if (typeof v29Price === 'function') return v29Price(n); } catch (e) { } return typeof n === 'number' ? '$' + n : String(n == null ? '' : n); }

/* =========== the decks =========== */

var V80_DECKS = ['burgundy', 'bordeaux', 'germany'];
var V80_DECK_RE = /^ld:(burgundy|bordeaux|germany)$/;
var V80_ROUND = 10;
var V80_STEPS = { burgundy: ['village', 'level'], bordeaux: ['growth'], germany: ['praedikat', 'place'] };
var V80_LEVELS = { regional: 'lvRegional', village: 'lvVillage', 'premier cru': 'lvPremier', 'grand cru': 'lvGrand' };
var V80_CLASS = { 'bordeaux-1855-red': 'cl1855', 'bordeaux-1855-sweet': 'clSweet', 'saint-emilion-2022': 'clStEm', 'graves-1959': 'clGraves' };
function v80DeckOf(id) { var m = V80_DECK_RE.exec(String(id || '')); return m ? m[1] : ''; }
function v80IsHouseId(k) {
  if (typeof k !== 'string') return false;
  var bare = k.indexOf('|') > -1 ? k.slice(k.indexOf('|') + 1) : k;
  return /^ld-[0-9a-f]{10}/.test(bare);
}
/* The current list rows by entry index, once the list is read (codex79's index); null before. */
function v80Rows() { try { return (typeof v79Rows === 'function') ? v79Rows() : null; } catch (e) { return null; } }
/* A card may be dealt when its row is a current row of the list, by its index, name and vintage; before the list
   is read, the answer file (built from current rows only) stands. */
function v80Dealable(c) {
  if (!c || typeof c.id !== 'string' || !/^ld-[0-9a-f]{10}(?:-\d+)?$/.test(c.id)) return false;
  var rows = v80Rows();
  if (!rows) return true;
  var r = v80Own(rows, String(c.i)) ? rows[String(c.i)] : null;
  return !!(r && !r.past && r.group == null && String(r.name) === String(c.name) && String(r.vintage) === String(c.vintage));
}
function v80Cards(deck) {
  var D = v80Data();
  if (!D || V80_DECKS.indexOf(deck) < 0) return [];
  var shared = v80Shared(deck);
  return v80List(D[deck]).filter(function (c) { return !v80Own(shared, c.id) && v80Dealable(c); }).map(function (c) { return { kind: 'ld', id: c.id, deck: deck, c: c }; });
}
/* A card whose front (its masked name and vintage) is the same as another card's with a different answer is never
   dealt: one front, one right answer. Kept per deck and per answer file. */
var V80_SHARED = {};
function v80Sig(c) { return JSON.stringify([c.level || null, v80List(c.villages), c.growth || null, c.classification || null, c.praedikat || null, c.dry || null, c.place || null]); }
function v80Shared(deck) {
  var D = v80Data(), list = v80List(D && D[deck]), memo = V80_SHARED[deck];
  if (memo && memo.d === D && memo.n === list.length) return memo.ids;
  var by = {}, ids = {};
  list.forEach(function (c) {
    var k = v80Masked({ deck: deck, c: c }).toLowerCase() + '|' + String(c.vintage);
    (by[k] = by[k] || []).push(c);
  });
  Object.keys(by).forEach(function (k) {
    var g = by[k], sigs = {};
    g.forEach(function (c) { sigs[v80Sig(c)] = 1; });
    if (Object.keys(sigs).length > 1) g.forEach(function (c) { ids[c.id] = 1; });
  });
  V80_SHARED[deck] = { d: D, n: list.length, ids: ids };
  return ids;
}
function v80Key(id) {
  var q = { id: id, cat: 'Our List', q: id };
  try { return (typeof qKey === 'function') ? qKey(q) : id; } catch (e) { return id; }
}
function v80Rec(id) { try { var k = v80Key(id); return (typeof ST !== 'undefined' && ST && ST.q && v80Own(ST.q, k)) ? ST.q[k] : null; } catch (e) { return null; } }
/* A card learnt: every question of it answered right last time. */
function v80Learnt(card) {
  return V80_STEPS[card.deck].every(function (s) { var r = v80Rec(card.id + '-' + s); return !!(r && Number(r.s) >= 1); });
}
/* A round: the cards never asked first, then the ones last missed, then the rest, ten at most, each band shuffled. */
function v80Round(deck) {
  var all = v80Cards(deck), bands = [[], [], []];
  all.forEach(function (card) {
    var recs = V80_STEPS[deck].map(function (s) { return v80Rec(card.id + '-' + s); });
    if (recs.every(function (r) { return !r; })) bands[0].push(card);
    else if (recs.some(function (r) { return r && Number(r.s) === 0; })) bands[1].push(card);
    else bands[2].push(card);
  });
  var out = [];
  bands.forEach(function (b) {
    var x = (typeof shuffle === 'function') ? shuffle(b.slice()) : b.slice();
    x.forEach(function (c) { if (out.length < V80_ROUND) out.push(c); });
  });
  return out;
}

/* =========== the questions and their choices =========== */

function v80Cap(s) { s = String(s || ''); return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; }
function v80GrowthLabel(c) {
  var k = v80Own(V80_CLASS, c.classification) ? V80_CLASS[c.classification] : 'cl1855';
  return v80W(k, { g: v80Cap(c.growth) });
}
function v80PlaceLabel(n) { return v80W('place' + n); }
/* The answer of one question of a card, as a label; for Burgundy's village a grand cru's every village is right. */
function v80Answers(c, step) {
  if (step === 'village') return c.level === 'regional' ? [v80W('regional')] : v80List(c.villages).slice();
  if (step === 'level') return [v80W(V80_LEVELS[c.level] || 'lvVillage')];
  if (step === 'growth') return [v80GrowthLabel(c)];
  if (step === 'praedikat') return [c.praedikat ? c.praedikat : v80W('dryOnly', { term: c.dry })];
  if (step === 'place') return c.place ? [v80PlaceLabel(c.place)] : [];
  return [];
}
/* The deck's own answers to a question: every label any of its cards answers with. */
var V80_POOL = {};
function v80Pool(deck, step) {
  var D = v80Data(), key = deck + '|' + step;
  if (V80_POOL[key] && V80_POOL[key].d === D) return V80_POOL[key].list;
  var seen = {}, list = [];
  v80List(D && D[deck]).forEach(function (c) {
    v80Answers(c, step).forEach(function (a) { if (!v80Own(seen, a)) { seen[a] = { n: 0, cl: c.classification || '' }; list.push(a); } seen[a].n++; });
  });
  V80_POOL[key] = { d: D, list: list, by: seen };
  return list;
}
/* Four choices: the answer and three others of the deck's own answers; for a growth, those of its own roster first. */
function v80Choices(card, step) {
  var right = v80Answers(card.c, step);
  if (!right.length) return null;
  var pool = v80Pool(card.deck, step).filter(function (a) { return right.indexOf(a) < 0; });
  pool = (typeof shuffle === 'function') ? shuffle(pool.slice()) : pool.slice();
  if (step === 'growth') {
    var by = V80_POOL[card.deck + '|' + step].by, mine = card.c.classification;
    pool.sort(function (a, b) { return (by[a].cl === mine ? 0 : 1)-(by[b].cl === mine ? 0 : 1); });
  }
  var pick = right[Math.floor(Math.random() * right.length)];
  var opts = [pick].concat(pool.slice(0, 3));
  if (step === 'place') opts.sort(function (a, b) { return v80PlaceN(a)-v80PlaceN(b); });
  else if (step === 'level') opts.sort(function (a, b) { return v80LevelN(a)-v80LevelN(b); });
  else if (typeof shuffle === 'function') opts = shuffle(opts);
  return { opts: opts, right: right };
}
function v80PlaceN(label) { for (var n = 1; n <= 6; n++) if (v80PlaceLabel(n) === label) return n; return 9; }
function v80LevelN(label) { var o = ['lvRegional', 'lvVillage', 'lvPremier', 'lvGrand'].map(function (k) { return v80W(k); }); var i = o.indexOf(label); return i < 0 ? 9 : i; }
/* The steps a card is asked: a German row printing no Pradikat is asked its term alone. */
function v80Steps(card) { return V80_STEPS[card.deck].filter(function (s) { return v80Answers(card.c, s).length > 0; }); }
function v80Question(card, step) {
  if (step === 'village') return v80W('qVillage');
  if (step === 'level') return v80W('qLevel');
  if (step === 'growth') return v80W('qGrowth');
  if (step === 'praedikat') return v80W('qPraedikat');
  return v80W('qPlace', { p: card.c.praedikat });
}
/* The state of the card showing, on the run: { id, n (its place in the run), steps, at, picks, choices }. */
function v80State(run, card) {
  var n = run.total-run.deck.length;
  if (!run._v80 || run._v80.id !== card.id || run._v80.n !== n) {
    var steps = v80Steps(card);
    run._v80 = { id: card.id, n: n, steps: steps, at: 0, picks: [], choices: steps.map(function (s) { return v80Choices(card, s); }), ok: false };
  }
  return run._v80;
}
function v80Record(card, step, ok) {
  var id = card.id + '-' + step;
  try {
    if (typeof v27RecordHouse === 'function') return v27RecordHouse(id, 'Our List', card.c.name, !!ok);
    if (typeof statRecord === 'function') statRecord({ id: id, cat: 'Our List', q: card.c.name }, !!ok);
  } catch (e) { }
  return id;
}
/* A choice picked: kept, and once the last question is answered every answer is recorded and the card turns. */
function v80Pick(k) {
  var run = S._v32run, card = run && run.v32 && run.deck.length ? run.cards[run.deck[0]] : null;
  if (!card || card.kind !== 'ld' || run.flip) return;
  var st = v80State(run, card), ch = st.choices[st.at];
  if (!ch || k < 0 || k >= ch.opts.length) return;
  st.picks[st.at] = ch.opts[k];
  st.at++;
  if (st.at < st.steps.length) return;
  st.ok = true;
  st.steps.forEach(function (s, i) {
    var ok = st.choices[i].right.indexOf(st.picks[i]) >= 0;
    if (!ok) st.ok = false;
    v80Record(card, s, ok);
  });
  run.flip = true;
}

/* =========== the card's faces =========== */

function v80Eyebrow(card, run) {
  return v80W('eyebrow', { deck: v80W(card.deck), k: Math.min(run.total, run.total-run.deck.length + 1), n: run.total });
}
function v80SecTitle(c) {
  var rows = v80Rows(), r = rows && v80Own(rows, String(c.i)) ? rows[String(c.i)] : null;
  return r && r.place ? String(r.place).split(/\s*~\s*/).join(', ') : '';
}
/* The name as the question shows it: the words that would give the answer away are masked (a rank, a Pradikat or a
   dry term, and for Burgundy its level and any village of the deck); the answer shows the row whole. */
var V80_MASK = {
  burgundy: [/\b(?:1er|premier|grand)\s+cru\b/gi, /\b1er\b/gi],
  bordeaux: [/(?:\b(?:1er|1st|2[\u00e8e]me|2nd|3[\u00e8e]me|3rd|4[\u00e8e]me|4th|5[\u00e8e]me|5th|premier|deuxi[\u00e8e]me|troisi[\u00e8e]me|quatri[\u00e8e]me|cinqui[\u00e8e]me)\s+)?(?:\bgrand\s+)?\bcru\s+class[\u00e9e]e?(?:\s+[AB]\b)?/gi, /\bsup[\u00e9e]rieur\b/gi],
  germany: [/\b(?:trockenbeerenauslese|beerenauslese|sp[\u00e4a]tlese|auslese|kabinett|eiswein|gka|goldkapsel|halbtrocken|trocken|feinherb|gg)\b/gi, /\bgro(?:ss|\u00df)es\s+gew[\u00e4a]chs\b/gi]
};
var V80_VILLAGE_RE = { d: null, re: null };
function v80VillageRe() {
  var D = v80Data();
  if (V80_VILLAGE_RE.d === D) return V80_VILLAGE_RE.re;
  var seen = {}, list = [];
  v80List(D && D.burgundy).forEach(function (c) { v80List(c.villages).forEach(function (v) { if (!v80Own(seen, v)) { seen[v] = 1; list.push(v); } }); });
  list.sort(function (a, b) { return b.length-a.length; });
  var re = list.length ? new RegExp('(?:' + list.map(function (v) { return v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/[-\s]+/g, '[-\\s]+'); }).join('|') + ')', 'gi') : null;
  V80_VILLAGE_RE.d = D; V80_VILLAGE_RE.re = re;
  return re;
}
function v80Masked(card) {
  var s = String(card.c.name || '');
  v80List(V80_MASK[card.deck]).forEach(function (re) { s = s.replace(re, '\u2026'); });
  if (card.deck === 'burgundy') { var vr = v80VillageRe(); if (vr) s = s.replace(vr, '\u2026'); }
  return s.replace(/\s+/g, ' ').replace(/(?:\u2026\s*){2,}/g, '\u2026 ').trim();
}
function v80FrontHtml(card, run) {
  var c = card.c, st = v80State(run, card), step = st.steps[st.at], ch = st.choices[st.at];
  var html = '<div class="card v28-front v80-face" id="v32-face" data-ld="' + v80Esc(card.id) + '" data-step="' + v80Esc(step) + '">'
    + '<p class="v28-eyebrow v28-ink">' + v80Esc(v80Eyebrow(card, run)) + '</p>'
    + '<h3 class="v28-fname v80-name" tabindex="-1">' + v80Esc(v80Masked(card)) + '</h3>'
    + '<p class="v80-sub">' + v80Esc(c.vintage) + (c.bin ? ' \u00b7 ' + v80Esc(v80W('bin', { bin: c.bin })) : '') + '</p>';
  st.picks.forEach(function (p, i) { html += '<p class="v80-done">' + v80Esc(v80Question(card, st.steps[i])) + ' <b>' + v80Esc(p) + '</b></p>'; });
  html += '<p class="v80-q" id="v80-q">' + v80Esc(v80Question(card, step)) + '</p><div class="v80-opts" role="group" aria-labelledby="v80-q">';
  v80List(ch && ch.opts).forEach(function (o, k) {
    html += '<button type="button" class="v80-opt" data-v80="pick" data-k="' + k + '" data-val="' + v80Esc(o) + '">' + v80Esc(o) + '</button>';
  });
  return html + '</div></div>';
}
function v80RefsHtml(c) {
  var D = v80Data(), src = D && D.refs && v80Own(D.refs, c.ref) ? D.refs[c.ref] : [];
  if (!v80List(src).length) return '';
  return '<p class="v28-eyebrow v28-ink">' + v80Esc(v80W('restsH')) + '</p><ul class="v80-refs" data-ref="' + v80Esc(c.ref) + '">' + v80List(src).map(function (s) {
    return '<li>' + v80Esc(s.title) + (s.publisher ? ', ' + v80Esc(s.publisher) : '') + '</li>';
  }).join('') + '</ul>';
}
function v80DoorsHtml(c) {
  var html = '', rows = v80Rows(), r = rows && v80Own(rows, String(c.i)) ? rows[String(c.i)] : null;
  var wine = null;
  try { wine = (r && r.card && typeof v79Wine === 'function') ? v79Wine(r.card) : null; } catch (e) { wine = null; }
  try { if (wine && typeof v79Past === 'function' && v79Past(wine)) wine = null; } catch (e) { wine = null; }
  if (wine) html += '<button type="button" class="btn small ghost v80-door" data-v79="wine" data-id="' + v80Esc(wine.id) + '" data-door="wine">' + v80Esc(v80W('wineDoor')) + '</button>';
  var v = null;
  try {
    if (r && typeof v79RowVertical === 'function') v = v79RowVertical(r);
    else if (typeof v79Index === 'function') {
      var ix = v79Index(), vid = ix && v80Own(ix.byN, String(c.i)) ? ix.byN[String(c.i)] : '';
      v = vid ? ix.byId[vid] : null;
      if (v && !v80List(v.g.rows).some(function (x) { return String(x.i) === String(c.i) && String(x.vintage) === String(c.vintage); })) v = null;
    }
  } catch (e) { v = null; }
  if (v && typeof v79W === 'function') html += '<button type="button" class="btn small ghost v80-door" data-v79="go" data-id="' + v80Esc(v.g.id) + '" data-door="vertical">' + v80Esc(v79W('door', { n: v.n })) + '</button>';
  return html ? '<p class="v80-doors">' + html + '</p>' : (rows ? '' : '<p class="v80-sub">' + v80Esc(v80W('waiting')) + '</p>');
}
function v80BackHtml(card, run) {
  var c = card.c, st = v80State(run, card);
  var html = '<div class="card v28-back v80-face" id="v32-face" data-ld="' + v80Esc(card.id) + '" data-ok="' + (st.ok ? 1 : 0) + '">'
    + '<p class="v28-eyebrow v28-ink">' + v80Esc(v80Eyebrow(card, run)) + '</p>'
    + '<h3 class="v28-bname" tabindex="-1" id="v32-ans">' + v80Esc(c.name) + '</h3>'
    + '<p class="v80-verdict" data-ok="' + (st.ok ? 1 : 0) + '">' + v80Esc(v80W(st.ok ? 'right' : 'wrong')) + '</p>';
  st.steps.forEach(function (s, i) {
    var ch = st.choices[i], ok = ch.right.indexOf(st.picks[i]) >= 0;
    var ans = s === 'village' && c.level === 'grand cru' && v80List(c.villages).length > 1 ? v80W('villages', { cru: c.grandCru || '', list: c.villages.join(', ') }) : v80W('itIs', { answer: ch.right[0] });
    html += '<div class="v80-step" data-step="' + v80Esc(s) + '" data-ok="' + (ok ? 1 : 0) + '"><p class="v80-q">' + v80Esc(v80Question(card, s)) + '</p>'
      + (ok ? '' : '<p class="v80-sub">' + v80Esc(v80W('youSaid', { pick: st.picks[i] })) + '</p>') + '<p class="v80-ans">' + v80Esc(ans) + '</p></div>';
  });
  var D = v80Data(), extra = [];
  if (card.deck === 'germany') {
    if (c.praedikat && D && D.meta) extra.push(v80W('orderLine', { order: v80List(D.meta.order).join(', ') }));
    var terms = (D && D.meta && D.meta.terms) || {};
    if (c.dry && v80Own(terms, c.dry)) extra.push(c.dry + ': ' + terms[c.dry]);
    if (c.goldkapsel && v80Own(terms, 'Goldkapsel')) extra.push('Goldkapsel: ' + terms.Goldkapsel);
    if (c.feinherb && v80Own(terms, 'Feinherb')) extra.push('Feinherb: ' + terms.Feinherb);
  }
  if (c.classification === 'saint-emilion-2022') extra.push(v80W('stEm'));
  extra.forEach(function (t) { html += '<p class="v80-sub">' + v80Esc(t) + '</p>'; });
  var sec = v80SecTitle(c);
  html += '<p class="v28-eyebrow v28-ink">' + v80Esc(v80W('listH')) + '</p>' + (sec ? '<p class="v80-sub v80-sec">' + v80Esc(sec) + '</p>' : '')
    + '<p class="v80-line" data-n="' + v80Esc(c.i) + '">' + v80Esc(v80W('listLine', { name: c.name, vintage: c.vintage, size: c.size, price: v80Price(c.price) })) + (c.bin ? ' \u00b7 ' + v80Esc(v80W('bin', { bin: c.bin })) : '') + '</p>'
    + v80RefsHtml(c) + v80DoorsHtml(c);
  return html + '</div>';
}

if (typeof v32CardFace === 'function') {
  var _v80CardFace = v32CardFace;
  v32CardFace = function (c, run) {
    if (c && c.kind === 'ld') { try { return run && run.flip ? v80BackHtml(c, run) : v80FrontHtml(c, run); } catch (e) { return ''; } }
    return _v80CardFace.apply(this, arguments);
  };
}
/* The card screen: no Flip for a drill card (its choices turn it), one Next once it has turned, and at the end of a
   round Another round in place of the Library's door. */
if (typeof v32CardHtml === 'function') {
  var _v80CardHtml = v32CardHtml;
  v32CardHtml = function () {
    var html = String(_v80CardHtml.apply(this, arguments) || '');
    try {
      var run = S._v32run;
      if (!run || !run.v32 || !v80DeckOf(run.deckId)) return html;
      if (!run.deck.length) return html.replace(/<button type="button" class="btn ghost" data-v32="another">[^<]*<\/button>/, '<button type="button" class="btn ghost" data-v80="deal" data-deck="' + v80Esc(run.deckId) + '" id="v80-another">' + v80Esc(v80W('another')) + '</button>');
      var ok = run._v80 && run.flip ? !!run._v80.ok : false;
      html = html.replace(/<div class="v28-grade v32-ctrl"><button type="button" class="btn gold" data-v32="flip">[^<]*<\/button><\/div>/, '');
      html = html.replace(/<div class="v28-grade v32-ctrl"><button type="button" class="btn gold" data-v32="got">[^<]*<\/button><button type="button" class="btn ghost" data-v32="again">[^<]*<\/button><\/div>/,
        '<div class="v28-grade v32-ctrl"><button type="button" class="btn gold" data-v80="next" data-ok="' + (ok ? 1 : 0) + '" id="v80-next">' + v80Esc(v80W('next')) + '</button></div>');
    } catch (e) { }
    return html;
  };
}
if (typeof v32DeckDef === 'function') {
  var _v80DeckDef = v32DeckDef;
  v32DeckDef = function (id) {
    var deck = v80DeckOf(id);
    if (!deck) return _v80DeckDef.apply(this, arguments);
    var def = { id: String(id), name: v80W(deck), cards: [], kind: 'ld', learnt: 0 };
    try { def.cards = v80Cards(deck); def.learnt = def.cards.filter(v80Learnt).length; } catch (e) { def.cards = []; }
    return def;
  };
}
/* Back from a drill: to the page it was opened from. */
var V80_FROM = null;
if (typeof v32ParentRoute === 'function') {
  var _v80ParentRoute = v32ParentRoute;
  v32ParentRoute = function () {
    try {
      var run = S._v32run;
      if ((S.view === 'housedeck' && run && run.v32 && v80DeckOf(run.deckId)) || (S.view === 'deck' && v80DeckOf(S._v32deck))) return V80_FROM ? { view: V80_FROM.view, arg: V80_FROM.arg } : { view: 'fulllist' };
    } catch (e) { }
    return _v80ParentRoute.apply(this, arguments);
  };
}

/* =========== the house drill rule, widened to the ld- keys =========== */

if (typeof v27IsHouseKey === 'function') {
  var _v80IsHouseKey = v27IsHouseKey;
  v27IsHouseKey = function (k) { return v80IsHouseId(k) || _v80IsHouseKey.apply(this, arguments); };
}
if (typeof v27IsHouseQ === 'function') {
  var _v80IsHouseQ = v27IsHouseQ;
  v27IsHouseQ = function (q) { return !!(q && v80IsHouseId(q.id)) || _v80IsHouseQ.apply(this, arguments); };
}

/* =========== starting a drill =========== */

function v80Ensure() {
  try {
    if (typeof V29_LIST !== 'undefined' && V29_LIST && V29_LIST.status === 'ready') return;
    if (typeof V29_LIST !== 'undefined' && V29_LIST && V29_LIST.status === 'loading') return;
    var h = (typeof v79House === 'function') ? v79House() : null;
    if (!h || typeof v29Load !== 'function') return;
    Promise.resolve(v29Load(h)).then(function () { try { if (S && S.view === 'housedeck' && S._v32run && v80DeckOf(S._v32run.deckId) && typeof render === 'function') render(); } catch (e) { } });
  } catch (e) { }
}
function v80Start(deckId) {
  var deck = v80DeckOf(deckId);
  if (!deck || typeof v32StartRun !== 'function') return false;
  try { if (S.view !== 'housedeck') V80_FROM = { view: S.view, arg: (typeof v32Arg === 'function' ? String(v32Arg(S.view) || '') : '') }; } catch (e) { V80_FROM = null; }
  v80Ensure();
  var cards = v80Round(deck);
  if (!cards.length) { if (typeof toast === 'function') toast(v80W('none')); return false; }
  return v32StartRun(deckId, { cards: cards, push: true });
}

/* =========== the doors =========== */

function v80RowsHtml(id) {
  return '<ul class="v25rows v32rows v80-drills" id="' + id + '">' + V80_DECKS.map(function (d) {
    var n = v80Cards(d).length;
    if (!n) return '';
    return '<li><button type="button" class="v25row" data-v80="deal" data-deck="ld:' + d + '"><span class="v25row-name">' + v80Esc(v80W(d)) + '</span><span class="v25row-line">' + v80Esc(v80W(d + 'Line')) + '</span></button></li>';
  }).join('') + '</ul>';
}
function v80Node(doc, html) { var t = doc.createElement('div'); t.innerHTML = html; return t.firstChild; }
function v80PageDoors(root, id, after) {
  var doc = v80Doc();
  if (!doc || !v80Data() || root.querySelector('#' + id)) return;
  var head = root.querySelector('.viewhead');
  if (!head) return;
  var node = v80Node(doc, '<section class="v80-doorbox" id="' + id + '" aria-labelledby="' + id + '-h"><h3 class="secgroup" id="' + id + '-h">' + v80Esc(v80W('doorsH')) + '</h3><p class="v80-lead">' + v80Esc(v80W('doorsLead')) + '</p>' + v80RowsHtml(id + '-rows') + '</section>');
  var at = (after && root.querySelector(after)) || head;
  at.parentNode.insertBefore(node, at.nextSibling);
}
var V80_REGION = { burgundy: 'burgundy', bordeaux: 'bordeaux', ahr: 'germany', mosel: 'germany', rheingau: 'germany', nahe: 'germany', rheinhessen: 'germany', pfalz: 'germany', franken: 'germany', wurttemberg: 'germany', baden: 'germany', mittelrhein: 'germany' };
function v80RegionDoor(root) {
  var doc = v80Doc(), slug = '';
  try { slug = (typeof v32Arg === 'function') ? String(v32Arg('region') || '') : ''; } catch (e) { slug = ''; }
  var deck = v80Own(V80_REGION, slug) ? V80_REGION[slug] : '';
  if (!doc || !deck || root.querySelector('#v80-region') || !v80Cards(deck).length) return;
  var page = root.querySelector('.v39-article') || root, head = page.querySelector('.viewhead');
  if (!head) return;
  var node = v80Node(doc, '<p class="v80-region" id="v80-region" data-deck="ld:' + deck + '"><button type="button" class="btn small ghost" data-v80="deal" data-deck="ld:' + deck + '">' + v80Esc(v80W('regionDoor', { deck: v80W(deck) })) + '</button></p>');
  var at = page.querySelector('#v69-chips') || head;
  at.parentNode.insertBefore(node, at.nextSibling);
}
function v80AfterDraw() {
  var doc = v80Doc();
  if (!doc || typeof S === 'undefined' || !S) return;
  var root = doc.getElementById('app') || doc.body;
  if (!root) return;
  if (S.view === 'houserehearsal') { try { v80PageDoors(root, 'v80-rehearse', ''); } catch (e) { } }
  if (S.view === 'fulllist') { try { v80PageDoors(root, 'v80-list', '#v79-list-door'); } catch (e) { } }
  if (S.view === 'region') { try { v80RegionDoor(root); } catch (e) { } }
}
if (typeof v78AfterDraw === 'function') {
  var _v80AfterDraw = v78AfterDraw;
  v78AfterDraw = function () {
    var out = _v80AfterDraw.apply(this, arguments);
    try { v80AfterDraw(); } catch (e) { }
    return out;
  };
}

/* =========== the taps =========== */

function v80Click(ev) {
  var t = ev && ev.target;
  var node = t && t.closest ? t.closest('[data-v80]') : null;
  if (!node || node.disabled) return;
  var act = node.getAttribute('data-v80');
  if (act !== 'pick' && act !== 'next' && act !== 'deal') return;
  ev.preventDefault();
  if (typeof ev.stopPropagation === 'function') ev.stopPropagation();
  try { if (typeof v32Remember === 'function') v32Remember(node); } catch (e) { }
  if (act === 'deal') { v80Start(node.getAttribute('data-deck') || ''); return; }
  var run = S._v32run;
  if (!run || !run.v32 || !v80DeckOf(run.deckId)) return;
  if (act === 'pick') {
    v80Pick(Number(node.getAttribute('data-k')));
    if (typeof render === 'function') render();
    try { var f = v80Doc().querySelector(run.flip ? '#v32-ans' : '#v80-q'); if (f && typeof f.focus === 'function') f.focus(); } catch (e) { }
    return;
  }
  if (act === 'next' && run.flip && run._v80) {
    if (typeof v32Grade === 'function') v32Grade(!!run._v80.ok);
    if (typeof render === 'function') render();
    if (typeof v32ShowCard === 'function') v32ShowCard();
  }
}
(function () {
  var doc = v80Doc();
  if (!doc || typeof doc.addEventListener !== 'function') return;
  try { doc.addEventListener('click', v80Click, true); } catch (e) { }
})();

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v80-style'); if (had && had.id === 'v80-style') return; }
  var css = document.createElement('style');
  css.id = 'v80-style';
  css.textContent = [
    '.wrap .v80-face{overflow-wrap:anywhere;text-align:left}',
    '.wrap .v80-name{margin:4px 0}',
    '.wrap .v80-sub,.wrap .v80-done,.wrap .v80-line,.wrap .v80-ans{margin:4px 0}',
    '.wrap .v80-q{margin:10px 0 6px;font-weight:600}',
    '.wrap .v80-opts{display:flex;flex-direction:column;gap:8px}',
    '.wrap .v80-opt{min-height:44px;padding:8px 12px;border:1px solid var(--ink-soft);border-radius:8px;background:transparent;color:var(--ink);font:inherit;text-align:left;cursor:pointer;max-width:100%}',
    '.wrap .v80-verdict{margin:4px 0;font-weight:600;color:var(--claret)}',
    '.wrap .v80-step{border-top:1px solid var(--ink-soft);padding:6px 0}',
    '.wrap .v80-refs{margin:4px 0;padding-left:18px}',
    '.wrap .v80-doors{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 0}',
    '.wrap .v80-door{min-height:44px}',
    '.wrap .v80-doorbox{margin:10px 0}',
    '.wrap .v80-lead{margin:4px 0;font-size:.95em}',
    '.wrap .v80-region{margin:8px 0}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
