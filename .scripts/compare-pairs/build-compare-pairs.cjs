#!/usr/bin/env node
/* build-compare-pairs: js/data-compare-pairs.js (var COMPARE_PAIRS) from .scripts/compare-pairs/pairs.json.
     node .scripts/compare-pairs/build-compare-pairs.cjs           lint everything, then write
     node .scripts/compare-pairs/build-compare-pairs.cjs --check   exit 1 when the data is stale or short of the chosen pairs
   Every line and guest answer cites the Codex's records in refs ("<slug>.<field path>" of js/regions, or an r- or e-
   question id), or carries two sources by different publishers. Pairs are written in measure.json's order, busiest
   first. The house rules are .scripts/grapes/schema.cjs's voice checks, with the few of this brief added below. */
'use strict';
const fs = require('fs');
const path = require('path');
const S = require('../grapes/schema.cjs');

const DIR = __dirname;
const OUT = path.join(S.JS_DIR, 'data-compare-pairs.js');
const SELLING = /\b(?:best|finest|great|greater|greatest|legendary|iconic|classic|outstanding|exceptional|superb|benchmark|cult|elegant|elegance|renowned)\b/i;
const DASH = /[\u2012-\u2015\u2212]|\s-\s|--/;
const SIGNS = /[\u00b0%$\u00a3\u20ac]/;
const ABOUT = ['grape', 'climate', 'soil', 'law', 'style', 'guest hears'];
const read = (f) => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));

const records = {};
const ids = new Set();
for (const f of fs.readdirSync(path.join(S.JS_DIR, 'regions'))) {
  const d = JSON.parse(fs.readFileSync(path.join(S.JS_DIR, 'regions', f), 'utf8'));
  if (d.records && !Array.isArray(d.records)) Object.assign(records, d.records);
}
for (const f of ['data-regions.js', 'data-cms.js']) {
  for (const m of fs.readFileSync(path.join(S.JS_DIR, f), 'utf8').matchAll(/["']?\bid["']?\s*:\s*["']([re]-[a-z0-9]+)["']/g)) ids.add(m[1]);
}

function refOk(ref, pair) {
  if (ids.has(ref)) return true;
  const parts = String(ref).split('.');
  if (parts[0] !== pair.a && parts[0] !== pair.b) return false;
  let v = records[parts[0]];
  for (const p of parts.slice(1)) v = v && v[p];
  return parts.length > 1 && !!v;
}
function proof(out, where, x, pair) {
  const refs = x.refs || [], src = x.sources || [];
  refs.forEach((r) => { if (!refOk(r, pair)) out.push(where + ': no record ' + r); });
  if (refs.length) return;
  const pubs = new Set(src.filter((s) => s && s.title && s.publisher && /^https?:\/\//.test(s.url || '')).map((s) => S.fold(s.publisher)));
  if (pubs.size < 2) out.push(where + ': a record reference or two sources by different publishers');
}
function voice(out, where, text) {
  if (typeof text !== 'string' || !text.trim()) { out.push(where + ': missing'); return; }
  const m = text.match(SELLING); if (m) out.push(where + ': "' + m[0] + '" sells');
  if (DASH.test(text)) out.push(where + ': a dash');
  if (SIGNS.test(text)) out.push(where + ': a sign or a price');
  S.voiceProblems({ line: text }, S.facts()).forEach((p) => out.push(where + ': ' + p));
}

function lint(pairs, chosen) {
  const out = [], seen = new Set();
  const wanted = new Set(chosen.map((c) => c[0] + '~' + c[1]));
  const measure = read('measure.json');
  pairs.forEach((p) => {
    const key = p.a + '~' + p.b;
    const sorted = [p.a, p.b].slice().sort().join('~');
    if (p.a === p.b) out.push(key + ': one region twice');
    if (seen.has(sorted)) out.push(key + ': the pair twice');
    seen.add(sorted);
    if (!wanted.has(key)) out.push(key + ': not in chosen.json');
    [p.a, p.b].forEach((s) => {
      if (!records[s]) out.push(key + ': no region ' + s);
      if (!measure.byRegion[s]) out.push(key + ': ' + s + ' has no current wines');
    });
    const lines = p.lines || [];
    if (lines.length < 3 || lines.length > 5) out.push(key + ': ' + lines.length + ' lines, 3 to 5');
    lines.forEach((l, i) => {
      const w = key + ' line ' + (i + 1);
      if (!ABOUT.includes(l.about)) out.push(w + ': about is one of ' + ABOUT.join(', '));
      voice(out, w, l.text);
      if (S.words(l.text || '') > 45) out.push(w + ': over 45 words');
      proof(out, w, l, p);
    });
    const g = p.guest || {};
    voice(out, key + ' guest ask', g.ask);
    voice(out, key + ' guest answer', g.answer);
    if (!/^A guest likes [^:]+: when do you pour [^?]+\?$/.test(g.ask || '')) out.push(key + ': guest ask is "A guest likes X: when do you pour Y?"');
    if (S.sentences(g.answer || '') !== 1) out.push(key + ': the answer is one sentence');
    proof(out, key + ' guest', g, p);
  });
  return out;
}

function build(pairs) {
  const order = read('measure.json').pairs.map((p) => p.a + '~' + p.b);
  const list = pairs.slice().sort((x, y) => order.indexOf(x.a + '~' + x.b) - order.indexOf(y.a + '~' + y.b))
    .map((p) => ({ key: p.a + '~' + p.b, a: p.a, b: p.b, lines: p.lines, guest: p.guest }));
  return '/* What separates two regions, for Compare. Built by .scripts/compare-pairs/build-compare-pairs.cjs from\n'
    + '   .scripts/compare-pairs/pairs.json, busiest pair first; never edited by hand. */\n'
    + 'var COMPARE_PAIRS = {\n"version": 1,\n"pairs": [\n' + list.map((p) => JSON.stringify(p)).join(',\n') + '\n]\n};\n';
}

const pairs = read('pairs.json').pairs;
const chosen = read('chosen.json');
const problems = lint(pairs, chosen);
if (problems.length) { console.error(problems.join('\n')); console.error(problems.length + ' problems'); process.exit(1); }
const text = build(pairs);
if (process.argv.includes('--check')) {
  const now = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  if (now !== text) { console.error('stale: js/data-compare-pairs.js'); process.exit(1); }
  if (pairs.length !== chosen.length) { console.error(pairs.length + ' of ' + chosen.length + ' pairs written'); process.exit(1); }
  console.log('fresh: ' + pairs.length + ' pairs');
} else { fs.writeFileSync(OUT, text); console.log('wrote ' + pairs.length + ' of ' + chosen.length + ' pairs'); }
