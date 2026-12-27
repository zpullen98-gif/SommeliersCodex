#!/usr/bin/env node
/* measure: the current wine list rows per REGIONS region, and the pairs' counts.
   node .scripts/compare-pairs/measure.cjs <winelist.json>  writes measure.json beside this file.
   The join: the pack's current rows (entries; past is never read), each given to
   regions-join as its section path, deepest first ("Premier Cru" and "Grand Cru"
   taken off a village), then the wine's name; the resolver's first article wins.
   A row that reaches only a country, or nothing, is counted as unjoined. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const J = require('../regions/regions-join.cjs');
const root = path.join(__dirname, '..', '..');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'js/data-regions.js'), 'utf8'), ctx);
const index = J.joinIndex(ctx.REGIONS);
const COUNTRY = { france: 'france', fr: 'france', italy: 'italy', it: 'italy', spain: 'spain', es: 'spain', germany: 'germany', german: 'germany', de: 'germany', austria: 'austria', at: 'austria', portugal: 'portugal', hungary: 'hungary', greece: 'greece', australia: 'australia', au: 'australia', 'new zealand': 'new-zealand', nz: 'new-zealand', 'south africa': 'south-africa', argentina: 'argentina', chile: 'chile', 'united states': 'usa', us: 'usa', ca: 'usa', california: 'usa', 'oregon washington state': 'usa' };
const last = s => J.fold(s).split(' ').pop();
function countryOf(segs, name) {
  for (const s of segs) if (COUNTRY[s]) return COUNTRY[s];
  const m = String(name).match(/\b(FR|IT|ES|DE|AT|AU|NZ|US|CA|OR|WA)$/);
  if (m) return m[1] === 'OR' || m[1] === 'WA' ? 'usa' : COUNTRY[m[1].toLowerCase()];
  return '';
}
/* the article alias ending latest in the words (a list name ends with its region), the longest of those */
function inWords(text, where) {
  const t = ' ' + J.fold(text) + ' ';
  let best = null, end = -1, len = 0;
  for (const k of index.articleKeys) {
    if (k.length < 4) continue;
    const at = t.lastIndexOf(' ' + k + ' ');
    if (at < 0) continue;
    const slug = J.pick(index.article[k], where, index);
    if (!slug) continue;
    const e = at + k.length;
    if (e > end || (e === end && k.length > len)) { best = slug; end = e; len = k.length; }
  }
  return best;
}
/* houses the list prints with no region, under its fortified sections */
const HOUSES = [[/^Fortified Wines ~ Spain/, /./, 'jerez'], [/^Fortified Wines ~ Portugal/, /./, 'douro']];
function resolve(e) {
  const segs = String(e[1]).split(/\s*[~\u2022]\s*|\s+-\s+/).map(s => J.fold(s.replace(/ (Premier|Grand) Cru$/, ''))).reverse();
  const name = String(e[3]).replace(/^[^a-z]+ - /, '');
  const where = countryOf(segs, name);
  for (const s of segs) {
    if (s === 'galicia' || (COUNTRY[s] && !index.article[s])) continue;
    const hit = J.pick(index.article[s], where, index);
    if (hit) return hit;
  }
  const bare = name.replace(/["\u201c][^"\u201d]*["\u201d]/g, ' ');
  let hit = inWords(bare, where) || inWords(name, where);
  if (hit) return hit;
  for (const s of segs) { hit = inWords(s, where); if (hit) return hit; }
  const h = HOUSES.find(x => x[0].test(e[1]) && x[1].test(e[3]));
  return h ? h[2] : null;
}
/* every current row of the list file at listPath: the counts per region, the row numbers (entries' first field) per
   region, and the rows that reach none. The past is never read. */
function measure(listPath) {
  const list = JSON.parse(fs.readFileSync(listPath, 'utf8'));
  const counts = {}, rows = {}, unjoined = [], sample = {};
  for (const e of list.entries) {
    const slug = resolve(e);
    if (slug) { counts[slug] = (counts[slug] || 0) + 1; (rows[slug] = rows[slug] || []).push(e[0]); (sample[slug] = sample[slug] || []).push(e[1] + ' / ' + e[3]); }
    else unjoined.push({ s: e[1], n: e[3] });
  }
  return { list, counts, rows, unjoined, sample };
}
module.exports = { measure, resolve };
if (require.main === module && process.argv[3] !== '--dry') {
  const { list, counts, unjoined } = measure(process.argv[2]);
  let pairs = [];
  try { pairs = JSON.parse(fs.readFileSync(path.join(__dirname, 'pairs.json'), 'utf8')).pairs; } catch (e) { }
  let chosen;
  try { chosen = JSON.parse(fs.readFileSync(path.join(__dirname, 'chosen.json'), 'utf8')); } catch (e) { chosen = []; }
  const rows = chosen.map(c => ({ a: c[0], b: c[1], aRows: counts[c[0]] || 0, bRows: counts[c[1]] || 0, smaller: Math.min(counts[c[0]] || 0, counts[c[1]] || 0), reason: c[2] }))
    .sort((x, y) => y.smaller - x.smaller || (y.aRows + y.bRows) - (x.aRows + x.bRows) || x.a.localeCompare(y.a));
  const byRegion = {};
  ctx.REGIONS.regions.map(r => r.slug).sort((a, b) => (counts[b] || 0) - (counts[a] || 0) || a.localeCompare(b)).forEach(s => { byRegion[s] = counts[s] || 0; });
  const out = { readOn: list.readOn, join: 'Current rows of the list only. Each row is matched against the region names and aliases of js/data-regions.js (the tables .scripts/regions/regions-join.cjs builds): a section of its path exactly, deepest first, then the last region named in the wine, then one named inside a section; a fortified row naming no region is Jerez under Spain and the Douro (Port) under Portugal; rows reaching no region are unjoined.',
    rows: list.entries.length, joined: list.entries.length - unjoined.length, unjoined: unjoined.length, byRegion, pairs: rows };
  fs.writeFileSync(path.join(__dirname, 'measure.json'), JSON.stringify(out, null, 1) + '\n');
}
