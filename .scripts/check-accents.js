#!/usr/bin/env node
/* check-accents: the Introductory bank (js/data-intro.js) and chapters (js/data-primers-intro.js) carry no unaccented form of a name
   the Atlas accents (Cote d'Or, Maconnais, Pouilly-Fuisse, Medoc and the rest of .scripts/lib/accents.cjs). Folded accept lists are exempt.
   The gate proves itself: each form is planted in a copy of each file and must be caught by name. Exits 1 on any failure. */
const fs = require('fs'), path = require('path');
const { PAIRS, offenders } = require('./lib/accents.cjs');
const root = path.join(__dirname, '..');
let bad = 0, n = 0;
const fail = m => { bad++; console.log('FAIL ' + m); };
for (const f of ['js/data-intro.js', 'js/data-primers-intro.js']) {
  const t = fs.readFileSync(path.join(root, f), 'utf8');
  const o = offenders(t);
  n++;
  if (o.length) fail(f + ' carries unaccented forms: ' + [...new Set(o)].slice(0, 8).join(', '));
  for (const [a] of PAIRS) {
    n++;
    const planted = t + '\n"q":"A ' + a + ' sentence"';
    if (!offenders(planted).includes(a)) fail('mutation not caught: ' + a + ' in ' + f);
  }
  n++;
  if (offenders(t + '\n"accept": ["cote d\'or", "Medoc"]').length !== o.length) fail('an accept list was not exempt in ' + f);
}
console.log((bad ? 'check-accents: FAILED ' + bad : 'check-accents: OK') + ' (' + n + ' checks, ' + PAIRS.length + ' forms, each planted in both files)');
process.exit(bad ? 1 : 0);
