/* build-guest-court: the guest framed Court questions.

   node .scripts/guest-court/build-guest-court.cjs           writes js/data-guest-court.js
   node .scripts/guest-court/build-guest-court.cjs --check   exits 1 when that file is stale

   Reads .scripts/guest-court/questions.json, lints every entry (the house rules, four distinct options with the right
   one first, a syllabus subject, a CMS question id behind the facts) and writes the data deterministically: the ids
   (gq- and eight base36 digits) come from the subject and the stem, and the answer position is dealt from the id.
   No dash of any spelling in this file. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), crypto = require('node:crypto');
const root = path.resolve(__dirname, '..', '..');
const OUT = path.join(root, 'js', 'data-guest-court.js');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const box = {};
vm.createContext(box);
vm.runInContext(read('js/data-cms.js') + '\n' + read('js/data-syllabus.js'), box);
const subjects = box.CODEX_SYLLABUS.subjects.map((s) => s.id);
const court = new Set();
box.CMS.subjects.forEach((s) => s.questions.forEach((q) => court.add(q.id)));
const fold = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const has = (text, part) => (' ' + fold(text) + ' ').includes(' ' + fold(part) + ' ');
const producers = box.CODEX_SYLLABUS.subjects.flatMap((s) => s.producers.map((p) => p[0]));
const DASH = /[\u2012-\u2015\u2212]|(^|\s)-|-(\s|$)|-{2}|&[mn]dash;/;
const BARRED = /\b(best|finest|greatest|great|legendary|iconic|classic|outstanding|exceptional|superb|benchmark|cult|elegant|elegance|renowned)\b/i;
const SIGNS = /[\u00b0%\u00a3\u20ac]|\$\s?\d/;

const source = JSON.parse(read('.scripts/guest-court/questions.json')).questions;
const faults = [], seen = new Set();
const out = source.map((e, n) => {
  const bad = (why) => faults.push('question ' + (n + 1) + ' (' + e.subject + '): ' + why);
  const id = 'gq-' + (BigInt('0x' + crypto.createHash('sha256').update(e.subject + '|' + e.q).digest('hex').slice(0, 16)) % (36n ** 8n)).toString(36).padStart(8, '0');
  if (seen.has(id)) bad('the same subject and stem twice');
  seen.add(id);
  if (!subjects.includes(e.subject)) bad('no such syllabus subject');
  if (!Array.isArray(e.options) || e.options.length !== 4 || new Set(e.options.map(fold)).size !== 4) bad('needs four distinct options');
  if (!e.exp || e.exp.length < 40) bad('needs an explanation that teaches');
  for (const k of ['src', 'twins']) {
    if (!Array.isArray(e[k]) || !e[k].length) bad('needs ' + k);
    else e[k].filter((i) => !court.has(i)).forEach((i) => bad('unknown CMS question ' + i + ' in ' + k));
  }
  const all = [e.q, e.exp, ...(e.options || [])];
  for (const t of all) {
    if (DASH.test(t)) bad('a dash: ' + t);
    if (BARRED.test(t)) bad('a barred word: ' + t);
    if (SIGNS.test(t)) bad('a degree, per cent or price sign: ' + t);
    producers.filter((p) => has(t, p)).forEach((p) => bad('names a producer, ' + p));
  }
  if (e.options && has(e.q, e.options[0])) bad('the stem gives the answer away');
  const a = parseInt(crypto.createHash('sha256').update(id).digest('hex').slice(0, 8), 16) % 4;
  const opts = (e.options || []).slice(1);
  opts.splice(a, 0, (e.options || [])[0]);
  return { id, subject: e.subject, q: e.q, opts, a, exp: e.exp, src: e.src, twins: e.twins };
});
if (out.length < 40 || out.length > 60) faults.push('the set holds ' + out.length + ' questions, wanted 40 to 60');
if (faults.length) { console.error(faults.join('\n')); process.exit(1); }

const text = '/* The guest framed Court questions: built by .scripts/guest-court/build-guest-court.cjs from\n' +
  '   .scripts/guest-court/questions.json, never edited by hand. Each turns a fact of the Certified bank into a guest\'s ask:\n' +
  '   subject (a data-syllabus.js subject id), q, opts, a (the right option), exp, src (the CMS question ids the facts rest\n' +
  '   on) and twins (the CMS question ids on the same fact). */\n' +
  'var GUEST_COURT = [\n' + out.map((q) => ' ' + JSON.stringify(q)).join(',\n') + '\n];\n';
const now = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
if (process.argv.includes('--check')) {
  if (now !== text) { console.error('js/data-guest-court.js is stale'); process.exit(1); }
  console.log('js/data-guest-court.js is current: ' + out.length + ' questions');
} else {
  fs.writeFileSync(OUT, text);
  console.log('wrote js/data-guest-court.js: ' + out.length + ' questions, ' + new Set(out.map((q) => q.subject)).size + ' subjects');
}
