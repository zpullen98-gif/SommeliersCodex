/* ================== CODEX LXIX: ONE REGION PAGE ==================

   The review's wave 4, its fourth row. A region page of the Wine Atlas
   read in the order a server and a candidate need it, and an Atlas root
   that names each country once. Loaded after codex68.js and before
   boot.js. It edits no earlier layer and no data file; every wrapper is
   typeof guarded and outermost, and the layer declares with var and
   function only. Every string it shows lives in V69_WORDS (read by v69W);
   its CSS lives in its own v69-style element, every selector under .wrap,
   every colour one of the house's own tokens. It works on the drawn page
   after each render, as codex68 does, so the pages' own HTML (and the
   gates that read it) is unchanged. Nothing the old page says is taken
   off: a card the new one replaces is folded or hidden.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. THE CHAPTER AT THE READER'S LEVEL (#v69-chapter): the four levels'
      chapters for the region (the Court subject's own chapter map), the
      reader's level first and open, the others folded, read in place and
      the level never changed. Every level is named with the Court's name
      beside it: Introductory (Regionale), Certified (Village), Advanced
      (Premier Cru), Master (Grand Cru), on the card, in the head's
      "Asked from" and in the districts' depth words.
   2. THE COURT'S ROWS (#v69-court): the subject's rows in one card,
      folded, drawn as words ("Medium plus", no spaced hyphen, and a
      hyphen with a space after it alone said as a comma before a small
      letter and closed up before a capital); a blank
      Certified cell beside a filled Introductory one says it is still
      examined.
   3. PRODUCERS ONCE (#v69-producers): every producer the page names (the
      reading's producers, the flagships of its groups, the producers of
      its wines on our list), each once, joined by id through
      js/data-join.js (a library record the join leaves alone taking the
      key of the flagship that carries its producerId). Only a name printed
      with no id is matched by its words, folded (v69FoldName), within the
      page's rows, on a single match and never on an ambiguous word; a
      source the join leaves alone stands alone. codex58's Five producers
      folds under it.
   4. ON OUR LIST BY DISTRICT (#v69-list) and "n on our list" in the head:
      the present list's wines alone, never a past one, grouped by the
      district or village their region names, each a door to its card.
      codex39's own On our list section is hidden.
   5. READ ALL: one button that opens every folded part of the page, and
      folds them again.
   6. THE OFFLINE BOXES TO MORE: hidden on every Atlas screen, drawn in
      More under Offline, wired by their own layers; codex45's line that
      names a control no screen has is hidden and said again without it.
   7. CHIPS AS CODEX68'S (#v69-chips): one chip a filled section, under
      the sticky Back, wrapping at 390 px so no chip is off screen, with
      one Study button; codex56's study row and codex55's study doors fold
      under More ways to study.
   8. THE ATLAS ROOT: one country list, each country once with "n on our
      list"; the study decks, the sheets and every region fold under one
      door, which opens for a search or a chip. */

var V69_WORDS = {
  lvPair: '{court} ({level})',
  cIntro: 'Introductory',
  cCertified: 'Certified',
  cAdvanced: 'Advanced',
  cMaster: 'Master',
  chapterH: 'The chapter at your level',
  chapterLine: 'Read here without changing your level: {level} first, the other levels folded.',
  chapterNone: 'No {level} chapter for this region; the other levels follow.',
  chapterOf: '{level}: {name}',
  examH: 'What the examiners ask',
  trapsH: 'Where candidates fall',
  courtH: 'The Court\'s rows',
  courtLine: '{n} rows of the Court\'s guide for {name}, the Introductory and the Certified columns.',
  courtOne: '{n} rows of the Court\'s guide for {name}, for the Certified examination only.',
  courtFold: 'The {n} rows',
  stillAsked: 'From the Introductory course, still examined',
  namedOnly: 'Named in the guide',
  prodH: 'Producers',
  prodLine: 'Every producer this page names, each once: {n}.',
  prodOn: 'On our list',
  prodFive: 'Five a group, with their flagships',
  listH: 'On our list',
  listLine: '{n} on our list, by district or village.',
  listOne: 'One on our list, by district or village.',
  listN: '{n} on our list',
  listN1: 'One on our list',
  across: 'Across {name}',
  readAll: 'Read all',
  foldAll: 'Fold all',
  study: 'Study',
  studyMore: 'More ways to study',
  chipsLabel: 'On this page',
  cSummary: 'Summary',
  cList: 'On our list',
  cChapter: 'Chapter',
  cCourt: 'The Court',
  cMap: 'Map',
  cDistricts: 'Districts',
  cReading: 'Reading',
  cProducers: 'Producers',
  rootMore: 'The maps, every region and the study decks',
  rootMoreLine: 'The seventeen sheets, every region by country, and the decks: today\'s cards, a country\'s drill, the map quiz, district cards and compare',
  offlineH: 'Offline',
  offlineArt: 'This saves the artwork only. External sources still need a connection.'
};
function v69W(key, vars) {
  var s = Object.prototype.hasOwnProperty.call(V69_WORDS, key) ? V69_WORDS[key] : key;
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v69Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v69Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v69Str(s) { return typeof s === 'string' ? s.trim() : ''; }
function v69List(a) { return Array.isArray(a) ? a : []; }
function v69Doc() { try { return (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') ? document : null; } catch (e) { return null; } }
function v69Find(slug) { try { return (typeof v39Find === 'function') ? v39Find(slug) : null; } catch (e) { return null; } }
function v69Level() { try { return (typeof activeLevel !== 'undefined' && activeLevel) ? String(activeLevel) : 'certified'; } catch (e) { return 'certified'; } }

/* =========== 1. the levels, with the Court's names =========== */

var V69_ORDER = ['intro', 'certified', 'advanced', 'master'];
var V69_COURT = { intro: 'cIntro', certified: 'cCertified', advanced: 'cAdvanced', master: 'cMaster' };
var V69_SHORT = { intro: 'R\u00e9gionale', certified: 'Village', advanced: 'Premier Cru', master: 'Grand Cru' };
function v69Short(lv) {
  try { if (typeof LEVELS !== 'undefined' && LEVELS && LEVELS[lv] && v69Str(LEVELS[lv].short)) return LEVELS[lv].short; } catch (e) { }
  return V69_SHORT[lv] || '';
}
function v69Pair(lv) { return v69W('lvPair', { court: v69W(V69_COURT[lv] || ''), level: v69Short(lv) }); }
/* the Court subject of a region: codex54's own choice, as codex55's door makes it */
function v69Subject(a) {
  if (!a) return null;
  try { if (typeof v54SubjectFor === 'function') return v54SubjectFor({ region: a.name }); } catch (e) { }
  return null;
}
function v69Primers(lv) { try { return v69List(LEVELS[lv].primers); } catch (e) { return []; } }
function v69CatHtml(p) {
  var html = '';
  if (p.lead) html += '<div class="primerlead">' + p.lead + '</div>';
  if (p.exam) html += '<div class="primerexam"><b>' + v69Esc(v69W('examH')) + '</b>' + p.exam + '</div>';
  v69List(p.facts).forEach(function (f) { if (Array.isArray(f)) html += '<div class="frow"><b>' + f[0] + '</b>' + f[1] + '</div>'; });
  if (v69List(p.traps).length) html += '<div class="primertraps"><b>' + v69Esc(v69W('trapsH')) + '</b><ul>' + p.traps.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>';
  return html;
}
/* each level's chapter for the region, in the levels' order */
function v69Chapters(a) {
  var s = v69Subject(a);
  var ch = (s && s.map && s.map.chapters && typeof s.map.chapters === 'object') ? s.map.chapters : {};
  var cats = v69List(ch.certified).map(v69Str).filter(Boolean);
  if (!s && a && v69Str(a.name)) cats = [v69Str(a.name)];
  var out = [];
  V69_ORDER.forEach(function (lv) {
    var parts = [];
    if (lv === 'intro') {
      v69List(ch.intro).map(v69Str).forEach(function (id) {
        v69Primers('intro').some(function (p) { if (p && p.id === id) { parts.push({ name: v69Str(p.t) || id, html: String(p.body || '') }); return true; } return false; });
      });
    } else {
      cats.forEach(function (cat) {
        v69Primers(lv).some(function (p) { if (p && p.cat === cat) { parts.push({ name: cat, html: v69CatHtml(p) }); return true; } return false; });
      });
    }
    if (parts.length) out.push({ lv: lv, parts: parts });
  });
  return out;
}
function v69ChapterHtml(a) {
  var list = v69Chapters(a);
  if (!list.length) return '';
  var mine = v69Level();
  var first = list.filter(function (c) { return c.lv === mine; });
  var rest = list.filter(function (c) { return c.lv !== mine; });
  var html = '<section class="card v69-chapter" id="v69-chapter" aria-labelledby="v69-chapter-h"><h3 class="secgroup" id="v69-chapter-h">' + v69Esc(v69W('chapterH')) + '</h3>';
  html += '<p class="v32-line">' + v69Esc(first.length ? v69W('chapterLine', { level: v69Pair(mine) }) : v69W('chapterNone', { level: v69Pair(mine) })) + '</p>';
  first.concat(rest).forEach(function (c) {
    c.parts.forEach(function (p) {
      html += '<details class="v28-q v69-lv" data-lv="' + c.lv + '"' + (c.lv === mine ? ' open' : '') + '><summary>' + v69Esc(v69W('chapterOf', { level: v69Pair(c.lv), name: p.name })) + '</summary>'
        + '<div class="v39-body primerpage chapterbody">' + p.html + '</div></details>';
    });
  });
  return html + '</section>';
}
/* the head's "Asked from", the depth words and the places key, the Court's name beside each level name */
var V69_NAMES = null;
function v69Names() {
  if (V69_NAMES) return V69_NAMES;
  V69_NAMES = V69_ORDER.map(function (lv) { return { lv: lv, short: v69Short(lv) }; }).sort(function (x, y) { return y.short.length-x.short.length; });
  return V69_NAMES;
}
function v69Courted(text) {
  var t = String(text || '');
  v69Names().forEach(function (n) {
    if (!n.short) return;
    var re = new RegExp('(\\b(?:from|or) )' + n.short.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?! \\()(?!\\))', 'g');
    t = t.replace(re, function (m, pre) { return pre + v69Pair(n.lv); });
  });
  return t;
}
function v69CourtNames(page) {
  Array.prototype.forEach.call(page.querySelectorAll('.viewhead .sub, span.v39-depth, p.v39-placeskey'), function (n) {
    if (n.getAttribute('data-v69court') === '1') return;
    var walker = (n.ownerDocument || document).createTreeWalker(n, 4, null, false);
    var t;
    while ((t = walker.nextNode())) { var v = v69Courted(t.nodeValue); if (v !== t.nodeValue) t.nodeValue = v; }
    n.setAttribute('data-v69court', '1');
  });
}

/* =========== 2. the Court's rows =========== */

/* a row said as words: "Medium +" is Medium plus, a spaced hyphen a comma, a list's hyphen off;
   a hyphen with a space after it alone is a comma before a small letter, closed up before a capital */
function v69Clean(s) {
  var t = String(s == null ? '' : s);
  t = t.replace(/\b(Medium|Med)\s*\+(?=\s|$|[,.;)])/g, 'Medium plus').replace(/\b(Medium|Med)\s*-(?=\s|$|[,.;)])/g, 'Medium minus');
  t = t.replace(/\s*-{2,}>\s*/g, ' to ').replace(/\s+\+\s+/g, ' and ');
  t = t.replace(/^\s*[-\u2013\u2014]\s+/, '').replace(/\s+[-\u2013\u2014]\s+/g, ', ');
  t = t.replace(/([^\s\-])-\s+(?=\p{Ll})/gu, '$1, ').replace(/([^\s\-])-\s+(?=\p{Lu})/gu, '$1-');
  return t.trim();
}
function v69Cell(text) {
  var t = v69Str(text);
  var items = t.split(/;\s*/).map(v69Clean).filter(Boolean);
  if (items.length < 2) return v69Esc(items[0] || '');
  return '<ul class="v69-cell">' + items.map(function (i) { return '<li>' + v69Esc(i) + '</li>'; }).join('') + '</ul>';
}
function v69CourtHtml(a) {
  var s = v69Subject(a);
  var rows = s ? v69List(s.rows).filter(function (r) { return r && v69Str(r.topic); }) : [];
  if (!rows.length) return '';
  var one = !!s.certifiedOnly;
  var name = v69Str(s.name) || s.id;
  var html = '<section class="card v69-court" id="v69-court" aria-labelledby="v69-court-h"><h3 class="secgroup" id="v69-court-h">' + v69Esc(v69W('courtH')) + '</h3>'
    + '<p class="v32-line">' + v69Esc(v69W(one ? 'courtOne' : 'courtLine', { name: name, n: rows.length })) + '</p>'
    + '<details class="v28-q v69-rows" id="v69-rows"><summary>' + v69Esc(v69W('courtFold', { n: rows.length })) + '</summary><dl class="v69-rowlist">';
  rows.forEach(function (r) {
    var intro = v69Str(r.intro), cert = v69Str(r.certified);
    html += '<dt>' + v69Esc(v69Clean(r.topic)) + '</dt>';
    if (!intro && !cert) { html += '<dd><span class="v69-blank">' + v69Esc(v69W('namedOnly')) + '</span></dd>'; return; }
    if (!one) html += '<dd><b class="v69-col">' + v69Esc(v69Pair('intro')) + '</b>' + (intro ? v69Cell(intro) : '') + '</dd>';
    html += '<dd><b class="v69-col">' + v69Esc(v69Pair('certified')) + '</b>' + (cert ? v69Cell(cert) : '<span class="v69-blank">' + v69Esc(v69W('stillAsked')) + '</span>') + '</dd>';
  });
  return html + '</dl></details></section>';
}

/* =========== 3. producers once, joined by id =========== */

function v69J() { return (typeof CODEX_JOIN !== 'undefined' && CODEX_JOIN && Array.isArray(CODEX_JOIN.keys)) ? CODEX_JOIN : null; }
var V69_KEYS = null;
function v69KeyRow(key) {
  var J = v69J();
  if (!J) return null;
  if (!V69_KEYS || V69_KEYS.J !== J) { var m = {}; J.keys.forEach(function (r) { m[r[0]] = r; }); V69_KEYS = { J: J, m: m }; }
  return v69Own(V69_KEYS.m, key) ? V69_KEYS.m[key] : null;
}
/* a source id to its join key, read from the file; '' when the join leaves it alone */
function v69Join(src, id, name) {
  var J = v69J();
  if (!J || !J[src] || !v69Own(J[src], id)) return '';
  var v = J[src][id];
  return Array.isArray(v) ? String(v[0]) : String(v);
}
function v69Wines(slug) {
  var all = [];
  try {
    var read = function () { return (typeof v39OnList === 'function') ? v39OnList(slug) : []; };
    all = (typeof v60Whole === 'function') ? v60Whole(read) : read();
  } catch (e) { all = []; }
  return v69List(all).filter(v69Present);
}
function v69Present(w) {
  if (!w || !w.id) return false;
  try { if (typeof v60IsPast === 'function') return !v60IsPast(w); } catch (e) { }
  return !/^\s*Past /.test(String(w.section || ''));
}
/* every producer the page names: the reading's, the flagships', the list's */
function v69Sources(a) {
  var out = [];
  v69List(a && a.producers).forEach(function (p) { if (p && p.id) out.push({ src: 'lib', id: p.id, name: v69Str(p.name) }); else if (p && v69Str(p.name)) out.push({ src: 'name', id: '', name: v69Str(p.name) }); });
  try {
    if (typeof v58GroupsOf === 'function' && typeof FLAGSHIPS !== 'undefined' && FLAGSHIPS) v58GroupsOf(a.slug).forEach(function (g) {
      v69List(g.ids).forEach(function (id) { var f = v69Own(FLAGSHIPS, id) ? FLAGSHIPS[id] : null; if (f) out.push({ src: 'flag', id: id, name: v69Str(f.producer) }); });
    });
  } catch (e) { }
  v69Wines(a.slug).forEach(function (w) { out.push({ src: 'wine', id: w.id, name: v69Str(w.producer) || v69Str(w.name) }); });
  return out;
}
/* a producer's name folded, for a name printed with no id: accents off, the house word at either end off */
function v69FoldName(name) {
  var t = v69Str(name).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ');
  var was;
  do { was = t; t = t.replace(/^(domaine|bodegas|weingut) /, '').replace(/ (& winery|winery|estate|vineyards?)$/, ''); } while (t !== was);
  return t;
}
/* a library producer's id to the join key of the flagship that carries it, the page's flagships alone */
function v69FlagKeys(sources) {
  var out = {};
  sources.forEach(function (x) {
    if (x.src !== 'flag') return;
    var key = v69Join(x.src, x.id, x.name), pid = v69Str(FLAGSHIPS[x.id].producerId);
    if (key && pid) out[pid] = key;
  });
  return out;
}
/* one producer printed two ways on one region page, the two names hand checked; each pair scoped to its own page */
var V69_SAME = {
  paarl: [['Perdeberg', 'Perdeberg Wines']],
  robertson: [['Rietvallei', 'Rietvallei Wine Estate']],
  puglia: [['Taurino', 'Cosimo Taurino']],
  'liguria-valle-d-aosta': [['Lunae', 'Lunae Bosoni']],
  penedes: [['Torres', 'Familia Torres']],
  'ribeiro-ribeira-sacra': [['Algueira', 'Adega Algueira']],
  tejo: [['Casal Branco', 'Quinta do Casal Branco']],
  pfalz: [['Bassermann-Jordan', 'Geheimer Rat Dr. von Bassermann-Jordan']],
  'yarra-valley': [['Domaine Chandon', 'Chandon Australia']],
  villany: [['Malatinszky', 'Malatinszky Kúria']],
  goumenissa: [['Boutari', 'Boutari Goumenissa Winery']],
  nemea: [['Papaioannou', 'Ktima Papaioannou']],
  samos: [['Union of Winemaking Cooperatives of Samos (Samos Wines)', 'Union of Winemaking Cooperatives of Samos']]
};
function v69Canon(slug) {
  var map = {};
  v69List(V69_SAME[slug]).forEach(function (pr) { var to = v69FoldName(pr[1]); map[v69FoldName(pr[0])] = to; map[to] = to; });
  return function (n) { var f = v69FoldName(n); return v69Own(map, f) ? map[f] : f; };
}
function v69Producers(a) {
  var seen = {}, out = [], loose = [];
  var J = v69J(), amb = {};
  v69List(J && J.ambiguous).forEach(function (w) { amb[v69FoldName(w)] = 1; });
  var sources = v69Sources(a), flagKeys = v69FlagKeys(sources);
  var canon = v69Canon(v69Str(a.slug));
  sources.forEach(function (x) {
    if (x.src === 'name') { loose.push(x); return; }
    var key = v69Join(x.src, x.id, x.name);
    if (!key && x.src === 'lib' && v69Own(flagKeys, x.id)) key = flagKeys[x.id];
    var at = key ? 'k:' + key : 's:' + x.src + ':' + x.id;
    if (v69Own(seen, at)) { seen[at].ids.push(x.src + ':' + x.id); seen[at].names.push(x.name); return; }
    var row = key ? v69KeyRow(key) : null;
    var rec = { key: key, at: at, src: x.src, id: x.id, name: (row && v69Str(row[1])) || x.name, on: !!(row && row[5] === 1), ids: [x.src + ':' + x.id], names: [x.name] };
    seen[at] = rec;
    out.push(rec);
  });
  /* a name the reading prints with no id: the same row only where one row alone answers to it folded, an ambiguous word never */
  loose.forEach(function (x) {
    var want = canon(x.name);
    var hits = v69Own(amb, v69FoldName(x.name)) ? [] : out.filter(function (r) { return [r.name].concat(r.names).some(function (n) { return canon(n) === want; }); });
    if (hits.length === 1) { hits[0].ids.push('name:' + x.name); return; }
    var at = 'n:' + x.name;
    if (v69Own(seen, at)) return;
    seen[at] = { key: '', at: at, src: 'name', id: '', name: x.name, on: false, ids: ['name:' + x.name], names: [x.name] };
    out.push(seen[at]);
  });
  return out.filter(function (p) { return !!p.name; }).sort(function (x, y) { return x.name.localeCompare(y.name); });
}
function v69ProducersHtml(a) {
  var list = v69Producers(a);
  if (!list.length) return '';
  return '<section class="v69-producers" id="v69-producers" aria-labelledby="v69-producers-h"><h2 class="v32-h2" id="v69-producers-h">' + v69Esc(v69W('prodH')) + '</h2>'
    + '<p class="v32-line">' + v69Esc(v69W('prodLine', { n: list.length })) + '</p><ul class="v25rows v32rows v69-prods">' + list.map(function (p) {
      var mark = ' data-v69key="' + v69Esc(p.at) + '" data-v69ids="' + v69Esc(p.ids.join('|')) + '"><span class="v25row-name">' + v69Esc(p.name) + '</span>' + (p.on ? '<span class="v25row-line">' + v69Esc(v69W('prodOn')) + '</span>' : '');
      if (p.src === 'name') return '<li><span class="v25row v69-prod v69-loose"' + mark + '</span></li>';
      var door = p.key ? 'data-v67="key" data-key="' + v69Esc(p.key) + '"' : 'data-v67="go" data-src="' + v69Esc(p.src) + '" data-id="' + v69Esc(p.id) + '"';
      return '<li><button class="v25row v69-prod" type="button" ' + door + mark + '</button></li>';
    }).join('') + '</ul></section>';
}

/* =========== 4. on our list, by district or village =========== */

function v69District(w, a) {
  var parts = String(w.region || '').split(',').map(v69Str).filter(Boolean);
  var first = parts[0] || '';
  var fold = function (x) { return String(x || '').toLowerCase(); };
  if (parts.length <= 2 || !first || fold(first) === fold(a.name)) return '';
  return first;
}
function v69ListGroups(a) {
  var by = {}, order = [];
  v69Wines(a.slug).forEach(function (w) {
    var d = v69District(w, a);
    if (!v69Own(by, d)) { by[d] = { name: d, wines: [] }; order.push(d); }
    by[d].wines.push(w);
  });
  return order.sort(function (x, y) { return (x ? 0 : 1)-(y ? 0 : 1) || x.localeCompare(y); }).map(function (k) { return by[k]; });
}
function v69ListHtml(a) {
  var groups = v69ListGroups(a);
  var n = groups.reduce(function (s, g) { return s + g.wines.length; }, 0);
  if (!n) return '';
  var html = '<section class="v69-list" id="v69-list" aria-labelledby="v69-list-h"><h2 class="v32-h2" id="v69-list-h">' + v69Esc(v69W('listH')) + '</h2>'
    + '<p class="v32-line">' + v69Esc(n === 1 ? v69W('listOne') : v69W('listLine', { n: n })) + '</p>';
  groups.forEach(function (g) {
    html += '<h3 class="secgroup v32-gh v69-district" data-district="' + v69Esc(g.name) + '">' + v69Esc(g.name || v69W('across', { name: v69Str(a.name) })) + '</h3><ul class="v25rows v32rows">';
    g.wines.forEach(function (w) {
      html += '<li><button class="v25row" type="button" data-v39="wine" data-id="' + v69Esc(w.id) + '" data-v69wine="' + v69Esc(w.id) + '"><span class="v25row-name">' + v69Esc(w.name) + '</span>'
        + (v69Str(w.section) ? '<span class="v25row-line">' + v69Esc(w.section) + '</span>' : '') + '</button></li>';
    });
    html += '</ul>';
  });
  return html + '</section>';
}
function v69CountWord(n) { return n === 1 ? v69W('listN1') : v69W('listN', { n: n }); }

/* =========== 7. the chips, the Study button and Read all =========== */

var V69_CHIPS = [['v56-minute-h', 'cSummary'], ['v69-list', 'cList'], ['v69-chapter', 'cChapter'], ['v69-court', 'cCourt'], ['v55-map-h', 'cMap'], ['v55-districts-h', 'cDistricts'], ['v69-reading', 'cReading'], ['v69-producers', 'cProducers']];
/* a section counts when it is drawn and holds more than its heading */
function v69Filled(doc, id) {
  var n = doc.getElementById(id);
  if (!n || n.hidden) return false;
  var box = (/^H[1-6]$/.test(n.tagName) && n.parentNode) ? n.parentNode : n;
  var head = box.querySelector('h2, h3');
  var text = String(box.textContent || '').trim();
  return text.length > String(head ? head.textContent : '').trim().length;
}
function v69StudyHtml(a) {
  var q = 0, c = 0;
  try { q = (typeof v39Questions === 'function') ? v39Questions([a.slug]).length : 0; } catch (e) { q = 0; }
  c = v69List(a.cards).length;
  if (q) return '<button type="button" class="btn small gold v69-study" id="v69-study" data-v39="drill" data-slug="' + v69Esc(a.slug) + '">' + v69Esc(v69W('study')) + '</button>';
  if (c) return '<button type="button" class="btn small gold v69-study" id="v69-study" data-v39="flash" data-slug="' + v69Esc(a.slug) + '">' + v69Esc(v69W('study')) + '</button>';
  return '';
}
function v69ChipsHtml(doc, a) {
  var chips = V69_CHIPS.filter(function (c) { return v69Filled(doc, c[0]); });
  return '<nav class="v32chips v69-chips" id="v69-chips" aria-label="' + v69Esc(v69W('chipsLabel')) + '">' + v69StudyHtml(a)
    + '<button type="button" class="v28-chip v69-all" id="v69-all" data-v69="all" aria-pressed="false">' + v69Esc(v69W('readAll')) + '</button>'
    + chips.map(function (c) { return '<button type="button" class="v28-chip" data-v69="jump" data-to="' + c[0] + '">' + v69Esc(v69W(c[1])) + '</button>'; }).join('') + '</nav>';
}
function v69ReadAll(page, open) {
  Array.prototype.forEach.call(page.querySelectorAll('details'), function (d) { d.open = !!open; });
  if (open) {
    var more = page.querySelector('#v56-alld');
    if (more && !more.hidden && /^Show all/.test(String(more.textContent || ''))) { try { more.click(); } catch (e) { } }
  }
  var b = page.querySelector('#v69-all');
  if (b) { b.textContent = v69W(open ? 'foldAll' : 'readAll'); b.setAttribute('aria-pressed', open ? 'true' : 'false'); }
}

/* =========== the region page, drawn =========== */

function v69Node(doc, html) {
  var box = doc.createElement('div');
  box.innerHTML = html;
  return box.firstChild;
}
function v69After(ref, node) { if (ref && ref.parentNode && node) ref.parentNode.insertBefore(node, ref.nextSibling); }
function v69RegionPage(root, slug) {
  var doc = v69Doc();
  var page = root.querySelector('.v39-article');
  var a = v69Find(slug);
  if (!doc || !page || !a || page.querySelector('#v69-chips')) return;
  var head = page.querySelector('.viewhead');
  if (!head) return;
  v69CourtNames(page);
  /* "n on our list" in the head, a door to the list */
  var groups = v69ListGroups(a), n = groups.reduce(function (s, g) { return s + g.wines.length; }, 0);
  if (n) head.appendChild(v69Node(doc, '<p class="v69-n"><button type="button" class="v69-ndoor" id="v69-n" data-v69="jump" data-to="v69-list">' + v69Esc(v69CountWord(n)) + '</button></p>'));
  /* after In one minute: the list, the chapter, the Court's rows */
  var minute = page.querySelector('section.v56-minute') || page.querySelector('p.v39-lead') || head;
  var last = minute;
  [v69ListHtml(a), v69ChapterHtml(a), v69CourtHtml(a)].forEach(function (html) {
    if (!html) return;
    var node = v69Node(doc, html);
    v69After(last, node);
    last = node;
  });
  /* the reading: its own list hidden, an id for its chip */
  var reading = page.querySelector('div.v39-sections');
  if (reading && !reading.id) reading.id = 'v69-reading';
  var oldList = page.querySelector('#v39-sec-list');
  if (oldList && page.querySelector('#v69-list')) {
    oldList.hidden = true;
    var oc = page.querySelector('[data-v39="chip"][data-sec="v39-sec-list"]');
    if (oc) oc.hidden = true;
  }
  /* producers once, codex58's five folded under it */
  var five = page.querySelector('section.v58-five');
  var prods = v69ProducersHtml(a);
  if (prods) {
    var pn = v69Node(doc, prods);
    if (five) five.parentNode.insertBefore(pn, five);
    else v69After(reading || last, pn);
    if (five) {
      var fold = doc.createElement('details');
      fold.className = 'v28-q v69-five';
      fold.id = 'v69-five';
      fold.innerHTML = '<summary>' + v69Esc(v69W('prodFive')) + '</summary>';
      pn.appendChild(fold);
      fold.appendChild(five);
    }
  }
  /* one Study button: codex56's study row and codex55's study doors fold under More ways to study */
  var srow = page.querySelector('nav.v56-srow');
  var sgroup = page.querySelector('.v55-study');
  if (srow || sgroup) {
    var more = doc.createElement('details');
    more.className = 'v28-q v69-studymore';
    more.id = 'v69-studymore';
    more.innerHTML = '<summary>' + v69Esc(v69W('studyMore')) + '</summary>';
    var codex = page.querySelector('section.v55-codex');
    if (codex) codex.appendChild(more); else page.appendChild(more);
    if (sgroup) more.appendChild(sgroup);
    if (srow) { srow.style.top = ''; more.appendChild(srow); }
  }
  /* the chips, under codex32's sticky Back */
  var nav = v69Node(doc, v69ChipsHtml(doc, a));
  v69After(head, nav);
  var back = root.querySelector('.v32back');
  var top = back ? Math.round(back.getBoundingClientRect().height) : 0;
  if (top > 0) nav.style.top = top + 'px';
}

/* =========== 6. the offline boxes: off the Atlas, into More =========== */

var V69_ATLAS = { worldmap: 1, regions: 1, country: 1, region: 1, fieldatlas: 1, fieldmap: 1 };
function v69OfflineOff(root) {
  Array.prototype.forEach.call(root.querySelectorAll('.v45-storage, .v31-storage, .v31-storage-unavailable, p.v45-small'), function (n) {
    if (n.classList.contains('v45-small') && !/^Optional map downloads/.test(String(n.textContent || '').trim()) && !(n.closest && n.closest('.v45-storage'))) return;
    n.hidden = true;
  });
}
function v69MoreOffline(root) {
  var doc = v69Doc();
  var page = root.querySelector('.v32-root');
  if (!doc || !page || page.querySelector('#v69-offline')) return;
  var inner = '';
  try { if (typeof v31StorageHtml === 'function') inner += v31StorageHtml(); } catch (e) { }
  try { if (typeof v45StorageHtml === 'function') inner += v45StorageHtml(null); } catch (e) { }
  if (!inner) return;
  var sec = v69Node(doc, '<section class="v32-group v69-offline" id="v69-offline" aria-labelledby="v69-offline-h"><h3 class="secgroup v32-gh" id="v69-offline-h">' + v69Esc(v69W('offlineH')) + '</h3><div class="v69-offbox">' + inner + '</div></section>');
  var bak = page.querySelector('#v32-more-bak');
  var after = bak && bak.parentNode && bak.parentNode.tagName === 'SECTION' ? bak.parentNode : null;
  if (after) v69After(after, sec); else page.appendChild(sec);
  /* codex45's line names a control The regions does not have: hidden, and said again without it */
  Array.prototype.forEach.call(sec.querySelectorAll('.v45-storage p.v45-small'), function (p) {
    if (!/separate control/.test(String(p.textContent || ''))) return;
    p.hidden = true;
    v69After(p, v69Node(doc, '<p class="v45-small v69-offart">' + v69Esc(v69W('offlineArt')) + '</p>'));
  });
  try { if (typeof v31WireStorage === 'function') v31WireStorage(sec); } catch (e) { }
  try { if (typeof v31RefreshStorage === 'function') v31RefreshStorage(); } catch (e) { }
  try { if (typeof v45CheckStorage === 'function') v45CheckStorage(); } catch (e) { }
}

/* =========== 8. the Atlas root: one country list =========== */

/* the present list's wines by the root's country rows (a sheet's key) */
function v69CountryCounts() {
  var out = {};
  var wines = [];
  try {
    var read = function () { return (typeof v28House === 'function' && typeof v28Wines === 'function') ? v28Wines(v28House()) : []; };
    wines = (typeof v60Whole === 'function') ? v60Whole(read) : read();
  } catch (e) { wines = []; }
  v69List(wines).filter(v69Present).forEach(function (w) {
    var s = '';
    try { s = (typeof v39SlugFor === 'function') ? v39SlugFor(w.region) : ''; } catch (e) { s = ''; }
    if (!s) return;
    var a = v69Find(s);
    var k = a ? v69Str(a.sheet) : s;
    if (k) out[k] = (out[k] || 0) + 1;
  });
  return out;
}
function v69Root(root) {
  var doc = v69Doc();
  var page = root.querySelector('#v55-hub');
  if (!doc || !page || page.querySelector('#v69-rootmore')) return;
  var counts = v69CountryCounts();
  Array.prototype.forEach.call(page.querySelectorAll('.v56-countryrows [data-key]'), function (b) {
    var n = counts[b.getAttribute('data-key')] || 0;
    if (!n) return;
    var line = b.querySelector('.v25row-line');
    if (!line) { line = doc.createElement('span'); line.className = 'v25row-line'; b.appendChild(line); }
    var tag = doc.createElement('span');
    tag.className = 'v69-on';
    tag.setAttribute('data-v69n', String(n));
    tag.textContent = ' \u00b7 ' + v69CountWord(n);
    line.appendChild(tag);
  });
  var parts = ['section.v56-studydoors', 'section.v55-sheets', 'section.v55-regions'].map(function (q) { return page.querySelector(q); }).filter(Boolean);
  if (!parts.length) return;
  var door = doc.createElement('details');
  door.className = 'v69-rootmore';
  door.id = 'v69-rootmore';
  door.innerHTML = '<summary id="v69-rootmore-door"><span class="v25row-name">' + v69Esc(v69W('rootMore')) + '</span><span class="v25row-line">' + v69Esc(v69W('rootMoreLine')) + '</span></summary>';
  var countries = page.querySelector('section.v56-countries');
  if (countries) v69After(countries, door); else page.appendChild(door);
  parts.forEach(function (p) { door.appendChild(p); });
}

/* =========== after every draw =========== */

function v69AfterDraw() {
  var doc = v69Doc();
  if (!doc || typeof S === 'undefined' || !S) return;
  var root = doc.getElementById('app') || doc.body;
  if (!root) return;
  var view = S.view;
  if (view === 'region' || view === 'worldmap') {
    /* drawn before the house arrived: codex61's wake draws it again */
    try { if (typeof v61Cold === 'function' && v61Cold() && typeof V61_BOOT !== 'undefined' && V61_BOOT && V61_BOOT.drew) V61_BOOT.drew[view] = true; } catch (e) { }
  }
  if (view === 'region') {
    var slug = '';
    try { slug = (typeof v32Arg === 'function') ? v32Arg('region') : ''; } catch (e) { slug = ''; }
    if (slug) { try { v69RegionPage(root, slug); } catch (e) { } }
  }
  if (view === 'worldmap') { try { v69Root(root); } catch (e) { } }
  if (v69Own(V69_ATLAS, view)) { try { v69OfflineOff(root); } catch (e) { } }
  if (view === 'more') { try { v69MoreOffline(root); } catch (e) { } }
}
if (typeof render === 'function') {
  var _v69Render = render;
  render = function () {
    var out = _v69Render.apply(this, arguments);
    try { v69AfterDraw(); } catch (e) { }
    return out;
  };
}

/* =========== the taps =========== */

function v69Click(ev) {
  var t = ev && ev.target;
  var doc = v69Doc();
  /* a root chip or a search into the folded door opens it first */
  if (t && t.closest && t.closest('#v55-hub .v55-chips')) { var d0 = doc ? doc.getElementById('v69-rootmore') : null; if (d0) d0.open = true; }
  var node = t && t.closest ? t.closest('[data-v69]') : null;
  if (!node || node.disabled) return;
  var act = node.getAttribute('data-v69');
  if (act === 'jump') {
    ev.preventDefault();
    var to = doc ? doc.getElementById(node.getAttribute('data-to') || '') : null;
    if (!to) return;
    if (to.tagName === 'DETAILS') to.open = true;
    try { to.scrollIntoView({ block: 'start' }); } catch (e) { }
    /* the section lands under the sticky chips, never behind them */
    var nav = doc.getElementById('v69-chips');
    if (nav) { try { var gap = to.getBoundingClientRect().top-nav.getBoundingClientRect().bottom-8; if (gap < 0) window.scrollBy(0, gap); } catch (e) { } }
    return;
  }
  if (act === 'all') {
    ev.preventDefault();
    var page = node.closest('.v39-article');
    if (page) v69ReadAll(page, node.getAttribute('aria-pressed') !== 'true');
  }
}
function v69Input(ev) {
  var node = ev && ev.target;
  if (!node || node.id !== 'v55-find') return;
  var doc = v69Doc(), d = doc ? doc.getElementById('v69-rootmore') : null;
  if (d && v69Str(node.value)) d.open = true;
}
(function () {
  var doc = v69Doc();
  if (!doc || typeof doc.addEventListener !== 'function') return;
  try { doc.addEventListener('click', v69Click, true); doc.addEventListener('input', v69Input, true); } catch (e) { }
})();

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v69-style'); if (had && had.id === 'v69-style') return; }
  var css = document.createElement('style');
  css.id = 'v69-style';
  css.textContent = [
    '.wrap .v69-chips{position:sticky;top:0;z-index:6;background:var(--bg);margin:0 0 8px;padding:6px 0;display:flex;flex-wrap:wrap;gap:6px;max-width:100%}',
    '.wrap .v69-chips .v28-chip,.wrap .v69-chips .btn{flex:0 0 auto;min-height:44px;white-space:nowrap;margin:0}',
    '.wrap #v69-list,.wrap #v69-chapter,.wrap #v69-court,.wrap #v69-producers,.wrap #v69-reading,.wrap #v55-map-h,.wrap #v55-districts-h,.wrap #v56-minute-h{scroll-margin-top:170px}',
    '.wrap .v69-n{margin:6px 0 0}',
    '.wrap .v69-ndoor{background:none;border:0;padding:0;min-height:44px;color:var(--gold-soft);text-decoration:underline;cursor:pointer;font:inherit}',
    '.wrap .v69-chapter,.wrap .v69-court{margin:12px 0}',
    '.wrap .v69-lv > summary,.wrap .v69-rows > summary,.wrap .v69-five > summary,.wrap .v69-studymore > summary{cursor:pointer;min-height:44px}',
    '.wrap .v69-rowlist dt{font-weight:600;color:var(--gold-soft);margin-top:10px}',
    '.wrap .v69-rowlist dd{margin:2px 0 0}',
    '.wrap .v69-col{display:block;font-size:.9em;color:var(--parch2)}',
    '.wrap .v69-cell{margin:2px 0;padding-left:18px}',
    '.wrap .v69-blank{font-style:italic;color:var(--parch2)}',
    '.wrap .v69-list,.wrap .v69-producers{margin:16px 0}',
    '.wrap .v69-studymore .v56-srow{position:static;flex-wrap:wrap;overflow:visible}',
    '.wrap details.v69-rootmore{border:1px solid var(--line);border-radius:8px;padding:6px 10px;margin:0 0 14px}',
    '.wrap details.v69-rootmore > summary{cursor:pointer;min-height:44px}',
    '.wrap details.v69-rootmore > summary .v25row-name,.wrap details.v69-rootmore > summary .v25row-line{display:block}',
    '.wrap .v69-offbox{margin:4px 0 8px}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
