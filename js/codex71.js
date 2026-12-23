/* ================== CODEX LXXI: THE TASTING HUB ==================

   The review's wave 5, the first 5b row. Loaded after codex70.js and before
   boot.js. It edits no earlier layer and no data body; every wrapper is
   typeof guarded and outermost, and the layer declares with var and function
   only. Every string it shows lives in V71_WORDS (read by v71W); its CSS
   lives in its own v71-style element. It works on the drawn page after each
   render, as codex69 and codex70 do. Nothing the old Tasting section says is
   taken off: its rows fold under the hub.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. THE HUB (#v71-hub) at the top of Grapes' Tasting, and one door on CMS
      (#v71-door) beside the sitting card: five rounds in the Court's words,
      Warm up (call the structure), Recall (a grape's grid read back), Deduce
      (structure to a short list), Blind glass and Real glass (his own glass
      marked on the grid; no grape is claimed). The Court's grid drill, the
      Village tasting, Warm up and The deductive grid fold under the hub in
      #v71-older, never taken off.
   2. THE BLIND GLASS offers every grape of its colour on the tasting list,
      all 8 whites or all 12 reds, and runs through codex53's grid glass, so
      codex70's record keeps it with all = 1 and the Tasting bar counts it. A
      six choice glass still counts for nothing.
   3. WHAT SEPARATES THEM (#v71-sep), after a wrong grape: the grid lines on
      which the called grape's nearest read parts from the poured one, read
      from GRID_READS alone.
   4. THE LEVEL TEST AND THE MOCK deal the Court's grid: the level test's
      glasses and the Village tasting mock pour codex53's run of four on the
      Court's lines, every grape of the colour offered, in place of codex20's
      written grid. The level test keeps no clock.
   5. AT BRENNAN'S (#v71-brennans) on a glass's result: one served dish whose
      pairing ladder names a wine of the grape, with the house's own words for
      it. A past dish never; nothing drawn when none.
   The stored level is never moved; nothing here claims the Court's clocks or
   says the reader is fit to sit. */

var V71_WORDS = {
  hubH: 'The tasting hub',
  hubLine: 'Five rounds on the Court\'s grid, in the order a sitting asks them.',
  warm: 'Warm up',
  warmLine: 'Call the structure from what the glass shows.',
  warmGo: 'Warm up',
  recall: 'Recall',
  recallLine: 'A grape named, its grid read back line by line.',
  recallGo: 'Recall a grape',
  deduce: 'Deduce',
  deduceLine: 'The structure given; keep the grapes it leaves on a short list.',
  deduceGo: 'Deduce from a structure',
  blind: 'Blind glass',
  blindLine: 'Poured blind, every grape of its colour offered: all {w} whites or all {r} reds. This glass counts toward the Tasting bar.',
  blindWhite: 'A blind white',
  blindRed: 'A blind red',
  real: 'Real glass',
  realLine: 'Your own glass, marked on the grid as you taste it. The Codex claims no grape.',
  realWhite: 'A white of your own',
  realRed: 'A red of your own',
  older: 'The earlier tasting rows',
  doorName: 'The tasting hub',
  doorLine: 'Warm up, Recall, Deduce, Blind glass, Real glass',
  white: 'white',
  red: 'red',
  dH: 'Deduce',
  dLead: 'A {colour}, its structure as the grid reads it:',
  dAsk: 'Keep every grape this structure allows.',
  dMark: 'Mark the short list',
  dAgain: 'Another structure',
  dList: 'The short list: {list}.',
  dKept: 'You kept {m} of the {n} on it.',
  dOut: 'Kept, though the structure rules them out: {list}.',
  dMiss: 'Left off, though the structure allows them: {list}.',
  dWas: 'It was poured from {name}, {where}.',
  rH: 'Real glass',
  rLead: 'Your own {colour}, on the Court\'s lines. Nothing is marked against a read; the grape is yours to name.',
  rGrape: 'The grape, if the label names it',
  rGrapeHint: 'From the label, or leave it',
  rKeep: 'Keep the sheet',
  rKept: 'Kept on this device: {n} sheets of your own. The grid makes no call on the grape.',
  rClose: 'Close',
  sepH: 'What separates them',
  sepLine: 'Where {called} from {where} parts from {poured} on the grid:',
  sepOne: '{label}: {poured} for {pname}, {called} for {cname}',
  sepNone: 'On the grid\'s lines the two reads do not part; the place and the sale tell them apart.',
  bH: 'At Brennan\'s: sell it for this dish',
  bLine: 'With {wine}, {tier}.',
  bSay: 'The house says: {say}',
  tFirst: 'the first pick',
  tSecond: 'the second choice',
  tValue: 'the value bottle',
  tClassic: 'the classic bottle',
  tSplurge: 'the splurge',
  tHalf: 'the half bottle',
  ltNext: 'Continue the level test',
  ltH: 'The level test: the tasting',
  ltSub: 'Four wines, two white then two red, on the Court\'s grid, with no clock',
  yes: 'Yes',
  no: 'No',
  none: 'none'
};
function v71W(key, vars) {
  var s = Object.prototype.hasOwnProperty.call(V71_WORDS, key) ? V71_WORDS[key] : '';
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v71Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v71Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v71Obj(o) { return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; }
function v71List(a) { return Array.isArray(a) ? a : []; }
function v71Str(s) { return typeof s === 'string' ? s.trim() : (typeof s === 'number' ? String(s) : ''); }
function v71Doc() { try { return (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') ? document : null; } catch (e) { return null; } }
function v71Frag(html) { var box = v71Doc().createElement('div'); box.innerHTML = html; return box.firstElementChild; }
function v71Shuffle(a) { try { return (typeof v53Shuffle === 'function') ? v53Shuffle(a.slice()) : a.slice(); } catch (e) { return a.slice(); } }
function v71Reads() { try { return (typeof v53GridReads === 'function') ? (v53GridReads() || {}) : {}; } catch (e) { return {}; } }
function v71ReadsOf(slug) { return v71List(v71Obj(v71Reads()[slug]).reads).filter(function (r) { return r && typeof r === 'object'; }); }
function v71Name(slug) { var e = v71Obj(v71Reads()[slug]); return v71Str(e.name) || slug; }
/* the Court's rows said as words: "Medium +" is Medium plus, "Medium -" Medium minus */
function v71Say(s) {
  return String(s == null ? '' : s).replace(/:\s*$/, '').replace(/\b(Medium|Med)\s*\+(?=\s|$|[,.;)])/g, 'Medium plus').replace(/\b(Medium|Med)\s*-(?=\s|$|[,.;)])/g, 'Medium minus').replace(/\s+-\s+/g, ', ');
}

var V71 = { whole: 0, panel: '', deduce: null, real: null, jump: false };
var V71_REAL_KEEP = 30;

/* =========== 2. the blind glass: the whole list of its colour =========== */

/* the tasting list's grapes of a colour that carry a grid read: 8 whites, 12 reds */
function v71Whole(colour) {
  try { return (typeof v53PourList === 'function') ? v53PourList(colour).map(function (x) { return x.slug; }) : []; } catch (e) { return []; }
}
function v71MakeWhole(gl) {
  if (!gl || gl.named) return gl;
  var all = v71Whole(gl.colour);
  if (all.indexOf(gl.grape) < 0) return gl;
  gl.choices = v71Shuffle(all);
  gl.v71 = 1;
  return gl;
}
if (typeof v53DealGlass === 'function') {
  var _v71DealGlass = v53DealGlass;
  v53DealGlass = function () {
    var g = _v71DealGlass.apply(this, arguments);
    try { if (V71.whole && g) v71MakeWhole(g); } catch (e) { }
    return g;
  };
}
if (typeof v53TastingDeal === 'function') {
  var _v71TastingDeal = v53TastingDeal;
  v53TastingDeal = function () {
    var deck = _v71TastingDeal.apply(this, arguments);
    try { if (V71.whole && Array.isArray(deck)) deck.forEach(v71MakeWhole); } catch (e) { }
    return deck;
  };
}
/* Pour another glass after a whole list glass pours another; Pour another flight in the mock keeps the mock's deal */
if (typeof v53GrapeAct === 'function') {
  var _v71GrapeAct = v53GrapeAct;
  v53GrapeAct = function (act, node) {
    var keep = '';
    try {
      var named = node && typeof node.getAttribute === 'function' ? (node.getAttribute('data-grape') || '') : '';
      if (act === 'gpour' && !named && S.view === 'griddrill' && S._v53grid && S._v53grid.v71) keep = 'glass';
      if ((act === 'gagain' || act === 'grunstart') && S._v53tg && S._v53tg.v71) keep = S._v53tg.v71;
    } catch (e) { keep = ''; }
    if (!keep) return _v71GrapeAct.apply(this, arguments);
    V71.whole = 1;
    try {
      var out = _v71GrapeAct.apply(this, arguments);
      if (keep !== 'glass' && S._v53tg) S._v53tg.v71 = keep;
      return out;
    } finally { V71.whole = 0; }
  };
}
function v71Blind(colour) {
  V71.whole = 1;
  var g = null;
  try { g = (typeof v53DealGlass === 'function') ? v53DealGlass('', colour === 'red' ? 'red' : 'white') : null; } finally { V71.whole = 0; }
  if (!g) return false;
  S._v53grid = g;
  S._v53gridGrape = '';
  if (typeof v32Go === 'function') v32Go({ view: 'griddrill', arg: '' }, 'push');
  return true;
}
/* Recall: a grape named, its read on the sheet */
function v71Recall(slug) {
  var list = v71Whole('');
  var s = slug || list[Math.floor(Math.random() * list.length)];
  if (!s || typeof v53DealGlass !== 'function') return false;
  var g = v53DealGlass(s, '');
  if (!g) return false;
  S._v53grid = g;
  S._v53gridGrape = g.grape;
  if (typeof v32Go === 'function') v32Go({ view: 'griddrill', arg: g.grape }, 'push');
  return true;
}

/* =========== 4. the level test and the mock on the Court's grid =========== */

function v71CourtOk() { return v71Whole('white').length >= 2 && v71Whole('red').length >= 2 && typeof v53TastingStart === 'function'; }
function v71CourtRun(kind) {
  if (!v71CourtOk()) return false;
  var ok = false;
  V71.whole = 1;
  try { ok = v53TastingStart(false); } finally { V71.whole = 0; }
  if (!ok || !S._v53tg) return false;
  S._v53tg.v71 = kind;
  if (kind === 'test') {
    S._v53tg.clock = null; S._v53tg.clockEnd = null;
    try { if (typeof v53ClockStop === 'function') v53ClockStop(); } catch (e) { }
    try { if (typeof V32 !== 'undefined' && V32) V32.pend = 'replace'; } catch (e) { }
    render();
  }
  return true;
}
/* the level test reaches its glasses: codex21 deals codex20's grid there; the Court's run of four instead */
if (typeof gridStart === 'function') {
  var _v71GridStart = gridStart;
  gridStart = function () {
    try {
      if (S._fin && S._fin.phase === 'grid' && v71CourtOk()) { if (v71CourtRun('test')) return; }
    } catch (e) { }
    return _v71GridStart.apply(this, arguments);
  };
}
/* the Village tasting mock (codex39's four wines) deals the Court's run of four */
if (typeof v39GridStart === 'function') {
  var _v71V39GridStart = v39GridStart;
  v39GridStart = function () {
    try { if (!(S._fin && S._fin.phase) && v71CourtOk() && v71CourtRun('mock')) return true; } catch (e) { }
    return _v71V39GridStart.apply(this, arguments);
  };
}
/* the level test goes on from the Court's run: its tasting share and its misses, then the floor */
function v71TestNext() {
  var tg = S._v53tg;
  if (!tg || tg.v71 !== 'test' || !S._fin) return false;
  var right = 0, total = 0;
  v71List(tg.deck).forEach(function (gl) {
    var m = gl && gl.marked;
    if (!m) return;
    right += Number(m.right) || 0; total += Number(m.total) || 0;
    try {
      if (S._v25lt) {
        S._v25lt.gridSat = true;
        var wrong = v71List(m.lines).filter(function (l) { return l && !l.ok && l.key !== 'sell' && l.want; }).map(function (l) { return { label: v71Say(l.label), mine: v71Say(l.got || '') || 'nothing', right: v71Say(l.want) }; });
        var called = v71Str(gl.answers && gl.answers.grape);
        if (wrong.length || !m.grapeOk) S._v25lt.grid.push({ grape: v71Name(gl.grape), named: !!m.grapeOk, said: called ? v71Name(called) : 'nothing', wrong: wrong, tell: '' });
      }
    } catch (e) { }
  });
  tg.v71 = 'done';
  S._fin.grid = { c: right, n: total };
  var keep = S.tg;
  S.tg = null;
  try { if (typeof finalsAfterGrid === 'function') finalsAfterGrid(); } finally { S.tg = keep; }
  return true;
}

/* =========== 3. what separates them =========== */

/* one read's value on each comparable line of the sheet, as a list of the Court's options */
function v71LineValues(rd, l) {
  var fruit = v71Obj(rd.fruit), cond = v71Obj(rd.condition), st = v71Obj(rd.structure);
  var want = function (v) { return Array.isArray(v) ? v.map(v71Str).filter(Boolean) : (v71Str(v) ? [v71Str(v)] : []); };
  if (l.key === 'colour') return want(rd.colour);
  if (l.kind === 'yesno' && l.fk) return [v71List(fruit[l.fk]).length ? 'Yes' : 'No'];
  if (l.kind === 'yesno' && l.nk) return [v71List(rd.nonFruit).indexOf(l.nk) >= 0 ? 'Yes' : 'No'];
  if (l.kind === 'pick2') return want(cond[l.key]);
  if (l.sk) return want(st[l.sk]);
  if (l.key === 'climate' || l.key === 'age') return want(rd[l.key]);
  return null;
}
/* the lines on which two reads part: both carry the line and share no option */
function v71Parts(a, b, colour) {
  var out = [];
  var parts = (typeof v53SheetLines === 'function') ? v53SheetLines(colour) : [];
  parts.forEach(function (p) {
    p.lines.forEach(function (l) {
      var x = v71LineValues(a, l), y = v71LineValues(b, l);
      if (!x || !y || !x.length || !y.length) return;
      var shared = x.some(function (v) { return y.indexOf(v) >= 0; });
      if (!shared) out.push({ key: l.key, label: l.label, a: x, b: y });
    });
  });
  return out;
}
/* the poured read against the called grape's nearest read */
function v71Separate(poured, readIx, called, colour) {
  var rd = v71ReadsOf(poured)[readIx];
  var other = v71ReadsOf(called);
  if (!rd || !other.length) return null;
  var best = null;
  other.forEach(function (o, i) { var d = v71Parts(rd, o, colour); if (!best || d.length < best.lines.length) best = { read: i, lines: d }; });
  return best;
}
function v71SepHtml(gl) {
  var called = v71Str(gl.answers && gl.answers.grape);
  if (!called || called === gl.grape) return '';
  var sep = v71Separate(gl.grape, gl.read, called, gl.colour);
  if (!sep) return '';
  var pn = v71Name(gl.grape), cn = v71Name(called);
  var html = '<section class="v71-sep" id="v71-sep" data-called="' + v71Esc(called) + '" data-read="' + sep.read + '"><h4 class="v71-h4">' + v71Esc(v71W('sepH')) + '</h4>';
  if (!sep.lines.length) return html + '<p class="v32-line">' + v71Esc(v71W('sepNone')) + '</p></section>';
  html += '<p class="v32-line">' + v71Esc(v71W('sepLine', { called: cn, where: v71Str(v71Obj(v71ReadsOf(called)[sep.read]).region) || v71W('none'), poured: pn })) + '</p><ul class="v71-seplist">';
  sep.lines.forEach(function (x) {
    html += '<li data-line="' + v71Esc(x.key) + '">' + v71Esc(v71W('sepOne', { label: v71Say(x.label), poured: v71Say(x.a.join(' or ')), pname: pn, called: v71Say(x.b.join(' or ')), cname: cn + ' from ' + (v71Str(v71Obj(v71ReadsOf(called)[sep.read]).region) || v71W('none')) })) + '</li>';
  });
  return html + '</ul></section>';
}

/* =========== 5. at Brennan's: one served dish =========== */

function v71House() { try { return (typeof v28House === 'function') ? v28House() : null; } catch (e) { return null; } }
function v71Served(d) {
  if (!d || !d.id) return false;
  try { if (typeof v60IsPast === 'function') return !v60IsPast(d); } catch (e) { }
  return !/^\s*Past /.test(String(d.section || ''));
}
/* a wine is the grape's glass only when the grape leads it and it is not a sparkling wine */
function v71OwnGrape(w, slug) {
  try {
    if (typeof v28Grapes !== 'function' || typeof v64GrapeSlug !== 'function') return false;
    var g = v71List(v28Grapes(w));
    if (!g.length || v64GrapeSlug(g[0]) !== slug) return false;
    return !(typeof v64Kind === 'function' && v64Kind(w) === 'sparkling');
  } catch (e) { return false; }
}
/* the served dishes whose pairing ladder names a wine of the grape on the present list, in the pack's order */
function v71DishesFor(slug) {
  var h = v71House();
  if (!h || typeof v64GrapeWines !== 'function' || typeof v64Ladder !== 'function') return [];
  var ids = {};
  v64GrapeWines(h, slug).filter(function (w) { return v71OwnGrape(w, slug); }).forEach(function (w) { ids[w.id] = w; });
  var out = [];
  v71List(h.dishes).filter(v71Served).forEach(function (d) {
    var hits = v64Ladder(h, d).filter(function (x) { return v71Own(ids, x.id); });
    if (hits.length) out.push({ dish: d, hit: hits[0], wine: ids[hits[0].id] });
  });
  return out;
}
var V71_TIER = { first: 'tFirst', second: 'tSecond', value: 'tValue', classic: 'tClassic', splurge: 'tSplurge', half: 'tHalf' };
function v71BrennansHtml(slug) {
  var list = v71DishesFor(slug);
  if (!list.length) return '';
  var x = list[0];
  var say = v71Str(x.hit.say) || v71Str(x.hit.why);
  return '<section class="v71-brennans" id="v71-brennans" data-dish="' + v71Esc(x.dish.id) + '"><h4 class="v71-h4">' + v71Esc(v71W('bH')) + '</h4>'
    + '<p class="v32-line"><button type="button" class="v64-door" data-v64="dish" data-id="' + v71Esc(x.dish.id) + '">' + v71Esc(x.dish.name) + '</button></p>'
    + '<p class="v32-line">' + v71Esc(v71W('bLine', { wine: (x.wine && x.wine.name) || '', tier: v71W(V71_TIER[x.hit.tier] || 'tFirst') })) + '</p>'
    + (say ? '<p class="v71-say">' + v71Esc(v71W('bSay', { say: say })) + '</p>' : '') + '</section>';
}

/* =========== 1. the hub =========== */

function v71HubHtml() {
  var w = v71Whole('white').length, r = v71Whole('red').length;
  var row = function (key, name, line, btns) {
    return '<li class="v71-round" data-round="' + key + '"><span class="v71-rname">' + v71Esc(name) + '</span><span class="v71-rline">' + v71Esc(line) + '</span><span class="v71-btns">' + btns + '</span></li>';
  };
  var btn = function (act, label, extra, cls) { return '<button type="button" class="btn small ' + (cls || 'ghost') + '" data-v71="' + act + '"' + (extra || '') + '>' + v71Esc(label) + '</button>'; };
  return '<section class="card v71-hub" id="v71-hub" aria-labelledby="v71-hub-h"><h3 class="secgroup" id="v71-hub-h" tabindex="-1">' + v71Esc(v71W('hubH')) + '</h3>'
    + '<p class="v32-line">' + v71Esc(v71W('hubLine')) + '</p><ol class="v71-rounds">'
    + row('warm', v71W('warm'), v71W('warmLine'), btn('warm', v71W('warmGo')))
    + row('recall', v71W('recall'), v71W('recallLine'), btn('recall', v71W('recallGo')))
    + row('deduce', v71W('deduce'), v71W('deduceLine'), btn('deduce', v71W('deduceGo')))
    + row('blind', v71W('blind'), v71W('blindLine', { w: w, r: r }), btn('blind', v71W('blindWhite'), ' data-colour="white" id="v71-blind-white"', 'gold') + btn('blind', v71W('blindRed'), ' data-colour="red" id="v71-blind-red"', 'gold'))
    + row('real', v71W('real'), v71W('realLine'), btn('real', v71W('realWhite'), ' data-colour="white"') + btn('real', v71W('realRed'), ' data-colour="red"'))
    + '</ol><div class="v71-panel" id="v71-panel" aria-live="polite"></div></section>';
}
function v71Grapes(root) {
  var h2 = root.querySelector('#v53-g-tasting');
  var sec = h2 ? h2.closest('section') : null;
  if (!sec || sec.querySelector('#v71-hub')) return;
  var older = v71Frag('<details class="v71-older" id="v71-older"><summary>' + v71Esc(v71W('older')) + '</summary></details>');
  Array.prototype.slice.call(sec.childNodes).forEach(function (n) { if (n !== h2) older.appendChild(n); });
  sec.appendChild(v71Frag(v71HubHtml()));
  sec.appendChild(older);
  v71DrawPanel();
  if (V71.jump) {
    V71.jump = false;
    try { var hub = root.querySelector('#v71-hub'); hub.scrollIntoView({ block: 'start' }); var hh = root.querySelector('#v71-hub-h'); if (hh) hh.focus({ preventScroll: true }); } catch (e) { }
  }
}
function v71Cms(root) {
  if (root.querySelector('#v71-door')) return;
  var sit = root.querySelector('#v70-sit');
  var door = v71Frag('<ul class="v25rows v32rows v71-door" id="v71-door"><li><button type="button" class="v25row" data-v71="hub"><span class="v25row-name">' + v71Esc(v71W('doorName')) + '</span><span class="v25row-line">' + v71Esc(v71W('doorLine')) + '</span></button></li></ul>');
  if (sit && sit.parentNode) sit.parentNode.insertBefore(door, sit.nextSibling);
  else { var head = root.querySelector('.viewhead'); if (head && head.parentNode) head.parentNode.insertBefore(door, head.nextSibling); else root.insertBefore(door, root.firstChild); }
}

/* Deduce: a read's structure, the short list it leaves */
function v71StructureOf(rd, colour) {
  var out = [];
  var parts = (typeof v53SheetLines === 'function') ? v53SheetLines(colour) : [];
  parts.forEach(function (p) { if (p.id === 'structure') p.lines.forEach(function (l) { var v = v71LineValues(rd, l); if (v && v.length) out.push({ key: l.key, label: l.label, v: v, sk: l.sk }); }); });
  return out;
}
/* a grape is on the short list when one of its reads shares an option with the given read on every structure line */
function v71ShortList(rd, colour) {
  var given = v71StructureOf(rd, colour);
  return v71Whole(colour).filter(function (s) {
    return v71ReadsOf(s).some(function (o) {
      return given.every(function (g) { var y = v71LineValues(o, { key: g.key, sk: g.sk }); return !y || !y.length || g.v.some(function (v) { return y.indexOf(v) >= 0; }); });
    });
  });
}
function v71DeduceNew() {
  var colour = Math.random() < 0.4 ? 'white' : 'red';
  var list = v71Whole(colour);
  if (!list.length) return null;
  var slug = list[Math.floor(Math.random() * list.length)];
  var reads = v71ReadsOf(slug);
  var ix = Math.floor(Math.random() * reads.length);
  return { colour: colour, grape: slug, read: ix, picks: [], marked: false };
}
function v71DeduceHtml(d) {
  var rd = v71ReadsOf(d.grape)[d.read];
  if (!rd) return '';
  var cw = v71W(d.colour === 'red' ? 'red' : 'white');
  var html = '<div class="v71-deduce" id="v71-deduce" data-grape="' + v71Esc(d.grape) + '" data-read="' + d.read + '"><h4 class="v71-h4">' + v71Esc(v71W('dH')) + '</h4>'
    + '<p class="v32-line">' + v71Esc(v71W('dLead', { colour: cw })) + '</p><ul class="v71-struct">'
    + v71StructureOf(rd, d.colour).map(function (x) { return '<li>' + v71Esc(v71Say(x.label) + ': ' + v71Say(x.v.join(' or '))) + '</li>'; }).join('') + '</ul>'
    + '<p class="v32-line">' + v71Esc(v71W('dAsk')) + '</p><div class="v71-picks" role="group">';
  v71Whole(d.colour).slice().sort(function (a, b) { return v71Name(a).localeCompare(v71Name(b)); }).forEach(function (s) {
    html += '<label class="v53-opt"><input type="checkbox" data-v71k="pick" value="' + v71Esc(s) + '"' + (d.picks.indexOf(s) >= 0 ? ' checked' : '') + (d.marked ? ' disabled' : '') + '><span>' + v71Esc(v71Name(s)) + '</span></label>';
  });
  html += '</div>';
  if (!d.marked) return html + '<div class="v28-btnrow"><button type="button" class="btn gold" data-v71="dmark" id="v71-dmark">' + v71Esc(v71W('dMark')) + '</button></div></div>';
  var short = v71ShortList(rd, d.colour);
  var names = function (l) { return l.map(v71Name).join(', '); };
  var kept = d.picks.filter(function (s) { return short.indexOf(s) >= 0; });
  var out = d.picks.filter(function (s) { return short.indexOf(s) < 0; });
  var miss = short.filter(function (s) { return d.picks.indexOf(s) < 0; });
  html += '<div class="v71-dverdict" id="v71-dverdict" data-short="' + v71Esc(short.join(',')) + '"><p>' + v71Esc(v71W('dList', { list: names(short) })) + '</p><p>' + v71Esc(v71W('dKept', { m: kept.length, n: short.length })) + '</p>'
    + (out.length ? '<p>' + v71Esc(v71W('dOut', { list: names(out) })) + '</p>' : '')
    + (miss.length ? '<p>' + v71Esc(v71W('dMiss', { list: names(miss) })) + '</p>' : '')
    + '<p>' + v71Esc(v71W('dWas', { name: v71Name(d.grape), where: [v71Str(rd.region), v71Str(rd.country)].filter(Boolean).join(', ') })) + '</p></div>';
  return html + '<div class="v28-btnrow"><button type="button" class="btn gold" data-v71="deduce" id="v71-dagain">' + v71Esc(v71W('dAgain')) + '</button></div></div>';
}

/* Real glass: the Court's lines, nothing marked, the grape the reader's own */
/* the sheets kept in the main record (ST.v71real), which the backup carries; an import adds the rows this device lacks */
if (typeof ST_DEFAULTS !== 'undefined' && ST_DEFAULTS && !v71Own(ST_DEFAULTS, 'v71real')) ST_DEFAULTS.v71real = [];
function v71RealRec() {
  if (typeof ST === 'undefined' || !ST) return [];
  if (!Array.isArray(ST.v71real)) ST.v71real = [];
  return ST.v71real;
}
function v71RealKeep(r) {
  var list = v71RealRec();
  list.push({ d: (typeof today === 'function') ? today() : new Date().toISOString().slice(0, 10), colour: r.colour, answers: r.answers });
  if (list.length > V71_REAL_KEEP) ST.v71real = list.slice(-V71_REAL_KEEP);
  try { if (typeof stSave === 'function') stSave(); } catch (e) { }
  return v71RealRec().length;
}
if (typeof mergeStats === 'function') {
  var _v71MergeStats = mergeStats;
  mergeStats = function (inc) {
    var out = _v71MergeStats.apply(this, arguments);
    try {
      var b = v71List(inc && inc.stats && inc.stats.v71real).filter(function (x) { return x && typeof x === 'object' && typeof x.d === 'string'; });
      if (out == null && b.length) {
        var seen = {};
        ST.v71real = v71RealRec().concat(b).filter(function (x) { var k = JSON.stringify(x); if (seen[k]) return false; seen[k] = 1; return true; })
          .sort(function (x, y) { return x.d < y.d ? -1 : (x.d > y.d ? 1 : 0); }).slice(-V71_REAL_KEEP);
        if (typeof stSave === 'function') stSave();
      }
    } catch (e) { }
    return out;
  };
}
function v71RealHtml(r) {
  var cw = v71W(r.colour === 'red' ? 'red' : 'white');
  var gl = { answers: r.answers, choices: [], marked: r.kept ? { lines: [] } : null };
  var parts = (typeof v53SheetLines === 'function') ? v53SheetLines(r.colour) : [];
  var html = '<div class="v71-real" id="v71-real" data-colour="' + v71Esc(r.colour) + '"><h4 class="v71-h4">' + v71Esc(v71W('rH')) + '</h4><p class="v32-line">' + v71Esc(v71W('rLead', { colour: cw })) + '</p><form class="v53-sheet" action="#" novalidate>';
  parts.forEach(function (p) {
    if (p.id === 'sell') return;
    html += '<fieldset class="v53-part"><legend>' + v71Esc(p.title) + '</legend>';
    p.lines.forEach(function (l) {
      if (l.kind === 'why') return;
      if (l.kind === 'grape') {
        html += '<div class="v53-line v53-textline"><label class="v53-label" for="v71-r-grape">' + v71Esc(v71W('rGrape')) + '</label><input type="text" id="v71-r-grape" data-k="grape" value="' + v71Esc(v71Str(r.answers.grape)) + '" placeholder="' + v71Esc(v71W('rGrapeHint')) + '" autocomplete="off"' + (r.kept ? ' disabled' : '') + '></div>';
        return;
      }
      try { html += (typeof v53LineHtml === 'function') ? v53LineHtml(l, gl, null, null) : ''; } catch (e) { }
    });
    html += '</fieldset>';
  });
  html += '</form>';
  if (r.kept) html += '<p class="v32-line" id="v71-rkept">' + v71Esc(v71W('rKept', { n: r.kept })) + '</p><div class="v28-btnrow"><button type="button" class="btn ghost" data-v71="rclose">' + v71Esc(v71W('rClose')) + '</button></div>';
  else html += '<div class="v28-btnrow"><button type="button" class="btn gold" data-v71="rkeep" id="v71-rkeep">' + v71Esc(v71W('rKeep')) + '</button></div>';
  return html + '</div>';
}
function v71DrawPanel() {
  var doc = v71Doc();
  var box = doc ? doc.getElementById('v71-panel') : null;
  if (!box) return;
  var html = '';
  if (V71.panel === 'deduce' && V71.deduce) html = v71DeduceHtml(V71.deduce);
  if (V71.panel === 'real' && V71.real) html = v71RealHtml(V71.real);
  box.innerHTML = html;
}
function v71Take(e) {
  var t = e && e.target;
  if (!t || typeof t.closest !== 'function') return;
  if (t.closest('#v71-deduce') && t.getAttribute('data-v71k') === 'pick' && V71.deduce && !V71.deduce.marked) {
    var picks = [];
    Array.prototype.forEach.call(t.closest('#v71-deduce').querySelectorAll('input[data-v71k="pick"]'), function (n) { if (n.checked) picks.push(String(n.value)); });
    V71.deduce.picks = picks;
    return;
  }
  var real = t.closest('#v71-real');
  if (!real || !V71.real || V71.real.kept) return;
  var k = t.getAttribute('data-k');
  if (!k) return;
  if (t.type === 'radio') { if (t.checked) V71.real.answers[k] = String(t.value || ''); return; }
  if (t.type === 'checkbox') {
    var ps = [];
    Array.prototype.forEach.call(real.querySelectorAll('input[type="checkbox"][data-k="' + k + '"]'), function (n) { if (n.checked) ps.push(String(n.value || '')); });
    if (ps.length > 2) { t.checked = false; ps = ps.filter(function (p) { return p !== String(t.value || ''); }); }
    V71.real.answers[k] = ps;
    return;
  }
  V71.real.answers[k] = String(t.value || '');
}

/* =========== after each draw =========== */

function v71Result(root) {
  var gl = (typeof v53CurGlass === 'function') ? v53CurGlass() : null;
  var verdict = root.querySelector('#v53-verdict');
  if (!gl || !gl.marked || !verdict || root.querySelector('#v71-brennans') || root.querySelector('#v71-sep')) return;
  var at = verdict;
  if (!gl.marked.grapeOk) {
    var sep = v71SepHtml(gl);
    if (sep) { var n = v71Frag(sep); at.parentNode.insertBefore(n, at.nextSibling); at = n; }
  }
  var b = v71BrennansHtml(gl.grape);
  if (b) at.parentNode.insertBefore(v71Frag(b), at.nextSibling);
}
function v71Run(root) {
  var tg = S._v53tg;
  if (!tg || tg.v71 !== 'test') return;
  var clock = root.querySelector('#v53-clock');
  if (clock) clock.hidden = true;
  var hd = root.querySelector('.viewhead .v32-h'), sub = root.querySelector('.viewhead .sub');
  if (hd) hd.textContent = v71W('ltH');
  if (sub) sub.textContent = v71W('ltSub');
  if (tg.idx < v71List(tg.deck).length) return;
  var again = root.querySelector('#v53-gagain');
  var row = again ? again.parentNode : null;
  Array.prototype.forEach.call(root.querySelectorAll('#v53-verdict p'), function (p, i) { if (i > 0) p.hidden = true; });
  if (row && !root.querySelector('#v71-ltnext')) {
    Array.prototype.forEach.call(row.children, function (c) { c.hidden = true; });
    row.appendChild(v71Frag('<button type="button" class="btn gold" data-v71="ltnext" id="v71-ltnext">' + v71Esc(v71W('ltNext')) + '</button>'));
  }
}
function v71AfterDraw() {
  var doc = v71Doc();
  var root = doc ? doc.getElementById('view') : null;
  if (!root || typeof S === 'undefined' || !S) return;
  var view = S.view;
  if (view === 'grapes') { try { v71Grapes(root); } catch (e) { } }
  if (view === 'cms') { try { v71Cms(root); } catch (e) { } }
  if (view === 'griddrill' || view === 'courttasting') { try { v71Result(root); } catch (e) { } }
  if (view === 'courttasting') { try { v71Run(root); } catch (e) { } }
}
if (typeof render === 'function') {
  var _v71Render = render;
  render = function () {
    var out = _v71Render.apply(this, arguments);
    try { v71AfterDraw(); } catch (e) { }
    return out;
  };
}

/* =========== the taps =========== */

function v71Click(ev) {
  var t = ev && ev.target;
  var node = t && t.closest ? t.closest('[data-v71]') : null;
  if (!node || node.disabled) return;
  var act = node.getAttribute('data-v71');
  ev.preventDefault();
  if (act === 'hub') { V71.jump = true; if (typeof v32Go === 'function') v32Go({ view: 'grapes', arg: '' }, 'push'); return; }
  if (act === 'warm') { S._fin = null; S._v25lt = null; if (typeof V25_GO !== 'undefined' && V25_GO && typeof V25_GO.grid === 'function') V25_GO.grid(); else if (typeof gridStart === 'function') gridStart(6); return; }
  if (act === 'recall') { v71Recall(''); return; }
  if (act === 'blind') { v71Blind(node.getAttribute('data-colour') || 'white'); return; }
  if (act === 'deduce') { V71.deduce = v71DeduceNew(); V71.panel = 'deduce'; v71DrawPanel(); return; }
  if (act === 'dmark') { if (V71.deduce) V71.deduce.marked = true; v71DrawPanel(); return; }
  if (act === 'real') { V71.real = { colour: node.getAttribute('data-colour') === 'red' ? 'red' : 'white', answers: {}, kept: 0 }; V71.panel = 'real'; v71DrawPanel(); return; }
  if (act === 'rkeep') { if (V71.real && !V71.real.kept) V71.real.kept = v71RealKeep(V71.real); v71DrawPanel(); return; }
  if (act === 'rclose') { V71.real = null; V71.panel = ''; v71DrawPanel(); return; }
  if (act === 'ltnext') { v71TestNext(); }
}
(function () {
  var doc = v71Doc();
  if (!doc || typeof doc.addEventListener !== 'function') return;
  try { doc.addEventListener('click', v71Click, true); doc.addEventListener('change', v71Take, true); doc.addEventListener('input', v71Take, true); } catch (e) { }
})();

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v71-style'); if (had && had.id === 'v71-style') return; }
  var css = document.createElement('style');
  css.id = 'v71-style';
  css.textContent = [
    '.wrap .v71-hub{margin:12px 0}',
    '.wrap .v71-rounds{list-style:none;padding:0;margin:8px 0}',
    '.wrap .v71-round{display:grid;gap:2px;padding:10px 0;border-top:1px solid var(--line)}',
    '.wrap .v71-rname{font-weight:600}',
    '.wrap .v71-rline{color:var(--parch2)}',
    '.wrap .v71-btns{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}',
    '.wrap .v71-btns .btn,.wrap .v71-panel .btn{min-height:44px}',
    '.wrap .v71-h4{margin:12px 0 4px}',
    '.wrap .v71-picks{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}',
    '.wrap .v71-struct,.wrap .v71-seplist{margin:4px 0 8px;padding-left:20px}',
    '.wrap .v71-sep,.wrap .v71-brennans{border:1px solid var(--line);border-radius:8px;padding:6px 12px;margin:12px 0}',
    '.wrap .v71-say{font-style:italic}',
    '.wrap details.v71-older{border:1px solid var(--line);border-radius:8px;padding:6px 10px;margin:0 0 14px}',
    '.wrap details.v71-older > summary{cursor:pointer;min-height:44px}',
    '.wrap .v71-door{margin:0 0 14px}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
