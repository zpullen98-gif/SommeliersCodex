/* candidates: pairs of questions that may ask the same fact, for a person to read. Nothing here is a twin until it is
   written into facts.json by hand.

   node .scripts/twins/candidates.cjs            prints the guest seeds, then the similarity pairs, best first

   Seeds come from every guest question's twins field. The similarity pass weighs stem words and answer words by rarity
   across all banks and keeps pairs whose answers match and whose stems lean the same way. No dash of any spelling here. */
'use strict';
const bank = require('./bank.cjs')();
const STOP = new Set(('a an the of in on at to is are was which what who whom how does do did and or for from by with that this ' +
  'these those its it as be been has have had one two name wine wines grape grapes region called guest asks you tell them their').split(' '));
const words = (s) => [...new Set(s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/[^a-z0-9]+/)
  .filter((w) => w && !STOP.has(w)).map((w) => (w.length > 4 ? w.replace(/s$/, '') : w)))];
const rows = bank.map((x) => ({ ...x, s: words(x.q), a: words(x.ans) }));
const df = new Map();
rows.forEach((r) => new Set([...r.s, ...r.a]).forEach((w) => df.set(w, (df.get(w) || 0) + 1)));
const idf = (w) => Math.log(rows.length / (df.get(w) || 1));
const sim = (x, y) => {
  const n = (l) => Math.sqrt(l.reduce((t, w) => t + idf(w) ** 2, 0));
  const d = x.filter((w) => y.includes(w)).reduce((t, w) => t + idf(w) ** 2, 0);
  return d ? d / (n(x) * n(y)) : 0;
};
const at = new Map();
rows.forEach((r, i) => r.a.forEach((w) => { if (!at.has(w)) at.set(w, []); at.get(w).push(i); }));
const seen = new Set(), pairs = [];
for (const list of at.values()) {
  if (list.length > 250) continue;
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const k = list[i] + ',' + list[j];
    if (seen.has(k)) continue;
    seen.add(k);
    const x = rows[list[i]], y = rows[list[j]];
    const a = sim(x.a, y.a), s = sim(x.s, y.s);
    if (a >= 0.6 && s >= 0.3) pairs.push({ x, y, score: a + 2 * s });
  }
}
pairs.sort((p, q) => q.score - p.score || (p.x.id + p.y.id).localeCompare(q.x.id + q.y.id));
module.exports = { bank, pairs };
if (require.main === module) {
  const by = new Map(bank.map((r) => [r.id, r]));
  const line = (r) => r.id + ' [' + r.bank + '] ' + r.q + ' => ' + r.ans;
  console.log('SEEDS');
  bank.filter((r) => r.bank === 'guest').forEach((g) => console.log([g, ...(g.twins || []).map((i) => by.get(i))].map(line).join('\n  ')));
  console.log('PAIRS ' + pairs.length);
  pairs.forEach((p) => console.log(p.score.toFixed(2) + ' ' + line(p.x) + '\n  ' + line(p.y)));
}
