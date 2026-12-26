#!/usr/bin/env node
/* count-list: current list rows per Court grape, written to twelve.json. node .scripts/grape-tiers/count-list.cjs
   One principal grape a row, taken from the first of: the list row's own grape field; the house pack's wine that
   the row's card names; a grape named in the row's name or section path; the appellation rule below (name and
   path, colour read from the path). Past rows are never read. OOT_SHARED names the shared packs' folder. */
'use strict';
const fs = require('fs');
const path = require('path');
const shared = path.resolve(process.env.OOT_SHARED || path.join(__dirname, '..', '..', '..', 'wt-menus', 'static', 'shared'));
const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const list = read(path.join(shared, 'packs', 'brennans-new-orleans.winelist.v1.json'));
const house = read(path.join(shared, 'packs', 'brennans-new-orleans.v1.oothouse.json'));
const plan = read(path.join(__dirname, '..', 'grapes', 'plan.json'));
const court = plan.grapes.filter((g) => g.court).map((g) => g.slug);
const fold = (s) => ' ' + String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
const WORDS = {
  'albarino': 'albarino|alvarinho', 'chardonnay': 'chardonnay', 'chenin-blanc': 'chenin', 'gewurztraminer': 'gewurztraminer',
  'pinot-grigio': 'pinot gris|pinot grigio', 'riesling': 'riesling', 'sauvignon-blanc': 'sauvignon blanc|fume blanc',
  'torrontes': 'torrontes', 'cabernet-franc': 'cabernet franc', 'cabernet-sauvignon': 'cabernet sauvignon', 'gamay': 'gamay',
  'grenache': 'grenache|garnacha', 'malbec': 'malbec', 'merlot': 'merlot', 'nebbiolo': 'nebbiolo', 'pinot-noir': 'pinot noir',
  'sangiovese': 'sangiovese', 'syrah': 'syrah|shiraz', 'tempranillo': 'tempranillo', 'zinfandel': 'zinfandel'
};
/* [grape, colour of the path ('r', 'w' or ''), folded terms], read in order */
const APPELLATIONS = [
  ['gamay', 'r', 'beaujolais|moulin a vent|morgon|fleurie'],
  ['nebbiolo', 'r', 'barolo|barbaresco'],
  ['sangiovese', 'r', 'brunello|rosso di montalcino|chianti|vino nobile'],
  ['tempranillo', 'r', 'rioja|ribera del duero|toro'],
  ['syrah', 'r', 'cote rotie|cornas|crozes hermitage|hermitage|st joseph|saint joseph'],
  ['grenache', 'r', 'chateauneuf|priorat|gigondas'],
  ['cabernet-franc', 'r', 'chinon|bourgueil|saumur champigny'],
  ['merlot', 'r', 'pomerol|saint emilion|st emilion'],
  ['cabernet-sauvignon', 'r', 'pauillac|margaux|saint julien|st julien|saint estephe|st estephe|graves|pessac leognan'],
  ['pinot-noir', 'r', 'burgundy red|sancerre rouge'],
  ['chardonnay', 'w', 'burgundy white|chablis|meursault|montrachet|corton charlemagne|pouilly fuisse'],
  ['sauvignon-blanc', 'w', 'sancerre|pouilly fume|pessac leognan|graves'],
  ['chenin-blanc', 'w', 'vouvray|savennieres|montlouis']
];
const slugOf = (name) => court.find((s) => new RegExp(' (' + WORDS[s] + ') ').test(fold(name))) || null;
const byId = {};
(function walk(o) {
  if (Array.isArray(o)) o.forEach(walk);
  else if (o && typeof o === 'object') { if (o.id && o.grapes) byId[o.id] = [].concat(o.grapes)[0]; Object.values(o).forEach(walk); }
})(house.house);
const counts = {}; const how = { field: 0, card: 0, named: 0, appellation: 0, none: 0 };
court.forEach((s) => { counts[s] = 0; });
for (const e of list.entries) {
  const name = e[3]; const place = e[1];
  let hit = null; let via = 'none'; let decided = false;
  const first = String(e[9] || '') || String(byId[list.cards[e[0]]] || '');
  if (first) { decided = true; hit = slugOf(first.split(/[,/]/)[0]); via = e[9] ? 'field' : 'card'; }
  if (!decided) { hit = slugOf(name) || slugOf(place); if (hit) via = 'named'; }
  if (!decided && !hit) {
    const colour = / red /.test(fold(place)) ? 'r' : / white /.test(fold(place)) ? 'w' : '';
    let hay = fold(name) + fold(place);
    if (/ burgundy /.test(fold(place)) && colour) hay += ' burgundy ' + (colour === 'r' ? 'red ' : 'white ');
    const a = APPELLATIONS.find((x) => (!colour || x[1] === colour) && new RegExp(' (' + x[2] + ') ').test(hay));
    if (a) { hit = a[0]; via = 'appellation'; }
  }
  if (hit) { counts[hit]++; how[via]++; } else how.none++;
}
const ranked = court.map((s) => ({ slug: s, rows: counts[s] })).sort((a, b) => b.rows - a.rows || a.slug.localeCompare(b.slug));
const out = {
  rule: 'The twelve of the Court\'s twenty with the most current wines on the house list.',
  method: 'One principal grape a current row (past rows never read): the row\'s own grape field, else the first grape of the house pack wine its card names, else a grape named in the row\'s name or section path, else the appellation rule in count-list.cjs (Burgundy red Pinot Noir, Burgundy white Chardonnay, Médoc and Graves Cabernet Sauvignon, Pomerol and Saint-Émilion Merlot, white Pessac-Léognan and Graves Sauvignon Blanc, and so on). Champagne and blends naming no grape are not counted.',
  listRead: list.readOn, rowsRead: list.entries.length, rowsBy: how,
  twelve: ranked.slice(0, 12).map((r) => r.slug), counts: ranked
};
fs.writeFileSync(path.join(__dirname, 'twelve.json'), JSON.stringify(out, null, 1) + '\n');
console.log(JSON.stringify(how), ranked.map((r) => r.slug + ' ' + r.rows).join(', '));
