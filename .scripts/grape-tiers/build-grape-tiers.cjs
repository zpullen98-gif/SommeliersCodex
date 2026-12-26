#!/usr/bin/env node
/* build-grape-tiers: js/data-grape-tiers.js (var GRAPE_TIERS) from .scripts/grape-tiers/research.
     node .scripts/grape-tiers/build-grape-tiers.cjs              lint everything, then write
     node .scripts/grape-tiers/build-grape-tiers.cjs --check      exit 1 when the data is stale; writes nothing
     node .scripts/grape-tiers/build-grape-tiers.cjs --lint <slug|blind|common> ...   lint; writes nothing
   research/<slug>.json: { slug, tiers: { none? | ladder?, rungs (low rung first) }, arc, wrong: { glass, service },
   report }. Optional siblings: research/blind.json { slug: { tell, grid } } and research/common.json. The house rules
   are .scripts/grapes/schema.cjs's own checks, with the few of this brief added below. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const S = require('../grapes/schema.cjs');

const DIR = __dirname;
const RES = path.join(DIR, 'research');
const OUT = path.join(S.JS_DIR, 'data-grape-tiers.js');
const STAGES = ['young', 'developing', 'mature'];
const SELLING = /\b(?:best|finest|great|greatest|legendary|iconic|classic|outstanding|exceptional|superb|benchmark|cult|elegant|elegance|renowned)\b/i;
const CAPS = { none: [8, 60], term: [1, 8], means: [8, 30], law: [3, 40], glass: [15, 40], when: [5, 30], what: [2, 12], why: [8, 45], wrong: [2, 4], tell: [20, 50] };

const words = (s) => S.words(String(s || ''));
const fold = (s) => S.fold(String(s || '').replace(/\([^)]*\)/g, ' '));
const plan = S.loadPlan();

function ladders() {
  const ctx = {}; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(S.JS_DIR, 'data-ladders.js'), 'utf8'), ctx);
  const m = {}; ctx.LADDERS.ladders.forEach((l) => { m[l.id] = l; }); return m;
}
function cap(out, where, v, key) {
  if (typeof v !== 'string' || !v) { out.push(where + ': missing'); return; }
  const n = words(v), c = CAPS[key];
  const count = Array.isArray(n) ? n.length : n;
  if (count < c[0] || count > c[1]) out.push(where + ': ' + count + ' words, ' + c[0] + ' to ' + c[1]);
}
function sourceProblems(list, where) {
  const out = [];
  if (!Array.isArray(list) || list.length < 2) return [where + ': two sources a fact'];
  const pubs = new Set(), hosts = new Set();
  list.forEach((s, i) => {
    const w = where + '[' + i + ']';
    if (!s || !s.title || !s.publisher || !/^https?:\/\/\S+$/.test(s.url || '')) { out.push(w + ': title, publisher and url'); return; }
    pubs.add(fold(s.publisher)); hosts.add(new URL(s.url).hostname.replace(/^www\./, ''));
  });
  if (pubs.size < 2 || hosts.size < 2) out.push(where + ': two different publishers');
  return out;
}
/* the voice walk over the prose alone: sources and report are provenance */
function voice(value) {
  const prose = JSON.parse(JSON.stringify(value, (k, v) => (k === 'sources' || k === 'report' || k === 'slug' || k === 'ladder' || k === 'stage' ? undefined : v)));
  const out = S.voiceProblems(prose, S.facts());
  (function walk(v, where) {
    if (typeof v === 'string') {
      const m = v.match(SELLING); if (m) out.push(where + ': "' + m[0] + '" sells');
      S.genericInProse(v).forEach((g) => out.push(where + ': the family word "' + g + '" stands alone'));
      if (S.ABSOLUTE.test(v) && /^\.?(?:arc|tell|[a-z-]+\.tell)/.test(where)) out.push(where + ': always or never about style');
      if (/\bready\b/i.test(v) && /arc/.test(where)) out.push(where + ': nothing says a wine is ready');
    } else if (v && typeof v === 'object') Object.keys(v).forEach((k) => walk(v[k], where + '.' + k));
  })(prose, '');
  return out;
}

function lintGrape(slug, d) {
  const out = [];
  if (d.slug !== slug || !S.rowOf(plan, slug)) out.push('slug: not this file\'s grape in plan.json');
  const t = d.tiers || {};
  const rungs = t.rungs || [];
  if (t.none !== undefined) { cap(out, 'tiers.none', t.none, 'none'); if (rungs.length) out.push('tiers: none and rungs both'); }
  else if (rungs.length < 2) out.push('tiers: two rungs or more, or none with its reason');
  if (t.none !== undefined) out.push(...sourceProblems(t.sources, 'tiers.sources'));
  rungs.forEach((r, i) => {
    const w = 'tiers.rungs[' + i + ']';
    cap(out, w + '.term', r.term, 'term'); cap(out, w + '.means', r.means, 'means');
    if (r.law !== undefined) cap(out, w + '.law', r.law, 'law');
    out.push(...sourceProblems(r.sources, w + '.sources'));
  });
  if (t.ladder !== undefined) {
    const l = ladders()[t.ladder];
    if (!l) out.push('tiers.ladder: no LADDERS ladder "' + t.ladder + '"');
    else {
      const low = l.rungs.map((r) => fold(r.label)).reverse();
      const hit = rungs.map((r) => low.indexOf(fold(r.term))).filter((i) => i >= 0);
      if (hit.length < 2) out.push('tiers.ladder: fewer than two rung terms are labels of ' + t.ladder);
      if (hit.some((v, i) => i && v <= hit[i - 1])) out.push('tiers.rungs: not in the order of ' + t.ladder + ', low rung first');
    }
  }
  const arc = d.arc || [];
  if (arc.map((a) => a.stage).join() !== STAGES.join()) out.push('arc: young, developing, mature, in that order');
  arc.forEach((a, i) => {
    cap(out, 'arc[' + i + '].glass', a.glass, 'glass'); cap(out, 'arc[' + i + '].when', a.when, 'when');
    out.push(...sourceProblems(a.sources, 'arc[' + i + '].sources'));
  });
  ['glass', 'service'].forEach((k) => {
    const list = (d.wrong || {})[k] || [];
    if (list.length < CAPS.wrong[0] || list.length > CAPS.wrong[1]) out.push('wrong.' + k + ': 2 to 4');
    list.forEach((x, i) => {
      const w = 'wrong.' + k + '[' + i + ']';
      cap(out, w + '.what', x.what, 'what'); cap(out, w + '.why', x.why, 'why');
      out.push(...sourceProblems(x.sources, w + '.sources'));
    });
  });
  if (!Array.isArray(d.report)) out.push('report: a list');
  return out.concat(voice(d));
}
function lintBlind(d) {
  const out = [];
  Object.keys(d).forEach((slug) => {
    const b = d[slug];
    if (!S.rowOf(plan, slug)) out.push(slug + ': no such grape');
    cap(out, slug + '.tell', b.tell, 'tell');
    if (S.sentences(b.tell) !== 2) out.push(slug + '.tell: exactly two sentences');
    if (!Array.isArray(b.grid) || !b.grid.length) out.push(slug + '.grid: the GRID_READS lines it rests on');
  });
  const prose = {}; Object.keys(d).forEach((s) => { prose[s] = { tell: d[s].tell }; });
  return out.concat(voice(prose));
}

const read = (name) => JSON.parse(fs.readFileSync(path.join(RES, name + '.json'), 'utf8'));
const has = (name) => fs.existsSync(path.join(RES, name + '.json'));
function lintOne(name) {
  const d = read(name);
  return name === 'blind' ? lintBlind(d) : name === 'common' ? voice(d) : lintGrape(name, d);
}

function main(args) {
  const lintOnly = args[0] === '--lint';
  const names = lintOnly ? args.slice(1) : (fs.existsSync(RES) ? fs.readdirSync(RES).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5)).sort() : []);
  if (lintOnly && !names.length) { console.error('usage: --lint <slug> ...'); return 2; }
  let bad = 0;
  names.forEach((n) => {
    let p; try { p = lintOne(n); } catch (e) { p = [e.message]; }
    p.forEach((x) => console.log('research/' + n + '.json: ' + x));
    bad += p.length;
    if (lintOnly && !p.length) console.log(n + ': sound');
  });
  if (bad) return 1;
  if (lintOnly) return 0;
  const first = JSON.parse(fs.readFileSync(path.join(DIR, 'twelve.json'), 'utf8')).twelve;
  const slugs = names.filter((n) => n !== 'blind' && n !== 'common');
  const place = (s) => (first.indexOf(s) < 0 ? first.length : first.indexOf(s));
  slugs.sort((a, b) => place(a) - place(b) || a.localeCompare(b));
  const grapes = {};
  slugs.forEach((s) => { const d = read(s); grapes[s] = { tiers: d.tiers, arc: d.arc, wrong: d.wrong }; });
  const data = { order: slugs, grapes, blind: has('blind') ? read('blind') : {}, common: has('common') ? read('common') : null };
  const text = '/* Grape tiers, ageing arcs and what can go wrong. Generated by .scripts/grape-tiers/build-grape-tiers.cjs from\n'
    + '   .scripts/grape-tiers/research; do not edit by hand. rungs run low rung first. */\n'
    + 'var GRAPE_TIERS = ' + JSON.stringify(data) + ';\n';
  if (args[0] === '--check') {
    const had = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
    console.log('build-grape-tiers: js/data-grape-tiers.js is ' + (had === text ? 'current' : 'stale'));
    return had === text ? 0 : 1;
  }
  fs.writeFileSync(OUT, text);
  console.log('build-grape-tiers: wrote js/data-grape-tiers.js, ' + slugs.length + ' grape(s)');
  return 0;
}
process.exit(main(process.argv.slice(2)));
