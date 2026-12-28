/* voice: the house rules held on the hand-held strings of the older rooms (codex90, Older rooms).

   node .scripts/older-rooms/voice.cjs [--check] [Codex root]

   js/reference.js is a hand-held data file with no build, so its shown strings change only here, each by an exact
   replacement asserted once: the old string must stand in the file exactly once, or, once applied, the new string
   exactly once and the old not at all. --check writes nothing and exits 1 unless every change stands applied.
   CHANGES lists each one with why; the strings of published layers are held by codex90's V90_VOICE instead. */
'use strict';
const fs = require('node:fs'), path = require('node:path');

const CHANGES = [
  { file: 'js/reference.js', old: 'Sherry-kissed, vinous, polarizing: the grower movement\'s prophet', new: 'Sherry-kissed, vinous, polarising: the grower movement\'s prophet', why: 'British spelling' },
  { file: 'js/reference.js', old: 'Classic balance: white flowers, pastry, chalk; Churchill\'s daily pour', new: 'Balance: white flowers, pastry, chalk; Churchill\'s daily pour', why: 'a selling word' }
];

function state(text, c) {
  const o = text.split(c.old).length, n = text.split(c.new).length;
  if (o === 2) return 'pending';
  if (o === 1 && n === 2) return 'applied';
  return 'broken';
}
function run(root, check) {
  const problems = [];
  const texts = {};
  CHANGES.forEach((c) => { if (!texts[c.file]) texts[c.file] = fs.readFileSync(path.join(root, c.file), 'utf8'); });
  CHANGES.forEach((c) => {
    const st = state(texts[c.file], c);
    if (st === 'broken') problems.push(c.file + ': "' + c.old.slice(0, 40) + '" stands neither once nor applied once');
    else if (st === 'pending') { if (check) problems.push(c.file + ': "' + c.old.slice(0, 40) + '" not yet applied'); else texts[c.file] = texts[c.file].split(c.old).join(c.new); }
  });
  if (!check && !problems.length) Object.keys(texts).forEach((f) => fs.writeFileSync(path.join(root, f), texts[f]));
  return problems;
}

module.exports = { CHANGES, state, run };

if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.includes('--help')) { console.log('node .scripts/older-rooms/voice.cjs [--check] [Codex root]'); process.exit(0); }
  const root = path.resolve(args.find((a) => a.charAt(0) !== '-') || path.join(__dirname, '..', '..'));
  const problems = run(root, args.includes('--check'));
  if (problems.length) { console.error('voice: ' + problems.join('\n')); process.exit(1); }
  console.log('voice: ' + CHANGES.length + ' changes stand applied');
}
