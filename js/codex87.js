/* ================== CODEX LXXXVII: THE CHAMPAGNE HOUSES AND DISTRICTS ==================

   The review's wave 7j. Loaded after codex86.js and before boot.js, with its
   data file js/data-champagne-districts.js (CHAMPAGNE_DISTRICTS, built by
   .scripts/champagne-districts/build-districts.cjs from districts.json)
   loaded just before it. The three new houses are records of
   js/data-champagne.js, built by .scripts/champagne/build-champagne.cjs as
   the sheet's 23 are. It edits no earlier layer and no data body; every
   wrapper is typeof guarded and outermost, and the layer declares with var
   and function only. Every string it shows lives in V87_WORDS (read by
   v87W); its CSS lives in its own v87-style element.

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. THE HOUSES ROOM (codex59, #/v/champagne): the sheet's 23 stay in the
      sheet's order under the sheet's heading; the houses the plan adds
      after them (Charles Heidsieck, Rare, Benoit Lahaye), each a record
      with no class sheet entry, are listed under their own heading, on our
      list but not on the class sheet. The filter reads both lists. The
      four districts follow, each a door.
   2. A HOUSE PAGE: its facts say "n on our list", the list's current rows
      of the producers the join (js/data-join.js) ties to the house, never
      a past row; In the Codex holds a door to its district.
   3. A DISTRICT PAGE (#/v/champdistrict/<id>): its villages and grand
      crus, soils, the lie of the land, the grape it leans to, the style,
      the houses there (doors to their pages) and On our list by village,
      the current rows the build counted, each producer's rows a door to
      its card where earlier layers give one; past wines never drawn.
      Doors: the Champagne region page (beside codex69's chapter), the
      houses room, each house page in the district, and Find (a district's
      name, or "district").
   4. THE DRILL (chd:all, or chd:<key> for one district) on codex32's card
      screen: name the district from a village, and the grape a district
      leans to. A front with two right answers is never dealt.

   THE STORE. A drill answer is recorded with statRecord under its chd- id;
   codex27's house key test is widened to the chd- prefix, so no level, no
   Court bar and no sitting card counts it and no spaced review deals it.
   The stored level is never moved. */

var V87_WORDS = {
  moreH: 'On our list, not on the class sheet',
  moreLine: 'Houses the class sheet does not carry, each with rows on our list. Their pages are drawn as the sheet\'s are.',
  districtsH: 'The districts',
  districtsLine: 'Four districts of Champagne, each with its villages, soils, grape, style, houses and our list by village.',
  districtRow: '{n} houses \u00b7 {m} on our list',
  districtRow1: '1 house \u00b7 {m} on our list',
  onListH: 'Our list',
  onList: '{n} on our list',
  onList1: '1 on our list',
  onList0: 'None on our list now',
  districtH: 'The district',
  pageH: 'Champagne districts',
  pageSub: 'A district of Champagne',
  indexSub: 'Four districts with villages in the Codex',
  indexLead: 'Each district of Champagne the region record gives villages, with its houses and our list by village.',
  villagesH: 'Villages and grand crus',
  villagesLine: '{n} villages, {m} of them Grand Cru.',
  grandCru: 'Grand Cru',
  soilsH: 'Soils',
  slopeH: 'The lie of the land',
  grapeH: 'The grape it leans to',
  styleH: 'Style',
  housesH: 'Houses here',
  housesLine: 'Houses of the houses room with their home in this district.',
  housesNone: 'No house of the houses room has its home here.',
  listH: 'On our list by village',
  listLine: '{n} on our list, current rows only, by the village the list or a house record gives.',
  listLine1: '1 on our list, current rows only, by the village the list or a house record gives.',
  elsewhereH: 'In the district, village not settled',
  rowsN: '{name}: {n} on our list',
  rowsN1: '{name}: 1 on our list',
  housePage: 'Read the house',
  rowCard: 'opens its card',
  listWait: 'The list is being read.',
  regionDoor: 'Champagne, the region',
  roomDoor: 'Champagne houses',
  otherH: 'The other districts',
  drill: 'Drill this district',
  drillAll: 'Drill the districts',
  study: 'Study only: nothing here counts toward a level, a Court bar or the sitting.',
  deck: 'Champagne districts',
  deckOne: 'Champagne districts: {name}',
  eyebrow: 'Champagne districts',
  frontVillage: 'Which district holds {village}?',
  hintVillage: 'Name the district.',
  frontGrape: 'Which grape does {name} lean to?',
  hintGrape: 'Name the grape.',
  backVillage: '{village} is in {name}.',
  backVillageGc: '{village} is in {name}, and Grand Cru.',
  another: 'Another round',
  none: 'Nothing to drill here.',
  regionH: 'The districts',
  regionLine: 'Each district its own page: villages, soils, grape, style, houses and our list by village.',
  findH: 'Champagne districts',
  findLine: '{n} villages \u00b7 {m} on our list',
  findAll: 'Every district of Champagne'
};
function v87W(key, vars) {
  var s = Object.prototype.hasOwnProperty.call(V87_WORDS, key) ? V87_WORDS[key] : '';
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}
function v87Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v87Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v87List(a) { return Array.isArray(a) ? a : []; }
function v87Str(s) { return typeof s === 'string' ? s.trim() : ''; }
function v87Doc() { try { return (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') ? document : null; } catch (e) { return null; } }
function v87Try(fn, dflt) { try { var v = fn(); return v == null ? dflt : v; } catch (e) { return dflt; } }
function v87Fold(s) { var x = String(s || '').toLowerCase(); try { x = x.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { } return x.replace(/[\u2018\u2019'`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
function v87Slug(s) { return v87Fold(s).replace(/ /g, '-'); }
var V87 = { arg: '', shared: null, reading: '' };
var V87_VIEW = 'champdistrict';
var V87_DECK_RE = /^chd:([a-z0-9-]+)$/;
var V87_ROUND = 10;

/* =========== 1. the data as read =========== */

function v87Data() { return (typeof CHAMPAGNE_DISTRICTS !== 'undefined' && CHAMPAGNE_DISTRICTS && Array.isArray(CHAMPAGNE_DISTRICTS.districts)) ? CHAMPAGNE_DISTRICTS : null; }
function v87Districts() { var d = v87Data(); return d ? d.districts.filter(function (x) { return x && /^chd-[a-z0-9-]+$/.test(String(x.id || '')) && v87Str(x.name); }) : []; }
function v87District(id) { var hit = null; v87Districts().some(function (d) { if (d.id === id || d.key === id) { hit = d; return true; } return false; }); return hit; }
function v87DistrictOf(houseKey) { var hit = null; v87Districts().some(function (d) { if (v87List(d.houses).some(function (h) { return h && h.key === houseKey; })) { hit = d; return true; } return false; }); return hit; }
function v87GrandCrus(d) { return v87List(d.villages).filter(function (v) { return v && v.grandCru; }).length; }
function v87Rows(d) { return Number(d && d.total) || 0; }
function v87House(key) { return v87Try(function () { return (typeof v59Rec === 'function') ? v59Rec(key) : null; }, null); }
/* a house's current rows on our list: the join ties the house to its key, and every list key of that key counts its rows now */
function v87J() { return (typeof CODEX_JOIN !== 'undefined' && CODEX_JOIN && CODEX_JOIN.champ && CODEX_JOIN.list) ? CODEX_JOIN : null; }
function v87HouseRows(key) {
  var J = v87J();
  if (!J || !v87Own(J.champ, key)) return null;
  var jk = J.champ[key], n = 0, any = false;
  Object.keys(J.list).forEach(function (k) {
    var x = J.list[k];
    if (Array.isArray(x) && x[0] === jk) { any = true; n += Number(x[1]) || 0; }
  });
  return any ? n : 0;
}
/* the houses the plan adds after the sheet's: a record with no class sheet entry */
function v87IsMore(r) { var s = r && r.sheet; return !!r && !(s && (v87Str(s.prints) || v87Str(s.label))); }

/* =========== 2. the houses room and a house page =========== */

function v87DistrictRows(cls) {
  return '<ul class="v25rows v32rows ' + (cls || '') + '">' + v87Districts().map(function (d) {
    var n = v87List(d.houses).length;
    var line = n === 1 ? v87W('districtRow1', { m: v87Rows(d) }) : v87W('districtRow', { n: n, m: v87Rows(d) });
    return '<li><button type="button" class="v25row" data-v87="open" data-id="' + v87Esc(d.id) + '"><span class="v25row-name">' + v87Esc(d.name) + '</span><span class="v25row-line">' + v87Esc(line) + '</span></button></li>';
  }).join('') + '</ul>';
}
function v87RoomHtml(html) {
  var list = v87Try(function () { return v59Houses(); }, []);
  var more = list.filter(v87IsMore);
  var out = String(html || '');
  if (more.length && more.length < list.length && out.indexOf('id="v87-more"') < 0) {
    var rows = [];
    more.forEach(function (r) {
      var re = new RegExp('<li data-v59-row="' + r.key + '"[^>]*>[\\s\\S]*?<\\/li>');
      var m = re.exec(out);
      if (m) { rows.push(m[0]); out = out.replace(m[0], ''); }
    });
    var end = out.indexOf('</ul></section>', out.indexOf('class="v32-sec v59-list"'));
    if (rows.length && end > 0) {
      var sec = '<section class="v32-sec v59-list v87-more" id="v87-more" aria-labelledby="v87-more-h"><h2 class="v32-h2" id="v87-more-h" tabindex="-1">' + v87Esc(v87W('moreH')) + '</h2>'
        + '<p class="v32-line">' + v87Esc(v87W('moreLine')) + '</p><ul class="v25rows v32rows v59-houses v87-morehouses">' + rows.join('') + '</ul></section>';
      out = out.slice(0, end + 15) + sec + out.slice(end + 15);
    }
  }
  if (v87Districts().length && out.indexOf('id="v87-room"') < 0) {
    var door = '<section class="v32-sec v87-room" id="v87-room" aria-labelledby="v87-room-h"><h2 class="v32-h2" id="v87-room-h" tabindex="-1">' + v87Esc(v87W('districtsH')) + '</h2>'
      + '<p class="v32-line">' + v87Esc(v87W('districtsLine')) + '</p>' + v87DistrictRows('v87-rooms') + '</section>';
    var at = out.lastIndexOf('</div>');
    out = at > 0 ? out.slice(0, at) + door + out.slice(at) : out + door;
  }
  return out;
}
function v87PageAdd(html, key) {
  var out = String(html || '');
  var n = v87HouseRows(key);
  if (n !== null && out.indexOf('v87-onlist') < 0) {
    var facts = out.indexOf('<dl class="v59-facts">');
    var end = facts >= 0 ? out.indexOf('</dl>', facts) : -1;
    var said = n === 0 ? v87W('onList0') : n === 1 ? v87W('onList1') : v87W('onList', { n: n });
    if (end > 0) out = out.slice(0, end) + '<dt>' + v87Esc(v87W('onListH')) + '</dt><dd class="v87-onlist" data-v87-rows="' + n + '">' + v87Esc(said) + '</dd>' + out.slice(end);
  }
  var d = v87DistrictOf(key);
  if (d && out.indexOf('id="v87-housedoor"') < 0) {
    var grp = '<div class="v59-cgroup v87-cgroup"><h3 class="secgroup v32-gh">' + v87Esc(v87W('districtH')) + '</h3><div class="v59-doors"><button type="button" class="btn ghost" data-v87="open" data-id="' + v87Esc(d.id) + '" id="v87-housedoor">' + v87Esc(d.name) + '</button></div></div>';
    var codex = out.indexOf('id="v59-s-codex"');
    var close = codex >= 0 ? out.indexOf('</section>', codex) : -1;
    if (close > 0) out = out.slice(0, close) + grp + out.slice(close);
  }
  return out;
}
(function () {
  if (typeof V59_VIEWS !== 'undefined' && V59_VIEWS && V59_VIEWS.champagne && typeof V59_VIEWS.champagne.draw === 'function') {
    var champ = V59_VIEWS.champagne.draw;
    V59_VIEWS.champagne.draw = function (arg) {
      var html = champ.apply(this, arguments);
      try {
        if (String(html).indexOf('data-v59-house="') > 0) {
          var m = /data-v59-house="([a-z0-9-]+)"/.exec(html);
          if (m) html = v87PageAdd(html, m[1]);
        } else if (String(html).indexOf('id="v59-root"') > 0) html = v87RoomHtml(html);
      } catch (e) { }
      return html;
    };
  }
})();

/* =========== 3. the district page =========== */

function v87Head(title, sub) {
  return (typeof v32Head === 'function') ? v32Head(title, sub) : '<div class="viewhead"><h2 tabindex="-1">' + v87Esc(title) + '</h2><div class="sub">' + v87Esc(sub) + '</div></div>';
}
function v87Sec(id, title, body) {
  return '<section class="card v87-sec" id="' + id + '" aria-labelledby="' + id + '-h"><h3 class="secgroup" id="' + id + '-h">' + v87Esc(title) + '</h3>' + body + '</section>';
}
/* the list as codex29 reads it: current entries alone */
function v87ListState() { return (typeof V29_LIST !== 'undefined' && V29_LIST) ? V29_LIST : null; }
function v87ListRead() {
  var L = v87ListState();
  if (!L || typeof v29Load !== 'function' || typeof v28House !== 'function') return;
  var h = v87Try(function () { return v28House(); }, null);
  var url = v87Try(function () { return v29ListUrl(h); }, '');
  if (!h || !url) return;
  if (L.url === url && (L.status === 'ready' || L.status === 'loading' || L.status === 'none' || L.status === 'failed')) return;
  v87Try(function () {
    return v29Load(h).then(function () {
      try { if (typeof S !== 'undefined' && S && S.view === V87_VIEW && typeof render === 'function') render(); } catch (e) { }
    });
  }, null);
}
function v87ListRows(pk) {
  var L = v87ListState();
  if (!L || L.status !== 'ready') return null;
  return v87List(L.rows).filter(function (r) { return r && r.pk === pk; });
}
/* the floor's current wine of a row's card, never a past one */
function v87Wine(id) {
  if (!id) return null;
  var h = v87Try(function () { return v28House(); }, null);
  var ws = v87Try(function () { return v28Wines(h); }, []);
  var hit = null;
  ws.some(function (w) { if (w && w.id === id) { hit = w; return true; } return false; });
  if (!hit) return null;
  var past = v87Try(function () { return (typeof v60IsPast === 'function') ? !!v60IsPast(hit) : /^\s*Past /.test(String(hit.section || '')); }, false);
  return past ? null : hit;
}
function v87RowHtml(r) {
  var name = v87Str(r.name) + (v87Str(r.vintage) ? ' ' + v87Str(r.vintage) : '');
  var w = v87Wine(r.card);
  if (w) return '<li><button class="v25row" type="button" data-v39="wine" data-id="' + v87Esc(w.id) + '" data-v87row="' + v87Esc(r.n) + '"><span class="v25row-name">' + v87Esc(name) + '</span><span class="v25row-line">' + v87Esc(v87W('rowCard')) + '</span></button></li>';
  return '<li class="v87-row" data-v87row="' + v87Esc(r.n) + '"><span class="v25row-name">' + v87Esc(name) + '</span></li>';
}
function v87HouseKeyOf(pk) {
  var J = v87J();
  if (!J || !v87Own(J.list, pk)) return '';
  var jk = J.list[pk][0], hit = '';
  Object.keys(J.champ).some(function (k) { if (J.champ[k] === jk && v87House(k)) { hit = k; return true; } return false; });
  return hit;
}
function v87ProducerHtml(p) {
  var rows = v87ListRows(p.key);
  var label = Number(p.rows) === 1 ? v87W('rowsN1', { name: p.name }) : v87W('rowsN', { name: p.name, n: p.rows });
  var hk = v87HouseKeyOf(p.key);
  var inner = rows === null ? '<p class="v87-wait">' + v87Esc(v87W('listWait')) + '</p>' : '<ul class="v25rows v32rows v87-rows">' + rows.map(v87RowHtml).join('') + '</ul>';
  if (hk) inner = '<p class="v87-doors"><button type="button" class="btn small ghost" data-go="champagne" data-arg="' + v87Esc(hk) + '">' + v87Esc(v87W('housePage')) + '</button></p>' + inner;
  return '<details class="v87-prod" data-v87-pk="' + v87Esc(p.key) + '" data-v87-n="' + v87Esc(p.rows) + '"><summary>' + v87Esc(label) + '</summary>' + inner + '</details>';
}
function v87PageHtml(arg) {
  var d = v87District(arg);
  if (!d) return v87IndexHtml();
  v87ListRead();
  var html = '<div class="v25page v32-root v87-page" id="v87-page" data-v87-district="' + v87Esc(d.id) + '">' + v87Head(d.name, v87W('pageSub'));
  html += '<p class="v28-btnrow v87-up"><button type="button" class="btn small ghost" data-v39="region" data-slug="champagne" id="v87-up-region">' + v87Esc(v87W('regionDoor')) + '</button>'
    + '<button type="button" class="btn small ghost" data-go="champagne" data-arg="" id="v87-up-room">' + v87Esc(v87W('roomDoor')) + '</button></p>';
  var vs = v87List(d.villages);
  html += v87Sec('v87-villages', v87W('villagesH'), '<p class="v32-line">' + v87Esc(v87W('villagesLine', { n: vs.length, m: v87GrandCrus(d) })) + '</p><ul class="v87-villages">' + vs.map(function (v) {
    return '<li data-v87-village="' + v87Esc(v.name) + '">' + v87Esc(v.name) + (v.grandCru ? ' <span class="v87-gc">' + v87Esc(v87W('grandCru')) + '</span>' : '') + '</li>';
  }).join('') + '</ul>');
  html += v87Sec('v87-soils', v87W('soilsH'), '<p>' + v87Esc(d.soils) + '</p>');
  html += v87Sec('v87-slope', v87W('slopeH'), '<p>' + v87Esc(d.slope) + '</p>');
  html += v87Sec('v87-grape', v87W('grapeH'), '<p class="v87-grapename">' + v87Esc(d.grape && d.grape.name) + '</p><p>' + v87Esc(d.grape && d.grape.text) + '</p>');
  html += v87Sec('v87-style', v87W('styleH'), '<p>' + v87Esc(d.style) + '</p>');
  var hs = v87List(d.houses).filter(function (h) { return h && v87House(h.key); });
  html += v87Sec('v87-houses', v87W('housesH'), hs.length ? '<p class="v32-line">' + v87Esc(v87W('housesLine')) + '</p><ul class="v25rows v32rows v87-houses">' + hs.map(function (h) {
    return '<li><button type="button" class="v25row" data-go="champagne" data-arg="' + v87Esc(h.key) + '" data-v87-house="' + v87Esc(h.key) + '"><span class="v25row-name">' + v87Esc(h.house) + '</span><span class="v25row-line">' + v87Esc(h.village) + '</span></button></li>';
  }).join('') + '</ul>' : '<p class="v32-line">' + v87Esc(v87W('housesNone')) + '</p>');
  var n = v87Rows(d);
  var list = '<p class="v32-line">' + v87Esc(n === 1 ? v87W('listLine1') : v87W('listLine', { n: n })) + '</p>';
  v87List(d.rows).forEach(function (g) {
    list += '<div class="v87-village" data-v87-listvillage="' + v87Esc(g.village) + '"><h4 class="v87-vh">' + v87Esc(g.village) + '</h4>' + v87List(g.producers).map(v87ProducerHtml).join('') + '</div>';
  });
  if (v87List(d.elsewhere).length) list += '<div class="v87-village" data-v87-listvillage=""><h4 class="v87-vh">' + v87Esc(v87W('elsewhereH')) + '</h4>' + v87List(d.elsewhere).map(v87ProducerHtml).join('') + '</div>';
  html += v87Sec('v87-list', v87W('listH'), list);
  html += '<div class="v28-btnrow v87-acts"><button type="button" class="btn gold" data-v87="deal" data-deck="chd:' + v87Esc(d.key) + '" id="v87-drill">' + v87Esc(v87W('drill')) + '</button>'
    + '<button type="button" class="btn ghost" data-v87="deal" data-deck="chd:all" id="v87-drillall">' + v87Esc(v87W('drillAll')) + '</button></div><p class="v87-study">' + v87Esc(v87W('study')) + '</p>';
  var others = v87Districts().filter(function (x) { return x.id !== d.id; });
  html += '<section class="v87-others" aria-labelledby="v87-others-h"><h3 class="secgroup" id="v87-others-h">' + v87Esc(v87W('otherH')) + '</h3><p class="v87-doors">' + others.map(function (x) {
    return '<button type="button" class="btn small ghost" data-v87="open" data-id="' + v87Esc(x.id) + '">' + v87Esc(x.name) + '</button>';
  }).join('') + '</p></section>';
  return html + '</div>';
}
function v87IndexHtml() {
  return '<div class="v25page v32-root v87-page" id="v87-page" data-v87-district="">' + v87Head(v87W('pageH'), v87W('indexSub'))
    + '<p class="v87-lead">' + v87Esc(v87W('indexLead')) + '</p>' + v87DistrictRows('v87-index')
    + '<div class="v28-btnrow v87-acts"><button type="button" class="btn gold" data-v87="deal" data-deck="chd:all" id="v87-drillall">' + v87Esc(v87W('drillAll')) + '</button></div><p class="v87-study">' + v87Esc(v87W('study')) + '</p></div>';
}
(function () {
  try {
    var copy = function (map) { if (typeof map === 'object' && map && v87Own(map, 'region')) map[V87_VIEW] = map.region; };
    if (typeof V32_PARENT !== 'undefined' && V32_PARENT) V32_PARENT[V87_VIEW] = 'region';
    if (typeof V32_OWNER !== 'undefined') copy(V32_OWNER);
    if (typeof V25_UNDER !== 'undefined') copy(V25_UNDER);
    if (typeof V25_HUB !== 'undefined') copy(V25_HUB);
    if (typeof V25_AREA !== 'undefined') copy(V25_AREA);
  } catch (e) { }
  try {
    if (typeof V25_VIEWS !== 'undefined' && V25_VIEWS) V25_VIEWS[V87_VIEW] = function () {
      var html = v87PageHtml(V87.arg);
      var after = function (box) {
        if (typeof v39Wire === 'function') { try { v39Wire(box); } catch (e) { } }
      };
      if (typeof v32Build === 'function') return v32Build(html, after);
      var box = document.createElement('div');
      box.innerHTML = html;
      after(box);
      return box;
    };
    if (typeof V25_GO !== 'undefined' && V25_GO) V25_GO[V87_VIEW] = function (arg) { v87Open(arg == null ? '' : String(arg)); };
  } catch (e) { }
})();
if (typeof v32Apply === 'function') {
  var _v87Apply = v32Apply;
  v32Apply = function (r) {
    try { if (r && r.view === V87_VIEW) V87.arg = String(r.arg || ''); } catch (e) { }
    return _v87Apply.apply(this, arguments);
  };
}
if (typeof v32Arg === 'function') {
  var _v87Arg = v32Arg;
  v32Arg = function (v) {
    if (v === V87_VIEW) return String(V87.arg || '');
    return _v87Arg.apply(this, arguments);
  };
}
function v87Open(id) {
  V87.arg = id || '';
  if (typeof v32Go === 'function') v32Go({ view: V87_VIEW, arg: V87.arg }, 'push');
}

/* =========== 4. the drill =========== */

function v87DeckOf(id) {
  var m = V87_DECK_RE.exec(String(id || ''));
  if (!m) return null;
  if (m[1] !== 'all' && !v87District(m[1])) return null;
  return { key: m[1] };
}
function v87IsHouseId(k) {
  if (typeof k !== 'string') return false;
  var bare = k.indexOf('|') > -1 ? k.slice(k.lastIndexOf('|') + 1) : k;
  return /^chd-[a-z0-9-]+$/.test(bare);
}
/* every card: a village names its district, a district names its grape */
function v87AllCards() {
  var out = [];
  v87Districts().forEach(function (d) {
    v87List(d.villages).forEach(function (v) {
      if (v && v87Str(v.name)) out.push({ kind: 'chd', way: 'village', id: d.id + '-v-' + v87Slug(v.name), key: d.key, front: v.name, answer: d.name, gc: !!v.grandCru, d: d });
    });
    if (d.grape && v87Str(d.grape.name)) out.push({ kind: 'chd', way: 'grape', id: d.id + '-grape', key: d.key, front: d.name, answer: d.grape.name, d: d });
  });
  return out;
}
/* A front shared by two cards whose answers differ is never dealt: one front, one right answer. */
function v87Shared() {
  var D = v87Data();
  if (V87.shared && V87.shared.d === D && V87.shared.n === v87AllCards().length) return V87.shared.ids;
  var by = {}, ids = {};
  v87AllCards().forEach(function (c) { var k = c.way + '|' + v87Fold(c.front); (by[k] = by[k] || []).push(c); });
  Object.keys(by).forEach(function (k) {
    var ans = {};
    by[k].forEach(function (c) { ans[v87Fold(c.answer)] = 1; });
    if (Object.keys(ans).length > 1) by[k].forEach(function (c) { ids[c.id] = 1; });
  });
  V87.shared = { d: D, n: v87AllCards().length, ids: ids };
  return ids;
}
function v87Cards(deckId) {
  var dk = v87DeckOf(deckId);
  if (!dk) return [];
  var shared = v87Shared();
  return v87AllCards().filter(function (c) { return (dk.key === 'all' || c.key === dk.key) && !v87Own(shared, c.id); }).map(function (c) { c.deck = String(deckId); return c; });
}
function v87Key(id) {
  var q = { id: id, cat: 'Champagne districts', q: id };
  try { return (typeof qKey === 'function') ? qKey(q) : id; } catch (e) { return id; }
}
function v87Rec(id) { try { var k = v87Key(id); return (typeof ST !== 'undefined' && ST && ST.q && v87Own(ST.q, k)) ? ST.q[k] : null; } catch (e) { return null; } }
/* A round: the cards never asked first, then the ones last missed, then the rest, ten at most, each band shuffled. */
function v87Round(deckId) {
  var bands = [[], [], []];
  v87Cards(deckId).forEach(function (c) {
    var r = v87Rec(c.id);
    if (!r) bands[0].push(c); else if (Number(r.s) === 0) bands[1].push(c); else bands[2].push(c);
  });
  var out = [];
  bands.forEach(function (b) {
    var x = (typeof shuffle === 'function') ? shuffle(b.slice()) : b.slice();
    x.forEach(function (c) { if (out.length < V87_ROUND) out.push(c); });
  });
  return out;
}
function v87Record(card, ok) {
  try {
    if (typeof v27RecordHouse === 'function') return v27RecordHouse(card.id, 'Champagne districts', card.answer, !!ok);
    if (typeof statRecord === 'function') statRecord({ id: card.id, cat: 'Champagne districts', q: card.answer }, !!ok);
  } catch (e) { }
  return card.id;
}
function v87FaceHtml(card, run) {
  var eyebrow = v87Esc(v87W('eyebrow'));
  var village = card.way === 'village';
  if (!run.flip) {
    return '<button type="button" class="card v28-front v87-face" data-v32="flip" id="v32-face" data-chd="' + v87Esc(card.id) + '"><span class="v28-eyebrow v28-ink">' + eyebrow + '</span>'
      + '<span class="v28-fname">' + v87Esc(village ? v87W('frontVillage', { village: card.front }) : v87W('frontGrape', { name: card.front })) + '</span>'
      + '<span class="v28-fhint">' + v87Esc(v87W(village ? 'hintVillage' : 'hintGrape')) + '</span></button>';
  }
  var sub = village ? v87W(card.gc ? 'backVillageGc' : 'backVillage', { village: card.front, name: card.answer }) : v87Str(card.d && card.d.grape && card.d.grape.text);
  return '<div class="card v28-back v87-face" id="v32-face" data-chd="' + v87Esc(card.id) + '"><p class="v28-eyebrow v28-ink">' + eyebrow + '</p>'
    + '<h3 class="v28-bname" tabindex="-1" id="v32-ans">' + v87Esc(card.answer) + '</h3>'
    + '<p class="v87-sub">' + v87Esc(sub) + '</p></div>';
}
if (typeof v32CardFace === 'function') {
  var _v87CardFace = v32CardFace;
  v32CardFace = function (c, run) {
    if (c && c.kind === 'chd') { try { return v87FaceHtml(c, run); } catch (e) { return ''; } }
    return _v87CardFace.apply(this, arguments);
  };
}
/* At the end of a round, Another round in place of the Library's door. */
if (typeof v32CardHtml === 'function') {
  var _v87CardHtml = v32CardHtml;
  v32CardHtml = function () {
    var html = String(_v87CardHtml.apply(this, arguments) || '');
    try {
      var run = S._v32run;
      if (!run || !run.v32 || !v87DeckOf(run.deckId) || run.deck.length) return html;
      return html.replace(/<button type="button" class="btn ghost" data-v32="another">[^<]*<\/button>/, '<button type="button" class="btn ghost" data-v87="deal" data-deck="' + v87Esc(run.deckId) + '" id="v87-another">' + v87Esc(v87W('another')) + '</button>');
    } catch (e) { return html; }
  };
}
if (typeof v32DeckDef === 'function') {
  var _v87DeckDef = v32DeckDef;
  v32DeckDef = function (id) {
    var dk = v87DeckOf(id);
    if (!dk) return _v87DeckDef.apply(this, arguments);
    var d = dk.key === 'all' ? null : v87District(dk.key);
    var def = { id: String(id), name: d ? v87W('deckOne', { name: d.name }) : v87W('deck'), cards: [], kind: 'chd', learnt: 0 };
    try { def.cards = v87Cards(id); def.learnt = def.cards.filter(function (c) { var r = v87Rec(c.id); return !!(r && Number(r.s) >= 1); }).length; } catch (e) { def.cards = []; }
    return def;
  };
}
/* Got it or Again: the answer recorded under the card's chd- id, as a house drill. */
if (typeof v32Grade === 'function') {
  var _v87Grade = v32Grade;
  v32Grade = function (got) {
    var card = null;
    try { var run = S._v32run; if (run && run.v32 && run.flip && run.deck.length && v87DeckOf(run.deckId)) card = run.cards[run.deck[0]]; } catch (e) { card = null; }
    var out = _v87Grade.apply(this, arguments);
    try { if (card && card.kind === 'chd') v87Record(card, !!got); } catch (e) { }
    return out;
  };
}
/* Back: a drill to the district it was dealt from, a district page to the Champagne region page. */
if (typeof v32ParentRoute === 'function') {
  var _v87ParentRoute = v32ParentRoute;
  v32ParentRoute = function () {
    try {
      var run = S._v32run, dk = null;
      if (S.view === 'housedeck' && run && run.v32) dk = v87DeckOf(run.deckId);
      if (S.view === 'deck') dk = v87DeckOf(S._v32deck);
      if (dk) { var d = dk.key === 'all' ? null : v87District(dk.key); return { view: V87_VIEW, arg: d ? d.id : '' }; }
      if (S.view === V87_VIEW) return { view: 'region', arg: 'champagne' };
    } catch (e) { }
    return _v87ParentRoute.apply(this, arguments);
  };
}
if (typeof v27IsHouseKey === 'function') {
  var _v87IsHouseKey = v27IsHouseKey;
  v27IsHouseKey = function (k) { return v87IsHouseId(k) || _v87IsHouseKey.apply(this, arguments); };
}
if (typeof v27IsHouseQ === 'function') {
  var _v87IsHouseQ = v27IsHouseQ;
  v27IsHouseQ = function (q) { return !!(q && v87IsHouseId(q.id)) || _v87IsHouseQ.apply(this, arguments); };
}
function v87Start(deckId) {
  if (!v87DeckOf(deckId) || typeof v32StartRun !== 'function') return false;
  var cards = v87Round(deckId);
  if (!cards.length) { if (typeof toast === 'function') toast(v87W('none')); return false; }
  return v32StartRun(deckId, { cards: cards, push: true, keepOrder: true });
}

/* =========== 5. the doors =========== */

function v87Node(doc, html) { var t = doc.createElement('div'); t.innerHTML = html; return t.firstChild; }
/* the Champagne region page: beside codex69's chapter */
function v87RegionDoor(root) {
  var doc = v87Doc(), key = '';
  try { key = (typeof v32Arg === 'function') ? String(v32Arg('region') || '') : ''; } catch (e) { key = ''; }
  if (!doc || key !== 'champagne' || !v87Districts().length || root.querySelector('#v87-region')) return;
  var node = v87Node(doc, '<section class="card v87-regiondoor" id="v87-region" aria-labelledby="v87-region-h"><h3 class="secgroup" id="v87-region-h">' + v87Esc(v87W('regionH')) + '</h3>'
    + '<p class="v32-line">' + v87Esc(v87W('regionLine')) + '</p>' + v87DistrictRows('v87-regionrows') + '</section>');
  var at = root.querySelector('#v69-chapter');
  if (at && at.parentNode) { at.parentNode.insertBefore(node, at.nextSibling); return; }
  var page = root.querySelector('.v39-article') || root, head = page.querySelector('.viewhead');
  if (head && head.parentNode) head.parentNode.insertBefore(node, head.nextSibling); else page.appendChild(node);
}
function v87AfterDraw() {
  var doc = v87Doc();
  if (!doc || typeof S === 'undefined' || !S) return;
  var root = doc.getElementById('app') || doc.body;
  if (!root) return;
  if (S.view === 'region') { try { v87RegionDoor(root); } catch (e) { } }
}
if (typeof v78AfterDraw === 'function') {
  var _v87AfterDraw = v78AfterDraw;
  v78AfterDraw = function () {
    var out = _v87AfterDraw.apply(this, arguments);
    try { v87AfterDraw(); } catch (e) { }
    return out;
  };
}
/* Find: a district's name opens it; "district" lists the four. */
var V87_FIND = /(^| )districts?( |$)/;
function v87FindHtml(q) {
  var f = v87Fold(q);
  if (!f || !v87Districts().length) return '';
  var padded = ' ' + f + ' ';
  var named = v87Districts().filter(function (d) { return padded.indexOf(' ' + v87Fold(d.name) + ' ') >= 0; });
  var all = V87_FIND.test(f);
  if (!named.length && !all) return '';
  var list = named.length ? named : v87Districts();
  var rows = list.map(function (d) {
    return '<li><button type="button" class="secbtn" data-v87="open" data-id="' + v87Esc(d.id) + '"><span>' + v87Esc(d.name) + '</span><span class="n">' + v87Esc(v87W('findLine', { n: v87List(d.villages).length, m: v87Rows(d) })) + '</span></button></li>';
  }).join('');
  if (named.length) rows += '<li><button type="button" class="secbtn" data-v87="open" data-id=""><span>' + v87Esc(v87W('findAll')) + '</span></button></li>';
  return '<section class="v87-find" id="v87-find"><h3 class="secgroup">' + v87Esc(v87W('findH')) + '</h3><ul class="v32hits">' + rows + '</ul></section>';
}
if (typeof v32SearchResults === 'function') {
  var _v87SearchResults = v32SearchResults;
  v32SearchResults = function (q) {
    var html = _v87SearchResults.apply(this, arguments);
    try { var add = v87FindHtml(q); if (add) html = add + (html || ''); } catch (e) { }
    return html;
  };
}

/* =========== the taps =========== */

function v87Click(ev) {
  var t = ev && ev.target;
  var node = t && t.closest ? t.closest('[data-v87]') : null;
  if (!node || node.disabled) return;
  var act = node.getAttribute('data-v87');
  if (['open', 'deal'].indexOf(act) < 0) return;
  ev.preventDefault();
  if (typeof ev.stopPropagation === 'function') ev.stopPropagation();
  try { if (typeof v32Remember === 'function') v32Remember(node); } catch (e) { }
  if (act === 'open') { v87Open(node.getAttribute('data-id') || ''); return; }
  if (act === 'deal') v87Start(node.getAttribute('data-deck') || '');
}
(function () {
  var doc = v87Doc();
  if (!doc || typeof doc.addEventListener !== 'function') return;
  try { doc.addEventListener('click', v87Click, true); } catch (e) { }
})();

/* =========== the style =========== */

(function () {
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') return;
  if (typeof document.getElementById === 'function') { var had = document.getElementById('v87-style'); if (had && had.id === 'v87-style') return; }
  var css = document.createElement('style');
  css.id = 'v87-style';
  css.textContent = [
    '.wrap .v87-page,.wrap .v87-face,.wrap .v87-find,.wrap .v87-regiondoor,.wrap .v87-room,.wrap .v87-more{overflow-wrap:anywhere;max-width:100%}',
    '.wrap .v87-sec,.wrap .v87-regiondoor{margin:12px 0;text-align:left}',
    '.wrap .v87-sec p{margin:6px 0}',
    '.wrap .v87-villages{columns:2;column-gap:16px;margin:6px 0;padding-left:18px}',
    '.wrap .v87-villages li{break-inside:avoid;margin:2px 0}',
    '.wrap .v87-gc{font-size:.85em;opacity:.9;white-space:nowrap}',
    '.wrap .v87-grapename{font-weight:600}',
    '.wrap .v87-vh{margin:12px 0 4px}',
    '.wrap .v87-prod{border-top:1px solid var(--line,#5a4c38);margin:0}',
    '.wrap .v87-prod>summary{min-height:44px;display:flex;align-items:center;cursor:pointer}',
    '.wrap .v87-row{padding:8px 0}',
    '.wrap .v87-doors,.wrap .v87-up{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0}',
    '.wrap .v87-doors .btn,.wrap .v87-up .btn{min-height:44px;max-width:100%;white-space:normal;text-align:left}',
    '.wrap .v87-study,.wrap .v87-sub,.wrap .v87-lead,.wrap .v87-wait{margin:6px 0;font-size:.95em;opacity:.9}',
    '.wrap .v87-face{text-align:left}',
    '.wrap .v87-others{margin:12px 0}'
  ].join('\n');
  try { (document.head || document.documentElement).appendChild(css); } catch (e) { }
})();
