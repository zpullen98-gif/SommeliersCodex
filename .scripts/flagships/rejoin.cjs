/* rejoin: the flagships whole again, from the boot file and the group files (codex89, Weight).

   Since codex89 the build writes js/data-flagships.js (the boot file: FLAGSHIPS with each record's boot fields,
   FLAGSHIP_GROUPS, FLAGSHIP_META and FLAGSHIP_SPLIT, which names the fields and the group files) and one file a group,
   js/flagships/<group>.js, holding the long fields of its records in FLAGSHIP_LONG[group]. Every tool that reads the
   flagships' text reads them through here, never the boot file alone.

   merge(boot, long, split): one record whole, its fields in the shipped order (split.order, and split.wine for the
   wine), each from the boot record where it stands there, else from the long one; a field the order does not name
   follows, so nothing either part holds is ever dropped.
   load(jsDir, over): runs the boot file and every group file it names in a sandbox (over maps a path under the Codex
   root to a scratch text, or is a function giving a file's text by that path, null when it is missing) and returns { FLAGSHIPS (whole), BOOT, LONG, GROUPS, META, SPLIT, missing }.
   sha(o): sha256 of JSON.stringify(o).
   WHOLE_SHA: the sha of FLAGSHIPS as master held it at 223bd40, before the split, computed from that file; the build
   and the gate prove the rejoined whole against it. A later edition that changes a record's text moves it on purpose. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const WHOLE_SHA = '3ae595bc55518ac7b6eee9c263edac60c1b601e2a1192efe8fa023cfdbb9cb10';
const own = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);

function merge(boot, long, split) {
  const b = boot || {}, l = long || {}, out = {};
  (split.order || []).forEach((k) => {
    if (k === 'wine') {
      const bw = own(b, 'wine') ? b.wine : {}, lw = own(l, 'wine') ? l.wine : {};
      if (!own(b, 'wine') && !own(l, 'wine')) return;
      const w = {};
      (split.wine || []).forEach((x) => { if (own(bw, x)) w[x] = bw[x]; else if (own(lw, x)) w[x] = lw[x]; });
      out.wine = w;
      return;
    }
    if (own(b, k)) out[k] = b[k];
    else if (own(l, k)) out[k] = l[k];
  });
  /* a field the order does not name is never dropped: it follows, the boot record's first */
  [b, l].forEach((x) => Object.keys(x).forEach((k) => { if (!own(out, k)) out[k] = x[k]; }));
  return out;
}
function sha(o) { return crypto.createHash('sha256').update(JSON.stringify(o)).digest('hex'); }

function load(jsDir, over) {
  const root = path.resolve(jsDir, '..');
  const o = over || {};
  const text = typeof over === 'function' ? over : (rel) => own(o, rel) ? o[rel] : (fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), 'utf8') : null);
  const ctx = {};
  vm.createContext(ctx);
  const bootRel = path.relative(root, path.join(jsDir, 'data-flagships.js')).split(path.sep).join('/');
  vm.runInContext(String(text(bootRel) || '') + '\n;this.__b = [typeof FLAGSHIPS !== "undefined" ? FLAGSHIPS : null, typeof FLAGSHIP_GROUPS !== "undefined" ? FLAGSHIP_GROUPS : null, typeof FLAGSHIP_META !== "undefined" ? FLAGSHIP_META : null, typeof FLAGSHIP_SPLIT !== "undefined" ? FLAGSHIP_SPLIT : null];', ctx);
  const [BOOT, GROUPS, META, SPLIT] = ctx.__b;
  const missing = [];
  const files = (SPLIT && SPLIT.files) || {};
  Object.keys(files).forEach((g) => {
    const rel = path.relative(root, path.join(jsDir, String(files[g]).replace(/^js\//, '').replace(/[?#].*$/, ''))).split(path.sep).join('/');
    const t = text(rel);
    if (t === null) { missing.push(rel); return; }
    vm.runInContext(t, ctx);
  });
  const LONG = vm.runInContext('typeof FLAGSHIP_LONG !== "undefined" ? FLAGSHIP_LONG : {}', ctx);
  const whole = {};
  Object.keys(BOOT || {}).forEach((id) => {
    const g = BOOT[id] && BOOT[id].group;
    const l = own(LONG, g) && own(LONG[g], id) ? LONG[g][id] : null;
    whole[id] = SPLIT ? merge(BOOT[id], l, SPLIT) : BOOT[id];
  });
  return { FLAGSHIPS: JSON.parse(JSON.stringify(whole)), BOOT, LONG, GROUPS, META, SPLIT, missing };
}

module.exports = { merge, load, sha, WHOLE_SHA };
