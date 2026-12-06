/* ================== CODEX LXIII: TRUE TONIGHT, THE REST ==================

   The review of November 2026 left rows of its first two waves that codex61
   and codex62 did not take: names that disagree, heads that hide what a
   section holds, wording the Court's own guide does not bear, a quiz that
   asks for dots no finger can tell apart, a Library that builds every card
   to open, a backup that leaves most of the study behind. Loaded after
   codex62.js and before boot.js. It edits no earlier layer and no data
   file; every wrapper is typeof guarded and outermost, and the layer
   declares with var and function only. Every string it shows lives in
   V63_WORDS (read by v63W); its CSS lives in its own v63-style element,
   every selector under .wrap, every colour one of the house's own tokens.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   A. IT SAYS ONLY TRUE THINGS.
   1. The whole list has one name, "The whole list", on its door, its own
      head and the House reference row, which becomes the same door. A door
      opens it afresh (no leftover search or chip), and its parent is the
      Wine list. Its door and its search no longer promise a grape.
   2. A line of a served card that names a dish the menus no longer carry
      is flagged plainly, and Say the pour deals no such line.
   3. The bottle sections read "Champagne and sparkling bottles", with a
      line "Beyond Champagne (n)" under the head and the mark on each such
      row, and "Other whites and rosé". Display only: no section is renamed
      in the house, and no row moves.
   4. A wine poured only by the glass reads "By the glass only on the list
      of 28 November" (the list's own date) where it said the bottle list
      was on the restaurant's own page.
   5. The Wine list's search reads "A wine, a grape, a dish or a style".
   6. The CMS rows the guide gives to the Introductory course alone read
      "From the Introductory course, still examined" in the Certified
      column; the guide's two misprints carry a note; "timed as the Court
      times it" is gone; the Hall's honours are spelt the British way.
   7. The map quiz asks only lesson towns, communes and towns, and a place
      whose dot sits within 24 px of another's is asked by name.
   8. The course follows the Court's order: the two theory subjects claim
      no region, and each country comes before its first region.
   9. The Court's rows on the Grapes pages are drawn without spaced
      hyphens, "Medium plus" for "Medium +", under a note that the grid's
      read is the examined one.
   10. The Brennan's rooms are one chip row; none of them, the Brennan's
      tab's roots, carries Back; the
      Revisit exact skills panel is hidden while it holds nothing.
   11. The Library shows search results only while a search is typed: a
      door to the Library opens it with the field empty.

   B. IT OPENS QUICKLY.
   1. The card and row builders (v28CardOf, v40Rows, v28Rows, and the two
      drill lines of the Library's rows) keep what they built until the
      house is written (its identity or its lastWrite), the person's record
      is saved (every grade and answer saves it), an own bottle is added or
      the level moves; v28Fold keeps a bounded memo. The Library opened at
      four times slower CPU fell from about 2.0 s to about 0.2 s once warm.
   2. The Library's search builds no wine row. The decision of 29 October
      keeps the house's wines out of the Library, and it stands; where a
      layer below still lists them, they are one pointer row, "On Brennan's
      list: n wines", that opens the Wine list with the search typed in.

   C. TODAY IS TRUE.
   1. The backup is version 5: its stats leave out the restaurant's rows
      (ST.cellar's house rows, the bulk of the old file) and its slots carry
      every study slot the Codex keeps (V63_STORE names every key it writes,
      and where each belongs). A version 4 file still imports; a slot joins
      what the device holds, so a repeat import changes nothing. The page
      says what the file carries and what it leaves to the house's export.
   2. The Court's questions, its service cards and its row cards are on a
      schedule of their own, ST.xsrs, and Today gains a Certified line: due
      today and not met today, never dealt twice in a day.
   3. The CMS tab deals at Village, the level passed explicitly (a question
      it deals is kept under the Village key whatever the device's level);
      its headline counts each question once; the Study Plan's tasting line
      reads the Court's grid record beside the tasting room's calls.
   4. A change of level from Home, a chapter or a primer at another level
      asks first, where the device holds answers.
   5. A run screen lights the tab that started it.
   6. A route registry, v63Route, where a later view registers instead of
      wrapping render; .scripts/wrap-map.cjs writes docs/wrap-map.json, the
      map of every wrapped function, and its --check is gated.

   House rules observed: a new layer, no edits to earlier files; top-level
   declarations are var and function only; no pictorial glyph and no mark
   at or above U+2190 in anything this file writes; no dash of any
   spelling; British spelling; nobody named. */

/* =========== the words =========== */

var V63_WORDS = {
  whole: 'The whole list',
  wholeLine: 'Every bottle the list prints, searchable by name, producer, region or bin.',
  wholeMine: 'every bottle on the house\'s list, searchable by name, producer, region or bin',
  findLabel: 'Search by name, producer, region or bin',
  offMenu: 'Names a dish no longer on the menus: {names}.',
  champHead: 'Champagne and sparkling bottles',
  beyond: 'Beyond Champagne ({n})',
  beyondTag: 'Beyond Champagne',
  otherWhites: 'Other whites and rosé',
  glassOnly: 'By the glass only on the list of {date}',
  glassOnlyPlain: 'By the glass only on the list',
  findWine: 'A wine, a grape, a dish or a style',
  introStill: 'From the Introductory course, still examined',
  asPrinted: 'As printed in the guide.',
  asPrintedProfit: 'As printed in the guide; gross profit is the list price less the bottle cost.',
  gridNote: 'The structure reads below are the Court\'s grid, the read the examination marks.',
  roomList: 'List',
  roomStudies: 'Studies',
  roomRehearsal: 'Rehearsal',
  roomReference: 'Reference',
  roomChampagne: 'Champagne',
  onList: 'On Brennan\'s list: {n} wine{s}',
  onListLine: 'Open them in the Wine list, the search typed in',
  onListGroup: 'Restaurant study wines',
  carries: 'The file carries your answers and schedules, your notes and record, and every study slot of this Codex: the Wine Atlas, the regions, the Grapes, the producers, the Champagne houses, the Court\'s grid and schedule, and the day\'s ledger. It leaves out the restaurant\'s list and menus, which come with the house pack (House notes and vocabulary keeps an export of its own), and this device\'s own settings.',
  court: 'Certified',
  courtDue: '{n} due',
  courtNone: 'Nothing due',
  courtRound: 'CMS: due today',
  askLevel: 'Change your level from {from} to {to}? Your answers stay with each level.'
};

function v63W(key, vars) {
  var s = V63_WORDS[key] || '';
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v63Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v63Str(s) { return typeof s === 'string' ? s.trim() : ''; }
function v63Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v63House() { try { return (typeof v28House === 'function') ? v28House() : null; } catch (e) { return null; } }
function v63IsPast(item) { try { return (typeof v60IsPast === 'function') ? v60IsPast(item) : false; } catch (e) { return false; } }
function v63Plain(s) { return String(s == null ? '' : s).toLowerCase().replace(/[‘’]/g, '\'').replace(/\s+/g, ' '); }
function v63Doc() { return (typeof document !== 'undefined' && document && typeof document.getElementById === 'function') ? document : null; }

/* =========== A1. the whole list: one name, one door, a fresh open, its parent =========== */

if (typeof v29W === 'function') {
  var _v63W29 = v29W;
  v29W = function (key) {
    if (key === 'fullList') return v63W('whole');
    if (key === 'fullListMine') return v63W('wholeMine');
    if (key === 'findLabel') return v63W('findLabel');
    return _v63W29.apply(this, arguments);
  };
}
if (typeof v60W === 'function') {
  var _v63W60 = v60W;
  v60W = function (key) {
    if (key === 'wholeLine') return v63W('wholeLine');
    return _v63W60.apply(this, arguments);
  };
}
if (typeof v32W === 'function') {
  var _v63W32 = v32W;
  v32W = function (key) {
    if (key === 'fullWine') return v63W('whole');
    return _v63W32.apply(this, arguments);
  };
}
/* A door opens the list afresh: no search, chip or open row is left from before. */
function v63FreshList() {
  try {
    if (typeof v29State !== 'function') return;
    var st = v29State();
    st.q = ''; st.sec = ''; st.band = ''; st.size = ''; st.open = null; st.y = 0;
    if (typeof V29_PAGE !== 'undefined') st.shown = V29_PAGE;
  } catch (e) { }
}
if (typeof v29Open === 'function') {
  var _v63Open29 = v29Open;
  v29Open = function () {
    v63FreshList();
    return _v63Open29.apply(this, arguments);
  };
}
/* The whole list's parent is the Wine list, whichever door opened it. */
if (typeof v32ParentRoute === 'function') {
  var _v63Parent = v32ParentRoute;
  v32ParentRoute = function () {
    try { if (typeof S !== 'undefined' && S && S.view === 'fulllist') return { view: 'brennans' }; } catch (e) { }
    return _v63Parent.apply(this, arguments);
  };
}
/* House reference's row is the same door, with the same name and line. */
function v63WholeRow(root) {
  var b = root.querySelector('[data-v32="fullwine"]');
  if (!b) return;
  var name = b.querySelector('.v25row-name'), line = b.querySelector('.v25row-line');
  var label = v63W('whole');
  try { if (typeof v60WholeLabel === 'function') label = v60WholeLabel(); } catch (e) { }
  if (name) name.textContent = label; else b.textContent = label;
  if (line) line.textContent = v63W('wholeLine');
}

/* =========== A2. a line naming a dish off the menu =========== */

var V63_OFF = { h: null, names: [] };
/* The past dishes' names that no served dish's name holds, folded plain. */
function v63OffNames(h) {
  if (!h || !Array.isArray(h.dishes)) return [];
  if (V63_OFF.h === h) return V63_OFF.names;
  var live = [], past = [];
  h.dishes.forEach(function (d) {
    if (!d || !v63Str(d.name)) return;
    (v63IsPast(d) ? past : live).push(v63Plain(v63Str(d.name)));
  });
  var names = [];
  past.forEach(function (n) {
    if (n.length < 4 || names.indexOf(n) >= 0) return;
    if (live.some(function (l) { return l.indexOf(n) >= 0; })) return;
    names.push(n);
  });
  V63_OFF = { h: h, names: names };
  return names;
}
/* The past dishes a text names, in their printed names. */
function v63OffIn(text, h) {
  var t = v63Plain(text);
  if (!t) return [];
  var out = [];
  v63OffNames(h).forEach(function (n) { if (t.indexOf(n) >= 0) out.push(n); });
  if (!out.length) return out;
  var printed = [];
  (h.dishes || []).forEach(function (d) {
    var p = d && v63Plain(v63Str(d.name));
    if (p && out.indexOf(p) >= 0 && printed.indexOf(d.name) < 0 && v63IsPast(d)) printed.push(d.name);
  });
  return printed.length ? printed : out;
}
function v63Untag(s) { return String(s).replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, '\'').replace(/&quot;/g, '"'); }
/* Each paragraph and list line of a served card that names a past dish gains a plain flag. */
function v63FlagCard(html, h) {
  if (typeof html !== 'string' || !h || !v63OffNames(h).length) return html;
  /* the innermost paragraphs and list lines: a body holding another opens none */
  return html.replace(/(<(p|li)\b[^>]*>)((?:(?!<(?:p|li)\b)[\s\S])*?)(<\/\2>)/g, function (all, open, tag, body, close) {
    if (/class="v63-off"/.test(body)) return all;
    var names = v63OffIn(v63Untag(body), h);
    if (!names.length) return all;
    return open + body + ' <span class="v63-off">' + v63Esc(v63W('offMenu', { names: names.join(', ') })) + '</span>' + close;
  });
}
if (typeof v28CardHtml === 'function') {
  var _v63CardHtml = v28CardHtml;
  v28CardHtml = function (id) {
    var html = _v63CardHtml.apply(this, arguments);
    try {
      var h = v63House();
      var item = null;
      (h && Array.isArray(h.wines) ? h.wines : []).some(function (w) { if (w && w.id === id) { item = w; return true; } return false; });
      if (item && !v63IsPast(item)) html = v63FlagCard(html, h);
    } catch (e) { }
    return html;
  };
}
/* A line's text, read from the wine's own lines. */
function v63LineText(w, len) {
  var lines = w && w.lines;
  /* the engine keeps the lines as a mark: { value: { s10, s20, s45 }, by } */
  if (lines && lines.value && typeof lines.value === 'object') lines = lines.value;
  if (!lines) return '';
  var v = lines[len];
  if (typeof v === 'string') return v;
  if (v && typeof v === 'object') return v63Str(v.text || v.say || v.line || '');
  return '';
}
/* Say the pour deals no line that names a dish off the menu. */
function v63SayFilter(items) {
  if (!Array.isArray(items) || !items.length) return items;
  var h = null;
  try { h = (typeof v27Current === 'function') ? v27Current() : v63House(); } catch (e) { h = null; }
  if (!h || !v63OffNames(h).length) return items;
  var byId = {};
  (h.wines || []).forEach(function (w) { if (w && w.id) byId[w.id] = w; });
  var out = [];
  items.forEach(function (it) {
    if (!it || !Array.isArray(it.lengths)) { out.push(it); return; }
    var w = byId[it.id];
    if (!w) { out.push(it); return; }
    var keep = it.lengths.filter(function (len) { return !v63OffIn(v63LineText(w, len), h).length; });
    if (!keep.length) return;
    if (keep.length === it.lengths.length) { out.push(it); return; }
    var copy = {};
    Object.keys(it).forEach(function (k) { copy[k] = it[k]; });
    copy.lengths = keep;
    out.push(copy);
  });
  return out;
}
if (typeof v27SayItems === 'function') {
  var _v63SayItems = v27SayItems;
  v27SayItems = function () {
    var items = _v63SayItems.apply(this, arguments);
    try { return v63SayFilter(items); } catch (e) { return items; }
  };
}

/* =========== A3 and A5. the bottle section heads; the Wine list's search =========== */

function v63Leaf(root, sel, text) {
  var hit = null;
  var all = root.querySelectorAll(sel);
  for (var i = 0; i < all.length && !hit; i++) {
    var kids = all[i].querySelectorAll('*');
    for (var j = 0; j < kids.length; j++) { if (kids[j].children.length === 0 && kids[j].textContent.trim() === text) { hit = kids[j]; break; } }
    if (!hit && all[i].children.length === 0 && all[i].textContent.trim() === text) hit = all[i];
  }
  return hit;
}
function v63IsChampagne(w) {
  if (!w) return false;
  var t = v63Plain([w.region, w.name, w.wine].join(' '));
  return /\bchampagne\b/.test(t) && !/\bcr[eé]mant\b|\bfranciacorta\b|\bcava\b|\btrento\b|\bprosecco\b/.test(t);
}
function v63Sections(root) {
  var h = v63House();
  var byId = {};
  (h && Array.isArray(h.wines) ? h.wines : []).forEach(function (w) { if (w && w.id) byId[w.id] = w; });
  var champ = v63Leaf(root, 'summary', 'Champagne bottles');
  if (champ && !champ.getAttribute('data-v63')) {
    champ.textContent = v63W('champHead');
    champ.setAttribute('data-v63', '1');
    var det = champ.closest('details');
    var rows = det ? det.querySelectorAll('.v28-row[data-id]') : [];
    var beyond = [];
    for (var i = 0; i < rows.length; i++) { if (!v63IsChampagne(byId[rows[i].getAttribute('data-id')])) beyond.push(rows[i]); }
    if (beyond.length && beyond.length < rows.length) {
      /* the rows keep the list's own order (by price, the sparkling wines among the Champagnes): a line under the
         head names the wines beyond Champagne, and each of their rows carries the mark */
      var head = root.ownerDocument.createElement('p');
      head.className = 'v63-beyond';
      head.textContent = v63W('beyond', { n: beyond.length });
      var sum = det.querySelector('summary');
      if (sum && sum.parentNode === det) det.insertBefore(head, sum.nextSibling);
      beyond.forEach(function (r) {
        var nm = r.querySelector('.v28-name');
        if (!nm || nm.querySelector('.v63-beyondtag')) return;
        var t = root.ownerDocument.createElement('span');
        t.className = 'v28-tag v63-beyondtag';
        t.textContent = v63W('beyondTag');
        nm.insertBefore(t, nm.firstChild);
      });
    }
  }
  var other = v63Leaf(root, 'summary', 'Other whites');
  if (other) other.textContent = v63W('otherWhites');
  var q = root.querySelector('#v28-q');
  if (q) { q.placeholder = v63W('findWine'); if (!q.getAttribute('aria-label')) q.setAttribute('aria-label', v63W('findWine')); }
}

/* =========== A4. a wine by the glass only =========== */

function v63ShortDate(iso) {
  var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(v63Str(iso));
  if (!m) return '';
  var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return String(Number(m[3])) + ' ' + months[Number(m[2])-1];
}
if (typeof v28W === 'function') {
  var _v63W28 = v28W;
  v28W = function (key) {
    if (key === 'bottleNone') {
      var d = '';
      try { d = (typeof v61ListDate === 'function') ? v63ShortDate(v61ListDate(v63House())) : ''; } catch (e) { d = ''; }
      return d ? v63W('glassOnly', { date: d }) : v63W('glassOnlyPlain');
    }
    return _v63W28.apply(this, arguments);
  };
}

/* =========== A6. the CMS wording =========== */

function v63CmsRows(root) {
  var rows = root.querySelectorAll('table.v53-rows tr');
  for (var i = 0; i < rows.length; i++) {
    var intro = rows[i].querySelector('td[data-col="Introductory"]'), cert = rows[i].querySelector('td[data-col="Certified"]');
    if (!intro || !cert) continue;
    var introBlank = !!intro.querySelector('.v53-blank') && intro.textContent.trim() === intro.querySelector('.v53-blank').textContent.trim();
    var blank = cert.querySelector('.v53-blank');
    if (!introBlank && blank && cert.textContent.trim() === blank.textContent.trim() && blank.textContent.trim() === 'not essential at this level') {
      blank.textContent = v63W('introStill');
      blank.classList.add('v63-still');
    }
  }
}
/* The guide's two misprints carry a note on the smallest element that holds them. */
var V63_MISPRINTS = [[/Gross Profit\s*=\s*Bottle Cost\s*-\s*List Price/, 'asPrintedProfit'], [/\bAparagus\b/, 'asPrinted']];
function v63Misprints(root) {
  V63_MISPRINTS.forEach(function (mp) {
    var all = root.querySelectorAll('td, li, dt, dd, span, p, label');
    for (var j = 0; j < all.length; j++) {
      var c = all[j];
      if (!mp[0].test(c.textContent) || c.querySelector('.v63-printed') || c.classList.contains('v63-printed')) continue;
      var inner = false, kids = c.children;
      for (var k = 0; k < kids.length; k++) { if (mp[0].test(kids[k].textContent)) { inner = true; break; } }
      if (inner) continue;
      var s = c.ownerDocument.createElement('span');
      s.className = 'v63-printed';
      s.textContent = v63W(mp[1]);
      c.appendChild(s);
    }
  });
}
/* Text nodes under root, each passed through fn. */
function v63Texts(root, fn) {
  var doc = root.ownerDocument;
  if (!doc || typeof doc.createTreeWalker !== 'function') return;
  var walk = doc.createTreeWalker(root, 4, null);
  var n, list = [];
  while ((n = walk.nextNode())) list.push(n);
  list.forEach(function (t) {
    var p = t.parentNode;
    if (p && /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)) return;
    var out = fn(t.nodeValue, p);
    if (typeof out === 'string' && out !== t.nodeValue) t.nodeValue = out;
  });
}
function v63Wording(root) {
  v63Texts(root, function (s) {
    var t = s;
    if (t.indexOf(', timed as the Court times it') >= 0) t = t.split(', timed as the Court times it').join('');
    if (/\bhonors\b/.test(t)) t = t.replace(/\bhonors\b/g, 'honours');
    return t;
  });
}

/* =========== A7. the map quiz: lesson towns, communes and towns, by name where crowded =========== */

var V63_QKINDS = ['lesson town', 'commune', 'town'];
var V63_QNEAR_PX = 24;
/* the quiz figure's width at 390 px, the narrowest screen the house serves */
var V63_QFIG_PX = 342;
if (typeof v56QPlaces === 'function') {
  var _v63QPlaces = v56QPlaces;
  v56QPlaces = function (m) {
    var out = _v63QPlaces.apply(this, arguments);
    try {
      var places = (m && Array.isArray(m.places)) ? m.places : [];
      return out.filter(function (p) { var src = places[p.i]; return !!src && V63_QKINDS.indexOf(v63Str(src.kind)) >= 0; });
    } catch (e) { return out; }
  };
}
/* Two dots closer than 24 px on the figure. */
function v63Crowded(p, all) {
  var w = (typeof V56_QBOX !== 'undefined' && V56_QBOX && V56_QBOX.w) ? V56_QBOX.w : 940;
  var units = V63_QNEAR_PX * w / V63_QFIG_PX;
  return all.some(function (q) { return q.i !== p.i && Math.hypot(q.x-p.x, q.y-p.y) < units; });
}
if (typeof v56QNew === 'function') {
  var _v63QNew = v56QNew;
  v56QNew = function (id) {
    var out = _v63QNew.apply(this, arguments);
    try {
      var Q = V56_Q;
      var m = (typeof v56FieldMap === 'function') ? v56FieldMap(id) : null;
      var all = m ? v56QPlaces(m) : [];
      (Q && Array.isArray(Q.items) ? Q.items : []).forEach(function (it) {
        if (!it || it.mode !== 'find' || !v63Crowded(it.p, all)) return;
        var others = v56Shuffle(all.filter(function (q) { return q.i !== it.p.i && v56Fold(q.name) !== v56Fold(it.p.name); })).slice(0, 3);
        it.mode = 'name';
        it.opts = v56Shuffle([it.p].concat(others));
        it.v63 = 'crowded';
      });
    } catch (e) { }
    return out;
  };
}

/* =========== A8. the course in the Court's order =========== */

/* The two subjects of the guide that teach theory, not a place. */
var V63_THEORY = ['viticulture', 'vinification'];
var V63_COURSE = { src: null, list: null };
function v63CourseOrder() {
  var list = [], at = {};
  var add = function (kind, key, subject) {
    var k = v63Str(key);
    if (!k) return;
    var id = kind + ':' + k;
    if (v63Own(at, id)) return;
    var rec = kind === 'region' ? v39Find(k) : v39Country(k);
    if (!rec) return;
    at[id] = list.length;
    list.push({ kind: kind, key: k, name: v63Str(rec.name) || k, subject: subject || '' });
  };
  var regions = (typeof v39Regions === 'function') ? v39Regions() : [];
  v56Subjects().forEach(function (s) {
    if (!s || V63_THEORY.indexOf(v63Str(s.id)) >= 0) return;
    var map = s.map && typeof s.map === 'object' ? s.map : {};
    v56List(map.regions).forEach(function (k) { add('region', k, v63Str(s.id)); });
    v56List(map.countries).forEach(function (k) { add('country', k, v63Str(s.id)); });
  });
  var countryOf = {};
  v56Countries().forEach(function (row) {
    if (row.sheet && typeof v39SheetRegions === 'function') v39SheetRegions(row.sheet).forEach(function (a) { add('region', a.slug, ''); if (!v63Own(countryOf, a.slug)) countryOf[a.slug] = row.key; });
    add('country', row.key, '');
  });
  regions.forEach(function (a) { add('region', a.slug, ''); });
  /* each country before its first region; a country met first stays where it is */
  var out = [], placed = {};
  var byId = {};
  list.forEach(function (it) { byId[it.kind + ':' + it.key] = it; });
  list.forEach(function (it) {
    var id = it.kind + ':' + it.key;
    if (placed[id]) return;
    if (it.kind === 'region' && v63Own(countryOf, it.key)) {
      var cid = 'country:' + countryOf[it.key];
      if (byId[cid] && !placed[cid]) {
        var c = byId[cid];
        /* the country keeps the subject of the region that brought it forward, so the course's heads stay in order */
        out.push({ kind: c.kind, key: c.key, name: c.name, subject: it.subject || c.subject });
        placed[cid] = true;
      }
    }
    out.push(it);
    placed[id] = true;
  });
  return out;
}
if (typeof v56Course === 'function') {
  var _v63Course = v56Course;
  v56Course = function () {
    var base = _v63Course.apply(this, arguments);
    try {
      if (typeof V56_COURSE === 'undefined' || !V56_COURSE || !Array.isArray(base) || !base.length) return base;
      if (V63_COURSE.src === base && V56_COURSE.list === V63_COURSE.list) return V63_COURSE.list;
      var list = v63CourseOrder();
      if (list.length !== base.length) return base;
      var at = {};
      list.forEach(function (it, i) { at[it.kind + ':' + it.key] = i; });
      V56_COURSE.list = list; V56_COURSE.at = at;
      V63_COURSE = { src: list, list: list };
      return list;
    } catch (e) { return base; }
  };
}

/* =========== A9. the Court's rows on the Grapes pages =========== */

function v63GrapeText(s) {
  var t = s;
  t = t.replace(/\bTrentino\s+-\s+Alto Adige\b/g, 'Trentino-Alto Adige');
  t = t.replace(/\s+-\s+/g, ', ');
  t = t.replace(/\b(Medium|Med)\s*\+(?=\s|$|[,.;)])/g, 'Medium plus').replace(/\b(Medium|Med)\s+-(?=\s|$|[,.;)])/g, 'Medium minus');
  return t;
}
function v63Grapes(root) {
  v63Texts(root, function (s) { return (/\s-\s|Medium\s*\+|Medium\s+-(\s|$)/.test(s)) ? v63GrapeText(s) : s; });
  var reads = root.querySelector('.v53-reads');
  if (reads && !root.querySelector('.v63-gridnote')) {
    var box = reads.parentNode;
    var note = root.ownerDocument.createElement('p');
    note.className = 'v63-gridnote';
    note.textContent = v63W('gridNote');
    if (box && box.parentNode) box.parentNode.insertBefore(note, box);
  }
}

/* =========== A10. the rooms as one chip row; no Back on a tab root; the empty panel =========== */

var V63_ROOMS = { brennans: 'roomList', housestudies: 'roomStudies', houserehearsal: 'roomRehearsal', housereference: 'roomReference', champagne: 'roomChampagne' };
/* the Brennan's tab's five rooms: the chip row is their way between them, and the bar's word their way home */
var V63_TAB_ROOTS = ['brennans', 'housestudies', 'houserehearsal', 'housereference', 'champagne'];
function v63Rooms(root) {
  var nav = root.querySelector('nav.v48-nav');
  if (nav) {
    nav.classList.add('v63-chips');
    var b = nav.querySelectorAll('[data-v48-route]');
    for (var i = 0; i < b.length; i++) {
      var key = V63_ROOMS[b[i].getAttribute('data-v48-route')];
      if (!key) continue;
      if (!b[i].getAttribute('aria-label')) b[i].setAttribute('aria-label', b[i].textContent.trim());
      b[i].textContent = v63W(key);
    }
  }
}
function v63NoBack(root, view) {
  if (V63_TAB_ROOTS.indexOf(view) < 0) return;
  /* a room's root is its bare address: a page under it (a Champagne house) keeps its Back */
  try { if (typeof location !== 'undefined' && location.hash && location.hash.replace(/\/$/, '') !== '#/v/' + view) return; } catch (e) { }
  var back = root.querySelector('#v32-back');
  if (!back) return;
  var box = back.parentNode && back.parentNode.className === 'v32back' ? back.parentNode : back;
  if (box.parentNode) box.parentNode.removeChild(box);
}
function v63RevisitCount() {
  try { return (typeof v51Entries === 'function') ? v51Entries().length : 1; } catch (e) { return 1; }
}
if (typeof v48RehearsalHtml === 'function') {
  var _v63Rehearsal = v48RehearsalHtml;
  v48RehearsalHtml = function () {
    var html = _v63Rehearsal.apply(this, arguments);
    try {
      if (typeof html === 'string' && html.indexOf('<section class="v51-entry">') === 0 && v63RevisitCount() === 0) {
        var end = html.indexOf('</section>');
        if (end > 0) html = html.slice(end + '</section>'.length);
      }
    } catch (e) { }
    return html;
  };
}

/* =========== A11. the Library: results only while a search is typed =========== */

if (typeof v32SearchResults === 'function') {
  var _v63SearchResults = v32SearchResults;
  v32SearchResults = function (query) {
    var folded = '';
    try { folded = (typeof v44Fold === 'function') ? v44Fold(query) : String(query || '').trim(); } catch (e) { folded = ''; }
    if (String(folded).trim().length < 2) return '';
    return _v63SearchResults.apply(this, arguments);
  };
}
if (typeof v32Go === 'function') {
  var _v63Go = v32Go;
  v32Go = function (route, mode) {
    try {
      if (route && route.view === 'library' && (mode || 'push') === 'push' && typeof S !== 'undefined' && S && S.view !== 'library' && typeof v32Query === 'function') v32Query('cf-in', '');
    } catch (e) { }
    return _v63Go.apply(this, arguments);
  };
}

/* =========== B1. the memo of the card and row builders =========== */

/* A card and the study rows are read again only when the house is written
   (its identity or its lastWrite moves), the person's record is saved (a
   grade, an answer), or the level moves. The key is read on every call; a
   key that differs empties the memo whole. A past card being drawn whole
   (codex60) is never memoised. */
var V63_GEN = 0;
var V63_MEMO = { key: '', cards: {}, rows: null, hits: 0, builds: 0 };
function v63MemoKey() {
  var h = null;
  try { h = (typeof v32House === 'function') ? v32House() : v63House(); } catch (e) { h = null; }
  var lw = h ? String(h.lastWrite || '') + ':' + String(h.id || '') : 'none';
  var lv = (typeof activeLevel !== 'undefined') ? String(activeLevel) : '';
  /* the person's own bottles live in ST.cellar beside the house's rows, and a bottle may be added before a save */
  var c = (typeof ST !== 'undefined' && ST && Array.isArray(ST.cellar)) ? ST.cellar : null;
  if (c) lv += '|' + c.length + ':' + (c.length ? String(c[c.length-1] && c[c.length-1].id) + ':' + String(c[c.length-1] && c[c.length-1].ts) : '') + ':' + (V63_MEMO.cref === c ? V63_MEMO.cn : (V63_MEMO.cref = c, V63_MEMO.cn = (V63_MEMO.cn || 0) + 1));
  return lw + '|' + V63_GEN + '|' + lv + '|' + (h ? (V63_MEMO.hid === h ? V63_MEMO.hn : (V63_MEMO.hid = h, V63_MEMO.hn = (V63_MEMO.hn || 0) + 1)) : 0);
}
function v63Memo() {
  var k = v63MemoKey();
  if (V63_MEMO.key !== k) { V63_MEMO.key = k; V63_MEMO.cards = {}; V63_MEMO.rows = null; V63_MEMO.list = null; V63_MEMO.lines = null; }
  return V63_MEMO;
}
function v63Whole() { return (typeof V60_WHOLE !== 'undefined' && V60_WHOLE > 0); }
if (typeof v28CardOf === 'function') {
  var _v63CardOf = v28CardOf;
  v28CardOf = function (item, h) {
    if (!item || typeof item.id !== 'string' || v63Whole()) return _v63CardOf.apply(this, arguments);
    var M = v63Memo();
    var cur = null;
    try { cur = (typeof v32House === 'function') ? v32House() : null; } catch (e) { cur = null; }
    if (h && cur && h !== cur) return _v63CardOf.apply(this, arguments);
    var k = item.id;
    if (v63Own(M.cards, k) && M.cards[k].item === item) { M.hits++; return M.cards[k].card; }
    var card = _v63CardOf.apply(this, arguments);
    M.builds++;
    M.cards[k] = { item: item, card: card };
    return card;
  };
}
if (typeof v40Rows === 'function') {
  var _v63Rows40 = v40Rows;
  v40Rows = function () {
    if (v63Whole()) return _v63Rows40.apply(this, arguments);
    var M = v63Memo();
    if (M.rows) { M.hits++; return M.rows; }
    M.rows = _v63Rows40.apply(this, arguments);
    return M.rows;
  };
}
/* the house's rows: the same memo, a fresh array to each caller so no caller's sort reaches another */
if (typeof v28Rows === 'function') {
  var _v63Rows28 = v28Rows;
  v28Rows = function () {
    if (v63Whole()) return _v63Rows28.apply(this, arguments);
    var M = v63Memo();
    if (!M.list) M.list = _v63Rows28.apply(this, arguments);
    else M.hits++;
    return Array.isArray(M.list) ? M.list.slice() : M.list;
  };
}
/* the lines of the house's drills on the Library's rows: the same memo */
function v63LineMemo(name, base, self, args) {
  if (args.length || v63Whole()) return base.apply(self, args);
  var M = v63Memo();
  if (!M.lines) M.lines = {};
  if (v63Own(M.lines, name)) { M.hits++; return M.lines[name]; }
  M.lines[name] = base.apply(self, args);
  return M.lines[name];
}
if (typeof v27PairLine === 'function') {
  var _v63PairLine = v27PairLine;
  v27PairLine = function () { return v63LineMemo('pair', _v63PairLine, this, arguments); };
}
if (typeof v27SayLine === 'function') {
  var _v63SayLine = v27SayLine;
  v27SayLine = function () { return v63LineMemo('say', _v63SayLine, this, arguments); };
}
/* the fold is a pure function of its text: a bounded memo, emptied whole when full */
var V63_FOLD = { map: null, n: 0, cap: 20000 };
if (typeof v28Fold === 'function') {
  var _v63Fold = v28Fold;
  v28Fold = function (s) {
    if (typeof s !== 'string' || typeof Map !== 'function') return _v63Fold.apply(this, arguments);
    if (!V63_FOLD.map || V63_FOLD.n >= V63_FOLD.cap) { V63_FOLD.map = new Map(); V63_FOLD.n = 0; }
    var hit = V63_FOLD.map.get(s);
    if (hit !== undefined) return hit;
    var out = _v63Fold.apply(this, arguments);
    V63_FOLD.map.set(s, out);
    V63_FOLD.n++;
    return out;
  };
}
/* a save of the person's record (every grade and answer makes one) moves the key */
if (typeof stSave === 'function') {
  var _v63StSave = stSave;
  stSave = function () {
    V63_GEN++;
    return _v63StSave.apply(this, arguments);
  };
}

/* =========== B2. the Library's search: one pointer row for the house's wines =========== */

var V63_PTR = { q: '' };
/* The served wines a search names, counted from the house's own fields, no card or row built. */
function v63WineHits(query) {
  var h = v63House();
  if (!h || !Array.isArray(h.wines) || typeof v44Fold !== 'function') return 0;
  var tokens = v44Fold(query).split(' ').filter(Boolean);
  if (!tokens.length) return 0;
  var n = 0;
  h.wines.forEach(function (w) {
    if (!w || v63IsPast(w)) return;
    var hay = v44Fold([w.name, w.section, w.producer, w.wine, w.region, w.grape, Array.isArray(w.grapes) ? w.grapes.join(' ') : w.grapes, w.style].join(' '));
    if (tokens.every(function (t) { return hay.indexOf(t) >= 0; })) n++;
  });
  return n;
}
if (typeof v44Results === 'function') {
  var _v63Results44 = v44Results;
  v44Results = function (query) {
    var saved = v40Rows;
    var groups;
    /* the study wines' rows are not built: the group is one pointer row */
    v40Rows = function () { return []; };
    try { groups = _v63Results44.apply(this, arguments); } finally { v40Rows = saved; }
    try {
      /* the decision of 29 October keeps the house out of the Library: the pointer stands only where a layer below
         still lists the house's wines in the search (read with one stand in row, so no row is built) */
      var probe = [{ id: 'v63-probe', wine: {}, name: 'v63 probe', section: '', hay: ' ' + v44Fold(query).trim() + ' ' }];
      var shows = false;
      v40Rows = function () { return probe; };
      try { shows = _v63Results44.apply(this, arguments).some(function (g) { return g && g.key === 'wines'; }); } finally { v40Rows = saved; }
      if (!shows) return groups;
      var n = v63WineHits(query);
      V63_PTR.q = String(query || '');
      if (n > 0 && typeof v44Entry === 'function') {
        var row = v44Entry(v63W('onList', { n: n, s: n === 1 ? '' : 's' }), v63W('onListLine'), '', 'route', 'brennans');
        row.v63 = 1;
        var at = 0;
        groups.forEach(function (g, i) { if (g.key === 'learn' || g.key === 'places') at = i + 1; });
        groups.splice(at, 0, { key: 'wines', title: v63W('onListGroup'), rows: [row], limit: 1 });
      }
    } catch (e) { }
    return groups;
  };
}
/* the pointer opens the Wine list with the search typed in it */
if (typeof v44Open === 'function') {
  var _v63Open44 = v44Open;
  v44Open = function (node) {
    try {
      if (node && node.getAttribute('data-v44-kind') === 'route' && node.getAttribute('data-v44-arg') === 'brennans' && /^v44-hit-wines-/.test(node.id || '') && typeof v28State === 'function') {
        var st = v28State(), q = V63_PTR.q.trim();
        st.q = q; st.sec = ''; st.open = null; st.y = 0;
        /* codex48 keeps the Wine list's search per house, and reads it on every draw */
        if (typeof v48ListState === 'function') { var held = v48ListState(); held.q = q; held.sec = ''; }
      }
    } catch (e) { }
    return _v63Open44.apply(this, arguments);
  };
}

/* =========== C1. the backup, version 5 =========== */

/* Every storage key the Codex writes, by its base name (a profile prefixes it
   through OOT.profiles.key), and its part in the backup:
   stats    the person's record, codexStats, carried as the file's stats less the house's rows
   carried  a study slot, carried whole under slots and joined on import
   device   this device's own (a cache stamp, a place to continue, a preference)
   house    the restaurant's (the house engine's own store, carried by the house pack and the House notes export)
   session  a tab's own sessionStorage, gone when the tab closes */
var V63_STORE = {
  stats: { codexStats: 'answers, schedules, notes, streaks and the record' },
  carried: {
    'oot-codex-grapecards-v1': 'the grape cards',
    'oot-codex-regions-read-v1': 'the regions read',
    'oot-codex-regioncards-v1': 'the region cards',
    'oot-codex-servicecards-v1': 'the service cards',
    'oot-codex-courtgrid-v1': 'the Court\'s grid',
    'oot-codex-regionsrs-v1': 'the Wine Atlas course, maps and schedule',
    'oot-codex-grapesrs-v1': 'the Grapes cards\' schedule',
    'oot-codex-flagrs-v1': 'the producers\' schedule',
    'oot-codex-champrs-v1': 'the Champagne houses\' schedule',
    'oot-codex-today-v1': 'the day\'s ledger',
    codexLevel: 'the level',
    codexLevelChosen: 'the level chosen'
  },
  device: {
    'oot-codex-pack-seen-v1': 'the pack last read',
    'oot-codex-continue-v1': 'the page to continue',
    'oot-study-meal-v1': 'the meal shown',
    'oot.service.v1': 'day and night service'
  },
  house: { 'oot-houses-v1': 'the restaurant\'s list, menus and notes' },
  session: {
    'oot-nav-codex-v1': 'the tab\'s place in its history',
    'oot-scroll-codex-v1': 'the tab\'s scroll on each page',
    'oot-codex-v56-techfrom': 'the technique page\'s way back'
  }
};
/* The slot names the layers declare, read from their own constants where they stand. */
function v63SlotBases() {
  var out = Object.keys(V63_STORE.carried);
  var add = function (v) { if (typeof v === 'string' && v && out.indexOf(v) < 0) out.push(v); };
  try { if (typeof V32_GRAPE_BASE !== 'undefined') add(V32_GRAPE_BASE); } catch (e) { }
  try { if (typeof V39_READ_BASE !== 'undefined') add(V39_READ_BASE); } catch (e) { }
  try { if (typeof V39_CARD_BASE !== 'undefined') add(V39_CARD_BASE); } catch (e) { }
  try { if (typeof V39_SVC_BASE !== 'undefined') add(V39_SVC_BASE); } catch (e) { }
  try { if (typeof V53_COURT_SLOT !== 'undefined') add(V53_COURT_SLOT); } catch (e) { }
  try { if (typeof V56_SLOT !== 'undefined') add(V56_SLOT); } catch (e) { }
  try { if (typeof V57_SLOT !== 'undefined') add(V57_SLOT); } catch (e) { }
  try { if (typeof V58_SLOT !== 'undefined') add(V58_SLOT); } catch (e) { }
  try { if (typeof V59_SLOT !== 'undefined') add(V59_SLOT); } catch (e) { }
  try { if (typeof V62_LEDGER_KEY !== 'undefined') add(V62_LEDGER_KEY); } catch (e) { }
  return out;
}
function v63Key(base) {
  try { return (typeof OOT !== 'undefined' && OOT && OOT.profiles && typeof OOT.profiles.key === 'function') ? OOT.profiles.key(base) : base; } catch (e) { return base; }
}
function v63Read(base) {
  try {
    var raw = localStorage.getItem(v63Key(base));
    if (raw == null) return undefined;
    try { return JSON.parse(raw); } catch (e) { return raw; }
  } catch (e) { return undefined; }
}
function v63Write(base, v) {
  try { localStorage.setItem(v63Key(base), typeof v === 'string' ? v : JSON.stringify(v)); } catch (e) { }
}
/* A house row of ST.cellar: one the restaurant's list brought (it names its house). */
function v63HouseRow(r) { return !!r && typeof r === 'object' && typeof r.house === 'string' && /^h-[a-z0-9]{8}$/.test(r.house); }
if (typeof exportPayload === 'function') {
  var _v63Export = exportPayload;
  exportPayload = function () {
    var raw = _v63Export.apply(this, arguments);
    try {
      var o = JSON.parse(raw);
      if (!o || typeof o !== 'object' || !o.stats || typeof o.stats !== 'object') return raw;
      var stats = {};
      Object.keys(o.stats).forEach(function (k) { stats[k] = o.stats[k]; });
      if (Array.isArray(stats.cellar)) stats.cellar = stats.cellar.filter(function (r) { return !v63HouseRow(r); });
      var slots = {};
      v63SlotBases().forEach(function (b) { var v = v63Read(b); if (v !== undefined) slots[b] = v; });
      o.v = 5; o.stats = stats; o.slots = slots;
      return JSON.stringify(o);
    } catch (e) { return raw; }
  };
}
var V63_DAY = /^\d{4}-\d{2}-\d{2}/;
function v63IsObj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
/* The join of a slot's two values: what either knows, kept; a schedule's later due and a ledger's later day win;
   a count the larger; a word the device's own. Idempotent: joining the same file again changes nothing. */
function v63Join(a, b) {
  if (a === undefined) return b;
  if (b === undefined || b === null) return a;
  if (typeof a === 'number' && typeof b === 'number') return Math.max(a, b);
  if (typeof a === 'boolean' && typeof b === 'boolean') return a || b;
  if (typeof a === 'string' && typeof b === 'string') return (V63_DAY.test(a) && V63_DAY.test(b)) ? (b > a ? b : a) : a;
  if (Array.isArray(a) && Array.isArray(b)) {
    var seen = {}, out = a.slice();
    a.forEach(function (x) { seen[JSON.stringify(x)] = 1; });
    b.forEach(function (x) { var k = JSON.stringify(x); if (!seen[k]) { seen[k] = 1; out.push(x); } });
    return out;
  }
  if (v63IsObj(a) && v63IsObj(b)) {
    if (typeof a.due === 'string' && typeof b.due === 'string') return b.due > a.due ? b : a;
    if (typeof a.day === 'string' && typeof b.day === 'string' && a.day !== b.day) return b.day > a.day ? b : a;
    var o = {};
    Object.keys(a).forEach(function (k) { o[k] = a[k]; });
    Object.keys(b).forEach(function (k) { o[k] = v63Own(a, k) ? v63Join(a[k], b[k]) : b[k]; });
    return o;
  }
  return a;
}
if (typeof mergeStats === 'function') {
  var _v63Merge = mergeStats;
  mergeStats = function (inc) {
    var err = _v63Merge.apply(this, arguments);
    if (err && !(typeof v15AlreadyMerged === 'function' && v15AlreadyMerged(inc))) return err;
    try {
      if (inc && v63IsObj(inc.stats) && v63IsObj(inc.stats.xsrs)) {
        ST.xsrs = v63Join(v63IsObj(ST.xsrs) ? ST.xsrs : {}, inc.stats.xsrs);
        stSave();
      }
      if (inc && Number(inc.v) >= 5 && v63IsObj(inc.slots)) {
        var bases = v63SlotBases();
        Object.keys(inc.slots).forEach(function (b) {
          if (bases.indexOf(b) < 0) return;
          var cur = v63Read(b), next = v63Join(cur, inc.slots[b]);
          if (JSON.stringify(next) !== JSON.stringify(cur)) v63Write(b, next);
        });
        if (typeof V62_LEDGER !== 'undefined') V62_LEDGER = null;
      }
    } catch (e) { }
    return err;
  };
}
/* The backup page says what the file carries, and what it leaves to the house's own export. */
function v63SyncNote(root) {
  if (root.querySelector('.v63-carries')) return;
  var head = root.querySelector('.viewhead');
  if (!head || !head.parentNode) return;
  var p = root.ownerDocument.createElement('p');
  p.className = 'fmtnote v63-carries';
  p.textContent = v63W('carries');
  head.parentNode.insertBefore(p, head.nextSibling);
}

/* =========== C2. the Court's schedule, ST.xsrs, and its line in Today =========== */

/* { 'q:<question id>' | 's:<service card id>' | 'r:<row card id>': { ef, iv, n, due } } */
if (typeof ST_DEFAULTS !== 'undefined' && ST_DEFAULTS && !v63Own(ST_DEFAULTS, 'xsrs')) ST_DEFAULTS.xsrs = {};
try { if (typeof ST !== 'undefined' && ST && !v63IsObj(ST.xsrs)) ST.xsrs = {}; } catch (e) { }
var V63_CQ = { src: null, by: {} };
/* The Court's questions, by id: the 401 written to its rows. */
function v63CourtQs() {
  var c = (typeof v53Cms === 'function') ? v53Cms() : null;
  if (V63_CQ.src === c && c) return V63_CQ.by;
  var by = {};
  try { (typeof v53CmsAll === 'function' ? v53CmsAll() : []).forEach(function (q) { if (q && typeof q.id === 'string' && !v63Own(by, q.id)) by[q.id] = q; }); } catch (e) { }
  V63_CQ = { src: c, by: by };
  return by;
}
function v63Today() { try { return (typeof v62Day === 'function') ? v62Day() : today(); } catch (e) { return ''; } }
function v63Plus(days) {
  var d = new Date();
  d.setDate(d.getDate() + days);
  var p = function (n) { return (n < 10 ? '0' : '') + n; };
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
}
function v63XStep(key, ok) {
  if (typeof ST === 'undefined' || !ST) return null;
  if (!v63IsObj(ST.xsrs)) ST.xsrs = {};
  var isNew = !v63Own(ST.xsrs, key);
  var r = isNew ? { ef: 2.5, iv: 0, n: 0, due: v63Today() } : ST.xsrs[key];
  if (ok) { r.n = (Number(r.n) || 0) + 1; r.iv = r.n === 1 ? 1 : (r.n === 2 ? 3 : Math.round((Number(r.iv) || 1) * (Number(r.ef) || 2.5))); r.ef = Math.min(2.8, (Number(r.ef) || 2.5) + 0.05); }
  else { r.n = 0; r.iv = 0; r.ef = Math.max(1.3, (Number(r.ef) || 2.5)-0.2); }
  r.due = v63Plus(r.iv);
  ST.xsrs[key] = r;
  try { if (typeof v62Mark === 'function') v62Mark(key, isNew); } catch (e) { }
  return r;
}
function v63XMet(key) { try { return typeof v62Met === 'function' && v62Met(key); } catch (e) { return false; } }
/* What the Court's schedule holds due today, less what was met today. */
function v63CourtDue() {
  var o = (typeof ST !== 'undefined' && ST && v63IsObj(ST.xsrs)) ? ST.xsrs : {};
  var t = v63Today(), out = [];
  Object.keys(o).forEach(function (k) {
    var r = o[k];
    if (!r || typeof r.due !== 'string' || r.due > t || v63XMet(k)) return;
    out.push(k);
  });
  return out;
}
if (typeof statRecord === 'function') {
  var _v63StatRecord = statRecord;
  statRecord = function (q, ok) {
    var out = _v63StatRecord.apply(this, arguments);
    try { if (q && typeof q.id === 'string' && v63Own(v63CourtQs(), q.id)) { v63XStep('q:' + q.id, !!ok); stSave(); } } catch (e) { }
    return out;
  };
}
if (typeof v39SvcMark === 'function') {
  var _v63SvcMark = v39SvcMark;
  v39SvcMark = function (id, got) {
    var out = _v63SvcMark.apply(this, arguments);
    try { if (typeof id === 'string' && id) { v63XStep('s:' + id, !!got); stSave(); } } catch (e) { }
    return out;
  };
}
if (typeof v39CardMark === 'function') {
  var _v63CardMark = v39CardMark;
  v39CardMark = function (id, got) {
    var out = _v63CardMark.apply(this, arguments);
    try { if (typeof id === 'string' && id.indexOf('cms:') === 0) { v63XStep('r:' + id, !!got); stSave(); } } catch (e) { }
    return out;
  };
}
/* The Certified round: the Court's questions due today, ten at most, none met today. */
function v63StartCourtDue() {
  var by = v63CourtQs();
  var pool = v63CourtDue().filter(function (k) { return k.indexOf('q:') === 0 && v63Own(by, k.slice(2)); }).slice(0, 10).map(function (k) { return by[k.slice(2)]; });
  if (!pool.length) { v32Go({ view: 'cms' }, 'push'); return true; }
  if (typeof stopTimer === 'function') stopTimer();
  S._fin = null; S._v25lt = null;
  S.mode = 'drill';
  S.section = v63W('courtRound');
  S._v53drill = 'all';
  S._again = function () { v63StartCourtDue(); };
  S.pool = pool; S.idx = 0; S.correct = 0; S.results = [];
  v63ExplicitKeys(pool);
  if (typeof resetQ === 'function') resetQ();
  S.view = 'quiz';
  try { if (typeof V32 !== 'undefined' && V32) V32.pend = 'push'; } catch (e) { }
  render();
  return true;
}
if (typeof v62Sources === 'function') {
  var _v63Sources = v62Sources;
  v62Sources = function () {
    var s = _v63Sources.apply(this, arguments);
    try { var n = v63CourtDue().length; s.court = n; s.reviews += n; } catch (e) { }
    return s;
  };
}
if (typeof v62TodayHtml === 'function') {
  var _v63TodayHtml = v62TodayHtml;
  v62TodayHtml = function () {
    var html = _v63TodayHtml.apply(this, arguments);
    try {
      var n = v63CourtDue().length;
      var row = '<li><button class="v25row" type="button" data-v63="court" data-v63n="' + n + '"><span class="v25row-name">' + v63Esc(v63W('court'))
        + '</span><span class="v25row-line">' + v63Esc(n ? v63W('courtDue', { n: n }) : v63W('courtNone')) + '</span></button></li>';
      var at = html.indexOf('</ul>', html.indexOf('v62-lines'));
      if (at > 0) html = html.slice(0, at) + row + html.slice(at);
    } catch (e) { }
    return html;
  };
}
function v63Click(e) {
  try {
    var t = e && e.target;
    var b = t && typeof t.closest === 'function' ? t.closest('[data-v63]') : null;
    if (!b) return;
    var act = b.getAttribute('data-v63');
    if (act === 'court') { e.preventDefault(); v32Push(function () { v63StartCourtDue(); }); }
  } catch (err) { }
}
try { if (typeof document !== 'undefined' && document && typeof document.addEventListener === 'function') document.addEventListener('click', v63Click); } catch (e) { }

/* =========== C3. the CMS tab at Village, passed explicitly; distinct questions; the plan's tasting line =========== */

var V63_CMS_LEVEL = 'certified';
/* A question dealt from the CMS tab is kept under the Village key, whatever level the device stands at. */
function v63ExplicitKeys(pool) {
  try {
    if (typeof V51_KEYS === 'undefined' || !V51_KEYS || typeof missKey !== 'function') return;
    (pool || []).forEach(function (q) { if (q && typeof q === 'object' && !V51_KEYS.has(q)) V51_KEYS.set(q, (V63_CMS_LEVEL === 'certified' ? '' : V63_CMS_LEVEL + '|') + missKey(q)); });
  } catch (e) { }
}
if (typeof v53Questions === 'function') {
  var _v63Questions = v53Questions;
  v53Questions = function (id, scope) {
    if (scope === 'cms' || typeof v53LevelQuestions !== 'function' || typeof v53CmsQuestions !== 'function') return _v63Questions.apply(this, arguments);
    return v53LevelQuestions(id, V63_CMS_LEVEL).concat(v53CmsQuestions(id));
  };
}
if (typeof v53StartDrill === 'function') {
  var _v63StartDrill = v53StartDrill;
  v53StartDrill = function () {
    var out = _v63StartDrill.apply(this, arguments);
    try { if (out && S && S.view === 'quiz') v63ExplicitKeys(S.pool); } catch (e) { }
    return out;
  };
}
if (typeof v53SubjectLine === 'function') {
  var _v63SubjectLine = v53SubjectLine;
  v53SubjectLine = function () {
    var line = _v63SubjectLine.apply(this, arguments);
    try {
      var cur = (typeof v53Lv === 'function') ? v53Lv().name : '';
      var to = (typeof v53cLvName === 'function') ? v53cLvName(V63_CMS_LEVEL) : 'Village';
      if (cur && cur !== to) line = String(line).split(' at ' + cur + ' ').join(' at ' + to + ' ');
    } catch (e) { }
    return line;
  };
}
/* The headline: each question once, however many subjects it serves. */
function v63ReadyDistinct() {
  var seen = {}, met = 0, total = 0;
  var add = function (k, got) { if (v63Own(seen, k)) return; seen[k] = 1; total++; if (got) met++; };
  (typeof v53SubjectList === 'function' ? v53SubjectList() : []).forEach(function (s) {
    [['intro', 'intro|'], ['certified', '']].forEach(function (p) {
      v53LevelQuestions(s.id, p[0]).forEach(function (q) { var k = p[1] + v53cKey(q); add(k, v53Got(k)); });
    });
    v53CmsRaw(s).forEach(function (q) { add('cms|' + q.id, v53KeyForms(q.id).some(v53Got)); });
  });
  return { met: met, total: total };
}
if (typeof v53AllReady === 'function') {
  var _v63AllReady = v53AllReady;
  v53AllReady = function () {
    try { return v63ReadyDistinct(); } catch (e) { return _v63AllReady.apply(this, arguments); }
  };
}
/* The tasting line of the Study Plan reads the Court's grid record beside the calls the tasting room keeps. */
function v63GridCalls() {
  var n = 0, c = 0;
  try {
    var o = (typeof v53CourtGridRec === 'function') ? v53CourtGridRec() : {};
    Object.keys(o).forEach(function (k) { var r = o[k]; if (r && typeof r === 'object') { n += Number(r.n) || 0; c += Number(r.c) || 0; } });
  } catch (e) { }
  return { n: n, c: c };
}
if (typeof tastingReadiness === 'function') {
  var _v63Tasting = tastingReadiness;
  tastingReadiness = function (lvl) {
    var base = _v63Tasting.apply(this, arguments);
    try {
      var g = v63GridCalls();
      if (!g.n) return base;
      var t = (typeof ST !== 'undefined' && ST && ST.tast) ? ST.tast : { n: 0, c: 0 };
      var n = (Number(t.n) || 0) + g.n, c = (Number(t.c) || 0) + g.c;
      var need = base && base.need ? base.need : 60;
      var acc = Math.round(100 * c / n);
      if (n < 10) return { state: 'thin', calls: n, acc: acc, need: need, grid: g.n };
      return { state: acc >= need ? 'ok' : 'below', calls: n, acc: acc, need: need, grid: g.n };
    } catch (e) { return base; }
  };
}

/* =========== C4. a change of level asks first =========== */

/* Asked only where the device holds answers: on a fresh device a level costs nothing to change. */
function v63AskLevel(lv) {
  try {
    if (typeof activeLevel === 'undefined' || !lv || lv === activeLevel) return true;
    if (!(typeof ST !== 'undefined' && ST && ST.q && Object.keys(ST.q).length)) return true;
    if (typeof window === 'undefined' || !window || typeof window.confirm !== 'function') return true;
    var name = (typeof v53cLvName === 'function') ? v53cLvName(lv) : lv;
    var from = (typeof v53cLvName === 'function') ? v53cLvName(activeLevel) : activeLevel;
    return !!window.confirm(v63W('askLevel', { to: name, from: from }));
  } catch (e) { return true; }
}
if (typeof v25ChooseLevel === 'function') {
  var _v63Choose = v25ChooseLevel;
  v25ChooseLevel = function (lv) {
    if (!v63AskLevel(lv)) return;
    return _v63Choose.apply(this, arguments);
  };
}
if (typeof v32Act === 'function') {
  var _v63Act = v32Act;
  v32Act = function (act, node) {
    try {
      if ((act === 'chapterat' || act === 'chaptersat' || act === 'lvgo' || act === 'scope-pick') && node && typeof node.getAttribute === 'function') {
        var lv = node.getAttribute('data-lv');
        if (lv && !v63AskLevel(lv)) return;
      }
    } catch (e) { }
    return _v63Act.apply(this, arguments);
  };
}
if (typeof v44Open === 'function') {
  var _v63Open44b = v44Open;
  v44Open = function (node) {
    try {
      var kind = node && node.getAttribute('data-v44-kind'), extra = node && node.getAttribute('data-v44-extra');
      if (kind === 'primer' && extra && !v63AskLevel(extra)) return;
    } catch (e) { }
    return _v63Open44b.apply(this, arguments);
  };
}

/* =========== C5. a run screen lights the tab that started it =========== */

var V63_TAB = { from: '' };
function v63RunView(v) { return (typeof V32_RUN !== 'undefined' && V32_RUN && !!V32_RUN[v]) || v === 'griddrill'; }
if (typeof v25NavWord === 'function') {
  var _v63NavWord = v25NavWord;
  v25NavWord = function () {
    var w = _v63NavWord.apply(this, arguments);
    try {
      /* a run the layers give no tab of its own (More's, the generic owner) lights the tab it started from */
      if (typeof S !== 'undefined' && S && v63RunView(S.view)) return (w === 'more' && V63_TAB.from) ? V63_TAB.from : w;
      V63_TAB.from = w;
    } catch (e) { }
    return w;
  };
}

/* =========== C6. the route registry =========== */

/* A later view registers here, { draw, parent, tab, name }, and is drawn by this layer's one render, so no later
   layer need wrap render again. draw returns the view's element (or an HTML string). */
var V63_ROUTES = {};
function v63Route(view, spec) {
  if (!view || !spec || typeof spec.draw !== 'function') return false;
  V63_ROUTES[view] = spec;
  try { if (typeof V32_PARENT !== 'undefined' && V32_PARENT && spec.parent) V32_PARENT[view] = spec.parent; } catch (e) { }
  try { if (typeof V32_OWNER !== 'undefined' && V32_OWNER && spec.tab) V32_OWNER[view] = spec.tab; } catch (e) { }
  try {
    if (typeof V25_VIEWS !== 'undefined' && V25_VIEWS) {
      V25_VIEWS[view] = function (arg) {
        var out = spec.draw(arg);
        if (typeof out !== 'string') return out;
        var box = document.createElement('div');
        box.innerHTML = out;
        return box;
      };
    }
  } catch (e) { }
  return true;
}

/* =========== after every draw =========== */

function v63AfterDraw() {
  var doc = v63Doc();
  if (!doc || typeof S === 'undefined' || !S) return;
  var root = doc.getElementById('app');
  if (!root) return;
  var view = S.view;
  v63NoBack(root, view);
  if (V63_ROOMS[view] || root.querySelector('nav.v48-nav')) v63Rooms(root);
  if (view === 'brennans') v63Sections(root);
  if (view === 'housereference') v63WholeRow(root);
  if (view === 'cmssubject' || view === 'cms') v63CmsRows(root);
  if (/^(cms|cmssubject|cmsgrid|grape|griddrill)$/.test(view)) v63Misprints(root);
  if (view === 'grape' || view === 'grapes') v63Grapes(root);
  if (view === 'sync') v63SyncNote(root);
  v63Wording(root);
}
if (typeof render === 'function') {
  var _v63Render = render;
  render = function () {
    var out = _v63Render.apply(this, arguments);
    try { v63AfterDraw(); } catch (e) { }
    return out;
  };
}

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v63-style'); if (had && had.id === 'v63-style') return; }
  var css = document.createElement('style');
  css.id = 'v63-style';
  css.textContent = [
    '.wrap .v63-off{display:block;margin-top:4px;font-size:.85em;color:var(--parch2);font-style:italic}',
    '.wrap .v63-beyond{margin:12px 0 6px;font-size:.95em}',
    '.wrap .v63-printed{display:block;margin-top:4px;font-size:.85em;color:var(--parch2);font-style:italic}',
    '.wrap .v63-gridnote{margin:8px 0;color:var(--parch2);font-style:italic}',
    '.wrap nav.v48-nav.v63-chips{display:flex;flex-wrap:nowrap;gap:4px;overflow-x:auto;grid-template-columns:none;max-width:100%;min-width:0}',
    '.wrap nav.v48-nav.v63-chips .v48-nav-button{flex:0 0 auto;width:auto;min-width:44px;min-height:44px;padding:4px 7px;font-size:.78rem;white-space:nowrap}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
