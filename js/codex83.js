/* ================== CODEX LXXXIII: THE GRAPE TIERS ==================

   The review's wave 7f. Loaded after codex82.js and before boot.js, with
   its data file js/data-grape-tiers.js (GRAPE_TIERS, built by
   .scripts/grape-tiers/build-grape-tiers.cjs from the research files of
   .scripts/grape-tiers/research) loaded just before it. It edits no
   earlier layer and no data body; every wrapper is typeof guarded and
   outermost, and the layer declares with var and function only. Every
   string it shows lives in V83_WORDS (read by v83W); its CSS lives in its
   own v83-style element.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. ON THE GRAPE PAGE, after codex68's structure card and in this order:
      Tiers (each rung's term and meaning, low rung first in the law's own
      order, its law where it has one, and where the grape's ladder exists
      a door to codex81's #/v/ladder/<id> carrying that ladder's own
      "n on our list", read from codex81 and never counted here), The
      ageing arc (young, developing, mature: the grape, not the bottle),
      What can go wrong (In the glass, then At service) and The blind tell
      (the Court's twenty alone, with the grid lines it rests on). Each is
      folded beneath its heading, and codex68's chips gain one chip for each
      section drawn, after Structure. A grape with nothing here draws none.
   2. TWO DRILLS on codex32's card screen: Which tier does this term name
      (gtr:t) and Which grape does this blind tell describe (gtr:b), a round
      of ten. A card whose front another card shares with a different
      answer is never dealt.
   3. FIND: the word tier, a rung's term (Spatlese, Gran Selezione) and the
      words blind tell reach the right grape's section, opened in place.

   THE STORE. A drill answer is recorded with statRecord under its gtr- card
   id; codex27's house key test is widened to the gtr- prefix, so no level,
   no Court bar and no sitting card counts it and no spaced review deals it
   (codex70's house drill rule). No wine of the list is drawn but through
   codex81's count, so no past wine is ever drawn, and the stored level is
   never moved. */

var V83_WORDS = {
  cTiers: 'Tiers',
  cArc: 'Ageing',
  cWrong: 'What can go wrong',
  cBlind: 'Blind tell',
  tiersH: 'Tiers',
  tiersLine: 'The terms a label uses for {name}, low rung first, in the law\'s own order.',
  noneLine: 'No tiers on the label',
  law: 'The law: {law}',
  ladderDoor: 'The ladder: {name}',
  ladderLine: 'Every rung, top first, with the rows of our list on each',
  arcH: 'The ageing arc',
  arcLine: 'The grape, not the bottle: how {name} tends to change with time in general terms.',
  young: 'Young',
  developing: 'Developing',
  mature: 'Mature',
  when: 'When: {when}',
  wrongH: 'What can go wrong',
  glassH: 'In the glass',
  serviceH: 'At service',
  commonH: 'Faults any wine can show',
  commonLine: 'Kept apart from the grape: these can strike any bottle.',
  blindH: 'The blind tell',
  blindLine: 'What a glass of {name} tends to show blind, two sentences read against the Court\'s grid.',
  gridH: 'From the Court\'s grid',
  gridWhy: 'The grid\'s reasoning: {line}',
  drillT: 'Which tier does this term name',
  drillTLine: 'A term from a label: its meaning',
  drillB: 'Which grape does this blind tell describe',
  drillBLine: 'Two sentences from the glass: the grape',
  drillLead: 'Practice: nothing here counts toward a level, a Court bar or the sitting.',
  eyebrow: '{deck}, question {k} of {n}',
  tQ: 'Which tier does this term name?',
  tSub: 'On a {name} label',
  bName: 'A blind tell',
  bQ: 'Which grape does this blind tell describe?',
  right: 'Right',
  wrong: 'Not this time',
  youSaid: 'You said: {pick}',
  itIs: 'It is {answer}.',
  termIs: '{term}, on a {name} label.',
  next: 'Next',
  another: 'Another round',
  none: 'Nothing to drill here yet.',
  findH: 'Grape tiers',
  findTiers: 'Tiers, {name}',
  findTerm: '{term}, a tier of {name}',
  findBlind: 'The blind tell, {name}',
  findDrill: 'A drill'
};
function v83W(key, vars) {
  var s = Object.prototype.hasOwnProperty.call(V83_WORDS, key) ? V83_WORDS[key] : '';
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v83Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v83Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v83List(a) { return Array.isArray(a) ? a : []; }
function v83Str(s) { return typeof s === 'string' ? s.trim() : ''; }
function v83Doc() { try { return (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') ? document : null; } catch (e) { return null; } }
function v83Fold(s) { var x = String(s || '').toLowerCase(); try { x = x.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { } return x.replace(/\u00df/g, 'ss').replace(/[\u2018\u2019'`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
function v83Data() { return (typeof GRAPE_TIERS !== 'undefined' && GRAPE_TIERS && typeof GRAPE_TIERS === 'object' && GRAPE_TIERS.grapes) ? GRAPE_TIERS : null; }
function v83Grape(slug) { var D = v83Data(); return D && v83Own(D.grapes, slug) ? D.grapes[slug] : null; }
function v83Blind(slug) { var D = v83Data(); return D && D.blind && v83Own(D.blind, slug) ? D.blind[slug] : null; }
function v83Order() { var D = v83Data(); return D ? v83List(D.order).filter(function (s) { return !!v83Grape(s); }) : []; }
function v83BlindOrder() { var D = v83Data(); return D && D.blind ? Object.keys(D.blind) : []; }
function v83Name(slug) {
  try { if (typeof v53GrapeFind === 'function') { var r = v53GrapeFind(slug); if (r && v83Str(r.name)) return v83Str(r.name); } } catch (e) { }
  try { if (typeof GRID_READS !== 'undefined' && GRID_READS && GRID_READS[slug] && GRID_READS[slug].name) return String(GRID_READS[slug].name); } catch (e) { }
  return String(slug || '').replace(/-/g, ' ');
}
function v83Colour(slug) { try { return (typeof GRID_READS !== 'undefined' && GRID_READS && GRID_READS[slug]) ? String(GRID_READS[slug].colour || '') : ''; } catch (e) { return ''; } }
/* the Court's rows said as words (codex68's own reading): "Medium +" is Medium plus */
function v83Court(s) { try { if (typeof v68Court === 'function') return v68Court(s); } catch (e) { } return String(s == null ? '' : s); }
/* a term without its gloss: "Premier Cru (first growth)" is Premier Cru */
function v83Term(t) { return v83Str(String(t || '').replace(/\s*\([^)]*\)\s*/g, ' ')); }

/* =========== 1. the sections =========== */

function v83Ladder(id) { try { return (id && typeof v81Ladder === 'function') ? v81Ladder(id) : null; } catch (e) { return null; } }
/* the ladder's own count, read from codex81 and never made here */
function v83LadderCount(l) { try { return (l && typeof v81Count === 'function') ? v81Count(l) : 0; } catch (e) { return 0; } }
function v83OnList(n) { try { if (typeof v81W === 'function') return v81W('onList', { n: n }); } catch (e) { } return ''; }
function v83Sec(id, head, body) {
  return '<details class="card v83-sec" id="' + id + '" data-v83-sec="' + id.replace(/^v83-/, '') + '"><summary class="v83-sum"><h3 class="secgroup" id="' + id + '-h">' + v83Esc(head) + '</h3></summary><div class="v83-body">' + body + '</div></details>';
}
function v83DrillRow(deck, name, line) {
  if (!v83Cards(deck).length) return '';
  return '<ul class="v25rows v32rows v83-drill"><li><button type="button" class="v25row" data-v83="deal" data-deck="' + deck + '"><span class="v25row-name">' + v83Esc(v83W(name)) + '</span><span class="v25row-line">' + v83Esc(v83W(line)) + '</span></button></li></ul>'
    + '<p class="v83-sub">' + v83Esc(v83W('drillLead')) + '</p>';
}
function v83TiersHtml(slug) {
  var g = v83Grape(slug), t = g && g.tiers;
  if (!t) return '';
  var name = v83Name(slug), body = '';
  if (v83Str(t.none)) {
    body += '<p class="v83-none"><b>' + v83Esc(v83W('noneLine')) + '</b></p><p class="v83-line">' + v83Esc(t.none) + '</p>';
  } else {
    var rungs = v83List(t.rungs);
    if (!rungs.length) return '';
    body += '<p class="v83-sub">' + v83Esc(v83W('tiersLine', { name: name })) + '</p><ol class="v83-rungs">';
    rungs.forEach(function (r, i) {
      body += '<li class="v83-rung" data-rung="' + i + '" data-term="' + v83Esc(r.term) + '"><p class="v83-term"><b>' + v83Esc(r.term) + '</b></p><p class="v83-line">' + v83Esc(r.means) + '</p>'
        + (v83Str(r.law) ? '<p class="v83-law">' + v83Esc(v83W('law', { law: r.law })) + '</p>' : '') + '</li>';
    });
    body += '</ol>';
    var l = v83Ladder(t.ladder);
    if (l) {
      var n = v83LadderCount(l);
      body += '<ul class="v25rows v32rows v83-ladder"><li><button type="button" class="v25row" data-v81="ladder" data-id="' + v83Esc(l.id) + '" id="v83-ladderdoor"><span class="v25row-name">' + v83Esc(v83W('ladderDoor', { name: l.name })) + '</span><span class="v25row-line">' + v83Esc(v83W('ladderLine'))
        + (n ? ' \u00b7 <span class="v83-on" data-n="' + n + '">' + v83Esc(v83OnList(n)) + '</span>' : '') + '</span></button></li></ul>';
    }
    body += v83DrillRow('gtr:t', 'drillT', 'drillTLine');
  }
  return v83Sec('v83-tiers', v83W('tiersH'), body);
}
var V83_STAGES = ['young', 'developing', 'mature'];
function v83ArcHtml(slug) {
  var g = v83Grape(slug), arc = v83List(g && g.arc);
  if (!arc.length) return '';
  var body = '<p class="v83-sub">' + v83Esc(v83W('arcLine', { name: v83Name(slug) })) + '</p><ol class="v83-arc">';
  arc.forEach(function (a) {
    if (!a || V83_STAGES.indexOf(a.stage) < 0) return;
    body += '<li class="v83-stage" data-stage="' + v83Esc(a.stage) + '"><p class="v83-term"><b>' + v83Esc(v83W(a.stage)) + '</b></p><p class="v83-line">' + v83Esc(a.glass) + '</p><p class="v83-when">' + v83Esc(v83W('when', { when: a.when })) + '</p></li>';
  });
  return v83Sec('v83-arc', v83W('arcH'), body + '</ol>');
}
function v83Slips(list) {
  return '<ul class="v83-slips">' + v83List(list).map(function (x) {
    return '<li><p class="v83-term"><b>' + v83Esc(x.what) + '</b></p><p class="v83-line">' + v83Esc(x.why) + '</p></li>';
  }).join('') + '</ul>';
}
function v83WrongHtml(slug) {
  var g = v83Grape(slug), w = g && g.wrong;
  if (!w || (!v83List(w.glass).length && !v83List(w.service).length)) return '';
  var body = '';
  if (v83List(w.glass).length) body += '<h4 class="v83-h4" data-part="glass">' + v83Esc(v83W('glassH')) + '</h4>' + v83Slips(w.glass);
  if (v83List(w.service).length) body += '<h4 class="v83-h4" data-part="service">' + v83Esc(v83W('serviceH')) + '</h4>' + v83Slips(w.service);
  var D = v83Data(), common = v83List(D && D.common && D.common.faults);
  if (common.length) {
    body += '<details class="v83-common"><summary>' + v83Esc(v83W('commonH')) + '</summary><p class="v83-sub">' + v83Esc(v83W('commonLine')) + '</p>' + v83Slips(common) + '</details>';
  }
  return v83Sec('v83-wrong', v83W('wrongH'), body);
}
/* a grid line said plainly: its reasoning named, its first letter a capital */
function v83GridLine(x) {
  var t = v83Court(x), m = /^why:\s*(.*)$/i.exec(t);
  if (m) return v83W('gridWhy', { line: m[1] });
  return t.charAt(0).toUpperCase() + t.slice(1);
}
function v83BlindHtml(slug) {
  var b = v83Blind(slug);
  if (!b || !v83Str(b.tell)) return '';
  var body = '<p class="v83-sub">' + v83Esc(v83W('blindLine', { name: v83Name(slug) })) + '</p><p class="v83-tell">' + v83Esc(b.tell) + '</p>';
  if (v83List(b.grid).length) body += '<h4 class="v83-h4">' + v83Esc(v83W('gridH')) + '</h4><ul class="v83-grid">' + v83List(b.grid).map(function (x) { return '<li>' + v83Esc(v83GridLine(x)) + '</li>'; }).join('') + '</ul>';
  body += v83DrillRow('gtr:b', 'drillB', 'drillBLine');
  return v83Sec('v83-blind', v83W('blindH'), body);
}
var V83_SECS = [['v83-tiers', 'cTiers', v83TiersHtml], ['v83-arc', 'cArc', v83ArcHtml], ['v83-wrong', 'cWrong', v83WrongHtml], ['v83-blind', 'cBlind', v83BlindHtml]];

/* the sections after the structure card, and a chip each after Structure */
function v83Node(doc, html) { var t = doc.createElement('div'); t.innerHTML = html; return t.firstChild; }
function v83GrapePage(root, slug) {
  var doc = v83Doc();
  var page = root && root.querySelector ? root.querySelector('.v53-grape') : null;
  var card = page ? page.querySelector('#v68-structure') : null;
  if (!doc || !page || !card || page.querySelector('.v83-sec')) return;
  var last = card, drawn = [];
  V83_SECS.forEach(function (s) {
    var html = '';
    try { html = s[2](slug); } catch (e) { html = ''; }
    if (!html) return;
    var n = v83Node(doc, html);
    if (!n) return;
    last.parentNode.insertBefore(n, last.nextSibling);
    last = n; drawn.push(s);
  });
  var nav = page.querySelector('#v68-chips');
  if (nav && drawn.length) {
    var after = nav.querySelector('[data-to="v68-structure"]');
    drawn.forEach(function (s) {
      var b = v83Node(doc, '<button type="button" class="v28-chip" data-v68="jump" data-to="' + s[0] + '">' + v83Esc(v83W(s[1])) + '</button>');
      if (after && after.parentNode === nav) nav.insertBefore(b, after.nextSibling); else nav.appendChild(b);
      after = b;
    });
  }
  v83Opened(doc, slug);
}
if (typeof v68GrapePage === 'function') {
  var _v83GrapePage = v68GrapePage;
  v68GrapePage = function (root, slug) {
    var out = _v83GrapePage.apply(this, arguments);
    try { v83GrapePage(root, slug); } catch (e) { }
    return out;
  };
}

/* =========== 3. find =========== */

var V83_OPEN = { slug: '', sec: '' };
function v83Opened(doc, slug) {
  if (!V83_OPEN.slug || V83_OPEN.slug !== slug) return;
  var n = doc.getElementById(V83_OPEN.sec);
  V83_OPEN.slug = ''; V83_OPEN.sec = '';
  if (!n) return;
  n.open = true;
  try { setTimeout(function () { try { n.scrollIntoView({ block: 'start' }); } catch (e) { } }, 0); } catch (e) { }
}
function v83Hit(slug, sec, label) {
  return '<li><button type="button" class="secbtn" data-v83="open" data-slug="' + v83Esc(slug) + '" data-sec="' + sec + '"><span>' + v83Esc(label) + '</span><span class="n">' + v83Esc(v83W('findH')) + '</span></button></li>';
}
function v83FindHtml(q) {
  var f = v83Fold(q);
  if (f.length < 4 || !v83Data()) return '';
  var padded = ' ' + f + ' ';
  var tierWord = /(^| )tiers?( |$)/.test(f), blindWord = /(^| )blind( |$)/.test(f) || /(^| )tells?( |$)/.test(f);
  var named = v83BlindOrder().concat(v83Order()).filter(function (s, i, a) { return a.indexOf(s) === i; }).filter(function (s) {
    var name = v83Name(s);
    return [name].concat(name.split('/')).some(function (x) { var n = v83Fold(x); return n.length >= 4 && padded.indexOf(' ' + n + ' ') >= 0; });
  });
  var hits = [];
  if (tierWord) (named.length ? named : v83Order()).forEach(function (s) { var g = v83Grape(s); if (g && g.tiers) hits.push(v83Hit(s, 'v83-tiers', v83W('findTiers', { name: v83Name(s) }))); });
  if (blindWord) (named.length ? named : v83BlindOrder()).forEach(function (s) { if (v83Blind(s)) hits.push(v83Hit(s, 'v83-blind', v83W('findBlind', { name: v83Name(s) }))); });
  if (!tierWord && !blindWord) {
    v83Order().forEach(function (s) {
      v83List(v83Grape(s).tiers.rungs).forEach(function (r) {
        var t = v83Fold(v83Term(r.term));
        if (t.length >= 4 && (t === f || t.indexOf(f) === 0 || padded.indexOf(' ' + t + ' ') >= 0)) hits.push(v83Hit(s, 'v83-tiers', v83W('findTerm', { term: v83Term(r.term), name: v83Name(s) })));
      });
    });
  }
  if (!hits.length) return '';
  var drills = '';
  if (tierWord && v83Cards('gtr:t').length) drills += '<li><button type="button" class="secbtn" data-v83="deal" data-deck="gtr:t"><span>' + v83Esc(v83W('drillT')) + '</span><span class="n">' + v83Esc(v83W('findDrill')) + '</span></button></li>';
  if (blindWord && v83Cards('gtr:b').length) drills += '<li><button type="button" class="secbtn" data-v83="deal" data-deck="gtr:b"><span>' + v83Esc(v83W('drillB')) + '</span><span class="n">' + v83Esc(v83W('findDrill')) + '</span></button></li>';
  return '<section class="v83-find" id="v83-find"><h3 class="secgroup">' + v83Esc(v83W('findH')) + '</h3><ul class="v32hits">' + hits.join('') + drills + '</ul></section>';
}
if (typeof v32SearchResults === 'function') {
  var _v83SearchResults = v32SearchResults;
  v32SearchResults = function (q) {
    var html = _v83SearchResults.apply(this, arguments);
    try { var add = v83FindHtml(q); if (add) html = add + (html || ''); } catch (e) { }
    return html;
  };
}

/* =========== 2. the drills =========== */

var V83_DECK_RE = /^gtr:(t|b)$/;
var V83_ROUND = 10;
function v83DeckOf(id) { var m = V83_DECK_RE.exec(String(id || '')); return m ? { kind: m[1] } : null; }
function v83IsHouseId(k) {
  if (typeof k !== 'string') return false;
  var bare = k.indexOf('|') > -1 ? k.slice(k.indexOf('|') + 1) : k;
  return /^gtr-(?:t-[a-z0-9-]+-[0-9]+|b-[a-z0-9-]+)$/.test(bare);
}
/* every card the data makes, before the one front, one answer rule */
function v83AllCards(kind) {
  var out = [];
  if (kind === 't') {
    v83Order().forEach(function (s) {
      var rungs = v83List(v83Grape(s).tiers && v83Grape(s).tiers.rungs);
      if (rungs.length < 2) return;
      rungs.forEach(function (r, i) {
        out.push({ kind: 'gtr', mode: 't', id: 'gtr-t-' + s + '-' + i, slug: s, rung: i, front: v83Term(r.term), answer: v83Str(r.means), choices: rungs.map(function (x) { return v83Str(x.means); }) });
      });
    });
  } else {
    v83BlindOrder().forEach(function (s) {
      var b = v83Blind(s);
      if (!b || !v83Str(b.tell)) return;
      out.push({ kind: 'gtr', mode: 'b', id: 'gtr-b-' + s, slug: s, front: v83Str(b.tell), answer: v83Name(s) });
    });
  }
  return out;
}
/* A front shared by two cards with two answers is never dealt. */
function v83Shared(list) {
  var by = {}, ids = {};
  list.forEach(function (c) { var k = v83Fold(c.front); (by[k] = by[k] || []).push(c); });
  Object.keys(by).forEach(function (k) {
    var ans = {};
    by[k].forEach(function (c) { ans[v83Fold(c.answer)] = 1; });
    if (Object.keys(ans).length > 1) by[k].forEach(function (c) { ids[c.id] = 1; });
  });
  return ids;
}
function v83Cards(deckId) {
  var d = v83DeckOf(deckId);
  if (!d || !v83Data()) return [];
  var all = v83AllCards(d.kind), shared = v83Shared(all);
  var out = all.filter(function (c) { return !v83Own(shared, c.id); });
  return out.length >= 2 ? out : [];
}
function v83Key(id) { var q = { id: id, cat: 'Grape tiers', q: id }; try { return (typeof qKey === 'function') ? qKey(q) : id; } catch (e) { return id; } }
function v83Rec(id) { try { var k = v83Key(id); return (typeof ST !== 'undefined' && ST && ST.q && v83Own(ST.q, k)) ? ST.q[k] : null; } catch (e) { return null; } }
function v83Shuffle(a) { return (typeof shuffle === 'function') ? shuffle(a.slice()) : a.slice(); }
/* A round: the cards never asked first, then the ones last missed, then the rest, ten at most, each band shuffled. */
function v83Round(deckId) {
  var bands = [[], [], []];
  v83Cards(deckId).forEach(function (card) { var r = v83Rec(card.id); bands[!r ? 0 : (Number(r.s) === 0 ? 1 : 2)].push(card); });
  var out = [];
  bands.forEach(function (b) { v83Shuffle(b).forEach(function (c) { if (out.length < V83_ROUND) out.push(c); }); });
  return out;
}
/* The choices: a term's, every meaning of its grape's tiers; a tell's, its grape and three more of its colour. */
function v83Choices(card) {
  if (card.mode === 't') return v83Shuffle(card.choices);
  var col = v83Colour(card.slug);
  var others = v83BlindOrder().filter(function (s) { return s !== card.slug && v83Colour(s) === col; }).map(v83Name);
  return v83Shuffle([card.answer].concat(v83Shuffle(others).slice(0, 3)));
}
function v83State(run, card) {
  var n = run.total-run.deck.length;
  if (!run._v83 || run._v83.id !== card.id || run._v83.n !== n) run._v83 = { id: card.id, n: n, opts: v83Choices(card), pick: -1, ok: false };
  return run._v83;
}
function v83Record(card, ok) {
  try {
    if (typeof v27RecordHouse === 'function') return v27RecordHouse(card.id, 'Grape tiers', card.mode === 't' ? card.front : v83W('bName'), !!ok);
    if (typeof statRecord === 'function') statRecord({ id: card.id, cat: 'Grape tiers', q: card.front }, !!ok);
  } catch (e) { }
  return card.id;
}
function v83RunCard() { var run = (typeof S !== 'undefined' && S) ? S._v32run : null; return run && run.v32 && run.deck.length && v83DeckOf(run.deckId) ? run.cards[run.deck[0]] : null; }
function v83Pick(k) {
  var run = S._v32run, card = v83RunCard();
  if (!card || card.kind !== 'gtr' || run.flip) return;
  var st = v83State(run, card);
  if (k < 0 || k >= st.opts.length) return;
  st.pick = k;
  st.ok = v83Fold(st.opts[k]) === v83Fold(card.answer);
  v83Record(card, st.ok);
  run.flip = true;
}
function v83DeckName(card) { return card.mode === 't' ? v83W('drillT') : v83W('drillB'); }
function v83Eyebrow(card, run) { return v83W('eyebrow', { deck: v83DeckName(card), k: Math.min(run.total, run.total-run.deck.length + 1), n: run.total }); }
function v83FrontHtml(card, run) {
  var st = v83State(run, card);
  var html = '<div class="card v28-front v83-face" id="v32-face" data-gt="' + v83Esc(card.id) + '" data-mode="' + card.mode + '">'
    + '<p class="v28-eyebrow v28-ink">' + v83Esc(v83Eyebrow(card, run)) + '</p>';
  if (card.mode === 't') html += '<h3 class="v28-fname v83-name" tabindex="-1">' + v83Esc(card.front) + '</h3><p class="v83-sub">' + v83Esc(v83W('tSub', { name: v83Name(card.slug) })) + '</p><p class="v83-q" id="v83-q">' + v83Esc(v83W('tQ')) + '</p>';
  else html += '<h3 class="v28-fname v83-name" tabindex="-1">' + v83Esc(v83W('bName')) + '</h3><p class="v83-tell v83-front">' + v83Esc(card.front) + '</p><p class="v83-q" id="v83-q">' + v83Esc(v83W('bQ')) + '</p>';
  html += '<div class="v83-opts" role="group" aria-labelledby="v83-q">';
  st.opts.forEach(function (o, k) { html += '<button type="button" class="v83-opt" data-v83="pick" data-k="' + k + '">' + v83Esc(o) + '</button>'; });
  return html + '</div></div>';
}
function v83BackHtml(card, run) {
  var st = v83State(run, card);
  var html = '<div class="card v28-back v83-face" id="v32-face" data-gt="' + v83Esc(card.id) + '" data-mode="' + card.mode + '" data-ok="' + (st.ok ? 1 : 0) + '">'
    + '<p class="v28-eyebrow v28-ink">' + v83Esc(v83Eyebrow(card, run)) + '</p>'
    + '<h3 class="v28-bname" tabindex="-1" id="v32-ans">' + v83Esc(card.mode === 't' ? card.front : card.answer) + '</h3>'
    + '<p class="v83-verdict" data-ok="' + (st.ok ? 1 : 0) + '">' + v83Esc(v83W(st.ok ? 'right' : 'wrong')) + '</p>';
  if (!st.ok && st.pick >= 0) html += '<p class="v83-sub">' + v83Esc(v83W('youSaid', { pick: st.opts[st.pick] })) + '</p>';
  if (card.mode === 't') html += '<p class="v83-ans">' + v83Esc(v83W('termIs', { term: card.front, name: v83Name(card.slug) })) + '</p><p class="v83-line">' + v83Esc(card.answer) + '</p>';
  else html += '<p class="v83-ans">' + v83Esc(v83W('itIs', { answer: card.answer })) + '</p><p class="v83-tell">' + v83Esc(card.front) + '</p>';
  return html + '</div>';
}
if (typeof v32CardFace === 'function') {
  var _v83CardFace = v32CardFace;
  v32CardFace = function (c, run) {
    if (c && c.kind === 'gtr') { try { return run && run.flip ? v83BackHtml(c, run) : v83FrontHtml(c, run); } catch (e) { return ''; } }
    return _v83CardFace.apply(this, arguments);
  };
}
/* The card screen: no Flip (a choice turns the card), one Next once it has turned, Another round at the end. */
if (typeof v32CardHtml === 'function') {
  var _v83CardHtml = v32CardHtml;
  v32CardHtml = function () {
    var html = String(_v83CardHtml.apply(this, arguments) || '');
    try {
      var run = S._v32run;
      if (!run || !run.v32 || !v83DeckOf(run.deckId)) return html;
      if (!run.deck.length) return html.replace(/<button type="button" class="btn ghost" data-v32="another">[^<]*<\/button>/, '<button type="button" class="btn ghost" data-v83="deal" data-deck="' + v83Esc(run.deckId) + '" id="v83-another">' + v83Esc(v83W('another')) + '</button>');
      var ok = run._v83 && run.flip ? !!run._v83.ok : false;
      html = html.replace(/<div class="v28-grade v32-ctrl"><button type="button" class="btn gold" data-v32="flip">[^<]*<\/button><\/div>/, '');
      html = html.replace(/<div class="v28-grade v32-ctrl"><button type="button" class="btn gold" data-v32="got">[^<]*<\/button><button type="button" class="btn ghost" data-v32="again">[^<]*<\/button><\/div>/,
        '<div class="v28-grade v32-ctrl"><button type="button" class="btn gold" data-v83="next" data-ok="' + (ok ? 1 : 0) + '" id="v83-next">' + v83Esc(v83W('next')) + '</button></div>');
    } catch (e) { }
    return html;
  };
}
if (typeof v32DeckDef === 'function') {
  var _v83DeckDef = v32DeckDef;
  v32DeckDef = function (id) {
    var d = v83DeckOf(id);
    if (!d) return _v83DeckDef.apply(this, arguments);
    var def = { id: String(id), name: d.kind === 't' ? v83W('drillT') : v83W('drillB'), cards: [], kind: 'gtr', learnt: 0 };
    try { def.cards = v83Cards(id); def.learnt = def.cards.filter(function (c) { var r = v83Rec(c.id); return !!(r && Number(r.s) >= 1); }).length; } catch (e) { def.cards = []; }
    return def;
  };
}
function v83Start(deckId) {
  if (!v83DeckOf(deckId) || typeof v32StartRun !== 'function') return false;
  var cards = v83Round(deckId);
  if (!cards.length) { if (typeof toast === 'function') toast(v83W('none')); return false; }
  return v32StartRun(deckId, { cards: cards, push: true, keepOrder: true });
}

/* =========== the house drill rule, widened to the gtr- keys =========== */

if (typeof v27IsHouseKey === 'function') {
  var _v83IsHouseKey = v27IsHouseKey;
  v27IsHouseKey = function (k) { return v83IsHouseId(k) || _v83IsHouseKey.apply(this, arguments); };
}
if (typeof v27IsHouseQ === 'function') {
  var _v83IsHouseQ = v27IsHouseQ;
  v27IsHouseQ = function (q) { return !!(q && v83IsHouseId(q.id)) || _v83IsHouseQ.apply(this, arguments); };
}

/* =========== the taps =========== */

function v83Focus(sel) { try { var f = v83Doc().querySelector(sel); if (f && typeof f.focus === 'function') f.focus(); } catch (e) { } }
function v83Click(ev) {
  var t = ev && ev.target;
  var node = t && t.closest ? t.closest('[data-v83]') : null;
  if (!node || node.disabled) return;
  var act = node.getAttribute('data-v83');
  if (['open', 'deal', 'pick', 'next'].indexOf(act) < 0) return;
  ev.preventDefault();
  if (typeof ev.stopPropagation === 'function') ev.stopPropagation();
  try { if (typeof v32Remember === 'function') v32Remember(node); } catch (e) { }
  if (act === 'open') {
    var slug = node.getAttribute('data-slug') || '';
    if (!slug || typeof v32Go !== 'function') return;
    V83_OPEN.slug = slug; V83_OPEN.sec = node.getAttribute('data-sec') || '';
    v32Go({ view: 'grape', arg: slug }, 'push');
    return;
  }
  if (act === 'deal') { v83Start(node.getAttribute('data-deck') || ''); return; }
  var run = S._v32run;
  if (!run || !run.v32 || !v83DeckOf(run.deckId)) return;
  if (act === 'pick') {
    v83Pick(Number(node.getAttribute('data-k')));
    if (typeof render === 'function') render();
    v83Focus(run.flip ? '#v32-ans' : '#v83-q');
    return;
  }
  if (act === 'next' && run.flip && run._v83) {
    if (typeof v32Grade === 'function') v32Grade(!!run._v83.ok);
    if (typeof render === 'function') render();
    if (typeof v32ShowCard === 'function') v32ShowCard();
  }
}
(function () {
  var doc = v83Doc();
  if (!doc || typeof doc.addEventListener !== 'function') return;
  try { doc.addEventListener('click', v83Click, true); } catch (e) { }
})();

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v83-style'); if (had && had.id === 'v83-style') return; }
  var css = document.createElement('style');
  css.id = 'v83-style';
  css.textContent = [
    '.wrap .v83-sec,.wrap .v83-face{overflow-wrap:anywhere;max-width:100%}',
    '.wrap .v83-sec>summary{min-height:44px;display:flex;align-items:center;cursor:pointer;list-style:revert}',
    '.wrap .v83-sec>summary h3{margin:0;display:inline}',
    '.wrap .v83-sec>summary::after{content:"+";margin-left:auto;padding-left:12px;font-size:1.3em;line-height:1}',
    '.wrap .v83-sec[open]>summary::after{content:"\\2212"}',
    '.wrap .v83-sub,.wrap .v83-line,.wrap .v83-law,.wrap .v83-when,.wrap .v83-term,.wrap .v83-tell,.wrap .v83-ans{margin:4px 0}',
    '.wrap .v83-sub,.wrap .v83-when,.wrap .v83-law{font-size:.95em;opacity:.9}',
    '.wrap .v83-law{font-style:italic}',
    '.wrap .v83-rungs,.wrap .v83-arc,.wrap .v83-slips{list-style:none;margin:0;padding:0}',
    '.wrap .v83-rungs>li,.wrap .v83-arc>li,.wrap .v83-slips>li{border-top:1px solid var(--line,#5a4c38);padding:8px 0}',
    '.wrap .v83-h4{margin:12px 0 4px}',
    '.wrap .v83-grid{margin:4px 0;padding-left:18px}',
    '.wrap .v83-common>summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-weight:600}',
    '.wrap .v83-ladder,.wrap .v83-drill{margin:10px 0}',
    '.wrap .v83-face{text-align:left}',
    '.wrap .v83-q{margin:8px 0 6px;font-weight:600}',
    '.wrap .v83-opts{display:flex;flex-direction:column;gap:8px}',
    '.wrap .v83-opt{min-height:44px;padding:8px 12px;border:1px solid var(--ink-soft);border-radius:8px;background:transparent;color:var(--ink);font:inherit;text-align:left;cursor:pointer;width:100%;max-width:100%}',
    '.wrap .v83-verdict{margin:6px 0;font-weight:600;color:var(--claret)}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
