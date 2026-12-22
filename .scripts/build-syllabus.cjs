/* build-syllabus: the Court's syllabus as one generated data file (codex70, 22 December 2026).

   node .scripts/build-syllabus.cjs [--check] [--report] [Codex root]

   Reads the Court's guide (CMS in js/data-cms.js), the Village bank (QUESTIONS in js/data-questions.js), the two
   levels' chapters (PRIMERS in js/data-primers.js, INTRO_PRIMERS in js/data-primers-intro.js) and the producer join
   (CODEX_JOIN in js/data-join.js), and writes js/data-syllabus.js, CODEX_SYLLABUS:
     threads  the four threads that hold the Village questions no subject of the guide maps, each naming its bank
              categories and its questions by id: Service and the sale, Producers and vintages, Ladders and labels,
              and Beyond the guide (shown apart, never counted in the Theory bar);
     subjects the guide's 44 subjects in its order, each naming by id its Village questions (the categories its own
              map names), its Court questions (the e- ids), its chapters at both levels (only those a chapter file
              holds), its regions, its cards and its producers;
     cards    on each subject: every Certified cell under the id codex53 gave it (cms:{subject}/{row}), and every
              Introductory row with no Certified cell under a new id (cms:{subject}/i{row}); a card whose cell ends in
              one of the Court's directives (Connect, Identify, Know, Match, Recognize, Be able) is split, the first
              half keeping the card's id and the directive taking the id with d after it;
     producers on each subject: the producers the Court's own producer rows print, each to its key in the join,
              read whole or bare (the estate word off) and checked by hand in HAND below; a name the join cannot
              place, or a word two producers share (the join's AMBIGUOUS), is left out and listed by --report.
   The file is generated and never edited by hand. --check regenerates it in memory and exits 1, naming the first line
   that differs, when the committed file is not the build's own. --report prints the names left out. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const args = process.argv.slice(2);
if (args.includes('--help')) { console.log('node .scripts/build-syllabus.cjs [--check] [--report] [Codex root]'); process.exit(0); }
const CHECK = args.includes('--check'), REPORT = args.includes('--report');
const root = path.resolve(args.find((a) => a.charAt(0) !== '-') || path.join(__dirname, '..'));
const OUT = path.join(root, 'js', 'data-syllabus.js');

/* the four threads, in the order the CMS tab draws them; apart: shown apart, never in the Theory bar */
const THREADS = [
  { key: 'service', name: 'Service and the sale', cats: ['Service & Hospitality', 'Food & Pairing'] },
  { key: 'producers', name: 'Producers and vintages', cats: ['Producers & Icons', 'Wine Trade & Aging'] },
  { key: 'labels', name: 'Ladders and labels', cats: ['Classifications & Labels'] },
  { key: 'beyond', name: 'Beyond the guide', cats: ['Jura, Savoie & Corsica'], apart: true }
];
/* the Court's own directive words, read where a cell turns from what to know to what to do */
const DIRECTIVE = /;\s*\*{0,2}\s*((?:Connect|Identify|Know|Match|Recogni[sz]e|Be able)\b[\s\S]*)$/;
/* a producer the Court prints, checked by hand to be this key of the join */
const HAND = {
  'bordeaux|Château Cheval- Blanc': 'cheval-blanc',
  'bordeaux|Château Petrus': 'petrus',
  "bordeaux|Château d'Yquem": 'yquem',
  'burgundy|Dauvissat': 'vincent-dauvissat',
  'burgundy|DRC': 'romanee-conti',
  'burgundy|Drouhin': 'joseph-drouhin',
  'loire|Nicolas Joly': 'nicolas-joly-coulee-de-serrant',
  'rhone|Chave': 'jean-louis-chave',
  'rhone|Chapoutier': 'm-chapoutier',
  'rhone|Guigal': 'e-guigal',
  'rhone|Beaucastel': 'beaucastel',
  'rhone|Rayas': 'rayas',
  'champagne|Roederer': 'louis-roederer',
  'alsace|Hugel et Fils': 'hugel-and-fils',
  'south-france|Domaine Tempier': 'tempier',
  'south-france|Chapoutier': 'm-chapoutier',
  'piedmont|Sandrone': 'luciano-sandrone',
  'piedmont|Giuseppe Mascarello': 'giuseppe-mascarello-e-figlio',
  'trentino-friuli-veneto|Dal Forno': 'romano-dal-forno',
  'trentino-friuli-veneto|Quintarelli': 'giuseppe-quintarelli',
  'tuscany|Antinori': 'marchesi-antinori',
  'tuscany|Sassicaia': 'san-guido',
  'tuscany|Ornellaia': 'dell-ornellaia',
  'tuscany|Tignanello': 'marchesi-antinori',
  'tuscany|Solaia': 'marchesi-antinori',
  'tuscany|Biondi Santi': 'biondi-santi-tenuta-greppo',
  'tuscany|Banfi': 'castello-banfi',
  'tuscany|Soldera': 'soldera-case-basse',
  'galicia|Pazo Señorans': 'pazo-de-senorans',
  'rioja|Bodegas López de Heredia': 'r-lopez-de-heredia-vina-tondonia',
  'rioja|La Rioja Alta': 'la-rioja-alta-s-a',
  'castilla-y-leon|Pingus': 'dominio-de-pingus',
  'castilla-y-leon|Pesquera': 'alejandro-fernandez-tinto-pesquera',
  'catalonia|Rene Barbier': 'clos-mogador',
  'catalonia|Clos Martinet': 'mas-martinet',
  'catalonia|Scala Dei': 'cellers-de-scala-dei',
  'germany|Hermann Dönnhoff': 'donnhoff',
  'austria|FX Pichler': 'f-x-pichler',
  'austria|Schloss Gobelsberg': 'schloss-gobelsburg',
  'hungary|Royal Tokaji': 'the-royal-tokaji-wine-company',
  'california-north-coast|Robert Mondavi': 'robert-mondavi-winery',
  'california-north-coast|Beringer': 'beringer-vineyards',
  'california-north-coast|Spottswoode': 'spottswoode-estate',
  'california-north-coast|Cakebread': 'cakebread-cellars',
  'california-north-coast|Silver Oak': 'silver-oak-cellars',
  'california-north-coast|Caymus': 'caymus-vineyards',
  'california-north-coast|William Selyem': 'williams-selyem',
  'california-north-coast|Kistler': 'kistler-vineyards',
  'pacific-northwest|Eyrie Vineyards': 'the-eyrie-vineyards',
  'pacific-northwest|Domaine Drouhin': 'drouhin-oregon',
  'pacific-northwest|Leonetti': 'leonetti-cellar',
  'canada|Inniskillen': 'inniskillin',
  'chile|Santa Rita': 'vina-santa-rita',
  'chile|Errázuriz': 'vina-errazuriz',
  'chile|Casa Lapostolle': 'lapostolle',
  'argentina|Catena': 'catena-zapata',
  'south-africa|Hamilton Russell': 'hamilton-russell-vineyards',
  'south-africa|Eben Sadie': 'sadie-family-wines',
  "australia|Penfold's Grange": 'penfolds',
  "sweet-wines|Château d'Yquem": 'yquem'
};
const NOT_PRODUCERS = /^(?:Distinguish|Know|Be able|Recogni[sz]e|Research|Examples?|Producer Examples|Some examples|Knowledge|First Growths|Second Growths|1855|A |An |The following)/i;

function load(file, expr) {
  const ctx = {}; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(root, 'js', file), 'utf8').replace(/^(const|let) /gm, 'var ') + '\n;this.__out = ' + expr + ';', ctx);
  return ctx.__out;
}
function fold(s) {
  let t = String(s == null ? '' : s).toLowerCase();
  try { t = t.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { }
  return t.replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
}
const ESTATE = /^(?:domaine|domaines|chateau|maison|weingut|bodega|bodegas|tenuta|cantina|quinta|champagne|famille|familia|familie) (?:(?:des|de la|de l|du|de|d) )?/;
function whole(s) { return (' ' + fold(s) + ' ').replace(/ et(?= )/g, ' and').trim(); }
function bare(s) { const f = whole(s); return f.replace(ESTATE, '').trim() || f; }
function clean(s) { return String(s || '').replace(/\s+/g, ' ').replace(/^[\s*]+/, '').replace(/[\s;]+$/, '').trim(); }
/* the Court's words said as words, as codex69 says its rows: a leading or listed hyphen off, a spaced one a comma,
   a hyphen with a space after it alone a comma before a small letter and closed up before a capital */
function said(s) {
  return clean(String(s || '').replace(/(^|;\s*)-+\s+/g, '$1').replace(/\s+-{1,2}\s+/g, ', ').replace(/-{2,}/g, ', ')
    .replace(/([^\s-])-\s+(?=\p{Ll})/gu, '$1, ').replace(/([^\s-])-\s+(?=\p{Lu})/gu, '$1-'));
}

/* a cell as one card or two: the text before a closing directive keeps the id */
function split(text) {
  const t = String(text || '').trim();
  const m = DIRECTIVE.exec(t);
  if (!m) return [t];
  const head = clean(t.slice(0, m.index)), tail = clean(m[1]);
  return head && tail ? [head, tail] : [t];
}

function producerNames(cell) {
  const out = [];
  String(cell || '').split(/;/).forEach((seg) => {
    let s = seg.replace(/\*[\s\S]*$/, '').trim();
    if (!s || NOT_PRODUCERS.test(s)) return;
    let colon;
    while ((colon = /^([^:]{2,60}):\s*([\s\S]*)$/.exec(s))) { if (NOT_PRODUCERS.test(colon[1])) return; s = colon[2]; }
    s.split(/,\s*|\/(?=[A-Z])/).forEach((n) => {
      const name = n.replace(/\s*\([^)]*\)/g, '').replace(/\.$/, '').trim();
      if (!name || !/[A-Za-z]/.test(name) || name.split(' ').length > 6 || NOT_PRODUCERS.test(name) || /\b(?:producers?|vintages?|cuvées?|important|recommend)\b/i.test(name)) return;
      out.push(name);
    });
  });
  return out;
}

function build() {
  const CMS = load('data-cms.js', 'CMS');
  const Q = load('data-questions.js', 'QUESTIONS');
  const PR = load('data-primers.js', 'PRIMERS');
  const IP = load('data-primers-intro.js', 'INTRO_PRIMERS');
  const J = load('data-join.js', 'CODEX_JOIN');
  const keyOf = {}, byWhole = {}, byBare = {};
  const amb = new Set((J.ambiguous || []).map(whole));
  J.keys.forEach((k) => { keyOf[k[0]] = k; (byWhole[whole(k[1])] = byWhole[whole(k[1])] || []).push(k[0]); (byBare[bare(k[1])] = byBare[bare(k[1])] || []).push(k[0]); });
  const uniq = (a) => a.filter((x, i) => a.indexOf(x) === i);
  const place = (sid, name) => {
    const h = sid + '|' + name;
    if (Object.prototype.hasOwnProperty.call(HAND, h)) { if (!keyOf[HAND[h]]) throw new Error('HAND names no key: ' + h); return HAND[h]; }
    if (amb.has(whole(name)) || amb.has(bare(name))) return '';
    const w = uniq(byWhole[whole(name)] || []);
    if (w.length === 1) return w[0];
    const b = uniq(byBare[bare(name)] || []);
    return b.length === 1 ? b[0] : '';
  };

  const byCat = {};
  Q.forEach((q) => { (byCat[q.cat] = byCat[q.cat] || []).push(q.id); });
  const mapped = {};
  CMS.subjects.forEach((s) => ((s.map.cats || {}).certified || []).forEach((c) => { mapped[c] = 1; }));
  const threaded = {};
  THREADS.forEach((t) => t.cats.forEach((c) => {
    if (mapped[c]) throw new Error('the thread ' + t.name + ' names ' + c + ', which a subject maps');
    if (threaded[c]) throw new Error(c + ' is in two threads');
    if (!byCat[c]) throw new Error('the bank has no category ' + c);
    threaded[c] = t.key;
  }));
  const loose = Object.keys(byCat).filter((c) => !mapped[c] && !threaded[c]);
  if (loose.length) throw new Error('Village categories in no subject and no thread: ' + loose.join(', '));

  const certChap = new Set(PR.map((p) => p.cat)), introChap = new Set(IP.map((p) => p.id));
  const left = [], split2 = [];
  let introCards = 0, certCards = 0;
  const subjects = CMS.subjects.map((s) => {
    const qs = uniq([].concat(...((s.map.cats || {}).certified || []).map((c) => byCat[c] || [])));
    const court = uniq((s.questions || []).map((q) => q.id));
    const ch = s.map.chapters || {};
    const cards = [];
    s.rows.forEach((r, i) => {
      const topic = said(r.topic);
      const add = (base, text, lv) => {
        const parts = split(text);
        cards.push([base, topic, said(parts[0]), lv]);
        if (parts.length === 2) { cards.push([base + 'd', topic, said(parts[1]), lv]); split2.push(base); }
      };
      if (clean(r.certified)) { add('cms:' + s.id + '/' + i, r.certified, 'c'); certCards++; }
      else if (clean(r.intro)) { add('cms:' + s.id + '/i' + i, r.intro, 'i'); introCards++; }
    });
    const producers = [];
    if (s.group !== 'beyond-wine') {
      s.rows.forEach((r) => {
        if (!/producer/i.test(r.topic)) return;
        uniq(producerNames(r.intro).concat(producerNames(r.certified))).forEach((n) => {
          const k = place(s.id, n);
          if (k) { if (!producers.some((p) => p[1] === k)) producers.push([said(n), k]); }
          else left.push(s.id + ': ' + n);
        });
      });
    }
    return {
      id: s.id, name: s.name, group: s.group,
      questions: qs, court: court,
      chapters: { certified: (ch.certified || []).filter((c) => certChap.has(c)), intro: (ch.intro || []).filter((c) => introChap.has(c)) },
      regions: (s.map.regions || []).slice(),
      producers: producers,
      cards: cards
    };
  });
  const threads = THREADS.map((t) => ({ key: t.key, name: t.name, cats: t.cats.slice(), apart: !!t.apart, questions: [].concat(...t.cats.map((c) => byCat[c])) }));
  const theory = new Set();
  subjects.forEach((s) => { s.questions.forEach((id) => theory.add(id)); s.court.forEach((id) => theory.add(id)); });
  threads.forEach((t) => { if (!t.apart) t.questions.forEach((id) => theory.add(id)); });
  const meta = {
    subjects: subjects.length, threads: threads.length,
    threadQuestions: threads.map((t) => t.questions.length),
    village: Q.length, court: subjects.reduce((a, s) => a + s.court.length, 0), theory: theory.size,
    certifiedCards: certCards, introCards: introCards, split: split2.length,
    cards: subjects.reduce((a, s) => a + s.cards.length, 0),
    producers: subjects.reduce((a, s) => a + s.producers.length, 0)
  };
  const head = '/* The Court\'s syllabus (codex70). Generated by .scripts/build-syllabus.cjs from js/data-cms.js, js/data-questions.js,\n'
    + '   the two levels\' chapters and js/data-join.js; do not edit by hand.\n'
    + '   threads: [key, name, the bank\'s categories, apart (never in the Theory bar), question ids].\n'
    + '   subjects: the guide\'s order; questions (Village ids), court (e- ids), chapters, regions, producers ([as the Court\n'
    + '   prints it, the join\'s key]; the page draws the join\'s own name) and cards ([card id, front, back, c for a Certified cell or i for an Introductory row]). */\n';
  const body = 'var CODEX_SYLLABUS = {\n  meta: ' + JSON.stringify(meta) + ',\n  threads: [\n'
    + threads.map((t) => '    ' + JSON.stringify(t)).join(',\n') + '\n  ],\n  subjects: [\n'
    + subjects.map((s) => '    ' + JSON.stringify(s)).join(',\n') + '\n  ]\n};\n';
  return { text: head + body, meta, left, split: split2 };
}

module.exports = { build, split, THREADS };
if (require.main === module) {
  const out = build();
  if (REPORT) {
    console.log(JSON.stringify(out.meta));
    console.log('split: ' + out.split.join(' '));
    console.log('left out (' + out.left.length + '):\n  ' + out.left.join('\n  '));
  }
  if (CHECK) {
    const had = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
    if (had === out.text) { console.log('build-syllabus: js/data-syllabus.js is the build\'s own'); process.exit(0); }
    const a = had.split('\n'), b = out.text.split('\n');
    let i = 0; while (i < a.length && a[i] === b[i]) i++;
    console.log('build-syllabus: js/data-syllabus.js is stale at line ' + (i + 1) + ': ' + String(a[i] || '').slice(0, 120));
    process.exit(1);
  }
  if (!REPORT) { fs.writeFileSync(OUT, out.text); console.log('build-syllabus: wrote js/data-syllabus.js (' + out.text.length + ' bytes)'); }
}
