/* check-people: rows 30 and 31 of the Wave 6 review on the Codex side (codex77).

   node .scripts/check-people.js [Codex root] [--report] [--list <body>]
   WORLDTABLE_SRC names the WorldTable checkout (default ../WorldTable beside the Codex root), whose
   tools/house/people.json is the people list and whose tools/house/praise-lint.mjs is the word list: the gate reads
   both from there and keeps no copy of either.

   Every served Codex body is read string by string: the Library's producers, the four question banks (Introductory,
   Certified, Advanced and Master), the regions, the grape table, the Champagne houses, the flagships (read whole since codex89, the boot file and its group files through .scripts/flagships/rejoin.cjs), the CMS
   questions, the vintage table (codex78), the verticals (codex79), the list drills (codex80), the ladders (codex81), the grape tiers (codex83), the guest questions (codex84), the compare pairs (codex85) and the rules that moved (codex86). A body fails on a living person named (WorldTable's list where living and not a house's name, the
   flagship and Champagne lists the Codex keeps, and .scripts/people-codex.json for the names only the Codex carries),
   unless the name is a house's own (a Library producer, a flagship producer or wine, a Champagne house, or a name
   WorldTable marks houseName); and on a judging superlative by the WorldTable lint, less the plain uses ALLOW names.
   A retired question is kept with its id and never dealt. --report prints the counts per body; --list prints each
   finding of one body. One mutation or more per check, caught by name. No dash of any spelling in this file. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), url = require('node:url');
const args = process.argv.slice(2);
const flag = (f) => args.indexOf(f) >= 0;
const listBody = flag('--list') ? args[args.indexOf('--list') + 1] : '';
const root = path.resolve(args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--list') || path.join(__dirname, '..'));
const wt = path.resolve(process.env.WORLDTABLE_SRC || path.join(root, '..', 'WorldTable'));

const BODIES = [
  ['producers', 'js/data-producers.js', 'WINE_PRODUCERS'],
  ['intro', 'js/data-intro.js', 'INTRO_QUESTIONS'],
  ['certified', 'js/data-questions.js', 'QUESTIONS'],
  ['advanced', 'js/data-advanced.js', 'ADV_QUESTIONS'],
  ['master', 'js/data-master.js', 'MASTER_QUESTIONS'],
  ['regions', 'js/data-regions.js', 'REGIONS'],
  ['grapes', 'js/data-grapes-table.js', 'GRAPE_TABLE'],
  ['champagne', 'js/data-champagne.js', 'CHAMPAGNE_HOUSES'],
  /* the flagships read whole (codex89): the boot file and every group file under js/flagships/, through the rejoin */
  ['flagships', 'js/data-flagships.js', 'FLAGSHIPS', 'js/flagships/'],
  ['cms', 'js/data-cms.js', 'CMS'],
  ['primers', 'js/data-primers.js', 'PRIMERS'],
  ['intro primers', 'js/data-primers-intro.js', 'INTRO_PRIMERS'],
  ['advanced primers', 'js/data-primers-advanced.js', 'ADV_PRIMERS'],
  ['master primers', 'js/data-primers-master.js', 'MASTER_PRIMERS'],
  ['encyclopedia terroir', 'js/reference.js', 'TERROIR'],
  ['encyclopedia producers', 'js/reference.js', 'PRODUCERS'],
  ['encyclopedia grapes', 'js/reference.js', 'GRAPES'],
  ['vintages', 'js/data-vintages.js', 'VINTAGES'],
  ['verticals', 'js/data-verticals.js', 'VERTICALS'],
  ['list drills', 'js/data-list-drills.js', 'LIST_DRILLS'],
  ['ladders', 'js/data-ladders.js', 'LADDERS'],
  ['grape tiers', 'js/data-grape-tiers.js', 'GRAPE_TIERS'],
  ['guest questions', 'js/data-guest-court.js', 'GUEST_COURT'],
  ['compare pairs', 'js/data-compare-pairs.js', 'COMPARE_PAIRS'],
  ['rules that moved', 'js/data-rules-moved.js', 'RULES_MOVED'],
  ['champagne districts', 'js/data-champagne-districts.js', 'CHAMPAGNE_DISTRICTS'],
  ['class courses', 'js/data-class-courses.js', 'CLASS_COURSES'],
  /* the typed founding facts of the house's producers (codex90), built by .scripts/founding/build-founding.cjs */
  ['founding', 'js/data-founding.js', 'FOUNDING']
];
/* The house pack and the bottle list, every string WorldTable's bodies read (the producer histories and the house
   history among them, as the Codex house producer page draws them), from the shared folder the Codex reads. */
const PACKS = [
  ['pack', 'brennans-new-orleans.v1.oothouse.json', 'houseStrings', (j) => j.house || j],
  ['list', 'brennans-new-orleans.winelist.v1.json', 'listStrings', (j) => j]
];
const shared = path.resolve(process.env.OOT_SHARED || path.join(wt, 'static', 'shared'));
const packRel = (file) => path.relative(root, path.join(shared, 'packs', file));
const RETIRED = [['master', 'js/data-master.js', 'MASTER_QUESTIONS', 'MASTER_RETIRED'], ['advanced', 'js/data-advanced.js', 'ADV_QUESTIONS', 'ADV_RETIRED']];

/* Not served prose: ids, category names, a source's title or address (a book is named as it was published), the
   grader's accept list (never shown), and the Court's own published guide as the CMS tab quotes it (its outcomes,
   rows, syllabus and grid instructions are the Court's words, as a guest's question is the guest's). */
const SKIP = /\.(?:id|cat|key|src|url|href|img|image|alt)$|\.sources\.\d+\.(?:title|url|publisher)$|\.accept\.\d+$|^cms\.subjects\.\d+\.(?:outcome|rows)\b|^cms\.(?:syllabus|grid)\b/;

/* Plain uses the word list reads as praise: a share (the great majority, the great part), kin (great grandparents),
   a place (the Great Plain, the great bend of the Rhine), a name's own translation (La Grande Annee, the great year), a house's judgement reported
   as the house's (years the house judges exceptional), a published scale's own tier names (Langton's Exceptional and
   Outstanding), Madeira's Finest category, a market index (Liv-ex's benchmark), and a saying quoted as said; and the measurable or practical senses (the greatest number or share, a great deal, the
   best chance, at its best, the finest grain). */
const ALLOW = [
  /\bgreat(?:er)? (?:majority|part|share)\b/gi,
  /\bgreat[ -]grand(?:parents?|father|mother|son|daughter|children|nephew)\b/gi,
  /\bGreat (?:Plain|Hungarian Plain|Southern|Dividing)\b/g,
  /\bthe great (?:bend of the Rhine|sandy plain|river)\b/g,
  /\bthe great (?:year|classified vineyard|charter|plot of cinders|brands)\b/gi,
  /\b(?:judges?|judged|judging|does not judge|did not judge)(?: it| them| the year)? exceptional\b/gi,
  /\b(?:year|years|vintages?) (?:it|he|she|they|the house|the family|the estate|the producer|the co-operative|the foundation) (?:judges?|judged) exceptional\b/gi,
  /\b(?:the year|when the year) is exceptional\b/g,
  /\bExceptional, Outstanding and Excellent\b/g,
  /\b(?:three|five|ten)-year Finest\b|\bFinest, Reserve\b/g,
  /\bLiv-ex[^.;]{0,80}benchmark\b|\bblue-chip benchmark\b|\bbenchmark trading\b/g,
  /'There are no great wines, only great bottles'/g,
  /\bthe Court calls it the best process\b/g,
  /\b(?:the )?greatest (?:number|share|volume|part)\b|\bgreat (?:deal|bulk)\b|\bthe Great Claret Trial\b/gi,
  /\b(?:the|its|their) best (?:chance|part of|candidate|apéritif|evidence|glass)\b|\b(?:reach|show|approaching|at) its best\b|\bits best years\b/gi,
  /\bfrom the coarsest particle to the finest\b|\bfinest-grained\b|\bthe best aperitif\b|\bthe best vines see the river\b/gi
];

const KV = (t, name) => { const box = {}; new Function('box', t.replace(new RegExp('^var ' + name + ' ?=', 'm'), 'box.' + name + ' =') + '\n;return box;')(box); return box[name]; };
const loadVars = (t, names) => { const box = {}; new Function('box', t + '\n;' + names.map((n) => 'box.' + n + ' = typeof ' + n + " !== 'undefined' ? " + n + ' : null;').join('') + 'return box;')(box); return box; };
const fold = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u2018\u2019]/g, "'");
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const walk = (o, p, out) => { if (typeof o === 'string') out.push([p, o]); else if (o && typeof o === 'object') for (const k of Object.keys(o)) walk(o[k], p + '.' + k, out); };

async function lists(over) {
  const read = (rel) => Object.prototype.hasOwnProperty.call(over, rel) ? over[rel] : fs.readFileSync(path.join(root, rel), 'utf8');
  const lint = await import(url.pathToFileURL(path.join(wt, 'tools', 'house', 'praise-lint.mjs')).href);
  const people = JSON.parse(read.call(null, '.scripts/people-codex.json'));
  const wtPeople = JSON.parse(fs.readFileSync(path.join(wt, 'tools', 'house', 'people.json'), 'utf8')).people;
  const fl = JSON.parse(read('.scripts/flagships/people.json')).names, ch = JSON.parse(read('.scripts/champagne/people.json')).names;
  const W = KV(read('js/data-producers.js'), 'WINE_PRODUCERS'), F = whole({ read }).FLAGSHIPS, C = KV(read('js/data-champagne.js'), 'CHAMPAGNE_HOUSES');
  const houses = [].concat(W.map((w) => w.p), [].concat.apply([], W.map((w) => (w.wines || []).map((x) => x.n))), Object.keys(F).map((k) => F[k].producer), Object.keys(F).map((k) => F[k].wine && F[k].wine.name), [].concat.apply([], Object.keys(F).map((k) => (F[k].others || []).map((o) => o.name))), C.houses.map((h) => h.house)).filter(Boolean).map(fold);
  const houseNamed = new Set(wtPeople.filter((p) => p.houseName).map((p) => fold(p.name)));
  const all = new Set([].concat(wtPeople.filter((p) => p.living && !p.houseName).map((p) => p.name), people.people.map((p) => p.name), fl, ch).map(fold));
  const dead = new Set((people.dead || []).map((p) => fold(p.name)));
  const living = [...all].filter((n) => !houseNamed.has(n) && !dead.has(n) && !houses.some((h) => new RegExp('(?<![\\p{L}])' + esc(n) + '(?![\\p{L}])', 'u').test(h)));
  const re = new RegExp('(?<![\\p{L}])(?:' + living.sort((a, b) => (b.length > a.length ? 1 : b.length < a.length ? -1 : 0)).map(esc).join('|') + ')(?![\\p{L}])', 'gu');
  const tool = (f) => import(url.pathToFileURL(path.join(wt, 'tools', 'house', f)).href);
  const bodies = await tool('bodies.mjs'), gate = await tool('people-lint.mjs');
  return { praiseFaults: lint.praiseFaults, words: lint.PRAISE_WORDS, re, living, read, bodies, gate, lint };
}

const RJ = require(path.join(__dirname, 'flagships', 'rejoin.cjs'));
const whole = (L) => RJ.load(path.join(root, 'js'), (rel) => { try { return L.read(rel); } catch (e) { return null; } });
function findings(L, body, file, name) {
  const data = name === 'FLAGSHIPS' ? whole(L).FLAGSHIPS : KV(L.read(file), name);
  const strings = []; walk(data, body, strings);
  const praise = [], people = [];
  for (const [p, t] of strings) {
    if (SKIP.test(p)) continue;
    let clean = t; ALLOW.forEach((a) => { clean = clean.replace(a, ' '); });
    L.praiseFaults(clean).forEach((w) => praise.push([p, w, t]));
    for (const m of fold(t).matchAll(L.re)) people.push([p, m[0], t]);
  }
  /* The relative forms ("his son X"), by WorldTable's own lint. */
  L.gate.relativeReport(strings.filter(([p]) => !SKIP.test(p)).map(([p, t]) => ({ body, who: p, at: p, text: t }))).forEach((m) => people.push([m, 'relative', '']));
  return { praise, people, strings: strings.length };
}

function packFindings(L, file, reader, unwrap) {
  const strings = L.bodies[reader](unwrap(JSON.parse(L.read(packRel(file)))));
  const people = L.gate.peopleReport(strings).map((m) => [m, 'living', '']);
  /* The names only the Codex carries, on the same strings. */
  for (const s of strings) if (s.at !== 'videos.title') for (const m of fold(s.text.replace(/Ralph Brennan Restaurant Group|an ancestor, Antoine Paillard,|by Jean Trimbach|Jean Trimbach at/g, ' ')).matchAll(L.re)) people.push([s.who + ' (' + s.at + ')', m[0], s.text]);
  return { praise: L.lint.praiseReport(strings).map((m) => [m, 'judging', '']), people, strings: strings.length };
}

async function run(over) {
  over = over || {};
  const out = [];
  const check = (name, pass, detail) => out.push({ name, pass: !!pass, detail: String(detail || '').slice(0, 700) });
  let L;
  try { L = await lists(over); } catch (e) { check('the lists: WorldTable\'s people list and word list read', false, e.message); return out; }
  check('the lists: WorldTable\'s people list and word list read, the word list the lint\'s own', L.words.length >= 10 && L.praiseFaults('the finest site').length === 1 && L.praiseFaults('the oldest site').length === 0 && L.living.length > 100, 'words ' + L.words.length + ', living ' + L.living.length);
  const counts = {};
  for (const [body, file, name] of BODIES) {
    let f;
    try { f = findings(L, body, file, name); } catch (e) { check('the ' + body + ': read', false, e.message); continue; }
    counts[body] = { strings: f.strings, praise: f.praise.length, people: f.people.length };
    if (listBody === body) { f.praise.forEach((x) => console.log('P\t' + x[0] + '\t' + x[1] + '\t' + x[2])); f.people.forEach((x) => console.log('N\t' + x[0] + '\t' + x[1] + '\t' + x[2])); }
    check('the ' + body + ' name no living person', !f.people.length, f.people.slice(0, 6).map((x) => x[0] + ': ' + x[1]).join('; '));
    check('the ' + body + ' carry no judging superlative', !f.praise.length, f.praise.slice(0, 6).map((x) => x[0] + ': ' + x[1]).join('; '));
  }
  for (const [body, file, reader, unwrap] of PACKS) {
    let f;
    try { f = packFindings(L, file, reader, unwrap); } catch (e) { check('the ' + body + ': read', false, e.message); continue; }
    counts[body] = { strings: f.strings, praise: f.praise.length, people: f.people.length };
    if (listBody === body) { f.praise.forEach((x) => console.log('P\t' + x[0])); f.people.forEach((x) => console.log('N\t' + x[0] + '\t' + x[1] + '\t' + x[2])); }
    check('the ' + body + ' strings name no living person', f.strings > 1000 && !f.people.length, f.people.slice(0, 6).map((x) => x[0] + ': ' + x[1]).join('; '));
    check('the ' + body + ' strings carry no judging superlative', f.strings > 1000 && !f.praise.length, f.praise.slice(0, 6).map((x) => x[0]).join('; '));
  }
  for (const [body, file, bank, ret] of RETIRED) {
    const box = loadVars(L.read(file), [bank, ret]);
    const ids = new Set((box[bank] || []).map((q) => q.id));
    const R = box[ret] || [];
    const shown = fs.readdirSync(path.join(root, 'js')).filter((f) => f.endsWith('.js') && 'js/' + f !== file).filter((f) => (Object.prototype.hasOwnProperty.call(over, 'js/' + f) ? over['js/' + f] : fs.readFileSync(path.join(root, 'js', f), 'utf8')).indexOf(ret) >= 0);
    check('the retired ' + body + ' questions kept whole with their ids and never dealt', Array.isArray(R) && R.length > 0 && R.every((q) => q.id && q.q && q.retired && q.why && !ids.has(q.id)) && !shown.length, JSON.stringify({ retired: R.length, inBank: R.filter((q) => ids.has(q.id)).map((q) => q.id), read: shown }));
  }
  if (flag('--report')) console.log(JSON.stringify(counts));
  return out;
}

/* a judging word and a living person for the founding's mutations, read from the build's word list and the
   flagships' people list rather than written here */
const PRAISE0 = (/\(([a-z]+)\|/.exec(fs.readFileSync(path.join(__dirname, 'founding', 'build-founding.cjs'), 'utf8').split('const WORDS = ')[1] || '') || [])[1] || 'x';
const LIVING0 = (function () {
  const prod = fs.readFileSync(path.join(root, 'js', 'data-producers.js'), 'utf8');
  return (JSON.parse(fs.readFileSync(path.join(__dirname, 'flagships', 'people.json'), 'utf8')).names || []).filter((n) => / /.test(n) && prod.indexOf(n) < 0)[0] || 'x';
})();
const MUTATIONS = [
  ['a judging word in a founding fact', 'js/data-founding.js', '"note":"The year of the first sale of wine."', '"note":"The year of the first sale of wine, the ' + PRAISE0 + ' house."', 'the founding carry no judging', ['data']],
  ['a living person in a founding fact', 'js/data-founding.js', '"foundedBy":"the Jadot family"', '"foundedBy":"' + LIVING0 + '"', 'the founding name no living', ['data']],
  ['a judging word in a producer', 'js/data-producers.js', "p: 'Château Coutet'", "p: 'Château Coutet', why2: 'the finest Barsac'", 'the producers carry no judging', ['data']],
  ['a living person in a producer', 'js/data-producers.js', "p: 'Château Coutet'", "p: 'Château Coutet', why2: 'made by Christian Moueix'", 'the producers name no living', ['data']],
  ['a judging word in an Intro question', 'js/data-intro.js', 'var INTRO_QUESTIONS=[', 'var INTRO_QUESTIONS=[{"id":"i-x","cat":"x","q":"Which is the most celebrated site?","opts":["a","b"],"a":0,"exp":"x"},', 'the intro carry no judging', ['data']],
  ['a living critic in an Intro question', 'js/data-intro.js', 'var INTRO_QUESTIONS=[', 'var INTRO_QUESTIONS=[{"id":"i-x","cat":"x","q":"Which critic is Robert Parker?","opts":["a","b"],"a":0,"exp":"x"},', 'the intro name no living', ['data']],
  ['a judging word in a Certified question', 'js/data-questions.js', 'var QUESTIONS=[', 'var QUESTIONS=[{"id":"c-x","cat":"x","q":"Name the cult estate.","opts":["a","b"],"a":0,"exp":"x"},', 'the certified carry no judging', ['data']],
  ['a living person in a Certified question', 'js/data-questions.js', 'var QUESTIONS=[', 'var QUESTIONS=[{"id":"c-x","cat":"x","q":"x","opts":["Hugh Johnson","b"],"a":0,"exp":"x"},', 'the certified name no living', ['data']],
  ['a judging word in an Advanced question', 'js/data-advanced.js', 'var ADV_QUESTIONS=[', 'var ADV_QUESTIONS=[{"id":"a-x","cat":"x","q":"Which is the benchmark estate?","sa":1,"accept":["x"],"ans":"x","exp":"x"},', 'the advanced carry no judging', ['data']],
  ['a living person in an Advanced question', 'js/data-advanced.js', 'var ADV_QUESTIONS=[', 'var ADV_QUESTIONS=[{"id":"a-x","cat":"x","q":"x","sa":1,"accept":["x"],"ans":"Peter Sisseck","exp":"x"},', 'the advanced name no living', ['data']],
  ['a judging word in a Master question', 'js/data-master.js', 'var MASTER_QUESTIONS=[', 'var MASTER_QUESTIONS=[{"id":"m-x","cat":"x","q":"Name the greatest vintages.","sa":1,"accept":["x"],"ans":"x","exp":"x"},', 'the master carry no judging', ['data']],
  ['a living person in a Master question', 'js/data-master.js', 'var MASTER_QUESTIONS=[', 'var MASTER_QUESTIONS=[{"id":"m-x","cat":"x","q":"x","sa":1,"accept":["x"],"ans":"Kermit Lynch named them","exp":"x"},', 'the master name no living', ['data']],
  ['a judging word in a region', 'js/data-regions.js', '"summary":"', '"summary":"The most famous slope. ', 'the regions carry no judging', ['data']],
  ['a living person in a region', 'js/data-regions.js', '"summary":"', '"summary":"Michel Rolland advised here. ', 'the regions name no living', ['data']],
  ['a judging word in a grape', 'js/data-grapes-table.js', '"name":"', '"note2":"a superb grape","name":"', 'the grapes carry no judging', ['data']],
  ['a living person in a grape', 'js/data-grapes-table.js', '"name":"', '"note2":"as Jancis Robinson wrote","name":"', 'the grapes name no living', ['data']],
  ['a judging word in a Champagne house', 'js/data-champagne.js', '"house":"', '"note2":"a legendary house","house":"', 'the champagne carry no judging', ['data']],
  ['a living person in a Champagne house', 'js/data-champagne.js', '"house":"', '"note2":"as Olivier Krug says","house":"', 'the champagne name no living', ['data']],
  ['a judging word in a flagship', 'js/data-flagships.js', '"producer":"', '"note2":"an iconic wine","producer":"', 'the flagships carry no judging', ['data']],
  ['a living person in a flagship', 'js/data-flagships.js', '"producer":"', '"note2":"Jean-Baptiste Lecaillon makes it","producer":"', 'the flagships name no living', ['data']],
  ['a living person in a flagship\'s story, in its group file', 'js/flagships/champagne.js', '"story":"', '"story":"Jean-Baptiste Lecaillon makes it. ', 'the flagships name no living', ['data']],
  ['a judging word in a flagship\'s traps, in its group file', 'js/flagships/burgundy-nuits.js', '"traps":["', '"traps":["An iconic wine. ', 'the flagships carry no judging', ['data']],
  ['a judging word in a CMS question', 'js/data-cms.js', '"exp": "Each day', '"exp": "The finest site. Each day', 'the cms carry no judging', ['data']],
  ['a living person in a CMS question', 'js/data-cms.js', '"exp": "Each day', '"exp": "Michel Rolland says so. Each day', 'the cms name no living', ['data']],
  ['a retired Master question dealt again', 'js/data-master.js', 'var MASTER_QUESTIONS=[', 'var MASTER_QUESTIONS=[{"id":"m-web6mt5j","cat":"x","q":"x","sa":1,"accept":["x"],"ans":"x","exp":"x"},', 'the retired master', ['data']],
  ['a retired Advanced question dropped its why', 'js/data-advanced.js', '"retired":"2026-12-24","why":"', '"retired":"2026-12-24","whyNot":"', 'the retired advanced', ['data']],
  ['a retired bank read by a layer', 'js/codex76.js', 'var V76_VINTAGE_HOOK = null;', 'var V76_VINTAGE_HOOK = null; var V76_R = typeof ADV_RETIRED;', 'the retired advanced', ['data']],
  ['a living person in a producer history of the pack', packRel(PACKS[0][1]), '"history": "', '"history": "Christian Moueix made it. ', 'the pack strings name no living', ['data']],
  ['a judging word in a producer history of the pack', packRel(PACKS[0][1]), '"history": "', '"history": "The finest estate. ', 'the pack strings carry no judging', ['data']],
  ['a living person in the house history', packRel(PACKS[0][1]), '"history": {', '"history": {"note2": "Christian Moueix",', 'the pack strings name no living', ['data']],
  ['a judging word in the list', packRel(PACKS[1][1]), '"tell":"', '"tell":"The finest estate. ', 'the list strings carry no judging', ['data']],
  ['a living person in the list', packRel(PACKS[1][1]), '"tell":"', '"tell":"Christian Moueix made it. ', 'the list strings name no living', ['data']],
  ['a judging word in a primer', 'js/data-primers.js', 'var PRIMERS=[', 'var PRIMERS=[{"zz":"the finest site"},', 'the primers carry no judging', ['data']],
  ['a living person in a primer', 'js/data-primers.js', 'var PRIMERS=[', 'var PRIMERS=[{"zz":"Robert Parker"},', 'the primers name no living', ['data']],
  ['a judging word in an Intro primer', 'js/data-primers-intro.js', 'var INTRO_PRIMERS = [', 'var INTRO_PRIMERS = [{"zz":"the finest site"},', 'the intro primers carry no judging', ['data']],
  ['a living person in an Intro primer', 'js/data-primers-intro.js', 'var INTRO_PRIMERS = [', 'var INTRO_PRIMERS = [{"zz":"Robert Parker"},', 'the intro primers name no living', ['data']],
  ['a judging word in an Advanced primer', 'js/data-primers-advanced.js', 'var ADV_PRIMERS=[', 'var ADV_PRIMERS=[{"zz":"the finest site"},', 'the advanced primers carry no judging', ['data']],
  ['a living person in an Advanced primer', 'js/data-primers-advanced.js', 'var ADV_PRIMERS=[', 'var ADV_PRIMERS=[{"zz":"Robert Parker"},', 'the advanced primers name no living', ['data']],
  ['a judging word in a Master primer', 'js/data-primers-master.js', 'var MASTER_PRIMERS=[', 'var MASTER_PRIMERS=[{"zz":"the finest site"},', 'the master primers carry no judging', ['data']],
  ['a living person in a Master primer', 'js/data-primers-master.js', 'var MASTER_PRIMERS=[', 'var MASTER_PRIMERS=[{"zz":"Robert Parker"},', 'the master primers name no living', ['data']],
  ['a living relative named by first name in a producer', 'js/data-producers.js', "p: 'Château Coutet'", "p: 'Château Coutet', why2: 'run with his daughter Gaia'", 'the producers name no living', ['data']],
  ['a relative named after a first name in a Master question', 'js/data-master.js', 'var MASTER_QUESTIONS=[', 'var MASTER_QUESTIONS=[{"id":"m-x","cat":"x","q":"x","sa":1,"accept":["x"],"ans":"x","exp":"Angelo\u2019s daughter Gaia led the return."},', 'the master name no living', ['data']],
  ['a living person in the Encyclopedia', 'js/reference.js', 'var PRODUCERS=[', 'var PRODUCERS=[{p:"x",t:"Dirk Niepoort made it"},', 'the encyclopedia producers name no living', ['data']],
  ['a judging word in the Encyclopedia', 'js/reference.js', 'var PRODUCERS=[', 'var PRODUCERS=[{p:"x",t:"the finest site"},', 'the encyclopedia producers carry no judging', ['data']],
  ['a living person in the Encyclopedia terroir', 'js/reference.js', 'var TERROIR=[', 'var TERROIR=[{zz:"Dirk Niepoort made it"},', 'the encyclopedia terroir name no living', ['data']],
  ['a judging word in the Encyclopedia terroir', 'js/reference.js', 'var TERROIR=[', 'var TERROIR=[{zz:"the finest site"},', 'the encyclopedia terroir carry no judging', ['data']],
  ['a living person in the Encyclopedia grapes', 'js/reference.js', 'var GRAPES=[', 'var GRAPES=[{zz:"Dirk Niepoort made it"},', 'the encyclopedia grapes name no living', ['data']],
  ['a judging word in the Encyclopedia grapes', 'js/reference.js', 'var GRAPES=[', 'var GRAPES=[{zz:"the finest site"},', 'the encyclopedia grapes carry no judging', ['data']],
  ['a living person in a vintage note', 'js/data-vintages.js', '"style":"Ripe, rich and concentrated."', '"style":"Ripe, rich and concentrated, as Jancis Robinson wrote."', 'the vintages name no living', ['data']],
  ['a judging word in a vintage note', 'js/data-vintages.js', '"style":"Ripe, rich and concentrated."', '"style":"Ripe, rich and concentrated: a legendary year."', 'the vintages carry no judging', ['data']],
  ['a living person in a vertical', 'js/data-verticals.js', '"reason":"', '"reason":"as Jancis Robinson pours it; ', 'the verticals name no living', ['data']],
  ['a judging word in a vertical', 'js/data-verticals.js', '"reason":"', '"reason":"the finest of the list; ', 'the verticals carry no judging', ['data']],
  ['a living person in a list drill', 'js/data-list-drills.js', '"region":"Bourgogne"', '"region":"Bourgogne, as Jancis Robinson pours it"', 'the list drills name no living', ['data']],
  ['a judging word in a list drill', 'js/data-list-drills.js', '"region":"Bourgogne"', '"region":"Bourgogne, the finest of the list"', 'the list drills carry no judging', ['data']],
  ['a living person in a ladder', 'js/data-ladders.js', '"basis":"the growths of 1855"', '"basis":"the growths of 1855, as Jancis Robinson pours them"', 'the ladders name no living', ['data']],
  ['a judging word in a ladder', 'js/data-ladders.js', '"basis":"the growths of 1855"', '"basis":"the growths of 1855, the finest of the list"', 'the ladders carry no judging', ['data']],
  ['a living person in a grape tier', 'js/data-grape-tiers.js', '"term":"Kabinett"', '"term":"Kabinett, as Jancis Robinson pours it"', 'the grape tiers name no living', ['data']],
  ['a judging word in a grape tier', 'js/data-grape-tiers.js', '"term":"Kabinett"', '"term":"Kabinett, the finest of the list"', 'the grape tiers carry no judging', ['data']],
  ['a living person in a guest question', 'js/data-guest-court.js', '"subject":"viticulture"', '"subject":"viticulture","who":"as Jancis Robinson pours it"', 'the guest questions name no living', ['data']],
  ['a judging word in a guest question', 'js/data-guest-court.js', '"subject":"viticulture"', '"subject":"viticulture","who":"the finest of the list"', 'the guest questions carry no judging', ['data']],
  ['a living person in a compare pair', 'js/data-compare-pairs.js', '"version": 1,', '"version": 1,"who":"as Jancis Robinson pours it",', 'the compare pairs name no living', ['data']],
  ['a judging word in a compare pair', 'js/data-compare-pairs.js', '"version": 1,', '"version": 1,"who":"the finest of the list",', 'the compare pairs carry no judging', ['data']],
  /* the planted name is read from the Codex's own people list, so this file names nobody itself (codex86) */
  ['a living person in a rule that moved', 'js/data-rules-moved.js', 'var RULES_MOVED = [\n', 'var RULES_MOVED = [\n{"id":"rm-x","who":"as ' + require(path.join(__dirname, 'people-codex.json')).people.find((x) => x.living).name + ' wrote it"},\n', 'the rules that moved name no living', ['data']],
  ['a judging word in a rule that moved', 'js/data-rules-moved.js', 'var RULES_MOVED = [\n', 'var RULES_MOVED = [\n{"id":"rm-x","who":"the finest of the rules"},\n', 'the rules that moved carry no judging', ['data']],
  ['a living person in a Champagne district', 'js/data-champagne-districts.js', '"readOn": ', '"who": "as ' + require(path.join(__dirname, 'people-codex.json')).people.find((x) => x.living).name + ' wrote it",\n "readOn": ', 'the champagne districts name no living', ['data']],
  ['a judging word in a Champagne district', 'js/data-champagne-districts.js', '"readOn": ', '"who": "the finest of the districts",\n "readOn": ', 'the champagne districts carry no judging', ['data']],
  ['a living person in a class course', 'js/data-class-courses.js', '"pack": "brennans-new-orleans",', '"pack": "brennans-new-orleans",\n "who": "as ' + require(path.join(__dirname, 'people-codex.json')).people.find((x) => x.living).name + ' taught it",', 'the class courses name no living', ['data']],
  ['a judging word in a class course', 'js/data-class-courses.js', '"pack": "brennans-new-orleans",', '"pack": "brennans-new-orleans",\n "who": "the finest of the courses",', 'the class courses carry no judging', ['data']],
  ['the word list emptied', '.scripts/people-codex.json', '"people"', '"peopleNot"', 'the lists', ['data']]
];

if (flag('--report') || listBody) run({}).then((r) => { r.filter((x) => !x.pass).forEach((x) => console.log('FAIL ' + x.name + ' :: ' + x.detail)); });
else require(path.join(__dirname, 'lib', 'device.cjs')).mutate('check-people', run, MUTATIONS, root, 'PEOPLE_MUTATION').catch((e) => { console.error(e); process.exit(1); });
