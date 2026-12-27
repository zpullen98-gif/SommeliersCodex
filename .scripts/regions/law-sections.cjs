#!/usr/bin/env node
/* law-sections: names, record by record, the sections that are the law and the sources each rests on.

   Usage: node .scripts/regions/law-sections.cjs [--check]
   Writes law-sections.json from the fragments; --check writes nothing and exits 1 when the file
   differs. build-regions reads that file and gives each section its recheck date.

   THE LAW SECTIONS (classification, labelling, ageing and the like):
     law          an article's law (classification, tiers, labels), or a technique's law;
     ladder       a country's ladder of tiers;
     labels       a country's label words;
     deeper.law   the deeper entries whose sec is law, together.
   A section that is empty is not named. A deeper entry names its sources (src), so deeper.law rests
   on those; the others name none and cannot be told apart, so they rest on all the record's sources.
   The key is the article's slug, the country's key, or 'technique:' and the technique's slug; the
   numbers are indices into the record's sources, from 0.

   THE RECHECK (the owner's rule, 27 December 2026): a law section falls due one year after the
   latest read date of its sources. */
'use strict';
const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, 'fragments');
const FILE = path.join(__dirname, 'law-sections.json');

function filled(v) {
  if (typeof v === 'string') return v.trim() !== '';
  if (Array.isArray(v)) return v.some(filled);
  return !!v && typeof v === 'object' && Object.values(v).some(filled);
}

/* The law sections of one record, as { section: [source indices] }. */
function sectionsOf(rec) {
  const all = (rec.sources || []).map((_, i) => i);
  const out = {};
  ['ladder', 'labels', 'law'].forEach((k) => { if (filled(rec[k])) out[k] = all; });
  const src = new Set();
  let deeper = false;
  (rec.deeper || []).forEach((d) => { if (d.sec === 'law') { deeper = true; (d.src || []).forEach((i) => src.add(i)); } });
  if (deeper) out['deeper.law'] = src.size ? Array.from(src).sort((a, b) => a - b) : all;
  return out;
}

/* One year after a YYYY-MM-DD date; 29 February falls due on 28 February. */
function yearAfter(date) {
  const [y, m, d] = date.split('-');
  return (Number(y) + 1) + '-' + m + '-' + (m === '02' && d === '29' ? '28' : d);
}

/* { section: recheck date } for a record, from its named sections; a section none of whose sources
   holds a read date gets none. Throws on an index that is no source of the record. */
function recheckOf(rec, sections) {
  const out = {};
  Object.keys(sections).forEach((k) => {
    const reads = sections[k].map((i) => {
      if (!rec.sources || !rec.sources[i]) throw new Error(k + ': ' + i + ' is no source of the record');
      return rec.sources[i].read || '';
    }).filter(Boolean).sort();
    if (reads.length) out[k] = yearAfter(reads[reads.length - 1]);
  });
  return out;
}

function main() {
  const records = {};
  fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).sort().forEach((f) => {
    const frag = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
    const add = (key, rec) => { const s = sectionsOf(rec); if (Object.keys(s).length) records[key] = s; };
    (frag.regions || []).forEach((r) => add(r.slug, r));
    (frag.countries || []).forEach((c) => add(c.key, c));
    if (frag.country) add(frag.country.key, frag.country);
    (frag.techniques || []).forEach((t) => add('technique:' + t.slug, t));
  });
  const lines = Object.keys(records).sort().map((k) => ' ' + JSON.stringify(k) + ': ' + JSON.stringify(records[k]));
  const text = '{\n' + lines.join(',\n') + '\n}\n';
  if (process.argv.includes('--check')) {
    if (!fs.existsSync(FILE) || fs.readFileSync(FILE, 'utf8') !== text) { console.error('law-sections.json differs from the fragments'); process.exit(1); }
  } else fs.writeFileSync(FILE, text);
  const count = {};
  Object.values(records).forEach((s) => Object.keys(s).forEach((k) => { count[k] = (count[k] || 0) + 1; }));
  console.log(JSON.stringify({ records: lines.length, sections: count }));
}

module.exports = { sectionsOf, recheckOf, yearAfter, FILE };
if (require.main === module) main();
