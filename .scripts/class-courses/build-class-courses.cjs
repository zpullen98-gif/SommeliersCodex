/* build-class-courses: the three Wine class courses (codex88).
     node .scripts/class-courses/build-class-courses.cjs [--check] [--pack <file>] [--notes <file>]
   Reads courses.json beside it and the house pack, lints, and writes js/data-class-courses.js; --check exits 1
   when that file is stale. The pack is <OOT_SHARED>/packs/brennans-new-orleans.v1.oothouse.json (OOT_SHARED
   defaults to ../WorldTable/static/shared). Until the pack with the fixed notes is cut, the note bodies are read
   from the WorldTable research file (--notes, default beside the shared folder) when it is there; with --pack, or
   with no research file, they are the pack's own. */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');

const args = process.argv.slice(2);
if (args.includes('--help')) { console.log('node .scripts/class-courses/build-class-courses.cjs [--check] [--pack <file>] [--notes <file>]'); process.exit(0); }
const opt = (n) => { const i = args.indexOf(n); return i < 0 ? '' : path.resolve(args[i + 1] || ''); };
const check = args.includes('--check');
const root = path.resolve(__dirname, '..', '..');
const shared = path.resolve(process.env.OOT_SHARED || path.join(root, '..', 'WorldTable', 'static', 'shared'));
const packFile = opt('--pack') || path.join(shared, 'packs', 'brennans-new-orleans.v1.oothouse.json');
let notesFile = opt('--notes');
if (!notesFile && !opt('--pack')) {
  const f = path.join(shared, '..', '..', 'tools', 'house', 'brennans', 'research', 'menu-2026-11-15-wine-class.json');
  if (fs.existsSync(f)) notesFile = f;
}
const OUT = path.join(root, 'js', 'data-class-courses.js');
const PREFIX = 'wcq-';
const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));

const src = read(path.join(__dirname, 'courses.json'));
const house = read(packFile).house;
const must = (house && house.mustKnows) || [];
const byId = new Map(must.map((m) => [m.id, m]));
const fixed = notesFile ? new Map(read(notesFile).entries.map((e) => [e.title, e])) : null;

const bad = [];
const fold = (s) => ' ' + String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
const DASH = /[\u2012-\u2015\u2212]|-{2}|\s-\s/;
const SELL = /\b(best|finest|great|legendary|iconic|classic|outstanding|exceptional|superb|benchmark|cult|elegant|renowned|famous|lovely)\b/i;
const PRICE = /[$£€]\s?\d/;
const AMERICAN = /\b(color|flavor|savory|neighbor|liter|hectoliter)s?\b/i;
const lintText = (s, where) => {
  if (typeof s !== 'string' || !s.trim()) { bad.push(where + ': empty'); return; }
  if (DASH.test(s)) bad.push(where + ': a dash');
  if (SELL.test(s)) bad.push(where + ': a selling word');
  if (PRICE.test(s)) bad.push(where + ': a price');
  if (AMERICAN.test(s)) bad.push(where + ': American spelling');
};

const WANT = [['wine-class-aroma-wheel', 15], ['wine-class-burgundy', 12], ['wine-class-vocabulary', 11]];
if (src.courses.map((c) => c.id).join() !== WANT.map((w) => w[0]).join()) bad.push('courses: not the three, in order');
const order = must.filter((m) => /^Wine class/.test(m.title)).map((m) => m.id);
const seen = [], qids = new Set();
const courses = src.courses.map((c, ci) => {
  lintText(c.title, c.id);
  if (WANT[ci] && c.notes.length !== WANT[ci][1]) bad.push(c.id + ': ' + c.notes.length + ' notes, not ' + WANT[ci][1]);
  const notes = c.notes.map((n) => {
    const where = n.id + ' (' + n.title + ')';
    seen.push(n.id);
    const m = byId.get(n.id);
    if (!m) { bad.push(where + ': the pack has no such must know'); return null; }
    const note = fixed ? fixed.get(n.title) : m;
    if (!note) { bad.push(where + ': no note of that title'); return null; }
    if (!fixed && m.title !== n.title) bad.push(where + ': the pack titles it ' + m.title);
    const body = fold(note.body && typeof note.body === 'object' ? note.body.value : note.body);
    if (!Array.isArray(n.questions) || n.questions.length !== 2) bad.push(where + ': not two questions');
    const questions = (n.questions || []).map((q) => {
      const opts = [q.a].concat(q.wrong || []);
      [q.q].concat(opts).forEach((s) => lintText(s, where + ': ' + q.q));
      if (opts.length !== 4 || new Set(opts.map(fold)).size !== 4) bad.push(where + ': not four different options: ' + q.q);
      if (!body.includes(fold(q.a))) bad.push(where + ': the answer is not in the note: ' + q.a);
      if (fold(q.q).includes(fold(q.a))) bad.push(where + ': the stem gives the answer: ' + q.q);
      const hash = (s) => crypto.createHash('sha1').update(s).digest('hex');
      const id = PREFIX + hash(n.id + '|' + q.q).slice(0, 10);
      if (qids.has(id)) bad.push(where + ': question id twice: ' + id);
      qids.add(id);
      const o = opts.slice().sort((x, y) => hash(id + x).localeCompare(hash(id + y)));
      return { id: id, q: q.q, o: o, a: o.indexOf(q.a) };
    });
    return { id: n.id, title: n.title, questions: questions };
  });
  return { id: c.id, title: c.title, notes: notes };
});
order.forEach((id) => { if (!seen.includes(id)) bad.push('left out: ' + id + ' ' + byId.get(id).title); });
if (order.join() !== seen.join()) bad.push('the notes are not the Wine class notes in the sheets\' order');

if (bad.length) { console.error('build-class-courses: ' + bad.length + ' faults\n  ' + bad.join('\n  ')); process.exit(1); }

const text = '/* The three Wine class courses (codex88): built by .scripts/class-courses/build-class-courses.cjs from courses.json,\n'
  + '   never edited by hand. A note id is the house must know it reads; a question\'s a is the index of its answer in o.\n'
  + '   House questions: they count nothing toward the Court\'s bars. */\n'
  + 'var CLASS_COURSES = ' + JSON.stringify({ pack: 'brennans-new-orleans', courses: courses }, null, 1) + ';\n';
const n = qids.size + ' questions on ' + seen.length + ' notes';
if (check) {
  const had = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8').replace(/\r\n/g, '\n') : '';
  if (had === text) { console.log('build-class-courses: js/data-class-courses.js is current (' + n + ')'); process.exit(0); }
  console.error('build-class-courses: js/data-class-courses.js is stale'); process.exit(1);
}
fs.writeFileSync(OUT, text);
console.log('build-class-courses: ' + n + '; pack ' + packFile + (notesFile ? '; bodies ' + notesFile : ''));
