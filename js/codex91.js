/* Certified seminar prompts. These are rehearsal cues, independent of the scored banks. */
var V91_CASES = {
  "viticulture": ["Two vineyards grow the same grape. One ripens later. Would you promise a lighter wine?","Compare exposure and heat accumulation. Check harvest date and ripeness before predicting alcohol or acidity. Explain what the guest would taste.","I’d look for the wine with brighter fruit and a lighter finish. A cooler site is a clue, but I’d check how ripe the grapes were when picked before I promised you that style."],
  "vinification": ["A guest likes creamy whites but dislikes oak. What would you ask the cellar team?","Separate lees contact and malolactic conversion from barrel influence. Ask about the vessel and new oak before offering a specific bottle.","You can have that creamy feel without a toasted flavour. I’d look for a white that rested on its yeast in tank. Would you like a buttery note too, or just the texture?"],
  "bordeaux": ["A guest wants Bordeaux for lean beef and dislikes drying tannins. Is choosing a bank enough?","Compare two communes and their likely blends. Use vintage, development and extraction to qualify the choice. Explain how you would assess the bottle before decanting.","I’d look at a mature, Merlot-led Saint-Émilion for that lean cut. I’ll check how the vintage is drinking so the finish feels supple alongside the beef."],
  "burgundy": ["A village wine and a premier cru cost the same. How would you break the tie for a guest?","Locate both sites, then compare producers and vintages. Explain what the classification tells you about place and what it leaves open about style.","At the same price, I’d choose the bottle that’s showing best tonight. The premier cru tells us about the vineyard. Who made it and how it has aged help me judge what you’ll taste."],
  "loire": ["Someone who loves Sancerre wants to explore Chenin Blanc with a butter sauce. What changes?","Name a suitable appellation, verify sweetness and compare acid, texture and fruit with Sauvignon Blanc. Explain why that texture works with the sauce.","May I suggest a dry Vouvray? It’s Chenin Blanc. You’ll keep that refreshing lift you enjoy in Sancerre, with a little more apple and roundness for the butter."],
  "rhone": ["Two guests want peppery Syrah with lamb. How would you steer them between the northern and southern Rhône?","Name a northern appellation and a southern alternative. Identify likely grapes and check the actual blend. Compare spice, alcohol and weight against the jus.","For the peppery side of Syrah, I’d start with Saint-Joseph in the north. If you’d like softer, riper fruit with that lamb, I can also check a southern blend for you."],
  "champagne": ["A couple wants one bottle for oysters and a rich fish course. How would you choose between two Champagnes?","Compare grapes, dosage and lees character. Explain freshness with the oysters and texture with the fish. Give one alternative within budget and describe your opening sequence.","I’d look for a Chardonnay-led brut with a little bottle age. The bright finish lifts the oysters, and a hint of toast carries through to the richer fish. What range would you like me to stay within?"],
  "alsace": ["A guest fears that every aromatic white tastes sweet. How would you offer an Alsace wine with a spicy dish?","Compare two grapes. Distinguish perfume from residual sugar, verify the sweetness indication and explain how alcohol affects the match.","That lovely perfume can come with a dry finish. I’d check the sweetness on an Alsace Riesling. If you like a little softness with the spice, I have another style in mind too."],
  "south-france": ["A guest wants a southern French rosé substantial enough for grilled fish. How would you narrow the field?","Name two appellations and their likely grapes. Compare body and texture with the dish. Avoid using colour alone as a measure of sweetness.","I’d start in Bandol for a rosé with enough body for the grill. Do you like a savoury finish or something more fruit led?"],
  "piedmont": ["A guest wants Nebbiolo tonight. Would you open a young Barolo or an older Barbaresco?","Compare the actual vintages, structure and stage of development. Account for sediment, time to dinner and the guest’s tolerance for tannin.","How soon would you like to drink it? If we’re pouring with the next course, I’d check the older Barbaresco first for softer tannins and those lovely dried rose notes."],
  "lombardy-emilia-romagna": ["Your table wants Italian bubbles with salumi. How do Franciacorta and Lambrusco change the pairing?","Locate each, name likely grapes and compare production, colour and texture. Verify the specific Lambrusco’s sweetness before recommending it.","I’d choose a dry Lambrusco for the salumi. The lively red fruit works beautifully with the salt. If you prefer something more delicate and toasty, I’d look at Franciacorta."],
  "trentino-friuli-veneto": ["A guest wants a Veneto red but finds Amarone too rich. What else do you offer?","Explain drying grapes and its effect on concentration. Contrast a specific Valpolicella with Ripasso and ask whether weight or perceived sweetness is the concern.","Let’s try a Valpolicella Classico for a fresher cherry flavour. If you’d still like a bit of Amarone’s richness, Ripasso sits nicely between the two."],
  "tuscany": ["A guest wants Sangiovese for a tomato braise. How would you compare Chianti Classico and Brunello?","Locate both and distinguish their grape requirements. Compare acidity, tannin and development for two actual examples. Justify the price difference without promising quality.","With that tomato braise I’d lean toward a bright Chianti Classico. If you’re after a longer, deeper finish, I’d compare a Brunello from Montalcino."],
  "central-southern-italy": ["A guest orders Montepulciano. What question prevents an expensive misunderstanding?","Distinguish the Tuscan town from the grape associated with Abruzzo. Name a wine from each, identify the lead grapes and ask which style the guest remembers.","Do you remember seeing Abruzzo or Tuscany on the label? In Abruzzo, Montepulciano is the grape. Vino Nobile di Montepulciano takes its name from the Tuscan town and centres on Sangiovese."],
  "sicily-sardinia": ["A table orders grilled swordfish. How would you choose between a Sicilian white and a Sardinian one?","Name an appellation and grape for each island. Compare acid and body against the sauce. Support your preference with a specific sensory cue.","For swordfish with lemon I’d try a lively Vermentino di Sardegna. With a richer sauce I’d also consider a fuller Grillo from Sicily."],
  "galicia": ["Someone loves Albariño. How would you offer another Galician white without promising the same wine?","Locate Rías Baixas, then give a second appellation and grape. Compare fruit, acidity and texture. Check lees or oak influence on your proposed bottle.","If you enjoy Albariño’s freshness, try a Godello from Valdeorras. I’d look for one with a rounder orchard fruit character so you have something new to explore."],
  "rioja": ["A guest asks whether a longer ageing designation guarantees stronger oak flavour. What do you say?","Explain time in barrel versus bottle. Compare two designations and check vessel size, wood and producer practice before describing the flavour.","The ageing category tells us about time. A seasoned barrel can be quite gentle, so I’d check the producer’s oak choices if you’d prefer the fruit to lead."],
  "castilla-y-leon": ["A Rioja drinker wants a bold red from Castilla y León. What would make you choose Ribera del Duero or Toro?","Connect the local grape names to Tempranillo. Compare growing conditions and winemaking. Explain the texture of a specific choice with the dish.","I’d start with Ribera del Duero. You’ll recognise Tempranillo from Rioja. If you’d like something even more powerful, we could look at Toro together."],
  "catalonia": ["Your guest wants a concentrated Catalan red for lamb but is sensitive to alcohol. What do you check?","Place Priorat and Montsant, name likely grapes and compare two labels. Check alcohol and extraction before describing the lighter option.","Let’s compare a Montsant and a Priorat. I’ll check the alcohol on both and look for the one that gives you dark fruit without too much warmth on the finish."],
  "spain-other-dos": ["A guest asks for Spanish red beyond Rioja and Ribera. How would you make the unfamiliar feel safe?","Choose two other DOs. Give the dominant grape and a familiar comparison for each. Make a recommendation based on texture and price.","If you like fresh reds, I’d try Mencía from Bierzo. If you prefer something fuller with the roast, I’d look for Monastrell from Jumilla. Which sounds closer?"],
  "portugal": ["A guest knows Port and wants a dry red from the same valley. How do you explain the difference?","Identify the Douro and two grapes. Explain fermentation and fortification in plain language, then compare sweetness, alcohol and the point in the meal.","I’d love to show you a dry Douro red. You’ll recognise some of the dark fruit you love in Port, but the wine ferments through for a much drier finish with dinner."],
  "germany": ["Your guest asks for dry Riesling. Would the word Kabinett alone settle it?","Distinguish ripeness at harvest from sweetness in the glass. Look for trocken or check technical information. Explain how acidity changes perceived sweetness.","Kabinett tells us about the grapes at harvest. I’ll look for trocken on the label so you get the dry finish you asked for."],
  "austria": ["A guest wants an Austrian white with green vegetables and browned butter. How would you choose?","Compare Grüner Veltliner with Riesling from a named region. Explain which texture suits the butter and which aromatic cue suits the vegetables.","I’d try Grüner Veltliner from the Kamptal. Its gentle peppery note works with the greens, and a crisp finish refreshes your palate after the browned butter."],
  "hungary": ["Someone loved a dry Furmint. How would you introduce Tokaji Aszú with dessert?","Locate Tokaj, explain the role of noble rot and contrast sweetness and acidity. Match the intensity of the dessert and discuss pour size.","You know Furmint’s bright acidity. In Tokaji Aszú that freshness runs through much richer apricot and honey flavours. May I suggest a small glass with dessert?"],
  "greece": ["A guest wants a crisp Greek white with fried seafood. What makes your recommendation persuasive?","Name the island or mainland region and variety. Tie acidity to the fried coating and distinguish a tasting impression from a claim about soil.","Try an Assyrtiko from Santorini. I’m looking for a lemony lift that refreshes after each bite of the crisp coating."],
  "california-north-coast": ["A guest says all California Chardonnay is buttery. How would you find a counterexample on the North Coast?","Name two AVAs, compare cooling influences and verify cellar choices. Distinguish oak aroma from malolactic character in a sentence.","Let’s look for a bright, tank-raised Chardonnay from Sonoma. I’ll check how it was made, since butter and toasted oak come from different choices in the cellar."],
  "california-central-coast": ["A guest asks for a Central Coast Pinot Noir with freshness. Which site clues would you look for?","Name two AVAs and describe their exposure to marine air. Compare fruit and structure, then explain how you would check those predictions against the vintage.","I’d look to the Sta. Rita Hills, where the ocean helps keep things cool. I’ll check the vintage for the lively red fruit you’re after."],
  "new-york": ["A guest likes German Riesling and wants a New York alternative. What will you verify?","Place the Finger Lakes and explain the lakes’ influence. Check sweetness and acidity. Compare the actual wine with the German style the guest enjoys.","I’d love to show you a Finger Lakes Riesling. Do you prefer a very dry finish or a little sweetness with that lively acidity?"],
  "pacific-northwest": ["How would you choose between Oregon Pinot Noir and Washington Syrah for duck with cherry sauce?","Locate a suitable AVA for each. Compare climate, weight and tannin. Ask about the sauce’s sweetness and let that change the recommendation.","I’d lean toward Willamette Valley Pinot Noir if the duck sauce is tart and bright. If it’s a deeper, peppery reduction, I’d also consider Washington Syrah."],
  "canada": ["A guest asks why Canadian Icewine costs so much for a small bottle. What is the short answer?","Name a region and grape. Explain freezing on the vine, concentrated juice and yield. Balance sweetness, acidity and portion size against dessert.","The grapes are picked frozen and yield very little concentrated juice. A small pour of Niagara Icewine brings lovely sweetness and freshness to a fruit dessert."],
  "mexico": ["A table wants to explore Mexican wine with a smoky dish. How do you move beyond a country name?","Locate a region, name a grower or grape and identify a local growing challenge. Check the actual wine’s alcohol and oak against the heat of the dish.","I’d start with a Grenache from the Valle de Guadalupe. Is it the smoke you love or the chile heat? That will guide how much richness I’d suggest."],
  "chile": ["A guest notices a green pepper note in a Chilean red. Is that enough to call the grape?","Compare Carmenère and Cabernet Sauvignon. Name a valley and use fruit, tannin and ripeness as additional evidence before drawing a conclusion.","That fresh pepper note is a useful clue. I’d compare Carmenère with Cabernet and look at how firm the wine feels before settling on the grape."],
  "argentina": ["A guest wants Argentine Malbec with freshness. How useful is the elevation on a label?","Compare two growing areas and describe temperature effects. Give a second site or cellar factor and explain how to check your prediction in the glass.","I’d explore the Uco Valley for that fresh style of Malbec. I’ll look for a bottle where the dark fruit stays lively and the oak is subtle."],
  "south-africa": ["A guest likes Loire Chenin Blanc. How would you introduce a South African example?","Name a growing area and compare two styles of Chenin. Verify dryness, oak and lees treatment. Describe a familiar feature and one new sensation.","I’d try a dry Chenin from the Swartland. You’ll recognise the fresh apple character. We could explore a richer, more textured example if you’d like."],
  "new-zealand": ["A guest finds Marlborough Sauvignon Blanc too pungent. What New Zealand alternative might work?","Ask which aroma bothered them. Compare another region or grape and check fermentation vessel and lees treatment before recommending a bottle.","Was it the grassy aroma or the sharp finish? If it was the aroma, I’d try a restrained Chardonnay from Hawke’s Bay."],
  "australia": ["How would you offer Australian Shiraz to a guest who prefers northern Rhône Syrah?","Connect the grape names, compare a cooler area with a warmer one and describe the difference in fruit, spice and body. Check alcohol on the bottle.","Shiraz is the same grape you know as Syrah. I’d look for a cooler Yarra Valley example with pepper and fresh dark fruit to echo the wines you enjoy."],
  "world-sparkling-wines": ["Your guest wants an alternative to Champagne at a lower price. Is every sparkling wine a good substitute?","Compare a traditional method wine with a tank method one. Name origins and grapes. Ask whether the guest wants fresh fruit or lees character.","If it’s the toasty side of Champagne you love, I’d look at a bottle-fermented Cava. If you’d prefer fresh pear and a softer impression, I’d suggest Prosecco."],
  "sweet-wines": ["A guest asks how three different wines can all taste of dried fruit. What distinguishes them?","Compare noble rot, drying after harvest and fortification. Name an example of each. Use alcohol, acid and texture to support a dessert choice.","That raisiny flavour can come from drying the grapes, among other things. Do you like a lighter finish with dessert, or would you enjoy the warmth of a fortified wine?"],
  "fortified-wines": ["Your table wants a dry aperitif and a sweet finish. How can fortified wine handle both?","Contrast a dry Sherry and a sweet Port. Explain when spirit is added and why residual sugar differs. Give a service plan for each.","I’d begin with a chilled Fino Sherry for a crisp, savoury start. With dessert, a small glass of ruby Port brings rich dark fruit and sweetness."],
  "beer": ["A guest wants beer with fried seafood and a hot sauce. What do you ask before choosing?","Compare two named styles for carbonation, bitterness, malt and alcohol. Explain which element refreshes the palate and which could intensify heat.","I’d look for a crisp lager with gentle bitterness and lively bubbles. How spicy are you planning to take the sauce?"],
  "sake": ["A guest orders delicate raw fish and asks for your most polished sake. How would you guide them?","Explain what the polishing ratio measures. Compare two styles for aroma and texture, then suggest a temperature and explain the choice.","The polishing figure tells us how much rice remains after milling. For that delicate fish I’d choose a gently fragrant sake served cool, so it leaves room for the fish."],
  "spirits-liqueurs": ["Someone wants a warming digestif but dislikes sweet drinks. How do you steer the order?","Contrast a named aged spirit and a liqueur. Explain base ingredient, maturation and added sweetness. Ask about strength and serve preference.","I’d suggest a small pour of Cognac. You may pick up dried fruit and vanilla on the nose. Would you prefer it neat or with a little water alongside?"],
  "cocktails": ["A guest wants a whiskey cocktail with less sweetness and no citrus juice. What would you suggest?","Compare a Manhattan with an Old Fashioned. Identify the sweetening element and aromatic components in each, and verify the house recipe before offering changes.","I’d suggest an Old Fashioned with a light touch of sugar. Would you like the aroma of an orange twist, or would you prefer to leave out citrus entirely?"],
  "business-of-the-sommelier": ["A 750 ml bottle costs $30. At five equal pours and a target beverage cost of 25%, what is the minimum price per glass?","Each 150 ml pour costs $6. Divide $6 by 0.25 for $24 a glass. If only four pours sell, cost rises to $7.50 each and the same target requires $30.","For the pre-shift briefing, I’d quote $24 a glass on five pours. If we regularly lose a pour, we need $30 or a better preservation plan to meet the same target."]
};

/* One route through the existing lessons. Preserve bank selection, marks and history. */
var V91 = { key:'codex.seminar.1', memory:false, state:{}, folds:{}, query:'', test:null };
function v91Load() {
  try {
    var value = JSON.parse(localStorage.getItem(V91.key));
    if (value && typeof value === 'object' && !Array.isArray(value)) V91.state = value;
  } catch (e) { V91.memory = true; }
}
function v91Save() {
  try { localStorage.setItem(V91.key, JSON.stringify(V91.state)); }
  catch (e) { V91.memory = true; }
}
function v91Subjects() { return v73Subjects().filter(function (s) { return !!V91_CASES[s.id]; }); }
function v91Record(sid) {
  var rec = V91.state[sid];
  if (!rec || typeof rec !== 'object') rec = V91.state[sid] = {};
  return rec;
}
function v91Complete(sid) {
  var rec = v91Record(sid);
  return !!(rec.read && rec.test && rec.say);
}
function v91Next(sid) {
  var all = v91Subjects(), pos = all.findIndex(function (s) { return s.id === sid; });
  var order = all.slice(pos + 1).concat(all.slice(0, pos));
  return order.find(function (s) { return !v91Complete(s.id); });
}
function v91Current() {
  var all = v91Subjects();
  var active = all.find(function (s) { return s.id === V91.state.current; });
  if (active) return active;
  var start = v73StepSubject();
  return all.find(function (s) { return s.id === start; }) || all[0];
}
function v91Node(tag, cls, text) {
  var x = document.createElement(tag);
  if (cls) x.className = cls;
  if (text) x.textContent = text;
  return x;
}
function v91Btn(label, fn, id, primary) {
  var b = v91Node('button', 'btn v91-btn ' + (primary ? 'gold' : 'ghost small'), label);
  b.type = 'button';
  if (id) b.id = 'v91-' + id;
  b.addEventListener('click', fn);
  return b;
}
function v91Go(view, arg) { v32Go({view:view, arg:arg || ''}, 'push'); }
function v91Land(x) {
  if (!x) return;
  for (var n = x; n; n = n.parentElement) if (n.tagName === 'DETAILS') n.open = true;
  if (x.tagName === 'DETAILS') x = x.querySelector('summary');
  if (!x.hasAttribute('tabindex') && !x.matches('summary,button,input')) x.tabIndex = -1;
  x.focus({preventScroll:true});
  x.scrollIntoView({block:'start'});
}
function v91Fold(title, key, nodes, start) {
  var d = v91Node('details','v91-fold');
  d.appendChild(v91Node('summary','',title));
  nodes.forEach(function (x) { if (x) d.appendChild(x); });
  d.open = key in V91.folds ? V91.folds[key] : !!start;
  d.addEventListener('toggle', function () { if (d.isConnected) V91.folds[key] = d.open; });
  return d;
}
function v91Tools() {
  var bar = v91Node('div','v91-tools');
  bar.append(
    v91Btn('Card decks',function () { v91Go('flashcards'); },'practice'),
    v91Btn('Tasting',function () { V71.jump = true; v91Go('grapes'); },'taste'),
    v91Btn('Service',function () { v72Open('menu'); },'service'),
    v91Btn('Progress',function () { v73Open('progress'); },'progress')
  );
  return bar;
}
function v91Link(s, prefix) {
  return v91Btn(prefix + s.name, function () { v91Go('cmssubject',s.id); },'resume',true);
}
function v91Course(cms) {
  var s = v91Current(), rec = v91Record(s.id), all = v91Subjects();
  var done = all.filter(function (sub) { return v91Complete(sub.id); }).length;
  var panel = v91Node('section','v91-course');
  var cue = (rec.missed || []).length ? 'Retry missed questions' : !rec.read ? 'Explore the lesson' : !rec.test ? 'Recall without notes' : !rec.say ? 'Advise a guest' : 'Revisit your case';
  panel.append(v91Node('h3','secgroup','Certified course'),v91Node('p','v91-hint',cue + ' · ' + done + ' of ' + all.length + ' rehearsed'));
  var bar = v91Node('div','v91-tools');
  bar.appendChild(v91Link(s, V91.state.current ? 'Resume · ' : 'Begin · '));
  if (!cms) bar.appendChild(v91Btn('All subjects',function () { v91Go('cms'); },'all'));
  else bar.appendChild(v91Btn('Find a subject',function () { v91Land(document.getElementById('v91-find')); },'browse'));
  panel.appendChild(bar);
  if (V91.memory) panel.appendChild(v91Node('p','v91-hint','Course bookmarks are available for this session only.'));
  return panel;
}
function v91Home(root) {
  var levels = root.querySelector('.levels');
  if (!levels || levels.dataset.v91) return;
  levels.dataset.v91 = 'levels';
  levels.querySelectorAll('[data-level]').forEach(function (button) {
    var title = button.querySelector('.lv-name');
    if (!title) return;
    var level = ['','Introductory','Certified','Advanced','Master'][Number(button.dataset.level)];
    button.replaceChildren(title,v91Node('span','v91-level',level));
  });
  root.replaceChildren(levels);
}
function v91Template(html) {
  var box = v91Node('div');
  box.innerHTML = html;
  return box.firstElementChild;
}
function v91ChapterKey(p) { return p && (p.id || p.cat); }
function v91Chapters() {
  var list = LEVELS[activeLevel].primers.slice();
  var preferred = activeLevel === 'certified' ? v91Current().chapters.certified || [] : [];
  var ranked = function (p) {
    var i = preferred.indexOf(p.cat);
    if (i >= 0) return i;
    return p.cat === 'Wine Fundamentals' ? 100 : 101;
  };
  return list.sort(function (a,b) { return ranked(a) - ranked(b); });
}
function v91Reading() {
  var state = v91Record('books.' + activeLevel);
  if (!Array.isArray(state.done)) state.done = [];
  return state;
}
function v91Unread() {
  var state = v91Reading();
  var unread = v91Chapters().filter(function (p) { return state.done.indexOf(v91ChapterKey(p)) < 0; });
  return unread.find(function (p) { return v91ChapterKey(p) === state.resume; }) || unread[0];
}
function v91Read(p) {
  if (!p) { v91Go('primers'); return; }
  if (activeLevel === 'intro') v53OpenChapter(activeLevel,'',p.id);
  else v53OpenChapter(activeLevel,p.cat,'');
}
function v91Book(root) {
  var p = v73Primer(), key = v91ChapterKey(p);
  if (!key || !v91Chapters().some(function (x) { return v91ChapterKey(x) === key; })) return;
  var state = v91Reading(), done = state.done.indexOf(key) >= 0;
  if (!done && state.resume !== key) { state.resume = key; v91Save(); }
  var box = v91Node('section','v91-tools v91-jump');
  var current = v91Current();
  var related = V91.state.current && (current.chapters[activeLevel] || []).indexOf(key) >= 0;
  if (related) root.prepend(v91Link(current,'Return to · '));
  var mark = function () {
    if (state.done.indexOf(key) < 0) state.done.push(key);
    if (state.resume === key) state.resume = '';
    v91Save();
  };
  var more = v91Chapters().some(function (x) { return v91ChapterKey(x) !== key && state.done.indexOf(v91ChapterKey(x)) < 0; });
  if (related) box.appendChild(v91Btn(done ? 'Practise this case' : 'Mark read & practise this case',function () {
    mark(); v91Go('cmssubject',current.id);
  },'read-case',true));
  box.appendChild(v91Btn(more ? (done ? 'Next unread chapter' : 'Mark read & continue') : (done ? 'Return to level' : 'Finish reading'),function () {
    mark();
    var next = v91Unread();
    if (next) v91Read(next);
    else v91Go('level');
  },'finish',!related));
  if (done) box.appendChild(v91Btn('Return to unread',function () {
    state.done = state.done.filter(function (id) { return id !== key; });
    state.resume = key;
    v91Save();
    v91Go('level');
  },'unread'));
  root.appendChild(box);
}
function v91Level(page) {
  if (!page || page.querySelector('.v91-daily')) return;
  var sec = page.querySelector('.v32-sec'), today = v91Template(v62TodayHtml());
  if (!sec || !today) return;
  var blurb = page.querySelector('.lv-blurb'), stat = page.querySelector('.v32-stat');
  if (blurb) blurb.remove();
  if (stat) stat.remove();
  var extras = sec.querySelector('.v42-today-help');
  if (extras) extras.remove();
  var head = sec.querySelector('#v32-today-h');
  if (head) head.textContent = 'Independent practice';
  var due = sec.querySelector('#v32-due'), reading = sec.querySelector('#v32-next');
  var state = v91Reading(), p = v91Unread(), total = v91Chapters().length;
  if (reading) reading.closest('li').remove();
  var list = today.querySelector('.v62-lines'), cont = today.querySelector('.v62-cont');
  var before = today.querySelector('.v62-before');
  if (before) before.remove();
  if (due && list) list.prepend(due.closest('li'));
  today.classList.add('v91-daily');
  sec.before(today);
  v73HomeDoor(page);
  today.querySelector('#v73-start').textContent = 'Start today’s study';
  today.querySelector('.v73-lead').textContent = 'A pour, due reviews, new material and a pairing aloud.';
  var topics = v91Fold('Review by topic','review',[list,cont]);
  var book = v91Node('div','v91-tools');
  var text = p ? (state.resume === v91ChapterKey(p) ? 'Resume · ' : 'Read · ') + (p.t || p.cat) : 'Revisit the chapters';
  book.append(v91Btn(text,function () { v91Read(p); },'book'),
    v91Node('span','v91-hint',state.done.length + ' of ' + total + ' marked read' + (V91.memory ? ' · Session only' : '')));
  if (activeLevel === 'certified') {
    var course = v91Course(false);
    course.appendChild(book);
    today.after(course,topics);
  } else today.after(book,topics);
  var independent = v91Fold('Quizzes, first week & workshop','practice-'+activeLevel,[sec]);
  if (head) head.hidden = true;
  topics.after(independent);
}
function v91More(root) {
  var head = root.querySelector('.viewhead');
  if (head && !root.querySelector('#v66-in')) head.after(v91Template(v66HomeFindHtml()));
}
function v91New(seen) {
  if (activeLevel === 'certified') return _v91NewItems(seen);
  var target = v91ChapterKey(v91Unread());
  var bank = LEVELS[activeLevel].bank;
  var match = function (q) { return (activeLevel === 'intro' ? V25_INTRO_CHAPTERS[q.cat] : q.cat) === target; };
  var list = bank.filter(function (q) {
    return q.q && !seen[q.id] && !seen['k:' + v73Key(q)] && v73Unseen(q);
  }).sort(function (a,b) { return Number(match(b)) - Number(match(a)); });
  return {sid:'',items:list.slice(0,V73_NEW).map(function (q) { return {t:'q',q:q,src:'level'}; })};
}
function v91Norm(s) {
  return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
}
function v91Cms(page) {
  if (!page || page.querySelector('.v91-course')) return;
  var head = page.querySelector('.viewhead');
  head.querySelector('.sub').textContent = 'Theory, deductive tasting and tableside service';
  var groups = Array.from(page.querySelectorAll('[aria-labelledby^="v53-cms-g-"]'));
  var exam = page.querySelector('[aria-labelledby="v53-cms-exam"]');
  var status = v91Fold('Readiness & exam format','status',[
    v91Node('p','v91-hint','The figures below measure practice in the Codex. A rehearsed subject is a bookmark, independent of exam readiness.'),
    page.querySelector('#v70-sit'),exam,page.querySelector('#v70-old')
  ]);
  var guide = page.querySelector('.v53-cms-guide');
  if (guide) guide.remove();
  var doors = v91Fold('Tasting & service formats','formats',[page.querySelector('#v71-door'),page.querySelector('#v72-door')]);
  var search = v91Node('section','v91-search');
  var label = v91Node('label','','Find a subject or region');
  var input = v91Node('input'), count = v91Node('span','v91-hint');
  input.id = label.htmlFor = 'v91-find';
  input.type = 'search';
  input.placeholder = 'Try Rhône, Piedmont or sake';
  input.value = V91.query;
  count.setAttribute('role','status');
  search.append(label,input,count);
  head.after(v91Course(true),v91Tools(),status,search);
  page.appendChild(doors);
  var sets = groups.map(function (g) {
    var name = g.querySelector('h3').textContent;
    var rows = Array.from(g.querySelectorAll('button[data-go="cmssubject"]')).map(function (b) {
      var d = v70SubjectData(b.dataset.arg);
      var line = b.querySelector('.v25row-line');
      if (d && line && v91Complete(d.id)) line.prepend('Rehearsed · ');
      return {item:b.closest('li'),key:v91Norm(name + ' ' + b.querySelector('.v25row-name').textContent + ' ' + (d ? [d.id].concat(d.regions || []).join(' ') : ''))};
    });
    var key = g.getAttribute('aria-labelledby');
    var fold = v91Fold(name,key,[]);
    g.before(fold);
    fold.appendChild(g);
    g.querySelector('h3').hidden = true;
    return {name:name,fold:fold,rows:rows,normal:fold.open};
  });
  function filter() {
    var q = v91Norm(input.value), total = 0;
    sets.forEach(function (set) {
      if (!v91Norm(V91.query)) set.normal = set.fold.open;
      var n = 0;
      set.rows.forEach(function (r) {
        r.item.hidden = q.split(' ').some(function (word) { return r.key.indexOf(word) < 0; });
        if (!r.item.hidden) n++;
      });
      set.fold.hidden = n === 0;
      set.fold.open = q ? n > 0 : set.normal;
      set.fold.firstChild.textContent = set.name + ' · ' + n;
      total += n;
    });
    V91.query = input.value;
    count.textContent = total ? total + (total === 1 ? ' subject' : ' subjects') : 'No match. Try a broader place name or clear the search.';
  }
  input.addEventListener('input',filter);
  filter();
}

/* Rotate questions by the last time they were answered. An abandoned round
   never retires a question the learner did not reach. Existing grading owns
   correctness, missed items, overrides and due dates. */
function v91Round(s) {
  var rec = v91Record(s.id), recent = Array.isArray(rec.recent) ? rec.recent : [];
  var pool = v73VillageQs((s.questions || []).concat(s.court || []));
  var seen = Object.create(null);
  return v73Shuffle(pool).filter(function (q) {
    if (seen[q.id]) return false;
    seen[q.id] = true;
    return true;
  }).sort(function (a,b) {
    return recent.indexOf(a.id) - recent.indexOf(b.id) ||
      Number(v70Held(a.id)) - Number(v70Held(b.id)) ||
      Number(v70Seen(a.id)) - Number(v70Seen(b.id));
  }).slice(0,V73_TEST);
}
function v91Test(sid) {
  var s = v70SubjectData(sid);
  if (!s || !V91_CASES[sid]) return _v91OldTest.apply(this,arguments);
  var qs = v91Round(s);
  if (!qs.length) return _v91OldTest.apply(this,arguments);
  var run = v73Quick(v73W('testH'),s.name + ' · ' + qs.length + ' Certified questions. Each answer counts in your question history.',qs,'village');
  V91.test = {sid:sid,run:run};
  return run;
}
function v91Retry(s) {
  var rec = v91Record(s.id);
  var qs = v73VillageQs(rec.missed || []).slice(0,V73_TEST);
  if (!qs.length) return;
  var run = v73Quick('Retry missed questions',s.name + ' · Explain the correction before choosing an answer. These attempts count in your history.',qs,'village');
  V91.test = {sid:s.id,run:run,retry:true};
}
function v91Track() {
  var t = V91.test;
  if (!t || t.run !== V73.run) return;
  var rec = v91Record(t.sid), log = t.run.log;
  var ids = log.map(function (q) { return q.id; });
  var old = Array.isArray(rec.recent) ? rec.recent : [];
  rec.recent = old.filter(function (id) { return ids.indexOf(id) < 0; }).concat(ids);
  var missed = Array.isArray(rec.missed) ? rec.missed : [];
  rec.missed = missed.filter(function (id) { return ids.indexOf(id) < 0; }).concat(log.filter(function (q) { return !q.ok; }).map(function (q) { return q.id; }));
  if (!t.retry && log.length && log.length === t.run.parts[0].items.length) {
    rec.test = log.filter(function (q) { return q.ok; }).length + '/' + log.length;
  }
  v91Save();
}
function v91Example(sid) {
  if (typeof v74Wines !== 'function' || typeof v54SubjectFor !== 'function') return;
  return v74Wines(v73House()).find(function (w) {
    var match = v54SubjectFor(w);
    return match && match.id === sid;
  });
}
function v91Subject(page) {
  var step = page.querySelector('#v70-step');
  if (!step || page.querySelector('#v91-lesson')) return;
  var sid = step.dataset.subject, s = v70SubjectData(sid), pair = V91_CASES[sid];
  if (!s || !pair) return;
  V91.state.current = sid;
  v91Save();
  var rec = v91Record(sid), lesson = v91Node('section','v91-lesson');
  lesson.id = 'v91-lesson';
  var prompt = v91Node('p','v91-prompt',pair[0]);
  var bar = v91Node('div','v91-tools'), rows = page.querySelector('#v53-sec-rows');
  if (rows) bar.appendChild(v91Btn('Study guide',function () { v91Land(rows); },'guide'));
  var chapter = v70Chapter(page);
  if (chapter && v91Reading().done.indexOf(chapter.dataset.cat || chapter.dataset.id) < 0) bar.appendChild(v91Btn((activeLevel === 'intro' ? 'Introductory' : 'Certified') + ' chapter',function () { v70Study(sid,'chapter'); },'chapter'));
  else if (chapter) bar.appendChild(v91Btn('Revisit chapter',function () { v70Study(sid,'chapter'); },'chapter'));
  if (s.regions && s.regions.length) bar.appendChild(v91Btn('Wine Atlas',function () { v70Study(sid,'regions'); },'map'));
  if (s.cards && s.cards.length) bar.appendChild(v91Btn('Cards',function () { v70Study(sid,'cards'); },'cards'));
  var check = v91Node('details','v91-fold');
  check.id = 'v91-key';
  check.append(v91Node('summary','','Check your recommendation'),v91Node('p','',pair[1]),v91Node('h4','',sid === 'business-of-the-sommelier' ? 'Pre-shift example' : 'One way to say it'),v91Node('blockquote','v91-answer',pair[2]),v91Node('p','v91-hint','Practice example · Verify the bottle, price and availability before service.'));
  var wine = v91Example(sid);
  if (wine) {
    check.append(v91Node('p','v91-hint','Compare with a regional example from Brennan’s. Confirm the current list before quoting a price.'),
      v91Btn(wine.name,function () { v32OpenWine(wine.id); },'wine'));
  }
  var progress = v91Node('p','v91-hint');
  progress.setAttribute('role','status');
  var next = v91Node('div','v91-tools');
  function refresh() {
    progress.textContent = (V91.memory ? 'Session only · ' : '') + (rec.test ? 'Last round ' + rec.test + ' · ' : '') +
      (v91Complete(sid) ? 'Rehearsed. Revisit any step.' : !rec.read ? 'Explain a fact from the guide in your own words.' : !rec.test ? 'Finish one recall round.' : 'Give your answer aloud, then check it.');
    next.replaceChildren();
    if (v91Complete(sid)) {
      var sub = v91Next(sid);
      if (sub) next.appendChild(v91Btn('Next · ' + sub.name,function () { v91Go('cmssubject',sub.id); },'next',true));
      else next.appendChild(v91Btn('All rehearsed · Review progress',function () { v73Open('progress'); },'report',true));
    }
    next.appendChild(v91Btn('All subjects',function () { v91Go('cms'); },'all'));
  }
  function mark(key,label) {
    var b = v91Btn(label,function () {
      rec[key] = !rec[key];
      v91Save();
      reflect();
      refresh();
    },key);
    function reflect() {
      b.setAttribute('aria-pressed',String(!!rec[key]));
      b.textContent = (rec[key] ? '✓ ' : '') + label;
    }
    reflect();
    return b;
  }
  var test = v91Btn('Test me',function () { v73TestMe(sid); },'test',true);
  var recall = v91Node('div','v91-tools');
  if (rec.missed && rec.missed.length) {
    recall.appendChild(v91Btn('Retry missed · ' + rec.missed.length,function () { v91Retry(s); },'retry'));
  }
  recall.append(test,v91Node('span','v91-hint','Up to 10 Certified questions · scored'));
  check.appendChild(mark('say','I rehearsed the answer'));
  lesson.append(v91Node('h3','secgroup','At the table'),prompt,
    v91Node('h4','','1 · Build your case'),bar,mark('read','I can explain the evidence'),
    v91Node('h4','','2 · Recall without notes'),recall,
    v91Node('h4','','3 · Answer the guest aloud'),check,progress,next);
  refresh();
  page.querySelector('.viewhead').after(lesson);
  var detail = v91Fold('Full checklist & guest drills','work-'+sid,[step,page.querySelector('#v84-deck')]);
  lesson.after(detail);
  var outcomes = Array.from(page.querySelectorAll('.v53-outcome'));
  if (outcomes.length) detail.after(v91Fold('Learning objectives','goals-'+sid,outcomes));
  if (rows) rows.appendChild(v91Btn('Return to the case',function () { v91Land(lesson); },'return'));
}
function v91Jump(page, items) {
  var bar = v91Node('div','v91-tools v91-jump');
  items.forEach(function (pair) {
    var el = page.querySelector(pair[1]);
    if (el) bar.appendChild(v91Btn(pair[0],function () { v91Land(el); }));
  });
  var head = page.querySelector('.viewhead');
  if (head && bar.children.length) head.after(bar);
  return bar;
}
function v91After() {
  if (typeof document === 'undefined' || typeof S === 'undefined' || !S || !document.getElementById) return;
  var root = document.getElementById('view');
  if (!root || root.nodeType !== 1 || !root.querySelector || !root.prepend || !v91Subjects().length) return;
  if (root.querySelector('.v91-jump,.v91-course,#v91-lesson')) return;
  var page, current;
  if (S.view === 'home') v91Home(root);
  if (S.view === 'cms') v91Cms(root.querySelector('.v53-cms'));
  if (S.view === 'cmssubject' && (page = root.querySelector('.v53-subject'))) v91Subject(page);
  if (S.view === 'level' || S.view === 'today') v91Level(root.querySelector('.v32-level'));
  if (S.view === 'more') v91More(root);
  if (S.view === 'grapes' && (page = root.querySelector('.v53-grapes'))) {
    v91Jump(page,[['Tasting practice','#v71-hub'],['At the table','.v57-gtable']]);
  }
  if (S.view === 'worldmap' && (page = root.querySelector('.v55-hub'))) {
    var bar = v91Jump(page,[['Map drills','#v69-rootmore'],['Vintages','#v78-atlas-door'],['Classifications','#v81-atlas'],['Rule changes','#v86-atlas']]);
    current = v91Current();
    if (V91.state.current && current.regions.length) bar.appendChild(v91Btn(current.name,function () { v70Study(current.id,'regions'); },'atlas-topic'));
  }
  if (S.view === 'primer') v91Book(root);
  if (S.view === 'region' && V91.state.current) {
    current = v91Current();
    if (current.regions.indexOf(S._v39region) >= 0) {
      var link = v91Node('div','v91-tools v91-jump');
      link.appendChild(v91Link(current,'Return to · '));
      root.prepend(link);
    }
  }
  if (S.view === 'houserehearsal' && (page = root.querySelector('.v48-flow'))) {
    var nav = page.querySelector('.v48-nav'), head = page.querySelector('.viewhead');
    if (head && nav) {
      v91Jump(page,[['Before service','#v65-before'],['Guest drills','#v65-doors'],['List drills','#v80-rehearse'],['Practical','#v72-rdoor'],['Courses','#v88-rehearse']]);
      head.after(nav);
      var drills = page.querySelector('#v80-rehearse'), doors = page.querySelector('#v65-doors');
      if (doors && drills) doors.after(drills);
    }
  }
  if (S.view === 'brennans' && (page = root.querySelector('.v48-flow .v48-nav'))) {
    var before = v91Template(v62TodayHtml()).querySelector('.v62-before');
    if (before) page.after(v91Fold('Before service · Quick drills','before',[before]));
  }
}
if (typeof render === 'function' && typeof v73TestMe === 'function') {
  v91Load();
  if (typeof V73 !== 'undefined' && V91_CASES[V91.state.current]) V73.last = V91.state.current;
  /* The level landing page holds Continue. Do not bookmark the landing page itself. */
  var _v91Note = v62Note;
  v62Note = function () {
    if (S.view !== 'level' && S.view !== 'today') return _v91Note.apply(this,arguments);
  };
  var _v91Aloud = v73AloudItems;
  v73AloudItems = function () {
    var house = v73House();
    if (!house) return _v91Aloud();
    var recent = Array.isArray(V91.state.pairings) ? V91.state.pairings : [];
    var live = Object.create(null);
    v73Wines(house).forEach(function (w) { live[w.id] = true; });
    var choices = v73Dishes(house).filter(function (d) {
      var match = v73KV(d,'pairing');
      return d.id && match && live[match.wineId] && String(match.sayIt || '').trim();
    });
    if (!choices.length) return _v91Aloud();
    var dish = v73Shuffle(choices).sort(function (a,b) { return recent.indexOf(a.id) - recent.indexOf(b.id); })[0];
    var pairing = v73KV(dish,'pairing');
    return {items:[{t:'aloud',dish:dish.id,name:dish.name,wine:pairing.wineId,line:String(pairing.sayIt)}],why:'pSkip'};
  };
  var _v91NewItems = v73NewItems;
  v73NewItems = function (seen) { return v91New(seen); };
  var _v91Lead = v73PartLead;
  v73PartLead = function (run) {
    var part = run.parts[run.pi];
    if (part && part.key === 'new' && !part.sid) {
      return '<h4 class="v73-h4" id="v73-part" data-part="new">New at this level · ' + (run.ii + 1) + ' of ' + part.items.length + '</h4>';
    }
    return _v91Lead.apply(this,arguments);
  };
  var _v91Close = v73Close;
  v73Close = function () {
    var out = _v91Close.apply(this,arguments);
    if (S.view === 'level' || S.view === 'today') render();
    return out;
  };
  var _v91OldTest = v73TestMe;
  var _v91OldAct = v73Act;
  var _v91OldRender = render;
  var _v91OldDraw = v73Draw;
  v73Draw = function () {
    var out = _v91OldDraw.apply(this,arguments);
    var doc = v73Doc();
    if (!doc || !doc.querySelector || !V73.panel) return out;
    var done = doc.querySelector('#v73-done'), table = doc.querySelector('#v73-subjects');
    if (done && done.nodeType === 1 && V91.test && V91.test.run === V73.run && V73.run.log.length) {
      var log = V73.run.log, correct = log.filter(function (q) { return q.ok; }).length;
      var msg = correct + ' of ' + log.length + ' correct. ' + (correct < log.length ? 'Close to retry what you missed, then explain the correction aloud.' : 'Close and give the guest your recommendation.');
      done.insertBefore(v91Node('p','v73-lead',msg),done.querySelector('button'));
    }
    if (table && table.nodeType === 1) {
      Array.from(table.querySelectorAll('tr[data-subject]')).forEach(function (row) {
        var id = row.dataset.subject, cell = row.cells[0], rec = v91Record(id);
        if (!cell || !V91_CASES[id]) return;
        var text = cell.textContent + (rec.missed && rec.missed.length ? ' · Retry ' + rec.missed.length : v91Complete(id) ? ' · Rehearsed' : '');
        cell.replaceChildren(v91Btn(text,function () { v73Close(); v91Go('cmssubject',id); }));
      });
    }
    return out;
  };
  v73TestMe = function (sid) { return v91Test(sid); };
  v73Act = function () {
    var item = v73Item(V73.run);
    var out = _v91OldAct.apply(this,arguments);
    if (item && item.t === 'aloud' && arguments[0] === 'said' && item !== v73Item(V73.run)) {
      var past = Array.isArray(V91.state.pairings) ? V91.state.pairings : [];
      V91.state.pairings = past.filter(function (id) { return id !== item.dish; }).concat(item.dish).slice(-500);
      v91Save();
    }
    if (['opt','sa','hadit'].indexOf(arguments[0]) >= 0) v91Track();
    return out;
  };
  render = function () {
    var out = _v91OldRender.apply(this,arguments);
    v91After();
    return out;
  };
}
