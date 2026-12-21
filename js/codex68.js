/* ================== CODEX LXVIII: ONE GRAPE PAGE ==================

   The review's wave 4, its third row. A grape page read in the order a
   server needs it, and a root that finds a grape in one tap. Loaded after
   codex67.js and before boot.js. It edits no earlier layer and no data
   file; every wrapper is typeof guarded and outermost, and the layer
   declares with var and function only. Every string it shows lives in
   V68_WORDS (read by v68W); its CSS lives in its own v68-style element,
   every selector under .wrap, every colour one of the house's own tokens.
   It works on the drawn page after each render, as codex63 and codex64 do,
   so the pages' own HTML (and the gates that read it) is unchanged.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. ONE STRUCTURE CARD (#v68-structure), two labelled lines: the grape's
      own structure, as the table writes it, and the Court's grid as
      examined, each read the grid holds, "Medium plus" and never
      "Medium +". The old Colour and structure section is folded shut.
   2. ONE REGION SECTION (#v68-regions): every region and country the join
      names for the grape, under its country, the countries in order, each
      region once. The old section's two lists of doors are hidden.
   3. AT OUR TABLES (#v68-tables), beside codex64's By the glass tonight
      and On our list: every served dish whose pairing names one of this
      grape's wines on the present list, a door each. A past dish never.
   4. FIVE STICKY CHIPS (#v68-chips): Structure, At the table, On our list,
      At our tables, Regions, each jumping to its section. A chip whose
      section is empty or missing is not drawn. The old row of chips is
      hidden.
   5. PRESENT IT AT TEN SECONDS: the ten second line is the one to say,
      with codex65's countdown from ten; the forty five second line and the
      sale fold under Longer. The grape page's card holds the door.
   6. THE GRAPES ROOT: a find box (accents optional, words read at their
      start, the trade's short forms; a hit opens the grape and never
      changes the level) and one Grape cards door that folds every deck,
      the list kept below.
   7. A grape page drawn cold, before the house arrives, is drawn again
      when it does (codex61's wake), so its house sections are never lost. */

var V68_WORDS = {
  chipsLabel: 'On this page',
  cStructure: 'Structure',
  cTable: 'At the table',
  cList: 'On our list',
  cTables: 'At our tables',
  cRegions: 'Regions',
  structureH: 'Structure',
  ownLine: 'The grape',
  courtLine: 'The Court\'s grid, as examined',
  courtNone: 'Not one of the Court\'s tasting grapes, so the grid holds no examined read.',
  courtRead: '{region}: {rows}',
  present: 'Present it in ten seconds',
  tablesH: 'At our tables',
  tablesLine: 'Served dishes whose pairing names a {name} wine on our list.',
  tFirst: 'the glass',
  tSecond: 'second choice',
  tValue: 'value bottle',
  tClassic: 'sweet spot bottle',
  tSplurge: 'splurge bottle',
  tHalf: 'half bottle',
  regionsH: 'Where it grows',
  regionsLine: 'Every region the Codex joins to {name}, by country, each once.',
  regionsNone: 'No region is joined to this grape yet.',
  usa: 'United States',
  allOf: 'All of {name}',
  tenAsk: 'Say it in ten seconds.',
  clock: 'Start the ten seconds',
  tenH: 'In ten seconds',
  longer: 'Longer: the forty five second line and the sale',
  findLabel: 'Find a grape',
  findHolder: 'A grape or another name for it',
  findNone: 'No grape answers. Try the start of a word.',
  findOne: 'One grape',
  findMany: '{n} grapes',
  cardsDoor: 'Grape cards',
  cardsLine: 'Every deck: the cards at the table, the grape cards, white, red and every grape'
};
function v68W(key, vars) {
  var s = Object.prototype.hasOwnProperty.call(V68_WORDS, key) ? V68_WORDS[key] : key;
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v68Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v68Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v68Str(s) { return typeof s === 'string' ? s.trim() : ''; }
function v68Doc() { try { return (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') ? document : null; } catch (e) { return null; } }
function v68Fold(s) {
  if (typeof v66Fold === 'function') { try { return v66Fold(s); } catch (e) { } }
  var t = String(s == null ? '' : s);
  try { t = t.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { }
  return t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}
function v68Tokens(q) {
  try { if (typeof v66Tokens === 'function') return v66Tokens(q); } catch (e) { }
  return v68Fold(q).split(' ').filter(Boolean);
}
function v68House() { try { return (typeof v28House === 'function') ? v28House() : null; } catch (e) { return null; } }
function v68Grape(slug) { try { return (typeof v53GrapeFind === 'function') ? v53GrapeFind(slug) : null; } catch (e) { return null; } }
function v68All() { try { return (typeof v53GrapeOrder === 'function') ? v53GrapeOrder().all : []; } catch (e) { return []; } }
function v68Table(slug) { try { return (typeof v57T === 'function') ? v57T(slug) : null; } catch (e) { return null; } }

/* =========== 1. the structure card =========== */

/* the Court's rows said as words: "Medium +" is Medium plus, a spaced hyphen a comma */
function v68Court(s) {
  var t = String(s == null ? '' : s);
  t = t.replace(/\b(Medium|Med)\s*\+(?=\s|$|[,.;)])/g, 'Medium plus').replace(/\b(Medium|Med)\s*-(?=\s|$|[,.;)])/g, 'Medium minus');
  return t.replace(/\s+-\s+/g, ', ');
}
var V68_ROWS = [['sweetness', 'Sweetness'], ['acidity', 'Acidity'], ['tannin', 'Tannin'], ['bitterness', 'Bitterness'], ['alcohol', 'Alcohol']];
function v68CourtReads(slug) {
  var reads = [];
  try { reads = (typeof v53ReadsOf === 'function') ? v53ReadsOf(slug) : []; } catch (e) { reads = []; }
  return reads.map(function (rd) {
    var st = (rd && rd.structure && typeof rd.structure === 'object') ? rd.structure : {};
    var rows = V68_ROWS.filter(function (x) { return v68Own(st, x[0]); }).map(function (x) {
      var v = Array.isArray(st[x[0]]) ? st[x[0]] : [st[x[0]]];
      return x[1] + ' ' + v.map(function (o) { return v68Court(o); }).filter(Boolean).join(' or ');
    });
    if (!rows.length) return '';
    return v68W('courtRead', { region: v68Court(v68Str(rd.region)) || '', rows: rows.join(', ') });
  }).filter(Boolean);
}
function v68Own1(slug) {
  var t = v68Table(slug);
  var s = t && t.glass && typeof t.glass === 'object' ? v68Str(t.glass.structure) : '';
  return v68Court(s);
}
function v68StructureHtml(slug) {
  var own = v68Own1(slug);
  var reads = v68CourtReads(slug);
  var html = '<section class="card v68-structure" id="v68-structure" aria-labelledby="v68-structure-h"><h3 class="secgroup" id="v68-structure-h">' + v68Esc(v68W('structureH')) + '</h3><dl class="v68-two">';
  html += '<dt>' + v68Esc(v68W('ownLine')) + '</dt><dd id="v68-own">' + v68Esc(own) + '</dd>';
  html += '<dt>' + v68Esc(v68W('courtLine')) + '</dt><dd id="v68-court">' + (reads.length ? reads.map(function (x) { return '<span class="v68-read">' + v68Esc(x) + '</span>'; }).join('') : v68Esc(v68W('courtNone'))) + '</dd>';
  html += '</dl>';
  var t = v68Table(slug);
  if (t && t.lines && v68Str(t.lines.s10)) html += '<button type="button" class="btn small ghost" data-v68="go" data-view="grapepresent" data-arg="' + v68Esc(slug) + '" id="v68-present">' + v68Esc(v68W('present')) + '</button>';
  return html + '</section>';
}

/* =========== 2. the regions, by country, each once =========== */

function v68Regions(slug) {
  var r = v68Grape(slug);
  var ix = null;
  try { ix = (typeof v39Index === 'function') ? v39Index() : null; } catch (e) { ix = null; }
  if (!r || !ix) return [];
  var by = {}, seen = {};
  (Array.isArray(r.targets) ? r.targets : []).forEach(function (t) {
    if (!t || v68Own(seen, t)) return;
    var a = null, c = null, g = null;
    try { a = (typeof v39Find === 'function') ? v39Find(t) : null; } catch (e) { a = null; }
    try { c = a ? null : ((typeof v39Country === 'function') ? v39Country(t) : null); } catch (e) { c = null; }
    if (!c && !a) return;
    seen[t] = 1;
    var gk = String(ix.group[t] || t);
    try { g = (typeof v39Country === 'function') ? v39Country(gk) : null; } catch (e) { g = null; }
    var gname = gk === 'usa' ? v68W('usa') : ((g && v68Str(g.name)) || gk);
    if (!v68Own(by, gname)) by[gname] = { name: gname, places: [] };
    if (a) by[gname].places.push({ arg: 'region:' + t, name: v68Str(a.name) || t, c: 1 });
    else by[gname].places.push({ arg: 'country:' + t, name: v68W('allOf', { name: v68Str(c.name) || t }), c: 0 });
  });
  return Object.keys(by).sort(function (x, y) { return x.localeCompare(y); }).map(function (k) {
    by[k].places.sort(function (x, y) { return (x.c-y.c) || x.name.localeCompare(y.name); });
    return by[k];
  });
}
function v68RegionsHtml(slug) {
  var r = v68Grape(slug);
  var list = v68Regions(slug);
  var html = '<section class="v68-regions" id="v68-regions" aria-labelledby="v68-regions-h"><h3 class="secgroup" id="v68-regions-h">' + v68Esc(v68W('regionsH')) + '</h3>';
  if (!list.length) return html + '<p class="v32-line">' + v68Esc(v68W('regionsNone')) + '</p></section>';
  html += '<p class="v32-line">' + v68Esc(v68W('regionsLine', { name: r ? r.name : '' })) + '</p>';
  list.forEach(function (c) {
    html += '<h4 class="v68-country" data-country="' + v68Esc(c.name) + '">' + v68Esc(c.name) + '</h4><ul class="v39-lines v39-list v53-doors v68-places">';
    c.places.forEach(function (x) { html += '<li><button type="button" class="btn small ghost" data-v68="go" data-view="regions" data-arg="' + v68Esc(x.arg) + '" data-v68place="' + v68Esc(x.arg) + '">' + v68Esc(x.name) + '</button></li>'; });
    html += '</ul>';
  });
  return html + '</section>';
}

/* =========== 3. at our tables: served dishes only =========== */

var V68_TIER = { first: 'tFirst', second: 'tSecond', value: 'tValue', classic: 'tClassic', splurge: 'tSplurge', half: 'tHalf' };
function v68Served(d) {
  if (!d || !d.id) return false;
  try { if (typeof v60IsPast === 'function') return !v60IsPast(d); } catch (e) { }
  return !/^\s*Past /.test(String(d.section || ''));
}
/* every served dish whose ladder names one of the grape's wines on the present list, in the pack's order */
function v68TablesFor(slug) {
  var h = v68House();
  if (!h || typeof v64GrapeWines !== 'function' || typeof v64Ladder !== 'function' || typeof v64Pairing !== 'function') return [];
  var ids = {};
  v64GrapeWines(h, slug).forEach(function (w) { ids[w.id] = w; });
  var out = [];
  (Array.isArray(h.dishes) ? h.dishes : []).filter(v68Served).forEach(function (d) {
    var p = v64Pairing(d);
    if (!p) return;
    var hits = v64Ladder(h, d).filter(function (x) { return v68Own(ids, x.id); });
    if (hits.length) out.push({ dish: d, hits: hits.map(function (x) { return { tier: x.tier, wine: ids[x.id] }; }) });
  });
  return out;
}
function v68TablesHtml(slug) {
  var rows = v68TablesFor(slug);
  if (!rows.length) return '';
  var r = v68Grape(slug);
  return '<section class="v68-tables" id="v68-tables" aria-labelledby="v68-tables-h"><h3 class="secgroup" id="v68-tables-h">' + v68Esc(v68W('tablesH')) + '</h3>'
    + '<p class="v32-line">' + v68Esc(v68W('tablesLine', { name: r ? r.name : '' })) + '</p><ul class="v68-dishes">' + rows.map(function (x) {
      var said = x.hits.map(function (y) { return (y.wine.name || '') + ', ' + v68W(V68_TIER[y.tier] || 'tFirst'); });
      return '<li><button type="button" class="v64-door v68-dish" data-v64="dish" data-id="' + v68Esc(x.dish.id) + '">' + v68Esc(x.dish.name) + '</button><span class="v64-soft">' + v68Esc(said.join('; ')) + '</span></li>';
    }).join('') + '</ul></section>';
}

/* =========== 4. the five chips =========== */

var V68_CHIPS = [['v68-structure', 'cStructure'], ['v57-table-h', 'cTable'], ['v64-grape', 'cList'], ['v68-tables', 'cTables'], ['v68-regions', 'cRegions']];
/* a section counts when it is drawn and holds more than its heading */
function v68Filled(doc, id) {
  var n = doc.getElementById(id);
  if (!n) return false;
  var box = (n.tagName === 'H3' && n.parentNode) ? n.parentNode : n;
  var head = box.querySelector('h3');
  var text = String(box.textContent || '').trim();
  return text.length > String(head ? head.textContent : '').trim().length;
}
function v68ChipsHtml(doc) {
  var chips = V68_CHIPS.filter(function (c) { return v68Filled(doc, c[0]); });
  if (!chips.length) return '';
  return '<nav class="v32chips v68-chips" id="v68-chips" aria-label="' + v68Esc(v68W('chipsLabel')) + '">' + chips.map(function (c) {
    return '<button type="button" class="v28-chip" data-v68="jump" data-to="' + c[0] + '">' + v68Esc(v68W(c[1])) + '</button>';
  }).join('') + '</nav>';
}

/* =========== the grape page, drawn =========== */

function v68Node(doc, html) {
  var box = doc.createElement('div');
  box.innerHTML = html;
  return box.firstChild;
}
function v68After(ref, node) { if (ref && ref.parentNode && node) ref.parentNode.insertBefore(node, ref.nextSibling); }
function v68GrapePage(root, slug) {
  var doc = v68Doc();
  var page = root.querySelector('.v53-grape');
  if (!doc || !page || page.querySelector('#v68-structure')) return;
  var table = page.querySelector('section.v57-table');
  var head = page.querySelector('.viewhead');
  if (!head) return;
  /* the card, ahead of At the table */
  var card = v68Node(doc, v68StructureHtml(slug));
  if (table) table.parentNode.insertBefore(card, table); else v68After(head, card);
  /* codex64's section, when a cold draw left it out */
  if (!page.querySelector('#v64-grape') && typeof v64Grape === 'function') { try { v64Grape(root); } catch (e) { } }
  var last = page.querySelector('#v64-grape') || table || card;
  var tables = v68TablesHtml(slug);
  if (tables) { var tn = v68Node(doc, tables); v68After(last, tn); last = tn; }
  var regions = v68Node(doc, v68RegionsHtml(slug));
  v68After(last, regions);
  /* the old cards the new ones replace: folded or hidden, never taken off */
  var prof = page.querySelector('#v53-gs-profile');
  if (prof) prof.open = false;
  var old = page.querySelector('#v53-gs-regions .v39-body');
  if (old) Array.prototype.forEach.call(old.children, function (n, i, all) {
    if (n.tagName !== 'H4') return;
    var t = String(n.textContent || '');
    if (t !== 'Region articles' && t !== 'Countries') return;
    n.hidden = true;
    var next = n.nextElementSibling;
    if (next && next.tagName === 'UL') next.hidden = true;
  });
  var steps = page.querySelector('nav.v53-steps');
  if (steps) steps.hidden = true;
  var chips = v68ChipsHtml(doc);
  if (chips) {
    var nav = v68Node(doc, chips);
    v68After(head, nav);
    /* the chips stand under codex32's sticky Back, never behind it */
    var back = root.querySelector('.v32back');
    var top = back ? Math.round(back.getBoundingClientRect().height) : 0;
    if (top > 0) nav.style.top = top + 'px';
  }
}

/* =========== 5. present it at ten seconds =========== */

var V68_SECS = 10;
var V68_CLOCK = { left: 0, t: null };
function v68Tick() {
  var doc = v68Doc(), out = doc ? doc.getElementById('v65-left') : null;
  if (V68_CLOCK.left <= 0) { if (V68_CLOCK.t) clearInterval(V68_CLOCK.t); V68_CLOCK.t = null; if (out) out.textContent = (typeof v65W === 'function') ? v65W('clockDone') : ''; return; }
  if (out) out.textContent = (typeof v65W === 'function') ? v65W('clockLeft', { n: V68_CLOCK.left }) : String(V68_CLOCK.left);
  V68_CLOCK.left -= 1;
}
/* codex65's clock and its tick, at ten seconds; the layer's own tick only where codex65 is absent */
function v68Clock() {
  if (typeof V65_CLOCK !== 'undefined' && V65_CLOCK && typeof v65Tick === 'function') {
    if (V65_CLOCK.t) clearInterval(V65_CLOCK.t);
    V65_CLOCK.left = V68_SECS;
    v65Tick();
    V65_CLOCK.t = setInterval(v65Tick, 1000);
    return;
  }
  if (V68_CLOCK.t) clearInterval(V68_CLOCK.t);
  V68_CLOCK.left = V68_SECS;
  v68Tick();
  V68_CLOCK.t = setInterval(v68Tick, 1000);
}
function v68Present(root) {
  var doc = v68Doc();
  var page = root.querySelector('#v57-present');
  if (!doc || !page) return;
  var slug = page.getAttribute('data-present') || '';
  var t = v68Table(slug);
  var ten = t && t.lines ? v68Str(t.lines.s10) : '';
  if (!ten) return;
  var ask = page.querySelector('.v57-pcard .v57-pask');
  if (ask) ask.hidden = true;
  if (ask && !page.querySelector('#v68-clock')) {
    v68After(ask, v68Node(doc, '<div class="v65-clock v68-clock" id="v68-clock"><p class="v68-tenask">' + v68Esc(v68W('tenAsk')) + '</p><button type="button" class="btn small ghost" data-v68="clock" id="v68-clockgo">' + v68Esc(v68W('clock')) + '</button> <span id="v65-left" aria-live="polite"></span></div>'));
  }
  var shown = page.querySelector('section.v57-ptable');
  if (shown && !page.querySelector('#v68-ten')) {
    var sec = v68Node(doc, '<section class="v57 v57-table v68-tenbox" id="v68-ten" aria-labelledby="v68-ten-h"><h3 class="secgroup v57-h" id="v68-ten-h">' + v68Esc(v68W('tenH')) + '</h3><p class="v57-ten v68-ten">' + v68Esc(ten) + '</p></section>');
    shown.parentNode.insertBefore(sec, shown);
    var fold = doc.createElement('details');
    fold.className = 'v68-longer';
    fold.innerHTML = '<summary>' + v68Esc(v68W('longer')) + '</summary>';
    shown.parentNode.insertBefore(fold, shown);
    fold.appendChild(shown);
  }
}

/* =========== 6. the Grapes root: a find box and one cards door =========== */

var V68_FIND = { q: '' };
var V68_HITS = 8;
function v68Hay(r) {
  var t = v68Table(r.slug);
  var names = [r.name, r.court || ''];
  if (t && Array.isArray(t.aliases)) names = names.concat(t.aliases);
  return ' ' + v68Fold(names.join(' ')) + ' ';
}
function v68Find(q) {
  var tokens = v68Tokens(q);
  if (!tokens.length) return [];
  return v68All().filter(function (r) {
    var hay = v68Hay(r);
    return tokens.every(function (x) { return hay.indexOf(' ' + x) >= 0; });
  });
}
function v68HitsHtml(q) {
  if (!v68Str(q)) return '';
  var hits = v68Find(q);
  if (!hits.length) return '<p class="v32-line" role="status">' + v68Esc(v68W('findNone')) + '</p>';
  return '<p class="v32-line" role="status">' + v68Esc(hits.length === 1 ? v68W('findOne') : v68W('findMany', { n: hits.length })) + '</p><ul class="v25rows v32rows v68-hitrows">' + hits.slice(0, V68_HITS).map(function (r) {
    var line = '';
    try { line = (typeof v53GrapeShort === 'function') ? v53GrapeShort(r) : ''; } catch (e) { line = ''; }
    return '<li><button class="v25row" type="button" data-v68="grape" data-slug="' + v68Esc(r.slug) + '"><span class="v25row-name">' + v68Esc(r.name) + '</span>' + (line ? '<span class="v25row-line">' + v68Esc(line) + '</span>' : '') + '</button></li>';
  }).join('') + '</ul>';
}
function v68RootFind(root) {
  var doc = v68Doc();
  var page = root.querySelector('.v53-grapes');
  if (!doc || !page || page.querySelector('#v68-find')) return;
  var head = page.querySelector('.viewhead');
  if (!head) return;
  var find = v68Node(doc, '<section class="v68-find" id="v68-find"><label class="v68-label" for="v68-q">' + v68Esc(v68W('findLabel')) + '</label>'
    + '<input class="sainput" id="v68-q" type="search" autocomplete="off" spellcheck="false" placeholder="' + v68Esc(v68W('findHolder')) + '" value="' + v68Esc(V68_FIND.q) + '">'
    + '<div id="v68-hits" aria-live="polite">' + v68HitsHtml(V68_FIND.q) + '</div></section>');
  v68After(head, find);
  /* one Grape cards door: every deck folded under it, moved, never taken off */
  var cardsSec = null, h = page.querySelector('#v53-g-cards');
  if (h && h.parentNode && h.parentNode.tagName === 'SECTION') cardsSec = h.parentNode;
  var tableRow = page.querySelector('#v57-door-cards');
  var tableLi = tableRow ? tableRow.parentNode : null;
  if (!cardsSec && !tableLi) return;
  var door = doc.createElement('details');
  door.className = 'v68-cards';
  door.id = 'v68-cards';
  door.innerHTML = '<summary id="v68-cards-door"><span class="v25row-name">' + v68Esc(v68W('cardsDoor')) + '</span><span class="v25row-line">' + v68Esc(v68W('cardsLine')) + '</span></summary>';
  var inner = doc.createElement('ul');
  inner.className = 'v25rows v32rows v68-decks';
  if (tableLi) inner.appendChild(tableLi);
  door.appendChild(inner);
  if (cardsSec) door.appendChild(cardsSec);
  v68After(find, door);
}

/* =========== after every draw =========== */

function v68AfterDraw() {
  var doc = v68Doc();
  if (!doc || typeof S === 'undefined' || !S) return;
  var root = doc.getElementById('app') || doc.body;
  if (!root) return;
  var view = S.view;
  if (view === 'grape') {
    /* drawn before the house arrived: codex61's wake draws it again */
    try { if (typeof v61Cold === 'function' && v61Cold() && typeof V61_BOOT !== 'undefined' && V61_BOOT && V61_BOOT.drew) V61_BOOT.drew.grape = true; } catch (e) { }
    var slug = '';
    try { slug = (typeof v32Arg === 'function') ? v32Arg('grape') : ''; } catch (e) { slug = ''; }
    if (slug) { try { v68GrapePage(root, slug); } catch (e) { } }
  }
  if (view === 'grapepresent') { try { v68Present(root); } catch (e) { } }
  if (view === 'grapes') { try { v68RootFind(root); } catch (e) { } }
}
if (typeof render === 'function') {
  var _v68Render = render;
  render = function () {
    var out = _v68Render.apply(this, arguments);
    try { v68AfterDraw(); } catch (e) { }
    return out;
  };
}

/* =========== the taps =========== */

function v68Click(ev) {
  var node = ev && ev.target && ev.target.closest ? ev.target.closest('[data-v68]') : null;
  if (!node || node.disabled) return;
  var doc = v68Doc();
  var act = node.getAttribute('data-v68');
  if (act === 'jump') {
    ev.preventDefault();
    var to = doc ? doc.getElementById(node.getAttribute('data-to') || '') : null;
    if (!to) return;
    if (to.tagName === 'DETAILS') to.open = true;
    try { to.scrollIntoView({ block: 'start' }); } catch (e) { }
    return;
  }
  if (act === 'clock') { ev.preventDefault(); v68Clock(); return; }
  if (act === 'go') {
    ev.preventDefault();
    var view = node.getAttribute('data-view') || '', arg = node.getAttribute('data-arg');
    if (!view) return;
    if (typeof v25Go === 'function') v25Go(view, arg);
    else if (typeof v32Go === 'function') v32Go({ view: view, arg: arg || '' }, 'push');
    return;
  }
  if (act === 'grape') {
    ev.preventDefault();
    var slug = node.getAttribute('data-slug') || '';
    if (slug && typeof v32Go === 'function') v32Go({ view: 'grape', arg: slug }, 'push');
    return;
  }
}
function v68Input(ev) {
  var node = ev && ev.target;
  if (!node || node.id !== 'v68-q') return;
  V68_FIND.q = String(node.value || '');
  var doc = v68Doc(), out = doc ? doc.getElementById('v68-hits') : null;
  if (out) out.innerHTML = v68HitsHtml(V68_FIND.q);
}
(function () {
  var doc = v68Doc();
  if (!doc || typeof doc.addEventListener !== 'function') return;
  try { doc.addEventListener('click', v68Click); doc.addEventListener('input', v68Input); } catch (e) { }
})();

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v68-style'); if (had && had.id === 'v68-style') return; }
  var css = document.createElement('style');
  css.id = 'v68-style';
  css.textContent = [
    '.wrap .v68-chips{position:sticky;top:0;z-index:6;background:var(--bg);margin:0 0 8px;padding:6px 0;display:flex;flex-wrap:nowrap;overflow-x:auto;gap:6px}',
    '.wrap .v68-chips .v28-chip{flex:0 0 auto;min-height:44px;white-space:nowrap}',
    '.wrap #v68-structure,.wrap #v57-table-h,.wrap #v64-grape,.wrap #v68-tables,.wrap #v68-regions{scroll-margin-top:124px}',
    '.wrap .v68-structure{margin:8px 0 12px}',
    '.wrap .v68-two{margin:4px 0 8px}',
    '.wrap .v68-two dt{font-weight:600;color:var(--gold-soft);margin-top:8px}',
    '.wrap .v68-two dd{margin:2px 0 0}',
    '.wrap .v68-read{display:block}',
    '.wrap .v68-tables,.wrap .v68-regions{margin:12px 0}',
    '.wrap .v68-dishes{list-style:none;margin:4px 0;padding:0}',
    '.wrap .v68-dishes li{padding:4px 0;border-bottom:1px solid var(--line)}',
    '.wrap .v68-dish{min-height:44px;text-align:left}',
    '.wrap .v68-dishes .v64-soft{display:block}',
    '.wrap .v68-country{margin:10px 0 2px}',
    '.wrap .v68-clock{margin:10px 0 0}',
    '.wrap details.v68-longer{margin:8px 0}',
    '.wrap details.v68-longer > summary,.wrap details.v68-cards > summary{cursor:pointer;min-height:44px}',
    '.wrap .v68-find{margin:8px 0 12px}',
    '.wrap .v68-label{display:block;font-size:.9em;color:var(--parch2);margin:4px 0}',
    '.wrap .v68-find input.sainput{width:100%;min-height:44px;box-sizing:border-box}',
    '.wrap details.v68-cards{border:1px solid var(--line);border-radius:8px;padding:6px 10px;margin:0 0 14px}',
    '.wrap details.v68-cards > summary .v25row-name,.wrap details.v68-cards > summary .v25row-line{display:block}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
