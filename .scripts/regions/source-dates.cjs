#!/usr/bin/env node
/* source-dates: gives every source in every fragment its two dates, published and read.

   Usage: node .scripts/regions/source-dates.cjs [--check]
   Without --check it writes the two fields after asOf in each fragment (text insertion, so nothing
   else in the file moves). With --check it writes nothing and exits 1 when a fragment lacks a field
   or disagrees with what is computed here. asOf is never changed.

   THE METHOD.
   published, the edition or publication date, empty where none is known:
     1. an entry in source-dates-hand.json (keyed by the exact title) settles it, with its reason;
     2. a full asOf before WRITING_FROM (the month the atlas was first written) is a document's own
        date, so it is the published date;
     3. a year or month asOf before WRITING_YEAR is the edition year or month;
     4. an asOf of WRITING_YEAR (year or month) is the time of reading, not a publication, so it
        counts only when the title itself states that year beside an edition (settled by hand);
        otherwise published is empty;
     5. a full asOf from WRITING_FROM on is a read date, so published is empty unless settled by hand.
   read, the date the source was read:
     a full asOf from WRITING_FROM on is that date; otherwise it is the author date of the first
     commit whose copy of that same fragment holds a source of that title (git log over the file,
     oldest first). A reworded title therefore takes the date of its rewording. A title no commit
     holds yet, with no read date in asOf, is reported and fails.
   The whole history is needed: a shallow clone is refused. */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const DIR = path.join(__dirname, 'fragments');
const ROOT = path.join(__dirname, '..', '..');
const HAND = path.join(__dirname, 'source-dates-hand.json');
const WRITING_FROM = '2026-10-01';
const WRITING_YEAR = '2026';
const FULL = /^\d{4}-\d\d-\d\d$/;

function git(args) { return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28 }); }

/* Every source object of a fragment, in the order its text holds them. */
function sourcesOf(v, out = []) {
  if (Array.isArray(v)) v.forEach((x) => sourcesOf(x, out));
  else if (v && typeof v === 'object') {
    Object.keys(v).forEach((k) => {
      if (k === 'sources' && Array.isArray(v[k])) v[k].forEach((s) => out.push(s));
      else sourcesOf(v[k], out);
    });
  }
  return out;
}

function firstAdded(rel) {
  const first = new Map();
  git(['log', '--reverse', '--format=%H %as', String.fromCharCode(45, 45), rel]).split('\n').filter(Boolean).forEach((line) => {
    const [hash, date] = line.split(' ');
    let frag;
    try { frag = JSON.parse(git(['show', hash + ':' + rel])); } catch (_) { return; }
    sourcesOf(frag).forEach((s) => { if (!first.has(s.title)) first.set(s.title, date); });
  });
  return first;
}

function compute(s, hand, added) {
  const a = String(s.asOf);
  const isRead = FULL.test(a) && a >= WRITING_FROM;
  let published = '';
  let from = 'none';
  if (hand.has(s.title)) { published = hand.get(s.title).published; from = 'hand'; }
  else if (!isRead && (FULL.test(a) || a.slice(0, 4) < WRITING_YEAR)) { published = a; from = 'asOf'; }
  const read = isRead ? a : added.get(s.title) || '';
  return { published, read, publishedFrom: from, readFrom: isRead ? 'asOf' : read ? 'git' : 'unsettled' };
}

function rewrite(text, wanted) {
  let i = 0;
  const out = text.replace(/(\s*)"asOf"(\s*:\s*)("(?:[^"\\]|\\.)*")(?:\s*,\s*"published"\s*:\s*"(?:[^"\\]|\\.)*")?(?:\s*,\s*"read"\s*:\s*"(?:[^"\\]|\\.)*")?/g, (m, lead, colon, value) => {
    const w = wanted[i++];
    const sep = /\n/.test(lead) ? lead.slice(lead.lastIndexOf('\n')) : (/\s/.test(colon) ? ' ' : '');
    return lead + '"asOf"' + colon + value + ',' + sep + '"published"' + colon + JSON.stringify(w.published)
      + ',' + sep + '"read"' + colon + JSON.stringify(w.read);
  });
  if (i !== wanted.length) throw new Error('asOf keys (' + i + ') and sources (' + wanted.length + ') differ');
  return out;
}

function main() {
  const check = process.argv.includes('--check');
  if (git(['rev-parse', '--is-shallow-repository']).trim() === 'true') throw new Error('the clone is shallow: the read dates need the whole history');
  const hand = new Map((fs.existsSync(HAND) ? JSON.parse(fs.readFileSync(HAND, 'utf8')) : []).map((h) => [h.title, h]));
  const used = new Set();
  const count = { sources: 0, publishedKnown: 0, publishedByHand: 0, readFromAsOf: 0, readFromGit: 0 };
  const problems = [];
  fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).sort().forEach((f) => {
    const file = path.join(DIR, f);
    const text = fs.readFileSync(file, 'utf8');
    const list = sourcesOf(JSON.parse(text));
    const added = firstAdded(path.relative(ROOT, file).split(path.sep).join('/'));
    const wanted = list.map((s) => {
      const w = compute(s, hand, added);
      count.sources++;
      if (w.published) count.publishedKnown++;
      if (w.publishedFrom === 'hand') { count.publishedByHand++; used.add(s.title); }
      if (w.readFrom === 'asOf') count.readFromAsOf++;
      else if (w.readFrom === 'git') count.readFromGit++;
      else problems.push(f + ': no read date can be settled for "' + s.title + '"');
      if (check && (s.published !== w.published || s.read !== w.read)) {
        problems.push(f + ': "' + s.title + '" should hold published ' + JSON.stringify(w.published) + ', read ' + JSON.stringify(w.read));
      }
      return w;
    });
    if (!check && list.length) {
      const next = rewrite(text, wanted);
      JSON.parse(next);
      if (next !== text) fs.writeFileSync(file, next);
    }
  });
  hand.forEach((h, title) => { if (!used.has(title)) problems.push('source-dates-hand.json: no source is titled "' + title + '"'); });
  console.log(JSON.stringify(count));
  if (problems.length) { problems.forEach((p) => console.error(p)); process.exit(1); }
}

module.exports = { sourcesOf, compute, firstAdded, HAND, WRITING_FROM };
if (require.main === module) main();
