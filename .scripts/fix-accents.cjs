#!/usr/bin/env node
/* fix-accents: restores the accents the Introductory bank and chapters lost (js/data-intro.js, js/data-primers-intro.js).
   Neither file has a generator any more, so this is the one pass that writes them; it is idempotent. Usage: node .scripts/fix-accents.cjs [--dry] */
const fs = require('fs'), path = require('path');
const { restore } = require('./lib/accents.cjs');
const dry = process.argv.includes('--dry');
for (const f of ['js/data-intro.js', 'js/data-primers-intro.js']) {
  const p = path.join(__dirname, '..', f), a = fs.readFileSync(p, 'utf8'), b = restore(a);
  console.log(f + ': ' + (a === b ? 'already accented' : 'restored'));
  if (!dry && a !== b) fs.writeFileSync(p, b);
}
