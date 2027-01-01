/* Loire Valley. Keep existing question IDs and saved study history. */
var V97={refs:{},changed:[],sets:[]};
Object.assign(V93.sources,{
  "cms97": [
    "CMS-A · Certified tasting wines",
    "https://www.mastersommeliers.org/wp-content/uploads/2023/12/Certified-Sommelier-Level-Wines.pdf"
  ],
  "dinner97": [
    "Brennan’s · Dinner",
    "https://www.brennansneworleans.com/dinner"
  ],
  "lunch97": [
    "Brennan’s · Breakfast & lunch",
    "https://www.brennansneworleans.com/menus/breakfast-and-lunch/"
  ],
  "vou97": [
    "Vouvray · 2026 specification",
    "https://info.agriculture.gouv.fr/boagri/document_administratif-079e3681-3257-4f26-9761-9ffbb0e3edef/telechargement"
  ],
  "mont97": [
    "Montlouis-sur-Loire · Specification",
    "https://info.agriculture.gouv.fr/boagri/document_administratif-03edf6c6-06f8-453c-a9cf-50a775f47846/telechargement"
  ],
  "po97": [
    "Montlouis · Pétillant Originel",
    "https://www.vinsmontlouissurloire.fr/about/nosvins/le-petillant-originel/"
  ],
  "huet97": [
    "Huet · Vineyard guide",
    "https://www.rarewineco.com/producer/huet-vouvray/"
  ],
  "msc97": [
    "Muscadet Sèvre et Maine · Specification",
    "https://info.agriculture.gouv.fr/boagri/document_administratif-55d03fa0-d4a5-4687-81e0-55c6353e73e2/telechargement"
  ],
  "cru97": [
    "Muscadet · First crus",
    "https://www.muscadet.fr/2019/02/04/crus-communaux-pepites-muscadet/"
  ],
  "pep97": [
    "Pépière · Terroirs",
    "https://www.domainedelapepiere.com/carte-des-terroirs/"
  ],
  "ecu97": [
    "Écu · Orthogneiss",
    "https://www.domaine-ecu.com/portfolio/cuvee%2Cvignoble-de-lecu/orthogneiss/"
  ],
  "san97": [
    "Centre-Loire · Sancerre",
    "https://www.vins-centre-loire.com/en/les-vins-de-sancerre/"
  ],
  "pou97": [
    "Centre-Loire · The two Pouillys",
    "https://www.vins-centre-loire.com/en/les-vins-de-pouilly-fume-et-pouilly-sur-loire/"
  ],
  "fui97": [
    "Burgundy · Pouilly-Fuissé",
    "https://www.bourgogne-wines.com/wine-and-terroir/bourgogne-and-its-appellations/pouilly-fuisse%2C2458%2C9253.html?args=Y29tcF9pZD0yMjc4JmFjdGlvbj12aWV3RmljaGUmaWQ9MzcxJnw%3D"
  ],
  "cot97": [
    "Chavignol · Les Monts Damnés",
    "https://www.sancerre-lesimple.com/nos-vins-de-sancerre/sancerre-blanc-monts-damnes/"
  ],
  "qui97": [
    "Centre-Loire · Quincy",
    "https://www.vins-centre-loire.com/en/les-vins-de-quincy/"
  ],
  "reu97": [
    "Centre-Loire · Reuilly",
    "https://www.vins-centre-loire.com/en/les-vins-de-reuilly/"
  ],
  "sav97": [
    "Savennières · Specification",
    "https://info.agriculture.gouv.fr/boagri/document_administratif-b6b7eb17-5cdf-4903-b920-dfe17c062148/telechargement"
  ],
  "jol97": [
    "Coulée de Serrant · Specification",
    "https://info.agriculture.gouv.fr/gedei/site/bo-agri/document_administratif-9477ede0-2d47-454b-8ab6-d04804c978e1/telechargement"
  ],
  "lay97": [
    "Coteaux du Layon · Specification",
    "https://info.agriculture.gouv.fr/boagri/document_administratif-6745d925-3778-4b74-9547-2b25eda35ed5/telechargement"
  ],
  "qua97": [
    "Quarts de Chaume · Specification",
    "https://info.agriculture.gouv.fr/boagri/document_administratif-f1846582-d0b3-45b0-89bc-e063ecf4008c/telechargement"
  ],
  "bon97": [
    "Bonnezeaux · Specification",
    "https://info.agriculture.gouv.fr/boagri/document_administratif-0907f990-4a72-4a49-8594-850cda4db1fe/telechargement"
  ],
  "chi97": [
    "Chinon · Terroir",
    "https://www.chinon.com/decouvrez-appellation/le-terroir-et-les-hommes/"
  ],
  "jog97": [
    "Joguet · Clos de la Dioterie",
    "https://www.charlesjoguet.com/collections/clos-de-la-dioterie"
  ],
  "bou97": [
    "Bourgueil · Specification",
    "https://info.agriculture.gouv.fr/boagri/document_administratif-d9333665-1636-44f0-9cca-543837fcd848/telechargement"
  ],
  "sau97": [
    "Saumur-Champigny · Specification",
    "https://info.agriculture.gouv.fr/gedei/site/bo-agri/document_administratif-55cef068-39e1-4df2-bf73-61d4fbc63ff2/telechargement"
  ],
  "clo97": [
    "Clos Rougeard · Wines",
    "https://www.clos-rougeard.com/"
  ],
  "cre97": [
    "Crémant de Loire",
    "https://info.agriculture.gouv.fr/boagri/document_administratif-d4e2eeda-0f7e-4ca7-a67b-f23907079980/telechargement"
  ],
  "anj97": [
    "Anjou · Rosé specifications",
    "https://info.agriculture.gouv.fr/boagri/document_administratif-e44f4049-fd48-42ec-bf72-a61a4cbe7c1f/telechargement"
  ],
  "roc97": [
    "Savennières Roche aux Moines · Specification",
    "https://info.agriculture.gouv.fr/boagri/document_administratif-70af0d37-a07e-4a6f-b4c4-dd8f69b4f286/telechargement"
  ],
  "igp97": [
    "Val de Loire · IGP specification",
    "https://info.agriculture.gouv.fr/boagri/document_administratif-d2e88ee4-e7eb-4c2c-b1d9-d7c981ffb8f7/telechargement"
  ],
  "pouLaw97": [
    "Pouilly · Specification",
    "https://info.agriculture.gouv.fr/boagri/document_administratif-78d2537d-c224-4d0f-9ce7-b90dcb19621c/telechargement"
  ]
});
(function(){
  if (typeof LEVELS==='undefined') return;
  var byId={};
  Object.keys(LEVELS).forEach(function(k){
    LEVELS[k].bank.forEach(function(q){ if(q.cat==='Loire') byId[q.id]=q; });
  });
  function revise(id,source,update){
    var q=byId[id];
    if (!q) return;
    delete q._ls;
    Object.assign(q,update);
    V97.refs[id]=source.split(' ');
    V97.changed.push(id);
  }
  function roster(id,src,stem,items,why,need){
    revise(id,src,{q:stem+' Separate the names with commas.',list:1,items:items,need:need || items.length,
      ans:items.map(function(t){return t.split(' (')[0];}).join(', '),accept:[],exp:why});
    V97.sets.push(items.join('|'));
    if (typeof v93Sets!=='undefined') v93Sets.push(items.join('|'));
  }



  revise('i-p9mqwsft','igp97 glass',{q:'Which regional IGP can a qualifying Loire Sauvignon Blanc carry without a village appellation?',exp:'Val de Loire names a broad origin. On the Brennan’s glass list, present Famille Durand as Val de Loire Sauvignon Blanc. A grape in common with white Sancerre does not establish the same origin.'});
  revise('i-krwbrvet','msc97',{q:'A Muscadet Sèvre et Maine stays on fine fermentation lees through winter and meets the local bottling rules. Which optional label term describes this?',exp:'Sur lie refers to the fine lees left after fermentation. For this appellation check the bottling date and place as well as the time on lees.'});
  revise('i-6p6o87e4','msc97',{q:'A still Muscadet has a soft, yeasty texture and a faint prickle. Which cellar practice best fits?',exp:'Lees contact can build texture. Gentle handling can retain a little dissolved carbon dioxide from fermentation. The prickle alone cannot establish a second fermentation.'});
  revise('i-atwbgllu','msc97',{q:'Why would a current Clisson release omit the Muscadet Sèvre et Maine sur lie mention despite extended lees ageing?',exp:'Clisson stays on fine lees through at least 1 October of the second year after harvest. The sur lie bottling window closes on 30 June of that year. Distinguish the work in the cellar from permission to print the term.'});
  revise('i-4s4odbrs','sav97',{q:'Which appellation southwest of Angers on the right bank of the Loire is associated with structured, often dry Chenin on schist?',exp:'Savennières is a strong starting point for a dry Chenin request. Check the bottle because the appellation also allows sweeter styles.'});
  revise('i-wlr32ewk','jol97 sav97',{q:'Which of these names on the Savennières hillside has its own Chenin Blanc appellation associated with the Joly family?',exp:'Coulée de Serrant has its own specification. Savennières Roche aux Moines is another separate appellation in this small area.'});
  revise('i-s2h630ou','sau97 clo97',{q:'Which red appellation east of Saumur gives us Clos Rougeard’s Les Poyeux?',exp:'Saumur-Champigny has Cabernet Franc as its principal grape. Cabernet Sauvignon and Pineau d’Aunis are permitted accessories. Verify the producer’s blend before saying varietal.'});
  revise('i-euo5w0de','lay97',{q:'What style of wine can develop on the Layon when autumn mist alternates with dry afternoons and noble rot concentrates the fruit?',exp:'Chenin Blanc holds acidity as the berries lose water. Growers can also pick concentrated fruit dried on the vine. The sweetness alone cannot prove botrytis.'});
  revise('i-o043zimp','qua97 lay97',{q:'Which sweet Chenin appellation in the Layon valley carries the Grand Cru designation?',exp:'Quarts de Chaume Grand Cru has its own rules. Coteaux du Layon Premier Cru Chaume is a different label. Ask for the full wording when checking a cellar request.'});
  revise('i-f6dz6mzc','lay97',{exp:'Passerillage concentrates grapes by water loss on the vine. Botrytis can also concentrate fruit. Both routes are possible in Coteaux du Layon.'});
  revise('i-jtr7hoit','vou97',{q:'Which appellation on the right bank east of Tours produces still Chenin in a range of sweetness levels as well as sparkling wines?',exp:'Vouvray centres on Chenin Blanc. Orbois is an allowed accessory. Begin with still or sparkling, then ask how dry the guest likes the wine.'});
  revise('i-o7y4r5pj','mont97 vou97',{exp:'Montlouis-sur-Loire requires Chenin Blanc. Face downstream with Montlouis on your left and Vouvray on your right. Both make still and sparkling wines.'});
  revise('i-kc7j7b6f','huet97 cms97',{q:'A guest asks for still Huet Vouvray with a little sweetness between sec and moelleux. Which label term fits?',exp:'Demi-sec is the off-dry cue on these still wines. Chenin’s pronounced acidity can soften the impression of sugar. In a blind answer give both observations.'});
  revise('i-80aduob2','vou97 cre97',{q:'Which label names fully sparkling wine from a specific Chenin appellation east of Tours?',exp:'Vouvray mousseux is the more emphatically sparkling style. Crémant de Loire has its own geographic and production rules.'});
  revise('i-drywdebv','vou97 mont97',{exp:'Pétillant is the gentler fizz. Mousseux has higher pressure. Neither word alone tells you how sweet the wine tastes.'});
  revise('i-g0hu1dnf','chi97',{exp:'Sand and gravel by the Vienne often give a supple Chinon. Clay over tuffeau can support firmer Cabernet Franc. Check ripeness, extraction and bottle age before predicting the tannin.'});
  revise('i-b1hnx443','cms97 chi97',{q:'A dry red shows tart raspberry, violet, a leafy note, fresh acidity and a fine but distinct tannin grip. Which candidate best explains the combination?',exp:'Cabernet Franc is the leading call. Compare Pinot Noir from Sancerre on tannin and herbal character. Test the whole pattern before naming Chinon or Bourgueil as an example.'});
  revise('i-a6azdadk','san97',{q:'Which term names the flint-rich ground found in eastern Sancerre?',exp:'Silex means flint. A smoky smell cannot identify a soil, riverbank or producer by itself.'});
  revise('i-il4a3l5v','san97',{exp:'Pinot Noir supplies both Sancerre rouge and rosé. When someone asks for Sancerre, confirm colour before reaching for a bottle. The white is Sauvignon Blanc.'});
  revise('i-t4wytv9u','pouLaw97 fui97',{q:'Which Pouilly appellation specifies Chasselas?',exp:'Pouilly-sur-Loire is Chasselas. Pouilly-Fumé is Sauvignon Blanc. Cross to Burgundy for Pouilly-Fuissé and Chardonnay.'});
  revise('i-dk40j28o','qui97',{exp:'Quincy makes white Sauvignon Blanc. Think of the Cher terraces as another source for a guest who likes white Sancerre. Check availability and price.'});
  revise('i-afxhghab','reu97',{exp:'Reuilly makes a pale Pinot Gris rosé alongside white Sauvignon Blanc and red Pinot Noir. Do not extrapolate the rosé grape from Sancerre.'});
  revise('c-uw7cv5tw','cru97 msc97',{q:'Which three Muscadet Sèvre et Maine crus were recognised together in 2011?',exp:'Clisson, Gorges and Le Pallet came first. Learn the recognition date separately from the current fine-lees requirements.'});
  revise('c-lib50odg','lay97 qua97',{q:'Which geographic name follows Coteaux du Layon Premier Cru on a sweet Chenin label?',exp:'Chaume completes the name. Quarts de Chaume Grand Cru is a separate appellation. You cannot infer which wine is sweeter from the rank alone.'});
  revise('c-3s7x2muv','sav97',{exp:'Savennières is frequently dry. The specification also provides for demi-sec, moelleux and doux. Look at the designation and check the producer’s sheet for the vintage.'});
  revise('c-b12aptls','vou97 mont97',{q:'Which accessory variety does Vouvray allow alongside Chenin Blanc, while Montlouis-sur-Loire specifies Chenin alone?',exp:'Orbois, also called Menu Pineau. The Vouvray limit of 5% applies to plantings. At blending, Chenin must be the sole or majority variety.'});
  revise('c-0gttjyr0','po97 mont97',{q:'Which Montlouis term describes a single fermentation completed in bottle with mandatory disgorgement?',ans:'Pétillant Originel',exp:'The growers specify at least nine months sur lattes, with bottles lying horizontally, then disgorgement to expel sediment. One fermentation can still yield a clear wine.'});
  revise('c-7ct0z3wh','bou97 sau97',{q:'Which accessory grape may accompany Cabernet Franc in both Bourgueil and Saumur-Champigny?',exp:'Cabernet Sauvignon is possible in both. Saumur-Champigny also permits Pineau d’Aunis. Check the individual cuvée for the actual blend.'});
  revise('c-bnus3f15','san97 pou97',{exp:'Look downstream, roughly north here. West is your left, the Sancerre side. Pouilly-Fumé lies east on your right. Both banks grow Sauvignon Blanc.'});
  revise('c-qf3j1ram','san97 pouLaw97',{exp:'Offer Sancerre rouge for Pinot Noir. Pouilly-Fumé is white Sauvignon Blanc and Pouilly-sur-Loire is white Chasselas.'});
  revise('c-x6zir0qk','cot97 san97',{ans:'Les Monts Damnés',exp:'Les Monts Damnés is a steep vineyard above Chavignol in Sancerre. Read the producer and vintage separately from the vineyard name.'});
  revise('c-1edepba4','san97',{q:'In Sancerre, what is the local name for the stony limestone soils, distinct from silex and terres blanches?',exp:'Caillottes are limestone stones. Stoniness alone is an incomplete clue because silex is also stony. Name the rock first.'});
  roster('c-p0bz578h','qui97 reu97','Name the Centre-Loire pair on the Cher and Arnon terraces, one white only and one also known for a Pinot Gris rosé.',['Quincy','Reuilly'],'Both make Sauvignon Blanc. Reuilly also makes red Pinot Noir and pale Pinot Gris rosé.');
  revise('a-eccymj76','huet97 cms97',{q:'On still Huet Vouvray, which French sweetness term sits between sec and moelleux?',ans:'Demi-sec',accept:['demi sec','demi-sec','demisec'],ex:1,exp:'Sec is dry, demi-sec off-dry and moelleux sweet. Le Mont names the site. Pick the style separately each vintage.'});
  revise('a-8q0bp0m1','roc97 jol97',{q:'Alongside Coulée de Serrant, which separate appellation on this hillside has a name ending in Moines?',ans:'Savennières Roche aux Moines',accept:['roche aux moines','la roche aux moines','savennieres roche aux moines'],ex:1,exp:'Savennières Roche aux Moines has its own specification. Calling it a Burgundy-style grand cru would imply a classification that does not apply here.'});
  revise('a-yj5nor7h','qua97 lay97',{q:'What two-word cru designation distinguishes Quarts de Chaume from Coteaux du Layon Premier Cru Chaume?',ans:'Grand Cru',accept:['grand cru'],ex:1,exp:'Read Quarts de Chaume Grand Cru as an appellation in its own right. Both wines are sweet Chenin from the Layon area.'});
  revise('a-sgpisog5','cot97 san97',{q:'Which hamlet of Sancerre lies below Les Monts Damnés?',ans:'Chavignol',ex:1,exp:'Chavignol is the hamlet and Les Monts Damnés is a vineyard. Check which of these names, the appellation and the producer appear on the label.'});
  roster('a-hn8p12mt','san97','Give the three traditional French soil names of Sancerre.',['Terres blanches','Caillottes','Silex'],'Map them to clay and Kimmeridgian marl, stony limestone and flint respectively. Blind, describe what you smell before proposing a site.');
  revise('a-1b9ioqc4','cre97 vou97',{q:'Name the multi-zone Loire Crémant appellation made by a second fermentation in bottle.',ans:'Crémant de Loire',accept:['cremant de loire'],ex:1,exp:'Crémant de Loire includes areas around Saumur and Tours. A Vouvray mousseux carries its own appellation even when the cellar method is similar.'});
  revise('a-4e9yyrtb','msc97',{q:'For a hypothetical Clisson 2026 under current Muscadet Sèvre et Maine rules, through which date at minimum must fine-lees ageing continue?',opts:['1 March 2027','30 June 2028','1 October 2028','1 October 2029'],exp:'Count to 1 October of the second year following harvest. The wine is still on fine lees at packaging. 30 June 2028 closes the separate sur lie bottling window.'});
  revise('a-wd0bsvpl','jog97 chi97',{q:'Who bottles Clos de la Dioterie in Chinon?',ans:'Charles Joguet',accept:['charles joguet','joguet','domaine charles joguet'],ex:1,exp:'Associate the site with Charles Joguet and Cabernet Franc. For Clos Rougeard’s Le Bourg move west to Saumur-Champigny.'});
  revise('a-mwyorjzw','lay97',{q:'Which sweet Chenin appellation can add the words Premier Cru Chaume? Give the base appellation.',ans:'Coteaux du Layon',accept:['coteaux du layon'],ex:1,exp:'Selective picking in successive passes lets the grower bring in concentrated fruit. Passerillage and noble rot offer different paths to concentration.'});
  revise('a-emzvqq1u','pou97 san97',{q:'Which French term for flint occurs in descriptions of both Pouilly-Fumé and Sancerre?',ans:'Silex',ex:1,exp:'Both appellations have varied soils. In a blind Sauvignon Blanc, a smoky note by itself cannot tell you which bank you are on.'});
  revise('a-25ljssi9','jol97',{q:'Which small Chenin appellation on the Savennières hillside is associated with the Joly family?',ans:'Coulée de Serrant',accept:['coulee de serrant','la coulee de serrant','savennieres coulee de serrant'],ex:1,exp:'Read the label as a place name. Coulée de Serrant is the small appellation associated with the Joly family.'});
  revise('a-qyluccep','pouLaw97 pou97',{ans:'Chasselas',accept:['chasselas','chasselas b','100% chasselas','chasselas only'],ex:1,exp:'Read section V of the specification. Pouilly-sur-Loire calls for Chasselas and Pouilly-Fumé for Sauvignon Blanc. A shared village does not imply a shared blend.'});
  revise('a-steh6v5s','reu97 qui97',{q:'Which neighbour of Quincy makes pale Pinot Gris rosé, red Pinot Noir and white Sauvignon Blanc?',ans:'Reuilly',accept:['reuilly','reuilly aoc'],ex:1,exp:'Quincy is white only. Reuilly gives you all three colours. Ask a rosé drinker if they prefer a delicate or more structured style.'});
  revise('a-30m4yyl6','msc97',{q:'Which set of conditions fits Muscadet Sèvre et Maine sur lie from the 2026 harvest under current rules?',opts:['At least two summers in tank before bottling','On fine lees at local bottling from 1 March 2027 to 30 June 2028, at most one summer in tank or cask','Bottled in January 2027 after monthly lees stirring','Bottle fermentation followed by disgorgement'],exp:'The window runs from 1 March after harvest through 30 June of the following year. The wine must still be on its fine lees at packaging in the permitted area. See section IX.'});
  roster('m-p4lgwdgz','vou97 mont97','Name the two facing Chenin appellations east of Tours that each permit pétillant and mousseux.',['Vouvray','Montlouis-sur-Loire'],'Vouvray lies on the right bank. Montlouis sits between the Loire and Cher. Crémant de Loire is a separate sparkling appellation.');
  roster('m-y6681hhy','huet97','Name the three principal Domaine Huet vineyards that can yield still Vouvray at several sweetness levels.',['Le Haut-Lieu','Le Mont','Clos du Bourg'],'Le Haut-Lieu has deeper clay, Le Mont stonier ground and Clos du Bourg thin soil above limestone. Moelleux Première Trie indicates a first selection of concentrated fruit. It is a style and selection cue, never a fourth site.');
  roster('m-35ce1a7e','clo97 sau97','Name the three Clos Rougeard red cuvées from Saumur-Champigny.',['Le Clos','Les Poyeux','Le Bourg'],'All three are associated with Cabernet Franc. Keep the estate’s white Brézé, made from Chenin Blanc, out of the red flight.');
  revise('m-44f8ebnq','chi97',{q:'Name the porous chalky limestone of the middle Loire that supplied building blocks and left underground cellars.',ans:'Tuffeau',accept:['tuffeau','tuffeau limestone','le tuffeau'],ex:1,exp:'In Chinon, compare clay over tuffeau with lighter alluvial terraces. Below ground, old quarries offer relatively stable conditions for maturing wine.'});
  revise('m-ci32v4uf','po97',{q:'A Montlouis grower has finished the single fermentation for Pétillant Originel. What mandatory cellar operation removes the sediment after at least nine months sur lattes?',ans:'Disgorgement',accept:['disgorgement','degorgement','disgorging','disgorge'],ex:1,exp:'Dégorgement expels the deposit. A single fermentation describes how the bubbles formed, while disgorgement describes how the wine was finished.'});
  roster('m-rx8egs5c','anj97','Name both varieties authorised for Cabernet d’Anjou.',['Cabernet Franc','Cabernet Sauvignon'],'Either Cabernet can contribute. Broader Rosé d’Anjou permits other grapes including Grolleau. For a dry pink request check Rosé de Loire.');
  roster('m-jf68lure','sau97 bou97','Which two accessory varieties may join Cabernet Franc in Saumur-Champigny?',['Cabernet Sauvignon','Pineau d’Aunis'],'The shared accessory with Bourgueil is Cabernet Sauvignon. Pineau d’Aunis is the extra possibility here. Read the cuvée sheet before describing the actual blend.');
  roster('m-nfea4ihb','vou97 mont97','Name the principal and accessory grapes authorised in Vouvray.',['Chenin Blanc','Orbois'],'Chenin alone or a majority of Chenin in the wine. The 5% ceiling on Orbois concerns plantings. Across the Loire, Montlouis-sur-Loire specifies Chenin Blanc alone. Compare sections V and IX.');
  roster('m-ikmb0hw1','lay97 bon97 qua97','Name the two independent sweet Chenin appellations in the Layon area, one at Thouarcé and one with Grand Cru status. Give the base names.',['Bonnezeaux','Quarts de Chaume'],'Bonnezeaux lies at Thouarcé. Quarts de Chaume carries Grand Cru. Chaume Premier Cru belongs to Coteaux du Layon. Compare the actual wines for sweetness, concentration and acidity before pairing.');
})();

/* Build each comparison only if the relevant records still exist in the
   active list. Prices follow the stored record, including personal edits. */
function v97Cases(){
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
    if(!links.length && !pour) links.push(v91Btn('Loire map',function(){v91Go('region','loire');}));
    cards.push({title:title,q:q,a:a,why:why,refs:keys.split(' '),links:links,
      pour:pour && v92Cases().some(function(c){return c.id===pour.id;}) ? pour.id : ''});
  }

  var dur=wine('2zij5duw',/Durand.*2024/,true), daulny=wine('7d8ok78c',/Daulny.*2024/);
  var sec=wine('ev1wdpea',/Haut-Lieu.*2019/), demi=wine('ryatol7k',/Mont.*2023/);
  var pet=wine('kspquur7',/Huet.*2019/), sweet=wine('7x3etqia',/Mont.*2009/);
  var cru=wine('mcovz280',/Pépière.*2020/), ecu=wine('8nal3e6x',/Orthogneiss.*2022/);
  var pink=wine('0nsk1g4a',/Crochet.*2024/), cotat=wine('oi5pybb3',/Monts Damnés.*2022/);
  var sav=wine('rorbor4s',/Laureau.*2022/), layon=wine('3d60gfn3',/Baumard.*2006/);
  if(dur) add('Brunch · Two glasses','Two guests order Eggs Sardou and ask for “your Sancerre by the glass.” Offer the listed Loire pour, quote the total before tax and tip, and leave them a choice.',
    '“Would you like to try our Famille Durand Val de Loire Sauvignon Blanc 2024? It’s '+price(dur)+' a glass, '+price(dur,2)+' for two. I like its freshness with the rich spinach and eggs. If you prefer Sancerre, I can check the bottle list.”',
    'White Sancerre shares the grape. Respect the origin the guest requested. Artichoke can change the impression of sweetness, so offer a taste if house policy allows. Confirm the current pour and price.','glass lunch97 san97',dur);
  add('Blind I · A citrus finish','Practice glass. Pale straw, lime, gooseberry, fresh herbs, high acidity, moderate alcohol, dry, no clear new oak. Give a French grape and two Certified examples. Can you pick a riverbank?',
    'Sauvignon Blanc, Centre-Loire. Sancerre on the left bank and Pouilly-Fumé on the right both fit. I would keep both in play.',
    'Herbal citrus and a dry finish support the call. Compare with a broader, waxier Chenin. Smoke alone cannot resolve the bank. Pouilly-sur-Loire is Chasselas and Pouilly-Fuissé is Chardonnay from Burgundy.','cms97 san97 pouLaw97 fui97');
  if(daulny && pink && cotat) add('Read the whole line','A table wants white Sancerre in a standard bottle. Compare Daulny 2024, Lucien Crochet Rosé 2024 and Cotat Les Monts Damnés 2022. Give two suitable prices and explain the third listing.',
    '“We have Domaine Daulny at '+price(daulny)+' and Pascal Cotat’s Les Monts Damnés at '+price(cotat)+'. Both are white Sauvignon Blanc. Would you like to hear about the vineyard, or stay near the first price?”',
    'Les Monts Damnés is a site above Chavignol. The Crochet at '+price(pink)+' is Pinot Noir rosé in a 1.5 L magnum. Check format, colour, stock and vintage before offering an alternative.','wine94 san97 cot97',null,[['Daulny',daulny],['Crochet rosé',pink],['Cotat',cotat]]);
  if(ecu && cru) add('Oysters · Ask about the dressing','The guests like dry whites and order the Louisiana Oysters with New Orleans BBQ sauce. Compare the two Muscadets by name and price. Which part of the dish might change your choice?',
    '“The Écu Orthogneiss 2022 is '+price(ecu)+' and Pépière’s Monnières-Saint-Fiacre 2020 is '+price(cru)+'. I’d try the Pépière for some texture with the fried saltine crumble. How do you feel about a very dry wine with the barbecue sauce?”',
    'Both are Melon de Bourgogne. Monnières-Saint-Fiacre names a cru. Orthogneiss names the rock behind the cuvée. Taste against the sauce and pickled collards. If spice dominates, offer an off-dry alternative and quote it first.','lunch97 ecu97 pep97 wine94',null,[['Orthogneiss',ecu],['Pépière',cru]]);
  add('Cellar · Two dates','A buyer wants a 2026 Clisson labelled sur lie. Calculate the latest Muscadet Sèvre et Maine sur lie bottling date and the earliest fine-lees milestone for Clisson under current rules. Can you fill the request?',
    'The window closes 30 June 2028. Clisson must remain on its fine lees through at least 1 October 2028. The timelines cannot overlap.',
    'Count both from the year of harvest. The sur lie window starts 1 March 2027 and allows at most one summer in tank or cask. Explain how a cru can spend longer on lees without that label term.','msc97 cru97');
  add('Blind II · Sugar and acid','Practice glass. Still white, quince, yellow apple, beeswax and chamomile. Moderate alcohol, a trace of sweetness after the fruit fades, strong salivation. State sweetness and acidity separately. Give a Certified French example and one rival.',
    'Off-dry with high acidity. I would call Chenin Blanc from Vouvray, demi-sec. An off-dry Riesling could also carry this much acidity.',
    'The waxy texture and quince lean Chenin. More lime and a lighter body might move me toward Riesling. Recheck sweetness on the finish. The Certified example is narrower than the range of Vouvray in the cellar.','cms97 vou97');
  if(sec && demi) add('Shrimp · Half-bottle for two','Two guests want to compare dry and off-dry Chenin with Shrimp à la Plancha. Find two Huet halves, give their combined volume and bill, then explain the limits of this comparison.',
    '“Le Haut-Lieu Sec 2019 is '+price(sec)+' and Le Mont Demi-Sec 2023 is '+price(demi)+'. Together that’s 750 ml for '+v92Cash(sec.price+demi.price)+' before tax and tip. Shall we try the dry one first and then the gentler sweetness with the sauce piquante?”',
    'Both are 375 ml. The comparison changes site and vintage as well as sweetness. Taste each with the same bite. If they want just one, ask how spicy they find the dish.','wine94 dinner97 huet97',null,[['Sec half',sec],['Demi-sec half',demi]]);
  if(pet && sweet) add('Huet · A toast or a sweet wine?','A guest says “Le Mont means bubbles, right?” Contrast Huet Pétillant 2019 with Le Mont Moelleux 2009. Confirm intent and quote both.',
    '“Le Mont is a vineyard. For a gentle sparkle, we have the 2019 Pétillant at '+price(pet)+'. For a sweet still wine, Le Mont Moelleux 2009 is '+price(sweet)+'. Which did you have in mind?”',
    'Pétillant tells you about pressure. Moelleux describes sweetness in this still wine. Check the specific sparkling cuvée for sweetness before promising a dry toast.','wine94 huet97 vou97',null,[['Pétillant',pet],['Moelleux',sweet]]);
  if(sav && layon) add('Amandine · Same grape, different jobs','A table wants dry Chenin with Gulf Fish Amandine and asks about the older Baumard. Choose a starting bottle and explain what you’ll check first.',
    '“I’d check the dry style of Laureau’s L’Alliance 2022 from Savennières at '+price(sav)+'. I’m looking for body for the almond crumble and freshness with the preserved lemon butter. Baumard’s 2006 Coteaux du Layon at '+price(layon)+' is a sweet wine.”',
    'Confirm the vintage and sweetness with the cellar. Savennières can be sweeter than expected. For the Layon, ask about the dessert before recommending a match. Age alone does not make a sweet wine dry.','dinner97 wine94 sav97 lay97',null,[['Laureau',sav],['Baumard',layon]]);
  add('Blind III · Leaf and graphite','Practice glass. Dry ruby red, tart raspberry, violet, fresh pepper leaf, graphite, medium body, lively acidity and firm fine tannins. Name the grape, two Certified French examples and a counterargument.',
    'Cabernet Franc from the Loire. Chinon or Bourgueil. A red Sancerre could explain the red fruit and acidity, but the herbal edge and grip point me toward Franc.',
    'A leafy note on its own is weak evidence. Compare the balance of fruit, tannin and body. Saumur-Champigny is a useful restaurant comparison. Check the published tasting list for the two French exam examples.','cms97 chi97 bou97 sau97');
  add('Red request · A softer style','A guest usually drinks Pinot Noir and wants a red with lamb shank en croûte. Compare two Chinon sites and suggest a fallback if the only Cabernet Franc available feels too firm.',
    '“I’d look for a supple Chinon from the gravel terraces. Its red fruit should lift the spiced jus. If tonight’s bottle has more grip than you want, may I check a Pinot Noir within your budget?”',
    'Clay over tuffeau can give a more structured expression than sand and gravel. Confirm the vintage, producer, price and actual texture. Sancerre rouge is one Pinot Noir option to look for. No specific stock is assumed.','chi97 san97');
  add('Last call · One fermentation','Your colleague tells a guest that Montlouis Pétillant Originel must be cloudy because it ferments only once. Correct the claim, then explain how it differs from Crémant de Loire.',
    '“The bubbles form as the original fermentation finishes in bottle. The producer removes the deposit, so you can have a clear wine. Crémant gets its bubbles from a second fermentation in bottle.”',
    'For Pétillant Originel the growers require at least nine months sur lattes and disgorgement. Keep fermentation count, pressure and sweetness separate when helping the guest choose.','po97 mont97 cre97');
  return cards;
}
