/* Brennan’s service cases. Keys refer to records, never positions in the list.
   Wine, dish, service, covers, maximum, guest, identity, pitch, challenge, coaching, comparison. */
var V92_CASES = [
  ["dbz9e960","1q0xk7jv","B","2","65","Our usual is Champagne. Can we keep the finish especially dry with the eggs?","Extra Brut Champagne","The bubbles refresh after hollandaise, and the dry finish makes room for the bacon and wine sauce.","Why spend more than on Argyle?","The request is for Champagne itself. Ask whether origin or simply a dry sparkling style matters before suggesting Oregon.","nb66m5o8"],
  ["rygz99uh","bqznncn6","B","3","55","We love pink bubbles with a little fruit. Is there something French outside Champagne?","Alsace · sparkling rosé","I’d bring a sparkling rosé. Its fruit suits the tasso, and the bubbles lift the fried grit cake.","Can I call this pink Champagne?","Introduce Crémant d’Alsace by its own name. Check how much heat they enjoy before offering a dry sparkling wine with the Creole sauce.","fesbm1v5"],
  ["t1pktzym","5p5b1hjn","D","2","155","A birthday toast. We’d love a single vintage of Champagne by the glass.","Champagne · 2012","I’d suggest the 2012 Rare. The lively finish plays against the brown butter while the crab stays delicate.","What must happen before committing to this pour?","Confirm the vintage, condition and Coravin availability with the team. Quote the full cost for two and wait for consent. The house Extra Brut changes the vintage request.","dbz9e960"],
  ["nb66m5o8","k84u864v","B","3","45","Three American sparkling wines by the glass, all the same please.","Willamette Valley · Brut","I like the Oregon Brut here. The bubbles lighten the miso butter, and a fresh finish picks up the lemon with the crab.","What if the guest asks for the cheapest Champagne?","This is American sparkling wine. Price the house Champagne separately and ask permission before changing the budget.","dbz9e960"],
  ["5luyxb98","vbtv3rru","B","2","30","We like German whites with fragrance and freshness. How would that work with the glaze?","Mosel · Riesling","I’d try the Mosel Riesling. Its freshness cuts through the duck, and I’d check how the fruit balances that mustard maple syrup.","Can you promise an off-dry exam example?","Check sweetness and the label. The Certified German example calls for an off-dry Kabinett or Spätlese from Mosel or Rheingau. Old Vines alone settles neither point.","4cjw44md"],
  ["4cjw44md","k84u864v","B","2","32","Something still from Oregon, with a gentler aromatic profile than Sauvignon Blanc.","Willamette Valley · Pinot Gris","I’d choose the Oregon Pinot Gris for its orchard fruit. It meets the sweetness of the corn without losing the crab.","Is this the Court’s Pinot Grigio example?","Same variety, different place. For Certified, compare with Friuli or Trentino-Alto Adige. Judge body and ripeness in the glass before predicting style.","naty4r19"],
  ["naty4r19","1bvercoh","B","3","50","We’d like a lively coastal Spanish white. Will it stand up to the pecans?","Rías Baixas · Albariño","I’d pour Albariño. The bright finish freshens the pecan chermoula, and a little fruit softens the bitter edge of the chicory.","Is the appellation enough for a tasting flight?","Rías Baixas fits the Certified region. Verify an unoaked example and taste for acid, fruit and texture before choosing it for a blind flight.","2zij5duw"],
  ["2zij5duw","fs311zha","B","2","30","A still Loire white with a green, citrusy edge, please.","Val de Loire · Sauvignon Blanc","I’d go with Loire Sauvignon Blanc. Its herbal side works with the spinach and its freshness lifts the rich sauce.","Is it Sancerre? What about the artichoke?","Val de Loire alone cannot establish Sancerre or Pouilly-Fumé, the two French Certified examples. Artichoke can shift perceived sweetness. Check a bite with the wine.","5luyxb98"],
  ["uw1bb9ax","l5877hs6","D","2","36","We want California Chardonnay, with enough weight for the mustard cream.","Sta. Rita Hills · Chardonnay","I’d serve the Gainey. Chardonnay has the weight for the cream, and I’d look for enough freshness to lift the fried crust.","What would make this a good Certified comparison?","Sta. Rita Hills is in the Central Coast. Verify new oak for the exam style. Creaminess alone cannot tell you which barrels were used.","vd2rxnay"],
  ["vd2rxnay","px8l7owr","D","2","95","Could we try a mature white Burgundy from a premier cru without buying a bottle?","Meursault · Genevrières","Let me check the 2007 Meursault. If it’s still fresh, I like its texture with the Marcona almond crumble and its lift with the preserved lemon butter.","How would you defend serving an older white?","Check the actual pour for freshness and condition first. Genevrières is the site, Meursault the village. A premier cru label cannot guarantee condition or new oak.","uw1bb9ax"],
  ["fesbm1v5","nbgv2z2c","D","2","35","We’d like a pink wine from Provence, no bubbles. Will it work with the sauce?","Côtes de Provence · still rosé","I’d choose Minuty. Its fruit complements the shrimp and the fresh finish lightens the fried polenta.","What if the sauce is particularly hot?","Ask about heat tolerance. A dry rosé may make the heat stand out. Check a Riesling for sweetness before offering it as a softer option.","5luyxb98"],
  ["y0ihoyc7","jlc7ybty","D","2","40","We enjoy Pinot Noir from Burgundy. Could we keep it light with the tartare?","Bourgogne · Pinot Noir","I’d go with the Bourgogne. The red fruit and gentle grip keep the beef in focus, even with pepper and rye.","What can you infer from Bourgogne?","This is regional Burgundy. For the French Certified Pinot Noir example seek village or premier cru in the Côte d’Or. The Pommard would change the budget.","3yc5tjh0"],
  ["3yc5tjh0","u34mwyw8","D","2","115","Is there a mature premier cru red from the Côte de Beaune we can taste?","Pommard · Les Grands Épenots","I’d check our 2007 Pommard. A savoury bottle with some freshness left would suit the braised meat and smoky bacon.","Name the site and assess the risk.","Les Grands Épenots is the premier cru in Pommard. Confirm the pour is sound and still has fruit for the lemon crumbs. Explain the change in age and rank if switching to Bourgogne.","y0ihoyc7"],
  ["j69emzt9","00p5tuen","D","2","40","A southern Rhône red for the lamb shank. I remember a name that’s also on your dessert list.","Beaumes-de-Venise · red","I’d choose the Durban red. Its dark cherry fruit suits the slow-cooked lamb, and its peppery edge picks up the star anise in the jus.","Which look-alike could lead to a wrong pour?","Confirm the dry red and vintage. The same producer also makes a sweet Muscat. Certified Grenache examples come from Gigondas or Châteauneuf-du-Pape.","rr3vq91n"],
  ["qwrup3j0","4jee8o34","B","2","35","A Bordeaux blend by the glass for our steaks, please.","Bordeaux Supérieur · red blend","I’d pour Moulin d’Issan. The grip suits the steak and the dark fruit works nicely with the smoked potato and béarnaise.","Does the estate name establish the appellation?","Use Bordeaux Supérieur as listed. Do not upgrade it to Margaux. For Certified Cabernet in Bordeaux, look for Haut-Médoc or Graves and verify new oak.","af3v92ea"],
  ["rr3vq91n","u34mwyw8","D","3","50","We want a red from Piedmont with freshness for the pasta. Nothing too drying.","Asti · Barbera","I’d choose Barbera. Its bright acidity refreshes after the pork and short rib, with enough fruit for the smoky bacon.","Why avoid selling this as a lighter Barolo?","Barbera and Nebbiolo are different varieties. Contrast the grip of Barolo or Barbaresco with Barbera’s usual emphasis on acidity. Verify the exact designation on the bottle.","y0ihoyc7"],
  ["af3v92ea","8onx3lq1","D","2","50","A California Cabernet with some structure to share over two glasses.","Sonoma County · Cabernet Sauvignon","I’d bring the Sonoma Cabernet. Its dark fruit and firm finish can stand up to the roasted depth of the espagnole.","What part of this pairing could go wrong?","Tenderloin is lean. Let the sauce guide the weight and ask about tannin tolerance. For the Certified Sonoma example, verify new oak before using it.","qwrup3j0"],
  ["u0ey048y","w6h1p19m","S","2","35","We want the listed Hungarian pairing with the flambé. Is it an Aszú?","Tokaj · Late Harvest","I’d pour Royal Tokaji Late Harvest. Its fruit echoes the banana and its acidity gives the brown sugar and butter a fresh finish.","Would you quote a puttonyos number?","Use the listed Late Harvest designation. There’s no basis here for calling it Aszú or assigning puttonyos. The same wine is listed with pineapple tarte Tatin.","1u815f2m"],
  ["1u815f2m","un9zb9af","S","2","40","We’d like the French sweet Bordeaux recommended for the pudding.","Sauternes · sweet white","I’d offer the Sauternes. Its honeyed fruit meets the whiskey caramel, and the lift on the finish works with the buttermilk ice cream.","Can you promise how this particular vintage tastes?","Explain the expected style, then check the open bottle. Compare the wine after a bite of praline. The sweetness of the food can make the wine seem drier.","u0ey048y"],
  ["fksreaic","8oncjhit","S","2","38","Something sweet and fortified from the French Mediterranean with the chocolate, please. A red.","Banyuls · sweet red","I’d choose the Banyuls. Its dark fruit carries through the milk chocolate, and its richness holds up to caramel and nougat.","What if they ask for Port?","Explain that this is a French fortified wine. Ask whether they want Port specifically before proposing the substitution. Confirm the colour and vintage at service.","x9xoz0tf"],
  ["x9xoz0tf","lfwbmoys","S","3","40","The fragrant sweet Rhône wine on the dessert menu with the lemon tart, please.","Muscat de Beaumes-de-Venise","I’d serve the sweet Muscat. Its floral, citrusy fragrance plays off the yuzu and the sweetness follows the meringue.","How do you prevent a costly mix-up?","Confirm the producer, full Muscat appellation and vintage. The red from the same producer is a separate wine. A swap to Sauternes needs a fresh quote.","1u815f2m"]
];
var V92 = {key:'codex.shift.1', groups:{A:'All pours', B:'Breakfast & lunch', D:'Dinner', S:'Dessert', R:'Retry'}, memory:false};
var V92_LINKS = [
  ['Wines by the glass','https://www.brennansneworleans.com/menus/cocktails/'],
  ['Breakfast & lunch','https://www.brennansneworleans.com/menus/breakfast-and-lunch/'],
  ['Dinner','https://www.brennansneworleans.com/menus/dinner/'],
  ['Dessert pairings','https://www.brennansneworleans.com/menus/dessert/'],
  ['Full wine list','https://www.brennansneworleans.com/menus/wine-menu/'],
  ['Certified exam','https://www.mastersommeliers.org/certification/certification-levels/certified-sommelier-examination/'],
  ['Examinable wines','https://www.mastersommeliers.org/wp-content/uploads/2023/12/Certified-Sommelier-Level-Wines.pdf'],
  ['Service standards','https://www.mastersommeliers.org/wp-content/uploads/2023/12/CMS-Hospitality-Service-Standards.pdf']
];
function v92Links(ids) {
  var box = v91Node('div','v92-links');
  ids.forEach(function (i) {
    var a = v91Node('a','',V92_LINKS[i][0]);
    a.href = V92_LINKS[i][1]; a.target = '_blank'; a.rel = 'noopener noreferrer';
    box.appendChild(a);
  });
  return box;
}
function v92Load() {
  var s;
  try { s = JSON.parse(localStorage.getItem(V92.key)); } catch (e) { V92.memory = true; }
  if (!s || !Array.isArray(s.done) || !Array.isArray(s.retry) || !Object.prototype.hasOwnProperty.call(V92.groups,s.group)) {
    s = {group:'A', done:[], retry:[]};
  }
  return s;
}
function v92Save() {
  try { localStorage.setItem(V92.key,JSON.stringify(V92.s)); } catch (e) { V92.memory = true; }
}
function v92Price(w) { return Number(String(w.glass || '').replace(/^\$/,'').trim()); }
function v92Cash(n) { return '$' + n.toFixed(2).replace(/\.00$/,''); }
function v92Cases() {
  var h = v73House(), wines = {}, dishes = {};
  if (!h) return [];
  v73Wines(h).forEach(function (w) { if (v92Price(w) > 0 && isFinite(v92Price(w))) wines[w.id] = w; });
  v73Dishes(h).forEach(function (d) { dishes[d.id] = d; });
  return V92_CASES.map(function (r) {
    var w = wines['w-'+r[0]], d = dishes['d-'+r[1]];
    if (!w || !d || v92Price(w)*r[3] > Number(r[4])) return null;
    return {id:r[0], w:w, d:d, group:r[2], qty:Number(r[3]), max:Number(r[4]), guest:r[5], label:r[6], pitch:r[7],
      question:r[8], reply:r[9], other:wines['w-'+r[10]], region:v39SlugFor(w.region), subject:v54SubjectFor(w)};
  }).filter(Boolean);
}
function v92Bar() {
  var bar = v91Node('div','v91-tools');
  Array.from(arguments).forEach(function (b) { if (b) bar.appendChild(b); });
  return bar;
}
function v92Select(group,id) {
  var s = V92.s;
  s.group = group; s.id = id || ''; s.result = null;
  v92Save();
  if (S.view !== 'shift') v91Go('shift');
  else { render(); v91Land(document.getElementById('v92-case')); }
}
function v92Entry(label,group,id) {
  return v91Btn(label,function () {
    if (id && id === V92.s.id && V92.s.result && S.view !== 'shift') v91Go('shift');
    else if (group) v92Select(group,id);
    else v91Go('shift');
  });
}
function v92Pool(all,group) {
  return all.filter(function (c) { return group === 'R' ? V92.s.retry.indexOf(c.id) >= 0 : group === 'A' || group === c.group; });
}
function v92Choose(all) {
  var s = V92.s, pool = v92Pool(all,s.group);
  var current = pool.find(function (c) { return c.id === s.id; });
  if (current) return current;
  var fresh = pool.filter(function (c) { return s.done.indexOf(c.id) < 0; });
  var next = s.group === 'R' ? pool.sort(function (a,b) { return s.retry.indexOf(a.id)-s.retry.indexOf(b.id); })[0] : v73Shuffle(fresh)[0];
  s.id = next ? next.id : ''; s.result = null; v92Save();
  return next;
}
function v92Prompt(box,c,all) {
  var form = v91Node('form','v92-form'), pick = v91Node('select'), total = v91Node('input');
  var choose = v91Node('label','','Your pour'), cost = v91Node('label','','Total in dollars · wine only');
  pick.id = 'v92-pick'; total.id = 'v92-price';
  pick.required = total.required = true;
  total.type = 'number'; total.inputMode = 'decimal'; total.step = '0.01'; total.min = '0';
  pick.add(new Option('Choose after speaking…',''));
  all.slice().sort(function (a,b) { return a.w.name.localeCompare(b.w.name); }).forEach(function (x) {
    pick.add(new Option(x.w.name,x.id));
  });
  choose.appendChild(pick); cost.appendChild(total);
  var submit = v91Node('button','btn gold','Check my order');
  submit.type = 'submit';
  form.append(choose,cost,submit);
  form.addEventListener('submit',function (e) {
    e.preventDefault();
    V92.s.result = {pick:pick.value,total:Number(total.value)};
    if ((pick.value !== c.id || Number(total.value) !== Math.round(v92Price(c.w)*c.qty*100)/100) && V92.s.retry.indexOf(c.id) < 0) {
      V92.s.retry.push(c.id);
    }
    v92Save(); render(); v91Land(document.getElementById('v92-verdict'));
  });
  box.append(v91Node('p','v91-hint','Say the wine, year or NV, a reason tied to the plate and your total before opening the list.'),form);
}
function v92Mark(c,ok) {
  var s = V92.s;
  if (s.done.indexOf(c.id) < 0) s.done.push(c.id);
  s.retry = s.retry.filter(function (id) { return id !== c.id; });
  if (!ok) s.retry.push(c.id);
  v92Select(s.group);
}
/* Reuse the house's existing pairing ladder. Do not infer size or stock from price. */
function v92Bottle(d) {
  var h = v73House(), pair = v73KV(d,'pairing'), choices = pair && pair.bottles;
  if (!choices) return null;
  var wines = v73Wines(h);
  var options = ['value','classic'].map(function (key) {
    var link = choices[key], w = link && wines.find(function (wine) { return link.wineId === wine.id; });
    if (!w || !/^\$\d+(\.\d\d)?$/.test(w.bottle)) return null;
    return {w:w, price:Number(w.bottle.slice(1)), reason:link.why};
  });
  if (!options[0] || !options[1] || options[0].price >= options[1].price) return null;
  var low = options[0], high = options[1], cap = Math.floor((low.price + high.price)/2);
  var fold = v91Node('details','v91-fold v92-bottle');
  fold.append(v91Node('summary','','Bottle challenge · '+v92Cash(cap)+' limit'),
    v91Node('p','','The host now wants one bottle for this dish. Which fits? Quote the price, explain the pairing and calculate the difference between bottles.'));
  var answers = v91Node('div','v92-index'), key = v91Node('div','v92-result');
  key.setAttribute('aria-live','polite');
  v73Shuffle(options).forEach(function (opt) {
    var btn = v91Btn(opt.w.name,function () {
      key.replaceChildren(v91Node('strong','',opt === low ? 'Within budget' : v92Cash(high.price-cap)+' over budget'),
        v91Node('p','',low.w.name+' · '+v92Cash(low.price)+'. '+low.reason),
        v91Node('p','',high.w.name+' · '+v92Cash(high.price)+'. Difference · '+v92Cash(high.price-low.price)+'.'),
        v91Node('p','v91-hint','This is a new request. Confirm the change of style, size, vintage and price with the person ordering. Check stock before offering the bottle.'),
        v92Bar(v91Btn('Open bottle',function () { v32OpenWine(low.w.id); }),v91Btn('Compare',function () { v32OpenWine(high.w.id); })));
      Array.from(answers.children).forEach(function (b) { b.disabled = true; });
      v91Land(key);
    });
    answers.appendChild(btn);
  });
  fold.append(answers,key);
  return fold;
}
function v92Practical(c) {
  var items = [
    ['The host changes the order','Pause before opening. Confirm the new selection and price with the person who placed the order. Present the replacement and repeat its name and vintage.'],
    ['The bottle arrives in a different vintage','Stop. Explain what changed, verify the price and invite the host to approve it or hear a comparable alternative. Present the agreed bottle before opening.'],
    ['The host hesitates after tasting','Ask what they notice. Give them time and check condition discreetly with the team. Wait for approval before serving the table.'],
    ['The host asks for bottle service','Rehearse with equipment. Set clean stemware, confirm the label and year, open quietly, offer the host a taste and wait for approval. Follow the service sequence and check back.']
  ];
  var i = V92_CASES.findIndex(function (r) { return r[0] === c.id; });
  var task = items[i % items.length], p = v91Node('details','v91-fold');
  var drink = c.group === 'B' ? 'Sunrise brings orange, mango and turmeric. Ask whether the guest enjoys fruit or prefers a less sweet option.' :
    c.group === 'S' ? 'Check whether the guest wants caffeine. The dark roast and chicory in New Orleans Style Coffee can contrast the sweetness of dessert.' :
    'Little Mary combines fig with cream and vanilla. It is quite rich. Ask whether they would prefer something lighter and check options with the bar.';
  p.append(v91Node('summary','','Service · '+task[0]),v91Node('p','',task[1]),
    v91Node('h4','','Another guest wants a spirit-free option'),v91Node('p','',drink),
    v91Node('p','v91-hint','Confirm ingredients, meal availability and any restrictions before promising a match.'),
    v92Links([c.group === 'D' ? 0 : 1,7]));
  return p;
}
function v92Answer(box,c,all) {
  var r = V92.s.result, price = v92Price(c.w), sum = Math.round(price*c.qty*100)/100;
  var chosen = all.find(function (x) { return x.id === r.pick; });
  var correct = r.pick === c.id && r.total === sum;
  var report = v91Node('section','v92-feedback');
  var title = v91Node('h3','',(correct ? 'Wine and total correct' : r.pick === c.id ? 'Right wine · check your total' : 'Revisit the guest’s brief'));
  title.id = 'v92-verdict';
  report.append(title,v91Node('strong','',c.w.name),v91Node('p','',c.label+' · '+c.qty+' × '+v92Cash(price)+' = '+v92Cash(sum)));
  if (!correct && chosen) {
    report.appendChild(v91Node('p','v91-hint','You quoted '+v92Cash(r.total)+' for '+chosen.w.name+'.'+
      (chosen.id !== c.id ? ' That selection is '+chosen.label+' at '+v92Cash(v92Price(chosen.w)*c.qty)+' for the table.' : ' Multiply the glass price by the number of guests.')));
  }
  report.append(v91Node('blockquote','v91-answer',c.pitch),v91Node('p','','“'+v92Cash(price)+' per glass, '+v92Cash(sum)+' for the table before tax and tip. May I bring those for you?”'));
  var follow = v91Node('details','v91-fold');
  follow.append(v91Node('summary','','Follow-up · '+c.question),v91Node('p','',c.reply));
  if (c.other) {
    var alt = v92Price(c.other)*c.qty;
    follow.append(v91Node('h4','','If the wine is unavailable'),v91Node('p','','Compare '+c.other.name+' · '+v92Cash(alt)+' for the table. '+
      (alt > c.max ? 'That exceeds the limit. Ask before discussing a higher price.' : 'Within budget. Which preference would have to change?')+' Confirm the change before pouring.'));
  }
  var actions = v92Bar(v91Btn(correct ? 'I defended it · Next' : 'Saved for retry · Next',function () { v92Mark(c,correct); },'shift-next',true));
  if (correct) actions.appendChild(v91Btn('Needs work',function () { v92Mark(c,false); },'shift-again'));
  var study = v92Bar(v91Btn('Wine',function () { v32OpenWine(c.w.id); }),
    v91Btn('Dish',function () { v91Go('housedish',c.d.id); }),
    c.region && v91Btn('Atlas',function () { v91Go('region',c.region); }),
    c.subject && v91Btn('Theory · '+c.subject.name,function () { v91Go('cmssubject',c.subject.id); }));
  report.appendChild(follow);
  var bottle = v92Bottle(c.d);
  if (bottle) report.appendChild(bottle);
  report.append(v92Practical(c),v91Node('p','v91-hint','Answer the follow-up aloud, check the reasoning, then rate yourself.'),actions,study);
  box.appendChild(report);
}
function v92Shift() {
  var page = v91Node('div','v25page v92-shift'), header = v91Node('div','viewhead'), h = v91Node('h2','v32-h','Brennan’s · On the floor');
  h.tabIndex = -1; header.appendChild(h); page.appendChild(header);
  var all = v92Cases(), s = V92.s;
  if (!all.length) {
    page.append(v91Node('p','','Waiting for the wine and dish list.'),v91Btn('Check again',function () { render(); }));
    return page;
  }
  var c = v92Choose(all), filters = v92Bar(), retry = v92Pool(all,'R').length;
  Object.keys(V92.groups).forEach(function (key) {
    var btn = v92Entry(V92.groups[key]+(key === 'R' ? ' · '+retry : ''),key);
    btn.setAttribute('aria-pressed',String(key === s.group));
    btn.disabled = key === s.group || (key === 'R' && !retry);
    filters.appendChild(btn);
  });
  var count = all.filter(function (x) { return s.done.indexOf(x.id) >= 0; }).length;
  var progress = count+' of '+all.length+' served · '+retry+' to revisit'+(V92.memory ? ' · Session only' : ' · On this device');
  page.append(filters,v91Node('p','v91-hint',progress));
  var box = v91Node('section','v91-course');
  box.id = 'v92-case';
  if (c) {
    box.append(v91Node('div','v92-overline',V92.groups[c.group]+' · '+c.qty+' glasses · '+v92Cash(c.max)+' limit'),
      v91Node('h3','',c.d.name),v91Node('p','v91-prompt','“'+c.guest+'”'));
    if (s.result && s.result.pick && isFinite(s.result.total)) v92Answer(box,c,all);
    else v92Prompt(box,c,all);
  } else {
    box.appendChild(v91Node('h3','',s.group === 'R' ? 'Retry queue clear' : 'Round complete'));
    if (retry) box.appendChild(v92Entry('Retry missed pours','R'));
    if (count < all.length) box.appendChild(v92Entry('Continue unserved pours','A'));
    else box.appendChild(v91Btn('New round · keep retries',function () { s.done = []; v92Select('A'); }));
  }
  var notes = v91Fold('Menus, standards & how to practise','shift-notes',[
    v91Node('p','','Training snapshot. Check availability, label, vintage, price and condition before service. One glass per guest, before tax and gratuity. Dessert matches follow the printed menu. Other pairings and guest requests are practice suggestions.'),
    v91Node('p','','New pours come first. Missed orders and any explanations you flag stay in Retry. This private rehearsal is separate from exam scores. Opening a named pour is guided practice.'),
    v92Links([0,1,2,3,4,5,6,7])]);
  page.append(box,v92Index(all,'Practise a specific pour'),notes,v92Bar(v91Btn('Wine list',function () { v91Go('brennans'); }),v91Btn('All rehearsals',function () { v91Go('houserehearsal'); })));
  return page;
}
function v92Index(all,title) {
  var list = v91Node('div','v92-index');
  all.slice().sort(function (a,b) { return a.w.region.localeCompare(b.w.region); }).forEach(function (c) {
    var row = v91Node('div');
    if (c.region) row.appendChild(v91Btn(c.w.region,function () { v91Go('region',c.region); }));
    row.appendChild(v92Entry(c.w.name,'A',c.id));
    list.appendChild(row);
  });
  var fold = v91Node('details','v91-fold');
  fold.append(v91Node('summary','',title+' · '+all.length),v91Node('p','v91-hint','Choose a region for its map or a wine to practise selling it.'),list);
  return fold;
}
if (typeof v63Route === 'function') {
  v63Route('shift',{parent:'brennans',tab:'brennans',draw:v92Shift});
  if (typeof V41_REDRAW !== 'undefined') V41_REDRAW.shift = 1;
}
if (typeof V53_RUN_SECS !== 'undefined') V53_RUN_SECS = 45*60;
function v92Speed() {
  V53_RUN_SECS = 30*60;
  try { v53TastingStart(true); } finally { V53_RUN_SECS = 45*60; }
}
function v92Exam(root) {
  var speed = S.view === 'courttasting' && S._v53tg && (S._v53tg.speed || V53_RUN_SECS === 1800);
  if (speed) S._v53tg.speed = true;
  root.querySelectorAll('.v53-run .viewhead .sub,[data-go="courttasting"] .v25row-line').forEach(function (el) {
    if (el.textContent.indexOf('30 minutes') >= 0) el.textContent = 'Two whites, then two reds · '+(speed ? '30 minutes · speed drill' : '45 minutes');
  });
  var start = root.querySelector('#v53-grunstart');
  if (start) {
    start.textContent = 'Start · 45 minutes';
    start.after(v91Btn('Speed drill · 30 minutes',v92Speed,'speed'));
    root.querySelector('.v53-run .v39-lead').textContent = 'Use one clock for four written grids. Aim for 11 minutes per wine and leave one minute to check your conclusions.';
    root.querySelector('.v53-run .v32-line').textContent = 'Training pauses when you leave and lets you finish after time. For a mock, stay here and stop writing at zero.';
  }
  var day = root.querySelector('#v53-day-schedule');
  if (day) {
    day.open = false;
    root.querySelectorAll('#v53-day-schedule summary,[data-sec="v53-day-schedule"]').forEach(function (el) { el.textContent = 'Historical timetable · 2023'; });
    root.querySelector('.viewhead .sub').textContent = 'Certified Sommelier · CMS Americas';
    var note = root.querySelector('#v53-day-codex .v39-body');
    if (note) note.replaceChildren(v91Node('p','','Use the current candidate instructions for timing. The archived timetable below the overview reflects an earlier schedule. Codex drills are practice tools.'));
    var intro = root.querySelector('.v39-lead');
    if (intro) intro.remove();
    var box = v91Node('section','v91-course');
    box.append(v91Node('h3','','60% in each section at the same sitting'),
      v91Node('p','','Tasting · Four written grids in 45 minutes. Two whites followed by two reds.'),
      v91Node('p','','Theory · 45 questions in 38 minutes. Budget about 50 seconds each, including business calculations.'),
      v91Node('p','','Service · Listen for preferences, recommend within budget, confirm the order and demonstrate service. Practise with a guest and real equipment.'),
      v92Bar(v92Flight(),v92Entry('Take a table')),v92Links([5,6,7]));
    root.querySelector('.viewhead').after(box);
  }
}
function v92Flight() { return v91Btn('Four-wine flight',function () { v91Go('courttasting'); }); }
// Keep the short list tied to the active house. The pairing and prices belong to the dish and wine records.
function v92DinnerUpdate(anchor) {
  function show() {
    if (!anchor.isConnected || document.getElementById('dinner-pairings')) return;
    var h=v73House(), dishes=v73Dishes(h);
    if (!h || !dishes.some(function(d){return d.id==='d-e1tmhdoq';})) return;
    var tasting=(h.tastings||[]).find(function(t){return t.id==='t-unzf3tmf';});
    var fold=v91Fold('Dinner changes · Glass & bottle pairings','dinner-changes',[]);
    fold.id='dinner-pairings';
    function group(title,ids) {
      var list=v91Node('ul','v25rows v64-rows');
      ids.forEach(function(id) {
        var d=dishes.find(function(x){return x.id===id;});
        var p=v73KV(d,'pairing');
        if(!p || !p.bottles || !p.bottles.classic) return;
        var g=v64Wine(h,p.wineId), b=v64Wine(h,p.bottles.classic.wineId);
        if(!g || !b) return;
        var li=v91Node('li'), btn=v91Node('button','v25row v64-dishrow');
        btn.type='button';
        btn.append(v91Node('span','v25row-name',d.name),
          v91Node('span','v25row-line','Glass · '+g.name+' · '+g.glass),
          v91Node('span','v25row-line','Bottle · '+b.name+' · '+b.bottle));
        btn.addEventListener('click',function(){ v91Go('housedish',id); });
        li.appendChild(btn); list.appendChild(li);
      });
      if(list.childElementCount) fold.append(v91Node('h4','v28-eyebrow',title),list);
    }
    fold.appendChild(v91Node('p','v91-hint','Choose a dish for the pairing rationale, service language and four bottle options. Check prices, vintages and availability at lineup.'));
    group('À la carte',['d-vkj3174r','d-px8l7owr','d-uvvfcgyf','d-00p5tuen','d-hc5kkjlm','d-szzugxzi']);
    fold.appendChild(v91Node('p','v91-hint','Confirm the Gulf fish species and the beef fillet preparation. Amandine uses Marconas and almond crumble. The papillote no longer lists Marconas. Check restrictions with the kitchen and offer the vegetarian option verbally.'));
    if(tasting) {
      group('Dinner tasting · In course order',tasting.courses.flatMap(function(c){return c.dishIds;}));
      fold.appendChild(v91Node('p','v91-hint','Study suggestions only. Confirm the tasting price, wine supplement and pour sizes before quoting.'));
    }
    anchor.after(fold);
  }
  show();
  if (!v73House() && typeof V27_BOOT_PACK!=='undefined') Promise.resolve(V27_BOOT_PACK).then(show,show);
}
function v92After() {
  if (typeof document === 'undefined' || !document.getElementById || typeof S === 'undefined' || !S) return;
  var root = document.getElementById('view');
  if (!root || root.nodeType !== 1 || !root.querySelector) return;
  var v = S.view, head = root.querySelector(v === 'level' ? '.v91-daily' : '.viewhead'), wine = root.querySelector('#v28-h');
  if (v === 'cellar' && wine && !wine.dataset.v92) {
    wine.dataset.v92 = '1';
    var pour = v92Cases().find(function (c) { return c.w.id === v28State().open; });
    if (pour) wine.after(v92Bar(v92Entry('Rehearse this pour','A',pour.id)));
  }
  if (!head || head.dataset.v92) return;
  head.dataset.v92 = '1';
  v92Exam(root);
  var nav = root.querySelector('.v48-nav'), jump = root.querySelector('.v91-jump');
  var button = v92Entry('On the floor · Guest cases');
  if (nav) {
    var target = v === 'houserehearsal' && jump;
    if (target) {
      target.prepend(button);
      var before = root.querySelector('#v65-before');
      if (before) {
        var fold = v91Fold('Lineup checks & five pours','lineup',[]);
        before.before(fold); fold.appendChild(before);
      }
    } else if (v === 'brennans' && root.querySelector('#v28-q')) {
      var findWine = v91Btn('Find a wine',function(){
        var field = root.querySelector('#v28-q');
        if (field) {
          field.focus({preventScroll:true});
          field.scrollIntoView({block:'center'});
        }
      },'wine-find');
      nav.after(v92Bar(button));
      nav.prepend(findWine);
    } else nav.after(v92Bar(button));
  }
  if (v === 'housedish') {
    var dish = root.querySelector('[data-dish].v64-dish');
    var d = dish && v73Dishes(v73House()).find(function (x) { return x.id === dish.dataset.dish; });
    if (d) {
      var pair = v73KV(d,'pairing'), intro = root.querySelector('.v48-intro') || head;
      var details = [];
      function note(title,body) {
        if (body) details.push(v91Node('h4','v28-eyebrow',title),v91Node('p','',body));
      }
      note('Kitchen notes',v73KV(d,'origin'));
      note('Check before service',d.serviceNote);
      if (details.length) intro.after(v91Fold('Know the dish · Preparation & service','dish-'+d.id,details));
      details = [];
      if (pair) {
        note('First glass',pair.whyThisWine || pair.why);
        note('Taste the dish',pair.palate);
        note('Second glass',pair.secondWhy);
        note('Service',pair.serve);
        note('Watch for',pair.avoid);
        var glass = root.querySelector('#v64-glass');
        if (glass && details.length) glass.appendChild(v91Fold('Why these glasses work','glass-'+d.id,details));
        root.querySelectorAll('#v64-bottles [data-tier]').forEach(function(row){
          var choice = pair.bottles && pair.bottles[row.dataset.tier];
          if (!choice || !choice.why) return;
          var content=[v91Node('p','',choice.why)];
          if (choice.sayIt) content.push(v91Node('p','v64-line',choice.sayIt));
          row.appendChild(v91Fold('Why this bottle','wine-'+d.id+'-'+row.dataset.tier,content));
        });
      }
    }
    var bottle = d && v92Bottle(d);
    if (bottle) (root.querySelector('.v48-intro') || head).after(bottle);
  }
  if (v === 'level' && V92.s.retry.length) {
    var daily = root.querySelector('.v91-daily');
    if (daily) daily.appendChild(v92Bar(v92Entry('Revisit service cases · '+V92.s.retry.length,'R')));
  }
  if (v === 'cms') {
    var bar = root.querySelector('.v91-course .v91-tools');
    if (bar) bar.appendChild(v91Btn('Exam day',function () { v91Go('cmsday'); }));
    var first = root.querySelector('.v91-fold summary');
    if (first && first.textContent === 'Readiness & exam format') first.textContent = 'Readiness by section';
    var guidance = [
      'A theory question counts once after two consecutive correct answers at Village.',
      'Choose a blind white or red with every grape of that colour available. Six-choice drills are warm-ups.',
      'Evaluate the sale, wine knowledge, physical service and welcome. Brennan’s practice stays separate.'
    ];
    root.querySelectorAll('.v70-what').forEach(function (x,i) { if (guidance[i]) x.textContent = guidance[i]; });
  }
  if (v === 'cmssubject' || v === 'region' || v === 'grape') {
    var lesson = root.querySelector('.v53-subject');
    var list = v92Cases().filter(function (c) {
      if (v === 'cmssubject') return lesson && c.subject && c.subject.id === lesson.dataset.subject;
      if (v === 'region') return c.region === S._v39region;
      var title = head.querySelector('h2');
      return title && (c.w.grapes || []).some(function (name) { return v91Norm(title.textContent) === v91Norm(name); });
    });
    if (list.length) {
      var place = root.querySelector('#v91-lesson') || head;
      place.after(v92Index(list,'Brennan’s by the glass'));
    }
  }
  if (v === 'grapes' && jump) {
    var grapeTitle = head.querySelector('.sub');
    if (grapeTitle) grapeTitle.textContent = 'Start with the Certified twenty or search by grape and synonym.';
    var cardsLine = root.querySelector('#v68-cards-door .v25row-line');
    if (cardsLine) cardsLine.textContent = 'Practise by colour, by variety or at the table.';
    var other = root.querySelector('[aria-labelledby="v53-g-every"]');
    if (other) {
      var line = root.querySelector('#v57-filterline');
      var extra = v91Fold('More grapes by colour','grape-index',[]);
      other.before(extra);
      extra.appendChild(other);
      if (line && !line.hidden) extra.open = true;
      var jumps = root.querySelector('.v53-jumps');
      if (jumps) jumps.addEventListener('click',function(e){
        if (e.target.closest('[data-to="v53-g-every"],[data-to="v53-g-whites"],[data-to="v53-g-reds"]')) extra.open = true;
      },true);
    }
    jump.replaceChildren(v92Flight(),v91Btn('Exam regions & styles',function () { v91Go('cmstasting'); }));
  }
  if (v === 'worldmap' && jump) {
    var hub = root.querySelector('#v55-hub');
    var finder = hub && hub.querySelector('.v55-find'), regions = hub && hub.querySelector('.v55-regions');
    if (finder && regions) {
      // The same results, labels and event handlers serve browsing and searching.
      var slot = document.createComment('region directory');
      regions.before(slot);
      head.after(finder);
      var field = finder.querySelector('input');
      function arrangeRegions() {
        if (field.value.trim()) finder.after(regions);
        else slot.after(regions);
      }
      field.addEventListener('input',arrangeRegions);
      arrangeRegions();
    }
    var wines = v92Cases();
    var intro = root.querySelector('.v32-line');
    if (intro && intro.textContent.includes('Every region opens')) intro.textContent = 'Locate a vineyard, explain what shapes the wine, then connect it to a dish.';
    if (wines.length) jump.after(v92Index(wines,'Find a Brennan’s pour on the map'));
  }
  if (v === 'champagne') {
    var lead = root.querySelector('.v48-lead');
    if (lead) lead.textContent = 'Name the house and prestige cuvée. Distinguish the first vintage from the release date, then compare the bottles on our list.';
  }
  if (v === 'houserehearsal') {
    var cue = root.querySelector('.v48-lead');
    if (cue) cue.textContent = 'Start with a guest case. For a shift, open the lineup below. For exam practice, choose Practical.';
  }
  if (v === 'brennans') {
    if (nav && typeof V28_SUITE !== 'undefined' && V28_SUITE) {
      var menu = v91Node('nav','house-switch');
      menu.setAttribute('aria-label','Brennan’s menus');
      function other(room,label,url){
        var a = v91Node('a','',label);
        a.dataset.room = room;
        a.dataset.label = label;
        a.dataset.destination = url;
        return a;
      }
      var here = v91Node('span','','Wine');
      here.setAttribute('aria-current','true');
      menu.append(other('table','Food','/table/menu'),other('ledger','Drinks','/ledger/#/menu'),here);
      nav.before(menu);
      refreshMenuLinks();
    }
    if (nav) v92DinnerUpdate(nav);
    var empty = root.querySelector('.v28-progress');
    if (empty && empty.textContent.includes('Nothing studied yet')) empty.textContent = 'Try a first order in On the floor, then rehearse the pour.';
  }
  if (v === 'more') {
    var reading = root.querySelector('.v55-libgroup'), find = root.querySelector('.v66-find');
    if (reading && find) find.after(reading);
    var oldRooms = root.querySelector('.v90-moregroup');
    if (oldRooms) oldRooms.parentElement.appendChild(oldRooms);
    var door = root.querySelector('#v73-prog-door');
    if (door && V92.s.retry.length) door.after(v92Bar(v92Entry('Retry service cases · '+V92.s.retry.length,'R')));
    root.querySelectorAll('.secgroup').forEach(function (x) {
      var headings = {'Older rooms':'Archive','The Maître d’':'Assistant settings','Practise and the Library':'Practice & reading'};
      if (headings[x.textContent.trim()]) x.textContent = headings[x.textContent.trim()];
    });
  }
  if (v === 'flashcards') {
    head.after(v92Bar(button,v92Flight()));
  }
  if (v === 'quizzes' && activeLevel === 'certified') {
    head.after(v92Bar(v91Btn('Certified exam format',function () { v91Go('cmsday'); }),v91Btn('Subject review',function () { v91Go('cms'); })));
  }
  if (v === 'library') {
    var library = Array.from(root.querySelectorAll('p')).find(function (x) { return x.textContent.includes('then read in the reading rooms'); });
    if (library) library.textContent = 'Use search for a service question or choose a chapter to study.';
  }
}
if (typeof render === 'function' && typeof v91Node === 'function') {
  V92.s = v92Load();
  var _v92Render = render;
  render = function () {
    var out = _v92Render.apply(this,arguments);
    v92After();
    return out;
  };
}

/* The first route parse precedes registration of the house rooms. */
if (typeof V32 !== 'undefined' && V32 && !V32.moved && /^#\/v\/shift\/?$/.test(V32.initialHash || '')) {
  v32Apply({view:'shift'},null);
  V32.pend = 'replace';
}

function refreshMenuLinks(){
  if(typeof document === 'undefined' || !document.querySelector) return;
  const menu = document.querySelector('.house-switch');
  if(!menu || !menu.querySelectorAll) return;
  menu.querySelectorAll('[data-room]').forEach(function(link){
    const room = link.dataset.room;
    const enabled = v28Online() || V28_ROOMS[room] === true;
    if(enabled) {
      link.setAttribute('href',link.dataset.destination);
      link.removeAttribute('aria-disabled');
    } else {
      link.removeAttribute('href');
      link.setAttribute('aria-disabled','true');
    }
    link.textContent = link.dataset.label + (enabled ? '' : ' · offline');
  });
}
if(typeof window !== 'undefined' && window.addEventListener){
  window.addEventListener('online',refreshMenuLinks);
  window.addEventListener('offline',refreshMenuLinks);
}
