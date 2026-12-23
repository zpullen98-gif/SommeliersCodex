/* ================== CODEX LXXII: THE SERVICE PRACTICAL ==================

   The review's wave 5, the second 5b row. Loaded after codex71.js and before
   boot.js. It edits no earlier layer and no data body; every wrapper is
   typeof guarded and outermost, and the layer declares with var and function
   only. Every string it shows lives in V72_WORDS (read by v72W); its CSS
   lives in its own v72-style element. It draws one sheet of its own
   (#v72-sheet), outside the view, so no address is minted and no render
   empties it; its doors stand on CMS under the sitting card and on Rehearse.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. THE SERVICE PRACTICAL: one run dealt from data the Codex already holds,
      one of the 7 rites (timed, said aloud), two of the 28 floor situations,
      one of the 26 pairings, one cocktail spec, one producer or vintage
      question and one sale from his own list (present wines only, a served
      dish beside it when its ladder names the wine). At the end he marks
      each of the four heads himself (the sale, the knowledge, the task at the
      table, the welcome); the run is written through codex70's v70ServiceRun
      and the Service bar fills. A house drill or a Régionale answer counts
      for nothing: only a run that reaches every station is written.
   2. THE COURT'S COCKTAILS: the deck of the Court's 33 as CMS names them,
      each with the spec the Codex holds (the service references' table, or
      js/data-court-cocktails.js for the nine it lacked, each from two
      published sources).
   3. FOUR SERVICE CALLS from the cards' own pour notes: a refused bottle in
      three branches, a Coravin glass, an old bottle off its sediment, a large
      format. Each reads only what a present wine card says and draws nothing
      where the card is silent.
   4. SIT A MOCK DAY: the theory mock, the tasting run on the Court's grid and
      one service run in a row, each recorded where it already is; the day's
      starting marks kept in the main record (ST.v72day).
   5. THE LIST'S ARITHMETIC: pours per bottle, the glass at the bottle's
      price, a Coravin glass's yield and a split bill, from the list's own
      prices and formats.
   The stored level is never moved; nothing here claims the Court's clocks
   or checklist or says the reader is fit to sit. */

var V72_WORDS = {
  doorName: 'The service practical',
  doorLine: 'A run of seven stations, marked by you on four heads',
  sheetH: 'The service practical',
  close: 'Close',
  back: 'Back',
  menuLine: 'Everything here is dealt from what the Codex already holds.',
  mRun: 'A service run',
  mRunLine: 'A rite aloud, two floor calls, a pairing, a cocktail, a producer or vintage, a sale from the list',
  runLead: 'Station {i} of {n}',
  rite: 'The rite, aloud',
  riteAsk: 'The rite: {name}. Say it aloud, step by step, as you would at the table.',
  timeGo: 'Start the timer',
  timeStop: 'Said it: stop the timer',
  timeSaid: 'Said aloud in {t} by the timer.',
  riteSteps: 'The steps, to check yourself against:',
  floor: 'On the floor',
  pair: 'A pairing',
  pairAsk: 'Which wine for this dish?',
  cocktail: 'A cocktail',
  cocktailAsk: 'The {name}: say its base spirit, its mixers and its garnish.',
  question: 'A producer or vintage',
  sale: 'A sale from your list',
  saleAsk: 'Sell {wine} ({price}) to the table, aloud.',
  saleDish: 'The table has ordered {dish}; the list pairs it as {tier}.',
  saleCard: 'The card says:',
  pick: 'Your call',
  show: 'Show',
  right: 'The call the Codex marks.',
  wrong: 'The Codex marks another call.',
  answer: 'The answer: {a}',
  next: 'Next station',
  headsH: 'Mark the run yourself',
  headsLine: 'Four heads. Mark each as you judge it; nothing is marked for you.',
  hSale: 'The sale',
  hKnow: 'The knowledge',
  hTask: 'The task at the table',
  hWelcome: 'The welcome',
  met: 'Met',
  notYet: 'Not yet',
  keep: 'Keep the run',
  kept: 'Kept: {m} of 4 heads. The Service bar reads the last five runs.',
  again: 'Another run',
  spec: 'Spec',
  method: 'Method and glass',
  garnish: 'Garnish',
  tFirst: 'the first pick',
  tSecond: 'the second choice',
  tValue: 'the value bottle',
  tClassic: 'the classic bottle',
  tSplurge: 'the splurge',
  tHalf: 'the half bottle',
  mCalls: 'Four service calls',
  mCallsLine: 'A refused bottle, a Coravin glass, an old bottle off its sediment, a large format: from the cards\' own pour notes',
  callsLine: 'Each call is dealt from a wine on the present list whose card speaks to it. Where a card is silent, nothing is drawn.',
  c_refused: 'A refused bottle',
  c_coravin: 'A Coravin glass',
  c_sediment: 'An old bottle off its sediment',
  c_large: 'A large format',
  cAsk_refused: 'The host refuses the {wine}. Say what you do, in each case the card speaks to.',
  cAsk_coravin: 'A glass of the {wine} is ordered. Say how you pour it.',
  cAsk_sediment: 'The {wine} is ordered. Say how you bring it to the glass off its sediment.',
  cAsk_large: 'The {wine} is ordered for the table. Say how you serve it.',
  cardSays: 'What the card says:',
  b_fault: 'If the wine is faulty',
  b_taste: 'If the wine is sound but not to the guest\'s taste',
  b_open: 'The opened bottle',
  bFault: 'The card\'s bottle: bin {bin}, {bottle} on the list.',
  bGlass: 'The card prints a glass at {glass}.',
  cVintage: 'The vintage on the card: {vintage}.',
  cFormat: 'The format on the card: {f}, {bottle} on the list.',
  cAgain: 'Another card',
  mDeck: 'The Court\'s cocktails',
  mDeckLine: 'The 33 the Court names: base spirit, mixers and garnish',
  deckLine: 'The {n} cocktails the Court names, {m} with a spec in the Codex: {t} from the service references and {a} written from two published sources each.',
  underRow: 'Held under the {row} in the service references.',
  fromSources: 'Written from two published sources:',
  noSpec: 'The Codex holds no spec for this drink.',
  mArith: 'The list\'s arithmetic',
  mArithLine: 'Pours per bottle, the glass at the bottle\'s price, a Coravin glass, a split bill',
  arithLine: 'Four sums from the list\'s own prices and formats, at the service references\' glass pour of {pour} ml. Give a number; dollars to the cent.',
  aPours: 'How many full glasses of {pour} ml does a {f} bottle of the {wine} pour?',
  aGlass: 'The {wine} is {price} for the bottle. Poured as {n} glasses of {pour} ml, what is each glass at the bottle\'s price?',
  aCoravin: 'The {wine} is poured by Coravin at {glass} a glass of {pour} ml. What does the {f} bottle bring, glass by glass to its last full pour?',
  aCoravinStd: 'The {wine} is poured by Coravin at {glass} a glass of {pour} ml. The card prints no format; at the standard {f}, what does the bottle bring, glass by glass to its last full pour?',
  aSplit: 'A table of {k} splits the {wine}, {price} on the list, evenly. What is each share, to the cent?',
  aYours: 'Your answer',
  aMark: 'Mark the sums',
  aRight: 'Right: {a}.',
  aWrong: 'The sum is {a}.',
  aAgain: 'Another round',
  mDay: 'Sit a mock day',
  mDayLine: 'The theory mock, the tasting run on the Court\'s grid and one service run, in a row',
  dayLine: 'Three parts in a row, each kept where it is always kept: the theory mock beside the Theory bar, the four glasses on the Tasting bar, the run on the Service bar. Nothing here is the Court\'s own timing or checklist.',
  dayGo: 'Begin the day',
  d_theory: 'The theory mock',
  d_tasting: 'The tasting run',
  d_service: 'The service run',
  dGo_theory: 'Sit the theory mock',
  dGo_tasting: 'Pour the four glasses',
  dGo_service: 'Run the service',
  dDone: 'Done',
  dOpen: 'To go',
  dLevel: 'The Theory bar keeps the Village mock. The Codex is on another level, and nothing here moves it, so the mock you sit is practice and the step stays open.',
  dAll: 'The day is sat: all three parts kept.',
  dAgain: 'Begin the day again',
  none: 'none'
};
function v72W(key, vars) {
  var s = Object.prototype.hasOwnProperty.call(V72_WORDS, key) ? V72_WORDS[key] : '';
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v72Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v72Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v72Obj(o) { return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; }
function v72List(a) { return Array.isArray(a) ? a : []; }
function v72Str(s) { return typeof s === 'string' ? s.trim() : (typeof s === 'number' ? String(s) : ''); }
function v72Doc() { try { return (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') ? document : null; } catch (e) { return null; } }
function v72Frag(html) { var box = v72Doc().createElement('div'); box.innerHTML = html; return box.firstElementChild; }
function v72Pick(a) { return a.length ? a[Math.floor(Math.random() * a.length)] : null; }
function v72Shuffle(a) { var b = a.slice(); for (var i = b.length-1; i > 0; i -= 1) { var j = Math.floor(Math.random() * (i + 1)); var t = b[i]; b[i] = b[j]; b[j] = t; } return b; }
function v72Save() { try { if (typeof stSave === 'function') stSave(); } catch (e) { } }

var V72 = { panel: '', run: null, tick: null, call: null, arith: null };

/* =========== what the Codex already holds =========== */

function v72Rites() { try { return (typeof SERVICE !== 'undefined' && Array.isArray(SERVICE)) ? SERVICE : []; } catch (e) { return []; } }
function v72Floor() { try { return (typeof FLOOR !== 'undefined' && Array.isArray(FLOOR)) ? FLOOR : []; } catch (e) { return []; } }
function v72Pairs() { try { return (typeof PAIRS !== 'undefined' && Array.isArray(PAIRS)) ? PAIRS : []; } catch (e) { return []; } }
function v72House() { try { return (typeof v28House === 'function') ? v28House() : null; } catch (e) { return null; } }
function v72Past(x) { try { if (typeof v60IsPast === 'function') return !!v60IsPast(x); } catch (e) { } return /^\s*Past /.test(String(x && x.section || '')); }
/* the present list only: a past wine is never sold */
function v72Wines(h) { return v72List(h && h.wines).filter(function (w) { return w && w.id && w.name && !v72Past(w); }); }
function v72Dishes(h) { return v72List(h && h.dishes).filter(function (d) { return d && d.id && !v72Past(d); }); }
function v72Kept(w, q) { var out = ''; v72List(w && w.kept).forEach(function (k) { if (k && k.q === q && !out) out = v72Str(k.a); }); return out; }
function v72Val(w, k) { var v = w && w[k]; return v && typeof v === 'object' && !Array.isArray(v) ? v72Str(v.value) : v72Str(v); }
function v72Ref(key) { var t = null; try { v72List(SERVICE_REF.tables).forEach(function (x) { if (x && x.key === key) t = x; }); } catch (e) { } return t; }
function v72Bank() { try { return v72List(LEVELS.certified.bank); } catch (e) { return []; } }
function v72Thread(key) {
  var t = null;
  try { v72List(CODEX_SYLLABUS.threads).forEach(function (x) { if (x && x.key === key) t = x; }); } catch (e) { }
  return t;
}
/* the Village questions of the thread Producers and vintages, as the bank holds them */
function v72VintageQs() {
  var t = v72Thread('producers'), want = {};
  v72List(t && t.questions).forEach(function (id) { want[id] = 1; });
  return v72Bank().filter(function (q) { return q && v72Own(want, q.id) && /^c-/.test(q.id); });
}
var V72_TIER = { first: 'tFirst', second: 'tSecond', value: 'tValue', classic: 'tClassic', splurge: 'tSplurge', half: 'tHalf' };
/* a served dish whose ladder names the wine, from the present list and the served dishes only */
function v72DishFor(h, w) {
  var out = null;
  v72Dishes(h).forEach(function (d) {
    if (out) return;
    var ladder = [];
    try { ladder = (typeof v64Ladder === 'function') ? v64Ladder(h, d) : []; } catch (e) { ladder = []; }
    ladder.forEach(function (x) { if (!out && x.id === w.id) out = { dish: d, tier: x.tier }; });
  });
  return out;
}
function v72Price(w) { return v72Str(w && w.bottle) || v72Str(w && w.glass) || v72Str(w && w.price); }

/* =========== 2. the Court's cocktails: the spec the Codex holds =========== */

/* the Court's 33 as CMS names them */
function v72CourtNames() {
  var s = null;
  try { v72List(CMS.subjects).forEach(function (x) { if (x && x.id === 'cocktails') s = x; }); } catch (e) { }
  return v72List(s && s.rows).map(function (r) { return v72Str(r && r.topic); }).filter(Boolean);
}
/* a name the service references hold under another row */
var V72_ALIAS = { 'Gibson': 'Dry Martini', 'Whiskey Sour': 'Whisky Sour' };
function v72Added() { try { return (typeof COURT_COCKTAILS !== 'undefined' && COURT_COCKTAILS && Array.isArray(COURT_COCKTAILS.added)) ? COURT_COCKTAILS.added : []; } catch (e) { return []; } }
function v72Spec(name) {
  var t = v72Ref('cocktails'), row = null, want = V72_ALIAS[name] || name;
  v72List(t && t.rows).forEach(function (r) { if (!row && r && r[0] === want) row = r; });
  if (row) return { name: name, row: row[0], spec: v72Str(row[1]), method: v72Str(row[2]), garnish: v72Str(row[3]), sources: [] };
  var a = null;
  v72Added().forEach(function (x) { if (!a && x && x.name === name) a = x; });
  if (a && v72List(a.sources).length >= 2) return { name: name, row: '', spec: v72Str(a.spec), method: v72Str(a.method), garnish: v72Str(a.garnish), note: v72Str(a.note), sources: a.sources };
  return null;
}
function v72SpecHtml(sp) {
  if (!sp) return '';
  var html = '<dl class="v72-spec"><dt>' + v72Esc(v72W('spec')) + '</dt><dd>' + v72Esc(sp.spec) + '</dd><dt>' + v72Esc(v72W('method')) + '</dt><dd>' + v72Esc(sp.method) + '</dd><dt>' + v72Esc(v72W('garnish')) + '</dt><dd>' + v72Esc(sp.garnish) + '</dd></dl>';
  if (sp.note) html += '<p class="v32-line">' + v72Esc(sp.note) + '</p>';
  if (sp.row && sp.row !== sp.name) html += '<p class="v32-line">' + v72Esc(v72W('underRow', { row: sp.row })) + '</p>';
  if (v72List(sp.sources).length) html += '<p class="v32-line">' + v72Esc(v72W('fromSources')) + '</p><ul class="v72-sources">' + sp.sources.map(function (x) { return '<li><a href="' + v72Esc(x.url) + '" target="_blank" rel="noopener">' + v72Esc(x.name) + '</a>: ' + v72Esc(x.says) + '</li>'; }).join('') + '</ul>';
  return html;
}
/* the deck of the Court's 33, each with the spec the Codex holds */
function v72DeckHtml() {
  var names = v72CourtNames();
  var n = 0;
  var rows = names.map(function (name) {
    var sp = v72Spec(name);
    if (sp) n++;
    return '<li data-cocktail="' + v72Esc(name) + '" data-held="' + (sp ? (sp.sources.length ? 'added' : 'table') : 'none') + '"><details><summary>' + v72Esc(name) + '</summary>' + (sp ? v72SpecHtml(sp) : '<p class="v32-line">' + v72Esc(v72W('noSpec')) + '</p>') + '</details></li>';
  }).join('');
  return '<div class="v72-deck" id="v72-deck"><p class="v32-line">' + v72Esc(v72W('deckLine', { n: names.length, m: n, t: n-v72Added().length, a: v72Added().length })) + '</p><ul class="v72-decklist">' + rows + '</ul></div>';
}

/* =========== 1. the service practical =========== */

function v72Deal() {
  var h = v72House();
  var rites = v72Rites(), floor = v72Floor(), pairs = v72Pairs();
  var names = v72CourtNames().filter(function (n) { return !!v72Spec(n); });
  var qs = v72VintageQs();
  var wines = v72Wines(h).filter(function (w) { return !!v72Kept(w, 'How do I sell it?') && !!v72Price(w); });
  if (!rites.length || floor.length < 2 || !pairs.length || !names.length || !qs.length || !wines.length) return null;
  var fl = v72Shuffle(floor.map(function (x, i) { return i; })).slice(0, 2);
  var w = v72Pick(wines);
  var dish = v72DishFor(h, w);
  var st = [
    { kind: 'rite', ri: Math.floor(Math.random() * rites.length), ms: 0, t0: 0 },
    { kind: 'floor', fi: fl[0], pick: -1 },
    { kind: 'floor', fi: fl[1], pick: -1 },
    { kind: 'pair', pi: Math.floor(Math.random() * pairs.length), pick: -1 },
    { kind: 'cocktail', name: v72Pick(names) },
    { kind: 'question', qid: v72Pick(qs).id, pick: -1 },
    { kind: 'sale', wid: w.id, dish: dish ? dish.dish.id : '', tier: dish ? dish.tier : '' }
  ];
  st.forEach(function (s) { s.shown = false; });
  return { st: st, i: 0, heads: [null, null, null, null], kept: 0 };
}
function v72Reached(run) { return !!run && run.st.every(function (s) { return s.shown; }); }
/* only a whole run, every station reached and every head marked by him, is written to the Service bar */
function v72KeepRun(run) {
  if (!v72Reached(run) || run.kept) return false;
  if (!run.heads.every(function (x) { return x === 0 || x === 1; })) return false;
  if (typeof v70ServiceRun !== 'function') return false;
  if (!v70ServiceRun(run.heads.slice())) return false;
  run.kept = 1;
  return true;
}
function v72Clock(ms) { var s = Math.max(0, Math.round(ms / 1000)); var m = Math.floor(s / 60); s = s % 60; return m + ':' + (s < 10 ? '0' : '') + s; }
function v72OptsHtml(opts, s, best) {
  var html = '<div class="v72-opts" role="group">';
  opts.forEach(function (o, i) {
    var cls = 'btn ghost v72-opt';
    if (s.shown && i === best) cls += ' v72-best';
    if (s.shown && i === s.pick && i !== best) cls += ' v72-miss';
    html += '<button type="button" class="' + cls + '" data-v72="opt" data-i="' + i + '" aria-pressed="' + (s.pick === i ? 'true' : 'false') + '"' + (s.shown ? ' disabled' : '') + '>' + v72Esc(o) + '</button>';
  });
  return html + '</div>';
}
function v72StationHtml(run) {
  var s = run.st[run.i], h = v72House(), html = '';
  html += '<p class="v72-lead" id="v72-lead">' + v72Esc(v72W('runLead', { i: run.i + 1, n: run.st.length })) + '</p>';
  html += '<div class="v72-station" id="v72-station" data-kind="' + s.kind + '">';
  if (s.kind === 'rite') {
    var r = v72Rites()[s.ri] || { t: '', steps: [] };
    html += '<h4 class="v72-h4">' + v72Esc(v72W('rite')) + '</h4><p class="v72-ask" data-rite="' + s.ri + '">' + v72Esc(v72W('riteAsk', { name: r.t })) + '</p>';
    if (!s.shown && !s.t0) html += '<div class="v28-btnrow"><button type="button" class="btn gold" data-v72="tgo" id="v72-tgo">' + v72Esc(v72W('timeGo')) + '</button></div>';
    else if (!s.shown) html += '<p class="v72-time" id="v72-time" aria-live="off">0:00</p><div class="v28-btnrow"><button type="button" class="btn gold" data-v72="tstop" id="v72-tstop">' + v72Esc(v72W('timeStop')) + '</button></div>';
    else {
      html += '<p class="v72-time" id="v72-time">' + v72Esc(v72W('timeSaid', { t: v72Clock(s.ms) })) + '</p><p class="v32-line">' + v72Esc(v72W('riteSteps')) + '</p><ol class="v72-steps">'
        + v72List(r.steps).map(function (x) { return '<li><span class="v72-stept">' + v72Esc(x[0]) + '</span> <span class="v72-stepw">' + v72Esc(x[1]) + '</span></li>'; }).join('') + '</ol>';
    }
  } else if (s.kind === 'floor') {
    var f = v72Floor()[s.fi];
    html += '<h4 class="v72-h4">' + v72Esc(v72W('floor')) + '</h4><p class="v72-ask" data-floor="' + v72Esc(f.id) + '">' + v72Esc(f.s) + '</p>' + v72OptsHtml(f.opts, s, f.best);
    if (s.shown) html += '<p class="v72-verdict">' + v72Esc(v72W(s.pick === f.best ? 'right' : 'wrong')) + '</p><p class="v32-line">' + v72Esc(f.why) + '</p>';
  } else if (s.kind === 'pair') {
    var p = v72Pairs()[s.pi];
    html += '<h4 class="v72-h4">' + v72Esc(v72W('pair')) + '</h4><p class="v72-ask" data-pair="' + v72Esc(p.id) + '">' + v72Esc(p.dish) + '</p><p class="v32-line">' + v72Esc(v72W('pairAsk')) + '</p>' + v72OptsHtml(p.wines, s, p.best);
    if (s.shown) html += '<p class="v72-verdict">' + v72Esc(v72W(s.pick === p.best ? 'right' : 'wrong')) + '</p><p class="v32-line">' + v72Esc(p.why) + '</p>';
  } else if (s.kind === 'cocktail') {
    html += '<h4 class="v72-h4">' + v72Esc(v72W('cocktail')) + '</h4><p class="v72-ask" data-cocktail="' + v72Esc(s.name) + '">' + v72Esc(v72W('cocktailAsk', { name: s.name })) + '</p>';
    if (s.shown) html += v72SpecHtml(v72Spec(s.name));
  } else if (s.kind === 'question') {
    var q = null;
    v72Bank().forEach(function (x) { if (x && x.id === s.qid) q = x; });
    q = q || { q: '', opts: [] };
    html += '<h4 class="v72-h4">' + v72Esc(v72W('question')) + '</h4><p class="v72-ask" data-q="' + v72Esc(s.qid) + '">' + v72Esc(q.q) + '</p>';
    if (Array.isArray(q.opts) && q.opts.length && !q.sa) {
      html += v72OptsHtml(q.opts, s, q.a);
      if (s.shown) html += '<p class="v72-verdict">' + v72Esc(v72W(s.pick === q.a ? 'right' : 'wrong')) + '</p>';
    } else if (s.shown) html += '<p class="v72-verdict">' + v72Esc(v72W('answer', { a: v72Str(q.ans) })) + '</p>';
    if (s.shown && q.exp) html += '<p class="v32-line">' + v72Esc(q.exp) + '</p>';
  } else if (s.kind === 'sale') {
    var w = null;
    v72Wines(h).forEach(function (x) { if (x.id === s.wid) w = x; });
    w = w || { name: '', id: '' };
    var d = null;
    v72Dishes(h).forEach(function (x) { if (x.id === s.dish) d = x; });
    html += '<h4 class="v72-h4">' + v72Esc(v72W('sale')) + '</h4><p class="v72-ask" data-wine="' + v72Esc(w.id) + '">' + v72Esc(v72W('saleAsk', { wine: w.name, price: v72Price(w) })) + '</p>';
    if (d) html += '<p class="v32-line" data-dish="' + v72Esc(d.id) + '">' + v72Esc(v72W('saleDish', { dish: d.name, tier: v72W(V72_TIER[s.tier] || 'tFirst') })) + '</p>';
    if (s.shown) html += '<p class="v32-line">' + v72Esc(v72W('saleCard')) + '</p><p class="v72-card">' + v72Esc(v72Kept(w, 'How do I sell it?')) + '</p>';
  }
  html += '</div><div class="v28-btnrow">';
  if (!s.shown && s.kind !== 'rite') html += '<button type="button" class="btn gold" data-v72="show" id="v72-show">' + v72Esc(v72W('show')) + '</button>';
  if (s.shown) html += '<button type="button" class="btn gold" data-v72="next" id="v72-next">' + v72Esc(v72W('next')) + '</button>';
  return html + '</div>';
}
var V72_HEADS = ['hSale', 'hKnow', 'hTask', 'hWelcome'];
function v72HeadsHtml(run) {
  var html = '<div class="v72-heads" id="v72-heads"><h4 class="v72-h4">' + v72Esc(v72W('headsH')) + '</h4><p class="v32-line">' + v72Esc(v72W('headsLine')) + '</p><ul class="v72-headlist">';
  V72_HEADS.forEach(function (k, i) {
    var v = run.heads[i];
    html += '<li data-head="' + i + '"><span class="v72-hname">' + v72Esc(v72W(k)) + '</span><span class="v72-hbtns">'
      + '<button type="button" class="btn small ' + (v === 1 ? 'gold' : 'ghost') + '" data-v72="head" data-i="' + i + '" data-v="1" aria-pressed="' + (v === 1 ? 'true' : 'false') + '"' + (run.kept ? ' disabled' : '') + '>' + v72Esc(v72W('met')) + '</button>'
      + '<button type="button" class="btn small ' + (v === 0 ? 'gold' : 'ghost') + '" data-v72="head" data-i="' + i + '" data-v="0" aria-pressed="' + (v === 0 ? 'true' : 'false') + '"' + (run.kept ? ' disabled' : '') + '>' + v72Esc(v72W('notYet')) + '</button></span></li>';
  });
  html += '</ul>';
  var all = run.heads.every(function (x) { return x === 0 || x === 1; });
  if (run.kept) {
    var m = run.heads.filter(function (x) { return x === 1; }).length;
    html += '<p class="v72-verdict" id="v72-kept">' + v72Esc(v72W('kept', { m: m })) + '</p><div class="v28-btnrow"><button type="button" class="btn gold" data-v72="run" id="v72-again">' + v72Esc(v72W('again')) + '</button>' + (v72Day() ? '<button type="button" class="btn ghost" data-v72="day" id="v72-today">' + v72Esc(v72W('mDay')) + '</button>' : '') + '</div>';
  } else html += '<div class="v28-btnrow"><button type="button" class="btn gold" data-v72="keep" id="v72-keep"' + (all ? '' : ' disabled') + '>' + v72Esc(v72W('keep')) + '</button></div>';
  return html + '</div>';
}
function v72RunHtml(run) {
  if (!run) return '';
  return '<div class="v72-run" id="v72-run">' + (run.i < run.st.length ? v72StationHtml(run) : v72HeadsHtml(run)) + '</div>';
}


/* =========== 3. four service calls from the cards' own pour notes =========== */

/* a card's sentences, each as the card prints it */
function v72Sentences(text) {
  return String(text == null ? '' : text).split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean).reduce(function (acc, para) {
    return acc.concat(para.split(/(?<=[.!?\u201d])\s+(?=[A-Z\u201c])/).map(function (x) { return x.trim(); }).filter(Boolean));
  }, []);
}
/* the card's pour notes: how it is served, how it is poured and what to watch for */
function v72PourText(w) { return [v72Val(w, 'serve'), v72Kept(w, 'How do I pour it?'), v72Kept(w, 'What should I watch for?')].filter(Boolean).join('\n'); }
function v72Says(w, re) {
  var seen = {};
  return v72Sentences(v72PourText(w)).filter(function (x) { if (!re.test(x) || seen[x]) return false; seen[x] = 1; return true; });
}
/* the bottle's format in millilitres, as the card prints it: its size, its name or its price line; 0 when it prints none */
function v72Ml(w) {
  var read = function (t) {
    var m = /(\d+(?:\.\d+)?)\s*(ml|l)\b/i.exec(String(t || '').replace(/\s+/g, ' '));
    if (!m) return 0;
    var n = Number(m[1]) * (/^l$/i.test(m[2]) ? 1000 : 1);
    return isFinite(n) && n >= 100 ? Math.round(n) : 0;
  };
  var a = read(v72Str(w && w.size));
  if (a) return a;
  var b = read((/\(([^)]*\b(?:ml|L)\b[^)]*)\)/.exec(String(w && w.name || '')) || [])[1]);
  if (b) return b;
  var c = 0;
  v72List(w && w.prices).forEach(function (p) { if (!c && p) c = read(p.meal); });
  return c;
}
function v72Money(s) { var m = /\$\s*([0-9][0-9,]*(?:\.[0-9]+)?)/.exec(String(s == null ? '' : s)); if (!m) return 0; var n = Number(m[1].replace(/,/g, '')); return isFinite(n) ? n : 0; }
/* an old bottle: ten years or more from its vintage */
var V72_OLD = 10;
function v72Year() { try { return Number(((typeof today === 'function') ? today() : new Date().toISOString()).slice(0, 4)) || 2026; } catch (e) { return 2026; } }
var V72_CALLS = ['refused', 'coravin', 'sediment', 'large'];
var V72_RE = {
  cork: /\bcorks?\b/i,
  coravin: /coravin|needle|cork left in/i,
  open: /recork|reseal|return the bottle/i,
  step: /\bstep(s)? (up|down)\b/i,
  sediment: /sediment|\bcrust\b/i,
  old: /sediment|\bcrust\b|decant|upright|two.prong|tongs|ah.so|crumble/i,
  large: /magnum|nebuchadnezzar|double magnum|jeroboam|two hands|deep (ice )?bucket|\bpunt\b|large format/i
};
/* one call on one card: the lines the card gives it, or null when the card is silent */
function v72Call(kind, w) {
  if (!w || v72Past(w)) return null;
  var coravin = /coravin/i.test(String(w.name || ''));
  if (kind === 'refused') {
    if (coravin) return null;
    var br = [];
    var cork = v72Says(w, V72_RE.cork);
    if (cork.length && v72Str(w.bottle) && v72Str(w.bin)) br.push({ key: 'fault', facts: { bin: v72Str(w.bin), bottle: v72Str(w.bottle) }, lines: cork.slice(0, 2) });
    var step = v72Sentences(v72Kept(w, 'How do I sell it?')).filter(function (x) { return V72_RE.step.test(x) && !/\bit is the step up\b/i.test(x); });
    if (step.length) br.push({ key: 'taste', facts: {}, lines: step.slice(0, 2) });
    var open = v72Says(w, V72_RE.open);
    if (open.length) br.push({ key: 'open', facts: v72Str(w.glass) ? { glass: v72Str(w.glass) } : {}, lines: open.slice(0, 2) });
    return br.length >= 2 ? { kind: kind, wid: w.id, branches: br } : null;
  }
  if (kind === 'coravin') {
    if (!coravin) return null;
    var cl = v72Says(w, V72_RE.coravin);
    return cl.length ? { kind: kind, wid: w.id, facts: v72Str(w.glass) ? { glass: v72Str(w.glass) } : {}, lines: cl } : null;
  }
  if (kind === 'sediment') {
    if (!/^\d{4}$/.test(v72Str(w.vintage)) || Number(w.vintage) > v72Year()-V72_OLD || !v72Says(w, V72_RE.sediment).filter(function (x) { return !/\bno sediment\b/i.test(x); }).length) return null;
    return { kind: kind, wid: w.id, facts: { vintage: v72Str(w.vintage) }, lines: v72Says(w, V72_RE.old) };
  }
  if (kind === 'large') {
    var ml = v72Ml(w);
    if (ml < 1500) return null;
    var ll = v72Says(w, V72_RE.large);
    return ll.length ? { kind: kind, wid: w.id, facts: { ml: ml, bottle: v72Str(w.bottle) }, lines: ll } : null;
  }
  return null;
}
function v72CallsOf(kind) {
  var out = [];
  v72Wines(v72House()).forEach(function (w) { var c = v72Call(kind, w); if (c) out.push(c); });
  return out;
}
function v72Format(ml) { return ml >= 1000 ? (String(ml / 1000) + ' L') : (ml + ' ml'); }
function v72CallHtml(c) {
  var w = null;
  v72Wines(v72House()).forEach(function (x) { if (x.id === c.wid) w = x; });
  if (!w) return '';
  var lines = function (l) { return '<ul class="v72-says">' + l.map(function (x) { return '<li class="v72-card">' + v72Esc(x) + '</li>'; }).join('') + '</ul>'; };
  var html = '<div class="v72-call" id="v72-call" data-kind="' + c.kind + '" data-wine="' + v72Esc(w.id) + '"><h4 class="v72-h4">' + v72Esc(v72W('c_' + c.kind)) + '</h4>'
    + '<p class="v72-ask">' + v72Esc(v72W('cAsk_' + c.kind, { wine: w.name })) + '</p>';
  if (!c.shown) return html + '<div class="v28-btnrow"><button type="button" class="btn gold" data-v72="cshow" id="v72-cshow">' + v72Esc(v72W('show')) + '</button></div></div>';
  html += '<p class="v32-line">' + v72Esc(v72W('cardSays')) + '</p>';
  if (c.kind === 'refused') {
    c.branches.forEach(function (b) {
      html += '<section class="v72-branch" data-branch="' + b.key + '"><h5 class="v72-h5">' + v72Esc(v72W('b_' + b.key)) + '</h5>';
      if (b.key === 'fault') html += '<p class="v32-line">' + v72Esc(v72W('bFault', b.facts)) + '</p>';
      if (b.key === 'open' && b.facts.glass) html += '<p class="v32-line">' + v72Esc(v72W('bGlass', b.facts)) + '</p>';
      html += lines(b.lines) + '</section>';
    });
  } else {
    if (c.kind === 'coravin' && c.facts.glass) html += '<p class="v32-line">' + v72Esc(v72W('bGlass', c.facts)) + '</p>';
    if (c.kind === 'sediment') html += '<p class="v32-line">' + v72Esc(v72W('cVintage', c.facts)) + '</p>';
    if (c.kind === 'large') html += '<p class="v32-line">' + v72Esc(v72W('cFormat', { f: v72Format(c.facts.ml), bottle: c.facts.bottle })) + '</p>';
    html += lines(c.lines);
  }
  return html + '<div class="v28-btnrow"><button type="button" class="btn gold" data-v72="call" data-kind="' + c.kind + '" id="v72-cagain">' + v72Esc(v72W('cAgain')) + '</button></div></div>';
}
function v72CallsHtml() {
  var html = '<div class="v72-calls" id="v72-calls"><p class="v32-line">' + v72Esc(v72W('callsLine')) + '</p><div class="v72-chips">';
  V72_CALLS.forEach(function (k) {
    var n = v72CallsOf(k).length;
    html += '<button type="button" class="btn small ' + (V72.call && V72.call.kind === k ? 'gold' : 'ghost') + '" data-v72="call" data-kind="' + k + '"' + (n ? '' : ' disabled') + '>' + v72Esc(v72W('c_' + k)) + ' (' + n + ')</button>';
  });
  html += '</div>';
  if (V72.call) html += v72CallHtml(V72.call);
  return html + '</div>';
}
function v72DealCall(kind) {
  var list = v72CallsOf(kind);
  var c = v72Pick(list);
  if (c) c.shown = false;
  V72.call = c;
}


/* =========== 5. the list's arithmetic =========== */

/* the glass pour the service references give (the glassware table's first row), 150 ml when it reads none */
function v72Pour() {
  var t = v72Ref('glassware'), r = v72List(t && t.rows)[0];
  var m = /(\d+)\s*ml/.exec(String(r && r[2] || ''));
  var n = m ? Number(m[1]) : 0;
  return n >= 50 && n <= 250 ? n : 150;
}
var V72_STD = 750;
function v72Cents(n) { return Math.round(n * 100) / 100; }
function v72Dollars(n) { var c = v72Cents(n); return '$' + (c % 1 ? c.toFixed(2) : String(c)); }
/* one round of four, each from a present wine's own price and format */
function v72Arith() {
  var ws = v72Wines(v72House()), pour = v72Pour(), out = [];
  var bottles = ws.filter(function (w) { return v72Money(w.bottle) > 0 && v72Ml(w) >= pour; });
  var b = v72Pick(bottles);
  if (b) { var ml = v72Ml(b); out.push({ kind: 'pours', wid: b.id, ml: ml, pour: pour, ans: Math.floor(ml / pour) }); }
  var std = bottles.filter(function (w) { return v72Ml(w) === V72_STD; });
  var g = v72Pick(std);
  if (g) { var n = Math.floor(V72_STD / pour), p = v72Money(g.bottle); out.push({ kind: 'glass', wid: g.id, price: p, n: n, pour: pour, ans: v72Cents(p / n) }); }
  var cor = ws.filter(function (w) { return v72Money(w.glass) > 0 && /coravin/i.test(String(w.name || '')); });
  var c = v72Pick(cor);
  if (c) { var cml = v72Ml(c) || V72_STD, cn = Math.floor(cml / pour), cg = v72Money(c.glass); out.push({ kind: 'coravin', wid: c.id, ml: cml, std: !v72Ml(c), glass: cg, n: cn, pour: pour, ans: v72Cents(cn * cg) }); }
  var sp = v72Pick(bottles);
  if (sp) { var k = 2 + Math.floor(Math.random() * 5), sv = v72Money(sp.bottle); out.push({ kind: 'split', wid: sp.id, price: sv, k: k, ans: v72Cents(sv / k) }); }
  out.forEach(function (q) { q.got = ''; q.marked = false; });
  return out;
}
function v72AskOf(q) {
  var w = null;
  v72Wines(v72House()).forEach(function (x) { if (x.id === q.wid) w = x; });
  var name = w ? w.name : '';
  if (q.kind === 'pours') return v72W('aPours', { f: v72Format(q.ml), wine: name, pour: q.pour });
  if (q.kind === 'glass') return v72W('aGlass', { wine: name, price: v72Dollars(q.price), n: q.n, pour: q.pour });
  if (q.kind === 'coravin') return v72W(q.std ? 'aCoravinStd' : 'aCoravin', { wine: name, glass: v72Dollars(q.glass), pour: q.pour, f: v72Format(q.ml) });
  return v72W('aSplit', { wine: name, price: v72Dollars(q.price), k: q.k });
}
function v72ArithRight(q) { var n = Number(String(q.got).replace(/[$,\s]/g, '')); return String(q.got).trim() !== '' && isFinite(n) && Math.abs(n-q.ans) < 0.006; }
function v72ArithHtml() {
  var r = V72.arith || [];
  var html = '<div class="v72-arith" id="v72-arith"><p class="v32-line">' + v72Esc(v72W('arithLine', { pour: v72Pour() })) + '</p><ol class="v72-aq">';
  r.forEach(function (q, i) {
    html += '<li data-kind="' + q.kind + '" data-wine="' + v72Esc(q.wid) + '"><p>' + v72Esc(v72AskOf(q)) + '</p><input type="text" inputmode="decimal" class="v72-ain" data-v72a="' + i + '" value="' + v72Esc(q.got) + '" aria-label="' + v72Esc(v72W('aYours')) + '"' + (q.marked ? ' disabled' : '') + '>';
    if (q.marked) html += '<p class="v72-verdict" data-ok="' + (v72ArithRight(q) ? 1 : 0) + '">' + v72Esc(v72W(v72ArithRight(q) ? 'aRight' : 'aWrong', { a: q.kind === 'pours' ? String(q.ans) : v72Dollars(q.ans) })) + '</p>';
    html += '</li>';
  });
  html += '</ol><div class="v28-btnrow">';
  if (r.length && !r[0].marked) html += '<button type="button" class="btn gold" data-v72="amark" id="v72-amark">' + v72Esc(v72W('aMark')) + '</button>';
  else html += '<button type="button" class="btn gold" data-v72="arith" id="v72-aagain">' + v72Esc(v72W('aAgain')) + '</button>';
  return html + '</div></div>';
}
function v72TakeArith(e) {
  var t = e && e.target;
  if (!t || typeof t.getAttribute !== 'function') return;
  var i = t.getAttribute('data-v72a');
  if (i == null || !V72.arith || !V72.arith[Number(i)]) return;
  V72.arith[Number(i)].got = String(t.value || '');
}


/* =========== 4. sit a mock day =========== */

/* the day's starting marks, kept in the main record: each list of ST.sit as it stood when the day began */
if (typeof ST_DEFAULTS !== 'undefined' && ST_DEFAULTS && !v72Own(ST_DEFAULTS, 'v72day')) ST_DEFAULTS.v72day = null;
function v72SitOf() { try { return (typeof v70Sit === 'function') ? v70Sit() : { mocks: [], glasses: [], service: [] }; } catch (e) { return { mocks: [], glasses: [], service: [] }; } }
function v72Snap(list) { return v72List(list).map(function (r) { return JSON.stringify(r); }); }
/* the rows added since the snapshot: the list keeps its newest rows, so the snapshot may have lost some from its front */
function v72Since(list, snap) {
  var c = v72Snap(list), s = v72List(snap);
  for (var d = 0; d <= s.length; d++) {
    var rest = s.slice(d), ok = rest.length <= c.length;
    for (var i = 0; ok && i < rest.length; i++) if (rest[i] !== c[i]) ok = false;
    if (ok) return c.length-rest.length;
  }
  return c.length;
}
function v72Day() {
  var d = (typeof ST !== 'undefined' && ST) ? ST.v72day : null;
  if (!d || typeof d !== 'object' || typeof d.d !== 'string') return null;
  return d;
}
function v72DayStart() {
  if (typeof ST === 'undefined' || !ST) return null;
  var s = v72SitOf();
  ST.v72day = { d: (typeof today === 'function') ? today() : new Date().toISOString().slice(0, 10), mocks: v72Snap(s.mocks), glasses: v72Snap(s.glasses), service: v72Snap(s.service) };
  v72Save();
  return ST.v72day;
}
/* the three steps, each read from the record it already writes */
function v72DaySteps() {
  var d = v72Day(), s = v72SitOf();
  if (!d) return null;
  return [
    { key: 'theory', done: v72Since(s.mocks, d.mocks) >= 1 },
    { key: 'tasting', done: v72Since(s.glasses, d.glasses) >= 4 },
    { key: 'service', done: v72Since(s.service, d.service) >= 1 }
  ];
}
function v72Village() { try { return typeof activeLevel !== 'undefined' && activeLevel === 'certified'; } catch (e) { return false; } }
function v72DayHtml() {
  var steps = v72DaySteps();
  var html = '<div class="v72-day" id="v72-day"><p class="v32-line">' + v72Esc(v72W('dayLine')) + '</p>';
  if (!steps) return html + '<div class="v28-btnrow"><button type="button" class="btn gold" data-v72="dstart" id="v72-dstart">' + v72Esc(v72W('dayGo')) + '</button></div></div>';
  html += '<ol class="v72-steplist">';
  var next = -1;
  steps.forEach(function (x, i) {
    if (next < 0 && !x.done) next = i;
    html += '<li data-step="' + x.key + '" data-done="' + (x.done ? 1 : 0) + '"><span class="v72-hname">' + v72Esc(v72W('d_' + x.key)) + '</span><span class="v32-line">' + v72Esc(v72W(x.done ? 'dDone' : 'dOpen')) + '</span>'
      + (!x.done ? '<button type="button" class="btn small ' + (next === i ? 'gold' : 'ghost') + '" data-v72="dstep" data-step="' + x.key + '">' + v72Esc(v72W('dGo_' + x.key)) + '</button>' : '') + '</li>';
  });
  html += '</ol>';
  if (!v72Village() && !steps[0].done) html += '<p class="v32-line" id="v72-dlevel">' + v72Esc(v72W('dLevel')) + '</p>';
  if (next < 0) html += '<p class="v72-verdict" id="v72-ddone">' + v72Esc(v72W('dAll')) + '</p>';
  return html + '<div class="v28-btnrow"><button type="button" class="btn ghost" data-v72="dstart" id="v72-drestart">' + v72Esc(v72W('dAgain')) + '</button></div></div>';
}
function v72DayStep(key) {
  if (key === 'service') { V72.run = v72Deal(); v72Open('run'); return; }
  v72Close();
  if (key === 'theory') { if (typeof V25_GO !== 'undefined' && V25_GO && typeof V25_GO.mock === 'function') V25_GO.mock(); else if (typeof startMock === 'function') startMock(); return; }
  if (key === 'tasting') { if (typeof V25_GO !== 'undefined' && V25_GO && typeof V25_GO.villagetasting === 'function') V25_GO.villagetasting(); }
}
/* on CMS, a day begun today and not yet sat whole */
function v72DayLineHtml() {
  var d = v72Day(), steps = v72DaySteps();
  var t = (typeof today === 'function') ? today() : '';
  if (!d || !steps || d.d !== t || steps.every(function (x) { return x.done; })) return '';
  var line = steps.map(function (x) { return v72W('d_' + x.key) + ' ' + v72W(x.done ? 'dDone' : 'dOpen').toLowerCase(); }).join(', ');
  return '<ul class="v25rows v32rows v72-door" id="v72-dayline"><li><button type="button" class="v25row" data-v72="day"><span class="v25row-name">' + v72Esc(v72W('mDay')) + '</span><span class="v25row-line">' + v72Esc(line) + '</span></button></li></ul>';
}

/* =========== the sheet =========== */

function v72MenuHtml() {
  var row = function (act, name, line) { return '<li><button type="button" class="v25row" data-v72="' + act + '"><span class="v25row-name">' + v72Esc(name) + '</span><span class="v25row-line">' + v72Esc(line) + '</span></button></li>'; };
  var rows = row('run', v72W('mRun'), v72W('mRunLine')) + row('calls', v72W('mCalls'), v72W('mCallsLine')) + row('deck', v72W('mDeck'), v72W('mDeckLine')) + row('arith', v72W('mArith'), v72W('mArithLine')) + row('day', v72W('mDay'), v72W('mDayLine'));
  return '<p class="v32-line">' + v72Esc(v72W('menuLine')) + '</p><ul class="v25rows v32rows v72-menu" id="v72-menu">' + rows + '</ul>';
}
function v72PanelHtml() {
  if (V72.panel === 'run') return v72RunHtml(V72.run);
  if (V72.panel === 'calls') return v72CallsHtml();
  if (V72.panel === 'deck') return v72DeckHtml();
  if (V72.panel === 'arith') return v72ArithHtml();
  if (V72.panel === 'day') return v72DayHtml();
  return v72MenuHtml();
}
function v72Draw() {
  var doc = v72Doc();
  if (!doc) return;
  var sh = doc.getElementById('v72-sheet');
  if (!V72.panel && V72.panel !== 'menu') { if (sh && sh.parentNode) sh.parentNode.removeChild(sh); return; }
  if (!sh) {
    sh = doc.createElement('div');
    sh.id = 'v72-sheet';
    sh.className = 'v72-sheet';
    sh.setAttribute('role', 'dialog');
    sh.setAttribute('aria-modal', 'true');
    sh.setAttribute('aria-labelledby', 'v72-sheet-h');
    doc.body.appendChild(sh);
  }
  var head = '<div class="v72-top"><h3 class="secgroup" id="v72-sheet-h" tabindex="-1">' + v72Esc(v72W('sheetH')) + '</h3><span class="v72-topbtns">'
    + (V72.panel !== 'menu' ? '<button type="button" class="btn small ghost" data-v72="menu" id="v72-back">' + v72Esc(v72W('back')) + '</button>' : '')
    + '<button type="button" class="btn small ghost" data-v72="close" id="v72-close">' + v72Esc(v72W('close')) + '</button></span></div>';
  sh.innerHTML = '<div class="v72-inner wrap">' + head + '<div class="v72-body" id="v72-body">' + v72PanelHtml() + '</div></div>';
}
function v72Open(panel) {
  V72.panel = panel || 'menu';
  if (V72.panel === 'run' && (!V72.run || V72.run.kept)) V72.run = v72Deal();
  v72Draw();
  try { var hh = v72Doc().getElementById('v72-sheet-h'); if (hh) hh.focus({ preventScroll: true }); var sh = v72Doc().getElementById('v72-sheet'); if (sh) sh.scrollTop = 0; } catch (e) { }
}
function v72Close() { V72.panel = ''; v72StopTick(); v72Draw(); }
function v72StopTick() { if (V72.tick) { try { clearInterval(V72.tick); } catch (e) { } V72.tick = null; } }

/* =========== the doors =========== */

function v72DoorHtml(id) {
  return '<ul class="v25rows v32rows v72-door" id="' + id + '"><li><button type="button" class="v25row" data-v72="open"><span class="v25row-name">' + v72Esc(v72W('doorName')) + '</span><span class="v25row-line">' + v72Esc(v72W('doorLine')) + '</span></button></li></ul>';
}
/* the door sits under the tasting hub's door and the sitting card; when those are drawn after it, it moves under them */
function v72Cms(root) {
  var door = root.querySelector('#v72-door') || v72Frag(v72DoorHtml('v72-door'));
  var at = root.querySelector('#v71-door') || root.querySelector('#v70-sit');
  if (at && at.parentNode) { if (at.nextElementSibling !== door) at.parentNode.insertBefore(door, at.nextSibling); }
  else if (!door.parentNode) { var head = root.querySelector('.viewhead'); if (head && head.parentNode) head.parentNode.insertBefore(door, head.nextSibling); else root.insertBefore(door, root.firstChild); }
  var had = root.querySelector('#v72-dayline');
  if (had && had.parentNode) had.parentNode.removeChild(had);
  var dl = v72DayLineHtml();
  if (dl && door.parentNode) door.parentNode.insertBefore(v72Frag(dl), door.nextSibling);
}
function v72Rehearse(root) {
  if (root.querySelector('#v72-rdoor')) return;
  var at = root.querySelector('#v65-doors');
  if (!at || !at.parentNode) return;
  at.parentNode.insertBefore(v72Frag(v72DoorHtml('v72-rdoor')), at.nextSibling);
}
function v72AfterDraw() {
  var doc = v72Doc();
  var root = doc ? doc.getElementById('view') : null;
  if (!root || typeof S === 'undefined' || !S) return;
  if (S.view === 'cms') { try { v72Cms(root); } catch (e) { } }
  if (S.view === 'houserehearsal') { try { v72Rehearse(root); } catch (e) { } }
}
if (typeof render === 'function') {
  var _v72Render = render;
  render = function () {
    var out = _v72Render.apply(this, arguments);
    try { v72AfterDraw(); } catch (e) { }
    /* a layer that draws after the view is in place is read again once the draw settles */
    try { setTimeout(function () { try { v72AfterDraw(); } catch (e) { } }, 0); } catch (e) { }
    return out;
  };
}

/* =========== the taps =========== */

function v72RunAct(act, node) {
  var run = V72.run;
  if (!run) return;
  var s = run.st[run.i];
  if (act === 'tgo' && s && s.kind === 'rite') {
    s.t0 = Date.now();
    v72StopTick();
    V72.tick = setInterval(function () { var t = v72Doc() && v72Doc().getElementById('v72-time'); if (t && !s.shown) t.textContent = v72Clock(Date.now()-s.t0); else v72StopTick(); }, 500);
  }
  if (act === 'tstop' && s && s.kind === 'rite') { s.ms = Date.now()-s.t0; s.shown = true; v72StopTick(); }
  if (act === 'opt' && s && !s.shown) s.pick = Number(node.getAttribute('data-i'));
  if (act === 'show' && s && s.kind !== 'rite') s.shown = true;
  if (act === 'next' && s && s.shown) run.i++;
  if (act === 'head' && run.i >= run.st.length && !run.kept) run.heads[Number(node.getAttribute('data-i'))] = node.getAttribute('data-v') === '1' ? 1 : 0;
  if (act === 'keep') v72KeepRun(run);
  v72Draw();
}
function v72Click(ev) {
  var t = ev && ev.target;
  var node = t && t.closest ? t.closest('[data-v72]') : null;
  if (!node || node.disabled) return;
  var act = node.getAttribute('data-v72');
  ev.preventDefault();
  if (act === 'open') { v72Open('menu'); return; }
  if (act === 'close') { v72Close(); return; }
  if (act === 'menu') { v72StopTick(); v72Open('menu'); return; }
  if (act === 'run') { V72.run = v72Deal(); v72Open('run'); return; }
  if (act === 'calls') { V72.call = null; v72Open('calls'); return; }
  if (act === 'deck') { v72Open('deck'); return; }
  if (act === 'arith') { V72.arith = v72Arith(); v72Open('arith'); return; }
  if (act === 'day') { v72Open('day'); return; }
  if (act === 'dstart') { v72DayStart(); v72Draw(); return; }
  if (act === 'dstep') { v72DayStep(node.getAttribute('data-step') || ''); return; }
  if (act === 'amark') { (V72.arith || []).forEach(function (q) { q.marked = true; }); v72Draw(); return; }
  if (act === 'call') { v72DealCall(node.getAttribute('data-kind') || 'refused'); v72Draw(); return; }
  if (act === 'cshow') { if (V72.call) V72.call.shown = true; v72Draw(); return; }
  v72RunAct(act, node);
}
(function () {
  var doc = v72Doc();
  if (!doc || typeof doc.addEventListener !== 'function') return;
  try { doc.addEventListener('click', v72Click, true); doc.addEventListener('input', v72TakeArith, true); doc.addEventListener('change', v72TakeArith, true); } catch (e) { }
})();

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v72-style'); if (had && had.id === 'v72-style') return; }
  var css = document.createElement('style');
  css.id = 'v72-style';
  css.textContent = [
    '.v72-sheet{position:fixed;inset:0;z-index:60;overflow-y:auto;background:var(--bg,#14110e);color:var(--parch,#efe6d6)}',
    '.v72-sheet .v72-inner{max-width:720px;margin:0 auto;padding:12px 16px 48px}',
    '.v72-sheet .v72-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}',
    '.v72-sheet .v72-topbtns{display:flex;gap:6px}',
    '.v72-sheet .btn{min-height:44px}',
    '.v72-sheet .v72-h4{margin:12px 0 4px}',
    '.v72-sheet .v72-lead{color:var(--parch2,#cfc3ad);margin:4px 0}',
    '.v72-sheet .v72-opts{display:grid;gap:6px;margin:8px 0}',
    '.v72-sheet .v72-opt{text-align:left;white-space:normal}',
    '.v72-sheet .v72-opt[aria-pressed="true"]{outline:2px solid var(--gold,#c9a45c)}',
    '.v72-sheet .v72-best{border-color:var(--gold,#c9a45c)}',
    '.v72-sheet .v72-miss{opacity:.75;text-decoration:line-through}',
    '.v72-sheet .v72-time{font-size:1.4em;font-variant-numeric:tabular-nums}',
    '.v72-sheet .v72-steps{padding-left:20px}',
    '.v72-sheet .v72-stept{font-weight:600}',
    '.v72-sheet .v72-card{border-left:3px solid var(--line,#5a4c38);padding-left:10px}',
    '.v72-sheet .v72-headlist{list-style:none;padding:0}',
    '.v72-sheet .v72-headlist li{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 0;border-top:1px solid var(--line,#5a4c38)}',
    '.v72-sheet .v72-hbtns{display:flex;gap:6px}',
    '.v72-sheet .v72-spec dt{font-weight:600;margin-top:6px}',
    '.v72-sheet .v72-spec dd{margin:0}',
    '.v72-sheet .v72-decklist{list-style:none;padding:0}',
    '.v72-sheet .v72-decklist li{border-top:1px solid var(--line,#5a4c38);padding:4px 0}',
    '.v72-sheet .v72-decklist summary{cursor:pointer;min-height:44px;display:flex;align-items:center}',
    '.v72-sheet .v72-sources{padding-left:20px}',
    '.v72-sheet .v72-aq{padding-left:20px}',
    '.v72-sheet .v72-ain{min-height:44px;width:10em;font-size:1em}',
    '.v72-sheet .v72-steplist{list-style:none;padding:0}',
    '.v72-sheet .v72-steplist li{display:grid;gap:4px;padding:8px 0;border-top:1px solid var(--line,#5a4c38)}',
    '.v72-sheet .v72-chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}',
    '.v72-sheet .v72-says{list-style:none;padding:0;margin:4px 0 8px}',
    '.v72-sheet .v72-says li{margin:4px 0}',
    '.v72-sheet .v72-branch{border-top:1px solid var(--line,#5a4c38);margin-top:8px}',
    '.v72-sheet .v72-h5{margin:8px 0 2px;font-size:1em}',
    '.wrap .v72-door{margin:0 0 14px}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
