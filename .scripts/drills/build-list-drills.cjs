/* build-list-drills: the answer file for the wine list drills (26 December 2026).

   node .scripts/drills/build-list-drills.cjs [--check] [Codex root]
   OOT_SHARED names the shared folder (default ../WorldTable/static/shared beside the Codex).

   Three decks from current rows only (never past rows). The hand map corrections.json turns the list's spellings into
   one form; reference.json holds the rosters and their two sources. A row the list does not settle is left out.
     burgundy: village from the section path. Grand cru by the reference roster; premier cru only where the NAME prints
       it (PAGE_PRINTS_PREMIER false: a premier cru page heading does not count); village on a village page when the
       name prints no rank and names no grand cru; regional on the Bourgogne page.
     bordeaux: a château whose whole name is on a roster; a printed rank that disagrees with the roster is not drilled.
     germany: a row printing a Prädikat or a dry term.
   Exits 1 if a drilled row uses a form the map does not know. --check regenerates in memory and exits 1 when
   js/data-list-drills.js is stale. js/data-list-drills.js is generated and never edited by hand. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const args = process.argv.slice(2);
if (args.includes('--help')) { console.log('node .scripts/drills/build-list-drills.cjs [--check] [Codex root]\nOOT_SHARED names the shared folder (default ../WorldTable/static/shared).'); process.exit(0); }
const CHECK = args.includes('--check');
const ROOT = path.resolve(args.find((a) => a.charAt(0) !== '-') || path.join(__dirname, '..', '..'));
const SHARED = path.resolve(process.env.OOT_SHARED || path.join(ROOT, '..', 'WorldTable', 'static', 'shared'));
const OUT_REL = 'js/data-list-drills.js';
const PAGE_PRINTS_PREMIER = false;
const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const list = read(path.join(SHARED, 'packs', 'brennans-new-orleans.winelist.v1.json'));
const map = read(path.join(__dirname, 'corrections.json'));
const ref = read(path.join(__dirname, 'reference.json'));

const fold = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['\u2018\u2019`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const has = (hay, needle) => (' ' + hay + ' ').includes(' ' + needle + ' ');
const cut = (hay, needle) => (' ' + hay + ' ').split(' ' + needle + ' ').join(' | ').trim();

/* the printed forms, longest first, matched on the folded name */
const FORMS = Object.entries(map.forms).map(([k, to]) => ({ f: fold(k), to })).sort((a, b) => b.f.length-a.f.length);
const DETECT = /\b(\d+(er|ere|eme|e|th|st|nd|rd) (grand )?cru|premier|1er|deuxieme|troisieme|quatrieme|cinquieme|cru|classee?|bourgeois|gg|gka|ba|tba|trocken|halbtrocken|feinherb|gewachs|[a-z]*lese|kabinett|goldkapsel|eiswein)\b/;
function readForms(name) {
  let s = ' ' + fold(name) + ' '; const found = [];
  for (const x of FORMS) while (s.includes(' ' + x.f + ' ')) { found.push(x.to); s = s.replace(' ' + x.f + ' ', ' | '); }
  const m = DETECT.exec(s);
  return { found, unknown: m ? m[0] : null };
}

const report = { left: {}, mismatches: [], unknown: [], used: [], quotedVillage: [] };
const leave = (deck, why, e) => { const k = deck + ': ' + why; (report.left[k] = report.left[k] || []).push(e[3] + ' ' + e[4] + ' (' + e[1].replace(/^France ~ /, '') + ')'); };
const ids = new Set();
function card(e, answer, refId) {
  const [i, section, bin, name, vintage, price, size] = e;
  const base = 'ld-' + crypto.createHash('sha1').update(JSON.stringify([section, bin, name, vintage])).digest('hex').slice(0, 10);
  let id = base, n = 1; while (ids.has(id)) id = base + '-' + (++n);
  ids.add(id);
  return Object.assign({ id, i, name, vintage, price, size, bin }, answer, { ref: refId });
}
function checked(e, deck) { const r = readForms(e[3]); if (r.unknown) report.used.push(deck + ': "' + r.unknown + '" in ' + e[3]); }

/* ---- Burgundy ---- */
const CRUS = ref['burgundy-grand-cru'].crus;
const VILLAGES = [...new Set(Object.values(map.segments).filter((s) => s.village).map((s) => fold(s.village)))].sort((a, b) => b.length-a.length);
const CRU_NAMES = Object.keys(CRUS).filter((k) => k !== 'Chablis Grand Cru').concat(['Bonnes Mares', 'Clos Vougeot', 'Bienvenue Batard Montrachet', 'Clos de Beze', 'Grands Echezeaux']).map(fold);
const namesCru = (name) => { let s = fold(name); for (const v of VILLAGES) s = cut(s, v); return CRU_NAMES.find((c) => has(s, c)); };
const quoted = (name) => { const m = /["\u201c]([^"\u201d]+)["\u201d]/.exec(name); return m ? fold(m[1]) : ''; };
const inBurgundy = (e) => /(^|~ )Burgundy( ~|$)/.test(e[1]);
const premierClimats = new Set();
for (const e of list.entries) if (inBurgundy(e)) {
  const s = map.segments[e[1].split(' ~ ').pop()];
  if (s && s.level === 'premier cru page' && quoted(e[3])) premierClimats.add(s.village + '|' + quoted(e[3]));
}
function burgundy(e) {
  const seg = map.segments[e[1].split(' ~ ').pop()];
  const out = (why) => { leave('burgundy', why, e); return null; };
  if (!seg) { report.used.push('burgundy: unmapped section ' + e[1]); return out('unmapped section'); }
  if (seg.none) return out(seg.none);
  const forms = readForms(e[3]).found, premier = forms.includes('premier cru'), grand = forms.includes('grand cru');
  const make = (a) => { checked(e, 'burgundy'); return card(e, a, 'burgundy-grand-cru'); };
  if (seg.grandCru) {
    if (premier) return out('grand cru page, but the name prints premier cru');
    return make({ level: 'grand cru', villages: CRUS[seg.grandCru], grandCru: seg.grandCru });
  }
  if (seg.region) {
    if (premier || grand || namesCru(e[3])) return out('Bourgogne page, but the name prints a rank');
    if (has(fold(e[3]), 'cote de nuits villages')) return out('Côte de Nuits-Villages is not a regional appellation');
    return make({ level: 'regional', villages: [], region: seg.region });
  }
  if (grand) return out('village or premier cru page, but the name prints grand cru');
  if (premier) return make({ level: 'premier cru', villages: [seg.village] });
  if (seg.level && !PAGE_PRINTS_PREMIER) return out('premier cru page, the name does not print it');
  if (seg.level) return make({ level: 'premier cru', villages: [seg.village] });
  if (namesCru(e[3])) return out('village page, but the name names a grand cru');
  if (has(fold(e[3]), 'petit chablis')) return out('Petit Chablis is its own appellation');
  const q = quoted(e[3]);
  if (q && premierClimats.has(seg.village + '|' + q)) return out('village page, but the list files this climat as premier cru elsewhere');
  for (const [c, why] of Object.entries(map.leftOutOnVillagePages)) if (has(fold(e[3]), fold(c))) return out(c + ' ' + why);
  if (q && !/vieilles|vielles|cuvee/.test(q)) report.quotedVillage.push(e[3] + ' (' + seg.village + ')');
  return make({ level: 'village', villages: [seg.village] });
}

/* ---- Bordeaux ---- */
const GROWTH = { 1: 'first growth', 2: 'second growth', 3: 'third growth', 4: 'fourth growth', 5: 'fifth growth' };
const key = (n) => fold(map.chateauAliases[n] || n);
const ROSTER = [];
const add = (refId, colour, names, growth) => names.forEach((n) => ROSTER.push({ refId, colour, k: key(n), chateau: n, growth }));
for (const [n, names] of Object.entries(ref['bordeaux-1855-red'].growths)) add('bordeaux-1855-red', 'red', names, GROWTH[n]);
for (const [c, names] of Object.entries(ref['bordeaux-1855-sweet'].classes)) add('bordeaux-1855-sweet', 'sweet', names, c);
for (const [c, names] of Object.entries(ref['saint-emilion-2022'].ranks)) add('saint-emilion-2022', 'red', names, c);
for (const colour of ['red', 'white']) add('graves-1959', colour, ref['graves-1959'][colour], 'Graves Cru Classé');
const TRAIL = map.trailingAppellations.map(fold);
const ALIAS = Object.fromEntries(Object.entries(map.chateauAliases).map(([a, b]) => [fold(a), fold(b)]));
function chateau(name) {
  let s = fold(name);
  const start = /^chateau /.test(s);
  s = s.replace(/^chateau /, '');
  for (let again = true; again;) {
    again = false;
    for (const t of FORMS.map((x) => x.f).concat(TRAIL)) if (s.endsWith(' ' + t)) { s = s.slice(0, -t.length-1); again = true; break; }
  }
  return { k: ALIAS[s] || s, start };
}
const RANKED = /growth|Grand Cru Classé/;
function bordeaux(e) {
  const section = e[1], colour = /Dessert/.test(section) ? 'sweet' : /White/.test(section) ? 'white' : 'red';
  const c = chateau(e[3]), inArea = /Bordeaux/.test(section);
  const bare = /^(domaine de chevalier|clos fourtet|la mondotte|clos haut peyraguey)$/.test(c.k);
  const printed = readForms(e[3]).found.filter((f) => /growth|Premier Grand Cru/.test(f));
  const hits = c.start || bare ? ROSTER.filter((r) => r.k === c.k && r.colour === colour) : [];
  const hit = hits[0];
  const out = (why) => { leave('bordeaux', why, e); return null; };
  if (hit && /["\u201c]|'Cuvée/.test(e[3].replace(/["\u201c]Cru Classe["\u201d]/, ''))) return out('a named cuvée, not settled as the classified wine');
  if (!hit) {
    const ranked = printed.filter((f) => RANKED.test(f) && f !== 'classed growth');
    if (ranked.length) { report.mismatches.push(e[3] + ' ' + e[4] + ': prints ' + ranked[0] + ', the current roster does not list it'); return out('printed rank not on the roster'); }
    if (inArea || (c.start && /Dessert/.test(section))) return out('on none of the rosters used');
    return null;
  }
  /* a printed rank must be the roster's; a bare "Cru Classé" agrees with any roster */
  const bad = printed.find((f) => f !== 'classed growth' && f !== hit.growth && !(f === 'first growth' && colour === 'sweet' && hit.growth === 'Premier Cru'));
  if (bad) { report.mismatches.push(e[3] + ' ' + e[4] + ': prints ' + bad + ', the roster gives ' + hit.growth); return out('printed rank disagrees with the roster'); }
  checked(e, 'bordeaux');
  return card(e, { chateau: hit.chateau, growth: hit.growth, classification: hit.refId, colour }, hit.refId);
}

/* ---- Germany ---- */
const ORDER = ref['german-praedikat'].order;
const inGermany = (e) => /(^|~ )(Germany|German)( ~|$)/.test(e[1]);
function germany(e) {
  const found = readForms(e[3]).found;
  const level = ORDER.find((l) => found.some((f) => f.split(', ')[0] === l)) || null;
  const dry = found.includes('Trocken') ? 'Trocken' : found.includes('Grosses Gewächs') ? 'Grosses Gewächs' : null;
  if (!level && !dry) { leave('germany', found.includes('Feinherb') ? 'Feinherb only, neither a Prädikat nor a dry term' : 'prints no Prädikat or dry term', e); return null; }
  checked(e, 'germany');
  return card(e, {
    praedikat: level, place: level ? ORDER.indexOf(level) + 1 : null, dry,
    goldkapsel: found.some((f) => /Goldkapsel/.test(f)), feinherb: found.includes('Feinherb')
  }, 'german-praedikat');
}

const decks = { burgundy: [], bordeaux: [], germany: [] };
for (const e of list.entries) {
  const area = inBurgundy(e) || /Bordeaux/.test(e[1]) || inGermany(e);
  if (area) { const u = readForms(e[3]).unknown; if (u) report.unknown.push('"' + u + '" in ' + e[3]); }
  if (inBurgundy(e)) { const c = burgundy(e); if (c) decks.burgundy.push(c); }
  else if (inGermany(e)) { const c = germany(e); if (c) decks.germany.push(c); }
  else { const c = bordeaux(e); if (c) decks.bordeaux.push(c); }
}

const refs = Object.fromEntries(Object.entries(ref).map(([k, v]) => [k, v.sources]));
const meta = { list: list.readOn, order: ORDER, terms: ref['german-praedikat'].terms };
const text = '/* The wine list drills. Generated by .scripts/drills/build-list-drills.cjs from the list read on\n   ' + list.readOn
  + '; do not edit by hand. i is the list entry index, ref the reference a card rests on. */\nvar LIST_DRILLS = {\n  meta: ' + JSON.stringify(meta)
  + ',\n  refs: ' + JSON.stringify(refs) + ',\n'
  + Object.entries(decks).map(([k, cards]) => '  ' + k + ': [\n' + cards.map((c) => '    ' + JSON.stringify(c)).join(',\n') + '\n  ]').join(',\n') + '\n};\n';
const out = path.join(ROOT, OUT_REL);
const counts = Object.entries(decks).map(([k, c]) => k + ' ' + c.length).join(', ');
if (report.used.length) { console.log('unknown forms used:\n' + report.used.join('\n')); process.exit(1); }
if (CHECK) {
  const have = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '';
  if (have !== text) {
    const a = have.split('\n'), b = text.split('\n');
    let n = 0; while (n < b.length && a[n] === b[n]) n++;
    console.log(OUT_REL + ' is stale at line ' + (n + 1)); process.exit(1);
  }
  console.log(OUT_REL + ' is current: ' + counts);
} else {
  fs.writeFileSync(out, text);
  console.log(OUT_REL + ': ' + counts);
  for (const [k, v] of Object.entries(report.left)) console.log('LEFT ' + v.length + ' ' + k);
  console.log('MISMATCH\n' + report.mismatches.join('\n'));
  console.log('UNKNOWN\n' + report.unknown.join('\n'));
  if (process.env.DRILLS_DEBUG) console.log(JSON.stringify(report, null, 1));
}
