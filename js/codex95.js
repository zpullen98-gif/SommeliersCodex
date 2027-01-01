/* Bordeaux. Preserve original IDs and study history across levels. */
var V95={refs:{},changed:[],sets:[]};
Object.assign(V93.sources,{
  "rank95": [
    "1855 council · Ranked estates (PDF)",
    "https://gcc-1855.fr/ListingGCC1855-fr.pdf"
  ],
  "bank95": [
    "Bordeaux · 1855 explained",
    "https://www.bordeaux.com/en/classifications/classifications-1855/"
  ],
  "grave95": [
    "Commanderie · Graves by colour",
    "https://commanderieusa.org/education/bordeaux-wine/bordeaux-classifications/graves-classification"
  ],
  "gr95": [
    "Bordeaux · Graves",
    "https://www.bordeaux.com/en/classifications/graves/"
  ],
  "med95": [
    "Médoc · Eight appellations (FR)",
    "https://www.medoc-bordeaux.com/appellations-medocaines/"
  ],
  "white95": [
    "Médoc · Whites from 2025 (FR)",
    "https://www.medoc-bordeaux.com/medoc-blanc-nouvelle-aoc/"
  ],
  "mout95": [
    "Mouton · 1973",
    "https://www.chateau-mouton-rothschild.com/the-history/key-dates/key-date-1973"
  ],
  "pom95": [
    "Commanderie · Pomerol",
    "https://commanderieusa.org/education/bordeaux-wine/bordeaux-classifications/pomerol-aoc-classification"
  ],
  "iss95": [
    "d’Issan · Moulin (FR)",
    "https://www.chateau-issan.com/fr/vin_moulin_d_issan.html"
  ],
  "st55": [
    "Saint-Émilion · 1955 (FR)",
    "https://vins-saint-emilion.com/bienvenue-dans-le-vignoble/classement-1955-crus-saint-emilion/"
  ],
  "st12": [
    "Saint-Émilion · 2012 (FR)",
    "https://vins-saint-emilion.com/bienvenue-dans-le-vignoble/classement-2012-crus-saint-emilion/"
  ],
  "st22": [
    "Saint-Émilion · 2022 (FR)",
    "https://vins-saint-emilion.com/bienvenue-dans-le-vignoble/classement-2022-crus-saint-emilion/"
  ],
  "st95": [
    "Bordeaux · Saint-Émilion",
    "https://www.bordeaux.com/en/classifications/saint-emilion/"
  ],
  "bar95": [
    "Bordeaux · Barsac (FR)",
    "https://www.bordeaux.com/fr/appellations/graves-sauternes/barsac/"
  ],
  "sau95": [
    "Bordeaux · Sauternes (FR)",
    "https://www.bordeaux.com/fr/mag/blog/secrets-de-fabrication-des-vins-de-sauternes/"
  ],
  "cb95": [
    "Crus Bourgeois · 2025 cycle (FR)",
    "https://www.crus-bourgeois.com/inscription-classement/"
  ],
  "tiers95": [
    "Crus Bourgeois · 2025 roster (PDF)",
    "https://www.crus-bourgeois.com/wp-content/uploads/2025/02/Liste-Classement-2025-Crus-Bourgeois-du-Medoc-web.pdf"
  ],
  "six95": [
    "Decanter · The six approved in 2021",
    "https://www.decanter.com/learn/new-bordeaux-grapes-wines-420290/"
  ],
  "gpl95": [
    "Grand-Puy-Lacoste · 2008 (PDF)",
    "https://www.chateau-grand-puy-lacoste.com/en_US/winepdf/chateau-grand-puy-lacoste/2008"
  ],
  "tal95": [
    "Talbot · 2019 (PDF)",
    "https://www.chateau-talbot.com/wp-content/uploads/2024/04/FT-2019-ENG-Talbot-.pdf"
  ],
  "dec95": [
    "CMS Americas · Advanced service reference (PDF)",
    "https://www.mastersommeliers.org/wp-content/uploads/2025/05/2025-ADV-MS-HS-Standards-and-Guidlines-FINAL.pdf#page=10"
  ],
  "vin95": [
    "Decanter · 2010 Bordeaux",
    "https://www.decanter.com/learn/vintage-guides/2010-vintage-guide-for-bordeaux-260676/"
  ],
  "dess95": [
    "Brennan’s · Dessert list (PDF)",
    "https://www.brennansneworleans.com/uploads/pages/bno-dessert.pdf"
  ]
});
(function(){
  if (typeof LEVELS==='undefined') return;
  var byId={};
  Object.keys(LEVELS).forEach(function(k){
    LEVELS[k].bank.forEach(function(q){ if(q.cat==='Bordeaux') byId[q.id]=q; });
  });
  function revise(id,source,update){
    var q=byId[id];
    if (!q) return;
    delete q._ls;
    Object.assign(q,update);
    V95.refs[id]=source.split(' ');
    V95.changed.push(id);
  }
  function roster(id,src,stem,items,why,need){
    revise(id,src,{q:stem+' Separate names with commas. Only include valid entries.',list:1,items:items,need:need || items.length,
      ans:items.map(function(t){return t.split(' (')[0];}).join(', '),accept:[],exp:why});
    V95.sets.push(items.join('|'));
    if (typeof v93Sets!=='undefined') v93Sets.push(items.join('|'));
  }


  revise('i-23zgcukd','bank95 rank95',{exp:'Of the 61 red growths on today’s list, 60 are in the Médoc. Haut-Brion in Pessac-Léognan is the Graves exception. The First Growth rank follows the red.'});
  revise('i-nd8xv189','bank95 rank95',{exp:'The sweet list covers 27 estates. Yquem stands alone above eleven Premiers and fifteen Deuxièmes. Keep that ladder separate from the five red tiers.'});
  revise('i-qxxisgwk','med95 rank95',{q:'Which AOC appears on the 1855 list beside La Lagune and Cantemerle?',exp:'Both carry Haut-Médoc. The Médoc peninsula also has two inland communal appellations, Moulis-en-Médoc and Listrac-Médoc, alongside the four famous riverside names.'});
  revise('i-i5wntbs0','pom95',{opts:['An official estate classification','Permission to use Cabernet Sauvignon','An appellation of its own','Any red wine production'],exp:'Pomerol is an appellation. Its estates have no official ranking. Explain a price through the producer, vintage and condition of the bottle.'});
  revise('i-8khi0kx8','st95 st22',{exp:'Think in editions. Compare the lists published in 2012 and 2022 before using a château’s rank to introduce an older bottle.'});
  revise('i-gt6oh6d1','st22',{q:'What is the highest distinction in the 2022 Saint-Émilion classification?',opts:['Cru Bourgeois Exceptionnel','Premier Grand Cru Classé A','Grand Cru Classé','Premier Cru Supérieur'],exp:'Look for the A distinction among Premiers Grands Crus Classés. In 2022 only Pavie and Figeac received it.'});
  revise('i-d95kd4nh','st95 mout95',{q:'Which feature distinguishes Saint-Émilion’s ranking from the 1855 red list?',opts:['It ranks only white wines','It has scheduled reviews','It was created by Napoleon III','It has a single tier'],exp:'Saint-Émilion regularly reviews candidates. Mouton Rothschild’s promotion in 1973 was an exceptional decision within the 1855 system.'});
  revise('i-uou6q4yl','st55 st12',{q:'Which two estates held the A distinction in Saint-Émilion’s first classification in 1955?',exp:'Start with Ausone and Cheval Blanc. Angélus and Pavie joined them in the 2012 edition.'});
  revise('i-yogvj43m','bar95',{exp:'A qualifying Barsac wine can use the broader Sauternes name. A producer in Bommes cannot reverse that choice and claim Barsac.'});
  revise('i-1ra3nh58','cb95 tiers95',{q:'How does Cru Bourgeois relate to the five 1855 red growths?',opts:['It fits between Second and Third','It sits above First','It has its own classification cycle','It means Fifth Growth'],exp:'The Médoc’s Crus Bourgeois run a separate selection with three levels. Check the vintage covered by an award.'});
  revise('c-y2kbp0cy','mout95 rank95',{q:'A guest says every red First Growth held that rank in 1855. Which evidence settles it?',opts:['Latour entered in 1953','Mouton Rothschild rose from Second to First in 1973','Haut-Brion entered in 1959','Margaux entered in 1973'],exp:'Mouton’s promotion brought the number of red First Growths to five. Three of them are in Pauillac. Lafite Rothschild and Latour complete the Pauillac trio.'});
  revise('c-msw7h4kt','grave95 gr95',{q:'How does the Graves classification, established in 1953 and revised in 1959, handle estates making both colours?',exp:'Read the two lists by colour. Carbonnieux appears on both. Haut-Brion appears for red alone. There is no numbered hierarchy inside the classification.'});
  revise('c-kftw52v6','st95 st22',{q:'A guest sees Saint-Émilion Grand Cru on a bottle and Grand Cru Classé in a guide. What does each establish?',exp:'Saint-Émilion Grand Cru identifies the appellation. Check the exact wine and applicable classification before promising a rank, especially on a second label.'});
  revise('c-lea7vmdh','cb95 tiers95',{q:'Give the three Médoc Cru Bourgeois tiers in ascending order.',ans:'Cru Bourgeois, Cru Bourgeois Supérieur and Cru Bourgeois Exceptionnel',exp:'Read the designation in full. Exceptionnel is the top distinction within this separate Médoc selection.'});
  revise('c-bpe5v3sh','cb95',{q:'How many vintages does the 2025 Crus Bourgeois du Médoc classification cover?',exp:'Five harvests, 2023 through 2027 inclusive. A release date of 2025 does not mean eligibility begins with that harvest.'});
  roster('c-v46nukpw','st12 st55','Which two estates joined Ausone and Cheval Blanc as A in the 2012 Saint-Émilion classification?',['Angélus','Pavie'],'Give both names. The 2022 list changed again, so specify the edition when answering.');
  revise('c-5qtspny2','rank95',{q:'Which commune has five Second Growths including Gruaud Larose, but no First Growth?',exp:'Saint-Julien combines the three Léovilles with Gruaud Larose and Ducru-Beaucaillou. Saint-Estèphe also has no First, but its two Seconds are Cos d’Estournel and Montrose.'});
  revise('c-vrnx4gvg','white95 med95',{q:'In 2024 a Pauillac estate made a dry Sauvignon Blanc from a plot beside its Cabernet. Which regional Bordeaux white AOC could it claim if eligible?',exp:'Bordeaux Blanc was an option. Pauillac covers red. From the 2025 harvest eligible whites can also claim Médoc under its own rules. Check the label and vintage.'});
  revise('c-2fhlohzg','med95 rank95',{q:'Which two inland Médoc communal AOCs have no estate on the 1855 red list?',exp:'Moulis-en-Médoc and Listrac-Médoc stand inland. A communal designation tells you origin. A growth rank requires a separate check.'});
  revise('c-q7lz1uq0','six95',{q:'For the six climate-adaptation varieties admitted in 2021 to Bordeaux and Bordeaux Supérieur, what collective ceilings applied?',exp:'Across all six together, 5% of vineyard area and 10% of the blend. In a 40 ha vineyard that means at most 2 ha in total. Keep this trial separate from communal AOC rules.'});
  roster('c-0tdbku2z','sau95 bar95','Sauternes and Barsac are two of the five communes in Sauternes AOC. Name the other three.',['Bommes','Fargues','Preignac'],'Of the five, only Barsac also has the option of the Barsac name for qualifying wine.');
  roster('a-dtzy92en','med95 rank95','Name any four of the six communal Médoc AOCs. Order is free.',['Saint-Estèphe','Pauillac','Saint-Julien','Listrac-Médoc (Listrac)','Moulis-en-Médoc (Moulis)','Margaux'],'Trace Saint-Estèphe, Pauillac, Saint-Julien and Margaux from north to south, then locate Listrac and Moulis inland.',4);
  var leo=['Léoville Las Cases','Léoville Barton','Léoville Poyferré'];
  roster('a-kbk4i21a','rank95','Name all three Léoville Second Growths of Saint-Julien.',leo,'All three share the same official rank. “Super Second” is market shorthand.');
  roster('a-jzvq813j','rank95','A guest asks for Pichon. Name both Pauillac Second Growths that could mean.',['Pichon Baron (Pichon Longueville Baron)','Pichon Longueville Comtesse de Lalande (Pichon Comtesse) (Pichon Lalande) (Pichon Comtesse de Lalande)'],'Confirm the full name, vintage, format and price before retrieving the bottle.');
  roster('a-9wiu9fp1','st22 st12','Name both estates with distinction A in Saint-Émilion’s 2022 classification.',['Pavie','Figeac'],'Pavie retained A and Figeac rose to A. Never backdate this edition to an older label.');
  roster('a-0rogb9yq','bar95 rank95','Which two appellations are available to a qualifying sweet wine grown in Barsac?',['Barsac','Sauternes'],'Climens and Coutet are Barsac examples on the 1855 sweet list.');
  roster('m-ivbbcv7v','rank95','Recite all five Saint-Julien Second Growths.',leo.concat(['Gruaud Larose','Ducru-Beaucaillou']),'Start with the three Léovilles. Add Gruaud Larose and Ducru-Beaucaillou. Talbot is a Fourth Growth.');
  roster('m-mo74ijjx','rank95','Name any three of the eleven Premiers Crus on today’s 1855 sweet list, below Yquem.',['Climens','La Tour Blanche','Lafaurie-Peyraguey','Clos Haut-Peyraguey','Rayne-Vigneau (de Rayne-Vigneau)','Rieussec','Suduiraut','Coutet','Guiraud','Rabaud-Promis','Sigalas-Rabaud'],'Climens and Coutet are in Barsac. Complete the trio with a Sauternes such as Suduiraut. Yquem is in its own tier.',3);
  roster('m-jjb7749d','grave95 gr95','Name two estates on the historic 1959 Graves white list. Use names from that edition.',['Bouscaut','Carbonnieux','Domaine de Chevalier (Chevalier)','Couhins','Couhins-Lurton','Latour-Martillac','Laville Haut-Brion','Malartic-Lagravière','Olivier'],'Laville Haut-Brion is a historic entry. Haut-Brion itself is on the red list only. Be precise about colour and date.',2);
  revise('m-yvhe7yeb','vin95',{q:'In a 2009 and 2010 Left Bank red comparison, which year would you initially expect to show the firmer acid and tannin structure? Give four digits.',ans:'2010',ex:1,accept:['2010'],exp:'Start with 2010 for grip and freshness, 2009 for a broader, riper impression. Test the hypothesis with the same estate, format and provenance. Condition and producer can reverse a vintage preference.'});
  roster('m-qaq8brmi','six95','Name every variety in Bordeaux’s 2021 climate-adaptation approval. Give the six names only.',['Touriga Nacional','Marselan','Castets','Arinarnoa','Alvarinho','Liliorila'],'Four reds and two whites. Petit Manseng was proposed but left off the approved list. The two whites were Alvarinho and Liliorila.');
})();

/* Build each comparison only if the relevant records still exist in the
   active list. Prices follow the stored record, including personal edits. */
function v95Cases(){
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
    if(!links.length && !pour) links.push(v91Btn('Bordeaux map',function(){v91Go('region','bordeaux');}));
    cards.push({title:title,q:q,a:a,why:why,refs:keys.split(' '),links:links,
      pour:pour && v92Cases().some(function(c){return c.id===pour.id;}) ? pour.id : ''});
  }
  var moulin=wine('qwrup3j0',/Moulin.*Issan.*2021/,true), sweet=wine('1u815f2m',/Roumieu.*2024/,true),
      tal=wine('97e9jb74',/Talbot.*2019/), gpl=wine('keh5glpa',/Grand-Puy-Lacoste.*2008/),
      pic=wine('vl6upukh',/Comtesse de Lalande.*2004/), fig=wine('h4dmq6ms',/Figeac.*1946/),
      car=wine('cw8fjt2q',/Carbonnieux.*Blanc.*2016/), hb=wine('tc7erq13',/Haut-Brion Blanc.*2019/),
      bell=wine('p4vku3eb',/Bellegrave.*Pomerol.*2019/), cad=wine('qv76ehtx',/Cadrans.*2021/),
      cli=wine('w9xyj78j',/Climens.*2010/), y15=wine('1n1xbilu',/Yquem.*2015.*375/), y16=wine('5liij0w3',/Yquem.*2016.*375/);
  if(moulin) add('The first pour','Two guests want “the Margaux by the glass” with the dinner filet. They remember 2023. What do you check, what do you say and what is the total on the training list?',
    '“Our Moulin d’Issan is Bordeaux Supérieur. I’d suggest it for the dark fruit and grip alongside the filet. Let me confirm the vintage on the open bottle.” At '+price(moulin)+' each, two glasses total '+price(moulin,2)+' before tax and tip.',
    'The training record says 2021. Public menus have shown different years. Check the bottle, price and guest approval. The same estate also makes a classified Margaux. Keep the two labels distinct.','iss95 glass wine94',moulin);
  if(cad && bell) add('Two Right Bank labels','A guest thinks Grand Cru guarantees a higher rank than Pomerol. Compare Les Cadrans 2021 and Bellegrave 2019 without using price as a quality score.',
    '“Les Cadrans at '+price(cad)+' carries the Saint-Émilion Grand Cru appellation. Bellegrave at '+price(bell)+' comes from Pomerol, where estates have no official ranking. Would you prefer a softer texture or a firmer finish?”',
    'Grand Cru alone establishes the appellation. Grand Cru Classé requires a classification check. Confirm the exact cuvée even if you recognize the parent estate.','st95 st22 pom95',null,[['Les Cadrans',cad],['Bellegrave',bell]]);
  if(tal && gpl) add('Two Cabernets, one percentage','Compare Talbot 2019 and Grand-Puy-Lacoste 2008 for a table interested in bottle age. Name commune, rank, price and the third grape in each blend.',
    '“I’d suggest Grand-Puy-Lacoste 2008, a Pauillac Fifth Growth at '+price(gpl)+', if you enjoy developed cedar and tobacco notes. For a younger expression, Talbot 2019 is a Saint-Julien Fourth Growth at '+price(tal)+'.”',
    'Both blends are 69% Cabernet Sauvignon. Grand-Puy-Lacoste adds 28% Merlot and 3% Cabernet Franc. Talbot adds 26% Merlot and 5% Petit Verdot. These are vintage blends. Age, site and producer all change, so check condition before promising aromas.','gpl95 tal95 rank95',null,[['Talbot 2019',tal],['Grand-Puy-Lacoste 2008',gpl]]);
  if(pic) add('The Pichon order','“We’ll have the 2004 Pichon.” Resolve the ambiguity, give the rank and quote the training bottle before pulling a cork.',
    '“May I confirm the 2004 Château Pichon Longueville Comtesse de Lalande, Pauillac, at '+price(pic)+'?” Show the label and wait for agreement.',
    'Pichon Baron is also a Pauillac Second Growth. Read back the full estate, year, bottle size and price. Pause for a new decision if the cellar has a different vintage.','rank95 wine94',null,[['Comtesse 2004',pic]]);
  if(pic) add('Sediment at the shoulder','The 2004 Comtesse has a visible deposit. Dinner is ready. Talk through service from presentation to the moment you stop pouring.',
    '“May I decant it now to separate the sediment?” Keep the bottle steady in its resting position, present it and confirm approval. Open gently, wipe the lip and check condition. With a light behind the shoulder, pour smoothly into a clean decanter and stop when fine sediment reaches the shoulder.',
    'Give the host a taste and wait for approval before serving. Leave the deposit behind and keep the bottle available. A mature wine can fade quickly. Avoid promising a fixed time in air. Follow house procedure.','dec95',null,[['Comtesse 2004',pic]]);
  if(tal) add('The impatient host','Talbot 2019 has no visible deposit. A guest asks for two hours in a decanter, but the steak arrives in ten minutes. What do you propose?',
    '“Would you like to taste it now? If it seems tight, I can give it some air in a decanter and we can follow it in the glass with your steak.”',
    'Separate the goals of aeration and sediment removal. Confirm the host’s preference, check for faults and reassess as the fruit opens. Air cannot rescue a corked bottle.','tal95 dec95',null,[['Talbot 2019',tal]]);
  if(car && hb) add('Classified in which colour?','The guest wants a classified dry white from Graves. Choose between Carbonnieux Blanc 2016 and Haut-Brion Blanc 2019. Defend the choice using both lists.',
    '“I’d choose Carbonnieux Blanc 2016 at '+price(car)+'. It holds the Graves classification for white as well as red. The celebrated First Growth designation at Haut-Brion belongs to its red.”',
    'Both wines are from Pessac-Léognan. Haut-Brion Blanc at '+price(hb)+' carries neither the 1855 red rank nor a place on the Graves white roll. Price cannot establish classification.','grave95 gr95 rank95',null,[['Carbonnieux Blanc',car],['Haut-Brion Blanc',hb]]);
  if(fig) add('A bottle older than its rank','The table asks if Figeac was already a Saint-Émilion A in 1946. Explain the dates and what you would verify before accepting the order.',
    '“The wine predates the first Saint-Émilion classification in 1955. Figeac received the A distinction in 2022. May I check the bottle’s storage history and condition with our sommelier?”',
    'Confirm the '+price(fig)+' training quote against the current list. Inspect fill, seepage and closure. Agree on opening, sediment and the restaurant’s old-bottle policy with the host before proceeding.','st55 st22 wine94',null,[['Figeac 1946',fig]]);
  add('A vintage comparison','A collector wants to compare 2009 and 2010 red Bordeaux. Set up a fair two-glass trial and give a prediction you could disprove.',
    'Keep estate, cuvée, bottle size, storage, temperature and glassware as close as possible. Taste blind side by side. I’d look for more supple fruit in 2009 and firmer tannin with fresher acidity in 2010.',
    'Record fruit development, mouthwatering acidity, drying grip and finish before revealing. Revisit after air. Identify one observation that challenged your prediction and account for bottle variation.','vin95');
  if(cli && y15 && y16) add('The half-bottle trap','Four guests want to compare two successive vintages of Yquem, 75 ml per person per wine. Work out volume, cost per guest before tax and tip, and where Climens ranks.',
    'Two 375 ml halves, 2015 at '+price(y15)+' and 2016 at '+price(y16)+', provide 300 ml needed from each with 75 ml spare in each. The combined '+v92Cash(y15.price+y16.price)+' comes to '+v92Cash((y15.price+y16.price)/4)+' per person.',
    'Yquem alone holds Premier Cru Supérieur. Climens 2010 at '+price(cli)+' is a Premier Cru from Barsac. Confirm format and available vintages. Compare sweetness, acidity and length at equal temperatures.','rank95 bar95 wine94',null,[['Yquem 2015',y15],['Yquem 2016',y16],['Climens 2010',cli]]);
  if(sweet) add('A dessert substitution','The training list pairs Roumieu with bread pudding. The dessert card names another Sauternes. Explain the pairing and handle the discrepancy for three people.',
    '“I’d suggest a Sauternes. Its honeyed fruit can echo the caramel, with freshness to lift the finish. Let me confirm the château, year, pour and price before we decide.” Three training pours at '+price(sweet)+' total '+price(sweet,3)+'.',
    'Read the open bottle. If the selection has changed, present the replacement and quote again. Taste the pairing after a bite because a very sweet dessert can leave the wine tasting thin.','dess95 sau95',sweet);
  add('The white Médoc question','A guest says a white from a Pauillac property must always say Bordeaux Blanc. How does your answer change between harvests 2024 and 2025?',
    '“Bordeaux Blanc is one possibility. Beginning with 2025, a qualifying white may carry Médoc. Let’s check which appellation this bottle actually bears.”',
    'Pauillac remains a red appellation. The estate address, colour, vintage and printed AOC each answer a different question.','white95 med95');
  return cards;
}

/* Short Certified sessions use matchSA directly rather than submitSA.
   Reuse the full quiz's roster rules and reading links in that sheet. */
if (typeof matchSA==='function' && typeof gradeList==='function') {
  var _v95Match=matchSA;
  matchSA=function(q,text){
    if (q && q.list && (V95.refs[q.id] || (typeof V97!=='undefined' && V97.refs[q.id]) || (typeof V96!=='undefined' && V96.refs[q.id]))) return gradeList(saListSpec(q),text).ok;
    return _v95Match.apply(this,arguments);
  };
}
if (typeof v73Draw==='function') {
  var _v95Draw=v73Draw;
  v73Draw=function(){
    var result=_v95Draw.apply(this,arguments);
    if (!V73.panel || !V73.run || v73Over(V73.run) || V73.run.st.ok==null || v52ExamInProgress()) return result;
    var it=v73Item(V73.run), q=it && it.q, doc=v73Doc();
    var keys=q && ((typeof V97!=='undefined' && V97.refs[q.id]) || (typeof V96!=='undefined' && V96.refs[q.id]) || V95.refs[q.id] || (typeof V94!=='undefined' && V94.refs[q.id]) ||
      (V93.changed.includes(q.id) && v93Reading(q.id)));
    if (keys && keys.length && doc && doc.querySelector) {
      var line=doc.querySelector('#v73-item .v73-exp');
      if (line && line.nodeType===1 && !line.parentNode.querySelector('.v95-reading')) {
        var refs=v93References(keys);
        refs.classList.add('v95-reading');
        line.after(refs);
      }
    }
    return result;
  };
}
