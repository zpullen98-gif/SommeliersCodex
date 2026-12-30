/* Certified seminar prompts. These are rehearsal cues, independent of the scored banks. */
var V91_CASES = {
  "viticulture": ["Two vineyards grow the same grape. One ripens later. Would you promise a lighter wine?","Compare exposure and heat accumulation. Check harvest date and ripeness before predicting alcohol or acidity. Explain what the guest would taste."],
  "vinification": ["A guest likes creamy whites but dislikes oak. What would you ask the cellar team?","Separate lees contact and malolactic conversion from barrel influence. Ask about the vessel and new oak before offering a specific bottle."],
  "bordeaux": ["A guest wants Bordeaux for lean beef and dislikes drying tannins. Is choosing a bank enough?","Compare two communes and their likely blends. Use vintage, development and extraction to qualify the choice. Explain how you would assess the bottle before decanting."],
  "burgundy": ["A village wine and a premier cru cost the same. How would you break the tie for a guest?","Locate both sites, then compare producers and vintages. Explain what the classification tells you about place and what it leaves open about style."],
  "loire": ["Someone who loves Sancerre wants to explore Chenin Blanc with a butter sauce. What changes?","Name a suitable appellation, verify sweetness and compare acid, texture and fruit with Sauvignon Blanc. Explain why that texture works with the sauce."],
  "rhone": ["Two guests want peppery Syrah with lamb. How would you steer them between the northern and southern Rhône?","Name a northern appellation and a southern alternative. Identify likely grapes and check the actual blend. Compare spice, alcohol and weight against the jus."],
  "champagne": ["A couple wants one bottle for oysters and a rich fish course. How would you choose between two Champagnes?","Compare grapes, dosage and lees character. Explain freshness with the oysters and texture with the fish. Give one alternative within budget and describe your opening sequence."],
  "alsace": ["A guest fears that every aromatic white tastes sweet. How would you offer an Alsace wine with a spicy dish?","Compare two grapes. Distinguish perfume from residual sugar, verify the sweetness indication and explain how alcohol affects the match."],
  "south-france": ["A guest wants a southern French rosé substantial enough for grilled fish. How would you narrow the field?","Name two appellations and their likely grapes. Compare body and texture with the dish. Avoid using colour alone as a measure of sweetness."],
  "piedmont": ["A guest wants Nebbiolo tonight. Would you open a young Barolo or an older Barbaresco?","Compare the actual vintages, structure and stage of development. Account for sediment, time to dinner and the guest’s tolerance for tannin."],
  "lombardy-emilia-romagna": ["Your table wants Italian bubbles with salumi. How do Franciacorta and Lambrusco change the pairing?","Locate each, name likely grapes and compare production, colour and texture. Verify the specific Lambrusco’s sweetness before recommending it."],
  "trentino-friuli-veneto": ["A guest wants a Veneto red but finds Amarone too rich. What else do you offer?","Explain drying grapes and its effect on concentration. Contrast a specific Valpolicella with Ripasso and ask whether weight or perceived sweetness is the concern."],
  "tuscany": ["A guest wants Sangiovese for a tomato braise. How would you compare Chianti Classico and Brunello?","Locate both and distinguish their grape requirements. Compare acidity, tannin and development for two actual examples. Justify the price difference without promising quality."],
  "central-southern-italy": ["A guest orders Montepulciano. What question prevents an expensive misunderstanding?","Distinguish the Tuscan town from the grape associated with Abruzzo. Name a wine from each, identify the lead grapes and ask which style the guest remembers."],
  "sicily-sardinia": ["A table orders grilled swordfish. How would you choose between a Sicilian white and a Sardinian one?","Name an appellation and grape for each island. Compare acid and body against the sauce. Support your preference with a specific sensory cue."],
  "galicia": ["Someone loves Albariño. How would you offer another Galician white without promising the same wine?","Locate Rías Baixas, then give a second appellation and grape. Compare fruit, acidity and texture. Check lees or oak influence on your proposed bottle."],
  "rioja": ["A guest asks whether a longer ageing designation guarantees stronger oak flavour. What do you say?","Explain time in barrel versus bottle. Compare two designations and check vessel size, wood and producer practice before describing the flavour."],
  "castilla-y-leon": ["A Rioja drinker wants a bold red from Castilla y León. What would make you choose Ribera del Duero or Toro?","Connect the local grape names to Tempranillo. Compare growing conditions and winemaking. Explain the texture of a specific choice with the dish."],
  "catalonia": ["Your guest wants a concentrated Catalan red for lamb but is sensitive to alcohol. What do you check?","Place Priorat and Montsant, name likely grapes and compare two labels. Check alcohol and extraction before describing the lighter option."],
  "spain-other-dos": ["A guest asks for Spanish red beyond Rioja and Ribera. How would you make the unfamiliar feel safe?","Choose two other DOs. Give the dominant grape and a familiar comparison for each. Make a recommendation based on texture and price."],
  "portugal": ["A guest knows Port and wants a dry red from the same valley. How do you explain the difference?","Identify the Douro and two grapes. Explain fermentation and fortification in plain language, then compare sweetness, alcohol and the point in the meal."],
  "germany": ["Your guest asks for dry Riesling. Would the word Kabinett alone settle it?","Distinguish ripeness at harvest from sweetness in the glass. Look for trocken or check technical information. Explain how acidity changes perceived sweetness."],
  "austria": ["A guest wants an Austrian white with green vegetables and browned butter. How would you choose?","Compare Grüner Veltliner with Riesling from a named region. Explain which texture suits the butter and which aromatic cue suits the vegetables."],
  "hungary": ["Someone loved a dry Furmint. How would you introduce Tokaji Aszú with dessert?","Locate Tokaj, explain the role of noble rot and contrast sweetness and acidity. Match the intensity of the dessert and discuss pour size."],
  "greece": ["A guest wants a crisp Greek white with fried seafood. What makes your recommendation persuasive?","Name the island or mainland region and variety. Tie acidity to the fried coating and distinguish a tasting impression from a claim about soil."],
  "california-north-coast": ["A guest says all California Chardonnay is buttery. How would you find a counterexample on the North Coast?","Name two AVAs, compare cooling influences and verify cellar choices. Distinguish oak aroma from malolactic character in a sentence."],
  "california-central-coast": ["A guest asks for a Central Coast Pinot Noir with freshness. Which site clues would you look for?","Name two AVAs and describe their exposure to marine air. Compare fruit and structure, then explain how you would check those predictions against the vintage."],
  "new-york": ["A guest likes German Riesling and wants a New York alternative. What will you verify?","Place the Finger Lakes and explain the lakes’ influence. Check sweetness and acidity. Compare the actual wine with the German style the guest enjoys."],
  "pacific-northwest": ["How would you choose between Oregon Pinot Noir and Washington Syrah for duck with cherry sauce?","Locate a suitable AVA for each. Compare climate, weight and tannin. Ask about the sauce’s sweetness and let that change the recommendation."],
  "canada": ["A guest asks why Canadian Icewine costs so much for a small bottle. What is the short answer?","Name a region and grape. Explain freezing on the vine, concentrated juice and yield. Balance sweetness, acidity and portion size against dessert."],
  "mexico": ["A table wants to explore Mexican wine with a smoky dish. How do you move beyond a country name?","Locate a region, name a grower or grape and identify a local growing challenge. Check the actual wine’s alcohol and oak against the heat of the dish."],
  "chile": ["A guest notices a green pepper note in a Chilean red. Is that enough to call the grape?","Compare Carmenère and Cabernet Sauvignon. Name a valley and use fruit, tannin and ripeness as additional evidence before drawing a conclusion."],
  "argentina": ["A guest wants Argentine Malbec with freshness. How useful is the elevation on a label?","Compare two growing areas and describe temperature effects. Give a second site or cellar factor and explain how to check your prediction in the glass."],
  "south-africa": ["A guest likes Loire Chenin Blanc. How would you introduce a South African example?","Name a growing area and compare two styles of Chenin. Verify dryness, oak and lees treatment. Describe a familiar feature and one new sensation."],
  "new-zealand": ["A guest finds Marlborough Sauvignon Blanc too pungent. What New Zealand alternative might work?","Ask which aroma bothered them. Compare another region or grape and check fermentation vessel and lees treatment before recommending a bottle."],
  "australia": ["How would you offer Australian Shiraz to a guest who prefers northern Rhône Syrah?","Connect the grape names, compare a cooler area with a warmer one and describe the difference in fruit, spice and body. Check alcohol on the bottle."],
  "world-sparkling-wines": ["Your guest wants an alternative to Champagne at a lower price. Is every sparkling wine a good substitute?","Compare a traditional method wine with a tank method one. Name origins and grapes. Ask whether the guest wants fresh fruit or lees character."],
  "sweet-wines": ["A guest asks how three different wines can all taste of dried fruit. What distinguishes them?","Compare noble rot, drying after harvest and fortification. Name an example of each. Use alcohol, acid and texture to support a dessert choice."],
  "fortified-wines": ["Your table wants a dry aperitif and a sweet finish. How can fortified wine handle both?","Contrast a dry Sherry and a sweet Port. Explain when spirit is added and why residual sugar differs. Give a service plan for each."],
  "beer": ["A guest wants beer with fried seafood and a hot sauce. What do you ask before choosing?","Compare two named styles for carbonation, bitterness, malt and alcohol. Explain which element refreshes the palate and which could intensify heat."],
  "sake": ["A guest orders delicate raw fish and asks for your most polished sake. How would you guide them?","Explain what the polishing ratio measures. Compare two styles for aroma and texture, then suggest a temperature and explain the choice."],
  "spirits-liqueurs": ["Someone wants a warming digestif but dislikes sweet drinks. How do you steer the order?","Contrast a named aged spirit and a liqueur. Explain base ingredient, maturation and added sweetness. Ask about strength and serve preference."],
  "cocktails": ["A guest wants a whiskey cocktail with less sweetness and no citrus juice. What would you suggest?","Compare a Manhattan with an Old Fashioned. Identify the sweetening element and aromatic components in each, and verify the house recipe before offering changes."],
  "business-of-the-sommelier": ["A 750 ml bottle costs $30. At five equal pours and a target beverage cost of 25%, what is the minimum price per glass?","Each 150 ml pour costs $6. Divide $6 by 0.25 for $24 a glass. If only four pours sell, cost rises to $7.50 each and the same target requires $30."]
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
  var panel = v91Node('section','card v91-course');
  var cue = !rec.read ? 'Explore the lesson' : !rec.test ? 'Recall without notes' : !rec.say ? 'Advise a guest' : 'Revisit your case';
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
  var today = root.querySelector('.v62-today'), start = root.querySelector('#v73-start');
  if (!today || !start || root.querySelector('.v91-course')) return;
  var get = function (selector) { return root.querySelector(selector); };
  var welcome = get('.v42-welcome'), levels = get('.levels'), before = get('.v62-before');
  var level = get('.level.on .lv-name'), heading = get('#v62-today-h');
  if (heading) heading.textContent = 'Today' + (level ? ' · ' + level.textContent : '');
  start.textContent = 'Start today’s study';
  var lead = get('.v73-lead');
  if (lead) lead.textContent = 'Rehearse a pour, review what’s due, learn something new and finish aloud.';
  root.prepend(today);
  var tools = v91Tools();
  today.appendChild(tools);
  var course = v91Course(false);
  today.after(course);
  var levelNames = {1:'Introductory',2:'Certified',3:'Advanced',4:'Master'};
  if (levels) {
    levels.querySelectorAll('[data-level]').forEach(function (b) {
      var t = b.querySelector('.lv-name');
      if (t && levelNames[b.dataset.level]) t.appendChild(v91Node('span','v91-level',levelNames[b.dataset.level]));
    });
    var guide = get('[data-v42="guide"]');
    var fold = v91Fold('Choose your level','levels',[get('.v42-level-help'),levels,guide]);
    if (welcome) welcome.remove();
    var h = get('.v42-level-heading');
    if (h) h.remove();
    course.after(fold);
  }
  var list = get('.v62-lines'), cont = get('.v62-cont'), sitting = get('.v70-home');
  if (list) root.appendChild(v91Fold('Review by topic','review',[list,cont,sitting]));
  if (before) root.appendChild(v91Fold('Brennan’s · Before service','before',[before,get('.v53-home-row')]));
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
  if (!s || !V91_CASES[sid]) return v91OldTest.apply(this,arguments);
  var qs = v91Round(s);
  if (!qs.length) return v91OldTest.apply(this,arguments);
  var run = v73Quick(v73W('testH'),v73W('testLine',{name:s.name}),qs,'village');
  V91.test = {sid:sid,run:run};
  return run;
}
function v91Track() {
  var t = V91.test;
  if (!t || t.run !== V73.run) return;
  var rec = v91Record(t.sid), log = t.run.log;
  var ids = log.map(function (q) { return q.id; });
  var old = Array.isArray(rec.recent) ? rec.recent : [];
  rec.recent = old.filter(function (id) { return ids.indexOf(id) < 0; }).concat(ids);
  if (log.length && log.length === t.run.parts[0].items.length) {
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
  var rec = v91Record(sid), lesson = v91Node('section','card v91-lesson');
  lesson.id = 'v91-lesson';
  var prompt = v91Node('p','v91-prompt',pair[0]);
  var bar = v91Node('div','v91-tools'), rows = page.querySelector('#v53-sec-rows');
  if (rows) bar.appendChild(v91Btn('Study guide',function () { v91Land(rows); },'guide'));
  if (v70Chapter(page)) bar.appendChild(v91Btn('Chapter',function () { v70Study(sid,'chapter'); },'chapter'));
  if (s.regions && s.regions.length) bar.appendChild(v91Btn('Wine Atlas',function () { v70Study(sid,'regions'); },'map'));
  if (s.cards && s.cards.length) bar.appendChild(v91Btn('Cards',function () { v70Study(sid,'cards'); },'cards'));
  var check = v91Node('details','v91-fold');
  check.id = 'v91-key';
  check.append(v91Node('summary','','Check your recommendation'),v91Node('p','',pair[1]));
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
  if (S.view === 'level' && typeof activeLevel !== 'undefined' && activeLevel === 'certified' && (page = root.querySelector('.v32-level .v32-sec'))) {
    page.after(v91Course(false),v91Tools());
  }
  if (S.view === 'grapes' && (page = root.querySelector('.v53-grapes'))) {
    v91Jump(page,[['Tasting practice','#v71-hub'],['At the table','.v57-gtable']]);
  }
  if (S.view === 'worldmap' && (page = root.querySelector('.v55-hub'))) {
    var bar = v91Jump(page,[['Map drills','#v69-rootmore'],['Vintages','#v78-atlas-door'],['Classifications','#v81-atlas'],['Rule changes','#v86-atlas']]);
    current = v91Current();
    if (V91.state.current && current.regions.length) bar.appendChild(v91Btn(current.name,function () { v70Study(current.id,'regions'); },'atlas-topic'));
  }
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
      var jumps = v91Jump(page,[['Before service','#v65-before'],['Guest drills','#v65-doors'],['List drills','#v80-rehearse'],['Practical','#v72-rdoor'],['Courses','#v88-rehearse']]);
      head.after(nav);
      var drills = page.querySelector('#v80-rehearse'), doors = page.querySelector('#v65-doors');
      if (doors && drills) doors.after(drills);
    }
  }
  if (S.view === 'brennans' && (page = root.querySelector('.v48-flow .v48-nav'))) {
    var tools = v91Node('div','v91-tools v91-jump');
    tools.appendChild(v91Btn('Rehearse service',function () { v91Go('houserehearsal'); },'rehearse'));
    if (V91.state.current) tools.appendChild(v91Link(v91Current(),'Resume · '));
    page.after(tools);
  }
}
if (typeof render === 'function' && typeof v73TestMe === 'function') {
  v91Load();
  if (typeof V73 !== 'undefined' && V91_CASES[V91.state.current]) V73.last = V91.state.current;
  var v91OldTest = v73TestMe, v91OldAct = v73Act, v91OldRender = render;
  v73TestMe = v91Test;
  v73Act = function () {
    var out = v91OldAct.apply(this,arguments);
    if (['opt','sa','hadit'].indexOf(arguments[0]) >= 0) v91Track();
    return out;
  };
  render = function () {
    var out = v91OldRender.apply(this,arguments);
    v91After();
    return out;
  };
}
