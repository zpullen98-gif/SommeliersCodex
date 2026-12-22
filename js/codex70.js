/* ================== CODEX LXX: THE SYLLABUS AND THE SITTING CARD ==================

   The review's wave 5, its first two rows. The Court's syllabus as one
   generated data file, js/data-syllabus.js (CODEX_SYLLABUS, built by
   .scripts/build-syllabus.cjs), a subject page read as a step, and the
   sitting card on CMS with one line on Home. Loaded after codex69.js and
   before boot.js, its data file just before it. It edits no earlier layer
   and no data file; every wrapper is typeof guarded and outermost, and the
   layer declares with var and function only. Every string it shows lives in
   V70_WORDS (read by v70W); its CSS lives in its own v70-style element.
   It works on the drawn page after each render, as codex69 does. Nothing
   the old CMS tab or Home says is taken off: a card the new one replaces is
   folded or hidden.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. THE SYLLABUS: the guide's 44 subjects and the four threads that hold
      the Village questions no subject maps (Service and the sale, Producers
      and vintages, Ladders and labels, and Beyond the guide, shown apart and
      never counted), each naming its questions, cards, chapters and
      producers by id. A thread is studied at Village, the level never moved.
   2. THE SUBJECT AS A STEP (#v70-step): up to six parts, each ticked from
      the records the device already holds (the cards learnt, the chapter
      and the producers opened, the regions read, the Village and the Court
      questions held), and one Study button that deals the first part not
      yet ticked. codex53's chips are hidden; its drill, its actions and its
      flash fold under More ways to study; its readiness section is hidden.
   3. THE CARDS: every Certified cell under its old id, every Introductory
      row with no Certified cell under a new id (cms:{subject}/i{row}); a
      cell that ends in a directive splits, the first half keeping its id.
   4. THE SITTING CARD (#v70-sit) on CMS: three bars against 60 per cent and
      a state each of four (Not begun, Too little to read, Below 60 per cent,
      At 60 per cent or over), the weakest named. No date, no countdown, and
      nothing says ready (the owner's ruling). Theory is the share of the
      distinct Certified questions held (answered right twice running at
      Village), each question once, beside the last Village mocks; Tasting
      the last 12 blind glasses with the whole examinable list offered;
      Service the last five runs marked on four heads. A Régionale answer, a
      six choice glass or a house drill never counts toward a bar. The old
      readiness figure sits beneath, folded, for this edition.
   5. HOME: one line (#v70-home), the three states and the weakest, that
      opens CMS. The stored level is never moved. */

var V70_WORDS = {
  sitH: 'The sitting',
  sitLine: 'The Certified examination: three sections, each against 60 per cent.',
  theory: 'Theory',
  tasting: 'Tasting',
  service: 'Service',
  stNone: 'Not begun',
  stThin: 'Too little to read',
  stBelow: 'Below 60 per cent',
  stAt: 'At 60 per cent or over',
  theoryFig: '{m} of {n} distinct Certified questions held ({p} per cent)',
  theoryWhat: 'Held is answered right twice running at Village. Each question counts once.',
  mocks: 'The last Village mocks: {list}.',
  mockOne: '{c} of {n}',
  noMock: 'No Village mock yet.',
  tastingFig: '{m} of the last {n} blind glasses named ({p} per cent)',
  tastingThin: '{n} of 12 blind glasses poured with the whole list offered',
  tastingWhat: 'A glass counts when it is poured blind with every grape of its colour on the list offered. A six choice glass is practice.',
  serviceFig: 'The last {n} runs, {p} per cent on four heads',
  serviceThin: '{n} of 5 runs marked on four heads',
  serviceWhat: 'Four heads a run: the sale, the knowledge, the task at the table and the welcome. A house drill is practice.',
  weakest: 'The weakest: {bar}, {state}.',
  oldH: 'The old readiness figure, for this edition',
  oldLine: 'Kept here for one edition; the sitting card above is the one figure.',
  homeName: 'The sitting',
  homeLine: 'Theory {t}, Tasting {g}, Service {s}. The weakest: {bar}.',
  threadsH: 'Beyond the subjects',
  threadsLine: 'The Village questions no subject of the guide maps, in three threads.',
  apartH: 'Shown apart',
  apartLine: 'Beyond the guide: not in the Court\'s guide, never counted in the Theory bar.',
  threadRow: '{n} questions, {m} held',
  threadDrill: '{name}: Village',
  stepH: 'This subject as a step',
  stepLine: '{d} of {n} parts done.',
  done: 'Done',
  todo: 'To do',
  pCards: 'The Court\'s rows as cards',
  pCardsLine: '{m} of {n} learnt',
  pChapter: 'The chapter',
  pChapterLine: '{name}',
  pRegions: 'The regions',
  pRegionsLine: '{m} of {n} read',
  pVillage: 'The Village questions',
  pCourt: 'The Court\'s questions',
  pHeld: '{m} of {n} held',
  pProducers: 'The producers the Court names',
  pProducersLine: '{n}, each a door to its page',
  pProducersFold: 'The {n} producers',
  study: 'Study',
  studyAgain: 'Study again',
  moreStudy: 'More ways to study',
  drillLine: 'The drill deals this subject’s Village questions and the Court’s. The cards hold the Court’s cells and the Introductory rows.',
  introLabel: '{name}, the Introductory course',
  noThread: 'No questions are in that thread on this device.'
};
function v70W(key, vars) {
  var s = Object.prototype.hasOwnProperty.call(V70_WORDS, key) ? V70_WORDS[key] : '';
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v70Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v70Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v70Obj(o) { return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; }
function v70List(a) { return Array.isArray(a) ? a : []; }
function v70Doc() { try { return (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') ? document : null; } catch (e) { return null; } }
function v70N(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function v70Pct(m, n) { return n ? Math.round(100 * m / n) : 0; }
function v70Day() { try { return (typeof today === 'function') ? today() : new Date().toISOString().slice(0, 10); } catch (e) { return ''; } }
function v70Syl() { return (typeof CODEX_SYLLABUS !== 'undefined' && CODEX_SYLLABUS && Array.isArray(CODEX_SYLLABUS.subjects)) ? CODEX_SYLLABUS : null; }
function v70SubjectData(id) {
  var y = v70Syl();
  if (!y) return null;
  for (var i = 0; i < y.subjects.length; i++) if (y.subjects[i] && y.subjects[i].id === id) return y.subjects[i];
  return null;
}
function v70Save() { try { if (typeof stSave === 'function') stSave(); } catch (e) { } }

/* =========== the sitting's record, ST.sit, in the main record =========== */

/* { mocks: [{d, n, c}], glasses: [{d, ok, all, colour}], service: [{d, h: [four marks, 0 or 1]}],
     read: { chapter: {subject: day}, producers: {subject: day} } } */
var V70_KEEP = { mocks: 5, glasses: 30, service: 10 };
if (typeof ST_DEFAULTS !== 'undefined' && ST_DEFAULTS && !v70Own(ST_DEFAULTS, 'sit')) ST_DEFAULTS.sit = {};
function v70Sit() {
  if (typeof ST === 'undefined' || !ST) return { mocks: [], glasses: [], service: [], read: { chapter: {}, producers: {} } };
  var s = ST.sit = v70Obj(ST.sit);
  ['mocks', 'glasses', 'service'].forEach(function (k) { if (!Array.isArray(s[k])) s[k] = []; });
  s.read = v70Obj(s.read);
  s.read.chapter = v70Obj(s.read.chapter);
  s.read.producers = v70Obj(s.read.producers);
  return s;
}
function v70Push(kind, row) {
  var s = v70Sit();
  s[kind].push(row);
  if (s[kind].length > V70_KEEP[kind]) s[kind] = s[kind].slice(-V70_KEEP[kind]);
  v70Save();
}
/* a service run marked on four heads; the service practical of the next edition writes it */
function v70ServiceRun(heads) {
  var h = v70List(heads).slice(0, 4).map(function (x) { return x ? 1 : 0; });
  if (h.length !== 4) return false;
  v70Push('service', { d: v70Day(), h: h });
  return true;
}
function v70MarkRead(part, sid) {
  if (!sid) return;
  var s = v70Sit();
  if (!s.read[part] || s.read[part][sid]) return;
  s.read[part][sid] = v70Day();
  v70Save();
}
/* the backup carries ST.sit: an import adds the rows this device lacks */
if (typeof mergeStats === 'function') {
  var _v70MergeStats = mergeStats;
  mergeStats = function (inc) {
    var out = _v70MergeStats.apply(this, arguments);
    try {
      var b = v70Obj(inc && inc.stats && inc.stats.sit);
      if (out == null && Object.keys(b).length) {
        var s = v70Sit();
        ['mocks', 'glasses', 'service'].forEach(function (k) {
          var seen = {};
          s[k] = s[k].concat(v70List(b[k]).filter(function (r) { return r && typeof r === 'object' && typeof r.d === 'string'; })).filter(function (r) {
            var key = JSON.stringify(r); if (seen[key]) return false; seen[key] = 1; return true;
          }).sort(function (x, y) { return x.d < y.d ? -1 : (x.d > y.d ? 1 : 0); }).slice(-V70_KEEP[k]);
        });
        ['chapter', 'producers'].forEach(function (k) {
          var r = v70Obj(v70Obj(b.read)[k]);
          Object.keys(r).forEach(function (id) { if (typeof r[id] === 'string' && !s.read[k][id]) s.read[k][id] = r[id].slice(0, 10); });
        });
        v70Save();
      }
    } catch (e) { }
    return out;
  };
}
/* a Village mock of five answers or more is kept for the Theory bar's side */
if (typeof finish === 'function') {
  var _v70Finish = finish;
  finish = function () {
    var row = null;
    try {
      var n = (S && Array.isArray(S.results)) ? S.results.length : 0;
      if (S && S.mode === 'mock' && typeof activeLevel !== 'undefined' && activeLevel === 'certified' && n >= 5) row = { d: v70Day(), n: n, c: Number(S.correct) || 0 };
    } catch (e) { row = null; }
    var out = _v70Finish.apply(this, arguments);
    if (row) { try { v70Push('mocks', row); } catch (e) { } }
    return out;
  };
}
/* a blind glass on the Court's grid, kept with whether the whole list of its colour was offered */
function v70ListOf(colour) {
  try { return (typeof v53TastingList === 'function') ? v53TastingList().filter(function (g) { return g.colour === colour; }).length : 0; } catch (e) { return 0; }
}
if (typeof v53CourtGridNote === 'function') {
  var _v70GridNote = v53CourtGridNote;
  v53CourtGridNote = function (slug, lines, glass) {
    var out = _v70GridNote.apply(this, arguments);
    try {
      var gl = (typeof v53CurGlass === 'function') ? v53CurGlass() : null;
      if (glass && gl && !gl.named) {
        var want = v70ListOf(gl.colour);
        var all = want > 0 && v70List(gl.choices).length >= want;
        v70Push('glasses', { d: v70Day(), ok: glass.grapeOk ? 1 : 0, all: all ? 1 : 0, colour: gl.colour === 'red' ? 'red' : 'white' });
      }
    } catch (e) { }
    return out;
  };
}

/* =========== the three bars =========== */

/* held: answered right twice running at Village, the bare key alone (a Régionale answer is intro| and never counts) */
function v70Held(id) {
  try { var r = (typeof ST !== 'undefined' && ST && ST.q) ? ST.q[id] : null; return !!(r && Number(r.s) >= 2); } catch (e) { return false; }
}
function v70Seen(id) {
  try { var r = (typeof ST !== 'undefined' && ST && ST.q) ? ST.q[id] : null; return !!(r && (Number(r.c) + Number(r.w)) > 0); } catch (e) { return false; }
}
/* every distinct Certified question once: the subjects' Village and Court questions and the counted threads */
function v70TheoryIds() {
  var y = v70Syl();
  if (!y) return [];
  var seen = {}, out = [];
  var add = function (id) { if (typeof id !== 'string' || !id) return; if (v70Own(seen, id)) return; seen[id] = 1; out.push(id); };
  y.subjects.forEach(function (s) { v70List(s.questions).forEach(add); v70List(s.court).forEach(add); });
  v70List(y.threads).forEach(function (t) { if (!t.apart) v70List(t.questions).forEach(add); });
  return out;
}
function v70State(evidence, need, share) {
  if (!evidence) return 'none';
  if (evidence < need) return 'thin';
  return share >= 60 ? 'at' : 'below';
}
var V70_STATES = ['none', 'thin', 'below', 'at'];
function v70StateWord(st) { return v70W({ none: 'stNone', thin: 'stThin', below: 'stBelow', at: 'stAt' }[st] || 'stNone'); }
function v70Theory() {
  var ids = v70TheoryIds(), m = 0, seen = 0;
  ids.forEach(function (id) { if (v70Held(id)) m++; if (v70Seen(id)) seen++; });
  var p = v70Pct(m, ids.length);
  return { key: 'theory', m: m, n: ids.length, seen: seen, p: p, state: v70State(seen, 100, p), mocks: v70Sit().mocks.slice(-3) };
}
function v70Tasting() {
  var counted = v70Sit().glasses.filter(function (g) { return g && g.all === 1; }).slice(-12);
  var m = counted.filter(function (g) { return g.ok === 1; }).length;
  var p = v70Pct(m, counted.length);
  return { key: 'tasting', m: m, n: counted.length, p: p, state: v70State(counted.length, 12, p) };
}
function v70Service() {
  var runs = v70List(v70Sit().service);
  var last = runs.filter(function (r) { return r && Array.isArray(r.h) && r.h.length === 4; }).slice(-5);
  var got = 0;
  last.forEach(function (r) { r.h.forEach(function (x) { if (x) got++; }); });
  var p = v70Pct(got, last.length * 4);
  return { key: 'service', n: last.length, p: p, state: v70State(last.length, 5, p) };
}
function v70Bars() { return [v70Theory(), v70Tasting(), v70Service()]; }
function v70Weakest(bars) {
  var w = null;
  bars.forEach(function (b) {
    if (!w) { w = b; return; }
    var a = V70_STATES.indexOf(b.state), c = V70_STATES.indexOf(w.state);
    if (a < c || (a === c && b.p < w.p)) w = b;
  });
  return w;
}

/* =========== the sitting card and Home's line =========== */

function v70BarFig(b) {
  if (b.key === 'theory') return v70W('theoryFig', { m: v70N(b.m), n: v70N(b.n), p: b.p });
  if (b.key === 'tasting') return b.state === 'none' || b.state === 'thin' ? v70W('tastingThin', { n: b.n }) : v70W('tastingFig', { m: b.m, n: b.n, p: b.p });
  return b.state === 'none' || b.state === 'thin' ? v70W('serviceThin', { n: b.n }) : v70W('serviceFig', { n: b.n, p: b.p });
}
function v70BarHtml(b) {
  var side = '';
  if (b.key === 'theory') {
    side = b.mocks.length ? v70W('mocks', { list: b.mocks.map(function (x) { return v70W('mockOne', { c: x.c, n: x.n }); }).join(', ') }) : v70W('noMock');
    side = '<p class="v70-side">' + v70Esc(side) + '</p><p class="v70-what">' + v70Esc(v70W('theoryWhat')) + '</p>';
  } else side = '<p class="v70-what">' + v70Esc(v70W(b.key + 'What')) + '</p>';
  return '<div class="v70-bar" data-bar="' + b.key + '" data-state="' + b.state + '">'
    + '<p class="v70-barname"><span>' + v70Esc(v70W(b.key)) + '</span><span class="v70-state">' + v70Esc(v70StateWord(b.state)) + '</span></p>'
    + '<div class="v70-meter" role="img" aria-label="' + v70Esc(v70W(b.key) + ', ' + b.p + ' per cent against 60') + '"><span class="v70-fill" style="width:' + Math.max(0, Math.min(100, b.p)) + '%"></span><span class="v70-mark"></span></div>'
    + '<p class="v70-fig">' + v70Esc(v70BarFig(b)) + '</p>' + side + '</div>';
}
function v70SitHtml() {
  var bars = v70Bars(), w = v70Weakest(bars);
  return '<section class="card v70-sit" id="v70-sit" aria-labelledby="v70-sit-h"><h3 id="v70-sit-h" class="secgroup">' + v70Esc(v70W('sitH')) + '</h3>'
    + '<p class="v32-line">' + v70Esc(v70W('sitLine')) + '</p>' + bars.map(v70BarHtml).join('')
    + '<p class="v70-weak" id="v70-weak">' + v70Esc(v70W('weakest', { bar: v70W(w.key), state: v70StateWord(w.state).toLowerCase() })) + '</p></section>';
}
function v70HomeHtml() {
  var bars = v70Bars(), w = v70Weakest(bars);
  var line = v70W('homeLine', { t: v70StateWord(bars[0].state).toLowerCase(), g: v70StateWord(bars[1].state).toLowerCase(), s: v70StateWord(bars[2].state).toLowerCase(), bar: v70W(w.key) });
  return '<ul class="v25rows v32rows v70-home" id="v70-home"><li><button type="button" class="v25row" data-v70="sitting"><span class="v25row-name">' + v70Esc(v70W('homeName')) + '</span><span class="v25row-line">' + v70Esc(line) + '</span></button></li></ul>';
}
function v70Frag(html) {
  var doc = v70Doc();
  var box = doc.createElement('div');
  box.innerHTML = html;
  return box.firstElementChild;
}
function v70CmsRoot(root) {
  if (root.querySelector('#v70-sit')) return;
  var head = root.querySelector('.viewhead');
  var card = v70Frag(v70SitHtml());
  if (head && head.parentNode) head.parentNode.insertBefore(card, head.nextSibling); else root.insertBefore(card, root.firstChild);
  /* the old figure beneath, folded */
  var old = root.querySelector('.v53-cms .v32-group button[data-go="cmsready"]');
  var li = old ? old.closest('li') : null;
  if (li) {
    var d = v70Frag('<details class="v70-old" id="v70-old"><summary>' + v70Esc(v70W('oldH')) + '</summary><p class="v32-line">' + v70Esc(v70W('oldLine')) + '</p><ul class="v25rows v32rows"></ul></details>');
    d.querySelector('ul').appendChild(li);
    card.parentNode.insertBefore(d, card.nextSibling);
  }
  /* the threads, after the subjects */
  var y = v70Syl();
  if (!y) return;
  var page = root.querySelector('.v53-cms') || root;
  var rows = function (list) {
    return list.map(function (t) {
      var m = v70List(t.questions).filter(v70Held).length;
      return '<li><button type="button" class="v25row" data-v70="thread" data-thread="' + v70Esc(t.key) + '"><span class="v25row-name">' + v70Esc(t.name) + '</span><span class="v25row-line">' + v70Esc(v70W('threadRow', { n: v70List(t.questions).length, m: m })) + '</span></button></li>';
    }).join('');
  };
  var counted = v70List(y.threads).filter(function (t) { return !t.apart; }), apart = v70List(y.threads).filter(function (t) { return t.apart; });
  page.appendChild(v70Frag('<section class="v32-group v70-threads" id="v70-threads"><h3 class="secgroup v32-gh">' + v70Esc(v70W('threadsH')) + '</h3><p class="v32-line">' + v70Esc(v70W('threadsLine')) + '</p><ul class="v25rows v32rows">' + rows(counted) + '</ul></section>'));
  if (apart.length) page.appendChild(v70Frag('<section class="v32-group v70-apart" id="v70-apart"><h3 class="secgroup v32-gh">' + v70Esc(v70W('apartH')) + '</h3><p class="v32-line">' + v70Esc(v70W('apartLine')) + '</p><ul class="v25rows v32rows">' + rows(apart) + '</ul></section>'));
}
function v70Home(root) {
  if (root.querySelector('#v70-home')) return;
  var today = root.querySelector('section.v62-today');
  var line = v70Frag(v70HomeHtml());
  if (today && today.parentNode) today.parentNode.insertBefore(line, today.nextSibling); else root.appendChild(line);
}

/* =========== the subject as a step =========== */

function v70Questions(ids) { var m = 0; ids.forEach(function (id) { if (v70Held(id)) m++; }); return m; }
function v70RegionsRead() {
  try { return (typeof v39Rec === 'function' && typeof V39_READ_BASE !== 'undefined') ? v39Rec(V39_READ_BASE) : {}; } catch (e) { return {}; }
}
function v70Parts(sid) {
  var d = v70SubjectData(sid);
  if (!d) return [];
  var sit = v70Sit(), out = [];
  var cards = v70List(d.cards).map(function (c) { return c[0]; });
  if (cards.length) { var g = v32Prog(cards).got; out.push({ key: 'cards', name: v70W('pCards'), line: v70W('pCardsLine', { m: g, n: cards.length }), done: g >= cards.length }); }
  var ch = v70List(v70Obj(d.chapters).certified);
  if (ch.length) out.push({ key: 'chapter', name: v70W('pChapter'), line: v70W('pChapterLine', { name: ch.join(', ') }), done: !!sit.read.chapter[sid] });
  var regs = v70List(d.regions);
  if (regs.length) { var rr = v70RegionsRead(), rn = regs.filter(function (r) { return !!rr[r]; }).length; out.push({ key: 'regions', name: v70W('pRegions'), line: v70W('pRegionsLine', { m: rn, n: regs.length }), done: rn >= regs.length }); }
  var vq = v70List(d.questions);
  if (vq.length) { var vm = v70Questions(vq); out.push({ key: 'village', name: v70W('pVillage'), line: v70W('pHeld', { m: vm, n: vq.length }), done: vm >= vq.length }); }
  var cq = v70List(d.court);
  if (cq.length) { var cm = v70Questions(cq); out.push({ key: 'court', name: v70W('pCourt'), line: v70W('pHeld', { m: cm, n: cq.length }), done: cm >= cq.length }); }
  var pr = v70List(d.producers);
  if (pr.length) out.push({ key: 'producers', name: v70W('pProducers'), line: v70W('pProducersLine', { n: pr.length }), done: !!sit.read.producers[sid] });
  return out.slice(0, 6);
}
function v70KeyName(key) {
  try { var J = CODEX_JOIN; for (var i = 0; i < J.keys.length; i++) if (J.keys[i][0] === key) return J.keys[i][1]; } catch (e) { }
  return '';
}
function v70StepHtml(sid) {
  var parts = v70Parts(sid), d = v70SubjectData(sid);
  if (!parts.length) return '';
  var done = parts.filter(function (p) { return p.done; }).length;
  var next = null;
  parts.some(function (p) { if (!p.done) { next = p; return true; } return false; });
  var html = '<section class="card v70-step" id="v70-step" data-subject="' + v70Esc(sid) + '"><h3 class="secgroup">' + v70Esc(v70W('stepH')) + '</h3>'
    + '<p class="v32-line">' + v70Esc(v70W('stepLine', { d: done, n: parts.length })) + '</p><ol class="v70-parts">';
  parts.forEach(function (p) {
    html += '<li class="v70-part" data-part="' + p.key + '" data-done="' + (p.done ? '1' : '0') + '"><span class="v70-tick" aria-hidden="true"></span>'
      + '<span class="v70-pname">' + v70Esc(p.name) + '</span><span class="v70-pline">' + v70Esc(p.line) + '</span>'
      + '<span class="v70-pword">' + v70Esc(v70W(p.done ? 'done' : 'todo')) + '</span>';
    if (p.key === 'producers') {
      html += '<details class="v70-prodfold"><summary>' + v70Esc(v70W('pProducersFold', { n: v70List(d.producers).length })) + '</summary><ul class="v70-prod">' + v70List(d.producers).map(function (x) {
        var nm = v70KeyName(x[1]) || x[0];
        return '<li><button type="button" class="btn small ghost" data-v70="producer" data-key="' + v70Esc(x[1]) + '">' + v70Esc(nm) + '</button></li>';
      }).join('') + '</ul></details>';
    }
    html += '</li>';
  });
  html += '</ol><div class="v28-btnrow"><button type="button" class="btn gold" id="v70-study" data-v70="study" data-part="' + v70Esc(next ? next.key : 'village') + '">' + v70Esc(v70W(next ? 'study' : 'studyAgain')) + '</button></div></section>';
  return html;
}
function v70SubjectPage(root, sid) {
  var page = root.querySelector('.v53-subject');
  if (!page || page.querySelector('#v70-step')) return;
  var html = v70StepHtml(sid);
  if (!html) return;
  var step = v70Frag(html);
  var head = page.querySelector('.viewhead');
  if (head && head.parentNode === page) page.insertBefore(step, head.nextSibling); else page.insertBefore(step, page.firstChild);
  var nav = page.querySelector('.v53-steps');
  if (nav) { nav.hidden = true; nav.style.display = 'none'; }
  var ready = page.querySelector('#v53-sec-ready');
  if (ready) ready.hidden = true;
  /* the old study doors fold under one door */
  var more = v70Frag('<details class="v70-more" id="v70-more"><summary>' + v70Esc(v70W('moreStudy')) + '</summary><div class="v70-morebody"></div></details>');
  var body = more.querySelector('.v70-morebody');
  var drill = page.querySelector('#v53-sec-drill');
  if (drill) {
    /* codex53's lines no longer hold true of the deck or the drill's level: hidden, one true line drawn */
    Array.prototype.forEach.call(drill.querySelectorAll('p'), function (x) { x.hidden = true; x.style.display = 'none'; });
    var ul = drill.querySelector('.v53-doors');
    var line = v70Frag('<p class="v32-line v70-drillline">' + v70Esc(v70W('drillLine')) + '</p>');
    if (ul && ul.parentNode) ul.parentNode.insertBefore(line, ul); else drill.appendChild(line);
    body.appendChild(drill);
  }
  var act = page.querySelector('#v53-act-drill');
  if (act) { var row = v70Frag('<div class="v28-btnrow"></div>'); row.appendChild(act); body.appendChild(row); }
  if (body.childNodes.length) step.parentNode.insertBefore(more, step.nextSibling);
}
/* only a chapter at the stored level opens from Study, so the level never moves */
function v70Chapter(page) {
  var btns = page ? page.querySelectorAll('#v53-sec-codex button[data-lv]') : [];
  var lv = (typeof activeLevel === 'string') ? activeLevel : '';
  for (var i = 0; i < btns.length; i++) if (lv && btns[i].getAttribute('data-lv') === lv) return btns[i];
  return null;
}
function v70Study(sid, part) {
  var doc = v70Doc(), d = v70SubjectData(sid);
  if (!d) return false;
  var page = doc ? doc.querySelector('.v53-subject') : null;
  if (part === 'cards') { if (typeof v32StartRun === 'function') return v32StartRun('cms:' + sid, { push: true }); return false; }
  if (part === 'chapter') {
    var b = v70Chapter(page);
    if (b) { v70MarkRead('chapter', sid); b.click(); return true; }
    var after = null, seen = false;
    v70Parts(sid).some(function (p) { if (p.key === 'chapter') { seen = true; return false; } if (seen && !p.done) { after = p.key; return true; } return false; });
    return v70Study(sid, after || 'village');
  }
  if (part === 'regions') {
    var rr = v70RegionsRead(), to = null;
    v70List(d.regions).some(function (r) { if (!rr[r]) { to = r; return true; } return false; });
    if (typeof v32Go === 'function') { v32Go({ view: 'region', arg: to || d.regions[0] }, 'push'); return true; }
    return false;
  }
  if (part === 'producers') {
    var fold = doc ? doc.querySelector('#v70-step .v70-prodfold') : null;
    if (fold) { fold.open = true; try { fold.scrollIntoView({ block: 'start' }); } catch (e) { } }
    return true;
  }
  if (typeof v53StartDrill === 'function') return v53StartDrill(sid, part === 'court' ? 'cms' : 'both');
  return false;
}

/* =========== a thread, studied at Village =========== */

function v70StartThread(key) {
  var y = v70Syl(), t = null;
  v70List(y && y.threads).some(function (x) { if (x.key === key) { t = x; return true; } return false; });
  var bank = [];
  try { bank = v70List(LEVELS.certified.bank); } catch (e) { bank = []; }
  var want = {};
  v70List(t && t.questions).forEach(function (id) { want[id] = 1; });
  var pool = bank.filter(function (q) { return q && v70Own(want, q.id); });
  if (!pool.length) { if (typeof toast === 'function') toast(v70W('noThread')); return false; }
  if (typeof stopTimer === 'function') stopTimer();
  S._fin = null; S._v25lt = null;
  S.mode = 'drill';
  S.section = v70W('threadDrill', { name: t.name });
  S._again = function () { v70StartThread(key); };
  S.pool = (typeof shuffle === 'function' ? shuffle(pool.slice()) : pool.slice()).slice(0, 20);
  S.idx = 0; S.correct = 0; S.results = [];
  try { if (typeof v63ExplicitKeys === 'function') v63ExplicitKeys(S.pool); } catch (e) { }
  if (typeof resetQ === 'function') resetQ();
  S.view = 'quiz';
  try { if (typeof V32 !== 'undefined' && V32) V32.pend = 'push'; } catch (e) { }
  render();
  return true;
}

/* =========== the cards of a subject =========== */

if (typeof v53RowCards === 'function') {
  var _v70RowCards = v53RowCards;
  v53RowCards = function (s) {
    var d = s ? v70SubjectData(s.id) : null;
    if (!d || !v70List(d.cards).length) return _v70RowCards.apply(this, arguments);
    var name = (s && s.name) || s.id;
    return v70List(d.cards).map(function (c) {
      return { id: c[0], kind: 'region', front: c[1], back: c[2], label: c[3] === 'i' ? v70W('introLabel', { name: name }) : name };
    }).filter(function (c) { return c.front && c.back; });
  };
}

/* =========== after each draw =========== */

function v70AfterDraw() {
  var doc = v70Doc();
  var root = doc ? doc.getElementById('view') : null;
  if (!root || typeof S === 'undefined' || !S) return;
  var view = S.view;
  if (view === 'cms') { try { v70CmsRoot(root); } catch (e) { } }
  if (view === 'cmssubject') { try { v70SubjectPage(root, (S && S._v53subject) || ''); } catch (e) { } }
  if (view === 'home') { try { v70Home(root); } catch (e) { } }
}
if (typeof render === 'function') {
  var _v70Render = render;
  render = function () {
    var out = _v70Render.apply(this, arguments);
    try { v70AfterDraw(); } catch (e) { }
    return out;
  };
}

/* =========== the taps =========== */

function v70Click(ev) {
  var t = ev && ev.target;
  var node = t && t.closest ? t.closest('[data-v70]') : null;
  if (!node || node.disabled) return;
  var act = node.getAttribute('data-v70');
  ev.preventDefault();
  if (act === 'sitting') { if (typeof v32Go === 'function') v32Go({ view: 'cms', arg: '' }, 'push'); return; }
  if (act === 'thread') { v70StartThread(node.getAttribute('data-thread') || ''); return; }
  if (act === 'producer') { var sec = node.closest('#v70-step'); if (sec) v70MarkRead('producers', sec.getAttribute('data-subject') || ''); if (typeof v67OpenKey === 'function') v67OpenKey(node.getAttribute('data-key') || ''); return; }
  if (act === 'study') { var st = node.closest('#v70-step'); if (st) v70Study(st.getAttribute('data-subject') || '', node.getAttribute('data-part') || ''); }
}
(function () {
  var doc = v70Doc();
  if (!doc || typeof doc.addEventListener !== 'function') return;
  try { doc.addEventListener('click', v70Click, true); } catch (e) { }
})();

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v70-style'); if (had && had.id === 'v70-style') return; }
  var css = document.createElement('style');
  css.id = 'v70-style';
  css.textContent = [
    '.wrap .v70-sit,.wrap .v70-step{margin:12px 0}',
    '.wrap .v70-bar{margin:12px 0 0}',
    '.wrap .v70-barname{display:flex;justify-content:space-between;gap:8px;margin:0;font-weight:600}',
    '.wrap .v70-state{font-weight:400;color:var(--gold-soft)}',
    '.wrap .v70-meter{position:relative;height:10px;border:1px solid var(--line);border-radius:6px;margin:6px 0;overflow:hidden}',
    '.wrap .v70-fill{position:absolute;left:0;top:0;bottom:0;background:var(--gold-soft)}',
    '.wrap .v70-mark{position:absolute;left:60%;top:-2px;bottom:-2px;border-left:2px solid var(--parch2)}',
    '.wrap .v70-fig,.wrap .v70-side,.wrap .v70-what{margin:2px 0}',
    '.wrap .v70-what{font-size:.9em;color:var(--parch2)}',
    '.wrap .v70-weak{margin:12px 0 0;font-weight:600}',
    '.wrap details.v70-old,.wrap details.v70-more{border:1px solid var(--line);border-radius:8px;padding:6px 10px;margin:0 0 14px}',
    '.wrap details.v70-old > summary,.wrap details.v70-more > summary{cursor:pointer;min-height:44px}',
    '.wrap .v70-parts{list-style:none;padding:0;margin:8px 0}',
    '.wrap .v70-part{display:grid;grid-template-columns:22px 1fr auto;gap:2px 8px;padding:8px 0;border-top:1px solid var(--line)}',
    '.wrap .v70-tick{grid-row:1 / span 2;width:16px;height:16px;border:2px solid var(--parch2);border-radius:4px;margin-top:2px}',
    '.wrap .v70-part[data-done="1"] .v70-tick{background:var(--gold-soft);border-color:var(--gold-soft)}',
    '.wrap .v70-pname{font-weight:600}',
    '.wrap .v70-pword{grid-row:1;grid-column:3;font-size:.9em;color:var(--parch2)}',
    '.wrap .v70-pline{grid-column:2 / span 2}',
    '.wrap .v70-prodfold{grid-column:2 / span 2}',
    '.wrap .v70-prodfold > summary{cursor:pointer;min-height:44px}',
    '.wrap .v70-prod{list-style:none;padding:0;margin:4px 0 0;display:flex;flex-wrap:wrap;gap:6px}',
    '.wrap .v70-prod .btn{min-height:44px}',
    '.wrap #v70-study{min-height:44px}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
