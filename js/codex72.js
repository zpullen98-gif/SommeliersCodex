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
function v72Shuffle(a) { var b = a.slice(); for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = b[i]; b[i] = b[j]; b[j] = t; } return b; }
function v72Save() { try { if (typeof stSave === 'function') stSave(); } catch (e) { } }

var V72 = { panel: '', run: null, tick: null };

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
  if (a && v72List(a.sources).length >= 2) return { name: name, row: '', spec: v72Str(a.spec), method: v72Str(a.method), garnish: v72Str(a.garnish), sources: a.sources };
  return null;
}
function v72SpecHtml(sp) {
  if (!sp) return '';
  return '<dl class="v72-spec"><dt>' + v72Esc(v72W('spec')) + '</dt><dd>' + v72Esc(sp.spec) + '</dd><dt>' + v72Esc(v72W('method')) + '</dt><dd>' + v72Esc(sp.method) + '</dd><dt>' + v72Esc(v72W('garnish')) + '</dt><dd>' + v72Esc(sp.garnish) + '</dd></dl>';
}

/* =========== 1. the service practical =========== */

function v72Deal() {
  var h = v72House();
  var rites = v72Rites(), floor = v72Floor(), pairs = v72Pairs();
  var names = v72CourtNames().filter(function (n) { return !!v72Spec(n); });
  var qs = v72VintageQs();
  var wines = v72Wines(h).filter(function (w) { return !!v72Kept(w, 'How do I sell it?'); });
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
    html += '<p class="v72-verdict" id="v72-kept">' + v72Esc(v72W('kept', { m: m })) + '</p><div class="v28-btnrow"><button type="button" class="btn gold" data-v72="run" id="v72-again">' + v72Esc(v72W('again')) + '</button></div>';
  } else html += '<div class="v28-btnrow"><button type="button" class="btn gold" data-v72="keep" id="v72-keep"' + (all ? '' : ' disabled') + '>' + v72Esc(v72W('keep')) + '</button></div>';
  return html + '</div>';
}
function v72RunHtml(run) {
  if (!run) return '';
  return '<div class="v72-run" id="v72-run">' + (run.i < run.st.length ? v72StationHtml(run) : v72HeadsHtml(run)) + '</div>';
}

/* =========== the sheet =========== */

function v72MenuHtml() {
  var row = function (act, name, line) { return '<li><button type="button" class="v25row" data-v72="' + act + '"><span class="v25row-name">' + v72Esc(name) + '</span><span class="v25row-line">' + v72Esc(line) + '</span></button></li>'; };
  var rows = row('run', v72W('mRun'), v72W('mRunLine'));
  return '<p class="v32-line">' + v72Esc(v72W('menuLine')) + '</p><ul class="v25rows v32rows v72-menu" id="v72-menu">' + rows + '</ul>';
}
function v72PanelHtml() {
  if (V72.panel === 'run') return v72RunHtml(V72.run);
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
function v72Cms(root) {
  if (root.querySelector('#v72-door')) return;
  var at = root.querySelector('#v71-door') || root.querySelector('#v70-sit');
  var door = v72Frag(v72DoorHtml('v72-door'));
  if (at && at.parentNode) at.parentNode.insertBefore(door, at.nextSibling);
  else { var head = root.querySelector('.viewhead'); if (head && head.parentNode) head.parentNode.insertBefore(door, head.nextSibling); else root.insertBefore(door, root.firstChild); }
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
    V72.tick = setInterval(function () { var t = v72Doc() && v72Doc().getElementById('v72-time'); if (t && !s.shown) t.textContent = v72Clock(Date.now() - s.t0); else v72StopTick(); }, 500);
  }
  if (act === 'tstop' && s && s.kind === 'rite') { s.ms = Date.now() - s.t0; s.shown = true; v72StopTick(); }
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
  v72RunAct(act, node);
}
(function () {
  var doc = v72Doc();
  if (!doc || typeof doc.addEventListener !== 'function') return;
  try { doc.addEventListener('click', v72Click, true); } catch (e) { }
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
    '.wrap .v72-door{margin:0 0 14px}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
