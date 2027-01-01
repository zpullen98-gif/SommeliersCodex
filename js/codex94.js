/* Burgundy. Amend the live banks in place so bookmarks and personal records
   still use the original IDs. Source keys also power post-answer reading. */
var V94 = {refs:{},changed:[]};
Object.assign(V93.sources,{
  "bivb": [
    "Bourgogne · AOC guide",
    "https://www.bourgogne-wines.com/wine-and-terroir/decoding-the-aocs/bourgogne-wines-decoding-the-aocs%2C2467%2C9263.html"
  ],
  "meur": [
    "Meursault · Climats",
    "https://www.bourgogne-wines.com/wine-and-terroir/bourgogne-and-its-appellations/meursault%2C2458%2C9253.html?args=Y29tcF9pZD0yMjc4JmFjdGlvbj12aWV3RmljaGUmaWQ9MzUwJnw%3D"
  ],
  "pomm": [
    "Pommard · Climats",
    "https://www.bourgogne-wines.com/wine-and-terroir/bourgogne-and-its-appellations/pommard%2C2458%2C9253.html?args=Y29tcF9pZD0yMjc4JmFjdGlvbj12aWV3RmljaGUmaWQ9MzcwJnw%3D"
  ],
  "vol": [
    "Volnay · Santenots",
    "https://www.bourgogne-wines.com/wine-and-terroir/bourgogne-and-its-appellations/volnay%2C2458%2C9253.html?args=Y29tcF9pZD0yMjc4JmFjdGlvbj12aWV3RmljaGUmaWQ9NDA0Jnw%3D"
  ],
  "gev": [
    "Gevrey · Nine Grand Crus (PDF)",
    "https://www.bourgogne-wines.com/wine-and-terroir/bourgogne-and-its-appellations/gallery_files/site/321/402/79294/79886.pdf"
  ],
  "vos": [
    "Vosne · Sites",
    "https://www.bourgogne-wines.com/our-wines-our-terroir/the-bourgogne-winegrowing-region-and-its-appellations/vosne-romanee%2C2458%2C9253.html?args=Y29tcF9pZD0yMjc4JmFjdGlvbj12aWV3RmljaGUmaWQ9NDA3Jnw%3D"
  ],
  "drc": [
    "DRC · La Tâche",
    "https://romanee-conti.fr/fr/9-grand-crus/5/la-tache"
  ],
  "mon": [
    "Montrachet · Five sites",
    "https://www.bourgogne-wines.com/wine-and-terroir/bourgogne-and-its-appellations/gallery_files/site/12881/74804.pdf"
  ],
  "cort": [
    "Corton · Specification (PDF)",
    "https://www.vins-bourgogne.fr/nos-vins-nos-terroirs/la-bourgogne-et-ses-appellations/gallery_files/site/321/19990/20216.pdf"
  ],
  "charl": [
    "Corton-Charlemagne · Villages",
    "https://www.bourgogne-wines.com/wine-and-terroir/bourgogne-and-its-appellations/corton-charlemagne%2C2458%2C9253.html?args=Y29tcF9pZD0yMjc4JmFjdGlvbj12aWV3RmljaGUmaWQ9MjcyJnw%3D"
  ],
  "chpc": [
    "Chablis · Premier Cru",
    "https://www.chablis-wines.com/explore/chablis-appellations/chablis-premier-cru/chablis-premier-cru%2C1819%2C7661.html"
  ],
  "chgc": [
    "Chablis · Grand Cru",
    "https://www.chablis-wines.com/explore/chablis-appellations/chablis-grand-cru/chablis-grand-cru%2C1820%2C7663.html"
  ],
  "chsoil": [
    "Chablis · Soil",
    "https://www.chablis-wines.com/explore/the-terroir/special-soil/special-soil%2C1824%2C7666.html"
  ],
  "chclim": [
    "Chablis · Climats",
    "https://www.chablis-wines.com/explore/the-climats-of-chablis-micro-terroirs/the-climats-of-chablis-micro-terroirs%2C3511%2C18480.html"
  ],
  "bouz": [
    "Bouzeron · Aligoté",
    "https://www.bourgogne-wines.com/wine-and-terroir/bourgogne-and-its-appellations/bouzeron%2C2458%2C9253.html?args=Y29tcF9pZD0yMjc4JmFjdGlvbj12aWV3RmljaGUmaWQ9MjU4Jnw%3D"
  ],
  "mac": [
    "Pouilly-Fuissé · Climats",
    "https://www.bourgogne-wines.com/wine-and-terroir/bourgogne-and-its-appellations/pouilly-fuisse%2C2458%2C9253.html?args=Y29tcF9pZD0yMjc4JmFjdGlvbj12aWV3RmljaGUmaWQ9MzcxJnw%3D"
  ],
  "mac24": [
    "Mâconnais · 2024 change (PDF)",
    "https://www.bourgogne-wines.com/press/gallery_files/site/289/1910/78880.pdf"
  ],
  "jadot": [
    "Jadot · Genevrières",
    "https://www.louisjadot.com/vins/1733-meursault-genevrieres"
  ],
  "michel": [
    "Louis Michel · Cellar",
    "https://www.louismicheletfils.com/en"
  ],
  "cms94": [
    "CMS-A · Tasting wines (PDF)",
    "https://www.mastersommeliers.org/wp-content/uploads/2023/12/Certified-Sommelier-Level-Wines.pdf"
  ],
  "nuit": [
    "Nuits-Saint-Georges · Sites (PDF)",
    "https://www.bourgogne-wines.com/wine-and-terroir/bourgogne-and-its-appellations/gallery_files/site/321/402/79294/79796.pdf"
  ],
  "beaune": [
    "Beaune · Sites",
    "https://www.bourgogne-wines.com/wine-and-terroir/bourgogne-and-its-appellations/beaune%2C2458%2C9253.html?args=Y29tcF9pZD0yMjc4JmFjdGlvbj12aWV3RmljaGUmaWQ9MjE4Jnw%3D"
  ],
  "wine94": [
    "Brennan’s · Bottle list",
    "https://www.brennansneworleans.com/menus/wine-menu/"
  ],
  "vosgc": [
    "Vosne · Six Grand Crus (PDF)",
    "https://www.bourgogne-wines.com/wine-and-terroir/bourgogne-and-its-appellations/gallery_files/site/321/402/57644/57709.pdf"
  ],
  "beze": [
    "Clos de Bèze · Winebow (PDF)",
    "https://winebow-files.s3.amazonaws.com/public/vintage/techsheets/606552_Domaine-Pierre-Gelin_Domaine-Pierre-Gelin-Chambertin-Clos-de-Bze_2020.pdf?VersionId=s4Gf2NM3VvlM75LkNmfPgX_RO9hjNtLg"
  ]
});
(function(){
  if (typeof LEVELS==='undefined') return;
  var byId={};
  Object.keys(LEVELS).forEach(function(k){
    LEVELS[k].bank.forEach(function(q){ if(q.cat==='Burgundy') byId[q.id]=q; });
  });
  function revise(id,source,update){
    var q=byId[id];
    if (!q) return;
    Object.assign(q,update);
    V94.refs[id]=source.split(' ');
    V94.changed.push(id);
  }
  function roster(id,src,stem,items,why,need){
    revise(id,src,{q:stem+' Separate the names with commas.',list:1,items:items,need:need || items.length,
      ans:items.map(function(t){return t.split(' (')[0];}).join(', '),accept:[],exp:why});
    if (typeof v93Sets!=='undefined' && byId[id]) v93Sets.push(items.join('|'));
  }

  revise('i-w6yl26vz','cort',{q:'Which principal grape would you expect in a red Grand Cru from the Côte d’Or such as Corton?',exp:'Start with Pinot Noir. Check the appellation before claiming absolute varietal purity. Red Corton permits limited mixed plantings.'});
  revise('i-we14zsk5','bivb',{q:'How many steps are in the usual Burgundy teaching ladder if Premier Cru is counted separately?',exp:'Regional, Village, Premier Cru, Grand Cru. The trade body counts 7 regional, 44 village and 33 Grand Cru AOCs. Premier Cru is a distinction within village appellations, so there is no fourth group to add to 84.'});
  revise('i-b04tol5b','bivb mon',{exp:'Montrachet can stand as the appellation by itself. Puligny-Montrachet is a village appellation. A famous name after a hyphen does not confer Grand Cru status.'});
  revise('i-qoftzsq1','meur bivb',{q:'Which label describes a Burgundy Premier Cru, even if the producer omits the individual site?',opts:['Bourgogne alone','A vineyard name alone','A producer name alone','Village appellation with Premier Cru or 1er Cru'],exp:'Meursault Premier Cru can stand alone. Genevrières supplies more precise origin when named. Look for the rank as well as the place.'});
  revise('i-0yolw398','bivb meur',{exp:'A climat has a name, boundaries and a history of cultivation. It can have multiple owners. Read the producer as well as the site when comparing two bottles of Genevrières.'});
  revise('i-vnxww4mc','meur',{exp:'Meursault has Premier Cru sites including Charmes, Genevrières and Perrières. The commune also makes some red wine. Always check the colour before recommending it.'});
  revise('i-e66o3lwg','pomm vol',{exp:'A useful starting comparison is firmer grip in Pommard and a more delicate texture in Volnay. A mature Pommard can soften considerably. Ask about the bottle in service before promising a tannic wine.'});
  revise('i-4ciezjym','cort charl',{exp:'Corton also permits white wine. Corton-Charlemagne is a separate white Grand Cru. Check colour and the exact appellation before naming a grape.'});
  revise('i-kvlxi3jw','mon',{q:'Which commune contains all of Criots-Bâtard-Montrachet?',opts:['Volnay','Meursault','Chassagne-Montrachet','Puligny-Montrachet'],exp:'Criots belongs to Chassagne. Chevalier and Bienvenues belong to Puligny. Both villages share Montrachet and Bâtard-Montrachet.'});
  revise('i-v4vmczqa','chsoil',{q:'Which limestone, often interlayered with marl, is characteristic of Chablis Premier Cru and Grand Cru?',exp:'Kimmeridgian deposits can contain fossil oyster shells. Place this formation on the slope. A saline tasting note cannot identify bedrock.'});
  revise('i-7lctom03','chgc',{exp:'Count seven named climats within one AOC. Reconstruct the list with Blanchot, Bougros, Les Clos, Grenouilles, Preuses, Valmur and Vaudésir.'});
  revise('i-rk1qttwz','cms94 michel',{q:'Which profile best fits a Chablis Chardonnay chosen for the CMS-A Certified tasting list?',exp:'Choose village or Premier Cru without new oak for this exercise. Individual growers may use steel or older barrels. The exam selection rule does not prohibit new oak across the appellation.'});
  revise('i-zoorb11y','chsoil',{q:'Which site is particularly associated with Petit Chablis?',opts:['Sweet fruit dried on mats','A slope reserved for Aligoté','A cellar specialising in oak','Higher ground often on Portlandian limestone'],exp:'Many sites sit on higher slopes and plateaux on younger Portlandian, or Tithonian, formations. The pattern is useful for map study and cannot identify an individual glass.'});

  revise('c-agkw1ym9','meur',{exp:'If the sites all qualify and the wine meets the requirements, the producer can retain Meursault Premier Cru. Blending several sites gives no right to name one as the origin of the entire blend.'});
  revise('c-pxs19dyd','bivb chgc',{q:'How many Grand Cru AOCs does the Bourgogne trade body count, treating Chablis Grand Cru as a single appellation?',exp:'Count 32 in the Côte d’Or and one in Chablis. The seven Chablis Grand Cru climats are contained in that single AOC.'});
  revise('c-5t5lcoh0','meur',{q:'Meursault Les Tillets has a site name but no Premier Cru wording. Which term describes this named locality without implying an upgrade?',opts:['A lieu-dit','A monopole by definition','A Grand Cru','A Premier Cru by definition'],exp:'The Meursault register lists Les Tillets as a lieu-dit and Genevrières as Premier Cru. Look for the explicit rank on the label before quoting it.'});
  revise('c-d10sq7dm','beze gev',{q:'Which of these Gevrey Grand Crus can also use the shorter appellation Chambertin?',exp:'Chambertin-Clos de Bèze can use Chambertin. Keep both names in a roll call of the nine Gevrey Grand Cru AOCs.'});
  revise('c-m4k47iq7','vol meur',{q:'Which Volnay Premier Cru name takes Pinot Noir grown across the commune line in Meursault?',exp:'Santenots is the bridge. The wine can carry the Volnay name even though the vines are in Meursault. Meursault itself permits red and white.'});
  revise('c-u3xkhtov','cort gev',{q:'Which red Grand Cru permits the site names Les Bressandes, Le Clos du Roi and Les Renardes after its appellation?',exp:'Corton Les Bressandes gives the appellation and then the site. By contrast, Charmes-Chambertin and Chambertin are distinct Grand Cru appellations.'});
  revise('c-qc1jctt5','chclim chgc',{q:'Which bank of the Serein contains every Chablis Grand Cru climat, and where are the Premier Cru sites?',opts:['Left bank, Premier Cru on the right only','Left bank, Premier Cru on both banks','Right bank, Premier Cru on both banks','Right bank, Premier Cru on the left only'],exp:'Place all seven Grand Cru sites on the right. Premier Cru spans 40 climats, 24 left and 16 right. Across both banks, 17 principal names can represent groups of sites. Montmains and Vaillons are both on the left.'});
  revise('c-ok1p7ozd','mac24 mac',{q:'Which two Mâconnais appellations gained their first Premier Cru wines beginning with the 2024 harvest?',exp:'Pouilly-Loché has Les Mûres. Pouilly-Vinzelles added Les Longeays, Les Pétaux and Les Quarts. Both are Chardonnay. Keep separate the Loire names Pouilly-Fumé for Sauvignon Blanc and Pouilly-sur-Loire for Chasselas.'});
  revise('c-3seiuffu','bouz',{q:'In Bouzeron, what local two-word name describes the golden form of Aligoté?',ans:'Aligoté Doré',exp:'Doré describes the golden colour of ripe berries. The village appellation tells you Aligoté. Avoid turning a traditional selection into a separate legal variety or a promise of quality.'});

  roster('a-kpyi8t6m','mon','Name both Grand Crus shared by Puligny-Montrachet and Chassagne-Montrachet.',['Montrachet','Bâtard-Montrachet'],'Both cross the boundary. Place Criots on the Chassagne side and Chevalier and Bienvenues on the Puligny side.');
  roster('a-bg3f0jo1','drc vosgc','Give both Grand Cru monopoles of Domaine de la Romanée-Conti.',['Romanée-Conti','La Tâche'],'Monopole describes a single owner. Richebourg has several producers. The name of the domaine and the name of one monopole happen to coincide.');
  roster('a-62mb28xz','vos','Name any two distinct Premier Cru climats of Vosne-Romanée.',['Au-dessus des Malconsorts','Aux Brûlées','Aux Malconsorts','Aux Reignots (Aux Raignots)','Clos des Réas','Cros Parantoux','En Orveaux','La Croix Rameau','Les Beaux Monts (Les Beaumonts)','Les Chaumes','Les Gaudichots','Les Petits Monts','Les Rouges','Les Suchots'],'Use the official Premier Cru list. Strong demand for a wine such as Cros Parantoux does not change its rank.',2);
  roster('a-jecxigqb','charl','Name all three communes of Corton-Charlemagne.',['Aloxe-Corton (Aloxe)','Pernand-Vergelesses (Pernand)','Ladoix-Serrigny (Ladoix)'],'Anchor Le Charlemagne in Aloxe-Corton and En Charlemagne in Pernand-Vergelesses. Add Ladoix-Serrigny to complete the hill.');
  revise('a-0jbek27m','cort',{q:'For red Corton, give the rendement then the rendement butoir in hl/ha. Enter two numbers in that order.',ex:1,accept:['42 49','42 and 49','42 hl/ha 49 hl/ha','42 49 hl/ha','42 and 49 hl/ha'],ans:'42, 49',exp:'Chapter I, section VIII gives 42 hl/ha and the ceiling of 49 for red. The white figures are 48 and 54. Always specify appellation and colour when citing a yield.'});
  revise('a-563hnfr3','pomm',{q:'Which pair contains two named Pommard Premier Cru climats?',opts:['Les Rugiens Bas and Les Grands Épenots','Clos des Mouches and Les Grèves','Les Amoureuses and Les Charmes','Perrières and Genevrières'],exp:'Courcel’s Les Grands Épenots is a Premier Cru. Grand in the site name adds no rank. Les Petits Épenots and Clos des Epeneaux are distinct sites.'});
  revise('a-6rgrc7n0','cort',{q:'In a red Corton parcel, what is the combined limit on interplanted Chardonnay, Pinot Blanc and Pinot Gris vines?',exp:'Section V sets a combined 15% of plants per parcel. Section IX calls for vinifying the grapes together. This gives no permission to add 15% finished Chardonnay to Pinot Noir.'});
  roster('m-efo2as8e','vosgc','Recite all six Grand Crus in the commune of Vosne-Romanée.',['Romanée-Conti','La Tâche','Richebourg','Romanée-Saint-Vivant','La Romanée','La Grande Rue'],'Separate the village appellation area from the commune. Échezeaux and Grands Échezeaux lie in Flagey-Échezeaux.');
  roster('m-o0uj0uoy','gev','Name all nine Gevrey-Chambertin Grand Cru appellations in full.',['Chambertin','Chambertin-Clos de Bèze (Clos de Bèze)','Chapelle-Chambertin','Charmes-Chambertin','Griotte-Chambertin','Latricières-Chambertin','Mazis-Chambertin','Mazoyères-Chambertin','Ruchottes-Chambertin'],'Keep Chambertin separate from Chambertin-Clos de Bèze. A permitted alternative label does not remove the original appellation from the list.');
  revise('m-h6gxgouz','mac mac24',{q:'Which Mâconnais appellation gained 22 Premier Cru climats in 2020, four years before its two Pouilly neighbours?',ex:1,accept:['pouilly fuisse','pouilly fuisse 22 premiers crus'],ans:'Pouilly-Fuissé',exp:'2020 was the first eligible harvest. In 2024 Pouilly-Loché added one climat and Pouilly-Vinzelles three. Check both the site and the vintage when reading an older bottle.'});
})();

/* Build each comparison only if the relevant records still exist in the
   active list. Prices follow the stored record, including personal edits. */
function v94Cases(){
  var house=v73House(), wines={}, cards=[];
  if (house) v73Wines(house).forEach(function(w){ wines[w.id]=w; });
  function wine(id,pattern,glass){
    var w=wines['w-'+id];
    if (!w || !pattern.test(w.name)) return null;
    var price=Number(String((glass?w.glass:w.bottle)||'').replace(/^\$/,'').replace(/,/g,''));
    return isFinite(price) && price>0 ? {id:id,w:w,price:price} : null;
  }
  function price(x,n){return v92Cash(x.price*(n||1));}
  function add(title,q,a,why,keys,pour,bottles){
    var links=(bottles||[]).map(function(pair){
      return v91Btn(pair[0],function(){v32OpenWine(pair[1].w.id);});
    });
    if(!links.length && !pour) links.push(v91Btn('Burgundy map',function(){v91Go('region','burgundy');}));
    cards.push({title:title,q:q,a:a,why:why,refs:keys.split(' '),links:links,
      pour:pour && v92Cases().some(function(c){return c.id===pour.id;}) ? pour.id : ''});
  }
  var martin=wine('y0ihoyc7',/Damien Martin.*2023/,true), courcel=wine('3yc5tjh0',/Courcel.*Pommard.*2007/,true),
      jadot=wine('vd2rxnay',/Jadot.*Genevrières.*2007/,true), half=wine('31o8mfmw',/Michel.*Montmains.*2023.*375/),
      village=wine('o5v4lzkc',/Michel Chablis 2023/), droin=wine('3dewjxlz',/Droin.*Vaillons.*2023/),
      tillets=wine('o0rowlb6',/Dupont-Fahn.*Tillets.*2022/), gouges=wine('64x4h6hs',/Gouges.*Pruliers.*2016/),
      drouhin=wine('c1zkvrly',/Drouhin.*Mouches.*2015/);
  if(martin && courcel && courcel.price>martin.price){
    add('Two reds, one budget','“Two red Burgundies by the glass with the tartare. Our ceiling is '+price(martin,2)+' before tax and tip. What would you pour, and why?”',
      '“I’d suggest the 2023 Damien Martin Bourgogne Pinot Noir. Its red fruit and gentle grip leave room for the beef and pepper. Two glasses at '+price(martin)+' each come to '+price(martin,2)+'. Shall I bring them?”',
      'Dijon, caper and hot sauce can dominate a delicate wine. Ask how much intensity they enjoy. Two glasses of the 2007 Courcel would cost '+price(courcel,2)+'. Confirm current availability and prices before committing.','glass',martin);
    add('A misleading word','“Grands Épenots sounds like Grand Cru. Is that why it costs more? Could we just taste one glass?”',
      '“Les Grands Épenots is the vineyard. Its rank is Premier Cru in Pommard. We have the 2007 Domaine de Courcel by Coravin at '+price(courcel)+' a glass. Let me check the condition of that pour for you.”',
      'Locate Pommard in the Côte de Beaune. Price can reflect producer, site and maturity. Ask whether the guest wants savoury development or fresh fruit. One glass of each Pinot would total '+v92Cash(martin.price+courcel.price)+' before tax and tip.','pomm glass',courcel);
  }
  if(jadot){
    add('A mature white at the pass','Gulf Fish Amandine is coming. A guest wants one mature white Burgundy. Quote the pour, connect it to two ingredients and handle a glass that smells tired.',
      '“I’d suggest Louis Jadot’s 2007 Meursault Premier Cru Genevrières at '+price(jadot)+'. I’m looking for texture with the Marcona almond crumble and enough freshness for the preserved lemon butter. Let me check how the wine is showing.”',
      'Assess the sample under house procedure. Nutty development alone need not signal a fault. If the fruit seems gone and the finish flat, pause service and involve the wine lead. Confirm any replacement and price with the guest. Coravin describes the service system, never a guarantee of condition.','meur glass',jadot);
  }
  if(half && village){
    add('The half-bottle calculation','“We only want a little wine with oysters. Compare the two Louis Michel Chablis options, including the cost of the same volume.”',
      '“The 2023 Montmains Premier Cru is a half-bottle at '+price(half)+'. The 2023 village Chablis is a full bottle at '+price(village)+'. Would you like the smaller amount or a bottle to carry into your next course?”',
      'Two 375 ml halves of Montmains would cost '+price(half,2)+' for 750 ml. Confirm the format aloud. Louis Michel vinifies in stainless steel. A fresh, citrus-led style can complement brine. Check the oyster preparation before making the final choice.','wine94 michel chclim',null,[['Montmains',half],['Village Chablis',village]]);
  }
  if(droin && tillets){
    add('Two named white sites','“I see Vaillons at '+price(droin)+' and Les Tillets at '+price(tillets)+'. Are both Premier Cru? I like a bright white with lemon.”',
      '“I’d start with Jean-Paul & Benoît Droin’s 2023 Chablis Premier Cru Vaillons. Raymond Dupont-Fahn’s 2022 Les Tillets is a named village Meursault. Both are Chardonnay. How do you feel about oak?”',
      'Vaillons lies on the left bank of the Serein. Les Tillets appears among Meursault’s lieux-dits. A site name and a price cannot establish the rank or tell you the barrel regime. Check the vintage sheet if oak is a deciding factor.','meur chclim wine94',null,[['Vaillons',droin],['Les Tillets',tillets]]);
  }
  if(gouges && drouhin){
    add('Two slopes, two producers','“We like a firmer Pinot with lamb. Compare Les Pruliers and Clos des Mouches. Can you explain the difference without ranking the vintages?”',
      '“I’d look first at Henri Gouges Les Pruliers 2016, a Nuits-Saint-Georges Premier Cru at '+price(gouges)+'. For a more perfumed option, I’d consider Joseph Drouhin’s 2015 Beaune Premier Cru Clos des Mouches red at '+price(drouhin)+'. I’ll check how each is showing.”',
      'North to south, place Nuits-Saint-Georges in the Côte de Nuits and Beaune in the Côte de Beaune. Both selections are Pinot Noir. Specify red when ordering Clos des Mouches. Treat grip and perfume as expectations to verify.','nuit beaune wine94',null,[['Les Pruliers',gouges],['Clos des Mouches',drouhin]]);
  }
  add('Blind white · defend the call','Two dry Chardonnays. A shows tart apple, lemon, high acidity and no clear new oak. B shows yellow apple, toast, more weight and a long finish. Set up a Certified comparison, then name one reason your call could fail.',
    'Start A with village or Premier Cru Chablis without new oak. For B, test a new-oak Côte de Beaune Chardonnay against a new-oak Mâconnais example. Use body, fruit ripeness, acidity and oak together. A single toast note cannot locate a vineyard.',
    'The CMS-A list describes practice selections. Louis Michel describes steel vinification. Jadot’s Genevrières sheet describes fermentation in barrel with a third new and fine-lees ageing. That current description cannot establish the precise treatment of the 2007. Choose comparable ages for the flight.','cms94 michel jadot');
  add('Blind red · choose the flight','A dry, pale ruby wine has tart cherry, dried rose, fine tannin, lifted acidity and a savoury finish. Make a provisional call, defend an alternative, then pick a suitable French training bottle.',
    'Pinot Noir from the Côte d’Or is plausible. Test Gamay as an alternative. Look for the shape of the tannin, the fruit profile and signs of whole-bunch fermentation. Neither pale colour nor a floral nose is decisive.',
    'For the CMS-A French Pinot Noir exercise choose village or Premier Cru Côte d’Or. A representative Pommard fits the origin and rank. A regional Bourgogne falls outside that brief. A mature 2007 can be valuable for service practice but age can obscure the comparison.','cms94 pomm');
  add('Read the map from memory','Without looking, place the seven Chablis Grand Cru climats on one bank of the Serein. Then place Montmains and Vaillons. What does the number 17 count?',
    'The right bank holds Blanchot, Bougros, Les Clos, Grenouilles, Preuses, Valmur and Vaudésir. Both Montmains and Vaillons are Premier Cru on the left bank.',
    'There are 40 Premier Cru climats including 17 principal names. Practise tracing the river before naming sites. Kimmeridgian limestone and marl are common on these slopes. Do not infer a soil type from a salty impression alone.','chgc chclim chsoil');
  add('The vintage on the label','A buyer offers Pouilly-Loché Les Mûres Premier Cru 2023 and Pouilly-Vinzelles Les Quarts Premier Cru 2024. Which label needs checking? Explain the timeline.',
    'Question the 2023 Premier Cru claim. Les Mûres in Pouilly-Loché and Les Quarts in Pouilly-Vinzelles first qualified from the 2024 vintage. Verify the bottle before listing it.',
    'Pouilly-Fuissé had 22 Premier Cru climats from 2020. Four years later Pouilly-Loché gained Les Mûres, and Pouilly-Vinzelles gained Les Longeays, Les Pétaux and Les Quarts. All three appellations are in the Mâconnais.','mac mac24');
  add('Examiner · precision under pressure','“A red Corton can always be topped up with 15% white wine. Its maximum yield is 35 hl/ha.” Correct both statements and give the white comparison.',
    'Pinot Noir is principal. Chardonnay, Pinot Blanc and Pinot Gris together can account for up to 15% of plants within a mixed parcel. The grapes are vinified together. For red Corton the specified yield is 42 hl/ha and the ceiling is 49.',
    'See chapter I, sections V, VIII and IX. White Corton is 48 hl/ha with a ceiling of 54. Keep vine counts, cellar practice and vineyard yield separate.','cort');
  return cards;
}
