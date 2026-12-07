/* The unaccented forms the Introductory bank and chapters once lost, each with the form the Atlas spells.
   One list for fix-accents.cjs (which restores) and check-accents.js (which holds the files to it).
   Only names and terms that are never an ordinary English word are here. */
const PAIRS = `Cote d'Or|Côte d'Or
Cote de|Côte de
Cote-Rotie|Côte-Rôtie
Cote Rotie|Côte-Rôtie
Cotes|Côtes
Rhone|Rhône
Chateauneuf|Châteauneuf
Chateau-Grillet|Château-Grillet
Chateaux|Châteaux
Chateau|Château
chateaux|châteaux
chateau|château
Semillon|Sémillon
Gewurztraminer|Gewürztraminer
Cremant|Crémant
Haut-Medoc|Haut-Médoc
Medoc|Médoc
Mourvedre|Mourvèdre
Saint-Emilion|Saint-Émilion
Saint-Estephe|Saint-Estèphe
Saint-Peray|Saint-Péray
Pessac-Leognan|Pessac-Léognan
Maconnais|Mâconnais
Pouilly-Fuisse|Pouilly-Fuissé
Pouilly-Fume|Pouilly-Fumé
Moulin-a-Vent|Moulin-à-Vent
Vosne-Romanee|Vosne-Romanée
Romanee-Conti|Romanée-Conti
La Tache|La Tâche
Clos de Beze|Clos de Bèze
Sezanne|Sézanne
Epernay|Épernay
Perignon|Pérignon
Petrus|Pétrus
Jasnieres|Jasnières
Savennieres|Savennières
Cerons|Cérons
Sevre|Sèvre
Saone|Saône
Ardeche|Ardèche
Coulee|Coulée
Vallee|Vallée
Rose d'Anjou|Rosé d'Anjou
Aligote|Aligoté
Carmenere|Carménère
Pradikatswein|Prädikatswein
Pradikat|Prädikat
Qualitatswein|Qualitätswein
Spatlese|Spätlese
Spatburgunder|Spätburgunder
Spatrot|Spätrot
Rulander|Ruländer
Gruner|Grüner
Blaufrankisch|Blaufränkisch
Muller-Thurgau|Müller-Thurgau
Wurttemberg|Württemberg
Niederosterreich|Niederösterreich
Markgraflerland|Markgräflerland
Goldtropfchen|Goldtröpfchen
Gewachs|Gewächs
Erzeugerabfullung|Erzeugerabfüllung
Gutsabfullung|Gutsabfüllung
Sussreserve|Süssreserve
Marzen|Märzen
Kolsch|Kölsch
Aszu|Aszú
Ximenez|Ximénez
Albarino|Albariño
Carinena|Cariñena
Mencia|Mencía
Penedes|Penedès
Sanlucar|Sanlúcar
Airen|Airén
Torrontes|Torrontés
Rias Baixas|Rías Baixas
Fernao|Fernão
Antao|Antão
Castelao|Castelão
Vinhao|Vinhão
Moncao|Monção
Melgaco|Melgaço
Marao|Marão
Curico|Curicó
Limari|Limarí
Sciacchetra|Sciacchetrà
Cachaca|Cachaça
Petillant|Pétillant
Superieures|Supérieures
Superieur|Supérieur
negociants|négociants
negociant|négociant
Negociants|Négociants
Negociant|Négociant
cuvees|cuvées
cuvee|cuvée
Cuvee|Cuvée
d'expedition|d'expédition
aperitif|apéritif
veraison|véraison
saignee|saignée
rebeche|rebêche`.split('\n').map(l => l.split('|'));
const fold = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
/* a boundary on the left and on the right so a word is never cut: Cotes before Cote, Medoc inside Haut-Medoc after it */
const L = "(?<![A-Za-z\\u00c0-\\u024f])", R = "(?![A-Za-z\\u00c0-\\u024f])";
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const RULES = PAIRS.map(([a, b]) => ({ from: a, to: b, re: new RegExp(L + esc(a) + (/[a-z]$/.test(a) && a !== 'Cote de' && a !== "Cote d'Or" ? R : ''), 'g') }));
/* the folded answer lists are never shown and are matched unaccented, so they are left alone */
const ACCEPT = /("?accept"?\s*:\s*\[[^\]]*\])/g;
function restore(text) {
  const keep = []; 
  let t = text.replace(ACCEPT, m => { keep.push(m); return '\u0001' + (keep.length - 1) + '\u0002'; });
  for (const r of RULES) t = t.replace(r.re, r.to);
  return t.replace(/\u0001(\d+)\u0002/g, (_, i) => keep[+i]);
}
function offenders(text) {
  const t = text.replace(ACCEPT, '');
  const out = [];
  for (const r of RULES) { r.re.lastIndex = 0; let m; while ((m = r.re.exec(t))) out.push(r.from); }
  return out;
}
module.exports = { PAIRS, RULES, restore, offenders, fold };
