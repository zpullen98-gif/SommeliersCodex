/* ================== CODEX XC: OLDER ROOMS ==================

   The review's Wave 8, its content half: the old producer rows, the Terroir
   rows and the map tables, measured, and the typed founding facts of the
   house's producers. Loaded after codex89.js and before boot.js; its data
   file, js/data-founding.js (FOUNDING, built by
   .scripts/founding/build-founding.cjs), is loaded just before it. It edits
   no earlier layer and no data file; every wrapper is typeof guarded and
   outermost, and the layer declares with var and function only. Every
   string it shows lives in V90_WORDS, V90_ROOMS or V90_VOICE.

   THE OWNER'S RULE: nothing is deleted. A room that only repeats a newer one
   comes off the main menus and is kept whole under one Older rooms door in
   More; every old address still opens it. .scripts/older-rooms/MEASURE.md
   says which rooms repeat, by count, and which stay.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. OLDER ROOMS (#/v/olderrooms), a door in More: each folded room with one
      line on what it holds and where its newer home is, a door to the room
      as it is now. The folded rooms are the Terroir Atlas (#/v/terroir,
      TERROIR, 61 rows) and the old Producer Codex (PRODUCERS, 75 rows),
      which has had no address since codex16 and opens whole at
      #/v/oldproducers, drawn by reference.js's own prodView unchanged.
   2. AN OLDER ROOM SAYS SO: at the top of each, "An older room, kept whole.
      Its newer home: ..." and a door there. The room below is the published
      draw, whole.
   3. NO DOOR ON A MAIN MENU: after each draw of Home, the Library, More, the
      Atlas root and the bar's other roots, a door to a folded room is taken
      off the page (never out of the code). Find still finds the rooms, in a
      group of its own, Older rooms.
   4. FOUNDING FACTS on the house producer's page (codex38), the Producers
      index row (codex67) and the flagship's page (codex58): one line,
      Founded {year} by {foundedBy}, {place}, leaving out an empty part, the
      note and the sources folded beneath; nothing where every part is
      empty. A published print of the year is replaced only when it says
      the typed year and nothing more; a print that says more stays beside
      the line; a print whose year differs stays, and the line leaves its
      year out.
   5. THE LIBRARY'S VOICE: a few shown strings of published layers held to
      the house rules (no selling word, British spelling, no living person
      named), each an exact replacement of one string that must match once
      (V90_VOICE); the hand-held reference.js is swept by
      .scripts/older-rooms/voice.cjs. The stored level is never moved, and
      no past wine or dish is drawn. */

var V90_WORDS = {
  olderH: 'Older rooms',
  olderSub: 'Kept whole, each one door from its newer home',
  olderLead: 'Each room here repeats what a newer room now holds. Nothing in it is cut: it opens whole, as it always did.',
  newer: 'Its newer home: {home}, {line}.',
  moreH: 'Older rooms',
  moreRow: 'Older rooms',
  moreLine: 'Rooms kept whole whose facts now stand in a newer room',
  line: 'An older room, kept whole. Its newer home: ',
  findGroup: 'Older rooms',
  findLine: 'An older room: {holds}. Its newer home: {home}',
  founded: 'Founded',
  by: 'by',
  sources: 'The founding, its sources'
};
var V90_ROOMS = [
  { key: 'terroir', view: 'terroir', name: 'The Terroir Atlas', holds: '61 regions in nine countries, each with its climate, its soil and the feature behind its wine', home: 'The Wine Atlas', homeView: 'worldmap', homeLine: 'each region\'s page and the map sheets\' guides', words: 'terroir atlas climate soil soils older rooms' },
  { key: 'oldproducers', view: 'oldproducers', name: 'The Producer Codex', holds: '75 producers in ten groups, each with its signature bottling and how it tastes', home: 'The Producers', homeView: 'producers', homeLine: 'every producer by country, with its wines and its traps', words: 'producer codex producers older rooms' }
];
/* the views a door to a folded room is taken off */
var V90_MAIN = ['home', 'library', 'more', 'worldmap', 'brennans', 'cms', 'grapes'];
var V90_DOORS = ['[data-go="terroir"]', '[data-go="oldproducers"]', '#m-terroir'];
/* exact replacements of shown strings held in published layers: [holder, old, new]. {who} in an old string stands
   for a living person's name (capitalised words, joined by and), matched and never written here. */
var V90_VOICE = [
  ['V39_WORDS', 'Faults, glassware, bottle sizes, temperatures, decanting, aperitifs, digestifs, spirits and the classic cocktails', 'Faults, glassware, bottle sizes, temperatures, decanting, aperitifs, digestifs, spirits and the cocktails'],
  ['CMP_SECTIONS', 'The famous rocks and everything that grows best in them', 'The rocks and everything that grows in them'],
  ['VIDEOS', '{who}\'s format shows honest reasoning, including wrong turns.', 'The format shows honest reasoning, including wrong turns.'],
  ['VIDEOS', 'See riddling, disgorgement, and dosage instead of memorizing them.', 'See riddling, disgorgement, and dosage instead of memorising them.'],
  ['VIDEOS', 'Muscadet and sur lie aging', 'Muscadet and sur lie ageing'],
  ['VIDEOS', 'Rioja\'s aging categories', 'Rioja\'s ageing categories'],
  ['VIDEOS', 'Icewine harvest at \u22128\u00b0C', 'Icewine harvest at minus 8\u00b0C'],
  ['VIDEOS', 'Classic cocktail specs demonstrated', 'Cocktail specs demonstrated'],
  ['VIDEOS', 'Judging color and rim', 'Judging colour and rim'],
  ['VIDEOS', 'Bag, number, randomize: how to practice honestly solo or with friends.', 'Bag, number, randomise: how to practise honestly solo or with friends.'],
  ['VIDEOS', 'Classic blind-tasting traps', 'Blind-tasting traps'],
  ['VIDEOS', 'Watch the Nebbiolo comparison come alive: pale color, firm tannin, tomato leaf.', 'Watch the Nebbiolo comparison come alive: pale colour, firm tannin, tomato leaf.'],
  ['vidView', 'The panel\'s standing channel picks: GuildSomm for service and theory, Wine Folly for visual fundamentals, {who} for regions and tasting. Search their names alongside any topic above.', 'The panel\'s standing channel picks: GuildSomm for service and theory, Wine Folly for visual fundamentals, and two Masters of Wine for regions and tasting. Search GuildSomm and Wine Folly by their names alongside any topic above.']
];

function v90W(key, vars) {
  var s = Object.prototype.hasOwnProperty.call(V90_WORDS, key) ? V90_WORDS[key] : '';
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v90Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v90Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v90Str(s) { return typeof s === 'string' ? s.trim() : ''; }
function v90Room(key) {
  for (var i = 0; i < V90_ROOMS.length; i++) if (V90_ROOMS[i].key === key) return V90_ROOMS[i];
  return null;
}
function v90Fold(s) {
  var t = String(s || '').toLowerCase();
  try { t = t.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { }
  return t.replace(/[^a-z0-9]+/g, ' ').trim();
}
var V90 = { voiced: [], missed: [] };

/* =========== 1. the Older rooms page and its door in More =========== */

function v90Head(title, sub) {
  try { if (typeof v32Head === 'function') return v32Head(title, sub); } catch (e) { }
  return '<div class="viewhead"><h2 tabindex="-1">' + v90Esc(title) + '</h2>' + (sub ? '<div class="sub">' + v90Esc(sub) + '</div>' : '') + '</div>';
}
function v90PageHtml() {
  var rows = V90_ROOMS.map(function (r) {
    return '<li><button class="v25row" type="button" data-v90="room" data-room="' + v90Esc(r.key) + '" id="v90-room-' + v90Esc(r.key) + '">'
      + '<span class="v25row-name">' + v90Esc(r.name) + '</span><span class="v25row-line">' + v90Esc(r.holds) + '. ' + v90Esc(v90W('newer', { home: r.home, line: r.homeLine })) + '</span></button></li>';
  }).join('');
  return '<div class="v25page v32-root v90-page" id="v90-page" data-n="' + V90_ROOMS.length + '">' + v90Head(v90W('olderH'), v90W('olderSub'))
    + '<p class="v32-line v90-lead">' + v90Esc(v90W('olderLead')) + '</p><ul class="v25rows v32rows v90-rooms">' + rows + '</ul></div>';
}
function v90MoreHtml() {
  return '<section class="v32-group v90-moregroup" id="v90-more" aria-labelledby="v90-more-h"><h3 class="secgroup v32-gh" id="v90-more-h">' + v90Esc(v90W('moreH')) + '</h3>'
    + '<ul class="v25rows v32rows"><li><button class="v25row" type="button" data-v90="older" id="v90-more-row"><span class="v25row-name">' + v90Esc(v90W('moreRow')) + '</span><span class="v25row-line">' + v90Esc(v90W('moreLine')) + '</span></button></li></ul></section>';
}
if (typeof v32MoreHtml === 'function') {
  var _v90MoreHtml = v32MoreHtml;
  v32MoreHtml = function () {
    var html = _v90MoreHtml.apply(this, arguments);
    try {
      var s = String(html || '');
      if (!s || s.indexOf('id="v90-more"') >= 0) return html;
      var a = s.indexOf('<section class="v32-group v67-moregroup"'), b = a >= 0 ? s.indexOf('</section>', a) : -1;
      if (b >= 0) return s.slice(0, b + 10) + v90MoreHtml() + s.slice(b + 10);
      var end = s.lastIndexOf('</div>');
      return end < 0 ? s + v90MoreHtml() : s.slice(0, end) + v90MoreHtml() + s.slice(end);
    } catch (e) { return html; }
  };
}

/* =========== 2. an older room says so =========== */

function v90LineNode(key) {
  var r = v90Room(key);
  if (!r || typeof document === 'undefined') return null;
  var p = document.createElement('p');
  p.className = 'v32-line v90-older';
  p.id = 'v90-older-line';
  p.setAttribute('data-v90-room', r.key);
  p.innerHTML = v90Esc(v90W('line')) + '<button type="button" class="v28-link v90-home" data-v90="home" data-room="' + v90Esc(r.key) + '" id="v90-home">' + v90Esc(r.home) + '</button>';
  return p;
}
function v90Mark(node, key) {
  try {
    if (!node || typeof node.querySelector !== 'function') return node;
    var line = v90LineNode(key);
    if (!line) return node;
    var head = node.querySelector('.viewhead');
    if (head && head.parentNode) head.parentNode.insertBefore(line, head.nextSibling);
    else node.insertBefore(line, node.firstChild);
  } catch (e) { }
  return node;
}
if (typeof refView === 'function') {
  var _v90RefView = refView;
  refView = function () { return v90Mark(_v90RefView.apply(this, arguments), 'terroir'); };
}
/* the old Producer Codex: reference.js's own draw, the one codex16 rebound */
function v90OldProducers() {
  var draw = (typeof _v16ProdView === 'function') ? _v16ProdView : null;
  var node = null;
  try { node = draw ? draw() : null; } catch (e) { node = null; }
  if (!node && typeof document !== 'undefined') { node = document.createElement('div'); node.innerHTML = v90Head(v90Room('oldproducers').name, ''); }
  return v90Mark(node, 'oldproducers');
}
(function () {
  try {
    if (typeof V32_PARENT !== 'undefined' && V32_PARENT) { V32_PARENT.olderrooms = 'more'; V32_PARENT.oldproducers = 'olderrooms'; }
    ['V32_OWNER', 'V25_UNDER', 'V25_HUB', 'V25_AREA'].forEach(function (n) {
      var o = null;
      try { o = (typeof window !== 'undefined' && window) ? window[n] : null; } catch (e) { o = null; }
      if (o && typeof o === 'object' && v90Own(o, 'record')) { o.olderrooms = o.record; o.oldproducers = o.record; }
    });
  } catch (e) { }
  try {
    if (typeof V25_VIEWS !== 'undefined' && V25_VIEWS) {
      V25_VIEWS.olderrooms = function () {
        var html = v90PageHtml();
        if (typeof v32Build === 'function') return v32Build(html, function () { });
        var box = document.createElement('div');
        box.innerHTML = html;
        return box;
      };
      V25_VIEWS.oldproducers = function () { return v90OldProducers(); };
    }
    if (typeof V25_GO !== 'undefined' && V25_GO) {
      V25_GO.olderrooms = function () { v32Go({ view: 'olderrooms', arg: '' }, 'push'); };
      V25_GO.oldproducers = function () { v32Go({ view: 'oldproducers', arg: '' }, 'push'); };
    }
  } catch (e) { }
})();

/* =========== 3. no door on a main menu; Find still finds them =========== */

function v90Strip() {
  if (typeof document === 'undefined' || typeof S === 'undefined' || !S) return 0;
  if (V90_MAIN.indexOf(S.view) < 0 || (S.view === 'worldmap' && S.wmap)) return 0;
  var app = document.getElementById('app') || document.body, n = 0;
  if (!app || typeof app.querySelectorAll !== 'function') return 0;
  Array.prototype.forEach.call(app.querySelectorAll(V90_DOORS.join(',')), function (node) {
    if (node.closest && node.closest('#v90-more')) return;
    var li = node.closest ? node.closest('li') : null;
    var gone = (li && li.querySelectorAll(V90_DOORS.join(',')).length === li.querySelectorAll('button,a').length) ? li : node;
    if (gone.parentNode) { gone.parentNode.removeChild(gone); n++; }
  });
  return n;
}
if (typeof render === 'function') {
  var _v90Render = render;
  render = function () {
    var out = _v90Render.apply(this, arguments);
    try { v90Strip(); } catch (e) { }
    return out;
  };
}
function v90FindRows(query) {
  var tokens = v90Fold(query).split(' ').filter(Boolean);
  if (!tokens.length || v90Fold(query).length < 3) return [];
  return V90_ROOMS.filter(function (r) {
    var hay = ' ' + v90Fold(r.name + ' ' + r.words) + ' ';
    return tokens.every(function (t) { return hay.indexOf(' ' + t) >= 0; });
  }).map(function (r) {
    return { title: r.name, line: v90W('findLine', { holds: r.holds, home: r.home }), hay: '', name: v90Fold(r.name), kind: 'v90', arg: r.key, extra: 'older', v90: { room: r.key } };
  });
}
if (typeof v44Results === 'function') {
  var _v90Results = v44Results;
  v44Results = function (query) {
    var groups = _v90Results.apply(this, arguments) || [];
    try {
      var rows = v90FindRows(query);
      if (rows.length) groups = groups.concat([{ key: 'v90older', title: v90W('findGroup'), rows: rows, limit: 3 }]);
    } catch (e) { }
    return groups;
  };
}
if (typeof v44ResultHtml === 'function') {
  var _v90ResultHtml = v44ResultHtml;
  v44ResultHtml = function (row, key) {
    try {
      if (row && row.v90) return '<li><button type="button" class="secbtn v44-hit v90-hit" data-v90="room" data-room="' + v90Esc(row.v90.room) + '" id="' + v90Esc(key) + '"><span>' + v90Esc(row.title) + '</span><span class="n">' + v90Esc(row.line) + '</span></button></li>';
    } catch (e) { }
    return _v90ResultHtml.apply(this, arguments);
  };
}

/* =========== 4. the founding facts =========== */

function v90Founding(key) {
  try { return (typeof FOUNDING !== 'undefined' && FOUNDING && v90Own(FOUNDING, key)) ? FOUNDING[key] : null; } catch (e) { return null; }
}
function v90JoinKey(src, id) {
  try {
    if (typeof v67Key === 'function') return v67Key(src, String(id || ''));
    var J = (typeof CODEX_JOIN !== 'undefined') ? CODEX_JOIN : null, v = J && J[src] && v90Own(J[src], id) ? J[src][id] : '';
    return Array.isArray(v) ? String(v[0]) : String(v || '');
  } catch (e) { return ''; }
}
/* the line from the typed fields, each empty part left out; the year left out when told to */
function v90FoundLine(f, noYear) {
  if (!f) return '';
  var year = noYear ? '' : v90Str(f.founded), by = v90Str(f.foundedBy), place = v90Str(f.place);
  var head = (year || by) ? [v90W('founded'), year, by ? v90W('by') + ' ' + by : ''].filter(Boolean).join(' ') : '';
  return [head, place].filter(Boolean).join(', ');
}
function v90FirstYear(s) { var m = /\b(1[0-9]{3}|20[0-9]{2})\b/.exec(String(s || '')); return m ? m[1] : ''; }
/* a published print against the typed record: none, same (replaced), more (kept beside), differ (kept; no year) */
function v90Agree(print, f) {
  var t = v90Str(print).replace(/[\s.]+$/, ''), y = v90FirstYear(t), by = v90Str(f && f.foundedBy), yr = v90Str(f && f.founded);
  if (!t) return 'none';
  if (!y) return 'more';
  if (!yr || y !== yr) return 'differ';
  if (t === yr || (by && (t === yr + ', ' + v90W('by') + ' ' + by || t === yr + ' ' + v90W('by') + ' ' + by))) return 'same';
  return 'more';
}
function v90SourceHtml(s) {
  var title = v90Str(s && s.title), url = v90Str(s && s.url);
  if (!title) return '';
  if (/^https?:\/\//.test(url)) return '<li><a href="' + v90Esc(url) + '" target="_blank" rel="noopener">' + v90Esc(title) + '</a></li>';
  return '<li>' + v90Esc(title) + '</li>';
}
function v90FoundHtml(key, where, noYear) {
  var f = v90Founding(key);
  var line = v90FoundLine(f, noYear);
  if (!line) return '';
  var srcs = (Array.isArray(f.sources) ? f.sources : []).map(v90SourceHtml).filter(Boolean);
  var note = v90Str(f.note);
  var fold = (srcs.length || note) ? '<details class="v28-q v90-found-src"><summary class="secbtn">' + v90Esc(v90W('sources')) + '</summary>'
    + (note ? '<p class="v90-found-note">' + v90Esc(note) + '</p>' : '') + (srcs.length ? '<ul class="v90-src">' + srcs.join('') + '</ul>' : '') + '</details>' : '';
  return '<section class="v90-found" data-v90-found="' + v90Esc(key) + '" id="v90-found-' + v90Esc(where) + '"><p class="v90-found-line">' + v90Esc(line) + '</p>' + fold + '</section>';
}
/* a print taken off the page once, and its list with it when nothing is left in it */
function v90Unprint(html, dt, dd, cls) {
  var pair = '<dt>' + dt + '</dt><dd>' + dd + '</dd>';
  var at = html.indexOf(pair);
  if (at < 0 || html.indexOf(pair, at + 1) >= 0) return null;
  var out = html.slice(0, at) + html.slice(at + pair.length);
  return out.split('<dl class="' + cls + '"></dl>').join('');
}

/* the house producer's page */
if (typeof v38ProfileHtml === 'function') {
  var _v90HouseProfile = v38ProfileHtml;
  v38ProfileHtml = function (h, r) {
    var html = _v90HouseProfile.apply(this, arguments);
    try {
      var key = r && r.id ? v90JoinKey('house', r.id) : '', f = key ? v90Founding(key) : null;
      if (!f || typeof html !== 'string') return html;
      var cls = v90Agree(r.founded, f);
      if (cls === 'same') {
        var cut = v90Unprint(html, (typeof v38W === 'function' ? v38W('founded') : 'Founded'), (typeof v38Esc === 'function' ? v38Esc(r.founded) : v90Esc(r.founded)), 'v28-dl');
        if (cut === null) cls = 'more'; else html = cut;
      }
      var block = v90FoundHtml(key, 'house', cls === 'differ');
      var mark = '<div class="v38-body">', at = html.indexOf(mark);
      if (block && at >= 0) html = html.slice(0, at + mark.length) + block + html.slice(at + mark.length);
    } catch (e) { }
    return html;
  };
}
/* the Producers index row */
if (typeof v67RowHtml === 'function') {
  var _v90RowHtml = v67RowHtml;
  v67RowHtml = function (k) {
    var html = _v90RowHtml.apply(this, arguments);
    try {
      var block = k && k.key ? v90FoundHtml(k.key, 'ix-' + k.key, false) : '';
      var mark = '<div class="v67-body">', at = typeof html === 'string' ? html.indexOf(mark) : -1;
      if (block && at >= 0) html = html.slice(0, at + mark.length) + block + html.slice(at + mark.length);
    } catch (e) { }
    return html;
  };
}
/* the flagship's page, once its group is on the device */
(function () {
  if (typeof V58_VIEWS === 'undefined' || !V58_VIEWS || !V58_VIEWS.flagship || typeof V58_VIEWS.flagship.draw !== 'function') return;
  var drawn = V58_VIEWS.flagship.draw;
  V58_VIEWS.flagship.draw = function (arg) {
    var html = drawn.apply(this, arguments);
    try {
      var id = String(arg || '');
      if (typeof html !== 'string' || html.indexOf('data-v58-flagship=') < 0) return html;
      var key = v90JoinKey('flag', id), f = key ? v90Founding(key) : null;
      if (!f) return html;
      var r = (typeof FLAGSHIPS !== 'undefined' && FLAGSHIPS && v90Own(FLAGSHIPS, id)) ? FLAGSHIPS[id] : null;
      var print = v90Str(r && r.founded);
      var cls = v90Agree(print, f);
      if (cls === 'same') {
        var cut = v90Unprint(html, (typeof v58W === 'function' ? v58W('founded') : 'Founded'), (typeof v58Esc === 'function' ? v58Esc(print) : v90Esc(print)), 'v58-facts');
        if (cut === null) cls = 'more'; else html = cut;
      }
      var block = v90FoundHtml(key, 'flag', cls === 'differ');
      var mark = '<section class="v58-table"', at = html.indexOf(mark);
      if (block && at >= 0) html = html.slice(0, at) + block + html.slice(at);
    } catch (e) { }
    return html;
  };
})();

/* =========== 5. the Library's voice =========== */

var V90_WHO = '[A-Z][A-Za-z\\u00c0-\\u024f.]*(?: (?:and )?[A-Z][A-Za-z\\u00c0-\\u024f.]*){1,6}';
function v90Pattern(old) {
  var parts = String(old).split('{who}').map(function (p) { return p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); });
  return new RegExp('^' + parts.join(V90_WHO) + '$');
}
/* every string under a holder that the old string matches, with where it stands */
function v90Hits(o, re, depth, out) {
  if (!o || typeof o !== 'object' || depth > 6) return out;
  Object.keys(o).forEach(function (k) {
    if (typeof o[k] === 'string' && re.test(o[k])) out.push([o, k]);
    else if (o[k] && typeof o[k] === 'object') v90Hits(o[k], re, depth + 1, out);
  });
  return out;
}
(function () {
  var holders = {};
  try { if (typeof V39_WORDS !== 'undefined') holders.V39_WORDS = V39_WORDS; } catch (e) { }
  try { if (typeof CMP_SECTIONS !== 'undefined') holders.CMP_SECTIONS = CMP_SECTIONS; } catch (e) { }
  try { if (typeof VIDEOS !== 'undefined') holders.VIDEOS = VIDEOS; } catch (e) { }
  V90_VOICE.forEach(function (c) {
    if (c[0] === 'vidView') return;
    var hits = holders[c[0]] ? v90Hits(holders[c[0]], v90Pattern(c[1]), 0, []) : [];
    if (hits.length === 1) { V90.voiced.push({ was: hits[0][0][hits[0][1]], now: c[2] }); hits[0][0][hits[0][1]] = c[2]; }
    else V90.missed.push(c[1]);
  });
})();
/* the Video Scriptorium's closing note, drawn by vidView: its text node replaced when it reads exactly the old */
if (typeof vidView === 'function') {
  var _v90VidView = vidView;
  vidView = function () {
    var v = _v90VidView.apply(this, arguments);
    try {
      V90_VOICE.forEach(function (c) {
        if (c[0] !== 'vidView' || !v || typeof v.querySelectorAll !== 'function') return;
        var re = v90Pattern(c[1]);
        var hit = Array.prototype.filter.call(v.querySelectorAll('.fmtnote'), function (n) { return re.test(n.textContent); });
        if (hit.length !== 1) return;
        var was = hit[0].textContent;
        hit[0].textContent = c[2];
        if (!V90.voiced.some(function (x) { return x.now === c[2]; })) V90.voiced.push({ was: was, now: c[2] });
      });
    } catch (e) { }
    return v;
  };
}

/* =========== the clicks and the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.addEventListener !== 'function') return;
  document.addEventListener('click', function (e) {
    var t = e && e.target;
    var node = t && typeof t.closest === 'function' ? t.closest('[data-v90]') : null;
    if (!node || node.disabled || typeof v32Go !== 'function') return;
    var act = node.getAttribute('data-v90'), r = v90Room(node.getAttribute('data-room') || '');
    if (typeof e.preventDefault === 'function') e.preventDefault();
    try { if (typeof v32Remember === 'function') v32Remember(node); } catch (x) { }
    if (act === 'older') { v32Go({ view: 'olderrooms', arg: '' }, 'push'); return; }
    if (act === 'room' && r) { v32Go({ view: r.view, arg: '' }, 'push'); return; }
    if (act === 'home' && r) { v32Go({ view: r.homeView, arg: '' }, 'push'); }
  });
})();
(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function' && document.getElementById('v90-style')) return;
  var css = document.createElement('style');
  css.id = 'v90-style';
  css.textContent = [
    '.wrap .v90-older{margin:8px 0 12px;overflow-wrap:anywhere}',
    '.wrap .v90-home{min-height:44px}',
    '.wrap .v90-found{margin:8px 0 12px;max-width:100%;overflow-wrap:anywhere}',
    '.wrap .v90-found-line{margin:0 0 4px}',
    '.wrap .v90-src{margin:4px 0 0;padding-left:18px}',
    '.wrap .v90-src a{overflow-wrap:anywhere}'
  ].join('\n');
  (document.head || document.documentElement).appendChild(css);
})();

/* =========== the cold address =========== */

/* A reload or bookmark of #/v/olderrooms or #/v/oldproducers: codex32 read the address before this layer
   registered its views, so it is read again here, once, and the first render replaces (codex56's way). This block
   stays last. */
(function () {
  try {
    if (typeof V32 === 'undefined' || !V32 || V32.moved || typeof v32Parse !== 'function' || typeof v32Apply !== 'function') return;
    var hash = (typeof V32.initialHash === 'string' && V32.initialHash) ? V32.initialHash : String((typeof location !== 'undefined' && location && location.hash) || '');
    if (!/^#\/v\/(olderrooms|oldproducers)(\/|$)/.test(hash)) return;
    var r = v32Parse(hash);
    if (!r) return;
    v32Apply(r, typeof v32CurState === 'function' ? v32CurState() : null);
    V32.pend = 'replace';
  } catch (e) { }
})();
