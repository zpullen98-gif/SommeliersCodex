/* bank: every question of the Codex's banks as {id, bank, q, ans, exp}, read from the shipped data files.
   No dash of any spelling in this file. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const root = path.resolve(__dirname, '..', '..');

module.exports = function bank() {
  const box = { window: {} };
  vm.createContext(box);
  for (const f of ['data-regions', 'data-cms', 'data-intro', 'data-advanced', 'data-master', 'data-guest-court', 'data-questions'])
    vm.runInContext(fs.readFileSync(path.join(root, 'js', f + '.js'), 'utf8'), box);
  const out = [];
  const add = (name, list, gone) => list.forEach((q) => {
    if (gone && JSON.stringify(gone).includes('"' + q.id + '"')) return;
    const ans = q.opts ? q.opts[q.a] : (q.ans || (q.accept || [])[0] || '');
    out.push({ id: q.id, bank: name, q: String(q.q), ans: String(ans), exp: String(q.exp || ''), twins: q.twins });
  });
  Object.values(box.REGIONS.countries).forEach((c) => add('region', c.questions || []));
  box.CMS.subjects.forEach((s) => add('cms', s.questions));
  add('intro', box.INTRO_QUESTIONS, box.INTRO_RETIRED);
  add('advanced', box.ADV_QUESTIONS, box.ADV_RETIRED);
  add('master', box.MASTER_QUESTIONS, box.MASTER_RETIRED);
  add('guest', box.GUEST_COURT);
  add('core', box.QUESTIONS);
  return out;
};
