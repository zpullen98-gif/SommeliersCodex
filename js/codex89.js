/* ================== CODEX LXXXIX: WEIGHT ==================

   The review's Wave 8, its engineering half (engineering-03 and 04).
   Loaded after codex88.js and before boot.js. It edits no earlier layer and
   no data file; every wrapper is typeof guarded and outermost, and the layer
   declares with var and function only. Every string it shows lives in
   V89_WORDS (read by v89W).

   WHAT THIS LAYER DOES, and the rule each part keeps:

   1. THE FLAGSHIPS IN TWO PARTS. js/data-flagships.js (FLAGSHIPS) now holds
      of each record only the fields a published reader draws with no
      flagship page open: its id, key, group, region, producer, producerId
      and place, its wine's name and appellation, its two cards and its two
      questions (the decks, the drills, the due counts and the engine's own
      reads of a question, qidAudit, findByKey and srsRecord, read those at
      once, so they stay at boot). The rest of a record, how to say it, the
      year, the wine in full, the line for the table, the story, the other
      wines, the traps and the sources, stands in its group's file,
      js/flagships/<group>.js, which sets FLAGSHIP_LONG[group]. All of it is
      built by .scripts/flagships/build-flagships.cjs; FLAGSHIP_SPLIT names
      the order of the fields and each group file.
   2. THE LOADER. v89Long(group) is a promise: one script tag a group, once,
      resolved when FLAGSHIP_LONG[group] is set, when each record of the
      group is made whole again in FLAGSHIPS (v89Whole: the boot record and
      its long fields in the shipped order). A failure is said plainly with
      a door to try again, never a blank page.
   3. THE PAGES WAIT FOR THEIR GROUP. A house's page (#/v/flagship/{id}) and
      a group's page (#/v/flaggroup/{key}), the only published draws of a
      long field, first ask for the group; until it is on the device they
      show a short Loading line, and then the published draw runs unchanged.
      A deck, a drill, a list, Find, the region page and the Champagne room
      draw only boot fields and are not touched.
   4. THE WORKER installs its list in batches of six with cache no-cache,
      every group file in it, and keeps nothing of an install that fails
      (sw.js, codex-v156). The stored level is never moved. */

var V89_WORDS = {
  loading: 'Loading',
  failed: 'Could not load; try again',
  retry: 'Try again'
};
function v89W(key) { return Object.prototype.hasOwnProperty.call(V89_WORDS, key) ? V89_WORDS[key] : ''; }
function v89Esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function v89Own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function v89Str(s) { return typeof s === 'string' ? s.trim() : ''; }

var FLAGSHIP_LONG = (typeof FLAGSHIP_LONG === 'object' && FLAGSHIP_LONG) ? FLAGSHIP_LONG : {};
var V89 = { asked: {}, done: {}, failed: {}, waits: {} };

/* =========== 1. the parts as read =========== */

function v89Split() {
  try { return (typeof FLAGSHIP_SPLIT !== 'undefined' && FLAGSHIP_SPLIT && typeof FLAGSHIP_SPLIT === 'object') ? FLAGSHIP_SPLIT : null; } catch (e) { return null; }
}
function v89Data() {
  try { return (typeof FLAGSHIPS !== 'undefined' && FLAGSHIPS && typeof FLAGSHIPS === 'object') ? FLAGSHIPS : null; } catch (e) { return null; }
}
function v89GroupOf(id) {
  var d = v89Data(), s = v89Str(id);
  var r = (d && s && v89Own(d, s)) ? d[s] : null;
  return r && typeof r === 'object' ? v89Str(r.group) : '';
}
/* the record whole: its boot fields and its long ones, each where it stands, in the shipped order */
function v89Merge(boot, long, split) {
  var b = boot || {}, l = long || {}, out = {};
  (split && split.order || []).forEach(function (k) {
    if (k === 'wine') {
      if (!v89Own(b, 'wine') && !v89Own(l, 'wine')) return;
      var bw = v89Own(b, 'wine') && b.wine ? b.wine : {}, lw = v89Own(l, 'wine') && l.wine ? l.wine : {}, w = {};
      (split.wine || []).forEach(function (x) { if (v89Own(bw, x)) w[x] = bw[x]; else if (v89Own(lw, x)) w[x] = lw[x]; });
      out.wine = w;
      return;
    }
    if (v89Own(b, k)) out[k] = b[k];
    else if (v89Own(l, k)) out[k] = l[k];
  });
  /* a field the order does not name is never dropped: it follows, the boot record's first */
  [b, l].forEach(function (x) { Object.keys(x).forEach(function (k) { if (!v89Own(out, k)) out[k] = x[k]; }); });
  return out;
}
function v89Whole(id) {
  var d = v89Data(), split = v89Split(), s = v89Str(id);
  if (!d || !s || !v89Own(d, s)) return null;
  var g = v89GroupOf(s);
  var long = (g && v89Own(FLAGSHIP_LONG, g) && FLAGSHIP_LONG[g] && v89Own(FLAGSHIP_LONG[g], s)) ? FLAGSHIP_LONG[g][s] : null;
  return split ? v89Merge(d[s], long, split) : d[s];
}
/* the group's records made whole in FLAGSHIPS, once its long fields are on the device */
function v89Fold(group) {
  var g = v89Str(group), d = v89Data();
  if (!g || !d || !v89Own(FLAGSHIP_LONG, g) || !FLAGSHIP_LONG[g] || typeof FLAGSHIP_LONG[g] !== 'object') return false;
  Object.keys(FLAGSHIP_LONG[g]).forEach(function (id) {
    if (v89Own(d, id) && v89GroupOf(id) === g) { var w = v89Whole(id); if (w) d[id] = w; }
  });
  V89.done[g] = 1;
  return true;
}
/* every group whose file has already run (a gate's sandbox runs them itself) */
function v89Settle() {
  Object.keys(FLAGSHIP_LONG).forEach(function (g) { if (!V89.done[g]) v89Fold(g); });
  return Object.keys(V89.done).length;
}
function v89Ready(group) {
  var g = v89Str(group), split = v89Split();
  if (!g || !split || !split.files || !v89Own(split.files, g)) return true;
  if (!V89.done[g] && v89Own(FLAGSHIP_LONG, g)) v89Fold(g);
  return !!V89.done[g];
}

/* =========== 2. the loader =========== */

function v89Long(group) {
  var g = v89Str(group), split = v89Split();
  if (v89Ready(g)) return Promise.resolve(g);
  if (V89.asked[g]) return V89.asked[g];
  var src = split.files[g];
  V89.asked[g] = new Promise(function (resolve, reject) {
    var tag = null;
    var fail = function () {
      V89.asked[g] = null;
      V89.failed[g] = 1;
      try { if (tag && tag.parentNode) tag.parentNode.removeChild(tag); } catch (e) { }
      reject(new Error(v89W('failed')));
    };
    try {
      tag = document.createElement('script');
      tag.async = true;
      tag.setAttribute('data-v89', g);
      tag.onload = function () {
        if (v89Fold(g)) { V89.failed[g] = 0; resolve(g); } else fail();
      };
      tag.onerror = fail;
      tag.src = src;
      (document.head || document.documentElement).appendChild(tag);
    } catch (e) { fail(); }
  });
  return V89.asked[g];
}

/* =========== 3. the pages wait for their group =========== */

function v89Head(title, sub) {
  try { if (typeof v58Head === 'function') return v58Head(title, sub); } catch (e) { }
  return '<div class="viewhead"><h2 tabindex="-1" class="v32-h">' + v89Esc(title) + '</h2></div>';
}
function v89WaitHtml(view, arg, group, title, sub) {
  var failed = !!V89.failed[group];
  var body = failed
    ? '<p class="v32-line" role="alert" id="v89-failed">' + v89Esc(v89W('failed')) + '</p><p><button type="button" class="btn small" data-v89="retry" data-view="' + v89Esc(view) + '" data-arg="' + v89Esc(arg) + '" data-group="' + v89Esc(group) + '" id="v89-retry">' + v89Esc(v89W('retry')) + '</button></p>'
    : '<p class="v32-line" role="status" id="v89-loading">' + v89Esc(v89W('loading')) + '</p>';
  return '<div class="v25page v58 v58-view v89-wait" id="v89-wait" data-v89-group="' + v89Esc(group) + '" aria-busy="' + (failed ? 'false' : 'true') + '">' + v89Head(title, sub) + body + '</div>';
}
function v89Showing(view, arg) {
  try { return typeof S !== 'undefined' && S && S.view === view && typeof V58_ARGS !== 'undefined' && String(V58_ARGS[view] || '') === String(arg || ''); } catch (e) { return false; }
}
function v89Redraw() {
  try {
    if (typeof V32 !== 'undefined' && V32) V32.pend = 'none';
    if (typeof render === 'function') render();
    if (typeof v25FocusMain === 'function') v25FocusMain();
  } catch (e) { }
}
function v89Await(view, arg, group) {
  var k = view + '|' + arg;
  if (V89.waits[k]) return;
  V89.waits[k] = 1;
  v89Long(group).then(function () {
    V89.waits[k] = 0;
    if (v89Showing(view, arg)) v89Redraw();
  }, function () {
    V89.waits[k] = 0;
    if (v89Showing(view, arg)) v89Redraw();
  });
}
/* a view of codex58 that draws a long field: its group asked for first, the published draw unchanged after */
function v89Gate(view, groupOf, titleOf) {
  if (typeof V58_VIEWS === 'undefined' || !V58_VIEWS || !V58_VIEWS[view] || typeof V58_VIEWS[view].draw !== 'function') return;
  var drawn = V58_VIEWS[view].draw;
  V58_VIEWS[view].draw = function (arg) {
    var a = String(arg || ''), g = '';
    try { g = groupOf(a); } catch (e) { g = ''; }
    if (!g || v89Ready(g)) return drawn.apply(this, arguments);
    if (!V89.failed[g]) v89Await(view, a, g);
    var t = ['', ''];
    try { t = titleOf(a); } catch (e) { t = ['', '']; }
    return v89WaitHtml(view, a, g, t[0], t[1]);
  };
}
v89Gate('flagship', function (a) { return v89GroupOf(a); }, function (a) {
  var d = v89Data(), r = d && v89Own(d, a) ? d[a] : null;
  return [v89Str(r && r.producer), v89Str(r && r.place)];
});
v89Gate('flaggroup', function (a) {
  var g = (typeof v58Group === 'function') ? v58Group(a) : null;
  return g ? v89Str(g.key) : '';
}, function (a) {
  var g = (typeof v58Group === 'function') ? v58Group(a) : null;
  return [g ? v89Str(g.title) : '', ''];
});

/* Try again: the failure forgotten, the group asked for afresh, the page drawn again with its Loading line */
(function () {
  if (typeof document === 'undefined' || !document || typeof document.addEventListener !== 'function') return;
  document.addEventListener('click', function (e) {
    var t = e && e.target;
    var node = t && typeof t.closest === 'function' ? t.closest('[data-v89="retry"]') : null;
    if (!node) return;
    if (typeof e.preventDefault === 'function') e.preventDefault();
    var g = node.getAttribute('data-group') || '', view = node.getAttribute('data-view') || '', arg = node.getAttribute('data-arg') || '';
    V89.failed[g] = 0;
    v89Await(view, arg, g);
    if (v89Showing(view, arg)) v89Redraw();
  });
})();
