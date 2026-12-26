'use strict';
/* Hand review for must-show.cjs. windows: leave: names
   listed as left out, with the reason, because the only point found is not the
   place meant. never: capitalised words that are
   never a place in this data. drop: homonyms, by region. at: a reviewed
   GeoNames id. areas: names drawn as a label, not a dot. */
const H='only a hamlet elsewhere of the same name',V='the name of a valley; the only point is a locality of the same name',R='meant as a river or its zone; the only point is a locality';
const A='only an alternative name on another town',T='the only point is a town on the valley floor of this former name',B='meant as San Pablo Bay, not the city',P='meant as the producer',G='meant as the range; the only point is one peak';
const W='the only point found is a different place of the same name';
const I='meant as the island; the only point is a village',M='meant as the mountain; the only point is a village';
module.exports={
 never:['Alsace', 'Aquitaine', 'Bourgogne', 'Burgundy', 'Champagne', 'Provence', 'Languedoc-Roussillon', 'Jura', 'Savoie', 'Corse', 'Piemonte', 'Lombardia', 'Veneto', 'Friuli', 'Friuli Venezia Giulia', 'Trentino-Alto Adige', 'Toscana', 'Umbria', 'Marche', 'Abruzzo', 'Campania', 'Puglia', 'Basilicata', 'Calabria', 'Lucania', 'Liguria', 'Lazio', 'Sicilia', 'Sicily', 'Sardegna', 'Sardinia', 'Emilia-Romagna', 'Navarra', 'Castilla-La Mancha', 'Murcia', 'Estremadura', 'Ribatejo', 'Alentejo', 'Steiermark', 'Burgenland', 'Niederösterreich', 'Franken', 'Württemberg', 'Rheingau', 'Mittelrhein', 'Washington', 'Tasmania', 'Canterbury', 'Marlborough', 'Otago', 'Western Cape', 'Swartland', 'North Island', 'Val de Loire', 'Doux', 'Cru', 'Grand', 'Vignes', 'Village', 'Château', 'Blanc', 'Gras', 'Gros', 'Colli', 'Forno', 'Grave', 'Castelli', 'Superiore', 'Schloss', 'Quinta', 'Vinho', 'Xisto', 'Pazo', 'Brand', 'Haag', 'Range', 'Errázuriz', 'Lagares'],
 drop:{'wachau-kamptal-kremstal': ['Stein'], 'maipo-valley': ['Casablanca'], 'mantinia': ['Nemea'], 'hawkes-bay': ['Gisborne'], 'liguria-valle-d-aosta': ['Torrette'], 'friuli': ['Isonzo'], 'champagne': ['Bar'], 'burgundy': ['Musigny', 'Nuits', 'Morgon'], 'beaujolais': ['Montagny', 'Nuits'], 'loire': ['Centre', 'Lore', 'Montlouis'], 'rhone': ['La Chapelle'], 'provence': ['Minuty'], 'bordeaux': ['Mouton', 'Verdot'], 'south-west-france': ['Rolle'], 'piedmont': ['Altare', 'Asili', 'Brunate', 'Bruno', 'Giacosa', 'Sorì', 'Spinetta', 'Langa'], 'lombardy': ['Dolce', 'Parmesan'], 'veneto': ['Bianco', 'Rive'], 'tuscany': ['Alberese', 'Biondi', 'Brunello', 'Capezzana', 'Gallo', 'Il Poggione', 'Masseto', 'Panzano', 'Pergole', 'Ricasoli', 'Vernaccia di San Gimignano'], 'umbria': ['Tufo'], 'puglia': ['Taurasi', 'Salento', 'Tufo'], 'marche': ['Tufo'], 'lazio': ['Tufo'], 'sicily': ['Nero'], 'emilia-romagna': ['Bellavista', "Ca' del Bosco"], 'rioja': ['Heredia', 'La Rioja'], 'rias-baixas': ['Ribeira'], 'douro': ['Corgo'], 'bairrada': ['Corgo'], 'dao': ['Dão'], 'tejo': ['Bairro', 'Campo', 'Charneca', 'Lezíria', 'Madeira', 'Dão', 'Douro'], 'alentejo': ['Douro', 'Porto'], 'madeira': ['Madeira'], 'mosel': ['Prüm'], 'ahr': ['Johannisberg'], 'nahe': ['Bernkastel-Kues', 'Erden', 'Piesport', 'Ürzig', 'Wehlen', 'Johannisberg'], 'rheinhessen': ['Johannisberg'], 'mittelrhein': ['Johannisberg', 'Hahn'], 'pfalz': ['Kalkofen', 'Forst an der Weinstrasse', 'Rhein'], 'wurttemberg': ['Weil'], 'baden': ['Rhein'], 'wien': ['Wien'], 'weinviertel': ['Kellergasse'], 'napa-sonoma': ['Buena Vista', 'Caymus', 'Krug', 'Larkmead'], 'central-coast': ['Lucia'], 'willamette-valley': ['Chehalem'], 'columbia-valley': ['Cayuse'], 'long-island': ['Hudson'], 'virginia': ['Long Island'], 'aconcagua-casablanca': ['Santa Rita', 'Rosario'], 'itata-bio-bio': ['Santa Rita', 'Casablanca'], 'margaret-river': ['Leeuwin'], 'barossa-eden': ['Grange'], 'mclaren-vale': ['Grange'], 'yarra-valley': ['Darling', 'Yarra']},
 at:{wien:{Sievering:2762645},virginia:{'Rocky Knob':4782688},nemea:{Kyllini:259812},mantinia:{Mainalo:257992},friuli:{Cividale:3178605},
  'wachau-kamptal-kremstal':{'Krems':2773549},weinviertel:{'Krems':2773549},burgenland:{'Purbach':2768242},champagne:{'Aÿ':3035594},burgundy:{'Saint-Aubin':2981610,'Montagny':2993110},beaujolais:{'Régnié':2984156},bordeaux:{'Saint-Julien':3225388},
  lombardy:{'San Colombano':3168463},rheingau:{'Erbach':2929801},pfalz:{'Forst':2925846},tuscany:{'San Casciano':3168498}},
 leave:{
  'savoie':{'Monterminod':A},
  'central-coast':{'Chalone':T},
  'virginia':{'Shenandoah':V},
  'lazio':{'Montefalco':H},
  'marche':{'Montefalco':W},
  'trentino-alto-adige':{'Isonzo':R,'Verona':H,'Mazzon':W},
  'piedmont':{'Canavese':W},
  'rheingau':{'Steinberg':W,'Höllenberg':W},
  'mendoza':{'Los Chacayes':W},
  'bordeaux':{'Graves':W},
  'rhone':{'La Crau':W},
  'loire':{'Touraine':W},
  'abruzzo':{'Molise':W},
  'lombardy':{'Sorbara':H,'Grumello':W},
  'veneto':{'Isonzo':R},
  'steiermark':{'Krems':H},
  'franken':{'Frankfurt':H},
  'beaujolais':{'Givry':H},
  'dao':{'Porto':H,'Alva':W},
  'setubal':{'Porto':H},
  'napa-sonoma':{'San Pablo':B},
  'columbia-valley':{'Cascade Mountain':G},
  'aconcagua-casablanca':{'Maipo':R,'Rapel':V},
  'maipo-valley':{'Maipo':V},
  'colchagua':{'Colchagua':V,'Casablanca':H,'Rapel':V},
  'curico-maule':{'Casablanca':H,'Colchagua':H,'Santa Rita':P},
  'itata-bio-bio':{'Cachapoal':H,'Colchagua':H,'Maule':H,'Malleco':V},
  'elqui-limari':{'Rapel':H,'Choapa':V},
  'kefalonia':{'Kefalonia':I},
  'samos':{'Ampelos':M}},
 areas:{bordeaux:['Médoc']}
};
