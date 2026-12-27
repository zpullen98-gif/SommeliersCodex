/* measure-7g: the twelve regions of edition 7g, by current house list rows and Certified syllabus weight.
   Usage: node .scripts/regions/measure-7g.cjs <winelist.json> [--write] */
'use strict';
const vm = require('vm'), fs = require('fs'), path = require('path');
const J = require(path.join(__dirname, 'regions-join.cjs'));
const js = path.join(__dirname, '..', '..', 'js');
const c = {}; vm.createContext(c);
['data-regions', 'data-cms'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(js, f + '.js'), 'utf8'), c));
const R = vm.runInContext('REGIONS', c), CMS = vm.runInContext('CMS', c);
const L = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const idx = J.joinIndex(R);
const rows = {}, how = { producer: 0, name: 0, none: 0 };
L.entries.forEach((e) => {
  const p = L.producers[e[7]] || {};
  let hit = p.region ? J.slugFor([p.region, p.country].filter(Boolean).join(', '), idx) : null;
  let by = 'producer';
  if (!hit || !hit.slug) {
    const sec = String(e[1]).split('~').map((s) => s.trim()).reverse();
    hit = J.slugFor([e[3].replace(/\(.*?\)/g, '').replace(/ (FR|IT|SP|US|CA|OR|WA)\s*$/, '')].concat(sec).join(', '), idx);
    by = 'name';
  }
  if (hit && hit.slug) { rows[hit.slug] = (rows[hit.slug] || 0) + 1; how[by]++; } else how.none++;
});
const fold = (s) => ' ' + J.fold(s) + ' ';
const names = {};
R.regions.forEach((r) => { names[r.slug] = [J.fold(r.name)]; });
Object.entries(R.join.aliases).forEach(([k, v]) => J.targetList(v).forEach((t) => { if (names[t] && J.fold(k).length > 3) names[t].push(J.fold(k)); }));
const qs = [];
CMS.subjects.forEach((s) => (s.questions || []).forEach((q) => qs.push(fold([q.q, q.opts ? q.opts[q.a] : q.ans, q.exp].join(' ')))));
const all = R.regions.map((r) => {
  const questions = qs.filter((t) => names[r.slug].some((n) => t.indexOf(' ' + n + ' ') >= 0)).length;
  const subjects = CMS.subjects.filter((s) => ((s.map || {}).regions || []).indexOf(r.slug) >= 0).map((s) => s.id);
  return { slug: r.slug, name: r.name, listRows: rows[r.slug] || 0, certifiedQuestions: questions, subjects, syllabusWeight: questions + 5 * subjects.length, held: r.questions.length, asked: r.asked };
});
const mr = Math.max(...all.map((x) => x.listRows)), mw = Math.max(...all.map((x) => x.syllabusWeight));
all.forEach((x) => { x.score = Math.round(1000 * (0.5 * x.listRows / mr + 0.5 * x.syllabusWeight / mw)) / 1000; });
all.sort((a, b) => b.score - a.score || b.listRows - a.listRows || a.slug.localeCompare(b.slug));
console.log(how, qs.length);
all.slice(0, 22).forEach((x, i) => console.log(i + 1, x.slug, x.listRows, x.certifiedQuestions, x.subjects.length, x.score, x.held));
if (process.argv.indexOf('--write') >= 0) {
  fs.writeFileSync(path.join(__dirname, 'twelve-7g.json'), JSON.stringify({
    method: {
      rows: 'Current rows (entries, not past) of brennans-new-orleans.winelist.v1.json read on ' + L.readOn + '. Each row is joined by its producer\'s region and country through regions-join.slugFor; a row whose producer names no article is joined by its own name and section path through the same resolver.',
      syllabus: 'certifiedQuestions counts the questions of js/data-cms.js whose stem, right answer or explanation names the region or one of its join aliases as whole words; subjects are the syllabus subjects whose map names the region; syllabusWeight = certifiedQuestions + 5 per subject.',
      score: 'Half listRows over the largest listRows, half syllabusWeight over the largest syllabusWeight.'
    },
    joined: how, twelve: all.slice(0, 12).map((x) => x.slug), regions: all
  }, null, 1) + '\n');
}
