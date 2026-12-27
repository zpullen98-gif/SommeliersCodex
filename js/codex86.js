/* ================== CODEX LXXXVI: THE SOURCES' DATES AND RULES THAT MOVED ==================

   The review's wave 7i. Loaded after codex85.js and before boot.js, with its
   data file js/data-rules-moved.js (RULES_MOVED, built by
   .scripts/rules-moved/build-rules-moved.cjs from rules.json) loaded just
   before it. It edits no earlier layer and no data body; every wrapper is
   typeof guarded and outermost, and the layer declares with var and
   function only. Every string it shows lives in V86_WORDS (read by v86W);
   its CSS lives in its own v86-style element.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. THE TWO DATES. Every source of the region readings carries published
      (the edition or publication date, empty where none is known) and read
      (the date it was read), written by .scripts/regions/source-dates.cjs
      into the fragments and built into js/regions/<sheet>.json. Where a
      source holds a read date, the three source lists (codex39's sections,
      codex45's references from the regional reading and codex46's
      technique sources) say "published {date} · read {date}" in place of
      the asOf wording; an empty published is left out. asOf stays in the
      data, as it was.
   2. THE RECHECK. Each law section (an article's law, a country's ladder
      and labels, a technique's law and its deeper law) carries the date it
      falls due, a year after the latest read date of its sources (the
      owner's "A year after read"), built as recheck: { section: date }. The
      section says "Recheck by {date}", the earliest of its dates; once the
      device's date is past it, it says "Due a recheck". Never as wrong.
   3. RULES THAT MOVED (#/v/rulesmoved, arg a region slug or country key):
      every change of RULES_MOVED, newest first, each a card with its year,
      what it was, what it is now, its door to the region and its sources
      where the record does not hold it. A drill of the changes (rm:all, or
      rm:<slug> for one region's) on codex32's card screen: the front is the
      region, the year and what it was; the back is what it is now. A front
      shared by two changes with different answers is never dealt. Doors:
      the Atlas, Find ("rules", "changed", "moved") and each region or
      country page with a change.

   THE STORE. A drill answer is recorded with statRecord under its rm- id;
   codex27's house key test is widened to the rm- prefix, so no level, no
   Court bar and no sitting card counts it and no spaced review deals it.
   The stored level is never moved; no wine is drawn, so no past wine. */

var V86_WORDS = {
  srcBoth: 'published {published} \u00b7 read {read}',
  srcRead: 'read {read}',
  srcBothCap: 'Published {published} \u00b7 read {read}',
  srcReadCap: 'Read {read}',
  recheck: 'Recheck by {date}.',
  recheckLine: 'A year after its sources were read.',
  due: 'Due a recheck.',
  dueLine: 'It fell due on {date}, a year after its sources were read: read it again beside the regional authority.',
  month1: 'January', month2: 'February', month3: 'March', month4: 'April', month5: 'May', month6: 'June',
  month7: 'July', month8: 'August', month9: 'September', month10: 'October', month11: 'November', month12: 'December',
  pageH: 'Rules that moved',
  pageSub: '{n} changes, newest first',
  pageLead: 'Each card is one rule that changed: the year, what it was and what it is now, and where the Codex holds it.',
  regionSub: '{name}: {n} changes, newest first',
  regionSub1: '{name}: one change',
  allDoor: 'Every change',
  was: 'Was',
  now: 'Now',
  readRecord: 'Read {name}',
  sourcesH: 'Sources',
  drill: 'Drill these changes',
  drillAll: 'Drill every change',
  practice: 'Practice: nothing here counts toward a level, a Court bar or the sitting.',
  deck: 'Rules that moved',
  deckOne: 'Rules that moved: {name}',
  eyebrow: '{name}, {year}',
  front: 'It was: {was}',
  hint: 'What is the rule now?',
  backWas: 'It was: {was}',
  another: 'Another round',
  none: 'No change to drill here.',
  atlasRow: 'Rules that moved',
  atlasLine: 'The rules that changed, newest first, with a drill',
  regionDoor: 'Rules that moved here: {n}',
  regionDoor1: 'Rules that moved here: one',
  findH: 'Rules that moved',
  findLine: '{n} changes, newest first',
  findOne: '{name}, {year}'
};
function v86W(key, vars) {
  var s = Object.prototype.hasOwnProperty.call(V86_WORDS, key) ? V86_WORDS[key] : '';
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v86Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v86Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v86List(a) { return Array.isArray(a) ? a : []; }
function v86Str(s) { return typeof s === 'string' ? s.trim() : ''; }
function v86Doc() { try { return (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') ? document : null; } catch (e) { return null; } }
function v86Try(fn, dflt) { try { var v = fn(); return v == null ? dflt : v; } catch (e) { return dflt; } }
function v86Fold(s) { var x = String(s || '').toLowerCase(); try { x = x.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { } return x.replace(/[\u2018\u2019'`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
function v86OldEsc(s) { return (typeof v39Esc === 'function') ? v39Esc(s) : v86Esc(s); }
var V86 = { arg: '', from: null, shared: null };
var V86_FULL = /^(\d{4})-(\d\d)-(\d\d)$/;

/* =========== 1. the two dates =========== */

/* A date as the page says it: a year as it stands, a month as "February 2026", a day as "1 July 2023". */
function v86Date(s) {
  var v = v86Str(s), m;
  if ((m = V86_FULL.exec(v))) return Number(m[3]) + ' ' + v86W('month' + Number(m[2])) + ' ' + m[1];
  if ((m = /^(\d{4})-(\d\d)$/.exec(v))) return v86W('month' + Number(m[2])) + ' ' + m[1];
  return v;
}
/* The two dates of a source, or '' where it holds no read date (the asOf wording then stands). */
function v86Dates(s, cap) {
  if (!s || !V86_FULL.test(v86Str(s.read))) return '';
  var p = v86Str(s.published), r = v86Date(s.read);
  return p ? v86W(cap ? 'srcBothCap' : 'srcBoth', { published: v86Date(p), read: r }) : v86W(cap ? 'srcReadCap' : 'srcRead', { read: r });
}
/* Each <li> of a list, in order, with the source it was drawn from. */
function v86Items(html, rows, fn) {
  var parts = String(html || '').split('<li>');
  for (var k = 0; k < rows.length && k + 1 < parts.length; k++) {
    try { var s = rows[k], d = v86Dates(s, false); if (d) parts[k + 1] = fn(parts[k + 1], s, d); } catch (e) { }
  }
  return parts.join('<li>');
}
function v86After(part, find, add) {
  var at = part.indexOf(find);
  return at < 0 ? part : part.slice(0, at + find.length) + add + part.slice(at + find.length);
}
if (typeof v39Sources === 'function') {
  var _v86Sources = v39Sources;
  v39Sources = function (list) {
    var html = _v86Sources.apply(this, arguments);
    try {
      var rows = v86List(list).filter(function (s) { return s && v86Str(s.title); });
      return v86Items(html, rows, function (part, s, d) {
        var title = v86OldEsc(s.title);
        if (v86Str(s.asOf) && typeof v39W === 'function') {
          var old = title + ', ' + v86OldEsc(v39W('asOf', { date: s.asOf }));
          if (part.indexOf(old) >= 0) return part.replace(old, title + ', <span class="v86-dates">' + v86Esc(d) + '</span>');
        }
        return v86After(part, title, ', <span class="v86-dates">' + v86Esc(d) + '</span>');
      });
    } catch (e) { return html; }
  };
}
if (typeof v45CourseSources === 'function') {
  var _v86CourseSources = v45CourseSources;
  v45CourseSources = function (m) {
    var html = _v86CourseSources.apply(this, arguments);
    try {
      var rec = (typeof v45CourseRecord === 'function') ? v45CourseRecord(m) : null;
      if (!html || !rec) return html;
      var rows = v86List(rec.sources).filter(function (s) { return s && (typeof v45Https === 'function' ? v45Https(s.url) : /^https:\/\//.test(String(s.url || ''))); });
      return v86Items(html, rows, function (part, s) {
        var end = part.indexOf('</li>');
        if (end < 0) return part;
        var head = part.slice(0, end).replace(/ <span class="v45-small">[^<]*<\/span>$/, '');
        return head + ' <span class="v45-small v86-dates">' + v86Esc(v86Dates(s, true)) + '</span>' + part.slice(end);
      });
    } catch (e) { return html; }
  };
}
if (typeof v46Sources === 'function') {
  var _v86TechSources = v46Sources;
  v46Sources = function (rec, indexes) {
    var html = _v86TechSources.apply(this, arguments);
    try {
      var sources = v86List(rec && rec.sources);
      var chosen = Array.isArray(indexes) ? indexes : sources.map(function (_, i) { return i; });
      var rows = chosen.filter(function (i) { return sources[i]; }).map(function (i) { return sources[i]; });
      return v86Items(html, rows, function (part, s, d) {
        var title = v86OldEsc(s.title);
        var mine = title + ' \u00b7 <span class="v86-dates">' + v86Esc(d) + '</span>';
        if (s.asOf) {
          var old = title + ' \u00b7 ' + v86OldEsc(s.asOf);
          if (part.indexOf(old) >= 0) return part.replace(old, mine);
        }
        return part.indexOf(title) >= 0 ? part.replace(title, mine) : part;
      });
    } catch (e) { return html; }
  };
}

/* =========== 2. the recheck =========== */

/* The device's local date, YYYY-MM-DD. */
function v86Today() { var d = new Date(); var p = function (n) { return (n < 10 ? '0' : '') + n; }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
/* The date a record's law falls due: the earliest of its law sections' dates. */
function v86RecheckOf(rec) {
  var r = rec && rec.recheck, out = '';
  if (!r || typeof r !== 'object') return '';
  Object.keys(r).forEach(function (k) { var v = v86Str(r[k]); if (V86_FULL.test(v) && (!out || v < out)) out = v; });
  return out;
}
/* Due once the device's date is past the recheck date; on the day itself it is still Recheck by. */
function v86Due(date) { return !!date && v86Today() > date; }
function v86RecheckHtml(rec) {
  var date = v86RecheckOf(rec);
  if (!date) return '';
  if (v86Due(date)) return '<p class="v86-recheck v86-due" data-v86-recheck="' + v86Esc(date) + '" data-due="1"><b>' + v86Esc(v86W('due')) + '</b> ' + v86Esc(v86W('dueLine', { date: v86Date(date) })) + '</p>';
  return '<p class="v86-recheck" data-v86-recheck="' + v86Esc(date) + '" data-due="0"><b>' + v86Esc(v86W('recheck', { date: v86Date(date) })) + '</b> ' + v86Esc(v86W('recheckLine')) + '</p>';
}
if (typeof v39Details === 'function') {
  var _v86Details = v39Details;
  v39Details = function (id, title, body, open) {
    var args = Array.prototype.slice.call(arguments);
    try {
      if (id === 'v39-sec-law' && body && typeof v39PageRec === 'function') {
        var line = v86RecheckHtml(v39PageRec());
        if (line) args[2] = line + body;
      }
    } catch (e) { }
    return _v86Details.apply(this, args);
  };
}
if (typeof v46Section === 'function') {
  var _v86Section = v46Section;
  v46Section = function (rec, key, title, body, open) {
    var html = _v86Section.apply(this, arguments);
    try {
      if (key !== 'law' || !html) return html;
      var line = v86RecheckHtml(rec);
      var at = line ? html.indexOf('<div class="v46-body">') : -1;
      if (at >= 0) { at += '<div class="v46-body">'.length; return html.slice(0, at) + line + html.slice(at); }
    } catch (e) { }
    return html;
  };
}

/* =========== 3. rules that moved =========== */

var V86_VIEW = 'rulesmoved';
var V86_DECK_RE = /^rm:([a-z0-9-]+)$/;
var V86_ROUND = 10;
function v86Data() { return (typeof RULES_MOVED !== 'undefined' && Array.isArray(RULES_MOVED)) ? RULES_MOVED : []; }
function v86Rules() { return v86Data().filter(function (r) { return r && /^rm-[a-z0-9-]+$/.test(String(r.id || '')) && v86Str(r.was) && v86Str(r.now) && r.region; }); }
/* A region slug or a country key: its record, its name and the page it opens. */
function v86Place(key) {
  var a = v86Try(function () { return (typeof v39Find === 'function') ? v39Find(key) : null; }, null);
  if (a) return { view: 'region', arg: a.slug || key, name: v86Str(a.name) || key };
  var c = v86Try(function () { return (typeof v39CountryOf === 'function') ? v39CountryOf(key) : null; }, null);
  if (c) return { view: 'country', arg: (typeof v39CountryKey === 'function' ? v39CountryKey(c) : key) || key, name: v86Str(c.name) || key };
  return { view: '', arg: key, name: String(key || '') };
}
function v86Mine(key) { return v86Rules().filter(function (r) { return r.region === key; }); }

/* The page */
function v86Head(title, sub) {
  return (typeof v32Head === 'function') ? v32Head(title, sub) : '<div class="viewhead"><h2 tabindex="-1">' + v86Esc(title) + '</h2><div class="sub">' + v86Esc(sub) + '</div></div>';
}
function v86RuleHtml(r) {
  var p = v86Place(r.region);
  var html = '<article class="card v86-rule" id="' + v86Esc(r.id) + '" data-region="' + v86Esc(r.region) + '" data-year="' + v86Esc(r.year) + '">'
    + '<h3 class="v86-rule-h">' + v86Esc(v86W('eyebrow', { name: p.name, year: r.year })) + '</h3>'
    + '<p class="v86-was"><b>' + v86Esc(v86W('was')) + '</b> ' + v86Esc(r.was) + '</p>'
    + '<p class="v86-now"><b>' + v86Esc(v86W('now')) + '</b> ' + v86Esc(r.now) + '</p>';
  var src = v86List(r.sources).filter(function (s) { return s && v86Str(s.title); });
  if (src.length) {
    html += '<p class="v86-srch">' + v86Esc(v86W('sourcesH')) + '</p><ul class="v86-src">' + src.map(function (s) {
      var t = v86Esc(s.title) + (v86Str(s.publisher) ? ', ' + v86Esc(s.publisher) : '');
      return '<li>' + (/^https:\/\//.test(String(s.url || '')) ? '<a href="' + v86Esc(s.url) + '" target="_blank" rel="noopener">' + t + '</a>' : t) + '</li>';
    }).join('') + '</ul>';
  }
  if (p.view) html += '<p class="v86-doors"><button type="button" class="btn small ghost v86-door" data-v86="place" data-view="' + v86Esc(p.view) + '" data-key="' + v86Esc(p.arg) + '">' + v86Esc(v86W('readRecord', { name: p.name })) + '</button></p>';
  return html + '</article>';
}
function v86PageHtml(arg) {
  var key = v86Str(arg), mine = key ? v86Mine(key) : [];
  if (!mine.length) key = '';
  var list = key ? mine : v86Rules();
  var p = key ? v86Place(key) : null;
  var sub = p ? (list.length === 1 ? v86W('regionSub1', { name: p.name }) : v86W('regionSub', { name: p.name, n: list.length })) : v86W('pageSub', { n: list.length });
  var html = '<div class="v25page v32-root v86-page" id="v86-page" data-region="' + v86Esc(key) + '" data-n="' + list.length + '">' + v86Head(v86W('pageH'), sub)
    + '<p class="v86-lead">' + v86Esc(v86W('pageLead')) + '</p>';
  var deck = 'rm:' + (key || 'all');
  var acts = v86Cards(deck).length ? '<button type="button" class="btn gold" data-v86="deal" data-deck="' + v86Esc(deck) + '" id="v86-drill">' + v86Esc(v86W(key ? 'drill' : 'drillAll')) + '</button>' : '';
  if (key) acts += '<button type="button" class="btn ghost" data-v86="all" id="v86-all">' + v86Esc(v86W('allDoor')) + '</button>';
  if (acts) html += '<div class="v28-btnrow v86-acts">' + acts + '</div><p class="v86-practice">' + v86Esc(v86W('practice')) + '</p>';
  html += '<div class="v86-rules" id="v86-rules">' + list.map(v86RuleHtml).join('') + '</div>';
  return html + '</div>';
}
(function () {
  try {
    if (typeof V32_PARENT !== 'undefined' && V32_PARENT) V32_PARENT[V86_VIEW] = 'library';
    if (typeof V32_OWNER !== 'undefined' && V32_OWNER && v86Own(V32_OWNER, 'compendium')) V32_OWNER[V86_VIEW] = V32_OWNER.compendium;
    if (typeof V25_UNDER !== 'undefined' && V25_UNDER && v86Own(V25_UNDER, 'compendium')) V25_UNDER[V86_VIEW] = V25_UNDER.compendium;
    if (typeof V25_HUB !== 'undefined' && V25_HUB && v86Own(V25_HUB, 'compendium')) V25_HUB[V86_VIEW] = V25_HUB.compendium;
    if (typeof V25_AREA !== 'undefined' && V25_AREA && v86Own(V25_AREA, 'compendium')) V25_AREA[V86_VIEW] = V25_AREA.compendium;
  } catch (e) { }
  try {
    if (typeof V25_VIEWS !== 'undefined' && V25_VIEWS) V25_VIEWS[V86_VIEW] = function () {
      var html = v86PageHtml(V86.arg);
      if (typeof v32Build === 'function') return v32Build(html, function () { });
      var box = document.createElement('div');
      box.innerHTML = html;
      return box;
    };
    if (typeof V25_GO !== 'undefined' && V25_GO) V25_GO[V86_VIEW] = function (arg) { v86Open(arg == null ? '' : String(arg)); };
  } catch (e) { }
})();
if (typeof v32Apply === 'function') {
  var _v86Apply = v32Apply;
  v32Apply = function (r) {
    try { if (r && r.view === V86_VIEW) V86.arg = String(r.arg || ''); } catch (e) { }
    return _v86Apply.apply(this, arguments);
  };
}
if (typeof v32Arg === 'function') {
  var _v86Arg = v32Arg;
  v32Arg = function (v) {
    if (v === V86_VIEW) return String(V86.arg || '');
    return _v86Arg.apply(this, arguments);
  };
}
function v86Here() {
  var v = '', arg = '';
  try { v = S.view; arg = (typeof v32Arg === 'function') ? String(v32Arg(v) || '') : ''; } catch (e) { }
  return { view: v, arg: arg };
}
function v86Open(arg) {
  var here = v86Here();
  var inside = here.view === V86_VIEW || (here.view === 'housedeck' && S._v32run && v86DeckOf(S._v32run.deckId));
  if (!inside) V86.from = here;
  V86.arg = arg || '';
  if (typeof v32Go === 'function') v32Go({ view: V86_VIEW, arg: V86.arg }, 'push');
}

/* The drill */
function v86DeckOf(id) {
  var m = V86_DECK_RE.exec(String(id || ''));
  if (!m) return null;
  if (m[1] !== 'all' && !v86Mine(m[1]).length) return null;
  return { key: m[1] };
}
function v86IsHouseId(k) {
  if (typeof k !== 'string') return false;
  var bare = k.indexOf('|') > -1 ? k.slice(k.lastIndexOf('|') + 1) : k;
  return /^rm-[a-z0-9-]+$/.test(bare);
}
function v86Front(r) { return v86Fold(v86Place(r.region).name) + '|' + r.year + '|' + v86Fold(r.was); }
/* A front shared by two changes whose rule now differs is never dealt: one front, one right answer. */
function v86Shared() {
  var D = v86Data();
  if (V86.shared && V86.shared.d === D && V86.shared.n === D.length) return V86.shared.ids;
  var by = {}, ids = {};
  v86Rules().forEach(function (r) { var k = v86Front(r); (by[k] = by[k] || []).push(r); });
  Object.keys(by).forEach(function (k) {
    var nows = {};
    by[k].forEach(function (r) { nows[v86Fold(r.now)] = 1; });
    if (Object.keys(nows).length > 1) by[k].forEach(function (r) { ids[r.id] = 1; });
  });
  V86.shared = { d: D, n: D.length, ids: ids };
  return ids;
}
function v86Cards(deckId) {
  var d = v86DeckOf(deckId);
  if (!d) return [];
  var shared = v86Shared();
  var list = d.key === 'all' ? v86Rules() : v86Mine(d.key);
  return list.filter(function (r) { return !v86Own(shared, r.id); }).map(function (r) { return { kind: 'rm', id: r.id, deck: String(deckId), r: r }; });
}
function v86Key(id) {
  var q = { id: id, cat: 'Rules that moved', q: id };
  try { return (typeof qKey === 'function') ? qKey(q) : id; } catch (e) { return id; }
}
function v86Rec(id) { try { var k = v86Key(id); return (typeof ST !== 'undefined' && ST && ST.q && v86Own(ST.q, k)) ? ST.q[k] : null; } catch (e) { return null; } }
/* A round: the cards never asked first, then the ones last missed, then the rest, ten at most, each band shuffled. */
function v86Round(deckId) {
  var bands = [[], [], []];
  v86Cards(deckId).forEach(function (c) {
    var r = v86Rec(c.id);
    if (!r) bands[0].push(c); else if (Number(r.s) === 0) bands[1].push(c); else bands[2].push(c);
  });
  var out = [];
  bands.forEach(function (b) {
    var x = (typeof shuffle === 'function') ? shuffle(b.slice()) : b.slice();
    x.forEach(function (c) { if (out.length < V86_ROUND) out.push(c); });
  });
  return out;
}
function v86Record(card, ok) {
  try {
    if (typeof v27RecordHouse === 'function') return v27RecordHouse(card.id, 'Rules that moved', card.r.now, !!ok);
    if (typeof statRecord === 'function') statRecord({ id: card.id, cat: 'Rules that moved', q: card.r.now }, !!ok);
  } catch (e) { }
  return card.id;
}
function v86FaceHtml(card, run) {
  var r = card.r, p = v86Place(r.region);
  var eyebrow = v86Esc(v86W('eyebrow', { name: p.name, year: r.year }));
  if (!run.flip) {
    return '<button type="button" class="card v28-front v86-face" data-v32="flip" id="v32-face" data-rm="' + v86Esc(card.id) + '"><span class="v28-eyebrow v28-ink">' + eyebrow + '</span>'
      + '<span class="v28-fname v86-fwas">' + v86Esc(v86W('front', { was: r.was })) + '</span>'
      + '<span class="v28-fhint">' + v86Esc(v86W('hint')) + '</span></button>';
  }
  return '<div class="card v28-back v86-face" id="v32-face" data-rm="' + v86Esc(card.id) + '"><p class="v28-eyebrow v28-ink">' + eyebrow + '</p>'
    + '<h3 class="v28-bname" tabindex="-1" id="v32-ans">' + v86Esc(r.now) + '</h3>'
    + '<p class="v86-sub">' + v86Esc(v86W('backWas', { was: r.was })) + '</p></div>';
}
if (typeof v32CardFace === 'function') {
  var _v86CardFace = v32CardFace;
  v32CardFace = function (c, run) {
    if (c && c.kind === 'rm') { try { return v86FaceHtml(c, run); } catch (e) { return ''; } }
    return _v86CardFace.apply(this, arguments);
  };
}
/* At the end of a round, Another round in place of the Library's door. */
if (typeof v32CardHtml === 'function') {
  var _v86CardHtml = v32CardHtml;
  v32CardHtml = function () {
    var html = String(_v86CardHtml.apply(this, arguments) || '');
    try {
      var run = S._v32run;
      if (!run || !run.v32 || !v86DeckOf(run.deckId) || run.deck.length) return html;
      return html.replace(/<button type="button" class="btn ghost" data-v32="another">[^<]*<\/button>/, '<button type="button" class="btn ghost" data-v86="deal" data-deck="' + v86Esc(run.deckId) + '" id="v86-another">' + v86Esc(v86W('another')) + '</button>');
    } catch (e) { return html; }
  };
}
if (typeof v32DeckDef === 'function') {
  var _v86DeckDef = v32DeckDef;
  v32DeckDef = function (id) {
    var d = v86DeckOf(id);
    if (!d) return _v86DeckDef.apply(this, arguments);
    var def = { id: String(id), name: d.key === 'all' ? v86W('deck') : v86W('deckOne', { name: v86Place(d.key).name }), cards: [], kind: 'rm', learnt: 0 };
    try { def.cards = v86Cards(id); def.learnt = def.cards.filter(function (c) { var r = v86Rec(c.id); return !!(r && Number(r.s) >= 1); }).length; } catch (e) { def.cards = []; }
    return def;
  };
}
/* Got it or Again: the answer recorded under the card's rm- id, as a house drill. */
if (typeof v32Grade === 'function') {
  var _v86Grade = v32Grade;
  v32Grade = function (got) {
    var card = null;
    try { var run = S._v32run; if (run && run.v32 && run.flip && run.deck.length && v86DeckOf(run.deckId)) card = run.cards[run.deck[0]]; } catch (e) { card = null; }
    var out = _v86Grade.apply(this, arguments);
    try { if (card && card.kind === 'rm') v86Record(card, !!got); } catch (e) { }
    return out;
  };
}
/* Back: a drill to the page it was dealt from, the page to the screen it was opened from. */
if (typeof v32ParentRoute === 'function') {
  var _v86ParentRoute = v32ParentRoute;
  v32ParentRoute = function () {
    try {
      var run = S._v32run, d = null;
      if (S.view === 'housedeck' && run && run.v32) d = v86DeckOf(run.deckId);
      if (S.view === 'deck') d = v86DeckOf(S._v32deck);
      if (d) return { view: V86_VIEW, arg: d.key === 'all' ? '' : d.key };
      if (S.view === V86_VIEW && V86.from && V86.from.view && V86.from.view !== V86_VIEW) return { view: V86.from.view, arg: V86.from.arg };
    } catch (e) { }
    return _v86ParentRoute.apply(this, arguments);
  };
}
if (typeof v27IsHouseKey === 'function') {
  var _v86IsHouseKey = v27IsHouseKey;
  v27IsHouseKey = function (k) { return v86IsHouseId(k) || _v86IsHouseKey.apply(this, arguments); };
}
if (typeof v27IsHouseQ === 'function') {
  var _v86IsHouseQ = v27IsHouseQ;
  v27IsHouseQ = function (q) { return !!(q && v86IsHouseId(q.id)) || _v86IsHouseQ.apply(this, arguments); };
}
function v86Start(deckId) {
  if (!v86DeckOf(deckId) || typeof v32StartRun !== 'function') return false;
  var cards = v86Round(deckId);
  if (!cards.length) { if (typeof toast === 'function') toast(v86W('none')); return false; }
  return v32StartRun(deckId, { cards: cards, push: true, keepOrder: true });
}

/* The doors */
function v86Node(doc, html) { var t = doc.createElement('div'); t.innerHTML = html; return t.firstChild; }
function v86AtlasDoor(root) {
  var doc = v86Doc(), page = root.querySelector('#v55-hub');
  if (!doc || !page || page.querySelector('#v86-atlas') || !v86Rules().length) return;
  var node = v86Node(doc, '<ul class="v25rows v32rows v86-doorrow" id="v86-atlas"><li><button type="button" class="v25row" data-v86="open" data-key=""><span class="v25row-name">' + v86Esc(v86W('atlasRow')) + '</span><span class="v25row-line">' + v86Esc(v86W('atlasLine')) + '</span></button></li></ul>');
  var at = page.querySelector('#v81-atlas') || page.querySelector('#v78-atlas-door') || page.querySelector('#v69-rootmore') || page.querySelector('section.v56-countries');
  if (at && at.parentNode) at.parentNode.insertBefore(node, at.nextSibling); else page.appendChild(node);
}
function v86PlaceDoor(root) {
  var doc = v86Doc(), key = '';
  try { key = (typeof v32Arg === 'function') ? String(v32Arg(S.view) || '') : ''; } catch (e) { key = ''; }
  var mine = key ? v86Mine(key) : [];
  if (!doc || !mine.length || root.querySelector('#v86-door')) return;
  var page = root.querySelector('.v39-article') || root.querySelector('.v39-country') || root, head = page.querySelector('.viewhead');
  if (!head) return;
  var label = mine.length === 1 ? v86W('regionDoor1') : v86W('regionDoor', { n: mine.length });
  var node = v86Node(doc, '<p class="v86-placedoor" id="v86-door" data-key="' + v86Esc(key) + '"><button type="button" class="btn small ghost v86-door" data-v86="open" data-key="' + v86Esc(key) + '">' + v86Esc(label) + '</button></p>');
  head.appendChild(node);
}
function v86AfterDraw() {
  var doc = v86Doc();
  if (!doc || typeof S === 'undefined' || !S) return;
  var root = doc.getElementById('app') || doc.body;
  if (!root) return;
  if (S.view === 'worldmap' && !S.wmap) { try { v86AtlasDoor(root); } catch (e) { } }
  if (S.view === 'region' || S.view === 'country') { try { v86PlaceDoor(root); } catch (e) { } }
}
if (typeof v78AfterDraw === 'function') {
  var _v86AfterDraw = v78AfterDraw;
  v78AfterDraw = function () {
    var out = _v86AfterDraw.apply(this, arguments);
    try { v86AfterDraw(); } catch (e) { }
    return out;
  };
}
/* Find: "rules", "changed" or "moved"; the changes of a region the search names first. */
var V86_FIND = /(^| )(rules|changed|moved)( |$)/;
function v86FindHtml(q) {
  var f = v86Fold(q);
  if (!V86_FIND.test(f) || !v86Rules().length) return '';
  var padded = ' ' + f + ' ';
  var named = v86Rules().filter(function (r) {
    var p = v86Place(r.region), n = v86Fold(p.name), s = v86Fold(String(r.region).replace(/-/g, ' '));
    return (n.length >= 4 && padded.indexOf(' ' + n + ' ') >= 0) || (s.length >= 4 && padded.indexOf(' ' + s + ' ') >= 0);
  });
  var rows = named.slice(0, 6).map(function (r) {
    return '<li><button type="button" class="secbtn" data-v86="open" data-key="' + v86Esc(r.region) + '" data-rm="' + v86Esc(r.id) + '"><span>' + v86Esc(v86W('findOne', { name: v86Place(r.region).name, year: r.year })) + '</span><span class="n">' + v86Esc(r.now) + '</span></button></li>';
  }).join('');
  rows += '<li><button type="button" class="secbtn" data-v86="open" data-key=""><span>' + v86Esc(v86W('findH')) + '</span><span class="n">' + v86Esc(v86W('findLine', { n: v86Rules().length })) + '</span></button></li>';
  return '<section class="v86-find" id="v86-find"><h3 class="secgroup">' + v86Esc(v86W('findH')) + '</h3><ul class="v32hits">' + rows + '</ul></section>';
}
if (typeof v32SearchResults === 'function') {
  var _v86SearchResults = v32SearchResults;
  v32SearchResults = function (q) {
    var html = _v86SearchResults.apply(this, arguments);
    try { var add = v86FindHtml(q); if (add) html = add + (html || ''); } catch (e) { }
    return html;
  };
}

/* =========== the taps =========== */

function v86Click(ev) {
  var t = ev && ev.target;
  var node = t && t.closest ? t.closest('[data-v86]') : null;
  if (!node || node.disabled) return;
  var act = node.getAttribute('data-v86');
  if (['open', 'all', 'deal', 'place'].indexOf(act) < 0) return;
  ev.preventDefault();
  if (typeof ev.stopPropagation === 'function') ev.stopPropagation();
  try { if (typeof v32Remember === 'function') v32Remember(node); } catch (e) { }
  if (act === 'open') { v86Open(node.getAttribute('data-key') || ''); return; }
  if (act === 'all') { V86.arg = ''; if (typeof v32Go === 'function') v32Go({ view: V86_VIEW, arg: '' }, 'push'); return; }
  if (act === 'deal') { v86Start(node.getAttribute('data-deck') || ''); return; }
  if (act === 'place') {
    var view = node.getAttribute('data-view') || '', key = node.getAttribute('data-key') || '';
    if ((view === 'region' || view === 'country') && key && typeof v32Go === 'function') v32Go({ view: view, arg: key }, 'push');
  }
}
(function () {
  var doc = v86Doc();
  if (!doc || typeof doc.addEventListener !== 'function') return;
  try { doc.addEventListener('click', v86Click, true); } catch (e) { }
})();

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v86-style'); if (had && had.id === 'v86-style') return; }
  var css = document.createElement('style');
  css.id = 'v86-style';
  css.textContent = [
    '.wrap .v86-page,.wrap .v86-face,.wrap .v86-recheck,.wrap .v86-find,.wrap .v86-placedoor{overflow-wrap:anywhere;max-width:100%}',
    '.wrap .v86-recheck{margin:0 0 10px;padding:6px 10px;border-left:3px solid var(--line,#5a4c38)}',
    '.wrap .v86-due{border-left-color:var(--gold,#c9a45c)}',
    '.wrap .v86-lead,.wrap .v86-practice,.wrap .v86-sub{margin:6px 0}',
    '.wrap .v86-practice,.wrap .v86-sub{font-size:.95em;opacity:.9}',
    '.wrap .v86-rules{display:flex;flex-direction:column;gap:10px;margin:10px 0}',
    '.wrap .v86-rule{text-align:left;margin:0}',
    '.wrap .v86-rule-h{margin:0 0 6px}',
    '.wrap .v86-rule p{margin:4px 0}',
    '.wrap .v86-srch{font-weight:600}',
    '.wrap .v86-src{margin:4px 0;padding-left:18px}',
    '.wrap .v86-doors{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0}',
    '.wrap .v86-door{min-height:44px;max-width:100%;white-space:normal;text-align:left}',
    '.wrap .v86-face{text-align:left}',
    '.wrap .v86-doorrow{margin:10px 0}',
    '.wrap .v86-placedoor{margin:8px 0}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
