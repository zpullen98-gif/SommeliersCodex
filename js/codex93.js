/* Champagne • shared editorial corrections for the four banks.
   Keep the rewritten bank IDs (bookmarks, missed cards and progress).
   See V93.sources below. France, cahier des charges ch. I §§ II, V, VIII, IX.
   EU 2019/33 art. 47 and Annex III, A. */
var V93 = {
  sources: {
    aoc:['Champagne AOC · French specification (PDF)','https://info.agriculture.gouv.fr/boagri/document_administratif-677d59b2-d392-4220-9fa3-e65dbc723244/telechargement'],
    sugar:['EU · Art. 47 and Annex III A','https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02019R0033-20250118'],
    glass:['Brennan’s · Check the list','https://www.brennansneworleans.com/menus/cocktails/'],
    rose:['Comité Champagne · Rosé','https://www.champagne.fr/en/champagne-tasting/choosing-your-champagne/champagne-rose'],
    krug:['Krug · Grande Cuvée 172ème','https://www.krug.com/en-us/champagne/krug-grande-cuvee-172eme-edition'],
    press:['Comité Champagne · Press fractions (PDF)','https://www.champagne.fr/system/files/2022-10/The%20Champagne-making%20process.pdf'],
    rd:['Bollinger · R.D.','https://www.champagne-bollinger.com/en/the-collection/bollinger-rd'],
    clos:['Krug · Clos d’Ambonnay','https://www.krug.com/fr/krug-clos-dambonnay'],
    harvest:['Comité Champagne · 2025 harvest','https://www.champagne.fr/fr/approfondir/mediaroom/communique-presse-champagne/la-champagne-confiante-et-responsable']
  },
  rounds: {}, changed: []
};
(function () {
  if (typeof LEVELS === 'undefined') return;
  var nature = 'Brut Nature requires under 3 g/L in the finished wine and no sugar added after the second fermentation. Extra Brut covers 0 to 6 g/L inclusive. The ranges overlap.',
      timing = 'Count from tirage, when the wine is bottled for its second fermentation. Disgorgement must wait 12 months. Minimum total time to consumer release is 15 months for NV and 36 for vintage.',
      grapes = 'The 2025 specification lists eight principal varieties. Add Chardonnay rose to the traditional seven. Voltis has separate status as an adaptation variety under agreement.',
      extra = ['0 to 6','0-6','zero to six','up to 6','no more than 6','up to six','six or less','between 0 and 6','between zero and six','0 through 6','0 to 6 inclusive'],
      cru = ['Ambonnay','Avize','Aÿ','Beaumont-sur-Vesle','Bouzy','Chouilly','Cramant','Louvois','Mailly-Champagne (Mailly)','Le Mesnil-sur-Oger (Mesnil-sur-Oger)','Oger','Oiry','Puisieulx','Sillery','Tours-sur-Marne','Verzenay','Verzy'],
      rare = ['Arbane (Arbanne)','Petit Meslier','Pinot Blanc','Pinot Gris (Fromenteau)','Chardonnay rose'];
  function range() {
    return extra.flatMap(function (a) { return ['', ' g/L',' grams per litre',' grams per liter',' grams'].map(function (u) { return a+u; }); });
  }
  var edits = {
    'i-q0b7jqzx':{exp:'Petit Meslier, Arbane, Pinot Blanc and Pinot Gris join Chardonnay, Meunier and Pinot Noir in the traditional seven. '+grapes},
    'i-8gg0tktu':{q:'Under the standard Champagne press limit, how much must from a 4,000 kg marc may qualify for the appellation?',exp:'102 L per 160 kg. Divide 4,000 by 160, then multiply 25 by 102. This measures press extraction, a different limit from vineyard yield in kg/ha.'},
    'i-bi2eqb47':{exp:'The cuvée is the first 2,050 L. The following 500 L of taille brings the permitted total to 2,550 L. In this context cuvée names a press fraction.'},
    'i-z88a3ihg':{q:'A Champagne finishes at 2 g/L. Which term specifically requires that no sugar was added after the second fermentation?',exp:nature},
    'i-22veqmmw':{q:'Which harvest supplies the base wines of a vintage Champagne?',opts:['At least 85% from the year on the label','Only the year on the label','Any year that received no dosage','Any of the last five harvests'],exp:'A producer chooses whether to declare a year. The single year rule concerns the grapes for the base wines, with separate provisions for permitted practices and the tirage and expedition liqueurs.'},
    'i-s7uvjnhr':{exp:timing},
    'i-hr9gfype':{q:'How long after tirage must vintage Champagne wait before release to consumers?',exp:timing},
    'i-7ic0tewj':{exp:'The date starts the clock on ageing off the lees. To calculate time on the lees, ask for the tirage date too.'},
    'i-40g3jww6':{q:'Which sensory description could suggest extended lees ageing in Champagne?',opts:['All bubbles have disappeared','A guaranteed rise in pressure','Creamy mousse and a brioche aroma','Intense tannin from grape skins'],exp:'Yeast breakdown can contribute texture and bready notes. Bubble size alone cannot date the wine.'},
    'c-qn30vltu':{exp:'The specification names 17 communes eligible for Grand Cru. These also qualify for Premier Cru alongside 42 additional communes. The designation concerns grape origin. Ask about producer and site before predicting style.'},
    'c-ghgq460f':{q:'Two Champagnes each finish at 5 g/L. One says Brut and one Extra Brut. Why can both labels be correct?',opts:['The two permitted bands overlap at 5 g/L','Brut describes acidity','Each producer defines the bands','Extra Brut means that no sugar was added'],exp:'Brut is under 12 g/L. Extra Brut spans 0 to 6. When two terms apply, choose one. The 3 g/L labelling tolerance in Article 47 does not rewrite the categories in Annex III.'},
    'c-fgcif6ll':{accept:range(),exp:nature+' The label alone cannot tell you which of two glasses tastes drier.'},
    'c-pw3yylcr':{q:'An operator produces or buys 10,000 L of wine from one Champagne harvest. What volume can carry the vintage at most under the 80% rule?',opts:['10,000 L','8,000 L','2,000 L','5,000 L'],exp:'Multiply the operator’s volume from that year by 0.80. This limits how much can be declared. The base blend within each vintage bottle still comes from that harvest alone.'},
    'c-xgpxxw4s':{q:'Two bottles from one tirage were disgorged eight years ago and last month respectively. Which comparison can you defend before tasting?',opts:['The recent release is necessarily more evolved','The older disgorgement has gained sugar','Their aromas will be identical','The first has aged longer off lees and may show more mature notes'],exp:'Two clocks matter. Longer on lees allows more time for autolysis. Oxygen exposure, closure and storage can influence development after disgorgement. Taste before promising a particular aroma.'},
    'c-8m9lyct2':{exp:'Fromenteau is a local name for Pinot Gris. Count them once. '+grapes},
    'c-j1q6661e':{exp:'Arbane is a late ripener associated with the Aube. Compare it with the other historic rarities, Petit Meslier, Pinot Blanc and Pinot Gris. '+grapes},
    'c-x7wv6kko':{q:'The same Champagne base is released in two versions, Brut and Brut Nature. What should you check before attributing differences to dosage?',opts:['Which bottle has the taller punt','Final sugar, disgorgement date and storage history','Which version is always more alcoholic','The assumption that Brut must have more than 6 g/L'],exp:'Compare like with like. The sugar bands overlap, and time in bottle after disgorgement can also change how the wines show.'},
    'a-zaksjdys':{q:'Vintage Champagne. Give minimum months before disgorgement and minimum total months to release, in that order (two numbers).',ex:1,accept:['12 36','12 and 36','12 months 36 months','12 months and 36 months','12 months lees 36 total','12 on lees 3 years total','12 months on lees 36 months total','12 months 3 years'],ans:'12, 36',exp:timing},
    'a-pnip9bif':{q:'Besides Chardonnay, Pinot Noir and Meunier, name two other principal varieties in the 2025 Champagne specification. Separate with commas.',list:1,items:rare,need:2,ans:'Arbane, Petit Meslier, Pinot Blanc, Pinot Gris, Chardonnay rose',accept:[],exp:grapes+' Fromenteau counts as Pinot Gris.'},
    'a-206dpbh5':{q:'Name three distinct Grand Cru villages of Champagne. Separate with commas.',list:1,items:cru,need:3,ans:cru.map(function(x){return x.split(' (')[0];}).join(', '),accept:[],exp:'Build a mental route. Try Avize and Cramant for Chardonnay in the Côte des Blancs, then Bouzy for Pinot Noir on the Montagne de Reims. Oger and Le Mesnil-sur-Oger count separately.'},
    'a-dyyfizu5':{q:'A finished Champagne is exactly 6 g/L. What is the narrowest EU sweetness band it qualifies for?',ex:1,accept:['extra brut','extrabrut'],ans:'Extra Brut',exp:nature},
    'a-ubyyg5my':{q:'Rosé d’assemblage blends red and white base wines. Name the alternative that draws pink must from black grapes after brief skin contact.',ex:1,accept:['saignee','rose de saignee','bleeding','saignee method','la saignee'],ans:'Rosé de saignée',exp:'Colour and some phenolics extract during maceration. In assemblage the cellar master blends in still red wine such as Pinot Noir before tirage. The shade in the glass cannot prove which route was used.'},
    'a-ilmo2vk1':{exp:'Extra Dry sits at 12 to 17 g/L, above Brut (under 12). Sec spans 17 to 32, Demi-Sec 32 to 50 and Doux over 50. '+nature},
    'm-i9si96sy':{q:'Which post-disgorgement liqueur can adjust sweetness, and which label term requires under 3 g/L with no sugar added after secondary fermentation? Give both in order.',ex:1,accept:['liqueur d expedition brut nature','liqueur d expedition and brut nature','expedition liqueur brut nature','liqueur d expedition dosage zero','liqueur d expedition pas dose'],ans:'Liqueur d’expédition, Brut Nature',exp:'Distinguish the liqueur de tirage, used to initiate secondary fermentation. '+nature},
    'm-6f0suvfm':{q:'Which house built the 172ème Édition of its Grande Cuvée around the 2016 harvest, blending 146 wines from 11 years?',ex:1,accept:['krug','maison krug','champagne krug'],ans:'Krug',exp:'A base year can anchor a multi-year blend. The edition number identifies a particular composition. It is not a vintage declaration.'},
    'm-pgwwavp3':{q:'Champagne AOC, chapter I §VIII. Give the base rendement then the rendement butoir in kg/ha. Enter two figures in order.',ex:1,accept:['12400 15500','12,400 15,500','12400 and 15500','12,400 and 15,500','12400 kg/ha 15500 kg/ha','12,400 kg/ha 15,500 kg/ha'],ans:'12,400 and 15,500 kg/ha',exp:'The base is 12,400 kg/ha and the absolute ceiling 15,500 kg/ha. Distinguish the annual marketable yield, set at 9,000 kg/ha in 2025.'},
    'm-3sbkvxbg':{q:'A Champagne has 2 g/L residual sugar. One gram was added after disgorgement. Which stricter category is excluded by the addition despite the low final sugar?',ex:1,accept:['brut nature','dosage zero','pas dose','zero dosage','non dose'],ans:'Brut Nature',exp:nature+' The category alone cannot predict oxidation or longevity.'},
    'm-y8fyb7c0':{q:'A Champagne producer declares 2012. What percentage of the base wine can come from a 2011 reserve, excluding liqueurs?',ex:1,accept:['0','0 percent','zero','zero percent','none'],ans:'0%',exp:'The decision belongs to each producer. The 80% limit on volume eligible for declaration never permits a 20% reserve component from another harvest.'},
    'm-cqhxhhdw':{q:'Two bottles share a tirage date. Which cellar event ends bottle ageing on the lees and starts the interval to compare under the final closure?',ex:1,accept:['disgorgement','degorgement','disgorging','le degorgement'],ans:'Disgorgement',exp:'Consider Bollinger R.D. The house releases an older vintage soon after removing the lees. Compare the date with the earlier release, then ask about storage and taste the bottle. An earlier disgorgement alone cannot set a drink-by date.'},
    'm-d2cd41kj':{q:'A Champagne blend draws only from Grand Cru sites and one Premier Cru village outside the Grand Cru list. Which of those two designations may it carry based on origin?',ex:1,accept:['premier cru','1er cru','premier cru only'],ans:'Premier Cru',exp:'The 17 Grand Cru villages also qualify for Premier Cru, along with 42 other villages. The rating applies at village level. A named parcel gives more precise origin, while grower, exposure and cellar choices help explain differences in the glass.'},
    'm-d077yslc':{q:'You have 25 standard press loads of 4,000 kg. Give the maximum total litres of cuvée, then taille. Enter two figures in order.',ex:1,accept:['51250 12500','51,250 12,500','51250 and 12500','51,250 and 12,500','51250 L 12500 L','51,250 L 12,500 L'],ans:'51,250 L and 12,500 L',exp:'Multiply 2,050 L and 500 L separately by 25. Check your answer against 25 × 2,550 L, or 63,750 L. This is the volume of eligible must before cellar losses.'},
    'm-39jq4qg6':{q:'A guest enjoyed Krug Clos du Mesnil. For the house’s other walled single parcel on the Montagne de Reims, give the grape and village in that order.',ex:1,accept:['pinot noir ambonnay','pinot noir and ambonnay','pinot noir from ambonnay','pinot noir clos d ambonnay','pinot noir in ambonnay'],ans:'Pinot Noir, Ambonnay',exp:'Clos d’Ambonnay is a 0.68 ha parcel of Pinot Noir. Contrast the Chardonnay of Clos du Mesnil. Both are single-parcel, single-vintage wines, unlike the multi-year Grande Cuvée.'},
    'm-wdl1vpqr':{q:'If warmer conditions advance grape maturity, in which direction might a Champagne grower move the picking date to retain acidity?',ex:1,accept:['earlier','pick earlier','harvest earlier','earlier harvest','earlier picking'],ans:'Earlier',exp:'Taste for flavour development alongside sugar, acidity and fruit health. A warmer season cannot tell you the final dosage. That decision follows tasting of the wine.'}
  };
  Object.keys(LEVELS).forEach(function (level) {
    LEVELS[level].bank.forEach(function (q) {
      if (!edits[q.id]) return;
      Object.assign(q,edits[q.id]);
      V93.changed.push(q.id);
    });
  });
})();

/* Short village names (Aÿ), overlapping names (Oger) and synonyms need
   whole entries. Preserve the list tally used by review and missed cards. */
if (typeof gradeList === 'function' && typeof saListSpec === 'function' && typeof LEVELS !== 'undefined') {
  var _v93GradeList = gradeList;
  var v93Sets = LEVELS.advanced.bank.filter(function (q) {
    return q.id === 'a-pnip9bif' || q.id === 'a-206dpbh5';
  }).map(function (q) { return q.items.join('|'); });
  gradeList = function (sp, text) {
    if (!sp || !sp.items || !v93Sets.includes(sp.items.join('|'))) return _v93GradeList.apply(this,arguments);
    var entries = String(text || '').split(/[,;·/&\n]|\band\b/i).map(norm).filter(Boolean);
    var denied = negatedAgainst(norm(text || ''),'');
    var hit = [], missed = [];
    sp.items.forEach(function (item) {
      var names = [item].concat(item.split(/[()]/)).map(norm).filter(Boolean);
      if (!denied && names.some(function (s) { return entries.includes(s); })) hit.push(item);
      else missed.push(item);
    });
    var exact=(typeof V97!=='undefined' && V97.sets.includes(sp.items.join('|'))) || (typeof V95!=='undefined' && V95.sets.includes(sp.items.join('|'))) || (typeof V96!=='undefined' && V96.sets.includes(sp.items.join('|')));
    var extra=exact && entries.length>hit.length;
    return {hit:hit,missed:missed,n:hit.length,need:sp.need,total:sp.items.length,extra:extra,ok:hit.length>=sp.need && !extra};
  };
}

/* Reference links belong after the answer, and stay out of exam mode. */
function v93References(keys) {
  var refs=v91Node('p','v91-hint');
  keys.forEach(function(id,i){
    var r=V93.sources[id], link=v91Node('a','',r[0]);
    link.href=r[1];link.target='_blank';link.rel='noopener noreferrer';
    if (i) refs.append(' · ');
    refs.append(link);
  });
  return refs;
}
function v93Reading(id) {
  if (['i-z88a3ihg','c-ghgq460f','c-fgcif6ll','a-dyyfizu5','a-ilmo2vk1','m-i9si96sy','m-3sbkvxbg','c-x7wv6kko'].includes(id)) return ['sugar'];
  if (['i-8gg0tktu','i-bi2eqb47','m-d077yslc'].includes(id)) return ['press'];
  if (['m-cqhxhhdw','i-7ic0tewj','c-xgpxxw4s','i-40g3jww6'].includes(id)) return ['rd'];
  return ({'m-39jq4qg6':['clos'],'m-6f0suvfm':['krug'],'a-ubyyg5my':['rose'],'m-pgwwavp3':['aoc','harvest'],'m-wdl1vpqr':[]})[id] || ['aoc'];
}
if (typeof revealBlock === 'function' && typeof v52ExamInProgress === 'function') {
  var _v93Reveal=revealBlock;
  revealBlock=function(q){
    var box=_v93Reveal.apply(this,arguments);
    if (q && ((typeof V95!=='undefined' && V95.refs[q.id]) || (typeof V97!=='undefined' && V97.refs[q.id]) || (typeof V96!=='undefined' && V96.refs[q.id])) && S.saList && S.saList.extra && box.querySelector('.listgrade')) {
      var verdict=box.querySelector('.verdict');
      if (verdict) verdict.textContent='Check for a repeated, misspelled or extra name.';
    }
    var reading=q && ((typeof V97!=='undefined' && V97.refs[q.id]) || (typeof V96!=='undefined' && V96.refs[q.id]) || (typeof V95!=='undefined' && V95.refs[q.id]) || (typeof V94!=='undefined' && V94.refs[q.id]));
    if (q && (reading || V93.changed.includes(q.id)) && !v52ExamInProgress()) {
      var refs=reading || v93Reading(q.id), exp=box.querySelector('.exp');
      if (exp && refs.length) exp.after(v93References(refs));
    }
    return box;
  };
}

function v93Cases() {
  var cards = [], rows = v92Cases();
  function get(id) { return rows.find(function(x) { return x.id === id && v92Price(x.w)>0; }); }
  function cash(c,n) { return v92Cash(v92Price(c.w)*(n || 1)); }
  function add(title,question,answer,why,refs,pour) {
    cards.push({title:title,q:question,a:answer,why:why,refs:refs,pour:pour && pour.id});
  }
  var house=get('dbz9e960'), rare=get('t1pktzym'), pink=get('rygz99uh'), argyle=get('nb66m5o8');
  if (house && rare && v92Price(rare.w)>v92Price(house.w)) {
    add('An anniversary toast','“Two glasses of real Champagne. We can spend '+cash(house,2)+' before tax and tip. What would you choose?”',
      '“I’d suggest Brennan’s Essential, our Extra Brut Champagne by Piper-Heidsieck. It’s '+cash(house)+' a glass, so two come to '+cash(house,2)+'. May I bring those for your toast?”',
      'Confirm the total and wait for assent. Two Rare Millésime 2012 pours would be '+cash(rare,2)+'. A different sparkling region would miss the request. Check today’s prices before quoting.', ['glass'],house);
    add('Read the sweetness','“Is your Essential definitely drier than the Rare? I usually order Extra Dry.”',
      '“Extra Dry actually allows more sugar than Brut. Essential is Extra Brut, so it has a low sugar limit. The two Champagne ranges overlap. What do you enjoy most about your usual glass?”',
      'Extra Dry spans 12 to 17 g/L. Brut is under 12 and Extra Brut is 0 to 6 inclusive. Both Champagnes could finish at 5. Acidity can change the impression of sweetness. Ask for the technical sheets before quoting exact sugar.', ['sugar','glass'],house);
    add('A single year','“Why step up to the '+cash(rare)+' glass? Does 2012 mean it’s been on the lees since then?”',
      '“Rare Millésime gives you the character of one harvest, 2012, by the glass. The year tells us when the grapes were grown. I’d need the bottling and disgorgement dates to tell you the time on lees.”',
      'Distinguish the list’s Coravin service from the wine’s ageing. Vintage Champagne needs 36 months from tirage to release. NV needs 15. The earliest disgorgement for either is 12 months after tirage. The extra spend buys a different experience, with no guarantee of preference.', ['glass','aoc'],rare);
  }
  if (pink && argyle) {
    add('A pink request','“My friend wants French pink bubbles at '+cash(pink)+' a glass. Is the rosé a Champagne? And what’s the Oregon wine?”',
      '“Pierre Sparr is a Brut Rosé Crémant from Alsace in France at '+cash(pink)+'. The Argyle is a vintage Brut from Oregon’s Willamette Valley at '+cash(argyle)+'. Would you prefer the French rosé?”',
      'Name the place before the method. Neither glass comes from Champagne. If the guest specifically wants Champagne, ask before switching regions and check the bottle list.', ['glass'],pink);
  }
  add('Colour in the cellar','“Rosé Champagne looks darker in this glass. Does that prove the skins stayed in longer?”',
    '“There are two ways to get that colour. The cellar can blend in red wine or let dark grape skins colour the juice. I’d check how this cuvée was made.”',
    'In rosé d’assemblage, still red wine joins the white base before tirage. For saignée, draw off coloured juice after maceration. Neither shade nor price proves the technique.', ['rose']);
  add('The edition trap','“Krug Grande Cuvée 172ème was built around 2016. Should I call it a 2016 vintage?”',
    '“I’d call it the 172nd edition. The house built it around 2016 using 146 wines from eleven different years. The edition identifies that particular blend.”',
    'Separate a base year from a declared vintage. If an operator buys or produces 10,000 L in one year, at most 8,000 L can be declared vintage. The other 20% is not an allowance for older wine in that bottle.', ['krug','aoc']);
  add('The examiner follows up','A grower quotes 9,000 kg/ha for 2025. A colleague says 12,400 and another says 15,500. Reconcile all three. Then give the standard press limit per 4,000 kg.',
    '9,000 kg/ha was the 2025 marketable yield. The specification sets the base at 12,400 kg/ha and the absolute ceiling at 15,500 kg/ha.',
    'Switch units at the press. A 4,000 kg marc gives at most 2,550 L of eligible must at 102 L per 160 kg. Separate 2,050 L of cuvée from 500 L of taille. A vineyard yield cannot tell you the final bottle count.', ['aoc','press','harvest']);
  return cards;
}

function v93Mount(anchor,region,number,cards) {
  var key = region + cards.map(function(x){return x.title;}).join('|');
  var round = V93.rounds[key] || (V93.rounds[key]={queue:cards.map(function(_,i){return i;}),show:false});
  var box = v91Node('section','v91-lesson');
  box.id='v'+number+'-practical';
  var fold = v91Fold(region+' at the table · '+cards.length+' challenges',region.toLowerCase()+'-practical',[box],false);
  anchor.after(fold);
  function draw(focus) {
    var c = cards[round.queue[0]], title = v91Node('h3','secgroup',c ? c.title : 'Round complete');
    title.style.scrollMarginTop='76px';
    box.replaceChildren(title);
    if (!c) {
      box.append(v91Node('p','','You cleared all '+cards.length+' challenges. Try a guest case without a script.'),
        v92Bar(v92Entry('On the floor','A'),v91Btn('Practise again',function(){
          round.queue=cards.map(function(_,i){return i;});draw(true);
        })));
    } else {
      box.append(v91Node('p','v91-hint',(cards.length-round.queue.length)+' of '+cards.length+' cleared · Answer aloud'),v91Node('p','',c.q));
      if (!round.show) box.append(v91Btn('Reveal answer',function(){round.show=true;draw(true);},'reveal'+number,true));
      else {
        box.append(v91Node('h4','secgroup','Model answer'),v91Node('p','',c.a),v91Node('h4','secgroup','Why it works'),v91Node('p','',c.why));
        var refs=v93References(c.refs);
        var next = function(retry){
          var n=round.queue.shift();
          if (retry) round.queue.push(n);
          round.show=false;draw(true);
        };
        box.append(refs,v92Bar(v91Btn(round.queue.length===1?'Finish':'Got it · Next',function(){next(false);},'got'+number,true),
          v91Btn(round.queue.length===1?'Try again':'Review later',function(){next(true);},'retry'+number),
          c.pour && v92Entry('Rehearse this pour','A',c.pour)));
        if (c.links && c.links.length) box.append(v92Bar.apply(null,c.links));
      }
    }
    if (focus) v91Land(title);
  }
  draw(false);
}
if (typeof render === 'function' && typeof v92Cases === 'function') {
  var _v93Render=render;
  render=function(){
    var result=_v93Render.apply(this,arguments);
    var root=typeof document !== 'undefined' && document.getElementById && document.getElementById('view');
    if (!root || root.nodeType!==1 || !root.querySelector || root.querySelector('#v93-practical,#v94-practical,#v95-practical,#v96-practical,#v97-practical')) return result;
    var anchor, house=S.view==='brennans';
    function subject(id) {
      return S.view==='cmssubject' && root.querySelector('.v53-subject[data-subject="'+id+'"]');
    }
    var burgundy=typeof v94Cases==='function' && (house || subject('burgundy'));
    var loire=typeof v97Cases==='function' && (house || subject('loire'));
    var rhone=typeof v96Cases==='function' && (house || subject('rhone'));
    var bordeaux=typeof v95Cases==='function' && (house || subject('bordeaux'));
    if (S.view==='champagne' || house) anchor=root.querySelector('#dinner-pairings') || root.querySelector('.v48-nav + .v91-tools') || root.querySelector('.v48-nav');
    if (S.view==='cmssubject' && (burgundy || bordeaux || rhone || loire || subject('champagne'))) anchor=root.querySelector('#v91-lesson') || root.querySelector('.viewhead');
    if (anchor) {
      // A direct link to Certified can paint before the restaurant data arrives.
      var mount=function(){
        if (!anchor.isConnected || root.querySelector('#v93-practical,#v94-practical,#v95-practical,#v96-practical,#v97-practical')) return;
        if (burgundy) v93Mount(anchor,'Burgundy',94,v94Cases());
        if (bordeaux) v93Mount(anchor,'Bordeaux',95,v95Cases());
        if (rhone) v93Mount(anchor,'Rhône',96,v96Cases());
        if (loire) v93Mount(anchor,'Loire',97,v97Cases());
        if (house) {
          // Keep the individual rounds and their reveal state independent.
          var rows=Array.from(root.querySelectorAll('.v91-lesson[id$="-practical"]'));
          if (rows.length) {
            var regionList=v91Node('section','regional-service');
            regionList.setAttribute('aria-label','Regional service challenges');
            anchor.after(regionList);
            rows.reverse().forEach(function(row){
              var fold=row.closest('details');
              var summary=fold.querySelector('summary');
              summary.textContent=summary.textContent.replace(' at the table','');
              regionList.appendChild(fold);
            });
          }
        }
        if (!house && !burgundy && !bordeaux && !rhone && !loire) v93Mount(anchor,'Champagne',93,v93Cases());
      };
      if (!v73House() && typeof V27_BOOT_PACK !== 'undefined' && V27_BOOT_PACK) Promise.resolve(V27_BOOT_PACK).then(mount,mount);
      else if (!v73House() && typeof V27_LAST !== 'undefined' && V27_LAST) Promise.resolve(V27_LAST).then(mount,mount);
      else mount();
    }
    return result;
  };
}
