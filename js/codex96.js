/* Rhône Valley. Amend active banks without changing saved IDs. */
var V96={refs:{},changed:[],sets:[]};
Object.assign(V93.sources,{
  "cmsRh": [
    "CMS Americas · Certified tasting wines",
    "https://www.mastersommeliers.org/wp-content/uploads/2023/12/Certified-Sommelier-Level-Wines.pdf#page=2"
  ],
  "cote": [
    "Côte-Rôtie · Specification (FR)",
    "https://info.agriculture.gouv.fr/boagri/document_administratif-dceb7462-aee6-4db6-a6f7-a7d5cb91349e/telechargement#page=4"
  ],
  "herm": [
    "Hermitage · Specification (FR)",
    "https://info.agriculture.gouv.fr/boagri/document_administratif-44a11782-ba80-4c0e-85ef-6acd35675371/telechargement#page=5"
  ],
  "jose": [
    "Saint-Joseph · Specification (FR)",
    "https://info.agriculture.gouv.fr/boagri/document_administratif-20ed76a6-b4c3-43a1-8cfd-e8b40379c325/telechargement#page=4"
  ],
  "gigLaw": [
    "Gigondas · Specification (FR)",
    "https://info.agriculture.gouv.fr/boagri/document_administratif-570b68b6-48c2-415d-ab8c-e869e2ff1c54/telechargement#page=5"
  ],
  "papeLaw": [
    "Châteauneuf · Grape list (FR)",
    "https://en.chateauneuf.com/wp-content/uploads/2023/10/CDC-Chateauneuf-du-Pape.pdf#page=2"
  ],
  "pape": [
    "Growers · Châteauneuf grapes (FR)",
    "https://www.chateauneuf.com/appellation-chateauneuf-du-pape/13-cepages-chateauneuf-du-pape/"
  ],
  "terroirRh": [
    "Growers · Châteauneuf soils (FR)",
    "https://www.chateauneuf.com/appellation-chateauneuf-du-pape/terroir-carte-du-vignoble/"
  ],
  "mouline": [
    "Guigal · La Mouline",
    "https://www.guigal.com/en/wine/cote-rotie-la-mouline/"
  ],
  "turque": [
    "Guigal · La Turque",
    "https://www.guigal.com/en/wine/cote-rotie-la-turque/"
  ],
  "reynarde": [
    "Guigal · La Reynarde",
    "https://www.guigal.com/en/wine/cote-rotie-la-reynarde/"
  ],
  "jamet": [
    "Jamet · Côte-Rôtie",
    "https://www.cote-rotie-jamet.com/en/vin/2/cote-rotie"
  ],
  "beau": [
    "Perrin · Beaucastel 2007",
    "https://m.familleperrin.com/BR07E"
  ],
  "grillet": [
    "Château-Grillet · Estate",
    "https://chateau-grillet.com/en/the-estate/"
  ],
  "durban": [
    "Durban · Importer sheet",
    "https://kermitlynch.com/files/domaine-de-durban.pdf"
  ],
  "tart": [
    "Brennan’s · Dessert pairings",
    "https://www.brennansneworleans.com/menus/dessert/"
  ],
  "phenol": [
    "AWRI · Wine faults",
    "https://www.awri.com.au/industry_support/winemaking_resources/sensory_assessment/recognition-of-wine-faults-and-taints/wine_faults/"
  ],
  "pig": [
    "OIV · Co-fermentation study",
    "https://www.oiv.int/public/medias/3319/oiv2014arg-book-of-abstracts-1.pdf#page=537"
  ],
  "copig": [
    "Infowine · Colour studies",
    "https://www.infowine.com/wp-content/uploads/2024/04/libretto8287-01-1.pdf"
  ],
  "hill": [
    "Inter Rhône · Hermitage",
    "https://www.vins-rhone.com/en/cotes-du-rhone-cru-aoc-hermitage"
  ],
  "crozes": [
    "Inter Rhône · Crozes-Hermitage",
    "https://www.vins-rhone.com/en/cotes-du-rhone-cru-aoc-crozes-hermitage"
  ],
  "cornas": [
    "Inter Rhône · Cornas",
    "https://www.vins-rhone.com/en/cotes-du-rhone-cru-aoc-cornas"
  ],
  "peray": [
    "Inter Rhône · Saint-Péray",
    "https://www.vins-rhone.com/en/cotes-du-rhone-cru-aoc-saint-peray"
  ],
  "cond": [
    "Inter Rhône · Condrieu",
    "https://www.vins-rhone.com/en/cotes-du-rhone-cru-aoc-condrieu"
  ],
  "rotie": [
    "Inter Rhône · Côte-Rôtie",
    "https://www.vins-rhone.com/en/cotes-du-rhone-cru-aoc-cote-rotie"
  ],
  "musc": [
    "Inter Rhône · Muscat de Beaumes-de-Venise",
    "https://www.vins-rhone.com/en/aoc-vin-doux-naturel-muscat-de-beaumes-de-venise"
  ],
  "gig": [
    "Inter Rhône · Gigondas",
    "https://www.vins-rhone.com/en/cotes-du-rhone-cru-aoc-gigondas"
  ],
  "laud": [
    "Inter Rhône · Laudun",
    "https://www.vins-rhone.com/en/cotes-du-rhone-cru-aoc-laudun"
  ],
  "bdv": [
    "Inter Rhône · Beaumes-de-Venise",
    "https://www.vins-rhone.com/en/cotes-du-rhone-cru-aoc-beaumes-de-venise"
  ],
  "tavel": [
    "Inter Rhône · Tavel",
    "https://www.vins-rhone.com/en/cotes-du-rhone-cru-aoc-tavel"
  ],
  "lirac": [
    "Inter Rhône · Lirac",
    "https://www.vins-rhone.com/en/cotes-du-rhone-cru-aoc-lirac"
  ],
  "plan": [
    "Inter Rhône · Plan de Dieu (FR)",
    "https://www.vins-rhone.com/fr/aoc-cotes-du-rhone-villages-plan-de-dieu"
  ],
  "ras": [
    "Inter Rhône · Rasteau",
    "https://www.vins-rhone.com/en/cotes-du-rhone-cru-aoc-rasteau"
  ],
  "vdn": [
    "Inter Rhône · Rasteau VDN",
    "https://www.vins-rhone.com/en/aoc-vin-doux-naturel-rasteau"
  ],
  "cair": [
    "Inter Rhône · Cairanne",
    "https://www.vins-rhone.com/en/cotes-du-rhone-cru-aoc-cairanne"
  ],
  "vins": [
    "Inter Rhône · Vinsobres",
    "https://www.vins-rhone.com/en/cotes-du-rhone-cru-aoc-vinsobres"
  ]
});
(function(){
  if (typeof LEVELS==='undefined') return;
  var byId={};
  Object.keys(LEVELS).forEach(function(k){
    LEVELS[k].bank.forEach(function(q){ if(q.cat==='Rhône') byId[q.id]=q; });
  });
  function revise(id,source,update){
    var q=byId[id];
    if (!q) return;
    delete q._ls;
    Object.assign(q,update);
    V96.refs[id]=source.split(' ');
    V96.changed.push(id);
  }
  function roster(id,src,stem,items,why,need){
    revise(id,src,{q:stem+' Separate the names with commas.',list:1,items:items,need:need || items.length,
      ans:items.map(function(t){return t.split(' (')[0];}).join(', '),accept:[],exp:why});
    V96.sets.push(items.join('|'));
    if (typeof v93Sets!=='undefined') v93Sets.push(items.join('|'));
  }


  revise('i-d51zy58x','hill crozes',{q:'Facing downstream, which two northern Rhône crus are on your left?',exp:'Trace the east bank around Tain. Hermitage is the hill, Crozes-Hermitage the separate, more extensive appellation around it.'});
  revise('i-nj1mzay2','cote',{q:'At Côte-Rôtie, which white grape may join Syrah in the same ferment?',exp:'Viognier is optional. A producer can use Syrah alone. Co-fermenting grapes and mixing two finished wines are different cellar operations.'});
  revise('i-rpjplmmc','cote mouline',{q:'In a Côte-Rôtie blend with Syrah, what is the maximum permitted share of Viognier?',exp:'The minimum Syrah share is 80%. A producer can choose far less than the remaining 20% for Viognier. Check the cuvée before quoting a figure.'});
  revise('i-g8efk8ia','cond',{q:'Which white appellation near Ampuis would you investigate first for ripe apricot, white flowers and a broad texture?',exp:'Condrieu is Viognier. The aromas suggest a direction. Check the palate for actual sweetness and acidity before describing the wine to a guest.'});
  revise('i-gqzmf59j','pig copig',{q:'What can co-fermentation with Viognier do to Syrah colour?',opts:['Remove all tannin','Guarantee much higher alcohol','Change pigment interactions, with results that vary','Prevent malolactic fermentation'],exp:'Co-pigmentation can intensify colour. Dilution and extraction can change the result. Colour alone cannot prove a white variety was added.'});
  revise('i-jxjz4izm','hill',{q:'Which northern Rhône cru occupies the hill above Tain and includes the granite of Les Bessards?',exp:'Hermitage grows Syrah for red across several soil types. Les Bessards anchors the western side. Avoid extending one parcel’s granite to the entire hill.'});
  revise('i-vstj1uuh','hill herm',{q:'A guest requests a white Hermitage. Which pair of grapes should you discuss?',exp:'Marsanne and Roussanne are the possibilities. Ask which cuvée and vintage before claiming a blend. Viognier belongs in the Condrieu conversation.'});
  revise('i-82qny0mn','crozes',{q:'Why might two Crozes-Hermitage reds differ so much in weight and structure?',exp:'The appellation includes both northern slopes and extensive southern terraces. Check site, ripeness, extraction and ageing before attributing everything to the ground.'});
  revise('i-rmvcp703','herm',{q:'In Hermitage rouge, what share may Marsanne and Roussanne together contribute alongside Syrah?',exp:'Syrah must reach 85%. The other 15% is a combined ceiling. If white grapes enter the red, they join the red grapes for vinification.'});
  revise('i-f8vcyfpi','cornas',{q:'Which northern cru requires Syrah alone for its red wine and has no white appellation wine?',exp:'Cornas. Check the appellation even if you recognise the grower. A domaine based in Cornas can offer a white from another cru.'});
  revise('i-z0czvc73','peray',{q:'Which northern Rhône cru offers both still and sparkling whites from Marsanne or Roussanne?',exp:'Saint-Péray. Read back still or sparkling before taking the order. Either grape may appear on its own or the two may be blended.'});
  revise('i-hp3rl341','jose herm',{q:'What is the combined white-grape ceiling for red Saint-Joseph?',exp:'At least 90% Syrah leaves up to 10% for Marsanne and Roussanne together. Compare the 85% Syrah floor in Hermitage rouge.'});
  revise('i-za5ja7ux','pape papeLaw',{exp:'Châteauneuf-du-Pape. Separating the colour forms of Grenache, Clairette and Piquepoul accounts for the extra five entries.'});
  revise('i-yqw785oo','papeLaw tavel',{q:'A guest asks for a Châteauneuf-du-Pape AOC rosé. What do you say?',exp:'The AOC covers red and white. Ask about preferred body and suggest Tavel if the guest wants a substantial dry Rhône rosé.'});
  revise('i-4gm04kqo','gig gigLaw',{q:'Which cru below the Dentelles de Montmirail added a white wine to its reds and rosés from the 2023 harvest?',exp:'Think beyond the Grenache reds. Gigondas Blanc is based on Clairette Blanche. Check the vintage and colour before assuming the familiar red style.'});
  revise('i-of5ro4wj','tavel lirac',{q:'Which Rhône cru produces rosé exclusively?',exp:'Tavel. A deep colour can accompany a dry finish. Ask whether your guest wants more body or more sweetness.'});
  revise('i-f38xz43y','lirac tavel',{q:'Which cru near Tavel offers white, red and rosé?',exp:'Lirac offers all three colours. Confirm colour and producer when a guest orders by village alone.'});
  revise('i-tlrjfsg0','ras vdn',{q:'Which name appears on both a dry red cru and a Grenache-based vin doux naturel?',exp:'Rasteau can refer to either. Ask if the guest expects a dinner red or a sweet fortified wine before discussing the vintage.'});
  revise('i-mj3eqqtn','musc bdv',{exp:'The word Muscat points to a sweet fortified wine from Muscat à Petits Grains. Beaumes-de-Venise without Muscat on the dry red is a separate appellation.'});
  revise('i-39lv3zjg','musc',{q:'Which Muscat is used for Muscat de Beaumes-de-Venise?',opts:['Muscat Ottonel','Muscat à Petits Grains','Muscat Hamburg','Muscat of Alexandria'],exp:'The appellation allows white and dark forms of Muscat à Petits Grains, including Muscat Blanc à Petits Grains. The grape name alone does not tell you the colour.'});
  revise('i-rtiybenv','hill terroirRh',{q:'Which pair best describes Les Bessards at Hermitage and a stone-covered terrace in Châteauneuf-du-Pape, respectively?',exp:'Connect the northern granite site to Syrah and the southern stones to Grenache. The southern appellation also has sand and limestone. Avoid turning two examples into a rule for the entire valley.'});
  revise('i-09yuy20e','grillet cond',{q:'Which single-estate Viognier appellation occupies an amphitheatre between Vérin and Saint-Michel-sur-Rhône?',exp:'Château-Grillet has its own appellation. The surrounding Condrieu area also specialises in Viognier. A producer name and a place name can coincide.'});
  roster('c-3d8qkv5n','cond','Condrieu stretches across seven communes. Name the three French departments involved.',['Rhône','Loire','Ardèche'],'Condrieu itself is in Rhône, Limony in Ardèche and Chavanay in Loire. Here Loire identifies a department in Rhône wine country.');
  revise('c-d4cch3fl','herm',{q:'Which of these northern Rhône AOCs permits the mention vin de paille for a wine from dried grapes?',exp:'In Hermitage, Marsanne or Roussanne grapes dry off the vine for at least 45 days between picking and pressing. The rules allow racks or hanging as well as straw.'});
  revise('c-uv3bz9fl','hill',{q:'Which Hermitage site near Les Bessards takes its name from a hermit?',ans:'L’Ermite',exp:'Inter Rhône uses L’Ermite. You may also see L’Hermite. Locate the site on the western side of the hill above Tain.'});
  revise('c-pcvfhhyt','herm',{q:'A guest notices the H missing from Hermitage. Give the other authorised spelling of the appellation.',exp:'Ermitage is also authorised. The spelling alone establishes neither the vineyard nor a higher rank.'});
  revise('c-shn9pl1h','cote',{q:'An Ampuis cellar adds 8% finished Viognier wine to a finished Syrah. Does that satisfy Côte-Rôtie’s blend rule?',opts:['Yes, provided both sites qualify','No, the two grape varieties must be vinified together','Yes, because the Viognier share is below 20%','Only if both wines were aged in oak'],exp:'Read both requirements in section IX. Syrah must be at least 80% and the grapes must be brought together for vinification if both varieties are used.'});
  revise('c-y6o3i2cq','papeLaw cote',{q:'Côte-Rôtie limits Viognier in its red blend. How does Châteauneuf-du-Pape treat the share of white grapes in red?',opts:['Only old mixed vineyards qualify','Its grape list sets no single percentage cap on the white group','It forbids white varieties in red','It sets a 5% ceiling'],exp:'The specification lists permitted grapes together, including Clairette, Bourboulenc and Grenache Blanc. Ask for the producer’s blend before describing the contents of a bottle.'});
  revise('c-4jlt7xxg','copig pig',{q:'A red wine shows more intense colour when other compounds associate with its anthocyanins. Name that interaction.',exp:'Co-pigmentation can increase visible colour. A trial with Syrah and Viognier need not show a net gain. Check the results against a control from the same fruit.'});
  revise('c-arbflrot','plan',{q:'What does Plan de Dieu mean geographically on a Côtes du Rhône Villages label?',exp:'It spans Camaret-sur-Aigues, Jonquières, Travaillan and Violès. A named geographical area can include several communes.'});
  revise('c-uhzfu3ip','ras cair',{q:'Which neighbour of Rasteau gained cru status in 2016 for both red and white wine?',exp:'Cairanne makes both colours. Separate Rasteau’s 2010 dry red promotion from its longer history of fortified wine.'});
  revise('a-axmr3d4m','turque reynarde',{q:'Complete Guigal’s original Côte-Rôtie trio of La Mouline, La Landonne and which third wine?',exp:'La Turque completes the original trio. Guigal now also presents La Reynarde as its fourth La La. Specify which generation of the range you mean.'});
  revise('a-l4ohqmmh','cornas peray',{q:'Auguste Clape is associated with which all-Syrah cru between Saint-Joseph and Saint-Péray?',exp:'Cornas permits Syrah alone. Neighbouring Saint-Péray offers still and sparkling white wine. Read the appellation even when you know the producer.'});
  revise('a-fy9z8p4q','herm',{q:'What is the minimum number of days from harvest to pressing for Hermitage vin de paille? Give the number.',ans:'45',accept:['45','45 days','forty five','forty five days'],ex:1,exp:'The Marsanne or Roussanne grapes dry off the vine for at least 45 days. Think concentration through water loss before pressing.'});
  revise('a-7k3880nq','papeLaw pape',{exp:'Start with 13 traditional names. Grenache and Piquepoul each add two extra colour entries and Clairette adds one. The decree thus lists 18, including Terret Noir.'});
  roster('a-snavle1q','bdv vins ras cair','Give any two cru promotions from 2005 to 2016. Include the year after each name, as in Laudun 2024.',['Beaumes-de-Venise 2005','Vinsobres 2006','Rasteau 2010','Cairanne 2016'],'Rasteau’s 2010 date is for dry red. The Beaumes-de-Venise date also refers to dry red. Cairanne covers red and white.',2);
  revise('a-1i7som6n','cote mouline',{q:'Guigal describes La Mouline as 89% Syrah and 11% Viognier. Which Viognier ceiling applies to the Côte-Rôtie blend?',exp:'The appellation allows up to 20%. The estate profile illustrates a particular blend. Verify the vintage sheet before quoting an exact proportion for a historic bottle.'});
  roster('a-dmgn356h','herm cote','A cellar plans 85% Syrah in Hermitage rouge. Which two white varieties can share the remaining 15%?',['Marsanne','Roussanne'],'Bring the grapes together for vinification. The 15% cap is shared. Viognier is the Côte-Rôtie option.');
  revise('a-nkyxd2ps','gig gigLaw',{q:'Gigondas Blanc first qualified in 2023. Give its principal grape and minimum percentage, separated by a space.',ans:'Clairette Blanche 70%',ex:1,accept:['clairette blanche 70%','clairette 70%','clairette 70','clairette blanche 70','clairette 70 percent','clairette blanche 70 percent','70% clairette','70% clairette blanche'],exp:'At least 70% Clairette Blanche. Read section IX on the white wine itself. Grenache is central to the reds. Red and rosé Gigondas already held cru status in 1971.'});
  revise('a-gip0mgzu','musc',{q:'Name the cellar operation that preserves grape sugar during fermentation of Muscat de Beaumes-de-Venise.',ans:'Mutage',accept:['mutage','mutage a l alcool','mutage by addition of grape spirit'],ex:1,exp:'The addition of grape spirit interrupts fermentation. The remaining sweetness comes from Muscat Blanc à Petits Grains or its dark form. Tell the guest this is a fortified sweet wine.'});
  roster('m-z7es9auq','jamet','Name three of the fifteen lieux-dits in Domaine Jamet’s published Côte-Rôtie profile.',['Fongeant','Côte Blonde','Landonne (La Landonne)','Côte Rozier','Plomb','Chavaroche','Moutonnes','Lésardes','Gerine','Truchet','Leyat','Bonnivières','Côte Bodin','Tartaras','Rochins'],'Jamet describes 20 parcels across 15 named sites. A parcel count and a lieu-dit count answer different questions.',3);
  roster('m-tf070543','plan','Recite all four communes in the Côtes du Rhône Villages Plan de Dieu area.',['Camaret-sur-Aigues','Jonquières','Travaillan','Violès'],'Locate this Grenache country in the Vaucluse. Plan de Dieu is the shared geographical name on the label.');
  revise('m-dasde3k1','grillet',{q:'In which year did the Pinault family acquire Château-Grillet? Give four digits.',ans:'2011',ex:1,accept:['2011'],exp:'The property joined Artémis Domaines. The estate describes a four-hectare block between Vérin and Saint-Michel-sur-Rhône.'});
  roster('m-ydi9rso0','peray','Name the two grapes permitted in Saint-Péray and used for both still and sparkling wine.',['Marsanne','Roussanne'],'Either may stand alone. Ask about bubbles before recommending a bottle by appellation.');
  roster('m-nzcx4m2h','beau','Which two grapes each make up 30% of the published 2007 Beaucastel Châteauneuf-du-Pape rouge blend?',['Grenache','Mourvèdre'],'Together they account for 60%. The vintage sheet also lists 10% Syrah, 10% Counoise, 5% Cinsault and a final group totalling 15%.');
  revise('m-c0qlkqi6','ras vdn',{q:'Which vintage brought dry Rasteau reds to cru status, separate from the earlier vin doux naturel? Give four digits.',ans:'2010',accept:['2010'],ex:1,exp:'The fortified appellation dates to 1944. Ask whether the guest wants the dry red or a sweet fortified Grenache before quoting a bottle.'});
  revise('m-hludnu9h','phenol',{q:'Which volatile phenol commonly linked with Brettanomyces can give a medicinal adhesive-bandage aroma? Give its abbreviation or name.',ans:'4-ethylphenol',accept:['4 ethylphenol','4 ethyl phenol','4ep','4 ep'],ex:1,exp:'Treat the descriptor as a reason to check the glass and wine. Never dismiss a guest’s concern as typical of Grenache, Rayas or Beaucastel. A sensory clue cannot establish a laboratory diagnosis.'});
})();

/* Build each comparison only if the relevant records still exist in the
   active list. Prices follow the stored record, including personal edits. */
function v96Cases(){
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
    if(!links.length && !pour) links.push(v91Btn('Rhône map',function(){v91Go('region','rhone');}));
    cards.push({title:title,q:q,a:a,why:why,refs:keys.split(' '),links:links,
      pour:pour && v92Cases().some(function(c){return c.id===pour.id;}) ? pour.id : ''});
  }
  var red=wine('j69emzt9',/Durban.*Rouge.*2024/,true), muscat=wine('x9xoz0tf',/Durban.*Muscat.*2021/,true),
      half=wine('f53clius',/Raspail-Ay.*2021.*375/), damien=wine('eidr9hph',/Saint Damien.*Louisianne.*2023/),
      perret=wine('x6tr21xj',/Perret.*Condrieu.*2019/), graillot=wine('f7747ywz',/Graillot.*Crozes.*2015/),
      chave=wine('g9wc8l9a',/Chave.*Hermitage.*2013/), clape=wine('5bdp9pur',/Clape.*Cornas.*2016/),
      amp=wine('wltf5551',/Rostaing.*Ampodium.*2012/), mouline=wine('lyikt99y',/Guigal.*Mouline.*2012/),
      crau=wine('cgr8tm7k',/Télégraphe.*Crau.*2014/), beau=wine('u1c2oiey',/Beaucastel.*2007/),
      pegau=wine('qzla8l47',/Pegau.*Réservée.*2020/);
  if(red) add('The two Durbans','“Two glasses of the Durban with our lamb shank en croûte.” Clarify the order, quote the training total and handle a guest who remembers a different price.',
    '“Would you like the dry 2024 Beaumes-de-Venise red? We also list a sweet Muscat from Durban. I’d suggest the red for its generous fruit with the lamb and the orange in the jus. Let me verify the price before I pour.” Two glasses at '+price(red)+' come to '+price(red,2)+' before tax and tip.',
    'Here the jus brings star anise, orange and cinnamon. Describe the aromas without implying chilli heat. The by-the-glass page and the full list have shown different prices. Check the current service list and confirm the amount with the guest.','glass wine94 bdv durban',red);
  add('Blind flight · Glass one','Dry red. Deep ruby, violet, black pepper, blackberry and a hint of cured meat. Fresh acidity, firm fine tannins, moderate alcohol. Give a grape, region, two possible Certified appellations and one reason to reconsider.',
    'My first call is Syrah from the northern Rhône. Pepper and violet support the dark fruit, while the freshness and moderate warmth push me north. Côte-Rôtie and Saint-Joseph fit. Crozes-Hermitage is another possibility.',
    'Test Australian Shiraz as a competing explanation. More overt oak, fruit ripeness and heat would make me reconsider. Pepper alone cannot prove origin. The CMS Americas Certified list names those three northern French Syrah examples.','cmsRh rotie crozes');
  add('Blind flight · Glass two','Dry red. Ripe strawberry and kirsch, dried herbs, fuller body and a warm finish. Moderate acidity and less grip than the first glass. Give a Southern Rhône call, a rival and the limit of your conclusion.',
    'I’d lead with Grenache from the southern Rhône. The red fruit, warmth and softer grip fit Gigondas or Châteauneuf-du-Pape. I would also test a ripe New World Pinot Noir against the body, tannin and finish.',
    'Say what you tasted before naming a village. Syrah or Mourvèdre can deepen the colour and grip. These are constructed practice glasses. The Certified list gives both southern examples for Grenache.','cmsRh gig pape');
  if(half && damien) add('Read the bottle size','Two guests want one 150 ml glass each of Gigondas with lamb shank en croûte. Compare Raspail-Ay 2021 with La Louisianne 2023. Quote both and calculate the cost of 750 ml at the half-bottle rate.',
    '“The Raspail-Ay 2021 half is '+price(half)+' for 375 ml. It covers both glasses with 75 ml left. If you’d like more over dinner, Saint Damien’s La Louisianne 2023 is '+price(damien)+' for the full bottle.”',
    'Two halves cost '+price(half,2)+'. They are different wines and vintages. Confirm format, show both totals and let the guests choose. Ripe fruit and spice can echo the orange and cinnamon in the lamb jus.','wine94 gig',null,[['Raspail-Ay half',half],['La Louisianne',damien]]);
  if(graillot && chave) add('Across the hill at Tain','A guest calls Crozes-Hermitage “Chave’s second wine.” Use Graillot 2015 and Chave 2013 to correct the misunderstanding without giving a lecture.',
    '“They come from neighbouring appellations. The Graillot Crozes-Hermitage 2015 is '+price(graillot)+'. The Jean-Louis Chave Hermitage 2013 at '+price(chave)+' comes from the hill itself. Do you prefer a lighter touch or a more structured red?”',
    'Two producers and two origins. Crozes includes slopes and broad terraces. Hermitage also has varied soils. Check the colour, cellar condition and availability before promising how either mature wine will show.','crozes hill wine94',null,[['Graillot 2015',graillot],['Chave 2013',chave]]);
  if(amp && mouline) add('Same year, same cru','Rostaing Ampodium and Guigal La Mouline both read Côte-Rôtie 2012. The host asks what the extra money buys. Give the price difference and explain the white-grape rule without inventing a recipe.',
    '“Ampodium is '+price(amp)+'. La Mouline is a named site from Guigal at '+price(mouline)+', a difference of '+v92Cash(Math.abs(mouline.price-amp.price))+'. Are you looking for that particular vineyard or for the aromatic style of Côte-Rôtie?”',
    'Syrah must be at least 80%. If Viognier is included, the grapes ferment together. Guigal’s profile gives 89% Syrah and 11% Viognier. Confirm a vintage-specific sheet before applying that number to 2012.','mouline cote wine94',null,[['Ampodium',amp],['La Mouline',mouline]]);
  if(clape && amp) add('The all-Syrah request','For the lamb, a guest insists on a northern Rhône red whose appellation itself guarantees Syrah alone. Choose between Clape 2016 and Rostaing 2012. What if the host prefers the other producer?',
    '“I’d choose Auguste Clape Cornas 2016 at '+price(clape)+'. Cornas requires Syrah alone. Its savoury depth should work well with the lamb and spiced jus. I can also check the blend for Rostaing’s Côte-Rôtie at '+price(amp)+'.”',
    'Côte-Rôtie permits Viognier but does not require it. Ask whether the preference concerns grape composition or taste. Confirm the exact label before discussing the wine.','cornas cote',null,[['Clape Cornas',clape],['Rostaing',amp]]);
  if(perret) add('Aromatic white, no sweetness','A guest orders Gulf Fish Amandine and asks for a fragrant white with brisk acidity. Is André Perret 2019 an automatic choice? Give a guest sentence and a fallback.',
    '“The Perret Condrieu 2019 at '+price(perret)+' offers the kind of floral perfume you enjoy. Viognier can feel quite broad. Would you prefer that texture with the Marcona almonds, or a sharper citrus finish with the preserved lemon butter?”',
    'Check maturity, actual sweetness and acidity. If briskness matters most, look for a verified dry, high-acid alternative such as Chablis within budget. Stone-fruit aroma by itself does not establish residual sugar.','cond wine94',null,[['Perret 2019',perret]]);
  if(crau && beau) add('Two stories from Châteauneuf','For a collector, contrast Vieux Télégraphe La Crau 2014 and Beaucastel 2007. Give a site clue, one vintage-specific blend fact and a question about condition.',
    '“La Crau 2014 at '+price(crau)+' is a chance to explore a stony plateau. Beaucastel 2007 at '+price(beau)+' gives equal billing to Grenache and Mourvèdre at 30% each. May I check storage history and the bottle’s condition for you?”',
    'Round stones are one landscape. Sand and limestone also occur in the appellation. For the older wine, inspect fill and seepage, confirm the release and consider sediment separately from the need for air.','terroirRh beau dec95',null,[['La Crau 2014',crau],['Beaucastel 2007',beau]]);
  if(pegau) add('A guest sends it back','A guest finds a medicinal smell in Pégau Cuvée Réservée 2020. Respond immediately. What do you check before suggesting a cause or opening another bottle?',
    '“Thank you for telling me. I’ll pause service, bring a fresh glass and check the wine with our sommelier.” Compare a clean glass and a fresh sample. Keep the bottle and follow house replacement policy.',
    'A bandage-like note may suggest 4-ethylphenol associated with Brettanomyces. One descriptor cannot diagnose the problem. This is a hypothetical complaint and makes no claim about this producer or vintage.','phenol',null,[['Pégau 2020',pegau]]);
  add('A white Gigondas arrives','The guest believes Gigondas makes only red and rosé. Which first vintage and grape minimum support a white order? Could a 2022 white from a Gigondas producer carry the same cru name?',
    '“White Gigondas joined the appellation in 2023. Clairette Blanche must account for at least 70%. May I show you the year and appellation on the label?”',
    'A producer in Gigondas could have made white wine earlier under another designation. Check the actual AOC. For a second recent change, Laudun became a standalone cru in 2024.','gig gigLaw laud');
  if(muscat) add('Finish with the lemon tart','Three guests order the paired wine with lemon tart. Quote the training total, explain the source of sweetness and respond if they want an unfortified wine.',
    '“The 2021 Domaine de Durban Muscat de Beaumes-de-Venise is '+price(muscat)+' a glass, '+price(muscat,3)+' for three. Its floral citrus notes echo the yuzu. It’s fortified, so if you’d prefer an unfortified dessert wine I’ll check another option and its price.”',
    'Grape spirit interrupts fermentation, preserving natural grape sugar. Check the balance after a bite of meringue. Verify the current pour and price before serving. The Durban red would give a very different finish.','tart musc durban',muscat);
  return cards;
}
