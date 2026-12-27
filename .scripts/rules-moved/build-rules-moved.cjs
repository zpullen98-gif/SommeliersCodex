#!/usr/bin/env node
/* build-rules-moved: reads .scripts/rules-moved/rules.json, lints it and writes js/data-rules-moved.js (var RULES_MOVED),
   newest first. Never edit the built file by hand.

   Usage: node .scripts/rules-moved/build-rules-moved.cjs [--check [--against <file>]]

   A change is { id, year, region, was, now } with either record (a key in js/regions/ whose text carries the year) or
   sources ([{ title, publisher, url }], two or more publishers). region is a region slug or a country key of REGIONS.
   --check writes nothing and exits 1 when the built file is stale; --against names another copy to hold to the build
   (a gate's own). Exits 1 with every problem named. */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const OUT = path.join(ROOT, 'js', 'data-rules-moved.js');
const R = new Function(fs.readFileSync(path.join(ROOT, 'js', 'data-regions.js'), 'utf8') + ';return REGIONS')();
const slugs = new Set(R.regions.map(r => r.slug).concat(Object.keys(R.countries)));

const records = {};
const producers = new Set();
const dir = path.join(ROOT, 'js', 'regions');
for (const f of fs.readdirSync(dir).sort()) {
  if (f === 'techniques.json') continue;
  const all = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')).records;
  for (const [key, rec] of Object.entries(all)) {
    const body = Object.assign({}, rec);
    delete body.sources;
    records[key] = JSON.stringify(body);
    for (const p of rec.producers || []) if (p.name && p.name.trim().includes(' ')) producers.add(p.name.trim().toLowerCase());
  }
}

const DASH = /[\u2012\u2013\u2014\u2015\u2212]| \u002d |\u002d\u002d|&mdash;|&ndash;/;
const SELL = /\b(best|finest|great|greatest|legendary|iconic|classic|outstanding|exceptional|superb|benchmark|cult|elegant|renowned)\b/;
const PRICE = /[\u00a3$\u20ac]|\b(price|priced|cost)\b/i;
const bad = [];
const list = JSON.parse(fs.readFileSync(path.join(__dirname, 'rules.json'), 'utf8'));
const ids = new Set();
const seen = new Set();
for (const c of list) {
  const at = (c.id || JSON.stringify(c).slice(0, 60)) + ': ';
  const say = m => bad.push(at + m);
  if (!/^rm\u002d[a-z0-9\u002d]+$/.test(c.id || '')) say('id must be rm, then lower case words');
  if (ids.has(c.id)) say('id used twice');
  ids.add(c.id);
  if (!Number.isInteger(c.year) || c.year < 1900 || c.year > 2035) say('year must be a whole year');
  if (!slugs.has(c.region)) say('region is not in REGIONS: ' + c.region);
  for (const k of ['was', 'now']) {
    const s = c[k];
    if (typeof s !== 'string' || !s.trim()) { say(k + ' is empty'); continue; }
    if (DASH.test(s)) say(k + ' carries a dash');
    /* capitalised names such as Chianti Classico and Great are places, so only lower case words count */
    if (SELL.test(s)) say(k + ' carries a selling word');
    if (PRICE.test(s)) say(k + ' speaks of price');
    for (const p of producers) if (s.toLowerCase().includes(p)) say(k + ' names a producer: ' + p);
  }
  const key = c.region + '|' + String(c.now || '').toLowerCase().replace(/[^a-z0-9\u00c0-\u024f]+/g, '');
  if (seen.has(key)) say('the same change twice');
  seen.add(key);
  if (c.record) {
    if (!records[c.record]) say('no record ' + c.record);
    else if (!records[c.record].includes(String(c.year))) say('record ' + c.record + ' does not carry ' + c.year);
  } else {
    const src = c.sources || [];
    if (src.some(s => !s.title || !s.publisher || !/^https:\/\//.test(s.url || ''))) say('a source needs title, publisher and url');
    if (new Set(src.map(s => s.publisher)).size < 2) say('needs a record or two sources by different publishers');
    if (src.some(s => DASH.test(s.title + ' ' + s.publisher))) say('a source title carries a dash');
  }
  const extra = Object.keys(c).filter(k => !['id', 'year', 'region', 'was', 'now', 'record', 'sources'].includes(k));
  if (extra.length) say('unknown field ' + extra.join(', '));
}
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }

const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const sorted = list.slice().sort((a, b) => cmp(b.year, a.year) || cmp(a.region, b.region) || cmp(a.id, b.id));
const rows = sorted.map(c => {
  const o = { id: c.id, year: c.year, region: c.region, was: c.was, now: c.now };
  if (c.record) o.record = c.record;
  if (c.sources) o.sources = c.sources.map(s => ({ title: s.title, publisher: s.publisher, url: s.url }));
  return JSON.stringify(o);
});
const text = '/* Rules that moved: built by .scripts/rules-moved/build-rules-moved.cjs from rules.json, never edited by hand. */\n'
  + 'var RULES_MOVED = [\n' + rows.join(',\n') + '\n];\n';
if (process.argv.includes('--check')) {
  const ai = process.argv.indexOf('--against');
  const against = ai > 0 && process.argv[ai + 1] ? path.resolve(process.argv[ai + 1]) : OUT;
  if (!fs.existsSync(against) || fs.readFileSync(against, 'utf8') !== text) { console.error('js/data-rules-moved.js is stale'); process.exit(1); }
  console.log('rules moved: up to date, ' + sorted.length + ' changes');
} else {
  fs.writeFileSync(OUT, text);
  console.log('rules moved: ' + sorted.length + ' changes written');
}
